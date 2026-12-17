from __future__ import absolute_import
import typing
from debug_utils import LOG_DEBUG_DEV
from hot_n_cold.attachment_slot import pickAttachment
from hot_n_cold.hangar_model_watcher import HangarModelWatcher, isHangarModelLoaded
from hot_n_cold.hot_n_cold_attachment import SlotAttachment
from hot_n_cold.hot_n_cold_hangar_glow import HotNColdHangarGlow
if typing.TYPE_CHECKING:
    from typing import Callable, Optional
    import CGF

class HotNColdHangarTankLook(object):

    def __init__(self, getEntity, canShow):
        self.__getEntity = getEntity
        self.__canShow = canShow
        self.__isShown = False
        self.__attachment = SlotAttachment()
        self.__glow = HotNColdHangarGlow(getEntity)
        self.__modelWatcher = HangarModelWatcher(self.__onUnloading, self.show, getEntity)
        return

    @property
    def isShown(self):
        return self.__isShown

    @property
    def attachmentRoot(self):
        return self.__attachment.root

    def writeGlow(self, params):
        self.__glow.write(params)
        return

    def follow(self):
        self.__modelWatcher.start()
        return

    def unfollow(self):
        self.__modelWatcher.stop()
        return

    def show(self):
        appearance = self.__appearance()
        if self.__isShown or not isHangarModelLoaded(appearance):
            return
        if not self.__canShow() or appearance.isDestroyed or not self.__isBare(appearance):
            self.hide()
            return
        else:
            self.__isShown = True
            entity = self.__getEntity()
            descriptor = entity.typeDescriptor
            tank = (b'{} intCD={}').format(type(entity).__name__, descriptor.type.compactDescr)
            LOG_DEBUG_DEV(b'[HotNCold] hangar outfit, ' + tank)
            self.__glow.show()
            slotId, hangerPrefab = pickAttachment(descriptor)
            if slotId is not None:
                self.__attachment.mount(entity.id, slotId, b'hangar ' + tank, hangerPrefab)
            return

    def hide(self):
        self.__isShown = False
        self.__attachment.remove()
        self.__glow.hide()
        return

    def release(self):
        self.__modelWatcher.destroy()
        self.__isShown = False
        self.__attachment.remove()
        self.__glow.release()
        return

    def __onUnloading(self):
        self.__isShown = False
        self.__attachment.remove()
        self.__glow.pause()
        return

    def __appearance(self):
        return getattr(self.__getEntity(), b'appearance', None)

    @staticmethod
    def __isBare(appearance):
        outfit = getattr(appearance, b'outfit', None)
        return outfit is not None and outfit.isEmpty()
