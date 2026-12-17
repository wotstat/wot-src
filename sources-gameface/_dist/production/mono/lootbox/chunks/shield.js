import { r as e } from "./rolldown-runtime.js";
import { Gt as a, Kt as s, d as i, f as n, pt as t } from "./lib.js";
import { r } from "./resources.js";
s();
var o = e(t()),
  l = {
    ENTRY_POINT: {
      icon: { emptyIconBrightness: 0.4, boxesIconBrightness: 0.4 },
      shine: { opacity: { initial: 1, hover: 1 } },
    },
    HOME_VIEW: {
      hasIdle: !0,
      vignette: {
        isEnabled: !0,
        opacity: 0.4,
        backgroundImage:
          "linear-gradient(0deg, #000 0%, transparent 20%, transparent 80%, #000 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.5) 0%, transparent 30%, transparent 100%)",
      },
      hoverZone: { width: "38%", height: "39%", horizontalOffset: "30.8%", verticalOffset: "39%" },
      backgroundColor: "#111",
    },
    COMMON: {
      guaranteed: {
        accent: 5,
        visibleAt: 10,
        highlight: { color: "rgba(255, 228, 192, 1)", shadow: "rgba(255, 228, 192, 0.4)" },
      },
      hasPanelShadow: !1,
    },
  },
  c = {
    DEFAULT_CONFIG: l,
    anniversaryCN: {
      ENTRY_POINT: { icon: { emptyIconBrightness: 0.2 } },
      HOME_VIEW: { hasIdle: !1 },
      COMMON: { guaranteed: { visibleAt: 5 } },
    },
    newYearPremium: {
      ENTRY_POINT: {
        icon: { emptyIconBrightness: 0.3, boxesIconBrightness: 0.3 },
        shine: { opacity: { initial: 0.4, hover: 0.8 } },
      },
      HOME_VIEW: { vignette: { isEnabled: !0, opacity: 0.8 } },
      COMMON: {
        guaranteed: {
          accent: 5,
          visibleAt: 0,
          highlight: { color: "rgba(164, 236, 241, 1)", shadow: "rgba(164, 236, 241, 0.4)" },
        },
        hasPanelShadow: !0,
      },
    },
  },
  h = (e, a) => {
    const s = (e, a) => {
      const i = { ...e };
      for (const n in i)
        a &&
          n in a &&
          ("object" == typeof i[n] ? (i[n] = s(i[n], a[n] ?? i[n])) : (i[n] = a[n] ?? i[n]));
      return i;
    };
    return s(e, a);
  };
function g(e, a) {
  const s = c[n(e)],
    i = s?.COMMON ? h(l.COMMON, s.COMMON) : l.COMMON;
  if (!a) return i;
  const t = s ? h(l[a], s[a]) : l[a],
    r = Object.keys(t).filter((e) => e in i);
  if (r.length > 0)
    throw new Error(
      `[getConfig] Name conflict in "${e}.${String(a)}": keys [${r.join(", ")}] exist in both componentConfig and commonConfig.`,
    );
  return { ...t, ...i };
}
var d = {
    base: "Number_cf3a5bc4",
    "base__size-large": "Number_base__size-large_bbebea6f",
    media: "Number_media_2d3c9ebe",
    count: "Number_count_c8e4bb3b",
    base__highlight: "Number_base__highlight_17ab79b6",
    glow: "Number_glow_87d55301",
    fadeIn: "Number_fadeIn_17ab79b6",
  },
  m = { small: "small", large: "large" };
function u({
  assets: e,
  counts: s,
  size: n = m.small,
  className: t = "",
  highlight: r = { enabled: !1, color: "", shadow: "" },
}) {
  const { icons: l, videos: c } = e;
  return (0, o.jsxs)("div", {
    className: a(d.base, d[`base__size-${n}`], r.enabled && d.base__highlight, t),
    style: { "--guaranteed-highlight-color": r.color, "--guaranteed-highlight-shadow": r.shadow },
    children: [
      r.enabled
        ? (0, o.jsx)("div", {
            className: d.media,
            children: (0, o.jsx)(i, { loop: !0, autoplay: !0, className: d.glow, src: c.glow }),
          })
        : (0, o.jsx)("div", {
            className: d.media,
            style: { backgroundImage: `url(${l.default})` },
          }),
      (0, o.jsx)("div", { className: d.count, children: s }),
    ],
  });
}
var b = "Icon_2beee90a",
  _ = (e) => ("number" == typeof e ? `${e}rem` : e);
function N({ src: e, size: s, className: i }) {
  return (0, o.jsx)("div", {
    className: a(b, i),
    style: { backgroundImage: `url(${e})`, ...(s && { width: _(s.width), height: _(s.height) }) },
  });
}
var f = "Highlight_c2944c51",
  v = "Highlight_base__highlight_68b0083b";
var w = "Title_1dcff219",
  I = "Title_wrapper_5727057f";
function O({ children: e, className: s, ...i }) {
  return (0, o.jsx)("div", {
    ...i,
    className: a(w, s),
    children: (0, o.jsx)("div", { className: I, children: e }),
  });
}
((O.Info = ({ size: e, ...a }) => (0, o.jsx)(N, { size: { width: 24, height: 24 }, ...a })),
  (O.Highlight = function ({ text: e, color: s, highlight: i, className: n }) {
    return (0, o.jsx)("div", {
      className: a(f, i && v, n),
      style: { "--guaranteed-highlight-color": s },
      children: e,
    });
  }));
var p = {
  images: { guaranteedIconS: "common.shield.shieldS", guaranteedIconM: "common.shield.shieldM" },
  videos: { guaranteedGlowS: "common.shield.glowS", guaranteedGlowM: "common.shield.glowM" },
};
function M({ counts: e, size: a = m.small, eventName: s, className: i }) {
  const n = (function (e, a) {
      const { images: s, videos: i } = r(p, e);
      switch (a) {
        case m.small:
          return { icons: { default: s.guaranteedIconS }, videos: { glow: i.guaranteedGlowS } };
        case m.large:
          return { icons: { default: s.guaranteedIconM }, videos: { glow: i.guaranteedGlowM } };
      }
    })(s, a),
    { guaranteed: t } = g(s);
  return (0, o.jsx)(u, {
    className: i,
    highlight: { enabled: e <= t.accent, ...t.highlight },
    counts: e,
    size: a,
    assets: n,
  });
}
export { g as a, m as i, O as n, N as r, M as t };
