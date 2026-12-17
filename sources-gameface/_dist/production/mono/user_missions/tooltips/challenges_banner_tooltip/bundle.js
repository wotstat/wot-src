import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  A as s,
  Ct as a,
  Dn as t,
  Jt as i,
  N as r,
  P as n,
  Pn as l,
  T as c,
  Yt as o,
  bt as d,
  j as m,
  k as _,
  ln as u,
  on as g,
  ot as x,
  qt as j,
  un as h,
  vt as p,
  yt as v,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import {
  n as b,
  r as f,
  t as N,
} from "../../chunks/challenge_asset.js";
import { t as w } from "../../chunks/utils.js";
import { i as y, t as I } from "../../chunks/get_reward_image.js";
import { t as k } from "../../chunks/condition_separator.js";
var C = ["gold", "credits", "freeXP", "crystal", "equipCoin", "bptaler"],
  [L, $] = a()(
    ({ observableModel: e }) => ({
      root: e.object(),
      ...e.primitives([
        "challengeID",
        "isActive",
        "time",
        "challengeName",
        "completedMissions",
        "totalMissions",
        "remainingAttempts",
      ]),
      bonuses: e.array("mission.bonuses"),
      conditions: e.object("mission.postBattleCondition"),
    }),
    h,
  ),
  D = "Default_img_81672d94",
  E = "Default_header_314adb08",
  M = "Default_description_e8e99be8",
  O = "Default_separator_4490ce49",
  H = "Default_timerStatus_b2f607e",
  T = e(i(), 1),
  B = l.resolve("strings"),
  P = "hangar_event_banners.event.ChallengeEventBanner.tooltip",
  z = p(function () {
    const { model: e } = $(),
      s = e.time.get(),
      a = b(N.tooltipBackground, e.challengeID.get());
    return (0, T.jsxs)(T.Fragment, {
      children: [
        (0, T.jsx)("div", { className: D, style: { backgroundImage: `url(${a})` } }),
        (0, T.jsx)("div", {
          className: E,
          children: (0, T.jsx)(x, { text: B.readOrEmpty(`${P}.title`) }),
        }),
        (0, T.jsx)("div", {
          className: M,
          children: (0, T.jsx)(x, { text: B.readOrEmpty(`${P}.description`) }),
        }),
        s > 0 &&
          (0, T.jsxs)(T.Fragment, {
            children: [
              (0, T.jsx)("div", { className: O }),
              (0, T.jsx)(x, {
                text: B.readOrEmpty(`${P}.timer.text`),
                params: { timer: (0, T.jsx)(m, { size: r.x24x24, type: n.accent, start: s }, s) },
                className: H,
                upgradeLegacy: !0,
              }),
            ],
          }),
      ],
    });
  }),
  A = "Header_3d842ff",
  X = "Header_title_a2935114",
  F = "Header_info_e7e5cf7c",
  q = "Header_progress_2c5b28cb",
  K = "Header_accent_78fe2ee9",
  S = "Header_divider_e9b65048",
  J = "Header_shields_ae11a84e",
  Y = "Header_shieldsCount_eb5f7f96",
  G = "Header_shieldIcon_78471502",
  Q = l.resolve("strings"),
  U = p(function () {
    const { model: e } = $(),
      s = e.challengeName.get(),
      a = e.completedMissions.get(),
      t = e.totalMissions.get(),
      i = e.remainingAttempts.get(),
      r = f(e.challengeID.get(), "active", 24);
    return (0, T.jsxs)("div", {
      className: A,
      children: [
        (0, T.jsx)("div", {
          className: X,
          children: (0, T.jsx)(x, {
            text: Q.readOrEmpty(
              "user_missions.challenge_missions.entrypoint.tooltip.challengeTitle",
            ),
            params: { challengeName: s },
          }),
        }),
        (0, T.jsxs)("div", {
          className: F,
          children: [
            (0, T.jsx)("div", {
              className: q,
              children: (0, T.jsx)(x, {
                text: Q.readOrEmpty("user_missions.hub.challenge_missions.missionsCount"),
                params: {
                  currentMissions: (0, T.jsx)("span", { className: K, children: a }),
                  totalMissions: t,
                },
              }),
            }),
            (0, T.jsx)("div", { className: S }),
            (0, T.jsxs)("div", {
              className: J,
              children: [
                (0, T.jsx)("span", { className: Y, children: i }),
                (0, T.jsx)("div", { className: G, style: r }),
              ],
            }),
          ],
        }),
      ],
    });
  }),
  V = "ConditionItem_a08966eb",
  W = "ConditionItem_icon_3b7a4890",
  Z = "ConditionItem_conditionBg_e5e2cf8e",
  ee = "ConditionItem_text_5a72400a",
  se = "ConditionItem_description_a047788c",
  ae = l.resolve("images"),
  te = ({ condition: e }) => {
    const { iconKey: s, descrData: a } = e,
      { breakpoint: t } = j(),
      i = t.weight >= o.large.weight ? 4 : 3,
      r = `userMissions.challenges.missionIcons.c_80.${s}`,
      n =
        ae.readOrEmpty(r, "silent") ||
        ae.readOrEmpty("userMissions.challenges.missionIcons.c_80.folder");
    return (0, T.jsxs)("div", {
      className: V,
      children: [
        (0, T.jsx)("div", {
          className: W,
          children: (0, T.jsx)("div", { className: Z, style: { backgroundImage: `url(${n})` } }),
        }),
        (0, T.jsx)("div", {
          className: ee,
          children: (0, T.jsx)(_, { text: `${a}`, lines: i, className: se }),
        }),
      ],
    });
  },
  ie = "ConditionsList_ee6c89f3",
  re = "ConditionsList_condition_726a545",
  ne = p(function () {
    const { model: e } = $(),
      s = e.conditions.get();
    return (0, T.jsx)("div", {
      className: ie,
      children: g(s.items, (e, a, t) =>
        (0, T.jsxs)(
          "div",
          {
            className: re,
            children: [
              (0, T.jsx)(te, { condition: e }),
              a < t.length - 1 && (0, T.jsx)(k, { type: s.conditionType, isTooltip: !0 }),
            ],
          },
          e.iconKey || a,
        ),
      ),
    });
  }),
  le = "customization";
var ce = "Overlay_7ff640ef",
  oe = l.resolve("images");
function de({ size: e, special: s, className: a }) {
  return (0, T.jsx)("div", {
    className: t(ce, a),
    style: { backgroundImage: `url(${oe.readOrEmpty(`quests.bonuses.${e}.${c(s)}_overlay`)})` },
  });
}
var me = "RewardImage_98da984",
  _e = "RewardImage_count_971e488d";
function ue({ showCounter: e, count: s, image: a, className: i = "" }) {
  return (0, T.jsx)("div", {
    className: t(me, i),
    style: { backgroundImage: `url(${a})` },
    children:
      e &&
      (0, T.jsx)(x, {
        text: R.strings.user_missions.hub.challenge_missions.reward.multi(),
        className: _e,
        params: { count: s },
      }),
  });
}
var ge = "RewardName_text_79eb0561";
function xe({ reward: e, className: s = "" }) {
  const { label: a } = e;
  return (0, T.jsx)(x, { className: t(ge, s), text: w(a), upgradeLegacy: !0 });
}
var je = {
    base: "RewardsList_397c9761",
    divider: "RewardsList_divider_78e650ae",
    rewardsContainer: "RewardsList_rewardsContainer_aebf6314",
    reward: "RewardsList_reward_ac2ccaa7",
    rewardImage__counter: "RewardsList_rewardImage__counter_be4a503f",
    rewardImage: "RewardsList_rewardImage_353bd5f0",
    overlay: "RewardsList_overlay_3f25e670",
    label: "RewardsList_label_b98ce7b5",
    label__credits: "RewardsList_label__credits_fc72d779",
    label__gold: "RewardsList_label__gold_6d38ffaa",
    label__freeXP: "RewardsList_label__freeXP_175e2503",
    label__crystal: "RewardsList_label__crystal_ad6e788d",
    label__tankXP: "RewardsList_label__tankXP_2ee96a57",
  },
  he = p(function () {
    const { model: e } = $(),
      s = e.bonuses.get(),
      a = u(s),
      i = (function (e) {
        const s = e.filter((e) => e.name === le),
          a = e.filter((e) => e.name !== le),
          t = [];
        return (s.length > 0 && s[0] && t.push(s[0]), t.push(...a), t.slice(0, 5));
      })(a);
    return (0, T.jsxs)("div", {
      className: je.base,
      children: [
        (0, T.jsx)("div", { className: je.divider }),
        (0, T.jsx)("div", {
          className: je.rewardsContainer,
          children: i.map((e, s) => {
            const i = C.includes(e.name ?? ""),
              r = (function (e, s) {
                const a = s.filter((e) => e.name === le).length;
                return "customization" === e.name && a > 1 ? a : (e.count ?? 0);
              })(e, a),
              n = r > 1 && !i,
              l = e.overlayType;
            return (0, T.jsxs)(
              "div",
              {
                className: je.reward,
                children: [
                  (0, T.jsx)(ue, {
                    showCounter: n,
                    count: r,
                    image: y(e, I.Big),
                    className: t(je.rewardImage, n && je.rewardImage__counter),
                  }),
                  l && (0, T.jsx)(de, { special: l, size: I.Small, className: je.overlay }),
                  i &&
                    (0, T.jsx)(xe, { reward: e, className: t(je.label, je[`label__${e.name}`]) }),
                ],
              },
              `${e.id}__${s}`,
            );
          }),
        }),
      ],
    });
  }),
  pe = "Mission_1a8e8c9";
function ve() {
  return (0, T.jsxs)("div", { className: pe, children: [(0, T.jsx)(ne, {}), (0, T.jsx)(he, {})] });
}
var be = "TimerBlock_divider_c31a7a65",
  fe = "TimerBlock_fbeff754",
  Ne = "TimerBlock_timerText_66570163",
  we = l.resolve("strings"),
  ye = p(function () {
    const { model: e } = $(),
      s = e.time.get();
    return (0, T.jsxs)(T.Fragment, {
      children: [
        (0, T.jsx)("div", { className: be }),
        (0, T.jsx)("div", {
          className: fe,
          children: (0, T.jsx)(x, {
            text: we.readOrEmpty("user_missions.hub.challenge_missions.header.timer.text"),
            params: { timer: (0, T.jsx)(m, { size: r.x24x24, type: n.accent, start: s }, s) },
            className: Ne,
            upgradeLegacy: !0,
          }),
        }),
      ],
    });
  }),
  Ie = "App_b3d5c0d8",
  ke = "active",
  Ce = "default",
  Le = p(function () {
    const { model: e } = $(),
      s = e.time.get() > 0,
      a = e.conditions.get(),
      t =
        (e.isActive.get() ? ke : Ce) === ke
          ? (0, T.jsxs)(T.Fragment, {
              children: [(0, T.jsx)(U, {}), a && (0, T.jsx)(ve, {}), s && (0, T.jsx)(ye, {})],
            })
          : (0, T.jsx)(z, {});
    return (0, T.jsx)("div", { className: Ie, children: t });
  });
d(
  (0, T.jsx)(v, {
    children: (0, T.jsx)(L, {
      children: (0, T.jsx)(s, {
        children: (0, T.jsx)(s.Decorator, { children: (0, T.jsx)(Le, {}) }),
      }),
    }),
  }),
);
