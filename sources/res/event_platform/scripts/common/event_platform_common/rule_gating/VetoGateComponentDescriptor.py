from __future__ import absolute_import
import CGF
from cgf_script.registration import ComponentProperty

class VetoGateComponentDescriptor(object):
    category = b'RuleGating'
    editorTitle = b'VetoGateComponent'
    domain = CGF.Domain.All
    vetoes = ComponentProperty(type=CGF.PropertyType.StringList, editorName=b'vetoes', value=[])
    vetoCount = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'vetoCount', value=0)
