from __future__ import absolute_import
import CGF, Triggers
from cgf_script.registration import ComponentProperty, registerComponent

@registerComponent
class GrinchPointPenalty(object):
    category = b'Grinch'
    editorTitle = b'GrinchPointPenalty'
    domain = CGF.Domain.ServerEditor
    points = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'points')


@registerComponent
class GrinchDefenceTurretEmplacement(object):
    category = b'Grinch'
    editorTitle = b'GrinchDefenceTurretEmplacement'
    domain = CGF.Domain.All


@registerComponent
class GrinchBaseTurretSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchBaseTurretSpawnTarget'
    editor = b'Base defence turret spawn'
    domain = CGF.Domain.All


@registerComponent
class GrinchBaseTurretComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchBaseTurretComponent'
    editor = b'Base defence turret tag'
    domain = CGF.Domain.All
    pointName = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Base name')


@registerComponent
class GrinchAnnouncementCooldownComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchAnnouncementCooldownComponent'
    domain = CGF.Domain.All


class GrinchCapturablePointComponentDescr(object):
    category = b'Grinch'
    domain = CGF.Domain.All
    trigger = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'AreaTrigger', value=Triggers.AreaTriggerComponent)
    capturablePointName = ComponentProperty(type=CGF.PropertyType.String, editorName=b'capturablePointName')
    maxPoints = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'Max points for capture')
    pointsForInvader = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'Points for one invader')
    rollbackPoints = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'Amount of rollback points in 1 second')
