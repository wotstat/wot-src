from enum import Enum
from frameworks.wulf import Array
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.base.ho_scene_rotatable_view import HoSceneRotatableView
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.marketplace.card_groups_model import CardGroupsModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.marketplace.ho_marketplace_kit_model import HoMarketplaceKitModel

class KitState(Enum):
    RECEIVED = b'received'
    AVAILABLE = b'available'
    UNAVAILABLE = b'unavailable'


class VehicleState(Enum):
    DEFAULT = b'default'
    NOT_IN_INVENTORY = b'notInInventory'
    BROKEN = b'broken'
    IN_BATTLE = b'inBattle'
    IN_UNIT = b'inUnit'
    CUSTOMIZATION_UNAVAILABLE = b'customizationUnavailable'


class HoMarketplaceViewModel(HoSceneRotatableView):
    __slots__ = (b'onSwitchKit', b'onBannerClosed')

    def __init__(self, properties=13, commands=4):
        super(HoMarketplaceViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def kit(self):
        return self._getViewModel(1)

    @staticmethod
    def getKitType():
        return HoMarketplaceKitModel

    def getCurrentTabName(self):
        return self._getString(2)

    def setCurrentTabName(self, value):
        self._setString(2, value)
        return

    def getCurrentYear(self):
        return self._getString(3)

    def setCurrentYear(self, value):
        self._setString(3, value)
        return

    def getKitState(self):
        return KitState(self._getString(4))

    def setKitState(self, value):
        self._setString(4, value.value)
        return

    def getCurrentKitName(self):
        return self._getString(5)

    def setCurrentKitName(self, value):
        self._setString(5, value)
        return

    def getIsInteractive(self):
        return self._getBool(6)

    def setIsInteractive(self, value):
        self._setBool(6, value)
        return

    def getIsVehicleCustomizationEnabled(self):
        return self._getBool(7)

    def setIsVehicleCustomizationEnabled(self, value):
        self._setBool(7, value)
        return

    def getVehicleState(self):
        return VehicleState(self._getString(8))

    def setVehicleState(self, value):
        self._setString(8, value.value)
        return

    def getCardGroups(self):
        return self._getArray(9)

    def setCardGroups(self, value):
        self._setArray(9, value)
        return

    @staticmethod
    def getCardGroupsType():
        return CardGroupsModel

    def getIsWalletAvailable(self):
        return self._getBool(10)

    def setIsWalletAvailable(self, value):
        self._setBool(10, value)
        return

    def getPrevNYLevel(self):
        return self._getNumber(11)

    def setPrevNYLevel(self, value):
        self._setNumber(11, value)
        return

    def getIsBannerVisible(self):
        return self._getBool(12)

    def setIsBannerVisible(self, value):
        self._setBool(12, value)
        return

    def _initialize(self):
        super(HoMarketplaceViewModel, self)._initialize()
        self._addViewModelProperty(b'kit', HoMarketplaceKitModel())
        self._addStringProperty(b'currentTabName', b'ny22')
        self._addStringProperty(b'currentYear', b'')
        self._addStringProperty(b'kitState')
        self._addStringProperty(b'currentKitName', b'')
        self._addBoolProperty(b'isInteractive', True)
        self._addBoolProperty(b'isVehicleCustomizationEnabled', True)
        self._addStringProperty(b'vehicleState')
        self._addArrayProperty(b'cardGroups', Array())
        self._addBoolProperty(b'isWalletAvailable', False)
        self._addNumberProperty(b'prevNYLevel', 0)
        self._addBoolProperty(b'isBannerVisible', False)
        self.onSwitchKit = self._addCommand(b'onSwitchKit')
        self.onBannerClosed = self._addCommand(b'onBannerClosed')
        return
