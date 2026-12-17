import { r as e } from "./rolldown-runtime.js";
import { D as s, Gt as a, Kt as l, O as t, T as o, k as c, pt as i, st as r } from "./lib.js";
var n = e(l()),
  d = "ScrollWithLips_7a136195",
  p = "ScrollWithLips_lip_5ca29cc2",
  _ = "ScrollWithLips_lip__top_b267d4b5",
  f = "ScrollWithLips_lip__bottom_7aafaed7",
  m = "ScrollWithLips_scroll_8e476a4",
  h = "ScrollWithLips_scroll__loaded_76bcfcc5",
  u = "ScrollWithLips_scrollContent_e516a6a5",
  v = e(i()),
  S = "Idle",
  b = "Start",
  g = "Between",
  j = "End";
var x,
  W =
    ((x = function ({ classNames: e, children: l, lipImage: o }) {
      const [i, x] = (0, n.useState)(g),
        { api: W } = c(),
        L = i !== S,
        N = r(() => {
          const [e, s] = W.getBounds(),
            a = W.animationScroll.scrollPosition.goal,
            l = W.getContainerSize(),
            t = W.getWrapperSize();
          if (l && t)
            if (l !== t)
              switch (a) {
                case e:
                  x(b);
                  break;
                case s:
                  x(j);
                  break;
                default:
                  x(g);
              }
            else x(S);
        });
      return (
        (0, n.useEffect)(
          () => (
            W.events.on("change", N),
            W.events.on("recalculateContent", N),
            W.events.on("resizeHandled", N),
            () => {
              (W.events.off("change", N),
                W.events.off("recalculateContent", N),
                W.events.off("resizeHandled", N));
            }
          ),
          [W.events, N],
        ),
        (0, v.jsxs)("div", {
          className: a(d, e?.base || ""),
          children: [
            i !== b &&
              i !== S &&
              (0, v.jsx)("div", {
                className: a(p, _, e?.lip || ""),
                style: { backgroundImage: `url(${o})` },
              }),
            i !== j &&
              i !== S &&
              (0, v.jsx)("div", {
                className: a(p, f, e?.lip || ""),
                style: { backgroundImage: `url(${o})` },
              }),
            (0, v.jsx)(s, { className: a(u, e?.scrollContent || ""), children: l }),
            (0, v.jsx)(t, { classNames: { base: a(m, L && h, e?.scrollBar) } }),
          ],
        })
      );
    }),
    (e) => (0, v.jsx)(o, { children: (0, v.jsx)(x, { ...e }) }));
export { W as t };
