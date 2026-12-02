from __future__ import absolute_import
import typing
from skeletons.gui.game_control import IGameController
if typing.TYPE_CHECKING:
    from Event import Event
    from grinch_progression_common.grinch_progression_constants import ProgressionStates
    from typing import Dict, List

class IGrinchProgressionController(IGameController):
    onDataUpdated = None

    def getUserProgression(self):
        raise NotImplementedError
        return

    def getGrinchVehicles(self):
        raise NotImplementedError
        return

    def getProgressionState(self):
        raise NotImplementedError
        return

    @property
    def isEnabled(self):
        raise NotImplementedError
        return

    @property
    def token(self):
        raise NotImplementedError
        return

    @property
    def enoughForClaimReward(self):
        raise NotImplementedError
        return

    def getConfig(self):
        raise NotImplementedError
        return

    def getPoints(self):
        raise NotImplementedError
        return

    def getTimeTillSeasonStart(self):
        raise NotImplementedError
        return

    def getCurrentChapter(self):
        raise NotImplementedError
        return

    def getNextChapter(self):
        raise NotImplementedError
        return

    def getStartEventDate(self):
        raise NotImplementedError
        return

    def getEndEventDate(self):
        raise NotImplementedError
        return

    def getCurrentSeasonChapters(self):
        raise NotImplementedError
        return

    def getChapterDates(self, chapterId):
        raise NotImplementedError
        return

    def getMaxChapterStep(self):
        raise NotImplementedError
        return

    def getPointsSeenCount(self):
        raise NotImplementedError
        return

    def setPointsSeenCount(self, value):
        raise NotImplementedError
        return

    def getClaimableRewardsSeenCount(self):
        raise NotImplementedError
        return

    def setClaimableRewardsSeenCount(self, value):
        raise NotImplementedError
        return

    def getPreviousPointsCount(self):
        raise NotImplementedError
        return

    def setPreviousPointsCount(self, value):
        raise NotImplementedError
        return

    def getIsFirstEntry(self):
        raise NotImplementedError
        return

    def setIsFirstEntry(self, value):
        raise NotImplementedError
        return

    def isStepClaimed(self, chapterId, stepId):
        raise NotImplementedError
        return

    def getFinalStepPrice(self):
        raise NotImplementedError
        return
