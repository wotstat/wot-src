from enum import Enum
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_toy_slots_bar_model import HoToySlotsBarModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.base.ho_scene_rotatable_view import HoSceneRotatableView
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.customization_levelup_model import CustomizationLevelupModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.ho_intro_model import HoIntroModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.ho_max_level_rewards_model import HoMaxLevelRewardsModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.ho_resource_collector_model import HoResourceCollectorModel

class ContentState(Enum):
    RESOURCES = b'Resources'
    TOYSLOTS = b'ToySlots'
    ALLTOWN = b'AllTown'
    MAXLEVELREWARD = b'MaxLevelReward'


class InfoState(Enum):
    DEFAULTHANGAR = b'DefaultHangar'
    MAXLEVEL = b'MaxLevel'
    DEFAULT = b'Default'


class AnimationLevelUpStates(Enum):
    IDLE = b'idle'
    PENDING = b'Pending'
    CUSTOMIZATION = b'customization'
    WIDGET = b'widget'
    MAXLEVEL = b'maxLevel'


class HoGladeViewModel(HoSceneRotatableView):
    __slots__ = (b'onMaxLevelMessageClosed', b'onUpdateContentModel')

    def __init__(self, properties=14, commands=4):
        super(HoGladeViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def resourceCollector(self):
        return self._getViewModel(1)

    @staticmethod
    def getResourceCollectorType():
        return HoResourceCollectorModel

    @property
    def toySlotsBar(self):
        return self._getViewModel(2)

    @staticmethod
    def getToySlotsBarType():
        return HoToySlotsBarModel

    @property
    def intro(self):
        return self._getViewModel(3)

    @staticmethod
    def getIntroType():
        return HoIntroModel

    @property
    def customizationLevelUp(self):
        return self._getViewModel(4)

    @staticmethod
    def getCustomizationLevelUpType():
        return CustomizationLevelupModel

    @property
    def maxLevelReward(self):
        return self._getViewModel(5)

    @staticmethod
    def getMaxLevelRewardType():
        return HoMaxLevelRewardsModel

    def getIsIntroOpened(self):
        return self._getBool(6)

    def setIsIntroOpened(self, value):
        self._setBool(6, value)
        return

    def getTabName(self):
        return self._getString(7)

    def setTabName(self, value):
        self._setString(7, value)
        return

    def getIsTabSwitching(self):
        return self._getBool(8)

    def setIsTabSwitching(self, value):
        self._setBool(8, value)
        return

    def getIsShowLevelUp(self):
        return self._getBool(9)

    def setIsShowLevelUp(self, value):
        self._setBool(9, value)
        return

    def getIsMaxLevelMessageClosed(self):
        return self._getBool(10)

    def setIsMaxLevelMessageClosed(self, value):
        self._setBool(10, value)
        return

    def getShowCustomizationObjectTooltip(self):
        return self._getBool(11)

    def setShowCustomizationObjectTooltip(self, value):
        self._setBool(11, value)
        return

    def getIsConverterOpened(self):
        return self._getBool(12)

    def setIsConverterOpened(self, value):
        self._setBool(12, value)
        return

    def getAnimationLevelUpState(self):
        return AnimationLevelUpStates(self._getString(13))

    def setAnimationLevelUpState(self, value):
        self._setString(13, value.value)
        return

    def _initialize(self):
        super(HoGladeViewModel, self)._initialize()
        self._addViewModelProperty(b'resourceCollector', HoResourceCollectorModel())
        self._addViewModelProperty(b'toySlotsBar', HoToySlotsBarModel())
        self._addViewModelProperty(b'intro', HoIntroModel())
        self._addViewModelProperty(b'customizationLevelUp', CustomizationLevelupModel())
        self._addViewModelProperty(b'maxLevelReward', HoMaxLevelRewardsModel())
        self._addBoolProperty(b'isIntroOpened', False)
        self._addStringProperty(b'tabName', b'')
        self._addBoolProperty(b'isTabSwitching', False)
        self._addBoolProperty(b'isShowLevelUp', True)
        self._addBoolProperty(b'isMaxLevelMessageClosed', False)
        self._addBoolProperty(b'showCustomizationObjectTooltip', False)
        self._addBoolProperty(b'isConverterOpened', False)
        self._addStringProperty(b'animationLevelUpState')
        self.onMaxLevelMessageClosed = self._addCommand(b'onMaxLevelMessageClosed')
        self.onUpdateContentModel = self._addCommand(b'onUpdateContentModel')
        return
