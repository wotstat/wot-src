from __future__ import absolute_import
from past.builtins import intern
import BigWorld
from holiday_ops_common.exception import HOSoftException
from holiday_ops_common.ho_constants import YEARS_INFO, ToyDropSources

def _readCollections(section):
    cfg = {}
    for name, subsection in section.items():
        cfg[name] = _readCollection(subsection)

    return cfg


def _readCollection(section):
    cfg = {(intern(b'isEnabled')): False, (intern(b'toys')): {}}
    domains = section.readString(b'domains', b'')
    if not domains:
        return cfg
    domainList = domains.split()
    if BigWorld.component not in domainList:
        return cfg
    isEnabled = cfg[b'isEnabled'] = section.readBool(b'isEnabled', False)
    if not isEnabled:
        return cfg
    cfg[b'toys'] = _readToys(section[b'toys'], section.name)
    return cfg


def _readToys(section, collectionName=None):
    cfg = {}
    for _, subsection in section.items():
        toy = _readToy(subsection, collectionName)
        cfg[toy[b'id']] = toy

    return cfg


def _readToy(section, collectionName=None):
    cfg = {(intern(b'collection')): collectionName} if collectionName else {}
    toyData = {intern(name): section.readInt(name) if name == b'id' else intern(section.readString(name)) for name, subsection in section.items()}
    if collectionName and collectionName != b'defaultToys':
        if collectionName == YEARS_INFO.CURRENT_YEAR_STR:
            if toyData[b'dropSource'] not in ToyDropSources.ALL:
                raise HOSoftException((b'Invalid dropSource {}').format(toyData[b'dropSource']))
    cfg.update(toyData)
    return cfg
