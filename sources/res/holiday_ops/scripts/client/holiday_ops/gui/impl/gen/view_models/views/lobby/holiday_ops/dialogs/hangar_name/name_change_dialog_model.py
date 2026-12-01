from frameworks.wulf import ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_hangar_name_model import HoHangarNameModel

class NameChangeDialogModel(ViewModel):
    __slots__ = (b'onAccept', b'onCancel')

    def __init__(self, properties=2, commands=2):
        super(NameChangeDialogModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def hangarName(self):
        return self._getViewModel(0)

    @staticmethod
    def getHangarNameType():
        return HoHangarNameModel

    def getHasChanges(self):
        return self._getBool(1)

    def setHasChanges(self, value):
        self._setBool(1, value)
        return

    def _initialize(self):
        super(NameChangeDialogModel, self)._initialize()
        self._addViewModelProperty(b'hangarName', HoHangarNameModel())
        self._addBoolProperty(b'hasChanges', False)
        self.onAccept = self._addCommand(b'onAccept')
        self.onCancel = self._addCommand(b'onCancel')
        return
