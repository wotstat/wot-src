import { r as a } from "../../chunks/rolldown-runtime.js";
import {
  Ct as e,
  G as s,
  J as r,
  Kt as n,
  Mr as i,
  Qr as t,
  Rr as o,
  Vr as l,
  X as d,
  Yn as c,
  _n as _,
  ci as f,
  di as m,
  fn as b,
  gn as p,
  n as w,
  oi as v,
  q as u,
  qn as j,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { h } from "../../chunks/vendor.js";
import { a as x } from "../../chunks/utils.js";
import { t as R } from "../../chunks/tank_name.js";
f();
var [I, N] = _()(({ observableModel: a }) => {
    const e = {
        root: a.object(),
        initialRewardsArray: a.array("initialReward"),
        compensationRewardsArray: a.array("compensationReward"),
      },
      s = p((a = 0) => i(e.initialRewardsArray.get().items, a), { equals: o }),
      r = p((a = 0) => i(e.compensationRewardsArray.get().items, a), { equals: o });
    return { ...e, computes: { initialReward: s, compensationReward: r } };
  }, l),
  k = "Arrow_c612004f",
  g = "Arrow_icon_ca620234",
  y = c();
function D({ className: a }) {
  return (0, y.jsx)("div", { className: v(k, a), children: (0, y.jsx)("div", { className: g }) });
}
var A = {
    base: "Divider_d6b67ddd",
    base__top: "Divider_base__top_6e207943",
    base__bottom: "Divider_base__bottom_6fbb70c2",
    fadeInWithScale: "Divider_fadeInWithScale_76b1f722",
    slideUp: "Divider_slideUp_76b1f722",
    blink: "Divider_blink_76b1f722",
    scale: "Divider_scale_76b1f722",
    rotate: "Divider_rotate_76b1f722",
    windowIn: "Divider_windowIn_76b1f722",
    fadeOut: "Divider_fadeOut_76b1f722",
    fadeIn: "Divider_fadeIn_76b1f722",
  },
  O = "top",
  C = "bottom";
function E({ position: a }) {
  return (0, y.jsx)("div", { className: v(A.base, A[`base__${a}`]) });
}
var S = {
    base: "RewardInfo_16031c66",
    label: "RewardInfo_label_e66cbfb1",
    label__credits: "RewardInfo_label__credits_aa1c1024",
    label__gold: "RewardInfo_label__gold_a5de1414",
    tankLevel: "RewardInfo_tankLevel_4a85f1a2",
    tankName: "RewardInfo_tankName_c36dc6e0",
    fadeInWithScale: "RewardInfo_fadeInWithScale_4a85f1a2",
    slideUp: "RewardInfo_slideUp_4a85f1a2",
    blink: "RewardInfo_blink_4a85f1a2",
    scale: "RewardInfo_scale_4a85f1a2",
    rotate: "RewardInfo_rotate_4a85f1a2",
    windowIn: "RewardInfo_windowIn_4a85f1a2",
    fadeOut: "RewardInfo_fadeOut_4a85f1a2",
    fadeIn: "RewardInfo_fadeIn_4a85f1a2",
  },
  q = (a) => {
    const { name: s, value: n, userName: i } = a;
    if (
      s === d.Vehicles &&
      ((a) => ["vehicleName", "vehicleType", "vehicleLvl", "isElite"].every((e) => e in a))(a)
    ) {
      const s = { base: S.label, name: S.tankName, level: S.tankLevel };
      return (0, y.jsx)(R, { ...a, vehicleTypeIconSize: e.x24x24, classNames: s });
    }
    if (s === d.Customizations) return (0, y.jsx)("span", { className: S.label, children: i });
    const t = u(n, r(s));
    return (0, y.jsx)("span", {
      className: v(S.label, S[`label__${s}`]),
      children: "string" == typeof t ? t : n,
    });
  };
function L({ reward: a }) {
  const { value: e, tooltipArgs: r, ...n } = x(a);
  return (0, y.jsxs)("div", { className: S.base, children: [(0, y.jsx)(s, { ...n }), q(a)] });
}
var U = "Content_c10787ee",
  W = "Content_highlight_209aac4a",
  $ = "Content_arrow_e7a821c";
function F({ initialReward: a, compensationReward: e }) {
  return (0, y.jsxs)("div", {
    className: U,
    children: [
      (0, y.jsx)("div", { className: W }),
      (0, y.jsx)(E, { position: O }),
      (0, y.jsx)(L, { reward: a }),
      (0, y.jsx)(D, { className: $ }),
      (0, y.jsx)(L, { reward: e }),
      (0, y.jsx)(E, { position: C }),
    ],
  });
}
var z = "Footer_9d3d3a12",
  M = "Footer_compensation_b57b9f53",
  P = m.resolve("images"),
  T = m.resolve("strings");
function V() {
  const a = j(
    P.readOrEmpty("battlePass.tooltips.compensation"),
    P.readOrEmpty("battlePass.tooltips.compensation_large"),
  );
  return (0, y.jsxs)("div", {
    className: z,
    children: [
      (0, y.jsx)("div", { className: M, style: { backgroundImage: `url(${a})` } }),
      (0, y.jsx)("span", {
        children: T.readOrEmpty("battle_pass.tooltips.rewardCompensation.footer"),
      }),
    ],
  });
}
var G = "Header_title_487f6f3f",
  H = m.resolve("strings");
function J({ rewardName: a }) {
  return (0, y.jsxs)(y.Fragment, {
    children: [
      (0, y.jsx)("span", { className: G, children: t(a) }),
      (0, y.jsx)(n, {
        text: H.readOrEmpty(`battle_pass.tooltips.rewardCompensation.description.${a}`),
      }),
    ],
  });
}
var K = "App_fc800ea3",
  Q = h(() => {
    const { model: a } = N(),
      e = a.computes.initialReward(),
      s = a.computes.compensationReward();
    return (0, y.jsxs)("div", {
      className: K,
      children: [
        (0, y.jsx)(J, { rewardName: s.name }),
        (0, y.jsx)(F, { initialReward: e, compensationReward: s }),
        (0, y.jsx)(V, {}),
      ],
    });
  });
b(
  (0, y.jsx)(I, {
    children: (0, y.jsx)(w, { children: (0, y.jsx)(w.Decorator, { children: (0, y.jsx)(Q, {}) }) }),
  }),
);
