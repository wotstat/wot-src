from enum import Enum
from frameworks.wulf import Array, ViewModel
from grinch.gui.impl.gen.view_models.views.battle.grinch_base_capture_model import GrinchBaseCaptureModel
from grinch.gui.impl.gen.view_models.views.battle.grinch_damage_indicator_model import GrinchDamageIndicatorModel
from grinch.gui.impl.gen.view_models.views.battle.grinch_hud.ability_model import AbilityModel
from grinch.gui.impl.gen.view_models.views.battle.grinch_hud.missile_hud_model import MissileHudModel
from grinch.gui.impl.gen.view_models.views.battle.grinch_hud.tank_panel_model import TankPanelModel
from grinch.gui.impl.gen.view_models.views.battle.grinch_marker_model import GrinchMarkerModel
from grinch.gui.impl.gen.view_models.views.battle.team_players_model import TeamPlayersModel
from grinch.gui.impl.gen.view_models.views.battle.team_score_model import TeamScoreModel
from grinch.gui.impl.gen.view_models.views.battle.update_markers_counter_model import UpdateMarkersCounterModel

class AnnouncementIconEnum(Enum):
    NONE = b''
    GIFT = b'gift'
    BIGGIFT = b'bigGift'
    FIRST = b'first'
    SECOND = b'second'
    THIRD = b'third'
    BASES = b'bases'
    SOMEONEISCAPTURING = b'someone_is_capturing'
    YOUARECAPTURING = b'you_are_capturing'
    BASECAPTUREDA = b'base_captured_a'
    BASECAPTUREDB = b'base_captured_b'
    BASECAPTUREDC = b'base_captured_c'


class GrinchHudViewModel(ViewModel):
    __slots__ = (b'onMockUpdate',)

    def __init__(self, properties=30, commands=1):
        super(GrinchHudViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def allies(self):
        return self._getViewModel(0)

    @staticmethod
    def getAlliesType():
        return TeamPlayersModel

    @property
    def enemies1(self):
        return self._getViewModel(1)

    @staticmethod
    def getEnemies1Type():
        return TeamPlayersModel

    @property
    def enemies2(self):
        return self._getViewModel(2)

    @staticmethod
    def getEnemies2Type():
        return TeamPlayersModel

    @property
    def tankPanel(self):
        return self._getViewModel(3)

    @staticmethod
    def getTankPanelType():
        return TankPanelModel

    @property
    def missileHud(self):
        return self._getViewModel(4)

    @staticmethod
    def getMissileHudType():
        return MissileHudModel

    @property
    def updateMarkersCounter(self):
        return self._getViewModel(5)

    @staticmethod
    def getUpdateMarkersCounterType():
        return UpdateMarkersCounterModel

    def getIsRespawning(self):
        return self._getBool(6)

    def setIsRespawning(self, value):
        self._setBool(6, value)
        return

    def getIsGameStarting(self):
        return self._getBool(7)

    def setIsGameStarting(self, value):
        self._setBool(7, value)
        return

    def getScoreLimit(self):
        return self._getNumber(8)

    def setScoreLimit(self, value):
        self._setNumber(8, value)
        return

    def getCarryingBigItems(self):
        return self._getNumber(9)

    def setCarryingBigItems(self, value):
        self._setNumber(9, value)
        return

    def getCarryingItems(self):
        return self._getNumber(10)

    def setCarryingItems(self, value):
        self._setNumber(10, value)
        return

    def getItemsLimit(self):
        return self._getNumber(11)

    def setItemsLimit(self, value):
        self._setNumber(11, value)
        return

    def getTeamScore(self):
        return self._getArray(12)

    def setTeamScore(self, value):
        self._setArray(12, value)
        return

    @staticmethod
    def getTeamScoreType():
        return TeamScoreModel

    def getAbilities(self):
        return self._getArray(13)

    def setAbilities(self, value):
        self._setArray(13, value)
        return

    @staticmethod
    def getAbilitiesType():
        return AbilityModel

    def getIsAnnouncementVisible(self):
        return self._getBool(14)

    def setIsAnnouncementVisible(self, value):
        self._setBool(14, value)
        return

    def getAnnouncementCountdownTargetTime(self):
        return self._getReal(15)

    def setAnnouncementCountdownTargetTime(self, value):
        self._setReal(15, value)
        return

    def getAnnouncementHeading(self):
        return self._getString(16)

    def setAnnouncementHeading(self, value):
        self._setString(16, value)
        return

    def getHasHeadingBanner(self):
        return self._getBool(17)

    def setHasHeadingBanner(self, value):
        self._setBool(17, value)
        return

    def getAnnouncementHeadingAbove(self):
        return self._getString(18)

    def setAnnouncementHeadingAbove(self, value):
        self._setString(18, value)
        return

    def getAnnouncementIcon(self):
        return AnnouncementIconEnum(self._getString(19))

    def setAnnouncementIcon(self, value):
        self._setString(19, value.value)
        return

    def getDamageIndicators(self):
        return self._getArray(20)

    def setDamageIndicators(self, value):
        self._setArray(20, value)
        return

    @staticmethod
    def getDamageIndicatorsType():
        return GrinchDamageIndicatorModel

    def getTurretLimit(self):
        return self._getNumber(21)

    def setTurretLimit(self, value):
        self._setNumber(21, value)
        return

    def getDeployedTurrets(self):
        return self._getNumber(22)

    def setDeployedTurrets(self, value):
        self._setNumber(22, value)
        return

    def getTurretsAvailable(self):
        return self._getNumber(23)

    def setTurretsAvailable(self, value):
        self._setNumber(23, value)
        return

    def getTurretStackReloadTimeLeft(self):
        return self._getReal(24)

    def setTurretStackReloadTimeLeft(self, value):
        self._setReal(24, value)
        return

    def getTurretStackReloadTime(self):
        return self._getReal(25)

    def setTurretStackReloadTime(self, value):
        self._setReal(25, value)
        return

    def getBaseMarkers(self):
        return self._getArray(26)

    def setBaseMarkers(self, value):
        self._setArray(26, value)
        return

    @staticmethod
    def getBaseMarkersType():
        return GrinchMarkerModel

    def getBasesCapturing(self):
        return self._getArray(27)

    def setBasesCapturing(self, value):
        self._setArray(27, value)
        return

    @staticmethod
    def getBasesCapturingType():
        return GrinchBaseCaptureModel

    def getShowCapturingBaseIndex(self):
        return self._getNumber(28)

    def setShowCapturingBaseIndex(self, value):
        self._setNumber(28, value)
        return

    def getCarryingPresents(self):
        return self._getArray(29)

    def setCarryingPresents(self, value):
        self._setArray(29, value)
        return

    @staticmethod
    def getCarryingPresentsType():
        return bool

    def _initialize(self):
        super(GrinchHudViewModel, self)._initialize()
        self._addViewModelProperty(b'allies', TeamPlayersModel())
        self._addViewModelProperty(b'enemies1', TeamPlayersModel())
        self._addViewModelProperty(b'enemies2', TeamPlayersModel())
        self._addViewModelProperty(b'tankPanel', TankPanelModel())
        self._addViewModelProperty(b'missileHud', MissileHudModel())
        self._addViewModelProperty(b'updateMarkersCounter', UpdateMarkersCounterModel())
        self._addBoolProperty(b'isRespawning', False)
        self._addBoolProperty(b'isGameStarting', True)
        self._addNumberProperty(b'scoreLimit', 0)
        self._addNumberProperty(b'carryingBigItems', 0)
        self._addNumberProperty(b'carryingItems', 0)
        self._addNumberProperty(b'itemsLimit', 4)
        self._addArrayProperty(b'teamScore', Array())
        self._addArrayProperty(b'abilities', Array())
        self._addBoolProperty(b'isAnnouncementVisible', False)
        self._addRealProperty(b'announcementCountdownTargetTime', -1)
        self._addStringProperty(b'announcementHeading', b'')
        self._addBoolProperty(b'hasHeadingBanner', False)
        self._addStringProperty(b'announcementHeadingAbove', b'')
        self._addStringProperty(b'announcementIcon', AnnouncementIconEnum.NONE.value)
        self._addArrayProperty(b'damageIndicators', Array())
        self._addNumberProperty(b'turretLimit', 0)
        self._addNumberProperty(b'deployedTurrets', 0)
        self._addNumberProperty(b'turretsAvailable', -1)
        self._addRealProperty(b'turretStackReloadTimeLeft', 0.0)
        self._addRealProperty(b'turretStackReloadTime', 0.0)
        self._addArrayProperty(b'baseMarkers', Array())
        self._addArrayProperty(b'basesCapturing', Array())
        self._addNumberProperty(b'showCapturingBaseIndex', -1)
        self._addArrayProperty(b'carryingPresents', Array())
        self.onMockUpdate = self._addCommand(b'onMockUpdate')
        return
