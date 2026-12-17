import { r as a } from "./rolldown-runtime.js";
import { F as s, Kt as o, pt as e, zt as t } from "./lib.js";
o();
var l = a(s()),
  i = "LoupeButton_1d80b6b5",
  r = "LoupeButton_icon_38bae2ae",
  c = a(e()),
  n = ({ onClick: a, icon: s, className: o = "" }) =>
    (0, c.jsx)("div", {
      className: (0, l.default)(i, o),
      onMouseEnter: () => {
        t.highlight();
      },
      onClick: () => {
        (t.click(), a());
      },
      children: (0, c.jsx)("div", {
        className: (0, l.default)(r, s.className),
        style: { backgroundImage: `url(${s.img})` },
      }),
    });
export { n as t };
