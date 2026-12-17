from gui.impl.gen.view_models.views.lobby.hangar.user_missions_widget_model import UserMissionsWidgetModel

class Comp7UserMissionsWidgetModel(UserMissionsWidgetModel):
    __slots__ = ()

    def __init__(self, properties=5, commands=1):
        super(Comp7UserMissionsWidgetModel, self).__init__(properties=properties, commands=commands)
        return

    def getIsSeasonEnd(self):
        return self._getBool(4)

    def setIsSeasonEnd(self, value):
        self._setBool(4, value)
        return

    def _initialize(self):
        super(Comp7UserMissionsWidgetModel, self)._initialize()
        self._addBoolProperty(b'isSeasonEnd', False)
        return
