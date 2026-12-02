from enum import Enum
from frameworks.wulf import ViewModel

class TaskSwitchType(Enum):
    SKILL = b'skill'
    DILIGENCE = b'diligence'


class ReplacementDialogModel(ViewModel):
    __slots__ = (b'onAccept', b'onCancel')

    def __init__(self, properties=3, commands=2):
        super(ReplacementDialogModel, self).__init__(properties=properties, commands=commands)
        return

    def getTaskSwitchType(self):
        return self._getString(0)

    def setTaskSwitchType(self, value):
        self._setString(0, value)
        return

    def getErrorMessage(self):
        return self._getString(1)

    def setErrorMessage(self, value):
        self._setString(1, value)
        return

    def getAvailableReplacements(self):
        return self._getNumber(2)

    def setAvailableReplacements(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(ReplacementDialogModel, self)._initialize()
        self._addStringProperty(b'taskSwitchType', b'')
        self._addStringProperty(b'errorMessage', b'')
        self._addNumberProperty(b'availableReplacements', 0)
        self.onAccept = self._addCommand(b'onAccept')
        self.onCancel = self._addCommand(b'onCancel')
        return
