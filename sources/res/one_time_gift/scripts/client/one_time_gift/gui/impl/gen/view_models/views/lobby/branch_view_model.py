from frameworks.wulf import Array, ViewModel
from one_time_gift.gui.impl.gen.view_models.views.lobby.branch_vehicle_info_model import BranchVehicleInfoModel

class BranchViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(BranchViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getId(self):
        return self._getNumber(0)

    def setId(self, value):
        self._setNumber(0, value)
        return

    def getVehiclesList(self):
        return self._getArray(1)

    def setVehiclesList(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getVehiclesListType():
        return BranchVehicleInfoModel

    def getNumVehiclesToCredit(self):
        return self._getNumber(2)

    def setNumVehiclesToCredit(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(BranchViewModel, self)._initialize()
        self._addNumberProperty(b'id', 0)
        self._addArrayProperty(b'vehiclesList', Array())
        self._addNumberProperty(b'numVehiclesToCredit', 0)
        return
