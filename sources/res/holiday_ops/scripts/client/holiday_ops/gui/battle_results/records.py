from __future__ import absolute_import

def registerHOReplayRecordMap():
    from gui.shared.system_factory import registerReplayRecordMap
    from holiday_ops_common.ho_constants import CURRENCY_RECORDS
    registerReplayRecordMap({b'eventCreditsList_ho_battle##credits_gold': (CURRENCY_RECORDS.CREDITS), 
       b'eventCreditsFactor100List_ho_battle##credits_gold': (CURRENCY_RECORDS.CREDITS_FACTOR), 
       b'eventFreeXPList_ho_battle##xp_freeXP': (CURRENCY_RECORDS.FREE_XP), 
       b'eventFreeXPFactor100List_ho_battle##xp_freeXP': (CURRENCY_RECORDS.FREE_XP_FACTOR), 
       b'eventXPList_ho_battle##xp_freeXP': (CURRENCY_RECORDS.XP), 
       b'eventXPFactor100List_ho_battle##xp_freeXP': (CURRENCY_RECORDS.XP_FACTOR)})
    return
