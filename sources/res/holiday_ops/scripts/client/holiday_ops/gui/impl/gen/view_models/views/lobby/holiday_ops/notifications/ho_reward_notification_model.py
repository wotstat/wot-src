from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.reward_item_model import RewardItemModel

class HoRewardNotificationModel(RewardItemModel):
    __slots__ = ()

    def __init__(self, properties=21, commands=0):
        super(HoRewardNotificationModel, self).__init__(properties=properties, commands=commands)
        return

    def getIntCD(self):
        return self._getNumber(16)

    def setIntCD(self, value):
        self._setNumber(16, value)
        return

    def getVehicleLvl(self):
        return self._getString(17)

    def setVehicleLvl(self, value):
        self._setString(17, value)
        return

    def getVehicleName(self):
        return self._getString(18)

    def setVehicleName(self, value):
        self._setString(18, value)
        return

    def getLevel(self):
        return self._getNumber(19)

    def setLevel(self, value):
        self._setNumber(19, value)
        return

    def getSelectedVehicle(self):
        return self._getString(20)

    def setSelectedVehicle(self, value):
        self._setString(20, value)
        return

    def _initialize(self):
        super(HoRewardNotificationModel, self)._initialize()
        self._addNumberProperty(b'intCD', 0)
        self._addStringProperty(b'vehicleLvl', b'')
        self._addStringProperty(b'vehicleName', b'')
        self._addNumberProperty(b'level', 0)
        self._addStringProperty(b'selectedVehicle', b'')
        return
