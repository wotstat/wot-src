from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.toy_model import ToyModel

class ToysListModel(ViewModel):
    __slots__ = (b'onApplySelection', b'onListClose', b'onAllToysSeen')

    def __init__(self, properties=2, commands=3):
        super(ToysListModel, self).__init__(properties=properties, commands=commands)
        return

    def getToys(self):
        return self._getArray(0)

    def setToys(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getToysType():
        return ToyModel

    def getType(self):
        return self._getString(1)

    def setType(self, value):
        self._setString(1, value)
        return

    def _initialize(self):
        super(ToysListModel, self)._initialize()
        self._addArrayProperty(b'toys', Array())
        self._addStringProperty(b'type', b'')
        self.onApplySelection = self._addCommand(b'onApplySelection')
        self.onListClose = self._addCommand(b'onListClose')
        self.onAllToysSeen = self._addCommand(b'onAllToysSeen')
        return
