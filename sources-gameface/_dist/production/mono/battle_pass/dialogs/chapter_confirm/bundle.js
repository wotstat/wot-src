import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  Kn as t,
  Pr as s,
  Rn as a,
  Yn as n,
  _n as i,
  ci as r,
  cn as o,
  fn as c,
  in as l,
  ln as d,
  on as h,
  pn as p,
  rn as m,
  sn as x,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { h as b } from "../../chunks/vendor.js";
r();
var _ = "ExtraChapterDescription_b9765d9b",
  u = "ExtraChapterDescription_description_6781df64",
  j = "ExtraChapterDescription_warningIcon_be590846",
  C = "ExtraChapterDescription_highlightText_3444159b",
  g = n(),
  f = R.strings.battle_pass.chapterChoice.confirmation,
  N = () =>
    (0, g.jsx)("div", {
      className: _,
      children: (0, g.jsx)(d, {
        text: f.extraChapterDescription.text(),
        binding: {
          icon: (0, g.jsx)("span", { className: j }),
          highlightText: (0, g.jsx)("span", {
            className: C,
            children: f.extraChapterDescription.highlightText(),
          }),
        },
        classMix: u,
      }),
    }),
  [v, A] = i()(
    ({ observableModel: e }) => ({ root: e.object() }),
    ({ externalModel: e }) => ({
      confirm: e.createCallbackNoArgs("onAccept"),
      close: e.createCallbackNoArgs("onCancel"),
    }),
  ),
  k = "Container_28f8549e",
  z = "Container_buttons_4ace6ad5",
  E = "Container_closeButton_1a873580",
  S = "Container_divider_9b7ebff",
  w = R.strings.battle_pass.chapterChoice.confirmation,
  D = b(function () {
    const { model: e, controls: n } = A(),
      { prevChapter: i } = e.root.get(),
      r = t(
        { buttonSize: h.small },
        { medium: { buttonSize: h.medium }, extraLarge: { buttonSize: h.large } },
      );
    return (
      a(s.ESCAPE, n.close),
      (0, g.jsxs)("div", {
        className: k,
        children: [
          (0, g.jsx)("div", { className: S }),
          (0, g.jsxs)("div", {
            className: z,
            children: [
              (0, g.jsx)(l, {
                size: r.buttonSize,
                onClick: n.confirm,
                "data-test-id": "confirmButton",
                children: 0 === i ? w.button.submit() : w.button.switch(),
              }),
              (0, g.jsx)(l, {
                size: r.buttonSize,
                theme: x.secondary,
                onClick: n.close,
                className: E,
                "data-test-id": "cancelButton",
                children: w.button.cancel(),
              }),
            ],
          }),
        ],
      })
    );
  }),
  P = "App_3018b200",
  T = "App_title_50c7a92f",
  B = "App_subTitle_78a165db",
  y = "App_topRight_6cd3f8f6",
  M = "App_closeBtn_bc1dfeba",
  $ = R.strings.battle_pass.chapterChoice.confirmation,
  F = (e) => R.strings.battle_pass.chapter.fullName.$num(e),
  I = b(() => {
    const { model: e, controls: t } = A(),
      {
        prevChapter: s,
        nextChapter: a,
        isSwitchFromPostProgressionToExtraChapter: n,
      } = e.root.get(),
      i = 0 !== s ? "switch" : "select";
    return (0, g.jsxs)("div", {
      className: P,
      children: [
        (0, g.jsx)("div", {
          className: y,
          children: (0, g.jsx)("div", {
            className: M,
            children: (0, g.jsx)(o, { onClose: t.close }),
          }),
        }),
        (0, g.jsx)("div", {
          className: T,
          children: (0, g.jsx)(d, { text: $.title.$dyn(i), binding: { chName: F(a) } }),
        }),
        n
          ? (0, g.jsx)(N, {})
          : (0, g.jsx)("div", {
              className: B,
              children: (0, g.jsx)(d, { text: $.description.$dyn(i), binding: { chName: F(s) } }),
            }),
        (0, g.jsx)(D, {}),
      ],
    });
  });
c(
  new p()
    .add(m)
    .addWithProps(v, {})
    .render((0, g.jsx)(I, {})),
);
