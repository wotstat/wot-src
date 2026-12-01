from __future__ import absolute_import
from collections import namedtuple

class GrinchConfig(namedtuple(b'GrinchConfig', (b'isEnabled', b'peripheryIDs', b'primeTimes', b'seasons', b'cycleTimes', b'squadConfig'))):
    __slots__ = ()

    def __new__(cls, **kwargs):
        defaults = dict(isEnabled=False, peripheryIDs={}, primeTimes={}, seasons={}, cycleTimes={}, squadConfig={b'tags': {}})
        defaults.update(kwargs)
        return super(GrinchConfig, cls).__new__(cls, **defaults)

    def asDict(self):
        return self._asdict()

    def replace(self, data):
        allowedFields = self._fields
        dataToUpdate = dict((k, v) for k, v in data.items() if k in allowedFields)
        return self._replace(**dataToUpdate)

    @classmethod
    def defaults(cls):
        return cls()
