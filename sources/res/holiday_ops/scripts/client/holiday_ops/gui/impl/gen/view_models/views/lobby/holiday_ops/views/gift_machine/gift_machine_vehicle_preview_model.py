from frameworks.wulf import ViewModel
from gui.impl.gen.view_models.common.vehicle_info_model import VehicleInfoModel

class GiftMachineVehiclePreviewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(GiftMachineVehiclePreviewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def vehicleInfo(self):
        return self._getViewModel(0)

    @staticmethod
    def getVehicleInfoType():
        return VehicleInfoModel

    def getRentDays(self):
        return self._getNumber(1)

    def setRentDays(self, value):
        self._setNumber(1, value)
        return

    def getRentBattles(self):
        return self._getNumber(2)

    def setRentBattles(self, value):
        self._setNumber(2, value)
        return

    def getVehIntCD(self):
        return self._getNumber(3)

    def setVehIntCD(self, value):
        self._setNumber(3, value)
        return

    def _initialize(self):
        super(GiftMachineVehiclePreviewModel, self)._initialize()
        self._addViewModelProperty(b'vehicleInfo', VehicleInfoModel())
        self._addNumberProperty(b'rentDays', 0)
        self._addNumberProperty(b'rentBattles', 0)
        self._addNumberProperty(b'vehIntCD', 0)
        return
