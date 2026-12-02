from enum import Enum
from frameworks.wulf import ViewModel

class MarkerType(Enum):
    FRIEND = b'friend'
    DEFAULT = b'default'


class HoTotalResourceMarkerModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(HoTotalResourceMarkerModel, self).__init__(properties=properties, commands=commands)
        return

    def getAmount(self):
        return self._getNumber(0)

    def setAmount(self, value):
        self._setNumber(0, value)
        return

    def getMarkerType(self):
        return MarkerType(self._getString(1))

    def setMarkerType(self, value):
        self._setString(1, value.value)
        return

    def getIsVisible(self):
        return self._getBool(2)

    def setIsVisible(self, value):
        self._setBool(2, value)
        return

    def getIsDisabled(self):
        return self._getBool(3)

    def setIsDisabled(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(HoTotalResourceMarkerModel, self)._initialize()
        self._addNumberProperty(b'amount', 0)
        self._addStringProperty(b'markerType')
        self._addBoolProperty(b'isVisible', True)
        self._addBoolProperty(b'isDisabled', False)
        return
