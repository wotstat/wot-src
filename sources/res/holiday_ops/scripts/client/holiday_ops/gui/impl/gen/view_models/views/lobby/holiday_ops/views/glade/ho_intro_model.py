from frameworks.wulf import ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.video_cover_model import VideoCoverModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.region_model import RegionModel

class HoIntroModel(ViewModel):
    __slots__ = (b'onClose',)

    def __init__(self, properties=2, commands=1):
        super(HoIntroModel, self).__init__(properties=properties, commands=commands)
        return

    @property
    def videoCover(self):
        return self._getViewModel(0)

    @staticmethod
    def getVideoCoverType():
        return VideoCoverModel

    @property
    def region(self):
        return self._getViewModel(1)

    @staticmethod
    def getRegionType():
        return RegionModel

    def _initialize(self):
        super(HoIntroModel, self)._initialize()
        self._addViewModelProperty(b'videoCover', VideoCoverModel())
        self._addViewModelProperty(b'region', RegionModel())
        self.onClose = self._addCommand(b'onClose')
        return
