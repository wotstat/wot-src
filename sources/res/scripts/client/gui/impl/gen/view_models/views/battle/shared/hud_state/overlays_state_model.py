from enum import Enum
from frameworks.wulf import ViewModel

class FullStatsTab(Enum):
    NONE = b'none'
    STATS = b'stats'
    QUESTSPROGRESS = b'questsProgress'
    BOOSTERS = b'boosters'


class OverlaysStateModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(OverlaysStateModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsGuiVisible(self):
        return self._getBool(0)

    def setIsGuiVisible(self, value):
        self._setBool(0, value)
        return

    def getFullStatsTab(self):
        return FullStatsTab(self._getString(1))

    def setFullStatsTab(self, value):
        self._setString(1, value.value)
        return

    def getIsRadialMenuOpen(self):
        return self._getBool(2)

    def setIsRadialMenuOpen(self, value):
        self._setBool(2, value)
        return

    def getIsExtendedInfoShown(self):
        return self._getBool(3)

    def setIsExtendedInfoShown(self, value):
        self._setBool(3, value)
        return

    def getIsHelpOpen(self):
        return self._getBool(4)

    def setIsHelpOpen(self, value):
        self._setBool(4, value)
        return

    def getIsCursorShown(self):
        return self._getBool(5)

    def setIsCursorShown(self, value):
        self._setBool(5, value)
        return

    def getIsExternalUiSuspended(self):
        return self._getBool(6)

    def setIsExternalUiSuspended(self, value):
        self._setBool(6, value)
        return

    def _initialize(self):
        super(OverlaysStateModel, self)._initialize()
        self._addBoolProperty(b'isGuiVisible', True)
        self._addStringProperty(b'fullStatsTab', FullStatsTab.NONE.value)
        self._addBoolProperty(b'isRadialMenuOpen', False)
        self._addBoolProperty(b'isExtendedInfoShown', False)
        self._addBoolProperty(b'isHelpOpen', False)
        self._addBoolProperty(b'isCursorShown', False)
        self._addBoolProperty(b'isExternalUiSuspended', False)
        return
