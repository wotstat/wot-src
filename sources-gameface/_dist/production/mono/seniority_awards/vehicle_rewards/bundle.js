import { n as e } from "../chunks/rolldown-runtime.js";
import {
  $ as a,
  B as s,
  D as i,
  Dt as t,
  E as l,
  Et as c,
  F as n,
  G as o,
  H as r,
  I as d,
  K as h,
  L as _,
  M as p,
  O as m,
  P as f,
  Q as u,
  R as v,
  St as b,
  T as S,
  U as V,
  V as x,
  W as g,
  Y as w,
  a as j,
  c as C,
  ct as A,
  d as R,
  dt as y,
  et as E,
  f as N,
  gt as I,
  ht as T,
  i as k,
  j as L,
  l as D,
  lt as W,
  n as O,
  o as B,
  ot as U,
  p as F,
  q as H,
  r as M,
  s as $,
  st as K,
  t as P,
  tt as z,
  u as G,
  w as q,
  wt as Q,
  xt as X,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { t as Y } from "../chunks/sounds.js";
import { i as J, n as Z, r as ee } from "../chunks/vendor.js";
import {
  _ as ae,
  a as se,
  c as ie,
  d as te,
  f as le,
  g as ce,
  h as ne,
  i as oe,
  l as re,
  m as de,
  n as he,
  o as _e,
  p as pe,
  r as me,
  s as fe,
  u as ue,
  v as ve,
  y as be,
} from "../chunks/easings.js";
import { a as Se, i as Ve, n as xe } from "../chunks/category.js";
var ge = (function (e) {
    return (
      (e.SELECTION = "selection"),
      (e.VIEW_REWARD_AFTER_SELECTION = "viewRewardAfterSelection"),
      (e.VIEW_REWARD = "viewReward"),
      e
    );
  })({}),
  we = e(c(), 1),
  je = (e) => (e === ge.SELECTION ? ie : fe),
  [Ce, Ae] = g()(
    ({ observableModel: e }) => {
      const a = {
        root: e.object(),
        vehicles: e.array("vehicles"),
        previousVehicleIndex: T.box(0),
        selectedVehicleIndex: T.box(0),
        selectedVehicleId: T.box(e.array("vehicles").get()[0]?.value.vehicleId),
      };
      return {
        ...a,
        computes: {
          vehiclesLength: V(() => a.vehicles.get().length),
          shopState: V(() => a.root.get().shopOnOpenState),
        },
      };
    },
    ({ externalModel: e, model: a }) => ({
      openShop: e.createCallbackNoArgs("onShopBtnClick"),
      moreRewards: e.createCallbackNoArgs("onMoreRewards"),
      goToHangar: e.createCallbackNoArgs("onGoToHangar"),
      selectVehicleReward: e.createCallback((e) => ({ selectedId: e }), "onSelectVehicleReward"),
      setPreviousVehicleIndex: y((e) => {
        a.previousVehicleIndex.get() !== e && a.previousVehicleIndex.set(e);
      }),
      setSelectedVehicleIndex: y((e) => {
        a.selectedVehicleIndex.get() !== e &&
          (a.previousVehicleIndex.set(a.selectedVehicleIndex.get()), a.selectedVehicleIndex.set(e));
      }),
    }),
  ),
  Re = e(f(), 1),
  ye = (function (e) {
    return (
      (e.Selection = "selection"),
      (e.ViewRewardAfterSelection = "viewRewardAfterSelection"),
      (e.ViewReward = "viewReward"),
      e
    );
  })({}),
  Ee = (e) => {
    switch (e) {
      case ge.SELECTION:
        return "selection";
      case ge.VIEW_REWARD_AFTER_SELECTION:
        return "viewRewardAfterSelection";
      case ge.VIEW_REWARD:
        return "viewReward";
    }
  },
  Ne = "TOOLTIP_VEHICLE_REWARD",
  Ie = "VehicleRole_b05c9386",
  Te = "VehicleRole_icon_543aab92",
  ke = "VehicleRole_label_f7a3770c",
  Le = K(),
  De = ({ roleKey: e, vehicleCD: a }) => {
    const s = b(e),
      i = t.resolve("strings"),
      l = t.resolve("views"),
      c = U({ value: N.x16x16 }, { extraLarge: { value: N.x24x24 } }),
      n = w({
        contentId: l.read((e) => e.lobby.ranked.tooltips.RankedBattlesRolesTooltipView("resId")),
        args: { tooltipId: "vehicleRoles", vehicleCD: a },
      }),
      o = e.split("_").pop() ?? "";
    return (0, Le.jsxs)("div", {
      className: Ie,
      ...n,
      children: [
        (0, Le.jsx)(R, { classNames: { base: Te }, roleKey: o, size: c.value }),
        (0, Le.jsx)("div", {
          className: ke,
          children: i.readOrEmpty(`menu.roleExp.roleGroupName.${s}`),
        }),
      ],
    });
  },
  We = "VehicleDescription_283aa4df",
  Oe = "VehicleDescription_role_67f72bc6",
  Be = "VehicleDescription_description_e39f2e26",
  Ue = ({ vehicleCD: e, roleKey: a, description: s, onSubmit: i }) => {
    const l = t.resolve("strings"),
      c = U({ value: d.medium }, { medium: { value: d.large } });
    return (0, Le.jsxs)("div", {
      className: We,
      children: [
        a &&
          (0, Le.jsx)("div", {
            className: Oe,
            children: (0, Le.jsx)(De, { roleKey: a, vehicleCD: e }),
          }),
        (0, Le.jsx)("div", { className: Be, children: s }),
        (0, Le.jsx)(n, {
          size: c.value,
          onClick: i,
          theme: _.primary,
          soundTarget: "rewards-view:button",
          children: l.readOrEmpty("seniority_awards.rewardsView.textButton.select"),
        }),
      ],
    });
  },
  Fe = {
    base: "Vehicle_b9c2b42d",
    base__selection: "Vehicle_base__selection_1df9346b",
    container: "Vehicle_container_ed28223e",
    base__big: "Vehicle_base__big_c03ad304",
    base__afterSelection: "Vehicle_base__afterSelection_c03ad304",
    imageContainer: "Vehicle_imageContainer_52ba8252",
    image: "Vehicle_image_e5ac6b8e",
    base__submitted: "Vehicle_base__submitted_c03ad304",
    fadeOut: "Vehicle_fadeOut_c03ad304",
    shadowContainer: "Vehicle_shadowContainer_45fbfb0",
    shadow: "Vehicle_shadow_b3e43bc4",
    content: "Vehicle_content_9ce7dd14",
    information: "Vehicle_information_1c29f629",
    name: "Vehicle_name_773484cf",
    nameWithRole: "Vehicle_nameWithRole_c8b8f3a7",
    text: "Vehicle_text_5b1ae1ef",
    flag: "Vehicle_flag_a062c270",
    effectContainer: "Vehicle_effectContainer_6ee3eade",
    smokeEffect: "Vehicle_smokeEffect_77ad5868",
    scaleAndFade: "Vehicle_scaleAndFade_c03ad304",
    raysAppearance: "Vehicle_raysAppearance_c03ad304",
    rotate: "Vehicle_rotate_c03ad304",
    fadeInWithScale: "Vehicle_fadeInWithScale_c03ad304",
    slideUp: "Vehicle_slideUp_c03ad304",
    slideDown: "Vehicle_slideDown_c03ad304",
    slideRibbonUp: "Vehicle_slideRibbonUp_c03ad304",
    fadeIn: "Vehicle_fadeIn_c03ad304",
    scale: "Vehicle_scale_c03ad304",
  },
  He = ({
    index: e,
    name: a,
    longName: s,
    techName: t,
    type: l,
    tier: c,
    isPremium: n,
    nation: r,
    vehicleCD: d,
    roleKey: h,
    description: _,
    onRestAnimation: p,
    onStartAnimation: m,
    size: f = "medium",
    state: b = ye.ViewReward,
    isEnabledSound: S = !0,
    previousTechName: V = null,
    onSubmitBtnClick: x,
  }) => {
    const [g, w] = (0, we.useState)(!1),
      j = q(ie),
      C = b === ye.Selection,
      A = b === ye.ViewRewardAfterSelection,
      R = t !== V,
      y = C && s ? s : a,
      N = o(),
      I = z(t, {
        from: A ? { opacity: 0, scale: 0.5 } : { opacity: 0, transform: "translate(30rem)" },
        enter: A ? { opacity: 1, scale: 1 } : { opacity: 1, transform: "translateX(0%)" },
        delay: 700 * e,
        config: { duration: A ? 700 : 1e3, easing: A ? he : me },
        onStart: () => {
          (S && N.play("rewardAppear", { target: "vehicle" }), m?.(e));
        },
        onRest: () => {
          p(e);
        },
      }),
      T = z(t, {
        from: { opacity: 1 },
        enter: { opacity: 0 },
        delay: 500 * e,
        config: { duration: 1e3, easing: me },
      }),
      k = E({
        from: { opacity: 0 },
        to: { opacity: 1 },
        reset: C && R,
        delay: 700 * e + (R ? 0 : 500),
        config: { duration: 500, easing: me },
      }),
      L = H({ args: (0, we.useMemo)(() => ({ vehicleCD: d, tooltipId: Ne }), [d]) });
    return (0, Le.jsxs)("div", {
      className: (0, Re.default)(
        Fe.base,
        Fe[`base__${f}`],
        C && Fe.base__selection,
        A && Fe.base__afterSelection,
        g && Fe.base__submitted,
      ),
      children: [
        A &&
          (0, Le.jsx)("div", {
            className: Fe.effectContainer,
            children: (0, Le.jsx)("div", { className: Fe.smokeEffect }),
          }),
        (0, Le.jsxs)("div", {
          className: Fe.container,
          ...L,
          children: [
            R &&
              T((e) =>
                (0, Le.jsx)(u.div, {
                  className: Fe.imageContainer,
                  style: e,
                  children:
                    V &&
                    (0, Le.jsx)(v, {
                      className: Fe.image,
                      path: `seniorityAwards.rewards.vehicles.${V}`,
                    }),
                }),
              ),
            I((e) =>
              (0, Le.jsx)(u.div, {
                className: Fe.imageContainer,
                style: e,
                children: (0, Le.jsx)(v, {
                  className: Fe.image,
                  path: `seniorityAwards.rewards.vehicles.${t}`,
                }),
              }),
            ),
          ],
        }),
        (0, Le.jsxs)(u.div, {
          style: k,
          className: Fe.information,
          children: [
            (0, Le.jsx)("div", {
              className: Fe.shadowContainer,
              children: (0, Le.jsx)("div", { className: Fe.shadow }),
            }),
            (0, Le.jsxs)("div", {
              className: Fe.content,
              children: [
                (0, Le.jsxs)(D, {
                  className: C && h ? Fe.name : Fe.nameWithRole,
                  children: [
                    (0, Le.jsx)(v, { className: Fe.flag, path: `flags.x40x30.${r}` }),
                    (0, Le.jsx)(D.Level, { value: c, className: Fe.text }),
                    F(l) && (0, Le.jsx)(D.Type, { type: l, premium: n }),
                    (0, Le.jsx)(D.Name, { className: Fe.text, children: y }),
                  ],
                }),
                C &&
                  (0, Le.jsx)(Ue, {
                    vehicleCD: d,
                    roleKey: h,
                    description: _,
                    onSubmit: () => {
                      (w(!0),
                        x &&
                          (j({
                            action: i.Click,
                            item: re.SelectButton,
                            parentScreen: ue.VehicleSelectionView,
                          }),
                          x()));
                    },
                  }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  Me = {
    base: "SelectedVehicleResolver_6c55a431",
    container: "SelectedVehicleResolver_container_44df0efb",
    item: "SelectedVehicleResolver_item_d7a9e223",
    fadeOut: "SelectedVehicleResolver_fadeOut_271773fb",
    raysAppearance: "SelectedVehicleResolver_raysAppearance_271773fb",
    rotate: "SelectedVehicleResolver_rotate_271773fb",
    fadeInWithScale: "SelectedVehicleResolver_fadeInWithScale_271773fb",
    slideUp: "SelectedVehicleResolver_slideUp_271773fb",
    slideDown: "SelectedVehicleResolver_slideDown_271773fb",
    slideRibbonUp: "SelectedVehicleResolver_slideRibbonUp_271773fb",
    fadeIn: "SelectedVehicleResolver_fadeIn_271773fb",
    scale: "SelectedVehicleResolver_scale_271773fb",
  },
  $e = J(({ onAnimationEnd: e, onSelect: a }) => {
    const { model: s } = Ae(),
      i = s.vehicles.get(),
      t = s.computes.vehiclesLength(),
      l = s.selectedVehicleIndex.get() > t - 1 ? 0 : s.selectedVehicleIndex.get(),
      c = s.previousVehicleIndex.get() > t - 1 ? 0 : s.previousVehicleIndex.get();
    if (!i[c] || !i[l]) return;
    const n = i[c].value.techName,
      [o, r] = (0, we.useState)("active");
    (0, we.useEffect)(() => {
      "end" === o && e?.();
    }, [e, o]);
    return (0, Le.jsx)("div", {
      className: (0, Re.default)(Me.base, "selectionSubmitted" === o && Me.base__submitted),
      children: (0, Le.jsx)("div", {
        className: Me.container,
        children: (0, Le.jsx)("div", {
          className: Me.item,
          children: (0, Le.jsx)(He, {
            ...i[l].value,
            index: 0,
            onRestAnimation: () => {
              r("end");
            },
            size: "big",
            isEnabledSound: !1,
            state: ye.Selection,
            previousTechName: n,
            onSubmitBtnClick: () => {
              (r("selectionSubmitted"), a && a());
            },
          }),
        }),
      }),
    });
  }),
  Ke = {
    base: "Vehicles_ca1a88d1",
    base__afterSelection: "Vehicles_base__afterSelection_663382d1",
    container: "Vehicles_container_505e9522",
    scrollWrapper: "Vehicles_scrollWrapper_4dbebb39",
    scrollContent: "Vehicles_scrollContent_1d2eacd2",
    scrollList: "Vehicles_scrollList_d435e629",
    scrollList__disabled: "Vehicles_scrollList__disabled_d3f8b9a7",
    scrollLeftButton: "Vehicles_scrollLeftButton_59391c95",
    scrollRightButton: "Vehicles_scrollRightButton_9499e50f",
    scrollTrack: "Vehicles_scrollTrack_a2e8afe6",
    item: "Vehicles_item_1d2eacd2",
    item__offset: "Vehicles_item__offset_496597b",
    item__big: "Vehicles_item__big_cf410e18",
    bar: "Vehicles_bar_1733848b",
    bar__visible: "Vehicles_bar__visible_2181b307",
    fadeOut: "Vehicles_fadeOut_7f03fbab",
    raysAppearance: "Vehicles_raysAppearance_7f03fbab",
    rotate: "Vehicles_rotate_7f03fbab",
    fadeInWithScale: "Vehicles_fadeInWithScale_7f03fbab",
    slideUp: "Vehicles_slideUp_7f03fbab",
    slideDown: "Vehicles_slideDown_7f03fbab",
    slideRibbonUp: "Vehicles_slideRibbonUp_7f03fbab",
    fadeIn: "Vehicles_fadeIn_7f03fbab",
    scale: "Vehicles_scale_7f03fbab",
  },
  Pe = J(({ isStoppedScrolling: e, onScrollChange: s, onAnimationEnd: i }) => {
    const { model: t } = Ae(),
      l = t.root.get().viewState === ge.VIEW_REWARD_AFTER_SELECTION,
      { api: c } = C(),
      n = t.vehicles.get(),
      o = (0, we.useRef)([]),
      r = (0, we.useRef)(null),
      [d, h] = (0, we.useState)("active"),
      _ = "active" === d;
    (0, we.useEffect)(() => {
      e && h("activeWithoutScroll");
    }, [e]);
    const p = (0, we.useCallback)(() => {
        s(c.animationScroll.scrollPosition.get());
      }, [s, c.animationScroll.scrollPosition]),
      m = "end" === d,
      f = (0, we.useCallback)(
        (e) => {
          m && c.handleMouseWheel(e);
        },
        [c, m],
      );
    (0, we.useEffect)(
      () => (
        c.events.on("change", p),
        window.addEventListener("resize", p),
        window.addEventListener("wheel", f),
        () => {
          (c.events.off("change", p),
            window.removeEventListener("resize", p),
            window.removeEventListener("wheel", f));
        }
      ),
      [c.events, p, f],
    );
    const u = (0, we.useCallback)(
        (e, a) => {
          const s = r.current;
          (s ? Math.round(s.getBoundingClientRect().right) : 0) < e &&
            (h("pause"), c.applyScroll(c.animationScroll.scrollPosition.goal + a), h("active"));
        },
        [c],
      ),
      v = (0, we.useCallback)(
        (e) => {
          if (0 === e || !_) return;
          const a = o.current[e - 1],
            s = o.current[e];
          a && s && u(Math.round(s.getBoundingClientRect().right), a.offsetWidth);
        },
        [_, u],
      ),
      b = (0, we.useCallback)(
        (e) => {
          e + 1 === n.length && h("end");
        },
        [n.length],
      );
    if (
      ((0, we.useEffect)(() => {
        m && i?.();
      }, [i, m]),
      n[0])
    )
      return (0, Le.jsx)("div", {
        className: (0, Re.default)(Ke.base, l && Ke.base__afterSelection),
        children: (0, Le.jsx)("div", {
          className: Ke.container,
          ref: r,
          children: l
            ? (0, Le.jsx)(He, {
                ...n[0].value,
                index: 0,
                onRestAnimation: b,
                size: "big",
                isEnabledSound: _,
                state: ye.ViewRewardAfterSelection,
              })
            : (0, Le.jsxs)("div", {
                className: (0, Re.default)(Ke.scrollList, "end" !== d && Ke.scrollList__disabled),
                children: [
                  (0, Le.jsx)(B, {
                    classNames: { wrapper: Ke.scrollWrapper, content: Ke.scrollContent },
                    children: (0, Le.jsx)(a, {
                      pause: "pause" === d,
                      children: I(n, (e, a) => {
                        const s = 1 === n.length ? "big" : "medium";
                        return (0, Le.jsx)(
                          "div",
                          {
                            ref: (e) => {
                              o.current[a] = e;
                            },
                            className: (0, Re.default)(Ke.item, Ke.item__offset, Ke[`item__${s}`]),
                            children: (0, Le.jsx)(He, {
                              ...e,
                              index: a,
                              onRestAnimation: b,
                              onStartAnimation: v,
                              size: s,
                              isEnabledSound: _,
                            }),
                          },
                          e.vehicleCD,
                        );
                      }),
                    }),
                  }),
                  (0, Le.jsx)("div", {
                    className: (0, Re.default)(Ke.bar, "end" === d && Ke.bar__visible),
                    children: (0, Le.jsx)($, {}),
                  }),
                ],
              }),
        }),
      });
  }),
  ze = ({ isStoppedScrolling: e, onScrollChange: a, onAnimationEnd: s }) =>
    (0, Le.jsx)(j, {
      children: (0, Le.jsx)(Pe, { isStoppedScrolling: e, onScrollChange: a, onAnimationEnd: s }),
    }),
  Ge = "Content_5701de48",
  qe = "Content_vehicles_4f430f99",
  Qe = ({
    machineState: e,
    isFirstEnter: a,
    isStoppedScrolling: s,
    onScrollChange: i,
    onAnimationEnd: t,
    onSelectVehicle: l,
  }) => {
    const { model: c } = Ae(),
      n = o();
    return (
      (0, we.useLayoutEffect)(
        () => (
          a && n.play("vehicleRewardsViewAppear", { target: "first-enter" }),
          n.play("vehicleRewardsViewAppear", { target: "enter" }),
          () => {
            n.play("vehicleRewardsViewAppear", { target: "exit" });
          }
        ),
        [a, e, n],
      ),
      (0, we.useEffect)(() => {
        a || t();
      }, [a, t]),
      (0, Le.jsx)("div", {
        className: Ge,
        children: (0, Le.jsx)("div", {
          className: qe,
          children:
            c.root.get().viewState === ge.SELECTION
              ? (0, Le.jsx)($e, { onAnimationEnd: t, onSelect: l })
              : (0, Le.jsx)(ze, { isStoppedScrolling: s, onScrollChange: i, onAnimationEnd: t }),
        }),
      })
    );
  },
  Xe = {
    base: "VehicleSlot_f5381b3",
    flag: "VehicleSlot_flag_6032f4a",
    vehicleImage: "VehicleSlot_vehicleImage_58db275f",
    information: "VehicleSlot_information_12c38e80",
    row: "VehicleSlot_row_11c93287",
    vehicleType: "VehicleSlot_vehicleType_dc959042",
    vehicleText: "VehicleSlot_vehicleText_a59271f6",
  },
  Ye = ({
    name: e,
    techName: a,
    type: s,
    tier: t,
    isPremium: c,
    nation: n,
    vehicleCD: o,
    selected: r = !1,
  }) => {
    const [d, h] = l(ie),
      _ = de({
        args: (0, we.useMemo)(() => ({ vehicleCD: o, tooltipId: Ne }), [o]),
        onShowTooltip: () => d(i.Viewed),
        onHideTooltip: () =>
          h({
            action: i.Viewed,
            item: re.VehicleTooltip,
            parentScreen: ue.VehicleSelectionView,
            info: `vehicle_${o}`,
            timeLimit: xe,
          }),
      });
    return (0, Le.jsxs)("div", {
      className: (0, Re.default)(Xe.base, r ? Xe.base__selected : Xe.base__unselected),
      ..._,
      children: [
        (0, Le.jsx)(v, {
          className: Xe.flag,
          path: `hangar.carousel.cards.flags.x400x300.${n}`,
          position: "top left",
        }),
        (0, Le.jsx)(v, {
          className: Xe.vehicleImage,
          path: `vehicle.c_420x307.${a.toLowerCase()}`,
        }),
        (0, Le.jsxs)(D, {
          className: Xe.information,
          children: [
            (0, Le.jsxs)("div", {
              className: Xe.row,
              children: [
                (0, Le.jsx)(D.Level, { value: t, className: Xe.vehicleText }),
                F(s) &&
                  (0, Le.jsx)(D.Type, {
                    type: s,
                    size: G.x24x24,
                    premium: c,
                    className: Xe.vehicleType,
                  }),
              ],
            }),
            (0, Le.jsx)(D.Name, { className: Xe.vehicleText, children: e }),
          ],
        }),
      ],
    });
  },
  Je = "Cards_item_1511ae6d",
  Ze = "Cards_card_ae2a9340",
  ea = "Cards_statusWrapper_50cde2dc",
  aa = J(() => {
    const { model: e, controls: a } = Ae(),
      s = e.vehicles.get(),
      t =
        e.selectedVehicleIndex.get() > e.computes.vehiclesLength() - 1
          ? 0
          : e.selectedVehicleIndex.get(),
      l = k();
    (0, we.useEffect)(() => W(l.recalculate), [s?.length, l.recalculate]);
    const c = q(ie);
    return (0, Le.jsx)(Le.Fragment, {
      children: I(s, (e, s) =>
        (0, Le.jsx)(
          "div",
          {
            className: Je,
            children: (0, Le.jsx)(M, {
              className: Ze,
              classNames: { status: { wrapper: ea } },
              status: P.done,
              soundTarget: "vehicle-selection:card",
              selected: s === t,
              disableMouse: s === t,
              onClick: () =>
                ((e, s) => {
                  e !== t &&
                    (c({
                      action: i.Click,
                      item: re.VehicleTabButton,
                      parentScreen: ue.VehicleSelectionView,
                      info: `vehicle_${s}`,
                    }),
                    a.setSelectedVehicleIndex(e));
                })(s, e.vehicleCD),
              children: (0, Le.jsx)(Ye, { ...e, selected: s === t }),
            }),
          },
          e.vehicleCD,
        ),
      ),
    });
  }),
  sa = "VehiclesSelection_d3f32fd7",
  ia = "VehiclesSelection_heading_f0acb12a",
  ta = "VehiclesSelection_count_3b1cc792",
  la = "VehiclesSelection_cardsWrapper_f3be9294",
  ca = () => {
    const e = t.resolve("strings");
    return (0, Le.jsxs)("div", {
      className: sa,
      children: [
        (0, Le.jsx)(p, {
          className: ia,
          text: e.readOrEmpty("seniority_awards.rewardsView.selection.available"),
          params: { count: (0, Le.jsx)("div", { className: ta, children: 1 }) },
          upgradeLegacy: !0,
        }),
        (0, Le.jsx)(O, { className: la, children: (0, Le.jsx)(aa, {}) }),
      ],
    });
  },
  na = {
    base: "App_154e87fb",
    closeButton: "App_closeButton_9412a735",
    fadeIn: "App_fadeIn_0",
    congratulations: "App_congratulations_3d28837b",
    header: "App_header_98e1ceb6",
    header__rookie: "App_header__rookie_464699c8",
    header__collapsed: "App_header__collapsed_d32c9e6",
    info: "App_info_1e6fa110",
    fadeUp: "App_fadeUp_0",
    info__noAnimation: "App_info__noAnimation_b8edc0dd",
    years: "App_years_8e28b85c",
    years__collapsed: "App_years__collapsed_22fce1b4",
    footer: "App_footer_b2d0d8de",
    slideUp: "App_slideUp_0",
    content: "App_content_7cf6cd46",
    vehiclesSelection: "App_vehiclesSelection_fac09c2d",
    vehiclesSelection__hidden: "App_vehiclesSelection__hidden_6217b2e2",
    fadeOut: "App_fadeOut_0",
    raysAppearance: "App_raysAppearance_0",
    rotate: "App_rotate_0",
    fadeInWithScale: "App_fadeInWithScale_0",
    slideDown: "App_slideDown_0",
    slideRibbonUp: "App_slideRibbonUp_0",
    scale: "App_scale_0",
  },
  oa = (e) => (e === ge.VIEW_REWARD ? ue.RewardsScreen : ue.VehicleSelectionView),
  ra = J(() => {
    const { model: e, controls: a } = Ae(),
      { computes: s } = e,
      {
        category: t,
        maxCategory: c,
        fromEntryPoint: n,
        viewState: r,
        specialCurrencyCount: d,
        showWelcomeScreen: h,
        years: _,
      } = e.root.get(),
      p = e.vehicles.get(),
      f = o(),
      u = () => f.play("vehicleRewardsViewAppear", { target: "exit" }),
      v = q(je(r)),
      [b] = S(je(r));
    b({ action: i.Displayed, item: ue.VehicleSelectionView });
    const [V, x] = l(je(r));
    (V(i.KeyDown), V(i.Click));
    const [g, w] = (0, we.useState)("showHeader"),
      [j, C] = (0, we.useState)(h),
      { isBackgroundLoaded: R, isContentReady: y } = be();
    oe(R && j);
    const {
        imageRef: E,
        isTransitionSmooth: N,
        handleScreenTransitionStart: I,
        handleScreenTransitionEnd: T,
        handleScrollChange: k,
      } = se(),
      D = s.shopState(),
      W = D === ce.AVAILABLE,
      O = !n,
      [B] = Z(() =>
        ((e) =>
          ee({
            id: "seniority-awards",
            initial: Ee(e),
            context: { isFirstEnter: !0 },
            states: {
              viewReward: { type: "final" },
              selection: {
                on: {
                  selected: { target: "viewRewardAfterSelection", internal: !0 },
                  viewVehicles: { target: "viewReward", internal: !0 },
                },
              },
              viewRewardAfterSelection: { type: "final" },
            },
          }))(r),
      ),
      U = (e = !1) => {
        (v({ action: e ? i.KeyDown : i.Click, item: re.ShowMoreButton, parentScreen: oa(r) }),
          u(),
          a.moreRewards());
      },
      F = (e = !1) => {
        (v({
          action: e ? i.KeyDown : i.Click,
          item: W ? re.GoToShopButton : re.ConfirmButton,
          parentScreen: oa(r),
        }),
          u(),
          W && a.openShop(),
          a.moreRewards());
      },
      H = () => C(!1),
      M = r === ge.SELECTION,
      { handleCloseClick: $ } = _e({
        footerAction: j ? H : O && !M ? U : void 0,
        isAcceptAvailable: !M,
        onClose: (e = !1) => {
          (x({ action: e ? i.KeyDown : i.Click, item: re.CloseButton, parentScreen: oa(r) }),
            u(),
            X.close());
        },
        onAccept: F,
      }),
      K = (0, we.useCallback)(() => {
        w("showFooter");
      }, []);
    (0, we.useEffect)(() => {
      if ("showHeader" === g) return A(() => w("showContent"), 1e3);
    }, [g]);
    const P = j
      ? { variant: "welcome", onContinueClick: H }
      : O
        ? { variant: "moreRewards", onShowMoreClick: () => U() }
        : {
            variant: "accept",
            shopState: D,
            coinsCount: d,
            onAcceptClick: () => F(),
            onGotoHangarBtnClick: n
              ? () => {
                  (v({ action: i.Click, item: re.GoToHangarButton, parentScreen: oa(r) }),
                    u(),
                    a.goToHangar());
                }
              : void 0,
          };
    return (0, Le.jsxs)("div", {
      className: Q(na.base, na[`base__${B.value}`]),
      children: [
        (0, Le.jsx)(ve, { smooth: N, imageRef: E }),
        y &&
          (0, Le.jsxs)(Le.Fragment, {
            children: [
              !j &&
                (0, Le.jsx)("div", {
                  className: na.closeButton,
                  children: (0, Le.jsx)(m, { onClose: $ }),
                }),
              (0, Le.jsx)("div", { className: na.congratulations, children: (0, Le.jsx)(ae, {}) }),
              _ > 0 &&
                (0, Le.jsx)("div", {
                  className: Q(na.years, !j && na.years__collapsed),
                  children: (0, Le.jsx)(te, { count: _, noAnimation: !j }),
                }),
              (0, Le.jsx)("div", {
                className: Q(na.header, !j && na.header__collapsed, 0 === _ && na.header__rookie),
                children: (0, Le.jsx)(pe, {
                  category: t,
                  years: _,
                  maxCategory: c,
                  noAnimation: !j,
                  onShowTooltip: () => {
                    V(i.Viewed);
                  },
                  onHideTooltip: () => {
                    x({
                      action: i.Viewed,
                      item: re.SeniorityAwardsTooltip,
                      parentScreen: oa(r),
                      timeLimit: xe,
                    });
                  },
                }),
              }),
              0 === _ &&
                (0, Le.jsx)(L, {
                  className: Q(na.info, !j && na.info__noAnimation),
                  path: "seniority_awards.rewardsView.subTitle.info",
                }),
              ((j && "showFooter" !== g) ||
                (r !== ge.SELECTION && "showFooter" === g) ||
                "finished" === g) &&
                (0, Le.jsx)("div", {
                  className: na.footer,
                  style: { "--delay": (j ? (0 === _ ? 2.5 : 1.8) : 0) + "s" },
                  children: (0, Le.jsx)(ne, { ...P }),
                }),
              (0, Le.jsx)(le, {
                hasWelcomeScreen: j,
                onTransitionStart: I,
                onTransitionEnd: T,
                children: (0, Le.jsxs)("div", {
                  className: na.content,
                  children: [
                    "showHeader" !== g &&
                      (0, Le.jsx)(Qe, {
                        machineState: B.value,
                        isFirstEnter: B.context.isFirstEnter,
                        isStoppedScrolling: !1,
                        onScrollChange: k,
                        onAnimationEnd: K,
                        onSelectVehicle: () => {
                          (w("hideFooter"),
                            A(() => {
                              const s = e.computes.vehiclesLength() - 1,
                                i =
                                  e.selectedVehicleIndex.get() > s
                                    ? s
                                    : e.selectedVehicleIndex.get();
                              p[i] && a.selectVehicleReward(p[i].value.vehicleId);
                            }, 500));
                        },
                      }),
                    r === ge.SELECTION &&
                      (0, Le.jsx)("div", {
                        className: Q(
                          na.vehiclesSelection,
                          "hideFooter" === g && na.vehiclesSelection__hidden,
                        ),
                        children: (0, Le.jsx)(ca, {}),
                      }),
                  ],
                }),
              }),
            ],
          }),
      ],
    });
  }),
  da = h(Y);
x(
  new r()
    .add(Ce)
    .addWithProps(s, { soundsOverrides: da })
    .render((0, Le.jsx)(ra, {})),
);
