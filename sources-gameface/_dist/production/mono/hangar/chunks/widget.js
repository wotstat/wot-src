import { r as e } from "./rolldown-runtime.js";
import {
  C as s,
  Fi as t,
  Ka as a,
  Li as o,
  Si as n,
  Ua as r,
  Va as i,
  Wa as c,
  Xa as l,
  Ya as d,
  ao as m,
  cr as p,
  fo as g,
  gr as u,
  hi as _,
  hr as h,
  i as x,
  n as b,
  r as f,
  ro as v,
  t as T,
  xr as N,
} from "./lib.js";
var w = (function (e) {
  return ((e.News = "news"), (e.ShopPromo = "shopPromo"), (e.None = "none"), e);
})({});
(w.News, w.News, w.ShopPromo, Math.floor(Date.now() / 1e3));
var y = {
    getter: u({
      type: w.News,
      description:
        "Watch very interesting video, with very long, very very interesting and meaningful description!",
      isVideo: !0,
      image: "https://pie-webbrg-cdn-stg.wgcdn.co/dcont/fb/image/whats_new_475x230_2.png",
    }),
    controls: () => o(t("onClick", "onClose")),
  },
  [C, j] = h("TeaserModel")(
    ({ observableModel: e }) =>
      e.primitives([
        "type",
        "postCounter",
        "description",
        "text",
        "isVideo",
        "finishTime",
        "image",
      ]),
    ({ externalModel: e }) => ({
      onClick: e.createCallbackNoArgs("onClick"),
      onClose: e.createCallbackNoArgs("onClose"),
    }),
  ),
  k = e(m(), 1),
  W = {
    imageWrapper: "Teaser_imageWrapper_901f1116",
    vignette: "Teaser_vignette_32737740",
    base: "Teaser_a2a96284",
    base__video: "Teaser_base__video_3d4fdb7e",
    contentWrapper: "Teaser_contentWrapper_b44f0d64",
    image: "Teaser_image_41628c29",
    base__newsType: "Teaser_base__newsType_3d4fdb7e",
    base__shopPromoType: "Teaser_base__shopPromoType_3d4fdb7e",
    title: "Teaser_title_f8c387e3",
    counter: "Teaser_counter_6afc9955",
    closeButton: "Teaser_closeButton_c46a88df",
    text: "Teaser_text_8e0a588c",
    bottomContent: "Teaser_bottomContent_eb7878d6",
    description: "Teaser_description_f7e0ddfc",
    extendedText: "Teaser_extendedText_286b5b73",
    countdown: "Teaser_countdown_40e45fc1",
  },
  M = e(_(), 1),
  B = "Teaser:Base",
  E = p(function ({ className: e, classNames: t }) {
    const { model: o, controls: m } = j(),
      p = o.type.get() || w.News,
      u = o.postCounter.get(),
      _ = o.text.get(),
      h = o.description.get(),
      y = o.finishTime.get(),
      C = o.isVideo.get(),
      E = o.image.get(),
      P = N(),
      S = g.resolve("strings");
    const L = (0, k.useCallback)(
        (e) => {
          (e.stopPropagation(), m.onClose());
        },
        [m],
      ),
      [V, $] = (0, k.useState)(null);
    (0, k.useLayoutEffect)(() => {
      let e;
      const s = i(l(y || 0), d());
      if (!y || s <= 0) return void $(null);
      const t = Math.floor(c.seconds(s)),
        o = a(l(y), r(1)) ? f.Extended : f.Long;
      if (($({ duration: t, style: o }), o === f.Extended)) {
        const s = i(l(t + 1), r(1));
        e = setTimeout(() => $((e) => ({ ...e, style: f.Long })), Math.min(s, n));
      }
      return () => {
        e && (clearTimeout(e), (e = void 0));
      };
    }, [y]);
    const [A, I] = (0, k.useState)(null),
      [z, D] = (0, k.useState)(!1);
    return (
      (0, k.useEffect)(() => {
        const e = new Image();
        return (
          (e.src = E),
          (e.onload = () => {
            (I({ path: E, height: e.height, width: e.width }), D(!0));
          }),
          (e.onerror = () => {
            D(!0);
          }),
          () => {
            ((e.src = ""), I(null));
          }
        );
      }, [E]),
      z
        ? (0, M.jsxs)("div", {
            className: v(W.base, W[`base__${p}Type`], C && W.base__video, e),
            onClick: function (e) {
              (P.play("click", { target: B, original: e }), m.onClick());
            },
            onMouseEnter: function (e) {
              P.play("mouse-enter", { target: B, original: e });
            },
            children: [
              (0, M.jsx)("div", {
                className: v(W.contentWrapper, t?.contentWrapper),
                children: (0, M.jsx)("div", {
                  className: v(W.imageWrapper, t?.imageWrapper),
                  children:
                    A &&
                    (0, M.jsx)("div", {
                      className: v(W.image, t?.image),
                      style: {
                        backgroundImage: `url(${A.path})`,
                        height: `${A.height}rem`,
                        width: `${A.width}rem`,
                      },
                    }),
                }),
              }),
              (0, M.jsx)("div", { className: v(W.vignette, t?.vignette) }),
              (0, M.jsxs)("div", {
                className: v(W.contentWrapper, t?.contentWrapper),
                children: [
                  (0, M.jsxs)("div", {
                    className: v(W.title, t?.title),
                    children: [
                      S.readOrEmpty("menu.promo.teaser.title"),
                      Boolean(u) &&
                        u > 0 &&
                        (0, M.jsx)(x, {
                          className: v(W.counter, t?.counter),
                          value: u,
                          size: "small",
                        }),
                    ],
                  }),
                  (0, M.jsx)(T, {
                    type: "close",
                    side: "right",
                    classNames: { base: v(W.closeButton, t?.closeButton) },
                    onClick: L,
                    caption: "",
                  }),
                  _ && (0, M.jsx)("div", { className: v(W.text, t?.text), children: _ }),
                  (h || V) &&
                    (0, M.jsxs)("div", {
                      className: W.bottomContent,
                      children: [
                        h &&
                          (0, M.jsx)("div", {
                            className: v(W.description, t?.description),
                            children: (0, M.jsx)(s, {
                              classMix: W.extendedText,
                              text: h,
                              isTruncationAvailable: !0,
                            }),
                          }),
                        V && (0, M.jsx)(b, { className: v(W.countdown, t?.countdown), ...V }),
                      ],
                    }),
                ],
              }),
            ],
          })
        : null
    );
  });
function P({ className: e, classNames: s, ...t }) {
  return (0, M.jsx)(C, {
    ...t,
    mode: "real",
    mocks: y,
    children: (0, M.jsx)(E, { className: e, classNames: s }),
  });
}
export { P as default };
