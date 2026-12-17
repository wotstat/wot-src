from __future__ import absolute_import
import typing
from vehicles.mechanics.mechanic_states import IMechanicState

class ISelfHPRecoveryMechanicState(IMechanicState):

    @classmethod
    def fromComponentStatus(cls, status):
        raise NotImplementedError
        return

    @property
    def state(self):
        raise NotImplementedError
        return

    @property
    def usesLeft(self):
        raise NotImplementedError
        return

    @property
    def interruptReason(self):
        raise NotImplementedError
        return

    @property
    def timeLeft(self):
        raise NotImplementedError
        return

    @property
    def progress(self):
        raise NotImplementedError
        return

    @property
    def isAvailable(self):
        raise NotImplementedError
        return

    @property
    def isActive(self):
        raise NotImplementedError
        return

    def isTransition(self, other):
        raise NotImplementedError
        return
