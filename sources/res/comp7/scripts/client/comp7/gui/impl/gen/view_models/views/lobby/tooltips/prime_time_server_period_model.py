from frameworks.wulf import ViewModel

class PrimeTimeServerPeriodModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(PrimeTimeServerPeriodModel, self).__init__(properties=properties, commands=commands)
        return

    def getStartTime(self):
        return self._getNumber(0)

    def setStartTime(self, value):
        self._setNumber(0, value)
        return

    def getEndTime(self):
        return self._getNumber(1)

    def setEndTime(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(PrimeTimeServerPeriodModel, self)._initialize()
        self._addNumberProperty(b'startTime', 0)
        self._addNumberProperty(b'endTime', 0)
        return
