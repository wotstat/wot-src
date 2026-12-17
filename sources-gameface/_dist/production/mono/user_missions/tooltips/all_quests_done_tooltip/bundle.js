import { r as s } from "../../chunks/rolldown-runtime.js";
import { Ct as o, Jt as t, Pn as e, bt as i, un as r } from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { t as l } from "../../chunks/extended_tooltip_decorator.js";
var [n, a] = o()(({ observableModel: s }) => ({ ...s.primitives(["countdown"]) }), r),
  d = s(t(), 1),
  m = e.resolve("strings"),
  u = () => {
    const { model: s } = a();
    return (0, d.jsx)(l, {
      header: m.read("user_missions.tooltip.daily_quests.completed"),
      description: m.read("user_missions.tooltip.daily_quests.all_quest_completed"),
      invertedColors: !0,
      timerTimeLeft: s.countdown.get(),
      timerPath: "user_missions.tooltip.daily_quests.new_daily_missions",
    });
  };
i((0, d.jsx)(n, { children: (0, d.jsx)(u, {}) }));
