import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  $ as s,
  Ct as t,
  Dn as a,
  Jt as l,
  L as i,
  bt as n,
  et as c,
  ft as o,
  mt as r,
  ot as p,
  pt as m,
  un as x,
  vt as d,
  yt as h,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { n as b, t as g } from "../../chunks/challenge_asset.js";
var [_, u] = t()(
    ({ observableModel: e }) => ({ root: e.object() }),
    ({ externalModel: e }) => ({ openChallenge: e.createCallbackNoArgs("onClick") }),
  ),
  j = "App_image_95a6abe1",
  f = "App_9e9b93b",
  T = "App_base__popup_a2438b5f",
  N = "App_wrapper_ffdbb6e9",
  k = "App_description_bb08788d",
  A = "App_title_cd1a36ec",
  C = "App_text_b138bc7f",
  v = "App_button_cec9cac4",
  w = "App_close_654073f5",
  y = e(l(), 1),
  M = R.strings.user_missions.hub.challenge_missions.notification.start,
  z = d(function () {
    const { model: e, controls: t } = u(),
      { first: l, isPopUp: n, challengeID: d, challengeName: h, isSpecial: _ } = e.root.get(),
      z = b(g.notificationBackground, d, "large", "userMissions.hub.challenge.started_challenge"),
      { titleText: D, descriptionText: I } = ((e, s) =>
        e
          ? { titleText: M.specialTitle(), descriptionText: M.specialText() }
          : s
            ? { titleText: M.title(), descriptionText: M.text() }
            : { titleText: M.newChallengesTitle(), descriptionText: M.newChallengesText() })(_, l);
    return (0, y.jsxs)(i, {
      className: a(f, n && T),
      children: [
        (0, y.jsxs)("div", {
          className: N,
          children: [
            (0, y.jsx)("div", { className: j, style: { backgroundImage: `url(${z})` } }),
            (0, y.jsxs)("div", {
              className: k,
              children: [
                (0, y.jsx)(p, {
                  params: { challengeName: h },
                  text: D,
                  className: A,
                  upgradeLegacy: !0,
                }),
                (0, y.jsx)(p, { text: I, className: C }),
              ],
            }),
            (0, y.jsx)(o, {
              className: v,
              size: m.small,
              onClick: t.openChallenge,
              theme: r.primary,
              children: M.button(),
            }),
          ],
        }),
        n && (0, y.jsx)(s, { size: c.small, onClose: x, className: w }),
      ],
    });
  });
n((0, y.jsx)(_, { children: (0, y.jsx)(h, { children: (0, y.jsx)(z, {}) }) }));
