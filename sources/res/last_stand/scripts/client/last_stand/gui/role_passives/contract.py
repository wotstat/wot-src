from __future__ import absolute_import
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from typing import Dict, List, Optional

class ILSRolePassivesData(object):

    def isRolePassivesEnabled(self):
        raise NotImplementedError
        return

    def hasRolePassive(self, vehicle):
        raise NotImplementedError
        return

    def getPassiveViews(self, vehicle):
        raise NotImplementedError
        return

    def getPassiveView(self, vehicle, group):
        raise NotImplementedError
        return

    def getPassiveStatus(self, vehicle, group):
        raise NotImplementedError
        return
