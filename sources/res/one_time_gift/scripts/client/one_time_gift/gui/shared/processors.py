from __future__ import absolute_import
import logging, typing, BigWorld
from gui.shared.gui_items.processors import Processor
from gui.shared.gui_items.processors.plugins import AsyncDialogConfirmator
from gui.Scaleform.Waiting import Waiting
from helpers import dependency
from skeletons.gui.system_messages import ISystemMessages
from one_time_gift.gui.gui_constants import SCH_CLIENT_MSG_TYPE
from one_time_gift.gui.shared.event_dispatcher import showConfirmSelectionDialog
if typing.TYPE_CHECKING:
    from typing import Callable
_logger = logging.getLogger(__name__)

class BaseOneTimeGiftRewardProcessor(Processor):
    _systemMessages = dependency.descriptor(ISystemMessages)

    def _response(self, code, callback, errStr=b'', ctx=None):
        Waiting.hide(b'updating')
        if code >= 0:
            _logger.debug(b'%s: Server success response: code=%r, error=%r, ctx=%r', self.__class__.__name__, code, errStr, ctx)
            return callback(self._successHandler(code, ctx=ctx))
        _logger.debug(b'%s: Server fail response: code=%r, error=%r, ctx=%r', self.__class__.__name__, code, errStr, ctx)
        return callback(self._errorHandler(code, errStr=errStr, ctx=ctx))


class OneTimeGiftBranchRewardProcessor(BaseOneTimeGiftRewardProcessor):

    def __init__(self, branchToReceive, parent=None):
        super(OneTimeGiftBranchRewardProcessor, self).__init__(plugins=[
         AsyncDialogConfirmator(self._getConfirmDialogFunc(), branchToReceive, parent=parent)])
        self._branchToReceive = branchToReceive
        return

    def _request(self, callback):
        Waiting.show(b'updating')
        BigWorld.player().OneTimeGiftAccountComponent.requestOneTimeGift(self._branchToReceive, (lambda code, errorStr=b'', ctx=None: self._response(code, callback, errorStr, ctx)))
        return

    def _successHandler(self, code, ctx=None):
        for result in ctx:
            msg = {b'vehicles': (result.get(b'vehicles', {})), b'slots': (result.get(b'slots', {}).get(b'count', 0)), 
               b'isPremium': False}
            self._systemMessages.proto.serviceChannel.pushClientMessage(b'', SCH_CLIENT_MSG_TYPE.OTG_VEHICLES_RECEIVED, auxData=msg)

        return super(OneTimeGiftBranchRewardProcessor, self)._successHandler(code, ctx)

    @staticmethod
    def _getConfirmDialogFunc():
        return showConfirmSelectionDialog


class OneTimeGiftWDRBranchRewardProcessor(OneTimeGiftBranchRewardProcessor):

    def _request(self, callback):
        Waiting.show(b'updating')
        BigWorld.player().OneTimeGiftAccountComponent.requestWDRBranch(self._branchToReceive, (lambda code, errorStr=b'', ctx=None: self._response(code, callback, errorStr, ctx)))
        return


class OneTimeGiftAdditionalRewardProcessor(BaseOneTimeGiftRewardProcessor):

    def _request(self, callback):
        Waiting.show(b'updating')
        BigWorld.player().OneTimeGiftAccountComponent.requestOneTimeGiftAdditionalReward((lambda code, errorStr=b'', ctx=None: self._response(code, callback, errorStr, ctx)))
        return

    def _successHandler(self, code, ctx=None):
        for result in ctx:
            self._systemMessages.proto.serviceChannel.pushClientMessage(b'', SCH_CLIENT_MSG_TYPE.OTG_ADDITIONAL_REWARDS_RECEIVED, auxData=result[0])

        return super(OneTimeGiftAdditionalRewardProcessor, self)._successHandler(code, ctx)


class OneTimeGiftCollectorsCompensationProcessor(BaseOneTimeGiftRewardProcessor):

    def _request(self, callback):
        Waiting.show(b'updating')
        BigWorld.player().OneTimeGiftAccountComponent.requestCollectorsCompensation((lambda code, errorStr=b'', ctx=None: self._response(code, callback, errorStr, ctx)))
        return

    def _successHandler(self, code, ctx=None):
        for result in ctx:
            self._systemMessages.proto.serviceChannel.pushClientMessage(b'', SCH_CLIENT_MSG_TYPE.OTG_COLLECTOR_REWARDS_RECEIVED, auxData=result)

        return super(OneTimeGiftCollectorsCompensationProcessor, self)._successHandler(code, ctx)


class OneTimeGiftWDRCompensationProcessor(BaseOneTimeGiftRewardProcessor):

    def _request(self, callback):
        Waiting.show(b'updating')
        BigWorld.player().OneTimeGiftAccountComponent.requestWDRBranchCompensation((lambda code, errorStr=b'', ctx=None: self._response(code, callback, errorStr, ctx)))
        return

    def _successHandler(self, code, ctx=None):
        for result in ctx:
            self._systemMessages.proto.serviceChannel.pushClientMessage(b'', SCH_CLIENT_MSG_TYPE.OTG_WDR_COMPENSATION_RECEIVED, auxData=result)

        return super(OneTimeGiftWDRCompensationProcessor, self)._successHandler(code, ctx)
