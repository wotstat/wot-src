from __future__ import absolute_import
import math, weakref
from functools import partial
import BigWorld
from gui.Scaleform.daapi.view.battle.shared.timers_common import PythonTimer
_TICK_MARGIN = 0.01

def _onTick(timerRef):
    timer = timerRef()
    if timer is not None:
        timer._tick()
    return


class MarkerTimer(PythonTimer):
    __slots__ = (b'__animated', b'__statusID', b'__vehicleID', b'__showCountdown', b'__isSourceVehicle', b'__callbackID')

    def __init__(self, viewObject, vehicleID, typeID, totalTime, currentInterval=1.0, animated=True, statusID=0, showCountdown=True, isSourceVehicle=False):
        super(MarkerTimer, self).__init__(viewObject, typeID, 0, totalTime, 0, interval=currentInterval)
        self.__animated = animated
        self.__statusID = statusID
        self.__vehicleID = vehicleID
        self.__showCountdown = showCountdown
        self.__isSourceVehicle = isSourceVehicle
        self.__callbackID = None
        return

    def getStatusID(self):
        return self.__statusID

    def clear(self):
        self.__cancelTick()
        super(MarkerTimer, self).clear()
        return

    def remove(self):
        self.hide()
        self.clear()
        return

    def _showView(self, isBubble=True):
        marker = self._viewObject
        marker.showMarkerTimer(self.__vehicleID, self._typeID, self.__statusID, self.totalTime, self.__animated, self.__isSourceVehicle)
        return

    def _hideView(self):
        marker = self._viewObject
        marker.hideMarkerTimer(self.__vehicleID, self._typeID, self.__statusID, -1, self.__animated, self.__isSourceVehicle)
        return

    def _setViewSnapshot(self, timeLeft):
        if self.__showCountdown:
            self._viewObject.updateMarkerTimer(self._typeID, math.ceil(timeLeft), False, self.__statusID)
        return

    def _startTick(self):
        if self._totalTime and self._finishTime > BigWorld.serverTime():
            self._tick()
        return

    def _stopTick(self):
        self.__cancelTick()
        return

    def _tick(self):
        self.__callbackID = None
        timeLeft = self._finishTime - BigWorld.serverTime()
        if timeLeft < 0:
            self.hide()
            return
        else:
            self._setViewSnapshot(timeLeft)
            delay = timeLeft - math.ceil(timeLeft) + 1.0
            self.__callbackID = BigWorld.callback(delay + _TICK_MARGIN, partial(_onTick, weakref.ref(self)))
            return

    def __cancelTick(self):
        if self.__callbackID is not None:
            BigWorld.cancelCallback(self.__callbackID)
            self.__callbackID = None
        return
