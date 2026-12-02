from __future__ import absolute_import
import typing, wg_async
from adisp import adisp_async
from skeletons.gui.game_control import IFestivityController, IGameController
if typing.TYPE_CHECKING:
    from Event import Event
    from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.ho_sidebar_model import HoSidebarModel
    from gui.server_events.event_items import TokenQuest, CelebrityQuest
    from Math import Vector4
    from holiday_ops.gui.ho_constants import EnvironmentState
    from holiday_ops.requester import HolidayOpsToy, FriendRequester, HORequester
    from holiday_ops.helpers.ho_resource_collecting_helper import ResourceCollectingHelper
    from holiday_ops.helpers.ho_currencies_helper import HOCurrenciesHelper
    from holiday_ops.helpers.ho_customization_objects_helper import CustomizationObjectsHelper
    from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.gift_machine.ho_gift_machine_view_model import MachineState
    from holiday_ops.gui.game_control.ho_trigger_hints_controller import TriggerHintsStates
    from holiday_ops.helpers.ho_sacks_helper import HOSacksHelper
    from holiday_ops.helpers.ho_surprise_banner_helper import HOSurpriseBannerHelper
    from holiday_ops_common.items.collectibles import ToyDescriptor
    from holiday_ops_common.items.components import SlotDescriptor
    from typing import Optional
    from holiday_ops_common.configs.guests_quests_config import GuestQuest
    from holiday_ops.helpers.server_settings import HolidayOpsServerSettings

class IHolidayOpsController(IFestivityController):
    onDataUpdated = None
    onWidgetLevelUpAnimationEnd = None
    onBoughtToy = None
    onUpdateSlots = None
    onSacksMarkerShow = None
    onCustomizationObjectLevelUp = None
    onStateInitialized = None
    onStateChanged = None
    onServerSettingsChanged = None
    onLevelsUpdated = None

    def isEnabled(self):
        raise NotImplementedError
        return

    def isFinished(self):
        raise NotImplementedError
        return

    def isSuspended(self):
        raise NotImplementedError
        return

    def isMaxAtmosphereLevel(self):
        raise NotImplementedError
        return

    def isSacksMarkerShown(self):
        raise NotImplementedError
        return

    def getEnvironmentState(self):
        raise NotImplementedError
        return

    def getHangarEdgeColor(self):
        raise NotImplementedError
        return

    @staticmethod
    def getSlotDescrs():
        raise NotImplementedError
        return

    @staticmethod
    def getToyDescr(toyID):
        raise NotImplementedError
        return

    def chooseXPBonus(self, choiceID):
        raise NotImplementedError
        return

    def convertResources(self, initialResourceID, receivedResourceID, initialValue, callback=None):
        raise NotImplementedError
        return

    def getToysBySlot(self, slotID):
        raise NotImplementedError
        return

    def getAllCollectedToysId(self):
        raise NotImplementedError
        return

    @adisp_async
    def hangToy(self, toyID, slotID, callback=None):
        raise NotImplementedError
        return

    def getLevel(self, level):
        raise NotImplementedError
        return

    def checkForNewToys(self):
        raise NotImplementedError
        return

    def checkForNewToysInSlot(self, slot):
        raise NotImplementedError
        return

    def checkForNewToysByType(self, objectType):
        raise NotImplementedError
        return

    def showStateMessage(self):
        raise NotImplementedError
        return

    def sendSeenToys(self, slotID):
        raise NotImplementedError
        return

    def prepareNotifications(self, tokens):
        raise NotImplementedError
        return

    def getNumberOfSlotsByType(self, slotType):
        raise NotImplementedError
        return

    def setWidgetLevelUpAnimationEnd(self):
        raise NotImplementedError
        return

    def setCustomizationObjectLevelUp(self):
        raise NotImplementedError
        return

    def setIsSacksMarker(self, state):
        raise NotImplementedError
        return

    @property
    def serverSettings(self):
        raise NotImplementedError
        return

    @property
    def currencies(self):
        raise NotImplementedError
        return

    @property
    def customizationObjects(self):
        raise NotImplementedError
        return

    @property
    def resourceCollecting(self):
        raise NotImplementedError
        return

    def getHangToyEffectEnabled(self):
        raise NotImplementedError
        return

    def setHangToyEffectEnabled(self, value):
        raise NotImplementedError
        return

    def isRestoringSlots(self):
        raise NotImplementedError
        return

    def getHangarNameMask(self):
        raise NotImplementedError
        return

    @property
    def requester(self):
        raise NotImplementedError
        return

    @property
    def sacksHelper(self):
        raise NotImplementedError
        return

    @property
    def surpriseBannerHelper(self):
        raise NotImplementedError
        return

    def isTokenReceived(self, token):
        raise NotImplementedError
        return

    def isDogObtainTokenReceived(self):
        raise NotImplementedError
        return

    def isSackOwnerTokenReceived(self):
        raise NotImplementedError
        return

    def getTokenCount(self, token):
        raise NotImplementedError
        return

    def getFirstNonReceivedMarketPlaceCollectionData(self):
        raise NotImplementedError
        return

    def setLastViewedTab(self, menuName, tabName, isReset):
        raise NotImplementedError
        return

    def getLastViewedTab(self, menuName):
        raise NotImplementedError
        return

    def getInstalledToyInSlot(self, slotID):
        raise NotImplementedError
        return

    def setResourceTypeFrom(self, resource):
        raise NotImplementedError
        return

    def getResourceTypeFrom(self):
        raise NotImplementedError
        return

    def setResourceTypeTo(self, resource):
        raise NotImplementedError
        return

    def getResourceTypeTo(self):
        raise NotImplementedError
        return

    def setPiggyTokensCount(self, amount):
        raise NotImplementedError
        return

    def getPiggyTokensCount(self):
        raise NotImplementedError
        return

    def setIsPiggyOpenAnimationTriggered(self, isTriggered):
        raise NotImplementedError
        return

    def getIsPiggyOpenAnimationTriggered(self):
        raise NotImplementedError
        return

    def setIsResourcesFinishVisited(self, isVisited):
        raise NotImplementedError
        return

    def getIsResourcesFinishVisited(self):
        raise NotImplementedError
        return

    def setFriendsResourcesFinishVisited(self, spaId):
        raise NotImplementedError
        return

    def getFriendsResourcesFinishVisited(self, spaId):
        raise NotImplementedError
        return

    def setSomethingVisited(self):
        raise NotImplementedError
        return


class IHolidayOpsTutorialController(IGameController):
    onIntroEnd = None
    onFlybyFinished = None

    def markNameSelected(self):
        raise NotImplementedError
        return

    def startIntro(self, cameraSwitchNeeded=True):
        raise NotImplementedError
        return

    def inProgress(self):
        raise NotImplementedError
        return

    def resetCameraToObject(self):
        raise NotImplementedError
        return

    def moveCameraToTop(self):
        raise NotImplementedError
        return

    def moveCameraToOverview(self):
        raise NotImplementedError
        return

    def canStartTutorial(self):
        raise NotImplementedError
        return


class IHolidayOpsTriggerHintsController(IGameController):
    onStateChanged = None

    @property
    def triggerHintsState(self):
        raise NotImplementedError
        return

    def setActiveSidebarTabs(self, model, menuName, tabName):
        raise NotImplementedError
        return

    def getActiveMenuTabs(self, tabName):
        raise NotImplementedError
        return

    def hide(self):
        raise NotImplementedError
        return

    def checkForGuestARequirements(self, withoutResourceCheck=False):
        raise NotImplementedError
        return

    def checkForTournamentRequirements(self, withoutHintSkippedCheck=False):
        raise NotImplementedError
        return

    def checkForMarketplaceRequirements(self, withoutHintSkippedCheck=False):
        raise NotImplementedError
        return


class IGiftMachineController(IGameController):
    onBuyStateChanged = None
    onRedButtonStateChanged = None
    onRedButtonPress = None
    onSkipAnimStateChanged = None
    onLootListInfoUpdated = None
    onLootListInfoWindowStateChanged = None
    onGoToBuyTokens = None

    @property
    def isBuyingCoinsAvailable(self):
        raise NotImplementedError
        return

    @property
    def isBuyCoinVisited(self):
        raise NotImplementedError
        return

    @property
    def isEnable(self):
        raise NotImplementedError
        return

    @property
    def isGiftMachineBusy(self):
        raise NotImplementedError
        return

    @property
    def machineState(self):
        raise NotImplementedError
        return

    @property
    def canApplyCoin(self):
        raise NotImplementedError
        return

    @property
    def canSkipAnim(self):
        raise NotImplementedError
        return

    @property
    def canRedButtonPress(self):
        raise NotImplementedError
        return

    def updateGiftMachineBusyStatus(self, isBusy):
        raise NotImplementedError
        return

    def setInRequestState(self, isInRequest):
        raise NotImplementedError
        return

    def setMachineState(self, state):
        raise NotImplementedError
        return

    def goToBuyState(self):
        raise NotImplementedError
        return

    def getLootListInfo(self):
        raise NotImplementedError
        return


class IFriendServiceController(IGameController):
    onFriendHangarEnter = None
    onFriendHangarExit = None
    onFriendServiceStateChanged = None
    onBestFriendsUpdated = None
    onSwitchFriendCollectingState = None

    @property
    def isInFriendHangar(self):
        raise NotImplementedError
        return

    @property
    def friendHangarSpaId(self):
        raise NotImplementedError
        return

    @property
    def isServiceEnabled(self):
        raise NotImplementedError
        return

    @property
    def friendList(self):
        raise NotImplementedError
        return

    @property
    def maxBestFriendsCount(self):
        raise NotImplementedError
        return

    @property
    def bestFriendList(self):
        raise NotImplementedError
        return

    @wg_async.wg_async
    def enterFriendHangar(self, spaId):
        raise NotImplementedError
        return

    def leaveFriendHangar(self):
        raise NotImplementedError
        return

    def preLeaveFriendHangar(self):
        raise NotImplementedError
        return

    def getBestFriendsResourceData(self):
        raise NotImplementedError
        return

    @wg_async.wg_async
    def updateFriendList(self):
        raise NotImplementedError
        return

    @property
    def hasBeenUpdatedOnce(self):
        raise NotImplementedError
        return

    def getFriendState(self):
        raise NotImplementedError
        return

    def getFriendCollectingCooldownTime(self):
        raise NotImplementedError
        return

    def getFriendTokens(self):
        raise NotImplementedError
        return

    def addBestFriend(self, spaId):
        raise NotImplementedError
        return

    def deleteBestFriend(self, spaId):
        raise NotImplementedError
        return

    def collectFriendResources(self):
        raise NotImplementedError
        return

    def getFriendName(self, spaId):
        raise NotImplementedError
        return

    def isFriendOnline(self, spaId):
        raise NotImplementedError
        return


class ICelebritySceneController(IGameController):
    onQuestsUpdated = None

    @property
    def isInChallengeView(self):
        raise NotImplementedError
        return

    @property
    def isChallengeCompleted(self):
        raise NotImplementedError
        return

    @property
    def hasNewCompletedQuests(self):
        raise NotImplementedError
        return

    @property
    def quests(self):
        raise NotImplementedError
        return

    @property
    def tokens(self):
        raise NotImplementedError
        return

    @property
    def marathonQuests(self):
        raise NotImplementedError
        return

    @property
    def completedDayQuestsMask(self):
        raise NotImplementedError
        return

    @property
    def fullyCompletedDayQuestsMask(self):
        raise NotImplementedError
        return

    @property
    def questsCount(self):
        raise NotImplementedError
        return

    @property
    def completedQuestsCount(self):
        raise NotImplementedError
        return

    @property
    def fullyCompletedQuestsCount(self):
        raise NotImplementedError
        return

    def onEnterChallenge(self):
        raise NotImplementedError
        return

    def onExitChallenge(self):
        raise NotImplementedError
        return


class ICelebrityController(IGameController):
    onCelebActionTokenUpdated = None
    onCelebCompletedTokensUpdated = None

    def getAllTokens(self, guestNames=None, actionTypes=None):
        raise NotImplementedError
        return

    def getAllReceivedTokens(self, guestNames=None, actionTypes=None):
        raise NotImplementedError
        return

    def getCompletedGuestQuestsCount(self, guestName):
        raise NotImplementedError
        return

    def isGuestQuestsCompletedFully(self, guestNames):
        raise NotImplementedError
        return

    def isGuestQuestCompleted(self, guestQuest):
        raise NotImplementedError
        return

    def doActionByCelebActionToken(self, tokenID):
        raise NotImplementedError
        return


class IGFNotificationsController(IGameController):
    onBattleQueueStateUpdated = None

    def selectRandomBattle(self, callback):
        raise NotImplementedError
        return
