from __future__ import absolute_import
from gui.impl import backport
from gui.impl.gen import R
GRINCH_TOKEN_STYLES = (b'grinch', b'ny_gp')
GRINCH_TOKEN_STYLE_BY_ID = {b'grinch:token': b'grinch'}
GRINCH_PROGRESSION_QUEST_PREFIX = b'grinch:progression:'

def getGrinchTokenImage(size, iconName):
    resource = R.images.grinch_progression.gui.maps.icons.quests.tokens.dyn(size).dyn(iconName)
    if resource.isValid():
        return resource()
    else:
        return


def getGrinchTokenName(iconName):
    return backport.text(R.strings.grinch_progression.tokenTooltip.name.dyn(iconName)())


def getGrinchTokenDescription(iconName):
    return backport.text(R.strings.grinch_progression.tokenTooltip.description.dyn(iconName)())
