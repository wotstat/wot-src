from gui.impl.gen.view_models.views.lobby.user_missions.widget.event_banner_model import EventBannerModel

class HoHangarBannerModel(EventBannerModel):
    __slots__ = (b'onClick',)
    PATH = b'coui://holiday_ops/gui/gameface/_dist/production/mono/plugins/holiday_ops/umg_banner/umg_banner.js'

    def __init__(self, properties=22, commands=1):
        super(HoHangarBannerModel, self).__init__(properties=properties, commands=commands)
        return

    def getPosition(self):
        return self._getNumber(17)

    def setPosition(self, value):
        self._setNumber(17, value)
        return

    def getLevel(self):
        return self._getNumber(18)

    def setLevel(self, value):
        self._setNumber(18, value)
        return

    def getCurrentPoints(self):
        return self._getNumber(19)

    def setCurrentPoints(self, value):
        self._setNumber(19, value)
        return

    def getMaxPoints(self):
        return self._getNumber(20)

    def setMaxPoints(self, value):
        self._setNumber(20, value)
        return

    def getIsRomanNumbersAllowed(self):
        return self._getBool(21)

    def setIsRomanNumbersAllowed(self, value):
        self._setBool(21, value)
        return

    def _initialize(self):
        super(HoHangarBannerModel, self)._initialize()
        self._addNumberProperty(b'position', 0)
        self._addNumberProperty(b'level', 1)
        self._addNumberProperty(b'currentPoints', 0)
        self._addNumberProperty(b'maxPoints', 1)
        self._addBoolProperty(b'isRomanNumbersAllowed', False)
        self.onClick = self._addCommand(b'onClick')
        return
