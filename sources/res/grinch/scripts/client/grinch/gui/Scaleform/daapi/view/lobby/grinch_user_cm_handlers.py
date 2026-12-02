from __future__ import absolute_import
import typing
from grinch.gui.grinch_gui_constants import PREBATTLE_ACTION_NAME
from grinch.skeletons.battle_controller import IGrinchController
from grinch_common.grinch_constants import PREBATTLE_TYPE
from gui.Scaleform.daapi.view.lobby.lobby_constants import USER
from gui.impl import backport
from gui.impl.gen import R
from helpers import dependency
from shared_utils import findFirst
if typing.TYPE_CHECKING:
    from typing import Dict, List, Optional
    from gui.Scaleform.daapi.view.lobby.user_cm_handlers import BaseUserCMHandler, UserContextMenuInfo
CREATE_GRINCH_SQUAD = b'createGrinchSquad'
HIGHLIGHT_COLOR = 13347959

@dependency.replace_none_kwargs(ctrl=IGrinchController)
def createGrinchSquadHandler(ctxMenu, ctrl=None):
    ctxMenu.doSelect(PREBATTLE_ACTION_NAME.GRINCH_SQUAD, (ctxMenu.databaseID,))
    return


@dependency.replace_none_kwargs(ctrl=IGrinchController)
def grinchSquadOptionBuilder(ctxMenu, options, userCMInfo, ctrl=None):
    if userCMInfo.isIgnored or ctxMenu.isSquadCreator() or ctxMenu.prbDispatcher is None:
        return options
    if not ctrl.isEnabled():
        return options
    else:
        squadItem = findFirst((lambda it: it[b'id'] == USER.CREATE_SQUAD), options)
        inviteItem = findFirst((lambda it: it[b'id'] == USER.INVITE), options)
        userNameItem = findFirst((lambda it: it[b'id'] == USER.COPY_TO_CLIPBOARD), options)
        if not ctxMenu.isSquadAlreadyCreated(PREBATTLE_TYPE.GRINCH):
            grinchSquadItem = ctxMenu.makeItem(CREATE_GRINCH_SQUAD, backport.text(R.strings.menu.contextMenu.createWRSquad()), optInitData={b'enabled': (not ctxMenu.prbEntity.isInQueue() and ctrl.isAvailable()), b'textColor': HIGHLIGHT_COLOR})
            if squadItem:
                options.insert(options.index(squadItem) + 1, grinchSquadItem)
            elif userNameItem:
                options.insert(options.index(userNameItem) + 1, grinchSquadItem)
        elif inviteItem:
            enabled = userCMInfo.databaseID not in ctxMenu.prbEntity.getPlayers()
            inviteItem[b'initData'].update({b'textColor': HIGHLIGHT_COLOR, b'enabled': enabled})
        return options
