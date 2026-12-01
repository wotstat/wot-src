from frameworks.wulf import ViewModel

class BonusItemsNames(ViewModel):
    __slots__ = ()
    TOYS = b'ho27Toys'
    PREMIUM_PLUS = b'premium_plus'
    VARIADIC_DISCOUNT = b'variadicDiscount'
    MODERNIZED_EQUIPMENT = b'modernizedEquipment'
    OTHER = b'other'

    def __init__(self, properties=0, commands=0):
        super(BonusItemsNames, self).__init__(properties=properties, commands=commands)
        return

    def _initialize(self):
        super(BonusItemsNames, self)._initialize()
        return
