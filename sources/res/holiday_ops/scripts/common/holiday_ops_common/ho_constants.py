from __future__ import absolute_import
import typing, enum
from future.utils import viewitems
from past.builtins import basestring
import constants
from constants_utils import ConstInjector
from soft_exception import SoftException
if typing.TYPE_CHECKING:
    from typing import Optional, Tuple, Union
_CURRENT_YEAR = 27
CURRENT_EVENT_NAME = str(_CURRENT_YEAR)
_FIRST_ARCHIVE_YEAR = 18
_LAST_ARCHIVE_YEAR = _CURRENT_YEAR - 1
CEIL_EPSILON = 1e-09

class RewardKitSettings(object):
    NEW_YEAR = b'NewYear'
    CHRISTMAS = b'Christmas'
    FAIRYTALE = b'Fairytale'
    ORIENTAL = b'Oriental'


class YEARS(object):
    ARCHIVE = tuple(range(_FIRST_ARCHIVE_YEAR, _LAST_ARCHIVE_YEAR + 1))

    @staticmethod
    def getYearNumFromYearStr(yearStr):
        return int(yearStr[-2:])

    @staticmethod
    def getYearStrFromYearNum(yearNum):
        return (b'ho{}').format(yearNum)

    @staticmethod
    def getFullYearNumFromYearStr(yearStr):
        return 2000 + YEARS.getYearNumFromYearStr(yearStr)


setattr(YEARS, (b'YEAR{}').format(_CURRENT_YEAR), _CURRENT_YEAR)

class YEARS_INFO(object):
    FIRST_YEAR = _CURRENT_YEAR
    CURRENT_YEAR = _CURRENT_YEAR
    CURRENT_YEAR_STR = YEARS.getYearStrFromYearNum(CURRENT_YEAR)
    YearType = typing.Union[str, int]
    _COLLECTION_KEY_BY_YEAR = {CURRENT_YEAR: ((b'ho{}Toys').format(CURRENT_YEAR))}
    _TOY_COLLECTION_BYTES_BY_YEAR = {CURRENT_YEAR: 27}
    _TOY_COLLECTION_OFFSETS = None

    @staticmethod
    def convertYearToNum(year):
        if isinstance(year, str):
            year = YEARS.getYearNumFromYearStr(year)
        return year

    @staticmethod
    def getToyCollectionBytesForYear(year):
        year = YEARS_INFO.convertYearToNum(year)
        return YEARS_INFO._TOY_COLLECTION_BYTES_BY_YEAR[year]

    @classmethod
    def getToyCollectionMaxToyID(cls, year):
        return cls.getToyCollectionBytesForYear(year) * 8 - 1

    @staticmethod
    def allYearsDecreasingIter():
        for year in range(YEARS_INFO.CURRENT_YEAR, YEARS_INFO.FIRST_YEAR - 1, -1):
            yield year

        return

    @staticmethod
    def archiveYearsDecreasingIter():
        for year in sorted(YEARS.ARCHIVE, reverse=True):
            yield year

        return

    @staticmethod
    def _checkCorrectYearNum(year):
        return YEARS_INFO.FIRST_YEAR <= year <= YEARS_INFO.CURRENT_YEAR

    @staticmethod
    def getToyCollectionOffsetForYear(year):
        if YEARS_INFO._TOY_COLLECTION_OFFSETS is None:
            YEARS_INFO._initToyCollectionOffsets()
        year = YEARS_INFO.convertYearToNum(year)
        return YEARS_INFO._TOY_COLLECTION_OFFSETS[year]

    @staticmethod
    def getCollectionKeyForYear(year):
        return YEARS_INFO._COLLECTION_KEY_BY_YEAR[year]

    @staticmethod
    def _initToyCollectionOffsets():
        YEARS_INFO._TOY_COLLECTION_OFFSETS = {}
        offset = 0
        for year in YEARS_INFO.allYearsDecreasingIter():
            YEARS_INFO._TOY_COLLECTION_OFFSETS[year] = offset
            offset += YEARS_INFO.getToyCollectionBytesForYear(year)

        return


COLLECTION_SLOTS_XML_PATH = (b'holiday_ops/scripts/item_defs/ho{}/slots.xml').format(YEARS_INFO.CURRENT_YEAR)
VARIADIC_DISCOUNTS_XML_PATH = (b'holiday_ops/scripts/item_defs/ho{}/variadic_discounts.xml').format(YEARS_INFO.CURRENT_YEAR)
TOKEN_VARIADIC_DISCOUNT_PREFIX = b'ho:vd'
HO_QUEST_GROUP_ID = (b'ho{}:groupQuest').format(YEARS_INFO.CURRENT_YEAR)
HO_TOY_TEMPLATE = b'ho{}Toy'
ALL_HO_TOYS_COLLECTIONS = [(b'ho{}Toys').format(_CURRENT_YEAR)]
LEVEL_REWARD_ID_TEMPLATE = b'ho:level:{}'
RANDOM_TYPE = b'random'
CURRENT_YEAR_BADGE_ID = 253
PREVIOUS_YEARS_BADGE_IDS = (86, 100, 107, 128, 141, 172, 224)

class CurrentHOConstants(object):
    TOYS = (b'ho{}Toys').format(YEARS_INFO.CURRENT_YEAR)
    TOY_BONUS = HO_TOY_TEMPLATE.format(YEARS_INFO.CURRENT_YEAR)
    PDATA_KEY = b'holidayOps'
    ARCHIVE_PDATA_KEY = b'holidayOpsArchive'
    ARCHIVE_YEAR_KEY = b'holidayOps{}'


class CustomizationObjects(object):
    FIR = b'Fir'
    FAIR = b'Fair'
    INSTALLATION = b'Installation'
    ALL = (
     FIR, FAIR, INSTALLATION)
    WITH_RANDOM = (RANDOM_TYPE,) + ALL


class FriendCustomizationObjects(object):
    FIR = b'FriendFir'
    FAIR = b'FriendFair'
    INSTALLATION = b'FriendInstallation'
    ALL = (
     FIR, FAIR, INSTALLATION)
    WITH_RANDOM = (RANDOM_TYPE,) + ALL


TOY_OBJECTS_IDS_BY_NAME = {name: idx for idx, name in enumerate(CustomizationObjects.ALL)}

def _makeATMRewardFullName(name):
    return (b'ho_{}').format(name)


def _makeATMRewardUnlockToken(name):
    return (b'ho:{}_unlock').format(name)


class HOATMReward(object):

    class ShortName(object):
        SACK_OWNER = b'sack_owner'
        MARKETPLACE = b'marketplace'

    SACK_OWNER = _makeATMRewardFullName(ShortName.SACK_OWNER)
    MARKETPLACE = _makeATMRewardFullName(ShortName.MARKETPLACE)
    SACK_OWNER_TOKEN = _makeATMRewardUnlockToken(ShortName.SACK_OWNER)
    MARKETPLACE_TOKEN = _makeATMRewardUnlockToken(ShortName.MARKETPLACE)


class ToyTypes(object):
    ATTRACTION = b'attraction'
    BALL = b'ball'
    DECORATION = b'decoration'
    EXPOSITION = b'exposition'
    FLOOR = b'floor'
    GARLAND = b'garland'
    GARLAND_FIR = b'garland_fir'
    GARLAND_FAIR = b'garland_fair'
    GARLAND_INSTALLATION = b'garland_installation'
    GROUND_LIGHT = b'ground_light'
    KIOSK = b'kiosk'
    KITCHEN = b'kitchen'
    PAVILION = b'pavilion'
    PYRO = b'pyro'
    SCULPTURE = b'sculpture'
    SCULPTURE_LIGHT = b'sculpture_light'
    SNOW_ITEM = b'snow_item'
    TABLE = b'table'
    TENT = b'tent'
    TOP = b'top'
    TREES = b'trees'
    COLOR_FIR = b'color_fir'
    CASTLE = b'castle'
    AIR_BALLOON = b'air_balloon'
    BRIDGE = b'bridge'
    FERRIS_WHEEL = b'ferris_wheel'
    MEGA_FIR = b'mega_fir'
    MEGA_ILLUMINATION = b'mega_illumination'
    MEGA_INSTALLATION = b'mega_installation'
    MEGA_TABLEFUL = b'mega_tableful'
    SACK_OWNER_TOY = b'sack_owner_toy'
    SACK_OWNER_BOWL = b'sack_owner_bowl'
    SACK_OWNER_HOUSE = b'sack_owner_house'
    SACK_OWNER_HAT = b'sack_owner_hat'
    USUAL_TYPES = (
     TOP, GARLAND_FIR, BALL, FLOOR, COLOR_FIR,
     PAVILION, KITCHEN, GARLAND_FAIR, ATTRACTION, EXPOSITION,
     SCULPTURE, SCULPTURE_LIGHT, GARLAND_INSTALLATION, PYRO, KIOSK)
    MEGA = ()
    SACK_OWNER = (
     SACK_OWNER_BOWL,
     SACK_OWNER_TOY,
     SACK_OWNER_HAT,
     SACK_OWNER_HOUSE)
    ALL = USUAL_TYPES + MEGA + SACK_OWNER


MEGA_TOY_TYPES = ToyTypes.MEGA
TOY_USUAL_TYPES = ToyTypes.USUAL_TYPES
SACK_OWNER_TOY_TYPES = ToyTypes.SACK_OWNER
TOY_TYPES = ToyTypes.ALL
TOY_TYPE_IDS_BY_NAME = {name: idx for idx, name in enumerate(TOY_TYPES)}
TOY_TYPES_WITH_RANDOM = (RANDOM_TYPE,) + TOY_TYPES

class ToyDropSources(object):
    SACK_OWNER = b'sack_owner'
    BIG_BOXES = b'big_boxes'
    GUEST = b'guest'
    CUSTOMIZATION_OBJECTS = b'customization_objects'
    ADVENT_CALENDAR = b'advent_calendar'
    ALL = (
     SACK_OWNER, BIG_BOXES, GUEST, CUSTOMIZATION_OBJECTS, ADVENT_CALENDAR)


RANDOM_VALUE = -1
INVALID_TOY_ID = -1

class EVENT_STATE(object):
    NOT_STARTED = b'not_started'
    IN_PROGRESS = b'in_progress'
    SUSPENDED = b'suspended'
    FINISHED = b'finished'
    ENABLED = (
     IN_PROGRESS, SUSPENDED)
    ALL = (NOT_STARTED, IN_PROGRESS, SUSPENDED, FINISHED)


MAX_ATMOSPHERE_LVL = 10
MIN_ATMOSPHERE_LVL = 1
MIN_TANK_SLOTS_LVL = 5
MAX_COLLECTION_LEVEL = 5
HO_BRANCH_MIN_LEVEL = 5
HO_BRANCH_MAX_LEVEL = 10
OBJECT_MIN_LEVEL = 0
OBJECT_MAX_LEVEL = 10
DEFAULT_OBJECT_UNLOCK_LEVEL = 1
GUEST_QUEST_DEFAULT_INDEX = -1
TOY_TYPES_BY_OBJECT = {(CustomizationObjects.FIR): (
                              ToyTypes.TOP,
                              ToyTypes.GARLAND_FIR,
                              ToyTypes.BALL,
                              ToyTypes.FLOOR,
                              ToyTypes.COLOR_FIR), 
   (CustomizationObjects.FAIR): (
                               ToyTypes.PAVILION,
                               ToyTypes.KITCHEN,
                               ToyTypes.GARLAND_FAIR,
                               ToyTypes.KIOSK,
                               ToyTypes.EXPOSITION), 
   (CustomizationObjects.INSTALLATION): (
                                       ToyTypes.SCULPTURE,
                                       ToyTypes.SCULPTURE_LIGHT,
                                       ToyTypes.GARLAND_INSTALLATION,
                                       ToyTypes.PYRO,
                                       ToyTypes.ATTRACTION)}

def getObjectByType(slotType):
    for custObject, typeList in viewitems(TOY_TYPES_BY_OBJECT):
        if slotType in typeList:
            return custObject

    raise SoftException(b'Incorrect slotType', slotType)
    return


TOY_TYPES_BY_FRIEND_OBJECT = {(FriendCustomizationObjects.FIR): (
                                    ToyTypes.TOP,
                                    ToyTypes.GARLAND_FIR,
                                    ToyTypes.BALL,
                                    ToyTypes.FLOOR,
                                    ToyTypes.COLOR_FIR), 
   (FriendCustomizationObjects.FAIR): (
                                     ToyTypes.PAVILION,
                                     ToyTypes.KITCHEN,
                                     ToyTypes.GARLAND_FAIR,
                                     ToyTypes.KIOSK,
                                     ToyTypes.EXPOSITION), 
   (FriendCustomizationObjects.INSTALLATION): (
                                             ToyTypes.SCULPTURE,
                                             ToyTypes.SCULPTURE_LIGHT,
                                             ToyTypes.GARLAND_INSTALLATION,
                                             ToyTypes.PYRO,
                                             ToyTypes.ATTRACTION)}
SACK_OWNER_CUSTOMIZATION_SLOT_GROUP = (
 ToyTypes.SACK_OWNER_BOWL,
 ToyTypes.SACK_OWNER_TOY,
 ToyTypes.SACK_OWNER_HAT,
 ToyTypes.SACK_OWNER_HOUSE)
TOY_TYPES_BY_OBJECT_WITH_RANDOM = dict(TOY_TYPES_BY_OBJECT, **{RANDOM_TYPE: (
               RANDOM_TYPE,)})
FRIEND_CUSTOMIZATION_OBJECTS_MAP = {(FriendCustomizationObjects.FIR): (CustomizationObjects.FIR), 
   (FriendCustomizationObjects.FAIR): (CustomizationObjects.FAIR), 
   (FriendCustomizationObjects.INSTALLATION): (CustomizationObjects.INSTALLATION)}
DEFAULT_XP_BONUS_CHOICE = 0

class TOY_SEEN_MASK(object):
    NONE = 0
    INVENTORY = 1
    COLLECTION = 16
    ANY = INVENTORY | COLLECTION


INV_TOYS_DEFAULT_VALUE = (
 0, 0, 0)

class CelebrityBattleQuestTypes(object):
    SKILL = b'1'
    DILIGENCE = b'2'


class CelebrityQuestTokenParts(object):
    PREFIX = b'ho_clbty'
    MARATHON_PREFIX = b'ho_mrthn_clbty'
    MARATHON_MASTERY_PREFIX = b'ho_mrthn_clbty_mastery'
    SEPARATOR = b':'
    DIGIT_SEPARATOR = b'_'
    TYPE = b'type'
    QUEST = b'quest'
    DAY = b'day'
    STYLE = b'style'
    DECAL = b'decal'
    INSCRIPTION = b'inscription'
    COMMANDER = b'commander'
    SEAL = b'seal'
    FULL_SEAL = b'full_seal'
    SEAL_TOKEN = b'ho_clbty:seal'
    FULL_SEAL_TOKEN = b'ho_clbty:full_seal'
    REROLL = b'reroll'
    REROLL_TOKEN = b'ho_clbty:reroll'
    REWARD = b'reward'
    FULL_REWARD = b'full_reward'
    REWARDS = (
     REWARD, FULL_REWARD)
    QUEST_TYPES = (DAY, TYPE, QUEST)
    QUEST_IDS = (QUEST,) + REWARDS

    @classmethod
    def isCelebrityFullQuestID(cls, fullQuestID):
        parts = cls.__splitQuestID(fullQuestID)
        if parts is None:
            return False
        else:
            questPrefix, questType, questID = parts
            return questPrefix == cls.PREFIX and questType.startswith(cls.TYPE) and questID.startswith(cls.QUEST)

    @classmethod
    def isDayQuestID(cls, questID):
        qType, _ = cls.getFullQuestInfo(questID)
        return qType == cls.DAY

    @classmethod
    def makeQuestID(cls, *args):
        return cls.SEPARATOR.join((cls.PREFIX,) + args)

    @classmethod
    def makeQuestIDFromDigits(cls, typeNum, questNum):
        typeStr = b'%s%s%s' % (cls.TYPE, cls.DIGIT_SEPARATOR, typeNum)
        numStr = b'%s%s%s' % (cls.QUEST, cls.DIGIT_SEPARATOR, questNum)
        return cls.makeQuestID(typeStr, numStr)

    @classmethod
    def makeQuestRerollToken(cls, questInfo):
        return cls.makeQuestID(cls.REROLL, questInfo)

    @classmethod
    def makeQuestIDFromFullQuestID(cls, fullQuestID):
        parts = cls.__splitQuestID(fullQuestID)
        if parts is None:
            return
        else:
            _, questType, questID = parts
            return cls.makeQuestID(questType, questID)

    @classmethod
    def makeRewardsQuestIDFromFullQuestID(cls, fullQuestID, fullReward=False):
        parts = cls.__splitQuestID(fullQuestID)
        if parts is None:
            return
        else:
            _, _, questInfo = parts
            questInfo = questInfo.split(b'_')
            day = (b'_').join((cls.DAY, str(questInfo[-1])))
            return cls.makeQuestID(day, cls.FULL_REWARD if fullReward else cls.REWARD)

    @classmethod
    def makeUpcomingRewardsQuestID(cls, dayNum, fullReward=False):
        day = (b'_').join((cls.DAY, str(dayNum)))
        return cls.makeQuestID(day, cls.FULL_REWARD if fullReward else cls.REWARD)

    @classmethod
    def makeRewardsQuestIDFromQuestID(cls, questID, tokens):
        celebrityTokens = [k for k in tokens if cls.isCelebrityFullQuestID(k)]
        parts = cls.__splitQuestID(questID, 3)
        if parts is None:
            return b''
        else:
            _, _, battleQuestID = parts
            for fullQuestToken in celebrityTokens:
                parts = cls.__splitQuestID(fullQuestToken)
                _, _, questID = parts
                if battleQuestID == questID:
                    return cls.makeQuestID(questID, cls.REWARD)

            return b''

    @classmethod
    def makeQuestRerollTokenByFullQuestID(cls, fullQuestID):
        parts = cls.__splitQuestID(fullQuestID)
        if parts is None:
            return
        else:
            return cls.makeQuestRerollToken(parts[-1])

    @classmethod
    def getTypeFromFullQuestID(cls, fullQuestID):
        parts = cls.__splitQuestID(fullQuestID)
        if parts is None:
            return
        else:
            _, questType, _ = parts
            return questType

    @classmethod
    def getFullQuestIDSortKey(cls, qID):
        qType, qNum = cls.getFullQuestOrderInfo(qID)
        _, qTypenumber = cls.getTypeFromFullQuestID(qID).split(b'_')
        if qType not in cls.QUEST_TYPES:
            return (len(cls.QUEST_TYPES), 0, 0)
        return (
         cls.QUEST_TYPES.index(qType),
         qNum,
         qTypenumber)

    @classmethod
    def getFullQuestOrderInfo(cls, fullQuestID):
        qType, qData = cls.getFullQuestInfo(fullQuestID)
        return (qType, (int(qData) if qData.isdigit() else 0) if qType in cls.QUEST_TYPES else -1)

    @classmethod
    def getFullQuestInfo(cls, questID):
        parts = cls.__splitQuestID(questID)
        if parts is None:
            return (b'', b'')
        else:
            questInfo = parts[-1].split(b'_')
            if len(questInfo) == 2:
                return questInfo
            return (b'', b'')

    @classmethod
    def isBattleQuestID(cls, questID):
        parts = cls.__splitQuestID(questID, 3)
        if parts is None:
            return False
        else:
            questInfo = parts[-1].split(b'_')
            if len(questInfo) != 2:
                return False
            return questInfo[0] == cls.QUEST

    @classmethod
    def isRewardQuestID(cls, questID):
        parts = cls.__splitQuestID(questID)
        if parts is None:
            return False
        else:
            questPrefix, _, questInfo = parts
            return questPrefix == cls.PREFIX and any(questInfo.startswith(reward) for reward in cls.REWARDS)

    @classmethod
    def isRerollQuestsID(cls, questID):
        parts = cls.__splitQuestID(questID, partsCount=3)
        if parts is None:
            return False
        else:
            questPrefix, questInfo, questType = parts
            questInfo = questInfo.split(b'_')[0]
            return questPrefix == cls.PREFIX and questInfo in cls.QUEST_TYPES and questType.startswith(cls.REROLL)

    @classmethod
    def __splitQuestID(cls, questID, partsCount=3):
        if not isinstance(questID, basestring):
            return None
        else:
            parts = tuple(str(questID).split(cls.SEPARATOR))
            if len(parts) != partsCount or parts[0] != cls.PREFIX:
                return None
            return parts


class HO_LOGS(object):

    @classmethod
    def makeLogValueForXPBonusChoiceID(cls, choiceID):
        return choiceID + 1


class HOCurrency(object):
    CRYSTAL = b'ny_crystal'
    EMERALD = b'ny_emerald'
    AMBER = b'ny_amber'
    IRON = b'ny_iron'
    ALL = (
     CRYSTAL, EMERALD, AMBER, IRON)


HO_CURRENCY_NAME_TO_IDX = {key: idx for idx, key in enumerate(HOCurrency.ALL)}
HO_CURRENCY_IDX_TO_NAME = {idx: key for key, idx in viewitems(HO_CURRENCY_NAME_TO_IDX)}

class HOFriendServiceDataTokens(object):
    CELEBRITY_QUEST_COMPLETED = CelebrityQuestTokenParts.SEAL_TOKEN
    HO_PIGGY_BANK_RESOURCE_COLLECTING = b'ho_piggy_bank_resource_collecting'
    GUEST_A_QUEST_COMPLETED = b'guest_A_quest_complete'
    GUEST_QUESTS = (
     GUEST_A_QUEST_COMPLETED,)
    SACK_OWNER_UNLOCK = b'ho:sack_owner_unlock'
    UNLOCKS = (
     SACK_OWNER_UNLOCK,)
    GUEST_A_QUEST_DECORATION_1 = b'ho:guest_A:decoration:1'
    GUEST_A_QUEST_DECORATION_2 = b'ho:guest_A:decoration:2'
    GUEST_A_QUEST_DECORATION_3 = b'ho:guest_A:decoration:3'
    GUEST_A_QUEST_DECORATION_4 = b'ho:guest_A:decoration:4'
    GUEST_A_QUEST_DECORATION_5 = b'ho:guest_A:decoration:5'
    GUEST_A_DECORATIONS = (
     GUEST_A_QUEST_DECORATION_1, GUEST_A_QUEST_DECORATION_2, GUEST_A_QUEST_DECORATION_3,
     GUEST_A_QUEST_DECORATION_4, GUEST_A_QUEST_DECORATION_5)
    HANGAR_DECORATION_FIR = b'ho:deco:fir'
    HANGAR_DECORATION_FAIR = b'ho:deco:fair'
    HANGAR_DECORATION_INSTALLATION = b'ho:deco:installation'
    HANGAR_DECORATIONS = (
     HANGAR_DECORATION_FIR, HANGAR_DECORATION_FAIR, HANGAR_DECORATION_INSTALLATION)
    GUEST_A_QUEST_ANIM_1 = b'ho:guest_A:anim:1'
    GUEST_A_QUEST_ANIM_2 = b'ho:guest_A:anim:2'
    GUEST_A_QUEST_ANIM_3 = b'ho:guest_A:anim:3'
    GUEST_A_QUEST_STORY_1 = b'ho:guest_A:story:1'
    GUEST_ANIMS = (
     GUEST_A_QUEST_ANIM_1, GUEST_A_QUEST_ANIM_2, GUEST_A_QUEST_ANIM_3)
    ALL = (
     CELEBRITY_QUEST_COMPLETED, HO_PIGGY_BANK_RESOURCE_COLLECTING, GUEST_A_QUEST_STORY_1) + GUEST_QUESTS + UNLOCKS + GUEST_A_DECORATIONS + HANGAR_DECORATIONS + GUEST_ANIMS
    ALL_DECORATIONS = HANGAR_DECORATIONS + GUEST_A_DECORATIONS


class SackLootBox(object):
    TYPE = b'hoSack'
    LEVEL_1 = b'hoSackLevel1'
    LEVEL_2 = b'hoSackLevel2'
    LEVEL_3 = b'hoSackLevel3'
    LEVEL_4 = b'hoSackLevel4'
    LEVEL_5 = b'hoSackLevel5'
    ALL = (
     LEVEL_1, LEVEL_2, LEVEL_3, LEVEL_4, LEVEL_5)


SACK_CATEGORY_TO_LEVEL = {key: idx for idx, key in enumerate(SackLootBox.ALL, start=1)}
SACK_LEVEL_TO_CATEGORY = {key: idx for idx, key in viewitems(SACK_CATEGORY_TO_LEVEL)}
PET_TOKEN = b'ho:pet_obtained'
PET_TOKEN_LIFETIME = 24 * 39
MASTERY_CHALLENGE_REWARD_TOKEN = b'ho:mastery_challenge_reward'
MASTERY_CHALLENGE_REWARD_RECEIVED_TOKEN = b'ho:mastery_challenge_reward_received'
MASTERY_CHALLENGE_DISCOUNT_TOKEN = b'ho:mastery_discount_reward:'

class BATTLE_PROGRESS_CATEGORY(constants.BATTLE_PROGRESS_CATEGORY, ConstInjector):
    HO_CHALLENGE = 11


class CURRENCY_RECORDS(object):
    CREDITS = b'holidayOpsCredits'
    CREDITS_FACTOR = b'holidayOpsCreditsFactor'
    FREE_XP = b'holidayOpsFreeXp'
    FREE_XP_FACTOR = b'holidayOpsFreeXpFactor'
    XP = b'holidayOpsXp'
    XP_FACTOR = b'holidayOpsXpFactor'


class EntrypointState(enum.IntEnum):
    PRE_BATTLES = 0
    OPEN = 1
    POST_BATTLES = 2
    UNAVAILABLE = 3
