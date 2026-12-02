from frameworks.wulf import ViewModel

class SurpriseGiftViewModel(ViewModel):
    __slots__ = (b'onGoToHangar',)

    def __init__(self, properties=2, commands=1):
        super(SurpriseGiftViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getDescription(self):
        return self._getString(0)

    def setDescription(self, value):
        self._setString(0, value)
        return

    def getVehicleName(self):
        return self._getString(1)

    def setVehicleName(self, value):
        self._setString(1, value)
        return

    def _initialize(self):
        super(SurpriseGiftViewModel, self)._initialize()
        self._addStringProperty(b'description', b'')
        self._addStringProperty(b'vehicleName', b'')
        self.onGoToHangar = self._addCommand(b'onGoToHangar')
        return
