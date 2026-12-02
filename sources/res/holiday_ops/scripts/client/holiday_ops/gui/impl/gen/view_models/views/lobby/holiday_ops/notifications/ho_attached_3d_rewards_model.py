from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.notifications.receiving_rewards_model import ReceivingRewardsModel

class HoAttached3DRewardsModel(ReceivingRewardsModel):
    __slots__ = (b'onGoToExterior', b'onGoToGarage')

    def __init__(self, properties=7, commands=3):
        super(HoAttached3DRewardsModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsFirstAttach(self):
        return self._getBool(6)

    def setIsFirstAttach(self, value):
        self._setBool(6, value)
        return

    def _initialize(self):
        super(HoAttached3DRewardsModel, self)._initialize()
        self._addBoolProperty(b'isFirstAttach', False)
        self.onGoToExterior = self._addCommand(b'onGoToExterior')
        self.onGoToGarage = self._addCommand(b'onGoToGarage')
        return
