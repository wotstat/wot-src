from __future__ import absolute_import
from constants_utils import ConstInjector
from gui.shop import GoldPurchaseReason, showBuyGoldWebOverlay, Source

def _getParams(reason, price, itemId=None):
    params = {b'reason': reason, 
       b'goldPrice': price, 
       b'source': (Source.EXTERNAL)}
    if itemId is not None:
        params[b'itemId'] = itemId
    return params


def registerShopBuyGold(personality):
    HOGoldPurchaseReason.inject(personality)
    return


class HOGoldPurchaseReason(GoldPurchaseReason, ConstInjector):
    _const_type = str
    SACK = b'sack'
    PET = b'pet'
    MASTERY_REWARD = b'mastery_reward'


def showBuyGoldForSack(fullPrice):
    showBuyGoldWebOverlay(_getParams(HOGoldPurchaseReason.SACK, fullPrice))
    return


def showBuyGoldForPet(fullPrice):
    showBuyGoldWebOverlay(_getParams(HOGoldPurchaseReason.PET, fullPrice))
    return


def showBuyGoldForMasteryReward(fullPrice):
    showBuyGoldWebOverlay(_getParams(HOGoldPurchaseReason.MASTERY_REWARD, fullPrice))
    return
