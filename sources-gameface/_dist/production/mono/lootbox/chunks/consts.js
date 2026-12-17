import { r as e } from "./rolldown-runtime.js";
import {
  $ as t,
  C as a,
  Gt as s,
  I as n,
  K as r,
  Kt as o,
  M as i,
  Mt as c,
  N as l,
  P as d,
  Qt as u,
  Vt as m,
  Wt as p,
  X as f,
  Y as g,
  Z as h,
  _,
  a as v,
  at as x,
  d as y,
  h as b,
  nt as w,
  ot as N,
  pt as j,
  q as k,
  rt as B,
  u as C,
  ut as S,
  yt as E,
  zt as O,
} from "./lib.js";
import { o as z, s as T } from "./utils.js";
import { c as P, r as I, s as V } from "./resources.js";
import { a as A, n as $, r as D, t as L } from "./getRewardImage.js";
import { n as W, t as F } from "./sounds.js";
import { r as M } from "./shield.js";
import { t as H } from "./vehicle_info.js";
import { c as K, i as q, n as G, o as Q, s as J, t as U } from "./use_video_loaded.js";
import { i as X, n as Y, r as Z, t as ee } from "./vendor.js";
var te = e(o()),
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
      o = N(),
      i = g(),
      c = h(),
      l = (0, te.useMemo)(() => {
        const e = () => {
          const a = t[s.current];
          if (!a) return ((r.current = "end"), void o.trigger("end"));
          const c = t[s.current - 1],
            l = (c && !c.pauseNextSteps && c.duration) || 0,
            d = (a.delay || 0) + l;
          (i.run(() => {
            const a = t[s.current];
            if (n.current) {
              if (a) {
                if ((n.current.classList.add(a.name), o.trigger("change", a), a.pauseNextSteps))
                  return ((r.current = "paused"), o.trigger("pause"), void s.current++);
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
          events: { on: o.on, off: o.off },
          start: () => {
            (e(), o.trigger("start"));
          },
          resume: () => {
            "paused" === r.current
              ? (e(), o.trigger("resume"))
              : console.warn(
                  "api.resume() should be called only after paused animation, ignore resume() call",
                );
          },
          skipAll: () => {
            (i.clear(),
              c.run(() => {
                ((r.current = "skip"),
                  o.trigger("skipAll"),
                  t.forEach((e) => {
                    n.current
                      ? n.current.classList.add(`${e.name}__skip`)
                      : console.error(`${e} tried to be set, but rootRef was not received in api`);
                  }),
                  (r.current = "end"),
                  o.trigger("end"));
              }));
          },
          reset: () => {
            (t.forEach((e) => {
              n.current
                ? (n.current.classList.remove(e.name),
                  n.current.classList.remove(`${e.name}__skip`),
                  o.trigger("reset"))
                : console.error(`${e} tried to be set, but rootRef was not received in api`);
            }),
              (s.current = 0));
          },
        };
      }, [i, s, o, c, t]);
    return (
      x(() => {
        a && l.start();
      }),
      l
    );
  };
}
var ne = "gui_lb_video_appear_default_vehicles_wheeled",
  re = "gui_lb_video_appear_default_vehicles_treaded";
function oe(e, t) {
  const a = A(R.sounds, e);
  return a || !z(t) ? a : A(R.sounds, t.isWheeled ? ne : re);
}
function ie(e, t) {
  const a = t?.specialAwardName;
  if (!t || !a) return { video: "", image: "", sound: "", stopSound: "" };
  const s = `lootbox.events.${e}.rarityOverlay.${a}`,
    n = `gui.maps.icons.lootBoxSystem.events.${e}.rarityOverlay.${a}`,
    r = `gui_lb_video_appear_${e}_${a}`,
    o = A(R.sounds, `${r}_stop`) || A(R.sounds, "gui_lb_video_stop");
  return { video: A(R.videos, s), image: A(R.images, n), sound: oe(r, t), stopSound: o };
}
function ce(e, t) {
  return "" !== ie(e, t).video;
}
var le = (e) => {
    (0, te.useEffect)(() => {
      const t = e.current;
      return () => {
        t && (t.domRef.src = "");
      };
    }, [e]);
  },
  de = (e, t = !0, a) => {
    (0, te.useEffect)(() => {
      const s = e.current;
      if (t && s) return a ? s.pause() : s.play();
    }, [a, e]);
  },
  ue = {
    initial: "initial",
    waiting: "waiting",
    preparation: "preparation",
    open: "open",
    rewards: "rewards",
    page: "page",
    extra: "extra",
    skip: "skip",
  },
  me = "initial",
  pe = "complex",
  fe = "simple",
  ge = `${ue.open}-${fe}`,
  he = `${ue.open}-${pe}`,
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
  ve = Y(
    Z({
      id: "animation",
      initial: ue.initial,
      context: { isAnimationComplex: !0 },
      on: {
        [_e.setAnimationComplex]: {
          actions: X({ isAnimationComplex: (e, t) => t.isAnimationComplex }),
        },
      },
      states: {
        [ue.initial]: {
          on: { [_e.toSkip]: ue.skip, [_e.toPreparation]: ue.preparation, [_e.toOpen]: ue.open },
        },
        [ue.skip]: { after: { 100: { target: ue.initial } } },
        [ue.preparation]: { on: { [_e.toWaiting]: { target: ue.waiting } } },
        [ue.waiting]: { on: { [_e.toOpen]: ue.open } },
        [ue.open]: {
          initial: ue.initial,
          states: {
            [me]: {
              after: { 100: [{ target: pe, cond: (e) => e.isAnimationComplex }, { target: fe }] },
            },
            [pe]: { on: { [_e.toRewards]: "#animation.rewards" } },
            [fe]: { on: { [_e.toRewards]: "#animation.rewards" } },
          },
        },
        [ue.rewards]: { on: { [_e.toPage]: ue.page, [_e.toExtra]: ue.extra } },
        [ue.extra]: { on: { [_e.toPage]: ue.page } },
        [ue.page]: { on: { [_e.toInitial]: ue.initial } },
      },
    }),
  );
function xe(e, t = "-") {
  if ("string" == typeof e) return e;
  const a = Object.entries(e)[0];
  if (!a) return "";
  const [s, n] = a;
  return [s, xe(n, t)].join(t);
}
var ye = { opacity: 1, display: "flex", config: { duration: 100, easing: p.easeInOutCubic } },
  be = { opacity: 0, config: { duration: 200, easing: p.easeOutCubic } },
  we = { opacity: 1, immediate: !0 },
  Ne = (e, a) => {
    const [s, n] = t(() => ({ from: { opacity: 0, display: "none" } })),
      [r, o] = t(() => ({ from: { opacity: 1 } }));
    return (
      (0, te.useEffect)(() => {
        switch (xe(e)) {
          case ue.preparation:
            o.start({ ...be, onRest: a });
            break;
          case ue.waiting:
            n.start(ye);
            break;
          case ge:
          case he:
            o.start(we);
        }
      }, [e]),
      (0, te.useMemo)(() => ({ loadingStyle: s, contentStyle: r }), [])
    );
  },
  je = (e, t, a) => {
    ((0, te.useEffect)(() => {
      a === ue.preparation && t
        ? ve.send({ type: _e.toWaiting })
        : a !== ue.waiting || t || ve.send({ type: _e.toOpen });
    }, [t, a]),
      (0, te.useEffect)(() => {
        e ? ve.send({ type: _e.toSkip }) : ve.send({ type: _e.toOpen });
      }, []));
  },
  ke = "Background_c9c07c32",
  Be = "Background_image_935043b1",
  Ce = "Background_image__show_7f14a6c7",
  Se = "Background_video_ef91df",
  Re = "Background_video__show_7f14a6c7",
  Ee = "Background_video__hide_d60dcdcb",
  Oe = e(j()),
  ze = "initial",
  Te = "video",
  Pe = "image";
function Ie({ className: e, res: t, enabled: a, minimized: n, onPlay: r, onEnded: o }) {
  const [i, c] = (0, te.useState)(ze),
    l = (0, te.useRef)(null),
    d = xe(ee(ve, (e) => e.value)),
    u = K(V),
    m = () => {
      (i !== Pe && c(Pe), ve.send({ type: _e.toRewards }));
    };
  return (
    (0, te.useEffect)(() => {
      switch (d) {
        case ue.skip:
          c(Pe);
          break;
        case he:
          (c(Te), a && (l.current?.play(), t.sound && O.sound(t.sound)));
          break;
        case ge:
          (c(Pe),
            a &&
              (() => {
                const e = setTimeout(m, 400);
              })());
      }
    }, [d]),
    de(l, a && i === Te, n),
    le(l),
    (0, Oe.jsxs)("div", {
      className: s(ke, e),
      children: [
        (0, Oe.jsx)("div", {
          className: s(Be, i === Pe && Ce),
          style: { backgroundImage: `url(${t.image})` },
        }),
        t.video &&
          (0, Oe.jsx)(v, {
            ref: l,
            className: s(Se, i === Te && Re, i === Pe && Ee),
            style: u,
            src: t.video,
            onEnded: () => {
              (m(), o());
            },
            onPlay: r,
          }),
      ],
    })
  );
}
var Ve = "BackgroundSwitcher_61eb6080",
  Ae = "BackgroundSwitcher_background_52e8d550",
  $e = "BackgroundSwitcher_background__show_121a5362",
  De = "BackgroundSwitcher_background__hide_e139ddcb";
function Le({ minimized: e, rarity: t, res: a, onEnded: n, onPlay: r, className: o }) {
  return (0, Oe.jsx)("div", {
    className: s(Ve, o),
    children: Object.keys(a).map((o) => {
      const i = t === o;
      return (0, Oe.jsx)(
        Ie,
        {
          className: s(Ae, i ? $e : De),
          enabled: i,
          minimized: e,
          res: { ...a[o] },
          onPlay: r,
          onEnded: n,
        },
        o,
      );
    }),
  });
}
var We = "Content_8ce13fac";
var Fe = "Waiting_fd38e6db",
  Me = "Waiting_loader_e8fbd359";
var He = "Page_36a49111",
  Ke = (0, te.forwardRef)(function ({ children: e, className: t }, a) {
    return (0, Oe.jsx)("div", { ref: a, className: s(He, t), children: e });
  });
((Ke.Content = function ({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(We, t), children: e });
}),
  (Ke.Waiting = function ({ image: e, text: t, className: a }) {
    return (0, Oe.jsx)("div", {
      className: s(Fe, a),
      children: (0, Oe.jsx)(J, { text: t, img: e, className: Me }),
    });
  }));
var qe = "Body_201f95c6";
var Ge = "Footer_db988f04";
var Qe = "Overlay_36dda45e";
var Je = "Content_header_cea4a4a2",
  Ue = "Content_b64ef737",
  Xe = "Content_animationCheckbox_51f86111",
  Ye = "Content_purchaseButton_c6f48f7b",
  Ze = "Content_closeButton_8b152291";
function et({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(Ue, t), children: e });
}
((et.Overlay = function ({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(Qe, t), children: e });
}),
  (et.Body = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(qe, t), children: e });
  }),
  (et.Footer = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(Ge, t), children: e });
  }),
  (et.Checkbox = ({ className: e, ...t }) => (0, Oe.jsx)(Q, { ...t, className: s(Xe, e) })),
  (et.PurchaseButton = ({ className: e, ...t }) => (0, Oe.jsx)(W, { ...t, className: s(Ye, e) })),
  (et.Header = ({ className: e, ...t }) => (0, Oe.jsx)(T, { ...t, className: s(Je, e) })),
  (et.CloseButton = ({ className: e, ...t }) => (0, Oe.jsx)(d, { ...t, className: s(Ze, e) })));
var tt = {
  images: { iconEmpty: "entry_point.lootboxEmpty" },
  texts: {
    footerPurchaseButtonText: "common.getButton.upperCase",
    checkbox: "common.footer.checkbox",
  },
  sounds: { purchaseHover: F.purchaseHover, purchaseClick: F.purchaseClick },
};
function at({
  eventName: e,
  hasOpeningVideo: t,
  controls: a,
  isShopVisible: s,
  isAnimationActive: n,
  className: r,
}) {
  const o = ee(ve, (e) => e.value),
    { images: i, texts: c, sounds: l } = I(tt, e);
  return (0, Oe.jsxs)(Oe.Fragment, {
    children: [
      (0, Oe.jsx)(et.CloseButton, { onClose: a.close, className: r }),
      m.isHigh() &&
        t &&
        (0, Oe.jsx)(et.Checkbox, {
          isActive: n,
          onClick: function () {
            a.toggleAnimationState(n);
          },
          text: c.checkbox,
          className: r,
        }),
      s &&
        (0, Oe.jsx)(et.PurchaseButton, {
          text: c.footerPurchaseButtonText,
          image: i.iconEmpty,
          sounds: l,
          onClick: function () {
            o === ue.initial && a.buyBoxes();
          },
          className: r,
        }),
    ],
  });
}
var st = "Fade_66125f5f",
  nt = "Fade_fade__visible_ffd61402",
  rt = "Fade_fade__instant_138f4be0",
  ot = "initial",
  it = "visible",
  ct = "instant";
function lt() {
  const [e, t] = (0, te.useState)(ot),
    a = ee(ve, (e) => e.value),
    n = g();
  return (
    (0, te.useEffect)(() => {
      switch (xe(a)) {
        case ue.preparation:
          t(ot);
          break;
        case ue.skip:
          t(ct);
          break;
        case ue.page:
          (t(it),
            n.run(() => {
              (ve.send({ type: _e.toInitial }), n.clear());
            }, 500));
      }
    }, [a]),
    s(st, e === it && nt, e === ct && rt)
  );
}
var dt = {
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
  ut = "Primary_button_83787639";
var mt = "Secondary_count_9f35fa12",
  pt = "available",
  ft = "noAttempts",
  gt = "specialDrop";
function ht({ eventName: e, boxes: t, children: a, className: s }) {
  return (0, Oe.jsx)(et.Footer, {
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
((ht.Primary = function ({ actions: e, balance: t }) {
  const { eventName: a } = (0, te.useContext)(q),
    s = f(() => e.openNext(), [e], 1100),
    r = ee(ve, (e) => e.value),
    { texts: o } = I(dt, a),
    i = S({ buttonSize: n.sizes.medium }, { large: { buttonSize: n.sizes.large } }),
    l = t > 0;
  function d() {
    r === ue.initial && t && s();
  }
  return (
    B(c.SPACE, d, !0),
    (0, Oe.jsxs)(G.Control, {
      children: [
        (0, Oe.jsx)(n, {
          size: i.buttonSize,
          className: ut,
          onClick: l
            ? d
            : function () {
                r === ue.initial && e.goBack();
              },
          children: l ? o.footerOpenNextButton : o.footerBackButton,
        }),
        (0, Oe.jsx)(G.Quantity, { boxesCount: t }),
      ],
    })
  );
}),
  (ht.Secondary = function ({ actions: e, category: t, reroll: s }) {
    const o = u.resolve("views"),
      { eventName: i } = (0, te.useContext)(q),
      c = f(() => e.reroll(), [e], 1100),
      l = ee(ve, (e) => e.value),
      { isEnoughMoney: d, attemptsLeft: m, currency: p, price: g } = s,
      h = p === _.crystal && !d,
      { texts: v, images: x } = I(dt, i),
      y = S({ buttonSize: n.sizes.medium }, { large: { buttonSize: n.sizes.large } }),
      w = (function (e) {
        return e.hasSpecialReward ? gt : 0 === e.attemptsLeft ? ft : pt;
      })(s),
      N = k(
        w === pt || w === ft
          ? {
              contentId: o.read((e) => e.mono.lootbox.tooltips.reroll("resId")),
              args: { category: t, eventName: i },
            }
          : {
              contentId: o.read((e) =>
                e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
              ),
              decoratorId: o.read((e) =>
                e.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
              ),
              args: { body: v.specialDropBody },
            },
      ),
      j = r({ body: v.rerollNotEnoughBons }),
      B = w === pt && h ? j : null;
    return (0, Oe.jsxs)(G.Control, {
      children: [
        (0, Oe.jsx)("div", {
          ...B,
          children: (0, Oe.jsx)(n, {
            size: y.buttonSize,
            disabled: w !== pt || h,
            theme: n.themes.secondary,
            onClick: function () {
              l === ue.initial && c();
            },
            children:
              w === pt
                ? 0 === g
                  ? v.rerollButtonFree
                  : (0, Oe.jsx)(a, {
                      text: v.rerollButtonPaid,
                      params: { count: (0, Oe.jsx)(b, { type: p, reverse: !0, children: g }) },
                    })
                : v.rerollButtonReopen,
          }),
        }),
        (0, Oe.jsxs)(G.Caption, {
          ...N,
          children: [
            (function () {
              switch (w) {
                case pt:
                  return (0, Oe.jsx)(a, {
                    text: v.captionAttemptsLeft,
                    params: { count: (0, Oe.jsx)("span", { className: mt, children: m }) },
                  });
                case ft:
                  return v.captionNoAttempts;
                case gt:
                  return v.captionValuable;
              }
            })(),
            (0, Oe.jsx)(M, { size: { width: 24, height: 24 }, src: x.infoIcon }),
          ],
        }),
      ],
    });
  }));
var _t = "Content_ea4d5755";
var vt = "Description_aff3b3c1",
  xt = "Description_vehicle_ecbf5aed",
  yt = "Description_vehicleType_df0e4747",
  bt = "Description_vehicleType__elite_20e2cd35";
function wt({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(vt, t), children: e });
}
wt.Vehicle = ({ classNames: e, ...t }) =>
  (0, Oe.jsx)(H, { ...t, classNames: { base: xt, type: s(yt, t.isElite && bt), ...e } });
var Nt = "Media_5cb01c57",
  jt = "Media_video_c82b1173",
  kt = "Media_image_69c2ca4a",
  Bt = "Media_base__showImage_40807d1";
var Ct = "Title_26a7859d";
var St = "Page_9fc130d7",
  Rt = "Page_close_d6f9b8ae",
  Et = "Page_vehicleType_db2ef7f7",
  Ot = "Page_vehicleType__elite_6f268e3f";
function zt({ children: e, className: t }) {
  return (0, Oe.jsx)("div", { className: s(St, t), children: e });
}
function Tt({ rareBonus: e, texts: t }) {
  return e
    ? (0, Oe.jsx)(Oe.Fragment, {
        children: (() => {
          switch (e.name) {
            case Wt.vehicle:
              return (0, Oe.jsx)(zt.Vehicle, {
                vehicleName: e.label,
                vehicleLvl: e.level,
                isElite: e.isElite,
                vehicleType: e.type,
              });
            case Wt.customizations:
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
((zt.Media = function ({
  videoSrc: e,
  playerRef: t,
  onVideoEnded: a,
  image: n,
  className: r,
  forceImage: o = !0,
}) {
  const [i, c] = (0, te.useState)(!1),
    l = K(V),
    d = o || i;
  return (
    le(t),
    (0, Oe.jsxs)("div", {
      className: s(Nt, d && Bt, r),
      children: [
        (0, Oe.jsx)("div", { className: kt, style: { backgroundImage: `url(${n})` } }),
        !o &&
          (0, Oe.jsx)(v, {
            style: l,
            src: e,
            ref: t,
            autoplay: !0,
            onEnded: function () {
              (c(!0), a());
            },
            className: jt,
          }),
      ],
    })
  );
}),
  (zt.Content = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(_t, t), children: e });
  }),
  (zt.Title = function ({ children: e, className: t }) {
    return (0, Oe.jsx)("div", { className: s(Ct, t), children: e });
  }),
  (zt.Description = wt),
  (zt.Close = ({ className: e, ...t }) => (0, Oe.jsx)(d, { ...t, className: s(Rt, e) })),
  (zt.Vehicle = ({ classNames: e, ...t }) =>
    (0, Oe.jsx)(H, { ...t, classNames: { type: s(Et, t.isElite && Ot), ...e } })));
var Pt = "RewardOverlay_fbbf0c4d",
  It = "RewardOverlay_content_24ee1d81",
  Vt = "RewardOverlay_title_609b1176",
  At = "RewardOverlay_description_32bcddd0",
  $t = "RewardOverlay_continueButton_10b5f10a",
  Dt = "RewardOverlay_close_b07c6e27",
  Lt = "RewardOverlay_media_1a313407",
  Wt = { vehicle: "vehicles", lootbox: "lootBox", customizations: "customizations" };
function Ft({
  res: e,
  rareBonus: t,
  texts: s,
  minimized: r,
  controls: { onClose: o, onPlay: i, onEnded: c },
}) {
  const [l, d] = (0, te.useState)(!1),
    [u, p] = (0, te.useState)(!1),
    [f, g] = (0, te.useState)(!1),
    h = (0, te.useRef)(null),
    _ = () => {
      (p(!1), d(!0), c());
    };
  return (
    (0, te.useEffect)(() => {
      t && m.isHigh() && (O.sound(e.sound), p(!0), i());
    }, [t]),
    w(() => {
      l ? o() : m.isHigh() && (O.sound(e.stopSound), g(!0), _());
    }),
    de(h, u, r),
    (0, te.useEffect)(() => {
      if (m.isLow()) return E(() => d(!0), 300);
    }, []),
    (0, Oe.jsxs)(zt, {
      className: Pt,
      children: [
        (0, Oe.jsx)(zt.Media, {
          className: Lt,
          playerRef: h,
          videoSrc: e.video,
          onVideoEnded: _,
          forceImage: m.isLow() || f,
          image: e.image,
        }),
        l &&
          (0, Oe.jsxs)(Oe.Fragment, {
            children: [
              (0, Oe.jsxs)(zt.Content, {
                className: It,
                children: [
                  (0, Oe.jsx)(zt.Title, {
                    className: Vt,
                    children: (0, Oe.jsx)(Tt, { rareBonus: t, texts: s }),
                  }),
                  t &&
                    t.name === Wt.customizations &&
                    (0, Oe.jsx)(zt.Description, {
                      className: At,
                      children: (0, Oe.jsx)(a, {
                        text: s.rareOverlayStyleDescription,
                        params: {
                          vehicleInfo: (0, Oe.jsx)(zt.Description.Vehicle, {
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
                    className: $t,
                    onClick: o,
                    children: s.rareOverlayButtonContinue,
                  }),
                ],
              }),
              (0, Oe.jsx)(zt.Close, { className: Dt, onClose: o }),
            ],
          }),
      ],
    })
  );
}
var Mt = (e) =>
    (0, te.useCallback)(() => {
      const t = e.current;
      if (!t) return;
      const a = t.getCachedKeyframes(),
        s = a[a.length - 1];
      void 0 !== s && t.setCurrentTime(s);
    }, [e]),
  Ht = (e, t) => {
    const a = (0, te.useRef)(t);
    ((a.current = t),
      (0, te.useEffect)(() => {
        const t = e.current;
        if (!t) return;
        const s = t.domRef;
        let n = 0,
          r = 0;
        function o() {
          const { duration: e, currentTime: t } = s;
          !Number.isFinite(e) ||
            e <= 0 ||
            ((r = t), window.clearTimeout(n), (n = window.setTimeout(i, 1e3 * (e - t) + 500)));
        }
        function i() {
          s.ended ||
            (s.currentTime > r
              ? o()
              : (!(function () {
                  const {
                    buffered: e,
                    currentTime: t,
                    duration: a,
                    readyState: n,
                    paused: r,
                    src: o,
                  } = s;
                  console.warn(
                    `[Video] ended by timeout ${JSON.stringify({ src: o, currentTime: t, bufferedEnd: e.length > 0 ? e.end(e.length - 1) : 0, duration: a, readyState: n, paused: r })}`,
                  );
                })(),
                a.current?.()));
        }
        const c = t.on("play", o),
          l = t.on("ended", function () {
            window.clearTimeout(n);
          });
        return () => {
          (window.clearTimeout(n), c(), l());
        };
      }, [e]));
  },
  Kt = "RewardVideo_7d4ca677",
  qt = "RewardVideo_video_d1f193ab",
  Gt = "RewardVideo_video__show_7ae3a7e8";
function Qt({ className: e, style: t = {}, src: a, sound: n, show: r, onEnded: o }) {
  const i = (0, te.useRef)(null),
    c = (0, te.useRef)(!1);
  (le(i), Ht(i, o));
  const l = ((e, t) => {
    const a = Mt(e);
    return (0, te.useCallback)(() => {
      (a(), t?.());
    }, [a, t]);
  })(i, o);
  return (
    U(i, () => {
      ((c.current = !0), r && (i.current?.play(), O.sound(n)));
    }),
    (0, te.useEffect)(() => {
      r && c.current && (i.current?.play(), O.sound(n));
    }, [r, n]),
    (0, Oe.jsx)("div", {
      className: s(Kt, e),
      style: t,
      children: (0, Oe.jsx)(y, { className: s(qt, r && Gt), src: a, ref: i, onEnded: l }),
    })
  );
}
var Jt = "Count_6053cdeb";
var Ut = {
  base: "Overlay_4754cdca",
  base__big: "Overlay_base__big_354ebcfe",
  fadeIn: "Overlay_fadeIn_3c7155a",
};
var Xt = "Badge_5baf6f33";
function Yt({ children: e, className: t = "" }) {
  return (0, Oe.jsx)("div", { className: s(Xt, t), children: e });
}
((Yt.Count = function ({ count: e, text: t, className: a = "", style: n = {} }) {
  return (0, Oe.jsx)("div", {
    className: s(Jt, a),
    style: n,
    children: (0, Oe.jsx)(C, { text: t, binding: { count: e }, formatWithBrackets: !0 }),
  });
}),
  (Yt.Overlay = function ({ reward: e, size: t, className: a = "" }) {
    const { name: n, overlayType: r } = e;
    return (0, Oe.jsx)("div", {
      className: s(Ut.base, !P.includes(n) && Ut[`base__${t}`], a),
      style: { backgroundImage: `url(${$(t, n, r)})` },
    });
  }));
var Zt = "Icon_2beee90a";
function ea({ icon: e, sizes: t, className: a = "" }) {
  return (0, Oe.jsx)("div", {
    className: s(Zt, a),
    style: { backgroundImage: `url(${e})`, width: t.width, height: t.height },
  });
}
var ta = "Reward_21f091ec",
  aa = "Reward_count_298a4419",
  sa = (e, t) => {
    const { name: a, isRent: s } = e;
    return a === D.vehicles && t === i.Big
      ? "R.images.gui.maps.icons.quests.bonuses.big.vehicles" + (s ? "_rent" : "")
      : a === D.customizations && t === i.Big
        ? L({ ...e, id: 0 }, t)
        : L(e, t);
  },
  na = (e, t) => {
    if (t === i.Big)
      switch (e) {
        case D.tokens:
        case D.tmanToken:
          return { right: "-7%", bottom: "-12%" };
        default:
          return { right: "0", bottom: "-5rem" };
      }
    return { right: "13%", bottom: "1%" };
  };
function ra({ reward: e, sizes: t, countText: a, className: n = "" }) {
  const { count: r, name: o, overlayType: i } = e,
    c =
      o === D.premiumPlus
        ? { height: t.premDaysHeight || t.rewardHeight, width: t.premDaysWidth || t.rewardWidth }
        : { height: t.rewardHeight, width: t.rewardWidth };
  return (0, Oe.jsxs)(Yt, {
    className: s(ta, n),
    children: [
      (0, Oe.jsx)(ea, { icon: sa(e, t.imageSize), sizes: c }),
      r > 1 &&
        (0, Oe.jsx)(Yt.Count, {
          count: e.count,
          text: a,
          className: aa,
          style: { fontSize: t.countHeight, ...na(o, t.imageSize) },
        }),
      i && (0, Oe.jsx)(Yt.Overlay, { reward: e, size: t.imageSize }),
    ],
  });
}
var oa = [l.Vehicles, l.TmanToken];
export {
  se as C,
  ie as S,
  _e as _,
  Mt as a,
  le as b,
  lt as c,
  Ke as d,
  Le as f,
  he as g,
  xe as h,
  Qt as i,
  at as l,
  Ne as m,
  ra as n,
  Ft as o,
  je as p,
  ea as r,
  ht as s,
  oa as t,
  et as u,
  ue as v,
  ae as w,
  ce as x,
  ve as y,
};
