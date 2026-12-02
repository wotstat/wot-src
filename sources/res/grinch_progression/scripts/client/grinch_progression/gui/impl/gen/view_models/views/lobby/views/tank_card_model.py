from enum import Enum
from grinch_progression.gui.impl.gen.view_models.views.lobby.views.enums import VehicleRole
from frameworks.wulf import Array, ViewModel
from grinch_progression.gui.impl.gen.view_models.views.lobby.views.ability_model import AbilityModel

class VehicleStates(Enum):
    DEFAULT = b'default'
    INBATTLE = b'inBattle'
    INPLATOON = b'inPlatoon'
    NOTSUITABLE = b'notSuitable'


class TankCardModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(TankCardModel, self).__init__(properties=properties, commands=commands)
        return

    def getResourceKey(self):
        return self._getString(0)

    def setResourceKey(self, value):
        self._setString(0, value)
        return

    def getBonusPoints(self):
        return self._getNumber(1)

    def setBonusPoints(self, value):
        self._setNumber(1, value)
        return

    def getIntCD(self):
        return self._getNumber(2)

    def setIntCD(self, value):
        self._setNumber(2, value)
        return

    def getVehicleState(self):
        return VehicleStates(self._getString(3))

    def setVehicleState(self, value):
        self._setString(3, value.value)
        return

    def getRole(self):
        return VehicleRole(self._getString(4))

    def setRole(self, value):
        self._setString(4, value.value)
        return

    def getIsAllDailyMissionsCompleted(self):
        return self._getBool(5)

    def setIsAllDailyMissionsCompleted(self, value):
        self._setBool(5, value)
        return

    def getAbilities(self):
        return self._getArray(6)

    def setAbilities(self, value):
        self._setArray(6, value)
        return

    @staticmethod
    def getAbilitiesType():
        return AbilityModel

    def _initialize(self):
        super(TankCardModel, self)._initialize()
        self._addStringProperty(b'resourceKey', b'')
        self._addNumberProperty(b'bonusPoints', 0)
        self._addNumberProperty(b'intCD', 0)
        self._addStringProperty(b'vehicleState', VehicleStates.DEFAULT.value)
        self._addStringProperty(b'role', VehicleRole.CARRIER.value)
        self._addBoolProperty(b'isAllDailyMissionsCompleted', False)
        self._addArrayProperty(b'abilities', Array())
        return
