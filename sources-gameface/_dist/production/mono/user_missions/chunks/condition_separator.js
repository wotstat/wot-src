import { r } from "./rolldown-runtime.js";
import { Dn as a, Jt as o, Pn as s } from "./lib.js";
var t = {
    base: "ConditionSeparator_79c1539",
    base__and: "ConditionSeparator_base__and_9f3f2953",
    text: "ConditionSeparator_text_1f5774c2",
    separatorArrow: "ConditionSeparator_separatorArrow_c21d3c57",
    separatorArrow__rotate: "ConditionSeparator_separatorArrow__rotate_88a3041a",
    separatorArrow__or: "ConditionSeparator_separatorArrow__or_9e763bb0",
    separatorArrow__and: "ConditionSeparator_separatorArrow__and_46b7cfdc",
  },
  e = r(o(), 1),
  _ = s.resolve("strings"),
  i = ({ type: r, isTooltip: o = !1, className: s = "" }) =>
    (0, e.jsxs)("div", {
      className: a(t.base, t[`base__${r}`], s),
      children: [
        (0, e.jsx)("div", {
          className: a(t.separatorArrow, t[`separatorArrow__${r}`], t.separatorArrow__rotate),
        }),
        (0, e.jsx)("span", {
          className: a(o && t.text),
          children: _.readOrEmpty(`user_missions.hub.challenge_missions.card.${r}`),
        }),
        (0, e.jsx)("div", { className: a(t.separatorArrow, t[`separatorArrow__${r}`]) }),
      ],
    });
export { i as t };
