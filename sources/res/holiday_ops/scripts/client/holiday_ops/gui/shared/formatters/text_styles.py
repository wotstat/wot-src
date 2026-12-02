from __future__ import absolute_import
from gui.shared.formatters.text_styles import _formatText
__all__ = (b'nyAmber', b'nyCrystal', b'nyEmerald', b'nyIron')

def nyAmber(text):
    return _formatText(b'nyAmber', text)


def nyIron(text):
    return _formatText(b'nyIron', text)


def nyCrystal(text):
    return _formatText(b'nyCrystal', text)


def nyEmerald(text):
    return _formatText(b'nyEmerald', text)
