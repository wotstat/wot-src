from __future__ import absolute_import
from frameworks.wulf import ViewSettings
from gui.impl.gen import R
from gui.impl.pub import ViewImpl
from gui.shared.gui_items.Vehicle import getNationLessName
from gui.shared.utils.functions import stripHTMLTags
from helpers import dependency
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.gift_machine.ho_gift_machine_display_view_model import HoGiftMachineDisplayViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.gift_machine.ho_gift_machine_view_model import MachineState
from holiday_ops.gui.impl.lobby.gift_machine import getRentDaysLeftByExpiryTime, getVehicleRewardSpecialArg
from skeletons.gui.shared import IItemsCache

class HOGiftMachineDisplayView(ViewImpl):
    __itemsCache = dependency.descriptor(IItemsCache)

    def __init__(self):
        settings = ViewSettings(R.views.holiday_ops.mono.holiday_ops.gift_machine_display())
        settings.model = HoGiftMachineDisplayViewModel()
        self.__state = None
        super(HOGiftMachineDisplayView, self).__init__(settings)
        return

    @property
    def viewModel(self):
        return self.getViewModel()

    def updateState(self, state):
        if self.__state == state:
            return
        self.__state = state
        with self.viewModel.transaction() as model:
            model.setMachineState(state.value)
        return

    def updateTokens(self, tokensCount):
        self.viewModel.setTokenCount(tokensCount)
        return

    def fillReward(self, isVehicle, reward):
        if reward:
            if isVehicle:
                self.__fillVehicleReward(reward)
            else:
                self.__fillSimpleReward(reward)
        return

    def _onLoading(self, *args, **kwargs):
        super(HOGiftMachineDisplayView, self)._onLoading(*args, **kwargs)
        self.updateState(MachineState.IDLE)
        return

    def __fillVehicleReward(self, reward):
        vehIntCD = getVehicleRewardSpecialArg(reward, 0)
        vehicle = self.__itemsCache.items.getItemByCD(vehIntCD)
        with self.viewModel.transaction() as model:
            rewardModel = model.reward
            rewardModel.setRentBattles(getVehicleRewardSpecialArg(reward, 3, 0))
            rewardModel.setRentDays(getRentDaysLeftByExpiryTime(getVehicleRewardSpecialArg(reward, 2, 0)))
            rewardModel.setName(reward.get(b'bonusName', b''))
            rewardModel.setUserName(getNationLessName(vehicle.name))
            rewardModel.setValue(b'')
            vehicleInfo = rewardModel.vehicleInfo
            vehicleInfo.setVehicleName(vehicle.userName)
            vehicleInfo.setVehicleType(vehicle.type)
            vehicleInfo.setVehicleLvl(vehicle.level)
            vehicleInfo.setIsElite(vehicle.isElite)
        return

    def __fillSimpleReward(self, reward):
        with self.viewModel.transaction() as model:
            rewardModel = model.reward
            rewardModel.setName(reward.get(b'bonusName', b''))
            rewardModel.setIcon(reward.get(b'imgSource', b''))
            rewardModel.setItem(reward.get(b'imgSource', b''))
            rewardModel.setOverlayType(reward.get(b'overlayType', b''))
            rewardModel.setUserName(reward.get(b'userName', b''))
            rewardModel.setValue(stripHTMLTags(reward[b'label']) if reward.get(b'label') is not None else b'')
        return
