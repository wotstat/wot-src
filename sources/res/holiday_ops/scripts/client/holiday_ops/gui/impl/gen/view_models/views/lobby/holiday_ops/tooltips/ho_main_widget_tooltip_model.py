from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.tooltips.ho_level_info import HoLevelInfo

class HoMainWidgetTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=5, commands=0):
        super(HoMainWidgetTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getCurrentLevel(self):
        return self._getNumber(0)

    def setCurrentLevel(self, value):
        self._setNumber(0, value)
        return

    def getCurrentPoints(self):
        return self._getNumber(1)

    def setCurrentPoints(self, value):
        self._setNumber(1, value)
        return

    def getToPoints(self):
        return self._getNumber(2)

    def setToPoints(self, value):
        self._setNumber(2, value)
        return

    def getIsRomanNumbersAllowed(self):
        return self._getBool(3)

    def setIsRomanNumbersAllowed(self, value):
        self._setBool(3, value)
        return

    def getLevels(self):
        return self._getArray(4)

    def setLevels(self, value):
        self._setArray(4, value)
        return

    @staticmethod
    def getLevelsType():
        return HoLevelInfo

    def _initialize(self):
        super(HoMainWidgetTooltipModel, self)._initialize()
        self._addNumberProperty(b'currentLevel', 1)
        self._addNumberProperty(b'currentPoints', 0)
        self._addNumberProperty(b'toPoints', 0)
        self._addBoolProperty(b'isRomanNumbersAllowed', False)
        self._addArrayProperty(b'levels', Array())
        return
