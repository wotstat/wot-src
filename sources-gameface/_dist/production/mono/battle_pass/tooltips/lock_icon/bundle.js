import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  Vr as e,
  Yn as r,
  _n as o,
  ci as n,
  fn as a,
  n as t,
  pn as i,
  rn as c,
} from "../../chunks/lib.js";
import "../../chunks/global.js";
import { h as d } from "../../chunks/vendor.js";
n();
var [l, h] = o()(({ observableModel: s }) => ({ root: s.object() }), e),
  j = "Content_59739b4",
  m = "Content_title_14ef9ac4",
  p = "Content_description1_ee3d8a6c",
  _ = "Content_description2_54cf7dba",
  b = r(),
  x = R.strings.battle_pass.tooltips.iconLock,
  v = d(() => {
    const { model: s } = h(),
      { isHoliday: e } = s.root.get();
    return (0, b.jsxs)("div", {
      className: j,
      children: [
        (0, b.jsx)("div", { className: m, children: x.title() }),
        (0, b.jsx)("div", { className: p, children: e ? x.holidayDescr1() : x.descr1() }),
        (0, b.jsx)("div", { className: _, children: e ? x.holidayDescr2() : x.descr2() }),
      ],
    });
  }),
  f = () => (0, b.jsx)(t, { children: (0, b.jsx)(t.Decorator, { children: (0, b.jsx)(v, {}) }) });
a(
  new i()
    .add(c)
    .addWithProps(l, {})
    .render((0, b.jsx)(f, {})),
);
