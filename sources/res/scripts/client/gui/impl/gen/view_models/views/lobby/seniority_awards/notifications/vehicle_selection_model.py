from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class VehicleSelectionModel(NotificationBaseModel):
    __slots__ = (b'onClick', b'onClose')

    def __init__(self, properties=3, commands=2):
        super(VehicleSelectionModel, self).__init__(properties=properties, commands=commands)
        return

    def getCount(self):
        return self._getNumber(1)

    def setCount(self, value):
        self._setNumber(1, value)
        return

    def getIsDisabled(self):
        return self._getBool(2)

    def setIsDisabled(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(VehicleSelectionModel, self)._initialize()
        self._addNumberProperty(b'count', 0)
        self._addBoolProperty(b'isDisabled', False)
        self.onClick = self._addCommand(b'onClick')
        self.onClose = self._addCommand(b'onClose')
        return
