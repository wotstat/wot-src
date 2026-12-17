from gui.Scaleform.daapi.view.battle.shared.vehicle_mechanics.mechanic_widgets.vehicle_mechanic_widget import VehicleMechanicWidget

class ReplaceableStacksWidgetMeta(VehicleMechanicWidget):

    def as_setCapacityS(self, capacity):
        if self._isDAAPIInited():
            return self.flashObject.as_setCapacity(capacity)
        return

    def as_updateStacksS(self, damageStacks, penetrationStacks, animate):
        if self._isDAAPIInited():
            return self.flashObject.as_updateStacks(damageStacks, penetrationStacks, animate)
        return

    def as_setValuesS(self, damageValue, penetrationValue, isDamageMax, isPenetrationMax, isDamageBlink, isPenetrationBlink):
        if self._isDAAPIInited():
            return self.flashObject.as_setValues(damageValue, penetrationValue, isDamageMax, isPenetrationMax, isDamageBlink, isPenetrationBlink)
        return

    def as_setNoShellsStateS(self, isNoShells):
        if self._isDAAPIInited():
            return self.flashObject.as_setNoShellsState(isNoShells)
        return

    def as_stacksCapHitS(self):
        if self._isDAAPIInited():
            return self.flashObject.as_stacksCapHit()
        return
