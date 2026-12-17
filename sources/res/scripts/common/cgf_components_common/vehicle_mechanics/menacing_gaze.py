from __future__ import absolute_import
import CGF
from cgf_script.registration import ComponentProperty
MENACING_GAZE_RADAR_LAYER_KEY = b'menacingGazeRadarLayer'

class MenacingGazeControllerDescriptor(object):
    category = b'Vehicle Mechanics'
    editorTitle = b'Menacing Gaze Controller'
    domain = CGF.Domain.All
    stateController = ComponentProperty(CGF.PropertyType.Link, editorName=b'State Controller', value=CGF.GameObject)
