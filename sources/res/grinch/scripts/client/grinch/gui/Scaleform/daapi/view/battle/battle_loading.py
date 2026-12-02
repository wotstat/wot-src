from __future__ import absolute_import
from grinch.skeletons.battle_controller import IGrinchController
from gui.Scaleform.daapi.view.battle.shared.battle_loading import BattleLoading
from helpers import dependency

class GrinchBattleLoading(BattleLoading):
    _grinchController = dependency.descriptor(IGrinchController)

    def _populate(self):
        super(GrinchBattleLoading, self)._populate()
        self.as_setTipS(self._grinchController.prbHintManager.getHintText())
        self._grinchController.prbHintManager.incrementIndexes()
        return

    def invalidateArenaInfo(self):
        return

    def _setTipsInfo(self):
        return

    def _addArenaTypeData(self):
        return
