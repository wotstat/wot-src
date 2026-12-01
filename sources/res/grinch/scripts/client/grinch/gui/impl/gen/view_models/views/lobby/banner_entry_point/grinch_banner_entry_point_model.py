from enum import Enum
from frameworks.wulf import ViewModel

class State(Enum):
    INTRO = b'intro'
    INPROGRESS = b'inProgress'
    COMPLETED = b'completed'
    FROZEN = b'frozen'
    BATTLESFINISHED = b'battlesFinished'


class PerformanceRiskEnum(Enum):
    LOWRISK = b'lowRisk'
    MEDIUMRISK = b'mediumRisk'
    HIGHRISK = b'highRisk'


class GrinchBannerEntryPointModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=8, commands=0):
        super(GrinchBannerEntryPointModel, self).__init__(properties=properties, commands=commands)
        return

    def getDate(self):
        return self._getNumber(0)

    def setDate(self, value):
        self._setNumber(0, value)
        return

    def getEndDate(self):
        return self._getNumber(1)

    def setEndDate(self, value):
        self._setNumber(1, value)
        return

    def getPerformanceRisk(self):
        return PerformanceRiskEnum(self._getString(2))

    def setPerformanceRisk(self, value):
        self._setString(2, value.value)
        return

    def getMaxProgressionStep(self):
        return self._getNumber(3)

    def setMaxProgressionStep(self, value):
        self._setNumber(3, value)
        return

    def getFinishedLevelsCount(self):
        return self._getNumber(4)

    def setFinishedLevelsCount(self, value):
        self._setNumber(4, value)
        return

    def getNextTimeEnable(self):
        return self._getNumber(5)

    def setNextTimeEnable(self, value):
        self._setNumber(5, value)
        return

    def getState(self):
        return State(self._getString(6))

    def setState(self, value):
        self._setString(6, value.value)
        return

    def getShowClaimableRewards(self):
        return self._getBool(7)

    def setShowClaimableRewards(self, value):
        self._setBool(7, value)
        return

    def _initialize(self):
        super(GrinchBannerEntryPointModel, self)._initialize()
        self._addNumberProperty(b'date', 0)
        self._addNumberProperty(b'endDate', 0)
        self._addStringProperty(b'performanceRisk')
        self._addNumberProperty(b'maxProgressionStep', 1)
        self._addNumberProperty(b'finishedLevelsCount', 0)
        self._addNumberProperty(b'nextTimeEnable', 0)
        self._addStringProperty(b'state')
        self._addBoolProperty(b'showClaimableRewards', False)
        return
