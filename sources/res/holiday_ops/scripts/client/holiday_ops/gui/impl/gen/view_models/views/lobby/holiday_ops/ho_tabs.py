from enum import Enum
from frameworks.wulf import ViewModel

class ChallengeViewTabs(Enum):
    TOURNAMENT = b'tournament'
    TOURNAMENTCOMPLETED = b'tournamentCompleted'
    GUESTA = b'guestA'
    HEADQUARTERS = b'headquarters'
    SACKOWNER = b'sackOwner'


class GladeViewTabs(Enum):
    TOWN = b'Town'
    FIR = b'Fir'
    FAIR = b'Fair'
    INSTALLATION = b'Installation'
    RESOURCES = b'Resources'


class FriendGladeViewTabs(Enum):
    TOWN = b'FriendTown'
    FIR = b'FriendFir'
    FAIR = b'FriendFair'
    INSTALLATION = b'FriendInstallation'
    RESOURCES = b'FriendResources'


class HoTabs(ViewModel):
    __slots__ = ()

    def __init__(self, properties=0, commands=0):
        super(HoTabs, self).__init__(properties=properties, commands=commands)
        return

    def _initialize(self):
        super(HoTabs, self)._initialize()
        return
