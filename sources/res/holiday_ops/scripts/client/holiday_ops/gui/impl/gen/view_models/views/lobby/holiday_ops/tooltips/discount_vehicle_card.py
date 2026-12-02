from frameworks.wulf import ViewModel

class DiscountVehicleCard(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(DiscountVehicleCard, self).__init__(properties=properties, commands=commands)
        return

    def getLevel(self):
        return self._getNumber(0)

    def setLevel(self, value):
        self._setNumber(0, value)
        return

    def getType(self):
        return self._getString(1)

    def setType(self, value):
        self._setString(1, value)
        return

    def getName(self):
        return self._getString(2)

    def setName(self, value):
        self._setString(2, value)
        return

    def _initialize(self):
        super(DiscountVehicleCard, self)._initialize()
        self._addNumberProperty(b'level', 0)
        self._addStringProperty(b'type', b'')
        self._addStringProperty(b'name', b'')
        return
