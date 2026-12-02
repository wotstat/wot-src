from __future__ import absolute_import
import CGF
from cgf_script.registration import registerComponent, ComponentProperty
from constants import NULL_ENTITY_ID

class ExpirableBase(object):
    dynComponentName = ComponentProperty(type=CGF.PropertyType.String, value=b'', editorName=b'dynComponentName')
    endTime = ComponentProperty(type=CGF.PropertyType.Float, value=0.0, editorName=b'endTime')
    startTime = ComponentProperty(type=CGF.PropertyType.Float, value=0.0, editorName=b'startTime')
    hasBeenChanged = ComponentProperty(type=CGF.PropertyType.Bool, value=False, editorName=b'hasBeenChanged')

    def __init__(self):
        super(ExpirableBase, self).__init__()
        self.vehId = NULL_ENTITY_ID
        return


@registerComponent
class ExpirableGrinchGlue(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Expirable Grinch Glue'
    domain = CGF.Domain.Client


@registerComponent
class ExpirableGrinchFrost(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Expirable Grinch Frost'
    domain = CGF.Domain.Client


@registerComponent
class ExpirableGrinchSonarMarked(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Expirable Grinch Sonar Marked'
    domain = CGF.Domain.Client


@registerComponent
class ExpirableGrinchSonarRevealed(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Expirable Grinch Sonar Revealed'
    domain = CGF.Domain.Client


@registerComponent
class ExpirableChasedByMissile(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Expirable Chased By Missile'
    domain = CGF.Domain.Client


@registerComponent
class ExpirableHealingInterrupted(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Expirable Healing Interrupted'
    domain = CGF.Domain.Client
    currentEndTime = ComponentProperty(type=CGF.PropertyType.Float, value=0.0, editorName=b'currentEndTime')


@registerComponent
class ExpirableStealth(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Grinch Stealth Expirable'
    domain = CGF.Domain.Client


@registerComponent
class ExpirableRage(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Grinch Rage Expirable'
    domain = CGF.Domain.Client


@registerComponent
class ExpirableUndead(ExpirableBase):
    category = b'Grinch'
    editorTitle = b'Grinch Undead Expirable'
    domain = CGF.Domain.Client


@registerComponent
class VehicleInBase(object):
    category = b'Grinch'
    editorTitle = b'Vehicle In Base'
    domain = CGF.Domain.Client
