from __future__ import absolute_import
from collections import namedtuple
from enum import Enum
OTG_BRANCHES_CONFIG_PATH = b'one_time_gift/scripts/item_defs/vehicles/common/one_time_gift_branches.xml'
OTG_GAME_PARAMS_KEY = b'one_time_gift_config'
MIN_OTG_VEH_LEVEL = 6
MAX_OTG_VEH_LEVEL = 10
EVENT_NAME = b'one_time_gift_event'
LAUNCH_ID = 202612
SENIORITY_AWARDS_RECEIVED_TOKEN = b'SeniorityAwards2026'
TechTreeBranch = namedtuple(b'TechTreeBranch', [
 b'branchId',
 b'vehCDs'])

class OTG_ERROR_CODES(object):
    NOT_AVAILABLE = b'NOT_AVAILABLE'
    DISABLED = b'DISABLED'
    NOT_ACTIVE = b'NOT_ACTIVE'
    REWARD_RECEIVED = b'REWARD_RECEIVED'
    WRONG_ARGS = b'WRONG_ARGS'
    NOT_OWNED = b'NOT_OWNED'
    RENTED = b'RENTED'


class RewardType(Enum):
    FULL_BRANCH = b'full_list_branch'
    NEWBIE_BRANCH = b'newbie_list_branch'
    COLLECTOR_REWARD = b'collector_compensation'
    ADDITIONAL_REWARD = b'additional_reward'
    WDR_BRANCH = b'wdr_branch'
    WDR_COMPENSATION = b'wdr_compensation'


class BranchListType(Enum):
    NEWBIE = b'newbie'
    ALL = b'allPlayers'


BRANCH_BY_REWARD = {(RewardType.NEWBIE_BRANCH): (BranchListType.NEWBIE.value), 
   (RewardType.FULL_BRANCH): (BranchListType.ALL.value)}
BRANCHES = {status.value for status in BranchListType}
