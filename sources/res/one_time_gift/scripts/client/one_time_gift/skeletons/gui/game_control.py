from __future__ import absolute_import
import typing
from one_time_gift.helpers.server_settings import OneTimeGiftConfig
from skeletons.gui.game_control import IGameController
from one_time_gift_common.one_time_gift_constants import BranchListType, TechTreeBranch
if typing.TYPE_CHECKING:
    from typing import Callable, Optional
    T_PROCESSOR_CALLBACK = Callable[[bool], None]

class IOneTimeGiftController(IGameController):
    onSettingsChanged = None
    onRewardNotificationUpdate = None
    onEntryPointUpdated = None
    onPlayerOTGStatusChanged = None
    onBattleResultsCountIncrease = None

    @property
    def isEntryPointEnabled(self):
        raise NotImplementedError
        return

    @property
    def canReceiveBaseOTGRewards(self):
        raise NotImplementedError
        return

    @property
    def canReceiveWDRRewards(self):
        raise NotImplementedError
        return

    @property
    def isEntryPointActive(self):
        raise NotImplementedError
        return

    @property
    def introShown(self):
        raise NotImplementedError
        return

    @introShown.setter
    def introShown(self, value):
        raise NotImplementedError
        return

    @property
    def isBattlesReminderPending(self):
        raise NotImplementedError
        return

    @isBattlesReminderPending.setter
    def isBattlesReminderPending(self, value):
        raise NotImplementedError
        return

    @property
    def isLoginPopupHandled(self):
        raise NotImplementedError
        return

    @isLoginPopupHandled.setter
    def isLoginPopupHandled(self, value):
        raise NotImplementedError
        return

    def getAvailabilityError(self):
        raise NotImplementedError
        return

    def getBranchById(self, branchId, fromList):
        raise NotImplementedError
        return

    def getBranchesSortedForNation(self, fromList):
        raise NotImplementedError
        return

    def getConfig(self):
        raise NotImplementedError
        return

    def getEndTime(self):
        raise NotImplementedError
        return

    def getStartTime(self):
        raise NotImplementedError
        return

    def getNotificationReminderTimerStart(self):
        raise NotImplementedError
        return

    def getHoStartTime(self):
        raise NotImplementedError
        return

    def getNotificationTriggerStart(self):
        raise NotImplementedError
        return

    def getRemindBattlesAmount(self):
        raise NotImplementedError
        return

    def getWDRShopCoins(self):
        raise NotImplementedError
        return

    def isAdditionalRewardReceived(self):
        raise NotImplementedError
        return

    def isBranchListPurchased(self, branchListType):
        raise NotImplementedError
        return

    def isCollectorsCompensationReceived(self):
        raise NotImplementedError
        return

    def isWDRBranchCompensationReceived(self):
        raise NotImplementedError
        return

    def isActive(self):
        raise NotImplementedError
        return

    def isEnabled(self):
        raise NotImplementedError
        return

    def isSimplifiedOtg(self):
        raise NotImplementedError
        return

    def isFullListBranchReceived(self):
        raise NotImplementedError
        return

    def isWDRBranchReceived(self):
        raise NotImplementedError
        return

    def isNewbieBranchReceived(self):
        raise NotImplementedError
        return

    def isPlayerNewbie(self):
        raise NotImplementedError
        return

    def enterOTGStateMachine(self):
        return

    def onEntryPointClicked(self):
        raise NotImplementedError
        return

    def onShowInfoClicked(self, ctx=None):
        raise NotImplementedError
        return

    def onViewError(self):
        raise NotImplementedError
        return
