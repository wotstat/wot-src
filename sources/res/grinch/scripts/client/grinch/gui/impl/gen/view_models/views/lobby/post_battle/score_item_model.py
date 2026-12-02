from enum import Enum
from frameworks.wulf import ViewModel

class ScoreTypeEnum(Enum):
    DAMAGECAUSED = b'damage_caused'
    DESTROYED = b'destroyed'
    SPOTANDDAMAGEASSIST = b'spot_and_damage_assist'
    BASEDEFENDED = b'base_defended'
    DELIVERED = b'delivered'
    ABILITYASSIST = b'ability_assist'
    RAM = b'ram'


class ScoreItemModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(ScoreItemModel, self).__init__(properties=properties, commands=commands)
        return

    def getType(self):
        return ScoreTypeEnum(self._getString(0))

    def setType(self, value):
        self._setString(0, value.value)
        return

    def getScore(self):
        return self._getNumber(1)

    def setScore(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(ScoreItemModel, self)._initialize()
        self._addStringProperty(b'type', ScoreTypeEnum.DAMAGECAUSED.value)
        self._addNumberProperty(b'score', 0)
        return
