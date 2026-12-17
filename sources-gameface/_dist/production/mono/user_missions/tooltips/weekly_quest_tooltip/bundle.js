import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  B as e,
  Ct as o,
  E as t,
  Jt as a,
  O as i,
  Pn as r,
  at as n,
  bt as l,
  on as d,
  un as m,
  vt as c,
  y as p,
  z as u,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { t as y } from "../../chunks/divider.js";
import { t as v } from "../../chunks/extended_tooltip_decorator.js";
import { r as _ } from "../../chunks/helpers.js";
import { t as j } from "../../chunks/spec_conditions.js";
var [k, h] = o()(
    ({ observableModel: s }) => ({
      ...s.primitives(["commonConditionId"]),
      specConditions: s.transform((s) => _(s), "specialConditionIds"),
      rewards: s.transform(
        (s) =>
          d(s, (s) => {
            return {
              size: u.Small,
              name: s.name,
              image: t(s, u.Small),
              value: s.value,
              valueType: i(s.name),
              special:
                "overlayType" in s &&
                ((o = s.overlayType),
                ("string" == typeof o && Object.values(e).includes(o)) ||
                  (console.warn(`Invalid overlayType value: ${o}`), 0))
                  ? s.overlayType
                  : void 0,
            };
            var o;
          }),
        "bonuses",
      ),
    }),
    m,
  ),
  f = "WeeklyQuestTooltip_specConditions_dc19d553",
  b = "WeeklyQuestTooltip_divider_18712a6c",
  w = "WeeklyQuestTooltip_blockTitle_31eb440a",
  T = "WeeklyQuestTooltip_rewards_b03f0c37",
  x = "WeeklyQuestTooltip_rewardItem_e6e09bf9",
  C = s(a(), 1),
  g = r.resolve("strings"),
  I = c(function () {
    const { model: s } = h(),
      e = s.specConditions.get();
    return (0, C.jsxs)(v, {
      header: g.readOrEmpty("user_missions.tooltip.weekly_mission"),
      description: g.readOrEmpty(`weekly_quests.condition.common.c_${s.commonConditionId.get()}`),
      invertedColors: !0,
      children: [
        e.length > 0 && (0, C.jsx)(j, { specConditions: e, className: f }),
        (0, C.jsx)(y, { className: b }),
        (0, C.jsx)(n, { path: "user_missions.tooltip.daily_quests.rewards", className: w }),
        (0, C.jsx)(p, { data: s.rewards.get(), size: u.Small, classMix: T, rewardItemClassMix: x }),
      ],
    });
  });
l((0, C.jsx)(k, { children: (0, C.jsx)(I, {}) }));
