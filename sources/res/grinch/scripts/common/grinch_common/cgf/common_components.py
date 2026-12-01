from __future__ import absolute_import
import CGF
from cgf_script.registration import ComponentProperty, registerComponent

@registerComponent
class GrinchTeamComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchTeamComponent'
    domain = CGF.Domain.All
    team = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'team', value=0)


@registerComponent
class GrinchVulnerabilityConfigComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchVulnerabilityConfigComponent'
    domain = CGF.Domain.All
    team = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'team', value=1)
    ownerId = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'ownerId', value=1)
    debuffDuration = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'debuffDuration', value=10.0)
    receivedDamageFactor = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'receivedDamageFactor', value=0.5)
    blockers = ComponentProperty(type=CGF.PropertyType.StringList, editorName=b'blockers', value=[])
    activationDelay = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'activationDelay', value=0.0)
    startingDamage = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'startingDamage', value=0)


class OnLinkedDisappearPrefabSpawner(object):
    category = b'Grinch'
    domain = CGF.Domain.All
    prefab = ComponentProperty(type=CGF.PropertyType.String, editorName=b'prefab', value=b'', annotations={b'path': b'*.prefab'})
    useTransform = ComponentProperty(type=CGF.PropertyType.Bool, editorName=b'Use Transform', value=True)
    linkedComponent = None
