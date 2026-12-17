import { r as t } from "../../chunks/rolldown-runtime.js";
import {
  Ft as e,
  H as o,
  Pt as r,
  R as s,
  V as n,
  pt as i,
  s as c,
  u,
  z as a,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { r as d } from "../../chunks/resources.js";
var l = {
    texts: {
      firstCount: "guaranteed.tooltip.count.first",
      secondCount: "guaranteed.tooltip.count.second",
      thirdCount: "guaranteed.tooltip.count.third",
      otherCount: "guaranteed.tooltip.count.other",
      description0: "guaranteed.tooltip.description0",
      description1: "guaranteed.tooltip.description1",
      item: "guaranteed.tooltip.description.item",
      count: "guaranteed.tooltip.description.count",
    },
  },
  [p, h] = o()(({ observableModel: t }) => {
    const e = { root: t.object() },
      o = n(() => d(l, e.root.get().eventName), { equals: r });
    return { ...e, computes: { resources: o } };
  }, e),
  m = "App_f074c91d",
  g = "App_highlight_a9335078",
  x = "App_text_2f55a205",
  j = t(i(), 1);
var f = s(function () {
  const { model: t } = h(),
    { texts: e } = t.computes.resources(),
    o = t.root.get().guaranteedFrequency,
    r = (() => {
      if (o > 10 && o < 14) return e.otherCount;
      switch (o % 10) {
        case 1:
          return e.firstCount;
        case 2:
          return e.secondCount;
        case 3:
          return e.thirdCount;
        default:
          return e.otherCount;
      }
    })();
  return (0, j.jsxs)("div", {
    className: m,
    children: [
      (0, j.jsx)(u, {
        text: e.description0,
        binding: {
          count: (0, j.jsx)(u, {
            classMix: g,
            text: e.count,
            binding: { count: (0, j.jsx)(u, { text: r, binding: { count: o } }) },
          }),
          item: (0, j.jsx)("div", { className: g, children: e.item }),
        },
      }),
      (0, j.jsx)("div", { className: x, children: e.description1 }),
    ],
  });
});
a(
  (0, j.jsx)(p, {
    children: (0, j.jsx)(c, { children: (0, j.jsx)(c.Decorator, { children: (0, j.jsx)(f, {}) }) }),
  }),
);
