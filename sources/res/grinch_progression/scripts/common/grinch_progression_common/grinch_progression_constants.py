from __future__ import absolute_import
import constants
from enum import Enum
from constants_utils import ConstInjector

class Configs(Enum):
    GRINCH_PROGRESSION_CONFIG = b'grinch_progression_config'


class ProgressionStates(Enum):
    NOT_STARTED = b'not_started'
    FINISHED = b'finished'
    IN_PROGRESS = b'in_progress'
    OFF_CHAPTER = b'off_chapter'
    SUSPENDED = b'suspended'
    RESUME = b'resume'


class REQUEST_COOLDOWN(constants.REQUEST_COOLDOWN, ConstInjector):
    CMD_GP_OPEN_STEP = 3.0


class BATTLE_PROGRESS_CATEGORY(constants.BATTLE_PROGRESS_CATEGORY, ConstInjector):
    WR_RANDOM_QUESTS = 12
