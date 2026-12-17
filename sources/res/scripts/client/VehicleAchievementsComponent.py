from __future__ import absolute_import
import logging, typing, Event
from battle_achievements_common import getBattleMedalPriority
from script_component.DynamicScriptComponent import DynamicScriptComponent
if typing.TYPE_CHECKING:
    from typing import Any, Dict, List, Tuple
_logger = logging.getLogger(__name__)

class VehicleAchievementsComponent(DynamicScriptComponent):

    def __init__(self, *args, **kwargs):
        super(VehicleAchievementsComponent, self).__init__(*args, **kwargs)
        self.__eventsManager = Event.EventManager()
        self.onMedalsSet = Event.Event(self.__eventsManager)
        self.onMedalReceived = Event.Event(self.__eventsManager)
        return

    @property
    def receivedMedals(self):
        return [self.__makeMedal(medal) for medal in self.shownMedals]

    def onDestroy(self):
        self.__eventsManager.clear()
        super(VehicleAchievementsComponent, self).onDestroy()
        return

    def set_shownMedals(self, oldValue):
        if self.__isOwnVehicleReady():
            self.onMedalsSet(self.receivedMedals)
        return

    def setSlice_shownMedals(self, changePath, oldValue):
        if not self.__isOwnVehicleReady():
            return
        startIndex, endIndex = changePath[-1]
        for medal in self.shownMedals[startIndex:endIndex]:
            _logger.debug(b'[BATTLE_ACHIEVEMENTS] Medal received: %s', medal[b'achievementId'])
            self.onMedalReceived(*self.__makeMedal(medal))

        return

    def _onAvatarReady(self):
        self.set_shownMedals(None)
        return

    def __isOwnVehicleReady(self):
        return self._isAvatarReady and self.entity.isPlayerVehicle

    @staticmethod
    def __makeMedal(medal):
        achievementId = medal[b'achievementId']
        return (achievementId, medal[b'medalClass'], getBattleMedalPriority(achievementId))
