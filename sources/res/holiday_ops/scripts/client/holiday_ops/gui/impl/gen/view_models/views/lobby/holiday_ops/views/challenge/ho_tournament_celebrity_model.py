from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_card_model import HoChallengeCardModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_progress_model import HoChallengeProgressModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_upcoming_card_model import HoChallengeUpcomingCardModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_mastery_progression_model import HoMasteryProgressionModel

class HoTournamentCelebrityModel(ViewModel):
    __slots__ = (b'onStylePreviewShow', b'onUpdateTimeTill', b'onVisited', b'onOpenMasteryRewardInfo', b'onBlurScene')

    def __init__(self, properties=8, commands=5):
        super(HoTournamentCelebrityModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def masteryProgression(self):
        return self._getViewModel(0)

    @staticmethod
    def getMasteryProgressionType():
        return HoMasteryProgressionModel

    def getCompletedQuestsQuantity(self):
        return self._getNumber(1)

    def setCompletedQuestsQuantity(self, value):
        self._setNumber(1, value)
        return

    def getPreviousCompletedQuestsQuantity(self):
        return self._getNumber(2)

    def setPreviousCompletedQuestsQuantity(self, value):
        self._setNumber(2, value)
        return

    def getQuestsQuantity(self):
        return self._getNumber(3)

    def setQuestsQuantity(self, value):
        self._setNumber(3, value)
        return

    def getTimeTill(self):
        return self._getNumber(4)

    def setTimeTill(self, value):
        self._setNumber(4, value)
        return

    def getChallengeCards(self):
        return self._getArray(5)

    def setChallengeCards(self, value):
        self._setArray(5, value)
        return

    @staticmethod
    def getChallengeCardsType():
        return HoChallengeCardModel

    def getUpcomingCards(self):
        return self._getArray(6)

    def setUpcomingCards(self, value):
        self._setArray(6, value)
        return

    @staticmethod
    def getUpcomingCardsType():
        return HoChallengeUpcomingCardModel

    def getProgressRewards(self):
        return self._getArray(7)

    def setProgressRewards(self, value):
        self._setArray(7, value)
        return

    @staticmethod
    def getProgressRewardsType():
        return HoChallengeProgressModel

    def _initialize(self):
        super(HoTournamentCelebrityModel, self)._initialize()
        self._addViewModelProperty(b'masteryProgression', HoMasteryProgressionModel())
        self._addNumberProperty(b'completedQuestsQuantity', 0)
        self._addNumberProperty(b'previousCompletedQuestsQuantity', 0)
        self._addNumberProperty(b'questsQuantity', 0)
        self._addNumberProperty(b'timeTill', 0)
        self._addArrayProperty(b'challengeCards', Array())
        self._addArrayProperty(b'upcomingCards', Array())
        self._addArrayProperty(b'progressRewards', Array())
        self.onStylePreviewShow = self._addCommand(b'onStylePreviewShow')
        self.onUpdateTimeTill = self._addCommand(b'onUpdateTimeTill')
        self.onVisited = self._addCommand(b'onVisited')
        self.onOpenMasteryRewardInfo = self._addCommand(b'onOpenMasteryRewardInfo')
        self.onBlurScene = self._addCommand(b'onBlurScene')
        return
