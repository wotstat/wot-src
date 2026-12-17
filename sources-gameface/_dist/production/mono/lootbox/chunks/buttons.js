import { r as e } from "./rolldown-runtime.js";
import {
  C as a,
  Dt as s,
  Ft as t,
  Gt as n,
  I as o,
  J as r,
  Kt as i,
  Mt as c,
  Qt as d,
  Tt as _,
  it as l,
  m,
  p as b,
  pt as u,
  q as h,
  ut as x,
  wt as v,
  zt as g,
} from "./lib.js";
import { t as f } from "./resources.js";
import { i as I } from "./getRewardImage.js";
import { a as N, t as j } from "./shield.js";
var y = "TimerSubtitle_452d1eee",
  C = e(u());
function z({ text: e, expireTime: s, className: t = "" }) {
  return (0, C.jsx)(a, {
    text: e,
    params: {
      time: (0, C.jsx)(b, {
        start: s,
        size: x({ timerSize: m.x16x16 }, { large: { timerSize: m.x24x24 } }).timerSize,
      }),
    },
    className: n(y, t),
    upgradeLegacy: !0,
  });
}
var p = e(i()),
  T = (0, p.createContext)(void 0);
function S() {
  const e = (0, p.useContext)(T);
  if (!e)
    throw new Error(
      "useTabsContext must be used within a features/lootbox/components/base/tabs component",
    );
  return e;
}
function w({ hover: e, children: a }) {
  const s = (0, p.useMemo)(() => ({ hover: e }), [e]);
  return (0, C.jsx)(T.Provider, { value: s, children: a });
}
var $ = "active",
  B = "default";
function M(e, a, s) {
  return e === a && s === B;
}
var k = {
  base: "Item_d5f6510",
  base__hovered: "Item_base__hovered_1f88919",
  highlightBorder: "Item_highlightBorder_eb865a30",
  base__active: "Item_base__active_5f6fcc69",
  fadeIn: "Item_fadeIn_5f6fcc69",
};
var O = {
  base: "Tab_88e35585",
  content: "Tab_content_bbd535af",
  base__hovered: "Tab_base__hovered_0",
  base__active: "Tab_base__active_0",
  fadeIn: "Tab_fadeIn_0",
};
var R = "Tabs_641e4c77";
function E({ className: e = "", children: a }) {
  const [s, t] = (0, p.useState)("");
  return (0, C.jsx)(w, {
    hover: { id: s, setId: t },
    children: (0, C.jsx)("div", { className: n(R, e), children: a }),
  });
}
((E.Tab = function ({ id: e, state: a, children: s, className: t = "" }) {
  const { hover: o } = S(),
    r = M(e, o.id, a);
  return (0, C.jsx)("div", {
    className: n(O.base, O[`base__${a}`], r && O.base__hovered, t),
    children: (0, C.jsx)("div", { className: O.content, children: s }),
  });
}),
  (E.Item = function ({ id: e, onClick: a, state: s, children: t, className: o }) {
    const { hover: r } = S(),
      i = M(e, r.id, s);
    return (0, C.jsxs)("div", {
      onMouseOver: () => r.setId(e),
      onMouseOut: () => r.setId(""),
      onClick: () => {
        s === B && a();
      },
      onMouseEnter: () => {
        s === B && g.highlight();
      },
      className: n(k.base, k[`base__${s}`], i && k.base__hovered, o),
      children: [t, (0, C.jsx)("div", { className: k.highlightBorder })],
    });
  }),
  (E.Tooltip = function ({ children: e, boxCategory: a, eventName: s, className: t }) {
    return (0, C.jsx)("div", {
      ...h({
        contentId: d.resolve("views").read((e) => e.mono.lootbox.tooltips.box_tooltip("resId")),
        args: { boxCategory: a, eventName: s },
      }),
      className: t,
      children: e,
    });
  }));
var G = "Content_3c377b29",
  A = "Content_image_2c141c73",
  P = "Content_base__hover_da09528a",
  W = "Content_base__empty_da09528a",
  D = "Content_base__hoverEmpty_da09528a",
  q = "Content_counter_72b84fc8",
  F = "empty",
  J = "hover",
  K = "hoverEmpty",
  L = "default";
function Q({ count: e, category: a, id: s, tabState: t }) {
  const { hover: o } = S(),
    r = (function (e, a) {
      return 0 === e ? (a ? K : F) : a ? J : L;
    })(e, M(s, o.id, t));
  return (0, C.jsxs)("div", {
    className: n(G, r === F && W, r === K && D, r === J && P),
    children: [
      (0, C.jsx)("div", { className: A, style: { backgroundImage: `url(${I("s180x135", a)})` } }),
      (0, C.jsx)("div", { className: q, children: `×${e}` }),
    ],
  });
}
function U({ counts: e, category: a, eventName: s, className: t = "" }) {
  return (0, C.jsx)("div", {
    ...h({
      contentId: d
        .resolve("views")
        .read((e) => e.mono.lootbox.tooltips.guaranteed_reward_info("resId")),
      args: { category: a, eventName: s },
    }),
    className: t,
    children: (0, C.jsx)(j, { counts: e, eventName: s }),
  });
}
var H = "BoxSwitch_30f3e1e",
  V = "BoxSwitch_guaranteed_fe8232ed";
function X({
  tabs: e,
  sounds: a,
  changeTab: o = t,
  active: i = "",
  className: d = "",
  eventName: m,
}) {
  const { guaranteed: b } = N(m),
    u = r(300, !0);
  function h(e) {
    u.call(() => {
      (g.sound(a.switch), o(e));
    });
  }
  function x(a) {
    const s = e.length;
    if (0 === s) return;
    const t = v(e, (e) => e.boxCategory === i) ?? 0,
      n = Math.min(Math.max(t + a, 0), s - 1),
      o = _(e, n);
    o && o.boxCategory !== i && h(o.boxCategory);
  }
  return (
    l(c.ARROW_UP, () => x(-1)),
    l(c.ARROW_DOWN, () => x(1)),
    (0, C.jsx)(E, {
      className: n(H, d),
      children: s(e, (e, a) => {
        const s = `${a}_${e.boxCategory}`,
          t = (function (e, a) {
            return 1 == (e === a) ? $ : B;
          })(e.boxCategory, i),
          n = e.boxesCountToGuaranteed > 0 && e.boxesCountToGuaranteed <= b.visibleAt;
        return (0, C.jsxs)(
          E.Item,
          {
            id: s,
            onClick: () => h(e.boxCategory),
            state: t,
            children: [
              (0, C.jsx)(
                E.Tooltip,
                {
                  boxCategory: e.boxCategory,
                  eventName: m,
                  children: (0, C.jsx)(E.Tab, {
                    id: s,
                    state: t,
                    children: (0, C.jsx)(Q, {
                      count: e.boxesCount,
                      category: e.boxCategory,
                      id: s,
                      tabState: t,
                    }),
                  }),
                },
                e.boxCategory,
              ),
              n &&
                (0, C.jsx)(U, {
                  counts: e.boxesCountToGuaranteed,
                  category: e.boxCategory,
                  eventName: m,
                  className: V,
                }),
            ],
          },
          s,
        );
      }),
    })
  );
}
var Y = (0, p.createContext)({});
function Z({ size: e, children: a }) {
  return (0, C.jsx)(Y.Provider, { value: { size: e }, children: a });
}
var ee = {
  base: "Icon_2beee90a",
  base__extraSmall: "Icon_base__extraSmall_3009d6b5",
  base__small: "Icon_base__small_55a8ab20",
  base__medium: "Icon_base__medium_690e26b6",
  base__large: "Icon_base__large_7541b2cf",
  "base__rightIndent-extraSmall": "Icon_base__rightIndent-extraSmall_65a294f2",
  "base__rightIndent-small": "Icon_base__rightIndent-small_f3e30758",
  "base__rightIndent-medium": "Icon_base__rightIndent-medium_14b2daf7",
  "base__rightIndent-large": "Icon_base__rightIndent-large_c2aa818c",
  fadeIn: "Icon_fadeIn_55a8ab20",
};
function ae({ size: e, children: a, ...s }) {
  return (0, C.jsx)(Z, { size: e, children: (0, C.jsx)(o, { size: e, ...s, children: a }) });
}
((ae.sizes = o.sizes),
  (ae.themes = o.themes),
  (ae.Icon = function ({ src: e, rightIndent: a, className: s }) {
    const { size: t } = p.useContext(Y);
    return (0, C.jsx)("div", {
      className: n(ee.base, ee[`base__${t}`], a && ee[`base__rightIndent-${t}`], s),
      style: { backgroundImage: `url(${e})` },
    });
  }));
var se = {
    [ae.sizes.extraSmall]: "s16x16",
    [ae.sizes.small]: "s24x24",
    [ae.sizes.medium]: "s24x24",
    [ae.sizes.large]: "s32x32",
  },
  te = { dynamicImages: { info: "common.icons.info" } },
  ne = "InfoButton_border_f3a2eae1",
  oe = "InfoButton_18ad87d1",
  re = "InfoButton_label_dd715eb9";
function ie({ size: e = ae.sizes.small, label: a, eventName: s, classNames: t = {}, ...o }) {
  const { dynamicImages: r } = f(te, s),
    i = r.info.dyn(se[e]);
  return (0, C.jsxs)(ae, {
    ...o,
    size: e,
    theme: ae.themes.secondary,
    className: n(oe, o.className),
    children: [
      (0, C.jsx)("div", { className: ne }),
      (0, C.jsx)(ae.Icon, { src: i, rightIndent: !0 }),
      (0, C.jsx)("div", { className: re, children: a }),
    ],
  });
}
ie.sizes = ae.sizes;
var ce = { dynamicImages: { stats: "common.icons.stats" } };
function de({ size: e = ae.sizes.small, label: a, eventName: s, classNames: t = {}, ...n }) {
  const { dynamicImages: o } = f(ce, s),
    r = o.stats.dyn(se[e]);
  return (0, C.jsxs)(ae, {
    ...n,
    size: e,
    theme: ae.themes.secondary,
    className: n.className,
    children: [(0, C.jsx)(ae.Icon, { src: r, rightIndent: !0 }), a],
  });
}
de.sizes = ae.sizes;
export { X as a, ae as i, ie as n, z as o, se as r, de as t };
