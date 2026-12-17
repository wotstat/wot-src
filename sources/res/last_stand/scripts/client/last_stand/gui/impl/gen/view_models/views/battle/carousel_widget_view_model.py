from gui.impl.gen.view_models.views.selectable_view_model import SelectableViewModel

class CarouselWidgetViewModel(SelectableViewModel):
    __slots__ = (b'onConfirmSelection', b'onSelect', b'onDragStateChange', b'onCarouselHeightChange', b'onFilterSearchFieldFocus', b'onFilterSearchFieldBlur')
    NO_VEHICLE_ID = -1

    def __init__(self, properties=3, commands=8):
        super(CarouselWidgetViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getCurrentVehicleIntCD(self):
        return self._getNumber(0)

    def setCurrentVehicleIntCD(self, value):
        self._setNumber(0, value)
        return

    def getCurrentVehicleInventoryId(self):
        return self._getNumber(1)

    def setCurrentVehicleInventoryId(self, value):
        self._setNumber(1, value)
        return

    def getIsLocked(self):
        return self._getBool(2)

    def setIsLocked(self, value):
        self._setBool(2, value)
        return

    def _initialize(self):
        super(CarouselWidgetViewModel, self)._initialize()
        self._addNumberProperty(b'currentVehicleIntCD', -1)
        self._addNumberProperty(b'currentVehicleInventoryId', -1)
        self._addBoolProperty(b'isLocked', False)
        self.onConfirmSelection = self._addCommand(b'onConfirmSelection')
        self.onSelect = self._addCommand(b'onSelect')
        self.onDragStateChange = self._addCommand(b'onDragStateChange')
        self.onCarouselHeightChange = self._addCommand(b'onCarouselHeightChange')
        self.onFilterSearchFieldFocus = self._addCommand(b'onFilterSearchFieldFocus')
        self.onFilterSearchFieldBlur = self._addCommand(b'onFilterSearchFieldBlur')
        return
