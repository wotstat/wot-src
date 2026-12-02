from frameworks.wulf import ViewModel

class WdrBannerTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(WdrBannerTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsActive(self):
        return self._getBool(0)

    def setIsActive(self, value):
        self._setBool(0, value)
        return

    def getTimeLeft(self):
        return self._getNumber(1)

    def setTimeLeft(self, value):
        self._setNumber(1, value)
        return

    def getIsBranchClaimEnabled(self):
        return self._getBool(2)

    def setIsBranchClaimEnabled(self, value):
        self._setBool(2, value)
        return

    def getIsBranchClaimed(self):
        return self._getBool(3)

    def setIsBranchClaimed(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(WdrBannerTooltipModel, self)._initialize()
        self._addBoolProperty(b'isActive', True)
        self._addNumberProperty(b'timeLeft', 0)
        self._addBoolProperty(b'isBranchClaimEnabled', True)
        self._addBoolProperty(b'isBranchClaimed', False)
        return
