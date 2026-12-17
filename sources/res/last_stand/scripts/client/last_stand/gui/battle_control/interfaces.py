from __future__ import absolute_import
from gui.battle_control.arena_info.interfaces import IArenaLoadController
from gui.battle_control.controllers.interfaces import IBattleController
from last_stand.gui.role_passives.contract import ILSRolePassivesData

class ILSRolePassivesBattleController(IBattleController, ILSRolePassivesData):
    __slots__ = ()
    onPassiveStatusChanged = None
    onPassivesInvalidated = None

    def getPlayerPassiveViews(self):
        raise NotImplementedError
        return

    def getPlayerPassiveView(self, group):
        raise NotImplementedError
        return

    def getPlayerPassiveStatus(self, group):
        raise NotImplementedError
        return

    def makeTooltipText(self, tooltipData):
        raise NotImplementedError
        return


class ILSVOIPController(IArenaLoadController):
    __slots__ = ()

    @property
    def isVoipSupported(self):
        raise NotImplementedError
        return

    @property
    def isVoipEnabled(self):
        raise NotImplementedError
        return

    @property
    def isTeamChannelAvailable(self):
        raise NotImplementedError
        return

    @property
    def isJoined(self):
        raise NotImplementedError
        return

    @property
    def isTeamVoipEnabled(self):
        raise NotImplementedError
        return

    def toggleChannelConnection(self):
        raise NotImplementedError
        return
