from frameworks.wulf import ViewModel

class HoChallengeActionModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(HoChallengeActionModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsSeparator(self):
        return self._getBool(0)

    def setIsSeparator(self, value):
        self._setBool(0, value)
        return

    def getType(self):
        return self._getString(1)

    def setType(self, value):
        self._setString(1, value)
        return

    def _initialize(self):
        super(HoChallengeActionModel, self)._initialize()
        self._addBoolProperty(b'isSeparator', False)
        self._addStringProperty(b'type', b'action_empty')
        return
