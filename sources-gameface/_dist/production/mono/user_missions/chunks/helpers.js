import { Pn as e, dt as t, lt as s, sn as a, ut as i } from "./lib.js";
var o = e.resolve("strings"),
  n = e.resolve("images"),
  r = i({ id: s(), textPath: t(), iconPath: t() }),
  c = (e) =>
    a(
      e,
      (e) => ({
        id: e,
        textPath: `weekly_quests.condition.special.c_${e}`,
        iconPath: `userMissions.weekly.specialCond.c_${e}`,
      }),
      (e) => void 0 !== o.read(e.textPath) && n.has(e.iconPath),
    ),
  d = (e, t) => {
    const s = o.readOrEmpty(`weekly_quests.condition.common.c_${e}`),
      a = o.readOrEmpty("weekly_quests.specialCondition.container"),
      i = o.readOrEmpty("weekly_quests.specialCondition.separator"),
      n = t.map((e) => o.readOrEmpty(e.textPath)).join(i);
    return `${s}${n ? a.replace("{{specialConditions}}", n) : ""}`;
  };
export { d as n, c as r, r as t };
