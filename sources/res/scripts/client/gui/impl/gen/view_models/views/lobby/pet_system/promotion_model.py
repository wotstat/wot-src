from enum import Enum
from frameworks.wulf import Array, ViewModel

class PromoBonus(Enum):
    BONDS = b'bonds'
    TANKXP = b'tankXP'
    CREDITS = b'credits'
    CREW = b'crew'
    EVENTS = b'events'
    SHOWOFF = b'showoff'


class PromotionModel(ViewModel):
    __slots__ = (b'onChallengeSelect', b'onPurchaseSelect')

    def __init__(self, properties=5, commands=2):
        super(PromotionModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsPromotionEnabled(self):
        return self._getBool(0)

    def setIsPromotionEnabled(self, value):
        self._setBool(0, value)
        return

    def getPromotionBonuses(self):
        return self._getArray(1)

    def setPromotionBonuses(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getPromotionBonusesType():
        return unicode

    def getIsChallengeButtonEnabled(self):
        return self._getBool(2)

    def setIsChallengeButtonEnabled(self, value):
        self._setBool(2, value)
        return

    def getIsPurchaseButtonEnabled(self):
        return self._getBool(3)

    def setIsPurchaseButtonEnabled(self, value):
        self._setBool(3, value)
        return

    def getPromotionPluginPath(self):
        return self._getString(4)

    def setPromotionPluginPath(self, value):
        self._setString(4, value)
        return

    def _initialize(self):
        super(PromotionModel, self)._initialize()
        self._addBoolProperty(b'isPromotionEnabled', True)
        self._addArrayProperty(b'promotionBonuses', Array())
        self._addBoolProperty(b'isChallengeButtonEnabled', True)
        self._addBoolProperty(b'isPurchaseButtonEnabled', True)
        self._addStringProperty(b'promotionPluginPath', b'')
        self.onChallengeSelect = self._addCommand(b'onChallengeSelect')
        self.onPurchaseSelect = self._addCommand(b'onPurchaseSelect')
        return
