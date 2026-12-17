from __future__ import absolute_import
import logging, typing
from future.utils import viewvalues
from frameworks.wulf import ViewStatus, WindowFlags
from gui.Scaleform.Waiting import Waiting
from gui.Scaleform.daapi.view.lobby.profile.sound_constants import ACHIEVEMENTS_SOUND_SPACE
from gui.collection.account_settings import getShownNewItemsCount, isItemNew, isRewardNew, isTutorialCompleted, setCollectionRenewSeen, setCollectionTutorialCompleted, setItemShown, setRewardShown, setShownNewItemsCount
from gui.collection.collections_helpers import composeBonuses, getItemResKey
from gui.collection.resources.cdn.models import Group, Sub, makeImageID
from gui.impl.auxiliary.collections_helper import getCollectionsBonusPacker
from gui.impl.gen import R
from gui.impl.gen.view_models.views.lobby.collection.collection_view_model import CollectionViewModel
from gui.impl.gen.view_models.views.lobby.collection.item_model import ItemModel, ItemState
from gui.impl.gen.view_models.views.lobby.collection.page_backgrounds_model import PageBackgroundsModel
from gui.impl.gen.view_models.views.lobby.collection.reward_info_model import RewardInfoModel, RewardState
from gui.impl.gen.view_models.views.lobby.collection.tab_model import TabModel
from gui.impl.lobby.battle_pass.tooltips.battle_pass_coin_tooltip_view import BattlePassCoinTooltipView
from gui.impl.lobby.collection.tooltips.collection_item_tooltip_view import CollectionItemTooltipView
from gui.impl.lobby.common.view_helpers import packBonusModelAndTooltipData
from gui.impl.lobby.common.view_wrappers import createBackportTooltipDecorator
from gui.impl.pub import WindowImpl
from gui.impl.pub.view_component import ViewComponent
from gui.impl.wrappers.function_helpers import replaceNoneKwargsModel
from gui.shared import EVENT_BUS_SCOPE, events, g_eventBus
from gui.shared.event_dispatcher import showCollectionItemPreviewWindow, showHangar
from helpers import dependency
from skeletons.gui.game_control import ICollectionsSystemController
_logger = logging.getLogger(__name__)
_INITIAL_PAGE = -1
if typing.TYPE_CHECKING:
    from typing import Dict

class CollectionView(ViewComponent):
    _COMMON_SOUND_SPACE = ACHIEVEMENTS_SOUND_SPACE
    __collectionsSystem = dependency.descriptor(ICollectionsSystemController)

    def __init__(self, ctx=None):
        self.__collectionId = ctx.get(b'collectionId')
        self.__collection = self.__collectionsSystem.getCollection(self.__collectionId)
        self.__rewardTooltips = {}
        self.__page = ctx.get(b'page')
        self.__pagesCount = 0
        self.__content = {}
        self.__waitingCount = 0
        super(CollectionView, self).__init__(R.views.lobby.collection.CollectionView(), CollectionViewModel)
        return

    @property
    def viewModel(self):
        return super(CollectionView, self).getViewModel()

    @createBackportTooltipDecorator()
    def createToolTip(self, event):
        return super(CollectionView, self).createToolTip(event)

    def createToolTipContent(self, event, contentID):
        if contentID == R.views.mono.battle_pass.tooltips.bpcoin():
            return BattlePassCoinTooltipView()
        else:
            if contentID == R.views.lobby.collection.tooltips.CollectionItemTooltipView():
                if event.hasArgument(b'itemId'):
                    return CollectionItemTooltipView(itemId=event.getArgument(b'itemId'), collectionId=self.__collection.collectionId, isDetailed=True)
                tooltipData = self.getTooltipData(event)
                if tooltipData is not None:
                    return CollectionItemTooltipView(*tooltipData.specialArgs)
            return super(CollectionView, self).createToolTipContent(event, contentID)

    def getTooltipData(self, event):
        tooltipId = event.getArgument(b'tooltipId')
        if tooltipId is None:
            return
        else:
            return self.__rewardTooltips.get(tooltipId)

    def getContext(self):
        return {b'page': (self.__page), b'collectionId': (self.__collectionId)}

    def _onLoaded(self, *args, **kwargs):
        setCollectionRenewSeen(self.__collection.collectionId)
        return

    def _finalize(self):
        self.__rewardTooltips = None
        g_eventBus.handleEvent(events.CollectionsEvent(events.CollectionsEvent.COLLECTION_VIEW_CLOSED), scope=EVENT_BUS_SCOPE.LOBBY)
        super(CollectionView, self)._finalize()
        while self.__waitingCount > 0:
            self.__hideWaiting()

        return

    def _getEvents(self):
        return ((self.__collectionsSystem.onServerSettingsChanged, self.__onSettingsChanged),
         (
          self.__collectionsSystem.onBalanceUpdated, self.__onBalanceUpdated),
         (
          self.viewModel.onViewLoaded, self.__onViewLoaded),
         (
          self.viewModel.onSetItemReceived, self.__onSetItemReceived),
         (
          self.viewModel.onSetRewardReceived, self.__onSetRewardReceived),
         (
          self.viewModel.onSetProgressItemsReceived, self.__onSetProgressItemsReceived),
         (
          self.viewModel.onOpenItemPreview, self.__onOpenItemPreview),
         (
          self.viewModel.onFinishTutorial, self.__onFinishTutorial),
         (
          self.viewModel.onTabSelected, self.__onTabSelected),
         (
          self.viewModel.onClose, self.__onClose))

    def __onViewLoaded(self, args):
        self.__pagesCount = int(args.get(b'pagesCount'))
        with self.viewModel.transaction() as model:
            self.__fillTabs(model=model)
            self.__fillTabData(model=model)
            if self.__page is not None:
                model.setPage(self.__page)
        return

    @replaceNoneKwargsModel
    def __fillTabData(self, model=None):
        model.setIsCompleted(self.__collectionsSystem.isCollectionCompleted(self.__collection.collectionId))
        self.__clearContent(model=model)
        model.setCurrentCollection(self.__collection.name)
        model.setIsTutorial(not isTutorialCompleted(self.__collection.collectionId))
        self.__updateContentData()
        self.__fillProgression(model=model)
        return

    def __fillTabs(self, model=None):
        tabModels = model.getTabs()
        tabModels.clear()
        for collectionId in self.__collectionsSystem.getLinkedCollections(self.__collection.collectionId):
            tabModel = TabModel()
            self.__fillTabModel(collectionId, tabModel)
            tabModels.addViewModel(tabModel)

        tabModels.invalidate()
        return

    @replaceNoneKwargsModel
    def __fillItems(self, model=None):
        itemModels = model.getItems()
        itemModels.clear()
        for item in viewvalues(self.__collection.items):
            itemModel = ItemModel()
            self.__fillItemModel(item, itemModel)
            itemModels.addViewModel(itemModel)

        itemModels.invalidate()
        return

    def __fillItemModel(self, item, itemModel):
        itemId = item.itemId
        itemModel.setItemId(itemId)
        itemModel.setState(self.__getItemState(itemId))
        itemResKey = getItemResKey(self.__collection.collectionId, item)
        receivedImg = self.__getContent(Group.ITEM, Sub.RECEIVED, itemResKey)
        unreceivedImg = self.__getContent(Group.ITEM, Sub.UNRECEIVED, itemResKey)
        if receivedImg:
            itemModel.setReceivedImagePath(receivedImg)
        if unreceivedImg:
            itemModel.setUnreceivedImagePath(unreceivedImg)
        return

    def __fillTabModel(self, collectionId, tabModel):
        tabModel.setCollectionName(self.__collectionsSystem.getCollection(collectionId).name)
        tabModel.setHasNewItems(bool(self.__collectionsSystem.getNewCollectionItemCount(collectionId)))
        return

    @replaceNoneKwargsModel
    def __fillPagesBackgrounds(self, model=None):
        generalBg = self.__getContent(Group.BG, self.__collection.name, b'bgMain')
        if generalBg:
            model.setGeneralBackground(generalBg)
        pagesBackgroundsModels = model.getPagesBackgrounds()
        pagesBackgroundsModels.clear()
        for pbg in range(1, self.__pagesCount + 1):
            pageBackgroundsModel = PageBackgroundsModel()
            pageBg = self.__getContent(Group.BG, self.__collection.name, (b'bgPage{}').format(pbg))
            if pageBg:
                pageBackgroundsModel.setMain(pageBg)
            pagesBackgroundsModels.addViewModel(pageBackgroundsModel)

        pagesBackgroundsModels.invalidate()
        return

    @replaceNoneKwargsModel
    def __clearContent(self, model=None):
        itemModels = model.getItems()
        itemModels.clear()
        itemModels.invalidate()
        pagesBackgroundsModels = model.getPagesBackgrounds()
        pagesBackgroundsModels.clear()
        pagesBackgroundsModels.invalidate()
        model.setGeneralBackground(b'')
        return

    def __updateContentData(self):
        self.__showWaiting()
        self.__collectionsSystem.cache.getImagesPaths(self.__generateContentData(), self.__onContentUpdated)
        return

    def __generateContentData(self):
        contentIDs = [makeImageID(Group.BG, self.__collection.name, b'bgMain')]
        for pbgID in range(1, self.__pagesCount + 1):
            contentIDs.append(makeImageID(Group.BG, self.__collection.name, (b'bgPage{}').format(pbgID)))

        for item in viewvalues(self.__collection.items):
            resKey = getItemResKey(self.__collection.collectionId, item)
            contentIDs.append(makeImageID(Group.ITEM, Sub.RECEIVED, resKey))
            contentIDs.append(makeImageID(Group.ITEM, Sub.UNRECEIVED, resKey))

        return contentIDs

    def __onContentUpdated(self, isOk, data):
        if self.viewStatus in (ViewStatus.DESTROYING, ViewStatus.DESTROYED):
            return
        self.__hideWaiting()
        if isOk:
            self.__content = data
            with self.viewModel.transaction() as model:
                self.__fillPagesBackgrounds(model=model)
                self.__fillItems(model=model)
        else:
            self.viewModel.setIsError(True)
        return

    def __showWaiting(self):
        self.__waitingCount += 1
        Waiting.show(b'loadContent')
        return

    def __hideWaiting(self):
        if self.__waitingCount > 0:
            self.__waitingCount -= 1
            Waiting.hide(b'loadContent')
        return

    @replaceNoneKwargsModel
    def __updateCurrentNewItems(self, model=None):
        tabs = model.getTabs()
        for tab in tabs:
            if tab.getCollectionName() == self.__collection.name:
                tab.setHasNewItems(bool(self.__collectionsSystem.getNewCollectionItemCount(self.__collection.collectionId)))
                break

        return

    @replaceNoneKwargsModel
    def __fillProgression(self, model=None):
        self.__fillProgressInfo(model=model)
        self.__fillRewardsInfo(model=model)
        return

    @replaceNoneKwargsModel
    def __fillProgressInfo(self, model=None):
        collectionId = self.__collection.collectionId
        receivedItemsCount = self.__collectionsSystem.getReceivedProgressItemCount(collectionId)
        model.setReceivedItemsCount(receivedItemsCount)
        model.setPrevReceivedItemsCount(min(getShownNewItemsCount(collectionId), receivedItemsCount))
        model.setMaxItemsCount(self.__collectionsSystem.getMaxProgressItemCount(collectionId))
        return

    @replaceNoneKwargsModel
    def __fillRewardsInfo(self, model=None):
        rewardItems = sorted(self.__collection.rewards.items(), key=(lambda it: it[0]))
        rewardInfoModels = model.getRewardsInfo()
        rewardInfoModels.clear()
        self.__rewardTooltips.clear()
        for requiredCount, rewards in rewardItems:
            rewardInfoModel = RewardInfoModel()
            rewardInfoModel.setRequiredItemsCount(requiredCount)
            rewardInfoModel.setState(self.__getRewardState(requiredCount))
            packBonusModelAndTooltipData(composeBonuses([rewards]), rewardInfoModel.getRewards(), self.__rewardTooltips, getCollectionsBonusPacker())
            rewardInfoModels.addViewModel(rewardInfoModel)

        rewardInfoModels.invalidate()
        return

    def __getRewardState(self, requiredCount):
        if not self.__collectionsSystem.isRewardReceived(self.__collection.collectionId, requiredCount):
            return RewardState.UNRECEIVED
        if isRewardNew(self.__collection.collectionId, requiredCount):
            return RewardState.JUSTRECEIVED
        return RewardState.RECEIVED

    def __getItemState(self, itemId):
        if not self.__collectionsSystem.isItemReceived(self.__collection.collectionId, itemId):
            return ItemState.UNRECEIVED
        if isItemNew(self.__collection.collectionId, itemId):
            return ItemState.NEW
        return ItemState.RECEIVED

    def __onSetItemReceived(self, args):
        itemId = int(args.get(b'itemId'))
        setItemShown(self.__collection.collectionId, itemId)
        with self.viewModel.transaction() as model:
            self.__updateContentData()
            self.__updateCurrentNewItems(model=model)
        return

    def __onSetRewardReceived(self, args):
        requiredCount = int(args.get(b'requiredItemsCount'))
        setRewardShown(self.__collection.collectionId, requiredCount)
        self.__fillRewardsInfo()
        return

    def __onSetProgressItemsReceived(self):
        collectionId = self.__collection.collectionId
        setShownNewItemsCount(collectionId, self.__collectionsSystem.getReceivedProgressItemCount(collectionId))
        self.__fillProgression()
        return

    @replaceNoneKwargsModel
    def __onFinishTutorial(self, model=None):
        collectionId = self.__collection.collectionId
        setCollectionTutorialCompleted(collectionId)
        model.setIsTutorial(not isTutorialCompleted(self.__collection.collectionId))
        return

    def __onOpenItemPreview(self, args):
        itemId = int(args.get(b'itemId'))
        page = int(args.get(b'currentPage'))
        collectionId = self.__collection.collectionId
        self.__page = page
        self.__collectionId = collectionId
        showCollectionItemPreviewWindow(itemId, collectionId, page, self.__pagesCount)
        return

    def __onTabSelected(self, args):
        collectionName = args.get(b'collectionName')
        collection = self.__collectionsSystem.getCollectionByName(collectionName)
        if collection is not None:
            self.__collection = self.__collectionsSystem.getCollection(collection.collectionId)
            self.__rewardTooltips.clear()
            with self.viewModel.transaction() as model:
                self.__fillTabData(model=model)
                model.setPage(_INITIAL_PAGE)
        return

    @replaceNoneKwargsModel
    def __onBalanceUpdated(self, model=None):
        self.__updateContentData()
        self.__fillProgression(model=model)
        return

    def __onSettingsChanged(self):
        if not self.__collectionsSystem.isEnabled():
            showHangar()
            self.destroyWindow()
        return

    def __onClose(self):
        self.destroyWindow()
        return

    def __getContent(self, group, sub, name):
        path = self.__content.get(group, {}).get(sub, {}).get(name, b'')
        if not path:
            _logger.warning(b'Resource: %s not found', (b'/').join((group, sub, name)))
        return path


class CollectionWindow(WindowImpl):

    def __init__(self, layer, ctx, **kwargs):
        self.__background_alpha__ = 1.0
        super(CollectionWindow, self).__init__(content=CollectionView(ctx=ctx), wndFlags=WindowFlags.WINDOW, layer=layer)
        return
