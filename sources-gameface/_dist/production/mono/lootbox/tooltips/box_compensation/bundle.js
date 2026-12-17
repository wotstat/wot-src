import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  Ft as s,
  Gt as o,
  H as t,
  Kt as i,
  Pt as n,
  R as a,
  V as c,
  pt as r,
  s as d,
  z as l,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { r as m, t as x } from "../../chunks/resources.js";
import { i as u } from "../../chunks/getRewardImage.js";
import { i as p, t as f } from "../../chunks/shield.js";
import { t as j } from "../../chunks/divider2.js";
i();
var h = {
    images: { compensationIcon: "common.icons.compensation.s36x36" },
    texts: { notification: "tooltip.compensation.notification" },
  },
  v = {
    dynamicTexts: {
      boxTitle: "common.boxCategory.lowerCase",
      boxDescription: "boxTooltip.description.text",
      howGet: "boxTooltip.howGet.text",
      guaranteedBoxText: "boxTooltip.guaranteed.text",
    },
  },
  [b, N] = t()(({ observableModel: e }) => {
    const s = { root: e.object() },
      { eventName: o } = s.root.get(),
      t = c(() => m(h, o), { equals: n }),
      i = c(() => x(v, o), { equals: n });
    return { ...s, computes: { resources: t, dynamicResources: i } };
  }, s),
  g = "Icon_6c79e3e6",
  _ = e(r(), 1);
function I({ src: e }) {
  return (0, _.jsx)("div", { className: g, style: { backgroundImage: `url(${e})` } });
}
var T = "Description_9414e750";
function y({ children: e, className: s }) {
  return (0, _.jsx)("div", { className: o(T, s), children: e });
}
var D = "Heading_f7efc3ba";
var k = "Info_bc45ff6f",
  w = "Info_image_becb520f",
  G = "Info_text_49672a8d";
var B = {
  description: "Tooltip_description_94cd0a81",
  divider: "Tooltip_divider_e05cf029",
  fadeIn: "Tooltip_fadeIn_648bdb8d",
};
function C({ children: e, className: s }) {
  return (0, _.jsx)("div", { className: o(B.base, s), children: e });
}
((C.Heading = function ({ children: e, className: s }) {
  return (0, _.jsx)("div", { className: o(D, s), children: e });
}),
  (C.Description = ({ className: e, ...s }) =>
    (0, _.jsx)(y, { ...s, className: o(B.description, e), children: s.children })),
  (C.Info = function ({ icon: e, text: s, className: t }) {
    return (0, _.jsxs)("div", {
      className: o(k, t),
      children: [
        (0, _.jsx)("div", { className: w, children: e }),
        (0, _.jsx)("div", { className: G, children: s }),
      ],
    });
  }),
  (C.Divider = ({ className: e, ...s }) => (0, _.jsx)(j, { ...s, className: o(B.divider, e) })));
var H = "Box_mainArt_ffe0e197",
  O = "Box_shield_6c5351b6",
  R = a(function ({ className: e }) {
    const { model: s } = N(),
      { images: o, texts: t } = s.computes.resources(),
      { dynamicTexts: i } = s.computes.dynamicResources(),
      { boxesCountToGuaranteed: n, boxCategory: a, eventName: c } = s.root.get();
    return (0, _.jsxs)(C, {
      className: e,
      children: [
        (0, _.jsx)("div", { className: H, style: { backgroundImage: `url(${u("s296x222", a)})` } }),
        (0, _.jsx)(C.Heading, { children: i.boxTitle.dynOpt(a) }),
        (0, _.jsx)(C.Description, { children: i.boxDescription.dynOpt(a) }),
        (0, _.jsx)(C.Description, { children: i.howGet.dynOpt(a) }),
        (0, _.jsx)(C.Divider, { eventName: c }),
        (0, _.jsx)(C.Info, {
          icon: (0, _.jsx)(f, { className: O, counts: n, eventName: c, size: p.large }),
          text: i.guaranteedBoxText.dynOpt(a),
        }),
        (0, _.jsx)(C.Divider, { eventName: c }),
        (0, _.jsx)(C.Info, {
          icon: (0, _.jsx)(I, { src: o.compensationIcon }),
          text: t.notification,
        }),
      ],
    });
  }),
  A = "App_76b0d555",
  q = "App_content_459d87fe";
function z() {
  return (0, _.jsx)("div", { className: A, children: (0, _.jsx)(R, { className: q }) });
}
l(
  (0, _.jsx)(b, {
    children: (0, _.jsx)(d, { children: (0, _.jsx)(d.Decorator, { children: (0, _.jsx)(z, {}) }) }),
  }),
);
