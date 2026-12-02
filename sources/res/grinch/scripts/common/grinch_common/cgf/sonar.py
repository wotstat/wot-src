from __future__ import absolute_import
import CGF, Triggers
from cgf_script.registration import ComponentProperty, registerComponent

@registerComponent
class GrinchSonarComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchSonarComponent'
    domain = CGF.Domain.All

    def __init__(self):
        self.vehiclesHit = set()
        return


@registerComponent
class GrinchChainedActivationControllerComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchChainedActivationControllerComponent'
    domain = CGF.Domain.All
    duration = ComponentProperty(type=CGF.PropertyType.Float, value=0.0, editorName=b'duration')

    def __init__(self):
        self.delayedTimers = set()
        return


@registerComponent
class GrinchChainedActivationComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchChainedActivationComponent'
    domain = CGF.Domain.All
    order = ComponentProperty(type=CGF.PropertyType.Int, value=0, editorName=b'order')


@registerComponent
class GrinchSonarTriggerComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchSonarTriggerComponent'
    domain = CGF.Domain.All
    trigger = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'AreaTrigger', value=Triggers.AreaTriggerComponent)

    def __init__(self):
        self.reactionId = None
        return
