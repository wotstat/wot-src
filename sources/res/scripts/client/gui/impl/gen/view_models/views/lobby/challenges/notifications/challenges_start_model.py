from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class ChallengesStartModel(NotificationBaseModel):
    __slots__ = (b'onClick',)

    def __init__(self, properties=5, commands=1):
        super(ChallengesStartModel, self).__init__(properties=properties, commands=commands)
        return

    def getFirst(self):
        return self._getBool(1)

    def setFirst(self, value):
        self._setBool(1, value)
        return

    def getChallengeID(self):
        return self._getNumber(2)

    def setChallengeID(self, value):
        self._setNumber(2, value)
        return

    def getChallengeName(self):
        return self._getString(3)

    def setChallengeName(self, value):
        self._setString(3, value)
        return

    def getIsSpecial(self):
        return self._getBool(4)

    def setIsSpecial(self, value):
        self._setBool(4, value)
        return

    def _initialize(self):
        super(ChallengesStartModel, self)._initialize()
        self._addBoolProperty(b'first', False)
        self._addNumberProperty(b'challengeID', 0)
        self._addStringProperty(b'challengeName', b'')
        self._addBoolProperty(b'isSpecial', False)
        self.onClick = self._addCommand(b'onClick')
        return
