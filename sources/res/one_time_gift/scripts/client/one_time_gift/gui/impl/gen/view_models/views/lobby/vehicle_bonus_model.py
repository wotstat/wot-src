from enum import IntEnum
from gui.impl.gen.view_models.views.lobby.battle_pass.reward_item_model import RewardItemModel

class RentTypeEnum(IntEnum):
    NONE = 0
    DAYS = 1
    BATTLES = 2
    WINS = 3


class VehicleBonusModel(RewardItemModel):
    __slots__ = ()

    def __init__(self, properties=25, commands=0):
        super(VehicleBonusModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsElite(self):
        return self._getBool(17)

    def setIsElite(self, value):
        self._setBool(17, value)
        return

    def getVehicleName(self):
        return self._getString(18)

    def setVehicleName(self, value):
        self._setString(18, value)
        return

    def getVehicleType(self):
        return self._getString(19)

    def setVehicleType(self, value):
        self._setString(19, value)
        return

    def getVehicleLvl(self):
        return self._getNumber(20)

    def setVehicleLvl(self, value):
        self._setNumber(20, value)
        return

    def getTechName(self):
        return self._getString(21)

    def setTechName(self, value):
        self._setString(21, value)
        return

    def getNation(self):
        return self._getString(22)

    def setNation(self, value):
        self._setString(22, value)
        return

    def getVehicleRentType(self):
        return RentTypeEnum(self._getNumber(23))

    def setVehicleRentType(self, value):
        self._setNumber(23, value.value)
        return

    def getVehicleRentValue(self):
        return self._getNumber(24)

    def setVehicleRentValue(self, value):
        self._setNumber(24, value)
        return

    def _initialize(self):
        super(VehicleBonusModel, self)._initialize()
        self._addBoolProperty(b'isElite', False)
        self._addStringProperty(b'vehicleName', b'')
        self._addStringProperty(b'vehicleType', b'')
        self._addNumberProperty(b'vehicleLvl', 0)
        self._addStringProperty(b'techName', b'')
        self._addStringProperty(b'nation', b'')
        self._addNumberProperty(b'vehicleRentType')
        self._addNumberProperty(b'vehicleRentValue', 0)
        return
