from enum import Enum
from frameworks.wulf import ViewModel

class SlotState(Enum):
    UNAVAILABLE = b'unavailable'
    AVAILABLE = b'available'
    SELECTED = b'selected'
    DISABLED = b'disabled'
    LOCKED = b'locked'


class SlotType(Enum):
    DECORATION = b'decoration'
    SACKOWNER = b'sackOwner'


class ToyModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=6, commands=0):
        super(ToyModel, self).__init__(properties=properties, commands=commands)
        return

    def getToyID(self):
        return self._getNumber(0)

    def setToyID(self, value):
        self._setNumber(0, value)
        return

    def getIcon(self):
        return self._getString(1)

    def setIcon(self, value):
        self._setString(1, value)
        return

    def getIsNew(self):
        return self._getBool(2)

    def setIsNew(self, value):
        self._setBool(2, value)
        return

    def getSlotType(self):
        return SlotType(self._getString(3))

    def setSlotType(self, value):
        self._setString(3, value.value)
        return

    def getState(self):
        return SlotState(self._getString(4))

    def setState(self, value):
        self._setString(4, value.value)
        return

    def getDropSource(self):
        return self._getString(5)

    def setDropSource(self, value):
        self._setString(5, value)
        return

    def _initialize(self):
        super(ToyModel, self)._initialize()
        self._addNumberProperty(b'toyID', 0)
        self._addStringProperty(b'icon', b'')
        self._addBoolProperty(b'isNew', False)
        self._addStringProperty(b'slotType')
        self._addStringProperty(b'state')
        self._addStringProperty(b'dropSource', b'')
        return
