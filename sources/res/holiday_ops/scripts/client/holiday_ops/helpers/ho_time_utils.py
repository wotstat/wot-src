from __future__ import absolute_import
import BigWorld
from helpers.time_utils import getServerUTCTime, ONE_DAY

def getServerGameDay():
    return int(getServerUTCTime() - getStartOfNewGameDayOffset()) // ONE_DAY


def getStartOfNewGameDayOffset():
    regionalSettings = BigWorld.player().serverSettings[b'regional_settings']
    dayStartOffset = 0
    if b'starting_time_of_a_new_game_day' in regionalSettings:
        dayStartOffset = regionalSettings[b'starting_time_of_a_new_game_day']
    return dayStartOffset
