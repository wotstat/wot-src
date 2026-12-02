from frameworks.wulf import ViewModel

class HoChallengeStoryModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HoChallengeStoryModel, self).__init__(properties=properties, commands=commands)
        return

    def getAvailableStories(self):
        return self._getNumber(0)

    def setAvailableStories(self, value):
        self._setNumber(0, value)
        return

    def getTotalStories(self):
        return self._getNumber(1)

    def setTotalStories(self, value):
        self._setNumber(1, value)
        return

    def getStoryBy(self):
        return self._getString(2)

    def setStoryBy(self, value):
        self._setString(2, value)
        return

    def _initialize(self):
        super(HoChallengeStoryModel, self)._initialize()
        self._addNumberProperty(b'availableStories', 0)
        self._addNumberProperty(b'totalStories', 0)
        self._addStringProperty(b'storyBy', b'')
        return
