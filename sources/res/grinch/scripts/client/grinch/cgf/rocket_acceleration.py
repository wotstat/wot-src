from __future__ import absolute_import
import CGF
from GenericComponents import VSEComponent
from cgf_components.rocket_acceleration_component import SoundEvents
from cgf_script.registration import ComponentProperty, registerComponent

@registerComponent
class RocketAccelerationAbilityStateListener(object):
    editorTitle = b'Rocket Accelerator Ability State Listener'
    category = b'Rocket Accelerator Ability'
    domain = CGF.Domain.Client
    vseComponent = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'VS Plan', value=VSEComponent)
    start = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'Start Object', value=CGF.GameObject)
    idle = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'Idle Object', value=CGF.GameObject)
    end = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'Stop Object', value=CGF.GameObject)
    sound_l = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'Left Sound', value=CGF.GameObject)
    sound_r = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'Right Sound', value=CGF.GameObject)
    startDuration = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'Start Duration', value=0.2)
    endDuration = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'End Duration', value=0.2)
    soundReady = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Ready sound', value=SoundEvents.ROCKET_ACCELERATION_READY)
    soundActivePC = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Active PC sound', value=SoundEvents.ROCKET_ACCELERATION_ACTIVE_PC)
    soundActiveNPC = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Active NPC sound', value=SoundEvents.ROCKET_ACCELERATION_ACTIVE_NPC)
    soundStopPC = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Stop PC sound', value=SoundEvents.ROCKET_ACCELERATION_STOP_PC)
    soundStopNPC = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Stop NPC sound', value=SoundEvents.ROCKET_ACCELERATION_STOP_NPC)
    soundDisable = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Disable sound', value=SoundEvents.ROCKET_ACCELERATION_DISABLE)
    soundEmpty = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Empty sound', value=SoundEvents.ROCKET_ACCELERATION_EMPTY)
