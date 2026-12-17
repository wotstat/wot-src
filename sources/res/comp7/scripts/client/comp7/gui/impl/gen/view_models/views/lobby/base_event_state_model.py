from enum import Enum
from frameworks.wulf import ViewModel

class State(Enum):
    NONE = b'none'
    BAN = b'ban'
    PREANNOUNCE = b'preannounce'
    NOVEHICLES = b'noVehicles'
    NOTENOUGHVEHICLES = b'notEnoughVehicles'
    QUALIFICATION = b'qualification'
    CEASEFIREAVAILABLE = b'ceasefireAvailable'
    CEASEFIREUNAVAILABLE = b'ceasefireUnavailable'
    MODEOFFLINE = b'modeOffline'
    SEASONEND = b'seasonEnd'


class BaseEventStateModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(BaseEventStateModel, self).__init__(properties=properties, commands=commands)
        return

    def getState(self):
        return State(self._getString(0))

    def setState(self, value):
        self._setString(0, value.value)
        return

    def _initialize(self):
        super(BaseEventStateModel, self)._initialize()
        self._addStringProperty(b'state')
        return
