import { r } from "./rolldown-runtime.js";
import { ao as a, ar as s, hi as e, ro as n } from "./lib.js";
var i = r(a(), 1),
  t = "Divider_9939af4b",
  o = r(e(), 1);
function l(r) {
  return (0, o.jsx)(s, { path: "ui.noise", className: n(t, r.className), fit: "cover" });
}
function m({ children: r, className: a }) {
  const s = i.Children.toArray(r);
  return s.length <= 1
    ? r
    : (0, o.jsx)(o.Fragment, {
        children: s
          .filter((r) => r)
          .map((r, s) =>
            (0, o.jsxs)(i.Fragment, { children: [s > 0 && (0, o.jsx)(l, { className: a }), r] }, s),
          ),
      });
}
export { m as n, l as t };
