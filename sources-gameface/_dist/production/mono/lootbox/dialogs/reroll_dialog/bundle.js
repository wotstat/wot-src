import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  B as s,
  C as o,
  G as t,
  Gt as a,
  H as r,
  I as c,
  Kt as n,
  Lt as l,
  Mt as i,
  Pt as d,
  R as u,
  V as m,
  W as p,
  g as h,
  h as v,
  it as x,
  pt as f,
  ut as j,
  v as N,
  y as _,
  z as b,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { r as g, t as B } from "../../chunks/resources.js";
n();
var y = "Body_fad1a538",
  z = e(f());
var A = "ButtonGroup_92a5d98f",
  C = "ButtonGroup_button_58dccf2c";
var k = "CloseButton_643e2b20";
var R = "Description_4c003c21";
var T = "Divider_72500b9a";
var D = "Overlay_f995170b";
var G = "Title_7d49f5c4";
var M = "RerollDialog_8d9e6775";
function E({ children: e, className: s }) {
  return (0, z.jsx)("div", { className: a(M, s), children: e });
}
((E.Overlay = function ({ children: e, className: s }) {
  return (0, z.jsx)("div", { className: a(D, s), children: e });
}),
  (E.Body = function ({ children: e, className: s }) {
    return (0, z.jsx)("div", { className: a(y, s), children: e });
  }),
  (E.Title = function ({ children: e, className: s }) {
    return (0, z.jsx)("div", { className: a(G, s), children: e });
  }),
  (E.Description = function ({ children: e, className: s }) {
    return (0, z.jsx)("div", { className: a(R, s), children: e });
  }),
  (E.Divider = function ({ className: e }) {
    return (0, z.jsx)("div", { className: a(T, e) });
  }),
  (E.ButtonGroup = function ({ buttons: e, className: s }) {
    const o = j({ size: c.sizes.medium }, { large: { size: c.sizes.large } });
    return (0, z.jsx)("div", {
      className: a(A, s),
      children: e.map((e, s) =>
        (0, z.jsx)(
          c,
          {
            className: C,
            autoAlignContent: !1,
            theme: 0 === s ? c.themes.primary : c.themes.secondary,
            size: o.size,
            onClick: e.action,
            soundTarget: e.soundTarget,
            children: e.label,
          },
          s,
        ),
      ),
    });
  }),
  (E.CloseButton = function ({ children: e, close: s, onMouseEnter: o, className: t }) {
    return (0, z.jsx)("div", { className: a(k, t), onClick: s, onMouseEnter: o, children: e });
  }));
var L = {
    texts: {
      title: "confirmRerollLootBox.title",
      reopenButton: "confirmRerollLootBox.reopen",
      cancelButton: "confirmRerollLootBox.cancel",
    },
  },
  O = { dynamicTexts: { description: "confirmRerollLootBox.description" } },
  [P, w] = r()(
    ({ observableModel: e }) => {
      const s = { root: e.object(), price: e.object("price") },
        o = m(() => g(L, s.root.get().eventName), { equals: d }),
        t = m(() => B(O, s.root.get().eventName), { equals: d });
      return { ...s, computes: { resources: o, dynamicResources: t } };
    },
    ({ externalModel: e }) => ({
      confirm: e.createCallbackNoArgs("confirm"),
      close: e.createCallbackNoArgs("cancel"),
    }),
  ),
  W = "App_459d87fe",
  q = "App_overlay_4293c229",
  H = "App_title_187eb294",
  I = "App_description_a4083397",
  K = "App_divider_f69c7e5d",
  S = "App_closeButton_cd55d856",
  V = u(function () {
    const { model: e, controls: s } = w(),
      { texts: t } = e.computes.resources(),
      a = e.price.get(),
      r = p(),
      { dynamicTexts: c } = e.computes.dynamicResources();
    x(i.ESCAPE, () => {
      s.close();
    });
    const n = j({ size: h.medium }, { medium: { size: h.medium }, large: { size: h.large } });
    const l = [
      { action: s.confirm, label: t.reopenButton },
      { action: s.close, soundTarget: "lb:dialogs:reroll:cancel", label: t.cancelButton },
    ];
    return (0, z.jsxs)(E, {
      className: W,
      children: [
        (0, z.jsx)(E.Overlay, { className: q }),
        (0, z.jsxs)(E.Body, {
          children: [
            (0, z.jsx)(E.Title, {
              className: H,
              children: (0, z.jsx)(o, {
                text: t.title,
                params: {
                  cost: (0, z.jsx)(v, {
                    type: a.name,
                    size: n.size,
                    reverse: !0,
                    children: a.value,
                  }),
                },
              }),
            }),
            (0, z.jsx)(E.Description, {
              className: I,
              children: (0, z.jsx)(o, {
                text: c.description.dynOpt(e.root.get().eventName),
                split: !0,
              }),
            }),
            (0, z.jsx)(E.Divider, { className: K }),
            (0, z.jsx)(E.ButtonGroup, { buttons: l }),
          ],
        }),
        (0, z.jsx)(E.CloseButton, {
          close: function (e) {
            (r.play("close"), s.close(), e.stopPropagation());
          },
          onMouseEnter: function () {
            r.play("mouse-enter");
          },
          className: S,
          children: (0, z.jsx)(N, { path: "ui.close_btn", width: 48, height: 48 }),
        }),
      ],
    });
  }),
  F = t({ click: { "lb:dialogs:reroll:cancel": "cancelcloseno" } });
b(
  new s()
    .addWithProps(_, { soundsOverrides: F })
    .addWithProps(P, {})
    .render((0, z.jsx)(V, {})),
).then(() => l());
