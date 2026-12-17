import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  Bn as a,
  It as r,
  Lt as s,
  Nt as t,
  Un as c,
  er as l,
  fn as o,
  h as i,
  ht as m,
  lt as d,
  rr as n,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { r as p, t as _ } from "../../chunks/armor_model.js";
import { t as u } from "../../chunks/vendor.js";
var v = e(l(), 1),
  N = e(i(), 1),
  x = "ArmorLayer_94179689",
  j = "ArmorLayer_layer_5ad9db4",
  A = "ArmorLayer_armor_9a7e5b0",
  f = e(o(), 1),
  h = n.resolve("strings"),
  y = (0, v.memo)(function ({
    layerName: e,
    nominalArmor: a,
    color: r,
    count: s,
    reductionFactor: t,
    selectedMode: c,
    classNames: l,
  }) {
    const o = h.readOrEmpty(`armor_inspector.tooltip.armor.part.${e}`),
      i =
        t > 1
          ? (0, f.jsx)(d, {
              text: h.readOrEmpty("armor_inspector.tooltip.armor.reduction"),
              params: { value: t },
            })
          : "",
      m =
        s > 1
          ? h.readOrEmpty("armor_inspector.tooltip.armor.layer.multiple")
          : h.readOrEmpty("armor_inspector.tooltip.armor.layer.single"),
      n = c === p.NOMINAL ? { color: r } : { filter: "none" };
    return (0, f.jsx)("div", {
      className: (0, N.default)(x, l?.base),
      style: n,
      children: (0, f.jsx)(d, {
        className: (0, N.default)(j, l?.layer),
        text: m,
        params: {
          armor: (0, f.jsx)(d, {
            className: A,
            text: h.readOrEmpty("armor_inspector.tooltip.reductionAndArmor.value"),
            params: {
              value: (0, f.jsx)("span", { className: l?.value, children: a }),
              reduction: (0, f.jsx)("span", { className: l?.value, children: i }),
            },
          }),
          part: (0, f.jsx)("div", { children: o }),
          count: s,
        },
      }),
    });
  }),
  [g, E] = s()(({ observableModel: e }) => {
    const a = {
        ...e.primitives(["selectedMode", "dccType", "dccValue", "dccColor"]),
        armorLayers: e.arrayClone("armorLayers"),
      },
      s = r(() => a.armorLayers.get().reduce((e, a) => e + a.nominalArmor * a.reductionFactor, 0)),
      t = r(() =>
        Math.round(a.armorLayers.get().reduce((e, a) => e + a.resultArmor * a.reductionFactor, 0)),
      ),
      c = r(() => a.armorLayers.get()[0]?.impactAngle ?? 0);
    return { ...a, computes: { totalNominalArmor: s, totalEffectiveArmor: t, impactAngle: c } };
  }, a),
  O = "App_4ddf07be",
  b = "App_content_99d3405e",
  T = "App_section_8d81c223",
  L = "App_section__nominal_multiple_ccfcd1c9",
  M = "App_section__angle_0",
  C = "App_section__effective_1febaf50",
  I = "App_section__dcc_4ee5cb89",
  R = "App_section__dcc_no_damage_369f0583",
  k = "App_image_4d2b9a23",
  $ = "App_image__nominal_4645aa40",
  w = "App_image__angle_a810893a",
  P = "App_image__effective_64e0c709",
  F = "App_image__dcc_7a228b6",
  V = "App_image__no_damage_4a0ce0c5",
  B = "App_image__ricochet_d9df22db",
  D = "App_info_c3da088b",
  G = "App_value_a6176592",
  H = "App_value__angle_af94c4a7",
  U = "App_value__dcc_filter_ece5f858",
  q = "App_value__dcc_e69021c4",
  z = "App_calculations_f78ad647",
  J = "App_majorValue_cb0d7c5",
  K = "App_divider_9b66e1ca",
  Q = "App_dividerImage_94ed318e",
  S = "App_layers_ee23ccfe",
  W = "App_layer_ec0b9703",
  X = "App_separator_44573a34",
  Y = "App_line_9b60d064",
  Z = n.resolve("strings");
function ee(e) {
  return e === _.RICOCHET
    ? Z.readOrEmpty("armor_inspector.tooltip.dcc.ricochet")
    : e === _.NO_DAMAGE
      ? Z.readOrEmpty("armor_inspector.tooltip.dcc.no_damage")
      : Z.readOrEmpty("armor_inspector.tooltip.dcc.penetration");
}
var ae = m(function () {
  const { model: e } = E(),
    a = (0, v.useRef)(null);
  ((e, a) => {
    const r = (0, v.useCallback)(
      (e) => {
        a && e.width > 0 && e.height > 0 && a(e.width, e.height);
      },
      [a],
    );
    (0, v.useEffect)(() => {
      const a = e.current;
      if (!a) return;
      const s = new u((e) => {
        r(a.getBoundingClientRect());
      });
      return (
        s.observe(a),
        () => {
          s.disconnect();
        }
      );
    }, [r, e]);
  })(a, c);
  const r = e.armorLayers.get(),
    s = r.length,
    t = e.computes.impactAngle(),
    l = e.computes.totalNominalArmor(),
    o = e.computes.totalEffectiveArmor(),
    i = o - l,
    m = s > 1,
    n = r[0];
  if (!n) return;
  const x = e.dccValue.get(),
    j = e.dccType.get(),
    A = e.selectedMode.get(),
    h = A === p.PENETRATION ? { color: e.dccColor.get(), opacity: 1 } : { filter: "none" };
  return (0, f.jsx)("div", {
    className: O,
    ref: a,
    children: (0, f.jsxs)("div", {
      className: b,
      children: [
        (0, f.jsxs)("div", {
          className: (0, N.default)(T, m && L),
          children: [
            (0, f.jsx)("div", { className: (0, N.default)(k, $) }),
            m
              ? (0, f.jsxs)("div", {
                  className: D,
                  children: [
                    (0, f.jsx)(d, {
                      className: G,
                      text: Z.readOrEmpty("armor_inspector.tooltip.armor.value"),
                      params: { value: (0, f.jsx)("span", { className: J, children: l }) },
                    }),
                    (0, f.jsxs)("div", {
                      className: S,
                      children: [
                        (0, f.jsx)("div", { className: X }),
                        r.map((e, a) =>
                          (0, f.jsxs)(
                            "div",
                            {
                              className: W,
                              children: [
                                (0, f.jsx)("div", { className: Y }),
                                (0, f.jsx)(y, { ...e, selectedMode: A }),
                              ],
                            },
                            `${e.layerName}-${a}`,
                          ),
                        ),
                      ],
                    }),
                  ],
                })
              : (0, f.jsx)("div", {
                  className: D,
                  children: (0, f.jsx)(y, {
                    ...n,
                    classNames: { base: G, value: J },
                    selectedMode: A,
                  }),
                }),
          ],
        }),
        (0, f.jsx)("div", { className: K, children: (0, f.jsx)("div", { className: Q }) }),
        (0, f.jsxs)("div", {
          className: (0, N.default)(T, M),
          children: [
            (0, f.jsx)("div", { className: (0, N.default)(k, w) }),
            (0, f.jsxs)("div", {
              className: D,
              children: [
                (0, f.jsx)(d, {
                  className: (0, N.default)(G, H),
                  text: Z.readOrEmpty("armor_inspector.tooltip.angle.value"),
                  params: { value: (0, f.jsx)("span", { className: J, children: t }) },
                }),
                (0, f.jsx)(d, {
                  className: z,
                  text: Z.readOrEmpty("armor_inspector.tooltip.armor.value"),
                  params: { value: `+${i}` },
                }),
              ],
            }),
          ],
        }),
        (0, f.jsx)("div", { className: K, children: (0, f.jsx)("div", { className: Q }) }),
        (0, f.jsxs)("div", {
          className: (0, N.default)(T, C),
          children: [
            (0, f.jsx)("div", { className: (0, N.default)(k, P) }),
            (0, f.jsxs)("div", {
              className: D,
              children: [
                (0, f.jsx)(d, {
                  className: G,
                  text: Z.readOrEmpty("armor_inspector.tooltip.armor.value"),
                  params: { value: (0, f.jsx)("span", { className: J, children: o }) },
                }),
                (0, f.jsx)(d, {
                  className: z,
                  text: Z.readOrEmpty("armor_inspector.tooltip.armor.value"),
                  params: { value: `(${l} + ${i})` },
                }),
              ],
            }),
          ],
        }),
        (0, f.jsx)("div", { className: K, children: (0, f.jsx)("div", { className: Q }) }),
        (0, f.jsxs)("div", {
          className: (0, N.default)(T, I, j !== _.PENETRATION && R),
          children: [
            (0, f.jsx)("div", {
              className: (0, N.default)(
                k,
                j === _.PENETRATION && F,
                j === _.NO_DAMAGE && V,
                j === _.RICOCHET && B,
              ),
            }),
            (0, f.jsxs)("div", {
              className: D,
              children: [
                j === _.PENETRATION &&
                  (0, f.jsx)(d, {
                    className: (0, N.default)(G, U),
                    style: h,
                    text: Z.readOrEmpty("armor_inspector.tooltip.dcc.percent"),
                    params: { value: (0, f.jsx)("span", { className: J, style: h, children: x }) },
                  }),
                (0, f.jsx)("div", {
                  className: (0, N.default)(G, q, U),
                  style: h,
                  children: ee(j),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
});
t((0, f.jsx)(g, { children: (0, f.jsx)(ae, {}) }));
