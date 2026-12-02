from gui.impl.gen.view_models.common.vehicle_info_model import VehicleInfoModel

class BranchVehicleInfoModel(VehicleInfoModel):
    __slots__ = ()

    def __init__(self, properties=22, commands=0):
        super(BranchVehicleInfoModel, self).__init__(properties=properties, commands=commands)
        return

    def getIcon(self):
        return self._getString(17)

    def setIcon(self, value):
        self._setString(17, value)
        return

    def getIconSmall(self):
        return self._getString(18)

    def setIconSmall(self, value):
        self._setString(18, value)
        return

    def getUnlocked(self):
        return self._getBool(19)

    def setUnlocked(self, value):
        self._setBool(19, value)
        return

    def getObtained(self):
        return self._getBool(20)

    def setObtained(self, value):
        self._setBool(20, value)
        return

    def getId(self):
        return self._getNumber(21)

    def setId(self, value):
        self._setNumber(21, value)
        return

    def _initialize(self):
        super(BranchVehicleInfoModel, self)._initialize()
        self._addStringProperty(b'icon', b'')
        self._addStringProperty(b'iconSmall', b'')
        self._addBoolProperty(b'unlocked', False)
        self._addBoolProperty(b'obtained', False)
        self._addNumberProperty(b'id', 0)
        return
