from frameworks.wulf import ViewModel

class CardModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(CardModel, self).__init__(properties=properties, commands=commands)
        return

    def getKitIndex(self):
        return self._getNumber(0)

    def setKitIndex(self, value):
        self._setNumber(0, value)
        return

    def getKitState(self):
        return self._getString(1)

    def setKitState(self, value):
        self._setString(1, value)
        return

    def getKitName(self):
        return self._getString(2)

    def setKitName(self, value):
        self._setString(2, value)
        return

    def getDiscount(self):
        return self._getNumber(3)

    def setDiscount(self, value):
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

    def getInDepotCount(self):
        return self._getNumber(6)

    def setInDepotCount(self, value):
        self._setNumber(6, value)
        return

    def _initialize(self):
        super(CardModel, self)._initialize()
        self._addNumberProperty(b'kitIndex', 0)
        self._addStringProperty(b'kitState', b'')
        self._addStringProperty(b'kitName', b'')
        self._addNumberProperty(b'discount', 0)
        self._addNumberProperty(b'currentToysCount', 0)
        self._addNumberProperty(b'totalToysCount', 0)
        self._addNumberProperty(b'inDepotCount', 0)
        return
