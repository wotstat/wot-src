from enum import Enum
from frameworks.wulf import ViewModel

class AnimationState(Enum):
    DISABLED = b'disabled'
    AVAILABLE = b'available'
    COLLECTING = b'collecting'


class MarkerType(Enum):
    FRIEND = b'friend'
    DEFAULT = b'default'


class HoResourceMarkerModel(ViewModel):
    __slots__ = (b'onAnimationEnd', b'onAnimationStart')

    def __init__(self, properties=5, commands=2):
        super(HoResourceMarkerModel, self).__init__(properties=properties, commands=commands)
        return

    def getResourceType(self):
        return self._getString(0)

    def setResourceType(self, value):
        self._setString(0, value)
        return

    def getCollectAmount(self):
        return self._getNumber(1)

    def setCollectAmount(self, value):
        self._setNumber(1, value)
        return

    def getAnimationState(self):
        return AnimationState(self._getString(2))

    def setAnimationState(self, value):
        self._setString(2, value.value)
        return

    def getMarkerType(self):
        return MarkerType(self._getString(3))

    def setMarkerType(self, value):
        self._setString(3, value.value)
        return

    def getIsVisible(self):
        return self._getBool(4)

    def setIsVisible(self, value):
        self._setBool(4, value)
        return

    def _initialize(self):
        super(HoResourceMarkerModel, self)._initialize()
        self._addStringProperty(b'resourceType', b'')
        self._addNumberProperty(b'collectAmount', 0)
        self._addStringProperty(b'animationState')
        self._addStringProperty(b'markerType')
        self._addBoolProperty(b'isVisible', True)
        self.onAnimationEnd = self._addCommand(b'onAnimationEnd')
        self.onAnimationStart = self._addCommand(b'onAnimationStart')
        return
