import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $ as s,
  Ct as a,
  Dn as n,
  H as t,
  Jt as r,
  On as o,
  Pn as i,
  Rt as l,
  Sn as c,
  V as d,
  W as m,
  at as _,
  bt as p,
  nt as u,
  rt as f,
  st as h,
  tt as x,
  vn as b,
  vt as j,
  yt as I,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
var v = e(o(), 1),
  g = {
    base: "InfoItem_a5beac91",
    base__reversed: "InfoItem_base__reversed_36b9aa51",
    textBlock: "InfoItem_textBlock_aaa46241",
    base__additional: "InfoItem_base__additional_2d64e841",
    title: "InfoItem_title_10b9bb3b",
    description: "InfoItem_description_c2dea9a8",
    iconWrapper: "InfoItem_iconWrapper_7115ec4b",
    icon: "InfoItem_icon_9f7d5e9f",
  },
  P = e(r(), 1),
  N = (e, s) => (s > 0 ? (e > 0 ? "hrs_mins" : "mins") : "hrs"),
  $ = v.memo(function ({
    titlePath: e,
    descriptionPath: s,
    iconPath: a,
    type: t,
    reversed: r,
    rerollInterval: o = 0,
  }) {
    const [i, l] = b(c(o), ["h", "m"]);
    return (0, P.jsxs)("div", {
      className: n(g.base, g[`base__${t}`], r && g.base__reversed),
      children: [
        (0, P.jsxs)("div", {
          className: g.textBlock,
          children: [
            (0, P.jsx)(_, { path: e, className: g.title }),
            (0, P.jsx)(_, {
              path: s,
              split: !0,
              params: {
                time: (0, P.jsx)(_, {
                  path: `user_missions.common.duration.${N(Number(i), Number(l))}`,
                  params: { hours: i, minutes: l },
                }),
              },
              className: g.description,
            }),
          ],
        }),
        (0, P.jsx)("div", {
          className: g.iconWrapper,
          children: (0, P.jsx)(f, { path: a, className: g.icon }),
        }),
      ],
    });
  }),
  k = "standard",
  y = "weekly",
  w = "main",
  B = "additional",
  W = [k, "premium", y],
  C = ["conditions", "bonus", "reward", "reroll"];
function M({ src: e }) {
  const s = u(e);
  if ("failure" === s.status || "loading" === s.status) return null;
  const a = s.result.component;
  return x(a)
    ? (0, P.jsx)(a, {})
    : (console.error(`Plugin result is not a React component. Source: ${e}`), null);
}
var [S, A] = a()(
    ({ observableModel: e }) => e.object(),
    ({ externalModel: e }) => ({ close: e.createCallbackNoArgs("onClose") }),
  ),
  O = "InfoPage_48433e5a",
  R = "InfoPage_closeButton_23a55aae",
  D = "InfoPage_wrapper_f38244dc",
  E = "InfoPage_content_4cbf7ee4",
  F = "InfoPage_verticalBar_a70fa964",
  H = "InfoPage_header_47fea8de",
  J = "InfoPage_separator_86a318ea",
  V = i.resolve("strings"),
  q = (e, s) => `user_missions.info_page.${e}.${s}.title`,
  z = (e, s) => `user_missions.info_page.${e}.${s}.description`,
  G = (e) => `userMissions.info_page.${e}`,
  K = j(function () {
    const { model: e, controls: a } = A(),
      { isWeeklySectionAvailable: n, rerollInterval: r, standardBlockPlugin: o } = e.get();
    return (
      l(a.close),
      (0, P.jsxs)("div", {
        className: O,
        children: [
          (0, P.jsx)(s, { className: R, onClose: a.close }),
          (0, P.jsxs)(d, {
            children: [
              (0, P.jsxs)(t, {
                classNames: { wrapper: D, content: E },
                children: [
                  (0, P.jsx)("div", {
                    className: H,
                    children: V.readOrEmpty("user_missions.info_page.header"),
                  }),
                  W.map((e, s) =>
                    n || e !== y
                      ? o && e === k
                        ? (0, P.jsx)(
                            v.Fragment,
                            { children: (0, P.jsx)(M, { src: o }) },
                            `index_${s}`,
                          )
                        : (0, P.jsx)(
                            $,
                            {
                              type: w,
                              reversed: s % 2 != 0,
                              titlePath: q(w, e),
                              descriptionPath: z(w, e),
                              iconPath: G(e),
                            },
                            `index_${s}`,
                          )
                      : null,
                  ),
                  (0, P.jsx)("div", { className: J }),
                  C.map((e, s) =>
                    (0, P.jsx)(
                      $,
                      {
                        type: B,
                        reversed: !0,
                        titlePath: q(B, e),
                        descriptionPath: z(B, e),
                        iconPath: G(e),
                        rerollInterval: r,
                      },
                      `index_${s}`,
                    ),
                  ),
                ],
              }),
              (0, P.jsx)(m, { classNames: { base: F } }),
            ],
          }),
        ],
      })
    );
  });
(h(), p((0, P.jsx)(I, { children: (0, P.jsx)(S, { children: (0, P.jsx)(K, {}) }) })));
