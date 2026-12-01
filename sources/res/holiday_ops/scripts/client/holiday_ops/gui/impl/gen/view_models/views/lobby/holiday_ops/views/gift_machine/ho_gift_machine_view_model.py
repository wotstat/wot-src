from enum import Enum
from frameworks.wulf import Array
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_resource_model import HoResourceModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.base.ho_scene_rotatable_view import HoSceneRotatableView
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.gift_machine.gift_machine_vehicle_preview_model import GiftMachineVehiclePreviewModel

class MachineState(Enum):
    IDLE = b'idle'
    REWARD = b'reward'
    REWARDPREQUEL = b'rewardPrequel'
    SPECIALREWARD = b'specialReward'
    SPECIALREWARDPREQUEL = b'specialRewardPrequel'
    SPECIALREWARDPREVIEW = b'specialRewardPreview'
    SKIPREWARDPREQUEL = b'skipRewardPrequel'
    SKIPSPECIALREWARDPREQUEL = b'skipSpecialRewardPrequel'
    SKIPRAREREWARDPREQUEL = b'skipRareRewardPrequel'
    RAREREWARDPREQUEL = b'rareRewardPrequel'
    RAREREWARD = b'rareReward'
    ERROR = b'error'
    BUYTOKENS = b'buyTokens'


class HoGiftMachineViewModel(HoSceneRotatableView):
    __slots__ = (b'onGoToBuyTokens', b'onGoToIdle', b'onSkipAnimation', b'onBuyTokens', b'onGoToChallengeGuest', b'onGoToVillage', b'onBackFromVehiclePreview', b'onGoToHangar', b'onHintClose')

    def __init__(self, properties=14, commands=11):
        super(HoGiftMachineViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def vehiclePreview(self):
        return self._getViewModel(1)

    @staticmethod
    def getVehiclePreviewType():
        return GiftMachineVehiclePreviewModel

    def getIsInSquad(self):
        return self._getBool(2)

    def setIsInSquad(self, value):
        self._setBool(2, value)
        return

    def getMachineState(self):
        return MachineState(self._getString(3))

    def setMachineState(self, value):
        self._setString(3, value.value)
        return

    def getTokenCount(self):
        return self._getNumber(4)

    def setTokenCount(self, value):
        self._setNumber(4, value)
        return

    def getIsCameraSwitching(self):
        return self._getBool(5)

    def setIsCameraSwitching(self, value):
        self._setBool(5, value)
        return

    def getIsInRequest(self):
        return self._getBool(6)

    def setIsInRequest(self, value):
        self._setBool(6, value)
        return

    def getIsWaitRequest(self):
        return self._getBool(7)

    def setIsWaitRequest(self, value):
        self._setBool(7, value)
        return

    def getTokenPrice(self):
        return self._getArray(8)

    def setTokenPrice(self, value):
        self._setArray(8, value)
        return

    @staticmethod
    def getTokenPriceType():
        return HoResourceModel

    def getResources(self):
        return self._getArray(9)

    def setResources(self, value):
        self._setArray(9, value)
        return

    @staticmethod
    def getResourcesType():
        return HoResourceModel

    def getIsMaxAtmosphereLevel(self):
        return self._getBool(10)

    def setIsMaxAtmosphereLevel(self, value):
        self._setBool(10, value)
        return

    def getIsGuestQuestsCompleted(self):
        return self._getBool(11)

    def setIsGuestQuestsCompleted(self, value):
        self._setBool(11, value)
        return

    def getIsWalletAvailable(self):
        return self._getBool(12)

    def setIsWalletAvailable(self, value):
        self._setBool(12, value)
        return

    def getIsNeededShowHint(self):
        return self._getBool(13)

    def setIsNeededShowHint(self, value):
        self._setBool(13, value)
        return

    def _initialize(self):
        super(HoGiftMachineViewModel, self)._initialize()
        self._addViewModelProperty(b'vehiclePreview', GiftMachineVehiclePreviewModel())
        self._addBoolProperty(b'isInSquad', False)
        self._addStringProperty(b'machineState')
        self._addNumberProperty(b'tokenCount', 0)
        self._addBoolProperty(b'isCameraSwitching', False)
        self._addBoolProperty(b'isInRequest', False)
        self._addBoolProperty(b'isWaitRequest', False)
        self._addArrayProperty(b'tokenPrice', Array())
        self._addArrayProperty(b'resources', Array())
        self._addBoolProperty(b'isMaxAtmosphereLevel', False)
        self._addBoolProperty(b'isGuestQuestsCompleted', False)
        self._addBoolProperty(b'isWalletAvailable', False)
        self._addBoolProperty(b'isNeededShowHint', False)
        self.onGoToBuyTokens = self._addCommand(b'onGoToBuyTokens')
        self.onGoToIdle = self._addCommand(b'onGoToIdle')
        self.onSkipAnimation = self._addCommand(b'onSkipAnimation')
        self.onBuyTokens = self._addCommand(b'onBuyTokens')
        self.onGoToChallengeGuest = self._addCommand(b'onGoToChallengeGuest')
        self.onGoToVillage = self._addCommand(b'onGoToVillage')
        self.onBackFromVehiclePreview = self._addCommand(b'onBackFromVehiclePreview')
        self.onGoToHangar = self._addCommand(b'onGoToHangar')
        self.onHintClose = self._addCommand(b'onHintClose')
        return
