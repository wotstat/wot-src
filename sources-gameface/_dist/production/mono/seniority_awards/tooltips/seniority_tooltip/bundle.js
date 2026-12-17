import { n as e } from "../../chunks/rolldown-runtime.js";
import {
  A as a,
  B as s,
  Dt as r,
  Et as t,
  M as c,
  P as i,
  R as l,
  V as o,
  W as n,
  m as d,
  st as m,
  yt as p,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { i as _ } from "../../chunks/vendor.js";
import { t as h } from "../../chunks/category.js";
var j = e(t(), 1),
  x = e(i(), 1),
  b = (e, a) => ({ alphaTester: e.includes("at"), betaTester: e.includes("bt"), notNewbie: a > 0 }),
  [g, v] = n()(
    ({ observableModel: e }) => ({ root: e.object(), categories: e.array("categories", []) }),
    p,
  ),
  u = "Description_f28b252f",
  y = "Description_rank_6de41a4c",
  N = "Description_segment_7e47fac5",
  f = m(),
  k = ({ rank: e, segment: a }) =>
    (0, f.jsxs)("div", {
      className: u,
      children: [
        (0, f.jsx)("div", { className: y, children: e }),
        (0, f.jsx)("div", { className: N, children: a }),
      ],
    }),
  $ = "Header_382e691a",
  w = "Header_medals_bb4461bf",
  T = "Header_medal_abf5c26",
  A = "Header_title_9c192754",
  E = "Header_formattedTitle_d01fbd5",
  O = "seniority_awards.tooltip.medalBlock.label",
  D = ({ category: e, years: s }) => {
    const { alphaTester: t, betaTester: i, notNewbie: o } = b(e, s),
      n = r.resolve("intl"),
      d = r.resolve("strings"),
      m = d.readOrEmpty(`${O}.${t ? "ca" : "cb"}`);
    return (0, f.jsxs)("div", {
      className: $,
      children: [
        (0, f.jsxs)("div", {
          className: w,
          children: [
            t && (0, f.jsx)(l, { className: T, path: "achievement.c_80x80.alphaTester" }),
            i && (0, f.jsx)(l, { className: T, path: "achievement.c_80x80.betaTester" }),
            o &&
              (0, f.jsx)(l, {
                className: T,
                path: `achievement.c_80x80.c_${s < 10 ? "0" : ""}${s}YearsOfService`,
              }),
          ],
        }),
        (0, f.jsxs)("div", {
          className: A,
          children: [
            o &&
              (t || i
                ? (0, f.jsx)(c, {
                    className: E,
                    upgradeLegacy: !0,
                    split: !0,
                    text: d.readOrEmpty(`${O}.and`),
                    params: {
                      abLabel: m,
                      yearsLabel: (0, f.jsx)(a, {
                        path: `${O}.duration`,
                        count: s,
                        params: { count: n.formatNumber("integral", s) },
                      }),
                    },
                  })
                : (0, f.jsx)(a, { path: `${O}.duration`, count: s, params: { count: "" } })),
            !o && (t || i) && m,
          ],
        }),
      ],
    });
  },
  H = "App_decorator_5f3651a8",
  L = "App_content_6e357f20",
  B = "App_content__headerVisible_d70f2fdc",
  M = "App_section_cfb8f1aa",
  V = "App_separator_d4523299",
  C = "App_subtitle_462cd49b",
  F = _(() => {
    const { model: e } = v(),
      { category: a, maxCategory: s, years: t } = e.root.get(),
      { alphaTester: c, betaTester: i, notNewbie: l } = b(a, t),
      o = c || i || l,
      n = r.resolve("strings");
    return (0, f.jsx)(d, {
      children: (0, f.jsx)(d.Decorator, {
        className: H,
        children: (0, f.jsxs)("div", {
          className: (0, x.default)(L, o && B),
          children: [
            o && (0, f.jsx)(D, { category: a, years: t }),
            (0, f.jsxs)("div", {
              className: M,
              children: [
                (0, f.jsx)("div", { className: V }),
                (0, f.jsx)("div", {
                  className: C,
                  children: n.readOrEmpty(`seniority_awards.tooltip.congratulation.${h(a, s)}`),
                }),
                (0, f.jsx)("div", { className: V }),
              ],
            }),
            e.categories
              .get()
              .map(({ value: e }, a) =>
                (0, f.jsxs)(
                  j.Fragment,
                  {
                    children: [
                      a > 0 && (0, f.jsx)("div", { className: V }),
                      (0, f.jsx)(k, {
                        rank: n.readOrEmpty(`seniority_awards.tooltip.rank.${e}`),
                        segment: n.readOrEmpty(`seniority_awards.tooltip.segment.${e}`),
                      }),
                    ],
                  },
                  e,
                ),
              ),
          ],
        }),
      }),
    });
  });
o((0, f.jsx)(g, { children: (0, f.jsx)(s, { children: (0, f.jsx)(F, {}) }) }));
