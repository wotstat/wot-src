from frameworks.wulf import ViewModel

class Resource(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(Resource, self).__init__(properties=properties, commands=commands)
        return

    def getType(self):
        return self._getString(0)

    def setType(self, value):
        self._setString(0, value)
        return

    def getTooltipContentId(self):
        return self._getNumber(1)

    def setTooltipContentId(self, value):
        self._setNumber(1, value)
        return

    def _initialize(self):
        super(Resource, self)._initialize()
        self._addStringProperty(b'type', b'')
        self._addNumberProperty(b'tooltipContentId', 0)
        return
