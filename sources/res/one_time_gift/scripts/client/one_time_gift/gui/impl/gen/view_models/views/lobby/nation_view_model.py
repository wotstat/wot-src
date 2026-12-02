from frameworks.wulf import Array, ViewModel
from one_time_gift.gui.impl.gen.view_models.views.lobby.branch_view_model import BranchViewModel

class NationViewModel(ViewModel):
    __slots__ = ()

    def __init__(self, properties=2, commands=0):
        super(NationViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getNation(self):
        return self._getString(0)

    def setNation(self, value):
        self._setString(0, value)
        return

    def getBranches(self):
        return self._getArray(1)

    def setBranches(self, value):
        self._setArray(1, value)
        return

    @staticmethod
    def getBranchesType():
        return BranchViewModel

    def _initialize(self):
        super(NationViewModel, self)._initialize()
        self._addStringProperty(b'nation', b'')
        self._addArrayProperty(b'branches', Array())
        return
