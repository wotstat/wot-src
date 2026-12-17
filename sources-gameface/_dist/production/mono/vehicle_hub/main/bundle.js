import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $ as t,
  $n as s,
  $t as a,
  A as r,
  An as i,
  B as n,
  Bn as o,
  Bt as c,
  Ct as l,
  D as d,
  Dt as h,
  En as m,
  Et as u,
  F as _,
  Fn as p,
  Ft as v,
  G as b,
  Gt as g,
  H as x,
  Hn as f,
  Ht as N,
  I as j,
  In as C,
  J as y,
  Jn as k,
  Jt as w,
  K as I,
  Kn as S,
  Kt as T,
  L as M,
  Ln as P,
  Lt as E,
  M as R,
  Mn as A,
  Mt as B,
  N as O,
  Nn as L,
  Nt as D,
  O as V,
  On as $,
  Ot as z,
  P as H,
  Pn as F,
  Pt as G,
  Qn as W,
  Qt as U,
  R as X,
  Rt as K,
  St as Z,
  T as Y,
  Tn as q,
  Tt as J,
  U as Q,
  Ut as ee,
  V as te,
  Vn as se,
  Vt as ae,
  W as re,
  Wn as ie,
  X as ne,
  Xn as oe,
  Y as ce,
  Yn as le,
  Zn as de,
  Zt as he,
  _ as me,
  _t as ue,
  an as _e,
  at as pe,
  bt as ve,
  cn as be,
  ct as ge,
  dn as xe,
  dt as fe,
  er as Ne,
  et as je,
  fn as Ce,
  ft as ye,
  g as ke,
  gt as we,
  hn as Ie,
  ht as Se,
  in as Te,
  j as Me,
  jn as Pe,
  jt as Ee,
  k as Re,
  kt as Ae,
  ln as Be,
  lt as Oe,
  mn as Le,
  mt as De,
  nn as Ve,
  nt as $e,
  on as ze,
  ot as He,
  pn as Fe,
  pt as Ge,
  q as We,
  qn as Ue,
  qt as Xe,
  rn as Ke,
  rr as Ze,
  sn as Ye,
  st as qe,
  tn as Je,
  tr as Qe,
  tt as et,
  un as tt,
  ut as st,
  v as at,
  vn as rt,
  wn as it,
  wt as nt,
  xn as ot,
  xt as ct,
  y as lt,
  yt as dt,
  z as ht,
  zt as mt,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { n as ut, r as _t } from "../chunks/armor_model.js";
import {
  a as pt,
  c as vt,
  i as bt,
  l as gt,
  n as xt,
  o as ft,
  r as Nt,
  t as jt,
  u as Ct,
} from "../chunks/veh_skill_tree.js";
var [yt, kt] = E("WalletModel")(
    ({ observableModel: e }) => {
      const t = { currencies: e.dict("currencies") };
      return {
        ...t,
        list: v.shallow((e) =>
          Array.from(t.currencies.keys.values()).sort((t, s) => {
            const a = e.indexOf(t),
              r = e.indexOf(s),
              i = e.length;
            return (-1 === a ? i : a) - (-1 === r ? i : r);
          }),
        ),
      };
    },
    ({ externalModel: e }) => ({
      currencyAction: e.createCallback((e) => ({ type: e }), "onCurrencyAction"),
    }),
  ),
  [wt, It] = E()(
    ({ observableModel: e }) => ({
      ...e.primitives({
        vehicleId: "vehicleId",
        isElite: "elite",
        isPremium: "premium",
        vehicleName: "name",
        vehicleShortName: "shortName",
        vehicleLongName: "longName",
        vehicleNation: "nation",
        vehicleRole: "role",
        vehicleLvl: "level",
        rentLeftTime: "rentLeftTime",
        rentLeftBattles: "rentLeftBattles",
        rentLeftWins: "rentLeftWins",
        fromWotPlus: "fromWotPlus",
        state: "state",
        tags: "tags",
        inventoryId: "inventoryId",
      }),
      type: e.transform((e) => (Ae(e.vehicleType) ? e.vehicleType : void 0)),
      state: e.transform((e) => (l(e.state) ? e.state : void 0)),
    }),
    o,
  ),
  St = we(ve({ key: ct(), name: ct() })),
  Tt = ve({ value: Z([dt(), ct()]), state: ct() }),
  Mt = (we(Tt), we(ue(Tt))),
  Pt = Ze.resolve("strings"),
  [Et, Rt] = E()(({ observableModel: e }) => {
    const t = { groups: e.arrayClone("groups") },
      s = v.structural(() =>
        A(t.groups.get(), ({ id: e, tooltipID: t, indicator: s, params: a, extraParams: r }) => ({
          id: e,
          header: Lt(e, t, s),
          characteristics: Ot(a),
          modifications: Ot(r),
        })),
      );
    return { ...t, computes: { columns: s } };
  }, o);
function At(e) {
  return "measureUnit" in e && "template" in e;
}
function Bt(e) {
  const { id: t, value: s, name: a, tooltipID: r } = e,
    i = Mt(s).map((e) => e.value),
    n = a ? St(a) : { key: "", name: "" };
  return {
    type: t,
    tooltipId: r,
    amount: i.length > 1 ? i : i[0],
    name: Dt(t, n),
    templatePath: At(e) ? e.template : void 0,
    measure: At(e) ? e.measureUnit : void 0,
    groupId: At(e) ? e.groupId : void 0,
  };
}
function Ot(e) {
  const t = A(e, Bt);
  return t.length > 0 ? t : void 0;
}
function Lt(e, t, s) {
  return {
    name: Pt.readOrEmpty(`menu.tank_params.${e}`),
    type: e,
    vehicleAmount: s.markerValue,
    maxAmount: s.maxValue,
    currentAmount: s.value,
    tooltipId: t,
  };
}
function Dt(e, { key: t, name: s }) {
  return "" !== s && "" !== t
    ? Pt.readOr(`tank_setup.kpi.bonus.ttc.${t}.${s}`, () =>
        Pt.readOrEmpty(`tank_setup.kpi.bonus.${t}.${s}`),
      )
    : Pt.readOrEmpty(`menu.tank_params.${e}`);
}
var [Vt, $t] = E()(
    ({ observableModel: e }) => {
      const t = e.primitives([
          "action",
          "actionState",
          "actionStateReason",
          "price",
          "oldPrice",
          "currency",
          "priceDiscount",
          "blueprintFragments",
          "blueprintTotal",
          "combatXp",
          "freeXp",
          "timeLeft",
          "cooldownTimeLeft",
          "notInShopVehicle",
          "promoFinishTime",
          "canTradeIn",
        ]),
        s = e.primitives(["elite", "premium"]),
        a = v.primitive(() => t.combatXp.get() + t.freeXp.get());
      return {
        ...t,
        computes: { totalXp: a, isPremium: v.primitive(() => s.elite.get() || s.premium.get()) },
      };
    },
    ({ externalModel: e }) => ({
      action: e.createCallback((e) => ({ action: e }), "onAction"),
      blueprintAction: e.createCallbackNoArgs("onBlueprint"),
    }),
  ),
  [zt, Ht] = E()(
    ({ observableModel: e }) => ({ ...e.primitives(["status"]) }),
    ({ externalModel: e }) => ({ addToComparison: e.createCallbackNoArgs("onAddToComparison") }),
  ),
  Ft = "action_research",
  Gt = "action_purchase",
  Wt = "action_purchase_shop",
  Ut = "action_restore",
  Xt = "action_in_garage",
  Kt = "action_in_lootbox",
  Zt = "action_purchase_lootbox",
  Yt = "action_state_enabled",
  qt = "readyForTradeIn",
  Jt = e(Ne()),
  Qt = {
    priceBlock: "Price_priceBlock_8de1ae95",
    priceContainer: "Price_priceContainer_23342f1a",
    oldPrice: "Price_oldPrice_32b6e4ae",
    price: "Price_8beb5d73",
    discountContainer: "Price_discountContainer_4619aadb",
    discount: "Price_discount_29f8d762",
    discount__research: "Price_discount__research_29f8d762",
    discountTimer: "Price_discountTimer_85a8970a",
    "discountTimer__color-red": "Price_discountTimer__color-red_6a4bb2b4",
    "discountTimer__color-blue": "Price_discountTimer__color-blue_1db7d566",
  },
  es = e(Ce()),
  ts = Se(function ({ className: e }) {
    const t = Ze.resolve("intl"),
      { model: a } = $t(),
      r = a.action.get(),
      i = a.actionStateReason.get(),
      n = a.oldPrice.get(),
      o = a.price.get(),
      c = a.currency.get(),
      l = a.priceDiscount.get(),
      d = "action_research" === r ? y.colors.blue : y.colors.red,
      h = a.promoFinishTime.get(),
      m = (0, Jt.useRef)(0),
      [u, _] = (0, Jt.useState)(0);
    ((0, Jt.useLayoutEffect)(() => {
      const e = Math.max(h - Math.floor(Date.now() / le), 0);
      if ((_(e), !(e <= 0)))
        return (
          (m.current = window.setTimeout(() => _(0), 1e3 * (e + 1))),
          () => clearTimeout(m.current)
        );
    }, [h]),
      _e(() => clearTimeout(m.current)));
    const p = be(
      { currencySize: ce.sizes.small, discountSize: y.sizes.medium },
      { medium: { currencySize: ce.sizes.large, discountSize: y.sizes.large } },
    );
    return (0, es.jsxs)("div", {
      className: s(Qt.priceBlock, e),
      children: [
        n > 0 &&
          n !== o &&
          (0, es.jsx)("div", { className: Qt.oldPrice, children: t.formatNumber("integral", n) }),
        (0, es.jsxs)(ce, {
          type: c,
          size: p.currencySize,
          enough: "notEnoughCredits" !== i && "notEnoughXp" !== i,
          className: Qt.priceContainer,
          reverse: !0,
          children: [
            l > 0 &&
              (0, es.jsxs)("div", {
                className: Qt.discountContainer,
                children: [
                  (0, es.jsx)(y, {
                    color: d,
                    size: p.discountSize,
                    className: s(Qt.discount, "action_research" === r && Qt.discount__research),
                    children: t.formatNumber("integral", -l),
                  }),
                  "readyForTradeIn" !== r &&
                    u > 0 &&
                    (0, es.jsx)("div", {
                      className: s(Qt.discountTimer, Qt[`discountTimer__color-${d}`]),
                      children: (0, es.jsx)(ge, {
                        path: "vehicle_hub.researchPurchase.discountTimer",
                        params: { date: k(h, oe(u).days > 0 ? Qe.ShortDate : Qe.ShortTime) },
                      }),
                    }),
                ],
              }),
            (0, es.jsx)("div", { className: Qt.price, children: ne(o, c) }),
          ],
        }),
      ],
    });
  }),
  ss = "TradeInLabel_8e59d58a",
  as = "TradeInLabel_icon_370a8f6b";
function rs() {
  const e = Ze.resolve("strings"),
    t = Be("vehicle_hub.research_purchase.trade_in", "vehicle_hub.research_purchase.trade_in_big");
  return (0, es.jsxs)("div", {
    ...ee({ args: (0, Jt.useMemo)(() => ({ tooltipId: "tradeInInfo" }), []) }),
    className: ss,
    children: [
      (0, es.jsx)(pe, { className: as, path: t }),
      e.readOrEmpty("tooltips.vehicle.trade"),
    ],
  });
}
var is = "VehicleExperience_54fa17d7",
  ns = "VehicleExperience_row_4f00afbf",
  os = "VehicleExperience_label_452b09a4",
  cs = "VehicleExperience_experience_718161f",
  ls = "VehicleExperience_dots_2b70188e",
  ds = Se(function ({ className: e }) {
    const t = Ze.resolve("intl"),
      a = Ze.resolve("strings"),
      { model: r } = $t(),
      i = r.combatXp.get(),
      n = r.computes.totalXp(),
      o = r.computes.isPremium();
    return (0, es.jsxs)("div", {
      className: s(is, e),
      children: [
        (0, es.jsxs)("div", {
          className: ns,
          children: [
            (0, es.jsx)("div", {
              className: os,
              children: a.readOrEmpty("session_stats.label.gamingXp"),
            }),
            (0, es.jsx)("div", { className: ls }),
            (0, es.jsx)(ce, {
              type: o ? ce.types.eliteXp : ce.types.tankXP,
              size: ce.sizes.extraSmall,
              reverse: !0,
              children: (0, es.jsx)("div", {
                className: cs,
                children: t.formatNumber("integral", i),
              }),
            }),
          ],
        }),
        (0, es.jsxs)("div", {
          className: ns,
          children: [
            (0, es.jsx)("div", {
              className: os,
              children: a.readOrEmpty("session_stats.label.totalXp"),
            }),
            (0, es.jsx)("div", { className: ls }),
            (0, es.jsx)(ce, {
              type: ce.types.custom,
              size: ce.sizes.extraSmall,
              imagePath: o
                ? "vehicle_hub.research_purchase.total_experience_elite"
                : "vehicle_hub.research_purchase.total_experience",
              reverse: !0,
              children: (0, es.jsx)("div", {
                className: cs,
                children: t.formatNumber("integral", n),
              }),
            }),
          ],
        }),
      ],
    });
  }),
  hs = {
    base: "ResearchPurchaseControl_fce6cc10",
    priceBlock: "ResearchPurchaseControl_priceBlock_b9fd7559",
    controls: "ResearchPurchaseControl_controls_9dac55a2",
    actionButton: "ResearchPurchaseControl_actionButton_d5574927",
    buttonContent: "ResearchPurchaseControl_buttonContent_11e8b840",
    buttonContent__blueprintAssembled:
      "ResearchPurchaseControl_buttonContent__blueprintAssembled_bd87c171",
    base__inGarage: "ResearchPurchaseControl_base__inGarage_32499cd8",
    purchaseShopButton: "ResearchPurchaseControl_purchaseShopButton_1d51e5f2",
    recoveryUntil: "ResearchPurchaseControl_recoveryUntil_6b79fd3b",
    garageButton: "ResearchPurchaseControl_garageButton_60f5bbd3",
    blueprintGarageButton: "ResearchPurchaseControl_blueprintGarageButton_32499cd8",
    garageIcon: "ResearchPurchaseControl_garageIcon_7a613811",
    blueprintIcon: "ResearchPurchaseControl_blueprintIcon_a923cdd9",
    blueprintTotal: "ResearchPurchaseControl_blueprintTotal_7c0becbb",
    experienceBlock: "ResearchPurchaseControl_experienceBlock_cd2e5ad7",
    experienceBlock__rent: "ResearchPurchaseControl_experienceBlock__rent_35316773",
    experienceBlock__topOffset: "ResearchPurchaseControl_experienceBlock__topOffset_8a525c2",
    experienceBlock__bottomOffset: "ResearchPurchaseControl_experienceBlock__bottomOffset_b7ecf008",
    lootboxLabel: "ResearchPurchaseControl_lootboxLabel_f0f39650",
  },
  ms = [Xt, Ut, Wt];
function us({ actionType: e }) {
  const t = Ze.resolve("strings");
  switch (e) {
    case Ft:
      return t.readOrEmpty("menu.unlocks.unlockButton");
    case Gt:
      return t.readOrEmpty("menu.research.labels.button.buy");
    case Wt:
      return (0, es.jsxs)(es.Fragment, {
        children: [
          (0, es.jsx)(pe, {
            path: "vehicle_hub.research_purchase.purchase_shop",
            className: hs.purchaseShopButton,
          }),
          t.readOrEmpty("vehicle_preview.buyingPanel.buyBtn.label.buy"),
        ],
      });
    case Ut:
      return t.readOrEmpty("menu.research.labels.button.restore");
    case qt:
      return t.readOrEmpty("hangar.buyVehicleWindow.tradeInBtnLabel");
    case Kt:
      return t.readOrEmpty("vehicle_preview.buyingPanel.buyBtn.label.toBoxes");
    case Zt:
      return (0, es.jsxs)(es.Fragment, {
        children: [
          (0, es.jsx)(pe, {
            path: "vehicle_hub.research_purchase.purchase_shop",
            className: hs.purchaseShopButton,
          }),
          t.readOrEmpty("vehicle_preview.buyingPanel.buyBtn.label.toBoxes"),
        ],
      });
    default:
      return void console.error(`ResearchPurchaseControl_Action: met unexpected action ${e}`);
  }
}
function _s({ blueprintFragments: e, blueprintTotal: t }) {
  const s = Ze.resolve("strings");
  return e === t
    ? (0, es.jsxs)(es.Fragment, {
        children: [
          (0, es.jsx)(pe, {
            path: "vehicle_hub.research_purchase.blueprint_assembled",
            className: hs.blueprintIcon,
          }),
          s.readOrEmpty("blueprints.blueprintProgressBar.complete"),
        ],
      })
    : (0, es.jsxs)(es.Fragment, {
        children: [
          (0, es.jsx)(ge, {
            path: "blueprints.blueprintProgressBar.inProgress.progress",
            params: { values: e },
            upgradeLegacy: !0,
          }),
          (0, es.jsx)(ge, {
            path: "blueprints.blueprintProgressBar.inProgress.values",
            params: { current: "", total: t },
            className: hs.blueprintTotal,
            upgradeLegacy: !0,
          }),
        ],
      });
}
var ps = Se(function ({ className: e }) {
    const a = Ze.resolve("strings"),
      { model: r, controls: i } = $t(),
      { model: n } = It(),
      o = r.action.get(),
      c = r.timeLeft.get(),
      l = r.cooldownTimeLeft.get(),
      d = r.notInShopVehicle.get(),
      h = r.actionState.get(),
      m = r.actionStateReason.get(),
      u = r.blueprintFragments.get(),
      _ = r.blueprintTotal.get(),
      p = r.canTradeIn.get(),
      v = t(de(l), je.compact),
      b = (0, Jt.useMemo)(
        () => k(Date.now() / le + c, oe(c).days > 0 ? Qe.FullDate : Qe.ShortTime),
        [c],
      ),
      x = g({
        header: m ? a.readOrEmpty(`tooltips.vehiclePreview.buyButton.${m}.header`) : void 0,
        body: m
          ? qe(st(a.readOrEmpty(`tooltips.vehiclePreview.buyButton.${m}.body`)), {
              timeLeft: v.items.join(" "),
            })
          : void 0,
      }),
      f = (function (e, t) {
        const s = Ze.resolve("strings"),
          a = g({
            header: s.readOrEmpty(
              "tooltips.blueprint.VehicleBlueprintTooltip.vehicleUnlocked.header",
            ),
            body: s.readOrEmpty("tooltips.blueprint.VehicleBlueprintTooltip.vehicleUnlocked.body"),
          }),
          r = T(
            "blueprintInfo",
            (0, Jt.useMemo)(() => [t], [t]),
          );
        return "action_research" !== e ? a : r;
      })(o, n.vehicleId.get()),
      N = be(
        { buttonSize: et.sizes.extraSmall, recoveryButtonSize: et.sizes.small },
        { small: { buttonSize: et.sizes.small }, medium: { recoveryButtonSize: et.sizes.large } },
      );
    if (d && !ms.includes(o)) return;
    const j = u === _;
    return (0, es.jsx)("div", {
      className: s(hs.base, "action_in_garage" === o && hs.base__inGarage, e),
      children: (() => {
        switch (o) {
          case Xt:
            return (0, es.jsxs)(es.Fragment, {
              children: [
                r.combatXp.get() >= 0 &&
                  (0, es.jsx)(ds, {
                    className: s(hs.experienceBlock, hs.experienceBlock__bottomOffset),
                  }),
                (0, es.jsxs)("div", {
                  className: hs.controls,
                  children: [
                    (0, es.jsxs)(et, {
                      theme: et.themes.secondary,
                      size: N.buttonSize,
                      className: hs.garageButton,
                      classNames: { content: hs.buttonContent },
                      onClick: () => i.action(o),
                      children: [
                        (0, es.jsx)("div", { className: hs.garageIcon }),
                        a.readOrEmpty("menu.research.labels.button.showInHangar"),
                      ],
                    }),
                    _ > 0 &&
                      (0, es.jsx)(et, {
                        ...f,
                        theme: et.themes.secondary,
                        size: N.buttonSize,
                        onClick: () => {
                          (f.onClick(), i.blueprintAction());
                        },
                        className: hs.blueprintGarageButton,
                        classNames: {
                          content: s(hs.buttonContent, j && hs.buttonContent__blueprintAssembled),
                        },
                        children: (0, es.jsx)(_s, { blueprintFragments: u, blueprintTotal: _ }),
                      }),
                  ],
                }),
              ],
            });
          case "action_purchase_can_view_in_garage":
            return (0, es.jsxs)(es.Fragment, {
              children: [
                (0, es.jsx)(ts, { className: hs.priceBlock }),
                (0, es.jsxs)("div", {
                  className: s(hs.controls, hs.controls__rent),
                  children: [
                    (0, es.jsx)(et, {
                      ...(m && x),
                      theme: et.themes.primary,
                      size: N.recoveryButtonSize,
                      className: hs.actionButton,
                      classNames: { content: hs.buttonContent },
                      disabled: h !== Yt,
                      onClick: () => {
                        "action_state_enabled" === h && (m && x?.onClick(), i.action(Gt));
                      },
                      children: (0, es.jsx)(us, { actionType: Gt }),
                    }),
                    (0, es.jsxs)(et, {
                      theme: et.themes.secondary,
                      size: N.recoveryButtonSize,
                      classNames: { content: hs.buttonContent },
                      onClick: () => i.action(Xt),
                      children: [
                        (0, es.jsx)("div", { className: hs.garageIcon }),
                        a.readOrEmpty("menu.research.labels.button.showInHangar"),
                      ],
                    }),
                  ],
                }),
                r.combatXp.get() >= 0 &&
                  (0, es.jsx)(ds, {
                    className: s(
                      hs.experienceBlock,
                      hs.experienceBlock__topOffset,
                      hs.experienceBlock__rent,
                    ),
                  }),
              ],
            });
          case Ft:
          case Gt:
          case Wt:
          case Ut:
          case qt:
            return (0, es.jsxs)(es.Fragment, {
              children: [
                "action_purchase_shop" !== o && (0, es.jsx)(ts, { className: hs.priceBlock }),
                (0, es.jsxs)("div", {
                  className: hs.controls,
                  children: [
                    (0, es.jsx)(et, {
                      ...(m && x),
                      theme: et.themes.primary,
                      size: N.recoveryButtonSize,
                      className: hs.actionButton,
                      classNames: { content: hs.buttonContent },
                      disabled: h !== Yt,
                      onClick: () => {
                        "action_state_enabled" === h && (m && x?.onClick(), i.action(o));
                      },
                      children: (0, es.jsx)(us, { actionType: o }),
                    }),
                    _ > 0 &&
                      (0, es.jsx)(et, {
                        ...f,
                        theme: et.themes.secondary,
                        size: N.recoveryButtonSize,
                        className: hs.actionButton,
                        onClick: () => {
                          (f.onClick(), i.blueprintAction());
                        },
                        classNames: {
                          content: s(hs.buttonContent, j && hs.buttonContent__blueprintAssembled),
                        },
                        children: (0, es.jsx)(_s, { blueprintFragments: u, blueprintTotal: _ }),
                      }),
                    "action_restore" === o &&
                      !d &&
                      (0, es.jsx)("div", {
                        className: hs.recoveryUntil,
                        children: (0, es.jsx)(ge, {
                          path: "vehicle_hub.researchPurchase.recover",
                          params: { date: b },
                        }),
                      }),
                    p && (0, es.jsx)(rs, {}),
                  ],
                }),
                r.combatXp.get() >= 0 &&
                  (0, es.jsx)(ds, {
                    className: s(hs.experienceBlock, hs.experienceBlock__topOffset),
                  }),
              ],
            });
          case Kt:
          case Zt:
            return (0, es.jsxs)(es.Fragment, {
              children: [
                (0, es.jsx)("div", {
                  className: hs.lootboxLabel,
                  children: (0, es.jsx)(ge, {
                    path: "vehicle_preview.buyingPanel.fromBoxes.fullLabel",
                    params: { color: "#ffdd99" },
                  }),
                }),
                (0, es.jsx)("div", {
                  className: hs.controls,
                  children: (0, es.jsx)(et, {
                    theme: et.themes.primary,
                    size: N.recoveryButtonSize,
                    className: hs.actionButton,
                    classNames: { content: hs.buttonContent },
                    disabled: h !== Yt,
                    onClick: () => i.action(o),
                    children: (0, es.jsx)(us, { actionType: o }),
                  }),
                }),
              ],
            });
          default:
            console.error(`RestorePurchaseControl error: got unhandled action ${o}`);
        }
      })(),
    });
  }),
  vs = "VehicleHubTab_tab_ad83357f",
  bs = "VehicleHubTab_content_562b0c6",
  gs = "VehicleHubTab_bubbleContainer_3bb0604f",
  xs = "VehicleHubTab_bubble_90a22cab";
function fs({ id: e, label: t, counter: a, className: r }) {
  const i = Ze.resolve("intl"),
    n = be({ size: x.small }, { large: { size: x.medium } });
  return (0, es.jsxs)(b.Tab, {
    tabId: e,
    className: s(vs, r),
    classNames: { content: bs },
    children: [
      (0, es.jsx)(re, { text: i.toUpperCase(t) }),
      (0, es.jsx)("div", {
        className: gs,
        children: (0, es.jsx)(te.Root, {
          hidden: 0 === a,
          children: (0, es.jsx)(te.Icon, { size: n.size, type: Q.bubble, className: xs }),
        }),
      }),
    ],
  });
}
var Ns = "TabsNavigation_tabsNavigation_f7e0f60f",
  js = "TabsNavigation_switcher_bdc43d73",
  Cs = "TabsNavigation_outerBorder_66e2c4c4",
  ys = "TabsNavigation_mainBorder_1ed0bb59",
  ks = "TabsNavigation_content_7ea34759";
function ws({ tabsList: e, activeTab: t, className: a, ...r }) {
  return (0, es.jsx)("div", {
    className: s(Ns, a),
    children: (0, es.jsx)(b, {
      ...r,
      active: t,
      children: (0, es.jsx)(b.Switcher, {
        classNames: { base: js, outerBorder: Cs, mainBorder: ys, content: ks },
        children: e.map((e) =>
          (0, es.jsx)(fs, { id: e.id, label: e.label, counter: e.counter }, e.id),
        ),
      }),
    }),
  });
}
var Is = "enabled",
  Ss = "VehicleInfo_47f4ed8c",
  Ts = "VehicleInfo_flag_5ec44a26",
  Ms = "VehicleInfo_level_e071b40b",
  Ps = "VehicleInfo_type_3740e975",
  Es = "VehicleInfo_name_a6f9c3ff",
  Rs = "VehicleInfo_name__premium_ac75a868",
  As = "VehicleInfo_additionalInfo_96947fa6",
  Bs = "VehicleInfo_role_dbc46b2d",
  Os = "VehicleInfo_roleIcon_918ece55",
  Ls = "VehicleInfo_roleLabel_32656129",
  Ds = "VehicleInfo_comparison_606a8b9b",
  Vs = "VehicleInfo_rent_1732f1f0",
  $s = "VehicleInfo_rentLabel_33c8aaa",
  zs = "VehicleInfo_rentCounter_771ad73b",
  Hs = "VehicleInfo_rentIcon_1d418163",
  Fs = {
    [B.lightTank]: "LT",
    [B.mediumTank]: "MT",
    [B.heavyTank]: "HT",
    [B.SPG]: "SPG",
    [B["AT-SPG"]]: "ATSPG",
  },
  Gs = "x60x45",
  Ws = "x40x30",
  Us = [J, h.spg];
var Xs = {
    [nt.RENTAL_IS_OVER]: "rentalIsOver",
    [nt.WOT_PLUS_EXCLUSIVE_VEHICLE_DISABLED]: "subscriptionSuspended",
    [nt.SUBSCRIPTION_SUSPENDED]: "subscriptionSuspended",
  },
  Ks = Se(function (e) {
    const t = Ze.resolve("strings"),
      { model: a } = It(),
      r = Ht(),
      i = a.type.get(),
      o = a.vehicleId.get(),
      c = u(a.role.get()),
      l = (function (e, t) {
        if (void 0 === e || "without_role" === t) return;
        const s = Fs[e];
        return e === B.SPG ? `role_${s}` : `role_${s}_${t}`;
      })(i, c),
      d = r.model.status.get(),
      h = a.state.get(),
      m = a.rentLeftTime.get(),
      _ = a.rentLeftWins.get(),
      p = a.rentLeftBattles.get(),
      v = a.nation.get(),
      b = a.longName.get(),
      x = a.shortName.get(),
      f = b.length > 36 ? x : b,
      N = w(
        "vehicleRoles",
        (0, Jt.useMemo)(() => [o], [o]),
      ),
      j = g(
        (() => {
          switch (d) {
            case Is:
              return {
                body: t.readOrEmpty(
                  "veh_compare.vehPreview.compareVehicleBtn.tooltips.addToCompare.body",
                ),
              };
            case "disabledFullBasket":
              return {
                header: t.readOrEmpty(
                  "veh_compare.vehPreview.compareVehicleBtn.tooltips.disabled.header",
                ),
                body: t.readOrEmpty(
                  "veh_compare.vehPreview.compareVehicleBtn.tooltips.disabled.body",
                ),
              };
            case "canNotCompare":
              return {
                header: t.readOrEmpty(
                  "veh_compare.vehPreview.compareVehicleBtn.tooltips.disabled.header",
                ),
                body: t.readOrEmpty(
                  "veh_compare.vehPreview.compareVehicleBtn.tooltips.canNotAddToCompare.body",
                ),
              };
            case "disabledOnServer":
              return {
                header: t.readOrEmpty(
                  "veh_compare.vehPreview.compareVehicleBtn.tooltips.disabled.header",
                ),
                body: t.readOrEmpty(
                  "veh_compare.compareVehicleBtn.tooltips.disabledOnServer.attention",
                ),
              };
            default:
              return (console.error("Comparison status is not handled: ", d), {});
          }
        })(),
      ),
      C = be(
        { roleSize: X.Role.sizes.x16x16, flagSize: Ws },
        { medium: { roleSize: X.Role.sizes.x24x24, flagSize: Gs } },
      ),
      y = Be("vehicle_hub.comparison", "vehicle_hub.comparison_large");
    return (0, es.jsxs)("div", {
      className: s(Ss, e.className),
      children: [
        (0, es.jsxs)(X, {
          children: [
            (0, es.jsx)(pe, { path: `flags.${C.flagSize}.${v}`, className: Ts }),
            (0, es.jsx)(X.Level, { value: a.level.get(), className: Ms }),
            i &&
              (0, es.jsx)(X.Type, {
                type: i,
                size: X.Type.sizes.x64x64,
                premium: a.elite.get(),
                className: Ps,
              }),
            (0, es.jsx)(X.Name, { className: s(Es, a.premium.get() && Rs), children: f }),
            (0, es.jsx)(et, {
              ...j,
              theme: et.themes.secondary,
              size: et.sizes.extraSmall,
              onClick: r.controls.addToComparison,
              className: Ds,
              autoAlignContent: !1,
              disabled: d !== Is,
              children: (0, es.jsx)(pe, { path: y, width: "20rem", height: "20rem" }),
            }),
          ],
        }),
        (0, es.jsxs)("div", {
          className: As,
          children: [
            "without_role" !== c &&
              (0, es.jsxs)("div", {
                ...N,
                className: Bs,
                children: [
                  !Us.includes(c) &&
                    (0, es.jsx)(X.Role, { size: C.roleSize, roleKey: c, classNames: { base: Os } }),
                  l &&
                    (0, es.jsx)("div", {
                      className: Ls,
                      children: (0, es.jsx)(ge, {
                        upgradeLegacy: !0,
                        path: `menu.roleExp.roleName.${l}`,
                        params: { groupName: t.readOrEmpty(`menu.roleExp.roleGroupName.${l}`) },
                      }),
                    }),
                ],
              }),
            (0, es.jsx)(ht, {
              className: Vs,
              children: (() => {
                switch (h) {
                  case nt.RENTAL_IS_OVER:
                  case nt.WOT_PLUS_EXCLUSIVE_VEHICLE_DISABLED:
                  case nt.SUBSCRIPTION_SUSPENDED:
                    return (0, es.jsxs)(es.Fragment, {
                      children: [
                        (0, es.jsx)(n, { className: Hs }),
                        (0, es.jsx)("div", {
                          className: $s,
                          children: t.readOrEmpty(`vehicle_hub.vehicleState.${Xs[h]}`),
                        }),
                      ],
                    });
                  default:
                    if (a.fromWotPlus.get() || (m <= 0 && p <= 0 && _ <= 0)) return;
                    return (0, es.jsxs)(es.Fragment, {
                      children: [
                        (0, es.jsx)("div", {
                          className: $s,
                          children: t.readOrEmpty("subscription.rentButton.label"),
                        }),
                        (0, es.jsx)(ht.ShortCounter, {
                          classNames: { text: zs, icon: Hs },
                          time: m,
                          wins: _,
                          battles: p,
                        }),
                      ],
                    });
                }
              })(),
            }),
          ],
        }),
      ],
    });
  }),
  Zs = Ze.resolve("strings"),
  [Ys, qs] = E()(
    ({ observableModel: e }) => ({
      ...e.primitives(["researchPurchasePluginPath"]),
      root: e.object(),
      researchPurchase: e.object("researchPurchaseModel"),
      menuItems: e.transform(
        (e) =>
          A(e, (e) => ({
            id: e.tabName,
            label: Zs.readOrEmpty(`vehicle_hub.tabs.${e.tabName}`),
            counter: e.counter,
          })),
        "menuItems",
      ),
    }),
    ({ externalModel: e }) => ({
      doAction: e.createCallbackNoArgs("researchPurchaseModel.onAction"),
      doBlueprint: e.createCallbackNoArgs("researchPurchaseModel.onBlueprint"),
      sceneWrapper: {
        onMoveSpace: e.createCallback((e) => e, "onMoveSpace"),
        onMouseOver3dScene: e.createCallback((e) => e, "onMouseOver3dScene"),
      },
      onResize: e.createCallback((e) => e, "onResize"),
    }),
  ),
  Js = {
    root: "/vehicleHub",
    overview: "/vehicleHub/overview",
    modules: "/vehicleHub/modules",
    vehSkillTree: "/vehicleHub/vehSkillTree",
    stats: "/vehicleHub/stats",
    armor: "/vehicleHub/armor",
  };
function Qs({ selectedKey: e, render: t, className: s }) {
  const r = (0, Jt.useRef)(null),
    [i, n] = Je(() => ({ height: 0, config: { tension: 210, friction: 26 } }));
  ((0, Jt.useLayoutEffect)(() => {
    const e = r.current;
    if (!e) return;
    const t = e.offsetHeight || 0;
    n.start({ height: t, immediate: !1 });
  }, [e, n]),
    U(() => {
      const e = r.current;
      if (!e) return;
      const t = e.offsetHeight || 0;
      n.start({ height: t, immediate: !0 });
    }, [n]));
  const o = Ve(e, {
    from: { opacity: 0, y: 8 },
    enter: { opacity: 1, y: 0 },
    leave: { opacity: 0, y: -6 },
    config: { tension: 210, friction: 26 },
  });
  return (0, es.jsx)(a.div, {
    className: s,
    style: { overflow: "hidden", height: i.height.to((e) => `${Math.max(0, Math.round(e))}px`) },
    children: o((e, s) =>
      (0, es.jsx)(a.div, {
        style: { opacity: e.opacity, transform: e.y.to((e) => `translateY(${e}rem)`) },
        children: (0, es.jsx)("div", { ref: r, children: t(s) }),
      }),
    ),
  });
}
var ea = Ze.resolve("views");
function ta(e) {
  return Xe({
    contentId: ea.read((e) => e.mono.vehicle_hub.tooltips.minor_short_tooltip("resId")),
    args: { tooltipType: e },
  });
}
var [sa, aa] = E()(
    ({ observableModel: e }) => {
      const t = e.primitives(["currentGun", "currentShell", "shells"], "attacker"),
        s = {
          ...e.primitives([
            "mainGradient",
            "spacedGradient",
            "penetrationGradient",
            "dragModuleMode",
            "selectedMode",
          ]),
          root: e.object(),
          mainArmor: e.arrayClone("mainArmor"),
          spacedArmor: e.arrayClone("spacedArmor"),
          penetrationChance: e.arrayClone("penetrationChance"),
          noDamage: e.arrayClone("noDamage"),
          attacker: {
            model: e.object("attacker.vehicle"),
            guns: e.arrayClone("attacker.guns"),
            shells: v.shallow(() => t.shells.get().split(",")),
            shellDetails: e.dict("attacker.shellDetails"),
            currentGun: t.currentGun,
            currentShell: t.currentShell,
          },
          vehicle: {
            model: e.object("vehicle"),
            vehicleTurrets: e.arrayClone("vehicle.turrets"),
            vehicleGuns: e.arrayClone("vehicle.guns"),
            hoveredTurret: ot.box(0),
            hoveredGun: ot.box(0),
          },
        },
        a = v.model((e) => A(s.noDamage.get(), (t, s) => ({ ...t, tooltipProps: e[s] })));
      return { ...s, computes: { noDamageWithTooltips: a } };
    },
    ({ model: e, externalModel: t }) => ({
      dragModule: t.createCallback((e) => e, "onDragModule"),
      onDragStateChanged: t.createCallback((e) => ({ state: e }), "onDragStateChanged"),
      modeChanged: t.createCallback((e) => ({ id: e }), "onModeChanged"),
      vehicle: {
        turretItemClick: t.createCallback((e) => ({ compactDescr: e }), "onTurretItemClick"),
        gunItemClick: t.createCallback((e) => ({ compactDescr: e }), "onGunItemClick"),
        setHoveredTurret: rt((t) => e.vehicle.hoveredTurret.set(t)),
        setHoveredGun: rt((t) => e.vehicle.hoveredGun.set(t)),
      },
      attacker: {
        click: t.createCallbackNoArgs("onAttackerClicked"),
        gunItemClick: t.createCallback((e) => ({ compactDescr: e }), "onAttackerGunItemClick"),
        shellItemClick: t.createCallback((e) => ({ index: e }), "onAttackerShellItemClick"),
      },
    }),
  ),
  [ra, ia, na] = E()(({ observableModel: e }) => ({
    ...e.primitives([
      "isCrystalEarnEnabled",
      "isDailyMultipliedXpEnabled",
      "isInfiniteAmmo",
      "isFreeXpReserveEnabled",
    ]),
  }));
var oa = {
    base: "ProBoost_7490b440",
    arrow: "ProBoost_arrow_346b5e61",
    glow: "ProBoost_glow_280ac9aa",
    base__double: "ProBoost_base__double_b53eea3f",
    base__active: "ProBoost_base__active_7b71aa2e",
    corner: "ProBoost_corner_9f13801e",
    base__activating: "ProBoost_base__activating_7b71aa2e",
    "arrow-brightness-activating": "ProBoost_arrow-brightness-activating_7b71aa2e",
    "arrow-translation-activating": "ProBoost_arrow-translation-activating_7b71aa2e",
    "glow-activating": "ProBoost_glow-activating_7b71aa2e",
    triangle: "ProBoost_triangle_ae0f2fba",
    "triangle-opacity-activating": "ProBoost_triangle-opacity-activating_7b71aa2e",
    "triangle-translation-activating": "ProBoost_triangle-translation-activating_7b71aa2e",
    triangle__1: "ProBoost_triangle__1_1cb04326",
    triangle__2: "ProBoost_triangle__2_39aff7fd",
    triangle__3: "ProBoost_triangle__3_e738f7f2",
    base__deactivating: "ProBoost_base__deactivating_7b71aa2e",
    "arrow-deactivating": "ProBoost_arrow-deactivating_7b71aa2e",
  },
  ca = {
    inactive: oa.base__inactive,
    activating: oa.base__activating,
    active: oa.base__active,
    deactivating: oa.base__deactivating,
  };
function la({ className: e, doubleRow: t, state: a = "inactive", isCornerHidden: r = !1 }) {
  return "inactive" === a
    ? null
    : (0, es.jsxs)("div", {
        className: s(oa.base, a && ca[a], t && oa.base__double, e),
        children: [
          (0, es.jsx)("div", { className: oa.glow }),
          !r && (0, es.jsx)("div", { className: oa.corner }),
          (0, es.jsx)("div", { className: oa.arrow }),
          [oa.triangle__1, oa.triangle__2, oa.triangle__3].map((e) =>
            (0, es.jsx)("div", { className: s(oa.triangle, e) }, e),
          ),
        ],
      });
}
var da = "Background_wotPlus_3cf6035a",
  ha = "Background_crystal_6112fa42",
  ma = "Background_bpBonus_cf76872",
  ua = "Background_multiplier_284cda6c",
  _a = "Background_flag_beb58b8",
  pa = "Background_flag__active_de322c1b",
  va = "Background_crystal__limit_61072361";
$e("Favorite", "Background_favorite_d98f92cc", {
  variants: { active: { true: "Background_favorite__active_7f14a6c7" } },
});
function ba({ nationId: e, selected: t, active: a, className: r }) {
  return (0, es.jsx)(pe, {
    className: s(_a, t || (a && pa), r),
    path: `hangar.carousel.cards.flags.x400x300.${R(e)}`,
    position: "top left",
  });
}
Se(function ({ vehicle: e, statistic: t, validBP: a, doubleRow: r, classNames: i }) {
  const n = (0, Jt.useContext)(na.Context)?.model,
    o = n?.isCrystalEarnEnabled.get() ?? !0,
    c = ($(t?.numberOfCrystalEarned ?? [], 1) ?? 0) <= ($(t?.numberOfCrystalEarned ?? [], 0) ?? 0),
    l = t?.proBoostActive,
    d = t?.fromWotPlus,
    h = o && e.crystalEarning && !d,
    m = Ye(l),
    u =
      (n?.isDailyMultipliedXpEnabled.get() ?? !0) &&
      (function (e) {
        return e > 2;
      })(Number(t?.bonusMultiplier)),
    _ = (0, Jt.useMemo)(
      () => (l ? (!1 === m ? "activating" : "active") : m ? "deactivating" : "inactive"),
      [l, m],
    );
  return (0, es.jsxs)(es.Fragment, {
    children: [
      d && (0, es.jsx)("div", { className: s(da, i?.wotPlus) }),
      (0, es.jsx)(la, { state: _, className: i?.proBoostIcon, doubleRow: r, isCornerHidden: h }),
      h && (0, es.jsx)("div", { className: s(ha, c && va, i?.crystal) }),
      t?.bpSpecial && a && (0, es.jsx)("div", { className: s(ma, i?.bpBonus) }),
      u && (0, es.jsx)("div", { className: ua }),
    ],
  });
});
var ga = "Content_7ccb81a0",
  xa = "Content_disabledOverlay_a8908196",
  fa = "Content_base__disabled_da09528a",
  Na = "Content_base__selected_da09528a",
  ja = "Content_base__empty_da09528a";
function Ca({ children: e, selected: t, disabled: a, empty: r }) {
  return (0, es.jsxs)("div", {
    "data-name": "Content",
    className: s(ga, r && ja, t && Na, a && fa),
    children: [e, a && (0, es.jsx)("div", { className: xa })],
  });
}
var ya = "Slot_977dd8f1",
  ka = "Slot_base__wrapper_ae3081b5",
  wa = "Slot_base__disabled_334cc10f",
  Ia = "Slot_base__empty_d386066c",
  Sa = "Slot_content_1a27c8cf",
  Ta = "Slot_base__active_71f19f5c",
  Ma = "Slot_base__selected_71f19f5c",
  Pa = "Slot_selected_6e9f21df",
  Ea = "Slot_selected__border_e2a17304",
  Ra = (0, Jt.memo)(function ({
    children: e,
    selected: t = !1,
    disabled: a = !1,
    active: r,
    className: i,
    ...n
  }) {
    const o = a || void 0 === n.onClick;
    return (0, es.jsx)("div", {
      ...n,
      "data-name": "Slot",
      className: s(ya, r && Ta, t && Ma, a && wa, o && Ia, ka, i),
      children: (0, es.jsxs)("div", {
        className: Sa,
        children: [
          (0, es.jsx)(Ca, { selected: t, disabled: a, empty: o, children: e }),
          t && (0, es.jsx)("div", { className: s(Pa, Ea) }),
          (0, es.jsx)("div", { className: Pa }),
        ],
      }),
    });
  }),
  Aa = "AttackerButton_back_f3468fb6",
  Ba = "AttackerButton_d0427a70",
  Oa = "AttackerButton_info_862cb902",
  La = "AttackerButton_details_79ecbf83",
  Da = "AttackerButton_text_f887a965",
  Va = "AttackerButton_text__premium_22deecb8",
  $a = "AttackerButton_text__level_f95a8a25",
  za = "AttackerButton_vehicleImage_4e081b7d",
  Ha = "AttackerButton_flag_ba7772a9",
  Fa = Se(function (e) {
    const { model: t, controls: a } = aa(),
      i = t.attacker.model.get(),
      n = c(),
      o = Ze.resolve("strings"),
      l = g({
        header: o.readOrEmpty("armor_inspector.attackerTooltip.header"),
        body: o.readOrEmpty("armor_inspector.attackerTooltip.body"),
      });
    return (0, es.jsx)("div", {
      className: s(Ba, e.className),
      children: (0, es.jsxs)(Ra, {
        onClick: function (e) {
          (l.onClick(),
            n.play("click", { target: "vehicle-card", original: e }),
            a.attacker.click());
        },
        onMouseEnter: function (e) {
          (l.onMouseEnter(e), n.play("mouse-enter", { target: "vehicle-card", original: e }));
        },
        onMouseLeave: l.onMouseLeave,
        children: [
          (0, es.jsxs)(X, {
            className: Oa,
            children: [
              (0, es.jsxs)("div", {
                className: La,
                children: [
                  (0, es.jsx)(X.Level, { className: s(Da, $a), value: i.tier }),
                  Ae(i.type) &&
                    (0, es.jsx)(X.Type, {
                      type: i.type,
                      premium: i.isPremium,
                      size: X.Type.sizes.x24x24,
                    }),
                ],
              }),
              (0, es.jsx)("div", {
                className: s(Da, i.isPremium && Va),
                children: (0, es.jsx)(re, { text: i.name }),
              }),
            ],
          }),
          (0, es.jsx)(r, { className: za, name: i.techName }),
          (0, es.jsx)(ba, { nationId: Me.indexOf(i.nation), className: Ha }),
          (0, es.jsx)("div", { className: Aa }),
        ],
      }),
    });
  }),
  Ga = "Shell_background_fc3cb1f9",
  Wa = "Shell_hover_68f02b96",
  Ua = "Shell_7ff268b0",
  Xa = "Shell_base__installed_7aaeeab0",
  Ka = "Shell_check_3f0798fd",
  Za = "Shell_icon_a7dbf5ed",
  Ya = "Shell_mechanics_f9de2c44",
  qa = "Shell_mechanic_786bd5df",
  Ja = Ze.resolve("images"),
  Qa = Ze.resolve("sounds"),
  er = (0, Jt.memo)(function ({
    type: e,
    index: t,
    installed: a,
    mechanics: r,
    className: i,
    onItemClick: n,
  }) {
    const o = ee({
      args: (0, Jt.useMemo)(() => ({ shellIndex: t, tooltipId: "armorInspectorShell" }), [t]),
    });
    return (0, es.jsxs)("div", {
      className: s(Ua, i, a && Xa),
      onClick: function () {
        (o.onClick(), Qa.play("play"), !a && n(t));
      },
      onMouseEnter: function (e) {
        (Qa.play("highlight"), o.onMouseEnter(e));
      },
      onMouseLeave: o.onMouseLeave,
      children: [
        (0, es.jsx)("div", { className: Ga }),
        (0, es.jsx)("div", {
          className: Za,
          style: { backgroundImage: `url(${Ja.readOrEmpty(`shell.small.${e}`)})` },
        }),
        a && (0, es.jsx)("div", { className: Ka }),
        (0, es.jsx)("div", { className: Wa }),
        (0, es.jsx)("div", {
          className: Ya,
          children: A(r || [], ({ name: e }) =>
            (0, es.jsx)(
              "div",
              {
                className: qa,
                style: {
                  backgroundImage: `url(${Ja.readOrEmpty(`loadout.shell_mechanics.${e}.x20x20.loadout_panel_icon`)})`,
                },
              },
              e,
            ),
          ),
        }),
      ],
    });
  }),
  tr = "VehicleModule_background_998eb8e8",
  sr = "VehicleModule_highlight_15fcd2d7",
  ar = "VehicleModule_hover_fff9fc30",
  rr = "VehicleModule_95b5da3",
  ir = "VehicleModule_base__installed_3e6eae19",
  nr = "VehicleModule_check_2b8f10d8",
  or = "VehicleModule_icon_4a44e387",
  cr = "VehicleModule_level_7daa91b3",
  lr = "VehicleModule_mechanics_206965c5",
  dr = "VehicleModule_mechanic_bcc10da6",
  hr = Ze.resolve("images"),
  mr = Ze.resolve("sounds"),
  ur = (0, Jt.memo)(function ({
    data: e,
    installed: t,
    onItemClick: a,
    highlight: r,
    className: i,
    isAttacker: n,
    onHovered: o,
  }) {
    const c = ee({
      args: (0, Jt.useMemo)(
        () => ({ compactDescr: e.compactDescr, tooltipId: "contextVehicleModule", isAttacker: n }),
        [e.compactDescr, n],
      ),
    });
    return (0, es.jsxs)("div", {
      className: s(rr, i, t && ir),
      onClick: function () {
        (c.onClick(), mr.play("play"), !t && a(e.compactDescr));
      },
      onMouseEnter: function (t) {
        (c.onMouseEnter(t), mr.play("highlight"), o && o(e.compactDescr));
      },
      onMouseLeave: function () {
        (c.onMouseLeave(), o && o(0));
      },
      children: [
        (0, es.jsx)("div", { className: tr }),
        (0, es.jsx)("div", {
          className: or,
          style: { backgroundImage: `url(${hr.readOrEmpty(`modules.${e.image}`)})` },
        }),
        t && (0, es.jsx)("div", { className: nr }),
        r && (0, es.jsx)("div", { className: sr }),
        (0, es.jsx)("div", { className: ar }),
        (0, es.jsx)(X.Level, { className: cr, value: e.level }),
        (0, es.jsx)("div", {
          className: lr,
          children: A(e.mechanics, (e) =>
            (0, es.jsx)(
              "div",
              {
                className: dr,
                style: {
                  backgroundImage: `url(${hr.readOrEmpty(`vehicle_hub.mechanics.x20x20.${e}`)})`,
                },
              },
              e,
            ),
          ),
        }),
      ],
    });
  }),
  _r = "AttackerConfiguration_c298d361",
  pr = "AttackerConfiguration_title_769ee3f8",
  vr = "AttackerConfiguration_attackerButton_709cc1e9",
  br = "AttackerConfiguration_row_27dd5b68",
  gr = "AttackerConfiguration_item_3eff6e9f",
  xr = "AttackerConfiguration_base__fiveGuns_d70d456b",
  fr = "AttackerConfiguration_item__disappearing_be1130fa",
  Nr = Se(function ({ shells: e, vehicleCD: t, currentGun: a }) {
    const { model: r, controls: i } = aa(),
      n = r.attacker.currentShell.get(),
      o = (0, Jt.useRef)(n),
      c = (0, Jt.useRef)(a),
      l = (0, Jt.useRef)(t),
      d = c.current !== a || l.current !== t;
    return (
      d || (o.current = n),
      (0, es.jsx)(
        "div",
        {
          className: br,
          children: A(e, (e, n) =>
            (0, es.jsx)(
              er,
              {
                type: e,
                index: n,
                className: s(gr, d && fr),
                onItemClick: i.attacker.shellItemClick,
                installed: o.current === n,
                mechanics: r.attacker.shellDetails.get(n)?.mechanics,
              },
              `${t}_${a}_${n}`,
            ),
          ),
        },
        `${t}_${a}_shells`,
      )
    );
  }),
  jr = Se(function () {
    const e = Ze.resolve("strings"),
      { model: t, controls: a } = aa(),
      r = t.attacker.currentGun.get(),
      i = t.attacker.model.get(),
      n = t.attacker.guns.get(),
      o = `${i.vehicleCD}_${r}`,
      c = (0, Jt.useRef)(new Map());
    c.current.has(o) || c.current.set(o, [...t.attacker.shells()]);
    const l = ta(ut.ATTACKING_CONFIGURATION);
    return (0, es.jsxs)("div", {
      className: s(_r, 5 === n.length && xr),
      children: [
        (0, es.jsx)("div", {
          ...l,
          className: pr,
          children: e.readOrEmpty("armor_inspector.attackerTitle"),
        }),
        (0, es.jsx)(Fa, { className: vr }),
        (0, es.jsx)(
          "div",
          {
            className: br,
            children: A(n, (e) =>
              (0, es.jsx)(
                ur,
                {
                  data: e,
                  className: gr,
                  onItemClick: a.attacker.gunItemClick,
                  installed: r === e.compactDescr,
                  isAttacker: !0,
                },
                `${i.vehicleCD}_${e.compactDescr}_gun`,
              ),
            ),
          },
          `${i.vehicleCD}_guns`,
        ),
        (0, es.jsx)(Qs, {
          selectedKey: o,
          render: (e) =>
            (0, es.jsx)(Nr, { shells: c.current.get(e), vehicleCD: i.vehicleCD, currentGun: r }),
        }),
      ],
    });
  }),
  Cr = "Dropdown_itemBg_84c73399",
  yr = "Dropdown_a0f4fd41",
  kr = "Dropdown_trigger_b4489099",
  wr = "Dropdown_triggerBase_ada4928c",
  Ir = "Dropdown_triggerContent_1541ceab",
  Sr = "Dropdown_triggerLabel_2cca2ece",
  Tr = "Dropdown_arrow_9e61cc83",
  Mr = "Dropdown_arrow__opened_c6f1e212",
  Pr = "Dropdown_popover_9b57a2dd",
  Er = "Dropdown_list_989491cc",
  Rr = "Dropdown_item_e54f38ae",
  Ar = "Dropdown_item__selected_a91993a3",
  Br = Se(function ({ items: e, selectedId: t, onChange: a, className: r }) {
    const { breakpoint: i } = xe(),
      n = i.weight >= Le.large.weight;
    return (0, es.jsx)("div", {
      className: s(yr, r),
      children: (0, es.jsxs)(Re, {
        children: [
          (0, es.jsx)(Re.Portal, {
            position: "bottom",
            pivot: 0,
            lazy: !0,
            children: (0, es.jsx)(Dr, {
              children: (0, es.jsx)("div", {
                className: Er,
                children: e.map((e) =>
                  (0, es.jsx)(Or, { option: e, selected: e.id === t, onSelect: a }, e.id),
                ),
              }),
            }),
          }),
          (0, es.jsx)(Re.Trigger, {
            children: (s) =>
              (0, es.jsxs)(et, {
                theme: "secondary",
                size: n ? et.sizes.large : et.sizes.small,
                className: kr,
                classNames: { content: Ir, base: wr },
                onClick: s.onClick,
                "data-popover-trigger-id": s["data-popover-trigger-id"],
                children: [
                  (0, es.jsx)("span", {
                    className: Sr,
                    children: e.find((e) => e.id === t)?.label,
                  }),
                  (0, es.jsx)(Lr, {}),
                ],
              }),
          }),
        ],
      }),
    });
  }),
  Or = Se(function ({ option: e, selected: t, onSelect: a }) {
    const r = Re.use();
    return (0, es.jsxs)("div", {
      className: s(Rr, t && Ar),
      onClick: function () {
        (a(e.id), r.close());
      },
      children: [(0, es.jsx)("div", { className: Cr }), (0, es.jsx)("span", { children: e.label })],
    });
  });
function Lr(e) {
  const t = Re.use();
  return (0, es.jsx)("div", { className: s(Tr, t.opened && Mr, e.className) });
}
function Dr({ children: e }) {
  const t = Re.use(),
    s = t.trigger.bounding.get(),
    [a, r] = Jt.useState(s?.width),
    i = Jt.useRef(null);
  (Jt.useLayoutEffect(() => {
    t.opened &&
      ((i.current = document.querySelector(`[data-popover-trigger-id="${t.id}"]`)),
      i.current && r(i.current.offsetWidth));
  }, [t.id, t.opened]),
    he(() => {
      const e = i.current;
      e && t.opened && r(e.offsetWidth);
    }, [t.opened]));
  const n = a ?? s?.width;
  return (0, es.jsx)(tt, {
    children: (0, es.jsx)(Re.Display, {
      className: Pr,
      style: { width: n ? `${n}px` : void 0 },
      children: e,
    }),
  });
}
var Vr = "ArmorMeterValue_armor_c708c6a5",
  $r = "ArmorMeterValue_overlay_67fa364",
  zr = "ArmorMeterValue_disabled_b9c2da32",
  Hr = "ArmorMeterValue_e0f8b036",
  Fr = "ArmorMeterValue_values_edf27e48",
  Gr = (0, Jt.memo)(function ({
    leftValue: e,
    rightValue: t,
    color: s,
    overlay: a,
    isActive: r,
    tooltipProps: i,
  }) {
    return (0, es.jsxs)("div", {
      className: Hr,
      style: { backgroundColor: s },
      ...i,
      children: [
        !r && (0, es.jsx)("div", { className: zr }),
        (0, es.jsx)("div", { className: Vr }),
        a && (0, es.jsx)("div", { className: $r, style: { backgroundImage: `url(${a})` } }),
        (0, es.jsxs)("div", {
          className: Fr,
          children: [(0, es.jsx)("div", { children: e }), (0, es.jsx)("div", { children: t })],
        }),
      ],
    });
  }),
  Wr = "ArmorMeter_header_878d962e",
  Ur = "ArmorMeter_title_c2ee230",
  Xr = "ArmorMeter_title__units_d774d0df",
  Kr = "ArmorMeter_meter_78fb8137";
function Zr({
  title: e,
  units: t,
  className: a,
  armorValues: r,
  gradient: i,
  isLastSegmentStatic: n = !0,
}) {
  const o = n ? (100 * (r.length - 1)) / r.length : 100;
  return (0, es.jsxs)("div", {
    className: a,
    children: [
      e &&
        (0, es.jsxs)("div", {
          className: Wr,
          children: [
            (0, es.jsx)(re, { text: e, className: Ur }),
            t && (0, es.jsx)("div", { className: s(Ur, Xr), children: t }),
          ],
        }),
      (0, es.jsx)("div", {
        className: Kr,
        style: i ? { background: `url(${i}) left center / ${o}% 100% no-repeat` } : void 0,
        children: r.map((e, t) => (0, es.jsx)(Gr, { ...e }, t)),
      }),
    ],
  });
}
var Yr = "NominalArmor_5be295bc",
  qr = "NominalArmor_armor_ab870a58",
  Jr = "NominalArmor_armor__spaced_a4926c3",
  Qr = Ze.resolve("strings"),
  ei = Se(function () {
    const { model: e } = aa(),
      t = ta(ut.MAIN_ARMOR),
      a = ta(ut.SPACED_ARMOR);
    return (0, es.jsxs)("div", {
      className: Yr,
      children: [
        (0, es.jsx)("div", {
          ...t,
          children: (0, es.jsx)(Zr, {
            className: qr,
            title: Qr.readOrEmpty("armor_inspector.armorValues.title.main"),
            units: Qr.readOrEmpty("armor_inspector.armorValues.title.values"),
            armorValues: e.mainArmor.get(),
            gradient: e.mainGradient.get(),
          }),
        }),
        (0, es.jsx)("div", {
          ...a,
          children: (0, es.jsx)(Zr, {
            className: s(qr, Jr),
            title: Qr.readOrEmpty("armor_inspector.armorValues.title.spaced"),
            units: Qr.readOrEmpty("armor_inspector.armorValues.title.values"),
            armorValues: e.spacedArmor.get(),
            gradient: e.spacedGradient.get(),
          }),
        }),
      ],
    });
  }),
  ti = "PenetrationChance_45438766",
  si = "PenetrationChance_armor_af76e8b0",
  ai = "PenetrationChance_armor__noDamage_7d565334",
  ri = Ze.resolve("strings"),
  ii = Se(function () {
    const { model: e } = aa(),
      t = ta(ut.DEALING_DAMAGE_CHANCE),
      a = [ta(ut.RICOCHET), ta(ut.NO_DAMAGE)];
    return (0, es.jsxs)("div", {
      className: ti,
      children: [
        (0, es.jsx)("div", {
          ...t,
          children: (0, es.jsx)(Zr, {
            className: si,
            title: ri.readOrEmpty("armor_inspector.armorValues.title.penetration"),
            units: ri.readOrEmpty("armor_inspector.armorValues.title.percent"),
            armorValues: e.penetrationChance.get(),
            gradient: e.penetrationGradient.get(),
            isLastSegmentStatic: !1,
          }),
        }),
        (0, es.jsx)(Zr, {
          className: s(si, ai),
          title: ri.readOrEmpty("armor_inspector.armorValues.title.other"),
          armorValues: e.computes.noDamageWithTooltips(a),
        }),
      ],
    });
  }),
  ni = "Separator_1dc887a0",
  oi = "Separator_noise_ee3f6dd1";
function ci({ className: e }) {
  return (0, es.jsx)("div", {
    className: s(ni, e),
    children: (0, es.jsx)("div", { className: s(oi) }),
  });
}
var li = "VehicleConfiguration_6403517c",
  di = "VehicleConfiguration_modulesTitle_3d4a7e5b",
  hi = "VehicleConfiguration_configuration_a3eac7e9",
  mi = "VehicleConfiguration_row_1fad8087",
  ui = "VehicleConfiguration_item_3d2220d2",
  _i = "VehicleConfiguration_base__fiveGuns_1dc0c44",
  pi = (0, Jt.memo)(function ({
    modules: e,
    currentModule: t,
    hoveredDependent: s,
    dependentModules: a,
    onItemClick: r,
    onHovered: n,
  }) {
    let o = 0;
    if (s) {
      const e = m(a, (e) => e.compactDescr === s);
      e && !i(e.dependencies, t) && (o = Pe(e.dependencies) || 0);
    }
    return (0, es.jsx)("div", {
      className: mi,
      children: A(e, (e) =>
        (0, es.jsx)(
          ur,
          {
            data: e,
            onItemClick: r,
            installed: t === e.compactDescr,
            highlight: o === e.compactDescr,
            className: ui,
            onHovered: n,
          },
          e.compactDescr,
        ),
      ),
    });
  }),
  vi = Se(function () {
    const e = Ze.resolve("strings"),
      { model: t, controls: a } = aa(),
      r = t.vehicle.model.get(),
      i = t.vehicle.vehicleTurrets.get(),
      n = t.vehicle.vehicleGuns.get();
    return (0, es.jsxs)("div", {
      className: s(li, 5 === n.length && _i),
      children: [
        (0, es.jsx)("div", {
          className: di,
          children: e.readOrEmpty("armor_inspector.modules.title"),
        }),
        (0, es.jsx)("div", { className: hi, children: r.configurationTitle }),
        i.length > 0 &&
          (0, es.jsx)(pi, {
            modules: i,
            currentModule: r.currentTurret,
            hoveredDependent: t.vehicle.hoveredGun.get(),
            dependentModules: n,
            onHovered: a.vehicle.setHoveredTurret,
            onItemClick: a.vehicle.turretItemClick,
          }),
        (0, es.jsx)("div", {
          className: mi,
          children: (0, es.jsx)(pi, {
            modules: n,
            currentModule: r.currentGun,
            hoveredDependent: t.vehicle.hoveredTurret.get(),
            dependentModules: i,
            onHovered: a.vehicle.setHoveredGun,
            onItemClick: a.vehicle.gunItemClick,
          }),
        }),
      ],
    });
  }),
  bi = {
    base: "Armor_508e908c",
    header: "Armor_header_3d9358d9",
    icon: "Armor_icon_5182a32c",
    dropdown: "Armor_dropdown_5c6128da",
    content: "Armor_content_f9da42bf",
    sceneWrapper: "Armor_sceneWrapper_c36410b4",
    tint: "Armor_tint_a12f2cc7",
    tint__right: "Armor_tint__right_3baf8f03",
  },
  gi = Ze.resolve("strings"),
  xi = Ze.resolve("views"),
  fi = Se(function () {
    const { controls: e } = qs(),
      { model: t, controls: a } = aa(),
      [r, i] = (0, Jt.useState)(!1),
      n = Xe({ contentId: xi.read((e) => e.mono.vehicle_hub.tooltips.minor_tooltip("resId")) }),
      o = Object.values(_t).map((e) => ({
        id: e,
        label: gi.readOrEmpty(`armor_inspector.menu.${e}`),
      }));
    function c(e) {
      switch (e) {
        case _t.NOMINAL:
          return (0, es.jsx)(ei, {});
        case _t.PENETRATION:
          return (0, es.jsx)(ii, {});
        default:
          return null;
      }
    }
    const l = t.selectedMode.get(),
      d = c(l);
    const h = (0, Jt.useCallback)(
      (e) => {
        ((e && t.dragModuleMode.get()) || (!e && r)) && (i(e), a.onDragStateChanged(e));
      },
      [a, r, t.dragModuleMode],
    );
    return (0, es.jsxs)("div", {
      className: bi.base,
      children: [
        (0, es.jsx)(O, {
          className: bi.sceneWrapper,
          moveSpace: function (t) {
            r ? a.dragModule(t) : e.sceneWrapper.onMoveSpace(t);
          },
          onDragStateChange: h,
          onMouseOver3dScene: e.sceneWrapper.onMouseOver3dScene,
        }),
        (0, es.jsx)("div", { className: bi.tint }),
        (0, es.jsx)("div", { className: s(bi.tint, bi.tint__right) }),
        (0, es.jsx)(vi, {}),
        (0, es.jsxs)("div", {
          className: bi.content,
          children: [
            (0, es.jsxs)("div", {
              ...n,
              className: bi.header,
              children: [
                (0, es.jsx)("span", { children: gi.readOrEmpty("armor_inspector.menu.header") }),
                (0, es.jsx)("div", { className: bi.icon }),
              ],
            }),
            (0, es.jsx)("div", {
              className: bi.dropdown,
              children: (0, es.jsx)(Br, {
                items: o,
                selectedId: t.selectedMode.get(),
                onChange: a.modeChanged,
              }),
            }),
            (0, es.jsx)(ci, { className: bi.separator }),
            (0, es.jsx)(Qs, { selectedKey: l, render: c }),
            d && (0, es.jsx)(ci, { className: bi.separator }),
            (0, es.jsx)(jr, {}),
          ],
        }),
      ],
    });
  });
function Ni() {
  return (0, es.jsx)(sa, {
    options: { context: "model.armorModel" },
    children: (0, es.jsx)(mt, { children: (0, es.jsx)(fi, {}) }),
  });
}
function ji({ src: e, hidden: t = !1 }) {
  const s = V(e);
  if ("failure" === s.status) throw s.error;
  if ("loading" === s.status || t) return null;
  const a = s.result.component;
  if (!d(a)) throw new Error(`Incorrect type of ${e}`);
  return (0, es.jsx)(a, {});
}
var Ci = (function (e) {
    return (
      (e.UNKNOWN = "unknown"),
      (e.MAGAZINE_GUN = "magazineGun"),
      (e.AUTO_LOADER_GUN = "autoLoaderGun"),
      (e.AUTO_LOADER_GUN_BOOST = "autoLoaderGunBoost"),
      (e.DAMAGE_MUTABLE = "damageMutable"),
      (e.DUAL_GUN = "dualGun"),
      (e.HYDRAULIC_CHASSIS = "hydraulicChassis"),
      (e.TRACK_WITHIN_TRACK = "trackWithinTrack"),
      (e.SIEGE_MODE = "siegeMode"),
      (e.STUN = "stun"),
      (e.HYDRAULIC_WHEELED_CHASSIS = "hydraulicWheeledChassis"),
      (e.TURBOSHAFT_ENGINE = "turboshaftEngine"),
      (e.ROCKET_ACCELERATION = "rocketAcceleration"),
      (e.TARGET_DESIGNATOR = "targetDesignator"),
      (e.DUAL_ACCURACY = "dualAccuracy"),
      (e.AUTO_SHOOT_GUN = "autoShootGun"),
      (e.TWIN_GUN = "twinGun"),
      (e.IMPROVED_RAMMING = "improvedRamming"),
      (e.CONCENTRATION_MODE = "concentrationMode"),
      (e.BATTLE_FURY = "battleFury"),
      (e.EXTRA_SHOT_CLIP = "extraShotClip"),
      (e.POWER_MODE = "powerMode"),
      (e.ACCURACY_STACKS = "accuracyStacks"),
      (e.SUPPORT_WEAPON = "supportWeapon"),
      (e.PILLBOX_SIEGE_MODE = "pillboxSiegeMode"),
      (e.CHARGEABLE_BURST = "chargeableBurst"),
      (e.SHELL_CALIBRATION = "shellCalibration"),
      (e.RECHARGEABLE_NITRO = "rechargeableNitro"),
      (e.CHARGE_SHOT = "chargeShot"),
      (e.OVERHEAT_STACKS = "overheatStacks"),
      (e.REPLACEABLE_STACKS = "replaceableStacks"),
      (e.SIGHT_POINTER = "sightPointer"),
      (e.STANCE_DANCE = "stanceDance"),
      (e.AUTORELOADER_SURGE = "autoreloaderSurge"),
      (e.STATIONARY_RELOAD = "stationaryReload"),
      (e.OVERHEAT_GUN = "overheatGun"),
      (e.HEATING_ZONES_GUN = "heatingZonesGun"),
      (e.LOW_CHARGE_SHOT = "lowChargeShot"),
      (e.STAGED_JET_BOOSTERS = "stagedJetBoosters"),
      (e.PROPELLANT_GUN = "propellantAfterburnerGun"),
      (e.WHEELED_DASH = "wheeledDash"),
      (e.MOBILITY_RAMMING = "mobilityRamming"),
      (e.AUXILIARY_ROCKET_LAUNCHER = "auxiliaryRocketLauncher"),
      (e.SHELL_PARAMS_SWITCHER = "shellParamsSwitcher"),
      (e.BUSTLE_FEED = "bustleFeed"),
      (e.COMBAT_THROTTLE = "combatThrottle"),
      (e.MENACING_GAZE = "menacingGaze"),
      (e.SELF_HP_RECOVERY = "selfHPRecovery"),
      e
    );
  })({}),
  yi = (function (e) {
    return ((e.UNDEFINED = "undefined"), (e.SILVER = "silver"), (e.GOLD = "gold"), e);
  })({}),
  ki = {
    [Ci.AUTO_SHOOT_GUN]: 10,
    [Ci.MAGAZINE_GUN]: 20,
    [Ci.AUTO_LOADER_GUN]: 30,
    [Ci.AUTO_LOADER_GUN_BOOST]: 40,
    [Ci.DAMAGE_MUTABLE]: 50,
    [Ci.DUAL_GUN]: 60,
    [Ci.DUAL_ACCURACY]: 70,
    [Ci.HYDRAULIC_CHASSIS]: 80,
    [Ci.TRACK_WITHIN_TRACK]: 90,
    [Ci.TWIN_GUN]: 100,
    [Ci.SIEGE_MODE]: 110,
    [Ci.STUN]: 120,
    [Ci.HYDRAULIC_WHEELED_CHASSIS]: 130,
    [Ci.TURBOSHAFT_ENGINE]: 140,
    [Ci.ROCKET_ACCELERATION]: 150,
  },
  [wi, Ii] = E()(
    ({ observableModel: e }) => {
      const t = {
          root: e.object(),
          prevResearchItems: e.arrayClone("prevResearchItems"),
          currentResearchItems: e.arrayClone("currentResearchItems"),
          researchItems: e.dict("researchItems"),
          selectedId: ot.box(0),
          hoveredId: ot.box(0),
          fieldModificationHover: ot.box(!1),
        },
        s = v.model((e) => {
          const s = t.researchItems.get(e);
          return s
            ? C(s.mechanics, (e, t) => {
                const s = ki[e.name],
                  a = ki[t.name];
                return s && a ? s - a : 0;
              })
            : [];
        }),
        a = v.primitive((e) => {
          const s = t.researchItems.get(e);
          return (
            !(!s || 0 === s.path.length) &&
            p(s.path, (e) => {
              const s = t.researchItems.get(e);
              return !!s && !s.isResearched;
            })
          );
        }),
        r = v.model((e) =>
          q(t.researchItems.get(e)?.urgentIds ?? [], (e) => !t.researchItems.get(e)?.isInstalled),
        ),
        n = v.model((e) => A(r(e), (e) => t.researchItems.get(e)?.primaryClass ?? "")),
        o = v.primitive((e) => i(r(t.selectedId.get()), e)),
        c = v.primitive((e) => i(r(t.hoveredId.get()), e));
      return {
        ...t,
        computes: {
          mechanics: s,
          isDisabled: a,
          getUrgent: r,
          getUrgentNames: n,
          isUrgentSelected: o,
          isUrgentHover: c,
        },
      };
    },
    ({ externalModel: e, model: t }) => {
      const s = rt((e) => {
          t.fieldModificationHover.set(e);
        }),
        a = rt((e) => {
          t.selectedId.set(e);
        }),
        r = rt((e) => {
          t.hoveredId.set(e);
        }),
        i = rt(() => t.hoveredId.set(0));
      return {
        changeVehicle: e.createCallback((e) => ({ itemCD: e }), "onVehicleChange"),
        installItem: e.createCallback((e) => ({ itemCD: e }), "onInstallItem"),
        unlockItem: e.createCallback((e) => ({ itemCD: e }), "onUnlockItem"),
        buyAndInstallItem: e.createCallback((e) => ({ itemCD: e }), "onBuyAndInstallItem"),
        sellItem: e.createCallback((e) => ({ itemCD: e }), "onSellItem"),
        setFieldModificationHover: s,
        setSelectedID: a,
        setHoverID: r,
        clearUrgentHover: i,
      };
    },
  ),
  [Si, Ti] = E()(
    ({ observableModel: e }) => ({ ...e.primitives(["state", "counter"]) }),
    ({ externalModel: e }) => ({
      openPostProgression: e.createCallbackNoArgs("onVehiclePostProgression"),
    }),
  ),
  Mi = "BlockWithCoords_vehicleBox_5d1a08b4",
  Pi = function ({ onCoordsChange: e, className: t }) {
    const a = (0, Jt.useRef)(null),
      r = ze(() => {
        const t = a.current?.getBoundingClientRect();
        t &&
          e({
            xmin: Math.floor(t.left),
            ymin: Math.floor(t.top),
            xmax: Math.floor(t.right),
            ymax: Math.floor(t.bottom),
          });
      });
    return (
      (0, Jt.useLayoutEffect)(
        () => (
          r(),
          window.addEventListener("resize", r),
          () => {
            window.removeEventListener("resize", r);
          }
        ),
        [r],
      ),
      (0, es.jsx)("div", { className: s(Mi, t), ref: a })
    );
  },
  Ei = "VehicleBox_vehicleBox_2620d40",
  Ri = function ({ className: e, classNames: t }) {
    const [a, r] = (0, Jt.useState)({ xmin: 0, ymin: 0, xmax: 0, ymax: 0 }),
      { controls: i } = qs();
    return (
      (0, Jt.useEffect)(() => {
        a.xmax > a.xmin && i.onResize(a);
      }, [i, a]),
      (0, es.jsx)("div", {
        className: e,
        children: (0, es.jsx)(Pi, { onCoordsChange: r, className: s(Ei, t?.boxWithCoords) }),
      })
    );
  },
  Ai = {
    background: "FieldModification_background_ee006933",
    base: "FieldModification_9fc9bb71",
    button: "FieldModification_button_6d46a00e",
    button__locked: "FieldModification_button__locked_ee006933",
    corners: "FieldModification_corners_e6f28170",
    corners__locked: "FieldModification_corners__locked_6a807d70",
    lock: "FieldModification_lock_f63eaae",
    lock__visible: "FieldModification_lock__visible_b9aeadbc",
    content: "FieldModification_content_7a7b0353",
    button__secondary: "FieldModification_button__secondary_ee006933",
    button__enabled: "FieldModification_button__enabled_ee006933",
    button__unlocked: "FieldModification_button__unlocked_ee006933",
    icon: "FieldModification_icon_d613f266",
    descriptionContainer: "FieldModification_descriptionContainer_ccd688fe",
    description: "FieldModification_description_e3266628",
    description__visible: "FieldModification_description__visible_b9aeadbc",
    bubble: "FieldModification_bubble_df0e85ba",
  },
  Bi = $e("FieldModificationButton", {
    element: et,
    className: s(Ai.button, Ai.button__secondary, Ai.button__enabled),
    cva: { variants: { locked: { true: Ai.button__locked, false: Ai.button__unlocked } } },
  });
var Oi = Se(function ({ className: e }) {
    const t = Ze.resolve("strings"),
      a = Ze.resolve("views"),
      { model: r, controls: i } = Ti(),
      { model: n, controls: o } = Ii(),
      c = r.state.get(),
      l = n.currentResearchItems.get()[0],
      d = l ? n.researchItems.get(l.id) : void 0,
      h = Xe({
        contentId: a.read((e) => e.lobby.tooltips.VehPostProgressionEntryPointTooltip("resId")),
      });
    const m = be(
      { buttonSize: et.sizes.small, bubbleSize: x.small },
      { large: { buttonSize: et.sizes.large, bubbleSize: x.medium } },
    );
    var u, _;
    if (0 !== c)
      return (0, es.jsxs)("div", {
        className: s(Ai.base, e),
        children: [
          (0, es.jsxs)(Bi, {
            theme: et.themes.secondary,
            size: m.buttonSize,
            classNames: { background: Ai.background, overlay: Ai.overlay, content: Ai.content },
            locked: 1 === c,
            onMouseEnter: function (e) {
              (h.onMouseEnter(e), o.setFieldModificationHover(!0));
            },
            onMouseLeave: function () {
              (h.onMouseLeave(), o.setFieldModificationHover(!1));
            },
            onClick: function () {
              (h.onClick(), i.openPostProgression());
            },
            autoAlignContent: !1,
            children: [
              (0, es.jsx)("div", { className: Ai.icon }),
              t.readOrEmpty("vehicle_hub.modules.controls.button.field_modification"),
            ],
          }),
          (0, es.jsx)("div", { className: s(Ai.lock, 1 === c && Ai.lock__visible) }),
          (0, es.jsx)("div", { className: s(Ai.corners, 1 === c && Ai.corners__locked) }),
          (0, es.jsx)(te.Root, {
            hidden: 0 === r.counter.get(),
            className: Ai.bubble,
            children: (0, es.jsx)(te.Icon, { size: m.bubbleSize, type: Q.bubble }),
          }),
          d &&
            (0, es.jsx)("div", {
              className: Ai.descriptionContainer,
              children: (0, es.jsx)("div", {
                className: s(
                  Ai.description,
                  1 === c && n.fieldModificationHover.get() && Ai.description__visible,
                ),
                children: t.readOrEmpty(
                  `veh_post_progression.researchEntry.status.${((u = d.isElite), (_ = d.isInInventory), u || _ ? (u ? (_ ? void 0 : "notPurchased") : "notResearched") : "notResearchedNotPurchased")}`,
                  "silent",
                ),
              }),
            }),
        ],
      });
  }),
  Li = "Control_6fe95751",
  Di = "Control_topContainer_5fe23b14",
  Vi = "Control_fieldModification_9434b7fa",
  $i = "Control_separator_523d2573",
  zi = "Control_descriptor_6451bfc5",
  Hi = "Control_controls_c1ed063f",
  Fi = "Control_info_76cccc17",
  Gi = "Control_currency_6bfd0c7d",
  Wi = "Control_name_91f33520",
  Ui = "Control_moduleName_b5e482cd",
  Xi = "Control_secondaryButton_e863701f",
  Ki = Ze.resolve("strings"),
  Zi = "researched",
  Yi = "vehicleInBattle",
  qi = "eliteVehicle",
  Ji = "disableVehicle",
  Qi = "moduleMounted",
  en = "disableModule",
  tn = "buyVehicle",
  sn = "buyAndInstall",
  an = "research",
  rn = "mount",
  nn = "enabled",
  on = "battle",
  cn = "damaged",
  ln = "prebattle",
  dn = "incompatible",
  hn = "notEnoughCurrency",
  mn = "notEnoughXP",
  un = "wgmDisabled",
  _n = [rn, sn],
  pn = [nt.DAMAGED, nt.EXPLODED, nt.DESTROYED];
function vn(e, t) {
  switch (e) {
    case nn:
      return;
    case un:
      return {
        body: Ki.readOrEmpty("tooltips.vehiclePreview.buyButton.walletUnavailable.body"),
        header: Ki.readOrEmpty("tooltips.vehiclePreview.buyButton.walletUnavailable.header"),
      };
    case hn:
      return {
        body: Ki.readOrEmpty("tooltips.vehiclePreview.buyButton.notEnoughCredits.body"),
        header: Ki.readOrEmpty("tooltips.vehiclePreview.buyButton.notEnoughCredits.header"),
      };
    case mn:
      return {
        body: Ki.readOrEmpty("tooltips.researchPage.module.status.notEnoughXP.text"),
        header: Ki.readOrEmpty("tooltips.researchPage.module.status.notEnoughXP.header"),
      };
    case on:
      return {
        body: Ki.readOrEmpty("vehicle_hub.modules.controls.button.tooltip.disableReason.battle"),
      };
    case cn:
      return {
        body: Ki.readOrEmpty("vehicle_hub.modules.controls.button.tooltip.disableReason.damaged"),
      };
    case ln:
      return {
        body: Ki.readOrEmpty("vehicle_hub.modules.controls.button.tooltip.disableReason.prebattle"),
      };
    case dn: {
      const e = Ki.readOrEmpty("vehicle_hub.modules.name.separator");
      return {
        body: He("vehicle_hub.modules.controls.button.tooltip.disableReason.incompatible", {
          module: t.map((e) => Ki.readOrEmpty(`vehicle_hub.modules.name.${e}`)).join(e),
        }),
      };
    }
    default:
      return void console.error("Unknown button state: ", e);
  }
}
var bn = Se(function () {
    const { model: e, controls: t } = Ii(),
      s = It().model,
      { model: a } = kt(),
      r = s.vehicleId.get(),
      i = s.state.get(),
      n = e.researchItems.get(r),
      o = e.selectedId.get(),
      c = e.researchItems.get(o),
      l = !!c && "AVAILABLE" === a.currencies.get(c.priceCurrency)?.status,
      d = Boolean(c && !c.hasEnoughCurrency && !c.isInInventory),
      h = Boolean(c && !c.hasEnoughXP && !c.isResearched),
      m = (function (e, t, s, a, r, i) {
        if (r) {
          if (r.isInstalled) return Qi;
          if (t) return qi;
          if (!a?.isResearched) return Ji;
          if (i && !r.isResearched) return en;
          if (a.isResearched && !a.isInInventory && r.isResearched) return tn;
        } else {
          if (e) return qi;
          if (s) return Yi;
          if (!a?.isResearched) return Ji;
          if (a.isResearched) return Zi;
        }
      })(s.elite.get(), s.premium.get(), i === nt.BATTLE, n, c, e.computes.isDisabled(o)),
      u = c
        ? (function (e) {
            return e.isResearched
              ? e.isInInventory
                ? e.isInstalled
                  ? void console.error("buttonTypes is not defined")
                  : rn
                : sn
              : an;
          })(c)
        : void 0,
      _ = (function (e, t, s, a, r, i) {
        const n = e && _n.includes(e);
        return s
          ? e === an && r
            ? mn
            : n
              ? t.length > 0
                ? dn
                : i === nt.BATTLE
                  ? on
                  : i && pn.includes(i)
                    ? cn
                    : i === nt.IN_PREBATTLE
                      ? ln
                      : e === sn && a
                        ? hn
                        : nn
              : nn
          : un;
      })(u, e.computes.getUrgentNames(o), l, d, h, i),
      p = _ !== nn,
      v = g({ ...vn(_, e.computes.getUrgentNames(o)) }),
      b = be(
        { currency: ce.sizes.small, button: et.sizes.small },
        {
          medium: { currency: ce.sizes.medium, button: et.sizes.large },
          large: { currency: ce.sizes.large },
        },
      );
    return (0, es.jsxs)("div", {
      className: Li,
      children: [
        (0, es.jsxs)("div", {
          className: Di,
          children: [(0, es.jsx)(Oi, { className: Vi }), (0, es.jsx)("div", { className: $i })],
        }),
        m
          ? (0, es.jsx)("div", {
              className: zi,
              children: Ki.readOrEmpty(`vehicle_hub.modules.controls.descriptor.${m}`),
            })
          : (0, es.jsxs)("div", {
              className: Hi,
              children: [
                c &&
                  (0, es.jsxs)("div", {
                    className: Fi,
                    children: [
                      u !== rn &&
                        (0, es.jsx)(ce, {
                          className: Gi,
                          type: c.isResearched ? ce.types.credits : ce.types.tankXP,
                          size: b.currency,
                          reverse: !0,
                          children: c.isResearched ? c.priceAmount : c.requiredXp,
                        }),
                      (0, es.jsx)(ge, {
                        className: Wi,
                        path: "vehicle_hub.modules.controls.name",
                        params: { name: c.userName, classModuleName: Ui },
                      }),
                    ],
                  }),
                u === rn &&
                  (0, es.jsx)("div", {
                    ...(_ === un && v),
                    children: (0, es.jsx)(et, {
                      theme: et.themes.secondary,
                      size: b.button,
                      className: Xi,
                      disabled: !l,
                      onClick: function () {
                        l && t.sellItem(o);
                      },
                      children: Ki.readOrEmpty("vehicle_hub.modules.controls.button.sell"),
                    }),
                  }),
                (0, es.jsx)("div", {
                  ...(p && v),
                  children: (0, es.jsx)(et, {
                    theme: et.themes.primary,
                    size: b.button,
                    onClick: function () {
                      if (!p)
                        switch (u) {
                          case an:
                            return t.unlockItem(o);
                          case rn:
                            return t.installItem(o);
                          case sn:
                            return t.buyAndInstallItem(o);
                          default:
                            console.error(`buttonType is not correct by id item ${o}`);
                        }
                    },
                    disabled: p,
                    children: Ki.readOrEmpty(`vehicle_hub.modules.controls.button.${u}`),
                  }),
                }),
              ],
            }),
      ],
    });
  }),
  gn = {
    background: "Module_background_490b842",
    frame: "Module_frame_a88cf4e0",
    urgent: "Module_urgent_309334a1",
    hover: "Module_hover_83c84d48",
    disabledPattern: "Module_disabledPattern_42f9674b",
    base: "Module_b198140c",
    base__withPrice: "Module_base__withPrice_dee8d932",
    base__withLongPrice: "Module_base__withLongPrice_dee8d932",
    base__disabled: "Module_base__disabled_dee8d932",
    base__mounted: "Module_base__mounted_dee8d932",
    base__pressed: "Module_base__pressed_dee8d932",
    base__selected: "Module_base__selected_dee8d932",
    check: "Module_check_2a23d643",
    blink: "Module_blink_dee8d932",
    base__hover: "Module_base__hover_dee8d932",
    icon: "Module_icon_57063a3e",
    base__locked: "Module_base__locked_dee8d932",
    level: "Module_level_5cd3738f",
    price: "Module_price_d08f5989",
    name: "Module_name_b388802",
    mechanics: "Module_mechanics_a51a15dd",
    mechanic: "Module_mechanic_c7fffcbc",
  },
  xn = Ze.resolve("images"),
  fn = Ze.resolve("sounds"),
  Nn = "small",
  jn = "large",
  Cn = "default",
  yn = "locked",
  kn = "disabled",
  wn = "mounted",
  In = "default",
  Sn = "selected",
  Tn = "pressed",
  Mn = $e("Module", gn.base, {
    variants: {
      state: {
        default: gn.base__default,
        locked: gn.base__locked,
        disabled: gn.base__disabled,
        mounted: gn.base__mounted,
      },
      status: { default: gn.base__default, selected: gn.base__selected, pressed: gn.base__pressed },
      hover: { true: gn.base__hover },
      withPrice: { true: gn.base__withPrice },
      withLongPrice: { true: gn.base__withLongPrice },
    },
  }),
  Pn = (e, t) => (e ? Tn : t ? Sn : In),
  En = Se(function ({ id: e }) {
    const [t, s] = (0, Jt.useState)(!1),
      [a, r] = (0, Jt.useState)(!1),
      { model: i, controls: n } = Ii(),
      o = It().model,
      c = o.vehicleId.get(),
      l = i.researchItems.get(e),
      d = i.researchItems.get(c),
      h = i.computes.isUrgentSelected(e),
      m = i.computes.isUrgentHover(e),
      u = o.elite.get(),
      _ = i.fieldModificationHover.get() && !l.isResearched && !u,
      p = ((e, t, s, a, r) => (e && !a ? kn : t ? wn : (s && a) || r ? Cn : yn))(
        i.computes.isDisabled(e),
        l.isInstalled,
        l.isInInventory,
        l.isResearched,
        d.isResearched && !d.isInInventory && l.isResearched,
      ),
      v = ((e, t, s, a) => (e === yn || e === kn) && (s || (!a && !t)))(
        p,
        l.autoUnlocked,
        d.isInInventory,
        l.isResearched,
      ),
      b = be({ size: Nn }, { large: { size: jn } }),
      g = l.isResearched ? l.priceAmount : l.requiredXp,
      x = v && String(g).length >= (b.size === Nn ? 5 : 7);
    return (
      (0, Jt.useEffect)(() => {
        if (t) return S.up(() => s(!1));
      }, [t]),
      l
        ? (0, es.jsxs)(Mn, {
            state: p,
            status: Pn(t, i.selectedId.get() === e),
            hover: a || _,
            withPrice: v,
            withLongPrice: x,
            onClick: function () {
              (fn.play("play"), n.setSelectedID(e));
            },
            onMouseDown: function () {
              s(!0);
            },
            onMouseEnter: function () {
              (r(!0), fn.play("highlight"), n.setHoverID(e));
            },
            onMouseLeave: function () {
              (r(!1), n.clearUrgentHover());
            },
            children: [
              (0, es.jsxs)("div", {
                className: gn.background,
                children: [
                  (0, es.jsx)("div", { className: gn.frame }),
                  (0, es.jsx)("div", { className: gn.check }),
                  (h || m) && (0, es.jsx)("div", { className: gn.urgent }),
                  (0, es.jsx)("div", { className: gn.hover }),
                ],
              }),
              (0, es.jsx)("div", {
                className: gn.icon,
                style: {
                  backgroundImage: `url(${xn.readOrEmpty(`modules.${((f = l.image), (N = b.size), N === Nn ? f : f + "Big")}`)})`,
                },
              }),
              p === kn && (0, es.jsx)("div", { className: gn.disabledPattern }),
              (0, es.jsx)(X.Level, { className: gn.level, value: l.level }),
              v &&
                (0, es.jsx)(ce, {
                  className: gn.price,
                  type: l.isResearched ? ce.types.credits : ce.types.tankXP,
                  size: ce.sizes.extraSmall,
                  reverse: !0,
                  children: g,
                }),
              (0, es.jsx)("div", {
                className: gn.name,
                children: (0, es.jsx)(re, { text: l.userName }),
              }),
              (0, es.jsx)("div", {
                className: gn.mechanics,
                children: A(i.computes.mechanics(e), (e) =>
                  (0, es.jsx)(
                    "div",
                    {
                      className: gn.mechanic,
                      style: {
                        backgroundImage: `url(${xn.readOrEmpty(`vehicle_hub.mechanics.x20x20.${e.name}`)})`,
                      },
                    },
                    e.name,
                  ),
                ),
              }),
            ],
          })
        : null
    );
    var f, N;
  }),
  Rn = Se(function ({ id: e }) {
    const { model: t } = Ii(),
      s = It().model,
      a = t.researchItems.get(e),
      r = s.vehicleId.get(),
      i = t.computes.getUrgent(e).length > 0,
      n = K(
        "researchItem",
        (0, Jt.useMemo)(
          () => ({ nodeCD: e, rootCD: r, nodeState: a?.state, hasUrgent: i }),
          [e, r, a?.state, i],
        ),
        { disabled: !1 },
      ),
      o = ee({ args: (0, Jt.useMemo)(() => ({ nodeCD: e, tooltipId: "techtreeModule" }), [e]) });
    return (0, es.jsx)("div", {
      ...n,
      "data-test-id": e,
      ...o,
      children: (0, es.jsx)(En, { id: e }),
    });
  }),
  An = {
    vignette: "Vehicle_vignette_8d4f73b8",
    disabled: "Vehicle_disabled_cc23a1e0",
    hover: "Vehicle_hover_ce20ff1b",
    icon: "Vehicle_icon_144842a5",
    base: "Vehicle_8e868589",
    base__hover: "Vehicle_base__hover_c03ad304",
    outsideHoverFrame: "Vehicle_outsideHoverFrame_5901af68",
    outsideHoverFrame__visible: "Vehicle_outsideHoverFrame__visible_fb52609e",
    outsideHoverFrame__top: "Vehicle_outsideHoverFrame__top_fe66a63d",
    outsideHoverFrame__bottom: "Vehicle_outsideHoverFrame__bottom_243de6f0",
    outsideHoverFrame__left: "Vehicle_outsideHoverFrame__left_835549ac",
    outsideHoverFrame__right: "Vehicle_outsideHoverFrame__right_8d23eaba",
    base__disabled: "Vehicle_base__disabled_c03ad304",
    base__locked: "Vehicle_base__locked_c03ad304",
    base__default: "Vehicle_base__default_c03ad304",
    tankInfo: "Vehicle_tankInfo_a86ca5c2",
    level: "Vehicle_level_be57c8d0",
    garageIcon: "Vehicle_garageIcon_beef5a5e",
    description: "Vehicle_description_bb370045",
    name: "Vehicle_name_7e5f9e26",
    price: "Vehicle_price_3fabf99d",
    currency: "Vehicle_currency_79bdc022",
    discountWrapper: "Vehicle_discountWrapper_3fabf99d",
    discount: "Vehicle_discount_ec5a977",
    price__discountedCredits: "Vehicle_price__discountedCredits_c03ad304",
    price__discountedXp: "Vehicle_price__discountedXp_c03ad304",
  },
  Bn = Ze.resolve("images"),
  On = Ze.resolve("sounds"),
  Ln = "default",
  Dn = "locked",
  Vn = "disabled",
  $n = "inGarage",
  zn = $e("Vehicle", An.base, {
    variants: {
      state: {
        default: An.base__default,
        locked: An.base__locked,
        disabled: An.base__disabled,
        inGarage: An.base__inGarage,
      },
      hover: { true: An.base__hover },
    },
  });
var Hn = Se(function ({ id: e, isPrevNode: t = !1 }) {
    const [a, r] = (0, Jt.useState)(!1),
      { model: i, controls: n } = Ii(),
      o = i.researchItems.get(e),
      c = It().model.elite.get(),
      l = i.fieldModificationHover.get() && !t && !o.isResearched && !c,
      d = (function (e) {
        if (e && Ae(e)) return e;
      })(o.primaryClass),
      h = ((e, t, s) => (t ? $n : s ? Ln : e ? Vn : Dn))(
        o.isDisabled,
        o.isInInventory,
        o.isResearched,
      ),
      m = o.isResearched ? o.priceAmount : o.requiredXp,
      u = m > 0 || o.isDiscountedPrice || o.isDiscountedXp;
    return o
      ? (0, es.jsxs)(zn, {
          hover: a || l,
          state: h,
          onMouseEnter: () => {
            (On.play("highlight"), r(!0));
          },
          onMouseLeave: () => {
            r(!1);
          },
          onClick: () => {
            (On.play("play"), n.changeVehicle(e));
          },
          children: [
            (0, es.jsx)("div", { className: An.vignette }),
            (0, es.jsx)("div", { className: An.hover }),
            (0, es.jsx)("div", {
              className: s(
                An.outsideHoverFrame,
                An.outsideHoverFrame__top,
                l && An.outsideHoverFrame__visible,
              ),
            }),
            (0, es.jsx)("div", {
              className: s(
                An.outsideHoverFrame,
                An.outsideHoverFrame__bottom,
                l && An.outsideHoverFrame__visible,
              ),
            }),
            (0, es.jsx)("div", {
              className: s(
                An.outsideHoverFrame,
                An.outsideHoverFrame__left,
                l && An.outsideHoverFrame__visible,
              ),
            }),
            (0, es.jsx)("div", {
              className: s(
                An.outsideHoverFrame,
                An.outsideHoverFrame__right,
                l && An.outsideHoverFrame__visible,
              ),
            }),
            (0, es.jsx)("div", {
              className: An.icon,
              style: {
                backgroundImage: `url(${Bn.readOrEmpty(`vehicle.x190x152.${z(o.image)}`)})`,
              },
            }),
            h === Vn && (0, es.jsx)("div", { className: An.disabled }),
            (0, es.jsxs)("div", {
              className: An.tankInfo,
              children: [
                (0, es.jsx)(X.Level, { className: An.level, value: o.level }),
                d &&
                  (0, es.jsx)(X.Type, { type: d, size: X.Type.sizes.x24x24, premium: o.isElite }),
              ],
            }),
            h === $n && (0, es.jsx)("div", { className: An.garageIcon }),
            (0, es.jsxs)("div", {
              className: An.description,
              children: [
                h === $n &&
                  o.earnedXp > 0 &&
                  (0, es.jsx)(ce, {
                    className: An.exp,
                    type: ce.types.tankXP,
                    size: ce.sizes.extraSmall,
                    reverse: !0,
                    children: o.earnedXp,
                  }),
                (0, es.jsx)("div", {
                  className: An.name,
                  children: (0, es.jsx)(re, { text: o.userName }),
                }),
                (h === Ln || h === Dn || h === Vn) &&
                  (0, es.jsxs)("div", {
                    className: s(
                      An.price,
                      o.isDiscountedPrice && An.price__discountedCredits,
                      o.isDiscountedXp && An.price__discountedXp,
                    ),
                    children: [
                      u &&
                        (0, es.jsx)(ce, {
                          className: An.currency,
                          type: o.isResearched ? ce.types.credits : ce.types.tankXP,
                          size: ce.sizes.extraSmall,
                          reverse: !0,
                          children: m,
                        }),
                      (o.isDiscountedPrice || o.isDiscountedXp) &&
                        (0, es.jsx)("div", {
                          className: An.discountWrapper,
                          children: (0, es.jsx)("div", { className: An.discount }),
                        }),
                    ],
                  }),
              ],
            }),
          ],
        })
      : null;
  }),
  Fn = Se(function ({ id: e, isPrevNode: t = !1 }) {
    const { model: s } = Ii(),
      a = s.researchItems.get(e),
      r = ee({
        args: (0, Jt.useMemo)(() => ({ vehCD: e, tooltipId: "techtreeVehicle", topLevel: t }), [e]),
      });
    return (0, es.jsx)("div", {
      ...K(
        "researchVehicle",
        (0, Jt.useMemo)(() => ({ vehCD: e, nodeState: a.state, newCM: !1 }), [a.state, e]),
        { disabled: !1 },
      ),
      ...r,
      children: (0, es.jsx)(Hn, { id: e, isPrevNode: t }),
    });
  });
function Gn({ id: e, isPrevNode: t = !1 }) {
  const { model: s } = Ii();
  switch (s.researchItems.get(e)?.renderer) {
    case "item":
      return (0, es.jsx)(Rn, { id: e });
    case "vehicle":
      return (0, es.jsx)(Fn, { isPrevNode: t, id: e });
    default:
      return null;
  }
}
var Wn = {
    [Fe.extraLarge]: 40,
    [Fe.large]: 40,
    [Fe.medium]: 28,
    [Fe.small]: 28,
    [Fe.extraSmall]: 28,
  },
  Un = function ({ lines: e, cellSize: t, classNames: s }) {
    const a = new Map(),
      r = xe(),
      [i, n] = (0, Jt.useState)(se()),
      [o, c] = (0, Jt.useMemo)(
        () => [{ width: f(t.width), height: f(t.height) }, f(Wn[r.breakpoint.name])],
        [i, t.width, t.height, r.breakpoint.name],
      );
    return (
      (0, Jt.useEffect)(() => Ue(() => n(se())), []),
      (0, es.jsx)("svg", {
        className: s?.base,
        width: "100%",
        height: "100%",
        viewBox: "0 0 100% 100%",
        children: e.map((e) => {
          const t = e.isFirstPointReal ? e.x1 * o.width + c : e.x1 * o.width,
            s = e.y1 * o.height,
            r = ((e.x2 - e.x1) / 2 + e.x1) * o.width,
            i = e.isSecondPointReal ? e.x2 * o.width - c : e.x2 * o.width,
            n = e.y2 * o.height,
            l = `${t},${s} ${r},${s}`,
            d = `${r},${n} ${i},${n}`;
          let h = "";
          const m = a.get(l);
          return (
            void 0 === m || (!Boolean(m) && e.isResearched)
              ? (a.set(l, e.isResearched), (h = `${l} ${d}`))
              : (h = `${r},${s} ${d}`),
            (0, es.jsx)(
              "polyline",
              {
                points: h,
                stroke: e.isResearched ? "#FFF7E1" : "#52565A",
                strokeWidth: f(2),
                fill: "none",
                strokeLinejoin: "round",
              },
              h,
            )
          );
        }),
      })
    );
  },
  Xn = "PrevResearchTree_6c159758",
  Kn = "PrevResearchTree_content_61e4d925",
  Zn = "PrevResearchTree_researchItem_aa96ef47",
  Yn = "PrevResearchTree_treeLines_e80f67ba",
  qn = {
    [Fe.extraLarge]: 208,
    [Fe.large]: 208,
    [Fe.medium]: 160,
    [Fe.small]: 160,
    [Fe.extraSmall]: 160,
  },
  Jn = {
    [Fe.extraLarge]: 140,
    [Fe.large]: 140,
    [Fe.medium]: 110,
    [Fe.small]: 110,
    [Fe.extraSmall]: 110,
  },
  Qn = Se(function () {
    const { model: e } = Ii(),
      t = e.prevResearchItems.get(),
      s = e.researchItems,
      a = xe(),
      r = qn[a.breakpoint.name],
      i = t.length * Jn[a.breakpoint.name],
      n = { width: r / 2, height: Jn[a.breakpoint.name] },
      o = (e) =>
        e ? { top: e.y * n.height + "rem", left: e.x * n.width + "rem" } : { top: 0, left: 0 },
      c = (0, Jt.useMemo)(
        () =>
          t.reduce((e, t, s) => ((e[s] = { x: 1.3, y: 0 === s ? s + 0.5 : s + 1 - 0.5 }), e), {}),
        [t],
      ),
      l = (0, Jt.useMemo)(
        () =>
          t.reduce((e, a, r) => {
            const i = c[r];
            return (
              i &&
                e.push({
                  isFirstPointReal: !1,
                  isSecondPointReal: !0,
                  x1: -0.7,
                  y1: t.length / 2,
                  x2: i.x,
                  y2: i.y,
                  isResearched: Boolean(s.get(a.id)?.isResearched),
                }),
              e
            );
          }, []),
        [c, t, s],
      );
    return (0, es.jsx)("div", {
      className: Xn,
      children: (0, es.jsxs)("div", {
        className: Kn,
        style: { width: `${r}rem`, height: `${i}rem` },
        children: [
          (0, es.jsx)(Un, { lines: l, cellSize: n, classNames: { base: Yn } }),
          t.map((t, s) => {
            const a = e.researchItems.get(t.id),
              r = c[s];
            return a
              ? (0, es.jsx)(
                  "div",
                  {
                    className: Zn,
                    style: o(r),
                    children: (0, es.jsx)(Gn, { id: t.id, isPrevNode: !0 }),
                  },
                  t.id,
                )
              : null;
          }),
        ],
      }),
    });
  }),
  eo = class {
    row;
    col;
    constructor(e, t) {
      ((this.row = e), (this.col = t));
    }
  },
  to = class e {
    C = [];
    rowCovered = [];
    columnCovered = [];
    n = 0;
    Z0Row = 0;
    Z0Column = 0;
    marked = [];
    path = [];
    static padMatrix(e, t = 0) {
      let s = 0;
      const a = e.length;
      let r,
        i,
        n,
        o = a;
      for (r = 0; r < o; r++) ((n = e[r]), (s = Math.max(s, n.length)));
      o = Math.max(s, o);
      const c = [];
      for (r = 0; r < a; r++) {
        for (n = e[r], i = n.length; i < o; i++) n.push(t);
        c.push(n);
      }
      for (; r < o; r++) {
        for (n = [], i = 0; i < o; i++) n.push(t);
        c.push(n);
      }
      return c;
    }
    static makeMatrix(e, t) {
      const s = [];
      for (let a = 0; a < e; a++) {
        const a = [];
        for (let s = 0; s < e; s++) a.push(t);
        s.push(a);
      }
      return s;
    }
    compute(t) {
      ((this.C = e.padMatrix(t)), (this.n = this.C.length));
      const s = t.length,
        a = t[0].length;
      this.rowCovered = [];
      for (let e = 0; e < this.n; e++) this.rowCovered.push(!1);
      this.columnCovered = [];
      for (let e = 0; e < this.n; e++) this.columnCovered.push(!1);
      ((this.Z0Row = 0),
        (this.Z0Column = 0),
        (this.path = e.makeMatrix(2 * this.n, 0)),
        (this.marked = e.makeMatrix(this.n, 0)));
      let r = 1,
        i = !1;
      for (; !i;)
        switch (r) {
          case 1:
            r = this.step1();
            break;
          case 2:
            r = this.step2();
            break;
          case 3:
            r = this.step3();
            break;
          case 4:
            r = this.step4();
            break;
          case 5:
            r = this.step5();
            break;
          case 6:
            r = this.step6();
            break;
          case 7:
            i = !0;
        }
      const n = [];
      for (let e = 0; e < s; e++)
        for (let t = 0; t < a; t++) 1 === this.marked[e][t] && n.push(new eo(e, t));
      return n;
    }
    makeCostMatrix(e, t) {
      const s = [],
        a = e.length;
      for (let r = 0; r < a; r++) {
        const a = e[r],
          i = [],
          n = a.length;
        for (let e = 0; e < n; e++) i.push(t(a[e]));
        s.push(i);
      }
      return s;
    }
    clearCovers() {
      for (let e = 0; e < this.n; e++) ((this.rowCovered[e] = !1), (this.columnCovered[e] = !1));
    }
    findZero() {
      let e = -1,
        t = -1,
        s = 0,
        a = !1;
      for (; !a;) {
        let r = 0;
        for (;;) {
          if (0 === this.C[s][r] && !this.rowCovered[s] && !this.columnCovered[r]) {
            ((e = s), (t = r), (a = !0));
            break;
          }
          if ((r++, r >= this.n)) break;
        }
        (s++, s >= this.n && (a = !0));
      }
      return { row: e, col: t };
    }
    findSmallest() {
      let e = 1 / 0;
      for (let t = 0; t < this.n; t++)
        for (let s = 0; s < this.n; s++)
          this.rowCovered[t] || this.columnCovered[s] || (e > this.C[t][s] && (e = this.C[t][s]));
      return e;
    }
    findStarInRow(e) {
      let t = -1;
      for (let s = 0; s < this.n; s++)
        if (1 === this.marked[e][s]) {
          t = s;
          break;
        }
      return t;
    }
    findStarInCol(e) {
      let t = -1;
      for (let s = 0; s < this.n; s++)
        if (1 === this.marked[s][e]) {
          t = s;
          break;
        }
      return t;
    }
    findPrimeInRow(e) {
      let t = -1;
      for (let s = 0; s < this.n; s++)
        if (2 === this.marked[e][s]) {
          t = s;
          break;
        }
      return t;
    }
    convertPath(e, t) {
      const s = t + 1;
      for (let a = 0; a < s; a++) {
        const t = e[a][0],
          s = e[a][1];
        1 === this.marked[t][s] ? (this.marked[t][s] = 0) : (this.marked[t][s] = 1);
      }
    }
    erasePrimes() {
      for (let e = 0; e < this.n; e++)
        for (let t = 0; t < this.n; t++) 2 === this.marked[e][t] && (this.marked[e][t] = 0);
    }
    step1() {
      for (let e = 0; e < this.n; e++) {
        const t = this.C[e];
        let s = 1 / 0;
        for (let e = 0; e < this.n; e++) s = Math.min(t[e], s);
        for (let e = 0; e < this.n; e++) t[e] -= s;
      }
      return 2;
    }
    step2() {
      for (let e = 0; e < this.n; e++) {
        const t = this.C[e];
        for (let s = 0; s < this.n; s++)
          0 !== t[s] ||
            this.columnCovered[s] ||
            this.rowCovered[e] ||
            ((this.marked[e][s] = 1), (this.columnCovered[s] = !0), (this.rowCovered[e] = !0));
      }
      return (this.clearCovers(), 3);
    }
    step3() {
      let e = 0;
      for (let t = 0; t < this.n; t++)
        for (let s = 0; s < this.n; s++)
          1 === this.marked[t][s] && ((this.columnCovered[s] = !0), e++);
      return e >= this.n ? 7 : 4;
    }
    step4() {
      let e = 0,
        t = !1,
        s = -1,
        a = -1,
        r = -1;
      for (; !t;) {
        const i = this.findZero();
        ((s = i.row),
          (a = i.col),
          s < 0
            ? ((t = !0), (e = 6))
            : ((this.marked[s][a] = 2),
              (r = this.findStarInRow(s)),
              r >= 0
                ? ((this.rowCovered[s] = !0), (this.columnCovered[r] = !1))
                : ((t = !0), (this.Z0Row = s), (this.Z0Column = a), (e = 5))));
      }
      return e;
    }
    step5() {
      let e = 0;
      this.path[e] = [this.Z0Row, this.Z0Column];
      let t = !1;
      for (; !t;) {
        const s = this.findStarInCol(this.path[e][1]);
        if ((s >= 0 ? (e++, (this.path[e] = [s, this.path[e - 1][1]])) : (t = !0), !t)) {
          const t = this.findPrimeInRow(this.path[e][0]);
          (e++, (this.path[e] = [this.path[e - 1][0], t]));
        }
      }
      return (this.convertPath(this.path, e), this.clearCovers(), this.erasePrimes(), 3);
    }
    step6() {
      const e = this.findSmallest();
      for (let t = 0; t < this.n; t++)
        for (let s = 0; s < this.n; s++)
          (this.rowCovered[t] && (this.C[t][s] += e), this.columnCovered[s] || (this.C[t][s] -= e));
      return 4;
    }
  },
  so = class {
    row;
    col;
    constructor(e, t) {
      ((this.row = e), (this.col = t));
    }
  },
  ao = class {
    matrixDimension;
    widthPartitioning = 0;
    maxLevelWidth;
    adjacencyMatrix = [];
    maxPaths = [];
    levels = [];
    fixedPaths = {};
    parentLevelIdxs = {};
    childrenLevelIdxs = {};
    isCyclicReference = !1;
    constructor(e, t) {
      ((this.maxLevelWidth = t),
        e > 0
          ? ((this.matrixDimension = e), this.createEmptyAdjacencyMatrix())
          : (this.matrixDimension = 0));
    }
    addFixedPath(e, t) {
      this.fixedPaths[e] = t;
    }
    getChildrenLevelIdxs(e) {
      return this.childrenLevelIdxs[e];
    }
    getParentLevelIdxs(e) {
      return this.parentLevelIdxs[e];
    }
    hasCyclicReference() {
      return this.isCyclicReference;
    }
    process() {
      ((this.isCyclicReference = !1),
        this.distributionOfVerticesOnLevels(),
        this.determineNodesPositionsOnLevel());
    }
    createEmptyAdjacencyMatrix() {
      this.adjacencyMatrix = new Array(this.matrixDimension);
      for (let e = 0; e < this.matrixDimension; e++) {
        this.adjacencyMatrix[e] = [];
        for (let t = 0; t < this.matrixDimension; t++) this.adjacencyMatrix[e][t] = 0;
      }
    }
    normalizeLevels() {
      for (let e = 0; e < this.levels.length; e++)
        this.levels[e].length > this.maxLevelWidth && this.zipLevel(e);
      for (let e = 0; e < this.levels.length; e++) this.alignLevel(e);
    }
    alignLevel(e) {
      const t = this.levels[e],
        s = this.maxLevelWidth - t.length;
      for (let a = 0; a < s; a++) t.push(null);
      for (let a = 0; a < t.length; a++) null !== t[a] && (t[a].dx = a);
    }
    mapLevel(e, t) {
      const s = this.levels[e];
      if (!s) return;
      const a = new Array(t.length);
      let r = 0;
      for (let i = 0, n = 0; i < t.length; i++)
        0 === t[i]
          ? ((a[i] = null), r++)
          : (null === s[n] && r > 0 && (n++, r--),
            (a[i] = s[n]),
            null !== a[i] && (a[i].dx = i),
            n++);
      this.levels[e] = a;
    }
    addLevelItem(e, t, s, a) {
      if (
        (void 0 === this.levels[e] && (this.levels[e] = []),
        this.levels[e].push(new ro(t, this.levels[e].length, s)),
        !a)
      )
        return;
      const r = this.adjacencyMatrix[t];
      for (let i = 0; i < r.length; i++) {
        const t = r[i];
        (1 !== t && 2 !== t) ||
          (this.removeLevelItem(e, i), this.addLevelItem(e + 1, i, 2 === t, !0));
      }
    }
    removeLevelItem(e, t) {
      const s = this.levels[e],
        a = [];
      for (let r = 0; r < s.length; r++) s[r].index !== t && a.push(s[r]);
      this.levels[e] = a;
    }
    zipLevel(e) {
      if (e < 1) return;
      const t = this.levels[e - 1],
        s = t.length;
      let a, r, i, n, o;
      for (let c = 0; c < s; c++) {
        if (((a = t[c]), null == a)) continue;
        i = this.adjacencyMatrix[a.index];
        const s = i.length;
        let l = 0;
        for (n = [], o = 0; o < s; o++) 1 === i[o] && (n.push(o), l++);
        if (l > 1) {
          const t = this.levels[e];
          let s = -1,
            i = !0;
          const c = 2 === l ? 0 : 1;
          for (o = 0; o < t.length; o++) {
            r = t[o];
            for (let t = 0; t < n.length; t++) {
              const o = n[t];
              r.index === o &&
                l > c &&
                (i
                  ? (s = this.addFakeNode(r, e, a.index))
                  : s > 0 &&
                    (this.addFakeRelations(a.index, r.index, s),
                    this.addLevelItem(e + 1, r.index, !1, !0),
                    this.removeLevelItem(e, r.index)),
                l--,
                (i = l % 2 > 0 && c > 0));
            }
          }
        }
      }
    }
    addFakeRelations(e, t, s) {
      ((this.adjacencyMatrix[s][t] = 2),
        (this.adjacencyMatrix[t][s] = -2),
        (this.adjacencyMatrix[s][e] = -2),
        (this.adjacencyMatrix[e][s] = 2));
    }
    addFakeNode(e, t, s) {
      const a = e.index;
      ((this.adjacencyMatrix[s][a] = 0), (this.adjacencyMatrix[a][s] = 0));
      for (let n = 0; n < this.matrixDimension; n++) this.adjacencyMatrix[n].push(0);
      const r = this.matrixDimension;
      this.matrixDimension++;
      const i = new Array(this.matrixDimension).fill(0);
      return (
        this.adjacencyMatrix.push(i),
        this.addFakeRelations(s, a, r),
        this.addLevelItem(t + 1, e.index, e.fake, !0),
        (e.index = r),
        (e.fake = !0),
        r
      );
    }
    addFakeNodes(e, t, s, a) {
      let r = -1;
      for (let i = 0; i < a; i++) {
        const a = this.addFakeNode(e, t, s);
        (0 === i && (r = a), (e = this.levels[t][this.levels[t].length - 1]));
      }
      return r;
    }
    hasFakeNode(e) {
      const t = this.levels[e];
      for (let s = 0; s < t.length; s++) if (null != t[s] && t[s].fake) return !0;
      return !1;
    }
    searchMaxPathLegth(e, t, s, a) {
      if (a > 20) return ((this.isCyclicReference = !0), void (this.maxPaths[t] = -1));
      if (-1 === s[e] && (this.maxPaths[t] < a || void 0 === this.maxPaths[t]))
        return (
          (this.maxPaths[t] = a),
          void (a > this.widthPartitioning && (this.widthPartitioning = a))
        );
      for (let r = 0; r < s.length; r++)
        r !== e && -1 === s[r] && this.searchMaxPathLegth(e, t, this.adjacencyMatrix[r], a + 1);
    }
    distributionOfVerticesOnLevels() {
      ((this.maxPaths = new Array(this.matrixDimension)),
        (this.widthPartitioning = 0),
        (this.maxPaths[0] = 0));
      for (let t = 1; t < this.matrixDimension; t++)
        this.searchMaxPathLegth(0, t, this.adjacencyMatrix[t], 1);
      const e = {};
      ((this.levels = new Array(this.widthPartitioning)), this.addLevelItem(0, 0, !1, !1));
      for (let t = 1; t < this.maxPaths.length; t++) {
        const s = this.maxPaths[t],
          a = this.fixedPaths[t];
        if ((this.addLevelItem(s, t, !1, !1), !isNaN(a) && s < a)) {
          const r = this.levels[s][this.levels[s].length - 1],
            i = r.index,
            n = a - s,
            o = this.adjacencyMatrix[t];
          for (let t = 0; t < o.length; t++)
            -1 === o[t] &&
              (null == e[t]
                ? (e[t] = this.addFakeNodes(r, s, t, n))
                : ((this.adjacencyMatrix[i][e[t]] = -2),
                  (this.adjacencyMatrix[e[t]][i] = 2),
                  (this.adjacencyMatrix[i][t] = 0),
                  (this.adjacencyMatrix[t][i] = 0),
                  this.addLevelItem(a, i, !1, !0),
                  this.removeLevelItem(s, i)));
        }
      }
      this.normalizeLevels();
    }
    getLines(e, t) {
      const s = [];
      if (0 === e) return s;
      const a = this.levels[e],
        r = a.length,
        i = this.levels[t ? e + 1 : e - 1];
      if (!i) return s;
      const n = i.length;
      for (let o = 0; o < r; o++) {
        const e = a[o];
        if (null == e) continue;
        const r = this.adjacencyMatrix[e.index],
          c = r.length;
        for (let a = 0; a < c; a++)
          if (r[a] === (t ? 1 : -1) || r[a] === (t ? 2 : -2))
            for (let r = 0; r < n; r++) {
              const n = i[r];
              if (null != n && n.index === a) {
                const a = t ? io.makeByNext(e, n) : io.makeByTop(e, n);
                s.push(a);
                break;
              }
            }
      }
      return s;
    }
    getCrossingCostEx(e) {
      let t = 0;
      for (let s = 0; s < e.length - 1; s++) {
        const a = e[s];
        for (let r = s + 1; r < e.length; r++) {
          const s = e[r],
            i = a.start,
            n = s.start,
            o = a.end,
            c = s.end;
          (((n - i) * (c - o) < 0 && (i - n) * (o - c) < 0) ||
            (i !== o && n !== c && ((o >= n && i <= c) || (c <= i && o <= n)) && i !== n)) &&
            (t += this.maxLevelWidth + 1);
        }
      }
      return t;
    }
    getTotalCost(e) {
      let t = this.getCrossingCostEx(e);
      for (let s = 0; s < e.length; s++) {
        const a = e[s];
        a.start !== a.end && (t += Math.abs(a.start - a.end));
      }
      return t;
    }
    findMaxChildCount(e) {
      if (this.isCyclicReference || null == e) return 0;
      const t = [];
      let s = 0;
      for (let a = 0; a < e.length; a++) (1 !== e[a] && 2 !== e[a]) || (s++, t.push(a));
      for (let a = 0; a < t.length; a++)
        s = Math.max(this.findMaxChildCount(this.adjacencyMatrix[t[a]]), s);
      return s;
    }
    breedNodesByNextRelations(e) {
      const t = this.levels[e],
        s = t.length;
      let a = 0;
      const r = new Array(s).fill(1);
      for (let o = 0; o < s; o++)
        if (null == t[o]) {
          if ((a++, null != t[o - 1] && t[o - 1].fake && null != t[o + 1])) {
            1 === o && (a = 0);
            break;
          }
        } else if (a > 0) {
          a = 0;
          break;
        }
      if (a < 1) return;
      let i = !1,
        n = 0;
      for (let o = 0; o < s; o++) {
        const e = t[o];
        if (null == e) continue;
        const c = this.findMaxChildCount(this.adjacencyMatrix[e.index]) - 1;
        if (c > 0) {
          for (let e = 0; e < c && a > 0; e++, a--)
            o + e + 1 < s && ((r[o + e + n + 1] = 0), (i = !0));
          n = c;
        }
      }
      i && this.mapLevel(e, r);
    }
    makeMinCrossing(e, t) {
      const s = this.levels[e],
        a = s.length,
        r = new Array(a),
        i = new Array(a);
      for (let d = 0; d < a; d++) r[d] = null != s[d] ? s[d].dx : 0;
      for (let d = 0; d < a; d++) {
        const n = s[d],
          o = new Array(a);
        for (let r = 0; r < a; r++) {
          let a = null;
          d !== r && (null != n && (n.dx = r), (a = s[r]), null != a && (a.dx = d));
          const i = this.getLines(e, t);
          ((o[r] = this.getTotalCost(i)), null != a && (a.dx = r));
        }
        (null != n && (n.dx = r[d]), (i[d] = o));
      }
      const n = new to(),
        o = n.compute(n.makeCostMatrix(i, (e) => e)),
        c = new Array(a);
      let l = 0;
      return (
        o.forEach((e, t) => {
          const a = e.row,
            r = e.col,
            n = s[a];
          (null != n && (n.dx = r), (c[r] = n), (l += i[a][r]));
        }),
        (this.levels[e] = c),
        l
      );
    }
    findNodePositionInLevel(e, t) {
      let s = -1,
        a = 0,
        r = Number.MAX_VALUE,
        i = 0;
      const n = this.maxLevelWidth * this.maxLevelWidth;
      let o,
        c = 0;
      for (; 0 !== s && 3 !== i && a !== s && c < n;)
        ((a = s),
          (s = this.makeMinCrossing(e, t)),
          (o = this.getLines(e, t)),
          (s *= this.getTotalCost(o)),
          s <= r && ((i = s === r ? i + 1 : 0), (r = s)),
          c++);
      return o;
    }
    determineNodesPositionsOnLevel() {
      this.breedNodesByNextRelations(1);
      for (let e = 2; e < this.levels.length; e++) {
        const t = this.findNodePositionInLevel(e, !1);
        (this.hasFakeNode(e) && this.breedNodesByNextRelations(e),
          this.getCrossingCostEx(t) > 0 &&
            0 !== this.makeMinCrossing(e - 1, !0) &&
            e === this.levels.length - 1 &&
            this.findNodePositionInLevel(e, !1));
      }
    }
    get matrix() {
      return this.adjacencyMatrix;
    }
    get nodesByLevel() {
      return this.levels;
    }
    get middleOfTable() {
      return this.levels[0] ? (this.levels[0].length - 1) / 2 : 0;
    }
    get levelDimension() {
      let e = 0;
      for (let t = 1; t < this.levels.length; t++) {
        const s = this.levels[t];
        let a = 0;
        for (let e = s.length - 1; e >= 0; e--)
          if (null != s[e]) {
            a = e;
            break;
          }
        e = Math.max(a + 1, e);
      }
      return new so(this.levels.length, e);
    }
  },
  ro = class {
    index;
    dx;
    fake;
    constructor(e, t, s) {
      ((this.index = e), (this.dx = t), (this.fake = s));
    }
  },
  io = class e {
    start;
    end;
    parent;
    child;
    constructor(e, t, s, a) {
      ((this.start = e), (this.end = t), (this.parent = s), (this.child = a));
    }
    static makeByTop(t, s) {
      return new e(s.dx, t.dx, s.index, t.index);
    }
    static makeByNext(t, s) {
      return new e(t.dx, s.dx, t.index, s.index);
    }
  };
var no = "ResearchTree_fdaa27ea",
  oo = "ResearchTree_researchItemVehicle_6fdd15b5",
  co = "ResearchTree_researchItem_ee82a97b",
  lo = "ResearchTree_treeLines_c7be1fb4",
  ho = 0.35,
  mo = {
    [Fe.extraLarge]: { width: 1137, height: 732 },
    [Fe.large]: { width: 960, height: 732 },
    [Fe.medium]: { width: 813, height: 504 },
    [Fe.small]: { width: 726, height: 504 },
    [Fe.extraSmall]: { width: 726, height: 504 },
  },
  uo = {
    [Fe.extraLarge]: 0.2,
    [Fe.large]: 0.35,
    [Fe.medium]: 0.45,
    [Fe.small]: 0.5,
    [Fe.extraSmall]: 0.5,
  },
  _o = Se(function () {
    const e = xe(),
      { model: t } = Ii(),
      a = t.currentResearchItems.get(),
      r = t.researchItems,
      i = mo[e.breakpoint.name],
      n = ((e) => ({ width: e.width / 7, height: e.height / 6 }))(i),
      o = uo[e.breakpoint.name],
      c = (e) =>
        e
          ? { top: (e.y + ho) * n.height + "rem", left: (e.x - 0.5) * n.width + "rem" }
          : { top: 0, left: 0 },
      l = (0, Jt.useMemo)(() => {
        const e = new ao(a.length, 6);
        return (
          (function (e, t) {
            const s = e.matrix,
              a = (e) => t.findIndex((t) => t.id == e);
            t.forEach((r, i) => {
              r.level > -1 && e.addFixedPath(i, r.level);
              let n = 0;
              const o = r.path,
                c = o.length;
              for (let e = 0; e < c; e++) {
                const s = a(o[e]);
                s > -1 && (n = Math.max(n, t[s].path.length));
              }
              for (let e = 0; e < c; e++) {
                const r = o[e];
                if (isNaN(r) || 0 === r) continue;
                const c = a(r);
                !isNaN(c) && c > -1 && t[c].path.length === n && ((s[c][i] = 1), (s[i][c] = -1));
              }
            });
          })(e, a),
          e.process(),
          e
        );
      }, [a]),
      d = (() => {
        const e = {};
        return (
          l.nodesByLevel.forEach((t, s) => {
            t.forEach((t) => {
              if (!t) return;
              const r = a[t.index]?.renderer,
                i = ((e, t) => (0 === e ? e + o : "vehicle" === t ? 7.15 : e + 0.65 + o))(s, r),
                n = 0 === s ? l.middleOfTable : t.dx;
              e[t.index] = { x: i, y: n };
            });
          }),
          e
        );
      })(),
      h = (0, Jt.useMemo)(() => {
        let e = [];
        const t = l.matrix,
          s = (e) => {
            const t = a?.[e]?.id;
            if (t) return r.get(t);
          };
        function i(e) {
          const a = s(e);
          if (a) return a.isResearched && it(a.path, (e) => r.get(e)?.isResearched ?? !1);
          const n = t[e];
          if (!n) return !1;
          const o = n.findIndex((e) => -2 === e);
          return -1 !== o && i(o);
        }
        const n = Boolean(s(0)?.isResearched);
        return (
          t.forEach((t, a) => {
            t.forEach((t, r) => {
              if (t > 0) {
                const t = d[r],
                  o = d[a];
                o &&
                  t &&
                  e.push({
                    isFirstPointReal: Boolean(s(a)),
                    isSecondPointReal: Boolean(s(r)),
                    x1: o.x - 0.5,
                    y1: o.y + ho,
                    x2: t.x - 0.5,
                    y2: t.y + ho,
                    isResearched: n && i(a),
                  });
              }
            });
          }),
          e
        );
      }, [d, l, r, a]);
    return (0, es.jsxs)("div", {
      className: no,
      style: { width: `${i.width}rem`, height: `${i.height}rem` },
      children: [
        (0, es.jsx)(Un, { lines: h, cellSize: n, classNames: { base: lo } }),
        a.map((e, t) => {
          const a = r.get(e.id),
            i = d[t];
          return a
            ? (0, es.jsx)(
                "div",
                {
                  className: s(co, "vehicle" === e.renderer && oo),
                  style: c(i),
                  children: (0, es.jsx)(Gn, { id: e.id }),
                },
                e.id,
              )
            : null;
        }),
      ],
    });
  }),
  po = "Modules_sceneWrapper_db189ae1",
  vo = "Modules_bef383eb",
  bo = "Modules_content_f69d3c8e",
  go = "Modules_vehicleBox_705d6a29",
  xo = "Modules_boxWithCoords_abb32275",
  fo = function () {
    const { controls: e } = qs();
    return (0, es.jsxs)("div", {
      className: vo,
      children: [
        (0, es.jsxs)("div", {
          className: bo,
          children: [
            (0, es.jsx)(O, {
              className: po,
              moveSpace: e.sceneWrapper.onMoveSpace,
              onMouseOver3dScene: e.sceneWrapper.onMouseOver3dScene,
            }),
            (0, es.jsx)(Ri, { className: go, classNames: { boxWithCoords: xo } }),
            (0, es.jsx)(Qn, {}),
            (0, es.jsx)(_o, {}),
          ],
        }),
        (0, es.jsx)(Si, {
          options: { context: "model.modulesModel.fieldModificationModel" },
          children: (0, es.jsx)(bn, {}),
        }),
      ],
    });
  };
function No() {
  return (0, es.jsx)(wi, {
    options: { context: "model.modulesModel" },
    children: (0, es.jsx)(fo, {}),
  });
}
var [jo, Co] = E()(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives(["historicalReference", "customDescription"]),
          root: e.object(),
          mechanics: e.transform(
            (e) =>
              A(e, (e) => ({
                id: e.name,
                weight: ki[e.name] ?? 0,
                special: e.priority >= 1,
                rank: e.rank,
                hasVideo: e.hasVideo,
              })).sort((e, t) => e.weight - t.weight),
            "mechanics",
          ),
          crew: e.arrayClone("crew"),
          benefits: e.arrayClone("benefits"),
        },
        s = v.structural(() => {
          const e = t.benefits.get();
          return [...F(e, 0, 3)];
        }),
        a = v.structural(() => {
          const e = t.crew.get();
          return A(e, (e) => ({
            plus: e.roles.length > 1,
            roleName: $(e.roles, 0),
            tankmanId: e.tankmanId,
            slotId: e.id,
          }));
        }),
        r = v.structural(() =>
          L(t.mechanics.get(), (e, t) => (e[t.special ? "special" : "common"].push(t), e), {
            common: [],
            special: [],
          }),
        );
      return { ...t, computes: { crewRoles: a, mechanics: r, slicedBenefits: s } };
    },
    ({ externalModel: e }) => ({
      watchMechanicsVideo: e.createCallback((e) => e, "onWatchMechanicsVideo"),
    }),
  ),
  yo = "top",
  ko = "bottom",
  wo = "both",
  Io = "none";
function So(e, t) {
  return e || t ? (e ? (t ? Io : ko) : yo) : wo;
}
var To = (function (e) {
    return (
      (e.EXPERIENCE = "experience"),
      (e.CREDITS = "credits"),
      (e.CREWS_TRAIN = "crewsTrain"),
      (e.REPAIR_KIT = "repairKit"),
      (e.BONDS = "bonds"),
      (e.FREE_XP_RESERVE = "freeXpReserve"),
      e
    );
  })({}),
  Mo = "Collectors_e1bd7e2a",
  Po = "Collectors_content_241f1284",
  Eo = "Collectors_title_1e2c33ce",
  Ro = "Collectors_description_8a2374cd",
  Ao = Ze.resolve("strings");
function Bo({ className: e }) {
  return (0, es.jsxs)("div", {
    className: s(Mo, e),
    children: [
      (0, es.jsxs)("div", {
        className: Po,
        children: [
          (0, es.jsx)("div", {
            className: Eo,
            children: Ao.readOrEmpty("vehicle_hub.overview.benefits.collectorVehicle.name"),
          }),
          (0, es.jsx)(ge, {
            path: "vehicle_preview.infoPanel.collectible.desc",
            className: Ro,
            split: !0,
          }),
        ],
      }),
      (0, es.jsx)(pe, {
        path: "vehicle_hub.benefits.collectors_80x80",
        width: 80,
        height: 80,
        adaptive: {
          large: { width: 116, height: 116, path: "vehicle_hub.benefits.collectors_116x116" },
        },
      }),
    ],
  });
}
var Oo = "Premium_f8532e3a",
  Lo = "Premium_base__singleRow_e1015a0e",
  Do = "Premium_base__fourInRow_1eb06e9b",
  Vo = "Premium_grid_1691df45",
  $o = "Premium_gridFull_ecbec08e",
  zo = "Premium_benefit_f1a7e501",
  Ho = "Premium_benefitSecondRow_7c4f6683",
  Fo = "Premium_benefitWide_504a2aae",
  Go = "Premium_benefitFourInRow_128e8dd1",
  Wo = "Premium_content_d3cdcc4c",
  Uo = "Premium_icon_920adfb5",
  Xo = "Premium_name_f9ceedd0",
  Ko = "Premium_description_2a3350ed",
  Zo = Ze.resolve("strings"),
  Yo = Se(function ({ className: e }) {
    const t = Co().model.benefits.get(),
      a = [...F(t, 0, 4)],
      r = ((e) => {
        if (e.length <= 4) return [e];
        const t = [];
        for (let s = 0; s < e.length; s += 3) t.push(e.slice(s, s + 3));
        return t;
      })(a),
      i = 1 === r.length,
      n = 4 === a.length;
    return (0, es.jsx)("div", {
      className: s(Oo, i && Lo, n && Do, e),
      children: r.map((e, t) => {
        const a = 3 === e.length;
        return (0, es.jsx)(
          "div",
          {
            className: s(Vo, i && a && $o),
            children: e.map((e) =>
              (0, es.jsxs)(
                "div",
                {
                  className: s(zo, n && Go, t > 0 && Ho, t > 0 && !a && Fo),
                  children: [
                    (0, es.jsx)(pe, {
                      className: Uo,
                      path: `vehicle_hub.benefits.${mc[e]}_gold_40x40`,
                      width: 40,
                      height: 40,
                      adaptive: {
                        large: {
                          width: 48,
                          height: 48,
                          path: `vehicle_hub.benefits.${mc[e]}_gold_48x48`,
                        },
                      },
                    }),
                    (0, es.jsxs)("div", {
                      className: Wo,
                      children: [
                        (0, es.jsx)("div", {
                          className: Xo,
                          children: Zo.readOrEmpty(
                            `vehicle_hub.overview.benefits.premium.name.${e}`,
                          ),
                        }),
                        (0, es.jsx)("div", {
                          className: Ko,
                          children: Zo.readOrEmpty(
                            `vehicle_hub.overview.benefits.premium.description.${e}`,
                          ),
                        }),
                      ],
                    }),
                  ],
                },
                e,
              ),
            ),
          },
          t,
        );
      }),
    });
  }),
  qo = "Special_9ac51d30",
  Jo = "Special_border_791bf4fa",
  Qo = "Special_benefit_735ba88d",
  ec = "Special_name_d0fbc6d",
  tc = Ze.resolve("strings"),
  sc = Se(function ({ className: e }) {
    const t = Co().model.benefits.get(),
      a = [...F(t, 0, 3)];
    return (0, es.jsxs)("div", {
      className: s(qo, e),
      children: [
        (0, es.jsx)("div", { className: Jo }),
        A(a, (e) =>
          (0, es.jsxs)(
            "div",
            {
              className: Qo,
              children: [
                (0, es.jsx)(pe, {
                  path: `vehicle_hub.benefits.${mc[e]}_silver_40x40`,
                  width: 40,
                  height: 40,
                  adaptive: {
                    large: {
                      width: 48,
                      height: 48,
                      path: `vehicle_hub.benefits.${mc[e]}_silver_48x48`,
                    },
                  },
                }),
                (0, es.jsx)("div", {
                  className: ec,
                  children: tc.readOrEmpty(`vehicle_hub.overview.benefits.special.name.${e}`),
                }),
              ],
            },
            e,
          ),
        ),
      ],
    });
  }),
  ac = "Wotplus_20919840",
  rc = "Wotplus_benefit_e2288955",
  ic = "Wotplus_benefit__shortened_94d63461",
  nc = "Wotplus_content_bf057e11",
  oc = "Wotplus_name_1dd1c2ac",
  cc = "Wotplus_description_f8ab1d3b",
  lc = Ze.resolve("strings"),
  dc = Se(function ({ className: e }) {
    const { model: t } = Co(),
      a = t.computes.slicedBenefits();
    return (0, es.jsx)("div", {
      className: s(ac, e),
      children: a.map((e) =>
        (0, es.jsxs)(
          "div",
          {
            className: s(rc, 4 === a.length && ic),
            children: [
              (0, es.jsx)(pe, {
                path: `vehicle_hub.benefits.${mc[e]}_gold_40x40`,
                width: 40,
                height: 40,
                adaptive: {
                  large: {
                    width: 48,
                    height: 48,
                    path: `vehicle_hub.benefits.${mc[e]}_gold_48x48`,
                  },
                },
              }),
              (0, es.jsxs)("div", {
                className: nc,
                children: [
                  (0, es.jsx)("div", {
                    className: oc,
                    children: lc.readOrEmpty(`vehicle_hub.overview.benefits.wotPlus.name.${e}`),
                  }),
                  (0, es.jsx)("div", {
                    className: cc,
                    children: lc.readOrEmpty(
                      `vehicle_hub.overview.benefits.wotPlus.description.${e}`,
                    ),
                  }),
                ],
              }),
            ],
          },
          e,
        ),
      ),
    });
  }),
  hc = {
    base: "Benefits_1d3e7064",
    premium: "Benefits_premium_52b989b9",
    special: "Benefits_special_52b989b9",
    collectors: "Benefits_collectors_ac9481a0",
  },
  mc = {
    [To.EXPERIENCE]: "star",
    [To.CREDITS]: "coins",
    [To.CREWS_TRAIN]: "crew",
    [To.REPAIR_KIT]: "unlimited",
    [To.BONDS]: "bonds",
    [To.FREE_XP_RESERVE]: "freeXpReserve",
  },
  uc = Se(function ({ className: e }) {
    const t = It().model.tags.get().split(",");
    return (0, es.jsxs)("div", {
      className: s(hc.base, e),
      children: [
        t.includes(Ee.premium)
          ? t.includes(Ee.special)
            ? (0, es.jsx)(sc, { className: hc.special })
            : t.includes(Ee.wotPlus)
              ? (0, es.jsx)(dc, { className: hc.wotPlus })
              : (0, es.jsx)(Yo, { className: hc.premium })
          : null,
        t.includes(Ee.collectorVehicle) && (0, es.jsx)(Bo, { className: hc.collectors }),
      ],
    });
  }),
  _c = "Description_48a84f65",
  pc = "Description_header_6bb7a700",
  vc = "Description_title_2add40ca",
  bc = "Description_3f21acdc",
  gc = Se(function ({ className: e }) {
    const { model: t } = Co(),
      a = Ze.resolve("strings"),
      r = t.historicalReference.get(),
      i = t.customDescription.get(),
      n = g({ body: r });
    return (0, es.jsxs)("div", {
      className: s(_c, e),
      children: [
        (0, es.jsxs)("div", {
          className: pc,
          children: [
            (0, es.jsx)("div", {
              className: vc,
              children: i
                ? a.readOrEmpty("vehicle_hub.overview.title.generalDescription")
                : a.readOrEmpty("vehicle_hub.overview.title.historicalReference"),
            }),
            i &&
              r &&
              (0, es.jsx)(pe, {
                ...n,
                width: "32rem",
                height: "32rem",
                path: "vehicle_hub.historical_reference",
              }),
          ],
        }),
        (i || r)
          .split("\n")
          .map((e, t) => (0, es.jsx)(Oe, { className: bc, text: e, split: !0 }, t)),
      ],
    });
  }),
  xc = {
    base: "Mechanics_779ccfc1",
    mechanic: "Mechanics_mechanic_100f931d",
    base__single: "Mechanics_base__single_23828917",
    content: "Mechanics_content_8a718215",
    header: "Mechanics_header_52b5097c",
    name: "Mechanics_name_b0bc436d",
    description: "Mechanics_description_234553f2",
  },
  fc = Se(function ({ className: e }) {
    const t = Ze.resolve("strings"),
      { model: a } = Co(),
      r = a.computes.mechanics().special.length > 0,
      i = a.computes.mechanics().common.slice(0, 3),
      n = 1 === i.length && !1 === r;
    return (0, es.jsx)("div", {
      className: s(xc.base, n && xc.base__single, e),
      children: A(i, (e) =>
        (0, es.jsxs)(
          "div",
          {
            className: xc.mechanic,
            children: [
              n &&
                (0, es.jsx)(pe, {
                  path: `vehicle_hub.mechanics.x96x96.${e.id}`,
                  width: 96,
                  height: 96,
                }),
              (0, es.jsxs)("div", {
                className: xc.content,
                children: [
                  (0, es.jsxs)("div", {
                    className: xc.header,
                    children: [
                      !n &&
                        (0, es.jsx)(pe, {
                          path: `vehicle_hub.mechanics.x48x48.${e.id}`,
                          width: 48,
                          height: 48,
                        }),
                      (0, es.jsx)("div", {
                        className: xc.name,
                        children: t.readOrEmpty(`vehicle_hub.abilities.common.name.${e.id}`),
                      }),
                    ],
                  }),
                  (0, es.jsx)(ge, {
                    className: xc.description,
                    split: !0,
                    path: `vehicle_hub.abilities.common.description.${e.id}`,
                  }),
                ],
              }),
            ],
          },
          e.id,
        ),
      ),
    });
  }),
  Nc = "SpecialMechanic_61a5d496",
  jc = "SpecialMechanic_content_4adcaa8e",
  Cc = "SpecialMechanic_iconContainer_b16ec9b9",
  yc = "SpecialMechanic_icon_261dc586",
  kc = "SpecialMechanic_glow_f14361c3",
  wc = "SpecialMechanic_dust_781e0ca5",
  Ic = "SpecialMechanic_name_8dbc8acc",
  Sc = "SpecialMechanic_description_185cf2ea",
  Tc = { iconSize: "x96x96", glowSize: "small" },
  Mc = { large: { iconSize: "x128x128", glowSize: "large" } },
  Pc = Se(function ({ className: e }) {
    const t = Ze.resolve("images"),
      a = Ze.resolve("strings"),
      { model: r } = Co(),
      i = r.computes.mechanics().special[0],
      n = be(Tc, Mc);
    if (!i) return;
    const o = i.rank == yi.GOLD,
      c = o
        ? `vehicle_hub.mechanics.special.${n.iconSize}.${i.id}`
        : `vehicle_hub.mechanics.${n.iconSize}.${i.id}`,
      l = a
        .readOr(`vehicle_hub.abilities.special.description.${i.id}`, () =>
          a.readOrEmpty(`vehicle_hub.abilities.common.description.${i.id}`),
        )
        .split("\n");
    return (0, es.jsxs)("div", {
      className: s(Nc, e),
      children: [
        t.has(c) &&
          (0, es.jsxs)("div", {
            className: Cc,
            children: [
              (0, es.jsx)(pe, { path: c, className: yc }),
              o &&
                (0, es.jsxs)(es.Fragment, {
                  children: [
                    (0, es.jsx)(pe, {
                      path: `vehicle_hub.mechanics.special.dust_${n.glowSize}`,
                      className: wc,
                    }),
                    (0, es.jsx)(pe, {
                      path: `vehicle_hub.mechanics.special.glow_front_${n.glowSize}`,
                      className: kc,
                    }),
                  ],
                }),
            ],
          }),
        (0, es.jsxs)("div", {
          className: jc,
          children: [
            (0, es.jsx)("div", {
              className: Ic,
              children: a.readOr(`vehicle_hub.abilities.special.name.${i.id}`, () =>
                a.readOrEmpty(`vehicle_hub.abilities.common.name.${i.id}`),
              ),
            }),
            l.map((e, t) => (0, es.jsx)(Oe, { text: e, className: Sc, split: !0 }, t)),
          ],
        }),
      ],
    });
  }),
  Ec = "TtcProgressBar_ec222f42",
  Rc = "TtcProgressBar_bar_dce0790e",
  Ac = "TtcProgressBar_bar__filled_89fad18",
  Bc = "TtcProgressBar_bar__empty_9d98c6c",
  Oc = "TtcProgressBar_bar__first_2e768770",
  Lc = "TtcProgressBar_bar__last_cdbba2",
  Dc = "TtcProgressBar_bar__default_bcb8090d",
  Vc = "TtcProgressBar_gap_56f87635";
function $c({ vehicleAmount: e, currentAmount: t, maxAmount: a, className: r }) {
  const i = Math.min(Math.ceil((e / a) * 100), 98),
    n = Math.ceil((t / a) * 100);
  return (0, es.jsxs)("div", {
    className: s(Ec, r),
    children: [
      n > 0 &&
        i > 0 &&
        (0, es.jsx)("div", { className: s(Rc, Ac, Oc), style: { width: `${Math.min(n, i)}%` } }),
      n < i &&
        (0, es.jsxs)(es.Fragment, {
          children: [
            n > 0 && (0, es.jsx)("div", { className: Vc }),
            (0, es.jsx)("div", { className: s(Rc, Bc), style: { width: i - n + "%" } }),
          ],
        }),
      (0, es.jsx)("div", { className: Dc }),
      n > i &&
        (0, es.jsxs)(es.Fragment, {
          children: [
            (0, es.jsx)("div", { className: Vc }),
            (0, es.jsx)("div", {
              className: s(Rc, Ac, n >= 98 && Lc),
              style: { width: n - i + "%" },
            }),
          ],
        }),
      n < 98 &&
        i < 98 &&
        (0, es.jsxs)(es.Fragment, {
          children: [
            (0, es.jsx)("div", { className: Vc }),
            (0, es.jsx)("div", {
              className: s(Rc, Bc, Lc),
              style: { width: 98 - Math.max(i, n) + "%" },
            }),
          ],
        }),
    ],
  });
}
var zc = "TtcCrew_270e7733",
  Hc = "TtcCrew_titleColumn_78281294",
  Fc = "TtcCrew_ttcColumn_9115579c",
  Gc = "TtcCrew_ttcRow_2a9163ab",
  Wc = "TtcCrew_name_a1f1eb7e",
  Uc = "TtcCrew_nameText_6a61cee0",
  Xc = "TtcCrew_amount_ed7c76e1",
  Kc = "TtcCrew_progressBar_48de0078",
  Zc = "TtcCrew_crewTitle_a70b6855",
  Yc = "TtcCrew_crewBrackets_74968740",
  qc = "TtcCrew_crewAmount_7fb6cbca",
  Jc = "TtcCrew_crewIcons_54c0985b",
  Qc = "TtcCrew_crewIcon_9ffe1104",
  el = "TtcCrew_crewIcon__plus_71e8955d";
function tl({ roleName: e, plus: t, slotIndex: a, tankmanId: r }) {
  return (0, es.jsx)(pe, {
    ...ee({
      args: {
        tooltipId: "vehiclePreviewCrewMember",
        tooltipArgs: JSON.stringify({ slotIdx: a, tankmanID: r }),
      },
    }),
    path: `tankmen.roles.ttc_crew.${e}${t ? "_plus" : ""}`,
    className: s(Qc, t && el),
  });
}
var sl = Se(function () {
    const e = Ze.resolve("intl"),
      { model: t } = Co(),
      s = t.crew.get(),
      a = t.computes.crewRoles(),
      r = Rt().model.computes.columns();
    return (0, es.jsxs)("div", {
      className: zc,
      children: [
        (0, es.jsxs)("div", {
          className: Hc,
          children: [
            A(r, ({ header: e }, t) =>
              (0, es.jsx)(
                "div",
                { className: Wc, children: (0, es.jsx)(re, { text: e.name, className: Uc }) },
                t,
              ),
            ),
            (0, es.jsx)("div", {
              className: Zc,
              children: (0, es.jsx)(ge, {
                path: "vehicle_hub.overview.crew.name",
                params: {
                  amount: e.formatNumber("integral", s.length),
                  classBracket: Yc,
                  classAmount: qc,
                },
              }),
            }),
          ],
        }),
        (0, es.jsxs)("div", {
          className: Fc,
          children: [
            A(r, ({ header: t }, s) =>
              (0, es.jsxs)(
                "div",
                {
                  className: Gc,
                  children: [
                    (0, es.jsx)($c, {
                      vehicleAmount: t.vehicleAmount,
                      currentAmount: t.currentAmount,
                      maxAmount: t.maxAmount,
                      className: Kc,
                    }),
                    (0, es.jsx)("div", {
                      className: Xc,
                      children: e.formatNumber("integral", t.currentAmount),
                    }),
                  ],
                },
                s,
              ),
            ),
            (0, es.jsx)("div", {
              className: Jc,
              children: a.map((e, t) =>
                (0, es.jsx)(
                  tl,
                  {
                    roleName: e.roleName,
                    plus: e.plus,
                    tankmanId: e.tankmanId,
                    slotIndex: e.slotId,
                  },
                  t,
                ),
              ),
            }),
          ],
        }),
      ],
    });
  }),
  al = {
    sceneWrapper: "Overview_sceneWrapper_c7ea5401",
    base: "Overview_3677defd",
    mainContent: "Overview_mainContent_b276d38",
    contentWrapper: "Overview_contentWrapper_cecdb963",
    content: "Overview_content_e751faeb",
    content__offset: "Overview_content__offset_a102e3b9",
    scrollContainer: "Overview_scrollContainer_e783a92b",
    verticalBar: "Overview_verticalBar_c08d45da",
    scrollWrapper: "Overview_scrollWrapper_d6c55ae2",
    scrollContent: "Overview_scrollContent_ddb1d5c",
    scrollContent__top: "Overview_scrollContent__top_b97d4349",
    scrollContent__bottom: "Overview_scrollContent__bottom_bcf6b9fb",
    scrollContent__both: "Overview_scrollContent__both_da3c9da3",
    separator: "Overview_separator_581cc850",
    specialMechanic: "Overview_specialMechanic_e751faeb",
    mechanics: "Overview_mechanics_8249f573",
    description: "Overview_description_8249f573",
    benefits: "Overview_benefits_864327ee",
    videoButton: "Overview_videoButton_1ea36886",
    videoButtonIcon: "Overview_videoButtonIcon_9062084b",
    videoButtonLabel: "Overview_videoButtonLabel_ddc644f",
    vehicleBox: "Overview_vehicleBox_9a822404",
    boxWithCoords: "Overview_boxWithCoords_95133da",
  },
  rl = Ze.resolve("sounds"),
  il = $e("VideoButton", al.videoButton);
function nl({ children: e }) {
  const { api: t } = lt(),
    [a, r] = Y(t);
  return (0, es.jsxs)("div", {
    className: al.scrollContainer,
    children: [
      (0, es.jsx)(me, {
        classNames: {
          wrapper: al.scrollWrapper,
          content: s(al.scrollContent, al[`scrollContent__${So(a, r)}`]),
        },
        children: e,
      }),
      (0, es.jsx)(at, { classNames: { base: al.verticalBar } }),
    ],
  });
}
var ol = function () {
  const e = Ze.resolve("intl"),
    t = Ze.resolve("strings"),
    { controls: a } = qs(),
    { model: r, controls: i } = Co(),
    n = r.computes.mechanics().special[0],
    o = It().model.tags.get().split(","),
    c = o.includes(Ee.special) || o.includes(Ee.premium) || o.includes(Ee.collectorVehicle),
    l = r.computes.mechanics().common.length > 0;
  return (0, es.jsx)("div", {
    className: al.base,
    children: (0, es.jsxs)("div", {
      className: al.mainContent,
      children: [
        (0, es.jsx)(O, {
          className: al.sceneWrapper,
          moveSpace: a.sceneWrapper.onMoveSpace,
          onMouseOver3dScene: a.sceneWrapper.onMouseOver3dScene,
        }),
        (0, es.jsx)(Ri, {
          className: al.vehicleBox,
          classNames: { boxWithCoords: al.boxWithCoords },
        }),
        (0, es.jsxs)("div", {
          className: al.contentWrapper,
          children: [
            n &&
              (0, es.jsxs)(es.Fragment, {
                children: [
                  (0, es.jsx)(Pc, { className: al.specialMechanic }),
                  (l || !c) && (0, es.jsx)("div", { className: al.separator }),
                ],
              }),
            (0, es.jsx)(ke, {
              children: (0, es.jsx)(nl, {
                children: (0, es.jsxs)("div", {
                  className: s(al.content, n && al.content__offset),
                  children: [
                    l &&
                      (0, es.jsxs)(es.Fragment, {
                        children: [
                          (0, es.jsx)(fc, { className: al.mechanics }),
                          !c && (0, es.jsx)("div", { className: al.separator }),
                        ],
                      }),
                    c && (0, es.jsx)(uc, { className: al.benefits }),
                    (0, es.jsx)(gc, { className: al.description }),
                    (0, es.jsx)("div", { className: al.separator }),
                    (0, es.jsx)(sl, {}),
                  ],
                }),
              }),
            }),
          ],
        }),
        n &&
          n.hasVideo &&
          (0, es.jsxs)(il, {
            onMouseEnter: () => {
              rl.play("highlight");
            },
            onClick: () => {
              (rl.play("play"), i.watchMechanicsVideo({ mechanicsName: n.id }));
            },
            children: [
              (0, es.jsx)("div", { className: al.videoButtonIcon }),
              (0, es.jsx)("div", {
                className: al.videoButtonLabel,
                children: e.toUpperCase(t.readOrEmpty("vehicle_hub.overview.mechanicsVideo.label")),
              }),
            ],
          }),
      ],
    }),
  });
};
function cl() {
  return (0, es.jsx)(jo, {
    options: { context: "model.overviewModel" },
    children: (0, es.jsx)(ol, {}),
  });
}
var [ll, dl] = E()(({ observableModel: e }) => {
    const t = { shellParams: e.dict("shellParams") },
      s = {
        root: e.object(),
        specialMechanic: e.object("specialMechanic"),
        specialMechanicParams: e.arrayClone("specialMechanicParams"),
      },
      a = Ze.resolve("strings"),
      r = v.structural(() => {
        const { priority: e, rank: t, name: r } = s.specialMechanic.get();
        return {
          name: r
            ? a.readOr(`vehicle_hub.abilities.special.name.${r}`, () =>
                a.readOrEmpty(`vehicle_hub.abilities.common.name.${r}`, "silent"),
              )
            : void 0,
          type: r,
          mechanicPriority: e,
          mechanicRank: t,
        };
      }),
      i = v.structural(() => {
        const { name: e } = s.specialMechanic.get();
        return A(s.specialMechanicParams.get(), (t) => {
          const s = Bt(t),
            r = a.readOrEmpty(`vehicle_hub.specialCharacteristics.${e}.${s.type}`, "silent");
          return (r && (s.amount = r.replace("{{value}}", String(s.amount))), s);
        });
      }),
      n = v.structural(() =>
        t.shellParams
          .entries()
          .flatMap(([e, t]) =>
            A(t.get().shellArray, (t) => ({
              type: t.itemType,
              overlayType: e,
              intCD: t.intCD,
              premium: t.isPremium,
            })),
          ),
      );
    return { ...s, computes: { specialHeader: r, specialParams: i, shellParams: n } };
  }, o),
  hl = {
    [Fe.extraSmall]: 30,
    [Fe.small]: 30,
    [Fe.medium]: 15,
    [Fe.large]: 48,
    [Fe.extraLarge]: 48,
  },
  ml = { [Fe.extraSmall]: 20, [Fe.small]: 20, [Fe.medium]: 0, [Fe.large]: 0, [Fe.extraLarge]: 15 },
  ul = {
    [Fe.extraSmall]: 15,
    [Fe.small]: 15,
    [Fe.medium]: 15,
    [Fe.large]: 15,
    [Fe.extraLarge]: 15,
  },
  _l = {
    [Fe.extraSmall]: 300,
    [Fe.small]: 300,
    [Fe.medium]: 300,
    [Fe.large]: 364,
    [Fe.extraLarge]: 480,
  },
  pl = {
    [Fe.extraSmall]: 270,
    [Fe.small]: 270,
    [Fe.medium]: 300,
    [Fe.large]: 414,
    [Fe.extraLarge]: 390,
  },
  vl = {
    [Fe.extraSmall]: 280,
    [Fe.small]: 280,
    [Fe.medium]: 312,
    [Fe.large]: 392,
    [Fe.extraLarge]: 430,
  },
  bl = (0, Jt.createContext)({
    specialWidth: 0,
    commonWidth: 0,
    commonNarowlWidth: 0,
    gap: 0,
    enoughSpace: !1,
  });
function gl(e, t, s, a) {
  const r = e ? pl[s] : _l[s],
    i = e ? ul[s] : ml[s],
    n = i * (t - 1) + (e ? i : 0),
    o = e ? vl[s] : 0,
    c = a - 2 * hl[s],
    l = r * t + n + o <= c;
  return {
    specialWidth: o,
    commonWidth: r,
    commonNarowlWidth: Math.floor((c - o - n - r) / (t - 1)),
    gap: i,
    enoughSpace: l,
  };
}
function xl({ children: e }) {
  const { breakpoint: t, screenWidthRem: s } = xe(),
    a = dl(),
    r = Rt().model.computes.columns(),
    i =
      Boolean(a.model.computes.specialHeader().type) &&
      "unknown" !== a.model.computes.specialHeader().type,
    [n, o] = (0, Jt.useState)(() => gl(i, r.length, t.name, s));
  return (
    (0, Jt.useEffect)(() => {
      o(gl(i, r.length, t.name, s));
    }, [s, t.name, i, r.length]),
    (0, es.jsx)(bl.Provider, { value: n, children: e })
  );
}
function fl() {
  const e = (0, Jt.useContext)(bl);
  if (!e) throw new Error("useColumnsSize must be used within a ColumnsSizeProvider");
  return e;
}
var Nl = "TtcRow_373d52d9",
  jl = "TtcRow_amounts_c53cc9e3",
  Cl = "TtcRow_amountsSpecial_b3d9c938",
  yl = "TtcRow_amount_dc4ddd90",
  kl = "TtcRow_narrowContainer_b52bfce9",
  wl = "TtcRow_slash_ddbb818b",
  Il = "TtcRow_slash__amount_86b3162b",
  Sl = "TtcRow_iconContainer_f249bca4",
  Tl = "TtcRow_icon_4cf3eded",
  Ml = "TtcRow_icon__overlay_f011559b",
  Pl = "TtcRow_line_203f6583",
  El = "TtcRow_name_d24bf53",
  Rl = Ze.resolve("intl"),
  Al = Ze.resolve("strings"),
  Bl = Ze.resolve("aliases"),
  Ol = (e, t) => {
    const s = Al.readOr(t, () => "%(value)%s"),
      a = e
        .replace(/-?\d+(?:\.\d+)?/g, (e) => Rl.formatReal("woZeroDigits", Number(e)))
        .replace(/\//g, "{{@ class $classSecondary}}/{{/}}");
    return s.replace("%(value)%s", a);
  };
function Ll({ value: e, templatePath: t = "", className: a }) {
  if (Ie(e))
    return (0, es.jsx)("span", { className: yl, children: Rl.formatReal("woZeroDigits", e) });
  if ("string" == typeof e)
    return (0, es.jsx)(
      Oe,
      { className: s(Cl, a), text: Ol(e, t), params: { classSecondary: s(wl, Il) } },
      e,
    );
  if (Array.isArray(e)) {
    const t = e.slice(0, 5),
      a = Al.readOrEmpty("common.common.slash");
    return (0, es.jsx)("div", {
      className: jl,
      children: t.map((e, r) =>
        (0, es.jsxs)(
          Jt.Fragment,
          {
            children: [
              (0, es.jsx)("span", {
                className: yl,
                "data-test-id": "amountValue",
                children: Ie(e) ? Rl.formatReal("woZeroDigits", e) : e,
              }),
              r < t.length - 1 && (0, es.jsx)("span", { className: s(wl, Il), children: a }),
            ],
          },
          r,
        ),
      ),
    });
  }
  console.error("Incorrect amount type is in TTCRow component");
}
function Dl({ value: e, measure: t = "" }) {
  const s = "" !== t ? " " + t : "",
    { keepLineBreaks: a } = be({ keepLineBreaks: !1 }, { large: { keepLineBreaks: !0 } });
  if ("string" == typeof e) {
    const t = e.split("\n");
    return a
      ? (0, es.jsx)(es.Fragment, {
          children: t.map((e, a) =>
            (0, es.jsx)(
              Oe,
              { className: Pl, text: e + (a === t.length - 1 ? s : ""), split: !0 },
              a,
            ),
          ),
        })
      : (0, es.jsx)(Oe, { text: t.join(" ") + s, split: !0 });
  }
  if (Array.isArray(e))
    return (0, es.jsx)(es.Fragment, {
      children: e.map((t, a) =>
        (0, es.jsxs)(
          Jt.Fragment,
          {
            children: [
              (0, es.jsx)("span", { children: t + (a === e.length - 1 && s) }),
              a < e.length - 1 && (0, es.jsx)("span", { className: wl, children: "/" }),
            ],
          },
          a,
        ),
      ),
    });
  console.error("Incorrect name type is in TTCRow component");
}
var Vl = "TtcDivider_eb891d7d",
  $l = "TtcDivider_base__narrow_92988388";
var zl = "TtcHeader_9275bbc3",
  Hl = "TtcHeader_header_766d9c80",
  Fl = "TtcHeader_icon_f5e541ab",
  Gl = "TtcHeader_name_289f6f3",
  Wl = "x20x20",
  Ul = "x24x24";
function Xl({
  name: e,
  type: t,
  vehicleAmount: a,
  currentAmount: r,
  maxAmount: i,
  tooltipId: n,
  iconsPath: o = "hangar.ttc.paramsType",
  className: c,
  classNames: l,
}) {
  const d = Ze.resolve("intl"),
    h = be({ iconSize: Wl }, { large: { iconSize: Ul } }),
    m = ee({
      resId: Ze.resolve("aliases").read((e) => e.vehicle_hub.default.VehicleParams("resId")),
      args: (0, Jt.useMemo)(() => ({ tooltipId: n, paramId: t, extendedTooltip: !0 }), [t, n]),
    });
  return (0, es.jsxs)("div", {
    className: s(zl, c),
    ...m,
    children: [
      (0, es.jsxs)("div", {
        className: Hl,
        children: [
          (0, es.jsx)(pe, { path: `${o}.${h.iconSize}.${t}`, className: s(Fl, l?.icon) }),
          (0, es.jsx)("div", {
            className: s(Gl, l?.name),
            children: (0, es.jsx)(re, { text: e, "data-test-id": e }),
          }),
          (0, es.jsx)("div", { className: l?.amount, children: d.formatNumber("integral", r) }),
        ],
      }),
      (0, es.jsx)($c, {
        className: l?.progressBar,
        vehicleAmount: a,
        currentAmount: r,
        maxAmount: i,
      }),
    ],
  });
}
var Kl = "TtcList_ff11812f",
  Zl = (0, Jt.forwardRef)(function ({ className: e, ...t }, a) {
    return (0, es.jsx)("div", { ...t, ref: a, className: s(Kl, e) });
  });
((Zl.Header = Xl),
  (Zl.Row = function ({
    name: e,
    type: t,
    amount: a,
    tooltipId: r,
    narrow: i = !1,
    templatePath: n = "",
    measure: o = "",
    iconPath: c = "vehParams.small",
    className: l,
    classNames: d,
  }) {
    const h = ee({
      resId: Bl.read((e) => e.vehicle_hub.default.VehicleParams("resId")),
      args: (0, Jt.useMemo)(() => ({ tooltipId: r, paramId: t, extendedTooltip: !0 }), [t, r]),
    });
    return (0, es.jsxs)("div", {
      className: s(Nl, l),
      "data-test-id": t,
      ...h,
      children: [
        (0, es.jsxs)("div", {
          className: kl,
          children: [
            (0, es.jsx)(Ll, { value: a, templatePath: n, className: d?.amount }),
            (0, es.jsx)("div", {
              className: Sl,
              children: (0, es.jsx)(pe, { path: `${c}.${t}`, className: Tl }),
            }),
          ],
        }),
        !i &&
          (0, es.jsx)("div", {
            className: El,
            children: (0, es.jsx)(Dl, { value: e, measure: o }),
          }),
      ],
    });
  }),
  (Zl.ShellRow = function ({ shellParam: e, vehicleId: t, className: a }) {
    const r = ee({
      args: (0, Jt.useMemo)(
        () => ({ tooltipId: "techMainShell", shellCD: e.intCD, vehicleId: t }),
        [e.intCD, t],
      ),
    });
    return (0, es.jsxs)("div", {
      className: s(Nl, a),
      ...r,
      children: [
        (0, es.jsx)("div", {
          className: kl,
          children: (0, es.jsxs)("div", {
            className: Sl,
            children: [
              (0, es.jsx)(pe, {
                path: `vehParams.mechanics.shells.${e.type}${e.premium ? "_PREMIUM" : ""}`,
                className: Tl,
              }),
              (0, es.jsx)(pe, {
                path: `vehParams.mechanics.shells.${e.overlayType}`,
                className: s(Tl, Ml),
              }),
            ],
          }),
        }),
        (0, es.jsx)("div", {
          className: El,
          children: Al.readOrEmpty(`vehicle_hub.characteristics.${e.overlayType}.${e.type}`),
        }),
      ],
    });
  }),
  (Zl.Divider = function ({ narrow: e = !1, className: t }) {
    return (0, es.jsx)("div", { className: s(Vl, e && $l, t) });
  }));
var Yl = {
    base: "TtcSectionHeader_cfebfdf",
    divider: "TtcSectionHeader_divider_56b3bcf0",
    content: "TtcSectionHeader_content_ef6b6178",
    icon: "TtcSectionHeader_icon_ee1b7959",
    icon__x24x24: "TtcSectionHeader_icon__x24x24_ce82b3ae",
    icon__x32x32: "TtcSectionHeader_icon__x32x32_ccdf47f7",
    textBlock: "TtcSectionHeader_textBlock_ad52ec94",
    title: "TtcSectionHeader_title_52c33c22",
    description: "TtcSectionHeader_description_76da212a",
    descriptionIcon: "TtcSectionHeader_descriptionIcon_fa0a7d8",
  },
  ql = "x24x24",
  Jl = "x32x32",
  Ql = Ze.resolve("strings"),
  ed = Ze.resolve("images");
function td({ type: e, groupId: t, className: a }) {
  const { iconSize: r } = be({ iconSize: ql }, { large: { iconSize: Jl } }),
    i = `vehicle_hub.abilities.section_header.${r}.${t}`,
    n = `vehicle_hub.abilities.section_header.${t}_description`,
    o = `vehicle_hub.characteristics.abilities.section_header.${e}.${t}.title`,
    c = `vehicle_hub.characteristics.abilities.section_header.${e}.${t}.description`,
    l = Ql.read(o),
    d = Ql.read(c),
    h = ed.has(i);
  if (!(h || l || d)) return null;
  const m = ed.has(n)
    ? { icon: (0, es.jsx)(pe, { path: n, className: Yl.descriptionIcon }) }
    : void 0;
  return (0, es.jsxs)("div", {
    className: s(Yl.base, a),
    children: [
      (0, es.jsx)("div", { className: Yl.divider }),
      (0, es.jsxs)("div", {
        className: Yl.content,
        children: [
          h && (0, es.jsx)(pe, { path: i, className: s(Yl.icon, Yl[`icon__${r}`]) }),
          (0, es.jsxs)("div", {
            className: Yl.textBlock,
            children: [
              (0, es.jsx)("div", { className: Yl.title, children: l }),
              d && (0, es.jsx)(Oe, { text: d, params: m, className: Yl.description, split: !0 }),
            ],
          }),
        ],
      }),
    ],
  });
}
var sd = {
  base: "TtcColumn_d19a3707",
  header: "TtcColumn_header_67a81366",
  base__enoughSpace: "TtcColumn_base__enoughSpace_dbeaff6f",
  base__narrow: "TtcColumn_base__narrow_dbeaff6f",
  headerName: "TtcColumn_headerName_1031e73d",
  list: "TtcColumn_list_ef66cbdf",
  scrollClip: "TtcColumn_scrollClip_7d3b5fb4",
  scrollArea: "TtcColumn_scrollArea_4946eb96",
  base__first: "TtcColumn_base__first_dbeaff6f",
  scrollContent: "TtcColumn_scrollContent_7bffb7ea",
  scrollContent__top: "TtcColumn_scrollContent__top_b4e45275",
  scrollContent__bottom: "TtcColumn_scrollContent__bottom_bec151c",
  scrollContent__both: "TtcColumn_scrollContent__both_923fca73",
  content: "TtcColumn_content_edfd9b2a",
  listContent: "TtcColumn_listContent_db324a81",
  listRow: "TtcColumn_listRow_f5a5db79",
  wrapper: "TtcColumn_wrapper_db324a81",
  verticalBar: "TtcColumn_verticalBar_3f7f2de7",
  dividerRow: "TtcColumn_dividerRow_834e9bb1",
  divider: "TtcColumn_divider_809fe562",
};
function ad({ children: e }) {
  const { api: t } = lt(),
    [a, r] = Y(t);
  return (0, es.jsx)(me, {
    className: sd.scrollArea,
    classNames: { content: s(sd.scrollContent, sd[`scrollContent__${So(a, r)}`]) },
    children: e,
  });
}
function rd({
  index: e,
  narrow: t,
  header: a,
  characteristics: r,
  modifications: i,
  className: n,
}) {
  const { commonWidth: o, commonNarowlWidth: c, enoughSpace: l } = fl();
  return (0, es.jsx)("div", {
    className: s(
      sd.base,
      l && sd.base__enoughSpace,
      t && sd.base__narrow,
      0 === e && sd.base__first,
      n,
    ),
    style: { "--width": `${o}rem`, "--widthNarrow": `${c}rem` },
    children: (0, es.jsxs)(Zl, {
      className: sd.list,
      children: [
        (0, es.jsx)(Xl, { ...a, className: sd.header, classNames: { name: sd.headerName } }),
        (0, es.jsx)("div", {
          className: sd.content,
          children: (0, es.jsxs)(ke, {
            children: [
              (0, es.jsx)("div", {
                className: sd.scrollClip,
                children: (0, es.jsx)(ad, {
                  children: (0, es.jsxs)("div", {
                    className: sd.listContent,
                    children: [
                      r &&
                        r.map((e, t) =>
                          (0, es.jsx)(
                            Zl.Row,
                            {
                              name: e.name,
                              type: e.type,
                              amount: e.amount,
                              tooltipId: e.tooltipId,
                              narrow: !1,
                              className: sd.listRow,
                            },
                            t,
                          ),
                        ),
                      i &&
                        (0, es.jsxs)(es.Fragment, {
                          children: [
                            (0, es.jsx)("div", {
                              className: sd.dividerRow,
                              children: (0, es.jsx)(Zl.Divider, {
                                narrow: t,
                                className: sd.divider,
                              }),
                            }),
                            i.map((e, t) =>
                              (0, es.jsx)(
                                Zl.Row,
                                {
                                  name: e.name,
                                  type: e.type,
                                  amount: e.amount,
                                  tooltipId: e.tooltipId,
                                  narrow: !1,
                                  className: sd.listRow,
                                },
                                t,
                              ),
                            ),
                          ],
                        }),
                    ],
                  }),
                }),
              }),
              (0, es.jsx)(at, { classNames: { base: sd.verticalBar } }),
            ],
          }),
        }),
      ],
    }),
  });
}
var id = "Content_bd627888",
  nd = "Content_listContent_892dc96f",
  od = "Content_description_db4d75d8",
  cd = "Content_descriptionTextLine_3833b294",
  ld = "Content_descriptionTextLine__secondary_da09528a",
  dd = "Content_secondaryTextLine_c68cf31";
function hd({
  type: e,
  vehicleId: t,
  priority: a,
  rank: r,
  characteristics: i,
  shellParams: n,
  listRowClassName: o,
  listRowAmountClassName: c,
}) {
  const l = Ze.resolve("strings"),
    d =
      a && r === yi.GOLD
        ? `vehicle_hub.characteristics.abilities.special.description.${e}`
        : `vehicle_hub.characteristics.abilities.common.description.${e}`,
    h = (0, Jt.useRef)(void 0);
  return (0, es.jsxs)("div", {
    className: id,
    children: [
      (0, es.jsxs)("div", {
        className: nd,
        children: [
          i &&
            i.map((t, s) => {
              const {
                  groupId: a,
                  name: r,
                  type: i,
                  amount: n,
                  templatePath: l,
                  measure: d,
                  tooltipId: m,
                } = t,
                u = (0, es.jsxs)(
                  Jt.Fragment,
                  {
                    children: [
                      a && a !== h.current && (0, es.jsx)(td, { type: e, groupId: a }),
                      (0, es.jsx)(Zl.Row, {
                        name: r,
                        type: i,
                        amount: n,
                        templatePath: l,
                        measure: d,
                        tooltipId: m,
                        className: o,
                        classNames: { amount: c },
                      }),
                    ],
                  },
                  i,
                );
              return ((h.current = a), u);
            }),
          n.map((e) =>
            (0, es.jsx)(Zl.ShellRow, { shellParam: e, vehicleId: t, className: o }, e.intCD),
          ),
        ],
      }),
      (0, es.jsxs)("div", {
        className: od,
        children: [
          (0, es.jsx)(Oe, { className: cd, text: l.readOrEmpty(d), split: !0 }),
          (0, es.jsx)(Oe, {
            className: s(cd, ld, dd),
            text: l.readOrEmpty("vehicle_hub.characteristics.abilities.special.notes"),
            split: !0,
          }),
        ],
      }),
    ],
  });
}
var md = {
    base: "TtcColumnSpecial_cfe40f97",
    header: "TtcColumnSpecial_header_5fed6267",
    iconContainer: "TtcColumnSpecial_iconContainer_efa85af1",
    glow: "TtcColumnSpecial_glow_a9abf697",
    glow__back: "TtcColumnSpecial_glow__back_9a73946e",
    glow__front: "TtcColumnSpecial_glow__front_3102e4af",
    dust: "TtcColumnSpecial_dust_a8fe4e46",
    icon: "TtcColumnSpecial_icon_d8177e19",
    title: "TtcColumnSpecial_title_b28b1f50",
    list: "TtcColumnSpecial_list_5252338f",
    scrollArea: "TtcColumnSpecial_scrollArea_66f85f7e",
    scrollContent: "TtcColumnSpecial_scrollContent_b0fab2ae",
    scrollContent__top: "TtcColumnSpecial_scrollContent__top_8b7d94d",
    scrollContent__bottom: "TtcColumnSpecial_scrollContent__bottom_246c8846",
    scrollContent__both: "TtcColumnSpecial_scrollContent__both_8c6f0949",
    content: "TtcColumnSpecial_content_4a47d9c5",
    listRow: "TtcColumnSpecial_listRow_6a7f65d",
    amount: "TtcColumnSpecial_amount_74352fc4",
    wrapper: "TtcColumnSpecial_wrapper_ae2ae6d9",
    verticalBar: "TtcColumnSpecial_verticalBar_5bb30112",
  },
  ud = "x68x68",
  _d = "x96x96",
  pd = "small",
  vd = "large";
function bd({ children: e }) {
  const { api: t } = lt(),
    [a, r] = Y(t);
  return (0, es.jsx)(me, {
    className: md.scrollArea,
    classNames: { content: s(md.scrollContent, md[`scrollContent__${So(a, r)}`]) },
    children: e,
  });
}
function gd({
  name: e,
  vehicleId: t,
  type: a,
  priority: r,
  rank: i,
  characteristics: n,
  shellParams: o,
  className: c,
}) {
  const { specialWidth: l } = fl(),
    d = be({ iconSize: ud, glowSize: pd }, { large: { iconSize: _d, glowSize: vd } }),
    h = Ze.resolve("images"),
    m = r && i === yi.GOLD,
    u = m
      ? `vehicle_hub.mechanics.special.${d.iconSize}.${a}`
      : `vehicle_hub.mechanics.${d.iconSize}.${a}`;
  return (0, es.jsx)("div", {
    className: s(md.base, c),
    style: { "--width": `${l}rem` },
    children: (0, es.jsxs)(Zl, {
      className: md.list,
      children: [
        (0, es.jsxs)("div", {
          className: md.header,
          children: [
            h.has(u) &&
              (0, es.jsxs)("div", {
                className: md.iconContainer,
                children: [
                  m &&
                    (0, es.jsx)(pe, {
                      path: `vehicle_hub.mechanics.special.glow_back_${d.glowSize}`,
                      className: s(md.glow, md.glow__back),
                    }),
                  (0, es.jsx)(pe, { path: u, className: md.icon }),
                  m &&
                    (0, es.jsxs)(es.Fragment, {
                      children: [
                        (0, es.jsx)(pe, {
                          path: `vehicle_hub.mechanics.special.dust_${d.glowSize}`,
                          className: md.dust,
                        }),
                        (0, es.jsx)(pe, {
                          path: `vehicle_hub.mechanics.special.glow_front_${d.glowSize}`,
                          className: s(md.glow, md.glow__front),
                        }),
                      ],
                    }),
                ],
              }),
            (0, es.jsx)("div", { className: md.title, children: e }),
          ],
        }),
        (0, es.jsx)("div", {
          className: md.content,
          children: (0, es.jsxs)(ke, {
            children: [
              (0, es.jsx)(bd, {
                children: (0, es.jsx)(hd, {
                  type: a,
                  vehicleId: t,
                  priority: r,
                  rank: i,
                  characteristics: n,
                  shellParams: o,
                  listRowClassName: md.listRow,
                  listRowAmountClassName: md.amount,
                }),
              }),
              (0, es.jsx)(at, { classNames: { base: md.verticalBar } }),
            ],
          }),
        }),
      ],
    }),
  });
}
var xd = "Stats_6c5a71f3",
  fd = "Stats_base__enoughSpace_d737aebe",
  Nd = "Stats_column_386905a7",
  jd = "Stats_glow_bc5fc822",
  Cd = "Stats_glow__narrow_23403efa",
  yd = Ze.resolve("sounds"),
  kd = Se(function () {
    const { model: e } = dl(),
      [t, a] = (0, Jt.useState)(0),
      r = Rt().model,
      i = It().model,
      n = r.computes.columns(),
      o = e.computes.specialHeader(),
      c = e.computes.specialParams(),
      l = e.computes.shellParams(),
      d = i.vehicleId.get(),
      { gap: h, enoughSpace: m } = fl();
    return (0, es.jsxs)("div", {
      className: s(xd, m && fd),
      children: [
        o.type &&
          Boolean(o.mechanicPriority) &&
          (0, es.jsx)(gd, {
            vehicleId: d,
            name: o.name,
            type: o.type,
            priority: o.mechanicPriority,
            rank: o.mechanicRank,
            characteristics: c,
            shellParams: l,
          }),
        A(n, (e, r) => {
          const i = !m && t !== r;
          return (0, es.jsxs)(
            "div",
            {
              className: Nd,
              onMouseEnter: () => {
                i && (yd.play("gui_characteristics_highlight"), a(r));
              },
              style: { "--gap": `${h}rem` },
              children: [
                (0, es.jsx)("div", { className: s(jd, (m || i) && Cd) }),
                (0, es.jsx)(rd, {
                  index: r,
                  narrow: i,
                  header: e.header,
                  characteristics: e.characteristics,
                  modifications: e.modifications,
                }),
              ],
            },
            r,
          );
        }),
      ],
    });
  });
function wd() {
  return (0, es.jsx)(ll, {
    options: { context: "model.statsModel" },
    children: (0, es.jsx)(xl, { children: (0, es.jsx)(kd, {}) }),
  });
}
var Id = N({
    click: {
      researchChainLargePerk: "gui_perk_research_chain_large",
      researchChainSmallPerk: "gui_perk_research_chain_small",
      researchSingleSmallPerk: "gui_perk_research_single_small",
      researchSingleLargePerk: "gui_perk_research_single_large",
      researchFinalPerk: "gui_perk_research_final",
      changeScreen: "gui_perk_changescreen",
      select: "yes1",
      deselect: "yes",
    },
  }),
  Sd = 420,
  Td = 570;
function Md(e) {
  return { duration: "opacity" === e ? Sd : Td };
}
var Pd = { config: { easing: W.easeInOutCirc } },
  Ed = {
    tree: {
      tree: {
        from: { opacity: "0", transform: "translate(-100%)" },
        to: { opacity: "1", transform: "translate(0%)" },
        config: Md,
      },
      prestige: {
        from: { opacity: "1", transform: "translate(0%)" },
        to: { opacity: "0", transform: "translate(100%)" },
        config: Md,
      },
    },
    prestige: {
      tree: {
        from: { opacity: "1", transform: "translate(0%)" },
        to: { opacity: "0", transform: "translate(-100%)" },
        config: Md,
      },
      prestige: {
        from: { opacity: "0", transform: "translate(100%)" },
        to: { opacity: "1", transform: "translate(0%)" },
        config: Md,
      },
    },
  },
  Rd = {
    base: "VehSkillTree_d74c4861",
    content: "VehSkillTree_content_caf211e7",
    progression: "VehSkillTree_progression_e4efd00a",
    progressionContent: "VehSkillTree_progressionContent_47f635f",
    base__prestige: "VehSkillTree_base__prestige_cdb9d6e7",
    progressionEntryPoint: "VehSkillTree_progressionEntryPoint_e90dad8f",
    prestigeContent: "VehSkillTree_prestigeContent_961d4c21",
    base__tree: "VehSkillTree_base__tree_cdb9d6e7",
    prestigeEntryPoint: "VehSkillTree_prestigeEntryPoint_6d89a066",
    prestigeEntryPointBg: "VehSkillTree_prestigeEntryPointBg_5b6c912c",
  },
  Ad = Se(() => {
    const { model: e } = Ct(),
      t = ye(),
      r = c(),
      i = Te();
    function n(e) {
      (t.push(Js.vehSkillTree + `/${e}`),
        r.play("click", { target: "changeScreen" }),
        r.play("click", { target: "select" }));
    }
    const o = e.locationId.get(),
      [l] = Je(
        () => ({ from: Ed[o].tree.from, to: Ed[o].tree.to, initConfig: Pd, immediate: i }),
        [o, i],
      ),
      [d] = Je(
        () => ({ from: Ed[o].prestige.from, to: Ed[o].prestige.to, initConfig: Pd, immediate: i }),
        [o, i],
      );
    return (0, es.jsx)("div", {
      className: s(Rd.base, Rd[`base__${o}`]),
      children: (0, es.jsxs)("div", {
        className: Rd.content,
        children: [
          (0, es.jsxs)(a.div, {
            className: Rd.progression,
            style: l,
            children: [
              (0, es.jsx)(pt, {
                options: Jt.useMemo(() => ({ context: "model.vehSkillTreeModel.tree" }), []),
                children: (0, es.jsxs)("div", {
                  className: Rd.progressionContent,
                  children: [
                    (0, es.jsx)(bt, {}),
                    (0, es.jsx)("div", {
                      className: Rd.progressionEntryPoint,
                      children: (0, es.jsx)(jt, { onClick: () => n("prestige") }),
                    }),
                  ],
                }),
              }),
              (0, es.jsx)(Nt, {
                options: Jt.useMemo(() => ({ context: "model.vehSkillTreeModel.tree" }), []),
                children: (0, es.jsx)(xt, {}),
              }),
            ],
          }),
          (0, es.jsx)(vt, {
            options: Jt.useMemo(() => ({ context: "model.vehSkillTreeModel.prestige" }), []),
            children: (0, es.jsxs)(a.div, {
              className: Rd.prestigeContent,
              style: d,
              children: [
                (0, es.jsxs)("div", {
                  className: Rd.prestigeEntryPoint,
                  children: [
                    (0, es.jsx)("div", { className: Rd.prestigeEntryPointBg }),
                    (0, es.jsx)(jt, { onClick: () => n("tree"), vanity: !0 }),
                  ],
                }),
                (0, es.jsx)(ft, {}),
              ],
            }),
          }),
        ],
      }),
    });
  });
function Bd() {
  return (0, es.jsx)(gt, {
    options: { context: "model.vehSkillTreeModel" },
    children: (0, es.jsx)(mt, { overrides: Id, children: (0, es.jsx)(Ad, {}) }),
  });
}
var Od = {
    base: "Page_d77d0d04",
    base__stats: "Page_base__stats_822895b4",
    base__armor: "Page_base__armor_98641d97",
    base__vehSkillTree: "Page_base__vehSkillTree_49486bd8",
    content: "Page_content_5abb0e8f",
    screenContent: "Page_screenContent_a3ab0fac",
    tabNavigation: "Page_tabNavigation_5f2e33b1",
    vehicleInfo: "Page_vehicleInfo_92516112",
    researchPurchaseControl: "Page_researchPurchaseControl_471abc56",
  },
  Ld = ["overview", "modules", "vehSkillTree"],
  Dd = { context: "model.comparisonModel" },
  Vd = { context: "model.researchPurchaseModel" },
  $d = Se(function () {
    const { model: e } = qs(),
      t = e.researchPurchasePluginPath.get(),
      a = ye(),
      r = j(a.location, { paths: [`${Js.root}/:tab`] })?.params.tab ?? "overview",
      i = Ld.includes(r),
      n = (0, Jt.useCallback)(
        (t) => {
          e.menuItems.get().findIndex((e) => e.id === t) > -1 && a.push(`${Js.root}/${t}`);
        },
        [e.menuItems, a],
      ),
      { tabsAdaptive: o } = be(
        { tabsAdaptive: I.small },
        { medium: { tabsAdaptive: I.medium }, large: { tabsAdaptive: I.large } },
      );
    (Ke(P.ESCAPE, () => {
      a.goBack();
    }),
      Ke(P.ARROW_RIGHT, () => {
        const t = e.menuItems.get().findIndex((e) => e.id === r),
          s = t > -1 && t + 1 < e.menuItems.get().length && e.menuItems.get()[t + 1]?.id;
        s && n(s);
      }),
      Ke(P.ARROW_LEFT, () => {
        const t = e.menuItems.get().findIndex((e) => e.id === r),
          s = t > 0 && e.menuItems.get()[t - 1]?.id;
        s && n(s);
      }),
      (0, Jt.useLayoutEffect)(() => {
        ie(!0);
      }));
    const c = (0, es.jsx)(Vt, {
      options: Vd,
      children: (0, es.jsx)(ps, { className: Od.researchPurchaseControl }),
    });
    return (0, es.jsx)("div", {
      className: s(Od.base, Od[`base__${r}`]),
      children: (0, es.jsxs)("div", {
        className: Od.content,
        children: [
          (0, es.jsxs)("div", {
            className: Od.screenContent,
            children: [
              (0, es.jsx)(ws, {
                tabsList: e.menuItems.get(),
                activeTab: r,
                onActiveChange: n,
                theme: We.primary,
                size: o,
                className: Od.tabNavigation,
              }),
              (0, es.jsxs)(_, {
                children: [
                  (0, es.jsx)(H, { path: Js.overview, component: cl }),
                  (0, es.jsx)(H, { path: Js.modules, component: No }),
                  (0, es.jsx)(H, { path: Js.stats, component: wd }),
                  (0, es.jsx)(H, { path: Js.armor, component: Ni }),
                  (0, es.jsx)(H, { path: Js.vehSkillTree, component: Bd }),
                ],
              }),
            ],
          }),
          (0, es.jsx)(zt, {
            options: Dd,
            children: (0, es.jsx)(Ks, { className: Od.vehicleInfo }),
          }),
          t
            ? (0, es.jsx)(
                M,
                {
                  failure: () => i && c,
                  children: (0, es.jsx)("div", {
                    className: Od.researchPurchaseControl,
                    children: (0, es.jsx)(ji, { src: t, hidden: !i }),
                  }),
                },
                t,
              )
            : i && c,
        ],
      }),
    });
  }),
  zd = "App_fac56ab6";
function Hd() {
  return (0, es.jsx)("div", { className: zd, children: (0, es.jsx)($d, {}) });
}
var Fd = Ze.resolve("aliases"),
  Gd = { "mouse-enter": ae("highlightx"), click: ae("tabs") },
  Wd = new G()
    .add(Ge)
    .addWithProps(fe, { context: "model.router" })
    .addWithProps(wt, { options: { context: "model.vehicleInfoModel" } })
    .addWithProps(Et, {
      options: { rootId: Fd.read((e) => e.vehicle_hub.default.VehicleParams("resId")) },
    })
    .addWithProps(yt, {
      options: { rootId: Fd.read((e) => e.vehicle_hub.default.Wallet("resId")) },
    })
    .addWithProps(mt, { overrides: Gd })
    .add(Ys);
(De(), D(Wd.render((0, es.jsx)(Hd, {})), { fullScreen: !0 }).then(() => ie(!1)));
