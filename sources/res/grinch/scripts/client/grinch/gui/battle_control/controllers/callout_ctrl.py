from __future__ import absolute_import
from gui.battle_control.controllers.callout_ctrl import CalloutController

class GrinchCalloutController(CalloutController):

    def _openRadialMenu(self):
        return


def createCalloutController(setup):
    return GrinchCalloutController(setup)
