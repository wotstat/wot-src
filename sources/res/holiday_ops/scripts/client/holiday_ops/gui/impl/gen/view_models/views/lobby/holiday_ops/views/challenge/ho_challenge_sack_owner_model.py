from enum import Enum, IntEnum
from frameworks.wulf import ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_toy_slots_bar_model import HoToySlotsBarModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.challenge.ho_sacks_model import HoSacksModel

class ViewState(IntEnum):
    EMPTY = 0
    ACTIVE = 1


class WidgetState(Enum):
    UNAVAILABLE = b'unavailable'
    ALLPURCHASED = b'allPurchased'
    LEVEL2 = b'level2'
    LEVEL3 = b'level3'
    LEVEL4 = b'level4'
    LEVEL5 = b'level5'


class HoChallengeSackOwnerModel(ViewModel):
    __slots__ = (b'onOpenBuySacksScreen',)

    def __init__(self, properties=6, commands=1):
        super(HoChallengeSackOwnerModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def toySlotsBar(self):
        return self._getViewModel(0)

    @staticmethod
    def getToySlotsBarType():
        return HoToySlotsBarModel

    @property
    def sacksModel(self):
        return self._getViewModel(1)

    @staticmethod
    def getSacksModelType():
        return HoSacksModel

    def getState(self):
        return ViewState(self._getNumber(2))

    def setState(self, value):
        self._setNumber(2, value.value)
        return

    def getWidgetState(self):
        return WidgetState(self._getString(3))

    def setWidgetState(self, value):
        self._setString(3, value.value)
        return

    def getHasWidgetMarker(self):
        return self._getBool(4)

    def setHasWidgetMarker(self, value):
        self._setBool(4, value)
        return

    def getIsExtraBreedPurchased(self):
        return self._getBool(5)

    def setIsExtraBreedPurchased(self, value):
        self._setBool(5, value)
        return

    def _initialize(self):
        super(HoChallengeSackOwnerModel, self)._initialize()
        self._addViewModelProperty(b'toySlotsBar', HoToySlotsBarModel())
        self._addViewModelProperty(b'sacksModel', HoSacksModel())
        self._addNumberProperty(b'state')
        self._addStringProperty(b'widgetState')
        self._addBoolProperty(b'hasWidgetMarker', False)
        self._addBoolProperty(b'isExtraBreedPurchased', False)
        self.onOpenBuySacksScreen = self._addCommand(b'onOpenBuySacksScreen')
        return
