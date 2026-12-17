import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  Bt as s,
  C as a,
  Dt as t,
  Et as c,
  Ft as r,
  Gt as n,
  H as i,
  Ht as o,
  Kt as l,
  M as m,
  Ot as d,
  Pt as u,
  Qt as _,
  R as p,
  V as y,
  b as h,
  kt as g,
  pt as b,
  s as x,
  z as v,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { r as f, t as j } from "../../chunks/resources.js";
import { t as w } from "../../chunks/getRewardImage.js";
import { t as N } from "../../chunks/tank_name.js";
import { i as C, s as k, t as L } from "../../chunks/statistics.js";
import { t as $ } from "../../chunks/vehicle_info.js";
var A = {
    texts: {
      multiplier: "common.rewards.multiplier",
      vehicle: "statisticsRewards.tooltips.category.vehicle",
      name: "statisticsRewards.tooltips.category.name",
      nameCount: "statisticsRewards.tooltips.category.nameCount",
      style3D: "statisticsRewards.tooltips.category.style3D",
      label: "statisticsRewards.tooltips.category.label",
      vehicleCompensation: "statisticsRewards.tooltips.category.vehicleCompensation",
      styleCompensation: "statisticsRewards.tooltips.category.styleCompensation",
      attachment: "statisticsRewards.tooltips.category.attachment",
    },
  },
  I = {
    dynamicTexts: {
      category: "statisticsRewards.label",
      compensationCount: "common.rewards.count",
      hiddenRewardsCount: "statisticsRewards.tooltips.category.hiddenRewardsCount",
    },
  },
  [S, T] = i()(({ observableModel: e }) => {
    const s = {
        root: e.object(),
        ...e.primitives(["bonusesCategory", "eventName", "compensatedCount"]),
        bonuses: e.arrayClone("bonuses.items"),
      },
      a = y(() => f(A, s.eventName.get()), { equals: u }),
      t = y(() => j(I, s.eventName.get()), { equals: u }),
      c = y(() => s.bonuses.get(), { equals: u });
    return { ...s, computes: { bonuses: c, resources: a, dynamicResources: t } };
  }, r),
  D = (e, s) => {
    switch (e) {
      case k.Style3D:
        return s.style3D;
      case k.Vehicles:
        return s.vehicle;
      case k.Attachment:
        return s.attachment;
      default:
        return s.name;
    }
  },
  B = (e, s) => g(e, Math.max(0, e.length - s), c(e)),
  E = {
    base: "AttachmentRarity_da893673",
    icoWrapper: "AttachmentRarity_icoWrapper_f4b68af1",
    ico: "AttachmentRarity_ico_f4c561ab",
    text: "AttachmentRarity_text_df05f94a",
    base__rare: "AttachmentRarity_base__rare_43c6f01c",
    base__epic: "AttachmentRarity_base__epic_43c6f01c",
    base__legendary: "AttachmentRarity_base__legendary_43c6f01c",
    fadeIn: "AttachmentRarity_fadeIn_43c6f01c",
  },
  M = e(b(), 1);
function q({ rarity: e }) {
  const s = _.resolve("strings");
  return (0, M.jsxs)("div", {
    className: n(E.base, E[`base__${e}`]),
    children: [
      (0, M.jsx)("div", {
        className: E.icoWrapper,
        children: (0, M.jsx)("div", {
          className: E.ico,
          style: {
            backgroundImage: `url(${R.images.gui.maps.icons.customization.rarity.sign.s20x20.$dyn(e)})`,
          },
        }),
      }),
      (0, M.jsx)("div", {
        className: E.text,
        children: s.readOrEmpty(`vehicle_customization.customization.rarity.${e}`),
      }),
    ],
  });
}
var z = "List_3e9032c6",
  V = "List_row_49ca88d5",
  W = "List_compensation_92fa1e98",
  G = "List_compensation__big_90932e64",
  H = "List_count_7de0112",
  O = "List_name_d724db8b",
  F = "List_vehicleType_7f88ba1e",
  K = p(function () {
    const { model: e } = T(),
      { texts: s } = e.computes.resources(),
      { dynamicTexts: c } = e.computes.dynamicResources(),
      r = e.bonusesCategory.get(),
      i = e.compensatedCount.get(),
      o = e.computes.bonuses();
    return (0, M.jsxs)("div", {
      className: z,
      children: [
        t(o, (t, c) => {
          const { vehicle: r, label: n, count: i } = t,
            o = r && {
              label: r.vehicleName,
              level: r.vehicleLvl,
              type: r.vehicleType,
              isElite: r.isElite,
            };
          return (0, M.jsx)(
            a,
            {
              className: V,
              text: D(e.bonusesCategory.get(), s),
              upgradeLegacy: !0,
              params: {
                num: c + 1,
                name: (0, M.jsx)(a, {
                  text: s.label,
                  upgradeLegacy: !0,
                  params: { label: n },
                  className: O,
                }),
                label: t.label,
                vehicle: o ? (0, M.jsx)(N, { reward: o, className: O }) : "",
                vehicleInfo: r ? (0, M.jsx)($, { ...r, classNames: { base: O, type: F } }) : "",
                count:
                  i > 1
                    ? (0, M.jsx)(a, {
                        text: s.nameCount,
                        upgradeLegacy: !0,
                        params: { count: i },
                        className: H,
                      })
                    : "",
                rarity: (0, M.jsx)(q, { rarity: t.icon }),
              },
            },
            c,
          );
        }),
        Boolean(i) &&
          (0, M.jsx)(a, {
            className: n(W, o.length && G),
            text: r === k.Vehicles ? s.vehicleCompensation : s.styleCompensation,
            upgradeLegacy: !0,
            params: {
              count: (0, M.jsx)(a, {
                text: c.compensationCount.plural("count", i),
                upgradeLegacy: !0,
                params: { count: String(i) },
              }),
            },
          }),
      ],
    });
  }),
  P = e(l(), 1),
  Q = "Skills_b058d2b1",
  J = "Skills_skill_8ccace3c";
function U({ skills: e = [], className: s = "" }) {
  return (0, M.jsx)("div", {
    className: n(Q, s),
    children: e.map((e, s) =>
      (0, M.jsx)(
        "div",
        {
          className: J,
          style: { backgroundImage: `url('R.images.gui.maps.icons.tankmen.skills.medium.${e}')` },
        },
        `${e}_${s}`,
      ),
    ),
  });
}
var X = {
    base: "Reward_6c767796",
    icon: "Reward_icon_bb33f955",
    overlay: "Reward_overlay_ee910109",
    count: "Reward_count_5f359e54",
    description: "Reward_description_82ad0f86",
    name: "Reward_name_da85350e",
    skills: "Reward_skills_b1d62052",
    fadeIn: "Reward_fadeIn_21f091ec",
  },
  Y = p(function ({ reward: e, className: s }) {
    const { model: a } = T(),
      c = a.bonusesCategory.get(),
      { texts: r } = a.computes.resources(),
      { count: i, label: l, overlayType: d, name: u, icon: _, tankman: p, value: y } = e,
      g = { name: u, icon: _, value: y };
    return (0, M.jsxs)("div", {
      className: n(X.base, s),
      children: [
        (0, M.jsxs)("div", {
          className: X.icon,
          style: { backgroundImage: `url(${w(g, m.Small)})` },
          children: [
            i > 1 &&
              (0, M.jsx)("div", { className: X.count, children: h(r.multiplier, { count: i }) }),
            Boolean(d) &&
              (0, M.jsx)("div", {
                className: n(X.overlay, X[`overlay__${m.Small}`]),
                style: {
                  backgroundImage: `url(R.images.gui.maps.icons.quests.bonuses.${m.Small}.${d}_overlay)`,
                },
              }),
          ],
        }),
        (0, M.jsxs)("div", {
          className: X.description,
          children: [
            (0, M.jsx)("div", { className: X.name, children: o(l) }),
            c === k.CrewMember &&
              (0, M.jsx)(U, { skills: t(p.skills, (e) => e), className: X.skills }),
          ],
        }),
      ],
    });
  }),
  Z = "Rewards_e3c609b4",
  ee = "Rewards_reward_e4f396cf",
  se = "Rewards_reward__last_8dfd597c",
  ae = "Rewards_rewardsLeft_12966701",
  te = p(function () {
    const { model: e } = T(),
      { dynamicTexts: c } = e.computes.dynamicResources(),
      r = e.computes.bonuses(),
      i = s("rem").height,
      [o, l] = (0, P.useState)(r),
      [m, u] = (0, P.useState)(0);
    return (
      (0, P.useEffect)(() => {
        const e = Math.floor((i - 100) / 60);
        if (r.length > e) {
          const s = [...g(r, 0, e - 1)],
            a = [...B(r, r.length - e)],
            t = d(a, (e, s) => e + s.count, 0);
          (l(s), u(t));
        }
      }, [r, i]),
      (0, M.jsxs)("div", {
        className: Z,
        children: [
          t(o, (e, s) =>
            (0, M.jsx)(Y, { reward: e, className: n(ee, s === o.length - 1 && se) }, s),
          ),
          m > 0 &&
            (0, M.jsx)("div", {
              className: ae,
              children: (0, M.jsx)(a, {
                text: c.hiddenRewardsCount.plural("hiddenRewardsCount", m),
                upgradeLegacy: !0,
                params: { count: m },
              }),
            }),
        ],
      })
    );
  }),
  ce = "Content_15fab6f0",
  re = p(function () {
    const { model: e } = T(),
      s = e.bonusesCategory.get();
    return (0, M.jsx)("div", {
      className: ce,
      children: L.includes(s) ? (0, M.jsx)(K, {}) : (0, M.jsx)(te, {}),
    });
  }),
  ne = "App_4978ff0e",
  ie = "App_title_ec55c661",
  oe = [k.CrewBook, k.Guide, k.Brochure],
  le = p(function () {
    const { model: e } = T(),
      { dynamicTexts: s } = e.computes.dynamicResources(),
      a = e.bonusesCategory.get(),
      t = s.category.dyn(
        ((e) => {
          const s = C(e);
          return oe.includes(e) ? `${s}_tooltip` : s;
        })(a),
      );
    return (0, M.jsxs)("div", {
      className: ne,
      children: [(0, M.jsx)("div", { className: ie, children: t }), (0, M.jsx)(re, {})],
    });
  });
v(
  (0, M.jsx)(S, {
    children: (0, M.jsx)(x, {
      children: (0, M.jsx)(x.Decorator, { children: (0, M.jsx)(le, {}) }),
    }),
  }),
);
