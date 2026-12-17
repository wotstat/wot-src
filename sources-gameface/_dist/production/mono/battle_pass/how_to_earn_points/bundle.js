import { r as e } from "../chunks/rolldown-runtime.js";
import {
  Ct as a,
  Er as n,
  Fr as t,
  Ht as l,
  In as s,
  Jn as i,
  Kn as o,
  Kt as c,
  Ln as _,
  Nt as d,
  Rr as r,
  Ut as m,
  Vt as b,
  Wt as p,
  Yn as u,
  Yr as T,
  Zn as g,
  _n as x,
  br as h,
  ci as v,
  cn as f,
  di as C,
  fn as j,
  gn as N,
  hr as E,
  in as I,
  oi as y,
  on as A,
  pn as L,
  rn as w,
  rr as P,
  sn as O,
  ur as B,
  wr as S,
  xr as k,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { h as M } from "../chunks/vendor.js";
import { t as F } from "../chunks/tank_name.js";
var G = e(v(), 1),
  D = (function (e) {
    return (
      (e[(e.REGULAR = 1)] = "REGULAR"),
      (e[(e.RANKED = 22)] = "RANKED"),
      (e[(e.BATTLE_ROYALE_SOLO = 29)] = "BATTLE_ROYALE_SOLO"),
      (e[(e.EPIC_BATTLE = 27)] = "EPIC_BATTLE"),
      (e[(e.COMP7 = 43)] = "COMP7"),
      (e[(e.COMP7_LIGHT = 49)] = "COMP7_LIGHT"),
      e
    );
  })({}),
  $ = (function (e) {
    return ((e[(e.LIMIT = 0)] = "LIMIT"), (e[(e.DAILY = 1)] = "DAILY"), e);
  })({}),
  [W, z] = x()(
    ({ observableModel: e }) => {
      const a = {
          root: e.object(),
          gameModes: e.array("gameModes"),
          selectedGameMode: E.box(D.REGULAR),
        },
        n = N(() => a.gameModes.get(), { equals: r }),
        t = N(() => k(n(), (e) => e.arenaBonusType === a.selectedGameMode.get()) || 0, {
          equals: r,
        }),
        l = N(() => h(n(), (e) => e.arenaBonusType === a.selectedGameMode.get()), { equals: r }),
        s = N((e) => h(n(), (a) => e === a.arenaBonusType), { equals: r });
      return {
        ...a,
        computes: { getItems: n, getSlide: s, activeIndex: t, activeGameModeInfo: l },
      };
    },
    ({ externalModel: e, model: a }) => {
      const n = B((e) => {
        a.selectedGameMode.set(e);
      });
      return {
        openWotPlus: e.createCallbackNoArgs("onWotPlusClick"),
        onGoToMissions: e.createCallbackNoArgs("onGoToMissions"),
        setSelectedGameMode: n,
      };
    },
  ),
  U = R.images.gui.maps.icons,
  Y = U.battleTypes.c_136x136,
  H = U.battleTypes.c_136x136,
  V = {
    [D.REGULAR]: { small: Y.random(), large: H.random() },
    [D.BATTLE_ROYALE_SOLO]: { small: Y.battle_royale(), large: H.battle_royale() },
    [D.EPIC_BATTLE]: { small: Y.epicbattle(), large: H.epicbattle() },
    [D.COMP7]: { small: Y.comp7(), large: H.comp7() },
    [D.COMP7_LIGHT]: { small: Y.comp7Light(), large: H.comp7Light() },
  },
  q = {
    [D.REGULAR]: { levelRange: [4, 11] },
    [D.RANKED]: { levelRange: [10] },
    [D.BATTLE_ROYALE_SOLO]: { levelRange: [1] },
    [D.EPIC_BATTLE]: { levelRange: [8] },
    [D.COMP7]: { levelRange: [10] },
    [D.COMP7_LIGHT]: { levelRange: [8] },
  },
  K = "Tab_c3955d2a",
  J = "Tab_asset_5cd5cc49",
  Z = "Tab_base__active_0",
  Q = "Tab_container_e3bc117d",
  X = "Tab_title_960e90b1",
  ee = "Tab_conditions_5d132c9",
  ae = u(),
  ne = C.resolve("strings"),
  te = "battle_pass.howToEarnPoints",
  le = function ({ gameMode: e, isActive: a }) {
    const n = e.arenaBonusType,
      { breakpoint: t } = i(),
      l = t.weight >= g.medium.weight,
      { large: s, small: o } = V[n],
      _ = q[n]?.levelRange ?? [],
      d =
        2 === _.length
          ? { startLevel: P(_[0]), endLevel: P(_[1]) }
          : { level: void 0 !== _[0] ? P(_[0]) : void 0 };
    return (0, ae.jsxs)("div", {
      className: y(K, a && Z),
      children: [
        (0, ae.jsx)("div", { className: J, style: { backgroundImage: `url(${l ? s : o})` } }),
        (0, ae.jsxs)("div", {
          className: Q,
          children: [
            (0, ae.jsx)("div", {
              className: X,
              children: ne.readOrEmpty(`${te}.battleTypeTitle.c_${n}`),
            }),
            (0, ae.jsx)("div", {
              className: ee,
              children: (0, ae.jsx)(c, {
                text: ne.readOrEmpty(`${te}.text.c_${n}`),
                upgradeLegacy: !0,
                params: d,
              }),
            }),
          ],
        }),
      ],
    });
  },
  se = {
    base: "CellContent_177ddb0a",
    additionalPoints: "CellContent_additionalPoints_5f0288bd",
    additionalPointsGlow: "CellContent_additionalPointsGlow_ee785ca8",
    additionalPointsDivider: "CellContent_additionalPointsDivider_739e6319",
    additionalPointsText: "CellContent_additionalPointsText_c401a44d",
    icon: "CellContent_icon_e330d96c",
    nationFlag: "CellContent_nationFlag_1e599ea1",
    nationFlag__ussr: "CellContent_nationFlag__ussr_a53ec45c",
    nationFlag__usa: "CellContent_nationFlag__usa_6d4f07d3",
    nationFlag__uk: "CellContent_nationFlag__uk_c56c878a",
    nationFlag__sweden: "CellContent_nationFlag__sweden_8c359e80",
    nationFlag__poland: "CellContent_nationFlag__poland_670bd31d",
    nationFlag__japan: "CellContent_nationFlag__japan_b4aac1d6",
    nationFlag__italy: "CellContent_nationFlag__italy_f23616cf",
    nationFlag__germany: "CellContent_nationFlag__germany_335c46bc",
    nationFlag__france: "CellContent_nationFlag__france_4f9745b1",
    nationFlag__czech: "CellContent_nationFlag__czech_20d72479",
    nationFlag__china: "CellContent_nationFlag__china_ab42d81b",
    level: "CellContent_level_da760857",
    name: "CellContent_name_43694647",
    fadeInWithScale: "CellContent_fadeInWithScale_da760857",
    slideUp: "CellContent_slideUp_da760857",
    blink: "CellContent_blink_da760857",
    scale: "CellContent_scale_da760857",
    rotate: "CellContent_rotate_da760857",
    windowIn: "CellContent_windowIn_da760857",
    fadeOut: "CellContent_fadeOut_da760857",
    fadeIn: "CellContent_fadeIn_da760857",
  },
  ie = ({ points: e, externalPoints: n, text: t, tableType: l, vehicleInfo: s }) => {
    const i = e > 0,
      c = n > 0,
      _ = Boolean(t),
      d = !i && !c,
      r = o({ vehicleTypeIconSize: a.x48x48 }, { extraLarge: { vehicleTypeIconSize: a.x64x64 } });
    if (d)
      return l !== Me.VEHICLES || _
        ? t
        : (0, ae.jsxs)(ae.Fragment, {
            children: [
              (0, ae.jsx)("div", {
                className: y(se.nationFlag, se[`nationFlag__${s.vehicleNation}`]),
              }),
              (0, ae.jsx)(F, {
                ...s,
                vehicleTypeIconSize: r.vehicleTypeIconSize,
                classNames: { level: se.level, name: se.name },
                isShortName: !0,
              }),
            ],
          });
    const m =
      c &&
      (0, ae.jsx)("div", {
        className: se.additionalPoints,
        children: i
          ? (0, ae.jsxs)(ae.Fragment, {
              children: [
                (0, ae.jsx)("div", { className: se.additionalPointsGlow }),
                (0, ae.jsx)("div", { className: se.additionalPointsDivider, children: "/" }),
                (0, ae.jsx)("div", { className: se.additionalPointsText, children: e + n }),
              ],
            })
          : (0, ae.jsx)("div", { className: se.additionalPointsText, children: `+ ${n}` }),
      });
    return (0, ae.jsxs)("div", {
      className: y(se.base, se[`base__${l}`]),
      children: [
        i && (0, ae.jsx)("div", { className: se.points, children: e }),
        m,
        (c || !i) && (0, ae.jsx)("div", { className: se.icon }),
      ],
    });
  },
  oe = {
    base: "Table_9c955553",
    base__battle_royal: "Table_base__battle_royal_ef69bf65",
    column: "Table_column_6acd9a5",
    cell: "Table_cell_4af15b7a",
    cell__content: "Table_cell__content_e5e43a36",
    cell__text: "Table_cell__text_4b942dd9",
    cell__truncated: "Table_cell__truncated_4ce15390",
    cell__inFirstRow: "Table_cell__inFirstRow_234e5f51",
    cell__column_0: "Table_cell__column_0_7c85074c",
    rowDivider: "Table_rowDivider_93df077b",
    fadeInWithScale: "Table_fadeInWithScale_ef69bf65",
    slideUp: "Table_slideUp_ef69bf65",
    blink: "Table_blink_ef69bf65",
    scale: "Table_scale_ef69bf65",
    rotate: "Table_rotate_ef69bf65",
    windowIn: "Table_windowIn_ef69bf65",
    fadeOut: "Table_fadeOut_ef69bf65",
    fadeIn: "Table_fadeIn_ef69bf65",
  },
  ce = ({ tableRows: e, tableType: a, shouldEnableTruncate: t = !1 }) => {
    const l = o({ isSmallScreen: !0 }, { medium: { isSmallScreen: !1 } }),
      s = S(e, 0)?.cell;
    if (!s) return null;
    const i = n(s, (a, t) => n(e, (e) => e.cell?.[t])),
      c = R.strings.settings.LANGUAGE_CODE();
    return (0, ae.jsx)("div", {
      className: y(oe.base, oe[`base__${a}`]),
      children: n(i, (e, s) =>
        (0, ae.jsx)(
          "div",
          {
            className: oe.column,
            children: n(e, (n, i) => {
              if (!n) return null;
              const { text: o, points: _, externalPoints: d, vehicleInfo: r } = n.value,
                m = Boolean(o),
                p = m && 0 === _ && 0 === d,
                u = t && l.isSmallScreen && p,
                T = 0 === i,
                g = i === e.length - 1,
                x = y(
                  oe.cell,
                  m && oe.cell__text,
                  T ? oe.cell__inFirstRow : oe.cell__content,
                  oe[`cell__column_${s}`],
                  u && oe.cell__truncated,
                );
              return (0, ae.jsxs)(
                G.Fragment,
                {
                  children: [
                    u
                      ? (0, ae.jsx)(b, {
                          text: o,
                          className: x,
                          tooltipParams: { body: o },
                          lang: c,
                        })
                      : (0, ae.jsx)("div", {
                          className: x,
                          lang: c,
                          children: (0, ae.jsx)(ie, {
                            points: _,
                            externalPoints: d,
                            text: o,
                            tableType: a,
                            vehicleInfo: r,
                          }),
                        }),
                    !g && (0, ae.jsx)("div", { className: oe.rowDivider }),
                  ],
                },
                `cell_${i}_${a}`,
              );
            }),
          },
          `column_${s}_${a}`,
        ),
      ),
    });
  },
  _e = "WotPlusBanner_4f7164a3",
  de = "WotPlusBanner_text_35aa0162",
  re = "WotPlusBanner_link_2fb44a00",
  me = C.resolve("strings"),
  be = M(() => {
    const { controls: e } = z(),
      a = me.readOrEmpty("battle_pass.howToEarnPoints.plusBanner.link"),
      n = o({ imageSize: 52 }, { large: { imageSize: 64 } });
    return (0, ae.jsxs)("div", {
      className: _e,
      children: [
        (0, ae.jsx)(d, {
          path: "battlePass.how_to_earn_points.plus_logo",
          width: n.imageSize,
          height: n.imageSize,
        }),
        (0, ae.jsxs)("div", {
          className: de,
          children: [
            (0, ae.jsx)(c, {
              text: me.readOrEmpty("battle_pass.howToEarnPoints.plusBanner.line1"),
              params: {
                link: (0, ae.jsx)("a", { className: re, onClick: e.openWotPlus, children: a }),
              },
              upgradeLegacy: !0,
            }),
            me.readOrEmpty("battle_pass.howToEarnPoints.plusBanner.line2"),
          ],
        }),
      ],
    });
  }),
  pe = "TabContent_tables_6de11214",
  ue = "TabContent_e5b5facf",
  Te = "TabContent_base__battleRoyal_7bbb6e2f",
  ge = "TabContent_conditions_6de11214",
  xe = "TabContent_title_38082bc8",
  he = C.resolve("strings"),
  ve = M(function () {
    const { model: e } = z(),
      { isWotPlusShown: a } = e.root.get(),
      { battleRoyaleCondtions: n } = e.computes.activeGameModeInfo();
    return (0, ae.jsxs)("div", {
      className: y(ue, Te),
      children: [
        (0, ae.jsxs)("div", {
          className: pe,
          children: [
            (0, ae.jsxs)("div", {
              className: ge,
              children: [
                (0, ae.jsx)("div", {
                  className: xe,
                  children: he.readOrEmpty("battle_pass.howToEarnPoints.battleRoyal.solo"),
                }),
                (0, ae.jsx)(ce, { tableRows: n.solo, tableType: Me.BATTLE_ROYAL }),
              ],
            }),
            (0, ae.jsxs)("div", {
              className: ge,
              children: [
                (0, ae.jsx)("div", {
                  className: xe,
                  children: he.readOrEmpty("battle_pass.howToEarnPoints.battleRoyal.platoon"),
                }),
                (0, ae.jsx)(ce, { tableRows: n.squad, tableType: Me.BATTLE_ROYAL }),
              ],
            }),
          ],
        }),
        a && (0, ae.jsx)(be, {}),
      ],
    });
  }),
  fe = R.strings.battle_pass.howToEarnPoints.card,
  Ce = R.images.gui.maps.icons.battlePass,
  je = {
    [$.LIMIT]: {
      title: fe.limitPoints.title(),
      text: fe.limitPoints.text(),
      image: Ce.how_to_earn_points.limit(),
    },
    [$.DAILY]: {
      title: fe.daily.title(),
      text: fe.daily.text(),
      linkText: fe.daily.linkText(),
      image: Ce.how_to_earn_points.daily(),
    },
  },
  Ne = {
    base: "Card_8b9276",
    description: "Card_description_60408b2f",
    text: "Card_text_c006a64b",
    image: "Card_image_c20b5a1",
    cardTitle: "Card_cardTitle_426a6860",
    linkButton: "Card_linkButton_e48299f6",
    fadeInWithScale: "Card_fadeInWithScale_f4c22d1c",
    slideUp: "Card_slideUp_f4c22d1c",
    blink: "Card_blink_f4c22d1c",
    scale: "Card_scale_f4c22d1c",
    rotate: "Card_rotate_f4c22d1c",
    windowIn: "Card_windowIn_f4c22d1c",
    fadeOut: "Card_fadeOut_f4c22d1c",
    fadeIn: "Card_fadeIn_f4c22d1c",
  },
  Ee = ({ card: e }) => {
    const { controls: a } = z(),
      n = je[e],
      t = o(
        { buttonSize: A.extraSmall },
        { large: { buttonSize: A.small }, extraLarge: { buttonSize: A.medium } },
      );
    return (0, ae.jsxs)("div", {
      className: Ne.base,
      children: [
        n?.image &&
          (0, ae.jsx)("div", {
            className: y(Ne.image, Ne[`image__${e}`]),
            style: { backgroundImage: `url(${n?.image})` },
          }),
        (0, ae.jsxs)("div", {
          className: Ne.description,
          children: [
            (0, ae.jsx)("div", { className: Ne.cardTitle, children: je[e].title }),
            (0, ae.jsx)("div", { className: Ne.text, children: n?.text }),
            "linkText" in n &&
              n?.linkText &&
              (0, ae.jsx)(I, {
                onClick: a.onGoToMissions,
                size: t.buttonSize,
                theme: O.secondary,
                className: Ne.linkButton,
                children: n?.linkText,
              }),
          ],
        }),
      ],
    });
  },
  Ie = "DefaultTab_63c3b559",
  ye = "DefaultTab_conditions__hasVehiclesTable_af1a115f",
  Ae = "DefaultTab_conditions_e2f32c0d",
  Le = "DefaultTab_vehicles_c9db3cba",
  Re = "DefaultTab_wotPlusBanner_74c26ec6",
  we = "DefaultTab_wotPlusBanner__hasVehicles_a5409707",
  Pe = "DefaultTab_title_1d604cc7",
  Oe = "DefaultTab_cards_c1bfc92c",
  Be = C.resolve("strings"),
  Se = "battle_pass.howToEarnPoints",
  ke = M(function () {
    const { model: e } = z(),
      { isWotPlusShown: a } = e.root.get(),
      { cards: t, conditions: l, vehicles: s } = e.computes.activeGameModeInfo(),
      i = s.length > 0,
      o = t.length > 0;
    return (0, ae.jsxs)("div", {
      className: Ie,
      children: [
        (0, ae.jsxs)("div", {
          className: y(Ae, i && ye),
          children: [
            (0, ae.jsx)("div", { className: Pe, children: Be.readOrEmpty(`${Se}.conditions`) }),
            (0, ae.jsx)(ce, { tableRows: l, tableType: Me.CONDITIONS, shouldEnableTruncate: i }),
            a && (0, ae.jsx)("div", { className: y(Re, i && we), children: (0, ae.jsx)(be, {}) }),
          ],
        }),
        i &&
          (0, ae.jsxs)("div", {
            className: Le,
            children: [
              (0, ae.jsx)("div", { className: Pe, children: Be.readOrEmpty(`${Se}.vehicles`) }),
              (0, ae.jsx)(ce, { tableRows: s, tableType: Me.VEHICLES, shouldEnableTruncate: !0 }),
            ],
          }),
        o &&
          (0, ae.jsx)("div", {
            className: Oe,
            children: n(t, (e, a) => (0, ae.jsx)(Ee, { card: e }, `card-${a}`)),
          }),
      ],
    });
  }),
  Me = { CONDITIONS: "conditions", VEHICLES: "vehicles", BATTLE_ROYAL: "battle_royal" },
  Fe = M(function () {
    const { model: e } = z(),
      { arenaBonusType: a } = e.computes.activeGameModeInfo();
    return a !== D.BATTLE_ROYALE_SOLO ? (0, ae.jsx)(ke, {}) : (0, ae.jsx)(ve, {});
  }),
  Ge = "App_28aad4f9",
  De = "App_animationMain_355bda5d",
  $e = "App_animationBg_1dccac61",
  We = "App_mainBg_4662d711",
  ze = "App_dimBg_e8187a2a",
  Ue = "App_content_ffc5f1c8",
  Ye = "App_close_fbc86043",
  He = "App_titleContainer_ef2e4d7b",
  Ve = "App_title_b6b0162",
  qe = "App_description_79d7b229",
  Ke = "App_tabs_b46e68d",
  Je = "App_tabBase_8445bc2d",
  Ze = "App_tabBase__active_c7ebc4ed",
  Qe = "App_tabBorderImage_abbc895d",
  Xe = "App_tabBorderImage__active_f5aee4bf",
  ea = "App_tabBorderImage__hover_bd175ff0",
  aa = "App_tabBackground_3445b93d",
  na = "App_tabBackground__active_8643ea94",
  ta = "App_tabBackground__hover_498f3901",
  la = "App_tabContent_a32e480",
  sa = "App_contentTab_22347cf",
  ia = C.resolve("strings"),
  oa = "battle_pass.howToEarnPoints",
  ca = M(function () {
    const e = (0, G.useRef)(!1),
      [a, i] = (0, G.useState)(null),
      { model: o, controls: d } = z(),
      r = o.computes.getItems(),
      b = o.selectedGameMode.get(),
      u = o.computes.activeIndex();
    return (
      s(),
      (0, G.useEffect)(() => {
        const a = (a) => {
          (a.code !== t.ARROW_LEFT && a.code !== t.ARROW_RIGHT) || (e.current = !1);
        };
        return (window.addEventListener("keyup", a), () => window.removeEventListener("keyup", a));
      }, []),
      _(t.ARROW_LEFT, () => {
        e.current ||
          ((e.current = !0), 0 !== u && d.setSelectedGameMode(S(r, u - 1)?.arenaBonusType || 1));
      }),
      _(t.ARROW_RIGHT, () => {
        e.current ||
          ((e.current = !0),
          u !== r.length - 1 && d.setSelectedGameMode(S(r, u + 1)?.arenaBonusType || 1));
      }),
      (0, ae.jsxs)("div", {
        className: Ge,
        children: [
          (0, ae.jsx)("div", { className: $e }),
          (0, ae.jsxs)("div", {
            className: De,
            children: [
              (0, ae.jsx)("div", {
                className: We,
                children: (0, ae.jsx)("div", { className: ze }),
              }),
              (0, ae.jsx)(f, { className: Ye, onClose: T.close }),
              (0, ae.jsxs)("div", {
                className: Ue,
                children: [
                  (0, ae.jsxs)("div", {
                    className: He,
                    children: [
                      (0, ae.jsx)("div", {
                        className: Ve,
                        children: ia.readOrEmpty(`${oa}.title`),
                      }),
                      (0, ae.jsx)("div", {
                        className: qe,
                        children: (0, ae.jsx)(c, { text: ia.readOrEmpty(`${oa}.description`) }),
                      }),
                    ],
                  }),
                  (0, ae.jsxs)(l, {
                    size: m.large,
                    theme: p.custom,
                    active: b,
                    onActiveChange: d.setSelectedGameMode,
                    children: [
                      (0, ae.jsx)("div", {
                        className: Ke,
                        children: n(r, (e) => {
                          const n = b === e.arenaBonusType,
                            t = a === e.arenaBonusType && !n,
                            s = {
                              base: y(Je, n && Ze),
                              background: y(aa, n && na, t && ta),
                              borderImage: y(Qe, n && Xe, t && ea),
                              content: la,
                            };
                          return (0, ae.jsx)(
                            l.Tab,
                            {
                              tabId: e.arenaBonusType,
                              classNames: s,
                              onMouseEnter: () => i(e.arenaBonusType),
                              onMouseLeave: () => i(null),
                              children: (0, ae.jsx)(le, {
                                gameMode: e,
                                isActive: b === e.arenaBonusType,
                              }),
                            },
                            e.arenaBonusType,
                          );
                        }),
                      }),
                      (0, ae.jsx)(l.Content, {
                        children: () =>
                          (0, ae.jsx)("div", { className: sa, children: (0, ae.jsx)(Fe, {}) }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  });
j(
  new L()
    .add(w)
    .addWithProps(W, {})
    .render((0, ae.jsx)(ca, {})),
);
