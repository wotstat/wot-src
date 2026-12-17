import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  C as t,
  Ft as s,
  Gt as r,
  H as a,
  Kt as c,
  Pt as p,
  R as l,
  V as o,
  h as i,
  pt as m,
  s as n,
  z as d,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { r as u, t as x } from "../../chunks/resources.js";
import { t as j } from "../../chunks/group_steps.js";
import { t as _ } from "../../chunks/divider2.js";
var f = e(c(), 1),
  h = {
    texts: {
      attempt: "tooltip.reroll.attempt",
      price: "tooltip.reroll.price",
      singleStep: "reroll.singleStep",
      template: "reroll.template",
      free: "reroll.free",
    },
    images: { divider: "common.noise" },
  },
  N = { dynamicTexts: { title: "tooltip.reroll.title", text: "tooltip.reroll.text" } },
  [v, g] = a()(({ observableModel: e }) => {
    const t = { root: e.object(), prices: e.arrayClone("prices") },
      { eventName: s } = t.root.get(),
      r = o(() => u(h, s), { equals: p }),
      a = o(() => x(N, s), { equals: p });
    return { ...t, computes: { resources: r, dynamicResources: a } };
  }, s),
  y = "Step_ee60b742",
  A = "Step_700f8f43",
  b = "Step_currency_c7a9823f",
  S = "Step_icon_48d4a79d",
  k = "Step_through_54d48531",
  R = e(m(), 1),
  T = l(function ({ step: e, attemptWidth: s }) {
    const { model: a } = g(),
      { rerollAttempts: c, currency: p } = a.root.get(),
      { texts: l } = a.computes.resources(),
      o = ((e) =>
        e.end === e.start
          ? { text: l.singleStep, params: { step: e.end } }
          : { text: l.template, params: { start: e.start, end: e.end } })(e),
      m = c - 1 >= e.end;
    return (0, R.jsxs)("div", {
      className: y,
      children: [
        (0, R.jsx)(t, {
          className: r(A, m && k),
          text: o.text,
          params: o.params,
          style: { width: `${s}rem` },
        }),
        0 === e.value
          ? (0, R.jsx)(t, { text: l.free, className: r(m && k) })
          : (0, R.jsx)(i, {
              type: p || "",
              reverse: !0,
              className: r(b, m && k),
              classNames: { icon: S },
              children: e.value,
            }),
      ],
    });
  }),
  W = "App_add91900",
  $ = "App_title_d21ca856",
  q = "App_description_dd0cc180",
  w = "App_stepsTitleWrapper_ce9f6626",
  C = "App_attempt_dfe9810f",
  F = "App_stepTitle_91c959c",
  O = "App_step_5557ffec",
  z = "App_divider_adbb8aff",
  D = "App_steps_c958d9b7",
  E = l(function () {
    const { model: e } = g(),
      { eventName: s } = e.root.get(),
      r = e.prices.get(),
      { texts: a } = e.computes.resources(),
      { dynamicTexts: c } = e.computes.dynamicResources(),
      p = j(r.slice(1)),
      [l, o] = (0, f.useState)(0),
      i = (0, f.useRef)(null);
    return (
      (0, f.useLayoutEffect)(() => {
        i.current && o(i.current.offsetWidth);
      }, [a.attempt]),
      (0, R.jsxs)("div", {
        className: W,
        children: [
          (0, R.jsx)(t, { className: $, text: c.title.dynOpt(s) }),
          (0, R.jsx)(t, { className: q, text: c.text.dynOpt(s) }),
          (0, R.jsxs)(R.Fragment, {
            children: [
              (0, R.jsxs)("div", {
                className: w,
                children: [
                  (0, R.jsx)("div", {
                    className: C,
                    ref: i,
                    children: (0, R.jsx)(t, { className: F, text: a.attempt }),
                  }),
                  (0, R.jsx)(t, { className: F, text: a.price }),
                ],
              }),
              (0, R.jsx)("div", {
                className: D,
                children: p.map((e, t) =>
                  (0, R.jsxs)(
                    "div",
                    {
                      className: O,
                      children: [
                        (0, R.jsx)(_, { eventName: s, className: z }),
                        (0, R.jsx)(T, { attemptWidth: l, step: e }),
                      ],
                    },
                    `${e}_${t}`,
                  ),
                ),
              }),
            ],
          }),
        ],
      })
    );
  });
d(
  (0, R.jsx)(v, {
    children: (0, R.jsx)(n, { children: (0, R.jsx)(n.Decorator, { children: (0, R.jsx)(E, {}) }) }),
  }),
);
