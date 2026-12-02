from frameworks.wulf import ViewModel
from gui.impl.gen.view_models.common.vehicle_info_model import VehicleInfoModel

class DiscountDialogModel(ViewModel):
    __slots__ = (b'onAccept', b'onCancel')

    def __init__(self, properties=2, commands=2):
        super(DiscountDialogModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def vehicleInfo(self):
        return self._getViewModel(0)

    @staticmethod
    def getVehicleInfoType():
        return VehicleInfoModel

    def getDiscountInPercent(self):
        return self._getNumber(1)

    def setDiscountInPercent(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(DiscountDialogModel, self)._initialize()
        self._addViewModelProperty(b'vehicleInfo', VehicleInfoModel())
        self._addNumberProperty(b'discountInPercent', 0)
        self.onAccept = self._addCommand(b'onAccept')
        self.onCancel = self._addCommand(b'onCancel')
        return
