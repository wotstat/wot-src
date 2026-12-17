from __future__ import absolute_import
import typing
from collections import defaultdict
import CGF, Math
from cgf_script.registration import ComponentProperty, registerComponent
from math_common import round_py2_style_int
from hot_n_cold_constants import COLD_LEVEL
EXPIRY_TO_COLD = b'cold'
EXPIRY_IN_HEAT_LOCK = b'heatLock'

@registerComponent
class HotNColdVehicleStateComponent(object):
    category = b'Hot & Cold'
    editorTitle = b'Hot & Cold Vehicle State'
    domain = CGF.Domain.ServerEditor

    def __init__(self):
        self.pendingDamageCount = 0
        self.stateDuration = 0.0
        self.lifestealPercentage = 0
        self.lifestealShotPercentages = {}
        self.isHeatLocked = False
        self.expiryKinds = set()
        return

    def expiryKind(self):
        if self.isHeatLocked:
            return EXPIRY_IN_HEAT_LOCK
        return EXPIRY_TO_COLD

    def canExpire(self):
        return self.expiryKind() in self.expiryKinds


@registerComponent
class HotNColdLifestealComponent(object):
    category = b'Hot & Cold'
    editorTitle = b'Hot & Cold Lifesteal'
    domain = CGF.Domain.ServerEditor
    basePercent = ComponentProperty(CGF.PropertyType.Float, editorName=b'Base lifesteal (%)', value=0.0)


@registerComponent
class HotNColdStateLevelComponent(object):
    category = b'Hot & Cold'
    editorTitle = b'Hot & Cold State Level'
    domain = CGF.Domain.ServerEditor
    level = ComponentProperty(CGF.PropertyType.Int, editorName=b'Hot Level (0 = Cold)', value=0)


@registerComponent
class HotNColdStateStatsComponent(object):
    category = b'Hot & Cold'
    editorTitle = b'Hot & Cold State Stats'
    domain = CGF.Domain.ServerEditor

    def __init__(self):
        self.hotEntries = 0
        self.escalations = 0
        self.secondsByLevel = defaultdict(float)
        self.hotShots = 0
        self.hotDirectHits = 0
        self.hotKills = 0
        self.hotSpotted = 0
        self.isFinished = False
        self._level = None
        self._enteredAt = 0.0
        self._hotShotIDs = set()
        return

    @property
    def isHot(self):
        return not self.isFinished and bool(self._level)

    def onShot(self, shotID, countShots):
        if self.isHot:
            self.hotShots += countShots
            self._hotShotIDs.add(shotID)
        return

    def onDirectHits(self, countHits):
        if self.isHot:
            self.hotDirectHits += countHits
        return

    def onKill(self, shotID):
        isHotKill = shotID in self._hotShotIDs if shotID else self.isHot
        if isHotKill:
            self.hotKills += 1
        return

    def onEnemySpotted(self):
        if self.isHot:
            self.hotSpotted += 1
        return

    def onStateEntered(self, level, now, battleStartTime):
        if self.isFinished:
            return
        else:
            previous = self._level
            if previous is not None:
                self._creditCurrentState(now, battleStartTime)
                if previous == 0 and level > 0:
                    self.hotEntries += 1
                elif 0 < previous < level:
                    self.escalations += 1
            self._level = level
            self._enteredAt = now
            return

    def finish(self, now, battleStartTime):
        if self.isFinished:
            return
        else:
            if self._level is not None:
                self._creditCurrentState(now, battleStartTime)
            self.isFinished = True
            return

    def logRecord(self, hotLevelsCount):
        return {b'hot_entries': (self.hotEntries), 
           b'escalations': (self.escalations), 
           b'time_per_level_sec': {str(level): round_py2_style_int(self.secondsByLevel.get(level, 0.0)) for level in range(COLD_LEVEL + 1, hotLevelsCount + 1)}, 
           b'hot_direct_hits': (self.hotDirectHits), 
           b'hot_kills_made': (self.hotKills), 
           b'hot_shots': (self.hotShots), 
           b'hot_spotted': (self.hotSpotted)}

    def _creditCurrentState(self, now, battleStartTime):
        if battleStartTime is None:
            return
        else:
            seconds = now - max(self._enteredAt, battleStartTime)
            if seconds > 0:
                self.secondsByLevel[self._level] += seconds
            return


@registerComponent
class CustomEmissionComponent(object):
    category = b'Customization'
    editorTitle = b'Custom Emission'
    domain = CGF.Domain.ClientEditor
    transitionTime = ComponentProperty(CGF.PropertyType.Float, editorName=b'Transition Time (s)', value=3.0)
    emissionDeferredPower = ComponentProperty(CGF.PropertyType.Float, editorName=b'Emission Deferred Power', value=0.0, annotations={b'minMax': (Math.Vector2(0.0, 10.0))})
    emissionForwardPower = ComponentProperty(CGF.PropertyType.Float, editorName=b'Emission Forward Power', value=0.0, annotations={b'minMax': (Math.Vector2(0.0, 10.0))})
    detailMaskInfluence = ComponentProperty(CGF.PropertyType.Float, editorName=b'Detail Mask Influence', value=1.0, annotations={b'minMax': (Math.Vector2(0.0, 1.0))})
    applyAOMask = ComponentProperty(CGF.PropertyType.Bool, editorName=b'Mask Emission Map with AO', value=False)
    useAOAsEmissionMap = ComponentProperty(CGF.PropertyType.Bool, editorName=b'Use AO as Emission Map', value=False)
    aoMaskInfluence = ComponentProperty(CGF.PropertyType.Float, editorName=b'AO Mask Influence', value=1.0, annotations={b'minMax': (Math.Vector2(0.0, 1.0))})
    aoMaskLevelsMin = ComponentProperty(CGF.PropertyType.Float, editorName=b'AO Mask Levels Min', value=0.0, annotations={b'minMax': (Math.Vector2(0.0, 1.0))})
    aoMaskLevelsMax = ComponentProperty(CGF.PropertyType.Float, editorName=b'AO Mask Levels Max', value=1.0, annotations={b'minMax': (Math.Vector2(0.0, 1.0))})
    separateChannels = ComponentProperty(CGF.PropertyType.Bool, editorName=b'Separate Channels', value=False)
    channelsIntensity = ComponentProperty(CGF.PropertyType.Vector3, editorName=b'Channels Intensity', value=(1.0, 1.0, 1.0))
    emissionTint = ComponentProperty(CGF.PropertyType.Vector3, editorName=b'Tint', value=(1.0, 1.0, 1.0), annotations={b'colorPicker': {b'255Range': False, b'useAlpha': False}})
