from enum import Enum
from gui.impl.gen.view_models.common.user_name_model import UserNameModel

class VehicleTypeEnum(Enum):
    LIGHTTANK = b'lightTank'
    MEDIUMTANK = b'mediumTank'
    HEAVYTANK = b'heavyTank'


class PlatoonEnum(Enum):
    NONE = b''
    PLATOON1 = b'platoon1'
    PLATOON2 = b'platoon2'
    PLATOON3 = b'platoon3'
    PLATOON4 = b'platoon4'
    PLATOON5 = b'platoon5'
    PLATOON6 = b'platoon6'
    PLATOON7 = b'platoon7'


class GrinchPlayerModel(UserNameModel):
    __slots__ = ()

    def __init__(self, properties=20, commands=0):
        super(GrinchPlayerModel, self).__init__(properties=properties, commands=commands)
        return

    def getScore(self):
        return self._getNumber(10)

    def setScore(self, value):
        self._setNumber(10, value)
        return

    def getVehicleName(self):
        return self._getString(11)

    def setVehicleName(self, value):
        self._setString(11, value)
        return

    def getVehicleType(self):
        return VehicleTypeEnum(self._getString(12))

    def setVehicleType(self, value):
        self._setString(12, value.value)
        return

    def getCarryingItems(self):
        return self._getNumber(13)

    def setCarryingItems(self, value):
        self._setNumber(13, value)
        return

    def getBigCarryingItems(self):
        return self._getNumber(14)

    def setBigCarryingItems(self, value):
        self._setNumber(14, value)
        return

    def getPlatoon(self):
        return PlatoonEnum(self._getString(15))

    def setPlatoon(self, value):
        self._setString(15, value.value)
        return

    def getIsCurrentPlayer(self):
        return self._getBool(16)

    def setIsCurrentPlayer(self, value):
        self._setBool(16, value)
        return

    def getIsDead(self):
        return self._getBool(17)

    def setIsDead(self, value):
        self._setBool(17, value)
        return

    def getIsCurrentPlatoon(self):
        return self._getBool(18)

    def setIsCurrentPlatoon(self, value):
        self._setBool(18, value)
        return

    def getKills(self):
        return self._getNumber(19)

    def setKills(self, value):
        self._setNumber(19, value)
        return

    def _initialize(self):
        super(GrinchPlayerModel, self)._initialize()
        self._addNumberProperty(b'score', 0)
        self._addStringProperty(b'vehicleName', b'')
        self._addStringProperty(b'vehicleType', VehicleTypeEnum.LIGHTTANK.value)
        self._addNumberProperty(b'carryingItems', 0)
        self._addNumberProperty(b'bigCarryingItems', 0)
        self._addStringProperty(b'platoon')
        self._addBoolProperty(b'isCurrentPlayer', False)
        self._addBoolProperty(b'isDead', False)
        self._addBoolProperty(b'isCurrentPlatoon', False)
        self._addNumberProperty(b'kills', 0)
        return
