import {
  B as s,
  Dt as a,
  F as t,
  G as o,
  H as e,
  I as i,
  K as n,
  L as r,
  R as l,
  V as c,
  W as m,
  it as d,
  st as u,
  wt as p,
  z as b,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { t as j } from "../../chunks/sounds.js";
import { i as h } from "../../chunks/vendor.js";
import { n as f, t as C } from "../../chunks/common.module.js";
var [k, g] = m()(
    ({ observableModel: s }) => ({ root: s.object() }),
    ({ externalModel: s }) => ({
      submit: s.createCallbackNoArgs("onClick"),
      close: s.createCallbackNoArgs("onClose"),
    }),
  ),
  x = "Content_image_95b0bad",
  y = "Content_title_ea1c7547",
  _ = u(),
  v = a.resolve("strings"),
  w = h(function () {
    const { model: s, controls: a } = g(),
      { isPopUp: e, isDisabled: n } = s.root.get(),
      c = o();
    return (
      d(() => {
        e && c.play("notificationAppear", { target: "enter" });
      }),
      (0, _.jsxs)(f, {
        isPopUp: e,
        onClose: a.close,
        children: [
          (0, _.jsx)("div", {
            className: p(C.title, y),
            children: v.readOrEmpty("seniority_awards.notifications.manualClaim.title"),
          }),
          (0, _.jsx)(l, { className: x, path: "seniorityAwards.notifications.manual_claim" }),
          (0, _.jsx)(t, {
            onClick: a.submit,
            disabled: n,
            theme: r.secondary,
            size: i.small,
            className: C.button,
            children: v.readOrEmpty("seniority_awards.notifications.manualClaim.button"),
          }),
        ],
      })
    );
  });
function N() {
  return (0, _.jsx)(b, { children: (0, _.jsx)(w, {}) });
}
var A = n(j);
c(
  new e()
    .add(k)
    .addWithProps(s, { soundsOverrides: A })
    .render((0, _.jsx)(N, {})),
);
