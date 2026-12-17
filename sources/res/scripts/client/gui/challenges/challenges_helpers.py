from __future__ import absolute_import
from enum import Enum, unique
from account_helpers import AccountSettings
from account_helpers.AccountSettings import ChallengesMissions
from gui import GUI_SETTINGS
from gui.impl import backport
from gui.impl.gen import R
from helpers import dependency, time_utils
from skeletons.gui.challenges import IChallengesController
TIME_BEFORE_END_OF_EXPIRATION = time_utils.ONE_DAY + time_utils.ONE_MINUTE

@unique
class ChallengeBonusTypes(Enum):
    VEHICLE = b'vehicle'
    ATTACHMENTS_SET = b'attachments_set'
    STYLE_3D = b'style_3d'
    STYLE_2D = b'style_2d'
    CREW_MEMBER = b'crew_member'
    IMPROVED_EQUIPMENT = b'improved_equipment'
    GOLD = b'gold'
    CREDITS = b'credits'
    CRYSTAL = b'crystal'
    FREE_XP = b'freeXP'
    EQUIP_COIN = b'equipCoin'

    @classmethod
    def hasValue(cls, value):
        return value in cls._value2member_map_


def getSettings(settingName, defaultValue=None):
    settings = AccountSettings.getSettings(ChallengesMissions.SETTINGS)
    return settings.get(settingName, defaultValue)


def setSettings(settingName, value):
    settings = AccountSettings.getSettings(ChallengesMissions.SETTINGS)
    settings[settingName] = value
    AccountSettings.setSettings(ChallengesMissions.SETTINGS, settings)
    return


def setVisitedChallenge(challengeID):
    settings = AccountSettings.getSettings(ChallengesMissions.SETTINGS)
    settings[ChallengesMissions.VISITED_CHALLENGES].add(challengeID)
    AccountSettings.setSettings(ChallengesMissions.SETTINGS, settings)
    return


def getChallengesInfoUrl():
    return (b'').join((GUI_SETTINGS.baseUrls[b'webBridgeRootURL'], GUI_SETTINGS.challenges[b'info']))


@dependency.replace_none_kwargs(challenges=IChallengesController)
def getChallengeAccessTokenRewardText(tokenID, challenges=None):
    challengeName = backport.text(R.strings.user_missions.hub.challenge_missions.name.default())
    challenge = challenges.getChallenge(int(tokenID.split(b':')[-1]))
    if challenge is not None:
        challengeName = challenge.name
    return backport.text(R.strings.system_messages.challenges.accessToken.received(), challengeName=challengeName)
