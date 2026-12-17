import { n as e } from "../chunks/rolldown-runtime.js";
import {
  B as a,
  Ct as s,
  D as n,
  Dt as o,
  E as t,
  Et as r,
  G as i,
  H as d,
  K as l,
  M as c,
  O as w,
  Q as m,
  S as p,
  U as _,
  V as h,
  W as u,
  _ as f,
  _t as g,
  b as x,
  ct as v,
  et as R,
  g as b,
  h as y,
  j as A,
  ot as S,
  st as j,
  v as C,
  w as N,
  wt as k,
  x as E,
  xt as T,
  y as V,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { t as B } from "../chunks/sounds.js";
import { i as O, n as z, r as I, t as M } from "../chunks/vendor.js";
import {
  _ as P,
  a as F,
  d as L,
  f as D,
  g as G,
  h as H,
  i as W,
  l as Y,
  o as K,
  p as U,
  s as $,
  t as Q,
  u as q,
  v as J,
  y as X,
} from "../chunks/easings.js";
import { a as Z, i as ee, r as ae } from "../chunks/category.js";
var se = e(r(), 1),
  [ne, oe] = u()(
    ({ observableModel: e }) => {
      const a = { root: e.object(), bonuses: e.array("bonuses", []) },
        s = _(() => g(a.bonuses.get(), (e) => ({ ...e })));
      return {
        ...a,
        computes: {
          bonuses: s,
          bonusesLength: _(() => a.bonuses.get().length),
          isShopAvailable: _(() => a.root.get().shopOnOpenState === G.AVAILABLE),
          shopState: _(() => a.root.get().shopOnOpenState),
        },
      };
    },
    ({ externalModel: e }) => ({
      onOpenBtnClick: e.createCallbackNoArgs("onOpenBtnClick"),
      openShop: e.createCallbackNoArgs("onShopBtnClick"),
    }),
  ),
  te = (e) => (e?.match(/^\d/) ? `c_${e}` : e),
  re = {
    base: "AnimatedReward_8523f2d1",
    base__additional: "AnimatedReward_base__additional_11a2568e",
  },
  ie = j(),
  de = "main",
  le = "additional",
  ce = s.cubicBezier(0, 0, 0, 1),
  we = {
    [de]: {
      from: { opacity: 0, transform: "scale(1.2)" },
      to: { opacity: 1, transform: "scale(1)" },
    },
    [le]: {
      from: { opacity: 0, transform: "translateY(20px)" },
      to: { opacity: 1, transform: "translateY(0px)" },
    },
  };
function me({
  rewardsGroup: e,
  delay: a,
  duration: s,
  soundTarget: n = "reward",
  onRest: o,
  children: t,
}) {
  const r = i(),
    d = R({
      ...we[e],
      delay: a,
      config: { duration: s, easing: ce },
      onStart: () => r.play("rewardAppear", { target: n }),
      onRest: o,
    });
  return (0, ie.jsx)(m.div, { style: d, className: k(re.base, re[`base__${e}`]), children: t });
}
var pe = (0, se.createContext)({
    mainRewards: [],
    additionalRewards: [],
    additionalRewardsPage: 0,
  }),
  _e = "AdditionalRewards_52c2d2b",
  he = "AdditionalRewards_rewards_81a45598",
  ue = "AdditionalRewards_heading_b006afc",
  fe = "AdditionalRewards_info_f104db9f",
  ge = "AdditionalRewards_info__small_d0f17a6",
  xe = "AdditionalRewards_info__big_e980ccd1",
  ve = "AdditionalRewards_info__multi_9aa663fc",
  Re = o.resolve("strings"),
  be = o.resolve("views");
function ye({ startDelay: e = 0, onAnimationEnd: a }) {
  const { additionalRewards: s } = (0, se.useContext)(pe),
    n = R({
      from: { opacity: 0, transform: "translateY(30rem)" },
      to: { opacity: 1, transform: "translateY(0)" },
      delay: e,
      config: { ANIMATION_DURATION: 150, easing: Q },
    }),
    o = S({ size: E.Small, infoClassName: ge }, { large: { size: E.Big, infoClassName: xe } });
  return (0, ie.jsxs)("div", {
    className: _e,
    children: [
      (0, ie.jsx)(m.div, {
        className: ue,
        style: n,
        children: Re.readOrEmpty("seniority_awards.rewardsView.subTitle.otherRewards"),
      }),
      (0, ie.jsx)("div", {
        className: he,
        children: s.map((n, t) => {
          const r = x(n.name);
          return (0, ie.jsx)(
            me,
            {
              rewardsGroup: le,
              delay: e + 150 * (t + 1),
              duration: 150,
              onRest: t === s.length - 1 ? a : void 0,
              children: (0, ie.jsx)(y, {
                ...n,
                name: n.name,
                image: C({ ...n, icon: "icon" in n && te(n.icon) }, o.size),
                size: o.size,
                valueType: r,
                tooltipArgs: V(
                  { tooltipId: n.tooltipId },
                  be.read((e) =>
                    e.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                      "resId",
                    ),
                  ),
                ),
                classNames: { info: k(fe, o.infoClassName, r === p.MULTI && ve) },
              }),
            },
            n.index,
          );
        }),
      }),
    ],
  });
}
var Ae = "Value_f7b8f2ce",
  Se = "Value_value__wdrCoin_81f624ea",
  je = "Value_currencyValue_a71ba0cc",
  Ce = "Value_label_8674fb28",
  Ne = o.resolve("strings");
function ke({ value: e, name: a, label: s }) {
  const n = a,
    o = b.includes(n);
  return (0, ie.jsxs)(ie.Fragment, {
    children: [
      e &&
        ("wdrcoin" === a
          ? (0, ie.jsx)(c, {
              text: Ne.readOrEmpty("seniority_awards.rewardsView.wdrcoin.counter"),
              params: { count: e },
              className: k(Ae, Se),
            })
          : (0, ie.jsx)("div", { className: o ? je : Ae, children: f(e, x(n)) })),
      !o && (0, ie.jsx)("div", { className: Ce, children: s }),
    ],
  });
}
var Ee = "SeniorityReward_394a4db5",
  Te = o.resolve("views");
function Ve({ reward: e }) {
  const { name: a, tooltipId: s, label: n, value: o, icon: t } = e,
    r = S({ size: E.S296x222 }, { medium: { size: E.S400x300 }, extraLarge: { size: E.S600x450 } });
  return (0, ie.jsxs)("div", {
    className: Ee,
    children: [
      (0, ie.jsx)(y, {
        name: a,
        image: C({ ...e, icon: te(t) }, r.size),
        size: r.size,
        tooltipArgs: V(
          { tooltipId: s },
          Te.read((e) =>
            e.common.tooltip_window.backport_tooltip_content.BackportTooltipContent("resId"),
          ),
        ),
      }),
      (0, ie.jsx)(ke, { value: o, label: n, name: a }),
    ],
  });
}
var Be = "Rewards_a1e37c96";
function Oe({ onAnimationEnd: e }) {
  const { mainRewards: a } = (0, se.useContext)(pe);
  return (0, ie.jsx)("div", {
    className: Be,
    children: a.map((s, n) =>
      (0, ie.jsx)(
        me,
        {
          rewardsGroup: de,
          delay: 400 * n,
          duration: 300,
          soundTarget: "wdrcoin" === s.name ? "coin" : "reward",
          onRest: n === a.length - 1 ? e : void 0,
          children: (0, ie.jsx)(Ve, { reward: s }),
        },
        s.index,
      ),
    ),
  });
}
var ze = "Content_5701de48",
  Ie = "Content_rewardsContainer_f9eedd51",
  Me = "Content_rewardsContainer__hidden_8a08fe48",
  Pe = "Content_additionalRewards_2db76bee",
  Fe = "Content_additionalRewards__recruit_117c6ecb";
function Le({ machineState: e, isFirstEnter: a, years: s, onAnimationEnd: n }) {
  const o = i(),
    { mainRewards: t, additionalRewards: r, additionalRewardsPage: d } = (0, se.useContext)(pe),
    l = r.length > 0,
    c = 0 === d ? ((w = t.length) > 0 ? 400 * (w - 1) + 300 : 0) : 0;
  var w;
  return (
    (0, se.useLayoutEffect)(
      () => (
        a && o.play("rewardsViewAppear", { target: "first-enter" }),
        o.play("rewardsViewAppear", { target: "enter" }),
        () => o.play("rewardsViewAppear", { target: "exit" })
      ),
      [a, e, o],
    ),
    (0, se.useEffect)(() => {
      a || n();
    }, [a, n]),
    (0, ie.jsx)("div", {
      className: ze,
      children: (0, ie.jsxs)("div", {
        className: k(Ie, !a && Me),
        children: [
          (0, ie.jsx)(Oe, { onAnimationEnd: l ? void 0 : n }),
          l &&
            (0, ie.jsx)("div", {
              className: k(Pe, s < 1 && Fe),
              children: (0, ie.jsx)(ye, { startDelay: c, onAnimationEnd: n }),
            }),
        ],
      }),
    })
  );
}
var De = M(),
  Ge = (function (e) {
    return ((e.ShowMoreRewards = "showMoreRewards"), e);
  })({}),
  He = "App_39848874",
  We = "App_base__hidden_1de0b422",
  Ye = "App_closeButton_9412a735",
  Ke = "App_congratulations_3d28837b",
  Ue = "App_header_98e1ceb6",
  $e = "App_header__rookie_464699c8",
  Qe = "App_header__collapsed_d32c9e6",
  qe = "App_info_1e6fa110",
  Je = "App_info__noAnimation_b8edc0dd",
  Xe = "App_years_8e28b85c",
  Ze = "App_years__collapsed_22fce1b4",
  ea = "App_footer_851ac548",
  aa = O(function () {
    const { model: e, controls: a } = oe(),
      { computes: s } = e,
      {
        category: o,
        maxCategory: r,
        specialCurrencyCount: d,
        showWelcomeScreen: l,
        years: c,
      } = e.root.get(),
      m = i(),
      p = () => m.play("rewardsViewAppear", { target: "exit" }),
      _ = N($),
      [h, u] = t($),
      [f, g] = (0, se.useState)("showHeader"),
      [x, R] = (0, se.useState)(l),
      { isBackgroundLoaded: b, isContentReady: y } = X();
    W(b && x);
    const {
        imageRef: S,
        isTransitionSmooth: j,
        handleScreenTransitionStart: C,
        handleScreenTransitionEnd: E,
      } = F(),
      V = s.bonuses(),
      B = s.isShopAvailable(),
      [O, M] = z(() =>
        ((e) =>
          I({
            id: "seniority-awards",
            initial: "viewReward",
            context: {
              mainRewards: e.slice(0, 4),
              additionalRewards: e.slice(4, 13),
              additionalRewardsPage: 0,
              rewardsShown: 13,
              isFirstEnter: !0,
            },
            states: {
              viewReward: {
                exit: (0, De.assign)((e) => ({
                  mainRewards: e.mainRewards,
                  additionalRewards: e.additionalRewards,
                  additionalRewardsPage: e.additionalRewardsPage,
                  rewardsShown: e.rewardsShown,
                  isFirstEnter: !1,
                })),
                on: {
                  showMoreRewards: {
                    target: "viewReward",
                    internal: !0,
                    actions: (0, De.assign)((a) => {
                      const s = a.rewardsShown + 9;
                      return {
                        additionalRewards: e.slice(a.rewardsShown, s),
                        additionalRewardsPage: a.additionalRewardsPage + 1,
                        rewardsShown: s,
                      };
                    }),
                    cond: (a) => a.rewardsShown < e.length,
                  },
                },
              },
            },
          }))(V),
      ),
      G = s.bonusesLength(),
      Q = O.context.rewardsShown < G,
      Z = G - O.context.rewardsShown,
      { mainRewards: ee, additionalRewards: ae, additionalRewardsPage: ne } = O.context,
      te = (0, se.useMemo)(
        () => ({ mainRewards: ee, additionalRewards: ae, additionalRewardsPage: ne }),
        [ee, ae, ne],
      ),
      re = () => {
        "showContent" !== f && (g("showContent"), M(Ge.ShowMoreRewards));
      },
      de = (e = !1) => {
        (_({
          action: e ? n.KeyDown : n.Click,
          item: s.isShopAvailable() ? Y.GoToShopButton : Y.ConfirmButton,
          parentScreen: q.RewardsScreen,
        }),
          p(),
          B && !Q && a.openShop(),
          a.onOpenBtnClick());
      },
      le = () => R(!1),
      { handleCloseClick: ce } = K({
        footerAction: x ? le : Q ? re : void 0,
        onClose: (e = !1) => {
          (_({
            action: e ? n.KeyDown : n.Click,
            item: Y.CloseButton,
            parentScreen: q.RewardsScreen,
          }),
            p(),
            T.close());
        },
        onAccept: de,
      }),
      we = (0, se.useCallback)(() => {
        g("showFooter");
      }, []);
    (0, se.useEffect)(() => {
      if (b && "showHeader" === f) return v(() => g("showContent"), 700);
    }, [f, b]);
    const me = x
      ? { variant: "welcome", onContinueClick: le }
      : Q
        ? {
            variant: "moreRewards",
            count: Z,
            onShowMoreClick: () => {
              re();
            },
          }
        : { variant: "accept", shopState: s.shopState(), coinsCount: d, onAcceptClick: de };
    return (0, ie.jsxs)("div", {
      className: k(He, !b && We),
      children: [
        (0, ie.jsx)(J, { smooth: l ? j : void 0, imageRef: l ? S : void 0 }),
        y &&
          (0, ie.jsxs)(ie.Fragment, {
            children: [
              !x &&
                (0, ie.jsx)("div", { className: Ye, children: (0, ie.jsx)(w, { onClose: ce }) }),
              (0, ie.jsx)("div", { className: Ke, children: (0, ie.jsx)(P, {}) }),
              c > 0 &&
                (0, ie.jsx)("div", {
                  className: k(Xe, !x && Ze),
                  children: (0, ie.jsx)(L, { count: c, noAnimation: !x }),
                }),
              (0, ie.jsx)("div", {
                className: k(Ue, !x && Qe, 0 === c && $e),
                children: (0, ie.jsx)(U, {
                  maxCategory: r,
                  category: o,
                  years: c,
                  noAnimation: !x,
                  onShowTooltip: () => {
                    h(n.Viewed);
                  },
                  onHideTooltip: () => {
                    u({
                      action: n.Viewed,
                      item: Y.SeniorityAwardsTooltip,
                      parentScreen: q.RewardsScreen,
                      timeLimit: 0.5,
                    });
                  },
                }),
              }),
              0 === c &&
                (0, ie.jsx)(A, {
                  className: k(qe, !x && Je),
                  path: "seniority_awards.rewardsView.subTitle.info",
                }),
              (x || "showFooter" === f || "finished" === f) &&
                (0, ie.jsx)("div", {
                  className: ea,
                  style: { "--delay": (x ? (0 === c ? 2.5 : 1.8) : 0) + "s" },
                  children: (0, ie.jsx)(H, { ...me }),
                }),
              (0, ie.jsx)(D, {
                hasWelcomeScreen: x,
                onTransitionStart: l ? C : void 0,
                onTransitionEnd: l ? E : void 0,
                children:
                  "showHeader" !== f &&
                  (0, ie.jsx)(pe.Provider, {
                    value: te,
                    children: (0, ie.jsx)(Le, {
                      machineState: O.value,
                      isFirstEnter: O.context.isFirstEnter,
                      years: c,
                      onAnimationEnd: we,
                    }),
                  }),
              }),
            ],
          }),
      ],
    });
  }),
  sa = l(B);
h(
  new d()
    .add(ne)
    .addWithProps(a, { soundsOverrides: sa })
    .render((0, ie.jsx)(aa, {})),
);
