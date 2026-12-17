from gui.Scaleform.daapi.view.battle.classic.page import ClassicPage

class LastStandBattlePageMeta(ClassicPage):

    def moveSpace(self, x, y, delta):
        self._printOverrideError(b'moveSpace')
        return

    def notifyCursorOver3dScene(self, isOver3dScene):
        self._printOverrideError(b'notifyCursorOver3dScene')
        return

    def notifyCursorDragging(self, isDragging):
        self._printOverrideError(b'notifyCursorDragging')
        return

    def as_updateDamageScreenS(self, isVisible):
        if self._isDAAPIInited():
            return self.flashObject.as_updateDamageScreen(isVisible)
        return

    def as_setVisibleVehicleSelectorS(self, isVisible, offset):
        if self._isDAAPIInited():
            return self.flashObject.as_setVisibleVehicleSelector(isVisible, offset)
        return

    def as_onBattleStartedS(self):
        if self._isDAAPIInited():
            return self.flashObject.as_onBattleStarted()
        return
