from frameworks.wulf import ViewModel

class RoleTooltipViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(RoleTooltipViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getRoleKey(self):
        return self._getString(0)

    def setRoleKey(self, value):
        self._setString(0, value)
        return

    def _initialize(self):
        super(RoleTooltipViewModel, self)._initialize()
        self._addStringProperty(b'roleKey', b'')
        return
