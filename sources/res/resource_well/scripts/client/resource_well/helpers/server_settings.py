from __future__ import absolute_import
import logging
from collections import namedtuple
from builtins import str
from future.utils import iteritems
from typing import Tuple, List
from shared_utils import makeTupleByDict
_logger = logging.getLogger(__name__)

class RewardConfig(namedtuple(b'RewardConfig', (b'bonus', b'limit', b'isSerial', b'sequence', b'resources', b'availableAfter', b'points', b'order', b'serialItemCD'))):
    __slots__ = ()

    def __new__(cls, **kwargs):
        defaults = dict(bonus={}, limit=0, isSerial=False, sequence=b'', resources={}, availableAfter=b'', points=0, order=0, serialItemCD=None)
        defaults.update(kwargs)
        cls.__packResourceConfigs(defaults)
        return super(RewardConfig, cls).__new__(cls, **defaults)

    @classmethod
    def defaults(cls):
        return cls()

    @classmethod
    def __packResourceConfigs(cls, data):
        resources = {}
        for resourceType, resourceConfig in iteritems(data[b'resources']):
            resources[resourceType] = {name: _ResourceConfig(name=name, rate=resourceData.get(b'rate'), limit=resourceData.get(b'limit')) for name, resourceData in iteritems(resourceConfig)}

        data[b'resources'] = resources
        return


class _ResourceConfig(namedtuple(b'_ResourceConfig', (b'name', b'rate', b'limit'))):
    __slots__ = ()

    def __new__(cls, **kwargs):
        defaults = dict(name=b'', rate=0, limit=0)
        defaults.update(kwargs)
        return super(_ResourceConfig, cls).__new__(cls, **defaults)

    @classmethod
    def defaults(cls):
        return cls()


class ResourceWellConfig(namedtuple(b'_ResourceWellConfig', (b'isEnabled', b'season', b'finishTime', b'remindTime', b'rewards', b'startTime', b'infoPageUrl'))):
    __slots__ = ()

    def __new__(cls, **kwargs):
        defaults = dict(isEnabled=False, season=0, startTime=0, finishTime=0, remindTime=0, rewards={}, infoPageUrl=b'')
        defaults.update(kwargs)
        cls.__packRewardsConfigs(defaults)
        return super(ResourceWellConfig, cls).__new__(cls, **defaults)

    @classmethod
    def defaults(cls):
        return cls()

    def replace(self, data):
        allowedFields = self._fields
        dataToUpdate = dict((k, v) for k, v in iteritems(data) if k in allowedFields)
        self.__packRewardsConfigs(dataToUpdate)
        return self._replace(**dataToUpdate)

    def getRewardConfig(self, rewardID):
        if rewardID not in self.rewards:
            _logger.error(b'Invalid rewardID - %s. Available IDs: %s', rewardID, str(list(self.rewards)))
            return RewardConfig()
        return self.rewards[rewardID]

    def getParentRewardID(self, rewardID):
        reward = self.getRewardConfig(rewardID)
        return reward.availableAfter

    def getSortedRewardsByOrder(self):
        return sorted(iteritems(self.rewards), key=(lambda item: item[1].order))

    @classmethod
    def __packRewardsConfigs(cls, data):
        if b'rewards' not in data:
            return
        data[b'rewards'] = {rewardID: makeTupleByDict(RewardConfig, reward) for rewardID, reward in iteritems(data[b'rewards'])}
        return
