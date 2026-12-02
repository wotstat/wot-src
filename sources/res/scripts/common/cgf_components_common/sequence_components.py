from __future__ import absolute_import
import CGF
from cgf_script.registration import ComponentProperty, registerComponent
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from typing import List

@registerComponent
class OnDisappearPrefabSpawnComponent(object):
    category = b'Sequence'
    editorTitle = b'On Disappear Prefab Spawner'
    domain = CGF.Domain.All
    prefab = ComponentProperty(type=CGF.PropertyType.String, editorName=b'prefab', value=b'', annotations={b'path': b'*.prefab'})


@registerComponent
class OnAppearPrefabSpawnComponent(object):
    category = b'Sequence'
    editorTitle = b'On Appear Prefab Spawner'
    domain = CGF.Domain.All
    prefab = ComponentProperty(type=CGF.PropertyType.String, editorName=b'prefab', value=b'', annotations={b'path': b'*.prefab'})


class PrefabSpawnerSystem(CGF.System):
    SpawnerActivated = CGF.ActivateReaction(CGF.ReactRw(OnAppearPrefabSpawnComponent), CGF.TransformComponent)
    SpawnerDeactivated = CGF.DeactivateReaction(CGF.ReactRw(OnDisappearPrefabSpawnComponent), CGF.TransformComponent)
    Reactions = CGF.Reactions(SpawnerActivated, SpawnerDeactivated)

    def __init__(self):
        super(PrefabSpawnerSystem, self).__init__()
        self.__isMappingLoaded = False
        return

    def onMappingLoaded(self):
        self.__isMappingLoaded = True
        return

    def onMappingUnloaded(self):
        self.__isMappingLoaded = False
        return

    def update(self):
        if not self.__isMappingLoaded:
            return
        for spawner, tr in self.reaction(self.SpawnerDeactivated):
            CGF.loadAndCreatePrefab(spawner.prefab, self.spaceID, tr.worldTransform, self._onLoaded)

        for spawner, tr in self.reaction(self.SpawnerActivated):
            CGF.loadAndCreatePrefab(spawner.prefab, self.spaceID, tr.worldTransform, self._onLoaded)

        return

    @staticmethod
    def _onLoaded(objects, queue):
        root = objects[0]
        queue.activateGameObject(root)
        return
