from __future__ import absolute_import
CONFIG_NAME = b'ho_config'

class GeneralConsts(object):
    CONFIG_NAME = b'general_config'
    ATMOSPHERE_LEVEL_LIMITS = b'atmosphereLevelLimits'
    RESOURCE_CONVERTER_COEFFICIENTS = b'resourceConverterCoefficients'
    HANGAR_NAME_REROLL_TOKEN = b'hangarNameRerollToken'
    HANGAR_NAME_SET_TOKEN = b'hangarNameSetToken'
    EVENT_START_TIME = b'eventStartTime'
    EVENT_END_TIME = b'eventEndTime'
    TOKEN_EXPIRY_TIME = b'tokenExpiryTime'
    FRIEND_SERVICE_ENABLED = b'friendServiceEnabled'
    FRIEND_SERVICE_REQUEST_DELAY = b'friendServiceRequestDelay'
    MAX_NAME_TITLE_ID = b'maxNameTitleID'
    MAX_NAME_DESCRIPTION_ID = b'maxNameDescriptionID'
    SURPRISE_TOKEN = b'surpriseToken'


class CelebrityConsts(object):
    CONFIG_NAME = b'celebrity_config'
    QUEST_COUNT = b'questCount'


class MarketplaceConsts(object):
    CONFIG_NAME = b'ho_marketplace_config'
    CATEGORY_NAME = b'categoryName'
    CATEGORY_ITEMS = b'categoryItems'
    ITEM_ID = b'id'
    ITEM_PRICE = b'price'
    ITEM_ACTIONS = b'actions'
    ITEM_REWARDS = b'rewards'
    BUY_REWARDS = b'buyRewards'
    REWARD_DISCOUNT = b'discount'
    REWARD_SKIP_DUPLICATE = b'skipDuplicate'
    CHECK_PREV_HO_LEVEL = b'checkPrevHOLevel'
    ACTIONS = (
     BUY_REWARDS, CHECK_PREV_HO_LEVEL)


class BattleBonusesConsts(object):
    CONFIG_NAME = b'battle_bonuses_config'
    BATTLE_BONUSES = b'battleBonuses'
    BONUSES_SECTION = b'bonuses'
    XP_BONUSES = b'xpBonuses'
    CURRENCY_BONUSES = b'currencyBonuses'
    ALL_BONUSES_TYPES = (XP_BONUSES, CURRENCY_BONUSES)
    DEPENDENCIES = b'dependencies'
    CHOOSABLE_BONUS_NAME = b'choice'
    CHOOSABLE_BONUS_ID = b'id'
    HO_XP_FACTOR = b'hoXPFactor'
    HO_FREE_XP_FACTOR = b'hoFreeXPFactor'
    HO_TANKMEN_XP_FACTOR = b'hoTankmenXPFactor'
    HO_CREDITS_FACTOR = b'hoCreditsFactor'
    LEVEL_ERROR = b'levelError'
    VEHICLE_ERROR = b'vehicleError'
    APPLICABLE = b'applicable'


class GuestsQuestsConsts(object):
    CONFIG_NAME = b'guests_quests_config'
    GUESTS = b'guests'
    QUEST = b'quest'
    QUEST_ID = b'questID'
    QUEST_PRICE = b'price'
    QUEST_DEPENDENCIES = b'dependencies'
    QUEST_REWARDS = b'rewards'
    QUEST_BONUS = b'bonus'
    TOKENS = b'tokens'
    TOKEN = b'token'


class GiftMachineConsts(object):
    CONFIG_NAME = b'gift_machine_config'
    GIFT_MACHINE_COIN_ID = b'giftMachineCoinID'
    GIFT_MACHINE_COIN_PRICE = b'giftMachineCoinPrice'
    GIFT_MACHINE_COIN_TYPE = b'giftMachineCoinType'
    GIFT_MACHINE_DEPENDENCIES = b'dependencies'
    LEVEL_DEPENDENCY = b'level'
    TOKENS_DEPENDENCY = b'tokens'


class ObjectsConsts(object):
    CONFIG_NAME = b'objects_config'
    OBJECTS = b'objects'
    OBJECT_LEVELS = b'levels'
    OBJECT_LEVEL_ID = b'id'
    OBJECT_LEVEL_PRICE = b'price'
    OBJECT_LEVEL_POINTS = b'points'
    OBJECT_LEVEL_TOKEN = b'token'


class ResourceCollectingConsts(object):
    CONFIG_NAME = b'resource_collecting_config'
    FRIEND_RESOURCES = b'friendResources'
    COLLECTINGS = b'collectings'
    COLLECTING_ID = b'id'
    RESOURCES_COLLECTING = b'resourcesCollecting'
    RESOURCES = b'resources'
    COOLDOWN = b'cooldown'
    NOTIFY_TIMEOUT = b'notifyTimeout'
    NOTIFY_NO_FRIENDS_TIMEOUT = b'notifyNoFriendsTimeout'


class PiggyBankConsts(object):
    CONFIG_NAME = b'ho_piggy_bank_config'
    ITEMS = b'items'
    ITEM = b'item'
    ID = b'id'
    DEPENDENCIES = b'dependencies'
    TOKEN = b'token'
    REWARDS = b'rewards'


class SackOwnerConsts(object):
    CONFIG_NAME = b'ho_sack_owner_config'
    TOKEN_NAME = b'tokenName'
    LEVELS = b'levels'
    LEVEL = b'level'
    LEVEL_PRICE = b'price'
    LEVEL_LOOTBOX = b'lootboxCategory'
    LEVEL_TOYS = b'toys'
    LEVEL_TOY = b'toy'
    LEVEL_TOY_ID = b'toyID'
    LEVEL_TOY_SLOT_ID = b'slotID'
    LEVEL_BONUSES = b'bonuses'


class MasteryChallengeRewardConsts(object):
    CONFIG_NAME = b'ho_mastery_challenge_reward'
    REWARD_INFO = b'reward_info'
    PRICE = b'price'
    PURCHASABLE = b'purchasable'
