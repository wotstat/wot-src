from __future__ import absolute_import
import logging, typing
from collections import namedtuple
from advent_calendar.gui.feature.constants import GUARANTEED_REWARD_GROUP_NAME
from advent_calendar.skeletons import IAdventCalendarController
from helpers import dependency, int2roman
from holiday_ops.helpers.loot_box_helper import LootBoxHelper, parseHORewards
from holiday_ops.toy_info import CurrentToyInfo
from holiday_ops_common.ho_constants import ToyTypes
if typing.TYPE_CHECKING:
    from typing import Dict, List, Optional
    from gui.server_events.bonuses import SimpleBonus
_logger = logging.getLogger(__name__)
LootBoxInfo = namedtuple(b'LootBoxInfo', (b'id', b'name', b'category', b'bonuses'))
_VEHICLES_TIER_THRESHOLD = 8
_HO_TOY_BONUS = b'randomHOToy'
_STYLE_3D_BONUS = b'style_3d'

def isHighTierBonusVehicle(bonus):
    return any(vehicle.level >= _VEHICLES_TIER_THRESHOLD for vehicle, _ in bonus.getVehicles())


def extractCustomizationBonus(bonus):
    value = bonus.getValue()
    if isinstance(value, list):
        value = value[0]
    return bonus.getC11nItem(value)


def extractVehicleBonus(bonus):
    for vehicle, _ in bonus.getVehicles():
        return (b'{vehName} ({vehLevel})').format(vehName=vehicle.userName, vehLevel=int2roman(vehicle.level))

    return b''


def processProbabilityBonuses(probabilityGroups):
    processedBonuses = {}
    for probabilityGroup in probabilityGroups:
        groupName = GUARANTEED_REWARD_GROUP_NAME if probabilityGroup.probability == 1.0 else probabilityGroup.name
        bonusItems = processedBonuses.setdefault(groupName, {}).setdefault(probabilityGroup.probability, {})
        for bonus in parseHORewards(probabilityGroup.bonuses):
            bonusType = _getBonusType(bonus)
            if bonusType == b'customizations':
                item = extractCustomizationBonus(bonus)
                if item is None:
                    continue
                bonusType = item.itemTypeName
                if bonusType == b'style' and item.is3D:
                    bonusType = _STYLE_3D_BONUS
                bonusItem = item.userName
            elif bonus.getName() == b'vehicles':
                bonusItem = extractVehicleBonus(bonus)
            else:
                bonusItem = str(bonus.getValue())
            bonusItems.setdefault(bonusType, set()).add(bonusItem)

    return processedBonuses


def _getBonusType(bonus):
    bonusType = bonus.getName()
    if bonusType == b'currencies':
        return bonus.getCode()
    else:
        if bonusType == b'vehicles':
            if isHighTierBonusVehicle(bonus):
                return b'highTierVehicles'
            return b'lowTierVehicles'
        if bonusType == _HO_TOY_BONUS:
            toyId = bonus.getContext().get(b'toyId')
            if toyId is not None and CurrentToyInfo(toyId).getToyType() == ToyTypes.COLOR_FIR:
                return ToyTypes.COLOR_FIR
        return bonusType


@dependency.replace_none_kwargs(adventController=IAdventCalendarController)
def getLootBoxInfo(adventController=None):
    box = adventController.getRewardsLootBox()
    if not box:
        _logger.warning(b'No LootBox bonuses for progression quests')
        return
    else:
        rawBonuses = adventController.lootBoxesTooltipConfig.boxes.get(box.getID())
        if rawBonuses is None:
            _logger.warning(b'No bonuses for lootbox %d were found', box.getID())
            return
        bonuses = LootBoxHelper.getLootBoxBonuses(rawBonuses.copy(), convertToNyRandom=True)
        if not bonuses:
            return
        return LootBoxInfo(id=box.getID(), name=box.getUserName(), category=box.getCategory(), bonuses=processProbabilityBonuses(bonuses))
