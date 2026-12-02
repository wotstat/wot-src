from frameworks.wulf import ViewModel

class HoHeadquartersMarkerModel(ViewModel):
    __slots__ = (b'onAnimationEnd',)

    def __init__(self, properties=7, commands=1):
        super(HoHeadquartersMarkerModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsFriendHangar(self):
        return self._getBool(0)

    def setIsFriendHangar(self, value):
        self._setBool(0, value)
        return

    def getSacksCount(self):
        return self._getNumber(1)

    def setSacksCount(self, value):
        self._setNumber(1, value)
        return

    def getIsVisible(self):
        return self._getBool(2)

    def setIsVisible(self, value):
        self._setBool(2, value)
        return

    def getIsLobby(self):
        return self._getBool(3)

    def setIsLobby(self, value):
        self._setBool(3, value)
        return

    def getIsHangarReady(self):
        return self._getBool(4)

    def setIsHangarReady(self, value):
        self._setBool(4, value)
        return

    def getSyncInitiator(self):
        return self._getNumber(5)

    def setSyncInitiator(self, value):
        self._setNumber(5, value)
        return

    def getLevelState(self):
        return self._getString(6)

    def setLevelState(self, value):
        self._setString(6, value)
        return

    def _initialize(self):
        super(HoHeadquartersMarkerModel, self)._initialize()
        self._addBoolProperty(b'isFriendHangar', False)
        self._addNumberProperty(b'sacksCount', 0)
        self._addBoolProperty(b'isVisible', True)
        self._addBoolProperty(b'isLobby', False)
        self._addBoolProperty(b'isHangarReady', False)
        self._addNumberProperty(b'syncInitiator', 0)
        self._addStringProperty(b'levelState', b'default')
        self.onAnimationEnd = self._addCommand(b'onAnimationEnd')
        return
