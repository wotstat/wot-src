from frameworks.wulf import ViewModel

class RolePassiveModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=5, commands=0):
        super(RolePassiveModel, self).__init__(properties=properties, commands=commands)
        return

    def getGroup(self):
        return self._getString(0)

    def setGroup(self, value):
        self._setString(0, value)
        return

    def getIcon(self):
        return self._getString(1)

    def setIcon(self, value):
        self._setString(1, value)
        return

    def getRoleIcon(self):
        return self._getString(2)

    def setRoleIcon(self, value):
        self._setString(2, value)
        return

    def getRoleKey(self):
        return self._getString(3)

    def setRoleKey(self, value):
        self._setString(3, value)
        return

    def getIsNew(self):
        return self._getBool(4)

    def setIsNew(self, value):
        self._setBool(4, value)
        return

    def _initialize(self):
        super(RolePassiveModel, self)._initialize()
        self._addStringProperty(b'group', b'')
        self._addStringProperty(b'icon', b'')
        self._addStringProperty(b'roleIcon', b'')
        self._addStringProperty(b'roleKey', b'')
        self._addBoolProperty(b'isNew', False)
        return
