from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class FreeXpVehicleObtainedModel(NotificationBaseModel):
    __slots__ = (b'onClick',)

    def __init__(self, properties=1, commands=1):
        super(FreeXpVehicleObtainedModel, self).__init__(properties=properties, commands=commands)
        return

    def _initialize(self):
        super(FreeXpVehicleObtainedModel, self)._initialize()
        self.onClick = self._addCommand(b'onClick')
        return
