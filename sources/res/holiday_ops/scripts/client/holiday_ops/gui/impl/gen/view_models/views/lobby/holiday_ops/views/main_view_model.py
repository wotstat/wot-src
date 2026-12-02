from enum import IntEnum
from frameworks.wulf import ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_challenge_model import HoChallengeModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.friend_challenge.ho_friend_challenge_view_model import HoFriendChallengeViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.friend_glade.ho_friend_glade_view_model import HoFriendGladeViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.friends.ho_friends_view_model import HoFriendsViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.gift_machine.ho_gift_machine_view_model import HoGiftMachineViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.ho_glade_view_model import HoGladeViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.ho_back_button_model import HoBackButtonModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.ho_main_menu_model import HoMainMenuModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.ho_sidebar_model import HoSidebarModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.marketplace.ho_marketplace_view_model import HoMarketplaceViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.rewards_info.ho_levels_rewards_model import HoLevelsRewardsModel
from gui.impl.gen.view_models.views.lobby.common.router_model import RouterModel

class MainViews(IntEnum):
    GLADE = 0
    FRIENDS = 1
    CHALLENGE = 2
    MARKETPLACE = 3
    GIFT_MACHINE = 4
    REWARDS = 5
    FRIEND_GLADE = 6
    FRIEND_CHALLENGE = 7


class SwitchStates(IntEnum):
    DONE = 0
    DEFAULT = 1
    WITH_SWITCHING_OBJS = 2


class MainViewModel(ViewModel):
    __slots__ = (b'onClose', b'onStartClose', b'onFadeInDone', b'onGlobalFadeIn', b'onGlobalFadeOut')

    def __init__(self, properties=16, commands=5):
        super(MainViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def backButton(self):
        return self._getViewModel(0)

    @staticmethod
    def getBackButtonType():
        return HoBackButtonModel

    @property
    def gladeModel(self):
        return self._getViewModel(1)

    @staticmethod
    def getGladeModelType():
        return HoGladeViewModel

    @property
    def mainMenu(self):
        return self._getViewModel(2)

    @staticmethod
    def getMainMenuType():
        return HoMainMenuModel

    @property
    def sidebar(self):
        return self._getViewModel(3)

    @staticmethod
    def getSidebarType():
        return HoSidebarModel

    @property
    def marketplaceModel(self):
        return self._getViewModel(4)

    @staticmethod
    def getMarketplaceModelType():
        return HoMarketplaceViewModel

    @property
    def friendsModel(self):
        return self._getViewModel(5)

    @staticmethod
    def getFriendsModelType():
        return HoFriendsViewModel

    @property
    def rewardsModel(self):
        return self._getViewModel(6)

    @staticmethod
    def getRewardsModelType():
        return HoLevelsRewardsModel

    @property
    def challengeModel(self):
        return self._getViewModel(7)

    @staticmethod
    def getChallengeModelType():
        return HoChallengeModel

    @property
    def friendGladeModel(self):
        return self._getViewModel(8)

    @staticmethod
    def getFriendGladeModelType():
        return HoFriendGladeViewModel

    @property
    def friendChallengeModel(self):
        return self._getViewModel(9)

    @staticmethod
    def getFriendChallengeModelType():
        return HoFriendChallengeViewModel

    @property
    def giftMachineModel(self):
        return self._getViewModel(10)

    @staticmethod
    def getGiftMachineModelType():
        return HoGiftMachineViewModel

    @property
    def router(self):
        return self._getViewModel(11)

    @staticmethod
    def getRouterType():
        return RouterModel

    def getViewType(self):
        return MainViews(self._getNumber(12))

    def setViewType(self, value):
        self._setNumber(12, value.value)
        return

    def getSwitchState(self):
        return SwitchStates(self._getNumber(13))

    def setSwitchState(self, value):
        self._setNumber(13, value.value)
        return

    def getIsWaitingShown(self):
        return self._getBool(14)

    def setIsWaitingShown(self, value):
        self._setBool(14, value)
        return

    def getIsGlobalFaded(self):
        return self._getBool(15)

    def setIsGlobalFaded(self, value):
        self._setBool(15, value)
        return

    def _initialize(self):
        super(MainViewModel, self)._initialize()
        self._addViewModelProperty(b'backButton', HoBackButtonModel())
        self._addViewModelProperty(b'gladeModel', HoGladeViewModel())
        self._addViewModelProperty(b'mainMenu', HoMainMenuModel())
        self._addViewModelProperty(b'sidebar', HoSidebarModel())
        self._addViewModelProperty(b'marketplaceModel', HoMarketplaceViewModel())
        self._addViewModelProperty(b'friendsModel', HoFriendsViewModel())
        self._addViewModelProperty(b'rewardsModel', HoLevelsRewardsModel())
        self._addViewModelProperty(b'challengeModel', HoChallengeModel())
        self._addViewModelProperty(b'friendGladeModel', HoFriendGladeViewModel())
        self._addViewModelProperty(b'friendChallengeModel', HoFriendChallengeViewModel())
        self._addViewModelProperty(b'giftMachineModel', HoGiftMachineViewModel())
        self._addViewModelProperty(b'router', RouterModel())
        self._addNumberProperty(b'viewType')
        self._addNumberProperty(b'switchState')
        self._addBoolProperty(b'isWaitingShown', False)
        self._addBoolProperty(b'isGlobalFaded', False)
        self.onClose = self._addCommand(b'onClose')
        self.onStartClose = self._addCommand(b'onStartClose')
        self.onFadeInDone = self._addCommand(b'onFadeInDone')
        self.onGlobalFadeIn = self._addCommand(b'onGlobalFadeIn')
        self.onGlobalFadeOut = self._addCommand(b'onGlobalFadeOut')
        return
