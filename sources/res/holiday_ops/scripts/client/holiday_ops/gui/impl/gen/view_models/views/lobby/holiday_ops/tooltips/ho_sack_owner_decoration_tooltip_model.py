from frameworks.wulf import ViewModel
from gui.impl.gen import R

class HoSackOwnerDecorationTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(HoSackOwnerDecorationTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getName(self):
        return self._getResource(0)

    def setName(self, value):
        self._setResource(0, value)
        return

    def getDescription(self):
        return self._getResource(1)

    def setDescription(self, value):
        self._setResource(1, value)
        return

    def getType(self):
        return self._getString(2)

    def setType(self, value):
        self._setString(2, value)
        return

    def getIcon(self):
        return self._getResource(3)

    def setIcon(self, value):
        self._setResource(3, value)
        return

    def getTimeTill(self):
        return self._getNumber(4)

    def setTimeTill(self, value):
        self._setNumber(4, value)
        return

    def getSackRequiredLevel(self):
        return self._getNumber(5)

    def setSackRequiredLevel(self, value):
        self._setNumber(5, value)
        return

    def getState(self):
        return self._getString(6)

    def setState(self, value):
        self._setString(6, value)
        return

    def _initialize(self):
        super(HoSackOwnerDecorationTooltipModel, self)._initialize()
        self._addResourceProperty(b'name', R.invalid())
        self._addResourceProperty(b'description', R.invalid())
        self._addStringProperty(b'type', b'')
        self._addResourceProperty(b'icon', R.invalid())
        self._addNumberProperty(b'timeTill', 0)
        self._addNumberProperty(b'sackRequiredLevel', 0)
        self._addStringProperty(b'state', b'')
        return
