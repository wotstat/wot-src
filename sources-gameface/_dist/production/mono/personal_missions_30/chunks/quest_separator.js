import { B as s, U as a, cn as e, xt as r } from "./lib.js";
var o = "QuestSeparator_43fba5a4",
  t = "QuestSeparator_dots_e1abf39e",
  m = "QuestSeparator_arrow_9ef069fe",
  i = "QuestSeparator_text_a5a5c2eb",
  n = r();
function h({ className: r }) {
  return (0, n.jsxs)("div", {
    className: e(o, r),
    children: [
      (0, n.jsx)(a, {
        path: "personal_missions_30.common.card.dots",
        width: "48rem",
        height: "4rem",
      }),
      (0, n.jsx)(a, {
        path: "personal_missions_30.common.card.arrow",
        width: "16rem",
        height: "16rem",
      }),
      (0, n.jsx)(s, {
        className: i,
        path: "personal_missions_30.main.mission.mission.quest.separator",
      }),
      (0, n.jsx)(a, {
        className: m,
        path: "personal_missions_30.common.card.arrow",
        width: "16rem",
        height: "16rem",
      }),
      (0, n.jsx)(a, {
        className: t,
        path: "personal_missions_30.common.card.dots",
        width: "48rem",
        height: "4rem",
      }),
    ],
  });
}
export { h as t };
