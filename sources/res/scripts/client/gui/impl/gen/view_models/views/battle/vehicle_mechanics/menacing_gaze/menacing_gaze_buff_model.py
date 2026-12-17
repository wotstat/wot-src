from enum import Enum
from frameworks.wulf import ViewModel

class BuffName(Enum):
    DAMAGE = b'damage'


class MenacingGazeBuffModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(MenacingGazeBuffModel, self).__init__(properties=properties, commands=commands)
        return

    def getName(self):
        return BuffName(self._getString(0))

    def setName(self, value):
        self._setString(0, value.value)
        return

    def getValue(self):
        return self._getNumber(1)

    def setValue(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(MenacingGazeBuffModel, self)._initialize()
        self._addStringProperty(b'name', BuffName.DAMAGE.value)
        self._addNumberProperty(b'value', 0)
        return
