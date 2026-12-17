import { n as e } from "../chunks/rolldown-runtime.js";
import {
  A as a,
  B as s,
  C as i,
  H as t,
  K as r,
  L as n,
  O as l,
  R as c,
  S as d,
  U as o,
  V as m,
  W as g,
  _ as u,
  c as _,
  d as h,
  g as p,
  h as w,
  i as y,
  k as v,
  l as b,
  m as x,
  p as f,
  q as j,
  s as $,
  u as N,
  v as I,
  w as S,
  x as A,
  y as k,
  z as O,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { t as C } from "../chunks/vendor.js";
var E = j.resolve("images"),
  z = "challenges.awards_view.bg",
  M = "challenges.awards_view.ribbon",
  B = (e, a, s, i) => {
    const t = s ? `_${s}` : "",
      r = `${e}.c_${a}${t}`,
      n = i ?? `${e}.default${t}`;
    return E.readOr(r, () => E.readOrEmpty(n));
  },
  [q, P] = k()(
    ({ observableModel: e }) => {
      const a = {
          ...e.primitives(["challengeID", "challengeName", "isCompleted", "isAvailable"]),
          rewards: e.array("rewards"),
          mainReward: e.array("mainReward"),
        },
        s = I(() => c(a.rewards.get())),
        i = I(() => s().slice(0, 3)),
        t = I(() => s().slice(3));
      return { ...a, computes: { getMainRewards: i, getAdditionalRewards: t } };
    },
    ({ externalModel: e }) => ({
      close: e.createCallbackNoArgs("onClose"),
      hangar: e.createCallback((e) => ({ vehicleCD: e }), "onHangar"),
      challenges: e.createCallbackNoArgs("onChallenges"),
    }),
  ),
  W = (function (e) {
    return (
      (e.Big = "big"),
      (e.Small = "small"),
      (e.Mini = "mini"),
      (e.S600x450 = "s600x450"),
      (e.S400x300 = "s400x300"),
      (e.S360x270 = "s360x270"),
      (e.S232x174 = "s232x174"),
      (e.S180x135 = "s180x135"),
      (e.S80x80 = "s80x80"),
      (e.S64x64 = "s64x64"),
      (e.S48x48 = "s48x48"),
      e
    );
  })({}),
  H = "vehicles",
  D = "customizations",
  T = "attachments_set",
  F = "attachment",
  X = "basic",
  L = "plus",
  Q = "premium",
  V = "premium_plus",
  U = "items",
  G = "blueprints",
  K = "blueprintsAny",
  J = "finalBlueprints",
  Y = "randomNationalBlueprint",
  Z = "tokens",
  ee = "styleProgress",
  ae = "crewBooks",
  se = "randomNationalBrochure",
  ie = "randomNationalGuide",
  te = "randomNationalCrewBook",
  re = "crewSkins",
  ne = "goodies",
  le = "groups",
  ce = "dossier_badge",
  de = "dossier_achievement",
  oe = "xp",
  me = "xpFactor",
  ge = "creditsFactor",
  ue = "crystal",
  _e = "tankmenXPFactor",
  he = "dailyXPFactor",
  pe = "freeXPFactor",
  we = "tmanToken",
  ye = "battlePassSelectToken",
  ve = "premiumTank",
  be = "styleProgressToken",
  xe = "lootBox",
  fe = "collectionItem",
  Re = (e) => {
    switch (e) {
      case "s180x135":
      case "small":
      case "big":
        return "c_180x135";
      case "s232x174":
      case "s360x270":
      case "s400x300":
      case "s600x450":
        return "c_600x450";
      default:
        return e;
    }
  },
  je = (e) => {
    switch (e) {
      case "s180x135":
      case "small":
      case "big":
        return "c_180x135";
      case "s232x174":
      case "s360x270":
        return "c_360x270";
      case "s600x450":
        return "c_600x450";
      default:
        return e;
    }
  },
  $e = (e, a = "s180x135") => {
    const { name: s, isRent: i, icon: t, id: r, value: n } = e;
    switch (s) {
      case H:
        return i
          ? `R.images.gui.maps.icons.quests.bonuses.${a}.vehicles_rent`
          : t && j.resolve("images").has(`R.images.gui.maps.shop.vehicles.${Re(a)}.${t}`)
            ? `R.images.gui.maps.shop.vehicles.${Re(a)}.${t}`
            : `R.images.gui.maps.icons.quests.bonuses.${a}.vehicles`;
      case D:
        return j.resolve("images").has(`quests.bonuses.${a}.${t}_${r}`)
          ? `R.images.gui.maps.icons.quests.bonuses.${a}.${t}_${r}`
          : `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`;
      case F:
        return j.resolve("images").has(`R.images.gui.maps.vehicles.attachments.${a}.${t}`)
          ? `R.images.gui.maps.vehicles.attachments.${a}.${t}`
          : `R.images.gui.maps.icons.quests.bonuses.${a}.${s}`;
      case T:
        return j.resolve("images").has(`R.images.gui.maps.icons.quests.bonuses.${a}.${t}`)
          ? `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`
          : `R.images.gui.maps.icons.quests.bonuses.${a}.attachmentsSet`;
      case X:
      case L:
      case Q:
      case V:
      case U:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`;
      case G:
      case K:
      case J:
      case Y:
        return `R.images.gui.maps.icons.blueprints.fragment.${a}.${t}`;
      case Z:
      case ee:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`;
      case ae:
      case se:
      case ie:
      case te:
        return `R.images.gui.maps.icons.crewBooks.books.${a}.${t}`;
      case re:
      case ne:
      case le:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`;
      case ce:
        return `R.images.gui.maps.icons.quests.bonuses.badges.${je(a)}.${t}`;
      case de:
        return `R.images.gui.maps.icons.achievement.${je(a)}.${t}`;
      case oe:
      case me:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.exp`;
      case ge:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.credits`;
      case ue:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.crystal`;
      case _e:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.tankmenXP`;
      case he:
      case pe:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.freeXP`;
      case we:
      case ye:
        return j.resolve("images").has(`R.images.gui.maps.icons.quests.bonuses.${a}.${t}_${n}`)
          ? `R.images.gui.maps.icons.quests.bonuses.${a}.${t}_${n}`
          : `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`;
      case ve:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.vehicles`;
      case be:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.style_3d`;
      case xe:
        return j.resolve("images").has(`R.images.gui.maps.icons.quests.bonuses.${a}.${t}`)
          ? `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`
          : `R.images.gui.maps.icons.quests.bonuses.${a}.lootBox_default`;
      case fe:
        return `R.images.gui.maps.icons.collectionItems.${je(a)}.${t}`;
      default:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.${t}`;
    }
  },
  Ne = ["small", "big"],
  Ie = ["gold", "credits", "freeXP", "crystal", "equipCoin", "bptaler"],
  Se = (function (e) {
    return ((e.MainRewards = "mainRewards"), (e.AdditionalRewards = "additionalRewards"), e);
  })({}),
  Ae = {
    mainRewards: {
      [a.extraSmall]: {
        width: "296rem",
        height: "222rem",
        assetSize: W.S600x450,
        assetWidth: "296rem",
        assetHeight: "222rem",
        overlaySize: W.S400x300,
        highlightSize: W.Big,
      },
      [a.medium]: {
        width: "400rem",
        height: "300rem",
        padding: "0",
        assetSize: W.S600x450,
        assetWidth: "400rem",
        assetHeight: "300rem",
        overlaySize: W.S600x450,
        highlightSize: W.Big,
      },
      [a.large]: {
        width: "400rem",
        height: "300rem",
        padding: "0",
        assetSize: W.S600x450,
        assetWidth: "400rem",
        assetHeight: "300rem",
        overlaySize: W.S600x450,
        highlightSize: W.Big,
      },
      [a.extraLarge]: {
        width: "600rem",
        height: "450rem",
        padding: "0",
        assetSize: W.S600x450,
        assetWidth: "600rem",
        assetHeight: "450rem",
        overlaySize: W.S600x450,
        highlightSize: W.Big,
      },
    },
    additionalRewards: {
      [a.extraSmall]: {
        width: "48rem",
        height: "48rem",
        padding: "0",
        assetSize: W.Big,
        assetWidth: "48rem",
        assetHeight: "48rem",
        overlaySize: W.Small,
        highlightSize: W.Big,
      },
      [a.medium]: {
        width: "80rem",
        height: "80rem",
        padding: "0",
        assetSize: W.Big,
        assetWidth: "80rem",
        assetHeight: "80rem",
        overlaySize: W.Big,
        highlightSize: W.Big,
      },
      [a.large]: {
        width: "80rem",
        height: "80rem",
        padding: "0",
        assetSize: W.Big,
        assetWidth: "80rem",
        assetHeight: "80rem",
        overlaySize: W.Big,
        highlightSize: W.Big,
      },
      [a.extraLarge]: {
        width: "80rem",
        height: "80rem",
        padding: "0",
        assetSize: W.Big,
        assetWidth: "80rem",
        assetHeight: "80rem",
        overlaySize: W.Big,
        highlightSize: W.Big,
      },
    },
  };
function ke(e) {
  const { breakpoint: a } = l(),
    s = "small" === a.name ? "extraSmall" : a.name;
  return Ae[e][s];
}
var Oe = (e) => e.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "),
  Ce = e(r(), 1),
  Ee = "Highlight_e258b804",
  ze = v(),
  Me = j.resolve("images");
var Be = "Image_f3f63595";
var qe = "Overlay_5823bbf",
  Pe = j.resolve("images");
var We = "Container_6c2fdff0",
  He = (0, Ce.forwardRef)(function (
    { reward: e, template: a, tooltipDisabled: s = !1, className: i = "", ...t },
    r,
  ) {
    const { width: n, height: l } = ke(a),
      { tooltipContentId: c, tooltipId: d } = e;
    return (0, ze.jsx)("div", {
      ref: r,
      ...A(
        (0, Ce.useMemo)(
          () => ({ contentId: Number(c), args: { tooltipId: d }, disabled: s }),
          [s, c, d],
        ),
      ),
      className: g(We, i),
      style: { width: n, height: l },
      children: t.children,
    });
  });
((He.Highlight = function ({ size: e, special: a, className: s }) {
  const i = ((e, a) => {
    if (void 0 === a || !Ne.includes(e)) return null;
    switch (a) {
      case w.BATTLE_BOOSTER:
      case w.BATTLE_BOOSTER_REPLACE:
        return "battleBooster";
    }
  })(e, a);
  return (0, ze.jsx)("div", {
    className: g(Ee, s),
    style: {
      backgroundImage: `url(${Me.readOrEmpty(`quests.bonuses.${e}.${i}_highlight`, "silent")})`,
    },
  });
}),
  (He.Image = function ({
    template: e,
    image: a,
    count: s,
    isCompensation: i = !1,
    classNames: t,
    showCounter: r = !1,
  }) {
    const { assetWidth: n, assetHeight: l } = ke(e);
    return (0, ze.jsxs)("div", {
      className: g(Be, t?.base),
      style: { backgroundImage: `url(${a})`, width: n, height: l },
      children: [
        r &&
          s > 1 &&
          (0, ze.jsx)(f, {
            text: R.strings.challenges.awards_view.reward.multi(),
            className: g(t?.count),
            params: { count: s },
          }),
        i && (0, ze.jsx)("div", { className: t?.compensation }),
      ],
    });
  }),
  (He.Overlay = function ({ size: e, special: a, className: s }) {
    return (0, ze.jsx)("div", {
      className: g(qe, s),
      style: { backgroundImage: `url(${Pe.readOrEmpty(`quests.bonuses.${e}.${h(a)}_overlay`)})` },
    });
  }));
var De = {
    base: "AdditionalRewardItem_33645921",
    reward: "AdditionalRewardItem_reward_49d17c9e",
    highlight: "AdditionalRewardItem_highlight_b7215c03",
    overlay: "AdditionalRewardItem_overlay_7990bf35",
    overlay__small: "AdditionalRewardItem_overlay__small_881d91d6",
    overlay__big: "AdditionalRewardItem_overlay__big_ff2aed49",
    counter: "AdditionalRewardItem_counter_ab32fc06",
    currency: "AdditionalRewardItem_currency_f3c68cef",
    currency__credits: "AdditionalRewardItem_currency__credits_f1e09ad4",
    currency__gold: "AdditionalRewardItem_currency__gold_618e2015",
    currency__freeXP: "AdditionalRewardItem_currency__freeXP_2f057071",
    currency__crystal: "AdditionalRewardItem_currency__crystal_532c0ed6",
    currency__tankXP: "AdditionalRewardItem_currency__tankXP_239b85c5",
    compensation: "AdditionalRewardItem_compensation_b1570c1f",
    fadeInWithScale: "AdditionalRewardItem_fadeInWithScale_75f05dd1",
    slideUp: "AdditionalRewardItem_slideUp_75f05dd1",
    blink: "AdditionalRewardItem_blink_75f05dd1",
    scale: "AdditionalRewardItem_scale_75f05dd1",
    rotate: "AdditionalRewardItem_rotate_75f05dd1",
    windowIn: "AdditionalRewardItem_windowIn_75f05dd1",
    fadeOut: "AdditionalRewardItem_fadeOut_75f05dd1",
    fadeIn: "AdditionalRewardItem_fadeIn_75f05dd1",
  },
  Te = ({ reward: e, index: a, initialDelay: s, config: r }) => {
    const n = e.overlayType,
      { assetSize: l, overlaySize: c, highlightSize: m } = r,
      [u] = i(() =>
        ((e, a) => ({
          from: { opacity: 0, y: "20rem", pointerEvents: "none" },
          to: { opacity: 1, y: "0rem", pointerEvents: "auto" },
          delay: a + 80 * e,
          config: { duration: 80, easing: o.easeOutQuad },
        }))(a, s),
      ),
      _ = Ie.includes(e.name ?? ""),
      h = e.count > 1 && !_;
    return (0, ze.jsx)("div", {
      className: De.base,
      children: (0, ze.jsx)(d.div, {
        style: u,
        children: (0, ze.jsxs)("div", {
          className: De.reward,
          children: [
            (0, ze.jsxs)(He, {
              reward: e,
              template: Se.AdditionalRewards,
              children: [
                n && (0, ze.jsx)(He.Highlight, { special: n, size: m, className: De.highlight }),
                (0, ze.jsx)(He.Image, {
                  showCounter: h,
                  count: e.count,
                  template: Se.AdditionalRewards,
                  classNames: { count: De.counter, compensation: De.compensation },
                  image: $e(e, l),
                  isCompensation: e.isCompensation,
                  onMouseEnter: t.highlight,
                }),
                n &&
                  (0, ze.jsx)(He.Overlay, {
                    special: n,
                    size: c,
                    className: g(De.overlay, De[`overlay__${c}`]),
                  }),
              ],
            }),
            _ &&
              (0, ze.jsx)(f, {
                className: g(De.currency, De[`currency__${e.name}`]),
                text: Oe(e.label),
              }),
          ],
        }),
      }),
    });
  },
  Fe = "AdditionalRewards_ffae6df",
  Xe = "AdditionalRewards_content_74d281a5",
  Le = "AdditionalRewards_title_4870b2c0",
  Qe = "AdditionalRewards_rewardsList_532db93b",
  Ve = j.resolve("strings"),
  Ue = C(() => {
    const { model: e } = P(),
      a = e.computes.getAdditionalRewards(),
      s = ke(Se.AdditionalRewards),
      t = i({
        from: { opacity: 0 },
        to: { opacity: 1 },
        delay: 1100,
        config: { duration: 80, easing: o.easeOutQuad },
      });
    return (0, ze.jsx)("div", {
      className: Fe,
      children: (0, ze.jsxs)("div", {
        className: Xe,
        children: [
          (0, ze.jsx)(d.div, {
            style: t,
            children: (0, ze.jsx)("div", {
              className: Le,
              children: Ve.readOrEmpty("challenges.awards_view.additional_reward.title"),
            }),
          }),
          (0, ze.jsx)("div", {
            className: Qe,
            children: n(a, (e, a) =>
              (0, ze.jsx)(Te, { reward: e, index: a, initialDelay: 1200, config: s }, a),
            ),
          }),
        ],
      }),
    });
  }),
  Ge = "Decoration_79e9d3a4",
  Ke = "Decoration_ribbonWrapper_ffc91136",
  Je = "Decoration_ribbon_8248eb5a",
  Ye = "Decoration_godraysWrapper_ccc09185",
  Ze = "Decoration_raysWrapper_89a33f89",
  ea = "Decoration_godrays_bbbe74c7",
  aa = "Decoration_rays_5d5dee20",
  sa = ({ challengeID: e }) => {
    const { breakpoint: s } = l(),
      [t] = i(() => ({
        from: { opacity: 0, y: "40rem" },
        to: { opacity: 1, y: "0rem" },
        delay: 800,
        config: { duration: 300, easing: o.easeOutQuad },
      })),
      [r] = i(() => ({
        from: { opacity: 0 },
        to: { opacity: 1 },
        delay: 1e3,
        config: { duration: 300, easing: o.easeOutQuad },
      })),
      n = s.name === a.extraSmall ? a.small : s.name,
      c = B(M, e, n);
    return (0, ze.jsxs)("div", {
      className: Ge,
      children: [
        (0, ze.jsx)(d.div, {
          style: t,
          className: Ke,
          children: (0, ze.jsx)("div", { className: Je, style: { backgroundImage: `url(${c})` } }),
        }),
        (0, ze.jsx)(d.div, {
          style: r,
          className: Ye,
          children: (0, ze.jsxs)("div", {
            className: Ze,
            children: [
              (0, ze.jsx)("div", { className: ea }),
              (0, ze.jsx)("div", { className: aa }),
            ],
          }),
        }),
      ],
    });
  },
  ia = "vehicle",
  ta = "replay",
  ra = "lastCompletion",
  na = "noChallenges",
  la = j.resolve("strings"),
  ca = (e) => e.find((e) => e.name === x.Vehicles),
  da = ({ rewards: e, isReplayAvailable: a, hasOtherChallenges: s }) =>
    ca(e) ? ia : s ? (a ? ta : ra) : na,
  oa = "Footer_5ccedd39",
  ma = "Footer_messageWrapper_bbd368ee",
  ga = "Footer_divider_6344fead",
  ua = "Footer_message_237c107b",
  _a = "Footer_buttonsWrapper_44bc3951",
  ha = "Footer_button_317cab2a",
  pa = "Footer_button__secondary_caa675ff",
  wa = "Footer_buttonContent_ccb4fb",
  ya = C(() => {
    const { controls: e, model: a } = P(),
      s = a.computes.getMainRewards(),
      t = a.computes.getAdditionalRewards().length,
      r = (({ state: e, rewards: a, controls: s }) => {
        const i = ca(a);
        switch (e) {
          case ia:
            return {
              primary: {
                label: la.readOrEmpty("challenges.awards_view.footer.title.in_garage"),
                onClick: () => {
                  i && s.hangar(i.id);
                },
              },
              secondary: {
                label: la.readOrEmpty("challenges.awards_view.footer.title.affirmative"),
                onClick: s.close,
              },
            };
          case ta:
            return {
              message: la.readOrEmpty("challenges.awards_view.footer.sub_title.reply"),
              showDivider: !0,
              primary: {
                label: la.readOrEmpty("challenges.awards_view.footer.title.replay"),
                onClick: s.challenges,
              },
              secondary: {
                label: la.readOrEmpty("challenges.awards_view.footer.title.close"),
                onClick: s.close,
              },
            };
          case ra:
            return {
              primary: {
                label: la.readOrEmpty("challenges.awards_view.footer.title.affirmative"),
                onClick: s.close,
              },
              secondary: {
                label: la.readOrEmpty("challenges.awards_view.footer.title.to_challenge"),
                onClick: s.challenges,
              },
            };
          default:
            return {
              primary: {
                label: la.readOrEmpty("challenges.awards_view.footer.title.affirmative"),
                onClick: s.close,
              },
            };
        }
      })({
        state: da({
          rewards: s,
          isReplayAvailable: !a.isCompleted.get(),
          hasOtherChallenges: a.isAvailable.get(),
        }),
        rewards: s,
        controls: e,
      }),
      n = i(
        ((l = ((e) => ((e) => (0 === e ? 1100 : 1200 + 80 * e))(e) + 100)(t)),
        {
          from: { opacity: 0, pointerEvents: "none" },
          to: { opacity: 1, pointerEvents: "auto" },
          delay: l,
          config: { duration: 200, easing: o.easeOutQuad },
        }),
      );
    var l;
    return (0, ze.jsxs)(d.div, {
      className: oa,
      style: n,
      children: [
        r.message &&
          (0, ze.jsxs)("div", {
            className: ma,
            children: [
              (0, ze.jsx)("div", { className: ua, children: r.message }),
              r.showDivider && (0, ze.jsx)("div", { className: ga }),
            ],
          }),
        (0, ze.jsxs)("div", {
          className: _a,
          children: [
            (0, ze.jsx)(b, {
              theme: N.primary,
              classNames: { base: ha, content: wa },
              onClick: r.primary.onClick,
              children: r.primary.label,
            }),
            r.secondary &&
              (0, ze.jsx)(b, {
                theme: N.secondary,
                classNames: { base: g(ha, pa), content: wa },
                onClick: r.secondary.onClick,
                children: r.secondary.label,
              }),
          ],
        }),
      ],
    });
  }),
  va = "Header_674a410b",
  ba = "Header_subTitle_2e9f730e",
  xa = "Header_title_b80d58ce",
  fa = "Header_close_bc04041e",
  Ra = j.resolve("strings"),
  ja = C(() => {
    const { controls: e, model: a } = P(),
      [s] = i(() => ({
        from: { opacity: 0, y: "20rem" },
        to: { opacity: 1, y: "0rem" },
        delay: 300,
        config: { duration: 300, easing: o.easeOutQuad },
      })),
      [t] = i(() => ({
        from: { opacity: 0, y: "20rem" },
        to: { opacity: 1, y: "0rem" },
        delay: 600,
        config: { duration: 300, easing: o.easeOutQuad },
      })),
      [r] = i(() => ({
        from: { opacity: 0, pointerEvents: "none" },
        to: { opacity: 1, pointerEvents: "auto" },
        delay: 300,
        config: { duration: 300, easing: o.easeOutQuad },
      }));
    return (0, ze.jsxs)("div", {
      className: va,
      children: [
        (0, ze.jsx)(d.div, { style: s, className: ba, children: a.challengeName.get() }),
        (0, ze.jsx)(d.div, {
          style: t,
          className: xa,
          children: Ra.readOrEmpty("challenges.awards_view.title"),
        }),
        (0, ze.jsx)(d.div, {
          style: r,
          className: fa,
          children: (0, ze.jsx)(_, { onClose: e.close }),
        }),
      ],
    });
  }),
  $a = "RewardNameVehicle_7c2ca5a6",
  Na = "RewardNameVehicle_text_bde72550",
  Ia = "RewardNameVehicle_description_f36e4975",
  Sa = j.resolve("strings"),
  Aa = ({ reward: e, classNames: a }) => {
    const s = ((e) =>
      e.styleID
        ? (0, ze.jsx)(f, {
            text: Sa.readOrEmpty("challenges.awards_view.reward.description.vehicle_with_style"),
            className: Ia,
            params: { styleName: e.description },
          })
        : e.isRent
          ? Sa.readOrEmpty("challenges.awards_view.reward.description.vehicle_for_rent")
          : e.isElite
            ? Sa.readOrEmpty("challenges.awards_view.reward.description.vehicle_elite")
            : "")(e);
    return (0, ze.jsxs)(y, {
      className: g($a, a?.base),
      children: [
        (0, ze.jsx)(y.Level, { className: g(Na, a?.title), value: e.level }),
        $(e.type) && (0, ze.jsx)(y.Type, { type: e.type, premium: e.isElite }),
        (0, ze.jsx)(y.Name, { className: g(Na, a?.title), children: e.vehicleShortName }),
        (0, ze.jsx)("div", { className: Ia, children: s }),
      ],
    });
  },
  ka = {
    base: "MainRewardItem_da838484",
    reward: "MainRewardItem_reward_b3c85fa7",
    nameVehicle: "MainRewardItem_nameVehicle_7266f954",
    highlight: "MainRewardItem_highlight_fc9c5365",
    overlay: "MainRewardItem_overlay_dc19c537",
    overlay__s400x300: "MainRewardItem_overlay__s400x300_a1e16e8c",
    overlay__s600x450: "MainRewardItem_overlay__s600x450_95bf99f5",
    title: "MainRewardItem_title_e0c0efcc",
    title__credits: "MainRewardItem_title__credits_e4203d5d",
    title__gold: "MainRewardItem_title__gold_26aeea76",
    title__freeXP: "MainRewardItem_title__freeXP_2e360183",
    title__crystal: "MainRewardItem_title__crystal_f237cf49",
    title__tankXP: "MainRewardItem_title__tankXP_9f4bff9d",
    description: "MainRewardItem_description_12e12532",
    counter: "MainRewardItem_counter_6b9d50c6",
    compensation: "MainRewardItem_compensation_69211411",
    fadeInWithScale: "MainRewardItem_fadeInWithScale_e84abf56",
    slideUp: "MainRewardItem_slideUp_e84abf56",
    blink: "MainRewardItem_blink_e84abf56",
    scale: "MainRewardItem_scale_e84abf56",
    rotate: "MainRewardItem_rotate_e84abf56",
    windowIn: "MainRewardItem_windowIn_e84abf56",
    fadeOut: "MainRewardItem_fadeOut_e84abf56",
    fadeIn: "MainRewardItem_fadeIn_e84abf56",
  },
  Oa = j.resolve("strings"),
  Ca = ({ reward: e, config: a }) => {
    const s = e.overlayType,
      { assetSize: t, overlaySize: r, highlightSize: n } = a,
      [l] = i(() => ({
        from: { opacity: 0, scale: 1.2, pointerEvents: "none" },
        to: { opacity: 1, scale: 1, pointerEvents: "auto" },
        delay: 800,
        config: { duration: 300, easing: o.easeOutQuad },
      })),
      { title: c, description: m } = ((e) =>
        e.name === V
          ? {
              title: (0, ze.jsx)(f, {
                text: Oa.pluralOrEmpty(
                  "challenges.awards_view.reward.title.premium_plus",
                  Number(e.label),
                ),
                upgradeLegacy: !0,
                params: { day: e.label },
              }),
              description: Oa.readOrEmpty("challenges.awards_view.reward.description.premium_plus"),
            }
          : { title: Oe(e.label), description: e.description })(e);
    return (0, ze.jsx)("div", {
      className: ka.base,
      children: (0, ze.jsx)(d.div, {
        style: l,
        children: (0, ze.jsxs)("div", {
          className: ka.reward,
          children: [
            (0, ze.jsxs)(He, {
              reward: e,
              template: Se.MainRewards,
              children: [
                s && (0, ze.jsx)(He.Highlight, { special: s, size: n, className: ka.highlight }),
                (0, ze.jsx)(He.Image, {
                  showCounter: !0,
                  count: e.count,
                  template: Se.MainRewards,
                  image: $e(e, t),
                  isCompensation: e.isCompensation,
                  classNames: { count: ka.counter, compensation: ka.compensation },
                }),
                s &&
                  (0, ze.jsx)(He.Overlay, {
                    special: s,
                    size: r,
                    className: g(ka.overlay, ka[`overlay__${r}`]),
                  }),
              ],
            }),
            e.name === H
              ? (0, ze.jsx)(Aa, { reward: e, classNames: { base: ka.nameVehicle } })
              : (0, ze.jsxs)(ze.Fragment, {
                  children: [
                    (0, ze.jsx)("div", {
                      className: g(
                        ka.title,
                        ka[`title__${e.bonusType}`],
                        e.name === V && ka.title__gold,
                      ),
                      children: c,
                    }),
                    (0, ze.jsx)("div", { className: ka.description, children: m }),
                  ],
                }),
          ],
        }),
      }),
    });
  },
  Ea = "MainRewards_ae3b7a9e",
  za = C(() => {
    const { model: e } = P(),
      a = e.computes.getMainRewards(),
      s = ke(Se.MainRewards);
    return (0, ze.jsx)("div", {
      className: Ea,
      children: n(a, (e, a) => (0, ze.jsx)(Ca, { reward: e, config: s }, a)),
    });
  }),
  Ma = "App_54c70e4",
  Ba = "App_body_387bcfc3",
  qa = "App_content_1640b234",
  Pa = "App_rewards_af08fa77",
  Wa = "App_mainRewards_403cdeb6",
  Ha = "App_additionalRewards_81a4bb44",
  Da = "App_footer_fdbd9da3",
  Ta = "App_header_34ccd58f",
  Fa = "App_backgroundWrapper_bb0bfe54",
  Xa = "App_background_bdc368a1",
  La = "App_decorations_30e052c2",
  Qa = C(() => {
    const { controls: e, model: a } = P();
    (S(O.ESCAPE, e.close), S(O.ENTER, e.close), S(O.SPACE, e.close));
    const s = a.challengeID.get(),
      i = a.computes.getAdditionalRewards().length > 0,
      t = B(z, s);
    return (0, ze.jsxs)("div", {
      className: Ma,
      children: [
        (0, ze.jsx)("div", {
          className: Fa,
          children: (0, ze.jsx)("div", { className: Xa, style: { backgroundImage: `url(${t})` } }),
        }),
        (0, ze.jsxs)("div", {
          className: Ba,
          children: [
            (0, ze.jsx)("div", { className: Ta, children: (0, ze.jsx)(ja, {}) }),
            (0, ze.jsxs)("div", {
              className: qa,
              children: [
                (0, ze.jsxs)("div", {
                  className: Pa,
                  children: [
                    (0, ze.jsxs)("div", {
                      className: Wa,
                      children: [
                        (0, ze.jsx)("div", {
                          className: La,
                          children: (0, ze.jsx)(sa, { challengeID: s }),
                        }),
                        (0, ze.jsx)(za, {}),
                      ],
                    }),
                    i && (0, ze.jsx)("div", { className: Ha, children: (0, ze.jsx)(Ue, {}) }),
                  ],
                }),
                (0, ze.jsx)("div", { className: Da, children: (0, ze.jsx)(ya, {}) }),
              ],
            }),
          ],
        }),
      ],
    });
  });
u((0, ze.jsx)(q, { children: (0, ze.jsx)(p, { children: (0, ze.jsx)(Qa, {}) }) }))
  .then(() => m(document.getElementById("root")))
  .then(() => s());
