from __future__ import absolute_import
import logging, BigWorld, CGF, Event, typing
from constants import ARENA_PERIOD
from grinch_common.shared_helpers import splitVehiclePresentPoints
from script_component.DynamicScriptComponent import DynamicScriptComponent
if typing.TYPE_CHECKING:
    from typing import Any, Dict, List, Tuple
    from Vehicle import Vehicle
_logger = logging.getLogger(__name__)

def _diff(old, new):
    diff = {}
    for nkey, nval in new.items():
        oval = old.get(nkey)
        if nval != oval:
            diff[nkey] = nval

    return diff


def _cancelPairs(log_):
    held = []
    for amount in log_:
        if amount > 0:
            held.append(amount)
        elif -amount in held:
            del held[len(held) - 1 - held[::-1].index(-amount)]

    return held


def _unpackIdValue(entries):
    return {entry[b'id']: entry[b'value'] for entry in entries}


class GrinchScoreComponent(DynamicScriptComponent):

    def __init__(self):
        super(GrinchScoreComponent, self).__init__()
        self.onTeamScoreUpdated = Event.Event()
        self.onVehiclePointsUpdated = Event.Event()
        self.onVehiclesTotalScoreUpdated = Event.Event()
        self.__teamScore = {}
        self.__vehiclePoints = {}
        self.__vehicleTotalScore = {}
        self.__vehicleLimits = {}
        self.__teamPresentsPivot = {}
        self.onTeamPresentsPointsUpdated = Event.Event()
        return

    def _onAvatarReady(self):
        arena = BigWorld.player().arena
        self.set_teamScore(None)
        self.set_vehiclePoints(None)
        self.set_vehicleTotalScore(None)
        self.set_vehicleLimits(None)
        if arena.period >= ARENA_PERIOD.BATTLE:
            self.onTeamPresentsPointsUpdated({}, {}, self.getStandingPresents())
            self.__resetPresentLogPivot()
        return

    def onDestroy(self):
        super(GrinchScoreComponent, self).onDestroy()
        self.onTeamScoreUpdated.clear()
        self.onTeamPresentsPointsUpdated.clear()
        self.onVehiclePointsUpdated.clear()
        self.onVehiclesTotalScoreUpdated.clear()
        return

    def getTeamScore(self):
        return self.__teamScore

    def getVehiclePoints(self, vehicleID):
        return splitVehiclePresentPoints(self.getVehiclePresents(vehicleID))

    def getVehiclePresents(self, vehicleID):
        return self.__vehiclePoints.get(vehicleID, [])

    def getVehicleLimit(self, vehicle):
        subset = set(self.__vehicleLimits) & vehicle.typeDescriptor.type.tags
        if subset:
            return self.__vehicleLimits.get(list(subset).pop(), 0)
        return 0

    def getVehicleTotalScore(self, vehicleID):
        return self.__vehicleTotalScore.get(vehicleID, 0)

    def set_teamScore(self, _):
        self.__teamScore = {entry[b'team']: (entry[b'score'], entry[b'limit']) for entry in self.teamScore}
        self.onTeamScoreUpdated(self.__teamScore)
        return

    def set_vehicleLimits(self, _):
        self.__vehicleLimits = {b'lightTank': (self.vehicleLimits[b'lightTank']), 
           b'mediumTank': (self.vehicleLimits[b'mediumTank']), 
           b'heavyTank': (self.vehicleLimits[b'heavyTank'])}
        return

    def set_vehiclePoints(self, _):
        prev = self.__vehiclePoints
        self.__vehiclePoints = {vehicleID: [bool(isBig) for isBig in presents] for vehicleID, presents in _unpackIdValue(self.vehiclePoints).items()}
        diff = _diff(prev, self.__vehiclePoints)
        if not diff:
            return
        self.__refreshCarriedPresents(diff)
        self.__reportPresentsToSounds(prev, diff)
        self.onVehiclePointsUpdated(diff)
        return

    def __refreshCarriedPresents(self, diff):
        from grinch.cgf.presents import PresentStackComponent, PresentCarrySystem
        presentCarrySystem = CGF.getSystem(self.spaceID, PresentCarrySystem)
        if not presentCarrySystem:
            return
        else:
            for vehID, presents in diff.items():
                vehicle = BigWorld.entities.get(vehID)
                if vehicle is None:
                    continue
                for comp in CGF.findInHierarchyWithComponent(vehicle.appearance.gameObject, PresentStackComponent):
                    presentCarrySystem.setCounter(comp.object, presents)

            return

    def __reportPresentsToSounds(self, prev, diff):
        from grinch.cgf.grinch_sounds_manager import GiftPickupAndDeliverSoundSystem
        soundSystem = CGF.getSystem(self.spaceID, GiftPickupAndDeliverSoundSystem)
        if not soundSystem:
            return
        for vehID, presents in diff.items():
            soundSystem.onVehiclePresentsChanged(vehID, prev.get(vehID, []), presents)

        return

    def set_vehicleTotalScore(self, _):
        prev = self.__vehicleTotalScore
        self.__vehicleTotalScore = _unpackIdValue(self.vehicleTotalScore)
        diff = _diff(prev, self.__vehicleTotalScore)
        if diff:
            self.onVehiclesTotalScoreUpdated(diff)
        return

    def set_teamPresentLog(self, _):
        added, lost = {}, {}
        for entry in self.teamPresentLog:
            team, log = entry[b'team'], entry[b'value']
            pivot = self.__teamPresentsPivot.get(team, 0)
            if pivot >= len(log):
                continue
            teamAdded = [amount for amount in log[pivot:] if amount > 0]
            if teamAdded:
                added[team] = teamAdded
            teamLost = [abs(amount) for amount in log[pivot:] if amount < 0]
            if teamLost:
                lost[team] = teamLost
            self.__teamPresentsPivot[team] = len(log)

        if added or lost:
            self.onTeamPresentsPointsUpdated(added, lost, self.getStandingPresents())
        return

    def getStandingPresents(self):
        standing = {}
        for entry in self.teamPresentLog:
            presents = [amount for amount in _cancelPairs(entry[b'value']) if amount > 0]
            if presents:
                standing[entry[b'team']] = presents

        return standing

    def __resetPresentLogPivot(self):
        self.__teamPresentsPivot = {entry[b'team']: len(entry[b'value']) for entry in self.teamPresentLog}
        return
