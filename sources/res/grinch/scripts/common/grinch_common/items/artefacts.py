from __future__ import absolute_import
from items import artefacts
from items import _xml
from items.components import component_constants

class AbilityTooltipConfigReader(object):
    _TOOLTIP_CONFIG_SLOTS = (b'radius', b'duration', b'debuffDuration')

    def initTooltipsInformation(self):
        self.radius = component_constants.ZERO_INT
        self.duration = component_constants.ZERO_INT
        self.debuffDuration = component_constants.ZERO_INT
        return

    def readTooltipsConfig(self, xmlCtx, section):
        self.radius = _xml.readIntOrNone(xmlCtx, section, b'radius')
        self.duration = _xml.readIntOrNone(xmlCtx, section, b'duration')
        self.debuffDuration = _xml.readIntOrNone(xmlCtx, section, b'debuffDuration')
        return


class GrinchVisualScriptEquipment(artefacts.VisualScriptEquipment, AbilityTooltipConfigReader):
    __slots__ = (b'radius', b'duration', b'debuffDuration')

    def __init__(self):
        super(GrinchVisualScriptEquipment, self).__init__()
        self.initTooltipsInformation()
        return

    def _readConfig(self, xmlCtx, scriptSection):
        super(GrinchVisualScriptEquipment, self)._readConfig(xmlCtx, scriptSection)
        self.readTooltipsConfig(xmlCtx, scriptSection)
        return


class GrinchAimingVisualScriptEquipment(artefacts.VisualScriptEquipment, artefacts.AreaMarkerConfigReader, artefacts.ArcadeEquipmentConfigReader, AbilityTooltipConfigReader):
    __slots__ = ()

    def __init__(self):
        super(GrinchAimingVisualScriptEquipment, self).__init__()
        self.initMarkerInformation()
        self.initArcadeInformation()
        self.initTooltipsInformation()
        return

    def _readConfig(self, xmlCtx, scriptSection):
        super(GrinchAimingVisualScriptEquipment, self)._readConfig(xmlCtx, scriptSection)
        self.readMarkerConfig(xmlCtx, scriptSection)
        self.readArcadeInformation(xmlCtx, scriptSection)
        self.readTooltipsConfig(xmlCtx, scriptSection)
        return
