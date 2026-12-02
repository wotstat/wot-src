from enum import Enum
from gui.impl.wrappers.user_list_model import UserListModel
from one_time_gift.gui.impl.gen.view_models.views.lobby.vehicle_bonus_model import VehicleBonusModel
from gui.impl.gen.view_models.views.lobby.common.awards_view_model import AwardsViewModel

class RewardType(Enum):
    BRANCH_REWARD = b'BranchReward'
    COLLECTORS_COMPENSATION_REWARD = b'CollectorsCompensationReward'
    BONUS_VEHICLES_REWARD = b'BonusVehiclesReward'
    ADDITIONAL_REWARD = b'AdditionalReward'
    WDR_COMPENSATION = b'WDRCompensation'


class OneTimeGiftRewardViewModel(AwardsViewModel):
    __slots__ = (b'onShopBtnClick',)

    def __init__(self, properties=13, commands=4):
        super(OneTimeGiftRewardViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def vehicleRewards(self):
        return self._getViewModel(9)

    @staticmethod
    def getVehicleRewardsType():
        return VehicleBonusModel

    def getRewardType(self):
        return RewardType(self._getString(10))

    def setRewardType(self, value):
        self._setString(10, value.value)
        return

    def getBoxRewardsCount(self):
        return self._getNumber(11)

    def setBoxRewardsCount(self, value):
        self._setNumber(11, value)
        return

    def getWdrCoinCount(self):
        return self._getNumber(12)

    def setWdrCoinCount(self, value):
        self._setNumber(12, value)
        return

    def _initialize(self):
        super(OneTimeGiftRewardViewModel, self)._initialize()
        self._addViewModelProperty(b'vehicleRewards', UserListModel())
        self._addStringProperty(b'rewardType')
        self._addNumberProperty(b'boxRewardsCount', 0)
        self._addNumberProperty(b'wdrCoinCount', 0)
        self.onShopBtnClick = self._addCommand(b'onShopBtnClick')
        return
