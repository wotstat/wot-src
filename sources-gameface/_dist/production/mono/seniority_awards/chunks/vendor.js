import { n as t, t as e } from "./rolldown-runtime.js";
import { Et as n, Tt as r, ft as i, mt as o, pt as a, ut as s } from "./lib.js";
var c = t(n());
if (!c.useState) throw new Error("mobx-react-lite requires React with Hooks support");
if (!o) throw new Error("mobx-react-lite@3 requires mobx at least version 6 to be available");
var u = r();
function f(t) {
  t();
}
function l(t) {
  return a(t);
}
var h,
  d,
  v = (function () {
    function t(t) {
      var e = this;
      (Object.defineProperty(this, "finalize", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: t,
      }),
        Object.defineProperty(this, "registrations", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: new Map(),
        }),
        Object.defineProperty(this, "sweepTimeout", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "sweep", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function (t) {
            (void 0 === t && (t = 1e4), clearTimeout(e.sweepTimeout), (e.sweepTimeout = void 0));
            var n = Date.now();
            (e.registrations.forEach(function (r, i) {
              n - r.registeredAt >= t && (e.finalize(r.value), e.registrations.delete(i));
            }),
              e.registrations.size > 0 && e.scheduleSweep());
          },
        }),
        Object.defineProperty(this, "finalizeAllImmediately", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function () {
            e.sweep(0);
          },
        }));
    }
    return (
      Object.defineProperty(t.prototype, "register", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (t, e, n) {
          (this.registrations.set(n, { value: e, registeredAt: Date.now() }), this.scheduleSweep());
        },
      }),
      Object.defineProperty(t.prototype, "unregister", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (t) {
          this.registrations.delete(t);
        },
      }),
      Object.defineProperty(t.prototype, "scheduleSweep", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          void 0 === this.sweepTimeout && (this.sweepTimeout = setTimeout(this.sweep, 1e4));
        },
      }),
      t
    );
  })(),
  p = new ("undefined" != typeof FinalizationRegistry ? FinalizationRegistry : v)(function (t) {
    var e;
    (null === (e = t.reaction) || void 0 === e || e.dispose(), (t.reaction = null));
  }),
  y = e((t) => {
    var e = n();
    var r =
        "function" == typeof Object.is
          ? Object.is
          : function (t, e) {
              return (t === e && (0 !== t || 1 / t == 1 / e)) || (t != t && e != e);
            },
      i = e.useState,
      o = e.useEffect,
      a = e.useLayoutEffect,
      s = e.useDebugValue;
    function c(t) {
      var e = t.getSnapshot;
      t = t.value;
      try {
        var n = e();
        return !r(t, n);
      } catch (Mt) {
        return !0;
      }
    }
    var u =
      "undefined" == typeof window ||
      void 0 === window.document ||
      void 0 === window.document.createElement
        ? function (t, e) {
            return e();
          }
        : function (t, e) {
            var n = e(),
              r = i({ inst: { value: n, getSnapshot: e } }),
              u = r[0].inst,
              f = r[1];
            return (
              a(
                function () {
                  ((u.value = n), (u.getSnapshot = e), c(u) && f({ inst: u }));
                },
                [t, n, e],
              ),
              o(
                function () {
                  return (
                    c(u) && f({ inst: u }),
                    t(function () {
                      c(u) && f({ inst: u });
                    })
                  );
                },
                [t],
              ),
              s(n),
              n
            );
          };
    t.useSyncExternalStore = void 0 !== e.useSyncExternalStore ? e.useSyncExternalStore : u;
  }),
  g = e((t, e) => {
    e.exports = y();
  })();
function m(t) {
  t.reaction = new s("observer".concat(t.name), function () {
    var e;
    ((t.stateVersion = Symbol()), null === (e = t.onStoreChange) || void 0 === e || e.call(t));
  });
}
function b(t, e) {
  void 0 === e && (e = "observed");
  var n = c.useRef(null);
  if (!n.current) {
    var r = {
      reaction: null,
      onStoreChange: null,
      stateVersion: Symbol(),
      name: e,
      subscribe: function (t) {
        return (
          p.unregister(r),
          (r.onStoreChange = t),
          r.reaction || (m(r), (r.stateVersion = Symbol())),
          function () {
            var t;
            ((r.onStoreChange = null),
              null === (t = r.reaction) || void 0 === t || t.dispose(),
              (r.reaction = null));
          }
        );
      },
      getSnapshot: function () {
        return r.stateVersion;
      },
    };
    n.current = r;
  }
  var i,
    o,
    a = n.current;
  if (
    (a.reaction || (m(a), p.register(n, a, a)),
    c.useDebugValue(a.reaction, l),
    (0, g.useSyncExternalStore)(a.subscribe, a.getSnapshot, a.getSnapshot),
    a.reaction.track(function () {
      try {
        i = t();
      } catch (e) {
        o = e;
      }
    }),
    o)
  )
    throw o;
  return i;
}
var x = "function" == typeof Symbol && Symbol.for,
  S =
    null !==
      (d =
        null === (h = Object.getOwnPropertyDescriptor(function () {}, "name")) || void 0 === h
          ? void 0
          : h.configurable) &&
    void 0 !== d &&
    d,
  w = x
    ? Symbol.for("react.forward_ref")
    : "function" == typeof c.forwardRef &&
      (0, c.forwardRef)(function (t) {
        return null;
      }).$$typeof,
  _ = x
    ? Symbol.for("react.memo")
    : "function" == typeof c.memo &&
      (0, c.memo)(function (t) {
        return null;
      }).$$typeof;
function E(t, e) {
  var n;
  if (_ && t.$$typeof === _)
    throw new Error(
      "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
    );
  var r = null !== (n = null == e ? void 0 : e.forwardRef) && void 0 !== n && n,
    i = t,
    o = t.displayName || t.name;
  if (w && t.$$typeof === w && ((r = !0), "function" != typeof (i = t.render)))
    throw new Error("[mobx-react-lite] `render` property of ForwardRef was not a function");
  var a,
    s,
    u = function (t, e) {
      return b(function () {
        return i(t, e);
      }, o);
    };
  return (
    (u.displayName = t.displayName),
    S && Object.defineProperty(u, "name", { value: t.name, writable: !0, configurable: !0 }),
    t.contextTypes && (u.contextTypes = t.contextTypes),
    r && (u = (0, c.forwardRef)(u)),
    (u = (0, c.memo)(u)),
    (a = t),
    (s = u),
    Object.keys(a).forEach(function (t) {
      P[t] || Object.defineProperty(s, t, Object.getOwnPropertyDescriptor(a, t));
    }),
    u
  );
}
var O,
  T,
  P = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
((T = u.unstable_batchedUpdates) || (T = f), i({ reactionScheduler: T }));
O = p.finalizeAllImmediately;
var j = function () {
  return (
    (j =
      Object.assign ||
      function (t) {
        for (var e, n = 1, r = arguments.length; n < r; n++)
          for (var i in (e = arguments[n]))
            Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
        return t;
      }),
    j.apply(this, arguments)
  );
};
function A(t, e) {
  var n = {};
  for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
    var i = 0;
    for (r = Object.getOwnPropertySymbols(t); i < r.length; i++)
      e.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(t, r[i]) &&
        (n[r[i]] = t[r[i]]);
  }
  return n;
}
function N(t) {
  var e = "function" == typeof Symbol && Symbol.iterator,
    n = e && t[e],
    r = 0;
  if (n) return n.call(t);
  if (t && "number" == typeof t.length)
    return {
      next: function () {
        return (t && r >= t.length && (t = void 0), { value: t && t[r++], done: !t });
      },
    };
  throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function k(t, e) {
  var n = "function" == typeof Symbol && t[Symbol.iterator];
  if (!n) return t;
  var r,
    i,
    o = n.call(t),
    a = [];
  try {
    for (; (void 0 === e || e-- > 0) && !(r = o.next()).done;) a.push(r.value);
  } catch (Mt) {
    i = { error: Mt };
  } finally {
    try {
      r && !r.done && (n = o.return) && n.call(o);
    } finally {
      if (i) throw i.error;
    }
  }
  return a;
}
function I(t, e, n) {
  if (n || 2 === arguments.length)
    for (var r, i = 0, o = e.length; i < o; i++)
      (!r && i in e) || (r || (r = Array.prototype.slice.call(e, 0, i)), (r[i] = e[i]));
  return t.concat(r || Array.prototype.slice.call(e));
}
var C = {},
  D = "xstate.guard";
function R(t) {
  return Object.keys(t);
}
function L(t, e, n) {
  void 0 === n && (n = ".");
  var r = U(t, n),
    i = U(e, n);
  return nt(i)
    ? !!nt(r) && i === r
    : nt(r)
      ? r in i
      : R(r).every(function (t) {
          return t in i && L(r[t], i[t]);
        });
}
function V(t) {
  try {
    return nt(t) || "number" == typeof t ? "".concat(t) : t.type;
  } catch (e) {
    throw new Error("Events must be strings or objects with a string event.type property.");
  }
}
function M(t, e) {
  try {
    return tt(t) ? t : t.toString().split(e);
  } catch (n) {
    throw new Error("'".concat(t, "' is not a valid state path."));
  }
}
function U(t, e) {
  return "object" == typeof (n = t) &&
    "value" in n &&
    "context" in n &&
    "event" in n &&
    "_event" in n
    ? t.value
    : tt(t)
      ? $(t)
      : "string" != typeof t
        ? t
        : $(M(t, e));
  var n;
}
function $(t) {
  if (1 === t.length) return t[0];
  for (var e = {}, n = e, r = 0; r < t.length - 1; r++)
    r === t.length - 2 ? (n[t[r]] = t[r + 1]) : ((n[t[r]] = {}), (n = n[t[r]]));
  return e;
}
function F(t, e) {
  for (var n = {}, r = R(t), i = 0; i < r.length; i++) {
    var o = r[i];
    n[o] = e(t[o], o, t, i);
  }
  return n;
}
function z(t, e, n) {
  var r,
    i,
    o = {};
  try {
    for (var a = N(R(t)), s = a.next(); !s.done; s = a.next()) {
      var c = s.value,
        u = t[c];
      n(u) && (o[c] = e(u, c, t));
    }
  } catch (f) {
    r = { error: f };
  } finally {
    try {
      s && !s.done && (i = a.return) && i.call(a);
    } finally {
      if (r) throw r.error;
    }
  }
  return o;
}
var B = function (t) {
  return function (e) {
    var n,
      r,
      i = e;
    try {
      for (var o = N(t), a = o.next(); !a.done; a = o.next()) {
        i = i[a.value];
      }
    } catch (s) {
      n = { error: s };
    } finally {
      try {
        a && !a.done && (r = o.return) && r.call(o);
      } finally {
        if (n) throw n.error;
      }
    }
    return i;
  };
};
function J(t) {
  return t
    ? nt(t)
      ? [[t]]
      : q(
          R(t).map(function (e) {
            var n = t[e];
            return "string" == typeof n || (n && Object.keys(n).length)
              ? J(t[e]).map(function (t) {
                  return [e].concat(t);
                })
              : [[e]];
          }),
        )
    : [[]];
}
function q(t) {
  var e;
  return (e = []).concat.apply(e, I([], k(t), !1));
}
function G(t) {
  return tt(t) ? t : [t];
}
function Y(t) {
  return void 0 === t ? [] : G(t);
}
function H(t, e, n) {
  var r, i;
  if (et(t)) return t(e, n.data);
  var o = {};
  try {
    for (var a = N(Object.keys(t)), s = a.next(); !s.done; s = a.next()) {
      var c = s.value,
        u = t[c];
      et(u) ? (o[c] = u(e, n.data)) : (o[c] = u);
    }
  } catch (f) {
    r = { error: f };
  } finally {
    try {
      s && !s.done && (i = a.return) && i.call(a);
    } finally {
      if (r) throw r.error;
    }
  }
  return o;
}
function X(t) {
  return t instanceof Promise || !(null === t || (!et(t) && "object" != typeof t) || !et(t.then));
}
function K(t, e) {
  var n,
    r,
    i = k([[], []], 2),
    o = i[0],
    a = i[1];
  try {
    for (var s = N(t), c = s.next(); !c.done; c = s.next()) {
      var u = c.value;
      e(u) ? o.push(u) : a.push(u);
    }
  } catch (f) {
    n = { error: f };
  } finally {
    try {
      c && !c.done && (r = s.return) && r.call(s);
    } finally {
      if (n) throw n.error;
    }
  }
  return [o, a];
}
function W(t, e) {
  return F(t.states, function (t, n) {
    if (t) {
      var r = (nt(e) ? void 0 : e[n]) || (t ? t.current : void 0);
      if (r) return { current: r, states: W(t, r) };
    }
  });
}
function Q(t, e, n, r) {
  return t
    ? n.reduce(function (t, n) {
        var i,
          o,
          a = n.assignment,
          s = { state: r, action: n, _event: e },
          c = {};
        if (et(a)) c = a(t, e.data, s);
        else
          try {
            for (var u = N(R(a)), f = u.next(); !f.done; f = u.next()) {
              var l = f.value,
                h = a[l];
              c[l] = et(h) ? h(t, e.data, s) : h;
            }
          } catch (d) {
            i = { error: d };
          } finally {
            try {
              f && !f.done && (o = u.return) && o.call(u);
            } finally {
              if (i) throw i.error;
            }
          }
        return Object.assign({}, t, c);
      }, t)
    : t;
}
var Z = function () {};
function tt(t) {
  return Array.isArray(t);
}
function et(t) {
  return "function" == typeof t;
}
function nt(t) {
  return "string" == typeof t;
}
function rt(t, e) {
  if (t)
    return nt(t)
      ? { type: D, name: t, predicate: e ? e[t] : void 0 }
      : et(t)
        ? { type: D, name: t.name, predicate: t }
        : t;
}
var it,
  ot,
  at = (function () {
    return ("function" == typeof Symbol && Symbol.observable) || "@@observable";
  })();
function st(t) {
  try {
    return "__xstatenode" in t;
  } catch (e) {
    return !1;
  }
}
function ct(t, e) {
  return nt(t) || "number" == typeof t ? j({ type: t }, e) : t;
}
function ut(t, e) {
  if (!nt(t) && "$$type" in t && "scxml" === t.$$type) return t;
  var n = ct(t);
  return j({ name: n.type, data: n, $$type: "scxml", type: "external" }, e);
}
function ft(t, e) {
  return G(e).map(function (e) {
    return void 0 === e || "string" == typeof e || st(e)
      ? { target: e, event: t }
      : j(j({}, e), { event: t });
  });
}
function lt(t, e, n, r, i) {
  var o = t.options.guards,
    a = { state: i, cond: e, _event: r };
  if ("xstate.guard" === e.type)
    return ((null == o ? void 0 : o[e.name]) || e.predicate)(n, r.data, a);
  var s = o[e.type];
  if (!s)
    throw new Error(
      "Guard '".concat(e.type, "' is not implemented on machine '").concat(t.id, "'."),
    );
  return s(n, r.data, a);
}
function ht(t) {
  return "string" == typeof t ? { type: t } : t;
}
function dt(t, e, n) {
  if ("object" == typeof t) return t;
  var r = function () {};
  return { next: t, error: e || r, complete: n || r };
}
(!(function (t) {
  ((t.Start = "xstate.start"),
    (t.Stop = "xstate.stop"),
    (t.Raise = "xstate.raise"),
    (t.Send = "xstate.send"),
    (t.Cancel = "xstate.cancel"),
    (t.NullEvent = ""),
    (t.Assign = "xstate.assign"),
    (t.After = "xstate.after"),
    (t.DoneState = "done.state"),
    (t.DoneInvoke = "done.invoke"),
    (t.Log = "xstate.log"),
    (t.Init = "xstate.init"),
    (t.Invoke = "xstate.invoke"),
    (t.ErrorExecution = "error.execution"),
    (t.ErrorCommunication = "error.communication"),
    (t.ErrorPlatform = "error.platform"),
    (t.ErrorCustom = "xstate.error"),
    (t.Update = "xstate.update"),
    (t.Pure = "xstate.pure"),
    (t.Choose = "xstate.choose"));
})(it || (it = {})),
  (function (t) {
    ((t.Parent = "#_parent"), (t.Internal = "#_internal"));
  })(ot || (ot = {})));
var vt = it.Start,
  pt = it.Stop,
  yt = it.Raise,
  gt = it.Send,
  mt = it.Cancel,
  bt = it.NullEvent,
  xt = it.Assign,
  St = (it.After, it.DoneState, it.Log),
  wt = it.Init,
  _t = it.Invoke,
  Et = (it.ErrorExecution, it.ErrorPlatform),
  Ot = it.ErrorCustom,
  Tt = it.Update,
  Pt = it.Choose,
  jt = it.Pure,
  At = ut({ type: wt });
function Nt(t, e) {
  return (e && e[t]) || void 0;
}
function kt(t, e) {
  var n;
  if (nt(t) || "number" == typeof t)
    n = et((r = Nt(t, e))) ? { type: t, exec: r } : r || { type: t, exec: void 0 };
  else if (et(t)) n = { type: t.name || t.toString(), exec: t };
  else {
    var r;
    if (et((r = Nt(t.type, e)))) n = j(j({}, t), { exec: r });
    else if (r) {
      var i = r.type || t.type;
      n = j(j(j({}, r), t), { type: i });
    } else n = t;
  }
  return n;
}
var It = function (t, e) {
  return t
    ? (tt(t) ? t : [t]).map(function (t) {
        return kt(t, e);
      })
    : [];
};
function Ct(t) {
  var e = kt(t);
  return j(j({ id: nt(t) ? t : e.id }, e), { type: e.type });
}
function Dt(t) {
  return nt(t) ? { type: yt, event: t } : Rt(t, { to: ot.Internal });
}
function Rt(t, e) {
  return {
    to: e ? e.to : void 0,
    type: gt,
    event: et(t) ? t : ct(t),
    delay: e ? e.delay : void 0,
    id: e && void 0 !== e.id ? e.id : et(t) ? t.name : V(t),
  };
}
function Lt(t, e) {
  var n = "".concat(it.DoneState, ".").concat(t),
    r = {
      type: n,
      data: e,
      toString: function () {
        return n;
      },
    };
  return r;
}
function Vt(t, e) {
  var n = "".concat(it.DoneInvoke, ".").concat(t),
    r = {
      type: n,
      data: e,
      toString: function () {
        return n;
      },
    };
  return r;
}
function Mt(t, e) {
  var n = "".concat(it.ErrorPlatform, ".").concat(t),
    r = {
      type: n,
      data: e,
      toString: function () {
        return n;
      },
    };
  return r;
}
function Ut(t, e, n, r, i, o) {
  void 0 === o && (o = !1);
  var a = k(
      o
        ? [[], i]
        : K(i, function (t) {
            return t.type === xt;
          }),
      2,
    ),
    s = a[0],
    c = a[1],
    u = s.length ? Q(n, r, s, e) : n,
    f = o ? [n] : void 0;
  return [
    q(
      c
        .map(function (n) {
          var i;
          switch (n.type) {
            case yt:
              return { type: yt, _event: ut(n.event) };
            case gt:
              var a = (function (t, e, n, r) {
                var i,
                  o = { _event: n },
                  a = ut(et(t.event) ? t.event(e, n.data, o) : t.event);
                if (nt(t.delay)) {
                  var s = r && r[t.delay];
                  i = et(s) ? s(e, n.data, o) : s;
                } else i = et(t.delay) ? t.delay(e, n.data, o) : t.delay;
                var c = et(t.to) ? t.to(e, n.data, o) : t.to;
                return j(j({}, t), { to: c, _event: a, event: a.data, delay: i });
              })(n, u, r, t.options.delays);
              return a;
            case St:
              return (function (t, e, n) {
                return j(j({}, t), {
                  value: nt(t.expr) ? t.expr : t.expr(e, n.data, { _event: n }),
                });
              })(n, u, r);
            case Pt:
              if (
                !(l =
                  null ===
                    (i = n.conds.find(function (n) {
                      var i = rt(n.cond, t.options.guards);
                      return !i || lt(t, i, u, r, e);
                    })) || void 0 === i
                    ? void 0
                    : i.actions)
              )
                return [];
              var s = k(Ut(t, e, u, r, It(Y(l), t.options.actions), o), 2),
                c = s[0];
              return ((u = s[1]), null == f || f.push(u), c);
            case jt:
              var l;
              if (!(l = n.get(u, r.data))) return [];
              var h = k(Ut(t, e, u, r, It(Y(l), t.options.actions), o), 2),
                d = h[0];
              return ((u = h[1]), null == f || f.push(u), d);
            case pt:
              return (function (t, e, n) {
                var r = et(t.activity) ? t.activity(e, n.data) : t.activity,
                  i = "string" == typeof r ? { id: r } : r;
                return { type: it.Stop, activity: i };
              })(n, u, r);
            case xt:
              ((u = Q(u, r, [n], e)), null == f || f.push(u));
              break;
            default:
              var v = kt(n, t.options.actions),
                p = v.exec;
              if (p && f) {
                var y = f.length - 1;
                v = j(j({}, v), {
                  exec: function (t) {
                    for (var e = [], n = 1; n < arguments.length; n++) e[n - 1] = arguments[n];
                    p.apply(void 0, I([f[y]], k(e), !1));
                  },
                });
              }
              return v;
          }
        })
        .filter(function (t) {
          return !!t;
        }),
    ),
    u,
  ];
}
var $t = function (t) {
  return "atomic" === t.type || "final" === t.type;
};
function Ft(t) {
  return R(t.states).map(function (e) {
    return t.states[e];
  });
}
function zt(t) {
  var e = [t];
  return $t(t) ? e : e.concat(q(Ft(t).map(zt)));
}
function Bt(t, e) {
  var n,
    r,
    i,
    o,
    a,
    s,
    c,
    u,
    f = qt(new Set(t)),
    l = new Set(e);
  try {
    for (var h = N(l), d = h.next(); !d.done; d = h.next())
      for (var v = (_ = d.value).parent; v && !l.has(v);) (l.add(v), (v = v.parent));
  } catch (E) {
    n = { error: E };
  } finally {
    try {
      d && !d.done && (r = h.return) && r.call(h);
    } finally {
      if (n) throw n.error;
    }
  }
  var p = qt(l);
  try {
    for (var y = N(l), g = y.next(); !g.done; g = y.next()) {
      if ("compound" !== (_ = g.value).type || (p.get(_) && p.get(_).length)) {
        if ("parallel" === _.type)
          try {
            for (var m = ((a = void 0), N(Ft(_))), b = m.next(); !b.done; b = m.next()) {
              var x = b.value;
              "history" !== x.type &&
                (l.has(x) ||
                  (l.add(x),
                  f.get(x)
                    ? f.get(x).forEach(function (t) {
                        return l.add(t);
                      })
                    : x.initialStateNodes.forEach(function (t) {
                        return l.add(t);
                      })));
            }
          } catch (O) {
            a = { error: O };
          } finally {
            try {
              b && !b.done && (s = m.return) && s.call(m);
            } finally {
              if (a) throw a.error;
            }
          }
      } else
        f.get(_)
          ? f.get(_).forEach(function (t) {
              return l.add(t);
            })
          : _.initialStateNodes.forEach(function (t) {
              return l.add(t);
            });
    }
  } catch (T) {
    i = { error: T };
  } finally {
    try {
      g && !g.done && (o = y.return) && o.call(y);
    } finally {
      if (i) throw i.error;
    }
  }
  try {
    for (var S = N(l), w = S.next(); !w.done; w = S.next()) {
      var _;
      for (v = (_ = w.value).parent; v && !l.has(v);) (l.add(v), (v = v.parent));
    }
  } catch (P) {
    c = { error: P };
  } finally {
    try {
      w && !w.done && (u = S.return) && u.call(S);
    } finally {
      if (c) throw c.error;
    }
  }
  return l;
}
function Jt(t, e) {
  var n = e.get(t);
  if (!n) return {};
  if ("compound" === t.type) {
    var r = n[0];
    if (!r) return {};
    if ($t(r)) return r.key;
  }
  var i = {};
  return (
    n.forEach(function (t) {
      i[t.key] = Jt(t, e);
    }),
    i
  );
}
function qt(t) {
  var e,
    n,
    r = new Map();
  try {
    for (var i = N(t), o = i.next(); !o.done; o = i.next()) {
      var a = o.value;
      (r.has(a) || r.set(a, []),
        a.parent && (r.has(a.parent) || r.set(a.parent, []), r.get(a.parent).push(a)));
    }
  } catch (s) {
    e = { error: s };
  } finally {
    try {
      o && !o.done && (n = i.return) && n.call(i);
    } finally {
      if (e) throw e.error;
    }
  }
  return r;
}
function Gt(t, e) {
  return Jt(t, qt(Bt([t], e)));
}
function Yt(t, e) {
  return Array.isArray(t)
    ? t.some(function (t) {
        return t === e;
      })
    : t instanceof Set && t.has(e);
}
function Ht(t, e) {
  return "compound" === e.type
    ? Ft(e).some(function (e) {
        return "final" === e.type && Yt(t, e);
      })
    : "parallel" === e.type &&
        Ft(e).every(function (e) {
          return Ht(t, e);
        });
}
function Xt(t) {
  return new Set(
    q(
      t.map(function (t) {
        return t.tags;
      }),
    ),
  );
}
function Kt(t, e) {
  if (t === e) return !0;
  if (void 0 === t || void 0 === e) return !1;
  if (nt(t) || nt(e)) return t === e;
  var n = R(t),
    r = R(e);
  return (
    n.length === r.length &&
    n.every(function (n) {
      return Kt(t[n], e[n]);
    })
  );
}
var Wt = (function () {
    function t(t) {
      var e,
        n,
        r = this;
      ((this.actions = []),
        (this.activities = C),
        (this.meta = {}),
        (this.events = []),
        (this.value = t.value),
        (this.context = t.context),
        (this._event = t._event),
        (this._sessionid = t._sessionid),
        (this.event = this._event.data),
        (this.historyValue = t.historyValue),
        (this.history = t.history),
        (this.actions = t.actions || []),
        (this.activities = t.activities || C),
        (this.meta =
          (void 0 === (n = t.configuration) && (n = []),
          n.reduce(function (t, e) {
            return (void 0 !== e.meta && (t[e.id] = e.meta), t);
          }, {}))),
        (this.events = t.events || []),
        (this.matches = this.matches.bind(this)),
        (this.toStrings = this.toStrings.bind(this)),
        (this.configuration = t.configuration),
        (this.transitions = t.transitions),
        (this.children = t.children),
        (this.done = !!t.done),
        (this.tags =
          null !== (e = Array.isArray(t.tags) ? new Set(t.tags) : t.tags) && void 0 !== e
            ? e
            : new Set()),
        (this.machine = t.machine),
        Object.defineProperty(this, "nextEvents", {
          get: function () {
            return (function (t) {
              return I(
                [],
                k(
                  new Set(
                    q(
                      I(
                        [],
                        k(
                          t.map(function (t) {
                            return t.ownEvents;
                          }),
                        ),
                        !1,
                      ),
                    ),
                  ),
                ),
                !1,
              );
            })(r.configuration);
          },
        }));
    }
    return (
      (t.from = function (e, n) {
        return e instanceof t
          ? e.context !== n
            ? new t({
                value: e.value,
                context: n,
                _event: e._event,
                _sessionid: null,
                historyValue: e.historyValue,
                history: e.history,
                actions: [],
                activities: e.activities,
                meta: {},
                events: [],
                configuration: [],
                transitions: [],
                children: {},
              })
            : e
          : new t({
              value: e,
              context: n,
              _event: At,
              _sessionid: null,
              historyValue: void 0,
              history: void 0,
              actions: [],
              activities: void 0,
              meta: void 0,
              events: [],
              configuration: [],
              transitions: [],
              children: {},
            });
      }),
      (t.create = function (e) {
        return new t(e);
      }),
      (t.inert = function (e, n) {
        if (e instanceof t) {
          if (!e.actions.length) return e;
          var r = At;
          return new t({
            value: e.value,
            context: n,
            _event: r,
            _sessionid: null,
            historyValue: e.historyValue,
            history: e.history,
            activities: e.activities,
            configuration: e.configuration,
            transitions: [],
            children: {},
          });
        }
        return t.from(e, n);
      }),
      (t.prototype.toStrings = function (t, e) {
        var n = this;
        if ((void 0 === t && (t = this.value), void 0 === e && (e = "."), nt(t))) return [t];
        var r = R(t);
        return r.concat.apply(
          r,
          I(
            [],
            k(
              r.map(function (r) {
                return n.toStrings(t[r], e).map(function (t) {
                  return r + e + t;
                });
              }),
            ),
            !1,
          ),
        );
      }),
      (t.prototype.toJSON = function () {
        var t = this;
        (t.configuration, t.transitions);
        var e = t.tags;
        return (
          t.machine,
          j(j({}, A(t, ["configuration", "transitions", "tags", "machine"])), {
            tags: Array.from(e),
          })
        );
      }),
      (t.prototype.matches = function (t) {
        return L(t, this.value);
      }),
      (t.prototype.hasTag = function (t) {
        return this.tags.has(t);
      }),
      (t.prototype.can = function (t) {
        var e;
        return (
          Z(
            !!this.machine,
            "state.can(...) used outside of a machine-created State object; this will always return false.",
          ),
          !!(null === (e = this.machine) || void 0 === e ? void 0 : e.transition(this, t).changed)
        );
      }),
      t
    );
  })(),
  Qt = [],
  Zt = function (t, e) {
    Qt.push(t);
    var n = e(t);
    return (Qt.pop(), n);
  };
function te(t) {
  return {
    id: t,
    send: function () {},
    subscribe: function () {
      return { unsubscribe: function () {} };
    },
    getSnapshot: function () {},
    toJSON: function () {
      return { id: t };
    },
  };
}
function ee(t, e, n, r) {
  var i,
    o = ht(t.src),
    a = null === (i = null == e ? void 0 : e.options.services) || void 0 === i ? void 0 : i[o.type],
    s = t.data ? H(t.data, n, r) : void 0,
    c = a
      ? (function (t, e, n) {
          var r = te(e);
          if (((r.deferred = !0), st(t))) {
            var i = (r.state = Zt(void 0, function () {
              return (n ? t.withContext(n) : t).initialState;
            }));
            r.getSnapshot = function () {
              return i;
            };
          }
          return r;
        })(a, t.id, s)
      : te(t.id);
  return ((c.meta = t), c);
}
function ne(t) {
  if ("string" == typeof t) {
    var e = {
      type: t,
      toString: function () {
        return t;
      },
    };
    return e;
  }
  return t;
}
function re(t) {
  return j(j({ type: _t }, t), {
    toJSON: function () {
      return (
        t.onDone,
        t.onError,
        j(j({}, A(t, ["onDone", "onError"])), { type: _t, src: ne(t.src) })
      );
    },
  });
}
var ie = "",
  oe = "*",
  ae = {},
  se = function (t) {
    return "#" === t[0];
  },
  ce = (function () {
    function t(e, n, r) {
      var i,
        o = this;
      (void 0 === r && (r = "context" in e ? e.context : void 0),
        (this.config = e),
        (this._context = r),
        (this.order = -1),
        (this.__xstatenode = !0),
        (this.__cache = {
          events: void 0,
          relativeValue: new Map(),
          initialStateValue: void 0,
          initialState: void 0,
          on: void 0,
          transitions: void 0,
          candidates: {},
          delayedTransitions: void 0,
        }),
        (this.idMap = {}),
        (this.tags = []),
        (this.options = Object.assign(
          { actions: {}, guards: {}, services: {}, activities: {}, delays: {} },
          n,
        )),
        (this.parent = this.options._parent),
        (this.key = this.config.key || this.options._key || this.config.id || "(machine)"),
        (this.machine = this.parent ? this.parent.machine : this),
        (this.path = this.parent ? this.parent.path.concat(this.key) : []),
        (this.delimiter = this.config.delimiter || (this.parent ? this.parent.delimiter : ".")),
        (this.id = this.config.id || I([this.machine.key], k(this.path), !1).join(this.delimiter)),
        (this.version = this.parent ? this.parent.version : this.config.version),
        (this.type =
          this.config.type ||
          (this.config.parallel
            ? "parallel"
            : this.config.states && R(this.config.states).length
              ? "compound"
              : this.config.history
                ? "history"
                : "atomic")),
        (this.schema = this.parent
          ? this.machine.schema
          : null !== (i = this.config.schema) && void 0 !== i
            ? i
            : {}),
        (this.description = this.config.description),
        (this.initial = this.config.initial),
        (this.states = this.config.states
          ? F(this.config.states, function (e, n) {
              var r,
                i = new t(e, { _parent: o, _key: n });
              return (Object.assign(o.idMap, j((((r = {})[i.id] = i), r), i.idMap)), i);
            })
          : ae));
      var a = 0;
      (!(function t(e) {
        var n, r;
        e.order = a++;
        try {
          for (var i = N(Ft(e)), o = i.next(); !o.done; o = i.next()) {
            t(o.value);
          }
        } catch (s) {
          n = { error: s };
        } finally {
          try {
            o && !o.done && (r = i.return) && r.call(i);
          } finally {
            if (n) throw n.error;
          }
        }
      })(this),
        (this.history = !0 === this.config.history ? "shallow" : this.config.history || !1),
        (this._transient =
          !!this.config.always ||
          (!!this.config.on &&
            (Array.isArray(this.config.on)
              ? this.config.on.some(function (t) {
                  return t.event === ie;
                })
              : ie in this.config.on))),
        (this.strict = !!this.config.strict),
        (this.onEntry = Y(this.config.entry || this.config.onEntry).map(function (t) {
          return kt(t);
        })),
        (this.onExit = Y(this.config.exit || this.config.onExit).map(function (t) {
          return kt(t);
        })),
        (this.meta = this.config.meta),
        (this.doneData = "final" === this.type ? this.config.data : void 0),
        (this.invoke = Y(this.config.invoke).map(function (t, e) {
          var n, r;
          if (st(t))
            return (
              (o.machine.options.services = j(
                (((n = {})[t.id] = t), n),
                o.machine.options.services,
              )),
              re({ src: t.id, id: t.id })
            );
          if (nt(t.src)) return re(j(j({}, t), { id: t.id || t.src, src: t.src }));
          if (st(t.src) || et(t.src)) {
            var i = "".concat(o.id, ":invocation[").concat(e, "]");
            return (
              (o.machine.options.services = j(
                (((r = {})[i] = t.src), r),
                o.machine.options.services,
              )),
              re(j(j({ id: i }, t), { src: i }))
            );
          }
          var a = t.src;
          return re(j(j({ id: a.type }, t), { src: a }));
        })),
        (this.activities = Y(this.config.activities)
          .concat(this.invoke)
          .map(function (t) {
            return Ct(t);
          })),
        (this.transition = this.transition.bind(this)),
        (this.tags = Y(this.config.tags)));
    }
    return (
      (t.prototype._init = function () {
        this.__cache.transitions ||
          zt(this).forEach(function (t) {
            return t.on;
          });
      }),
      (t.prototype.withConfig = function (e, n) {
        var r = this.options,
          i = r.actions,
          o = r.activities,
          a = r.guards,
          s = r.services,
          c = r.delays;
        return new t(
          this.config,
          {
            actions: j(j({}, i), e.actions),
            activities: j(j({}, o), e.activities),
            guards: j(j({}, a), e.guards),
            services: j(j({}, s), e.services),
            delays: j(j({}, c), e.delays),
          },
          null != n ? n : this.context,
        );
      }),
      (t.prototype.withContext = function (e) {
        return new t(this.config, this.options, e);
      }),
      Object.defineProperty(t.prototype, "context", {
        get: function () {
          return et(this._context) ? this._context() : this._context;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(t.prototype, "definition", {
        get: function () {
          return {
            id: this.id,
            key: this.key,
            version: this.version,
            context: this.context,
            type: this.type,
            initial: this.initial,
            history: this.history,
            states: F(this.states, function (t) {
              return t.definition;
            }),
            on: this.on,
            transitions: this.transitions,
            entry: this.onEntry,
            exit: this.onExit,
            activities: this.activities || [],
            meta: this.meta,
            order: this.order || -1,
            data: this.doneData,
            invoke: this.invoke,
            description: this.description,
            tags: this.tags,
          };
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.toJSON = function () {
        return this.definition;
      }),
      Object.defineProperty(t.prototype, "on", {
        get: function () {
          if (this.__cache.on) return this.__cache.on;
          var t = this.transitions;
          return (this.__cache.on = t.reduce(function (t, e) {
            return ((t[e.eventType] = t[e.eventType] || []), t[e.eventType].push(e), t);
          }, {}));
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(t.prototype, "after", {
        get: function () {
          return (
            this.__cache.delayedTransitions ||
            ((this.__cache.delayedTransitions = this.getDelayedTransitions()),
            this.__cache.delayedTransitions)
          );
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(t.prototype, "transitions", {
        get: function () {
          return (
            this.__cache.transitions ||
            ((this.__cache.transitions = this.formatTransitions()), this.__cache.transitions)
          );
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.getCandidates = function (t) {
        if (this.__cache.candidates[t]) return this.__cache.candidates[t];
        var e = t === ie,
          n = this.transitions.filter(function (n) {
            var r = n.eventType === t;
            return e ? r : r || n.eventType === oe;
          });
        return ((this.__cache.candidates[t] = n), n);
      }),
      (t.prototype.getDelayedTransitions = function () {
        var t = this,
          e = this.config.after;
        if (!e) return [];
        var n = function (e, n) {
          var r,
            i,
            o,
            a =
              ((r = et(e) ? "".concat(t.id, ":delay[").concat(n, "]") : e),
              (i = t.id),
              (o = i ? "#".concat(i) : ""),
              "".concat(it.After, "(").concat(r, ")").concat(o));
          return (t.onEntry.push(Rt(a, { delay: e })), t.onExit.push({ type: mt, sendId: a }), a);
        };
        return (
          tt(e)
            ? e.map(function (t, e) {
                var r = n(t.delay, e);
                return j(j({}, t), { event: r });
              })
            : q(
                R(e).map(function (t, r) {
                  var i = e[t],
                    o = nt(i) ? { target: i } : i,
                    a = isNaN(+t) ? t : +t,
                    s = n(a, r);
                  return Y(o).map(function (t) {
                    return j(j({}, t), { event: s, delay: a });
                  });
                }),
              )
        ).map(function (e) {
          var n = e.delay;
          return j(j({}, t.formatTransition(e)), { delay: n });
        });
      }),
      (t.prototype.getStateNodes = function (t) {
        var e,
          n = this;
        if (!t) return [];
        var r = t instanceof Wt ? t.value : U(t, this.delimiter);
        if (nt(r)) {
          var i = this.getStateNode(r).initial;
          return void 0 !== i ? this.getStateNodes((((e = {})[r] = i), e)) : [this, this.states[r]];
        }
        var o = R(r),
          a = o.map(function (t) {
            return n.getStateNode(t);
          });
        return (
          a.push(this),
          a.concat(
            o.reduce(function (t, e) {
              var i = n.getStateNode(e).getStateNodes(r[e]);
              return t.concat(i);
            }, []),
          )
        );
      }),
      (t.prototype.handles = function (t) {
        var e = V(t);
        return this.events.includes(e);
      }),
      (t.prototype.resolveState = function (t) {
        var e = Array.from(Bt([], this.getStateNodes(t.value)));
        return new Wt(
          j(j({}, t), {
            value: this.resolve(t.value),
            configuration: e,
            done: Ht(e, this),
            tags: Xt(e),
          }),
        );
      }),
      (t.prototype.transitionLeafNode = function (t, e, n) {
        var r = this.getStateNode(t).next(e, n);
        return r && r.transitions.length ? r : this.next(e, n);
      }),
      (t.prototype.transitionCompoundNode = function (t, e, n) {
        var r = R(t),
          i = this.getStateNode(r[0])._transition(t[r[0]], e, n);
        return i && i.transitions.length ? i : this.next(e, n);
      }),
      (t.prototype.transitionParallelNode = function (t, e, n) {
        var r,
          i,
          o = {};
        try {
          for (var a = N(R(t)), s = a.next(); !s.done; s = a.next()) {
            var c = s.value,
              u = t[c];
            if (u) {
              var f = this.getStateNode(c)._transition(u, e, n);
              f && (o[c] = f);
            }
          }
        } catch (p) {
          r = { error: p };
        } finally {
          try {
            s && !s.done && (i = a.return) && i.call(a);
          } finally {
            if (r) throw r.error;
          }
        }
        var l = R(o).map(function (t) {
            return o[t];
          }),
          h = q(
            l.map(function (t) {
              return t.transitions;
            }),
          );
        if (
          !l.some(function (t) {
            return t.transitions.length > 0;
          })
        )
          return this.next(e, n);
        var d = q(
            l.map(function (t) {
              return t.entrySet;
            }),
          ),
          v = q(
            R(o).map(function (t) {
              return o[t].configuration;
            }),
          );
        return {
          transitions: h,
          entrySet: d,
          exitSet: q(
            l.map(function (t) {
              return t.exitSet;
            }),
          ),
          configuration: v,
          source: e,
          actions: q(
            R(o).map(function (t) {
              return o[t].actions;
            }),
          ),
        };
      }),
      (t.prototype._transition = function (t, e, n) {
        return nt(t)
          ? this.transitionLeafNode(t, e, n)
          : 1 === R(t).length
            ? this.transitionCompoundNode(t, e, n)
            : this.transitionParallelNode(t, e, n);
      }),
      (t.prototype.next = function (t, e) {
        var n,
          r,
          i,
          o = this,
          a = e.name,
          s = [],
          c = [];
        try {
          for (var u = N(this.getCandidates(a)), f = u.next(); !f.done; f = u.next()) {
            var l = f.value,
              h = l.cond,
              d = l.in,
              v = t.context,
              p =
                !d ||
                (nt(d) && se(d)
                  ? t.matches(U(this.getStateNodeById(d).path, this.delimiter))
                  : L(U(d, this.delimiter), B(this.path.slice(0, -2))(t.value))),
              y = !1;
            try {
              y = !h || lt(this.machine, h, v, e, t);
            } catch (b) {
              throw new Error(
                "Unable to evaluate guard '"
                  .concat(h.name || h.type, "' in transition for event '")
                  .concat(a, "' in state node '")
                  .concat(this.id, "':\n")
                  .concat(b.message),
              );
            }
            if (y && p) {
              (void 0 !== l.target && (c = l.target),
                s.push.apply(s, I([], k(l.actions), !1)),
                (i = l));
              break;
            }
          }
        } catch (x) {
          n = { error: x };
        } finally {
          try {
            f && !f.done && (r = u.return) && r.call(u);
          } finally {
            if (n) throw n.error;
          }
        }
        if (i) {
          if (!c.length)
            return {
              transitions: [i],
              entrySet: [],
              exitSet: [],
              configuration: t.value ? [this] : [],
              source: t,
              actions: s,
            };
          var g = q(
              c.map(function (e) {
                return o.getRelativeStateNodes(e, t.historyValue);
              }),
            ),
            m = !!i.internal;
          return {
            transitions: [i],
            entrySet: m
              ? []
              : q(
                  g.map(function (t) {
                    return o.nodesFromChild(t);
                  }),
                ),
            exitSet: m ? [] : [this],
            configuration: g,
            source: t,
            actions: s,
          };
        }
      }),
      (t.prototype.nodesFromChild = function (t) {
        if (t.escapes(this)) return [];
        for (var e = [], n = t; n && n !== this;) (e.push(n), (n = n.parent));
        return (e.push(this), e);
      }),
      (t.prototype.escapes = function (t) {
        if (this === t) return !1;
        for (var e = this.parent; e;) {
          if (e === t) return !1;
          e = e.parent;
        }
        return !0;
      }),
      (t.prototype.getActions = function (t, e, n, r) {
        var i,
          o,
          a,
          s,
          c = Bt([], r ? this.getStateNodes(r.value) : [this]),
          u = t.configuration.length ? Bt(c, t.configuration) : c;
        try {
          for (var f = N(u), l = f.next(); !l.done; l = f.next()) {
            Yt(c, (v = l.value)) || t.entrySet.push(v);
          }
        } catch (S) {
          i = { error: S };
        } finally {
          try {
            l && !l.done && (o = f.return) && o.call(f);
          } finally {
            if (i) throw i.error;
          }
        }
        try {
          for (var h = N(c), d = h.next(); !d.done; d = h.next()) {
            var v;
            (Yt(u, (v = d.value)) && !Yt(t.exitSet, v.parent)) || t.exitSet.push(v);
          }
        } catch (w) {
          a = { error: w };
        } finally {
          try {
            d && !d.done && (s = h.return) && s.call(h);
          } finally {
            if (a) throw a.error;
          }
        }
        t.source || ((t.exitSet = []), t.entrySet.push(this));
        var p = q(
          t.entrySet.map(function (r) {
            var i = [];
            if ("final" !== r.type) return i;
            var o = r.parent;
            if (!o.parent) return i;
            i.push(Lt(r.id, r.doneData), Lt(o.id, r.doneData ? H(r.doneData, e, n) : void 0));
            var a = o.parent;
            return (
              "parallel" === a.type &&
                Ft(a).every(function (e) {
                  return Ht(t.configuration, e);
                }) &&
                i.push(Lt(a.id)),
              i
            );
          }),
        );
        (t.exitSet.sort(function (t, e) {
          return e.order - t.order;
        }),
          t.entrySet.sort(function (t, e) {
            return t.order - e.order;
          }));
        var y = new Set(t.entrySet),
          g = new Set(t.exitSet),
          m = k(
            [
              q(
                Array.from(y).map(function (t) {
                  return I(
                    I(
                      [],
                      k(
                        t.activities.map(function (t) {
                          return (function (t) {
                            var e = Ct(t);
                            return { type: it.Start, activity: e, exec: void 0 };
                          })(t);
                        }),
                      ),
                      !1,
                    ),
                    k(t.onEntry),
                    !1,
                  );
                }),
              ).concat(p.map(Dt)),
              q(
                Array.from(g).map(function (t) {
                  return I(
                    I([], k(t.onExit), !1),
                    k(
                      t.activities.map(function (t) {
                        return (function (t) {
                          var e = et(t) ? t : Ct(t);
                          return { type: it.Stop, activity: e, exec: void 0 };
                        })(t);
                      }),
                    ),
                    !1,
                  );
                }),
              ),
            ],
            2,
          ),
          b = m[0],
          x = m[1];
        return It(x.concat(t.actions).concat(b), this.machine.options.actions);
      }),
      (t.prototype.transition = function (t, e, n) {
        void 0 === t && (t = this.initialState);
        var r,
          i,
          o = ut(e);
        if (t instanceof Wt) r = void 0 === n ? t : this.resolveState(Wt.from(t, n));
        else {
          var a = nt(t) ? this.resolve($(this.getResolvedPath(t))) : this.resolve(t),
            s = null != n ? n : this.machine.context;
          r = this.resolveState(Wt.from(a, s));
        }
        if (
          this.strict &&
          !this.events.includes(o.name) &&
          ((i = o.name), !/^(done|error)\./.test(i))
        )
          throw new Error(
            "Machine '".concat(this.id, "' does not accept event '").concat(o.name, "'"),
          );
        var c = this._transition(r.value, r, o) || {
            transitions: [],
            configuration: [],
            entrySet: [],
            exitSet: [],
            source: r,
            actions: [],
          },
          u = Bt([], this.getStateNodes(r.value));
        return (
          (c.configuration = I([], k(c.configuration.length ? Bt(u, c.configuration) : u), !1)),
          this.resolveTransition(c, r, o)
        );
      }),
      (t.prototype.resolveRaisedTransition = function (t, e, n) {
        var r,
          i = t.actions;
        return (
          ((t = this.transition(t, e))._event = n),
          (t.event = n.data),
          (r = t.actions).unshift.apply(r, I([], k(i), !1)),
          t
        );
      }),
      (t.prototype.resolveTransition = function (t, e, n, r) {
        var i,
          o,
          a = this;
        (void 0 === n && (n = At), void 0 === r && (r = this.machine.context));
        var s = t.configuration,
          c = !e || t.transitions.length > 0,
          u = c ? Gt(this.machine, s) : void 0,
          f = e
            ? e.historyValue
              ? e.historyValue
              : t.source
                ? this.machine.historyValue(e.value)
                : void 0
            : void 0,
          l = e ? e.context : r,
          h = this.getActions(t, l, n, e),
          d = e ? j({}, e.activities) : {};
        try {
          for (var v = N(h), p = v.next(); !p.done; p = v.next()) {
            var y = p.value;
            y.type === vt
              ? (d[y.activity.id || y.activity.type] = y)
              : y.type === pt && (d[y.activity.id || y.activity.type] = !1);
          }
        } catch (M) {
          i = { error: M };
        } finally {
          try {
            p && !p.done && (o = v.return) && o.call(v);
          } finally {
            if (i) throw i.error;
          }
        }
        var g,
          m,
          b = k(Ut(this, e, l, n, h, this.machine.config.preserveActionOrder), 2),
          x = b[0],
          S = b[1],
          w = k(
            K(x, function (t) {
              return t.type === yt || (t.type === gt && t.to === ot.Internal);
            }),
            2,
          ),
          _ = w[0],
          E = w[1],
          O = x
            .filter(function (t) {
              var e;
              return (
                t.type === vt &&
                (null === (e = t.activity) || void 0 === e ? void 0 : e.type) === _t
              );
            })
            .reduce(
              function (t, e) {
                return ((t[e.activity.id] = ee(e.activity, a.machine, S, n)), t);
              },
              e ? j({}, e.children) : {},
            ),
          T = u ? t.configuration : e ? e.configuration : [],
          P = Ht(T, this),
          A = new Wt({
            value: u || e.value,
            context: S,
            _event: n,
            _sessionid: e ? e._sessionid : null,
            historyValue: u
              ? f
                ? ((g = f), (m = u), { current: m, states: W(g, m) })
                : void 0
              : e
                ? e.historyValue
                : void 0,
            history: !u || t.source ? e : void 0,
            actions: u ? E : [],
            activities: u ? d : e ? e.activities : {},
            events: [],
            configuration: T,
            transitions: t.transitions,
            children: O,
            done: P,
            tags: null == e ? void 0 : e.tags,
            machine: this,
          }),
          I = l !== S;
        A.changed = n.name === Tt || I;
        var C = A.history;
        C && delete C.history;
        var D =
          !P &&
          (this._transient ||
            s.some(function (t) {
              return t._transient;
            }));
        if (!(c || (D && n.name !== ie))) return A;
        var R = A;
        if (!P)
          for (D && (R = this.resolveRaisedTransition(R, { type: bt }, n)); _.length;) {
            var L = _.shift();
            R = this.resolveRaisedTransition(R, L._event, n);
          }
        var V =
          R.changed ||
          (C
            ? !!R.actions.length || I || typeof C.value != typeof R.value || !Kt(R.value, C.value)
            : void 0);
        return ((R.changed = V), (R.history = C), (R.tags = Xt(R.configuration)), R);
      }),
      (t.prototype.getStateNode = function (t) {
        if (se(t)) return this.machine.getStateNodeById(t);
        if (!this.states)
          throw new Error(
            "Unable to retrieve child state '"
              .concat(t, "' from '")
              .concat(this.id, "'; no child states exist."),
          );
        var e = this.states[t];
        if (!e)
          throw new Error("Child state '".concat(t, "' does not exist on '").concat(this.id, "'"));
        return e;
      }),
      (t.prototype.getStateNodeById = function (t) {
        var e = se(t) ? t.slice(1) : t;
        if (e === this.id) return this;
        var n = this.machine.idMap[e];
        if (!n)
          throw new Error(
            "Child state node '#".concat(e, "' does not exist on machine '").concat(this.id, "'"),
          );
        return n;
      }),
      (t.prototype.getStateNodeByPath = function (t) {
        if ("string" == typeof t && se(t))
          try {
            return this.getStateNodeById(t.slice(1));
          } catch (i) {}
        for (var e = M(t, this.delimiter).slice(), n = this; e.length;) {
          var r = e.shift();
          if (!r.length) break;
          n = n.getStateNode(r);
        }
        return n;
      }),
      (t.prototype.resolve = function (t) {
        var e,
          n = this;
        if (!t) return this.initialStateValue || ae;
        switch (this.type) {
          case "parallel":
            return F(this.initialStateValue, function (e, r) {
              return e ? n.getStateNode(r).resolve(t[r] || e) : ae;
            });
          case "compound":
            if (nt(t)) {
              var r = this.getStateNode(t);
              return "parallel" === r.type || "compound" === r.type
                ? (((e = {})[t] = r.initialStateValue), e)
                : t;
            }
            return R(t).length
              ? F(t, function (t, e) {
                  return t ? n.getStateNode(e).resolve(t) : ae;
                })
              : this.initialStateValue || {};
          default:
            return t || ae;
        }
      }),
      (t.prototype.getResolvedPath = function (t) {
        if (se(t)) {
          var e = this.machine.idMap[t.slice(1)];
          if (!e) throw new Error("Unable to find state node '".concat(t, "'"));
          return e.path;
        }
        return M(t, this.delimiter);
      }),
      Object.defineProperty(t.prototype, "initialStateValue", {
        get: function () {
          var t, e;
          if (this.__cache.initialStateValue) return this.__cache.initialStateValue;
          if ("parallel" === this.type)
            e = z(
              this.states,
              function (t) {
                return t.initialStateValue || ae;
              },
              function (t) {
                return !("history" === t.type);
              },
            );
          else if (void 0 !== this.initial) {
            if (!this.states[this.initial])
              throw new Error(
                "Initial state '".concat(this.initial, "' not found on '").concat(this.key, "'"),
              );
            e = $t(this.states[this.initial])
              ? this.initial
              : (((t = {})[this.initial] = this.states[this.initial].initialStateValue), t);
          } else e = {};
          return ((this.__cache.initialStateValue = e), this.__cache.initialStateValue);
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.getInitialState = function (t, e) {
        var n = this.getStateNodes(t);
        return this.resolveTransition(
          {
            configuration: n,
            entrySet: n,
            exitSet: [],
            transitions: [],
            source: void 0,
            actions: [],
          },
          void 0,
          void 0,
          e,
        );
      }),
      Object.defineProperty(t.prototype, "initialState", {
        get: function () {
          this._init();
          var t = this.initialStateValue;
          if (!t)
            throw new Error(
              "Cannot retrieve initial state from simple state '".concat(this.id, "'."),
            );
          return this.getInitialState(t);
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(t.prototype, "target", {
        get: function () {
          var t;
          if ("history" === this.type) {
            var e = this.config;
            t =
              nt(e.target) && se(e.target)
                ? $(this.machine.getStateNodeById(e.target).path.slice(this.path.length - 1))
                : e.target;
          }
          return t;
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.getRelativeStateNodes = function (t, e, n) {
        return (
          void 0 === n && (n = !0),
          n ? ("history" === t.type ? t.resolveHistory(e) : t.initialStateNodes) : [t]
        );
      }),
      Object.defineProperty(t.prototype, "initialStateNodes", {
        get: function () {
          var t = this;
          return $t(this)
            ? [this]
            : "compound" !== this.type || this.initial
              ? q(
                  J(this.initialStateValue).map(function (e) {
                    return t.getFromRelativePath(e);
                  }),
                )
              : [this];
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.getFromRelativePath = function (t) {
        if (!t.length) return [this];
        var e = k(t),
          n = e[0],
          r = e.slice(1);
        if (!this.states)
          throw new Error("Cannot retrieve subPath '".concat(n, "' from node with no states"));
        var i = this.getStateNode(n);
        if ("history" === i.type) return i.resolveHistory();
        if (!this.states[n])
          throw new Error("Child state '".concat(n, "' does not exist on '").concat(this.id, "'"));
        return this.states[n].getFromRelativePath(r);
      }),
      (t.prototype.historyValue = function (t) {
        if (R(this.states).length)
          return {
            current: t || this.initialStateValue,
            states: z(
              this.states,
              function (e, n) {
                if (!t) return e.historyValue();
                var r = nt(t) ? void 0 : t[n];
                return e.historyValue(r || e.initialStateValue);
              },
              function (t) {
                return !t.history;
              },
            ),
          };
      }),
      (t.prototype.resolveHistory = function (t) {
        var e = this;
        if ("history" !== this.type) return [this];
        var n = this.parent;
        if (!t) {
          var r = this.target;
          return r
            ? q(
                J(r).map(function (t) {
                  return n.getFromRelativePath(t);
                }),
              )
            : n.initialStateNodes;
        }
        var i,
          o,
          a = ((i = n.path),
          (o = "states"),
          function (t) {
            var e,
              n,
              r = t;
            try {
              for (var a = N(i), s = a.next(); !s.done; s = a.next()) {
                var c = s.value;
                r = r[o][c];
              }
            } catch (u) {
              e = { error: u };
            } finally {
              try {
                s && !s.done && (n = a.return) && n.call(a);
              } finally {
                if (e) throw e.error;
              }
            }
            return r;
          })(t).current;
        return nt(a)
          ? [n.getStateNode(a)]
          : q(
              J(a).map(function (t) {
                return "deep" === e.history ? n.getFromRelativePath(t) : [n.states[t[0]]];
              }),
            );
      }),
      Object.defineProperty(t.prototype, "stateIds", {
        get: function () {
          var t = this,
            e = q(
              R(this.states).map(function (e) {
                return t.states[e].stateIds;
              }),
            );
          return [this.id].concat(e);
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(t.prototype, "events", {
        get: function () {
          var t, e, n, r;
          if (this.__cache.events) return this.__cache.events;
          var i = this.states,
            o = new Set(this.ownEvents);
          if (i)
            try {
              for (var a = N(R(i)), s = a.next(); !s.done; s = a.next()) {
                var c = i[s.value];
                if (c.states)
                  try {
                    for (var u = ((n = void 0), N(c.events)), f = u.next(); !f.done; f = u.next()) {
                      var l = f.value;
                      o.add("".concat(l));
                    }
                  } catch (h) {
                    n = { error: h };
                  } finally {
                    try {
                      f && !f.done && (r = u.return) && r.call(u);
                    } finally {
                      if (n) throw n.error;
                    }
                  }
              }
            } catch (d) {
              t = { error: d };
            } finally {
              try {
                s && !s.done && (e = a.return) && e.call(a);
              } finally {
                if (t) throw t.error;
              }
            }
          return (this.__cache.events = Array.from(o));
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(t.prototype, "ownEvents", {
        get: function () {
          var t = new Set(
            this.transitions
              .filter(function (t) {
                return !(!t.target && !t.actions.length && t.internal);
              })
              .map(function (t) {
                return t.eventType;
              }),
          );
          return Array.from(t);
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.resolveTarget = function (t) {
        var e = this;
        if (void 0 !== t)
          return t.map(function (t) {
            if (!nt(t)) return t;
            var n = t[0] === e.delimiter;
            if (n && !e.parent) return e.getStateNodeByPath(t.slice(1));
            var r = n ? e.key + t : t;
            if (!e.parent) return e.getStateNodeByPath(r);
            try {
              return e.parent.getStateNodeByPath(r);
            } catch (i) {
              throw new Error(
                "Invalid transition definition for state node '"
                  .concat(e.id, "':\n")
                  .concat(i.message),
              );
            }
          });
      }),
      (t.prototype.formatTransition = function (t) {
        var e = this,
          n = (function (t) {
            if (void 0 !== t && "" !== t) return Y(t);
          })(t.target),
          r =
            "internal" in t
              ? t.internal
              : !n ||
                n.some(function (t) {
                  return nt(t) && t[0] === e.delimiter;
                }),
          i = this.machine.options.guards,
          o = this.resolveTarget(n),
          a = j(j({}, t), {
            actions: It(Y(t.actions)),
            cond: rt(t.cond, i),
            target: o,
            source: this,
            internal: r,
            eventType: t.event,
            toJSON: function () {
              return j(j({}, a), {
                target: a.target
                  ? a.target.map(function (t) {
                      return "#".concat(t.id);
                    })
                  : void 0,
                source: "#".concat(e.id),
              });
            },
          });
        return a;
      }),
      (t.prototype.formatTransitions = function () {
        var t,
          e,
          n,
          r = this;
        if (this.config.on)
          if (Array.isArray(this.config.on)) n = this.config.on;
          else {
            var i = this.config.on,
              o = oe,
              a = i[o],
              s = void 0 === a ? [] : a,
              c = A(i, ["*"]);
            n = q(
              R(c)
                .map(function (t) {
                  var e = ft(t, c[t]);
                  return e;
                })
                .concat(ft(oe, s)),
            );
          }
        else n = [];
        var u = this.config.always ? ft("", this.config.always) : [],
          f = this.config.onDone ? ft(String(Lt(this.id)), this.config.onDone) : [];
        var l = q(
            this.invoke.map(function (t) {
              var e = [];
              return (
                t.onDone && e.push.apply(e, I([], k(ft(String(Vt(t.id)), t.onDone)), !1)),
                t.onError && e.push.apply(e, I([], k(ft(String(Mt(t.id)), t.onError)), !1)),
                e
              );
            }),
          ),
          h = this.after,
          d = q(
            I(I(I(I([], k(f), !1), k(l), !1), k(n), !1), k(u), !1).map(function (t) {
              return Y(t).map(function (t) {
                return r.formatTransition(t);
              });
            }),
          );
        try {
          for (var v = N(h), p = v.next(); !p.done; p = v.next()) {
            var y = p.value;
            d.push(y);
          }
        } catch (g) {
          t = { error: g };
        } finally {
          try {
            p && !p.done && (e = v.return) && e.call(v);
          } finally {
            if (t) throw t.error;
          }
        }
        return d;
      }),
      t
    );
  })();
function ue(t, e) {
  return new ce(t, e);
}
var fe = { deferEvents: !1 },
  le = (function () {
    function t(t) {
      ((this.processingEvent = !1),
        (this.queue = []),
        (this.initialized = !1),
        (this.options = j(j({}, fe), t)));
    }
    return (
      (t.prototype.initialize = function (t) {
        if (((this.initialized = !0), t)) {
          if (!this.options.deferEvents) return void this.schedule(t);
          this.process(t);
        }
        this.flushEvents();
      }),
      (t.prototype.schedule = function (t) {
        if (this.initialized && !this.processingEvent) {
          if (0 !== this.queue.length)
            throw new Error("Event queue should be empty when it is not processing events");
          (this.process(t), this.flushEvents());
        } else this.queue.push(t);
      }),
      (t.prototype.clear = function () {
        this.queue = [];
      }),
      (t.prototype.flushEvents = function () {
        for (var t = this.queue.shift(); t;) (this.process(t), (t = this.queue.shift()));
      }),
      (t.prototype.process = function (t) {
        this.processingEvent = !0;
        try {
          t();
        } catch (e) {
          throw (this.clear(), e);
        } finally {
          this.processingEvent = !1;
        }
      }),
      t
    );
  })(),
  he = new Map(),
  de = 0,
  ve = function () {
    return "x:".concat(de++);
  },
  pe = function (t, e) {
    return (he.set(t, e), t);
  },
  ye = function (t) {
    return he.get(t);
  },
  ge = function (t) {
    he.delete(t);
  };
function me() {
  return "undefined" != typeof globalThis
    ? globalThis
    : "undefined" != typeof self
      ? self
      : "undefined" != typeof window
        ? window
        : "undefined" != typeof global
          ? global
          : void 0;
}
function be(t) {
  if (me()) {
    var e = (function () {
      var t = me();
      if (t && "__xstate__" in t) return t.__xstate__;
    })();
    e && e.register(t);
  }
}
function xe(t, e) {
  void 0 === e && (e = {});
  var n,
    r = t.initialState,
    i = new Set(),
    o = [],
    a = !1,
    s =
      ((n = {
        id: e.id,
        send: function (e) {
          (o.push(e),
            (function () {
              if (!a) {
                for (a = !0; o.length > 0;) {
                  var e = o.shift();
                  ((r = t.transition(r, e, c)),
                    i.forEach(function (t) {
                      return t.next(r);
                    }));
                }
                a = !1;
              }
            })());
        },
        getSnapshot: function () {
          return r;
        },
        subscribe: function (t, e, n) {
          var o = dt(t, e, n);
          return (
            i.add(o),
            o.next(r),
            {
              unsubscribe: function () {
                i.delete(o);
              },
            }
          );
        },
      }),
      j(
        {
          subscribe: function () {
            return { unsubscribe: function () {} };
          },
          id: "anonymous",
          getSnapshot: function () {},
        },
        n,
      )),
    c = { parent: e.parent, self: s, id: e.id || "anonymous", observers: i };
  return ((r = t.start ? t.start(c) : r), s);
}
var Se,
  we = { sync: !1, autoForward: !1 };
!(function (t) {
  ((t[(t.NotStarted = 0)] = "NotStarted"),
    (t[(t.Running = 1)] = "Running"),
    (t[(t.Stopped = 2)] = "Stopped"));
})(Se || (Se = {}));
var _e,
  Ee = (function () {
    function t(e, n) {
      var r = this;
      (void 0 === n && (n = t.defaultOptions),
        (this.machine = e),
        (this.scheduler = new le()),
        (this.delayedEventsMap = {}),
        (this.listeners = new Set()),
        (this.contextListeners = new Set()),
        (this.stopListeners = new Set()),
        (this.doneListeners = new Set()),
        (this.eventListeners = new Set()),
        (this.sendListeners = new Set()),
        (this.initialized = !1),
        (this.status = Se.NotStarted),
        (this.children = new Map()),
        (this.forwardTo = new Set()),
        (this.init = this.start),
        (this.send = function (t, e) {
          if (tt(t)) return (r.batch(t), r.state);
          var n = ut(ct(t, e));
          if (r.status === Se.Stopped) return r.state;
          if (r.status !== Se.Running && !r.options.deferEvents)
            throw new Error(
              'Event "'
                .concat(n.name, '" was sent to uninitialized service "')
                .concat(
                  r.machine.id,
                  '". Make sure .start() is called for this service, or set { deferEvents: true } in the service options.\nEvent: ',
                )
                .concat(JSON.stringify(n.data)),
            );
          return (
            r.scheduler.schedule(function () {
              r.forward(n);
              var t = r.nextState(n);
              r.update(t, n);
            }),
            r._state
          );
        }),
        (this.sendTo = function (t, e) {
          var n,
            i = r.parent && (e === ot.Parent || r.parent.id === e),
            o = i
              ? r.parent
              : nt(e)
                ? r.children.get(e) || ye(e)
                : (n = e) && "function" == typeof n.send
                  ? e
                  : void 0;
          if (o)
            "machine" in o
              ? o.send(
                  j(j({}, t), {
                    name: t.name === Ot ? "".concat(Mt(r.id)) : t.name,
                    origin: r.sessionId,
                  }),
                )
              : o.send(t.data);
          else if (!i)
            throw new Error(
              "Unable to send event to child '".concat(e, "' from service '").concat(r.id, "'."),
            );
        }));
      var i = j(j({}, t.defaultOptions), n),
        o = i.clock,
        a = i.logger,
        s = i.parent,
        c = i.id,
        u = void 0 !== c ? c : e.id;
      ((this.id = u),
        (this.logger = a),
        (this.clock = o),
        (this.parent = s),
        (this.options = i),
        (this.scheduler = new le({ deferEvents: this.options.deferEvents })),
        (this.sessionId = ve()));
    }
    return (
      Object.defineProperty(t.prototype, "initialState", {
        get: function () {
          var t = this;
          return this._initialState
            ? this._initialState
            : Zt(this, function () {
                return ((t._initialState = t.machine.initialState), t._initialState);
              });
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(t.prototype, "state", {
        get: function () {
          return this._state;
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.execute = function (t, e) {
        var n, r;
        try {
          for (var i = N(t.actions), o = i.next(); !o.done; o = i.next()) {
            var a = o.value;
            this.exec(a, t, e);
          }
        } catch (s) {
          n = { error: s };
        } finally {
          try {
            o && !o.done && (r = i.return) && r.call(i);
          } finally {
            if (n) throw n.error;
          }
        }
      }),
      (t.prototype.update = function (t, e) {
        var n,
          r,
          i,
          o,
          a,
          s,
          c,
          u,
          f = this;
        if (
          ((t._sessionid = this.sessionId),
          (this._state = t),
          this.options.execute && this.execute(this.state),
          this.children.forEach(function (t) {
            f.state.children[t.id] = t;
          }),
          this.devTools && this.devTools.send(e.data, t),
          t.event)
        )
          try {
            for (var l = N(this.eventListeners), h = l.next(); !h.done; h = l.next()) {
              (0, h.value)(t.event);
            }
          } catch (w) {
            n = { error: w };
          } finally {
            try {
              h && !h.done && (r = l.return) && r.call(l);
            } finally {
              if (n) throw n.error;
            }
          }
        try {
          for (var d = N(this.listeners), v = d.next(); !v.done; v = d.next()) {
            (0, v.value)(t, t.event);
          }
        } catch (_) {
          i = { error: _ };
        } finally {
          try {
            v && !v.done && (o = d.return) && o.call(d);
          } finally {
            if (i) throw i.error;
          }
        }
        try {
          for (var p = N(this.contextListeners), y = p.next(); !y.done; y = p.next()) {
            (0, y.value)(
              this.state.context,
              this.state.history ? this.state.history.context : void 0,
            );
          }
        } catch (E) {
          a = { error: E };
        } finally {
          try {
            y && !y.done && (s = p.return) && s.call(p);
          } finally {
            if (a) throw a.error;
          }
        }
        var g = Ht(t.configuration || [], this.machine);
        if (this.state.configuration && g) {
          var m = t.configuration.find(function (t) {
              return "final" === t.type && t.parent === f.machine;
            }),
            b = m && m.doneData ? H(m.doneData, t.context, e) : void 0;
          try {
            for (var x = N(this.doneListeners), S = x.next(); !S.done; S = x.next()) {
              (0, S.value)(Vt(this.id, b));
            }
          } catch (O) {
            c = { error: O };
          } finally {
            try {
              S && !S.done && (u = x.return) && u.call(x);
            } finally {
              if (c) throw c.error;
            }
          }
          this.stop();
        }
      }),
      (t.prototype.onTransition = function (t) {
        return (
          this.listeners.add(t),
          this.status === Se.Running && t(this.state, this.state.event),
          this
        );
      }),
      (t.prototype.subscribe = function (t, e, n) {
        var r,
          i = this;
        if (!t) return { unsubscribe: function () {} };
        var o = n;
        return (
          "function" == typeof t ? (r = t) : ((r = t.next.bind(t)), (o = t.complete.bind(t))),
          this.listeners.add(r),
          this.status === Se.Running && r(this.state),
          o && this.onDone(o),
          {
            unsubscribe: function () {
              (r && i.listeners.delete(r), o && i.doneListeners.delete(o));
            },
          }
        );
      }),
      (t.prototype.onEvent = function (t) {
        return (this.eventListeners.add(t), this);
      }),
      (t.prototype.onSend = function (t) {
        return (this.sendListeners.add(t), this);
      }),
      (t.prototype.onChange = function (t) {
        return (this.contextListeners.add(t), this);
      }),
      (t.prototype.onStop = function (t) {
        return (this.stopListeners.add(t), this);
      }),
      (t.prototype.onDone = function (t) {
        return (this.doneListeners.add(t), this);
      }),
      (t.prototype.off = function (t) {
        return (
          this.listeners.delete(t),
          this.eventListeners.delete(t),
          this.sendListeners.delete(t),
          this.stopListeners.delete(t),
          this.doneListeners.delete(t),
          this.contextListeners.delete(t),
          this
        );
      }),
      (t.prototype.start = function (t) {
        var e = this;
        if (this.status === Se.Running) return this;
        (pe(this.sessionId, this), (this.initialized = !0), (this.status = Se.Running));
        var n =
          void 0 === t
            ? this.initialState
            : Zt(this, function () {
                return !nt((n = t)) && "value" in n && "history" in n
                  ? e.machine.resolveState(t)
                  : e.machine.resolveState(Wt.from(t, e.machine.context));
                var n;
              });
        return (
          this.options.devTools && this.attachDev(),
          this.scheduler.initialize(function () {
            e.update(n, At);
          }),
          this
        );
      }),
      (t.prototype.stop = function () {
        var t,
          e,
          n,
          r,
          i,
          o,
          a,
          s,
          c,
          u,
          f = this;
        try {
          for (var l = N(this.listeners), h = l.next(); !h.done; h = l.next()) {
            var d = h.value;
            this.listeners.delete(d);
          }
        } catch (_) {
          t = { error: _ };
        } finally {
          try {
            h && !h.done && (e = l.return) && e.call(l);
          } finally {
            if (t) throw t.error;
          }
        }
        try {
          for (var v = N(this.stopListeners), p = v.next(); !p.done; p = v.next()) {
            ((d = p.value)(), this.stopListeners.delete(d));
          }
        } catch (E) {
          n = { error: E };
        } finally {
          try {
            p && !p.done && (r = v.return) && r.call(v);
          } finally {
            if (n) throw n.error;
          }
        }
        try {
          for (var y = N(this.contextListeners), g = y.next(); !g.done; g = y.next()) {
            d = g.value;
            this.contextListeners.delete(d);
          }
        } catch (O) {
          i = { error: O };
        } finally {
          try {
            g && !g.done && (o = y.return) && o.call(y);
          } finally {
            if (i) throw i.error;
          }
        }
        try {
          for (var m = N(this.doneListeners), b = m.next(); !b.done; b = m.next()) {
            d = b.value;
            this.doneListeners.delete(d);
          }
        } catch (T) {
          a = { error: T };
        } finally {
          try {
            b && !b.done && (s = m.return) && s.call(m);
          } finally {
            if (a) throw a.error;
          }
        }
        if (!this.initialized) return this;
        (this.state.configuration.forEach(function (t) {
          var e, n;
          try {
            for (var r = N(t.definition.exit), i = r.next(); !i.done; i = r.next()) {
              var o = i.value;
              f.exec(o, f.state);
            }
          } catch (a) {
            e = { error: a };
          } finally {
            try {
              i && !i.done && (n = r.return) && n.call(r);
            } finally {
              if (e) throw e.error;
            }
          }
        }),
          this.children.forEach(function (t) {
            et(t.stop) && t.stop();
          }));
        try {
          for (var x = N(R(this.delayedEventsMap)), S = x.next(); !S.done; S = x.next()) {
            var w = S.value;
            this.clock.clearTimeout(this.delayedEventsMap[w]);
          }
        } catch (P) {
          c = { error: P };
        } finally {
          try {
            S && !S.done && (u = x.return) && u.call(x);
          } finally {
            if (c) throw c.error;
          }
        }
        return (
          this.scheduler.clear(),
          (this.initialized = !1),
          (this.status = Se.Stopped),
          ge(this.sessionId),
          this
        );
      }),
      (t.prototype.batch = function (t) {
        var e = this;
        if (this.status === Se.NotStarted && this.options.deferEvents) 0;
        else if (this.status !== Se.Running)
          throw new Error(
            ""
              .concat(t.length, ' event(s) were sent to uninitialized service "')
              .concat(
                this.machine.id,
                '". Make sure .start() is called for this service, or set { deferEvents: true } in the service options.',
              ),
          );
        this.scheduler.schedule(function () {
          var n,
            r,
            i = e.state,
            o = !1,
            a = [],
            s = function (t) {
              var n = ut(t);
              (e.forward(n),
                (i = Zt(e, function () {
                  return e.machine.transition(i, n);
                })),
                a.push.apply(
                  a,
                  I(
                    [],
                    k(
                      i.actions.map(function (t) {
                        return (
                          (n = i),
                          (r = (e = t).exec),
                          j(j({}, e), {
                            exec:
                              void 0 !== r
                                ? function () {
                                    return r(n.context, n.event, {
                                      action: e,
                                      state: n,
                                      _event: n._event,
                                    });
                                  }
                                : void 0,
                          })
                        );
                        var e, n, r;
                      }),
                    ),
                    !1,
                  ),
                ),
                (o = o || !!i.changed));
            };
          try {
            for (var c = N(t), u = c.next(); !u.done; u = c.next()) {
              s(u.value);
            }
          } catch (f) {
            n = { error: f };
          } finally {
            try {
              u && !u.done && (r = c.return) && r.call(c);
            } finally {
              if (n) throw n.error;
            }
          }
          ((i.changed = o), (i.actions = a), e.update(i, ut(t[t.length - 1])));
        });
      }),
      (t.prototype.sender = function (t) {
        return this.send.bind(this, t);
      }),
      (t.prototype.nextState = function (t) {
        var e = this,
          n = ut(t);
        if (
          0 === n.name.indexOf(Et) &&
          !this.state.nextEvents.some(function (t) {
            return 0 === t.indexOf(Et);
          })
        )
          throw n.data.data;
        return Zt(this, function () {
          return e.machine.transition(e.state, n);
        });
      }),
      (t.prototype.forward = function (t) {
        var e, n;
        try {
          for (var r = N(this.forwardTo), i = r.next(); !i.done; i = r.next()) {
            var o = i.value,
              a = this.children.get(o);
            if (!a)
              throw new Error(
                "Unable to forward event '"
                  .concat(t, "' from interpreter '")
                  .concat(this.id, "' to nonexistant child '")
                  .concat(o, "'."),
              );
            a.send(t);
          }
        } catch (s) {
          e = { error: s };
        } finally {
          try {
            i && !i.done && (n = r.return) && n.call(r);
          } finally {
            if (e) throw e.error;
          }
        }
      }),
      (t.prototype.defer = function (t) {
        var e = this;
        this.delayedEventsMap[t.id] = this.clock.setTimeout(function () {
          t.to ? e.sendTo(t._event, t.to) : e.send(t._event);
        }, t.delay);
      }),
      (t.prototype.cancel = function (t) {
        (this.clock.clearTimeout(this.delayedEventsMap[t]), delete this.delayedEventsMap[t]);
      }),
      (t.prototype.exec = function (t, e, n) {
        void 0 === n && (n = this.machine.options.actions);
        var r = e.context,
          i = e._event,
          o = t.exec || Nt(t.type, n),
          a = et(o) ? o : o ? o.exec : t.exec;
        if (a)
          try {
            return a(r, i.data, { action: t, state: this.state, _event: i });
          } catch (b) {
            throw (this.parent && this.parent.send({ type: "xstate.error", data: b }), b);
          }
        switch (t.type) {
          case gt:
            var s = t;
            if ("number" == typeof s.delay) return void this.defer(s);
            s.to ? this.sendTo(s._event, s.to) : this.send(s._event);
            break;
          case mt:
            this.cancel(t.sendId);
            break;
          case vt:
            var c = t.activity;
            if (!this.state.activities[c.id || c.type]) break;
            if (c.type === it.Invoke) {
              var u = ht(c.src),
                f = this.machine.options.services ? this.machine.options.services[u.type] : void 0,
                l = c.id,
                h = c.data;
              0;
              var d = "autoForward" in c ? c.autoForward : !!c.forward;
              if (!f) return void 0;
              var v = h ? H(h, r, i) : void 0;
              if ("string" == typeof f) return;
              var p = et(f) ? f(r, i.data, { data: v, src: u, meta: c.meta }) : f;
              if (!p) return;
              var y = void 0;
              (st(p) && ((p = v ? p.withContext(v) : p), (y = { autoForward: d })),
                this.spawn(p, l, y));
            } else this.spawnActivity(c);
            break;
          case pt:
            this.stopChild(t.activity.id);
            break;
          case St:
            var g = t.label,
              m = t.value;
            g ? this.logger(g, m) : this.logger(m);
        }
      }),
      (t.prototype.removeChild = function (t) {
        var e;
        (this.children.delete(t),
          this.forwardTo.delete(t),
          null === (e = this.state) || void 0 === e || delete e.children[t]);
      }),
      (t.prototype.stopChild = function (t) {
        var e = this.children.get(t);
        e && (this.removeChild(t), et(e.stop) && e.stop());
      }),
      (t.prototype.spawn = function (t, e, n) {
        if (X(t)) return this.spawnPromise(Promise.resolve(t), e);
        if (et(t)) return this.spawnCallback(t, e);
        if (
          (function (t) {
            try {
              return "function" == typeof t.send;
            } catch (e) {
              return !1;
            }
          })((i = t)) &&
          "id" in i
        )
          return this.spawnActor(t, e);
        if (
          (function (t) {
            try {
              return "subscribe" in t && et(t.subscribe);
            } catch (e) {
              return !1;
            }
          })(t)
        )
          return this.spawnObservable(t, e);
        if (st(t)) return this.spawnMachine(t, j(j({}, n), { id: e }));
        if (
          null !== (r = t) &&
          "object" == typeof r &&
          "transition" in r &&
          "function" == typeof r.transition
        )
          return this.spawnBehavior(t, e);
        throw new Error('Unable to spawn entity "'.concat(e, '" of type "').concat(typeof t, '".'));
        var r, i;
      }),
      (t.prototype.spawnMachine = function (e, n) {
        var r = this;
        void 0 === n && (n = {});
        var i = new t(e, j(j({}, this.options), { parent: this, id: n.id || e.id })),
          o = j(j({}, we), n);
        o.sync &&
          i.onTransition(function (t) {
            r.send(Tt, { state: t, id: i.id });
          });
        var a = i;
        return (
          this.children.set(i.id, a),
          o.autoForward && this.forwardTo.add(i.id),
          i
            .onDone(function (t) {
              (r.removeChild(i.id), r.send(ut(t, { origin: i.id })));
            })
            .start(),
          a
        );
      }),
      (t.prototype.spawnBehavior = function (t, e) {
        var n = xe(t, { id: e, parent: this });
        return (this.children.set(e, n), n);
      }),
      (t.prototype.spawnPromise = function (t, e) {
        var n,
          r = this,
          i = !1;
        t.then(
          function (t) {
            i || ((n = t), r.removeChild(e), r.send(ut(Vt(e, t), { origin: e })));
          },
          function (t) {
            if (!i) {
              r.removeChild(e);
              var n = Mt(e, t);
              try {
                r.send(ut(n, { origin: e }));
              } catch (Mt) {
                (r.devTools && r.devTools.send(n, r.state), r.machine.strict && r.stop());
              }
            }
          },
        );
        var o = {
          id: e,
          send: function () {},
          subscribe: function (e, n, r) {
            var i = dt(e, n, r),
              o = !1;
            return (
              t.then(
                function (t) {
                  o || (i.next(t), o || i.complete());
                },
                function (t) {
                  o || i.error(t);
                },
              ),
              {
                unsubscribe: function () {
                  return (o = !0);
                },
              }
            );
          },
          stop: function () {
            i = !0;
          },
          toJSON: function () {
            return { id: e };
          },
          getSnapshot: function () {
            return n;
          },
        };
        return (this.children.set(e, o), o);
      }),
      (t.prototype.spawnCallback = function (t, e) {
        var n,
          r,
          i = this,
          o = !1,
          a = new Set(),
          s = new Set();
        try {
          r = t(
            function (t) {
              ((n = t),
                s.forEach(function (e) {
                  return e(t);
                }),
                o || i.send(ut(t, { origin: e })));
            },
            function (t) {
              a.add(t);
            },
          );
        } catch (u) {
          this.send(Mt(e, u));
        }
        if (X(r)) return this.spawnPromise(r, e);
        var c = {
          id: e,
          send: function (t) {
            return a.forEach(function (e) {
              return e(t);
            });
          },
          subscribe: function (t) {
            return (
              s.add(t),
              {
                unsubscribe: function () {
                  s.delete(t);
                },
              }
            );
          },
          stop: function () {
            ((o = !0), et(r) && r());
          },
          toJSON: function () {
            return { id: e };
          },
          getSnapshot: function () {
            return n;
          },
        };
        return (this.children.set(e, c), c);
      }),
      (t.prototype.spawnObservable = function (t, e) {
        var n,
          r = this,
          i = t.subscribe(
            function (t) {
              ((n = t), r.send(ut(t, { origin: e })));
            },
            function (t) {
              (r.removeChild(e), r.send(ut(Mt(e, t), { origin: e })));
            },
            function () {
              (r.removeChild(e), r.send(ut(Vt(e), { origin: e })));
            },
          ),
          o = {
            id: e,
            send: function () {},
            subscribe: function (e, n, r) {
              return t.subscribe(e, n, r);
            },
            stop: function () {
              return i.unsubscribe();
            },
            getSnapshot: function () {
              return n;
            },
            toJSON: function () {
              return { id: e };
            },
          };
        return (this.children.set(e, o), o);
      }),
      (t.prototype.spawnActor = function (t, e) {
        return (this.children.set(e, t), t);
      }),
      (t.prototype.spawnActivity = function (t) {
        var e =
          this.machine.options && this.machine.options.activities
            ? this.machine.options.activities[t.type]
            : void 0;
        if (e) {
          var n = e(this.state.context, t);
          this.spawnEffect(t.id, n);
        }
      }),
      (t.prototype.spawnEffect = function (t, e) {
        this.children.set(t, {
          id: t,
          send: function () {},
          subscribe: function () {
            return { unsubscribe: function () {} };
          },
          stop: e || void 0,
          getSnapshot: function () {},
          toJSON: function () {
            return { id: t };
          },
        });
      }),
      (t.prototype.attachDev = function () {
        var t = me();
        if (this.options.devTools && t) {
          if (t.__REDUX_DEVTOOLS_EXTENSION__) {
            var e = "object" == typeof this.options.devTools ? this.options.devTools : void 0;
            ((this.devTools = t.__REDUX_DEVTOOLS_EXTENSION__.connect(
              j(
                j(
                  {
                    name: this.id,
                    autoPause: !0,
                    stateSanitizer: function (t) {
                      return { value: t.value, context: t.context, actions: t.actions };
                    },
                  },
                  e,
                ),
                { features: j({ jump: !1, skip: !1 }, e ? e.features : void 0) },
              ),
              this.machine,
            )),
              this.devTools.init(this.state));
          }
          be(this);
        }
      }),
      (t.prototype.toJSON = function () {
        return { id: this.id };
      }),
      (t.prototype[at] = function () {
        return this;
      }),
      (t.prototype.getSnapshot = function () {
        return this.status === Se.NotStarted ? this.initialState : this._state;
      }),
      (t.defaultOptions = (function (t) {
        return {
          execute: !0,
          deferEvents: !0,
          clock: {
            setTimeout: function (t, e) {
              return setTimeout(t, e);
            },
            clearTimeout: function (t) {
              return clearTimeout(t);
            },
          },
          logger: t.console.log.bind(console),
          devTools: !1,
        };
      })("undefined" != typeof self ? self : global)),
      (t.interpret = Oe),
      t
    );
  })();
function Oe(t, e) {
  return new Ee(t, e);
}
!(function (t) {
  ((t[(t.Effect = 1)] = "Effect"), (t[(t.LayoutEffect = 2)] = "LayoutEffect"));
})(_e || (_e = {}));
var Te = c.useLayoutEffect;
function Pe(t) {
  var e = c.useRef();
  return (e.current || (e.current = { v: t() }), e.current.v);
}
var je = function (t, e) {
    var n = "function" == typeof Symbol && t[Symbol.iterator];
    if (!n) return t;
    var r,
      i,
      o = n.call(t),
      a = [];
    try {
      for (; (void 0 === e || e-- > 0) && !(r = o.next()).done;) a.push(r.value);
    } catch (Mt) {
      i = { error: Mt };
    } finally {
      try {
        r && !r.done && (n = o.return) && n.call(o);
      } finally {
        if (i) throw i.error;
      }
    }
    return a;
  },
  Ae = function (t) {
    var e = "function" == typeof Symbol && Symbol.iterator,
      n = e && t[e],
      r = 0;
    if (n) return n.call(t);
    if (t && "number" == typeof t.length)
      return {
        next: function () {
          return (t && r >= t.length && (t = void 0), { value: t && t[r++], done: !t });
        },
      };
    throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
  };
var Ne = function (t, e) {
    var n = "function" == typeof Symbol && t[Symbol.iterator];
    if (!n) return t;
    var r,
      i,
      o = n.call(t),
      a = [];
    try {
      for (; (void 0 === e || e-- > 0) && !(r = o.next()).done;) a.push(r.value);
    } catch (Mt) {
      i = { error: Mt };
    } finally {
      try {
        r && !r.done && (n = o.return) && n.call(o);
      } finally {
        if (i) throw i.error;
      }
    }
    return a;
  },
  ke = function (t, e, n) {
    if (n || 2 === arguments.length)
      for (var r, i = 0, o = e.length; i < o; i++)
        (!r && i in e) || (r || (r = Array.prototype.slice.call(e, 0, i)), (r[i] = e[i]));
    return t.concat(r || Array.prototype.slice.call(e));
  };
function Ie(t, e) {
  (0, t.exec)(e.context, e._event.data, { action: t, state: e, _event: e._event })();
}
function Ce(t) {
  var e = (0, c.useRef)([]),
    n = (0, c.useRef)([]);
  (Te(function () {
    var r = t.subscribe(function (t) {
      var r, i;
      if (t.actions.length) {
        var o = Ne(
            (function (t, e) {
              var n,
                r,
                i = je([[], []], 2),
                o = i[0],
                a = i[1];
              try {
                for (var s = Ae(t), c = s.next(); !c.done; c = s.next()) {
                  var u = c.value;
                  e(u) ? o.push(u) : a.push(u);
                }
              } catch (f) {
                n = { error: f };
              } finally {
                try {
                  c && !c.done && (r = s.return) && r.call(s);
                } finally {
                  if (n) throw n.error;
                }
              }
              return [o, a];
            })(
              t.actions.filter(function (t) {
                return "function" == typeof t.exec && "__effect" in t.exec;
              }),
              function (t) {
                return t.exec.__effect === _e.Effect;
              },
            ),
            2,
          ),
          a = o[0],
          s = o[1];
        ((r = e.current).push.apply(
          r,
          ke(
            [],
            Ne(
              a.map(function (e) {
                return [e, t];
              }),
            ),
            !1,
          ),
        ),
          (i = n.current).push.apply(
            i,
            ke(
              [],
              Ne(
                s.map(function (e) {
                  return [e, t];
                }),
              ),
              !1,
            ),
          ));
      }
    });
    return function () {
      r.unsubscribe();
    };
  }, []),
    Te(function () {
      for (; n.current.length;) {
        var t = Ne(n.current.shift(), 2);
        Ie(t[0], t[1]);
      }
    }),
    (0, c.useEffect)(function () {
      for (; e.current.length;) {
        var t = Ne(e.current.shift(), 2);
        Ie(t[0], t[1]);
      }
    }));
}
var De = function () {
    return (
      (De =
        Object.assign ||
        function (t) {
          for (var e, n = 1, r = arguments.length; n < r; n++)
            for (var i in (e = arguments[n]))
              Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
          return t;
        }),
      De.apply(this, arguments)
    );
  },
  Re = function (t, e) {
    var n = {};
    for (var r in t)
      Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
      var i = 0;
      for (r = Object.getOwnPropertySymbols(t); i < r.length; i++)
        e.indexOf(r[i]) < 0 &&
          Object.prototype.propertyIsEnumerable.call(t, r[i]) &&
          (n[r[i]] = t[r[i]]);
    }
    return n;
  };
var Le = function (t, e) {
  var n = "function" == typeof Symbol && t[Symbol.iterator];
  if (!n) return t;
  var r,
    i,
    o = n.call(t),
    a = [];
  try {
    for (; (void 0 === e || e-- > 0) && !(r = o.next()).done;) a.push(r.value);
  } catch (Mt) {
    i = { error: Mt };
  } finally {
    try {
      r && !r.done && (n = o.return) && n.call(o);
    } finally {
      if (i) throw i.error;
    }
  }
  return a;
};
function Ve(t, e) {
  void 0 === e && (e = {});
  var n = (0, c.useCallback)(function (t) {
      var e = void 0 === t.changed && Object.keys(t.children).length;
      (t.changed || e) && a(t);
    }, []),
    r = (function (t, e, n) {
      void 0 === e && (e = {});
      var r = Pe(function () {
          return "function" == typeof t ? t() : t;
        }),
        i = e.context,
        o = e.guards,
        a = e.actions,
        s = e.activities,
        c = e.services,
        u = e.delays,
        f = e.state,
        l = Re(e, ["context", "guards", "actions", "activities", "services", "delays", "state"]),
        h = Pe(function () {
          var t = { context: i, guards: o, actions: a, activities: s, services: c, delays: u };
          return Oe(
            r.withConfig(t, function () {
              return De(De({}, r.context), i);
            }),
            De({ deferEvents: !0 }, l),
          );
        });
      return (
        Te(
          function () {
            var t;
            return (
              n &&
                (t = h.subscribe(
                  (function (t) {
                    if ("object" == typeof t) return t;
                    var e = function () {};
                    return { next: t, error: void 0 || e, complete: void 0 || e };
                  })(n),
                )),
              function () {
                null == t || t.unsubscribe();
              }
            );
          },
          [n],
        ),
        Te(function () {
          return (
            h.start(f ? Wt.create(f) : void 0),
            function () {
              h.stop();
            }
          );
        }, []),
        Te(
          function () {
            (Object.assign(h.machine.options.actions, a),
              Object.assign(h.machine.options.guards, o),
              Object.assign(h.machine.options.activities, s),
              Object.assign(h.machine.options.services, c),
              Object.assign(h.machine.options.delays, u));
          },
          [a, o, s, c, u],
        ),
        Ce(h),
        h
      );
    })(t, e, n),
    i = Le(
      (0, c.useState)(function () {
        var t = r.machine.initialState;
        return e.state ? Wt.create(e.state) : t;
      }),
      2,
    ),
    o = i[0],
    a = i[1];
  return [o, r.send, r];
}
var Me = e((t) => {
    Object.defineProperty(t, "__esModule", { value: !0 });
    t.IS_PRODUCTION = !0;
  }),
  Ue = e((t) => {
    (Object.defineProperty(t, "__esModule", { value: !0 }),
      (t.__assign = function () {
        return (
          (t.__assign =
            Object.assign ||
            function (t) {
              for (var e, n = 1, r = arguments.length; n < r; n++)
                for (var i in (e = arguments[n]))
                  Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
              return t;
            }),
          t.__assign.apply(this, arguments)
        );
      }),
      (t.__read = function (t, e) {
        var n = "function" == typeof Symbol && t[Symbol.iterator];
        if (!n) return t;
        var r,
          i,
          o = n.call(t),
          a = [];
        try {
          for (; (void 0 === e || e-- > 0) && !(r = o.next()).done;) a.push(r.value);
        } catch (Mt) {
          i = { error: Mt };
        } finally {
          try {
            r && !r.done && (n = o.return) && n.call(o);
          } finally {
            if (i) throw i.error;
          }
        }
        return a;
      }),
      (t.__rest = function (t, e) {
        var n = {};
        for (var r in t)
          Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
        if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
          var i = 0;
          for (r = Object.getOwnPropertySymbols(t); i < r.length; i++)
            e.indexOf(r[i]) < 0 &&
              Object.prototype.propertyIsEnumerable.call(t, r[i]) &&
              (n[r[i]] = t[r[i]]);
        }
        return n;
      }),
      (t.__spreadArray = function (t, e, n) {
        if (n || 2 === arguments.length)
          for (var r, i = 0, o = e.length; i < o; i++)
            (!r && i in e) || (r || (r = Array.prototype.slice.call(e, 0, i)), (r[i] = e[i]));
        return t.concat(r || Array.prototype.slice.call(e));
      }),
      (t.__values = function (t) {
        var e = "function" == typeof Symbol && Symbol.iterator,
          n = e && t[e],
          r = 0;
        if (n) return n.call(t);
        if (t && "number" == typeof t.length)
          return {
            next: function () {
              return (t && r >= t.length && (t = void 0), { value: t && t[r++], done: !t });
            },
          };
        throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
      }));
  }),
  $e = e((t) => {
    Object.defineProperty(t, "__esModule", { value: !0 });
    ((t.DEFAULT_GUARD_TYPE = "xstate.guard"),
      (t.EMPTY_ACTIVITY_MAP = {}),
      (t.STATE_DELIMITER = "."),
      (t.TARGETLESS_KEY = ""));
  }),
  Fe = e((t) => {
    Object.defineProperty(t, "__esModule", { value: !0 });
    var e = Ue(),
      n = $e(),
      r = Me();
    function i(t) {
      return Object.keys(t);
    }
    function o(t, e) {
      try {
        return v(t) ? t : t.toString().split(e);
      } catch (n) {
        throw new Error("'".concat(t, "' is not a valid state path."));
      }
    }
    function a(t) {
      return (
        "object" == typeof t && "value" in t && "context" in t && "event" in t && "_event" in t
      );
    }
    function s(t, e) {
      return a(t) ? t.value : v(t) ? c(t) : "string" != typeof t ? t : c(o(t, e));
    }
    function c(t) {
      if (1 === t.length) return t[0];
      for (var e = {}, n = e, r = 0; r < t.length - 1; r++)
        r === t.length - 2 ? (n[t[r]] = t[r + 1]) : ((n[t[r]] = {}), (n = n[t[r]]));
      return e;
    }
    function u(t, e) {
      for (var n = {}, r = i(t), o = 0; o < r.length; o++) {
        var a = r[o];
        n[a] = e(t[a], a, t, o);
      }
      return n;
    }
    function f(t) {
      var n;
      return (n = []).concat.apply(n, e.__spreadArray([], e.__read(t), !1));
    }
    function l(t) {
      return v(t) ? t : [t];
    }
    function h(t) {
      return void 0 === t ? [] : l(t);
    }
    function d(t, e) {
      return u(t.states, function (t, n) {
        if (t) {
          var r = (y(e) ? void 0 : e[n]) || (t ? t.current : void 0);
          if (r) return { current: r, states: d(t, r) };
        }
      });
    }
    function v(t) {
      return Array.isArray(t);
    }
    function p(t) {
      return "function" == typeof t;
    }
    function y(t) {
      return "string" == typeof t;
    }
    ((t.warn = function () {}),
      r.IS_PRODUCTION ||
        (t.warn = function (t, e) {
          var n = t instanceof Error ? t : void 0;
          if ((n || !t) && void 0 !== console) {
            var r = ["Warning: ".concat(e)];
            (n && r.push(n), console.warn.apply(console, r));
          }
        }));
    var g = (function () {
      return ("function" == typeof Symbol && Symbol.observable) || "@@observable";
    })();
    function m(t) {
      try {
        return "__xstatenode" in t;
      } catch (e) {
        return !1;
      }
    }
    var b = (function () {
      var t = 0;
      return function () {
        return (++t).toString(16);
      };
    })();
    function x(t, n) {
      return y(t) || "number" == typeof t ? e.__assign({ type: t }, n) : t;
    }
    ((t.evaluateGuard = function (t, e, r, i, o) {
      var a = t.options.guards,
        s = { state: o, cond: e, _event: i };
      if (e.type === n.DEFAULT_GUARD_TYPE)
        return ((null == a ? void 0 : a[e.name]) || e.predicate)(r, i.data, s);
      var c = a[e.type];
      if (!c)
        throw new Error(
          "Guard '".concat(e.type, "' is not implemented on machine '").concat(t.id, "'."),
        );
      return c(r, i.data, s);
    }),
      (t.flatten = f),
      (t.getEventType = function (t) {
        try {
          return y(t) || "number" == typeof t ? "".concat(t) : t.type;
        } catch (e) {
          throw new Error("Events must be strings or objects with a string event.type property.");
        }
      }),
      (t.isActor = function (t) {
        return !!t && "function" == typeof t.send;
      }),
      (t.isArray = v),
      (t.isBehavior = function (t) {
        return (
          null !== t &&
          "object" == typeof t &&
          "transition" in t &&
          "function" == typeof t.transition
        );
      }),
      (t.isBuiltInEvent = function (t) {
        return /^(done|error)\./.test(t);
      }),
      (t.isFunction = p),
      (t.isMachine = m),
      (t.isObservable = function (t) {
        try {
          return "subscribe" in t && p(t.subscribe);
        } catch (e) {
          return !1;
        }
      }),
      (t.isPromiseLike = function (t) {
        return (
          t instanceof Promise || !(null === t || (!p(t) && "object" != typeof t) || !p(t.then))
        );
      }),
      (t.isStateLike = a),
      (t.isString = y),
      (t.keys = i),
      (t.mapContext = function (t, n, r) {
        var i, o;
        if (p(t)) return t(n, r.data);
        var a = {};
        try {
          for (var s = e.__values(Object.keys(t)), c = s.next(); !c.done; c = s.next()) {
            var u = c.value,
              f = t[u];
            p(f) ? (a[u] = f(n, r.data)) : (a[u] = f);
          }
        } catch (l) {
          i = { error: l };
        } finally {
          try {
            c && !c.done && (o = s.return) && o.call(s);
          } finally {
            if (i) throw i.error;
          }
        }
        return a;
      }),
      (t.mapFilterValues = function (t, n, r) {
        var o,
          a,
          s = {};
        try {
          for (var c = e.__values(i(t)), u = c.next(); !u.done; u = c.next()) {
            var f = u.value,
              l = t[f];
            r(l) && (s[f] = n(l, f, t));
          }
        } catch (h) {
          o = { error: h };
        } finally {
          try {
            u && !u.done && (a = c.return) && a.call(c);
          } finally {
            if (o) throw o.error;
          }
        }
        return s;
      }),
      (t.mapValues = u),
      (t.matchesState = function t(e, r, o) {
        void 0 === o && (o = n.STATE_DELIMITER);
        var a = s(e, o),
          c = s(r, o);
        return y(c)
          ? !!y(a) && c === a
          : y(a)
            ? a in c
            : i(a).every(function (e) {
                return e in c && t(a[e], c[e]);
              });
      }),
      (t.nestedPath = function (t, n) {
        return function (r) {
          var i,
            o,
            a = r;
          try {
            for (var s = e.__values(t), c = s.next(); !c.done; c = s.next()) {
              var u = c.value;
              a = a[n][u];
            }
          } catch (f) {
            i = { error: f };
          } finally {
            try {
              c && !c.done && (o = s.return) && o.call(s);
            } finally {
              if (i) throw i.error;
            }
          }
          return a;
        };
      }),
      (t.normalizeTarget = function (t) {
        if (void 0 !== t && t !== n.TARGETLESS_KEY) return h(t);
      }),
      (t.partition = function (t, n) {
        var r,
          i,
          o = e.__read([[], []], 2),
          a = o[0],
          s = o[1];
        try {
          for (var c = e.__values(t), u = c.next(); !u.done; u = c.next()) {
            var f = u.value;
            n(f) ? a.push(f) : s.push(f);
          }
        } catch (l) {
          r = { error: l };
        } finally {
          try {
            u && !u.done && (i = c.return) && i.call(c);
          } finally {
            if (r) throw r.error;
          }
        }
        return [a, s];
      }),
      (t.path = function (t) {
        return function (n) {
          var r,
            i,
            o = n;
          try {
            for (var a = e.__values(t), s = a.next(); !s.done; s = a.next()) {
              o = o[s.value];
            }
          } catch (c) {
            r = { error: c };
          } finally {
            try {
              s && !s.done && (i = a.return) && i.call(a);
            } finally {
              if (r) throw r.error;
            }
          }
          return o;
        };
      }),
      (t.pathToStateValue = c),
      (t.reportUnhandledExceptionOnInvocation = function (t, e, n) {
        if (!r.IS_PRODUCTION) {
          var i = t.stack ? " Stacktrace was '".concat(t.stack, "'") : "";
          if (t === e)
            console.error(
              "Missing onError handler for invocation '"
                .concat(n, "', error was '")
                .concat(t, "'.")
                .concat(i),
            );
          else {
            var o = e.stack ? " Stacktrace was '".concat(e.stack, "'") : "";
            console.error(
              "Missing onError handler and/or unhandled exception/promise rejection for invocation '".concat(
                n,
                "'. ",
              ) +
                "Original error: '"
                  .concat(t, "'. ")
                  .concat(i, " Current error is '")
                  .concat(e, "'.")
                  .concat(o),
            );
          }
        }
      }),
      (t.symbolObservable = g),
      (t.toArray = h),
      (t.toArrayStrict = l),
      (t.toEventObject = x),
      (t.toGuard = function (t, e) {
        if (t)
          return y(t)
            ? { type: n.DEFAULT_GUARD_TYPE, name: t, predicate: e ? e[t] : void 0 }
            : p(t)
              ? { type: n.DEFAULT_GUARD_TYPE, name: t.name, predicate: t }
              : t;
      }),
      (t.toInvokeSource = function (t) {
        return "string" == typeof t ? { type: t } : t;
      }),
      (t.toObserver = function (t, e, n) {
        if ("object" == typeof t) return t;
        var r = function () {};
        return { next: t, error: e || r, complete: n || r };
      }),
      (t.toSCXMLEvent = function (t, n) {
        if (!y(t) && "$$type" in t && "scxml" === t.$$type) return t;
        var r = x(t);
        return e.__assign({ name: r.type, data: r, $$type: "scxml", type: "external" }, n);
      }),
      (t.toStatePath = o),
      (t.toStatePaths = function t(e) {
        return e
          ? y(e)
            ? [[e]]
            : f(
                i(e).map(function (n) {
                  var r = e[n];
                  return "string" == typeof r || (r && Object.keys(r).length)
                    ? t(e[n]).map(function (t) {
                        return [n].concat(t);
                      })
                    : [[n]];
                }),
              )
          : [[]];
      }),
      (t.toStateValue = s),
      (t.toTransitionConfigArray = function (t, n) {
        return l(n).map(function (n) {
          return void 0 === n || "string" == typeof n || m(n)
            ? { target: n, event: t }
            : e.__assign(e.__assign({}, n), { event: t });
        });
      }),
      (t.uniqueId = b),
      (t.updateContext = function (n, o, a, s) {
        return (
          r.IS_PRODUCTION || t.warn(!!n, "Attempting to update undefined context"),
          n
            ? a.reduce(function (t, n) {
                var r,
                  a,
                  c = n.assignment,
                  u = { state: s, action: n, _event: o },
                  f = {};
                if (p(c)) f = c(t, o.data, u);
                else
                  try {
                    for (var l = e.__values(i(c)), h = l.next(); !h.done; h = l.next()) {
                      var d = h.value,
                        v = c[d];
                      f[d] = p(v) ? v(t, o.data, u) : v;
                    }
                  } catch (y) {
                    r = { error: y };
                  } finally {
                    try {
                      h && !h.done && (a = l.return) && a.call(l);
                    } finally {
                      if (r) throw r.error;
                    }
                  }
                return Object.assign({}, t, f);
              }, n)
            : n
        );
      }),
      (t.updateHistoryStates = d),
      (t.updateHistoryValue = function (t, e) {
        return { current: e, states: d(t, e) };
      }));
  }),
  ze = e((t) => {
    (Object.defineProperty(t, "__esModule", { value: !0 }),
      (function (t) {
        ((t.Start = "xstate.start"),
          (t.Stop = "xstate.stop"),
          (t.Raise = "xstate.raise"),
          (t.Send = "xstate.send"),
          (t.Cancel = "xstate.cancel"),
          (t.NullEvent = ""),
          (t.Assign = "xstate.assign"),
          (t.After = "xstate.after"),
          (t.DoneState = "done.state"),
          (t.DoneInvoke = "done.invoke"),
          (t.Log = "xstate.log"),
          (t.Init = "xstate.init"),
          (t.Invoke = "xstate.invoke"),
          (t.ErrorExecution = "error.execution"),
          (t.ErrorCommunication = "error.communication"),
          (t.ErrorPlatform = "error.platform"),
          (t.ErrorCustom = "xstate.error"),
          (t.Update = "xstate.update"),
          (t.Pure = "xstate.pure"),
          (t.Choose = "xstate.choose"));
      })(t.ActionTypes || (t.ActionTypes = {})),
      (function (t) {
        ((t.Parent = "#_parent"), (t.Internal = "#_internal"));
      })(t.SpecialTargets || (t.SpecialTargets = {})));
  }),
  Be = e((t) => {
    Object.defineProperty(t, "__esModule", { value: !0 });
    var e = ze(),
      n = e.ActionTypes.Start,
      r = e.ActionTypes.Stop,
      i = e.ActionTypes.Raise,
      o = e.ActionTypes.Send,
      a = e.ActionTypes.Cancel,
      s = e.ActionTypes.NullEvent,
      c = e.ActionTypes.Assign,
      u = e.ActionTypes.After,
      f = e.ActionTypes.DoneState,
      l = e.ActionTypes.Log,
      h = e.ActionTypes.Init,
      d = e.ActionTypes.Invoke,
      v = e.ActionTypes.ErrorExecution,
      p = e.ActionTypes.ErrorPlatform,
      y = e.ActionTypes.ErrorCustom,
      g = e.ActionTypes.Update,
      m = e.ActionTypes.Choose,
      b = e.ActionTypes.Pure;
    ((t.after = u),
      (t.assign = c),
      (t.cancel = a),
      (t.choose = m),
      (t.doneState = f),
      (t.error = y),
      (t.errorExecution = v),
      (t.errorPlatform = p),
      (t.init = h),
      (t.invoke = d),
      (t.log = l),
      (t.nullEvent = s),
      (t.pure = b),
      (t.raise = i),
      (t.send = o),
      (t.start = n),
      (t.stop = r),
      (t.update = g));
  }),
  Je = e((t) => {
    Object.defineProperty(t, "__esModule", { value: !0 });
    (Ue(), Me());
    var e = Fe(),
      n = (ze(), Be());
    n.init;
    t.assign = function (t) {
      return { type: n.assign, assignment: t };
    };
  });
export { E as i, Ve as n, ue as r, Je as t };
