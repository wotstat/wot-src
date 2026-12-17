import {
  B as s,
  Dt as e,
  F as t,
  G as a,
  H as o,
  I as n,
  K as i,
  L as r,
  M as c,
  R as l,
  V as m,
  W as d,
  it as u,
  st as p,
  wt as b,
  z as h,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { t as j } from "../../chunks/sounds.js";
import { i as _ } from "../../chunks/vendor.js";
import { n as g, t as x } from "../../chunks/common.module.js";
var [f, C] = d()(
    ({ observableModel: s }) => ({ root: s.object() }),
    ({ externalModel: s }) => ({
      submit: s.createCallbackNoArgs("onClick"),
      close: s.createCallbackNoArgs("onClose"),
    }),
  ),
  y = {
    imageWrapper: "Content_imageWrapper_79644b98",
    image: "Content_image_717c0b1",
    title: "Content_title_ea1c7547",
    count: "Content_count_47b057d4",
    countValue: "Content_countValue_972aab59",
  },
  k = p(),
  N = e.resolve("strings"),
  v = _(function () {
    const { model: s, controls: e } = C(),
      { count: o, isPopUp: i, isDisabled: m } = s.root.get(),
      d = a();
    return (
      u(() => {
        i && d.play("notificationAppear", { target: "enter" });
      }),
      (0, k.jsxs)(g, {
        isPopUp: i,
        onClose: e.close,
        className: y.base,
        children: [
          (0, k.jsx)(c, {
            className: b(x.title, y.title),
            text: N.readOrEmpty("seniority_awards.notifications.selectVehicles.title"),
          }),
          (0, k.jsxs)("div", {
            className: y.imageWrapper,
            children: [
              (0, k.jsx)(l, { className: y.image, path: "seniorityAwards.notifications.vehicles" }),
              o > 1 &&
                (0, k.jsx)(c, {
                  className: b(x.count, y.count),
                  text: N.readOrEmpty("seniority_awards.notifications.count"),
                  params: { count: (0, k.jsx)("span", { className: y.countValue, children: o }) },
                }),
            ],
          }),
          (0, k.jsx)(t, {
            onClick: e.submit,
            disabled: m,
            theme: r.secondary,
            size: n.small,
            className: x.button,
            children: N.readOrEmpty("seniority_awards.notifications.selectVehicles.button"),
          }),
        ],
      })
    );
  });
function w() {
  return (0, k.jsx)(h, { children: (0, k.jsx)(v, {}) });
}
var V = i(j);
m(
  new o()
    .add(f)
    .addWithProps(s, { soundsOverrides: V })
    .render((0, k.jsx)(w, {})),
);
