import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  $ as e,
  Ct as a,
  Dn as l,
  Jt as n,
  L as c,
  bt as o,
  et as t,
  ft as r,
  ln as i,
  mt as p,
  ot as m,
  pt as d,
  un as _,
  vt as h,
  yt as b,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { n as g, t as u } from "../../chunks/challenge_asset.js";
import { t as j } from "../../chunks/rewards.js";
var [x, f] = a()(
    ({ observableModel: s }) => ({ root: s.object(), bonuses: s.array("rewards") }),
    ({ externalModel: s }) => ({ openChallenge: s.createCallbackNoArgs("onClick") }),
  ),
  N = "App_image_95a6abe1",
  A = "App_9e9b93b",
  k = "App_base__popup_a2438b5f",
  v = "App_wrapper_ffdbb6e9",
  y = "App_acceptIconContainer_ce6da395",
  C = "App_acceptIcon_d6166213",
  w = "App_description_3d77568a",
  I = "App_title_b04670be",
  M = "App_rewards_573bd253",
  L = "App_button_cec9cac4",
  z = "App_close_654073f5",
  D = s(n(), 1),
  $ = R.strings.user_missions.hub.challenge_missions.notification.challenge_complete,
  B = h(function () {
    const { model: s, controls: a } = f(),
      { challengeName: n, anyMissionsLeft: o, isPopUp: h, challengeID: b } = s.root.get(),
      x = g(u.notificationBackground, b, "large", "userMissions.hub.challenge.challenge_complete"),
      B = s.bonuses.get(),
      J = i(B);
    return (0, D.jsxs)(c, {
      className: l(A, h && k),
      children: [
        (0, D.jsxs)("div", {
          className: v,
          children: [
            (0, D.jsx)("div", { className: N, style: { backgroundImage: `url(${x})` } }),
            (0, D.jsxs)("div", {
              className: w,
              children: [
                (0, D.jsx)(m, {
                  params: { challengeName: n },
                  text: $.title(),
                  className: I,
                  upgradeLegacy: !0,
                }),
                (0, D.jsx)("div", { className: y, children: (0, D.jsx)("div", { className: C }) }),
              ],
            }),
            (0, D.jsx)("div", { className: M, children: (0, D.jsx)(j, { bonuses: J }) }),
            (0, D.jsx)(r, {
              className: L,
              size: d.small,
              onClick: a.openChallenge,
              theme: o ? p.primary : p.secondary,
              children: o ? $.button() : $.affirmative(),
            }),
          ],
        }),
        h && (0, D.jsx)(e, { size: t.small, onClose: _, className: z }),
      ],
    });
  });
o((0, D.jsx)(x, { children: (0, D.jsx)(b, { children: (0, D.jsx)(B, {}) }) }));
