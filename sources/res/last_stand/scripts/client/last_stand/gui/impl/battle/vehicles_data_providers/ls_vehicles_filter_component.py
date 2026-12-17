from __future__ import absolute_import
from collections import namedtuple
import typing, Event
from items import vehicles
from helpers import dependency
from gui.impl.lobby.hangar.base.hangar_interfaces import IVehicleFilter
from skeletons.gui.battle_session import IBattleSessionProvider
from gui.battle_control.gui_vehicle_builder import VehicleBuilder
from gui.shared.gui_items.fitting_item import RentalInfoProvider
from last_stand.gui.ls_gui_constants import BATTLE_CTRL_ID
if typing.TYPE_CHECKING:
    from gui.shared.gui_items.Vehicle import Vehicle
    from last_stand.gui.battle_control.controllers.battle_gui_controller_base import LSBattleGUIControllerBase

class LSVehiclesFilterComponent(IVehicleFilter):
    __sessionProvider = dependency.descriptor(IBattleSessionProvider)
    _RawVehicleData = namedtuple(b'_RawVehicleData', (b'intCD', b'strCD', b'settings', b'isElite', b'isRent'))

    def __init__(self):
        self.onDiff = Event.Event()
        self.onExtraDataDiff = Event.Event()
        self.__vehicles = {}
        self.__vehiclesExtraData = {}
        return

    @property
    def criteria(self):
        return

    @property
    def vehicles(self):
        return self.__vehicles

    @property
    def vehiclesExtraData(self):
        return self.__vehiclesExtraData

    @property
    def lsBattleGuiCtrl(self):
        return self.__sessionProvider.dynamic.getControllerByID(BATTLE_CTRL_ID.LS_BATTLE_GUI_CTRL)

    def initialize(self):
        self.__createVehiclesDict()
        self.__onPrebattleVehiclesExtraDataUpdated()
        if self.lsBattleGuiCtrl:
            self.lsBattleGuiCtrl.onPrebattleVehiclesExtraDataUpdated += self.__onPrebattleVehiclesExtraDataUpdated
        return

    def destroy(self):
        self.__vehicles = {}
        self.__vehiclesExtraData = {}
        self.onDiff.clear()
        self.onExtraDataDiff.clear()
        if self.lsBattleGuiCtrl:
            self.lsBattleGuiCtrl.onPrebattleVehiclesExtraDataUpdated -= self.__onPrebattleVehiclesExtraDataUpdated
        return

    def __onPrebattleVehiclesExtraDataUpdated(self, _=None):
        extraData = []
        if self.lsBattleGuiCtrl is not None:
            extraData = self.lsBattleGuiCtrl.getPrebattleVehiclesListExtraData()
        for v in extraData:
            intCD = vehicles.getVehicleType(v[b'compDescr']).compactDescr
            self.__vehiclesExtraData[intCD] = {b'isEquipmentEmpty': (v[b'isEquipmentEmpty'])}

        if self.__vehiclesExtraData:
            self.onExtraDataDiff(self.__vehiclesExtraData)
        return

    def __createVehiclesDict(self):
        prebattleCtrl = self.__sessionProvider.dynamic.prebattleSetup
        vehiclesList = []
        if prebattleCtrl is not None:
            vehiclesList = prebattleCtrl.getVehiclesList()
        self.__vehicles = {}
        for v in vehiclesList:
            intCD = vehicles.getVehicleType(v[b'compDescr']).compactDescr
            vehData = self._RawVehicleData(intCD, v[b'compDescr'], v[b'settings'], bool(v[b'isElite']), bool(v[b'isRent']))
            vehicle = self.__makeGuiVehicle(vehData)
            self.__vehicles[intCD] = vehicle

        self.onDiff(self.vehicles)
        return

    @staticmethod
    def __makeGuiVehicle(vehicleData):
        builder = VehicleBuilder()
        builder.setStrCD(vehicleData.strCD)
        builder.setSettings(vehicleData.settings)
        vehicle = builder.getResult()
        vehicle._inventoryID = vehicleData.intCD
        vehicle._isElite = vehicleData.isElite
        vehicle._rentInfo = RentalInfoProvider(isRented=vehicleData.isRent)
        return vehicle
