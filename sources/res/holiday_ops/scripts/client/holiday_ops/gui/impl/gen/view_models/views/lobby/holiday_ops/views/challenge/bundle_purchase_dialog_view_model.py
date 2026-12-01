from frameworks.wulf import Array
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_purchase_model import HoPurchaseModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.bundle_reward_item_model import BundleRewardItemModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.bundle_sack_model import BundleSackModel

class BundlePurchaseDialogViewModel(HoPurchaseModel):
    __slots__ = (b'onOpenConverter', b'onSwitchBundle', b'onStylePreview')

    def __init__(self, properties=12, commands=5):
        super(BundlePurchaseDialogViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getCurrentBundle(self):
        return self._getString(5)

    def setCurrentBundle(self, value):
        self._setString(5, value)
        return

    def getIsBundleReceived(self):
        return self._getBool(6)

    def setIsBundleReceived(self, value):
        self._setBool(6, value)
        return

    def getIsApplied(self):
        return self._getBool(7)

    def setIsApplied(self, value):
        self._setBool(7, value)
        return

    def getTimeTill(self):
        return self._getNumber(8)

    def setTimeTill(self, value):
        self._setNumber(8, value)
        return

    def getRewards(self):
        return self._getArray(9)

    def setRewards(self, value):
        self._setArray(9, value)
        return

    @staticmethod
    def getRewardsType():
        return BundleRewardItemModel

    def getInstantRewards(self):
        return self._getArray(10)

    def setInstantRewards(self, value):
        self._setArray(10, value)
        return

    @staticmethod
    def getInstantRewardsType():
        return BundleRewardItemModel

    def getSacks(self):
        return self._getArray(11)

    def setSacks(self, value):
        self._setArray(11, value)
        return

    @staticmethod
    def getSacksType():
        return BundleSackModel

    def _initialize(self):
        super(BundlePurchaseDialogViewModel, self)._initialize()
        self._addStringProperty(b'currentBundle', b'')
        self._addBoolProperty(b'isBundleReceived', False)
        self._addBoolProperty(b'isApplied', False)
        self._addNumberProperty(b'timeTill', 0)
        self._addArrayProperty(b'rewards', Array())
        self._addArrayProperty(b'instantRewards', Array())
        self._addArrayProperty(b'sacks', Array())
        self.onOpenConverter = self._addCommand(b'onOpenConverter')
        self.onSwitchBundle = self._addCommand(b'onSwitchBundle')
        self.onStylePreview = self._addCommand(b'onStylePreview')
        return
