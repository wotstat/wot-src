import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  Ft as s,
  H as t,
  Pt as a,
  R as o,
  V as i,
  pt as r,
  s as c,
  z as n,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { t as d } from "../../chunks/resources.js";
import { i as l } from "../../chunks/getRewardImage.js";
import { i as p, t as m } from "../../chunks/shield.js";
import { t as x } from "../../chunks/divider2.js";
var u = {
    dynamicTexts: {
      boxTitle: "common.boxCategory.lowerCase",
      boxDescription: "boxTooltip.description.text",
      howGet: "boxTooltip.howGet.text",
      guaranteedBoxText: "boxTooltip.guaranteed.text",
    },
  },
  [b, j] = t()(({ observableModel: e }) => {
    const s = e.object().get().eventName;
    return {
      ...{ root: e.object() },
      computes: { dynamicResources: i(() => d(u, s), { equals: a }) },
    };
  }, s),
  h = {
    base: "App_d60200ec",
    icon: "App_icon_370a809b",
    textsBlock: "App_textsBlock_459d87fe",
    title: "App_title_753757ae",
    description: "App_description_8ae6db83",
    guarantyBlock: "App_guarantyBlock_aa4edbb",
    descriptionGuaranteed: "App_descriptionGuaranteed_f4ecd99e",
    divider: "App_divider_e91f50aa",
    fadeIn: "App_fadeIn_0",
  },
  v = e(r(), 1);
var _ = o(function () {
  const { model: e } = j(),
    { boxesCountToGuaranteed: s, boxCategory: t, eventName: a } = e.root.get(),
    { dynamicTexts: o } = e.computes.dynamicResources();
  return (0, v.jsxs)("div", {
    className: h.base,
    children: [
      (0, v.jsx)("div", {
        className: h.icon,
        style: { backgroundImage: `url(${l("s296x222", t)})` },
      }),
      (0, v.jsxs)("div", {
        className: h.textsBlock,
        children: [
          (0, v.jsx)("div", { className: h.title, children: o.boxTitle.dynOpt(t) }),
          (0, v.jsx)("div", { className: h.description, children: o.boxDescription.dynOpt(t) }),
          (0, v.jsx)("div", { className: h.description, children: o.howGet.dynOpt(t) }),
          (0, v.jsx)(x, { className: h.divider, eventName: a }),
          s > 0 &&
            (0, v.jsxs)("div", {
              className: h.guarantyBlock,
              children: [
                (0, v.jsx)(m, { className: h.shield, counts: s, eventName: a, size: p.large }),
                (0, v.jsx)("div", {
                  className: h.descriptionGuaranteed,
                  children: o.guaranteedBoxText.dynOpt(t),
                }),
              ],
            }),
        ],
      }),
    ],
  });
});
n(
  (0, v.jsx)(b, {
    children: (0, v.jsx)(c, { children: (0, v.jsx)(c.Decorator, { children: (0, v.jsx)(_, {}) }) }),
  }),
);
