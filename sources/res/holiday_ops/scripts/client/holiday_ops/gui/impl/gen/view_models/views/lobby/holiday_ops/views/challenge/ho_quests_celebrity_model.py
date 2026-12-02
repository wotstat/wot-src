from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.economic_bonus_model import EconomicBonusModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_quest_card_model import HoQuestCardModel

class HoQuestsCelebrityModel(ViewModel):
    __slots__ = (b'onBuyQuest', b'onOpenActivity', b'onShowStylePreview', b'onUpdateBonus')

    def __init__(self, properties=8, commands=4):
        super(HoQuestsCelebrityModel, self).__init__(properties=properties, commands=commands)
        return

    def getCompletedQuestsQuantity(self):
        return self._getNumber(0)

    def setCompletedQuestsQuantity(self, value):
        self._setNumber(0, value)
        return

    def getTotalQuestsQuantity(self):
        return self._getNumber(1)

    def setTotalQuestsQuantity(self, value):
        self._setNumber(1, value)
        return

    def getQuestsCelebrity(self):
        return self._getArray(2)

    def setQuestsCelebrity(self, value):
        self._setArray(2, value)
        return

    @staticmethod
    def getQuestsCelebrityType():
        return HoQuestCardModel

    def getCurrentActiveBonus(self):
        return self._getReal(3)

    def setCurrentActiveBonus(self, value):
        self._setReal(3, value)
        return

    def getMaxActiveBonus(self):
        return self._getReal(4)

    def setMaxActiveBonus(self, value):
        self._setReal(4, value)
        return

    def getEconomicBonuses(self):
        return self._getArray(5)

    def setEconomicBonuses(self, value):
        self._setArray(5, value)
        return

    @staticmethod
    def getEconomicBonusesType():
        return EconomicBonusModel

    def getIsWalletAvailable(self):
        return self._getBool(6)

    def setIsWalletAvailable(self, value):
        self._setBool(6, value)
        return

    def getIsBonusAnimated(self):
        return self._getBool(7)

    def setIsBonusAnimated(self, value):
        self._setBool(7, value)
        return

    def _initialize(self):
        super(HoQuestsCelebrityModel, self)._initialize()
        self._addNumberProperty(b'completedQuestsQuantity', 0)
        self._addNumberProperty(b'totalQuestsQuantity', 0)
        self._addArrayProperty(b'questsCelebrity', Array())
        self._addRealProperty(b'currentActiveBonus', 0.0)
        self._addRealProperty(b'maxActiveBonus', 0.0)
        self._addArrayProperty(b'economicBonuses', Array())
        self._addBoolProperty(b'isWalletAvailable', False)
        self._addBoolProperty(b'isBonusAnimated', False)
        self.onBuyQuest = self._addCommand(b'onBuyQuest')
        self.onOpenActivity = self._addCommand(b'onOpenActivity')
        self.onShowStylePreview = self._addCommand(b'onShowStylePreview')
        self.onUpdateBonus = self._addCommand(b'onUpdateBonus')
        return
