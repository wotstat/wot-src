from __future__ import absolute_import
from enum import Enum
from holiday_ops.gui.ho_constants import EnvironmentState
FEATURE = b'holiday_ops_2027'

class HOObjects(str, Enum):
    TOWER = b'tower'


class HOLogActions(str, Enum):
    CLICK = b'click'


class HOEnvironmentStates(str, Enum):
    DAY = b'day'
    NIGHT = b'night'


class HOParentScreens(str, Enum):
    HANGAR = b'hangar'


ENVIRONMENT_STATE_MAPPING = {(EnvironmentState.DAY): (HOEnvironmentStates.DAY), 
   (EnvironmentState.NIGHT): (HOEnvironmentStates.NIGHT)}
