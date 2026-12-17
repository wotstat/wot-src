import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  $n as a,
  At as l,
  Gn as s,
  Lt as i,
  Mn as t,
  Nn as r,
  Nt as n,
  On as o,
  Q as c,
  Tn as m,
  Un as d,
  Y as h,
  a as p,
  at as u,
  c as g,
  ct as v,
  er as _,
  fn as x,
  ht as S,
  i as y,
  l as b,
  lt as f,
  n as T,
  o as j,
  r as N,
  rr as k,
  s as V,
  t as w,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { n as P, t as D } from "../../chunks/node_model.js";
var R = {
    requirements: "Final_requirements_7cc8f421",
    requirementsText: "Final_requirementsText_7e524e05",
    elite: "Final_elite_dbf2a98f",
    eliteBg: "Final_eliteBg_a4cca278",
    eliteGlow: "Final_eliteGlow_cda9be7",
    eliteIcon: "Final_eliteIcon_73988c9e",
    eliteText: "Final_eliteText_98557917",
  },
  E = e(x());
function F({ vehicleType: e, researched: a }) {
  const s = k.resolve("strings");
  return (0, E.jsxs)(E.Fragment, {
    children: [
      !a &&
        (0, E.jsxs)("div", {
          className: R.requirements,
          children: [
            (0, E.jsx)(u, {
              path: "skillTree.tree.counter",
              width: 24,
              height: 24,
              className: R.requirementsIcon,
            }),
            (0, E.jsx)("div", {
              className: R.requirementsText,
              children: (0, E.jsx)(g, {
                text: s.readOrEmpty("veh_skill_tree.tooltips.large.perksResearchRequired"),
              }),
            }),
          ],
        }),
      (0, E.jsxs)("div", {
        className: R.elite,
        children: [
          (0, E.jsx)("div", { className: R.eliteGlow }),
          (0, E.jsx)("div", { className: R.eliteBg }),
          (0, E.jsx)(u, {
            path: `vehicleTypes.large.${l(e)}_elite`,
            width: "100%",
            height: 74,
            className: R.eliteIcon,
          }),
          (0, E.jsx)("div", {
            className: R.eliteText,
            children: s.readOrEmpty("veh_skill_tree.tooltips.large.eliteStatus"),
          }),
        ],
      }),
    ],
  });
}
var $ = "Params_table_5f20ee37",
  A = "Params_row_2c6a19ba",
  C = "Params_cell_f036daa0",
  G = "Params_cell__baseValue_7dda4017",
  I = "Params_cell__deltaValue_7dda4017",
  O = "Params_cell__icon_c5591684",
  M = "Params_cell__name_296ad44d",
  z = "Params_cellBaseValue_bef0df54",
  q = "Params_delta_51013ac9",
  H = k.resolve("intl"),
  L = p(),
  B = "baseValue",
  Z = "delta",
  Y = "icon",
  K = "name",
  W = [
    L.accessor(B, {
      cell: (e) => {
        const a = e.getValue() > 0;
        return (0, E.jsx)("div", {
          className: a ? z : "",
          children: a ? H.formatReal("woZeroDigits", e.getValue()) : "",
        });
      },
      meta: {
        column: { behaviour: j.contentResponsive, minSize: "0rem", maxSize: "500rem" },
        className: G,
      },
    }),
    L.accessor(Z, {
      cell: (e) => (0, E.jsx)("div", { className: q, children: e.getValue() }),
      meta: {
        column: { behaviour: j.contentResponsive, minSize: "0rem", maxSize: "500rem" },
        className: I,
      },
    }),
    L.accessor(Y, {
      cell: (e) => (0, E.jsx)(u, { width: 24, height: 24, path: e.getValue() }),
      meta: { column: { behaviour: j.static, size: "38rem" }, className: O },
    }),
    L.accessor(K, {
      cell: (e) => (0, E.jsx)(g, { text: e.getValue() }),
      meta: {
        column: { behaviour: j.screenResponsive, size: "100%", minSize: "0rem", maxSize: "500rem" },
        className: M,
      },
    }),
  ],
  Q = {
    vehicleEnginePower: "enginePower",
    vehicleStrength: "maxHealth",
    vehicleAllGroundRotationSpeed: "chassisRotationSpeed",
    vehicleGunReloadTime: "reloadTimeSecs",
    reloadTimeSalvo: "reloadTimeSecs",
    reloadTimeSingle: "reloadTimeSecs",
    vehicleGunAimSpeed: "aimingTime",
    vehicleTurretOrCuttingRotationSpeed: "turretRotationSpeed",
    specialShellPenetration: "avgPiercingPower",
    standardShellPenetration: "avgPiercingPower",
    allShellsPenetration: "avgPiercingPower",
    HEShellPenetration: "avgPiercingPower",
    nonHEShellDamage: "avgDamage",
    gunDepression: "pitchLimits",
    vehPenaltyForDamagedAmmorack: "vehPenaltyForDamagedAmmorack",
    vehicleGunShotFullDispersion: "shotDispersionAngle",
    standardShellVelocity: "shellVelocity",
    specialShellVelocity: "shellVelocity",
    shellVelocity: "shellVelocity",
    allShellsVelocity: "shellVelocity",
    vehicleForwardMaxSpeed: "speedLimits",
    vehicleBackwardMaxSpeed: "speedLimits",
    gunTraverse: "gunYawLimits",
    turretTraverse: "turretYawLimits",
    standardShellDamage: "avgDamage",
    specialShellDamage: "avgDamage",
    allShellDamage: "avgDamage",
    basicShellDamage: "avgDamage",
    gunElevation: "pitchLimits",
    vehicleCircularVisionRadius: "circularVisionRadius",
    gunStabilization: "shotDispersionAngle",
    hullElevationSpeed: "hullElevationSpeed",
    reloadTimeInClip: "clipFireRate",
    HEshellVelocity: "shellVelocity",
  },
  U = {
    vehicleStrength: "val",
    turretTraverse: "grads",
    gunTraverse: "grads",
    vehicleAllGroundRotationSpeed: "gps",
    vehicleTurretOrCuttingRotationSpeed: "gps",
    vehicleEnginePower: "p",
    vehicleCircularVisionRadius: "m",
    shellVelocity: "mps",
    standardShellVelocity: "mps",
    specialShellVelocity: "mps",
    allShellsVelocity: "mps",
    vehicleGunAimSpeed: "s",
    gunDepression: "grads",
    gunElevation: "grads",
    standardShellPenetration: "mm",
    specialShellPenetration: "mm",
    allShellsPenetration: "mm",
    HEShellPenetration: "mm",
    vehicleGunReloadTime: "s",
    reloadTimeSalvo: "s",
    reloadTimeSingle: "s",
    HEShellDamage: "val",
    nonHEShellDamage: "val",
    standardShellDamage: "val",
    specialShellDamage: "val",
    allShellDamage: "val",
    basicShellDamage: "val",
    vehicleGunShotDispersionWhileGunDamaged: "m",
    vehicleGunShotFullDispersion: "m",
    vehicleForwardMaxSpeed: "mph",
    vehicleBackwardMaxSpeed: "mph",
    vehicleSpeed: "mph",
    additionalShellAmmoCapacity: "cnt",
    vehicleReloadTimeAfterShellChange: "s",
    reloadTimeInClip: "s",
    HEshellVelocity: "mps",
  };
var X = k.resolve("strings"),
  J = k.resolve("intl"),
  ee = ({ valueType: e, value: a, valueKey: l }) => {
    const s = "mul" === e ? 100 * (a - 1) : a,
      i = s > 0 ? "+" : "",
      t = J.formatReal("woZeroDigits", s);
    let r = "";
    var n;
    return (
      (r =
        "mul" === e
          ? X.readOrEmpty("veh_skill_tree.kpi.bonus.valueTypes.default")
          : X.readOr(
              `veh_skill_tree.kpi.bonus.valueTypes.${((n = l), n in U ? U[n] : "default")}`,
              () => X.readOrEmpty("veh_skill_tree.kpi.bonus.valueTypes.default"),
            )),
      `${i}${t}${r}`
    );
  };
function ae({ baseValue: e, name: a, hasManyParameters: l, index: s }) {
  return e > 0
    ? l
      ? X.readOrEmpty(`menu.vehicleInfo.params.${a}_${s}`)
      : X.readOrEmpty(`menu.vehicleInfo.params.${a}`)
    : X.readOrEmpty(`tank_setup.kpi.bonus.positive.${a}`);
}
function le(e) {
  const a = new Array();
  return (
    e.forEach((e) => {
      var l;
      0 !== e.value &&
        a.push({
          baseValue: e.baseValue,
          delta: ee(e),
          icon: `vehParams.small.${((l = e.name), l in Q ? Q[l] : l)}`,
          name: ae(e),
        });
    }),
    a
  );
}
function se() {
  const { table: e } = N();
  return (0, E.jsx)(w, {
    className: $,
    children: (0, E.jsx)(w.Body, {
      children: t(e.getRowModel().rows, (e, a) =>
        (0, E.jsx)(
          w.Row,
          {
            className: A,
            children: t(e.getVisibleCells(), (e, l) =>
              (0, E.jsx)(
                w.Cell,
                {
                  className: C,
                  cell: { ...e, rowIndex: a, index: l, tablePart: V.body },
                  children: y(e.column.columnDef.cell, e.getContext()),
                },
                l,
              ),
            ),
          },
          a,
        ),
      ),
    }),
  });
}
function ie({ parameters: e }) {
  return (0, E.jsx)("div", {
    children: (0, E.jsx)(T, {
      columns: W,
      data: le(e),
      getRowId: (e) => e.name,
      children: (0, E.jsx)(se, {}),
    }),
  });
}
var te = "Special_13e47e4a",
  re = "Special_gear_22cb6518",
  ne = "Special_info_7622feac",
  oe = "Special_separator_2023f7f7";
function ce() {
  const e = k.resolve("strings");
  return (0, E.jsxs)(E.Fragment, {
    children: [
      (0, E.jsx)("div", { className: oe }),
      (0, E.jsxs)("div", {
        className: te,
        children: [
          (0, E.jsx)("div", { className: re }),
          (0, E.jsx)("div", {
            className: ne,
            children: e.readOrEmpty("veh_skill_tree.tooltips.special.tapToModify"),
          }),
        ],
      }),
    ],
  });
}
var me = e(_()),
  de = {
    tooltip: "Tooltip_6d997cee",
    base: "Tooltip_f5cde08",
    bg: "Tooltip_bg_9f3381c5",
    headerContainer: "Tooltip_headerContainer_60cbbb11",
    icon: "Tooltip_icon_f56edab0",
    header: "Tooltip_header_77ccfa83",
    title: "Tooltip_title_d2238aca",
    base__common: "Tooltip_base__common_648bdb8d",
    subtitle: "Tooltip_subtitle_a2e6d0e3",
    visual: "Tooltip_visual_1b96ea2a",
    cost: "Tooltip_cost_1f829f3b",
    currency: "Tooltip_currency_45bad9e6",
    value: "Tooltip_value_579803eb",
  },
  he = k.resolve("strings"),
  pe = (e) => he.readOr(`veh_skill_tree.tooltips.title.${e}`, () => e),
  ue = (0, me.forwardRef)(function (
    {
      children: e,
      localizationName: l,
      iconName: s,
      price: i,
      nodeType: t,
      category: r,
      imagePath: n,
      researched: o,
      style: m,
    },
    d,
  ) {
    const p = k.resolve("intl"),
      g = k.resolve("strings"),
      _ = t === P.Final || t === P.Major,
      x = t === P.Common;
    return (0, E.jsx)("div", {
      className: de.tooltip,
      ref: d,
      children: (0, E.jsx)(b.Decorator, {
        children: (0, E.jsxs)("div", {
          className: a(de.base, de[`base__${t}`]),
          children: [
            _ &&
              (0, E.jsx)(u, {
                path: "skillTree.tree.tooltips.tooltipBG",
                width: 320,
                height: 200,
                className: de.bg,
              }),
            (0, E.jsxs)("div", {
              className: de.headerContainer,
              children: [
                x &&
                  (0, E.jsx)(u, {
                    path: `skillTree.tree.perks.${t}.skills.large.${s}`,
                    width: 40,
                    height: 40,
                    className: de.icon,
                  }),
                (0, E.jsxs)("div", {
                  className: de.header,
                  children: [
                    (0, E.jsx)("div", { className: de.title, children: pe(l) }),
                    (0, E.jsx)("div", {
                      className: de.subtitle,
                      children: g.readOrEmpty(`veh_skill_tree.tooltips.perk.category.${r}`),
                    }),
                  ],
                }),
              ],
            }),
            n && (0, E.jsx)(u, { path: n, width: 280, height: 160, className: de.visual }),
            e,
            !o &&
              (0, E.jsx)(E.Fragment, {
                children: (0, E.jsx)(v, {
                  className: de.cost,
                  path: "veh_skill_tree.tooltips.common.cost",
                  params: {
                    amount: (0, E.jsx)(h, {
                      className: de.currency,
                      type: c.tankXP,
                      reverse: !0,
                      children: (0, E.jsx)("div", {
                        className: de.value,
                        children: p.formatNumber("gold", i),
                      }),
                    }),
                  },
                }),
              }),
          ],
        }),
      }),
    });
  });
function ge({ text: e, tagColors: a, binding: l, className: s }) {
  const [i, t] = (function (e, a, l) {
    const s =
      /(?:%\(|{)(\w*?)(?:_?[Oo]pen|_?Start)(?:\)s|})([\s\S]*?)(?:%\(|{)\w*?(?:_?[Cc]lose|_?End)(?:\)s|})/g;
    let i = s.exec(e),
      t = e,
      r = 0;
    const n = {};
    for (; i;) {
      const o = i[0],
        c = i[1] ?? "",
        m = i[2] ?? "",
        d = "binding" + r++,
        h = (0, E.jsx)(f, {
          style: { color: a[c], alignItems: "flex-start" },
          upgradeLegacy: !0,
          text: m,
          params: l,
        }),
        p = /^([^\sA-Za-z0-9]*) /.exec(t.slice(t.indexOf(o) + o.length)),
        u = p?.[0],
        g = p?.[1] ?? "";
      (u
        ? ((n[d] = (0, E.jsxs)("span", {
            style: { whiteSpace: "nowrap" },
            children: [h, `${g} `],
          })),
          (t = t.replace(`${o}${u}`, `{${d}}`)))
        : ((n[d] = h), (t = t.replace(o, `{${d}}`))),
        (i = s.exec(e)));
    }
    return [t, n];
  })(e, a, l);
  return (0, E.jsx)(g, { classMix: s, text: i, binding: t, isTruncationAvailable: !0 });
}
var ve = (e, a, l, s) =>
    e === P.Special
      ? "roleSlot" === a
        ? "skillTree.tree.tooltips.specificAbility"
        : "skillTree.tree.tooltips.alternateLoadout"
      : "mechanics" === l
        ? `skillTree.tree.tooltips.tankImage.${s}`
        : void 0,
  _e = k.resolve("intl"),
  [xe, Se] = i()(
    ({ observableModel: e }) => ({
      ...e.primitives(["vehicleType", "lockedVehicle"]),
      node: e.object("node"),
      category: e.transform((e) => o(e, 0) || "", "node.categories"),
      kpi: e.transform((e) => {
        const a = t(e, ({ kpiName: e, kpiValues: a }) =>
          t(a, (l, s) => ({ ...l, name: e, index: s, hasManyParameters: a.length > 1 })),
        ).flat();
        return m(a, (e) => e.baseValue > 0).concat(m(a, (e) => 0 === e.baseValue));
      }, "kpis"),
      descriptionValues: e.transform(
        (e) =>
          r(
            e,
            (a, l, s) => {
              if (l) {
                const { value: i, valueType: t, valueKey: r } = o(l.kpiValues, 0),
                  n = e.length > 1 ? `${r}${s}` : r,
                  c = Math.abs("mul" === t ? 100 * (i - 1) : i);
                a[n] = _e.formatReal("woZeroDigits", c);
              }
              return a;
            },
            {},
          ),
        "kpis",
      ),
    }),
    () => ({}),
  ),
  ye = "App_separator_5196a6d1",
  be = "App_description_b444b29b",
  fe = [P.Common, P.Major, P.Final],
  Te = k.resolve("strings"),
  je = { colorTag: "#ede6d9" },
  Ne = S(function () {
    const { model: e } = Se(),
      { localizationName: a, status: l, price: i, type: t, vehicleName: r } = e.node.get(),
      n = e.vehicleType.get(),
      o = e.category.get(),
      { iconName: c } = e.node.get(),
      m = e.kpi.get(),
      h = e.descriptionValues.get(),
      p = (0, me.useRef)(null),
      u = l === D.Researched,
      g = !(t !== P.Special || (u && e.lockedVehicle.get())),
      v = fe.includes(t) && "mechanics" !== o,
      _ = Te.read(`veh_skill_tree.tooltips.description.${a}`);
    var x, S;
    if (
      ((x = (0, me.useCallback)(() => {
        const e = p.current;
        if (!e) return;
        const a = e.scrollWidth,
          l = e.scrollHeight;
        a > 0 && l > 0 && d(a, l);
        const i = window.getComputedStyle(e);
        s({
          top: parseInt(i.getPropertyValue("padding-top"), 10),
          left: parseInt(i.getPropertyValue("padding-left"), 10),
          right: parseInt(i.getPropertyValue("padding-right"), 10),
          bottom: parseInt(i.getPropertyValue("padding-bottom"), 10),
        });
      }, [p])),
      (S = []),
      (0, me.useEffect)(() => {
        let e,
          a = null;
        return (
          (a = requestAnimationFrame(() => {
            a = requestAnimationFrame(() => {
              a = requestAnimationFrame(() => {
                a = requestAnimationFrame(() => {
                  ((a = null), (e = x()));
                });
              });
            });
          })),
          () => {
            ("function" == typeof e && e(), null !== a && cancelAnimationFrame(a));
          }
        );
      }, [x, ...S]),
      t !== P.Ghost)
    )
      return (0, E.jsxs)(ue, {
        localizationName: a,
        iconName: c,
        price: i,
        nodeType: t,
        category: o,
        imagePath: ve(t, a, o, r),
        researched: u,
        vehicleType: n,
        ref: p,
        children: [
          _ && (0, E.jsx)(ge, { className: be, text: _, tagColors: je, binding: h }),
          v && (0, E.jsx)(ie, { parameters: m }),
          g && (0, E.jsx)(ce, {}),
          !u && (0, E.jsx)("div", { className: ye }),
          t === P.Final && (0, E.jsx)(F, { vehicleType: n, researched: u }),
        ],
      });
  });
n((0, E.jsx)(xe, { children: (0, E.jsx)(Ne, {}) }));
