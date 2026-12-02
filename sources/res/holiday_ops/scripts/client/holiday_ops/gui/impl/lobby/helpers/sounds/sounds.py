from __future__ import absolute_import
import WWISE
from helpers import dependency
from holiday_ops.skeletons.game_control import IHolidayOpsController
from shared_utils import CONST_CONTAINER
from gui.sounds.filters import States, StatesGroup
from sound_gui_manager import CommonSoundSpaceSettings

class HolidayOpsSoundVars(CONST_CONTAINER):
    RTPC_LEVEL_ATMOSPHERE = b'RTPC_ext_newyear_level_atmosphere'
    STATE_NEWYEAR_PLACE = b'STATE_ext_hangar_newyear_place'


class HolidayOpsSoundStates(CONST_CONTAINER):
    HANGAR = b'STATE_ext_hangar_newyear_place_hangar'
    REWARDS_LEVELS = b'STATE_ext_hangar_newyear_place_rewards_levels'
    MARKETPLACE = b'STATE_ext_hangar_newyear_place_collections'
    FRIENDS = b'STATE_ext_hangar_newyear_place_friends'
    TOYS = b'STATE_ext_hangar_newyear_place_toys'
    TREE = b'STATE_ext_hangar_newyear_place_glade_tree'
    FAIR = b'STATE_ext_hangar_newyear_place_glade_kitchen'
    SNOWTANK = b'STATE_ext_hangar_newyear_place_glade_snowtank'
    CELEBRITY = b'STATE_ext_hangar_newyear_place_celeb'
    RESOURCES = b'STATE_ext_hangar_newyear_place_glade_resources'
    UNDER_SPACE = b'STATE_ext_hangar_newyear_place_hangar'
    HANGAR_VENDOR = b'STATE_ext_hangar_newyear_vendor'
    HANGAR_VENDOR_MAIN = b'STATE_ext_hangar_newyear_vendor_main'
    HANGAR_VENDOR_SHOP = b'STATE_ext_hangar_newyear_vendor_shop'
    HANGAR_VENDOR_ANIM = b'STATE_ext_hangar_newyear_anim'
    HANGAR_VENDOR_ANIM_ON = b'STATE_ext_hangar_newyear_anim_on'
    HANGAR_VENDOR_ANIM_OFF = b'STATE_ext_hangar_newyear_anim_off'
    STATE_CELEBRITY = b'STATE_ext_hangar_newyear_celeb'
    CHALLENGE = b'STATE_ext_hangar_newyear_celeb_main'
    CELEBRITY_A = b'STATE_ext_hangar_newyear_celeb_01'
    SACK_OWNER = b'STATE_ext_hangar_newyear_celeb_dog'
    CELEBRITY_HQ = b'STATE_ext_hangar_newyear_celeb_hq'
    FRIEND_HANGAR = b'STATE_ext_hangar_newyear_friends_visit'
    FRIEND_HANGAR_ENTER = b'STATE_ext_hangar_newyear_friends_visit_on'
    FRIEND_HANGAR_EXIT = b'STATE_ext_hangar_newyear_friends_visit_off'
    STATE_OVERLAY_HANGAR_GENERAL = b'STATE_overlay_hangar_general'
    STATE_OVERLAY_HANGAR_GENERAL_ON = b'STATE_overlay_hangar_general_on'
    STATE_OVERLAY_HANGAR_GENERAL_OFF = b'STATE_overlay_hangar_general_off'


class HolidayOpsSoundEvents(CONST_CONTAINER):
    TAB_BAR_CLICK = b'hangar_newyear_hud_upper_click'
    SIDE_BAR_CLICK = b'hangar_newyear_hud_side_click'
    TREE = b'hangar_newyear_tree_enter'
    TREE_EXIT = b'hangar_newyear_tree_exit'
    FAIR = b'hangar_newyear_kitchen_enter'
    FAIR_EXIT = b'hangar_newyear_kitchen_exit'
    SNOWTANK = b'hangar_newyear_snowtank_enter'
    SNOWTANK_EXIT = b'hangar_newyear_snowtank_exit'
    GLADE = b'hangar_newyear_glade_enter'
    GLADE_EXIT = b'hangar_newyear_glade_exit'
    TOYS = b'hangar_newyear_toys_enter'
    TOYS_EXIT = b'hangar_newyear_toys_exit'
    RESOURCES = b'hangar_newyear_resources_enter'
    RESOURCES_EXIT = b'hangar_newyear_resources_exit'
    MARKETPLACE = b'hangar_newyear_shop_enter'
    MARKETPLACE_EXIT = b'hangar_newyear_shop_exit'
    UNDER_SPACE = b'hangar_newyear_overview_enter'
    UNDER_SPACE_EXIT = b'hangar_newyear_overview_exit'
    ALBUM_SELECT_2018 = b'hangar_newyear_album_select_2018_enter'
    ALBUM_SELECT_2018_EXIT = b'hangar_newyear_album_select_2018_exit'
    ALBUM_SELECT_2019 = b'hangar_newyear_album_select_2019_enter'
    ALBUM_SELECT_2019_EXIT = b'hangar_newyear_album_select_2019_exit'
    ALBUM_SELECT_2020 = b'hangar_newyear_album_select_2020_enter'
    ALBUM_SELECT_2020_EXIT = b'hangar_newyear_album_select_2020_exit'
    ALBUM_SELECT_2021 = b'hangar_newyear_album_select_2021_enter'
    ALBUM_SELECT_2021_EXIT = b'hangar_newyear_album_select_2021_exit'
    ALBUM_SELECT_2022 = b'hangar_newyear_album_select_2022_enter'
    ALBUM_SELECT_2022_EXIT = b'hangar_newyear_album_select_2022_exit'
    ALBUM_SELECT_2023 = b'hangar_newyear_album_select_2023_enter'
    ALBUM_SELECT_2023_EXIT = b'hangar_newyear_album_select_2023_exit'
    REWARDS_LEVELS = b'hangar_newyear_rewards_atmosphere_enter'
    REWARDS_LEVELS_EXIT = b'hangar_newyear_rewards_atmosphere_exit'
    ADD_TOY_TREE = b'hangar_newyear_add_toy_tree'
    ADD_TOY_TREE_DOWN = b'hangar_newyear_add_toy_tree_down'
    ADD_TOY_SNOWTANK = b'hangar_newyear_add_toy_snowtank'
    ADD_TOY_SNOWTANK_LIGHT = b'hangar_newyear_add_toy_snowtank_light'
    ADD_TOY_KITCHEN_TABLE = b'hangar_newyear_add_toy_kitchen_table'
    ADD_TOY_KITCHEN_BBQ = b'hangar_newyear_add_toy_kitchen_BBQ'
    ADD_TOY_KITCHEN_ATTRACTION = b'hangar_newyear_add_toy_kitchen_attraction'
    ADD_TOY_BIG_GARLANDS = b'hangar_newyear_add_toy_kitchen_decor'
    ADD_COLOR_FIR = b'hangar_newyear_tree_color_set'
    REMOVE_TOY_EFFECT_SMALL = b'hangar_newyear_add_toy_effect_small'
    REMOVE_TOY_EFFECT_EXPL = b'hangar_newyear_add_toy_effect_expl'
    REMOVE_TOY_EFFECT_CIRCLE = b'hangar_newyear_add_toy_effect_circle'
    REMOVE_COLOR_FIR = b'hangar_newyear_tree_color_reset'
    REMOVE_SACK_OWNER_EFFECT = b'hangar_newyear_level_post_down'
    TRANSITION_TREE = b'hangar_newyear_transition_tree'
    TRANSITION_INSTALLATION = b'hangar_newyear_transition_snowtank'
    TRANSITION_FAIR = b'hangar_newyear_transition_kitchen'
    TRANSITION_CELEBRITY = b'hangar_newyear_transition_celeb'
    TRANSITION_RESOURCES = b'hangar_newyear_transition_resources'
    ENTER_CUSTOM = b'hangar_newyear_enter_custome'
    CELEBRITY = b'hangar_newyear_celeb_enter'
    CELEBRITY_EXIT = b'hangar_newyear_celeb_exit'
    CELEBRITY_SCREEN_REWARD = b'hangar_newyear_celeb_screen_reward'
    CELEBRITY_SCREEN_REWARD_EXIT = b'hangar_newyear_celeb_screen_reward_exit'
    CHALLENGE = b'hangar_newyear_celeb_challenge_enter'
    CHALLENGE_EXIT = b'hangar_newyear_celeb_challenge_exit'
    CELEBRITY_A = b'hangar_newyear_celeb_01_enter'
    CELEBRITY_A_EXIT = b'hangar_newyear_celeb_01_exit'
    CELEBRITY_CAT = b'hangar_newyear_celeb_cat_enter'
    CELEBRITY_CAT_EXIT = b'hangar_newyear_celeb_cat_exit'
    SACK_OWNER = b'hangar_newyear_celeb_dog_enter'
    SACK_OWNER_EXIT = b'hangar_newyear_celeb_dog_exit'
    CELEBRITY_HQ = b'hangar_newyear_celeb_hq_enter'
    CELEBRITY_HQ_EXIT = b'hangar_newyear_celeb_hq_exit'
    FRIENDS = b'hangar_newyear_friends_enter'
    FRIENDS_EXIT = b'hangar_newyear_friends_exit'
    GIFT_MACHINE_SWITCH = b'hangar_newyear_vendor_switch'
    GIFT_MACHINE_DEFAULT_TRANSITION = b'hangar_newyear_transition_default'
    TUTORIAL_START = b'hangar_newyear_intro'
    CITY_NAME_SELECTING_ENTER = b'gui_gift_system_newyear_reward_start'
    CHANGE_CITY_NAME = b'gui_gift_system_newyear_text_change'
    FRIEND_HANGAR_ENTER = b'hangar_newyear_friends_visit_enter'
    FRIEND_HANGAR_EXIT = b'hangar_newyear_friends_visit_exit'


class HolidayOpsSoundConfigKeys(CONST_CONTAINER):
    ENTRANCE_EVENT = b'entranceEvent'
    EXIT_EVENT = b'exitEvent'
    STATE_VALUE = b'stateValue'
    STATE_GROUP = b'stateGroup'


HO_MAIN_VIEW_SOUND_SPACE = CommonSoundSpaceSettings(name=b'new_year_main_view', entranceStates={(StatesGroup.HANGAR_PLACE): (States.HANGAR_PLACE_GARAGE), 
   (StatesGroup.HANGAR_FILTERED): (States.HANGAR_FILTERED_OFF)}, exitStates={}, persistentSounds=(), stoppableSounds=(), priorities=(), autoStart=True, enterEvent=b'', exitEvent=b'')

class HolidayOpsSoundsManager(object):
    _hoController = dependency.descriptor(IHolidayOpsController)

    def __init__(self, viewSoundConfig):
        self.__soundsConfig = viewSoundConfig
        return

    @classmethod
    def playEvent(cls, eventName):
        if cls._hoController.isEnabled():
            WWISE.WW_eventGlobal(eventName)
        return

    @classmethod
    def setRTPC(cls, name, value):
        if cls._hoController.isEnabled():
            WWISE.WW_setRTCPGlobal(name, value)
        return

    @classmethod
    def setState(cls, state, value):
        if cls._hoController.isEnabled():
            WWISE.WW_setState(state, value)
        return

    @classmethod
    def setSwitch(cls, group, switch):
        if cls._hoController.isEnabled():
            WWISE.WW_setSwitch(group, switch)
        return

    def onEnterView(self):
        self.__playEvent(HolidayOpsSoundConfigKeys.ENTRANCE_EVENT)
        self.setEnterViewState()
        return

    def onExitView(self):
        self.__playEvent(HolidayOpsSoundConfigKeys.EXIT_EVENT)
        return

    def clear(self):
        self.__soundsConfig = {}
        return

    def setEnterViewState(self):
        stateValue = self.__getValueByKey(HolidayOpsSoundConfigKeys.STATE_VALUE)
        if stateValue:
            self.setState(self.__getCustomStateGroup(), stateValue)
        return

    @classmethod
    def setHangarFilteredState(cls, on):
        state = States.HANGAR_FILTERED_ON if on else States.HANGAR_FILTERED_OFF
        cls.setState(StatesGroup.HANGAR_FILTERED, state)
        return

    @classmethod
    def setGiftMachineState(cls, isShop):
        state = HolidayOpsSoundStates.HANGAR_VENDOR_SHOP if isShop else HolidayOpsSoundStates.HANGAR_VENDOR_MAIN
        cls.setState(HolidayOpsSoundStates.HANGAR_VENDOR, state)
        return

    @classmethod
    def setGiftMachineAnimState(cls, on):
        state = HolidayOpsSoundStates.HANGAR_VENDOR_ANIM_ON if on else HolidayOpsSoundStates.HANGAR_VENDOR_ANIM_OFF
        cls.setState(HolidayOpsSoundStates.HANGAR_VENDOR_ANIM, state)
        return

    @classmethod
    def setHangarPlaceFriends(cls):
        cls.setState(HolidayOpsSoundVars.STATE_NEWYEAR_PLACE, HolidayOpsSoundStates.FRIENDS)
        return

    @classmethod
    def setFriendHangarState(cls, on):
        if on:
            cls.setState(HolidayOpsSoundStates.FRIEND_HANGAR, HolidayOpsSoundStates.FRIEND_HANGAR_ENTER)
            cls.playEvent(HolidayOpsSoundEvents.FRIEND_HANGAR_ENTER)
        else:
            cls.playEvent(HolidayOpsSoundEvents.FRIEND_HANGAR_EXIT)
            cls.setState(HolidayOpsSoundStates.FRIEND_HANGAR, HolidayOpsSoundStates.FRIEND_HANGAR_EXIT)
        return

    @classmethod
    def setOverlayState(cls, on):
        if on:
            cls.setState(HolidayOpsSoundStates.STATE_OVERLAY_HANGAR_GENERAL, HolidayOpsSoundStates.STATE_OVERLAY_HANGAR_GENERAL_ON)
        else:
            cls.setState(HolidayOpsSoundStates.STATE_OVERLAY_HANGAR_GENERAL, HolidayOpsSoundStates.STATE_OVERLAY_HANGAR_GENERAL_OFF)
        return

    def __playEvent(self, eventKey):
        eventName = self.__getValueByKey(eventKey)
        if eventName:
            self.playEvent(eventName)
        return

    def __getCustomStateGroup(self):
        stateGroup = self.__getValueByKey(HolidayOpsSoundConfigKeys.STATE_GROUP)
        if stateGroup is not None:
            return stateGroup
        else:
            return HolidayOpsSoundVars.STATE_NEWYEAR_PLACE

    def __getValueByKey(self, keyName):
        value = self.__soundsConfig.get(keyName)
        if callable(value):
            return value()
        return value
