from __future__ import absolute_import
import typing
from constants import IS_VS_EDITOR, UNKNOWN_VEHICLE_ID
from events_containers.common.containers import ContainersListener
from events_handler import eventHandler
from items.vehicle_mechanics_types import VehicleMechanicKey, MECHANIC_KEY_BY_NAME
from visual_script.block import Block, InitParam, buildStrKeysValue
from visual_script.dependency import dependencyImporter
from visual_script.misc import ASPECT, EDITOR_TYPE
from visual_script.slot_types import SLOT_TYPE
from visual_script.vehicle_mechanics_blocks import VehicleMechanicsMeta
if typing.TYPE_CHECKING:
    from vehicles.mechanics.mechanic_states import IMechanicStatesComponent
    from _weakref import ProxyType
cgf_helpers, mechanic_trackers = dependencyImporter(b'cgf_common.cgf_helpers', b'vehicles.mechanics.mechanic_trackers')
if not IS_VS_EDITOR:
    from events_containers.components.life_cycle import IComponentLifeCycleListenerLogic
    from gui.battle_control.controllers.vehicles_tracking import VehiclesTrackingWatcher
    from vehicles.mechanics.mechanic_states import IMechanicStatesListenerLogic
    from vehicles.mechanics.mechanic_trackers import IVehicleMechanicsTrackerListenerLogic
else:

    class VehiclesTrackingWatcher(object):

        @classmethod
        def startVehicleMechanicsTracking(cls, vehicleID, mechanics, listener):
            return

        @classmethod
        def stopVehicleMechanicsTracking(cls, vehicleID, mechanics, listener):
            return


    class IVehicleMechanicsTrackerListenerLogic(object):
        pass


    class IComponentLifeCycleListenerLogic(object):
        pass


    class IMechanicStatesListenerLogic(object):
        pass


if typing.TYPE_CHECKING:
    from vehicles.mechanics.mechanic_states import IMechanicState

class VehicleMechanicEventsBlock(Block, VehicleMechanicsMeta, ContainersListener, VehiclesTrackingWatcher, IVehicleMechanicsTrackerListenerLogic):
    _EVENTS_NAME = b''

    def __init__(self, *args, **kwargs):
        super(VehicleMechanicEventsBlock, self).__init__(*args, **kwargs)
        self.__vehicleID = UNKNOWN_VEHICLE_ID
        self._vehicleMechanicKey = self._getVehicleMechanicKey(self._getInitParams())
        self._subscribe = self._makeEventInputSlot(b'subscribe', self.__subscribe)
        self._unsubscribe = self._makeEventInputSlot(b'unsubscribe', self.__unsubscribe)
        self._object = self._makeDataInputSlot(b'vehicleObject', SLOT_TYPE.GAME_OBJECT)
        self._subscribeOut = self._makeEventOutputSlot(b'subscribeOut')
        self._unsubscribeOut = self._makeEventOutputSlot(b'unsubscribeOut')
        return

    @classmethod
    def blockAspects(cls):
        return [ASPECT.CLIENT]

    def captionText(self):
        return (b'On {} {}').format(self._vehicleMechanicKey.uniqueName, self._EVENTS_NAME)

    @classmethod
    def _getVehicleMechanicKey(cls, initParams):
        raise NotImplementedError
        return

    def __subscribe(self):
        vehicleEntity = cgf_helpers.getVehicleEntityByVehicleGameObject(self._object.getValue())
        self.__vehicleID = vehicleEntity.id if vehicleEntity is not None else UNKNOWN_VEHICLE_ID
        self.startVehicleMechanicsTracking(self.__vehicleID, (self._vehicleMechanicKey,), self)
        self._subscribeOut.call()
        return

    def __unsubscribe(self):
        self.stopVehicleMechanicsTracking(self.__vehicleID, (self._vehicleMechanicKey,), self)
        self.__vehicleID = UNKNOWN_VEHICLE_ID
        self._unsubscribeOut.call()
        return


class VehicleSelectableMechanicEventsBlock(VehicleMechanicEventsBlock):

    @classmethod
    def initParams(cls):
        return [
         InitParam(b'Vehicle Mechanic', SLOT_TYPE.STR, buildStrKeysValue(*cls._getInitParamMechanics()), EDITOR_TYPE.STR_KEY_SELECTOR)]

    @classmethod
    def _getInitParamMechanics(cls):
        raise NotImplementedError
        return

    @classmethod
    def _getVehicleMechanicKey(cls, initParams):
        return MECHANIC_KEY_BY_NAME[initParams[0]]


class VehicleMechanicLifeCycleEventsBlock(VehicleMechanicEventsBlock, IComponentLifeCycleListenerLogic):
    _EVENTS_NAME = b'lifeCycle'

    def __init__(self, *args, **kwargs):
        super(VehicleMechanicLifeCycleEventsBlock, self).__init__(*args, **kwargs)
        self._onComponentAvatarReadySlot = self._makeEventOutputSlot(b'onComponentAvatarReady')
        self._onComponentParamsCollectedSlot = self._makeEventOutputSlot(b'onComponentParamsCollected')
        self._onComponentDestroyedSlot = self._makeEventOutputSlot(b'onComponentDestroyed')
        return

    @eventHandler
    def onMechanicComponentCatching(self, component):
        component.lifeCycleEvents.lateSubscribe(self)
        return

    @eventHandler
    def onMechanicComponentReleasing(self, component):
        self.unsubscribeFrom(component.lifeCycleEvents)
        return

    @eventHandler
    def onComponentAvatarReady(self, component):
        self._onComponentAvatarReady(component)
        self._onComponentAvatarReadySlot.call()
        return

    @eventHandler
    def onComponentParamsCollected(self, params):
        self._onComponentParamsCollected(params)
        self._onComponentParamsCollectedSlot.call()
        return

    @eventHandler
    def onComponentDestroyed(self, component):
        self._onComponentDestroyed(component)
        self._onComponentDestroyedSlot.call()
        return

    def _onComponentAvatarReady(self, component):
        return

    def _onComponentParamsCollected(self, params):
        return

    def _onComponentDestroyed(self, component):
        return


class VehicleMechanicStateEventsBlock(VehicleMechanicEventsBlock, IMechanicStatesListenerLogic):
    _EVENTS_NAME = b'states'

    def __init__(self, *args, **kwargs):
        super(VehicleMechanicStateEventsBlock, self).__init__(*args, **kwargs)
        self._onStatePreparedSlot = self._makeEventOutputSlot(b'onStatePrepared')
        self._onStateObservationSlot = self._makeEventOutputSlot(b'onStateObservation')
        self._onStateTransitionSlot = self._makeEventOutputSlot(b'onStateTransition')
        return

    @eventHandler
    def onMechanicComponentCatching(self, component):
        component.statesEvents.lateSubscribe(self)
        return

    @eventHandler
    def onMechanicComponentReleasing(self, component):
        self.unsubscribeFrom(component.statesEvents)
        return

    @eventHandler
    def onStatePrepared(self, state):
        self._onStatePrepared(state)
        self._onStatePreparedSlot.call()
        return

    @eventHandler
    def onStateObservation(self, state):
        self._onStateObservation(state)
        self._onStateObservationSlot.call()
        return

    @eventHandler
    def onStateTransition(self, prevState, newState):
        self._onStateTransition(prevState, newState)
        self._onStateTransitionSlot.call()
        return

    def _onStatePrepared(self, state):
        return

    def _onStateObservation(self, state):
        return

    def _onStateTransition(self, prevState, newState):
        return


class VehicleMechanicMiscEventsBlock(VehicleMechanicEventsBlock):
    _EVENTS_NAME = b'misc'

    @eventHandler
    def onMechanicComponentCatching(self, component):
        component.miscEvents.lateSubscribe(self)
        return

    @eventHandler
    def onMechanicComponentReleasing(self, component):
        self.unsubscribeFrom(component.miscEvents)
        return
