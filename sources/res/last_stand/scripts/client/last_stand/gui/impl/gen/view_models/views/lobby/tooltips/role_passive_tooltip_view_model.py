from frameworks.wulf import ViewModel

class RolePassiveTooltipViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(RolePassiveTooltipViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getPassive(self):
        return self._getString(0)

    def setPassive(self, value):
        self._setString(0, value)
        return

    def getIcon(self):
        return self._getString(1)

    def setIcon(self, value):
        self._setString(1, value)
        return

    def getRoleKey(self):
        return self._getString(2)

    def setRoleKey(self, value):
        self._setString(2, value)
        return

    def getDescription(self):
        return self._getString(3)

    def setDescription(self, value):
        self._setString(3, value)
        return

    def _initialize(self):
        super(RolePassiveTooltipViewModel, self)._initialize()
        self._addStringProperty(b'passive', b'')
        self._addStringProperty(b'icon', b'')
        self._addStringProperty(b'roleKey', b'')
        self._addStringProperty(b'description', b'')
        return
