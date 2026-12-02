from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_resource_model import HoResourceModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.popovers.ho_resources_convert_rate import HoResourcesConvertRate

class HoResourcesConvertPopoverModel(ViewModel):
    __slots__ = (b'onConvertClick', b'onGoToRewardKits', b'onGoToQuests', b'onChangeResourcesType')

    def __init__(self, properties=7, commands=4):
        super(HoResourcesConvertPopoverModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def convertRate(self):
        return self._getViewModel(0)

    @staticmethod
    def getConvertRateType():
        return HoResourcesConvertRate

    def getIsWalletAvailable(self):
        return self._getBool(1)

    def setIsWalletAvailable(self, value):
        self._setBool(1, value)
        return

    def getResourceTypeFrom(self):
        return self._getString(2)

    def setResourceTypeFrom(self, value):
        self._setString(2, value)
        return

    def getResourceTypeTo(self):
        return self._getString(3)

    def setResourceTypeTo(self, value):
        self._setString(3, value)
        return

    def getIsBoxesAvailable(self):
        return self._getBool(4)

    def setIsBoxesAvailable(self, value):
        self._setBool(4, value)
        return

    def getIsExternal(self):
        return self._getBool(5)

    def setIsExternal(self, value):
        self._setBool(5, value)
        return

    def getAvailableResources(self):
        return self._getArray(6)

    def setAvailableResources(self, value):
        self._setArray(6, value)
        return

    @staticmethod
    def getAvailableResourcesType():
        return HoResourceModel

    def _initialize(self):
        super(HoResourcesConvertPopoverModel, self)._initialize()
        self._addViewModelProperty(b'convertRate', HoResourcesConvertRate())
        self._addBoolProperty(b'isWalletAvailable', False)
        self._addStringProperty(b'resourceTypeFrom', b'')
        self._addStringProperty(b'resourceTypeTo', b'')
        self._addBoolProperty(b'isBoxesAvailable', False)
        self._addBoolProperty(b'isExternal', False)
        self._addArrayProperty(b'availableResources', Array())
        self.onConvertClick = self._addCommand(b'onConvertClick')
        self.onGoToRewardKits = self._addCommand(b'onGoToRewardKits')
        self.onGoToQuests = self._addCommand(b'onGoToQuests')
        self.onChangeResourcesType = self._addCommand(b'onChangeResourcesType')
        return
