import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  H as a,
  O as t,
  R as s,
  U as r,
  V as l,
  Z as i,
  _t as c,
  ft as d,
  gt as n,
  lt as o,
  tt as w,
  v as u,
  z as m,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
var b = e(s(), 1),
  [_, p] = r("SelectedRewardsTooltipModel")(({ observableModel: e }) => {
    const t = { selectedRewards: e.array("selectedRewards", []) },
      s = a(() => t.selectedRewards.get().length);
    return { ...t, computes: { selectedRewardsLength: s } };
  }, d),
  R = "Header_75115423",
  f = "Header_title_93e43275",
  h = "Header_subtitle_446e5135",
  v = e(i(), 1),
  N = c.resolve("strings");
function x({ className: e, rewardsAmount: a }) {
  return (0, v.jsxs)("div", {
    className: (0, b.default)(R, e),
    children: [
      (0, v.jsx)(t, {
        path: "winback.winbackSelectableRewardView.selectedReward.tooltip.title",
        params: { amountRewards: a, color: "#fefeec" },
        className: f,
      }),
      (0, v.jsx)("div", {
        className: h,
        children: N.readOrEmpty(
          "winback.winbackSelectableRewardView.selectedReward.tooltip.subtitle",
        ),
      }),
    ],
  });
}
var j = (function (e) {
    return (
      (e.VEHICLE_FOR_GIFT = "vehicleForGift"),
      (e.VEHICLE_DISCOUNT = "vehicleDiscount"),
      (e.BLUEPRINTS = "blueprints"),
      e
    );
  })({}),
  k = "Reward_fad6fb7e",
  E = "Reward_imagesContainer_3edc8aff",
  I = "Reward_discount_51133250",
  V = "Reward_vehicle_3edc8aff",
  S = "Reward_vehicleLevel_b7d0794f",
  L = "Reward_text_e816b397",
  F = "Reward_rewardTitle_79e6dd3d",
  g = "Reward_rewardSubtitle_e9a91fb3",
  C = c.resolve("strings"),
  H = (e) => {
    switch (e) {
      case j.VEHICLE_FOR_GIFT:
        return "winback.winbackSelectableRewardView.selectedReward.tooltip.rewardForGift.subtitle";
      case j.VEHICLE_DISCOUNT:
        return "winback.winbackSelectableRewardView.selectedReward.tooltip.rewardDiscount.subtitle";
      case j.BLUEPRINTS:
        return "winback.winbackSelectableRewardView.selectedReward.tooltip.blueprint.subtitle";
      default:
        return "winback.winbackSelectableRewardView.selectedReward.tooltip.rewardForGift.subtitle";
    }
  },
  T = (e) =>
    e === j.VEHICLE_FOR_GIFT
      ? "winback.winbackSelectableRewardView.selectedReward.tooltip.rewardForGift.title"
      : " winback.winbackSelectableRewardView.selectedReward.tooltip.rewardDiscount.title";
function D({
  name: e,
  vehicleLvl: a,
  userName: s,
  discount: r,
  count: l,
  nation: i,
  classNames: c,
}) {
  const d = w(a);
  return (0, v.jsxs)("div", {
    className: (0, b.default)(k, c),
    children: [
      (0, v.jsxs)("div", {
        className: E,
        children: [
          (0, v.jsx)("div", {
            className: V,
            children: (0, v.jsx)("div", { className: S, children: d }),
          }),
          e !== j.VEHICLE_FOR_GIFT && (0, v.jsx)("div", { className: I }),
        ],
      }),
      (0, v.jsxs)("div", {
        className: L,
        children: [
          (0, v.jsx)(t, { path: T(e), params: { level: d }, className: F }),
          (0, v.jsx)(t, {
            path: H(e),
            params: {
              name: s,
              bluePrintsAmount: l,
              countryName: C.readOrEmpty(`blueprints.nations.${i}`),
              expDiscount: r.exp,
              priceDiscount: r.credit,
              color: "#f2f2f7",
            },
            split: !0,
            className: g,
          }),
        ],
      }),
    ],
  });
}
var O = "App_980cfdcc",
  A = "App_header_50f09035",
  G = "App_divider_206a979d",
  y = "App_reward_e895979a",
  U = "App_reward__lastInColumn_6a1828d9",
  P = e(n(), 1),
  B = (e) => ({ exp: e.expDiscount, credit: e.creditDiscount }),
  M = m(function () {
    const { model: e } = p(),
      a = e.computes.selectedRewardsLength();
    return (0, v.jsxs)("div", {
      className: O,
      children: [
        (0, v.jsx)(x, { rewardsAmount: a, className: A }),
        (0, v.jsx)("div", { className: G }),
        o(e.selectedRewards.get(), (e, t) =>
          (0, P.createElement)(D, {
            ...e,
            discount: B(e),
            key: t,
            classNames: (0, b.default)(y, t === a - 1 && U),
          }),
        ),
      ],
    });
  });
l((0, v.jsx)(_, { children: (0, v.jsx)(u, { children: (0, v.jsx)(M, {}) }) }), {
  immediateLayout: !1,
});
