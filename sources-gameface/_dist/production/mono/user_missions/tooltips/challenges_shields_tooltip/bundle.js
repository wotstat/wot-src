import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  A as e,
  Ct as t,
  Jt as n,
  On as o,
  bt as a,
  un as l,
  vt as r,
  xt as i,
  yt as d,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { n as c, t as m } from "../../chunks/challenge_asset.js";
o();
var [h, j] = t()(({ observableModel: s }) => ({ root: s.object() }), l),
  u = "Content_31a760a2",
  b = "Content_title_1fdee2fe",
  g = "Content_image_3849dd0d",
  _ = "Content_description_5209fcb",
  p = s(n(), 1),
  x = R.strings.user_missions.tooltip.hub.shields,
  f = r(function () {
    const { model: s } = j(),
      { challengeID: e } = s.root.get(),
      t = c(m.shieldTooltip, e);
    return (0, p.jsxs)("div", {
      className: u,
      children: [
        (0, p.jsx)("div", { className: b, children: x.title() }),
        (0, p.jsx)("div", { className: g, style: { backgroundImage: `url(${t})` } }),
        (0, p.jsx)("div", { className: _, children: x.description() }),
      ],
    });
  }),
  v = () => (0, p.jsx)(e, { children: (0, p.jsx)(e.Decorator, { children: (0, p.jsx)(f, {}) }) });
a(
  new i()
    .add(d)
    .add(h)
    .render((0, p.jsx)(v, {})),
);
