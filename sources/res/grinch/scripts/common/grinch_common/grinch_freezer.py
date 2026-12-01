from __future__ import absolute_import
from collections import namedtuple
EXPIRABLE_FREEZER_COMPONENT_NAME = b'freezer_expirable'
FREEZER_COMPONENT_NAME = b'freezer'
FREEZER_DEBUF_COMPONENT_NAME = b'freezer_debuff'
FREEZER_LOCK_ABILITIES_COMPONENT_NAME = b'freezer_lock_abilities'
FREEZER_KILL_TRACKER_COMPONENT_NAME = b'freezer_kill_tracker'
FREEZER_DAMAGE_TRACKER_COMPONENT_NAME = b'freezer_damage_tracker'
_FreezingConfig = namedtuple(b'_FreezingConfig', (b'freezingTime', b'freezeDuration', b'freezeDamage', b'debuffFactors', b'team'))

class _AttackersData(object):
    __slots__ = (b'__attackers', b'__data')

    def __init__(self, attackerId, data):
        super(_AttackersData, self).__init__()
        self.__attackers = [attackerId]
        self.__data = {attackerId: data}
        return

    def getCurrentAttacker(self):
        if self.__attackers:
            attackerId = self.__attackers[-1]
            return (
             attackerId, self.__data[attackerId])
        else:
            return (-1, None)

    def addAttacker(self, attackerId, data):
        if attackerId not in self.__data:
            self.__data[attackerId] = data
            self.__attackers.append(attackerId)
        return

    def removeAttacker(self, attackerId):
        if attackerId in self.__data:
            self.__attackers.remove(attackerId)
            del self.__data[attackerId]
        return

    def iterAttackersData(self):
        for attackerId in self.__attackers:
            yield self.__data[attackerId]

        return

    def iterAttackers(self):
        for attackerId in self.__attackers:
            yield (
             attackerId, self.__data[attackerId])

        return

    def hasAttackers(self):
        return len(self.__attackers) > 0


class IAttacked(object):

    def getCurrentAttacker(self):
        return

    def addAttacker(self, attackerId, data):
        return

    def removeAttacker(self, attackerId):
        return

    def iterAttackersData(self):
        return

    def iterAttackers(self):
        return

    def getAttackersData(self):
        return

    def hasAttackers(self):
        return False
