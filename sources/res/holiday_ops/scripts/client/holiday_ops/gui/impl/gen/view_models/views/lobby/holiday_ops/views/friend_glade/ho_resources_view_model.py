from enum import Enum
from frameworks.wulf import ViewModel

class State(Enum):
    AVAILABLE = b'Available'
    TIMER = b'Timer'
    NOTFAVORITE = b'NotFavorite'
    LIMIT = b'Limit'
    LIMITTIMER = b'LimitTimer'
    FINISHED = b'Finished'
    FINISHEDHIDDEN = b'FinishedHidden'


class HoResourcesViewModel(ViewModel):
    __slots__ = (b'onCollect', b'onSetFavoriteFriend', b'onHideFinishedStatus')

    def __init__(self, properties=3, commands=3):
        super(HoResourcesViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getState(self):
        return State(self._getString(0))

    def setState(self, value):
        self._setString(0, value.value)
        return

    def getCooldown(self):
        return self._getNumber(1)

    def setCooldown(self, value):
        self._setNumber(1, value)
        return

    def getCollectAmount(self):
        return self._getNumber(2)

    def setCollectAmount(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(HoResourcesViewModel, self)._initialize()
        self._addStringProperty(b'state', State.AVAILABLE.value)
        self._addNumberProperty(b'cooldown', 0)
        self._addNumberProperty(b'collectAmount', 0)
        self.onCollect = self._addCommand(b'onCollect')
        self.onSetFavoriteFriend = self._addCommand(b'onSetFavoriteFriend')
        self.onHideFinishedStatus = self._addCommand(b'onHideFinishedStatus')
        return
