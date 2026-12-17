import { r as e } from "./rolldown-runtime.js";
import {
  $t as s,
  An as a,
  C as t,
  Ct as n,
  Dn as i,
  Et as r,
  G as l,
  Gt as c,
  I as o,
  J as d,
  Jt as m,
  K as _,
  Kt as u,
  Lt as h,
  M as g,
  Mt as b,
  N as p,
  Nt as f,
  On as v,
  Ot as x,
  P as j,
  Pn as N,
  Q as y,
  Qt as w,
  S as I,
  T as C,
  U as k,
  V as S,
  W as T,
  X as D,
  Y as E,
  Yt as P,
  Z as M,
  Zt as B,
  _n as A,
  a as $,
  an as O,
  at as L,
  c as z,
  en as H,
  f as V,
  ft as W,
  i as K,
  j as q,
  kt as F,
  ln as Y,
  mn as X,
  mt as G,
  n as U,
  nn as J,
  o as Q,
  on as Z,
  ot as ee,
  pn as se,
  pt as ae,
  q as te,
  qt as ne,
  r as ie,
  rn as re,
  s as le,
  t as ce,
  tn as oe,
  vt as de,
  w as me,
  x as _e,
} from "./lib.js";
import { n as ue, r as he, t as ge } from "./challenge_asset.js";
import { i as be, r as pe, t as fe } from "./get_reward_image.js";
import { t as ve } from "./condition_separator.js";
var xe = { tension: 800, friction: 40 },
  je = {
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    leave: { opacity: 0, transform: "translateY(0px)" },
  },
  Ne = e(v(), 1),
  ye = (e, s, a) => {
    const t = (0, Ne.useRef)(!1);
    return f({
      from: "left" === e ? { transform: "translateX(-100%)" } : { transform: "translateY(100%)" },
      to: { transform: "translate(0%, 0%)" },
      config: xe,
      immediate: t.current,
      onRest: () => {
        t.current || ((t.current = !0), s?.());
      },
      onStart: () => {
        a?.();
      },
    });
  },
  we = "active",
  Ie = "new",
  Ce = "normal",
  ke = ["gold", "credits", "freeXP", "crystal", "equipCoin", "bptaler"],
  Re = "style_2d",
  Se = "style_3d",
  Te = "crew_member",
  De = "vehicle",
  Ee = "attachments_set",
  Pe = "improved_equipment",
  Me = "currencies",
  Be = "premium_plus",
  Ae = "gui_vehicle_menu_open",
  $e = "minimize",
  Oe = "bp_unlock_big",
  Le = "dt_locked_reset_button",
  ze = (function (e) {
    return (
      (e.INACTIVE = "inactive"),
      (e.ACTIVE = "active"),
      (e.FAILED = "failed"),
      (e.COMPLETED = "completed"),
      e
    );
  })({}),
  [He, Ve] = n()(
    ({ observableModel: e }) => {
      const a = {
          ...e.primitives(["enabled", "selectedChallengeID"]),
          root: e.object(),
          challengesPacks: e.arrayClone("challengesPacks"),
          viewedChallenges: H.set([]),
          scrollTargetID: H.box(null),
          shouldScrollToActive: H.box(!1),
        },
        t = s(() => {
          const e = a.challengesPacks.get();
          return e
            ? Z(e, (e) => ({
                complexity: e.complexity,
                challenges: Z(e.challenges, (e) => {
                  const s = e.challengeID;
                  return a.viewedChallenges.has(s) ? { ...e, isNew: !1 } : e;
                }),
              }))
            : [];
        }),
        n = s(() => {
          const e = new Map();
          return (
            t.get().forEach((s) => {
              s.challenges.forEach((s) => {
                e.set(s.challengeID, s);
              });
            }),
            e
          );
        });
      oe(
        () => a.root.get().activeChallengeID,
        w((e) => {
          a.shouldScrollToActive.get() &&
            e &&
            (a.scrollTargetID.set(e), a.shouldScrollToActive.set(!1));
        }),
      );
      const i = (e) => n.get().get(e),
        r = w((e) => {
          a.scrollTargetID.set(e);
        }),
        l = w(() => {
          a.shouldScrollToActive.set(!0);
        });
      return {
        ...a,
        setScrollTarget: r,
        enableScrollToActive: l,
        computes: {
          challenges: t,
          challengesById: n,
          getChallengesByComplexity: (e) =>
            s(() => t.get().find((s) => s.complexity === e)?.challenges || []),
          getChallengeByID: i,
          getCardStatus: (e) =>
            s(() => {
              const s = i(e);
              if (s) return s.state === ze.ACTIVE ? we : s.isNew ? Ie : Ce;
            }),
          getMissionState: (e, t) =>
            s(() => {
              const s = i(e),
                n = t === s?.completedMissions,
                r = n && a.root.get().activeChallengeID === a.selectedChallengeID.get();
              return t < s?.completedMissions
                ? "done"
                : n && s?.remainingAttempts < 1
                  ? "failed"
                  : r
                    ? "active"
                    : "locked";
            }),
        },
      };
    },
    ({ externalModel: e, model: s }) => {
      const a = e.createCallback(
          w((e) => (s.viewedChallenges.add(e), { selectedChallengeID: e })),
          "onSelectChallenge",
        ),
        t = e.createCallback((e, s = !1) => ({ action: e, isFree: s }), "onAction");
      return {
        selectChallenge: a,
        onAction: t,
        handleAction: (e, n = 0) => {
          if ("to_active_challenge" === e) {
            const { activeChallengeID: e } = s.root.get();
            return (s.setScrollTarget(e), a(e));
          }
          return "restart" === e || "activate" === e
            ? (s.enableScrollToActive(), t(e, n > 0))
            : t(e);
        },
        openPreview: e.createCallback((e) => e, "openPreview"),
      };
    },
  ),
  We = (e, s = 0, a) =>
    f({ from: je.from, to: e ? je.to : je.from, config: xe, delay: e ? s : 0, onRest: a }),
  Ke = (e, s, a, t) => {
    const n = s === e.completedMissions,
      i = n && a === t,
      r = s < e.completedMissions,
      l = n && e.remainingAttempts < 1;
    return r ? "done" : l ? "failed" : i ? "active" : "locked";
  },
  qe = { tension: 400, friction: 60, duration: 1e3 },
  Fe = (e, s) =>
    e.bonusType === s.bonusType && e.label === s.label && e.id === s.id && e.name === s.name,
  Ye = "ActiveLabel_e577414e",
  Xe = e(m(), 1),
  Ge = N.resolve("strings"),
  Ue = ({ className: e }) =>
    (0, Xe.jsx)("div", {
      className: i(Ye, e),
      children: Ge.readOrEmpty("user_missions.hub.challenge_missions.card.activeLabel"),
    }),
  Je = "PreviewableReward_5e9e4c84",
  Qe = "PreviewableReward_name_a3e59465",
  Ze = "PreviewableReward_label_62ca7a49",
  es = "PreviewableReward_iconPosition_9043e7b9",
  ss = "PreviewableReward_icon_7cb83516",
  as = N.resolve("strings"),
  ts = ({ kingReward: e, openPreview: s, labelKey: a, className: t, classNames: n }) => {
    const r = as.readOrEmpty(`user_missions.hub.challenge_missions.reward.${a}`);
    return (0, Xe.jsxs)("div", {
      className: i(Je, t),
      children: [
        (0, Xe.jsx)(le, {
          type: "preview",
          size: "normal",
          onClick: () => {
            s({
              bonusType: e.bonusType,
              bonusId: e.id,
              styleID: e.styleID,
              attachmentsToken: e.value,
            });
          },
          className: es,
          classNames: { icon: ss },
        }),
        e.label &&
          (0, Xe.jsx)(me, {
            classMix: i(Qe, n?.name),
            text:
              "attachmentsTitle" !== a
                ? e.label
                : as.readOrEmpty(`quests.bonusName.attachments_set.${e.icon}`, "silent") ||
                  as.readOrEmpty("quests.bonusName.attachments_set.default"),
          }),
        (0, Xe.jsx)("div", { className: i(Ze, n?.label), children: r }),
      ],
    });
  },
  ns = "AttachmentSet_name_ed624d0c",
  is = {
    base: "CurrenciesDescription_5a5f9bec",
    count: "CurrenciesDescription_count_2d00f3a7",
    count__credits: "CurrenciesDescription_count__credits_15e8d585",
    count__gold: "CurrenciesDescription_count__gold_95cfe941",
    count__freeXP: "CurrenciesDescription_count__freeXP_6eb2bc2d",
    count__crystal: "CurrenciesDescription_count__crystal_3b6d7fb5",
    count__tankXP: "CurrenciesDescription_count__tankXP_532fa33a",
    name: "CurrenciesDescription_name_6d26e764",
  },
  rs = N.resolve("strings"),
  ls = "DefaultReward_1679266a",
  cs = "DefaultReward_name_9915040a",
  os = "DefaultReward_label_7e8d7400",
  ds = ({ kingReward: e }) => {
    const { label: s, description: a } = e;
    return (0, Xe.jsxs)("div", {
      className: ls,
      children: [
        (0, Xe.jsx)(ee, { className: cs, text: s }),
        (0, Xe.jsx)("div", { className: os, children: a }),
      ],
    });
  },
  ms = "ImprovedEquipment_4bafe1ca",
  _s = "ImprovedEquipment_name_3ad02c56",
  us = "ImprovedEquipment_label_a7a4323c",
  hs = R.strings.user_missions.hub.challenge_missions.reward,
  gs = "PremiumDescription_941c8171",
  bs = "PremiumDescription_title_6ebd475c",
  ps = "PremiumDescription_description_c89184d2",
  fs = N.resolve("strings"),
  vs = ({ kingReward: e, openPreview: s }) =>
    (0, Xe.jsx)(ts, {
      kingReward: e,
      openPreview: s,
      labelKey: e.bonusType === Se ? "style3DTitle" : "style2DTitle",
    }),
  xs = "TankmanDescription_fb7e0eff",
  js = "TankmanDescription_name_ff60c953",
  Ns = "TankmanDescription_label_3f65b2da",
  ys = R.strings.user_missions.hub.challenge_missions.reward,
  ws = (e) => {
    switch (e) {
      case Q.heavyTank:
        return Q.heavyTank;
      case Q.lightTank:
        return Q.lightTank;
      case Q.mediumTank:
        return Q.mediumTank;
      case Q.SPG:
        return Q.SPG;
      default:
        return Q["AT-SPG"];
    }
  },
  Is = ({ kingReward: e, classNames: s, vehicleTypeIconSize: a = $.x48x48 }) => {
    const { isInHangar: t, vehicleShortName: n, type: i, level: r, isElite: l } = e;
    return (0, Xe.jsx)("div", {
      className: s?.base,
      children: (0, Xe.jsxs)(K, {
        children: [
          (0, Xe.jsx)(K.Level, { className: s?.level, value: r, numberType: z.numberTypes.roman }),
          (0, Xe.jsx)(K.Type, { className: s?.typeIcon, type: ws(i), premium: l, size: a }),
          (0, Xe.jsx)(K.Name, { className: s?.name, children: n }),
          t && (0, Xe.jsx)("div", { className: s?.vehicleInHangar }),
        ],
      }),
    });
  },
  Cs = "VehicleDescription_229a36fc",
  ks = "VehicleDescription_namePosition_3eb3146b",
  Rs = "VehicleDescription_name_79570ca1",
  Ss = "VehicleDescription_vehicleCaption_f2842983",
  Ts = "VehicleDescription_vehicleInHangar_37261f1",
  Ds = "VehicleDescription_iconPosition_460dc8ce",
  Es = "VehicleDescription_icon_7bb8a458",
  Ps = R.strings.user_missions.hub.challenge_missions.reward,
  Ms = {
    [Te]: ({ kingReward: e }) => {
      const { label: s } = e;
      return (0, Xe.jsxs)("div", {
        className: xs,
        children: [
          (0, Xe.jsx)("div", { className: js, children: s }),
          (0, Xe.jsx)("div", { className: Ns, children: ys.tankmanTitle() }),
        ],
      });
    },
    [De]: ({ kingReward: e, openPreview: s }) =>
      (0, Xe.jsxs)("div", {
        className: Cs,
        children: [
          (0, Xe.jsx)(le, {
            type: "preview",
            size: "normal",
            onClick: () => {
              s({
                bonusType: e.bonusType,
                bonusId: e.id,
                styleID: e.styleID,
                attachmentsToken: e.value,
              });
            },
            className: Ds,
            classNames: { icon: Es },
          }),
          (0, Xe.jsx)(Is, {
            kingReward: e,
            classNames: { base: ks, name: Rs, level: Rs, vehicleInHangar: Ts },
          }),
          (0, Xe.jsx)("div", { className: Ss, children: Ps.vehicleTitle() }),
        ],
      }),
    [Re]: vs,
    [Se]: vs,
    [Ee]: ({ kingReward: e, openPreview: s }) =>
      (0, Xe.jsx)(ts, {
        kingReward: e,
        openPreview: s,
        labelKey: "attachmentsTitle",
        classNames: { name: ns },
      }),
    [Pe]: ({ kingReward: e }) => {
      const { label: s } = e;
      return (0, Xe.jsxs)("div", {
        className: ms,
        children: [
          (0, Xe.jsx)(ee, { className: _s, text: s }),
          (0, Xe.jsx)("div", { className: us, children: hs.improvedEquipment() }),
        ],
      });
    },
    [Me]: ({ kingReward: e }) => {
      const s = e.bonusType ?? "",
        t = Number(e.value ?? 0);
      return (0, Xe.jsxs)("div", {
        className: is.base,
        children: [
          (0, Xe.jsx)(ee, {
            className: i(is.count, is[`count__${s}`]),
            text: a.formatNumber("integral", t),
          }),
          (0, Xe.jsx)("div", {
            className: is.name,
            children: rs.readOrEmpty(`quests.bonusName.${s}`),
          }),
        ],
      });
    },
    [Be]: ({ kingReward: e }) => {
      const { label: s } = e;
      return (0, Xe.jsxs)("div", {
        className: gs,
        children: [
          (0, Xe.jsx)(ee, {
            className: bs,
            text: fs.pluralOrEmpty("challenges.awards_view.reward.title.premium_plus", Number(s)),
            upgradeLegacy: !0,
            params: { day: s },
          }),
          (0, Xe.jsx)("div", {
            className: ps,
            children: fs.readOrEmpty("challenges.awards_view.reward.description.premium_plus"),
          }),
        ],
      });
    },
  },
  Bs = ({ kingRewardType: e, kingReward: s, openPreview: a }) => {
    const t = Ms[((e, s) => (s.name === Be ? Be : ke.includes(e) ? Me : e))(e, s)];
    return t
      ? (0, Xe.jsx)(t, { kingReward: s, openPreview: a })
      : (0, Xe.jsx)(ds, { kingReward: s });
  },
  As = N.resolve("aliases"),
  $s = "KingReward_ad0db18a",
  Os = "KingReward_background_944ce27a",
  Ls = "KingReward_content_e5feff31",
  zs = "KingReward_rewardImage_ad25ebc3",
  Hs = "KingReward_controls_d0dba1f9",
  Vs = "KingReward_overlay_f33628c4",
  Ws = "KingReward_count_a785a0ee",
  Ks = R.strings.user_missions.hub.challenge_missions.reward,
  qs = de(function ({ kingReward: e, missionId: s, className: a }) {
    const { model: t, controls: n } = Ve(),
      { selectedChallengeID: r } = t.root.get(),
      l = ue(ge.kingReward, r),
      { rewardImage: c, overlayImage: o } = ((e) => ({
        rewardImage: be(e, fe.S600x450),
        overlayImage: e.overlayType
          ? pe({ size: fe.S400x300, name: e.name, special: e.overlayType })
          : null,
      }))(e),
      d = ((e, s) =>
        F({
          resId: As.read((e) => e.user_missions.hub.challengeMissions.MainView("resId")),
          contentId: Number(e.tooltipContentId),
          args: { tooltipId: e.tooltipId, missionId: s },
        }))(e, s),
      { count: m } = e;
    return (0, Xe.jsxs)("div", {
      className: i($s, a),
      children: [
        (0, Xe.jsx)("div", { className: Os, style: { backgroundImage: `url(${l})` } }),
        (0, Xe.jsxs)("div", {
          className: Ls,
          children: [
            (0, Xe.jsx)("div", {
              className: zs,
              style: { backgroundImage: `url(${c})` },
              ...d,
              children:
                o && (0, Xe.jsx)("div", { className: Vs, style: { backgroundImage: `url(${o})` } }),
            }),
            (0, Xe.jsx)("div", {
              className: Hs,
              children: (0, Xe.jsx)(Bs, {
                kingRewardType: e.bonusType,
                kingReward: e,
                openPreview: n.openPreview,
              }),
            }),
            m > 1 && (0, Xe.jsx)(ee, { text: Ks.multi(), className: Ws, params: { count: m } }),
          ],
        }),
      ],
    });
  }),
  Fs = "ConditionItem_493eba0b",
  Ys = "ConditionItem_conditionIcon_3db9911b",
  Xs = "ConditionItem_conditionBg_c885d96f",
  Gs = "ConditionItem_conditionText_2f989dc8",
  Us = "ConditionItem_conditionTitle_a283e646",
  Js = "ConditionItem_conditionDescription_500fc72a",
  Qs = "ConditionItem_multiline_6e29776a",
  Zs = N.resolve("images"),
  ea = ({ condition: e }) => {
    const { iconKey: s, titleData: a, descrData: t } = e,
      { breakpoint: n } = ne(),
      i = n.weight >= P.large.weight,
      r = `userMissions.challenges.missionIcons.${i ? "c_128" : "c_80"}.${s}`,
      l = `userMissions.challenges.missionIcons.${i ? "c_128" : "c_80"}.folder`,
      c = Zs.readOrEmpty(r, "silent") || Zs.readOrEmpty(l);
    return (0, Xe.jsxs)("div", {
      className: Fs,
      children: [
        (0, Xe.jsx)("div", {
          className: Ys,
          children: (0, Xe.jsx)("div", { className: Xs, style: { backgroundImage: `url(${c})` } }),
        }),
        (0, Xe.jsxs)("div", {
          className: Gs,
          children: [
            (0, Xe.jsx)("div", { className: Us, children: a }),
            (0, Xe.jsx)(o, { text: `${t}`, classNames: { base: Qs, text: Js }, upgradeLegacy: !0 }),
          ],
        }),
      ],
    });
  },
  sa = {
    base: "ConditionsList_77f64f73",
    base__locked: "ConditionsList_base__locked_2b33f65e",
    condition: "ConditionsList_condition_1282d07b",
  },
  aa = ({ mission: e, state: s }) =>
    (0, Xe.jsx)("div", {
      className: i(sa.base, sa[`base__${s}`]),
      children: Z(e.postBattleCondition.items, (s, a, t) =>
        (0, Xe.jsxs)(
          "div",
          {
            className: sa.condition,
            children: [
              (0, Xe.jsx)(ea, { condition: s }),
              a < t.length - 1 && (0, Xe.jsx)(ve, { type: e.postBattleCondition.conditionType }),
            ],
          },
          `${a}`,
        ),
      ),
    }),
  ta = "Overlay_7ff640ef",
  na = N.resolve("images");
var ia = "RewardImage_5b6b980",
  ra = "RewardImage_count_21fdceb9";
var la = "RewardName_text_debdee3b";
var ca = "Reward_cd75c111",
  oa = N.resolve("aliases"),
  da = (0, Ne.forwardRef)(function (
    { reward: e, missionId: s, className: a = "", disabledRewardTooltip: t = !1, ...n },
    r,
  ) {
    const { tooltipContentId: l, tooltipId: c } = e,
      o = F({
        resId: oa.read((e) => e.user_missions.hub.challengeMissions.MainView("resId")),
        contentId: Number(l),
        args: { tooltipId: c, missionId: s },
      });
    return (
      (0, Ne.useEffect)(() => {
        t &&
          se.tooltip.hide(
            oa.read((e) => e.user_missions.hub.challengeMissions.MainView("resId")),
            Number(l),
          );
      }, [t, l]),
      (0, Xe.jsx)("div", { ref: r, ...o, className: i(ca, a), children: n.children })
    );
  });
((da.Image = function ({ showCounter: e, count: s, image: a, className: t = "" }) {
  return (0, Xe.jsx)("div", {
    className: i(ia, t),
    style: { backgroundImage: `url(${a})` },
    children:
      e &&
      (0, Xe.jsx)(ee, {
        text: R.strings.user_missions.hub.challenge_missions.reward.multi(),
        className: ra,
        params: { count: s },
      }),
  });
}),
  (da.Name = function ({ reward: e, className: s = "" }) {
    const { label: t } = e;
    return (0, Xe.jsx)(ee, { className: i(la, s), text: a.formatNumber("integral", Number(t)) });
  }),
  (da.Overlay = function ({ size: e, special: s, className: a }) {
    return (0, Xe.jsx)("div", {
      className: i(ta, a),
      style: { backgroundImage: `url(${na.readOrEmpty(`quests.bonuses.${e}.${C(s)}_overlay`)})` },
    });
  }));
var ma = {
  base: "RewardBlock_38712af9",
  rewardImage: "RewardBlock_rewardImage_d907cdef",
  overlay: "RewardBlock_overlay_1d46d904",
  overlay__small: "RewardBlock_overlay__small_f679120f",
  overlay__big: "RewardBlock_overlay__big_35869797",
  label: "RewardBlock_label_788aa697",
  label__credits: "RewardBlock_label__credits_4efa2e49",
  label__gold: "RewardBlock_label__gold_f705d51a",
  label__freeXP: "RewardBlock_label__freeXP_6615ab1e",
  label__crystal: "RewardBlock_label__crystal_6dd6cc02",
  label__tankXP: "RewardBlock_label__tankXP_8b84c167",
};
function _a({ reward: e, missionId: s, className: a = "", disabledRewardTooltip: t = !1 }) {
  const n = e.count ?? 0,
    r = ke.includes(e.name ?? ""),
    l = n > 1 && !r,
    c = e.overlayType,
    o = u({ size: fe.Small }, { large: { size: fe.Big } });
  return (0, Xe.jsx)("div", {
    className: i(ma.base, a),
    children: (0, Xe.jsxs)(da, {
      reward: e,
      missionId: s,
      disabledRewardTooltip: t,
      children: [
        (0, Xe.jsxs)("div", {
          className: ma.rewardImage,
          children: [
            (0, Xe.jsx)(da.Image, { showCounter: l, count: n, image: be(e, fe.Big) }),
            c &&
              (0, Xe.jsx)(da.Overlay, {
                special: c,
                size: o.size,
                className: i(ma.overlay, ma[`overlay__${o.size}`]),
              }),
          ],
        }),
        r && (0, Xe.jsx)(da.Name, { reward: e, className: i(ma.label, ma[`label__${e.name}`]) }),
      ],
    }),
  });
}
var ua = "RewardsList_bd99d393",
  ha = "RewardsList_divider_1204c896",
  ga = "RewardsList_rewards_d4b0aa21",
  ba = ({ sortedRewards: e, missionId: s, disabledRewardTooltip: a = !1 }) =>
    (0, Xe.jsxs)("div", {
      className: ua,
      children: [
        e.length > 0 && (0, Xe.jsx)("div", { className: ha }),
        (0, Xe.jsx)("div", {
          className: ga,
          children: Z(e, (e, t) =>
            (0, Xe.jsx)(_a, { reward: e, missionId: s, disabledRewardTooltip: a }, `${t}_${e.id}`),
          ),
        }),
      ],
    }),
  pa = {
    base: "CardContent_e7b3309a",
    base__done: "CardContent_base__done_d9024844",
    overlay: "CardContent_overlay_cd50a956",
    activeLabel: "CardContent_activeLabel_adf2deb8",
    card: "CardContent_card_1c10a3c3",
    kingReward: "CardContent_kingReward_36e46b8",
  };
function fa({ mission: e, state: s, isLastCard: a, mainReward: t, disabledRewardTooltip: n = !1 }) {
  const r = e.bonuses,
    l = e.id,
    c = Y(a && t ? J(r, (e) => !Fe(e, t)) : r);
  return (0, Xe.jsxs)("div", {
    className: i(pa.base, pa[`base__${s}`]),
    children: [
      "active" === s && (0, Xe.jsx)(Ue, { className: pa.activeLabel }),
      (0, Xe.jsxs)("div", {
        className: pa.overlay,
        children: [
          (0, Xe.jsxs)("div", {
            className: pa.card,
            children: [
              (0, Xe.jsx)(aa, { mission: e, state: s }),
              (0, Xe.jsx)(ba, { sortedRewards: c, missionId: l, disabledRewardTooltip: n }),
            ],
          }),
          t &&
            a &&
            (0, Xe.jsx)("div", {
              className: pa.kingReward,
              children: (0, Xe.jsx)(qs, { kingReward: t, missionId: l }),
            }),
        ],
      }),
    ],
  });
}
var va = "MissionNumber_2f758a67",
  xa = "MissionNumber_missionNumber_560428d8",
  ja = "MissionNumber_missionNumber__active_10840043",
  Na = ({ number: e, active: s, className: a = "" }) =>
    (0, Xe.jsx)("div", {
      className: i(va, a),
      children: (0, Xe.jsx)("div", { className: i(xa, s && ja), children: e }),
    }),
  ya = "Content_fa80e432",
  wa = "Content_base__selected_da09528a";
function Ia({ children: e, selected: s }) {
  return (0, Xe.jsx)("div", { className: i(ya, s && wa), children: e });
}
var Ca = {
  disabled: "Slot_disabled_287eb554",
  base: "Slot_d5a6e7cd",
  base__done: "Slot_base__done_be1191df",
  content: "Slot_content_c4a2aafd",
  base__active: "Slot_base__active_71f19f5c",
  selected: "Slot_selected_c65825e6",
  selected__border: "Slot_selected__border_1228134",
};
function ka({ children: e, state: s, className: a, ...t }) {
  const n = "active" === s;
  return (0, Xe.jsx)("div", {
    ...t,
    className: i(Ca.base, Ca[`base__${s}`], a),
    children: (0, Xe.jsxs)("div", {
      className: Ca.content,
      children: [
        ("locked" === s || "failed" === s) && (0, Xe.jsx)("div", { className: Ca.disabled }),
        n && (0, Xe.jsx)("div", { className: i(Ca.selected, Ca.selected__border) }),
        (0, Xe.jsx)("div", { className: Ca.selected }),
        (0, Xe.jsx)(Ia, { selected: n, children: e }),
      ],
    }),
  });
}
var Ra = {
    base: "Status_684476cf",
    icon: "Status_icon_6c4af360",
    base__done: "Status_base__done_35b9a31c",
    base__locked: "Status_base__locked_35b9a31c",
    icon__disabled: "Status_icon__disabled_8a3e5587",
    line: "Status_line_324edf86",
    shadow: "Status_shadow_75136b3b",
    glowInner: "Status_glowInner_c9a2a44d",
    blur: "Status_blur_fe6f30fc",
    glowBig: "Status_glowBig_eec956d5",
  },
  Sa = "done",
  Ta = "locked",
  Da = ({ type: e, tooltipBodyText: s, disabled: a, className: t }) => {
    const n = x({ body: s });
    return (0, Xe.jsxs)("div", {
      className: i(Ra.base, Ra[`base__${e}`], t),
      children: [
        (0, Xe.jsx)("div", { className: Ra.glowBig }),
        (0, Xe.jsx)("div", { className: Ra.line }),
        (0, Xe.jsx)("div", { className: Ra.shadow }),
        (0, Xe.jsx)("div", { className: Ra.glowInner }),
        (0, Xe.jsx)("svg", {
          width: "42",
          height: "42",
          viewBox: "0 0 42 42",
          className: Ra.blur,
          children: (0, Xe.jsx)("g", {
            children: (0, Xe.jsx)("circle", { cx: "21", cy: "21", r: "3" }),
          }),
        }),
        (0, Xe.jsx)("div", { className: i(Ra.icon, a && Ra.icon__disabled), ...n }),
      ],
    });
  },
  Ea = {
    base: "Card_52e1a4f9",
    missionNumber: "Card_missionNumber_e5ee23b0",
    base__locked: "Card_base__locked_f4c22d1c",
    base__failed: "Card_base__failed_f4c22d1c",
    base__done: "Card_base__done_f4c22d1c",
    base__active: "Card_base__active_f4c22d1c",
    slot: "Card_slot_6fc1552c",
    slot__wideCard: "Card_slot__wideCard_b14825c3",
    status: "Card_status_ee4f9e1d",
    shimmerContainer: "Card_shimmerContainer_6c3e43d7",
    shimmer: "Card_shimmer_5d9bc25a",
  },
  Pa = N.resolve("strings"),
  Ma = "user_missions.tooltip.hub.card";
function Ba({
  mission: e,
  missionNumber: s,
  state: a,
  mainReward: t,
  isLastCard: n,
  className: r,
  disabledRewardTooltip: l = !1,
}) {
  const c = ((e) => {
      const [s, a] = f(() => ({
        from: { transform: "skewY(-20deg) translateY(-100%)" },
        to: { transform: "skewY(-20deg) translateY(-100%)" },
        config: qe,
      }));
      return (
        (0, Ne.useEffect)(() => {
          "active" === e &&
            a.start({
              from: { transform: "skewY(-20deg) translateY(-100%)" },
              to: { transform: "skewY(-20deg) translateY(100%)" },
              delay: 1e3,
            });
        }, [e, a]),
        s
      );
    })(a),
    o = (0, Ne.useRef)(a),
    d = ((e) =>
      "done" === e
        ? Pa.readOrEmpty(`${Ma}.completed`)
        : "locked" === e
          ? Pa.readOrEmpty(`${Ma}.disabled`)
          : "")(a),
    m = ((e) => ("done" === e ? Sa : "active" !== e ? Ta : void 0))(a),
    _ = ((e) => "active" === e || "failed" === e)(a),
    u = ((e) => "done" === e || "locked" === e)(a);
  return (
    (0, Ne.useEffect)(() => {
      const e = o.current;
      ("active" === a && "active" !== e && X.sound(Oe),
        "failed" === a && "failed" !== e && X.sound(Le),
        (o.current = a));
    }, [a]),
    (0, Xe.jsx)("div", {
      className: i(Ea.base, Ea[`base__${a}`], r),
      children: (0, Xe.jsxs)(ka, {
        state: a,
        className: i(Ea.slot, t && n && Ea.slot__wideCard),
        children: [
          "active" === a &&
            (0, Xe.jsx)("div", {
              className: Ea.shimmerContainer,
              children: (0, Xe.jsx)(b.div, { style: c, className: Ea.shimmer }),
            }),
          (0, Xe.jsx)(Na, { number: s, active: _, className: Ea.missionNumber }),
          (0, Xe.jsx)(fa, {
            mission: e,
            state: a,
            isLastCard: n,
            mainReward: t,
            disabledRewardTooltip: l,
          }),
          m &&
            (0, Xe.jsx)("div", {
              className: Ea.status,
              children: (0, Xe.jsx)(Da, { type: m, disabled: !u || l, tooltipBodyText: d }),
            }),
        ],
      }),
    })
  );
}
var Aa = "ReplayBlock_4b4cbc0b",
  $a = "ReplayBlock_infoBlock_f3445bd4",
  Oa = "ReplayBlock_text_dbfcc0fa",
  La = "ReplayBlock_currentNumber_d6ce45cb",
  za = "ReplayBlock_currentNumber__complete_d0a4bd99",
  Ha = "ReplayBlock_completedText_b0e0a907",
  Va = "ReplayBlock_infoIcon_d1694385",
  Wa = N.resolve("strings"),
  Ka = "user_missions.hub.challenge_missions";
function qa({ selectedChallenge: e, className: s = "" }) {
  const a = e.allowedCompletions,
    t = e.completions,
    n = x({
      header: Wa.readOrEmpty("user_missions.tooltip.hub.replay.header"),
      body: Wa.readOrEmpty("user_missions.tooltip.hub.replay.body"),
    });
  return (0, Xe.jsx)("div", {
    className: i(Aa, s),
    children: (0, Xe.jsxs)("div", {
      className: $a,
      ...n,
      children: [
        (0, Xe.jsx)("div", {
          className: Oa,
          children: (0, Xe.jsx)(me, {
            text: Wa.readOrEmpty(`${Ka}.header.numberTemplate`),
            binding: {
              currentNumber: (0, Xe.jsx)("span", { className: i(La, a === t && za), children: t }),
              commonNumber: (0, Xe.jsx)("span", { children: a }),
            },
          }),
        }),
        (0, Xe.jsx)("div", { className: Ha, children: Wa.readOrEmpty(`${Ka}.replay.completed`) }),
        (0, Xe.jsx)("div", { className: Va }),
      ],
    }),
  });
}
var Fa = "CardsList_cardsWrapper_6c2823cb",
  Ya = "CardsList_cardsWrapper__inactive_87faefde",
  Xa = "CardsList_questCard_4309168",
  Ga = "CardsList_questCard__last_a714fc36",
  Ua = "CardsList_additionalMargin_ffdbf123",
  Ja = ({
    dragging: e,
    selectedChallenge: s,
    missions: a,
    activeChallengeID: t,
    selectedChallengeID: n,
    mainReward: r,
    cardsRef: l,
    replayRef: c,
  }) => {
    const [o, d] = (0, Ne.useState)(!1);
    return (0, Xe.jsxs)("div", {
      className: i(Fa, e && Ya),
      ref: l,
      onMouseDown: () => d(!0),
      onMouseUp: () => d(!1),
      onMouseLeave: () => d(!1),
      children: [
        Z(a, (l, c, d) =>
          (0, Xe.jsx)(
            Ba,
            {
              disabledRewardTooltip: e || o,
              missionNumber: c + 1,
              mission: l,
              className: i(Xa, c === a.length - 1 && Ga),
              state: Ke(s, c, t, n),
              mainReward: r,
              isLastCard: c === d.length - 1,
            },
            `${l.id}_${c}`,
          ),
        ),
        (0, Xe.jsx)("div", {
          ref: c,
          children:
            s.allowedCompletions > 1
              ? (0, Xe.jsx)(qa, { selectedChallenge: s })
              : (0, Xe.jsx)("div", { className: Ua }),
        }),
      ],
    });
  },
  Qa = {
    kingReward: "StickyKingReward_kingReward_784e7ea7",
    kingReward__active: "StickyKingReward_kingReward__active_e3d84edb",
    kingReward__failed: "StickyKingReward_kingReward__failed_9232f04b",
    lip: "StickyKingReward_lip_fa4cc4ea",
  },
  Za = ({ state: e, kingRewardRef: s, kingReward: a, missionId: t }) =>
    (0, Xe.jsxs)("div", {
      className: i(Qa.kingReward, Qa[`kingReward__${e}`]),
      ref: s,
      children: [
        (0, Xe.jsx)("div", { className: Qa.lip }),
        (0, Xe.jsx)(qs, { kingReward: a, missionId: t }),
      ],
    }),
  et = "left",
  st = "right",
  at = "both",
  tt = "none",
  nt = {
    base: "CardsContent_5a377872",
    mask: "CardsContent_mask_af240217",
    mask__both: "CardsContent_mask__both_e9f58edc",
    mask__left: "CardsContent_mask__left_cc482a2a",
    mask__right: "CardsContent_mask__right_933e7016",
    maskReward: "CardsContent_maskReward_78f7ce87",
    scrollWrapper: "CardsContent_scrollWrapper_e65fe5a6",
    scrollBar: "CardsContent_scrollBar_ddc6ce4b",
    kingReward: "CardsContent_kingReward_3201ccb6",
    kingReward__done: "CardsContent_kingReward__done_a3c56347",
  },
  it = de(function ({ selectedChallenge: e, enableAnimation: s = !1 }) {
    const { model: a } = Ve(),
      t = (0, Ne.useRef)(null),
      n = (0, Ne.useRef)(null),
      r = (0, Ne.useRef)(null),
      l = (0, Ne.useRef)(null),
      [c, o] = (0, Ne.useState)(!1),
      [m, _] = (0, Ne.useState)(!1),
      { api: u } = y(),
      { animationScroll: h, applyScroll: g } = u,
      { activeChallengeID: p } = a.root.get(),
      v = e?.challengeID,
      x = e?.missions,
      j = x ? O(x, x.length - 1) : void 0,
      N = ((e, s) => {
        const a = s ? O(s, 0) : void 0;
        if (a) return (e ? re(e.bonuses, (e) => Fe(e, a)) : void 0) ?? a;
      })(j, e?.mainReward),
      [w, I] = f(() => ({ maskStop: 100, isSticky: 0, config: { precision: 0.1 } })),
      C = d(u, te.horizontal, void 0, { gapBeforeStart: 5 }),
      [k, R] = M(u),
      S = (0, Ne.useCallback)(() => {
        if (!r.current || !e) return 0;
        const s = e.completedMissions,
          a = r.current.children[s] || t.current;
        return a ? a.offsetLeft - 40 : 0;
      }, [e]),
      T = We(s, 100, () => g(S())),
      P = (0, Ne.useCallback)(() => {
        const e = n.current,
          s = l.current;
        if (!e) return;
        if (!s) return void I.start({ maskStop: e.offsetWidth, isSticky: 1, immediate: !0 });
        const a = h.scrollPosition.get(),
          i = t.current,
          r = e.offsetWidth,
          c = s.offsetWidth,
          o = i?.offsetWidth || 0,
          [d, m] = u.getBounds();
        if (a < m - o) {
          const e = r - c;
          I.start({ maskStop: e, isSticky: 1, immediate: !0 });
        } else I.start({ maskStop: r, isSticky: 0, immediate: !0 });
      }, [h.scrollPosition, I, u]),
      A = (0, Ne.useCallback)(() => {
        (_(!0), P());
      }, [P]),
      $ = (0, Ne.useCallback)(() => {
        (P(), m && h.scrollPosition.idle && _(!1));
      }, [h.scrollPosition, P, m]);
    if (
      ((0, Ne.useEffect)(
        () => (
          B(() => {
            P();
          }),
          u.events.on("mouseWheel", A),
          u.events.on("change", $),
          u.events.on("resizeHandled", P),
          () => {
            (u.events.off("mouseWheel", A),
              u.events.off("change", $),
              u.events.off("resizeHandled", P));
          }
        ),
        [u, A, $, I, P],
      ),
      (0, Ne.useEffect)(() => {
        B(() => {
          "idle" === C.type && h.scrollPosition.idle && (_(!1), g(h.scrollPosition.get()));
        });
      }, [h.scrollPosition, g, C.type]),
      (0, Ne.useEffect)(() => o("dragging" === C.type), [C.type]),
      (0, Ne.useEffect)(
        () => (
          p === v && g(S()),
          u.events.on("resizeHandled", () => g(S())),
          () => {
            u.events.off("resizeHandled", () => g(S()));
          }
        ),
        [u, p, g, S, v],
      ),
      !e)
    )
      return null;
    const L = c || m;
    return (0, Xe.jsxs)(b.div, {
      style: T,
      className: nt.base,
      children: [
        (0, Xe.jsx)("div", {
          className: i(
            nt.mask,
            nt[`mask__${((z = k), (H = R), z || H ? (z ? (H ? tt : st) : et) : at)}`],
          ),
          ref: n,
          children: (0, Xe.jsx)(b.div, {
            className: nt.maskReward,
            style: {
              maskImage: w.maskStop.to(
                (e) => `linear-gradient(to right, #000 ${e}px, transparent ${e}px)`,
              ),
            },
            children: (0, Xe.jsx)(E, {
              classNames: { wrapper: nt.scrollWrapper },
              children:
                x &&
                v &&
                (0, Xe.jsx)(Ja, {
                  dragging: L,
                  selectedChallenge: e,
                  missions: x,
                  activeChallengeID: p,
                  selectedChallengeID: v,
                  mainReward: N,
                  cardsRef: r,
                  replayRef: t,
                }),
            }),
          }),
        }),
        N &&
          e &&
          j &&
          v &&
          x &&
          (0, Xe.jsx)(b.div, {
            className: i(
              nt.kingReward,
              "done" === Ke(e, x.length - 1, p, v) && nt.kingReward__done,
            ),
            style: { visibility: w.isSticky.to((e) => (1 === e ? "visible" : "hidden")) },
            children: (0, Xe.jsx)(Za, {
              state: Ke(e, x.length - 1, p, v),
              kingRewardRef: l,
              kingReward: N,
              missionId: j.id,
            }),
          }),
        (0, Xe.jsx)(D, { classNames: { base: nt.scrollBar } }),
      ],
    });
    var z, H;
  }),
  rt = "Badges_active_2b01effc",
  lt = "Badges_active__shown_962cc4d1",
  ct = "Badges_bubble_44df09e",
  ot = (0, Ne.memo)(function ({ status: e }) {
    const s = c(e) === we;
    return (0, Xe.jsxs)(Xe.Fragment, {
      children: [
        e === we &&
          (0, Xe.jsx)("div", {
            className: i(rt, s && lt),
            children: (0, Xe.jsx)(L, {
              path: "user_missions.hub.challenge_missions.missionsActive",
            }),
          }),
        e === Ie &&
          (0, Xe.jsx)(U.Root, {
            className: ct,
            children: (0, Xe.jsx)(U.Value, {
              size: "medium",
              value: R.strings.user_missions.hub.challenge_missions.new(),
            }),
          }),
      ],
    });
  }),
  dt = "Info_challengeName_7ddcece6",
  mt = "Info_settings_386b6846",
  _t = "Info_divider_5cd32879",
  ut = "Info_attempts_4f65ac9e",
  ht = "Info_attemptsIcon_4580b956",
  gt = "Info_completed_5702881a",
  bt = "Info_completedIcon_a3825991";
function pt({
  challengeID: e,
  challengeName: s,
  completed: a,
  formattedCount: t,
  remainingAttempts: n,
}) {
  const i = he(e, n > 0 ? "active" : "used", 24);
  return (0, Xe.jsxs)(Xe.Fragment, {
    children: [
      (0, Xe.jsx)("div", { className: dt, children: (0, Xe.jsx)(ce, { text: s }) }),
      (0, Xe.jsx)("div", {
        className: mt,
        children: a
          ? (0, Xe.jsxs)("div", {
              className: gt,
              children: [
                (0, Xe.jsx)("span", { className: bt }),
                (0, Xe.jsx)(L, { path: "user_missions.hub.challenge_missions.missionsCompleted" }),
              ],
            })
          : (0, Xe.jsxs)(Xe.Fragment, {
              children: [
                (0, Xe.jsx)("div", { children: t }),
                (0, Xe.jsx)("div", { className: _t }),
                (0, Xe.jsxs)("div", {
                  className: ut,
                  children: [n, (0, Xe.jsx)("span", { className: ht, style: i })],
                }),
              ],
            }),
      }),
    ],
  });
}
var ft = {
    base: "Content_fce2a30",
    background: "Content_background_b9b41a3",
    background__selected: "Content_background__selected_f0f8210c",
    pattern: "Content_pattern_80b99e79",
    pattern__easy: "Content_pattern__easy_15858571",
    pattern__medium: "Content_pattern__medium_8fccc978",
    pattern__hard: "Content_pattern__hard_fc4c8922",
    content: "Content_b6bbe7a6",
    timer: "Content_timer_6e8a2c03",
    accent: "Content_accent_9c27dd12",
  },
  vt = de(function ({ challengeID: e, complexity: s, selected: a }) {
    const { model: t } = Ve(),
      { breakpoint: n } = ne(),
      r = t.computes.getChallengeByID(e),
      l = t.computes.getCardStatus(e).get(),
      c = r?.completedMissions ?? 0,
      o = r?.totalMissions ?? 0,
      d = r?.type ?? "",
      m = r?.expireTime ?? 0,
      _ = r?.challengeName ?? "",
      u = r?.state,
      h = r?.remainingAttempts ?? 0,
      b = (0, Xe.jsx)(L, {
        path: "user_missions.hub.challenge_missions.missionsCount",
        params: {
          currentMissions: (0, Xe.jsx)("span", { className: ft.accent, children: c }),
          totalMissions: o,
        },
      }),
      f = ue(ge.cardBackground, e);
    return (0, Xe.jsxs)("div", {
      className: ft.base,
      children: [
        l && (0, Xe.jsx)(ot, { status: l }),
        (0, Xe.jsx)("div", {
          className: i(ft.background, a && ft.background__selected),
          style: { backgroundImage: `url(${f})` },
        }),
        (0, Xe.jsx)("div", { className: i(ft.pattern, d && ft[`pattern__${s}`]) }),
        r &&
          (0, Xe.jsxs)("div", {
            className: ft.content,
            children: [
              u !== ze.COMPLETED &&
                (0, Xe.jsx)(
                  q,
                  {
                    type: j.accent,
                    format: m > 86400 ? g.compact : g.default,
                    size: n.weight < P.extraLarge.weight ? p.x24x24 : p.x32x32,
                    className: ft.timer,
                    start: m,
                  },
                  m,
                ),
              (0, Xe.jsx)(pt, {
                challengeID: e,
                challengeName: _,
                completed: u === ze.COMPLETED,
                formattedCount: b,
                remainingAttempts: h,
              }),
            ],
          }),
      ],
    });
  }),
  xt = "Card_wrapper_96ab126",
  jt = "Card_f75461f4";
function Nt({ challengeID: e, isSelected: s, onSelect: a, complexity: t, className: n, ...i }) {
  return (0, Xe.jsx)("div", {
    ...i,
    children: (0, Xe.jsx)(V, {
      classNames: { wrapper: xt, card: jt },
      className: n,
      selected: s,
      active: s,
      onClick: () => a(e),
      children: (0, Xe.jsx)(vt, { challengeID: e, complexity: t, selected: s }),
    }),
  });
}
var yt = {
    base: "Header_7811c695",
    content: "Header_content_ae11a84e",
    complexityIcon: "Header_complexityIcon_e1dd4f6",
    complexityIcon__custom: "Header_complexityIcon__custom_71218629",
  },
  wt = N.resolve("strings"),
  It = N.resolve("images");
function Ct({ complexity: e, className: s }) {
  const a = x({
      body:
        "custom" === e
          ? wt.readOrEmpty("user_missions.hub.challenge_missions.complexity.tooltip.custom")
          : wt.readOrEmpty("user_missions.hub.challenge_missions.complexity.tooltip.body"),
    }),
    t = `userMissions.hub.challenge.complexity.${e}`;
  return (0, Xe.jsx)("div", {
    className: i(yt.base, s),
    children: (0, Xe.jsxs)("div", {
      className: yt.content,
      ...a,
      children: [
        (0, Xe.jsx)("div", {
          className: i(yt.complexityIcon, yt[`complexityIcon__${e}`]),
          style: { backgroundImage: `url(${It.readOrEmpty(t)})` },
        }),
        (0, Xe.jsx)(L, { path: `user_missions.hub.challenge_missions.complexity.${e}` }),
      ],
    }),
  });
}
var kt = "Complexity_card__selected_cd2a2f69",
  Rt = de(function ({ complexity: e }) {
    const { model: s, controls: a } = Ve(),
      { api: t } = l(),
      n = s.selectedChallengeID.get(),
      r = s.computes.getChallengesByComplexity(e).get(),
      c = (0, Ne.useCallback)(
        (e) => {
          a.selectChallenge(e);
          const s = document.querySelector(`[data-challenge-id="${e}"]`);
          if (!s) return;
          const [n, i] = t.getBounds(),
            r = t.animationScroll.scrollPosition.get(),
            l = t.getWrapperSize() ?? 0,
            c = ((e, s, a, t, n, i) => {
              const r = 0.03 * t,
                l = e + s,
                c = a + r;
              return e >= c && l <= a + t - r
                ? null
                : e < c
                  ? Math.max(n, e - r)
                  : Math.min(i, l - t + r);
            })(s.offsetTop, s.offsetHeight, r, l, n, i);
          null !== c && t.animationScroll.scrollPosition.start(c);
        },
        [t, a],
      );
    return (0, Xe.jsxs)(Xe.Fragment, {
      children: [
        (0, Xe.jsx)(Ct, { complexity: e }),
        Z(r, (s) => {
          const a = s.challengeID,
            t = n === a;
          return (0, Xe.jsx)(
            Nt,
            {
              className: i(t && kt),
              challengeID: a,
              isSelected: t,
              onSelect: c,
              complexity: e,
              "data-challenge-id": a,
            },
            a,
          );
        }),
      ],
    });
  }),
  St = "ChallengeList_eefb9f3f",
  Tt = "ChallengeList_verticalBar_9881b2c2",
  Dt = de(function () {
    const { model: e } = Ve(),
      s = e.computes.challenges.get(),
      { api: a } = l();
    ie(a);
    const t = e.scrollTargetID.get();
    return (
      (0, Ne.useEffect)(() => {
        if (!t) return;
        const s = document.querySelector(`[data-challenge-id="${t}"]`);
        if (s) {
          const [e, t] = a.getBounds(),
            n = a.animationScroll.scrollPosition.get(),
            i = a.getWrapperSize() ?? 0,
            r = ((e, s, a, t, n, i) => {
              if (e >= a && e + s <= a + t) return null;
              const r = e - t / 2 + s / 2;
              return Math.max(n, Math.min(i, r));
            })(s.offsetTop, s.offsetHeight, n, i, e, t);
          null !== r && a.animationScroll.scrollPosition.start(r, { immediate: !0 });
        }
        e.setScrollTarget(null);
      }, [t, e, a]),
      (0, Xe.jsxs)(Xe.Fragment, {
        children: [
          (0, Xe.jsx)(k, {
            children: Z(s, (e) =>
              e.challenges?.length
                ? (0, Xe.jsx)(Rt, { complexity: e.complexity }, `challenge__${e.complexity}`)
                : null,
            ),
          }),
          (0, Xe.jsx)(T, { classNames: { base: Tt } }),
        ],
      })
    );
  });
function Et({ isAnimating: e = !1 }) {
  return (0, Xe.jsx)("div", {
    className: St,
    style: { pointerEvents: e ? "none" : "auto", cursor: e ? "default" : "auto" },
    children: (0, Xe.jsx)(S, { children: (0, Xe.jsx)(Dt, {}) }),
  });
}
var Pt = {
    base: "ProgressInfo_8424c779",
    shields: "ProgressInfo_shields_16781924",
    shields__dimmed: "ProgressInfo_shields__dimmed_acbcf101",
    shield: "ProgressInfo_shield_16781924",
    shieldIcon: "ProgressInfo_shieldIcon_c22d095",
    shieldIcon__fault: "ProgressInfo_shieldIcon__fault_60b51f80",
    dashIcon: "ProgressInfo_dashIcon_fe02568c",
    attemptsText: "ProgressInfo_attemptsText_7e98713a",
    currentNumber: "ProgressInfo_currentNumber_54bf163d",
    restartBlock: "ProgressInfo_restartBlock_f649403c",
    remaining: "ProgressInfo_remaining_3c852f20",
  },
  Mt = N.resolve("aliases"),
  Bt = N.resolve("views"),
  At = Mt.read((e) => e.user_missions.hub.challengeMissions.MainView("resId")),
  $t = Bt.read((e) => e.mono.user_missions.tooltips.challenges_shields_tooltip("resId"));
function Ot({
  challengeID: e,
  attempts: s,
  remainingAttempts: a,
  isFailed: t,
  isCompleted: n,
  className: r = "",
}) {
  const l = F({ resId: At, contentId: $t, args: { challengeID: e } }),
    { shieldSize: c } = u(
      { shieldSize: 48 },
      { large: { shieldSize: 64 }, extraLarge: { shieldSize: 80 } },
    ),
    o = he(e, "active", c),
    d = he(e, "used", c);
  return (0, Xe.jsxs)("div", {
    className: i(Pt.base, r),
    children: [
      (0, Xe.jsx)("div", {
        className: i(Pt.shields, n && Pt.shields__dimmed),
        children: Array.from({ length: s }).map((e, n) => {
          const r = t || n > a - 1;
          return (0, Xe.jsxs)(
            "div",
            {
              className: Pt.shield,
              children: [
                (0, Xe.jsx)("div", {
                  ...l,
                  className: i(Pt.shieldIcon, r && Pt.shieldIcon__fault),
                  style: r ? d : o,
                }),
                n !== s - 1 && (0, Xe.jsx)("div", { className: Pt.dashIcon }),
              ],
            },
            n,
          );
        }),
      }),
      !n &&
        (0, Xe.jsxs)("div", {
          className: Pt.attemptsText,
          ...l,
          children: [
            (0, Xe.jsx)(me, {
              text: En.readOrEmpty("user_missions.hub.challenge_missions.header.numberTemplate"),
              binding: {
                currentNumber: (0, Xe.jsx)("span", { className: Pt.currentNumber, children: a }),
                commonNumber: (0, Xe.jsx)("span", { className: Pt.commonNumber, children: s }),
              },
            }),
            (0, Xe.jsx)(me, {
              text: En.readOrEmpty("user_missions.hub.challenge_missions.header.remaining"),
              classMix: Pt.remaining,
            }),
          ],
        }),
    ],
  });
}
var Lt = "RestartPrice_33839785",
  zt = "RestartPrice_multiplier_a8d3f008",
  Ht = "RestartPrice_multiplier__opacity_2c4332c7",
  Vt = "RestartPrice_restartIcon_5bfca1dc",
  Wt = "RestartPrice_restartIcon__opacity_83950c61",
  Kt = "RestartPrice_currency_4cba0a13",
  qt = "RestartPrice_currencyIcon_8a20d0ca",
  Ft = N.resolve("aliases"),
  Yt = N.resolve("views"),
  Xt = Ft.read((e) => e.user_missions.hub.challengeMissions.MainView("resId")),
  Gt = Yt.read((e) => e.mono.user_missions.tooltips.challenges_restart_tooltip("resId"));
function Ut({ challengeData: e, hasOpacity: s = !1 }) {
  const a = e.restartCost,
    t = e.currencyType,
    n = e.isEnoughMoney,
    r = e.remainingFreeRestarts,
    l = r > 0,
    c = F({ resId: Xt, contentId: Gt }),
    { breakpoint: o } = ne(),
    d = o.weight >= P.large.weight ? I.medium : I.small;
  return (0, Xe.jsxs)("div", {
    className: Lt,
    ...c,
    children: [
      (0, Xe.jsx)("div", { className: i(Vt, s && Wt) }),
      l
        ? (0, Xe.jsx)(me, {
            text: En.readOrEmpty(`${Pn}.multiplier`),
            binding: { count: r },
            classMix: i(zt, s && Ht),
          })
        : (0, Xe.jsx)(_e, {
            size: d,
            type: t,
            enough: !l && n,
            reverse: !0,
            classNames: { base: Kt, icon: qt },
            children: a,
          }),
    ],
  });
}
var Jt = "RestartAction_6898d409",
  Qt = "RestartAction_button_3a224126",
  Zt = "RestartAction_info_6898d409",
  en = "RestartAction_text_2929e8aa",
  sn = "RestartAction_infoIcon_6c17b18",
  an = N.resolve("aliases"),
  tn = N.resolve("views"),
  nn = an.read((e) => e.user_missions.hub.challengeMissions.MainView("resId")),
  rn = tn.read((e) => e.mono.user_missions.tooltips.challenges_restart_tooltip("resId"));
function ln({ challengeData: e, onAction: s, hasButton: a }) {
  const n = e.remainingFreeRestarts,
    i = e.isEnoughMoney,
    r = e.currencyType === t.crystal,
    { breakpoint: l } = ne(),
    c = F({ resId: nn, contentId: rn }),
    o = l.weight >= P.large.weight ? ae.large : ae.small,
    d = n > 0;
  return (0, Xe.jsxs)("div", {
    className: Jt,
    children: [
      (0, Xe.jsx)(Ut, { challengeData: e, hasOpacity: !a }),
      a
        ? (0, Xe.jsx)(W, {
            disabled: r && !i,
            onClick: () => s("restart"),
            className: Qt,
            size: o,
            children: d
              ? En.readOrEmpty(`${Pn}.buttons.freeRestart`)
              : En.readOrEmpty(`${Pn}.buttons.restart`),
          })
        : (0, Xe.jsxs)("div", {
            className: Zt,
            ...c,
            children: [
              d &&
                (0, Xe.jsx)(me, {
                  text: En.readOrEmpty("user_missions.hub.challenge_missions.header.restart.text"),
                  binding: { count: n },
                  classMix: en,
                }),
              (0, Xe.jsx)("div", { className: sn }),
            ],
          }),
    ],
  });
}
var cn = "RestartInfo_cf799b5c",
  on = "RestartInfo_text_48b53e90",
  dn = "RestartInfo_infoIcon_12406d73",
  mn = N.resolve("aliases"),
  _n = N.resolve("views"),
  un = mn.read((e) => e.user_missions.hub.challengeMissions.MainView("resId")),
  hn = _n.read((e) => e.mono.user_missions.tooltips.challenges_restart_tooltip("resId"));
function gn({ challengeData: e }) {
  const s = e.remainingFreeRestarts,
    a = s > 0,
    t = F({ resId: un, contentId: hn });
  return (0, Xe.jsxs)("div", {
    className: cn,
    ...t,
    children: [
      (0, Xe.jsx)(Ut, { challengeData: e, hasOpacity: !0 }),
      a &&
        (0, Xe.jsx)(me, {
          text: En.readOrEmpty("user_missions.hub.challenge_missions.header.restart.text"),
          binding: { count: s },
          classMix: on,
        }),
      (0, Xe.jsx)("div", { className: dn }),
    ],
  });
}
var bn = "RestartBlock_7a915f27";
function pn(e) {
  const { challengeData: s, className: a = "" } = e,
    t = s.remainingAttempts;
  return (0, Xe.jsx)("div", {
    className: i(bn, a),
    children: 0 === t ? (0, Xe.jsx)(ln, { ...e }) : (0, Xe.jsx)(gn, { challengeData: s }),
  });
}
var fn = "StatusInfo_162c825c",
  vn = "StatusInfo_timer_11d7de6d",
  xn = "StatusInfo_timerIcon_805f04b1",
  jn = "StatusInfo_timerLabel_cea31b20",
  Nn = "StatusInfo_timerWarningBlock_fcebd6",
  yn = "StatusInfo_divider_31e9fdd7",
  wn = "StatusInfo_timerUnavailableText_baa0a877",
  In = "StatusInfo_timerUnavailableText__anotherActive_c29a992",
  Cn = "StatusInfo_lockIcon_d41e4eed",
  kn = "StatusInfo_lockIcon__anotherActive_83adce2b",
  Rn = "StatusInfo_timerWarningText_449e513",
  Sn = "StatusInfo_button_db9e092d";
function Tn({
  expireTime: e,
  isLocked: s,
  isAnotherActive: a,
  onAction: t,
  buttonSize: n,
  className: r = "",
}) {
  return (0, Xe.jsxs)("div", {
    className: i(fn, r),
    children: [
      (0, Xe.jsx)(me, {
        text: En.readOrEmpty(`${Pn}.timer.text`),
        binding: {
          timer: (0, Xe.jsx)(
            q,
            {
              size: p.x24x24,
              type: j.accent,
              format: e > 86400 ? g.compact : g.default,
              start: e,
              classNames: { icon: xn, label: jn },
            },
            e,
          ),
        },
        classMix: vn,
      }),
      s &&
        (0, Xe.jsxs)("div", {
          className: Nn,
          children: [
            (0, Xe.jsx)("div", { className: yn }),
            (0, Xe.jsx)(me, {
              text: En.readOrEmpty("user_missions.hub.challenge_missions.header.unavailable"),
              binding: {
                lockIcon: (0, Xe.jsx)("div", { className: i(Cn, a && kn) }),
                text: (0, Xe.jsx)("span", {
                  className: Rn,
                  children: a
                    ? En.readOrEmpty("user_missions.hub.challenge_missions.header.restriction")
                    : En.readOrEmpty(
                        "user_missions.hub.challenge_missions.header.vehicleRestriction",
                      ),
                }),
              },
              classMix: i(wn, a && In),
            }),
            a &&
              (0, Xe.jsx)(W, {
                onClick: () => t("to_active_challenge"),
                className: Sn,
                size: n,
                children: En.readOrEmpty(
                  "user_missions.hub.challenge_missions.header.buttons.toChallenge",
                ),
              }),
          ],
        }),
    ],
  });
}
var Dn = {
    base: "Header_1d08ba03",
    labelBlock: "Header_labelBlock_9d52d682",
    completeText: "Header_completeText_a86a7997",
    completeIcon: "Header_completeIcon_c846c24",
    controls: "Header_controls_9dbb6d0f",
    name: "Header_name_4217eade",
    name__disabled: "Header_name__disabled_8b6614a6",
    attemptsSection: "Header_attemptsSection_b378f172",
    restartSection: "Header_restartSection_589df856",
    restartDivider: "Header_restartDivider_37e861e5",
    restartBlock: "Header_restartBlock_2b69d1e2",
    buttonWrapper: "Header_buttonWrapper_aeabf106",
    button: "Header_button_70aa1da5",
    shimmer: "Header_shimmer_825b28be",
  },
  En = N.resolve("strings"),
  Pn = "user_missions.hub.challenge_missions.header",
  Mn = de(function ({ selectedChallenge: e, className: s = "", enableAnimation: a = !1 }) {
    const { model: t, controls: n } = Ve(),
      {
        activeChallengeID: r,
        isSuitableVehicles: l,
        selectedChallengeExpireTime: c,
      } = t.root.get(),
      o = e.state,
      d = e.challengeName,
      m = c,
      _ = e.attempts,
      h = e.remainingAttempts,
      g = e.challengeID,
      p = e.remainingFreeRestarts,
      v = u(
        { buttonSize: ae.small },
        { large: { buttonSize: ae.medium }, extraLarge: { buttonSize: ae.large } },
      ),
      { breakpoint: x } = ne(),
      j = x.weight >= P.large.weight ? ae.medium : ae.extraSmall,
      N = o === ze.COMPLETED,
      y = o === ze.FAILED,
      w = o === ze.ACTIVE,
      I = o === ze.INACTIVE,
      C = Boolean(r && g !== r),
      k = C || !l,
      R = k || N,
      S = w ? "surrender" : "activate",
      T = We(a, 0),
      D = f({
        from: { transform: "translateX(-100%)" },
        to: { transform: "translateX(100%)" },
        config: { duration: 700 },
        delay: 2800,
        loop: !0,
      }),
      E = (e) => {
        n.handleAction(e, p);
      };
    return (0, Xe.jsxs)(b.div, {
      style: T,
      className: i(Dn.base, s, Dn[`state_${o.toLowerCase()}`]),
      children: [
        !N &&
          (0, Xe.jsx)(Tn, {
            expireTime: m,
            isLocked: k,
            isAnotherActive: C,
            onAction: E,
            buttonSize: j,
          }),
        N &&
          (0, Xe.jsx)("div", {
            className: Dn.completeText,
            children: (0, Xe.jsx)(me, {
              text: En.readOrEmpty("user_missions.hub.challenge_missions.header.complete"),
              binding: { completeIcon: (0, Xe.jsx)("div", { className: Dn.completeIcon }) },
            }),
          }),
        (0, Xe.jsxs)("div", {
          className: Dn.controls,
          children: [
            (0, Xe.jsx)("div", { className: i(Dn.name, R && Dn.name__disabled), children: d }),
            (w || I) &&
              !k &&
              (0, Xe.jsxs)("div", {
                className: Dn.buttonWrapper,
                children: [
                  (0, Xe.jsx)(W, {
                    onClick: () => E(S),
                    className: Dn.button,
                    size: v.buttonSize,
                    theme: w ? G.secondary : G.primary,
                    disabled: k,
                    children: w
                      ? En.readOrEmpty(
                          "user_missions.hub.challenge_missions.header.buttons.surrender",
                        )
                      : En.readOrEmpty(
                          "user_missions.hub.challenge_missions.header.buttons.activate",
                        ),
                  }),
                  I && !k && (0, Xe.jsx)(b.div, { style: D, className: Dn.shimmer }),
                ],
              }),
          ],
        }),
        (0, Xe.jsxs)("div", {
          className: i(Dn.attemptsSection, R && Dn.attemptsSection__disabled),
          children: [
            (0, Xe.jsx)(Ot, {
              challengeID: g,
              attempts: _,
              remainingAttempts: h,
              isFailed: y,
              isCompleted: N,
            }),
            !N &&
              (0, Xe.jsxs)("div", {
                className: i(Dn.restartSection, R && Dn.restartSection__disabled),
                children: [
                  (0, Xe.jsx)("div", { className: Dn.restartDivider }),
                  (0, Xe.jsx)(pn, {
                    challengeData: e,
                    hasButton: !k,
                    isActive: w,
                    onAction: E,
                    className: Dn.restartBlock,
                  }),
                ],
              }),
          ],
        }),
      ],
    });
  }),
  Bn = "ChallengeContent_3d909f5c",
  An = "ChallengeContent_challengeInfo_cc1bc653",
  $n = "ChallengeContent_transitionWrapper_2895b14e",
  On = "ChallengeContent_cards_ae124483",
  Ln = de(function () {
    const { model: e } = Ve(),
      { selectedChallengeID: s } = e.root.get(),
      a = e.computes.getChallengeByID(s),
      [t, n] = (0, Ne.useState)(!1),
      [i, l] = (0, Ne.useState)(!1),
      [c, o] = (0, Ne.useState)(!1),
      d = (0, Ne.useRef)(!1);
    ((0, Ne.useEffect)(() => {
      !d.current && s && (e.setScrollTarget(s), (d.current = !0));
    }, [s, e]),
      (0, Ne.useEffect)(() => {
        (l(!1), o(!0));
      }, [s]));
    const m = ye(
        "left",
        () => {
          n(!0);
        },
        r(Ae),
      ),
      u = ye("up"),
      g =
        ((p = a),
        (f = s),
        (v = () => {
          (l(!0), o(!1));
        }),
        (x = r($e)),
        h(p, {
          keys: f,
          from: je.from,
          enter: () => async (e) => {
            (await e(je.to), x?.(), v?.());
          },
          leave: je.leave,
          config: xe,
        }));
    var p, f, v, x;
    return (0, Xe.jsxs)("div", {
      className: Bn,
      children: [
        (0, Xe.jsx)(b.div, { style: m, children: (0, Xe.jsx)(Et, { isAnimating: c }) }),
        (0, Xe.jsx)(b.div, {
          className: An,
          style: {
            transform: u.transform,
            pointerEvents: c ? "none" : "auto",
            cursor: c ? "default" : "auto",
          },
          children: g((e, s) => {
            if (!s) return null;
            const a = s,
              n = t && i;
            return (0, Xe.jsx)(b.div, {
              className: $n,
              style: e,
              children:
                n &&
                (0, Xe.jsxs)(Xe.Fragment, {
                  children: [
                    (0, Xe.jsx)(Mn, { selectedChallenge: a, enableAnimation: !0 }),
                    (0, Xe.jsx)("div", {
                      className: On,
                      children: (0, Xe.jsx)(_, {
                        children: (0, Xe.jsx)(it, { selectedChallenge: a, enableAnimation: !0 }),
                      }),
                    }),
                  ],
                }),
            });
          }),
        }),
      ],
    });
  }),
  zn = "ChallengesEmpty_2e7c4f64",
  Hn = "ChallengesEmpty_timerIcon_f155d3b5",
  Vn = "ChallengesEmpty_title_92c1e7c4",
  Wn = N.resolve("strings");
function Kn() {
  return (0, Xe.jsxs)("div", {
    className: zn,
    children: [
      (0, Xe.jsx)("div", { className: Hn }),
      (0, Xe.jsx)("div", {
        className: Vn,
        children: Wn.readOrEmpty("user_missions.hub.challenge_missions.challenges_empty.title"),
      }),
    ],
  });
}
var qn = "ChallengeMissions_background_10aa5f54",
  Fn = "ChallengeMissions_image_35f48402",
  Yn = "ChallengeMissions_f1737fb7",
  Xn = "ChallengeMissions_empty_6a671d3b",
  Gn = {
    initial: { opacity: 1, scale: 1.1 },
    from: { opacity: 0, scale: 1.1 },
    enter: { opacity: 1, scale: 1 },
    leave: { opacity: 0 },
    config: xe,
  },
  Un = de(function () {
    const { model: e } = Ve(),
      s = e.enabled.get(),
      { selectedChallengeID: a } = e.root.get(),
      t = ue(ge.mainBackground, s ? a : 0),
      n = h(t, { keys: t, ...Gn });
    return (0, Xe.jsxs)("div", {
      className: Yn,
      children: [
        (0, Xe.jsx)("div", {
          className: qn,
          children: n((e, s) =>
            (0, Xe.jsx)(b.div, { className: Fn, style: { ...e, backgroundImage: `url(${s})` } }),
          ),
        }),
        s
          ? (0, Xe.jsx)(Ln, {})
          : (0, Xe.jsx)("div", { className: Xn, children: (0, Xe.jsx)(Kn, {}) }),
      ],
    });
  }),
  Jn = { rootId: R.aliases.user_missions.hub.challengeMissions.MainView("resId") };
function Qn() {
  return (0, Xe.jsx)(He, { options: Jn, children: (0, Xe.jsx)(Un, {}) });
}
export { Qn as default };
