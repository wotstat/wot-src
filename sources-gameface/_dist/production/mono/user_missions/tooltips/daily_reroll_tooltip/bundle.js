import { r } from "../../chunks/rolldown-runtime.js";
import {
  Ct as s,
  Jt as e,
  Pn as t,
  Sn as o,
  bt as i,
  un as l,
  vn as a,
  vt as n,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { t as m } from "../../chunks/extended_tooltip_decorator.js";
var [d, p] = s()(
    ({ observableModel: r }) => ({ ...r.primitives(["timeLeft", "rerollInterval"]) }),
    l,
  ),
  c = r(e(), 1),
  u = n(function () {
    const { model: r } = p(),
      s = t.resolve("strings"),
      [e] = a(o(r.rerollInterval.get()), ["h"]);
    return (0, c.jsx)(m, {
      header: s.readOrEmpty("user_missions.tooltip.daily_reroll.header"),
      description: s.readOrEmpty("user_missions.tooltip.daily_reroll.description"),
      descriptionParams: { time: e },
      timerTimeLeft: r.timeLeft.get(),
    });
  });
i((0, c.jsx)(d, { children: (0, c.jsx)(u, {}) }));
