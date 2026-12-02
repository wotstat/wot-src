from gui.impl.wrappers.user_list_model import UserListModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_with_roman_numbers_model import HoWithRomanNumbersModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.level_rewards_group_model import LevelRewardsGroupModel

class HoRewardsRendererModel(HoWithRomanNumbersModel):
    __slots__ = ()

    def __init__(self, properties=6, commands=0):
        super(HoRewardsRendererModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def rewardsGroup(self):
        return self._getViewModel(1)

    @staticmethod
    def getRewardsGroupType():
        return LevelRewardsGroupModel

    def getIdx(self):
        return self._getNumber(2)

    def setIdx(self, value):
        self._setNumber(2, value)
        return

    def getLevelText(self):
        return self._getString(3)

    def setLevelText(self, value):
        self._setString(3, value)
        return

    def getIsLevelAchieved(self):
        return self._getBool(4)

    def setIsLevelAchieved(self, value):
        self._setBool(4, value)
        return

    def getIsCurrentLevel(self):
        return self._getBool(5)

    def setIsCurrentLevel(self, value):
        self._setBool(5, value)
        return

    def _initialize(self):
        super(HoRewardsRendererModel, self)._initialize()
        self._addViewModelProperty(b'rewardsGroup', UserListModel())
        self._addNumberProperty(b'idx', 0)
        self._addStringProperty(b'levelText', b'')
        self._addBoolProperty(b'isLevelAchieved', False)
        self._addBoolProperty(b'isCurrentLevel', False)
        return
