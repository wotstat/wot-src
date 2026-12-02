from gui.impl.wrappers.user_list_model import UserListModel
from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.notifications.ho_reward_notification_model import HoRewardNotificationModel

class HoPiggyBankSingleRewardModel(NotificationBaseModel):
    __slots__ = (b'onStylePreview', b'onGoToFriends')

    def __init__(self, properties=4, commands=2):
        super(HoPiggyBankSingleRewardModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def rewards(self):
        return self._getViewModel(1)

    @staticmethod
    def getRewardsType():
        return HoRewardNotificationModel

    def getIsButtonDisabled(self):
        return self._getBool(2)

    def setIsButtonDisabled(self, value):
        self._setBool(2, value)
        return

    def getIsStyle(self):
        return self._getBool(3)

    def setIsStyle(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(HoPiggyBankSingleRewardModel, self)._initialize()
        self._addViewModelProperty(b'rewards', UserListModel())
        self._addBoolProperty(b'isButtonDisabled', False)
        self._addBoolProperty(b'isStyle', False)
        self.onStylePreview = self._addCommand(b'onStylePreview')
        self.onGoToFriends = self._addCommand(b'onGoToFriends')
        return
