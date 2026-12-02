from gui.impl.gen.view_models.common.missions.bonuses.icon_bonus_model import IconBonusModel

class HoToyIconBonusModel(IconBonusModel):
    __slots__ = ()

    def __init__(self, properties=12, commands=0):
        super(HoToyIconBonusModel, self).__init__(properties=properties, commands=commands)
        return

    def getBigIcon(self):
        return self._getString(9)

    def setBigIcon(self, value):
        self._setString(9, value)
        return

    def getToyID(self):
        return self._getNumber(10)

    def setToyID(self, value):
        self._setNumber(10, value)
        return

    def getIsNew(self):
        return self._getBool(11)

    def setIsNew(self, value):
        self._setBool(11, value)
        return

    def _initialize(self):
        super(HoToyIconBonusModel, self)._initialize()
        self._addStringProperty(b'bigIcon', b'')
        self._addNumberProperty(b'toyID', 0)
        self._addBoolProperty(b'isNew', False)
        return
