from __future__ import absolute_import
from gui.shared.events import HasCtxEvent

class BattleCarouselEvent(HasCtxEvent):
    CURSOR_OVER_SCENE = b'onCursorOverScene'
    MOUSE_MOVE = b'onMouseMove'
    DRAG_STATE_CHANGE = b'onDragStateChange'
    UPDATE_CAROUSEL_HEIGHT = b'onCarouselHeightChange'
    FILTER_IN_FOCUS = b'onFilterInFocus'
    FILTER_OUT_OF_FOCUS = b'onFilterOutOfFocus'
