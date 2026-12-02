from __future__ import absolute_import
import CGF
from cgf_script.registration import registerModule
from holiday_ops.cgf_components.lobby_customization_components import LobbyCustomizableObjectsSystem, NySlotComponent, HangEffectsOwner, GraphicsPreferenceComponent, NyToyInfoComponent, AppearanceDelayComponent

@registerModule
class HolidayOpsModule(object):
    name = b'HolidayOps Module'
    desc = b'All systems for HolidayOps'
    group = b'HolidayOps'
    systems = [
     CGF.RegisterSystem(LobbyCustomizableObjectsSystem, domain=CGF.Domain.ClientEditor)]
    components = [
     NySlotComponent, 
     HangEffectsOwner, 
     GraphicsPreferenceComponent, 
     NyToyInfoComponent, 
     AppearanceDelayComponent]
