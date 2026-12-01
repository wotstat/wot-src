from frameworks.wulf import ViewModel
from gui.impl.wrappers.user_list_model import UserListModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.reward_item_model import RewardItemModel

class HoEntryPointBannerTooltipModel(ViewModel):
    __slots__ = ()
    STATE_INTRO = b'intro'
    STATE_IN_PROGRESS = b'inProgress'
    STATE_MAXED = b'maxed'

    def __init__(self, properties=7, commands=0):
        super(HoEntryPointBannerTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def rewards(self):
        return self._getViewModel(0)

    @staticmethod
    def getRewardsType():
        return RewardItemModel

    def getLevel(self):
        return self._getNumber(1)

    def setLevel(self, value):
        self._setNumber(1, value)
        return

    def getCurrentPoints(self):
        return self._getNumber(2)

    def setCurrentPoints(self, value):
        self._setNumber(2, value)
        return

    def getMaxPoints(self):
        return self._getNumber(3)

    def setMaxPoints(self, value):
        self._setNumber(3, value)
        return

    def getIsRomanNumbersAllowed(self):
        return self._getBool(4)

    def setIsRomanNumbersAllowed(self, value):
        self._setBool(4, value)
        return

    def getTimeLeft(self):
        return self._getNumber(5)

    def setTimeLeft(self, value):
        self._setNumber(5, value)
        return

    def getProgressionState(self):
        return self._getString(6)

    def setProgressionState(self, value):
        self._setString(6, value)
        return

    def _initialize(self):
        super(HoEntryPointBannerTooltipModel, self)._initialize()
        self._addViewModelProperty(b'rewards', UserListModel())
        self._addNumberProperty(b'level', 1)
        self._addNumberProperty(b'currentPoints', 0)
        self._addNumberProperty(b'maxPoints', 1)
        self._addBoolProperty(b'isRomanNumbersAllowed', False)
        self._addNumberProperty(b'timeLeft', 0)
        self._addStringProperty(b'progressionState', b'')
        return
