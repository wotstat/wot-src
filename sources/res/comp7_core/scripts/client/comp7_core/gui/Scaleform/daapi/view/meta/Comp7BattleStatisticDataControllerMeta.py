from gui.Scaleform.daapi.view.battle.classic.stats_exchange import ClassicStatisticsDataController

class Comp7BattleStatisticDataControllerMeta(ClassicStatisticsDataController):

    def as_removePointOfInterestS(self, vehicleID, type):
        if self._isDAAPIInited():
            return self.flashObject.as_removePointOfInterest(vehicleID, type)
        return

    def as_updatePointOfInterestS(self, data):
        if self._isDAAPIInited():
            return self.flashObject.as_updatePointOfInterest(data)
        return

    def as_updatePoiSummaryS(self, data):
        if self._isDAAPIInited():
            return self.flashObject.as_updatePoiSummary(data)
        return

    def as_setSpeakingByVehicleIDS(self, vehicleID, isSpeaking):
        if self._isDAAPIInited():
            return self.flashObject.as_setSpeakingByVehicleID(vehicleID, isSpeaking)
        return
