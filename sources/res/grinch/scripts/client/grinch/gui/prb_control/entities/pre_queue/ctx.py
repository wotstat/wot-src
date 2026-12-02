from __future__ import absolute_import
from grinch_common.grinch_constants import QUEUE_TYPE
from gui.prb_control.entities.base.pre_queue.ctx import QueueCtx
from gui.shared.utils.decorators import ReprInjector

@ReprInjector.withParent((b'getVehicleInventoryID', b'vInvID'))
class GrinchQueueCtx(QueueCtx):

    def __init__(self, vehInvID, waitingID=b''):
        super(GrinchQueueCtx, self).__init__(entityType=QUEUE_TYPE.GRINCH, waitingID=waitingID)
        self.__vehInvID = vehInvID
        return

    def getVehicleInventoryID(self):
        return self.__vehInvID
