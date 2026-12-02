from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class HoSackRareLootModel(NotificationBaseModel):
    __slots__ = ()

    def __init__(self, properties=6, commands=0):
        super(HoSackRareLootModel, self).__init__(properties=properties, commands=commands)
        return

    def getUserName(self):
        return self._getString(1)

    def setUserName(self, value):
        self._setString(1, value)
        return

    def getItemType(self):
        return self._getString(2)

    def setItemType(self, value):
        self._setString(2, value)
        return

    def getIconName(self):
        return self._getString(3)

    def setIconName(self, value):
        self._setString(3, value)
        return

    def getAmount(self):
        return self._getNumber(4)

    def setAmount(self, value):
        self._setNumber(4, value)
        return

    def getRarity(self):
        return self._getString(5)

    def setRarity(self, value):
        self._setString(5, value)
        return

    def _initialize(self):
        super(HoSackRareLootModel, self)._initialize()
        self._addStringProperty(b'userName', b'')
        self._addStringProperty(b'itemType', b'')
        self._addStringProperty(b'iconName', b'')
        self._addNumberProperty(b'amount', 0)
        self._addStringProperty(b'rarity', b'')
        return
