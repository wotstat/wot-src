from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_trigger_hint_tabs_model import HoTriggerHintTabsModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.ho_sidebar_common_model import HoSidebarCommonModel

class HoSidebarModel(HoSidebarCommonModel):
    __slots__ = ()
    VIEW_NAME_GLADE = b'glade'
    VIEW_NAME_FRIEND_GLADE = b'friendGlade'
    VIEW_NAME_CHALLENGE = b'challenge'
    VIEW_NAME_MARKETPLACE = b'marketplace'

    def __init__(self, properties=3, commands=0):
        super(HoSidebarModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def triggerHintTabs(self):
        return self._getViewModel(2)

    @staticmethod
    def getTriggerHintTabsType():
        return HoTriggerHintTabsModel

    def _initialize(self):
        super(HoSidebarModel, self)._initialize()
        self._addViewModelProperty(b'triggerHintTabs', HoTriggerHintTabsModel())
        return
