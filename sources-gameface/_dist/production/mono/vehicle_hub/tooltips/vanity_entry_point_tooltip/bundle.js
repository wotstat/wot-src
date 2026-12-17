import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  Bn as t,
  Ft as e,
  Lt as a,
  Nt as r,
  at as i,
  bt as n,
  fn as l,
  gt as p,
  ht as o,
  l as c,
  rr as d,
  vt as m,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
var [u, h] = a()((s) => {
  const t = s.observableModel.primitives(["params", "type"]);
  return {
    type: t.type,
    computes: {
      params: e.primitive(function (s) {
        return s(t.params.get());
      }),
    },
  };
}, t);
var v,
  _ = "App_19d66a47",
  j = "App_title_4e57dc26",
  f = "App_text_d550cf1f",
  x = "App_statusInfo_f64a6532",
  y = "App_image_7518e11e",
  k = "App_description_4c81e48b",
  N = s(l(), 1),
  b =
    ((v = p(n({ isUnlocked: m() }))),
    function () {
      return h().model.computes.params(v);
    }),
  g = d.resolve("strings"),
  A = "veh_skill_tree.tooltips.vanityEntryPoint",
  E = o(function () {
    const { isUnlocked: s } = b();
    return (0, N.jsx)(c, {
      children: (0, N.jsx)(c.Decorator, {
        children: (0, N.jsxs)("div", {
          className: _,
          children: [
            (0, N.jsx)("div", { className: j, children: g.readOrEmpty(`${A}.title`) }),
            (0, N.jsx)("div", { className: f, children: g.readOrEmpty(`${A}.text`) }),
            !s &&
              (0, N.jsxs)("div", {
                className: x,
                children: [
                  (0, N.jsx)(i, { className: y, path: "skillTree.tree.tooltips.statusInfo" }),
                  (0, N.jsx)("div", { className: k, children: g.readOrEmpty(`${A}.statusInfo`) }),
                ],
              }),
          ],
        }),
      }),
    });
  });
r((0, N.jsx)(u, { children: (0, N.jsx)(E, {}) }));
