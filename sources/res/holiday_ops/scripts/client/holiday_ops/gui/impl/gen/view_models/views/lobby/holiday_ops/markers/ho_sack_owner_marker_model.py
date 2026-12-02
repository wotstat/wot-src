from frameworks.wulf import ViewModel

class HoSackOwnerMarkerModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(HoSackOwnerMarkerModel, self).__init__(properties=properties, commands=commands)
        return

    def getSacksCount(self):
        return self._getNumber(0)

    def setSacksCount(self, value):
        self._setNumber(0, value)
        return

    def getIsVisible(self):
        return self._getBool(1)

    def setIsVisible(self, value):
        self._setBool(1, value)
        return

    def _initialize(self):
        super(HoSackOwnerMarkerModel, self)._initialize()
        self._addNumberProperty(b'sacksCount', 0)
        self._addBoolProperty(b'isVisible', True)
        return
