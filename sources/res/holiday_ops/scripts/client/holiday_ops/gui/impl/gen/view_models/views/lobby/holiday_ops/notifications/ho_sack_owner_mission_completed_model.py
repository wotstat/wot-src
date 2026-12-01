from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class HoSackOwnerMissionCompletedModel(NotificationBaseModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(HoSackOwnerMissionCompletedModel, self).__init__(properties=properties, commands=commands)
        return

    def getMissionsCompleted(self):
        return self._getNumber(1)

    def setMissionsCompleted(self, value):
        self._setNumber(1, value)
        return

    def getMissionsTotal(self):
        return self._getNumber(2)

    def setMissionsTotal(self, value):
        self._setNumber(2, value)
        return

    def getBundleLevel(self):
        return self._getNumber(3)

    def setBundleLevel(self, value):
        self._setNumber(3, value)
        return

    def _initialize(self):
        super(HoSackOwnerMissionCompletedModel, self)._initialize()
        self._addNumberProperty(b'missionsCompleted', 0)
        self._addNumberProperty(b'missionsTotal', 0)
        self._addNumberProperty(b'bundleLevel', 0)
        return
