from frameworks.wulf import ViewModel

class LevelupPriceModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(LevelupPriceModel, self).__init__(properties=properties, commands=commands)
        return

    def getCurrency(self):
        return self._getString(0)

    def setCurrency(self, value):
        self._setString(0, value)
        return

    def getValue(self):
        return self._getNumber(1)

    def setValue(self, value):
        self._setNumber(1, value)
        return

    def getIsEnough(self):
        return self._getBool(2)

    def setIsEnough(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(LevelupPriceModel, self)._initialize()
        self._addStringProperty(b'currency', b'')
        self._addNumberProperty(b'value', 0)
        self._addBoolProperty(b'isEnough', True)
        return
