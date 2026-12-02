from grinch_progression.gui.impl.gen.view_models.views.lobby.views.enums import HintState
from frameworks.wulf import Array, ViewModel
from grinch_progression.gui.impl.gen.view_models.views.lobby.views.mission_model import MissionModel
from grinch_progression.gui.impl.gen.view_models.views.lobby.views.rewards_model import RewardsModel
from grinch_progression.gui.impl.gen.view_models.views.lobby.views.tank_card_model import TankCardModel

class GameBoardViewModel(ViewModel):
    __slots__ = (b'onClaimReward', b'onClose', b'onOpenLobbyMenu', b'onSetHeaderFooterVisibility', b'onCompletedMissionShown', b'onChangeTank', b'onShowGameBoardInfo', b'onViewLoaded')

    def __init__(self, properties=15, commands=8):
        super(GameBoardViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getSelectedVehicleIntCD(self):
        return self._getNumber(0)

    def setSelectedVehicleIntCD(self, value):
        self._setNumber(0, value)
        return

    def getIsTabSwitching(self):
        return self._getBool(1)

    def setIsTabSwitching(self, value):
        self._setBool(1, value)
        return

    def getEventStartDate(self):
        return self._getNumber(2)

    def setEventStartDate(self, value):
        self._setNumber(2, value)
        return

    def getEventEndDate(self):
        return self._getNumber(3)

    def setEventEndDate(self, value):
        self._setNumber(3, value)
        return

    def getMissionRefreshTime(self):
        return self._getNumber(4)

    def setMissionRefreshTime(self, value):
        self._setNumber(4, value)
        return

    def getPrevPoints(self):
        return self._getNumber(5)

    def setPrevPoints(self, value):
        self._setNumber(5, value)
        return

    def getTankProgression(self):
        return self._getNumber(6)

    def setTankProgression(self, value):
        self._setNumber(6, value)
        return

    def getPoints(self):
        return self._getNumber(7)

    def setPoints(self, value):
        self._setNumber(7, value)
        return

    def getMaxPoints(self):
        return self._getNumber(8)

    def setMaxPoints(self, value):
        self._setNumber(8, value)
        return

    def getIsLastDay(self):
        return self._getBool(9)

    def setIsLastDay(self, value):
        self._setBool(9, value)
        return

    def getMissions(self):
        return self._getArray(10)

    def setMissions(self, value):
        self._setArray(10, value)
        return

    @staticmethod
    def getMissionsType():
        return MissionModel

    def getRewards(self):
        return self._getArray(11)

    def setRewards(self, value):
        self._setArray(11, value)
        return

    @staticmethod
    def getRewardsType():
        return RewardsModel

    def getTankCards(self):
        return self._getArray(12)

    def setTankCards(self, value):
        self._setArray(12, value)
        return

    @staticmethod
    def getTankCardsType():
        return TankCardModel

    def getHintState(self):
        return HintState(self._getString(13))

    def setHintState(self, value):
        self._setString(13, value.value)
        return

    def getIsHintVisible(self):
        return self._getBool(14)

    def setIsHintVisible(self, value):
        self._setBool(14, value)
        return

    def _initialize(self):
        super(GameBoardViewModel, self)._initialize()
        self._addNumberProperty(b'selectedVehicleIntCD', 0)
        self._addBoolProperty(b'isTabSwitching', False)
        self._addNumberProperty(b'eventStartDate', 0)
        self._addNumberProperty(b'eventEndDate', 0)
        self._addNumberProperty(b'missionRefreshTime', 0)
        self._addNumberProperty(b'prevPoints', 0)
        self._addNumberProperty(b'tankProgression', 0)
        self._addNumberProperty(b'points', 0)
        self._addNumberProperty(b'maxPoints', 1000)
        self._addBoolProperty(b'isLastDay', False)
        self._addArrayProperty(b'missions', Array())
        self._addArrayProperty(b'rewards', Array())
        self._addArrayProperty(b'tankCards', Array())
        self._addStringProperty(b'hintState', HintState.NONE.value)
        self._addBoolProperty(b'isHintVisible', False)
        self.onClaimReward = self._addCommand(b'onClaimReward')
        self.onClose = self._addCommand(b'onClose')
        self.onOpenLobbyMenu = self._addCommand(b'onOpenLobbyMenu')
        self.onSetHeaderFooterVisibility = self._addCommand(b'onSetHeaderFooterVisibility')
        self.onCompletedMissionShown = self._addCommand(b'onCompletedMissionShown')
        self.onChangeTank = self._addCommand(b'onChangeTank')
        self.onShowGameBoardInfo = self._addCommand(b'onShowGameBoardInfo')
        self.onViewLoaded = self._addCommand(b'onViewLoaded')
        return
