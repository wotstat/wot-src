from __future__ import absolute_import
from visual_script import ASPECT
from visual_script.context import vse_get_property
from visual_script.slot_types import SLOT_TYPE
from visual_script_client import AbilityContextClient

class StackableAbilityContextClient(AbilityContextClient):

    def __init__(self, *args, **kwargs):
        super(StackableAbilityContextClient, self).__init__(*args, **kwargs)
        self.stacks = 0
        return

    def updateStacks(self, stacks):
        self.stacks = stacks
        return

    @vse_get_property(SLOT_TYPE.INT, display_name=b'GetAbilityStacks', description=b'returns available ability stacks', aspects=[
     ASPECT.CLIENT])
    def getAbilityStacks(self):
        return int(self.stacks)
