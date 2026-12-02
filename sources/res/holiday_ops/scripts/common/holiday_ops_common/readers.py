from __future__ import absolute_import
import contextlib
from past.builtins import intern
from typing import Dict, List, Optional, Any
import ResMgr
from holiday_ops_common.items.components import SlotDescriptor, VariadicDiscountDescriptor, ToyTransformation, ToyModelOverride
from holiday_ops_common.exception import HOSoftException
from holiday_ops_common.ho_constants import TOY_TYPES, OBJECT_MIN_LEVEL, OBJECT_MAX_LEVEL, DEFAULT_OBJECT_UNLOCK_LEVEL

@contextlib.contextmanager
def openSection(path):
    try:
        yield ResMgr.openSection(path)
    finally:
        ResMgr.purge(path)

    return


def _readSlotSection(section):
    cfg = {b'id': (section.readInt(b'id'))}
    cfg[b'type'] = slotType = section.readString(b'type')
    if slotType not in TOY_TYPES:
        raise HOSoftException(b"Wrong slot type '%s'" % slotType)
    cfg[b'unlockLevelID'] = levelID = section.readInt(b'unlockLevelID', DEFAULT_OBJECT_UNLOCK_LEVEL)
    if not OBJECT_MIN_LEVEL <= levelID <= OBJECT_MAX_LEVEL:
        raise HOSoftException((b'Invalid level id: {}').format(levelID))
    return cfg


def readSlots(xmlPath):
    cache = None
    with openSection(xmlPath) as section:
        if section is None:
            raise HOSoftException(b"Can't open '%s'" % xmlPath)
        subsections = section[b'slots'].values()
        numSlots = len(subsections)
        cache = [
         None] * numSlots
        for slotSec in subsections:
            cfg = _readSlotSection(slotSec)
            slotID = cfg[b'id']
            if not 0 <= slotID < numSlots:
                raise HOSoftException((b'Wrong slotID {}, {}').format(slotID, numSlots))
            if cache[slotID] is not None:
                raise HOSoftException(b"Repeated slotID '%d'" % slotID)
            cache[slotID] = SlotDescriptor(cfg)

    return cache


def _readToyTransformationNode(node):
    toyTransformation = ToyTransformation(transform=node.readMatrix(b'transform') if node.has_key(b'transform') else None, modelOverride=ToyModelOverride.createModel(node))
    return (
     node.readString(b'node'), node.readString(b'object'), toyTransformation)


def _readToyTransformationsSection(section):
    nodes = {}
    for subSection in section.values():
        if subSection.name == b'node':
            nodeName, objectName, transformation = _readToyTransformationNode(subSection)
            nodes[(intern(objectName), intern(nodeName))] = transformation

    return (
     section.readString(b'name'), nodes)


def buildVariadicDiscountsCache(xmlPath):
    section = ResMgr.openSection(xmlPath)
    if section is None:
        raise HOSoftException(b"Can't open '%s'" % xmlPath)
    cache = {}
    for vdSec in section.values():
        cfg = _readVariadicDiscount(vdSec)
        vdID = cfg[b'id']
        if vdID in cache:
            raise HOSoftException(b"Repeated variadic discount ID '%s'" % vdID)
        cache[vdID] = VariadicDiscountDescriptor(cfg[b'id'], cfg[b'firstGoodieId'], cfg[b'lastGoodieId'], cfg[b'level'])

    return cache


def _readVariadicDiscount(section):
    cfg = {}
    cfg[b'id'] = section.readString(b'id')
    cfg[b'firstGoodieId'] = section.readInt(b'firstGoodieId')
    cfg[b'lastGoodieId'] = section.readInt(b'lastGoodieId')
    cfg[b'level'] = section.readInt(b'level')
    return cfg
