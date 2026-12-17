from __future__ import absolute_import
import logging
from itertools import chain
import typing
from shared_utils import findFirst
import CommandMapping
from constants import ARENA_GUI_TYPE, ARENA_BONUS_TYPE, ROLE_TYPE, ACTION_TYPE_TO_LABEL, ROLE_TYPE_TO_LABEL
from gui import makeHtmlString
from gui.Scaleform.daapi.view.battle.shared.hint_panel.hint_panel_plugin import HelpHintContext
from gui.impl import backport
from gui.impl.gen import R
from gui.shared.formatters import text_styles
from gui.shared.system_factory import registerIngameHelpPagesBuilders, collectIngameHelpPagesBuilders
from gui.shared.utils.functions import replaceHyphenToUnderscore
from gui.shared.utils.key_mapping import getReadableKey, getVirtualKey
from helpers import dependency
from items.vehicles import getRolesActions
from items.vehicle_mechanics_types import VehicleMechanicKeys
from nations import NAMES as NATIONS_NAMES
from skeletons.gui.game_control import IBattleRoyaleController
from soft_exception import SoftException
from vehicles.mechanics.mechanic_helpers import hasVehicleDescrMechanic, getVehicleMechanicsComponents
if typing.TYPE_CHECKING:
    from skeletons.gui.battle_session import IClientArenaVisitor
    from Vehicle import Vehicle
_logger = logging.getLogger(__name__)

class HelpPagePriority(object):
    DEFAULT = 0
    MAPS = 1
    TRACK_WITHIN_TRACK = 2
    BATTLE_ROYALE = 3
    TURBOSHAFT_ENGINE = 4
    DUAL_GUN = 5
    WHEELED = 6
    BURNOUT = 7
    SIEGE_MODE = 8
    MECHANICS = 9
    ROLE_TYPE = 10
    PILLBOX_SIEGE = 16


def addPage(datailedList, headerTitle, title, descr, keys, image, roleImage=None, roleActions=None, hintCtx=None):
    data = {b'headerTitle': headerTitle, 
       b'title': title, 
       b'descr': descr, 
       b'keys': keys, 
       b'image': image, 
       b'roleImage': roleImage, 
       b'roleActions': roleActions, 
       b'hintCtx': hintCtx}
    datailedList.append(data)
    return


def buildTitle(ctx):
    title = backport.text(R.strings.ingame_help.detailsHelp.default.title())
    return ctx.get(b'vehName') or title


def buildPagesData(ctx):
    detailedList = []
    detailedListOfExclusives = []
    builders = collectIngameHelpPagesBuilders()
    for builder in sorted(builders, key=(lambda item: item.priority()), reverse=True):
        if builder.isSuitableForCtx(ctx):
            pages = builder.buildPages(ctx)
            if builder.isExclusive():
                detailedListOfExclusives.extend(pages)
            else:
                detailedList.extend(pages)

    if detailedListOfExclusives:
        detailedList = detailedListOfExclusives
    selectedIdx = 0
    currentHintCtx = ctx.get(b'currentHintCtx')
    hintContexts = [pageData.pop(b'hintCtx') for pageData in detailedList]
    if currentHintCtx:
        selected = findFirst((lambda p: p == currentHintCtx), hintContexts)
        if selected is not None:
            selectedIdx = hintContexts.index(selected)
    return (
     detailedList, selectedIdx)


class DetailedHelpPagesBuilder(object):
    _SUITABLE_CTX_KEYS = ()

    @classmethod
    def isExclusive(cls):
        return False

    @classmethod
    def isSuitableForCtx(cls, ctx):
        return all(ctx.get(key, False) for key in cls._SUITABLE_CTX_KEYS)

    @classmethod
    def priority(cls):
        return HelpPagePriority.DEFAULT

    @classmethod
    def buildPages(cls, ctx):
        return []

    @classmethod
    def collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        cls._collectHelpCtx(ctx, arenaVisitor, vehicle)
        return cls.isSuitableForCtx(ctx)

    @classmethod
    def _buildKey(cls, virtualKey, keyName, isLong=False):
        return {b'vKey': virtualKey, 
           b'keyName': keyName, 
           b'isLong': isLong}

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        raise NotImplementedError
        return


class SiegeModePagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'isWheeledVehicle', b'hasSiegeMode')

    @classmethod
    def priority(cls):
        return HelpPagePriority.SIEGE_MODE

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        siegeKey = getVirtualKey(CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION)
        siegeKeyName = getReadableKey(CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION)
        keyName = siegeKeyName if siegeKeyName else backport.text(R.strings.ingame_help.detailsHelp.noKey())
        addPage(pages, buildTitle(ctx), backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.twoModes.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.twoModes(), key1=keyName)), [
         cls._buildKey(siegeKey, siegeKeyName)], backport.image(R.images.gui.maps.icons.battleHelp.wheeledHelp.wheel_two_mode()), hintCtx=HelpHintContext.MECHANICS)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'hasSiegeMode'] = vehicle is not None and vehicle.typeDescriptor.hasSiegeMode
        ctx[b'isWheeledVehicle'] = vehicle is not None and vehicle.typeDescriptor.isWheeledVehicle
        return


class BurnOutPagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'hasBurnout',)

    @classmethod
    def priority(cls):
        return HelpPagePriority.BURNOUT

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        breakeKeyName = getReadableKey(CommandMapping.CMD_BLOCK_TRACKS)
        forwardKeyName = getReadableKey(CommandMapping.CMD_MOVE_FORWARD)
        breakeKey = getVirtualKey(CommandMapping.CMD_BLOCK_TRACKS)
        forwardKey = getVirtualKey(CommandMapping.CMD_MOVE_FORWARD)
        keyName1 = breakeKeyName if breakeKeyName else backport.text(R.strings.ingame_help.detailsHelp.noKey())
        keyName2 = forwardKeyName if forwardKeyName else backport.text(R.strings.ingame_help.detailsHelp.noKey())
        addPage(pages, buildTitle(ctx), backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.burnout.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.burnout(), key1=keyName1, key2=keyName2)), [
         cls._buildKey(forwardKey, forwardKeyName), cls._buildKey(breakeKey, breakeKeyName)], backport.image(R.images.gui.maps.icons.battleHelp.wheeledHelp.wheel_burnout()), hintCtx=HelpHintContext.MECHANICS)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'hasBurnout'] = vehicle is not None and vehicle.typeDescriptor.hasBurnout
        return


class WheeledPagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'isFrenchWheeledVehicle',)

    @classmethod
    def priority(cls):
        return HelpPagePriority.WHEELED

    @classmethod
    def buildPages(cls, ctx):
        headerTitle = buildTitle(ctx)
        pages = []
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.stableChassis.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.stableChassis())), [], backport.image(R.images.gui.maps.icons.battleHelp.wheeledHelp.wheel_chassis()), hintCtx=HelpHintContext.MECHANICS)
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.aboutTechnique.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.wheeledVeh.aboutTechnique())), [], backport.image(R.images.gui.maps.icons.battleHelp.wheeledHelp.wheel_details()), hintCtx=HelpHintContext.MECHANICS)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        isWheeledVehicle = vehicle is not None and vehicle.typeDescriptor.isWheeledVehicle
        isFrenchWheeledVehicle = isWheeledVehicle and NATIONS_NAMES[vehicle.typeDescriptor.type.id[0]] == b'france'
        ctx[b'isFrenchWheeledVehicle'] = isFrenchWheeledVehicle
        ctx[b'hasUniqueVehicleHelpScreen'] = ctx.get(b'hasUniqueVehicleHelpScreen') or isFrenchWheeledVehicle
        return


class TrackWithinTrackPagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'isTrackWithinTrack',)

    @classmethod
    def priority(cls):
        return HelpPagePriority.TRACK_WITHIN_TRACK

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        addPage(pages, buildTitle(ctx), backport.text(R.strings.ingame_help.detailsHelp.trackWithinTrack.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.trackWithinTrack.description())), [], backport.image(R.images.gui.maps.icons.battleHelp.trackWithinTrack.roll_away()), hintCtx=HelpHintContext.MECHANICS)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'isTrackWithinTrack'] = isTrack = vehicle is not None and vehicle.typeDescriptor.isTrackWithinTrack
        ctx[b'hasUniqueVehicleHelpScreen'] = ctx.get(b'hasUniqueVehicleHelpScreen') or isTrack
        return


class DualGunPagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'isDualGun',)

    @classmethod
    def priority(cls):
        return HelpPagePriority.DUAL_GUN

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        headerTitle = buildTitle(ctx)
        shootKeyName = getReadableKey(CommandMapping.CMD_CM_SHOOT)
        shootKey = getVirtualKey(CommandMapping.CMD_CM_SHOOT)
        chargeKeyName = getReadableKey(CommandMapping.CMD_CM_CHARGE_SHOT)
        chargeKey = getVirtualKey(CommandMapping.CMD_CM_CHARGE_SHOT)
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.dualGun.volley_fire.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.dualGun.volley_fire())), [
         cls._buildKey(chargeKey, chargeKeyName)], backport.image(R.images.gui.maps.icons.battleHelp.dualGunHelp.volley_fire()), hintCtx=HelpHintContext.MECHANICS)
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.dualGun.quick_fire.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.dualGun.quick_fire())), [
         cls._buildKey(shootKey, shootKeyName)], backport.image(R.images.gui.maps.icons.battleHelp.dualGunHelp.quick_fire()), hintCtx=HelpHintContext.MECHANICS)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'isDualGun'] = isDualGun = vehicle is not None and vehicle.typeDescriptor.isDualgunVehicle
        ctx[b'hasUniqueVehicleHelpScreen'] = ctx.get(b'hasUniqueVehicleHelpScreen') or isDualGun
        return


class BattleRoyalePagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'isBattleRoyale', b'mapGeometryName')
    __battleRoyaleController = dependency.descriptor(IBattleRoyaleController)

    @classmethod
    def priority(cls):
        return HelpPagePriority.BATTLE_ROYALE

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        headerTitle = backport.text(R.strings.ingame_help.detailsHelp.default.title())
        mapGeometryName = ctx[b'mapGeometryName']
        mapResourceName = b'c_' + replaceHyphenToUnderscore(mapGeometryName)
        imagePath = R.images.battle_royale.gui.maps.icons.battleHelp.dyn(mapResourceName)
        if not imagePath.isValid():
            raise SoftException((b'No icons found for map {}').format(mapGeometryName))
        detailedHelpPath = R.strings.ingame_help.detailsHelp.battleRoyale
        patrickImagePath = R.images.battle_royale.gui.maps.st_patrick.icons.battleHelp
        addPage(pages, headerTitle, backport.text(detailedHelpPath.radar.title()), text_styles.mainBig(backport.text(detailedHelpPath.radar.description())), [], backport.image(imagePath.br_radar()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        addPage(pages, headerTitle, backport.text(detailedHelpPath.zone.title()), text_styles.mainBig(backport.text(detailedHelpPath.zone.description())), [], backport.image(imagePath.br_zone()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        addPage(pages, headerTitle, backport.text(detailedHelpPath.sectorVision.title()), text_styles.mainBig(backport.text(detailedHelpPath.sectorVision.description())), [], backport.image(imagePath.br_sector()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        if cls.__battleRoyaleController.isStPatrick():
            addPage(pages, headerTitle, backport.text(detailedHelpPath.airDrop.title()), text_styles.mainBig(backport.text(detailedHelpPath.airDrop.stPatrick.description())), [], backport.image(patrickImagePath.br_airdrop()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        else:
            addPage(pages, headerTitle, backport.text(detailedHelpPath.airDrop.title()), text_styles.mainBig(backport.text(detailedHelpPath.airDrop.description())), [], backport.image(imagePath.br_airdrop()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        addPage(pages, headerTitle, backport.text(detailedHelpPath.upgrade.title()), text_styles.mainBig(backport.text(detailedHelpPath.upgrade.description())), [], backport.image(imagePath.br_tree()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        if cls.__battleRoyaleController.isStPatrick():
            addPage(pages, headerTitle, backport.text(detailedHelpPath.uniqueAbilities.title()), text_styles.mainBig(backport.text(detailedHelpPath.uniqueAbilities.description())), [], backport.image(patrickImagePath.br_unique_abilities()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        else:
            addPage(pages, headerTitle, backport.text(detailedHelpPath.uniqueAbilities.title()), text_styles.mainBig(backport.text(detailedHelpPath.uniqueAbilities.description())), [], backport.image(imagePath.br_unique_abilities()), hintCtx=HelpHintContext.BATTLE_ROYALE)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'isBattleRoyale'] = isRoyale = arenaVisitor.getArenaBonusType() in ARENA_BONUS_TYPE.BATTLE_ROYALE_RANGE
        ctx[b'hasUniqueVehicleHelpScreen'] = ctx.get(b'hasUniqueVehicleHelpScreen') or isRoyale
        ctx[b'mapGeometryName'] = arenaVisitor.type.getGeometryName()
        return


class TurboshaftEnginePagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'hasTurboshaftEngine',)

    @classmethod
    def priority(cls):
        return HelpPagePriority.TURBOSHAFT_ENGINE

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        headerTitle = buildTitle(ctx)
        siegeKeyName = getReadableKey(CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION)
        siegeKey = getVirtualKey(CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION)
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.engineMode.engineModePage1.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.engineMode.engineModePage1())), [
         cls._buildKey(siegeKey, siegeKeyName)], backport.image(R.images.gui.maps.icons.battleHelp.turboshaftEngineHelp.engine_mode_page_1()), hintCtx=HelpHintContext.MECHANICS)
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.engineMode.engineModePage2.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.engineMode.engineModePage2())), [], backport.image(R.images.gui.maps.icons.battleHelp.turboshaftEngineHelp.engine_mode_page_2()), hintCtx=HelpHintContext.MECHANICS)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'hasTurboshaftEngine'] = hasTurboshaft = vehicle is not None and vehicle.typeDescriptor.hasTurboshaftEngine
        ctx[b'hasUniqueVehicleHelpScreen'] = ctx.get(b'hasUniqueVehicleHelpScreen') or hasTurboshaft
        return


class PillboxSiegePagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'hasPillboxMode',)

    @classmethod
    def priority(cls):
        return HelpPagePriority.PILLBOX_SIEGE

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        headerTitle = buildTitle(ctx)
        pressAndHold = text_styles.hightlight(backport.text(R.strings.ingame_help.detailsHelp.pillboxSiege.mechanics.page1.pressAndHold()))
        description = text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.pillboxSiege.mechanics.page1(), pressAndHold=pressAndHold))
        siegeKey = getVirtualKey(CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION)
        siegeKeyName = getReadableKey(CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION)
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.pillboxSiege.mechanics.page1.title()), description, [
         cls._buildKey(siegeKey, siegeKeyName, True)], backport.image(R.images.gui.maps.icons.battleHelp.pillboxSiege.pillbox_siege_page_1()), hintCtx=HelpHintContext.MECHANICS)
        addPage(pages, headerTitle, backport.text(R.strings.ingame_help.detailsHelp.pillboxSiege.mechanics.page2.title()), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.pillboxSiege.mechanics.page2())), [
         cls._buildKey(siegeKey, siegeKeyName)], backport.image(R.images.gui.maps.icons.battleHelp.pillboxSiege.pillbox_siege_page_2()), hintCtx=HelpHintContext.MECHANICS)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'hasPillboxMode'] = hasVehicleDescrMechanic(vehicle.typeDescriptor, VehicleMechanicKeys.PILLBOX_SIEGE_MODE)
        return


class RoleTypePagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'roleType',)

    @classmethod
    def priority(cls):
        return HelpPagePriority.ROLE_TYPE

    @classmethod
    def buildPages(cls, ctx):
        roleType = ctx.get(b'roleType')
        roleActions = []
        rolesToActions = getRolesActions()
        for action in rolesToActions[roleType]:
            actionLabel = ACTION_TYPE_TO_LABEL[action]
            roleActions.append({b'image': (backport.image(R.images.gui.maps.icons.roleExp.actions.c_128x128.dyn(actionLabel)())), 
               b'description': (backport.text(R.strings.menu.roleExp.action.dyn(actionLabel)()))})

        roleTypeLabel = ROLE_TYPE_TO_LABEL[roleType]
        pages = []
        addPage(pages, backport.text(R.strings.ingame_help.detailsHelp.role.title()), text_styles.superPromoTitle(backport.text(R.strings.menu.roleExp.roleName.dyn(roleTypeLabel)(), groupName=makeHtmlString(b'html_templates:vehicleRoles', b'roleTitle', {b'message': (backport.text(R.strings.menu.roleExp.roleGroupName.dyn(roleTypeLabel)()))}))), text_styles.mainBig(backport.text(R.strings.ingame_help.detailsHelp.role.description())), [], backport.image(R.images.gui.maps.icons.battleHelp.rolesHelp.dyn(roleTypeLabel)()), roleImage=backport.image(R.images.gui.maps.icons.roleExp.roles.c_100x100.dyn(roleTypeLabel)()), roleActions=roleActions, hintCtx=HelpHintContext.ROLE_HELP)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        isRanked = arenaVisitor.getArenaGuiType() == ARENA_GUI_TYPE.RANKED
        hasRoleType = isRanked and vehicle is not None and vehicle.typeDescriptor.role != ROLE_TYPE.NOT_DEFINED
        ctx[b'roleType'] = vehicle.typeDescriptor.role if hasRoleType else ROLE_TYPE.NOT_DEFINED
        return


class MapboxPagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'isMapbox',)
    _STR_PATH = R.strings.ingame_help.detailsHelp.mapbox

    @classmethod
    def priority(cls):
        return HelpPagePriority.MAPS

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        header = backport.text(cls._STR_PATH.headerTitle())
        hintCtx = HelpHintContext.MAPBOX
        addPage(pages, header, backport.text(cls._STR_PATH.localWeather.title()), text_styles.mainBig(backport.text(cls._STR_PATH.localWeather.description())), [], backport.image(R.images.gui.maps.icons.battleHelp.mapbox.localWeather()), hintCtx=hintCtx)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'isMapbox'] = arenaVisitor.getArenaGuiType() == ARENA_GUI_TYPE.MAPBOX
        return


class DevMapsPagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'isDevMaps',)
    _STR_PATH = R.strings.ingame_help.detailsHelp.devMaps

    @classmethod
    def priority(cls):
        return HelpPagePriority.MAPS

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        header = backport.text(cls._STR_PATH.headerTitle())
        hintCtx = HelpHintContext.DEV_MAPS
        addPage(pages, header, backport.text(cls._STR_PATH.title()), text_styles.mainBig(backport.text(cls._STR_PATH.markers.description())), [], backport.image(R.images.gui.maps.icons.battleHelp.devMaps.markers()), hintCtx=hintCtx)
        addPage(pages, header, backport.text(cls._STR_PATH.title()), text_styles.mainBig(backport.text(cls._STR_PATH.zone.description())), [], backport.image(R.images.gui.maps.icons.battleHelp.devMaps.zone()), hintCtx=hintCtx)
        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'isDevMaps'] = arenaVisitor.extra.isMapsInDevelopmentEnabled()
        return


class MechanicsPagesBuilder(DetailedHelpPagesBuilder):
    _SUITABLE_CTX_KEYS = (b'vehicleMechanics',)
    _VEHICLE_MECHANIC_KEYS = {(VehicleMechanicKeys.AUXILIARY_ROCKET_LAUNCHER.uniqueName): (
                                                                  CommandMapping.CMD_CM_SPECIAL_ABILITY, CommandMapping.CMD_CM_SHOOT), 
       (VehicleMechanicKeys.BUSTLE_FEED.uniqueName): (
                                                    CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.CHARGE_SHOT.uniqueName): (
                                                    CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.COMBAT_THROTTLE.uniqueName): (
                                                        CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.CONCENTRATION_MODE.uniqueName): (
                                                           CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.PROPELLANT_GUN.uniqueName): (
                                                       None, CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION), 
       (VehicleMechanicKeys.RECHARGEABLE_NITRO.uniqueName): (
                                                           CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.ROCKET_ACCELERATION.uniqueName): (
                                                            CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.SHELL_CALIBRATION.uniqueName): (
                                                          None, CommandMapping.CMD_CM_SPECIAL_ABILITY), 
       (VehicleMechanicKeys.SHELL_PARAMS_SWITCHER.uniqueName): (
                                                              CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.SIGHT_POINTER.uniqueName): (
                                                      CommandMapping.CMD_CM_SPECIAL_ABILITY,), 
       (VehicleMechanicKeys.STAGED_JET_BOOSTERS.uniqueName): (
                                                            CommandMapping.CMD_CM_SPECIAL_ABILITY,), 
       (VehicleMechanicKeys.STANCE_DANCE.uniqueName): (
                                                     CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION, CommandMapping.CMD_CM_SPECIAL_ABILITY), 
       (VehicleMechanicKeys.STATIONARY_RELOAD.uniqueName): (
                                                          CommandMapping.CMD_RELOAD_PARTIAL_CLIP,), 
       (VehicleMechanicKeys.SUPPORT_WEAPON.uniqueName): (
                                                       CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.TARGET_DESIGNATOR.uniqueName): (
                                                          CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.TWIN_GUN.uniqueName): (
                                                 CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION,), 
       (VehicleMechanicKeys.WHEELED_DASH.uniqueName): (
                                                     CommandMapping.CMD_CM_VEHICLE_SWITCH_AUTOROTATION, None), 
       (VehicleMechanicKeys.MENACING_GAZE.uniqueName): (
                                                      CommandMapping.CMD_CM_SPECIAL_ABILITY,), 
       (VehicleMechanicKeys.MOBILITY_RAMMING.uniqueName): (
                                                         CommandMapping.CMD_CM_SPECIAL_ABILITY,)}
    _VEHICLE_MECHANIC_PRIORITIES = (
     (
      (
       VehicleMechanicKeys.AUTO_SHOOT_GUN, VehicleMechanicKeys.OVERHEAT_GUN),
      (
       VehicleMechanicKeys.AUTO_SHOOT_GUN,)),)

    @classmethod
    def priority(cls):
        return HelpPagePriority.MECHANICS

    @classmethod
    def buildPages(cls, ctx):
        pages = []
        headerTitle = buildTitle(ctx)
        mechanics = ctx.get(b'vehicleMechanics')
        orderedMechanics = list(filter(None, (findFirst(mechanics.issuperset, mechanicKeys) for mechanicKeys in cls._VEHICLE_MECHANIC_PRIORITIES)))
        orderedMechanicsValues = [(b'_').join(mechanic.uniqueName for mechanic in key) for key in orderedMechanics]
        unorderedMechanics = mechanics.difference(chain.from_iterable(orderedMechanics))
        unorderedMechanicsValues = [mechanic.uniqueName for mechanic in unorderedMechanics]
        for uiName in orderedMechanicsValues + unorderedMechanicsValues:
            iconsRoot = R.images.gui.maps.icons.battleHelp.mechanics.dyn(uiName)
            localsRoot = R.strings.ingame_help.detailsHelp.mechanics.dyn(uiName)
            keys = cls._VEHICLE_MECHANIC_KEYS.get(uiName, ())
            keysCount = len(keys)
            for index, (pageID, pageRes) in enumerate(sorted(localsRoot.items())):
                key = keys[index] if index < keysCount else None
                addPage(pages, headerTitle, backport.text(pageRes.title()), text_styles.mainBig(backport.text(pageRes.description())), [cls._buildKey(getVirtualKey(key), getReadableKey(key))] if key is not None else [], backport.image(iconsRoot.dyn(pageID)()), hintCtx=HelpHintContext.MECHANICS)

        return pages

    @classmethod
    def _collectHelpCtx(cls, ctx, arenaVisitor, vehicle):
        ctx[b'vehicleMechanics'] = set(getVehicleMechanicsComponents(vehicle))
        ctx[b'hasUniqueVehicleHelpScreen'] = ctx.get(b'hasUniqueVehicleHelpScreen') or bool(ctx[b'vehicleMechanics'])
        return


registerIngameHelpPagesBuilders((
 SiegeModePagesBuilder, BurnOutPagesBuilder, WheeledPagesBuilder, TrackWithinTrackPagesBuilder,
 DualGunPagesBuilder, BattleRoyalePagesBuilder, TurboshaftEnginePagesBuilder, RoleTypePagesBuilder,
 MapboxPagesBuilder, DevMapsPagesBuilder, MechanicsPagesBuilder, PillboxSiegePagesBuilder))
