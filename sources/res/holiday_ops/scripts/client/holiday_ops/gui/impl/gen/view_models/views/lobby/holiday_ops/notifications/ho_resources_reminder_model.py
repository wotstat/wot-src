from enum import Enum
from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class reminderType(Enum):
    PERSONAL = b'Personal'
    FRIENDS = b'Friends'
    FINDFRIENDS = b'FindFriends'


class HoResourcesReminderModel(NotificationBaseModel):
    __slots__ = (b'onClick',)

    def __init__(self, properties=6, commands=1):
        super(HoResourcesReminderModel, self).__init__(properties=properties, commands=commands)
        return

    def getResourcesCount(self):
        return self._getNumber(1)

    def setResourcesCount(self, value):
        self._setNumber(1, value)
        return

    def getIsExtra(self):
        return self._getBool(2)

    def setIsExtra(self, value):
        self._setBool(2, value)
        return

    def getViewType(self):
        return reminderType(self._getString(3))

    def setViewType(self, value):
        self._setString(3, value.value)
        return

    def getFriendName(self):
        return self._getString(4)

    def setFriendName(self, value):
        self._setString(4, value)
        return

    def getIsButtonDisabled(self):
        return self._getBool(5)

    def setIsButtonDisabled(self, value):
        self._setBool(5, value)
        return

    def _initialize(self):
        super(HoResourcesReminderModel, self)._initialize()
        self._addNumberProperty(b'resourcesCount', 0)
        self._addBoolProperty(b'isExtra', False)
        self._addStringProperty(b'viewType')
        self._addStringProperty(b'friendName', b'')
        self._addBoolProperty(b'isButtonDisabled', False)
        self.onClick = self._addCommand(b'onClick')
        return
