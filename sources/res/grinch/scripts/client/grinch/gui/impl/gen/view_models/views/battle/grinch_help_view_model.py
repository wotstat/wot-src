from enum import Enum
from frameworks.wulf import ViewModel

class MapTypeEnum(Enum):
    GIFTDEFEND = b'227_gift_defend'
    LASTGIFTSTANDING = b'229_last_gift_standing_improved'


class GrinchHelpViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=1, commands=0):
        super(GrinchHelpViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getType(self):
        return MapTypeEnum(self._getString(0))

    def setType(self, value):
        self._setString(0, value.value)
        return

    def _initialize(self):
        super(GrinchHelpViewModel, self)._initialize()
        self._addStringProperty(b'type', MapTypeEnum.GIFTDEFEND.value)
        return
