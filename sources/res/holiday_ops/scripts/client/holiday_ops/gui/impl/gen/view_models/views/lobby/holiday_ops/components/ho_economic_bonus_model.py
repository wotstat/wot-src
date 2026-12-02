from frameworks.wulf import ViewModel

class HoEconomicBonusModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(HoEconomicBonusModel, self).__init__(properties=properties, commands=commands)
        return

    def getBonusName(self):
        return self._getString(0)

    def setBonusName(self, value):
        self._setString(0, value)
        return

    def getBonusValue(self):
        return self._getReal(1)

    def setBonusValue(self, value):
        self._setReal(1, value)
        return

    def _initialize(self):
        super(HoEconomicBonusModel, self)._initialize()
        self._addStringProperty(b'bonusName', b'')
        self._addRealProperty(b'bonusValue', 0.0)
        return
