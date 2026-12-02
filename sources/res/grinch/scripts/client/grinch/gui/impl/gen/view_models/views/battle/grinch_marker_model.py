from enum import Enum
from frameworks.wulf import ViewModel

class MarkerTypeEnum(Enum):
    NONE = b'none'
    CENTRAL = b'central'
    YELLOW = b'yellow'
    BLUE = b'blue'
    MAGENTA = b'magenta'


class GrinchMarkerModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=10, commands=0):
        super(GrinchMarkerModel, self).__init__(properties=properties, commands=commands)
        return

    def getTeam(self):
        return self._getNumber(0)

    def setTeam(self, value):
        self._setNumber(0, value)
        return

    def getType(self):
        return MarkerTypeEnum(self._getString(1))

    def setType(self, value):
        self._setString(1, value.value)
        return

    def getPosx(self):
        return self._getReal(2)

    def setPosx(self, value):
        self._setReal(2, value)
        return

    def getPosy(self):
        return self._getReal(3)

    def setPosy(self, value):
        self._setReal(3, value)
        return

    def getScale(self):
        return self._getReal(4)

    def setScale(self, value):
        self._setReal(4, value)
        return

    def getDistance(self):
        return self._getNumber(5)

    def setDistance(self, value):
        self._setNumber(5, value)
        return

    def getAngle(self):
        return self._getReal(6)

    def setAngle(self, value):
        self._setReal(6, value)
        return

    def getIsVisible(self):
        return self._getBool(7)

    def setIsVisible(self, value):
        self._setBool(7, value)
        return

    def getIsEnemy(self):
        return self._getBool(8)

    def setIsEnemy(self, value):
        self._setBool(8, value)
        return

    def getScore(self):
        return self._getNumber(9)

    def setScore(self, value):
        self._setNumber(9, value)
        return

    def _initialize(self):
        super(GrinchMarkerModel, self)._initialize()
        self._addNumberProperty(b'team', 0)
        self._addStringProperty(b'type', MarkerTypeEnum.NONE.value)
        self._addRealProperty(b'posx', 0.0)
        self._addRealProperty(b'posy', 0.0)
        self._addRealProperty(b'scale', 1.0)
        self._addNumberProperty(b'distance', -1)
        self._addRealProperty(b'angle', 0.0)
        self._addBoolProperty(b'isVisible', False)
        self._addBoolProperty(b'isEnemy', False)
        self._addNumberProperty(b'score', 0)
        return
