import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  $ as e,
  Ct as a,
  Dn as l,
  Jt as n,
  L as o,
  bt as t,
  et as c,
  ft as i,
  mt as r,
  ot as p,
  pt as m,
  un as d,
  vt as h,
  yt as _,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { n as g, t as u } from "../../chunks/challenge_asset.js";
var [b, j] = a()(
    ({ observableModel: s }) => ({ root: s.object() }),
    ({ externalModel: s }) => ({ openChallenge: s.createCallbackNoArgs("onClick") }),
  ),
  f = "App_image_95a6abe1",
  x = "App_32d4293d",
  k = "App_base__popup_a2438b5f",
  A = "App_wrapper_ffdbb6e9",
  N = "App_description_1dcdd2b2",
  C = "App_title_8c05c489",
  v = "App_button_111c82e",
  y = "App_close_654073f5",
  w = s(n(), 1),
  M = R.strings.user_missions.hub.challenge_missions.notification.fail,
  z = h(function () {
    const { model: s, controls: a } = j(),
      { challengeName: n, isPopUp: t, challengeID: h } = s.root.get(),
      _ = g(u.notificationBackground, h, "small", "userMissions.hub.challenge.fail_challenge");
    return (0, w.jsxs)(o, {
      className: l(x, t && k),
      children: [
        (0, w.jsxs)("div", {
          className: A,
          children: [
            (0, w.jsx)("div", { className: f, style: { backgroundImage: `url(${_})` } }),
            (0, w.jsx)("div", {
              className: N,
              children: (0, w.jsx)(p, {
                params: { challenge: n },
                text: M.title(),
                className: C,
                upgradeLegacy: !0,
              }),
            }),
            (0, w.jsx)(i, {
              className: v,
              size: m.small,
              onClick: a.openChallenge,
              theme: r.primary,
              children: M.button(),
            }),
          ],
        }),
        t && (0, w.jsx)(e, { size: c.small, onClose: d, className: y }),
      ],
    });
  });
t((0, w.jsx)(b, { children: (0, w.jsx)(_, { children: (0, w.jsx)(z, {}) }) }));
