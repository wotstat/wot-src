import {
  A as e,
  B as t,
  E as r,
  F as a,
  G as s,
  H as n,
  J as i,
  M as o,
  N as u,
  O as c,
  R as g,
  S as l,
  X as d,
  Y as v,
  et as f,
  i as _,
  it as h,
  j as m,
  l as p,
  nt as b,
  q as E,
  tt as w,
  w as y,
  z as S,
} from "./lib.js";
import { n as A } from "../main/bundle.js";
var C = (function (e) {
    return (
      (e.NOT_MARKED = "notMarked"),
      (e.INCREASE = "increase"),
      (e.DECREASE_DELAY = "decreaseDelay"),
      (e.DECREASE = "decrease"),
      (e.FULL = "full"),
      e
    );
  })({}),
  R = "FadeLayer_layer_f3892220",
  M = g("<div></div>");
function T(e) {
  const [t, r] = d(h(() => e.visible)),
    [i, o] = d(!1);
  return (
    E(
      f(
        () => e.visible,
        (e) => {
          if (e) (r(!0), requestAnimationFrame(() => o(!0)));
          else {
            o(!1);
            const e = setTimeout(() => r(!1), 300);
            w(() => clearTimeout(e));
          }
        },
      ),
    ),
    s(n, {
      get when() {
        return t();
      },
      get children() {
        var t = M();
        return (
          v(
            (r) => {
              var s = c(e.class, R),
                n = e.imageUrl,
                o = i() ? "1" : "0";
              return (
                s !== r.e && m(t, (r.e = s)),
                n !== r.t && a(t, "background-image", (r.t = n)),
                o !== r.a && a(t, "opacity", (r.a = o)),
                r
              );
            },
            { e: void 0, t: void 0, a: void 0 },
          ),
          t
        );
      },
    })
  );
}
function U(e) {
  return [
    s(T, {
      get class() {
        return e.class;
      },
      get imageUrl() {
        return e.imageUrl(!0);
      },
      get visible() {
        return u(() => !!e.shown)() && !e.active;
      },
    }),
    s(T, {
      get class() {
        return e.class;
      },
      get imageUrl() {
        return e.imageUrl(!1);
      },
      get visible() {
        return u(() => !!e.shown)() && e.active;
      },
    }),
  ];
}
var D = "Buffs_b15ee87a",
  $ = "Buffs_buff_f890e076",
  B = "Buffs_iconSlot_79813f38",
  N = "Buffs_icon_d7f39b",
  P = "Buffs_value_ae3ec80e",
  k = "Buffs_value__inactive_fc84a2d0",
  F = g("<div></div>"),
  I = g("<div><div></div><div></div></div>"),
  O = e.resolve("images");
function L(e) {
  return (
    (r = F()),
    o(
      r,
      s(t, {
        get each() {
          return e.buffs;
        },
        children: (t) => {
          return (
            (r = I()),
            (n = r.firstChild),
            (i = n.nextSibling),
            o(
              n,
              s(U, {
                get class() {
                  return N;
                },
                get active() {
                  return !e.inactive;
                },
                get shown() {
                  return e.shown;
                },
                imageUrl: (e) =>
                  ((e, t) =>
                    `url(${O.readOrEmpty(`battle.mechanics.menacing_gaze.progress.buff_${e}_${t ? "inactive" : "active"}`)})`)(
                    t.name,
                    e,
                  ),
              }),
            ),
            o(i, () => t.value),
            v(
              (t) => {
                var s = $,
                  o = B,
                  u = c(P, e.inactive && k),
                  g = e.shown ? "1" : "0";
                return (
                  s !== t.e && m(r, (t.e = s)),
                  o !== t.t && m(n, (t.t = o)),
                  u !== t.a && m(i, (t.a = u)),
                  g !== t.o && a(i, "opacity", (t.o = g)),
                  t
                );
              },
              { e: void 0, t: void 0, a: void 0, o: void 0 },
            ),
            r
          );
          var r, n, i;
        },
      }),
    ),
    v(() => m(r, c(D, e.class))),
    r
  );
  var r;
}
var x = (t, r) =>
    `url(${e.resolve("images").readOrEmpty(`battle.mechanics.menacing_gaze.progress.${t}${r ? "_inactive" : ""}`)})`,
  j = "Pointer_77ee13ef",
  z = "Pointer_pointerImage_500cdfc6",
  Y = g("<div></div>");
function q(e) {
  return (
    (t = Y()),
    o(
      t,
      s(U, {
        get class() {
          return z;
        },
        get active() {
          return !e.grayscale;
        },
        get shown() {
          return e.shown;
        },
        imageUrl: (e) => x("pointer", e),
      }),
    ),
    v(
      (r) => {
        var s = c(j, e.class),
          n = `rotate(${e.angle}deg)`,
          i = e.visible ? "1" : "0";
        return (
          s !== r.e && m(t, (r.e = s)),
          n !== r.t && a(t, "transform", (r.t = n)),
          i !== r.a && a(t, "opacity", (r.a = i)),
          r
        );
      },
      { e: void 0, t: void 0, a: void 0 },
    ),
    t
  );
  var t;
}
var G = "Sector_871b5a65",
  K = "Sector_sectorBgGroup_4a8c3213",
  X = "Sector_sectorBg_ae2033b7",
  H = "Sector_flash_5dde274d",
  J = "Sector_track_59ceb91d",
  W = "Sector_fillClip_19e68d94",
  Q = "Sector_fillRotor_9651e695",
  V = "Sector_fill_3a5d60c2",
  Z = g("<div><div></div></div>"),
  ee = g("<div></div>");
function te(e) {
  const t = () => 4.5 - 9 * e.fraction,
    u = i(() => e.fraction > 0),
    [g, l] = d(!1);
  let _;
  const h = (e) => {
    _ = p(
      e,
      { scaleX: [0.5, 1, 1], opacity: [0, 1, 0] },
      { duration: 0.6, ease: "easeOut", times: [0, 0.25, 1] },
    );
  };
  let y;
  return (
    b(() => {
      y && (y.style.opacity = u() ? "1" : "0");
    }),
    E(
      f(
        u,
        (t) => {
          if (!y) return;
          e.shown && e.isFreshMark && t && r.sound("gui_abl_radar_stage_switch");
          const a = y;
          if (t)
            if (e.flashSuppressed) {
              const e = p(a, { opacity: 1 }, { duration: 0.3 });
              w(() => e.stop());
            } else {
              const e = p(a, { opacity: [0, 1, 1] }, { duration: 0.5 });
              l(!0);
              const t = setTimeout(() => l(!1), 600);
              w(() => {
                (clearTimeout(t), l(!1), e.stop(), _?.stop());
              });
            }
          else {
            const e = p(a, { opacity: 0 }, { duration: 0.3 });
            w(() => e.stop());
          }
        },
        { defer: !0 },
      ),
    ),
    (A = Z()),
    (C = A.firstChild),
    "function" == typeof y ? S(y, C) : (y = C),
    o(
      C,
      s(U, {
        get class() {
          return X;
        },
        get active() {
          return !e.grayscale;
        },
        get shown() {
          return e.shown;
        },
        imageUrl: (e) => x("segment_bg", e),
      }),
    ),
    o(
      A,
      s(T, {
        get class() {
          return J;
        },
        get imageUrl() {
          return x("progress_empty", !1);
        },
        get visible() {
          return e.shown;
        },
      }),
      null,
    ),
    o(
      A,
      s(n, {
        get when() {
          return u();
        },
        get children() {
          var r = Z(),
            n = r.firstChild;
          return (
            o(
              n,
              s(U, {
                get class() {
                  return V;
                },
                get active() {
                  return !e.grayscale;
                },
                get shown() {
                  return e.shown;
                },
                imageUrl: (e) => x("progress_filled", e),
              }),
            ),
            v(
              (e) => {
                var s = W,
                  i = `rotate(${t()}deg)`,
                  o = Q,
                  u = `rotate(${-t()}deg)`;
                return (
                  s !== e.e && m(r, (e.e = s)),
                  i !== e.t && a(r, "transform", (e.t = i)),
                  o !== e.a && m(n, (e.a = o)),
                  u !== e.o && a(n, "transform", (e.o = u)),
                  e
                );
              },
              { e: void 0, t: void 0, a: void 0, o: void 0 },
            ),
            r
          );
        },
      }),
      null,
    ),
    o(
      A,
      s(n, {
        get when() {
          return g();
        },
        get children() {
          var e = ee();
          return (
            S(h, e),
            v(
              (t) => {
                var r = H,
                  s = x("flash", !1);
                return (
                  r !== t.e && m(e, (t.e = r)),
                  s !== t.t && a(e, "background-image", (t.t = s)),
                  t
                );
              },
              { e: void 0, t: void 0 },
            ),
            e
          );
        },
      }),
      null,
    ),
    v(
      (t) => {
        var r = c(G, e.class),
          s = `rotate(${e.rotation}deg)`,
          n = K;
        return (
          r !== t.e && m(A, (t.e = r)),
          s !== t.t && a(A, "transform", (t.t = s)),
          n !== t.a && m(C, (t.a = n)),
          t
        );
      },
      { e: void 0, t: void 0, a: void 0 },
    ),
    A
  );
  var A, C;
}
var re = "Progress_sector_9583d7b9",
  ae = "Progress_pointer_b51e09df",
  se = "Progress_buffs_51afc139",
  ne = "Progress_scaled_c13a5af",
  ie = "Progress_composition_f3d8e3de",
  oe = g("<div><div><div></div></div></div>");
function ue(e) {
  const t = i(() => {
      const t = e.progress * e.sectors,
        r = Math.min(e.sectors - 1, Math.max(0, Math.ceil(t) - 1));
      return 11 * ((e.sectors - 1) / 2 - r) + 4.5 - 9 * l(0, 1, t - r);
    }),
    r = _(),
    a = h(t),
    [n, u] = d(a);
  let c = a,
    g = a,
    p = !1;
  const [b, E] = d(!1),
    w = (e) => {
      ((c = e), u(e));
    };
  (v(
    f(
      () => e.target,
      (e) => {
        0 !== e && E(!0);
      },
      { defer: !0 },
    ),
  ),
    v(
      f(t, (e) => {
        if (((g = e), !p)) {
          if (Math.abs(e - c) <= 1) return (r.pause(), w(e), void E(!1));
          ((p = !0),
            r.run((e) => {
              const t = g - c,
                a = (30 * e) / 1e3;
              if (Math.abs(t) <= a) return (w(g), (p = !1), E(!1), void r.pause());
              w(c + Math.sign(t) * a);
            }));
        }
      }),
    ));
  const y = (t) => 11 * ((e.sectors - 1) / 2 - t);
  return (
    (S = oe()),
    (A = S.firstChild),
    (C = A.firstChild),
    o(
      C,
      () =>
        Array.from({ length: e.sectors }, (t, r) =>
          s(te, {
            get class() {
              return re;
            },
            index: r,
            get rotation() {
              return y(r);
            },
            get fraction() {
              return ((e) => l(0, 1, (y(e) + 4.5 - n()) / 9))(r);
            },
            get flashSuppressed() {
              return e.fading;
            },
            get grayscale() {
              return e.fading;
            },
            get shown() {
              return e.shown;
            },
            get isFreshMark() {
              return b();
            },
          }),
        ),
      null,
    ),
    o(
      C,
      s(q, {
        get class() {
          return ae;
        },
        get angle() {
          return n();
        },
        get visible() {
          return e.progress > 0;
        },
        get grayscale() {
          return e.fading;
        },
        get shown() {
          return e.shown;
        },
      }),
      null,
    ),
    o(
      A,
      s(L, {
        get class() {
          return se;
        },
        get buffs() {
          return e.buffs;
        },
        get inactive() {
          return e.fading;
        },
        get shown() {
          return e.shown;
        },
      }),
      null,
    ),
    v(
      (t) => {
        var r = e.class,
          a = ie,
          s = ne;
        return (
          r !== t.e && m(S, (t.e = r)),
          a !== t.t && m(A, (t.t = a)),
          s !== t.a && m(C, (t.a = s)),
          t
        );
      },
      { e: void 0, t: void 0, a: void 0 },
    ),
    S
  );
  var S, A, C;
}
var ce = "Widget_progress_9915ebf8";
function ge() {
  const e = A(),
    t = _(y),
    [r, a] = d(0);
  return (
    v(
      f(
        () => [
          e.state(),
          e.progress(),
          e.timer.duration(),
          e.timer.startTimestamp(),
          e.stage(),
          e.stagesTotal(),
        ],
        ([e, r, s, n, i, o]) => {
          if ((w(() => t.pause()), o <= 0)) return void a(0);
          const u = (e) => l(0, 1, (i - 1 + e) / o);
          if (e !== C.INCREASE && e !== C.DECREASE) return void a(u(r));
          const c = e === C.INCREASE ? 1 : 0,
            g = t.now(),
            d = n + s;
          if (s <= 0 || d <= g) return void a(u(c));
          const v = l(0, 1, (g - n) / s),
            f = e === C.INCREASE ? v : 1 - v;
          (a(u(f)), t.tween(d - g, (e) => a(u(f + (c - f) * e))));
        },
      ),
    ),
    s(n, {
      get when() {
        return e.stagesTotal() > 0;
      },
      get children() {
        return s(ue, {
          get class() {
            return ce;
          },
          get sectors() {
            return e.stagesTotal();
          },
          get progress() {
            return r();
          },
          get target() {
            return e.targetId();
          },
          get fading() {
            return e.state() === C.DECREASE_DELAY || e.state() === C.DECREASE;
          },
          get shown() {
            return e.stagesTotal() > 0 && e.state() !== C.NOT_MARKED;
          },
          get buffs() {
            return e.buffs;
          },
        });
      },
    })
  );
}
export { ge as default };
