import { r as e } from "./rolldown-runtime.js";
import {
  $ as t,
  C as a,
  Gt as s,
  I as n,
  K as r,
  Kt as i,
  M as o,
  Mt as c,
  N as l,
  P as d,
  Qt as u,
  Vt as m,
  Wt as f,
  X as p,
  Y as _,
  Z as g,
  _ as h,
  a as v,
  at as y,
  d as x,
  h as b,
  nt as w,
  ot as N,
  pt as j,
  q as C,
  rt as k,
  u as B,
  ut as S,
  yt as E,
  zt as I,
} from "./lib.js";
import { o as O, s as z } from "./utils.js";
import { c as T, r as P, s as V } from "./resources.js";
import { a as L, n as $, r as A, t as D } from "./getRewardImage.js";
import { n as W, t as F } from "./sounds.js";
import { r as M } from "./shield.js";
import { t as H } from "./vehicle_info.js";
import { c as K, i as q, n as G, o as Q, s as J, t as U } from "./use_video_loaded.js";
import { i as X, n as Y, r as Z, t as ee } from "./vendor.js";
var te = e(i()),
  ae = (e) => {
    const t = (0, te.useContext)(e);
    if (null === t)
      throw new Error(
        "useAnimationApi was called in component, which is not wrapped in MultipleAwardProvider",
      );
    return t;
  };
function se(e) {
  return () => {
    const { steps: t, autoStart: a = !0 } = e,
      s = (0, te.useRef)(0),
      n = (0, te.useRef)(null),
      r = (0, te.useRef)("idle"),
      i = N(),
      o = _(),
      c = g(),
      l = (0, te.useMemo)(() => {
        const e = () => {
          const a = t[s.current];
          if (!a) return ((r.current = "end"), void i.trigger("end"));
          const c = t[s.current - 1],
            l = (c && !c.pauseNextSteps && c.duration) || 0,
            d = (a.delay || 0) + l;
          (o.run(() => {
            const a = t[s.current];
            if (n.current) {
              if (a) {
                if ((n.current.classList.add(a.name), i.trigger("change", a), a.pauseNextSteps))
                  return ((r.current = "paused"), i.trigger("pause"), void s.current++);
                (s.current++, e());
              }
            } else
              console.error(
                `${a?.name ?? "unknown"} step don't know on what rootRef it should be set`,
              );
          }, d),
            (r.current = "running"));
        };
        return {
          rootRef: n,
          steps: t,
          events: { on: i.on, off: i.off },
          start: () => {
            (e(), i.trigger("start"));
          },
          resume: () => {
            "paused" === r.current
              ? (e(), i.trigger("resume"))
              : console.warn(
                  "api.resume() should be called only after paused animation, ignore resume() call",
                );
          },
          skipAll: () => {
            (o.clear(),
              c.run(() => {
                ((r.current = "skip"),
                  i.trigger("skipAll"),
                  t.forEach((e) => {
                    n.current
                      ? n.current.classList.add(`${e.name}__skip`)
                      : console.error(`${e} tried to be set, but rootRef was not received in api`);
                  }),
                  (r.current = "end"),
                  i.trigger("end"));
              }));
          },
          reset: () => {
            (t.forEach((e) => {
              n.current
                ? (n.current.classList.remove(e.name),
                  n.current.classList.remove(`${e.name}__skip`),
                  i.trigger("reset"))
                : console.error(`${e} tried to be set, but rootRef was not received in api`);
            }),
              (s.current = 0));
          },
        };
      }, [o, s, i, c, t]);
    return (
      y(() => {
        a && l.start();
      }),
      l
    );
  };
}
var ne = "gui_lb_video_appear_default_vehicles_wheeled",
  re = "gui_lb_video_appear_default_vehicles_treaded";
function ie(e, t) {
  const a = L(R.sounds, e);
  return a || !O(t) ? a : L(R.sounds, t.isWheeled ? ne : re);
}
function oe(e, t) {
  const a = t?.specialAwardName;
  if (!t || !a) return { video: "", image: "", sound: "", stopSound: "" };
  const s = `lootbox.events.${e}.rarityOverlay.${a}`,
    n = `gui.maps.icons.lootBoxSystem.events.${e}.rarityOverlay.${a}`,
    r = `gui_lb_video_appear_${e}_${a}`,
    i = L(R.sounds, `${r}_stop`) || L(R.sounds, "gui_lb_video_stop");
  return { video: L(R.videos, s), image: L(R.images, n), sound: ie(r, t), stopSound: i };
}
function ce(e, t) {
  return "" !== oe(e, t).video;
}
var le = {
    initial: "initial",
    waiting: "waiting",
    preparation: "preparation",
    open: "open",
    rewards: "rewards",
    page: "page",
    extra: "extra",
    skip: "skip",
  },
  de = "initial",
  ue = "complex",
  me = "simple",
  fe = `${le.open}-${me}`,
  pe = `${le.open}-${ue}`,
  _e = {
    toExtra: "toExtra",
    toRewards: "toRewards",
    toPage: "toPage",
    toInitial: "toInitial",
    toPreparation: "toStart",
    toWaiting: "toWaiting",
    toOpen: "toOpen",
    toSkip: "toSkip",
    setAnimationComplex: "setAnimationComplex",
    next: "next",
  },
  ge = Y(
    Z({
      id: "animation",
      initial: le.initial,
      context: { isAnimationComplex: !0 },
      on: {
        [_e.setAnimationComplex]: {
          actions: X({ isAnimationComplex: (e, t) => t.isAnimationComplex }),
        },
      },
      states: {
        [le.initial]: {
          on: { [_e.toSkip]: le.skip, [_e.toPreparation]: le.preparation, [_e.toOpen]: le.open },
        },
        [le.skip]: { after: { 100: { target: le.initial } } },
        [le.preparation]: { on: { [_e.toWaiting]: { target: le.waiting } } },
        [le.waiting]: { on: { [_e.toOpen]: le.open } },
        [le.open]: {
          initial: le.initial,
          states: {
            [de]: {
              after: { 100: [{ target: ue, cond: (e) => e.isAnimationComplex }, { target: me }] },
            },
            [ue]: { on: { [_e.toRewards]: "#animation.rewards" } },
            [me]: { on: { [_e.toRewards]: "#animation.rewards" } },
          },
        },
        [le.rewards]: { on: { [_e.toPage]: le.page, [_e.toExtra]: le.extra } },
        [le.extra]: { on: { [_e.toPage]: le.page } },
        [le.page]: { on: { [_e.toInitial]: le.initial } },
      },
    }),
  );
function he(e, t = "-") {
  if ("string" == typeof e) return e;
  const a = Object.entries(e)[0];
  if (!a) return "";
  const [s, n] = a;
  return [s, he(n, t)].join(t);
}
var ve = { opacity: 1, display: "flex", config: { duration: 100, easing: f.easeInOutCubic } },
  ye = { opacity: 0, config: { duration: 200, easing: f.easeOutCubic } },
  xe = { opacity: 1, immediate: !0 },
  be = (e, a) => {
    const [s, n] = t(() => ({ from: { opacity: 0, display: "none" } })),
      [r, i] = t(() => ({ from: { opacity: 1 } }));
    return (
      (0, te.useEffect)(() => {
        switch (he(e)) {
          case le.preparation:
            i.start({ ...ye, onRest: a });
            break;
          case le.waiting:
            n.start(ve);
            break;
          case fe:
          case pe:
            i.start(xe);
        }
      }, [e]),
      (0, te.useMemo)(() => ({ loadingStyle: s, contentStyle: r }), [])
    );
  },
  we = (e, t, a) => {
    ((0, te.useEffect)(() => {
      a === le.preparation && t
        ? ge.send({ type: _e.toWaiting })
        : a !== le.waiting || t || ge.send({ type: _e.toOpen });
    }, [t, a]),
      (0, te.useEffect)(() => {
        e ? ge.send({ type: _e.toSkip }) : ge.send({ type: _e.toOpen });
      }, []));
  },
  Ne = "hide",
  je = "hideDelayed",
  Ce = "show",
  Re = "fadeIn",
  ke = "skip",
  Be = "simple",
  Se = "complex",
  Ee = (e) => {
    (0, te.useEffect)(() => {
      const t = e.current;
      return () => {
        t && (t.domRef.src = "");
      };
    }, [e]);
  },
  Ie = (e, t = !0, a) => {
    (0, te.useEffect)(() => {
      const s = e.current;
      if (t && s) return a ? s.pause() : s.play();
    }, [a, e]);
  },
  Oe = e(j());
function ze({ src: e, sound: t, playing: a, minimized: s, className: n, onPlay: r, onEnded: i }) {
  const o = (0, te.useRef)(null),
    c = K(V);
  return (
    (0, te.useEffect)(() => {
      const e = o.current;
      if (e) return a ? (e.play(), void (t && I.sound(t))) : void (e.getCurrentTime() && e.stop());
    }, [a]),
    Ie(o, a, s),
    Ee(o),
    (0, Oe.jsx)(v, { ref: o, className: n, style: c, src: e, onEnded: i, onPlay: r })
  );
}
var Te = { image: Ne, video: Ne },
  Pe = { image: Ce, video: Ne },
  Ve = { image: Ce, video: Re },
  Le = { image: Ne, video: Ce };
var $e = {
  video__fadeIn: "RarityLayer_video__fadeIn_8f8078a5",
  base__fadeIn: "RarityLayer_base__fadeIn_3f5ecc48",
  base: "RarityLayer_ef62a47b",
  base__show: "RarityLayer_base__show_6794bff8",
  base__hideDelayed: "RarityLayer_base__hideDelayed_21478194",
  image: "RarityLayer_image_3586fbf2",
  image__show: "RarityLayer_image__show_8f8078a5",
  video: "RarityLayer_video_c1ec256b",
  video__show: "RarityLayer_video__show_8f8078a5",
  fadeIn: "RarityLayer_fadeIn_6794bff8",
};
function Ae({
  resource: e,
  layerVisibility: t,
  currentOpening: a,
  minimized: n,
  onPlay: r,
  onEnded: i,
}) {
  const {
    image: o,
    video: c,
    showImage: l,
  } = (function (e, t) {
    const [a, s] = (0, te.useState)(Te);
    return (
      (0, te.useLayoutEffect)(() => {
        e === Ne && s(Te);
      }, [e]),
      (0, te.useLayoutEffect)(() => {
        if (e !== Ne && e !== je)
          switch (t) {
            case ke:
            case Be:
              s(Pe);
              break;
            case Se:
              s(a.image === Ce ? Ve : Le);
          }
      }, [t]),
      { ...a, showImage: () => s(Pe) }
    );
  })(t, a);
  return (0, Oe.jsxs)("div", {
    className: s($e.base, $e[`base__${t}`]),
    children: [
      (0, Oe.jsx)("div", {
        className: s($e.image, $e[`image__${o}`]),
        style: { backgroundImage: `url(${e.image})` },
      }),
      e.video &&
        (0, Oe.jsx)(ze, {
          src: e.video,
          sound: e.sound,
          playing: c !== Ne,
          minimized: n,
          className: s($e.video, $e[`video__${c}`]),
          onPlay: r,
          onEnded: () => {
            (l(), i());
          },
        }),
    ],
  });
}
var De = "BackgroundSwitcher_77d2b810",
  We = { [le.skip]: ke, [fe]: Be, [pe]: Se },
  Fe = () => {
    ge.send({ type: _e.toRewards });
  };
function Me({ minimized: e, rarity: t, res: a, onEnded: n, onPlay: r, className: i }) {
  const o = Object.keys(a),
    c = We[he(ee(ge, (e) => e.value))],
    { getLayerVisibility: l } = (function (e, t) {
      const [a, s] = (0, te.useState)(),
        [n, r] = (0, te.useState)();
      return (
        t && e !== a && (r(a), s(e)),
        (0, te.useEffect)(() => {
          if (!n) return;
          const e = setTimeout(() => r(void 0), 250);
          return () => clearTimeout(e);
        }, [n]),
        { getLayerVisibility: (e) => (e === a ? (n ? Re : Ce) : e === n ? je : Ne) }
      );
    })(t, c);
  (0, te.useEffect)(() => {
    if (c !== Be) return;
    const e = setTimeout(Fe, 400);
    return () => clearTimeout(e);
  }, [c]);
  const d = () => {
    (Fe(), n());
  };
  return (0, Oe.jsx)("div", {
    className: s(De, i),
    style: { "--layer-fade-duration": "250ms" },
    children: o.map((t) =>
      (0, Oe.jsx)(
        Ae,
        {
          resource: a[t],
          layerVisibility: l(t),
          currentOpening: c,
          minimized: e,
          onPlay: r,
          onEnded: d,
        },
        t,
      ),
    ),
  });
}
var He = "Content_8ce13fac";
var Ke = "Waiting_fd38e6db",
  qe = "Waiting_loader_e8fbd359";
var Ge = "Page_36a49111",
  Qe = (0, te.forwardRef)(function ({ children: e, className: t }, a) {
    return (0, Oe.jsx)("div", { ref: a, className: s(Ge, t), children: e });
  });
((Qe.Content = function ({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(He, t), children: e });
}),
  (Qe.Waiting = function ({ image: e, text: t, className: a }) {
    return (0, Oe.jsx)("div", {
      className: s(Ke, a),
      children: (0, Oe.jsx)(J, { text: t, img: e, className: qe }),
    });
  }));
var Je = "Body_201f95c6";
var Ue = "Footer_db988f04";
var Xe = "Overlay_36dda45e";
var Ye = "Content_header_cea4a4a2",
  Ze = "Content_b64ef737",
  et = "Content_animationCheckbox_51f86111",
  tt = "Content_purchaseButton_c6f48f7b",
  at = "Content_closeButton_8b152291";
function st({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(Ze, t), children: e });
}
((st.Overlay = function ({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(Xe, t), children: e });
}),
  (st.Body = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(Je, t), children: e });
  }),
  (st.Footer = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(Ue, t), children: e });
  }),
  (st.Checkbox = ({ className: e, ...t }) => (0, Oe.jsx)(Q, { ...t, className: s(et, e) })),
  (st.PurchaseButton = ({ className: e, ...t }) => (0, Oe.jsx)(W, { ...t, className: s(tt, e) })),
  (st.Header = ({ className: e, ...t }) => (0, Oe.jsx)(z, { ...t, className: s(Ye, e) })),
  (st.CloseButton = ({ className: e, ...t }) => (0, Oe.jsx)(d, { ...t, className: s(at, e) })));
var nt = {
  images: { iconEmpty: "entry_point.lootboxEmpty" },
  texts: {
    footerPurchaseButtonText: "common.getButton.upperCase",
    checkbox: "common.footer.checkbox",
  },
  sounds: { purchaseHover: F.purchaseHover, purchaseClick: F.purchaseClick },
};
function rt({
  eventName: e,
  hasOpeningVideo: t,
  controls: a,
  isShopVisible: s,
  isAnimationActive: n,
  className: r,
}) {
  const i = ee(ge, (e) => e.value),
    { images: o, texts: c, sounds: l } = P(nt, e);
  return (0, Oe.jsxs)(Oe.Fragment, {
    children: [
      (0, Oe.jsx)(st.CloseButton, { onClose: a.close, className: r }),
      m.isHigh() &&
        t &&
        (0, Oe.jsx)(st.Checkbox, {
          isActive: n,
          onClick: function () {
            a.toggleAnimationState(n);
          },
          text: c.checkbox,
          className: r,
        }),
      s &&
        (0, Oe.jsx)(st.PurchaseButton, {
          text: c.footerPurchaseButtonText,
          image: o.iconEmpty,
          sounds: l,
          onClick: function () {
            i === le.initial && a.buyBoxes();
          },
          className: r,
        }),
    ],
  });
}
var it = "Fade_66125f5f",
  ot = "Fade_fade__visible_ffd61402",
  ct = "Fade_fade__instant_138f4be0",
  lt = "initial",
  dt = "visible",
  ut = "instant";
function mt() {
  const [e, t] = (0, te.useState)(lt),
    a = ee(ge, (e) => e.value),
    n = _();
  return (
    (0, te.useEffect)(() => {
      switch (he(a)) {
        case le.preparation:
          t(lt);
          break;
        case le.skip:
          t(ut);
          break;
        case le.page:
          (t(dt),
            n.run(() => {
              (ge.send({ type: _e.toInitial }), n.clear());
            }, 500));
      }
    }, [a]),
    s(it, e === dt && ot, e === ut && ct)
  );
}
var ft = {
    texts: {
      footerOpenNextButton: "singleRewardView.footer.openNextButton",
      footerBackButton: "awardViews.footer.backButton",
      captionNoAttempts: "awardViews.footer.caption.noAttempts",
      captionValuable: "awardViews.footer.caption.valuable",
      captionAttemptsLeft: "awardViews.footer.caption.attemptsLeft",
      specialDropBody: "awardViews.footer.tooltip.specialDropBody",
      rerollButtonFree: "awardViews.footer.rerollButton.free",
      rerollButtonPaid: "awardViews.footer.rerollButton.paid",
      rerollButtonReopen: "awardViews.footer.rerollButton.reopen",
      rerollNotEnoughBons: "awardViews.footer.rerollButton.notEnoughBons",
    },
    images: { infoIcon: "common.icons.info_light.s24x24" },
  },
  pt = "Primary_button_83787639";
var _t = "Secondary_count_9f35fa12",
  gt = "available",
  ht = "noAttempts",
  vt = "specialDrop";
function yt({ eventName: e, boxes: t, children: a, className: s }) {
  return (0, Oe.jsx)(st.Footer, {
    className: s,
    children: (0, Oe.jsxs)(G, {
      eventName: e,
      children: [
        t.guaranteedCounts > 0 &&
          (0, Oe.jsx)(G.Guaranteed, { counts: t.guaranteedCounts, category: t.category }),
        (0, Oe.jsx)(G.Controls, { children: a }),
      ],
    }),
  });
}
((yt.Primary = function ({ actions: e, balance: t }) {
  const { eventName: a } = (0, te.useContext)(q),
    s = p(() => e.openNext(), [e], 1100),
    r = ee(ge, (e) => e.value),
    { texts: i } = P(ft, a),
    o = S({ buttonSize: n.sizes.medium }, { large: { buttonSize: n.sizes.large } }),
    l = t > 0;
  function d() {
    r === le.initial && t && s();
  }
  return (
    k(c.SPACE, d, !0),
    (0, Oe.jsxs)(G.Control, {
      children: [
        (0, Oe.jsx)(n, {
          size: o.buttonSize,
          className: pt,
          onClick: l
            ? d
            : function () {
                r === le.initial && e.goBack();
              },
          children: l ? i.footerOpenNextButton : i.footerBackButton,
        }),
        (0, Oe.jsx)(G.Quantity, { boxesCount: t }),
      ],
    })
  );
}),
  (yt.Secondary = function ({ actions: e, category: t, reroll: s }) {
    const i = u.resolve("views"),
      { eventName: o } = (0, te.useContext)(q),
      c = p(() => e.reroll(), [e], 1100),
      l = ee(ge, (e) => e.value),
      { isEnoughMoney: d, attemptsLeft: m, currency: f, price: _ } = s,
      g = f === h.crystal && !d,
      { texts: v, images: y } = P(ft, o),
      x = S({ buttonSize: n.sizes.medium }, { large: { buttonSize: n.sizes.large } }),
      w = (function (e) {
        return e.hasSpecialReward ? vt : 0 === e.attemptsLeft ? ht : gt;
      })(s),
      N = C(
        w === gt || w === ht
          ? {
              contentId: i.read((e) => e.mono.lootbox.tooltips.reroll("resId")),
              args: { category: t, eventName: o },
            }
          : {
              contentId: i.read((e) =>
                e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
              ),
              decoratorId: i.read((e) =>
                e.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
              ),
              args: { body: v.specialDropBody },
            },
      ),
      j = r({ body: v.rerollNotEnoughBons }),
      R = w === gt && g ? j : null;
    return (0, Oe.jsxs)(G.Control, {
      children: [
        (0, Oe.jsx)("div", {
          ...R,
          children: (0, Oe.jsx)(n, {
            size: x.buttonSize,
            disabled: w !== gt || g,
            theme: n.themes.secondary,
            onClick: function () {
              l === le.initial && c();
            },
            children:
              w === gt
                ? 0 === _
                  ? v.rerollButtonFree
                  : (0, Oe.jsx)(a, {
                      text: v.rerollButtonPaid,
                      params: { count: (0, Oe.jsx)(b, { type: f, reverse: !0, children: _ }) },
                    })
                : v.rerollButtonReopen,
          }),
        }),
        (0, Oe.jsxs)(G.Caption, {
          ...N,
          children: [
            (function () {
              switch (w) {
                case gt:
                  return (0, Oe.jsx)(a, {
                    text: v.captionAttemptsLeft,
                    params: { count: (0, Oe.jsx)("span", { className: _t, children: m }) },
                  });
                case ht:
                  return v.captionNoAttempts;
                case vt:
                  return v.captionValuable;
              }
            })(),
            (0, Oe.jsx)(M, { size: { width: 24, height: 24 }, src: y.infoIcon }),
          ],
        }),
      ],
    });
  }));
var xt = "Content_ea4d5755";
var bt = "Description_aff3b3c1",
  wt = "Description_vehicle_ecbf5aed",
  Nt = "Description_vehicleType_df0e4747",
  jt = "Description_vehicleType__elite_20e2cd35";
function Ct({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(bt, t), children: e });
}
Ct.Vehicle = ({ classNames: e, ...t }) =>
  (0, Oe.jsx)(H, { ...t, classNames: { base: wt, type: s(Nt, t.isElite && jt), ...e } });
var Rt = "Media_5cb01c57",
  kt = "Media_video_c82b1173",
  Bt = "Media_image_69c2ca4a",
  St = "Media_base__showImage_40807d1";
var Et = "Title_26a7859d";
var It = "Page_9fc130d7",
  Ot = "Page_close_d6f9b8ae",
  zt = "Page_vehicleType_db2ef7f7",
  Tt = "Page_vehicleType__elite_6f268e3f";
function Pt({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(It, t), children: e });
}
function Vt({ rareBonus: e, texts: t }) {
  return e
    ? (0, Oe.jsx)(Oe.Fragment, {
        children: (() => {
          switch (e.name) {
            case Ht.vehicle:
              return (0, Oe.jsx)(Pt.Vehicle, {
                vehicleName: e.label,
                vehicleLvl: e.level,
                isElite: e.isElite,
                vehicleType: e.type,
              });
            case Ht.customizations:
              return (0, Oe.jsx)(a, {
                text: t.rareOverlayStyleTitle,
                params: { style: e.label },
                upgradeLegacy: !0,
              });
            default:
              return e.label ? e.label : (console.warn(`Unsupported bonus: ${e.name}`), null);
          }
        })(),
      })
    : null;
}
((Pt.Media = function ({
  videoSrc: e,
  playerRef: t,
  onVideoEnded: a,
  image: n,
  className: r,
  forceImage: i = !0,
}) {
  const [o, c] = (0, te.useState)(!1),
    l = K(V),
    d = i || o;
  return (
    Ee(t),
    (0, Oe.jsxs)("div", {
      className: s(Rt, d && St, r),
      children: [
        (0, Oe.jsx)("div", { className: Bt, style: { backgroundImage: `url(${n})` } }),
        !i &&
          (0, Oe.jsx)(v, {
            style: l,
            src: e,
            ref: t,
            autoplay: !0,
            onEnded: function () {
              (c(!0), a());
            },
            className: kt,
          }),
      ],
    })
  );
}),
  (Pt.Content = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(xt, t), children: e });
  }),
  (Pt.Title = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(Et, t), children: e });
  }),
  (Pt.Description = Ct),
  (Pt.Close = ({ className: e, ...t }) => (0, Oe.jsx)(d, { ...t, className: s(Ot, e) })),
  (Pt.Vehicle = ({ classNames: e, ...t }) =>
    (0, Oe.jsx)(H, { ...t, classNames: { type: s(zt, t.isElite && Tt), ...e } })));
var Lt = "RewardOverlay_fbbf0c4d",
  $t = "RewardOverlay_content_24ee1d81",
  At = "RewardOverlay_title_609b1176",
  Dt = "RewardOverlay_description_32bcddd0",
  Wt = "RewardOverlay_continueButton_10b5f10a",
  Ft = "RewardOverlay_close_b07c6e27",
  Mt = "RewardOverlay_media_1a313407",
  Ht = { vehicle: "vehicles", lootbox: "lootBox", customizations: "customizations" };
function Kt({
  res: e,
  rareBonus: t,
  texts: s,
  minimized: r,
  controls: { onClose: i, onPlay: o, onEnded: c },
}) {
  const [l, d] = (0, te.useState)(!1),
    [u, f] = (0, te.useState)(!1),
    [p, _] = (0, te.useState)(!1),
    g = (0, te.useRef)(null),
    h = () => {
      (f(!1), d(!0), c());
    };
  return (
    (0, te.useEffect)(() => {
      t && m.isHigh() && (I.sound(e.sound), f(!0), o());
    }, [t]),
    w(() => {
      l ? i() : m.isHigh() && (I.sound(e.stopSound), _(!0), h());
    }),
    Ie(g, u, r),
    (0, te.useEffect)(() => {
      if (m.isLow()) return E(() => d(!0), 300);
    }, []),
    (0, Oe.jsxs)(Pt, {
      className: Lt,
      children: [
        (0, Oe.jsx)(Pt.Media, {
          className: Mt,
          playerRef: g,
          videoSrc: e.video,
          onVideoEnded: h,
          forceImage: m.isLow() || p,
          image: e.image,
        }),
        l &&
          (0, Oe.jsxs)(Oe.Fragment, {
            children: [
              (0, Oe.jsxs)(Pt.Content, {
                className: $t,
                children: [
                  (0, Oe.jsx)(Pt.Title, {
                    className: At,
                    children: (0, Oe.jsx)(Vt, { rareBonus: t, texts: s }),
                  }),
                  t &&
                    t.name === Ht.customizations &&
                    (0, Oe.jsx)(Pt.Description, {
                      className: Dt,
                      children: (0, Oe.jsx)(a, {
                        text: s.rareOverlayStyleDescription,
                        params: {
                          vehicleInfo: (0, Oe.jsx)(Pt.Description.Vehicle, {
                            vehicleName: t.vehicle3DStyleName,
                            vehicleLvl: t.level,
                            isElite: t.isElite,
                            vehicleType: t.type,
                          }),
                        },
                        upgradeLegacy: !0,
                      }),
                    }),
                  (0, Oe.jsx)(n, {
                    className: Wt,
                    onClick: i,
                    children: s.rareOverlayButtonContinue,
                  }),
                ],
              }),
              (0, Oe.jsx)(Pt.Close, { className: Ft, onClose: i }),
            ],
          }),
      ],
    })
  );
}
var qt = (e) =>
    (0, te.useCallback)(() => {
      const t = e.current;
      if (!t) return;
      const a = t.getCachedKeyframes(),
        s = a[a.length - 1];
      void 0 !== s && t.setCurrentTime(s);
    }, [e]),
  Gt = (e, t) => {
    const a = (0, te.useRef)(t);
    ((a.current = t),
      (0, te.useEffect)(() => {
        const t = e.current;
        if (!t) return;
        const s = t.domRef;
        let n = 0,
          r = 0;
        function i() {
          const { duration: e, currentTime: t } = s;
          !Number.isFinite(e) ||
            e <= 0 ||
            ((r = t), window.clearTimeout(n), (n = window.setTimeout(o, 1e3 * (e - t) + 500)));
        }
        function o() {
          s.ended ||
            (s.currentTime > r
              ? i()
              : (!(function () {
                  const {
                    buffered: e,
                    currentTime: t,
                    duration: a,
                    readyState: n,
                    paused: r,
                    src: i,
                  } = s;
                  console.warn(
                    `[Video] ended by timeout ${JSON.stringify({ src: i, currentTime: t, bufferedEnd: e.length > 0 ? e.end(e.length - 1) : 0, duration: a, readyState: n, paused: r })}`,
                  );
                })(),
                a.current?.()));
        }
        const c = t.on("play", i),
          l = t.on("ended", function () {
            window.clearTimeout(n);
          });
        return () => {
          (window.clearTimeout(n), c(), l());
        };
      }, [e]));
  },
  Qt = "RewardVideo_7d4ca677",
  Jt = "RewardVideo_video_d1f193ab",
  Ut = "RewardVideo_video__show_7ae3a7e8";
function Xt({ className: e, style: t = {}, src: a, sound: n, show: r, onEnded: i }) {
  const o = (0, te.useRef)(null),
    c = (0, te.useRef)(!1);
  (Ee(o), Gt(o, i));
  const l = ((e, t) => {
    const a = qt(e);
    return (0, te.useCallback)(() => {
      (a(), t?.());
    }, [a, t]);
  })(o, i);
  return (
    U(o, () => {
      ((c.current = !0), r && (o.current?.play(), I.sound(n)));
    }),
    (0, te.useEffect)(() => {
      r && c.current && (o.current?.play(), I.sound(n));
    }, [r, n]),
    (0, Oe.jsx)("div", {
      className: s(Qt, e),
      style: t,
      children: (0, Oe.jsx)(x, { className: s(Jt, r && Ut), src: a, ref: o, onEnded: l }),
    })
  );
}
var Yt = "Count_6053cdeb";
var Zt = {
  base: "Overlay_4754cdca",
  base__big: "Overlay_base__big_354ebcfe",
  fadeIn: "Overlay_fadeIn_3c7155a",
};
var ea = "Badge_5baf6f33";
function ta({ children: e, className: t = "" }) {
  return (0, Oe.jsx)("div", { className: s(ea, t), children: e });
}
((ta.Count = function ({ count: e, text: t, className: a = "", style: n = {} }) {
  return (0, Oe.jsx)("div", {
    className: s(Yt, a),
    style: n,
    children: (0, Oe.jsx)(B, { text: t, binding: { count: e }, formatWithBrackets: !0 }),
  });
}),
  (ta.Overlay = function ({ reward: e, size: t, className: a = "" }) {
    const { name: n, overlayType: r } = e;
    return (0, Oe.jsx)("div", {
      className: s(Zt.base, !T.includes(n) && Zt[`base__${t}`], a),
      style: { backgroundImage: `url(${$(t, n, r)})` },
    });
  }));
var aa = "Icon_2beee90a";
function sa({ icon: e, sizes: t, className: a = "" }) {
  return (0, Oe.jsx)("div", {
    className: s(aa, a),
    style: { backgroundImage: `url(${e})`, width: t.width, height: t.height },
  });
}
var na = "Reward_21f091ec",
  ra = "Reward_count_298a4419",
  ia = (e, t) => {
    const { name: a, isRent: s } = e;
    return a === A.vehicles && t === o.Big
      ? "R.images.gui.maps.icons.quests.bonuses.big.vehicles" + (s ? "_rent" : "")
      : a === A.customizations && t === o.Big
        ? D({ ...e, id: 0 }, t)
        : D(e, t);
  },
  oa = (e, t) => {
    if (t === o.Big)
      switch (e) {
        case A.tokens:
        case A.tmanToken:
          return { right: "-7%", bottom: "-12%" };
        default:
          return { right: "0", bottom: "-5rem" };
      }
    return { right: "13%", bottom: "1%" };
  };
function ca({ reward: e, sizes: t, countText: a, className: n = "" }) {
  const { count: r, name: i, overlayType: o } = e,
    c =
      i === A.premiumPlus
        ? { height: t.premDaysHeight || t.rewardHeight, width: t.premDaysWidth || t.rewardWidth }
        : { height: t.rewardHeight, width: t.rewardWidth };
  return (0, Oe.jsxs)(ta, {
    className: s(na, n),
    children: [
      (0, Oe.jsx)(sa, { icon: ia(e, t.imageSize), sizes: c }),
      r > 1 &&
        (0, Oe.jsx)(ta.Count, {
          count: e.count,
          text: a,
          className: ra,
          style: { fontSize: t.countHeight, ...oa(i, t.imageSize) },
        }),
      o && (0, Oe.jsx)(ta.Overlay, { reward: e, size: t.imageSize }),
    ],
  });
}
var la = [l.Vehicles, l.TmanToken];
export {
  se as C,
  oe as S,
  pe as _,
  qt as a,
  ge as b,
  mt as c,
  Qe as d,
  Me as f,
  he as g,
  be as h,
  Xt as i,
  rt as l,
  we as m,
  ca as n,
  Kt as o,
  Ee as p,
  sa as r,
  yt as s,
  la as t,
  st as u,
  _e as v,
  ae as w,
  ce as x,
  le as y,
};
