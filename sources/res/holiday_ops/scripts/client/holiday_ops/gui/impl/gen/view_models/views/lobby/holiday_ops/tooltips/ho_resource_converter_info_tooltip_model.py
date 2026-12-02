from enum import Enum
from frameworks.wulf import ViewModel

class ConverterInfoTooltipType(Enum):
    FROM = b'from'
    TO = b'to'


class HoResourceConverterInfoTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(HoResourceConverterInfoTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getTooltipType(self):
        return ConverterInfoTooltipType(self._getString(0))

    def setTooltipType(self, value):
        self._setString(0, value.value)
        return

    def getMultiple(self):
        return self._getNumber(1)

    def setMultiple(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(HoResourceConverterInfoTooltipModel, self)._initialize()
        self._addStringProperty(b'tooltipType')
        self._addNumberProperty(b'multiple', 0)
        return
