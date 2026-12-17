from frameworks.wulf import ViewModel

class EventLoadingViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(EventLoadingViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getCurrentProgress(self):
        return self._getNumber(0)

    def setCurrentProgress(self, value):
        self._setNumber(0, value)
        return

    def getArenaGeometryName(self):
        return self._getString(1)

    def setArenaGeometryName(self, value):
        self._setString(1, value)
        return

    def getDifficultyLevel(self):
        return self._getNumber(2)

    def setDifficultyLevel(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(EventLoadingViewModel, self)._initialize()
        self._addNumberProperty(b'currentProgress', 0)
        self._addStringProperty(b'arenaGeometryName', b'')
        self._addNumberProperty(b'difficultyLevel', 0)
        return
