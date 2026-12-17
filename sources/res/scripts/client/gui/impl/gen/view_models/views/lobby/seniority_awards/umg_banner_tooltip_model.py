from frameworks.wulf import ViewModel

class UmgBannerTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(UmgBannerTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsActive(self):
        return self._getBool(0)

    def setIsActive(self, value):
        self._setBool(0, value)
        return

    def _initialize(self):
        super(UmgBannerTooltipModel, self)._initialize()
        self._addBoolProperty(b'isActive', True)
        return
