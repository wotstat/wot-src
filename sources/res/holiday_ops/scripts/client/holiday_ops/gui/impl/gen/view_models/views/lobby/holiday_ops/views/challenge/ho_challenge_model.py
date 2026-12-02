from enum import Enum
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.base.ho_scene_rotatable_view import HoSceneRotatableView
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_completed_model import HoChallengeCompletedModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_office_model import HoChallengeOfficeModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_sack_owner_model import HoChallengeSackOwnerModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_quests_celebrity_model import HoQuestsCelebrityModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_tournament_celebrity_model import HoTournamentCelebrityModel

class ChallengeViewStates(Enum):
    TOURNAMENT = b'tournament'
    GUESTA = b'guestA'
    SACKOWNER = b'sackOwner'
    COMPLETED = b'completed'
    HEADQUARTERS = b'headquarters'
    ADVANCED = b'advanced'


class HoChallengeModel(HoSceneRotatableView):
    __slots__ = (b'onUpdateContentModel',)

    def __init__(self, properties=9, commands=3):
        super(HoChallengeModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def tournamentCelebrityModel(self):
        return self._getViewModel(1)

    @staticmethod
    def getTournamentCelebrityModelType():
        return HoTournamentCelebrityModel

    @property
    def questsCelebrityModel(self):
        return self._getViewModel(2)

    @staticmethod
    def getQuestsCelebrityModelType():
        return HoQuestsCelebrityModel

    @property
    def challengeOfficeModel(self):
        return self._getViewModel(3)

    @staticmethod
    def getChallengeOfficeModelType():
        return HoChallengeOfficeModel

    @property
    def completedModel(self):
        return self._getViewModel(4)

    @staticmethod
    def getCompletedModelType():
        return HoChallengeCompletedModel

    @property
    def sackOwnerModel(self):
        return self._getViewModel(5)

    @staticmethod
    def getSackOwnerModelType():
        return HoChallengeSackOwnerModel

    def getViewState(self):
        return ChallengeViewStates(self._getString(6))

    def setViewState(self, value):
        self._setString(6, value.value)
        return

    def getIsDiscountPopoverOpened(self):
        return self._getBool(7)

    def setIsDiscountPopoverOpened(self, value):
        self._setBool(7, value)
        return

    def getIsTabSwitching(self):
        return self._getBool(8)

    def setIsTabSwitching(self, value):
        self._setBool(8, value)
        return

    def _initialize(self):
        super(HoChallengeModel, self)._initialize()
        self._addViewModelProperty(b'tournamentCelebrityModel', HoTournamentCelebrityModel())
        self._addViewModelProperty(b'questsCelebrityModel', HoQuestsCelebrityModel())
        self._addViewModelProperty(b'challengeOfficeModel', HoChallengeOfficeModel())
        self._addViewModelProperty(b'completedModel', HoChallengeCompletedModel())
        self._addViewModelProperty(b'sackOwnerModel', HoChallengeSackOwnerModel())
        self._addStringProperty(b'viewState')
        self._addBoolProperty(b'isDiscountPopoverOpened', False)
        self._addBoolProperty(b'isTabSwitching', False)
        self.onUpdateContentModel = self._addCommand(b'onUpdateContentModel')
        return
