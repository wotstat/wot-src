from frameworks.wulf import ViewModel

class ChallengesShieldsTooltipModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(ChallengesShieldsTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getChallengeID(self):
        return self._getNumber(0)

    def setChallengeID(self, value):
        self._setNumber(0, value)
        return

    def _initialize(self):
        super(ChallengesShieldsTooltipModel, self)._initialize()
        self._addNumberProperty(b'challengeID', 0)
        return
