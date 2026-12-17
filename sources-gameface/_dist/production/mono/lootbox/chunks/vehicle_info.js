import { r as e } from "./rolldown-runtime.js";
import { Gt as s, Ut as a, pt as i, vt as l } from "./lib.js";
var t = "VehicleInfo_7e31903c",
  c = "VehicleInfo_type_9875a6cb",
  r = e(i());
function m({ vehicleLvl: e, vehicleName: i, vehicleType: m, isElite: o, classNames: n }) {
  return (0, r.jsxs)("div", {
    className: s(t, n?.base),
    children: [
      l(e),
      (0, r.jsx)("div", {
        className: s(c, n?.type),
        style: {
          backgroundImage: `url(${R.images.gui.maps.icons.vehicleTypes.large.$dyn(`${a(m)}${o ? "_elite" : ""}`)})`,
        },
      }),
      i,
    ],
  });
}
export { m as t };
