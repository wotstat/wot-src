from __future__ import absolute_import
from future.utils import viewitems
from constants import PREMIUM_ENTITLEMENTS
from gui.impl.auxiliary.rewards_helper import CrewBonusTypes, preparationRewardsCurrency, checkAndFillItems
from gui.server_events.bonuses import getNonQuestBonuses, SimpleBonus, splitBonuses
from gui.shared.money import Currency
from holiday_ops_common.ho_constants import CurrentHOConstants
_BONUSES_ORDER = (
 Currency.GOLD, Currency.CREDITS, Currency.CRYSTAL,
 b'tankmen', PREMIUM_ENTITLEMENTS.PLUS, PREMIUM_ENTITLEMENTS.BASIC, b'freeXP', b'freeXPFactor', b'creditsFactor',
 b'items', b'berths', b'dossier', b'goodies', b'tokens', b'blueprints', b'crewSkins',
 CrewBonusTypes.CREW_BOOK_BONUSES, CrewBonusTypes.CREW_SKIN_BONUSES,
 b'finalBlueprints', b'attachment', b'vehicle', b'attachmentWithEffect', b'customizations',
 b'vehicleWithVideo', b'vehicles', b'slots', b'modernizedEquipment', CurrentHOConstants.TOYS)

def getLootboxBonuses(rewards, maxAwardCount=None, sortKey=None):
    bonuses, alwaysVisibleBonuses = __getLootboxBonusesData(rewards)
    if maxAwardCount is not None:
        bonuses = __composeBonuses(bonuses, alwaysVisibleBonuses, maxAwardCount)
    else:
        bonuses += alwaysVisibleBonuses
    __preformatBonuses(bonuses, sortKey=sortKey)
    return bonuses


def __getLootboxBonusesData(rewards):
    preparationRewardsCurrency(rewards)
    bonuses = []
    alwaysVisibleBonuses = []
    for rewardType, rewardValue in viewitems(rewards):
        if rewardType == b'blueprints':
            bonuses += getNonQuestBonuses(rewardType, rewardValue, ctx={b'isPacked': True})
        elif rewardType == b'slots' and b'vehicles' in rewards:
            alwaysVisibleBonuses += getNonQuestBonuses(rewardType, rewardValue)
        elif rewardType == b'items':
            bonus = getNonQuestBonuses(rewardType, rewardValue)
            checkAndFillItems(bonus, alwaysVisibleBonuses, bonuses)
        else:
            bonuses += getNonQuestBonuses(rewardType, rewardValue)

    return (
     bonuses, alwaysVisibleBonuses)


def __bonusesOrderKey(bonus):
    name = bonus.getName()
    key = _BONUSES_ORDER.index(name) if name in _BONUSES_ORDER else len(_BONUSES_ORDER)
    return key


def __composeBonuses(bonuses, alwaysVisibleBonuses, maxAwardCount):
    bonuses = splitBonuses(bonuses)
    alwaysVisibleBonuses = splitBonuses(alwaysVisibleBonuses)
    if len(bonuses) + len(alwaysVisibleBonuses) > maxAwardCount:
        bonusesLimit = max(0, maxAwardCount - len(alwaysVisibleBonuses) - 1)
        mergedBonus = SimpleBonus(b'mergedBonus', bonuses[bonusesLimit:])
        return bonuses[:bonusesLimit] + alwaysVisibleBonuses + [mergedBonus]
    return bonuses + alwaysVisibleBonuses


def __preformatBonuses(bonuses, sortKey=None):
    sortKey = sortKey or __bonusesOrderKey
    bonuses.sort(key=sortKey)
    return
