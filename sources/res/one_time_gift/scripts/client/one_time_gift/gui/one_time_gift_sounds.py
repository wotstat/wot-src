from __future__ import absolute_import
from shared_utils import CONST_CONTAINER
from sound_gui_manager import CommonSoundSpaceSettings

class Sounds(CONST_CONTAINER):
    OVERLAY_SPACE_NAME = b'one_time_gift_overlay'
    OVERLAY_HANGAR_GENERAL = b'STATE_overlay_hangar_general'
    OVERLAY_HANGAR_GENERAL_ON = b'STATE_overlay_hangar_general_on'
    OVERLAY_HANGAR_GENERAL_OFF = b'STATE_overlay_hangar_general_off'


ONE_TIME_GIFT_OVERLAY_SOUND_SPACE = CommonSoundSpaceSettings(name=Sounds.OVERLAY_SPACE_NAME, entranceStates={(Sounds.OVERLAY_HANGAR_GENERAL): (Sounds.OVERLAY_HANGAR_GENERAL_ON)}, exitStates={(Sounds.OVERLAY_HANGAR_GENERAL): (Sounds.OVERLAY_HANGAR_GENERAL_OFF)}, persistentSounds=(), stoppableSounds=(), priorities=(), autoStart=True)
