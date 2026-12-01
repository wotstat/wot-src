from __future__ import absolute_import
import typing
from collections import namedtuple
from items import vehicles
from .one_time_gift_constants import RewardType, LAUNCH_ID
if typing.TYPE_CHECKING:
    from typing import Tuple
Token = namedtuple(b'Token', (b'prefix', b'branch', b'giftSummary'))
PREFIX = b'one_time_gift_' + str(LAUNCH_ID)
FULL_BRANCH_BLOCKER = PREFIX + b':' + RewardType.FULL_BRANCH.value
NEWBIE_BRANCH_BLOCKER = PREFIX + b':' + RewardType.NEWBIE_BRANCH.value
COLLECTOR_REWARD_BLOCKER = PREFIX + b':' + RewardType.COLLECTOR_REWARD.value
ADDITIONAL_REWARD_BLOCKER = PREFIX + b':' + RewardType.ADDITIONAL_REWARD.value
WDR_BRANCH_BLOCKER = PREFIX + b':' + RewardType.WDR_BRANCH.value
WDR_COMPENSATION_BLOCKER = PREFIX + b':' + RewardType.WDR_COMPENSATION.value

def _getVehicleName(vehIntCD):
    return vehicles.getVehicleType(vehIntCD).name.split(b':')[-1]


def generateBranchToken(rewardType, branch, isPlayerNewbie, giftSummary):
    return (b':').join([
     PREFIX, getBranchString(branch), giftSummary, rewardType.value, str(int(isPlayerNewbie))])


def isBranchToken(token, branch):
    return token.startswith((b':').join([PREFIX, getBranchString(branch)]))


def isOneTimeGiftToken(token):
    return token.startswith(PREFIX)


def getBranchString(branch):
    return (b'{},{}').format(_getVehicleName(branch[0]), _getVehicleName(branch[-1]))
