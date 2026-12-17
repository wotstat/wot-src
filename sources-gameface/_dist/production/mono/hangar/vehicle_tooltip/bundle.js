import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $n as s,
  An as t,
  Et as a,
  Fa as r,
  Ga as i,
  Ha as l,
  N as n,
  S as c,
  Tt as o,
  Ua as m,
  Xa as d,
  Xi as u,
  a as _,
  aa as p,
  an as h,
  ar as x,
  bn as v,
  c as g,
  cr as f,
  dr as j,
  ea as b,
  en as N,
  fi as y,
  fo as E,
  ga as w,
  gn as P,
  hi as C,
  hn as R,
  hr as O,
  in as T,
  jn as S,
  lr as k,
  o as B,
  pr as L,
  ro as X,
  rr as $,
  s as F,
  so as I,
  u as M,
  ur as G,
  vn as A,
  wn as z,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { a as D, d as V, f as H, r as W } from "../chunks/common.js";
import { r as U, t as K } from "../chunks/tankman_role.js";
var [Q, Z] = O("VehicleTooltipModelProvider")(({ observableModel: e }) => {
    const s = {
        ...e.primitives(["status", "stateLevel", "bpEntityValid"]),
        statistics: e.object("statistics"),
        earnings: e.object("earnings"),
        serviceRecords: e.object("serviceRecords"),
        numberOfCrystalEarned: e.arrayClone("earnings.numberOfCrystalEarned"),
        slots: e.arrayClone("statistics.slots"),
        mechanics: e.arrayClone("mechanics"),
      },
      t = L.primitive(() => s.statistics.get().elite),
      a = L.primitive(
        () =>
          (t() && "undefined" !== s.serviceRecords.get().prestigeType) ||
          s.serviceRecords.get().marksOfMastery > 0 ||
          s.serviceRecords.get().marksOnGun > 0 ||
          s.serviceRecords.get().battlesCount > 0,
      ),
      r = L.primitive(() => s.numberOfCrystalEarned.get()[0] ?? 0),
      i = L.primitive(() => s.numberOfCrystalEarned.get()[1] ?? 0),
      l = L.primitive(() => -1 !== s.earnings.get().bonusMultiplier),
      n = L.primitive(
        () =>
          s.earnings.get().bpActive &&
          s.earnings.get().maxBpScore > 0 &&
          s.status.get() !== W.unsuitableToQueue,
      ),
      c = L.primitive(() => p(s.mechanics.get(), (e) => e.priority >= 1));
    return {
      ...s,
      computes: {
        elite: t,
        serviceRecords: a,
        battlePoints: n,
        currentNumberOfCrystal: r,
        maxNumberOfCrystal: i,
        hasBonusMultiplier: l,
        hasSpecialMechanics: c,
      },
    };
  }, w),
  q = "INACTIVE",
  J = "ACTIVE",
  Y = "CANCELLED",
  ee = "critical",
  se = "info",
  te = { 1: 3, 2: 2, 3: 1, 4: 4 },
  ae = (e) => {
    switch (e) {
      case ee:
        return "#f31201";
      case se:
        return "#7ab300";
      default:
        return "#ee7000";
    }
  };
function re(e) {
  return "string" == typeof e && e in t;
}
var ie = {
    [t.lightTank]: "LT",
    [t.mediumTank]: "MT",
    [t.heavyTank]: "HT",
    [t.SPG]: "SPG",
    [t["AT-SPG"]]: "ATSPG",
  },
  le = "level",
  ne = "role",
  ce = "crewRoles",
  oe = "battles",
  me = "wins",
  de = "days",
  ue = "hours";
var _e = "Row_a52ddf2a",
  pe = "Row_title_6c4bc0c8",
  he = "Row_title__colon_6c475686",
  xe = e(C()),
  ve = $("Row", _e);
function ge({ className: e, title: t, params: a, children: r }) {
  const i = E.resolve("strings");
  return (0, xe.jsxs)(ve, {
    className: e,
    children: [
      void 0 !== t &&
        (0, xe.jsxs)(xe.Fragment, {
          children: [
            (0, xe.jsx)(s, { className: pe, path: `tooltips.vehicle.${t}`, params: a }),
            (0, xe.jsx)("div", {
              className: X(pe, he),
              children: i.readOrEmpty("common.common.colon"),
            }),
          ],
        }),
      r,
    ],
  });
}
var fe = "BattlePassPoints_row__battlePassPoints_4e755749",
  je = "BattlePassPoints_row__reward_4e755749",
  be = "BattlePassPoints_leftColumn_b241ec5",
  Ne = "BattlePassPoints_row_bfb51350",
  ye = "BattlePassPoints_property_c8f33cb7",
  Ee = "BattlePassPoints_property__limitReached_aee9a154",
  we = "BattlePassPoints_currency_28a36732",
  Pe = "BattlePassPoints_icon_bf5b9876",
  Ce = "BattlePassPoints_text_fe4f3086",
  Re = function ({
    title: e,
    value: s,
    currentBpScore: t = 0,
    limitReached: a = !1,
    reward: r = !1,
    battlePassPoints: i = !1,
  }) {
    const l = E.resolve("strings"),
      n = y(
        "hangar.carousel.cards.bp_points_bonus",
        "hangar.carousel.cards.bp_points_bonus_upscale",
      );
    return (0, xe.jsxs)(ge, {
      className: X(Ne, r && je, i && fe),
      children: [
        (0, xe.jsx)("div", {
          className: X(be),
          children: (0, xe.jsxs)(N, {
            type: "battlePassPointsBonus",
            size: T.small,
            classNames: { base: we },
            children: [
              t > 0 &&
                (0, xe.jsxs)(xe.Fragment, {
                  children: [
                    (0, xe.jsx)("div", { children: I.formatNumber("integral", t) }),
                    (0, xe.jsx)("div", {
                      className: ye,
                      children: l.readOrEmpty("common.common.slash"),
                    }),
                  ],
                }),
              void 0 !== s &&
                (0, xe.jsx)("div", {
                  className: X(ye, a && Ee),
                  children: I.formatNumber("integral", s),
                }),
              (0, xe.jsx)(x, { className: Pe, width: 24, height: 24, path: n }),
            ],
          }),
        }),
        (0, xe.jsx)("div", {
          className: Ce,
          children: l.readOrEmpty(`tooltips.vehicle.battlePass.${e}`),
        }),
      ],
    });
  },
  Oe = f(function () {
    const { model: e } = Z(),
      { maxBpScore: s, currentBpScore: t, bpReward: a } = e.earnings.get();
    return (0, xe.jsx)(xe.Fragment, {
      children:
        s > t
          ? (0, xe.jsxs)(xe.Fragment, {
              children: [
                (0, xe.jsx)(Re, {
                  currentBpScore: t,
                  title: "earningLimit",
                  value: s,
                  battlePassPoints: !0,
                }),
                (0, xe.jsx)(Re, { title: "reward", value: a, limitReached: !0 }),
              ],
            })
          : (0, xe.jsx)(Re, { title: "limitReached", reward: !0 }),
    });
  }),
  Te = "Bonds_row__bonds_34572d0b",
  Se = "Bonds_row__limitReached_34572d0b",
  ke = "Bonds_leftColumn_a37479d6",
  Be = "Bonds_row_eedc2ff2",
  Le = "Bonds_row__displayTimer_34572d0b",
  Xe = "Bonds_timerWrapper_520aac9d",
  $e = "Bonds_timer_49fb046e",
  Fe = "Bonds_currency_e32a6c4d",
  Ie = "Bonds_icon_4ddeb604",
  Me = "Bonds_property_57b4db27",
  Ge = "Bonds_property__limit_e8d508c6",
  Ae = "Bonds_property__earningProgress_1dc4f208",
  ze = "Bonds_text_dad80fb6",
  De = f(function () {
    const { model: e } = Z(),
      { crystalTimeout: s } = e.earnings.get(),
      t = e.computes.maxNumberOfCrystal() <= e.computes.currentNumberOfCrystal(),
      a = e.computes.currentNumberOfCrystal() <= 0,
      r = t && s,
      i = E.resolve("strings");
    return (0, xe.jsxs)(ge, {
      className: X(Be, r && Le, t ? Se : Te),
      children: [
        (0, xe.jsx)("div", {
          className: ke,
          children: (0, xe.jsx)(N, {
            reverse: !0,
            size: T.small,
            classNames: { base: Fe, icon: Ie },
            type: t ? "limitReachedCrystal" : h.crystal,
            children: r
              ? (0, xe.jsx)(n, { className: Xe, classNames: { icon: $e }, start: s })
              : (0, xe.jsxs)(xe.Fragment, {
                  children: [
                    (0, xe.jsx)("div", {
                      className: X(Me, Ge),
                      children: I.formatNumber("integral", e.computes.maxNumberOfCrystal()),
                    }),
                    (0, xe.jsx)("div", {
                      className: X(Me, !a && Ge),
                      children: i.readOrEmpty("common.common.slash"),
                    }),
                    (0, xe.jsx)("div", {
                      className: X(Me, !a && Ae),
                      children: I.formatNumber("integral", e.computes.currentNumberOfCrystal()),
                    }),
                  ],
                }),
          }),
        }),
        (0, xe.jsx)("div", {
          className: ze,
          children: i.readOrEmpty(
            "tooltips.vehicle.bonds." + ("" + (t ? "limitReached" : "earningLimit")),
          ),
        }),
      ],
    });
  }),
  Ve = {
    row__multiplier: "Earnings_row__multiplier_16fcb8c8",
    leftColumn: "Earnings_leftColumn_940b9a0e",
    earnings: "Earnings_96294922",
    row: "Earnings_row_850c7c9b",
    icon: "Earnings_icon_c10adc2c",
    currency: "Earnings_currency_61ac411b",
    text: "Earnings_text_a6c4a45b",
  },
  He = f(function () {
    const { model: e } = Z(),
      { xp: s } = e.earnings.get(),
      t = E.resolve("strings");
    return (0, xe.jsxs)(ge, {
      className: Ve.row,
      children: [
        (0, xe.jsx)("div", {
          className: Ve.leftColumn,
          children: (0, xe.jsx)(N, {
            reverse: !0,
            classNames: { base: Ve.currency, icon: Ve.icon },
            size: T.small,
            type: e.computes.elite() ? h.eliteXp : h.tankXP,
            children: (0, xe.jsx)("div", { children: I.formatNumber("integral", s) }),
          }),
        }),
        (0, xe.jsx)("div", { className: Ve.text, children: t.readOrEmpty("tooltips.vehicle.xp") }),
      ],
    });
  }),
  We = f(function () {
    const { model: e } = Z(),
      { bonusMultiplier: s } = e.earnings.get(),
      t = E.resolve("strings"),
      a = y("hangar.carousel.cards.bonus", "hangar.carousel.cards.bonus_upscale");
    return (0, xe.jsxs)(ge, {
      className: X(Ve.row, D(s) && Ve.row__multiplier),
      children: [
        (0, xe.jsx)("div", {
          className: Ve.leftColumn,
          children: (0, xe.jsxs)(N, {
            type: "bonus",
            size: T.small,
            classNames: { base: Ve.currency },
            children: [
              (0, xe.jsx)("div", { children: t.readOrEmpty("common.multiplierSmall") }),
              (0, xe.jsx)("div", { children: I.formatNumber("integral", s) }),
              (0, xe.jsx)(x, { path: a, className: Ve.icon, width: 24, height: 24 }),
            ],
          }),
        }),
        (0, xe.jsx)("div", {
          className: Ve.text,
          children: t.readOrEmpty("tooltips.vehicle.dailyXPFactor"),
        }),
      ],
    });
  }),
  Ue = "FreeXp_row__freeXP_6c82f0cf",
  Ke = "FreeXp_row__limitReached_6c82f0cf",
  Qe = "FreeXp_leftColumn_8a3724db",
  Ze = "FreeXp_row_47956847",
  qe = "FreeXp_currency_8c987984",
  Je = "FreeXp_icon_4d5fb17d",
  Ye = "FreeXp_text_fbce2f2f",
  es = f(function () {
    const { model: e } = Z(),
      { isFreeXpLimitReached: s } = e.earnings.get(),
      t = E.resolve("strings");
    return (0, xe.jsxs)(ge, {
      className: X(Ze, s ? Ke : Ue),
      children: [
        (0, xe.jsx)("div", {
          className: Qe,
          children: (0, xe.jsx)(N, {
            reverse: !0,
            size: T.small,
            classNames: { base: qe, icon: Je },
            type: h.freeXP,
          }),
        }),
        (0, xe.jsx)("div", {
          className: Ye,
          children: t.readOrEmpty(
            "tooltips.vehicleFreeXpReserve." + (s ? "limitReached" : "description"),
          ),
        }),
      ],
    });
  }),
  ss = $("Earnings", Ve.base),
  ts = f(function ({ className: e }) {
    const s = H()?.model,
      t = !s || s.isCrystalEarnEnabled.get(),
      a = !s || s.isDailyMultipliedXpEnabled.get(),
      r = !s || s.isFreeXpReserveEnabled.get(),
      { model: i } = Z(),
      { crystalEarning: l, freeXpReserve: n } = i.earnings.get(),
      c = E.resolve("strings");
    return (0, xe.jsxs)(ss, {
      className: e,
      children: [
        (0, xe.jsx)("div", {
          className: Ve.earnings,
          children: c.readOrEmpty("tooltips.tankCaruselTooltip.earnings.header"),
        }),
        a && i.computes.hasBonusMultiplier() && (0, xe.jsx)(We, {}),
        (0, xe.jsx)(He, {}),
        t && l && (0, xe.jsx)(De, {}),
        i.bpEntityValid.get() && i.computes.battlePoints() && (0, xe.jsx)(Oe, {}),
        r && n && (0, xe.jsx)(es, {}),
      ],
    });
  }),
  as = "Crew_2339425e",
  rs = "Crew_79af07ed",
  is = "Crew_icon_26258836",
  ls = "Crew_sign_a456f030",
  ns = f(function ({ className: e }) {
    const { model: s } = Z(),
      t = s.slots.get(),
      a = E.resolve("strings");
    return (0, xe.jsx)(ge, {
      title: ce,
      params: { count: t.length },
      className: X(as, e),
      children: b(t, (e) =>
        (0, xe.jsxs)(
          "div",
          {
            className: rs,
            children: [
              (0, xe.jsx)(K, { role: u(e.roles, 0), className: is }),
              e.roles.length > 1 &&
                (0, xe.jsx)("div", {
                  className: ls,
                  children: a.readOrEmpty("crew_perks.sign.plus"),
                }),
            ],
          },
          e.id,
        ),
      ),
    });
  }),
  cs = "Rent_leftColumn_a909b981",
  os = "Rent_rentValue_f91a4efd",
  ms = "Rent_text_94f0c0d7";
function ds({ rentPeriodLeft: e, rentType: s }) {
  const t = E.resolve("strings"),
    a = y("ui_kit.rental_counter.rent_x24x24", "ui_kit.rental_counter.rent_x48x48");
  return (0, xe.jsxs)(ge, {
    children: [
      (0, xe.jsxs)("div", {
        className: cs,
        children: [
          (0, xe.jsx)("div", { className: os, children: I.formatNumber("integral", Math.ceil(e)) }),
          (0, xe.jsx)(x, { path: a, width: 24, height: 24 }),
        ],
      }),
      (0, xe.jsx)("div", {
        className: ms,
        children: t.readOrEmpty(`tooltips.vehicle.rentLeft.${s}`),
      }),
    ],
  });
}
var us = f(function () {
    const { model: e } = Z(),
      { rentLeftTime: s, rentLeftBattles: t, rentLeftWins: a } = e.statistics.get(),
      r = (function (e) {
        const s = d(e);
        return i(s, m(1)) ? l(s, de) : l(s, ue);
      })(s);
    return s > 0
      ? (0, xe.jsx)(ds, { rentPeriodLeft: r.value, rentType: r.unit })
      : t > 0
        ? (0, xe.jsx)(ds, { rentPeriodLeft: t, rentType: oe })
        : a > 0
          ? (0, xe.jsx)(ds, { rentPeriodLeft: a, rentType: me })
          : null;
  }),
  _s = "Role_c276c189",
  ps = "Role_vehicleRoleIcon_a0c92760",
  hs = "Role_property_8f6d69d9",
  xs = f(function ({ className: e }) {
    const { model: s } = Z(),
      { type: t, role: r } = s.statistics.get(),
      i = E.resolve("strings");
    return (0, xe.jsxs)(ge, {
      className: X(_s, e),
      title: ne,
      children: [
        (0, xe.jsx)(o, { classNames: { icon: ps }, roleKey: v(r), size: a.x16x16 }),
        re(t) &&
          (0, xe.jsx)("div", {
            className: hs,
            children: i.readOrEmpty(`menu.roleExp.roleGroupName.role_${ie[t]}_${v(r)}`),
          }),
      ],
    });
  }),
  vs = E.resolve("strings"),
  gs = f(function ({ className: e }) {
    return (0, xe.jsx)(ge, {
      className: e,
      children: vs.readOrEmpty("tooltips.vehicle.telecomRentalsRenting"),
    });
  }),
  fs = {
    leftColumn: "TradeIn_leftColumn_e8d75ad6",
    tradeInIcon: "TradeIn_tradeInIcon_2cde5b72",
    text: "TradeIn_text_1e5d2ead",
  },
  js = E.resolve("strings"),
  bs = f(function ({ className: e }) {
    return (0, xe.jsxs)(ge, {
      className: X(fs.base, e),
      children: [
        (0, xe.jsx)("div", {
          className: fs.leftColumn,
          children: (0, xe.jsx)("div", { className: fs.tradeInIcon }),
        }),
        (0, xe.jsx)("div", {
          className: fs.text,
          children: js.readOrEmpty("tooltips.vehicle.trade"),
        }),
      ],
    });
  }),
  Ns = "WotPlus_wotPlus_c07472c2",
  ys = "WotPlus_wotPlus__timer_fb00f649",
  Es = f(function ({ className: e }) {
    const { model: t } = Z(),
      { wotPlusExpiryTime: a, wotPlusState: r } = t.earnings.get(),
      i = E.resolve("strings");
    return (0, xe.jsxs)(xe.Fragment, {
      children: [
        (0, xe.jsx)(ge, {
          className: e,
          children: (0, xe.jsx)("div", {
            className: Ns,
            children: i.readOrEmpty("tooltips.vehicle.wotPlusRenting.title"),
          }),
        }),
        r !== J &&
          (0, xe.jsx)(ge, {
            className: e,
            children: (() => {
              switch (r) {
                case Y:
                  return (0, xe.jsx)(s, {
                    upgradeLegacy: !0,
                    className: X(Ns, ys),
                    path: "tooltips.vehicle.wotPlusRenting.remainingTime",
                    params: { time: (0, xe.jsx)(g, { datetime: a, format: "ShortDateTime" }) },
                  });
                case q:
                  return (0, xe.jsx)("div", {
                    className: X(Ns, ys),
                    children: i.readOrEmpty("tooltips.vehicle.wotPlusRenting.inactive"),
                  });
                default:
                  return (console.error(`Unknown wotPlus state: ${r}`), null);
              }
            })(),
          }),
      ],
    });
  }),
  ws = "Header_name_154815cc",
  Ps = "Header_tier_e0bb96ee",
  Cs = "Header_level_d1428bec",
  Rs = "Header_tierText_ab47090b",
  Os = "Header_row_d4a891e5",
  Ts = $("Header"),
  Ss = f(function ({ className: e }) {
    const { model: t } = Z(),
      { wotPlus: a, telecomRent: i, tradeIn: l } = t.earnings.get(),
      { name: n, role: c, type: o, elite: m, level: d } = t.statistics.get(),
      u = v(c);
    return (0, xe.jsxs)(Ts, {
      className: e,
      children: [
        (0, xe.jsx)("div", { className: ws, children: n }),
        (0, xe.jsx)(ge, {
          className: Ps,
          title: le,
          children: (0, xe.jsx)(s, {
            className: Rs,
            path: `tooltips.tankCaruselTooltip.vehicleType.tier.${m ? "elite" : "normal"}.${r(o)}`,
            params: { tier: (0, xe.jsx)(S, { value: d, className: Cs }) },
          }),
        }),
        "without_role" !== u && u !== z.spg && (0, xe.jsx)(xs, { className: Os }),
        (0, xe.jsx)(ns, { className: Os }),
        a && (0, xe.jsx)(Es, { className: Os }),
        i && (0, xe.jsx)(gs, { className: Os }),
        l && (0, xe.jsx)(bs, {}),
        (0, xe.jsx)(us, {}),
      ],
    });
  }),
  ks = "EliteSystem_leftColumn_6aa7810f",
  Bs = "EliteSystem_c476a5a0",
  Ls = "EliteSystem_eliteSystem_5a135969",
  Xs = "EliteSystem_eliteSystem__prestige_2b06b89c",
  $s = "EliteSystem_values_c91f1a15",
  Fs = "EliteSystem_currency_4591b107",
  Is = "EliteSystem_icon_505ae9fd",
  Ms = "EliteSystem_slash_f65daa35",
  Gs = "EliteSystem_xp_4e0b1db9",
  As = "EliteSystem_progressBarBorder_45636892",
  zs = f(function ({ className: e }) {
    const s = E.resolve("strings"),
      { model: t } = Z(),
      {
        prestigeLevel: a,
        prestigeGrade: r,
        prestigeType: i,
        prestigeXp: l,
        prestigeXpNextLevel: n,
      } = t.serviceRecords.get(),
      o = i === B.prestige;
    return (0, xe.jsxs)(ge, {
      className: X(Bs, e),
      children: [
        (0, xe.jsx)("div", {
          className: ks,
          children: (0, xe.jsx)(_, { level: a, grade: r, type: i, size: F.xs }),
        }),
        (0, xe.jsxs)("div", {
          className: X(Ls, o && Xs),
          children: [
            (0, xe.jsxs)("div", {
              className: $s,
              children: [
                (0, xe.jsx)("div", {
                  children: s.readOrEmpty(
                    "tooltips.tankCaruselTooltip.serviceRecords." +
                      (o ? "prestigeEliteSystem" : "eliteSystem"),
                  ),
                }),
                !o &&
                  (0, xe.jsxs)(N, {
                    reverse: !0,
                    size: T.small,
                    type: h.tankXP,
                    classNames: { base: Fs, icon: Is },
                    children: [
                      (0, xe.jsx)("div", { children: I.formatNumber("integral", n) }),
                      (0, xe.jsx)("div", {
                        className: Ms,
                        children: s.readOrEmpty("common.common.slash"),
                      }),
                      (0, xe.jsx)("div", {
                        className: Gs,
                        children: I.formatNumber("integral", l),
                      }),
                    ],
                  }),
              ],
            }),
            !o &&
              (0, xe.jsx)(c, {
                value: l,
                size: "small",
                maxValue: n,
                classNames: { background: As },
              }),
          ],
        }),
      ],
    });
  }),
  Ds = {
    leftColumn: "ServiceRecords_leftColumn_c596dc1b",
    title: "ServiceRecords_title_40d609e8",
    eliteSystem: "ServiceRecords_eliteSystem_aeef0cfd",
    text: "ServiceRecords_text_e426fb24",
  },
  Vs = f(function () {
    const { model: e } = Z(),
      { marksOnGunPercentage: t, marksOnGun: a } = e.serviceRecords.get(),
      r = E.resolve("strings");
    return (0, xe.jsxs)(ge, {
      children: [
        (0, xe.jsxs)("div", {
          className: Ds.leftColumn,
          children: [
            (0, xe.jsx)(s, {
              upgradeLegacy: !0,
              path: "common.percentValue",
              params: { value: I.formatReal("woZeroDigits", Number(t)) },
            }),
            (0, xe.jsx)(x, { path: `library.marksOnGun.mark_${a}`, width: 24, height: 24 }),
          ],
        }),
        (0, xe.jsx)("div", {
          className: Ds.text,
          children: r.pluralOrEmpty("achievements.marksOnGun.count", a),
        }),
      ],
    });
  }),
  Hs = f(function () {
    const { model: e } = Z(),
      { marksOfMastery: t } = e.serviceRecords.get(),
      a = y(
        `tooltip.proficiency.class_icons_${te[t]}`,
        `tooltip.proficiency.class_icons_${te[t]}_upscale`,
      );
    return (0, xe.jsxs)(ge, {
      children: [
        (0, xe.jsx)("div", {
          className: Ds.leftColumn,
          children: (0, xe.jsx)(x, { path: a, width: 24, height: 24 }),
        }),
        (0, xe.jsx)(s, { className: Ds.text, path: `achievements.markOfMastery${te[t]}` }),
      ],
    });
  });
function Ws({ rate: e }) {
  const t = E.resolve("strings");
  return (0, xe.jsxs)(ge, {
    children: [
      (0, xe.jsx)(s, {
        upgradeLegacy: !0,
        className: Ds.leftColumn,
        path: "common.percentValue",
        params: { value: I.formatNumber("integral", Math.round(e)) },
      }),
      (0, xe.jsx)("div", { className: Ds.text, children: t.readOrEmpty("achievements.winRate") }),
    ],
  });
}
var Us,
  Ks,
  Qs = $("ServiceRecords", Ds.base),
  Zs = f(function ({ className: e }) {
    const { model: s } = Z(),
      {
        prestigeType: t,
        marksOfMastery: a,
        winsCount: r,
        battlesCount: i,
        marksOnGun: l,
      } = s.serviceRecords.get(),
      n = E.resolve("strings"),
      c = i > 0 ? (r / i) * 100 : 0;
    return (0, xe.jsxs)(Qs, {
      className: e,
      children: [
        (0, xe.jsx)("div", {
          className: Ds.title,
          children: n.readOrEmpty("tooltips.tankCaruselTooltip.serviceRecords.header"),
        }),
        s.computes.elite() && "undefined" !== t && (0, xe.jsx)(zs, { className: Ds.eliteSystem }),
        a > 0 && (0, xe.jsx)(Hs, {}),
        l > 0 && (0, xe.jsx)(Vs, {}),
        i > 0 && (0, xe.jsx)(Ws, { rate: c }),
      ],
    });
  }),
  qs = {
    gradient: "SpecialAbility_gradient_73f7ba6b",
    leftColumn: "SpecialAbility_leftColumn_7e97137f",
    rightColumn: "SpecialAbility_rightColumn_4229b20e",
    title: "SpecialAbility_title_10243315",
    icon: "SpecialAbility_icon_eed3b29c",
    text: "SpecialAbility_text_f255c0f5",
  },
  Js = $("SpecialAbility", qs.base),
  Ys = f(function ({ className: e }) {
    const { model: t } = Z(),
      a = t.mechanics.get(),
      r = E.resolve("strings"),
      i = (e) => (e === U.GOLD ? "special" : "common");
    return (0, xe.jsxs)(Js, {
      className: e,
      children: [
        (0, xe.jsx)("div", { className: qs.gradient }),
        b(a, (e, t) => {
          if (!(e.priority < 1))
            return (0, xe.jsxs)(
              ge,
              {
                children: [
                  (0, xe.jsx)("div", {
                    className: qs.leftColumn,
                    children: (0, xe.jsx)(x, {
                      path:
                        e.rank === U.GOLD
                          ? `vehicle_hub.mechanics.special.x48x48.${e.name}`
                          : `vehicle_hub.mechanics.x48x48.${e.name}`,
                      width: 48,
                      height: 48,
                      className: qs.icon,
                    }),
                  }),
                  (0, xe.jsxs)("div", {
                    className: qs.rightColumn,
                    children: [
                      (0, xe.jsx)("div", {
                        className: qs.title,
                        children: r.readOrEmpty(
                          `vehicle_hub.abilities.${i(e.rank)}.name.${e.name}`,
                        ),
                      }),
                      (0, xe.jsx)("div", {
                        className: qs.text,
                        children: (0, xe.jsx)(s, {
                          split: !0,
                          path: `vehicle_hub.abilities.${i(e.rank)}.shortDescription.${e.name}`,
                        }),
                      }),
                    ],
                  }),
                ],
              },
              t,
            );
        }),
      ],
    });
  }),
  et = "Tooltip_decorator_9aef02ef",
  st = "Tooltip_fdfde46e",
  tt = "Tooltip_base__elite_ae2bf179",
  at = "Tooltip_vehicleType_b877a704",
  rt = "Tooltip_vehicleType__elite_bb248964",
  it = "Tooltip_section_b726d2f2",
  lt = "Tooltip_section__header_c649b074",
  nt = "Tooltip_section__earnings_e52798af",
  ct = "Tooltip_status_29b423b3",
  ot = f(function ({ className: e }) {
    const { model: t } = Z(),
      { type: a } = t.statistics.get();
    return (0, xe.jsx)(M, {
      className: e,
      children: (0, xe.jsxs)(M.Decorator, {
        className: et,
        children: [
          re(a) &&
            (0, xe.jsx)(R, {
              type: a,
              premium: t.computes.elite(),
              size: P.x64x64,
              className: X(at, t.computes.elite() && rt),
            }),
          (0, xe.jsxs)("div", {
            className: X(st, t.computes.elite() && tt),
            children: [
              (0, xe.jsx)(Ss, { className: X(it, lt) }),
              t.computes.hasSpecialMechanics() && (0, xe.jsx)(Ys, { className: it }),
              (0, xe.jsx)(ts, { className: X(it, nt) }),
              t.computes.serviceRecords() && (0, xe.jsx)(Zs, { className: it }),
              (0, xe.jsx)(s, {
                upgradeLegacy: !0,
                style: { color: ae(t.stateLevel.get()) },
                className: ct,
                path: `tooltips.vehicleStatus.${t.status.get()}.header`,
                params: {
                  icon: (0, xe.jsx)(x, {
                    path: "library.premium_igr_small",
                    width: 26,
                    height: 16,
                  }),
                },
              }),
            ],
          }),
        ],
      }),
    });
  }),
  mt = E.resolve("aliases");
G(
  new j()
    .add(Q)
    .add(k)
    .addWithProps(
      V,
      ((Us = (e) => e.common.shared.DynamicEconomics("resId")),
      (Ks = mt),
      { options: { rootId: Ks.read(Us) } }),
    )
    .render((0, xe.jsx)(ot, {})),
);
