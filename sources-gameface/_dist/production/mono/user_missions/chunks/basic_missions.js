import { r as e } from "./rolldown-runtime.js";
import {
  At as s,
  Bt as i,
  Ct as t,
  D as o,
  Dn as r,
  Dt as a,
  E as n,
  En as l,
  F as c,
  Ft as d,
  Gt as m,
  Ht as u,
  I as _,
  It as p,
  Jt as g,
  K as f,
  Kt as x,
  Lt as h,
  Mn as b,
  Mt as C,
  Nt as v,
  O as N,
  On as y,
  Ot as I,
  Pn as j,
  Pt as k,
  Q as M,
  Sn as E,
  St as w,
  Tt as S,
  Ut as P,
  Vt as B,
  Wt as O,
  X as T,
  Xt as A,
  Y as L,
  _ as D,
  an as W,
  at as F,
  b as H,
  c as G,
  cn as V,
  d as q,
  fn as $,
  ft as z,
  g as U,
  gn as Q,
  h as Y,
  hn as X,
  in as K,
  j as J,
  jt as Z,
  kt as ee,
  l as se,
  ln as ie,
  m as te,
  on as oe,
  p as re,
  rn as ae,
  rt as ne,
  u as le,
  un as ce,
  vt as de,
  wn as me,
  wt as ue,
  xn as _e,
  yn as pe,
  z as ge,
} from "./lib.js";
import { t as fe } from "../hub/bundle.js";
import { t as xe } from "./reward_wrapper.js";
import { n as he, r as be } from "./helpers.js";
var [Ce, ve] = t()(
    ({ observableModel: e }) => e.object(),
    ({ externalModel: e }) => ({
      goToCampaigns: e.createCallbackNoArgs("goToCampaigns"),
      goToOperation: e.createCallbackNoArgs("goToOperation"),
    }),
  ),
  Ne = (function (e) {
    return (
      (e.CAMPAIGN_NOT_ACTIVATED = "campaignNotActivated"),
      (e.IN_PROGRESS = "inProgress"),
      (e.IN_PROGRESS_FOR_HONORS = "inProgressForHonors"),
      (e.COMPLETED = "completed"),
      (e.COMPLETED_WITH_HONORS = "completedWithHonors"),
      e
    );
  })({}),
  ye = "ActionButton_20d194fb",
  Ie = "ActionButton_text_eb11c2b7",
  je = e(g(), 1);
function ke({ textPath: e, ...s }) {
  return (0, je.jsx)(z, {
    ...s,
    className: r(ye, s.className),
    children: (0, je.jsx)(F, { className: Ie, path: e }),
  });
}
var Me = "TextBlock_97d73ac3",
  Re = "TextBlock_base__centered_d13b3a4b",
  Ee = "TextBlock_title_770e50f6",
  we = "TextBlock_description_eacddfcf",
  Se = j.resolve("strings");
j.resolve("aliases");
var Pe = (e, s, i) => {
    const t = `${e}.${s}`;
    return s === Ne.COMPLETED_WITH_HONORS ? `${t}.${i ? "allCompleted" : "default"}` : t;
  },
  Be = de(function ({ centered: e = !1, className: s, classNames: i }) {
    const { model: t } = ve(),
      {
        state: o,
        allOperationsCompleted: a,
        currentOperationName: n,
        nextOperationName: l,
        stageNumber: d,
        totalProgress: m,
      } = t.get();
    return (0, je.jsxs)("div", {
      className: r(Me, e && Re, s),
      children: [
        (0, je.jsx)(F, {
          path: Pe("user_missions.hub.basic_missions.personal.title", o, a),
          params: { currentOperationName: n, nextOperationName: l, stageNumber: d },
          className: r(Ee, i?.title),
        }),
        (0, je.jsx)(c, {
          classMix: r(we, i?.description),
          justifyContent: e ? D.Center : D.FlexStart,
          text: Se.readOrEmpty(Pe("user_missions.hub.basic_missions.personal.description", o, a))
            .replace("{{currentOperationName}}", n)
            .replace("{{nextOperationName}}", l)
            .replace("{{totalProgress}}", m.toString()),
          isTruncationAvailable: !0,
        }),
      ],
    });
  }),
  Oe = "CampaignNotActivated_9407dfc7",
  Te = "CampaignNotActivated_textBlock_c662540",
  Ae = "CampaignNotActivated_title_d30bb4f2",
  Le = de(function () {
    const { controls: e } = ve();
    return (0, je.jsxs)("div", {
      className: Oe,
      children: [
        (0, je.jsx)(Be, { className: Te, classNames: { title: Ae } }),
        (0, je.jsx)(ke, {
          theme: "primary",
          onClick: e.goToCampaigns,
          textPath: "user_missions.hub.basic_missions.personal.button.to_campaign",
        }),
      ],
    });
  }),
  De = "Completed_47cefd15",
  We = "Completed_textBlock_15b3296b",
  Fe = de(function () {
    const { controls: e } = ve();
    return (0, je.jsxs)("div", {
      className: De,
      children: [
        (0, je.jsx)(Be, { className: We }),
        (0, je.jsx)(ke, {
          theme: "primary",
          onClick: e.goToOperation,
          textPath: "user_missions.hub.basic_missions.personal.button.to_operation",
        }),
      ],
    });
  }),
  He = "CompletedWithHonors_bc0ee63d",
  Ge = "CompletedWithHonors_base__allCompleted_632ea0e2",
  Ve = "CompletedWithHonors_completedIcon_de0cf0c3",
  qe = "CompletedWithHonors_textBlock_9e298c15",
  $e = "CompletedWithHonors_base__hasUncompleted_906ea6c6",
  ze = "CompletedWithHonors_title_a75dacc1",
  Ue = "CompletedWithHonors_description_aead74a",
  Qe = de(function () {
    const { model: e, controls: s } = ve(),
      { allOperationsCompleted: i } = e.get();
    return (0, je.jsxs)("div", {
      className: r(He, i ? Ge : $e),
      children: [
        i && (0, je.jsx)("div", { className: Ve }),
        (0, je.jsx)(Be, { centered: i, className: qe, classNames: { title: ze, description: Ue } }),
        (0, je.jsx)(ke, {
          theme: i ? "primary" : "secondary",
          onClick: s.goToOperation,
          textPath:
            "user_missions.hub.basic_missions.personal.button." +
            (i ? "to_completed_operation" : "to_operation"),
        }),
      ],
    });
  }),
  Ye = e(y(), 1),
  Xe = {
    base: "ProgressCount_1bbbcb2",
    slash: "ProgressCount_slash_ac34047e",
    slash__fullWidth: "ProgressCount_slash__fullWidth_c807c2b",
    current: "ProgressCount_current_6cb06e0d",
    current__slashCenter: "ProgressCount_current__slashCenter_6ce420af",
    total: "ProgressCount_total_faa00922",
    total__slashCenter: "ProgressCount_total__slashCenter_bb7952a3",
  },
  Ke = "fullWidth",
  Je = j.resolve("intl"),
  Ze = (0, Ye.memo)(function ({
    current: e,
    total: s,
    children: i,
    displayType: t = Ke,
    className: o,
    classNames: a,
  }) {
    return (0, je.jsxs)("div", {
      className: r(Xe.base, o),
      children: [
        (0, je.jsx)("div", {
          className: r(Xe.current, Xe[`current__${t}`], a?.current),
          children: i ?? Je.formatNumber("integral", e),
        }),
        (0, je.jsx)("div", { className: r(Xe.slash, Xe[`slash__${t}`], a?.slash), children: "/" }),
        (0, je.jsx)("div", {
          className: r(Xe.total, Xe[`total__${t}`], a?.total),
          children: Je.formatNumber("integral", s),
        }),
      ],
    });
  }),
  es = "Index_f505a04a",
  ss = (0, Ye.memo)(function (e) {
    return (0, je.jsx)(U, { ...e, classNames: { background: es } });
  }),
  is = (function (e) {
    return (
      (e.PROGRESSION = "progression"),
      (e.PM3_POINTS = "pm3_points"),
      (e.CUSTOM_SIMPLE = "custom_simple"),
      e
    );
  })({}),
  ts = j.resolve("strings");
function os(e) {
  return (0, je.jsx)(ne, {
    ...I({
      header: ts.readOrEmpty(`personal_missions_30.detail.name.${e.id}`),
      body: ts
        .readOrEmpty("user_missions.hub.basic_missions.personal.detail.tooltip.body")
        .replace("{{vehicleName}}", e.vehicleName),
    }),
    path: `personal_missions_30.vehicle_detail.c_400x150.${e.id}`,
    width: 150,
    height: 75,
    className: e.className,
  });
}
var rs = {
    base: "InProgress_a9a08feb",
    base__inProgress: "InProgress_base__inProgress_1f5a0708",
    textBlock: "InProgress_textBlock_9bd89594",
    base__inProgressForHonors: "InProgress_base__inProgressForHonors_68457abb",
    title: "InProgress_title_f07812d0",
    description: "InProgress_description_802491c1",
    progress: "InProgress_progress_523f308d",
    points: "InProgress_points_9ee62ee",
    container: "InProgress_container_fb690b6c",
    detail: "InProgress_detail_da841dde",
    progressBar: "InProgress_progressBar_fc1f13a5",
  },
  as = j.resolve("views"),
  ns = de(function () {
    const { model: e, controls: s } = ve(),
      {
        state: i,
        totalProgress: t,
        currentProgress: o,
        previousProgress: n,
        detailId: l,
        vehicleName: c,
      } = e.get(),
      d = a(
        is.PM3_POINTS,
        (0, Ye.useMemo)(
          () => ({
            resId: as.read((e) => e.mono.personal_missions_30.tooltips.param_tooltip("resId")),
          }),
          [],
        ),
      );
    return (0, je.jsxs)("div", {
      className: r(rs.base, rs[`base__${i}`]),
      children: [
        (0, je.jsx)(Be, {
          className: rs.textBlock,
          classNames: { title: rs.title, description: rs.description },
        }),
        i === Ne.IN_PROGRESS
          ? (0, je.jsxs)(je.Fragment, {
              children: [
                (0, je.jsxs)("div", {
                  className: rs.progress,
                  children: [
                    (0, je.jsx)(Ze, { current: o, total: t }),
                    (0, je.jsx)("div", { ...d, className: rs.points }),
                  ],
                }),
                (0, je.jsxs)("div", {
                  className: rs.container,
                  children: [
                    (0, je.jsx)(os, { id: l, vehicleName: c, className: rs.detail }),
                    (0, je.jsx)(ss, {
                      value: o,
                      size: "full",
                      maxValue: t,
                      className: rs.progressBar,
                      children: (0, je.jsx)(Y, { initValue: n, initMaxValue: t }),
                    }),
                  ],
                }),
              ],
            })
          : (0, je.jsx)(F, {
              path: "user_missions.hub.basic_missions.personal.progress.inProgressForHonors",
              params: { progress: (0, je.jsx)(Ze, { current: o, total: t }) },
              className: rs.progress,
            }),
        (0, je.jsx)(ke, {
          theme: "secondary",
          onClick: s.goToOperation,
          textPath: "user_missions.hub.basic_missions.personal.button.to_operation",
        }),
      ],
    });
  }),
  ls = "PersonalMissions_background_cee2473a",
  cs = "PersonalMissions_d479b157",
  ds = (e, s, i, t) => {
    const o = "userMissions.personal_missions.backgrounds";
    switch (e) {
      case Ne.IN_PROGRESS:
      case Ne.IN_PROGRESS_FOR_HONORS:
        return `${o}.op_${i}`;
      case Ne.COMPLETED_WITH_HONORS:
        return `${o}.${s ? "completed" : `op_${t}`}`;
      case Ne.COMPLETED:
        return `${o}.op_${t}`;
      default:
        return `${o}.campaign`;
    }
  },
  ms = de(function (e) {
    const { model: s } = ve(),
      { state: i, allOperationsCompleted: t, currentOperationId: o, nextOperationId: a } = s.get();
    return (0, je.jsxs)(te, {
      className: r(cs, e.className),
      disableMouse: !0,
      children: [
        (0, je.jsx)(ne, {
          path: ds(i, t, o, a),
          width: "auto",
          height: "auto",
          fit: "cover",
          className: ls,
        }),
        (() => {
          switch (i) {
            case Ne.CAMPAIGN_NOT_ACTIVATED:
              return (0, je.jsx)(Le, {});
            case Ne.IN_PROGRESS:
            case Ne.IN_PROGRESS_FOR_HONORS:
              return (0, je.jsx)(ns, {});
            case Ne.COMPLETED:
              return (0, je.jsx)(Fe, {});
            case Ne.COMPLETED_WITH_HONORS:
              return (0, je.jsx)(Qe, {});
            default:
              console.error(`Unknown personal missions state ${i}`);
          }
        })(),
      ],
    });
  }),
  [us, _s] = t()(
    ({ observableModel: e }) => ({
      ...e.primitives(["updateWeekDay"]),
      missions: e.transform(
        (e) =>
          q(e).map((e) => ({
            ...e,
            specConditions: be(e.specialConditionIds),
            rerollAvailableTimestamp: pe(_e(), E(e.timeToNextReroll)),
          })),
        "missionsList",
      ),
    }),
    ({ externalModel: e }) => ({ reroll: e.createCallback((e) => ({ questId: e }), "onReroll") }),
  ),
  ps = (0, Ye.createContext)(null),
  gs = () => {
    const e = (0, Ye.useContext)(ps);
    if (!e) throw new Error("useAnimation must be used within an AnimationProvider");
    return e;
  },
  fs = de(function ({ completed: e, rerollState: s, children: i }) {
    const [t, o] = (0, Ye.useState)(!1),
      r = ue(),
      [a, n] = v(() => ({ from: { x: 0 } })),
      [c, d] = v(() => ({ from: { x: 0 } })),
      [m, u] = v(() => ({ from: { x: 0 } })),
      [_, g] = v(() => ({ from: { opacity: e ? 0.5 : 1 } })),
      [f, x] = v(() => ({ from: { opacity: "in" === s ? 1 : 0 } })),
      [h, b] = p(3, (e) => ({
        from:
          "in" === s
            ? { transform: "translateY(-30rem)", opacity: 0 }
            : { transform: "translateY(0rem)", opacity: 1 },
      })),
      [C, N] = v(() => ({ from: { opacity: e || "in" === s ? 0 : 1 } })),
      [y, I] = v(() => ({ from: { transform: "rotate(0deg)" } })),
      j = (e) => {
        (o(!0), Promise.all(e.flat()).then(() => o(!1)));
      },
      k = O(() => {
        j([
          n.start({ to: { x: 1 }, config: { duration: 1500, easing: l.easeInOutCubic } }),
          u.start({ to: { x: 1 }, config: { duration: 800 } }),
          d.start({ to: { x: 1 }, config: { duration: 1500, easing: l.easeInOutCubic } }),
          N.start({ to: { opacity: 0 }, config: { duration: 400, easing: l.easeInCubic } }),
          g.start({ to: { opacity: 0.5 }, config: { duration: 200, easing: l.easeInCubic } }),
        ]);
      }),
      M = O(() => {
        j([
          I.start({ to: { transform: "rotate(360deg)" }, config: { duration: 400 }, loop: !0 }),
          b.start((e) => ({
            to: { transform: "translateY(30rem)", opacity: 0 },
            delay: 50 * (3 - e),
            config: { duration: 250, easing: l.easeInQuint },
          })),
          x.start({
            to: { opacity: 1 },
            config: { duration: 300, easing: l.easeInQuint },
            delay: 100,
          }),
        ]);
      }),
      R = O(() => {
        j([
          b.start((e) => ({
            to: { transform: "translateY(0rem)", opacity: 1 },
            config: { duration: 300, easing: l.easeOutQuint },
            delay: 50 * e,
          })),
          x.start({
            to: { opacity: 0 },
            config: { duration: 300, easing: l.easeOutQuint },
            delay: 100,
          }),
          N.start({ to: { opacity: 1 }, config: { duration: 100 }, delay: 300 }),
        ]);
      });
    return (
      (0, Ye.useEffect)(() => {
        switch (s) {
          case "in":
            return R();
          case "out":
            return (r.play(fe.umg_hub_quest_reroll), M());
          case "waiting":
            return void I.start({
              to: { transform: "rotate(360deg)" },
              config: { duration: 400 },
              loop: !0,
            });
          default:
            I.set({ transform: "rotate(0deg)" });
        }
      }, [R, M, I, s, r]),
      (0, je.jsx)(ps.Provider, {
        value: {
          completedGlowStyle: a,
          completedBlickContainerStyle: c,
          completedBlickStyle: m,
          completedFadingStyle: _,
          rerollingSprings: h,
          rerollIconStyle: y,
          rerollButtonStyle: C,
          rerollGlowStyle: f,
          playCompletion: k,
          inProgress: t,
        },
        children: i,
      })
    );
  }),
  xs = "CompletionEffects_c32f942",
  hs = "CompletionEffects_glow_3093d825",
  bs = "CompletionEffects_glowIcon_1b3d9ffe",
  Cs = "CompletionEffects_blick_eedba3f2",
  vs = "CompletionEffects_blickLines_9288dfea",
  Ns = "CompletionEffects_blickLine_12f1a3a3";
function ys() {
  const e = gs();
  return (0, je.jsxs)("div", {
    className: xs,
    children: [
      (0, je.jsx)(C.div, {
        style: { opacity: e.completedGlowStyle.x.to([0, 0.05, 1], [0, 1, 0]).to((e) => e) },
        className: hs,
        children: (0, je.jsx)("div", { className: bs }),
      }),
      (0, je.jsx)(C.div, {
        style: {
          opacity: e.completedBlickContainerStyle.x.to([0, 0.3, 1], [0, 1, 0]).to((e) => e),
        },
        className: Cs,
        children: (0, je.jsxs)(C.div, {
          style: {
            transform: e.completedBlickStyle.x
              .to([0, 1], [-100, 100])
              .to((e) => `translateX(${e}%)`),
            opacity: e.completedBlickStyle.x.to([0, 0.1, 0.6, 1], [1, 1, 0, 0]).to((e) => e),
          },
          className: vs,
          children: [
            (0, je.jsx)("div", { className: Ns }),
            (0, je.jsx)("div", { className: Ns }),
            (0, je.jsx)("div", { className: Ns }),
          ],
        }),
      }),
    ],
  });
}
var Is = "SpecConditionsIcons_ab3f13c7",
  js = "SpecConditionsIcons_icon_d767e7b4";
function ks({ specConditions: e, className: s, ...i }) {
  return (0, je.jsx)("div", {
    ...i,
    className: r(Is, s),
    children: oe(e, (e) =>
      (0, je.jsx)(ne, { width: 24, height: 24, path: e.iconPath, className: js }, e.id),
    ),
  });
}
var Ms = (function (e) {
    return ((e.REROLL = "reroll"), (e.SPEC_CONDITIONS = "spec_conditions"), e);
  })({}),
  Rs = "Conditions_specConditions_faac5c77",
  Es = "Conditions_commonCondition_72d62c0e";
j.resolve("aliases");
var ws = j.resolve("views");
function Ss({ commonConditionId: e, specConditions: s }) {
  const i = gs(),
    t = a(
      Ms.SPEC_CONDITIONS,
      (0, Ye.useMemo)(
        () => ({
          specConditions: s,
          resId: ws.read((e) => e.mono.user_missions.tooltips.param_tooltip("resId")),
        }),
        [s],
      ),
    );
  return (0, je.jsxs)(C.div, {
    style: i.rerollingSprings[0],
    children: [
      s.length > 0 && (0, je.jsx)(ks, { ...t, specConditions: s, className: Rs }),
      (0, je.jsx)(c, { text: he(e, s), classMix: Es, isTruncationAvailable: !0 }),
    ],
  });
}
var Ps = "Icon_animatedIcon_96d2a89c",
  Bs = "Icon_f61225ad";
function Os({ completed: e, commonConditionId: s, className: i }) {
  const t = gs(),
    o = x(
      {
        completedIcon: "userMissions.hub.basic.done_icon_s",
        missionIcon: `userMissions.weekly.commonCond.x32x32.c_${s}`,
      },
      {
        medium: {
          completedIcon: "userMissions.hub.basic.done_icon_m",
          missionIcon: `userMissions.weekly.commonCond.x80x80.c_${s}`,
        },
      },
    ),
    a = h(e, {
      initial: { opacity: e ? 1 : 0.2, scale: 1 },
      from: { opacity: 0, scale: 0.2 },
      enter: { opacity: e ? 1 : 0.2, scale: 1, config: { duration: 200, easing: l.easeOutCubic } },
      leave: { opacity: 0, scale: 0.2, config: { duration: 200, easing: l.easeInCubic } },
      exitBeforeEnter: !0,
    });
  return (0, je.jsx)("div", {
    className: r(Bs, i),
    children: (0, je.jsx)(C.div, {
      style: t.rerollingSprings[0],
      children: a((e, s) =>
        (0, je.jsx)(C.div, {
          style: e,
          className: Ps,
          children: (0, je.jsx)(ne, {
            path: s ? o.completedIcon : o.missionIcon,
            width: 32,
            height: 32,
            adaptive: { medium: { width: 80, height: 80 } },
          }),
        }),
      ),
    }),
  });
}
var Ts = Ye.memo(function (e) {
    return (0, je.jsx)(ss, {
      size: "small",
      value: e.currentProgress,
      maxValue: e.totalProgress,
      children: (0, je.jsx)(Y, {
        initValue: e.previousProgress,
        initMaxValue: e.totalProgress,
        animationProps: e.animationProps,
      }),
    });
  }),
  As = "Reroll_9aa89152",
  Ls = "Reroll_button_bf3e46bd",
  Ds = "Reroll_text_f15ae95",
  Ws = "Reroll_icon_9cea8d59",
  Fs = "Reroll_timer_9c3c15fe",
  Hs = "Reroll button",
  Gs = j.resolve("strings"),
  Vs = j.resolve("views");
function qs({
  rerollCooldown: e,
  rerollAvailableTimestamp: i,
  timeToNextReroll: t,
  onClick: o,
  className: n,
}) {
  const l = ue(),
    c = s((0, Ye.useMemo)(() => ({ until: i, tick: E(1) }), [i])),
    { rerollButtonStyle: d, rerollIconStyle: m } = gs(),
    u = a(
      Ms.REROLL,
      (0, Ye.useMemo)(
        () => ({
          rerollCooldown: e,
          rerollAvailableTimestamp: me(i),
          resId: Vs.read((e) => e.mono.user_missions.tooltips.param_tooltip("resId")),
        }),
        [e, i],
      ),
    );
  return (0, je.jsx)(C.div, {
    ...u,
    style: d,
    className: r(As, n),
    children: c.done
      ? (0, je.jsxs)("div", {
          onClick: () => {
            (l.play("click", { target: Hs }), o());
          },
          onMouseEnter: () => {
            l.play("mouse-enter", { target: Hs });
          },
          className: Ls,
          children: [
            (0, je.jsx)("div", {
              className: Ds,
              children: Gs.readOrEmpty("user_missions.hub.basic_missions.daily.reroll_button"),
            }),
            (0, je.jsx)(C.div, { style: m, className: Ws }),
          ],
        })
      : (0, je.jsx)(J, {
          start: t,
          format: J.format.superCompact,
          size: J.size.x24x24,
          className: Fs,
        }),
  });
}
var $s = "Rewards_rewardItem_5e36a95a",
  zs = "Rewards_boxRewardClassName_f0825900",
  Us = j.resolve("aliases");
function Qs(e) {
  const s = x(
    { rewardSize: ge.S24x24, rewardMaxCount: 4 },
    { large: { rewardSize: ge.Small, rewardMaxCount: 5 } },
  );
  return (0, je.jsx)(xe, {
    bonuses: e.bonuses,
    questId: e.id,
    size: s.rewardSize,
    resId: Us.read((e) => e.user_missions.hub.basicMissions.WeeklyMissions("resId")),
    count: e.bonuses.length <= s.rewardMaxCount ? s.rewardMaxCount : s.rewardMaxCount - 1,
    rewardItemClassMix: $s,
    boxRewardClassName: zs,
  });
}
var Ys = "Mission_557cf0dd",
  Xs = "Mission_base__animating_f1a3e9cd",
  Ks = "Mission_rerollGlow_a0c30a93",
  Js = "Mission_wrapper_9f0c513c",
  Zs = "Mission_icon_3808d908",
  ei = "Mission_content_238fdcb6",
  si = "Mission_conditions_c4d5bc79",
  ii = "Mission_rightContent_e710873a",
  ti = "Mission_reroll_15a6d836",
  oi = "Mission_reroll__noEvents_f1a3e9cd",
  ri = "Mission_progressBarWrapper_5877296e",
  ai = de(function ({
    bonuses: e,
    commonConditionId: s,
    currentProgress: i,
    id: t,
    previousProgress: o,
    specConditions: a,
    isRerollInProgress: n,
    timeToNextReroll: l,
    rerollAvailableTimestamp: c,
    rerollCooldown: d,
    totalProgress: m,
    className: u,
  }) {
    const { controls: _ } = _s(),
      p = ue(),
      g = gs(),
      [f, x] = (0, Ye.useState)(o === m),
      { playCompletion: h } = g,
      b = (0, Ye.useMemo)(
        () => ({
          onStart: () => {
            p.play(fe.umg_hub_quest_progress);
          },
          onRest: () => {
            i === m && (p.play(fe.umg_hub_quest_complete), h(), x(!0));
          },
        }),
        [i, m, p, h],
      );
    return (0, je.jsxs)("div", {
      className: r(Ys, g.inProgress && Xs, u),
      children: [
        (0, je.jsx)(ys, {}),
        (0, je.jsx)(C.div, { style: g.rerollGlowStyle, className: Ks }),
        (0, je.jsxs)("div", {
          className: Js,
          children: [
            (0, je.jsxs)("div", {
              className: ei,
              children: [
                (0, je.jsxs)("div", {
                  className: si,
                  children: [
                    (0, je.jsx)(Os, { completed: f, commonConditionId: s, className: Zs }),
                    (0, je.jsxs)(C.div, {
                      style: g.completedFadingStyle,
                      children: [
                        (0, je.jsx)(Ss, { commonConditionId: s, specConditions: a }),
                        (0, je.jsx)(C.div, {
                          style: g.rerollingSprings[1],
                          children: (0, je.jsx)(Ze, { current: i, total: m }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, je.jsxs)(C.div, {
                  style: g.completedFadingStyle,
                  className: ii,
                  children: [
                    (0, je.jsx)(qs, {
                      rerollCooldown: d,
                      rerollAvailableTimestamp: c,
                      timeToNextReroll: l,
                      onClick: () => _.reroll(t),
                      className: r(ti, (i === m || n) && oi),
                    }),
                    (0, je.jsx)(C.div, {
                      style: g.rerollingSprings[2],
                      children: (0, je.jsx)(Qs, { bonuses: e, id: t }),
                    }),
                  ],
                }),
              ],
            }),
            (0, je.jsx)(C.div, {
              style: g.completedFadingStyle,
              children: (0, je.jsx)(C.div, {
                style: g.rerollingSprings[2],
                children: (0, je.jsx)("div", {
                  className: ri,
                  children: (0, je.jsx)(Ts, {
                    previousProgress: o,
                    currentProgress: i,
                    totalProgress: m,
                    animationProps: b,
                  }),
                }),
              }),
            }),
          ],
        }),
      ],
    });
  }),
  ni = "WeeklyMissions_b5c4ab0c",
  li = "WeeklyMissions_base__fullHeight_1393a178",
  ci = "WeeklyMissions_list_ef7648a3",
  di = "WeeklyMissions_title_eeb41405",
  mi = "WeeklyMissions_title__right_82a872e3",
  ui = de(function (e) {
    const { model: s } = _s(),
      i = s.missions.get(),
      t = (0, Ye.useRef)(i);
    (0, Ye.useEffect)(() => {
      t.current = i;
    }, [i]);
    const o = (0, Ye.useMemo)(() => {
        const e = new Set(),
          s = new Set();
        return (
          K(t.current, (t, o) => {
            const r = W(i, o);
            r && r.id !== t.id && (e.add(t.id), s.add(r.id));
          }),
          { rerolledIds: e, newIds: s }
        );
      }, [i]),
      a = h(i, {
        key: (e) => e.id,
        initial: { x: 1 },
        from: { x: 0 },
        enter: { x: 1 },
        leave: { x: 0, config: { duration: 600 } },
        exitBeforeEnter: !0,
      });
    return (0, je.jsxs)(te, {
      className: r(ni, e.fullHeight && li, e.className),
      disableMouse: !0,
      children: [
        (0, je.jsx)(F, { className: di, path: "user_missions.hub.basic_missions.weekly.title" }),
        (0, je.jsx)(F, {
          className: r(di, mi),
          path: "user_missions.hub.basic_missions.weekly.update_info",
          params: {
            weekDay: j
              .resolve("strings")
              .readOrEmpty(`menu.dateTime.weekDays.full.c_${s.updateWeekDay.get()}`),
          },
        }),
        (0, je.jsx)("div", {
          className: ci,
          children: a((e, s) =>
            (0, je.jsx)(fs, {
              completed: s.previousProgress === s.totalProgress,
              rerollState: (() => {
                switch (!0) {
                  case o.rerolledIds.has(s.id):
                    return "out";
                  case o.newIds.has(s.id):
                    return "in";
                  case s.isRerollInProgress:
                    return "waiting";
                  default:
                    return "idle";
                }
              })(),
              children: (0, je.jsx)(ai, { ...s }),
            }),
          ),
        }),
      ],
    });
  }),
  _i = "DisabledState_4abbc2ea",
  pi = "DisabledState_background_2be33fab",
  gi = "DisabledState_content_29454c97",
  fi = "DisabledState_icon_58468d38",
  xi = "DisabledState_message_90090227";
function hi({ message: e }) {
  return (0, je.jsxs)("div", {
    className: _i,
    children: [
      (0, je.jsx)("div", { className: pi }),
      (0, je.jsxs)("div", {
        className: gi,
        children: [
          (0, je.jsx)("div", { className: fi }),
          (0, je.jsx)("div", { className: xi, children: e }),
        ],
      }),
    ],
  });
}
var bi = "Block_content_7290bea6";
function Ci({ content: e, isEnabled: s, disabilityReason: i, className: t }) {
  return (0, je.jsx)(te, {
    className: t,
    disableMouse: !0,
    children: s
      ? (0, je.jsx)("div", { className: bi, children: e })
      : (0, je.jsx)(hi, { message: i }),
  });
}
var vi = (0, Ye.createContext)(null);
function Ni() {
  const e = (0, Ye.useContext)(vi);
  return (A(null !== e, "AnimationsContext is null"), e);
}
function yi() {
  return (0, Ye.useContext)(vi);
}
function Ii(e, s, i = e) {
  return e + "+" + s + "+" + i;
}
function ji(e, s, ...i) {
  let t = e.current;
  if (0 == i.length) return !1;
  for (let o = 0; o < i.length - 1; o++) {
    const e = i[o];
    ((t[e] = t[e] ?? {}), (t = t[e]));
  }
  return ((t[i[i.length - 1]] = s), !0);
}
function ki(e, ...s) {
  const i = (e, t) => {
    if (t === s.length) return le(e);
    const o = s[t];
    return o in e && ((t === s.length - 1 || i(e[o], t + 1)) && delete e[o], le(e));
  };
  return i(e.current, 0);
}
function Mi(e, ...s) {
  let i = e.current;
  return s.reduce((e, s) => e?.[s], i);
}
function Ri(e, ...s) {
  let i = e.current;
  return void 0 !== s.reduce((e, s) => e?.[s], i);
}
function Ei(e, s, i, t) {
  Object.entries(s).forEach(([s, o]) => {
    le(o)
      ? Ri(i, e, s, e) && t(s, e)
      : Object.entries(o).forEach(([o, r]) => {
          const a = o || e;
          Ri(i, e, s, a) && t(s, a, r);
        });
  });
}
function wi({ storage: e, id: s, emitter: i, providerCfg: t }) {
  Ri(e, s) || Si({ id: s, emitter: i, providerCfg: t });
}
function Si({ id: e, emitter: s, providerCfg: i }) {
  const t = i?.triggerId || e;
  (s.trigger(t, { id: e, ...i?.triggerParams }),
    i?.triggerCallback?.({ id: e, ...i?.triggerParams }));
}
function Pi({ sound: e, soundCfg: s }) {
  e && s && ("string" == typeof s ? e.play(s) : e.play(s.eventName, s?.event));
}
function Bi({ children: e }) {
  const s = u(),
    i = (0, Ye.useRef)({}),
    t = (0, Ye.useRef)({}),
    o = (0, Ye.useRef)({}),
    r = S(),
    a = O(({ id: e, animName: s, elementId: t = e }) => Ri(i, e, s, t)),
    n = O((e, s, t = e) => {
      ki(i, e, s, t);
    }),
    l = O(
      ({ id: e, animName: s, config: t, elementId: o = e }) => (
        ji(i, t, e, s, o),
        () => n(e, s, o)
      ),
    ),
    c = O(
      ({
        id: e,
        animName: s,
        elementId: t = e,
        animCallParams: o,
        providerCfg: a,
        soundCfg: n,
      }) => {
        const l = Mi(i, e, s, t);
        (l &&
          (a?.skip
            ? l.skip({ ...o, ...a?.animCallParams })
            : l.start({ ...o, ...a?.animCallParams })),
          Pi({ sound: r, soundCfg: n }));
      },
    ),
    d = O(({ id: e, animName: i, elementId: o = e, providerCfg: r = {} }) => {
      const a = s.on(Ii(e, i, o), () => {
        (ki(t, e, i, o), wi({ storage: t, id: e, emitter: s, providerCfg: r }), a());
      });
      ji(t, !0, e, i, o);
    }),
    m = O(({ complexId: e, id: i, animName: t, elementId: r = i, providerCfg: a }) => {
      const n = s.on(Ii(i, t, r), function () {
          (!(function ({
            storage: e,
            complexId: s,
            groupId: i,
            animName: t,
            elementId: o,
            emitter: r,
            providerCfg: a,
          }) {
            let n = Mi(e, s, i, t);
            n &&
              (n.delete(o),
              n.size || ki(e, s, i, t),
              wi({ storage: e, id: s, emitter: r, providerCfg: a }));
          })({
            storage: o,
            complexId: e,
            groupId: i,
            animName: t,
            elementId: r,
            emitter: s,
            providerCfg: a,
          }),
            n());
        }),
        l = Mi(o, e, i, t);
      l ? l.add(r) : ji(o, new Set().add(r), e, i, t);
    }),
    _ = O(({ groupId: e, groupCfg: o, providerCfg: a, soundCfg: n }) => {
      (ki(t, e),
        a?.skip ||
          a?.skipTrigger ||
          Ei(e, o, i, (s, i) => {
            d({ id: e, animName: s, elementId: i, providerCfg: a });
          }),
        Ei(e, o, i, (s, i, t) => {
          c({ id: e, animName: s, elementId: i, animCallParams: t, providerCfg: a });
        }),
        Pi({ sound: r, soundCfg: n }),
        a?.skip && !a?.skipTrigger && Si({ id: e, emitter: s, providerCfg: a }));
    }),
    p = O(({ complexId: e, complexCfg: t, providerCfg: a, soundCfg: n }) => {
      if ((ki(o, e), !a?.skip && !a?.skipTrigger))
        for (let [s, o] of Object.entries(t))
          Ei(s, o, i, (i, t) => {
            m({ complexId: e, id: s, animName: i, elementId: t, providerCfg: a });
          });
      for (let [s, o] of Object.entries(t))
        Ei(s, o, i, (e, i, t) => {
          c({ id: s, animName: e, elementId: i, animCallParams: t, providerCfg: a });
        });
      (Pi({ sound: r, soundCfg: n }),
        a?.skip && !a?.skipTrigger && Si({ id: e, emitter: s, providerCfg: a }));
    }),
    g = (0, Ye.useMemo)(
      () => ({
        registerAnimation: l,
        unRegistrateAnimation: n,
        startAnimation: c,
        startGroupAnimation: _,
        startComplexAnimation: p,
        checkRegisteredInStorage: a,
        emitter: s,
      }),
      [a, s, l, c, p, _, n],
    );
  return (0, je.jsx)(vi.Provider, { value: g, children: e });
}
var [Oi, Ti] = t()(
  ({ observableModel: e }) => {
    const s = {
        ...e.primitives(["timeToNextRerol", "areAllMissionsCompleted", "timeToMissionsUpdate"]),
        missionsList: e.arrayClone("missionsList"),
        bonusMission: e.object("bonusMission"),
        bonusMissionBonuses: e.arrayClone("bonusMission.bonuses"),
      },
      i = w.model((e) => {
        const i = s.bonusMission.get();
        if (e == i.id) return i;
        const t = s.missionsList.get();
        return ae(t, (s) => s.id == e);
      }),
      t = w.model(() => s.missionsList.get().some(({ animateCompletion: e }) => e));
    return { ...s, computes: { missionById: i, isAnyCompleteAnimation: t } };
  },
  ({ externalModel: e }) => ({ onReroll: e.createCallback((e) => ({ questId: e }), "onReroll") }),
);
function Ai({ registerAnimation: e, id: s, animName: i, elementId: t = s, config: o }) {
  (0, Ye.useLayoutEffect)(
    () => e?.({ id: s, animName: i, elementId: t, config: o }),
    [s, i, o, t, e],
  );
}
var Li = {
    from: { opacity: 0 },
    to: async (e) => {
      (await e({ opacity: 1, config: { duration: 175 } }),
        await e({ opacity: 0, config: { duration: 800 } }));
    },
  },
  Di = {
    from: { opacity: 0 },
    to: async (e) => {
      (await e({ opacity: 0.5 }), await e({ opacity: 0 }));
    },
    config: { duration: 400 },
  };
function Wi(e = Hi.GREY_LENSE, s) {
  const i = k(),
    t = ((e) => {
      switch (e) {
        case Hi.GREEN:
          return Li;
        case Hi.GREEN_LENSE:
        case Hi.GREY_LENSE:
          return Di;
        default:
          return Li;
      }
    })(e),
    o = O(() => s?.()),
    r = O(() => {
      i.start({ onRest: o, ...t, reset: !0 });
    }),
    a = O(() => {
      i.start({ to: { opacity: 0 }, reset: !0, immediate: !0 });
    }),
    n = v({ ref: i, onRest: o, ...t });
  return (0, Ye.useMemo)(() => ({ glowStyle: n, config: { start: r, skip: a } }), [n, a, r]);
}
var Fi = {
    base: "Glow_95d62d77",
    icon: "Glow_icon_d88e8512",
    icon__greyLense: "Glow_icon__greyLense_4150ede3",
  },
  Hi = { GREEN: "green", GREEN_LENSE: "greenLense", GREY_LENSE: "greyLense" },
  Gi = { path: "", width: 250, height: 250 },
  Vi = {
    [Hi.GREEN]: {
      path: "userMissions.hub.animations.glow_green_1200x800",
      width: 1200,
      height: 800,
    },
    [Hi.GREEN_LENSE]: {
      path: "userMissions.hub.animations.glow_lens_green_250x250",
      width: 250,
      height: 250,
    },
    [Hi.GREY_LENSE]: {
      path: "userMissions.hub.animations.glow_lens_grey_250x250",
      width: 250,
      height: 250,
    },
  },
  qi = (e) => (Vi[e] ? Vi[e] : Gi),
  $i = "glow";
var zi = (0, Ye.memo)(function ({ id: e, elementId: s, className: i, glowType: t = Hi.GREEN }) {
  const o = yi(),
    { glowStyle: a, config: n } = Wi(
      t,
      O(() => o?.emitter.trigger(Ii(e, $i, s), e, s)),
    );
  return (
    Ai({ id: e, elementId: s, registerAnimation: o?.registerAnimation, animName: $i, config: n }),
    (0, je.jsx)(C.div, {
      style: a,
      className: r(Fi.base, i),
      children: (0, je.jsx)(ne, { ...qi(t), className: r(Fi.icon, Fi[`icon__${t}`]) }),
    })
  );
});
function Ui(e, s) {
  const i = d(e, { onRest: O(() => s?.()) }),
    t = O((e) => {
      e?.to != i.get() ? i.start({ ...e }) : s?.();
    }),
    o = O((e) => {
      i.start({ ...e, delay: 0, immediate: !0, config: { duration: 0 } });
    });
  return (0, Ye.useMemo)(() => ({ opacity: i, config: { start: t, skip: o } }), [i, o, t]);
}
var Qi = "opacity";
var Yi = (0, Ye.memo)(function ({ id: e, from: s, className: i, elementId: t, children: o, ...r }) {
    const a = yi(),
      { opacity: n, config: l } = Ui(
        s,
        O(() => a?.emitter.trigger(Ii(e, Qi, t), e, t)),
      );
    return (
      Ai({ id: e, elementId: t, registerAnimation: a?.registerAnimation, animName: Qi, config: l }),
      o ? (0, je.jsx)(C.div, { style: { opacity: n }, className: i, ...r, children: o }) : null
    );
  }),
  Xi = {
    from: { opacity: 0 },
    to: async (e) => {
      (await e({ opacity: 0.5, config: { duration: 180 } }),
        await e({ opacity: 0, config: { duration: 420 } }));
    },
  },
  Ki = {
    from: { transform: "translateX(-100%)" },
    to: { transform: "translateX(100%)" },
    config: { duration: 600 },
  };
var Ji = "Reflection_7a45ed9c",
  Zi = "Reflection_bg_5a5ee806",
  et = "Reflection_lines_container_58665661",
  st = "Reflection_line_1_fc841d05",
  it = "Reflection_line_2_10b982d",
  tt = "Reflection_line_3_43ed32ee",
  ot = "reflection";
var rt = (0, Ye.memo)(function ({ id: e, elementId: s, className: i }) {
    const { registerAnimation: t, emitter: o } = Ni(),
      {
        bgStyle: a,
        linesStyle: n,
        config: l,
      } = (function (e) {
        const s = k(),
          i = k(),
          t = (0, Ye.useRef)(0),
          o = O(() => {
            ((t.current += 1), 2 == t.current && ((t.current = 0), e?.()));
          }),
          r = O(() => {
            (s.start({ ...Xi, onRest: o, reset: !0 }), i.start({ ...Ki, onRest: o, reset: !0 }));
          }),
          a = O(() => {
            (s.start({ to: { opacity: 0 }, immediate: !0 }), i.start({ ...Ki, immediate: !0 }));
          }),
          n = v({ ref: s, onRest: o, ...Xi }),
          l = v({ ref: i, onRest: o, ...Ki });
        return (0, Ye.useMemo)(
          () => ({ bgStyle: n, linesStyle: l, config: { start: r, skip: a } }),
          [n, l, a, r],
        );
      })(O(() => o.trigger(Ii(e, ot, s), e, s)));
    return (
      Ai({ id: e, elementId: s, registerAnimation: t, animName: ot, config: l }),
      (0, je.jsx)("div", {
        className: r(Ji, i),
        children: (0, je.jsx)(C.div, {
          style: a,
          className: Zi,
          children: (0, je.jsxs)(C.div, {
            style: n,
            className: et,
            children: [
              (0, je.jsx)("div", { className: st }),
              (0, je.jsx)("div", { className: it }),
              (0, je.jsx)("div", { className: tt }),
            ],
          }),
        }),
      })
    );
  }),
  at = {
    from: { opacity: 0, transform: "scale(0.2)" },
    enter: { opacity: 1, transform: "scale(1)" },
    leave: { opacity: 0, transform: "scale(0.2)" },
    initial: { opacity: 1, transform: "scale(1)" },
  };
var nt = "swap";
var lt = (0, Ye.memo)(function ({ init: e = !1, id: s, elementId: i, className: t, children: o }) {
    const r = yi(),
      { transitions: a, config: n } = (function (e, s) {
        const [i, t] = (0, Ye.useState)(e),
          o = (0, Ye.useRef)(!1),
          r = (0, Ye.useRef)(0),
          a = O((e) => {
            ((o.current = !1), i != Boolean(e?.state) ? t(Boolean(e?.state)) : s?.());
          }),
          n = O((e) => {
            ((o.current = !0), i != Boolean(e?.state) ? t(Boolean(e?.state)) : s?.());
          }),
          l = O(() => {
            ((r.current += 1), 2 == r.current && (s?.(), (r.current = 0)));
          }),
          c = h(i, { ...at, onRest: l, immediate: o.current });
        return (0, Ye.useMemo)(
          () => ({ transitions: c, config: { start: a, skip: n } }),
          [c, a, n],
        );
      })(
        e,
        O(() => r?.emitter.trigger(Ii(s, nt, i), s, i)),
      );
    return (
      Ai({ id: s, elementId: i, registerAnimation: r?.registerAnimation, animName: nt, config: n }),
      o ? a((e, s) => (0, je.jsx)(C.div, { style: e, className: t, children: o[Number(s)] })) : null
    );
  }),
  [ct, dt] = t()(
    ({ observableModel: e }) => ({
      ...e.primitives(["targetQuestId"]),
      dailyMissionsBlockStatus: e.object("dailyMissionsBlockStatus"),
      premiumDailyMissionsBlockStatus: e.object("premiumDailyMissionsBlockStatus"),
      rewardProgressBlockStatus: e.object("rewardProgressBlockStatus"),
    }),
    ce,
  ),
  mt = "delta",
  ut = "condition",
  _t = "progress",
  pt = "missionIcon",
  gt = "reward",
  ft = "reRollHook",
  xt = "reRollComponent",
  ht = "reRollComponentIcon",
  bt = "reRollComponentTimer",
  Ct = "reRollComponentButton",
  vt = { duration: 100, easing: (e) => -(Math.cos(Math.PI * e) - 1) / 2 },
  Nt = { from: { opacity: 0, y: -$(10) }, to: { opacity: 1, y: 0 }, config: vt },
  yt = { from: { opacity: 1, y: 0 }, to: { opacity: 0, y: $(10) }, config: vt };
function It(e) {
  const s = k(),
    i = (0, Ye.useCallback)(() => e?.(), [e]),
    t = v({ ref: s, opacity: 1, y: 0, config: vt, onRest: i }),
    o = O((e) => {
      e?.leave
        ? s.start({ ...yt, ...e, onRest: i, reset: !0 })
        : s.start({ ...Nt, ...e, onRest: i, reset: !0 });
    }),
    r = O((e) => {
      e?.leave
        ? s.start({ ...yt, ...e, onRest: i, delay: 0, reset: !0, immediate: !0 })
        : s.start({ ...Nt, ...e, onRest: i, delay: 0, reset: !0, immediate: !0 });
    });
  return (0, Ye.useMemo)(() => ({ styles: t, config: { start: o, skip: r } }), [t, o, r]);
}
var jt = "slideInOut";
var kt = (0, Ye.memo)(function ({ id: e, elementId: s, className: i, children: t }) {
    const [o, r] = (0, Ye.useReducer)((e) => e + 1, 0),
      a = (0, Ye.useRef)(t),
      n = Ii(e, jt, s),
      l = (0, Ye.useRef)(n),
      c = l.current == n,
      { registerAnimation: d, emitter: m } = Ni(),
      { styles: u, config: _ } = It(
        O(() => {
          ((l.current = n), m.trigger(Ii(e, jt, s), e, s));
        }),
      );
    return (
      (0, Ye.useEffect)(() => {
        c && (a.current = t);
      }, [c, t]),
      Ai({
        id: e,
        elementId: s,
        registerAnimation: d,
        animName: jt,
        config: {
          start: O((e) => {
            (r(), _.start(e));
          }),
          skip: O((e) => {
            (r(), _.skip(e));
          }),
        },
      }),
      c
        ? (0, je.jsx)(C.div, { style: u, className: i, children: t })
        : (0, Ye.isValidElement)(a.current) && a.current.props?.id && a.current.props?.id != e
          ? (0, je.jsx)(C.div, {
              style: u,
              className: i,
              children: (0, Ye.cloneElement)(a.current, { id: e }),
            })
          : (0, je.jsx)(C.div, { style: u, className: i, children: a.current })
    );
  }),
  Mt = "LOCKED_BLOCK",
  Rt = "lockIcon",
  Et = "lockText",
  wt = "glowLock",
  St = "baseCard",
  Pt = "lockBonusHook",
  Bt = "unlockBonusHook",
  Ot = {
    slideOut: {
      [jt]: {
        [pt]: { leave: !0, delay: 100 },
        [ut]: { leave: !0, delay: 80 },
        [_t]: { leave: !0, delay: 40 },
        [gt]: { leave: !0, delay: 20 },
      },
    },
    slideIn: {
      [jt]: {
        [pt]: { delay: 40 },
        [ut]: { delay: 60 },
        [_t]: { delay: 100 },
        [gt]: { delay: 120 },
      },
    },
  };
function Tt(e, s) {
  (0, Ye.useEffect)(() => {
    e || s();
  });
}
function At(e, s, i) {
  const { totalProgress: t, isCompleted: o, id: r } = s;
  o && !i.isCompleted && 0 == t && (e[r] = uo.missionComplete);
}
function Lt(e, s, i) {
  const { totalProgress: t, animateCompletion: o, isCompleted: r, id: a } = i;
  o ? 0 == t && (e[a] = uo.missionComplete) : r && (s[a] = uo.missionComplete);
}
var Dt = {
    [Qi]: {
      [St]: { to: 0, reset: !0, immediate: !0 },
      [Mt]: { to: 1, reset: !0, config: { duration: 300 } },
      [Rt]: { to: 1, reset: !0, config: { duration: 300 } },
      [Et]: { to: 1, reset: !0, config: { duration: 300 } },
    },
  },
  Wt = "lockBonusAnim",
  Ft = "bonusSlideOut",
  Ht = "showLockComplete";
var Gt = {
  from: 0,
  to: 360,
  loop: !1,
  pause: !1,
  reset: !0,
  immediate: !1,
  config: { duration: 400 },
};
var Vt = "rotate";
var qt = (0, Ye.memo)(function ({ id: e, className: s, elementId: i, props: t, children: o }) {
    const r = yi(),
      a = O(() => r?.emitter.trigger(Ii(e, Vt, i), e, i)),
      { rotate: n, config: l } = (function (e) {
        const s = (0, Ye.useRef)(!1),
          i = O((e, i) => {
            s.current && i.stop().set(0);
          }),
          t = d(0, { ...Gt, pause: !0, ...e, onStart: i }),
          o = O((e) => {
            ((s.current = !1), t.start({ ...Gt, ...e, onStart: i }).then(ce));
          }),
          r = O((e) => {
            ((s.current = !0), t.stop().set(0));
          });
        return (0, Ye.useMemo)(() => ({ rotate: t, config: { start: o, skip: r } }), [t, r, o]);
      })(t),
      c = O((e) => {
        (l.start(e), e?.loop && a());
      }),
      m = O((e) => {
        (l.skip(e), a());
      });
    return (
      Ai({
        id: e,
        animName: Vt,
        elementId: i,
        registerAnimation: r?.registerAnimation,
        config: { start: c, skip: m },
      }),
      o ? (0, je.jsx)(C.div, { style: { rotate: n }, className: s, children: o }) : null
    );
  }),
  $t = {
    reRollSlideOut: { [Vt]: { [ht]: { loop: !0 } }, ...Ot.slideOut },
    reRollSlideIn: { [Qi]: { [xt]: { to: 0, config: { duration: 100 } } }, ...Ot.slideIn },
    missionUnComplete: {
      [nt]: { "": { state: !1 } },
      [Qi]: { [ut]: { to: 1 }, [_t]: { to: 1 }, [xt]: { to: 1 }, [gt]: { to: 1 } },
    },
  },
  zt = "useMissionChangedHook";
function Ut(e) {
  const { startGroupAnimation: s, registerAnimation: i, emitter: t } = Ni(),
    o = ft,
    r = Ii(`${e}_slideInComplete`, zt, o),
    a = Ii(`${e}_slideOutComplete`, zt, o);
  (P(t, r, () => {
    t.trigger(Ii(e, zt, o), e, o);
  }),
    P(t, a, () => {
      (s({
        groupId: e,
        groupCfg: $t.missionUnComplete,
        providerCfg: { skip: !0, skipTrigger: !0 },
      }),
        setTimeout(() => {
          s({ groupId: e, groupCfg: $t.reRollSlideIn, providerCfg: { triggerId: r } });
        }, 400));
    }),
    Ai({
      id: e,
      elementId: o,
      registerAnimation: i,
      animName: zt,
      config: {
        start: O(() => {
          s({
            groupId: e,
            groupCfg: $t.reRollSlideOut,
            providerCfg: { triggerId: a },
            soundCfg: fe.umg_hub_quest_reroll,
          });
        }),
        skip: ce,
      },
    }));
}
var Qt = {
  missionChange: { [zt]: { [ft]: {} } },
  hideReRollComponent: { [Qi]: { [xt]: { to: 0, config: { duration: 150 } } } },
  lockBonus: { [Wt]: { [Pt]: {} } },
};
function Yt(e, s, i) {
  const { id: t, currentProgress: o } = s;
  return !!(t != i.id || (0 == o && i.currentProgress)) && ((e[t] = Qt.missionChange), !0);
}
function Xt({ missions: e, bonusMission: s, timeToNextReRoll: i, isFirstRender: t }) {
  const { startComplexAnimation: o, startGroupAnimation: r } = Ni(),
    a = m(e),
    n = m({ ...s });
  Tt(t, () => {
    const t = {},
      l = {};
    var c, d, m;
    (e.forEach((e, s) => {
      const i = a[s];
      Yt(t, e, i) || e.isLocked || (l[e.id] = Qt.hideReRollComponent);
    }),
      s.isAvailable && ((c = t), (d = s), "BONUS_CARD" != (m = n).id && Yt(c, d, m)),
      !s.isAvailable && n.isAvailable && r({ groupId: s.id, groupCfg: Qt.lockBonus }),
      le(t) ||
        (i > 0 && o({ complexId: mo.HIDE_REROLL_COMPONENT, complexCfg: l }),
        o({ complexId: mo.RE_ROLL, complexCfg: t })));
  });
}
var Kt = {
  showReRollTimer: {
    [Qi]: {
      [bt]: { to: 1, immediate: !0 },
      [Ct]: { to: 0, immediate: !0 },
      [xt]: { to: 1, delay: 400, config: { duration: 200 } },
    },
    [Vt]: { [ht]: { immediate: !0, pause: !0, loop: !1 } },
  },
  stopRotation: { [Vt]: { [ht]: {} } },
  showReRollButton: {
    [Qi]: {
      [bt]: { to: 0, immediate: !0 },
      [Ct]: { to: 1, immediate: !0 },
      [xt]: { to: 1, delay: 400, config: { duration: 200 } },
    },
  },
};
function Jt(e, s) {
  return e.reduce((e, { id: i, isCompleted: t, isLocked: o }) => (t || o || (e[i] = s), e), {});
}
function Zt(e, s) {
  return e.reduce((e, { id: i, isCompleted: t, isLocked: o }) => (!t && o && (e[i] = s), e), {});
}
var eo = "UnlockVideo_2a17fce0",
  so = "UnlockVideo_video_c11372d2",
  io = j.resolve("videos"),
  to = "unlockVideo";
var oo = (0, Ye.memo)(function ({ id: e, elementId: s, className: i }) {
    const t = (0, Ye.useRef)(null),
      o = yi(),
      { opacity: a, config: n } = Ui(0),
      l = O(() => {
        t.current && (t.current.play(), n.start({ to: 1 }));
      }),
      c = O(ce),
      d = (0, Ye.useCallback)(() => {
        o?.emitter.trigger(Ii(e, to, s), e, s);
      }, [o?.emitter, s, e]);
    Ai({
      id: e,
      elementId: s,
      registerAnimation: o?.registerAnimation,
      animName: to,
      config: { start: l, skip: c },
    });
    const m = io.readOrEmpty("user_missions.unlock_72x72");
    return (0, je.jsx)(C.div, {
      style: { opacity: a },
      className: r(eo, i),
      children: (0, je.jsx)(se, { src: m, ref: t, onEnded: d, className: so }),
    });
  }),
  ro = {
    hideLockState: {
      [Qi]: {
        [Rt]: { to: 0, reset: !0, config: { duration: 300 } },
        [Et]: { to: 0, reset: !0, config: { duration: 300 } },
      },
      [ot]: {},
      [$i]: { [wt]: {} },
      [to]: {},
    },
  },
  ao = { [Qi]: { [St]: { to: 1, reset: !0, immediate: !0 } }, ...Ot.slideIn },
  no = "unlockBonusAnim",
  lo = "hideLockEvent",
  co = "showBonusQuestComplete";
var mo = {
    MISSION_COMPLETE: "missionComplete",
    RE_ROLL: "reRoll",
    HIDE_REROLL_COMPONENT: "hideReRollComponent",
    SHOW_REROLL_COMPONENT: "showReRollComponent",
  },
  uo = {
    missionComplete: {
      [nt]: { "": { state: !0 } },
      [$i]: {},
      [ot]: {},
      [Qi]: {
        [ut]: { to: 0.5 },
        [_t]: { to: 0.5 },
        [xt]: { to: 0, config: { duration: 300 } },
        [gt]: { to: 0.5, delay: 200 },
      },
    },
  };
function _o() {
  const {
      startAnimation: e,
      startComplexAnimation: s,
      checkRegisteredInStorage: t,
      emitter: o,
    } = Ni(),
    { model: r } = dt(),
    { model: a } = Ti(),
    n = a.missionsList.get(),
    l = q(a.bonusMission.get()),
    c = a.timeToNextRerol.get(),
    d = i();
  (!(function ({ missions: e, bonusMission: s }) {
    const { startComplexAnimation: i } = Ni();
    B(() => {
      const t = {},
        o = {};
      (e.forEach((e) => {
        Lt(t, o, e);
      }),
        Lt(t, o, s),
        le(o) ||
          i({
            complexId: mo.MISSION_COMPLETE,
            complexCfg: o,
            providerCfg: { skip: !0, skipTrigger: !0 },
          }),
        le(t) ||
          i({
            complexId: mo.MISSION_COMPLETE,
            complexCfg: t,
            soundCfg: fe.umg_hub_quest_complete,
          }));
    });
  })({ missions: n, bonusMission: l }),
    (function ({ missions: e, bonusMission: s, isFirstRender: i }) {
      const { startComplexAnimation: t } = Ni(),
        o = m(e),
        r = m(s);
      Tt(i, () => {
        const i = {};
        (e.forEach((e, s) => {
          const t = o[s];
          At(i, e, t);
        }),
          At(i, s, r),
          le(i) ||
            t({
              complexId: mo.MISSION_COMPLETE,
              complexCfg: i,
              soundCfg: fe.umg_hub_quest_complete,
            }));
      });
    })({ missions: n, bonusMission: l, isFirstRender: d }),
    Xt({ missions: n, bonusMission: l, timeToNextReRoll: c, isFirstRender: d }),
    (function ({ missions: e, timeToNextReRoll: s, isFirstRender: i }) {
      const { startComplexAnimation: t, emitter: o } = Ni(),
        r = m(s);
      (Tt(i, () => {
        if (0 == s && r > 0) {
          const s = Jt(e, Kt.showReRollButton);
          t({
            complexId: mo.SHOW_REROLL_COMPONENT,
            complexCfg: s,
            providerCfg: { skip: !0, skipTrigger: !0 },
          });
        }
      }),
        P(o, mo.RE_ROLL, () => {
          const s = Zt(e, Kt.stopRotation),
            i = Zt(e, Kt.showReRollButton);
          (t({
            complexId: mo.SHOW_REROLL_COMPONENT,
            complexCfg: s,
            providerCfg: { skip: !0, skipTrigger: !0 },
          }),
            t({ complexId: mo.SHOW_REROLL_COMPONENT, complexCfg: i }));
        }),
        P(o, mo.RE_ROLL, () => {
          if (0 == s) {
            const s = Jt(e, Kt.stopRotation),
              i = Jt(e, Kt.showReRollButton);
            return (
              t({
                complexId: mo.SHOW_REROLL_COMPONENT,
                complexCfg: s,
                providerCfg: { skip: !0, skipTrigger: !0 },
              }),
              void t({ complexId: mo.SHOW_REROLL_COMPONENT, complexCfg: i })
            );
          }
          const i = Jt(e, Kt.showReRollTimer);
          t({ complexId: mo.SHOW_REROLL_COMPONENT, complexCfg: i });
        }));
    })({ missions: n, timeToNextReRoll: c, isFirstRender: d }));
  const u = (0, Ye.useRef)(!1),
    _ = (0, Ye.useCallback)(() => {
      l.isCompleted ||
        (n.every(({ isCompleted: e }) => e) &&
          !u.current &&
          ((u.current = !0), e({ id: l.id, animName: no, elementId: Bt })));
    }, [l.isCompleted, l.id, n, e]);
  (P(o, mt, (e) => {
    const i = a.computes.missionById(e);
    i?.isCompleted &&
      i?.currentProgress == i?.totalProgress &&
      s({
        complexId: mo.MISSION_COMPLETE,
        complexCfg: { [e]: uo.missionComplete },
        soundCfg: fe.umg_hub_quest_complete,
      });
  }),
    P(o, mo.MISSION_COMPLETE, () => {
      _();
    }));
  const p = r.targetQuestId.get(),
    g = m(p);
  (0, Ye.useEffect)(() => {
    p &&
      g != p &&
      t({ id: p, animName: "reflection" }) &&
      e({ id: p, animName: ot, soundCfg: fe.umg_hub_highlight });
  }, [t, g, e, p]);
}
var po = (0, Ye.memo)(function ({ id: e, currentProgress: s, totalProgress: i, earned: t }) {
    const o = yi(),
      { play: r } = ue(),
      a = O(() => o?.emitter.trigger(mt, e)),
      n = O(() => r(fe.umg_hub_quest_progress)),
      l = (0, Ye.useMemo)(() => ({ onResolve: a, onStart: n }), [a, n]);
    return (0, je.jsxs)(je.Fragment, {
      children: [
        (0, je.jsx)(Ze, { current: s, total: i }),
        (0, je.jsx)(ss, {
          size: "small",
          value: s,
          maxValue: i,
          children: (0, je.jsx)(Y, { id: e, initValue: s - t, initMaxValue: i, animationProps: l }),
        }),
      ],
    });
  }),
  go = "premiumMissionUnlockComplete";
var fo = (0, Ye.memo)(function ({
    id: e,
    currentProgress: s,
    totalProgress: i,
    earned: t,
    isPaused: o,
  }) {
    const r = Ni(),
      [a, n] = (0, Ye.useState)(!o);
    return (
      P(r.emitter, go, (s) => {
        e === s?.id && n(!0);
      }),
      (0, je.jsx)(po, { id: e, currentProgress: a ? s : s - t, totalProgress: i, earned: t })
    );
  }),
  xo = "BaseMissionCard_34808815",
  ho = "BaseMissionCard_topContent_8e038c7d",
  bo = "BaseMissionCard_bottomContent_5f2b047c",
  Co = "BaseMissionCard_iconPosition_86b10539",
  vo = "BaseMissionCard_icon_aafa664",
  No = "BaseMissionCard_icon__quest_cdb5ef24",
  yo = "BaseMissionCard_sizeBoxTemp_b314ba10",
  Io = "BaseMissionCard_condition_acf099dc",
  jo = "BaseMissionCard_formatText_5d15d383",
  ko = "BaseMissionCard_progress_22036f7a",
  Mo = "BaseMissionCard_rewardsContainer_4bc401ed",
  Ro = "BaseMissionCard_rewardItem_8174e9b5";
function Eo({
  data: e,
  className: s,
  classNames: i,
  isPremium: t = !1,
  resId: o = 0,
  isProgressAnimationPaused: a = !1,
  iconSeverityLog: n = "warn",
}) {
  const l = e.icon + (t ? "_gold" : "_silver"),
    c = x(
      { iconPath: `userMissions.missionIcons.c_32.${l}`, rewardSize: ge.S24x24, rewardMaxCount: 4 },
      {
        medium: { iconPath: `userMissions.missionIcons.c_80.${l}` },
        large: { rewardSize: ge.Small, rewardMaxCount: 5 },
      },
    ),
    { id: d, isCompleted: m, animateCompletion: u } = e,
    p = e.totalProgress > 0;
  return (
    (0, Ye.useEffect)(() => {
      e.icon || "silent" == n || b(`Icon for quest ID: ${d} is not set`, n);
    }, [e.icon, n, d]),
    (0, je.jsxs)("div", {
      className: r(xo, s),
      children: [
        (0, je.jsx)(zi, { id: d }),
        (0, je.jsxs)("div", {
          className: ho,
          children: [
            (0, je.jsx)(kt, {
              id: d,
              elementId: pt,
              className: Co,
              children: (0, je.jsxs)(lt, {
                id: d,
                init: m && !u,
                children: [
                  e.icon &&
                    (0, je.jsx)(
                      ne,
                      {
                        path: c.iconPath,
                        width: 32,
                        height: 32,
                        adaptive: { medium: { width: 80, height: 80 } },
                        className: r(vo, No, i?.icon),
                      },
                      c.iconPath,
                    ),
                  (0, je.jsx)(ne, {
                    path: "userMissions.hub.basic.done_icon_s",
                    width: 32,
                    height: 32,
                    adaptive: {
                      medium: { width: 80, height: 80, path: "userMissions.hub.basic.done_icon_m" },
                    },
                    className: vo,
                  }),
                ],
              }),
            }),
            (0, je.jsx)("div", { className: yo }),
            (0, je.jsx)(Yi, {
              id: d,
              elementId: ut,
              from: 0.9,
              children: (0, je.jsx)(kt, {
                id: d,
                elementId: ut,
                children: (0, je.jsx)(_, {
                  text: X(e.description),
                  classNames: { base: r(Io, i?.condition), text: jo },
                  upgradeLegacy: !0,
                }),
              }),
            }),
          ],
        }),
        (0, je.jsxs)("div", {
          className: bo,
          children: [
            (0, je.jsx)(Yi, {
              id: d,
              elementId: _t,
              from: 1,
              children: (0, je.jsx)(kt, {
                id: d,
                elementId: _t,
                className: ko,
                children:
                  p &&
                  (t
                    ? (0, je.jsx)(fo, {
                        id: d,
                        currentProgress: e.currentProgress,
                        totalProgress: e.totalProgress,
                        earned: e.earned,
                        isPaused: a,
                      })
                    : (0, je.jsx)(po, {
                        id: d,
                        currentProgress: e.currentProgress,
                        totalProgress: e.totalProgress,
                        earned: e.earned,
                      })),
              }),
            }),
            (0, je.jsx)(Yi, {
              id: d,
              elementId: gt,
              from: 1,
              className: r(Mo, i?.rewards),
              children: (0, je.jsx)(kt, {
                id: d,
                elementId: gt,
                children: (0, je.jsx)(
                  xe,
                  {
                    bonuses: e.bonuses,
                    questId: e.id,
                    size: c.rewardSize,
                    resId: o,
                    count:
                      e.bonuses.length <= c.rewardMaxCount
                        ? c.rewardMaxCount
                        : c.rewardMaxCount - 1,
                    rewardItemClassMix: Ro,
                  },
                  d,
                ),
              }),
            }),
          ],
        }),
      ],
    })
  );
}
var wo = "DailyBonusMissionCard_cardBlock_cc29aa9d",
  So = "DailyBonusMissionCard_7d966ce1",
  Po = "DailyBonusMissionCard_cardBlock__disabled_6a0da54e",
  Bo = "DailyBonusMissionCard_lockBlock_ac1dd103",
  Oo = "DailyBonusMissionCard_lockContent_19bd64b6",
  To = "DailyBonusMissionCard_lockIconBlock_cb535d36",
  Ao = "DailyBonusMissionCard_lockIcon_da4d31e0",
  Lo = "DailyBonusMissionCard_unlockVideo_86889f8c",
  Do = "DailyBonusMissionCard_lockMessage_662cb362",
  Wo = "DailyBonusMissionCard_timer_f1d1a15a",
  Fo = j.resolve("aliases"),
  Ho = j.resolve("strings"),
  Go = new Map([
    [!0, 1],
    [!1, 0],
  ]);
function Vo({ data: e, isAnyCompleteAnimation: s, timeToMissionsUpdate: i }) {
  const { id: t, isAvailable: o } = e,
    a = !o || s;
  (!(function (e, s) {
    const { startGroupAnimation: i, registerAnimation: t, emitter: o } = Ni();
    (P(o, Ht, () => {
      o.trigger(Ii(e, Wt, s), e, s);
    }),
      P(o, Ft, () => {
        i({ groupId: e, groupCfg: Dt, providerCfg: { triggerId: Ht } });
      }),
      Ai({
        id: e,
        elementId: s,
        registerAnimation: t,
        animName: Wt,
        config: {
          start: O(() => {
            i({ groupId: e, groupCfg: Ot.slideOut, providerCfg: { triggerId: Ft } });
          }),
          skip: O(() => {
            i({ groupId: e, groupCfg: Ot.slideOut, providerCfg: { skip: !0, triggerId: Ft } });
          }),
        },
      }));
  })(t, Pt),
    (function (e, s) {
      const { startGroupAnimation: i, registerAnimation: t, emitter: o } = Ni();
      (P(o, co, () => {
        o.trigger(Ii(e, no, s), e, s);
      }),
        P(o, lo, () => {
          i({ groupId: e, groupCfg: ao, providerCfg: { triggerId: co } });
        }),
        Ai({
          id: e,
          elementId: s,
          registerAnimation: t,
          animName: no,
          config: {
            start: O(() => {
              (i({ groupId: e, groupCfg: Ot.slideOut, providerCfg: { skip: !0, skipTrigger: !0 } }),
                i({
                  groupId: e,
                  groupCfg: ro.hideLockState,
                  providerCfg: { triggerId: lo },
                  soundCfg: fe.umg_hub_unlock_bonus,
                }));
            }),
            skip: O(() => {
              i({
                groupId: e,
                groupCfg: { ...Ot.slideOut, ...ro.hideLockState },
                providerCfg: { skip: !0, skipTrigger: !0 },
              });
            }),
          },
        }));
    })(t, Bt),
    Ut(t));
  const n = I({
    body: Ho.readOrEmpty(
      "user_missions.hub.basic_missions.daily.bonus_daily_missions_timer.tooltip",
    ),
  });
  return (0, je.jsxs)("div", {
    className: So,
    children: [
      (0, je.jsxs)(Yi, {
        id: t,
        elementId: St,
        className: r(wo, !o && Po),
        from: Go.get(!a),
        children: [
          (0, je.jsx)(Eo, {
            data: { ...e, id: t },
            resId: Fo.read((e) =>
              e.user_missions.hub.basicMissions.DailyMissionsSection.DailyBlock("resId"),
            ),
            iconSeverityLog: o ? "warn" : "silent",
          }),
          !e.isCompleted &&
            i > 0 &&
            (0, je.jsx)("div", {
              className: Wo,
              ...n,
              children: (0, je.jsx)(J, { start: i, size: J.size.x24x24 }),
            }),
        ],
      }),
      (0, je.jsxs)(Yi, {
        id: t,
        elementId: Mt,
        className: Bo,
        from: Go.get(a),
        children: [
          (0, je.jsx)(zi, { id: t, elementId: wt, glowType: Hi.GREY_LENSE }),
          (0, je.jsxs)("div", {
            className: Oo,
            children: [
              (0, je.jsxs)("div", {
                className: To,
                children: [
                  (0, je.jsx)(Yi, {
                    id: t,
                    elementId: Rt,
                    from: 1,
                    children: (0, je.jsx)("div", { className: Ao }),
                  }),
                  (0, je.jsx)(oo, { id: t, className: Lo }),
                ],
              }),
              (0, je.jsx)(Yi, {
                id: t,
                elementId: Et,
                from: 1,
                children: (0, je.jsx)(F, {
                  path: "user_missions.hub.basic_missions.daily.bonus_daily_missions_lock_info",
                  className: Do,
                }),
              }),
            ],
          }),
        ],
      }),
      (0, je.jsx)(rt, { id: t }),
    ],
  });
}
var qo = "RerollButton_5f432227",
  $o = "RerollButton_base__active_c1f50ac9",
  zo = "RerollButton_buttonAnim_cb83531a",
  Uo = "RerollButton_buttonAnim__hided_bb070845",
  Qo = "RerollButton_title_2b7fc3a",
  Yo = "RerollButton_iconAnimation_8a6d0ff3",
  Xo = "RerollButton_icon_990a0f17",
  Ko = "RerollButton_base__locked_6d55354d",
  Jo = "RerollButton_timerAnim_36fcf1f3",
  Zo = "RerollButton_timer_611c1639",
  er = j.resolve("aliases"),
  sr = j.resolve("views"),
  ir = j.resolve("strings"),
  tr = er.read((e) => e.user_missions.hub.basicMissions.DailyMissionsSection.DailyBlock("resId")),
  or = sr.read((e) => e.mono.user_missions.tooltips.daily_reroll_tooltip("resId"));
function rr({ id: e, isCompleted: s, isLocked: i, onClick: t, className: o, timeToNextReroll: a }) {
  const n = ue(),
    l = ee(
      ((e, s) =>
        s
          ? {
              contentId: sr.read((e) =>
                e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
              ),
              decoratorId: sr.read((e) =>
                e.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
              ),
              args: {
                header: ir.readOrEmpty("quests.lockedForRerollTooltip.header"),
                body: ir.readOrEmpty("quests.lockedForRerollTooltip.body"),
              },
              disabled: e,
            }
          : { resId: tr, contentId: or, disabled: e })(s, i),
    ),
    c = !s && 0 === a && !i,
    d = a > 0 && !i;
  return (0, je.jsxs)(Yi, {
    id: e,
    elementId: xt,
    from: s ? 0 : 1,
    ...l,
    className: r(qo, c && $o, i && Ko, o),
    onClick: c ? t : void 0,
    children: [
      (0, je.jsx)(Yi, {
        from: d ? 1 : 0,
        id: e,
        elementId: bt,
        className: Jo,
        children: (0, je.jsx)(J, {
          start: a,
          format: J.format.superCompact,
          size: J.size.x24x24,
          className: Zo,
        }),
      }),
      (0, je.jsxs)(Yi, {
        from: d ? 0 : 1,
        id: e,
        onMouseEnter: () => {
          n.play("mouse-enter", { target: "Reroll button" });
        },
        elementId: Ct,
        className: r(zo, d && Uo),
        children: [
          !i &&
            (0, je.jsx)("div", {
              className: Qo,
              children: ir.readOrEmpty("user_missions.hub.basic_missions.daily.reroll_button"),
            }),
          (0, je.jsx)(qt, {
            id: e,
            elementId: ht,
            className: Yo,
            children: (0, je.jsx)("div", { className: Xo }),
          }),
        ],
      }),
    ],
  });
}
var ar = "DailyMissionCard_dbc24668",
  nr = "DailyMissionCard_reroll_fd5c6ea8",
  lr = j.resolve("aliases");
function cr({ data: e, timeToNextReroll: s, onReroll: i }) {
  const { id: t, isCompleted: o, isLocked: r } = e;
  return (
    Ut(t),
    (0, je.jsxs)("div", {
      className: ar,
      children: [
        (0, je.jsx)(Eo, {
          data: e,
          resId: lr.read((e) =>
            e.user_missions.hub.basicMissions.DailyMissionsSection.DailyBlock("resId"),
          ),
        }),
        (0, je.jsx)(rt, { id: e.id }),
        e.isRerollEnabled &&
          (0, je.jsx)(rr, {
            id: t,
            isCompleted: o,
            isLocked: r,
            onClick: () => i(e.id),
            timeToNextReroll: s,
            className: nr,
          }),
      ],
    })
  );
}
var dr = "DailyMissionsBlock_d8a9293c",
  mr = "DailyMissionsBlock_allMissionsCompletedBlock_d019306a",
  ur = "DailyMissionsBlock_allMissionsCompletedMessage_20d9eaa9",
  _r = "DailyMissionsBlock_timer_c9dd266c",
  pr = "DailyMissionsBlock_separator_3d64a18",
  gr = j.resolve("strings"),
  fr = de(function () {
    const { model: e, controls: s } = Ti(),
      i = e.timeToMissionsUpdate.get();
    _o();
    const t = I({
      body: gr.readOrEmpty(
        "user_missions.hub.basic_missions.daily.new_daily_missions_timer.tooltip",
      ),
    });
    return (0, je.jsxs)("div", {
      className: dr,
      children: [
        e.areAllMissionsCompleted.get() &&
          (0, je.jsxs)("div", {
            className: mr,
            ...t,
            children: [
              (0, je.jsx)("div", {
                className: ur,
                children: gr.readOrEmpty(
                  "user_missions.hub.basic_missions.daily.new_daily_missions_timer.message",
                ),
              }),
              (0, je.jsx)(J, { start: i, size: J.size.x16x16, className: _r }),
            ],
          }),
        oe(e.missionsList.get(), (i, t) =>
          (0, je.jsxs)(
            Ye.Fragment,
            {
              children: [
                (0, je.jsx)(cr, {
                  data: i,
                  onReroll: s.onReroll,
                  timeToNextReroll: e.timeToNextRerol.get(),
                }),
                (0, je.jsx)("div", { className: pr }),
              ],
            },
            `dm_card_${t}`,
          ),
        ),
        (0, je.jsx)(Vo, {
          data: { ...e.bonusMission.get(), bonuses: e.bonusMissionBonuses.get() },
          isAnyCompleteAnimation: e.computes.isAnyCompleteAnimation(),
          timeToMissionsUpdate: i,
        }),
      ],
    });
  }),
  xr = {
    rootId: j
      .resolve("aliases")
      .read((e) => e.user_missions.hub.basicMissions.DailyMissionsSection.DailyBlock("resId")),
  };
function hr() {
  return (0, je.jsx)(Oi, {
    options: xr,
    children: (0, je.jsx)(Bi, { children: (0, je.jsx)(fr, {}) }),
  });
}
var [br, Cr] = t()(
    ({ observableModel: e }) => {
      const s = { ...e.primitives(["isAvailable"]), missionsList: e.arrayClone("missionsList") },
        i = w.model((e) => ae(s.missionsList.get(), (s) => s.id == e));
      return { ...s, computes: { missionById: i } };
    },
    ({ externalModel: e }) => ({ onPurchasePremium: e.createCallbackNoArgs("onPurchasePremium") }),
  ),
  vr = {
    from: { opacity: 0, transform: "translateX(-10%)" },
    to: async (e) => {
      (await e({ opacity: 0.2, transform: "translateX(0%)", config: { duration: 300 } }),
        await e({ opacity: 0, transform: "translateX(10%)", config: { duration: 300 } }));
    },
  },
  Nr = {
    from: { opacity: 0 },
    to: async (e) => {
      (await e({ opacity: 0.25, config: { duration: 200 } }),
        await e({ opacity: 0, config: { duration: 400 } }));
    },
  },
  yr = {
    from: { opacity: 0.25 },
    to: async (e) => {
      (await e({ opacity: 0.9, config: { duration: 200 } }),
        await e({ opacity: 0.25, config: { duration: 400 } }));
    },
  };
var Ir = "Arrow_391ca11f",
  jr = "Arrow_iconBig_9a073166",
  kr = "Arrow_icon_bbabc0ab",
  Mr = "Arrow_icon__left_cc9a053b",
  Rr = "Arrow_icon__right_2cb4415d",
  Er = "arrow";
function wr({ id: e }) {
  const { registerAnimation: s, emitter: i } = Ni(),
    {
      bigArrowStyle: t,
      leftArrowStyle: o,
      mainArrowStyle: a,
      rightArrowStyle: n,
      config: l,
    } = (function (e) {
      const s = k(),
        i = k(),
        t = k(),
        o = k(),
        r = (0, Ye.useRef)(0),
        a = O(() => {
          ((r.current += 1), 4 == r.current && ((r.current = 0), e?.()));
        }),
        n = O((e) => {
          const r = 0 | e?.delay;
          (s.start({ ...vr, onRest: a, reset: !0, delay: r }),
            i.start({ ...Nr, onRest: a, reset: !0, delay: r + 150 }),
            t.start({ ...yr, onRest: a, reset: !0, delay: r + 250 }),
            o.start({ ...Nr, onRest: a, reset: !0, delay: r + 350 }));
        }),
        l = v({ ref: s, onRest: a, ...vr }),
        c = v({ ref: i, onRest: a, ...Nr }),
        d = v({ ref: t, onRest: a, ...yr }),
        m = v({ ref: o, onRest: a, ...Nr });
      return (0, Ye.useMemo)(
        () => ({
          bigArrowStyle: l,
          leftArrowStyle: c,
          mainArrowStyle: d,
          rightArrowStyle: m,
          config: { start: n, skip: ce },
        }),
        [l, c, d, m, n],
      );
    })(O(() => i.trigger(Ii(e, Er), e)));
  return (
    Ai({ id: e, registerAnimation: s, animName: Er, config: l }),
    (0, je.jsxs)("div", {
      className: Ir,
      children: [
        (0, je.jsx)(C.div, { style: t, className: jr }),
        (0, je.jsx)(C.div, { style: o, className: r(kr, Mr) }),
        (0, je.jsx)(C.div, { style: n, className: r(kr, Rr) }),
        (0, je.jsx)(C.div, { style: a, className: kr }),
      ],
    })
  );
}
var Sr = "card",
  Pr = "lockIcon",
  Br = "glowLock",
  Or = "unlockGlowShow",
  Tr = "unlockGlowHide",
  Ar = "PremiumDailyMissionsCard_606cad53",
  Lr = "PremiumDailyMissionsCard_lockContainer_df076624",
  Dr = "PremiumDailyMissionsCard_card_b95d2566",
  Wr = "PremiumDailyMissionsCard_icon_77ecd434",
  Fr = "PremiumDailyMissionsCard_condition_5fa7ebd",
  Hr = "PremiumDailyMissionsCard_unlockVideo_416f470a",
  Gr = "PremiumDailyMissionsCard_lockIcon_9bac6cb",
  Vr = "PremiumDailyMissionsCard_unlockGlowContainer_c6213bf6",
  qr = "PremiumDailyMissionsCard_unlockGlow_6356a26d",
  $r = j.resolve("aliases"),
  zr = j.resolve("strings");
function Ur({ data: e, isJustUnlocked: s }) {
  const i = I({
      body: zr.readOrEmpty("user_missions.hub.basic_missions.daily.premium.locked_mission.tooltip"),
    }),
    t = e.isLocked || s;
  return (0, je.jsxs)("div", {
    className: Ar,
    children: [
      (0, je.jsxs)(Yi, {
        id: e.id,
        elementId: Sr,
        from: t ? 0.25 : 1,
        className: Dr,
        children: [
          (0, je.jsx)(Eo, {
            data: e,
            isPremium: !0,
            classNames: { icon: Wr, condition: Fr },
            resId: $r.read((e) =>
              e.user_missions.hub.basicMissions.DailyMissionsSection.PremiumBlock("resId"),
            ),
            isProgressAnimationPaused: t,
          }),
          (0, je.jsx)(rt, { id: e.id }),
        ],
      }),
      t &&
        (0, je.jsxs)(je.Fragment, {
          children: [
            (0, je.jsxs)("div", {
              className: Lr,
              ...(e.isLocked && i),
              children: [
                (0, je.jsx)(zi, { id: e.id, elementId: Br, glowType: Hi.GREY_LENSE }),
                (0, je.jsx)(Yi, {
                  id: e.id,
                  elementId: Pr,
                  from: 1,
                  children: (0, je.jsx)("div", { className: Gr }),
                }),
                (0, je.jsx)(oo, { id: e.id, className: Hr }),
              ],
            }),
            (0, je.jsx)(Yi, {
              id: e.id,
              elementId: Tr,
              from: 1,
              className: Vr,
              children: (0, je.jsx)(Yi, {
                id: e.id,
                elementId: Or,
                from: 0,
                className: Vr,
                children: (0, je.jsx)("div", { className: qr }),
              }),
            }),
          ],
        }),
    ],
  });
}
function Qr(e, s) {
  (0, Ye.useEffect)(() => {
    e && s();
  });
}
var Yr = {
  missionComplete: {
    [nt]: { "": { state: !0 } },
    [$i]: {},
    [Qi]: { [ut]: { to: 0.25 }, [_t]: { to: 0.5 }, [gt]: { to: 0.5, delay: 200 } },
    [Er]: { "": { delay: 600 } },
  },
  missionUnlock: {
    [ot]: {},
    [$i]: { [Br]: {} },
    [to]: {},
    [Qi]: {
      [Sr]: { to: 1, delay: 1250 },
      [Pr]: { to: 0 },
      [Or]: { to: 1 },
      [Tr]: { to: 0, delay: 400 },
    },
  },
};
function Xr({ completeIdx: e, missions: s, startGroupAnimation: i }) {
  const t = s[e];
  if (
    (i({ groupId: t.id, groupCfg: Yr.missionComplete, soundCfg: fe.umg_hub_quest_complete }),
    e < s.length - 1)
  ) {
    const t = e + 1,
      o = s[t];
    setTimeout(() => {
      i({
        groupId: o.id,
        groupCfg: Yr.missionUnlock,
        providerCfg: { triggerId: go, triggerParams: { unlockedIdx: t } },
        soundCfg: fe.umg_hub_unlock_premium,
      });
    }, 1e3);
  }
}
var Kr = "premiumMissionComplete",
  Jr = "premiumMissionLocked",
  Zr = "premiumMissionUnComplete",
  ea = {
    missionUnComplete: {
      [nt]: { "": { state: !1 } },
      [Qi]: {
        [ut]: { to: 0.9 },
        [_t]: { to: 1 },
        [gt]: { to: 1 },
        [Sr]: { to: 1 },
        [Pr]: { to: 0 },
      },
    },
    missionLock: {
      [nt]: { "": { state: !1 } },
      [Qi]: {
        [ut]: { to: 0.9 },
        [_t]: { to: 1 },
        [gt]: { to: 1 },
        [Sr]: { to: 0.25 },
        [Pr]: { to: 1 },
      },
    },
  };
function sa() {
  const { startAnimation: e, checkRegisteredInStorage: s } = Ni(),
    { model: t } = dt(),
    { model: o } = Cr(),
    r = q(o.missionsList.get()),
    a = m(r),
    n = i(),
    l = t.targetQuestId.get(),
    c = m(l);
  ((0, Ye.useEffect)(() => {
    l &&
      c != l &&
      s({ id: l, animName: "reflection" }) &&
      e({ id: l, animName: ot, soundCfg: fe.umg_hub_highlight });
  }, [s, c, e, l]),
    (function ({ missions: e }) {
      const { startGroupAnimation: s } = Ni();
      B(() => {
        const i = e.findIndex((e) => e.isCompleted && e.animateCompletion);
        -1 !== i && Xr({ completeIdx: i, missions: e, startGroupAnimation: s });
      });
    })({ missions: r }),
    (function ({ isFirstRender: e, missions: s, prevMissions: i }) {
      const { startComplexAnimation: t } = Ni();
      (B(() => {
        const e = {};
        (s.forEach((s) => {
          s.isCompleted && !s.animateCompletion && (e[s.id] = Yr.missionComplete);
        }),
          le(e) || t({ complexId: Kr, complexCfg: e, providerCfg: { skip: !0, skipTrigger: !0 } }));
      }),
        Qr(!e, () => {
          const e = {},
            o = {};
          (s.forEach((s, t) => {
            const r = i[t];
            s.isLocked && !r.isLocked
              ? (e[s.id] = ea.missionLock)
              : !s.isCompleted && r.isCompleted && (o[s.id] = ea.missionUnComplete);
          }),
            le(e) ||
              t({ complexId: Jr, complexCfg: e, providerCfg: { skip: !0, skipTrigger: !0 } }),
            le(o) ||
              t({ complexId: Zr, complexCfg: o, providerCfg: { skip: !0, skipTrigger: !0 } }));
        }));
    })({ isFirstRender: n, missions: r, prevMissions: a }),
    (function ({ isFirstRender: e, missions: s, prevMissions: i }) {
      const { startGroupAnimation: t, emitter: o } = Ni();
      (P(o, go, ({ unlockedIdx: e }) => {
        s[e].isCompleted && Xr({ completeIdx: e, missions: s, startGroupAnimation: t });
      }),
        Qr(!e, () => {
          const e = s.findIndex((e, s) => {
            const t = i[s];
            return e.isCompleted && !t.isCompleted;
          });
          -1 !== e && Xr({ completeIdx: e, missions: s, startGroupAnimation: t });
        }));
    })({ isFirstRender: n, missions: r, prevMissions: a }));
}
var ia = "PremiumDailyMissionsList_a02f9e79",
  ta = de(function () {
    const { model: e } = Cr(),
      s = e.missionsList.get();
    return (
      sa(),
      (0, je.jsx)("div", {
        className: ia,
        children: oe(s, (e, i) => {
          const t = (i > 0 && W(s, i - 1)?.animateCompletion) || !1;
          return (0, je.jsxs)(
            Ye.Fragment,
            {
              children: [
                (0, je.jsx)(Ur, { data: e, isJustUnlocked: t }, `pdm_card_${e.id}`),
                i < s.length - 1 && (0, je.jsx)(wr, { id: e.id }),
              ],
            },
            `pdm_card_${e.id}`,
          );
        }),
      })
    );
  }),
  oa = "PurchasePremiumState_bg_9f5578d2",
  ra = "PurchasePremiumState_6e377b64",
  aa = "PurchasePremiumState_icon_f474fb80",
  na = "PurchasePremiumState_container_c4d5c44e",
  la = "PurchasePremiumState_title_d576f228",
  ca = "PurchasePremiumState_message_a8e12b7c",
  da = "PurchasePremiumState_button_4e9a2fc9",
  ma = "PurchasePremiumState_buttonTitle_2b5af5a0",
  ua = j.resolve("strings");
function _a() {
  const { controls: e } = Cr();
  return (0, je.jsxs)("div", {
    className: ra,
    children: [
      (0, je.jsx)("div", { className: oa }),
      (0, je.jsx)("div", { className: aa }),
      (0, je.jsxs)("div", {
        className: na,
        children: [
          (0, je.jsx)("div", {
            className: la,
            children: ua.readOrEmpty(
              "user_missions.hub.basic_missions.daily.purchase_premium.title",
            ),
          }),
          (0, je.jsx)("div", {
            className: ca,
            children: ua.readOrEmpty(
              "user_missions.hub.basic_missions.daily.purchase_premium.message",
            ),
          }),
          (0, je.jsx)(z, {
            theme: z.themes.primary,
            size: z.sizes.small,
            onClick: e.onPurchasePremium,
            className: da,
            children: (0, je.jsx)("div", {
              className: ma,
              children: ua.readOrEmpty(
                "user_missions.hub.basic_missions.daily.purchase_premium.button",
              ),
            }),
          }),
        ],
      }),
    ],
  });
}
var pa = de(function () {
    const { model: e } = Cr();
    return e.isAvailable.get() ? (0, je.jsx)(ta, {}) : (0, je.jsx)(_a, {});
  }),
  ga = {
    rootId: j
      .resolve("aliases")
      .read((e) => e.user_missions.hub.basicMissions.DailyMissionsSection.PremiumBlock("resId")),
  };
function fa() {
  return (0, je.jsx)(br, {
    options: ga,
    children: (0, je.jsx)(Bi, { children: (0, je.jsx)(pa, {}) }),
  });
}
var [xa, ha] = t()(({ observableModel: e }) => e.primitives(["progressType"]), ce),
  ba = (function (e) {
    return ((e.EpicQuest = "epicQuest"), (e.WinBack = "winBack"), (e.Disabled = "disabled"), e);
  })({}),
  [Ca, va] = t()(
    ({ observableModel: e }) => ({
      ...e.primitives(["id", "current", "total", "earned", "winBackTimeLeft"]),
      bonuses: e.arrayClone("bonuses"),
    }),
    ({ externalModel: e }) => ({
      takeWinBackReward: e.createCallbackNoArgs("onTakeWinBackReward"),
    }),
  ),
  Na = "ClaimWinBack_f65a728",
  ya = "ClaimWinBack_claimButton_f4d9ca67",
  Ia = "ClaimWinBack_claimText_329621c1",
  ja = "ClaimWinBack_timer_89673125";
var ka = de(function ({ className: e }) {
    const { model: s, controls: i } = va(),
      t = j.resolve("strings"),
      o = s.winBackTimeLeft.get();
    return (0, je.jsxs)("div", {
      className: r(Na, e),
      children: [
        (0, je.jsx)(z, {
          theme: "primary",
          size: "small",
          autoAlignContent: !1,
          className: ya,
          onClick: i.takeWinBackReward,
          children: (0, je.jsx)("div", {
            className: Ia,
            children: t.readOrEmpty(
              "user_missions.hub.reward_progress.epic_quest_progress.collect_win_back",
            ),
          }),
        }),
        (0, je.jsxs)("div", {
          className: ja,
          children: [
            t.readOrEmpty("user_missions.hub.reward_progress.epic_quest_progress.time_left"),
            (0, je.jsx)(J, { start: o }),
          ],
        }),
      ],
    });
  }),
  Ma = "EpicQuestProgress_bg_22314285",
  Ra = "EpicQuestProgress_70dbe9c2",
  Ea = "EpicQuestProgress_header_b693c8b4",
  wa = "EpicQuestProgress_info_e415f6af",
  Sa = "EpicQuestProgress_title_4037f217",
  Pa = "EpicQuestProgress_text_2f226d2",
  Ba = "EpicQuestProgress_rewardsMix_8b04a35e",
  Oa = "EpicQuestProgress_progress_9b81fedd",
  Ta = "EpicQuestProgress_progressBar_115e7a24",
  Aa = "EpicQuestProgress_claimWinBack_b707ef06",
  La = j.resolve("aliases");
var Da = de(function () {
    const { model: e } = va(),
      s = e.total.get(),
      i = e.current.get(),
      t = e.earned.get(),
      o = e.id.get(),
      r = j.resolve("strings"),
      a = x({ rewardSize: ge.S24x24 }, { large: { rewardSize: ge.Small } });
    return (0, je.jsxs)("div", {
      className: Ra,
      children: [
        (0, je.jsx)("div", { className: Ma }),
        (0, je.jsxs)("div", {
          className: Ea,
          children: [
            (0, je.jsxs)("div", {
              className: wa,
              children: [
                (0, je.jsx)(c, {
                  classMix: Sa,
                  isTruncationAvailable: !0,
                  text: r.readOrEmpty(
                    "user_missions.hub.reward_progress.epic_quest_progress.title",
                  ),
                }),
                (0, je.jsx)(c, {
                  classMix: Pa,
                  isTruncationAvailable: !0,
                  text: r.readOrEmpty(
                    "user_missions.hub.reward_progress.epic_quest_progress.sub_title",
                  ),
                }),
              ],
            }),
            (0, je.jsx)(xe, {
              bonuses: e.bonuses.get(),
              questId: o,
              size: a.rewardSize,
              resId: La.read((e) =>
                e.user_missions.hub.basicMissions.DailyMissionsSection.RewardProgressBlock("resId"),
              ),
              count: 5,
              classMix: Ba,
              isFixedBoxSize: !1,
            }),
          ],
        }),
        (0, je.jsxs)("div", {
          className: Oa,
          children: [
            (0, je.jsx)(Ze, { current: i, total: s }),
            (0, je.jsxs)(ss, {
              value: i,
              size: "full",
              maxValue: s,
              className: Ta,
              children: [
                (0, je.jsx)(Y, { initValue: i - t, initMaxValue: s }),
                e.winBackTimeLeft.get() > 0 && (0, je.jsx)(ka, { className: Aa }),
              ],
            }),
          ],
        }),
      ],
    });
  }),
  Wa = {
    rootId: j
      .resolve("aliases")
      .read((e) =>
        e.user_missions.hub.basicMissions.DailyMissionsSection.RewardProgressBlock("resId"),
      ),
    context: "model.epicQuestProgress",
  };
function Fa() {
  return (0, je.jsx)(Ca, { options: Wa, children: (0, je.jsx)(Da, {}) });
}
var [Ha, Ga] = t()(
    ({ observableModel: e }) => {
      const s = {
          ...e.primitives([
            "id",
            "current",
            "total",
            "earned",
            "isBattlePassActive",
            "offersState",
            "timeLeftToClaim",
          ]),
          quests: e.arrayClone("quests"),
        },
        i = w.model((e) => W(s.quests.get(), e)),
        t = w.model((e) => {
          const s = i(e);
          return s ? ie(s.rewards) : [];
        });
      return { ...s, computes: { rewardsByIndex: t } };
    },
    ({ externalModel: e }) => ({
      takeReward: e.createCallback((e) => ({ questNumber: e }), "onTakeReward"),
      takeAllRewards: e.createCallbackNoArgs("onTakeAllRewards"),
    }),
  ),
  Va = j
    .resolve("aliases")
    .read((e) =>
      e.user_missions.hub.basicMissions.DailyMissionsSection.RewardProgressBlock("resId"),
    ),
  qa = (function (e) {
    return ((e.AVAILABLE = "available"), (e.DISABLED = "disabled"), (e.NO_OFFERS = "no_offers"), e);
  })({}),
  $a = "MainReward_c68d434f",
  za = "MainReward_base__withBattlePass_92334d39",
  Ua = "MainReward_hitBox_6b11fff9",
  Qa = "MainReward_claimButton_20c977ab",
  Ya = "MainReward_claimText_107d14cf",
  Xa = "MainReward_timer_234aa797",
  Ka = j.resolve("aliases"),
  Ja = j.resolve("views");
var Za = de(function () {
    const { model: e, controls: s } = Ga(),
      i = e.timeLeftToClaim.get(),
      t = e.offersState.get(),
      o = j.resolve("strings"),
      a = ee({
        resId: Ka.read((e) =>
          e.user_missions.hub.basicMissions.DailyMissionsSection.RewardProgressBlock("resId"),
        ),
        contentId: Ja.read((e) => e.mono.winback.tooltips.main_reward_tooltip("resId")),
      });
    return (0, je.jsxs)("div", {
      className: r($a, e.isBattlePassActive.get() && za),
      children: [
        (0, je.jsx)("div", { ...a, className: Ua }),
        t != qa.NO_OFFERS &&
          (0, je.jsxs)(je.Fragment, {
            children: [
              (0, je.jsx)(z, {
                theme: "primary",
                size: "medium",
                disabled: t == qa.DISABLED,
                className: Qa,
                onClick: s.takeAllRewards,
                children: (0, je.jsx)("div", {
                  className: Ya,
                  children: o.readOrEmpty(
                    "user_missions.hub.reward_progress.win_back_quest_progress.claim_main",
                  ),
                }),
              }),
              i > 0 &&
                (0, je.jsxs)("div", {
                  className: Xa,
                  children: [
                    o.readOrEmpty(
                      "user_missions.hub.reward_progress.win_back_quest_progress.time_left",
                    ),
                    (0, je.jsx)(J, { start: i }),
                  ],
                }),
            ],
          }),
      ],
    });
  }),
  en = (function (e) {
    return (
      (e.VEHICLE_FOR_GIFT = "vehicleForGift"),
      (e.VEHICLE_DISCOUNT = "vehicleDiscount"),
      (e.VEHICLE_FOR_RENT = "vehicleForRent"),
      (e.SELECTABLE_VEHICLE_FOR_GIFT = "selectableVehicleForGift"),
      (e.SELECTABLE_VEHICLE_DISCOUNT = "selectableVehicleDiscount"),
      e
    );
  })({}),
  sn = {
    base: "WinBackReward_debcb7d5",
    icon: "WinBackReward_icon_592ffdd7",
    base__vehicleForGift: "WinBackReward_base__vehicleForGift_5fa23c6c",
    base__vehicleDiscount: "WinBackReward_base__vehicleDiscount_5fa23c6c",
    level: "WinBackReward_level_d832cd76",
    base__vehicleForRent: "WinBackReward_base__vehicleForRent_5fa23c6c",
    discount: "WinBackReward_discount_86c0d506",
  },
  tn = j.resolve("aliases"),
  on = j.resolve("views");
function rn({ reward: e, className: s }) {
  const i = e.name,
    t = ((e) => {
      switch (e.name) {
        case en.VEHICLE_FOR_GIFT:
        case en.VEHICLE_DISCOUNT:
          return `vehicle.c_420x307.${Q(e.vehicleName).toLowerCase()}`;
        case en.SELECTABLE_VEHICLE_FOR_GIFT:
        case en.SELECTABLE_VEHICLE_DISCOUNT:
          return `quests.bonuses.small.${e.name}`;
        case en.VEHICLE_FOR_RENT:
          return "quests.bonuses.small.vehicles_rent";
      }
      return "";
    })(e);
  return (0, je.jsxs)("div", {
    ...ee({
      resId: tn.read((e) =>
        e.user_missions.hub.basicMissions.DailyMissionsSection.RewardProgressBlock("resId"),
      ),
      contentId:
        Number(e.tooltipContentId) ||
        on.read((e) =>
          e.common.tooltip_window.backport_tooltip_content.BackportTooltipContent("resId"),
        ),
      args: { tooltipId: e.tooltipId },
    }),
    className: r(sn.base, sn[`base__${i}`], s),
    children: [
      (0, je.jsx)(ne, { path: t, className: sn.icon }),
      e?.vehicleLvl && (0, je.jsx)(G, { value: e.vehicleLvl, className: sn.level }),
      i == en.VEHICLE_DISCOUNT &&
        (0, je.jsx)(ne, {
          path: "userMissions.hub.reward_progress.discount_colorize",
          className: sn.discount,
        }),
    ],
  });
}
var an = "Quest_bd89fbc",
  nn = "Quest_info_2092d559",
  ln = new Set([
    en.VEHICLE_FOR_GIFT,
    en.VEHICLE_DISCOUNT,
    en.VEHICLE_FOR_RENT,
    en.SELECTABLE_VEHICLE_FOR_GIFT,
    en.SELECTABLE_VEHICLE_DISCOUNT,
  ]);
var cn = de(function ({ style: e, className: s, index: i }) {
    const { model: t } = Ga(),
      a = t.computes.rewardsByIndex(i),
      l = x({ rewardSize: ge.S24x24 }, { large: { rewardSize: ge.Small } });
    return (0, je.jsx)("div", {
      className: r(an, s),
      style: e,
      children: a.map((e, s) => {
        return ln.has(e.name)
          ? (0, je.jsx)(rn, { reward: e }, `${s}_${e.name}`)
          : (0, je.jsx)(
              H,
              {
                size: l.rewardSize,
                ...((i = e),
                (t = ge.Small),
                {
                  name: i.name,
                  image: n(i, t),
                  special: i.overlayType,
                  value: i.value,
                  valueType: N(i.name),
                  tooltipArgs: {
                    ...o(
                      { tooltipId: i.tooltipId },
                      Number(i.tooltipContentId) ||
                        R.views.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                          "resId",
                        ),
                    ),
                    resId: Va,
                  },
                }),
                classNames: { info: nn },
              },
              `${s}_${e.name}`,
            );
        var i, t;
      }),
    });
  }),
  dn = "QuestStatus_questNumber_a4eb07b6",
  mn = "QuestStatus_claim_f060156f",
  un = "QuestStatus_claimText_bb723ab5",
  _n = [en.SELECTABLE_VEHICLE_FOR_GIFT, en.SELECTABLE_VEHICLE_DISCOUNT];
var pn = de(function ({ index: e, questNumber: s, className: i, style: t }) {
  const { model: o, controls: a } = Ga(),
    n = o.current.get(),
    l = o.computes.rewardsByIndex(e),
    c = o.offersState.get(),
    d = j.resolve("strings");
  return n < s
    ? (0, je.jsx)("div", { className: r(dn, i), style: t, children: s })
    : l.some(({ name: e }) => _n.includes(e))
      ? (0, je.jsx)(z, {
          theme: "primary",
          size: "small",
          disabled: c === qa.DISABLED,
          className: r(mn, i),
          autoAlignContent: !1,
          style: t,
          onClick: () => a.takeReward(s.toString()),
          children: (0, je.jsx)("div", {
            className: un,
            children: d.readOrEmpty(
              "user_missions.hub.reward_progress.win_back_quest_progress.claim",
            ),
          }),
        })
      : (0, je.jsx)(ne, {
          path: "userMissions.hub.reward_progress.completed",
          width: 11,
          height: 11,
          className: i,
          style: t,
        });
});
var gn = de(function ({ classNames: e }) {
    const { model: s } = Ga(),
      i = s.total.get(),
      t = s.quests.get();
    return (0, je.jsx)(je.Fragment, {
      children: V(t, ({ questNumber: s }, t) => {
        const o = { left: (s / i) * 100 + "%" };
        return (0, je.jsxs)(
          Ye.Fragment,
          {
            children: [
              (0, je.jsx)(pn, { index: t, questNumber: s, className: e?.questStatus, style: o }),
              (0, je.jsx)(cn, { index: t, className: e?.quest, style: o }),
            ],
          },
          `${t}_${s}`,
        );
      }),
    });
  }),
  fn = "WinBackProgress_bg_8a178cd6",
  xn = "WinBackProgress_7746c27",
  hn = "WinBackProgress_header_fddc8c5",
  bn = "WinBackProgress_title_ae6c0cf1",
  Cn = "WinBackProgress_text_9329bcf6",
  vn = "WinBackProgress_content_cf4c626a",
  Nn = "WinBackProgress_scroll_15d14186",
  yn = "WinBackProgress_scrollWrapper_b8ebdca5",
  In = "WinBackProgress_scrollWrapper__maskLeft_e282f4a5",
  jn = "WinBackProgress_progress_b2a3589c",
  kn = "WinBackProgress_progressBar_7d519953",
  Mn = "WinBackProgress_questStatus_5f3d0943",
  Rn = "WinBackProgress_quest_f3ea405e",
  En = "WinBackProgress_scrollBar_efbfbc78",
  wn = "WinBackProgress_mainReward_1460436e",
  Sn = j.resolve("intl");
var Pn = de(function () {
    const { model: e } = Ga(),
      { api: s } = M(),
      i = Z(),
      t = (0, Ye.useRef)(null),
      [o, a] = (0, Ye.useState)(!1),
      n = e.total.get(),
      l = e.current.get(),
      d = e.earned.get(),
      m = 160 * e.quests.get().length,
      u = j.resolve("strings"),
      _ = (0, Ye.useCallback)(() => {
        a(s.animationScroll.scrollPosition.get() > 0);
      }, [s]),
      p = O(() => {
        i.run(() => {
          const e = t.current,
            i = s.getWrapperSize();
          if (!e || !i || n <= 0) return;
          const o = e.offsetWidth - $(20);
          s.applyScroll(o * (l / n) - i / 2);
        });
      });
    return (
      (0, Ye.useEffect)(() => {
        const e = s.events.on("start", _),
          i = s.events.on("rest", _),
          t = s.events.on("resizeHandled", p);
        return () => {
          (e(), i(), t());
        };
      }, [s.events, _, p]),
      (0, Ye.useEffect)(() => {
        p();
      }, [p, l, n, m]),
      (0, je.jsxs)("div", {
        className: xn,
        children: [
          (0, je.jsx)("div", { className: fn }),
          (0, je.jsxs)("div", {
            className: hn,
            children: [
              (0, je.jsx)(c, {
                classMix: bn,
                isTruncationAvailable: !0,
                text: u
                  .readOrEmpty("user_missions.hub.reward_progress.win_back_quest_progress.title")
                  .replace(
                    "{{progress}}",
                    u
                      .readOrEmpty(
                        "user_missions.hub.reward_progress.win_back_quest_progress.progress",
                      )
                      .replace("{{current}}", Sn.formatNumber("integral", l))
                      .replace("{{total}}", Sn.formatNumber("integral", n)),
                  ),
              }),
              (0, je.jsx)(c, {
                classMix: Cn,
                isTruncationAvailable: !0,
                text: u.readOrEmpty(
                  "user_missions.hub.reward_progress.win_back_quest_progress.sub_title",
                ),
              }),
            ],
          }),
          (0, je.jsxs)("div", {
            className: vn,
            children: [
              (0, je.jsxs)("div", {
                className: Nn,
                onWheel: s.handleMouseWheel,
                children: [
                  (0, je.jsx)(L, {
                    classNames: { wrapper: r(yn, o && In) },
                    children: (0, je.jsxs)("div", {
                      ref: t,
                      className: jn,
                      style: { width: `${m}rem` },
                      children: [
                        (0, je.jsx)(ss, {
                          value: l,
                          size: "full",
                          maxValue: n,
                          className: kn,
                          children: (0, je.jsx)(Y, { initValue: l - d, initMaxValue: n }),
                        }),
                        (0, je.jsx)(gn, { classNames: { questStatus: Mn, quest: Rn } }),
                      ],
                    }),
                  }),
                  (0, je.jsx)(T, { classNames: { base: En } }),
                ],
              }),
              (0, je.jsx)("div", { className: wn, children: (0, je.jsx)(Za, {}) }),
            ],
          }),
        ],
      })
    );
  }),
  Bn = {
    rootId: j
      .resolve("aliases")
      .read((e) =>
        e.user_missions.hub.basicMissions.DailyMissionsSection.RewardProgressBlock("resId"),
      ),
    context: "model.winBackProgress",
  };
function On() {
  return (0, je.jsx)(Ha, { options: Bn, children: (0, je.jsx)(Pn, {}) });
}
var Tn = "RewardProgressBlock_bf1cc1f3";
var An = de(function () {
    const { model: e } = ha(),
      s = e.progressType.get();
    return (0, je.jsx)("div", {
      className: Tn,
      children: (() => {
        switch (s) {
          case ba.EpicQuest:
            return (0, je.jsx)(Fa, {});
          case ba.WinBack:
            return (0, je.jsx)(On, {});
          case ba.Disabled:
            return null;
          default:
            return (console.error(`Unreachable branch in progress type: ${s}`), null);
        }
      })(),
    });
  }),
  Ln = {
    rootId: j
      .resolve("aliases")
      .read((e) =>
        e.user_missions.hub.basicMissions.DailyMissionsSection.RewardProgressBlock("resId"),
      ),
  };
function Dn() {
  return (0, je.jsx)(xa, {
    options: Ln,
    children: (0, je.jsx)(f, { children: (0, je.jsx)(An, {}) }),
  });
}
var Wn = "DailyMissions_c4fedd54",
  Fn = "DailyMissions_title_6ad6e593",
  Hn = "DailyMissions_content_22c598b5",
  Gn = "DailyMissions_missionsBlock_778a9b79",
  Vn = "DailyMissions_rewardProgress_73a64666",
  qn = j.resolve("strings"),
  $n = de(function () {
    const { model: e } = dt(),
      s = e.dailyMissionsBlockStatus.get();
    return (0, je.jsxs)("div", {
      className: Wn,
      children: [
        s.isEnabled &&
          (0, je.jsx)("div", {
            className: Fn,
            children: qn.readOrEmpty("user_missions.hub.basic_missions.daily.title"),
          }),
        (0, je.jsxs)(re, {
          className: Hn,
          border: "contour",
          children: [
            (0, je.jsx)(Ci, { content: (0, je.jsx)(hr, {}), className: Gn, ...s }),
            (0, je.jsx)(Ci, {
              content: (0, je.jsx)(fa, {}),
              ...e.premiumDailyMissionsBlockStatus.get(),
              className: Gn,
            }),
            (0, je.jsx)(Ci, {
              content: (0, je.jsx)(Dn, {}),
              ...e.rewardProgressBlockStatus.get(),
              className: Vn,
            }),
          ],
        }),
      ],
    });
  }),
  zn = {
    rootId: j
      .resolve("aliases")
      .read((e) => e.user_missions.hub.basicMissions.DailyMissionsSection.MainView("resId")),
  };
function Un() {
  return (0, je.jsx)(ct, { options: zn, children: (0, je.jsx)($n, {}) });
}
var [Qn, Yn] = t()(
    ({ observableModel: e }) => ({
      ...e.primitives([
        "isDailySectionAvailable",
        "isWeeklySectionAvailable",
        "isPMSectionAvailable",
      ]),
    }),
    ce,
  ),
  Xn = "BasicMissions_1ecd0546",
  Kn = "BasicMissions_section_37456c06",
  Jn = "BasicMissions_rightCards_9fb1ec2c",
  Zn = j.resolve("aliases"),
  el = { rootId: Zn.read((e) => e.user_missions.hub.basicMissions.WeeklyMissions("resId")) },
  sl = { rootId: Zn.read((e) => e.user_missions.hub.basicMissions.PersonalMissions("resId")) },
  il = de(function () {
    const { model: e } = Yn();
    return (0, je.jsxs)("div", {
      className: Xn,
      children: [
        e.isDailySectionAvailable.get() &&
          (0, je.jsx)("div", { className: Kn, children: (0, je.jsx)(Un, {}) }),
        e.isWeeklySectionAvailable.get() &&
          (0, je.jsx)("div", {
            className: Kn,
            children: (0, je.jsxs)(re, {
              className: Jn,
              border: "contour",
              children: [
                (0, je.jsx)(us, {
                  options: el,
                  children: (0, je.jsx)(ui, { fullHeight: !e.isPMSectionAvailable.get() }),
                }),
                e.isPMSectionAvailable.get() &&
                  (0, je.jsx)(Ce, { options: sl, children: (0, je.jsx)(ms, {}) }),
              ],
            }),
          }),
      ],
    });
  }),
  tl = { rootId: R.aliases.user_missions.hub.basicMissions.MainView("resId") };
function ol() {
  return (0, je.jsx)(Qn, { options: tl, children: (0, je.jsx)(il, {}) });
}
export { ol as default };
