from enum import Enum
from gui.impl.gen.view_models.views.lobby.seniority_awards.enums import ShopOnOpenState
from frameworks.wulf import Array, ViewModel
from gui.impl.gen.view_models.views.lobby.seniority_awards.seniority_awards_vehicle_model import SeniorityAwardsVehicleModel

class ViewState(Enum):
    SELECTION = b'selection'
    VIEW_REWARD_AFTER_SELECTION = b'viewRewardAfterSelection'
    VIEW_REWARD = b'viewReward'


class SeniorityAwardsVehiclesViewModel(ViewModel):
    __slots__ = (b'onMoreRewards', b'onGoToHangar', b'onClose', b'onSelectVehicleReward', b'onShopBtnClick')

    def __init__(self, properties=11, commands=5):
        super(SeniorityAwardsVehiclesViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getCategory(self):
        return self._getString(0)

    def setCategory(self, value):
        self._setString(0, value)
        return

    def getMaxCategory(self):
        return self._getString(1)

    def setMaxCategory(self, value):
        self._setString(1, value)
        return

    def getShowWelcomeScreen(self):
        return self._getBool(2)

    def setShowWelcomeScreen(self, value):
        self._setBool(2, value)
        return

    def getYears(self):
        return self._getNumber(3)

    def setYears(self, value):
        self._setNumber(3, value)
        return

    def getVehicles(self):
        return self._getArray(4)

    def setVehicles(self, value):
        self._setArray(4, value)
        return

    @staticmethod
    def getVehiclesType():
        return SeniorityAwardsVehicleModel

    def getViewState(self):
        return ViewState(self._getString(5))

    def setViewState(self, value):
        self._setString(5, value.value)
        return

    def getAvailableRewardsCount(self):
        return self._getNumber(6)

    def setAvailableRewardsCount(self, value):
        self._setNumber(6, value)
        return

    def getSpecialCurrencyCount(self):
        return self._getNumber(7)

    def setSpecialCurrencyCount(self, value):
        self._setNumber(7, value)
        return

    def getShopOnOpenState(self):
        return ShopOnOpenState(self._getString(8))

    def setShopOnOpenState(self, value):
        self._setString(8, value.value)
        return

    def getIsInitialFlow(self):
        return self._getBool(9)

    def setIsInitialFlow(self, value):
        self._setBool(9, value)
        return

    def getIsOtgRewardsAvailable(self):
        return self._getBool(10)

    def setIsOtgRewardsAvailable(self, value):
        self._setBool(10, value)
        return

    def _initialize(self):
        super(SeniorityAwardsVehiclesViewModel, self)._initialize()
        self._addStringProperty(b'category', b'')
        self._addStringProperty(b'maxCategory', b'')
        self._addBoolProperty(b'showWelcomeScreen', False)
        self._addNumberProperty(b'years', 0)
        self._addArrayProperty(b'vehicles', Array())
        self._addStringProperty(b'viewState', ViewState.VIEW_REWARD.value)
        self._addNumberProperty(b'availableRewardsCount', 0)
        self._addNumberProperty(b'specialCurrencyCount', -1)
        self._addStringProperty(b'shopOnOpenState', ShopOnOpenState.DISABLED.value)
        self._addBoolProperty(b'isInitialFlow', False)
        self._addBoolProperty(b'isOtgRewardsAvailable', False)
        self.onMoreRewards = self._addCommand(b'onMoreRewards')
        self.onGoToHangar = self._addCommand(b'onGoToHangar')
        self.onClose = self._addCommand(b'onClose')
        self.onSelectVehicleReward = self._addCommand(b'onSelectVehicleReward')
        self.onShopBtnClick = self._addCommand(b'onShopBtnClick')
        return
