from enum import Enum
from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.balance_model import BalanceModel

class PurchaseState(Enum):
    AVAILABLE = b'available'
    UNAVAILABLE = b'unavailable'
    LOCKED = b'locked'


class HoPurchaseModel(ViewModel):
    __slots__ = (b'onBuy', b'onBuyGold')

    def __init__(self, properties=5, commands=2):
        super(HoPurchaseModel, self).__init__(properties=properties, commands=commands)
        return

    def getBalance(self):
        return self._getArray(0)

    def setBalance(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getBalanceType():
        return BalanceModel

    def getCurrency(self):
        return self._getString(1)

    def setCurrency(self, value):
        self._setString(1, value)
        return

    def getPrice(self):
        return self._getNumber(2)

    def setPrice(self, value):
        self._setNumber(2, value)
        return

    def getIsEnough(self):
        return self._getBool(3)

    def setIsEnough(self, value):
        self._setBool(3, value)
        return

    def getPurchaseState(self):
        return PurchaseState(self._getString(4))

    def setPurchaseState(self, value):
        self._setString(4, value.value)
        return

    def _initialize(self):
        super(HoPurchaseModel, self)._initialize()
        self._addArrayProperty(b'balance', Array())
        self._addStringProperty(b'currency', b'')
        self._addNumberProperty(b'price', 0)
        self._addBoolProperty(b'isEnough', False)
        self._addStringProperty(b'purchaseState')
        self.onBuy = self._addCommand(b'onBuy')
        self.onBuyGold = self._addCommand(b'onBuyGold')
        return
