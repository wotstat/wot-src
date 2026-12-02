from __future__ import absolute_import
import logging
from grinch_progression.skeletons.game_controller import IGrinchProgressionController
from gui.impl import backport
from gui.impl.gen import R
from helpers import dependency
from messenger import g_settings
from messenger.formatters.service_channel import BattleResultsFormatter, ServiceChannelFormatter
from grinch_common.grinch_constants import EventStates
from messenger.formatters.service_channel_helpers import MessageData
_logger = logging.getLogger(__name__)

class GrinchBattleResultsFormatter(BattleResultsFormatter):

    def _prepareFormatData(self, message):
        _, ctx = super(GrinchBattleResultsFormatter, self)._prepareFormatData(message)
        ctx[b'progressionPoints'] = self.__makeTotalPointsString(message)
        return (b'GrinchBattleResults', ctx)

    @staticmethod
    def __makeTotalPointsString(message):
        tokens = message.data.get(b'tokens', {})
        gp = dependency.instance(IGrinchProgressionController)
        grinchProgressionTokens = tokens.get(gp.token, {})
        totalValue = message.data.get(b'grinch/progressionPoints', 0) + grinchProgressionTokens.get(b'count', 0)
        return backport.getIntegralFormat(totalValue)


class GrinchCongratulationsMessageFormatter(ServiceChannelFormatter):
    __TEMPLATE = b'GrinchCongratulationsMessage'

    def format(self, message, *args):
        medal = message.get(b'medal', None)
        if not medal:
            return []
        else:
            formatted = g_settings.msgTemplates.format(self.__TEMPLATE, ctx={b'medal': (backport.text(R.strings.achievements.dyn(medal)()))})
            return [MessageData(formatted, self._getGuiSettings(message, self.__TEMPLATE))]


class GrinchEventStateMessageFormatter(ServiceChannelFormatter):
    _grinchProgressionCtrl = dependency.descriptor(IGrinchProgressionController)
    __TEMPLATES = {(EventStates.SUSPEND): b'GrinchEventSuspendedMessage', 
       (EventStates.RESUME): b'GrinchEventResumedMessage', 
       (EventStates.BATTLES_FINISH): b'GrinchBattlesFinishMessage', 
       (EventStates.START): b'GrinchEventStartMessage', 
       (EventStates.ENDED): b'GrinchEventEndedMessage'}

    def format(self, message, *args):
        state = message.get(b'state', None)
        if state is None:
            _logger.error(b'[GrinchEventStateMessageFormatter] message.state is missing')
            return []
        else:
            template = self.__TEMPLATES.get(state, None)
            if template is None:
                _logger.error(b'[GrinchEventStateMessageFormatter] Missing template for state %s', state)
                return []
            ctx = {}
            if state == EventStates.BATTLES_FINISH:
                dateValue = self._grinchProgressionCtrl.getEndEventDate()
                ctx.update({b'date': (backport.getShortDateFormat(dateValue))})
            formatted = g_settings.msgTemplates.format(template, ctx=ctx)
            return [MessageData(formatted, self._getGuiSettings(message, template))]
