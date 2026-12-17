import { Pn as s } from "./lib.js";
var a = s.resolve("images"),
  e = {
    mainBackground: "userMissions.challenges.backgrounds",
    cardBackground: "userMissions.challenges.cardBackgrounds",
    tooltipBackground: "userMissions.challenges.tooltipBackgrounds",
    kingReward: "userMissions.challenges.kingReward",
    notificationBackground: "userMissions.challenges.notificationBackgrounds",
    awardsBackground: "challenges.awards_view.bg",
    awardsRibbon: "challenges.awards_view.ribbon",
    shield: "userMissions.challenges.shields",
    shieldTooltip: "userMissions.challenges.tooltipIcons.shield",
  },
  n = (s, e, n, i) => {
    const r = n ? `_${n}` : "",
      o = `${s}.c_${e}${r}`,
      l = i ?? `${s}.default${r}`;
    return a.readOr(o, () => a.readOrEmpty(l));
  },
  i = (s, ...[a, i]) => ({ backgroundImage: `url(${n(e.shield, s, `${a}_${i}`)})` });
export { n, i as r, e as t };
