from enum import Enum
from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_resource_model import HoResourceModel

class DialogState(Enum):
    DEFAULT = b'default'
    PURCHASING = b'purchasing'
    ERROR = b'error'


class GiftMachineCoinPurchaseDialogModel(ViewModel):
    __slots__ = (b'onAccept', b'onCancel')

    def __init__(self, properties=5, commands=2):
        super(GiftMachineCoinPurchaseDialogModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def price(self):
        return self._getViewModel(0)

    @staticmethod
    def getPriceType():
        return HoResourceModel

    def getResources(self):
        return self._getArray(1)

    def setResources(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getResourcesType():
        return HoResourceModel

    def getDialogState(self):
        return DialogState(self._getString(2))

    def setDialogState(self, value):
        self._setString(2, value.value)
        return

    def getIsWalletAvailable(self):
        return self._getBool(3)

    def setIsWalletAvailable(self, value):
        self._setBool(3, value)
        return

    def getTokenAmount(self):
        return self._getNumber(4)

    def setTokenAmount(self, value):
        self._setNumber(4, value)
        return

    def _initialize(self):
        super(GiftMachineCoinPurchaseDialogModel, self)._initialize()
        self._addViewModelProperty(b'price', HoResourceModel())
        self._addArrayProperty(b'resources', Array())
        self._addStringProperty(b'dialogState')
        self._addBoolProperty(b'isWalletAvailable', True)
        self._addNumberProperty(b'tokenAmount', 0)
        self.onAccept = self._addCommand(b'onAccept')
        self.onCancel = self._addCommand(b'onCancel')
        return
