from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.tooltips.discount_vehicle_card import DiscountVehicleCard

class DiscountVehicleCardTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(DiscountVehicleCardTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getVehicleName(self):
        return self._getString(0)

    def setVehicleName(self, value):
        self._setString(0, value)
        return

    def getVehiclesList(self):
        return self._getArray(1)

    def setVehiclesList(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getVehiclesListType():
        return DiscountVehicleCard

    def _initialize(self):
        super(DiscountVehicleCardTooltipModel, self)._initialize()
        self._addStringProperty(b'vehicleName', b'')
        self._addArrayProperty(b'vehiclesList', Array())
        return
