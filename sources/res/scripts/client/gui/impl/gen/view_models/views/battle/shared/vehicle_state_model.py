from frameworks.wulf import ViewModel

class VehicleStateModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=5, commands=0):
        super(VehicleStateModel, self).__init__(properties=properties, commands=commands)
        return

    def getObservedID(self):
        return self._getNumber(0)

    def setObservedID(self, value):
        self._setNumber(0, value)
        return

    def getCurrentID(self):
        return self._getNumber(1)

    def setCurrentID(self, value):
        self._setNumber(1, value)
        return

    def getIsRespawnAvailable(self):
        return self._getBool(2)

    def setIsRespawnAvailable(self, value):
        self._setBool(2, value)
        return

    def getIsAlive(self):
        return self._getBool(3)

    def setIsAlive(self, value):
        self._setBool(3, value)
        return

    def getIsFPV(self):
        return self._getBool(4)

    def setIsFPV(self, value):
        self._setBool(4, value)
        return

    def _initialize(self):
        super(VehicleStateModel, self)._initialize()
        self._addNumberProperty(b'observedID', 0)
        self._addNumberProperty(b'currentID', 0)
        self._addBoolProperty(b'isRespawnAvailable', False)
        self._addBoolProperty(b'isAlive', True)
        self._addBoolProperty(b'isFPV', True)
        return
