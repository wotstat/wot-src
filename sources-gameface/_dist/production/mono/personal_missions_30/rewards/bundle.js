import { r as e } from "../chunks/rolldown-runtime.js";
import {
  B as a,
  Ct as s,
  D as r,
  E as t,
  G as n,
  Ht as i,
  Jt as o,
  K as l,
  L as d,
  Lt as c,
  Mt as _,
  O as m,
  Ot as u,
  Q as p,
  R as h,
  T as b,
  U as g,
  Wt as w,
  X as v,
  an as f,
  at as R,
  bt as y,
  cn as N,
  ct as x,
  dn as O,
  et as T,
  ft as j,
  gt as I,
  in as S,
  lt as A,
  m as P,
  mt as E,
  nn as H,
  on as C,
  ot as k,
  pt as V,
  q as M,
  rn as $,
  sn as B,
  tn as W,
  tt as L,
  un as z,
  w as D,
  xt as G,
  zt as q,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { a as K } from "../chunks/vendor.js";
import { a as U, i as F, r as Y } from "../chunks/helpers.js";
import { t as J } from "../chunks/style_bonus_model.js";
var Q = e(z(), 1),
  X = (e) => () => {
    const { steps: a, autoStart: s = !0 } = e,
      r = (0, Q.useRef)(null),
      t = (0, Q.useRef)("idle"),
      n = (0, Q.useRef)([]),
      i = I(),
      o = R(),
      l = k(),
      d = (0, Q.useMemo)(() => {
        const e = a[Symbol.iterator](),
          s = () => {
            const a = e.next();
            if (a.done) return ((t.current = "end"), void i.trigger("end"));
            n.current.includes(a.value.name)
              ? s()
              : (o.run(() => {
                  if (r.current) {
                    if (
                      (r.current.classList.add(a.value.name),
                      i.trigger("change", a.value),
                      a.value.stopNextSteps)
                    )
                      return ((t.current = "paused"), void i.trigger("pause"));
                    s();
                  } else
                    console.error(
                      `${a.value.name} step don't know on what rootRef it should be set`,
                    );
                }, a.value.delay),
                (t.current = "running"));
          };
        return {
          rootRef: r,
          steps: a,
          stepsToSkip: n,
          events: { on: i.on, off: i.off },
          start: () => {
            (s(), i.trigger("start"));
          },
          resume: () => {
            "paused" === t.current
              ? (s(), i.trigger("resume"))
              : console.warn(
                  "api.resume() should be called only after paused animation, ignore resume() call",
                );
          },
          skipAll: () => {
            (o.clear(),
              l.run(() => {
                (a.forEach((e) => {
                  r.current
                    ? r.current.classList.add(e.name)
                    : console.error(`${e} tried to be set, but rootRef was not received in api`);
                }),
                  (t.current = "end"),
                  i.trigger("end"));
              }));
          },
        };
      }, [o, i, l, a]);
    return (
      E(() => {
        s && d.start();
      }),
      d
    );
  },
  Z = new Set([r.Small, r.Big]),
  ee = (e) => ({
    index: e.index,
    name: e.name,
    image: (a) =>
      ((e, a) => {
        switch (e.name) {
          case "customizations":
            return "projectionDecal" === e.icon
              ? `R.images.gui.maps.icons.quests.bonuses.${a}.${e.icon}`
              : Z.has(a)
                ? `R.images.gui.maps.icons.quests.bonuses.${a}.style`
                : `R.images.gui.maps.icons.personal_missions_30.rewards.${a}.style_${e.icon}`;
          case J:
            return Z.has(a)
              ? `R.images.gui.maps.icons.quests.bonuses.${a}.style_3d`
              : `R.images.gui.maps.icons.personal_missions_30.rewards.${a}.style_3d_${e.icon}`;
          case "attachment":
            return `R.images.gui.maps.vehicles.attachments.${a}.${e.icon}`;
          default:
            return D(e, a);
        }
      })(e, a),
    value: e.value,
    label: e.label,
    icon: e.icon,
    valueType: t(e.name),
    tooltipArgs: b(
      { [F]: e.tooltipId },
      O.resolve("views").read((e) =>
        e.common.tooltip_window.backport_tooltip_content.BackportTooltipContent("resId"),
      ),
    ),
  }),
  ae = 16 / 9,
  se = (e, a) => {
    const s = e / a;
    return {
      width: `${s > 1.7777777777777777 ? e : a * ae}rem`,
      height: `${s < 1.7777777777777777 ? a : e / ae}rem`,
    };
  },
  re = {
    gui_random_reward_appear: L("gui_random_reward_appear"),
    gui_hangar_simple_execution_screen: L("gui_hangar_simple_execution_screen"),
    vid_pm_o08_s15: L("vid_pm_o08_s15"),
    vid_pm_o09_s15: L("vid_pm_o09_s15"),
    vid_pm_o10_s15: L("vid_pm_o10_s15"),
    vid_pm_o11_s15: L("vid_pm_o11_s15"),
    vid_pm_resume: L("vid_pm_resume"),
    vid_pm_pause: L("vid_pm_pause"),
    stopIntro: L("vid_pm_stop"),
  },
  [te, ne] = p()(
    ({ observableModel: e }) => {
      const a = {
          root: e.object(),
          vehicle: e.object("vehicle"),
          rewards: e.transform((e) => i(e, ee), "rewards"),
        },
        s = c.box(!1),
        r = v.model(() => {
          const e = a.root.get().type;
          return e === U.OPERATION || e === U.VEHICLE_PART
            ? []
            : q(a.rewards.get(), (e, a) => a < 4);
        }),
        t = v.model(() =>
          a.root.get().type === U.OPERATION
            ? a.rewards.get()
            : q(a.rewards.get(), (e, a) => a >= 4),
        );
      return {
        ...a,
        introVideoPlaying: s,
        computes: { mainRegularRewards: r, additionalRewards: t },
      };
    },
    ({ model: e, externalModel: a }) => ({
      close: a.createCallbackNoArgs("close"),
      goToOperation: a.createCallbackNoArgs("goToOperation"),
      goToVehicle: a.createCallbackNoArgs("goToVehicle"),
      disableVideoOverlaySound: a.createCallbackNoArgs("disableVideoOverlaySound"),
      setIntroVideoPlaying: _((a) => e.introVideoPlaying.set(a)),
    }),
  ),
  ie = G(),
  oe = "showBack",
  le = "showSubtitle",
  de = "showTitle",
  ce = "showTankName",
  _e = "showRibbon",
  me = "showMainRewards",
  ue = "showMainRewardsLabels",
  pe = "showAdditionalTitle",
  he = "showNextOperation",
  be = "showAdditionalRewards",
  ge = "showButtons",
  we = [_e, me, ue],
  ve = [pe, be],
  fe = (0, Q.createContext)(null);
function Re() {
  const e = (0, Q.useContext)(fe);
  if (null === e)
    throw new Error(
      "useAnimationApi was called in component, which is not wrapped in AnimationProvider",
    );
  return e;
}
var ye = X({
    steps: [
      { name: oe, delay: 0 },
      { name: le, delay: 200 },
      { name: de, delay: 200 },
      { name: _e, delay: 200 },
      { name: me, delay: 200 },
      { name: ue, delay: 200 },
      { name: pe, delay: 100 },
      { name: be, delay: 200, stopNextSteps: !0 },
      { name: ge, delay: 0 },
    ],
  }),
  Ne = K(function ({ children: e }) {
    const a = ye();
    return (0, ie.jsx)(fe.Provider, { value: a, children: e });
  }),
  xe = X({
    steps: [
      { name: oe, delay: 0 },
      { name: le, delay: 200 },
      { name: de, delay: 200 },
      { name: _e, delay: 200 },
      { name: me, delay: 200 },
      { name: ue, delay: 200 },
      { name: pe, delay: 100 },
      { name: be, delay: 200, stopNextSteps: !0 },
      { name: he, delay: 200 },
      { name: ge, delay: 200 },
    ],
  }),
  Oe = K(function ({ children: e }) {
    const a = xe();
    return (0, ie.jsx)(fe.Provider, { value: a, children: e });
  }),
  Te = X({
    steps: [
      { name: de, delay: 200 },
      { name: ce, delay: 200 },
      { name: pe, delay: 100 },
      { name: be, delay: 200, stopNextSteps: !0 },
      { name: ge, delay: 200 },
    ],
    autoStart: !1,
  }),
  je = K(function ({ children: e }) {
    const a = Te();
    return (0, ie.jsx)(fe.Provider, { value: a, children: e });
  }),
  Ie = K(function ({ children: e }) {
    const { model: a } = ne(),
      { type: s, nextOperationName: r } = a.root.get();
    switch (!0) {
      case s === U.OPERATION:
        return (0, ie.jsx)(je, { children: e });
      case s === U.OPERATION_WITH_HONORS && Boolean(r):
        return (0, ie.jsx)(Oe, { children: e });
      default:
        return (0, ie.jsx)(Ne, { children: e });
    }
  });
var Se = K(function ({
    reward: e,
    onAnimationStart: a,
    onAnimationEnd: t,
    index: n,
    className: i,
  }) {
    const { model: o } = ne(),
      { type: l } = o.root.get(),
      d = T(),
      { breakpoint: c } = y(),
      _ = (function (e, a) {
        return e === U.OPERATION ? r.Big : Y(a, s.medium) ? r.Small : r.Big;
      })(l, c.weight),
      [m, u] = A(() => ({
        from: { transform: "translateY(20rem)", opacity: 0, pointerEvents: "none" },
        config: { duration: 400, easing: B.easeOutCirc },
        onStart: () => {
          (d.play("gui_random_reward_appear", { target: "Additional reward" }), a?.());
        },
        onRest: t,
      })),
      p = Re();
    return (
      (0, Q.useEffect)(() => {
        const e = (e) => {
          e.name === be &&
            u.start({
              transform: "translateY(0rem)",
              opacity: 1,
              pointerEvents: "auto",
              delay: 100 * n,
            });
        };
        return (
          p.events.on("change", e),
          () => {
            p.events.off("change", e);
          }
        );
      }, [p.events, u, n]),
      (0, ie.jsx)(x.div, {
        className: i,
        style: m,
        children: (0, ie.jsx)(P, { ...e, size: _, image: e.image(_) }, n),
      })
    );
  }),
  Ae = "AdditionalRewards_ffae6df",
  Pe = "AdditionalRewards_title_2d8eb236",
  Ee = "AdditionalRewards_list_81a45598",
  He = "AdditionalRewards_reward_ed90708c",
  Ce = K(function (e) {
    const { model: s } = ne(),
      r = Re();
    return (0, ie.jsxs)("div", {
      className: N(Ae, e.className),
      children: [
        (0, ie.jsx)(a, { path: "personal_missions_30.rewards.additional", className: Pe }),
        (0, ie.jsx)("div", {
          className: Ee,
          children: i(s.computes.additionalRewards(), (e, a, s) =>
            (0, ie.jsx)(
              Se,
              {
                index: a,
                reward: e,
                onAnimationEnd: () => a === s.length - 1 && r.resume(),
                className: He,
              },
              a,
            ),
          ),
        }),
      ],
    });
  }),
  ke = {
    base: "Buttons_82277d53",
    button: "Buttons_button_2eb74e89",
    text: "Buttons_text_981ee64f",
  },
  Ve = { base: ke.button, content: ke.text },
  Me = K(function (e) {
    const { model: a, controls: r } = ne(),
      { type: t, nextOperationName: n, buttonDisabled: i, buttonVisible: o } = a.root.get(),
      { breakpoint: l } = y(),
      c = Y(l.weight, s.medium) ? h.small : h.medium,
      _ = T(),
      m = O.resolve("strings");
    function u() {
      (_.play("stopIntro", { target: "CloseButton" }), r.close());
    }
    return (0, ie.jsxs)("div", {
      className: N(ke.base, ke[`base__${t}`], e.className),
      children: [
        (() => {
          switch (!0) {
            case t === U.VEHICLE_PART:
            case t === U.OPERATION_WITH_HONORS && Boolean(n):
              return (
                o &&
                (0, ie.jsx)(d, {
                  theme: "primary",
                  size: c,
                  onClick: () => {
                    (_.play("stopIntro", { target: "CloseButton" }), r.goToOperation());
                  },
                  disabled: i,
                  classNames: Ve,
                  children: m.readOrEmpty("personal_missions_30.rewards.buttons.goToOperation"),
                })
              );
            case t === U.CAMPAIGN_WITH_HONORS:
            case t === U.OPERATION_WITH_HONORS && !n:
              return (0, ie.jsx)(d, {
                theme: "primary",
                size: c,
                onClick: u,
                classNames: Ve,
                children: m.readOrEmpty("personal_missions_30.rewards.buttons.confirm"),
              });
            case t === U.OPERATION:
              return (0, ie.jsx)(d, {
                theme: "primary",
                size: c,
                onClick: () => {
                  (_.play("stopIntro", { target: "CloseButton" }), r.goToVehicle());
                },
                classNames: Ve,
                children: m.readOrEmpty("personal_missions_30.rewards.buttons.goToVehicle"),
              });
            default:
              console.error(`Unexpected rewards view type ${t}`);
          }
        })(),
        (() => {
          switch (!0) {
            case t === U.OPERATION_WITH_HONORS && Boolean(n):
            case t === U.OPERATION:
              return (0, ie.jsx)(d, {
                theme: "secondary",
                size: c,
                onClick: u,
                classNames: Ve,
                children: m.readOrEmpty("personal_missions_30.rewards.buttons.close"),
              });
            case t === U.VEHICLE_PART:
              return (0, ie.jsx)(d, {
                theme: o ? "secondary" : "primary",
                size: c,
                onClick: u,
                classNames: Ve,
                children: m.readOrEmpty("personal_missions_30.rewards.buttons.close"),
              });
            default:
              return null;
          }
        })(),
      ],
    });
  }),
  $e = {
    base: "VehicleName_cce06ab3",
    base__24x24: "VehicleName_base__24x24_e43b4676",
    base__24x24_metal: "VehicleName_base__24x24_metal_af74305d",
    base__48x48: "VehicleName_base__48x48_e43b4676",
    base__64x64: "VehicleName_base__64x64_a079d4e3",
    base__83x74: "VehicleName_base__83x74_1dd2aae1",
    vehicleTypeContainer: "VehicleName_vehicleTypeContainer_1421b13d",
    base__60x54: "VehicleName_base__60x54_e43b4676",
    vehicleType: "VehicleName_vehicleType_5ec4137d",
  },
  Be = "64x64",
  We = "80x80",
  Le = "83x74",
  ze = "180x135",
  De = (e) => {
    switch (e) {
      case We:
        return "vehicleTypes.large";
      case Le:
        return "vehicleTypes.big";
      case ze:
        return "vehicleTypes.huge";
      default:
        return `vehicleTypes.c_${e}`;
    }
  },
  Ge = (0, Q.memo)(function ({
    name: e,
    tier: a,
    type: s,
    size: r = Be,
    isPremium: t = !1,
    className: n,
  }) {
    const i = `${H(s)}${t ? "_elite" : ""}`;
    return (0, ie.jsxs)("div", {
      className: N($e.base, $e[`base__${r}`], n),
      children: [
        (0, ie.jsx)("div", { children: u(a) }),
        (0, ie.jsx)("div", {
          className: $e.vehicleTypeContainer,
          children: (0, ie.jsx)(g, { path: `${De(r)}.${i}`, className: $e.vehicleType }),
        }),
        (0, ie.jsx)("div", { children: e }),
      ],
    });
  }),
  qe = {
    base: "Header_a3ec173b",
    subTitle: "Header_subTitle_fcc90c2d",
    fadeIn: "Header_fadeIn_65f475ba",
    up: "Header_up_65f475ba",
    title: "Header_title_63b15d15",
    honorsBack: "Header_honorsBack_6ebc07c1",
    vehicleName: "Header_vehicleName_17df3d4c",
    upScale: "Header_upScale_65f475ba",
    rotate: "Header_rotate_65f475ba",
  },
  Ke = new Set([U.OPERATION_WITH_HONORS, U.CAMPAIGN_WITH_HONORS]),
  Ue = new Set([U.VEHICLE_PART, U.OPERATION_WITH_HONORS, U.CAMPAIGN_WITH_HONORS]),
  Fe = K(function (e) {
    const { model: s } = ne(),
      { type: r, operationName: t, campaignName: n } = s.root.get(),
      i = s.vehicle.get(),
      o = O.resolve("intl"),
      l = Re(),
      d = T();
    return (
      (0, Q.useEffect)(() => {
        const e = (e) => {
          e.name === de && d.play("gui_hangar_simple_execution_screen", { target: "Main reward" });
        };
        return (l.events.on("change", e), () => l.events.off("change", e));
      }, [l.events, d]),
      (0, ie.jsxs)("div", {
        className: N(qe.base, qe[`base__${r}`], e.classname),
        children: [
          Ke.has(r) &&
            (0, ie.jsx)(g, {
              path: "personal_missions_30.rewards.honors_title_back",
              className: qe.honorsBack,
            }),
          Ue.has(r) &&
            (0, ie.jsx)(a, {
              path: `personal_missions_30.rewards.subTitle.${r}`,
              params: { name: r === U.CAMPAIGN_WITH_HONORS ? n : t },
              className: qe.subTitle,
            }),
          (0, ie.jsx)(a, {
            path: `personal_missions_30.rewards.title.${r}`,
            params: { name: o.toUpperCase(t) },
            className: qe.title,
          }),
          r === U.OPERATION &&
            (0, ie.jsx)(Ge, {
              name: i.vehicleShortName,
              type: i.vehicleType,
              tier: i.vehicleLvl,
              isPremium: i.isElite,
              className: qe.vehicleName,
            }),
        ],
      })
    );
  }),
  Ye = {
    base: "RegularMainReward_d1a37b82",
    image: "RegularMainReward_image_ca63a3d4",
    fadeIn: "RegularMainReward_fadeIn_54e4f800",
    upScale: "RegularMainReward_upScale_54e4f800",
    label: "RegularMainReward_label_a21d4175",
    info: "RegularMainReward_info_59fd3db8",
    base__attachment: "RegularMainReward_base__attachment_54e4f800",
    base__style_3d: "RegularMainReward_base__style_3d_54e4f800",
    up: "RegularMainReward_up_54e4f800",
    rotate: "RegularMainReward_rotate_54e4f800",
  };
var Je = new Set([m.BattleBadge, m.PremiumPlus, m.Customizations, J, "attachment"]);
function Qe({ reward: e }) {
  const { breakpoint: t } = y(),
    n = ((i = t.weight), Y(i, s.large) ? r.S296x222 : r.S400x300);
  var i;
  return (0, ie.jsxs)("div", {
    className: N(Ye.base, Ye[`base__${e.name}`]),
    children: [
      (0, ie.jsx)(P, {
        ...e,
        size: n,
        image: e.image(n),
        classNames: { image: Ye.image, info: Ye.info },
      }),
      Je.has(e.name) &&
        (0, ie.jsx)("div", {
          className: Ye.label,
          children:
            "style_3d" === e.name
              ? (0, ie.jsx)(a, {
                  path: "personal_missions_30.rewards.style_3d",
                  params: { name: e.label },
                })
              : e.label,
        }),
    ],
  });
}
var Xe = "VehiclePart_15b78928",
  Ze = "VehiclePart_image_f33361cd",
  ea = "VehiclePart_label_5cfdac0";
function aa(e) {
  const a = O.resolve("strings");
  return (0, ie.jsxs)("div", {
    className: Xe,
    children: [
      (0, ie.jsx)(g, {
        path: `personal_missions_30.vehicle_detail.c_1200x450.${e.id}`,
        width: 720,
        height: 270,
        adaptive: { large: { width: 1200, height: 450 } },
        className: Ze,
      }),
      (0, ie.jsx)("div", {
        className: ea,
        children: a.readOrEmpty(`personal_missions_30.detail.name.${e.id}`),
      }),
    ],
  });
}
var sa = {
    base: "MainRewards_9aca825a",
    ribbonWrapper: "MainRewards_ribbonWrapper_30eeaba3",
    ribbon: "MainRewards_ribbon_7f79f96d",
    fadeIn: "MainRewards_fadeIn_56da68ed",
    up: "MainRewards_up_56da68ed",
    list: "MainRewards_list_597b951b",
    rays: "MainRewards_rays_466e2f66",
    rotate: "MainRewards_rotate_56da68ed",
    base__operationWithHonors: "MainRewards_base__operationWithHonors_56da68ed",
    base__campaignWithHonors: "MainRewards_base__campaignWithHonors_56da68ed",
    upScale: "MainRewards_upScale_56da68ed",
  },
  ra = [U.OPERATION_WITH_HONORS, U.CAMPAIGN_WITH_HONORS],
  ta = K(function (e) {
    const { model: a } = ne(),
      { type: s, vehicleDetailName: r } = a.root.get(),
      t = T(),
      n = Re(),
      o = ra.includes(s) ? "ribbon_gold" : "ribbon";
    return (
      (0, Q.useEffect)(() => {
        const e = (e) => {
          e.name === me && t.play("gui_random_reward_appear", { target: "Main reward" });
        };
        return (n.events.on("change", e), () => n.events.off("change", e));
      }, [n.events, t]),
      (0, ie.jsxs)("div", {
        className: N(sa.base, e.className, sa[`base__${s}`]),
        children: [
          (0, ie.jsx)("div", {
            className: sa.ribbonWrapper,
            children:
              s !== U.VEHICLE_PART &&
              (0, ie.jsx)(g, {
                path: `personal_missions_30.rewards.${o}_small`,
                width: 1366,
                height: 356,
                adaptive: {
                  medium: {
                    path: `personal_missions_30.rewards.${o}_medium`,
                    width: 1600,
                    height: 417,
                  },
                  large: {
                    path: `personal_missions_30.rewards.${o}_large`,
                    width: 1920,
                    height: 500,
                  },
                },
                className: sa.ribbon,
              }),
          }),
          (0, ie.jsxs)("div", {
            className: sa.list,
            children: [
              (0, ie.jsx)("div", { className: sa.rays }),
              r
                ? (0, ie.jsx)(aa, { id: r })
                : i(a.computes.mainRegularRewards(), (e, a) => (0, ie.jsx)(Qe, { reward: e }, a)),
            ],
          }),
        ],
      })
    );
  }),
  na = "VehicleVideo_210aecbb",
  ia = "VehicleVideo_fading_d689de26",
  oa = "VehicleVideo_video_6832c75d",
  la = { 8: 40, 9: 40, 10: 36, 11: 53 },
  da = { 8: 12, 9: 13, 10: 12, 11: 14 },
  ca = O.resolve("videos"),
  _a = K(function () {
    const { model: e, controls: a } = ne(),
      { operationId: s } = e.root.get(),
      r = e.introVideoPlaying.get(),
      t = T(),
      i = (0, Q.useRef)(null),
      [l, d] = (0, Q.useState)([]),
      c = Re(),
      { screenWidthRem: _, screenHeightRem: m } = y(),
      [u, p] = j(() => {
        const e = i.current?.getCachedKeyframes();
        return !e?.length || (d(e), !1);
      });
    E(() => {
      a.setIntroVideoPlaying(!0);
      const e = W((e) => {
        e ? t.play("vid_pm_pause") : t.play("vid_pm_resume");
      });
      return (
        u(),
        () => {
          (p(), e());
        }
      );
    });
    const [h, b] = (0, Q.useState)();
    return (
      (({ enabled: e, syncFrame: a, soundStartedTimestamp: s, playerRef: r }) => {
        const t = (0, Q.useRef)(0),
          n = (0, Q.useRef)(0),
          [i, l] = (0, Q.useState)(!1),
          d = R();
        (0, Q.useEffect)(() => {
          if (!e || i) return;
          if (null === r.current || void 0 === s || void 0 === a) return;
          const c = W((e) => {
              e ? (t.current = Date.now()) : (n.current = n.current + Date.now() - t.current);
            }),
            _ = r.current.onKeyframes((e) => {
              if (e.time >= a) {
                const e = o(Date.now() - s - n.current, $, C),
                  a = Math.ceil(e);
                d.run(
                  () => {
                    (r.current?.goToAndPlay(a), l(!0));
                  },
                  o(a - e, S, f),
                );
              }
            });
          return () => {
            (_(), c(), d.clear());
          };
        }, [e, r, s, a, d, i]);
      })({ enabled: l.length > 0, playerRef: i, soundStartedTimestamp: h, syncFrame: da[s] }),
      (0, ie.jsxs)("div", {
        className: na,
        children: [
          (0, ie.jsx)("div", { className: ia }),
          (0, ie.jsx)(n, {
            ref: i,
            src: ca.readOrEmpty(`personal_missions_30.rewards_screen.operation_${s}`),
            autoplay: !0,
            isPrebufferKeyframes: Boolean(l.length),
            style: se(_, m),
            onPlay: () => {
              void 0 === h &&
                (b(Date.now()), t.play(`vid_pm_o${s.toString().padStart(2, "0")}_s15`));
            },
            onEnded: () => {
              (r && (c.start(), a.setIntroVideoPlaying(!1), a.disableVideoOverlaySound()),
                i.current?.goToAndPlay(la[s] ?? 0));
            },
            className: oa,
          }),
        ],
      })
    );
  }),
  ma = {
    base: "Rewards_b4f00ae2",
    base__campaignWithHonors: "Rewards_base__campaignWithHonors_f96bb2ad",
    base__operation: "Rewards_base__operation_732634ed",
    background: "Rewards_background_648064f5",
    fadeIn: "Rewards_fadeIn_405577a5",
    closeButtonWrapper: "Rewards_closeButtonWrapper_37b0a4f9",
    closeButton: "Rewards_closeButton_550ea6e3",
    rewardsContainer: "Rewards_rewardsContainer_fe9e462d",
    main: "Rewards_main_e6e4b036",
    base__vehiclePart: "Rewards_base__vehiclePart_405577a5",
    base__operationWithHonors: "Rewards_base__operationWithHonors_405577a5",
    additional: "Rewards_additional_2ae9fbc8",
    nextOperation: "Rewards_nextOperation_5eb1386a",
    divider: "Rewards_divider_9db12b94",
    buttons: "Rewards_buttons_a3bb560b",
    up: "Rewards_up_405577a5",
    upScale: "Rewards_upScale_405577a5",
    rotate: "Rewards_rotate_405577a5",
  },
  ua = K(function () {
    const { model: e, controls: s } = ne(),
      { type: r, vehicleDetailName: t, nextOperationName: n } = e.root.get(),
      i = e.computes.mainRegularRewards().length > 0 || Boolean(t),
      o = e.computes.additionalRewards().length > 0,
      l = T();
    V(w.ESCAPE, () => {
      e.introVideoPlaying.get() || (l.play("stopIntro"), s.close());
    });
    const d = Re();
    (0, Q.useEffect)(() => {
      (i || d.stepsToSkip.current.push(...we), o || d.stepsToSkip.current.push(...ve));
    }, [d.stepsToSkip, o, i]);
    return (0, ie.jsxs)("div", {
      ref: d.rootRef,
      className: N(ma.base, ma[`base__${r}`]),
      children: [
        r === U.OPERATION
          ? (0, ie.jsx)(_a, {})
          : (0, ie.jsx)(g, {
              path:
                "personal_missions_30.rewards.backgrounds." +
                (r === U.VEHICLE_PART ? "vehiclePart" : "withHonors"),
              fit: "cover",
              className: ma.background,
            }),
        (0, ie.jsx)("div", {
          className: ma.closeButtonWrapper,
          children: (0, ie.jsx)("div", {
            onClick: (e) => {
              (l.play("click", { target: "CloseButton", original: e }),
                l.play("stopIntro"),
                s.close());
            },
            onMouseEnter: (e) => {
              l.play("mouse-enter", { target: "CloseButton", original: e });
            },
            className: ma.closeButton,
          }),
        }),
        (0, ie.jsx)(Fe, {}),
        (0, ie.jsx)("div", {
          className: ma.rewardsContainer,
          children: i && (0, ie.jsx)(ta, { className: ma.main }),
        }),
        o && (0, ie.jsx)(Ce, { className: ma.additional }),
        r === U.OPERATION_WITH_HONORS &&
          (0, ie.jsx)(a, {
            path: "personal_missions_30.rewards.operationUnlocked",
            params: { name: n },
            className: ma.nextOperation,
          }),
        (0, ie.jsx)("div", { className: ma.divider }),
        (0, ie.jsx)(Me, { className: ma.buttons }),
      ],
    });
  });
M(
  (0, ie.jsx)(te, {
    children: (0, ie.jsx)(l, {
      soundsOverrides: re,
      children: (0, ie.jsx)(Ie, { children: (0, ie.jsx)(ua, {}) }),
    }),
  }),
  { fullScreen: !0 },
);
