import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  Lt as r,
  Nt as e,
  er as t,
  fn as a,
  gn as i,
  ht as l,
  kn as o,
  l as c,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { s as n } from "../../chunks/veh_skill_tree.js";
t();
var [d, p] = r()(
    ({ observableModel: s }) => ({
      reward: s.transform((s) => {
        const r = o(s);
        return (i(void 0 !== r, "No reward to show tooltip"), r);
      }, "rewards"),
    }),
    () => ({}),
  ),
  m = "App_630c31bc",
  h = "App_title_59836549",
  j = "App_subtitle_fee6c8d3",
  _ = "App_separator_d7572cd9",
  u = "App_description_e91a529b",
  b = s(a(), 1),
  x = l(function () {
    const { model: s } = p(),
      { title: r, subtitle: e, description: t, rarity: a } = s.reward.get();
    return (0, b.jsx)(c, {
      children: (0, b.jsx)(c.Decorator, {
        children: (0, b.jsxs)("div", {
          className: m,
          children: [
            (0, b.jsx)("div", { className: h, children: r }),
            (0, b.jsx)(n, { className: j, subtitle: e, rarity: a }),
            (0, b.jsx)("div", { className: _ }),
            (0, b.jsx)("div", { className: u, children: t }),
          ],
        }),
      }),
    });
  });
e((0, b.jsx)(d, { children: (0, b.jsx)(x, {}) }));
