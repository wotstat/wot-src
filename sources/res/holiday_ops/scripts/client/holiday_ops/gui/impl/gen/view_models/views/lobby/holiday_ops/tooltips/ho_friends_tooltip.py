from frameworks.wulf import ViewModel

class HoFriendsTooltip(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HoFriendsTooltip, self).__init__(properties=properties, commands=commands)
        return

    def getType(self):
        return self._getString(0)

    def setType(self, value):
        self._setString(0, value)
        return

    def getPayload(self):
        return self._getString(1)

    def setPayload(self, value):
        self._setString(1, value)
        return

    def getCooldown(self):
        return self._getNumber(2)

    def setCooldown(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(HoFriendsTooltip, self)._initialize()
        self._addStringProperty(b'type', b'')
        self._addStringProperty(b'payload', b'')
        self._addNumberProperty(b'cooldown', 0)
        return
