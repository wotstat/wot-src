from frameworks.wulf import Array, ViewModel
from advent_calendar_ho.gui.impl.gen.view_models.views.lobby.components.resource import Resource

class AdventCalendarHoResources(ViewModel):
    __slots__ = (b'onSwitchResource',)

    def __init__(self, properties=4, commands=1):
        super(AdventCalendarHoResources, self).__init__(properties=properties, commands=commands)
        return

    def getResources(self):
        return self._getArray(0)

    def setResources(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getResourcesType():
        return Resource

    def getCurrentResource(self):
        return self._getString(1)

    def setCurrentResource(self, value):
        self._setString(1, value)
        return

    def getPrice(self):
        return self._getNumber(2)

    def setPrice(self, value):
        self._setNumber(2, value)
        return

    def getNotEnoughResource(self):
        return self._getBool(3)

    def setNotEnoughResource(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(AdventCalendarHoResources, self)._initialize()
        self._addArrayProperty(b'resources', Array())
        self._addStringProperty(b'currentResource', b'')
        self._addNumberProperty(b'price', 0)
        self._addBoolProperty(b'notEnoughResource', False)
        self.onSwitchResource = self._addCommand(b'onSwitchResource')
        return
