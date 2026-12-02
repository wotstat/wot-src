from __future__ import absolute_import
from holiday_ops.gui.impl.lobby.helpers.sounds.video_handler import VideoStartStopHandler
from shared_utils import CONST_CONTAINER

class _PetRewardVideoStates(CONST_CONTAINER):
    GROUP = b'STATE_video_overlay'
    START = b'STATE_video_overlay_on'
    DONE = b'STATE_video_overlay_off'


class _PetRewardVideoEvents(CONST_CONTAINER):
    VIDEO_DAY_START = b'hangar_newyear_dog_reward_day_start'
    VIDEO_NIGHT_START = b'hangar_newyear_dog_reward_night_start'
    VIDEO_DONE = b'hangar_newyear_dog_reward_stop'
    VIDEO_PAUSE = b'hangar_newyear_dog_reward_pause'
    VIDEO_RESUME = b'hangar_newyear_dog_reward_resume'


class PetRewardVideoStartStopHandler(VideoStartStopHandler):
    _videoStates = _PetRewardVideoStates
    _videoSoundEvents = _PetRewardVideoEvents

    def onVideoStart(self, isDayHangar=True):
        self.onVideoStartEvent(self._videoSoundEvents.VIDEO_DAY_START if isDayHangar else self._videoSoundEvents.VIDEO_NIGHT_START)
        return
