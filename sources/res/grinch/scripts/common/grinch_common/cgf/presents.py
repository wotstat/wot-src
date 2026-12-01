from __future__ import absolute_import
import CGF, Triggers
from cgf_script.registration import registerComponent, ComponentProperty
SMALL_PRESENT_POINTS = 1
BIG_PRESENT_POINTS = 7

@registerComponent
class PresentSunflowerHolder(object):
    category = b'Grinch'
    editorTitle = b'PresentSunflowerHolder'
    domain = CGF.Domain.All
    count = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'count', value=50)
    radius = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'radius', value=40)

    def __init__(self):
        self.__positions = []
        return

    def release(self, pos):
        self.__positions.append(pos)
        return

    def acquire(self, root):
        positions = self.__positions
        if not positions:
            return None
        else:
            pos = min(positions, key=root.flatDistSqrTo)
            positions.remove(pos)
            return pos


@registerComponent
class PresentSunflowerSeed(object):
    category = b'Grinch'
    editorTitle = b'PresentSunflowerSeed'
    domain = CGF.Domain.All


@registerComponent
class PresentPickupAreaTriggerComponent(object):
    category = b'Grinch'
    editorTitle = b'PresentPickupAreaTriggerComponent'
    domain = CGF.Domain.All
    trigger = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'AreaTrigger', value=Triggers.AreaTriggerComponent)

    def __init__(self):
        self.reactionID = None
        return


@registerComponent
class PresentDeliveryAreaTriggerComponent(object):
    category = b'Grinch'
    editorTitle = b'PresentDeliveryAreaTriggerComponent'
    domain = CGF.Domain.All
    trigger = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'AreaTrigger', value=Triggers.AreaTriggerComponent)

    def __init__(self):
        self.enterReactionID = None
        self.exitReactionID = None
        return


class DeliverableComponent(object):
    category = b'Grinch'
    domain = CGF.Domain.All
    amount = None

    def __init__(self):
        self.beingPickedUp = False
        return


@registerComponent
class PresentDeliverableComponent(DeliverableComponent):
    editorTitle = b'PresentDeliverableComponent'
    amount = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'amount', value=SMALL_PRESENT_POINTS)


@registerComponent
class BigPresentDeliverableComponent(DeliverableComponent):
    editorTitle = b'BigPresentDeliverableComponent'
    amount = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'amount', value=BIG_PRESENT_POINTS)


@registerComponent
class HomebaseComponent(object):
    category = b'Grinch'
    editorTitle = b'HomebaseComponent'
    domain = CGF.Domain.All
    team = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'Team', value=1)


@registerComponent
class IsAtHomebaseComponent(object):
    category = b'Grinch'
    editorTitle = b'IsAtHomebaseComponent'
    domain = CGF.Domain.All
    base = ComponentProperty(type=CGF.PropertyType.Link, value=CGF.GameObject)

    def __init__(self, base):
        self.base = base
        return


@registerComponent
class DeliveredPresentComponent(object):
    category = b'Grinch'
    editorTitle = b'DeliveredPresentComponent'
    domain = CGF.Domain.All
    base = ComponentProperty(type=CGF.PropertyType.Link, value=CGF.GameObject)
    amount = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'amount', value=1)

    def __init__(self, base, amount):
        self.base = base
        self.amount = amount
        return


@registerComponent
class StolenPresentsComponent(object):
    category = b'Grinch'
    editorTitle = b'StolenPresentsComponent'
    domain = CGF.Domain.All
    amount = ComponentProperty(type=CGF.PropertyType.Int, value=0)
    amountBig = ComponentProperty(type=CGF.PropertyType.Int, value=0)

    def increment(self):
        self.amount += 1
        return

    def incrementBig(self):
        self.amountBig += 1
        return


@registerComponent
class GrinchPresentCoreSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentCoreSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentEarlygameSpawnTargetA(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentEarlygameSpawnTargetA'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentEarlygameSpawnTargetB(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentEarlygameSpawnTargetB'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentEarlygameSpawnTargetC(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentEarlygameSpawnTargetC'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentEarlygameSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentEarlygameSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentMidgameSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentMidgameSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentLategameSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentLategameSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentIslandSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentIslandSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchCaptureRewardSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchCaptureRewardSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentCenterSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentCenterSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchPresentOutskirtSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentOutskirtSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchBigPresentSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchBigPresentSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchBotSpawnTarget(object):
    category = b'Grinch'
    editorTitle = b'GrinchBotSpawnTarget'
    domain = CGF.Domain.All


@registerComponent
class GrinchNavmeshPositionTrackerComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchNavmeshPositionTrackerComponent'
    domain = CGF.Domain.Server
    lastNavmeshValidPosition = ComponentProperty(type=CGF.PropertyType.Vector3, editorName=b'Last Navmesh Valid Position', value=(0, 0, 0))
    girth = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Girth value for the navmesh', value=b'')


@registerComponent
class GrinchNavmeshPositionHolderComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchNavmeshPositionHolderComponent'
    domain = CGF.Domain.Server
    lastNavmeshValidPosition = ComponentProperty(type=CGF.PropertyType.Vector3, editorName=b'The last Vehicle valid position on Navmesh', value=(0, 0, 0))
    girth = ComponentProperty(type=CGF.PropertyType.String, editorName=b'Girth value for the Navmesh', value=b'')
    holderVehicleID = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'The ID of a vehicle that has been carrier of the present', value=0)
    lastActualPosition = ComponentProperty(type=CGF.PropertyType.Vector3, editorName=b'The last actual position of the vehicle before destruction', value=(0, 0, 0))


@registerComponent
class GrinchPresentInAbyss(object):
    category = b'Grinch'
    editorTitle = b'GrinchPresentInAbyss'
    domain = CGF.Domain.Server
