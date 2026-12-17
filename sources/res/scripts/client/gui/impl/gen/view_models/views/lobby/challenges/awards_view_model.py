from frameworks.wulf import Array, ViewModel
from gui.impl.gen.view_models.views.lobby.challenges.bonus_model import BonusModel

class AwardsViewModel(ViewModel):
    __slots__ = (b'onClose', b'onHangar', b'onChallenges')

    def __init__(self, properties=6, commands=3):
        super(AwardsViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getChallengeID(self):
        return self._getNumber(0)

    def setChallengeID(self, value):
        self._setNumber(0, value)
        return

    def getChallengeName(self):
        return self._getString(1)

    def setChallengeName(self, value):
        self._setString(1, value)
        return

    def getIsCompleted(self):
        return self._getBool(2)

    def setIsCompleted(self, value):
        self._setBool(2, value)
        return

    def getIsAvailable(self):
        return self._getBool(3)

    def setIsAvailable(self, value):
        self._setBool(3, value)
        return

    def getRewards(self):
        return self._getArray(4)

    def setRewards(self, value):
        self._setArray(4, value)
        return

    @staticmethod
    def getRewardsType():
        return BonusModel

    def getMainReward(self):
        return self._getArray(5)

    def setMainReward(self, value):
        self._setArray(5, value)
        return

    @staticmethod
    def getMainRewardType():
        return BonusModel

    def _initialize(self):
        super(AwardsViewModel, self)._initialize()
        self._addNumberProperty(b'challengeID', 0)
        self._addStringProperty(b'challengeName', b'')
        self._addBoolProperty(b'isCompleted', False)
        self._addBoolProperty(b'isAvailable', False)
        self._addArrayProperty(b'rewards', Array())
        self._addArrayProperty(b'mainReward', Array())
        self.onClose = self._addCommand(b'onClose')
        self.onHangar = self._addCommand(b'onHangar')
        self.onChallenges = self._addCommand(b'onChallenges')
        return
