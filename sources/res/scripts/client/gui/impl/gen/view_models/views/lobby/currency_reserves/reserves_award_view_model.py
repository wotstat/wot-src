from frameworks.wulf import Array, ViewModel
from gui.impl.gen.view_models.common.missions.bonuses.icon_bonus_model import IconBonusModel

class ReservesAwardViewModel(ViewModel):
    __slots__ = (b'onClose', b'onPremiumAccountExtend', b'onSubscriptionExtend')

    def __init__(self, properties=3, commands=3):
        super(ReservesAwardViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getRewards(self):
        return self._getArray(0)

    def setRewards(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getRewardsType():
        return IconBonusModel

    def getShowCreditWarning(self):
        return self._getBool(1)

    def setShowCreditWarning(self, value):
        self._setBool(1, value)
        return

    def getShowGoldWarning(self):
        return self._getBool(2)

    def setShowGoldWarning(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(ReservesAwardViewModel, self)._initialize()
        self._addArrayProperty(b'rewards', Array())
        self._addBoolProperty(b'showCreditWarning', False)
        self._addBoolProperty(b'showGoldWarning', False)
        self.onClose = self._addCommand(b'onClose')
        self.onPremiumAccountExtend = self._addCommand(b'onPremiumAccountExtend')
        self.onSubscriptionExtend = self._addCommand(b'onSubscriptionExtend')
        return
