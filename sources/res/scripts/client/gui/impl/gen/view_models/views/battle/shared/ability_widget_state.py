from enum import Enum
from frameworks.wulf import ViewModel

class State(Enum):
    PRE_BATTLE = b'preBattle'
    NOT_READY = b'notReady'
    READY = b'ready'
    COOLDOWN = b'cooldown'
    DISABLED = b'disabled'
    DEPLOYING = b'deploying'


class AbilityWidgetState(ViewModel):
    __slots__ = ()

    def __init__(self, properties=0, commands=0):
        super(AbilityWidgetState, self).__init__(properties=properties, commands=commands)
        return

    def _initialize(self):
        super(AbilityWidgetState, self)._initialize()
        return
