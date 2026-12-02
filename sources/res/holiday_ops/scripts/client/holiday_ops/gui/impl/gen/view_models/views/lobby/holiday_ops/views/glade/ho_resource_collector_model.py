from enum import Enum
from frameworks.wulf import ViewModel

class CollectState(Enum):
    AVAILABLE = b'available'
    AVAILABLEEXTRA = b'availableExtra'
    COLLECTED = b'collected'
    UNAVAILABLE = b'unavailable'
    UNAVAILABLEEXTRA = b'unavailableExtra'
    FINISHED = b'finished'
    FINISHEDHIDDEN = b'finishedHidden'


class HoResourceCollectorModel(ViewModel):
    __slots__ = (b'onCollect', b'onHideFinishedStatus', b'pollCollectCooldown')

    def __init__(self, properties=6, commands=3):
        super(HoResourceCollectorModel, self).__init__(properties=properties, commands=commands)
        return

    def getCollectState(self):
        return CollectState(self._getString(0))

    def setCollectState(self, value):
        self._setString(0, value.value)
        return

    def getBaseCollectAmount(self):
        return self._getNumber(1)

    def setBaseCollectAmount(self, value):
        self._setNumber(1, value)
        return

    def getExtraCollectAmount(self):
        return self._getNumber(2)

    def setExtraCollectAmount(self, value):
        self._setNumber(2, value)
        return

    def getCooldown(self):
        return self._getNumber(3)

    def setCooldown(self, value):
        self._setNumber(3, value)
        return

    def getSkippedDays(self):
        return self._getNumber(4)

    def setSkippedDays(self, value):
        self._setNumber(4, value)
        return

    def getIsTriggerHintAnimationShown(self):
        return self._getBool(5)

    def setIsTriggerHintAnimationShown(self, value):
        self._setBool(5, value)
        return

    def _initialize(self):
        super(HoResourceCollectorModel, self)._initialize()
        self._addStringProperty(b'collectState')
        self._addNumberProperty(b'baseCollectAmount', 0)
        self._addNumberProperty(b'extraCollectAmount', 0)
        self._addNumberProperty(b'cooldown', 0)
        self._addNumberProperty(b'skippedDays', 0)
        self._addBoolProperty(b'isTriggerHintAnimationShown', False)
        self.onCollect = self._addCommand(b'onCollect')
        self.onHideFinishedStatus = self._addCommand(b'onHideFinishedStatus')
        self.pollCollectCooldown = self._addCommand(b'pollCollectCooldown')
        return
