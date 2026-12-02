from enum import Enum
from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_economic_bonus_model import HoEconomicBonusModel

class TooltipState(Enum):
    NORMAL = b'normal'
    LEVELERROR = b'levelError'
    VEHICLEERROR = b'vehicleError'


class HoWidgetBonusTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=5, commands=0):
        super(HoWidgetBonusTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getTooltipState(self):
        return TooltipState(self._getString(0))

    def setTooltipState(self, value):
        self._setString(0, value.value)
        return

    def getLevel(self):
        return self._getNumber(1)

    def setLevel(self, value):
        self._setNumber(1, value)
        return

    def getSelectedBonusName(self):
        return self._getString(2)

    def setSelectedBonusName(self, value):
        self._setString(2, value)
        return

    def getSelectedBonusValue(self):
        return self._getReal(3)

    def setSelectedBonusValue(self, value):
        self._setReal(3, value)
        return

    def getEconomicBonuses(self):
        return self._getArray(4)

    def setEconomicBonuses(self, value):
        self._setArray(4, value)
        return

    @staticmethod
    def getEconomicBonusesType():
        return HoEconomicBonusModel

    def _initialize(self):
        super(HoWidgetBonusTooltipModel, self)._initialize()
        self._addStringProperty(b'tooltipState', TooltipState.NORMAL.value)
        self._addNumberProperty(b'level', 1)
        self._addStringProperty(b'selectedBonusName', b'')
        self._addRealProperty(b'selectedBonusValue', 0.0)
        self._addArrayProperty(b'economicBonuses', Array())
        return
