import { r as a } from "./rolldown-runtime.js";
import { Gt as e, Kt as i, pt as r } from "./lib.js";
i();
var s = {
    base: "Divider_45f20b1a",
    base__horizontal: "Divider_base__horizontal_80a19f4b",
    base__vertical: "Divider_base__vertical_720bee82",
    image: "Divider_image_b7276a7",
    fadeIn: "Divider_fadeIn_76b1f722",
  },
  t = a(r()),
  o = { horizontal: "horizontal", vertical: "vertical" };
function _({ src: a, orientation: i = o.horizontal, className: r }) {
  return (0, t.jsx)("div", {
    className: e(s.base, s[`base__${i}`], r),
    children: (0, t.jsx)("div", { className: s.image, style: { backgroundImage: `url(${a})` } }),
  });
}
_.orientation = o;
export { _ as t };
