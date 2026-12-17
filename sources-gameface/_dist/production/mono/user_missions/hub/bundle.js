const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "../chunks/lib.css",
      "../chunks/basic_missions.css",
      "../chunks/condition_separator.css",
      "../chunks/challenge_missions.css",
    ]),
) => i.map((i) => d[i]);
import { r as e } from "../chunks/rolldown-runtime.js";
import {
  Ct as s,
  Dn as t,
  Et as u,
  Jt as a,
  Kt as n,
  On as _,
  Zt as l,
  _t as o,
  bt as r,
  gt as i,
  ht as h,
  on as b,
  un as m,
  vt as c,
  xt as g,
  yt as d,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
/* empty css              */ var p = {
    umg_hub_quest_progress: "umg_hub_quest_progress",
    umg_hub_quest_complete: "umg_hub_quest_complete",
    umg_hub_highlight: "umg_hub_highlight",
    umg_hub_unlock_bonus: "umg_hub_unlock_bonus",
    umg_hub_unlock_premium: "umg_hub_unlock_premium",
    umg_hub_quest_reroll: "umg_hub_quest_reroll",
  },
  k = {
    [p.umg_hub_quest_progress]: u(p.umg_hub_quest_progress),
    [p.umg_hub_quest_complete]: u(p.umg_hub_quest_complete),
    [p.umg_hub_highlight]: u(p.umg_hub_highlight),
    [p.umg_hub_unlock_bonus]: u(p.umg_hub_unlock_bonus),
    [p.umg_hub_unlock_premium]: u(p.umg_hub_unlock_premium),
    [p.umg_hub_quest_reroll]: u(p.umg_hub_quest_reroll),
  },
  C = "basic",
  f = "challenges",
  v = e(_(), 1),
  [j, q] = s()(
    ({ observableModel: e }) => ({
      ...e.primitives(["currentTabId"]),
      tabsList: e.arrayClone("tabsList"),
    }),
    ({ externalModel: e }) => ({
      onTabChange: e.createCallback((e) => ({ tabId: e }), "onTabChange"),
      onContentLayoutChanged: e.createCallback(
        (e, s) => ({ y: e, height: s }),
        "onContentLayoutChanged",
      ),
    }),
  ),
  x = "Hub_a7d012e0",
  y = "Hub_tabsContainer_e39aa10a",
  E = "Hub_tab_5c9743bd",
  z = "Hub_content_f95705c3",
  L = "Hub_content__challenges_5b3abd9a",
  w = e(a(), 1),
  T = {
    [C]: v.lazy(() =>
      h(() => import("../chunks/basic_missions.js"), __vite__mapDeps([0, 1]), import.meta.url),
    ),
    [f]: v.lazy(() =>
      h(
        () => import("../chunks/challenge_missions.js"),
        __vite__mapDeps([0, 2, 3]),
        import.meta.url,
      ),
    ),
  },
  I = c(() => {
    const { controls: e, model: s } = q(),
      u = s.currentTabId.get(),
      a = (0, v.useRef)(null),
      _ = (0, v.useCallback)(() => {
        l(() =>
          l(() => {
            if (a.current) {
              const s = a.current.getBoundingClientRect(),
                t = viewEnv.getScale();
              e.onContentLayoutChanged(Math.floor(s.y / t), Math.floor(s.height / t));
            }
          }),
        );
      }, [e]);
    ((0, v.useEffect)(
      () => (
        window.addEventListener("resize", _),
        engine.on("clientResized", _),
        () => {
          (window.removeEventListener("resize", _), engine.off("clientResized", _));
        }
      ),
      [_],
    ),
      (0, v.useEffect)(() => {
        _();
      }, [a, _]));
    const r = n({ tabSize: o.small }, { large: { tabSize: o.medium } });
    return (0, w.jsxs)("div", {
      className: x,
      children: [
        (0, w.jsx)(i, {
          active: u,
          theme: "primary",
          size: r.tabSize,
          onActiveChange: e.onTabChange,
          children: (0, w.jsx)(i.Switcher, {
            classNames: { base: y },
            children: b(s.tabsList.get(), (e) =>
              (0, w.jsx)(i.Tab, { tabId: e.id, className: E, children: e.title }, `tab_${e.id}`),
            ),
          }),
        }),
        (0, w.jsx)("div", {
          className: t(z, "challenges" === u && L),
          ref: a,
          children:
            T[u] &&
            (0, w.jsx)(v.Suspense, {
              fallback: (0, w.jsx)("div", {}),
              children: v.createElement(T[u]),
            }),
        }),
      ],
    });
  });
r(
  new g()
    .addWithProps(d, { soundsOverrides: k })
    .add(j)
    .render((0, w.jsx)(I, {})),
).then(m);
export { p as t };
