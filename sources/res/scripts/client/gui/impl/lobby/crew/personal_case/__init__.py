from __future__ import absolute_import

class IPersonalTab(object):

    def onChangeTankman(self, tankmanID):
        raise NotImplementedError
        return

    def onStopAnimations(self):
        raise NotImplementedError
        return
