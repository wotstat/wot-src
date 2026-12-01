from frameworks.wulf import ViewModel

class HoMarketCardTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=10, commands=0):
        super(HoMarketCardTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getKitState(self):
        return self._getString(0)

    def setKitState(self, value):
        self._setString(0, value)
        return

    def getKitName(self):
        return self._getString(1)

    def setKitName(self, value):
        self._setString(1, value)
        return

    def getCurrentTabName(self):
        return self._getString(2)

    def setCurrentTabName(self, value):
        self._setString(2, value)
        return

    def getPrice(self):
        return self._getNumber(3)

    def setPrice(self, value):
        self._setNumber(3, value)
        return

    def getPriceWithDiscount(self):
        return self._getNumber(4)

    def setPriceWithDiscount(self, value):
        self._setNumber(4, value)
        return

    def getDiscount(self):
        return self._getNumber(5)

    def setDiscount(self, value):
        self._setNumber(5, value)
        return

    def getNotEnoughResource(self):
        return self._getBool(6)

    def setNotEnoughResource(self, value):
        self._setBool(6, value)
        return

    def getPrevNYLevel(self):
        return self._getNumber(7)

    def setPrevNYLevel(self, value):
        self._setNumber(7, value)
        return

    def getCurrentToysCount(self):
        return self._getNumber(8)

    def setCurrentToysCount(self, value):
        self._setNumber(8, value)
        return

    def getTotalToysCount(self):
        return self._getNumber(9)

    def setTotalToysCount(self, value):
        self._setNumber(9, value)
        return

    def _initialize(self):
        super(HoMarketCardTooltipModel, self)._initialize()
        self._addStringProperty(b'kitState', b'')
        self._addStringProperty(b'kitName', b'')
        self._addStringProperty(b'currentTabName', b'ny22')
        self._addNumberProperty(b'price', 0)
        self._addNumberProperty(b'priceWithDiscount', 0)
        self._addNumberProperty(b'discount', 0)
        self._addBoolProperty(b'notEnoughResource', False)
        self._addNumberProperty(b'prevNYLevel', 0)
        self._addNumberProperty(b'currentToysCount', 0)
        self._addNumberProperty(b'totalToysCount', 0)
        return
