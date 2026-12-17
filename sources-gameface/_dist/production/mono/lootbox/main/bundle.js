const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "../chunks/lib.css",
      "../chunks/shield.css",
      "../chunks/use_video_loaded.css",
      "../chunks/buttons.css",
      "../chunks/sounds.css",
      "../chunks/scroll_with_lips.css",
      "../chunks/utils.css",
      "../chunks/home.css",
      "../chunks/vehicle_info.css",
      "../chunks/consts.css",
      "../chunks/loupe_button.css",
      "../chunks/tank_name.css",
      "../chunks/single_award.css",
      "../chunks/divider.css",
      "../chunks/multiple_award.css",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "../chunks/rolldown-runtime.js";
import {
  At as s,
  Dt as o,
  H as a,
  Kt as r,
  R as t,
  St as l,
  U as n,
  V as c,
  bt as _,
  c as i,
  l as u,
  lt as E,
  pt as d,
  xt as m,
  z as R,
} from "../chunks/lib.js";
import "../chunks/global.js";
var p = e(r(), 1),
  S = (function (e) {
    return (
      (e[(e.HOME = 0)] = "HOME"),
      (e[(e.SINGLE_BOX_REWARDS = 1)] = "SINGLE_BOX_REWARDS"),
      (e[(e.MULTIPLE_BOXES_REWARDS = 2)] = "MULTIPLE_BOXES_REWARDS"),
      e
    );
  })({}),
  D = [S.MULTIPLE_BOXES_REWARDS, S.SINGLE_BOX_REWARDS],
  I = [...D],
  L = (e) => I.includes(e),
  j = (e) => s(e, (e) => L(e)),
  O = (e) => D.includes(e),
  [v, b] = a()(
    ({ observableModel: e }) => {
      const o = {
          root: e.object(),
          subViewIDs: e.arrayClone("subViewIDs"),
          overlayClosed: l.box(!1),
        },
        a = c(() => s(o.subViewIDs.get(), O));
      return { ...o, computes: { awardViewOpened: a } };
    },
    ({ externalModel: e, model: s }) => ({
      setOverlayState: m((e, o) => {
        const a = Boolean(e && !o);
        s.overlayClosed.set(a);
      }),
      onResourcesLoadCompleted: e.createCallbackNoArgs("onResourcesLoadCompleted"),
    }),
  ),
  A = (0, p.lazy)(() =>
    u(
      () => import("../chunks/home.js"),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
      import.meta.url,
    ),
  ),
  x = (0, p.lazy)(() =>
    u(
      () => import("../chunks/single_award.js"),
      __vite__mapDeps([0, 1, 2, 4, 6, 8, 9, 10, 11, 12]),
      import.meta.url,
    ),
  ),
  h = (0, p.lazy)(() =>
    u(
      () => import("../chunks/multiple_award.js"),
      __vite__mapDeps([0, 1, 2, 4, 6, 8, 9, 13, 10, 14]),
      import.meta.url,
    ),
  ),
  w = { [S.HOME]: A, [S.SINGLE_BOX_REWARDS]: x, [S.MULTIPLE_BOXES_REWARDS]: h },
  f = e(d(), 1);
function B({ viewID: e }) {
  const s = w[e];
  return s
    ? (0, f.jsx)(p.Suspense, { fallback: (0, f.jsx)("div", {}), children: (0, f.jsx)(s, {}) })
    : (console.error("Unreachable code: ViewResolver"), null);
}
var V = "App_7cf6cd46",
  y = "App_overlay_cc29bca1";
var M = t(function () {
  const { model: e, controls: s } = b(),
    a = e.subViewIDs.get();
  return (
    ((e, s) => {
      const o = E(e);
      (0, p.useEffect)(() => {
        s(Boolean(o), e);
      }, [e]);
    })(j(a), s.setOverlayState),
    (0, p.useEffect)(() => _(() => s.onResourcesLoadCompleted())),
    (0, f.jsx)("div", {
      className: V,
      children: o(a, (e) =>
        L(e)
          ? (0, f.jsx)("div", { className: y, children: (0, f.jsx)(B, { viewID: e }) }, e)
          : (0, f.jsx)(B, { viewID: e }, e),
      ),
    })
  );
});
(i(), R((0, f.jsx)(v, { children: (0, f.jsx)(n, { children: (0, f.jsx)(M, {}) }) })));
export { j as n, b as t };
