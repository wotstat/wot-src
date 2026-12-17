from frameworks.wulf import ViewModel

class DynamicEconomicsModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(DynamicEconomicsModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsCrystalEarnEnabled(self):
        return self._getBool(0)

    def setIsCrystalEarnEnabled(self, value):
        self._setBool(0, value)
        return

    def getIsDailyMultipliedXpEnabled(self):
        return self._getBool(1)

    def setIsDailyMultipliedXpEnabled(self, value):
        self._setBool(1, value)
        return

    def getIsInfiniteAmmo(self):
        return self._getBool(2)

    def setIsInfiniteAmmo(self, value):
        self._setBool(2, value)
        return

    def getIsFreeXpReserveEnabled(self):
        return self._getBool(3)

    def setIsFreeXpReserveEnabled(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(DynamicEconomicsModel, self)._initialize()
        self._addBoolProperty(b'isCrystalEarnEnabled', True)
        self._addBoolProperty(b'isDailyMultipliedXpEnabled', True)
        self._addBoolProperty(b'isInfiniteAmmo', False)
        self._addBoolProperty(b'isFreeXpReserveEnabled', False)
        return
