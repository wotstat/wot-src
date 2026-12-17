import { r as o } from "../../chunks/rolldown-runtime.js";
import { Nt as r, Pt as i, fn as t, l as e, lt as a, rr as n } from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
var s = "MinorTooltipApp_5b82eb9",
  m = "MinorTooltipApp_title_f04b2f36",
  p = "MinorTooltipApp_list_ae5b4d0d",
  c = "MinorTooltipApp_listItem_1ead5cf4",
  l = "MinorTooltipApp_icon_b368bf7a",
  d = "MinorTooltipApp_content_be274dc5",
  _ = "MinorTooltipApp_heading_853cca73",
  g = "MinorTooltipApp_text_1274dab7",
  b = o(t(), 1),
  h = n.resolve("strings");
function y() {
  const o = [
    {
      icon: R.images.gui.maps.icons.lobby.armor_inspector.nominal_armor(),
      title: h.readOrEmpty("armor_inspector.tooltip.minor.nominal.header"),
      text: h.readOrEmpty("armor_inspector.tooltip.minor.nominal.description"),
    },
    {
      icon: R.images.gui.maps.icons.lobby.armor_inspector.impact_angle(),
      title: h.readOrEmpty("armor_inspector.tooltip.minor.angle.header"),
      text: h.readOrEmpty("armor_inspector.tooltip.minor.angle.description"),
    },
    {
      icon: R.images.gui.maps.icons.lobby.armor_inspector.effective_armor(),
      title: h.readOrEmpty("armor_inspector.tooltip.minor.effective.header"),
      text: h.readOrEmpty("armor_inspector.tooltip.minor.effective.description"),
    },
    {
      icon: R.images.gui.maps.icons.lobby.armor_inspector.damage_chance(),
      title: h.readOrEmpty("armor_inspector.tooltip.minor.damage.header"),
      text: h.readOrEmpty("armor_inspector.tooltip.minor.damage.description"),
    },
    {
      icon: R.images.gui.maps.icons.lobby.armor_inspector.no_damage(),
      title: h.readOrEmpty("armor_inspector.tooltip.minor.noDamage.header"),
      text: h.readOrEmpty("armor_inspector.tooltip.minor.noDamage.description"),
    },
    {
      icon: R.images.gui.maps.icons.lobby.armor_inspector.ricochet(),
      title: h.readOrEmpty("armor_inspector.tooltip.minor.ricochet.header"),
      text: h.readOrEmpty("armor_inspector.tooltip.minor.ricochet.description"),
    },
  ];
  return (0, b.jsx)(e, {
    children: (0, b.jsx)(e.Decorator, {
      children: (0, b.jsxs)("div", {
        className: s,
        children: [
          (0, b.jsx)("div", {
            className: m,
            children: h.readOrEmpty("armor_inspector.tooltip.minor.header"),
          }),
          (0, b.jsx)("div", {
            className: p,
            children: o.map((o, r) =>
              (0, b.jsxs)(
                "div",
                {
                  className: c,
                  children: [
                    (0, b.jsx)("div", {
                      className: l,
                      style: { backgroundImage: `url(${o.icon})` },
                    }),
                    (0, b.jsxs)("div", {
                      className: d,
                      children: [
                        (0, b.jsx)("div", { className: _, children: o.title }),
                        (0, b.jsx)(a, { className: g, text: o.text }),
                      ],
                    }),
                  ],
                },
                r,
              ),
            ),
          }),
        ],
      }),
    }),
  });
}
r(new i().render((0, b.jsx)(y, {})));
