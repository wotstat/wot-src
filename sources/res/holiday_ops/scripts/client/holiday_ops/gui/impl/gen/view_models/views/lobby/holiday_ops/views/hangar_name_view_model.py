from enum import Enum
from frameworks.wulf import ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_hangar_name_model import HoHangarNameModel

class TypeView(Enum):
    WELCOME = b'welcome'
    CHANGE = b'change'


class HangarNameViewModel(ViewModel):
    __slots__ = (b'onSubmitName', b'onKeepName', b'onChangeAll', b'onChangeTitle', b'onChangeDescription', b'onCloseWelcomeScreen', b'onCloseChangeNameScreen')

    def __init__(self, properties=5, commands=7):
        super(HangarNameViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def hangarName(self):
        return self._getViewModel(0)

    @staticmethod
    def getHangarNameType():
        return HoHangarNameModel

    def getTypeView(self):
        return TypeView(self._getString(1))

    def setTypeView(self, value):
        self._setString(1, value.value)
        return

    def getHasChanges(self):
        return self._getBool(2)

    def setHasChanges(self, value):
        self._setBool(2, value)
        return

    def getIsHidden(self):
        return self._getBool(3)

    def setIsHidden(self, value):
        self._setBool(3, value)
        return

    def getIsCameraFlyby(self):
        return self._getBool(4)

    def setIsCameraFlyby(self, value):
        self._setBool(4, value)
        return

    def _initialize(self):
        super(HangarNameViewModel, self)._initialize()
        self._addViewModelProperty(b'hangarName', HoHangarNameModel())
        self._addStringProperty(b'typeView', TypeView.WELCOME.value)
        self._addBoolProperty(b'hasChanges', False)
        self._addBoolProperty(b'isHidden', False)
        self._addBoolProperty(b'isCameraFlyby', False)
        self.onSubmitName = self._addCommand(b'onSubmitName')
        self.onKeepName = self._addCommand(b'onKeepName')
        self.onChangeAll = self._addCommand(b'onChangeAll')
        self.onChangeTitle = self._addCommand(b'onChangeTitle')
        self.onChangeDescription = self._addCommand(b'onChangeDescription')
        self.onCloseWelcomeScreen = self._addCommand(b'onCloseWelcomeScreen')
        self.onCloseChangeNameScreen = self._addCommand(b'onCloseChangeNameScreen')
        return
