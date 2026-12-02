from frameworks.wulf import Array, Map, ViewModel

class DiscountPopoverModel(ViewModel):
    __slots__ = (b'onSelectVehicle', b'onSetVariadicID')

    def __init__(self, properties=4, commands=2):
        super(DiscountPopoverModel, self).__init__(properties=properties, commands=commands)
        return

    def getLevel(self):
        return self._getNumber(0)

    def setLevel(self, value):
        self._setNumber(0, value)
        return

    def getDiscount(self):
        return self._getNumber(1)

    def setDiscount(self, value):
        self._setNumber(1, value)
        return

    def getVehicles(self):
        return self._getMap(2)

    def setVehicles(self, value):
        self._setMap(2, value)
        return

    @staticmethod
    def getVehiclesType():
        return (unicode, unicode)

    def getNationsOrder(self):
        return self._getArray(3)

    def setNationsOrder(self, value):
        self._setArray(3, value)
        return

    @staticmethod
    def getNationsOrderType():
        return unicode

    def _initialize(self):
        super(DiscountPopoverModel, self)._initialize()
        self._addNumberProperty(b'level', 1)
        self._addNumberProperty(b'discount', 0)
        self._addMapProperty(b'vehicles', Map(unicode, unicode))
        self._addArrayProperty(b'nationsOrder', Array())
        self.onSelectVehicle = self._addCommand(b'onSelectVehicle')
        self.onSetVariadicID = self._addCommand(b'onSetVariadicID')
        return
