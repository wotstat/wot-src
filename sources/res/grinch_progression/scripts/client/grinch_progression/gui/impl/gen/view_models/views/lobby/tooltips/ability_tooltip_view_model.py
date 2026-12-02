from enum import Enum
from frameworks.wulf import ViewModel

class AbilityType(Enum):
    ABILITY = b'ability'
    GUN = b'gun'


class AbilityTooltipViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(AbilityTooltipViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getName(self):
        return self._getString(0)

    def setName(self, value):
        self._setString(0, value)
        return

    def getDescription(self):
        return self._getString(1)

    def setDescription(self, value):
        self._setString(1, value)
        return

    def getAbilityType(self):
        return AbilityType(self._getString(2))

    def setAbilityType(self, value):
        self._setString(2, value.value)
        return

    def getKeyString(self):
        return self._getString(3)

    def setKeyString(self, value):
        self._setString(3, value)
        return

    def getRadius(self):
        return self._getNumber(4)

    def setRadius(self, value):
        self._setNumber(4, value)
        return

    def getDuration(self):
        return self._getNumber(5)

    def setDuration(self, value):
        self._setNumber(5, value)
        return

    def getDebuffDuration(self):
        return self._getNumber(6)

    def setDebuffDuration(self, value):
        self._setNumber(6, value)
        return

    def _initialize(self):
        super(AbilityTooltipViewModel, self)._initialize()
        self._addStringProperty(b'name', b'')
        self._addStringProperty(b'description', b'')
        self._addStringProperty(b'abilityType', AbilityType.ABILITY.value)
        self._addStringProperty(b'keyString', b'')
        self._addNumberProperty(b'radius', 0)
        self._addNumberProperty(b'duration', 0)
        self._addNumberProperty(b'debuffDuration', 0)
        return
