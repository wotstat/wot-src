from __future__ import absolute_import
import typing
from items import vehicles
if typing.TYPE_CHECKING:
    from typing import Dict, Iterable
    from items.vehicles import VehicleType

def makeOriginalVehicleCDs(vehicleCopiesInfo):
    return {copyCD: originalCD for copyCD in vehicleCopiesInfo.items()}


def getOriginalVehicleName(vehType, originalVehicleCDs):
    originalCD = originalVehicleCDs.get(vehType.compactDescr)
    if originalCD is not None and originalCD != vehType.compactDescr:
        vehType = vehicles.getVehicleType(originalCD)
    return vehType.name.split(b':')[-1]
