from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.reward_item_model import RewardItemModel

class HoVehicleBonusModel(RewardItemModel):
    __slots__ = ()

    def __init__(self, properties=21, commands=0):
        super(HoVehicleBonusModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsElite(self):
        return self._getBool(16)

    def setIsElite(self, value):
        self._setBool(16, value)
        return

    def getVehicleName(self):
        return self._getString(17)

    def setVehicleName(self, value):
        self._setString(17, value)
        return

    def getVehicleType(self):
        return self._getString(18)

    def setVehicleType(self, value):
        self._setString(18, value)
        return

    def getNation(self):
        return self._getString(19)

    def setNation(self, value):
        self._setString(19, value)
        return

    def getVehicleLvl(self):
        return self._getNumber(20)

    def setVehicleLvl(self, value):
        self._setNumber(20, value)
        return

    def _initialize(self):
        super(HoVehicleBonusModel, self)._initialize()
        self._addBoolProperty(b'isElite', True)
        self._addStringProperty(b'vehicleName', b'')
        self._addStringProperty(b'vehicleType', b'')
        self._addStringProperty(b'nation', b'')
        self._addNumberProperty(b'vehicleLvl', 0)
        return
