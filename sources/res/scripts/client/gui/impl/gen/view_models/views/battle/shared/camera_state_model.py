from enum import Enum
from frameworks.wulf import ViewModel

class KillCamState(Enum):
    NONE = b'none'
    INACTIVE = b'inactive'
    PREPARING = b'preparing'
    STARTING = b'starting'
    ACTIVE = b'active'
    PAUSE = b'pause'
    RESUME = b'resume'
    ENDING = b'ending'
    FINISHED = b'finished'


class SpectatorMode(Enum):
    NONE = b'none'
    FOLLOW = b'follow'
    FREECAM = b'freeCam'


class CameraStateModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(CameraStateModel, self).__init__(properties=properties, commands=commands)
        return

    def getCtrlMode(self):
        return self._getString(0)

    def setCtrlMode(self, value):
        self._setString(0, value)
        return

    def getKillCamState(self):
        return KillCamState(self._getString(1))

    def setKillCamState(self, value):
        self._setString(1, value.value)
        return

    def getIsSimplifiedKillCam(self):
        return self._getBool(2)

    def setIsSimplifiedKillCam(self, value):
        self._setBool(2, value)
        return

    def getSpectatorMode(self):
        return SpectatorMode(self._getString(3))

    def setSpectatorMode(self, value):
        self._setString(3, value.value)
        return

    def _initialize(self):
        super(CameraStateModel, self)._initialize()
        self._addStringProperty(b'ctrlMode', b'')
        self._addStringProperty(b'killCamState', KillCamState.NONE.value)
        self._addBoolProperty(b'isSimplifiedKillCam', False)
        self._addStringProperty(b'spectatorMode', SpectatorMode.NONE.value)
        return
