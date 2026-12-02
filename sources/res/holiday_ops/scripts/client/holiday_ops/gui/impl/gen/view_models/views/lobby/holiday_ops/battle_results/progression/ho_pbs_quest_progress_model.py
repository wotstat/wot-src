from frameworks.wulf import ViewModel

class HoPbsQuestProgressModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=6, commands=0):
        super(HoPbsQuestProgressModel, self).__init__(properties=properties, commands=commands)
        return

    def getTotalProgress(self):
        return self._getNumber(0)

    def setTotalProgress(self, value):
        self._setNumber(0, value)
        return

    def getEarned(self):
        return self._getNumber(1)

    def setEarned(self, value):
        self._setNumber(1, value)
        return

    def getCurrentProgress(self):
        return self._getNumber(2)

    def setCurrentProgress(self, value):
        self._setNumber(2, value)
        return

    def getDescription(self):
        return self._getString(3)

    def setDescription(self, value):
        self._setString(3, value)
        return

    def getIconKey(self):
        return self._getString(4)

    def setIconKey(self, value):
        self._setString(4, value)
        return

    def getIsCumulative(self):
        return self._getBool(5)

    def setIsCumulative(self, value):
        self._setBool(5, value)
        return

    def _initialize(self):
        super(HoPbsQuestProgressModel, self)._initialize()
        self._addNumberProperty(b'totalProgress', 0)
        self._addNumberProperty(b'earned', 0)
        self._addNumberProperty(b'currentProgress', 0)
        self._addStringProperty(b'description', b'')
        self._addStringProperty(b'iconKey', b'')
        self._addBoolProperty(b'isCumulative', False)
        return
