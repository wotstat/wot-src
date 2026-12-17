from __future__ import absolute_import
import CGF
from cgf_script.registration import ComponentProperty

class LSAoEHitPointFXComponentDescriptor(object):
    category = b'Last Stand'
    editorTitle = b'LS AoE HitPoint FX'
    domain = CGF.Domain.All
    isRadiusBoostProperty = ComponentProperty(type=CGF.PropertyType.Bool, editorName=b'Is Radius Boost', value=False)
