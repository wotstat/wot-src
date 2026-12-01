from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.progress_reward_item_model import ProgressRewardItemModel

class HoWidgetResourceBoxModel(ViewModel):
    __slots__ = (b'onGetReward', b'onOpenAnimationTrigger', b'onStylePreview')

    def __init__(self, properties=8, commands=3):
        super(HoWidgetResourceBoxModel, self).__init__(properties=properties, commands=commands)
        return

    def getMaxProgressValue(self):
        return self._getNumber(0)

    def setMaxProgressValue(self, value):
        self._setNumber(0, value)
        return

    def getSavedProgressValue(self):
        return self._getNumber(1)

    def setSavedProgressValue(self, value):
        self._setNumber(1, value)
        return

    def getCurrentProgressValue(self):
        return self._getNumber(2)

    def setCurrentProgressValue(self, value):
        self._setNumber(2, value)
        return

    def getRewards(self):
        return self._getArray(3)

    def setRewards(self, value):
        self._setArray(3, value)
        return

    @staticmethod
    def getRewardsType():
        return ProgressRewardItemModel

    def getAvailableRewardsCount(self):
        return self._getNumber(4)

    def setAvailableRewardsCount(self, value):
        self._setNumber(4, value)
        return

    def getReceivedRewardsCount(self):
        return self._getNumber(5)

    def setReceivedRewardsCount(self, value):
        self._setNumber(5, value)
        return

    def getIsOpenAnimationTriggered(self):
        return self._getBool(6)

    def setIsOpenAnimationTriggered(self, value):
        self._setBool(6, value)
        return

    def getPointsForAwards(self):
        return self._getArray(7)

    def setPointsForAwards(self, value):
        self._setArray(7, value)
        return

    @staticmethod
    def getPointsForAwardsType():
        return int

    def _initialize(self):
        super(HoWidgetResourceBoxModel, self)._initialize()
        self._addNumberProperty(b'maxProgressValue', 0)
        self._addNumberProperty(b'savedProgressValue', 0)
        self._addNumberProperty(b'currentProgressValue', 0)
        self._addArrayProperty(b'rewards', Array())
        self._addNumberProperty(b'availableRewardsCount', 0)
        self._addNumberProperty(b'receivedRewardsCount', 0)
        self._addBoolProperty(b'isOpenAnimationTriggered', False)
        self._addArrayProperty(b'pointsForAwards', Array())
        self.onGetReward = self._addCommand(b'onGetReward')
        self.onOpenAnimationTrigger = self._addCommand(b'onOpenAnimationTrigger')
        self.onStylePreview = self._addCommand(b'onStylePreview')
        return
