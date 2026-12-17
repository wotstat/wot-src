import { r as e } from "../chunks/rolldown-runtime.js";
import {
  Fn as s,
  On as o,
  Wn as r,
  Xr as a,
  Yn as n,
  _n as t,
  ci as l,
  di as i,
  fn as c,
  or as d,
  pn as u,
  qt as m,
  rn as p,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { h as f } from "../chunks/vendor.js";
import { d as h } from "../chunks/utils.js";
var j = e(l(), 1),
  [b, v] = t()(
    ({ observableModel: e }) => ({ root: e.object() }),
    ({ externalModel: e }) => ({ close: e.createCallbackNoArgs("onClose") }),
  ),
  g = "App_fab90a23",
  k = "App_video_826e570a",
  y = n(),
  N = f(() => {
    const { model: e, controls: n } = v(),
      { videoName: t, audioName: l, isWindowAccessible: c } = e.root.get(),
      { width: u, height: p } = r(),
      f = o(),
      b = (0, j.useRef)(null),
      N = i.resolve("videos").readOrEmpty(t);
    return (
      (0, j.useEffect)(() => {
        const e = b.current;
        if (e)
          return c
            ? Boolean(e.getCurrentTime())
              ? e.play()
              : d(() => {
                  (e.play(), a.sound(l));
                }, 300)
            : e.pause();
      }, [b, c, l]),
      (0, j.useEffect)(() => {
        const e = b.current;
        engine.on("clientMinimized", (s) => {
          e && (s ? e.pause() : e.play());
        });
      }, [b]),
      s(n.close),
      (0, y.jsx)("div", {
        className: g,
        children: (0, y.jsx)(m, {
          className: k,
          src: N,
          onEnded: n.close,
          ref: b,
          style: h(u, p, f, t),
        }),
      })
    );
  });
c(
  new u()
    .add(p)
    .addWithProps(b, {})
    .render((0, y.jsx)(N, {})),
);
