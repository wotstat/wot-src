from __future__ import absolute_import
import logging, typing
from constants import ARENA_GUI_TYPE
from gui.Scaleform.framework import COMMON_VIEW_ALIAS
from gui.Scaleform.genConsts.CUSTOMIZATION_ALIASES import CUSTOMIZATION_ALIASES
from gui.Scaleform.genConsts.PERSONAL_MISSIONS_ALIASES import PERSONAL_MISSIONS_ALIASES
from soft_exception import SoftException
if typing.TYPE_CHECKING:
    from typing import Tuple
_logger = logging.getLogger(__name__)
_logger.addHandler(logging.NullHandler())

class VIEW_ALIAS(COMMON_VIEW_ALIAS):
    EULA = b'EULA'
    EULA_FULL = b'EULAFull'
    LOGIN_QUEUE = b'loginQueue'
    LOBBY_HEADER = b'lobbyHeader'
    LOBBY_HEADER_OVERLAPPING = b'lobbyHeaderOverlapping'
    LOBBY_FOOTER_OVERLAPPING = b'lobbyFooterOverlapping'
    CUSTOMIZATION_PROPERTIES_SHEET = b'customizationPropertiesSheet'
    CUSTOMIZATION_BOTTOM_PANEL = b'customizationBottomPanel'
    CUSTOMIZATION_INSCRIPTION_CONTROLLER = b'customizationInscriptionController'
    LOBBY_HANGAR = b'hangar'
    LOBBY_CLAN_SUPPLY = b'clanSupply'
    VEHICLE_HUB = b'vehicleHub'
    LEGACY_LOBBY_HANGAR = b'legacyHangar'
    LOBBY_STORE = b'store'
    LOBBY_STORAGE = b'storage'
    BATTLE_PASS = b'battlePass'
    BATTLE_PASS_BROWSER = b'battlePassBrowser'
    BATTLE_PASS_VIDEO_BROWSER = b'battlePassVideoBrowser'
    OVERLAY_WEB_STORE = b'overlayWebStore'
    BROWSER_LOBBY_TOP_SUB = b'overlayBrowserView'
    BROWSER_OVERLAY = b'overlayBrowserFull'
    MAPBOX_INFO_OVERLAY = b'mapboxInfoOverlay'
    LOOT_BOXES_INTRO_BROWSER_VIEW = b'lootBoxSystemIntroBrowserView'
    LOOT_BOXES_INFO_VIEW = b'lootBoxSystemInfoView'
    LOOT_BOXES_MAIN_VIEW = b'lootBoxSystemMainView'
    LOOT_BOXES_AUTO_OPEN_VIEW = b'lootBoxSystemAutoOpenView'
    MANUAL_BROWSER_VIEW = b'ManualBrowserView'
    WEB_VIEW_TRANSPARENT = b'webViewTransparent'
    BLUEPRINTS_EXCHANGE_VIEW = b'blueprintsExchangeView'
    RESOURCE_WELL_BROWSER_VIEW = b'resourceWellBrowserView'
    RESOURCE_WELL_PROGRESSION = b'resourceWellProgression'
    RESOURCE_WELL_COMPLETED_PROGRESSION = b'resourceWellCompletedProgression'
    LOBBY_PROFILE = b'profile'
    LOBBY_MISSIONS = b'missions'
    LOBBY_MISSION_DETAILS = b'missionDetails'
    LOBBY_PERSONAL_MISSION_DETAILS = b'personalMissionDetails'
    LOBBY_PERSONAL_MISSIONS = PERSONAL_MISSIONS_ALIASES.PERSONAL_MISSIONS_OPERATIONS
    PERSONAL_MISSIONS_PAGE = PERSONAL_MISSIONS_ALIASES.PERSONAL_MISSIONS_PAGE_ALIAS
    PERSONAL_MISSIONS_BROWSER_VIEW = PERSONAL_MISSIONS_ALIASES.PERSONAL_MISSION_BROWSER_VIEW_ALIAS
    PROGRESSIVE_ITEMS_BROWSER_VIEW = CUSTOMIZATION_ALIASES.PROGRESSIVE_ITEMS_BROWSER_VIEW
    LOBBY_EVENT_BOARDS_TABLE = b'eventBoardsTable'
    LOBBY_EVENT_BOARDS_AWARDGROUP = b'eventBoardsAwardGroupsLobby'
    LOBBY_EVENT_BOARDS_PAGINATION = b'eventBoardsPaginationLobby'
    LOBBY_EVENT_BOARDS_MAINTENANCE = b'eventBoardsMaintenanceLobby'
    PROFILE_TAB_NAVIGATOR = b'profileTabNavigator'
    PROFILE_SUMMARY_PAGE = b'profileSummaryPage'
    PROFILE_ACHIEVEMENTS_PAGE = b'profileAchievementsPage'
    PROFILE_TOTAL_PAGE = b'profileTotalPage'
    PROFILE_SUMMARY_WINDOW = b'profileSummaryWindow'
    PROFILE_ACHIEVEMENTS_WINDOW = b'profileAchievementsWindow'
    ADVANCED_ACHIEVEMENTS_EARNING_VIEW = b'achievementsEarningView'
    PROFILE_AWARDS = b'profileAwards'
    PROFILE_STATISTICS = b'profileStatistics'
    PROFILE_TECHNIQUE_PAGE = b'profileTechniquePage'
    PROFILE_TECHNIQUE_WINDOW = b'profileTechniqueWindow'
    PROFILE_FORMATIONS_PAGE = b'profileFormationsPage'
    PROFILE_HOF = b'profileHof'
    PROFILE_COLLECTIONS_PAGE = b'profileCollectionsPage'
    PROFILE_PRESTIGE_WIDGET = b'profilePrestigeWidget'
    PROFILE_PRESTIGE_EMBLEM_WIDGET = b'profilePrestigeEmblemWidget'
    GAMMA_WIZARD = b'gammaWizard'
    COLOR_SETTING = b'colorSettings'
    WIKI_VIEW = b'wikiView'
    MANUAL_CHAPTER_VIEW = b'manualChapterView'
    WOT_PLUS_INFO_VIEW = b'wotPlusInfoView'
    TELECOM_RENTAL_VIEW = b'telecomRentalView'
    AMMUNITION_SETUP_VIEW = b'ammunitionSetupView'
    LOBBY_TECHTREE = b'techtree'
    EXIT_FROM_RESEARCH = b'exitFromResearch'
    LOBBY_BARRACKS = b'barracks'
    LOBBY_CUSTOMIZATION = b'customization'
    LOBBY_MENU = b'lobbyMenu'
    BROWSER = b'browser'
    LOBBY_VEHICLE_MARKER_VIEW = b'lobbyVehicleMarkerView'
    NOTIFICATION_VIEWER = b'systemMessages'
    RECRUIT_PARAMS = b'recruitParams'
    TEST_WINDOW = b'testWindow'
    PROFILE_WINDOW = b'profileWindow'
    VEHICLE_BUY_WINDOW = b'vehicleBuyWindow'
    VEHICLE_RESTORE_WINDOW = b'vehicleRestoreWindow'
    BATTLE_QUEUE = b'battleQueue'
    BATTLE_STRONGHOLDS_QUEUE = b'battleStrongholdsQueue'
    BATTLE_LOADING = b'battleLoading'
    LEGAL_INFO_WINDOW = b'legalInfoWindow'
    LEGAL_INFO_TOP_WINDOW = b'legalInfoTopWindow'
    VEHICLE_INFO_WINDOW = b'vehicleInfoWindow'
    MODULE_INFO_WINDOW = b'moduleInfoWindow'
    BOOSTER_INFO_WINDOW = b'boosterInfoWindow'
    GOODIE_INFO_WINDOW = b'goodieInfoWindow'
    VEHICLE_SELL_DIALOG = b'vehicleSellDialog'
    SETTINGS_WINDOW = b'settingsWindow'
    BATTLE_RESULTS = b'battleResults'
    POST_BATTLE_RESULTS = b'postBattleResults'
    MAPS_TRAINING_BATTLE_RESULTS = b'mapsTrainingBattleResults'
    BROWSER_WINDOW = b'browserWindow'
    BROWSER_WINDOW_MODAL = b'browserWindowModal'
    DEMONSTRATOR_WINDOW = b'demonstratorWindow'
    VEHICLE_PREVIEW = b'vehiclePreviewPage'
    STYLE_PREVIEW = b'vehicleStylePreview'
    STYLE_PROGRESSION_PREVIEW = b'vehicleStyleProgressionPreview'
    STYLE_BUYING_PREVIEW = b'vehicleStyleBuyingPreview'
    SHOWCASE_STYLE_BUYING_PREVIEW = b'vehicleShowcaseStyleBuyingPreview'
    IMAGE_VIEW = b'imageView'
    HERO_VEHICLE_PREVIEW = b'heroVehiclePreviewPage'
    TRADE_IN_VEHICLE_PREVIEW = b'tradeInVehiclePreview'
    RENTAL_VEHICLE_PREVIEW = b'rentalVehiclePreview'
    BATTLE_PASS_VEHICLE_PREVIEW = b'battlePassVehiclePreview'
    MARATHON_VEHICLE_PREVIEW = b'marathonVehiclePreview'
    CONFIGURABLE_VEHICLE_PREVIEW = b'configurableVehiclePreview'
    OFFER_GIFT_VEHICLE_PREVIEW = b'offerGiftVehiclePreview'
    OFFER_GIFT_VIEW = b'OfferGiftsView'
    RESOURCE_WELL_VEHICLE_PREVIEW = b'resourceWellVehiclePreview'
    VEHICLE_COMPARE = b'vehicleCompare'
    VEHICLE_COMPARE_MAIN_CONFIGURATOR = b'vehicleCompareConfigurator'
    LOBBY_STRONGHOLD = b'StrongholdView'
    STRONGHOLD_ADS = b'StrongholdAdsView'
    LOBBY_TOURNAMENTS = b'TournamentsView'
    BROWSER_VIEW = b'BrowserView'
    SIMPLE_DIALOG = b'simpleDialog'
    BUTTON_DIALOG = b'buttonDialog'
    CONFIRM_MODULE_DIALOG = b'confirmModuleDialog'
    USE_FREEW_AWARD_SHEET_DIALOG = b'useFreeAwardSheetDialog'
    ICON_DIALOG = b'iconDialog'
    ICON_PRICE_DIALOG = b'iconPriceDialog'
    PM_CONFIRMATION_DIALOG = b'pmConfirmationDialog'
    SYSTEM_MESSAGE_DIALOG = b'systemMessageDialog'
    NOTIFICATIONS_LIST = b'notificationsList'
    CREW_OPERATIONS_POPOVER = b'crewOperationsPopOver'
    SQUAD_TYPE_SELECT_POPOVER = b'squadTypeSelectPopover'
    TRADEIN_POPOVER = b'TradeInPopover'
    ACOUSTIC_POPOVER = b'acousticPopover'
    AWARD_WINDOW = b'awardWindow'
    AWARD_WINDOW_MODAL = b'awardWindowModal'
    FITTING_SELECT_POPOVER = b'fittingSelectPopover'
    RESERVE_SELECT_POPOVER = b'reserveSelectPopover'
    OPT_DEVICES_SELECT_POPOVER = b'optDevicesSelectPopover'
    BATTLE_ABILITY_SELECT_POPOVER = b'battleAbilitySelectPopover'
    PACK_ITEM_POPOVER = b'packItemPopover'
    UI_LOGGER_TEST_DIALOG = b'uiLoggerDialog'
    VEH_POST_PROGRESSION = b'vehPostProgression'
    VEH_POST_PROGRESSION_CMP = b'vehPostProgressionCmp'
    CLAN_SUPPLY_INFO_VIEW = b'clanSupplyInfoView'
    CAMPAIGN_SELECTOR = b'campaignSelector'
    PERSONAL_MISSIONS_3 = b'personalMissions3'
    PET_STORAGE = b'petStorage'
    PET_EVENT = b'petEvent'
    PET_EVENT_FULLSCREEN = b'petEventFullscreen'
    MINIMAP_LOBBY = b'minimapLobby'
    MINIMAP_GRID = b'minimapGridLobby'
    MINIMAP_ON_BATTLE_LOADING = b'minimapOnBattleLoading'
    QUESTS_CONTROL = b'questsControl'
    SWITCH_MODE_PANEL = b'switchModePanel'
    TICKER = b'ticker'
    CALENDAR = b'calendar'
    G_E_INSPECT_WINDOW = b'GEInspectWindow'
    FREE_X_P_INFO_WINDOW = b'FreeXPInfoWindow'
    RSS_NEWS_FEED = b'rssNewsFeed'
    SERVERS_STATS = b'serverStats'
    PROMO_PREMIUM_IGR_WINDOW = b'PromoPremiumIgrWindow'
    CONFIRM_EXCHANGE_DIALOG = b'ConfirmExchangeDialog'
    CONFIRM_EXCHANGE_DIALOG_MODAL = b'ConfirmExchangeDialogModal'
    QUESTS_SEASON_AWARDS_WINDOW = b'QuestsSeasonAwardsWindow'
    CHECK_BOX_DIALOG = b'CheckBoxDialog'
    REPORT_BUG = b'reportBug'
    BOOSTERS_PANEL = b'boostersPanel'
    SWITCH_PERIPHERY_WINDOW = b'switchPeripheryWindow'
    SWITCH_PERIPHERY_WINDOW_MODAL = b'switchPeripheryWindowModal'
    CUSTOMIZATION_FILTER_POPOVER = b'CustomizationFilterPopover'
    CUSTOMIZATION_ANCHOR_POPOVER = b'CustomizationAnchorPopover'
    CUSTOMIZATION_ITEMS_POPOVER = b'CustomizationItemsPopover'
    CUSTOMIZATION_PROGRESSIVE_KIT_POPOVER = b'CustomizationProgressiveKitPopover'
    CUSTOMIZATION_EDITED_KIT_POPOVER = b'CustomizationEditedKitPopover'
    CUSTOMIZATION_KIT_POPOVER = b'CustomizationKitPopover'
    CUSTOMIZATION_STYLE_INFO = b'CustomizationStyleInfo'
    TANK_CAROUSEL_FILTER_POPOVER = b'TankCarouselFilterPopover'
    HANGAR_TANK_CAROUSEL_FILTER_POPOVER = b'HangarTankCarouselFilterPopover'
    BATTLEPASS_CAROUSEL_FILTER_POPOVER = b'BattlePassCarouselFilterPopover'
    VEHICLES_FILTER_POPOVER = b'VehiclesFilterPopover'
    STORAGE_VEHICLES_FILTER_POPOVER = b'StorageVehiclesFilterPopover'
    STORAGE_BLUEPRINTS_FILTER_POPOVER = b'StorageBlueprintsFilterPopover'
    STORAGE_VEHICLE_SELECTOR_POPOVER = b'StorageVehicleSelectorPopoverUI'
    CLASSIC_BATTLE_PAGE = b'classicBattlePage'
    DEV_BATTLE_PAGE = b'devBattlePage'
    BADGES_PAGE = b'badgesPage'
    REFERRAL_PROGRAM_WINDOW = b'referralProgramWindow'
    CLAN_NOTIFICATION_WINDOW = b'clanNotificationWindow'
    EPIC_RANDOM_PAGE = b'epicRandomPage'
    EPIC_BATTLE_PAGE = b'epicBattlePage'
    STRONGHOLD_BATTLE_PAGE = b'strongholdBattlePage'
    COLLECTIONS_PAGE = b'collectionsPage'
    EVENT_BATTLE_PAGE = b'eventBattlePage'
    RANKED_BATTLE_PAGE = b'rankedBattlePage'
    BATTLE_ROYALE_PAGE = b'battleRoyalePage'
    MISSION_AWARD_WINDOW = b'missionAwardWindow'
    UNBOUND_INJECT_WINDOW = b'unboundInjectWindow'
    BATTLE_PASS_BADGES_DEMO = b'battlePassBadgesDemoView'
    MAPS_TRAINING_PAGE = b'mapsTrainingBattlePage'
    COMP7_BATTLE_PAGE = b'comp7BattlePage'
    COMP7_LIGHT_BATTLE_PAGE = b'comp7LightBattlePage'
    WINBACK_BATTLE_PAGE = b'winbackBattlePage'
    RANDOM_BATTLE_HUD = b'randomBattleHud'
    INGAME_MENU = b'ingameMenu'
    INGAME_HELP = b'ingameHelp'
    INGAME_DETAILS_HELP = b'ingameDetailsHelp'
    BOTS_MENU = b'botsMenu'
    EVENT_LOADING = b'eventLoading'
    FEEDBACK_DAMAGE_LOG = b'feedbackDamageLog'
    FEEDBACK_BATTLE_EVENTS = b'feedbackBattleEvents'
    FEEDBACK_DAMAGE_INDICATOR = b'feedbackDamageIndicator'
    FEEDBACK_BATTLE_BORDER_MAP = b'feedbackBattleBorderMap'
    FEEDBACK_QUESTS_PROGRESS = b'feedbackQuestsProgress'
    USER_MISSIONS_HUB_CONTAINER = b'userMissionsHubContainer'
    CHALLENGES_INFO = b'challengesInfo'
    HOLIDAY_OPS_GAMEBOARD = b'gameBoard'
    HOLIDAY_OPS_GAMEBOARD_INFO = b'gameBoardInfo'
    BATTLE_PAGES = (
     CLASSIC_BATTLE_PAGE, DEV_BATTLE_PAGE, EVENT_BATTLE_PAGE, RANKED_BATTLE_PAGE,
     EPIC_BATTLE_PAGE, BATTLE_ROYALE_PAGE, WINBACK_BATTLE_PAGE)


class BattleSharedLayoutType(object):
    CROSSHAIR = b'crosshair'
    BATTLE_PAGE = b'battlePage'


BATTLE_SHARED_LAYOUTS_CONFIG = (
 BattleSharedLayoutType.CROSSHAIR,)
RANDOM_BATTLE_PAGE_CONFIG = (
 VIEW_ALIAS.CLASSIC_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD)
VIEW_BATTLE_PAGE_CONFIG_BY_ARENA_GUI_TYPE = {(ARENA_GUI_TYPE.RANDOM): RANDOM_BATTLE_PAGE_CONFIG, 
   (ARENA_GUI_TYPE.EPIC_RANDOM): (
                                VIEW_ALIAS.EPIC_RANDOM_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.EPIC_RANDOM_TRAINING): (
                                         VIEW_ALIAS.EPIC_RANDOM_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.RANKED): (
                           VIEW_ALIAS.RANKED_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.BATTLE_ROYALE): (
                                  VIEW_ALIAS.BATTLE_ROYALE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.EPIC_BATTLE): (
                                VIEW_ALIAS.EPIC_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.EPIC_TRAINING): (
                                  VIEW_ALIAS.EPIC_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.EVENT_BATTLES): (
                                  VIEW_ALIAS.EVENT_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.MAPS_TRAINING): (
                                  VIEW_ALIAS.MAPS_TRAINING_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.SORTIE_2): (
                             VIEW_ALIAS.STRONGHOLD_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.FORT_BATTLE_2): (
                                  VIEW_ALIAS.STRONGHOLD_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD), 
   (ARENA_GUI_TYPE.WINBACK): (
                            VIEW_ALIAS.WINBACK_BATTLE_PAGE, VIEW_ALIAS.RANDOM_BATTLE_HUD)}

def addViewBattlePageConfigByArenaGUIType(arenaGuiType, config, personality):
    if arenaGuiType in VIEW_BATTLE_PAGE_CONFIG_BY_ARENA_GUI_TYPE:
        raise SoftException((b'VIEW_BATTLE_PAGE_CONFIG_BY_ARENA_GUI_TYPE already has arenaGuiType:{guiType}. Personality: {p}').format(guiType=arenaGuiType, p=personality))
    mainHudAlias = config[0]
    if mainHudAlias:
        VIEW_ALIAS.BATTLE_PAGES += (mainHudAlias,)
    VIEW_BATTLE_PAGE_CONFIG_BY_ARENA_GUI_TYPE.update({arenaGuiType: config})
    msg = (b'arenaGuiType:{arenaGuiType} was added to VIEW_BATTLE_PAGE_CONFIG_BY_ARENA_GUI_TYPE. Personality: {p}').format(arenaGuiType=arenaGuiType, p=personality)
    logging.debug(msg)
    return
