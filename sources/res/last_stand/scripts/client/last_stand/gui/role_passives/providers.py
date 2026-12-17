from __future__ import absolute_import
from builtins import round
from future.utils import viewvalues
from helpers import dependency
from skeletons.gui.battle_session import IBattleSessionProvider
from last_stand_common.last_stand_constants import BOOSTER_FACTOR_NAMES, BOOSTER_FACTOR_OPERATIONS
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from typing import Dict, Optional
    from Event import Event

class RolePassiveState(object):
    UNKNOWN = b'unknown'
    ACTIVE = b'active'
    INACTIVE = b'inactive'


class RolePassiveViewProvider(object):
    GROUP = None
    ICON = None

    def getBattleLiveState(self, vehicle):
        return {}

    def getStatus(self, params, live):
        return RolePassiveState.UNKNOWN

    def getDisplayParams(self, params):
        display = {key: value for key, value in params.items() if key != b'effects'}
        for effect in params.get(b'effects') or ():
            display.update(effect)

        return display

    def getLiveEvent(self, vehicle):
        comp = self._findGroupComponent(vehicle, self.GROUP, b'onStatusChanged')
        if comp is not None:
            return comp.onStatusChanged
        else:
            return

    @staticmethod
    def _findGroupComponent(vehicle, groupName, attrName):
        components = getattr(vehicle, b'dynamicComponents', None)
        if not components:
            return
        else:
            for keyName, comp in components.items():
                if keyName.split(b'__')[0] == groupName and hasattr(comp, attrName):
                    return comp

            return


class LSFatalBlockViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_fatal_block'
    ICON = b'LS_passive_fatal_block'

    def getBattleLiveState(self, vehicle):
        comp = self._findGroupComponent(vehicle, self.GROUP, b'blocksLeft')
        if comp is not None:
            return {b'blocksLeft': (comp.blocksLeft)}
        else:
            return {}

    def getStatus(self, params, live):
        if b'blocksLeft' not in live:
            return RolePassiveState.UNKNOWN
        if live[b'blocksLeft'] > 0:
            return RolePassiveState.ACTIVE
        return RolePassiveState.INACTIVE


class LSMiriumPowerViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_mirium_power'
    ICON = b'LS_passive_mirium_power'

    def getBattleLiveState(self, vehicle):
        comp = self._soulsContainer(vehicle)
        if comp is not None:
            return {b'souls': (comp.souls)}
        else:
            return {}

    def getStatus(self, params, live):
        if b'souls' not in live:
            return RolePassiveState.UNKNOWN
        portion = max(int(params.get(b'miriumPortion', 1)), 1)
        if live[b'souls'] >= portion:
            return RolePassiveState.ACTIVE
        return RolePassiveState.INACTIVE

    def getDisplayParams(self, params):
        return {b'damageFactor': (round(params.get(b'damageFactor', 0.0) * 100, 2)), b'miriumPortion': (max(int(params.get(b'miriumPortion', 1)), 1))}

    def getLiveEvent(self, vehicle):
        comp = self._soulsContainer(vehicle)
        if comp is not None:
            return comp.onChangeSoulsCount
        else:
            return

    @staticmethod
    def _soulsContainer(vehicle):
        return getattr(vehicle, b'lsSoulsContainer', None)


class LSMiriumRewardViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_mirium_reward'
    ICON = b'LS_passive_mirium_reward'

    def getStatus(self, params, live):
        return RolePassiveState.ACTIVE

    def getDisplayParams(self, params):
        factor = (params.get(b'factors') or {}).get(BOOSTER_FACTOR_NAMES.RECEIVE_SOULS_AFTER_WAVE) or {}
        return {b'miriumGain': (factor.get(BOOSTER_FACTOR_OPERATIONS.ADD, 0))}


class LSReloadBoostViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_reload_boost'
    ICON = b'LS_passive_reload_boost'

    def getStatus(self, params, live):
        return RolePassiveState.ACTIVE


class LSPrecisionRewardViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_precision_reward'
    ICON = b'LS_passive_precision_reward'

    def getBattleLiveState(self, vehicle):
        comp = self._findGroupComponent(vehicle, self.GROUP, b'isCharged')
        if comp is not None:
            return {b'isCharged': (comp.isCharged)}
        else:
            return {}

    def getStatus(self, params, live):
        if b'isCharged' not in live:
            return RolePassiveState.UNKNOWN
        if live[b'isCharged']:
            return RolePassiveState.ACTIVE
        return RolePassiveState.INACTIVE

    def getDisplayParams(self, params):
        return {b'miriumPerDamage': (round(params.get(b'miriumPerDamage', 0.0) * 100, 2)), b'miriumPerHit': (int(round(params.get(b'miriumPerHit', 0.0))))}


class LSAgilityBoostViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_agility_boost'
    ICON = b'LS_passive_agility_boost'

    def getBattleLiveState(self, vehicle):
        comp = self._findGroupComponent(vehicle, self.GROUP, b'isBoosting')
        if comp is not None:
            return {b'isBoosting': (bool(comp.isBoosting))}
        else:
            return {}

    def getStatus(self, params, live):
        if b'isBoosting' not in live:
            return RolePassiveState.UNKNOWN
        if live[b'isBoosting']:
            return RolePassiveState.ACTIVE
        return RolePassiveState.INACTIVE


class LSReflectiveArmorViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_reflective_armor'
    ICON = b'LS_passive_reflective_armor'

    def getStatus(self, params, live):
        return RolePassiveState.ACTIVE


class LSObeliskDamageTransferViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_obelisk_damage_transfer'
    ICON = b'LS_passive_obelisk_damage_transfer'

    def getStatus(self, params, live):
        return RolePassiveState.ACTIVE

    def getDisplayParams(self, params):
        factor = (params.get(b'factors') or {}).get(BOOSTER_FACTOR_NAMES.OBELISK_TRANSLATED_DAMAGE) or {}
        return {b'percent': (int(round(factor.get(BOOSTER_FACTOR_OPERATIONS.ADD_PERCENT, 0.0) * 100))), 
           b'add': (factor.get(BOOSTER_FACTOR_OPERATIONS.ADD, 0.0))}


class LSSupportRepairViewProvider(RolePassiveViewProvider):
    _sessionProvider = dependency.descriptor(IBattleSessionProvider)
    GROUP = b'LS_passive_support_repair'
    ICON = b'LS_passive_support_repair'

    def getStatus(self, params, live):
        ctrl = self._sessionProvider.shared.equipments
        if not ctrl:
            return RolePassiveState.UNKNOWN
        hasLSEquipment = any(b'LS_equipment' in item.getTags() and b'LS_emptySlot' not in item.getTags() for item in viewvalues(ctrl.getEquipments()))
        if hasLSEquipment:
            return RolePassiveState.ACTIVE
        return RolePassiveState.INACTIVE


class LSMiriumConversionViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_mirium_conversion'
    ICON = b'LS_passive_mirium_conversion'

    def getStatus(self, params, live):
        return RolePassiveState.ACTIVE


class LSLongRangeDamageViewProvider(RolePassiveViewProvider):
    GROUP = b'LS_passive_long_range_damage'
    ICON = b'LS_passive_long_range_damage'

    def getStatus(self, params, live):
        return RolePassiveState.ACTIVE

    def getDisplayParams(self, params):
        return {b'minDistance': (int(round(params.get(b'minDistance', 0.0)))), 
           b'maxDistance': (int(round(params.get(b'maxDistance', 0.0)))), 
           b'minDamageFactor': (int(round(params.get(b'minDamageFactor', 0.0) * 100))), 
           b'maxDamageFactor': (int(round(params.get(b'maxDamageFactor', 0.0) * 100)))}


class LSMiriumRegenerationViewProvider(RolePassiveViewProvider):
    _sessionProvider = dependency.descriptor(IBattleSessionProvider)
    GROUP = b'LS_passive_mirium_regeneration'
    ICON = b'LS_passive_mirium_regeneration'

    def getStatus(self, params, live):
        ctrl = self._sessionProvider.shared.equipments
        if not ctrl:
            return RolePassiveState.UNKNOWN
        hasLSEquipment = any(b'LS_equipment' in item.getTags() and b'LS_emptySlot' not in item.getTags() for item in viewvalues(ctrl.getEquipments()))
        if hasLSEquipment:
            return RolePassiveState.ACTIVE
        return RolePassiveState.INACTIVE

    def getLiveEvent(self, vehicle):
        comp = self._soulsContainer(vehicle)
        if comp is not None:
            return comp.onChangeSoulsCount
        else:
            return

    @staticmethod
    def _soulsContainer(vehicle):
        return getattr(vehicle, b'lsSoulsContainer', None)


ROLE_PASSIVE_PROVIDERS = {provider.GROUP: provider for provider in (
 LSFatalBlockViewProvider(),
 LSMiriumPowerViewProvider(),
 LSMiriumRewardViewProvider(),
 LSReloadBoostViewProvider(),
 LSPrecisionRewardViewProvider(),
 LSAgilityBoostViewProvider(),
 LSReflectiveArmorViewProvider(),
 LSObeliskDamageTransferViewProvider(),
 LSSupportRepairViewProvider(),
 LSMiriumConversionViewProvider(),
 LSLongRangeDamageViewProvider(),
 LSMiriumRegenerationViewProvider())}
_DEFAULT_PROVIDER = RolePassiveViewProvider()

def getProvider(group):
    return ROLE_PASSIVE_PROVIDERS.get(group, _DEFAULT_PROVIDER)
