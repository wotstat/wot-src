from gui.impl.gen.view_models.common.notification_base_model import NotificationBaseModel

class ChallengesShieldUsedModel(NotificationBaseModel):
    __slots__ = (b'onClick',)

    def __init__(self, properties=4, commands=1):
        super(ChallengesShieldUsedModel, self).__init__(properties=properties, commands=commands)
        return

    def getChallengeID(self):
        return self._getNumber(1)

    def setChallengeID(self, value):
        self._setNumber(1, value)
        return

    def getAttempts(self):
        return self._getNumber(2)

    def setAttempts(self, value):
        self._setNumber(2, value)
        return

    def getMissionID(self):
        return self._getString(3)

    def setMissionID(self, value):
        self._setString(3, value)
        return

    def _initialize(self):
        super(ChallengesShieldUsedModel, self)._initialize()
        self._addNumberProperty(b'challengeID', 0)
        self._addNumberProperty(b'attempts', 0)
        self._addStringProperty(b'missionID', b'')
        self.onClick = self._addCommand(b'onClick')
        return
