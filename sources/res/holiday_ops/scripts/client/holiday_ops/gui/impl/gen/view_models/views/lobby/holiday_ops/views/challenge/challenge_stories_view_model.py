from frameworks.wulf import Array, ViewModel

class ChallengeStoriesViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(ChallengeStoriesViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getSelectIndex(self):
        return self._getNumber(0)

    def setSelectIndex(self, value):
        self._setNumber(0, value)
        return

    def getAmountOfCompletedStories(self):
        return self._getNumber(1)

    def setAmountOfCompletedStories(self, value):
        self._setNumber(1, value)
        return

    def getStories(self):
        return self._getArray(2)

    def setStories(self, value):
        self._setArray(2, value)
        return

    @staticmethod
    def getStoriesType():
        return unicode

    def _initialize(self):
        super(ChallengeStoriesViewModel, self)._initialize()
        self._addNumberProperty(b'selectIndex', 0)
        self._addNumberProperty(b'amountOfCompletedStories', 0)
        self._addArrayProperty(b'stories', Array())
        return
