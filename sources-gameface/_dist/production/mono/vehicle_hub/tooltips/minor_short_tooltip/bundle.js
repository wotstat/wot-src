import { r as o } from "../../chunks/rolldown-runtime.js";
import {
  Bn as e,
  Lt as s,
  Nt as t,
  Pt as r,
  fn as i,
  h as n,
  l as a,
  lt as l,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
var c = o(n(), 1),
  [d, p] = s()(({ observableModel: o }) => o.primitives(["icon", "header", "description"]), e),
  h = "MinorShortTooltipApp_c7f66d5d",
  _ = "MinorShortTooltipApp_icon_e512c4",
  m = "MinorShortTooltipApp_content_c501827f",
  j = "MinorShortTooltipApp_content__no_icon_8690907",
  x = "MinorShortTooltipApp_heading_c593ae55",
  u = "MinorShortTooltipApp_text_ae905ebb",
  g = o(i(), 1);
function b() {
  const { model: o } = p(),
    e = o.icon.get();
  return (0, g.jsx)(a, {
    children: (0, g.jsx)(a.Decorator, {
      children: (0, g.jsxs)("div", {
        className: h,
        children: [
          e && (0, g.jsx)("div", { className: _, style: { backgroundImage: `url(${e})` } }),
          (0, g.jsxs)("div", {
            className: (0, c.default)(m, !e && j),
            children: [
              (0, g.jsx)("div", { className: x, children: o.header.get() }),
              (0, g.jsx)(l, { className: u, text: o.description.get() }),
            ],
          }),
        ],
      }),
    }),
  });
}
t(new r().add(d).render((0, g.jsx)(b, {})));
