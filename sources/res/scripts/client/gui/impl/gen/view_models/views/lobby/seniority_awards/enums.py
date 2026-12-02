from enum import Enum

class ShopOnOpenState(Enum):
    AVAILABLE = b'available'
    NOT_AVAILABLE = b'notAvailable'
    DISABLED = b'disabled'
