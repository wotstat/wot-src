from __future__ import absolute_import
import struct
from builtins import zip
from future.utils import viewitems
from past.builtins import xrange
from math_common import round_py2_style_int
from constants import PREMIUM_TYPE, PREM_BONUS_TYPES
VEH_INTERACTION_DETAILS = (
 (b'spotted', b'B', 1, 0),
 (b'deathReason', b'b', 10, -1),
 (b'directHits', b'H', 65535, 0),
 (b'directEnemyHits', b'H', 65535, 0),
 (b'explosionHits', b'H', 65535, 0),
 (b'piercings', b'H', 65535, 0),
 (b'piercingEnemyHits', b'H', 65535, 0),
 (b'damageDealt', b'I', 4294967295L, 0),
 (b'damageAssistedTrack', b'H', 65535, 0),
 (b'damageAssistedRadio', b'H', 65535, 0),
 (b'damageAssistedStun', b'H', 65535, 0),
 (b'damageAssistedSmoke', b'H', 65535, 0),
 (b'damageAssistedInspire', b'H', 65535, 0),
 (b'crits', b'I', 4294967295L, 0),
 (b'fire', b'H', 65535, 0),
 (b'stunNum', b'H', 65535, 0),
 (b'stunDuration', b'f', 65535.0, 0.0),
 (b'damageBlockedByArmor', b'I', 4294967295L, 0),
 (b'damageReceived', b'H', 65535, 0),
 (b'rickochetsReceived', b'H', 65535, 0),
 (b'noDamageDirectHitsReceived', b'H', 65535, 0),
 (b'targetKills', b'B', 255, 0),
 (b'directHitsReceived', b'H', 65535, 0),
 (b'damageRamming', b'I', 4294967295L, 0))
VEH_INTERACTION_DETAILS_NAMES = [x[0] for x in VEH_INTERACTION_DETAILS]
VEH_INTERACTION_DETAILS_MAX_VALUES = dict((x[0], x[2]) for x in VEH_INTERACTION_DETAILS)
VEH_INTERACTION_DETAILS_INIT_VALUES = [x[3] for x in VEH_INTERACTION_DETAILS]
VEH_INTERACTION_DETAILS_LAYOUT = (b'').join([x[1] for x in VEH_INTERACTION_DETAILS])
VEH_INTERACTION_DETAILS_INDICES = dict((x[1][0], x[0]) for x in enumerate(VEH_INTERACTION_DETAILS))
VEH_INTERACTION_DETAILS_TYPES = dict((x[0], x[1]) for x in VEH_INTERACTION_DETAILS)
VEH_INTERACTIVE_STATS = (b'xp', b'damageDealt', b'capturePts', b'flagActions', b'winPoints', b'deathCount', b'resourceAbsorbed', b'stopRespawn', b'equipmentDamage', b'equipmentKills')
VEH_INTERACTIVE_STATS_INDICES = dict((x[1], x[0]) for x in enumerate(VEH_INTERACTIVE_STATS))
AVATAR_PRIVATE_STATS = (b'ragePoints',)
AVATAR_PRIVATE_STATS_INDICES = dict((x[1], x[0]) for x in enumerate(AVATAR_PRIVATE_STATS))
_PREM_TYPE_TO_FACTOR100_NAMES = {(PREM_BONUS_TYPES.CREDITS): {(PREMIUM_TYPE.BASIC): b'premiumCreditsFactor100', 
                                (PREMIUM_TYPE.PLUS): b'premiumPlusCreditsFactor100', 
                                (PREMIUM_TYPE.VIP): b'premiumVipCreditsFactor100'}, 
   (PREM_BONUS_TYPES.XP): {(PREMIUM_TYPE.BASIC): b'premiumXPFactor100', 
                           (PREMIUM_TYPE.PLUS): b'premiumPlusXPFactor100', 
                           (PREMIUM_TYPE.VIP): b'premiumVipXPFactor100'}, 
   (PREM_BONUS_TYPES.TMEN_XP): {(PREMIUM_TYPE.BASIC): b'premiumTmenXPFactor100', 
                                (PREMIUM_TYPE.PLUS): b'premiumPlusTmenXPFactor100', 
                                (PREMIUM_TYPE.VIP): b'premiumVipXPTmenFactor100'}, 
   (PREM_BONUS_TYPES.DYN_CURRENCIES): {(PREMIUM_TYPE.BASIC): b'premiumFactor100', 
                                       (PREMIUM_TYPE.PLUS): b'premiumPlusFactor100', 
                                       (PREMIUM_TYPE.VIP): b'premiumVipFactor100'}}
BONUS_CATEGORIES = (
 (
  b'credits/damage', b'damage_credits', round_py2_style_int),
 (
  b'credits/spotting', b'spotting_credits', round_py2_style_int),
 (
  b'credits/spgSpotting', b'spg_spotting_credits', round_py2_style_int),
 (
  b'credits/baseCapture', b'base_capture_credits', round_py2_style_int),
 (
  b'credits/assistPlus', b'assist_plus_credits', round_py2_style_int),
 (
  b'credits/assistPlusTrack', b'assist_plus_track_credits', round_py2_style_int),
 (
  b'credits/assistPlusRadio', b'assist_plus_radio_credits', round_py2_style_int),
 (
  b'credits/assistPlusStun', b'assist_plus_stun_credits', round_py2_style_int),
 (
  b'credits/assistPlusSmoke', b'assist_plus_smoke_credits', round_py2_style_int),
 (
  b'credits/assistPlusInspire', b'assist_plus_inspire_credits', round_py2_style_int),
 (
  b'credits/assistMinus', b'assist_minus_credits', round_py2_style_int),
 (
  b'credits/flagPickupFromBase', b'flag_pickup_base_credits', round_py2_style_int),
 (
  b'credits/flagPickupFromGround', b'flag_pickup_ground_credits', round_py2_style_int),
 (
  b'credits/flagCapture', b'flag_capture_credits', round_py2_style_int),
 (
  b'credits/resourceAbsorption', b'resource_absorption_credits', round_py2_style_int),
 (
  b'credits/droppedCapturePoints', b'dropped_capture_points_credits', round_py2_style_int),
 (
  b'credits/destructibleDamaged', b'destructible_damaged_credits', round_py2_style_int),
 (
  b'credits/destructibleDestroyed', b'destructible_destroyed_credits', round_py2_style_int),
 (
  b'credits/sectorCaptured', b'sector_captured_credits', round_py2_style_int),
 (
  b'credits/defenderBonus', b'defender_bonus_credits', round_py2_style_int),
 (
  b'xp/damage', b'damage_exp', round_py2_style_int),
 (
  b'xp/crits', b'crits_exp', round_py2_style_int),
 (
  b'xp/kills', b'kill_exp', round_py2_style_int),
 (
  b'xp/spotting', b'spotting_exp', round_py2_style_int),
 (
  b'xp/spgSpotting', b'spg_spotting_exp', round_py2_style_int),
 (
  b'xp/baseCapture', b'base_capture_exp', round_py2_style_int),
 (
  b'xp/teamDamage', b'team_damage_exp', round_py2_style_int),
 (
  b'xp/cap', b'cap_exp', round_py2_style_int),
 (
  b'xp/assistPlus', b'assist_plus_exp', round_py2_style_int),
 (
  b'xp/assistPlusTrack', b'assist_plus_track_exp', round_py2_style_int),
 (
  b'xp/assistPlusRadio', b'assist_plus_radio_exp', round_py2_style_int),
 (
  b'xp/assistPlusStun', b'assist_plus_stun_exp', round_py2_style_int),
 (
  b'xp/assistPlusSmoke', b'assist_plus_smoke_exp', round_py2_style_int),
 (
  b'xp/assistPlusInspire', b'assist_plus_inspire_exp', round_py2_style_int),
 (
  b'xp/assistMinus', b'assist_minus_exp', round_py2_style_int),
 (
  b'xp/tanking', b'tanking_exp', round_py2_style_int),
 (
  b'xp/tanking2', b'tanking2_exp', round_py2_style_int),
 (
  b'xp/flagPickupFromBase', b'flag_pickup_base_exp', round_py2_style_int),
 (
  b'xp/flagPickupFromGround', b'flag_pickup_ground_exp', round_py2_style_int),
 (
  b'xp/flagCapture', b'flag_capture_exp', round_py2_style_int),
 (
  b'xp/resourceAbsorption', b'resource_absorption_exp', round_py2_style_int),
 (
  b'xp/droppedCapturePoints', b'dropped_capture_points_exp', round_py2_style_int),
 (
  b'xp/destructibleDamaged', b'destructible_damaged_exp', round_py2_style_int),
 (
  b'xp/destructibleDestroyed', b'destructible_destroyed_exp', round_py2_style_int),
 (
  b'xp/sectorCaptured', b'sector_captured_exp', round_py2_style_int),
 (
  b'xp/defenderBonus', b'defender_bonus_exp', round_py2_style_int),
 (
  b'xp/role', b'role_exp', round_py2_style_int),
 (
  b'assistKill', b'assist_kill', round_py2_style_int),
 (
  b'blockAndTakeDamage', b'block_and_take_damage', float),
 (
  b'doNearDamage', b'do_near_damage', float),
 (
  b'doOwnDamage', b'do_own_damage', float),
 (
  b'blockDamage', b'block_damage', float),
 (
  b'searchEnemy', b'search_enemy', float),
 (
  b'doFarDamage', b'do_far_damage', float),
 (
  b'fragAssist', b'frag_assist', float),
 (
  b'doStun', b'do_stun', float),
 (
  b'doSpgDamage', b'do_spg_damage', float),
 (
  b'damageOwnRadio', b'damage_own_radio', round_py2_style_int),
 (
  b'doNearDamageSq', b'do_near_damage_sq', float),
 (
  b'doGroupStun', b'do_group_stun', float),
 (
  b'doInvisAssist', b'do_invis_assist', float))
BONUS_CATEGORIES_INDICES = dict((x[1][0], x[0]) for x in enumerate(BONUS_CATEGORIES))

class UNIT_CLAN_MEMBERSHIP(object):
    NONE = 0
    ANY = 1
    SAME = 2


def dictToList(indices, d):
    l = [
     None] * len(indices)
    for name, index in viewitems(indices):
        l[index] = d[name]

    return l


def listToDict(names, l):
    d = {}
    for name in enumerate(names):
        d[name[1]] = l[name[0]]

    return d


class _VehicleInteractionDetailsItem(object):

    @staticmethod
    def __fmt2py(format):
        if format in (b'f',):
            return float
        return int

    def __init__(self, values, offset):
        self.__values = values
        self.__offset = offset
        return

    def __getitem__(self, key):
        return self.__values[self.__offset + VEH_INTERACTION_DETAILS_INDICES[key]]

    def __setitem__(self, key, value):
        self.__values[self.__offset + VEH_INTERACTION_DETAILS_INDICES[key]] = min(self.__fmt2py(VEH_INTERACTION_DETAILS_TYPES[key])(value), VEH_INTERACTION_DETAILS_MAX_VALUES[key])
        return

    def __str__(self):
        return str(dict(self))

    def __iter__(self):
        return zip(VEH_INTERACTION_DETAILS_NAMES, self.__values[self.__offset:])


class VehicleInteractionDetails(object):

    def __init__(self, uniqueVehIDs, values):
        self.__uniqueVehIDs = uniqueVehIDs
        self.__values = values
        size = len(VEH_INTERACTION_DETAILS)
        self.__offsets = dict((x[1], x[0] * size) for x in enumerate(uniqueVehIDs))
        return

    @staticmethod
    def fromPacked(packed):
        count = len(packed) // struct.calcsize((b'').join([b'<2I', VEH_INTERACTION_DETAILS_LAYOUT]))
        packedVehIDsLayout = b'<%dI' % (2 * count,)
        packedVehIDsLen = struct.calcsize(packedVehIDsLayout)
        flatIDs = struct.unpack(packedVehIDsLayout, packed[:packedVehIDsLen])
        uniqueVehIDs = []
        for i in xrange(0, len(flatIDs), 2):
            uniqueVehIDs.append((flatIDs[i], flatIDs[i + 1]))

        values = list(struct.unpack(b'<' + VEH_INTERACTION_DETAILS_LAYOUT * count, packed[packedVehIDsLen:]))
        return VehicleInteractionDetails(uniqueVehIDs, values)

    def __getitem__(self, uniqueVehID):
        if not isinstance(uniqueVehID, tuple):
            raise UserWarning((b'Argument uniqueVehID should be tuple: {}').format(uniqueVehID))
        offset = self.__offsets.get(uniqueVehID, None)
        if offset is None:
            self.__uniqueVehIDs.append(uniqueVehID)
            offset = len(self.__values)
            self.__values += VEH_INTERACTION_DETAILS_INIT_VALUES
            self.__offsets[uniqueVehID] = offset
        return _VehicleInteractionDetailsItem(self.__values, offset)

    def __contains__(self, uniqueVehID):
        if not isinstance(uniqueVehID, tuple):
            raise UserWarning((b'Argument uniqueVehID should be tuple: {}').format(uniqueVehID))
        return uniqueVehID in self.__offsets

    def __str__(self):
        return str(self.toDict())

    def pack(self):
        count = len(self.__uniqueVehIDs)
        flatIDs = []
        for uniqueID in self.__uniqueVehIDs:
            flatIDs.append(uniqueID[0])
            flatIDs.append(uniqueID[1])

        try:
            packed = struct.pack((b'<%dI' % (2 * count)), *flatIDs) + struct.pack((b'<' + VEH_INTERACTION_DETAILS_LAYOUT * count), *self.__values)
        except Exception as e:
            from debug_utils import LOG_ERROR
            LOG_ERROR(b'PACKING EXCEPTION', e, str(self))
            packed = b''

        return packed

    def toDict(self):
        return {(vehID, vehIdx): dict(_VehicleInteractionDetailsItem(self.__values, offset)) for (vehID, vehIdx), offset in viewitems(self.__offsets)}
