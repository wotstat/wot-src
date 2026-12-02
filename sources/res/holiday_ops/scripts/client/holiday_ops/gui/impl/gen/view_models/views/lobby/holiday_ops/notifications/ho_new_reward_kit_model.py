from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class HoNewRewardKitModel(NotificationBaseModel):
    __slots__ = (b'onClick',)

    def __init__(self, properties=4, commands=1):
        super(HoNewRewardKitModel, self).__init__(properties=properties, commands=commands)
        return

    def getCategory(self):
        return self._getString(1)

    def setCategory(self, value):
        self._setString(1, value)
        return

    def getKitsCount(self):
        return self._getNumber(2)

    def setKitsCount(self, value):
        self._setNumber(2, value)
        return

    def getIsButtonDisabled(self):
        return self._getBool(3)

    def setIsButtonDisabled(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(HoNewRewardKitModel, self)._initialize()
        self._addStringProperty(b'category', b'')
        self._addNumberProperty(b'kitsCount', 0)
        self._addBoolProperty(b'isButtonDisabled', False)
        self.onClick = self._addCommand(b'onClick')
        return
