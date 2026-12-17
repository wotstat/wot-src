import { r as e } from "../chunks/rolldown-runtime.js";
import {
  A as a,
  At as s,
  C as t,
  Ct as r,
  Dt as n,
  E as i,
  Ft as o,
  Gt as c,
  H as l,
  It as d,
  Jt as m,
  Kt as u,
  M as b,
  N as p,
  Nt as _,
  O as h,
  Pt as f,
  Qt as g,
  R as x,
  Rt as v,
  T as N,
  V as y,
  bt as j,
  dt as C,
  h as k,
  j as w,
  jt as S,
  k as I,
  nt as B,
  pt as T,
  q as P,
  st as z,
  u as L,
  ut as $,
  v as R,
  y as O,
  z as A,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { a as E, s as H } from "../chunks/utils.js";
import { c as D, r as F, t as G } from "../chunks/resources.js";
import { n as V, r as W, t as q } from "../chunks/getRewardImage.js";
import { t as M } from "../chunks/loupe_button.js";
import { t as X } from "../chunks/reward_label_text.js";
import { n as J, t as K } from "../chunks/sounds.js";
import { a as Q, i as U, n as Y, o as Z, r as ee } from "../chunks/buttons.js";
import { t as ae } from "../chunks/tank_name.js";
import { t as se } from "../chunks/group_steps.js";
import { t as te } from "../chunks/divider2.js";
var re = "ExternalLink_3e4af53",
  ne = "ExternalLink_text_169bb4e3",
  ie = "ExternalLink_icon_887a2bf3",
  oe = e(T());
function ce({ text: e, icon: a, onClick: s, className: t = "" }) {
  return (0, oe.jsxs)("div", {
    className: c(re, t),
    onClick: s,
    children: [
      (0, oe.jsx)("div", { className: ne, children: e }),
      (0, oe.jsx)("div", { className: ie, style: { backgroundImage: `url(${a})` } }),
    ],
  });
}
var le = e(u()),
  de = "Body_9b6a113b";
var me = "Switcher_2841375e";
var ue = "Page_57e82ed";
function be({ children: e, className: a, style: s }) {
  return (0, oe.jsx)("div", { className: c(ue, a), style: s, children: e });
}
((be.Switcher = function ({ children: e, className: a }) {
  return (0, oe.jsx)("div", { className: c(me, a), children: e });
}),
  (be.Body = function ({ children: e, className: a }) {
    return (0, oe.jsx)("div", { className: c(de, a), children: e });
  }));
var pe = "ScrollContent_9c34c904",
  _e = "ScrollContent_mask_fcd9d0de",
  he = "ScrollContent_mask__top_95d8f716",
  fe = "ScrollContent_scrollBar_67bff939",
  ge = "ScrollContent_space_5cb50dff",
  xe = ({ children: e }) => {
    const { api: s } = I(),
      { animationScroll: t, applyScroll: r } = s,
      n = a(s, w.vertical);
    return (
      (0, le.useEffect)(
        () =>
          j(() => {
            "idle" === n.type && t.scrollPosition.idle && r(t.scrollPosition.get());
          }),
        [t.scrollPosition, n, r],
      ),
      (0, le.useEffect)(
        () =>
          _(window, "resize", () => {
            const e = s.contentRef.current,
              a = Math.trunc(t.scrollPosition.get());
            e && e.scrollTop !== a && (e.scrollTop = a);
          }),
        [s, t.scrollPosition],
      ),
      (0, oe.jsxs)("div", {
        className: pe,
        children: [
          (0, oe.jsx)("div", {
            className: _e,
            children: (0, oe.jsx)("div", {
              className: c(_e, he),
              children: (0, oe.jsx)(i, {
                children: (0, oe.jsxs)(oe.Fragment, {
                  children: [
                    (0, oe.jsx)("div", { className: ge }),
                    e,
                    (0, oe.jsx)("div", { className: ge }),
                  ],
                }),
              }),
            }),
          }),
          (0, oe.jsx)(h, { classNames: { base: fe } }),
        ],
      })
    );
  },
  ve = ({ children: e }) => (0, oe.jsx)(N, { children: (0, oe.jsx)(xe, { children: e }) }),
  Ne = "Body_f2d5199c";
var ye = (0, le.createContext)({
    registerCell: o,
    unregisterCell: o,
    getColumnConfig: () => {},
    getColumnWidth: () => "auto",
  }),
  je = "Cell_55d516a4";
var Ce = "Row_3584476";
var ke = "Table_85be883a",
  we = { limited: "limited", fluid: "fluid" },
  Se = "measure",
  Ie = "apply";
function Be({ children: e, columns: a, className: s = "" }) {
  const t = (0, le.useRef)(null),
    r = (0, le.useRef)(new Map()),
    n = (0, le.useCallback)(() => {
      const e = {};
      return (
        a.forEach(({ id: a, behavior: s }) => {
          s === we.limited && (e[a] = "auto");
        }),
        e
      );
    }, [a]),
    [i, o] = (0, le.useState)(Se),
    [l, m] = (0, le.useState)(n),
    u = (0, le.useCallback)((e) => l[e] ?? "auto", [l]),
    b = z((e, a) => {
      (r.current.has(e) || r.current.set(e, new Set()), r.current.get(e).add(a));
    }),
    p = z((e, a) => {
      r.current.get(e)?.delete(a);
    }),
    _ = (0, le.useCallback)((e) => a.find((a) => a.id === e), [a]);
  return (
    (0, le.useLayoutEffect)(() => {
      (m(n), o(Se));
    }, [e, n]),
    (0, le.useLayoutEffect)(() => {
      i === Se &&
        t.current &&
        (m((e) => {
          const s = { ...e };
          return (
            a.forEach((e) => {
              const { id: a, minWidth: t, maxWidth: n, behavior: i } = e;
              if (i !== we.limited) return;
              const o = r.current.get(a);
              if (!o || 0 === o.size) return void console.warn(`Can't find cells for column ${a}`);
              let c = 0;
              (o.forEach((e) => {
                c = Math.max(c, e.scrollWidth);
              }),
                c > 0 && (s[a] = `${d(t || 0, n || 1 / 0, v(c))}rem`));
            }),
            s
          );
        }),
        o(Ie));
    }, [i, a]),
    (0, oe.jsx)(ye.Provider, {
      value: { registerCell: b, unregisterCell: p, getColumnConfig: _, getColumnWidth: u },
      children: (0, oe.jsx)("div", { ref: t, className: c(ke, s), children: e }),
    })
  );
}
((Be.Body = function ({ children: e, className: a = "" }) {
  return (0, oe.jsx)("div", { className: c(Ne, a), children: e });
}),
  (Be.Row = function ({ children: e, className: a = "" }) {
    return (0, oe.jsx)("div", { className: c(Ce, a), children: e });
  }),
  (Be.Cell = function ({ columnId: e, children: a, className: s = "" }) {
    const {
        registerCell: t,
        unregisterCell: r,
        getColumnConfig: n,
        getColumnWidth: i,
      } = (0, le.useContext)(ye),
      o = n(e),
      l = (0, le.useRef)(null);
    return (
      (0, le.useLayoutEffect)(() => {
        const a = l.current;
        if (a && o.behavior === we.limited) return (t(e, a), () => r(e, a));
      }, [e, o, t, r]),
      (0, oe.jsx)("div", {
        ref: l,
        style: (function () {
          switch (o.behavior) {
            case we.fluid:
              return { flexGrow: 1, flexShrink: 1 };
            case we.limited:
              return { width: i(e) };
            default:
              return {};
          }
        })(),
        className: c(je, s),
        children: a,
      })
    );
  }));
var Te = {
  unitsName: "ComplexNumber_unitsName_1b24306e",
  fraction: "ComplexNumber_fraction_7c23c928",
  base: "ComplexNumber_610185ed",
  integer: "ComplexNumber_integer_61932fde",
  fadeIn: "ComplexNumber_fadeIn_1b24306e",
};
function Pe({ probability: e, unitsName: a }) {
  const {
      integer: s,
      separator: t,
      fraction: r,
    } = ((e) => {
      if (Number.isInteger(e)) return { integer: String(e), separator: "", fraction: "" };
      const a = g.resolve("intl").formatReal("fractional", e),
        s = a.match(/[^0-9]/);
      if (s) {
        const e = s[0],
          t = a.indexOf(e);
        return {
          integer: a.substring(0, t),
          separator: e,
          fraction: a.substring(t + 1).replace(/^|0+$/g, ""),
        };
      }
      return (
        console.warn(`number isn't an integer or contains an unsupported separator ${e}`),
        { integer: String(e), separator: "", fraction: "" }
      );
    })(e),
    n = e % 1 > 0;
  return (0, oe.jsxs)("div", {
    className: c(Te.base, n && Te.base__fraction),
    children: [
      (0, oe.jsxs)("div", { className: Te.integer, children: [s, t] }),
      Boolean(r) && (0, oe.jsx)("span", { className: Te.fraction, children: r }),
      (0, oe.jsx)("div", { className: Te.unitsName, children: a }),
    ],
  });
}
var ze = "Count_6053cdeb";
var Le = {
  base: "Overlay_4754cdca",
  base__big: "Overlay_base__big_354ebcfe",
  fadeIn: "Overlay_fadeIn_3c7155a",
};
var $e = "Badge_5baf6f33";
function Re({ children: e, className: a = "" }) {
  return (0, oe.jsx)("div", { className: c($e, a), children: e });
}
((Re.Count = function ({ count: e, text: a, className: s = "", style: t = {} }) {
  return (0, oe.jsx)("div", {
    className: c(ze, s),
    style: t,
    children: (0, oe.jsx)(L, { text: a, binding: { count: e }, formatWithBrackets: !0 }),
  });
}),
  (Re.Overlay = function ({ reward: e, size: a, className: s = "" }) {
    const { name: t, overlayType: r } = e;
    return (0, oe.jsx)("div", {
      className: c(Le.base, !D.includes(t) && Le[`base__${a}`], s),
      style: { backgroundImage: `url(${V(a, t, r)})` },
    });
  }));
var Oe = "Icon_2beee90a";
function Ae({ icon: e, sizes: a, className: s = "" }) {
  return (0, oe.jsx)("div", {
    className: c(Oe, s),
    style: { backgroundImage: `url(${e})`, width: a.width, height: a.height },
  });
}
var Ee = "PreviewButton_fdc3bedf";
var He = {
  base: "Label_fde44430",
  base__credits: "Label_base__credits_c318c9f1",
  base__gold: "Label_base__gold_e3f8b3ce",
  base__premium_plus: "Label_base__premium_plus_5d5126e1",
  base__freeXP: "Label_base__freeXP_e3f8b3ce",
  base__bptaler: "Label_base__bptaler_e3f8b3ce",
  base__crystal: "Label_base__crystal_34a7d691",
  fadeIn: "Label_fadeIn_e3f8b3ce",
};
var De = {
  base: "Plural_dfe09152",
  base__premium_plus: "Plural_base__premium_plus_3f7ab6cc",
  fadeIn: "Plural_fadeIn_e8c3c4d2",
};
var Fe = "Title_60f02b6b";
function Ge({ children: e, className: a }) {
  return (0, oe.jsx)("div", { className: c(Fe, a), children: e });
}
function Ve({ children: e, className: a, ...s }) {
  return (0, oe.jsx)("div", { className: a, ...s, children: e });
}
((Ge.Label = function ({ children: e, rewardType: a, style: s, className: t }) {
  return (0, oe.jsx)("div", { className: c(He.base, He[`base__${a}`], t), style: s, children: e });
}),
  (Ge.Plural = function ({ text: e, rewardType: a, style: s, className: t }) {
    return (0, oe.jsx)("span", {
      className: c(De.base, De[`base__${a}`], t),
      style: s,
      children: e,
    });
  }),
  (Ve.PreviewButton = function ({ image: e, onClick: a, className: s = "", classNames: t = {} }) {
    const { icon: r, loupe: n } = t;
    return (0, oe.jsx)("div", {
      className: c(Ee, s),
      children: (0, oe.jsx)(M, { icon: { img: e, className: r }, className: n, onClick: a }),
    });
  }),
  (Ve.Title = Ge),
  (Ve.Icon = Ae),
  (Ve.InHangar = Ae),
  (Ve.Badge = Re));
var We = g.resolve("intl");
function qe(e, a) {
  const { texts: s, dynamicTexts: t } = a,
    { name: r, value: n, label: i } = e,
    o = "gold" === r ? "gold" : "integral";
  let c,
    l = i;
  if ((n && r !== W.tmanToken && (l = We.formatNumber(o, Number(n))), r === W.premiumPlus)) {
    const e = Number(n.split(" ").at(-1));
    c = t.rewardsPremiumDay.plural("premiumDay", e);
  }
  return { label: l, plural: c, divider: s.rewardsDivider };
}
function Me({
  text: e,
  rewardType: a,
  fontSize: s,
  params: t = {},
  pluralText: r = "",
  className: n = "",
}) {
  return (0, oe.jsxs)(Ve.Title.Label, {
    className: n,
    rewardType: a,
    style: { fontSize: s },
    children: [
      (0, oe.jsx)(X, { text: e, params: t, upgradeLegacy: !0 }),
      r && (0, oe.jsx)(Ve.Title.Plural, { rewardType: a, text: r, style: { fontSize: s } }),
    ],
  });
}
function Xe({ reward: e, style: a, texts: s, classNames: t = {} }) {
  const { label: r, plural: n, divider: i } = s,
    { base: o, label: c } = t;
  return (0, oe.jsx)(Ve.Title, {
    className: o,
    children:
      Boolean(r) &&
      (0, oe.jsx)(Me, {
        className: c,
        rewardType: e.name,
        text: r,
        pluralText: n,
        params: { divider: i || "" },
        fontSize: a.labelFontSize,
      }),
  });
}
function Je(e, a) {
  if (a === b.Big)
    switch (e) {
      case W.tokens:
      case W.tmanToken:
        return { right: "-7%", bottom: "-12%" };
      default:
        return { right: "0", bottom: "-5rem" };
    }
  return { right: "13%", bottom: "1%" };
}
function Ke(e, a) {
  const { name: s, isRent: t } = e;
  return s === W.vehicles && a === b.Big
    ? "R.images.gui.maps.icons.quests.bonuses.big.vehicles" + (t ? "_rent" : "")
    : s === W.vehicles && a === b.S232x174
      ? q(e, b.S600x450)
      : s === W.customizations && a === b.Big
        ? q({ ...e, id: 0 }, a)
        : q(e, a);
}
var Qe = "small",
  Ue = "medium",
  Ye = "large";
var Ze = {
    images: {
      iconEmpty: "entry_point.lootboxEmpty",
      previewIcon: "common.previewIcon",
      externalLinkSmall: "common.externalLinkSmall",
      background: "infopage.background",
      checkmark: "infopage.checkmark",
      checkmarkLarge: "infopage.checkmarkLarge",
    },
    texts: {
      headerSubtitle: "homeView.subtitle",
      uniqueTankmanText: "singleRewardView.uniqueTankman",
      purchaseButtonText: "common.getButton.lowerCase",
      multiplier: "common.rewards.multiplier",
      lootListLink: "infoPage.header.lootListLink",
      probabilityTitle: "infoPage.header.probability.title",
      probabilityDescription: "infoPage.header.probability.description",
      rewardsTitle: "infoPage.header.rewards.title",
      rewardsDescription: "infoPage.header.rewards.description",
      rewardsDivider: "infoPage.rewards.divider",
      rewardsPercent: "infoPage.rewards.percent",
      singleStep: "reroll.singleStep",
      template: "reroll.template",
      free: "reroll.free",
    },
    sounds: {
      purchaseClick: K.purchaseClick,
      purchaseHover: K.purchaseHover,
      infoPageTabClick: K.infoPageTabClick,
      infoPageTabHover: K.infoPageTabHover,
      switch: K.switch,
      entryHover: K.entryHover,
    },
  },
  ea = {
    dynamicTexts: {
      boxNames: "common.boxCategory.upperCase",
      rewardsPremiumDay: "common.rewards.premiumDay",
      titleGuaranteed: "infoPage.footer.title.guaranteed",
      descriptionGuaranteed: "infoPage.footer.description.guaranteed",
      titleCompensation: "infoPage.footer.title.compensation",
      descriptionCompensation: "infoPage.footer.description.compensation",
      titleAutoOpen: "infoPage.footer.title.autoOpen",
      descriptionAutoOpen: "infoPage.footer.description.autoOpen",
      titleReroll: "infoPage.footer.title.reroll",
      descriptionReroll: "infoPage.footer.description.reroll",
    },
    dynamicImages: { backButton: "common.back_arrow" },
  },
  [aa, sa] = l()(
    ({ observableModel: e }) => {
      const { eventName: a } = e.object().get(),
        s = { root: e.object(), boxes: e.arrayClone("boxes"), eventName: a },
        t = y(
          () =>
            n(s.boxes.get(), (e) => ({
              boxCategory: e.category,
              boxesCountToGuaranteed: e.countToGuaranteed,
              boxesCount: e.count,
            })),
          { equals: f },
        ),
        i = y(
          (e) => {
            const a = r(s.boxes.get(), (a) => a.category === e);
            if (!a) throw new Error(`Box with category ${e} is not found`);
            return a;
          },
          { equals: f },
        ),
        o = y(
          (e) => {
            const a = i(e).slots;
            return a
              ? S(
                  n(a, (e) => ({ probability: e.probability, bonuses: e.bonuses.items })),
                  (e, a) => e.probability - a.probability,
                )
              : [];
          },
          { equals: f },
        ),
        c = y((e) => i(e).guaranteedLimit, { equals: f }),
        l = y((e) => ({ currency: i(e).rerollCurrency, prices: i(e).rerollPrices }), { equals: f }),
        d = y(() => F(Ze, a)),
        m = y(() => G(ea, a));
      return {
        ...s,
        computes: {
          getSlots: o,
          getGuaranteed: c,
          getRerollInfo: l,
          getBox: i,
          tabs: t,
          resources: d,
          dynamicResources: m,
        },
      };
    },
    ({ externalModel: e }) => ({
      showShop: e.createCallbackNoArgs("onShowShop"),
      showVideo: e.createCallbackNoArgs("onShowVideo"),
      showLootList: e.createCallbackNoArgs("onShowLootList"),
      close: e.createCallbackNoArgs("onClose"),
      showPreview: e.createCallback((e) => e, "onPreview"),
      saveCategory: e.createCallback((e) => ({ chosenCategory: e }), "onChosenCategory"),
    }),
  ),
  ta = {
    base: "Card_e28e6c94",
    checkmark: "Card_checkmark_14d3baec",
    base__s180x135: "Card_base__s180x135_f4c22d1c",
    base__s232x174: "Card_base__s232x174_f4c22d1c",
    preview: "Card_preview_58bcc92f",
    previewIcon: "Card_previewIcon_247ad2a8",
    base__big: "Card_base__big_f4c22d1c",
    receivedIcon: "Card_receivedIcon_ca251584",
    tankName: "Card_tankName_f42a7c50",
    count: "Card_count_46864467",
    label: "Card_label_f75f0cef",
    fadeIn: "Card_fadeIn_f4c22d1c",
  },
  ra = { width: "16rem", height: "16rem" },
  na = { width: "36rem", height: "32rem" },
  ia = x(function ({ reward: e, size: a = Qe, className: s = "" }) {
    const { model: t, controls: r } = sa(),
      { saveCategory: n, showPreview: i } = r,
      { eventName: o, chosenCategory: l } = t.root.get(),
      { images: d, texts: m } = t.computes.resources(),
      { dynamicTexts: u } = t.computes.dynamicResources(),
      _ = e.name === p.Vehicles,
      {
        imageSize: h,
        width: f,
        height: g,
        fontSize: x,
      } = (function (e) {
        return $(
          {
            small: { imageSize: b.Big, width: 80, height: 80, fontSize: "14rem" },
            medium: { imageSize: b.Big, width: 80, height: 80, fontSize: "14rem" },
            large: { imageSize: b.S180x135, width: 180, height: 135, fontSize: "18rem" },
          },
          {
            large: {
              small: { imageSize: b.Big, width: 80, height: 80, fontSize: "14rem" },
              medium: { imageSize: b.S180x135, width: 180, height: 135, fontSize: "18rem" },
              large: { imageSize: b.S232x174, width: 232, height: 174, fontSize: "18rem" },
            },
          },
        )[e];
      })(a),
      v = h === b.Big,
      N = v ? d.checkmark : d.checkmarkLarge,
      y = v ? ra : na,
      {
        tooltipId: j,
        tooltipContentId: C,
        overlayType: k,
        isInHangar: w,
        name: S,
        count: I,
        id: B,
        styleID: T,
      } = e;
    return (0, oe.jsx)(Ve, {
      ...P({ contentId: Number(C), args: { tooltipId: j, boxCategory: e.icon, eventName: o } }),
      style: { maxWidth: `${f}rem` },
      className: c(ta.base, ta[`base__${h}`], s),
      children: (0, oe.jsxs)(oe.Fragment, {
        children: [
          (0, oe.jsx)(Ve.Badge, {
            children: (0, oe.jsxs)(oe.Fragment, {
              children: [
                (0, oe.jsx)(Ve.Icon, {
                  className: c(w && ta.receivedIcon),
                  icon: Ke(e, h),
                  sizes: { width: `${f}rem`, height: `${g}rem` },
                }),
                I > 1 &&
                  (0, oe.jsx)(Ve.Badge.Count, {
                    count: e.count,
                    text: m.multiplier,
                    className: ta.count,
                    style: { fontSize: x, ...Je(S, h) },
                  }),
                k && (0, oe.jsx)(Ve.Badge.Overlay, { reward: e, size: h }),
              ],
            }),
          }),
          (0, oe.jsx)(oe.Fragment, {
            children: _
              ? (0, oe.jsx)(ae, {
                  reward: e,
                  className: ta.tankName,
                  style: { nameHeight: x },
                  hasShortName: v,
                })
              : (0, oe.jsx)(Xe, {
                  reward: e,
                  texts: { ...qe(e, { texts: m, dynamicTexts: u }) },
                  style: { labelFontSize: x },
                  classNames: { label: ta.label },
                }),
          }),
          w && (0, oe.jsx)(Ve.InHangar, { className: ta.checkmark, icon: N, sizes: y }),
          E(e) &&
            (0, oe.jsx)(Ve.PreviewButton, {
              image: d.previewIcon,
              onClick: () => {
                (n(l), i({ bonusType: S, bonusId: B || "", styleID: T }));
              },
              className: ta.preview,
              classNames: { icon: ta.previewIcon },
            }),
        ],
      }),
    });
  }),
  oa = "Header_75115423",
  ca = "Header_title_eb04108e",
  la = "Header_description_1b4c29cf";
function da({ title: e, description: a }) {
  return (0, oe.jsxs)("div", {
    className: oa,
    children: [
      (0, oe.jsx)("div", { className: ca, children: e }),
      (0, oe.jsx)("div", { className: la, children: a }),
    ],
  });
}
var ma = "SlotsInfoTable_9f059c18",
  ua = "SlotsInfoTable_withoutBorder_ea29b6f4",
  ba = "SlotsInfoTable_cards_a26ab691",
  pa = "SlotsInfoTable_rewardsCell_6e02ea4c";
function _a(e) {
  switch (e) {
    case 0:
      return Ye;
    case 1:
      return Ue;
    default:
      return Qe;
  }
}
var ha = x(function () {
    const { model: e } = sa(),
      { texts: a } = e.computes.resources(),
      { chosenCategory: s } = e.root.get(),
      t = e.computes.getSlots(s),
      r = $(
        { probability: { min: 148, max: 300 } },
        {
          medium: { probability: { min: 148, max: 300 } },
          large: { probability: { min: 160, max: 300 } },
        },
      ),
      i = (0, le.useMemo)(
        () => [
          {
            id: "probability",
            behavior: we.limited,
            minWidth: r.probability.min,
            maxWidth: r.probability.max,
          },
          { id: "bonuses", behavior: we.fluid },
        ],
        [r],
      );
    return (0, oe.jsxs)(Be, {
      className: ma,
      columns: i,
      children: [
        (0, oe.jsxs)(Be.Row, {
          children: [
            (0, oe.jsx)(Be.Cell, {
              className: ua,
              columnId: i[0].id,
              children: (0, oe.jsx)(da, {
                title: a.probabilityTitle,
                description: a.probabilityDescription,
              }),
            }),
            (0, oe.jsx)(Be.Cell, {
              columnId: i[1].id,
              children: (0, oe.jsx)(da, {
                title: a.rewardsTitle,
                description: a.rewardsDescription,
              }),
            }),
          ],
        }),
        (0, oe.jsx)(Be.Body, {
          children: n(t, ({ probability: e, bonuses: t }, r) =>
            (0, oe.jsxs)(
              Be.Row,
              {
                children: [
                  (0, oe.jsx)(Be.Cell, {
                    className: ua,
                    columnId: i[0].id,
                    children: (0, oe.jsx)(Pe, { probability: e, unitsName: a.rewardsPercent }),
                  }),
                  (0, oe.jsx)(Be.Cell, {
                    className: ba,
                    columnId: i[1].id,
                    children: n(t, (e, a) =>
                      (0, oe.jsx)(
                        ia,
                        { reward: e, size: _a(r), className: pa },
                        `bonus-${r}-${a}-${e.label}`,
                      ),
                    ),
                  }),
                ],
              },
              `slot-${r}-${s}`,
            ),
          ),
        }),
      ],
    });
  }),
  fa = "TextBlock_a2d952f",
  ga = "TextBlock_title_9b6ef3ea",
  xa = "TextBlock_description_edef8256";
function va({ title: e, description: a, className: s }) {
  return (0, oe.jsxs)("div", {
    className: c(fa, s),
    children: [
      (0, oe.jsx)("div", { className: ga, children: e }),
      (0, oe.jsx)("div", { className: xa, children: a }),
    ],
  });
}
var Na = { base: "Column_a795f4a2", fadeIn: "Column_fadeIn_c28ef31" };
var ya = "Step_5952edce",
  ja = "Step_bac31835",
  Ca = "Step_free_6d9e53df",
  ka = "Step_icon_48d4a79d";
var wa = "Steps_20ea4ecc";
var Sa = "InfoFooter_731a9141";
function Ia({ children: e, className: a }) {
  return (0, oe.jsx)("div", { className: c(Sa, a), children: e });
}
((Ia.Column = function ({ title: e, description: a, className: s, children: t }) {
  return (0, oe.jsxs)("div", {
    className: c(Na.base, s),
    children: [(0, oe.jsx)(va, { title: e, description: a, className: Na.textBlock }), t],
  });
}),
  (Ia.Step = function ({ text: e, params: a, value: s, currency: r, freeText: n }) {
    return (0, oe.jsxs)("div", {
      className: ya,
      children: [
        (0, oe.jsx)(t, { className: ja, text: e, params: a }),
        0 === s
          ? (0, oe.jsx)(t, { className: Ca, text: n })
          : (0, oe.jsx)(k, { type: r, reverse: !0, classNames: { icon: ka }, children: s }),
      ],
    });
  }),
  (Ia.Steps = function ({ children: e, className: a }) {
    return (0, oe.jsx)("div", { className: c(wa, a), children: e });
  }));
var Ba = "Footer_d700070c",
  Ta = "Footer_base__withReroll_962c7b74",
  Pa = "Footer_column_3a0edca9",
  za = "Footer_steps_e7a4a785",
  La = "Footer_divider_da83ce0f";
function $a(e, a) {
  return s(e, (e) => a(e.category) > 0);
}
var Ra = x(function ({ className: e = "" }) {
    const { model: a } = sa(),
      s = a.boxes.get(),
      r = a.computes.getGuaranteed,
      { dynamicTexts: n } = a.computes.dynamicResources(),
      { chosenCategory: i, eventName: o } = a.root.get(),
      { prices: l, currency: d } = a.computes.getRerollInfo(i),
      m = se(l.slice(1)),
      { texts: u } = a.computes.resources(),
      b = l.length > 0,
      p = a.computes.getBox(i);
    return (0, oe.jsxs)(Ia, {
      className: c(Ba, b && Ta, e),
      children: [
        $a(s, r) &&
          (0, oe.jsx)(Ia.Column, {
            className: Pa,
            title: n.titleGuaranteed.dynOpt(i),
            description: (0, oe.jsx)(t, {
              text: n.descriptionGuaranteed.dynOpt(i),
              params: { guaranteed: p.guaranteedLimit },
              upgradeLegacy: !0,
            }),
          }),
        (0, oe.jsx)(Ia.Column, {
          className: Pa,
          title: n.titleCompensation.dynOpt(i),
          description: n.descriptionCompensation.dynOpt(i),
        }),
        b &&
          (0, oe.jsx)(Ia.Column, {
            title: n.titleReroll.dynOpt(i),
            description: n.descriptionReroll.dynOpt(i),
            className: Pa,
            children: (0, oe.jsx)(Ia.Steps, {
              className: za,
              children: m.map((e, a) => {
                const s = e.end === e.start,
                  t = s ? u.singleStep : u.template,
                  r = s ? { step: e.end } : { start: e.start, end: e.end };
                return (0, oe.jsxs)(
                  "div",
                  {
                    children: [
                      a > 0 && (0, oe.jsx)(te, { eventName: o, className: La }),
                      (0, oe.jsx)(Ia.Step, {
                        text: t,
                        params: r,
                        value: e.value,
                        currency: d || "",
                        freeText: u.free,
                      }),
                    ],
                  },
                  `${e}_${a}`,
                );
              }),
            }),
          }),
        (0, oe.jsx)(Ia.Column, {
          title: n.titleAutoOpen.dynOpt(i),
          description: n.descriptionAutoOpen.dynOpt(i),
          className: Pa,
        }),
      ],
    });
  }),
  Oa = {
    base: "Icon_8bc757d8",
    image: "Icon_image_1f38c789",
    image__default: "Icon_image__default_4c1d83d1",
    button: "Icon_button_55a8ab20",
    image__hover: "Icon_image__hover_4c1d83d1",
    image__active: "Icon_image__active_3d7dd998",
    fadeIn: "Icon_fadeIn_55a8ab20",
  };
function Aa({ icons: e, className: a = "" }) {
  return (0, oe.jsx)("div", {
    className: c(Oa.base, a),
    children: Object.keys(e).map((a) =>
      (0, oe.jsx)(
        "div",
        { className: c(Oa.image, Oa[`image__${a}`]), style: { backgroundImage: `url(${e[a]})` } },
        a,
      ),
    ),
  });
}
var Ea = "BackButton_c4d05386",
  Ha = "BackButton_label_f633f3f",
  Da = "BackButton_icon_762a8801",
  Fa = g.resolve("strings"),
  Ga = m.toUpperCase(Fa.readOrEmpty("menu.headerButtons.navigation.back")),
  Va = "default",
  Wa = "hover",
  qa = "active";
function Ma({ icons: e, onClick: a, label: s = Ga, className: t = "" }) {
  return (0, oe.jsxs)("div", {
    className: c(Ea, t),
    onClick: a,
    children: [
      (0, oe.jsx)(Aa, { icons: e, className: Da }),
      Boolean(s) && (0, oe.jsx)("div", { className: Ha, children: s }),
    ],
  });
}
var Xa = { dynamicImages: { video: "common.icons.video" } },
  Ja = "VideoButton_border_b049bda3",
  Ka = "VideoButton_d8f69544";
function Qa({ size: e = U.sizes.medium, eventName: a, classNames: s = {}, ...t }) {
  const { dynamicImages: r } = G(Xa, a),
    n = r.video.dyn(ee[e]);
  return (0, oe.jsxs)(U, {
    ...t,
    size: e,
    theme: U.themes.secondary,
    className: c(Ka, t.className),
    children: [(0, oe.jsx)("div", { className: Ja }), (0, oe.jsx)(U.Icon, { src: n })],
  });
}
Qa.sizes = U.sizes;
var Ua = "Header_a98c2191",
  Ya = "Header_divider_11e1a7c4",
  Za = x(function ({ className: e }) {
    const { model: a, controls: s } = sa(),
      { dynamicImages: t } = a.computes.dynamicResources(),
      { hasVideoButton: r } = a.root.get(),
      n = (0, le.useCallback)(
        (e) => ({
          [Va]: t.backButton.dyn(`${e}_${Va}`),
          [Wa]: t.backButton.dyn(`${e}_${Wa}`),
          [qa]: t.backButton.dyn(`${e}_${qa}`),
        }),
        [t],
      ),
      i = $(
        { infoSize: Y.sizes.small, backButtonImages: n("small") },
        {
          medium: { infoSize: Y.sizes.small, backButtonImages: n("medium") },
          large: { infoSize: Y.sizes.medium, backButtonImages: n("large") },
        },
      ),
      o = C(i.backButtonImages, n("upscale"));
    return (0, oe.jsxs)("div", {
      className: c(Ua, e),
      children: [
        (0, oe.jsx)(Ma, { icons: o, onClick: s.close }),
        (0, oe.jsx)(R, { path: "ui.noise", className: Ya, fit: "cover" }),
        r && (0, oe.jsx)(Qa, { eventName: a.eventName, onClick: s.showVideo, size: i.infoSize }),
      ],
    });
  }),
  es = "App_6fc03a61",
  as = "App_wrapper_e455b64c",
  ss = "App_content_22e7247",
  ts = "App_header_174a3623",
  rs = "App_subtitle_536b32fc",
  ns = "App_title_d972c021",
  is = "App_link_2b7594e2",
  os = "App_footer_d81815e6",
  cs = "App_purchaseButton_fb8867b";
var ls = x(function () {
  const { model: e, controls: a } = sa(),
    { images: s, texts: t, sounds: r } = e.computes.resources(),
    { dynamicTexts: n } = e.computes.dynamicResources(),
    i = e.computes.tabs(),
    { hasLootListLink: o, hasShopButton: c, chosenCategory: l } = e.root.get(),
    { eventExpireTime: d } = e.root.get();
  return (
    B(a.close),
    (0, oe.jsxs)(be, {
      className: es,
      style: { backgroundImage: `url(${s.background})` },
      children: [
        (0, oe.jsx)(Za, { className: ts }),
        (0, oe.jsx)(be.Body, {
          className: as,
          children: (0, oe.jsx)(ve, {
            children: (0, oe.jsxs)("div", {
              className: ss,
              children: [
                (0, oe.jsx)(Z, { text: t.headerSubtitle, expireTime: d, className: rs }),
                (0, oe.jsx)(H, { text: n.boxNames.dyn(l), className: ns }),
                (0, oe.jsx)(ha, {}),
                o &&
                  (0, oe.jsx)(ce, {
                    text: t.lootListLink,
                    icon: s.externalLinkSmall,
                    onClick: a.showLootList,
                    className: is,
                  }),
                (0, oe.jsx)(Ra, { className: os }),
              ],
            }),
          }),
        }),
        i.length > 1 &&
          (0, oe.jsx)(be.Switcher, {
            children: (0, oe.jsx)(Q, {
              tabs: i,
              changeTab: a.saveCategory,
              active: l,
              sounds: { switch: r.switch, entryHover: r.entryHover },
              eventName: e.eventName,
            }),
          }),
        c &&
          (0, oe.jsx)(J, {
            text: t.purchaseButtonText,
            image: s.iconEmpty,
            sounds: r,
            onClick: a.showShop,
            className: cs,
          }),
      ],
    })
  );
});
A((0, oe.jsx)(O, { children: (0, oe.jsx)(aa, { children: (0, oe.jsx)(ls, {}) }) }));
