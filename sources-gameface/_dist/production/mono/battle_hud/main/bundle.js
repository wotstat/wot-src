const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "../chunks/lib.css",
      "../chunks/entry.css",
      "../chunks/entry2.css",
      "../chunks/drum.css",
    ]),
) => i.map((i) => d[i]);
import {
  A as e,
  C as t,
  F as i,
  G as r,
  H as n,
  M as a,
  N as s,
  O as o,
  Q as d,
  R as l,
  U as c,
  Y as u,
  _,
  c as g,
  d as b,
  et as h,
  f as p,
  g as y,
  h as v,
  j as m,
  p as f,
  q as A,
  s as E,
  v as I,
  y as S,
} from "../chunks/lib.js";
var P = (function (e) {
    return (
      (e[(e.Undefined = 0)] = "Undefined"),
      (e[(e.Arcade = 1)] = "Arcade"),
      (e[(e.Sniper = 2)] = "Sniper"),
      (e[(e.Strategic = 3)] = "Strategic"),
      (e[(e.Postmortem = 4)] = "Postmortem"),
      e
    );
  })({}),
  T = {
    [P.Undefined]: "Undefined",
    [P.Arcade]: "Arcade",
    [P.Sniper]: "Sniper",
    [P.Strategic]: "Strategic",
    [P.Postmortem]: "Postmortem",
  },
  [O, W] = _("CrosshairStateProvider")((e) => {
    const t = I(e);
    return {
      type: t.crosshairType,
      zoom: t.zoomFactor,
      typeAsString: () => T[t.crosshairType()],
      isCurrentType: (e) => t.crosshairType() === e,
    };
  }),
  D = t(
    O,
    S,
    v(() => ({
      rootId: e.resolve("aliases").read((e) => e.battle.shared.crosshair_state("resId")),
    })),
  ),
  [L, w] = _("GunStateProvider")((e) => ({ root: I(e), reloadTimer: I(e, "reloadTimer") })),
  R = t(
    L,
    S,
    v(() => ({ rootId: e.resolve("aliases").read((e) => e.battle.shared.gun_state("resId")) })),
  ),
  [B, C] = _("HudStateProvider")((e) => ({
    battle: I(e, "battle"),
    overlays: I(e, "overlays"),
    notifications: I(e, "notifications"),
  })),
  k = t(
    B,
    S,
    v(() => ({ rootId: e.resolve("aliases").read((e) => e.battle.shared.hud_state("resId")) })),
  ),
  [N, Y] = _("VehicleStateProvider")((e) => I(e)),
  $ = t(
    N,
    S,
    v(() => ({ rootId: e.resolve("aliases").read((e) => e.battle.shared.vehicle_state("resId")) })),
  ),
  G = new Set([P.Undefined, P.Postmortem]);
function U(e) {
  return r(b, {
    get children() {
      return e.children;
    },
  });
}
var j = (function (e) {
    return (
      (e.PRE_BATTLE = "preBattle"),
      (e.NOT_READY = "notReady"),
      (e.READY = "ready"),
      (e.COOLDOWN = "cooldown"),
      (e.DISABLED = "disabled"),
      (e.DEPLOYING = "deploying"),
      e
    );
  })({}),
  V = e.resolve("images");
function z(e, t, i) {
  return `url(${V.readOrEmpty(`battle.mechanics.${e}.state.${t}.${i}`)})`;
}
var K = {
    base: "StateIcon_31ef9ff8",
    disabled: "StateIcon_disabled_93a8fc2a",
    ring: "StateIcon_ring_5668079c",
    core: "StateIcon_core_5668079c",
    core__init: "StateIcon_core__init_f012b4c1",
  },
  x = l("<div><div></div><div></div></div>");
function q(e) {
  return (
    (t = x()),
    (r = t.firstChild),
    (n = r.nextSibling),
    u(
      (a) => {
        var s = o(K.base, e.class),
          d = K.ring,
          l = z(e.mechanicType, "ring", e.ring),
          c = o(K.core, e.classCore, K[`core__${e.core}`]),
          u = z(e.mechanicType, "core", e.core);
        return (
          s !== a.e && m(t, (a.e = s)),
          d !== a.t && m(r, (a.t = d)),
          l !== a.a && i(r, "background-image", (a.a = l)),
          c !== a.o && m(n, (a.o = c)),
          u !== a.i && i(n, "background-image", (a.i = u)),
          a
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0 },
    ),
    t
  );
  var t, r, n;
}
var F = {
    base: "AbilityWidget_3cce7c68",
    container: "AbilityWidget_container_b82e5787",
    base__disabled: "AbilityWidget_base__disabled_21add7eb",
    shake: "AbilityWidget_shake_21add7eb",
    composition: "AbilityWidget_composition_56ea6cec",
    glow: "AbilityWidget_glow_c1e5ef",
    base__ready: "AbilityWidget_base__ready_21add7eb",
    base__notReady: "AbilityWidget_base__notReady_21add7eb",
    base__activated: "AbilityWidget_base__activated_21add7eb",
    fadeOut: "AbilityWidget_fadeOut_21add7eb",
    shadow: "AbilityWidget_shadow_96e3351d",
    flash: "AbilityWidget_flash_f523b0f2",
    flashPulse: "AbilityWidget_flashPulse_21add7eb",
    pulse: "AbilityWidget_pulse_b61d34d5",
    pulse__activated: "AbilityWidget_pulse__activated_d9f05f38",
    pulseActivated: "AbilityWidget_pulseActivated_21add7eb",
    pulse__available: "AbilityWidget_pulse__available_3be1240b",
    pulseAvailable: "AbilityWidget_pulseAvailable_21add7eb",
    default: "AbilityWidget_default_e82a2814",
    base__preBattle: "AbilityWidget_base__preBattle_21add7eb",
    base__cooldown: "AbilityWidget_base__cooldown_21add7eb",
    base__deploying: "AbilityWidget_base__deploying_21add7eb",
    init: "AbilityWidget_init_950847d8",
    fadeIn: "AbilityWidget_fadeIn_21add7eb",
  },
  M = l("<div><div><div></div><div><div></div><div></div></div></div></div>"),
  H = {
    [j.PRE_BATTLE]: { core: "init", ring: "init" },
    [j.DEPLOYING]: { core: "init", ring: "init" },
    [j.NOT_READY]: { core: "ready", ring: "init" },
    [j.READY]: { core: "ready", ring: "init" },
    [j.COOLDOWN]: { core: "init", ring: "init" },
    [j.DISABLED]: { core: "disabled", ring: "disabled" },
  };
function Q(e) {
  const t = () => e.state === j.COOLDOWN && !e.isRunning,
    i = () => (t() ? j.READY : e.state);
  return (
    (n = M()),
    (s = n.firstChild),
    (d = s.firstChild),
    (l = d.nextSibling),
    (c = l.firstChild),
    (_ = c.nextSibling),
    a(
      l,
      r(q, {
        get core() {
          return H[i()].core;
        },
        get ring() {
          return H[i()].ring;
        },
        get mechanicType() {
          return e.mechanicType;
        },
        get classCore() {
          return o(
            F.pulse,
            (e.state === j.NOT_READY || e.state === j.READY) && F.pulse__available,
            t() && F.pulse__activated,
          );
        },
        get class() {
          return F.default;
        },
      }),
      _,
    ),
    a(
      l,
      r(q, {
        core: "init",
        get mechanicType() {
          return e.mechanicType;
        },
        get class() {
          return F.init;
        },
        ring: "init",
      }),
      _,
    ),
    a(l, () => e.children, _),
    a(
      l,
      r(E, {
        get state() {
          return e.hotKey.state;
        },
        get key() {
          return e.hotKey.key;
        },
        get pressTime() {
          return e.hotKey.pressTime;
        },
      }),
      null,
    ),
    u(
      (r) => {
        var a = o(F.base, F[`base__${i()}`], t() && F.base__activated, e?.class),
          u = F.container,
          g = F.shadow,
          b = F.composition,
          h = F.glow,
          p = F.flash;
        return (
          a !== r.e && m(n, (r.e = a)),
          u !== r.t && m(s, (r.t = u)),
          g !== r.a && m(d, (r.a = g)),
          b !== r.o && m(l, (r.o = b)),
          h !== r.i && m(c, (r.i = h)),
          p !== r.n && m(_, (r.n = p)),
          r
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0 },
    ),
    n
  );
  var n, s, d, l, c, _;
}
var J = {
  [j.PRE_BATTLE]: g.unavailable,
  [j.READY]: g.default,
  [j.NOT_READY]: g.unavailable,
  [j.COOLDOWN]: g.hidden,
  [j.DEPLOYING]: g.hidden,
  [j.DISABLED]: g.hidden,
};
function X(e) {
  if (e.hidden) return g.hidden;
  const t = J[e.state];
  return e.unassigned && t !== g.hidden ? g.unassigned : t;
}
var [Z, ee] = _("MenacingGazeAbilityProviderRaw")((e) => {
    const t = I(e),
      i = y(e, "hotKeys"),
      r = () => i.find((e) => "activate" === e.command),
      n = () => r()?.keyName ?? "";
    return {
      ...t,
      cooldownTimer: I(e, "cooldownTimer"),
      cooldown: () => t.state() === j.COOLDOWN || t.state() === j.DEPLOYING,
      hotKey: () => ({
        key: n(),
        state: X({ state: t.state(), hidden: !t.hotKeyVisible(), unassigned: "" === n() }),
        pressTime: r()?.pressTime ?? 0,
      }),
    };
  }),
  te = t(
    Z,
    S,
    v(() => ({
      rootId: e
        .resolve("aliases")
        .read((e) => e.battle.shared.vehicle_mechanics.menacing_gaze.ability("resId")),
    })),
  ),
  [ie, re] = _("MenacingGazeProgressProviderRaw")((e) => {
    const t = I(e),
      i = y(e, "buffs");
    return { ...t, timer: I(e, "timer"), buffs: i };
  }),
  ne = t(
    ie,
    S,
    v(() => ({
      rootId: e
        .resolve("aliases")
        .read((e) => e.battle.shared.vehicle_mechanics.menacing_gaze.progress("resId")),
    })),
  ),
  ae = (function () {
    const e = "undefined" != typeof document && document.createElement("link").relList;
    return e && e.supports && e.supports("modulepreload") ? "modulepreload" : "preload";
  })(),
  se = {},
  oe = function (e, t, i) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      const e = document.getElementsByTagName("link"),
        a = document.querySelector("meta[property=csp-nonce]"),
        s = a?.nonce || a?.getAttribute("nonce");
      ((n = t.map((t) => {
        if (
          ((t = (function (e, t) {
            return new URL(e, t).href;
          })(t, i)),
          t in se)
        )
          return;
        se[t] = !0;
        const r = t.endsWith(".css"),
          n = r ? '[rel="stylesheet"]' : "";
        if (i)
          for (let i = e.length - 1; i >= 0; i--) {
            const n = e[i];
            if (n.href === t && (!r || "stylesheet" === n.rel)) return;
          }
        else if (document.querySelector(`link[href="${t}"]${n}`)) return;
        const a = document.createElement("link");
        return (
          (a.rel = r ? "stylesheet" : ae),
          r || (a.as = "script"),
          (a.crossOrigin = ""),
          (a.href = t),
          s && a.setAttribute("nonce", s),
          document.head.appendChild(a),
          r
            ? new Promise((e, i) => {
                (a.addEventListener("load", e),
                  a.addEventListener("error", () =>
                    i(new Error(`Unable to preload CSS for ${t}`)),
                  ));
              })
            : void 0
        );
      })),
        (r = Promise.all(
          n.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: "fulfilled", value: e }),
              (e) => ({ status: "rejected", reason: e }),
            ),
          ),
        )));
    }
    var n;
    function a(e) {
      const t = new Event("vite:preloadError", { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return r.then((t) => {
      for (const e of t || []) "rejected" === e.status && a(e.reason);
      return e().catch(a);
    });
  },
  de = d(() => oe(() => import("../chunks/entry.js"), __vite__mapDeps([0, 1]), import.meta.url)),
  le = d(() => oe(() => import("../chunks/entry2.js"), __vite__mapDeps([0, 2]), import.meta.url));
var ce = { inactive: 0, ready: 1, penetrationBonus: 3, nonPenetrationBonus: 5, waitingResult: 8 },
  [ue, _e] = _("ShellCalibrationClipProvider")((e) => {
    const t = I(e),
      i = w();
    return {
      ...t,
      isOverpower() {
        return this.stateIs("penetrationBonus") || this.stateIs("nonPenetrationBonus");
      },
      stateIs(e) {
        const i = t.calibrationState(),
          r = ce[e];
        return (i & r) === r;
      },
      reloadStatus: i.root.reloadStatus,
      reloadTimer: i.reloadTimer,
    };
  }),
  ge = t(
    ue,
    S,
    v(() => ({
      rootId: e.resolve("aliases").read((e) => e.battle.shared.clip.shell_calibration("resId")),
    })),
  ),
  be = d(() => oe(() => import("../chunks/drum.js"), __vite__mapDeps([0, 3]), import.meta.url));
function he(e) {
  return r(ge, {
    get initialOptions() {
      return s(() => !!e.rootId)() ? { rootId: e.rootId } : void 0;
    },
    get children() {
      return r(c, {
        get children() {
          return r(be, {});
        },
      });
    },
  });
}
function pe() {
  (!(function ({
    rootId: e,
    anchor: t = document.getElementById("crosshair"),
    position: i = "append",
  } = {}) {
    f(() => r(he, { rootId: e }), { anchor: t, position: i });
  })(),
    f(
      () =>
        r(te, {
          get children() {
            return r(c, {
              get children() {
                return r(de, {});
              },
            });
          },
        }),
      { anchor: document.getElementById("mechanicsSlotRight"), position: "append" },
    ),
    f(
      () =>
        r(ne, {
          get children() {
            return r(c, {
              get children() {
                return r(le, {});
              },
            });
          },
        }),
      { anchor: document.getElementById("centralSlot"), position: "append" },
    ));
}
function ye() {
  return (pe(), null);
}
function ve() {
  const e = Y();
  return r(n, {
    get when() {
      return s(() => !!e.isAlive())() && e.isFPV();
    },
    get children() {
      return r(ye, {});
    },
  });
}
function me() {
  return (
    (function () {
      const e = document.getElementById("crosshair");
      if (!e) return null;
      const t = W();
      e.classList.forEach((t) => {
        t.startsWith("crosshair__type-") && e.classList.remove(t);
      });
      const i = (e) => `crosshair__type-${e}`;
      (A(
        h(t.typeAsString, (t, r) => {
          (r && e.classList.remove(i(r)), e.classList.add(i(t)));
        }),
      ),
        A(() => {
          G.has(t.type()) ? (e.style.display = "none") : e.style.removeProperty("display");
        }));
    })(),
    r($, {
      get children() {
        return r(ve, {});
      },
    })
  );
}
function fe() {
  const e = C();
  return (
    A(() => {
      !e.overlays.isGuiVisible() || e.battle.isLoading()
        ? (document.body.style.display = "none")
        : document.body.style.removeProperty("display");
    }),
    null
  );
}
function Ae() {
  return ((document.body.style.display = "none"), null);
}
function Ee() {
  return r(k, {
    get fallback() {
      return r(Ae, {});
    },
    get children() {
      return [
        r(fe, {}),
        r(D, {
          get children() {
            return r(R, {
              get children() {
                return r(me, {});
              },
            });
          },
        }),
      ];
    },
  });
}
function Ie() {
  return r(U, {
    get children() {
      return r(Ee, {});
    },
  });
}
p(() => r(Ie, {}), { root: document.getElementById("root") });
export { Q as i, re as n, ee as r, _e as t };
