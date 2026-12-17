from frameworks.wulf import ViewModel

class ChallengesAccessTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=4, commands=0):
        super(ChallengesAccessTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getChallengeID(self):
        return self._getNumber(0)

    def setChallengeID(self, value):
        self._setNumber(0, value)
        return

    def getChallengeName(self):
        return self._getString(1)

    def setChallengeName(self, value):
        self._setString(1, value)
        return

    def getMissionsCount(self):
        return self._getNumber(2)

    def setMissionsCount(self, value):
        self._setNumber(2, value)
        return

    def getShields(self):
        return self._getNumber(3)

    def setShields(self, value):
        self._setNumber(3, value)
        return

    def _initialize(self):
        super(ChallengesAccessTooltipModel, self)._initialize()
        self._addNumberProperty(b'challengeID', 0)
        self._addStringProperty(b'challengeName', b'')
        self._addNumberProperty(b'missionsCount', 0)
        self._addNumberProperty(b'shields', 0)
        return
