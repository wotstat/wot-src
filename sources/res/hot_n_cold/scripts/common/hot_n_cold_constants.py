from __future__ import absolute_import
import arena_bonus_type_caps, battle_modifiers_common, bonus_caps_overrides, constants
from battle_modifiers_ext import constants_ext as battle_modifiers_constants
from constants_utils import ConstInjector, addArenaBonusCapsFromExtension, addArenaGuiTypesFromExtension, addAttackReasonTypesFromExtension
from fun_random_common import fun_constants
from fun_random_common.fun_constants_utils import addArenaGuiTypesFromExtensionToFunRange, addFunProgressionConditions, addFunRandomSubModeImpl
from hot_n_cold_common.battle_results import hot_n_cold as hot_n_cold_battle_results

class ARENA_GUI_TYPE(constants.ARENA_GUI_TYPE, ConstInjector):
    HOT_N_COLD = 201


class FunSubModeImpl(fun_constants.FunSubModeImpl, ConstInjector):
    HOT_N_COLD = 4


class FunProgressionCondition(fun_constants.FunProgressionCondition, ConstInjector):
    _const_type = str
    KILL_VEHICLES = b'kill_vehicles'


class ARENA_BONUS_TYPE_CAPS(arena_bonus_type_caps.ARENA_BONUS_TYPE_CAPS, ConstInjector):
    _const_type = str
    HOT_N_COLD = b'HOT_N_COLD'


class ATTACK_REASON(constants.ATTACK_REASON, ConstInjector):
    _const_type = str
    HOT_N_COLD_LIFESTEAL = b'hot_n_cold_lifesteal'


class ClientDomain(battle_modifiers_constants.ClientDomain, ConstInjector):
    _const_type = str
    HOT_N_COLD_COLD = b'hotNColdCold'
    HOT_N_COLD_HOT = b'hotNColdHot'


def injectConsts(personality):
    addArenaGuiTypesFromExtension(ARENA_GUI_TYPE, personality)
    addArenaGuiTypesFromExtensionToFunRange(ARENA_GUI_TYPE)
    addAttackReasonTypesFromExtension(ATTACK_REASON, personality)
    addFunRandomSubModeImpl(FunSubModeImpl, personality)
    addFunProgressionConditions(FunProgressionCondition, personality)
    addArenaBonusCapsFromExtension(ARENA_BONUS_TYPE_CAPS, personality)
    bonus_caps_overrides.ALLOWED_ARENA_BONUS_TYPE_CAPS = arena_bonus_type_caps.ALLOWED_ARENA_BONUS_TYPE_CAPS
    injectClientDomains(personality)
    return


def injectClientDomains(personality):
    ClientDomain.inject(personality)
    battle_modifiers_constants.ClientDomain.ALL.update(ClientDomain.getExtraAttrs().values())
    return


HOT_N_COLD_EXTENSION_NAME = b'hot_n_cold'
HOT_N_COLD_GAME_PARAMS_KEY = b'hot_n_cold_config'
HOT_N_COLD_CONFIG_FILE_NAME = b'hot_n_cold_battles_config.xml'
HOT_N_COLD_ARENA_COMPONENT = b'HotNColdArenaComponent'
HOT_N_COLD_KAFKA_COMPONENT = b'HotNColdKafkaComponent'
HOT_N_COLD_HEAT_LOCK_COMPONENT = b'HotNColdHeatLockComponent'
HOT_N_COLD_BATTLE_OUTFIT_COMPONENT = b'HotNColdBattleOutfitComponent'
HEAT_LOCK_ALLY_TEAM_HINT = b'hot_n_cold.heatLockAllyTeam'
HEAT_LOCK_ENEMY_TEAM_HINT = b'hot_n_cold.heatLockEnemyTeam'
HOT_N_COLD_BATTLE_RESULTS_CONFIG = hot_n_cold_battle_results
HOT_N_COLD_STATE_MACHINE_PREFAB = b'hot_n_cold/content/CGFPrefabs/hnc_state_machine.prefab'
COLD_LEVEL = 0
HOT_N_COLD_ATTACHMENT_PREFAB = b'hot_n_cold/content/CGFPrefabs/hnc_attachment.prefab'
HOT_N_COLD_GLOW_COLD_PREFAB = b'hot_n_cold/content/CGFPrefabs/hnc_glow_cold.prefab'
