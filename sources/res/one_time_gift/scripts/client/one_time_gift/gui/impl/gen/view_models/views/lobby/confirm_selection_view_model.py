from frameworks.wulf import Array, ViewModel
from gui.impl.gen.view_models.views.lobby.common.vehicle_model import VehicleModel

class ConfirmSelectionViewModel(ViewModel):
    __slots__ = (b'onConfirm', b'onClose')

    def __init__(self, properties=3, commands=2):
        super(ConfirmSelectionViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getBranchName(self):
        return self._getString(0)

    def setBranchName(self, value):
        self._setString(0, value)
        return

    def getCreditedVehicles(self):
        return self._getArray(1)

    def setCreditedVehicles(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getCreditedVehiclesType():
        return VehicleModel

    def getObtainedVehicles(self):
        return self._getArray(2)

    def setObtainedVehicles(self, value):
        self._setArray(2, value)
        return

    @staticmethod
    def getObtainedVehiclesType():
        return VehicleModel

    def _initialize(self):
        super(ConfirmSelectionViewModel, self)._initialize()
        self._addStringProperty(b'branchName', b'')
        self._addArrayProperty(b'creditedVehicles', Array())
        self._addArrayProperty(b'obtainedVehicles', Array())
        self.onConfirm = self._addCommand(b'onConfirm')
        self.onClose = self._addCommand(b'onClose')
        return
