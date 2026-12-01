from frameworks.wulf import ViewModel

class UpdateMarkersCounterModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(UpdateMarkersCounterModel, self).__init__(properties=properties, commands=commands)
        return

    def getValue(self):
        return self._getNumber(0)

    def setValue(self, value):
        self._setNumber(0, value)
        return

    def _initialize(self):
        super(UpdateMarkersCounterModel, self)._initialize()
        self._addNumberProperty(b'value', 0)
        return
