import { r as a } from "./rolldown-runtime.js";
import { Gt as s, Qt as e, _t as r, gt as t, pt as l, w as o } from "./lib.js";
var n = "RewardLabelText_33c91265",
  c = "RewardLabelText_word_12084aa6",
  d = a(l());
function i(a, s, e) {
  return (e ? o(a) : a).replace(/\{\{\s*([^{}\s]+)\s*\}\}/g, (a, e) => s[e] ?? a);
}
function m({ text: a, params: l = {}, upgradeLegacy: o = !1, className: m }) {
  const p = e.resolve("langCode");
  return (0, d.jsx)("div", {
    className: s(n, m),
    children: t(r(i(a, l, o), p), p, (a, s) =>
      (0, d.jsx)("div", { className: c, children: a }, `${a}${s}`),
    ),
  });
}
export { m as t };
