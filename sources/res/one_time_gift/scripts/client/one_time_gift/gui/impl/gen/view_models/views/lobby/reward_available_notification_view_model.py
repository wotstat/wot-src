from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class RewardAvailableNotificationViewModel(NotificationBaseModel):
    __slots__ = (b'onClose', b'onClaimReward')

    def __init__(self, properties=3, commands=2):
        super(RewardAvailableNotificationViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getTimeLeft(self):
        return self._getNumber(1)

    def setTimeLeft(self, value):
        self._setNumber(1, value)
        return

    def getIsDisabled(self):
        return self._getBool(2)

    def setIsDisabled(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(RewardAvailableNotificationViewModel, self)._initialize()
        self._addNumberProperty(b'timeLeft', 0)
        self._addBoolProperty(b'isDisabled', False)
        self.onClose = self._addCommand(b'onClose')
        self.onClaimReward = self._addCommand(b'onClaimReward')
        return
