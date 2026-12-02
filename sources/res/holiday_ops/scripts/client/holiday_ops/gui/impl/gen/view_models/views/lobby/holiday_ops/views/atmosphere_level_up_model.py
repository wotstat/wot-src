from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.ho_constants import ButtonActionType
from frameworks.wulf import ViewModel
from gui.impl.wrappers.user_list_model import UserListModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.reward_item_model import RewardItemModel

class AtmosphereLevelUpModel(ViewModel):
    __slots__ = (b'onClose', b'onAction', b'onStylePreview', b'onGoToHangar')

    def __init__(self, properties=5, commands=4):
        super(AtmosphereLevelUpModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def rewards(self):
        return self._getViewModel(0)

    @staticmethod
    def getRewardsType():
        return RewardItemModel

    @property
    def hugeRewards(self):
        return self._getViewModel(1)

    @staticmethod
    def getHugeRewardsType():
        return RewardItemModel

    def getLevel(self):
        return self._getNumber(2)

    def setLevel(self, value):
        self._setNumber(2, value)
        return

    def getIsViewReady(self):
        return self._getBool(3)

    def setIsViewReady(self, value):
        self._setBool(3, value)
        return

    def getButtonAction(self):
        return ButtonActionType(self._getString(4))

    def setButtonAction(self, value):
        self._setString(4, value.value)
        return

    def _initialize(self):
        super(AtmosphereLevelUpModel, self)._initialize()
        self._addViewModelProperty(b'rewards', UserListModel())
        self._addViewModelProperty(b'hugeRewards', UserListModel())
        self._addNumberProperty(b'level', 0)
        self._addBoolProperty(b'isViewReady', False)
        self._addStringProperty(b'buttonAction')
        self.onClose = self._addCommand(b'onClose')
        self.onAction = self._addCommand(b'onAction')
        self.onStylePreview = self._addCommand(b'onStylePreview')
        self.onGoToHangar = self._addCommand(b'onGoToHangar')
        return
