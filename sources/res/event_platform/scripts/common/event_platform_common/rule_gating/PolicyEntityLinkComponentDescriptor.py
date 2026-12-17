from __future__ import absolute_import
import CGF
from cgf_script.registration import ComponentProperty

class PolicyEntityLinkComponentDescriptor(object):
    category = b'RuleGating'
    editorTitle = b'PolicyEntityLinkComponent'
    domain = CGF.Domain.All
    entityId = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'entityId', value=0)
