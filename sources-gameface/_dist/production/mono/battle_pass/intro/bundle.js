import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $r as s,
  Er as t,
  Fn as a,
  Fr as n,
  Jn as r,
  Ln as l,
  Rr as o,
  Xn as i,
  Xr as d,
  Yn as c,
  Yr as _,
  Zn as u,
  _n as m,
  ci as b,
  cn as p,
  di as f,
  fn as h,
  gn as C,
  in as v,
  ir as x,
  oi as j,
  on as g,
  pn as k,
  rn as S,
  sn as N,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { h as w } from "../chunks/vendor.js";
var y = e(b(), 1),
  I = "Bullets_212d5391",
  E = "Bullets_bullet_ba77929c",
  W = "Bullets_bullet__active_abbe1a09",
  B = c();
function O({ count: e, current: s, className: t }) {
  return (0, B.jsx)("div", {
    className: j(I, t),
    children: x(e, (e) => (0, B.jsx)("div", { className: j(E, e + 1 === s && W) }, e)),
  });
}
var $ = {
    base: "Slider_ada98126",
    trackWrapper: "Slider_trackWrapper_5523de93",
    track: "Slider_track_58cb30a5",
    slide: "Slider_slide_d2a68aac",
    slide__active: "Slider_slide__active_b616c59f",
    fadeInWithScale: "Slider_fadeInWithScale_263edf46",
    slideUp: "Slider_slideUp_263edf46",
    blink: "Slider_blink_263edf46",
    scale: "Slider_scale_263edf46",
    rotate: "Slider_rotate_263edf46",
    windowIn: "Slider_windowIn_263edf46",
    fadeOut: "Slider_fadeOut_263edf46",
    fadeIn: "Slider_fadeIn_263edf46",
  },
  L = ({ children: e, currentSlide: s }) => {
    const t = (0, y.useRef)(null),
      { breakpoint: a } = r(),
      n = a.weight < u.medium.weight,
      l = e,
      [o, i] = (0, y.useState)(0),
      d = () => {
        if (!t.current) return;
        const e = viewEnv.getScale();
        i(t.current.offsetWidth / e);
      };
    return (
      (0, y.useLayoutEffect)(() => {
        d();
      }, []),
      (0, y.useEffect)(
        () => (
          window.addEventListener("resize", d),
          () => {
            window.removeEventListener("resize", d);
          }
        ),
        [],
      ),
      (0, B.jsx)("div", {
        className: j($.base, n && $.base__large),
        children: (0, B.jsx)("div", {
          className: $.trackWrapper,
          ref: t,
          children: (0, B.jsx)("div", {
            className: $.track,
            style: { transform: `translateX(-${o * (s - 1)}rem)` },
            children: l.map((e, t) =>
              (0, B.jsx)(
                "div",
                {
                  className: j($.slide, n && $.slide__large, t + 1 === s && $.slide__active),
                  style: { width: `${o}rem` },
                  children: e,
                },
                `slide-${t}`,
              ),
            ),
          }),
        }),
      })
    );
  },
  D = "DescriptioBlock_cd7c382c",
  F = "DescriptioBlock_icon_be43f59b",
  M = "DescriptioBlock_title_62eb5c5",
  P = "DescriptioBlock_description_2e359fe8",
  U = ({ icon: e, title: t, descr: a }) => {
    const n = (0, y.useCallback)((e) => {
      e.stopPropagation();
    }, []);
    return (0, B.jsxs)("div", {
      className: D,
      onClick: n,
      children: [
        (0, B.jsx)("div", { className: F, style: { backgroundImage: `url(${e})` } }),
        (0, B.jsx)("div", { className: M, children: t }),
        (0, B.jsx)("div", { className: P, children: a && s(a) }),
      ],
    });
  },
  z = {
    base: "Content_90bca771",
    bg: "Content_bg_3c3188a8",
    shadow: "Content_shadow_7e9b4ef",
    content: "Content_77ec8abc",
    sliderControl: "Content_sliderControl_d45c0238",
    sliderControl__prev: "Content_sliderControl__prev_964ca0e4",
    sliderControl__next: "Content_sliderControl__next_30dcc216",
    next: "Content_next_f3b98def",
    prev: "Content_prev_b66800aa",
    bottomContainer: "Content_bottomContainer_ccf84a96",
    buttonWrapper: "Content_buttonWrapper_a1158cfa",
    actionButton: "Content_actionButton_76948240",
    closeButton: "Content_closeButton_b94862e0",
    fadeInWithScale: "Content_fadeInWithScale_da09528a",
    slideUp: "Content_slideUp_da09528a",
    blink: "Content_blink_da09528a",
    scale: "Content_scale_da09528a",
    rotate: "Content_rotate_da09528a",
    windowIn: "Content_windowIn_da09528a",
    fadeOut: "Content_fadeOut_da09528a",
    fadeIn: "Content_fadeIn_da09528a",
  },
  X = f.resolve("images"),
  A = f.resolve("strings"),
  T = ({ slides: e, onClose: s }) => {
    const [t, a] = (0, y.useState)(1),
      o = 1 === t,
      c = t === e.length,
      _ = e.length <= 1,
      { breakpoint: u } = r(),
      m = u.height <= i.Small ? g.small : g.medium,
      b = X.readOrEmpty("battlePass.backgrounds.common", "silent"),
      f = (0, y.useCallback)(
        function () {
          o || (a(t - 1), d.sound(R.sounds.play()), d.sound(R.sounds.bp_glide_01()));
        },
        [o, t],
      ),
      h = (0, y.useCallback)(
        function () {
          c || (a(t + 1), d.sound(R.sounds.play()), d.sound(R.sounds.bp_glide_01()));
        },
        [c, t],
      ),
      C = () => d.sound(R.sounds.highlight());
    return (
      l(n.ARROW_LEFT, f),
      l(n.ARROW_RIGHT, h),
      (0, B.jsxs)("div", {
        className: z.base,
        style: { backgroundImage: `url(${b})` },
        children: [
          (0, B.jsxs)(B.Fragment, {
            children: [
              (0, B.jsx)("div", { className: z.bg, style: { backgroundImage: `url(${b})` } }),
              (0, B.jsx)("div", { className: z.shadow }),
            ],
          }),
          (0, B.jsx)(p, { onClose: s, className: z.closeButton }),
          (0, B.jsxs)("div", {
            className: z.content,
            children: [
              !_ &&
                (0, B.jsx)(v, {
                  theme: N.secondary,
                  onClick: f,
                  onMouseEnter: C,
                  className: j(z.sliderControl, z.sliderControl__prev),
                  disabled: o,
                  children: (0, B.jsx)("div", { className: z.prev }),
                }),
              !_ &&
                (0, B.jsx)(v, {
                  theme: N.secondary,
                  onClick: h,
                  onMouseEnter: C,
                  className: j(z.sliderControl, z.sliderControl__next),
                  disabled: c,
                  children: (0, B.jsx)("div", { className: z.next }),
                }),
              (0, B.jsx)(L, {
                currentSlide: t,
                children: e.map((e, s) =>
                  (0, B.jsx)(
                    U,
                    {
                      icon: X.readOrEmpty(`battlePass.intro.${e}`),
                      title: A.readOrEmpty(`battle_pass.intro.${e}.title`),
                      descr: A.readOrEmpty(`battle_pass.intro.${e}.text`),
                    },
                    s,
                  ),
                ),
              }),
              (0, B.jsxs)("div", {
                className: z.bottomContainer,
                children: [
                  (0, B.jsx)("div", {
                    className: z.buttonWrapper,
                    children: (0, B.jsx)(v, {
                      theme: N.primary,
                      size: m,
                      className: z.actionButton,
                      onClick: c ? s : h,
                      children: c
                        ? A.readOrEmpty("battle_pass.intro.affirmative.button")
                        : A.readOrEmpty("battle_pass.intro.next.button"),
                    }),
                  }),
                  (0, B.jsx)(O, { count: e.length, current: t, className: z.bullets }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  },
  [Y, q] = m()(
    ({ observableModel: e }) => {
      const s = { root: e.object(), slides: e.array("slides") },
        a = C(() => t(s.slides.get(), (e) => e), { equals: o });
      return { ...s, computes: { getSlides: a } };
    },
    ({ externalModel: e }) => ({}),
  ),
  G = w(() => {
    const { model: e } = q(),
      s = e.computes.getSlides();
    return (a(() => _.close()), (0, B.jsx)(T, { slides: s, onClose: _.close }));
  });
h(
  new k()
    .add(S)
    .addWithProps(Y, {})
    .render((0, B.jsx)(G, {})),
);
