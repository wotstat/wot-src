from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_action_model import HoChallengeActionModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_story_model import HoChallengeStoryModel

class HoChallengeOfficeModel(ViewModel):
    __slots__ = (b'onStartAction', b'onShowStory')

    def __init__(self, properties=2, commands=2):
        super(HoChallengeOfficeModel, self).__init__(properties=properties, commands=commands)
        return

    def getActions(self):
        return self._getArray(0)

    def setActions(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getActionsType():
        return HoChallengeActionModel

    def getStories(self):
        return self._getArray(1)

    def setStories(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getStoriesType():
        return HoChallengeStoryModel

    def _initialize(self):
        super(HoChallengeOfficeModel, self)._initialize()
        self._addArrayProperty(b'actions', Array())
        self._addArrayProperty(b'stories', Array())
        self.onStartAction = self._addCommand(b'onStartAction')
        self.onShowStory = self._addCommand(b'onShowStory')
        return
