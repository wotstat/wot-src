import { r as s } from "../../chunks/rolldown-runtime.js";
import { Ct as e, Jt as i, Pn as r, bt as o, hn as t, un as a, z as n } from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
/* empty css                 */ import { t as d } from "../../chunks/divider.js";
import { t as l } from "../../chunks/extended_tooltip_decorator.js";
import { t as m } from "../../chunks/reward_wrapper.js";
var u = "daily",
  p = "premium_daily",
  _ = "bonus",
  [c, y] =
    (new Set([u, _, p]),
    e()(
      ({ observableModel: s }) => ({
        ...s.primitives([
          "countdown",
          "missionType",
          "id",
          "icon",
          "description",
          "currentProgress",
          "totalProgress",
          "earned",
          "isCompleted",
          "animateCompletion",
        ]),
        bonuses: s.arrayClone("bonuses"),
      }),
      a,
    )),
  b = "DailyQuestTooltip_rewardsText_e3c9f036",
  h = "DailyQuestTooltip_divider_e2b4b1fd",
  g = "DailyQuestTooltip_rewardItem_9acd3b8a",
  j = "DailyQuestTooltip_rewards_bf27319f",
  w = s(i(), 1),
  x = r.resolve("strings"),
  f = r.resolve("aliases"),
  v = {
    [u]: x.readOrEmpty("user_missions.tooltip.daily_quests.daily_mission"),
    [p]: x.readOrEmpty("user_missions.tooltip.daily_quests.premium_daily_mission"),
    [_]: x.readOrEmpty("user_missions.tooltip.daily_quests.bonus_mission"),
  },
  T = () => {
    const { model: s } = y(),
      e = s.bonuses.get(),
      i = s.missionType.get(),
      r = s.countdown.get();
    return (0, w.jsxs)(l, {
      header: v[i],
      description: t(s.description.get()),
      invertedColors: !0,
      timerPath: "user_missions.tooltip.daily_quests.expires",
      timerTimeLeft: r,
      children: [
        (0, w.jsx)(d, { className: h }),
        (0, w.jsx)("div", {
          className: b,
          children: x.read("user_missions.tooltip.daily_quests.rewards"),
        }),
        (0, w.jsx)(m, {
          bonuses: e,
          questId: s.id.get(),
          resId: f.read((s) => s.user_missions.hangarWidget.Quests("resId")),
          size: n.Small,
          rewardItemClassMix: g,
          classMix: j,
        }),
      ],
    });
  };
o((0, w.jsx)(c, { children: (0, w.jsx)(T, {}) }));
