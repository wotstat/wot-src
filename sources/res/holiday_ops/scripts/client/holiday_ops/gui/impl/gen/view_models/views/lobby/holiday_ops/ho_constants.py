from enum import Enum
from frameworks.wulf import ViewModel

class CollectionName(Enum):
    UNDEFINED = b'undefined'
    NEWYEAR = b'NewYear'
    CHRISTMAS = b'Christmas'
    FAIRYTALE = b'Fairytale'
    ORIENTAL = b'Oriental'
    SOVIET = b'soviet'
    TRADITIONALWESTERN = b'traditionalWestern'
    MODERNWESTERN = b'modernWestern'
    ASIAN = b'asian'
    MEGA = b'Mega'
    GIFTSYSTEM = b'GiftSystem'
    CAT = b'Cat'
    ATM = b'Atm'
    GIFT2 = b'Gift2'
    BRO = b'Bro'
    DOG = b'Dog'
    SURPRISE = b'Surprise'


class Resource(Enum):
    CRYSTAL = b'ny_crystal'
    EMERALD = b'ny_emerald'
    AMBER = b'ny_amber'
    IRON = b'ny_iron'
    ANYRESOURCE = b'anyResource'


class EconomicBonus(Enum):
    XP = b'xpFactor'
    TANKMENXP = b'tankmenXPFactor'
    FREEXP = b'freeXPFactor'
    CREDITS = b'creditsFactor'


class RewardKit(Enum):
    NEWYEAR = b'NewYear'
    CHRISTMAS = b'Christmas'
    FAIRYTALE = b'Fairytale'
    ORIENTAL = b'Oriental'


class BundleType(Enum):
    LEVEL1 = b'level1'
    LEVEL2 = b'level2'
    LEVEL3 = b'level3'
    LEVEL4 = b'level4'
    LEVEL5 = b'level5'


class LevelState(Enum):
    ZERO = b'zero'
    NUMBER = b'number'
    DEFAULT = b'default'


class ButtonActionType(Enum):
    UNDEFINED = b'undefined'
    TOEVENT = b'toEvent'
    TOSACKOWNER = b'toSackOwner'
    TOMARKERTPLACE = b'toMarkertplace'
    TOGIFTMACHINE = b'toGiftmachine'
    TOREWARDS = b'toRewards'


class LootboxSystemReward(Enum):
    HOTOYS = b'ho27Toys'


class PluginPath(Enum):
    BACKGROUND = b'coui://holiday_ops/gui/gameface/_dist/production/mono/plugins/holiday_ops/umg_winback_intro_background/umg_winback_intro_background.js'
    DAILYQUESTS = b'coui://holiday_ops/gui/gameface/_dist/production/mono/plugins/holiday_ops/umg_winback_intro_daily_quests/umg_winback_intro_daily_quests.js'
    INFOPAGE = b'coui://holiday_ops/gui/gameface/_dist/production/mono/plugins/holiday_ops/umg_info_page_standard_info_block/umg_info_page_standard_info_block.js'
    LOOTBOXSYSTEM = b'coui://holiday_ops/gui/gameface/_dist/production/mono/plugins/holiday_ops/lootbox_system/lootbox_system.js'


class HoConstants(ViewModel):
    __slots__ = ()

    def __init__(self, properties=0, commands=0):
        super(HoConstants, self).__init__(properties=properties, commands=commands)
        return

    def _initialize(self):
        super(HoConstants, self)._initialize()
        return
