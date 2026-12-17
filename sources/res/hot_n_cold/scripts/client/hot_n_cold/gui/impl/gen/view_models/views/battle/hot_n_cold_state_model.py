from frameworks.wulf import ViewModel

class HotNColdStateModel(ViewModel):
    __slots__ = (b'onHeatLockRibbonFadedOut',)

    def __init__(self, properties=9, commands=1):
        super(HotNColdStateModel, self).__init__(properties=properties, commands=commands)
        return

    def getLevel(self):
        return self._getNumber(0)

    def setLevel(self, value):
        self._setNumber(0, value)
        return

    def getStartTime(self):
        return self._getNumber(1)

    def setStartTime(self, value):
        self._setNumber(1, value)
        return

    def getDuration(self):
        return self._getNumber(2)

    def setDuration(self, value):
        self._setNumber(2, value)
        return

    def getLifestealPercentage(self):
        return self._getNumber(3)

    def setLifestealPercentage(self, value):
        self._setNumber(3, value)
        return

    def getIsLifestealBoosted(self):
        return self._getBool(4)

    def setIsLifestealBoosted(self, value):
        self._setBool(4, value)
        return

    def getIsColorBlind(self):
        return self._getBool(5)

    def setIsColorBlind(self, value):
        self._setBool(5, value)
        return

    def getIsHeatLockRibbonShown(self):
        return self._getBool(6)

    def setIsHeatLockRibbonShown(self, value):
        self._setBool(6, value)
        return

    def getIsHeatLockRibbonAlly(self):
        return self._getBool(7)

    def setIsHeatLockRibbonAlly(self, value):
        self._setBool(7, value)
        return

    def getIsStateChange(self):
        return self._getBool(8)

    def setIsStateChange(self, value):
        self._setBool(8, value)
        return

    def _initialize(self):
        super(HotNColdStateModel, self)._initialize()
        self._addNumberProperty(b'level', 0)
        self._addNumberProperty(b'startTime', 0)
        self._addNumberProperty(b'duration', 0)
        self._addNumberProperty(b'lifestealPercentage', 0)
        self._addBoolProperty(b'isLifestealBoosted', False)
        self._addBoolProperty(b'isColorBlind', False)
        self._addBoolProperty(b'isHeatLockRibbonShown', False)
        self._addBoolProperty(b'isHeatLockRibbonAlly', False)
        self._addBoolProperty(b'isStateChange', False)
        self.onHeatLockRibbonFadedOut = self._addCommand(b'onHeatLockRibbonFadedOut')
        return
