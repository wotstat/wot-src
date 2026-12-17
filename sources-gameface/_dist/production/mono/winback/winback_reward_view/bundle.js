import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $ as a,
  B as s,
  C as r,
  D as i,
  E as t,
  F as l,
  G as c,
  H as d,
  I as n,
  K as o,
  L as _,
  O as w,
  P as R,
  Q as u,
  R as m,
  S as b,
  T as h,
  U as p,
  V as E,
  X as g,
  Z as f,
  _ as v,
  _t as x,
  b as N,
  ct as S,
  ft as C,
  gt as j,
  ht as I,
  it as V,
  mt as k,
  nt as T,
  ot as O,
  pt as y,
  q as L,
  rt as A,
  tt as D,
  w as z,
  x as M,
  y as F,
  z as P,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { n as H, r as G, t as $ } from "../chunks/winback_reward_view_model.js";
var B = e(j(), 1),
  U = e(m(), 1),
  W = [H.SELECTABLE_VEHICLE_FOR_GIFT, H.SELECTABLE_VEHICLE_DISCOUNT],
  K = [
    H.VEHICLE_FOR_GIFT,
    H.VEHICLE_FOR_RENT,
    H.VEHICLE_DISCOUNT,
    H.SELECTABLE_VEHICLE_FOR_GIFT,
    H.SELECTABLE_VEHICLE_DISCOUNT,
  ],
  [Q, q] = p("WinbackRewardViewModel")(
    ({ observableModel: e }) => {
      const a = {
          primitives: e.primitives([
            "state",
            "isFirstProgressionStep",
            "isSelectableAwardAvailable",
          ]),
          rewards: e.array("rewards"),
          firstRowMaxRewardsCount: V.box(4),
        },
        s = d(() => {
          switch (a.primitives.state.get()) {
            case G.WINBACK_PROGRESSION_COMPLETED:
              return l();
            case G.REGULAR_PROGRESSION_COMPLETED:
              return o() ? t() : w();
            default:
              return w();
          }
        }),
        r = d(() => {
          switch (a.primitives.state.get()) {
            case G.WINBACK_PROGRESSION_COMPLETED:
              return c();
            case G.REGULAR_PROGRESSION_COMPLETED:
              return o() ? i() : R();
            default:
              return R();
          }
        }),
        i = d(() => O(a.rewards.get(), (e) => !K.includes(e.name))),
        t = d(() => O(a.rewards.get(), (e) => K.includes(e.name))),
        l = d(() => O(a.rewards.get(), (e) => W.includes(e.name))),
        c = d(() => O(a.rewards.get(), (e) => !W.includes(e.name))),
        n = d(() => {
          const e = a.rewards.get();
          return 1 === e.length && S(e, 0)?.name === H.VEHICLE_FOR_GIFT;
        }),
        o = d(() => Boolean(O(a.rewards.get(), (e) => K.includes(e.name)).length)),
        _ = d(() => Boolean(l().length)),
        w = d(() => O(a.rewards.get(), (e, s) => s < a.firstRowMaxRewardsCount.get())),
        R = d(() => O(a.rewards.get(), (e, s) => s >= a.firstRowMaxRewardsCount.get()));
      return {
        ...a.primitives,
        ...a,
        computes: {
          getFirstRowRewards: s,
          getSecondRowRewards: r,
          hasSelectableRewards: _,
          hasVehicleRewards: o,
          hasOnlyVehicleForGiftReward: n,
          isRibbonGold: d(() =>
            [G.WINBACK_PROGRESSION_COMPLETED, G.REGULAR_PROGRESSION_COMPLETED].includes(
              a.primitives.state.get(),
            ),
          ),
          isGlowVisible: d(() =>
            [G.WELCOME, G.REGULAR_PROGRESSION_COMPLETED, G.WINBACK_PROGRESSION_COMPLETED].includes(
              a.primitives.state.get(),
            ),
          ),
          isLinesVisible: d(() => ![G.PROGRESSION_STEP].includes(a.primitives.state.get())),
        },
      };
    },
    ({ externalModel: e, model: a }) => ({
      close: e.createCallbackNoArgs("onClose"),
      selectReward: e.createCallbackNoArgs("onSelectReward"),
      showVehicle: e.createCallbackNoArgs("showInHangar"),
      showQuests: e.createCallbackNoArgs("showQuests"),
      setFirstRowMaxRewardsCount: A((e) => a.firstRowMaxRewardsCount.set(e)),
    }),
  ),
  Y = "Actions_afedde92",
  X = "Actions_button_d816f92b",
  Z = e(f(), 1),
  J = x.resolve("strings"),
  ee = P(function () {
    const { model: e, controls: a } = q(),
      { secondRowRewardsShowed: s } = (0, B.useContext)(ze),
      [r] = ((e) => {
        const a = (0, B.useRef)(null),
          s = (0, B.useRef)(C),
          r = (0, B.useCallback)(() => {
            s.current = T(() => {
              const s = a.current;
              if (!s) return;
              const r = Array.from(s.querySelectorAll(e)),
                i = r.reduce((e, a) => Math.max(e, a.scrollWidth), 0);
              r.forEach((e) => (e.style.minWidth = `${y(i)}rem`));
            });
          }, [e]);
        return (
          (0, B.useEffect)(
            () => (
              window.addEventListener("resize", r),
              r(),
              () => {
                (window.removeEventListener("resize", r), s.current());
              }
            ),
            [s, r],
          ),
          [a, r]
        );
      })(`.${l.base}`),
      i = { size: n.medium, mixClass: X, disabled: !s };
    return e.isFirstProgressionStep.get()
      ? (0, Z.jsx)("div", {
          className: Y,
          ref: r,
          children: (0, Z.jsx)(R, {
            onClick: a.showQuests,
            type: _.primary,
            ...i,
            children: J.readOrEmpty("winback.winbackRewardView.buttons.showQuests"),
          }),
        })
      : e.computes.hasSelectableRewards() && e.isSelectableAwardAvailable.get()
        ? (0, Z.jsxs)("div", {
            className: Y,
            ref: r,
            children: [
              (0, Z.jsx)(R, {
                onClick: a.selectReward,
                type: _.primary,
                ...i,
                children: J.readOrEmpty("winback.winbackRewardView.buttons.selectReward"),
              }),
              (0, Z.jsx)(R, {
                onClick: a.close,
                type: _.secondary,
                ...i,
                children: J.readOrEmpty("winback.winbackRewardView.buttons.confirm"),
              }),
            ],
          })
        : e.computes.hasOnlyVehicleForGiftReward()
          ? (0, Z.jsxs)("div", {
              className: Y,
              ref: r,
              children: [
                (0, Z.jsx)(R, {
                  onClick: a.showVehicle,
                  type: _.primary,
                  ...i,
                  children: J.readOrEmpty("winback.winbackRewardView.buttons.showVehicle"),
                }),
                (0, Z.jsx)(R, {
                  onClick: a.close,
                  type: _.secondary,
                  ...i,
                  children: J.readOrEmpty("winback.winbackRewardView.buttons.confirm"),
                }),
              ],
            })
          : (0, Z.jsx)("div", {
              className: Y,
              ref: r,
              children: (0, Z.jsx)(R, {
                type: _.primary,
                onClick: a.close,
                ...i,
                children: J.readOrEmpty("winback.winbackRewardView.buttons.confirm"),
              }),
            });
  }),
  ae = {
    base: "Header_ee5a2d07",
    subTitle: "Header_subTitle_2d69d505",
    subTitle__top: "Header_subTitle__top_b56fd68e",
    subTitle__bottom: "Header_subTitle__bottom_dc0477c7",
    title: "Header_title_fdc2e497",
    title__welcome: "Header_title__welcome_ea86e315",
  },
  se = x.resolve("strings"),
  re = [G.SELECTED_REWARDS, G.PROGRESSION_STEP, G.WINBACK_PROGRESSION_COMPLETED],
  ie = [G.REGULAR_PROGRESSION_COMPLETED],
  te = P(function () {
    const { model: e } = q(),
      a = e.state.get();
    return (0, Z.jsxs)("div", {
      className: ae.base,
      children: [
        re.includes(a) &&
          (0, Z.jsx)("div", {
            className: (0, U.default)(ae.subTitle, ae.subTitle__top),
            children: se.readOrEmpty("winback.winbackRewardView.subtitle.winback"),
          }),
        (0, Z.jsx)("div", {
          className: (0, U.default)(ae.title, ae[`title__${a}`]),
          children: se.readOrEmpty(`winback.winbackRewardView.title.${a}`),
        }),
        ie.includes(a) &&
          (0, Z.jsx)("div", {
            className: (0, U.default)(ae.subTitle, ae.subTitle__bottom),
            children: se.readOrEmpty(
              "winback.winbackRewardView.subtitle.regularProgressionCompleted",
            ),
          }),
      ],
    });
  }),
  le = (e, a) => ({
    name: e.name,
    image: b(e, a),
    value: e.value,
    valueType: z(e.name),
    special: e.overlayType,
    tooltipArgs: r({ [$]: e.tooltipId }, Number(e.tooltipContentId), { ignoreShowDelay: !0 }),
  }),
  ce = (e) => Math.sqrt(1 - Math.pow(e - 1, 2)),
  de = "AnimatedReward_4c41ec42";
function ne({ index: e = 0, delay: a = 0, onEnd: s, children: r }) {
  const i = o({
    from: { transform: "translateY(20rem)", opacity: 0 },
    to: { transform: "translateY(0rem)", opacity: 1 },
    delay: a + 100 * e,
    config: { duration: 400, easing: ce },
    onStart: () => {
      k("gui_random_reward_appear");
    },
    onRest: s,
  });
  return (0, Z.jsx)(c.div, { className: de, style: i, children: r });
}
var oe = {
    base: "RegularReward_8b391676",
    base__size180: "RegularReward_base__size180_8dbcaf1f",
    base__size232: "RegularReward_base__size232_9bf8f4e3",
    base__size296: "RegularReward_base__size296_56fbe61a",
    base__size360: "RegularReward_base__size360_8fbc6f4c",
    base__size400: "RegularReward_base__size400_8391f377",
    base__size600: "RegularReward_base__size600_88384e93",
    image: "RegularReward_image_ddbf81c0",
    overlay: "RegularReward_overlay_d4106447",
    value: "RegularReward_value_80f381fe",
    value__multi: "RegularReward_value__multi_c81e660b",
    value__crystal: "RegularReward_value__crystal_d8e0d1b7",
    value__premium_plus: "RegularReward_value__premium_plus_b32a2c8c",
    premiumPlusText: "RegularReward_premiumPlusText_7e2a55b",
  },
  _e = {
    180: t.S180x135,
    232: t.S232x174,
    296: t.S296x222,
    360: t.S400x300,
    400: t.S400x300,
    600: t.S600x450,
  };
function we({ size: e, bonus: a, className: s }) {
  const r = _e[e],
    { name: t, image: l, value: c, valueType: d, special: n, tooltipArgs: o } = le(a, r),
    _ = N(c, d),
    R = M(n);
  return (0, Z.jsx)(i, {
    tooltipArgs: o,
    children: (0, Z.jsxs)("div", {
      className: (0, U.default)(oe.base, oe[`base__size${e}`], s),
      children: [
        (0, Z.jsx)("div", { className: oe.image, style: { backgroundImage: `url(${l})` } }),
        Boolean(R) &&
          (0, Z.jsx)("div", {
            className: oe.overlay,
            style: {
              backgroundImage: `url(R.images.gui.maps.icons.quests.bonuses.${r}.${R}_overlay)`,
            },
          }),
        (0, Z.jsxs)("div", {
          className: (0, U.default)(oe.value, oe[`value__${t}`], oe[`value__${d}`]),
          children: [
            _,
            t === h.PremiumPlus &&
              "14" === c &&
              (0, Z.jsx)(w, {
                path: "winback.winbackRewardView.premiumPlus",
                className: oe.premiumPlusText,
              }),
          ],
        }),
      ],
    }),
  });
}
var Re = {
  base: "SelectableReward_4c8d1030",
  base__size180: "SelectableReward_base__size180_64a72357",
  base__size360: "SelectableReward_base__size360_5997ac92",
  base__size600: "SelectableReward_base__size600_b7b7a2df",
  image: "SelectableReward_image_2a1eba7d",
  levelMark: "SelectableReward_levelMark_8484e87c",
  discountMark: "SelectableReward_discountMark_9df556b7",
  title: "SelectableReward_title_7c5cb35a",
};
function ue({
  tooltipId: e,
  tooltipContentId: a,
  vehicleLvl: s,
  name: t,
  size: l,
  className: c,
  priceDiscount: d,
  expDiscount: n,
}) {
  const o = t === H.SELECTABLE_VEHICLE_DISCOUNT,
    _ = D(s);
  return (0, Z.jsx)(i, {
    tooltipArgs: r({ [$]: e }, Number(a), { ignoreShowDelay: !0 }),
    children: (0, Z.jsxs)("div", {
      className: (0, U.default)(Re.base, Re[`base__size${l}`], c),
      children: [
        (0, Z.jsxs)("div", {
          className: Re.image,
          children: [
            (0, Z.jsx)("div", { className: Re.levelMark, children: _ }),
            o && (0, Z.jsx)("div", { className: Re.discountMark }),
          ],
        }),
        o && 0 !== n && 0 !== d
          ? (0, Z.jsx)(w, {
              path: "winback.winbackRewardView.selectableReward.discount",
              params: {
                level: _,
                color1: "#f2f2f7",
                color2: "#fd9",
                expDiscount: n,
                priceDiscount: d,
              },
              split: !0,
              className: Re.title,
            })
          : (0, Z.jsx)(w, {
              path: o
                ? "winback.winbackRewardView.selectableReward.reserveDiscount"
                : "winback.winbackRewardView.selectableReward.gift",
              params: { level: _ },
              className: Re.title,
            }),
      ],
    }),
  });
}
var me = {
    base: "VehicleReward_e6c0c13c",
    base__size180: "VehicleReward_base__size180_169470f7",
    base__size360: "VehicleReward_base__size360_94cc13e2",
    base__size600: "VehicleReward_base__size600_cfb07de3",
    content: "VehicleReward_content_48c02b18",
    image: "VehicleReward_image_a6bc19c0",
    rentImage: "VehicleReward_rentImage_1e62280a",
    discountMark: "VehicleReward_discountMark_d2c385d3",
    title: "VehicleReward_title_57595a6b",
    nation: "VehicleReward_nation_8837899e",
    typeContainer: "VehicleReward_typeContainer_5c4839f5",
    type: "VehicleReward_type_7babff6f",
    description: "VehicleReward_description_e46ef07f",
    rent: "VehicleReward_rent_9cb75944",
    rentIcon: "VehicleReward_rentIcon_47684ea6",
    discountText: "VehicleReward_discountText_7bf77844",
    discountText__reserveDiscount: "VehicleReward_discountText__reserveDiscount_982f1bba",
    inHangar: "VehicleReward_inHangar_7c5dd43a",
    icon: "VehicleReward_icon_702fd5f5",
  },
  be = { 180: "180x135", 360: "360x270", 600: "600x450" },
  he = x.resolve("strings");
function pe({
  name: e,
  tooltipId: a,
  tooltipContentId: s,
  isElite: t,
  isFromStorage: l,
  vehicleName: c,
  vehicleLvl: d,
  vehicleType: n,
  userName: o,
  nation: _,
  size: R,
  rentDuration: u,
  className: m,
  priceDiscount: b,
  expDiscount: h,
}) {
  const p = e === H.VEHICLE_FOR_RENT,
    E = e === H.VEHICLE_DISCOUNT,
    g = `R.images.gui.maps.shop.vehicles.c_${be[R]}.${I(c)}`,
    f = `R.images.gui.maps.icons.filters.nations.${_}`,
    v = I(n),
    x = `R.images.gui.maps.icons.vehicleTypes.${t ? (180 === R ? `elite.${v}` : `big.${v}_elite`) : 180 === R ? `c_24x24.${v}` : `big.${v}`}`;
  return (0, Z.jsx)(i, {
    tooltipArgs: r({ [$]: a }, Number(s), { ignoreShowDelay: !0 }),
    children: (0, Z.jsxs)("div", {
      className: (0, U.default)(me.base, me[`base__size${R}`], m),
      children: [
        (0, Z.jsxs)("div", {
          className: me.content,
          children: [
            (0, Z.jsx)("div", { className: me.image, style: { backgroundImage: `url('${g}')` } }),
            p && (0, Z.jsx)("div", { className: me.rentImage }),
            E && (0, Z.jsx)("div", { className: me.discountMark }),
          ],
        }),
        (0, Z.jsxs)("div", {
          className: me.title,
          children: [
            (0, Z.jsx)("div", { className: me.nation, style: { backgroundImage: `url('${f}')` } }),
            D(d),
            (0, Z.jsx)("div", {
              className: me.typeContainer,
              children: (0, Z.jsx)("div", {
                className: me.type,
                style: { backgroundImage: `url('${x}')` },
              }),
            }),
            o,
          ],
        }),
        (0, Z.jsx)("div", {
          className: me.description,
          children: l
            ? (0, Z.jsxs)("div", {
                className: me.inHangar,
                children: [
                  (0, Z.jsx)("div", { className: me.icon }),
                  he.readOrEmpty("winback.winbackRewardView.vehicleReward.inHangar"),
                ],
              })
            : p
              ? (0, Z.jsxs)("div", {
                  className: me.rent,
                  children: [
                    (0, Z.jsx)("div", { className: me.rentIcon }),
                    (0, Z.jsx)(w, {
                      path: "winback.winbackRewardView.vehicleReward.rent",
                      params: { days: u },
                    }),
                  ],
                })
              : E
                ? 0 !== h && 0 !== b
                  ? (0, Z.jsx)(w, {
                      path: "winback.winbackRewardView.vehicleReward.discount",
                      params: {
                        expDiscount: h,
                        priceDiscount: b,
                        color1: "#f2f2f7",
                        color2: "#fd9",
                      },
                      split: !0,
                      className: me.discountText,
                    })
                  : (0, Z.jsx)(w, {
                      path: "winback.winbackRewardView.vehicleReward.reserveDiscount",
                      className: (0, U.default)(me.discountText, me.discountText__reserveDiscount),
                    })
                : void 0,
        }),
      ],
    }),
  });
}
var Ee = {
    reward__offset180: "FirstRowRewardsResolver_reward__offset180_eaf5012c",
    reward__offset360: "FirstRowRewardsResolver_reward__offset360_e8ff5c6f",
    reward__offset600: "FirstRowRewardsResolver_reward__offset600_6a7da3bd",
  },
  ge = {
    [a.extraSmall]: [400, 400, 296, 232],
    [a.small]: [400, 400, 296, 296],
    [a.medium]: [400, 400, 400, 296],
    [a.large]: [600, 600, 400, 400, 400, 400],
    [a.extraLarge]: [600, 600, 600, 400, 400],
  },
  fe = {
    [a.extraSmall]: [360, 360, 180, 180],
    [a.small]: [360, 360, 360, 180],
    [a.medium]: [360, 360, 360, 360],
    [a.large]: [600, 600, 360, 360, 360, 360],
    [a.extraLarge]: [600, 600, 600, 360, 360],
  },
  ve = P(function ({ reward: e }) {
    const { model: a } = q(),
      { breakpoint: s } = g(),
      r = a.computes.getFirstRowRewards().length - 1,
      i = a.computes.hasVehicleRewards(),
      t = fe[s.name][r],
      l = i ? t : ge[s.name][r];
    switch (e.name) {
      case H.VEHICLE_FOR_GIFT:
      case H.VEHICLE_DISCOUNT:
      case H.VEHICLE_FOR_RENT:
        return (0, Z.jsx)(pe, { ...e, size: t });
      case H.SELECTABLE_VEHICLE_FOR_GIFT:
      case H.SELECTABLE_VEHICLE_DISCOUNT:
        return (0, Z.jsx)(ue, { ...e, size: t });
      default:
        return (0, Z.jsx)(we, {
          bonus: e,
          size: l,
          className: (0, U.default)(Ee.reward, i && Ee[`reward__offset${l}`]),
        });
    }
  }),
  xe = {
    base: "VehicleReward_812fa6e2",
    base__big: "VehicleReward_base__big_933347e8",
    imageWrapper: "VehicleReward_imageWrapper_6f14fc07",
    image: "VehicleReward_image_933ed79f",
    levelMark: "VehicleReward_levelMark_bbced6d",
    discountIcon: "VehicleReward_discountIcon_3ab7bd80",
    name: "VehicleReward_name_2c75f05c",
  };
function Ne({
  name: e,
  vehicleName: a,
  tooltipId: s,
  tooltipContentId: t,
  vehicleLvl: l,
  userName: c,
  size: d,
  className: n,
}) {
  const o = e === H.VEHICLE_DISCOUNT,
    _ = I(a).toLowerCase();
  return (0, Z.jsx)(i, {
    tooltipArgs: r({ [$]: s }, Number(t), { ignoreShowDelay: !0 }),
    children: (0, Z.jsxs)("div", {
      className: (0, U.default)(xe.base, xe[`base__${d}`], n),
      children: [
        (0, Z.jsxs)("div", {
          className: xe.imageWrapper,
          children: [
            (0, Z.jsx)("div", {
              className: xe.image,
              style: { backgroundImage: `url('R.images.gui.maps.icons.vehicle.c_420x307.${_}')` },
            }),
            o && (0, Z.jsx)("div", { className: xe.discountIcon }),
            (0, Z.jsx)("div", { className: xe.levelMark, children: D(l) }),
          ],
        }),
        (0, Z.jsx)("div", { className: xe.name, children: c }),
      ],
    }),
  });
}
var Se = "SecondRowRewardsResolver_reward_9a61ab72";
function Ce({ reward: e }) {
  const { breakpoint: a } = g(),
    s = a.width >= u.Medium ? t.Big : t.Small;
  switch (e.name) {
    case H.SELECTABLE_VEHICLE_DISCOUNT:
    case H.SELECTABLE_VEHICLE_FOR_GIFT:
      return null;
    case H.VEHICLE_FOR_RENT:
    case H.VEHICLE_FOR_GIFT:
    case H.VEHICLE_DISCOUNT:
      return (0, Z.jsx)(Ne, { ...e, size: s, className: Se });
    default:
      return (0, Z.jsx)(F, { ...le(e, s), size: s, className: Se });
  }
}
var je = {
    base: "Rewards_29ff7300",
    firstRow: "Rewards_firstRow_75f0bf4b",
    lines: "Rewards_lines_82087aad",
    fadeInUp: "Rewards_fadeInUp_405577a5",
    rotate: "Rewards_rotate_405577a5",
    glow: "Rewards_glow_c42cea67",
    fadeIn: "Rewards_fadeIn_405577a5",
    ribbonWrapper: "Rewards_ribbonWrapper_bd859d5e",
    ribbon: "Rewards_ribbon_1743da87",
    ribbon__gold: "Rewards_ribbon__gold_bacbdbe7",
    secondRow: "Rewards_secondRow_1669ad5b",
    secondRowTitle: "Rewards_secondRowTitle_1e87b46e",
    secondRowRewards: "Rewards_secondRowRewards_a1e37c96",
  },
  Ie = x.resolve("strings"),
  Ve = P(function () {
    const { model: e } = q(),
      a = e.computes.isRibbonGold(),
      s = e.computes.isLinesVisible(),
      r = e.computes.isGlowVisible(),
      i = e.computes.getFirstRowRewards(),
      t = e.computes.getSecondRowRewards(),
      {
        firstRowRewardsShowed: l,
        setFirstRowRewardsShowed: c,
        setSecondRowRewardsShowed: d,
      } = (0, B.useContext)(ze),
      n = (0, B.useCallback)(() => {
        c(!0);
      }, [c]),
      o = (0, B.useCallback)(() => {
        d(!0);
      }, [d]);
    return (
      (0, B.useEffect)(() => {
        0 === t.length && l && d(!0);
      }, [l, t, d]),
      (0, Z.jsxs)("div", {
        className: (0, U.default)(je.base, t.length && je.base__withSecondRow),
        children: [
          (0, Z.jsxs)("div", {
            className: je.firstRow,
            children: [
              r && (0, Z.jsx)("div", { className: je.glow }),
              (0, Z.jsx)("div", {
                className: je.ribbonWrapper,
                children: (0, Z.jsx)("div", {
                  className: (0, U.default)(je.ribbon, a && je.ribbon__gold),
                }),
              }),
              s && (0, Z.jsx)("div", { className: je.lines }),
              i.map((e, a) =>
                (0, Z.jsx)(
                  ne,
                  {
                    index: a,
                    delay: 900,
                    onEnd: a === i.length - 1 ? n : void 0,
                    children: (0, Z.jsx)(ve, { reward: e }),
                  },
                  e.index,
                ),
              ),
            ],
          }),
          Boolean(t.length) &&
            l &&
            (0, Z.jsxs)("div", {
              className: je.secondRow,
              children: [
                (0, Z.jsx)("div", {
                  className: je.secondRowTitle,
                  children: Ie.readOrEmpty("winback.winbackRewardView.secondRowTitle"),
                }),
                (0, Z.jsx)("div", {
                  className: je.secondRowRewards,
                  children: t.map((e, a) =>
                    (0, Z.jsx)(
                      ne,
                      {
                        index: a,
                        delay: 200,
                        onEnd: a === t.length - 1 ? o : void 0,
                        children: (0, Z.jsx)(Ce, { reward: e }),
                      },
                      e.index,
                    ),
                  ),
                }),
              ],
            }),
        ],
      })
    );
  }),
  ke = "App_483c1d8c",
  Te = "App_closeButton_f5179698",
  Oe = "App_header_36a9021",
  ye = "App_rewards_73e9682",
  Le = "App_rewards__twoRows_a4fcb094",
  Ae = "App_actions_3dc4d043",
  De = "App_actions__appear_13271a7f",
  ze = (0, B.createContext)({}),
  Me = x.resolve("strings"),
  Fe = P(function () {
    const { model: e, controls: a } = q(),
      { screenWidthRem: s } = g(),
      [r, i] = (0, B.useState)(!1),
      [t, l] = (0, B.useState)(!1),
      c = (0, B.useMemo)(
        () => ({
          firstRowRewardsShowed: r,
          secondRowRewardsShowed: t,
          setFirstRowRewardsShowed: i,
          setSecondRowRewardsShowed: l,
        }),
        [r, t],
      );
    ((0, B.useLayoutEffect)(() => {
      a.setFirstRowMaxRewardsCount(s < 2048 ? 4 : 5);
    }, [a, s]),
      L(a.close));
    const d = Boolean(e.computes.getSecondRowRewards().length);
    return (0, Z.jsx)(ze.Provider, {
      value: c,
      children: (0, Z.jsxs)("div", {
        className: ke,
        children: [
          (0, Z.jsx)("div", {
            className: Te,
            children: (0, Z.jsx)(v, {
              caption: Me.readOrEmpty("winback.winbackRewardView.buttons.close"),
              type: "close",
              side: "right",
              onClick: a.close,
            }),
          }),
          (0, Z.jsx)("div", { className: Oe, children: (0, Z.jsx)(te, {}) }),
          (0, Z.jsx)("div", {
            className: (0, U.default)(ye, d && Le),
            children: (0, Z.jsx)(Ve, {}),
          }),
          (0, Z.jsx)("div", {
            className: (0, U.default)(Ae, t && De),
            children: (0, Z.jsx)(ee, {}),
          }),
        ],
      }),
    });
  });
E((0, Z.jsx)(Q, { children: (0, Z.jsx)(s, { children: (0, Z.jsx)(Fe, {}) }) }), {
  immediateLayout: !1,
});
