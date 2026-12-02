from frameworks.wulf import ViewModel

class QuestSimplificationModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=5, commands=0):
        super(QuestSimplificationModel, self).__init__(properties=properties, commands=commands)
        return

    def getIcon(self):
        return self._getString(0)

    def setIcon(self, value):
        self._setString(0, value)
        return

    def getPrice(self):
        return self._getNumber(1)

    def setPrice(self, value):
        self._setNumber(1, value)
        return

    def getLevel(self):
        return self._getNumber(2)

    def setLevel(self, value):
        self._setNumber(2, value)
        return

    def getInsufficientFunds(self):
        return self._getBool(3)

    def setInsufficientFunds(self, value):
        self._setBool(3, value)
        return

    def getGoalValue(self):
        return self._getNumber(4)

    def setGoalValue(self, value):
        self._setNumber(4, value)
        return

    def _initialize(self):
        super(QuestSimplificationModel, self)._initialize()
        self._addStringProperty(b'icon', b'')
        self._addNumberProperty(b'price', 0)
        self._addNumberProperty(b'level', 0)
        self._addBoolProperty(b'insufficientFunds', False)
        self._addNumberProperty(b'goalValue', 0)
        return
