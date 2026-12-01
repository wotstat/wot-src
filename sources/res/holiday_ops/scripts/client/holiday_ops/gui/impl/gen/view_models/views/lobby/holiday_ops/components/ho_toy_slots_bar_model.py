from frameworks.wulf import ViewModel
from gui.impl.wrappers.user_list_model import UserListModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.group_slots_model import GroupSlotsModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.toys_list_model import ToysListModel

class HoToySlotsBarModel(ViewModel):
    __slots__ = (b'onHoverSlot', b'onHoverOutSlot', b'onSelectSlot', b'onAnimationEnd')

    def __init__(self, properties=4, commands=4):
        super(HoToySlotsBarModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def groupSlots(self):
        return self._getViewModel(0)

    @staticmethod
    def getGroupSlotsType():
        return GroupSlotsModel

    @property
    def toysList(self):
        return self._getViewModel(1)

    @staticmethod
    def getToysListType():
        return ToysListModel

    def getSelectedSlot(self):
        return self._getNumber(2)

    def setSelectedSlot(self, value):
        self._setNumber(2, value)
        return

    def getHasNewToysAnimation(self):
        return self._getBool(3)

    def setHasNewToysAnimation(self, value):
        self._setBool(3, value)
        return

    def _initialize(self):
        super(HoToySlotsBarModel, self)._initialize()
        self._addViewModelProperty(b'groupSlots', UserListModel())
        self._addViewModelProperty(b'toysList', ToysListModel())
        self._addNumberProperty(b'selectedSlot', -1)
        self._addBoolProperty(b'hasNewToysAnimation', False)
        self.onHoverSlot = self._addCommand(b'onHoverSlot')
        self.onHoverOutSlot = self._addCommand(b'onHoverOutSlot')
        self.onSelectSlot = self._addCommand(b'onSelectSlot')
        self.onAnimationEnd = self._addCommand(b'onAnimationEnd')
        return
