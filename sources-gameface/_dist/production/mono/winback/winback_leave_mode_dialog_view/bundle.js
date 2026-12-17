import { r as e } from "../chunks/rolldown-runtime.js";
import {
  B as a,
  I as s,
  L as i,
  P as c,
  U as o,
  V as l,
  Z as n,
  _ as r,
  _t as d,
  ft as t,
  q as p,
  z as m,
} from "../chunks/lib.js";
import "../chunks/global.js";
var [b, _] = o("WinbackLeaveModeDialogViewModel")(t, ({ externalModel: e }) => ({
    close: e.createCallbackNoArgs("onClose"),
    confirm: e.createCallbackNoArgs("onLeaveMode"),
  })),
  k = "App_46ee3e4e",
  j = "App_closeButton_f5179698",
  v = "App_content_45130151",
  x = "App_modeIcon_1197f4a",
  w = "App_title_b88d6a39",
  h = "App_alert_47e07ad4",
  u = "App_alertIcon_3798e60f",
  A = "App_divider_d1dc8925",
  g = "App_actions_cb654453",
  y = "App_button_3cdb7609",
  N = e(n(), 1),
  f = d.resolve("strings"),
  L = m(function () {
    const { controls: e } = _();
    return (
      p(e.close),
      (0, N.jsxs)("div", {
        className: k,
        children: [
          (0, N.jsx)("div", {
            className: j,
            children: (0, N.jsx)(r, {
              caption: f.readOrEmpty("winback.winbackLeaveModeDialogView.buttons.close"),
              type: "close",
              side: "right",
              onClick: e.close,
            }),
          }),
          (0, N.jsxs)("div", {
            className: v,
            children: [
              (0, N.jsx)("div", { className: x }),
              (0, N.jsx)("div", {
                className: w,
                children: f.readOrEmpty("winback.winbackLeaveModeDialogView.title"),
              }),
              (0, N.jsxs)("div", {
                className: h,
                children: [
                  (0, N.jsx)("span", { className: u }),
                  f.readOrEmpty("winback.winbackLeaveModeDialogView.alert"),
                ],
              }),
              (0, N.jsx)("div", { className: A }),
              (0, N.jsxs)("div", {
                className: g,
                children: [
                  (0, N.jsx)(c, {
                    size: s.medium,
                    mixClass: y,
                    type: i.primary,
                    onClick: e.confirm,
                    children: f.readOrEmpty("winback.winbackLeaveModeDialogView.buttons.confirm"),
                  }),
                  (0, N.jsx)(c, {
                    size: s.medium,
                    mixClass: y,
                    type: i.secondary,
                    onClick: e.close,
                    children: f.readOrEmpty("winback.winbackLeaveModeDialogView.buttons.cancel"),
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  });
l((0, N.jsx)(b, { children: (0, N.jsx)(a, { children: (0, N.jsx)(L, {}) }) }), {
  immediateLayout: !1,
});
