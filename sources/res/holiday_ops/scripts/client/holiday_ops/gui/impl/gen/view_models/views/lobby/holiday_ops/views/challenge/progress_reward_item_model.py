from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.bonuses.discount_bonus_model import DiscountBonusModel

class ProgressRewardItemModel(DiscountBonusModel):
    __slots__ = ()

    def __init__(self, properties=16, commands=0):
        super(ProgressRewardItemModel, self).__init__(properties=properties, commands=commands)
        return

    def getIntCD(self):
        return self._getNumber(12)

    def setIntCD(self, value):
        self._setNumber(12, value)
        return

    def getIcon(self):
        return self._getString(13)

    def setIcon(self, value):
        self._setString(13, value)
        return

    def getIconName(self):
        return self._getString(14)

    def setIconName(self, value):
        self._setString(14, value)
        return

    def getRarity(self):
        return self._getString(15)

    def setRarity(self, value):
        self._setString(15, value)
        return

    def _initialize(self):
        super(ProgressRewardItemModel, self)._initialize()
        self._addNumberProperty(b'intCD', 0)
        self._addStringProperty(b'icon', b'')
        self._addStringProperty(b'iconName', b'')
        self._addStringProperty(b'rarity', b'')
        return
