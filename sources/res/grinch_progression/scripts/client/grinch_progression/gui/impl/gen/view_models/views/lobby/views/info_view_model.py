from frameworks.wulf import ViewModel
from gui.impl.gen.view_models.common.region_model import RegionModel

class InfoViewModel(ViewModel):
    __slots__ = (b'onVideoClick', b'onClose', b'onShowAboutEvent', b'onViewLoaded')

    def __init__(self, properties=3, commands=4):
        super(InfoViewModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def region(self):
        return self._getViewModel(0)

    @staticmethod
    def getRegionType():
        return RegionModel

    def getEventStartDate(self):
        return self._getNumber(1)

    def setEventStartDate(self, value):
        self._setNumber(1, value)
        return

    def getEventEndDate(self):
        return self._getNumber(2)

    def setEventEndDate(self, value):
        self._setNumber(2, value)
        return

    def _initialize(self):
        super(InfoViewModel, self)._initialize()
        self._addViewModelProperty(b'region', RegionModel())
        self._addNumberProperty(b'eventStartDate', 0)
        self._addNumberProperty(b'eventEndDate', 0)
        self.onVideoClick = self._addCommand(b'onVideoClick')
        self.onClose = self._addCommand(b'onClose')
        self.onShowAboutEvent = self._addCommand(b'onShowAboutEvent')
        self.onViewLoaded = self._addCommand(b'onViewLoaded')
        return
