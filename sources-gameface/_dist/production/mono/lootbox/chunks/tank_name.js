import { r as e } from "./rolldown-runtime.js";
import { F as a, ft as s, mt as i, pt as t, vt as l } from "./lib.js";
var m = e(a()),
  r = "TankName_c5565248",
  n = "TankName_type_652adbed",
  d = "TankName_name_67178ba5",
  o = e(t()),
  c = (e, a, s) => ({
    backgroundImage: `url(R.images.gui.maps.icons.vehicleTypes.${s ? "c_48x48" : "c_24x24"}.${`${e.replace("-", "_")}${a ? "_elite" : ""}`})`,
  });
function v({ reward: e, style: a = { nameHeight: "18rem" }, className: t = "", hasShortName: v }) {
  const { breakpoint: h } = s(),
    { label: p, level: N, type: _, isElite: u, vehicleShortName: x } = e,
    b = v ? x : p;
  return (0, o.jsxs)("div", {
    className: (0, m.default)(r, t),
    style: { fontSize: a.nameHeight },
    children: [
      void 0 !== N && (0, o.jsx)("div", { children: l(N) }),
      void 0 !== _ &&
        void 0 !== u &&
        (0, o.jsx)("div", { className: n, style: c(_, u, h.width >= i.Medium) }),
      (0, o.jsx)("div", { className: d, children: b }),
    ],
  });
}
export { v as t };
