import { r as e } from "./rolldown-runtime.js";
import { Bt as a, Ct as s, Ft as r, St as i, Yn as l, ci as m } from "./lib.js";
m();
var t = l(),
  n = (e) => {
    switch (e) {
      case a.heavyTank:
        return a.heavyTank;
      case a.lightTank:
        return a.lightTank;
      case a.mediumTank:
        return a.mediumTank;
      case a.SPG:
        return a.SPG;
      default:
        return a["AT-SPG"];
    }
  },
  c = ({
    vehicleName: e,
    vehicleShortName: a,
    vehicleType: l,
    vehicleLvl: m,
    isElite: c,
    classNames: h,
    vehicleTypeIconSize: u = s.x64x64,
    isShortName: o = !1,
    custom: v = !1,
  }) =>
    (0, t.jsx)("div", {
      className: h?.base,
      children: (0, t.jsxs)(i, {
        children: [
          (0, t.jsx)(i.Level, { className: h?.level, value: m, numberType: r.numberTypes.roman }),
          (0, t.jsx)(i.Type, { className: h?.typeIcon, type: n(l), premium: c, size: u }),
          (0, t.jsx)(i.Name, { className: h?.name, children: o ? a : e }),
        ],
      }),
    });
export { c as t };
