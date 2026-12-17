import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  B as a,
  E as s,
  O as l,
  S as i,
  U as r,
  V as c,
  Z as d,
  _t as n,
  ft as v,
  k as m,
  lt as p,
  tt as t,
  v as o,
  w as h,
  y as _,
  z as j,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { n as x } from "../../chunks/winback_reward_view_model.js";
var [b, w] = r("MainRewardTooltipModel")(
    ({ observableModel: e }) => ({ rewards: e.array("rewards") }),
    v,
  ),
  L = "App_d6b0e451",
  E = "App_title_7858e66b",
  u = "App_separator_5986716c",
  A = "App_description_d87084dc",
  N = "App_rewards_ff6b94c3",
  f = "App_reward_fefa0cc6",
  k = "App_label_382ed0ee",
  T = "App_vehicle_4ade442a",
  S = "App_vehicleLevel_1a558fca",
  y = "App_discount_8b0e8a4b",
  C = e(d(), 1),
  g = n.resolve("strings"),
  O = j(function () {
    const { model: e } = w(),
      a =
        ((r = e.rewards.get()),
        p(r, (e) => ({
          name: e.name,
          image: i(e, s.Small),
          value: e.value,
          valueType: h(e.name),
          vehicleLvl: "vehicleLvl" in e ? e.vehicleLvl : void 0,
          label: e.label,
        })));
    var r;
    return (0, C.jsx)(o, {
      children: (0, C.jsxs)("div", {
        className: L,
        children: [
          (0, C.jsx)("div", {
            className: E,
            children: g.readOrEmpty("winback.mainRewardTooltip.title"),
          }),
          (0, C.jsx)("div", {
            className: A,
            children: g.readOrEmpty("winback.mainRewardTooltip.description"),
          }),
          (0, C.jsxs)("div", {
            className: N,
            children: [
              (0, C.jsx)("div", { className: u }),
              p(a, (e, a) =>
                (0, C.jsxs)(
                  "div",
                  {
                    className: f,
                    children: [
                      e.name === x.SELECTABLE_VEHICLE_DISCOUNT && e.vehicleLvl
                        ? (0, C.jsxs)("div", {
                            className: T,
                            children: [
                              (0, C.jsx)("div", { className: S, children: t(e.vehicleLvl) }),
                              (0, C.jsx)("div", { className: y }),
                            ],
                          })
                        : (0, C.jsx)(_, { ...e, size: s.S48x48 }),
                      (0, C.jsx)("div", {
                        className: k,
                        children:
                          e.name === x.SELECTABLE_VEHICLE_DISCOUNT && e.vehicleLvl
                            ? (0, C.jsx)(l, {
                                path: "winback.mainRewardTooltip.vehicleRewardLabel",
                                params: { level: t(e.vehicleLvl) },
                              })
                            : (0, C.jsx)(C.Fragment, {
                                children: (0, C.jsx)(m, { text: e.label }),
                              }),
                      }),
                    ],
                  },
                  a,
                ),
              ),
            ],
          }),
        ],
      }),
    });
  });
c((0, C.jsx)(b, { children: (0, C.jsx)(a, { children: (0, C.jsx)(O, {}) }) }), {
  immediateLayout: !1,
});
