from frameworks.wulf import Map, ViewModel
from last_stand.gui.impl.gen.view_models.views.battle.ls_battle_vehicle_statistic_model import LsBattleVehicleStatisticModel

class LsBattleVehicleStatisticsModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(LsBattleVehicleStatisticsModel, self).__init__(properties=properties, commands=commands)
        return

    def getStatistics(self):
        return self._getMap(0)

    def setStatistics(self, value):
        self._setMap(0, value)
        return

    @staticmethod
    def getStatisticsType():
        return (unicode, LsBattleVehicleStatisticModel)

    def _initialize(self):
        super(LsBattleVehicleStatisticsModel, self)._initialize()
        self._addMapProperty(b'statistics', Map(unicode, LsBattleVehicleStatisticModel))
        return
