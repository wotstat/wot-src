from __future__ import absolute_import
import Event, json, logging
from itertools import chain
from future.utils import viewvalues
from typing import List
from PlayerEvents import g_playerEvents
from config_schemas.umg import umgEventsConfigSchema
from constants import QUEUE_TYPE
from gui.clans.clan_cache import g_clanCache
from gui.impl.lobby.personal_missions_30.views_helpers import isPM4BannerAvailable
from gui.impl.lobby.stronghold_event.stronghold_event_banner import StrongholdEventBanner
from gui.impl.lobby.stronghold_event.stronghold_event_helpers import isStrongholdEventBannerAvailable
from gui.impl.lobby.user_missions.hangar_widget.event_banners.challenges_event_banner import ChallengesEventBanner, isChallengesBannerAvailable
from gui.impl.lobby.user_missions.hangar_widget.event_banners.event_banners_container import EventBannersContainer
from gui.impl.lobby.user_missions.hangar_widget.event_banners.pm4_event_banner import PM4EventBunner
from gui.impl.lobby.user_missions.hangar_widget.event_banners.retro_ho_lb_event_banner import RetroHoLbEventBanner, isRetroHoLbBannerAvailable
from gui.impl.lobby.user_missions.hangar_widget.event_banners.seniority_awards_event_banner import SeniorityAwardsEventBanner
from gui.impl.lobby.user_missions.hangar_widget.services import IEventsService
from gui.integrated_auction.auction_event_banner import IntegratedAuctionEventBanner, isAuctionEventBannerAvailable
from gui.shared.system_factory import registerBannerEntryPointValidator, collectBannerEntryPointValidator, collectSeniorityAwardsBannerClass
from gui.shared.utils.scheduled_notifications import Notifiable, SimpleNotifier
from helpers import dependency
from helpers.time_utils import getServerUTCTime, ONE_DAY
from helpers.time_utils import getTimestampByStrDate
from skeletons.gui.game_control import IEventsNotificationsController
from skeletons.gui.lobby_context import ILobbyContext
from skeletons.gui.shared import IItemsCache
from gui.impl.lobby.user_missions.hangar_widget.services.service_events import ServiceEvents
_HANGAR_ENTRY_POINTS = b'hangarEntryPoints'
_SECONDS_BEFORE_UPDATE = 2
_seniorityAwardsBannerCls = collectSeniorityAwardsBannerClass() or SeniorityAwardsEventBanner
EventBannersContainer().registerEventBanner(StrongholdEventBanner)
EventBannersContainer().registerEventBanner(IntegratedAuctionEventBanner)
EventBannersContainer().registerEventBanner(ChallengesEventBanner)
EventBannersContainer().registerEventBanner(PM4EventBunner)
EventBannersContainer().registerEventBanner(RetroHoLbEventBanner)
EventBannersContainer().registerEventBanner(_seniorityAwardsBannerCls)
registerBannerEntryPointValidator(StrongholdEventBanner.NAME, isStrongholdEventBannerAvailable)
registerBannerEntryPointValidator(IntegratedAuctionEventBanner.NAME, isAuctionEventBannerAvailable)
registerBannerEntryPointValidator(ChallengesEventBanner.NAME, isChallengesBannerAvailable)
registerBannerEntryPointValidator(PM4EventBunner.NAME, isPM4BannerAvailable)
registerBannerEntryPointValidator(RetroHoLbEventBanner.NAME, isRetroHoLbBannerAvailable)
registerBannerEntryPointValidator(_seniorityAwardsBannerCls.NAME, _seniorityAwardsBannerCls.isBannerAvailable)
_logger = logging.getLogger(__name__)

class _EntryPointData(object):
    __slots__ = [
     0, 1, 2, 3, 4, 5]

    def __init__(self, entryData):
        super(_EntryPointData, self).__init__()
        self.data = entryData
        self.id = entryData.get(b'id')
        self.updateValidData()
        return

    def updateValidData(self):
        weightConfigName = self.data.get(b'weightConfig')
        weightModel = getWeightByEventName(weightConfigName)
        self.weight = weightModel.weight if weightModel is not None else -1
        startDateStr = self.data.get(b'startDate')
        endDateStr = self.data.get(b'endDate')
        self.__isValidData = weightConfigName and weightModel and self.id is not None and startDateStr is not None and endDateStr is not None
        if self.__isValidData:
            self.startDate = getTimestampByStrDate(startDateStr)
            self.endDate = getTimestampByStrDate(endDateStr)
            self.__isValidData = self.startDate < self.endDate
            if not self.__isValidData:
                _logger.error(b'endDate must be greater than startDate for entryPoint "%s"', self.id)
        else:
            _logger.error(b'Invalid data %s', str(self.data))
            if self.id is None:
                _logger.error(b'You must set a id')
            if startDateStr is None:
                _logger.error(b'You must set a startDate')
            if endDateStr is None:
                _logger.error(b'You must set a endDate')
            if weightConfigName is None:
                _logger.error(b'You must set a weightConfig')
            if weightModel is None:
                _logger.error(b'Invalid weightConfig %s', weightConfigName)
        return

    def isValidData(self):
        return self.__isValidData

    def isValidDateForCreation(self):
        return self.startDate < getServerUTCTime() < self.endDate

    def isExpiredDate(self):
        return getServerUTCTime() > self.endDate

    def isEarlyDate(self):
        return self.startDate > getServerUTCTime()

    def isEnabledByValidator(self):
        configValidator = collectBannerEntryPointValidator(self.id)
        if configValidator is not None:
            return configValidator()
        else:
            return True


class EventsService(IEventsService, Notifiable, ServiceEvents):
    __notificationsCtrl = dependency.descriptor(IEventsNotificationsController)
    __lobbyContext = dependency.descriptor(ILobbyContext)
    __itemsCache = dependency.descriptor(IItemsCache)
    __slots__ = [
     b'__entries', b'__serverSettings']

    def __init__(self):
        super(EventsService, self).__init__()
        self.onEventsListChanged = Event.Event()
        self.__entries = {}
        self.__visibleEntries = []
        self.__serverSettings = None
        self.startServiceEvents()
        return

    @property
    def isAvailable(self):
        return len(self.getEntries()) > 0

    def onPrbEntitySwitched(self):
        self.__updateEntries()
        return

    def getEntries(self):
        return self.__visibleEntries

    def getEntryData(self, id):
        return self.__entries.get(id)

    def updateEntries(self):
        self.__updateEntries()
        return

    def startListening(self):
        self.__notificationsCtrl.onEventNotificationsChanged += self.__onEventNotification
        self.__handleNotifications(self.__notificationsCtrl.getEventsNotifications())
        self.__onServerSettingsChanged(self.__lobbyContext.getServerSettings())
        self.__lobbyContext.onServerSettingsChanged += self.__onServerSettingsChanged
        self.__itemsCache.onSyncCompleted += self.__onCacheResync
        g_playerEvents.onConfigModelUpdated += self.__onConfigModelUpdated
        g_clanCache.strongholdEventProvider.onDataReceived += self.__onStrongholdEventUpdated
        self.startGlobalListening()
        return

    def stopListening(self):
        self.__visibleEntries = []
        self.stopGlobalListening()
        self.__notificationsCtrl.onEventNotificationsChanged -= self.__onEventNotification
        self.clearNotification()
        self.__lobbyContext.onServerSettingsChanged -= self.__onServerSettingsChanged
        self.__itemsCache.onSyncCompleted -= self.__onCacheResync
        g_playerEvents.onConfigModelUpdated -= self.__onConfigModelUpdated
        g_clanCache.strongholdEventProvider.onDataReceived -= self.__onStrongholdEventUpdated
        if self.__serverSettings:
            self.__serverSettings.onServerSettingsChange -= self.__onUpdateSettings
        return

    def finalize(self):
        self.stopServiceEvents()
        self.onEventsListChanged.clear()
        return

    def _isQueueEnabled(self):
        enabledQueues = (QUEUE_TYPE.RANDOMS, QUEUE_TYPE.WINBACK, QUEUE_TYPE.COMP7)
        return any(self.__isQueueSelected(queueType) for queueType in enabledQueues)

    def __isQueueSelected(self, queueType):
        if self.prbDispatcher is not None:
            return self.prbDispatcher.getFunctionalState().isQueueSelected(queueType)
        else:
            return False

    def __onServerSettingsChanged(self, serverSettings):
        if self.__serverSettings is not None:
            self.__serverSettings.onServerSettingsChange -= self.__onUpdateSettings
        self.__serverSettings = serverSettings
        self.__serverSettings.onServerSettingsChange += self.__onUpdateSettings
        self.__updateEntries()
        return

    def __onUpdateSettings(self, _):
        self.__updateEntries()
        return

    def __onEventNotification(self, added, removed):
        for item in chain(added, removed):
            if item.eventType == _HANGAR_ENTRY_POINTS:
                self.__handleNotifications(self.__notificationsCtrl.getEventsNotifications())
                break

        return

    def __onCacheResync(self, _, __):
        self.__updateEntries()
        return

    def __onStrongholdEventUpdated(self, *_):
        self.__updateEntries()
        return

    def __handleNotifications(self, notifications):
        newEntries = {}
        for item in notifications:
            if item.eventType == _HANGAR_ENTRY_POINTS:
                notificationEntries = json.loads(item.data)
                for entryData in notificationEntries:
                    entryId = entryData.get(b'id')
                    entry = self.__entries.get(entryId)
                    if not (entry and entry.data == entryData):
                        entry = _EntryPointData(entryData)
                    if entry.isValidData() and not entry.isExpiredDate():
                        newEntries[entryId] = entry

        if newEntries != self.__entries:
            self.__entries = newEntries
            self.clearNotification()
            self.addNotificator(SimpleNotifier(self.__getCooldownForUpdate, self.__onUpdateNotify))
            self.startNotification()
        self.__updateEntries()
        return

    def __onUpdateNotify(self):
        self.__handleNotifications(self.__notificationsCtrl.getEventsNotifications())
        return

    def __getCooldownForUpdate(self):
        currentTime = getServerUTCTime()
        nearestDate = currentTime + ONE_DAY
        for entry in viewvalues(self.__entries):
            if entry.isEarlyDate():
                nearestDate = min(nearestDate, entry.startDate)
            else:
                nearestDate = min(nearestDate, entry.endDate)

        return nearestDate - currentTime + _SECONDS_BEFORE_UPDATE

    def __updateEntries(self):
        data = []
        if self._isQueueEnabled():
            weights = [item.weight for item in viewvalues(self.__entries)]
            if len(weights) > len(set(weights)):
                _logger.warning(b'You have entryPoints with same priorities. EntryPoints have been sorted by startDate')
            sortKeyFunc = lambda x: (-x.weight, x.startDate, x.id.lower())
            sortedEntries = sorted(viewvalues(self.__entries), key=sortKeyFunc)
            for entry in sortedEntries:
                if entry.isValidDateForCreation() and entry.isEnabledByValidator() and entry.isValidData():
                    data.append(entry)

        if self.__visibleEntries != data:
            self.__visibleEntries = data
            self.onEventsListChanged()
        return

    def __onConfigModelUpdated(self, gpKey):
        if umgEventsConfigSchema.gpKey == gpKey:
            for entry in self.__entries.values():
                entry.updateValidData()

            self.__handleNotifications(self.__notificationsCtrl.getEventsNotifications())
        return


def getWeightByEventName(eventName):
    return umgEventsConfigSchema.getModel().getWeightByName(eventName)
