from frameworks.wulf import ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.gift_machine.gift_machine_reward_item_model import GiftMachineRewardItemModel

class HoGiftMachineDisplayViewModel(ViewModel):
    __slots__ = (b'onRewardAnimationEnd',)

    def __init__(self, properties=3, commands=1):
        super(HoGiftMachineDisplayViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def reward(self):
        return self._getViewModel(0)

    @staticmethod
    def getRewardType():
        return GiftMachineRewardItemModel

    def getMachineState(self):
        return self._getString(1)

    def setMachineState(self, value):
        self._setString(1, value)
        return

    def getTokenCount(self):
        return self._getNumber(2)

    def setTokenCount(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(HoGiftMachineDisplayViewModel, self)._initialize()
        self._addViewModelProperty(b'reward', GiftMachineRewardItemModel())
        self._addStringProperty(b'machineState', b'')
        self._addNumberProperty(b'tokenCount', 0)
        self.onRewardAnimationEnd = self._addCommand(b'onRewardAnimationEnd')
        return
