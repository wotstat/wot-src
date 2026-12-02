from frameworks.wulf import ViewModel

class HoRewardKitRestrictionTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(HoRewardKitRestrictionTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getMaxCount(self):
        return self._getNumber(0)

    def setMaxCount(self, value):
        self._setNumber(0, value)
        return

    def getCount(self):
        return self._getNumber(1)

    def setCount(self, value):
        self._setNumber(1, value)
        return

    def getIsLastDay(self):
        return self._getBool(2)

    def setIsLastDay(self, value):
        self._setBool(2, value)
        return

    def getCountdownTimestamp(self):
        return self._getNumber(3)

    def setCountdownTimestamp(self, value):
        self._setNumber(3, value)
        return

    def _initialize(self):
        super(HoRewardKitRestrictionTooltipModel, self)._initialize()
        self._addNumberProperty(b'maxCount', 0)
        self._addNumberProperty(b'count', 0)
        self._addBoolProperty(b'isLastDay', False)
        self._addNumberProperty(b'countdownTimestamp', 0)
        return
