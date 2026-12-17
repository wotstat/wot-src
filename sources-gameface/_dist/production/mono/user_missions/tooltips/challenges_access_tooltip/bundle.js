import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  A as e,
  Ct as a,
  Jt as c,
  On as l,
  at as t,
  bt as o,
  it as n,
  un as i,
  vt as p,
  yt as r,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { r as m } from "../../chunks/challenge_asset.js";
l();
var [d, h] = a()(({ observableModel: s }) => ({ root: s.object() }), i),
  j = "App_100fcdd2",
  _ = "App_title_6f729f97",
  u = "App_description_84c06ae8",
  x = "App_footer_7c7f3f9c",
  b = "App_separator_edcf04ac",
  A = "App_info_2a9eeca2",
  f = "App_missions_58596ea3",
  N = "App_value_bb9c3fb5",
  g = "App_delimiter_a1592085",
  v = "App_shield_c1956ad9",
  k = s(c(), 1),
  y = p(function () {
    const { model: s } = h(),
      { challengeID: e, challengeName: a, missionsCount: c, shields: l } = s.root.get();
    return (0, k.jsxs)("div", {
      className: j,
      children: [
        (0, k.jsx)(t, {
          className: _,
          path: "tooltips.quests.bonuses.token.challengeAccess.header",
          params: { challengeName: a },
        }),
        (0, k.jsx)(t, { className: u, path: "tooltips.quests.bonuses.token.challengeAccess.body" }),
        c > 0 &&
          (0, k.jsxs)("div", {
            className: x,
            children: [
              (0, k.jsx)("div", { className: b }),
              (0, k.jsxs)("div", {
                className: A,
                children: [
                  (0, k.jsx)(n, {
                    className: f,
                    path: "tooltips.quests.bonuses.token.challengeAccess.missions",
                    count: c,
                    params: { count: (0, k.jsx)("span", { className: N, children: c }) },
                  }),
                  (0, k.jsx)("div", { className: g }),
                  (0, k.jsx)("span", { className: N, children: l }),
                  (0, k.jsx)("div", { className: v, style: m(e, "active", 24) }),
                ],
              }),
            ],
          }),
      ],
    });
  });
o(
  (0, k.jsx)(r, {
    children: (0, k.jsx)(d, {
      children: (0, k.jsx)(e, {
        children: (0, k.jsx)(e.Decorator, { children: (0, k.jsx)(y, {}) }),
      }),
    }),
  }),
);
