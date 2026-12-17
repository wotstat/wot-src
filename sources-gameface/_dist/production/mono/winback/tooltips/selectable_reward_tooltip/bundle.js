import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  B as a,
  O as e,
  R as c,
  U as l,
  V as t,
  Z as i,
  ft as o,
  tt as p,
  v as r,
  z as d,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
var n = s(c(), 1),
  [b, _] = l("SelectableRewardTooltipModel")(({ observableModel: s }) => ({ root: s.object() }), o),
  m = "App_323a0b0b",
  u = "App_base__discount_5750b50d",
  h = "App_body_4a4743fb",
  j = "App_title_5d44568b",
  x = "App_description_975d9f61",
  v = "App_discountIcon_180704a0",
  f = "App_discount_51bba6d4",
  N = "App_discount__research_4b7bf818",
  A = "App_discount__purchase_64abd7b3",
  w = "App_footer_d38d1ca8",
  k = "App_separator_57ec182b",
  R = "App_footerMask_12274a58",
  T = "App_infoIcon_4c97c465",
  D = s(i(), 1),
  g = d(function () {
    const { model: s } = _(),
      { level: a, researchDiscount: c, purchaseDiscount: l, isDiscount: t } = s.root.get(),
      i = p(a);
    return (0, D.jsxs)("div", {
      className: (0, n.default)(m, t && u),
      children: [
        (0, D.jsx)("div", {
          className: h,
          children: t
            ? (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)("div", { className: v }),
                  (0, D.jsx)(e, {
                    path: "winback.selectableRewardTooltip.discount.title",
                    params: { level: i },
                    className: j,
                  }),
                  (0, D.jsx)(e, {
                    path: "winback.selectableRewardTooltip.discount.description",
                    params: {
                      researchDiscount: (0, D.jsxs)("span", {
                        className: (0, n.default)(f, N),
                        children: [c, "%"],
                      }),
                      purchaseDiscount: (0, D.jsxs)("span", {
                        className: (0, n.default)(f, A),
                        children: [l, "%"],
                      }),
                      level: i,
                    },
                    className: x,
                  }),
                ],
              })
            : (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(e, {
                    path: "winback.selectableRewardTooltip.basic.title",
                    params: { level: i },
                    className: j,
                  }),
                  (0, D.jsx)(e, {
                    path: "winback.selectableRewardTooltip.basic.description",
                    params: { level: i },
                    className: x,
                  }),
                ],
              }),
        }),
        t &&
          (0, D.jsxs)("div", {
            className: w,
            children: [
              (0, D.jsx)("div", { className: k }),
              (0, D.jsx)("div", { className: R }),
              (0, D.jsx)("div", { className: T }),
              (0, D.jsx)(e, {
                path: "winback.selectableRewardTooltip.discount.footer",
                params: { level: i, color: "#e9e2bf" },
                split: !0,
                className: x,
              }),
            ],
          }),
      ],
    });
  });
t(
  (0, D.jsx)(b, {
    children: (0, D.jsx)(a, { children: (0, D.jsx)(r, { children: (0, D.jsx)(g, {}) }) }),
  }),
  { immediateLayout: !1 },
);
