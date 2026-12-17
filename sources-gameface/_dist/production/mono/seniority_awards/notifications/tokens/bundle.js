import {
  B as s,
  Dt as t,
  F as e,
  G as a,
  H as o,
  I as n,
  K as i,
  L as r,
  M as c,
  R as l,
  V as m,
  W as d,
  it as p,
  k as _,
  st as u,
  wt as b,
  z as j,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { t as h } from "../../chunks/sounds.js";
import { i as x } from "../../chunks/vendor.js";
import { n as C, t as f } from "../../chunks/common.module.js";
var [g, k] = d()(
    ({ observableModel: s }) => ({ root: s.object() }),
    ({ externalModel: s }) => ({
      submit: s.createCallbackNoArgs("onClick"),
      close: s.createCallbackNoArgs("onClose"),
    }),
  ),
  w = {
    imageWrapper: "Content_imageWrapper_673d71a6",
    image: "Content_image_d6e1c064",
    count: "Content_count_2956b785",
    base__popUp: "Content_base__popUp_da09528a",
    base__withTimer: "Content_base__withTimer_da09528a",
    countValue: "Content_countValue_c534e566",
    title: "Content_title_b1f21cd5",
    timer: "Content_timer_6a2578c7",
  },
  y = u(),
  N = t.resolve("strings"),
  v = x(function () {
    const { model: s, controls: t } = k(),
      { timeLeft: o, count: i, isPopUp: m, isDisabled: d } = s.root.get(),
      u = o > 0,
      j = a();
    return (
      p(() => {
        m && j.play("notificationAppear", { target: "enter" });
      }),
      (0, y.jsxs)(C, {
        isPopUp: m,
        onClose: t.close,
        className: b(w.base, m && w.base__popUp, u && w.base__withTimer),
        children: [
          (0, y.jsx)(c, {
            className: b(f.title, w.title),
            text: N.readOrEmpty("seniority_awards.notifications.tokens.title"),
          }),
          u &&
            (0, y.jsx)("div", {
              className: b(f.timer, w.timer),
              children: (0, y.jsx)(_, { start: o }),
            }),
          (0, y.jsxs)("div", {
            className: w.imageWrapper,
            children: [
              (0, y.jsx)(l, { className: w.image, path: "seniorityAwards.notifications.tokens" }),
              (0, y.jsx)(c, {
                className: b(f.count, w.count),
                text: N.readOrEmpty("seniority_awards.notifications.count"),
                params: { count: (0, y.jsx)("span", { className: w.countValue, children: i }) },
              }),
            ],
          }),
          (0, y.jsx)(e, {
            onClick: t.submit,
            disabled: d,
            theme: r.secondary,
            size: n.small,
            className: f.button,
            children: N.readOrEmpty("seniority_awards.notifications.tokens.button"),
          }),
        ],
      })
    );
  });
function U() {
  return (0, y.jsx)(j, { children: (0, y.jsx)(v, {}) });
}
var W = i(h);
m(
  new o()
    .add(g)
    .addWithProps(s, { soundsOverrides: W })
    .render((0, y.jsx)(U, {})),
);
