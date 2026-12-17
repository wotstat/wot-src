import { r as e } from "../chunks/rolldown-runtime.js";
import {
  C as a,
  Dt as s,
  Gt as l,
  H as r,
  I as t,
  Kt as c,
  L as n,
  M as o,
  N as i,
  P as m,
  Pt as d,
  R as u,
  S as _,
  Tt as b,
  U as p,
  V as w,
  nt as x,
  pt as h,
  q as j,
  ut as v,
  x as f,
  z as N,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { a as g, s as I } from "../chunks/utils.js";
import { c as y, r as R, t as C } from "../chunks/resources.js";
import { n as k, t as L } from "../chunks/getRewardImage.js";
import { t as T } from "../chunks/scroll_with_lips.js";
import { t as P } from "../chunks/loupe_button.js";
import { t as z } from "../chunks/reward_label_text.js";
c();
var B = "Footer_877c593c",
  A = e(h());
function D({ children: e, className: a = "" }) {
  return (0, A.jsx)("div", { className: l(B, a), children: e });
}
var S = {
    images: {
      background: "autoOpenView.background",
      scrollLipTop: "autoOpenView.scrollLipTop",
      previewIcon: "common.previewIcon",
      compensationIcon: "common.compensationIcon",
    },
    texts: {
      closeButton: "common.closeButton",
      title: "autoOpenView.title",
      rewardsMultiplier: "common.rewards.multiplier",
      submitButtonText: "autoOpenView.submitButtonText",
    },
  },
  V = { dynamicTexts: { rewardsPremiumDay: "common.rewards.premiumDay" } },
  [H, M] = r()(
    ({ observableModel: e }) => {
      const a = e.object().get().eventName,
        s = { ...e.primitives(["boxesQuantity"]), rewardRows: e.arrayClone("rewardRows") },
        l = w((e) => b(s.rewardRows.get(), e)),
        r = w((e) => l(e)?.rewards.items),
        t = w(() => R(S, a), { equals: d }),
        c = w(() => C(V, a), { equals: d });
      return {
        ...s,
        eventName: a,
        computes: { resources: t, dynamicResources: c, getRewards: l, getRewardsList: r },
      };
    },
    ({ externalModel: e }) => ({
      close: e.createCallbackNoArgs("onClose"),
      showPreview: e.createCallback((e) => e, "onPreview"),
    }),
  ),
  $ = "Content_3cc327d5";
var G = "Header_bb6ea0e2",
  O = "Header_label_301e7bba";
var q = "Item_c5163bf";
var F = "RewardRow_ca050985";
function X({ className: e = "", children: a }) {
  return (0, A.jsx)("div", { className: l(F, e), children: a });
}
((X.Header = function ({ label: e, className: a = "" }) {
  return (0, A.jsx)("div", {
    className: l(G, a),
    children: (0, A.jsx)("div", { className: O, children: e }),
  });
}),
  (X.Content = function ({ children: e, className: a }) {
    return (0, A.jsx)("div", { className: l($, a), children: e });
  }),
  (X.Item = function ({ children: e, className: a = "" }) {
    return (0, A.jsx)("div", { className: l(q, a), children: e });
  }));
var K = "Count_36ff5cb1";
function Q({ path: e, children: a, className: s = "" }) {
  return (0, A.jsx)("div", { className: s, style: { backgroundImage: `url(${e})` }, children: a });
}
var U = "Image_e025628e",
  E = "Image_overlay_ed672d5e",
  J = "Image_overlay__normalize_2bfd2959",
  W = "Image_iconCompensation_9f702d91",
  Y = o.Big;
var Z = {
  label: "Label_25cbbcaf",
  label__credits: "Label_label__credits_c318c9f1",
  label__vehicles: "Label_label__vehicles_e3f8b3ce",
  label__gold: "Label_label__gold_e3f8b3ce",
  label__premium: "Label_label__premium_e3f8b3ce",
  label__premiumTank: "Label_label__premiumTank_5d5126e1",
  label__crystal: "Label_label__crystal_e3f8b3ce",
  label__bptaler: "Label_label__bptaler_e3f8b3ce",
  label__freeXP: "Label_label__freeXP_34a7d691",
  label__customizations: "Label_label__customizations_b90b17f2",
  accentGold: "Label_accentGold_5d5126e1",
  fadeIn: "Label_fadeIn_e3f8b3ce",
};
var ee = "Reward_e23f2c77",
  ae = "Reward_wrapper_b54b4dc5";
function se({ reward: e, children: a }) {
  const { tooltipId: s, tooltipContentId: l } = e;
  return (0, A.jsx)("div", {
    ...j({ contentId: Number(l), args: { tooltipId: s }, showDelay: 100 }),
    className: ee,
    children: (0, A.jsx)("div", { className: ae, children: a }),
  });
}
((se.Image = function ({ reward: e, images: a, showPreview: s }) {
  const { name: r, id: t, isCompensation: c, styleID: n, overlayType: o } = e,
    m = (() => {
      switch (r) {
        case i.Vehicles:
          return L({ ...e, id: 0, icon: "" }, Y, c);
        case i.PremiumPlus:
          return L({ ...e, id: 0, icon: "premium_plus_universal" }, Y);
        default:
          return L({ ...e, id: 0 }, Y);
      }
    })();
  return (0, A.jsxs)(Q, {
    path: m,
    className: U,
    children: [
      c && (0, A.jsx)(Q, { path: a.compensationIcon, className: W }),
      o && (0, A.jsx)(Q, { path: k(Y, r, o), className: l(E, y.includes(r) && J) }),
      g(e) &&
        (0, A.jsx)(P, {
          icon: { img: a.previewIcon },
          onClick: () => s({ bonusType: r, bonusId: t || "", styleID: n }),
        }),
    ],
  });
}),
  (se.Label = function ({ reward: e, premiumText: a }) {
    const { name: s, compensation: r, isCompensation: t, value: c, vehicleShortName: n } = e,
      o = _(s),
      m = t ? r.label : e.label,
      d = e.name === i.Customizations,
      u = e.name === i.PremiumPlus,
      b = e.name === i.TmanToken,
      p = e.name !== i.Vehicles || t ? c || m : n || m,
      w = d || u || b ? null : f(p, o);
    return (0, A.jsxs)(A.Fragment, {
      children: [
        w &&
          (0, A.jsx)("div", {
            className: l(Z.label, Z[`label__${e.name}`]),
            children: "string" == typeof w ? (0, A.jsx)(z, { text: w }) : w,
          }),
        d &&
          (0, A.jsx)("div", {
            className: l(Z.label, Z.label__customizations),
            children: (0, A.jsx)(z, { text: e.label }),
          }),
        u &&
          (0, A.jsxs)("div", {
            className: l(Z.label, Z.label__premium),
            children: [(0, A.jsx)("span", { className: Z.accentGold, children: e.value }), " ", a],
          }),
      ],
    });
  }),
  (se.Count = function ({ text: e, count: s, classNames: r }) {
    return (0, A.jsx)("div", {
      className: l(K, r),
      children: (0, A.jsx)(a, { text: e, params: { count: s }, upgradeLegacy: !0 }),
    });
  }));
var le = u(function ({ reward: e }) {
    const { model: a, controls: s } = M(),
      { texts: l, images: r } = a.computes.resources(),
      { dynamicTexts: t } = a.computes.dynamicResources(),
      { count: c, value: n } = e;
    return (0, A.jsxs)(se, {
      reward: e,
      children: [
        (0, A.jsx)(se.Image, {
          reward: e,
          images: { compensationIcon: r.compensationIcon, previewIcon: r.previewIcon },
          showPreview: s.showPreview,
        }),
        c > 1
          ? (0, A.jsx)(se.Count, { text: l.rewardsMultiplier, count: c })
          : (0, A.jsx)(se.Label, {
              reward: e,
              premiumText: t.rewardsPremiumDay.plural("premiumDay", Number(n)),
            }),
      ],
    });
  }),
  re = "RewardRow_f98d6058",
  te = "RewardRow_header_e3184570",
  ce = "RewardRow_content_9bd36497",
  ne = "RewardRow_base__small_eeac5b76",
  oe = "RewardRow_item_a2938aed";
function ie({ row: e, isSmall: a }) {
  const { label: r, rewards: t } = e;
  return (0, A.jsxs)(X, {
    className: l(re, a && ne),
    children: [
      (0, A.jsx)(X.Header, { label: r, className: te }),
      (0, A.jsx)(X.Content, {
        className: ce,
        children:
          t &&
          s(t.items, (e, a) =>
            (0, A.jsx)(X.Item, { className: oe, children: (0, A.jsx)(le, { reward: e }) }, a),
          ),
      }),
    ],
  });
}
var me = "Content_a7c73ed5",
  de = "Content_scroll_9fcfd0ba",
  ue = "Content_scrollBar_32fb5c63",
  _e = "Content_c61849db";
var be = u(function ({ className: e }) {
    const { model: a } = M(),
      { images: r } = a.computes.resources(),
      t = a.rewardRows.get();
    return (0, A.jsx)("div", {
      className: l(me, e),
      children: (0, A.jsx)(T, {
        classNames: { base: de, scrollBar: ue },
        lipImage: r.scrollLipTop,
        children: (0, A.jsx)("div", {
          className: _e,
          children: s(t, (e, a) =>
            (0, A.jsx)(ie, { row: e, isSmall: a === t.length - 1 }, `${e.label}_${a}`),
          ),
        }),
      }),
    });
  }),
  pe = "App_b494b37e",
  we = "App_closeButton_24dcdb0b",
  xe = "App_header_fcbfe4a9",
  he = "App_title_903814c5",
  je = "App_scrollArea_4a3767fe",
  ve = "App_footer_36d816be";
var fe = u(function () {
  const { model: e, controls: a } = M(),
    { images: s, texts: l } = e.computes.resources(),
    r = v({ buttonSize: n.medium }, { large: { buttonSize: n.large } });
  return (
    x(a.close),
    (0, A.jsxs)("div", {
      className: pe,
      style: { backgroundImage: `url(${s.background})` },
      children: [
        (0, A.jsx)(m, { className: we, onClose: a.close }),
        (0, A.jsx)("div", {
          className: xe,
          children: (0, A.jsx)(I, { text: l.title, className: he }),
        }),
        (0, A.jsx)(be, { className: je }),
        (0, A.jsx)(D, {
          className: ve,
          children: (0, A.jsx)(t, {
            size: r.buttonSize,
            onClick: a.close,
            children: l.submitButtonText,
          }),
        }),
      ],
    })
  );
});
N((0, A.jsx)(H, { children: (0, A.jsx)(p, { children: (0, A.jsx)(fe, {}) }) }));
