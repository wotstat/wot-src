import { r as s } from "./rolldown-runtime.js";
import { Gt as e, N as a, pt as r } from "./lib.js";
import { l as t, o as i } from "./resources.js";
var n = "Title_653f3fec",
  o = s(r());
function c({ text: s, className: a = "" }) {
  return (0, o.jsx)("div", { className: e(n, a), children: s });
}
var l = (s) => s.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "&nbsp;"),
  m = (s) => s.name === a.Vehicles,
  u = ["style", "style_3d"],
  d = (s) => {
    const { name: e, icon: r } = s;
    switch (e) {
      case a.Vehicles:
        return !0;
      case a.Customizations:
        return u.includes(r);
      default:
        return !1;
    }
  },
  p = (s) => i.includes(s),
  f = (s) => p(s.rarity) && !s.isCompensation,
  h = (s) => s === t.Common;
export { d as a, f as i, h as n, m as o, p as r, c as s, l as t };
