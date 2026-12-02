from enum import Enum
from frameworks.wulf import Array, ViewModel

class MenuTriggerHints(Enum):
    GUESTA = b'guestA'
    TOURNAMENT = b'tournament'
    DECORATIONZONES = b'DecorationZones'
    MARKETPLACE = b'Marketplace'
    NONE = b'none'


class HoTriggerHintTabsModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(HoTriggerHintTabsModel, self).__init__(properties=properties, commands=commands)
        return

    def getActiveTabs(self):
        return self._getArray(0)

    def setActiveTabs(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getActiveTabsType():
        return unicode

    def getTriggerHintType(self):
        return MenuTriggerHints(self._getString(1))

    def setTriggerHintType(self, value):
        self._setString(1, value.value)
        return

    def _initialize(self):
        super(HoTriggerHintTabsModel, self)._initialize()
        self._addArrayProperty(b'activeTabs', Array())
        self._addStringProperty(b'triggerHintType')
        return
