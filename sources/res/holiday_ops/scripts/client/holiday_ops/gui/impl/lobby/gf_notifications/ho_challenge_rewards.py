from __future__ import absolute_import
import typing
from frameworks.wulf import Array
from frameworks.wulf.view.array import fillViewModelsArray
from gui.impl.gen import R
from helpers import dependency
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.notifications.ho_challenge_rewards_model import HoChallengeRewardsModel
from holiday_ops.gui.impl.lobby.gf_notifications.award_notification_base import AwardNotificationBase, MAX_HUGE_REWARDS, MAX_ADD_REWARDS, fromRawBonusesToBonuses
from holiday_ops.gui.impl.lobby.helpers.ho_bonus_packer import getChallengeBonusPacker, packBonusModelAndTooltipData, formatedBonusSortOrder, isBonusInOrder
from holiday_ops.gui.impl.lobby.tooltips.ny_gift_machine_token_tooltip import NyGiftMachineTokenTooltip
from holiday_ops.helpers.holiday_ops_helper import hoCreateToolTipContentDecorator, backportTooltipDecorator, ADDITIONAL_BONUS_NAME_GETTERS, getAdvancedBonusName
from holiday_ops.skeletons.game_control import ICelebritySceneController
from shared_utils import first
if typing.TYPE_CHECKING:
    from gui.server_events.bonuses import SimpleBonus
    from gui.impl.gen.view_models.common.bonus_model import BonusModel
_VALUABLE_BONUSES_NAMES = (b'tmanToken', b'customizations_style', b'customizations_style_3d', b'attachment', b'variadicDiscount', b'singleAchievements')
BONUSES_ORDER = (b'tmanToken', b'customizations_style', b'vehicles', b'playerBadges', b'singleAchievements')

def __getAdditionalNameItems(bonus):
    item, _ = first(bonus.getItems().items())
    if item is not None:
        return item.descriptor.name
    else:
        return bonus.getName()


BONUS_NAME_GETTERS = {b'items': __getAdditionalNameItems}
BONUS_NAME_GETTERS.update(ADDITIONAL_BONUS_NAME_GETTERS)

def _isModernizedBonus(bonusName):
    return bonusName.startswith(b'modernized')


def isValuableBonus(bonus):
    bonusName = getAdvancedBonusName(bonus, BONUS_NAME_GETTERS)
    return bonusName in _VALUABLE_BONUSES_NAMES or _isModernizedBonus(bonusName)


def checkAnyValuableBonus(bonuses):
    return any(isValuableBonus(bonus) for bonus in bonuses)


_VALUABLE_BONUSES_ORDER = ({b'getName': b'customizations', b'getIcon': b'attachment', b'getRarity': b'legendary'}, {b'getName': b'customizations', b'getIcon': b'attachment', b'getRarity': b'epic'}, {b'getName': b'customizations', b'getIcon': b'attachment', b'getRarity': b'rare'}, {b'getName': b'tmanToken'}, {b'getName': b'items', b'getOverlayType': b'equipmentModernized_3'}, {b'getName': b'items', b'getOverlayType': b'equipmentModernized_2'}, {b'getName': b'items', b'getOverlayType': b'equipmentModernized_1'}, {b'getName': b'customizations', b'getIcon': b'style_3d'}, {b'getName': b'customizations', b'getIcon': b'style'}, {b'getName': b'customizations', b'getIcon': b'projectionDecal'}, {b'getName': b'customizations', b'getIcon': b'inscription'}, {b'getName': b'variadicDiscount', b'getLevel': b'11'}, {b'getName': b'variadicDiscount', b'getLevel': b'10'}, {b'getName': b'variadicDiscount', b'getLevel': b'9'}, {b'getName': b'variadicDiscount', b'getLevel': b'8'}, {b'getName': b'variadicDiscount', b'getLevel': b'7'}, {b'getName': b'variadicDiscount', b'getLevel': b'6'}, {b'getName': b'variadicDiscount', b'getLevel': b'5'}, {b'getName': b'dossier_achievement'})

def isValuableBonusModel(bonusModel):
    return isBonusInOrder(bonusModel, _VALUABLE_BONUSES_ORDER)


def challengeNotificationBonusSortOrder(bonusItems):
    bonus, _, __ = bonusItems
    return formatedBonusSortOrder(bonus, _VALUABLE_BONUSES_ORDER)


def _bonusesSortOrder(bonus):
    bonusName = getAdvancedBonusName(bonus, BONUS_NAME_GETTERS)
    if bonusName in BONUSES_ORDER:
        return BONUSES_ORDER.index(bonusName)
    return len(BONUSES_ORDER)


class HOChallengeRewards(AwardNotificationBase):
    __celebritySceneController = dependency.descriptor(ICelebritySceneController)

    def __init__(self, resId, *args, **kwargs):
        model = HoChallengeRewardsModel()
        super(HOChallengeRewards, self).__init__(resId, model, *args, **kwargs)
        self.__bonuses = []
        self.__completedQuestsCount = 0
        return

    @property
    def viewModel(self):
        return super(HOChallengeRewards, self).getViewModel()

    def _onLoading(self, *args, **kwargs):
        data = self._getPayload()
        self.__bonuses = fromRawBonusesToBonuses(data.get(b'bonuses', {}))
        self.__completedQuestsCount = data.get(b'completedQuestsCount', 0)
        super(HOChallengeRewards, self)._onLoading(self)
        return

    def _update(self):
        self.__setRewards()
        return

    @backportTooltipDecorator()
    def createToolTip(self, event):
        return super(HOChallengeRewards, self).createToolTip(event)

    @hoCreateToolTipContentDecorator
    def createToolTipContent(self, event, contentID):
        if contentID == R.views.holiday_ops.mono.holiday_ops.tooltips.ho_gift_machine_token_tooltip():
            return NyGiftMachineTokenTooltip()
        return super(HOChallengeRewards, self).createToolTipContent(event, contentID)

    def __setRewards(self):
        bonuses = self.__bonuses
        with self.getViewModel().transaction() as model:
            self._tooltips.clear()
            tempArray = Array()
            packBonusModelAndTooltipData(bonuses, tempArray, getChallengeBonusPacker(), self._tooltips, sortKey=challengeNotificationBonusSortOrder)
            valuableBonuses = []
            for bonusModel in tempArray:
                if isValuableBonusModel(bonusModel):
                    valuableBonuses.append(bonusModel)

            hugeBonuses = valuableBonuses[:MAX_HUGE_REWARDS]
            addBonuses = valuableBonuses[MAX_HUGE_REWARDS:MAX_HUGE_REWARDS + MAX_ADD_REWARDS]
            fillViewModelsArray(hugeBonuses, model.hugeRewards.getItems())
            fillViewModelsArray(addBonuses, model.rewards.getItems())
            model.setIsPopUp(self._isPopUp)
            model.setCompletedQuestsQuantity(self.__completedQuestsCount)
            model.setTotalQuestsQuantity(self.__celebritySceneController.questsCount)
            model.setQuestsQuantity(self.__celebritySceneController.questsCount)
        return
