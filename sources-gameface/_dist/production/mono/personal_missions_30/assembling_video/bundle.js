import { r as s } from "../chunks/rolldown-runtime.js";
import {
  $t as _,
  G as o,
  K as i,
  Q as e,
  Wt as a,
  ct as t,
  dn as p,
  et as r,
  lt as m,
  mt as d,
  pt as n,
  q as v,
  sn as l,
  tn as c,
  tt as u,
  un as g,
  xt as b,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { a as f } from "../chunks/vendor.js";
var y = s(g(), 1),
  j = {
    from: { opacity: 0 },
    to: { opacity: 1 },
    config: { duration: 400, easing: l.easeInCubic },
  },
  h = {
    from: { opacity: 1 },
    to: { opacity: 0 },
    config: { duration: 300, easing: l.easeInCubic },
  },
  x = { from: { opacity: 1 }, config: { duration: 200, easing: l.easeInCubic } },
  I = {
    vid_pm_o08_s01: u("vid_pm_o08_s01"),
    vid_pm_o08_s05: u("vid_pm_o08_s05"),
    vid_pm_o08_s08: u("vid_pm_o08_s08"),
    vid_pm_o08_s10: u("vid_pm_o08_s10"),
    vid_pm_o09_s01: u("vid_pm_o09_s01"),
    vid_pm_o09_s05: u("vid_pm_o09_s05"),
    vid_pm_o09_s08: u("vid_pm_o09_s08"),
    vid_pm_o09_s12: u("vid_pm_o09_s12"),
    vid_pm_o10_s01: u("vid_pm_o10_s01"),
    vid_pm_o10_s05: u("vid_pm_o10_s05"),
    vid_pm_o10_s07: u("vid_pm_o10_s07"),
    vid_pm_o10_s10: u("vid_pm_o10_s10"),
    vid_pm_o11_s02: u("vid_pm_o11_s02"),
    vid_pm_o11_s06: u("vid_pm_o11_s06"),
    vid_pm_o11_s10: u("vid_pm_o11_s10"),
    vid_pm_o11_s13: u("vid_pm_o11_s13"),
    vid_pm_resume: u("vid_pm_resume"),
    vid_pm_pause: u("vid_pm_pause"),
    stopIntro: u("vid_pm_stop"),
  },
  [A, N] = e()(
    ({ observableModel: s }) => ({ ...s.primitives(["operationID", "stageNumber"]) }),
    ({ externalModel: s }) => ({ startAssembling: s.createCallbackNoArgs("startAssembling") }),
  ),
  $ = { base: "AssemblingVideo_e9b4126e", video: "AssemblingVideo_video_64714e8e" },
  k = b(),
  w = f(function () {
    const s = p.resolve("videos"),
      { model: i, controls: e } = N(),
      v = i.operationID.get(),
      l = i.stageNumber.get(),
      u = (0, y.useRef)(null),
      g = (0, y.useRef)(!1),
      b = r(),
      [f, I] = m(() => j),
      [A, w] = m(() => ({ ...x, onRest: _.closeView }));
    function C() {
      g.current ||
        ((g.current = !0),
        e.startAssembling(),
        b.play("stopIntro", { target: "IntroView" }),
        I.start({ ...h, onRest: () => w.start({ to: { opacity: 0 } }) }));
    }
    return (
      n(a.ESCAPE, C),
      d(() => {
        const s = u.current;
        s &&
          (b.play(`vid_pm_o${v.toString().padStart(2, "0")}_s${l.toString().padStart(2, "0")}`),
          s.play());
      }),
      d(() =>
        c((s) => {
          s ? b.play("vid_pm_pause") : b.play("vid_pm_resume");
        }),
      ),
      (0, k.jsx)(t.div, {
        className: $.base,
        style: A,
        children: (0, k.jsx)(t.div, {
          className: $.wrapper,
          style: f,
          children: (0, k.jsx)(o, {
            ref: u,
            className: $.video,
            src: s.readOrEmpty(
              15 === l
                ? `personal_missions_30.rewards_screen.operation_${v}_intro`
                : `personal_missions_30.assembling_screen.operation_${v}_stage_${l}`,
            ),
            onEnded: C,
          }),
        }),
      })
    );
  });
v((0, k.jsx)(i, { soundsOverrides: I, children: (0, k.jsx)(A, { children: (0, k.jsx)(w, {}) }) }));
