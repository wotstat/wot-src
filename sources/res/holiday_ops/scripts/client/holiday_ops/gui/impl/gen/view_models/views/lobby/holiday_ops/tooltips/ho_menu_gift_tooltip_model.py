from frameworks.wulf import ViewModel

class HoMenuGiftTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(HoMenuGiftTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getCoinsCount(self):
        return self._getNumber(0)

    def setCoinsCount(self, value):
        self._setNumber(0, value)
        return

    def _initialize(self):
        super(HoMenuGiftTooltipModel, self)._initialize()
        self._addNumberProperty(b'coinsCount', 0)
        return
