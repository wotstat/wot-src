import { r as e } from "./rolldown-runtime.js";
import {
  Br as a,
  Er as s,
  Fn as n,
  Kn as t,
  R as i,
  Rr as l,
  Sr as o,
  Xr as _,
  Yn as c,
  _n as r,
  _t as d,
  ci as m,
  di as b,
  dn as k,
  gn as u,
  gt as v,
  in as p,
  ln as f,
  oi as h,
  on as S,
  pt as w,
  sn as g,
  xt as I,
  yt as N,
} from "./lib.js";
import "./global.js";
import { h as x } from "./vendor.js";
import { n as j, t as P } from "./constants.js";
var T = e(m(), 1),
  V = e(k(), 1),
  y = {
    root: "/hangar",
    battlePass: {
      chapterChoice: "/battlePass/chapterChoice",
      progression: "/battlePass/progression",
      postProgression: "/battlePass/postProgression",
      intro: "/battlePass/intro",
      buyPass: "/battlePass/buyPass",
      buyPassRewards: "/battlePass/buyPassRewards",
      buyLevels: "/battlePass/buyLevels",
      buyLevelsRewards: "/battlePass/buyLevelsRewards",
      holidayFinal: "/battlePass/holidayFinal",
      tankmenScreen: "/battlePass/tankmenScreen",
    },
  },
  [O, C] = r()(
    ({ observableModel: e }) => {
      const n = { tankmenList: e.array("tankmen") };
      return { computes: { getTankmenList: u(() => s(n.tankmenList.get(), a), { equals: l }) } };
    },
    ({ externalModel: e }) => ({
      showShop: e.createCallback((e) => ({ tankmanGroupName: e }), "showShop"),
    }),
  ),
  L = (function (e) {
    return (
      (e.RECEIVED = "received"),
      (e.PROGRESSION = "progression"),
      (e.IN_SHOP = "inShop"),
      (e.NOT_FULL = "notFull"),
      (e.UNAVAILABLE = "unavailable"),
      e
    );
  })({}),
  D = {
    base: "Details_f71cbec7",
    base__received: "Details_base__received_cc86090a",
    button: "Details_button_7162adb1",
    label: "Details_label_53b1bce8",
    label__received: "Details_label__received_672e99c5",
    fadeInWithScale: "Details_fadeInWithScale_43c92208",
    slideUp: "Details_slideUp_43c92208",
    blink: "Details_blink_43c92208",
    scale: "Details_scale_43c92208",
    rotate: "Details_rotate_43c92208",
    windowIn: "Details_windowIn_43c92208",
    fadeOut: "Details_fadeOut_43c92208",
    fadeIn: "Details_fadeIn_43c92208",
  },
  E = c(),
  $ = b.resolve("strings"),
  U = x(({ tankman: e, className: a }) => {
    const { controls: s } = C(),
      {
        state: n,
        progressionLevel: i,
        count: l,
        availableCount: o,
        groupName: _,
        chapterID: c,
      } = e,
      r = I(),
      d = t({ buttonSize: S.extraSmall }, { large: { buttonSize: S.small } }),
      m = $.readOrEmpty(`battle_pass.tankmenVoiceover.${n}`),
      b = h(D.label, D[`label__${n}`]),
      k = (() => {
        switch (n) {
          case L.PROGRESSION:
            return (0, E.jsx)(f, { classMix: b, text: m, binding: { progressionLevel: i } });
          case L.NOT_FULL:
            return (0, E.jsx)(f, {
              classMix: b,
              text: m,
              binding: { availableCount: o, count: l },
            });
          default:
            return (0, E.jsx)("span", { className: b, children: m });
        }
      })(),
      u = (() => {
        switch (n) {
          case L.PROGRESSION:
            return {
              label: $.readOrEmpty("battle_pass.tankmenVoiceover.chapterButton"),
              handler: () => r.push(y.battlePass.progression, { chapterID: c }),
            };
          case L.IN_SHOP:
          case L.NOT_FULL:
            return {
              label: $.readOrEmpty("battle_pass.tankmenVoiceover.shopButton"),
              handler: () => s.showShop(_),
            };
          default:
            return null;
        }
      })();
    return (0, E.jsxs)("div", {
      className: h(D.base, D[`base__${n}`], a),
      children: [
        k,
        u &&
          (0, E.jsx)(p, {
            onClick: u.handler,
            className: D.button,
            theme: g.secondary,
            size: d.buttonSize,
            children: u.label,
          }),
      ],
    });
  }),
  W = {
    base: "Skills_12e25c21",
    skill: "Skills_skill_8dd2237b",
    skill__specificPerk: "Skills_skill__specificPerk_9fedba",
    tooltip: "Skills_tooltip_313e3831",
    zeroIcon: "Skills_zeroIcon_907fac9b",
    icon: "Skills_icon_f9b466d4",
    icon__new_skill: "Skills_icon__new_skill_dfb9653d",
    divider: "Skills_divider_693bc0a8",
    fadeInWithScale: "Skills_fadeInWithScale_2c9d324a",
    slideUp: "Skills_slideUp_2c9d324a",
    blink: "Skills_blink_2c9d324a",
    scale: "Skills_scale_2c9d324a",
    rotate: "Skills_rotate_2c9d324a",
    windowIn: "Skills_windowIn_2c9d324a",
    fadeOut: "Skills_fadeOut_2c9d324a",
    fadeIn: "Skills_fadeIn_2c9d324a",
  },
  z = b.resolve("images"),
  A = ({ skills: e, className: a }) => {
    const n = o(e, (e) => e.isZero);
    return (0, E.jsx)("div", {
      className: h(W.base, a),
      children: s(e, (e, a) => {
        const { name: s, isZero: t } = e,
          l = s !== P,
          o = a === n && !l;
        return (0, E.jsxs)(
          T.Fragment,
          {
            children: [
              (0, E.jsx)(i, {
                contentId: R.views.mono.battle_pass.tooltips.crew_member_skill("resId"),
                args: { name: s, isZero: t, hasZeroPerk: void 0 !== n },
                children: (0, E.jsxs)("div", {
                  className: h(W.skill, l && W.skill__specificPerk),
                  children: [
                    t && !l && (0, E.jsx)("div", { className: W.zeroIcon }),
                    (0, E.jsx)("div", {
                      className: h(W.icon, W[`icon__${s}`]),
                      style: {
                        backgroundImage: `url(${z.readOrEmpty(`battlePass.tankman.new_perks.icon_perk_${s}`)})`,
                      },
                    }),
                  ],
                }),
              }),
              o && (0, E.jsx)("div", { className: W.divider }),
            ],
          },
          `${e.name}_${a}`,
        );
      }),
    });
  },
  B = {
    base: "Voice_cd68eca5",
    icon: "Voice_icon_a4c0c739",
    icon__speaker: "Voice_icon__speaker_96c5b33",
    icon__wave0: "Voice_icon__wave0_86731afb",
    base__animate: "Voice_base__animate_d1a20ef1",
    wave0: "Voice_wave0_d1a20ef1",
    icon__wave1: "Voice_icon__wave1_a21172b8",
    wave1: "Voice_wave1_d1a20ef1",
    icon__wave2: "Voice_icon__wave2_8dd59152",
    wave2: "Voice_wave2_d1a20ef1",
    label: "Voice_label_5b3d7cf5",
    base__hover: "Voice_base__hover_d1a20ef1",
    fadeInWithScale: "Voice_fadeInWithScale_d1a20ef1",
    slideUp: "Voice_slideUp_d1a20ef1",
    blink: "Voice_blink_d1a20ef1",
    scale: "Voice_scale_d1a20ef1",
    rotate: "Voice_rotate_d1a20ef1",
    windowIn: "Voice_windowIn_d1a20ef1",
    fadeOut: "Voice_fadeOut_d1a20ef1",
    fadeIn: "Voice_fadeIn_d1a20ef1",
  },
  F = b.resolve("strings"),
  M = (() => {
    const e = Math.ceil(j / 800);
    return { duration: 800, iterationCount: e, totalDuration: 800 * e };
  })(),
  H = ({ isHovered: e, isPlayingSound: a, className: s }) =>
    (0, E.jsxs)("div", {
      className: h(B.base, e && B.base__hover, a && B.base__animate, s),
      style: {
        "--animation-duration": `${M.duration}ms`,
        "--animation-iteration-count": M.iterationCount,
      },
      children: [
        (0, E.jsx)("div", { className: h(B.icon, B.icon__speaker) }),
        Array.from({ length: 3 }, (e, a) =>
          (0, E.jsx)("div", { className: h(B.icon, B[`icon__wave${a}`]) }, `wave${a}`),
        ),
        (0, E.jsx)("div", {
          className: B.label,
          children: F.readOrEmpty("battle_pass.tankmenVoiceover.listen"),
        }),
      ],
    }),
  G = {
    base: "Tankman_90661404",
    base__hover: "Tankman_base__hover_ca952550",
    base__active: "Tankman_base__active_9fe4dd8e",
    base__disabled: "Tankman_base__disabled_9be07c52",
    interactiveContainer: "Tankman_interactiveContainer_8be6d5d0",
    base__muted: "Tankman_base__muted_ca952550",
    image: "Tankman_image_683b2f2a",
    content: "Tankman_content_a12559ff",
    voice: "Tankman_voice_a253f649",
    skills: "Tankman_skills_771bfa6a",
    name: "Tankman_name_eb347b56",
    fadeInWithScale: "Tankman_fadeInWithScale_ca952550",
    slideUp: "Tankman_slideUp_ca952550",
    blink: "Tankman_blink_ca952550",
    scale: "Tankman_scale_ca952550",
    rotate: "Tankman_rotate_ca952550",
    windowIn: "Tankman_windowIn_ca952550",
    fadeOut: "Tankman_fadeOut_ca952550",
    fadeIn: "Tankman_fadeIn_ca952550",
  },
  Z = b.resolve("images"),
  q = ({ tankman: e, activeTankman: a, setActiveTankman: s }) => {
    const { groupName: n, fullName: t, hasVoiceover: i, skills: l } = e,
      o = Boolean(a) && a !== n,
      [c, r] = (0, T.useState)(!1),
      [d, m] = (0, T.useState)(!1),
      [b, k] = (0, T.useState)(!1);
    return (
      (0, T.useEffect)(() => {
        d && !o && i && (r(!0), _.sound(R.sounds.bp_highlight()));
      }, [o, d, i]),
      (0, E.jsxs)("div", {
        className: h(
          G.base,
          o && G.base__disabled,
          b && G.base__active,
          c && G.base__hover,
          !i && G.base__muted,
        ),
        children: [
          (0, E.jsx)("div", {
            className: G.interactiveContainer,
            onClick: () => {
              b ||
                o ||
                !i ||
                (s(n),
                k(!0),
                _.sound(R.sounds.play()),
                _.sound(n),
                setTimeout(() => {
                  (k(!1), s(""));
                }, j));
            },
            onMouseEnter: () => {
              !o && i ? (r(!0), _.sound(R.sounds.bp_highlight())) : m(!0);
            },
            onMouseLeave: () => {
              (r(!1), m(!1));
            },
            children: i && (0, E.jsx)(H, { className: G.voice, isHovered: c, isPlayingSound: b }),
          }),
          (0, E.jsx)("div", {
            className: G.image,
            style: {
              backgroundImage: `url(${Z.readOrEmpty(`battlePass.tankman.persons.commander_${n}`)})`,
            },
          }),
          (0, E.jsxs)("div", {
            className: G.content,
            children: [
              l.length > 0 && (0, E.jsx)(A, { className: G.skills, skills: l }),
              (0, E.jsx)("span", { className: G.name, children: t }),
              (0, E.jsx)(U, { className: G.details, tankman: e }),
            ],
          }),
        ],
      })
    );
  },
  K = "Content_bd627888",
  X = "Content_scrollWrapper_722ae7d9",
  Y = "Content_scrollWrapper__hasScroll_24bcd139",
  J = "Content_scrollContent_bc619017",
  Q = "Content_scrollBar_66a66791",
  ee = x(({ className: e }) => {
    const {
        model: { computes: a },
      } = C(),
      s = a.getTankmenList(),
      [n, t] = (0, T.useState)(""),
      { api: i } = N(),
      [l, o] = (0, T.useState)(!1),
      _ = (0, T.useCallback)(() => {
        const [e, a] = i.getBounds();
        o(e !== a);
      }, [i]);
    return (
      (0, T.useEffect)(
        () => (
          i.events.on("resizeHandled", _),
          () => {
            i.events.off("resizeHandled", _);
          }
        ),
        [i.events, _],
      ),
      (0, E.jsxs)("div", {
        className: (0, V.default)(K, e),
        children: [
          (0, E.jsx)(v, {
            classNames: { wrapper: (0, V.default)(X, l && Y), content: J },
            children: s.map((e, a) =>
              (0, E.jsx)(q, { tankman: e, activeTankman: n, setActiveTankman: t }, `tankman-${a}`),
            ),
          }),
          (0, E.jsx)(d, { classNames: { base: Q } }),
        ],
      })
    );
  }),
  ae = "App_7603ab20",
  se = "App_content_927ebd71",
  ne = () => (
    n(I().goBack),
    (0, E.jsx)("div", {
      className: ae,
      children: (0, E.jsx)(w, { children: (0, E.jsx)(ee, { className: se }) }),
    })
  ),
  te = () =>
    (0, E.jsx)(O, {
      options: { rootId: R.aliases.battle_pass.TankmenScreen("resId") },
      children: (0, E.jsx)(ne, {}),
    });
export { y as n, te as t };
