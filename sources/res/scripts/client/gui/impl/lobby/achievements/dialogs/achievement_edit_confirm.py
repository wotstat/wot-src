from __future__ import absolute_import
import typing
from BWUtil import AsyncReturn
from PlayerEvents import g_playerEvents
from constants import Configs
from frameworks.wulf import ViewSettings
from gui.impl.dialogs.dialogs import showSingleDialogWithResultData
from gui.impl.gen import R
from gui.impl.gen.view_models.views.lobby.achievements.dialogs.edit_confirm_model import EditConfirmModel, DialogType
from gui.impl.lobby.achievements.profile_utils import isLayoutEnabled, isSummaryEnabled
from gui.impl.lobby.dialogs.full_screen_dialog_view import FullScreenDialogView
from gui.impl.wrappers.function_helpers import replaceNoneKwargsModel
from helpers import dependency, server_settings
from skeletons.gui.lobby_context import ILobbyContext
from wg_async import wg_async, wg_await
if typing.TYPE_CHECKING:
    from typing import Dict
    from frameworks.wulf import Window

class EditConfirm(FullScreenDialogView):
    __slots__ = (b'__dialogType', b'__additionalData')
    __lobbyContext = dependency.descriptor(ILobbyContext)

    def __init__(self, dialogType):
        settings = ViewSettings(R.views.lobby.achievements.dialogs.EditConfirm(), model=EditConfirmModel())
        self.__dialogType = dialogType
        self.__additionalData = {}
        super(EditConfirm, self).__init__(settings)
        return

    @property
    def viewModel(self):
        return super(EditConfirm, self).getViewModel()

    def _onLoading(self, *args, **kwargs):
        super(EditConfirm, self)._onLoading(*args, **kwargs)
        with self.viewModel.transaction() as model:
            model.setDialogType(self.__dialogType)
        return

    def _addListeners(self):
        return

    def _getEvents(self):
        return (
         (
          self.viewModel.onAccept, self._onAccept),
         (
          self.viewModel.onCancel, self.__onCancelAction),
         (
          self.viewModel.onClose, self._onExitClicked),
         (
          g_playerEvents.onAccountBecomeNonPlayer, self.destroyWindow),
         (
          self.__lobbyContext.getServerSettings().onServerSettingsChange, self.__onServerSettingsChanged))

    def _removeListeners(self):
        return

    def _setBaseParams(self, model):
        return

    def _getAdditionalData(self):
        return self.__additionalData

    def __onCancelAction(self):
        self.__additionalData[b'isUserCancelAction'] = True
        self._onCancel()
        return

    @server_settings.serverSettingsChangeListener(Configs.ACHIEVEMENTS20_CONFIG.value)
    def __onServerSettingsChanged(self, diff):
        if not isLayoutEnabled() or not isSummaryEnabled():
            self.__showErrorState()
        return

    @replaceNoneKwargsModel
    def __showErrorState(self, model=None):
        self.__dialogType = DialogType.ERROR
        model.setDialogType(self.__dialogType)
        return


@wg_async
def showDialog(dialogType, parent):
    result = yield wg_await(showSingleDialogWithResultData(layoutID=R.views.lobby.achievements.dialogs.EditConfirm(), dialogType=dialogType, parent=parent, wrappedViewClass=EditConfirm))
    raise AsyncReturn(result)
    return
