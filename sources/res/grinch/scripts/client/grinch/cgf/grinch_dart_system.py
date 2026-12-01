from __future__ import absolute_import
import CGF, GenericComponents
from Math import Vector3
from typing import TYPE_CHECKING
from grinch.cgf.components import ExpirableGrinchGlue
from grinch.cgf.utils import getVehicleFromGO, getDerivedUUID
if TYPE_CHECKING:
    from typing import Tuple
    from CGF import GameObject
    from Vehicle import Vehicle
VEHICLE_NAME_SLOT_PREFAB_LOOKUP = {b'china:Ch48_BZ_75_grinch': {b'chassis': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_chinese_tank.prefab', 
                                b'turret': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_chinese_turret.prefab', 
                                b'Gun': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_chinese_gun.prefab'}, 
   b'france:F88_AMX_13_105_grinch': {b'chassis': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_french_tank.prefab', 
                                     b'turret': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_french_turret.prefab', 
                                     b'Gun': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_french_gun.prefab'}, 
   b'germany:G89_Leopard1_grinch': {b'chassis': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_german_tank.prefab', 
                                    b'turret': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_german_turret.prefab', 
                                    b'Gun': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_german_gun.prefab'}, 
   b'germany:G89_Leopard1_npc_grinch': {b'chassis': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_german_tank.prefab', 
                                        b'turret': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_german_turret.prefab', 
                                        b'Gun': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_german_npc_gun.prefab'}, 
   b'germany:G00_Pillbox_grinch': {b'chassis': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_hit_turret.prefab'}, 
   b'germany:G00_Pillbox_grinch_big_bot': {b'chassis': b'content/CGFPrefabs/grinch/abilities/ability_goo_shot_hit_turret.prefab'}}
ZERO_POINT = Vector3(0, 0, 0)
SLOT_NAMES = frozenset({b'chassis', b'turret', b'Gun'})

class GrinchDartStunnedVehicleStatusEffectSystem(CGF.System):
    Removed = CGF.RemoveReaction(CGF.GameObject, CGF.ReactRo(ExpirableGrinchGlue))
    Activated = CGF.ActivateReaction(CGF.GameObject, CGF.ReactRo(ExpirableGrinchGlue))
    Reactions = CGF.Reactions(Removed, Activated)

    def update(self):
        for go, _ in self.reaction(self.Removed):
            self._onComponentRemoved(go)

        for go, _ in self.reaction(self.Activated):
            self._onComponentAdded(go)

        return

    def _onComponentAdded(self, componentGO):
        vehicle = getVehicleFromGO(self.spaceID, componentGO)
        vehicleName = vehicle.typeDescriptor.name
        self._loadPrefabOnVehicleSlots(vehicle.entityGameObject, vehicleName, componentUUID=componentGO.uuid)
        return

    def _loadPrefabOnVehicleSlots(self, vehicleGO, vehicleName, componentUUID):
        for slotName, path in VEHICLE_NAME_SLOT_PREFAB_LOOKUP.get(vehicleName, {}).items():
            slotGO = GenericComponents.findSlot(vehicleGO, slotName)
            CGF.loadAndCreatePrefabWithParent(path, slotGO, ZERO_POINT, uuid=getDerivedUUID(componentUUID, slotName))

        return

    def _onComponentRemoved(self, componentGO):
        q = CGF.CommandQueue(self.gom)
        baseUUID = self.gom.gameObjectUuid(componentGO)
        for slotName in SLOT_NAMES:
            go = self.gom.gameObject(getDerivedUUID(baseUUID, slotName))
            if go is not None and go.valid:
                q.removeGameObject(go)

        q.submit()
        return
