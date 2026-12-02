from frameworks.wulf import ViewModel

class IntroViewModel(ViewModel):
    __slots__ = (b'onContinue', b'onClose')

    def __init__(self, properties=2, commands=2):
        super(IntroViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getEndTime(self):
        return self._getNumber(0)

    def setEndTime(self, value):
        self._setNumber(0, value)
        return

    def getShowAnimation(self):
        return self._getBool(1)

    def setShowAnimation(self, value):
        self._setBool(1, value)
        return

    def _initialize(self):
        super(IntroViewModel, self)._initialize()
        self._addNumberProperty(b'endTime', 0)
        self._addBoolProperty(b'showAnimation', False)
        self.onContinue = self._addCommand(b'onContinue')
        self.onClose = self._addCommand(b'onClose')
        return
