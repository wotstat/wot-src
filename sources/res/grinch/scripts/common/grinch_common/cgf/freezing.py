from __future__ import absolute_import
import CGF, Triggers
from cgf_script.registration import registerComponent, ComponentProperty
from debug_utils import LOG_ERROR
from grinch_common.grinch_freezer import IAttacked, _AttackersData

@registerComponent
class GrinchFreezingTriggerComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchFreezingTriggerComponent'
    domain = CGF.Domain.All
    trigger = ComponentProperty(type=CGF.PropertyType.Link, editorName=b'AreaTrigger', value=Triggers.AreaTriggerComponent)

    def __init__(self):
        self.enterReactionId = None
        self.exitReactionId = None
        return


@registerComponent
class GrinchFreezingConfigComponent(object):
    category = b'Grinch'
    editorTitle = b'GrinchFreezingConfigComponent'
    domain = CGF.Domain.ClientServer
    debuffDuration = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'debuffDuration', value=10.0)
    freezingTime = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'freezingTime', value=1.0)
    freezeDamage = ComponentProperty(type=CGF.PropertyType.Float, editorName=b'freezeDamage', value=100.0)
    ownerVehId = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'ownerVehId', value=0)
    team = ComponentProperty(type=CGF.PropertyType.Int, editorName=b'team', value=0)
    factorNames = ComponentProperty(type=CGF.PropertyType.StringList, editorName=b'factorNames', value=[])
    factorOperations = ComponentProperty(type=CGF.PropertyType.StringList, editorName=b'factorOperations', value=[])
    factorValues = ComponentProperty(type=CGF.PropertyType.FloatList, editorName=b'factorValues', value=[])

    def getFactorFullData(self):
        if len(self.factorNames) == len(self.factorOperations) == len(self.factorValues):
            result = []
            for i, fName in enumerate(self.factorNames):
                result.append((fName, self.factorOperations[i], self.factorValues[i]))

            return tuple(result)
        LOG_ERROR(b'Factors data arrays must have the same length! Please check input data!')
        return tuple()


@registerComponent
class AwaitingFreezingComponent(IAttacked):
    category = b'Grinch'
    editorTitle = b'AwaitingFreezingComponent'
    domain = CGF.Domain.Server

    def __init__(self, creationTime, attackerId, data):
        self.__creationTime = creationTime
        self.__isValid = True
        self.__attackersData = _AttackersData(attackerId, data)
        return

    def getCreationTime(self):
        return self.__creationTime

    def getCurrentAttacker(self):
        return self.__attackersData.getCurrentAttacker()

    def addAttacker(self, attackerId, data):
        self.__attackersData.addAttacker(attackerId, data)
        return

    def removeAttacker(self, attackerId):
        self.__attackersData.removeAttacker(attackerId)
        return

    def iterAttackersData(self):
        for d in self.__attackersData.iterAttackersData():
            yield d

        return

    def getAttackersData(self):
        return tuple(self.iterAttackersData())

    def extractAttackers(self):
        return self.__attackersData

    def hasAttackers(self):
        return self.__attackersData.hasAttackers()

    def isValid(self):
        return self.__isValid

    def cleanup(self):
        self.__attackersData = None
        self.__isValid = False
        return
