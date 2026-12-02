from grinch_progression.gui.impl.gen.view_models.views.lobby.views.enums import RewardRarity, RewardState
from gui.impl.gen.view_models.common.missions.bonuses.icon_bonus_model import IconBonusModel

class RewardsModel(IconBonusModel):
    __slots__ = ()

    def __init__(self, properties=18, commands=0):
        super(RewardsModel, self).__init__(properties=properties, commands=commands)
        return

    def getStep(self):
        return self._getNumber(9)

    def setStep(self, value):
        self._setNumber(9, value)
        return

    def getPrice(self):
        return self._getNumber(10)

    def setPrice(self, value):
        self._setNumber(10, value)
        return

    def getAmount(self):
        return self._getNumber(11)

    def setAmount(self, value):
        self._setNumber(11, value)
        return

    def getId(self):
        return self._getString(12)

    def setId(self, value):
        self._setString(12, value)
        return

    def getName(self):
        return self._getString(13)

    def setName(self, value):
        self._setString(13, value)
        return

    def getIconName(self):
        return self._getString(14)

    def setIconName(self, value):
        self._setString(14, value)
        return

    def getDescription(self):
        return self._getString(15)

    def setDescription(self, value):
        self._setString(15, value)
        return

    def getRarity(self):
        return RewardRarity(self._getString(16))

    def setRarity(self, value):
        self._setString(16, value.value)
        return

    def getState(self):
        return RewardState(self._getString(17))

    def setState(self, value):
        self._setString(17, value.value)
        return

    def _initialize(self):
        super(RewardsModel, self)._initialize()
        self._addNumberProperty(b'step', 0)
        self._addNumberProperty(b'price', 0)
        self._addNumberProperty(b'amount', 0)
        self._addStringProperty(b'id', b'')
        self._addStringProperty(b'name', b'')
        self._addStringProperty(b'iconName', b'')
        self._addStringProperty(b'description', b'')
        self._addStringProperty(b'rarity', RewardRarity.COMMON.value)
        self._addStringProperty(b'state', RewardState.NOTAVAILABLE.value)
        return
