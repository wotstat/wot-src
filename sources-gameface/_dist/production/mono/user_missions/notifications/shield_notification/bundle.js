import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  $ as e,
  Ct as a,
  Dn as l,
  Jt as t,
  L as n,
  bt as o,
  et as i,
  ft as c,
  mt as p,
  ot as r,
  pt as m,
  un as d,
  vt as _,
  yt as h,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import {
  n as b,
  r as g,
  t as u,
} from "../../chunks/challenge_asset.js";
var [j, x] = a()(
    ({ observableModel: s }) => ({ root: s.object() }),
    ({ externalModel: s }) => ({ openChallenge: s.createCallbackNoArgs("onClick") }),
  ),
  A = "App_image_95a6abe1",
  f = "App_32d4293d",
  N = "App_base__popup_a2438b5f",
  k = "App_wrapper_ffdbb6e9",
  v = "App_description_879346b9",
  y = "App_title_3185c7d",
  C = "App_attempts_271a108",
  w = "App_icon_5d3c1dab",
  D = "App_text_533ed64b",
  I = "App_button_55edc998",
  L = "App_close_654073f5",
  M = s(t(), 1),
  z = R.strings.user_missions.hub.challenge_missions.notification.shield,
  $ = _(function () {
    const { model: s, controls: a } = x(),
      { attempts: t, missionID: o, isPopUp: _, challengeID: h } = s.root.get(),
      j = b(u.notificationBackground, h, "small", "userMissions.hub.challenge.shield_challenge");
    return (0, M.jsxs)(n, {
      className: l(f, _ && N),
      children: [
        (0, M.jsxs)("div", {
          className: k,
          children: [
            (0, M.jsx)("div", { className: A, style: { backgroundImage: `url(${j})` } }),
            (0, M.jsxs)("div", {
              className: v,
              children: [
                (0, M.jsxs)("div", {
                  className: C,
                  children: [t, (0, M.jsx)("span", { className: w, style: g(h, "active", 32) })],
                }),
                (0, M.jsx)(r, { text: z.title(), className: y, upgradeLegacy: !0 }),
                (0, M.jsx)(r, {
                  params: { mission: o },
                  text: z.text(),
                  className: D,
                  upgradeLegacy: !0,
                }),
              ],
            }),
            (0, M.jsx)(c, {
              className: I,
              size: m.small,
              onClick: a.openChallenge,
              theme: p.secondary,
              children: z.button(),
            }),
          ],
        }),
        _ && (0, M.jsx)(e, { size: i.small, onClose: d, className: L }),
      ],
    });
  });
o((0, M.jsx)(j, { children: (0, M.jsx)(h, { children: (0, M.jsx)($, {}) }) }));
