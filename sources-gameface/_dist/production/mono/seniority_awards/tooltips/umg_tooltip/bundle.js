import { V as s, W as e, j as a, m as i, st as t, wt as c, yt as o } from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { i as r } from "../../chunks/vendor.js";
var [d, l] = e("WDRUmgTooltipModelProvider")(({ observableModel: s }) => ({ root: s.object() }), o),
  n = "App_306abd1e",
  p = "App_header_4bcce124",
  _ = "App_header__inactive_3ee9fb2e",
  m = "App_shadow_2c8c440",
  j = "App_title_5b2b4284",
  h = "App_content_51aef2cb",
  v = "App_description_849a18a2",
  x = "App_separator_cb1d57df",
  b = "App_inactiveContainer_f0b59ee5",
  A = "App_inactiveIcon_a974e225",
  N = "App_inactiveTitle_58571d59",
  u = t(),
  g = r(function () {
    const { model: s } = l(),
      { isActive: e } = s.root.get();
    return (0, u.jsxs)("div", {
      className: n,
      children: [
        (0, u.jsx)("div", {
          className: c(p, !e && _),
          children: (0, u.jsx)("div", {
            className: m,
            children: (0, u.jsx)(a, { path: "seniority_awards.tooltip.umg.title", className: j }),
          }),
        }),
        (0, u.jsxs)("div", {
          className: h,
          children: [
            (0, u.jsx)(a, { path: "seniority_awards.tooltip.umg.description.main", className: v }),
            !e &&
              (0, u.jsxs)(u.Fragment, {
                children: [
                  (0, u.jsx)("div", { className: x }),
                  (0, u.jsxs)("div", {
                    className: b,
                    children: [
                      (0, u.jsx)("div", { className: A }),
                      (0, u.jsx)("div", {
                        className: N,
                        children: (0, u.jsx)(a, {
                          path: "seniority_awards.tooltip.umg.inactive.text",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      ],
    });
  });
s(
  (0, u.jsx)(i, {
    children: (0, u.jsx)(i.Decorator, { children: (0, u.jsx)(d, { children: (0, u.jsx)(g, {}) }) }),
  }),
  { immediateLayout: !1 },
);
