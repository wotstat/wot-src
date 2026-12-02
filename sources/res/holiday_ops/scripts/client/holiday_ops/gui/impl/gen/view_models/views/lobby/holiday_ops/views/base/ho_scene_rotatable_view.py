from frameworks.wulf import ViewModel

class HoSceneRotatableView(ViewModel):
    __slots__ = (b'onMouseOver3dScene', b'onMoveSpace')

    def __init__(self, properties=1, commands=2):
        super(HoSceneRotatableView, self).__init__(properties=properties, commands=commands)
        return

    def getIsMoveSpaceEnable(self):
        return self._getBool(0)

    def setIsMoveSpaceEnable(self, value):
        self._setBool(0, value)
        return

    def _initialize(self):
        super(HoSceneRotatableView, self)._initialize()
        self._addBoolProperty(b'isMoveSpaceEnable', True)
        self.onMouseOver3dScene = self._addCommand(b'onMouseOver3dScene')
        self.onMoveSpace = self._addCommand(b'onMoveSpace')
        return
