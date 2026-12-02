from enum import Enum
from frameworks.wulf import ViewModel

class SackState(Enum):
    AVAILABLE = b'available'
    RECEIVED = b'received'
    LOCKED = b'locked'


class BundleSackModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(BundleSackModel, self).__init__(properties=properties, commands=commands)
        return

    def getBundleType(self):
        return self._getString(0)

    def setBundleType(self, value):
        self._setString(0, value)
        return

    def getSackState(self):
        return SackState(self._getString(1))

    def setSackState(self, value):
        self._setString(1, value.value)
        return

    def _initialize(self):
        super(BundleSackModel, self)._initialize()
        self._addStringProperty(b'bundleType', b'')
        self._addStringProperty(b'sackState')
        return
