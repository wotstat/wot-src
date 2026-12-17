import { r as o } from "../chunks/rolldown-runtime.js";
import {
  $t as s,
  G as i,
  K as t,
  Q as e,
  Wt as r,
  ct as _,
  dn as n,
  et as a,
  lt as p,
  mt as d,
  pt as v,
  q as m,
  qt as c,
  sn as l,
  tn as u,
  tt as y,
  un as f,
  xt as h,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { a as j } from "../chunks/vendor.js";
var b = {
    intro: y("vid_pm_intro"),
    intro_op_8: y("vid_pm_o08"),
    intro_op_9: y("vid_pm_o09"),
    intro_op_10: y("vid_pm_o10"),
    intro_op_11: y("vid_pm_o11"),
    intro_op_8_vo: y("vo_vid_pm_o08"),
    intro_op_9_vo: y("vo_vid_pm_o09"),
    intro_op_10_vo: y("vo_vid_pm_o10"),
    intro_op_11_vo: y("vo_vid_pm_o11"),
    intro_vo: y("vo_vid_pm_intro"),
    stopIntro: y("vid_pm_stop"),
    vid_pm_pause: y("vid_pm_pause"),
    vid_pm_resume: y("vid_pm_resume"),
  },
  g = o(f(), 1),
  [x, I] = e()(({ observableModel: o }) => ({ ...o.primitives({ videoPath: "videoPath" }) }), c),
  k = { base: "IntroScreen_c2734047", video: "IntroScreen_video_16d069c3" },
  E = h(),
  P = j(function () {
    const { model: o } = I(),
      t = o.videoPath.get(),
      e = (0, g.useRef)(null),
      m = (0, g.useRef)(!1),
      c = a(),
      y = n.resolve("videos"),
      [f, h] = p(() => ({
        from: { opacity: 0 },
        config: { duration: 400, easing: l.easeInCubic },
      })),
      [j, b] = p(() => ({
        from: { opacity: 1 },
        config: { duration: 200, easing: l.easeInCubic },
        onRest: () => s.closeView(),
      }));
    function x() {
      m.current ||
        ((m.current = !0),
        c.play("stopIntro"),
        h.start({
          to: { opacity: 0 },
          config: { duration: 300 },
          onRest: () => b.start({ to: { opacity: 0 } }),
        }));
    }
    return (
      d(() =>
        u((o) => {
          o ? c.play("vid_pm_pause") : c.play("vid_pm_resume");
        }),
      ),
      v(r.ESCAPE, x),
      d(() => {
        const o = e.current;
        o && (o.play(), h.start({ opacity: 1 }), c.play(t), c.play(`${t}_vo`));
      }),
      (0, E.jsx)(_.div, {
        className: k.base,
        style: j,
        children: (0, E.jsx)(_.div, {
          className: k.wrapper,
          style: f,
          children: (0, E.jsx)(i, {
            ref: e,
            className: k.video,
            src: y.readOrEmpty(`personal_missions_30.intro_screens.${t}`),
            onEnded: x,
          }),
        }),
      })
    );
  });
m((0, E.jsx)(t, { soundsOverrides: b, children: (0, E.jsx)(x, { children: (0, E.jsx)(P, {}) }) }));
