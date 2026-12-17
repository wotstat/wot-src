import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  $ as e,
  Ct as a,
  Dn as l,
  Jt as o,
  L as n,
  bt as i,
  et as t,
  ft as r,
  ln as c,
  mt as p,
  ot as m,
  pt as d,
  un as _,
  vt as u,
  yt as b,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { n as h, t as g } from "../../chunks/challenge_asset.js";
import { t as j } from "../../chunks/rewards.js";
var [f, x] = a()(
    ({ observableModel: s }) => ({ root: s.object(), bonuses: s.array("rewards") }),
    ({ externalModel: s }) => ({ openChallenge: s.createCallbackNoArgs("onClick") }),
  ),
  k = "App_image_95a6abe1",
  A = "App_a3d5dffb",
  N = "App_base__popup_a2438b5f",
  v = "App_wrapper_ffdbb6e9",
  C = "App_description_d7c3ebc2",
  w = "App_title_90c25d0c",
  y = "App_rewards_e7ebd125",
  D = "App_button_a92a5123",
  I = "App_close_654073f5",
  M = s(o(), 1),
  z = R.strings.user_missions.hub.challenge_missions.notification.mission_complete,
  L = u(function () {
    const { model: s, controls: a } = x(),
      { missionID: o, isPopUp: i, challengeID: u } = s.root.get(),
      b = h(
        g.notificationBackground,
        u,
        "medium",
        "userMissions.hub.challenge.mission_complete_challenge",
      ),
      f = s.bonuses.get(),
      L = c(f);
    return (0, M.jsxs)(n, {
      className: l(A, i && N),
      children: [
        (0, M.jsxs)("div", {
          className: v,
          children: [
            (0, M.jsx)("div", { className: k, style: { backgroundImage: `url(${b})` } }),
            (0, M.jsx)("div", {
              className: C,
              children: (0, M.jsx)(m, {
                params: { mission: o },
                text: z.title(),
                className: w,
                upgradeLegacy: !0,
              }),
            }),
            (0, M.jsx)("div", { className: y, children: (0, M.jsx)(j, { bonuses: L }) }),
            (0, M.jsx)(r, {
              className: D,
              size: d.small,
              onClick: a.openChallenge,
              theme: p.secondary,
              children: z.button(),
            }),
          ],
        }),
        i && (0, M.jsx)(e, { size: t.small, onClose: _, className: I }),
      ],
    });
  });
i((0, M.jsx)(f, { children: (0, M.jsx)(b, { children: (0, M.jsx)(L, {}) }) }));
