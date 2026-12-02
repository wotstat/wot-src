from frameworks.wulf import ViewModel
from gui.impl.gen import R

class HoDecorationTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(HoDecorationTooltipModel, self).__init__(properties=properties, commands=commands)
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

    def getCount(self):
        return self._getNumber(2)

    def setCount(self, value):
        self._setNumber(2, value)
        return

    def getType(self):
        return self._getString(3)

    def setType(self, value):
        self._setString(3, value)
        return

    def getIcon(self):
        return self._getResource(4)

    def setIcon(self, value):
        self._setResource(4, value)
        return

    def getDropSource(self):
        return self._getString(5)

    def setDropSource(self, value):
        self._setString(5, value)
        return

    def getCustomizationObject(self):
        return self._getString(6)

    def setCustomizationObject(self, value):
        self._setString(6, value)
        return

    def _initialize(self):
        super(HoDecorationTooltipModel, self)._initialize()
        self._addResourceProperty(b'name', R.invalid())
        self._addResourceProperty(b'description', R.invalid())
        self._addNumberProperty(b'count', 0)
        self._addStringProperty(b'type', b'')
        self._addResourceProperty(b'icon', R.invalid())
        self._addStringProperty(b'dropSource', b'')
        self._addStringProperty(b'customizationObject', b'')
        return
