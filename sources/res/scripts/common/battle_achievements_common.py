from __future__ import absolute_import
from future.utils import viewitems
import nations
from dossiers2.custom.records import RECORD_DB_IDS
DISABLE_ACHIEVEMENTS_VEHICLE_TAG = b'disableIBA'
EXCLUDED_VEHICLE_TAGS = (b'observer', DISABLE_ACHIEVEMENTS_VEHICLE_TAG)
COMPONENTS_DATA_KEY = b'battleAchievements'
REGULAR_MEDAL_CLASS = 0

class SnapshotSection(object):
    STATS = b'stats'
    MEDAL_CLASSES = b'medalClasses'
    KILL_COUNTERS = b'killCounters'
    TANK_EXPERT = b'tankExpert'
    SERIES = b'series'


class BattleMedalPriority(object):
    HIGH = 1
    LOW = 2


STAGE_MEDAL_STATS = {b'medalCarius': b'frags', 
   b'medalEkins': b'frags8p', 
   b'medalKnispel': b'damage', 
   b'medalPoppel': b'spotted', 
   b'medalLavrinenko': b'droppedCapturePoints'}
KILL_COUNTER_MEDALS = {b'beasthunter': b'fragsBeast', 
   b'sinai': b'fragsSinai', 
   b'pattonValley': b'fragsPatton', 
   b'mousebane': b'mousebane'}
SERIES_MEDALS = {b'handOfDeath': b'killing', 
   b'titleSniper': b'sniper', 
   b'armorPiercer': b'piercing'}
TANK_EXPERT_MEDAL = b'tankExpert'

def getNationTankExpertMedal(nationID):
    return (b'{}{}').format(TANK_EXPERT_MEDAL, nationID)


def _getRecordBlock(name):
    if name in SERIES_MEDALS:
        return b'singleAchievements'
    return b'achievements'


NATION_TANK_EXPERT_MEDALS = tuple(getNationTankExpertMedal(nationID) for nationID in range(len(nations.NAMES)) if (
 b'achievements', getNationTankExpertMedal(nationID)) in RECORD_DB_IDS)
_MEDAL_PRIORITIES = {b'heroesOfRassenay': (BattleMedalPriority.HIGH), 
   b'medalNikolas': (BattleMedalPriority.HIGH), 
   b'medalBurda': (BattleMedalPriority.HIGH), 
   b'medalFadin': (BattleMedalPriority.HIGH), 
   b'medalLafayettePool': (BattleMedalPriority.HIGH), 
   b'medalDeLanglade': (BattleMedalPriority.HIGH), 
   b'medalOskin': (BattleMedalPriority.HIGH), 
   b'medalHalonen': (BattleMedalPriority.HIGH), 
   b'huntsman': (BattleMedalPriority.HIGH), 
   b'medalOrlik': (BattleMedalPriority.HIGH), 
   b'medalRadleyWalters': (BattleMedalPriority.HIGH), 
   b'medalLehvaslaiho': (BattleMedalPriority.HIGH), 
   b'medalPascucci': (BattleMedalPriority.HIGH), 
   b'medalCarius': (BattleMedalPriority.HIGH), 
   b'medalEkins': (BattleMedalPriority.HIGH), 
   b'medalKnispel': (BattleMedalPriority.HIGH), 
   b'medalPoppel': (BattleMedalPriority.HIGH), 
   b'medalLavrinenko': (BattleMedalPriority.HIGH), 
   b'defender': (BattleMedalPriority.HIGH), 
   b'medalCrucialContribution': (BattleMedalPriority.HIGH), 
   b'medalMonolith': (BattleMedalPriority.LOW), 
   b'luckyDevil': (BattleMedalPriority.LOW), 
   b'even': (BattleMedalPriority.LOW), 
   b'demolition': (BattleMedalPriority.LOW), 
   b'arsonist': (BattleMedalPriority.LOW), 
   b'ironMan': (BattleMedalPriority.LOW), 
   b'bonecrusher': (BattleMedalPriority.LOW), 
   TANK_EXPERT_MEDAL: (BattleMedalPriority.LOW), 
   b'medalCoolBlood': (BattleMedalPriority.LOW), 
   b'medalAntiSpgFire': (BattleMedalPriority.LOW), 
   b'pattonValley': (BattleMedalPriority.LOW), 
   b'bombardier': (BattleMedalPriority.LOW), 
   b'mousebane': (BattleMedalPriority.LOW), 
   b'beasthunter': (BattleMedalPriority.LOW), 
   b'sinai': (BattleMedalPriority.LOW), 
   b'kamikaze': (BattleMedalPriority.LOW), 
   b'handOfDeath': (BattleMedalPriority.LOW), 
   b'armorPiercer': (BattleMedalPriority.LOW), 
   b'titleSniper': (BattleMedalPriority.LOW), 
   b'duelist': (BattleMedalPriority.LOW), 
   b'shootToKill': (BattleMedalPriority.LOW)}
_MEDAL_PRIORITIES.update({name: BattleMedalPriority.LOW for name in NATION_TANK_EXPERT_MEDALS})
BATTLE_MEDAL_IDS = {name: RECORD_DB_IDS[_getRecordBlock(name), name] for name in _MEDAL_PRIORITIES}
BATTLE_MEDAL_NAMES = {medalID: name for name, medalID in viewitems(BATTLE_MEDAL_IDS)}
_BATTLE_MEDAL_PRIORITIES = {BATTLE_MEDAL_IDS[name]: priority for name, priority in viewitems(_MEDAL_PRIORITIES)}

def getBattleMedalName(achievementID):
    return BATTLE_MEDAL_NAMES[achievementID]


def getBattleMedalPriority(achievementID):
    return _BATTLE_MEDAL_PRIORITIES.get(achievementID, BattleMedalPriority.LOW)
