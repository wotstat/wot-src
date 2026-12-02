from __future__ import absolute_import
from future.utils import viewitems
from adisp import adisp_process
from gui.Scaleform.daapi.view.lobby.customization.context.styled_mode import StyledMode
from gui.customization.constants import CustomizationModes
from gui.server_events.bonuses import getNonQuestBonuses
from gui.shared.gui_items import GUI_ITEM_TYPE, GUI_ITEM_TYPE_INDICES
from helpers import dependency
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.ho_constants import CollectionName
from holiday_ops.gui.impl.lobby.helpers.ho_bonus_packer import getHOMarketplaceRewardBonuses
from holiday_ops.gui.impl.lobby.ho_views_helpers import marketPlaceKeySortOrder
from holiday_ops_common.settings import MarketplaceConsts
from shared_utils import awaitNextFrame
from skeletons.gui.customization import ICustomizationService
from skeletons.gui.shared import IItemsCache
_COLLECTIONS_UI_IDS_MAP = {b'gift': (CollectionName.GIFTSYSTEM), 
   b'cat': (CollectionName.CAT), 
   b'atm': (CollectionName.ATM), 
   b'gift2': (CollectionName.GIFT2), 
   b'bro': (CollectionName.BRO), 
   b'dog': (CollectionName.DOG), 
   b'surprise': (CollectionName.SURPRISE), 
   b'newyear': (CollectionName.NEWYEAR), 
   b'christmas': (CollectionName.CHRISTMAS), 
   b'oriental': (CollectionName.ORIENTAL), 
   b'fairytale': (CollectionName.FAIRYTALE), 
   b'mega': (CollectionName.MEGA), 
   b'soviet': (CollectionName.SOVIET), 
   b'modernWestern': (CollectionName.MODERNWESTERN), 
   b'traditionalWestern': (CollectionName.TRADITIONALWESTERN), 
   b'asian': (CollectionName.ASIAN)}

def _getItemTypeID(itemTypeName):
    if itemTypeName == b'projection_decal':
        itemTypeID = GUI_ITEM_TYPE.PROJECTION_DECAL
    elif itemTypeName == b'personal_number':
        itemTypeID = GUI_ITEM_TYPE.PERSONAL_NUMBER
    else:
        itemTypeID = GUI_ITEM_TYPE_INDICES.get(itemTypeName)
    return itemTypeID


def getMarketItemBonusesFromItem(item):
    actions = item.getActions()
    rewards = actions.get(MarketplaceConsts.BUY_REWARDS)
    if rewards:
        bonuses = []
        for _, _, bonusData in rewards:
            bonuses.extend(createBonuses(bonusData))

        return bonuses
    return []


def getMarketRewards(item, isMerge=False):
    bonuses = getMarketItemBonusesFromItem(item)
    return getHOMarketplaceRewardBonuses(bonuses, isMerge, sortKey=(lambda b: marketPlaceKeySortOrder(*b)))


def createBonuses(bonusData):
    bonuses = []
    for name, value in viewitems(bonusData):
        for bonus in getNonQuestBonuses(name, value):
            bonuses.append(bonus)

    return bonuses


@dependency.replace_none_kwargs(service=ICustomizationService)
def bonusChecker(rewardsData, service=None):
    for rewardType, rewards in viewitems(rewardsData):
        if rewardType != b'customizations':
            continue
        for reward in rewards:
            guiType = _getItemTypeID(reward.get(b'custType'))
            item = service.getItemByID(guiType, reward.get(b'id'))
            if item.isInInventory or item.installedCount():
                return True

    return False


def getKitName(item):
    splitID = item.getID().split(b':')
    if len(splitID) > 2:
        name = splitID[2]
    else:
        name = splitID[1]
    return _COLLECTIONS_UI_IDS_MAP.get(name, CollectionName.UNDEFINED).value


@adisp_process
@dependency.replace_none_kwargs(service=ICustomizationService, itemsCache=IItemsCache)
def showStyleFromMarketPlace(styleID, vehInvID, service=None, itemsCache=None):
    yield awaitNextFrame()

    def styleCallback():
        if styleID is not None:
            style = service.getItemByID(GUI_ITEM_TYPE.STYLE, styleID)
            vehicle = itemsCache.items.getVehicle(vehInvID)
            installedOn = style.getInstalledVehicles()
            if vehicle.intCD not in installedOn:
                ctx = service.getCtx()
                ctx.changeMode(CustomizationModes.STYLE_2D)
                ctx.mode.installItem(style.intCD, StyledMode.STYLE_SLOT)
        return

    service.showCustomization(vehInvID, callback=styleCallback)
    return
