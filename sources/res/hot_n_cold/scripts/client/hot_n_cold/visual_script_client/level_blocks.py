from __future__ import absolute_import
from constants import IS_DEVELOPMENT, IS_VS_EDITOR
from debug_utils import LOG_DEBUG_DEV
from Event import EventsSubscriber
from visual_script.misc import ASPECT, errorVScript
from visual_script.slot_types import SLOT_TYPE
from visual_script.tunable_event_block import TunableEventBlock
from visual_script.vehicle_blocks import VehicleMeta
if not IS_VS_EDITOR:
    from HotNColdBattleStateComponent import HotNColdBattleStateComponent, findBattleStateComponent
    from hot_n_cold.visual_script_client.level_change import toLevelChange
    from hot_n_cold_constants import COLD_LEVEL

class OnHotNColdStateChanged(TunableEventBlock, VehicleMeta):
    _EVENT_SLOT_NAMES = [
     b'onChanged']

    def __init__(self, *args, **kwargs):
        super(OnHotNColdStateChanged, self).__init__(*args, **kwargs)
        self._vehicle = self._makeDataInputSlot(b'vehicle', SLOT_TYPE.VEHICLE)
        self._level = self._makeDataOutputSlot(b'level', SLOT_TYPE.INT, None)
        self.__vehicleID = None
        self.__currentLevel = None
        self.__subscriber = EventsSubscriber()
        return

    def onStartScript(self):
        vehicle = self.__readVehicle()
        if vehicle is None:
            errorVScript(self, b'No vehicle: the attachment stays as it is.')
            return
        else:
            self.__vehicleID = vehicle.id
            self.__subscriber.subscribeToEvent(vehicle.events.onDynamicComponentCreated, self.__onDynamicComponentCreated)
            component = findBattleStateComponent(vehicle)
            if component is not None:
                self.__subscriber.subscribeToEvent(component.onStateInfoChanged, self.__onStateInfoChanged)
                self.__consider(component.stateInfo)
            return

    def onFinishScript(self):
        self.__subscriber.unsubscribeFromAllEvents()
        return

    def __onDynamicComponentCreated(self, component):
        if not isinstance(component, HotNColdBattleStateComponent):
            return
        self.__subscriber.subscribeToEvent(component.onStateInfoChanged, self.__onStateInfoChanged)
        self.__onStateInfoChanged(component)
        return

    def __onStateInfoChanged(self, component):
        self.__consider(component.stateInfo)
        return

    def __consider(self, stateInfo):
        level = toLevelChange(self.__currentLevel, stateInfo)
        if level is not None:
            self.__currentLevel = level
            self.__emit(level)
        return

    def __readVehicle(self):
        try:
            return self._vehicle.getValue()
        except ReferenceError:
            return

        return

    @TunableEventBlock.eventProcessor
    def __emit(self, level):
        self._level.setValue(level)
        if IS_DEVELOPMENT:
            LOG_DEBUG_DEV((b'[HotNCold] attachment level: vehicle={} level={}').format(self.__vehicleID, b'Cold' if level == COLD_LEVEL else level))
        return

    @classmethod
    def blockAspects(cls):
        return [ASPECT.CLIENT]
