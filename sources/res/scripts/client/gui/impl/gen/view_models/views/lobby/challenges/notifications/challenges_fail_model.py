from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class ChallengesFailModel(NotificationBaseModel):
    __slots__ = (b'onClick',)

    def __init__(self, properties=3, commands=1):
        super(ChallengesFailModel, self).__init__(properties=properties, commands=commands)
        return

    def getChallengeID(self):
        return self._getNumber(1)

    def setChallengeID(self, value):
        self._setNumber(1, value)
        return

    def getChallengeName(self):
        return self._getString(2)

    def setChallengeName(self, value):
        self._setString(2, value)
        return

    def _initialize(self):
        super(ChallengesFailModel, self)._initialize()
        self._addNumberProperty(b'challengeID', 0)
        self._addStringProperty(b'challengeName', b'')
        self.onClick = self._addCommand(b'onClick')
        return
