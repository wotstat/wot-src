from frameworks.wulf import ViewModel
from gui.impl.gen import R

class HoDecorationUnavailableTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HoDecorationUnavailableTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getType(self):
        return self._getString(0)

    def setType(self, value):
        self._setString(0, value)
        return

    def getToyName(self):
        return self._getResource(1)

    def setToyName(self, value):
        self._setResource(1, value)
        return

    def getDropSource(self):
        return self._getString(2)

    def setDropSource(self, value):
        self._setString(2, value)
        return

    def _initialize(self):
        super(HoDecorationUnavailableTooltipModel, self)._initialize()
        self._addStringProperty(b'type', b'')
        self._addResourceProperty(b'toyName', R.invalid())
        self._addStringProperty(b'dropSource', b'')
        return
