from frameworks.wulf import Array, ViewModel
from battle_modifiers.gui.impl.gen.view_models.views.lobby.feature.modifier_model import ModifierModel
from battle_modifiers.gui.impl.gen.view_models.views.lobby.tooltips.modifiers_group_model import ModifiersGroupModel

class ModifiersDomainTooltipViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=3, commands=0):
        super(ModifiersDomainTooltipViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getModifiersDomain(self):
        return self._getString(0)

    def setModifiersDomain(self, value):
        self._setString(0, value)
        return

    def getModifiers(self):
        return self._getArray(1)

    def setModifiers(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getModifiersType():
        return ModifierModel

    def getModifiersGroups(self):
        return self._getArray(2)

    def setModifiersGroups(self, value):
        self._setArray(2, value)
        return

    @staticmethod
    def getModifiersGroupsType():
        return ModifiersGroupModel

    def _initialize(self):
        super(ModifiersDomainTooltipViewModel, self)._initialize()
        self._addStringProperty(b'modifiersDomain', b'')
        self._addArrayProperty(b'modifiers', Array())
        self._addArrayProperty(b'modifiersGroups', Array())
        return
