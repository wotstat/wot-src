from frameworks.wulf import ViewModel

class HoEquipmentStatisticsModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HoEquipmentStatisticsModel, self).__init__(properties=properties, commands=commands)
        return

    def getEquipmentName(self):
        return self._getString(0)

    def setEquipmentName(self, value):
        self._setString(0, value)
        return

    def getTier(self):
        return self._getNumber(1)

    def setTier(self, value):
        self._setNumber(1, value)
        return

    def getCount(self):
        return self._getNumber(2)

    def setCount(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(HoEquipmentStatisticsModel, self)._initialize()
        self._addStringProperty(b'equipmentName', b'')
        self._addNumberProperty(b'tier', 1)
        self._addNumberProperty(b'count', 0)
        return
