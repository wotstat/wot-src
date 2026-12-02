from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.sack_reward_model import SackRewardModel

class HoSacksModel(ViewModel):
    __slots__ = (b'onOpenSack', b'onOpenAnimationStart', b'onOpenAnimationEnd')

    def __init__(self, properties=10, commands=3):
        super(HoSacksModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsReady(self):
        return self._getBool(0)

    def setIsReady(self, value):
        self._setBool(0, value)
        return

    def getMissionsCompleted(self):
        return self._getNumber(1)

    def setMissionsCompleted(self, value):
        self._setNumber(1, value)
        return

    def getMissionsTotal(self):
        return self._getNumber(2)

    def setMissionsTotal(self, value):
        self._setNumber(2, value)
        return

    def getMissionsCountdown(self):
        return self._getNumber(3)

    def setMissionsCountdown(self, value):
        self._setNumber(3, value)
        return

    def getMissionDescription(self):
        return self._getString(4)

    def setMissionDescription(self, value):
        self._setString(4, value)
        return

    def getLevel(self):
        return self._getNumber(5)

    def setLevel(self, value):
        self._setNumber(5, value)
        return

    def getCount(self):
        return self._getNumber(6)

    def setCount(self, value):
        self._setNumber(6, value)
        return

    def getIsSacksMarkerShown(self):
        return self._getBool(7)

    def setIsSacksMarkerShown(self, value):
        self._setBool(7, value)
        return

    def getRewards(self):
        return self._getArray(8)

    def setRewards(self, value):
        self._setArray(8, value)
        return

    @staticmethod
    def getRewardsType():
        return SackRewardModel

    def getIsOpening(self):
        return self._getBool(9)

    def setIsOpening(self, value):
        self._setBool(9, value)
        return

    def _initialize(self):
        super(HoSacksModel, self)._initialize()
        self._addBoolProperty(b'isReady', False)
        self._addNumberProperty(b'missionsCompleted', 0)
        self._addNumberProperty(b'missionsTotal', 0)
        self._addNumberProperty(b'missionsCountdown', 0)
        self._addStringProperty(b'missionDescription', b'')
        self._addNumberProperty(b'level', 0)
        self._addNumberProperty(b'count', 0)
        self._addBoolProperty(b'isSacksMarkerShown', False)
        self._addArrayProperty(b'rewards', Array())
        self._addBoolProperty(b'isOpening', False)
        self.onOpenSack = self._addCommand(b'onOpenSack')
        self.onOpenAnimationStart = self._addCommand(b'onOpenAnimationStart')
        self.onOpenAnimationEnd = self._addCommand(b'onOpenAnimationEnd')
        return
