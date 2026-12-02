from __future__ import absolute_import
import re
from collections import defaultdict
from adisp import adisp_async, adisp_process
from gui.impl import backport
from gui.impl.gen import R
from gui.shared.notifications import NotificationPriorityLevel
from gui.shared.utils import isRomanNumberForbidden
from helpers import dependency, int2roman
from holiday_ops.gui.ho_constants import HO_LEVEL_PREFIX
from holiday_ops.gui.server_events.events_constants import HO_PIGGY_BANK_MARATHON_PREFIX
from holiday_ops.messenger.formatters.service_channel import HOChallengeAchievesFormatter, HOQuestAchievesFormatter
from holiday_ops.skeletons.game_control import IHolidayOpsController, ICelebritySceneController
from holiday_ops_common.ho_constants import MAX_ATMOSPHERE_LVL, CelebrityQuestTokenParts
from messenger import g_settings
from messenger.formatters.service_channel_helpers import MessageData, getRewardsForQuests
from messenger.formatters.token_quest_subformatters import AsyncTokenQuestsSubFormatter
from skeletons.gui.server_events import IEventsCache

class HOLevelUpRewardFormatter(AsyncTokenQuestsSubFormatter):
    _eventsCache = dependency.descriptor(IEventsCache)

    @adisp_async
    @adisp_process
    def format(self, message, callback):
        isSynced = yield self._waitForSyncItems()
        if isSynced:
            messages = []
            data = message.data or {}
            questIDs = list(filter(self._isQuestOfThisGroup, data.get(b'completedQuestIDs', set())))
            levelSettings = self._getGuiSettings(message, self._getTemplateName(), priorityLevel=NotificationPriorityLevel.LOW)
            maxLevel = MAX_ATMOSPHERE_LVL if isRomanNumberForbidden() else int2roman(MAX_ATMOSPHERE_LVL)
            questsMap = {int(questID.split(b':')[-1]): questID for questID in questIDs}
            for level in sorted(questsMap.keys()):
                levelStr = level if isRomanNumberForbidden() else int2roman(level)
                header = backport.text(R.strings.holiday_ops.notification.levelUp.congrats.header(), level=levelStr, maxLevel=maxLevel)
                text = HOQuestAchievesFormatter.formatQuestAchieves(data.get(b'detailedRewards', {}).get(questsMap[level], {}), asBattleFormatter=False, processTokens=False)
                formatted = g_settings.msgTemplates.format(b'InformationHeaderSysMessage', ctx={b'header': header, b'text': text})
                messages.append(MessageData(formatted, levelSettings))

            callback(messages)
        else:
            callback([MessageData(None, None)])
        return

    @staticmethod
    def _getTemplateName():
        return b'levelUpRewardsReceived'

    @classmethod
    def _deleteColorAndFontAccentuation(cls, text):
        regex = re.compile(b"(color='#.*?'|<b>|</b>)")
        cleanText = re.sub(regex, b'', text)
        return cleanText

    @classmethod
    def _isQuestOfThisGroup(cls, questID):
        return questID.startswith(HO_LEVEL_PREFIX)


class HOPiggyBankRewardFormatter(AsyncTokenQuestsSubFormatter):
    _eventsCache = dependency.descriptor(IEventsCache)
    _hoController = dependency.descriptor(IHolidayOpsController)

    @adisp_async
    @adisp_process
    def format(self, message, callback):
        isSynced = yield self._waitForSyncItems()
        if not isSynced:
            callback([MessageData(None, None)])
            return
        else:
            templateName = b'InformationHeaderSysMessage'
            data = message.data or {}
            completedQuestIDs = data.get(b'completedQuestIDs', set())
            detailedRewards = data.get(b'detailedRewards', {})
            mergedRewards = defaultdict(list)
            for qID in completedQuestIDs:
                for bonus, value in detailedRewards.get(qID, {}).items():
                    mergedRewards[bonus].extend(value)

            rewardsCount = sum([len(rewards) for rewards in mergedRewards.values()])
            titleBase = R.strings.system_messages.holidayOps.piggyBank
            title = backport.text(titleBase.rewards.title() if rewardsCount > 1 else titleBase.reward.title())
            text = self._achievesFormatter.formatQuestAchieves(mergedRewards, asBattleFormatter=False, processCustomizations=True)
            if self._hoController.isFinished():
                text = (b'<br/>').join((
                 backport.text(R.strings.system_messages.holidayOps.piggyBank.rewards.text()), text))
            formatted = g_settings.msgTemplates.format(templateName, ctx={b'header': title, b'text': text})
            settings = self._getGuiSettings(message, templateName, priorityLevel=NotificationPriorityLevel.LOW)
            callback([MessageData(formatted, settings)])
            return

    @classmethod
    def _isQuestOfThisGroup(cls, questID):
        return questID.startswith(HO_PIGGY_BANK_MARATHON_PREFIX)


class ChallengeProgressionRewardFormatter(AsyncTokenQuestsSubFormatter):
    __MESSAGE_TEMPLATE = b'celebrityReward'
    __QUEST_PREFIX = CelebrityQuestTokenParts.MARATHON_PREFIX
    __MARATHON_MASTERY_PREFIX = CelebrityQuestTokenParts.MARATHON_MASTERY_PREFIX
    __celebritySceneController = dependency.descriptor(ICelebritySceneController)

    def __init__(self):
        super(ChallengeProgressionRewardFormatter, self).__init__()
        self._achievesFormatter = HOChallengeAchievesFormatter()
        return

    @adisp_async
    @adisp_process
    def format(self, message, callback):
        isSynced = yield self._waitForSyncItems()
        if not isSynced:
            callback([MessageData(None, None)])
            return
        else:
            templateName = b'celebrityReward'
            data = message.data or {}
            completedQuestIDs = data.get(b'completedQuestIDs', set())
            rewardsFromQuests = getRewardsForQuests(message, completedQuestIDs)
            rewards = [
             self._achievesFormatter.formatQuestAchieves(rewardsFromQuests, asBattleFormatter=False)]
            result = (b'<br/>').join(rewards) if any(rewards) else b''
            totalQuests = self.__celebritySceneController.questsCount
            completedQuestsCount = self.__celebritySceneController.completedQuestsCount
            resShortCut = R.strings.system_messages.holidayOps.celebrityChallenge.questReward
            if totalQuests == completedQuestsCount:
                title = backport.text(resShortCut.final.title())
            else:
                title = backport.text(resShortCut.title(), count=completedQuestsCount, total=totalQuests)
            formatted = g_settings.msgTemplates.format(templateName, ctx={b'title': title, b'rewards': result})
            settings = self._getGuiSettings(message, templateName, NotificationPriorityLevel.LOW)
            callback([MessageData(formatted, settings)])
            return

    @classmethod
    def _isQuestOfThisGroup(cls, questID):
        return questID.startswith(cls.__QUEST_PREFIX) and not questID.startswith(cls.__MARATHON_MASTERY_PREFIX)
