import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $r as a,
  $t as s,
  An as t,
  Br as i,
  Er as n,
  Fn as r,
  I as l,
  Jn as o,
  Jt as d,
  Mn as c,
  Pr as _,
  R as m,
  Rr as p,
  Xr as u,
  Xt as w,
  Yn as b,
  Yt as h,
  Zn as g,
  Zt as T,
  _ as f,
  _n as A,
  ci as x,
  di as v,
  en as P,
  fn as y,
  g as S,
  gn as N,
  h as B,
  hr as L,
  kn as j,
  ln as E,
  nn as k,
  o as I,
  oi as U,
  pn as C,
  qn as V,
  qr as W,
  r as $,
  rn as Y,
  rr as F,
  sr as O,
  ur as M,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { h as z } from "../chunks/vendor.js";
import { i as D, r as G, s as H } from "../chunks/utils.js";
import { n as q } from "../chunks/filename.js";
import { n as X, t as J } from "../chunks/useKeyup.js";
var Z = e(x(), 1),
  K = (function (e) {
    return (
      (e.BUY_BATTLE_PASS = "buyBattlePassReason"),
      (e.BUY_BATTLE_PASS_LEVELS = "buyBattlePassLevelsReason"),
      (e.BUY_MULTIPLE_BATTLE_PASS = "buyMultipleBattlePassReason"),
      (e.BUY_BATTLE_PASS_WITH_LEVELS = "buyBattlePassWithLevelsReason"),
      (e.STYLE_UPGRADE = "styleUpgradeReason"),
      (e.DEFAULT = "defaultReason"),
      e
    );
  })({}),
  [Q, ee] = A()(
    ({ observableModel: e }) => {
      const a = {
          root: e.object(),
          mainRewards: e.array("mainRewards.items"),
          additionalRewards: e.array("additionalRewards.items"),
          packageRewards: e.array("packageRewards.items"),
          starterPackRewards: e.array("starterPackRewards.items"),
          canToOpenAdditionView: L.box(!1),
        },
        s = N(() => {
          const { reason: e } = a.root.get();
          return e === K.BUY_BATTLE_PASS;
        }),
        t = N(() => {
          const { reason: e } = a.root.get();
          return e === K.BUY_BATTLE_PASS_WITH_LEVELS;
        }),
        r = N(() => {
          const { reason: e } = a.root.get();
          return e === K.BUY_MULTIPLE_BATTLE_PASS;
        }),
        l = N(() => s() || r() || t()),
        o = N(() => {
          const { reason: e } = a.root.get();
          return e === K.STYLE_UPGRADE;
        }),
        d = N(
          () =>
            l() && !a.canToOpenAdditionView.get()
              ? [...n(a.starterPackRewards.get(), i), ...n(a.packageRewards.get(), i)]
              : n(a.additionalRewards.get(), i),
          { equals: p },
        ),
        c = N(() => d().length),
        _ = N(() => c() > 0),
        m = N(() => n(a.mainRewards.get(), i), { equals: p }),
        u = N(() => {
          const e = m();
          if (1 === e.length) return e;
          const a = [...e],
            s = a[0];
          return a[1] && s ? ((a[0] = a[1]), (a[1] = s), a) : a;
        }),
        w = N(() => (a.root.get().isFinalReward ? u() : m())),
        b = N(() => w().length),
        h = N(() => {
          const { isFinalReward: e } = a.root.get();
          return 1 === b() || e;
        }),
        g = N(() => {
          const { isFinalReward: e } = a.root.get();
          return (2 !== w().length && e) || l() || o();
        }),
        T = [K.BUY_BATTLE_PASS_LEVELS, K.BUY_BATTLE_PASS_WITH_LEVELS, K.DEFAULT].includes(
          a.root.get().reason,
        ),
        f = N(() => {
          const { isPostProgressionUnlocked: e, isExtra: s, isFinalReward: t } = a.root.get();
          return e && !s && t && T;
        });
      return {
        ...a,
        computes: {
          isReasonBuy: s,
          isReasonBuyWithLevels: t,
          isMultiplePurchase: r,
          isReasonBuyCurrently: l,
          isReasonStyleUpgrade: o,
          getAdditionalRewards: d,
          getAdditionalRewardsLength: c,
          hasAdditionalRewards: _,
          getRewards: w,
          getRewardsLength: b,
          hasBigSizeReward: h,
          getFinalRewards: u,
          hasGlowAnimation: g,
          hasPostProgressionBanner: f,
        },
      };
    },
    ({ model: e, externalModel: a }) => ({
      enableToOpenAdditionView: M(() => {
        e.canToOpenAdditionView.set(!0);
      }),
      buy: a.createCallbackNoArgs("onBuyClick"),
      close: a.createCallbackNoArgs("onClose"),
      onShowPostProgression: a.createCallbackNoArgs("onShowPostProgression"),
    }),
  ),
  ae = "AdditionalRewards_c7f66cac",
  se = "AdditionalRewards_title_3afa6e1a",
  te = "AdditionalRewards_title__updateAnimation_3afa6e1a",
  ie = "AdditionalRewards_reward_79ca4edb",
  ne = "AdditionalRewards_rewardsList_532db93b",
  re = b(),
  le = R.strings.battle_pass.battlePassAwardsView,
  oe = z(({ rewards: e, pageNumber: a, className: t }) => {
    const { model: i } = ee(),
      n = i.canToOpenAdditionView.get(),
      { breakpoint: r } = o(),
      _ = r.weight >= g.large.weight ? s.Big : s.Small,
      m = c(e, {
        from: { opacity: 0, y: "20rem" },
        enter: { opacity: 1, y: "0rem" },
        trail: 100,
        config: { duration: 300, easing: G },
        onStart: () => u.sound(R.sounds.bp_reward()),
        delay: 1 === a ? 1600 - (n ? 800 : 0) : 100,
      });
    return (0, re.jsxs)("div", {
      className: U(ae, t),
      children: [
        (0, re.jsx)("div", { className: U(se, n && te), children: le.additionalRewards.subText() }),
        (0, re.jsx)("div", {
          className: ne,
          children: m((e, a) => {
            const s = a.item || a.name,
              t = d(a, _),
              i = (() => {
                const e = a.value.split("_");
                return "universal" === e[0]
                  ? { value: e[e.length - 1], valueType: k.MULTI }
                  : { value: a.value, valueType: w(a.name) };
              })(),
              n = h({ tooltipId: a.tooltipId }, Number(a.tooltipContentId), {
                ignoreShowDelay: !0,
              });
            return (0, re.jsx)(j.div, {
              className: ie,
              style: e,
              children: (0, re.jsx)(l, {
                name: s,
                image: t,
                special: a.overlayType,
                value: i.value,
                valueType: i.valueType,
                size: _,
                tooltipArgs: n,
              }),
            });
          }),
        }),
      ],
    });
  }),
  de = "Banner_d226745a",
  ce = "Banner_content_b0220cfe",
  _e = "Banner_icon_5d6fa4df",
  me = "Banner_description_ac932ff",
  pe = "Banner_title_f8c86772",
  ue = "Banner_text_6a6f5026",
  we = "Banner_buttonContainer_9bae7c89",
  be = "Banner_buttonWrapper_4e9f1fa3",
  he = "Banner_buttonGlow_d6f79d6a",
  ge = R.strings.battle_pass.battlePassAwardsView.footer,
  Te = z(({ className: e, parentRef: a }) => {
    const { model: s, controls: t } = ee(),
      { seasonStopped: i, currentLevel: n } = s.root.get();
    J({ [_.ENTER]: t.buy, [_.SPACE]: t.buy });
    const { breakpoint: r } = o(),
      l = r.weight >= g.medium.weight;
    return (0, re.jsxs)("div", {
      ref: a,
      className: U(de, e),
      children: [
        (0, re.jsxs)("div", {
          className: ce,
          children: [
            (0, re.jsx)("div", { className: _e }),
            (0, re.jsxs)("div", {
              className: me,
              children: [
                (0, re.jsx)("div", { className: pe, children: ge.bpTitle() }),
                (0, re.jsx)("div", {
                  className: ue,
                  children: n >= 45 ? ge.bpLastStagesTitle() : ge.bpInProgressTitle(),
                }),
              ],
            }),
          ],
        }),
        (0, re.jsxs)("div", {
          className: we,
          children: [
            (0, re.jsx)("div", { className: he }),
            (0, re.jsx)("div", {
              className: be,
              children: (0, re.jsx)(B, {
                disabled: i,
                type: f.main,
                size: l ? S.medium : S.small,
                onClick: t.buy,
                children: ge.bpButtonTitle(),
              }),
            }),
          ],
        }),
      ],
    });
  }),
  fe = "Footer_f09fca09",
  Ae = "Footer_base__withPostProgressionPath_67ee05f9",
  Re = "Footer_postProgressionInfo_90b6969f",
  xe = "Footer_lockImage_39ae8112",
  ve = "Footer_title_d3857cd",
  Pe = "Footer_title__highlight_97414ca4",
  ye = "Footer_buttonContainer_873ac017",
  Se = "Footer_postProgressionButton_45a39895",
  Ne = R.strings.battle_pass.battlePassAwardsView,
  Be = z(({ button: e, className: a }) => {
    const { model: s, controls: t } = ee(),
      { breakpoint: i } = o(),
      { reason: n, chapterID: r, isBaseStyleLevel: l, isPostProgressionUnlocked: d } = s.root.get(),
      c = s.computes.hasPostProgressionBanner(),
      _ = s.computes.isReasonBuyCurrently(),
      m = ((e, a, s) => {
        switch (e) {
          case K.BUY_BATTLE_PASS:
            return (0, re.jsx)(E, {
              text: Ne.mainReward.bpBuyAwardsCaption(),
              binding: { chapter: R.strings.battle_pass.chapter.fullName.$num(a) },
            });
          case K.BUY_BATTLE_PASS_WITH_LEVELS:
            return (0, re.jsx)(E, {
              text: Ne.mainReward.bpBuyWithLevels(),
              binding: { chapter: R.strings.battle_pass.chapter.fullName.$num(a) },
            });
          case K.BUY_MULTIPLE_BATTLE_PASS:
            return Ne.footer.allChaptersText();
          case K.STYLE_UPGRADE:
            return s ? Ne.footer.bpDescriptionGotStyle() : "";
          default:
            return "";
        }
      })(n, r, l),
      p = i.weight >= g.medium.weight;
    return (0, re.jsxs)("div", {
      className: U(fe, a, d && Ae),
      children: [
        c
          ? (0, re.jsxs)("div", {
              className: Re,
              children: [
                (0, re.jsx)("div", { className: xe }),
                (0, re.jsx)("div", { children: Ne.footer.postProgressionText() }),
              ],
            })
          : Boolean(m) && (0, re.jsx)("div", { className: U(ve, _ && Pe), children: m }),
        (0, re.jsxs)("div", {
          className: ye,
          "data-test-id": "buttonContainer",
          children: [
            (0, re.jsx)(B, {
              type: f.primary,
              size: p ? S.medium : S.small,
              onClick: e.onClick,
              children: e.text,
            }),
            c &&
              e.hasPostProgressionButton &&
              (0, re.jsx)(B, {
                type: f.secondary,
                size: p ? S.medium : S.small,
                onClick: t.onShowPostProgression,
                mixClass: Se,
                children: Ne.footer.postProgressionButton(),
              }),
          ],
        }),
      ],
    });
  }),
  Le = (e, a) => {
    const s = a.postfix ? `_${a.postfix}` : "";
    return ((e) => {
      const a = e.path.$dyn(`${e.name}_${e.id}`),
        s = e.path.$dyn("default");
      return a || s;
    })(e).$dyn(`${a.name}${s}`);
  },
  je = (function (e) {
    return ((e.Season = "season"), (e.Chapter = "chapter"), e);
  })({}),
  Ee = "ChapterLogo_aa1334cf",
  ke = z(() => {
    const { model: e } = ee(),
      { chapterID: a } = e.root.get(),
      s = e.computes.isMultiplePurchase()
        ? { backgroundImage: "url(R.images.gui.maps.icons.battlePass.rewards.bp_icon_triple)" }
        : {
            backgroundImage: `url(${Le({ path: R.images.gui.maps.icons.battlePass.rewards.chapterLogo, name: je.Chapter, id: a }, { name: "bp_icon" })})`,
          };
    return (0, re.jsx)("div", { className: Ee, style: s });
  }),
  Ie = "Glow_ae7a850f",
  Ue = "Glow_91b75819",
  Ce = ({ className: e }) =>
    (0, re.jsx)("div", {
      className: U(Ie, e),
      children: (0, re.jsx)("img", {
        className: Ue,
        src: "swf://gui/flash/animations/battlePass/rays.swf",
        alt: "",
      }),
    }),
  Ve = "AttachmentOverlay_cb258ef",
  We = ({ overlayType: e, rewardSize: a, className: s }) =>
    (0, re.jsx)("div", {
      className: U(Ve, s),
      style: {
        backgroundImage: `url(R.images.gui.maps.icons.customization.rarity.glowWithSign.${a}.${e})`,
      },
    }),
  $e = "Compensation_50897e74",
  Ye = v.resolve("images"),
  Fe = ({ className: e }) => {
    const a = V(
      Ye.readOrEmpty("battlePass.icons.compensation"),
      Ye.readOrEmpty("battlePass.icons.compensation_large"),
    );
    return (0, re.jsx)("div", { className: U($e, e), style: { backgroundImage: `url(${a})` } });
  },
  Oe = {
    base: "TankName_6f5fa973",
    base__wide: "TankName_base__wide_bdc02313",
    type: "TankName_type_be575ae0",
    fadeInWithScale: "TankName_fadeInWithScale_a6870619",
    slideUp: "TankName_slideUp_a6870619",
    blink: "TankName_blink_a6870619",
    scale: "TankName_scale_a6870619",
    rotate: "TankName_rotate_a6870619",
    windowIn: "TankName_windowIn_a6870619",
    fadeOut: "TankName_fadeOut_a6870619",
    fadeIn: "TankName_fadeIn_a6870619",
  },
  Me = (e, a) => ({
    backgroundImage: `url(R.images.gui.maps.icons.vehicleTypes.big.${e.replace("-", "_")}${a ? "_elite" : ""})`,
  }),
  ze = ({ isElite: e, vehicleName: a, vehicleType: s, vehicleLvl: t, isWide: i }) =>
    (0, re.jsxs)("div", {
      className: U(Oe.base, i && Oe.base__wide),
      children: [
        (0, re.jsx)("div", { className: Oe.level, children: F(t) }),
        (0, re.jsx)("div", { className: Oe.type, style: Me(s, e) }),
        (0, re.jsx)("div", { className: Oe.name, children: a }),
      ],
    }),
  De = "Text_textCenter_a832bab6",
  Ge = R.strings.battle_pass,
  He = ({ type: e, value: s }) => {
    switch (e) {
      case P.BattlaPassFinalAchievement:
        return (0, re.jsx)(E, {
          text: Ge.battlePassAwardsView.mainReward.reward(),
          binding: { name: s },
        });
      case P.TmanToken:
        return (0, re.jsx)(E, {
          classMix: De,
          text: Ge.battlePassAwardsView.mainReward.commander(),
          binding: { name: s },
        });
      case P.Gold:
      case P.Credits:
      case P.Crystal:
      case P.EquipCoin:
      case P.FreeXp:
      case P.BattlePassTaler:
        return (0, re.jsx)(T, { format: "integral", value: Number(s) });
      default:
        return (0, re.jsx)(re.Fragment, { children: a(s) });
    }
  },
  qe = {
    base: "Title_ddf5c9be",
    title: "Title_37b34825",
    base__wide: "Title_base__wide_2e63cf3",
    base__credits: "Title_base__credits_2e63cf3",
    base__gold: "Title_base__gold_2e63cf3",
    base__bptaler: "Title_base__bptaler_2e63cf3",
    base__crystal: "Title_base__crystal_2e63cf3",
    subtitle: "Title_subtitle_918f7dda",
    fadeInWithScale: "Title_fadeInWithScale_2e63cf3",
    slideUp: "Title_slideUp_2e63cf3",
    blink: "Title_blink_2e63cf3",
    scale: "Title_scale_2e63cf3",
    rotate: "Title_rotate_2e63cf3",
    windowIn: "Title_windowIn_2e63cf3",
    fadeOut: "Title_fadeOut_2e63cf3",
    fadeIn: "Title_fadeIn_2e63cf3",
  },
  Xe = R.strings.battle_pass,
  Je = ({ reward: e, size: a, className: s }) => {
    const {
        name: t,
        userName: i,
        vehicleLvl: n,
        vehicleName: r,
        vehicleType: l,
        isElite: o,
        isCollectionEntity: d,
      } = e,
      c = t === P.Vehicles;
    return (0, re.jsxs)("div", {
      className: U(qe.base, qe[`base__${a}`], qe[`base__${t}`], s),
      children: [
        (0, re.jsx)("div", {
          className: qe.title,
          children:
            c && n && r && l
              ? (0, re.jsx)(ze, {
                  vehicleLvl: n,
                  vehicleName: r,
                  vehicleType: l,
                  isElite: o || !1,
                  isWide: a === Qe.Wide,
                })
              : (0, re.jsx)(He, { type: t, value: i }),
        }),
        d && (0, re.jsx)("div", { className: qe.subtitle, children: Xe.common.collectionText() }),
      ],
    });
  },
  Ze = {
    base: "Reward_c14bb065",
    imageWrapper: "Reward_imageWrapper_ee9e0933",
    image: "Reward_image_39bfebdb",
    fadeInWithScale: "Reward_fadeInWithScale_21f091ec",
    base__updateAnimation: "Reward_base__updateAnimation_21f091ec",
    base__wide: "Reward_base__wide_21f091ec",
    base__small: "Reward_base__small_21f091ec",
    compensation: "Reward_compensation_298a4419",
    compensation__wide: "Reward_compensation__wide_725e7d79",
    compensation__small: "Reward_compensation__small_a906de0f",
    attachment: "Reward_attachment_48a1a96b",
    title: "Reward_title_eac8d89d",
    fadeIn: "Reward_fadeIn_21f091ec",
    count: "Reward_count_b77b0d34",
    slideUp: "Reward_slideUp_21f091ec",
    blink: "Reward_blink_21f091ec",
    scale: "Reward_scale_21f091ec",
    rotate: "Reward_rotate_21f091ec",
    windowIn: "Reward_windowIn_21f091ec",
    fadeOut: "Reward_fadeOut_21f091ec",
  },
  Ke = R.strings.battle_pass,
  Qe = (function (e) {
    return ((e.Normal = "normal"), (e.Wide = "wide"), (e.Small = "small"), e);
  })({}),
  ea = [P.BattlaPassFinalAchievement, P.TmanToken, P.Vehicles],
  aa = [
    $.credits,
    $.gold,
    $.crystal,
    $.xp,
    $.freeXP,
    $.equipCoin,
    P.BattlaPassFinalAchievement,
    P.TmanToken,
    P.Vehicles,
    P.PremiumPlus,
    P.BattlePassTaler,
  ],
  sa = z(({ reward: e, rewardListIndex: a }) => {
    const { model: t } = ee(),
      i = t.canToOpenAdditionView.get(),
      n = t.computes.hasBigSizeReward(),
      r = t.computes.getRewardsLength(),
      {
        overlayType: l,
        tooltipContentId: o,
        tooltipId: d,
        name: c,
        userName: _,
        value: p,
        isCompensation: u,
      } = e,
      w = (() => {
        const e = p.split("_");
        return "universal" === e[0] ? e[e.length - 1] : p;
      })(),
      b = ((h = c), !aa.includes(h) && Number(w) > 1);
    var h;
    const g = ((e) => ea.includes(e))(c) || (_ && _.length > 0),
      T = n ? (1 === r || 1 === a ? "wide" : "small") : "normal";
    return (0, re.jsxs)("div", {
      className: U(Ze.base, Ze[`base__${T}`], i && Ze.base__updateAnimation),
      children: [
        (0, re.jsx)(m, {
          ignoreShowDelay: !0,
          contentId: Number(o),
          args: { tooltipId: d },
          children: (0, re.jsxs)("div", {
            className: Ze.imageWrapper,
            children: [
              (0, re.jsx)("div", {
                className: Ze.image,
                style: D(e),
                children:
                  u && (0, re.jsx)(Fe, { className: U(Ze.compensation, Ze[`compensation__${T}`]) }),
              }),
              H(c) &&
                (0, re.jsx)(We, {
                  overlayType: l,
                  rewardSize: s.S600x450,
                  className: Ze.attachment,
                }),
              b &&
                (0, re.jsx)("div", {
                  className: Ze.count,
                  children: (0, re.jsx)(E, {
                    text: Ke.common.multiplier(),
                    binding: { multiplier: w },
                  }),
                }),
            ],
          }),
        }),
        g && (0, re.jsx)(Je, { reward: e, size: T, className: Ze.title }),
      ],
    });
  }),
  ta = "Rewards_1a8854f",
  ia = "Rewards_base__updateSize_222a87fa",
  na = z(() => {
    const { model: e } = ee(),
      a = e.canToOpenAdditionView.get(),
      s = e.computes.getRewards();
    return (0, re.jsx)("div", {
      className: U(ta, a && ia),
      children: s.map((e, a) => (0, re.jsx)(sa, { reward: e, rewardListIndex: a }, `reward-${a}`)),
    });
  }),
  ra = "Ribbon_2234841",
  la = "Ribbon_base__indentWide_72bb1f1",
  oa = z(() => {
    const { model: e } = ee(),
      { isBattlePassPurchased: a, chapterID: s } = e.root.get(),
      t = e.computes.hasBigSizeReward(),
      i = e.computes.isReasonBuyCurrently(),
      n = t || i,
      { breakpoint: r } = o(),
      l = ((e) => {
        switch (e) {
          case g.small.name:
            return "small";
          case g.medium.name:
            return "medium";
          default:
            return "large";
        }
      })(r.name),
      d = {
        backgroundImage: `url(${Le({ path: R.images.gui.maps.icons.battlePass.logo.ribbon, name: je.Chapter, id: s }, { name: "ribbon", postfix: `${l}${a ? "_with_bp" : ""}` })})`,
      };
    return (0, re.jsx)("div", { className: U(ra, n && la), style: d });
  }),
  da = "MainRewards_c825d49e",
  ca = "MainRewards_glow_31c8c598",
  _a = "MainRewards_rays_11ac61d3",
  ma = z(({ className: e }) => {
    const { model: a } = ee(),
      s = a.canToOpenAdditionView.get(),
      i = a.computes.isReasonBuyCurrently(),
      n = a.computes.hasGlowAnimation(),
      [r, l] = (0, Z.useState)(!1),
      { contentOpacity: o } = t({
        from: { contentOpacity: 1 },
        contentOpacity: s ? 1 : 0,
        config: { duration: 400 },
        onResolve: () => {
          s && l(!0);
        },
      });
    return (0, re.jsxs)("div", {
      className: U(da, e),
      children: [
        n && !s && (0, re.jsx)(Ce, { className: ca }),
        (0, re.jsx)("div", { className: _a }),
        (0, re.jsx)(oa, {}),
        i && !r
          ? (0, re.jsx)(j.div, {
              style: { opacity: o.to({ output: [1, 0] }) },
              children: (0, re.jsx)(ke, {}),
            })
          : (0, re.jsx)(na, {}),
      ],
    });
  }),
  pa = "App_1b1884ba",
  ua = "App_overlay_ce1d3259",
  wa = "App_overlay__common_f6f1f131",
  ba = "App_main_20c49be8",
  ha = "App_close_110976dc",
  ga = "App_content_d2251eca",
  Ta = "App_header_c3dc2c23",
  fa = "App_rewards_927ebd71",
  Aa = "App_rewards__additionalCentring_6f33396d",
  Ra = "App_additionalRewards_2598f029",
  xa = "App_additionalRewards__slideTop_bc21615e",
  va = "App_additionalRewards__animateSlide_9db8979b",
  Pa = "App_base__buyWithLevels_0",
  ya = "App_mainRewards_de1e5f92",
  Sa = "App_mainRewards__slideTop_bc21615e",
  Na = "App_mainRewards__animateSlide_7838291c",
  Ba = "App_footer_e0204304",
  La = "App_footer__hide_642d4e09",
  ja = "App_footer__diffTop_8dc6cdec",
  Ea = "App_banner_e0204304",
  ka = "App_banner__showPreparation_ca795627",
  Ia = R.strings.battle_pass,
  Ua = (e) =>
    e
      ? (0, re.jsx)(E, {
          text: Ia.battlePassAwardsView.header.bpTitle(),
          binding: { chapter: Ia.chapter.fullNameUppercased.$num(e) },
        })
      : Ia.battlePassAwardsView.header.bpTitleWithoutChapter(),
  Ca = (e, a) => {
    switch (e) {
      case K.BUY_BATTLE_PASS:
      case K.BUY_MULTIPLE_BATTLE_PASS:
      case K.BUY_BATTLE_PASS_WITH_LEVELS:
        return Ia.battlePassAwardsView.header.bpTitleWithoutChapter();
      case K.BUY_BATTLE_PASS_LEVELS:
      case K.STYLE_UPGRADE:
      case K.DEFAULT:
        return Ua(a);
    }
    return (console.warn("Unknown title reason: ", e), Ua(a));
  },
  Va = (e, a, s) => {
    switch (e) {
      case K.BUY_BATTLE_PASS:
      case K.BUY_MULTIPLE_BATTLE_PASS:
      case K.BUY_BATTLE_PASS_WITH_LEVELS:
        return Ia.battlePassAwardsView.header.bpBoughtText();
      case K.BUY_BATTLE_PASS_LEVELS:
        return a
          ? Ia.battlePassAwardsView.header.bpFinalLevelText()
          : Ia.battlePassAwardsView.header.bpLevelsText();
      case K.STYLE_UPGRADE:
        return s
          ? Ia.battlePassAwardsView.header.styleReceivedText()
          : Ia.battlePassAwardsView.header.styleUpgradedText();
      case K.DEFAULT:
        return a
          ? Ia.battlePassAwardsView.header.bpFinalLevelText()
          : Ia.battlePassAwardsView.header.bpLevelsText();
    }
    return (console.warn("Unknown status reason: ", e), "");
  },
  Wa = (e, a, s) =>
    s
      ? Ia.battlePassAwardsView.additionalRewards.seeMoreButtonText()
      : e
        ? (0, re.jsx)(E, {
            text: Ia.battlePassAwardsView.additionalRewards.bpRemainLevelsAwardsText(),
            binding: { remainingAwardsCount: a },
          })
        : Ia.battlePassAwardsView.additionalRewards.button(),
  $a = z(() => {
    const { model: e, controls: a } = ee(),
      {
        reason: s,
        chapterID: t,
        isFinalReward: i,
        isBaseStyleLevel: n,
        isNeedToShowOffer: l,
      } = e.root.get(),
      o = e.canToOpenAdditionView.get(),
      d = e.computes.getAdditionalRewards(),
      c = e.computes.getAdditionalRewardsLength(),
      _ = e.computes.hasAdditionalRewards(),
      m = e.computes.isReasonBuyCurrently(),
      p = e.computes.isReasonBuyWithLevels(),
      u = e.computes.isReasonStyleUpgrade(),
      w = e.computes.hasPostProgressionBanner(),
      b = e.computes.hasBigSizeReward(),
      h = e.computes.getRewards().length > 0,
      [g, T] = (0, Z.useState)(1),
      [f, A] = (0, Z.useState)(0),
      [x, v] = (0, Z.useState)(!1),
      P = m && h && !o,
      y = `${W(f)}rem`;
    r(a.close);
    const S = { title: Ca(s, t), subtitle: Va(s, i, n) },
      N = d.slice(10 * (g - 1), 10 * g),
      B = N.length,
      L = Math.ceil(c / 10),
      j = g < L,
      E = L > 1,
      k = l && !u && !j && !w,
      C = k && E,
      V = !k || C,
      $ = (0, Z.useRef)(null),
      Y = () => {
        O(() => {
          $ && $.current && A($.current.offsetHeight);
        });
      };
    ((0, Z.useEffect)(() => {
      (Y(), v(!1));
    }, [k, C]),
      (0, Z.useEffect)(() => {
        const e = () => {
          (Y(), v(!0));
        };
        return (
          window.addEventListener("resize", e),
          () => {
            window.removeEventListener("resize", e);
          }
        );
      }, []));
    const F = ((e, a, s, t, i, n) => ({
        onClick: n,
        text: Wa(i, a > t * (s + 1) ? 10 : a - t * s, e),
        hasPostProgressionButton: !e && !i,
      }))(P, c, g, B, j, () => {
        P ? a.enableToOpenAdditionView() : j ? T(g + 1) : a.close();
      }),
      M = b && _,
      z = {
        backgroundImage: t
          ? `url(${q(R.images.gui.maps.icons.battlePass.backgrounds.chapter_general, t)})`
          : "url(R.images.gui.maps.icons.battlePass.backgrounds.common)",
        "--banner-height": y,
      };
    return (0, re.jsxs)("div", {
      className: U(pa, p && o && Pa),
      style: z,
      children: [
        (0, re.jsx)("div", { className: U(ua, !t && wa) }),
        (0, re.jsxs)("div", {
          className: ba,
          children: [
            (0, re.jsx)("div", {
              className: ha,
              children: (0, re.jsx)(I, {
                caption: R.strings.menu.viewHeader.closeBtn.label(),
                type: "close",
                side: "right",
                onClick: a.close,
              }),
            }),
            (0, re.jsxs)("div", {
              className: ga,
              children: [
                (0, re.jsx)("div", {
                  className: Ta,
                  children: (0, re.jsx)(X, { title: S.title, status: S.subtitle }),
                }),
                (0, re.jsxs)("div", {
                  className: U(fa, M && Aa),
                  children: [
                    (0, re.jsx)(ma, { className: U(ya, C && Sa, C && !x && Na) }),
                    _ &&
                      (0, re.jsx)(oe, {
                        rewards: N,
                        pageNumber: g,
                        className: U(Ra, C && xa, C && !x && va),
                      }),
                  ],
                }),
              ],
            }),
            V && (0, re.jsx)(Be, { button: F, className: U(Ba, C && La, !k && ja) }),
            k && (0, re.jsx)(Te, { className: U(Ea, E && ka), parentRef: $ }),
          ],
        }),
      ],
    });
  });
y(
  new C()
    .add(Y)
    .addWithProps(Q, {})
    .render((0, re.jsx)($a, {})),
);
