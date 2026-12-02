from __future__ import absolute_import
from constants_utils import ConstInjector
from messenger import m_constants
from shared_utils import CONST_CONTAINER

class SCH_CLIENT_MSG_TYPE(m_constants.SCH_CLIENT_MSG_TYPE, ConstInjector):
    OTG_VEHICLES_RECEIVED = 350
    OTG_ADDITIONAL_REWARDS_RECEIVED = 351
    OTG_COLLECTOR_REWARDS_RECEIVED = 352
    OTG_WDR_COMPENSATION_RECEIVED = 353


class TOOLTIP_CONSTANTS(CONST_CONTAINER):
    ONE_TIME_GIFT_VEHICLE_TOOLTIP = b'oneTimeGiftVehicleTooltip'


ONE_TIME_GIFT_TOOLTIP_SET = (
 TOOLTIP_CONSTANTS.ONE_TIME_GIFT_VEHICLE_TOOLTIP,)
OTG_LOCK_SOURCE_NAME = b'one_time_gift_logic'
OTG_MISSION_TOKEN_PREFIX = b'one_time_gift_mission:'
OTG_MISSION_TOKEN_BONUS_NAME = b'oneTimeGiftMission'
OTG_EQUIPMENT_SET_BONUS_NAME = b'oneTimeGiftEquipmentSet'
OTG_FREE_BRANCH_BONUS_NAME = b'oneTimeGiftFreeBranch'
