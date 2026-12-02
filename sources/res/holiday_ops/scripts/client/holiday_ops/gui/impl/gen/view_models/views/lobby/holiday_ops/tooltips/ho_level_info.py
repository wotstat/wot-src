from frameworks.wulf import ViewModel

class HoLevelInfo(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HoLevelInfo, self).__init__(properties=properties, commands=commands)
        return

    def getLevel(self):
        return self._getNumber(0)

    def setLevel(self, value):
        self._setNumber(0, value)
        return

    def getInitialPoints(self):
        return self._getNumber(1)

    def setInitialPoints(self, value):
        self._setNumber(1, value)
        return

    def getFinalPoints(self):
        return self._getNumber(2)

    def setFinalPoints(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(HoLevelInfo, self)._initialize()
        self._addNumberProperty(b'level', 0)
        self._addNumberProperty(b'initialPoints', 0)
        self._addNumberProperty(b'finalPoints', 0)
        return
