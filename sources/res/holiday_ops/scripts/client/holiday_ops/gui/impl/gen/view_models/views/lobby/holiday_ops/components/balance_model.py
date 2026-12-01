from frameworks.wulf import ViewModel

class BalanceModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(BalanceModel, self).__init__(properties=properties, commands=commands)
        return

    def getCurrency(self):
        return self._getString(0)

    def setCurrency(self, value):
        self._setString(0, value)
        return

    def getAmount(self):
        return self._getNumber(1)

    def setAmount(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(BalanceModel, self)._initialize()
        self._addStringProperty(b'currency', b'')
        self._addNumberProperty(b'amount', 0)
        return
