from __future__ import absolute_import
import weakref
from collections import namedtuple
from itertools import chain
from future.utils import viewitems
from account_helpers.settings_core import longToInt32, settings_constants
from account_helpers.settings_core.migrations import migrateToVersion
from account_helpers.settings_core.settings_constants import VERSION, GuiSettingsBehavior, OnceOnlyHints, SPGAim, CONTOUR, ReferralProgram, PersonalMission3, NewYearStorageKeys, PersonalMission4
from adisp import adisp_process, adisp_async
from debug_utils import LOG_ERROR, LOG_DEBUG
from gui.battle_pass.battle_pass_helpers import updateBattlePassSettings
from gui.limited_ui.lui_rules_storage import LuiRuleTypes
from gui.server_events.pm_constants import PM_TUTOR_FIELDS
from helpers import dependency
from shared_utils import CONST_CONTAINER
from skeletons.account_helpers.settings_core import ISettingsCache
GUI_START_BEHAVIOR = b'guiStartBehavior'
GAME_EXTENDED_2 = b'gameExtData2'

class SETTINGS_SECTIONS(CONST_CONTAINER):
    GAME = b'GAME'
    GAME_EXTENDED = b'GAME_EXTENDED'
    GAME_EXTENDED_2 = b'GAME_EXTENDED_2'
    GAMEPLAY = b'GAMEPLAY'
    GRAPHICS = b'GRAPHICS'
    SOUND = b'SOUND'
    CONTROLS = b'CONTROLS'
    AIM_1 = b'AIM_1'
    AIM_2 = b'AIM_2'
    AIM_3 = b'AIM_3'
    AIM_4 = b'AIM_4'
    MARKERS = b'MARKERS'
    CAROUSEL_FILTER_1 = b'CAROUSEL_FILTER_1'
    CAROUSEL_FILTER_2 = b'CAROUSEL_FILTER_2'
    CAROUSEL_FILTER_3 = b'CAROUSEL_FILTER_3'
    RANKED_CAROUSEL_FILTER_1 = b'RANKED_CAROUSEL_FILTER_1'
    RANKED_CAROUSEL_FILTER_2 = b'RANKED_CAROUSEL_FILTER_2'
    RANKED_CAROUSEL_FILTER_3 = b'RANKED_CAROUSEL_FILTER_3'
    ROYALE_CAROUSEL_FILTER_1 = b'ROYALE_CAROUSEL_FILTER_1'
    ROYALE_CAROUSEL_FILTER_2 = b'ROYALE_CAROUSEL_FILTER_2'
    EPICBATTLE_CAROUSEL_FILTER_1 = b'EPICBATTLE_CAROUSEL_FILTER_1'
    EPICBATTLE_CAROUSEL_FILTER_2 = b'EPICBATTLE_CAROUSEL_FILTER_2'
    EPICBATTLE_CAROUSEL_FILTER_3 = b'EPICBATTLE_CAROUSEL_FILTER_3'
    BATTLEPASS_CAROUSEL_FILTER_1 = b'BATTLEPASS_CAROUSEL_FILTER_1'
    MAPBOX_CAROUSEL_FILTER_1 = b'MAPBOX_CAROUSEL_FILTER_1'
    MAPBOX_CAROUSEL_FILTER_2 = b'MAPBOX_CAROUSEL_FILTER_2'
    MAPBOX_CAROUSEL_FILTER_3 = b'MAPBOX_CAROUSEL_FILTER_3'
    FUN_RANDOM_CAROUSEL_FILTER_1 = b'FUN_RANDOM_CAROUSEL_FILTER_1'
    FUN_RANDOM_CAROUSEL_FILTER_2 = b'FUN_RANDOM_CAROUSEL_FILTER_2'
    FUN_RANDOM_CAROUSEL_FILTER_3 = b'FUN_RANDOM_CAROUSEL_FILTER_3'
    COMP7_CAROUSEL_FILTER_1 = b'COMP7_CAROUSEL_FILTER_1'
    COMP7_CAROUSEL_FILTER_2 = b'COMP7_CAROUSEL_FILTER_2'
    COMP7_CAROUSEL_FILTER_3 = b'COMP7_CAROUSEL_FILTER_3'
    COMP7_LIGHT_CAROUSEL_FILTER_1 = b'COMP7_LIGHT_CAROUSEL_FILTER_1'
    COMP7_LIGHT_CAROUSEL_FILTER_2 = b'COMP7_LIGHT_CAROUSEL_FILTER_2'
    COMP7_LIGHT_CAROUSEL_FILTER_3 = b'COMP7_LIGHT_CAROUSEL_FILTER_3'
    GUI_START_BEHAVIOR = b'GUI_START_BEHAVIOR'
    EULA_VERSION = b'EULA_VERSION'
    MARKS_ON_GUN = b'MARKS_ON_GUN'
    CONTACTS = b'CONTACTS'
    FALLOUT = b'FALLOUT'
    ONCE_ONLY_HINTS = b'ONCE_ONLY_HINTS'
    ONCE_ONLY_HINTS_2 = b'ONCE_ONLY_HINTS_2'
    ONCE_ONLY_HINTS_3 = b'ONCE_ONLY_HINTS_3'
    FEEDBACK = b'FEEDBACK'
    DAMAGE_INDICATOR = b'FEEDBACK_DAMAGE_INDICATOR'
    DAMAGE_LOG = b'FEEDBACK_DAMAGE_LOG'
    BATTLE_EVENTS = b'FEEDBACK_BATTLE_EVENTS'
    BATTLE_BORDER_MAP = b'FEEDBACK_BORDER_MAP'
    QUESTS_PROGRESS = b'QUESTS_PROGRESS'
    SITUATIONAL_PERKS = b'FEEDBACK_SITUATIONAL_PERKS'
    UI_STORAGE = b'UI_STORAGE'
    UI_STORAGE_2 = b'UI_STORAGE_2'
    BATTLE_MATTERS_QUESTS = b'BATTLE_MATTERS_QUESTS'
    SESSION_STATS = b'SESSION_STATS'
    BATTLE_PASS_STORAGE = b'BATTLE_PASS_STORAGE'
    BATTLE_COMM = b'BATTLE_COMM'
    DOG_TAGS = b'DOG_TAGS'
    HOLIDAY_OPS = b'HOLIDAY_OPS'
    UNIT_FILTER = b'UNIT_FILTER'
    BATTLE_HUD = b'BATTLE_HUD'
    SPG_AIM = b'SPG_AIM'
    CONTOUR = b'CONTOUR'
    LIMITED_UI_1 = b'LIMITED_UI_1'
    LIMITED_UI_2 = b'LIMITED_UI_2'
    SENIORITY_AWARDS_STORAGE = b'SENIORITY_AWARDS_STORAGE'
    LIMITED_UI_PERMANENT_1 = b'LIMITED_UI_PERMANENT_1'
    LIMITED_UI_PERMANENT_2 = b'LIMITED_UI_PERMANENT_2'
    REFERRAL_PROGRAM = b'REFERRAL_PROGRAM'
    ADVANCED_ACHIEVEMENTS_STORAGE = b'ADVANCED_ACHIEVEMENTS_STORAGE'
    PERSONAL_MISSION_3 = b'PERSONAL_MISSION_3'
    PERSONAL_MISSION_4 = b'PERSONAL_MISSION_4'
    ONCE_ONLY_HINTS_GROUP = (
     ONCE_ONLY_HINTS, ONCE_ONLY_HINTS_2, ONCE_ONLY_HINTS_3)
    CAROUSEL_FILTER_3_GROUP = (
     CAROUSEL_FILTER_3,
     RANKED_CAROUSEL_FILTER_3,
     EPICBATTLE_CAROUSEL_FILTER_3,
     MAPBOX_CAROUSEL_FILTER_3,
     COMP7_CAROUSEL_FILTER_3,
     COMP7_LIGHT_CAROUSEL_FILTER_3,
     FUN_RANDOM_CAROUSEL_FILTER_3)
    UI_STORAGE_GROUP = (
     UI_STORAGE, UI_STORAGE_2)


class UI_STORAGE_KEYS(CONST_CONTAINER):
    AUTO_RELOAD_HIGHLIGHTS_COUNTER = b'auto_reload_highlights_count'
    DISABLE_ANIMATED_TOOLTIP = b'disable_animated_tooltip'
    FIELD_POST_HINT_IS_SHOWN = b'field_post_hint'
    REFERRAL_BUTTON_CIRCLES_SHOWN = b'referral_button_circles_shown'
    DUAL_GUN_HIGHLIGHTS_COUNTER = b'dual_gun_highlights_count'
    OPTIONAL_DEVICE_SETUP_INTRO_SHOWN = b'optional_device_setup_intro_shown'
    TURBOSHAFT_HIGHLIGHTS_COUNTER = b'turboshaft_highlights_count'
    ROCKET_ACCELERATION_HIGHLIGHTS_COUNTER = b'rocket_acceleration_highlights_count'
    POST_PROGRESSION_INTRO_SHOWN = b'post_progression_intro_shown'
    VEH_PREVIEW_POST_PROGRESSION_BULLET_SHOWN = b'veh_preview_post_progression_bullet_shown'
    ACHIEVEMENT_EDIT_VIEW_VISITED = b'achievement_edit_view_visited'
    DUAL_ACCURACY_HIGHLIGHTS_COUNTER = b'dual_accuracy_highlights_count'
    STEAM_ADD_EMAIL_OVERLAY_SHOWN = b'steam_add_email_overlay_shown'
    IS_CONFIRM_EMAIL_OVERLAY_ALLOWED = b'is_confirm_email_overlay_allowed'
    LIMITED_UI_ALL_NOVICE_RULES_COMPLETED = b'limited_ui_all_novice_rules_completed'
    MUTABLE_DAMAGE_SHELL_MARK_IS_SHOWN = b'mutable_damage_shell_mark_is_shown'
    AUTO_SHOOT_HIGHLIGHTS_COUNTER = b'auto_shoot_highlights_count'
    AUTO_SHOT_NPD_SHELLS_MARK_IS_SHOWN = b'auto_shot_npd_shells_mark_is_shown'
    TWIN_GUN_HIGHLIGHTS_COUNTER = b'twin_gun_highlights_count'
    NEW_C11N_SECTION_HINT_ACTION_TAKEN = b'new_c11n_section_hint_action_taken'
    C11N_VEHICLE_LIST_HINT_ACTION_TAKEN = b'c11n_vehicle_list_hint_action_taken'
    VEHICLE_C11N_FILTER_HINT_ACTION_TAKEN = b'vehicle_c11n_filter_hint_action_taken'
    ONE_TIME_GIFT_INTRO_SHOWN = b'one_time_gift_intro_shown'


HINT_STORAGE_KEY_MAPPING = {(OnceOnlyHints.NEW_C11N_SECTION_HINT): (UI_STORAGE_KEYS.NEW_C11N_SECTION_HINT_ACTION_TAKEN), 
   (OnceOnlyHints.C11N_VEHICLE_LIST_HINT): (UI_STORAGE_KEYS.C11N_VEHICLE_LIST_HINT_ACTION_TAKEN), 
   (OnceOnlyHints.VEHICLE_C11N_FILTER_HINT): (UI_STORAGE_KEYS.VEHICLE_C11N_FILTER_HINT_ACTION_TAKEN)}

class ADVANCED_ACHIEVEMENTS_STORAGE_KEYS(CONST_CONTAINER):
    EARNING_TIMESTAMP = b'ACHIEVEMENTS_EARNING_TIMESTAMP'


class BATTLE_MATTERS_KEYS(CONST_CONTAINER):
    QUESTS_SHOWN = b'shown'
    QUEST_PROGRESS = b'questProgress'


LIMITED_UI_STORAGES = (
 SETTINGS_SECTIONS.LIMITED_UI_1,
 SETTINGS_SECTIONS.LIMITED_UI_2)
LIMITED_UI_STORAGES_BY_TYPE = {(LuiRuleTypes.COMMON): (
                         SETTINGS_SECTIONS.LIMITED_UI_1,
                         SETTINGS_SECTIONS.LIMITED_UI_2), 
   (LuiRuleTypes.PERMANENT): (
                            SETTINGS_SECTIONS.LIMITED_UI_PERMANENT_1,
                            SETTINGS_SECTIONS.LIMITED_UI_PERMANENT_2)}
LIMITED_UI_STORAGES_ALL = tuple(chain.from_iterable(LIMITED_UI_STORAGES_BY_TYPE.values()))
LIMITED_UI_KEY = b'LIMITED_UI'

class LIMITED_UI_SPAM_OFF(CONST_CONTAINER):
    LOBBY_HEADER_COUNTERS_STORE = b'store'
    LOBBY_HEADER_COUNTERS_PROFILE = b'profile'
    PROFILE_HOF = b'profileHof'
    PROFILE_TECHNIQUE_PAGE = b'profileTechniquePage'
    SESSION_STATS = b'sessionStats'
    BLUEPRINTS_BUTTON = b'blueprintsButton'
    LOBBY_HEADER_COUNTERS_MISSIONS = b'missions'
    MISSIONS_MARATHON_VIEW = b'MissionsMarathonView'
    LOBBY_HEADER_COUNTERS_PM_OPERATIONS = b'PersonalMissionOperations'
    REFERRAL_BTN_COUNTER = b'referralButtonCounter'
    AP_ZONE_HINT = b'AmmunitionPanelHintZoneHint'
    C11N_PROGRESSION_HINT = b'CustomizationProgressionViewHint'
    TECH_TREE_EVENTS = b'TechTreeEvent'
    DOG_TAG_HINT = b'DogTagHangarHint'
    MODE_SELECTOR_WIDGET_BTN_HINT = b'ModeSelectorWidgetsBtnHint'
    PR_HANGAR_HINT = b'PersonalReservesHangarHint'
    MODERNIZE_SETUP_HINT = b'ModernizedSetupTabHint'
    OFFER_BANNER_WINDOW = b'OfferBannerWindow'
    ORDER = (
     LOBBY_HEADER_COUNTERS_STORE, LOBBY_HEADER_COUNTERS_PROFILE, PROFILE_HOF, PROFILE_TECHNIQUE_PAGE,
     SESSION_STATS, BLUEPRINTS_BUTTON, LOBBY_HEADER_COUNTERS_MISSIONS, MISSIONS_MARATHON_VIEW,
     LOBBY_HEADER_COUNTERS_PM_OPERATIONS, REFERRAL_BTN_COUNTER, AP_ZONE_HINT, C11N_PROGRESSION_HINT,
     TECH_TREE_EVENTS, DOG_TAG_HINT, MODE_SELECTOR_WIDGET_BTN_HINT, PR_HANGAR_HINT, MODERNIZE_SETUP_HINT,
     OFFER_BANNER_WINDOW)


class ServerSettingsManager(object):
    settingsCache = dependency.descriptor(ISettingsCache)
    GAME = settings_constants.GAME
    GRAPHICS = settings_constants.GRAPHICS
    SOUND = settings_constants.SOUND
    CONTROLS = settings_constants.CONTROLS
    Section = namedtuple(b'Section', [b'masks', b'offsets'])
    Offset = namedtuple(b'Offset', [b'offset', b'mask'])
    CONTACTS = settings_constants.CONTACTS
    DAMAGE_INDICATOR = settings_constants.DAMAGE_INDICATOR
    DAMAGE_LOG = settings_constants.DAMAGE_LOG
    BATTLE_EVENTS = settings_constants.BATTLE_EVENTS
    BATTLE_BORDER_MAP = settings_constants.BATTLE_BORDER_MAP
    QUESTS_PROGRESS = settings_constants.QUESTS_PROGRESS
    SITUATIONAL_PERKS = settings_constants.SITUATIONAL_PERKS
    SESSION_STATS = settings_constants.SESSION_STATS
    BATTLE_COMM = settings_constants.BattleCommStorageKeys
    BATTLE_PASS = settings_constants.BattlePassStorageKeys
    SCORE_PANEL = settings_constants.ScorePanelStorageKeys
    SENIORITY_AWARDS = settings_constants.SeniorityAwardsStorageKeys
    SECTIONS = {(SETTINGS_SECTIONS.GAME): (Section(masks={(GAME.ENABLE_OL_FILTER): 0, 
                                  (GAME.ENABLE_SPAM_FILTER): 1, 
                                  (GAME.INVITES_FROM_FRIENDS): 2, 
                                  (GAME.STORE_RECEIVER_IN_BATTLE): 3, 
                                  (GAME.PLAYERS_PANELS_SHOW_LEVELS): 4, 
                                  (GAME.SHOW_DAMAGE_ICON): 5, 
                                  (GAME.DYNAMIC_CAMERA): 6, 
                                  (GAME.SHOW_VEHICLES_COUNTER): 9, 
                                  (GAME.SHOW_VECTOR_ON_MAP): 10, 
                                  (GAME.SHOW_SECTOR_ON_MAP): 11, 
                                  (GAME.RECEIVE_FRIENDSHIP_REQUEST): 12, 
                                  (GAME.SNIPER_MODE_STABILIZATION): 13, 
                                  (GAME.DISABLE_BATTLE_CHAT): 28}, offsets={(GAME.POSTMORTEM_MODE): (Offset(7, 3 << 7)), 
                                  (GAME.REPLAY_ENABLED): (Offset(14, 3 << 14)), 
                                  (GAME.DATE_TIME_MESSAGE_INDEX): (Offset(16, 983040)), 
                                  (GAME.MINIMAP_ALPHA): (Offset(20, 267386880)), 
                                  (GAME.SHOW_VEH_MODELS_ON_MAP): (Offset(29, 3 << 29))})), 
       (SETTINGS_SECTIONS.GAME_EXTENDED): (Section(masks={(GAME.PRE_COMMANDER_CAM): 0, 
                                           (GAME.CHAT_CONTACTS_LIST_ONLY): 1, 
                                           (GAME.RECEIVE_INVITES_IN_BATTLE): 2, 
                                           (GAME.RECEIVE_CLAN_INVITES_NOTIFICATIONS): 3, 
                                           (GAME.MINIMAP_VIEW_RANGE): 6, 
                                           (GAME.MINIMAP_MAX_VIEW_RANGE): 7, 
                                           (GAME.MINIMAP_DRAW_RANGE): 8, 
                                           (GAME.INCREASED_ZOOM): 9, 
                                           (GAME.SNIPER_MODE_BY_SHIFT): 10, 
                                           (GAME.COMMANDER_CAM): 11, 
                                           (GAME.CAROUSEL_TYPE): 12, 
                                           (GAME.DOUBLE_CAROUSEL_TYPE): 13, 
                                           (GAME.VEHICLE_CAROUSEL_STATS): 14, 
                                           (GAME.MINIMAP_ALPHA_ENABLED): 15, 
                                           (GAME.HANGAR_CAM_PARALLAX_ENABLED): 16, 
                                           (GAME.ENABLE_SPEEDOMETER): 23, 
                                           (GAME.DISPLAY_PLATOON_MEMBERS): 24, 
                                           (GAME.MINIMAP_MIN_SPOTTING_RANGE): 25, 
                                           (GAME.ENABLE_REPAIR_TIMER): 26, 
                                           (GAME.ENABLE_BATTLE_NOTIFIER): 29, 
                                           (GAME.HULLLOCK_ENABLED): 30}, offsets={(GAME.BATTLE_LOADING_INFO): (Offset(4, 3 << 4)), 
                                           (GAME.BATTLE_LOADING_RANKED_INFO): (Offset(21, 3 << 21)), 
                                           (GAME.HANGAR_CAM_PERIOD): (Offset(18, 7 << 18)), 
                                           (GAME.SNIPER_ZOOM): (Offset(27, 3 << 27))})), 
       (SETTINGS_SECTIONS.GAME_EXTENDED_2): (Section(masks={(GAME.SHOW_ARTY_HIT_ON_MAP): 0, 
                                             (GAME.SCROLL_SMOOTHING): 4, 
                                             (GAME.NEWBIE_PREBATTLE_HINTS): 6, 
                                             (GAME.NEWBIE_BATTLE_HINTS): 7, 
                                             (GAME.ENABLE_SERVER_AIM): 8, 
                                             (GAME.W2GT_ENABLE): 9}, offsets={(GAME.CUSTOMIZATION_DISPLAY_TYPE): (Offset(2, 3 << 2))})), 
       (SETTINGS_SECTIONS.GAMEPLAY): (Section(masks={}, offsets={(GAME.GAMEPLAY_MASK): (Offset(0, 65535))})), 
       (SETTINGS_SECTIONS.GRAPHICS): (Section(masks={(GAME.LENS_EFFECT): 1}, offsets={})), 
       (SETTINGS_SECTIONS.SOUND): (Section(masks={}, offsets={(SOUND.ALT_VOICES): (Offset(0, 255))})), 
       (SETTINGS_SECTIONS.CONTROLS): (Section(masks={(CONTROLS.MOUSE_HORZ_INVERSION): 0, 
                                      (CONTROLS.MOUSE_VERT_INVERSION): 1, 
                                      (CONTROLS.BACK_DRAFT_INVERSION): 2}, offsets={})), 
       (SETTINGS_SECTIONS.AIM_1): (Section(masks={}, offsets={b'net': (Offset(0, 255)), 
                                   b'netType': (Offset(8, 65280)), 
                                   b'centralTag': (Offset(16, 16711680)), 
                                   b'centralTagType': (Offset(24, 4278190080L))})), 
       (SETTINGS_SECTIONS.AIM_2): (Section(masks={}, offsets={b'reloader': (Offset(0, 255)), 
                                   b'condition': (Offset(8, 65280)), 
                                   b'mixing': (Offset(16, 16711680)), 
                                   b'mixingType': (Offset(24, 4278190080L))})), 
       (SETTINGS_SECTIONS.AIM_3): (Section(masks={}, offsets={b'cassette': (Offset(0, 255)), 
                                   b'gunTag': (Offset(8, 65280)), 
                                   b'gunTagType': (Offset(16, 16711680)), 
                                   b'reloaderTimer': (Offset(24, 4278190080L))})), 
       (SETTINGS_SECTIONS.AIM_4): (Section(masks={}, offsets={b'zoomIndicator': (Offset(0, 255))})), 
       (SETTINGS_SECTIONS.SPG_AIM): (Section(masks={(SPGAim.SHOTS_RESULT_INDICATOR): 0, 
                                     (SPGAim.SPG_SCALE_WIDGET): 1, 
                                     (SPGAim.SPG_STRATEGIC_CAM_MODE): 2, 
                                     (SPGAim.AUTO_CHANGE_AIM_MODE): 3}, offsets={(SPGAim.AIM_ENTRANCE_MODE): (Offset(4, 3 << 4))})), 
       (SETTINGS_SECTIONS.CONTOUR): (Section(masks={(CONTOUR.ENHANCED_CONTOUR): 0}, offsets={(CONTOUR.CONTOUR_PENETRABLE_ZONE): (Offset(1, 3 << 1)), 
                                     (CONTOUR.CONTOUR_IMPENETRABLE_ZONE): (Offset(3, 3 << 3))})), 
       (SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE): (Section(masks={(SENIORITY_AWARDS.SENIORITY_AWARDS_ON_PAUSE_NOTIFICATION_SHOWED): 0}, offsets={})), 
       (SETTINGS_SECTIONS.MARKERS): (Section(masks={b'markerBaseIcon': 0, 
                                     b'markerBaseLevel': 1, 
                                     b'markerBaseHpIndicator': 2, 
                                     b'markerBaseDamage': 3, 
                                     b'markerBaseVehicleName': 4, 
                                     b'markerBasePlayerName': 5, 
                                     b'markerBaseAimMarker2D': 6, 
                                     b'markerAltIcon': 16, 
                                     b'markerAltLevel': 17, 
                                     b'markerAltHpIndicator': 18, 
                                     b'markerAltDamage': 19, 
                                     b'markerAltVehicleName': 20, 
                                     b'markerAltPlayerName': 21, 
                                     b'markerAltAimMarker2D': 22}, offsets={b'markerBaseHp': (Offset(8, 65280)), 
                                     b'markerAltHp': (Offset(24, 4278190080L))})), 
       (SETTINGS_SECTIONS.CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                               b'germany': 1, 
                                               b'usa': 2, 
                                               b'china': 3, 
                                               b'france': 4, 
                                               b'uk': 5, 
                                               b'japan': 6, 
                                               b'czech': 7, 
                                               b'sweden': 8, 
                                               b'poland': 9, 
                                               b'italy': 10, 
                                               b'lightTank': 15, 
                                               b'mediumTank': 16, 
                                               b'heavyTank': 17, 
                                               b'SPG': 18, 
                                               b'AT-SPG': 19, 
                                               b'level_1': 20, 
                                               b'level_2': 21, 
                                               b'level_3': 22, 
                                               b'level_4': 23, 
                                               b'level_5': 24, 
                                               b'level_6': 25, 
                                               b'level_7': 26, 
                                               b'level_8': 27, 
                                               b'level_9': 28, 
                                               b'level_10': 29, 
                                               b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                               b'elite': 1, 
                                               b'rented': 2, 
                                               b'igr': 3, 
                                               b'favorite': 5, 
                                               b'bonus': 6, 
                                               b'event': 7, 
                                               b'crystals': 8, 
                                               b'role_HT_assault': 11, 
                                               b'role_HT_break': 12, 
                                               b'role_HT_support': 13, 
                                               b'role_HT_universal': 14, 
                                               b'role_MT_universal': 15, 
                                               b'role_MT_sniper': 16, 
                                               b'role_MT_assault': 17, 
                                               b'role_MT_support': 18, 
                                               b'role_ATSPG_assault': 19, 
                                               b'role_ATSPG_universal': 20, 
                                               b'role_ATSPG_sniper': 21, 
                                               b'role_ATSPG_support': 22, 
                                               b'role_SPG': 25, 
                                               b'role_LT_universal': 26, 
                                               b'role_LT_scout': 27, 
                                               b'role_LT_support': 28, 
                                               b'freeXpReserve': 29}, offsets={})), 
       (SETTINGS_SECTIONS.CAROUSEL_FILTER_3): (Section(masks={b'own3DStyle': 0, 
                                               b'canInstallAttachments': 1}, offsets={})), 
       (SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                                      b'germany': 1, 
                                                      b'usa': 2, 
                                                      b'china': 3, 
                                                      b'france': 4, 
                                                      b'uk': 5, 
                                                      b'japan': 6, 
                                                      b'czech': 7, 
                                                      b'sweden': 8, 
                                                      b'poland': 9, 
                                                      b'italy': 10, 
                                                      b'lightTank': 15, 
                                                      b'mediumTank': 16, 
                                                      b'heavyTank': 17, 
                                                      b'SPG': 18, 
                                                      b'AT-SPG': 19, 
                                                      b'level_1': 20, 
                                                      b'level_2': 21, 
                                                      b'level_3': 22, 
                                                      b'level_4': 23, 
                                                      b'level_5': 24, 
                                                      b'level_6': 25, 
                                                      b'level_7': 26, 
                                                      b'level_8': 27, 
                                                      b'level_9': 28, 
                                                      b'level_10': 29, 
                                                      b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                                      b'elite': 1, 
                                                      b'rented': 2, 
                                                      b'igr': 3, 
                                                      b'gameMode': 4, 
                                                      b'favorite': 5, 
                                                      b'bonus': 6, 
                                                      b'event': 7, 
                                                      b'crystals': 8, 
                                                      b'ranked': 9, 
                                                      b'role_HT_assault': 11, 
                                                      b'role_HT_break': 12, 
                                                      b'role_HT_support': 13, 
                                                      b'role_HT_universal': 14, 
                                                      b'role_MT_universal': 15, 
                                                      b'role_MT_sniper': 16, 
                                                      b'role_MT_assault': 17, 
                                                      b'role_MT_support': 18, 
                                                      b'role_ATSPG_assault': 19, 
                                                      b'role_ATSPG_universal': 20, 
                                                      b'role_ATSPG_sniper': 21, 
                                                      b'role_ATSPG_support': 22, 
                                                      b'role_SPG': 25, 
                                                      b'role_LT_universal': 26, 
                                                      b'role_LT_scout': 27, 
                                                      b'role_LT_support': 28, 
                                                      b'freeXpReserve': 29}, offsets={})), 
       (SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_3): (Section(masks={b'own3DStyle': 0, 
                                                      b'canInstallAttachments': 1}, offsets={})), 
       (SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                                          b'germany': 1, 
                                                          b'usa': 2, 
                                                          b'china': 3, 
                                                          b'france': 4, 
                                                          b'uk': 5, 
                                                          b'japan': 6, 
                                                          b'czech': 7, 
                                                          b'sweden': 8, 
                                                          b'poland': 9, 
                                                          b'italy': 10, 
                                                          b'lightTank': 15, 
                                                          b'mediumTank': 16, 
                                                          b'heavyTank': 17, 
                                                          b'SPG': 18, 
                                                          b'AT-SPG': 19, 
                                                          b'level_1': 20, 
                                                          b'level_2': 21, 
                                                          b'level_3': 22, 
                                                          b'level_4': 23, 
                                                          b'level_5': 24, 
                                                          b'level_6': 25, 
                                                          b'level_7': 26, 
                                                          b'level_8': 27, 
                                                          b'level_9': 28, 
                                                          b'level_10': 29, 
                                                          b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                                          b'elite': 1, 
                                                          b'rented': 2, 
                                                          b'igr': 3, 
                                                          b'gameMode': 4, 
                                                          b'favorite': 5, 
                                                          b'bonus': 6, 
                                                          b'event': 7, 
                                                          b'crystals': 8, 
                                                          b'role_HT_assault': 11, 
                                                          b'role_HT_break': 12, 
                                                          b'role_HT_support': 13, 
                                                          b'role_HT_universal': 14, 
                                                          b'role_MT_universal': 15, 
                                                          b'role_MT_sniper': 16, 
                                                          b'role_MT_assault': 17, 
                                                          b'role_MT_support': 18, 
                                                          b'role_ATSPG_assault': 19, 
                                                          b'role_ATSPG_universal': 20, 
                                                          b'role_ATSPG_sniper': 21, 
                                                          b'role_ATSPG_support': 22, 
                                                          b'role_SPG': 25, 
                                                          b'role_LT_universal': 26, 
                                                          b'role_LT_scout': 27, 
                                                          b'role_LT_support': 28, 
                                                          b'freeXpReserve': 29}, offsets={})), 
       (SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_3): (Section(masks={b'own3DStyle': 0, 
                                                          b'canInstallAttachments': 1}, offsets={})), 
       (SETTINGS_SECTIONS.BATTLEPASS_CAROUSEL_FILTER_1): (Section(masks={b'isCommonProgression': 0}, offsets={})), 
       (SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                                     b'germany': 1, 
                                                     b'usa': 2, 
                                                     b'china': 3, 
                                                     b'france': 4, 
                                                     b'uk': 5, 
                                                     b'japan': 6, 
                                                     b'czech': 7, 
                                                     b'sweden': 8, 
                                                     b'poland': 9, 
                                                     b'italy': 10, 
                                                     b'lightTank': 15, 
                                                     b'mediumTank': 16, 
                                                     b'heavyTank': 17, 
                                                     b'SPG': 18, 
                                                     b'AT-SPG': 19, 
                                                     b'level_1': 20, 
                                                     b'level_2': 21, 
                                                     b'level_3': 22, 
                                                     b'level_4': 23, 
                                                     b'level_5': 24, 
                                                     b'level_6': 25, 
                                                     b'level_7': 26, 
                                                     b'level_8': 27, 
                                                     b'level_9': 28, 
                                                     b'level_10': 29, 
                                                     b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                                     b'elite': 1, 
                                                     b'rented': 2, 
                                                     b'igr': 3, 
                                                     b'gameMode': 4, 
                                                     b'favorite': 5, 
                                                     b'bonus': 6, 
                                                     b'event': 7, 
                                                     b'crystals': 8, 
                                                     b'role_HT_assault': 11, 
                                                     b'role_HT_break': 12, 
                                                     b'role_HT_support': 13, 
                                                     b'role_HT_universal': 14, 
                                                     b'role_MT_universal': 15, 
                                                     b'role_MT_sniper': 16, 
                                                     b'role_MT_assault': 17, 
                                                     b'role_MT_support': 18, 
                                                     b'role_ATSPG_assault': 19, 
                                                     b'role_ATSPG_universal': 20, 
                                                     b'role_ATSPG_sniper': 21, 
                                                     b'role_ATSPG_support': 22, 
                                                     b'role_SPG': 25, 
                                                     b'role_LT_universal': 26, 
                                                     b'role_LT_scout': 27, 
                                                     b'role_LT_support': 28, 
                                                     b'freeXpReserve': 29}, offsets={})), 
       (SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_3): (Section(masks={b'own3DStyle': 0, 
                                                     b'canInstallAttachments': 1}, offsets={})), 
       (SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                                           b'germany': 1, 
                                                           b'usa': 2, 
                                                           b'china': 3, 
                                                           b'france': 4, 
                                                           b'uk': 5, 
                                                           b'japan': 6, 
                                                           b'czech': 7, 
                                                           b'sweden': 8, 
                                                           b'poland': 9, 
                                                           b'italy': 10, 
                                                           b'lightTank': 15, 
                                                           b'mediumTank': 16, 
                                                           b'heavyTank': 17, 
                                                           b'SPG': 18, 
                                                           b'AT-SPG': 19, 
                                                           b'level_1': 20, 
                                                           b'level_2': 21, 
                                                           b'level_3': 22, 
                                                           b'level_4': 23, 
                                                           b'level_5': 24, 
                                                           b'level_6': 25, 
                                                           b'level_7': 26, 
                                                           b'level_8': 27, 
                                                           b'level_9': 28, 
                                                           b'level_10': 29, 
                                                           b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                                           b'elite': 1, 
                                                           b'rented': 2, 
                                                           b'igr': 3, 
                                                           b'gameMode': 4, 
                                                           b'favorite': 5, 
                                                           b'bonus': 6, 
                                                           b'event': 7, 
                                                           b'crystals': 8, 
                                                           b'role_HT_assault': 11, 
                                                           b'role_HT_break': 12, 
                                                           b'role_HT_support': 13, 
                                                           b'role_HT_universal': 14, 
                                                           b'role_MT_universal': 15, 
                                                           b'role_MT_sniper': 16, 
                                                           b'role_MT_assault': 17, 
                                                           b'role_MT_support': 18, 
                                                           b'role_ATSPG_assault': 19, 
                                                           b'role_ATSPG_universal': 20, 
                                                           b'role_ATSPG_sniper': 21, 
                                                           b'role_ATSPG_support': 22, 
                                                           b'role_SPG': 25, 
                                                           b'role_LT_universal': 26, 
                                                           b'role_LT_scout': 27, 
                                                           b'role_LT_support': 28, 
                                                           b'freeXpReserve': 29}, offsets={})), 
       (SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_3): (Section(masks={b'own3DStyle': 0, 
                                                           b'canInstallAttachments': 1}, offsets={})), 
       (SETTINGS_SECTIONS.GUI_START_BEHAVIOR): (Section(masks={(GuiSettingsBehavior.FREE_XP_INFO_DIALOG_SHOWED): 0, 
                                                (GuiSettingsBehavior.RANKED_WELCOME_VIEW_SHOWED): 1, 
                                                (GuiSettingsBehavior.RANKED_WELCOME_VIEW_STARTED): 2, 
                                                (GuiSettingsBehavior.W2GT_APPLIED): 3, 
                                                (GuiSettingsBehavior.CLAN_SUPPLY_INTRO_SHOWN): 4, 
                                                (GuiSettingsBehavior.CREW_MENTORING_LICENSE_AWARDS_SHOWN): 18, 
                                                (GuiSettingsBehavior.CREW_PE_WELCOME_SHOWN): 22, 
                                                (GuiSettingsBehavior.PRESTIGE_FIRST_ENTRY_NOTIFICATION_SHOWN): 23, 
                                                (GuiSettingsBehavior.DISPLAY_PLATOON_MEMBER_CLICKED): 25, 
                                                (GuiSettingsBehavior.VEH_POST_PROGRESSION_UNLOCK_MSG_NEED_SHOW): 26, 
                                                (GuiSettingsBehavior.BIRTHDAY_CALENDAR_INTRO_SHOWED): 27, 
                                                (GuiSettingsBehavior.COMP7_YEARLY_ANIMATION_SEEN): 29, 
                                                (GuiSettingsBehavior.IS_PRESTIGE_ONBOARDING_VIEWED): 31}, offsets={})), 
       (SETTINGS_SECTIONS.EULA_VERSION): (Section(masks={}, offsets={b'version': (Offset(0, 4294967295L))})), 
       (SETTINGS_SECTIONS.MARKS_ON_GUN): (Section(masks={}, offsets={(GAME.SHOW_MARKS_ON_GUN): (Offset(0, 4294967295L))})), 
       (SETTINGS_SECTIONS.CONTACTS): (Section(masks={(CONTACTS.SHOW_OFFLINE_USERS): 0, 
                                      (CONTACTS.SHOW_OTHERS_CATEGORY): 1}, offsets={(CONTACTS.ANTISPAM_MESSAGES_COUNTER): (Offset(2, 7 << 2))})), 
       (SETTINGS_SECTIONS.FALLOUT): (Section(masks={b'isEnabled': 3, 
                                     b'isAutomatch': 4, 
                                     b'hasVehicleLvl8': 5, 
                                     b'hasVehicleLvl10': 6}, offsets={b'falloutBattleType': (Offset(8, 65280))})), 
       (SETTINGS_SECTIONS.ONCE_ONLY_HINTS): (Section(masks={(OnceOnlyHints.FALLOUT_QUESTS_TAB): 0, 
                                             (OnceOnlyHints.SHOP_TRADE_IN_HINT): 2, 
                                             (OnceOnlyHints.VEH_COMPARE_CONFIG_HINT): 3, 
                                             (OnceOnlyHints.HOLD_SHEET_HINT): 4, 
                                             (OnceOnlyHints.HAVE_NEW_BADGE_HINT): 5, 
                                             (OnceOnlyHints.EPIC_RESERVES_SLOT_HINT): 6, 
                                             (OnceOnlyHints.PAUSE_HINT): 8, 
                                             (OnceOnlyHints.HAVE_NEW_SUFFIX_BADGE_HINT): 9, 
                                             (OnceOnlyHints.BADGE_PAGE_NEW_SUFFIX_BADGE_HINT): 10, 
                                             (OnceOnlyHints.C11N_AUTOPROLONGATION_HINT): 11, 
                                             (OnceOnlyHints.BLUEPRINTS_SWITCHBUTTON_HINT): 12, 
                                             (OnceOnlyHints.BLUEPRINTS_RESEARCH_BUTTON_HINT): 13, 
                                             (OnceOnlyHints.BLUEPRINTS_TECHTREE_CONVERT_BUTTON_HINT): 14, 
                                             (OnceOnlyHints.BLUEPRINTS_RESEARCH_CONVERT_BUTTON_HINT): 15, 
                                             (OnceOnlyHints.BLUEPRINT_SCREEN_CONVERT_FRAGMENT_HINT): 16, 
                                             (OnceOnlyHints.ACCOUNT_BUTTON_HINT): 17, 
                                             (OnceOnlyHints.SESSION_STATS_OPEN_BTN_HINT): 18, 
                                             (OnceOnlyHints.BATTLE_SESSION_UP_BUTTON_TOURNAMENT_HINT): 19, 
                                             (OnceOnlyHints.CREW_OPERATION_BTN_HINT): 20, 
                                             (OnceOnlyHints.SOUND_BUTTONEX_HINT): 21, 
                                             (OnceOnlyHints.SESSION_STATS_SETTINGS_BTN_HINT): 22, 
                                             (OnceOnlyHints.VEHICLE_PREVIEW_MODULES_BUTTON_HINT): 23, 
                                             (OnceOnlyHints.ANIMATED_DOGTAG_HANGAR_HINT): 24, 
                                             (OnceOnlyHints.ANIMATED_DOGTAG_PROFILE_HINT): 25, 
                                             (OnceOnlyHints.C11N_EDITABLE_STYLE_SLOT_HINT): 26, 
                                             (OnceOnlyHints.C11N_EDITABLE_STYLE_SLOT_BUTTON_HINT): 27, 
                                             (OnceOnlyHints.C11N_PROGRESSION_REQUIRED_STYLE_SLOT_HINT): 28, 
                                             (OnceOnlyHints.C11N_PROGRESSION_REQUIRED_STYLE_SLOT_BUTTON_HINT): 29, 
                                             (OnceOnlyHints.FL_SCENARIO_HINT): 30, 
                                             (OnceOnlyHints.FL_SCENARIO_HINT_SMALL): 31}, offsets={})), 
       (SETTINGS_SECTIONS.ONCE_ONLY_HINTS_2): (Section(masks={(OnceOnlyHints.ACHIEVEMENTS_PROFILE_HINT): 0, 
                                               (OnceOnlyHints.MODERNIZED_SETUP_TAB_HINT): 1, 
                                               (OnceOnlyHints.OPT_DEV_DRAG_AND_DROP_HINT): 2, 
                                               (OnceOnlyHints.DOGTAG_HANGAR_HINT): 3, 
                                               (OnceOnlyHints.DOGTAG_PROFILE_HINT): 4, 
                                               (OnceOnlyHints.PLATOON_BTN_HINT): 5, 
                                               (OnceOnlyHints.MODE_SELECTOR_WIDGETS_BTN_HINT): 6, 
                                               (OnceOnlyHints.HANGAR_MANUAL_HINT): 7, 
                                               (OnceOnlyHints.MAPS_TRAINING_NEWBIE_HINT): 8, 
                                               (OnceOnlyHints.VEHICLE_PREVIEW_POST_PROGRESSION_BUTTON_HINT): 10, 
                                               (OnceOnlyHints.VEHICLE_POST_PROGRESSION_ENTRY_POINT_HINT): 11, 
                                               (OnceOnlyHints.HERO_VEHICLE_POST_PROGRESSION_ENTRY_POINT_HINT): 12, 
                                               (OnceOnlyHints.SWITCH_EQUIPMENT_AUXILIARY_LOADOUT_HINT): 13, 
                                               (OnceOnlyHints.SWITCH_EQUIPMENT_ESSENTIALS_LOADOUT_HINT): 14, 
                                               (OnceOnlyHints.COMPARE_MODIFICATIONS_PANEL_HINT): 15, 
                                               (OnceOnlyHints.COMPARE_SPECIALIZATION_BUTTON_HINT): 16, 
                                               (OnceOnlyHints.TRADE_IN_VEHICLE_POST_PROGRESSION_ENTRY_POINT_HINT): 17, 
                                               (OnceOnlyHints.PERSONAL_TRADE_IN_VEHICLE_POST_PROGRESSION_ENTRY_POINT_HINT): 18, 
                                               (OnceOnlyHints.RESEARCH_POST_PROGRESSION_ENTRY_POINT_HINT): 19, 
                                               (OnceOnlyHints.WOTPLUS_HANGAR_HINT): 20, 
                                               (OnceOnlyHints.WOTPLUS_PROFILE_HINT): 21, 
                                               (OnceOnlyHints.HANGAR_HAVE_NEW_BADGE_HINT): 22, 
                                               (OnceOnlyHints.HANGAR_HAVE_NEW_SUFFIX_BADGE_HINT): 23, 
                                               (OnceOnlyHints.BATTLE_MATTERS_FIGHT_BUTTON_HINT): 25, 
                                               (OnceOnlyHints.BATTLE_MATTERS_ENTRY_POINT_BUTTON_HINT): 26, 
                                               (OnceOnlyHints.AMMUNITION_FILTER_HINT): 29, 
                                               (OnceOnlyHints.SUMMARY_CUSTOMIZATION_BUTTON_HINT): 30, 
                                               (OnceOnlyHints.BATTLE_ROYALE_DYNAMIC_PLATOON_SUB_MODE_HINT): 31}, offsets={})), 
       (SETTINGS_SECTIONS.ONCE_ONLY_HINTS_3): (Section(masks={(OnceOnlyHints.ACHIEVEMENTS_HANGAR_HINT): 0, 
                                               (OnceOnlyHints.ACHIEVEMENTS_PROFILE_HINT_SMALL): 1, 
                                               (OnceOnlyHints.CREW_BOOKS_POST_PROGRESSION_HINT): 2, 
                                               (OnceOnlyHints.NEW_C11N_SECTION_HINT): 3, 
                                               (OnceOnlyHints.C11N_VEHICLE_LIST_HINT): 4, 
                                               (OnceOnlyHints.VEHICLE_C11N_FILTER_HINT): 5, 
                                               (OnceOnlyHints.CREW_BOOKS_MENTORING_LICENSE_HINT): 6, 
                                               (OnceOnlyHints.VDAY_DIFFICULTY_HINT): 7}, offsets={})), 
       (SETTINGS_SECTIONS.DAMAGE_INDICATOR): (Section(masks={(DAMAGE_INDICATOR.TYPE): 0, 
                                              (DAMAGE_INDICATOR.PRESET_CRITS): 1, 
                                              (DAMAGE_INDICATOR.DAMAGE_VALUE): 2, 
                                              (DAMAGE_INDICATOR.VEHICLE_INFO): 3, 
                                              (DAMAGE_INDICATOR.ANIMATION): 4, 
                                              (DAMAGE_INDICATOR.DYNAMIC_INDICATOR): 5, 
                                              (DAMAGE_INDICATOR.PRESET_ALLIES): 6}, offsets={})), 
       (SETTINGS_SECTIONS.DAMAGE_LOG): (Section(masks={(DAMAGE_LOG.TOTAL_DAMAGE): 0, 
                                        (DAMAGE_LOG.BLOCKED_DAMAGE): 1, 
                                        (DAMAGE_LOG.ASSIST_DAMAGE): 2, 
                                        (DAMAGE_LOG.ASSIST_STUN): 3}, offsets={(DAMAGE_LOG.SHOW_DETAILS): (Offset(4, 3 << 4)), 
                                        (DAMAGE_LOG.SHOW_EVENT_TYPES): (Offset(6, 3 << 6)), 
                                        (DAMAGE_LOG.EVENT_POSITIONS): (Offset(8, 3 << 8))})), 
       (SETTINGS_SECTIONS.BATTLE_EVENTS): (Section(masks={(BATTLE_EVENTS.SHOW_IN_BATTLE): 0, 
                                           (BATTLE_EVENTS.ENEMY_HP_DAMAGE): 1, 
                                           (BATTLE_EVENTS.ENEMY_BURNING): 2, 
                                           (BATTLE_EVENTS.ENEMY_RAM_ATTACK): 3, 
                                           (BATTLE_EVENTS.BLOCKED_DAMAGE): 4, 
                                           (BATTLE_EVENTS.ENEMY_DETECTION_DAMAGE): 5, 
                                           (BATTLE_EVENTS.ENEMY_TRACK_DAMAGE): 6, 
                                           (BATTLE_EVENTS.ENEMY_DETECTION): 7, 
                                           (BATTLE_EVENTS.ENEMY_KILL): 8, 
                                           (BATTLE_EVENTS.BASE_CAPTURE_DROP): 9, 
                                           (BATTLE_EVENTS.BASE_CAPTURE): 10, 
                                           (BATTLE_EVENTS.ENEMY_CRITICAL_HIT): 11, 
                                           (BATTLE_EVENTS.EVENT_NAME): 12, 
                                           (BATTLE_EVENTS.VEHICLE_INFO): 13, 
                                           (BATTLE_EVENTS.ENEMY_WORLD_COLLISION): 14, 
                                           (BATTLE_EVENTS.RECEIVED_DAMAGE): 15, 
                                           (BATTLE_EVENTS.RECEIVED_CRITS): 16, 
                                           (BATTLE_EVENTS.ENEMY_ASSIST_STUN): 17, 
                                           (BATTLE_EVENTS.ENEMIES_STUN): 18, 
                                           (BATTLE_EVENTS.CREW_PERKS): 19}, offsets={})), 
       (SETTINGS_SECTIONS.BATTLE_BORDER_MAP): (Section(masks={}, offsets={(BATTLE_BORDER_MAP.MODE_SHOW_BORDER): (Offset(0, 3)), 
                                               (BATTLE_BORDER_MAP.TYPE_BORDER): (Offset(2, 3 << 2))})), 
       (SETTINGS_SECTIONS.UI_STORAGE): (Section(masks={(PM_TUTOR_FIELDS.FIRST_ENTRY_AWARDS_SHOWN): 1, 
                                        (PM_TUTOR_FIELDS.ONE_FAL_SHOWN): 7, 
                                        (PM_TUTOR_FIELDS.MULTIPLE_FAL_SHOWN): 8, 
                                        (UI_STORAGE_KEYS.DISABLE_ANIMATED_TOOLTIP): 13, 
                                        (UI_STORAGE_KEYS.FIELD_POST_HINT_IS_SHOWN): 14, 
                                        (PM_TUTOR_FIELDS.PM2_ONE_FAL_SHOWN): 15, 
                                        (PM_TUTOR_FIELDS.PM2_MULTIPLE_FAL_SHOWN): 16, 
                                        (UI_STORAGE_KEYS.REFERRAL_BUTTON_CIRCLES_SHOWN): 17, 
                                        (UI_STORAGE_KEYS.OPTIONAL_DEVICE_SETUP_INTRO_SHOWN): 27, 
                                        (UI_STORAGE_KEYS.POST_PROGRESSION_INTRO_SHOWN): 29, 
                                        (UI_STORAGE_KEYS.VEH_PREVIEW_POST_PROGRESSION_BULLET_SHOWN): 30, 
                                        (UI_STORAGE_KEYS.LIMITED_UI_ALL_NOVICE_RULES_COMPLETED): 31}, offsets={(PM_TUTOR_FIELDS.INITIAL_FAL_COUNT): (Offset(2, 124)), 
                                        (UI_STORAGE_KEYS.AUTO_RELOAD_HIGHLIGHTS_COUNTER): (Offset(10, 7168)), 
                                        (UI_STORAGE_KEYS.DUAL_GUN_HIGHLIGHTS_COUNTER): (Offset(19, 3670016)), 
                                        (UI_STORAGE_KEYS.TURBOSHAFT_HIGHLIGHTS_COUNTER): (Offset(23, 58720256))})), 
       (SETTINGS_SECTIONS.UI_STORAGE_2): (Section(masks={(UI_STORAGE_KEYS.MUTABLE_DAMAGE_SHELL_MARK_IS_SHOWN): 0, 
                                          (UI_STORAGE_KEYS.ACHIEVEMENT_EDIT_VIEW_VISITED): 4, 
                                          (UI_STORAGE_KEYS.STEAM_ADD_EMAIL_OVERLAY_SHOWN): 9, 
                                          (UI_STORAGE_KEYS.IS_CONFIRM_EMAIL_OVERLAY_ALLOWED): 10, 
                                          (UI_STORAGE_KEYS.AUTO_SHOT_NPD_SHELLS_MARK_IS_SHOWN): 14, 
                                          (UI_STORAGE_KEYS.NEW_C11N_SECTION_HINT_ACTION_TAKEN): 18, 
                                          (UI_STORAGE_KEYS.C11N_VEHICLE_LIST_HINT_ACTION_TAKEN): 19, 
                                          (UI_STORAGE_KEYS.VEHICLE_C11N_FILTER_HINT_ACTION_TAKEN): 20, 
                                          (UI_STORAGE_KEYS.ONE_TIME_GIFT_INTRO_SHOWN): 21}, offsets={(UI_STORAGE_KEYS.ROCKET_ACCELERATION_HIGHLIGHTS_COUNTER): (Offset(1, 14)), 
                                          (UI_STORAGE_KEYS.DUAL_ACCURACY_HIGHLIGHTS_COUNTER): (Offset(5, 224)), 
                                          (UI_STORAGE_KEYS.AUTO_SHOOT_HIGHLIGHTS_COUNTER): (Offset(11, 14336)), 
                                          (UI_STORAGE_KEYS.TWIN_GUN_HIGHLIGHTS_COUNTER): (Offset(15, 229376))})), 
       (SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS): (Section(masks={}, offsets={(BATTLE_MATTERS_KEYS.QUESTS_SHOWN): (Offset(0, 255)), 
                                                   (BATTLE_MATTERS_KEYS.QUEST_PROGRESS): (Offset(8, 4294967040L))})), 
       (SETTINGS_SECTIONS.QUESTS_PROGRESS): (Section(masks={}, offsets={(QUESTS_PROGRESS.VIEW_TYPE): (Offset(0, 3)), 
                                             (QUESTS_PROGRESS.DISPLAY_TYPE): (Offset(2, 3 << 2))})), 
       (SETTINGS_SECTIONS.SITUATIONAL_PERKS): (Section(masks={(SITUATIONAL_PERKS.ARMOR_PATCHING): 0, 
                                               (SITUATIONAL_PERKS.COMMANDER_EAGLE_EYE): 1, 
                                               (SITUATIONAL_PERKS.COMMANDER_EMERGENCY): 2, 
                                               (SITUATIONAL_PERKS.COMMANDER_TUTOR): 3, 
                                               (SITUATIONAL_PERKS.COMMANDER_COORDINATION): 4, 
                                               (SITUATIONAL_PERKS.COMMANDER_HOLD_LINE): 5, 
                                               (SITUATIONAL_PERKS.COMMANDER_STAY_SHARP): 6, 
                                               (SITUATIONAL_PERKS.GUNNER_FOCUS): 7, 
                                               (SITUATIONAL_PERKS.GUNNER_LONE_WOLF): 8, 
                                               (SITUATIONAL_PERKS.DRIVER_MOTOR_EXPERT): 9, 
                                               (SITUATIONAL_PERKS.DRIVER_SUSPENSION_REPAIR): 10, 
                                               (SITUATIONAL_PERKS.DRIVER_BULLETPROOF): 11, 
                                               (SITUATIONAL_PERKS.LOADER_DESPERADO): 12, 
                                               (SITUATIONAL_PERKS.LOADER_INTUITION): 13, 
                                               (SITUATIONAL_PERKS.LOADER_MELEE): 14, 
                                               (SITUATIONAL_PERKS.LOADER_SECOND_CHANCE): 15, 
                                               (SITUATIONAL_PERKS.RADIOMAN_SIDE_BY_SIDE): 16, 
                                               (SITUATIONAL_PERKS.RADIOMAN_EXPERT): 17, 
                                               (SITUATIONAL_PERKS.RADIOMAN_THREAT_SEARCH): 18}, offsets={})), 
       (SETTINGS_SECTIONS.SESSION_STATS): (Section(masks={(SESSION_STATS.IS_NOT_NEEDED_RESET_STATS_EVERY_DAY): 0, 
                                           (SESSION_STATS.IS_NEEDED_SAVE_CURRENT_TAB): 1, 
                                           (SESSION_STATS.CURRENT_TAB): 2, 
                                           (SESSION_STATS.ECONOMIC_BLOCK_VIEW): 3, 
                                           (SESSION_STATS.SHOW_WTR): 4, 
                                           (SESSION_STATS.SHOW_RATIO_DAMAGE): 5, 
                                           (SESSION_STATS.SHOW_RATIO_KILL): 6, 
                                           (SESSION_STATS.SHOW_WINS): 7, 
                                           (SESSION_STATS.SHOW_AVERAGE_DAMAGE): 8, 
                                           (SESSION_STATS.SHOW_HELP_DAMAGE): 9, 
                                           (SESSION_STATS.SHOW_BLOCKED_DAMAGE): 10, 
                                           (SESSION_STATS.SHOW_AVERAGE_XP): 11, 
                                           (SESSION_STATS.SHOW_WIN_RATE): 12, 
                                           (SESSION_STATS.SHOW_AVERAGE_VEHICLE_LEVEL): 13, 
                                           (SESSION_STATS.SHOW_AVERAGE_FRAGS): 14, 
                                           (SESSION_STATS.SHOW_SURVIVED_RATE): 15, 
                                           (SESSION_STATS.SHOW_SPOTTED): 16, 
                                           (SESSION_STATS.ONLY_ONCE_HINT_SHOWN_FIELD): 17}, offsets={})), 
       (SETTINGS_SECTIONS.BATTLE_PASS_STORAGE): (Section(masks={(BATTLE_PASS.INTRO_SHOWN): 18, 
                                                 (BATTLE_PASS.INTRO_VIDEO_SHOWN): 20}, offsets={(BATTLE_PASS.FLAGS_VERSION): (Offset(21, 63 << 21)), 
                                                 (BATTLE_PASS.FLAGS_VERSION_HOLIDAY): (Offset(28, 15 << 28))})), 
       (SETTINGS_SECTIONS.BATTLE_COMM): (Section(masks={(BATTLE_COMM.ENABLE_BATTLE_COMMUNICATION): 0, 
                                         (BATTLE_COMM.SHOW_COM_IN_PLAYER_LIST): 1, 
                                         (BATTLE_COMM.SHOW_STICKY_MARKERS): 2, 
                                         (BATTLE_COMM.SHOW_CALLOUT_MESSAGES): 3, 
                                         (BATTLE_COMM.SHOW_BASE_MARKERS): 4, 
                                         (BATTLE_COMM.SHOW_LOCATION_MARKERS): 5, 
                                         (BATTLE_COMM.ENABLE_COMMENDATIONS_FEEDBACK): 6}, offsets={})), 
       (SETTINGS_SECTIONS.DOG_TAGS): (Section(masks={(GAME.SHOW_VICTIMS_DOGTAG): 0, 
                                      (GAME.SHOW_DOGTAG_TO_KILLER): 1, 
                                      (GAME.SHOW_KILLERS_DOGTAG): 2, 
                                      (GAME.SHOW_PERSONAL_ANIMATED_DOGTAG): 3}, offsets={})), 
       (SETTINGS_SECTIONS.BATTLE_HUD): (Section(masks={(SCORE_PANEL.SHOW_HP_VALUES): 0, 
                                        (SCORE_PANEL.SHOW_HP_DIFFERENCE): 1, 
                                        (SCORE_PANEL.ENABLE_TIER_GROUPING): 2, 
                                        (SCORE_PANEL.SHOW_HP_BAR): 3}, offsets={(GAME.SHOW_VEHICLE_HP_IN_PLAYERS_PANEL): (Offset(4, 3 << 4)), 
                                        (GAME.SHOW_VEHICLE_HP_IN_MINIMAP): (Offset(6, 3 << 6))})), 
       (SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                                      b'germany': 1, 
                                                      b'usa': 2, 
                                                      b'china': 3, 
                                                      b'france': 4, 
                                                      b'uk': 5, 
                                                      b'japan': 6, 
                                                      b'czech': 7, 
                                                      b'sweden': 8, 
                                                      b'poland': 9, 
                                                      b'italy': 10, 
                                                      b'lightTank': 15, 
                                                      b'mediumTank': 16, 
                                                      b'heavyTank': 17, 
                                                      b'SPG': 18, 
                                                      b'AT-SPG': 19, 
                                                      b'level_1': 20, 
                                                      b'level_2': 21, 
                                                      b'level_3': 22, 
                                                      b'level_4': 23, 
                                                      b'level_5': 24, 
                                                      b'level_6': 25, 
                                                      b'level_7': 26, 
                                                      b'level_8': 27, 
                                                      b'level_9': 28, 
                                                      b'level_10': 29, 
                                                      b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                                      b'elite': 1, 
                                                      b'rented': 2, 
                                                      b'igr': 3, 
                                                      b'gameMode': 4, 
                                                      b'favorite': 5, 
                                                      b'bonus': 6, 
                                                      b'event': 7, 
                                                      b'crystals': 8, 
                                                      b'battleRoyale': 9, 
                                                      b'freeXpReserve': 10}, offsets={})), 
       (SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                                      b'germany': 1, 
                                                      b'usa': 2, 
                                                      b'china': 3, 
                                                      b'france': 4, 
                                                      b'uk': 5, 
                                                      b'japan': 6, 
                                                      b'czech': 7, 
                                                      b'sweden': 8, 
                                                      b'poland': 9, 
                                                      b'italy': 10, 
                                                      b'lightTank': 15, 
                                                      b'mediumTank': 16, 
                                                      b'heavyTank': 17, 
                                                      b'SPG': 18, 
                                                      b'AT-SPG': 19, 
                                                      b'level_1': 20, 
                                                      b'level_2': 21, 
                                                      b'level_3': 22, 
                                                      b'level_4': 23, 
                                                      b'level_5': 24, 
                                                      b'level_6': 25, 
                                                      b'level_7': 26, 
                                                      b'level_8': 27, 
                                                      b'level_9': 28, 
                                                      b'level_10': 29, 
                                                      b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                                      b'elite': 1, 
                                                      b'rented': 2, 
                                                      b'igr': 3, 
                                                      b'gameMode': 4, 
                                                      b'favorite': 5, 
                                                      b'bonus': 6, 
                                                      b'event': 7, 
                                                      b'crystals': 8, 
                                                      b'role_HT_assault': 11, 
                                                      b'role_HT_break': 12, 
                                                      b'role_HT_support': 13, 
                                                      b'role_HT_universal': 14, 
                                                      b'role_MT_universal': 15, 
                                                      b'role_MT_sniper': 16, 
                                                      b'role_MT_assault': 17, 
                                                      b'role_MT_support': 18, 
                                                      b'role_ATSPG_assault': 19, 
                                                      b'role_ATSPG_universal': 20, 
                                                      b'role_ATSPG_sniper': 21, 
                                                      b'role_ATSPG_support': 22, 
                                                      b'role_SPG': 25, 
                                                      b'role_LT_universal': 26, 
                                                      b'role_LT_scout': 27, 
                                                      b'role_LT_support': 28, 
                                                      b'freeXpReserve': 29}, offsets={})), 
       (SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_3): (Section(masks={b'own3DStyle': 0, 
                                                      b'canInstallAttachments': 1}, offsets={})), 
       (SETTINGS_SECTIONS.UNIT_FILTER): (Section(masks={}, offsets={(GAME.UNIT_FILTER): (Offset(0, 4095))})), 
       (SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_1): (Section(masks={b'ussr': 0, 
                                                          b'germany': 1, 
                                                          b'usa': 2, 
                                                          b'china': 3, 
                                                          b'france': 4, 
                                                          b'uk': 5, 
                                                          b'japan': 6, 
                                                          b'czech': 7, 
                                                          b'sweden': 8, 
                                                          b'poland': 9, 
                                                          b'italy': 10, 
                                                          b'lightTank': 15, 
                                                          b'mediumTank': 16, 
                                                          b'heavyTank': 17, 
                                                          b'SPG': 18, 
                                                          b'AT-SPG': 19, 
                                                          b'level_1': 20, 
                                                          b'level_2': 21, 
                                                          b'level_3': 22, 
                                                          b'level_4': 23, 
                                                          b'level_5': 24, 
                                                          b'level_6': 25, 
                                                          b'level_7': 26, 
                                                          b'level_8': 27, 
                                                          b'level_9': 28, 
                                                          b'level_10': 29, 
                                                          b'level_11': 30}, offsets={})), 
       (SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_2): (Section(masks={b'premium': 0, 
                                                          b'elite': 1, 
                                                          b'rented': 2, 
                                                          b'igr': 3, 
                                                          b'gameMode': 4, 
                                                          b'favorite': 5, 
                                                          b'bonus': 6, 
                                                          b'event': 7, 
                                                          b'crystals': 8, 
                                                          b'funRandom': 9, 
                                                          b'role_HT_assault': 11, 
                                                          b'role_HT_break': 12, 
                                                          b'role_HT_support': 13, 
                                                          b'role_HT_universal': 14, 
                                                          b'role_MT_universal': 15, 
                                                          b'role_MT_sniper': 16, 
                                                          b'role_MT_assault': 17, 
                                                          b'role_MT_support': 18, 
                                                          b'role_ATSPG_assault': 19, 
                                                          b'role_ATSPG_universal': 20, 
                                                          b'role_ATSPG_sniper': 21, 
                                                          b'role_ATSPG_support': 22, 
                                                          b'role_SPG': 25, 
                                                          b'role_LT_universal': 26, 
                                                          b'role_LT_scout': 27, 
                                                          b'role_LT_support': 28, 
                                                          b'freeXpReserve': 29}, offsets={})), 
       (SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_3): (Section(masks={b'own3DStyle': 0, 
                                                          b'canInstallAttachments': 1}, offsets={})), 
       (SETTINGS_SECTIONS.HOLIDAY_OPS): (Section(masks={(NewYearStorageKeys.NY_INTRO_SHOWN): 0}, offsets={})), 
       (SETTINGS_SECTIONS.LIMITED_UI_1): (Section(masks={}, offsets={LIMITED_UI_KEY: (Offset(0, 4294967295L))})), 
       (SETTINGS_SECTIONS.LIMITED_UI_2): (Section(masks={}, offsets={LIMITED_UI_KEY: (Offset(0, 4294967295L))})), 
       (SETTINGS_SECTIONS.LIMITED_UI_PERMANENT_1): (Section(masks={}, offsets={LIMITED_UI_KEY: (Offset(0, 4294967295L))})), 
       (SETTINGS_SECTIONS.LIMITED_UI_PERMANENT_2): (Section(masks={}, offsets={LIMITED_UI_KEY: (Offset(0, 4294967295L))})), 
       (SETTINGS_SECTIONS.REFERRAL_PROGRAM): (Section(masks={}, offsets={(ReferralProgram.VIEWED_REFERRAL_PROGRAM_SEASON): (Offset(0, 4095))})), 
       (SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE): (Section(masks={}, offsets={(ADVANCED_ACHIEVEMENTS_STORAGE_KEYS.EARNING_TIMESTAMP): (Offset(0, 4294967295L))})), 
       (SETTINGS_SECTIONS.PERSONAL_MISSION_3): (Section(masks={(PersonalMission3.INTRO): 0, 
                                                (PersonalMission3.INTRO_OP_8): 1, 
                                                (PersonalMission3.INTRO_OP_9): 2, 
                                                (PersonalMission3.INTRO_OP_10): 3}, offsets={(PersonalMission3.PART_NO): (Offset(4, 15 << 4)), 
                                                (PersonalMission3.CHECKED_PM3_POINTS): (Offset(8, 65535 << 8)), 
                                                (PersonalMission3.LAST_FULL_COMPLETED_OP): (Offset(26, 31 << 26))})), 
       (SETTINGS_SECTIONS.PERSONAL_MISSION_4): (Section(masks={(PersonalMission4.INTRO_OP_11): 0, 
                                                (PersonalMission4.PM_BANNER_ANIMATION_KEY): 1, 
                                                (PersonalMission4.OPERATION_SHOWN): 2}, offsets={(PersonalMission4.PART_NO): (Offset(3, 15 << 3)), 
                                                (PersonalMission4.CHECKED_PM4_POINTS): (Offset(7, 65535 << 7))}))}
    AIM_MAPPING = {b'net': 1, 
       b'netType': 1, 
       b'centralTag': 1, 
       b'centralTagType': 1, 
       b'reloader': 2, 
       b'condition': 2, 
       b'mixing': 2, 
       b'mixingType': 2, 
       b'cassette': 3, 
       b'gunTag': 3, 
       b'gunTagType': 3, 
       b'reloaderTimer': 3, 
       b'zoomIndicator': 4}
    _MAX_AUTO_RELOAD_HIGHLIGHTS_COUNT = 5
    _MAX_AUTO_SHOOT_HIGHLIGHTS_COUNT = 5
    _MAX_DUAL_GUN_HIGHLIGHTS_COUNT = 5
    _MAX_TURBOSHAFT_HIGHLIGHTS_COUNT = 5
    _MAX_ROCKET_ACCELERATION_HIGHLIGHTS_COUNT = 5
    _MAX_DUAL_ACCURACY_HIGHLIGHTS_COUNT = 5
    _MAX_TWIN_GUN_HIGHLIGHTS_COUNTER = 5

    def __init__(self, core):
        self._core = weakref.proxy(core)
        return

    @adisp_async
    @adisp_process
    def applySettings(self, callback=None):
        import BattleReplay
        if not BattleReplay.isPlaying():
            yield self._updateToVersion()
        self._core.options.refresh()
        enableDynamicCamera = self._core.options.getSetting(self.GAME.DYNAMIC_CAMERA)
        enableDynamicCameraValue = enableDynamicCamera.get()
        enableSniperStabilization = self._core.options.getSetting(self.GAME.SNIPER_MODE_STABILIZATION)
        enableSniperStabilizationValue = enableSniperStabilization.get()
        enableSniperHullLock = self._core.options.getSetting(self.GAME.HULLLOCK_ENABLED)
        enableSniperHullLockValue = enableSniperHullLock.get()
        from AvatarInputHandler import AvatarInputHandler
        AvatarInputHandler.enableDynamicCamera(enableDynamicCameraValue, enableSniperStabilizationValue)
        AvatarInputHandler.enableHullLock(enableSniperHullLockValue)
        if not BattleReplay.isPlaying():
            from messenger.doc_loaders import user_prefs
            from messenger import g_settings as messenger_settings
            user_prefs.loadFromServer(messenger_settings)
        self._core.storages.get(b'FOV').apply(False, True)
        if callable(callback):
            callback(True)
        return

    def getAimSetting(self, section, key, default=None):
        number = self.AIM_MAPPING[key]
        storageKey = (b'AIM_{section}_{number}').format(section=section.upper(), number=number)
        settingsKey = (b'AIM_{number}').format(number=number)
        storedValue = self.settingsCache.getSectionSettings(storageKey, None)
        masks = self.SECTIONS[settingsKey].masks
        offsets = self.SECTIONS[settingsKey].offsets
        if storedValue is not None:
            return self._extractValue(key, storedValue, default, masks, offsets)
        else:
            return default

    def getOnceOnlyHintsSetting(self, key, default=None):
        if not self.settingsCache.isSynced():
            return default
        for onlyHintSection in SETTINGS_SECTIONS.ONCE_ONLY_HINTS_GROUP:
            if self._hasKeyInSection(onlyHintSection, key):
                return self.getSectionSettings(onlyHintSection, key, default)

        LOG_ERROR(b'Trying to extract unsupported key in once only hints group: ', key)
        return default

    def getOnceOnlyHintsSettings(self):
        return self.getSections(SETTINGS_SECTIONS.ONCE_ONLY_HINTS_GROUP)

    def setOnceOnlyHintsSettings(self, settings):
        settingToServer = {}
        onceOnlyHintsDiff = {}
        for section in SETTINGS_SECTIONS.ONCE_ONLY_HINTS_GROUP:
            keys = self.SECTIONS[section].masks.keys() + self.SECTIONS[section].offsets.keys()
            currentSettings = {key: value for key, value in settings.items() if key in keys}
            storedSettings = self.getSection(section)
            stored = self.settingsCache.getSectionSettings(section, None)
            storing = self._buildSectionSettings(section, currentSettings)
            if stored != storing:
                settingToServer[section] = storing
                for k, v in viewitems(currentSettings):
                    if storedSettings.get(k) != v:
                        onceOnlyHintsDiff[k] = v

        if settingToServer:
            self.setSettings(settingToServer)
        if onceOnlyHintsDiff:
            self._core.onOnceOnlyHintsChanged(onceOnlyHintsDiff)
        return

    def getUIStorage(self, defaults=None):
        return self.getSection(SETTINGS_SECTIONS.UI_STORAGE, defaults)

    def saveInUIStorage(self, fields):
        return self.setSections([SETTINGS_SECTIONS.UI_STORAGE], fields)

    def getUIStorage2(self, defaults=None):
        return self.getSection(SETTINGS_SECTIONS.UI_STORAGE_2, defaults)

    def saveInUIStorage2(self, fields):
        return self.setSections([SETTINGS_SECTIONS.UI_STORAGE_2], fields)

    def getBPStorage(self, defaults=None):
        if not self.settingsCache.isSynced():
            return {}
        return self.getSection(SETTINGS_SECTIONS.BATTLE_PASS_STORAGE, defaults)

    def updateBPStorageData(self, data, defaults=None):
        if updateBattlePassSettings(data):
            self.saveInBPStorage(data)
        return

    def saveInBPStorage(self, settings):
        if self.settingsCache.isSynced():
            self.setSectionSettings(SETTINGS_SECTIONS.BATTLE_PASS_STORAGE, settings)
        return

    def getNewYearStorage(self, defaults=None):
        if self.settingsCache.isSynced():
            return self.getSection(SETTINGS_SECTIONS.HOLIDAY_OPS, defaults)
        return {}

    def saveInNewYearStorage(self, settings):
        return self.setSectionSettings(SETTINGS_SECTIONS.HOLIDAY_OPS, settings)

    def checkAutoReloadHighlights(self, increase=False):
        return self.__checkUIHighlights(UI_STORAGE_KEYS.AUTO_RELOAD_HIGHLIGHTS_COUNTER, self._MAX_AUTO_RELOAD_HIGHLIGHTS_COUNT, increase)

    def checkAutoShootHighlights(self, increase=False):
        return self.__checkUIHighlights(UI_STORAGE_KEYS.AUTO_SHOOT_HIGHLIGHTS_COUNTER, self._MAX_AUTO_SHOOT_HIGHLIGHTS_COUNT, increase)

    def checkDualGunHighlights(self, increase=False):
        return self.__checkUIHighlights(UI_STORAGE_KEYS.DUAL_GUN_HIGHLIGHTS_COUNTER, self._MAX_DUAL_GUN_HIGHLIGHTS_COUNT, increase)

    def checkTurboshaftHighlights(self, increase=False):
        return self.__checkUIHighlights(UI_STORAGE_KEYS.TURBOSHAFT_HIGHLIGHTS_COUNTER, self._MAX_TURBOSHAFT_HIGHLIGHTS_COUNT, increase)

    def checkRocketAccelerationHighlights(self, increase=False):
        return self.__checkUIHighlights(UI_STORAGE_KEYS.ROCKET_ACCELERATION_HIGHLIGHTS_COUNTER, self._MAX_ROCKET_ACCELERATION_HIGHLIGHTS_COUNT, increase)

    def checkDualAccuracyHighlights(self, increase=False):
        return self.__checkUIHighlights(UI_STORAGE_KEYS.DUAL_ACCURACY_HIGHLIGHTS_COUNTER, self._MAX_DUAL_ACCURACY_HIGHLIGHTS_COUNT, increase)

    def checkTwinGunHighlights(self, increase=False):
        return self.__checkUIHighlights(UI_STORAGE_KEYS.TWIN_GUN_HIGHLIGHTS_COUNTER, self._MAX_TWIN_GUN_HIGHLIGHTS_COUNTER, increase)

    def updateUIStorageCounter(self, key, step=1):
        storageSection = self.getSection(SETTINGS_SECTIONS.UI_STORAGE)
        if key in storageSection:
            self.saveInUIStorage({key: (storageSection[key] + step)})
        else:
            storageSection = self.getSection(SETTINGS_SECTIONS.UI_STORAGE_2)
            if key in storageSection:
                self.saveInUIStorage2({key: (storageSection[key] + step)})
        return

    def setDisableAnimTooltipFlag(self):
        self.saveInUIStorage({(UI_STORAGE_KEYS.DISABLE_ANIMATED_TOOLTIP): 1})
        return

    def getDisableAnimTooltipFlag(self):
        return self.getUIStorage().get(UI_STORAGE_KEYS.DISABLE_ANIMATED_TOOLTIP) == 1

    def getBattleMattersQuestWasShowed(self):
        return self.getSectionSettings(SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS, BATTLE_MATTERS_KEYS.QUESTS_SHOWN, 0)

    def setBattleMattersQuestWasShowed(self, count):
        return self.setSectionSettings(SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS, {(BATTLE_MATTERS_KEYS.QUESTS_SHOWN): count})

    def getBattleMattersQuestProgress(self):
        return self.getSectionSettings(SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS, BATTLE_MATTERS_KEYS.QUEST_PROGRESS, 0)

    def setBattleMattersQuestProgress(self, lastSeenProgress):
        self.setSectionSettings(SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS, {(BATTLE_MATTERS_KEYS.QUEST_PROGRESS): lastSeenProgress})
        return

    def getLimitedUIProgress(self, storageIdx, offset, ruleType):
        if not self.settingsCache.isSynced():
            return False
        storages = LIMITED_UI_STORAGES_BY_TYPE.get(ruleType, [])
        if storageIdx >= len(storages):
            LOG_ERROR(b"Can't read LimitedUI flag. storageIdx is out of range")
            return 0
        storageID = storages[storageIdx]
        flags = self.getSectionSettings(storageID, LIMITED_UI_KEY, 0)
        return flags & 1 << offset

    def setLimitedUIGroupProgress(self, data):
        if not self.settingsCache.isSynced():
            return False
        settings = {}
        for storageInfo, offsets in viewitems(data):
            storageIdx, ruleType = storageInfo
            storages = LIMITED_UI_STORAGES_BY_TYPE.get(ruleType, [])
            if storageIdx >= len(storages):
                LOG_ERROR(b"Can't store LimitedUI flags. storageIdx is out of range")
                continue
            storageID = storages[storageIdx]
            flags = self.getSectionSettings(storageID, LIMITED_UI_KEY, 0)
            for offset in offsets:
                flags |= 1 << offset

            settings[storageID] = flags

        self.setSettings(settings)
        return True

    def isLimitedUICompleted(self, defaults=False):
        if not self.settingsCache.isSynced():
            return defaults
        return self.getUIStorage().get(UI_STORAGE_KEYS.LIMITED_UI_ALL_NOVICE_RULES_COMPLETED, defaults)

    def setLimitedUICompleted(self):
        if not self.settingsCache.isSynced():
            return None
        else:
            fields = {(UI_STORAGE_KEYS.LIMITED_UI_ALL_NOVICE_RULES_COMPLETED): True}
            return self.setSections([SETTINGS_SECTIONS.UI_STORAGE], fields)

    def getPM3InstalledVehDetails(self):
        return self.getSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_3, PersonalMission3.PART_NO, 0)

    def getPM4InstalledVehDetails(self):
        return self.getSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_4, PersonalMission4.PART_NO, 0)

    def getLastFullCompletedPM3OperationID(self):
        return self.getSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_3, PersonalMission3.LAST_FULL_COMPLETED_OP, 0)

    def setPM3VehDetailInstalled(self, vehDetailNumber=0):
        if not self.settingsCache.isSynced():
            return
        self.setSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_3, {(PersonalMission3.PART_NO): vehDetailNumber})
        return

    def setPM4OperationFirstEntrance(self):
        self.setSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_4, {(PersonalMission4.OPERATION_SHOWN): True})
        return

    def setPM4VehDetailInstalled(self, vehDetailNumber=0):
        if not self.settingsCache.isSynced():
            return
        self.setSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_4, {(PersonalMission4.PART_NO): vehDetailNumber})
        return

    def setViewedReferralProgramSeason(self, season):
        self.setSectionSettings(SETTINGS_SECTIONS.REFERRAL_PROGRAM, {(ReferralProgram.VIEWED_REFERRAL_PROGRAM_SEASON): season})
        return

    def getViewedReferralProgramSeason(self):
        return self.getSectionSettings(SETTINGS_SECTIONS.REFERRAL_PROGRAM, ReferralProgram.VIEWED_REFERRAL_PROGRAM_SEASON, 0)

    def setQuestProgressSettings(self, settings):
        self.setSectionSettings(SETTINGS_SECTIONS.QUESTS_PROGRESS, settings)
        return

    def getAdvancedAchievementsEarningTimestamp(self):
        return self.getSectionSettings(SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE, ADVANCED_ACHIEVEMENTS_STORAGE_KEYS.EARNING_TIMESTAMP, 0)

    def setAdvancedAchievementsEarningTimestamp(self, timestamp):
        self.setSectionSettings(SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE, {(ADVANCED_ACHIEVEMENTS_STORAGE_KEYS.EARNING_TIMESTAMP): timestamp})
        return

    def updateIsHintTutorial(self, hint):
        if not self.getOnceOnlyHintsSetting(hint, False):
            return False
        else:
            storageKey = HINT_STORAGE_KEY_MAPPING.get(hint)
            if storageKey is None:
                LOG_ERROR(b'Trying to update hint tutorial state for an unsupported hint')
                return False
            for section in SETTINGS_SECTIONS.UI_STORAGE_GROUP:
                sectionSettings = self.getSection(section, {})
                if storageKey in sectionSettings:
                    if not sectionSettings[storageKey]:
                        self.setSectionSettings(section, {storageKey: True})
                        return True
                    return False

            LOG_ERROR(b'[UPDATE] Hint tutorial storage key not found in storage')
            return False

    def setHintTutorialState(self, hint, hintSeen, tutorialSeen):
        storageKey = HINT_STORAGE_KEY_MAPPING.get(hint)
        if storageKey is None:
            LOG_ERROR(b'Trying to set hint tutorial state for an unsupported hint')
            return
        else:
            if self.getOnceOnlyHintsSetting(hint, not hintSeen) != hintSeen:
                self.setOnceOnlyHintsSettings({hint: hintSeen})
            for section in SETTINGS_SECTIONS.UI_STORAGE_GROUP:
                sectionSettings = self.getSection(section, {})
                if storageKey in sectionSettings:
                    if sectionSettings[storageKey] != tutorialSeen:
                        self.setSectionSettings(section, {storageKey: tutorialSeen})
                    return

            LOG_ERROR(b'[SET] Hint tutorial storage key not found in storage')
            return

    def _buildAimSettings(self, settings):
        settingToServer = {}
        for section, options in viewitems(settings):
            mapping = {}
            for key, value in viewitems(options):
                number = self.AIM_MAPPING[key]
                mapping.setdefault(number, {})[key] = value

            for number, value in viewitems(mapping):
                settingsKey = (b'AIM_{number}').format(number=number)
                storageKey = (b'AIM_{section}_{number}').format(section=section.upper(), number=number)
                storingValue = storedValue = self.settingsCache.getSetting(storageKey)
                masks = self.SECTIONS[settingsKey].masks
                offsets = self.SECTIONS[settingsKey].offsets
                storingValue = self._mapValues(value, storingValue, masks, offsets)
                if storedValue == storingValue:
                    continue
                settingToServer[storageKey] = storingValue

        return settingToServer

    def setAimSettings(self, settings):
        storingValue = self._buildAimSettings(settings)
        if not storingValue:
            return
        self.settingsCache.setSettings(storingValue)
        LOG_DEBUG(b'Applying AIM server settings: ', settings)
        self._core.onSettingsChanged(settings)
        return

    def getMarkersSetting(self, section, key, default=None):
        storageKey = (b'MARKERS_{section}').format(section=section.upper())
        storedValue = self.settingsCache.getSectionSettings(storageKey, None)
        masks = self.SECTIONS[SETTINGS_SECTIONS.MARKERS].masks
        offsets = self.SECTIONS[SETTINGS_SECTIONS.MARKERS].offsets
        if storedValue is not None:
            return self._extractValue(key, storedValue, default, masks, offsets)
        else:
            return default

    def _buildMarkersSettings(self, settings):
        settingToServer = {}
        for section, options in viewitems(settings):
            storageKey = (b'MARKERS_{section}').format(section=section.upper())
            storingValue = storedValue = self.settingsCache.getSetting(storageKey)
            masks = self.SECTIONS[SETTINGS_SECTIONS.MARKERS].masks
            offsets = self.SECTIONS[SETTINGS_SECTIONS.MARKERS].offsets
            storingValue = self._mapValues(options, storingValue, masks, offsets)
            if storedValue == storingValue:
                continue
            settingToServer[storageKey] = storingValue

        return settingToServer

    def setMarkersSettings(self, settings):
        storingValue = self._buildMarkersSettings(settings)
        if not storingValue:
            return
        self.settingsCache.setSettings(storingValue)
        LOG_DEBUG(b'Applying MARKER server settings: ', settings)
        self._core.onSettingsChanged(settings)
        return

    def setSessionStatsSettings(self, settings):
        self.setSectionSettings(SETTINGS_SECTIONS.SESSION_STATS, settings)
        return

    def getSessionStatsSettings(self):
        return self.getSection(SETTINGS_SECTIONS.SESSION_STATS)

    def getPersonalMission3Data(self, defaults=None):
        return self.getSection(SETTINGS_SECTIONS.PERSONAL_MISSION_3, defaults=defaults)

    def setPersonalMission3Data(self, data):
        self.setSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_3, data)
        return

    def getPersonalMission4Data(self, defaults=None):
        return self.getSection(SETTINGS_SECTIONS.PERSONAL_MISSION_4, defaults=defaults)

    def setPersonalMission4Data(self, data):
        self.setSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_4, data)
        return

    def getVersion(self):
        return self.settingsCache.getVersion()

    def setSettings(self, settings):
        self.settingsCache.setSettings(settings)
        LOG_DEBUG(b'Applying server settings: ', settings)
        self._core.onSettingsChanged(settings)
        return

    def getSetting(self, key, default=None):
        return self.settingsCache.getSetting(key, default)

    def getSection(self, section, defaults=None):
        result = {}
        defaults = defaults or {}
        masks = self.SECTIONS[section].masks
        offsets = self.SECTIONS[section].offsets
        for m in masks:
            default = defaults.get(m, None)
            result[m] = self.getSectionSettings(section, m, default)

        for o in offsets:
            default = defaults.get(o, None)
            result[o] = self.getSectionSettings(section, o, default)

        return result

    def getSections(self, sections, defaults=None):
        result = {}
        for section in sections:
            result.update(self.getSection(section, defaults))

        return result

    def setSections(self, sections, settings):
        settingToServer = {}
        for section in sections:
            keys = self.SECTIONS[section].masks.keys() + self.SECTIONS[section].offsets.keys()
            currentSettings = {key: value for key, value in settings.items() if key in keys}
            stored = self.settingsCache.getSectionSettings(section, None)
            storing = self._buildSectionSettings(section, currentSettings)
            if stored != storing:
                settingToServer[section] = storing

        if settingToServer:
            self.setSettings(settingToServer)
        return

    def getSectionSettings(self, section, key, default=None):
        storedValue = self.settingsCache.getSectionSettings(section, None)
        masks = self.SECTIONS[section].masks
        offsets = self.SECTIONS[section].offsets
        if storedValue is not None:
            return self._extractValue(key, storedValue, default, masks, offsets)
        else:
            return default

    def setSectionSettings(self, section, settings):
        storedSettings = self.getSection(section)
        storedValue = self.settingsCache.getSectionSettings(section, None)
        storingValue = self._buildSectionSettings(section, settings)
        if storedValue == storingValue:
            return
        else:
            self.settingsCache.setSectionSettings(section, storingValue)
            settingsDiff = {}
            for k, v in viewitems(settings):
                sV = storedSettings.get(k)
                if sV != v:
                    settingsDiff[k] = v

            LOG_DEBUG(b'Applying %s server settings: ' % section, settingsDiff)
            self._core.onSettingsChanged(settingsDiff)
            return

    def _buildSectionSettings(self, section, settings):
        storedValue = self.settingsCache.getSectionSettings(section, None)
        storingValue = storedValue if storedValue is not None else 0
        sectionMasks = self.SECTIONS[section]
        masks = sectionMasks.masks
        offsets = sectionMasks.offsets
        return self._mapValues(settings, storingValue, masks, offsets)

    def _extractValue(self, key, storedValue, default, masks, offsets):
        if key in masks:
            return storedValue >> masks[key] & 1
        if key in offsets:
            return (storedValue & offsets[key].mask) >> offsets[key].offset
        LOG_ERROR(b'Trying to extract unsupported option: ', key)
        return default

    def _mapValues(self, settings, storingValue, masks, offsets):
        for key, value in viewitems(settings):
            if storingValue & 4294967296L:
                storingValue &= 2147483647
                storingValue |= 2147483648L
            if key in masks:
                storingValue &= ~(1 << masks[key])
                itemValue = int(value) << masks[key]
            elif key in offsets:
                storingValue &= ~longToInt32(offsets[key].mask)
                itemValue = int(value) << offsets[key].offset
            else:
                LOG_ERROR(b'Trying to apply unsupported option: ', key, value)
                continue
            storingValue |= itemValue

        return storingValue

    def _hasKeyInSection(self, section, key):
        return key in self.SECTIONS[section].masks or key in self.SECTIONS[section].offsets

    @adisp_async
    @adisp_process
    def _updateToVersion(self, callback=None):
        currentVersion = self.settingsCache.getVersion()
        data = {b'gameData': {}, b'gameExtData': {}, GAME_EXTENDED_2: {}, b'gameplayData': {}, b'controlsData': {}, b'aimData': {}, b'markersData': {}, b'graphicsData': {}, b'marksOnGun': {}, b'fallout': {}, b'carousel_filter': {}, b'feedbackDamageIndicator': {}, b'feedbackDamageLog': {}, b'feedbackBattleEvents': {}, b'onceOnlyHints': {}, b'onceOnlyHints2': {}, b'uiStorage': {}, (SETTINGS_SECTIONS.UI_STORAGE_2): {}, b'epicCarouselFilter2': {}, b'rankedCarouselFilter1': {}, b'rankedCarouselFilter2': {}, b'comp7CarouselFilter1': {}, b'comp7CarouselFilter2': {}, b'sessionStats': {}, b'battleComm': {}, b'dogTags': {}, b'battleHud': {}, b'spgAim': {}, GUI_START_BEHAVIOR: {}, b'battlePassStorage': {}, (SETTINGS_SECTIONS.CONTOUR): {}, (SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_1): {}, (SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_2): {}, (SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE): {}, (SETTINGS_SECTIONS.HOLIDAY_OPS): {}, b'clear': {}, b'delete': [], (SETTINGS_SECTIONS.LIMITED_UI_1): {}, (SETTINGS_SECTIONS.LIMITED_UI_2): {}, (SETTINGS_SECTIONS.LIMITED_UI_PERMANENT_1): {}, (SETTINGS_SECTIONS.LIMITED_UI_PERMANENT_2): {}, (SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS): {}, (SETTINGS_SECTIONS.BATTLE_BORDER_MAP): {}, (SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE): {}, (SETTINGS_SECTIONS.CAROUSEL_FILTER_3): {}, (SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_3): {}, (SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_3): {}, (SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_3): {}, (SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_3): {}, (SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_3): {}, (SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_3): {}, (SETTINGS_SECTIONS.PERSONAL_MISSION_3): {}, (SETTINGS_SECTIONS.SITUATIONAL_PERKS): {}, (SETTINGS_SECTIONS.PERSONAL_MISSION_4): {}}
        yield migrateToVersion(currentVersion, self._core, data)
        self._setSettingsSections(data)
        callback(self)
        return

    def _setSettingsSections(self, data):
        settings = {}
        clear = data.get(b'clear', {})
        gameData = data.get(b'gameData', {})
        clearGame = clear.get(SETTINGS_SECTIONS.GAME, 0)
        if gameData or clearGame:
            settings[SETTINGS_SECTIONS.GAME] = self._buildSectionSettings(SETTINGS_SECTIONS.GAME, gameData) ^ clearGame
        gameExtData = data.get(b'gameExtData', {})
        clearGameExt = clear.get(SETTINGS_SECTIONS.GAME_EXTENDED, 0)
        if gameExtData or clearGameExt:
            settings[SETTINGS_SECTIONS.GAME_EXTENDED] = self._buildSectionSettings(SETTINGS_SECTIONS.GAME_EXTENDED, gameExtData) ^ clearGameExt
        gameExtData = data.get(GAME_EXTENDED_2, {})
        clearGameExt = clear.get(SETTINGS_SECTIONS.GAME_EXTENDED_2, 0)
        if gameExtData or clearGameExt:
            settings[SETTINGS_SECTIONS.GAME_EXTENDED_2] = self._buildSectionSettings(SETTINGS_SECTIONS.GAME_EXTENDED_2, gameExtData) ^ clearGameExt
        gameplayData = data.get(b'gameplayData', {})
        clearGameplay = clear.get(SETTINGS_SECTIONS.GAMEPLAY, 0)
        if gameplayData or clearGameplay:
            settings[SETTINGS_SECTIONS.GAMEPLAY] = self._buildSectionSettings(SETTINGS_SECTIONS.GAMEPLAY, gameplayData) ^ clearGameplay
        controlsData = data.get(b'controlsData', {})
        clearControls = clear.get(SETTINGS_SECTIONS.CONTROLS, 0)
        if controlsData or clearControls:
            settings[SETTINGS_SECTIONS.CONTROLS] = self._buildSectionSettings(SETTINGS_SECTIONS.CONTROLS, controlsData) ^ clearControls
        graphicsData = data.get(b'graphicsData', {})
        clearGraphics = clear.get(SETTINGS_SECTIONS.GRAPHICS, 0)
        if graphicsData or clearGraphics:
            settings[SETTINGS_SECTIONS.GRAPHICS] = self._buildSectionSettings(SETTINGS_SECTIONS.GRAPHICS, graphicsData) ^ clearGraphics
        seniorityAwardsData = data.get(SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE, {})
        clearSeniorityAwards = clear.get(SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE, 0)
        if seniorityAwardsData or clearSeniorityAwards:
            settings[SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE] = self._buildSectionSettings(SETTINGS_SECTIONS.SENIORITY_AWARDS_STORAGE, seniorityAwardsData) ^ clearSeniorityAwards
        aimData = data.get(b'aimData', {})
        if aimData:
            settings.update(self._buildAimSettings(aimData))
        markersData = data.get(b'markersData', {})
        if markersData:
            settings.update(self._buildMarkersSettings(markersData))
        marksOnGun = data.get(b'marksOnGun', {})
        if marksOnGun:
            settings[SETTINGS_SECTIONS.MARKS_ON_GUN] = self._buildSectionSettings(SETTINGS_SECTIONS.MARKS_ON_GUN, marksOnGun)
        fallout = data.get(b'fallout', {})
        if fallout:
            settings[SETTINGS_SECTIONS.FALLOUT] = self._buildSectionSettings(SETTINGS_SECTIONS.FALLOUT, fallout)
        carouselFilter1 = data.get(SETTINGS_SECTIONS.CAROUSEL_FILTER_1, {})
        clearCarouselFilter1 = clear.get(SETTINGS_SECTIONS.CAROUSEL_FILTER_1, 0)
        if carouselFilter1 or clearCarouselFilter1:
            settings[SETTINGS_SECTIONS.CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.CAROUSEL_FILTER_1, carouselFilter1) ^ clearCarouselFilter1
        carouselFilter2 = data.get(b'carousel_filter', {})
        clearCarouselFilter2 = clear.get(b'carousel_filter', 0)
        if carouselFilter2 or clearCarouselFilter2:
            settings[SETTINGS_SECTIONS.CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.CAROUSEL_FILTER_2, carouselFilter2) ^ clearCarouselFilter2
        epicFilterCarousel1 = data.get(SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_1, {})
        clearEpicFilterCarousel1 = clear.get(SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_1, 0)
        if epicFilterCarousel1 or clearEpicFilterCarousel1:
            settings[SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_1, epicFilterCarousel1) ^ clearEpicFilterCarousel1
        epicFilterCarousel2 = data.get(b'epicCarouselFilter2', {})
        clearEpicFilterCarousel2 = clear.get(b'epicCarouselFilter2', 0)
        if epicFilterCarousel2 or clearEpicFilterCarousel2:
            settings[SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.EPICBATTLE_CAROUSEL_FILTER_2, epicFilterCarousel2) ^ clearEpicFilterCarousel2
        rankedFilterCarousel1 = data.get(b'rankedCarouselFilter1', {})
        clearRankedFilterCarousel1 = clear.get(b'rankedCarouselFilter1', 0)
        if rankedFilterCarousel1 or clearRankedFilterCarousel1:
            settings[SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_1, rankedFilterCarousel1) ^ clearRankedFilterCarousel1
        rankedFilterCarousel2 = data.get(b'rankedCarouselFilter2', {})
        clearRankedFilterCarousel2 = clear.get(b'rankedCarouselFilter2', 0)
        if rankedFilterCarousel2 or clearRankedFilterCarousel2:
            settings[SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.RANKED_CAROUSEL_FILTER_2, rankedFilterCarousel2) ^ clearRankedFilterCarousel2
        funRandomFilterCarousel1 = data.get(SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_1, {})
        clearFunRandomFilterCarousel1 = clear.get(SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_1, 0)
        if funRandomFilterCarousel1 or clearFunRandomFilterCarousel1:
            settings[SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_1, funRandomFilterCarousel1) ^ clearFunRandomFilterCarousel1
        funRandomFilterCarousel2 = data.get(SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_2, {})
        clearFunRandomFilterCarousel2 = clear.get(SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_2, 0)
        if funRandomFilterCarousel2 or clearFunRandomFilterCarousel2:
            settings[SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.FUN_RANDOM_CAROUSEL_FILTER_2, funRandomFilterCarousel2) ^ clearFunRandomFilterCarousel2
        comp7FilterCarousel1 = data.get(b'comp7CarouselFilter1', {})
        clearComp7FilterCarousel1 = clear.get(b'comp7CarouselFilter1', 0)
        if comp7FilterCarousel1 or clearComp7FilterCarousel1:
            settings[SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_1, comp7FilterCarousel1) ^ clearComp7FilterCarousel1
        comp7FilterCarousel2 = data.get(b'comp7CarouselFilter2', {})
        clearComp7FilterCarousel2 = clear.get(b'comp7CarouselFilter2', 0)
        if comp7FilterCarousel2 or clearComp7FilterCarousel2:
            settings[SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.COMP7_CAROUSEL_FILTER_2, comp7FilterCarousel2) ^ clearComp7FilterCarousel2
        comp7LightFilterCarousel1 = data.get(b'comp7LightCarouselFilter1', {})
        clearComp7LightFilterCarousel1 = clear.get(b'comp7LightCarouselFilter1', 0)
        if comp7LightFilterCarousel1 or clearComp7LightFilterCarousel1:
            settings[SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_1, comp7LightFilterCarousel1) ^ clearComp7LightFilterCarousel1
        comp7LightFilterCarousel2 = data.get(b'comp7LightCarouselFilter2', {})
        clearComp7LightFilterCarousel2 = clear.get(b'comp7LightCarouselFilter2', 0)
        if comp7LightFilterCarousel2 or clearComp7LightFilterCarousel2:
            settings[SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.COMP7_LIGHT_CAROUSEL_FILTER_2, comp7LightFilterCarousel2) ^ clearComp7LightFilterCarousel2
        feedbackDamageIndicator = data.get(b'feedbackDamageIndicator', {})
        if feedbackDamageIndicator:
            settings[SETTINGS_SECTIONS.DAMAGE_INDICATOR] = self._buildSectionSettings(SETTINGS_SECTIONS.DAMAGE_INDICATOR, feedbackDamageIndicator)
        feedbackDamageLog = data.get(b'feedbackDamageLog', {})
        if feedbackDamageLog:
            settings[SETTINGS_SECTIONS.DAMAGE_LOG] = self._buildSectionSettings(SETTINGS_SECTIONS.DAMAGE_LOG, feedbackDamageLog)
        feedbackBattleEvents = data.get(b'feedbackBattleEvents', {})
        if feedbackBattleEvents:
            settings[SETTINGS_SECTIONS.BATTLE_EVENTS] = self._buildSectionSettings(SETTINGS_SECTIONS.BATTLE_EVENTS, feedbackBattleEvents)
        feedbackSituationalPerks = data.get(SETTINGS_SECTIONS.SITUATIONAL_PERKS, {})
        if feedbackSituationalPerks:
            settings[SETTINGS_SECTIONS.SITUATIONAL_PERKS] = self._buildSectionSettings(SETTINGS_SECTIONS.SITUATIONAL_PERKS, feedbackSituationalPerks)
        onceOnlyHints = data.get(b'onceOnlyHints', {})
        clearOnceOnlyHints = clear.get(b'onceOnlyHints', 0)
        if onceOnlyHints or clearOnceOnlyHints:
            settings[SETTINGS_SECTIONS.ONCE_ONLY_HINTS] = self._buildSectionSettings(SETTINGS_SECTIONS.ONCE_ONLY_HINTS, onceOnlyHints) ^ clearOnceOnlyHints
        onceOnlyHints2 = data.get(b'onceOnlyHints2', {})
        clearOnceOnlyHints2 = clear.get(b'onceOnlyHints2', 0)
        if onceOnlyHints2 or clearOnceOnlyHints2:
            settings[SETTINGS_SECTIONS.ONCE_ONLY_HINTS_2] = self._buildSectionSettings(SETTINGS_SECTIONS.ONCE_ONLY_HINTS_2, onceOnlyHints2) ^ clearOnceOnlyHints2
        onceOnlyHints3 = data.get(b'onceOnlyHints3', {})
        clearOnceOnlyHints3 = clear.get(b'onceOnlyHints3', 0)
        if onceOnlyHints3 or clearOnceOnlyHints3:
            settings[SETTINGS_SECTIONS.ONCE_ONLY_HINTS_3] = self._buildSectionSettings(SETTINGS_SECTIONS.ONCE_ONLY_HINTS_3, onceOnlyHints3) ^ clearOnceOnlyHints3
        uiStorage = data.get(b'uiStorage', {})
        clearUIStorage = clear.get(b'uiStorage', 0)
        if uiStorage or clearUIStorage:
            settings[SETTINGS_SECTIONS.UI_STORAGE] = self._buildSectionSettings(SETTINGS_SECTIONS.UI_STORAGE, uiStorage) ^ clearUIStorage
        uiStorage2 = data.get(SETTINGS_SECTIONS.UI_STORAGE_2, {})
        clearUIStorage2 = clear.get(SETTINGS_SECTIONS.UI_STORAGE_2, 0)
        if uiStorage2 or clearUIStorage2:
            settings[SETTINGS_SECTIONS.UI_STORAGE_2] = self._buildSectionSettings(SETTINGS_SECTIONS.UI_STORAGE_2, uiStorage2) ^ clearUIStorage2
        sessionStats = data.get(b'sessionStats', {})
        clearSessionStats = clear.get(b'sessionStats', 0)
        if sessionStats or clearSessionStats:
            settings[SETTINGS_SECTIONS.SESSION_STATS] = self._buildSectionSettings(SETTINGS_SECTIONS.SESSION_STATS, sessionStats) ^ clearSessionStats
        battleComm = data.get(b'battleComm', {})
        clearBattleComm = clear.get(b'battleComm', 0)
        if battleComm or clearBattleComm:
            settings[SETTINGS_SECTIONS.BATTLE_COMM] = self._buildSectionSettings(SETTINGS_SECTIONS.BATTLE_COMM, battleComm) ^ clearBattleComm
        dogTags = data.get(b'dogTags', {})
        clearDogTags = clear.get(b'dogTags', 0)
        if dogTags or clearDogTags:
            settings[SETTINGS_SECTIONS.DOG_TAGS] = self._buildSectionSettings(SETTINGS_SECTIONS.DOG_TAGS, dogTags) ^ clearDogTags
        battleHud = data.get(b'battleHud', {})
        clearBattleHud = clear.get(b'battleHud', 0)
        if battleHud or clearBattleHud:
            settings[SETTINGS_SECTIONS.BATTLE_HUD] = self._buildSectionSettings(SETTINGS_SECTIONS.BATTLE_HUD, battleHud) ^ clearBattleHud
        guiStartBehavior = data.get(GUI_START_BEHAVIOR, {})
        clearGuiStartBehavior = clear.get(GUI_START_BEHAVIOR, 0)
        if guiStartBehavior or clearGuiStartBehavior:
            settings[SETTINGS_SECTIONS.GUI_START_BEHAVIOR] = self._buildSectionSettings(SETTINGS_SECTIONS.GUI_START_BEHAVIOR, guiStartBehavior) ^ clearGuiStartBehavior
        bpStorage = data.get(b'battlePassStorage', {})
        clearBPStorage = clear.get(b'battlePassStorage', 0)
        if bpStorage or clearBPStorage:
            settings[SETTINGS_SECTIONS.BATTLE_PASS_STORAGE] = self._buildSectionSettings(SETTINGS_SECTIONS.BATTLE_PASS_STORAGE, bpStorage) ^ clearBPStorage
        spgAimData = data.get(b'spgAim', {})
        clearSpgAimData = clear.get(SETTINGS_SECTIONS.SPG_AIM, 0)
        if spgAimData or clearSpgAimData:
            settings[SETTINGS_SECTIONS.SPG_AIM] = self._buildSectionSettings(SETTINGS_SECTIONS.SPG_AIM, spgAimData) ^ clearSpgAimData
        contourData = data.get(SETTINGS_SECTIONS.CONTOUR, {})
        clearContourData = clear.get(SETTINGS_SECTIONS.CONTOUR, 0)
        if contourData or clearContourData:
            settings[SETTINGS_SECTIONS.CONTOUR] = self._buildSectionSettings(SETTINGS_SECTIONS.CONTOUR, contourData) ^ clearContourData
        royaleFilterCarousel1 = data.get(SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_1, {})
        clearRoyaleFilterCarousel1 = clear.get(SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_1, 0)
        if royaleFilterCarousel1 or clearRoyaleFilterCarousel1:
            settings[SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_1, royaleFilterCarousel1) ^ clearRoyaleFilterCarousel1
        royaleFilterCarousel2 = data.get(SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_2, {})
        clearRoyaleFilterCarousel2 = clear.get(SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_2, 0)
        if royaleFilterCarousel2 or clearRoyaleFilterCarousel2:
            settings[SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.ROYALE_CAROUSEL_FILTER_2, royaleFilterCarousel2) ^ clearRoyaleFilterCarousel2
        holidayOpsSettings = data.get(SETTINGS_SECTIONS.HOLIDAY_OPS, {})
        clearHolidayOpsSettings = clear.get(SETTINGS_SECTIONS.HOLIDAY_OPS, 0)
        if holidayOpsSettings or clearHolidayOpsSettings:
            settings[SETTINGS_SECTIONS.HOLIDAY_OPS] = self._buildSectionSettings(SETTINGS_SECTIONS.HOLIDAY_OPS, holidayOpsSettings) ^ clearHolidayOpsSettings
        battleMatters = data.get(SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS, {})
        clearBattleMatters = clear.get(SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS, 0)
        if battleMatters or clearBattleMatters:
            settings[SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS] = self._buildSectionSettings(SETTINGS_SECTIONS.BATTLE_MATTERS_QUESTS, battleMatters) ^ clearBattleMatters
        battleBorderMap = data.get(SETTINGS_SECTIONS.BATTLE_BORDER_MAP, {})
        clearBattleBorderMap = clear.get(SETTINGS_SECTIONS.BATTLE_BORDER_MAP, 0)
        if battleBorderMap or clearBattleBorderMap:
            settings[SETTINGS_SECTIONS.BATTLE_BORDER_MAP] = self._buildSectionSettings(SETTINGS_SECTIONS.BATTLE_BORDER_MAP, battleBorderMap) ^ clearBattleBorderMap
        for luiStorage in LIMITED_UI_STORAGES_ALL:
            limitedUI = data.get(luiStorage, {})
            clearLimitedUI = clear.get(luiStorage, 0)
            if limitedUI or clearLimitedUI:
                settings[luiStorage] = self._buildSectionSettings(luiStorage, limitedUI) ^ clearLimitedUI

        achievementStorage = data.get(SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE, {})
        clearAchievementStorag = clear.get(SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE, 0)
        if achievementStorage or clearAchievementStorag:
            settings[SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE] = self._buildSectionSettings(SETTINGS_SECTIONS.ADVANCED_ACHIEVEMENTS_STORAGE, achievementStorage) ^ clearAchievementStorag
        for carouselFilter3Key in SETTINGS_SECTIONS.CAROUSEL_FILTER_3_GROUP:
            carouselFilter3 = data.get(carouselFilter3Key, {})
            clearCarouselFilter3 = clear.get(carouselFilter3Key, 0)
            if carouselFilter3 or clearCarouselFilter3:
                settings[carouselFilter3Key] = self._buildSectionSettings(carouselFilter3Key, carouselFilter3) ^ clearCarouselFilter3

        personalMission3 = data.get(SETTINGS_SECTIONS.PERSONAL_MISSION_3, {})
        clearPersonalMission3 = clear.get(SETTINGS_SECTIONS.PERSONAL_MISSION_3, 0)
        if personalMission3 or clearPersonalMission3:
            settings[SETTINGS_SECTIONS.PERSONAL_MISSION_3] = self._buildSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_3, personalMission3) ^ clearPersonalMission3
        mapboxFilterCarousel1 = data.get(SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_1, {})
        clearMapboxFilterCarousel1 = clear.get(SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_1, 0)
        if mapboxFilterCarousel1 or clearMapboxFilterCarousel1:
            settings[SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_1] = self._buildSectionSettings(SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_1, mapboxFilterCarousel1) ^ clearMapboxFilterCarousel1
        mapboxFilterCarousel2 = data.get(SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_2, {})
        clearMapboxFilterCarousel2 = clear.get(SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_2, 0)
        if mapboxFilterCarousel2 or clearMapboxFilterCarousel2:
            settings[SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_2] = self._buildSectionSettings(SETTINGS_SECTIONS.MAPBOX_CAROUSEL_FILTER_2, mapboxFilterCarousel2) ^ clearMapboxFilterCarousel2
        personalMission4 = data.get(SETTINGS_SECTIONS.PERSONAL_MISSION_4, {})
        clearPersonalMission4 = clear.get(SETTINGS_SECTIONS.PERSONAL_MISSION_4, 0)
        if personalMission4 or clearPersonalMission4:
            settings[SETTINGS_SECTIONS.PERSONAL_MISSION_4] = self._buildSectionSettings(SETTINGS_SECTIONS.PERSONAL_MISSION_4, personalMission4) ^ clearPersonalMission4
        version = data.get(VERSION)
        if version is not None:
            settings[VERSION] = version
        if settings:
            self.setSettings(settings)
        delete = data.get(b'delete', ())
        if delete:
            self.settingsCache.delSettings(delete)
        return

    def __checkUIHighlights(self, key, maxVal, increase):
        storage = self.getUIStorage()
        if key not in storage:
            storage = self.getUIStorage2()
        res = storage.get(key) < maxVal
        if res and increase:
            self.updateUIStorageCounter(key)
        return res
