import {
  B as s,
  Q as e,
  Vt as o,
  cn as i,
  kt as t,
  o as l,
  q as a,
  qt as n,
  xt as c,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { a as r } from "../../chunks/vendor.js";
import { t as m } from "../../chunks/gradient_decorator.js";
var [d, _] = e()(
    ({ observableModel: s }) => ({
      ...s.primitives(["totalMissionsAmount", "completedMissionsAmount"]),
      vehicles: s.arrayClone("vehicles"),
    }),
    n,
  ),
  p = "VehicleItem_586f927b",
  h = "VehicleItem_vehicleIcon_be065974",
  j = "VehicleItem_base__completed_e538d77c",
  x = "VehicleItem_label_d360b547",
  v = "VehicleItem_line_45efcf11",
  g = "VehicleItem_line__vertical_b60df039",
  b = c(),
  u = ({ vehicleName: e, completed: o, last: t }) =>
    (0, b.jsxs)("div", {
      className: i(p, o && j),
      children: [
        (0, b.jsx)("div", { className: h }),
        (0, b.jsx)("div", {
          className: x,
          children:
            e ||
            (0, b.jsx)(s, { path: "personal_missions_30.tooltip.missionProgress.unknownVehicle" }),
        }),
        (0, b.jsx)("div", { className: i(v, g) }),
        !t && (0, b.jsx)("div", { className: v }),
      ],
    }),
  N = "InnerBlock_a92b837",
  f = "InnerBlock_title_8cfb58b5",
  M = "InnerBlock_total_6e746610",
  I = "InnerBlock_vehicles_16d11ceb",
  P = r(function () {
    const { model: e } = _(),
      i = e.completedMissionsAmount.get(),
      l = e.totalMissionsAmount.get();
    return (0, b.jsxs)("div", {
      className: N,
      children: [
        (0, b.jsx)(s, {
          path: "personal_missions_30.tooltip.missionProgress.completed",
          params: { completed: i, total: l, totalClass: M },
          className: f,
        }),
        (0, b.jsx)("div", {
          className: I,
          children: t(l, (s) =>
            (0, b.jsx)(
              u,
              { vehicleName: o(e.vehicles.get(), s), completed: s + 1 <= i, last: s + 1 === l },
              s,
            ),
          ),
        }),
      ],
    });
  }),
  k = "MissionProgressTooltip_a2ab3368",
  V = "MissionProgressTooltip_title_34d67d31",
  A = "MissionProgressTooltip_description_56cc6402",
  T = "MissionProgressTooltip_content_6844579",
  B = "MissionProgressTooltip_footer_f9c0540d",
  q = r(function () {
    const { model: e } = _(),
      o = e.completedMissionsAmount.get(),
      i = e.totalMissionsAmount.get();
    return (0, b.jsx)(l, {
      "data-name": "MissionProgressTooltip",
      children: (0, b.jsx)(l.Decorator, {
        children: (0, b.jsxs)("div", {
          className: k,
          children: [
            (0, b.jsx)(s, {
              path: "personal_missions_30.tooltip.missionProgress.title",
              className: V,
            }),
            (0, b.jsx)(s, {
              path: "personal_missions_30.tooltip.missionProgress.description",
              className: A,
            }),
            o < i &&
              (0, b.jsxs)(b.Fragment, {
                children: [
                  (0, b.jsx)(m, { className: T, children: (0, b.jsx)(P, {}) }),
                  (0, b.jsx)(s, {
                    path: "personal_missions_30.tooltip.missionProgress.footer",
                    className: B,
                  }),
                ],
              }),
          ],
        }),
      }),
    });
  });
a((0, b.jsx)(d, { children: (0, b.jsx)(q, {}) }));
