from enum import Enum

class MissionTypeEnum(Enum):
    RANDOM = b'random'
    CARRIER = b'carrier'
    DEFENDER = b'defender'
    ASSAULT = b'assault'


class VehicleRole(Enum):
    CARRIER = b'carrier'
    SUPPORT = b'support'
    ASSAULT = b'assault'


class RewardRarity(Enum):
    COMMON = b'common'
    RARE = b'rare'
    EPIC = b'epic'


class RewardState(Enum):
    NOTAVAILABLE = b'notAvailable'
    AVAILABLE = b'available'
    CLAIMED = b'claimed'


class HintState(Enum):
    NONE = b'none'
    VEHICLE = b'vehicle'
    COINS = b'coins'
    BATTLE = b'battle'
    MOVE = b'move'
    MISSIONS = b'missions'
    FINISH = b'finish'
