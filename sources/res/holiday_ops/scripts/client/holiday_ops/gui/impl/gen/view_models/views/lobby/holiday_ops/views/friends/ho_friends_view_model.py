from enum import IntEnum
from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_widget_resource_box_model import HoWidgetResourceBoxModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.friends.friend_model import FriendModel

class LoadingState(IntEnum):
    PENDING = 1
    LOADED = 2
    FAILURE = 3


class HoFriendsViewModel(ViewModel):
    __slots__ = (b'onGoToCollect', b'onGoToFriend', b'onChooseBestFriend', b'onDeleteBestFriend', b'onBannerChangeDisplay', b'pollCollectCooldown')

    def __init__(self, properties=10, commands=6):
        super(HoFriendsViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def resourceBoxModel(self):
        return self._getViewModel(0)

    @staticmethod
    def getResourceBoxModelType():
        return HoWidgetResourceBoxModel

    def getFriends(self):
        return self._getArray(1)

    def setFriends(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getFriendsType():
        return FriendModel

    def getBestFriends(self):
        return self._getArray(2)

    def setBestFriends(self, value):
        self._setArray(2, value)
        return

    @staticmethod
    def getBestFriendsType():
        return int

    def getTotalFriendsCount(self):
        return self._getNumber(3)

    def setTotalFriendsCount(self, value):
        self._setNumber(3, value)
        return

    def getMaxBestFriendsCount(self):
        return self._getNumber(4)

    def setMaxBestFriendsCount(self, value):
        self._setNumber(4, value)
        return

    def getShowBanner(self):
        return self._getBool(5)

    def setShowBanner(self, value):
        self._setBool(5, value)
        return

    def getFriendListLoadingState(self):
        return LoadingState(self._getNumber(6))

    def setFriendListLoadingState(self, value):
        self._setNumber(6, value.value)
        return

    def getRealm(self):
        return self._getString(7)

    def setRealm(self, value):
        self._setString(7, value)
        return

    def getPossibleCollectAmount(self):
        return self._getNumber(8)

    def setPossibleCollectAmount(self, value):
        self._setNumber(8, value)
        return

    def getIsFinished(self):
        return self._getBool(9)

    def setIsFinished(self, value):
        self._setBool(9, value)
        return

    def _initialize(self):
        super(HoFriendsViewModel, self)._initialize()
        self._addViewModelProperty(b'resourceBoxModel', HoWidgetResourceBoxModel())
        self._addArrayProperty(b'friends', Array())
        self._addArrayProperty(b'bestFriends', Array())
        self._addNumberProperty(b'totalFriendsCount', 0)
        self._addNumberProperty(b'maxBestFriendsCount', 0)
        self._addBoolProperty(b'showBanner', False)
        self._addNumberProperty(b'friendListLoadingState')
        self._addStringProperty(b'realm', b'')
        self._addNumberProperty(b'possibleCollectAmount', 0)
        self._addBoolProperty(b'isFinished', False)
        self.onGoToCollect = self._addCommand(b'onGoToCollect')
        self.onGoToFriend = self._addCommand(b'onGoToFriend')
        self.onChooseBestFriend = self._addCommand(b'onChooseBestFriend')
        self.onDeleteBestFriend = self._addCommand(b'onDeleteBestFriend')
        self.onBannerChangeDisplay = self._addCommand(b'onBannerChangeDisplay')
        self.pollCollectCooldown = self._addCommand(b'pollCollectCooldown')
        return
