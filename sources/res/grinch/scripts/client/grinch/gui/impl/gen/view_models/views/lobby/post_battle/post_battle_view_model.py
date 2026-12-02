from enum import Enum
from frameworks.wulf import Array, ViewModel
from grinch.gui.impl.gen.view_models.views.lobby.post_battle.post_battle_mission_model import PostBattleMissionModel
from grinch.gui.impl.gen.view_models.views.lobby.post_battle.score_item_model import ScoreItemModel
from grinch.gui.impl.gen.view_models.views.lobby.post_battle.score_player_model import ScorePlayerModel

class TeamPlaceIconEnum(Enum):
    NONE = b''
    FIRST = b'first'
    SECOND = b'second'
    THIRD = b'third'


class TeamColorEnum(Enum):
    YELLOW = b'yellow'
    CYAN = b'cyan'
    MAGENTA = b'magenta'


class PostBattleViewModel(ViewModel):
    __slots__ = (b'onClose', b'onSelectedPlayerChange', b'onShowPlayerServiceRecord', b'onAddFriend', b'onRemoveFriend', b'onBlockPlayer', b'onUnblockPlayer', b'onWriteMessage', b'onInviteToPlatoon')

    def __init__(self, properties=14, commands=9):
        super(PostBattleViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def currentPlayer(self):
        return self._getViewModel(0)

    @staticmethod
    def getCurrentPlayerType():
        return ScorePlayerModel

    def getTeamColor(self):
        return TeamColorEnum(self._getString(1))

    def setTeamColor(self, value):
        self._setString(1, value.value)
        return

    def getTeamPlace(self):
        return TeamPlaceIconEnum(self._getString(2))

    def setTeamPlace(self, value):
        self._setString(2, value.value)
        return

    def getPlayerPlace(self):
        return self._getNumber(3)

    def setPlayerPlace(self, value):
        self._setNumber(3, value)
        return

    def getBattleOverTimestamp(self):
        return self._getNumber(4)

    def setBattleOverTimestamp(self, value):
        self._setNumber(4, value)
        return

    def getTotalCoinsEarned(self):
        return self._getNumber(5)

    def setTotalCoinsEarned(self, value):
        self._setNumber(5, value)
        return

    def getClassBonusCoins(self):
        return self._getNumber(6)

    def setClassBonusCoins(self, value):
        self._setNumber(6, value)
        return

    def getBattleScoreCoins(self):
        return self._getNumber(7)

    def setBattleScoreCoins(self, value):
        self._setNumber(7, value)
        return

    def getDailyQuests(self):
        return self._getArray(8)

    def setDailyQuests(self, value):
        self._setArray(8, value)
        return

    @staticmethod
    def getDailyQuestsType():
        return PostBattleMissionModel

    def getSelectedPlayerScoreItems(self):
        return self._getArray(9)

    def setSelectedPlayerScoreItems(self, value):
        self._setArray(9, value)
        return

    @staticmethod
    def getSelectedPlayerScoreItemsType():
        return ScoreItemModel

    def getCyanPlayers(self):
        return self._getArray(10)

    def setCyanPlayers(self, value):
        self._setArray(10, value)
        return

    @staticmethod
    def getCyanPlayersType():
        return ScorePlayerModel

    def getMagentaPlayers(self):
        return self._getArray(11)

    def setMagentaPlayers(self, value):
        self._setArray(11, value)
        return

    @staticmethod
    def getMagentaPlayersType():
        return ScorePlayerModel

    def getYellowPlayers(self):
        return self._getArray(12)

    def setYellowPlayers(self, value):
        self._setArray(12, value)
        return

    @staticmethod
    def getYellowPlayersType():
        return ScorePlayerModel

    def getTeamOrder(self):
        return self._getArray(13)

    def setTeamOrder(self, value):
        self._setArray(13, value)
        return

    @staticmethod
    def getTeamOrderType():
        return TeamColorEnum

    def _initialize(self):
        super(PostBattleViewModel, self)._initialize()
        self._addViewModelProperty(b'currentPlayer', ScorePlayerModel())
        self._addStringProperty(b'teamColor', TeamColorEnum.YELLOW.value)
        self._addStringProperty(b'teamPlace', TeamPlaceIconEnum.NONE.value)
        self._addNumberProperty(b'playerPlace', 0)
        self._addNumberProperty(b'battleOverTimestamp', 0)
        self._addNumberProperty(b'totalCoinsEarned', 0)
        self._addNumberProperty(b'classBonusCoins', 0)
        self._addNumberProperty(b'battleScoreCoins', 0)
        self._addArrayProperty(b'dailyQuests', Array())
        self._addArrayProperty(b'selectedPlayerScoreItems', Array())
        self._addArrayProperty(b'cyanPlayers', Array())
        self._addArrayProperty(b'magentaPlayers', Array())
        self._addArrayProperty(b'yellowPlayers', Array())
        self._addArrayProperty(b'teamOrder', Array())
        self.onClose = self._addCommand(b'onClose')
        self.onSelectedPlayerChange = self._addCommand(b'onSelectedPlayerChange')
        self.onShowPlayerServiceRecord = self._addCommand(b'onShowPlayerServiceRecord')
        self.onAddFriend = self._addCommand(b'onAddFriend')
        self.onRemoveFriend = self._addCommand(b'onRemoveFriend')
        self.onBlockPlayer = self._addCommand(b'onBlockPlayer')
        self.onUnblockPlayer = self._addCommand(b'onUnblockPlayer')
        self.onWriteMessage = self._addCommand(b'onWriteMessage')
        self.onInviteToPlatoon = self._addCommand(b'onInviteToPlatoon')
        return
