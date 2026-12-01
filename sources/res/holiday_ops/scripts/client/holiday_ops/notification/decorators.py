from __future__ import absolute_import
import uuid
from gui.impl import backport
from gui.impl.gen import R
from gui.impl.lobby.gf_notifications.cache import getCache
from gui.prb_control.entities.listener import IGlobalListener
from gui.shared.notifications import NotificationGroup, NotificationGuiSettings, NotificationPriorityLevel
from gui.shared.utils.functions import makeTooltip
from helpers import dependency
from holiday_ops.constants import HolidayOpsGFNotificationTemplates
from holiday_ops.skeletons.game_control import IHolidayOpsController
from messenger import g_settings
from notification.decorators import MessageDecorator
from notification.settings import NOTIFICATION_BUTTON_STATE, NOTIFICATION_TYPE

class HOMessageButtonDecorator(MessageDecorator, IGlobalListener):
    _hoController = dependency.descriptor(IHolidayOpsController)

    def __init__(self, entityID, entity=None, settings=None, model=None):
        super(HOMessageButtonDecorator, self).__init__(entityID, entity, settings, model)
        self.startGlobalListening()
        self._hoController.onStateChanged += self.__doUpdateButtons
        return

    def clear(self):
        self.stopGlobalListening()
        self._hoController.onStateChanged -= self.__doUpdateButtons
        super(HOMessageButtonDecorator, self).clear()
        return

    def onEnqueued(self, queueType, *args):
        self.__updateButtonsOnQueueChanged()
        return

    def onDequeued(self, queueType, *args):
        self.__updateButtonsOnQueueChanged()
        return

    def onUnitFlagsChanged(self, flags, timeLeft):
        self.__doUpdateButtons()
        return

    def _make(self, entity=None, settings=None):
        self._updateEntityButtons()
        super(HOMessageButtonDecorator, self)._make(entity, settings)
        return

    def _updateEntityButtons(self):
        if self._entity is None:
            return
        else:
            buttonsLayout = self._entity.get(b'buttonsLayout')
            if not buttonsLayout:
                return
            state, tooltip = self._getButtonState()
            self._entity.setdefault(b'buttonsStates', {}).update({b'submit': state})
            buttonsLayout[0][b'tooltip'] = tooltip
            return

    def _getButtonState(self):
        state, tooltip = NOTIFICATION_BUTTON_STATE.DEFAULT, b''
        bodyId = None
        if self.prbEntity is not None and self.prbEntity.isInQueue():
            state = NOTIFICATION_BUTTON_STATE.VISIBLE
            bodyId = R.strings.system_messages.queue.isInQueue()
        elif not self._isButtonEnabled():
            state = NOTIFICATION_BUTTON_STATE.VISIBLE
            if self._hoController.isSuspended():
                bodyId = R.strings.holiday_ops.notification.suspend()
            elif self._hoController.isFinished():
                bodyId = R.strings.holiday_ops.notification.finish()
        if bodyId:
            tooltip = makeTooltip(body=backport.text(bodyId))
        return (state, tooltip)

    def _updateButtons(self):
        if self._model is not None:
            self._model.updateNotification(self.getType(), self._entityID, self._entity, False)
        return

    def _isButtonEnabled(self):
        return self._hoController.isEnabled()

    def __doUpdateButtons(self):
        self._updateEntityButtons()
        self._updateButtons()
        return

    def __updateButtonsOnQueueChanged(self):
        if self._entity is not None and self._entity.get(b'buttonsLayout'):
            self.__doUpdateButtons()
        return


class HOSackOwnerReminderDecorator(HOMessageButtonDecorator):

    def __init__(self, entityID, model=None):
        super(HOSackOwnerReminderDecorator, self).__init__(entityID, self.__makeEntity(), self.__makeSettings(), model)
        return

    def getGroup(self):
        return NotificationGroup.OFFER

    def getType(self):
        return NOTIFICATION_TYPE.HO_SACK_OWNER_REMINDER

    def __makeEntity(self):
        return g_settings.msgTemplates.format(HolidayOpsGFNotificationTemplates.HO_SACK_OWNER_REMINDER, data={b'linkageData': {b'gfDataID': (str(uuid.uuid4()))}})

    def __makeSettings(self):
        return NotificationGuiSettings(isNotify=True, priorityLevel=NotificationPriorityLevel.MEDIUM)


class HOResourceReminderDecorator(HOMessageButtonDecorator):

    def __init__(self, entityID, model=None, data=None):
        self.__gfDataID = str(uuid.uuid4())
        getCache().setPayload(self.__gfDataID, data[b'linkageData'])
        super(HOResourceReminderDecorator, self).__init__(entityID, self.__makeEntity(), self.__makeSettings(), model)
        return

    def getGroup(self):
        return NotificationGroup.OFFER

    def getType(self):
        return NOTIFICATION_TYPE.HO_RESOURCE_REMINDER

    def __makeEntity(self):
        return g_settings.msgTemplates.format(HolidayOpsGFNotificationTemplates.HO_RESOURCES_REMINDER, data={b'linkageData': {b'gfDataID': (self.__gfDataID)}})

    def __makeSettings(self):
        return NotificationGuiSettings(isNotify=True, priorityLevel=NotificationPriorityLevel.MEDIUM)


class HOFriendResourceCollectingAvailableDecorator(HOMessageButtonDecorator):

    def getType(self):
        return NOTIFICATION_TYPE.HO_FRIEND_RESOURCE_COLLECTING_AVAILABLE


class HOFriendResourceReminderDecorator(HOMessageButtonDecorator):

    def __init__(self, entityID, model=None, data=None):
        self.__gfDataID = str(uuid.uuid4())
        getCache().setPayload(self.__gfDataID, data[b'linkageData'])
        super(HOFriendResourceReminderDecorator, self).__init__(entityID, self.__makeEntity(data), self.__makeSettings(), model)
        return

    def getGroup(self):
        return NotificationGroup.OFFER

    def getType(self):
        return NOTIFICATION_TYPE.HO_FRIEND_RESOURCE_REMINDER

    def __makeEntity(self, data):
        return g_settings.msgTemplates.format(HolidayOpsGFNotificationTemplates.HO_RESOURCES_REMINDER, data={b'linkageData': {b'gfDataID': (self.__gfDataID)}})

    def __makeSettings(self):
        return NotificationGuiSettings(isNotify=True, priorityLevel=NotificationPriorityLevel.MEDIUM)


class HONoFriendsReminderDecorator(HOMessageButtonDecorator):

    def __init__(self, entityID, model=None, data=None):
        self.__gfDataID = str(uuid.uuid4())
        getCache().setPayload(self.__gfDataID, data[b'linkageData'])
        super(HONoFriendsReminderDecorator, self).__init__(entityID, self.__makeEntity(data), self.__makeSettings(), model)
        return

    def getGroup(self):
        return NotificationGroup.OFFER

    def getType(self):
        return NOTIFICATION_TYPE.HO_NO_FRIENDS_REMINDER

    def __makeEntity(self, data):
        return g_settings.msgTemplates.format(HolidayOpsGFNotificationTemplates.HO_RESOURCES_REMINDER, data={b'linkageData': {b'gfDataID': (self.__gfDataID)}})

    def __makeSettings(self):
        return NotificationGuiSettings(isNotify=True, priorityLevel=NotificationPriorityLevel.MEDIUM)


class HOMarketplaceAvailableDecorator(HOMessageButtonDecorator):

    def __init__(self, entityID, model=None):
        super(HOMarketplaceAvailableDecorator, self).__init__(entityID, self.__makeEntity(), self.__makeSettings(), model)
        return

    def getGroup(self):
        return NotificationGroup.INFO

    def getType(self):
        return NOTIFICATION_TYPE.HO_MARKETPLACE_AVAILABLE

    def __makeEntity(self):
        return g_settings.msgTemplates.format(b'marketplaceAvailable')

    def __makeSettings(self):
        return NotificationGuiSettings(isNotify=True, priorityLevel=NotificationPriorityLevel.LOW)
