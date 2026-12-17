from frameworks.wulf import Array, ViewModel
from hot_n_cold.gui.impl.gen.view_models.views.lobby.tooltips.hot_n_cold_modifier_value_model import HotNColdModifierValueModel

class HotNColdModifierRowModel(ViewModel):
    __slots__ = ()
    TURRET_TRAVERSE = b'turretTraverse'
    TOP_SPEED = b'topSpeed'
    GUN_LOADING = b'gunLoading'
    TRAVERSE = b'traverse'
    SHELL_DAMAGE = b'shellDamage'
    ENGINE_POWER = b'enginePower'
    DISPERSION = b'dispersion'
    SHELL_VELOCITY = b'shellVelocity'
    RAMMING_DAMAGE = b'rammingDamage'
    SHELL_PENETRATION = b'shellPenetration'
    LIFE_STEAL = b'lifeSteal'

    def __init__(self, properties=2, commands=0):
        super(HotNColdModifierRowModel, self).__init__(properties=properties, commands=commands)
        return

    def getName(self):
        return self._getString(0)

    def setName(self, value):
        self._setString(0, value)
        return

    def getValues(self):
        return self._getArray(1)

    def setValues(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getValuesType():
        return HotNColdModifierValueModel

    def _initialize(self):
        super(HotNColdModifierRowModel, self)._initialize()
        self._addStringProperty(b'name', b'')
        self._addArrayProperty(b'values', Array())
        return
