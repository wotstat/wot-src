from frameworks.wulf import Array, ViewModel
from one_time_gift.gui.impl.gen.view_models.views.lobby.nation_view_model import NationViewModel

class BranchSelectionViewModel(ViewModel):
    __slots__ = (b'onConfirm', b'onClose', b'onShowInfo')

    def __init__(self, properties=3, commands=3):
        super(BranchSelectionViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getBranches(self):
        return self._getArray(0)

    def setBranches(self, value):
        self._setArray(0, value)
        return

    @staticmethod
    def getBranchesType():
        return NationViewModel

    def getSelectionStep(self):
        return self._getNumber(1)

    def setSelectionStep(self, value):
        self._setNumber(1, value)
        return

    def getMaxSelectionSteps(self):
        return self._getNumber(2)

    def setMaxSelectionSteps(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(BranchSelectionViewModel, self)._initialize()
        self._addArrayProperty(b'branches', Array())
        self._addNumberProperty(b'selectionStep', 1)
        self._addNumberProperty(b'maxSelectionSteps', 1)
        self.onConfirm = self._addCommand(b'onConfirm')
        self.onClose = self._addCommand(b'onClose')
        self.onShowInfo = self._addCommand(b'onShowInfo')
        return
