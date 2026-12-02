from frameworks.wulf import ViewModel

class HoMaxLevelRewardsModel(ViewModel):
    __slots__ = (b'onAccept',)

    def __init__(self, properties=4, commands=1):
        super(HoMaxLevelRewardsModel, self).__init__(properties=properties, commands=commands)
        return

    def getObjectType(self):
        return self._getString(0)

    def setObjectType(self, value):
        self._setString(0, value)
        return

    def getLevel(self):
        return self._getNumber(1)

    def setLevel(self, value):
        self._setNumber(1, value)
        return

    def getToysCount(self):
        return self._getNumber(2)

    def setToysCount(self, value):
        self._setNumber(2, value)
        return

    def getIsVisible(self):
        return self._getBool(3)

    def setIsVisible(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(HoMaxLevelRewardsModel, self)._initialize()
        self._addStringProperty(b'objectType', b'')
        self._addNumberProperty(b'level', 0)
        self._addNumberProperty(b'toysCount', 0)
        self._addBoolProperty(b'isVisible', False)
        self.onAccept = self._addCommand(b'onAccept')
        return
