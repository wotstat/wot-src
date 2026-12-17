from enum import Enum
from frameworks.wulf import ViewModel

class ArenaPeriod(Enum):
    IDLE = b'idle'
    WAITING = b'waiting'
    PREBATTLE = b'prebattle'
    BATTLE = b'battle'
    AFTERBATTLE = b'afterbattle'


class BattleStateModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=5, commands=0):
        super(BattleStateModel, self).__init__(properties=properties, commands=commands)
        return

    def getArenaPeriod(self):
        return ArenaPeriod(self._getString(0))

    def setArenaPeriod(self, value):
        self._setString(0, value.value)
        return

    def getIsReplay(self):
        return self._getBool(1)

    def setIsReplay(self, value):
        self._setBool(1, value)
        return

    def getIsLoading(self):
        return self._getBool(2)

    def setIsLoading(self, value):
        self._setBool(2, value)
        return

    def getIsPrebattleSetupActive(self):
        return self._getBool(3)

    def setIsPrebattleSetupActive(self, value):
        self._setBool(3, value)
        return

    def getIsPrebattleHighlights(self):
        return self._getBool(4)

    def setIsPrebattleHighlights(self, value):
        self._setBool(4, value)
        return

    def _initialize(self):
        super(BattleStateModel, self)._initialize()
        self._addStringProperty(b'arenaPeriod', ArenaPeriod.IDLE.value)
        self._addBoolProperty(b'isReplay', False)
        self._addBoolProperty(b'isLoading', False)
        self._addBoolProperty(b'isPrebattleSetupActive', False)
        self._addBoolProperty(b'isPrebattleHighlights', False)
        return
