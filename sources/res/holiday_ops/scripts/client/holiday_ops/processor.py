from __future__ import absolute_import
import logging, typing
from future.utils import viewvalues, viewitems
import BigWorld, AccountCommands
from festivity.base import BaseFestivityProcessor
from gui import SystemMessages
from gui.SystemMessages import SM_TYPE
from gui.impl import backport
from gui.impl.gen import R
from gui.server_events.bonuses import getMergedBonusesFromDicts
from gui.shared.gui_items import GUI_ITEM_TYPE
from gui.shared.gui_items.processors import Processor, makeI18nError, plugins, makeSuccess, makeError
from gui.shared.gui_items.processors.plugins import SyncValidator
from gui.shared.notifications import NotificationPriorityLevel
from helpers import dependency
from holiday_ops.gui.impl.lobby.dialogs.dialogs import showDiscountDialog, showResourcesConvertDialog, showFullscreenConfirmDialog
from holiday_ops.gui.impl.lobby.marketplace import bonusChecker
from holiday_ops.gui.shared.event_dispatcher import pushHOAttached3DRewardsMessage
from holiday_ops.helpers.gift_machine_helper import getCoinPrice
from holiday_ops.helpers.ho_marketplace_helper import getHOMarketplaceConfig, calcMarketplaceItemDiscount
from holiday_ops.helpers.ho_resource_collecting_helper import getNextCollectingDescr, isExtraCollectingAvailable
from holiday_ops.messenger.formatters.service_channel import HOQuestAchievesFormatter
from holiday_ops.skeletons.game_control import IHolidayOpsController
from holiday_ops_common import ho_account_commands
from holiday_ops_common.items import holiday_ops
from items.components.c11n_constants import Rarity
from holiday_ops_common.ho_constants import HO_CURRENCY_NAME_TO_IDX, HOCurrency, HO_CURRENCY_IDX_TO_NAME, CurrentHOConstants, getObjectByType, TOY_USUAL_TYPES
from holiday_ops.messenger.m_constants import SCH_CLIENT_MSG_TYPE
from holiday_ops_common.configs.general_config import GeneralConfig
from skeletons.festivity_factory import IFestivityFactory
from skeletons.gui.customization import ICustomizationService
from skeletons.gui.shared import IItemsCache
from skeletons.gui.system_messages import ISystemMessages
_logger = logging.getLogger()
if typing.TYPE_CHECKING:
    from typing import Callable
    from gui.impl.lobby.dialogs.full_screen_dialog_view import FullScreenDialogBaseView
    from holiday_ops_common.configs.marketplace_config import CategoryItem
    from frameworks import wulf

class CommandsProcessor(BaseFestivityProcessor):

    def hangToy(self, toyID, slotID, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_SLOT_FILL, (slotID, toyID), callback)
        return

    def applyVariadicDiscount(self, goodiesID, discountID, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_SELECT_DISCOUNT, (goodiesID, discountID), callback)
        return

    def sendSeen(self, slotID):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_SEE_INVENTORY_TOYS, (slotID,))
        return

    def chooseXPBonus(self, choiceID):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_CHOOSE_XP_BONUS, (choiceID,))
        return

    def convertResources(self, initialResourceID, receivedResourceID, initialValue, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_CONVERT_RESOURCES, (
         initialResourceID, receivedResourceID, initialValue), callback)
        return

    def buyMarketplaceItem(self, categoryID, itemID, resourceID, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_BUY_MARKETPLACE_ITEM, (
         categoryID, itemID, resourceID), callback)
        return

    def buyCelebrityQuest(self, guestName, questIndex, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_COMPLETE_GUEST_QUEST, (questIndex, guestName), callback)
        return

    def buyObjectLevel(self, objectName, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_UPGRADE_OBJECT_LEVEL, (objectName,), callback)
        return

    def buyNyCoins(self, resourceID, amount, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_BUY_GIFT_MACHINE_COINS, (resourceID, amount), callback)
        return

    def setHangarName(self, titleIndex, descriptionIndex, callback=None):
        mask = GeneralConfig.makeHangarNameMask(titleIndex, descriptionIndex)
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_SET_HANGAR_NAME_MASK, (mask,), callback)
        return

    def collectResources(self, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_MANUAL_RESOURCE_COLLECTING, (1,), callback)
        return

    def addToys(self, toysDict=None):
        toysToAdd = []
        if toysDict:
            for slotID, data in viewitems(toysDict):
                for toyID, count in viewitems(data):
                    toysToAdd.extend([slotID, toyID, count])

        else:
            for slot in holiday_ops.g_cache.slots:
                toys = [toy for toy in viewvalues(holiday_ops.g_cache.toys) if toy.type == slot.type]
                for toy in toys:
                    toysToAdd.extend([slot.id, toy.id, 1])

        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_ADD_TOYS_DEV, (toysToAdd,))
        return

    def addResource(self, count, resType):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_ADD_RESOURCES_DEV, (count, resType))
        return

    def getNYPiggyBankRewards(self, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_GET_HO_PIGGY_BANK_REWARDS, (1,), callback)
        return

    def buySack(self, level=1, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_BUY_SACK_LEVEL, (level,), callback)
        return

    def buyMasteryReward(self, callback=None):
        self._perform(ho_account_commands.CMD_HOLIDAY_OPS_BUY_MASTERY_CHALLENGE_REWARD, (), callback)
        return


class ApplyVehicleDiscountProcessor(Processor):
    _CUSTOM_ERRORS_MAP = {b'wrong variadicDiscountID': b'noDiscounts', 
       b'missing variadic discount': b'noDiscounts', 
       b'discount already exists': b'alreadyActive', 
       b'vehicle already in inventory': b'alreadyBought', 
       b'goodieID': b'noDiscountForVehicle', 
       b'Goodie with id': b'noDiscountForVehicle'}
    _festivityFactory = dependency.descriptor(IFestivityFactory)

    def __init__(self, vehicle, discountValue, goodiesID, discountID, **kwargs):
        confirmators = [
         plugins.AsyncDialogConfirmator(showDiscountDialog, vehicle, discountValue)]
        super(ApplyVehicleDiscountProcessor, self).__init__(confirmators)
        self.__goodiesID = goodiesID
        self.__discountID = discountID
        return

    def _errorHandler(self, code, errStr=b'', ctx=None):
        clientErrKey = b''
        for errorMarker, errKey in viewitems(self._CUSTOM_ERRORS_MAP):
            if errStr.startswith(errorMarker):
                clientErrKey = errKey
                break

        serverError = R.strings.system_messages.holidayOps.applyVehicleDiscount.server_error
        if clientErrKey:
            errorStr = backport.text(serverError.dyn(clientErrKey)())
        else:
            errorStr = backport.text(serverError())
        return makeError(errorStr, msgType=SM_TYPE.ErrorSimple, auxData={b'clientErrKey': clientErrKey})

    def _request(self, callback):
        _logger.debug(b'Make server request to apply vehicle discount goodiesID: %s, discountID: %s', self.__goodiesID, self.__discountID)
        self._festivityFactory.getProcessor().applyVariadicDiscount(self.__goodiesID, self.__discountID, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class HangToyProcessor(Processor):
    _festivityFactory = dependency.descriptor(IFestivityFactory)

    def __init__(self, toyID, slotID):
        super(HangToyProcessor, self).__init__()
        self.__toyID = toyID
        self.__slotID = slotID
        self.addPlugins([ToyHangValidator(slotID)])
        return

    def _errorHandler(self, code, errStr=b'', ctx=None):
        return makeError(backport.text(R.strings.system_messages.holidayOps.hangToy.server_error()))

    def _request(self, callback):
        self._festivityFactory.getProcessor().hangToy(self.__toyID, self.__slotID, (lambda resultID, errorStr, ext: self._response(resultID, callback, ctx=ext, errStr=errorStr)))
        return


class ConvertResourcesProcessor(Processor):
    _festivityFactory = dependency.descriptor(IFestivityFactory)
    __systemMessages = dependency.descriptor(ISystemMessages)

    def __init__(self, fromResourceType, fromValue, toResourceType, toValue, confirmator=showResourcesConvertDialog):
        confirmators = [
         plugins.AsyncDialogConfirmator(confirmator, fromResourceType, fromValue, toResourceType, toValue)]
        super(ConvertResourcesProcessor, self).__init__(confirmators)
        self.__fromResourceType = fromResourceType
        self.__fromValue = fromValue
        self.__toResourceType = toResourceType
        self.__toValue = toValue
        return

    def _successHandler(self, code, ctx=None):
        serviceChannel = self.__systemMessages.proto.serviceChannel
        serviceChannel.pushClientMessage(b'', SCH_CLIENT_MSG_TYPE.HO_RESOURCES_CONVERTED_MESSAGE, auxData={b'resourceType': (self.__fromResourceType), 
           b'value': (self.__fromValue), 
           b'exchangeType': b'decrease'})
        serviceChannel.pushClientMessage(b'', SCH_CLIENT_MSG_TYPE.HO_RESOURCES_CONVERTED_MESSAGE, auxData={b'resourceType': (self.__toResourceType), 
           b'value': (self.__toValue), 
           b'exchangeType': b'increase'})
        return makeSuccess(userMsg=b'', auxData=ctx)

    def _errorHandler(self, code, errStr=b'', ctx=None):
        return makeError(backport.text(R.strings.system_messages.holidayOps.convertingResources.error()), msgType=SM_TYPE.ErrorSimple)

    def _request(self, callback):
        self._festivityFactory.getProcessor().convertResources(HO_CURRENCY_NAME_TO_IDX.get(self.__fromResourceType), HO_CURRENCY_NAME_TO_IDX.get(self.__toResourceType), self.__fromValue, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class SetHangarNameProcessor(Processor):
    __festivityFactory = dependency.descriptor(IFestivityFactory)

    def __init__(self, cityTitleIdx, cityDesrictionIdx):
        super(SetHangarNameProcessor, self).__init__()
        self.__titleIdx = cityTitleIdx
        self.__descriptionIdx = cityDesrictionIdx
        return

    def _request(self, callback):
        self.__festivityFactory.getProcessor().setHangarName(self.__titleIdx, self.__descriptionIdx, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class _BuyProcessor(Processor):

    def _errorHandler(self, code, errStr=b'', ctx=None):
        buyingError = R.strings.system_messages.holidayOps.buying.errors
        if code == AccountCommands.RES_CENTER_DISCONNECTED:
            errorStr = backport.text(buyingError.server_error_centerDown())
        elif b'Insufficient amount' in errStr:
            errorStr = backport.text(buyingError.not_enough_resource())
        else:
            errorStr = backport.text(buyingError.server_error())
        return makeError(errorStr, msgType=SM_TYPE.ErrorSimple)


class BuyMarketplaceItemProcessor(_BuyProcessor):
    __systemMessages = dependency.descriptor(ISystemMessages)
    _festivityFactory = dependency.descriptor(IFestivityFactory)
    _itemsCache = dependency.descriptor(IItemsCache)

    def __init__(self, item, categoryID, itemID, resourceID, dialog, parent=None):
        categoryName = getHOMarketplaceConfig().getCategoryNameByID(categoryID)
        confirmators = [plugins.AsyncDialogConfirmator(showFullscreenConfirmDialog, dialog, parent)]
        super(BuyMarketplaceItemProcessor, self).__init__(confirmators)
        prevNYLevel = self._itemsCache.items.festivity.getPrevHOLevel(categoryName)
        self.__categoryID = categoryID
        self.__itemID = itemID
        self.__resourceID = HO_CURRENCY_NAME_TO_IDX.get(resourceID)
        discount = calcMarketplaceItemDiscount(item, categoryName)
        self.__price = item.getTotalPrice(bonusChecker, prevNYLevel, discount)
        return

    def _errorHandler(self, code, errStr=b'', ctx=None):
        return makeError(backport.text(R.strings.system_messages.holidayOps.marketplace.errors.server_error()), msgType=SM_TYPE.ErrorSimple)

    def _successHandler(self, code, ctx=None):
        serviceChannel = self.__systemMessages.proto.serviceChannel
        serviceChannel.pushClientMessage(b'', msgType=SCH_CLIENT_MSG_TYPE.HO_CURRENCY_FINANCIAL_OPERATION_MESSAGE, auxData={b'itemBought': (backport.text(R.strings.system_messages.holidayOps.marketplace.collectionBought())), 
           b'price': (self.__price), 
           b'resourceType': (HO_CURRENCY_IDX_TO_NAME.get(self.__resourceID))})
        serviceChannel.pushClientMessage(b'', msgType=SCH_CLIENT_MSG_TYPE.HO_COLLECTION_REWARD_MESSAGE, auxData=ctx)
        return makeSuccess(userMsg=b'', auxData=ctx)

    def _request(self, callback):
        _logger.debug(b'Make server request to buy collection:(categoryID - %s, itemID - %s, resourceID - %s)', self.__categoryID, self.__itemID, self.__resourceID)
        self._festivityFactory.getProcessor().buyMarketplaceItem(self.__categoryID, self.__itemID, self.__resourceID, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class BuyCelebrityQuestProcessor(_BuyProcessor):
    _festivityFactory = dependency.descriptor(IFestivityFactory)

    def __init__(self, guestName, questIndex, dialog, parent=None):
        confirmators = [
         plugins.AsyncDialogConfirmator(showFullscreenConfirmDialog, dialog, parent)]
        super(BuyCelebrityQuestProcessor, self).__init__(confirmators)
        self.__guestName = guestName
        self.__questIndex = questIndex
        return

    def _successHandler(self, code, ctx=None):
        msg = b''
        return makeSuccess(userMsg=msg, auxData=ctx)

    def _request(self, callback):
        _logger.debug(b'Make server request to buy quest:(guestName - %s, questIndex - %s)', self.__guestName, self.__questIndex)
        self._festivityFactory.getProcessor().buyCelebrityQuest(self.__guestName, self.__questIndex, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


NOTIFICATION_RARITY_RANGE = [
 Rarity.RARE]

class HOLootBoxOpenProcessor(Processor):
    __systemMessages = dependency.descriptor(ISystemMessages)
    __hoController = dependency.descriptor(IHolidayOpsController)
    __customizationService = dependency.descriptor(ICustomizationService)

    def __init__(self, lootBoxItem, count=1):
        super(HOLootBoxOpenProcessor, self).__init__()
        self.__lootBox = lootBoxItem
        self.__count = count
        self.__prevCollectedToys = self.__hoController.getAllCollectedToysId()
        return

    def _errorHandler(self, code, errStr=b'', ctx=None):
        defaultKey = b'lootboxes/open/server_error'
        return makeI18nError((b'/').join((defaultKey, errStr)), defaultKey)

    def _successHandler(self, code, ctx=None):
        bonuses = getMergedBonusesFromDicts(ctx[b'bonus'])
        fmt = HOQuestAchievesFormatter.formatQuestAchieves(bonuses, False)
        if fmt is not None:
            SystemMessages.pushMessage(fmt, SystemMessages.SM_TYPE.LootBoxRewards, priority=NotificationPriorityLevel.LOW)
        for item in self._getAttachments(ctx):
            attachment = self.__customizationService.getItemByID(GUI_ITEM_TYPE.ATTACHMENT, item.get(b'id'))
            if attachment.rarity in NOTIFICATION_RARITY_RANGE:
                pushHOAttached3DRewardsMessage({b'bonuses': {b'customizations': [item]}})

        for bonuses in ctx[b'bonus']:
            nyToys = bonuses.get(CurrentHOConstants.TOYS)
            if nyToys is None:
                continue
            for toysData in viewvalues(nyToys):
                newCount = 0
                for toyId in toysData:
                    if toyId not in self.__prevCollectedToys:
                        newCount += 1
                        self.__prevCollectedToys.add(toyId)

                toysData[b'newCount'] = newCount

        return super(HOLootBoxOpenProcessor, self)._successHandler(code, ctx)

    def _request(self, callback):
        _logger.debug(b'Make server request to open loot box by id: %r, count: %d', self.__lootBox, self.__count)
        BigWorld.player().tokens.openLootBox(self.__lootBox.getID(), self.__count, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return

    @staticmethod
    def _getAttachments(ctx):
        attachments = []
        rawBonuses = ctx[b'bonus']
        for rawBonus in rawBonuses:
            customItems = rawBonus.get(b'customizations', [])
            for item in customItems:
                if item.get(b'custType', b'') == b'attachment' and item.get(b'value', 0) > 0:
                    attachments.append(item)

        return attachments


class ApplyHOCoinProcessor(HOLootBoxOpenProcessor):

    def _errorHandler(self, code, errStr=b'', ctx=None):
        text = R.strings.system_messages.holidayOps.coin23.apply.server_error
        dynamicText = R.strings.system_messages.holidayOps.coin23.apply.server_error.dyn(errStr)
        return makeError(backport.text(dynamicText() if dynamicText else text()), msgType=SM_TYPE.ErrorSimple)


class BuyHOCoinProcessor(_BuyProcessor):
    _systemMessages = dependency.descriptor(ISystemMessages)
    _festivityFactory = dependency.descriptor(IFestivityFactory)

    def __init__(self, resourceType, amount):
        price = amount * getCoinPrice()
        confirmators = [ResourceTypeValidator(resourceType), BuyCoinsCountValidator(amount),
         ResourceEnoughValidator(resourceType, price)]
        super(BuyHOCoinProcessor, self).__init__(confirmators)
        self.__resourceID = HO_CURRENCY_NAME_TO_IDX.get(resourceType)
        self.__amount = amount
        self.__price = price
        return

    def _successHandler(self, code, ctx=None):
        serviceChannel = self._systemMessages.proto.serviceChannel
        serviceChannel.pushClientMessage(b'', msgType=SCH_CLIENT_MSG_TYPE.HO_CURRENCY_FINANCIAL_OPERATION_MESSAGE, auxData={b'itemBought': (backport.text(R.strings.system_messages.holidayOps.giftMachine.tokenBought(), count=self.__amount)), 
           b'price': (self.__price), 
           b'resourceType': (HO_CURRENCY_IDX_TO_NAME.get(self.__resourceID))})
        return makeSuccess(b'')

    def _errorHandler(self, code, errStr=b'', ctx=None):
        if code == AccountCommands.RES_CENTER_DISCONNECTED:
            errStr = b'server_error_centerDown'
        elif b'Insufficient amount' in errStr:
            errStr = b'not_enough_resource'
        elif b'Invalid amount count' in errStr:
            errStr = b'invalid_coins_count'
        elif b'Invalid resource id' in errStr:
            errStr = b'invalid_resource_type'
        else:
            errStr = b'server_error_centerDown'
        return makeError(backport.text(R.strings.system_messages.holidayOps.coin23.buying.errors.dyn(errStr)()), msgType=SM_TYPE.ErrorSimple)

    def _request(self, callback):
        _logger.debug(b'Make server request to buy nyCoins:(resourceType - %s, amount - %s)', self.__resourceID, self.__amount)
        self._festivityFactory.getProcessor().buyNyCoins(self.__resourceID, self.__amount, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class BuyObjectLevel(Processor):
    _festivityFactory = dependency.descriptor(IFestivityFactory)

    def __init__(self, objectName, dialog=None, parent=None):
        confirmators = None
        if dialog is not None:
            confirmators = [
             plugins.AsyncDialogConfirmator(showFullscreenConfirmDialog, dialog, parent)]
        super(BuyObjectLevel, self).__init__(confirmators)
        self.__objectName = objectName
        return

    def _errorHandler(self, code, errStr=b'', ctx=None):
        return makeError(backport.text(R.strings.system_messages.holidayOps.objectLevelUp.error()))

    def _successHandler(self, code, ctx=None):
        msg = b''
        return makeSuccess(userMsg=msg, auxData=ctx)

    def _request(self, callback):
        _logger.debug(b'Make server request to upgrade customization object:(objectName - %s)', self.__objectName)
        self._festivityFactory.getProcessor().buyObjectLevel(self.__objectName, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class CollectingResourcesProcessor(Processor):
    _festivityFactory = dependency.descriptor(IFestivityFactory)
    __systemMessages = dependency.descriptor(ISystemMessages)

    def __init__(self):
        super(CollectingResourcesProcessor, self).__init__()
        self.__resources = {}
        collectingDescr = getNextCollectingDescr()
        if collectingDescr is not None:
            self.__resources = collectingDescr.getResources(isExtraCollectingAvailable())
        return

    def _errorHandler(self, code, errStr=b'', ctx=None):
        return makeError(backport.text(R.strings.system_messages.holidayOps.collectingResources.server_error.common()), msgType=SM_TYPE.ErrorSimple)

    def _successHandler(self, code, ctx=None):
        serviceChannel = self.__systemMessages.proto.serviceChannel
        serviceChannel.pushClientMessage(b'', SCH_CLIENT_MSG_TYPE.HO_COLLECTING_MESSAGE, auxData={b'resources': (self.__resources)})
        return makeSuccess(auxData=ctx)

    def _request(self, callback):
        _logger.debug(b'Make server request to manual collect resources')
        self._festivityFactory.getProcessor().collectResources((lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class PiggyBankRewardsProcessor(Processor):
    __festivityFactory = dependency.descriptor(IFestivityFactory)

    def _errorHandler(self, code, errStr=b'', ctx=None):
        return makeError(backport.text(R.strings.system_messages.holidayOps.piggyBank.server_error()))

    def _request(self, callback):
        self.__festivityFactory.getProcessor().getNYPiggyBankRewards((lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class ResourceTypeValidator(SyncValidator):

    def __init__(self, resourceID, isEnabled=True):
        super(ResourceTypeValidator, self).__init__(isEnabled)
        self.__resourceID = resourceID
        return

    def _validate(self):
        if self.__resourceID in HOCurrency.ALL:
            return plugins.makeSuccess()
        return plugins.makeError(b'invalid resource type', msgType=SM_TYPE.ErrorSimple)


class BuyCoinsCountValidator(SyncValidator):

    def __init__(self, amount, isEnabled=True):
        super(BuyCoinsCountValidator, self).__init__(isEnabled)
        self.__amount = amount
        return

    def _validate(self):
        if self.__amount > 0:
            return plugins.makeSuccess()
        return plugins.makeError(b'invalid coins count', msgType=SM_TYPE.ErrorSimple)


class ResourceEnoughValidator(SyncValidator):

    def __init__(self, resourceID, price, isEnabled=True):
        super(ResourceEnoughValidator, self).__init__(isEnabled)
        self.__resourceID = resourceID
        self.__price = price
        return

    @dependency.replace_none_kwargs(hoController=IHolidayOpsController)
    def _validate(self, hoController=None):
        balance = hoController.currencies.getResourceBalance(self.__resourceID)
        if balance >= self.__price:
            return plugins.makeSuccess()
        return plugins.makeError(b'Insufficient amount', msgType=SM_TYPE.ErrorSimple)


class BuySackProcessor(_BuyProcessor):
    _festivityFactory = dependency.descriptor(IFestivityFactory)

    def __init__(self, level, parent=None):
        confirmators = [
         SackLevelValidator(level)]
        super(BuySackProcessor, self).__init__(confirmators)
        self.__level = level
        return

    def _successHandler(self, code, ctx=None):
        msg = b''
        return makeSuccess(userMsg=msg, auxData=ctx)

    def _request(self, callback):
        self._festivityFactory.getProcessor().buySack(self.__level, (lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class BuyMasteryRewardProcessor(_BuyProcessor):
    _festivityFactory = dependency.descriptor(IFestivityFactory)

    def _request(self, callback):
        self._festivityFactory.getProcessor().buyMasteryReward((lambda code, errStr, ext: self._response(code, callback, ctx=ext, errStr=errStr)))
        return


class SackLevelValidator(SyncValidator):

    def __init__(self, level, isEnabled=True):
        super(SackLevelValidator, self).__init__(isEnabled)
        self._level = level
        return

    def _validate(self, hoController=None, itemsCache=None):
        from holiday_ops.helpers.celebrity_quests_helpers import getSackOwnerLevel
        currentLevel = getSackOwnerLevel()
        if self._level <= currentLevel or self._level > currentLevel + 1:
            return plugins.makeError(b'Invalid sack type', msgType=SM_TYPE.ErrorSimple)
        return plugins.makeSuccess()


class ToyHangValidator(SyncValidator):

    def __init__(self, slotID, isEnabled=True):
        super(ToyHangValidator, self).__init__(isEnabled)
        self._slotID = slotID
        return

    @dependency.replace_none_kwargs(hoController=IHolidayOpsController)
    def _validate(self, hoController=None):
        slotDescr = hoController.getSlotDescrs()[self._slotID]
        if slotDescr.type in TOY_USUAL_TYPES:
            objectName = getObjectByType(slotDescr.type)
            currentLevel = hoController.customizationObjects.getLevel(objectName)
            slotUnlockLvl = slotDescr.unlockLevelID
            if currentLevel < slotUnlockLvl:
                return plugins.makeError(b'Slot locked', msgType=SM_TYPE.ErrorSimple)
        return plugins.makeSuccess()
