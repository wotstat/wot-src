import { r as e } from "./rolldown-runtime.js";
import {
  C as a,
  Gt as s,
  Kt as t,
  Qt as n,
  at as i,
  ct as o,
  i as c,
  pt as r,
  q as l,
  tt as d,
  ut as m,
} from "./lib.js";
import { a as x, l as u, r as h, t as N } from "./resources.js";
import { a as g, i as v, n as _, t as b } from "./shield.js";
var j = {
    HOME: { context: "model.home" },
    SINGLE_REWARD: { context: "model.singleBoxRewards" },
    MULTIPLE_REWARD: { context: "model.multipleBoxesRewards" },
  },
  f = (e) => !!e && !e.includes("customizable/default"),
  p = (e, a) => {
    return ((s = e), f((t = a)) ? t : f(s) ? s : t || s);
    var s, t;
  },
  y = (e, a) => {
    const s = p(e, a);
    return { src: s, type: s.split(":")[0] };
  },
  C = { image: "img", video: "video" },
  w = {
    dynamicVideos: { boxesOpening: "awardViews.openingBoxVideo" },
    dynamicImages: { boxesOpening: "awardViews.openingBox" },
  },
  B = (e, a, s, t) => {
    const n = `${a}_${s}`,
      i = e.dynamicImages.boxesOpening.dynOpt(n, s),
      { src: o, type: c } = y(i, e.dynamicVideos.boxesOpening.dynOpt(n, s));
    return c === C.video ? { video: o, image: i, sound: t } : { image: o };
  },
  T = (e) => e.some((e) => Boolean(e.video)),
  k = (e, a) => {
    const s = N(w, e);
    return T([B(s, a, u.Common), B(s, a, u.Rare)]);
  },
  I = e(t()),
  A = (e) => {
    const { width: a, height: s } = o(),
      t = a / s;
    return (0, I.useMemo)(
      () =>
        e >= t
          ? { width: s * e + "rem", height: `${s}rem` }
          : { width: `${a}rem`, height: a / e + "rem" },
      [s, t, a, e],
    );
  },
  L = "Loader_a1c28e8a",
  q = "Loader_icon_aa53996d",
  O = "Loader_text_9d6119c3",
  P = e(r());
function R({ img: e, text: a, className: t }) {
  return (0, P.jsxs)("div", {
    className: s(L, t),
    children: [
      (0, P.jsx)("div", { className: q, style: { backgroundImage: `url(${e})` } }),
      (0, P.jsx)("div", { className: O, children: a }),
    ],
  });
}
var z = "AnimationCheckbox_f57b04ae",
  E = "AnimationCheckbox_check_8cef4f2f",
  V = "AnimationCheckbox_checkIcon_78c7cede",
  $ = "AnimationCheckbox_label_6d54acd3";
function G({ className: e, isActive: a, text: t, disable: n = !1, onClick: i }) {
  return (0, P.jsx)("div", {
    className: s(z, e),
    children: (0, P.jsx)(c, {
      classNames: { check: E, checkIcon: V, label: $ },
      disabled: n,
      checked: a,
      onCheckedChange: i,
      children: t,
    }),
  });
}
var M = "Shadow_90d42d74";
function Q({ className: e = "" }) {
  return (0, P.jsx)("div", { className: s(M, e) });
}
var S = (0, I.createContext)({ eventName: "" });
function D({ eventName: e, children: a }) {
  return (0, P.jsx)(S.Provider, { value: { eventName: e }, children: a });
}
var H = "Caption_ba85a9b";
function K({ children: e, className: a, ...t }) {
  return (0, P.jsx)("div", { className: s(H, a), ...t, children: e });
}
var W = "Control_fcb22b97";
function U({ children: e, className: a }) {
  return (0, P.jsx)("div", { className: s(W, a), children: e });
}
var F = "Controls_9d09936a";
var J = {
    images: { infoIcon: "common.icons.info_light.s24x24" },
    texts: {
      guaranteedTitle: "guaranteedTitle.text",
      guaranteedTitleName: "guaranteedTitle.textName",
    },
  },
  X = "Line_922d96a0",
  Y = "Line_icon_b09df192";
function Z({ counts: e, category: t, eventName: i, className: o }) {
  const c = n.resolve("views"),
    { images: r, texts: d } = h(J, i),
    x = l({
      contentId: c.read((e) => e.mono.lootbox.tooltips.guaranteed_reward_info("resId")),
      args: { category: t, eventName: i },
    }),
    u = m({ size: v.small }, { large: { size: v.large } }),
    { guaranteed: N } = g(i);
  return (0, P.jsxs)(_, {
    ...x,
    className: s(X, o),
    children: [
      (0, P.jsx)(a, {
        text: d.guaranteedTitle,
        upgradeLegacy: !0,
        params: {
          count: (0, P.jsx)(b, { size: u.size, counts: e, eventName: i }),
          name: (0, P.jsx)(_.Highlight, {
            highlight: e <= N.accent,
            color: N.highlight.color,
            text: d.guaranteedTitleName,
          }),
        },
      }),
      (0, P.jsx)(_.Info, { className: Y, src: r.infoIcon }),
    ],
  });
}
function ee(e) {
  const { eventName: a } = I.useContext(S);
  return (0, P.jsx)(Z, { ...e, eventName: a });
}
var ae = {
    texts: {
      quantityAvailableTitle: "quantityTitle.boxesAvailable",
      quantityNoBoxesTitle: "quantityTitle.noBoxes",
    },
  },
  se = "Quantity_count_3dd338ce";
function te({ boxesCount: e = 0, className: s }) {
  const { eventName: t } = I.useContext(S),
    { texts: n } = h(ae, t);
  return (0, P.jsx)(K, {
    className: s,
    children:
      e > 0
        ? (0, P.jsx)(a, {
            text: n.quantityAvailableTitle,
            params: { boxesCount: (0, P.jsx)("span", { className: se, children: e }) },
            upgradeLegacy: !0,
          })
        : n.quantityNoBoxesTitle,
  });
}
var ne = "BoxPanel_4ea90a11",
  ie = "BoxPanel_guaranteed_d08d90be",
  oe = "BoxPanel_caption_3b168a33",
  ce = "BoxPanel_control_e99a2e5d",
  re = "BoxPanel_shadow_187173ce";
function le({ eventName: e, children: a, className: t }) {
  return (0, P.jsx)(D, {
    eventName: e,
    children: (0, P.jsx)("div", { className: s(ne, t), children: a }),
  });
}
((le.Controls = function ({ children: e, className: a }) {
  return (0, P.jsx)("div", { className: s(F, a), children: e });
}),
  (le.Control = ({ className: e, ...a }) => (0, P.jsx)(U, { ...a, className: s(ce, e) })),
  (le.Guaranteed = ({ className: e, ...a }) => (0, P.jsx)(ee, { ...a, className: s(ie, e) })),
  (le.Quantity = ({ className: e, ...a }) => (0, P.jsx)(te, { ...a, className: s(oe, e) })),
  (le.Caption = ({ className: e, ...a }) => (0, P.jsx)(K, { ...a, className: s(oe, e) })),
  (le.Shadow = ({ className: e, ...a }) => (0, P.jsx)(Q, { ...a, className: s(re, e) })));
var de = (e, a) => {
  const [s, t] = d(() => !e.current?.getCachedKeyframes()?.length || (a(), !1));
  i(() => (s(), t));
};
export {
  Q as a,
  A as c,
  k as d,
  C as f,
  S as i,
  B as l,
  j as m,
  le as n,
  G as o,
  y as p,
  Z as r,
  R as s,
  de as t,
  T as u,
};
