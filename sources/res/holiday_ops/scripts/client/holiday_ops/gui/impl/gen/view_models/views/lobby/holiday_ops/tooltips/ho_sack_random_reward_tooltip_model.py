from frameworks.wulf import ViewModel

class HoSackRandomRewardTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(HoSackRandomRewardTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getResourceType(self):
        return self._getString(0)

    def setResourceType(self, value):
        self._setString(0, value)
        return

    def _initialize(self):
        super(HoSackRandomRewardTooltipModel, self)._initialize()
        self._addStringProperty(b'resourceType', b'')
        return
