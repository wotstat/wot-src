import {
  $ as t,
  B as e,
  D as r,
  F as n,
  G as a,
  H as o,
  I as s,
  K as i,
  L as l,
  M as d,
  N as u,
  O as c,
  P as p,
  R as f,
  S as g,
  T as h,
  V as m,
  W as y,
  X as v,
  Y as w,
  Z as x,
  a as C,
  b as _,
  et as b,
  i as I,
  j as M,
  k as D,
  m as S,
  nt as H,
  q as T,
  r as V,
  rt as B,
  t as $,
  tt as A,
  u as P,
  w as k,
  x as Z,
  z as E,
} from "./lib.js";
import { t as F } from "../main/bundle.js";
function R(t, e, r, n = "regular") {
  const [a, o] = v(r),
    [s, i] = v(e),
    [l, d] = v(t);
  return {
    type: "loading",
    kind: n,
    startTime: l,
    setStartTime: d,
    duration: s,
    setDuration: i,
    percent: a,
    setPercent: o,
  };
}
var q = () => ({ type: "empty" }),
  L = () => ({ type: "loaded" });
var O = i();
function j(t) {
  const e = (function (t) {
    const [e, r] = D([]),
      [n, a] = v(void 0),
      [o, s] = v(t.restAmmo),
      [i, l] = v(0),
      d = I(k),
      [u, c] = v(!1),
      [p, f] = v(void 0);
    (w(() => {
      r(_(t.max, q));
    }),
      w(() => {
        s(t.restAmmo);
      }),
      T(() => {
        const t = e.reduce((t, e) => ("loading" === e.type && t.push(e), t), []);
        0 !== t.length &&
          (d.run((e, r) => {
            for (const n of t) n.setPercent(C(r - n.startTime(), n.duration()));
          }),
          A(d.pause));
      }));
    const h = () => g(0, o() - 1, e.length - 1),
      m = (t) => g(0, h(), t);
    function y(t) {
      a(m(t));
    }
    return {
      slots: e,
      current: n,
      canLoadMaxIndex: h,
      lastSlotIndex: () => e.length - 1,
      rotating: p,
      reloading: u,
      setReloading: c,
      restAmmo: o,
      clipAmmo: i,
      init(t) {
        (this.updateRest(t), this.updateCurrent(t));
      },
      reloadAll(t, n, a) {
        const o = h();
        for (let s = 0; s < e.length; s++) {
          const i = e[s];
          s > o
            ? "empty" !== i.type && r(s, q())
            : "loading" === i.type
              ? (i.setPercent(C(n, a)), i.setStartTime(t), i.setDuration(a))
              : r(s, R(t, a, 0));
        }
        c(!0);
      },
      reloadDone() {
        for (let t = 0; t < e.length; t++) "loading" === e[t].type && r(t, L());
        c(!1);
      },
      rotateDone() {
        f(void 0);
      },
      rotate(t, e) {
        const r = n();
        void 0 !== r && r !== (t = m(t)) && f({ from: r, to: t, reason: e });
      },
      updateCurrent(t) {
        y(0 === t ? h() : t - 1);
      },
      updateRest(t) {
        for (let n = (t = g(0, e.length, t)); n < e.length; n++) "empty" !== e[n].type && r(n, q());
        for (let n = 0; n < t; n++) "empty" === e[n].type && r(n, L());
        l(t);
      },
    };
  })(t);
  return a(O.Provider, {
    value: e,
    get children() {
      return t.children;
    },
  });
}
var G = S(O, j.name),
  U = "Drum_missed_21234779",
  z = "Drum_e5daed2c",
  W = "Drum_items_519eb236",
  K = "Drum_shellWrapper_2f1eb74b",
  N = "Drum_shell_7906bb4d",
  X = "Drum_overpowerShell_ca112e1d",
  Y = "Drum_potential_65ff7a83",
  J = "Drum_shellUpEffect_d803a583",
  Q = f(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="rgba(0, 0, 0, 0.4)"></path><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="rgba(255,255,255, 0.6)"stroke="rgba(0, 0, 0, 0.2)"stroke-width="1"></path><defs><clipPath><rect x="0"width="6rem"height="14rem"fill="#000"></rect></clipPath></defs></svg>',
  ),
  tt = f(
    '<svg width="6rem"height="15rem"viewBox="0 0 5 15"fill="none"xmlns="http://www.w3.org/2000/svg"stroke="rgba(0, 0, 0, 0.2)"stroke-width="1"><path d="M0.00010728 7.5C0.00010728 4.5 1.66677 2.66667 2.50011 2C3.33344 2.5 5.00011 4.5 5.00011 7.5V15H2.50011H0.00010728V7.5Z"fill="#1B2EFC"></path><path d="M0.000292814 5.5C0.000292814 2.5 1.66696 0.666667 2.50029 0C3.33363 0.5 5.00029 2.5 5.00029 5.5V13H2.50029H0.000292814V5.5Z"fill="#FF4D00"></path><path d="M0.00010728 6.5C0.00010728 3.5 1.66677 1.66667 2.50011 1C3.33344 1.5 5.00011 3.5 5.00011 6.5V14H2.50011H0.00010728V6.5Z"fill="white"></path><path d="M0.00010728 6.5C0.00010728 3.5 1.66677 1.66667 2.50011 1C3.33344 1.5 5.00011 3.5 5.00011 6.5V14H2.50011H0.00010728V6.5Z"fill="url(#paint0_linear_6757_26506)"></path><defs><linearGradient id="paint0_linear_6757_26506"x1="2.44922"y1="13.4966"x2="-3.69847"y2="4.88568"gradientUnits="userSpaceOnUse"><stop stop-color="#FFEB99"></stop><stop offset="1"stop-color="white"></stop></linearGradient></defs></svg>',
  ),
  et = f(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"stroke="rgba(0, 0, 0, 0.2)"stroke-width="1"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="#8DBF29"></path></svg>',
  ),
  rt = f(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="#fff"></path></svg>',
  ),
  nt = f(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="rgba(0, 0, 0, 0.4)"></path></svg>',
  );
function at(e) {
  const [r, n] = B(e, ["percent"]),
    a = x();
  return (
    (o = Q()),
    (i = o.firstChild.nextSibling),
    (l = i.nextSibling.firstChild),
    (d = l.firstChild),
    s(
      o,
      t(
        {
          get class() {
            return c(N, e.class);
          },
        },
        n,
      ),
      !0,
      !0,
    ),
    p(i, "clip-path", `url(#fill-clip-${a})`),
    p(l, "id", `fill-clip-${a}`),
    w(() => p(d, "y", 13 * (1 - g(0, 1, r.percent)))),
    o
  );
  var o, i, l, d;
}
function ot(e) {
  const [r, n] = B(e, ["type"]);
  return [
    a(o, {
      get when() {
        return "overpower" === r.type;
      },
      get children() {
        var r = tt();
        return (
          s(
            r,
            t(
              {
                get class() {
                  return c(N, e.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
    a(o, {
      get when() {
        return "regular" === r.type;
      },
      get children() {
        var r = et();
        return (
          s(
            r,
            t(
              {
                get class() {
                  return c(N, e.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
    a(o, {
      get when() {
        return "white" === r.type;
      },
      get children() {
        var r = rt();
        return (
          s(
            r,
            t(
              {
                get class() {
                  return c(N, e.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
    a(o, {
      get when() {
        return "empty" === r.type;
      },
      get children() {
        var r = nt();
        return (
          r.firstChild,
          s(
            r,
            t(
              {
                get class() {
                  return c(N, e.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
  ];
}
var st = f("<div></div>"),
  it = f("<div><div></div></div>"),
  lt = 7 / 90,
  dt = lt * (180 / Math.PI),
  ut = (t) => Math.round(1e3 * t) / 1e3;
function ct() {
  const t = G(),
    r = (e) => (t.lastSlotIndex() - e) * dt,
    o = F(),
    s = () => r(t.current() ?? 0),
    [i, l] = v(s()),
    u = V();
  return (
    H(() => {
      (t.init(o.quantityInClip()),
        l(s()),
        o.quantityInClip() < 1 &&
          t.reloadAll(
            o.reloadTimer.startTimestamp(),
            o.reloadTimer.elapsed(),
            o.reloadTimer.duration(),
          ));
    }),
    T(
      b(
        [
          o.quantityInClip,
          o.reloadStatus,
          o.reloadTimer.startTimestamp,
          o.reloadTimer.duration,
          t.canLoadMaxIndex,
        ],
        ([e, r]) => {
          ("ready" === r && (u.pause(), t.reloadDone(), l(s())),
            e > 0
              ? (t.rotate(e - 1, "rotation"),
                t.updateRest(e),
                t.updateCurrent(e),
                t.setReloading(!1))
              : ("reloading" === r &&
                  t.reloadAll(
                    o.reloadTimer.startTimestamp(),
                    o.reloadTimer.elapsed(),
                    o.reloadTimer.duration(),
                  ),
                t.rotate(t.canLoadMaxIndex(), "reloading"),
                t.updateCurrent(e)));
        },
        { defer: !0 },
      ),
    ),
    w(
      b(t.rotating, (e) => {
        if ((u.pause(), !e || e.from === e.to)) return (t.rotateDone(), l(s()));
        if ((A(u.pause), e.from < e.to || "reloading" === e.reason)) {
          const t = u.now() + 300;
          return void u.run((n, a) => {
            const o = g(0, 1, Math.max(0, a - t) / 500),
              s = r(e.from);
            l(s + (r(e.to) - s) * o);
          });
        }
        u.run((t, n) => {
          const a = o.reloadTimer.startTimestamp() + o.reloadTimer.duration() - 500,
            s = g(0, 1, Math.max(0, n - a) / 500),
            i = r(e.from);
          l(i + (r(e.to) - i) * s);
        });
      }),
    ),
    (c = st()),
    d(
      c,
      a(e, {
        get each() {
          return t.slots;
        },
        children: (e, r) =>
          a(pt, {
            slot: e,
            get slotIndex() {
              return r();
            },
            get position() {
              return (function () {
                const e = t.slots.length;
                if (0 === e) return [];
                const r = new Array(e);
                for (let t = 0; t < e; t++) {
                  const n = Math.PI / 2 + lt * (e - t - 1);
                  r[t] = {
                    x: ut(90 * Math.cos(n)),
                    y: ut(90 * Math.sin(n)),
                    rotation: ut((n - Math.PI / 2) * (180 / Math.PI)),
                  };
                }
                return r;
              })()[r()];
            },
          }),
      }),
    ),
    w(
      (t) => {
        var e = W,
          r = `rotate(-${i()}deg)`;
        return (e !== t.e && M(c, (t.e = e)), r !== t.t && n(c, "transform", (t.t = r)), t);
      },
      { e: void 0, t: void 0 },
    ),
    c
  );
  var c;
}
function pt(t) {
  const [e, n] = v(1),
    o = V();
  w(
    b(
      () => t.slot.type,
      (t, e) => {
        if ("loading" === e && "loaded" === t) {
          const t = o.now();
          o.run((e, a) => {
            n(
              (function (t) {
                if (t < 0.5) {
                  const e = 2 * t;
                  return r.easeInCubic(e);
                }
                {
                  const e = 2 * (1 - t);
                  return r.easeOutCubic(e);
                }
              })(Math.min(1, (a - t) / 300)),
            );
          });
        }
      },
    ),
  );
  const s = F(),
    i = G();
  return (
    (c = st()),
    d(
      c,
      a(y, {
        get children() {
          return [
            a(m, {
              get when() {
                return "empty" === t.slot.type;
              },
              get children() {
                return a(vt, {});
              },
            }),
            a(m, {
              get when() {
                return "loaded" === t.slot.type;
              },
              get children() {
                return [
                  a(mt, {}),
                  a(ot, {
                    type: "white",
                    get style() {
                      return {
                        display: 1 === e() ? "none" : "flex",
                        position: "absolute",
                        opacity: e(),
                      };
                    },
                  }),
                ];
              },
            }),
            a(m, {
              get when() {
                return u(() => "loading" === t.slot.type)() && t.slot;
              },
              children: (t) =>
                a(yt, {
                  get slot() {
                    return t();
                  },
                }),
            }),
          ];
        },
      }),
      null,
    ),
    d(
      c,
      a(gt, {
        get state() {
          return "loaded" !== t.slot.type
            ? "empty"
            : t.slotIndex !== i.lastSlotIndex() && s.stateIs("waitingResult")
              ? "potential"
              : s.isOverpower() && t.slotIndex === i.current()
                ? "overpower"
                : t.slotIndex !== i.lastSlotIndex() && i.clipAmmo() > 1
                  ? "potential"
                  : "missed";
        },
      }),
      null,
    ),
    w(
      (e) => {
        var r = K,
          n = (() => {
            const { x: e, y: r, rotation: n } = t.position;
            return `\n            transform: translate(-50%, -50%) translate(${e}rem, ${r}rem) rotate(${n}deg);\n        `;
          })(),
          a = t.slot.type,
          o = t.slotIndex;
        return (
          r !== e.e && M(c, (e.e = r)),
          (e.t = l(c, n, e.t)),
          a !== e.a && p(c, "data-type", (e.a = a)),
          o !== e.o && p(c, "data-slot-index", (e.o = o)),
          e
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0 },
    ),
    c
  );
  var c;
}
function ft() {
  let t;
  const e = V();
  return (
    T(function () {
      t &&
        e.tween(
          250,
          (e) => {
            ((t.style.display = "block"), (t.style.opacity = String(e)));
          },
          {
            delay: 250,
            onDone: () =>
              e.tween(
                250,
                (e) => {
                  t.style.opacity = String(1 - e);
                },
                {
                  onDone: () => {
                    t.style.display = "none";
                  },
                },
              ),
          },
        );
    }),
    (r = st()),
    "function" == typeof t ? E(t, r) : (t = r),
    w(() => M(r, J)),
    r
  );
  var r;
}
function gt(t) {
  const e = V(),
    r = V(),
    n = V(),
    s = V();
  let i, l, d;
  return (
    T(
      b(
        () => t.state,
        (r) => {
          queueMicrotask(() => {
            d &&
              l &&
              ("potential" !== r
                ? "overpower" === r &&
                  ((d.style.display = "flex"),
                  e.tween(250, (t) => {
                    l.style.opacity = String(t);
                    const e = Math.max(0, ht(t));
                    d.style.transform = `translate(-50%, ${d.clientHeight - h(14) * e}px)`;
                  }),
                  n.tween(
                    100,
                    (t) => {
                      d.style.opacity = String(1 - t);
                    },
                    {
                      delay: 150,
                      onDone: () => {
                        d.style.display = "none";
                      },
                    },
                  ))
                : d &&
                  ((d.style.transform = "translate(-50%, 100%)"),
                  "potential" === t.state &&
                    ((d.style.display = "flex"),
                    "1" !== d.style.opacity &&
                      e.tween(400, (t) => {
                        d.style.opacity = String(t);
                      }))));
          });
        },
      ),
    ),
    [
      a($, {
        onExit: function (t) {
          if (!l) return t();
          s.tween(
            500,
            (t) => {
              l.style.opacity = String(1 - t);
            },
            { onDone: t },
          );
        },
        get children() {
          return a(o, {
            get when() {
              return "overpower" === t.state;
            },
            get children() {
              return [
                a(ot, {
                  type: "overpower",
                  ref(t) {
                    "function" == typeof l ? l(t) : (l = t);
                  },
                  get class() {
                    return X;
                  },
                }),
                a(ft, {}),
              ];
            },
          });
        },
      }),
      a($, {
        onExit: function (e) {
          return i
            ? "missed" !== t.state
              ? ((i.style.display = "none"), void e())
              : ((i.style.display = "flex"),
                void r.tween(500, Z, {
                  onDone: () => {
                    (e(), (i.style.display = "none"));
                  },
                }))
            : e();
        },
        get children() {
          return a(o, {
            get when() {
              return "potential" === t.state || "overpower" === t.state;
            },
            get children() {
              var t = it(),
                e = t.firstChild;
              "function" == typeof d ? E(d, t) : (d = t);
              return (
                "function" == typeof i ? E(i, e) : (i = e),
                w(
                  (r) => {
                    var n = Y,
                      a = U;
                    return (n !== r.e && M(t, (r.e = n)), a !== r.t && M(e, (r.t = a)), r);
                  },
                  { e: void 0, t: void 0 },
                ),
                t
              );
            },
          });
        },
      }),
    ]
  );
}
var ht = r.cubicBezier(1, 0, 0.81, 0.52);
function mt() {
  return a(ot, { type: "regular" });
}
function yt(t) {
  return a(at, {
    get percent() {
      return t.slot.percent();
    },
  });
}
function vt() {
  return a(ot, { type: "empty" });
}
var wt = "AnimatedBuff_buffImgContainer_cf5ed22e",
  xt = "AnimatedBuff_buffIcon_a798f3c3",
  Ct = "AnimatedBuff_burstImage_488995",
  _t = f("<div></div>");
function bt(t) {
  let e, r, s;
  const i = V(),
    l = V();
  return a($, {
    onEnter: function () {
      const t = e,
        n = r,
        a = s;
      t &&
        n &&
        a &&
        ((t.style.transform = "scale(1)"),
        (t.style.opacity = "1"),
        i.tween(800, (t) => {
          if (t <= 0.8) {
            const e = t / 0.8;
            ((n.style.transform = `scale(${0.5 + 0.5 * e})`),
              (n.style.opacity = String(g(0, 1, 0.6 * (1 - e)))));
          } else if (t <= 0.9) {
            const e = (t - 0.8) / 0.1;
            ((n.style.transform = `scale(${1 + 0.1 * e})`), (n.style.opacity = "1"));
          } else {
            const e = (t - 0.9) / 0.1;
            ((n.style.transform = `scale(${1.1 - 0.1 * e})`), (n.style.opacity = "1"));
          }
          if (t <= 0.8) ((a.style.opacity = "0"), (a.style.transform = "scale(1)"));
          else {
            const e = (t - 0.8) / 0.2;
            ((a.style.transform = `scale(${1 + 0.2 * e})`),
              (a.style.opacity = String(g(0, 1, 0.6 * (1 - e)))));
          }
        }));
    },
    onExit: function (t) {
      const r = e;
      if (!r) return t();
      l.tween(
        400,
        (t) => {
          const e = 1 - 0.3 * t,
            n = 1 - t;
          ((r.style.transform = `scale(${e})`), (r.style.opacity = String(n)));
        },
        { onDone: t },
      );
    },
    get children() {
      return a(o, {
        get when() {
          return t.active;
        },
        get children() {
          var o = _t();
          return (
            "function" == typeof e ? E(e, o) : (e = o),
            n(o, "top", "121rem"),
            n(o, "left", "121rem"),
            d(
              o,
              a(P, {
                ref(t) {
                  "function" == typeof r ? r(t) : (r = t);
                },
                get class() {
                  return xt;
                },
                get path() {
                  return `battle.shell_calibration.${t.type}`;
                },
              }),
              null,
            ),
            d(
              o,
              a(P, {
                ref(t) {
                  "function" == typeof s ? s(t) : (s = t);
                },
                get class() {
                  return Ct;
                },
                get path() {
                  return `battle.shell_calibration.${t.type}_eff`;
                },
                "aria-hidden": "true",
              }),
              null,
            ),
            w(() => M(o, wt)),
            o
          );
        },
      });
    },
  });
}
var It = f("<div></div>");
function Mt(t) {
  const e = F();
  return a(j, {
    get max() {
      return e.clipCapacity();
    },
    get restAmmo() {
      return e.totalAmmo();
    },
    get children() {
      var r = It();
      return (
        n(r, "width", "194rem"),
        n(r, "height", "194rem"),
        d(
          r,
          a(bt, {
            get active() {
              return e.stateIs("nonPenetrationBonus");
            },
            type: "penetration",
          }),
          null,
        ),
        d(
          r,
          a(bt, {
            get active() {
              return e.stateIs("penetrationBonus");
            },
            type: "damage",
          }),
          null,
        ),
        d(r, a(ct, {}), null),
        w(() => M(r, c(t.class, z))),
        r
      );
    },
  });
}
export { Mt as default };
