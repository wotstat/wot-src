from enum import Enum
from frameworks.wulf import ViewModel

class DamageIndicatorTypeEnum(Enum):
    NONE = b'none'
    PENETRATION = b'penetration'
    RICOCHET = b'ricochet'


class GrinchDamageIndicatorModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(GrinchDamageIndicatorModel, self).__init__(properties=properties, commands=commands)
        return

    def getAngle(self):
        return self._getReal(0)

    def setAngle(self, value):
        self._setReal(0, value)
        return

    def getType(self):
        return DamageIndicatorTypeEnum(self._getString(1))

    def setType(self, value):
        self._setString(1, value.value)
        return

    def _initialize(self):
        super(GrinchDamageIndicatorModel, self)._initialize()
        self._addRealProperty(b'angle', 0.0)
        self._addStringProperty(b'type', DamageIndicatorTypeEnum.NONE.value)
        return
