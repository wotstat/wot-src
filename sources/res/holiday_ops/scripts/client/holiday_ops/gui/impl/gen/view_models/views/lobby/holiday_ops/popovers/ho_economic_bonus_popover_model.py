from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_economic_bonus_model import HoEconomicBonusModel

class HoEconomicBonusPopoverModel(ViewModel):
    __slots__ = (b'onSelectBonus',)

    def __init__(self, properties=3, commands=1):
        super(HoEconomicBonusPopoverModel, self).__init__(properties=properties, commands=commands)
        return

    def getSelectedBonusName(self):
        return self._getString(0)

    def setSelectedBonusName(self, value):
        self._setString(0, value)
        return

    def getBonusError(self):
        return self._getBool(1)

    def setBonusError(self, value):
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
        super(HoEconomicBonusPopoverModel, self)._initialize()
        self._addStringProperty(b'selectedBonusName', b'')
        self._addBoolProperty(b'bonusError', False)
        self._addArrayProperty(b'economicBonuses', Array())
        self.onSelectBonus = self._addCommand(b'onSelectBonus')
        return
