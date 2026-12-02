from __future__ import absolute_import
import logging, BigWorld, CGF, WWISE, typing
from helpers.CallbackDelayer import CallbackDelayer, CallbacksSetByID
from constants import IS_CHINA, ARENA_PERIOD
from helpers import dependency
from skeletons.gui.battle_session import IBattleSessionProvider
from . import sound_helpers
from .presents import PresentComponent
if typing.TYPE_CHECKING:
    from typing import List
_logger = logging.getLogger(__name__)

class LanguageSwitchSystem(CGF.System):
    _NAME = b'SWITCH_ext_grinch_vo_language'
    _VALUE_NON_RU = b'SWITCH_ext_grinch_vo_language_EN'
    _VALUE_CN = b'SWITCH_ext_grinch_vo_langauge_CN'
    Reactions = CGF.Reactions()

    def onMappingLoaded(self):
        WWISE.WW_setSwitch(self._NAME, self._getValue())
        return

    @classmethod
    def getSwitchGroupName(cls):
        return cls._NAME

    @classmethod
    def getLanguageSwitch(cls):
        return {(cls._NAME): (cls._getValue())}

    @classmethod
    def _getValue(cls):
        if IS_CHINA:
            return cls._VALUE_CN
        return cls._VALUE_NON_RU


class MusicGiftSpawnEvent(object):
    FIRST = b'1st'
    SECOND = b'2nd'
    LAST = b'last'


class GrinchMusicSystem(CGF.System):
    __sessionProvider = dependency.descriptor(IBattleSessionProvider)
    Reactions = CGF.Reactions()
    _MUSIC_BATTLE_START = b'ev_gift_hunt_music_explore'
    _MUSIC_BATTLE_END = b'ev_gift_hunt_music_end_battle'
    _MUSIC_RECONNECTED = b'ev_gift_hunt_music_reconnect'
    _COUNT_DOWN_DURATION = 10.0
    _GIFT_SPAWN_EVENT_TIMES = {(MusicGiftSpawnEvent.FIRST): 180.0, 
       (MusicGiftSpawnEvent.SECOND): 300.0, 
       (MusicGiftSpawnEvent.LAST): 480.0}

    def __init__(self):
        super(GrinchMusicSystem, self).__init__()
        self.__delayer = CallbacksSetByID()
        self.__uniqueCBIDs = []
        self.__callbackIDCounter = 0
        return

    def onMappingLoaded(self):
        self.__resetCallbacks()
        arena = getattr(BigWorld.player(), b'arena', None)
        if arena is not None:
            arena.onPeriodChange += self.__onArenaPeriodChange
        arenaPeriod = self.__sessionProvider.shared.arenaPeriod.getPeriod()
        if arenaPeriod == ARENA_PERIOD.BATTLE:
            sound_helpers.play2d(self._MUSIC_RECONNECTED)
        return

    def onMappingUnloaded(self):
        self.__removeCallbacks()
        arena = getattr(BigWorld.player(), b'arena', None)
        if arena is not None:
            arena.onPeriodChange -= self.__onArenaPeriodChange
        return

    def __onArenaPeriodChange(self, *args):
        period, _, _, _ = args
        if period == ARENA_PERIOD.BATTLE:
            sound_helpers.play2d(self._MUSIC_BATTLE_START)
        if period == ARENA_PERIOD.AFTERBATTLE:
            self.__removeCallbacks()
            sound_helpers.play2d(self._MUSIC_BATTLE_END)
        return

    def __getUniqueCallbackID(self):
        self.__callbackIDCounter += 1
        self.__uniqueCBIDs.append(self.__callbackIDCounter)
        return self.__callbackIDCounter

    def __removeCallbacks(self):
        for cbID in self.__uniqueCBIDs:
            self.__delayer.stopCallback(cbID)

        self.__uniqueCBIDs = []
        return

    def __resetCallbacks(self):
        self.__uniqueCBIDs = []
        self.__callbackIDCounter = 0
        return

    def __triggerMusicEvent(self, musicEventName, soundEventName=None):
        sound_helpers.play2d(musicEventName)
        if soundEventName:
            sound_helpers.play2d(soundEventName)
        return


class GiftPickupAndDeliverSoundSystem(CGF.System):
    __sessionProvider = dependency.descriptor(IBattleSessionProvider)
    _GRINCH_GIFT_PICKUP = b'ev_grinch_gameplay_gift_pickup'
    _GRINCH_GIFT_PICKUP_FULL = b'ev_grinch_gameplay_gift_pickup_last'
    _GRINCH_GIFT_DELIVERED = b'ev_grinch_gameplay_gift_delivered'
    _GRINCH_GIFT_LOST = b'ev_grinch_gameplay_gift_lost'
    Deactivated = CGF.DeactivateReaction(CGF.GameObject, CGF.ReactHas(PresentComponent))
    Activated = CGF.ActivateReaction(CGF.GameObject, CGF.ReactHas(PresentComponent))
    Reactions = CGF.Reactions(Deactivated, Activated)

    def __init__(self):
        super(GiftPickupAndDeliverSoundSystem, self).__init__()
        self.__giftCounter = 0
        return

    def onMappingLoaded(self):
        arena = getattr(BigWorld.player(), b'arena', None)
        if arena is not None:
            arena.onVehicleKilled += self.__onVehicleKilled
        return

    def onMappingUnloaded(self):
        arena = getattr(BigWorld.player(), b'arena', None)
        if arena is not None:
            arena.onVehicleKilled -= self.__onVehicleKilled
        return

    def update(self):
        for go in self.reaction(self.Deactivated):
            vehicle = sound_helpers.getVehicle(go, self.spaceID)
            if vehicle and sound_helpers.isPlayerVehicle(vehicle) and self.__giftCounter > 0:
                self.__giftCounter = 0
                sound_helpers.play2d(self._GRINCH_GIFT_DELIVERED)

        for go in self.reaction(self.Activated):
            vehicle = sound_helpers.getVehicle(go, self.spaceID)
            if vehicle and sound_helpers.isPlayerVehicle(vehicle):
                if self.__giftCounter < 3:
                    sound_helpers.play2d(self._GRINCH_GIFT_PICKUP)
                else:
                    sound_helpers.play2d(self._GRINCH_GIFT_PICKUP_FULL)
                self.__giftCounter += 1

        return

    def onVehiclePresentsChanged(self, vehicleID, oldPresents, newPresents):
        playerVehicle = sound_helpers.getPlayerVehicle()
        if playerVehicle is None or playerVehicle.id != vehicleID:
            return
        if len(newPresents) == len(oldPresents) and newPresents.count(True) > oldPresents.count(True):
            sound_helpers.play2d(self._GRINCH_GIFT_PICKUP_FULL)
        return

    def __onVehicleKilled(self, *args):
        victimID, _, _, _, _ = args
        if victimID == BigWorld.player().playerVehicleID:
            self.__giftCounter = 0
        vehicle = BigWorld.entities.get(victimID, None)
        if vehicle:
            sound_helpers.playSoundPos(self._GRINCH_GIFT_LOST, vehicle.position)
        return


class GameplayEnterSoundSystem(CGF.System, CallbackDelayer):
    __sessionProvider = dependency.descriptor(IBattleSessionProvider)
    _GRINCH_VO_PREBATTLE = b'grinch_vo_prebattle'
    _PREBATTLE_VO_START_TIME = 9.0
    _GRINCH_GAMEPLAY_EXIT = b'ev_gift_hunt_wind_utility_reset'
    Reactions = CGF.Reactions()

    def __init__(self):
        super(GameplayEnterSoundSystem, self).__init__()
        CallbackDelayer.__init__(self)
        return

    def onMappingLoaded(self):
        arena = getattr(BigWorld.player(), b'arena', None)
        if arena is not None:
            arena.onPeriodChange += self.__onArenaPeriodChange
        return

    def onMappingUnloaded(self):
        self.__playExitSound()
        self.clearCallbacks()
        arena = getattr(BigWorld.player(), b'arena', None)
        if arena is not None:
            arena.onPeriodChange -= self.__onArenaPeriodChange
        return

    def __onArenaPeriodChange(self, *args):
        period, periodEndTime, _, _ = args
        if period == ARENA_PERIOD.PREBATTLE:
            timeToPeriodEnd = max(periodEndTime - BigWorld.serverTime(), 0.0)
            if timeToPeriodEnd > self._PREBATTLE_VO_START_TIME:
                notificationDelay = max(timeToPeriodEnd - self._PREBATTLE_VO_START_TIME, 0.0)
                self.delayCallback(notificationDelay, self.__playPrebattleVo)
        return

    def __playPrebattleVo(self):
        soundNotifications = getattr(BigWorld.player(), b'soundNotifications', None)
        if soundNotifications is not None:
            soundNotifications.play(self._GRINCH_VO_PREBATTLE)
        return

    def __playExitSound(self):
        sound_helpers.play2d(self._GRINCH_GAMEPLAY_EXIT)
        return
