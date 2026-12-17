import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $n as t,
  Ar as a,
  Dn as s,
  Dr as r,
  Fn as n,
  Gi as o,
  In as i,
  La as l,
  Or as c,
  Pi as d,
  Pr as u,
  Qn as _,
  Ti as m,
  Tr as b,
  Vr as p,
  Wr as v,
  Xa as f,
  aa as g,
  ai as h,
  an as y,
  ao as x,
  ar as N,
  ci as B,
  cr as j,
  dn as I,
  dr as E,
  ea as A,
  en as C,
  eo as k,
  fi as P,
  fn as T,
  fo as S,
  ga as w,
  hi as M,
  hn as W,
  hr as O,
  in as D,
  jn as L,
  jr as V,
  kr as H,
  li as z,
  lr as $,
  mi as F,
  mn as U,
  no as G,
  oa as q,
  on as Q,
  pn as J,
  pr as K,
  qr as Y,
  ro as X,
  rr as Z,
  sn as ee,
  so as te,
  ui as ae,
  un as se,
  ur as re,
  xr as ne,
  zi as oe,
  zr as ie,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { n as le, t as ce } from "../chunks/divider.js";
import { a as de, i as ue, n as _e, r as me } from "../chunks/user_account_model.js";
var be = (function (e) {
    return ((e.Hangar = "hangar"), (e.Default = "default"), e);
  })({}),
  [pe, ve] = O("HeaderStateModel")((e) => ({ features: e.observableModel.dict("features") })),
  [fe, ge] = O()(
    ({ observableModel: e }) => ({
      ...e.primitives(["pageTitle", "backNavigationDescription", "backNavigationAllowed"]),
      infoButtons: e.arrayClone("infoButtons"),
    }),
    ({ externalModel: e }) => ({
      navigateTo: e.createCallback((e) => ({ name: e }), "onNavigate"),
      doInfoAction: e.createCallback((e) => ({ index: e }), "onInfoAction"),
    }),
  ),
  [he, ye] = O("CurrentVehicleInfoProvider")(({ observableModel: e }) => {
    const t = { vehicles: e.dictRef("vehicles") };
    return {
      vehicle: K.shallow(() => {
        try {
          const e = t.vehicles.entries()[0];
          if (e) {
            const [, t] = e;
            return JSON.parse(t.get());
          }
        } catch (e) {
          console.error("Error parsing JSON for current vehicle:", e);
        }
      }),
    };
  }, w),
  [xe, Ne] = O("HeaderProvider")(({ observableModel: e }) => e.primitives(["oldStyle"]), w),
  Be = "playerReady",
  je = "searchingBattle",
  Ie = "battleReady",
  [Ee, Ae] = O("PrebattleProvider")(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives([
            "currentMode",
            "currentModeId",
            "battleStatus",
            "queueType",
            "battleButtonAlwaysOn",
          ]),
          states: e.dict("states"),
          battleVehicle: e.transform((e) => {
            if (s(e.type)) return { ...e, type: e.type };
          }, "battleVehicle"),
        },
        a = K.primitive(() => t.battleStatus.get() === je),
        r = K.primitive(() => t.battleStatus.get() === Ie);
      return { ...t, computes: { isSearchingBattle: a, isBattleReady: r } };
    },
    ({ externalModel: e }) => ({
      actionPrebattle: e.createCallback((e) => ({ action: e }), "onAction"),
    }),
  ),
  [Ce, ke] = O("PremiumShopProvider")(
    ({ observableModel: e }) => ({ ...e.primitives({ isPremiumShop: "premiumShopEnabled" }) }),
    ({ externalModel: e }) => ({
      openPremiumShop: e.createCallbackNoArgs("onOpenExternalPremiumShop"),
    }),
  ),
  [Pe, Te] = O("TutorialProvider")(
    ({ observableModel: e }) => {
      const t = { triggers: e.arrayClone("triggers.items") },
        a = K.primitive(() => t.triggers.get().length);
      return { ...t, computes: { triggersCount: a } };
    },
    ({ externalModel: e }) => ({
      onTriggerActivated: e.createCallback(
        (e, t, a) => ({ componentId: e, triggerType: t, state: a }),
        "onTriggerActivated",
      ),
    }),
  ),
  Se = e(x(), 1),
  [we, Me] = O("BattleStartProvider")(
    ({ observableModel: e }) => ({ tooltip: e.object("tooltip") }),
    w,
  );
var We = "active",
  Oe = "ready",
  Re = "notReady",
  De = "disabled";
var Le = {
    backgroundEffect: "BackgroundEffects_backgroundEffect_7bb0c1b5",
    base: "BackgroundEffects_47bdcaf9",
    backgroundEffect__rays: "BackgroundEffects_backgroundEffect__rays_4ebbd8d0",
  },
  Ve = e(M(), 1),
  He = "rays";
var ze = (0, Se.memo)(function ({ buttonState: e, className: t }) {
    const a = e === We ? [He] : [];
    const s = S.resolve("videos"),
      r = v(a, {
        from: { opacity: 0 },
        enter: { opacity: 1 },
        leave: { opacity: 0 },
        config: { duration: 100 },
        trail: 500,
      });
    return (0, Ve.jsx)("div", {
      className: X(Le.base, t),
      children: r((e, t) =>
        (0, Ve.jsx)(ie.div, {
          style: e,
          children: (0, Ve.jsx)(
            T,
            {
              loop: !0,
              autoplay: !0,
              src: s.readOrEmpty(`header_footer.battle_button.${t}`),
              className: X(Le.backgroundEffect, Le[`backgroundEffect__${t}`]),
            },
            t,
          ),
        }),
      ),
    });
  }),
  $e = "ButtonEffects_merged_86ab891d",
  Fe = "ButtonEffects_bdb5411e",
  Ue = (0, Se.memo)(function ({ className: e, onAnimationStarted: t }) {
    const a = S.resolve("videos"),
      s = z({ value: "small" }, { large: { value: "large" } });
    return (0, Ve.jsx)("div", {
      className: X(Fe, e),
      children: (0, Ve.jsx)(
        T,
        {
          autoplay: !0,
          loop: !0,
          onPlay: t,
          src: a.readOrEmpty(`header_footer.battle_button.foreground_${s.value}`),
          className: $e,
        },
        `glitterEffect-${s.value}`,
      ),
    });
  }),
  Ge = {
    textGlow: "ButtonText_textGlow_89301672",
    base: "ButtonText_841a3b01",
    base__ready: "ButtonText_base__ready_5e741ba3",
    breath: "ButtonText_breath_5e741ba3",
    textWrapper: "ButtonText_textWrapper_535d5dc6",
    base__disabled: "ButtonText_base__disabled_5e741ba3",
    text: "ButtonText_text_b56e6fa7",
    base__active: "ButtonText_base__active_5e741ba3",
    base__notReady: "ButtonText_base__notReady_5e741ba3",
    textOverlay: "ButtonText_textOverlay_1bcba7de",
  };
function qe({ buttonState: e, buttonText: t, animationActive: a, onAnimationEnded: s }) {
  const r = p({
    opacity: a ? 0.9 : 0,
    config: { duration: a ? 3600 : 1e3, easing: a ? G.easeInCirc : G.easeOutCirc },
    onRest: () => {
      a && s();
    },
  });
  return e === We
    ? (0, Ve.jsx)(ie.div, { className: Ge.textGlow, style: r, children: t })
    : e === Oe
      ? (0, Ve.jsx)("div", { className: Ge.textGlow, children: t })
      : null;
}
var Qe = j(function ({
    actionType: e,
    buttonState: t,
    animationActive: a,
    onAnimationEnded: s,
    className: r,
  }) {
    const n = Ae(),
      o = S.resolve("strings"),
      i = te.toUpperCase(
        o.readOrEmpty(
          (function (e, t) {
            return "battleStartAction" === e
              ? "menu.headerButtons.battle.button.battle"
              : t
                ? "menu.headerButtons.notReady"
                : "menu.headerButtons.ready";
          })(e, n.model.states.get(Be)),
        ),
      );
    return (0, Ve.jsxs)("div", {
      className: X(Ge.base, Ge[`base__${t}`], r),
      children: [
        (0, Ve.jsx)(I, {
          classNames: { base: Ge.textWrapper, text: Ge.text, textOverlay: Ge.textOverlay },
          children: i,
        }),
        (0, Ve.jsx)(qe, { buttonState: t, buttonText: i, animationActive: a, onAnimationEnded: s }),
      ],
    });
  }),
  Je = {
    background: "ButtonWrapper_background_5f66b44f",
    border: "ButtonWrapper_border_4e5ba0c2",
    button: "ButtonWrapper_button_ac00a3ae",
    button__disabled: "ButtonWrapper_button__disabled_5b8e9d9",
    background__disabled: "ButtonWrapper_background__disabled_4ab5c051",
    background__notReady: "ButtonWrapper_background__notReady_d27296f9",
    background__ready: "ButtonWrapper_background__ready_2853577d",
    background__appear: "ButtonWrapper_background__appear_22cf4f98",
    fadeIn: "ButtonWrapper_fadeIn_d27296f9",
    background__dissapear: "ButtonWrapper_background__dissapear_6a20b5f2",
    flicker: "ButtonWrapper_flicker_d27296f9",
    content: "ButtonWrapper_content_a523ce6e",
    button__ready: "ButtonWrapper_button__ready_d27296f9",
    button__notReady: "ButtonWrapper_button__notReady_d27296f9",
    overlay: "ButtonWrapper_overlay_ccea80e8",
  },
  Ke = [Oe, Re],
  Ye = j(function ({
    buttonState: e,
    transitionActive: t,
    transitionFromState: s,
    actionType: r,
    children: n,
    className: o,
  }) {
    const l = Me(),
      c = Ae(),
      d = (function (e) {
        const t = S.resolve("views"),
          { header: s, body: r, note: n, alert: o } = e,
          i = 0 !== e.contentId,
          l = (0, Se.useMemo)(() => ({ header: s, body: r, note: n, alert: o }), [s, r, n, o]);
        return a({
          disabled: !(i || s || r || n || o),
          contentId: i
            ? e.contentId
            : t.read((e) =>
                e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId"),
              ),
          decoratorId: i
            ? void 0
            : t.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
          args: i ? void 0 : l,
        });
      })(l.model.tooltip.get()),
      u = e === De;
    const _ = s && Ke.includes(s) && Ke.includes(e);
    return (0, Ve.jsx)("div", {
      ...(u && d),
      className: o,
      children: (0, Ve.jsxs)(i, {
        theme: i.themes.custom,
        disabled: u,
        autoAlignContent: !1,
        onClick: function () {
          u || c.controls.actionPrebattle(r);
        },
        className: X(Je.button, Je[`button__${e}`]),
        classNames: {
          background: X(Je.background, Je[`background__${e}`], t && !_ && Je.background__appear),
          content: Je.content,
          border: Je.border,
          overlay: Je.overlay,
        },
        "data-test-id": "battleButton",
        soundTarget: "battleButton",
        children: [
          t &&
            !_ &&
            (0, Ve.jsx)("div", {
              className: X(Je.background, Je.background__dissapear, Je[`background__${s}`]),
            }),
          n,
        ],
      }),
    });
  }),
  Xe = {
    hoverOverlay: "BattleButton_hoverOverlay_5196983d",
    buttonEffects: "BattleButton_buttonEffects_53b5d8e2",
    reflector: "BattleButton_reflector_47e1d14b",
    backgroundEffects: "BattleButton_backgroundEffects_815ae971",
    base: "BattleButton_40c20cf8",
    fadeIn: "BattleButton_fadeIn_ea4cde73",
    reflector__ready: "BattleButton_reflector__ready_ea4cde73",
    reflector__notReady: "BattleButton_reflector__notReady_a8ef3bf5",
    desaturation: "BattleButton_desaturation_fb74a8a1",
    desaturation__hidden: "BattleButton_desaturation__hidden_6167cc9c",
    buttonText: "BattleButton_buttonText_8108fe79",
  },
  Ze = "FightButton",
  et = "enabled_change",
  tt = Z("BattleButton", Xe.base),
  at = j(function ({ classNames: e }) {
    const t = Ae(),
      [a, s] = (0, Se.useState)(!1),
      [r, n] = (0, Se.useState)(!1),
      [o, i] = (0, Se.useState)(),
      { model: l, controls: c } = Te(),
      d = l.computes.triggersCount(),
      _ = u(),
      m = "BATTLE_ROYALE_TOURNAMENT" === t.model.queueType.get(),
      b = "TRAINING" === t.model.currentMode.get(),
      p =
        (!t.model.states.get("playerCreator") && !b && t.model.states.get("readinessAvailable")) ||
        m
          ? "readyAction"
          : "battleStartAction",
      v = (function (e, t, a) {
        return t ? De : "battleStartAction" === e ? We : a ? Re : Oe;
      })(p, !t.model.states.get("actionEnabled"), t.model.states.get(Be)),
      f = B(v),
      h = v === De;
    return (
      (0, Se.useEffect)(
        () =>
          oe(() => {
            const e = g(l.triggers.get(), (e) => e.componentId === Ze);
            ((d > 0 && e) || (f && v !== f)) && c.onTriggerActivated(Ze, et, !0);
          }),
        [v, c, l.triggers, f, d],
      ),
      (0, Se.useEffect)(() => {
        f &&
          v !== f &&
          (n(!0),
          i(f),
          _.run(() => {
            n(!1);
          }, 600));
      }, [_, v, f]),
      (0, Se.useLayoutEffect)(
        () => () => {
          c.onTriggerActivated(Ze, et, !1);
        },
        [],
      ),
      (0, Ve.jsxs)(tt, {
        className: e?.base,
        id: "fight-button",
        children: [
          (0, Ve.jsx)(ze, { buttonState: v, className: X(Xe.backgroundEffects, e?.effect) }),
          (0, Ve.jsxs)(Ye, {
            actionType: p,
            buttonState: v,
            transitionActive: r,
            transitionFromState: o,
            className: e?.content,
            children: [
              !h && (0, Ve.jsx)("div", { className: X(Xe.reflector, Xe[`reflector__${v}`]) }),
              v === We &&
                (0, Ve.jsx)(Ue, { className: Xe.buttonEffects, onAnimationStarted: () => s(!0) }),
              (0, Ve.jsx)("div", { className: Xe.hoverOverlay }),
              (0, Ve.jsx)("div", { className: X(Xe.desaturation, !h && Xe.desaturation__hidden) }),
              (0, Ve.jsx)(Qe, {
                actionType: p,
                buttonState: v,
                animationActive: a,
                onAnimationEnded: () => s(!1),
                className: Xe.buttonText,
              }),
            ],
          }),
        ],
      })
    );
  }),
  st = (0, Se.memo)(({ options: e, ...t }) =>
    (0, Ve.jsx)(we, { options: e, children: (0, Ve.jsx)(at, { ...t }) }),
  );
function rt() {
  const e = U().paramsStruct.routeType;
  return "string" == typeof e ? e : be.Default;
}
var nt = {
    border: "InfoButton_border_f3a2eae1",
    base: "InfoButton_74c97479",
    base__smallSize: "InfoButton_base__smallSize_c40e1b5c",
    base__mediumSize: "InfoButton_base__mediumSize_f347ecd3",
    content: "InfoButton_content_1cc251f9",
    content__label: "InfoButton_content__label_a89c101d",
    label: "InfoButton_label_5a5ddc63",
    icon: "InfoButton_icon_c58f1a93",
  },
  ot = { small: "small", medium: "medium" },
  it = { [ot.small]: 16, [ot.medium]: 24 },
  lt = (0, Se.forwardRef)(function (
    { size: e, infoType: t, label: a, tooltipHeader: s, tooltipBody: r, classNames: n = {}, ...o },
    l,
  ) {
    const d = s || r,
      u = c({ header: s, body: r }),
      _ = P(e, ae);
    return (0, Ve.jsxs)(i, {
      ...o,
      onClick: function (e) {
        (d && u.onClick(), o.onClick?.(e));
      },
      onMouseEnter: function (e) {
        (d && u.onMouseEnter(e), o.onMouseEnter?.(e));
      },
      onMouseLeave: function (e) {
        (u.onMouseLeave(), o.onMouseLeave?.(e));
      },
      ref: l,
      size: i.sizes.small,
      theme: i.themes.secondary,
      autoAlignContent: !1,
      className: X(nt.base, nt[`base__${e}Size`], o.className),
      classNames: { ...n, content: X(nt.content, a && nt.content__label, n?.content) },
      children: [
        (0, Ve.jsx)("div", { className: nt.border }),
        (0, Ve.jsx)(N, {
          className: nt.icon,
          path: `header_footer.info_icon_${t}_${_}`,
          height: it[e],
          width: it[e],
        }),
        a && (0, Ve.jsx)("div", { className: nt.label, children: a }),
      ],
    });
  });
lt.sizes = ot;
var ct = "NavigationBar_425ae997",
  dt = "NavigationBar_button_c5ece62",
  ut = "NavigationBar_button__backNavigation_7dc54008",
  _t = "NavigationBar_label_4840a20f",
  mt = "NavigationBar_icon_95c9bdbb",
  bt = "NavigationBar_iconImage_e695cd8e",
  pt = "NavigationBar_iconImage__default_dfd5b7a7",
  vt = "NavigationBar_iconImage__hover_c132ba6f",
  ft = "NavigationBar_iconImage__active_fbf5db52",
  gt = "NavigationBar_button__garageNavigation_69a10af0",
  ht = "NavigationBar_divider_7592acb0",
  yt = "NavigationBar_pageTitle_5847696c",
  xt = "NavigationBar_hiddenLabel_1fa48c6e",
  Nt = "NavigationBar_base__ready_69a10af0",
  Bt = "NavigationBar_base__animating_69a10af0",
  jt = "NavigationBar_hiddenLabelInner_8490d7c",
  It = "NavigationBar_infoButton_8aaee3f9",
  Et = "NavigationBar_infoButton__last_efa963fb";
function At({ classNames: e = {} }) {
  return (0, Ve.jsxs)("div", {
    className: X(mt, e.icon),
    children: [
      (0, Ve.jsx)("div", { className: X(bt, pt, e.iconImage, e.iconImage__default) }),
      (0, Ve.jsx)("div", { className: X(bt, vt, e.iconImage, e.iconImage__hover) }),
      (0, Ve.jsx)("div", { className: X(bt, ft, e.iconImage, e.iconImage__active) }),
    ],
  });
}
var Ct = j(function ({
    classNames: e = {},
    className: t,
    garageNavigationAllowed: a,
    battleButtonVisible: s,
  }) {
    const { model: r, controls: n } = ge(),
      o = ne(),
      i = S.resolve("strings"),
      l = r.pageTitle.get(),
      c = r.backNavigationAllowed.get(),
      u = r.backNavigationDescription.get(),
      _ = r.infoButtons.get();
    function m(e) {
      o.play("mouse-enter", { target: "NavigationButton", original: e });
    }
    function b(e) {
      return function () {
        n.doInfoAction(e);
      };
    }
    const p = F(),
      v = S.resolve("intl"),
      f = (0, Se.useRef)(null),
      [g, h] = (0, Se.useState)(0),
      [y, x] = (0, Se.useState)(!1),
      [N, B] = (0, Se.useState)(!1);
    Y(() => {
      (x(!0), h(f.current?.offsetWidth ? f.current?.offsetWidth + 1 : 0));
      const e = d(() => B(!0));
      return () => {
        (x(!1), h(0), B(!1), e());
      };
    }, [p.screenWidthRem, p.breakpoint.name, a, s, c, u, l]);
    const j = z({ value: lt.sizes.small }, { extraLarge: { value: lt.sizes.medium } });
    return (0, Ve.jsxs)("div", {
      className: X(ct, y && Nt, N && Bt, t, e.base),
      children: [
        (0, Ve.jsxs)(le, {
          className: X(ht, e.divider),
          children: [
            a &&
              (0, Ve.jsxs)("div", {
                className: X(dt, gt, e.button, e.button__garageNavigation),
                "data-test-id": "garageButton",
                onClick: function (e) {
                  (o.play("click", { target: "NavigationButton", original: e }),
                    n.navigateTo("garage"));
                },
                onMouseEnter: m,
                children: [
                  (0, Ve.jsx)(At, { classNames: e }),
                  (0, Ve.jsx)("div", {
                    className: X(_t, e.label),
                    children: v.toUpperCase(i.readOrEmpty("menu.headerButtons.hangar")),
                  }),
                ],
              }),
            c &&
              (0, Ve.jsx)(Ve.Fragment, {
                children: (0, Ve.jsxs)("div", {
                  className: X(dt, ut, e.button, e.button__backNavigation),
                  onClick: function (e) {
                    (o.play("click", { target: "NavigationButton", original: e }),
                      n.navigateTo("back"));
                  },
                  onMouseEnter: m,
                  children: [
                    (0, Ve.jsx)(At, { classNames: e }),
                    (0, Ve.jsx)("div", {
                      className: X(_t, e.label),
                      children: v.toUpperCase(i.readOrEmpty("menu.headerButtons.navigation.back")),
                    }),
                    u &&
                      (0, Ve.jsx)("div", {
                        ref: f,
                        className: X(xt, e.hiddenLabel),
                        style: { "--width": `${g}px` },
                        children: (0, Ve.jsx)(ee, { className: jt, text: v.toUpperCase(u) }),
                      }),
                  ],
                }),
              }),
            l &&
              (0, Ve.jsx)(Ve.Fragment, {
                children: (0, Ve.jsx)("div", {
                  className: X(yt, e.title),
                  children: (0, Ve.jsx)(ee, { text: v.toUpperCase(l) }),
                }),
              }),
          ],
        }),
        _.length > 0 &&
          A(_, (t, a) =>
            (0, Ve.jsx)(
              "div",
              {
                className: X(It, a === _.length - 1 && Et, e?.infoButton),
                children: (0, Ve.jsx)(lt, {
                  size: j.value,
                  onClick: b(a),
                  infoType: t.type,
                  label: t.label,
                  tooltipHeader: t.tooltipHeader,
                  tooltipBody: t.tooltipBody,
                }),
              },
              a,
            ),
          ),
      ],
    });
  }),
  kt = (function (e) {
    return (
      (e[(e.UNDEFINED = 0)] = "UNDEFINED"),
      (e[(e.ADD_NEEDED = 1)] = "ADD_NEEDED"),
      (e[(e.ADDED = 2)] = "ADDED"),
      (e[(e.CONFIRMATION_SENT = 3)] = "CONFIRMATION_SENT"),
      (e[(e.CONFIRMED = 4)] = "CONFIRMED"),
      (e[(e.PROCESSING = 5)] = "PROCESSING"),
      e
    );
  })({}),
  Pt = "PlayersProfile_b15b3eb3",
  Tt = "PlayersProfile_playerInfo_89f70778",
  St = "PlayersProfile_playerInfoWrapper_2ed6c121",
  wt = "PlayersProfile_badgeWrapper_910cac78",
  Mt = "PlayersProfile_suffixBadgeWrapper_a4096e4e",
  Wt = "PlayersProfile_badge_4050c3e9",
  Ot = "PlayersProfile_text_99417432",
  Rt = "PlayersProfile_text__name_2ed6c121",
  Dt = "PlayersProfile_text__teamKiller_8bf5e412",
  Lt = "PlayersProfile_base__alertVisible_9b40d452",
  Vt = "PlayersProfile_anonymizerIcon_8632eb46",
  Ht = "PlayersProfile_alertIcon_b8de5d15",
  zt = S.resolve("strings"),
  $t = Z("PlayersProfile", Pt, { variants: { alertVisible: { true: Lt } } }),
  Ft = new Set([kt.ADD_NEEDED, kt.ADDED]),
  Ut = { width: "48rem", height: "48rem", marginLeft: "-35rem" },
  Gt = j(function () {
    const e = ne(),
      a = c({
        header: zt.readOrEmpty("tooltips.header.account.header"),
        body: zt.readOrEmpty("tooltips.header.account.body"),
      }),
      { model: s, controls: r } = me(),
      {
        userName: n,
        badgeID: o,
        isInClan: i,
        clanAbbrev: l,
        suffixBadgeID: d,
        teamKiller: u,
        hasSteamAccount: _,
        steamEmailStatus: m,
        anonymized: b,
        email: p,
      } = s.userInfo.get(),
      v = V(
        "AccountCompletion",
        (0, Se.useMemo)(() => [p], [p]),
      ),
      f = _ && Ft.has(m);
    const g = P(Q.Badge.sizes.x48x48, Q.Badge.sizes.x80x80),
      h = P(Q.Stripe.sizes.medium, Q.Stripe.sizes.big);
    return (0, Ve.jsxs)($t, {
      alertVisible: f,
      children: [
        (0, Ve.jsxs)(Q, {
          ...a,
          className: Tt,
          onClick: function (t) {
            (e.play("click", { target: "player-info", original: t }),
              a.onClick(),
              r.openAccountDashboard());
          },
          onMouseEnter: function (t) {
            (e.play("mouse-enter", { target: "player-info", original: t }), a.onMouseEnter(t));
          },
          children: [
            o > 0 &&
              (0, Ve.jsx)("div", {
                className: wt,
                children: (0, Ve.jsx)(Q.Badge, {
                  badgeId: String(o),
                  width: 48,
                  height: 48,
                  size: g,
                  className: Wt,
                }),
              }),
            (0, Ve.jsxs)(Q.Wrapper, {
              className: St,
              children: [
                (0, Ve.jsx)(Q.Name, {
                  className: X(Ot, Rt, u && Dt),
                  children: (0, Ve.jsx)(ee, { text: n }),
                }),
                i &&
                  (0, Ve.jsx)(Q.ClanTag, {
                    className: Ot,
                    children: (0, Ve.jsx)(t, {
                      upgradeLegacy: !0,
                      path: "common.clanTag",
                      params: { abbrev: l },
                    }),
                  }),
              ],
            }),
            d > 0 &&
              (0, Ve.jsx)("div", {
                className: Mt,
                children: (0, Ve.jsx)(Q.Stripe, {
                  badgeId: String(d),
                  size: h,
                  stripeIcon: Q.Stripe.icons.stripe.medium,
                  stipeBadgeIcon: Q.Stripe.icons.badge.medium,
                  style: Ut,
                }),
              }),
            b && (0, Ve.jsx)("div", { className: Vt }),
          ],
        }),
        f && (0, Ve.jsx)("div", { ...v, className: Ht }),
      ],
    });
  }),
  qt = (0, Se.memo)(({ options: e, ...t }) =>
    (0, Ve.jsx)(_e, { options: e, children: (0, Ve.jsx)(Gt, { ...t }) }),
  ),
  Qt = "Premiums_e458a55f",
  Jt = "Premiums_subscription_5299180c",
  Kt = "Premiums_subscription__unavailable_86efdd6c",
  Yt = "Premiums_text_82711911",
  Xt = "Premiums_text__premShop_a067f33c",
  Zt = "Premiums_divider_268fb4cd",
  ea = "Premiums_wotPlusImg_195105fb",
  ta = "Premiums_wotPlusImg__disabled_8e8e6ceb",
  aa = "Premiums_wotPlusImg__pro_798bc63",
  sa = "Premiums_alertIcon_da4f2f9b",
  ra = "Premiums_premiumImg_d5d73467",
  na = "Premiums_premiumImg__disabled_12a94c05",
  oa = "Premiums_premiumShopImg_99a91f62",
  ia = Z("PremiumShop", X(Qt, "Premiums_base__clickable_dd8e69b8")),
  la = S.resolve("strings");
function ca() {
  const { model: e, controls: t } = ke(),
    a = ne(),
    s = c({
      header: la.readOrEmpty("tooltips.header.premShop.header"),
      body: la.readOrEmpty("tooltips.header.premShop.body"),
    });
  if (e.premiumShopEnabled.get())
    return (0, Ve.jsxs)(ia, {
      ...s,
      onClick: function (e) {
        (s.onClick(),
          a.play("click", { target: "premium-shop", original: e }),
          t.openPremiumShop());
      },
      onMouseEnter: function (e) {
        (s.onMouseEnter(e), a.play("mouse-enter", { target: "premium-shop", original: e }));
      },
      children: [
        (0, Ve.jsx)("div", { className: oa }),
        (0, Ve.jsx)("div", {
          className: X(Yt, Xt),
          children: la.readOrEmpty("menu.headerButtons.btnLabel.premShop"),
        }),
      ],
    });
}
var da = (function (e) {
    return ((e.Inactive = "Inactive"), (e.Active = "Active"), (e.Cancelled = "Cancelled"), e);
  })({}),
  ua = Z("Premiums", Qt),
  _a = S.resolve("strings"),
  ma = S.resolve("aliases"),
  ba = S.resolve("views");
var pa = j(function ({ className: e }) {
    const s = ne(),
      n = a({
        resId: ma.read((e) => e.lobby_header.default.UserAccount("resId")),
        contentId: ma.read((e) => e.common.tooltip.Backport("resId")),
        decoratorId: R.invalid("resId"),
        args: { tooltipId: "ammunitionEmptySlot", tooltipArgs: '["#tooltips:header/premium_buy"]' },
      }),
      { model: o, controls: i } = me(),
      l = o.wotPlus.get(),
      d = o.benefits.get(),
      u = o.proBenefits.get(),
      _ = o.subscriptionPrimitives.isCnRealm.get(),
      m = o.getTooltipVariant(),
      b = (function (e) {
        if (void 0 === e) return null;
        const { unit: t, value: a } = e;
        return "days" === t
          ? { unit: "day", value: a }
          : "hours" === t
            ? { unit: "hour", value: a }
            : { unit: "hour", value: 1 };
      })(o.premiums.basic.get()),
      { type: p, state: v, isWotPlusEnabled: f } = l,
      { state: g } = o.premiumAccount.get(),
      h = (0, Se.useRef)(!1),
      y = r(
        "wot_plus_header_widget",
        (0, Se.useMemo)(
          () => ({
            ...l,
            bonuses: d,
            proBonuses: u,
            isCnRegion: _,
            tooltipVariant: m,
            resId: ba.read((e) => e.mono.hangar.tooltips("resId")),
          }),
          [l, d, u, _, m],
        ),
        { showDelay: 50 },
      ),
      x = c({ body: _a.readOrEmpty("subscription.headerButton.tooltip.unavailable") });
    const B = v && v === ue.Active;
    return (0, Ve.jsxs)(ua, {
      className: e,
      children: [
        (0, Ve.jsxs)("div", {
          ...(f ? y : x),
          className: X(Jt, !f && Kt),
          "data-test-id": "wotPlus",
          onClick: f
            ? function (e) {
                ((h.current = !0),
                  y.onClick(),
                  s.play("click", { target: "premiums:wot-plus", original: e }),
                  requestAnimationFrame(() => {
                    i.openWotPlusSubscriptionPage();
                  }));
              }
            : void 0,
          onMouseEnter: function (e) {
            h.current ||
              (f ? y?.onMouseEnter(e) : x?.onMouseEnter(e),
              s.play("mouse-enter", { target: "premiums:wot-plus", original: e }));
          },
          children: [
            (0, Ve.jsx)("div", { className: X(ea, !B && ta, p === de.Pro && B && aa) }),
            (0, Ve.jsx)("div", {
              className: Yt,
              children: _a.readOrEmpty(
                v === ue.Active || v === ue.Cancelled
                  ? "subscription.headerButton.state.active"
                  : "subscription.headerButton.state.available",
              ),
            }),
            v === ue.Cancelled &&
              (0, Ve.jsx)(N, { path: "subscription.alert_icon", className: sa }),
          ],
        }),
        (0, Ve.jsx)(ce, { className: Zt }),
        (0, Ve.jsxs)("div", {
          ...n,
          className: Jt,
          "data-test-id": "premium",
          onClick: function (e) {
            (n.onClick(),
              s.play("click", { target: "premiums:premium", original: e }),
              i.openPremiumSubscriptionPage());
          },
          onMouseEnter: function (e) {
            (n.onMouseEnter(e), s.play("mouse-enter", { target: "premiums:premium", original: e }));
          },
          children: [
            (0, Ve.jsx)("div", { className: X(ra, g === da.Inactive && na) }),
            (0, Ve.jsx)("div", {
              className: Yt,
              children:
                g === da.Active && b
                  ? (0, Ve.jsx)("span", {
                      children: (0, Ve.jsx)(t, {
                        path: `menu.timeLeft.short.${b.unit}`,
                        params: { [b.unit]: Math.ceil(b.value) },
                        upgradeLegacy: !0,
                      }),
                    })
                  : (0, Ve.jsx)("span", { children: _a.readOrEmpty("menu.common.premiumBuy") }),
            }),
          ],
        }),
      ],
    });
  }),
  va = (0, Se.memo)(({ options: e, ...t }) =>
    (0, Ve.jsx)(_e, { options: e, children: (0, Ve.jsx)(pa, { ...t }) }),
  ),
  fa = "UserProfile_2146e52",
  ga = "UserProfile_divider_4a395a41",
  ha = S.resolve("aliases"),
  ya = ha.read((e) => e.lobby_header.default.UserAccount("resId")),
  xa = ha.read((e) => e.lobby_header.default.PremShop("resId"));
function Na({ className: e }) {
  const t = n(ya);
  return (0, Ve.jsx)("div", {
    className: X(fa, e),
    children: (0, Ve.jsxs)(le, {
      className: ga,
      children: [
        t && (0, Ve.jsx)(qt, { options: { rootId: ya } }),
        t && (0, Ve.jsx)(va, { options: { rootId: ya } }),
        xa && (0, Ve.jsx)(ca, {}),
      ],
    }),
  });
}
var Ba = j(function ({ garageNavigationAllowed: e, battleButtonVisible: t, classNames: a }) {
    return rt() === be.Hangar
      ? (0, Ve.jsx)(Na, { className: a?.userProfile })
      : (0, Ve.jsx)(Ct, {
          classNames: a?.navigationBar,
          garageNavigationAllowed: e,
          battleButtonVisible: t,
        });
  }),
  ja = (function (e) {
    return ((e.Personal = "personal"), (e.Clan = "clan"), (e.Event = "event"), e);
  })({}),
  Ia = (function (e) {
    return (
      (e[(e.Inactive = 0)] = "Inactive"),
      (e[(e.Active = 1)] = "Active"),
      (e[(e.Used = 2)] = "Used"),
      e
    );
  })({}),
  Ea = "alert",
  Aa = "x24x24",
  Ca = "x32x32",
  ka = "x96x96",
  Pa = { [ja.Personal]: 0, [ja.Clan]: 1, [ja.Event]: 2 };
function Ta(e) {
  return Pa[e] ?? 0;
}
function Sa(e) {
  return Math.max(0, Math.floor(e - Date.now() / l));
}
var [wa, Ma] = O()(
    ({ observableModel: e }) => {
      const t = {
          reserves: e.arrayClone("reserves"),
          disabledCategories: e.arrayClone("disabledCategories"),
          ...e.primitives({
            totalReserves: "allReserves",
            totalLimitedReserves: "limitedReserves",
            expiringReserveWillExpireSoon: "reserveExpire",
          }),
        },
        a = K.primitive(() => g(t.reserves.get(), (e) => e.inactivationTime > 0)),
        s = K.shallow(() => {
          const e = t.reserves.get();
          return q(e, (e, t) => Ta(e.reserveType) - Ta(t.reserveType));
        }),
        r = K.shallow(() => t.disabledCategories.get().every((e) => e.isDisabled));
      return { ...t, computes: { visible: a, sortedBoosters: s, disabled: r } };
    },
    ({ externalModel: e }) => ({ openBooster: e.createCallbackNoArgs("openBoosterNavigation") }),
  ),
  Wa = "Activate_d05a6105",
  Oa = "Activate_base__disabled_77f76d6c",
  Ra = "Activate_wrapper_ea72f87a",
  Da = "Activate_iconWrapper_b884eeb8",
  La = "Activate_icon_bfced9a9",
  Va = "Activate_icon__glow_6978c825",
  Ha = "Activate_amount_262c55ed",
  za = "Activate_text_6ca62bb4",
  $a = "Activate_text__limited_cd94941e",
  Fa = "Activate_textOverlay_a5c8a675",
  Ua = "Activate_textOverlay__limited_6c5cb381",
  Ga = "Activate_hint_68b56ff6",
  qa = "Activate_hint__glow_24eef452",
  Qa = "Activate_glow_d01917a6",
  Ja = "Activate_glow__limited_5e88d41",
  Ka = "Activate_glow__alert_8001ed30",
  Ya = "Activate_sparks_718002e7",
  Xa = "Activate_sparks__visible_842edf80",
  Za = j(function () {
    const { model: e } = Ma(),
      t = S.resolve("strings"),
      a = S.resolve("intl"),
      s = e.computes.visible(),
      r = e.allReserves.get(),
      n = e.limitedReserves.get(),
      o = e.reserveExpire.get(),
      i = e.computes.disabled();
    return s
      ? null
      : (0, Ve.jsxs)("div", {
          className: X(Wa, i && Oa),
          children: [
            (0, Ve.jsxs)("div", {
              className: Ra,
              children: [
                (0, Ve.jsx)("div", { className: X(Ya, o && Xa) }),
                (0, Ve.jsx)("div", { className: X(Qa, n && Ja, o && Ka) }),
                (0, Ve.jsx)("div", {
                  className: Da,
                  children: (0, Ve.jsx)("div", { className: X(La, n && Va) }),
                }),
                (0, Ve.jsx)(I, {
                  classNames: { base: Ha, text: X(za, n && $a), textOverlay: X(Fa, n && Ua) },
                  children: a.formatNumber("integral", r),
                }),
              ],
            }),
            !i &&
              (0, Ve.jsx)("div", {
                className: X(Ga, n && qa),
                children: a.toUpperCase(
                  t.readOrEmpty("menu.boostersWindow.boostersTableRenderer.activateBtnLabel"),
                ),
              }),
          ],
        });
  }),
  es = {
    background: "Card_background_d014d7d",
    fill: "Card_fill_68e6b048",
    fillPattern: "Card_fillPattern_496f8980",
    base: "Card_71731d1d",
    base__disabled: "Card_base__disabled_530f6e06",
    background__personal: "Card_background__personal_57d23cf4",
    background__clan: "Card_background__clan_46c6fc44",
    background__alert: "Card_background__alert_9b1dc5e1",
    alert: "Card_alert_402bb5af",
    alert__visible: "Card_alert__visible_bf4a84a5",
    icon: "Card_icon_1eb606a6",
    premium: "Card_premium_44855832",
    premium__visible: "Card_premium__visible_bd677cbc",
    timer: "Card_timer_27a2857b",
    timer__visible: "Card_timer__visible_bd677cbc",
    timerGlow: "Card_timerGlow_e2954b70",
    fillPattern__personal: "Card_fillPattern__personal_487b5eeb",
    fillPattern__clan: "Card_fillPattern__clan_d7903601",
    fillPattern__alert: "Card_fillPattern__alert_fba99a76",
    fillBorderTop: "Card_fillBorderTop_4308f9d9",
    fillBorderTop__alert: "Card_fillBorderTop__alert_b2944931",
    fillBorderBottom: "Card_fillBorderBottom_96ba37d9",
    fillBorderBottom__visible: "Card_fillBorderBottom__visible_594e8c6a",
  },
  ts = j(function ({ type: e, timeLeft: a, timeTotal: s, icon: r, className: n }) {
    const { model: o } = Ma(),
      { minutesLeft: i, percentLeft: c } = (function (e, t) {
        const [a, s] = (0, Se.useState)(Sa(e));
        ((0, Se.useEffect)(() => {
          s(Sa(e));
        }, [e]),
          (0, Se.useEffect)(() => {
            if (0 === a) return;
            const t = setTimeout(() => {
              s(Sa(e));
            }, l);
            return () => clearTimeout(t);
          }, [a, e]));
        const r = f(a),
          n = Math.ceil(k(r));
        return { minutesLeft: n, percentLeft: Math.max(0, Math.min(100, (n / (t / 60)) * 100)) };
      })(a, s),
      d = o.computes.disabled(),
      u = i <= 9,
      _ = i <= 2,
      m = z({ size: Aa }, { large: { size: Ca } }),
      b = P(m.size, ka),
      p = r.includes("premium");
    return a <= 0
      ? null
      : (0, Ve.jsxs)("div", {
          className: X(es.base, d && es.base__disabled, n),
          style: { "--fill_percentage": `${c}%` },
          children: [
            (0, Ve.jsx)("div", { className: X(es.background, es[`background__${u ? Ea : e}`]) }),
            (0, Ve.jsx)(N, {
              className: es.icon,
              path: `personal_reserves.common.cards.${b}.${r}`,
            }),
            (0, Ve.jsx)(N, {
              className: X(es.premium, p && es.premium__visible),
              path: `personal_reserves.common.cards.${m.size}.premium_booster_glow`,
            }),
            (0, Ve.jsxs)("div", {
              className: X(es.timer, u && es.timer__visible),
              children: [
                (0, Ve.jsx)("div", { className: es.timerGlow }),
                (0, Ve.jsx)(t, {
                  upgradeLegacy: !0,
                  path: "personal_reserves.hangarEntry.minute",
                  params: { minutesLeft: i },
                }),
              ],
            }),
            (0, Ve.jsx)("div", { className: X(es.alert, _ && es.alert__visible) }),
            (0, Ve.jsxs)("div", {
              className: es.fill,
              children: [
                (0, Ve.jsx)("div", {
                  className: X(es.fillPattern, es[`fillPattern__${u ? Ea : e}`]),
                }),
                (0, Ve.jsx)("div", {
                  className: X(es.fillBorderTop, _ && es.fillBorderTop__alert),
                }),
                (0, Ve.jsx)("div", {
                  className: X(es.fillBorderBottom, u && es.fillBorderBottom__visible),
                }),
              ],
            }),
          ],
        });
  }),
  as = "List_background_dc475fe4",
  ss = "List_border_59b5e8fe",
  rs = "List_borderShadow_776a55b9",
  ns = "List_e706f6ab",
  os = "List_base__disabled_8303c2c1",
  is = "List_cards_efba95c2",
  ls = "List_card_d0063856",
  cs = j(function () {
    const { model: e } = Ma(),
      t = e.computes.sortedBoosters(),
      a = e.computes.visible(),
      s = e.computes.disabled();
    return a
      ? (0, Ve.jsxs)("div", {
          className: X(ns, s && os),
          children: [
            (0, Ve.jsx)("div", { className: as }),
            (0, Ve.jsx)("div", { className: ss }),
            (0, Ve.jsx)("div", { className: rs }),
            (0, Ve.jsx)("div", {
              className: is,
              children: o(
                t,
                (e) => e.state === Ia.Active,
                (e) =>
                  (0, Ve.jsx)(
                    ts,
                    {
                      type: e.reserveType,
                      timeLeft: e.inactivationTime,
                      timeTotal: e.totalDuration,
                      icon: e.iconId,
                      className: ls,
                    },
                    e.boosterID,
                  ),
              ),
            }),
          ],
        })
      : null;
  }),
  ds = "Reserves_43f2a7a7",
  us = "Reserves_base__disabled_58e2c36d",
  _s = j(function () {
    const { model: e, controls: t } = Ma(),
      s = (function () {
        const e = S.resolve("views");
        return a({
          resId: S.resolve("aliases").read((e) =>
            e.lobby_header.default.ReservesEntryPoint("resId"),
          ),
          contentId: e.read((e) => e.lobby.personal_reserves.PersonalReservesTooltip("resId")),
        });
      })(),
      r = ne(),
      n = e.computes.disabled();
    return (0, Ve.jsxs)("div", {
      ...s,
      className: X(ds, n && us),
      onClick: function (e) {
        (s.onClick(), n || (r.play("click", { target: "reserves", original: e }), t.openBooster()));
      },
      onMouseEnter: function (e) {
        (s.onMouseEnter(e), n || r.play("mouse-enter", { target: "reserves", original: e }));
      },
      "data-test-id": "reservesButton",
      children: [(0, Ve.jsx)(cs, {}), (0, Ve.jsx)(Za, {})],
    });
  }),
  ms = (0, Se.memo)(({ options: e, ...t }) =>
    (0, Ve.jsx)(wa, { options: e, children: (0, Ve.jsx)(_s, { ...t }) }),
  ),
  [bs, ps] = O("WalletModel")(
    ({ observableModel: e }) => {
      const t = { currencies: e.dict("currencies") };
      return {
        ...t,
        list: K.shallow((e) =>
          Array.from(t.currencies.keys.values()).sort((t, a) => {
            const s = e.indexOf(t),
              r = e.indexOf(a),
              n = e.length;
            return (-1 === s ? n : s) - (-1 === r ? n : r);
          }),
        ),
      };
    },
    ({ externalModel: e }) => ({
      currencyAction: e.createCallback((e) => ({ type: e }), "onCurrencyAction"),
    }),
  ),
  vs = "Hint_e53dd99e",
  fs = "Hint_discountBackground_d56ce0a3",
  gs = "Hint_discount_94b7b9ff",
  hs = "Hint_onlyDiscount_8b648a0a",
  ys = "Hint_discountWithHintText_381cf018",
  xs = "Hint_onlyHintText_751386e1",
  Ns = "Hint_discountValue_b1f389fc",
  Bs = "Hint_discountHintTitle_9db2d839",
  js = "Hint_hintText_6f3fa83f",
  Is = "Hint_hintTitle_135a3ed",
  Es = "Hint_discountValue__withHint_e7bbe38f";
function As({ classNames: e }) {
  const t = S.resolve("strings");
  return (0, Ve.jsxs)("div", {
    className: X(hs, e?.onlyDiscount),
    children: [
      (0, Ve.jsx)("div", { className: X(fs, e?.discountBackground) }),
      (0, Ve.jsx)(_.Root, {
        children: (0, Ve.jsx)(_.Value, {
          value: t.readOrEmpty("common.common.percent"),
          classNames: { valueContainer: X(gs, e?.discount), value: X(Ns, e?.discountValue) },
        }),
      }),
    ],
  });
}
function Cs({ type: e, classNames: t }) {
  const a = S.resolve("intl"),
    s = S.resolve("strings");
  return (0, Ve.jsx)("div", {
    className: X(js, xs, t?.hintText, t?.onlyHintText),
    children: (0, Ve.jsx)(I, {
      classNames: t?.textGradient,
      children: (0, Ve.jsx)("div", {
        className: X(Is, t?.hintTitle),
        children: a.toUpperCase(s.readOrEmpty(`menu.headerButtons.btnLabel.${e}`)),
      }),
    }),
  });
}
function ks({ classNames: e, type: t }) {
  const a = S.resolve("intl"),
    s = S.resolve("strings");
  return (0, Ve.jsxs)("div", {
    className: X(ys, e?.discountWithHintText),
    children: [
      (0, Ve.jsx)("div", { className: X(fs, e?.discountBackground) }),
      (0, Ve.jsx)("div", {
        className: X(Bs, e?.discountHintTitle),
        children: a.toUpperCase(s.readOrEmpty(`menu.headerButtons.btnLabel.${t}`)),
      }),
      (0, Ve.jsx)(_.Root, {
        children: (0, Ve.jsx)(_.Value, {
          value: s.readOrEmpty("common.common.percent"),
          classNames: { valueContainer: X(gs, e?.discount), value: X(Ns, Es, e?.discountValue) },
        }),
      }),
    ],
  });
}
function Ps({ classNames: e, type: t }) {
  return (0, Ve.jsxs)("div", {
    className: X(vs, e?.base),
    children: [
      (0, Ve.jsx)(As, {
        classNames: {
          onlyDiscount: e?.onlyDiscount,
          discountBackground: e?.discountBackground,
          discount: e?.discount,
          discountValue: e?.discountValue,
        },
      }),
      (0, Ve.jsx)(Cs, {
        type: t,
        classNames: {
          hintText: e?.hintText,
          textGradient: e?.textGradient,
          onlyHintText: e?.onlyHintText,
        },
      }),
      (0, Ve.jsx)(ks, { classNames: e, type: t }),
    ],
  });
}
var Ts = {
    base: "Currency_92022680",
    hintWrapper: "Currency_hintWrapper_530465b9",
    base__interactive: "Currency_base__interactive_52396ddd",
    currencyWrapper: "Currency_currencyWrapper_b13579ba",
    currencyIcon: "Currency_currencyIcon_346f8c78",
    value: "Currency_value_b1cf6531",
    value__unavailable: "Currency_value__unavailable_3a328d4",
    dash: "Currency_dash_2806b61e",
    formattedValue: "Currency_formattedValue_b7cad7e0",
    hint: "Currency_hint_f9d16bb2",
    base__hidden: "Currency_base__hidden_271064ec",
    text: "Currency_text_f4484816",
    text__overlay: "Currency_text__overlay_64b93131",
    discountWithHintText: "Currency_discountWithHintText_95e3324b",
    base__discount: "Currency_base__discount_271064ec",
    onlyHintText: "Currency_onlyHintText_61ecd7b0",
    onlyDiscount: "Currency_onlyDiscount_61ecd7b0",
  },
  Ss = 1e6,
  ws = 1e5;
function Ms({ wgMoneyAvailable: e, value: a, type: s, classNames: r }) {
  const n = (0, Se.useRef)(null),
    o = S.resolve("intl"),
    i = S.resolve("strings"),
    l = z(
      {
        displayValue: () =>
          a >= Ss
            ? { abbreviated: !0, value: m(a, ws, "floor") / Ss }
            : { abbreviated: !1, value: a },
      },
      {
        medium: {
          displayValue: () =>
            a >= 1e7
              ? { abbreviated: !0, value: m(a, ws, "floor") / Ss }
              : { abbreviated: !1, value: a },
        },
        large: {
          displayValue: () =>
            a >= 1e8
              ? { abbreviated: !0, value: m(a, ws, "floor") / Ss }
              : { value: a, abbreviated: !1 },
        },
      },
    );
  if (!1 === e)
    return (0, Ve.jsxs)("div", {
      className: X(Ts.value, Ts.value__unavailable, r?.value),
      children: [
        (0, Ve.jsx)("div", {
          className: Ts.dash,
          children: i.readOrEmpty("common.common.semi_dash"),
        }),
        (0, Ve.jsx)("div", {
          className: Ts.dash,
          children: i.readOrEmpty("common.common.semi_dash"),
        }),
      ],
    });
  const c = l.displayValue();
  return (0, Ve.jsx)("div", {
    ref: n,
    className: X(Ts.value, r?.base),
    children: c.abbreviated
      ? (0, Ve.jsx)(t, {
          path: "menu.hangar_header.million",
          params: { value: c.value },
          brackets: { start: "%(", end: ")s" },
          className: X(Ts.formattedValue, r?.formattedValue),
        })
      : o.formatNumber(s === y.gold ? "gold" : "integral", c.value),
  });
}
var Ws = j(function ({ currency: e, type: t, className: a, classNames: s }) {
    const { controls: r } = ps(),
      n = ne(),
      o = "AVAILABLE" === e.status,
      i = (function (e, t, a, s) {
        const r = S.resolve("strings"),
          n = c({
            header: r.readOrEmpty(`tooltips.header.buttons.${e}.header`),
            body: r.readOrEmpty(`tooltips.header.buttons.${e}.body`),
          }),
          o = (0, Se.useMemo)(() => ({ disabled: "string" != typeof a || "" === a }), [a]),
          i = H(
            a,
            (0, Se.useMemo)(() => [s], [s]),
            o,
          );
        return !1 === t ? n : i;
      })(t, o, e.tooltipType, e.value),
      l = P(
        z({ size: D.extraSmall }, { large: { size: D.small }, extraLarge: { size: D.medium } })
          .size,
        D.small,
      );
    return (0, Ve.jsxs)("div", {
      ...i,
      className: X(
        Ts.base,
        o ? Ts.base__interactive : Ts.base__nonInteractive,
        e.discount > 0 && Ts.base__discount,
        a,
      ),
      onMouseEnter: function (e) {
        (n.play("mouse-enter", { target: "WalletCurrency", original: e }), i.onMouseEnter(e));
      },
      onClick: function (e) {
        (i?.onClick(),
          o && (n.play("click", { target: "WalletCurrency", original: e }), r.currencyAction(t)));
      },
      children: [
        (0, Ve.jsx)("div", {
          className: X(Ts.currencyWrapper, s?.currencyWrapper),
          children: (0, Ve.jsx)(C, {
            reverse: !0,
            classNames: { ...s?.currency, icon: X(Ts.currencyIcon, s?.currency?.icon) },
            type: t,
            size: l,
            "data-test-id": t,
            children: (0, Ve.jsx)(Ms, {
              wgMoneyAvailable: o,
              value: e.value,
              type: t,
              classNames: s?.currencyValue,
            }),
          }),
        }),
        o &&
          (0, Ve.jsx)("div", {
            className: X(Ts.hintWrapper, s?.hintWrapper),
            children: (0, Ve.jsx)(Ps, {
              type: t,
              classNames: {
                ...s?.hint,
                discountWithHintText: X(Ts.discountWithHintText, s?.hint?.discountWithHintText),
                onlyDiscount: X(Ts.onlyDiscount, s?.hint?.onlyDiscount),
                onlyHintText: X(Ts.onlyHintText, s?.hint?.onlyHintText),
                base: X(Ts.hint, s?.hint?.base),
                textGradient: { text: Ts.text, textOverlay: X(Ts.text, Ts.text__overlay) },
              },
            }),
          }),
      ],
    });
  }),
  Os = j(function (e) {
    const t = ps().model.currencies.get(e.type);
    return t
      ? (0, Ve.jsx)(Ws, { ...e, currency: t })
      : (console.error(`Currency with type ${e.type} is not defined`), null);
  }),
  Rs = "Wallet_fc600169",
  Ds = [y.crystal, y.gold, y.credits],
  Ls = j(function ({ className: e, classNames: t, currenciesOrder: a = Ds }) {
    const { model: s } = ps(),
      r = s.list(a);
    return (0, Ve.jsx)("div", {
      "data-name": "Wallet",
      className: X(Rs, e),
      children: r.map((e) => (0, Ve.jsx)(Os, { type: e, classNames: t }, e)),
    });
  }),
  Vs = (0, Se.memo)(({ className: e, classNames: t, currenciesOrder: a, ...s }) =>
    (0, Ve.jsx)(bs, {
      ...s,
      children: (0, Ve.jsx)(Ls, { className: e, classNames: t, currenciesOrder: a }),
    }),
  ),
  Hs = "RightSide_7ef6e2a9",
  zs = "RightSide_separator_fea82003",
  $s = S.resolve("aliases"),
  Fs = $s.read((e) => e.lobby_header.default.ReservesEntryPoint("resId")),
  Us = $s.read((e) => e.lobby_header.default.Wallet("resId")),
  Gs = function () {
    const e = n(Fs),
      t = n(Us);
    return (0, Ve.jsx)("div", {
      className: Hs,
      children: (0, Ve.jsxs)(le, {
        className: zs,
        children: [
          e && (0, Ve.jsx)(ms, { options: { rootId: Fs } }),
          t && (0, Ve.jsx)(Vs, { options: { rootId: Us } }),
        ],
      }),
    });
  },
  qs = "battleRoyaleQueue",
  Qs = new Set([
    "random",
    "trainingsList",
    "tournament",
    "epicQueue",
    "comp7",
    "comp7Light",
    "winback",
    "strongholdsBattlesList",
    "specBattlesList",
    qs,
  ]);
function Js(e) {
  return e !== qs;
}
var Ks = {
    base: "VehicleInfo_4b77df3f",
    base__battleRoyaleQueue: "VehicleInfo_base__battleRoyaleQueue_b5a06cbf",
    details: "VehicleInfo_details_3cde71e7",
    vehicleType: "VehicleInfo_vehicleType_5f8aaab4",
  },
  Ys = j(function ({ className: e }) {
    const a = Ae(),
      s = a.model.currentMode.get(),
      r = ye(),
      n = a.model.currentModeId.get(),
      o = ((i = n), "BATTLE_ROYALE_TOURNAMENT" !== a.model.queueType.get() && Qs.has(i));
    var i;
    const l = r.model.vehicle();
    if (void 0 !== l)
      return o
        ? (0, Ve.jsx)(t, {
            className: X(Ks.base, Ks[`base__${n}`], e),
            path: "menu.headerButtons.battle.vehicleInfo",
            params: {
              mode: s,
              level: Js(n) ? (0, Ve.jsx)(L, { value: l.level, className: Ks.details }) : "",
              type: (0, Ve.jsx)(W, {
                className: Ks.vehicleType,
                type: l.type,
                size: W.sizes.x24x24,
              }),
              name: (0, Ve.jsx)("div", { className: Ks.details, children: l.shortName }),
            },
          })
        : (0, Ve.jsx)(t, {
            className: X(Ks.base, e),
            path: "menu.headerButtons.battle.modeInfo",
            params: { mode: s },
          });
  }),
  Xs = {
    base: "App_fe4b7101",
    base__oldStyle: "App_base__oldStyle_ed955e9f",
    leftSide: "App_leftSide_3f8cd87c",
    userProfile: "App_userProfile_7aef8044",
    navigationBar: "App_navigationBar_a5705175",
    navigationBar_button: "App_navigationBar_button_0",
    navigationBar_title: "App_navigationBar_title_e132fcfa",
    navigationBar_infoButton: "App_navigationBar_infoButton_760d7047",
    navigationBar_button__garageNavigation: "App_navigationBar_button__garageNavigation_e132fcfa",
    navigationBar_button__backNavigation: "App_navigationBar_button__backNavigation_0",
    rightSide: "App_rightSide_4ff92e61",
    base__battleButtonVisible: "App_base__battleButtonVisible_0",
    battleButton: "App_battleButton_415d9053",
    battleButton__fadein: "App_battleButton__fadein_18e051ce",
    fadeIn: "App_fadeIn_0",
    battleButton__withoutFadein: "App_battleButton__withoutFadein_4337493d",
    battleButtonEffects: "App_battleButtonEffects_1da8cd9d",
    vehicleInfoWrapper: "App_vehicleInfoWrapper_9f2ec684",
  },
  Zs = Z("Header", Xs.base, {
    variants: {
      oldStyle: { true: Xs.base__oldStyle },
      battleButtonVisible: { true: Xs.base__battleButtonVisible },
    },
  }),
  er = S.resolve("aliases").read((e) => e.lobby_header.default.FightStart("resId")),
  tr = new Set([je, Ie]),
  ar = new Set(["mapsTraining"]);
var sr = j(function () {
    const e = h(0, 250),
      t = U(),
      a = Ne(),
      s = Ae(),
      [r, o] = (0, Se.useState)(!1),
      i = s.model.battleStatus.get(),
      l = s.model.battleButtonAlwaysOn.get(),
      c = !s.model.computes.isSearchingBattle() && !s.model.computes.isBattleReady(),
      d = rt(),
      u = Boolean(
        se(t.location, { paths: ["/:hangar/allVehicles", "/:eventName/:hangar/allVehicles"] }),
      ),
      _ = t.location.includes("/postBattleResults"),
      m = n(er),
      b = s.model.currentModeId.get();
    return (
      (0, Se.useEffect)(() => {
        m
          ? _ && ar.has(b)
            ? o(!1)
            : l
              ? o(!0)
              : tr.has(i)
                ? o(!1)
                : o(d === be.Hangar || u || _)
          : o(!1);
      }, [l, i, d, u, _, m, b]),
      (0, Ve.jsxs)(Zs, {
        ref: e,
        oldStyle: a.model.oldStyle.get(),
        battleButtonVisible: r,
        children: [
          (0, Ve.jsx)("div", {
            className: Xs.leftSide,
            children: (0, Ve.jsx)(Ba, {
              garageNavigationAllowed: c,
              battleButtonVisible: r,
              classNames: {
                userProfile: Xs.userProfile,
                navigationBar: {
                  base: Xs.navigationBar,
                  button: Xs.navigationBar_button,
                  button__garageNavigation: Xs.navigationBar_button__garageNavigation,
                  title: Xs.navigationBar_title,
                  infoButton: Xs.navigationBar_infoButton,
                  button__backNavigation: Xs.navigationBar_button__backNavigation,
                },
              },
            }),
          }),
          r &&
            (0, Ve.jsxs)(Ve.Fragment, {
              children: [
                (0, Ve.jsx)(st, {
                  options: { rootId: er },
                  classNames: {
                    base: X(
                      Xs.battleButton,
                      d === be.Hangar || u
                        ? Xs.battleButton__withoutFadein
                        : Xs.battleButton__fadein,
                    ),
                    effect: Xs.battleButtonEffects,
                  },
                }),
                _ &&
                  (0, Ve.jsx)("div", {
                    className: Xs.vehicleInfoWrapper,
                    children: (0, Ve.jsx)(Ys, {}),
                  }),
              ],
            }),
          (0, Ve.jsx)("div", {
            className: X(Xs.rightSide, r && Xs.rightSide__battleButtonVisible),
            children:
              !s.model.computes.isSearchingBattle() &&
              !s.model.computes.isBattleReady() &&
              (0, Ve.jsx)(Gs, {}),
          }),
        ],
      })
    );
  }),
  rr = S.resolve("aliases"),
  nr = b({ click: { battleButton: "gui_battle" } });
re(
  new E()
    .addWithProps($, { soundsOverrides: nr })
    .add(xe)
    .addWithProps(J, {
      context: "model.router",
      rootId: rr.read((e) => e.lobby_header.default.HeaderState("resId")),
    })
    .addWithProps(Pe, { options: { context: "tutorialModel" } })
    .addWithProps(Ce, {
      options: { rootId: rr.read((e) => e.lobby_header.default.PremShop("resId")) },
    })
    .addWithProps(Ee, {
      options: { rootId: rr.read((e) => e.lobby_header.default.Prebattle("resId")) },
    })
    .addWithProps(he, {
      options: { rootId: rr.read((e) => e.lobby_header.default.CurrentVehicle("resId")) },
    })
    .addWithProps(pe, {
      options: { rootId: rr.read((e) => e.lobby_header.default.HeaderState("resId")) },
    })
    .addWithProps(fe, {
      options: { rootId: rr.read((e) => e.lobby_header.default.NavigationBar("resId")) },
    })
    .render((0, Ve.jsx)(sr, {})),
);
