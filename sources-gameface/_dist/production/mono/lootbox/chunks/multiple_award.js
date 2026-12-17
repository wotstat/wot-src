import { r as e } from "./rolldown-runtime.js";
import {
  $ as a,
  At as s,
  Dt as r,
  Gt as i,
  H as t,
  Kt as n,
  M as o,
  N as c,
  Ot as l,
  Pt as d,
  Q as m,
  R as p,
  St as u,
  V as _,
  Wt as f,
  a as w,
  d as g,
  nt as v,
  pt as b,
  q as x,
  u as h,
  xt as y,
  zt as N,
} from "./lib.js";
import { a as j, i as C, n as A, r as I, t as O } from "./utils.js";
import { l as P, n as T, r as k, t as V } from "./resources.js";
import { a as S, t as B } from "./getRewardImage.js";
import { t as E } from "./loupe_button.js";
import { t as D } from "./sounds.js";
import { t as W } from "./divider.js";
import { l as $, m as G, u as H } from "./use_video_loaded.js";
import {
  C as L,
  S as z,
  _ as X,
  a as M,
  b as q,
  c as F,
  d as U,
  f as K,
  g as Q,
  h as Y,
  i as J,
  l as Z,
  m as ee,
  n as ae,
  o as se,
  p as re,
  r as ie,
  s as te,
  t as ne,
  u as oe,
  v as ce,
  w as le,
  x as de,
  y as me,
} from "./consts.js";
import { t as pe } from "./vendor.js";
var ue = {
    multiRewardAppear: D.multiRewardAppear,
    compensationAppear: D.compensationAppear,
    rareAnimation: D.rareAnimation,
    epicAnimation: D.epicAnimation,
    open: D.open,
    openRare: D.openRare,
  },
  _e = {
    images: {
      previewIcon: "awardViews.previewIcon",
      compensationIcon: "common.icons.compensation.s24x24",
      loader: "common.waiting",
      divider: "common.noise",
    },
    videos: {
      compensationGlow: "awardViews.compensationGlow",
      rareGlow: "awardViews.rareGlow",
      commonGlow: "awardViews.commonGlow",
      compensationParticles: "awardViews.compensationParticles",
      rare: "awardViews.raritySimpleAnimations.rare_small",
      epic: "awardViews.raritySimpleAnimations.epic_small",
    },
    texts: {
      multiplier: "common.rewards.multiplier",
      headerTitle: "multipleRewardView.header.title",
      loader: "common.loader",
      rareOverlayButtonContinue: "rareRewardOverlay.rewardDescription.button.text",
      rareOverlayTitle: "rareRewardOverlay.rewardDescription.title.text",
      rareOverlayStyleTitle: "rareRewardOverlay.rewardDescription.style.text",
      rareOverlayStyleDescription: "rareRewardOverlay.rewardDescription.style.description.text",
    },
    sounds: ue,
  },
  fe = {
    dynamicVideos: { boxesOpening: "awardViews.openingBoxVideo" },
    dynamicTexts: { rewardsPremiumDay: "common.rewards.premiumDay" },
    dynamicImages: { boxesOpening: "awardViews.openingBox" },
  },
  [we, ge] = t()(
    ({ observableModel: e }) => {
      const a = {
          root: e.object(),
          bonuses: e.arrayClone("bonuses"),
          info: e.primitives([
            "eventName",
            "isAnimationActive",
            "openingCount",
            "boxesCount",
            "isAwaitingResponse",
            "isReopen",
          ]),
          activeRareReward: u.box(null),
          sessionalNumberOpenings: u.box(0),
        },
        r = _(() => k(_e, a.info.eventName.get()), { equals: d }),
        i = _(() => V(fe, a.info.eventName.get()), { equals: d }),
        t = _(() => a.bonuses.get(), { equals: d }),
        n = _(() => s(t(), (e) => s(e, (e) => I(e.rarity))), { equals: d }),
        o = _(() => {
          const { boxCategory: e } = a.root.get(),
            s = r().sounds,
            t = T(S(R.sounds, `${ue.open}_${a.info.eventName.get()}_${e}`), s.open, ue.open),
            n = T(
              S(R.sounds, `${ue.openRare}_${a.info.eventName.get()}_${e}`),
              s.openRare,
              ue.openRare,
            );
          return { [P.Common]: $(i(), e, P.Common, t), [P.Rare]: $(i(), e, P.Rare, n) };
        }),
        c = _(() => (n() ? P.Rare : P.Common)),
        l = _(() => Boolean(o()[c()].video)),
        m = _(() => {
          const e = o();
          return H([e[P.Common], e[P.Rare]]);
        });
      return {
        ...a,
        computes: {
          rewardsListByBoxes: t,
          resources: r,
          dynamicResources: i,
          hasRareReward: n,
          multimediaResource: o,
          openingRarity: c,
          isOpeningComplex: l,
          hasOpeningVideo: m,
        },
      };
    },
    ({ externalModel: e, model: a }) => ({
      goPreview: e.createCallback((e) => e, "onPreview"),
      openNext: e.createCallback(() => {
        const { boxesCount: e, openingCount: s } = a.info;
        return { openCount: Math.min(e.get(), s.get()) };
      }, "onOpen"),
      goBack: e.createCallbackNoArgs("onGoBack"),
      close: e.createCallbackNoArgs("onClose"),
      buyBoxes: e.createCallbackNoArgs("onBuyBoxes"),
      toggleAnimationState: e.createCallback(
        (e) => ({ isAnimationActive: !e }),
        "onAnimationStateChanged",
      ),
      setIsVideoPlaying: e.createCallback((e) => ({ isPlaying: e }), "onVideoPlaying"),
      setActiveRareReward: y((e) => a.activeRareReward.set(e)),
      clearActiveRareReward: y(() => a.activeRareReward.set(null)),
      incSessionalNumberOpenings: y(() =>
        a.sessionalNumberOpenings.set(a.sessionalNumberOpenings.get() + 1),
      ),
    }),
  ),
  ve = e(n(), 1),
  be = (0, ve.createContext)(null),
  xe = "INIT_ROW",
  he = "CONCURRENT_APPEAR",
  ye = "REWARD",
  Re = "OVERLAY_REWARD",
  Ne = "RARE_VIDEO",
  je = "COMPENSATION",
  Ce = "TWITCH",
  Ae = "FINISH",
  Ie = {
    [xe]: { duration: 300 },
    [he]: { duration: 200 },
    [ye]: { duration: 150 },
    [Re]: { duration: 0, pauseNextSteps: !0 },
    [Ne]: { duration: 0, pauseNextSteps: !0 },
    [Ce]: { duration: 2e3 },
    [je]: { duration: 1e3, delay: 50 },
    [Ae]: { name: Ae, duration: 0, delay: 100 },
  },
  Oe = (e, a, s) => {
    switch (e) {
      case xe:
        return `animation_${a}`;
      case he:
        return `animation_${a}_${he}`;
      default:
        return `animation_${a}_${s}_${e}`;
    }
  },
  Pe = (e, a, s) => ({ ...Ie[e], name: Oe(e, a, s) }),
  Te = (e, a) => {
    const s = [];
    return (
      l(
        e,
        (e, s, i) => (
          0 !== i && e.push(Pe(xe, i)),
          e.push(Pe(he, i)),
          r(s, (s, r) => {
            const t = C(s),
              n = de(a, s);
            (t
              ? (n ? e.push(Pe(Re, i, r)) : e.push(Pe(Ne, i, r)), e.push(Pe(ye, i, r)))
              : 0 !== r && e.push(Pe(ye, i, r)),
              s.isCompensation && (e.push(Pe(Ce, i, r)), e.push(Pe(je, i, r))));
          }),
          e
        ),
        s,
      ),
      s.push(Ie.FINISH),
      s
    );
  },
  ke = e(b(), 1),
  Ve = p(function ({ children: e }) {
    const { model: a } = ge(),
      s = a.info.eventName.get(),
      r = L({ steps: Te(a.computes.rewardsListByBoxes(), s), autoStart: !1 })();
    return (0, ke.jsx)(be.Provider, { value: r, children: e });
  }),
  Se = "Ordinal_c2d1e05",
  Be = "Ordinal_number_dae68cd8",
  Ee = "Ordinal_divider_7beeb965";
var De = "Rewards_881b1493",
  We = "Rewards_divider_44d40928";
function $e({ children: e, className: a, ...s }) {
  return (0, ke.jsx)("div", { ...s, className: i(De, a), children: e });
}
(($e.Ordinal = function ({ children: e, src: a, className: s }) {
  return (0, ke.jsxs)("div", {
    className: i(Se, s),
    children: [
      (0, ke.jsx)("div", { className: Be, children: e }),
      (0, ke.jsx)(W, { src: a, orientation: W.orientation.vertical, className: Ee }),
    ],
  });
}),
  ($e.Divider = ({ className: e, ...a }) => (0, ke.jsx)(W, { ...a, className: i(We, e) })));
var Ge = "Compensation_22c7fec0";
var He = "Content_8f2fef40";
var Le = "Glow_86ec1932";
var ze = "PreviewButton_fdc3bedf",
  Xe = "PreviewButton_loupeButton_3b872270";
var Me = {
  base: "Title_4a8f0758",
  base__premium_plus: "Title_base__premium_plus_8be25f37",
  value: "Title_value_5c3353d2",
  base__credits: "Title_base__credits_2e63cf3",
  base__gold: "Title_base__gold_2e63cf3",
  base__freeXP: "Title_base__freeXP_2e63cf3",
  base__bptaler: "Title_base__bptaler_2e63cf3",
  base__crystal: "Title_base__crystal_2e63cf3",
  plural: "Title_plural_6d2ab7fe",
  fadeIn: "Title_fadeIn_2e63cf3",
};
var qe = "VehicleTitle_cc85cff9";
var Fe = "RewardCard_447f9fb1";
function Ue({ children: e, className: a, ...s }) {
  return (0, ke.jsx)("div", { className: i(Fe, a), ...s, children: e });
}
((Ue.Content = function ({ children: e, className: a }) {
  return (0, ke.jsx)("div", { className: i(He, a), children: e });
}),
  (Ue.Glow = function ({ className: e, src: a }) {
    const s = (0, ve.useRef)(null);
    return (q(s), (0, ke.jsx)(w, { className: i(Le, e), src: a, autoplay: !0, loop: !0, ref: s }));
  }),
  (Ue.VehicleTitle = function ({ vehicleName: e, className: a = "" }) {
    return (0, ke.jsx)("div", { className: i(qe, a), children: e });
  }),
  (Ue.Title = function ({ type: e, plural: a, text: s, className: r = "" }) {
    return (0, ke.jsxs)("div", {
      className: i(Me.base, Me[`base__${e}`], r),
      children: [
        (0, ke.jsx)("div", { className: Me.value, children: (0, ke.jsx)(h, { text: O(s) }) }),
        a && (0, ke.jsx)("span", { className: Me.plural, children: a }),
      ],
    });
  }),
  (Ue.Preview = function ({ image: e, onClick: a, className: s }) {
    return (0, ke.jsx)("div", {
      className: i(ze, s),
      children: (0, ke.jsx)(E, { className: Xe, icon: { img: e }, onClick: a }),
    });
  }),
  (Ue.Compensation = function ({ children: e, className: a }) {
    return (0, ke.jsx)("div", { className: i(Ge, a), children: e });
  }));
var Ke = { opacity: 1, transform: "translateX(0rem)", filter: "brightness(1)" },
  Qe = { opacity: 1, transform: "scale(1)", filter: "brightness(1)" },
  Ye = { opacity: 0, transform: "scale(1)", filter: "brightness(1)" },
  Je = () => ({ from: { opacity: 0, transform: "translateX(-10rem)", filter: "brightness(1)" } }),
  Ze = () => ({
    to: [
      { opacity: 1, transform: "translateX(-8rem)", filter: "brightness(1.5)" },
      { opacity: 1, transform: "translateX(-6rem)", filter: "brightness(1.5)" },
      { opacity: 1, transform: "translateX(-4rem)", filter: "brightness(1.3)" },
      { opacity: 1, transform: "translateX(-2rem)", filter: "brightness(1.1)" },
      Ke,
    ],
    config: { duration: 30, easing: f.easeOutCubic },
  }),
  ea = () => ({ from: { opacity: 0, transform: "scale(1.4)", filter: "brightness(3)" } }),
  aa = (e = 400) => ({
    to: [{ opacity: 1, transform: "scale(1.4)", filter: "brightness(3)" }, Qe],
    config: { duration: e, easing: f.easeOutCubic },
  }),
  sa = () => ({ from: { opacity: 1, filter: "brightness(1)", transform: "scale(1)" } }),
  ra = () => ({ to: Ye, config: { duration: 0, easing: f.linear } }),
  ia = () => ({ from: { opacity: 0 } }),
  ta = () => ({
    to: { opacity: 1, transform: "translateX(0rem)", filter: "brightness(1)" },
    config: { duration: 200, easing: f.easeOutCubic },
  }),
  na = {
    iconWrapper: "Compensation_iconWrapper_fc198a86",
    icon: "Compensation_icon_54e1c9",
    icon__withCounter: "Compensation_icon__withCounter_4d92acbd",
    particles: "Compensation_particles_9b14546e",
    fadeIn: "Compensation_fadeIn_db29c4dc",
  },
  oa = p(function ({ reward: e, rowIndex: s, rewardIndex: r, size: t, className: n = "" }) {
    const { model: l } = ge(),
      { images: d, sounds: p, videos: u } = l.computes.resources(),
      { dynamicTexts: _ } = l.computes.dynamicResources(),
      { name: f, value: w } = e.compensation,
      v = (0, ve.useRef)(null),
      b =
        f === c.PremiumPlus
          ? _.rewardsPremiumDay.plural("premiumDay", Number(w.split(" ").at(-1)))
          : "",
      [x, h] = a(ea),
      y = le(be),
      R = M(v);
    return (
      (0, ve.useEffect)(() => {
        const e = (e) => {
          switch (e.name) {
            case Pe(Ce, s, r).name:
              (N.sound(p.compensationAppear), v.current?.play());
              break;
            case Pe(je, s, r).name:
              h.start(aa());
          }
        };
        return (
          y.events.on("change", e),
          () => {
            y.events.off("change", e);
          }
        );
      }, [p, y.events, s, r]),
      (0, ve.useEffect)(() => {
        const e = () => {
          h.start(aa(0));
        };
        return (
          y.events.on("skipAll", e),
          () => {
            y.events.off("skipAll", e);
          }
        );
      }),
      (0, ke.jsxs)(Ue.Compensation, {
        className: i(na.base, n),
        children: [
          (0, ke.jsx)(g, {
            ref: v,
            className: na.particles,
            src: u.compensationParticles,
            onEnded: R,
          }),
          (0, ke.jsx)(m.div, {
            style: { ...x },
            children: (0, ke.jsx)(
              ie,
              {
                icon: B(e, o.Big, e.isCompensation),
                sizes: { height: t.rewardHeight, width: t.rewardWidth },
              },
              "compensation_image",
            ),
          }),
          (0, ke.jsx)(m.div, {
            style: { opacity: x.opacity },
            className: na.iconWrapper,
            children: (0, ke.jsx)(
              ie,
              {
                icon: d.compensationIcon,
                sizes: { height: t.compensationIconHeight, width: t.compensationIconWidth },
                className: i(na.icon, w.length > 0 && na.icon__withCounter),
              },
              "compensation_icon",
            ),
          }),
          w.length > 0 &&
            (0, ke.jsx)(m.div, {
              style: { opacity: x.opacity },
              children: (0, ke.jsx)(Ue.Title, { type: f, text: w, plural: b }),
            }),
        ],
      })
    );
  }),
  ca = "Card_334a5baa",
  la = "Card_reward_ff2c5c28",
  da = "Card_compensation_46864467",
  ma = "Card_title_43ce242d",
  pa = "Card_vehicleTitle_a2262475",
  ua = "Card_loupeWrapper_e3dd749b",
  _a = "Card_video_30ee6c3b",
  fa = {
    rewardHeight: "80rem",
    rewardWidth: "80rem",
    countHeight: "18rem",
    compensationIconWidth: "24rem",
    compensationIconHeight: "24rem",
    nameHeight: "20rem",
    descriptionHeight: "20rem",
    imageSize: o.Big,
    premDaysHeight: "65rem",
    premDaysWidth: "65rem",
  },
  wa = { opacity: 0, display: "none" },
  ga = { opacity: 1, display: "flex" },
  va = { to: ga, config: { duration: 500, easing: f.easeOutCubic } },
  ba = p(function ({ reward: e, rewardIndex: s, rowIndex: r }) {
    const { model: i, controls: t } = ge(),
      { images: n, texts: o, videos: l, sounds: d } = i.computes.resources(),
      { dynamicTexts: p } = i.computes.dynamicResources(),
      u = i.info.eventName.get(),
      [_, w] = (0, ve.useState)(!1),
      { tooltipContentId: g, tooltipId: v } = e,
      b = pe(me, (e) => e.value),
      [h, y] = a(C(e) ? ia : Je),
      [R, O] = a(sa),
      [T, k] = a(() => ({ from: wa })),
      V = x({
        contentId: Number(g),
        args: { tooltipId: v, boxCategory: e.icon, eventName: u },
        disabled: b !== ce.initial,
      }),
      S =
        e.name === c.PremiumPlus
          ? p.rewardsPremiumDay.plural("premiumDay", Number(e.value.split(" ").at(-1)))
          : "",
      B = le(be);
    ((0, ve.useEffect)(() => {
      const a = (a) => {
        switch (a.name) {
          case Pe(he, r).name:
            C(e) || 0 !== s || (y.start(Ze()), N.sound(d.multiRewardAppear));
            break;
          case Pe(ye, r, s).name:
            (y.start(C(e) ? ta() : Ze()), N.sound(d.multiRewardAppear));
            break;
          case Pe(Ne, r, s).name:
            w(!0);
            break;
          case Pe(Re, r, s).name:
            t.setActiveRareReward(e);
            break;
          case Pe(Ce, r, s).name:
            O.start({
              to: { opacity: 1, transform: "scale(1.15)", filter: "brightness(3)" },
              config: { duration: 2500, easing: f.linear },
            });
            break;
          case Pe(je, r, s).name:
            O.start(ra());
        }
      };
      return (
        B.events.on("change", a),
        () => {
          B.events.off("change", a);
        }
      );
    }, [B.events, r, s, e, y, t, O, d]),
      (0, ve.useEffect)(() => {
        const a = () => {
          (y.start(C(e) ? ta() : { to: Ke, config: { duration: 0, easing: f.easeOutCubic } }),
            e.isCompensation && O.start(ra()));
        };
        return (
          B.events.on("skipAll", a),
          () => {
            B.events.off("skipAll", a);
          }
        );
      }),
      (0, ve.useEffect)(() => {
        switch (b) {
          case ce.skip:
            k.set(ga);
            break;
          case ce.preparation:
            k.set(wa);
            break;
          case ce.page:
            k.start(va);
        }
      }, [b]));
    const E = I(e.rarity) ? l.rareGlow : A(e.rarity) ? l.commonGlow : "";
    return (0, ke.jsxs)(Ue, {
      ...V,
      className: ca,
      children: [
        (0, ke.jsx)(m.div, {
          style: { ...h },
          children: (0, ke.jsxs)(Ue.Content, {
            children: [
              Boolean(E) && (0, ke.jsx)(Ue.Glow, { src: E }),
              (0, ke.jsx)(m.div, {
                style: { ...R },
                children: (0, ke.jsx)(ae, {
                  reward: e,
                  countText: o.multiplier,
                  sizes: fa,
                  className: la,
                  currentAnimationState: b,
                }),
              }),
              (0, ke.jsxs)(m.div, {
                style: { opacity: R.opacity },
                className: ma,
                children: [
                  e.name === c.Vehicles &&
                    (0, ke.jsx)(Ue.VehicleTitle, {
                      vehicleName: e.vehicleShortName,
                      className: pa,
                    }),
                  !ne.includes(e.name) &&
                    (0, ke.jsx)(Ue.Title, { type: e.name, text: e.value, plural: S }),
                ],
              }),
              j(e) &&
                !e.isCompensation &&
                (0, ke.jsx)(m.div, {
                  style: T,
                  className: ua,
                  children: (0, ke.jsx)(Ue.Preview, {
                    image: n.previewIcon,
                    onClick: () =>
                      t.goPreview({
                        bonusType: e.name,
                        bonusId: e.id ? e.id : "",
                        styleID: e.styleID,
                      }),
                  }),
                }),
              e.isCompensation &&
                (0, ke.jsx)(oa, {
                  reward: e,
                  size: fa,
                  rowIndex: r,
                  rewardIndex: s,
                  className: da,
                }),
            ],
          }),
        }),
        _ &&
          (0, ke.jsx)(J, {
            className: _a,
            sound: e.rarity === P.Rare ? d.rareAnimation : d.epicAnimation,
            src: l[e.rarity],
            show: _,
            onEnded: function () {
              B.resume();
            },
          }),
      ],
    });
  }),
  xa = {
    base: "RewardsRow_8819d1ca",
    ordinal__0: "RewardsRow_ordinal__0_e5b77023",
    ordinal__1: "RewardsRow_ordinal__1_e5b77023",
    ordinal__2: "RewardsRow_ordinal__2_e5b77023",
    ordinal__3: "RewardsRow_ordinal__3_e5b77023",
    ordinal__4: "RewardsRow_ordinal__4_e5b77023",
    divider__0: "RewardsRow_divider__0_e5b77023",
    divider__1: "RewardsRow_divider__1_e5b77023",
    divider__2: "RewardsRow_divider__2_e5b77023",
    divider__3: "RewardsRow_divider__3_e5b77023",
    fadeIn: "RewardsRow_fadeIn_8819d1ca",
  },
  ha = p(function ({ order: e, rewards: a, isLast: s }) {
    const { model: t } = ge(),
      { resources: n } = t.computes,
      { images: o } = n();
    return (0, ke.jsxs)($e, {
      className: xa.base,
      children: [
        (0, ke.jsx)($e.Ordinal, {
          src: o.divider,
          className: i(xa.ordinal, xa["ordinal__" + (e - 1)]),
          children: e,
        }),
        r(a, (a, s) =>
          (0, ke.jsx)(
            ba,
            { reward: a, rewardIndex: s, rowIndex: e - 1 },
            `reward_${e - 1}_${s}_${t.sessionalNumberOpenings.get()}`,
          ),
        ),
        !s &&
          (0, ke.jsx)($e.Divider, {
            src: o.divider,
            className: i(xa.divider, xa["divider__" + (e - 1)]),
          }),
      ],
    });
  }),
  ya = "Layout_1c0c8eb5",
  Ra = "Layout_base__ready_73e4204f",
  Na = "Layout_rewards_82ba0c21",
  ja = "Layout_overlay_2156876",
  Ca = p(function () {
    const { model: e, controls: a } = ge(),
      {
        boxesCount: s,
        boxCategory: t,
        isWindowAccessible: n,
        isShopVisible: o,
        boxesCountToGuaranteed: c,
      } = e.root.get(),
      l = e.info.isAnimationActive.get(),
      d = e.info.eventName.get(),
      m = e.activeRareReward.get(),
      { resources: p, rewardsListByBoxes: u } = e.computes,
      { texts: _ } = p(),
      f = u(),
      w = pe(me, (e) => e.value),
      g = le(be),
      v = F();
    (0, ve.useEffect)(() => {
      switch (Y(w)) {
        case ce.skip:
          g.skipAll();
          break;
        case ce.preparation:
          g.reset();
          break;
        case ce.rewards:
          g.start();
      }
    }, [w]);
    return (0, ke.jsxs)(oe, {
      className: i(ya, w === ce.initial && Ra),
      children: [
        de(d, m) &&
          (0, ke.jsx)(oe.Overlay, {
            className: ja,
            children: (0, ke.jsx)(se, {
              res: z(d, m),
              rareBonus: m,
              texts: _,
              controls: {
                onClose: () => {
                  (a.setActiveRareReward(null), g.resume());
                },
                onPlay: () => a.setIsVideoPlaying(!0),
                onEnded: () => a.setIsVideoPlaying(!1),
              },
              minimized: !n,
            }),
          }),
        (0, ke.jsx)(oe.Header, { text: _.headerTitle, className: v }),
        (0, ke.jsx)(oe.Body, {
          children: (0, ke.jsx)("div", {
            className: Na,
            children: r(f, (e, a) =>
              (0, ke.jsx)(
                ha,
                { order: a + 1, isLast: a === f.length - 1, rewards: e },
                `rewards_row_${a}`,
              ),
            ),
          }),
        }),
        (0, ke.jsx)(te, {
          eventName: d,
          boxes: { category: t, guaranteedCounts: c },
          className: v,
          children: (0, ke.jsx)(te.Primary, {
            actions: {
              ...a,
              openNext: () => {
                (a.incSessionalNumberOpenings(), me.send({ type: X.toPreparation }));
              },
            },
            balance: s,
          }),
        }),
        (0, ke.jsx)(Z, {
          eventName: d,
          hasOpeningVideo: e.computes.hasOpeningVideo(),
          controls: a,
          isAnimationActive: l,
          isShopVisible: o && 0 === s,
          className: v,
        }),
      ],
    });
  }),
  Aa = "App_0",
  Ia = "App_background_bb0bfe54",
  Oa = "App_loaderWrapper_60701c61",
  Pa = p(function () {
    const { model: e, controls: a } = ge(),
      { images: s, texts: r } = e.computes.resources(),
      { isWindowAccessible: i } = e.root.get(),
      t = e.info.isAnimationActive.get(),
      n = e.info.isAwaitingResponse.get(),
      o = e.computes.openingRarity(),
      c = e.info.isReopen.get(),
      l = e.computes.multimediaResource(),
      d = e.computes.isOpeningComplex(),
      p = pe(me, (e) => e.value),
      u = le(be);
    ((0, ve.useEffect)(() => {
      const e = (e) => {
        e.name === Ae && me.send({ type: X.toPage });
      };
      return (
        u.events.on("change", e),
        () => {
          u.events.off("change", e);
        }
      );
    }, [u.events]),
      v(() => {
        p === ce.initial && a.close();
      }),
      (0, ve.useEffect)(
        () => (
          me.start(),
          () => {
            me.stop();
          }
        ),
        [],
      ),
      (0, ve.useEffect)(() => {
        me.send({ type: X.setAnimationComplex, isAnimationComplex: t && d });
      }, [t, d]),
      re(c, n, p));
    const { loadingStyle: _, contentStyle: f } = ee(p, a.openNext);
    return (0, ke.jsxs)(U, {
      className: Aa,
      ref: u.rootRef,
      children: [
        (0, ke.jsx)(K, {
          rarity: o,
          minimized: !i,
          res: l,
          className: Ia,
          onPlay: () => a.setIsVideoPlaying(!0),
          onEnded: () => a.setIsVideoPlaying(!1),
        }),
        Y(p) !== Q &&
          (0, ke.jsx)(m.div, {
            style: f,
            children: (0, ke.jsx)(U.Content, { children: (0, ke.jsx)(Ca, {}) }),
          }),
        p === ce.waiting &&
          (0, ke.jsx)(m.div, {
            style: _,
            className: Oa,
            children: (0, ke.jsx)(U.Waiting, { text: r.loader, image: s.loader }),
          }),
      ],
    });
  }),
  Ta = () =>
    (0, ke.jsx)(we, {
      options: G.MULTIPLE_REWARD,
      children: (0, ke.jsx)(Ve, { children: (0, ke.jsx)(Pa, {}) }),
    });
export { Ta as default };
