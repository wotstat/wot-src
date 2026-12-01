from __future__ import absolute_import
from gui.impl.gen import R
from gui.shared.utils import flashObject2Dict
from helpers import dependency
from holiday_ops.gui.ho_constants import GuestsQuestsTokens
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.notifications.ho_challenge_rewards_model import HoChallengeRewardsModel, Type
from holiday_ops.gui.impl.lobby.gf_notifications.award_notification_base import AwardNotificationBase
from holiday_ops.gui.impl.lobby.helpers.ho_bonus_packer import getHOCelebrityGuestRewardBonuses, guestQuestBonusSortOrder
from holiday_ops.gui.impl.lobby.tooltips.decoration_tooltip import DecorationTooltip
from holiday_ops.gui.impl.lobby.tooltips.ny_economic_bonus_tooltip import NyEconomicBonusTooltip
from holiday_ops.gui.impl.lobby.tooltips.ny_gift_machine_token_tooltip import NyGiftMachineTokenTooltip
from holiday_ops.helpers.holiday_ops_helper import backportTooltipDecorator
from holiday_ops.skeletons.game_control import ICelebrityController

class HOQuestReward(AwardNotificationBase):
    __celebrityController = dependency.descriptor(ICelebrityController)

    def __init__(self, resId, *args, **kwargs):
        model = HoChallengeRewardsModel()
        super(HOQuestReward, self).__init__(resId, model, *args, **kwargs)
        self.__guestName = b''
        self.__questIndex = 0
        self.__bonuses = {}
        self.__completedQuestsQuantity = 0
        self.__totalQuestsQuantity = 0
        return

    @property
    def viewModel(self):
        return super(HOQuestReward, self).getViewModel()

    def createToolTipContent(self, event, contentID):
        if event.contentID == R.views.holiday_ops.mono.holiday_ops.tooltips.ho_economic_bonus_tooltip():
            isMaxBonus = event.getArgument(b'isMaxBonus', False)
            if isMaxBonus or self.__questIndex > -1:
                return NyEconomicBonusTooltip(isMaxBonus, self.__questIndex, self.__guestName)
        if contentID == R.views.holiday_ops.mono.holiday_ops.tooltips.ho_gift_machine_token_tooltip():
            return NyGiftMachineTokenTooltip()
        if contentID == R.views.holiday_ops.mono.holiday_ops.tooltips.ho_decoration_tooltip():
            toyID = event.getArgument(b'toyID')
            return DecorationTooltip(toyID)
        return super(HOQuestReward, self).createToolTipContent(event, contentID)

    @backportTooltipDecorator()
    def createToolTip(self, event):
        return super(HOQuestReward, self).createToolTip(event)

    def _onLoading(self, *args, **kwargs):
        data = self._getPayload()
        self.__guestName = data.get(b'guestName', b'')
        self.__questIndex = data.get(b'questIndex', 0)
        self.__bonuses = data.get(b'bonuses', {})
        self.__completedQuestsQuantity = data.get(b'completedQuestsQuantity', 0)
        self.__totalQuestsQuantity = data.get(b'totalQuestsQuantity', 0)
        for key, bonusData in self.__bonuses.items():
            if isinstance(bonusData, list):
                listOfBonuses = []
                for item in bonusData:
                    listOfBonuses.append(flashObject2Dict(item))

                self.__bonuses[key] = listOfBonuses
            else:
                self.__bonuses[key] = bonusData

        super(HOQuestReward, self)._onLoading(self)
        return

    def _update(self):
        self.__setRewards()
        return

    def __setRewards(self):
        self.viewModel.setCompletedQuestsQuantity(self.__completedQuestsQuantity)
        self.viewModel.setTotalQuestsQuantity(self.__totalQuestsQuantity)
        self.viewModel.setType(Type.QUEST)
        self.viewModel.setCelebrity(self.__guestName)
        self.viewModel.setIsPopUp(self._isPopUp)
        rewardsList = self.viewModel.rewards
        rewardsList.clearItems()
        rewards = getHOCelebrityGuestRewardBonuses(self.__bonuses, sortKey=guestQuestBonusSortOrder, excludeTokensChecker=GuestsQuestsTokens.isActionToken)
        for index, (bonus, tooltip) in enumerate(rewards):
            tooltipId = str(index)
            bonus.setTooltipId(tooltipId)
            bonus.setIndex(index)
            rewardsList.addViewModel(bonus)
            self._tooltips[tooltipId] = tooltip

        rewardsList.invalidate()
        return
