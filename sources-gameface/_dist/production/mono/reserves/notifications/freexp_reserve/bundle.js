import {
  E as e,
  H as s,
  N as r,
  R as a,
  f as o,
  h as i,
  o as c,
  p as n,
  r as t,
  s as l,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { t as p } from "../../chunks/vendor.js";
var [d, _] = i()(
    ({ observableModel: e }) => ({ root: e.object() }),
    ({ externalModel: e }) => ({ openReserve: e.createCallbackNoArgs("onClick") }),
  ),
  v = "App_image_95a6abe1",
  m = "App_5075a240",
  f = "App_base__popUp_eff1e3b",
  j = "App_wrapper_29e7d4a4",
  u = "App_title_6f52243d",
  b = "App_description_d5de2285",
  h = "App_button_c8c37644",
  g = e(),
  x = s.resolve("strings"),
  y = s.resolve("images"),
  k = p(function () {
    const { controls: e, model: s } = _(),
      { isPopUp: r } = s.root.get();
    return (0, g.jsxs)(t, {
      className: a(m, r && f),
      children: [
        (0, g.jsx)("div", {
          className: v,
          style: {
            backgroundImage: `url(${y.readOrEmpty("reserves.notifications.freeXPBackground")})`,
          },
        }),
        (0, g.jsxs)("div", {
          className: j,
          children: [
            (0, g.jsx)("div", {
              className: u,
              children: x.readOrEmpty(
                "reserves.currency_reserves.notifications.freXP_reserve.title",
              ),
            }),
            (0, g.jsx)("div", {
              className: b,
              children: x.readOrEmpty(
                "reserves.currency_reserves.notifications.freXP_reserve.description",
              ),
            }),
            (0, g.jsx)(c, {
              className: h,
              size: l.small,
              onClick: e.openReserve,
              children: x.readOrEmpty(
                "reserves.currency_reserves.notifications.freXP_reserve.button",
              ),
            }),
          ],
        }),
      ],
    });
  });
n((0, g.jsx)(d, { children: (0, g.jsx)(o, { children: (0, g.jsx)(k, {}) }) })).then(r);
