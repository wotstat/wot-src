from __future__ import absolute_import

def registerHolidayOpsTextFormatters():
    from gui.server_events.awards_formatters import TEXT_FORMATTERS
    from holiday_ops.gui.shared.formatters import text_styles
    TEXT_FORMATTERS[b'ny_amber'] = text_styles.nyAmber
    TEXT_FORMATTERS[b'ny_iron'] = text_styles.nyIron
    TEXT_FORMATTERS[b'ny_crystal'] = text_styles.nyCrystal
    TEXT_FORMATTERS[b'ny_emerald'] = text_styles.nyEmerald
    return


def registerHolidayOpsBonuses():
    from constants import EVENT_TYPE
    from gui.server_events.bonuses import _BONUSES, SimpleBonus
    from holiday_ops_common.ho_constants import CurrentHOConstants
    from holiday_ops.gui.server_events.bonuses import groupsBonusFactory, hoCurrenciesFactory, hoTokensFactory, HOToyBonus
    _BONUSES[b'tokens'].update({b'default': hoTokensFactory, 
       (EVENT_TYPE.BATTLE_QUEST): hoTokensFactory, 
       (EVENT_TYPE.TOKEN_QUEST): hoTokensFactory, 
       (EVENT_TYPE.PERSONAL_QUEST): hoTokensFactory, 
       (EVENT_TYPE.ELEN_QUEST): hoTokensFactory})
    _BONUSES[b'groups'] = groupsBonusFactory
    _BONUSES[CurrentHOConstants.TOYS] = HOToyBonus
    _BONUSES[b'randomHOBooklet'] = SimpleBonus
    _BONUSES[b'randomHOGuide'] = SimpleBonus
    _BONUSES[b'randomHOInstruction'] = SimpleBonus
    _BONUSES[b'randomHOToy'] = SimpleBonus
    _BONUSES[b'randomHOCrewInstruction'] = SimpleBonus
    _BONUSES[b'currencies'] = hoCurrenciesFactory
    return
