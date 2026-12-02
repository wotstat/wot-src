from enum import Enum
from frameworks.wulf import Array, ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.ho_resource_model import HoResourceModel

class DialogState(Enum):
    ERROR = b'error'
    NOWALLET = b'noWallet'
    NOTENOUGHMONEY = b'notEnoughMoney'
    DEFAULT = b'default'


class ResourceType(Enum):
    CRYSTAL = b'ny_crystal'
    EMERALD = b'ny_emerald'
    AMBER = b'ny_amber'
    IRON = b'ny_iron'


class BuyCelebrityQuestItemDialogModel(ViewModel):
    __slots__ = (b'onAccept', b'onCancel')

    def __init__(self, properties=5, commands=2):
        super(BuyCelebrityQuestItemDialogModel, self).__init__(properties=properties, commands=commands)
        return

    def getResources(self):
        return self._getArray(0)

    def setResources(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getResourcesType():
        return HoResourceModel

    def getDialogState(self):
        return DialogState(self._getString(1))

    def setDialogState(self, value):
        self._setString(1, value.value)
        return

    def getQuestId(self):
        return self._getString(2)

    def setQuestId(self, value):
        self._setString(2, value)
        return

    def getPrice(self):
        return self._getNumber(3)

    def setPrice(self, value):
        self._setNumber(3, value)
        return

    def getResourceType(self):
        return ResourceType(self._getString(4))

    def setResourceType(self, value):
        self._setString(4, value.value)
        return

    def _initialize(self):
        super(BuyCelebrityQuestItemDialogModel, self)._initialize()
        self._addArrayProperty(b'resources', Array())
        self._addStringProperty(b'dialogState')
        self._addStringProperty(b'questId', b'')
        self._addNumberProperty(b'price', 0)
        self._addStringProperty(b'resourceType')
        self.onAccept = self._addCommand(b'onAccept')
        self.onCancel = self._addCommand(b'onCancel')
        return
