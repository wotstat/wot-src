from frameworks.wulf import Array, ViewModel

class HoPetRewardViewModel(ViewModel):
    __slots__ = (b'onGoToPetDen', b'onVideoStarted', b'onVideoStopped')

    def __init__(self, properties=6, commands=3):
        super(HoPetRewardViewModel, self).__init__(properties=properties, commands=commands)
        return

    def getPetNameID(self):
        return self._getNumber(0)

    def setPetNameID(self, value):
        self._setNumber(0, value)
        return

    def getBreedName(self):
        return self._getString(1)

    def setBreedName(self, value):
        self._setString(1, value)
        return

    def getIsViewAccessible(self):
        return self._getBool(2)

    def setIsViewAccessible(self, value):
        self._setBool(2, value)
        return

    def getIsPetDenAvailable(self):
        return self._getBool(3)

    def setIsPetDenAvailable(self, value):
        self._setBool(3, value)
        return

    def getIsDayHangar(self):
        return self._getBool(4)

    def setIsDayHangar(self, value):
        self._setBool(4, value)
        return

    def getPromotionBonuses(self):
        return self._getArray(5)

    def setPromotionBonuses(self, value):
        self._setArray(5, value)
        return

    @staticmethod
    def getPromotionBonusesType():
        return unicode

    def _initialize(self):
        super(HoPetRewardViewModel, self)._initialize()
        self._addNumberProperty(b'petNameID', 0)
        self._addStringProperty(b'breedName', b'')
        self._addBoolProperty(b'isViewAccessible', True)
        self._addBoolProperty(b'isPetDenAvailable', True)
        self._addBoolProperty(b'isDayHangar', False)
        self._addArrayProperty(b'promotionBonuses', Array())
        self.onGoToPetDen = self._addCommand(b'onGoToPetDen')
        self.onVideoStarted = self._addCommand(b'onVideoStarted')
        self.onVideoStopped = self._addCommand(b'onVideoStopped')
        return
