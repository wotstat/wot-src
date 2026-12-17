from enum import Enum
from frameworks.wulf import Array, ViewModel
from gui.impl.gen.view_models.views.battle.shared.timer_model import TimerModel
from gui.impl.gen.view_models.views.battle.vehicle_mechanics.menacing_gaze.menacing_gaze_buff_model import MenacingGazeBuffModel

class MarkState(Enum):
    NOT_MARKED = b'notMarked'
    INCREASE = b'increase'
    DECREASE_DELAY = b'decreaseDelay'
    DECREASE = b'decrease'
    FULL = b'full'


class MenacingGazeProgressModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=7, commands=0):
        super(MenacingGazeProgressModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def timer(self):
        return self._getViewModel(0)

    @staticmethod
    def getTimerType():
        return TimerModel

    def getState(self):
        return MarkState(self._getString(1))

    def setState(self, value):
        self._setString(1, value.value)
        return

    def getStage(self):
        return self._getNumber(2)

    def setStage(self, value):
        self._setNumber(2, value)
        return

    def getStagesTotal(self):
        return self._getNumber(3)

    def setStagesTotal(self, value):
        self._setNumber(3, value)
        return

    def getTargetId(self):
        return self._getNumber(4)

    def setTargetId(self, value):
        self._setNumber(4, value)
        return

    def getProgress(self):
        return self._getReal(5)

    def setProgress(self, value):
        self._setReal(5, value)
        return

    def getBuffs(self):
        return self._getArray(6)

    def setBuffs(self, value):
        self._setArray(6, value)
        return

    @staticmethod
    def getBuffsType():
        return MenacingGazeBuffModel

    def _initialize(self):
        super(MenacingGazeProgressModel, self)._initialize()
        self._addViewModelProperty(b'timer', TimerModel())
        self._addStringProperty(b'state', MarkState.NOT_MARKED.value)
        self._addNumberProperty(b'stage', 0)
        self._addNumberProperty(b'stagesTotal', 0)
        self._addNumberProperty(b'targetId', 0)
        self._addRealProperty(b'progress', 0.0)
        self._addArrayProperty(b'buffs', Array())
        return
