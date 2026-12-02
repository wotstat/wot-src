from enum import Enum
from frameworks.wulf import ViewModel
from gui.impl.wrappers.user_list_model import UserListModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.views.glade.levelup_price_model import LevelupPriceModel

class ResourceCollectState(Enum):
    AVAILABLE = b'available'
    FINISHED = b'finished'
    COLLECTED = b'collected'


class HoCustomizationObjectTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(HoCustomizationObjectTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def price(self):
        return self._getViewModel(0)

    @staticmethod
    def getPriceType():
        return LevelupPriceModel

    def getObjectName(self):
        return self._getString(1)

    def setObjectName(self, value):
        self._setString(1, value)
        return

    def getCurrentLevel(self):
        return self._getNumber(2)

    def setCurrentLevel(self, value):
        self._setNumber(2, value)
        return

    def getMaxLevel(self):
        return self._getNumber(3)

    def setMaxLevel(self, value):
        self._setNumber(3, value)
        return

    def getResourceBaseCollectAmount(self):
        return self._getNumber(4)

    def setResourceBaseCollectAmount(self, value):
        self._setNumber(4, value)
        return

    def getResourceExtraCollectAmount(self):
        return self._getNumber(5)

    def setResourceExtraCollectAmount(self, value):
        self._setNumber(5, value)
        return

    def getResourceCollectState(self):
        return ResourceCollectState(self._getString(6))

    def setResourceCollectState(self, value):
        self._setString(6, value.value)
        return

    def _initialize(self):
        super(HoCustomizationObjectTooltipModel, self)._initialize()
        self._addViewModelProperty(b'price', UserListModel())
        self._addStringProperty(b'objectName', b'')
        self._addNumberProperty(b'currentLevel', 0)
        self._addNumberProperty(b'maxLevel', 0)
        self._addNumberProperty(b'resourceBaseCollectAmount', 0)
        self._addNumberProperty(b'resourceExtraCollectAmount', 0)
        self._addStringProperty(b'resourceCollectState')
        return
