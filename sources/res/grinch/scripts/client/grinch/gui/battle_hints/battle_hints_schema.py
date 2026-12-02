from __future__ import absolute_import
import typing
from dict2model import fields
from hints.battle.schemas.base import ClientHintTextModel, ClientHintModel, CHMLifecycleType, CHMVisualType, CHMSoundType, ClientHintSchema, ClientHintTextSchema, CHMHistoryType
from hints_common.battle.schemas.base import CommonHintContextModel, CommonHintPropsSchema, CommonHintPropsModel
if typing.TYPE_CHECKING:
    from dict2model.extensions.battle_type import BattleTypeModel

class GrinchEventHintTextModel(ClientHintTextModel):
    __slots__ = (b'subtitleKey', b'_subtitle', b'hasBanner')

    def __init__(self, raw, key, template, highlight, subtitleKey, hasBanner):
        super(GrinchEventHintTextModel, self).__init__(raw, key, template, highlight)
        self.subtitleKey = subtitleKey
        self._subtitle = self._createMessage(key=self.subtitleKey)
        self.hasBanner = hasBanner
        return

    @property
    def subtitle(self):
        return self._subtitle


class GrinchHintPropsModel(CommonHintPropsModel):
    __slots__ = (b'showCountdown', b'icon')

    def __init__(self, name, scope, component, unique, priority, skipOverlay, battleTypes, showCountdown, icon):
        super(GrinchHintPropsModel, self).__init__(name=name, scope=scope, component=component, unique=unique, priority=priority, battleTypes=battleTypes, skipOverlay=skipOverlay)
        self.showCountdown = showCountdown
        self.icon = icon
        return


class GrinchHintPropsSchema(CommonHintPropsSchema[GrinchHintPropsModel]):

    def __init__(self):
        super(GrinchHintPropsSchema, self).__init__(modelClass=GrinchHintPropsModel)
        self._fields[b'showCountdown'] = fields.Boolean(required=False, default=True)
        self._fields[b'icon'] = fields.String(required=False, default=b'')
        return


class GrinchEventHintTextSchema(ClientHintTextSchema[GrinchEventHintTextModel]):

    def __init__(self):
        super(GrinchEventHintTextSchema, self).__init__(checkUnknown=True, modelClass=GrinchEventHintTextModel)
        self._fields[b'subtitleKey'] = fields.String(required=False, default=b'')
        self._fields[b'hasBanner'] = fields.Boolean(required=False, default=False)
        return


class GrinchEventHintModel(ClientHintModel[GrinchHintPropsModel, GrinchEventHintTextModel, CHMVisualType, CHMSoundType, CHMLifecycleType, CommonHintContextModel, CHMHistoryType]):
    pass


hintPropsSchema = GrinchHintPropsSchema()
hintTextSchema = GrinchEventHintTextSchema()
hintSchema = ClientHintSchema[GrinchEventHintModel](propsSchema=hintPropsSchema, textSchema=hintTextSchema, contextSchema=CommonHintContextModel, modelClass=GrinchEventHintModel)
