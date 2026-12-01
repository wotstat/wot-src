from frameworks.wulf import ViewModel

class CollectionPriceModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(CollectionPriceModel, self).__init__(properties=properties, commands=commands)
        return

    def getPrice(self):
        return self._getNumber(0)

    def setPrice(self, value):
        self._setNumber(0, value)
        return

    def _initialize(self):
        super(CollectionPriceModel, self)._initialize()
        self._addNumberProperty(b'price', 0)
        return
