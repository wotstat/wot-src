from __future__ import absolute_import
import typing
from constants import BUSTLE_FEED_STATE, CONCENTRATION_MODE_STATE, OVERHEAT_GAIN_STATE, POWER_MODE_STATE, RECHARGEABLE_NITRO_STATE, SECONDARY_GUN_STATE, VEHICLE_SIEGE_STATE, TARGET_DESIGNATOR_STATE, STATIONARY_RELOAD_STATE, GUN_LOCK_REASONS, OVERHEAT_GUN_STATE, TEMPERATURE_GUN_STATE, HEATING_ZONES_GUN_STATE, PHASED_MECHANIC_STATE, AcceleratorStatus, PROPELLANT_GUN_STATE, LowChargeShotReloadingState, WheeledDashDirection, SHELL_PARAMS_SWITCHER_STATE, AUTORELOADER_SURGE_STATE, SIGHT_POINTER_STATE, MENACING_GAZE_MARK_STATE, SELF_HP_RECOVERY_INTERRUPT_REASON
from visual_script.misc import ASPECT
from visual_script.type import VScriptEnum
from visual_script.vehicle_blocks import VehicleMeta
if typing.TYPE_CHECKING:
    from typing import Type

class VehicleMechanicsMeta(VehicleMeta):

    @classmethod
    def blockCategory(cls):
        return b'Vehicle Mechanics'


class ConcentrationModeStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EConcentrationModeState'

    @classmethod
    def vs_enum(cls):
        return CONCENTRATION_MODE_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class VehicleSiegeStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EVehicleSiegeState'

    @classmethod
    def vs_enum(cls):
        return VEHICLE_SIEGE_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class PowerModeStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EPowerModeState'

    @classmethod
    def vs_enum(cls):
        return POWER_MODE_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class SecondaryGunStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'ESecondaryGunState'

    @classmethod
    def vs_enum(cls):
        return SECONDARY_GUN_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class RechargeableNitroStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'ERechargeableNitroState'

    @classmethod
    def vs_enum(cls):
        return RECHARGEABLE_NITRO_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class PhasedMechanicStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EPhasedMechanicState'

    @classmethod
    def vs_enum(cls):
        return PHASED_MECHANIC_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class AcceleratorStatusEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EAcceleratorStatus'

    @classmethod
    def vs_enum(cls):
        return AcceleratorStatus

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class OverheatGainStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EOverheatGainState'

    @classmethod
    def vs_enum(cls):
        return OVERHEAT_GAIN_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class TargetDesignatorStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'ETargetDesignatorState'

    @classmethod
    def vs_enum(cls):
        return TARGET_DESIGNATOR_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class StationaryReloadEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EStationaryReloadState'

    @classmethod
    def vs_enum(cls):
        return STATIONARY_RELOAD_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class StationaryReloadLockEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EStationaryReloadLockState'

    @classmethod
    def vs_enum(cls):
        return GUN_LOCK_REASONS

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class OverheatGunEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EOverheatGunMechanicState'

    @classmethod
    def vs_enum(cls):
        return OVERHEAT_GUN_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class TemperatureGunEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'ETemperatureGunMechanicState'

    @classmethod
    def vs_enum(cls):
        return TEMPERATURE_GUN_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class HeatingZonesGunEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EHeatingZonesGunMechanicState'

    @classmethod
    def vs_enum(cls):
        return HEATING_ZONES_GUN_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class LowChargeShotStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'ELowChargeShotMechanicState'

    @classmethod
    def vs_enum(cls):
        return LowChargeShotReloadingState

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class PropellantGunEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EPropellantGunMechanicState'

    @classmethod
    def vs_enum(cls):
        return PROPELLANT_GUN_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class WheeledDashDirectionEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EWheeledDashDirection'

    @classmethod
    def vs_enum(cls):
        return WheeledDashDirection

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class ShellParamsSwitcherGunEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EShellParamsSwitcherMechanicState'

    @classmethod
    def vs_enum(cls):
        return SHELL_PARAMS_SWITCHER_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class AutoreloaderSurgeStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EAutoreloaderSurgeMechanicState'

    @classmethod
    def vs_enum(cls):
        return AUTORELOADER_SURGE_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class BustleFeedStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EBustleFeedState'

    @classmethod
    def vs_enum(cls):
        return BUSTLE_FEED_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class SightPointerStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'ESightPointerState'

    @classmethod
    def vs_enum(cls):
        return SIGHT_POINTER_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT, ASPECT.SERVER]


class MenacingGazeMarkStateEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'EMenacingGazeMarkState'

    @classmethod
    def vs_enum(cls):
        return MENACING_GAZE_MARK_STATE

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]


class SelfHPRecoveryInterruptReasonEnum(VScriptEnum):

    @classmethod
    def slotType(cls):
        return b'ESelfHPRecoveryInterruptReason'

    @classmethod
    def vs_enum(cls):
        return SELF_HP_RECOVERY_INTERRUPT_REASON

    @classmethod
    def vs_aspects(cls):
        return [ASPECT.CLIENT]
