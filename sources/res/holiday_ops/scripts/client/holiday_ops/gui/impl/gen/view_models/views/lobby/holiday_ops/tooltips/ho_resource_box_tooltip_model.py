from frameworks.wulf import ViewModel

class HoResourceBoxTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(HoResourceBoxTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsFriendsList(self):
        return self._getBool(0)

    def setIsFriendsList(self, value):
        self._setBool(0, value)
        return

    def _initialize(self):
        super(HoResourceBoxTooltipModel, self)._initialize()
        self._addBoolProperty(b'isFriendsList', False)
        return
