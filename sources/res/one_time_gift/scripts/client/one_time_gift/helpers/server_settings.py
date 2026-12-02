from __future__ import absolute_import
from collections import namedtuple

class OneTimeGiftConfig(namedtuple(b'OneTimeGiftConfig', (b'isEnabled', b'isOTGRewardsEnabled', b'startTime', b'endTime', b'notificationReminderTimerStart', b'remindBattlesAmount', b'hoStartTime', b'notificationTriggerStart', b'newbieDistinctionTime', b'additionalRewards', b'collectorsCompensation', b'wdrCompensation'))):
    __slots__ = ()

    def __new__(cls, **kwargs):
        defaults = dict(isEnabled=True, isOTGRewardsEnabled=True, startTime=0, endTime=0, notificationReminderTimerStart=0, remindBattlesAmount=1, hoStartTime=None, notificationTriggerStart=None, newbieDistinctionTime=None, additionalRewards={}, collectorsCompensation={}, wdrCompensation={})
        defaults.update(kwargs)
        return super(OneTimeGiftConfig, cls).__new__(cls, **defaults)

    def asDict(self):
        return self._asdict()

    def replace(self, data):
        allowedFields = self._fields
        dataToUpdate = dict((k, v) for k, v in data.items() if k in allowedFields)
        return self._replace(**dataToUpdate)

    @classmethod
    def defaults(cls):
        return cls()
