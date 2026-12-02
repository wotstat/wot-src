from __future__ import absolute_import
import CommandMapping
from constants_utils import ConstInjector
from gui.prb_control import settings
from gui.Scaleform.daapi.settings import views
from gui.Scaleform.daapi.view.battle.shared.minimap.settings import CONTAINER_NAME, TRANSFORM_FLAG
from gui.server_events import cond_formatters
from messenger import m_constants
from personal_missions_constants import CONDITION_ICON
ABILITY_COMMANDS = (
 CommandMapping.CMD_AMMO_CHOICE_1,
 CommandMapping.CMD_AMMO_CHOICE_2,
 CommandMapping.CMD_AMMO_CHOICE_3,
 CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION)

class FUNCTIONAL_FLAG(settings.FUNCTIONAL_FLAG, ConstInjector):
    GRINCH = 137438953472L


class PREBATTLE_ACTION_NAME(settings.PREBATTLE_ACTION_NAME, ConstInjector):
    _const_type = str
    GRINCH = b'grinch'
    GRINCH_SQUAD = b'grinchSquad'


class SELECTOR_BATTLE_TYPES(settings.SELECTOR_BATTLE_TYPES, ConstInjector):
    _const_type = str
    GRINCH = b'grinch'


class VIEW_ALIAS(views.VIEW_ALIAS, ConstInjector):
    _const_type = str
    GRINCH_BATTLE_PAGE = b'grinchBattlePage'
    GRINCH_LOADING = b'grinchLoading'
    GRINCH_SETTINGS_WINDOW = b'grinchSettingsWindow'


class SCH_CLIENT_MSG_TYPE(m_constants.SCH_CLIENT_MSG_TYPE, ConstInjector):
    GRINCH_EVENT_STATE = 421
    GRINCH_EVENT_PROGRESSION = 422
    GRINCH_CONGRATULATIONS_MESSAGE = 423


BATTLE_RESULTS_KEYS = {b'grinch/rageDamage': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/frozenKill': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/closeRangeDamage': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/heal': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/turretDamage': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/carrierKilled': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/presentsStealthTheft': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/presentsDelivery': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/allPresentsDelivery': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/killDefender': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/progressionPoints': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/totalGrinchPoints': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/damageToTurrets': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/damageToVehiclesUnderDart': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/damageToAssault': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/stealthDamage': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/personalPlace': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/missileDamage': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/damageToVehiclesUnderSonar': (CONDITION_ICON.EXPERIENCE), 
   b'grinch/killCarrier': (CONDITION_ICON.EXPERIENCE)}
cond_formatters.BATTLE_RESULTS_KEYS.update(BATTLE_RESULTS_KEYS)
GRINCH_LOCK_SOURCE_NAME = b'grinchNotificationLockSource'

class BIG_PRESENT_CARRIER_ENTRY(object):
    SYMBOL = b'BigPresentCarrierEntry'
    CONTAINER = CONTAINER_NAME.FLAGS
    TRANSFORM_PROPS = TRANSFORM_FLAG.DEFAULT ^ TRANSFORM_FLAG.NO_ROTATION
