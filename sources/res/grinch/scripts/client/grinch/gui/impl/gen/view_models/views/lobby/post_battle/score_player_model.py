from grinch.gui.impl.gen.view_models.views.battle.grinch_player_model import VehicleTypeEnum
from frameworks.wulf import ViewModel

class ScorePlayerModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=11, commands=0):
        super(ScorePlayerModel, self).__init__(properties=properties, commands=commands)
        return

    def getPlatoon(self):
        return self._getNumber(0)

    def setPlatoon(self, value):
        self._setNumber(0, value)
        return

    def getIsPlayerPlatoon(self):
        return self._getBool(1)

    def setIsPlayerPlatoon(self, value):
        self._setBool(1, value)
        return

    def getVehicle(self):
        return VehicleTypeEnum(self._getString(2))

    def setVehicle(self, value):
        self._setString(2, value.value)
        return

    def getName(self):
        return self._getString(3)

    def setName(self, value):
        self._setString(3, value)
        return

    def getScore(self):
        return self._getNumber(4)

    def setScore(self, value):
        self._setNumber(4, value)
        return

    def getIsCurrentPlayer(self):
        return self._getBool(5)

    def setIsCurrentPlayer(self, value):
        self._setBool(5, value)
        return

    def getIsSelectedPlayer(self):
        return self._getBool(6)

    def setIsSelectedPlayer(self, value):
        self._setBool(6, value)
        return

    def getDatabaseID(self):
        return self._getNumber(7)

    def setDatabaseID(self, value):
        self._setNumber(7, value)
        return

    def getIsFriend(self):
        return self._getBool(8)

    def setIsFriend(self, value):
        self._setBool(8, value)
        return

    def getIsBlocked(self):
        return self._getBool(9)

    def setIsBlocked(self, value):
        self._setBool(9, value)
        return

    def getCanInviteToPlatoon(self):
        return self._getBool(10)

    def setCanInviteToPlatoon(self, value):
        self._setBool(10, value)
        return

    def _initialize(self):
        super(ScorePlayerModel, self)._initialize()
        self._addNumberProperty(b'platoon', 0)
        self._addBoolProperty(b'isPlayerPlatoon', False)
        self._addStringProperty(b'vehicle', VehicleTypeEnum.LIGHTTANK.value)
        self._addStringProperty(b'name', b'')
        self._addNumberProperty(b'score', 0)
        self._addBoolProperty(b'isCurrentPlayer', False)
        self._addBoolProperty(b'isSelectedPlayer', False)
        self._addNumberProperty(b'databaseID', 0)
        self._addBoolProperty(b'isFriend', False)
        self._addBoolProperty(b'isBlocked', False)
        self._addBoolProperty(b'canInviteToPlatoon', False)
        return
