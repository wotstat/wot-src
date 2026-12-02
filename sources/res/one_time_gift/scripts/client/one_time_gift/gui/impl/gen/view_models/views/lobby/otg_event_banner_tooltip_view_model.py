from frameworks.wulf import ViewModel

class OtgEventBannerTooltipViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(OtgEventBannerTooltipViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getTimeLeft(self):
        return self._getNumber(0)

    def setTimeLeft(self, value):
        self._setNumber(0, value)
        return

    def getIsActive(self):
        return self._getBool(1)

    def setIsActive(self, value):
        self._setBool(1, value)
        return

    def _initialize(self):
        super(OtgEventBannerTooltipViewModel, self)._initialize()
        self._addNumberProperty(b'timeLeft', 0)
        self._addBoolProperty(b'isActive', True)
        return
