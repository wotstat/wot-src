from frameworks.wulf import ViewModel
from gui.impl.gen.view_models.views.battle.shared.hud_state.battle_state_model import BattleStateModel
from gui.impl.gen.view_models.views.battle.shared.hud_state.notifications_state_model import NotificationsStateModel
from gui.impl.gen.view_models.views.battle.shared.hud_state.overlays_state_model import OverlaysStateModel

class HudStateModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(HudStateModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def battle(self):
        return self._getViewModel(0)

    @staticmethod
    def getBattleType():
        return BattleStateModel

    @property
    def overlays(self):
        return self._getViewModel(1)

    @staticmethod
    def getOverlaysType():
        return OverlaysStateModel

    @property
    def notifications(self):
        return self._getViewModel(2)

    @staticmethod
    def getNotificationsType():
        return NotificationsStateModel

    def _initialize(self):
        super(HudStateModel, self)._initialize()
        self._addViewModelProperty(b'battle', BattleStateModel())
        self._addViewModelProperty(b'overlays', OverlaysStateModel())
        self._addViewModelProperty(b'notifications', NotificationsStateModel())
        return
