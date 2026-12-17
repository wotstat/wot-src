import { D as o, E as t, St as a, T as e, dn as n, w as i } from "./lib.js";
var r = "tooltipId",
  s = (function (o) {
    return (
      (o.VEHICLE_PART = "vehiclePart"),
      (o.OPERATION_WITH_HONORS = "operationWithHonors"),
      (o.CAMPAIGN_WITH_HONORS = "campaignWithHonors"),
      (o.OPERATION = "operation"),
      o
    );
  })({}),
  p = (o, t) => {
    const e = a.find((o) => o.name === t);
    return !!e && o < e.weight;
  },
  l = (o, a) => ({
    ...o,
    size: a,
    image: i(o, a),
    valueType: t(o.name),
    special: "overlayType" in o ? o.overlayType : void 0,
    tooltipArgs: e(
      { [r]: o.tooltipId },
      n
        .resolve("views")
        .read((o) =>
          o.common.tooltip_window.backport_tooltip_content.BackportTooltipContent("resId"),
        ),
    ),
  }),
  c = (t, a = o.Small) => {
    const { name: e, icon: n } = t;
    switch (e) {
      case "completionTokens":
      case "tankwomanBonus":
        return n.replace("..", "img://gui");
      default:
        return i(t, a);
    }
  };
export { s as a, r as i, c as n, p as r, l as t };
