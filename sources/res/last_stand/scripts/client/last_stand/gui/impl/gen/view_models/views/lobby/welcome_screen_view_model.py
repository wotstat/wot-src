from frameworks.wulf import ViewModel

class WelcomeScreenViewModel(ViewModel):
    __slots__ = (b'onClose',)

    def __init__(self, properties=1, commands=1):
        super(WelcomeScreenViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsReadyToShow(self):
        return self._getBool(0)

    def setIsReadyToShow(self, value):
        self._setBool(0, value)
        return

    def _initialize(self):
        super(WelcomeScreenViewModel, self)._initialize()
        self._addBoolProperty(b'isReadyToShow', False)
        self.onClose = self._addCommand(b'onClose')
        return
