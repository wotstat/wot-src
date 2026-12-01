from __future__ import absolute_import
from enum import Enum
from skeletons.gui.shared import IItemsCache
from advent_calendar.gui.impl.lobby.feature.bonus_grouper import RewardBonusGrouper as BaseRewardBonusGrouper
from helpers import dependency
from holiday_ops_common.ho_constants import CurrentHOConstants, HOCurrency

class RewardsBonusGroups(Enum):
    HO_COIN = b'hoCoin'
    NY_CURRENCY = b'ny_currency'
    NY_TOY = b'ny_toy'
    NY_GP_TOKEN = b'ny_gp'
    CREW_MEMBER = b'crewMember'
    LOOTBOX = b'lootbox'
    PREMIUM = b'premium_plus'
    STYLE_2D = b'style'
    DECAL = b'projection_decal'
    RESERVE_CREDITS = b'booster_credits'
    RESERVE_EXP = b'booster_xp'
    RESERVE_COMBINED_EXP = b'booster_free_xp_and_crew_xp'
    CREW_BONUSES = b'booklet'
    RECERTIFICATION_FORM = b'recertificationForm'
    MENTORING_LICENSE = b'mentoringLicense'
    BATTLE_BONUS_5X = b'battleBonus5X'
    EXPERIMENTAL_EQUIPMENT = b'experimental_equipment'
    CREDITS = b'credits'
    COMPONENTS = b'equipCoin'
    FREEXP = b'freeXP'
    NONE = b'none'


class RewardBonusGrouper(BaseRewardBonusGrouper):
    _itemsCache = dependency.descriptor(IItemsCache)

    def __init__(self, rewardsBonusGroup, groupAndValueExtractorMapping=None):
        super(RewardBonusGrouper, self).__init__(rewardsBonusGroup, groupAndValueExtractorMapping)
        self._groupAndValueExtractors.update({b'battleToken': (self._extractBattleTokens), 
           (CurrentHOConstants.TOYS): (self._extractToy)})
        return

    def _extractToy(self, _):
        return self._rewardsBonuses.NY_TOY

    def _extractBattleTokens(self, bonus):
        if self._rewardsBonuses.NY_GP_TOKEN.value in bonus.getValue():
            return self._rewardsBonuses.NY_GP_TOKEN
        else:
            lootBox = self._itemsCache.items.tokens.getLootBoxByTokenID(bonus.getTokens().keys()[0])
            if lootBox and self._rewardsBonuses.HO_COIN.value in lootBox.getType():
                return self._rewardsBonuses.HO_COIN
            return

    def _extractCurrencies(self, bonus):
        if bonus.getCode() in HOCurrency.ALL:
            return RewardsBonusGroups.NY_CURRENCY
        return super(RewardBonusGrouper, self)._extractCurrencies(bonus)
