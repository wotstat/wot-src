from frameworks.wulf import ViewModel

class HoEconomicBonusWidgetModel(ViewModel):
    __slots__ = (b'onGoToAssignments',)

    def __init__(self, properties=3, commands=1):
        super(HoEconomicBonusWidgetModel, self).__init__(properties=properties, commands=commands)
        return

    def getSelectedBonusName(self):
        return self._getString(0)

    def setSelectedBonusName(self, value):
        self._setString(0, value)
        return

    def getSelectedBonusValue(self):
        return self._getReal(1)

    def setSelectedBonusValue(self, value):
        self._setReal(1, value)
        return

    def getBonusError(self):
        return self._getBool(2)

    def setBonusError(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(HoEconomicBonusWidgetModel, self)._initialize()
        self._addStringProperty(b'selectedBonusName', b'')
        self._addRealProperty(b'selectedBonusValue', 0.0)
        self._addBoolProperty(b'bonusError', False)
        self.onGoToAssignments = self._addCommand(b'onGoToAssignments')
        return
