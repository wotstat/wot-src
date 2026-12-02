from __future__ import absolute_import
from gui.shared.event_bus import SharedEvent
from gui.shared.events import HasCtxEvent

class HolidayOpsEvent(HasCtxEvent):
    SWITCH_HOLIDAY_OPS_VIEW = b'switchHolidayOpsView'


class SackOwnerEvent(SharedEvent):
    SACK_OWNER_PAGE_VISITED = b'sackOwnerPageVisited'
    TO_HANGAR = b'toHangar'
    START_PURCHASE = b'startPurchase'
    END_PURCHASE = b'endPurchase'


class CelebrityAnimationEvent(HasCtxEvent):
    ANIMATION_VIEW_CLOSED = b'animationViewClosed'
    CLOSE_ANIMATION_VIEW = b'closeAnimationView'


class CelebrityStoriesEvent(HasCtxEvent):
    STORIES_VIEW_CLOSED = b'storiesViewClosed'


class MarketPlaceRewardEvent(HasCtxEvent):
    ON_VEHICLE_APPEARANCE_RESET = b'onVehicleAppearanceReset'


class GladeVisibilityEvent(HasCtxEvent):
    START_FADE_IN = b'startFadeIn'
    END_FADE_IN = b'endFadeIn'
    START_FADE_OUT = b'startFadeOut'
    END_FADE_OUT = b'endFadeOut'
    GLADE_FINALIZE = b'gladeFinalize'


class ResourcesConverterPopup(SharedEvent):
    SHOW = b'ResourcesConverterPopup/show'
    HIDE = b'ResourcesConverterPopup/hide'


class ResourcesEvent(HasCtxEvent):
    RESOURCE_COLLECTED = b'resourceCollected'
    FRIEND_RESOURCE_COLLECTED = b'friendResourceCollected'


class LevelUpAnimation(HasCtxEvent):
    START = b'start'
    END = b'end'
    CHANGED_VIEW = b'changedView'


class InitialNotificationEvent(SharedEvent):
    INITIAL_NOTIFICATION_SHOWN = b'initialNotificationShown'


class ObjectHoverEvent(HasCtxEvent):
    HOVER_IN = b'hoverIn'
    HOVER_OUT = b'hoverOut'
