from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_economic_bonus_model import HoEconomicBonusModel

class HoEconomicBonusTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HoEconomicBonusTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getTotalQuestsQuantity(self):
        return self._getNumber(0)

    def setTotalQuestsQuantity(self, value):
        self._setNumber(0, value)
        return

    def getIsMaxBonus(self):
        return self._getBool(1)

    def setIsMaxBonus(self, value):
        self._setBool(1, value)
        return

    def getEconomicBonuses(self):
        return self._getArray(2)

    def setEconomicBonuses(self, value):
        self._setArray(2, value)
        return

    @staticmethod
    def getEconomicBonusesType():
        return HoEconomicBonusModel

    def _initialize(self):
        super(HoEconomicBonusTooltipModel, self)._initialize()
        self._addNumberProperty(b'totalQuestsQuantity', 0)
        self._addBoolProperty(b'isMaxBonus', False)
        self._addArrayProperty(b'economicBonuses', Array())
        return
