import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  D as s,
  E as a,
  Gt as i,
  Ht as t,
  Kt as n,
  Q as o,
  V as r,
  W as d,
  Z as c,
  cn as l,
  dn as m,
  kt as _,
  m as p,
  o as g,
  q as x,
  qt as j,
  un as u,
  xt as v,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { a as h } from "../../chunks/vendor.js";
import { n as N } from "../../chunks/helpers.js";
import { t as C } from "../../chunks/quest_separator.js";
var [b, f] = o()(({ observableModel: e }) => {
    const s = {
        ...e.primitives([
          "campaignId",
          "operationId",
          "missionId",
          "title",
          "icon",
          "vehicleIcon",
          "missionState",
          "warningMessage",
          "totalVehiclesForQuest",
          "completedInVehicles",
        ]),
        andConditions: e.array("andConditions"),
        orConditions: e.array("orConditions"),
        rewards: e.array("rewards"),
      },
      a = c(() => s.campaignId.get() >= 3),
      o = c(() => t(s.andConditions.get(), n), { equals: i }),
      r = c(() => t(s.orConditions.get(), n), { equals: i }),
      d = c(() => t(s.rewards.get(), n), { equals: i });
    return {
      ...s,
      computes: { isNewCampaign: a, getAndConditions: o, getOrConditions: r, getRewards: d },
    };
  }, j),
  w = e(u(), 1),
  y = "Conditions_4cd33658",
  I = "Conditions_condition_38d930eb",
  k = "Conditions_conditionIcon_bc567c07",
  F = "Conditions_textBlock_b7206a3a",
  O = "Conditions_conditionText_ca1596ea",
  $ = "Conditions_or_a461a02b",
  E = v();
function T({ conditions: e, isOrConditions: s }) {
  return (0, E.jsx)("div", {
    className: y,
    children: e.map(({ icon: a, text: i }, t) =>
      (0, E.jsxs)(
        w.Fragment,
        {
          children: [
            (0, E.jsxs)("div", {
              className: I,
              children: [
                (0, E.jsx)(d, { className: k, src: a }),
                (0, E.jsx)("div", {
                  className: F,
                  children: i
                    .split("\n")
                    .map((e) =>
                      (0, E.jsx)(r, { className: O, text: e, upgradeLegacy: !0, split: !0 }, e),
                    ),
                }),
              ],
            }),
            s && t !== e.length - 1 && (0, E.jsx)(C, { className: $ }),
          ],
        },
        `${t}_${i}`,
      ),
    ),
  });
}
var R = "Rewards_133d6676",
  q = "Rewards_reward_37bfce6e",
  H = "Rewards_lock_aac08787",
  V = "Rewards_rewardItem__locked_854387f7",
  L = h(function () {
    const { model: e } = f();
    return (0, E.jsx)("div", {
      className: R,
      children: e.computes
        .getRewards()
        .map((e, i) =>
          (0, E.jsxs)(
            "div",
            {
              className: q,
              children: [
                e.isLocked && (0, E.jsx)("div", { className: H }),
                (0, E.jsx)(
                  p,
                  {
                    className: l(e.isLocked && V),
                    name: e.name,
                    size: s.Small,
                    value: e.value,
                    valueType: a(e.name),
                    image: N(e),
                  },
                  `${e.name}-${i}`,
                ),
              ],
            },
            `${e.name}-${i}`,
          ),
        ),
    });
  }),
  M = "Content_vehicle__completed_7ddc57c3",
  S = "Content_e5bbb355",
  Q = "Content_icon_7cba4289",
  A = "Content_title_af74ceb1",
  D = "Content_completed_f0e4ff90",
  U = "Content_completedHeader_13d60db5",
  z = "Content_completedIcon_70917801",
  B = "Content_completedTitle_359f897d",
  G = "Content_completedMessage_4a1d508e",
  K = "Content_conditionsHeader_45c8de10",
  P = "Content_conditionsTitle_7130eaea",
  W = "Content_conditions_9af6a89e",
  Z = "Content_vehicles_190316b7",
  J = "Content_vehicle_7bb86a42",
  X = m.resolve("strings"),
  Y = h(function () {
    const { model: e } = f(),
      s = e.campaignId.get(),
      a = e.missionState.get(),
      i = e.totalVehiclesForQuest.get(),
      t = e.completedInVehicles.get();
    return (0, E.jsxs)("div", {
      className: S,
      children: [
        (0, E.jsx)("div", { className: Q, style: { backgroundImage: `url(${e.icon.get()})` } }),
        (0, E.jsx)("div", { className: A, children: e.title.get() }),
        "complete" === a
          ? (0, E.jsxs)("div", {
              className: D,
              children: [
                (0, E.jsxs)("div", {
                  className: U,
                  children: [
                    (0, E.jsx)("div", { className: z }),
                    (0, E.jsx)("div", {
                      className: B,
                      children: X.readOrEmpty(
                        "personal_missions_30.tooltip.umg.conditions.title.complete",
                      ),
                    }),
                  ],
                }),
                (0, E.jsx)(r, {
                  className: G,
                  text: X.readOrEmpty(
                    `personal_missions_30.tooltip.umg.conditions.allComplete.c_${s}`,
                  ),
                  params: { seriesName: e.title.get() },
                  upgradeLegacy: !0,
                }),
              ],
            })
          : (0, E.jsxs)(E.Fragment, {
              children: [
                !e.computes.isNewCampaign() &&
                  (0, E.jsx)("div", {
                    className: K,
                    children: (0, E.jsx)("div", {
                      className: P,
                      children:
                        "active" === a
                          ? X.readOrEmpty(
                              "personal_missions_30.tooltip.umg.conditions.title.active",
                            )
                          : X.readOrEmpty(
                              "personal_missions_30.tooltip.umg.conditions.title.improve",
                            ),
                    }),
                  }),
                (0, E.jsxs)("div", {
                  className: W,
                  children: [
                    (0, E.jsx)(T, { conditions: e.computes.getOrConditions(), isOrConditions: !0 }),
                    (0, E.jsx)(T, { conditions: e.computes.getAndConditions() }),
                    i > 1 &&
                      (0, E.jsx)("div", {
                        className: Z,
                        children: _(i, (e) =>
                          (0, E.jsx)(
                            "div",
                            {
                              className: J,
                              children: e < t && (0, E.jsx)("div", { className: l(J, M) }),
                            },
                            e,
                          ),
                        ),
                      }),
                  ],
                }),
                (0, E.jsx)(L, {}),
              ],
            }),
      ],
    });
  }),
  ee = "Footer_1a3a6ef2",
  se = "Footer_base__warning_703d8ea1",
  ae = "Footer_line_ababbfe3",
  ie = "Footer_warning_251815cd",
  te = "Footer_warningIcon_dd3a1acb",
  ne = "Footer_warningText_fe7e2424",
  oe = "Footer_caption_8fd60e2f",
  re = "Footer_flag_d1c54678",
  de = "Footer_status_4e68aa27",
  ce = m.resolve("strings"),
  le = h(function () {
    const { model: e } = f(),
      s = e.missionState.get();
    return "complete" === s
      ? null
      : "wrongVehicle" === s
        ? (0, E.jsxs)("div", {
            className: l(ee, se),
            children: [
              (0, E.jsx)("div", { className: ae }),
              (0, E.jsxs)("div", {
                className: ie,
                children: [
                  (0, E.jsx)("div", { className: te }),
                  (0, E.jsx)("div", {
                    className: ne,
                    children: ce.readOrEmpty(
                      "personal_missions_30.tooltip.umg.footer.warning.title",
                    ),
                  }),
                ],
              }),
              (0, E.jsx)("div", {
                className: oe,
                children: ce.readOrEmpty("personal_missions_30.tooltip.umg.footer.warning.body"),
              }),
            ],
          })
        : (0, E.jsxs)("div", {
            className: ee,
            children: [
              (0, E.jsx)("div", { className: ae }),
              (0, E.jsx)("div", { className: re }),
              (0, E.jsx)("div", {
                className: de,
                children: ce.readOrEmpty(`personal_missions_30.tooltip.umg.footer.${s}`),
              }),
            ],
          });
  }),
  me = "Header_overlay_c7c1d9a8",
  _e = "Header_be52b4f8",
  pe = "Header_title_7b20d2b6",
  ge = m.resolve("strings"),
  xe = h(function () {
    const { model: e } = f(),
      s = e.operationId.get();
    return (0, E.jsxs)("div", {
      className: _e,
      style: {
        backgroundImage: `url(R.images.gui.maps.icons.personal_missions_30.tooltips.umg.bg.c_${s})`,
      },
      children: [
        (0, E.jsx)("div", { className: me }),
        (0, E.jsx)(r, {
          className: pe,
          text: ge.readOrEmpty("personal_missions.operationTitle.title"),
          params: { title: ge.readOrEmpty(`personal_missions.operations.title${s}`) },
          upgradeLegacy: !0,
        }),
      ],
    });
  }),
  je = "UmgTooltip_b6709ae6",
  ue = function () {
    return (0, E.jsx)(g, {
      "data-name": "UmgPersonalMissionsTooltip",
      children: (0, E.jsx)(g.Decorator, {
        children: (0, E.jsxs)("div", {
          className: je,
          children: [(0, E.jsx)(xe, {}), (0, E.jsx)(Y, {}), (0, E.jsx)(le, {})],
        }),
      }),
    });
  };
x((0, E.jsx)(b, { children: (0, E.jsx)(ue, {}) }));
