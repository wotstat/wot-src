from enum import Enum
from frameworks.wulf import ViewModel

class CollectorTooltipType(Enum):
    AVAILABLE = b'available'
    AVAILABLEEXTRA = b'availableExtra'
    COLLECTED = b'collected'
    UNAVAILABLE = b'unavailable'
    FINISHED = b'finished'


class HoResourceCollectorTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(HoResourceCollectorTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getType(self):
        return CollectorTooltipType(self._getString(0))

    def setType(self, value):
        self._setString(0, value.value)
        return

    def getCooldown(self):
        return self._getNumber(1)

    def setCooldown(self, value):
        self._setNumber(1, value)
        return

    def getBaseCollectAmount(self):
        return self._getNumber(2)

    def setBaseCollectAmount(self, value):
        self._setNumber(2, value)
        return

    def getExtraCollectAmount(self):
        return self._getNumber(3)

    def setExtraCollectAmount(self, value):
        self._setNumber(3, value)
        return

    def _initialize(self):
        super(HoResourceCollectorTooltipModel, self)._initialize()
        self._addStringProperty(b'type')
        self._addNumberProperty(b'cooldown', 0)
        self._addNumberProperty(b'baseCollectAmount', 0)
        self._addNumberProperty(b'extraCollectAmount', 0)
        return
