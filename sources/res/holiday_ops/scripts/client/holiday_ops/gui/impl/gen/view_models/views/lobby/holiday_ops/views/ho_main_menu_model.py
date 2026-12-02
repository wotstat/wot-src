from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_main_menu_tab_model import HoMainMenuTabModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_trigger_hint_tabs_model import HoTriggerHintTabsModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_widget_friend_info_model import HoWidgetFriendInfoModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_widget_level_progress_model import HoWidgetLevelProgressModel

class HoMainMenuModel(ViewModel):
    __slots__ = (b'onGoToFriendsList', b'onEditName')

    def __init__(self, properties=9, commands=2):
        super(HoMainMenuModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def widgetLevelProgress(self):
        return self._getViewModel(0)

    @staticmethod
    def getWidgetLevelProgressType():
        return HoWidgetLevelProgressModel

    @property
    def widgetFriendStatus(self):
        return self._getViewModel(1)

    @staticmethod
    def getWidgetFriendStatusType():
        return HoWidgetFriendInfoModel

    @property
    def triggerHintTabs(self):
        return self._getViewModel(2)

    @staticmethod
    def getTriggerHintTabsType():
        return HoTriggerHintTabsModel

    def getItemsMenu(self):
        return self._getArray(3)

    def setItemsMenu(self, value):
        self._setArray(3, value)
        return

    @staticmethod
    def getItemsMenuType():
        return HoMainMenuTabModel

    def getStartIndexMenu(self):
        return self._getNumber(4)

    def setStartIndexMenu(self, value):
        self._setNumber(4, value)
        return

    def getCurrentView(self):
        return self._getString(5)

    def setCurrentView(self, value):
        self._setString(5, value)
        return

    def getIsAnimationLevelUp(self):
        return self._getBool(6)

    def setIsAnimationLevelUp(self, value):
        self._setBool(6, value)
        return

    def getHasChangedViewAnimation(self):
        return self._getBool(7)

    def setHasChangedViewAnimation(self, value):
        self._setBool(7, value)
        return

    def getHasEditNameButton(self):
        return self._getBool(8)

    def setHasEditNameButton(self, value):
        self._setBool(8, value)
        return

    def _initialize(self):
        super(HoMainMenuModel, self)._initialize()
        self._addViewModelProperty(b'widgetLevelProgress', HoWidgetLevelProgressModel())
        self._addViewModelProperty(b'widgetFriendStatus', HoWidgetFriendInfoModel())
        self._addViewModelProperty(b'triggerHintTabs', HoTriggerHintTabsModel())
        self._addArrayProperty(b'itemsMenu', Array())
        self._addNumberProperty(b'startIndexMenu', 0)
        self._addStringProperty(b'currentView', b'')
        self._addBoolProperty(b'isAnimationLevelUp', False)
        self._addBoolProperty(b'hasChangedViewAnimation', False)
        self._addBoolProperty(b'hasEditNameButton', True)
        self.onGoToFriendsList = self._addCommand(b'onGoToFriendsList')
        self.onEditName = self._addCommand(b'onEditName')
        return
