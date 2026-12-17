from __future__ import absolute_import
import logging, BigWorld
from account_helpers import AccountSettings
from account_helpers.AccountSettings import SeniorityAwards
from account_helpers.settings_core.settings_constants import SeniorityAwardsStorageKeys
from frameworks.wulf import ViewFlags
from gui import SystemMessages
from gui.impl import backport
from gui.impl.auxiliary.rewards_helper import getRewardRendererModelPresenter, DEF_COMPENSATION_PRESENTERS
from gui.impl.auxiliary.tooltips.compensation_tooltip import CompensationTooltipContent, VehicleCompensationTooltipContent
from gui.impl.gen import R
from gui.impl.gen.view_models.views.loot_box_compensation_tooltip_model import LootBoxCompensationTooltipModel
from gui.impl.lobby.seniority_awards.seniority_awards_sounds import playSound, LootBoxViewEvents
from gui.shared import g_eventBus
from gui.shared.events import GameEvent
from gui.shared.notifications import NotificationPriorityLevel
from helpers import dependency
from skeletons.account_helpers.settings_core import ISettingsCore
from skeletons.gui.game_control import ISeniorityAwardsController
_logger = logging.getLogger(__name__)

def getVehicleCD(value):
    try:
        vehicleCD = int(value)
    except ValueError:
        _logger.warning(b'Wrong vehicle compact descriptor: %s!', value)
        return

    return vehicleCD
    return


@dependency.replace_none_kwargs(settings=ISettingsCore)
def isSeniorityAwardsSystemNotificationShowed(notification, settings=None):
    from account_helpers.settings_core.ServerSettingsManager import SETTINGS_SECTIONS
    return settings.serverSettings.getSection(SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE).get(notification)


def setSeniorityAwardEventStateSetting(value):
    setSeniorityAwardsServerSetting({(SeniorityAwardsStorageKeys.SENIORITY_AWARDS_ON_PAUSE_NOTIFICATION_SHOWED): value})
    return


@dependency.replace_none_kwargs(settings=ISettingsCore)
def setSeniorityAwardsServerSetting(settingsSection, settings=None):
    from account_helpers.settings_core.ServerSettingsManager import SETTINGS_SECTIONS
    settings.serverSettings.setSections([SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE], settingsSection)
    return


@dependency.replace_none_kwargs(seniorityAwardsController=ISeniorityAwardsController)
def getRewardCategoryForUI(seniorityAwardsController=None):
    rewardCategory = seniorityAwardsController.rewardCategory
    testGroup = seniorityAwardsController.testGroup
    return formatRewardCategoryForUI(rewardCategory, testGroup)


def formatRewardCategoryForUI(category, testGroup):
    if category and testGroup:
        return (b'{}_{}').format(category, testGroup)
    return category or testGroup


@dependency.replace_none_kwargs(seniorityAwardsController=ISeniorityAwardsController)
def isWelcomeScreenNeeded(seniorityAwardsController=None):
    eventPrefix = seniorityAwardsController.config.eventPrefix
    if not eventPrefix:
        return False
    settings = AccountSettings.getSettings(SeniorityAwards.SETTINGS)
    return eventPrefix not in settings.get(SeniorityAwards.IS_WELCOME_SCREEN_SHOWN, set())


@dependency.replace_none_kwargs(seniorityAwardsController=ISeniorityAwardsController)
def markWelcomeScreenShown(seniorityAwardsController=None):
    eventPrefix = seniorityAwardsController.config.eventPrefix
    if not eventPrefix:
        return
    settings = AccountSettings.getSettings(SeniorityAwards.SETTINGS)
    settings.setdefault(SeniorityAwards.IS_WELCOME_SCREEN_SHOWN, set()).add(eventPrefix)
    AccountSettings.setSettings(SeniorityAwards.SETTINGS, settings)
    return


def showRestrictedSysMessage():

    def _showRestrictedSysMessage():
        SystemMessages.pushMessage(text=backport.text(R.strings.lootboxes.restrictedMessage.body()), type=SystemMessages.SM_TYPE.ErrorHeader, priority=NotificationPriorityLevel.HIGH, messageData={b'header': (backport.text(R.strings.lootboxes.restrictedMessage.header()))})
        return

    BigWorld.callback(0.0, _showRestrictedSysMessage)
    return


def showVehicleSelectionTimeoutError():
    SystemMessages.pushMessage(text=backport.text(R.strings.system_messages.seniority_awards.selection_timeout()), type=SystemMessages.SM_TYPE.Warning, priority=NotificationPriorityLevel.MEDIUM)
    return


def showVehicleSelectionMultipleTokensError():
    SystemMessages.pushMessage(text=backport.text(R.strings.system_messages.seniority_awards.selection_multiple_tokens()), type=SystemMessages.SM_TYPE.Error, priority=NotificationPriorityLevel.MEDIUM)
    return


def fireCloseToHangar():
    playSound(LootBoxViewEvents.ENTRY_VIEW_EXIT)
    _closeLootBoxWindows()
    return


def getLootboxRendererModelPresenter(reward):
    return getRewardRendererModelPresenter(reward, None, DEF_COMPENSATION_PRESENTERS)


def getRewardTooltipContent(event):
    tContent = R.views.common.tooltip_window.loot_box_compensation_tooltip.LootBoxCompensationTooltipContent()
    if event.contentID == tContent:
        tooltipData = {b'iconBefore': (event.getArgument(b'iconBefore', b'')), b'labelBefore': (event.getArgument(b'labelBefore', b'')), 
           b'iconAfter': (event.getArgument(b'iconAfter', b'')), 
           b'labelAfter': (event.getArgument(b'labelAfter', b'')), 
           b'bonusName': (event.getArgument(b'bonusName', b''))}
        return CompensationTooltipContent(content=tContent, viewFlag=ViewFlags.VIEW, model=LootBoxCompensationTooltipModel, **tooltipData)
    else:
        tContent = R.views.common.tooltip_window.loot_box_compensation_tooltip.LootBoxVehicleCompensationTooltipContent()
        if event.contentID == tContent:
            tooltipData = {b'iconBefore': (event.getArgument(b'iconBefore', b'')), b'labelBefore': (event.getArgument(b'labelBefore', b'')), 
               b'iconAfter': (event.getArgument(b'iconAfter', b'')), 
               b'labelAfter': (event.getArgument(b'labelAfter', b'')), 
               b'bonusName': (event.getArgument(b'bonusName', b'')), 
               b'vehicleName': (event.getArgument(b'vehicleName', b'')), 
               b'vehicleType': (event.getArgument(b'vehicleType', b'')), 
               b'isElite': (event.getArgument(b'isElite', True)), 
               b'vehicleLvl': (event.getArgument(b'vehicleLvl', b''))}
            return VehicleCompensationTooltipContent(**tooltipData)
        return


def _closeLootBoxWindows():
    g_eventBus.handleEvent(GameEvent(GameEvent.CLOSE_LOOT_BOX_WINDOWS))
    return
