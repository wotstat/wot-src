import { r as s } from "../../chunks/rolldown-runtime.js";
import { Bn as e, Lt as r, Nt as t, fn as i, ht as l, l as a, rr as n } from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
var o = "App_19d66a47",
  c = "App_title_4e57dc26",
  d = "App_text_d550cf1f",
  p = s(i(), 1),
  m = n.resolve("strings"),
  h = "veh_skill_tree.tooltips.backToMainProgressionEntryPoint",
  j = l(function () {
    return (0, p.jsx)(a, {
      children: (0, p.jsx)(a.Decorator, {
        children: (0, p.jsxs)("div", {
          className: o,
          children: [
            (0, p.jsx)("div", { className: c, children: m.readOrEmpty(`${h}.title`) }),
            (0, p.jsx)("div", { className: d, children: m.readOrEmpty(`${h}.text`) }),
          ],
        }),
      }),
    });
  }),
  [x] = r()((s) => ({ type: s.observableModel.primitives(["type"]).type }), e);
t((0, p.jsx)(x, { children: (0, p.jsx)(j, {}) }));
