from frameworks.wulf import Map, ViewModel

class PrestigePointsInfoTooltipModel(ViewModel):
    __slots__ = ()
    CAUSING_DAMAGE = b'causingDamage'
    RECON_ASSIST = b'reconAssist'
    BATTLE_ASSIST = b'battleAssist'
    SUPPORT = b'support'
    TACTICAL_ACTIVITY = b'tacticalActivity'

    def __init__(self, properties=1, commands=0):
        super(PrestigePointsInfoTooltipModel, self).__init__(properties=properties, commands=commands)
        return

    def getPrestigePoints(self):
        return self._getMap(0)

    def setPrestigePoints(self, value):
        self._setMap(0, value)
        return

    @staticmethod
    def getPrestigePointsType():
        return (unicode, int)

    def _initialize(self):
        super(PrestigePointsInfoTooltipModel, self)._initialize()
        self._addMapProperty(b'prestigePoints', Map(unicode, int))
        return
