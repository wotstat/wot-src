from enum import Enum
from frameworks.wulf import ViewModel

class FriendChallengeType(Enum):
    TOURNAMENT = b'tournament'
    GUESTA = b'guest_A'


class FriendChallengeCardModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(FriendChallengeCardModel, self).__init__(properties=properties, commands=commands)
        return

    def getChallengeType(self):
        return FriendChallengeType(self._getString(0))

    def setChallengeType(self, value):
        self._setString(0, value.value)
        return

    def getCurrentQuantity(self):
        return self._getNumber(1)

    def setCurrentQuantity(self, value):
        self._setNumber(1, value)
        return

    def getTotalQuantity(self):
        return self._getNumber(2)

    def setTotalQuantity(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(FriendChallengeCardModel, self)._initialize()
        self._addStringProperty(b'challengeType')
        self._addNumberProperty(b'currentQuantity', 0)
        self._addNumberProperty(b'totalQuantity', 0)
        return
