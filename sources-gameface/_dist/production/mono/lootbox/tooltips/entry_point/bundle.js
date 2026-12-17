import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  B as s,
  Ft as t,
  Gt as r,
  H as i,
  Kt as a,
  R as o,
  St as n,
  p as c,
  pt as l,
  s as d,
  u as m,
  y as x,
  z as _,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { r as p } from "../../chunks/resources.js";
var j = {
    images: { alert: "entry_point.alert" },
    texts: {
      title: "eventName.lowerCase",
      description: "entryPoint.tooltip.description",
      warningTitle: "entryPoint.tooltip.warningTitle",
      warningDescription: "entryPoint.tooltip.warningDescription",
      timerText: "entryPoint.tooltip.timerText",
    },
  },
  [u, b] = i()(({ observableModel: e }) => {
    const s = e.object().get().eventName;
    return { root: e.object(), resources: n.box(p(j, s)), computes: {} };
  }, t),
  h = "Timer_f577f798",
  v = "Timer_text_fda9edbe",
  f = "Timer_9f04d336",
  g = e(l(), 1);
var T = o(function () {
    const { model: e } = b(),
      { eventExpireTime: s } = e.root.get(),
      { texts: t } = e.resources.get();
    return (0, g.jsxs)("div", {
      className: h,
      children: [
        (0, g.jsx)("div", { className: v, children: t.timerText }),
        (0, g.jsx)(c, { className: f, start: s }),
      ],
    });
  }),
  N = {
    title: "BaseTooltip_title_48e90642",
    description: "BaseTooltip_description_85752c32",
    fadeIn: "BaseTooltip_fadeIn_93d80cba",
  };
var w = o(function () {
    const { model: e } = b(),
      { texts: s } = e.resources.get();
    return (0, g.jsxs)("div", {
      className: N.base,
      children: [
        (0, g.jsx)("div", { className: N.title, children: s.title }),
        (0, g.jsx)(m, { classMix: N.description, text: s.description }),
        (0, g.jsx)(T, {}),
      ],
    });
  }),
  I = {
    base: "AlertIcon_7dcecd8f",
    shadow: "AlertIcon_shadow_5a06c9a",
    base__big: "AlertIcon_base__big_a8a4098d",
    icon: "AlertIcon_icon_3bb8b40",
    fadeIn: "AlertIcon_fadeIn_a8a4098d",
  },
  y = "small";
function E({ icon: e, hasShadow: s = !1, size: t = y, className: i }) {
  return (0, g.jsxs)("div", {
    className: r(I.base, I[`base__${t}`], i),
    children: [
      s && (0, g.jsx)("div", { className: I.shadow }),
      (0, g.jsx)("div", { className: I.icon, style: { backgroundImage: `url(${e})` } }),
    ],
  });
}
var A = "ErrorTooltip_1a899ce5",
  k = "ErrorTooltip_alertIcon_5a74f389",
  P = "ErrorTooltip_title_1e223726",
  B = "ErrorTooltip_text_fd3d5167",
  D = "ErrorTooltip_description_ad6fcc31";
var z = o(function () {
    const { model: e } = b(),
      { images: s, texts: t } = e.resources.get();
    return (0, g.jsxs)("div", {
      className: A,
      children: [
        (0, g.jsxs)("div", {
          className: P,
          children: [
            (0, g.jsx)(E, { className: k, icon: s.alert }),
            (0, g.jsx)("div", { className: B, children: (0, g.jsx)(m, { text: t.warningTitle }) }),
          ],
        }),
        (0, g.jsx)("div", { className: D, children: t.warningDescription }),
      ],
    });
  }),
  M = "App_70d855b6";
var S = o(function () {
  const { model: e } = b(),
    { isEnabled: s } = e.root.get();
  return (0, g.jsx)(d, {
    children: (0, g.jsx)(d.Decorator, {
      children: (0, g.jsx)("div", {
        className: M,
        children: s ? (0, g.jsx)(w, {}) : (0, g.jsx)(z, {}),
      }),
    }),
  });
});
a();
_(
  new s()
    .add(x)
    .addWithProps(u, {})
    .render((0, g.jsx)(S, {})),
);
