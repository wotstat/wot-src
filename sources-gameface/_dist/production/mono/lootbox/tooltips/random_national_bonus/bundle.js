import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  Ft as e,
  H as a,
  M as t,
  Qt as r,
  R as i,
  pt as o,
  s as d,
  u as l,
  z as n,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { t as c } from "../../chunks/getRewardImage.js";
var [p, m] = a()(({ observableModel: s }) => ({ root: s.object() }), e),
  h = "App_fed01ed5",
  g = "App_icon_370a809b",
  x = "App_title_b26a330b",
  j = "App_highlighted_ec09ce71",
  b = "App_description_ef18359b",
  u = s(o(), 1),
  _ = i(function () {
    const { model: s } = m(),
      e = s.root.get(),
      a = r.resolve("strings");
    return (0, u.jsxs)("div", {
      className: h,
      children: [
        (0, u.jsx)("div", { className: g, style: { backgroundImage: `url(${c(e, t.S600x450)})` } }),
        (0, u.jsx)("div", {
          className: x,
          children: a.readOrEmpty(`tooltips.awardItem.${e.name}.header`),
        }),
        (0, u.jsx)(l, {
          classMix: b,
          text: a.readOrEmpty(`tooltips.awardItem.${e.name}.body`),
          binding: {
            highlighted: (0, u.jsx)(l, {
              classMix: j,
              text: a.readOrEmpty("tooltips.awardItem.highlighted"),
              binding: { xp: e.value },
            }),
          },
        }),
      ],
    });
  });
n(
  (0, u.jsx)(p, {
    children: (0, u.jsx)(d, { children: (0, u.jsx)(d.Decorator, { children: (0, u.jsx)(_, {}) }) }),
  }),
);
