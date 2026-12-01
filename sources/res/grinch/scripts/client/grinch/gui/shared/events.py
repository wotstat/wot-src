from __future__ import absolute_import
from gui.shared.event_bus import SharedEvent

class BotOwnershipEvent(SharedEvent):
    OWNERSHIP_STATE_CHANGED = b'grinch/onOwnershipStateChanged'

    def __init__(self, eventType, slavesLimit, slavesCount):
        super(BotOwnershipEvent, self).__init__(eventType)
        self.slavesLimit = slavesLimit
        self.slavesCount = slavesCount
        return


class StackableEquipmentUpdateEvent(SharedEvent):
    STACKABLE_EQUIPMENT_UPDATED = b'grinch/onStackableEquipmentUpdated'

    def __init__(self, eventType, stacks, reloadTimeLeft, reloadTime):
        super(StackableEquipmentUpdateEvent, self).__init__(eventType)
        self.stacks = stacks
        self.reloadTimeLeft = reloadTimeLeft
        self.reloadTime = reloadTime
        return


class AbilityEvent(SharedEvent):
    SONAR_MARK = b'grinch/sonarMarked'
    DART_STUN_MARK = b'grinch/dartStunMarked'

    def __init__(self, eventType, vehicleID, isOn):
        super(AbilityEvent, self).__init__(eventType)
        self.vehicleID = vehicleID
        self.isOn = isOn
        return


class TurretDeployEvent(SharedEvent):
    TURRET_DEPLOY_TIME_CHANGED = b'grinch/onTurretDeployUpdated'

    def __init__(self, eventType, deployTimeLeft, vehicleID):
        super(TurretDeployEvent, self).__init__(eventType)
        self.deployTimeLeft = deployTimeLeft
        self.vehicleID = vehicleID
        return


class RageAbilityEvent(SharedEvent):
    VEHICLE_STATUS_CHANGED = b'grinch/vehicleUndeadStatus'

    def __init__(self, eventType, vehicleUndeadStatus, vehicleID):
        super(RageAbilityEvent, self).__init__(eventType)
        self.vehicleUndeadStatus = vehicleUndeadStatus
        self.vehicleID = vehicleID
        return


class HomebaseMarkerEvent(SharedEvent):
    HOMEBASE_MARKER_UPDATE = b'grinch/homebaseMarkerUpdate'

    def __init__(self, eventType, team, matrix):
        super(HomebaseMarkerEvent, self).__init__(eventType)
        self.team = team
        self.matrix = matrix
        return


class CapturablePointEvent(SharedEvent):
    INIT_CAPTURABLE_POINT = b'grinch/initCapturablePoint'
    CAPTURABLE_POINT_UPDATE = b'grinch/capturableBaseUpdate'
    UPDATE_REQUEST = b'grinch/capturableBaseUpdateRequest'

    def __init__(self, eventType, capturablePointName=None, invadersCount=None, invadersTeam=None, ownersTeam=None, isContested=None, captureProgressPercent=None, estTimeLeft=None, captureState=None, isCaptured=None, occupancyState=None):
        super(CapturablePointEvent, self).__init__(eventType)
        self.capturablePointName = capturablePointName
        self.invadersCount = invadersCount
        self.invadersTeam = invadersTeam
        self.ownersTeam = ownersTeam
        self.isContested = isContested
        self.captureProgressPercent = captureProgressPercent
        self.estTimeLeft = estTimeLeft
        self.captureState = captureState
        self.isCaptured = isCaptured
        self.occupancyState = occupancyState
        return
