from frameworks.wulf import ViewModel

class HoReplacementTimerTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HoReplacementTimerTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getTimeTill(self):
        return self._getNumber(0)

    def setTimeTill(self, value):
        self._setNumber(0, value)
        return

    def getIsAvailable(self):
        return self._getBool(1)

    def setIsAvailable(self, value):
        self._setBool(1, value)
        return

    def getIsFinished(self):
        return self._getBool(2)

    def setIsFinished(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(HoReplacementTimerTooltipModel, self)._initialize()
        self._addNumberProperty(b'timeTill', 0)
        self._addBoolProperty(b'isAvailable', False)
        self._addBoolProperty(b'isFinished', False)
        return
