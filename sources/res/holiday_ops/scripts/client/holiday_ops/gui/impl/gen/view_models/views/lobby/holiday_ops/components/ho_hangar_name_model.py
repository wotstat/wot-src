from frameworks.wulf import ViewModel

class HoHangarNameModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(HoHangarNameModel, self).__init__(properties=properties, commands=commands)
        return

    def getTitle(self):
        return self._getNumber(0)

    def setTitle(self, value):
        self._setNumber(0, value)
        return

    def getDescription(self):
        return self._getNumber(1)

    def setDescription(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(HoHangarNameModel, self)._initialize()
        self._addNumberProperty(b'title', 0)
        self._addNumberProperty(b'description', 0)
        return
