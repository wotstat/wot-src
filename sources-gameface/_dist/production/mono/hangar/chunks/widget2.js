import { r as e } from "./rolldown-runtime.js";
import {
  Mr as t,
  Or as o,
  Pt as a,
  ao as r,
  cr as n,
  ea as s,
  fi as l,
  fo as c,
  hi as m,
  hr as d,
  ir as i,
  li as u,
  pr as b,
  ro as _,
  tr as p,
  ui as I,
  xr as y,
} from "./lib.js";
import { n as P, r as g, t as h } from "../footer/bundle.js";
var [f, v] = d("PlatoonProvider")(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives([
            "state",
            "useWelcomeLayout",
            "commanderIndex",
            "playerIndex",
            "tooltipHeader",
            "tooltipBody",
            "tooltipParams",
          ]),
          members: e.arrayClone("members"),
        },
        o = b.structural(() => {
          try {
            const e = JSON.parse(t.tooltipParams.get()),
              o = t.tooltipHeader.get(),
              r = t.tooltipBody.get();
            return { header: (o && a(p(o), e)) ?? void 0, body: (r && a(p(r), e)) ?? void 0 };
          } catch (e) {
            return {};
          }
        });
      return { ...t, computes: { tooltipArgs: o } };
    },
    ({ externalModel: e }) => ({ onInPlatoonAction: e.createCallbackNoArgs("onInPlatoonAction") }),
  ),
  x = e(r(), 1),
  N = "member",
  A = "player",
  S = "commander",
  j = "commanderPlayer",
  E = "empty",
  k = "search",
  B = "notReady",
  C = "ready",
  D = "inBattle";
var L = (e, t, o) => (e ? `${o}_${t}` : t === k ? "search" : "empty_member"),
  M = {
    base: "Platoon_9c663a1",
    button: "Platoon_button_a989ea7f",
    button__disabled: "Platoon_button__disabled_e1f331be",
    button__search: "Platoon_button__search_a7562308",
    rotation: "Platoon_rotation_78daa44d",
    memberIconWrapper: "Platoon_memberIconWrapper_3b1536c",
    memberIcon: "Platoon_memberIcon_7e29c5ae",
    memberIcon__searchState: "Platoon_memberIcon__searchState_78daa44d",
    memberIcon__readyState: "Platoon_memberIcon__readyState_407793d7",
  },
  O = e(m(), 1),
  W = n(function ({ popoverTargetID: e, classNames: a }) {
    const r = v(),
      n = y(),
      m = l(u({ value: P.small }, { medium: { value: P.medium } }).value, I),
      d = r.model.state.get(),
      b = r.model.useWelcomeLayout.get(),
      p = r.model.commanderIndex.get(),
      f = r.model.playerIndex.get(),
      W = o(r.model.computes.tooltipArgs()),
      w = t(
        "squadTypeSelectPopover",
        void 0,
        (0, x.useMemo)(
          () => ({
            resId: e ?? c.resolve("aliases").read((e) => e.lobby_footer.default.Platoon("resId")),
          }),
          [e],
        ),
      );
    return (0, O.jsx)("div", {
      ...W,
      onClick: function (e) {
        (W.onClick(),
          "DISABLED" !== d &&
            (n.play("click", { target: "platoon", original: e }),
            "IN_PLATOON" !== d && b ? w.onClick(e) : r.controls.onInPlatoonAction()));
      },
      onMouseEnter: function (e) {
        (W.onMouseEnter(e),
          "DISABLED" !== d && n.play("mouse-enter", { target: "platoon", original: e }));
      },
      className: _(M.base, a?.base),
      "data-test-id": "platoonWidget",
      children: (() => {
        switch (d) {
          case "CREATE":
            return (0, O.jsx)(i, { ...g(m, "creation"), className: _(M.button, a?.button) });
          case "DISABLED":
            return (0, O.jsx)(i, {
              ...g(m, "creation_disabled"),
              className: _(M.button, M.button__disabled, a?.button),
            });
          case "SEARCHING":
            return (0, O.jsx)(i, {
              ...g(m, "search"),
              className: _(M.button, M.button__search, a?.button),
            });
          case "IN_PLATOON":
            return s(r.model.members.get(), (e, t) => {
              const o = ((n = t === p), (r = t === f) && n ? j : r ? A : n ? S : N);
              var r, n;
              const s = (function (e) {
                  switch (e) {
                    case "empty":
                      return E;
                    case "searching":
                      return k;
                    case "notReady":
                      return B;
                    case "ready":
                      return C;
                    case "inBattle":
                      return D;
                    default:
                      return (console.error("Platoon widget: met unexpected member state ", e), E);
                  }
                })(e.state),
                l = h(`${o}_${s}`),
                c = l && s === C;
              return (0, O.jsx)(
                "div",
                {
                  className: M.memberIconWrapper,
                  children: (0, O.jsx)(i, {
                    ...g(m, L(l, s, o), c),
                    className: _(
                      M.memberIcon,
                      s === k && M.memberIcon__searchState,
                      c && M.memberIcon__readyState,
                      a?.memberIcon,
                    ),
                  }),
                },
                t,
              );
            });
          default:
            return void console.error("Platoon widget: met unexpected platoon state ", d);
        }
      })(),
    });
  });
function w({ options: e, mocks: t, mode: o, ...a }) {
  return (0, O.jsx)(f, { mode: o, mocks: t, options: e, children: (0, O.jsx)(W, { ...a }) });
}
export { w as default };
