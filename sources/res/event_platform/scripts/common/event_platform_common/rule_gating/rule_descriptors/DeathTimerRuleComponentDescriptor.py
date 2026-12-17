from __future__ import absolute_import
import CGF
from cgf_script.registration import ComponentProperty
from event_platform_common.rule_gating.rule_descriptors.BaseRuleComponentDescriptor import BaseRuleComponentDescriptor

class DeathTimerRuleComponentDescriptor(BaseRuleComponentDescriptor):
    editorTitle = b'DeathTimerRuleComponent'
    delay = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'delay', value=1)
    startTime = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'startTime', value=0.0)
