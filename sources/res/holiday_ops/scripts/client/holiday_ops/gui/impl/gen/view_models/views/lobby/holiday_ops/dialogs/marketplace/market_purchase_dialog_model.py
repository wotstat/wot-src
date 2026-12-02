from frameworks.wulf import Array, ViewModel
from gui.impl.gen.view_models.common.missions.bonuses.icon_bonus_model import IconBonusModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_resource_model import HoResourceModel

class MarketPurchaseDialogModel(ViewModel):
    __slots__ = (b'onAccept', b'onCancel')

    def __init__(self, properties=7, commands=2):
        super(MarketPurchaseDialogModel, self).__init__(properties=properties, commands=commands)
        return

    def getResources(self):
        return self._getArray(0)

    def setResources(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getResourcesType():
        return HoResourceModel

    def getRewards(self):
        return self._getArray(1)

    def setRewards(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getRewardsType():
        return IconBonusModel

    def getCollectionNameAndYear(self):
        return self._getString(2)

    def setCollectionNameAndYear(self, value):
        self._setString(2, value)
        return

    def getPrice(self):
        return self._getNumber(3)

    def setPrice(self, value):
        self._setNumber(3, value)
        return

    def getPriceWithDiscount(self):
        return self._getNumber(4)

    def setPriceWithDiscount(self, value):
        self._setNumber(4, value)
        return

    def getResourceType(self):
        return self._getString(5)

    def setResourceType(self, value):
        self._setString(5, value)
        return

    def getIsWalletAvailable(self):
        return self._getBool(6)

    def setIsWalletAvailable(self, value):
        self._setBool(6, value)
        return

    def _initialize(self):
        super(MarketPurchaseDialogModel, self)._initialize()
        self._addArrayProperty(b'resources', Array())
        self._addArrayProperty(b'rewards', Array())
        self._addStringProperty(b'collectionNameAndYear', b'NewYear_ny21')
        self._addNumberProperty(b'price', 0)
        self._addNumberProperty(b'priceWithDiscount', 0)
        self._addStringProperty(b'resourceType', b'')
        self._addBoolProperty(b'isWalletAvailable', True)
        self.onAccept = self._addCommand(b'onAccept')
        self.onCancel = self._addCommand(b'onCancel')
        return
