from __future__ import absolute_import, division
import typing
if typing.TYPE_CHECKING:
    from hot_n_cold_common.cgf_components import CustomEmissionComponent
GLOW_PARAMS = (
 (b'detailMaskInfluence', b'g_detailMaskInfluence'),
 (b'applyAOMask', b'g_applyAOMask'),
 (b'useAOAsEmissionMap', b'g_useAOAsEmissionMap'),
 (b'aoMaskInfluence', b'g_aoMaskInfluence'),
 (b'aoMaskLevelsMin', b'g_aoMaskLevelsMin'),
 (b'aoMaskLevelsMax', b'g_aoMaskLevelsMax'),
 (b'separateChannels', b'g_separateChannels'),
 (b'channelsIntensity', b'g_channelsIntensity'),
 (b'emissionTint', b'g_emissionTint'))
_POWER = b'camoEmissionParams'
_POWER_ATTRS = (b'emissionDeferredPower', b'emissionForwardPower')
_POWER_UNUSED = (0.0, 1.0)
GLOW_OFF = {_POWER: ((0.0, 0.0) + _POWER_UNUSED)}
_SWITCH_ATTRS = frozenset((b'separateChannels', b'applyAOMask', b'useAOAsEmissionMap'))
_SHADER_SWITCHES = frozenset(shader for attr, shader in GLOW_PARAMS if attr in _SWITCH_ATTRS)
_AO_AS_MAP = b'g_useAOAsEmissionMap'

def fadeRatio(elapsed, duration):
    if duration <= 0.0:
        return 1.0
    t = min(max(elapsed / duration, 0.0), 1.0)
    return t * t * (3.0 - 2.0 * t)


def _blendValue(start, target, ratio):
    if isinstance(target, bool):
        return target
    if isinstance(target, tuple):
        return tuple(s + (t - s) * ratio for s, t in zip(start, target))
    return start + (target - start) * ratio


def _dimmed(params, ratio):
    result = dict(params)
    power = params.get(_POWER)
    if power is not None:
        result[_POWER] = (
         power[0] * ratio, power[1] * ratio) + tuple(power[2:])
    return result


def _switchesDiffer(start, target):
    if start.get(_AO_AS_MAP) is True and target.get(_AO_AS_MAP) is True:
        return False
    return any(name in start and start[name] != target[name] for name in _SHADER_SWITCHES if name in target)


def blendParams(start, target, ratio):
    if ratio < 1.0 and _POWER in start and _switchesDiffer(start, target):
        if ratio < 0.5:
            return _dimmed(dict(target, **start), 1.0 - ratio * 2.0)
        return _dimmed(target, ratio * 2.0 - 1.0)
    else:
        result = {}
        for name, value in target.items():
            begin = start.get(name)
            if begin is None or ratio >= 1.0:
                result[name] = value
            else:
                result[name] = _blendValue(begin, value, ratio)

        return result


def _toShaderValue(attr, value):
    if attr in _SWITCH_ATTRS:
        return bool(value)
    if hasattr(value, b'w'):
        return (float(value.x), float(value.y), float(value.z), float(value.w))
    if hasattr(value, b'z'):
        return (float(value.x), float(value.y), float(value.z))
    if isinstance(value, (tuple, list)):
        return tuple(float(v) for v in value)
    return float(value)


def readGlowParams(component):
    params = {shader: _toShaderValue(attr, getattr(component, attr)) for attr, shader in GLOW_PARAMS}
    params[_POWER] = tuple(float(getattr(component, attr)) for attr in _POWER_ATTRS) + _POWER_UNUSED
    return params
