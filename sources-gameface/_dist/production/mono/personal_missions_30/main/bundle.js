import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $ as s,
  $t as a,
  A as t,
  At as i,
  B as n,
  Bt as r,
  C as o,
  Ct as l,
  D as d,
  Dt as c,
  Et as _,
  F as m,
  G as u,
  H as p,
  Ht as g,
  I as h,
  K as b,
  L as f,
  Lt as v,
  M as N,
  Mt as I,
  N as x,
  Nt as E,
  Ot as y,
  P as S,
  Q as O,
  Qt as C,
  R as w,
  Rt as j,
  S as A,
  Tt as P,
  U as T,
  V as M,
  Vt as D,
  Wt as L,
  X as V,
  Xt as k,
  Y as B,
  Yt as H,
  Zt as $,
  _ as Q,
  _t as W,
  b as q,
  bt as F,
  c as U,
  cn as Y,
  ct as G,
  d as z,
  dn as K,
  dt as X,
  en as Z,
  et as J,
  f as ee,
  g as se,
  h as ae,
  ht as te,
  it as ie,
  j as ne,
  k as re,
  kt as oe,
  l as le,
  ln as de,
  lt as ce,
  m as _e,
  mt as me,
  nn as ue,
  nt as pe,
  ot as ge,
  p as he,
  pt as be,
  q as fe,
  qt as ve,
  rt as Ne,
  s as Ie,
  sn as xe,
  st as Ee,
  tt as ye,
  u as Se,
  un as Oe,
  ut as Ce,
  v as we,
  vt as je,
  wt as Ae,
  x as Pe,
  xt as Te,
  y as Me,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { a as De, i as Le, n as Re, r as Ve, t as ke } from "../chunks/vendor.js";
import "../chunks/common.js";
import { n as Be, r as He, t as $e } from "../chunks/enums.js";
import { r as Qe, t as We } from "../chunks/helpers.js";
import { t as qe } from "../chunks/quest_separator.js";
import { t as Fe } from "../chunks/style_bonus_model.js";
var Ue = "operationId",
  Ye = "detailId",
  Ge = "animationState",
  ze = (function (e) {
    return (
      (e.ASSEMBLING = "assembling"),
      (e.MISSIONS = "missions"),
      (e.PROGRESSION = "progression"),
      e
    );
  })({}),
  Ke = (function (e) {
    return (
      (e.IDLE = "idle"),
      (e.ANIMATION_STARTED = "animationStarted"),
      (e.ASSEMBLING = "assembling"),
      (e.CONTINUE_DETAIL_INFO = "continueDetailInfo"),
      (e.CONTINUE_CLAIM_DETAIL = "continueClaimDetail"),
      (e.CONTINUE_BACK = "continueBack"),
      e
    );
  })({}),
  Xe = e(Oe(), 1),
  Ze = "leaveOperation",
  Je = "openOperation",
  es = "leaveProgression",
  ss = "switchMissions",
  as = "showMissions",
  ts = "hideMissions",
  is = "toFreeCamera",
  ns = "showProgressions",
  rs = "toDetailInfo",
  os = "showDetailInfo",
  ls = "hideDetailInfo",
  ds = "leaveAssembling",
  cs = "updateStatus",
  _s = "hideAdditionalMissions",
  ms = "showAdditionalMissions",
  us = "idle",
  ps = Re(
    Ve({
      id: "animation",
      initial: us,
      context: {
        nextOperationId: void 0,
        missionCategory: void 0,
        detailId: void 0,
        action: void 0,
        operationType: void 0,
      },
      states: {
        [us]: {
          on: {
            SWITCH_OPERATION: {
              target: Ze,
              actions: Le({
                nextOperationId: (e, s) => s.operationId,
                operationType: (e, s) => s.operationType,
              }),
            },
            TO_MISSIONS: {
              target: es,
              actions: Le({ missionCategory: (e, s) => s.missionCategory }),
            },
            TO_DETAIL_INFO: {
              target: rs,
              actions: Le({ detailId: (e, s) => s.detailId, action: (e, s) => s.action }),
            },
            HIDE_DETAIL_INFO: {
              target: ls,
              actions: Le({ action: (e, s) => s.action, detailId: (e, s) => s.detailId }),
            },
            SHOW_DETAIL_INFO: { target: os, actions: Le({ action: (e, s) => s.action }) },
            LEAVE_ASSEMBLING: { target: ds, actions: Le({ detailId: (e, s) => s.detailId }) },
            HIDE_MISSIONS: { target: ts },
            SWITCH_MISSIONS: { target: ss },
            TO_FREE_CAMERA: { target: is },
            UPDATE_STATUS: { target: cs },
            HIDE_ADDITIONAL_MISSIONS: { target: _s },
          },
        },
        [Ze]: {
          on: {
            LEAVE_OPERATION_DONE: {
              target: Je,
              actions: Le({ detailId: (e, s) => s.operationType }),
            },
          },
        },
        [Je]: { on: { TO_IDLE: { target: us } } },
        [es]: { on: { LEAVE_PROGRESSION_DONE: { target: as } } },
        [is]: { on: { TO_IDLE: { target: us } } },
        [as]: { on: { TO_IDLE: { target: us } } },
        [ss]: { on: { TO_IDLE: { target: us } } },
        [ts]: { on: { HIDE_MISSIONS_DONE: { target: ns } } },
        [ns]: { on: { TO_IDLE: { target: us } } },
        [rs]: { on: { SHOW_DETAIL_INFO: { target: os } } },
        [os]: { on: { TO_IDLE: { target: us } } },
        [ls]: {
          on: {
            TO_IDLE: { target: us },
            SHOW_DETAIL_INFO: { target: os },
            LEAVE_ASSEMBLING: { target: ds },
          },
        },
        [ds]: { on: { TO_IDLE: { target: us } } },
        [cs]: { on: { TO_IDLE: { target: us } } },
        [_s]: { on: { HIDE_ADDITIONAL_MISSIONS_DONE: { target: ms } } },
        [ms]: { on: { TO_IDLE: { target: us } } },
      },
    }),
  ),
  gs = "default",
  hs = "missions",
  bs = "claim",
  fs = "showInfo",
  vs = "back";
function Ns(e, s) {
  Promise.all(e.flat()).then(() => {
    s?.();
  });
}
var Is = "missions",
  xs = "assembling",
  Es = "progression",
  ys = { carouselButton: ye("carouselButton"), bp_slide: ye("bp_slide") },
  Ss = { step: { ...h.step, factor: 9 }, animationConfig: { ...h.animationConfig, tension: 120 } },
  Os = {
    opacity: 0,
    transform: "translateY(-20rem)",
    delay: 300,
    config: { duration: 300, easing: X.easeInQuart },
  },
  Cs = {
    opacity: 1,
    transform: "translateY(0rem)",
    delay: 300,
    config: { duration: 300, easing: X.easeOutQuart },
  },
  [ws, js] = O()(
    (e) => {
      const s = {
        ...e.observableModel.primitives([
          "activeOperationId",
          "mainScreenState",
          "cameraFlightInProgress",
          "animationState",
          "campaignName",
        ]),
        vehicle: e.observableModel.object("vehicle"),
        banner: e.observableModel.object("banner"),
        status: e.observableModel.object("status"),
        operations: e.observableModel.arrayClone("operations"),
        menuItems: e.observableModel.arrayClone("menuItems"),
        activeDetailId: v.box(""),
        currentState: v.box(
          e.observableModel.primitives(["mainScreenState"]).mainScreenState.get(),
        ),
      };
      e.cleanup(
        E(() => {
          const e = s.mainScreenState.get(),
            a = s.currentState.get(),
            t = s.animationState.get(),
            i = s.activeDetailId.get();
          switch (
            (a === Is && e === ze.PROGRESSION
              ? ps.send({ type: "HIDE_MISSIONS" })
              : a === xs && e === ze.PROGRESSION && i
                ? ps.send({ type: "HIDE_DETAIL_INFO", action: vs })
                : a === Es &&
                  e === ze.MISSIONS &&
                  j(() => {
                    s.currentState.set(Is);
                  }),
            t)
          ) {
            case Ke.ASSEMBLING:
              return ps.send({ type: "TO_FREE_CAMERA" });
            case Ke.CONTINUE_DETAIL_INFO:
              return ps.send({ type: "SHOW_DETAIL_INFO", action: fs });
            case Ke.CONTINUE_CLAIM_DETAIL:
              return ps.send({ type: "SHOW_DETAIL_INFO", action: bs });
            case Ke.CONTINUE_BACK:
              return ps.send({ type: "LEAVE_ASSEMBLING" });
          }
        }),
      );
      const a = V.model(() => {
          const e = s.operations.get(),
            a = s.activeOperationId.get();
          return e.find((e) => e.operationId === a);
        }),
        t = V.model((e) => a()?.details.find((s) => s.id === e)),
        i = V.model((e) => a()?.details.findIndex((s) => s.status === e)),
        n = V.model((e) => s.operations.get().find((s) => s.operationId === e)?.operationState),
        r = V.model(() =>
          a()?.details.reduce((e, { maxPoint: s }, a) => (e.push((e[a - 1] ?? 0) + s), e), []),
        ),
        o = V.model((e) => {
          const t = s.activeDetailId.get();
          if (!t) return;
          const i = a();
          if (!i) return;
          const n = i.details.findIndex((e) => e.id === t),
            r = e === L.ARROW_LEFT ? n - 1 : n + 1,
            o = i.details[r];
          return o ? { index: r, detail: o } : void 0;
        });
      return {
        ...s,
        computes: {
          firstDetailIndexByStatus: i,
          requiredDetailsPoint: r,
          nextActiveDetail: o,
          operationStateToPerform: n,
          activeOperation: a,
          detailById: t,
        },
      };
    },
    ({ model: e, externalModel: s }) => ({
      goBack: s.createCallbackNoArgs("onBack"),
      showVehiclePreview: s.createCallbackNoArgs("onVehiclePreview"),
      setFreeCamera: s.createCallbackNoArgs("setFreeCamera"),
      showVehicleInHangar: s.createCallbackNoArgs("showVehicleInHangar"),
      handleOperationStatusButtonClick: s.createCallbackNoArgs("onOperationStatusButtonClick"),
      playIntroVideoClick: s.createCallbackNoArgs("showOperationVehicleVideo"),
      openAdditionalMission: s.createCallbackNoArgs("onAdditionalMission"),
      showStylePreview: s.createCallback((e) => ({ styleId: e }), "showStylePreview"),
      showDetailVideo: s.createCallback((e) => ({ [Ye]: e }), "showDetailVideo"),
      showDetailInfo: s.createCallback((e) => ({ [Ye]: e }), "onDetailInfo"),
      updateAnimationState: s.createCallback((e) => ({ [Ge]: e }), "updateAnimationState"),
      changeCategory: s.createCallback((e) => ({ category: e }), "missionsModel.changeCategory"),
      openMissions: s.createCallback((e) => ({ category: e }), "onMission"),
      switchOperation: s.createCallback((e) => ({ [Ue]: e }), "onSwitchOperation"),
      claimDetail: s.createCallback((e) => ({ [Ye]: e }), "onClaimDetail"),
      mouseOver3dScene: s.createCallback((e) => e, "onMouseOver3dScene"),
      moveSpace: s.createCallback((e) => e, "onMoveSpace"),
      setActiveDetailId: I((s) => {
        e.activeDetailId.set(s);
      }),
      setCurrentState: I((s) => {
        e.currentState.set(s);
      }),
    }),
  ),
  As = Te(),
  Ps = (0, Xe.createContext)(null),
  Ts = De(function ({ children: e }) {
    const { model: s, controls: a } = js(),
      t = s.computes.activeOperation(),
      i = ke(ps, (e) => e.value),
      n = ke(ps, (e) => e.context),
      r = (0, Xe.useRef)(!1),
      o = s.cameraFlightInProgress.get(),
      l = i !== us || o,
      d = W((e) => {
        Ns(
          [
            v.start(Os),
            I.start(Os),
            g.start({ opacity: 0, config: { duration: 300, easing: xe.easeInQuart } }),
            _.start({ ...Os, delay: 240, config: { duration: 250, easing: xe.easeInQuart } }),
          ],
          e,
        );
      }),
      [c, _] = ce(() => ({
        from: { opacity: 0, transform: "translateY(20rem)" },
        config: { duration: 300, easing: xe.easeOutQuart },
      })),
      [m, u] = ce(() => ({
        from: { opacity: 0, transform: "translateY(20rem)", pointerEvents: "none" },
        config: { duration: 300, easing: xe.easeOutQuart },
      })),
      [p, g] = ce(() => ({
        from: { opacity: 0 },
        config: { duration: 300, easing: xe.easeOutQuart },
      })),
      [h, b] = ce(() => ({
        from: { opacity: 1, transform: "translateY(0rem)" },
        config: { duration: 200 },
      })),
      [f, v] = ce(() => ({
        from: { opacity: 1, transform: "translateY(0rem)" },
        config: { duration: 300, easing: xe.easeOutQuart },
      })),
      [N, I] = ce(() => ({
        from: { opacity: 0, transform: "translateY(0rem)" },
        config: { duration: 300, easing: xe.easeOutQuart },
      })),
      [x, E] = ce(() => ({
        from: { opacity: 0, transform: "translate(-50%, 20rem)" },
        config: { duration: 300 },
      })),
      [y, S] = ce(() => ({
        from: { opacity: 0, transform: "translateX(-20rem)" },
        config: { duration: 300 },
      }));
    return (
      me(() => {
        Ns(
          [
            _.start({ opacity: 1, transform: "translateY(0rem)", delay: 360 }),
            u.start({ opacity: 1, transform: "translateY(0rem)", pointerEvents: "auto" }),
            g.start({ opacity: 1, config: { duration: 300, easing: xe.easeInQuart } }),
            I.start({ opacity: 1, config: { duration: 300, easing: xe.easeInQuart } }),
          ],
          () => {
            r.current = !0;
          },
        );
      }),
      (0, Xe.useEffect)(() => {
        switch (i) {
          case Ze:
            ("additional" === n.operationType &&
              (v.start({ ...Os, delay: 150 }), I.start({ ...Os, delay: 150 })),
              Ns(
                [
                  u.start({
                    opacity: 0,
                    transform: "translateY(-20rem)",
                    pointerEvents: "none",
                    config: { duration: 300, easing: xe.easeInQuart },
                  }),
                  b.start({
                    opacity: 0,
                    delay: "additional" === n.operationType ? 300 : 0,
                    transform:
                      "additional" === n.operationType ? "translateY(-10rem)" : "translateY(10rem)",
                    config: { easing: xe.easeInQuart },
                  }),
                  g.start({ opacity: 0, config: { duration: 300, easing: xe.easeInQuart } }),
                  _.start({ ...Os, delay: 150 }),
                ],
                () => {
                  n.nextOperationId &&
                    (a.switchOperation(n.nextOperationId),
                    ps.send({
                      type: "LEAVE_OPERATION_DONE",
                      operationType: n.operationType ?? void 0,
                    }));
                },
              ));
            break;
          case Je:
            ("additional" === n.operationType && v.start(Cs),
              11 !== n.nextOperationId && I.start(Cs),
              _.set({ transform: "translateY(20rem)" }),
              u.set({ transform: "translateY(20rem)" }),
              Ns(
                [
                  _.start({ ...Cs, delay: 620 }),
                  b.start({
                    opacity: 1,
                    transform: "translateY(0rem)",
                    config: { easing: xe.easeOutCirc },
                  }),
                  g.start({ opacity: 1, config: { duration: 300, easing: xe.easeInQuart } }),
                  u.start({
                    opacity: 1,
                    transform: "translateY(0rem)",
                    pointerEvents: "auto",
                    config: { duration: 500, easing: xe.easeInOutCirc },
                    delay: 100,
                  }),
                ],
                () => ps.send({ type: "TO_IDLE" }),
              ));
            break;
          case es:
            Ns(
              [
                v.start(Os),
                I.start(Os),
                u.start({
                  opacity: 0,
                  transform: "translateY(20rem)",
                  pointerEvents: "none",
                  config: { duration: 300, easing: xe.easeInQuart },
                }),
                g.start({ opacity: 0, config: { duration: 300, easing: xe.easeInQuart } }),
                _.start({ ...Os, delay: 200, config: { duration: 250, easing: xe.easeInQuart } }),
              ],
              () => {
                n.missionCategory &&
                  (ps.send({ type: "LEAVE_PROGRESSION_DONE" }), a.openMissions(n.missionCategory));
              },
            );
            break;
          case ns:
            (_.set({ transform: "translateY(20rem)" }),
              Ns(
                [
                  v.start(Cs),
                  I.start(Cs),
                  _.start({ opacity: 1, transform: "translateY(0rem)", delay: 480 }),
                  u.start({
                    opacity: 1,
                    transform: "translateY(0rem)",
                    pointerEvents: "auto",
                    config: { duration: 500, easing: xe.easeInOutCirc },
                    delay: 200,
                  }),
                  g.start({ opacity: 1, config: { duration: 300, easing: xe.easeInQuart } }),
                ],
                () => ps.send({ type: "TO_IDLE" }),
              ));
            break;
          case is:
            d(() => {
              (a.setFreeCamera(), a.setCurrentState(xs), ps.send({ type: "TO_IDLE" }));
            });
            break;
          case rs:
            (n.action === bs &&
              u.start({
                opacity: 0,
                transform: "translateY(20rem)",
                pointerEvents: "none",
                config: { duration: 250, easing: xe.easeInQuart },
              }),
              d(() => {
                if (n.action === fs) {
                  if (!n.detailId) return;
                  (a.showDetailInfo(n.detailId), a.setCurrentState(xs));
                } else if (n.action === bs) {
                  if (!n.detailId) return;
                  (a.claimDetail(n.detailId), a.setCurrentState(xs));
                }
              }));
            break;
          case os:
            (n.action === bs &&
              u.start({
                opacity: 1,
                transform: "translateY(0rem)",
                pointerEvents: "auto",
                config: { easing: xe.easeOutQuart },
                onRest: () => a.updateAnimationState(Ke.IDLE),
              }),
              Ns(
                [
                  E.start({
                    opacity: 1,
                    transform: "translate(-50%, 0rem)",
                    config: { easing: xe.easeOutQuart },
                  }),
                  S.start({
                    opacity: 1,
                    transform: "translateX(0rem)",
                    config: { easing: xe.easeOutQuart },
                  }),
                ],
                () => {
                  (a.updateAnimationState(Ke.IDLE), ps.send({ type: "TO_IDLE" }));
                },
              ));
            break;
          case ls:
            (n.action === bs &&
              u.start({
                opacity: 0,
                transform: "translateY(20rem)",
                pointerEvents: "none",
                config: { duration: 300, easing: xe.easeInCirc },
                onRest: () => {
                  n.detailId && (a.setActiveDetailId(n.detailId), a.claimDetail(n.detailId));
                },
              }),
              Ns(
                [
                  S.start({
                    opacity: 0,
                    transform: "translateX(20rem)",
                    config: { easing: xe.easeInCirc },
                  }),
                  E.start({
                    opacity: 0,
                    transform: "translate(-50%, 20rem)",
                    config: { easing: xe.easeInCirc },
                  }),
                ],
                () => {
                  n.action === vs
                    ? a.setActiveDetailId("")
                    : n.action === fs &&
                      (n.detailId
                        ? (a.setActiveDetailId(n.detailId), a.showDetailInfo(n.detailId))
                        : (a.setFreeCamera(),
                          a.setActiveDetailId(""),
                          ps.send({ type: "TO_IDLE" })));
                },
              ));
            break;
          case ds:
            (a.setCurrentState(Es),
              _.set({ transform: "translateY(20rem)", opacity: 0 }),
              b.set({ transform: "translateY(0rem)", opacity: 1 }),
              Ns(
                [
                  v.start(Cs),
                  I.start(Cs),
                  _.start({ opacity: 1, transform: "translateY(0rem)", delay: 630 }),
                  u.start({
                    opacity: 1,
                    transform: "translateY(0rem)",
                    pointerEvents: "auto",
                    config: { duration: 500, easing: xe.easeInOutCirc },
                    delay: 200,
                  }),
                  g.start({ opacity: 1, config: { duration: 300, easing: xe.easeInQuart } }),
                ],
                () => {
                  (ps.send({ type: "TO_IDLE" }), a.updateAnimationState(Ke.IDLE));
                },
              ));
            break;
          case _s:
            _.start({
              opacity: 0,
              transform: "translateY(-20rem)",
              delay: 200,
              config: { duration: 300, easing: xe.easeInQuart },
              onRest: () => ps.send({ type: "HIDE_ADDITIONAL_MISSIONS_DONE" }),
            });
            break;
          case ms:
            (_.set({ transform: "translateY(20rem)" }),
              _.start({ ...Cs, delay: 200, onRest: () => ps.send({ type: "TO_IDLE" }) }));
        }
      }, [
        n.missionCategory,
        n.nextOperationId,
        n.operationType,
        n.detailId,
        n.action,
        i,
        _,
        g,
        u,
        S,
        d,
        E,
        I,
        b,
        v,
        a,
      ]),
      (0, Xe.useEffect)(() => {
        i === cs &&
          b.start({
            opacity: 0,
            transform: "translateY(10rem)",
            config: { easing: xe.easeInQuart, duration: 300 },
            onRest: () => {
              (a.handleOperationStatusButtonClick(),
                t?.operationState === Be.COMPLETED
                  ? b.start({
                      opacity: 1,
                      transform: "translateY(0rem)",
                      config: { easing: xe.easeOutCirc },
                      delay: 150,
                      onRest: () => {
                        ps.send({ type: "TO_IDLE" });
                      },
                    })
                  : ps.send({ type: "TO_IDLE" }));
            },
          });
      }, [a, i, t?.operationState, b]),
      (0, As.jsx)(Ps.Provider, {
        value: {
          completedStateStyle: p,
          additionalCardStyle: c,
          animationInProgress: l,
          progressionStyle: m,
          detailInfoStyle: y,
          zoomOutStyle: x,
          bannerStyle: N,
          statusStyle: h,
          menuStyle: f,
          introAnimationDone: r.current,
        },
        children: e,
      })
    );
  }),
  Ms = () => {
    const e = (0, Xe.useContext)(Ps);
    if (!e) throw new Error("useAnimation must be used within an AnimationProvider");
    return e;
  },
  Ds = "ZoomOut_718336b5",
  Ls = "ZoomOut_line_227e84e1",
  Rs = "ZoomOut_icon_2967d894";
function Vs({ className: e }) {
  const s = K.resolve("sounds"),
    { zoomOutStyle: a, animationInProgress: t } = Ms(),
    i = pe(
      He.CUSTOM_SIMPLE,
      (0, Xe.useMemo)(
        () => ({
          body: K.resolve("strings").readOrEmpty("personal_missions_30.tooltip.assembling.zoomOut"),
          split: !1,
          resId: K.resolve("views").read((e) =>
            e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
          ),
        }),
        [],
      ),
    );
  return (0, As.jsxs)(G.div, {
    style: a,
    className: Y(Ds, e),
    children: [
      (0, As.jsx)("div", { className: Ls }),
      (0, As.jsx)(T, {
        path: "personal_missions_30.common.zoom_out",
        ...i,
        onClick: function () {
          t || (s.play("yes"), i.onClick(), ps.send({ type: "HIDE_DETAIL_INFO", action: fs }));
        },
        onMouseEnter: function (e) {
          t || (i.onMouseEnter(e), s.play("highlight"));
        },
        width: 100,
        height: 100,
        className: Rs,
      }),
      (0, As.jsx)("div", { className: Ls }),
    ],
  });
}
var ks = "InfoBox_ea99595d",
  Bs = "InfoBox_header_7764560e",
  Hs = "InfoBox_button_54dcf703",
  $s = "InfoBox_buttonIcon_68293c83",
  Qs = "InfoBox_title_b1b49d70",
  Ws = "InfoBox_componentName_ce19d1c0",
  qs = "InfoBox_scrollArea_4137adea",
  Fs = "InfoBox_textArea_fbe24a5d",
  Us = "InfoBox_text_860b4630",
  Ys = De(function ({ className: e }) {
    const s = K.resolve("strings"),
      { model: a, controls: i } = js(),
      n = a.activeDetailId.get(),
      r = a.computes.detailById(n),
      { detailInfoStyle: o } = Ms(),
      l = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            body: s.readOrEmpty("personal_missions_30.tooltip.assembling.viewAnimation"),
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [s],
        ),
      );
    const d = s.readOrEmpty(`personal_missions_30.detail.descr.historical.${n}`).split("\n");
    return (0, As.jsxs)(G.div, {
      style: o,
      className: Y(ks, e),
      children: [
        (0, As.jsxs)("div", {
          className: Bs,
          children: [
            (0, As.jsx)("div", {
              className: Qs,
              children: s.readOrEmpty("personal_missions_30.main.assembling.component"),
            }),
            r?.hasAssemblingVideo &&
              (0, As.jsx)(f, {
                theme: "secondary",
                className: Hs,
                ...l,
                onClick: function () {
                  (i.showDetailVideo(n), l.onClick());
                },
                children: (0, As.jsx)(T, {
                  path: "personal_missions_30.common.video",
                  width: 32,
                  height: 32,
                  className: $s,
                }),
              }),
          ],
        }),
        (0, As.jsx)(M, {
          split: !0,
          text: s.readOrEmpty(`personal_missions_30.detail.name.${n}`),
          className: Ws,
        }),
        (0, As.jsx)(re, {
          children: (0, As.jsx)(t, {
            className: qs,
            areaClassName: Fs,
            children: d.map((e, s) => (0, As.jsx)(M, { split: !0, text: e, className: Us }, s)),
          }),
        }),
      ],
    });
  }),
  Gs = "Assembling_aad1dbe5",
  zs = "Assembling_wrapper_455363c4",
  Ks = "Assembling_infoBox_ec2ebc27",
  Xs = "Assembling_base__disabled_ca5e9f6e",
  Zs = "Assembling_zoomOut_8760d796",
  Js = De(function () {
    const { model: e, controls: s } = js(),
      a = e.activeDetailId.get(),
      { animationInProgress: t } = Ms();
    return (
      be(L.ESCAPE, function () {
        t || (a ? ps.send({ type: "HIDE_DETAIL_INFO", action: fs }) : s.goBack());
      }),
      (0, As.jsx)("div", {
        className: Y(Gs, t && Xs),
        children:
          a &&
          (0, As.jsxs)("div", {
            className: zs,
            children: [(0, As.jsx)(Ys, { className: Ks }), (0, As.jsx)(Vs, { className: Zs })],
          }),
      })
    );
  }),
  ea = {
    base: "Separator_ad87e1c2",
    separator: "Separator_a31c4ceb",
    separator__left: "Separator_separator__left_99aa190",
    separatorPattern: "Separator_separatorPattern_151b0785",
  };
function sa({ className: e, type: s = "default" }) {
  return (0, As.jsxs)("div", {
    className: Y(ea.base, ea[`base__${s}`], e),
    children: [
      "default" === s && (0, As.jsx)("div", { className: Y(ea.separator, ea.separator__left) }),
      (0, As.jsx)("div", { className: ea.separatorPattern }),
      "default" === s && (0, As.jsx)("div", { className: ea.separator }),
    ],
  });
}
var aa = "assault",
  ta = "breakthrough",
  ia = "sniper",
  na = "support",
  ra = "universal",
  oa = "default",
  la = "role",
  da = [$e.ASSAULT, $e.SNIPER, $e.SUPPORT],
  ca = da.map((e) => {
    return {
      id: e,
      label:
        ((s = e),
        K.resolve("intl").toUpperCase(
          K.resolve("strings").readOrEmpty(`personal_missions_30.common.category.${s}`),
        )),
    };
    var s;
  });
function _a(e, s, a) {
  return e.find((e) => e[s] === a);
}
var [ma, ua] = O()(({ observableModel: e }) => {
    const s = { ...e.primitives(["missionsCategory"]), allMissions: e.arrayClone("allMissions") },
      a = V.model((e) => {
        const a = _a(s.allMissions.get(), "operationId", e);
        if (!a) throw new Error(`operation with operationId: ${e} was not found`);
        return a;
      }),
      t = V.model((e) => {
        const t = a(e).missionsCategorizations;
        if (!t) throw new Error(`missionsCategorizations with operationId: ${e} was not found`);
        const i = s.missionsCategory.get(),
          n = _a(t, "missionsCategory", i);
        if (!n) throw new Error(`missions with missionsCategory: ${i} was not found`);
        return n.missions;
      }),
      i = V.model((e, s) => {
        const a = D(t(s), e);
        if (!a) throw new Error(`mission with index ${e} was not found`);
        return a;
      }),
      n = V.primitive((e) => a(e).operationName),
      r = V.primitive((e) => ({
        minLevel: a(e).minRequiredVehicle,
        maxLevel: a(e).maxRequiredVehicle,
      }));
    return {
      ...s,
      computes: {
        missionsByCategory: t,
        missionByIndex: i,
        operationNameById: n,
        vehicleLevelsById: r,
      },
    };
  }, ve),
  pa = {
    base: "VehicleItem_4773539d",
    base__role: "VehicleItem_base__role_f4574026",
    icon: "VehicleItem_icon_622e4ecc",
    header: "VehicleItem_header_5a7536ee",
  };
function ga({ item: e, type: s = oa, className: a }) {
  const t = K.resolve("strings"),
    i = s === la ? "roles" : "vehicleTypes",
    n = s === la ? "personal_missions_30.common.role" : "menu.header.vehicleType";
  return (0, As.jsxs)("div", {
    className: Y(pa.base, pa[`base__${s}`], a),
    children: [
      (0, As.jsx)(T, { path: `personal_missions_30.common.${i}.${ue(e)}`, className: pa.icon }),
      (0, As.jsx)("div", { className: pa.header, children: t.readOrEmpty(`${n}.${ue(e)}`) }),
    ],
  });
}
var ha = {
    base: "CategoryInfo_c4876b8",
    icon: "CategoryInfo_icon_2d0fb57a",
    title: "CategoryInfo_title_3745f90",
    separator: "CategoryInfo_separator_621f70ab",
    descriptionBlock: "CategoryInfo_descriptionBlock_18a18499",
    description: "CategoryInfo_description_3c4aef16",
    highlightedText: "CategoryInfo_highlightedText_76a530ff",
  },
  ba = De(function ({ className: e }) {
    const s = K.resolve("strings"),
      { model: a } = js(),
      { model: t } = ua(),
      i = t.missionsCategory.get(),
      r = a.activeOperationId.get();
    return (0, As.jsxs)("div", {
      className: Y(ha.base, e),
      children: [
        (0, As.jsx)(T, {
          path: `personal_missions_30.category.c_64x64.${i}`,
          width: "64rem",
          height: "64rem",
          adaptive: {
            large: { width: 80, height: 80, path: `personal_missions_30.category.c_80x80.${i}` },
          },
          className: ha.icon,
        }),
        (0, As.jsx)("div", {
          className: ha.title,
          children: s.readOrEmpty(`personal_missions_30.common.category.${i}`),
        }),
        (0, As.jsx)(sa, { type: "withoutAlpha", className: ha.separator }),
        (0, As.jsxs)("div", {
          className: ha.descriptionBlock,
          children: [
            (0, As.jsx)(n, {
              path: "personal_missions_30.main.missions.category.description",
              params: {
                category: s.readOrEmpty(`personal_missions_30.common.category.${i}`),
                operationName: (0, As.jsx)("div", {
                  className: ha.highlightedText,
                  children: t.computes.operationNameById(r),
                }),
                minLevel: y(t.computes.vehicleLevelsById(r).minLevel),
                maxLevel: y(t.computes.vehicleLevelsById(r).maxLevel),
              },
              className: ha.description,
            }),
            (0, As.jsx)(n, {
              path: `personal_missions_30.main.missions.category.vehicles.${i}`,
              params: {
                HT: (0, As.jsx)(ga, { item: Pe }),
                MT: (0, As.jsx)(ga, { item: o }),
                LT: (0, As.jsx)(ga, { item: A }),
                TD: (0, As.jsx)(ga, { item: q }),
                SPG: (0, As.jsx)(ga, { item: "SPG" }),
                breakthrough: (0, As.jsx)(ga, { item: ta, type: la }),
                assault: (0, As.jsx)(ga, { item: aa, type: la }),
                universal: (0, As.jsx)(ga, { item: ra, type: la }),
                sniper: (0, As.jsx)(ga, { item: ia, type: la }),
                support: (0, As.jsx)(ga, { item: na, type: la }),
              },
              className: ha.vehicles,
            }),
          ],
        }),
      ],
    });
  });
function fa({ id: e, label: s }) {
  const a = ie({
    contentId: K.resolve("views").read((e) =>
      e.mono.personal_missions_30.tooltips.missions_category_tooltip("resId"),
    ),
    args: { category: e },
  });
  return (0, As.jsx)(Q.Tab, { tabId: e, ...a, children: s });
}
var va = (function (e) {
    return (
      (e.ACTIVE = "active"),
      (e.DISABLED = "disabled"),
      (e.COMPLETED = "completed"),
      (e.LOCKED = "locked"),
      e
    );
  })({}),
  Na = e(de(), 1),
  Ia = {
    base: "ArrowButton_472a47bc",
    base__small: "ArrowButton_base__small_406dfd6e",
    base__medium: "ArrowButton_base__medium_3ee48459",
    base__large: "ArrowButton_base__large_a8d86102",
    base__up: "ArrowButton_base__up_cca52ffc",
    base__down: "ArrowButton_base__down_4ae648f3",
    base__left: "ArrowButton_base__left_45ed34a5",
    icon: "ArrowButton_icon_440f072",
  },
  xa = { up: "up", right: "right", down: "down", left: "left" },
  Ea = "small",
  ya = "medium",
  Sa = "large",
  Oa = (0, Xe.forwardRef)(function (
    { arrowDirection: e = xa.right, size: s, className: a, classNames: t, ...i },
    n,
  ) {
    return (0, As.jsx)(f, {
      ...i,
      theme: "secondary",
      className: Y(Ia.base, Ia[`base__${s}`], Ia[`base__${e}`], a),
      autoAlignContent: !1,
      classNames: t,
      ref: n,
      children: (0, As.jsx)("div", { className: Y(Ia.icon, t?.icon) }),
    });
  });
Oa.direction = xa;
var Ca = "ShadowLine_a5bf2ece",
  wa = "ShadowLine_glow_2c471335",
  ja = "ShadowLine_line_f4e55e79",
  Aa = "ShadowLine_dash_24e41869",
  Pa = "ShadowLine_dash__left_1f7623b0",
  Ta = "ShadowLine_dash__right_81c6c0e4";
function Ma({ children: e }) {
  return (0, As.jsxs)("div", {
    className: Ca,
    children: [
      e,
      (0, As.jsx)("div", { className: wa }),
      (0, As.jsx)("div", { className: ja }),
      (0, As.jsx)("div", { className: Y(Aa, Pa) }),
      (0, As.jsx)("div", { className: Y(Aa, Ta) }),
    ],
  });
}
var Da = {
  base: "MissionNumber_36d5d4af",
  base__missions: "MissionNumber_base__missions_59467b17",
  base__completed: "MissionNumber_base__completed_59467b17",
  base__locked: "MissionNumber_base__locked_59467b17",
  base__disabled: "MissionNumber_base__disabled_59467b17",
  base__default: "MissionNumber_base__default_54b91be4",
  line: "MissionNumber_line_5eb3c137",
  content: "MissionNumber_content_1ea67e25",
  base__active: "MissionNumber_base__active_59467b17",
  counter: "MissionNumber_counter_f5c2eef",
  currentValue: "MissionNumber_currentValue_7d6b8a24",
  mission: "MissionNumber_mission_9ce6f188",
  subtitle: "MissionNumber_subtitle_f0005ad0",
};
function La({
  cardType: e,
  missionStatus: s,
  currentMissionNumber: a,
  maxMissions: t,
  className: i,
}) {
  return (0, As.jsxs)("div", {
    className: Y(Da.base, Da[`base__${s}`], Da[`base__${e}`], i),
    children: [
      (0, As.jsx)("div", { className: Da.line }),
      (0, As.jsx)(Ma, {
        children: (0, As.jsx)("div", {
          className: Da.content,
          children: (() => {
            switch (e) {
              case gs:
                return (0, As.jsx)(n, {
                  className: Da.counter,
                  path: "personal_missions_30.main.mission.counter",
                  params: {
                    maxValue: t,
                    currentValue: (0, As.jsx)("div", {
                      className: Y(Da.currentValue, a === t && Da.currentValue__done),
                      children: a,
                    }),
                  },
                });
              case hs:
                return (0, As.jsxs)(As.Fragment, {
                  children: [
                    (0, As.jsx)("div", { className: Da.mission, children: a }),
                    s === va.ACTIVE &&
                      (0, As.jsx)("div", {
                        className: Da.subtitle,
                        children: (0, As.jsx)(n, {
                          path: "personal_missions_30.main.mission.subtitle",
                        }),
                      }),
                  ],
                });
              default:
                console.error("Unexpected card type inside missions number");
            }
          })(),
        }),
      }),
    ],
  });
}
var Ra = "VehiclesProgress_d2b4bea6",
  Va = "VehiclesProgress_container_3dc9329c",
  ka = "VehiclesProgress_done_db1d3990",
  Ba = "VehiclesProgress_vehicle_3344a8a1",
  Ha = "VehiclesProgress_done__visible_b31330f7";
function $a({ currentProgress: e, maxProgress: s, className: a, ...t }) {
  return (0, As.jsx)("div", {
    ...t,
    className: Y(Ra, a),
    children: oe(s, (s) =>
      (0, As.jsxs)(
        "div",
        {
          className: Va,
          children: [
            (0, As.jsx)(T, {
              className: Ba,
              path: "personal_missions_30.common.card.vehicle",
              width: "64rem",
              height: "64rem",
            }),
            (0, As.jsx)(T, {
              className: Y(ka, s < e && Ha),
              path: "personal_missions_30.common.card.done",
              width: "64rem",
              height: "64rem",
            }),
          ],
        },
        s,
      ),
    ),
  });
}
var Qa = "Progress_431da46b",
  Wa = "Progress_separator_5e9f0d5b",
  qa = "Progress_line_6fc99c5a",
  Fa = "Progress_icon_14b45aa1",
  Ua = "Progress_bab84485";
function Ya({
  cardIndex: e,
  cardType: s,
  currentProgressValue: a,
  maxProgressValue: t,
  className: i,
}) {
  const n = K.resolve("views"),
    { breakpoint: r } = F(),
    o = Qe(r.weight, l.medium) && s === gs,
    d = ie({
      contentId: n.read((e) =>
        e.mono.personal_missions_30.tooltips.mission_progress_tooltip("resId"),
      ),
      args: { missionIndex: e },
    });
  return (0, As.jsxs)("div", {
    className: Y(Qa, i),
    children: [
      !o &&
        (0, As.jsxs)("div", {
          className: Wa,
          children: [
            (0, As.jsx)("div", { className: qa }),
            (0, As.jsx)(T, {
              className: Fa,
              path: "personal_missions_30.common.card.done_separator",
              width: "16rem",
              height: "17rem",
            }),
            (0, As.jsx)("div", { className: qa }),
          ],
        }),
      (0, As.jsx)($a, { ...d, currentProgress: a, maxProgress: t, className: Ua }),
    ],
  });
}
var Ga = e(p(), 1),
  za = (e) => {
    if (e.start >= e.end - 1) return e.start;
    const s = Math.floor((e.start + e.end) / 2),
      a = e.words.slice(0, s).join("");
    return Math.ceil(
      ((e, s) => ((s.textContent = e), Math.ceil(s.getBoundingClientRect().width)))(a, e.probe) /
        e.element.getBoundingClientRect().width,
    ) <= 1
      ? za({ ...e, start: s })
      : za({ ...e, end: s });
  },
  Ka = "MultilineOverflow_ec9f8e47",
  Xa = "MultilineOverflow_base__truncated_f602d646",
  Za = "MultilineOverflow_text_b39629e",
  Ja = "MultilineOverflow_truncatedContent_b0ee4004",
  et = "MultilineOverflow_singleLine_c231496e",
  st = "MultilineOverflow_probe_4c58f7e8",
  at = "MultilineOverflow_line_ffcfe2ce",
  tt = K.resolve("langCode"),
  it = (0, Xe.forwardRef)(function (
    { text: e, lines: s, className: a, onChange: t, split: i, simpleTooltipParams: n, ...r },
    o,
  ) {
    const l = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            ...n,
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [n],
        ),
      ),
      d = (0, Xe.useRef)(null),
      c = (0, Xe.useRef)(null),
      _ = (0, Xe.useRef)(null),
      [m, u] = (0, Xe.useState)(!1),
      [p, g] = (0, Xe.useState)([]),
      [h, b] = (0, Xe.useState)(0),
      f = ge(),
      v = (0, Xe.useCallback)(() => (c.current ? c.current.getBoundingClientRect().height : 0), []),
      N = (0, Xe.useCallback)(
        (e) => {
          const s = v();
          return e && s ? Math.round(e.scrollHeight / s) : 0;
        },
        [v],
      );
    const I = (0, Xe.useCallback)(() => {
        if (N(d.current) <= s) return u(!1);
        u(!0);
        const a = Ae(P(e, tt), tt, (e) => e);
        if (!d.current || !_.current) return g([]);
        g(
          ((e, s, a, t) =>
            Array.from(new Array(s)).reduce((i, n, r) => {
              const o = i.reduce((e, s) => e + s.length, 0),
                l = e.slice(o);
              if (r === s - 1) return (i.push(l), i);
              const d = za({ start: 0, end: l.length, words: l, element: a, probe: t });
              return (i.push(l.slice(0, d)), i);
            }, []))(a, s, d.current, _.current),
        );
      }, [N, s, e]),
      x = (0, Xe.useCallback)(() => {
        f.run(() => {
          (b(v() * s), I());
        });
      }, [v, s, f, I]);
    return (
      (0, Xe.useEffect)(x, [x]),
      Ee(x, [x]),
      (0, Xe.useEffect)(() => {
        t?.(m);
      }, [t, m]),
      (0, As.jsxs)("div", {
        ...r,
        ref: o,
        className: (0, Ga.default)(Ka, a, m && Xa),
        onMouseEnter: function (e) {
          (r.onMouseEnter?.(e), m && l.onMouseEnter(e));
        },
        onClick: function (e) {
          (r.onClick?.(e), m && l.onClick());
        },
        onMouseLeave: function (e) {
          (r.onMouseLeave?.(e), m && l.onMouseLeave());
        },
        children: [
          (0, As.jsx)("div", {
            ref: d,
            className: Za,
            style: { maxHeight: `${k(h)}rem` },
            children: (0, As.jsx)(M, { text: e, split: i }),
          }),
          (0, As.jsx)("div", {
            className: Ja,
            children: p.map((e, s) =>
              (0, As.jsx)("div", { className: at, children: e.join("") }, s),
            ),
          }),
          (0, As.jsx)("div", { ref: c, className: et, children: R.strings.common.common.dot() }),
          (0, As.jsx)("div", { ref: _, className: st }),
        ],
      })
    );
  }),
  nt = {
    [gs]: {
      [l.extraSmall]: { double: 2, doubleRequired: 1, single: 5 },
      [l.small]: { double: 2, doubleRequired: 1, single: 5 },
      [l.medium]: { double: 3, doubleRequired: 3, single: 8 },
      [l.large]: { double: 3, doubleRequired: 3, single: 8 },
      [l.extraLarge]: { double: 3, doubleRequired: 3, single: 9 },
    },
    [hs]: {
      [l.extraSmall]: { double: 4, doubleRequired: 3, single: 8 },
      [l.small]: { double: 4, doubleRequired: 3, single: 8 },
      [l.medium]: { double: 5, doubleRequired: 4, single: 10 },
      [l.large]: { double: 5, doubleRequired: 4, single: 10 },
      [l.extraLarge]: { double: 5, doubleRequired: 4, single: 10 },
    },
  };
function rt(e, s, a) {
  return s ? a.single : e ? a.doubleRequired : a.double;
}
var ot = {
  base: "Quest_555c39f7",
  image: "Quest_image_83f034ec",
  base__missions: "Quest_base__missions_3236e985",
  wrapper: "Quest_wrapper_2200f7dd",
  title: "Quest_title_e8e4a50f",
  quest: "Quest_a31e9bfc",
};
function lt({
  cardType: e,
  quest: { questCondition: s, summary: a, questType: t },
  singleQuest: i,
  allQuestsRequired: n,
  className: r,
}) {
  const { breakpoint: o } = F(),
    l = (function (e, s) {
      return nt[e][s];
    })(e, o.name),
    d = e === hs,
    c = (0, Xe.useMemo)(() => ({ header: a, body: s }), [s, a]);
  return (0, As.jsxs)("div", {
    className: Y(ot.base, ot[`base__${e}`], r),
    children: [
      (0, As.jsx)(T, {
        className: ot.image,
        path: d
          ? `personal_missions_30.quest_type.c_128x128.icon_battle_condition_${t}`
          : `personal_missions_30.quest_type.c_64x64.icon_battle_condition_${t}`,
        width: d ? 128 : 64,
        height: d ? 128 : 64,
        adaptive: {
          medium: {
            width: d ? 128 : 90,
            height: d ? 128 : 90,
            path: d
              ? `personal_missions_30.quest_type.c_128x128.icon_battle_condition_${t}`
              : `personal_missions_30.quest_type.c_90x90.icon_battle_condition_${t}`,
          },
        },
      }),
      (0, As.jsxs)("div", {
        className: ot.wrapper,
        children: [
          (0, As.jsx)("div", { className: ot.title, children: a }),
          (0, As.jsx)(it, {
            split: !0,
            text: s,
            className: ot.quest,
            simpleTooltipParams: c,
            lines: rt(!n, i, l),
          }),
        ],
      }),
    ],
  });
}
var dt = {
  base: "Quests_36d28d52",
  quest: "Quests_quest_55d2c50",
  base__missions: "Quests_base__missions_f09ce410",
  base__default: "Quests_base__default_f09ce410",
  questSeparator: "Quests_questSeparator_622bda04",
};
function ct({ cardType: e, mission: { allQuestsRequired: s, quests: a }, className: t }) {
  return (0, As.jsx)("div", {
    className: Y(dt.base, dt[`base__${e}`], t),
    children: a.map((t, i) =>
      (0, As.jsxs)(
        Xe.Fragment,
        {
          children: [
            !s && i > 0 && (0, As.jsx)(qe, { className: dt.questSeparator }),
            (0, As.jsx)(lt, {
              quest: t,
              cardType: e,
              singleQuest: 1 === a.length,
              allQuestsRequired: s,
              className: dt.quest,
            }),
          ],
        },
        t.id,
      ),
    ),
  });
}
var _t = {
  base: "Rewards_1a8854f",
  reward: "Rewards_reward_28325b8d",
  base__big: "Rewards_base__big_405577a5",
};
function mt({ rewards: e, imageSize: s = d.Small, className: a }) {
  return (0, As.jsx)("div", {
    className: Y(_t.base, _t[`base__${s}`], a),
    children: e.map((e, a) =>
      (0, As.jsx)("div", { className: _t.reward, children: (0, As.jsx)(_e, { ...We(e, s) }) }, a),
    ),
  });
}
var ut = {
  base: "Disabled_e625fb0e",
  text: "Disabled_text_291ac5b3",
  base__missions: "Disabled_base__missions_3cd47f61",
};
function pt({ cardType: e = gs }) {
  const s = K.resolve("strings");
  return (0, As.jsxs)("div", {
    className: Y(ut.base, ut[`base__${e}`]),
    children: [
      (0, As.jsx)(T, {
        path: "personal_missions_30.common.card.alert",
        width: "48rem",
        height: "48rem",
      }),
      (0, As.jsx)("div", {
        className: ut.text,
        children: s.readOrEmpty("personal_missions_30.main.mission.text.alert"),
      }),
    ],
  });
}
var gt = {
  card: "MissionsCard_card_397fd5a8",
  base: "MissionsCard_87d065e9",
  base__active: "MissionsCard_base__active_612e59cb",
  content: "MissionsCard_content_46af9d6e",
  cardComponent: "MissionsCard_cardComponent_3763b817",
  cardWrapper: "MissionsCard_cardWrapper_84ee73ce",
  innerContent: "MissionsCard_innerContent_76ce27e2",
  footer: "MissionsCard_footer_c7257096",
  quests: "MissionsCard_quests_c9799910",
  base__completed: "MissionsCard_base__completed_d27920a2",
  base__locked: "MissionsCard_base__locked_d27920a2",
  progress: "MissionsCard_progress_7096a356",
  separator: "MissionsCard_separator_de243fda",
  rewards: "MissionsCard_rewards_6f552e92",
  lockedIcon: "MissionsCard_lockedIcon_d27920a2",
  tooltipZone: "MissionsCard_tooltipZone_fe1364a1",
  brightLine: "MissionsCard_brightLine_2caf52b8",
  shadowLine: "MissionsCard_shadowLine_32ae564b",
  missionNumber: "MissionsCard_missionNumber_1408b413",
};
function ht(e) {
  return e === va.COMPLETED ? ae.done : e === va.LOCKED ? ae.locked : void 0;
}
var bt = (0, Xe.memo)(
    (0, Xe.forwardRef)(function ({ index: e, mission: s }, a) {
      const t = K.resolve("strings"),
        i = s.missionStatus === va.ACTIVE,
        n = s.missionStatus === va.ACTIVE ? d.Big : d.Small,
        r = s.missionStatus === va.LOCKED || s.missionStatus === va.DISABLED,
        o = pe(
          He.CUSTOM_SIMPLE,
          (0, Xe.useMemo)(
            () => ({
              body: t.readOrEmpty(
                `personal_missions_30.main.missions.card.tooltip.${s.missionStatus === va.COMPLETED ? ae.done : ae.locked}`,
              ),
              resId: K.resolve("views").read((e) =>
                e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
              ),
            }),
            [s.missionStatus, t],
          ),
        );
      return (0, As.jsxs)("div", {
        ref: B([a]),
        className: Y(gt.base, gt[`base__${s.missionStatus}`]),
        children: [
          (0, As.jsx)(La, { ...s, cardType: hs, className: Y(i && gt.missionNumber) }),
          (0, As.jsx)(se, {
            disableMouse: !0,
            selected: i,
            status: ht(s.missionStatus),
            disabled: r,
            className: gt.content,
            classNames: { wrapper: Y(!r && gt.cardWrapper), card: gt.cardComponent },
            children: (0, As.jsx)("div", {
              className: gt.card,
              children: (() => {
                switch (s.missionStatus) {
                  case va.ACTIVE:
                  case va.COMPLETED:
                  case va.LOCKED:
                    return (0, As.jsxs)("div", {
                      className: gt.innerContent,
                      children: [
                        (0, As.jsx)(ct, { mission: s, className: gt.quests, cardType: hs }),
                        (0, As.jsxs)("div", {
                          className: gt.footer,
                          children: [
                            s.maxProgressValue > 1 &&
                              (0, As.jsx)(Ya, {
                                ...s,
                                cardIndex: e,
                                cardType: hs,
                                className: gt.progress,
                              }),
                            (0, As.jsx)(sa, { type: "withoutAlpha", className: gt.separator }),
                            (0, As.jsx)(mt, {
                              rewards: s.rewards,
                              imageSize: n,
                              className: gt.rewards,
                            }),
                          ],
                        }),
                      ],
                    });
                  case va.DISABLED:
                    return (0, As.jsx)(pt, { cardType: hs });
                  default:
                    console.error(`Unexpected mission status: ${s.missionStatus}`);
                }
              })(),
            }),
          }),
          s.missionStatus === va.LOCKED &&
            (0, As.jsxs)(As.Fragment, {
              children: [
                (0, As.jsx)("div", { className: gt.brightLine }),
                (0, As.jsx)("div", { className: gt.shadowLine }),
                (0, As.jsx)(T, {
                  path: "personal_missions_30.common.card.status_lock_icon",
                  className: gt.lockedIcon,
                }),
              ],
            }),
          ht(s.missionStatus) && (0, As.jsx)("div", { className: gt.tooltipZone, ...o }),
        ],
      });
    }),
  ),
  ft = "DraggingOverlay_599243d";
function vt() {
  const e = ge();
  return (te(() => e.run(H)), (0, As.jsx)("div", { className: ft }));
}
var Nt = {
    base: "ScrollableCards_cede7903",
    content: "ScrollableCards_content_8c53892b",
    scroll: "ScrollableCards_scroll_9fc4c76",
    button: "ScrollableCards_button_189502f8",
    button__left: "ScrollableCards_button__left_3baf8988",
    button__right: "ScrollableCards_button__right_619f434e",
  },
  It = "visible",
  xt = De(function ({ currentAnimationState: e }) {
    const { model: s } = js(),
      { model: a } = ua(),
      { breakpoint: t } = F(),
      i = Qe(t.weight, l.medium) ? ya : Sa,
      n = s.activeOperationId.get(),
      o = a.computes.missionsByCategory(n),
      d = r(o, (e) => e.missionStatus === va.ACTIVE),
      c = (0, Xe.useRef)([]),
      _ = (0, Xe.useRef)(null),
      u = (0, Xe.useRef)(null),
      { api: p } = m(),
      g = ge(),
      h = J(),
      b = x(p, N.horizontal, void 0, { gapBeforeStart: 5 }),
      f = W(() => {
        g.run(() => {
          if (void 0 === d) return;
          const e = c.current[d],
            s = _.current,
            a = u.current,
            t = p.getWrapperSize();
          e &&
            t &&
            s &&
            a &&
            (p.animationScroll.scrollPosition.get() > e.offsetLeft + e.offsetWidth
              ? (s.classList.add(It), a.classList.remove(It))
              : e.offsetLeft > p.animationScroll.scrollPosition.get() + t
                ? (a.classList.add(It), s.classList.remove(It))
                : (a.classList.remove(It), s.classList.remove(It)));
        });
      }),
      v = (0, Xe.useCallback)(
        function (e) {
          const s = p.getWrapperSize(),
            a = c.current[e];
          return a && s ? a.offsetLeft - s / 2 + a.offsetWidth / 2 : 0;
        },
        [p],
      ),
      I = (0, Xe.useCallback)(
        function (e) {
          const s = p.animationScroll.scrollPosition.get(),
            a = v(e);
          (0 === s && a < 0) || s === a || (h.play("bp_slide"), p.applyScroll(a));
        },
        [p, v, h],
      );
    ((0, Xe.useEffect)(() => {
      if (void 0 === d) return;
      const e = p.animationScroll.scrollPosition.get(),
        s = v(d);
      ((0 === e && s < 0) || e === s) && f();
    }, [d, p.animationScroll.scrollPosition, v, f]),
      (0, Xe.useEffect)(() => {
        void 0 !== d && e === us && g.run(() => I(d));
      }, [d, I, g, e, p, f]),
      (0, Xe.useEffect)(
        () => (
          p.events.on("change", f),
          p.events.on("recalculateContent", f),
          p.events.on("resizeHandled", f),
          () => {
            (p.events.off("change", f),
              p.events.off("recalculateContent", f),
              p.events.off("resizeHandled", f));
          }
        ),
        [d, p, g, f],
      ));
    const E = (0, Xe.useCallback)((e) => {
        c.current.push(e);
      }, []),
      y = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            body: K.resolve("strings").readOrEmpty(
              "personal_missions_30.main.missions.button.tooltip.toActiveMission",
            ),
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [],
        ),
      );
    function O() {
      (void 0 !== d && I(d), h.play("carouselButton"), y.onClick());
    }
    function C(e) {
      (h.play("mouse-enter"), y.onMouseEnter(e));
    }
    return (0, As.jsxs)("div", {
      className: Nt.base,
      children: [
        (0, As.jsx)(S, {
          areaClassName: Nt.scroll,
          children: (0, As.jsx)("div", {
            className: Nt.content,
            children: o.map((e, s) =>
              (0, As.jsx)(bt, { mission: e, index: s, ref: E }, e.currentMissionNumber),
            ),
          }),
        }),
        void 0 !== d &&
          (0, As.jsxs)(As.Fragment, {
            children: [
              (0, As.jsx)(Oa, {
                silent: !0,
                ...y,
                ref: _,
                size: i,
                arrowDirection: "left",
                onClick: O,
                onMouseEnter: C,
                className: Y(Nt.button, Nt.button__left, Nt.button__hidden),
              }),
              (0, As.jsx)(Oa, {
                silent: !0,
                ...y,
                size: i,
                ref: u,
                arrowDirection: "right",
                onClick: O,
                onMouseEnter: C,
                className: Y(Nt.button, Nt.button__right, Nt.button__hidden),
              }),
            ],
          }),
        Na.createPortal("dragging" === b.type && (0, As.jsx)(vt, {}), document.body),
      ],
    });
  }),
  Et = "Missions_aa7824d8",
  yt = "Missions_tabs_41232459",
  St = "Missions_tabs__disabled_44072e35",
  Ot = "Missions_category_a34a8a14",
  Ct = "Missions_separator_cf7f866c",
  wt = { opacity: 1, transform: "translateY(0rem)" },
  jt = { opacity: 0, transform: "translateY(-20rem)" },
  At = De(function () {
    const { controls: e } = js(),
      { model: s } = ua(),
      { breakpoint: a } = F(),
      t = Qe(a.weight, l.large),
      { animationInProgress: i } = Ms(),
      n = ke(ps, (e) => e.value),
      [r, o] = ce(() => ({ from: { opacity: 0 } })),
      [d, c] = ce(() => ({ from: { opacity: 0 } })),
      [_, m] = ce(() => ({ from: { opacity: 0, transform: "translateY(-20rem)" } })),
      [u, p] = ce(() => ({ from: { opacity: 0, transform: "translateY(20rem)" } }));
    return (
      me(() => {
        o.start({
          opacity: 1,
          config: { duration: 300, easing: xe.easeOutCubic },
          onRest: () => {
            Ns(
              [
                m.start({ ...wt, config: { duration: 300, easing: xe.easeOutQuart } }),
                p.start({ ...wt, config: { duration: 300, easing: xe.easeOutQuart } }),
                c.start({ opacity: 1, config: { duration: 400, easing: xe.easeOutQuart } }),
              ],
              () => {
                (ps.send({ type: "TO_IDLE" }), e.updateAnimationState(Ke.IDLE));
              },
            );
          },
        });
      }),
      be(L.ESCAPE, () => {
        i || e.goBack();
      }),
      (0, Xe.useEffect)(() => {
        n === ts &&
          o.start({
            opacity: 0,
            config: { duration: 200 },
            onRest: () => {
              (ps.send({ type: "HIDE_MISSIONS_DONE" }), e.setCurrentState(Es));
            },
          });
      }, [e, n, o]),
      (0, As.jsxs)(G.div, {
        style: r,
        className: Et,
        children: [
          (0, As.jsx)(Q, {
            active: s.missionsCategory.get(),
            theme: Me.primary,
            size: t ? we.small : we.large,
            onActiveChange: (s) => {
              var a;
              ((a = () => {
                e.changeCategory(s);
              }),
                i ||
                  (ps.send({ type: "SWITCH_MISSIONS" }),
                  e.updateAnimationState(Ke.ANIMATION_STARTED),
                  p.start({
                    opacity: 0,
                    transform: "translateY(20rem)",
                    config: { duration: 400, easing: xe.easeInQuart },
                  }),
                  m.start({
                    ...jt,
                    config: { duration: 400, easing: xe.easeInQuart },
                    onRest: () => {
                      (a(),
                        m.start({
                          ...wt,
                          config: { duration: 500, easing: xe.easeOutQuart },
                          delay: 300,
                        }),
                        p.start({
                          ...wt,
                          config: { duration: 500, easing: xe.easeOutQuart },
                          delay: 300,
                          onRest: () => ps.send({ type: "TO_IDLE" }),
                        }));
                    },
                  }),
                  Ns(
                    [
                      p.start({
                        opacity: 0,
                        transform: "translateY(20rem)",
                        config: { duration: 400, easing: xe.easeInQuart },
                      }),
                      m.start({ ...jt, config: { duration: 400, easing: xe.easeInQuart } }),
                    ],
                    () => {
                      (a(),
                        Ns(
                          [
                            m.start({
                              ...wt,
                              config: { duration: 500, easing: xe.easeOutQuart },
                              delay: 300,
                            }),
                            p.start({
                              ...wt,
                              config: { duration: 500, easing: xe.easeOutQuart },
                              delay: 300,
                            }),
                          ],
                          () => {
                            (ps.send({ type: "TO_IDLE" }), e.updateAnimationState(Ke.IDLE));
                          },
                        ));
                    },
                  )));
            },
            children: (0, As.jsx)(G.div, {
              style: d,
              children: (0, As.jsx)(Q.Switcher, {
                className: Y(yt, i && St),
                children: ca.map(({ id: e, label: s }) => (0, As.jsx)(fa, { id: e, label: s }, e)),
              }),
            }),
          }),
          (0, As.jsxs)(G.div, {
            style: _,
            children: [
              (0, As.jsx)(ba, { className: Ot }),
              (0, As.jsx)(sa, { type: "withoutAlpha", className: Ct }),
            ],
          }),
          (0, As.jsx)(G.div, {
            style: u,
            children: (0, As.jsx)(ne, {
              settings: Ss,
              children: (0, As.jsx)(xt, { currentAnimationState: n }),
            }),
          }),
        ],
      })
    );
  }),
  Pt = (function (e) {
    return ((e.DAILY = "daily"), (e.WEEKLY = "weekly"), e);
  })({}),
  Tt = (function (e) {
    return (
      (e.DONE = "done"),
      (e.IN_PROGRESS = "inProgress"),
      (e.NOT_RECEIVED = "notReceived"),
      (e.DEFAULT = "default"),
      e
    );
  })({}),
  Mt = (function (e) {
    return ((e.MAIN = "main"), (e.OPERATION = "operation"), (e.CAMPAIGN = "campaign"), e);
  })({}),
  Dt = (function (e) {
    return (
      (e.CAMPAIGN_FINISHED = "campaignFinished"),
      (e.NOT_ALL_COMPLETED = "notAllCompleted"),
      (e.NOT_ALL_COMPLETED_WITH_HONOR = "notAllCompletedWithHonor"),
      (e.PAUSED = "paused"),
      (e.NEXT_OPERATION_AVAILABLE = "nextOperationAvailable"),
      (e.COMPLETED = "completed"),
      (e.PRECEDING_OPERATION_NOT_COMPLETED = "precedingOperationNotCompleted"),
      (e.REQUIRES_VEHICLE = "requiresVehicle"),
      (e.VEHICLE_IS_IN_BATTLE = "vehicleIsInBattle"),
      (e.ACTIVE = "active"),
      (e.AVAILABLE = "available"),
      e
    );
  })({});
function Lt(e) {
  return oe(e, (e) => ({
    id: `quest_${e}`,
    questType: "damage",
    questCondition: "Kill 10 000 vehicles",
    summary: "Kill them all",
  }));
}
var Rt = [
    {
      items: [{ name: "dossier_badge", icon: "badge_112" }, { name: "tankman" }],
      rewardsType: Mt.MAIN,
      completedTasks: 3,
      tasksNumber: 3,
    },
    {
      items: [
        { icon: "badge_117", name: "dossier_badge" },
        { name: "premium_plus_360" },
        { name: "style" },
      ],
      rewardsType: Mt.OPERATION,
      completedTasks: 2,
      tasksNumber: 3,
    },
    {
      items: [{ icon: "badge_117", name: "dossier_badge" }, { name: "attachment" }],
      rewardsType: Mt.CAMPAIGN,
      completedTasks: 1,
      tasksNumber: 3,
    },
  ],
  Vt = [
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_1",
      earnedPoint: 5,
      maxPoint: 5,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_2",
      earnedPoint: 10,
      maxPoint: 10,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_3",
      earnedPoint: 15,
      maxPoint: 15,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_4",
      earnedPoint: 20,
      maxPoint: 20,
      hasAssemblingVideo: !1,
    },
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_5",
      earnedPoint: 25,
      maxPoint: 25,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_6",
      earnedPoint: 30,
      maxPoint: 30,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_7",
      earnedPoint: 35,
      maxPoint: 35,
      hasAssemblingVideo: !1,
    },
    {
      status: Tt.DONE,
      id: "s3_t8_vehElement_8",
      earnedPoint: 40,
      maxPoint: 40,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.NOT_RECEIVED,
      id: "s3_t8_vehElement_9",
      earnedPoint: 45,
      maxPoint: 45,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.NOT_RECEIVED,
      id: "s3_t8_vehElement_10",
      earnedPoint: 5,
      maxPoint: 50,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.IN_PROGRESS,
      id: "s3_t8_vehElement_11",
      earnedPoint: 0,
      maxPoint: 55,
      hasAssemblingVideo: !1,
    },
    {
      status: Tt.DEFAULT,
      id: "s3_t8_vehElement_12",
      earnedPoint: 0,
      maxPoint: 60,
      hasAssemblingVideo: !1,
    },
    {
      status: Tt.DEFAULT,
      id: "s3_t8_vehElement_13",
      earnedPoint: 0,
      maxPoint: 65,
      hasAssemblingVideo: !1,
    },
    {
      status: Tt.DEFAULT,
      id: "s3_t8_vehElement_14",
      earnedPoint: 0,
      maxPoint: 70,
      hasAssemblingVideo: !0,
    },
    {
      status: Tt.DEFAULT,
      id: "s3_t8_vehElement_15",
      earnedPoint: 0,
      maxPoint: 75,
      hasAssemblingVideo: !0,
    },
  ],
  kt = [
    { name: "style_3d" },
    { name: "premium_universal" },
    { name: "camouflage" },
    { name: "credits", value: "250 000" },
  ],
  Bt = [
    {
      missionStatus: va.ACTIVE,
      currentMissionNumber: 1,
      operationId: 8,
      maxMissions: 15,
      allQuestsRequired: !0,
      currentProgressValue: 1,
      maxProgressValue: 4,
      missionCategory: $e.ASSAULT,
      rewards: kt,
      quests: Lt(2),
    },
    {
      missionStatus: va.ACTIVE,
      currentMissionNumber: 15,
      operationId: 8,
      maxMissions: 15,
      allQuestsRequired: !1,
      currentProgressValue: 3,
      maxProgressValue: 4,
      missionCategory: $e.SNIPER,
      rewards: kt,
      quests: Lt(2),
    },
    {
      missionStatus: va.ACTIVE,
      currentMissionNumber: 9,
      operationId: 8,
      maxMissions: 15,
      allQuestsRequired: !1,
      currentProgressValue: 2,
      maxProgressValue: 4,
      missionCategory: $e.SUPPORT,
      rewards: kt,
      quests: Lt(2),
    },
  ],
  Ht = [
    { type: Pt.DAILY, maxPoints: 5, currentPoints: 2, isEnabled: !0, isProgressHidden: !1 },
    { type: Pt.WEEKLY, maxPoints: 20, currentPoints: 20, isEnabled: !0, isProgressHidden: !1 },
  ],
  $t = [
    {
      state: Be.ACTIVE,
      completed: !0,
      operationIcon: "tile_8_1",
      operationName: "Tank-12",
      operationId: 8,
      active: !0,
    },
    {
      state: Be.AVAILABLE,
      operationIcon: "tile_9_1",
      completed: !0,
      operationName: "ATB",
      operationId: 9,
      active: !1,
    },
    {
      state: Be.UNAVAILABLE,
      operationIcon: "tile_10_1",
      operationName: "Tiger",
      completed: !0,
      operationId: 10,
      active: !1,
    },
  ],
  Qt = [
    {
      operationId: 8,
      operationState: Be.COMPLETED,
      rewards: Rt,
      details: Vt,
      missions: Bt,
      additionalMissions: Ht,
      deltaFrom: 20,
      maxValue: 600,
      value: 5,
      vehicleInHangar: !1,
    },
    {
      operationId: 9,
      operationState: Be.AVAILABLE,
      rewards: Rt,
      details: Vt,
      missions: Bt,
      additionalMissions: Ht,
      deltaFrom: 20,
      maxValue: 600,
      value: 230,
      vehicleInHangar: !1,
    },
    {
      operationId: 10,
      operationState: Be.COMPLETED_WITH_HONORS,
      rewards: Rt,
      details: Vt,
      missions: Bt,
      additionalMissions: Ht,
      deltaFrom: 20,
      maxValue: 600,
      value: 5,
      vehicleInHangar: !1,
    },
  ],
  Wt = {
    operationIdToPerform: 9,
    status: Dt.AVAILABLE,
    currentOperationId: 8,
    requiredVehicleLevel: 6,
    currentOperationName: "Crocodile",
    nextOperationName: "Tiger",
  },
  qt =
    (s({
      activeOperationId: 9,
      menuItems: $t,
      operations: Qt,
      mainScreenState: ze.ASSEMBLING,
      vehicle: {
        vehicleLvl: 4,
        isElite: !0,
        vehicleType: "heavyTank",
        vehicleShortName: "Semovente M41",
        vehicleName: "vehicle_1_1",
        tags: "tag",
        vehicleNation: "germany",
      },
      status: Wt,
      vehicleHighlighted: !1,
      campaignName: "Sector 3",
    }),
    (e) =>
      e < Ut.completedMissions
        ? { status: va.COMPLETED, currentProgressValue: 4 }
        : e === Ut.completedMissions
          ? { status: va.ACTIVE, currentProgressValue: 2 }
          : e === Ut.completedMissions + 1
            ? { status: va.DISABLED, currentProgressValue: 0 }
            : { status: va.LOCKED, currentProgressValue: 0 }),
  Ft = [
    { name: "style_3d" },
    { name: "premium_universal" },
    { name: "camouflage" },
    { name: "credits", value: "250 000" },
  ],
  Ut = { maximumMissions: 15, completedMissions: 3, maxProgressValue: 4 },
  Yt = oe(Ut.maximumMissions, (e) => ({
    missionStatus: qt(e + 1).status,
    currentMissionNumber: e + 1,
    allQuestsRequired: _(),
    currentProgressValue: qt(e + 1).currentProgressValue,
    maxProgressValue: Ut.maxProgressValue,
    rewards: Ft,
    quests: Lt(c(1, 2)),
  })),
  Gt = {
    getter: s({
      missionsModel: {
        allMissions: [
          {
            operationId: 8,
            operationName: "Perfect strike",
            minRequiredVehicle: 6,
            maxRequiredVehicle: 10,
            missionsCategorizations: [
              { missionsCategory: $e.ASSAULT, missions: Yt },
              { missionsCategory: $e.SNIPER, missions: Yt },
              { missionsCategory: $e.SUPPORT, missions: Yt },
            ],
          },
          {
            operationId: 9,
            operationName: "Perfect strike",
            minRequiredVehicle: 6,
            maxRequiredVehicle: 10,
            missionsCategorizations: [
              { missionsCategory: $e.ASSAULT, missions: Yt },
              { missionsCategory: $e.SNIPER, missions: Yt },
              { missionsCategory: $e.SUPPORT, missions: Yt },
            ],
          },
          {
            operationId: 10,
            operationName: "Perfect strike",
            minRequiredVehicle: 6,
            maxRequiredVehicle: 10,
            missionsCategorizations: [
              { missionsCategory: $e.ASSAULT, missions: Yt },
              { missionsCategory: $e.SNIPER, missions: Yt },
              { missionsCategory: $e.SUPPORT, missions: Yt },
            ],
          },
        ],
        missionsCategory: $e.ASSAULT,
      },
    }),
    controls: () => ve,
  },
  zt = { context: "model.missionsModel" };
function Kt() {
  return (0, As.jsx)(ma, { options: zt, mocks: Gt, mode: "real", children: (0, As.jsx)(At, {}) });
}
var Xt = "Background_af83c19a",
  Zt = "Background_6cd490f5",
  Jt = "Background_noise_c5b84c8b";
function ei({ className: e }) {
  return (0, As.jsxs)("div", {
    className: Y(Xt, e),
    children: [(0, As.jsx)("div", { className: Zt }), (0, As.jsx)("div", { className: Jt })],
  });
}
var si = { rewardWidth: 296, detailWidth: 380 },
  ai = { rewardWidth: 248, detailWidth: 260 },
  ti = "done",
  ii = "inProgress";
var ni = new Set([Be.COMPLETED, Be.COMPLETED_WITH_HONORS]),
  ri = "Fill_done_81de6102",
  oi = "Fill_done__hidden_4a8ded52",
  li = "Fill_done__doneStatic_b04e330e",
  di = G(T),
  ci = (0, Xe.memo)(function ({ animationConfig: e, classNames: s }) {
    const a = z(),
      { activeComponents: t } = z(),
      i = 100 * a.percentage,
      n = 100 * (a.previous?.percentage ?? 0),
      r = void 0 === a.previous ? i : n,
      o = ge(),
      [l, d] = ce(() => ({ width: r }));
    return (
      (0, Xe.useEffect)(() => {
        o.run(() =>
          d.start(
            ee({
              baseValue: r,
              newValue: i,
              animationType: a.animationType,
              deltaVisible: t.has("delta"),
              preViewDeltaVisible: t.has("previewDelta"),
              animationConfig: e,
            }),
          ),
        );
      }, [i, d, r, a.animationType, e, t, o]),
      (0, As.jsx)(di, {
        path: "ui.progressbar.bg_pattern_base_filled_large",
        className: Y(s?.done, ri, !a.progressCompleted && oi, a.progressCompleted && li),
        repeat: "repeat",
        position: "left top",
        style: { width: l.width.to((e) => `${e}%`) },
      })
    );
  }),
  _i = "ProgressBar_13ab2776",
  mi = "ProgressBar_progressBar_f19231cf",
  ui = ["growing", "shrinking"],
  pi = Xe.memo(function (e) {
    const { introAnimationDone: s } = Ms(),
      a = pe(
        He.PROGRESSION,
        (0, Xe.useMemo)(
          () => ({
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [],
        ),
      );
    return (0, As.jsx)("div", {
      className: _i,
      ...a,
      children: (0, As.jsxs)(le, {
        size: "large",
        value: s ? e.value : e.prevValue,
        maxValue: e.maxValue,
        className: mi,
        animationType: "grow",
        children: [
          (0, As.jsxs)(le.Fill, {
            children: [(0, As.jsx)(le.Fill.Filled, {}), (0, As.jsx)(ci, {})],
          }),
          (0, As.jsx)(Se, { from: e.prevValue, steps: ui }),
        ],
      }),
    });
  }),
  gi = "Divider_657ed92",
  hi = "Divider_separator_5e4040d8",
  bi = "Divider_base__completed_76b1f722",
  fi = "Divider_point_cccdd49a";
function vi({ operationState: e, maxPoint: s, className: a }) {
  const t = ni.has(e);
  return (0, As.jsxs)("div", {
    className: Y(gi, t && bi, a),
    children: [
      (0, As.jsx)("div", { className: hi }),
      !t && (0, As.jsx)("div", { className: fi, children: s }),
    ],
  });
}
var Ni = "ContentWrapper_border_e0f7c2c",
  Ii = "ContentWrapper_border__bottom_e728cfac",
  xi = "ContentWrapper_border__top_89652dc7";
function Ei({ children: e }) {
  return (0, As.jsxs)(As.Fragment, {
    children: [
      (0, As.jsx)(sa, { className: Y(Ni, xi) }),
      e,
      (0, As.jsx)(sa, { className: Y(Ni, Ii) }),
    ],
  });
}
var yi = "InProgress_status_a90e1754",
  Si = "InProgress_point_12655571";
function Oi({ earnedPoint: e, id: s, maxPoint: a }) {
  const t = K.resolve("strings");
  return (0, As.jsx)(Ei, {
    children: (0, As.jsx)(n, {
      ...pe(
        He.PM3_POINTS,
        (0, Xe.useMemo)(
          () => ({
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [],
        ),
      ),
      className: yi,
      path: "personal_missions_30.main.progression.detail.status.active",
      params: {
        icon: (0, As.jsx)(T, {
          path: "personal_missions_30.points.c_24x24",
          width: "24rem",
          height: "24rem",
          className: Si,
        }),
        detailName: t.readOrEmpty(`personal_missions_30.detail.name.${s}`),
        earnedPoint: e,
        maxPoint: a,
      },
    }),
  });
}
var Ci = "NotReceived_wrapper_4d14069c",
  wi = "NotReceived_button_75c05936",
  ji = "NotReceived_buttonContent_bee7d2fd",
  Ai = "NotReceived_glareAttention_c2d53c79",
  Pi = De(function ({ firstElementByStatus: e, id: s, onClaim: a }) {
    const { controls: t } = js(),
      i = K.resolve("strings"),
      { animationInProgress: n } = Ms(),
      r = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            body: i.readOrEmpty(
              "personal_missions_30.main.progression.mountButton." + (e ? "active" : "disable"),
            ),
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [e, i],
        ),
      ),
      [o, l] = ce(() => ({
        from: { transform: "translate(10%, -220%) rotate(30deg)" },
        to: { transform: "translate(-60%, 30%) rotate(30deg)" },
        loop: !0,
        delay: 3e3,
        config: { duration: 1e3, easing: xe.easeOutCirc },
      }));
    return (0, As.jsx)(Ei, {
      children: (0, As.jsxs)("div", {
        className: Ci,
        children: [
          (0, As.jsx)(f, {
            disabled: !e,
            theme: "primary",
            size: "small",
            className: wi,
            classNames: { content: ji },
            ...r,
            onClick: function () {
              (r.onClick(), n || a(s));
            },
            children: i.readOrEmpty("personal_missions_30.main.progression.button"),
          }),
          e && (0, As.jsx)(G.div, { style: o, className: Ai }),
        ],
      }),
    });
  }),
  Ti = {
    base: "Detail_391b711d",
    content: "Detail_content_f72ba27c",
    wrapper: "Detail_wrapper_959320e3",
    wrapper__disabled: "Detail_wrapper__disabled_e5d2da51",
    detail: "Detail_786a8eed",
    base__done: "Detail_base__done_cdd8039b",
    preview: "Detail_preview_127f6ca4",
    arrow: "Detail_arrow_c9c63ca8",
    base__selected: "Detail_base__selected_cdd8039b",
    base__firstNotReceived: "Detail_base__firstNotReceived_cdd8039b",
    base__inProgress: "Detail_base__inProgress_cdd8039b",
    base__notReceived: "Detail_base__notReceived_cdd8039b",
    base__completed: "Detail_base__completed_cdd8039b",
    base__completedWithHonors: "Detail_base__completedWithHonors_cdd8039b",
    detailNumber: "Detail_detailNumber_ed4add15",
    detailName: "Detail_detailName_3e246437",
    base__active: "Detail_base__active_cdd8039b",
    base__received: "Detail_base__received_cdd8039b",
    glow: "Detail_glow_bda41477",
    glowComponent: "Detail_glowComponent_40426f71",
    background: "Detail_background_7783be7f",
    base__default: "Detail_base__default_cdd8039b",
    divider: "Detail_divider_5b44c41c",
    divider__first: "Detail_divider__first_4ec4b0e5",
    divider__last: "Detail_divider__last_4e63ed3b",
    video: "Detail_video_82d3b729",
  },
  Mi = De(function ({ index: e, detail: s, detailsLength: a, className: t }) {
    const i = K.resolve("strings"),
      r = K.resolve("videos"),
      o = K.resolve("sounds"),
      { model: l, controls: d } = js(),
      c = l.computes.activeOperation(),
      _ = l.currentState.get(),
      m = l.computes.requiredDetailsPoint(),
      [p, g] = (0, Xe.useState)(s),
      h = l.computes.firstDetailIndexByStatus(Tt.NOT_RECEIVED) === e,
      b = l.activeDetailId.get(),
      f = p.status === Tt.DONE,
      v = b === p.id,
      { animationInProgress: N } = Ms(),
      I = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            body: K.resolve("strings").readOrEmpty(
              "personal_missions_30.main.progression.tooltip.detail.notDone",
            ),
            split: !1,
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [],
        ),
      ),
      [x, E] = ce(() => ({ from: { opacity: 1 }, config: { duration: 200 } }));
    function y(e, s) {
      (_ === Es &&
        (l.activeDetailId.set(s), ps.send({ type: "TO_DETAIL_INFO", detailId: s, action: e })),
        _ === xs &&
          ("" === b
            ? (e === fs && (l.activeDetailId.set(s), d.showDetailInfo(s)),
              e === bs && ps.send({ type: "HIDE_DETAIL_INFO", detailId: s, action: e }))
            : ps.send({ type: "HIDE_DETAIL_INFO", detailId: s, action: e })));
    }
    function S(e) {
      (I.onClick(),
        v ||
          N ||
          (f && (o.play("yes1"), y(fs, e)),
          h && (d.updateAnimationState(Ke.ANIMATION_STARTED), y(bs, e))));
    }
    if (
      ((0, Xe.useEffect)(() => {
        p.status !== s.status
          ? E.start({
              opacity: 0,
              onRest: () => {
                (g({ ...s }), E.start({ opacity: 1, delay: 150 }));
              },
            })
          : p.earnedPoint !== s.earnedPoint && g({ ...s });
      }, [E, s, p.status, p.earnedPoint]),
      c && m)
    )
      return (0, As.jsxs)("div", {
        "data-name": "Detail",
        className: Y(
          Ti.base,
          Ti[`base__${p.status}`],
          Ti[`base__${c.operationState}`],
          v && f && Ti.base__selected,
          h && Ti.base__firstNotReceived,
          t,
        ),
        children: [
          0 === e &&
            (0, As.jsx)(vi, {
              maxPoint: 0,
              operationState: c.operationState,
              className: Y(Ti.divider, Ti.divider__first),
            }),
          (0, As.jsx)("div", { className: Ti.background }),
          (0, As.jsx)("div", { className: Ti.glow }),
          (0, As.jsx)(G.div, {
            style: x,
            className: Ti.wrapper,
            children:
              h &&
              (0, As.jsx)(u, {
                src: r.readOrEmpty("personal_missions_30.main.detail_glow"),
                className: Ti.video,
                loop: !0,
                autoplay: !0,
              }),
          }),
          (0, As.jsxs)("div", {
            className: Ti.content,
            children: [
              (0, As.jsx)("div", {
                className: Ti.detailName,
                children: i.readOrEmpty(`personal_missions_30.detail.name.${p.id}`),
              }),
              (0, As.jsx)(T, {
                path: `personal_missions_30.vehicle_detail.c_400x150.${p.id}`,
                className: Ti.detail,
                ...(!v && !f && I),
                onClick: () => S(p.id),
                onMouseEnter: function (e) {
                  (!v && !f && I.onMouseEnter(e), ((f && !v) || h) && o.play("bp_improved_reward"));
                },
              }),
              (0, As.jsx)(T, {
                path: "personal_missions_30.main.progression.arrow",
                className: Ti.arrow,
              }),
              (0, As.jsx)(T, {
                path: "personal_missions_30.main.progression.preview_icon",
                className: Ti.preview,
              }),
              (0, As.jsx)(G.div, {
                style: x,
                className: Y(Ti.wrapper, p.status === Tt.DONE && Ti.wrapper__disabled),
                children: (() => {
                  switch (p.status) {
                    case Tt.IN_PROGRESS:
                      return (0, As.jsx)(Oi, { ...p });
                    case Tt.NOT_RECEIVED:
                      return (0, As.jsx)(Pi, { id: p.id, firstElementByStatus: h, onClaim: S });
                  }
                })(),
              }),
              (0, As.jsx)(n, {
                path: "personal_missions_30.main.progression.detailNumber",
                className: Y(
                  Ti.detailNumber,
                  p.status === Tt.IN_PROGRESS && Ti.detailNumber__inProgress,
                ),
                params: {
                  number: String(e + 1).padStart(
                    2,
                    i.readOrEmpty("personal_missions_30.main.progression.counter.zero"),
                  ),
                },
              }),
            ],
          }),
          (0, As.jsx)(vi, {
            maxPoint: m[e],
            className: Y(Ti.divider, e === a - 1 && Ti.divider__last),
            operationState: c.operationState,
          }),
        ],
      });
  }),
  Di = "Progress_wrapper_4bc654f5",
  Li = "Progress_dc1d47d2";
function Ri(e, s, a, t = []) {
  const i = t.findIndex((e) => e >= s),
    n = t[i];
  if (0 === s || -1 === i || void 0 === n) return s;
  const r = a[i];
  if (!r) return 0;
  return i * e + ((s - (n - r.maxPoint)) / r.maxPoint) * e;
}
var Vi = De(
    (0, Xe.forwardRef)(function ({ className: e }, s) {
      const { model: a } = js(),
        t = a.computes.activeOperation(),
        i = a.computes.requiredDetailsPoint();
      if (!t) return;
      const {
          operationId: n,
          details: r,
          maxValue: o,
          value: l,
          deltaFrom: d,
          operationState: c,
        } = t,
        _ = r.length,
        m = o / _,
        u = Ri(m, l, r, i),
        p = Ri(m, d, r, i);
      return (0, As.jsxs)("div", {
        className: Y(Li, e),
        ref: s,
        children: [
          !ni.has(c) &&
            (0, As.jsx)("div", {
              className: Di,
              children: (0, As.jsx)(pi, { value: u, prevValue: p, maxValue: o }, n),
            }),
          r.map((e, s) => (0, As.jsx)(Mi, { index: s, detail: e, detailsLength: _ }, e.id)),
        ],
      });
    }),
  ),
  ki = {
    base: "AdditionalReward_f8c5544e",
    title: "AdditionalReward_title_9b676874",
    items: "AdditionalReward_items_e9141083",
    reward: "AdditionalReward_reward_614e1789",
    reward__style: "AdditionalReward_reward__style_63ee7343",
    base__done: "AdditionalReward_base__done_63ee7343",
    preview: "AdditionalReward_preview_d2077285",
    status: "AdditionalReward_status_fab58014",
    base__inProgress: "AdditionalReward_base__inProgress_63ee7343",
    base__hidden: "AdditionalReward_base__hidden_63ee7343",
    bold: "AdditionalReward_bold_22e4e246",
    icon: "AdditionalReward_icon_286945a9",
  },
  Bi = K.resolve("sounds"),
  Hi = K.resolve("strings"),
  $i = De(function ({
    reward: { completedTasks: e, items: s, rewardsType: a, tasksNumber: t },
    index: i,
  }) {
    const { controls: r } = js(),
      o = e === t ? ti : ii,
      l = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            body: Hi.readOrEmpty(`personal_missions_30.main.progression.tooltip.rewards.${a}`),
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [a],
        ),
      );
    return (0, As.jsxs)("div", {
      className: Y(ki.base, ki[`base__${o}`], 0 === i && ki.status__hidden),
      children: [
        (0, As.jsx)(n, {
          ...l,
          className: ki.title,
          path: `personal_missions_30.main.progression.reward.title.${a}`,
        }),
        (0, As.jsx)("div", {
          className: ki.items,
          children: s.map((e, s) => {
            if ("string" == typeof e) return;
            const a = e.name === Fe;
            return (0, As.jsxs)(
              "div",
              {
                className: Y(ki.reward, a && ki.reward__style),
                onMouseEnter: () => {
                  a && Bi.play("bp_improved_reward");
                },
                onClick: () => {
                  a && (Bi.play("yes1"), r.showStylePreview(e.id));
                },
                children: [
                  (0, As.jsx)(_e, { ...We(e, d.Big) }),
                  a &&
                    (0, As.jsx)(T, {
                      path: "personal_missions_30.main.progression.preview_icon",
                      width: "100rem",
                      height: "100rem",
                      className: ki.preview,
                    }),
                ],
              },
              s,
            );
          }),
        }),
        (0, As.jsx)("div", {
          className: ki.status,
          children: (() => {
            switch (o) {
              case ii:
                return (
                  a !== Mt.MAIN &&
                  (0, As.jsx)(n, {
                    path: `personal_missions_30.main.progression.reward.status.inProgress.${a}`,
                    params: {
                      completedTasks: (0, As.jsx)("div", { className: ki.bold, children: e }),
                      tasksNumber: (0, As.jsx)("div", { className: ki.bold, children: t }),
                    },
                  })
                );
              case ti:
                return (0, As.jsxs)(As.Fragment, {
                  children: [
                    (0, As.jsx)(T, {
                      path: "personal_missions_30.main.progression.arrow__small",
                      height: "24rem",
                      width: "24rem",
                      className: ki.icon,
                    }),
                    (0, As.jsx)(As.Fragment, {
                      children: Hi.readOrEmpty(
                        "personal_missions_30.main.progression.reward.status.received",
                      ),
                    }),
                  ],
                });
              default:
                console.error(`Unexpected status: ${o}`);
            }
          })(),
        }),
      ],
    });
  }),
  Qi = "MainReward_fc423f8a",
  Wi = "MainReward_vehicle_79e7db29",
  qi = "MainReward_vehicleInfo_567bd76c",
  Fi = "MainReward_vehicleName_2f6f9e18",
  Ui = "MainReward_preview_ac8bfcb1",
  Yi = "MainReward_button_10f377d",
  Gi = "MainReward_buttonContent_e44cd18e",
  zi = De(function ({ className: e }) {
    const s = K.resolve("strings"),
      a = K.resolve("sounds"),
      { model: t, controls: i } = js(),
      n = t.computes.activeOperation(),
      r = t.activeOperationId.get(),
      { isElite: o, vehicleLvl: l, vehicleType: d, vehicleShortName: c } = t.vehicle.get(),
      { animationInProgress: _ } = Ms();
    function m() {
      _ || (n?.vehicleInHangar ? i.showVehicleInHangar() : (a.play("yes"), i.showVehiclePreview()));
    }
    return (0, As.jsxs)("div", {
      className: Y(Qi, e),
      "data-name": "MainReward",
      children: [
        (0, As.jsx)(T, {
          className: Wi,
          path: `personal_missions_30.operation_vehicle.c_296x222.vehicle_3_${r}`,
        }),
        n?.vehicleInHangar
          ? (0, As.jsx)(f, {
              theme: "secondary",
              size: "small",
              className: Yi,
              classNames: { content: Gi },
              onClick: m,
              children: s.readOrEmpty("personal_missions_30.main.progression.reward.previewButton"),
            })
          : (0, As.jsx)(T, {
              path: "personal_missions_30.main.progression.preview_icon",
              width: "100rem",
              height: "100rem",
              className: Ui,
              onClick: m,
              onMouseEnter: function () {
                _ || a.play("highlight");
              },
            }),
        (0, As.jsxs)(Ie, {
          className: qi,
          children: [
            (0, As.jsx)(Ie.Level, { className: Fi, value: l, numberType: "roman" }),
            U(d) && (0, As.jsx)(Ie.Type, { type: d, premium: o }),
            (0, As.jsx)(Ie.Name, { className: Fi, children: c }),
          ],
        }),
      ],
    });
  }),
  Ki = "Rewards_855b83d9",
  Xi = "Rewards_reward_17816b38",
  Zi = "Rewards_divider_f047eb1d",
  Ji = "Rewards_mainReward_feb5fd02",
  en = De(
    (0, Xe.forwardRef)(function ({ className: e }, s) {
      const { model: a } = js(),
        t = a.computes.activeOperation();
      if (t)
        return (0, As.jsxs)("div", {
          ref: s,
          className: Y(Ki, e),
          children: [
            (0, As.jsx)("div", { className: Xi, children: (0, As.jsx)(zi, { className: Ji }) }),
            t.rewards.map((e, s) =>
              (0, As.jsx)(
                "div",
                {
                  children: (0, As.jsxs)("div", {
                    className: Xi,
                    children: [
                      s > 0 &&
                        (0, As.jsx)(T, {
                          path: "personal_missions_30.main.progression.divider",
                          width: "3rem",
                          height: "110rem",
                          className: Zi,
                        }),
                      (0, As.jsx)($i, { index: s, reward: e }),
                    ],
                  }),
                },
                s,
              ),
            ),
          ],
        });
    }),
  ),
  sn = {
    base: "Progression_cd193b8c",
    content: "Progression_content_5aca907b",
    content__disabled: "Progression_content__disabled_884002f1",
    progressbar: "Progression_progressbar_b1b67356",
    wrapper: "Progression_wrapper_4bac8bb7",
    scrollArea: "Progression_scrollArea_336ec7ea",
    shadow: "Progression_shadow_b01cb69a",
    shadow__left: "Progression_shadow__left_4cf02a8",
    shadow__right: "Progression_shadow__right_753d7bf7",
    arrowButton: "Progression_arrowButton_90413975",
    arrowButton__left: "Progression_arrowButton__left_aa30b6aa",
    arrowButton__right: "Progression_arrowButton__right_ca24c462",
    base__completed: "Progression_base__completed_61efd8f5",
    base__completedWithHonors: "Progression_base__completedWithHonors_61efd8f5",
    arrowButton__visible: "Progression_arrowButton__visible_627338e7",
    rewards: "Progression_rewards_32acd950",
    background: "Progression_background_d1d356ae",
    bar: "Progression_bar_e8c74acd",
  },
  an = De(function ({ className: e }) {
    const s = (0, Xe.useRef)(null),
      a = (0, Xe.useRef)(null),
      { api: t } = m(),
      i = ge(),
      n = ge(),
      { animationInProgress: r } = Ms(),
      o = ke(ps, (e) => e.value),
      d = je(o),
      c = J(),
      [_, u] = (0, Xe.useState)("hidden"),
      p = x(t, N.horizontal, void 0, { gapBeforeStart: 5 }),
      { model: g } = js(),
      h = g.computes.activeOperation(),
      b = g.activeOperationId.get(),
      f = g.operations.get(),
      v = g.computes.firstDetailIndexByStatus(Tt.NOT_RECEIVED),
      I = g.computes.firstDetailIndexByStatus(Tt.IN_PROGRESS),
      E = -1 === v ? I : v,
      { breakpoint: y } = F(),
      O = Qe(y.weight, l.large) ? ai : si,
      C = $(O.rewardWidth),
      w = $(O.detailWidth),
      j = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            body: K.resolve("strings").readOrEmpty(
              "personal_missions_30.main.progression.tooltip.toActiveStage",
            ),
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [],
        ),
      );
    function A() {
      void 0 !== E && (c.play("carouselButton"), j.onClick(), T(E));
    }
    function P(e) {
      (c.play("mouse-enter"), j.onMouseEnter(e));
    }
    function T(e) {
      i.run(() => {
        const a = s.current,
          [i, n] = t.getBounds(),
          r = t.animationScroll.scrollPosition.get(),
          o = t.getWrapperSize();
        if (!a || !o) return;
        const l = -1 === e ? n : w * e - o / 2 + C / 2;
        (0 === r && l < 0) || r === l || (c.play("bp_slide"), t.applyScroll(l));
      });
    }
    function M(e) {
      if (r) return;
      const s = g.computes.nextActiveDetail(e);
      s &&
        s.index !== v &&
        s.index !== I &&
        (ps.send({ type: "HIDE_DETAIL_INFO", detailId: s.detail.id, action: fs }), T(s.index));
    }
    return (
      be(L.ARROW_LEFT, () => M(L.ARROW_LEFT)),
      be(L.ARROW_RIGHT, () => M(L.ARROW_RIGHT)),
      (0, Xe.useEffect)(() => {
        void 0 !== E && (o !== us || (d !== Je && void 0 !== d) || T(E));
      }, [b, o]),
      (0, Xe.useEffect)(() => {
        t.recalculateContent();
      }, [f]),
      (0, Xe.useEffect)(() => {
        const e = () => {
          const e = s.current,
            i = a.current,
            [n, r] = t.getBounds(),
            o = t.animationScroll.scrollPosition.get(),
            l = t.getWrapperSize();
          if (e && i && l) {
            if (h && !ni.has(h.operationState)) {
              const s = r - e.offsetWidth + C;
              if (o <= s) {
                const a = Math.ceil(s - o);
                (i.classList.add("mask"),
                  (e.style.transform = `translateX(-${a}px)`),
                  (i.style.maskPosition = `-${a}px 100%`));
              } else (i.classList.remove("mask"), (e.style.transform = "translateX(-0px)"));
            } else (i.classList.remove("mask"), (e.style.transform = "translateX(-0px)"));
            u(
              -1 !== v || -1 !== I
                ? (function (e, s, a, t) {
                    if (void 0 === t) return "hidden";
                    const i = t * s;
                    return e > i + s ? "left" : e <= i - a ? "right" : "hidden";
                  })(o, w, l - C, E)
                : r - o > e.offsetWidth
                  ? "right"
                  : "hidden",
            );
          }
        };
        return (
          n.run(() => e()),
          t.events.on("change", e),
          t.events.on("recalculateContent", e),
          t.events.on("resizeHandled", e),
          () => {
            (t.events.off("change", e),
              t.events.off("recalculateContent", e),
              t.events.off("resizeHandled", e));
          }
        );
      }, [h, t, w, E, I, v, C, n]),
      (0, As.jsxs)("div", {
        "data-name": "Progression",
        className: Y(sn.base, sn[`base__${h?.operationState}`], sn[`base__${_}`], e),
        children: [
          (0, As.jsx)("div", { className: Y(sn.shadow, sn.shadow__left) }),
          (0, As.jsx)("div", { className: Y(sn.shadow, sn.shadow__right) }),
          (0, As.jsxs)("div", {
            className: sn.wrapper,
            children: [
              (0, As.jsx)(ei, { className: sn.background }),
              (0, As.jsx)(S, {
                areaClassName: sn.scrollArea,
                barClassNames: { base: sn.bar },
                children: (0, As.jsxs)("div", {
                  className: Y(sn.content, r && sn.content__disabled),
                  children: [
                    (0, As.jsx)(Vi, { ref: a, className: sn.progressbar }),
                    (0, As.jsx)(en, { ref: s, className: sn.rewards }),
                  ],
                }),
              }),
            ],
          }),
          (0, As.jsx)(Oa, {
            silent: !0,
            size: Ea,
            arrowDirection: "left",
            ...j,
            onClick: A,
            onMouseEnter: P,
            className: Y(
              sn.arrowButton,
              sn.arrowButton__left,
              "left" === _ && sn.arrowButton__visible,
            ),
          }),
          (0, As.jsx)(Oa, {
            silent: !0,
            size: Ea,
            arrowDirection: "right",
            ...j,
            onClick: A,
            onMouseEnter: P,
            className: Y(
              sn.arrowButton,
              sn.arrowButton__right,
              "right" === _ && sn.arrowButton__visible,
            ),
          }),
          Na.createPortal("dragging" === p.type && (0, As.jsx)(vt, {}), document.body),
        ],
      })
    );
  }),
  tn = new Set([
    Dt.PRECEDING_OPERATION_NOT_COMPLETED,
    Dt.PAUSED,
    Dt.NEXT_OPERATION_AVAILABLE,
    Dt.COMPLETED,
    Dt.AVAILABLE,
  ]),
  nn = new Set([
    Dt.REQUIRES_VEHICLE,
    Dt.PRECEDING_OPERATION_NOT_COMPLETED,
    Dt.VEHICLE_IS_IN_BATTLE,
  ]),
  rn = {
    [Dt.REQUIRES_VEHICLE]: "lock_closed",
    [Dt.PRECEDING_OPERATION_NOT_COMPLETED]: "lock_closed",
    [Dt.VEHICLE_IS_IN_BATTLE]: "lock_closed",
    [Dt.PAUSED]: "pause",
    [Dt.NEXT_OPERATION_AVAILABLE]: "checkMark",
    [Dt.COMPLETED]: "checkMark",
    [Dt.AVAILABLE]: null,
    [Dt.ACTIVE]: null,
    [Dt.CAMPAIGN_FINISHED]: null,
    [Dt.NOT_ALL_COMPLETED]: null,
    [Dt.NOT_ALL_COMPLETED_WITH_HONOR]: null,
  },
  on = {
    base: "OperationStatus_7bc3be55",
    base__hasGradient: "OperationStatus_base__hasGradient_3d20021",
    icon: "OperationStatus_icon_e0618634",
    button: "OperationStatus_button_7ab14b50",
    glareAttention: "OperationStatus_glareAttention_18133b71",
    buttonContent: "OperationStatus_buttonContent_664edec7",
  },
  ln = new Set([Dt.COMPLETED, Dt.PAUSED, Dt.AVAILABLE]),
  dn = De(function ({ currentAnimationState: e, className: s }) {
    const a = K.resolve("strings"),
      t = K.resolve("images"),
      { model: i } = js(),
      {
        currentOperationName: r,
        nextOperationName: o,
        requiredVehicleLevel: l,
        status: d,
        operationIdToPerform: c,
      } = i.status.get(),
      _ = i.computes.operationStateToPerform(c),
      m = rn[d],
      u = d === Dt.COMPLETED ? "secondary" : "primary",
      { statusStyle: p } = Ms(),
      [g, h] = ce(() => ({
        from: { transform: "translate(10%, -220%) rotate(30deg)" },
        to: { transform: "translate(-60%, 30%) rotate(30deg)" },
        loop: !0,
        delay: d === Dt.NEXT_OPERATION_AVAILABLE ? 15e3 : 3e3,
        config: { duration: 1e3, easing: X.easeOutCirc },
      }));
    return (0, As.jsxs)(G.div, {
      style: p,
      className: Y(on.base, nn.has(d) && on.base__hasGradient, s),
      children: [
        m &&
          (0, As.jsx)("div", {
            className: on.icon,
            style: {
              backgroundImage: `url(${t.readOrEmpty(`personal_missions_30.main.menu.icons.solid.${m}`)})`,
            },
          }),
        (0, As.jsx)(n, {
          path: `personal_missions_30.main.operation.status.${d}`,
          params: (() => {
            switch (d) {
              case Dt.REQUIRES_VEHICLE:
                return { requiredVehicleLevel: y(l) };
              case Dt.PAUSED:
              case Dt.COMPLETED:
              case Dt.AVAILABLE:
                return { currentOperationName: r };
              case Dt.NEXT_OPERATION_AVAILABLE:
                return { currentOperationName: r, nextOperationName: o };
              default:
                return {};
            }
          })(),
        }),
        tn.has(d) &&
          _ !== Be.LOCKED &&
          (0, As.jsxs)("div", {
            className: on.button,
            children: [
              (0, As.jsx)(f, {
                onClick: function () {
                  e === us &&
                    (ln.has(d)
                      ? ps.send({ type: "UPDATE_STATUS" })
                      : ps.send({ type: "SWITCH_OPERATION", operationId: c }));
                },
                theme: u,
                size: "small",
                classNames: { content: Y(on.buttonContent, on[`buttonContent__${u}`]) },
                children: a.readOrEmpty(`personal_missions_30.main.operation.button.${d}`),
              }),
              (d === Dt.AVAILABLE || d === Dt.NEXT_OPERATION_AVAILABLE) &&
                (0, As.jsx)(G.div, { style: g, className: on.glareAttention }),
            ],
          }),
      ],
    });
  }),
  cn = {
    base: "State_c71b06cc",
    icon: "State_icon_2d3ccaa3",
    base__selected: "State_base__selected_9f725de9",
    text: "State_text_d27af289",
    base__completedWithHonors: "State_base__completedWithHonors_9f725de9",
    base__completed: "State_base__completed_9f725de9",
    base__active: "State_base__active_9f725de9",
    base__unavailable: "State_base__unavailable_9f725de9",
    base__available: "State_base__available_9f725de9",
    base__textHidden: "State_base__textHidden_9f725de9",
  },
  _n = {
    [Be.COMPLETED_WITH_HONORS]: "checkMark_double",
    [Be.COMPLETED]: "checkMark",
    [Be.ACTIVE]: "triangularFlag",
    [Be.UNAVAILABLE]: "lock_closed",
    [Be.AVAILABLE]: "lock_open",
    [Be.LOCKED]: "lock_closed",
  };
function mn({ state: e, selected: s, className: a }) {
  const t = K.resolve("strings");
  return (0, As.jsxs)("div", {
    className: Y(cn.base, cn[`base__${e}`], s ? cn.base__selected : cn.base__textHidden, a),
    children: [
      (0, As.jsx)(T, { path: `personal_missions_30.main.menu.icons.${_n[e]}`, className: cn.icon }),
      e !== Be.LOCKED &&
        (0, As.jsx)("div", {
          className: cn.text,
          children: t.readOrEmpty(`personal_missions_30.main.menuItem.state.${e}`),
        }),
    ],
  });
}
var un = "VehicleName_c038d9d8",
  pn = "VehicleName_name_13a273f",
  gn = "VehicleName_playVideoButton_10de3bdb",
  hn = De(function ({ operationName: e }) {
    const { controls: s } = js(),
      a = K.resolve("strings"),
      t = K.resolve("sounds"),
      i = pe(
        He.CUSTOM_SIMPLE,
        (0, Xe.useMemo)(
          () => ({
            body: a.readOrEmpty("personal_missions_30.main.menuItem.tooltip.videoIntro"),
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [a],
        ),
      );
    return (0, As.jsxs)("div", {
      className: un,
      children: [
        (0, As.jsx)("div", { className: pn, children: e }),
        (0, As.jsx)(T, {
          className: gn,
          path: "personal_missions_30.main.menu.icons.solid.video",
          width: 32,
          height: 32,
          ...i,
          onClick: function () {
            (t.play("yes"), s.playIntroVideoClick(), i.onClick());
          },
          onMouseEnter: function (e) {
            (i.onMouseEnter(e), t.play("highlight"));
          },
        }),
      ],
    });
  }),
  bn = {
    base: "MenuItem_d36069b6",
    base__selected: "MenuItem_base__selected_b91feb1b",
    wrapper: "MenuItem_wrapper_d941deee",
    vehicleImage: "MenuItem_vehicleImage_1697986e",
    base__unavailable: "MenuItem_base__unavailable_28be5e00",
    base__locked: "MenuItem_base__locked_28be5e00",
    infoBox: "MenuItem_infoBox_effb61f3",
    vehicleName: "MenuItem_vehicleName_a562c8af",
    state: "MenuItem_state_b65b146b",
  };
function fn({ state: e, operationId: s, operationIcon: a, operationName: t, selected: i }) {
  const n = K.resolve("strings"),
    r = K.resolve("sounds"),
    o = Ne(
      "operation",
      (0, Xe.useMemo)(() => [s], [s]),
    ),
    l = pe(
      He.CUSTOM_SIMPLE,
      (0, Xe.useMemo)(
        () => ({
          body: n.readOrEmpty("personal_missions_30.campaignSelector.operation.tooltip.locked"),
          resId: K.resolve("views").read((e) =>
            e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
          ),
        }),
        [n],
      ),
    ),
    d = Ce(e, {
      initial: { opacity: 1 },
      from: { opacity: 0 },
      enter: {
        opacity: 1,
        onStart() {
          e === Be.ACTIVE && r.play("gui_hangar_ammunition_panel_removed_dk");
        },
      },
      leave: { opacity: 0 },
      config: { duration: 200 },
      exitBeforeEnter: !0,
    });
  return (0, As.jsx)("div", {
    className: Y(bn.base, bn[`base__${e}`], i && bn.base__selected),
    children: (0, As.jsxs)("div", {
      className: bn.wrapper,
      ...(e === Be.LOCKED ? l : o),
      children: [
        (0, As.jsx)(T, {
          path: `personal_missions_30.operation_vehicle.c_150x100.${a}`,
          className: bn.vehicleImage,
          onMouseEnter: function () {
            i || r.play("highlight");
          },
          onClick: function () {
            i || r.play("tabs");
          },
        }),
        (0, As.jsxs)("div", {
          className: bn.infoBox,
          children: [
            (0, As.jsx)("div", {
              className: bn.vehicleName,
              children: (0, As.jsx)(hn, { operationName: t }),
            }),
            d((e, s) =>
              (0, As.jsx)(G.div, {
                style: e,
                children: (0, As.jsx)(mn, { selected: i, state: s, className: bn.state }),
              }),
            ),
          ],
        }),
      ],
    }),
  });
}
var vn = "Menu_f1a51291",
  Nn = "Menu_list_bb43d3a9",
  In = "Menu_status_3546b8c6",
  xn = "Menu_chevron_64fd0b8c",
  En = new Set([
    Dt.ACTIVE,
    Dt.NOT_ALL_COMPLETED_WITH_HONOR,
    Dt.NOT_ALL_COMPLETED,
    Dt.CAMPAIGN_FINISHED,
  ]),
  yn = De(function ({ className: e }) {
    const { model: s } = js(),
      a = s.menuItems.get(),
      { status: t } = s.status.get(),
      i = s.activeOperationId.get(),
      n = ke(ps, (e) => e.value),
      { menuStyle: r } = Ms();
    return (0, As.jsxs)(G.div, {
      style: r,
      className: Y(vn, e),
      children: [
        (0, As.jsx)("div", {
          className: Nn,
          children: g(a, (e, s) =>
            (0, As.jsxs)(
              Xe.Fragment,
              {
                children: [
                  (0, As.jsx)("div", {
                    onClick: () =>
                      (function (e, s) {
                        e !== Be.LOCKED &&
                          n === us &&
                          i !== s &&
                          ps.send({ type: "SWITCH_OPERATION", operationId: s });
                      })(e.state, e.operationId),
                    children: (0, As.jsx)(fn, { ...e, selected: i === e.operationId }),
                  }),
                  s !== a.length - 1 &&
                    (0, As.jsx)(T, {
                      path: "personal_missions_30.main.menu.icons.chevron_right",
                      width: 10,
                      height: 26,
                      className: xn,
                    }),
                ],
              },
              e.operationId,
            ),
          ),
        }),
        !En.has(t) && (0, As.jsx)(dn, { currentAnimationState: n, className: In }),
      ],
    });
  }),
  Sn = (function (e) {
    return (
      (e.DEFAULT = "default"),
      (e.COMPLETED_WITH_HONOR = "completedWithHonor"),
      (e.COMPLETED = "completed"),
      e
    );
  })({}),
  On = "NewOperationBanner_8e4ab8a",
  Cn = "NewOperationBanner_flag_7964203e",
  wn = "NewOperationBanner_glow_b7bd7fdc",
  jn = "NewOperationBanner_border_8238287a",
  An = "NewOperationBanner_background_53154b2a",
  Pn = "NewOperationBanner_badge_56abcb78",
  Tn = "NewOperationBanner_attentionBorder_12528814",
  Mn = "NewOperationBanner_vehicle_552c1d48",
  Dn = "NewOperationBanner_title_7b95faf7",
  Ln = "NewOperationBanner_maskedArea_ca087475",
  Rn = "NewOperationBanner_glareHover_bbd5ed5e",
  Vn = K.resolve("sounds"),
  kn = K.resolve("strings"),
  Bn = [
    { opacity: 0.4, config: { duration: 1300, easing: xe.easeInCubic } },
    { opacity: 1, config: { duration: 1300, easing: xe.easeOutCubic } },
  ],
  Hn = De(function ({ className: e }) {
    const { model: s } = js(),
      { bannerState: a, firstTimeEntrance: t, operationId: i } = s.banner.get(),
      n = (0, Xe.useRef)(0),
      { bannerStyle: r, introAnimationDone: o } = Ms(),
      [l, d] = ce(() => ({ from: { opacity: 0 } }));
    (0, Xe.useEffect)(() => {
      o &&
        d.start({
          opacity: 1,
          config: { duration: 2e3, easing: xe.easeOutCubic },
          onRest: () => {
            d.start({
              from: { opacity: 1 },
              to: Bn,
              loop: () => (
                (n.current += 1),
                7 === n.current &&
                  d.start({
                    to: { opacity: 0 },
                    config: { duration: 1300, easing: xe.easeInCubic },
                  }),
                n.current < 7
              ),
            });
          },
        });
    }, [d, o]);
    const c = Ne(
      "operation",
      (0, Xe.useMemo)(() => [i], [i]),
    );
    return (0, As.jsxs)(G.div, {
      style: r,
      className: Y(On, e),
      children: [
        t &&
          (0, As.jsxs)(As.Fragment, {
            children: [
              (0, As.jsx)(G.div, { style: l, className: wn }),
              (0, As.jsx)(G.div, {
                style: l,
                className: Dn,
                children: kn.readOrEmpty("personal_missions_30.main.banner.title"),
              }),
            ],
          }),
        (0, As.jsxs)("div", {
          className: Cn,
          ...c,
          onClick: function () {
            (Vn.play("yes1"),
              c.onClick(),
              ps.send({ type: "SWITCH_OPERATION", operationId: i, operationType: "additional" }));
          },
          onMouseEnter: function (e) {
            (Vn.play("gui_hangar_hover"), c.onMouseEnter(e));
          },
          children: [
            t &&
              (0, As.jsx)(G.div, {
                style: l,
                children: (0, As.jsx)(T, {
                  path: "personal_missions_30.main.new_operation_banner.attention_border",
                  width: "140rem",
                  height: "240rem",
                  className: Tn,
                }),
              }),
            (0, As.jsx)(T, {
              path: "personal_missions_30.main.new_operation_banner.border",
              width: "100%",
              height: "100%",
              className: jn,
            }),
            (0, As.jsx)(T, {
              path: "personal_missions_30.main.new_operation_banner.background",
              width: "100%",
              height: "100%",
              className: An,
            }),
            (0, As.jsx)("div", { className: Ln, children: (0, As.jsx)("div", { className: Rn }) }),
            a !== Sn.DEFAULT &&
              (0, As.jsx)(T, {
                path: `personal_missions_30.main.new_operation_banner.badge_${a}`,
                width: "82rem",
                height: "60rem",
                className: Pn,
              }),
            (0, As.jsx)(T, {
              path: "personal_missions_30.main.new_operation_banner.vehicle",
              width: "130rem",
              height: "180rem",
              className: Mn,
            }),
          ],
        }),
      ],
    });
  }),
  $n = "Completed_f9b3442",
  Qn = "Completed_image_68376a7c",
  Wn = "Completed_title_53a638e0",
  qn = "Completed_description_dd74aea4",
  Fn = "Completed_button_2f65c2e1",
  Un = "Completed_operation_681298f",
  Yn = "Completed_glow_a9f265a3",
  Gn = "Completed_rays_8566affd",
  zn = De(function ({ className: e }) {
    const s = K.resolve("strings"),
      { model: a } = js(),
      {
        currentOperationName: t,
        nextOperationName: i,
        operationIdToPerform: r,
        status: o,
      } = a.status.get(),
      d = a.computes.operationStateToPerform(r),
      c = a.campaignName.get(),
      { breakpoint: _ } = F(),
      m = Qe(_.weight, l.large) ? w.small : w.medium,
      { completedStateStyle: u, animationInProgress: p } = Ms();
    return (0, As.jsxs)(G.div, {
      style: u,
      className: Y($n, e),
      children: [
        (0, As.jsx)("div", { className: Yn }),
        (0, As.jsx)("div", { className: Gn }),
        (0, As.jsx)(T, {
          className: Qn,
          path: "personal_missions_30.campaign_selector.done_160",
          width: "160rem",
          height: "160rem",
          adaptive: {
            large: {
              width: 220,
              height: 220,
              path: "personal_missions_30.campaign_selector.done_220",
            },
          },
        }),
        (0, As.jsx)("div", {
          className: Wn,
          children: s.readOrEmpty("personal_missions_30.main.complete.title"),
        }),
        (0, As.jsx)(n, {
          className: qn,
          path: `personal_missions_30.main.complete.description.${o}`,
          params: {
            currentOperationName: (0, As.jsx)("span", { className: Un, children: t }),
            nextOperationName: (0, As.jsx)("span", { className: Un, children: i }),
            campaignName: (0, As.jsx)("span", { className: Un, children: c }),
          },
        }),
        o !== Dt.CAMPAIGN_FINISHED &&
          d !== Be.LOCKED &&
          (0, As.jsx)(f, {
            className: Fn,
            theme: "primary",
            size: m,
            onClick: function () {
              p ||
                ps.send({ type: "SWITCH_OPERATION", operationId: r, operationType: "additional" });
            },
            children: s.readOrEmpty("personal_missions_30.main.complete.button"),
          }),
      ],
    });
  }),
  Kn = "Completed_cc94136f",
  Xn = "Completed_image_3b32a21f",
  Zn = "Completed_text_3d00c33a";
function Jn({ missionCategory: e }) {
  const s = K.resolve("strings");
  return (0, As.jsxs)("div", {
    className: Kn,
    children: [
      (0, As.jsx)(T, {
        className: Xn,
        path: "personal_missions_30.common.card.done_small",
        width: "80rem",
        height: "80rem",
        adaptive: {
          medium: { width: 110, height: 110, path: "personal_missions_30.common.card.done_big" },
        },
      }),
      s
        .readOrEmpty("personal_missions_30.main.mission.text.completed")
        .split("\n")
        .map((s) =>
          (0, As.jsx)(
            M,
            {
              className: Zn,
              text: s,
              params: {
                missionType: (0, As.jsx)(n, { path: `personal_missions_30.common.category.${e}` }),
              },
            },
            s,
          ),
        ),
    ],
  });
}
function er(e, s = 0) {
  return 100 * (e + s) + 20 * e;
}
var sr = "Title_1676083a",
  ar = "Title_text_3a1c405f",
  tr = "Title_image_899d070e";
function ir({ missionCategory: e }) {
  const s = K.resolve("strings");
  return (0, As.jsxs)("div", {
    className: sr,
    children: [
      (0, As.jsx)(T, {
        path: `personal_missions_30.category.c_32x32.${e}`,
        width: "32rem",
        height: "32rem",
        adaptive: {
          medium: { width: 36, height: 36, path: `personal_missions_30.category.c_36x36.${e}` },
          extraLarge: { width: 48, height: 48, path: `personal_missions_30.category.c_48x48.${e}` },
        },
        className: tr,
      }),
      (0, As.jsx)("div", {
        className: ar,
        children: s.readOrEmpty(`personal_missions_30.common.category.${e}`),
      }),
    ],
  });
}
var nr = {
  base: "VehicleTypes_54108783",
  image: "VehicleTypes_image_41f6ac8c",
  base__assault: "VehicleTypes_base__assault_8f698c7c",
  base__support: "VehicleTypes_base__support_8f698c7c",
  base__sniper: "VehicleTypes_base__sniper_8f698c7c",
  line: "VehicleTypes_line_d3555d32",
};
function rr({ missionCategory: e, className: s }) {
  return (0, As.jsxs)("div", {
    className: Y(nr.base, nr[`base__${e}`], s),
    children: [
      (0, As.jsx)("div", { className: nr.line }),
      (0, As.jsx)(T, { path: `personal_missions_30.common.card.${e}_types`, className: nr.image }),
      (0, As.jsx)("div", { className: nr.line }),
    ],
  });
}
var or = "DefaultCard_2c35f6e",
  lr = "DefaultCard_content_ac73ae55",
  dr = "DefaultCard_cardWrapper_e41c5beb",
  cr = "DefaultCard_card_e7c521c9",
  _r = "DefaultCard_header_7ac329f8",
  mr = "DefaultCard_vehicleTypes_c0edf390",
  ur = "DefaultCard_innerContent_9d3b73d1",
  pr = "DefaultCard_footer_93929a8f",
  gr = "DefaultCard_quests_2aaa2468",
  hr = "DefaultCard_separator_fafec470",
  br = "DefaultCard_rewards_14dfa3b1",
  fr = ["currentMissionNumber", "currentProgressValue", "missionStatus"],
  vr = De(function ({ index: e, mission: s }) {
    const a = K.resolve("views"),
      t = K.resolve("sounds"),
      { controls: i } = js(),
      n = ke(ps, (e) => e.value),
      [r, o] = (0, Xe.useState)(s),
      l = ie({
        contentId: a.read((e) =>
          e.mono.personal_missions_30.tooltips.missions_category_tooltip("resId"),
        ),
        args: { category: r.missionCategory },
      }),
      [d, c] = ce(() => ({ from: { opacity: 0, transform: "translateY(20rem)" } })),
      _ = (0, Xe.useMemo)(
        () => fr.some((e) => r[e] !== s[e]),
        [
          s.currentMissionNumber,
          s.currentProgressValue,
          s.missionStatus,
          r.currentMissionNumber,
          r.currentProgressValue,
          r.missionStatus,
        ],
      );
    return (
      me(() => {
        n === us &&
          c.start({
            opacity: 1,
            transform: "translateY(0rem)",
            config: { duration: 300, easing: X.easeOutQuart },
            delay: er(e),
          });
      }),
      (0, Xe.useEffect)(() => {
        n === Je || (s.missionStatus === va.ACTIVE && r.missionStatus === va.LOCKED)
          ? o(s)
          : _ &&
            n === us &&
            c.start({
              opacity: 0,
              transform: "translateY(-20rem)",
              config: { duration: 300, easing: X.easeInQuart },
              delay: 50 * e,
              onRest: () => {
                (o(s),
                  c.set({ transform: "translateY(20rem)" }),
                  c.start({
                    opacity: 1,
                    transform: "translateY(0rem)",
                    config: { duration: 300, easing: X.easeOutQuart },
                    delay: er(e, 3),
                  }));
              },
            });
      }, [c, n, e, s, _, r.missionStatus]),
      (0, Xe.useEffect)(() => {
        switch (n) {
          case Ze:
          case es:
          case is:
          case rs:
            c.start({
              opacity: 0,
              transform: "translateY(-20rem)",
              config: { duration: 300, easing: X.easeInQuart },
              delay: 50 * e,
            });
            break;
          case Je:
          case ds:
          case ns:
            (c.set({ transform: "translateY(20rem)" }),
              c.start({
                opacity: 1,
                transform: "translateY(0rem)",
                config: { duration: 300, easing: X.easeOutQuart },
                delay: er(e, 3),
              }));
        }
      }, [c, n, e]),
      (0, As.jsxs)(G.div, {
        style: d,
        className: or,
        onClick: function () {
          n === us &&
            (t.play("yes"),
            i.updateAnimationState(Ke.ANIMATION_STARTED),
            ps.send({ type: "TO_MISSIONS", missionCategory: r.missionCategory }));
        },
        children: [
          (0, As.jsx)(La, {
            cardType: gs,
            missionStatus: r.missionStatus,
            currentMissionNumber: r.currentMissionNumber,
            maxMissions: r.maxMissions,
          }),
          (0, As.jsx)(se, {
            className: lr,
            classNames: { wrapper: dr },
            multiple: !0,
            children: (0, As.jsxs)("div", {
              className: cr,
              children: [
                (0, As.jsxs)("div", {
                  className: _r,
                  ...l,
                  children: [
                    (0, As.jsx)(ir, { missionCategory: r.missionCategory }),
                    (0, As.jsx)(rr, { missionCategory: r.missionCategory, className: mr }),
                  ],
                }),
                (() => {
                  switch (r.missionStatus) {
                    case va.ACTIVE:
                    case va.LOCKED:
                      return (0, As.jsxs)("div", {
                        className: ur,
                        children: [
                          (0, As.jsx)(ct, { mission: r, className: gr, cardType: gs }),
                          (0, As.jsxs)("div", {
                            className: pr,
                            children: [
                              r.maxProgressValue > 1 &&
                                (0, As.jsx)(Ya, {
                                  cardIndex: e,
                                  cardType: gs,
                                  currentProgressValue: r.currentProgressValue,
                                  maxProgressValue: r.maxProgressValue,
                                }),
                              (0, As.jsx)(sa, { type: "withoutAlpha", className: hr }),
                              (0, As.jsx)(mt, { rewards: r.rewards, className: br }),
                            ],
                          }),
                        ],
                      });
                    case va.DISABLED:
                      return (0, As.jsx)(pt, {});
                    case va.COMPLETED:
                      return (0, As.jsx)(Jn, { missionCategory: r.missionCategory });
                    default:
                      console.error(`Unexpected previousMission status: ${r.missionStatus}`);
                  }
                })(),
              ],
            }),
          }),
        ],
      })
    );
  }),
  Nr = {
    base: "AdditionalCard_15bcf296",
    wrapper: "AdditionalCard_wrapper_a2077e5e",
    title: "AdditionalCard_title_e358e467",
    base__completed: "AdditionalCard_base__completed_f7c5f11b",
    content: "AdditionalCard_content_99f366cc",
    status: "AdditionalCard_status_798a8fd4",
    base__daily: "AdditionalCard_base__daily_f7c5f11b",
    image: "AdditionalCard_image_aa708d2c",
    base__weekly: "AdditionalCard_base__weekly_f7c5f11b",
    progress: "AdditionalCard_progress_e4831808",
    currentValue: "AdditionalCard_currentValue_9b3afc4c",
    text: "AdditionalCard_text_4b72abae",
  },
  Ir = De(function ({
    additionalMission: { currentPoints: e, maxPoints: s, type: a },
    operationState: t,
    progressHidden: i,
    className: r,
  }) {
    const o = K.resolve("strings"),
      { model: l, controls: d } = js(),
      { status: c } = l.status.get(),
      _ = t === Be.ACTIVE && c !== Dt.PAUSED && !i,
      m = _ && e === s,
      [u, p] = (0, Xe.useState)({ currentPoints: e, maxPoints: s, completed: m, progressShown: _ }),
      { animationInProgress: g } = Ms(),
      h = ke(ps, (e) => e.value),
      b = pe(
        He.PM3_POINTS,
        (0, Xe.useMemo)(
          () => ({
            resId: K.resolve("views").read((e) =>
              e.mono.personal_missions_30.tooltips.param_tooltip("resId"),
            ),
          }),
          [],
        ),
      );
    return (
      (0, Xe.useEffect)(() => {
        (h !== ms && h !== Je) ||
          p({ currentPoints: e, maxPoints: s, completed: m, progressShown: _ });
      }, [h, m, e, s, _]),
      (0, Xe.useEffect)(() => {
        (u.currentPoints === e && u.progressShown === _) ||
          h !== us ||
          !_ ||
          ps.send({ type: "HIDE_ADDITIONAL_MISSIONS" });
      }, [h, e, _, u.currentPoints, u.progressShown]),
      (0, As.jsx)(se, {
        className: Y(Nr.base, u.completed && Nr.base__completed, Nr[`base__${a}`]),
        classNames: { wrapper: r },
        onClick: function () {
          d.openAdditionalMission();
        },
        status: u.completed ? ae.done : void 0,
        children: (0, As.jsxs)("div", {
          className: Nr.wrapper,
          children: [
            (0, As.jsx)("div", {
              className: Nr.title,
              children: o.readOrEmpty(`personal_missions_30.main.additionalMission.title.${a}`),
            }),
            (0, As.jsx)(sa, { type: "withoutAlpha", className: Nr.separator }),
            (0, As.jsxs)("div", {
              className: Nr.content,
              children: [
                (0, As.jsxs)("div", {
                  className: Nr.status,
                  ...b,
                  children: [
                    (0, As.jsx)(T, {
                      path: `personal_missions_30.main.additional_card.${a}`,
                      className: Nr.image,
                    }),
                    u.progressShown &&
                      (0, As.jsx)(n, {
                        className: Nr.progress,
                        path: "personal_missions_30.main.mission.counter",
                        params: {
                          currentValue: (0, As.jsx)("span", {
                            className: Nr.currentValue,
                            children: u.currentPoints,
                          }),
                          maxValue: s,
                        },
                      }),
                  ],
                }),
                (0, As.jsx)("div", {
                  children: (0, As.jsx)(n, {
                    className: Nr.text,
                    path: `personal_missions_30.main.additionalMission.text.${u.completed ? "completed" : a}`,
                  }),
                }),
              ],
            }),
          ],
        }),
      })
    );
  }),
  xr = "Missions_74bb97b6",
  Er = "Missions_additionalCardsWrapper_8e829c9b",
  yr = "Missions_additionalCard_8b2b9913",
  Sr = De(function ({ className: e }) {
    const { model: s } = js(),
      { additionalCardStyle: a } = Ms(),
      t = s.computes.activeOperation();
    if (!t) return null;
    const i = t.additionalMissions.some((e) => e.isProgressHidden);
    return (0, As.jsxs)("div", {
      className: Y(xr, e),
      children: [
        t.missions.map((e, s) => (0, As.jsx)(vr, { mission: e, index: s }, s)),
        t.operationState !== Be.COMPLETED &&
          t.additionalMissions.some((e) => e.isEnabled) &&
          (0, As.jsx)(G.div, {
            style: a,
            className: Er,
            children: t.additionalMissions.map((e) =>
              e.isEnabled
                ? (0, As.jsx)(
                    Ir,
                    {
                      additionalMission: e,
                      operationState: t.operationState,
                      progressHidden: i,
                      className: yr,
                    },
                    e.type,
                  )
                : null,
            ),
          }),
      ],
    });
  }),
  Or = "Progression_dc19a034",
  Cr = "Progression_missions_a14a8547",
  wr = "Progression_banner_ade22754",
  jr = "Progression_completed_95b1e94b",
  Ar = "Progression_menu_ad782db3",
  Pr = De(function () {
    const { model: e } = js(),
      s = e.computes.activeOperation(),
      a = e.activeOperationId.get(),
      { enabled: t, operationId: i } = e.banner.get();
    return (0, As.jsxs)("div", {
      className: Or,
      children: [
        (0, As.jsx)(yn, { className: Ar }),
        s?.operationId !== i &&
          t &&
          (0, As.jsx)("div", { className: wr, children: (0, As.jsx)(Hn, {}) }),
        s?.operationState === Be.COMPLETED_WITH_HONORS
          ? (0, As.jsx)(zn, { className: jr }, a)
          : (0, As.jsx)(Sr, { className: Cr }),
      ],
    });
  }),
  Tr = {
    sceneWrapper: "Main_sceneWrapper_84c5dae7",
    progressionShadow: "Main_progressionShadow_ca6ff6b5",
    missionsShadow: "Main_missionsShadow_eb81cd44",
    vignette: "Main_vignette_4ff7a20d",
    shadow: "Main_shadow_dd29bf43",
    base: "Main_aae0650c",
    wrapper: "Main_wrapper_77b681a3",
    wrapper__disabled: "Main_wrapper__disabled_7d2b6ba9",
    base__missions: "Main_base__missions_84c5dae7",
    base__assembling: "Main_base__assembling_84c5dae7",
    base__progression: "Main_base__progression_84c5dae7",
    base__completedWithHonors: "Main_base__completedWithHonors_84c5dae7",
    completedWithHonorsShadow: "Main_completedWithHonorsShadow_cc7ae74e",
    progress: "Main_progress_a05440d5",
    glow: "Main_glow_437189d1",
    up: "Main_up_84c5dae7",
    fadeIn: "Main_fadeIn_84c5dae7",
    glowFadeInUp: "Main_glowFadeInUp_84c5dae7",
    raysAppearance: "Main_raysAppearance_84c5dae7",
    rotate: "Main_rotate_84c5dae7",
  },
  Mr = De(function () {
    const { model: e, controls: s } = js(),
      a = e.computes.activeOperation(),
      t = e.currentState.get(),
      { progressionStyle: i, animationInProgress: n } = Ms(),
      r = t === xs || n;
    be(L.ESCAPE, function () {
      if (n) return;
      s.goBack();
    });
    const o = W((e) => {
        r || s.mouseOver3dScene(e);
      }),
      l = W((e) => {
        t === Es || n || s.moveSpace(e);
      });
    return (
      (0, Xe.useEffect)(() => {
        if (t === xs || t === Is || n) s.mouseOver3dScene({ isOver3dScene: !1 });
        else {
          const e = Z(),
            a = document.elementFromPoint(e.x, e.y);
          Tr.sceneWrapper &&
            a &&
            s.mouseOver3dScene({ isOver3dScene: a.classList.contains(Tr.sceneWrapper) });
        }
      }, [t, n, s]),
      (0, Xe.useEffect)(
        () => (
          ps.start(),
          () => {
            ps.stop();
          }
        ),
        [],
      ),
      (0, Xe.useLayoutEffect)(() => {
        C(!0);
      }),
      (0, As.jsxs)("div", {
        className: Y(Tr.base, Tr[`base__${t}`], Tr[`base__${a?.operationState}`]),
        "data-name": "Dashboard",
        children: [
          (0, As.jsx)(he, {
            className: Tr.sceneWrapper,
            moveSpace: l,
            onMouseOver3dScene: o,
            moveSpaceEnabled: r,
          }),
          (0, As.jsx)("div", { className: Tr.completedWithHonorsShadow }),
          (0, As.jsx)("div", { className: Tr.vignette }),
          (0, As.jsx)("div", { className: Tr.progressionShadow }),
          (0, As.jsx)("div", { className: Tr.missionsShadow }),
          (0, As.jsxs)("div", {
            className: Y(Tr.wrapper, n && Tr.wrapper__disabled),
            "data-test-id": `isDisabled-${String(n)}`,
            children: [
              (() => {
                switch (t) {
                  case Es:
                    return (0, As.jsx)(Pr, {});
                  case Is:
                    return (0, As.jsx)(Kt, {});
                  case xs:
                    return (0, As.jsx)(Js, {});
                  default:
                    console.error(`Unexpected main screen state: ${t}`);
                }
              })(),
              (0, As.jsx)(G.div, {
                style: i,
                className: Tr.progress,
                children: (0, As.jsx)(ne, { settings: Ss, children: (0, As.jsx)(an, {}) }),
              }),
            ],
          }),
        ],
      })
    );
  });
fe(
  (0, As.jsx)(ws, {
    children: (0, As.jsx)(Ts, {
      children: (0, As.jsx)(b, { soundsOverrides: ys, children: (0, As.jsx)(Mr, {}) }),
    }),
  }),
  { fullScreen: !0 },
).then(() => C(!1));
