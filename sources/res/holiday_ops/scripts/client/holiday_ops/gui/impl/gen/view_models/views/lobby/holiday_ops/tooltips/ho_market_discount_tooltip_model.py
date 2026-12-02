from frameworks.wulf import ViewModel

class HoMarketDiscountTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=6, commands=0):
        super(HoMarketDiscountTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getDiscount(self):
        return self._getNumber(0)

    def setDiscount(self, value):
        self._setNumber(0, value)
        return

    def getCollection(self):
        return self._getString(1)

    def setCollection(self, value):
        self._setString(1, value)
        return

    def getYear(self):
        return self._getString(2)

    def setYear(self, value):
        self._setString(2, value)
        return

    def getPrevNYLevel(self):
        return self._getNumber(3)

    def setPrevNYLevel(self, value):
        self._setNumber(3, value)
        return

    def getCurrentToysCount(self):
        return self._getNumber(4)

    def setCurrentToysCount(self, value):
        self._setNumber(4, value)
        return

    def getTotalToysCount(self):
        return self._getNumber(5)

    def setTotalToysCount(self, value):
        self._setNumber(5, value)
        return

    def _initialize(self):
        super(HoMarketDiscountTooltipModel, self)._initialize()
        self._addNumberProperty(b'discount', 0)
        self._addStringProperty(b'collection', b'')
        self._addStringProperty(b'year', b'')
        self._addNumberProperty(b'prevNYLevel', 0)
        self._addNumberProperty(b'currentToysCount', 0)
        self._addNumberProperty(b'totalToysCount', 0)
        return
