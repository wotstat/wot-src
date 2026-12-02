from __future__ import absolute_import
from visual_script import ASPECT
from visual_script.block import Meta, Block
from visual_script.dependency import dependencyImporter
dependency, grinch_skeletons_battle_controller, grinch_skeletons_progression_controller, periodic_battles_models = dependencyImporter(b'helpers.dependency', b'grinch.skeletons.battle_controller', b'grinch_progression.skeletons.game_controller', b'gui.periodic_battles.models')

class GrinchProgressionMeta(Meta):

    @classmethod
    def blockColor(cls):
        return 10512127

    @classmethod
    def blockCategory(cls):
        return b'GrinchProgression'

    @classmethod
    def blockIcon(cls):
        return b':vse/blocks/python'

    @classmethod
    def blockAspects(cls):
        return [ASPECT.CLIENT, ASPECT.HANGAR]


class SelectGrinchBattle(Block, GrinchProgressionMeta):
    __grinchCtrl = dependency.descriptor(grinch_skeletons_battle_controller.IGrinchController)

    def __init__(self, *args, **kwargs):
        super(SelectGrinchBattle, self).__init__(*args, **kwargs)
        self._in = self._makeEventInputSlot(b'in', self._execute)
        self._out = self._makeEventOutputSlot(b'out')
        return

    def _execute(self):
        self.__grinchCtrl.selectMode()
        self._out.call()
        return
