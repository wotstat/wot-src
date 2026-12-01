from enum import Enum
from frameworks.wulf import Array, ViewModel
from grinch.gui.impl.gen.view_models.views.battle.grinch_player_model import GrinchPlayerModel

class TeamColorEnum(Enum):
    YELLOW = b'yellow'
    BLUE = b'blue'
    MAGENTA = b'magenta'
    NEUTRAL = b'neutral'


class TeamPlayersModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(TeamPlayersModel, self).__init__(properties=properties, commands=commands)
        return

    def getPlayers(self):
        return self._getArray(0)

    def setPlayers(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getPlayersType():
        return GrinchPlayerModel

    def getTeamColor(self):
        return TeamColorEnum(self._getString(1))

    def setTeamColor(self, value):
        self._setString(1, value.value)
        return

    def _initialize(self):
        super(TeamPlayersModel, self)._initialize()
        self._addArrayProperty(b'players', Array())
        self._addStringProperty(b'teamColor', TeamColorEnum.YELLOW.value)
        return
