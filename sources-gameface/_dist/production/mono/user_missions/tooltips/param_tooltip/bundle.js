import { n as s, r as e } from "../../chunks/rolldown-runtime.js";
import {
  A as t,
  At as a,
  Cn as n,
  Ct as r,
  Dn as o,
  Jt as i,
  On as l,
  Pn as m,
  Sn as c,
  St as d,
  Tn as p,
  at as u,
  bn as x,
  bt as h,
  ct as j,
  dn as _,
  j as f,
  lt as v,
  ot as b,
  un as y,
  ut as k,
  v as N,
  vn as C,
  vt as g,
  xn as w,
  xt as A,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { t as I } from "../../chunks/divider.js";
import { t as O } from "../../chunks/helpers.js";
import { t as S } from "../../chunks/spec_conditions.js";
var T = e(l(), 1),
  [D, M] = r()(({ observableModel: s }) => {
    const e = s.primitives(["params", "type"]);
    return {
      type: e.type,
      computes: {
        params: d.primitive(function (s) {
          return s(e.params.get());
        }),
      },
    };
  }, y);
function P(s) {
  return function () {
    return M().model.computes.params(s);
  };
}
var $ = "Index_62decda",
  E = "Index_header_805f33ff",
  B = "Index_description_21b8299a",
  J = "Index_timerBlock_6d6f592",
  L = "Index_divider_835afce3",
  R = s({ RerollTooltipParamsSchema: () => q, default: () => H }),
  U = e(i(), 1),
  q = k({ rerollCooldown: v(), rerollAvailableTimestamp: v() }),
  z = P(N(q)),
  F = (s, e, t) =>
    s > 0 ? (e > 0 ? "days_hrs" : "days") : e > 0 ? (t > 0 ? "hrs_mins" : "hrs") : "mins",
  G = m.resolve("strings");
function H() {
  const { rerollCooldown: s, rerollAvailableTimestamp: e } = z(),
    [r, o, i] = C(c(s), ["D", "h", "m"]),
    l = a((0, T.useMemo)(() => ({ until: x(e), tick: c(1) }), [e])),
    m = (0, T.useMemo)(() => _(x(e), (s) => n(s, w()), p), [e]);
  return (0, U.jsx)(t, {
    children: (0, U.jsx)(t.Decorator, {
      children: (0, U.jsxs)("div", {
        className: $,
        children: [
          (0, U.jsx)(u, { path: "user_missions.tooltip.daily_reroll.header", className: E }),
          (0, U.jsx)("div", {
            className: B,
            children: G.readOrEmpty("user_missions.tooltip.weekly_reroll.description")
              .split("\n")
              .map((s, e) =>
                (0, U.jsx)(
                  b,
                  {
                    text: s,
                    split: !0,
                    params: {
                      time: (0, U.jsx)(u, {
                        path: `user_missions.common.duration.${F(Number(r), Number(o), Number(i))}`,
                        params: { days: r, hours: o, minutes: i },
                      }),
                    },
                  },
                  `${s}-${e}`,
                ),
              ),
          }),
          !1 === l.done &&
            (0, U.jsxs)("div", {
              className: J,
              children: [
                (0, U.jsx)(I, { className: L }),
                (0, U.jsx)(u, {
                  path: "user_missions.tooltip.common.timer",
                  params: { timeLeft: (0, U.jsx)(f, { start: m }) },
                }),
              ],
            }),
        ],
      }),
    }),
  });
}
var K = "Index_d037ad5c",
  Q = s({ SpecConditionsTooltipParamsSchema: () => V, default: () => X }),
  V = k({ specConditions: j(O) }),
  W = P(N(V));
function X() {
  const { specConditions: s } = W();
  return (0, U.jsx)(t, {
    children: (0, U.jsx)(t.Decorator, {
      children: (0, U.jsx)("div", { className: K, children: (0, U.jsx)(S, { specConditions: s }) }),
    }),
  });
}
var Y = "App_text_13feac86",
  Z = "App_text__bold_f88f7b4e";
function ss({ type: s }) {
  return (0, U.jsxs)("div", {
    className: Y,
    children: [
      "Unknown tooltip type:",
      (0, U.jsx)("span", { className: o(Y, Z), children: s.length > 0 ? s : "<empty>" }),
    ],
  });
}
var es = Object.fromEntries(
  Object.entries(Object.assign({ "./reroll/index.tsx": R, "./spec_conditions/index.tsx": Q })).map(
    ([s, e]) => [s.split("/").at(-2), { Component: e.default }],
  ),
);
var ts = g(function () {
  const { model: s } = M(),
    e = s.type.get(),
    a = es[e]?.Component;
  return (0, U.jsx)(t, { children: a ? (0, U.jsx)(a, {}) : (0, U.jsx)(ss, { type: e }) });
});
h(new A().add(D).render((0, U.jsx)(ts, {})));
