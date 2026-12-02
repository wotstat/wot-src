from frameworks.wulf import ViewModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.components.video_cover_model import VideoCoverModel
from holiday_ops.gui.impl.gen.view_models.views.lobby.holiday_ops.region_model import RegionModel

class HoInfoViewModel(ViewModel):
    __slots__ = (b'onShowAboutEvent', b'onShowRewardKitBuyWindow')

    def __init__(self, properties=4, commands=2):
        super(HoInfoViewModel, self).__init__(properties=properties, commands=commands)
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

    def getEventStartDate(self):
        return self._getNumber(2)

    def setEventStartDate(self, value):
        self._setNumber(2, value)
        return

    def getEventEndDate(self):
        return self._getNumber(3)

    def setEventEndDate(self, value):
        self._setNumber(3, value)
        return

    def _initialize(self):
        super(HoInfoViewModel, self)._initialize()
        self._addViewModelProperty(b'videoCover', VideoCoverModel())
        self._addViewModelProperty(b'region', RegionModel())
        self._addNumberProperty(b'eventStartDate', 0)
        self._addNumberProperty(b'eventEndDate', 0)
        self.onShowAboutEvent = self._addCommand(b'onShowAboutEvent')
        self.onShowRewardKitBuyWindow = self._addCommand(b'onShowRewardKitBuyWindow')
        return
