from debug_utils import LOG_WARNING

class INGAME_GUI(object):
    DEVICES_ENGINE = b'#ingame_gui:devices/engine'
    DEVICES_AMMO_BAY = b'#ingame_gui:devices/ammo_bay'
    DEVICES_FUEL_TANK = b'#ingame_gui:devices/fuel_tank'
    DEVICES_RADIO = b'#ingame_gui:devices/radio'
    DEVICES_TRACK = b'#ingame_gui:devices/track'
    DEVICES_TRACK_LEFT = b'#ingame_gui:devices/track/left'
    DEVICES_TRACK_RIGHT = b'#ingame_gui:devices/track/right'
    DEVICES_TRACK_MAIN = b'#ingame_gui:devices/track/main'
    DEVICES_TRACK_OUTER = b'#ingame_gui:devices/track/outer'
    DEVICES_LEFT_TRACK = b'#ingame_gui:devices/left_track'
    DEVICES_RIGHT_TRACK = b'#ingame_gui:devices/right_track'
    DEVICES_GUN = b'#ingame_gui:devices/gun'
    DEVICES_TURRET_ROTATOR = b'#ingame_gui:devices/turret_rotator'
    DEVICES_SURVEING_DEVICE = b'#ingame_gui:devices/surveing_device'
    DEVICES_CHASSIS = b'#ingame_gui:devices/chassis'
    DEVICES_WHEEL = b'#ingame_gui:devices/wheel'
    TANKMEN_COMMANDER = b'#ingame_gui:tankmen/commander'
    TANKMEN_DRIVER = b'#ingame_gui:tankmen/driver'
    TANKMEN_RADIOMAN = b'#ingame_gui:tankmen/radioman'
    TANKMEN_GUNNER = b'#ingame_gui:tankmen/gunner'
    TANKMEN_LOADER = b'#ingame_gui:tankmen/loader'
    PLAYER_ERRORS_CANT_MOVE_CREW_INACTIVE = b'#ingame_gui:player_errors/cant_move/crew_inactive'
    PLAYER_ERRORS_CANT_MOVE_ENGINE_DAMAGED = b'#ingame_gui:player_errors/cant_move/engine_damaged'
    PLAYER_ERRORS_CANT_MOVE_CHASSIS_DAMAGED = b'#ingame_gui:player_errors/cant_move/chassis_damaged'
    PLAYER_ERRORS_CANT_MOVE_VEHICLE_DESTROYED = b'#ingame_gui:player_errors/cant_move/vehicle_destroyed'
    PLAYER_ERRORS_CANT_SHOOT_VEHICLE_DESTROYED = b'#ingame_gui:player_errors/cant_shoot/vehicle_destroyed'
    PLAYER_ERRORS_CANT_SHOOT_CREW_INACTIVE = b'#ingame_gui:player_errors/cant_shoot/crew_inactive'
    PLAYER_ERRORS_CANT_SHOOT_NO_AMMO = b'#ingame_gui:player_errors/cant_shoot/no_ammo'
    PLAYER_ERRORS_CANT_SHOOT_GUN_DAMAGED = b'#ingame_gui:player_errors/cant_shoot/gun_damaged'
    PLAYER_ERRORS_CANT_SHOOT_GUN_RELOAD = b'#ingame_gui:player_errors/cant_shoot/gun_reload'
    PLAYER_ERRORS_CANT_SHOOT_GUN_LOCKED = b'#ingame_gui:player_errors/cant_shoot/gun_locked'
    PLAYER_ERRORS_CANT_SHOOT_GUN_OVERHEATED = b'#ingame_gui:player_errors/cant_shoot/gun_overheated'
    PLAYER_ERRORS_CANT_SHOOT_LOW_CHARGE_SHOT_BLOCKING = b'#ingame_gui:player_errors/cant_shoot/low_charge_shot_blocking'
    PLAYER_ERRORS_CANT_SHOOT_SELF_HP_RECOVERY_BLOCKING = b'#ingame_gui:player_errors/cant_shoot/self_hp_recovery_blocking'
    PLAYER_ERRORS_CANT_SWITCH_ENGINE_DESTROYED = b'#ingame_gui:player_errors/cant_switch/engine_destroyed'
    PLAYER_ERRORS_CANT_SWITCH_GUN_DESTROYED = b'#ingame_gui:player_errors/cant_switch/gun_destroyed'
    PLAYER_ERRORS_CANT_SWITCH_ONE_SHELL_LEFT = b'#ingame_gui:player_errors/cant_switch/one_shell_left'
    PLAYER_ERRORS_MECHANICS_SUPPORTWEAPON_CANT_SHOOT = b'#ingame_gui:player_errors/mechanics/supportWeapon/cant_shoot'
    PLAYER_ERRORS_MECHANICS_AUXILIARYROCKETLAUNCHER_CANT_SHOOT = b'#ingame_gui:player_errors/mechanics/auxiliaryRocketLauncher/cant_shoot'
    PLAYER_ERRORS_MECHANICS_AUTORELOADERSURGE_NOCHARGES = b'#ingame_gui:player_errors/mechanics/autoreloaderSurge/noCharges'
    PLAYER_ERRORS_MECHANICS_AUTORELOADERSURGE_CLIPFULL = b'#ingame_gui:player_errors/mechanics/autoreloaderSurge/clipFull'
    PLAYER_ERRORS_MECHANICS_AUTORELOADERSURGE_NOAMMO = b'#ingame_gui:player_errors/mechanics/autoreloaderSurge/noAmmo'
    PLAYER_ERRORS_MECHANICS_AUTORELOADERSURGE_RELOADINGSMALL = b'#ingame_gui:player_errors/mechanics/autoreloaderSurge/reloadingSmall'
    PLAYER_ERRORS_EQUIPMENT_ALREADYACTIVATED = b'#ingame_gui:player_errors/equipment/alreadyActivated'
    PLAYER_ERRORS_EQUIPMENT_ISINCOOLDOWN = b'#ingame_gui:player_errors/equipment/isInCooldown'
    PLAYER_ERRORS_EQUIPMENT_MEDKIT_TANKMANISSAFE = b'#ingame_gui:player_errors/equipment/medkit/tankmanIsSafe'
    PLAYER_ERRORS_EQUIPMENT_MEDKIT_ALLTANKMENARESAFE = b'#ingame_gui:player_errors/equipment/medkit/allTankmenAreSafe'
    PLAYER_ERRORS_EQUIPMENT_REPAIRKIT_DEVICEISNOTDAMAGED = b'#ingame_gui:player_errors/equipment/repairkit/deviceIsNotDamaged'
    PLAYER_ERRORS_EQUIPMENT_REPAIRKIT_ALLDEVICESARENOTDAMAGED = b'#ingame_gui:player_errors/equipment/repairkit/allDevicesAreNotDamaged'
    PLAYER_ERRORS_EQUIPMENT_REPAIREVERYTHING_CREWANDDEVICESAREOK = b'#ingame_gui:player_errors/equipment/repairEverything/crewAndDevicesAreOk'
    PLAYER_ERRORS_EQUIPMENT_EXTINGUISHER_DOESNOTACTIVATED = b'#ingame_gui:player_errors/equipment/extinguisher/doesNotActivated'
    PLAYER_ERRORS_EQUIPMENT_ORDER_NOTREADY = b'#ingame_gui:player_errors/equipment/order/notReady'
    PLAYER_ERRORS_EQUIPMENT_POI_UNAVAILABLE = b'#ingame_gui:player_errors/equipment/poi/unavailable'
    PLAYER_MESSAGES_DEVICE_CRITICAL_AT_SHOT = b'#ingame_gui:player_messages/DEVICE_CRITICAL_AT_SHOT'
    PLAYER_MESSAGES_DEVICE_DESTROYED_AT_SHOT = b'#ingame_gui:player_messages/DEVICE_DESTROYED_AT_SHOT'
    PLAYER_MESSAGES_DEVICE_STARTED_FIRE_AT_SHOT = b'#ingame_gui:player_messages/DEVICE_STARTED_FIRE_AT_SHOT'
    PLAYER_MESSAGES_TANKMAN_HIT_AT_SHOT = b'#ingame_gui:player_messages/TANKMAN_HIT_AT_SHOT'
    PLAYER_MESSAGES_DEVICE_CRITICAL_AT_FIRE = b'#ingame_gui:player_messages/DEVICE_CRITICAL_AT_FIRE'
    PLAYER_MESSAGES_ENGINE_CRITICAL_AT_UNLIMITED_RPM = b'#ingame_gui:player_messages/ENGINE_CRITICAL_AT_UNLIMITED_RPM'
    PLAYER_MESSAGES_ENGINE_DESTROYED_AT_UNLIMITED_RPM = b'#ingame_gui:player_messages/ENGINE_DESTROYED_AT_UNLIMITED_RPM'
    PLAYER_MESSAGES_ENGINE_CRITICAL_AT_BURNOUT = b'#ingame_gui:player_messages/ENGINE_CRITICAL_AT_BURNOUT'
    PLAYER_MESSAGES_ENGINE_DESTROYED_AT_BURNOUT = b'#ingame_gui:player_messages/ENGINE_DESTROYED_AT_BURNOUT'
    PLAYER_MESSAGES_DEVICE_DESTROYED_AT_FIRE = b'#ingame_gui:player_messages/DEVICE_DESTROYED_AT_FIRE'
    PLAYER_MESSAGES_DEVICE_REPAIRED_TO_CRITICAL = b'#ingame_gui:player_messages/DEVICE_REPAIRED_TO_CRITICAL'
    PLAYER_MESSAGES_FIRE_STOPPED = b'#ingame_gui:player_messages/FIRE_STOPPED'
    PLAYER_MESSAGES_OPT_DEVICE_USED = b'#ingame_gui:player_messages/OPT_DEVICE_USED'
    PLAYER_MESSAGES_TANKMAN_RESTORED = b'#ingame_gui:player_messages/TANKMAN_RESTORED'
    PLAYER_MESSAGES_DEVICE_REPAIRED = b'#ingame_gui:player_messages/DEVICE_REPAIRED'
    PLAYER_MESSAGES_ALLY_HIT = b'#ingame_gui:player_messages/ALLY_HIT'
    PLAYER_MESSAGES_ALLY_BASE_CAPTURED_NOTIFICATION = b'#ingame_gui:player_messages/ally_base_captured_notification'
    PLAYER_MESSAGES_ENEMY_BASE_CAPTURED_NOTIFICATION = b'#ingame_gui:player_messages/enemy_base_captured_notification'
    PLAYER_MESSAGES_BASE_CAPTURED_NOTIFICATION = b'#ingame_gui:player_messages/base_captured_notification'
    PLAYER_MESSAGES_ALLY_BASE_CAPTURED_BY_NOTIFICATION = b'#ingame_gui:player_messages/ally_base_captured_by_notification'
    PLAYER_MESSAGES_ENEMY_BASE_CAPTURED_BY_NOTIFICATION = b'#ingame_gui:player_messages/enemy_base_captured_by_notification'
    PLAYER_MESSAGES_BASE_CAPTURED_BY_NOTIFICATION = b'#ingame_gui:player_messages/base_captured_by_notification'
    PLAYER_MESSAGES_BASE_CAPTURE_BLOCKED = b'#ingame_gui:player_messages/base_capture_blocked'
    PLAYER_MESSAGES_ALLIED_TEAM_NAME = b'#ingame_gui:player_messages/allied_team_name'
    PLAYER_MESSAGES_ENEMY_TEAM_NAME = b'#ingame_gui:player_messages/enemy_team_name'
    PLAYER_MESSAGES_POSTMORTEM_CAPTION = b'#ingame_gui:player_messages/postmortem_caption'
    PLAYER_MESSAGES_POSTMORTEM_CAPTION_SELF = b'#ingame_gui:player_messages/postmortem_caption/self'
    PLAYER_MESSAGES_POSTMORTEM_CAPTION_OTHER = b'#ingame_gui:player_messages/postmortem_caption/other'
    PLAYER_MESSAGES_POSTMORTEM_USERNOHASAMMO = b'#ingame_gui:player_messages/postmortem_userNoHasAmmo'
    PLAYER_MESSAGES_TANK_IN_FIRE = b'#ingame_gui:player_messages/tank_in_fire'
    PLAYER_MESSAGES_POI_EQUIPMENT_USED_BY_ALLY = b'#ingame_gui:player_messages/poi_equipment_used_by_ally'
    PLAYER_MESSAGES_POI_EQUIPMENT_USED_BY_ENEMY = b'#ingame_gui:player_messages/poi_equipment_used_by_enemy'
    VEHICLE_MESSAGES_POI_EQUIPMENT_USED = b'#ingame_gui:vehicle_messages/poi_equipment_used'
    PLAYER_MESSAGES_REPLAYFREECAMERAACTIVATED = b'#ingame_gui:player_messages/replayFreeCameraActivated'
    PLAYER_MESSAGES_REPLAYSAVEDCAMERAACTIVATED = b'#ingame_gui:player_messages/replaySavedCameraActivated'
    PLAYER_MESSAGES_REPLAYSPEEDCHANGE = b'#ingame_gui:player_messages/replaySpeedChange'
    PLAYER_MESSAGES_REPLAYPAUSED = b'#ingame_gui:player_messages/replayPaused'
    PLAYER_MESSAGES_REPLAYCONTROLSHELP1 = b'#ingame_gui:player_messages/replayControlsHelp1'
    PLAYER_MESSAGES_REPLAYCONTROLSHELP2 = b'#ingame_gui:player_messages/replayControlsHelp2'
    PLAYER_MESSAGES_REPLAYCONTROLSHELP3 = b'#ingame_gui:player_messages/replayControlsHelp3'
    CHAT_SHORTCUTS_ATTENTION_TO_POSITION_GRIDINFO = b'#ingame_gui:chat_shortcuts/attention_to_position_gridInfo'
    CHAT_SHORTCUTS_ATTENTION_TO_POSITION = b'#ingame_gui:chat_shortcuts/attention_to_position'
    CHAT_SHORTCUTS_GOING_THERE_GRIDINFO = b'#ingame_gui:chat_shortcuts/going_there_gridInfo'
    CHAT_SHORTCUTS_GOING_THERE = b'#ingame_gui:chat_shortcuts/going_there'
    CHAT_SHORTCUTS_HELP_ME = b'#ingame_gui:chat_shortcuts/help_me'
    CHAT_SHORTCUTS_RELOADING_GUN = b'#ingame_gui:chat_shortcuts/reloading_gun'
    CHAT_SHORTCUTS_RELOADING_CASSETTE = b'#ingame_gui:chat_shortcuts/reloading_cassette'
    CHAT_SHORTCUTS_RELOADING_READY = b'#ingame_gui:chat_shortcuts/reloading_ready'
    CHAT_SHORTCUTS_RELOADING_READY_CASSETTE = b'#ingame_gui:chat_shortcuts/reloading_ready_cassette'
    CHAT_SHORTCUTS_RELOADING_UNAVAILABLE = b'#ingame_gui:chat_shortcuts/reloading_unavailable'
    CHAT_SHORTCUTS_OVERHEATED_GUN = b'#ingame_gui:chat_shortcuts/overheated_gun'
    CHAT_SHORTCUTS_SPG_AIM_AREA_GRIDINFO = b'#ingame_gui:chat_shortcuts/spg_aim_area_gridInfo'
    CHAT_SHORTCUTS_SPG_AIM_AREA = b'#ingame_gui:chat_shortcuts/spg_aim_area'
    CHAT_SHORTCUTS_SPG_AIM_AREA_RELOADING_GRIDINFO = b'#ingame_gui:chat_shortcuts/spg_aim_area_reloading_gridInfo'
    CHAT_SHORTCUTS_SPG_AIM_AREA_RELOADING = b'#ingame_gui:chat_shortcuts/spg_aim_area_reloading'
    CHAT_SHORTCUTS_SPG_AIM_AREA_EMPTY_GRIDINFO = b'#ingame_gui:chat_shortcuts/spg_aim_area_empty_gridInfo'
    CHAT_SHORTCUTS_ATTACK_ENEMY = b'#ingame_gui:chat_shortcuts/attack_enemy'
    CHAT_SHORTCUTS_ATTACKING_ENEMY = b'#ingame_gui:chat_shortcuts/attacking_enemy'
    CHAT_SHORTCUTS_ATTACK_ENEMY_WITH_SPG = b'#ingame_gui:chat_shortcuts/attack_enemy_with_SPG'
    CHAT_SHORTCUTS_ATTACK_ENEMY_WITH_SPG_EMPTY = b'#ingame_gui:chat_shortcuts/attack_enemy_with_SPG_empty'
    CHAT_SHORTCUTS_ATTACK_ENEMY_WITH_SPG_RELOADING = b'#ingame_gui:chat_shortcuts/attack_enemy_with_SPG_reloading'
    CHAT_SHORTCUTS_ATTENTION_TO_BASE_ATK = b'#ingame_gui:chat_shortcuts/attention_to_base_atk'
    CHAT_SHORTCUTS_ATTENTION_TO_BASE_ATK_NUMBERED = b'#ingame_gui:chat_shortcuts/attention_to_base_atk_numbered'
    CHAT_SHORTCUTS_ATTACKING_BASE = b'#ingame_gui:chat_shortcuts/attacking_base'
    CHAT_SHORTCUTS_ATTACKING_BASE_NUMBERED = b'#ingame_gui:chat_shortcuts/attacking_base_numbered'
    CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_ATK = b'#ingame_gui:chat_shortcuts/attention_to_objective_atk'
    CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_ATK_AUTOCOMMIT = b'#ingame_gui:chat_shortcuts/attention_to_objective_atk_autocommit'
    CHAT_SHORTCUTS_MOVE_TO_TARGET = b'#ingame_gui:chat_shortcuts/move_to_target'
    CHAT_SHORTCUTS_MOVE_TO_TARGET_AUTOCOMMIT = b'#ingame_gui:chat_shortcuts/move_to_target_autocommit'
    CHAT_SHORTCUTS_ATTENTION_TO_BASE_DEF = b'#ingame_gui:chat_shortcuts/attention_to_base_def'
    CHAT_SHORTCUTS_ATTENTION_TO_BASE_DEF_NUMBERED = b'#ingame_gui:chat_shortcuts/attention_to_base_def_numbered'
    CHAT_SHORTCUTS_DEFENDING_BASE = b'#ingame_gui:chat_shortcuts/defending_base'
    CHAT_SHORTCUTS_DEFENDING_BASE_NUMBERED = b'#ingame_gui:chat_shortcuts/defending_base_numbered'
    CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_DEF = b'#ingame_gui:chat_shortcuts/attention_to_objective_def'
    CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_DEF_AUTOCOMMIT = b'#ingame_gui:chat_shortcuts/attention_to_objective_def_autocommit'
    CHAT_SHORTCUTS_HELP_ME_EX = b'#ingame_gui:chat_shortcuts/help_me_ex'
    CHAT_SHORTCUTS_SUPPORTING_ALLY = b'#ingame_gui:chat_shortcuts/supporting_ally'
    CHAT_SHORTCUTS_TURN_BACK = b'#ingame_gui:chat_shortcuts/turn_back'
    CHAT_SHORTCUTS_THANKS = b'#ingame_gui:chat_shortcuts/thanks'
    CHAT_SHORTCUTS_POSITIVE = b'#ingame_gui:chat_shortcuts/positive'
    CHAT_SHORTCUTS_AFFIRMATIVE = b'#ingame_gui:chat_shortcuts/affirmative'
    CHAT_SHORTCUTS_NEGATIVE = b'#ingame_gui:chat_shortcuts/negative'
    CHAT_SHORTCUTS_ATTENTION_TO_CELL = b'#ingame_gui:chat_shortcuts/attention_to_cell'
    CHAT_SHORTCUTS_GLOBAL_MSG_ATK_SAVE_TANKS = b'#ingame_gui:chat_shortcuts/global_msg_atk_save_tanks'
    CHAT_SHORTCUTS_GLOBAL_MSG_DEF_SAVE_TANKS = b'#ingame_gui:chat_shortcuts/global_msg_def_save_tanks'
    CHAT_SHORTCUTS_GLOBAL_MSG_ATK_TIME = b'#ingame_gui:chat_shortcuts/global_msg_atk_time'
    CHAT_SHORTCUTS_GLOBAL_MSG_DEF_TIME = b'#ingame_gui:chat_shortcuts/global_msg_def_time'
    CHAT_SHORTCUTS_GLOBAL_MSG_LANE_WEST = b'#ingame_gui:chat_shortcuts/global_msg_lane_west'
    CHAT_SHORTCUTS_GLOBAL_MSG_LANE_CENTER = b'#ingame_gui:chat_shortcuts/global_msg_lane_center'
    CHAT_SHORTCUTS_GLOBAL_MSG_LANE_EAST = b'#ingame_gui:chat_shortcuts/global_msg_lane_east'
    CHAT_SHORTCUTS_GLOBAL_MSG_ATK_FOCUS_HQ = b'#ingame_gui:chat_shortcuts/global_msg_atk_focus_hq'
    CHAT_SHORTCUTS_GLOBAL_MSG_DEF_FOCUS_HQ = b'#ingame_gui:chat_shortcuts/global_msg_def_focus_hq'
    CHAT_EXAMPLE_ATTENTION_TO_BASE_DEF = b'#ingame_gui:chat_example/attention_to_base_def'
    CHAT_EXAMPLE_ATTENTION_TO_BASE_ATK = b'#ingame_gui:chat_example/attention_to_base_atk'
    CHAT_EXAMPLE_GOING_THERE = b'#ingame_gui:chat_example/going_there'
    CHAT_EXAMPLE_GLOBAL_MSG_DEF_SAVE_TANKS = b'#ingame_gui:chat_example/global_msg_def_save_tanks'
    MARKER_METERS = b'#ingame_gui:marker/meters'
    CHAT_EXAMPLE_GLOBAL_MSG_ATK_SAVE_TANKS = b'#ingame_gui:chat_example/global_msg_atk_save_tanks'
    CHAT_EXAMPLE_GLOBAL_MSG_ATK_TIME = b'#ingame_gui:chat_example/global_msg_atk_time'
    CHAT_EXAMPLE_GLOBAL_MSG_DEF_TIME = b'#ingame_gui:chat_example/global_msg_def_time'
    CHAT_EXAMPLE_GLOBAL_MSG_LANE_WEST = b'#ingame_gui:chat_example/global_msg_lane_west'
    CHAT_EXAMPLE_GLOBAL_MSG_LANE_CENTER = b'#ingame_gui:chat_example/global_msg_lane_center'
    CHAT_EXAMPLE_GLOBAL_MSG_LANE_EAST = b'#ingame_gui:chat_example/global_msg_lane_east'
    CHAT_EXAMPLE_GLOBAL_MSG_ATK_FOCUS_HQ = b'#ingame_gui:chat_example/global_msg_atk_focus_hq'
    CHAT_EXAMPLE_GLOBAL_MSG_DEF_FOCUS_HQ = b'#ingame_gui:chat_example/global_msg_def_focus_hq'
    CHAT_EXAMPLE_ATTACK_ENEMY = b'#ingame_gui:chat_example/attack_enemy'
    CHAT_EXAMPLE_RELOADING_GUN = b'#ingame_gui:chat_example/reloading_gun'
    CHAT_EXAMPLE_RELOADING_CASSETTE = b'#ingame_gui:chat_example/reloading_cassette'
    CHAT_EXAMPLE_RELOADING_READY = b'#ingame_gui:chat_example/reloading_ready'
    CHAT_EXAMPLE_TURN_BACK = b'#ingame_gui:chat_example/turn_back'
    CHAT_EXAMPLE_RELOADING_READY_CASSETTE = b'#ingame_gui:chat_example/reloading_ready_cassette'
    CHAT_EXAMPLE_RELOADING_UNAVAILABLE = b'#ingame_gui:chat_example/reloading_unavailable'
    CHAT_EXAMPLE_OVERHEATED_GUN = b'#ingame_gui:chat_example/overheated_gun'
    CHAT_EXAMPLE_HELP_ME = b'#ingame_gui:chat_example/help_me'
    CHAT_EXAMPLE_HELP_ME_EX = b'#ingame_gui:chat_example/help_me_ex'
    CHAT_EXAMPLE_POSITIVE = b'#ingame_gui:chat_example/positive'
    CHAT_EXAMPLE_AFFIRMATIVE = b'#ingame_gui:chat_example/affirmative'
    CHAT_EXAMPLE_NEGATIVE = b'#ingame_gui:chat_example/negative'
    CHAT_EXAMPLE_THANKS = b'#ingame_gui:chat_example/thanks'
    CHAT_EXAMPLE_ATTENTION_TO_CELL = b'#ingame_gui:chat_example/attention_to_cell'
    CHAT_EXAMPLE_ATTACK_ENEMY_WITH_SPG = b'#ingame_gui:chat_example/attack_enemy_with_SPG'
    CHAT_EXAMPLE_SPG_AIM_AREA = b'#ingame_gui:chat_example/spg_aim_area'
    CHAT_EXAMPLE_ATTENTION_TO_POSITION = b'#ingame_gui:chat_example/attention_to_position'
    CHAT_EXAMPLE_SUPPORTING_ALLY = b'#ingame_gui:chat_example/supporting_ally'
    STATISTICS_TAB_LINE_UP_HEADER = b'#ingame_gui:statistics/tab/line_up/header'
    STATISTICS_TAB_LINE_UP_TITLE = b'#ingame_gui:statistics/tab/line_up/title'
    STATISTICS_TAB_QUESTS_HEADER = b'#ingame_gui:statistics/tab/quests/header'
    STATISTICS_TAB_QUESTS_STATUS_INPROGRESS = b'#ingame_gui:statistics/tab/quests/status/inProgress'
    STATISTICS_TAB_QUESTS_STATUS_ONPAUSE = b'#ingame_gui:statistics/tab/quests/status/onPause'
    STATISTICS_TAB_QUESTS_STATUS_INCREASERESULT = b'#ingame_gui:statistics/tab/quests/status/increaseResult'
    STATISTICS_TAB_QUESTS_STATUS_DONE = b'#ingame_gui:statistics/tab/quests/status/done'
    STATISTICS_TAB_QUESTS_STATUS_FULLDONE = b'#ingame_gui:statistics/tab/quests/status/fullDone'
    STATISTICS_TAB_QUESTS_NOTHINGTOPERFORM_TITLE = b'#ingame_gui:statistics/tab/quests/nothingToPerform/title'
    STATISTICS_TAB_QUESTS_NOTHINGTOPERFORM_DESCR = b'#ingame_gui:statistics/tab/quests/nothingToPerform/descr'
    STATISTICS_TAB_QUESTS_SWITCHOFF_TITLE = b'#ingame_gui:statistics/tab/quests/switchOff/title'
    STATISTICS_TAB_QUESTS_NOTAVAILABLE_TITLE = b'#ingame_gui:statistics/tab/quests/notAvailable/title'
    STATISTICS_TAB_PERSONALRESERVES_HEADER = b'#ingame_gui:statistics/tab/personalReserves/header'
    STATISTICS_TAB_PERSONALRESERVES_HEADER_TITLE = b'#ingame_gui:statistics/tab/personalReserves/header/title'
    STATISTICS_HEADER = b'#ingame_gui:statistics/header'
    STATISTICS_TEAM1TITLE = b'#ingame_gui:statistics/team1title'
    STATISTICS_TEAM2TITLE = b'#ingame_gui:statistics/team2title'
    STATISTICS_HEADERS_HEADER0 = b'#ingame_gui:statistics/headers/header0'
    STATISTICS_HEADERS_HEADER1 = b'#ingame_gui:statistics/headers/header1'
    STATISTICS_HEADERS_HEADER2 = b'#ingame_gui:statistics/headers/header2'
    STATISTICS_HEADERS_HEADER3 = b'#ingame_gui:statistics/headers/header3'
    STATISTICS_HEADERS_HEADER4 = b'#ingame_gui:statistics/headers/header4'
    STATISTICS_TABS_GROUP = b'#ingame_gui:statistics/tabs/group'
    STATISTICS_TABS_PERSONAL = b'#ingame_gui:statistics/tabs/personal'
    STATISTICS_TABS_HEROES = b'#ingame_gui:statistics/tabs/heroes'
    STATISTICS_EXIT = b'#ingame_gui:statistics/exit'
    STATISTICS_FINAL_STATUS_TIE = b'#ingame_gui:statistics/final/status/tie'
    STATISTICS_FINAL_STATUS_WIN = b'#ingame_gui:statistics/final/status/win'
    STATISTICS_FINAL_STATUS_LOSE = b'#ingame_gui:statistics/final/status/lose'
    BATTLE_NOTIFIER_TIE = b'#ingame_gui:battle_notifier/tie'
    BATTLE_NOTIFIER_WIN = b'#ingame_gui:battle_notifier/win'
    BATTLE_NOTIFIER_LOSE = b'#ingame_gui:battle_notifier/lose'
    STATISTICS_FINAL_REASONS_REASON0 = b'#ingame_gui:statistics/final/reasons/reason0'
    STATISTICS_FINAL_REASONS_REASON1WIN = b'#ingame_gui:statistics/final/reasons/reason1win'
    STATISTICS_FINAL_REASONS_REASON1LOSE = b'#ingame_gui:statistics/final/reasons/reason1lose'
    STATISTICS_FINAL_REASONS_REASON1TIE = b'#ingame_gui:statistics/final/reasons/reason1tie'
    STATISTICS_FINAL_REASONS_REASON2 = b'#ingame_gui:statistics/final/reasons/reason2'
    STATISTICS_FINAL_REASONS_REASON3 = b'#ingame_gui:statistics/final/reasons/reason3'
    STATISTICS_FINAL_STATS_MULTIPLIEDEXP = b'#ingame_gui:statistics/final/stats/multipliedExp'
    STATISTICS_FINAL_STATS_EXPERIENCE = b'#ingame_gui:statistics/final/stats/experience'
    STATISTICS_FINAL_STATS_CREDITS = b'#ingame_gui:statistics/final/stats/credits'
    STATISTICS_FINAL_STATS_REPAIR = b'#ingame_gui:statistics/final/stats/repair'
    STATISTICS_FINAL_PERSONAL_POSTMORTEM = b'#ingame_gui:statistics/final/personal/postmortem'
    STATISTICS_FINAL_PERSONAL_KILLED = b'#ingame_gui:statistics/final/personal/killed'
    STATISTICS_FINAL_PERSONAL_DAMAGED = b'#ingame_gui:statistics/final/personal/damaged'
    STATISTICS_FINAL_PERSONAL_SPOTTED = b'#ingame_gui:statistics/final/personal/spotted'
    STATISTICS_FINAL_PERSONAL_SHOTS = b'#ingame_gui:statistics/final/personal/shots'
    STATISTICS_FINAL_PERSONAL_DIRECTHITS = b'#ingame_gui:statistics/final/personal/directHits'
    STATISTICS_FINAL_PERSONAL_DIRECTHITSRECEIVED = b'#ingame_gui:statistics/final/personal/directHitsReceived'
    STATISTICS_FINAL_PERSONAL_CAPTUREPOINTS = b'#ingame_gui:statistics/final/personal/capturePoints'
    STATISTICS_FINAL_PERSONAL_DROPPEDCAPTUREPOINTS = b'#ingame_gui:statistics/final/personal/droppedCapturePoints'
    STATISTICS_FINAL_HEROES = b'#ingame_gui:statistics/final/heroes'
    STATISTICS_FINAL_LIFEINFO_ALIVE = b'#ingame_gui:statistics/final/lifeInfo/alive'
    STATISTICS_FINAL_LIFEINFO_DEAD = b'#ingame_gui:statistics/final/lifeInfo/dead'
    STATISTICS_PLAYERSTATE_0 = b'#ingame_gui:statistics/playerState/0'
    STATISTICS_PLAYERSTATE_2 = b'#ingame_gui:statistics/playerState/2'
    STATISTICS_PLAYERSTATE_1 = b'#ingame_gui:statistics/playerState/1'
    STATISTICS_PLAYERSTATE_3 = b'#ingame_gui:statistics/playerState/3'
    STATISTICS_PLAYERSTATE_4 = b'#ingame_gui:statistics/playerState/4'
    SHELLS_KINDS_HOLLOW_CHARGE = b'#ingame_gui:shells_kinds/HOLLOW_CHARGE'
    SHELLS_KINDS_HIGH_EXPLOSIVE = b'#ingame_gui:shells_kinds/HIGH_EXPLOSIVE'
    SHELLS_KINDS_ARMOR_PIERCING = b'#ingame_gui:shells_kinds/ARMOR_PIERCING'
    SHELLS_KINDS_ARMOR_PIERCING_HE = b'#ingame_gui:shells_kinds/ARMOR_PIERCING_HE'
    SHELLS_KINDS_ARMOR_PIERCING_CR = b'#ingame_gui:shells_kinds/ARMOR_PIERCING_CR'
    SHELLS_KINDS_PARAMS_HEADER_BUSTLEFEED = b'#ingame_gui:shells_kinds/params/header/bustleFeed'
    SHELLS_KINDS_PARAMS_HEADER_LOWCHARGESHOT = b'#ingame_gui:shells_kinds/params/header/lowChargeShot'
    SHELLS_KINDS_PARAMS_HEADER_MENACINGGAZE = b'#ingame_gui:shells_kinds/params/header/menacingGaze'
    SHELLS_KINDS_PARAMS_HEADER_SHELLCALIBRATION = b'#ingame_gui:shells_kinds/params/header/shellCalibration'
    SHELLS_KINDS_PARAMS_HEADER_SHELLPARAMSSWITCHER = b'#ingame_gui:shells_kinds/params/header/shellParamsSwitcher'
    SHELLS_KINDS_PARAMS_DAMAGE = b'#ingame_gui:shells_kinds/params/damage'
    SHELLS_KINDS_PARAMS_DAMAGEPERSECOND = b'#ingame_gui:shells_kinds/params/damagePerSecond'
    SHELLS_KINDS_PARAMS_PIERCINGPOWER = b'#ingame_gui:shells_kinds/params/piercingPower'
    SHELLS_KINDS_PARAMS_SHOTSPEED = b'#ingame_gui:shells_kinds/params/shotSpeed'
    SHELLS_KINDS_PARAMS_EXPLOSIONRADIUS = b'#ingame_gui:shells_kinds/params/explosionRadius'
    SHELLS_KINDS_PARAMS_STUNDURATION = b'#ingame_gui:shells_kinds/params/stunDuration'
    SHELLS_KINDS_PARAMS_NORMALIZATIONANGLE = b'#ingame_gui:shells_kinds/params/normalizationAngle'
    SHELLS_KINDS_PARAMS_RICOCHETANGLE = b'#ingame_gui:shells_kinds/params/ricochetAngle'
    SHELLS_KINDS_PARAMS_CRITICALHITCHANCE = b'#ingame_gui:shells_kinds/params/criticalHitChance'
    SHELLS_KINDS_PARAMS_CRITICALHITCHANCE_STANDARD = b'#ingame_gui:shells_kinds/params/criticalHitChance/standard'
    SHELLS_KINDS_PARAMS_CRITICALHITCHANCE_INCREASED = b'#ingame_gui:shells_kinds/params/criticalHitChance/increased'
    SHELLS_KINDS_PARAMS_CRITICALHITCHANCE_DECREASED = b'#ingame_gui:shells_kinds/params/criticalHitChance/decreased'
    SHELLS_KINDS_PARAMS_PENETRATIONLOSSVALUETEMPLATE = b'#ingame_gui:shells_kinds/params/penetrationLossValueTemplate'
    SHELLS_KINDS_PARAMS_PENETRATIONLOSS = b'#ingame_gui:shells_kinds/params/penetrationLoss'
    DAMAGE_PANEL_DEVICES_TURRETROTATOR_NORMAL = b'#ingame_gui:damage_panel/devices/turretRotator/normal'
    DAMAGE_PANEL_DEVICES_TURRETROTATOR_CRITICAL = b'#ingame_gui:damage_panel/devices/turretRotator/critical'
    DAMAGE_PANEL_DEVICES_TURRETROTATOR_DESTROYED = b'#ingame_gui:damage_panel/devices/turretRotator/destroyed'
    DAMAGE_PANEL_DEVICES_ENGINE_NORMAL = b'#ingame_gui:damage_panel/devices/engine/normal'
    DAMAGE_PANEL_DEVICES_ENGINE_CRITICAL = b'#ingame_gui:damage_panel/devices/engine/critical'
    DAMAGE_PANEL_DEVICES_ENGINE_DESTROYED = b'#ingame_gui:damage_panel/devices/engine/destroyed'
    DAMAGE_PANEL_DEVICES_GUN_NORMAL = b'#ingame_gui:damage_panel/devices/gun/normal'
    DAMAGE_PANEL_DEVICES_GUN_CRITICAL = b'#ingame_gui:damage_panel/devices/gun/critical'
    DAMAGE_PANEL_DEVICES_GUN_DESTROYED = b'#ingame_gui:damage_panel/devices/gun/destroyed'
    DAMAGE_PANEL_DEVICES_AMMOBAY_NORMAL = b'#ingame_gui:damage_panel/devices/ammoBay/normal'
    DAMAGE_PANEL_DEVICES_AMMOBAY_CRITICAL = b'#ingame_gui:damage_panel/devices/ammoBay/critical'
    DAMAGE_PANEL_DEVICES_AMMOBAY_DESTROYED = b'#ingame_gui:damage_panel/devices/ammoBay/destroyed'
    DAMAGE_PANEL_DEVICES_TRACK_NORMAL = b'#ingame_gui:damage_panel/devices/track/normal'
    DAMAGE_PANEL_DEVICES_TRACK_CRITICAL = b'#ingame_gui:damage_panel/devices/track/critical'
    DAMAGE_PANEL_DEVICES_TRACK_DESTROYED = b'#ingame_gui:damage_panel/devices/track/destroyed'
    DAMAGE_PANEL_DEVICES_CHASSIS_NORMAL = b'#ingame_gui:damage_panel/devices/chassis/normal'
    DAMAGE_PANEL_DEVICES_CHASSIS_CRITICAL = b'#ingame_gui:damage_panel/devices/chassis/critical'
    DAMAGE_PANEL_DEVICES_CHASSIS_DESTROYED = b'#ingame_gui:damage_panel/devices/chassis/destroyed'
    DAMAGE_PANEL_DEVICES_WHEEL_NORMAL = b'#ingame_gui:damage_panel/devices/wheel/normal'
    DAMAGE_PANEL_DEVICES_WHEEL_CRITICAL = b'#ingame_gui:damage_panel/devices/wheel/critical'
    DAMAGE_PANEL_DEVICES_WHEEL_DESTROYED = b'#ingame_gui:damage_panel/devices/wheel/destroyed'
    DAMAGE_PANEL_DEVICES_RADIO_NORMAL = b'#ingame_gui:damage_panel/devices/radio/normal'
    DAMAGE_PANEL_DEVICES_RADIO_CRITICAL = b'#ingame_gui:damage_panel/devices/radio/critical'
    DAMAGE_PANEL_DEVICES_RADIO_DESTROYED = b'#ingame_gui:damage_panel/devices/radio/destroyed'
    DAMAGE_PANEL_DEVICES_FUELTANK_NORMAL = b'#ingame_gui:damage_panel/devices/fuelTank/normal'
    DAMAGE_PANEL_DEVICES_FUELTANK_CRITICAL = b'#ingame_gui:damage_panel/devices/fuelTank/critical'
    DAMAGE_PANEL_DEVICES_FUELTANK_DESTROYED = b'#ingame_gui:damage_panel/devices/fuelTank/destroyed'
    DAMAGE_PANEL_DEVICES_SURVEYINGDEVICE_NORMAL = b'#ingame_gui:damage_panel/devices/surveyingDevice/normal'
    DAMAGE_PANEL_DEVICES_SURVEYINGDEVICE_CRITICAL = b'#ingame_gui:damage_panel/devices/surveyingDevice/critical'
    DAMAGE_PANEL_DEVICES_SURVEYINGDEVICE_DESTROYED = b'#ingame_gui:damage_panel/devices/surveyingDevice/destroyed'
    DAMAGE_PANEL_CREW_COMMANDER_NORMAL = b'#ingame_gui:damage_panel/crew/commander/normal'
    DAMAGE_PANEL_CREW_COMMANDER_DESTROYED = b'#ingame_gui:damage_panel/crew/commander/destroyed'
    DAMAGE_PANEL_CREW_DRIVER_NORMAL = b'#ingame_gui:damage_panel/crew/driver/normal'
    DAMAGE_PANEL_CREW_DRIVER_DESTROYED = b'#ingame_gui:damage_panel/crew/driver/destroyed'
    DAMAGE_PANEL_CREW_RADIOMAN1_NORMAL = b'#ingame_gui:damage_panel/crew/radioman1/normal'
    DAMAGE_PANEL_CREW_RADIOMAN1_DESTROYED = b'#ingame_gui:damage_panel/crew/radioman1/destroyed'
    DAMAGE_PANEL_CREW_RADIOMAN2_NORMAL = b'#ingame_gui:damage_panel/crew/radioman2/normal'
    DAMAGE_PANEL_CREW_RADIOMAN2_DESTROYED = b'#ingame_gui:damage_panel/crew/radioman2/destroyed'
    DAMAGE_PANEL_CREW_GUNNER1_NORMAL = b'#ingame_gui:damage_panel/crew/gunner1/normal'
    DAMAGE_PANEL_CREW_GUNNER1_DESTROYED = b'#ingame_gui:damage_panel/crew/gunner1/destroyed'
    DAMAGE_PANEL_CREW_GUNNER2_NORMAL = b'#ingame_gui:damage_panel/crew/gunner2/normal'
    DAMAGE_PANEL_CREW_GUNNER2_DESTROYED = b'#ingame_gui:damage_panel/crew/gunner2/destroyed'
    DAMAGE_PANEL_CREW_LOADER1_NORMAL = b'#ingame_gui:damage_panel/crew/loader1/normal'
    DAMAGE_PANEL_CREW_LOADER1_DESTROYED = b'#ingame_gui:damage_panel/crew/loader1/destroyed'
    DAMAGE_PANEL_CREW_LOADER2_NORMAL = b'#ingame_gui:damage_panel/crew/loader2/normal'
    DAMAGE_PANEL_CREW_LOADER2_DESTROYED = b'#ingame_gui:damage_panel/crew/loader2/destroyed'
    CRUISE_CTRL_SPEEDMETRIC = b'#ingame_gui:cruise_ctrl/speedMetric'
    CONSUMABLES_PANEL_EQUIPMENT_TOOLTIP_EMPTY = b'#ingame_gui:consumables_panel/equipment/tooltip/empty'
    CONSUMABLES_PANEL_EQUIPMENT_COOLDOWNSECONDS = b'#ingame_gui:consumables_panel/equipment/cooldownSeconds'
    TIMER_WAITING = b'#ingame_gui:timer/waiting'
    TIMER_STARTING = b'#ingame_gui:timer/starting'
    TIMER_STARTED = b'#ingame_gui:timer/started'
    TIMER_BATTLEPERIOD = b'#ingame_gui:timer/battlePeriod'
    POSTMORTEM_TIPS_OBSERVERMODE_LABEL = b'#ingame_gui:postmortem/tips/observerMode/label'
    POSTMORTEM_TIPS_OBSERVERMODEFRONTLINE_LABEL = b'#ingame_gui:postmortem/tips/observerModeFrontline/label'
    POSTMORTEM_TIPS_OBSERVERMODE_TEXT = b'#ingame_gui:postmortem/tips/observerMode/text'
    POSTMORTEM_TIPS_OBSERVERMODEFRONTLINE_TEXT = b'#ingame_gui:postmortem/tips/observerModeFrontline/text'
    POSTMORTEM_TIPS_FREECAM_BUTTON = b'#ingame_gui:postmortem/tips/freecam/button'
    POSTMORTEM_TIPS_FREECAM_LABEL = b'#ingame_gui:postmortem/tips/freecam/label'
    POSTMORTEM_TIPS_FREECAM_TEXT = b'#ingame_gui:postmortem/tips/freecam/text'
    POSTMORTEM_TIPS_FREECAMUNAVAILABLE_LABEL = b'#ingame_gui:postmortem/tips/freecamUnavailable/label'
    POSTMORTEM_TIPS_FREECAMUNAVAILABLE_TEXT = b'#ingame_gui:postmortem/tips/freecamUnavailable/text'
    POSTMORTEM_TIPS_EXITHANGAR_BUTTON = b'#ingame_gui:postmortem/tips/exitHangar/button'
    POSTMORTEM_TIPS_EXITHANGAR_LABEL = b'#ingame_gui:postmortem/tips/exitHangar/label'
    POSTMORTEM_TIPS_EXITHANGAR_TEXT = b'#ingame_gui:postmortem/tips/exitHangar/text'
    PLAYERS_PANEL_STATE_NONE_HEADER = b'#ingame_gui:players_panel/state/none/header'
    PLAYERS_PANEL_STATE_NONE_BODY = b'#ingame_gui:players_panel/state/none/body'
    PLAYERS_PANEL_STATE_NONE_NOTE = b'#ingame_gui:players_panel/state/none/note'
    PLAYERS_PANEL_STATE_SHORT_HEADER = b'#ingame_gui:players_panel/state/short/header'
    PLAYERS_PANEL_STATE_SHORT_BODY = b'#ingame_gui:players_panel/state/short/body'
    PLAYERS_PANEL_STATE_SHORT_NOTE = b'#ingame_gui:players_panel/state/short/note'
    PLAYERS_PANEL_STATE_MEDIUM_HEADER = b'#ingame_gui:players_panel/state/medium/header'
    PLAYERS_PANEL_STATE_MEDIUM_BODY = b'#ingame_gui:players_panel/state/medium/body'
    PLAYERS_PANEL_STATE_MEDIUM_NOTE = b'#ingame_gui:players_panel/state/medium/note'
    PLAYERS_PANEL_STATE_MEDIUM2_HEADER = b'#ingame_gui:players_panel/state/medium2/header'
    PLAYERS_PANEL_STATE_MEDIUM2_BODY = b'#ingame_gui:players_panel/state/medium2/body'
    PLAYERS_PANEL_STATE_MEDIUM2_NOTE = b'#ingame_gui:players_panel/state/medium2/note'
    PLAYERS_PANEL_STATE_LARGE_HEADER = b'#ingame_gui:players_panel/state/large/header'
    PLAYERS_PANEL_STATE_LARGE_BODY = b'#ingame_gui:players_panel/state/large/body'
    PLAYERS_PANEL_STATE_LARGE_NOTE = b'#ingame_gui:players_panel/state/large/note'
    PLAYERS_PANEL_UNKNOWN_NAME = b'#ingame_gui:players_panel/unknown_name'
    PLAYERS_PANEL_UNKNOWN_VEHICLE = b'#ingame_gui:players_panel/unknown_vehicle'
    PLAYERS_PANEL_UNKNOWN_FRAGS = b'#ingame_gui:players_panel/unknown_frags'
    PLAYERS_PANEL_UNKNOWN_VEHICLESTATE = b'#ingame_gui:players_panel/unknown_vehicleState'
    PLAYERS_PANEL_UNKNOWN_CLAN = b'#ingame_gui:players_panel/unknown_clan'
    EPIC_PLAYERS_PANEL_STATE_HIDDEN_HEADER = b'#ingame_gui:epic_players_panel/state/hidden/header'
    EPIC_PLAYERS_PANEL_STATE_HIDDEN_BODY = b'#ingame_gui:epic_players_panel/state/hidden/body'
    EPIC_PLAYERS_PANEL_STATE_HIDDEN_NOTE = b'#ingame_gui:epic_players_panel/state/hidden/note'
    EPIC_PLAYERS_PANEL_STATE_SHORT_HEADER = b'#ingame_gui:epic_players_panel/state/short/header'
    EPIC_PLAYERS_PANEL_STATE_SHORT_BODY = b'#ingame_gui:epic_players_panel/state/short/body'
    EPIC_PLAYERS_PANEL_STATE_SHORT_NOTE = b'#ingame_gui:epic_players_panel/state/short/note'
    EPIC_PLAYERS_PANEL_STATE_MEDIUM_PLAYER_HEADER = b'#ingame_gui:epic_players_panel/state/medium_player/header'
    EPIC_PLAYERS_PANEL_STATE_MEDIUM_PLAYER_BODY = b'#ingame_gui:epic_players_panel/state/medium_player/body'
    EPIC_PLAYERS_PANEL_STATE_MEDIUM_PLAYER_NOTE = b'#ingame_gui:epic_players_panel/state/medium_player/note'
    EPIC_PLAYERS_PANEL_STATE_MEDIUM_TANK_HEADER = b'#ingame_gui:epic_players_panel/state/medium_tank/header'
    EPIC_PLAYERS_PANEL_STATE_MEDIUM_TANK_BODY = b'#ingame_gui:epic_players_panel/state/medium_tank/body'
    EPIC_PLAYERS_PANEL_STATE_MEDIUM_TANK_NOTE = b'#ingame_gui:epic_players_panel/state/medium_tank/note'
    EPIC_PLAYERS_PANEL_STATE_TOGGLE_HEADER = b'#ingame_gui:epic_players_panel/state/toggle/header'
    EPIC_PLAYERS_PANEL_STATE_TOGGLE_BODY = b'#ingame_gui:epic_players_panel/state/toggle/body'
    EPIC_PLAYERS_PANEL_STATE_TOGGLE_NOTE = b'#ingame_gui:epic_players_panel/state/toggle/note'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_WORLD_COLLISION_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_WORLD_COLLISION_ENEMY_SELF'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_WORLD_COLLISION_ALLY_SELF'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_WORLD_COLLISION_ALLY_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_WORLD_COLLISION_ALLY_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_WORLD_COLLISION_ENEMY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_WORLD_COLLISION_ENEMY_ALLY'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_WORLD_COLLISION_ALLY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_WORLD_COLLISION_ALLY_ALLY'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_WORLD_COLLISION_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_WORLD_COLLISION_ENEMY_SELF'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_WORLD_COLLISION_ALLY_SELF'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_WORLD_COLLISION_ALLY_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_WORLD_COLLISION_ALLY_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_WORLD_COLLISION_ENEMY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_WORLD_COLLISION_ENEMY_ALLY'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_WORLD_COLLISION_ALLY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_WORLD_COLLISION_ALLY_ALLY'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_RAMMING_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_RAMMING_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_RAMMING_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_RAMMING_ENEMY_SELF'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_RAMMING_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_RAMMING_ALLY_SELF'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_RAMMING_ALLY_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_RAMMING_ALLY_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_RAMMING_ENEMY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_RAMMING_ENEMY_ALLY'
    VEHICLE_MESSAGES_DEVICE_CRITICAL_AT_RAMMING_ALLY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_CRITICAL_AT_RAMMING_ALLY_ALLY'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_RAMMING_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_RAMMING_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_RAMMING_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_RAMMING_ENEMY_SELF'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_RAMMING_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_RAMMING_ALLY_SELF'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_RAMMING_ALLY_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_RAMMING_ALLY_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_RAMMING_ENEMY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_RAMMING_ENEMY_ALLY'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_RAMMING_ALLY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_RAMMING_ALLY_ALLY'
    VEHICLE_MESSAGES_DEVICE_STARTED_FIRE_AT_RAMMING_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_STARTED_FIRE_AT_RAMMING_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_STARTED_FIRE_AT_RAMMING_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_STARTED_FIRE_AT_RAMMING_ENEMY_SELF'
    VEHICLE_MESSAGES_DEVICE_STARTED_FIRE_AT_RAMMING_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEVICE_STARTED_FIRE_AT_RAMMING_ALLY_SELF'
    VEHICLE_MESSAGES_DEVICE_STARTED_FIRE_AT_RAMMING_ALLY_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_STARTED_FIRE_AT_RAMMING_ALLY_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_STARTED_FIRE_AT_RAMMING_ENEMY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_STARTED_FIRE_AT_RAMMING_ENEMY_ALLY'
    VEHICLE_MESSAGES_DEVICE_STARTED_FIRE_AT_RAMMING_ALLY_ALLY = b'#ingame_gui:vehicle_messages/DEVICE_STARTED_FIRE_AT_RAMMING_ALLY_ALLY'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_MINEFIELD_ZONE_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_MINEFIELD_ZONE_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEVICE_DESTROYED_AT_MINEFIELD_ZONE_ALLY_SUICIDE = b'#ingame_gui:vehicle_messages/DEVICE_DESTROYED_AT_MINEFIELD_ZONE_ALLY_SUICIDE'
    VEHICLE_MESSAGES_TANKMAN_HIT_AT_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/TANKMAN_HIT_AT_WORLD_COLLISION_SELF_SUICIDE'
    VEHICLE_MESSAGES_TANKMAN_HIT_AT_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:vehicle_messages/TANKMAN_HIT_AT_WORLD_COLLISION_ENEMY_SELF'
    VEHICLE_MESSAGES_TANKMAN_HIT_AT_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:vehicle_messages/TANKMAN_HIT_AT_WORLD_COLLISION_ALLY_SELF'
    VEHICLE_MESSAGES_TANKMAN_HIT_AT_WORLD_COLLISION_ALLY_SUICIDE = b'#ingame_gui:vehicle_messages/TANKMAN_HIT_AT_WORLD_COLLISION_ALLY_SUICIDE'
    VEHICLE_MESSAGES_TANKMAN_HIT_AT_WORLD_COLLISION_ENEMY_ALLY = b'#ingame_gui:vehicle_messages/TANKMAN_HIT_AT_WORLD_COLLISION_ENEMY_ALLY'
    VEHICLE_MESSAGES_TANKMAN_HIT_AT_WORLD_COLLISION_ALLY_ALLY = b'#ingame_gui:vehicle_messages/TANKMAN_HIT_AT_WORLD_COLLISION_ALLY_ALLY'
    VEHICLE_MESSAGES_DEATH_FROM_SHOT = b'#ingame_gui:vehicle_messages/DEATH_FROM_SHOT'
    POSTMORTEM_MESSAGES_DEATH_FROM_SHOT = b'#ingame_gui:postmortem_messages/DEATH_FROM_SHOT'
    POSTMORTEM_MESSAGES_DEATH_UNKNOWN = b'#ingame_gui:postmortem_messages/DEATH_UNKNOWN'
    VEHICLE_MESSAGES_DEATH_FROM_SHOT_ARTILLERY = b'#ingame_gui:vehicle_messages/DEATH_FROM_SHOT_ARTILLERY'
    VEHICLE_MESSAGES_DEATH_FROM_SHOT_BOMBER = b'#ingame_gui:vehicle_messages/DEATH_FROM_SHOT_BOMBER'
    POSTMORTEM_MESSAGES_DEATH_FROM_SHOT_ARTILLERY = b'#ingame_gui:postmortem_messages/DEATH_FROM_SHOT_ARTILLERY'
    POSTMORTEM_MESSAGES_DEATH_FROM_SHOT_BOMBER = b'#ingame_gui:postmortem_messages/DEATH_FROM_SHOT_BOMBER'
    POSTMORTEM_MESSAGES_DEATH_FROM_OVERTURN_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_OVERTURN_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_OVERTURN_ENEMY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_OVERTURN_ENEMY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_OVERTURN_ALLY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_OVERTURN_ALLY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_MINE_EXPLOSION = b'#ingame_gui:postmortem_messages/DEATH_FROM_MINE_EXPLOSION'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ALLY_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ALLY_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ALLY_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ALLY_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ENEMY_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ENEMY_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ENEMY_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ENEMY_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_MINE_EXPLOSION_SELF_ENEMY_ARCADE = b'#ingame_gui:player_messages/DEATH_FROM_MINE_EXPLOSION_SELF_ENEMY_ARCADE'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ALLY_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ALLY_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ALLY_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ALLY_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ENEMY_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ENEMY_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ENEMY_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ENEMY_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_MINE_EXPLOSION_ALLY_ENEMY_ARCADE = b'#ingame_gui:player_messages/DEATH_FROM_MINE_EXPLOSION_ALLY_ENEMY_ARCADE'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_SUICIDE_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_SUICIDE_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_SUICIDE_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_SUICIDE_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_SUICIDE_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_SUICIDE_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_SUICIDE_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_SUICIDE_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ALLY_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ALLY_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ALLY_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ALLY_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_MINE_EXPLOSION_ENEMY_ALLY_ARCADE = b'#ingame_gui:player_messages/DEATH_FROM_MINE_EXPLOSION_ENEMY_ALLY_ARCADE'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ENEMY_ARTILLERY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ENEMY_ARTILLERY'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ENEMY_BOMBER = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ENEMY_BOMBER'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ENEMY_POI = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ENEMY_POI'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_SELF_ENEMY_COMP7 = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_SELF_ENEMY_COMP7'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ENEMY_POI = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ENEMY_POI'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ALLY_ENEMY_COMP7 = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ALLY_ENEMY_COMP7'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ALLY_POI = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ALLY_POI'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_ENEMY_ALLY_COMP7 = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_ENEMY_ALLY_COMP7'
    PLAYER_MESSAGES_DEATH_FROM_SHOT_UNKNOWN_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_SHOT_UNKNOWN_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_BOMBER_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_BOMBER_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_BOMBER_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_BOMBER_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_ENEMY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_RECOVERY_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_RECOVERY_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_RECOVERY_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_RECOVERY_ALLY_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_RECOVERY = b'#ingame_gui:postmortem_messages/DEATH_FROM_RECOVERY'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN'
    POSTMORTEM_MESSAGES_DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN = b'#ingame_gui:postmortem_messages/DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_ARTILLERY_PROTECTION_UNKNOWN_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_SECTOR_PROTECTION_UNKNOWN = b'#ingame_gui:player_messages/DEATH_FROM_SECTOR_PROTECTION_UNKNOWN'
    POSTMORTEM_MESSAGES_DEATH_FROM_SECTOR_PROTECTION_UNKNOWN = b'#ingame_gui:postmortem_messages/DEATH_FROM_SECTOR_PROTECTION_UNKNOWN'
    PLAYER_MESSAGES_DEATH_FROM_SECTOR_PROTECTION_UNKNOWN_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_SECTOR_PROTECTION_UNKNOWN_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_SECTOR_PROTECTION_UNKNOWN_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_SECTOR_PROTECTION_UNKNOWN_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_SECTOR_BOMBERS_UNKNOWN = b'#ingame_gui:player_messages/DEATH_FROM_SECTOR_BOMBERS_UNKNOWN'
    POSTMORTEM_MESSAGES_DEATH_FROM_SECTOR_BOMBERS_UNKNOWN = b'#ingame_gui:postmortem_messages/DEATH_FROM_SECTOR_BOMBERS_UNKNOWN'
    PLAYER_MESSAGES_DEATH_FROM_SECTOR_BOMBERS_UNKNOWN_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_SECTOR_BOMBERS_UNKNOWN_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_SECTOR_BOMBERS_UNKNOWN_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_SECTOR_BOMBERS_UNKNOWN_ALLY'
    POSTMORTEM_MESSAGES_DEATH_FROM_ARTILLERY_SECTOR = b'#ingame_gui:postmortem_messages/DEATH_FROM_ARTILLERY_SECTOR'
    POSTMORTEM_MESSAGES_DEATH_FROM_ARTILLERY_PROTECTION = b'#ingame_gui:postmortem_messages/DEATH_FROM_ARTILLERY_PROTECTION'
    POSTMORTEM_MESSAGES_DEATH_FROM_BOMBER = b'#ingame_gui:postmortem_messages/DEATH_FROM_BOMBER'
    VEHICLE_MESSAGES_DEATH_FROM_FIRE = b'#ingame_gui:vehicle_messages/DEATH_FROM_FIRE'
    POSTMORTEM_MESSAGES_DEATH_FROM_FIRE = b'#ingame_gui:postmortem_messages/DEATH_FROM_FIRE'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_SHOT = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_SHOT'
    POSTMORTEM_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_SHOT = b'#ingame_gui:postmortem_messages/DEATH_FROM_INACTIVE_CREW_AT_SHOT'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW'
    PLAYER_MESSAGES_DEATH_FROM_DEVICE_EXPLOSION_AT_SHOT = b'#ingame_gui:player_messages/DEATH_FROM_DEVICE_EXPLOSION_AT_SHOT'
    POSTMORTEM_MESSAGES_DEATH_FROM_DEVICE_EXPLOSION_AT_SHOT = b'#ingame_gui:postmortem_messages/DEATH_FROM_DEVICE_EXPLOSION_AT_SHOT'
    PLAYER_MESSAGES_DEATH_FROM_DEVICE_EXPLOSION_AT_FIRE = b'#ingame_gui:player_messages/DEATH_FROM_DEVICE_EXPLOSION_AT_FIRE'
    POSTMORTEM_MESSAGES_DEATH_FROM_DEVICE_EXPLOSION_AT_FIRE = b'#ingame_gui:postmortem_messages/DEATH_FROM_DEVICE_EXPLOSION_AT_FIRE'
    VEHICLE_MESSAGES_DEATH_FROM_DROWNING_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEATH_FROM_DROWNING_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_DROWNING_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_DROWNING_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEATH_FROM_DROWNING_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_DROWNING_ENEMY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_DROWNING_ENEMY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_DROWNING_ENEMY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_DROWNING_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_DROWNING_ALLY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_DROWNING_ALLY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_DROWNING_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_SELF_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_SELF_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ALLY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ENEMY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ENEMY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_DROWNING_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_DROWNING_ENEMY_ENEMY'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_ARTILLERY = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_ARTILLERY'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_BOMBER = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_BOMBER'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_RECON = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_RECON'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_SMOKE = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_SMOKE'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_INSPIRE = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_INSPIRE'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_REGENERATION_KIT_EPIC = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_REGENERATION_KIT_EPIC'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_MINEFIELD_EPIC = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_MINEFIELD_EPIC'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_READY_STEALTH_RADAR = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_READY_STEALTH_RADAR'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_ARTILLERY = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_ARTILLERY'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_BOMBER = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_BOMBER'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_RECON = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_RECON'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_SMOKE = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_SMOKE'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_INSPIRE = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_INSPIRE'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_HEALPOINT = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_HEALPOINT'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_REGENERATION_KIT_EPIC = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_REGENERATION_KIT_EPIC'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_MINEFIELD_EPIC = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_MINEFIELD_EPIC'
    PLAYER_MESSAGES_COMBAT_EQUIPMENT_USED_STEALTH_RADAR = b'#ingame_gui:player_messages/COMBAT_EQUIPMENT_USED_STEALTH_RADAR'
    PLAYER_MESSAGES_COMBAT_BR_EQUIPMENT_READY = b'#ingame_gui:player_messages/COMBAT_BR_EQUIPMENT_READY'
    VEHICLE_MESSAGES_DEATH_FROM_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEATH_FROM_WORLD_COLLISION_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_WORLD_COLLISION_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEATH_FROM_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_WORLD_COLLISION_ENEMY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_WORLD_COLLISION_ENEMY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_WORLD_COLLISION_ALLY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_WORLD_COLLISION_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_SELF_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ENEMY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_WORLD_COLLISION_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_WORLD_COLLISION_ENEMY_ENEMY'
    VEHICLE_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_INACTIVE_CREW_AT_WORLD_COLLISION_ENEMY_ENEMY'
    VEHICLE_MESSAGES_DEATH_FROM_DEATH_ZONE_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEATH_FROM_DEATH_ZONE_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_DEATH_ZONE_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_DEATH_ZONE_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_STATIC_DEATH_ZONE_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_STATIC_DEATH_ZONE_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_MINEFIELD_ZONE_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_MINEFIELD_ZONE_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEATH_FROM_DEATH_ZONE_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_DEATH_ZONE_ENEMY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_DEATH_ZONE_ENEMY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_DEATH_ZONE_ENEMY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_DEATH_ZONE_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_DEATH_ZONE_ALLY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_DEATH_ZONE_ALLY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_DEATH_ZONE_ALLY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_GAS_ATTACK_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_GAS_ATTACK_ENEMY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_GAS_ATTACK_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_GAS_ATTACK_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_SELF_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_SELF_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_STATIC_DEATH_ZONE_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_STATIC_DEATH_ZONE_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_MINEFIELD_ZONE_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_MINEFIELD_ZONE_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_MINEFIELD_ZONE_SELF_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_MINEFIELD_ZONE_SELF_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ALLY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ENEMY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ENEMY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_DEATH_ZONE_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_DEATH_ZONE_ENEMY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_ALLY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_ENEMY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_ENEMY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_GAS_ATTACK_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_GAS_ATTACK_ENEMY_ENEMY'
    VEHICLE_MESSAGES_DEATH_FROM_RAMMING_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEATH_FROM_RAMMING_SELF_SUICIDE'
    POSTMORTEM_MESSAGES_DEATH_FROM_RAMMING_SELF_SUICIDE = b'#ingame_gui:postmortem_messages/DEATH_FROM_RAMMING_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEATH_FROM_RAMMING_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_RAMMING_ENEMY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_RAMMING_ENEMY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_RAMMING_ENEMY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_RAMMING_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_RAMMING_ALLY_SELF'
    POSTMORTEM_MESSAGES_DEATH_FROM_RAMMING_ALLY_SELF = b'#ingame_gui:postmortem_messages/DEATH_FROM_RAMMING_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_SELF_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_SELF_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ALLY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ALLY_ENEMY'
    POSTMORTEM_MESSAGES_DEATH_FROM_KAMIKAZE = b'#ingame_gui:postmortem_messages/DEATH_FROM_KAMIKAZE'
    POSTMORTEM_MESSAGES_DEATH_FROM_FIRE_CIRCLE = b'#ingame_gui:postmortem_messages/DEATH_FROM_FIRE_CIRCLE'
    POSTMORTEM_MESSAGES_DEATH_FROM_THUNDER_STRIKE = b'#ingame_gui:postmortem_messages/DEATH_FROM_THUNDER_STRIKE'
    POSTMORTEM_MESSAGES_DEATH_FROM_CORRODING_SHOT = b'#ingame_gui:postmortem_messages/DEATH_FROM_CORRODING_SHOT'
    POSTMORTEM_MESSAGES_DEATH_FROM_CLING_BRANDER = b'#ingame_gui:postmortem_messages/DEATH_FROM_CLING_BRANDER'
    POSTMORTEM_MESSAGES_DEATH_FROM_BR_BOT = b'#ingame_gui:postmortem_messages/DEATH_FROM_BR_BOT'
    POSTMORTEM_MESSAGES_DEATH_FROM_SHOT_ARCADE_BOMBER_BATTLE_ROYALE = b'#ingame_gui:postmortem_messages/DEATH_FROM_SHOT_ARCADE_BOMBER_BATTLE_ROYALE'
    POSTMORTEM_MESSAGES_DEATH_FROM_SHOT_ARCADE_BOMBER_WITH_OWN_DAMAGE_BATTLE_ROYALE = b'#ingame_gui:postmortem_messages/DEATH_FROM_SHOT_ARCADE_BOMBER_WITH_OWN_DAMAGE_BATTLE_ROYALE'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_SELF_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_SELF_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_SELF_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_SELF_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_SELF_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_SELF_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ALLY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ALLY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ALLY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ALLY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ALLY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ALLY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ALLY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ALLY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ENEMY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ENEMY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_OVERTURN_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_OVERTURN_ENEMY_ENEMY'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ENEMY_SUICIDE = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ENEMY_SUICIDE'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ENEMY_SELF = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ENEMY_SELF'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ENEMY_ALLY = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ENEMY_ALLY'
    PLAYER_MESSAGES_DEATH_FROM_RAMMING_ENEMY_ENEMY = b'#ingame_gui:player_messages/DEATH_FROM_RAMMING_ENEMY_ENEMY'
    PERSONALMISSIONS_TIP_MAINHEADER = b'#ingame_gui:personalMissions/tip/mainHeader'
    PERSONALMISSIONS_TIP_ADDITIONALHEADER = b'#ingame_gui:personalMissions/tip/additionalHeader'
    PERSONALMISSIONS_TIP_NOQUESTS_VEHICLETYPE = b'#ingame_gui:personalMissions/tip/noQuests/vehicleType'
    PERSONALMISSIONS_TIP_NOQUESTS_BATTLETYPE = b'#ingame_gui:personalMissions/tip/noQuests/battleType'
    FORTCONSUMABLES_TIMER_POSTFIX = b'#ingame_gui:fortConsumables/timer/postfix'
    FLAGS_TIMER = b'#ingame_gui:flags/timer'
    COUNTRIBBONS_MULTISEPARATOR = b'#ingame_gui:countRibbons/multiSeparator'
    EFFICIENCYRIBBONS_ARMOR = b'#ingame_gui:efficiencyRibbons/armor'
    EFFICIENCYRIBBONS_CAPTURE = b'#ingame_gui:efficiencyRibbons/capture'
    EFFICIENCYRIBBONS_DAMAGE = b'#ingame_gui:efficiencyRibbons/damage'
    EFFICIENCYRIBBONS_RAM = b'#ingame_gui:efficiencyRibbons/ram'
    EFFICIENCYRIBBONS_BURN = b'#ingame_gui:efficiencyRibbons/burn'
    EFFICIENCYRIBBONS_DEFENCE = b'#ingame_gui:efficiencyRibbons/defence'
    EFFICIENCYRIBBONS_KILL = b'#ingame_gui:efficiencyRibbons/kill'
    EFFICIENCYRIBBONS_SPOTTED = b'#ingame_gui:efficiencyRibbons/spotted'
    EFFICIENCYRIBBONS_ASSISTTRACK = b'#ingame_gui:efficiencyRibbons/assistTrack'
    EFFICIENCYRIBBONS_ASSISTSPOT = b'#ingame_gui:efficiencyRibbons/assistSpot'
    EFFICIENCYRIBBONS_CRITS = b'#ingame_gui:efficiencyRibbons/crits'
    EFFICIENCYRIBBONS_WORLDCOLLISION = b'#ingame_gui:efficiencyRibbons/worldCollision'
    EFFICIENCYRIBBONS_RECEIVEDCRITS = b'#ingame_gui:efficiencyRibbons/receivedCrits'
    EFFICIENCYRIBBONS_RECEIVEDDAMAGE = b'#ingame_gui:efficiencyRibbons/receivedDamage'
    EFFICIENCYRIBBONS_RECEIVEDBURN = b'#ingame_gui:efficiencyRibbons/receivedBurn'
    EFFICIENCYRIBBONS_BERSERKER = b'#ingame_gui:efficiencyRibbons/berserker'
    EFFICIENCYRIBBONS_SPAWNEDBOTDMG = b'#ingame_gui:efficiencyRibbons/spawnedBotDmg'
    EFFICIENCYRIBBONS_RECEIVEDDMGBYSPAWNEDBOT = b'#ingame_gui:efficiencyRibbons/receivedDmgBySpawnedBot'
    EFFICIENCYRIBBONS_DAMAGEBYMINEFIELD = b'#ingame_gui:efficiencyRibbons/damageByMinefield'
    EFFICIENCYRIBBONS_RECEIVEDBYMINEFIELD = b'#ingame_gui:efficiencyRibbons/receivedByMinefield'
    EFFICIENCYRIBBONS_RECEIVEDBYSMOKE = b'#ingame_gui:efficiencyRibbons/receivedBySmoke'
    EFFICIENCYRIBBONS_DEALTDAMAGEBYCORRODINGSHOT = b'#ingame_gui:efficiencyRibbons/dealtDamageByCorrodingShot'
    EFFICIENCYRIBBONS_RECEIVEDBYCORRODINGSHOT = b'#ingame_gui:efficiencyRibbons/receivedByCorrodingShot'
    EFFICIENCYRIBBONS_DEALTDAMAGEBYFIRECIRCLE = b'#ingame_gui:efficiencyRibbons/dealtDamageByFireCircle'
    EFFICIENCYRIBBONS_RECEIVEDBYFIRECIRCLE = b'#ingame_gui:efficiencyRibbons/receivedByFireCircle'
    EFFICIENCYRIBBONS_DEALTDAMAGEBYCLINGBRANDER = b'#ingame_gui:efficiencyRibbons/dealtDamageByClingBrander'
    EFFICIENCYRIBBONS_RECEIVEDBYCLINGBRANDER = b'#ingame_gui:efficiencyRibbons/receivedByClingBrander'
    EFFICIENCYRIBBONS_DEALTDAMAGEBYTHUNDERSTRIKE = b'#ingame_gui:efficiencyRibbons/dealtDamageByThunderStrike'
    EFFICIENCYRIBBONS_RECEIVEDBYTHUNDERSTRIKE = b'#ingame_gui:efficiencyRibbons/receivedByThunderStrike'
    EFFICIENCYRIBBONS_RECEIVEDRAM = b'#ingame_gui:efficiencyRibbons/receivedRam'
    EFFICIENCYRIBBONS_RECEIVEDWORLDCOLLISION = b'#ingame_gui:efficiencyRibbons/receivedWorldCollision'
    EFFICIENCYRIBBONS_VEHICLERECOVERY = b'#ingame_gui:efficiencyRibbons/vehicleRecovery'
    EFFICIENCYRIBBONS_BONUSRIBBON = b'#ingame_gui:efficiencyRibbons/bonusRibbon'
    EFFICIENCYRIBBONS_STUN = b'#ingame_gui:efficiencyRibbons/stun'
    EFFICIENCYRIBBONS_ASSISTSTUN = b'#ingame_gui:efficiencyRibbons/assistStun'
    EFFICIENCYRIBBONS_DEATHZONE = b'#ingame_gui:efficiencyRibbons/deathZone'
    EFFICIENCYRIBBONS_STATICDEATHZONE = b'#ingame_gui:efficiencyRibbons/staticDeathZone'
    EFFICIENCYRIBBONS_MINEFIELDZONE = b'#ingame_gui:efficiencyRibbons/minefieldZone'
    EFFICIENCYRIBBONS_CANNONDMG = b'#ingame_gui:efficiencyRibbons/CannonDmg'
    EFFICIENCYRIBBONS_AIRSTRIKEDMG = b'#ingame_gui:efficiencyRibbons/AirstrikeDmg'
    EFFICIENCYRIBBONS_ARTILLERYDMG = b'#ingame_gui:efficiencyRibbons/ArtilleryDmg'
    EFFICIENCYRIBBONS_HEALTHADDED = b'#ingame_gui:efficiencyRibbons/healthAdded'
    EFFICIENCYRIBBONS_HEALTHSELFRECOVERED = b'#ingame_gui:efficiencyRibbons/healthSelfRecovered'
    EFFICIENCYRIBBONS_DAMAGEBYBATTLESHIP = b'#ingame_gui:efficiencyRibbons/damageByBattleship'
    EFFICIENCYRIBBONS_DAMAGEBYDESTROYER = b'#ingame_gui:efficiencyRibbons/damageByDestroyer'
    EFFICIENCYRIBBONS_ZONEBLIZZARD = b'#ingame_gui:efficiencyRibbons/zoneBlizzard'
    EFFICIENCYRIBBONS_ZONEFIRE = b'#ingame_gui:efficiencyRibbons/zoneFire'
    EFFICIENCYRIBBONS_ZONEFOG = b'#ingame_gui:efficiencyRibbons/zoneFog'
    EFFICIENCYRIBBONS_ZONERAIN = b'#ingame_gui:efficiencyRibbons/zoneRain'
    EFFICIENCYRIBBONS_ZONESANDSTORM = b'#ingame_gui:efficiencyRibbons/zoneSandstorm'
    EFFICIENCYRIBBONS_ZONESMOKE = b'#ingame_gui:efficiencyRibbons/zoneSmoke'
    EFFICIENCYRIBBONS_ZONETORNADO = b'#ingame_gui:efficiencyRibbons/zoneTornado'
    EFFICIENCYRIBBONS_FIREDAMAGEZONE = b'#ingame_gui:efficiencyRibbons/fireDamageZone'
    EFFICIENCYRIBBONS_HEROCKET = b'#ingame_gui:efficiencyRibbons/heRocket'
    EFFICIENCYRIBBONS_RECEIVEDHEROCKET = b'#ingame_gui:efficiencyRibbons/receivedHERocket'
    DAMAGELOG_SHELLTYPE_ARMOR_PIERCING = b'#ingame_gui:damageLog/shellType/ARMOR_PIERCING'
    DAMAGELOG_SHELLTYPE_HIGH_EXPLOSIVE = b'#ingame_gui:damageLog/shellType/HIGH_EXPLOSIVE'
    DAMAGELOG_SHELLTYPE_ARMOR_PIERCING_HE = b'#ingame_gui:damageLog/shellType/ARMOR_PIERCING_HE'
    DAMAGELOG_SHELLTYPE_ARMOR_PIERCING_CR = b'#ingame_gui:damageLog/shellType/ARMOR_PIERCING_CR'
    DAMAGELOG_SHELLTYPE_HOLLOW_CHARGE = b'#ingame_gui:damageLog/shellType/HOLLOW_CHARGE'
    DAMAGELOG_MULTIPLIER = b'#ingame_gui:damageLog/multiplier'
    HITMARKER_BLOCKED = b'#ingame_gui:hitMarker/blocked'
    HITMARKER_RICOCHET = b'#ingame_gui:hitMarker/ricochet'
    HITMARKER_CRITICAL = b'#ingame_gui:hitMarker/critical'
    HITMARKER_SPACEDARMORBLOCKED = b'#ingame_gui:hitMarker/spacedArmorBlocked'
    HITMARKER_MISSARMOR = b'#ingame_gui:hitMarker/missArmor'
    HITMARKER_TRACKBLOCKED = b'#ingame_gui:hitMarker/trackBlocked'
    HITMARKER_WHEELBLOCKED = b'#ingame_gui:hitMarker/wheelBlocked'
    RESPAWNVIEW_TITLE = b'#ingame_gui:respawnView/title'
    RESPAWNVIEW_ADDITIONALTIP = b'#ingame_gui:respawnView/additionalTip'
    RESPAWNVIEW_ADDITIONALTIPLIMITED = b'#ingame_gui:respawnView/additionalTipLimited'
    RESPAWNVIEW_COOLDOWNLBL = b'#ingame_gui:respawnView/cooldownLbl'
    RESPAWNVIEW_DESTROYEDLBL = b'#ingame_gui:respawnView/destroyedLbl'
    RESPAWNVIEW_DISABLEDLBL = b'#ingame_gui:respawnView/disabledLbl'
    RESPAWNVIEW_NEXTVEHICLENAME = b'#ingame_gui:respawnView/nextVehicleName'
    RESPAWNVIEW_EMPTYSLOTINFO = b'#ingame_gui:respawnView/emptySlotInfo'
    RESPAWNVIEW_EMPTYSLOTINFOTOOLTIP = b'#ingame_gui:respawnView/emptySlotInfoTooltip'
    RESPAWNVIEW_CLASSNOTAVAILABLE = b'#ingame_gui:respawnView/classNotAvailable'
    FLAGNOTIFICATION_FLAGCAPTURED = b'#ingame_gui:flagNotification/flagCaptured'
    FLAGNOTIFICATION_FLAGINBASE = b'#ingame_gui:flagNotification/flagInbase'
    FLAGNOTIFICATION_FLAGDELIVERED = b'#ingame_gui:flagNotification/flagDelivered'
    FLAGNOTIFICATION_FLAGABSORBED = b'#ingame_gui:flagNotification/flagAbsorbed'
    SCOREPANEL_SQUADLBL = b'#ingame_gui:scorePanel/squadLbl'
    SCOREPANEL_MYSQUADLBL = b'#ingame_gui:scorePanel/mySquadLbl'
    SCOREPANEL_PLAYERSCORE = b'#ingame_gui:scorePanel/playerScore'
    DYNAMICSQUAD_ALLY_ADD = b'#ingame_gui:dynamicSquad/ally/add'
    DYNAMICSQUAD_ENEMY_ADD = b'#ingame_gui:dynamicSquad/enemy/add'
    DYNAMICSQUAD_ALLY_DISABLED = b'#ingame_gui:dynamicSquad/ally/disabled'
    DYNAMICSQUAD_ENEMY_DISABLED = b'#ingame_gui:dynamicSquad/enemy/disabled'
    DYNAMICSQUAD_ALLY_WASSENT = b'#ingame_gui:dynamicSquad/ally/wasSent'
    DYNAMICSQUAD_ENEMY_WASSENT = b'#ingame_gui:dynamicSquad/enemy/wasSent'
    DYNAMICSQUAD_INVITE = b'#ingame_gui:dynamicSquad/invite'
    DYNAMICSQUAD_ALLY_RECEIVED = b'#ingame_gui:dynamicSquad/ally/received'
    DYNAMICSQUAD_ENEMY_RECEIVED = b'#ingame_gui:dynamicSquad/enemy/received'
    DYNAMICSQUAD_ALLY_ANONYMIZED_CLAN = b'#ingame_gui:dynamicSquad/ally/anonymized/clan'
    DYNAMICSQUAD_ALLY_ANONYMIZED_NOCLAN = b'#ingame_gui:dynamicSquad/ally/anonymized/noClan'
    DYNAMICSQUAD_HINT_VOIPTOGGLEKEYLEFT = b'#ingame_gui:dynamicSquad/hint/voipToggleKeyLeft'
    DYNAMICSQUAD_HINT_VOIPTOGGLEKEYRIGHT = b'#ingame_gui:dynamicSquad/hint/voipToggleKeyRight'
    AIM_ZOOM = b'#ingame_gui:aim/zoom'
    DISTANCE_METERS = b'#ingame_gui:distance/meters'
    INTUITION_TIMERANGE = b'#ingame_gui:intuition/timeRange'
    TABSTATSHINT = b'#ingame_gui:tabStatsHint'
    REPAIRPOINT_TITLE = b'#ingame_gui:repairPoint/title'
    REPAIRPOINT_UNAVAILABLE = b'#ingame_gui:repairPoint/unavailable'
    BATTLEENDWARNING_TEXT = b'#ingame_gui:battleEndWarning/text'
    DAMAGEINDICATOR_MULTIPLIER = b'#ingame_gui:damageIndicator/multiplier'
    VEHICLE_MESSAGES_DEATH_FROM_OVERTURN_SELF_SUICIDE = b'#ingame_gui:vehicle_messages/DEATH_FROM_OVERTURN_SELF_SUICIDE'
    VEHICLE_MESSAGES_DEATH_FROM_OVERTURN_ENEMY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_OVERTURN_ENEMY_SELF'
    VEHICLE_MESSAGES_DEATH_FROM_OVERTURN_ALLY_SELF = b'#ingame_gui:vehicle_messages/DEATH_FROM_OVERTURN_ALLY_SELF'
    BATTLEMESSENGER_TOXIC_BLACKLIST_ADD_IN_BLACKLIST_HEADER = b'#ingame_gui:battleMessenger/toxic/blackList/ADD_IN_BLACKLIST/header'
    BATTLEMESSENGER_TOXIC_BLACKLIST_ADD_IN_BLACKLIST_BODY = b'#ingame_gui:battleMessenger/toxic/blackList/ADD_IN_BLACKLIST/body'
    BATTLEMESSENGER_TOXIC_BLACKLIST_CANT_ADD_IN_BLACKLIST_HEADER = b'#ingame_gui:battleMessenger/toxic/blackList/CANT_ADD_IN_BLACKLIST/header'
    BATTLEMESSENGER_TOXIC_BLACKLIST_CANT_ADD_IN_BLACKLIST_BODY = b'#ingame_gui:battleMessenger/toxic/blackList/CANT_ADD_IN_BLACKLIST/body'
    BATTLEMESSENGER_TOXIC_BLACKLIST_REMOVE_FROM_BLACKLIST_HEADER = b'#ingame_gui:battleMessenger/toxic/blackList/REMOVE_FROM_BLACKLIST/header'
    BATTLEMESSENGER_TOXIC_BLACKLIST_REMOVE_FROM_BLACKLIST_BODY = b'#ingame_gui:battleMessenger/toxic/blackList/REMOVE_FROM_BLACKLIST/body'
    PLAYER_MESSAGES_DESTRUCTIBLE_DESTROYED_SELF = b'#ingame_gui:player_messages/DESTRUCTIBLE_DESTROYED_SELF'
    PLAYER_MESSAGES_DESTRUCTIBLE_DESTROYED_ALLY = b'#ingame_gui:player_messages/DESTRUCTIBLE_DESTROYED_ALLY'
    PLAYER_MESSAGES_DESTRUCTIBLE_DESTROYED_ENEMY = b'#ingame_gui:player_messages/DESTRUCTIBLE_DESTROYED_ENEMY'
    HEALTHSELFRECOVERED_HINT_PRESS = b'#ingame_gui:healthSelfRecovered/hint/press'
    HEALTHSELFRECOVERED_HINT_DESCRIPTION = b'#ingame_gui:healthSelfRecovered/hint/description'
    HEALTHSELFRECOVERED_HINT_NOBINDING = b'#ingame_gui:healthSelfRecovered/hint/noBinding'
    SIEGEMODE_HINT_PRESS = b'#ingame_gui:siegeMode/hint/press'
    SIEGEMODE_HINT_FORMODE_0 = b'#ingame_gui:siegeMode/hint/forMode/0'
    SIEGEMODE_HINT_FORMODE_1 = b'#ingame_gui:siegeMode/hint/forMode/1'
    SIEGEMODE_HINT_FORMODE_2 = b'#ingame_gui:siegeMode/hint/forMode/2'
    SIEGEMODE_HINT_FORMODE_3 = b'#ingame_gui:siegeMode/hint/forMode/3'
    SIEGEMODE_HINT_NOBINDING = b'#ingame_gui:siegeMode/hint/noBinding'
    SIEGEMODE_HINT_WHEELED = b'#ingame_gui:siegeMode/hint/wheeled'
    SIEGEMODE_HINT_TURBOSHAFTENGINE = b'#ingame_gui:siegeMode/hint/turboshaftEngine'
    SIEGEMODE_HINT_ROCKETACCELERATION = b'#ingame_gui:siegeMode/hint/rocketAcceleration'
    SIEGEMODE_HINT_RECHARGEABLENITRO = b'#ingame_gui:siegeMode/hint/rechargeableNitro'
    SIEGEMODE_HINT_SHELLPARAMSSWITCHER = b'#ingame_gui:siegeMode/hint/shellParamsSwitcher'
    SIEGEMODE_HINT_TARGETDESIGNATOR = b'#ingame_gui:siegeMode/hint/targetDesignator'
    SIEGEMODE_HINT_TWINGUN = b'#ingame_gui:siegeMode/hint/twinGun'
    SIEGEMODE_HINT_STAGEDJETBOOSTERS = b'#ingame_gui:siegeMode/hint/stagedJetBoosters'
    SIEGEMODE_HINT_WHEELEDDASH = b'#ingame_gui:siegeMode/hint/wheeledDash'
    SIEGEMODE_HINT_BUSTLEFEED = b'#ingame_gui:siegeMode/hint/bustleFeed'
    SIEGEMODE_HINT_MENACINGGAZE = b'#ingame_gui:siegeMode/hint/menacingGaze'
    EFFICIENCYRIBBONS_ENEMYSECTORCAPTURED = b'#ingame_gui:efficiencyRibbons/enemySectorCaptured'
    EFFICIENCYRIBBONS_DESTRUCTIBLEDAMAGED = b'#ingame_gui:efficiencyRibbons/destructibleDamaged'
    EFFICIENCYRIBBONS_DESTRUCTIBLEDESTROYED = b'#ingame_gui:efficiencyRibbons/destructibleDestroyed'
    EFFICIENCYRIBBONS_DESTRUCTIBLESDEFENDED = b'#ingame_gui:efficiencyRibbons/destructiblesDefended'
    EFFICIENCYRIBBONS_DEFENDERBONUS = b'#ingame_gui:efficiencyRibbons/defenderBonus'
    EFFICIENCYRIBBONS_ASSISTBYABILITY = b'#ingame_gui:efficiencyRibbons/assistByAbility'
    RECOVERY_HINT1 = b'#ingame_gui:recovery/hint1'
    RECOVERY_HINT2 = b'#ingame_gui:recovery/hint2'
    RECOVERY_COOLDOWN = b'#ingame_gui:recovery/cooldown'
    ATTACKREASON_ARTILLERYPROTECTION = b'#ingame_gui:attackReason/artilleryProtection'
    ATTACKREASON_ARTILLERY_SECTOR = b'#ingame_gui:attackReason/artillery_sector'
    ATTACKREASON_BOMBERS = b'#ingame_gui:attackReason/bombers'
    TRAJECTORYVIEW_HINT_NOBINDINGKEY = b'#ingame_gui:trajectoryView/hint/noBindingKey'
    TRAJECTORYVIEW_HINT_ALTERNATEMODELEFT = b'#ingame_gui:trajectoryView/hint/alternateModeLeft'
    TRAJECTORYVIEW_HINT_ALTERNATEMODERIGHT = b'#ingame_gui:trajectoryView/hint/alternateModeRight'
    MOBILITYRAMMINGMARK_INDICATOR = b'#ingame_gui:mobilityRammingMark/indicator'
    STUN_INDICATOR = b'#ingame_gui:stun/indicator'
    STUN_SECONDS = b'#ingame_gui:stun/seconds'
    SPOTTED_INDICATOR = b'#ingame_gui:spotted/indicator'
    SPOTTED_SECONDS = b'#ingame_gui:spotted/seconds'
    BATTLEPROGRESS_HINT_PRESS = b'#ingame_gui:battleProgress/hint/press'
    BATTLEPROGRESS_HINT_DESCRIPTION = b'#ingame_gui:battleProgress/hint/description'
    COLORSETTINGSTIPPANEL_BTNLABEL = b'#ingame_gui:colorSettingsTipPanel/btnLabel'
    REWARDWINDOW_WINHEADERTEXT = b'#ingame_gui:rewardWindow/winHeaderText'
    REWARDWINDOW_COUNTLABEL = b'#ingame_gui:rewardWindow/countLabel'
    REWARDWINDOW_BASE_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/base/subHeaderText'
    REWARDWINDOW_BASE_HEADERTEXT = b'#ingame_gui:rewardWindow/base/headerText'
    REWARDWINDOW_BASE_DESCTEXT = b'#ingame_gui:rewardWindow/base/descText'
    REWARDWINDOW_BASE_BTNLABEL = b'#ingame_gui:rewardWindow/base/btnLabel'
    REWARDWINDOW_WGCQ_CLAN_REWARD_WINHEADERTEXT = b'#ingame_gui:rewardWindow/wgcq_clan_reward/winHeaderText'
    REWARDWINDOW_WGCQ_CLAN_REWARD_HEADERTEXT = b'#ingame_gui:rewardWindow/wgcq_clan_reward/headerText'
    REWARDWINDOW_WGCQ_CLAN_REWARD_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/wgcq_clan_reward/subHeaderText'
    REWARDWINDOW_WGCQ_CLAN_REWARD_DESCTEXT = b'#ingame_gui:rewardWindow/wgcq_clan_reward/descText'
    REWARDWINDOW_WGCQ_CLAN_REWARD_BTNLABEL = b'#ingame_gui:rewardWindow/wgcq_clan_reward/btnLabel'
    REWARDWINDOW_WGCQ_CLAN_REWARD_SECONDBTNLABEL = b'#ingame_gui:rewardWindow/wgcq_clan_reward/secondBtnLabel'
    REWARDWINDOW_WGCQ_PLAYER_REWARD_WINHEADERTEXT = b'#ingame_gui:rewardWindow/wgcq_player_reward/winHeaderText'
    REWARDWINDOW_WGCQ_PLAYER_REWARD_HEADERTEXT = b'#ingame_gui:rewardWindow/wgcq_player_reward/headerText'
    REWARDWINDOW_WGCQ_PLAYER_REWARD_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/wgcq_player_reward/subHeaderText'
    REWARDWINDOW_WGCQ_PLAYER_REWARD_DESCTEXT = b'#ingame_gui:rewardWindow/wgcq_player_reward/descText'
    REWARDWINDOW_WGCQ_PLAYER_REWARD_BTNLABEL = b'#ingame_gui:rewardWindow/wgcq_player_reward/btnLabel'
    REWARDWINDOW_WGCQ_PLAYER_REWARD_SECONDBTNLABEL = b'#ingame_gui:rewardWindow/wgcq_player_reward/secondBtnLabel'
    REWARDWINDOW_TWITCH0_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch0/headerText'
    REWARDWINDOW_TWITCH0_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch0/subHeaderText'
    REWARDWINDOW_TWITCH0_DESCTEXT = b'#ingame_gui:rewardWindow/twitch0/descText'
    REWARDWINDOW_TWITCH0_BTNLABEL = b'#ingame_gui:rewardWindow/twitch0/btnLabel'
    REWARDWINDOW_TWITCH1_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch1/headerText'
    REWARDWINDOW_TWITCH1_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch1/subHeaderText'
    REWARDWINDOW_TWITCH1_DESCTEXT = b'#ingame_gui:rewardWindow/twitch1/descText'
    REWARDWINDOW_TWITCH1_BTNLABEL = b'#ingame_gui:rewardWindow/twitch1/btnLabel'
    REWARDWINDOW_TWITCH2_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch2/headerText'
    REWARDWINDOW_TWITCH2_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch2/subHeaderText'
    REWARDWINDOW_TWITCH2_DESCTEXT = b'#ingame_gui:rewardWindow/twitch2/descText'
    REWARDWINDOW_TWITCH2_BTNLABEL = b'#ingame_gui:rewardWindow/twitch2/btnLabel'
    REWARDWINDOW_TWITCH3_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch3/headerText'
    REWARDWINDOW_TWITCH3_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch3/subHeaderText'
    REWARDWINDOW_TWITCH3_DESCTEXT = b'#ingame_gui:rewardWindow/twitch3/descText'
    REWARDWINDOW_TWITCH3_BTNLABEL = b'#ingame_gui:rewardWindow/twitch3/btnLabel'
    REWARDWINDOW_TWITCH4_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch4/headerText'
    REWARDWINDOW_TWITCH4_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch4/subHeaderText'
    REWARDWINDOW_TWITCH4_DESCTEXT = b'#ingame_gui:rewardWindow/twitch4/descText'
    REWARDWINDOW_TWITCH4_BTNLABEL = b'#ingame_gui:rewardWindow/twitch4/btnLabel'
    REWARDWINDOW_TWITCH5_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch5/headerText'
    REWARDWINDOW_TWITCH5_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch5/subHeaderText'
    REWARDWINDOW_TWITCH5_DESCTEXT = b'#ingame_gui:rewardWindow/twitch5/descText'
    REWARDWINDOW_TWITCH5_BTNLABEL = b'#ingame_gui:rewardWindow/twitch5/btnLabel'
    REWARDWINDOW_TWITCH6_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch6/headerText'
    REWARDWINDOW_TWITCH6_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch6/subHeaderText'
    REWARDWINDOW_TWITCH6_DESCTEXT = b'#ingame_gui:rewardWindow/twitch6/descText'
    REWARDWINDOW_TWITCH6_BTNLABEL = b'#ingame_gui:rewardWindow/twitch6/btnLabel'
    REWARDWINDOW_TWITCH7_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch7/headerText'
    REWARDWINDOW_TWITCH7_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch7/subHeaderText'
    REWARDWINDOW_TWITCH7_DESCTEXT = b'#ingame_gui:rewardWindow/twitch7/descText'
    REWARDWINDOW_TWITCH7_BTNLABEL = b'#ingame_gui:rewardWindow/twitch7/btnLabel'
    REWARDWINDOW_TWITCH8_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch8/headerText'
    REWARDWINDOW_TWITCH8_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch8/subHeaderText'
    REWARDWINDOW_TWITCH8_DESCTEXT = b'#ingame_gui:rewardWindow/twitch8/descText'
    REWARDWINDOW_TWITCH8_BTNLABEL = b'#ingame_gui:rewardWindow/twitch8/btnLabel'
    REWARDWINDOW_TWITCH9_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch9/headerText'
    REWARDWINDOW_TWITCH9_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch9/subHeaderText'
    REWARDWINDOW_TWITCH9_DESCTEXT = b'#ingame_gui:rewardWindow/twitch9/descText'
    REWARDWINDOW_TWITCH9_BTNLABEL = b'#ingame_gui:rewardWindow/twitch9/btnLabel'
    REWARDWINDOW_TWITCH10_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch10/headerText'
    REWARDWINDOW_TWITCH10_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch10/subHeaderText'
    REWARDWINDOW_TWITCH10_DESCTEXT = b'#ingame_gui:rewardWindow/twitch10/descText'
    REWARDWINDOW_TWITCH10_BTNLABEL = b'#ingame_gui:rewardWindow/twitch10/btnLabel'
    REWARDWINDOW_TWITCH11_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch11/headerText'
    REWARDWINDOW_TWITCH11_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch11/subHeaderText'
    REWARDWINDOW_TWITCH11_DESCTEXT = b'#ingame_gui:rewardWindow/twitch11/descText'
    REWARDWINDOW_TWITCH11_BTNLABEL = b'#ingame_gui:rewardWindow/twitch11/btnLabel'
    REWARDWINDOW_TWITCH12_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch12/headerText'
    REWARDWINDOW_TWITCH12_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch12/subHeaderText'
    REWARDWINDOW_TWITCH12_DESCTEXT = b'#ingame_gui:rewardWindow/twitch12/descText'
    REWARDWINDOW_TWITCH12_BTNLABEL = b'#ingame_gui:rewardWindow/twitch12/btnLabel'
    REWARDWINDOW_TWITCH13_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch13/headerText'
    REWARDWINDOW_TWITCH13_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch13/subHeaderText'
    REWARDWINDOW_TWITCH13_DESCTEXT = b'#ingame_gui:rewardWindow/twitch13/descText'
    REWARDWINDOW_TWITCH13_BTNLABEL = b'#ingame_gui:rewardWindow/twitch13/btnLabel'
    REWARDWINDOW_TWITCH14_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch14/headerText'
    REWARDWINDOW_TWITCH14_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch14/subHeaderText'
    REWARDWINDOW_TWITCH14_DESCTEXT = b'#ingame_gui:rewardWindow/twitch14/descText'
    REWARDWINDOW_TWITCH14_BTNLABEL = b'#ingame_gui:rewardWindow/twitch14/btnLabel'
    REWARDWINDOW_TWITCH15_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch15/headerText'
    REWARDWINDOW_TWITCH15_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch15/subHeaderText'
    REWARDWINDOW_TWITCH15_DESCTEXT = b'#ingame_gui:rewardWindow/twitch15/descText'
    REWARDWINDOW_TWITCH15_BTNLABEL = b'#ingame_gui:rewardWindow/twitch15/btnLabel'
    REWARDWINDOW_TWITCH16_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch16/headerText'
    REWARDWINDOW_TWITCH16_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch16/subHeaderText'
    REWARDWINDOW_TWITCH16_DESCTEXT = b'#ingame_gui:rewardWindow/twitch16/descText'
    REWARDWINDOW_TWITCH16_BTNLABEL = b'#ingame_gui:rewardWindow/twitch16/btnLabel'
    REWARDWINDOW_TWITCH17_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch17/headerText'
    REWARDWINDOW_TWITCH17_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch17/subHeaderText'
    REWARDWINDOW_TWITCH17_DESCTEXT = b'#ingame_gui:rewardWindow/twitch17/descText'
    REWARDWINDOW_TWITCH17_BTNLABEL = b'#ingame_gui:rewardWindow/twitch17/btnLabel'
    REWARDWINDOW_TWITCH18_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch18/headerText'
    REWARDWINDOW_TWITCH18_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch18/subHeaderText'
    REWARDWINDOW_TWITCH18_DESCTEXT = b'#ingame_gui:rewardWindow/twitch18/descText'
    REWARDWINDOW_TWITCH18_BTNLABEL = b'#ingame_gui:rewardWindow/twitch18/btnLabel'
    REWARDWINDOW_TWITCH19_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch19/headerText'
    REWARDWINDOW_TWITCH19_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch19/subHeaderText'
    REWARDWINDOW_TWITCH19_DESCTEXT = b'#ingame_gui:rewardWindow/twitch19/descText'
    REWARDWINDOW_TWITCH19_BTNLABEL = b'#ingame_gui:rewardWindow/twitch19/btnLabel'
    REWARDWINDOW_TWITCH20_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch20/headerText'
    REWARDWINDOW_TWITCH20_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch20/subHeaderText'
    REWARDWINDOW_TWITCH20_DESCTEXT = b'#ingame_gui:rewardWindow/twitch20/descText'
    REWARDWINDOW_TWITCH20_BTNLABEL = b'#ingame_gui:rewardWindow/twitch20/btnLabel'
    REWARDWINDOW_TWITCH21_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch21/headerText'
    REWARDWINDOW_TWITCH21_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch21/subHeaderText'
    REWARDWINDOW_TWITCH21_DESCTEXT = b'#ingame_gui:rewardWindow/twitch21/descText'
    REWARDWINDOW_TWITCH21_BTNLABEL = b'#ingame_gui:rewardWindow/twitch21/btnLabel'
    REWARDWINDOW_TWITCH22_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch22/headerText'
    REWARDWINDOW_TWITCH22_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch22/subHeaderText'
    REWARDWINDOW_TWITCH22_DESCTEXT = b'#ingame_gui:rewardWindow/twitch22/descText'
    REWARDWINDOW_TWITCH22_BTNLABEL = b'#ingame_gui:rewardWindow/twitch22/btnLabel'
    REWARDWINDOW_TWITCH23_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch23/headerText'
    REWARDWINDOW_TWITCH23_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch23/subHeaderText'
    REWARDWINDOW_TWITCH23_DESCTEXT = b'#ingame_gui:rewardWindow/twitch23/descText'
    REWARDWINDOW_TWITCH23_BTNLABEL = b'#ingame_gui:rewardWindow/twitch23/btnLabel'
    REWARDWINDOW_TWITCH24_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch24/headerText'
    REWARDWINDOW_TWITCH24_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch24/subHeaderText'
    REWARDWINDOW_TWITCH24_DESCTEXT = b'#ingame_gui:rewardWindow/twitch24/descText'
    REWARDWINDOW_TWITCH24_BTNLABEL = b'#ingame_gui:rewardWindow/twitch24/btnLabel'
    REWARDWINDOW_TWITCH25_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch25/headerText'
    REWARDWINDOW_TWITCH25_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch25/subHeaderText'
    REWARDWINDOW_TWITCH25_DESCTEXT = b'#ingame_gui:rewardWindow/twitch25/descText'
    REWARDWINDOW_TWITCH25_BTNLABEL = b'#ingame_gui:rewardWindow/twitch25/btnLabel'
    REWARDWINDOW_TWITCH26_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch26/headerText'
    REWARDWINDOW_TWITCH26_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch26/subHeaderText'
    REWARDWINDOW_TWITCH26_DESCTEXT = b'#ingame_gui:rewardWindow/twitch26/descText'
    REWARDWINDOW_TWITCH26_BTNLABEL = b'#ingame_gui:rewardWindow/twitch26/btnLabel'
    REWARDWINDOW_TWITCH27_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch27/headerText'
    REWARDWINDOW_TWITCH27_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch27/subHeaderText'
    REWARDWINDOW_TWITCH27_DESCTEXT = b'#ingame_gui:rewardWindow/twitch27/descText'
    REWARDWINDOW_TWITCH27_BTNLABEL = b'#ingame_gui:rewardWindow/twitch27/btnLabel'
    REWARDWINDOW_TWITCH28_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch28/headerText'
    REWARDWINDOW_TWITCH28_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch28/subHeaderText'
    REWARDWINDOW_TWITCH28_DESCTEXT = b'#ingame_gui:rewardWindow/twitch28/descText'
    REWARDWINDOW_TWITCH28_BTNLABEL = b'#ingame_gui:rewardWindow/twitch28/btnLabel'
    REWARDWINDOW_TWITCH29_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch29/headerText'
    REWARDWINDOW_TWITCH29_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch29/subHeaderText'
    REWARDWINDOW_TWITCH29_DESCTEXT = b'#ingame_gui:rewardWindow/twitch29/descText'
    REWARDWINDOW_TWITCH29_BTNLABEL = b'#ingame_gui:rewardWindow/twitch29/btnLabel'
    REWARDWINDOW_TWITCH30_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch30/headerText'
    REWARDWINDOW_TWITCH30_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch30/subHeaderText'
    REWARDWINDOW_TWITCH30_DESCTEXT = b'#ingame_gui:rewardWindow/twitch30/descText'
    REWARDWINDOW_TWITCH30_BTNLABEL = b'#ingame_gui:rewardWindow/twitch30/btnLabel'
    REWARDWINDOW_TWITCH31_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch31/headerText'
    REWARDWINDOW_TWITCH31_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch31/subHeaderText'
    REWARDWINDOW_TWITCH31_DESCTEXT = b'#ingame_gui:rewardWindow/twitch31/descText'
    REWARDWINDOW_TWITCH31_BTNLABEL = b'#ingame_gui:rewardWindow/twitch31/btnLabel'
    REWARDWINDOW_TWITCH32_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch32/headerText'
    REWARDWINDOW_TWITCH32_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/twitch32/subHeaderText'
    REWARDWINDOW_TWITCH32_DESCTEXT = b'#ingame_gui:rewardWindow/twitch32/descText'
    REWARDWINDOW_TWITCH32_BTNLABEL = b'#ingame_gui:rewardWindow/twitch32/btnLabel'
    REWARDWINDOW_TWITCH33_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch33/headerText'
    REWARDWINDOW_TWITCH33_DESCTEXT = b'#ingame_gui:rewardWindow/twitch33/descText'
    REWARDWINDOW_TWITCH33_MAINREWARD_1 = b'#ingame_gui:rewardWindow/twitch33/mainReward_1'
    REWARDWINDOW_TWITCH33_MAINREWARD_2 = b'#ingame_gui:rewardWindow/twitch33/mainReward_2'
    REWARDWINDOW_TWITCH33_MAINREWARD_3 = b'#ingame_gui:rewardWindow/twitch33/mainReward_3'
    REWARDWINDOW_TWITCH33_MAINREWARD_4 = b'#ingame_gui:rewardWindow/twitch33/mainReward_4'
    REWARDWINDOW_TWITCH34_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch34/headerText'
    REWARDWINDOW_TWITCH34_DESCTEXT = b'#ingame_gui:rewardWindow/twitch34/descText'
    REWARDWINDOW_TWITCH34_MAINREWARD_1 = b'#ingame_gui:rewardWindow/twitch34/mainReward_1'
    REWARDWINDOW_TWITCH34_MAINREWARD_2 = b'#ingame_gui:rewardWindow/twitch34/mainReward_2'
    REWARDWINDOW_TWITCH34_MAINREWARD_3 = b'#ingame_gui:rewardWindow/twitch34/mainReward_3'
    REWARDWINDOW_TWITCH34_MAINREWARD_4 = b'#ingame_gui:rewardWindow/twitch34/mainReward_4'
    REWARDWINDOW_TWITCH35_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch35/headerText'
    REWARDWINDOW_TWITCH35_DESCTEXT = b'#ingame_gui:rewardWindow/twitch35/descText'
    REWARDWINDOW_TWITCH35_MAINREWARD_1 = b'#ingame_gui:rewardWindow/twitch35/mainReward_1'
    REWARDWINDOW_TWITCH35_MAINREWARD_2 = b'#ingame_gui:rewardWindow/twitch35/mainReward_2'
    REWARDWINDOW_TWITCH35_MAINREWARD_3 = b'#ingame_gui:rewardWindow/twitch35/mainReward_3'
    REWARDWINDOW_TWITCH35_MAINREWARD_4 = b'#ingame_gui:rewardWindow/twitch35/mainReward_4'
    REWARDWINDOW_TWITCH36_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch36/headerText'
    REWARDWINDOW_TWITCH36_DESCTEXT = b'#ingame_gui:rewardWindow/twitch36/descText'
    REWARDWINDOW_TWITCH36_MAINREWARD_1 = b'#ingame_gui:rewardWindow/twitch36/mainReward_1'
    REWARDWINDOW_TWITCH36_MAINREWARD_2 = b'#ingame_gui:rewardWindow/twitch36/mainReward_2'
    REWARDWINDOW_TWITCH36_MAINREWARD_3 = b'#ingame_gui:rewardWindow/twitch36/mainReward_3'
    REWARDWINDOW_TWITCH36_MAINREWARD_4 = b'#ingame_gui:rewardWindow/twitch36/mainReward_4'
    REWARDWINDOW_TWITCH37_HEADERTEXT = b'#ingame_gui:rewardWindow/twitch37/headerText'
    REWARDWINDOW_TWITCH37_DESCTEXT = b'#ingame_gui:rewardWindow/twitch37/descText'
    REWARDWINDOW_TWITCH37_MAINREWARD_1 = b'#ingame_gui:rewardWindow/twitch37/mainReward_1'
    REWARDWINDOW_TWITCH37_MAINREWARD_2 = b'#ingame_gui:rewardWindow/twitch37/mainReward_2'
    REWARDWINDOW_TWITCH37_MAINREWARD_3 = b'#ingame_gui:rewardWindow/twitch37/mainReward_3'
    REWARDWINDOW_TWITCH37_MAINREWARD_4 = b'#ingame_gui:rewardWindow/twitch37/mainReward_4'
    REWARDWINDOW_TWITCH37_BTNLABEL = b'#ingame_gui:rewardWindow/twitch37/btnLabel'
    REWARDWINDOW_LOOTBOX_WINHEADERTEXT = b'#ingame_gui:rewardWindow/lootbox/winHeaderText'
    REWARDWINDOW_LOOTBOX_HEADERTEXT = b'#ingame_gui:rewardWindow/lootbox/headerText'
    REWARDWINDOW_LOOTBOX_DESCTEXT = b'#ingame_gui:rewardWindow/lootbox/descText'
    REWARDWINDOW_LOOTBOX_ISFREEDESCTEXT = b'#ingame_gui:rewardWindow/lootbox/isFreeDescText'
    REWARDWINDOW_LOOTBOX_BTNLABEL = b'#ingame_gui:rewardWindow/lootbox/btnLabel'
    BATTLEPROGRESS_HINT_NOBINDINGKEY = b'#ingame_gui:battleProgress/hint/noBindingKey'
    HELPSCREEN_HINT_PRESS = b'#ingame_gui:helpScreen/hint/press'
    HELPSCREEN_HINT_DESCRIPTION = b'#ingame_gui:helpScreen/hint/description'
    HELPSCREEN_MAPBOX_PRESS = b'#ingame_gui:helpScreen/mapbox/press'
    HELPSCREEN_MAPBOX_DESCRIPTION = b'#ingame_gui:helpScreen/mapbox/description'
    HELPSCREEN_PILLBOX_PRESS = b'#ingame_gui:helpScreen/pillbox/press'
    HELPSCREEN_PILLBOX_DESCRIPTION_ENTER = b'#ingame_gui:helpScreen/pillbox/description/enter'
    HELPSCREEN_PILLBOX_DESCRIPTION_EXITSIEGE = b'#ingame_gui:helpScreen/pillbox/description/exitSiege'
    HELPSCREEN_PILLBOX_DESCRIPTION_EXITPILLBOX = b'#ingame_gui:helpScreen/pillbox/description/exitPillbox'
    HELPSCREEN_PILLBOX_NOBINDING = b'#ingame_gui:helpScreen/pillbox/noBinding'
    COMMANDERCAM_HINT_DESCRIPTION = b'#ingame_gui:commanderCam/hint/description'
    BATTLECOMMUNICATION_HINT_PRESS = b'#ingame_gui:battleCommunication/hint/press'
    BATTLECOMMUNICATION_HINT_DESCRIPTION = b'#ingame_gui:battleCommunication/hint/description'
    BURNOUT_HINT_ENGINEDAMAGEWARNING = b'#ingame_gui:burnout/hint/engineDamageWarning'
    BURNOUT_HINT_ENGINEDAMAGED = b'#ingame_gui:burnout/hint/engineDamaged'
    REWARDWINDOW_ANNIVERSARY_GA_WINHEADERTEXT = b'#ingame_gui:rewardWindow/anniversary_ga/winHeaderText'
    REWARDWINDOW_ANNIVERSARY_GA_HEADERTEXT = b'#ingame_gui:rewardWindow/anniversary_ga/headerText'
    REWARDWINDOW_ANNIVERSARY_GA_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/anniversary_ga/subHeaderText'
    REWARDWINDOW_ANNIVERSARY_GA_DESCTEXT = b'#ingame_gui:rewardWindow/anniversary_ga/descText'
    REWARDWINDOW_ANNIVERSARY_GA_BTNLABEL = b'#ingame_gui:rewardWindow/anniversary_ga/btnLabel'
    QUICKREPLY_HINT_PRESS = b'#ingame_gui:quickReply/hint/press'
    QUICKREPLY_HINT_TOHELP = b'#ingame_gui:quickReply/hint/toHelp'
    QUICKREPLY_HINT_TOACKNOWLEDGE = b'#ingame_gui:quickReply/hint/toAcknowledge'
    QUICKREPLY_HINT_TOTHANK = b'#ingame_gui:quickReply/hint/toThank'
    QUICKREPLY_HINT_TOCOMMEND = b'#ingame_gui:quickReply/hint/toCommend'
    REWARDWINDOW_COMMANDER_MARINA_HEADERTEXT = b'#ingame_gui:rewardWindow/commander_marina/headerText'
    REWARDWINDOW_COMMANDER_MARINA_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/commander_marina/subHeaderText'
    REWARDWINDOW_COMMANDER_MARINA_DESCTEXT = b'#ingame_gui:rewardWindow/commander_marina/descText'
    REWARDWINDOW_COMMANDER_MARINA_BTNLABEL = b'#ingame_gui:rewardWindow/commander_marina/btnLabel'
    REWARDWINDOW_COMMANDER_PATRICK_HEADERTEXT = b'#ingame_gui:rewardWindow/commander_patrick/headerText'
    REWARDWINDOW_COMMANDER_PATRICK_SUBHEADERTEXT = b'#ingame_gui:rewardWindow/commander_patrick/subHeaderText'
    REWARDWINDOW_COMMANDER_PATRICK_DESCTEXT = b'#ingame_gui:rewardWindow/commander_patrick/descText'
    REWARDWINDOW_COMMANDER_PATRICK_BTNLABEL = b'#ingame_gui:rewardWindow/commander_patrick/btnLabel'
    DAMAGEINDICATOR_FRIENDLYFIRE_NODAMAGELABEL = b'#ingame_gui:damageIndicator/friendlyFire/noDamageLabel'
    PREBATTLEMARKER_PREBATTLEMARKER_0 = b'#ingame_gui:prebattlemarker/prebattlemarker_0'
    PREBATTLEMARKER_PREBATTLEMARKER_1 = b'#ingame_gui:prebattlemarker/prebattlemarker_1'
    PREBATTLEMARKER_PREBATTLEMARKER_2 = b'#ingame_gui:prebattlemarker/prebattlemarker_2'
    PREBATTLEMARKER_PREBATTLEMARKER_3 = b'#ingame_gui:prebattlemarker/prebattlemarker_3'
    PREBATTLEMARKER_PREBATTLEMARKER_4 = b'#ingame_gui:prebattlemarker/prebattlemarker_4'
    PREBATTLEMARKER_PREBATTLEMARKER_5 = b'#ingame_gui:prebattlemarker/prebattlemarker_5'
    PREBATTLEMARKER_PREBATTLEMARKER_6 = b'#ingame_gui:prebattlemarker/prebattlemarker_6'
    PREBATTLEMARKER_PREBATTLEMARKER_7 = b'#ingame_gui:prebattlemarker/prebattlemarker_7'
    PREBATTLEMARKER_PREBATTLEMARKER_8 = b'#ingame_gui:prebattlemarker/prebattlemarker_8'
    PREBATTLEMARKER_PREBATTLEMARKER_9 = b'#ingame_gui:prebattlemarker/prebattlemarker_9'
    PREBATTLEMARKER_PREBATTLEMARKER_10 = b'#ingame_gui:prebattlemarker/prebattlemarker_10'
    PREBATTLEMARKER_PREBATTLEMARKER_11 = b'#ingame_gui:prebattlemarker/prebattlemarker_11'
    PREBATTLEMARKER_PREBATTLEMARKER_12 = b'#ingame_gui:prebattlemarker/prebattlemarker_12'
    PREBATTLEMARKER_PREBATTLEMARKER_13 = b'#ingame_gui:prebattlemarker/prebattlemarker_13'
    PREBATTLEMARKER_PREBATTLEMARKER_14 = b'#ingame_gui:prebattlemarker/prebattlemarker_14'
    PREBATTLEMARKER_PREBATTLEMARKER_15 = b'#ingame_gui:prebattlemarker/prebattlemarker_15'
    PREBATTLEMARKER_PREBATTLEMARKER_16 = b'#ingame_gui:prebattlemarker/prebattlemarker_16'
    PREBATTLEMARKER_PREBATTLEMARKER_17 = b'#ingame_gui:prebattlemarker/prebattlemarker_17'
    PREBATTLEMARKER_PREBATTLEMARKER_18 = b'#ingame_gui:prebattlemarker/prebattlemarker_18'
    PREBATTLEMARKER_PREBATTLEMARKER_19 = b'#ingame_gui:prebattlemarker/prebattlemarker_19'
    PREBATTLEMARKER_PREBATTLEMARKER_20 = b'#ingame_gui:prebattlemarker/prebattlemarker_20'
    PREBATTLEMARKER_PREBATTLEMARKER_21 = b'#ingame_gui:prebattlemarker/prebattlemarker_21'
    PREBATTLEMARKER_PREBATTLEMARKER_22 = b'#ingame_gui:prebattlemarker/prebattlemarker_22'
    PREBATTLEMARKER_PREBATTLEMARKER_23 = b'#ingame_gui:prebattlemarker/prebattlemarker_23'
    PREBATTLEMARKER_PREBATTLEMARKER_24 = b'#ingame_gui:prebattlemarker/prebattlemarker_24'
    PREBATTLEMARKER_PREBATTLEMARKER_25 = b'#ingame_gui:prebattlemarker/prebattlemarker_25'
    PREBATTLEMARKER_PREBATTLEMARKER_26 = b'#ingame_gui:prebattlemarker/prebattlemarker_26'
    PREBATTLEMARKER_PREBATTLEMARKER_27 = b'#ingame_gui:prebattlemarker/prebattlemarker_27'
    PREBATTLEMARKER_PREBATTLEMARKER_28 = b'#ingame_gui:prebattlemarker/prebattlemarker_28'
    PREBATTLEMARKER_PREBATTLEMARKER_29 = b'#ingame_gui:prebattlemarker/prebattlemarker_29'
    PREBATTLEMARKER_PREBATTLEMARKER_30 = b'#ingame_gui:prebattlemarker/prebattlemarker_30'
    PREBATTLEMARKER_PREBATTLEMARKER_31 = b'#ingame_gui:prebattlemarker/prebattlemarker_31'
    PREBATTLEMARKER_PREBATTLEMARKER_32 = b'#ingame_gui:prebattlemarker/prebattlemarker_32'
    PREBATTLEMARKER_PREBATTLEMARKER_33 = b'#ingame_gui:prebattlemarker/prebattlemarker_33'
    PREBATTLEMARKER_PREBATTLEMARKER_34 = b'#ingame_gui:prebattlemarker/prebattlemarker_34'
    PREBATTLEMARKER_PREBATTLEMARKER_35 = b'#ingame_gui:prebattlemarker/prebattlemarker_35'
    PREBATTLEMARKER_PREBATTLEMARKER_36 = b'#ingame_gui:prebattlemarker/prebattlemarker_36'
    PREBATTLEMARKER_PREBATTLEMARKER_37 = b'#ingame_gui:prebattlemarker/prebattlemarker_37'
    PREBATTLEMARKER_PREBATTLEMARKER_38 = b'#ingame_gui:prebattlemarker/prebattlemarker_38'
    PREBATTLEMARKER_PREBATTLEMARKER_39 = b'#ingame_gui:prebattlemarker/prebattlemarker_39'
    PREBATTLEMARKER_PREBATTLEMARKER_40 = b'#ingame_gui:prebattlemarker/prebattlemarker_40'
    PREBATTLEMARKER_PREBATTLEMARKER_41 = b'#ingame_gui:prebattlemarker/prebattlemarker_41'
    PREBATTLEMARKER_PREBATTLEMARKER_42 = b'#ingame_gui:prebattlemarker/prebattlemarker_42'
    PREBATTLEMARKER_PREBATTLEMARKER_43 = b'#ingame_gui:prebattlemarker/prebattlemarker_43'
    PREBATTLEMARKER_PREBATTLEMARKER_44 = b'#ingame_gui:prebattlemarker/prebattlemarker_44'
    PREBATTLEMARKER_PREBATTLEMARKER_45 = b'#ingame_gui:prebattlemarker/prebattlemarker_45'
    PREBATTLEMARKER_PREBATTLEMARKER_46 = b'#ingame_gui:prebattlemarker/prebattlemarker_46'
    PREBATTLEMARKER_PREBATTLEMARKER_47 = b'#ingame_gui:prebattlemarker/prebattlemarker_47'
    PREBATTLEMARKER_PREBATTLEMARKER_48 = b'#ingame_gui:prebattlemarker/prebattlemarker_48'
    PREBATTLEMARKER_PREBATTLEMARKER_49 = b'#ingame_gui:prebattlemarker/prebattlemarker_49'
    PREBATTLEMARKER_PREBATTLEMARKER_50 = b'#ingame_gui:prebattlemarker/prebattlemarker_50'
    PREBATTLEMARKER_PREBATTLEMARKER_51 = b'#ingame_gui:prebattlemarker/prebattlemarker_51'
    OPTDEVICERESURRECTION_ENGINE = b'#ingame_gui:optDeviceResurrection/engine'
    OPTDEVICERESURRECTION_FUELTANK = b'#ingame_gui:optDeviceResurrection/fuelTank'
    OPTDEVICERESURRECTION_AMMOBAY = b'#ingame_gui:optDeviceResurrection/ammoBay'
    LEVELPROGRESS_MAXLEVEL = b'#ingame_gui:levelProgress/maxLevel'
    PREBATTLEAMMUNITIONPANEL_HEADER = b'#ingame_gui:prebattleAmmunitionPanel/header'
    PREBATTLEAMMUNITIONPANEL_FOOTER = b'#ingame_gui:prebattleAmmunitionPanel/footer'
    PREBATTLEAMMUNITIONPANEL_WAITINFORPLAYERS = b'#ingame_gui:prebattleAmmunitionPanel/waitinForPlayers'
    PREBATTLEAMMUNITIONPANEL_LOADINGTIMER = b'#ingame_gui:prebattleAmmunitionPanel/loadingTimer'
    PREBATTLEAMMUNITIONPANEL_CURRENTSETUP = b'#ingame_gui:prebattleAmmunitionPanel/currentSetup'
    PERSONAL_RESERVES_HINT_PRESS = b'#ingame_gui:personal_reserves/hint/press'
    PERSONAL_RESERVES_HINT_DESCRIPTION = b'#ingame_gui:personal_reserves/hint/description'
    HINT_NOBINDINGKEY = b'#ingame_gui:hint/noBindingKey'
    DESTROYTIMER_LIFTOVER = b'#ingame_gui:destroyTimer/liftOver'
    DANGER_ZONE_INDICATOR = b'#ingame_gui:danger_zone/indicator'
    WARNING_ZONE_INDICATOR = b'#ingame_gui:warning_zone/indicator'
    STATUSNOTIFICATIONTIMERS_STATICDEATHZONE = b'#ingame_gui:statusNotificationTimers/staticDeathZone'
    DEVMAPS_HINT_PRESS = b'#ingame_gui:devMaps/hint/press'
    DEVMAPS_HINT_DESCRIPTION = b'#ingame_gui:devMaps/hint/description'
    DEVMAPS_MAPINFO_TEXT = b'#ingame_gui:devMaps/mapInfo/text'
    DEVMAPS_MAPINFO_INFO = b'#ingame_gui:devMaps/mapInfo/info'
    PENETRATION_HIGH = b'#ingame_gui:penetration/high'
    PENETRATION_LOW = b'#ingame_gui:penetration/low'
    BOT_ELITE = b'#ingame_gui:bot/elite'
    BOT_BOSS = b'#ingame_gui:bot/boss'
    GRILLE_STATUS_SPEEDLIMIT = b'#ingame_gui:grille/status/speedlimit'
    GRILLE_STATUS_RELOAD = b'#ingame_gui:grille/status/reload'
    BATTLEMESSENGER_W2GT_WARNING_NODATA = b'#ingame_gui:battleMessenger/w2gt/warning/noData'
    BATTLEMESSENGER_W2GT_WARNING_GETTINGDATAERROR = b'#ingame_gui:battleMessenger/w2gt/warning/gettingDataError'
    CHAT_SHORTCUTS_ENUM = (
     CHAT_SHORTCUTS_ATTENTION_TO_POSITION_GRIDINFO,
     CHAT_SHORTCUTS_ATTENTION_TO_POSITION,
     CHAT_SHORTCUTS_GOING_THERE_GRIDINFO,
     CHAT_SHORTCUTS_GOING_THERE,
     CHAT_SHORTCUTS_HELP_ME,
     CHAT_SHORTCUTS_RELOADING_GUN,
     CHAT_SHORTCUTS_RELOADING_CASSETTE,
     CHAT_SHORTCUTS_RELOADING_READY,
     CHAT_SHORTCUTS_RELOADING_READY_CASSETTE,
     CHAT_SHORTCUTS_RELOADING_UNAVAILABLE,
     CHAT_SHORTCUTS_OVERHEATED_GUN,
     CHAT_SHORTCUTS_SPG_AIM_AREA_GRIDINFO,
     CHAT_SHORTCUTS_SPG_AIM_AREA,
     CHAT_SHORTCUTS_SPG_AIM_AREA_RELOADING_GRIDINFO,
     CHAT_SHORTCUTS_SPG_AIM_AREA_RELOADING,
     CHAT_SHORTCUTS_SPG_AIM_AREA_EMPTY_GRIDINFO,
     CHAT_SHORTCUTS_ATTACK_ENEMY,
     CHAT_SHORTCUTS_ATTACKING_ENEMY,
     CHAT_SHORTCUTS_ATTACK_ENEMY_WITH_SPG,
     CHAT_SHORTCUTS_ATTACK_ENEMY_WITH_SPG_EMPTY,
     CHAT_SHORTCUTS_ATTACK_ENEMY_WITH_SPG_RELOADING,
     CHAT_SHORTCUTS_ATTENTION_TO_BASE_ATK,
     CHAT_SHORTCUTS_ATTENTION_TO_BASE_ATK_NUMBERED,
     CHAT_SHORTCUTS_ATTACKING_BASE,
     CHAT_SHORTCUTS_ATTACKING_BASE_NUMBERED,
     CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_ATK,
     CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_ATK_AUTOCOMMIT,
     CHAT_SHORTCUTS_MOVE_TO_TARGET,
     CHAT_SHORTCUTS_MOVE_TO_TARGET_AUTOCOMMIT,
     CHAT_SHORTCUTS_ATTENTION_TO_BASE_DEF,
     CHAT_SHORTCUTS_ATTENTION_TO_BASE_DEF_NUMBERED,
     CHAT_SHORTCUTS_DEFENDING_BASE,
     CHAT_SHORTCUTS_DEFENDING_BASE_NUMBERED,
     CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_DEF,
     CHAT_SHORTCUTS_ATTENTION_TO_OBJECTIVE_DEF_AUTOCOMMIT,
     CHAT_SHORTCUTS_HELP_ME_EX,
     CHAT_SHORTCUTS_SUPPORTING_ALLY,
     CHAT_SHORTCUTS_TURN_BACK,
     CHAT_SHORTCUTS_THANKS,
     CHAT_SHORTCUTS_POSITIVE,
     CHAT_SHORTCUTS_AFFIRMATIVE,
     CHAT_SHORTCUTS_NEGATIVE,
     CHAT_SHORTCUTS_ATTENTION_TO_CELL,
     CHAT_SHORTCUTS_GLOBAL_MSG_ATK_SAVE_TANKS,
     CHAT_SHORTCUTS_GLOBAL_MSG_DEF_SAVE_TANKS,
     CHAT_SHORTCUTS_GLOBAL_MSG_ATK_TIME,
     CHAT_SHORTCUTS_GLOBAL_MSG_DEF_TIME,
     CHAT_SHORTCUTS_GLOBAL_MSG_LANE_WEST,
     CHAT_SHORTCUTS_GLOBAL_MSG_LANE_CENTER,
     CHAT_SHORTCUTS_GLOBAL_MSG_LANE_EAST,
     CHAT_SHORTCUTS_GLOBAL_MSG_ATK_FOCUS_HQ,
     CHAT_SHORTCUTS_GLOBAL_MSG_DEF_FOCUS_HQ)
    CHAT_EXAMPLE_ENUM = (
     CHAT_EXAMPLE_ATTENTION_TO_BASE_DEF,
     CHAT_EXAMPLE_ATTENTION_TO_BASE_ATK,
     CHAT_EXAMPLE_GOING_THERE,
     CHAT_EXAMPLE_GLOBAL_MSG_DEF_SAVE_TANKS,
     CHAT_EXAMPLE_GLOBAL_MSG_ATK_SAVE_TANKS,
     CHAT_EXAMPLE_GLOBAL_MSG_ATK_TIME,
     CHAT_EXAMPLE_GLOBAL_MSG_DEF_TIME,
     CHAT_EXAMPLE_GLOBAL_MSG_LANE_WEST,
     CHAT_EXAMPLE_GLOBAL_MSG_LANE_CENTER,
     CHAT_EXAMPLE_GLOBAL_MSG_LANE_EAST,
     CHAT_EXAMPLE_GLOBAL_MSG_ATK_FOCUS_HQ,
     CHAT_EXAMPLE_GLOBAL_MSG_DEF_FOCUS_HQ,
     CHAT_EXAMPLE_ATTACK_ENEMY,
     CHAT_EXAMPLE_RELOADING_GUN,
     CHAT_EXAMPLE_RELOADING_CASSETTE,
     CHAT_EXAMPLE_RELOADING_READY,
     CHAT_EXAMPLE_TURN_BACK,
     CHAT_EXAMPLE_RELOADING_READY_CASSETTE,
     CHAT_EXAMPLE_RELOADING_UNAVAILABLE,
     CHAT_EXAMPLE_OVERHEATED_GUN,
     CHAT_EXAMPLE_HELP_ME,
     CHAT_EXAMPLE_HELP_ME_EX,
     CHAT_EXAMPLE_POSITIVE,
     CHAT_EXAMPLE_AFFIRMATIVE,
     CHAT_EXAMPLE_NEGATIVE,
     CHAT_EXAMPLE_THANKS,
     CHAT_EXAMPLE_ATTENTION_TO_CELL,
     CHAT_EXAMPLE_ATTACK_ENEMY_WITH_SPG,
     CHAT_EXAMPLE_SPG_AIM_AREA,
     CHAT_EXAMPLE_ATTENTION_TO_POSITION,
     CHAT_EXAMPLE_SUPPORTING_ALLY)
    EFFICIENCYRIBBONS_ENUM = (
     EFFICIENCYRIBBONS_ARMOR,
     EFFICIENCYRIBBONS_CAPTURE,
     EFFICIENCYRIBBONS_DAMAGE,
     EFFICIENCYRIBBONS_RAM,
     EFFICIENCYRIBBONS_BURN,
     EFFICIENCYRIBBONS_DEFENCE,
     EFFICIENCYRIBBONS_KILL,
     EFFICIENCYRIBBONS_SPOTTED,
     EFFICIENCYRIBBONS_ASSISTTRACK,
     EFFICIENCYRIBBONS_ASSISTSPOT,
     EFFICIENCYRIBBONS_CRITS,
     EFFICIENCYRIBBONS_WORLDCOLLISION,
     EFFICIENCYRIBBONS_RECEIVEDCRITS,
     EFFICIENCYRIBBONS_RECEIVEDDAMAGE,
     EFFICIENCYRIBBONS_RECEIVEDBURN,
     EFFICIENCYRIBBONS_BERSERKER,
     EFFICIENCYRIBBONS_SPAWNEDBOTDMG,
     EFFICIENCYRIBBONS_RECEIVEDDMGBYSPAWNEDBOT,
     EFFICIENCYRIBBONS_DAMAGEBYMINEFIELD,
     EFFICIENCYRIBBONS_RECEIVEDBYMINEFIELD,
     EFFICIENCYRIBBONS_RECEIVEDBYSMOKE,
     EFFICIENCYRIBBONS_DEALTDAMAGEBYCORRODINGSHOT,
     EFFICIENCYRIBBONS_RECEIVEDBYCORRODINGSHOT,
     EFFICIENCYRIBBONS_DEALTDAMAGEBYFIRECIRCLE,
     EFFICIENCYRIBBONS_RECEIVEDBYFIRECIRCLE,
     EFFICIENCYRIBBONS_DEALTDAMAGEBYCLINGBRANDER,
     EFFICIENCYRIBBONS_RECEIVEDBYCLINGBRANDER,
     EFFICIENCYRIBBONS_DEALTDAMAGEBYTHUNDERSTRIKE,
     EFFICIENCYRIBBONS_RECEIVEDBYTHUNDERSTRIKE,
     EFFICIENCYRIBBONS_RECEIVEDRAM,
     EFFICIENCYRIBBONS_RECEIVEDWORLDCOLLISION,
     EFFICIENCYRIBBONS_VEHICLERECOVERY,
     EFFICIENCYRIBBONS_BONUSRIBBON,
     EFFICIENCYRIBBONS_STUN,
     EFFICIENCYRIBBONS_ASSISTSTUN,
     EFFICIENCYRIBBONS_DEATHZONE,
     EFFICIENCYRIBBONS_STATICDEATHZONE,
     EFFICIENCYRIBBONS_MINEFIELDZONE,
     EFFICIENCYRIBBONS_CANNONDMG,
     EFFICIENCYRIBBONS_AIRSTRIKEDMG,
     EFFICIENCYRIBBONS_ARTILLERYDMG,
     EFFICIENCYRIBBONS_HEALTHADDED,
     EFFICIENCYRIBBONS_HEALTHSELFRECOVERED,
     EFFICIENCYRIBBONS_DAMAGEBYBATTLESHIP,
     EFFICIENCYRIBBONS_DAMAGEBYDESTROYER,
     EFFICIENCYRIBBONS_ZONEBLIZZARD,
     EFFICIENCYRIBBONS_ZONEFIRE,
     EFFICIENCYRIBBONS_ZONEFOG,
     EFFICIENCYRIBBONS_ZONERAIN,
     EFFICIENCYRIBBONS_ZONESANDSTORM,
     EFFICIENCYRIBBONS_ZONESMOKE,
     EFFICIENCYRIBBONS_ZONETORNADO,
     EFFICIENCYRIBBONS_FIREDAMAGEZONE,
     EFFICIENCYRIBBONS_HEROCKET,
     EFFICIENCYRIBBONS_RECEIVEDHEROCKET,
     EFFICIENCYRIBBONS_ENEMYSECTORCAPTURED,
     EFFICIENCYRIBBONS_DESTRUCTIBLEDAMAGED,
     EFFICIENCYRIBBONS_DESTRUCTIBLEDESTROYED,
     EFFICIENCYRIBBONS_DESTRUCTIBLESDEFENDED,
     EFFICIENCYRIBBONS_DEFENDERBONUS,
     EFFICIENCYRIBBONS_ASSISTBYABILITY)
    SIEGEMODE_HINT_FORMODE_ENUM = (
     SIEGEMODE_HINT_FORMODE_0,
     SIEGEMODE_HINT_FORMODE_1,
     SIEGEMODE_HINT_FORMODE_2,
     SIEGEMODE_HINT_FORMODE_3)
    REWARDWINDOW_ALL_HEADERTEXT_ENUM = (
     REWARDWINDOW_BASE_HEADERTEXT,
     REWARDWINDOW_WGCQ_CLAN_REWARD_HEADERTEXT,
     REWARDWINDOW_WGCQ_PLAYER_REWARD_HEADERTEXT,
     REWARDWINDOW_TWITCH0_HEADERTEXT,
     REWARDWINDOW_TWITCH1_HEADERTEXT,
     REWARDWINDOW_TWITCH2_HEADERTEXT,
     REWARDWINDOW_TWITCH3_HEADERTEXT,
     REWARDWINDOW_TWITCH4_HEADERTEXT,
     REWARDWINDOW_TWITCH5_HEADERTEXT,
     REWARDWINDOW_TWITCH6_HEADERTEXT,
     REWARDWINDOW_TWITCH7_HEADERTEXT,
     REWARDWINDOW_TWITCH8_HEADERTEXT,
     REWARDWINDOW_TWITCH9_HEADERTEXT,
     REWARDWINDOW_TWITCH10_HEADERTEXT,
     REWARDWINDOW_TWITCH11_HEADERTEXT,
     REWARDWINDOW_TWITCH12_HEADERTEXT,
     REWARDWINDOW_TWITCH13_HEADERTEXT,
     REWARDWINDOW_TWITCH14_HEADERTEXT,
     REWARDWINDOW_TWITCH15_HEADERTEXT,
     REWARDWINDOW_TWITCH16_HEADERTEXT,
     REWARDWINDOW_TWITCH17_HEADERTEXT,
     REWARDWINDOW_TWITCH18_HEADERTEXT,
     REWARDWINDOW_TWITCH19_HEADERTEXT,
     REWARDWINDOW_TWITCH20_HEADERTEXT,
     REWARDWINDOW_TWITCH21_HEADERTEXT,
     REWARDWINDOW_TWITCH22_HEADERTEXT,
     REWARDWINDOW_TWITCH23_HEADERTEXT,
     REWARDWINDOW_TWITCH24_HEADERTEXT,
     REWARDWINDOW_TWITCH25_HEADERTEXT,
     REWARDWINDOW_TWITCH26_HEADERTEXT,
     REWARDWINDOW_TWITCH27_HEADERTEXT,
     REWARDWINDOW_TWITCH28_HEADERTEXT,
     REWARDWINDOW_TWITCH29_HEADERTEXT,
     REWARDWINDOW_TWITCH30_HEADERTEXT,
     REWARDWINDOW_TWITCH31_HEADERTEXT,
     REWARDWINDOW_TWITCH32_HEADERTEXT,
     REWARDWINDOW_TWITCH33_HEADERTEXT,
     REWARDWINDOW_TWITCH34_HEADERTEXT,
     REWARDWINDOW_TWITCH35_HEADERTEXT,
     REWARDWINDOW_TWITCH36_HEADERTEXT,
     REWARDWINDOW_TWITCH37_HEADERTEXT,
     REWARDWINDOW_LOOTBOX_HEADERTEXT,
     REWARDWINDOW_ANNIVERSARY_GA_HEADERTEXT,
     REWARDWINDOW_COMMANDER_MARINA_HEADERTEXT,
     REWARDWINDOW_COMMANDER_PATRICK_HEADERTEXT)
    REWARDWINDOW_ALL_SUBHEADERTEXT_ENUM = (
     REWARDWINDOW_BASE_SUBHEADERTEXT,
     REWARDWINDOW_WGCQ_CLAN_REWARD_SUBHEADERTEXT,
     REWARDWINDOW_WGCQ_PLAYER_REWARD_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH0_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH1_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH2_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH3_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH4_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH5_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH6_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH7_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH8_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH9_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH10_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH11_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH12_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH13_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH14_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH15_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH16_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH17_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH18_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH19_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH20_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH21_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH22_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH23_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH24_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH25_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH26_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH27_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH28_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH29_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH30_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH31_SUBHEADERTEXT,
     REWARDWINDOW_TWITCH32_SUBHEADERTEXT,
     REWARDWINDOW_ANNIVERSARY_GA_SUBHEADERTEXT,
     REWARDWINDOW_COMMANDER_MARINA_SUBHEADERTEXT,
     REWARDWINDOW_COMMANDER_PATRICK_SUBHEADERTEXT)
    REWARDWINDOW_ALL_BTNLABEL_ENUM = (
     REWARDWINDOW_BASE_BTNLABEL,
     REWARDWINDOW_WGCQ_CLAN_REWARD_BTNLABEL,
     REWARDWINDOW_WGCQ_PLAYER_REWARD_BTNLABEL,
     REWARDWINDOW_TWITCH0_BTNLABEL,
     REWARDWINDOW_TWITCH1_BTNLABEL,
     REWARDWINDOW_TWITCH2_BTNLABEL,
     REWARDWINDOW_TWITCH3_BTNLABEL,
     REWARDWINDOW_TWITCH4_BTNLABEL,
     REWARDWINDOW_TWITCH5_BTNLABEL,
     REWARDWINDOW_TWITCH6_BTNLABEL,
     REWARDWINDOW_TWITCH7_BTNLABEL,
     REWARDWINDOW_TWITCH8_BTNLABEL,
     REWARDWINDOW_TWITCH9_BTNLABEL,
     REWARDWINDOW_TWITCH10_BTNLABEL,
     REWARDWINDOW_TWITCH11_BTNLABEL,
     REWARDWINDOW_TWITCH12_BTNLABEL,
     REWARDWINDOW_TWITCH13_BTNLABEL,
     REWARDWINDOW_TWITCH14_BTNLABEL,
     REWARDWINDOW_TWITCH15_BTNLABEL,
     REWARDWINDOW_TWITCH16_BTNLABEL,
     REWARDWINDOW_TWITCH17_BTNLABEL,
     REWARDWINDOW_TWITCH18_BTNLABEL,
     REWARDWINDOW_TWITCH19_BTNLABEL,
     REWARDWINDOW_TWITCH20_BTNLABEL,
     REWARDWINDOW_TWITCH21_BTNLABEL,
     REWARDWINDOW_TWITCH22_BTNLABEL,
     REWARDWINDOW_TWITCH23_BTNLABEL,
     REWARDWINDOW_TWITCH24_BTNLABEL,
     REWARDWINDOW_TWITCH25_BTNLABEL,
     REWARDWINDOW_TWITCH26_BTNLABEL,
     REWARDWINDOW_TWITCH27_BTNLABEL,
     REWARDWINDOW_TWITCH28_BTNLABEL,
     REWARDWINDOW_TWITCH29_BTNLABEL,
     REWARDWINDOW_TWITCH30_BTNLABEL,
     REWARDWINDOW_TWITCH31_BTNLABEL,
     REWARDWINDOW_TWITCH32_BTNLABEL,
     REWARDWINDOW_TWITCH37_BTNLABEL,
     REWARDWINDOW_LOOTBOX_BTNLABEL,
     REWARDWINDOW_ANNIVERSARY_GA_BTNLABEL,
     REWARDWINDOW_COMMANDER_MARINA_BTNLABEL,
     REWARDWINDOW_COMMANDER_PATRICK_BTNLABEL)
    REWARDWINDOW_ALL_DESCTEXT_ENUM = (
     REWARDWINDOW_BASE_DESCTEXT,
     REWARDWINDOW_WGCQ_CLAN_REWARD_DESCTEXT,
     REWARDWINDOW_WGCQ_PLAYER_REWARD_DESCTEXT,
     REWARDWINDOW_TWITCH0_DESCTEXT,
     REWARDWINDOW_TWITCH1_DESCTEXT,
     REWARDWINDOW_TWITCH2_DESCTEXT,
     REWARDWINDOW_TWITCH3_DESCTEXT,
     REWARDWINDOW_TWITCH4_DESCTEXT,
     REWARDWINDOW_TWITCH5_DESCTEXT,
     REWARDWINDOW_TWITCH6_DESCTEXT,
     REWARDWINDOW_TWITCH7_DESCTEXT,
     REWARDWINDOW_TWITCH8_DESCTEXT,
     REWARDWINDOW_TWITCH9_DESCTEXT,
     REWARDWINDOW_TWITCH10_DESCTEXT,
     REWARDWINDOW_TWITCH11_DESCTEXT,
     REWARDWINDOW_TWITCH12_DESCTEXT,
     REWARDWINDOW_TWITCH13_DESCTEXT,
     REWARDWINDOW_TWITCH14_DESCTEXT,
     REWARDWINDOW_TWITCH15_DESCTEXT,
     REWARDWINDOW_TWITCH16_DESCTEXT,
     REWARDWINDOW_TWITCH17_DESCTEXT,
     REWARDWINDOW_TWITCH18_DESCTEXT,
     REWARDWINDOW_TWITCH19_DESCTEXT,
     REWARDWINDOW_TWITCH20_DESCTEXT,
     REWARDWINDOW_TWITCH21_DESCTEXT,
     REWARDWINDOW_TWITCH22_DESCTEXT,
     REWARDWINDOW_TWITCH23_DESCTEXT,
     REWARDWINDOW_TWITCH24_DESCTEXT,
     REWARDWINDOW_TWITCH25_DESCTEXT,
     REWARDWINDOW_TWITCH26_DESCTEXT,
     REWARDWINDOW_TWITCH27_DESCTEXT,
     REWARDWINDOW_TWITCH28_DESCTEXT,
     REWARDWINDOW_TWITCH29_DESCTEXT,
     REWARDWINDOW_TWITCH30_DESCTEXT,
     REWARDWINDOW_TWITCH31_DESCTEXT,
     REWARDWINDOW_TWITCH32_DESCTEXT,
     REWARDWINDOW_TWITCH33_DESCTEXT,
     REWARDWINDOW_TWITCH34_DESCTEXT,
     REWARDWINDOW_TWITCH35_DESCTEXT,
     REWARDWINDOW_TWITCH36_DESCTEXT,
     REWARDWINDOW_TWITCH37_DESCTEXT,
     REWARDWINDOW_LOOTBOX_DESCTEXT,
     REWARDWINDOW_ANNIVERSARY_GA_DESCTEXT,
     REWARDWINDOW_COMMANDER_MARINA_DESCTEXT,
     REWARDWINDOW_COMMANDER_PATRICK_DESCTEXT)

    @classmethod
    def chat_shortcuts(cls, key0):
        outcome = (b'#ingame_gui:chat_shortcuts/{}').format(key0)
        if outcome not in cls.CHAT_SHORTCUTS_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome

    @classmethod
    def chat_example(cls, key0):
        outcome = (b'#ingame_gui:chat_example/{}').format(key0)
        if outcome not in cls.CHAT_EXAMPLE_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome

    @classmethod
    def efficiencyribbons(cls, key0):
        outcome = (b'#ingame_gui:efficiencyRibbons/{}').format(key0)
        if outcome not in cls.EFFICIENCYRIBBONS_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome

    @classmethod
    def siegeModeHint(cls, mode):
        outcome = (b'#ingame_gui:siegeMode/hint/forMode/{}').format(mode)
        if outcome not in cls.SIEGEMODE_HINT_FORMODE_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome

    @classmethod
    def getRewardWindowHeader(cls, eventName):
        outcome = (b'#ingame_gui:rewardWindow/{}/headerText').format(eventName)
        if outcome not in cls.REWARDWINDOW_ALL_HEADERTEXT_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome

    @classmethod
    def getRewardWindowSubHeader(cls, eventName):
        outcome = (b'#ingame_gui:rewardWindow/{}/subHeaderText').format(eventName)
        if outcome not in cls.REWARDWINDOW_ALL_SUBHEADERTEXT_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome

    @classmethod
    def getRewardWindowBtnLabel(cls, eventName):
        outcome = (b'#ingame_gui:rewardWindow/{}/btnLabel').format(eventName)
        if outcome not in cls.REWARDWINDOW_ALL_BTNLABEL_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome

    @classmethod
    def getRewardWindowDescText(cls, eventName):
        outcome = (b'#ingame_gui:rewardWindow/{}/descText').format(eventName)
        if outcome not in cls.REWARDWINDOW_ALL_DESCTEXT_ENUM:
            LOG_WARNING((b'Localization key "{}" not found').format(outcome))
            return None
        else:
            return outcome
