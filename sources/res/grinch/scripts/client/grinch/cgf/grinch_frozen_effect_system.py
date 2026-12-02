from __future__ import absolute_import
import CGF
from Math import Vector3
from typing import TYPE_CHECKING
from grinch.cgf.components import ExpirableGrinchFrost
from grinch.cgf.utils import getVehicleFromGO, getDerivedUUID
if TYPE_CHECKING:
    from typing import Tuple
    from CGF import GameObject
    from Vehicle import Vehicle
VEHICLE_NAME_PREFAB_LOOKUP = {b'china:Ch48_BZ_75_grinch': b'content/CGFPrefabs/grinch/abilities/blizzard_stunned_large.prefab', 
   b'france:F88_AMX_13_105_grinch': b'content/CGFPrefabs/grinch/abilities/blizzard_stunned_small.prefab', 
   b'germany:G89_Leopard1_grinch': b'content/CGFPrefabs/grinch/abilities/blizzard_stunned_medium.prefab', 
   b'germany:G89_Leopard1_npc_grinch': b'content/CGFPrefabs/grinch/abilities/blizzard_stunned_medium.prefab', 
   b'germany:G00_Pillbox_grinch': b'content/CGFPrefabs/grinch/abilities/blizzard_stunned_small.prefab', 
   b'germany:G00_Pillbox_grinch_big_bot': b'content/CGFPrefabs/grinch/abilities/blizzard_stunned_turret.prefab'}
BLIZZARD_STUNNED = b'blizzard_stunned'
DEFAULT_PREFAB_POSITION = Vector3(0, 0, 0)

class GrinchFrozenEffectSystem(CGF.System):
    Removed = CGF.RemoveReaction(CGF.GameObject, CGF.ReactRo(ExpirableGrinchFrost))
    Activated = CGF.ActivateReaction(CGF.GameObject, CGF.ReactRo(ExpirableGrinchFrost))
    Reactions = CGF.Reactions(Removed, Activated)

    def update(self):
        for vehicleGO, _ in self.reaction(self.Removed):
            self._onComponentRemoved(vehicleGO)

        for vehicleGO, _ in self.reaction(self.Activated):
            self._onComponentAdded(vehicleGO)

        return

    def _onComponentAdded(self, expirableGO):
        vehicle = getVehicleFromGO(self.spaceID, expirableGO)
        vehicleName = vehicle.typeDescriptor.name
        path = VEHICLE_NAME_PREFAB_LOOKUP.get(vehicleName)
        if path:
            CGF.loadAndCreatePrefabWithParent(path, expirableGO, DEFAULT_PREFAB_POSITION, uuid=getDerivedUUID(expirableGO.uuid, BLIZZARD_STUNNED))
        return

    def _onComponentRemoved(self, expirableGO):
        q = CGF.CommandQueue(self.gom)
        baseUUID = self.gom.gameObjectUuid(expirableGO)
        go = self.gom.gameObject(getDerivedUUID(baseUUID, BLIZZARD_STUNNED))
        if go and go.valid:
            q.removeGameObject(go)
        q.submit()
        return
