from enum import Enum
from frameworks.wulf import ViewModel

class ValueType(Enum):
    NONE = b'none'
    MUL = b'mul'
    ADD = b'add'
    SHARE = b'share'


class HotNColdModifierValueModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HotNColdModifierValueModel, self).__init__(properties=properties, commands=commands)
        return

    def getValue(self):
        return self._getReal(0)

    def setValue(self, value):
        self._setReal(0, value)
        return

    def getValueType(self):
        return ValueType(self._getString(1))

    def setValueType(self, value):
        self._setString(1, value.value)
        return

    def getIsBuff(self):
        return self._getBool(2)

    def setIsBuff(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(HotNColdModifierValueModel, self)._initialize()
        self._addRealProperty(b'value', 0.0)
        self._addStringProperty(b'valueType')
        self._addBoolProperty(b'isBuff', True)
        return
