from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class HoSackOwnerReminderModel(NotificationBaseModel):
    __slots__ = (b'onClick',)

    def __init__(self, properties=2, commands=1):
        super(HoSackOwnerReminderModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsButtonDisabled(self):
        return self._getBool(1)

    def setIsButtonDisabled(self, value):
        self._setBool(1, value)
        return

    def _initialize(self):
        super(HoSackOwnerReminderModel, self)._initialize()
        self._addBoolProperty(b'isButtonDisabled', False)
        self.onClick = self._addCommand(b'onClick')
        return
