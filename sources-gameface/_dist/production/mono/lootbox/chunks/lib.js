import { n as e, r as t, t as n } from "./rolldown-runtime.js";
var r = e({
    AwilixError: () => o,
    AwilixRegistrationError: () => s,
    AwilixResolutionError: () => a,
    AwilixTypeError: () => i,
    InjectionMode: () => l,
    Lifetime: () => c,
    RESOLVER: () => w,
    aliasTo: () => C,
    asClass: () => A,
    asFunction: () => E,
    asValue: () => _,
    createBuildResolver: () => F,
    createContainer: () => M,
    createDisposableResolver: () => S,
    isClass: () => b,
    isFunction: () => y,
  }),
  u = class extends Error {
    constructor(e) {
      (super(e),
        Object.defineProperty(this, "message", { enumerable: !1, value: e }),
        Object.defineProperty(this, "name", { enumerable: !1, value: this.constructor.name }),
        "captureStackTrace" in Error
          ? Error.captureStackTrace(this, this.constructor)
          : Object.defineProperty(this, "stack", {
              enumerable: !1,
              value: Error(e).stack,
              writable: !0,
              configurable: !0,
            }));
    }
  },
  o = class extends u {},
  i = class e extends o {
    constructor(e, t, n, r) {
      super(`${e}: expected ${t} to be ${n}, but got ${r}.`);
    }
    static assert(t, n, r, u, o) {
      if (!t) throw new e(n, r, u, o);
      return t;
    }
  },
  a = class extends o {
    constructor(e, t, n) {
      const r = e.toString(),
        u = t.map(({ name: e }) => e.toString());
      u.push(r);
      let o = `Could not resolve '${r}'.`;
      (n && (o += ` ${n}`), (o += "\n\n"), (o += `Resolution path: ${u.join(" -> ")}`), super(o));
    }
  },
  s = class extends o {
    constructor(e, t) {
      let n = `Could not register '${e.toString()}'.`;
      (t && (n += ` ${t}`), super(n));
    }
  },
  l = { PROXY: "PROXY", CLASSIC: "CLASSIC" },
  c = { SINGLETON: "SINGLETON", TRANSIENT: "TRANSIENT", SCOPED: "SCOPED" };
function f(e) {
  const t = e.length;
  let n = 0,
    r = "EOF",
    u = "",
    o = 0,
    i = 0,
    a = 0;
  return {
    next: function (e = 0) {
      return ((o = e), s(), m());
    },
    done: function () {
      return "EOF" === r;
    },
  };
  function s() {
    for (u = "", r = "EOF"; ;) {
      if (n >= t) return (r = "EOF");
      const u = e.charAt(n);
      if (d(u)) n++;
      else
        switch (u) {
          case "(":
            return (n++, i++, (r = u));
          case ")":
            return (n++, a++, (r = u));
          case "*":
          case ",":
            return (n++, (r = u));
          case "=":
            return (n++, 1 & o || c(), (r = u));
          case "/": {
            n++;
            const t = e.charAt(n);
            ("/" === t && (f((e) => "\n" === e, !0), n++),
              "*" === t &&
                (f((t) => {
                  const r = e.charAt(n + 1);
                  return "*" === t && "/" === r;
                }, !0),
                n++));
            break;
          }
          default:
            if (g(u)) return (l(), r);
            n++;
        }
    }
  }
  function l() {
    const t = e.charAt(n),
      o = ++n;
    for (; v(e.charAt(n));) n++;
    return (
      (u = "" + t + e.substring(o, n)),
      (r = "function" === u || "class" === u ? u : "ident"),
      "ident" !== r && (u = ""),
      u
    );
  }
  function c() {
    f((e) => {
      const t = i === a + 1;
      return !("," !== e || !t) || ("(" === e ? (i++, !1) : !(")" !== e || (a++, !t)));
    });
  }
  function f(t, r = !1) {
    for (; n < e.length;) {
      const u = e.charAt(n);
      if (t(u)) return;
      if (!r) {
        if (d(u)) {
          n++;
          continue;
        }
        if (p(u)) {
          h();
          continue;
        }
      }
      n++;
    }
  }
  function h() {
    const t = e.charAt(n);
    for (n++; n < e.length;) {
      const r = e.charAt(n),
        u = e.charAt(n - 1);
      if (r === t && "\\" !== u) return void n++;
      ("`" === t &&
        "$" === e.charAt(n + 1) &&
        "{" === e.charAt(n + 2) &&
        ((n += 2), f((e) => "}" === e)),
        n++);
    }
  }
  function m() {
    return u ? { value: u, type: r } : { type: r };
  }
}
function d(e) {
  switch (e) {
    case "\r":
    case "\n":
    case " ":
      return !0;
  }
  return !1;
}
function p(e) {
  switch (e) {
    case "'":
    case '"':
    case "`":
      return !0;
  }
  return !1;
}
var h = /^[_$a-zA-Z\xA0-\uFFFF]$/,
  m = /^[?._$a-zA-Z0-9\xA0-\uFFFF]$/;
function g(e) {
  return h.test(e);
}
function v(e) {
  return m.test(e);
}
function b(e) {
  if ("function" != typeof e) return !1;
  const t = f(e.toString()),
    n = t.next();
  if ("class" === n.type) return !0;
  const r = t.next();
  return !("function" !== n.type || !r.value || r.value[0] !== r.value[0].toUpperCase());
}
function y(e) {
  return "function" == typeof e;
}
var w = Symbol("Awilix Resolver Config");
function _(e) {
  return { resolve: () => e, isLeakSafe: !0 };
}
function E(e, t) {
  if (!y(e)) throw new i("asFunction", "fn", "function", e);
  return ((t = D({ lifetime: c.TRANSIENT }, t, e[w])), S(F({ resolve: O(e), ...t })));
}
function A(e, t) {
  if (!y(e)) throw new i("asClass", "Type", "class", e);
  t = D({ lifetime: c.TRANSIENT }, t, e[w]);
  const n = O(function (...t) {
    return Reflect.construct(e, t);
  }, e);
  return S(F({ ...t, resolve: n }));
}
function C(e) {
  return { resolve: (t) => t.resolve(e), isLeakSafe: !0 };
}
function F(e) {
  function t(e) {
    return F({ ...this, lifetime: e });
  }
  function n(e) {
    return F({ ...this, injectionMode: e });
  }
  return x(e, {
    setLifetime: t,
    inject: function (e) {
      return F({ ...this, injector: e });
    },
    transient: k(t, c.TRANSIENT),
    scoped: k(t, c.SCOPED),
    singleton: k(t, c.SINGLETON),
    setInjectionMode: n,
    proxy: k(n, l.PROXY),
    classic: k(n, l.CLASSIC),
  });
}
function S(e) {
  return x(e, {
    disposer: function (e) {
      return S({ ...this, dispose: e });
    },
  });
}
function k(e, t) {
  return function () {
    return e.call(this, t);
  };
}
function D(e, ...t) {
  return Object.assign({}, e, ...t);
}
function x(e, t) {
  return { ...e, ...t };
}
function B(e, t) {
  const n = t(e),
    r = ((u = [...Reflect.ownKeys(e.cradle), ...Reflect.ownKeys(n)]), Array.from(new Set(u)));
  var u;
  return new Proxy(
    {},
    {
      get: (t, r) =>
        r === Symbol.iterator
          ? function* () {
              for (const t in e.cradle) yield t;
              for (const e in n) yield e;
            }
          : r in n
            ? n[r]
            : e.resolve(r),
      ownKeys: () => r,
      getOwnPropertyDescriptor(e, t) {
        if (r.indexOf(t) > -1) return { enumerable: !0, configurable: !0 };
      },
    },
  );
}
function O(e, t) {
  t || (t = e);
  const n = P(t);
  return function (t) {
    if ((this.injectionMode || t.options.injectionMode || l.PROXY) !== l.CLASSIC)
      return e(this.injector ? B(t, this.injector) : t.cradle);
    if (n.length > 0) {
      const r = this.injector
        ? (function (e, t) {
            return function (n, r) {
              return n in t ? t[n] : e.resolve(n, r);
            };
          })(t, this.injector(t))
        : t.resolve;
      return e(...n.map((e) => r(e.name, { allowUnregistered: e.optional })));
    }
    return e();
  };
}
function P(e) {
  const t = (function (e) {
    const { next: t, done: n } = f(e),
      r = [];
    let u = null;
    for (s(); !n();)
      switch (u.type) {
        case "class":
          if (!i()) return null;
          break;
        case "function": {
          const e = s();
          ("ident" !== e.type && "*" !== e.type) || s();
          break;
        }
        case "(":
          o();
          break;
        case ")":
          return r;
        case "ident": {
          const e = { name: u.value, optional: !1 };
          if ("async" === u.value) {
            const e = s();
            if (e && "=" !== e.type) break;
          }
          return (r.push(e), r);
        }
        default:
          throw l();
      }
    return r;
    function o() {
      let e = { name: "", optional: !1 };
      for (; !n();)
        switch ((s(), u.type)) {
          case "ident":
            e.name = u.value;
            break;
          case "=":
            e.optional = !0;
            break;
          case ",":
            (r.push(e), (e = { name: "", optional: !1 }));
            break;
          case ")":
            return void (e.name && r.push(e));
          default:
            throw l();
        }
    }
    function i() {
      for (; !n();) {
        if (a()) {
          if ((s(1), "(" !== u.type)) continue;
          return !0;
        }
        s(1);
      }
      return !1;
    }
    function a() {
      return "ident" === u.type && "constructor" === u.value;
    }
    function s(e = 0) {
      return ((u = t(e)), u);
    }
    function l() {
      return new SyntaxError(
        `Parsing parameter list, did not expect ${u.type} token${u.value ? ` (${u.value})` : ""}`,
      );
    }
  })(e.toString());
  if (!t) {
    const t = Object.getPrototypeOf(e);
    return "function" == typeof t && t !== Function.prototype ? P(t) : [];
  }
  return t;
}
var T = Symbol("familyTree"),
  N = Symbol("rollUpRegistrations"),
  j = "AwilixContainerCradle";
function M(e = {}) {
  return L(e);
}
function L(e, t, n) {
  e = { injectionMode: l.PROXY, strict: !1, ...e };
  const r = n ?? [],
    u = {},
    o = new Proxy(
      {},
      {
        get: (e, t) => w(t),
        set: (e, t) => {
          throw new Error(
            `Attempted setting property "${t}" on container cradle - this is not allowed.`,
          );
        },
        ownKeys: () => Array.from(o),
        getOwnPropertyDescriptor(e, t) {
          const n = m();
          if (Object.getOwnPropertyDescriptor(n, t)) return { enumerable: !0, configurable: !0 };
        },
      },
    ),
    f = {
      options: e,
      cradle: o,
      inspect: function () {
        return `[AwilixContainer (${t ? "scoped, " : ""}registrations: ${Object.keys(f.registrations).length})]`;
      },
      cache: new Map(),
      loadModules: () => {
        throw new Error("loadModules is not supported in the browser.");
      },
      createScope: function () {
        return L(e, f, r);
      },
      register: function (n, r) {
        const o = (function (e, t) {
            const n = e;
            return "string" == typeof n || "symbol" == typeof n ? { [e]: t } : n;
          })(n, r),
          i = [...Object.keys(o), ...Object.getOwnPropertySymbols(o)];
        for (const a of i) {
          const n = o[a];
          if (e.strict && n.lifetime === c.SINGLETON && t)
            throw new s(a, "Cannot register a singleton on a scoped container.");
          u[a] = n;
        }
        return f;
      },
      build: function (e, t) {
        if (e && e.resolve) return e.resolve(f);
        const n = "build",
          r = "targetOrResolver";
        return (
          i.assert(e, n, r, "a registration, function or class", e),
          i.assert("function" == typeof e, n, r, "a function or class", e),
          (b(e) ? A(e, t) : E(e, t)).resolve(f)
        );
      },
      resolve: w,
      hasRegistration: function (e) {
        return !!y(e);
      },
      dispose: function () {
        const e = Array.from(f.cache.entries());
        return (
          f.cache.clear(),
          Promise.all(
            e.map(([, e]) => {
              const { resolver: t, value: n } = e,
                r = t;
              return r.dispose ? Promise.resolve().then(() => r.dispose(n)) : Promise.resolve();
            }),
          ).then(() => {})
        );
      },
      getRegistration: y,
      [N]: m,
      get registrations() {
        return m();
      },
    },
    d = t ? [f].concat(t[T]) : [f];
  f[T] = d;
  const p = (h = d)[h.length - 1];
  var h;
  return f;
  function m() {
    return { ...(t && t[N]()), ...u };
  }
  function* g() {
    const e = m();
    for (const t in e) yield t;
  }
  function v() {
    return Object.prototype.toString.call(o);
  }
  function y(e) {
    const n = u[e];
    return n || (t ? t.getRegistration(e) : null);
  }
  function w(t, n) {
    n = n || {};
    try {
      const u = y(t);
      if (r.some(({ name: e }) => e === t)) throw new a(t, r, "Cyclic dependencies detected.");
      if ("toJSON" === t) return v;
      if ("constructor" === t) return M;
      if (!u) {
        switch (t) {
          case "inspect":
          case "toString":
            return v;
          case Symbol.toStringTag:
            return j;
          case "then":
            return;
          case Symbol.iterator:
            return g;
        }
        if (n.allowUnregistered) return;
        throw new a(t, r);
      }
      const o = u.lifetime || c.TRANSIENT;
      if (e.strict && !u.isLeakSafe) {
        const e = r.findIndex(({ lifetime: e }) => {
          return (
            (n = o),
            ((t = e) === c.SINGLETON && n !== c.SINGLETON) || (t === c.SCOPED && n === c.TRANSIENT)
          );
          var t, n;
        });
        if (e > -1)
          throw new a(
            t,
            r,
            `Dependency '${t.toString()}' has a shorter lifetime than its ancestor: '${r[e].name.toString()}'`,
          );
      }
      let i, s;
      switch ((r.push({ name: t, lifetime: o }), o)) {
        case c.TRANSIENT:
          s = u.resolve(f);
          break;
        case c.SINGLETON:
          ((i = p.cache.get(t)),
            i
              ? (s = i.value)
              : ((s = u.resolve(e.strict ? p : f)), p.cache.set(t, { resolver: u, value: s })));
          break;
        case c.SCOPED:
          if (((i = f.cache.get(t)), void 0 !== i)) {
            s = i.value;
            break;
          }
          ((s = u.resolve(f)), f.cache.set(t, { resolver: u, value: s }));
          break;
        default:
          throw new a(t, r, `Unknown lifetime "${u.lifetime}"`);
      }
      return (r.pop(), s);
    } catch (u) {
      throw ((r.length = 0), u);
    }
  }
}
var z = M();
function U(e, t) {
  return e && e.length > 0 ? `${e}.${t}` : t;
}
function I(e, t) {
  switch (t) {
    case "error":
      console.error(e);
      break;
    case "warn":
      console.warn(e);
      break;
    case "info":
      console.info(e);
      break;
    case "debug":
      console.debug(e);
      break;
    default:
      console.warn("Unknown severity log type:", t);
  }
}
var W = class {
    root;
    prefix;
    constructor(e = window.R.images, t) {
      ((this.root = e), (this.prefix = t));
    }
    read(e) {
      return this.readOr(e, () => {});
    }
    readOr(e, t, n = "silent") {
      const r = e.startsWith("R.images") ? e : U(this.prefix, e),
        u = (function (e, t) {
          const n = t.split(".");
          if (window.R && window.R.images) {
            const t = n[n.length - 1];
            if (!t) return;
            const r = n.slice(0, -1).reduce((e, t) => {
              if ("object" == typeof e?.[t]) return e[t];
            }, e);
            if (!r) return;
            return "function" == typeof r[t] ? r[t]() : void 0;
          }
          throw new Error("R class with images field is not defined");
        })(e.startsWith("R.images") ? window : this.root, r);
      return void 0 === u ? ("silent" !== n && I(`Resource not found: ${r}`, n), t()) : u;
    }
    readOrEmpty(e, t = "warn") {
      return this.readOr(e, () => "", t);
    }
    readOrThrow(e) {
      const t = this.read(e);
      if (void 0 === t) throw new Error(`Resource not found: ${this.prefix} ${e}`);
      return t;
    }
    has(e) {
      return void 0 !== this.read(e);
    }
  },
  $ = (function (e) {
    return (
      (e.DayMonthNumeric = "dayMonthNumeric"),
      (e.DayMonthFull = "dayMonthFull"),
      (e.DayMonthFullTime = "dayMonthFullTime"),
      (e.DayMonthAbbreviated = "dayMonthAbbreviated"),
      (e.DayMonthAbbreviatedTime = "dayMonthAbbreviatedTime"),
      (e.ShortDate = "shortDate"),
      (e.ShortTime = "ShortTime"),
      (e.ShortDateTime = "ShortDateTime"),
      (e.FullDate = "fullDate"),
      (e.FullTime = "fullTime"),
      (e.FullDateTime = "fullDateTime"),
      e
    );
  })({}),
  V = { integral: 0, gold: 1 },
  H = { fractional: 0, woZeroDigits: 1 },
  q = Object.keys(V),
  Q = Object.keys(H);
var G = { full: $.FullTime, short: $.ShortTime };
function K(e) {
  const t = new Date(1e3 * e);
  return {
    year: t.getFullYear(),
    month: t.getMonth() + 1,
    hours: t.getHours(),
    minutes: t.getMinutes(),
    seconds: t.getSeconds(),
  };
}
var X = {
    isNumberFormat: function (e) {
      return e in V;
    },
    formatNumber: function (e, t) {
      return window.formatters.getNumberFormat(t, V[e]);
    },
    numberFormats: q,
    isRealFormat: function (e) {
      return e in H;
    },
    formatReal: function (e, t, n = 2) {
      return window.formatters.getRealFormat(t, H[e], n);
    },
    realFormats: Q,
    formatDateTime: function (e, t, n = !0) {
      return window.regionalDateTime.getRegionalDateTime(t, e, n);
    },
    dateTimeFormats: $,
    formatTime: function (e, t, n = !0) {
      return window.regionalDateTime.getRegionalDateTime(t, e, n);
    },
    timeFormats: Object.keys(G),
    formatRange: function (e, t) {
      const n = (function (e, t) {
          const n = e.year === t.year;
          var r, u;
          return [
            "datetime_formats",
            "dateRange",
            "dateWithYear",
            n ? "sameYear" : "differentYear",
            n && e.month === t.month ? "sameMonth" : "differentMonth",
            ((u = t),
            (r = e).hours === u.hours && r.minutes === u.minutes && r.seconds === u.seconds
              ? "sameTime"
              : "differentTime"),
          ].join(".");
        })(K(e), K(t)),
        r = z.resolve("strings");
      return {
        start: window.regionalDateTime.getFormattedDateTime(e, r.readOrEmpty(`${n}.start`), !0),
        end: window.regionalDateTime.getFormattedDateTime(t, r.readOrEmpty(`${n}.end`), !0),
      };
    },
    toUpperCase: (e) => window.systemLocale.toUpperCase(e),
    toLowerCase: (e) => window.systemLocale.toLowerCase(e),
  },
  Y = class {
    play(e) {
      const t = window.R.sounds[e];
      "function" == typeof t
        ? engine.call("PlaySound", t.apply(window.R.sounds))
        : I(`Sound not found: ${e}`, "warn");
    }
  };
function Z(e, t, n) {
  const r = e.split("."),
    u = r[r.length - 1];
  if (!u) return;
  const o = r.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, n);
  return o && "function" == typeof o[u] ? (t ? o[u](t) : o[u]()) : void 0;
}
var J = class {
  root;
  prefix;
  constructor(e = window.R.strings, t) {
    ((this.root = e), (this.prefix = t));
  }
  read(e) {
    return this.readOr(e, () => {});
  }
  readOr(e, t, n = "silent") {
    const r = e.startsWith("R.strings") ? e : U(this.prefix, e),
      u = Z(r, void 0, e.startsWith("R.strings") ? window : this.root);
    return void 0 === u ? ("silent" !== n && I(`Resource not found: ${r}`, n), t()) : u;
  }
  readOrEmpty(e, t = "warn") {
    return this.readOr(e, () => "", t);
  }
  readOrThrow(e) {
    const t = e.startsWith("R.strings") ? e : U(this.prefix, e),
      n = Z(t, void 0, e.startsWith("R.strings") ? window : this.root);
    if (void 0 === n) throw new Error(`Resource not found: ${t}`);
    return n;
  }
  plural(e, t) {
    return this.pluralOr(e, t, () => {});
  }
  pluralOr(e, t, n, r = "silent") {
    const u = e.startsWith("R.strings") ? e : U(this.prefix, e),
      o = Z(u, t, e.startsWith("R.strings") ? window : this.root);
    return void 0 === o ? ("silent" !== r && I(`Resource not found: ${u}`, r), n()) : o;
  }
  pluralOrEmpty(e, t, n = "warn") {
    return this.pluralOr(e, t, () => "", n);
  }
};
var ee = class {
  root;
  prefix;
  constructor(e = window.R.videos, t) {
    ((this.root = e), (this.prefix = t));
  }
  read(e) {
    return this.readOr(e, () => {});
  }
  readOr(e, t, n = "silent") {
    const r = e.startsWith("R.videos") ? e : U(this.prefix, e),
      u = (function (e, t) {
        const n = t.split(".");
        if (window.R && window.R.videos) {
          const t = n[n.length - 1];
          if (!t) return;
          const r = n.slice(0, -1).reduce((e, t) => {
            if ("object" == typeof e?.[t]) return e[t];
          }, e);
          if (!r) return;
          return "function" == typeof r[t] ? r[t]() : void 0;
        }
        throw new Error("R class with videos field is not defined");
      })(e.startsWith("R.videos") ? window : this.root, r);
    return void 0 === u ? ("silent" !== n && I(`Resource not found: ${e}`, n), t()) : u;
  }
  readOrEmpty(e, t = "warn") {
    return this.readOr(e, () => "", t);
  }
  readOrThrow(e) {
    const t = this.read(e);
    if (void 0 === t) throw new Error(`Resource not found: ${e}`);
    return t;
  }
  has(e) {
    return void 0 !== this.read(e);
  }
};
z.register({
  strings: E(() => new J()).singleton(),
  images: E(() => new W(window.R.images.gui.maps.icons)).singleton(),
  atlases: E(() => new W(window.R.atlases)).singleton(),
  videos: E(() => new ee(window.R.videos)).singleton(),
  views: A(
    class {
      read(e) {
        return e(window.R.views);
      }
    },
  ).singleton(),
  aliases: A(
    class {
      read(e) {
        return e(window.R.aliases);
      }
    },
  ).singleton(),
  sounds: A(Y).singleton(),
  langCode: _(R.strings.settings.LANGUAGE_CODE()),
  intl: _(X),
});
var te = n((e) => {
    var t = Symbol.for("react.transitional.element"),
      n = Symbol.for("react.portal"),
      r = Symbol.for("react.fragment"),
      u = Symbol.for("react.strict_mode"),
      o = Symbol.for("react.profiler"),
      i = Symbol.for("react.consumer"),
      a = Symbol.for("react.context"),
      s = Symbol.for("react.forward_ref"),
      l = Symbol.for("react.suspense"),
      c = Symbol.for("react.memo"),
      f = Symbol.for("react.lazy"),
      d = Symbol.for("react.activity"),
      p = Symbol.iterator;
    var h = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      m = Object.assign,
      g = {};
    function v(e, t, n) {
      ((this.props = e), (this.context = t), (this.refs = g), (this.updater = n || h));
    }
    function b() {}
    function y(e, t, n) {
      ((this.props = e), (this.context = t), (this.refs = g), (this.updater = n || h));
    }
    ((v.prototype.isReactComponent = {}),
      (v.prototype.setState = function (e, t) {
        if ("object" != typeof e && "function" != typeof e && null != e)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables.",
          );
        this.updater.enqueueSetState(this, e, t, "setState");
      }),
      (v.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
      }),
      (b.prototype = v.prototype));
    var w = (y.prototype = new b());
    ((w.constructor = y), m(w, v.prototype), (w.isPureReactComponent = !0));
    var _ = Array.isArray;
    function E() {}
    var A = { H: null, A: null, T: null, S: null },
      C = Object.prototype.hasOwnProperty;
    function F(e, n, r) {
      var u = r.ref;
      return { $$typeof: t, type: e, key: n, ref: void 0 !== u ? u : null, props: r };
    }
    function S(e) {
      return "object" == typeof e && null !== e && e.$$typeof === t;
    }
    var k = /\/+/g;
    function D(e, t) {
      return "object" == typeof e && null !== e && null != e.key
        ? ((n = "" + e.key),
          (r = { "=": "=0", ":": "=2" }),
          "$" +
            n.replace(/[=:]/g, function (e) {
              return r[e];
            }))
        : t.toString(36);
      var n, r;
    }
    function x(e, r, u, o, i) {
      var a = typeof e;
      ("undefined" !== a && "boolean" !== a) || (e = null);
      var s,
        l,
        c = !1;
      if (null === e) c = !0;
      else
        switch (a) {
          case "bigint":
          case "string":
          case "number":
            c = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case f:
                return x((c = e._init)(e._payload), r, u, o, i);
            }
        }
      if (c)
        return (
          (i = i(e)),
          (c = "" === o ? "." + D(e, 0) : o),
          _(i)
            ? ((u = ""),
              null != c && (u = c.replace(k, "$&/") + "/"),
              x(i, r, u, "", function (e) {
                return e;
              }))
            : null != i &&
              (S(i) &&
                ((s = i),
                (l =
                  u +
                  (null == i.key || (e && e.key === i.key)
                    ? ""
                    : ("" + i.key).replace(k, "$&/") + "/") +
                  c),
                (i = F(s.type, l, s.props))),
              r.push(i)),
          1
        );
      c = 0;
      var d,
        h = "" === o ? "." : o + ":";
      if (_(e)) for (var m = 0; m < e.length; m++) c += x((o = e[m]), r, u, (a = h + D(o, m)), i);
      else if (
        "function" ==
        typeof (m =
          null === (d = e) || "object" != typeof d
            ? null
            : "function" == typeof (d = (p && d[p]) || d["@@iterator"])
              ? d
              : null)
      )
        for (e = m.call(e), m = 0; !(o = e.next()).done;)
          c += x((o = o.value), r, u, (a = h + D(o, m++)), i);
      else if ("object" === a) {
        if ("function" == typeof e.then)
          return x(
            (function (e) {
              switch (e.status) {
                case "fulfilled":
                  return e.value;
                case "rejected":
                  throw e.reason;
                default:
                  switch (
                    ("string" == typeof e.status
                      ? e.then(E, E)
                      : ((e.status = "pending"),
                        e.then(
                          function (t) {
                            "pending" === e.status && ((e.status = "fulfilled"), (e.value = t));
                          },
                          function (t) {
                            "pending" === e.status && ((e.status = "rejected"), (e.reason = t));
                          },
                        )),
                    e.status)
                  ) {
                    case "fulfilled":
                      return e.value;
                    case "rejected":
                      throw e.reason;
                  }
              }
              throw e;
            })(e),
            r,
            u,
            o,
            i,
          );
        throw (
          (r = String(e)),
          Error(
            "Objects are not valid as a React child (found: " +
              ("[object Object]" === r
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : r) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return c;
    }
    function B(e, t, n) {
      if (null == e) return e;
      var r = [],
        u = 0;
      return (
        x(e, r, "", "", function (e) {
          return t.call(n, e, u++);
        }),
        r
      );
    }
    function O(e) {
      if (-1 === e._status) {
        var t = e._result;
        ((t = t()).then(
          function (t) {
            (0 !== e._status && -1 !== e._status) || ((e._status = 1), (e._result = t));
          },
          function (t) {
            (0 !== e._status && -1 !== e._status) || ((e._status = 2), (e._result = t));
          },
        ),
          -1 === e._status && ((e._status = 0), (e._result = t)));
      }
      if (1 === e._status) return e._result.default;
      throw e._result;
    }
    var P =
        "function" == typeof reportError
          ? reportError
          : function (e) {
              if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    "object" == typeof e && null !== e && "string" == typeof e.message
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if ("object" == typeof process && "function" == typeof process.emit)
                return void process.emit("uncaughtException", e);
              console.error(e);
            },
      T = {
        map: B,
        forEach: function (e, t, n) {
          B(
            e,
            function () {
              t.apply(this, arguments);
            },
            n,
          );
        },
        count: function (e) {
          var t = 0;
          return (
            B(e, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (e) {
          return (
            B(e, function (e) {
              return e;
            }) || []
          );
        },
        only: function (e) {
          if (!S(e))
            throw Error("React.Children.only expected to receive a single React element child.");
          return e;
        },
      };
    ((e.Activity = d),
      (e.Children = T),
      (e.Component = v),
      (e.Fragment = r),
      (e.Profiler = o),
      (e.PureComponent = y),
      (e.StrictMode = u),
      (e.Suspense = l),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = A),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return A.H.useMemoCache(e);
        },
      }),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (null == e)
          throw Error("The argument must be a React element, but you passed " + e + ".");
        var r = m({}, e.props),
          u = e.key;
        if (null != t)
          for (o in (void 0 !== t.key && (u = "" + t.key), t))
            !C.call(t, o) ||
              "key" === o ||
              "__self" === o ||
              "__source" === o ||
              ("ref" === o && void 0 === t.ref) ||
              (r[o] = t[o]);
        var o = arguments.length - 2;
        if (1 === o) r.children = n;
        else if (1 < o) {
          for (var i = Array(o), a = 0; a < o; a++) i[a] = arguments[a + 2];
          r.children = i;
        }
        return F(e.type, u, r);
      }),
      (e.createContext = function (e) {
        return (
          ((e = {
            $$typeof: a,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }).Provider = e),
          (e.Consumer = { $$typeof: i, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          u = {},
          o = null;
        if (null != t)
          for (r in (void 0 !== t.key && (o = "" + t.key), t))
            C.call(t, r) && "key" !== r && "__self" !== r && "__source" !== r && (u[r] = t[r]);
        var i = arguments.length - 2;
        if (1 === i) u.children = n;
        else if (1 < i) {
          for (var a = Array(i), s = 0; s < i; s++) a[s] = arguments[s + 2];
          u.children = a;
        }
        if (e && e.defaultProps) for (r in (i = e.defaultProps)) void 0 === u[r] && (u[r] = i[r]);
        return F(e, o, u);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: s, render: e };
      }),
      (e.isValidElement = S),
      (e.lazy = function (e) {
        return { $$typeof: f, _payload: { _status: -1, _result: e }, _init: O };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: c, type: e, compare: void 0 === t ? null : t };
      }),
      (e.startTransition = function (e) {
        var t = A.T,
          n = {};
        A.T = n;
        try {
          var r = e(),
            u = A.S;
          (null !== u && u(n, r),
            "object" == typeof r && null !== r && "function" == typeof r.then && r.then(E, P));
        } catch (o) {
          P(o);
        } finally {
          (null !== t && null !== n.types && (t.types = n.types), (A.T = t));
        }
      }),
      (e.unstable_useCacheRefresh = function () {
        return A.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return A.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return A.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return A.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return A.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return A.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return A.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return A.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return A.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return A.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return A.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return A.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return A.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return A.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return A.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return A.H.useRef(e);
      }),
      (e.useState = function (e) {
        return A.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return A.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return A.H.useTransition();
      }),
      (e.version = "19.2.3"));
  }),
  ne = n((e, t) => {
    t.exports = te();
  }),
  re = n((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      e: for (; 0 < n;) {
        var r = (n - 1) >>> 1,
          o = e[r];
        if (!(0 < u(o, t))) break e;
        ((e[r] = t), (e[n] = o), (n = r));
      }
    }
    function n(e) {
      return 0 === e.length ? null : e[0];
    }
    function r(e) {
      if (0 === e.length) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        e: for (var r = 0, o = e.length, i = o >>> 1; r < i;) {
          var a = 2 * (r + 1) - 1,
            s = e[a],
            l = a + 1,
            c = e[l];
          if (0 > u(s, n))
            l < o && 0 > u(c, s)
              ? ((e[r] = c), (e[l] = n), (r = l))
              : ((e[r] = s), (e[a] = n), (r = a));
          else {
            if (!(l < o && 0 > u(c, n))) break e;
            ((e[r] = c), (e[l] = n), (r = l));
          }
        }
      }
      return t;
    }
    function u(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return 0 !== n ? n : e.id - t.id;
    }
    if (
      ((e.unstable_now = void 0),
      "object" == typeof performance && "function" == typeof performance.now)
    ) {
      var o = performance;
      e.unstable_now = function () {
        return o.now();
      };
    } else {
      var i = Date,
        a = i.now();
      e.unstable_now = function () {
        return i.now() - a;
      };
    }
    var s = [],
      l = [],
      c = 1,
      f = null,
      d = 3,
      p = !1,
      h = !1,
      m = !1,
      g = !1,
      v = "function" == typeof setTimeout ? setTimeout : null,
      b = "function" == typeof clearTimeout ? clearTimeout : null,
      y = "undefined" != typeof setImmediate ? setImmediate : null;
    function w(e) {
      for (var u = n(l); null !== u;) {
        if (null === u.callback) r(l);
        else {
          if (!(u.startTime <= e)) break;
          (r(l), (u.sortIndex = u.expirationTime), t(s, u));
        }
        u = n(l);
      }
    }
    function _(e) {
      if (((m = !1), w(e), !h))
        if (null !== n(s)) ((h = !0), A || ((A = !0), E()));
        else {
          var t = n(l);
          null !== t && O(_, t.startTime - e);
        }
    }
    var E,
      A = !1,
      C = -1,
      F = 5,
      S = -1;
    function k() {
      return !!g || !(e.unstable_now() - S < F);
    }
    function D() {
      if (((g = !1), A)) {
        var t = e.unstable_now();
        S = t;
        var u = !0;
        try {
          e: {
            ((h = !1), m && ((m = !1), b(C), (C = -1)), (p = !0));
            var o = d;
            try {
              t: {
                for (w(t), f = n(s); null !== f && !(f.expirationTime > t && k());) {
                  var i = f.callback;
                  if ("function" == typeof i) {
                    ((f.callback = null), (d = f.priorityLevel));
                    var a = i(f.expirationTime <= t);
                    if (((t = e.unstable_now()), "function" == typeof a)) {
                      ((f.callback = a), w(t), (u = !0));
                      break t;
                    }
                    (f === n(s) && r(s), w(t));
                  } else r(s);
                  f = n(s);
                }
                if (null !== f) u = !0;
                else {
                  var c = n(l);
                  (null !== c && O(_, c.startTime - t), (u = !1));
                }
              }
              break e;
            } finally {
              ((f = null), (d = o), (p = !1));
            }
            u = void 0;
          }
        } finally {
          u ? E() : (A = !1);
        }
      }
    }
    if ("function" == typeof y)
      E = function () {
        y(D);
      };
    else if ("undefined" != typeof MessageChannel) {
      var x = new MessageChannel(),
        B = x.port2;
      ((x.port1.onmessage = D),
        (E = function () {
          B.postMessage(null);
        }));
    } else
      E = function () {
        v(D, 0);
      };
    function O(t, n) {
      C = v(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
            )
          : (F = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return d;
      }),
      (e.unstable_next = function (e) {
        switch (d) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = d;
        }
        var n = d;
        d = t;
        try {
          return e();
        } finally {
          d = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = d;
        d = e;
        try {
          return t();
        } finally {
          d = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, u, o) {
        var i = e.unstable_now();
        switch (
          ("object" == typeof o && null !== o
            ? (o = "number" == typeof (o = o.delay) && 0 < o ? i + o : i)
            : (o = i),
          r)
        ) {
          case 1:
            var a = -1;
            break;
          case 2:
            a = 250;
            break;
          case 5:
            a = 1073741823;
            break;
          case 4:
            a = 1e4;
            break;
          default:
            a = 5e3;
        }
        return (
          (r = {
            id: c++,
            callback: u,
            priorityLevel: r,
            startTime: o,
            expirationTime: (a = o + a),
            sortIndex: -1,
          }),
          o > i
            ? ((r.sortIndex = o),
              t(l, r),
              null === n(s) && r === n(l) && (m ? (b(C), (C = -1)) : (m = !0), O(_, o - i)))
            : ((r.sortIndex = a), t(s, r), h || p || ((h = !0), A || ((A = !0), E()))),
          r
        );
      }),
      (e.unstable_shouldYield = k),
      (e.unstable_wrapCallback = function (e) {
        var t = d;
        return function () {
          var n = d;
          d = t;
          try {
            return e.apply(this, arguments);
          } finally {
            d = n;
          }
        };
      }));
  }),
  ue = n((e, t) => {
    t.exports = re();
  }),
  oe = n((e) => {
    var t = ne();
    function n(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += "&args[]=" + encodeURIComponent(arguments[n]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function r() {}
    var u = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for("react.portal");
    var i = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function a(e, t) {
      return "font" === e ? "" : "string" == typeof t ? ("use-credentials" === t ? t : "") : void 0;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u),
      (e.createPortal = function (e, t) {
        var r = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!t || (1 !== t.nodeType && 9 !== t.nodeType && 11 !== t.nodeType)) throw Error(n(299));
        return (function (e, t, n) {
          var r = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
          return {
            $$typeof: o,
            key: null == r ? null : "" + r,
            children: e,
            containerInfo: t,
            implementation: n,
          };
        })(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = i.T,
          n = u.p;
        try {
          if (((i.T = null), (u.p = 2), e)) return e();
        } finally {
          ((i.T = t), (u.p = n), u.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        "string" == typeof e &&
          (t
            ? (t =
                "string" == typeof (t = t.crossOrigin)
                  ? "use-credentials" === t
                    ? t
                    : ""
                  : void 0)
            : (t = null),
          u.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        "string" == typeof e && u.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if ("string" == typeof e && t && "string" == typeof t.as) {
          var n = t.as,
            r = a(n, t.crossOrigin),
            o = "string" == typeof t.integrity ? t.integrity : void 0,
            i = "string" == typeof t.fetchPriority ? t.fetchPriority : void 0;
          "style" === n
            ? u.d.S(e, "string" == typeof t.precedence ? t.precedence : void 0, {
                crossOrigin: r,
                integrity: o,
                fetchPriority: i,
              })
            : "script" === n &&
              u.d.X(e, {
                crossOrigin: r,
                integrity: o,
                fetchPriority: i,
                nonce: "string" == typeof t.nonce ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if ("string" == typeof e)
          if ("object" == typeof t && null !== t) {
            if (null == t.as || "script" === t.as) {
              var n = a(t.as, t.crossOrigin);
              u.d.M(e, {
                crossOrigin: n,
                integrity: "string" == typeof t.integrity ? t.integrity : void 0,
                nonce: "string" == typeof t.nonce ? t.nonce : void 0,
              });
            }
          } else t ?? u.d.M(e);
      }),
      (e.preload = function (e, t) {
        if ("string" == typeof e && "object" == typeof t && null !== t && "string" == typeof t.as) {
          var n = t.as,
            r = a(n, t.crossOrigin);
          u.d.L(e, n, {
            crossOrigin: r,
            integrity: "string" == typeof t.integrity ? t.integrity : void 0,
            nonce: "string" == typeof t.nonce ? t.nonce : void 0,
            type: "string" == typeof t.type ? t.type : void 0,
            fetchPriority: "string" == typeof t.fetchPriority ? t.fetchPriority : void 0,
            referrerPolicy: "string" == typeof t.referrerPolicy ? t.referrerPolicy : void 0,
            imageSrcSet: "string" == typeof t.imageSrcSet ? t.imageSrcSet : void 0,
            imageSizes: "string" == typeof t.imageSizes ? t.imageSizes : void 0,
            media: "string" == typeof t.media ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if ("string" == typeof e)
          if (t) {
            var n = a(t.as, t.crossOrigin);
            u.d.m(e, {
              as: "string" == typeof t.as && "script" !== t.as ? t.as : void 0,
              crossOrigin: n,
              integrity: "string" == typeof t.integrity ? t.integrity : void 0,
            });
          } else u.d.m(e);
      }),
      (e.requestFormReset = function (e) {
        u.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return i.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return i.H.useHostTransitionStatus();
      }),
      (e.version = "19.2.3"));
  }),
  ie = n((e, t) => {
    (!(function e() {
      if (
        "undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
        "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
        } catch (t) {
          console.error(t);
        }
    })(),
      (t.exports = oe()));
  }),
  ae = n((e) => {
    var t = ue(),
      n = ne(),
      r = ie();
    function u(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += "&args[]=" + encodeURIComponent(arguments[n]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function o(e) {
      return !(!e || (1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType));
    }
    function i(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return;) t = t.return;
      else {
        e = t;
        do {
          (!!(4098 & (t = e).flags) && (n = t.return), (e = t.return));
        } while (e);
      }
      return 3 === t.tag ? n : null;
    }
    function a(e) {
      if (13 === e.tag) {
        var t = e.memoizedState;
        if ((null === t && null !== (e = e.alternate) && (t = e.memoizedState), null !== t))
          return t.dehydrated;
      }
      return null;
    }
    function s(e) {
      if (31 === e.tag) {
        var t = e.memoizedState;
        if ((null === t && null !== (e = e.alternate) && (t = e.memoizedState), null !== t))
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (i(e) !== e) throw Error(u(188));
    }
    function c(e) {
      var t = e.tag;
      if (5 === t || 26 === t || 27 === t || 6 === t) return e;
      for (e = e.child; null !== e;) {
        if (null !== (t = c(e))) return t;
        e = e.sibling;
      }
      return null;
    }
    var f = Object.assign,
      d = Symbol.for("react.element"),
      p = Symbol.for("react.transitional.element"),
      h = Symbol.for("react.portal"),
      m = Symbol.for("react.fragment"),
      g = Symbol.for("react.strict_mode"),
      v = Symbol.for("react.profiler"),
      b = Symbol.for("react.consumer"),
      y = Symbol.for("react.context"),
      w = Symbol.for("react.forward_ref"),
      _ = Symbol.for("react.suspense"),
      E = Symbol.for("react.suspense_list"),
      A = Symbol.for("react.memo"),
      C = Symbol.for("react.lazy"),
      F = Symbol.for("react.activity"),
      S = Symbol.for("react.memo_cache_sentinel"),
      k = Symbol.iterator;
    function D(e) {
      return null === e || "object" != typeof e
        ? null
        : "function" == typeof (e = (k && e[k]) || e["@@iterator"])
          ? e
          : null;
    }
    var x = Symbol.for("react.client.reference");
    function B(e) {
      if (null == e) return null;
      if ("function" == typeof e) return e.$$typeof === x ? null : e.displayName || e.name || null;
      if ("string" == typeof e) return e;
      switch (e) {
        case m:
          return "Fragment";
        case v:
          return "Profiler";
        case g:
          return "StrictMode";
        case _:
          return "Suspense";
        case E:
          return "SuspenseList";
        case F:
          return "Activity";
      }
      if ("object" == typeof e)
        switch (e.$$typeof) {
          case h:
            return "Portal";
          case y:
            return e.displayName || "Context";
          case b:
            return (e._context.displayName || "Context") + ".Consumer";
          case w:
            var t = e.render;
            return (
              (e = e.displayName) ||
                (e =
                  "" !== (e = t.displayName || t.name || "")
                    ? "ForwardRef(" + e + ")"
                    : "ForwardRef"),
              e
            );
          case A:
            return null !== (t = e.displayName || null) ? t : B(e.type) || "Memo";
          case C:
            ((t = e._payload), (e = e._init));
            try {
              return B(e(t));
            } catch (n) {}
        }
      return null;
    }
    var O = Array.isArray,
      P = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      T = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      N = { pending: !1, data: null, method: null, action: null },
      R = [],
      j = -1;
    function M(e) {
      return { current: e };
    }
    function L(e) {
      0 > j || ((e.current = R[j]), (R[j] = null), j--);
    }
    function z(e, t) {
      (j++, (R[j] = e.current), (e.current = t));
    }
    var U,
      I,
      W = M(null),
      $ = M(null),
      V = M(null),
      H = M(null);
    function q(e, t) {
      switch ((z(V, t), z($, e), z(W, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? yf(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI))) e = wf((t = yf(t)), e);
          else
            switch (e) {
              case "svg":
                e = 1;
                break;
              case "math":
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (L(W), z(W, e));
    }
    function Q() {
      (L(W), L($), L(V));
    }
    function G(e) {
      null !== e.memoizedState && z(H, e);
      var t = W.current,
        n = wf(t, e.type);
      t !== n && (z($, e), z(W, n));
    }
    function K(e) {
      ($.current === e && (L(W), L($)), H.current === e && (L(H), (dd._currentValue = N)));
    }
    function X(e) {
      if (void 0 === U)
        try {
          throw Error();
        } catch (n) {
          var t = n.stack.trim().match(/\n( *(at )?)/);
          ((U = (t && t[1]) || ""),
            (I =
              -1 < n.stack.indexOf("\n    at")
                ? " (<anonymous>)"
                : -1 < n.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return "\n" + U + e + I;
    }
    var Y = !1;
    function Z(e, t) {
      if (!e || Y) return "";
      Y = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  "object" == typeof Reflect && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (u) {
                    var r = u;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (o) {
                    r = o;
                  }
                  e.call(n.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (i) {
                  r = i;
                }
                (n = e()) && "function" == typeof n.catch && n.catch(function () {});
              }
            } catch (a) {
              if (a && r && "string" == typeof a.stack) return [a.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var u = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
        u &&
          u.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var o = r.DetermineComponentFrameRoot(),
          i = o[0],
          a = o[1];
        if (i && a) {
          var s = i.split("\n"),
            l = a.split("\n");
          for (u = r = 0; r < s.length && !s[r].includes("DetermineComponentFrameRoot");) r++;
          for (; u < l.length && !l[u].includes("DetermineComponentFrameRoot");) u++;
          if (r === s.length || u === l.length)
            for (r = s.length - 1, u = l.length - 1; 1 <= r && 0 <= u && s[r] !== l[u];) u--;
          for (; 1 <= r && 0 <= u; r--, u--)
            if (s[r] !== l[u]) {
              if (1 !== r || 1 !== u)
                do {
                  if ((r--, 0 > --u || s[r] !== l[u])) {
                    var c = "\n" + s[r].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        c.includes("<anonymous>") &&
                        (c = c.replace("<anonymous>", e.displayName)),
                      c
                    );
                  }
                } while (1 <= r && 0 <= u);
              break;
            }
        }
      } finally {
        ((Y = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : "") ? X(n) : "";
    }
    function J(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return X(e.type);
        case 16:
          return X("Lazy");
        case 13:
          return e.child !== t && null !== t ? X("Suspense Fallback") : X("Suspense");
        case 19:
          return X("SuspenseList");
        case 0:
        case 15:
          return Z(e.type, !1);
        case 11:
          return Z(e.type.render, !1);
        case 1:
          return Z(e.type, !0);
        case 31:
          return X("Activity");
        default:
          return "";
      }
    }
    function ee(e) {
      try {
        var t = "",
          n = null;
        do {
          ((t += J(e, n)), (n = e), (e = e.return));
        } while (e);
        return t;
      } catch (r) {
        return "\nError generating stack: " + r.message + "\n" + r.stack;
      }
    }
    var te = Object.prototype.hasOwnProperty,
      re = t.unstable_scheduleCallback,
      oe = t.unstable_cancelCallback,
      ae = t.unstable_shouldYield,
      se = t.unstable_requestPaint,
      le = t.unstable_now,
      ce = t.unstable_getCurrentPriorityLevel,
      fe = t.unstable_ImmediatePriority,
      de = t.unstable_UserBlockingPriority,
      pe = t.unstable_NormalPriority,
      he = t.unstable_LowPriority,
      me = t.unstable_IdlePriority,
      ge = t.log,
      ve = t.unstable_setDisableYieldValue,
      be = null,
      ye = null;
    function we(e) {
      if (("function" == typeof ge && ve(e), ye && "function" == typeof ye.setStrictMode))
        try {
          ye.setStrictMode(be, e);
        } catch (t) {}
    }
    var _e = Math.clz32
        ? Math.clz32
        : function (e) {
            return 0 === (e >>>= 0) ? 32 : (31 - ((Ee(e) / Ae) | 0)) | 0;
          },
      Ee = Math.log,
      Ae = Math.LN2;
    var Ce = 256,
      Fe = 262144,
      Se = 4194304;
    function ke(e) {
      var t = 42 & e;
      if (0 !== t) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return 261888 & e;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return 3932160 & e;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return 62914560 & e;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function De(e, t, n) {
      var r = e.pendingLanes;
      if (0 === r) return 0;
      var u = 0,
        o = e.suspendedLanes,
        i = e.pingedLanes;
      e = e.warmLanes;
      var a = 134217727 & r;
      return (
        0 !== a
          ? 0 !== (r = a & ~o)
            ? (u = ke(r))
            : 0 !== (i &= a)
              ? (u = ke(i))
              : n || (0 !== (n = a & ~e) && (u = ke(n)))
          : 0 !== (a = r & ~o)
            ? (u = ke(a))
            : 0 !== i
              ? (u = ke(i))
              : n || (0 !== (n = r & ~e) && (u = ke(n))),
        0 === u
          ? 0
          : 0 !== t &&
              t !== u &&
              0 === (t & o) &&
              ((o = u & -u) >= (n = t & -t) || (32 === o && 4194048 & n))
            ? t
            : u
      );
    }
    function xe(e, t) {
      return 0 === (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t);
    }
    function Be(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        default:
          return -1;
      }
    }
    function Oe() {
      var e = Se;
      return (!(62914560 & (Se <<= 1)) && (Se = 4194304), e);
    }
    function Pe(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function Te(e, t) {
      ((e.pendingLanes |= t),
        268435456 !== t && ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function Ne(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - _e(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = 1073741824 | e.entanglements[r] | (261930 & n)));
    }
    function Re(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n;) {
        var r = 31 - _e(n),
          u = 1 << r;
        ((u & t) | (e[r] & t) && (e[r] |= t), (n &= ~u));
      }
    }
    function je(e, t) {
      var n = t & -t;
      return 0 !== ((n = 42 & n ? 1 : Me(n)) & (e.suspendedLanes | t)) ? 0 : n;
    }
    function Me(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Le(e) {
      return 2 < (e &= -e) ? (8 < e ? (134217727 & e ? 32 : 268435456) : 8) : 2;
    }
    function ze() {
      var e = T.p;
      return 0 !== e ? e : void 0 === (e = window.event) ? 32 : Dd(e.type);
    }
    function Ue(e, t) {
      var n = T.p;
      try {
        return ((T.p = e), t());
      } finally {
        T.p = n;
      }
    }
    var Ie = Math.random().toString(36).slice(2),
      We = "__reactFiber$" + Ie,
      $e = "__reactProps$" + Ie,
      Ve = "__reactContainer$" + Ie,
      He = "__reactEvents$" + Ie,
      qe = "__reactListeners$" + Ie,
      Qe = "__reactHandles$" + Ie,
      Ge = "__reactResources$" + Ie,
      Ke = "__reactMarker$" + Ie;
    function Xe(e) {
      (delete e[We], delete e[$e], delete e[He], delete e[qe], delete e[Qe]);
    }
    function Ye(e) {
      var t = e[We];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if ((t = n[Ve] || n[We])) {
          if (((n = t.alternate), null !== t.child || (null !== n && null !== n.child)))
            for (e = Lf(e); null !== e;) {
              if ((n = e[We])) return n;
              e = Lf(e);
            }
          return t;
        }
        n = (e = n).parentNode;
      }
      return null;
    }
    function Ze(e) {
      if ((e = e[We] || e[Ve])) {
        var t = e.tag;
        if (5 === t || 6 === t || 13 === t || 31 === t || 26 === t || 27 === t || 3 === t) return e;
      }
      return null;
    }
    function Je(e) {
      var t = e.tag;
      if (5 === t || 26 === t || 27 === t || 6 === t) return e.stateNode;
      throw Error(u(33));
    }
    function et(e) {
      var t = e[Ge];
      return (t || (t = e[Ge] = { hoistableStyles: new Map(), hoistableScripts: new Map() }), t);
    }
    function tt(e) {
      e[Ke] = !0;
    }
    var nt = new Set(),
      rt = {};
    function ut(e, t) {
      (ot(e, t), ot(e + "Capture", t));
    }
    function ot(e, t) {
      for (rt[e] = t, e = 0; e < t.length; e++) nt.add(t[e]);
    }
    var it = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      at = {},
      st = {};
    function lt(e, t, n) {
      if (
        ((u = t),
        te.call(st, u) || (!te.call(at, u) && (it.test(u) ? (st[u] = !0) : ((at[u] = !0), 0))))
      )
        if (null === n) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
              return void e.removeAttribute(t);
            case "boolean":
              var r = t.toLowerCase().slice(0, 5);
              if ("data-" !== r && "aria-" !== r) return void e.removeAttribute(t);
          }
          e.setAttribute(t, "" + n);
        }
      var u;
    }
    function ct(e, t, n) {
      if (null === n) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return void e.removeAttribute(t);
        }
        e.setAttribute(t, "" + n);
      }
    }
    function ft(e, t, n, r) {
      if (null === r) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return void e.removeAttribute(n);
        }
        e.setAttributeNS(t, n, "" + r);
      }
    }
    function dt(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
        case "object":
          return e;
        default:
          return "";
      }
    }
    function pt(e) {
      var t = e.type;
      return (e = e.nodeName) && "input" === e.toLowerCase() && ("checkbox" === t || "radio" === t);
    }
    function ht(e) {
      if (!e._valueTracker) {
        var t = pt(e) ? "checked" : "value";
        e._valueTracker = (function (e, t, n) {
          var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
          if (
            !e.hasOwnProperty(t) &&
            void 0 !== r &&
            "function" == typeof r.get &&
            "function" == typeof r.set
          ) {
            var u = r.get,
              o = r.set;
            return (
              Object.defineProperty(e, t, {
                configurable: !0,
                get: function () {
                  return u.call(this);
                },
                set: function (e) {
                  ((n = "" + e), o.call(this, e));
                },
              }),
              Object.defineProperty(e, t, { enumerable: r.enumerable }),
              {
                getValue: function () {
                  return n;
                },
                setValue: function (e) {
                  n = "" + e;
                },
                stopTracking: function () {
                  ((e._valueTracker = null), delete e[t]);
                },
              }
            );
          }
        })(e, t, "" + e[t]);
      }
    }
    function mt(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = "";
      return (
        e && (r = pt(e) ? (e.checked ? "true" : "false") : e.value),
        (e = r) !== n && (t.setValue(e), !0)
      );
    }
    function gt(e) {
      if (void 0 === (e = e || ("undefined" != typeof document ? document : void 0))) return null;
      try {
        return e.activeElement || e.body;
      } catch (t) {
        return e.body;
      }
    }
    var vt = /[\n"\\]/g;
    function bt(e) {
      return e.replace(vt, function (e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      });
    }
    function yt(e, t, n, r, u, o, i, a) {
      ((e.name = ""),
        null != i && "function" != typeof i && "symbol" != typeof i && "boolean" != typeof i
          ? (e.type = i)
          : e.removeAttribute("type"),
        null != t
          ? "number" === i
            ? ((0 === t && "" === e.value) || e.value != t) && (e.value = "" + dt(t))
            : e.value !== "" + dt(t) && (e.value = "" + dt(t))
          : ("submit" !== i && "reset" !== i) || e.removeAttribute("value"),
        null != t
          ? _t(e, i, dt(t))
          : null != n
            ? _t(e, i, dt(n))
            : null != r && e.removeAttribute("value"),
        null == u && null != o && (e.defaultChecked = !!o),
        null != u && (e.checked = u && "function" != typeof u && "symbol" != typeof u),
        null != a && "function" != typeof a && "symbol" != typeof a && "boolean" != typeof a
          ? (e.name = "" + dt(a))
          : e.removeAttribute("name"));
    }
    function wt(e, t, n, r, u, o, i, a) {
      if (
        (null != o &&
          "function" != typeof o &&
          "symbol" != typeof o &&
          "boolean" != typeof o &&
          (e.type = o),
        null != t || null != n)
      ) {
        if (("submit" === o || "reset" === o) && null == t) return void ht(e);
        ((n = null != n ? "" + dt(n) : ""),
          (t = null != t ? "" + dt(t) : n),
          a || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r = "function" != typeof (r = null != r ? r : u) && "symbol" != typeof r && !!r),
        (e.checked = a ? e.checked : !!r),
        (e.defaultChecked = !!r),
        null != i &&
          "function" != typeof i &&
          "symbol" != typeof i &&
          "boolean" != typeof i &&
          (e.name = i),
        ht(e));
    }
    function _t(e, t, n) {
      ("number" === t && gt(e.ownerDocument) === e) ||
        e.defaultValue === "" + n ||
        (e.defaultValue = "" + n);
    }
    function Et(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var u = 0; u < n.length; u++) t["$" + n[u]] = !0;
        for (n = 0; n < e.length; n++)
          ((u = t.hasOwnProperty("$" + e[n].value)),
            e[n].selected !== u && (e[n].selected = u),
            u && r && (e[n].defaultSelected = !0));
      } else {
        for (n = "" + dt(n), t = null, u = 0; u < e.length; u++) {
          if (e[u].value === n)
            return ((e[u].selected = !0), void (r && (e[u].defaultSelected = !0)));
          null !== t || e[u].disabled || (t = e[u]);
        }
        null !== t && (t.selected = !0);
      }
    }
    function At(e, t, n) {
      null == t || ((t = "" + dt(t)) !== e.value && (e.value = t), null != n)
        ? (e.defaultValue = null != n ? "" + dt(n) : "")
        : e.defaultValue !== t && (e.defaultValue = t);
    }
    function Ct(e, t, n, r) {
      if (null == t) {
        if (null != r) {
          if (null != n) throw Error(u(92));
          if (O(r)) {
            if (1 < r.length) throw Error(u(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ""), (t = n));
      }
      ((n = dt(t)),
        (e.defaultValue = n),
        (r = e.textContent) === n && "" !== r && null !== r && (e.value = r),
        ht(e));
    }
    function Ft(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && 3 === n.nodeType) return void (n.nodeValue = t);
      }
      e.textContent = t;
    }
    var St = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function kt(e, t, n) {
      var r = 0 === t.indexOf("--");
      null == n || "boolean" == typeof n || "" === n
        ? r
          ? e.setProperty(t, "")
          : "float" === t
            ? (e.cssFloat = "")
            : (e[t] = "")
        : r
          ? e.setProperty(t, n)
          : "number" != typeof n || 0 === n || St.has(t)
            ? "float" === t
              ? (e.cssFloat = n)
              : (e[t] = ("" + n).trim())
            : (e[t] = n + "px");
    }
    function Dt(e, t, n) {
      if (null != t && "object" != typeof t) throw Error(u(62));
      if (((e = e.style), null != n)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (null != t && t.hasOwnProperty(r)) ||
            (0 === r.indexOf("--")
              ? e.setProperty(r, "")
              : "float" === r
                ? (e.cssFloat = "")
                : (e[r] = ""));
        for (var o in t) ((r = t[o]), t.hasOwnProperty(o) && n[o] !== r && kt(e, o, r));
      } else for (var i in t) t.hasOwnProperty(i) && kt(e, i, t[i]);
    }
    function xt(e) {
      if (-1 === e.indexOf("-")) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var Bt = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      Ot =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Pt(e) {
      return Ot.test("" + e)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : e;
    }
    function Tt() {}
    var Nt = null;
    function Rt(e) {
      return (
        (e = e.target || e.srcElement || window).correspondingUseElement &&
          (e = e.correspondingUseElement),
        3 === e.nodeType ? e.parentNode : e
      );
    }
    var jt = null,
      Mt = null;
    function Lt(e) {
      var t = Ze(e);
      if (t && (e = t.stateNode)) {
        var n = e[$e] || null;
        e: switch (((e = t.stateNode), t.type)) {
          case "input":
            if (
              (yt(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              "radio" === n.type && null != t)
            ) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (
                n = n.querySelectorAll('input[name="' + bt("" + t) + '"][type="radio"]'), t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var o = r[$e] || null;
                  if (!o) throw Error(u(90));
                  yt(
                    r,
                    o.value,
                    o.defaultValue,
                    o.defaultValue,
                    o.checked,
                    o.defaultChecked,
                    o.type,
                    o.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && mt(r);
            }
            break e;
          case "textarea":
            At(e, n.value, n.defaultValue);
            break e;
          case "select":
            null != (t = n.value) && Et(e, !!n.multiple, t, !1);
        }
      }
    }
    var zt = !1;
    function Ut(e, t, n) {
      if (zt) return e(t, n);
      zt = !0;
      try {
        return e(t);
      } finally {
        if (
          ((zt = !1),
          (null !== jt || null !== Mt) &&
            (ec(), jt && ((t = jt), (e = Mt), (Mt = jt = null), Lt(t), e)))
        )
          for (t = 0; t < e.length; t++) Lt(e[t]);
      }
    }
    function It(e, t) {
      var n = e.stateNode;
      if (null === n) return null;
      var r = n[$e] || null;
      if (null === r) return null;
      n = r[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((r = !r.disabled) ||
            (r = !(
              "button" === (e = e.type) ||
              "input" === e ||
              "select" === e ||
              "textarea" === e
            )),
            (e = !r));
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && "function" != typeof n) throw Error(u(231, t, typeof n));
      return n;
    }
    var Wt = !(
        "undefined" == typeof window ||
        void 0 === window.document ||
        void 0 === window.document.createElement
      ),
      $t = !1;
    if (Wt)
      try {
        var Vt = {};
        (Object.defineProperty(Vt, "passive", {
          get: function () {
            $t = !0;
          },
        }),
          window.addEventListener("test", Vt, Vt),
          window.removeEventListener("test", Vt, Vt));
      } catch (Jd) {
        $t = !1;
      }
    var Ht = null,
      qt = null,
      Qt = null;
    function Gt() {
      if (Qt) return Qt;
      var e,
        t,
        n = qt,
        r = n.length,
        u = "value" in Ht ? Ht.value : Ht.textContent,
        o = u.length;
      for (e = 0; e < r && n[e] === u[e]; e++);
      var i = r - e;
      for (t = 1; t <= i && n[r - t] === u[o - t]; t++);
      return (Qt = u.slice(e, 1 < t ? 1 - t : void 0));
    }
    function Kt(e) {
      var t = e.keyCode;
      return (
        "charCode" in e ? 0 === (e = e.charCode) && 13 === t && (e = 13) : (e = t),
        10 === e && (e = 13),
        32 <= e || 13 === e ? e : 0
      );
    }
    function Xt() {
      return !0;
    }
    function Yt() {
      return !1;
    }
    function Zt(e) {
      function t(t, n, r, u, o) {
        for (var i in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = u),
        (this.target = o),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(i) && ((t = e[i]), (this[i] = t ? t(u) : u[i]));
        return (
          (this.isDefaultPrevented = (
            null != u.defaultPrevented ? u.defaultPrevented : !1 === u.returnValue
          )
            ? Xt
            : Yt),
          (this.isPropagationStopped = Yt),
          this
        );
      }
      return (
        f(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : "unknown" != typeof e.returnValue && (e.returnValue = !1),
              (this.isDefaultPrevented = Xt));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : "unknown" != typeof e.cancelBubble && (e.cancelBubble = !0),
              (this.isPropagationStopped = Xt));
          },
          persist: function () {},
          isPersistent: Xt,
        }),
        t
      );
    }
    var Jt,
      en,
      tn,
      nn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      rn = Zt(nn),
      un = f({}, nn, { view: 0, detail: 0 }),
      on = Zt(un),
      an = f({}, un, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: bn,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return void 0 === e.relatedTarget
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== tn &&
                (tn && "mousemove" === e.type
                  ? ((Jt = e.screenX - tn.screenX), (en = e.screenY - tn.screenY))
                  : (en = Jt = 0),
                (tn = e)),
              Jt);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : en;
        },
      }),
      sn = Zt(an),
      ln = Zt(f({}, an, { dataTransfer: 0 })),
      cn = Zt(f({}, un, { relatedTarget: 0 })),
      fn = Zt(f({}, nn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })),
      dn = Zt(
        f({}, nn, {
          clipboardData: function (e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData;
          },
        }),
      ),
      pn = Zt(f({}, nn, { data: 0 })),
      hn = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      mn = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      gn = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
    function vn(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : !!(e = gn[e]) && !!t[e];
    }
    function bn() {
      return vn;
    }
    var yn = Zt(
        f({}, un, {
          key: function (e) {
            if (e.key) {
              var t = hn[e.key] || e.key;
              if ("Unidentified" !== t) return t;
            }
            return "keypress" === e.type
              ? 13 === (e = Kt(e))
                ? "Enter"
                : String.fromCharCode(e)
              : "keydown" === e.type || "keyup" === e.type
                ? mn[e.keyCode] || "Unidentified"
                : "";
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: bn,
          charCode: function (e) {
            return "keypress" === e.type ? Kt(e) : 0;
          },
          keyCode: function (e) {
            return "keydown" === e.type || "keyup" === e.type ? e.keyCode : 0;
          },
          which: function (e) {
            return "keypress" === e.type
              ? Kt(e)
              : "keydown" === e.type || "keyup" === e.type
                ? e.keyCode
                : 0;
          },
        }),
      ),
      wn = Zt(
        f({}, an, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        }),
      ),
      _n = Zt(
        f({}, un, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: bn,
        }),
      ),
      En = Zt(f({}, nn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      An = Zt(
        f({}, an, {
          deltaX: function (e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
          },
          deltaY: function (e) {
            return "deltaY" in e
              ? e.deltaY
              : "wheelDeltaY" in e
                ? -e.wheelDeltaY
                : "wheelDelta" in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      Cn = Zt(f({}, nn, { newState: 0, oldState: 0 })),
      Fn = [9, 13, 27, 32],
      Sn = Wt && "CompositionEvent" in window,
      kn = null;
    Wt && "documentMode" in document && (kn = document.documentMode);
    var Dn = Wt && "TextEvent" in window && !kn,
      xn = Wt && (!Sn || (kn && 8 < kn && 11 >= kn)),
      Bn = String.fromCharCode(32),
      On = !1;
    function Pn(e, t) {
      switch (e) {
        case "keyup":
          return -1 !== Fn.indexOf(t.keyCode);
        case "keydown":
          return 229 !== t.keyCode;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function Tn(e) {
      return "object" == typeof (e = e.detail) && "data" in e ? e.data : null;
    }
    var Nn = !1;
    var Rn = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function jn(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return "input" === t ? !!Rn[e.type] : "textarea" === t;
    }
    function Mn(e, t, n, r) {
      (jt ? (Mt ? Mt.push(r) : (Mt = [r])) : (jt = r),
        0 < (t = uf(t, "onChange")).length &&
          ((n = new rn("onChange", "change", null, n, r)), e.push({ event: n, listeners: t })));
    }
    var Ln = null,
      zn = null;
    function Un(e) {
      Xc(e, 0);
    }
    function In(e) {
      if (mt(Je(e))) return e;
    }
    function Wn(e, t) {
      if ("change" === e) return t;
    }
    var $n = !1;
    if (Wt) {
      var Vn;
      if (Wt) {
        var Hn = "oninput" in document;
        if (!Hn) {
          var qn = document.createElement("div");
          (qn.setAttribute("oninput", "return;"), (Hn = "function" == typeof qn.oninput));
        }
        Vn = Hn;
      } else Vn = !1;
      $n = Vn && (!document.documentMode || 9 < document.documentMode);
    }
    function Qn() {
      Ln && (Ln.detachEvent("onpropertychange", Gn), (zn = Ln = null));
    }
    function Gn(e) {
      if ("value" === e.propertyName && In(zn)) {
        var t = [];
        (Mn(t, zn, e, Rt(e)), Ut(Un, t));
      }
    }
    function Kn(e, t, n) {
      "focusin" === e
        ? (Qn(), (zn = n), (Ln = t).attachEvent("onpropertychange", Gn))
        : "focusout" === e && Qn();
    }
    function Xn(e) {
      if ("selectionchange" === e || "keyup" === e || "keydown" === e) return In(zn);
    }
    function Yn(e, t) {
      if ("click" === e) return In(t);
    }
    function Zn(e, t) {
      if ("input" === e || "change" === e) return In(t);
    }
    var Jn =
      "function" == typeof Object.is
        ? Object.is
        : function (e, t) {
            return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
          };
    function er(e, t) {
      if (Jn(e, t)) return !0;
      if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var u = n[r];
        if (!te.call(t, u) || !Jn(e[u], t[u])) return !1;
      }
      return !0;
    }
    function tr(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function nr(e, t) {
      var n,
        r = tr(e);
      for (e = 0; r;) {
        if (3 === r.nodeType) {
          if (((n = e + r.textContent.length), e <= t && n >= t)) return { node: r, offset: t - e };
          e = n;
        }
        e: {
          for (; r;) {
            if (r.nextSibling) {
              r = r.nextSibling;
              break e;
            }
            r = r.parentNode;
          }
          r = void 0;
        }
        r = tr(r);
      }
    }
    function rr(e, t) {
      return (
        !(!e || !t) &&
        (e === t ||
          ((!e || 3 !== e.nodeType) &&
            (t && 3 === t.nodeType
              ? rr(e, t.parentNode)
              : "contains" in e
                ? e.contains(t)
                : !!e.compareDocumentPosition && !!(16 & e.compareDocumentPosition(t)))))
      );
    }
    function ur(e) {
      for (
        var t = gt(
          (e =
            null != e && null != e.ownerDocument && null != e.ownerDocument.defaultView
              ? e.ownerDocument.defaultView
              : window).document,
        );
        t instanceof e.HTMLIFrameElement;
      ) {
        try {
          var n = "string" == typeof t.contentWindow.location.href;
        } catch (r) {
          n = !1;
        }
        if (!n) break;
        t = gt((e = t.contentWindow).document);
      }
      return t;
    }
    function or(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        (("input" === t &&
          ("text" === e.type ||
            "search" === e.type ||
            "tel" === e.type ||
            "url" === e.type ||
            "password" === e.type)) ||
          "textarea" === t ||
          "true" === e.contentEditable)
      );
    }
    var ir = Wt && "documentMode" in document && 11 >= document.documentMode,
      ar = null,
      sr = null,
      lr = null,
      cr = !1;
    function fr(e, t, n) {
      var r = n.window === n ? n.document : 9 === n.nodeType ? n : n.ownerDocument;
      cr ||
        null == ar ||
        ar !== gt(r) ||
        ("selectionStart" in (r = ar) && or(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : (r = {
              anchorNode: (r = (
                (r.ownerDocument && r.ownerDocument.defaultView) ||
                window
              ).getSelection()).anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            }),
        (lr && er(lr, r)) ||
          ((lr = r),
          0 < (r = uf(sr, "onSelect")).length &&
            ((t = new rn("onSelect", "select", null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = ar))));
    }
    function dr(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n["Webkit" + e] = "webkit" + t),
        (n["Moz" + e] = "moz" + t),
        n
      );
    }
    var pr = {
        animationend: dr("Animation", "AnimationEnd"),
        animationiteration: dr("Animation", "AnimationIteration"),
        animationstart: dr("Animation", "AnimationStart"),
        transitionrun: dr("Transition", "TransitionRun"),
        transitionstart: dr("Transition", "TransitionStart"),
        transitioncancel: dr("Transition", "TransitionCancel"),
        transitionend: dr("Transition", "TransitionEnd"),
      },
      hr = {},
      mr = {};
    function gr(e) {
      if (hr[e]) return hr[e];
      if (!pr[e]) return e;
      var t,
        n = pr[e];
      for (t in n) if (n.hasOwnProperty(t) && t in mr) return (hr[e] = n[t]);
      return e;
    }
    Wt &&
      ((mr = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete pr.animationend.animation,
        delete pr.animationiteration.animation,
        delete pr.animationstart.animation),
      "TransitionEvent" in window || delete pr.transitionend.transition);
    var vr = gr("animationend"),
      br = gr("animationiteration"),
      yr = gr("animationstart"),
      wr = gr("transitionrun"),
      _r = gr("transitionstart"),
      Er = gr("transitioncancel"),
      Ar = gr("transitionend"),
      Cr = new Map(),
      Fr =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    function Sr(e, t) {
      (Cr.set(e, t), ut(t, [e]));
    }
    Fr.push("scrollEnd");
    var kr =
        "function" == typeof reportError
          ? reportError
          : function (e) {
              if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    "object" == typeof e && null !== e && "string" == typeof e.message
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if ("object" == typeof process && "function" == typeof process.emit)
                return void process.emit("uncaughtException", e);
              console.error(e);
            },
      Dr = [],
      xr = 0,
      Br = 0;
    function Or() {
      for (var e = xr, t = (Br = xr = 0); t < e;) {
        var n = Dr[t];
        Dr[t++] = null;
        var r = Dr[t];
        Dr[t++] = null;
        var u = Dr[t];
        Dr[t++] = null;
        var o = Dr[t];
        if (((Dr[t++] = null), null !== r && null !== u)) {
          var i = r.pending;
          (null === i ? (u.next = u) : ((u.next = i.next), (i.next = u)), (r.pending = u));
        }
        0 !== o && Rr(n, u, o);
      }
    }
    function Pr(e, t, n, r) {
      ((Dr[xr++] = e),
        (Dr[xr++] = t),
        (Dr[xr++] = n),
        (Dr[xr++] = r),
        (Br |= r),
        (e.lanes |= r),
        null !== (e = e.alternate) && (e.lanes |= r));
    }
    function Tr(e, t, n, r) {
      return (Pr(e, t, n, r), jr(e));
    }
    function Nr(e, t) {
      return (Pr(e, null, null, t), jr(e));
    }
    function Rr(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      null !== r && (r.lanes |= n);
      for (var u = !1, o = e.return; null !== o;)
        ((o.childLanes |= n),
          null !== (r = o.alternate) && (r.childLanes |= n),
          22 === o.tag && (null === (e = o.stateNode) || 1 & e._visibility || (u = !0)),
          (e = o),
          (o = o.return));
      return 3 === e.tag
        ? ((o = e.stateNode),
          u &&
            null !== t &&
            ((u = 31 - _e(n)),
            null === (r = (e = o.hiddenUpdates)[u]) ? (e[u] = [t]) : r.push(t),
            (t.lane = 536870912 | n)),
          o)
        : null;
    }
    function jr(e) {
      if (50 < Hl) throw ((Hl = 0), (ql = null), Error(u(185)));
      for (var t = e.return; null !== t;) t = (e = t).return;
      return 3 === e.tag ? e.stateNode : null;
    }
    var Mr = {};
    function Lr(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function zr(e, t, n, r) {
      return new Lr(e, t, n, r);
    }
    function Ur(e) {
      return !(!(e = e.prototype) || !e.isReactComponent);
    }
    function Ir(e, t) {
      var n = e.alternate;
      return (
        null === n
          ? (((n = zr(e.tag, t, e.key, e.mode)).elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = 65011712 & e.flags),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies = null === t ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function Wr(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return (
        null === n
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              null === t ? null : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function $r(e, t, n, r, o, i) {
      var a = 0;
      if (((r = e), "function" == typeof e)) Ur(e) && (a = 1);
      else if ("string" == typeof e)
        a = (function (e, t, n) {
          if (1 === n || null != t.itemProp) return !1;
          switch (e) {
            case "meta":
            case "title":
              return !0;
            case "style":
              if ("string" != typeof t.precedence || "string" != typeof t.href || "" === t.href)
                break;
              return !0;
            case "link":
              if (
                "string" != typeof t.rel ||
                "string" != typeof t.href ||
                "" === t.href ||
                t.onLoad ||
                t.onError
              )
                break;
              return (
                "stylesheet" !== t.rel ||
                ((e = t.disabled), "string" == typeof t.precedence && null == e)
              );
            case "script":
              if (
                t.async &&
                "function" != typeof t.async &&
                "symbol" != typeof t.async &&
                !t.onLoad &&
                !t.onError &&
                t.src &&
                "string" == typeof t.src
              )
                return !0;
          }
          return !1;
        })(e, n, W.current)
          ? 26
          : "html" === e || "head" === e || "body" === e
            ? 27
            : 5;
      else
        e: switch (e) {
          case F:
            return (((e = zr(31, n, t, o)).elementType = F), (e.lanes = i), e);
          case m:
            return Vr(n.children, o, i, t);
          case g:
            ((a = 8), (o |= 24));
            break;
          case v:
            return (((e = zr(12, n, t, 2 | o)).elementType = v), (e.lanes = i), e);
          case _:
            return (((e = zr(13, n, t, o)).elementType = _), (e.lanes = i), e);
          case E:
            return (((e = zr(19, n, t, o)).elementType = E), (e.lanes = i), e);
          default:
            if ("object" == typeof e && null !== e)
              switch (e.$$typeof) {
                case y:
                  a = 10;
                  break e;
                case b:
                  a = 9;
                  break e;
                case w:
                  a = 11;
                  break e;
                case A:
                  a = 14;
                  break e;
                case C:
                  ((a = 16), (r = null));
                  break e;
              }
            ((a = 29), (n = Error(u(130, null === e ? "null" : typeof e, ""))), (r = null));
        }
      return (((t = zr(a, n, t, o)).elementType = e), (t.type = r), (t.lanes = i), t);
    }
    function Vr(e, t, n, r) {
      return (((e = zr(7, e, r, t)).lanes = n), e);
    }
    function Hr(e, t, n) {
      return (((e = zr(6, e, null, t)).lanes = n), e);
    }
    function qr(e) {
      var t = zr(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Qr(e, t, n) {
      return (
        ((t = zr(4, null !== e.children ? e.children : [], e.key, t)).lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Gr = new WeakMap();
    function Kr(e, t) {
      if ("object" == typeof e && null !== e) {
        var n = Gr.get(e);
        return void 0 !== n ? n : ((t = { value: e, source: t, stack: ee(t) }), Gr.set(e, t), t);
      }
      return { value: e, source: t, stack: ee(t) };
    }
    var Xr = [],
      Yr = 0,
      Zr = null,
      Jr = 0,
      eu = [],
      tu = 0,
      nu = null,
      ru = 1,
      uu = "";
    function ou(e, t) {
      ((Xr[Yr++] = Jr), (Xr[Yr++] = Zr), (Zr = e), (Jr = t));
    }
    function iu(e, t, n) {
      ((eu[tu++] = ru), (eu[tu++] = uu), (eu[tu++] = nu), (nu = e));
      var r = ru;
      e = uu;
      var u = 32 - _e(r) - 1;
      ((r &= ~(1 << u)), (n += 1));
      var o = 32 - _e(t) + u;
      if (30 < o) {
        var i = u - (u % 5);
        ((o = (r & ((1 << i) - 1)).toString(32)),
          (r >>= i),
          (u -= i),
          (ru = (1 << (32 - _e(t) + u)) | (n << u) | r),
          (uu = o + e));
      } else ((ru = (1 << o) | (n << u) | r), (uu = e));
    }
    function au(e) {
      null !== e.return && (ou(e, 1), iu(e, 1, 0));
    }
    function su(e) {
      for (; e === Zr;) ((Zr = Xr[--Yr]), (Xr[Yr] = null), (Jr = Xr[--Yr]), (Xr[Yr] = null));
      for (; e === nu;)
        ((nu = eu[--tu]),
          (eu[tu] = null),
          (uu = eu[--tu]),
          (eu[tu] = null),
          (ru = eu[--tu]),
          (eu[tu] = null));
    }
    function lu(e, t) {
      ((eu[tu++] = ru), (eu[tu++] = uu), (eu[tu++] = nu), (ru = t.id), (uu = t.overflow), (nu = e));
    }
    var cu = null,
      fu = null,
      du = !1,
      pu = null,
      hu = !1,
      mu = Error(u(519));
    function gu(e) {
      throw (
        Eu(
          Kr(
            Error(
              u(
                418,
                1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML",
                "",
              ),
            ),
            e,
          ),
        ),
        mu
      );
    }
    function vu(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[We] = e), (t[$e] = r), n)) {
        case "dialog":
          (Yc("cancel", t), Yc("close", t));
          break;
        case "iframe":
        case "object":
        case "embed":
          Yc("load", t);
          break;
        case "video":
        case "audio":
          for (n = 0; n < Gc.length; n++) Yc(Gc[n], t);
          break;
        case "source":
          Yc("error", t);
          break;
        case "img":
        case "image":
        case "link":
          (Yc("error", t), Yc("load", t));
          break;
        case "details":
          Yc("toggle", t);
          break;
        case "input":
          (Yc("invalid", t),
            wt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0));
          break;
        case "select":
          Yc("invalid", t);
          break;
        case "textarea":
          (Yc("invalid", t), Ct(t, r.value, r.defaultValue, r.children));
      }
      (("string" != typeof (n = r.children) && "number" != typeof n && "bigint" != typeof n) ||
      t.textContent === "" + n ||
      !0 === r.suppressHydrationWarning ||
      ff(t.textContent, n)
        ? (null != r.popover && (Yc("beforetoggle", t), Yc("toggle", t)),
          null != r.onScroll && Yc("scroll", t),
          null != r.onScrollEnd && Yc("scrollend", t),
          null != r.onClick && (t.onclick = Tt),
          (t = !0))
        : (t = !1),
        t || gu(e, !0));
    }
    function bu(e) {
      for (cu = e.return; cu;)
        switch (cu.tag) {
          case 5:
          case 31:
          case 13:
            return void (hu = !1);
          case 27:
          case 3:
            return void (hu = !0);
          default:
            cu = cu.return;
        }
    }
    function yu(e) {
      if (e !== cu) return !1;
      if (!du) return (bu(e), (du = !0), !1);
      var t,
        n = e.tag;
      if (
        ((t = 3 !== n && 27 !== n) &&
          ((t = 5 === n) &&
            (t = !("form" !== (t = e.type) && "button" !== t) || _f(e.type, e.memoizedProps)),
          (t = !t)),
        t && fu && gu(e),
        bu(e),
        13 === n)
      ) {
        if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null)) throw Error(u(317));
        fu = Mf(e);
      } else if (31 === n) {
        if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null)) throw Error(u(317));
        fu = Mf(e);
      } else
        27 === n
          ? ((n = fu), Df(e.type) ? ((e = jf), (jf = null), (fu = e)) : (fu = n))
          : (fu = cu ? Rf(e.stateNode.nextSibling) : null);
      return !0;
    }
    function wu() {
      ((fu = cu = null), (du = !1));
    }
    function _u() {
      var e = pu;
      return (null !== e && (null === Ol ? (Ol = e) : Ol.push.apply(Ol, e), (pu = null)), e);
    }
    function Eu(e) {
      null === pu ? (pu = [e]) : pu.push(e);
    }
    var Au = M(null),
      Cu = null,
      Fu = null;
    function Su(e, t, n) {
      (z(Au, t._currentValue), (t._currentValue = n));
    }
    function ku(e) {
      ((e._currentValue = Au.current), L(Au));
    }
    function Du(e, t, n) {
      for (; null !== e;) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), null !== r && (r.childLanes |= t))
            : null !== r && (r.childLanes & t) !== t && (r.childLanes |= t),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function xu(e, t, n, r) {
      var o = e.child;
      for (null !== o && (o.return = e); null !== o;) {
        var i = o.dependencies;
        if (null !== i) {
          var a = o.child;
          i = i.firstContext;
          e: for (; null !== i;) {
            var s = i;
            i = o;
            for (var l = 0; l < t.length; l++)
              if (s.context === t[l]) {
                ((i.lanes |= n),
                  null !== (s = i.alternate) && (s.lanes |= n),
                  Du(i.return, n, e),
                  r || (a = null));
                break e;
              }
            i = s.next;
          }
        } else if (18 === o.tag) {
          if (null === (a = o.return)) throw Error(u(341));
          ((a.lanes |= n), null !== (i = a.alternate) && (i.lanes |= n), Du(a, n, e), (a = null));
        } else a = o.child;
        if (null !== a) a.return = o;
        else
          for (a = o; null !== a;) {
            if (a === e) {
              a = null;
              break;
            }
            if (null !== (o = a.sibling)) {
              ((o.return = a.return), (a = o));
              break;
            }
            a = a.return;
          }
        o = a;
      }
    }
    function Bu(e, t, n, r) {
      e = null;
      for (var o = t, i = !1; null !== o;) {
        if (!i)
          if (524288 & o.flags) i = !0;
          else if (262144 & o.flags) break;
        if (10 === o.tag) {
          var a = o.alternate;
          if (null === a) throw Error(u(387));
          if (null !== (a = a.memoizedProps)) {
            var s = o.type;
            Jn(o.pendingProps.value, a.value) || (null !== e ? e.push(s) : (e = [s]));
          }
        } else if (o === H.current) {
          if (null === (a = o.alternate)) throw Error(u(387));
          a.memoizedState.memoizedState !== o.memoizedState.memoizedState &&
            (null !== e ? e.push(dd) : (e = [dd]));
        }
        o = o.return;
      }
      (null !== e && xu(t, e, n, r), (t.flags |= 262144));
    }
    function Ou(e) {
      for (e = e.firstContext; null !== e;) {
        if (!Jn(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Pu(e) {
      ((Cu = e), (Fu = null), null !== (e = e.dependencies) && (e.firstContext = null));
    }
    function Tu(e) {
      return Ru(Cu, e);
    }
    function Nu(e, t) {
      return (null === Cu && Pu(e), Ru(e, t));
    }
    function Ru(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), null === Fu)) {
        if (null === e) throw Error(u(308));
        ((Fu = t), (e.dependencies = { lanes: 0, firstContext: t }), (e.flags |= 524288));
      } else Fu = Fu.next = t;
      return n;
    }
    var ju =
        "undefined" != typeof AbortController
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      Mu = t.unstable_scheduleCallback,
      Lu = t.unstable_NormalPriority,
      zu = {
        $$typeof: y,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Uu() {
      return { controller: new ju(), data: new Map(), refCount: 0 };
    }
    function Iu(e) {
      (e.refCount--,
        0 === e.refCount &&
          Mu(Lu, function () {
            e.controller.abort();
          }));
    }
    var Wu = null,
      $u = 0,
      Vu = 0,
      Hu = null;
    function qu() {
      if (0 === --$u && null !== Wu) {
        null !== Hu && (Hu.status = "fulfilled");
        var e = Wu;
        ((Wu = null), (Vu = 0), (Hu = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    var Qu = P.S;
    P.S = function (e, t) {
      ((Nl = le()),
        "object" == typeof t &&
          null !== t &&
          "function" == typeof t.then &&
          (function (e, t) {
            if (null === Wu) {
              var n = (Wu = []);
              (($u = 0),
                (Vu = $c()),
                (Hu = {
                  status: "pending",
                  value: void 0,
                  then: function (e) {
                    n.push(e);
                  },
                }));
            }
            ($u++, t.then(qu, qu));
          })(0, t),
        null !== Qu && Qu(e, t));
    };
    var Gu = M(null);
    function Ku() {
      var e = Gu.current;
      return null !== e ? e : ml.pooledCache;
    }
    function Xu(e, t) {
      z(Gu, null === t ? Gu.current : t.pool);
    }
    function Yu() {
      var e = Ku();
      return null === e ? null : { parent: zu._currentValue, pool: e };
    }
    var Zu = Error(u(460)),
      Ju = Error(u(474)),
      eo = Error(u(542)),
      to = { then: function () {} };
    function no(e) {
      return "fulfilled" === (e = e.status) || "rejected" === e;
    }
    function ro(e, t, n) {
      switch (
        (void 0 === (n = e[n]) ? e.push(t) : n !== t && (t.then(Tt, Tt), (t = n)), t.status)
      ) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw (ao((e = t.reason)), e);
        default:
          if ("string" == typeof t.status) t.then(Tt, Tt);
          else {
            if (null !== (e = ml) && 100 < e.shellSuspendCounter) throw Error(u(482));
            (((e = t).status = "pending"),
              e.then(
                function (e) {
                  if ("pending" === t.status) {
                    var n = t;
                    ((n.status = "fulfilled"), (n.value = e));
                  }
                },
                function (e) {
                  if ("pending" === t.status) {
                    var n = t;
                    ((n.status = "rejected"), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw (ao((e = t.reason)), e);
          }
          throw ((oo = t), Zu);
      }
    }
    function uo(e) {
      try {
        return (0, e._init)(e._payload);
      } catch (t) {
        if (null !== t && "object" == typeof t && "function" == typeof t.then) throw ((oo = t), Zu);
        throw t;
      }
    }
    var oo = null;
    function io() {
      if (null === oo) throw Error(u(459));
      var e = oo;
      return ((oo = null), e);
    }
    function ao(e) {
      if (e === Zu || e === eo) throw Error(u(483));
    }
    var so = null,
      lo = 0;
    function co(e) {
      var t = lo;
      return ((lo += 1), null === so && (so = []), ro(so, e, t));
    }
    function fo(e, t) {
      ((t = t.props.ref), (e.ref = void 0 !== t ? t : null));
    }
    function po(e, t) {
      if (t.$$typeof === d) throw Error(u(525));
      throw (
        (e = Object.prototype.toString.call(t)),
        Error(
          u(
            31,
            "[object Object]" === e ? "object with keys {" + Object.keys(t).join(", ") + "}" : e,
          ),
        )
      );
    }
    function ho(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          null === r ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; null !== r;) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); null !== e;)
          (null !== e.key ? t.set(e.key, e) : t.set(e.index, e), (e = e.sibling));
        return t;
      }
      function o(e, t) {
        return (((e = Ir(e, t)).index = 0), (e.sibling = null), e);
      }
      function i(t, n, r) {
        return (
          (t.index = r),
          e
            ? null !== (r = t.alternate)
              ? (r = r.index) < n
                ? ((t.flags |= 67108866), n)
                : r
              : ((t.flags |= 67108866), n)
            : ((t.flags |= 1048576), n)
        );
      }
      function a(t) {
        return (e && null === t.alternate && (t.flags |= 67108866), t);
      }
      function s(e, t, n, r) {
        return null === t || 6 !== t.tag
          ? (((t = Hr(n, e.mode, r)).return = e), t)
          : (((t = o(t, n)).return = e), t);
      }
      function l(e, t, n, r) {
        var u = n.type;
        return u === m
          ? f(e, t, n.props.children, r, n.key)
          : null !== t &&
              (t.elementType === u ||
                ("object" == typeof u && null !== u && u.$$typeof === C && uo(u) === t.type))
            ? (fo((t = o(t, n.props)), n), (t.return = e), t)
            : (fo((t = $r(n.type, n.key, n.props, null, e.mode, r)), n), (t.return = e), t);
      }
      function c(e, t, n, r) {
        return null === t ||
          4 !== t.tag ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? (((t = Qr(n, e.mode, r)).return = e), t)
          : (((t = o(t, n.children || [])).return = e), t);
      }
      function f(e, t, n, r, u) {
        return null === t || 7 !== t.tag
          ? (((t = Vr(n, e.mode, r, u)).return = e), t)
          : (((t = o(t, n)).return = e), t);
      }
      function d(e, t, n) {
        if (("string" == typeof t && "" !== t) || "number" == typeof t || "bigint" == typeof t)
          return (((t = Hr("" + t, e.mode, n)).return = e), t);
        if ("object" == typeof t && null !== t) {
          switch (t.$$typeof) {
            case p:
              return (fo((n = $r(t.type, t.key, t.props, null, e.mode, n)), t), (n.return = e), n);
            case h:
              return (((t = Qr(t, e.mode, n)).return = e), t);
            case C:
              return d(e, (t = uo(t)), n);
          }
          if (O(t) || D(t)) return (((t = Vr(t, e.mode, n, null)).return = e), t);
          if ("function" == typeof t.then) return d(e, co(t), n);
          if (t.$$typeof === y) return d(e, Nu(e, t), n);
          po(e, t);
        }
        return null;
      }
      function g(e, t, n, r) {
        var u = null !== t ? t.key : null;
        if (("string" == typeof n && "" !== n) || "number" == typeof n || "bigint" == typeof n)
          return null !== u ? null : s(e, t, "" + n, r);
        if ("object" == typeof n && null !== n) {
          switch (n.$$typeof) {
            case p:
              return n.key === u ? l(e, t, n, r) : null;
            case h:
              return n.key === u ? c(e, t, n, r) : null;
            case C:
              return g(e, t, (n = uo(n)), r);
          }
          if (O(n) || D(n)) return null !== u ? null : f(e, t, n, r, null);
          if ("function" == typeof n.then) return g(e, t, co(n), r);
          if (n.$$typeof === y) return g(e, t, Nu(e, n), r);
          po(e, n);
        }
        return null;
      }
      function v(e, t, n, r, u) {
        if (("string" == typeof r && "" !== r) || "number" == typeof r || "bigint" == typeof r)
          return s(t, (e = e.get(n) || null), "" + r, u);
        if ("object" == typeof r && null !== r) {
          switch (r.$$typeof) {
            case p:
              return l(t, (e = e.get(null === r.key ? n : r.key) || null), r, u);
            case h:
              return c(t, (e = e.get(null === r.key ? n : r.key) || null), r, u);
            case C:
              return v(e, t, n, (r = uo(r)), u);
          }
          if (O(r) || D(r)) return f(t, (e = e.get(n) || null), r, u, null);
          if ("function" == typeof r.then) return v(e, t, n, co(r), u);
          if (r.$$typeof === y) return v(e, t, n, Nu(t, r), u);
          po(t, r);
        }
        return null;
      }
      function b(s, l, c, f) {
        if (
          ("object" == typeof c &&
            null !== c &&
            c.type === m &&
            null === c.key &&
            (c = c.props.children),
          "object" == typeof c && null !== c)
        ) {
          switch (c.$$typeof) {
            case p:
              e: {
                for (var w = c.key; null !== l;) {
                  if (l.key === w) {
                    if ((w = c.type) === m) {
                      if (7 === l.tag) {
                        (n(s, l.sibling), ((f = o(l, c.props.children)).return = s), (s = f));
                        break e;
                      }
                    } else if (
                      l.elementType === w ||
                      ("object" == typeof w && null !== w && w.$$typeof === C && uo(w) === l.type)
                    ) {
                      (n(s, l.sibling), fo((f = o(l, c.props)), c), (f.return = s), (s = f));
                      break e;
                    }
                    n(s, l);
                    break;
                  }
                  (t(s, l), (l = l.sibling));
                }
                c.type === m
                  ? (((f = Vr(c.props.children, s.mode, f, c.key)).return = s), (s = f))
                  : (fo((f = $r(c.type, c.key, c.props, null, s.mode, f)), c),
                    (f.return = s),
                    (s = f));
              }
              return a(s);
            case h:
              e: {
                for (w = c.key; null !== l;) {
                  if (l.key === w) {
                    if (
                      4 === l.tag &&
                      l.stateNode.containerInfo === c.containerInfo &&
                      l.stateNode.implementation === c.implementation
                    ) {
                      (n(s, l.sibling), ((f = o(l, c.children || [])).return = s), (s = f));
                      break e;
                    }
                    n(s, l);
                    break;
                  }
                  (t(s, l), (l = l.sibling));
                }
                (((f = Qr(c, s.mode, f)).return = s), (s = f));
              }
              return a(s);
            case C:
              return b(s, l, (c = uo(c)), f);
          }
          if (O(c))
            return (function (u, o, a, s) {
              for (
                var l = null, c = null, f = o, p = (o = 0), h = null;
                null !== f && p < a.length;
                p++
              ) {
                f.index > p ? ((h = f), (f = null)) : (h = f.sibling);
                var m = g(u, f, a[p], s);
                if (null === m) {
                  null === f && (f = h);
                  break;
                }
                (e && f && null === m.alternate && t(u, f),
                  (o = i(m, o, p)),
                  null === c ? (l = m) : (c.sibling = m),
                  (c = m),
                  (f = h));
              }
              if (p === a.length) return (n(u, f), du && ou(u, p), l);
              if (null === f) {
                for (; p < a.length; p++)
                  null !== (f = d(u, a[p], s)) &&
                    ((o = i(f, o, p)), null === c ? (l = f) : (c.sibling = f), (c = f));
                return (du && ou(u, p), l);
              }
              for (f = r(f); p < a.length; p++)
                null !== (h = v(f, u, p, a[p], s)) &&
                  (e && null !== h.alternate && f.delete(null === h.key ? p : h.key),
                  (o = i(h, o, p)),
                  null === c ? (l = h) : (c.sibling = h),
                  (c = h));
              return (
                e &&
                  f.forEach(function (e) {
                    return t(u, e);
                  }),
                du && ou(u, p),
                l
              );
            })(s, l, c, f);
          if (D(c)) {
            if ("function" != typeof (w = D(c))) throw Error(u(150));
            return (function (o, a, s, l) {
              if (null == s) throw Error(u(151));
              for (
                var c = null, f = null, p = a, h = (a = 0), m = null, b = s.next();
                null !== p && !b.done;
                h++, b = s.next()
              ) {
                p.index > h ? ((m = p), (p = null)) : (m = p.sibling);
                var y = g(o, p, b.value, l);
                if (null === y) {
                  null === p && (p = m);
                  break;
                }
                (e && p && null === y.alternate && t(o, p),
                  (a = i(y, a, h)),
                  null === f ? (c = y) : (f.sibling = y),
                  (f = y),
                  (p = m));
              }
              if (b.done) return (n(o, p), du && ou(o, h), c);
              if (null === p) {
                for (; !b.done; h++, b = s.next())
                  null !== (b = d(o, b.value, l)) &&
                    ((a = i(b, a, h)), null === f ? (c = b) : (f.sibling = b), (f = b));
                return (du && ou(o, h), c);
              }
              for (p = r(p); !b.done; h++, b = s.next())
                null !== (b = v(p, o, h, b.value, l)) &&
                  (e && null !== b.alternate && p.delete(null === b.key ? h : b.key),
                  (a = i(b, a, h)),
                  null === f ? (c = b) : (f.sibling = b),
                  (f = b));
              return (
                e &&
                  p.forEach(function (e) {
                    return t(o, e);
                  }),
                du && ou(o, h),
                c
              );
            })(s, l, (c = w.call(c)), f);
          }
          if ("function" == typeof c.then) return b(s, l, co(c), f);
          if (c.$$typeof === y) return b(s, l, Nu(s, c), f);
          po(s, c);
        }
        return ("string" == typeof c && "" !== c) || "number" == typeof c || "bigint" == typeof c
          ? ((c = "" + c),
            null !== l && 6 === l.tag
              ? (n(s, l.sibling), ((f = o(l, c)).return = s), (s = f))
              : (n(s, l), ((f = Hr(c, s.mode, f)).return = s), (s = f)),
            a(s))
          : n(s, l);
      }
      return function (e, t, n, r) {
        try {
          lo = 0;
          var u = b(e, t, n, r);
          return ((so = null), u);
        } catch (i) {
          if (i === Zu || i === eo) throw i;
          var o = zr(29, i, null, e.mode);
          return ((o.lanes = r), (o.return = e), o);
        }
      };
    }
    var mo = ho(!0),
      go = ho(!1),
      vo = !1;
    function bo(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function yo(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function wo(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function _o(e, t, n) {
      var r = e.updateQueue;
      if (null === r) return null;
      if (((r = r.shared), 2 & hl)) {
        var u = r.pending;
        return (
          null === u ? (t.next = t) : ((t.next = u.next), (u.next = t)),
          (r.pending = t),
          (t = jr(e)),
          Rr(e, null, n),
          t
        );
      }
      return (Pr(e, r, t, n), jr(e));
    }
    function Eo(e, t, n) {
      if (null !== (t = t.updateQueue) && ((t = t.shared), 4194048 & n)) {
        var r = t.lanes;
        ((n |= r &= e.pendingLanes), (t.lanes = n), Re(e, n));
      }
    }
    function Ao(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (null !== r && n === (r = r.updateQueue)) {
        var u = null,
          o = null;
        if (null !== (n = n.firstBaseUpdate)) {
          do {
            var i = { lane: n.lane, tag: n.tag, payload: n.payload, callback: null, next: null };
            (null === o ? (u = o = i) : (o = o.next = i), (n = n.next));
          } while (null !== n);
          null === o ? (u = o = t) : (o = o.next = t);
        } else u = o = t;
        return (
          (n = {
            baseState: r.baseState,
            firstBaseUpdate: u,
            lastBaseUpdate: o,
            shared: r.shared,
            callbacks: r.callbacks,
          }),
          void (e.updateQueue = n)
        );
      }
      (null === (e = n.lastBaseUpdate) ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t));
    }
    var Co = !1;
    function Fo() {
      if (Co) {
        if (null !== Hu) throw Hu;
      }
    }
    function So(e, t, n, r) {
      Co = !1;
      var u = e.updateQueue;
      vo = !1;
      var o = u.firstBaseUpdate,
        i = u.lastBaseUpdate,
        a = u.shared.pending;
      if (null !== a) {
        u.shared.pending = null;
        var s = a,
          l = s.next;
        ((s.next = null), null === i ? (o = l) : (i.next = l), (i = s));
        var c = e.alternate;
        null !== c &&
          (a = (c = c.updateQueue).lastBaseUpdate) !== i &&
          (null === a ? (c.firstBaseUpdate = l) : (a.next = l), (c.lastBaseUpdate = s));
      }
      if (null !== o) {
        var d = u.baseState;
        for (i = 0, c = l = s = null, a = o; ;) {
          var p = -536870913 & a.lane,
            h = p !== a.lane;
          if (h ? (vl & p) === p : (r & p) === p) {
            (0 !== p && p === Vu && (Co = !0),
              null !== c &&
                (c = c.next =
                  { lane: 0, tag: a.tag, payload: a.payload, callback: null, next: null }));
            e: {
              var m = e,
                g = a;
              p = t;
              var v = n;
              switch (g.tag) {
                case 1:
                  if ("function" == typeof (m = g.payload)) {
                    d = m.call(v, d, p);
                    break e;
                  }
                  d = m;
                  break e;
                case 3:
                  m.flags = (-65537 & m.flags) | 128;
                case 0:
                  if (null == (p = "function" == typeof (m = g.payload) ? m.call(v, d, p) : m))
                    break e;
                  d = f({}, d, p);
                  break e;
                case 2:
                  vo = !0;
              }
            }
            null !== (p = a.callback) &&
              ((e.flags |= 64),
              h && (e.flags |= 8192),
              null === (h = u.callbacks) ? (u.callbacks = [p]) : h.push(p));
          } else
            ((h = { lane: p, tag: a.tag, payload: a.payload, callback: a.callback, next: null }),
              null === c ? ((l = c = h), (s = d)) : (c = c.next = h),
              (i |= p));
          if (null === (a = a.next)) {
            if (null === (a = u.shared.pending)) break;
            ((a = (h = a).next),
              (h.next = null),
              (u.lastBaseUpdate = h),
              (u.shared.pending = null));
          }
        }
        (null === c && (s = d),
          (u.baseState = s),
          (u.firstBaseUpdate = l),
          (u.lastBaseUpdate = c),
          null === o && (u.shared.lanes = 0),
          (Fl |= i),
          (e.lanes = i),
          (e.memoizedState = d));
      }
    }
    function ko(e, t) {
      if ("function" != typeof e) throw Error(u(191, e));
      e.call(t);
    }
    function Do(e, t) {
      var n = e.callbacks;
      if (null !== n) for (e.callbacks = null, e = 0; e < n.length; e++) ko(n[e], t);
    }
    var xo = M(null),
      Bo = M(0);
    function Oo(e, t) {
      (z(Bo, (e = Al)), z(xo, t), (Al = e | t.baseLanes));
    }
    function Po() {
      (z(Bo, Al), z(xo, xo.current));
    }
    function To() {
      ((Al = Bo.current), L(xo), L(Bo));
    }
    var No = M(null),
      Ro = null;
    function jo(e) {
      var t = e.alternate;
      (z(Io, 1 & Io.current),
        z(No, e),
        null === Ro && (null === t || null !== xo.current || null !== t.memoizedState) && (Ro = e));
    }
    function Mo(e) {
      (z(Io, Io.current), z(No, e), null === Ro && (Ro = e));
    }
    function Lo(e) {
      22 === e.tag ? (z(Io, Io.current), z(No, e), null === Ro && (Ro = e)) : zo();
    }
    function zo() {
      (z(Io, Io.current), z(No, No.current));
    }
    function Uo(e) {
      (L(No), Ro === e && (Ro = null), L(Io));
    }
    var Io = M(0);
    function Wo(e) {
      for (var t = e; null !== t;) {
        if (13 === t.tag) {
          var n = t.memoizedState;
          if (null !== n && (null === (n = n.dehydrated) || Tf(n) || Nf(n))) return t;
        } else if (
          19 !== t.tag ||
          ("forwards" !== t.memoizedProps.revealOrder &&
            "backwards" !== t.memoizedProps.revealOrder &&
            "unstable_legacy-backwards" !== t.memoizedProps.revealOrder &&
            "together" !== t.memoizedProps.revealOrder)
        ) {
          if (null !== t.child) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
        } else if (128 & t.flags) return t;
        if (t === e) break;
        for (; null === t.sibling;) {
          if (null === t.return || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var $o = 0,
      Vo = null,
      Ho = null,
      qo = null,
      Qo = !1,
      Go = !1,
      Ko = !1,
      Xo = 0,
      Yo = 0,
      Zo = null,
      Jo = 0;
    function ei() {
      throw Error(u(321));
    }
    function ti(e, t) {
      if (null === t) return !1;
      for (var n = 0; n < t.length && n < e.length; n++) if (!Jn(e[n], t[n])) return !1;
      return !0;
    }
    function ni(e, t, n, r, u, o) {
      return (
        ($o = o),
        (Vo = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (P.H = null === e || null === e.memoizedState ? va : ba),
        (Ko = !1),
        (o = n(r, u)),
        (Ko = !1),
        Go && (o = ui(t, n, r, u)),
        ri(e),
        o
      );
    }
    function ri(e) {
      P.H = ga;
      var t = null !== Ho && null !== Ho.next;
      if ((($o = 0), (qo = Ho = Vo = null), (Qo = !1), (Yo = 0), (Zo = null), t))
        throw Error(u(300));
      null === e || Na || (null !== (e = e.dependencies) && Ou(e) && (Na = !0));
    }
    function ui(e, t, n, r) {
      Vo = e;
      var o = 0;
      do {
        if ((Go && (Zo = null), (Yo = 0), (Go = !1), 25 <= o)) throw Error(u(301));
        if (((o += 1), (qo = Ho = null), null != e.updateQueue)) {
          var i = e.updateQueue;
          ((i.lastEffect = null),
            (i.events = null),
            (i.stores = null),
            null != i.memoCache && (i.memoCache.index = 0));
        }
        ((P.H = ya), (i = t(n, r)));
      } while (Go);
      return i;
    }
    function oi() {
      var e = P.H,
        t = e.useState()[0];
      return (
        (t = "function" == typeof t.then ? fi(t) : t),
        (e = e.useState()[0]),
        (null !== Ho ? Ho.memoizedState : null) !== e && (Vo.flags |= 1024),
        t
      );
    }
    function ii() {
      var e = 0 !== Xo;
      return ((Xo = 0), e);
    }
    function ai(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function si(e) {
      if (Qo) {
        for (e = e.memoizedState; null !== e;) {
          var t = e.queue;
          (null !== t && (t.pending = null), (e = e.next));
        }
        Qo = !1;
      }
      (($o = 0), (qo = Ho = Vo = null), (Go = !1), (Yo = Xo = 0), (Zo = null));
    }
    function li() {
      var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
      return (null === qo ? (Vo.memoizedState = qo = e) : (qo = qo.next = e), qo);
    }
    function ci() {
      if (null === Ho) {
        var e = Vo.alternate;
        e = null !== e ? e.memoizedState : null;
      } else e = Ho.next;
      var t = null === qo ? Vo.memoizedState : qo.next;
      if (null !== t) ((qo = t), (Ho = e));
      else {
        if (null === e) {
          if (null === Vo.alternate) throw Error(u(467));
          throw Error(u(310));
        }
        ((e = {
          memoizedState: (Ho = e).memoizedState,
          baseState: Ho.baseState,
          baseQueue: Ho.baseQueue,
          queue: Ho.queue,
          next: null,
        }),
          null === qo ? (Vo.memoizedState = qo = e) : (qo = qo.next = e));
      }
      return qo;
    }
    function fi(e) {
      var t = Yo;
      return (
        (Yo += 1),
        null === Zo && (Zo = []),
        (e = ro(Zo, e, t)),
        (t = Vo),
        null === (null === qo ? t.memoizedState : qo.next) &&
          ((t = t.alternate), (P.H = null === t || null === t.memoizedState ? va : ba)),
        e
      );
    }
    function di(e) {
      if (null !== e && "object" == typeof e) {
        if ("function" == typeof e.then) return fi(e);
        if (e.$$typeof === y) return Tu(e);
      }
      throw Error(u(438, String(e)));
    }
    function pi(e) {
      var t = null,
        n = Vo.updateQueue;
      if ((null !== n && (t = n.memoCache), null == t)) {
        var r = Vo.alternate;
        null !== r &&
          null !== (r = r.updateQueue) &&
          null != (r = r.memoCache) &&
          (t = {
            data: r.data.map(function (e) {
              return e.slice();
            }),
            index: 0,
          });
      }
      if (
        ((t ??= { data: [], index: 0 }),
        null === n &&
          ((n = { lastEffect: null, events: null, stores: null, memoCache: null }),
          (Vo.updateQueue = n)),
        (n.memoCache = t),
        void 0 === (n = t.data[t.index]))
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = S;
      return (t.index++, n);
    }
    function hi(e, t) {
      return "function" == typeof t ? t(e) : t;
    }
    function mi(e) {
      return gi(ci(), Ho, e);
    }
    function gi(e, t, n) {
      var r = e.queue;
      if (null === r) throw Error(u(311));
      r.lastRenderedReducer = n;
      var o = e.baseQueue,
        i = r.pending;
      if (null !== i) {
        if (null !== o) {
          var a = o.next;
          ((o.next = i.next), (i.next = a));
        }
        ((t.baseQueue = o = i), (r.pending = null));
      }
      if (((i = e.baseState), null === o)) e.memoizedState = i;
      else {
        var s = (a = null),
          l = null,
          c = (t = o.next),
          f = !1;
        do {
          var d = -536870913 & c.lane;
          if (d !== c.lane ? (vl & d) === d : ($o & d) === d) {
            var p = c.revertLane;
            if (0 === p)
              (null !== l &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null,
                  }),
                d === Vu && (f = !0));
            else {
              if (($o & p) === p) {
                ((c = c.next), p === Vu && (f = !0));
                continue;
              }
              ((d = {
                lane: 0,
                revertLane: c.revertLane,
                gesture: null,
                action: c.action,
                hasEagerState: c.hasEagerState,
                eagerState: c.eagerState,
                next: null,
              }),
                null === l ? ((s = l = d), (a = i)) : (l = l.next = d),
                (Vo.lanes |= p),
                (Fl |= p));
            }
            ((d = c.action), Ko && n(i, d), (i = c.hasEagerState ? c.eagerState : n(i, d)));
          } else
            ((p = {
              lane: d,
              revertLane: c.revertLane,
              gesture: c.gesture,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
              null === l ? ((s = l = p), (a = i)) : (l = l.next = p),
              (Vo.lanes |= d),
              (Fl |= d));
          c = c.next;
        } while (null !== c && c !== t);
        if (
          (null === l ? (a = i) : (l.next = s),
          !Jn(i, e.memoizedState) && ((Na = !0), f && null !== (n = Hu)))
        )
          throw n;
        ((e.memoizedState = i), (e.baseState = a), (e.baseQueue = l), (r.lastRenderedState = i));
      }
      return (null === o && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function vi(e) {
      var t = ci(),
        n = t.queue;
      if (null === n) throw Error(u(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        o = n.pending,
        i = t.memoizedState;
      if (null !== o) {
        n.pending = null;
        var a = (o = o.next);
        do {
          ((i = e(i, a.action)), (a = a.next));
        } while (a !== o);
        (Jn(i, t.memoizedState) || (Na = !0),
          (t.memoizedState = i),
          null === t.baseQueue && (t.baseState = i),
          (n.lastRenderedState = i));
      }
      return [i, r];
    }
    function bi(e, t, n) {
      var r = Vo,
        o = ci(),
        i = du;
      if (i) {
        if (void 0 === n) throw Error(u(407));
        n = n();
      } else n = t();
      var a = !Jn((Ho || o).memoizedState, n);
      if (
        (a && ((o.memoizedState = n), (Na = !0)),
        (o = o.queue),
        $i(_i.bind(null, r, o, e), [e]),
        o.getSnapshot !== t || a || (null !== qo && 1 & qo.memoizedState.tag))
      ) {
        if (
          ((r.flags |= 2048),
          Li(9, { destroy: void 0 }, wi.bind(null, r, o, n, t), null),
          null === ml)
        )
          throw Error(u(349));
        i || 127 & $o || yi(r, t, n);
      }
      return n;
    }
    function yi(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        null === (t = Vo.updateQueue)
          ? ((t = { lastEffect: null, events: null, stores: null, memoCache: null }),
            (Vo.updateQueue = t),
            (t.stores = [e]))
          : null === (n = t.stores)
            ? (t.stores = [e])
            : n.push(e));
    }
    function wi(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), Ei(t) && Ai(e));
    }
    function _i(e, t, n) {
      return n(function () {
        Ei(t) && Ai(e);
      });
    }
    function Ei(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Jn(e, n);
      } catch (r) {
        return !0;
      }
    }
    function Ai(e) {
      var t = Nr(e, 2);
      null !== t && Kl(t, e, 2);
    }
    function Ci(e) {
      var t = li();
      if ("function" == typeof e) {
        var n = e;
        if (((e = n()), Ko)) {
          we(!0);
          try {
            n();
          } finally {
            we(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: hi,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Fi(e, t, n, r) {
      return ((e.baseState = n), gi(e, Ho, "function" == typeof r ? r : hi));
    }
    function Si(e, t, n, r, o) {
      if (pa(e)) throw Error(u(485));
      if (null !== (e = t.action)) {
        var i = {
          payload: o,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            i.listeners.push(e);
          },
        };
        (null !== P.T ? n(!0) : (i.isTransition = !1),
          r(i),
          null === (n = t.pending)
            ? ((i.next = t.pending = i), ki(t, i))
            : ((i.next = n.next), (t.pending = n.next = i)));
      }
    }
    function ki(e, t) {
      var n = t.action,
        r = t.payload,
        u = e.state;
      if (t.isTransition) {
        var o = P.T,
          i = {};
        P.T = i;
        try {
          var a = n(u, r),
            s = P.S;
          (null !== s && s(i, a), Di(e, t, a));
        } catch (l) {
          Bi(e, t, l);
        } finally {
          (null !== o && null !== i.types && (o.types = i.types), (P.T = o));
        }
      } else
        try {
          Di(e, t, (o = n(u, r)));
        } catch (c) {
          Bi(e, t, c);
        }
    }
    function Di(e, t, n) {
      null !== n && "object" == typeof n && "function" == typeof n.then
        ? n.then(
            function (n) {
              xi(e, t, n);
            },
            function (n) {
              return Bi(e, t, n);
            },
          )
        : xi(e, t, n);
    }
    function xi(e, t, n) {
      ((t.status = "fulfilled"),
        (t.value = n),
        Oi(t),
        (e.state = n),
        null !== (t = e.pending) &&
          ((n = t.next) === t ? (e.pending = null) : ((n = n.next), (t.next = n), ki(e, n))));
    }
    function Bi(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), null !== r)) {
        r = r.next;
        do {
          ((t.status = "rejected"), (t.reason = n), Oi(t), (t = t.next));
        } while (t !== r);
      }
      e.action = null;
    }
    function Oi(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Pi(e, t) {
      return t;
    }
    function Ti(e, t) {
      if (du) {
        var n = ml.formState;
        if (null !== n) {
          e: {
            var r = Vo;
            if (du) {
              if (fu) {
                t: {
                  for (var u = fu, o = hu; 8 !== u.nodeType;) {
                    if (!o) {
                      u = null;
                      break t;
                    }
                    if (null === (u = Rf(u.nextSibling))) {
                      u = null;
                      break t;
                    }
                  }
                  u = "F!" === (o = u.data) || "F" === o ? u : null;
                }
                if (u) {
                  ((fu = Rf(u.nextSibling)), (r = "F!" === u.data));
                  break e;
                }
              }
              gu(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        ((n = li()).memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Pi,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = ca.bind(null, Vo, r)),
        (r.dispatch = n),
        (r = Ci(!1)),
        (o = da.bind(null, Vo, !1, r.queue)),
        (u = { state: t, dispatch: null, action: e, pending: null }),
        ((r = li()).queue = u),
        (n = Si.bind(null, Vo, u, o, n)),
        (u.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function Ni(e) {
      return Ri(ci(), Ho, e);
    }
    function Ri(e, t, n) {
      if (
        ((t = gi(e, t, Pi)[0]),
        (e = mi(hi)[0]),
        "object" == typeof t && null !== t && "function" == typeof t.then)
      )
        try {
          var r = fi(t);
        } catch (i) {
          if (i === Zu) throw eo;
          throw i;
        }
      else r = t;
      var u = (t = ci()).queue,
        o = u.dispatch;
      return (
        n !== t.memoizedState &&
          ((Vo.flags |= 2048), Li(9, { destroy: void 0 }, ji.bind(null, u, n), null)),
        [r, o, e]
      );
    }
    function ji(e, t) {
      e.action = t;
    }
    function Mi(e) {
      var t = ci(),
        n = Ho;
      if (null !== n) return Ri(t, n, e);
      (ci(), (t = t.memoizedState));
      var r = (n = ci()).queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function Li(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        null === (t = Vo.updateQueue) &&
          ((t = { lastEffect: null, events: null, stores: null, memoCache: null }),
          (Vo.updateQueue = t)),
        null === (n = t.lastEffect)
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function zi() {
      return ci().memoizedState;
    }
    function Ui(e, t, n, r) {
      var u = li();
      ((Vo.flags |= e),
        (u.memoizedState = Li(1 | t, { destroy: void 0 }, n, void 0 === r ? null : r)));
    }
    function Ii(e, t, n, r) {
      var u = ci();
      r = void 0 === r ? null : r;
      var o = u.memoizedState.inst;
      null !== Ho && null !== r && ti(r, Ho.memoizedState.deps)
        ? (u.memoizedState = Li(t, o, n, r))
        : ((Vo.flags |= e), (u.memoizedState = Li(1 | t, o, n, r)));
    }
    function Wi(e, t) {
      Ui(8390656, 8, e, t);
    }
    function $i(e, t) {
      Ii(2048, 8, e, t);
    }
    function Vi(e) {
      var t = ci().memoizedState;
      return (
        (function (e) {
          Vo.flags |= 4;
          var t = Vo.updateQueue;
          if (null === t)
            ((t = { lastEffect: null, events: null, stores: null, memoCache: null }),
              (Vo.updateQueue = t),
              (t.events = [e]));
          else {
            var n = t.events;
            null === n ? (t.events = [e]) : n.push(e);
          }
        })({ ref: t, nextImpl: e }),
        function () {
          if (2 & hl) throw Error(u(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function Hi(e, t) {
      return Ii(4, 2, e, t);
    }
    function qi(e, t) {
      return Ii(4, 4, e, t);
    }
    function Qi(e, t) {
      if ("function" == typeof t) {
        e = e();
        var n = t(e);
        return function () {
          "function" == typeof n ? n() : t(null);
        };
      }
      if (null != t)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Gi(e, t, n) {
      ((n = null != n ? n.concat([e]) : null), Ii(4, 4, Qi.bind(null, t, e), n));
    }
    function Ki() {}
    function Xi(e, t) {
      var n = ci();
      t = void 0 === t ? null : t;
      var r = n.memoizedState;
      return null !== t && ti(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function Yi(e, t) {
      var n = ci();
      t = void 0 === t ? null : t;
      var r = n.memoizedState;
      if (null !== t && ti(t, r[1])) return r[0];
      if (((r = e()), Ko)) {
        we(!0);
        try {
          e();
        } finally {
          we(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function Zi(e, t, n) {
      return void 0 === n || (1073741824 & $o && !(261930 & vl))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = Gl()), (Vo.lanes |= e), (Fl |= e), n);
    }
    function Ji(e, t, n, r) {
      return Jn(n, t)
        ? n
        : null !== xo.current
          ? ((e = Zi(e, n, r)), Jn(e, t) || (Na = !0), e)
          : 42 & $o && (!(1073741824 & $o) || 261930 & vl)
            ? ((e = Gl()), (Vo.lanes |= e), (Fl |= e), t)
            : ((Na = !0), (e.memoizedState = n));
    }
    function ea(e, t, n, r, u) {
      var o = T.p;
      T.p = 0 !== o && 8 > o ? o : 8;
      var i,
        a,
        s,
        l = P.T,
        c = {};
      ((P.T = c), da(e, !1, t, n));
      try {
        var f = u(),
          d = P.S;
        (null !== d && d(c, f),
          null !== f && "object" == typeof f && "function" == typeof f.then
            ? fa(
                e,
                t,
                ((i = r),
                (a = []),
                (s = {
                  status: "pending",
                  value: null,
                  reason: null,
                  then: function (e) {
                    a.push(e);
                  },
                }),
                f.then(
                  function () {
                    ((s.status = "fulfilled"), (s.value = i));
                    for (var e = 0; e < a.length; e++) (0, a[e])(i);
                  },
                  function (e) {
                    for (s.status = "rejected", s.reason = e, e = 0; e < a.length; e++)
                      (0, a[e])(void 0);
                  },
                ),
                s),
                Ql(),
              )
            : fa(e, t, r, Ql()));
      } catch (p) {
        fa(e, t, { then: function () {}, status: "rejected", reason: p }, Ql());
      } finally {
        ((T.p = o), null !== l && null !== c.types && (l.types = c.types), (P.T = l));
      }
    }
    function ta() {}
    function na(e, t, n, r) {
      if (5 !== e.tag) throw Error(u(476));
      var o = ra(e).queue;
      ea(
        e,
        o,
        t,
        N,
        null === n
          ? ta
          : function () {
              return (ua(e), n(r));
            },
      );
    }
    function ra(e) {
      var t = e.memoizedState;
      if (null !== t) return t;
      var n = {};
      return (
        ((t = {
          memoizedState: N,
          baseState: N,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: hi,
            lastRenderedState: N,
          },
          next: null,
        }).next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: hi,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        null !== (e = e.alternate) && (e.memoizedState = t),
        t
      );
    }
    function ua(e) {
      var t = ra(e);
      (null === t.next && (t = e.alternate.memoizedState), fa(e, t.next.queue, {}, Ql()));
    }
    function oa() {
      return Tu(dd);
    }
    function ia() {
      return ci().memoizedState;
    }
    function aa() {
      return ci().memoizedState;
    }
    function sa(e) {
      for (var t = e.return; null !== t;) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = Ql(),
              r = _o(t, (e = wo(n)), n);
            return (
              null !== r && (Kl(r, t, n), Eo(r, t, n)),
              (t = { cache: Uu() }),
              void (e.payload = t)
            );
        }
        t = t.return;
      }
    }
    function la(e, t, n) {
      var r = Ql();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        pa(e) ? ha(t, n) : null !== (n = Tr(e, t, n, r)) && (Kl(n, e, r), ma(n, t, r)));
    }
    function ca(e, t, n) {
      fa(e, t, n, Ql());
    }
    function fa(e, t, n, r) {
      var u = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (pa(e)) ha(t, u);
      else {
        var o = e.alternate;
        if (0 === e.lanes && (null === o || 0 === o.lanes) && null !== (o = t.lastRenderedReducer))
          try {
            var i = t.lastRenderedState,
              a = o(i, n);
            if (((u.hasEagerState = !0), (u.eagerState = a), Jn(a, i)))
              return (Pr(e, t, u, 0), null === ml && Or(), !1);
          } catch (s) {}
        if (null !== (n = Tr(e, t, u, r))) return (Kl(n, e, r), ma(n, t, r), !0);
      }
      return !1;
    }
    function da(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: $c(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        pa(e))
      ) {
        if (t) throw Error(u(479));
      } else null !== (t = Tr(e, n, r, 2)) && Kl(t, e, 2);
    }
    function pa(e) {
      var t = e.alternate;
      return e === Vo || (null !== t && t === Vo);
    }
    function ha(e, t) {
      Go = Qo = !0;
      var n = e.pending;
      (null === n ? (t.next = t) : ((t.next = n.next), (n.next = t)), (e.pending = t));
    }
    function ma(e, t, n) {
      if (4194048 & n) {
        var r = t.lanes;
        ((n |= r &= e.pendingLanes), (t.lanes = n), Re(e, n));
      }
    }
    var ga = {
      readContext: Tu,
      use: di,
      useCallback: ei,
      useContext: ei,
      useEffect: ei,
      useImperativeHandle: ei,
      useLayoutEffect: ei,
      useInsertionEffect: ei,
      useMemo: ei,
      useReducer: ei,
      useRef: ei,
      useState: ei,
      useDebugValue: ei,
      useDeferredValue: ei,
      useTransition: ei,
      useSyncExternalStore: ei,
      useId: ei,
      useHostTransitionStatus: ei,
      useFormState: ei,
      useActionState: ei,
      useOptimistic: ei,
      useMemoCache: ei,
      useCacheRefresh: ei,
    };
    ga.useEffectEvent = ei;
    var va = {
        readContext: Tu,
        use: di,
        useCallback: function (e, t) {
          return ((li().memoizedState = [e, void 0 === t ? null : t]), e);
        },
        useContext: Tu,
        useEffect: Wi,
        useImperativeHandle: function (e, t, n) {
          ((n = null != n ? n.concat([e]) : null), Ui(4194308, 4, Qi.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return Ui(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Ui(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = li();
          t = void 0 === t ? null : t;
          var r = e();
          if (Ko) {
            we(!0);
            try {
              e();
            } finally {
              we(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = li();
          if (void 0 !== n) {
            var u = n(t);
            if (Ko) {
              we(!0);
              try {
                n(t);
              } finally {
                we(!1);
              }
            }
          } else u = t;
          return (
            (r.memoizedState = r.baseState = u),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: u,
            }),
            (r.queue = e),
            (e = e.dispatch = la.bind(null, Vo, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          return ((e = { current: e }), (li().memoizedState = e));
        },
        useState: function (e) {
          var t = (e = Ci(e)).queue,
            n = ca.bind(null, Vo, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: Ki,
        useDeferredValue: function (e, t) {
          return Zi(li(), e, t);
        },
        useTransition: function () {
          var e = Ci(!1);
          return ((e = ea.bind(null, Vo, e.queue, !0, !1)), (li().memoizedState = e), [!1, e]);
        },
        useSyncExternalStore: function (e, t, n) {
          var r = Vo,
            o = li();
          if (du) {
            if (void 0 === n) throw Error(u(407));
            n = n();
          } else {
            if (((n = t()), null === ml)) throw Error(u(349));
            127 & vl || yi(r, t, n);
          }
          o.memoizedState = n;
          var i = { value: n, getSnapshot: t };
          return (
            (o.queue = i),
            Wi(_i.bind(null, r, i, e), [e]),
            (r.flags |= 2048),
            Li(9, { destroy: void 0 }, wi.bind(null, r, i, n, t), null),
            n
          );
        },
        useId: function () {
          var e = li(),
            t = ml.identifierPrefix;
          if (du) {
            var n = uu;
            ((t = "_" + t + "R_" + (n = (ru & ~(1 << (32 - _e(ru) - 1))).toString(32) + n)),
              0 < (n = Xo++) && (t += "H" + n.toString(32)),
              (t += "_"));
          } else t = "_" + t + "r_" + (n = Jo++).toString(32) + "_";
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: oa,
        useFormState: Ti,
        useActionState: Ti,
        useOptimistic: function (e) {
          var t = li();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return ((t.queue = n), (t = da.bind(null, Vo, !0, n)), (n.dispatch = t), [e, t]);
        },
        useMemoCache: pi,
        useCacheRefresh: function () {
          return (li().memoizedState = sa.bind(null, Vo));
        },
        useEffectEvent: function (e) {
          var t = li(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (2 & hl) throw Error(u(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      ba = {
        readContext: Tu,
        use: di,
        useCallback: Xi,
        useContext: Tu,
        useEffect: $i,
        useImperativeHandle: Gi,
        useInsertionEffect: Hi,
        useLayoutEffect: qi,
        useMemo: Yi,
        useReducer: mi,
        useRef: zi,
        useState: function () {
          return mi(hi);
        },
        useDebugValue: Ki,
        useDeferredValue: function (e, t) {
          return Ji(ci(), Ho.memoizedState, e, t);
        },
        useTransition: function () {
          var e = mi(hi)[0],
            t = ci().memoizedState;
          return ["boolean" == typeof e ? e : fi(e), t];
        },
        useSyncExternalStore: bi,
        useId: ia,
        useHostTransitionStatus: oa,
        useFormState: Ni,
        useActionState: Ni,
        useOptimistic: function (e, t) {
          return Fi(ci(), 0, e, t);
        },
        useMemoCache: pi,
        useCacheRefresh: aa,
      };
    ba.useEffectEvent = Vi;
    var ya = {
      readContext: Tu,
      use: di,
      useCallback: Xi,
      useContext: Tu,
      useEffect: $i,
      useImperativeHandle: Gi,
      useInsertionEffect: Hi,
      useLayoutEffect: qi,
      useMemo: Yi,
      useReducer: vi,
      useRef: zi,
      useState: function () {
        return vi(hi);
      },
      useDebugValue: Ki,
      useDeferredValue: function (e, t) {
        var n = ci();
        return null === Ho ? Zi(n, e, t) : Ji(n, Ho.memoizedState, e, t);
      },
      useTransition: function () {
        var e = vi(hi)[0],
          t = ci().memoizedState;
        return ["boolean" == typeof e ? e : fi(e), t];
      },
      useSyncExternalStore: bi,
      useId: ia,
      useHostTransitionStatus: oa,
      useFormState: Mi,
      useActionState: Mi,
      useOptimistic: function (e, t) {
        var n = ci();
        return null !== Ho ? Fi(n, 0, e, t) : ((n.baseState = e), [e, n.queue.dispatch]);
      },
      useMemoCache: pi,
      useCacheRefresh: aa,
    };
    function wa(e, t, n, r) {
      ((n = null == (n = n(r, (t = e.memoizedState))) ? t : f({}, t, n)),
        (e.memoizedState = n),
        0 === e.lanes && (e.updateQueue.baseState = n));
    }
    ya.useEffectEvent = Vi;
    var _a = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = Ql(),
          u = wo(r);
        ((u.payload = t),
          null != n && (u.callback = n),
          null !== (t = _o(e, u, r)) && (Kl(t, e, r), Eo(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = Ql(),
          u = wo(r);
        ((u.tag = 1),
          (u.payload = t),
          null != n && (u.callback = n),
          null !== (t = _o(e, u, r)) && (Kl(t, e, r), Eo(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = Ql(),
          r = wo(n);
        ((r.tag = 2),
          null != t && (r.callback = t),
          null !== (t = _o(e, r, n)) && (Kl(t, e, n), Eo(t, e, n)));
      },
    };
    function Ea(e, t, n, r, u, o, i) {
      return "function" == typeof (e = e.stateNode).shouldComponentUpdate
        ? e.shouldComponentUpdate(r, o, i)
        : !t.prototype || !t.prototype.isPureReactComponent || !er(n, r) || !er(u, o);
    }
    function Aa(e, t, n, r) {
      ((e = t.state),
        "function" == typeof t.componentWillReceiveProps && t.componentWillReceiveProps(n, r),
        "function" == typeof t.UNSAFE_componentWillReceiveProps &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && _a.enqueueReplaceState(t, t.state, null));
    }
    function Ca(e, t) {
      var n = t;
      if ("ref" in t) for (var r in ((n = {}), t)) "ref" !== r && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var u in (n === t && (n = f({}, n)), e)) void 0 === n[u] && (n[u] = e[u]);
      return n;
    }
    function Fa(e) {
      kr(e);
    }
    function Sa(e) {
      console.error(e);
    }
    function ka(e) {
      kr(e);
    }
    function Da(e, t) {
      try {
        (0, e.onUncaughtError)(t.value, { componentStack: t.stack });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function xa(e, t, n) {
      try {
        (0, e.onCaughtError)(n.value, {
          componentStack: n.stack,
          errorBoundary: 1 === t.tag ? t.stateNode : null,
        });
      } catch (r) {
        setTimeout(function () {
          throw r;
        });
      }
    }
    function Ba(e, t, n) {
      return (
        ((n = wo(n)).tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          Da(e, t);
        }),
        n
      );
    }
    function Oa(e) {
      return (((e = wo(e)).tag = 3), e);
    }
    function Pa(e, t, n, r) {
      var u = n.type.getDerivedStateFromError;
      if ("function" == typeof u) {
        var o = r.value;
        ((e.payload = function () {
          return u(o);
        }),
          (e.callback = function () {
            xa(t, n, r);
          }));
      }
      var i = n.stateNode;
      null !== i &&
        "function" == typeof i.componentDidCatch &&
        (e.callback = function () {
          (xa(t, n, r),
            "function" != typeof u && (null === Ml ? (Ml = new Set([this])) : Ml.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, { componentStack: null !== e ? e : "" });
        });
    }
    var Ta = Error(u(461)),
      Na = !1;
    function Ra(e, t, n, r) {
      t.child = null === e ? go(t, null, n, r) : mo(t, e.child, n, r);
    }
    function ja(e, t, n, r, u) {
      n = n.render;
      var o = t.ref;
      if ("ref" in r) {
        var i = {};
        for (var a in r) "ref" !== a && (i[a] = r[a]);
      } else i = r;
      return (
        Pu(t),
        (r = ni(e, t, n, i, o, u)),
        (a = ii()),
        null === e || Na
          ? (du && a && au(t), (t.flags |= 1), Ra(e, t, r, u), t.child)
          : (ai(e, t, u), os(e, t, u))
      );
    }
    function Ma(e, t, n, r, u) {
      if (null === e) {
        var o = n.type;
        return "function" != typeof o || Ur(o) || void 0 !== o.defaultProps || null !== n.compare
          ? (((e = $r(n.type, null, r, t, t.mode, u)).ref = t.ref), (e.return = t), (t.child = e))
          : ((t.tag = 15), (t.type = o), La(e, t, o, r, u));
      }
      if (((o = e.child), !is(e, u))) {
        var i = o.memoizedProps;
        if ((n = null !== (n = n.compare) ? n : er)(i, r) && e.ref === t.ref) return os(e, t, u);
      }
      return ((t.flags |= 1), ((e = Ir(o, r)).ref = t.ref), (e.return = t), (t.child = e));
    }
    function La(e, t, n, r, u) {
      if (null !== e) {
        var o = e.memoizedProps;
        if (er(o, r) && e.ref === t.ref) {
          if (((Na = !1), (t.pendingProps = r = o), !is(e, u)))
            return ((t.lanes = e.lanes), os(e, t, u));
          131072 & e.flags && (Na = !0);
        }
      }
      return Ha(e, t, n, r, u);
    }
    function za(e, t, n, r) {
      var u = r.children,
        o = null !== e ? e.memoizedState : null;
      if (
        (null === e &&
          null === t.stateNode &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        "hidden" === r.mode)
      ) {
        if (128 & t.flags) {
          if (((o = null !== o ? o.baseLanes | n : n), null !== e)) {
            for (r = t.child = e.child, u = 0; null !== r;)
              ((u = u | r.lanes | r.childLanes), (r = r.sibling));
            r = u & ~o;
          } else ((r = 0), (t.child = null));
          return Ia(e, t, o, n, r);
        }
        if (!(536870912 & n))
          return ((r = t.lanes = 536870912), Ia(e, t, null !== o ? o.baseLanes | n : n, n, r));
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          null !== e && Xu(0, null !== o ? o.cachePool : null),
          null !== o ? Oo(t, o) : Po(),
          Lo(t));
      } else
        null !== o
          ? (Xu(0, o.cachePool), Oo(t, o), zo(), (t.memoizedState = null))
          : (null !== e && Xu(0, null), Po(), zo());
      return (Ra(e, t, u, n), t.child);
    }
    function Ua(e, t) {
      return (
        (null !== e && 22 === e.tag) ||
          null !== t.stateNode ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function Ia(e, t, n, r, u) {
      var o = Ku();
      return (
        (o = null === o ? null : { parent: zu._currentValue, pool: o }),
        (t.memoizedState = { baseLanes: n, cachePool: o }),
        null !== e && Xu(0, null),
        Po(),
        Lo(t),
        null !== e && Bu(e, t, r, !0),
        (t.childLanes = u),
        null
      );
    }
    function Wa(e, t) {
      return (
        ((t = es({ mode: t.mode, children: t.children }, e.mode)).ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function $a(e, t, n) {
      return (
        mo(t, e.child, null, n),
        ((e = Wa(t, t.pendingProps)).flags |= 2),
        Uo(t),
        (t.memoizedState = null),
        e
      );
    }
    function Va(e, t) {
      var n = t.ref;
      if (null === n) null !== e && null !== e.ref && (t.flags |= 4194816);
      else {
        if ("function" != typeof n && "object" != typeof n) throw Error(u(284));
        (null !== e && e.ref === n) || (t.flags |= 4194816);
      }
    }
    function Ha(e, t, n, r, u) {
      return (
        Pu(t),
        (n = ni(e, t, n, r, void 0, u)),
        (r = ii()),
        null === e || Na
          ? (du && r && au(t), (t.flags |= 1), Ra(e, t, n, u), t.child)
          : (ai(e, t, u), os(e, t, u))
      );
    }
    function qa(e, t, n, r, u, o) {
      return (
        Pu(t),
        (t.updateQueue = null),
        (n = ui(t, r, n, u)),
        ri(e),
        (r = ii()),
        null === e || Na
          ? (du && r && au(t), (t.flags |= 1), Ra(e, t, n, o), t.child)
          : (ai(e, t, o), os(e, t, o))
      );
    }
    function Qa(e, t, n, r, u) {
      if ((Pu(t), null === t.stateNode)) {
        var o = Mr,
          i = n.contextType;
        ("object" == typeof i && null !== i && (o = Tu(i)),
          (o = new n(r, o)),
          (t.memoizedState = null !== o.state && void 0 !== o.state ? o.state : null),
          (o.updater = _a),
          (t.stateNode = o),
          (o._reactInternals = t),
          ((o = t.stateNode).props = r),
          (o.state = t.memoizedState),
          (o.refs = {}),
          bo(t),
          (i = n.contextType),
          (o.context = "object" == typeof i && null !== i ? Tu(i) : Mr),
          (o.state = t.memoizedState),
          "function" == typeof (i = n.getDerivedStateFromProps) &&
            (wa(t, n, i, r), (o.state = t.memoizedState)),
          "function" == typeof n.getDerivedStateFromProps ||
            "function" == typeof o.getSnapshotBeforeUpdate ||
            ("function" != typeof o.UNSAFE_componentWillMount &&
              "function" != typeof o.componentWillMount) ||
            ((i = o.state),
            "function" == typeof o.componentWillMount && o.componentWillMount(),
            "function" == typeof o.UNSAFE_componentWillMount && o.UNSAFE_componentWillMount(),
            i !== o.state && _a.enqueueReplaceState(o, o.state, null),
            So(t, r, o, u),
            Fo(),
            (o.state = t.memoizedState)),
          "function" == typeof o.componentDidMount && (t.flags |= 4194308),
          (r = !0));
      } else if (null === e) {
        o = t.stateNode;
        var a = t.memoizedProps,
          s = Ca(n, a);
        o.props = s;
        var l = o.context,
          c = n.contextType;
        ((i = Mr), "object" == typeof c && null !== c && (i = Tu(c)));
        var f = n.getDerivedStateFromProps;
        ((c = "function" == typeof f || "function" == typeof o.getSnapshotBeforeUpdate),
          (a = t.pendingProps !== a),
          c ||
            ("function" != typeof o.UNSAFE_componentWillReceiveProps &&
              "function" != typeof o.componentWillReceiveProps) ||
            ((a || l !== i) && Aa(t, o, r, i)),
          (vo = !1));
        var d = t.memoizedState;
        ((o.state = d),
          So(t, r, o, u),
          Fo(),
          (l = t.memoizedState),
          a || d !== l || vo
            ? ("function" == typeof f && (wa(t, n, f, r), (l = t.memoizedState)),
              (s = vo || Ea(t, n, s, r, d, l, i))
                ? (c ||
                    ("function" != typeof o.UNSAFE_componentWillMount &&
                      "function" != typeof o.componentWillMount) ||
                    ("function" == typeof o.componentWillMount && o.componentWillMount(),
                    "function" == typeof o.UNSAFE_componentWillMount &&
                      o.UNSAFE_componentWillMount()),
                  "function" == typeof o.componentDidMount && (t.flags |= 4194308))
                : ("function" == typeof o.componentDidMount && (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (o.props = r),
              (o.state = l),
              (o.context = i),
              (r = s))
            : ("function" == typeof o.componentDidMount && (t.flags |= 4194308), (r = !1)));
      } else {
        ((o = t.stateNode),
          yo(e, t),
          (c = Ca(n, (i = t.memoizedProps))),
          (o.props = c),
          (f = t.pendingProps),
          (d = o.context),
          (l = n.contextType),
          (s = Mr),
          "object" == typeof l && null !== l && (s = Tu(l)),
          (l =
            "function" == typeof (a = n.getDerivedStateFromProps) ||
            "function" == typeof o.getSnapshotBeforeUpdate) ||
            ("function" != typeof o.UNSAFE_componentWillReceiveProps &&
              "function" != typeof o.componentWillReceiveProps) ||
            ((i !== f || d !== s) && Aa(t, o, r, s)),
          (vo = !1),
          (d = t.memoizedState),
          (o.state = d),
          So(t, r, o, u),
          Fo());
        var p = t.memoizedState;
        i !== f || d !== p || vo || (null !== e && null !== e.dependencies && Ou(e.dependencies))
          ? ("function" == typeof a && (wa(t, n, a, r), (p = t.memoizedState)),
            (c =
              vo ||
              Ea(t, n, c, r, d, p, s) ||
              (null !== e && null !== e.dependencies && Ou(e.dependencies)))
              ? (l ||
                  ("function" != typeof o.UNSAFE_componentWillUpdate &&
                    "function" != typeof o.componentWillUpdate) ||
                  ("function" == typeof o.componentWillUpdate && o.componentWillUpdate(r, p, s),
                  "function" == typeof o.UNSAFE_componentWillUpdate &&
                    o.UNSAFE_componentWillUpdate(r, p, s)),
                "function" == typeof o.componentDidUpdate && (t.flags |= 4),
                "function" == typeof o.getSnapshotBeforeUpdate && (t.flags |= 1024))
              : ("function" != typeof o.componentDidUpdate ||
                  (i === e.memoizedProps && d === e.memoizedState) ||
                  (t.flags |= 4),
                "function" != typeof o.getSnapshotBeforeUpdate ||
                  (i === e.memoizedProps && d === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (o.props = r),
            (o.state = p),
            (o.context = s),
            (r = c))
          : ("function" != typeof o.componentDidUpdate ||
              (i === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 4),
            "function" != typeof o.getSnapshotBeforeUpdate ||
              (i === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (o = r),
        Va(e, t),
        (r = !!(128 & t.flags)),
        o || r
          ? ((o = t.stateNode),
            (n = r && "function" != typeof n.getDerivedStateFromError ? null : o.render()),
            (t.flags |= 1),
            null !== e && r
              ? ((t.child = mo(t, e.child, null, u)), (t.child = mo(t, null, n, u)))
              : Ra(e, t, n, u),
            (t.memoizedState = o.state),
            (e = t.child))
          : (e = os(e, t, u)),
        e
      );
    }
    function Ga(e, t, n, r) {
      return (wu(), (t.flags |= 256), Ra(e, t, n, r), t.child);
    }
    var Ka = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function Xa(e) {
      return { baseLanes: e, cachePool: Yu() };
    }
    function Ya(e, t, n) {
      return ((e = null !== e ? e.childLanes & ~n : 0), t && (e |= Dl), e);
    }
    function Za(e, t, n) {
      var r,
        o = t.pendingProps,
        i = !1,
        a = !!(128 & t.flags);
      if (
        ((r = a) || (r = (null === e || null !== e.memoizedState) && !!(2 & Io.current)),
        r && ((i = !0), (t.flags &= -129)),
        (r = !!(32 & t.flags)),
        (t.flags &= -33),
        null === e)
      ) {
        if (du) {
          if (
            (i ? jo(t) : zo(),
            (e = fu)
              ? null !== (e = null !== (e = Pf(e, hu)) && "&" !== e.data ? e : null) &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: null !== nu ? { id: ru, overflow: uu } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                ((n = qr(e)).return = t),
                (t.child = n),
                (cu = t),
                (fu = null))
              : (e = null),
            null === e)
          )
            throw gu(t);
          return (Nf(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var s = o.children;
        return (
          (o = o.fallback),
          i
            ? (zo(),
              (s = es({ mode: "hidden", children: s }, (i = t.mode))),
              (o = Vr(o, i, n, null)),
              (s.return = t),
              (o.return = t),
              (s.sibling = o),
              (t.child = s),
              ((o = t.child).memoizedState = Xa(n)),
              (o.childLanes = Ya(e, r, n)),
              (t.memoizedState = Ka),
              Ua(null, o))
            : (jo(t), Ja(t, s))
        );
      }
      var l = e.memoizedState;
      if (null !== l && null !== (s = l.dehydrated)) {
        if (a)
          256 & t.flags
            ? (jo(t), (t.flags &= -257), (t = ts(e, t, n)))
            : null !== t.memoizedState
              ? (zo(), (t.child = e.child), (t.flags |= 128), (t = null))
              : (zo(),
                (s = o.fallback),
                (i = t.mode),
                (o = es({ mode: "visible", children: o.children }, i)),
                ((s = Vr(s, i, n, null)).flags |= 2),
                (o.return = t),
                (s.return = t),
                (o.sibling = s),
                (t.child = o),
                mo(t, e.child, null, n),
                ((o = t.child).memoizedState = Xa(n)),
                (o.childLanes = Ya(e, r, n)),
                (t.memoizedState = Ka),
                (t = Ua(null, o)));
        else if ((jo(t), Nf(s))) {
          if ((r = s.nextSibling && s.nextSibling.dataset)) var c = r.dgst;
          ((r = c),
            ((o = Error(u(419))).stack = ""),
            (o.digest = r),
            Eu({ value: o, source: null, stack: null }),
            (t = ts(e, t, n)));
        } else if ((Na || Bu(e, t, n, !1), (r = 0 !== (n & e.childLanes)), Na || r)) {
          if (null !== (r = ml) && 0 !== (o = je(r, n)) && o !== l.retryLane)
            throw ((l.retryLane = o), Nr(e, o), Kl(r, e, o), Ta);
          (Tf(s) || ac(), (t = ts(e, t, n)));
        } else
          Tf(s)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = l.treeContext),
              (fu = Rf(s.nextSibling)),
              (cu = t),
              (du = !0),
              (pu = null),
              (hu = !1),
              null !== e && lu(t, e),
              ((t = Ja(t, o.children)).flags |= 4096));
        return t;
      }
      return i
        ? (zo(),
          (s = o.fallback),
          (i = t.mode),
          (c = (l = e.child).sibling),
          ((o = Ir(l, { mode: "hidden", children: o.children })).subtreeFlags =
            65011712 & l.subtreeFlags),
          null !== c ? (s = Ir(c, s)) : ((s = Vr(s, i, n, null)).flags |= 2),
          (s.return = t),
          (o.return = t),
          (o.sibling = s),
          (t.child = o),
          Ua(null, o),
          (o = t.child),
          null === (s = e.child.memoizedState)
            ? (s = Xa(n))
            : (null !== (i = s.cachePool)
                ? ((l = zu._currentValue), (i = i.parent !== l ? { parent: l, pool: l } : i))
                : (i = Yu()),
              (s = { baseLanes: s.baseLanes | n, cachePool: i })),
          (o.memoizedState = s),
          (o.childLanes = Ya(e, r, n)),
          (t.memoizedState = Ka),
          Ua(e.child, o))
        : (jo(t),
          (e = (n = e.child).sibling),
          ((n = Ir(n, { mode: "visible", children: o.children })).return = t),
          (n.sibling = null),
          null !== e &&
            (null === (r = t.deletions) ? ((t.deletions = [e]), (t.flags |= 16)) : r.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Ja(e, t) {
      return (((t = es({ mode: "visible", children: t }, e.mode)).return = e), (e.child = t));
    }
    function es(e, t) {
      return (((e = zr(22, e, null, t)).lanes = 0), e);
    }
    function ts(e, t, n) {
      return (
        mo(t, e.child, null, n),
        ((e = Ja(t, t.pendingProps.children)).flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function ns(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (null !== r && (r.lanes |= t), Du(e.return, t, n));
    }
    function rs(e, t, n, r, u, o) {
      var i = e.memoizedState;
      null === i
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: u,
            treeForkCount: o,
          })
        : ((i.isBackwards = t),
          (i.rendering = null),
          (i.renderingStartTime = 0),
          (i.last = r),
          (i.tail = n),
          (i.tailMode = u),
          (i.treeForkCount = o));
    }
    function us(e, t, n) {
      var r = t.pendingProps,
        u = r.revealOrder,
        o = r.tail;
      r = r.children;
      var i = Io.current,
        a = !!(2 & i);
      if (
        (a ? ((i = (1 & i) | 2), (t.flags |= 128)) : (i &= 1),
        z(Io, i),
        Ra(e, t, r, n),
        (r = du ? Jr : 0),
        !a && null !== e && 128 & e.flags)
      )
        e: for (e = t.child; null !== e;) {
          if (13 === e.tag) null !== e.memoizedState && ns(e, n, t);
          else if (19 === e.tag) ns(e, n, t);
          else if (null !== e.child) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; null === e.sibling;) {
            if (null === e.return || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (u) {
        case "forwards":
          for (n = t.child, u = null; null !== n;)
            (null !== (e = n.alternate) && null === Wo(e) && (u = n), (n = n.sibling));
          (null === (n = u)
            ? ((u = t.child), (t.child = null))
            : ((u = n.sibling), (n.sibling = null)),
            rs(t, !1, u, n, o, r));
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (n = null, u = t.child, t.child = null; null !== u;) {
            if (null !== (e = u.alternate) && null === Wo(e)) {
              t.child = u;
              break;
            }
            ((e = u.sibling), (u.sibling = n), (n = u), (u = e));
          }
          rs(t, !0, n, null, o, r);
          break;
        case "together":
          rs(t, !1, null, null, void 0, r);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function os(e, t, n) {
      if (
        (null !== e && (t.dependencies = e.dependencies), (Fl |= t.lanes), 0 === (n & t.childLanes))
      ) {
        if (null === e) return null;
        if ((Bu(e, t, n, !1), 0 === (n & t.childLanes))) return null;
      }
      if (null !== e && t.child !== e.child) throw Error(u(153));
      if (null !== t.child) {
        for (n = Ir((e = t.child), e.pendingProps), t.child = n, n.return = t; null !== e.sibling;)
          ((e = e.sibling), ((n = n.sibling = Ir(e, e.pendingProps)).return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function is(e, t) {
      return 0 !== (e.lanes & t) || !(null === (e = e.dependencies) || !Ou(e));
    }
    function as(e, t, n) {
      if (null !== e)
        if (e.memoizedProps !== t.pendingProps) Na = !0;
        else {
          if (!(is(e, n) || 128 & t.flags))
            return (
              (Na = !1),
              (function (e, t, n) {
                switch (t.tag) {
                  case 3:
                    (q(t, t.stateNode.containerInfo), Su(0, zu, e.memoizedState.cache), wu());
                    break;
                  case 27:
                  case 5:
                    G(t);
                    break;
                  case 4:
                    q(t, t.stateNode.containerInfo);
                    break;
                  case 10:
                    Su(0, t.type, t.memoizedProps.value);
                    break;
                  case 31:
                    if (null !== t.memoizedState) return ((t.flags |= 128), Mo(t), null);
                    break;
                  case 13:
                    var r = t.memoizedState;
                    if (null !== r)
                      return null !== r.dehydrated
                        ? (jo(t), (t.flags |= 128), null)
                        : 0 !== (n & t.child.childLanes)
                          ? Za(e, t, n)
                          : (jo(t), null !== (e = os(e, t, n)) ? e.sibling : null);
                    jo(t);
                    break;
                  case 19:
                    var u = !!(128 & e.flags);
                    if (
                      ((r = 0 !== (n & t.childLanes)) ||
                        (Bu(e, t, n, !1), (r = 0 !== (n & t.childLanes))),
                      u)
                    ) {
                      if (r) return us(e, t, n);
                      t.flags |= 128;
                    }
                    if (
                      (null !== (u = t.memoizedState) &&
                        ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
                      z(Io, Io.current),
                      r)
                    )
                      break;
                    return null;
                  case 22:
                    return ((t.lanes = 0), za(e, t, n, t.pendingProps));
                  case 24:
                    Su(0, zu, e.memoizedState.cache);
                }
                return os(e, t, n);
              })(e, t, n)
            );
          Na = !!(131072 & e.flags);
        }
      else ((Na = !1), du && 1048576 & t.flags && iu(t, Jr, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          e: {
            var r = t.pendingProps;
            if (((e = uo(t.elementType)), (t.type = e), "function" != typeof e)) {
              if (null != e) {
                var o = e.$$typeof;
                if (o === w) {
                  ((t.tag = 11), (t = ja(null, t, e, r, n)));
                  break e;
                }
                if (o === A) {
                  ((t.tag = 14), (t = Ma(null, t, e, r, n)));
                  break e;
                }
              }
              throw ((t = B(e) || e), Error(u(306, t, "")));
            }
            Ur(e)
              ? ((r = Ca(e, r)), (t.tag = 1), (t = Qa(null, t, e, r, n)))
              : ((t.tag = 0), (t = Ha(null, t, e, r, n)));
          }
          return t;
        case 0:
          return Ha(e, t, t.type, t.pendingProps, n);
        case 1:
          return Qa(e, t, (r = t.type), (o = Ca(r, t.pendingProps)), n);
        case 3:
          e: {
            if ((q(t, t.stateNode.containerInfo), null === e)) throw Error(u(387));
            r = t.pendingProps;
            var i = t.memoizedState;
            ((o = i.element), yo(e, t), So(t, r, null, n));
            var a = t.memoizedState;
            if (
              ((r = a.cache),
              Su(0, zu, r),
              r !== i.cache && xu(t, [zu], n, !0),
              Fo(),
              (r = a.element),
              i.isDehydrated)
            ) {
              if (
                ((i = { element: r, isDehydrated: !1, cache: a.cache }),
                (t.updateQueue.baseState = i),
                (t.memoizedState = i),
                256 & t.flags)
              ) {
                t = Ga(e, t, r, n);
                break e;
              }
              if (r !== o) {
                (Eu((o = Kr(Error(u(424)), t))), (t = Ga(e, t, r, n)));
                break e;
              }
              if (9 === (e = t.stateNode.containerInfo).nodeType) e = e.body;
              else e = "HTML" === e.nodeName ? e.ownerDocument.body : e;
              for (
                fu = Rf(e.firstChild),
                  cu = t,
                  du = !0,
                  pu = null,
                  hu = !0,
                  n = go(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (-3 & n.flags) | 4096), (n = n.sibling));
            } else {
              if ((wu(), r === o)) {
                t = os(e, t, n);
                break e;
              }
              Ra(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Va(e, t),
            null === e
              ? (n = Qf(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : du ||
                  ((n = t.type),
                  (e = t.pendingProps),
                  ((r = bf(V.current).createElement(n))[We] = t),
                  (r[$e] = e),
                  hf(r, n, e),
                  tt(r),
                  (t.stateNode = r))
              : (t.memoizedState = Qf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState)),
            null
          );
        case 27:
          return (
            G(t),
            null === e &&
              du &&
              ((r = t.stateNode = zf(t.type, t.pendingProps, V.current)),
              (cu = t),
              (hu = !0),
              (o = fu),
              Df(t.type) ? ((jf = o), (fu = Rf(r.firstChild))) : (fu = o)),
            Ra(e, t, t.pendingProps.children, n),
            Va(e, t),
            null === e && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            null === e &&
              du &&
              ((o = r = fu) &&
                (null !==
                (r = (function (e, t, n, r) {
                  for (; 1 === e.nodeType;) {
                    var u = n;
                    if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                      if (!r && ("INPUT" !== e.nodeName || "hidden" !== e.type)) break;
                    } else if (r) {
                      if (!e[Ke])
                        switch (t) {
                          case "meta":
                            if (!e.hasAttribute("itemprop")) break;
                            return e;
                          case "link":
                            if (
                              "stylesheet" === (o = e.getAttribute("rel")) &&
                              e.hasAttribute("data-precedence")
                            )
                              break;
                            if (
                              o !== u.rel ||
                              e.getAttribute("href") !==
                                (null == u.href || "" === u.href ? null : u.href) ||
                              e.getAttribute("crossorigin") !==
                                (null == u.crossOrigin ? null : u.crossOrigin) ||
                              e.getAttribute("title") !== (null == u.title ? null : u.title)
                            )
                              break;
                            return e;
                          case "style":
                            if (e.hasAttribute("data-precedence")) break;
                            return e;
                          case "script":
                            if (
                              ((o = e.getAttribute("src")) !== (null == u.src ? null : u.src) ||
                                e.getAttribute("type") !== (null == u.type ? null : u.type) ||
                                e.getAttribute("crossorigin") !==
                                  (null == u.crossOrigin ? null : u.crossOrigin)) &&
                              o &&
                              e.hasAttribute("async") &&
                              !e.hasAttribute("itemprop")
                            )
                              break;
                            return e;
                          default:
                            return e;
                        }
                    } else {
                      if ("input" !== t || "hidden" !== e.type) return e;
                      var o = null == u.name ? null : "" + u.name;
                      if ("hidden" === u.type && e.getAttribute("name") === o) return e;
                    }
                    if (null === (e = Rf(e.nextSibling))) break;
                  }
                  return null;
                })(r, t.type, t.pendingProps, hu))
                  ? ((t.stateNode = r), (cu = t), (fu = Rf(r.firstChild)), (hu = !1), (o = !0))
                  : (o = !1)),
              o || gu(t)),
            G(t),
            (o = t.type),
            (i = t.pendingProps),
            (a = null !== e ? e.memoizedProps : null),
            (r = i.children),
            _f(o, i) ? (r = null) : null !== a && _f(o, a) && (t.flags |= 32),
            null !== t.memoizedState && ((o = ni(e, t, oi, null, null, n)), (dd._currentValue = o)),
            Va(e, t),
            Ra(e, t, r, n),
            t.child
          );
        case 6:
          return (
            null === e &&
              du &&
              ((e = n = fu) &&
                (null !==
                (n = (function (e, t, n) {
                  if ("" === t) return null;
                  for (; 3 !== e.nodeType;) {
                    if ((1 !== e.nodeType || "INPUT" !== e.nodeName || "hidden" !== e.type) && !n)
                      return null;
                    if (null === (e = Rf(e.nextSibling))) return null;
                  }
                  return e;
                })(n, t.pendingProps, hu))
                  ? ((t.stateNode = n), (cu = t), (fu = null), (e = !0))
                  : (e = !1)),
              e || gu(t)),
            null
          );
        case 13:
          return Za(e, t, n);
        case 4:
          return (
            q(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            null === e ? (t.child = mo(t, null, r, n)) : Ra(e, t, r, n),
            t.child
          );
        case 11:
          return ja(e, t, t.type, t.pendingProps, n);
        case 7:
          return (Ra(e, t, t.pendingProps, n), t.child);
        case 8:
        case 12:
          return (Ra(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return ((r = t.pendingProps), Su(0, t.type, r.value), Ra(e, t, r.children, n), t.child);
        case 9:
          return (
            (o = t.type._context),
            (r = t.pendingProps.children),
            Pu(t),
            (r = r((o = Tu(o)))),
            (t.flags |= 1),
            Ra(e, t, r, n),
            t.child
          );
        case 14:
          return Ma(e, t, t.type, t.pendingProps, n);
        case 15:
          return La(e, t, t.type, t.pendingProps, n);
        case 19:
          return us(e, t, n);
        case 31:
          return (function (e, t, n) {
            var r = t.pendingProps,
              o = !!(128 & t.flags);
            if (((t.flags &= -129), null === e)) {
              if (du) {
                if ("hidden" === r.mode)
                  return ((e = Wa(t, r)), (t.lanes = 536870912), Ua(null, e));
                if (
                  (Mo(t),
                  (e = fu)
                    ? null !== (e = null !== (e = Pf(e, hu)) && "&" === e.data ? e : null) &&
                      ((t.memoizedState = {
                        dehydrated: e,
                        treeContext: null !== nu ? { id: ru, overflow: uu } : null,
                        retryLane: 536870912,
                        hydrationErrors: null,
                      }),
                      ((n = qr(e)).return = t),
                      (t.child = n),
                      (cu = t),
                      (fu = null))
                    : (e = null),
                  null === e)
                )
                  throw gu(t);
                return ((t.lanes = 536870912), null);
              }
              return Wa(t, r);
            }
            var i = e.memoizedState;
            if (null !== i) {
              var a = i.dehydrated;
              if ((Mo(t), o))
                if (256 & t.flags) ((t.flags &= -257), (t = $a(e, t, n)));
                else {
                  if (null === t.memoizedState) throw Error(u(558));
                  ((t.child = e.child), (t.flags |= 128), (t = null));
                }
              else if ((Na || Bu(e, t, n, !1), (o = 0 !== (n & e.childLanes)), Na || o)) {
                if (null !== (r = ml) && 0 !== (a = je(r, n)) && a !== i.retryLane)
                  throw ((i.retryLane = a), Nr(e, a), Kl(r, e, a), Ta);
                (ac(), (t = $a(e, t, n)));
              } else
                ((e = i.treeContext),
                  (fu = Rf(a.nextSibling)),
                  (cu = t),
                  (du = !0),
                  (pu = null),
                  (hu = !1),
                  null !== e && lu(t, e),
                  ((t = Wa(t, r)).flags |= 4096));
              return t;
            }
            return (
              ((e = Ir(e.child, { mode: r.mode, children: r.children })).ref = t.ref),
              (t.child = e),
              (e.return = t),
              e
            );
          })(e, t, n);
        case 22:
          return za(e, t, n, t.pendingProps);
        case 24:
          return (
            Pu(t),
            (r = Tu(zu)),
            null === e
              ? (null === (o = Ku()) &&
                  ((o = ml),
                  (i = Uu()),
                  (o.pooledCache = i),
                  i.refCount++,
                  null !== i && (o.pooledCacheLanes |= n),
                  (o = i)),
                (t.memoizedState = { parent: r, cache: o }),
                bo(t),
                Su(0, zu, o))
              : (0 !== (e.lanes & n) && (yo(e, t), So(t, null, null, n), Fo()),
                (o = e.memoizedState),
                (i = t.memoizedState),
                o.parent !== r
                  ? ((o = { parent: r, cache: r }),
                    (t.memoizedState = o),
                    0 === t.lanes && (t.memoizedState = t.updateQueue.baseState = o),
                    Su(0, zu, r))
                  : ((r = i.cache), Su(0, zu, r), r !== o.cache && xu(t, [zu], n, !0))),
            Ra(e, t, t.pendingProps.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(u(156, t.tag));
    }
    function ss(e) {
      e.flags |= 4;
    }
    function ls(e, t, n, r, u) {
      if (((t = !!(32 & e.mode)) && (t = !1), t)) {
        if (((e.flags |= 16777216), (335544128 & u) === u))
          if (e.stateNode.complete) e.flags |= 8192;
          else {
            if (!uc()) throw ((oo = to), Ju);
            e.flags |= 8192;
          }
      } else e.flags &= -16777217;
    }
    function cs(e, t) {
      if ("stylesheet" !== t.type || 4 & t.state.loading) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !id(t))) {
        if (!uc()) throw ((oo = to), Ju);
        e.flags |= 8192;
      }
    }
    function fs(e, t) {
      (null !== t && (e.flags |= 4),
        16384 & e.flags && ((t = 22 !== e.tag ? Oe() : 536870912), (e.lanes |= t), (xl |= t)));
    }
    function ds(e, t) {
      if (!du)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var n = null; null !== t;) (null !== t.alternate && (n = t), (t = t.sibling));
            null === n ? (e.tail = null) : (n.sibling = null);
            break;
          case "collapsed":
            n = e.tail;
            for (var r = null; null !== n;) (null !== n.alternate && (r = n), (n = n.sibling));
            null === r
              ? t || null === e.tail
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function ps(e) {
      var t = null !== e.alternate && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var u = e.child; null !== u;)
          ((n |= u.lanes | u.childLanes),
            (r |= 65011712 & u.subtreeFlags),
            (r |= 65011712 & u.flags),
            (u.return = e),
            (u = u.sibling));
      else
        for (u = e.child; null !== u;)
          ((n |= u.lanes | u.childLanes),
            (r |= u.subtreeFlags),
            (r |= u.flags),
            (u.return = e),
            (u = u.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function hs(e, t, n) {
      var r = t.pendingProps;
      switch ((su(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
        case 1:
          return (ps(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            null !== e && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            ku(zu),
            Q(),
            n.pendingContext && ((n.context = n.pendingContext), (n.pendingContext = null)),
            (null !== e && null !== e.child) ||
              (yu(t)
                ? ss(t)
                : null === e ||
                  (e.memoizedState.isDehydrated && !(256 & t.flags)) ||
                  ((t.flags |= 1024), _u())),
            ps(t),
            null
          );
        case 26:
          var o = t.type,
            i = t.memoizedState;
          return (
            null === e
              ? (ss(t), null !== i ? (ps(t), cs(t, i)) : (ps(t), ls(t, o, 0, 0, n)))
              : i
                ? i !== e.memoizedState
                  ? (ss(t), ps(t), cs(t, i))
                  : (ps(t), (t.flags &= -16777217))
                : ((e = e.memoizedProps) !== r && ss(t), ps(t), ls(t, o, 0, 0, n)),
            null
          );
        case 27:
          if ((K(t), (n = V.current), (o = t.type), null !== e && null != t.stateNode))
            e.memoizedProps !== r && ss(t);
          else {
            if (!r) {
              if (null === t.stateNode) throw Error(u(166));
              return (ps(t), null);
            }
            ((e = W.current), yu(t) ? vu(t) : ((e = zf(o, r, n)), (t.stateNode = e), ss(t)));
          }
          return (ps(t), null);
        case 5:
          if ((K(t), (o = t.type), null !== e && null != t.stateNode))
            e.memoizedProps !== r && ss(t);
          else {
            if (!r) {
              if (null === t.stateNode) throw Error(u(166));
              return (ps(t), null);
            }
            if (((i = W.current), yu(t))) vu(t);
            else {
              var a = bf(V.current);
              switch (i) {
                case 1:
                  i = a.createElementNS("http://www.w3.org/2000/svg", o);
                  break;
                case 2:
                  i = a.createElementNS("http://www.w3.org/1998/Math/MathML", o);
                  break;
                default:
                  switch (o) {
                    case "svg":
                      i = a.createElementNS("http://www.w3.org/2000/svg", o);
                      break;
                    case "math":
                      i = a.createElementNS("http://www.w3.org/1998/Math/MathML", o);
                      break;
                    case "script":
                      (((i = a.createElement("div")).innerHTML = "<script><\/script>"),
                        (i = i.removeChild(i.firstChild)));
                      break;
                    case "select":
                      ((i =
                        "string" == typeof r.is
                          ? a.createElement("select", { is: r.is })
                          : a.createElement("select")),
                        r.multiple ? (i.multiple = !0) : r.size && (i.size = r.size));
                      break;
                    default:
                      i =
                        "string" == typeof r.is
                          ? a.createElement(o, { is: r.is })
                          : a.createElement(o);
                  }
              }
              ((i[We] = t), (i[$e] = r));
              e: for (a = t.child; null !== a;) {
                if (5 === a.tag || 6 === a.tag) i.appendChild(a.stateNode);
                else if (4 !== a.tag && 27 !== a.tag && null !== a.child) {
                  ((a.child.return = a), (a = a.child));
                  continue;
                }
                if (a === t) break e;
                for (; null === a.sibling;) {
                  if (null === a.return || a.return === t) break e;
                  a = a.return;
                }
                ((a.sibling.return = a.return), (a = a.sibling));
              }
              t.stateNode = i;
              e: switch ((hf(i, o, r), o)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
              r && ss(t);
            }
          }
          return (ps(t), ls(t, t.type, null === e || e.memoizedProps, t.pendingProps, n), null);
        case 6:
          if (e && null != t.stateNode) e.memoizedProps !== r && ss(t);
          else {
            if ("string" != typeof r && null === t.stateNode) throw Error(u(166));
            if (((e = V.current), yu(t))) {
              if (((e = t.stateNode), (n = t.memoizedProps), (r = null), null !== (o = cu)))
                switch (o.tag) {
                  case 27:
                  case 5:
                    r = o.memoizedProps;
                }
              ((e[We] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (null !== r && !0 === r.suppressHydrationWarning) ||
                  ff(e.nodeValue, n)
                )) || gu(t, !0));
            } else (((e = bf(e).createTextNode(r))[We] = t), (t.stateNode = e));
          }
          return (ps(t), null);
        case 31:
          if (((n = t.memoizedState), null === e || null !== e.memoizedState)) {
            if (((r = yu(t)), null !== n)) {
              if (null === e) {
                if (!r) throw Error(u(318));
                if (!(e = null !== (e = t.memoizedState) ? e.dehydrated : null))
                  throw Error(u(557));
                e[We] = t;
              } else (wu(), !(128 & t.flags) && (t.memoizedState = null), (t.flags |= 4));
              (ps(t), (e = !1));
            } else
              ((n = _u()),
                null !== e && null !== e.memoizedState && (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return 256 & t.flags ? (Uo(t), t) : (Uo(t), null);
            if (128 & t.flags) throw Error(u(558));
          }
          return (ps(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            null === e || (null !== e.memoizedState && null !== e.memoizedState.dehydrated))
          ) {
            if (((o = yu(t)), null !== r && null !== r.dehydrated)) {
              if (null === e) {
                if (!o) throw Error(u(318));
                if (!(o = null !== (o = t.memoizedState) ? o.dehydrated : null))
                  throw Error(u(317));
                o[We] = t;
              } else (wu(), !(128 & t.flags) && (t.memoizedState = null), (t.flags |= 4));
              (ps(t), (o = !1));
            } else
              ((o = _u()),
                null !== e && null !== e.memoizedState && (e.memoizedState.hydrationErrors = o),
                (o = !0));
            if (!o) return 256 & t.flags ? (Uo(t), t) : (Uo(t), null);
          }
          return (
            Uo(t),
            128 & t.flags
              ? ((t.lanes = n), t)
              : ((n = null !== r),
                (e = null !== e && null !== e.memoizedState),
                n &&
                  ((o = null),
                  null !== (r = t.child).alternate &&
                    null !== r.alternate.memoizedState &&
                    null !== r.alternate.memoizedState.cachePool &&
                    (o = r.alternate.memoizedState.cachePool.pool),
                  (i = null),
                  null !== r.memoizedState &&
                    null !== r.memoizedState.cachePool &&
                    (i = r.memoizedState.cachePool.pool),
                  i !== o && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                fs(t, t.updateQueue),
                ps(t),
                null)
          );
        case 4:
          return (Q(), null === e && ef(t.stateNode.containerInfo), ps(t), null);
        case 10:
          return (ku(t.type), ps(t), null);
        case 19:
          if ((L(Io), null === (r = t.memoizedState))) return (ps(t), null);
          if (((o = !!(128 & t.flags)), null === (i = r.rendering)))
            if (o) ds(r, !1);
            else {
              if (0 !== Cl || (null !== e && 128 & e.flags))
                for (e = t.child; null !== e;) {
                  if (null !== (i = Wo(e))) {
                    for (
                      t.flags |= 128,
                        ds(r, !1),
                        e = i.updateQueue,
                        t.updateQueue = e,
                        fs(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      null !== n;
                    )
                      (Wr(n, e), (n = n.sibling));
                    return (z(Io, (1 & Io.current) | 2), du && ou(t, r.treeForkCount), t.child);
                  }
                  e = e.sibling;
                }
              null !== r.tail &&
                le() > Rl &&
                ((t.flags |= 128), (o = !0), ds(r, !1), (t.lanes = 4194304));
            }
          else {
            if (!o)
              if (null !== (e = Wo(i))) {
                if (
                  ((t.flags |= 128),
                  (o = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  fs(t, e),
                  ds(r, !0),
                  null === r.tail && "hidden" === r.tailMode && !i.alternate && !du)
                )
                  return (ps(t), null);
              } else
                2 * le() - r.renderingStartTime > Rl &&
                  536870912 !== n &&
                  ((t.flags |= 128), (o = !0), ds(r, !1), (t.lanes = 4194304));
            r.isBackwards
              ? ((i.sibling = t.child), (t.child = i))
              : (null !== (e = r.last) ? (e.sibling = i) : (t.child = i), (r.last = i));
          }
          return null !== r.tail
            ? ((e = r.tail),
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = le()),
              (e.sibling = null),
              (n = Io.current),
              z(Io, o ? (1 & n) | 2 : 1 & n),
              du && ou(t, r.treeForkCount),
              e)
            : (ps(t), null);
        case 22:
        case 23:
          return (
            Uo(t),
            To(),
            (r = null !== t.memoizedState),
            null !== e
              ? (null !== e.memoizedState) !== r && (t.flags |= 8192)
              : r && (t.flags |= 8192),
            r
              ? !!(536870912 & n) &&
                !(128 & t.flags) &&
                (ps(t), 6 & t.subtreeFlags && (t.flags |= 8192))
              : ps(t),
            null !== (n = t.updateQueue) && fs(t, n.retryQueue),
            (n = null),
            null !== e &&
              null !== e.memoizedState &&
              null !== e.memoizedState.cachePool &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            null !== t.memoizedState &&
              null !== t.memoizedState.cachePool &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            null !== e && L(Gu),
            null
          );
        case 24:
          return (
            (n = null),
            null !== e && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            ku(zu),
            ps(t),
            null
          );
        case 25:
        case 30:
          return null;
      }
      throw Error(u(156, t.tag));
    }
    function ms(e, t) {
      switch ((su(t), t.tag)) {
        case 1:
          return 65536 & (e = t.flags) ? ((t.flags = (-65537 & e) | 128), t) : null;
        case 3:
          return (
            ku(zu),
            Q(),
            65536 & (e = t.flags) && !(128 & e) ? ((t.flags = (-65537 & e) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (K(t), null);
        case 31:
          if (null !== t.memoizedState) {
            if ((Uo(t), null === t.alternate)) throw Error(u(340));
            wu();
          }
          return 65536 & (e = t.flags) ? ((t.flags = (-65537 & e) | 128), t) : null;
        case 13:
          if ((Uo(t), null !== (e = t.memoizedState) && null !== e.dehydrated)) {
            if (null === t.alternate) throw Error(u(340));
            wu();
          }
          return 65536 & (e = t.flags) ? ((t.flags = (-65537 & e) | 128), t) : null;
        case 19:
          return (L(Io), null);
        case 4:
          return (Q(), null);
        case 10:
          return (ku(t.type), null);
        case 22:
        case 23:
          return (
            Uo(t),
            To(),
            null !== e && L(Gu),
            65536 & (e = t.flags) ? ((t.flags = (-65537 & e) | 128), t) : null
          );
        case 24:
          return (ku(zu), null);
        default:
          return null;
      }
    }
    function gs(e, t) {
      switch ((su(t), t.tag)) {
        case 3:
          (ku(zu), Q());
          break;
        case 26:
        case 27:
        case 5:
          K(t);
          break;
        case 4:
          Q();
          break;
        case 31:
          null !== t.memoizedState && Uo(t);
          break;
        case 13:
          Uo(t);
          break;
        case 19:
          L(Io);
          break;
        case 10:
          ku(t.type);
          break;
        case 22:
        case 23:
          (Uo(t), To(), null !== e && L(Gu));
          break;
        case 24:
          ku(zu);
      }
    }
    function vs(e, t) {
      try {
        var n = t.updateQueue,
          r = null !== n ? n.lastEffect : null;
        if (null !== r) {
          var u = r.next;
          n = u;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var o = n.create,
                i = n.inst;
              ((r = o()), (i.destroy = r));
            }
            n = n.next;
          } while (n !== u);
        }
      } catch (a) {
        Cc(t, t.return, a);
      }
    }
    function bs(e, t, n) {
      try {
        var r = t.updateQueue,
          u = null !== r ? r.lastEffect : null;
        if (null !== u) {
          var o = u.next;
          r = o;
          do {
            if ((r.tag & e) === e) {
              var i = r.inst,
                a = i.destroy;
              if (void 0 !== a) {
                ((i.destroy = void 0), (u = t));
                var s = n,
                  l = a;
                try {
                  l();
                } catch (c) {
                  Cc(u, s, c);
                }
              }
            }
            r = r.next;
          } while (r !== o);
        }
      } catch (c) {
        Cc(t, t.return, c);
      }
    }
    function ys(e) {
      var t = e.updateQueue;
      if (null !== t) {
        var n = e.stateNode;
        try {
          Do(t, n);
        } catch (r) {
          Cc(e, e.return, r);
        }
      }
    }
    function ws(e, t, n) {
      ((n.props = Ca(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (r) {
        Cc(e, t, r);
      }
    }
    function _s(e, t) {
      try {
        var n = e.ref;
        if (null !== n) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          "function" == typeof n ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (u) {
        Cc(e, t, u);
      }
    }
    function Es(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (null !== n)
        if ("function" == typeof r)
          try {
            r();
          } catch (u) {
            Cc(e, t, u);
          } finally {
            ((e.refCleanup = null), null != (e = e.alternate) && (e.refCleanup = null));
          }
        else if ("function" == typeof n)
          try {
            n(null);
          } catch (o) {
            Cc(e, t, o);
          }
        else n.current = null;
    }
    function As(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            n.autoFocus && r.focus();
            break e;
          case "img":
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (u) {
        Cc(e, e.return, u);
      }
    }
    function Cs(e, t, n) {
      try {
        var r = e.stateNode;
        (!(function (e, t, n, r) {
          switch (t) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
              break;
            case "input":
              var o = null,
                i = null,
                a = null,
                s = null,
                l = null,
                c = null,
                f = null;
              for (h in n) {
                var d = n[h];
                if (n.hasOwnProperty(h) && null != d)
                  switch (h) {
                    case "checked":
                    case "value":
                      break;
                    case "defaultValue":
                      l = d;
                    default:
                      r.hasOwnProperty(h) || df(e, t, h, null, r, d);
                  }
              }
              for (var p in r) {
                var h = r[p];
                if (((d = n[p]), r.hasOwnProperty(p) && (null != h || null != d)))
                  switch (p) {
                    case "type":
                      i = h;
                      break;
                    case "name":
                      o = h;
                      break;
                    case "checked":
                      c = h;
                      break;
                    case "defaultChecked":
                      f = h;
                      break;
                    case "value":
                      a = h;
                      break;
                    case "defaultValue":
                      s = h;
                      break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                      if (null != h) throw Error(u(137, t));
                      break;
                    default:
                      h !== d && df(e, t, p, h, r, d);
                  }
              }
              return void yt(e, a, s, l, c, f, i, o);
            case "select":
              for (i in ((h = a = s = p = null), n))
                if (((l = n[i]), n.hasOwnProperty(i) && null != l))
                  switch (i) {
                    case "value":
                      break;
                    case "multiple":
                      h = l;
                    default:
                      r.hasOwnProperty(i) || df(e, t, i, null, r, l);
                  }
              for (o in r)
                if (((i = r[o]), (l = n[o]), r.hasOwnProperty(o) && (null != i || null != l)))
                  switch (o) {
                    case "value":
                      p = i;
                      break;
                    case "defaultValue":
                      s = i;
                      break;
                    case "multiple":
                      a = i;
                    default:
                      i !== l && df(e, t, o, i, r, l);
                  }
              return (
                (t = s),
                (n = a),
                (r = h),
                void (null != p
                  ? Et(e, !!n, p, !1)
                  : !!r != !!n && (null != t ? Et(e, !!n, t, !0) : Et(e, !!n, n ? [] : "", !1)))
              );
            case "textarea":
              for (s in ((h = p = null), n))
                if (((o = n[s]), n.hasOwnProperty(s) && null != o && !r.hasOwnProperty(s)))
                  switch (s) {
                    case "value":
                    case "children":
                      break;
                    default:
                      df(e, t, s, null, r, o);
                  }
              for (a in r)
                if (((o = r[a]), (i = n[a]), r.hasOwnProperty(a) && (null != o || null != i)))
                  switch (a) {
                    case "value":
                      p = o;
                      break;
                    case "defaultValue":
                      h = o;
                      break;
                    case "children":
                      break;
                    case "dangerouslySetInnerHTML":
                      if (null != o) throw Error(u(91));
                      break;
                    default:
                      o !== i && df(e, t, a, o, r, i);
                  }
              return void At(e, p, h);
            case "option":
              for (var m in n)
                if (((p = n[m]), n.hasOwnProperty(m) && null != p && !r.hasOwnProperty(m)))
                  if ("selected" === m) e.selected = !1;
                  else df(e, t, m, null, r, p);
              for (l in r)
                if (
                  ((p = r[l]),
                  (h = n[l]),
                  r.hasOwnProperty(l) && p !== h && (null != p || null != h))
                )
                  if ("selected" === l)
                    e.selected = p && "function" != typeof p && "symbol" != typeof p;
                  else df(e, t, l, p, r, h);
              return;
            case "img":
            case "link":
            case "area":
            case "base":
            case "br":
            case "col":
            case "embed":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "source":
            case "track":
            case "wbr":
            case "menuitem":
              for (var g in n)
                ((p = n[g]),
                  n.hasOwnProperty(g) &&
                    null != p &&
                    !r.hasOwnProperty(g) &&
                    df(e, t, g, null, r, p));
              for (c in r)
                if (
                  ((p = r[c]),
                  (h = n[c]),
                  r.hasOwnProperty(c) && p !== h && (null != p || null != h))
                )
                  switch (c) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                      if (null != p) throw Error(u(137, t));
                      break;
                    default:
                      df(e, t, c, p, r, h);
                  }
              return;
            default:
              if (xt(t)) {
                for (var v in n)
                  ((p = n[v]),
                    n.hasOwnProperty(v) &&
                      void 0 !== p &&
                      !r.hasOwnProperty(v) &&
                      pf(e, t, v, void 0, r, p));
                for (f in r)
                  ((p = r[f]),
                    (h = n[f]),
                    !r.hasOwnProperty(f) ||
                      p === h ||
                      (void 0 === p && void 0 === h) ||
                      pf(e, t, f, p, r, h));
                return;
              }
          }
          for (var b in n)
            ((p = n[b]),
              n.hasOwnProperty(b) && null != p && !r.hasOwnProperty(b) && df(e, t, b, null, r, p));
          for (d in r)
            ((p = r[d]),
              (h = n[d]),
              !r.hasOwnProperty(d) || p === h || (null == p && null == h) || df(e, t, d, p, r, h));
        })(r, e.type, n, t),
          (r[$e] = t));
      } catch (o) {
        Cc(e, e.return, o);
      }
    }
    function Fs(e) {
      return (
        5 === e.tag || 3 === e.tag || 26 === e.tag || (27 === e.tag && Df(e.type)) || 4 === e.tag
      );
    }
    function Ss(e) {
      e: for (;;) {
        for (; null === e.sibling;) {
          if (null === e.return || Fs(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          5 !== e.tag && 6 !== e.tag && 18 !== e.tag;
        ) {
          if (27 === e.tag && Df(e.type)) continue e;
          if (2 & e.flags) continue e;
          if (null === e.child || 4 === e.tag) continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(2 & e.flags)) return e.stateNode;
      }
    }
    function ks(e, t, n) {
      var r = e.tag;
      if (5 === r || 6 === r)
        ((e = e.stateNode),
          t
            ? (9 === n.nodeType
                ? n.body
                : "HTML" === n.nodeName
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(e, t)
            : ((t =
                9 === n.nodeType
                  ? n.body
                  : "HTML" === n.nodeName
                    ? n.ownerDocument.body
                    : n).appendChild(e),
              null != (n = n._reactRootContainer) || null !== t.onclick || (t.onclick = Tt)));
      else if (
        4 !== r &&
        (27 === r && Df(e.type) && ((n = e.stateNode), (t = null)), null !== (e = e.child))
      )
        for (ks(e, t, n), e = e.sibling; null !== e;) (ks(e, t, n), (e = e.sibling));
    }
    function Ds(e, t, n) {
      var r = e.tag;
      if (5 === r || 6 === r) ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
      else if (4 !== r && (27 === r && Df(e.type) && (n = e.stateNode), null !== (e = e.child)))
        for (Ds(e, t, n), e = e.sibling; null !== e;) (Ds(e, t, n), (e = e.sibling));
    }
    function xs(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, u = t.attributes; u.length;) t.removeAttributeNode(u[0]);
        (hf(t, r, n), (t[We] = e), (t[$e] = n));
      } catch (o) {
        Cc(e, e.return, o);
      }
    }
    var Bs = !1,
      Os = !1,
      Ps = !1,
      Ts = "function" == typeof WeakSet ? WeakSet : Set,
      Ns = null;
    function Rs(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Ks(e, n), 4 & r && vs(5, n));
          break;
        case 1:
          if ((Ks(e, n), 4 & r))
            if (((e = n.stateNode), null === t))
              try {
                e.componentDidMount();
              } catch (i) {
                Cc(n, n.return, i);
              }
            else {
              var u = Ca(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(u, t, e.__reactInternalSnapshotBeforeUpdate);
              } catch (a) {
                Cc(n, n.return, a);
              }
            }
          (64 & r && ys(n), 512 & r && _s(n, n.return));
          break;
        case 3:
          if ((Ks(e, n), 64 & r && null !== (e = n.updateQueue))) {
            if (((t = null), null !== n.child))
              switch (n.child.tag) {
                case 27:
                case 5:
                case 1:
                  t = n.child.stateNode;
              }
            try {
              Do(e, t);
            } catch (i) {
              Cc(n, n.return, i);
            }
          }
          break;
        case 27:
          null === t && 4 & r && xs(n);
        case 26:
        case 5:
          (Ks(e, n), null === t && 4 & r && As(n), 512 & r && _s(n, n.return));
          break;
        case 12:
          Ks(e, n);
          break;
        case 31:
          (Ks(e, n), 4 & r && Is(e, n));
          break;
        case 13:
          (Ks(e, n),
            4 & r && Ws(e, n),
            64 & r &&
              null !== (e = n.memoizedState) &&
              null !== (e = e.dehydrated) &&
              (function (e, t) {
                var n = e.ownerDocument;
                if ("$~" === e.data) e._reactRetry = t;
                else if ("$?" !== e.data || "loading" !== n.readyState) t();
                else {
                  var r = function () {
                    (t(), n.removeEventListener("DOMContentLoaded", r));
                  };
                  (n.addEventListener("DOMContentLoaded", r), (e._reactRetry = r));
                }
              })(e, (n = Dc.bind(null, n))));
          break;
        case 22:
          if (!(r = null !== n.memoizedState || Bs)) {
            ((t = (null !== t && null !== t.memoizedState) || Os), (u = Bs));
            var o = Os;
            ((Bs = r),
              (Os = t) && !o ? Ys(e, n, !!(8772 & n.subtreeFlags)) : Ks(e, n),
              (Bs = u),
              (Os = o));
          }
          break;
        case 30:
          break;
        default:
          Ks(e, n);
      }
    }
    function js(e) {
      var t = e.alternate;
      (null !== t && ((e.alternate = null), js(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        5 === e.tag && null !== (t = e.stateNode) && Xe(t),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var Ms = null,
      Ls = !1;
    function zs(e, t, n) {
      for (n = n.child; null !== n;) (Us(e, t, n), (n = n.sibling));
    }
    function Us(e, t, n) {
      if (ye && "function" == typeof ye.onCommitFiberUnmount)
        try {
          ye.onCommitFiberUnmount(be, n);
        } catch (o) {}
      switch (n.tag) {
        case 26:
          (Os || Es(n, t),
            zs(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode && (n = n.stateNode).parentNode.removeChild(n));
          break;
        case 27:
          Os || Es(n, t);
          var r = Ms,
            u = Ls;
          (Df(n.type) && ((Ms = n.stateNode), (Ls = !1)),
            zs(e, t, n),
            Uf(n.stateNode),
            (Ms = r),
            (Ls = u));
          break;
        case 5:
          Os || Es(n, t);
        case 6:
          if (((r = Ms), (u = Ls), (Ms = null), zs(e, t, n), (Ls = u), null !== (Ms = r)))
            if (Ls)
              try {
                (9 === Ms.nodeType
                  ? Ms.body
                  : "HTML" === Ms.nodeName
                    ? Ms.ownerDocument.body
                    : Ms
                ).removeChild(n.stateNode);
              } catch (i) {
                Cc(n, t, i);
              }
            else
              try {
                Ms.removeChild(n.stateNode);
              } catch (i) {
                Cc(n, t, i);
              }
          break;
        case 18:
          null !== Ms &&
            (Ls
              ? (xf(
                  9 === (e = Ms).nodeType
                    ? e.body
                    : "HTML" === e.nodeName
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                qd(e))
              : xf(Ms, n.stateNode));
          break;
        case 4:
          ((r = Ms),
            (u = Ls),
            (Ms = n.stateNode.containerInfo),
            (Ls = !0),
            zs(e, t, n),
            (Ms = r),
            (Ls = u));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (bs(2, n, t), Os || bs(4, n, t), zs(e, t, n));
          break;
        case 1:
          (Os ||
            (Es(n, t), "function" == typeof (r = n.stateNode).componentWillUnmount && ws(n, t, r)),
            zs(e, t, n));
          break;
        case 21:
          zs(e, t, n);
          break;
        case 22:
          ((Os = (r = Os) || null !== n.memoizedState), zs(e, t, n), (Os = r));
          break;
        default:
          zs(e, t, n);
      }
    }
    function Is(e, t) {
      if (
        null === t.memoizedState &&
        null !== (e = t.alternate) &&
        null !== (e = e.memoizedState)
      ) {
        e = e.dehydrated;
        try {
          qd(e);
        } catch (n) {
          Cc(t, t.return, n);
        }
      }
    }
    function Ws(e, t) {
      if (
        null === t.memoizedState &&
        null !== (e = t.alternate) &&
        null !== (e = e.memoizedState) &&
        null !== (e = e.dehydrated)
      )
        try {
          qd(e);
        } catch (n) {
          Cc(t, t.return, n);
        }
    }
    function $s(e, t) {
      var n = (function (e) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            var t = e.stateNode;
            return (null === t && (t = e.stateNode = new Ts()), t);
          case 22:
            return (
              null === (t = (e = e.stateNode)._retryCache) && (t = e._retryCache = new Ts()),
              t
            );
          default:
            throw Error(u(435, e.tag));
        }
      })(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = xc.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function Vs(e, t) {
      var n = t.deletions;
      if (null !== n)
        for (var r = 0; r < n.length; r++) {
          var o = n[r],
            i = e,
            a = t,
            s = a;
          e: for (; null !== s;) {
            switch (s.tag) {
              case 27:
                if (Df(s.type)) {
                  ((Ms = s.stateNode), (Ls = !1));
                  break e;
                }
                break;
              case 5:
                ((Ms = s.stateNode), (Ls = !1));
                break e;
              case 3:
              case 4:
                ((Ms = s.stateNode.containerInfo), (Ls = !0));
                break e;
            }
            s = s.return;
          }
          if (null === Ms) throw Error(u(160));
          (Us(i, a, o),
            (Ms = null),
            (Ls = !1),
            null !== (i = o.alternate) && (i.return = null),
            (o.return = null));
        }
      if (13886 & t.subtreeFlags) for (t = t.child; null !== t;) (qs(t, e), (t = t.sibling));
    }
    var Hs = null;
    function qs(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Vs(t, e), Qs(e), 4 & r && (bs(3, e, e.return), vs(3, e), bs(5, e, e.return)));
          break;
        case 1:
          (Vs(t, e),
            Qs(e),
            512 & r && (Os || null === n || Es(n, n.return)),
            64 & r &&
              Bs &&
              null !== (e = e.updateQueue) &&
              null !== (r = e.callbacks) &&
              ((n = e.shared.hiddenCallbacks),
              (e.shared.hiddenCallbacks = null === n ? r : n.concat(r))));
          break;
        case 26:
          var o = Hs;
          if ((Vs(t, e), Qs(e), 512 & r && (Os || null === n || Es(n, n.return)), 4 & r)) {
            var i = null !== n ? n.memoizedState : null;
            if (((r = e.memoizedState), null === n))
              if (null === r)
                if (null === e.stateNode) {
                  e: {
                    ((r = e.type), (n = e.memoizedProps), (o = o.ownerDocument || o));
                    t: switch (r) {
                      case "title":
                        ((!(i = o.getElementsByTagName("title")[0]) ||
                          i[Ke] ||
                          i[We] ||
                          "http://www.w3.org/2000/svg" === i.namespaceURI ||
                          i.hasAttribute("itemprop")) &&
                          ((i = o.createElement(r)),
                          o.head.insertBefore(i, o.querySelector("head > title"))),
                          hf(i, r, n),
                          (i[We] = e),
                          tt(i),
                          (r = i));
                        break e;
                      case "link":
                        var a = ud("link", "href", o).get(r + (n.href || ""));
                        if (a)
                          for (var s = 0; s < a.length; s++)
                            if (
                              (i = a[s]).getAttribute("href") ===
                                (null == n.href || "" === n.href ? null : n.href) &&
                              i.getAttribute("rel") === (null == n.rel ? null : n.rel) &&
                              i.getAttribute("title") === (null == n.title ? null : n.title) &&
                              i.getAttribute("crossorigin") ===
                                (null == n.crossOrigin ? null : n.crossOrigin)
                            ) {
                              a.splice(s, 1);
                              break t;
                            }
                        (hf((i = o.createElement(r)), r, n), o.head.appendChild(i));
                        break;
                      case "meta":
                        if ((a = ud("meta", "content", o).get(r + (n.content || ""))))
                          for (s = 0; s < a.length; s++)
                            if (
                              (i = a[s]).getAttribute("content") ===
                                (null == n.content ? null : "" + n.content) &&
                              i.getAttribute("name") === (null == n.name ? null : n.name) &&
                              i.getAttribute("property") ===
                                (null == n.property ? null : n.property) &&
                              i.getAttribute("http-equiv") ===
                                (null == n.httpEquiv ? null : n.httpEquiv) &&
                              i.getAttribute("charset") === (null == n.charSet ? null : n.charSet)
                            ) {
                              a.splice(s, 1);
                              break t;
                            }
                        (hf((i = o.createElement(r)), r, n), o.head.appendChild(i));
                        break;
                      default:
                        throw Error(u(468, r));
                    }
                    ((i[We] = e), tt(i), (r = i));
                  }
                  e.stateNode = r;
                } else od(o, e.type, e.stateNode);
              else e.stateNode = Jf(o, r, e.memoizedProps);
            else
              i !== r
                ? (null === i
                    ? null !== n.stateNode && (n = n.stateNode).parentNode.removeChild(n)
                    : i.count--,
                  null === r ? od(o, e.type, e.stateNode) : Jf(o, r, e.memoizedProps))
                : null === r && null !== e.stateNode && Cs(e, e.memoizedProps, n.memoizedProps);
          }
          break;
        case 27:
          (Vs(t, e),
            Qs(e),
            512 & r && (Os || null === n || Es(n, n.return)),
            null !== n && 4 & r && Cs(e, e.memoizedProps, n.memoizedProps));
          break;
        case 5:
          if ((Vs(t, e), Qs(e), 512 & r && (Os || null === n || Es(n, n.return)), 32 & e.flags)) {
            o = e.stateNode;
            try {
              Ft(o, "");
            } catch (m) {
              Cc(e, e.return, m);
            }
          }
          (4 & r &&
            null != e.stateNode &&
            Cs(e, (o = e.memoizedProps), null !== n ? n.memoizedProps : o),
            1024 & r && (Ps = !0));
          break;
        case 6:
          if ((Vs(t, e), Qs(e), 4 & r)) {
            if (null === e.stateNode) throw Error(u(162));
            ((r = e.memoizedProps), (n = e.stateNode));
            try {
              n.nodeValue = r;
            } catch (m) {
              Cc(e, e.return, m);
            }
          }
          break;
        case 3:
          if (
            ((rd = null),
            (o = Hs),
            (Hs = $f(t.containerInfo)),
            Vs(t, e),
            (Hs = o),
            Qs(e),
            4 & r && null !== n && n.memoizedState.isDehydrated)
          )
            try {
              qd(t.containerInfo);
            } catch (m) {
              Cc(e, e.return, m);
            }
          Ps && ((Ps = !1), Gs(e));
          break;
        case 4:
          ((r = Hs), (Hs = $f(e.stateNode.containerInfo)), Vs(t, e), Qs(e), (Hs = r));
          break;
        case 12:
        default:
          (Vs(t, e), Qs(e));
          break;
        case 31:
        case 19:
          (Vs(t, e),
            Qs(e),
            4 & r && null !== (r = e.updateQueue) && ((e.updateQueue = null), $s(e, r)));
          break;
        case 13:
          (Vs(t, e),
            Qs(e),
            8192 & e.child.flags &&
              (null !== e.memoizedState) != (null !== n && null !== n.memoizedState) &&
              (Tl = le()),
            4 & r && null !== (r = e.updateQueue) && ((e.updateQueue = null), $s(e, r)));
          break;
        case 22:
          o = null !== e.memoizedState;
          var l = null !== n && null !== n.memoizedState,
            c = Bs,
            f = Os;
          if (((Bs = c || o), (Os = f || l), Vs(t, e), (Os = f), (Bs = c), Qs(e), 8192 & r))
            e: for (
              t = e.stateNode,
                t._visibility = o ? -2 & t._visibility : 1 | t._visibility,
                o && (null === n || l || Bs || Os || Xs(e)),
                n = null,
                t = e;
              ;
            ) {
              if (5 === t.tag || 26 === t.tag) {
                if (null === n) {
                  l = n = t;
                  try {
                    if (((i = l.stateNode), o))
                      "function" == typeof (a = i.style).setProperty
                        ? a.setProperty("display", "none", "important")
                        : (a.display = "none");
                    else {
                      s = l.stateNode;
                      var d = l.memoizedProps.style,
                        p = null != d && d.hasOwnProperty("display") ? d.display : null;
                      s.style.display = null == p || "boolean" == typeof p ? "" : ("" + p).trim();
                    }
                  } catch (m) {
                    Cc(l, l.return, m);
                  }
                }
              } else if (6 === t.tag) {
                if (null === n) {
                  l = t;
                  try {
                    l.stateNode.nodeValue = o ? "" : l.memoizedProps;
                  } catch (m) {
                    Cc(l, l.return, m);
                  }
                }
              } else if (18 === t.tag) {
                if (null === n) {
                  l = t;
                  try {
                    var h = l.stateNode;
                    o ? Bf(h, !0) : Bf(l.stateNode, !1);
                  } catch (m) {
                    Cc(l, l.return, m);
                  }
                }
              } else if (
                ((22 !== t.tag && 23 !== t.tag) || null === t.memoizedState || t === e) &&
                null !== t.child
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === e) break e;
              for (; null === t.sibling;) {
                if (null === t.return || t.return === e) break e;
                (n === t && (n = null), (t = t.return));
              }
              (n === t && (n = null), (t.sibling.return = t.return), (t = t.sibling));
            }
          4 & r &&
            null !== (r = e.updateQueue) &&
            null !== (n = r.retryQueue) &&
            ((r.retryQueue = null), $s(e, n));
        case 30:
        case 21:
      }
    }
    function Qs(e) {
      var t = e.flags;
      if (2 & t) {
        try {
          for (var n, r = e.return; null !== r;) {
            if (Fs(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          if (null == n) throw Error(u(160));
          switch (n.tag) {
            case 27:
              var o = n.stateNode;
              Ds(e, Ss(e), o);
              break;
            case 5:
              var i = n.stateNode;
              (32 & n.flags && (Ft(i, ""), (n.flags &= -33)), Ds(e, Ss(e), i));
              break;
            case 3:
            case 4:
              var a = n.stateNode.containerInfo;
              ks(e, Ss(e), a);
              break;
            default:
              throw Error(u(161));
          }
        } catch (s) {
          Cc(e, e.return, s);
        }
        e.flags &= -3;
      }
      4096 & t && (e.flags &= -4097);
    }
    function Gs(e) {
      if (1024 & e.subtreeFlags)
        for (e = e.child; null !== e;) {
          var t = e;
          (Gs(t), 5 === t.tag && 1024 & t.flags && t.stateNode.reset(), (e = e.sibling));
        }
    }
    function Ks(e, t) {
      if (8772 & t.subtreeFlags)
        for (t = t.child; null !== t;) (Rs(e, t.alternate, t), (t = t.sibling));
    }
    function Xs(e) {
      for (e = e.child; null !== e;) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (bs(4, t, t.return), Xs(t));
            break;
          case 1:
            Es(t, t.return);
            var n = t.stateNode;
            ("function" == typeof n.componentWillUnmount && ws(t, t.return, n), Xs(t));
            break;
          case 27:
            Uf(t.stateNode);
          case 26:
          case 5:
            (Es(t, t.return), Xs(t));
            break;
          case 22:
            null === t.memoizedState && Xs(t);
            break;
          default:
            Xs(t);
        }
        e = e.sibling;
      }
    }
    function Ys(e, t, n) {
      for (n = n && !!(8772 & t.subtreeFlags), t = t.child; null !== t;) {
        var r = t.alternate,
          u = e,
          o = t,
          i = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Ys(u, o, n), vs(4, o));
            break;
          case 1:
            if ((Ys(u, o, n), "function" == typeof (u = (r = o).stateNode).componentDidMount))
              try {
                u.componentDidMount();
              } catch (l) {
                Cc(r, r.return, l);
              }
            if (null !== (u = (r = o).updateQueue)) {
              var a = r.stateNode;
              try {
                var s = u.shared.hiddenCallbacks;
                if (null !== s)
                  for (u.shared.hiddenCallbacks = null, u = 0; u < s.length; u++) ko(s[u], a);
              } catch (l) {
                Cc(r, r.return, l);
              }
            }
            (n && 64 & i && ys(o), _s(o, o.return));
            break;
          case 27:
            xs(o);
          case 26:
          case 5:
            (Ys(u, o, n), n && null === r && 4 & i && As(o), _s(o, o.return));
            break;
          case 12:
            Ys(u, o, n);
            break;
          case 31:
            (Ys(u, o, n), n && 4 & i && Is(u, o));
            break;
          case 13:
            (Ys(u, o, n), n && 4 & i && Ws(u, o));
            break;
          case 22:
            (null === o.memoizedState && Ys(u, o, n), _s(o, o.return));
            break;
          case 30:
            break;
          default:
            Ys(u, o, n);
        }
        t = t.sibling;
      }
    }
    function Zs(e, t) {
      var n = null;
      (null !== e &&
        null !== e.memoizedState &&
        null !== e.memoizedState.cachePool &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        null !== t.memoizedState &&
          null !== t.memoizedState.cachePool &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (null != e && e.refCount++, null != n && Iu(n)));
    }
    function Js(e, t) {
      ((e = null),
        null !== t.alternate && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache) !== e && (t.refCount++, null != e && Iu(e)));
    }
    function el(e, t, n, r) {
      if (10256 & t.subtreeFlags) for (t = t.child; null !== t;) (tl(e, t, n, r), (t = t.sibling));
    }
    function tl(e, t, n, r) {
      var u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (el(e, t, n, r), 2048 & u && vs(9, t));
          break;
        case 1:
        case 31:
        case 13:
        default:
          el(e, t, n, r);
          break;
        case 3:
          (el(e, t, n, r),
            2048 & u &&
              ((e = null),
              null !== t.alternate && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache) !== e && (t.refCount++, null != e && Iu(e))));
          break;
        case 12:
          if (2048 & u) {
            (el(e, t, n, r), (e = t.stateNode));
            try {
              var o = t.memoizedProps,
                i = o.id,
                a = o.onPostCommit;
              "function" == typeof a &&
                a(i, null === t.alternate ? "mount" : "update", e.passiveEffectDuration, -0);
            } catch (s) {
              Cc(t, t.return, s);
            }
          } else el(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((o = t.stateNode),
            (i = t.alternate),
            null !== t.memoizedState
              ? 2 & o._visibility
                ? el(e, t, n, r)
                : rl(e, t)
              : 2 & o._visibility
                ? el(e, t, n, r)
                : ((o._visibility |= 2), nl(e, t, n, r, !!(10256 & t.subtreeFlags) || !1)),
            2048 & u && Zs(i, t));
          break;
        case 24:
          (el(e, t, n, r), 2048 & u && Js(t.alternate, t));
      }
    }
    function nl(e, t, n, r, u) {
      for (u = u && (!!(10256 & t.subtreeFlags) || !1), t = t.child; null !== t;) {
        var o = e,
          i = t,
          a = n,
          s = r,
          l = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (nl(o, i, a, s, u), vs(8, i));
            break;
          case 23:
            break;
          case 22:
            var c = i.stateNode;
            (null !== i.memoizedState
              ? 2 & c._visibility
                ? nl(o, i, a, s, u)
                : rl(o, i)
              : ((c._visibility |= 2), nl(o, i, a, s, u)),
              u && 2048 & l && Zs(i.alternate, i));
            break;
          case 24:
            (nl(o, i, a, s, u), u && 2048 & l && Js(i.alternate, i));
            break;
          default:
            nl(o, i, a, s, u);
        }
        t = t.sibling;
      }
    }
    function rl(e, t) {
      if (10256 & t.subtreeFlags)
        for (t = t.child; null !== t;) {
          var n = e,
            r = t,
            u = r.flags;
          switch (r.tag) {
            case 22:
              (rl(n, r), 2048 & u && Zs(r.alternate, r));
              break;
            case 24:
              (rl(n, r), 2048 & u && Js(r.alternate, r));
              break;
            default:
              rl(n, r);
          }
          t = t.sibling;
        }
    }
    var ul = 8192;
    function ol(e, t, n) {
      if (e.subtreeFlags & ul) for (e = e.child; null !== e;) (il(e, t, n), (e = e.sibling));
    }
    function il(e, t, n) {
      switch (e.tag) {
        case 26:
          (ol(e, t, n),
            e.flags & ul &&
              null !== e.memoizedState &&
              (function (e, t, n, r) {
                if (!(
                  "stylesheet" !== n.type ||
                  ("string" == typeof r.media && !1 === matchMedia(r.media).matches) ||
                  4 & n.state.loading
                )) {
                  if (null === n.instance) {
                    var u = Gf(r.href),
                      o = t.querySelector(Kf(u));
                    if (o)
                      return (
                        null !== (t = o._p) &&
                          "object" == typeof t &&
                          "function" == typeof t.then &&
                          (e.count++, (e = sd.bind(e)), t.then(e, e)),
                        (n.state.loading |= 4),
                        (n.instance = o),
                        void tt(o)
                      );
                    ((o = t.ownerDocument || t),
                      (r = Xf(r)),
                      (u = If.get(u)) && td(r, u),
                      tt((o = o.createElement("link"))));
                    var i = o;
                    ((i._p = new Promise(function (e, t) {
                      ((i.onload = e), (i.onerror = t));
                    })),
                      hf(o, "link", r),
                      (n.instance = o));
                  }
                  (null === e.stylesheets && (e.stylesheets = new Map()),
                    e.stylesheets.set(n, t),
                    (t = n.state.preload) &&
                      !(3 & n.state.loading) &&
                      (e.count++,
                      (n = sd.bind(e)),
                      t.addEventListener("load", n),
                      t.addEventListener("error", n)));
                }
              })(n, Hs, e.memoizedState, e.memoizedProps));
          break;
        case 5:
        default:
          ol(e, t, n);
          break;
        case 3:
        case 4:
          var r = Hs;
          ((Hs = $f(e.stateNode.containerInfo)), ol(e, t, n), (Hs = r));
          break;
        case 22:
          null === e.memoizedState &&
            (null !== (r = e.alternate) && null !== r.memoizedState
              ? ((r = ul), (ul = 16777216), ol(e, t, n), (ul = r))
              : ol(e, t, n));
      }
    }
    function al(e) {
      var t = e.alternate;
      if (null !== t && null !== (e = t.child)) {
        t.child = null;
        do {
          ((t = e.sibling), (e.sibling = null), (e = t));
        } while (null !== e);
      }
    }
    function sl(e) {
      var t = e.deletions;
      if (16 & e.flags) {
        if (null !== t)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((Ns = r), fl(r, e));
          }
        al(e);
      }
      if (10256 & e.subtreeFlags) for (e = e.child; null !== e;) (ll(e), (e = e.sibling));
    }
    function ll(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (sl(e), 2048 & e.flags && bs(9, e, e.return));
          break;
        case 3:
        case 12:
        default:
          sl(e);
          break;
        case 22:
          var t = e.stateNode;
          null !== e.memoizedState &&
          2 & t._visibility &&
          (null === e.return || 13 !== e.return.tag)
            ? ((t._visibility &= -3), cl(e))
            : sl(e);
      }
    }
    function cl(e) {
      var t = e.deletions;
      if (16 & e.flags) {
        if (null !== t)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((Ns = r), fl(r, e));
          }
        al(e);
      }
      for (e = e.child; null !== e;) {
        switch ((t = e).tag) {
          case 0:
          case 11:
          case 15:
            (bs(8, t, t.return), cl(t));
            break;
          case 22:
            2 & (n = t.stateNode)._visibility && ((n._visibility &= -3), cl(t));
            break;
          default:
            cl(t);
        }
        e = e.sibling;
      }
    }
    function fl(e, t) {
      for (; null !== Ns;) {
        var n = Ns;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            bs(8, n, t);
            break;
          case 23:
          case 22:
            if (null !== n.memoizedState && null !== n.memoizedState.cachePool) {
              var r = n.memoizedState.cachePool.pool;
              null != r && r.refCount++;
            }
            break;
          case 24:
            Iu(n.memoizedState.cache);
        }
        if (null !== (r = n.child)) ((r.return = n), (Ns = r));
        else
          e: for (n = e; null !== Ns;) {
            var u = (r = Ns).sibling,
              o = r.return;
            if ((js(r), r === n)) {
              Ns = null;
              break e;
            }
            if (null !== u) {
              ((u.return = o), (Ns = u));
              break e;
            }
            Ns = o;
          }
      }
    }
    var dl = {
        getCacheForType: function (e) {
          var t = Tu(zu),
            n = t.data.get(e);
          return (void 0 === n && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return Tu(zu).controller.signal;
        },
      },
      pl = "function" == typeof WeakMap ? WeakMap : Map,
      hl = 0,
      ml = null,
      gl = null,
      vl = 0,
      bl = 0,
      yl = null,
      wl = !1,
      _l = !1,
      El = !1,
      Al = 0,
      Cl = 0,
      Fl = 0,
      Sl = 0,
      kl = 0,
      Dl = 0,
      xl = 0,
      Bl = null,
      Ol = null,
      Pl = !1,
      Tl = 0,
      Nl = 0,
      Rl = 1 / 0,
      jl = null,
      Ml = null,
      Ll = 0,
      zl = null,
      Ul = null,
      Il = 0,
      Wl = 0,
      $l = null,
      Vl = null,
      Hl = 0,
      ql = null;
    function Ql() {
      return 2 & hl && 0 !== vl ? vl & -vl : null !== P.T ? $c() : ze();
    }
    function Gl() {
      if (0 === Dl)
        if (536870912 & vl && !du) Dl = 536870912;
        else {
          var e = Fe;
          (!(3932160 & (Fe <<= 1)) && (Fe = 262144), (Dl = e));
        }
      return (null !== (e = No.current) && (e.flags |= 32), Dl);
    }
    function Kl(e, t, n) {
      (((e !== ml || (2 !== bl && 9 !== bl)) && null === e.cancelPendingCommit) ||
        (nc(e, 0), Jl(e, vl, Dl, !1)),
        Te(e, n),
        (2 & hl && e === ml) ||
          (e === ml && (!(2 & hl) && (Sl |= n), 4 === Cl && Jl(e, vl, Dl, !1)), jc(e)));
    }
    function Xl(e, t, n) {
      if (6 & hl) throw Error(u(327));
      for (
        var r = (!n && !(127 & t) && 0 === (t & e.expiredLanes)) || xe(e, t),
          o = r
            ? (function (e, t) {
                var n = hl;
                hl |= 2;
                var r = oc(),
                  o = ic();
                ml !== e || vl !== t ? ((jl = null), (Rl = le() + 500), nc(e, t)) : (_l = xe(e, t));
                e: for (;;)
                  try {
                    if (0 !== bl && null !== gl) {
                      t = gl;
                      var i = yl;
                      t: switch (bl) {
                        case 1:
                          ((bl = 0), (yl = null), pc(e, t, i, 1));
                          break;
                        case 2:
                        case 9:
                          if (no(i)) {
                            ((bl = 0), (yl = null), dc(t));
                            break;
                          }
                          ((t = function () {
                            ((2 !== bl && 9 !== bl) || ml !== e || (bl = 7), jc(e));
                          }),
                            i.then(t, t));
                          break e;
                        case 3:
                          bl = 7;
                          break e;
                        case 4:
                          bl = 5;
                          break e;
                        case 7:
                          no(i)
                            ? ((bl = 0), (yl = null), dc(t))
                            : ((bl = 0), (yl = null), pc(e, t, i, 7));
                          break;
                        case 5:
                          var a = null;
                          switch (gl.tag) {
                            case 26:
                              a = gl.memoizedState;
                            case 5:
                            case 27:
                              var s = gl;
                              if (a ? id(a) : s.stateNode.complete) {
                                ((bl = 0), (yl = null));
                                var l = s.sibling;
                                if (null !== l) gl = l;
                                else {
                                  var c = s.return;
                                  null !== c ? ((gl = c), hc(c)) : (gl = null);
                                }
                                break t;
                              }
                          }
                          ((bl = 0), (yl = null), pc(e, t, i, 5));
                          break;
                        case 6:
                          ((bl = 0), (yl = null), pc(e, t, i, 6));
                          break;
                        case 8:
                          (tc(), (Cl = 6));
                          break e;
                        default:
                          throw Error(u(462));
                      }
                    }
                    cc();
                    break;
                  } catch (f) {
                    rc(e, f);
                  }
                return (
                  (Fu = Cu = null),
                  (P.H = r),
                  (P.A = o),
                  (hl = n),
                  null !== gl ? 0 : ((ml = null), (vl = 0), Or(), Cl)
                );
              })(e, t)
            : sc(e, t, !0),
          i = r;
        ;
      ) {
        if (0 === o) {
          _l && !r && Jl(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), !i || Zl(n))) {
          if (2 === o) {
            if (((i = t), e.errorRecoveryDisabledLanes & i)) var a = 0;
            else a = 0 !== (a = -536870913 & e.pendingLanes) ? a : 536870912 & a ? 536870912 : 0;
            if (0 !== a) {
              t = a;
              e: {
                var s = e;
                o = Bl;
                var l = s.current.memoizedState.isDehydrated;
                if ((l && (nc(s, a).flags |= 256), 2 !== (a = sc(s, a, !1)))) {
                  if (El && !l) {
                    ((s.errorRecoveryDisabledLanes |= i), (Sl |= i), (o = 4));
                    break e;
                  }
                  ((i = Ol),
                    (Ol = o),
                    null !== i && (null === Ol ? (Ol = i) : Ol.push.apply(Ol, i)));
                }
                o = a;
              }
              if (((i = !1), 2 !== o)) continue;
            }
          }
          if (1 === o) {
            (nc(e, 0), Jl(e, t, 0, !0));
            break;
          }
          e: {
            switch (((r = e), (i = o))) {
              case 0:
              case 1:
                throw Error(u(345));
              case 4:
                if ((4194048 & t) !== t) break;
              case 6:
                Jl(r, t, Dl, !wl);
                break e;
              case 2:
                Ol = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(u(329));
            }
            if ((62914560 & t) === t && 10 < (o = Tl + 300 - le())) {
              if ((Jl(r, t, Dl, !wl), 0 !== De(r, 0, !0))) break e;
              ((Il = t),
                (r.timeoutHandle = Af(
                  Yl.bind(null, r, n, Ol, jl, Pl, t, Dl, Sl, xl, wl, i, "Throttled", -0, 0),
                  o,
                )));
            } else Yl(r, n, Ol, jl, Pl, t, Dl, Sl, xl, wl, i, null, -0, 0);
          }
          break;
        }
        ((o = sc(e, t, !1)), (i = !1));
      }
      jc(e);
    }
    function Yl(e, t, n, r, u, o, i, a, s, l, c, f, d, p) {
      if (((e.timeoutHandle = -1), 8192 & (f = t.subtreeFlags) || !(16785408 & ~f))) {
        il(
          t,
          o,
          (f = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: Tt,
          }),
        );
        var h = (62914560 & o) === o ? Tl - le() : (4194048 & o) === o ? Nl - le() : 0;
        if (
          null !==
          (h = (function (e, t) {
            return (
              e.stylesheets && 0 === e.count && cd(e, e.stylesheets),
              0 < e.count || 0 < e.imgCount
                ? function (n) {
                    var r = setTimeout(function () {
                      if ((e.stylesheets && cd(e, e.stylesheets), e.unsuspend)) {
                        var t = e.unsuspend;
                        ((e.unsuspend = null), t());
                      }
                    }, 6e4 + t);
                    0 < e.imgBytes &&
                      0 === ad &&
                      (ad =
                        62500 *
                        (function () {
                          if ("function" == typeof performance.getEntriesByType) {
                            for (
                              var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0;
                              r < n.length;
                              r++
                            ) {
                              var u = n[r],
                                o = u.transferSize,
                                i = u.initiatorType,
                                a = u.duration;
                              if (o && a && mf(i)) {
                                for (i = 0, a = u.responseEnd, r += 1; r < n.length; r++) {
                                  var s = n[r],
                                    l = s.startTime;
                                  if (l > a) break;
                                  var c = s.transferSize,
                                    f = s.initiatorType;
                                  c &&
                                    mf(f) &&
                                    (i += c * ((s = s.responseEnd) < a ? 1 : (a - l) / (s - l)));
                                }
                                if ((--r, (t += (8 * (o + i)) / (u.duration / 1e3)), 10 < ++e))
                                  break;
                              }
                            }
                            if (0 < e) return t / e / 1e6;
                          }
                          return navigator.connection &&
                            "number" == typeof (e = navigator.connection.downlink)
                            ? e
                            : 5;
                        })());
                    var u = setTimeout(
                      function () {
                        if (
                          ((e.waitingForImages = !1),
                          0 === e.count && (e.stylesheets && cd(e, e.stylesheets), e.unsuspend))
                        ) {
                          var t = e.unsuspend;
                          ((e.unsuspend = null), t());
                        }
                      },
                      (e.imgBytes > ad ? 50 : 800) + t,
                    );
                    return (
                      (e.unsuspend = n),
                      function () {
                        ((e.unsuspend = null), clearTimeout(r), clearTimeout(u));
                      }
                    );
                  }
                : null
            );
          })(f, h))
        )
          return (
            (Il = o),
            (e.cancelPendingCommit = h(gc.bind(null, e, t, o, n, r, u, i, a, s, c, f, null, d, p))),
            void Jl(e, o, i, !l)
          );
      }
      gc(e, t, o, n, r, u, i, a, s);
    }
    function Zl(e) {
      for (var t = e; ;) {
        var n = t.tag;
        if (
          (0 === n || 11 === n || 15 === n) &&
          16384 & t.flags &&
          null !== (n = t.updateQueue) &&
          null !== (n = n.stores)
        )
          for (var r = 0; r < n.length; r++) {
            var u = n[r],
              o = u.getSnapshot;
            u = u.value;
            try {
              if (!Jn(o(), u)) return !1;
            } catch (i) {
              return !1;
            }
          }
        if (((n = t.child), 16384 & t.subtreeFlags && null !== n)) ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; null === t.sibling;) {
            if (null === t.return || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Jl(e, t, n, r) {
      ((t &= ~kl),
        (t &= ~Sl),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var u = t; 0 < u;) {
        var o = 31 - _e(u),
          i = 1 << o;
        ((r[o] = -1), (u &= ~i));
      }
      0 !== n && Ne(e, n, t);
    }
    function ec() {
      return !!(6 & hl) || (Mc(0, !1), !1);
    }
    function tc() {
      if (null !== gl) {
        if (0 === bl) var e = gl.return;
        else ((Fu = Cu = null), si((e = gl)), (so = null), (lo = 0), (e = gl));
        for (; null !== e;) (gs(e.alternate, e), (e = e.return));
        gl = null;
      }
    }
    function nc(e, t) {
      var n = e.timeoutHandle;
      (-1 !== n && ((e.timeoutHandle = -1), Cf(n)),
        null !== (n = e.cancelPendingCommit) && ((e.cancelPendingCommit = null), n()),
        (Il = 0),
        tc(),
        (ml = e),
        (gl = n = Ir(e.current, null)),
        (vl = t),
        (bl = 0),
        (yl = null),
        (wl = !1),
        (_l = xe(e, t)),
        (El = !1),
        (xl = Dl = kl = Sl = Fl = Cl = 0),
        (Ol = Bl = null),
        (Pl = !1),
        8 & t && (t |= 32 & t));
      var r = e.entangledLanes;
      if (0 !== r)
        for (e = e.entanglements, r &= t; 0 < r;) {
          var u = 31 - _e(r),
            o = 1 << u;
          ((t |= e[u]), (r &= ~o));
        }
      return ((Al = t), Or(), n);
    }
    function rc(e, t) {
      ((Vo = null),
        (P.H = ga),
        t === Zu || t === eo
          ? ((t = io()), (bl = 3))
          : t === Ju
            ? ((t = io()), (bl = 4))
            : (bl =
                t === Ta
                  ? 8
                  : null !== t && "object" == typeof t && "function" == typeof t.then
                    ? 6
                    : 1),
        (yl = t),
        null === gl && ((Cl = 1), Da(e, Kr(t, e.current))));
    }
    function uc() {
      var e = No.current;
      return (
        null === e ||
        ((4194048 & vl) === vl
          ? null === Ro
          : !!((62914560 & vl) === vl || 536870912 & vl) && e === Ro)
      );
    }
    function oc() {
      var e = P.H;
      return ((P.H = ga), null === e ? ga : e);
    }
    function ic() {
      var e = P.A;
      return ((P.A = dl), e);
    }
    function ac() {
      ((Cl = 4),
        wl || ((4194048 & vl) !== vl && null !== No.current) || (_l = !0),
        (!(134217727 & Fl) && !(134217727 & Sl)) || null === ml || Jl(ml, vl, Dl, !1));
    }
    function sc(e, t, n) {
      var r = hl;
      hl |= 2;
      var u = oc(),
        o = ic();
      ((ml === e && vl === t) || ((jl = null), nc(e, t)), (t = !1));
      var i = Cl;
      e: for (;;)
        try {
          if (0 !== bl && null !== gl) {
            var a = gl,
              s = yl;
            switch (bl) {
              case 8:
                (tc(), (i = 6));
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                null === No.current && (t = !0);
                var l = bl;
                if (((bl = 0), (yl = null), pc(e, a, s, l), n && _l)) {
                  i = 0;
                  break e;
                }
                break;
              default:
                ((l = bl), (bl = 0), (yl = null), pc(e, a, s, l));
            }
          }
          (lc(), (i = Cl));
          break;
        } catch (c) {
          rc(e, c);
        }
      return (
        t && e.shellSuspendCounter++,
        (Fu = Cu = null),
        (hl = r),
        (P.H = u),
        (P.A = o),
        null === gl && ((ml = null), (vl = 0), Or()),
        i
      );
    }
    function lc() {
      for (; null !== gl;) fc(gl);
    }
    function cc() {
      for (; null !== gl && !ae();) fc(gl);
    }
    function fc(e) {
      var t = as(e.alternate, e, Al);
      ((e.memoizedProps = e.pendingProps), null === t ? hc(e) : (gl = t));
    }
    function dc(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = qa(n, t, t.pendingProps, t.type, void 0, vl);
          break;
        case 11:
          t = qa(n, t, t.pendingProps, t.type.render, t.ref, vl);
          break;
        case 5:
          si(t);
        default:
          (gs(n, t), (t = as(n, (t = gl = Wr(t, Al)), Al)));
      }
      ((e.memoizedProps = e.pendingProps), null === t ? hc(e) : (gl = t));
    }
    function pc(e, t, n, r) {
      ((Fu = Cu = null), si(t), (so = null), (lo = 0));
      var o = t.return;
      try {
        if (
          (function (e, t, n, r, o) {
            if (
              ((n.flags |= 32768),
              null !== r && "object" == typeof r && "function" == typeof r.then)
            ) {
              if ((null !== (t = n.alternate) && Bu(t, n, o, !0), null !== (n = No.current))) {
                switch (n.tag) {
                  case 31:
                  case 13:
                    return (
                      null === Ro ? ac() : null === n.alternate && 0 === Cl && (Cl = 3),
                      (n.flags &= -257),
                      (n.flags |= 65536),
                      (n.lanes = o),
                      r === to
                        ? (n.flags |= 16384)
                        : (null === (t = n.updateQueue) ? (n.updateQueue = new Set([r])) : t.add(r),
                          Fc(e, r, o)),
                      !1
                    );
                  case 22:
                    return (
                      (n.flags |= 65536),
                      r === to
                        ? (n.flags |= 16384)
                        : (null === (t = n.updateQueue)
                            ? ((t = {
                                transitions: null,
                                markerInstances: null,
                                retryQueue: new Set([r]),
                              }),
                              (n.updateQueue = t))
                            : null === (n = t.retryQueue)
                              ? (t.retryQueue = new Set([r]))
                              : n.add(r),
                          Fc(e, r, o)),
                      !1
                    );
                }
                throw Error(u(435, n.tag));
              }
              return (Fc(e, r, o), ac(), !1);
            }
            if (du)
              return (
                null !== (t = No.current)
                  ? (!(65536 & t.flags) && (t.flags |= 256),
                    (t.flags |= 65536),
                    (t.lanes = o),
                    r !== mu && Eu(Kr((e = Error(u(422), { cause: r })), n)))
                  : (r !== mu && Eu(Kr((t = Error(u(423), { cause: r })), n)),
                    ((e = e.current.alternate).flags |= 65536),
                    (o &= -o),
                    (e.lanes |= o),
                    (r = Kr(r, n)),
                    Ao(e, (o = Ba(e.stateNode, r, o))),
                    4 !== Cl && (Cl = 2)),
                !1
              );
            var i = Error(u(520), { cause: r });
            if (
              ((i = Kr(i, n)),
              null === Bl ? (Bl = [i]) : Bl.push(i),
              4 !== Cl && (Cl = 2),
              null === t)
            )
              return !0;
            ((r = Kr(r, n)), (n = t));
            do {
              switch (n.tag) {
                case 3:
                  return (
                    (n.flags |= 65536),
                    (e = o & -o),
                    (n.lanes |= e),
                    Ao(n, (e = Ba(n.stateNode, r, e))),
                    !1
                  );
                case 1:
                  if (
                    ((t = n.type),
                    (i = n.stateNode),
                    !(
                      128 & n.flags ||
                      ("function" != typeof t.getDerivedStateFromError &&
                        (null === i ||
                          "function" != typeof i.componentDidCatch ||
                          (null !== Ml && Ml.has(i))))
                    ))
                  )
                    return (
                      (n.flags |= 65536),
                      (o &= -o),
                      (n.lanes |= o),
                      Pa((o = Oa(o)), e, n, r),
                      Ao(n, o),
                      !1
                    );
              }
              n = n.return;
            } while (null !== n);
            return !1;
          })(e, o, t, n, vl)
        )
          return ((Cl = 1), Da(e, Kr(n, e.current)), void (gl = null));
      } catch (i) {
        if (null !== o) throw ((gl = o), i);
        return ((Cl = 1), Da(e, Kr(n, e.current)), void (gl = null));
      }
      32768 & t.flags
        ? (du || 1 === r
            ? (e = !0)
            : _l || 536870912 & vl
              ? (e = !1)
              : ((wl = e = !0),
                (2 === r || 9 === r || 3 === r || 6 === r) &&
                  null !== (r = No.current) &&
                  13 === r.tag &&
                  (r.flags |= 16384)),
          mc(t, e))
        : hc(t);
    }
    function hc(e) {
      var t = e;
      do {
        if (32768 & t.flags) return void mc(t, wl);
        e = t.return;
        var n = hs(t.alternate, t, Al);
        if (null !== n) return void (gl = n);
        if (null !== (t = t.sibling)) return void (gl = t);
        gl = t = e;
      } while (null !== t);
      0 === Cl && (Cl = 5);
    }
    function mc(e, t) {
      do {
        var n = ms(e.alternate, e);
        if (null !== n) return ((n.flags &= 32767), void (gl = n));
        if (
          (null !== (n = e.return) &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && null !== (e = e.sibling))
        )
          return void (gl = e);
        gl = e = n;
      } while (null !== e);
      ((Cl = 6), (gl = null));
    }
    function gc(e, t, n, r, o, i, a, s, l) {
      e.cancelPendingCommit = null;
      do {
        _c();
      } while (0 !== Ll);
      if (6 & hl) throw Error(u(327));
      if (null !== t) {
        if (t === e.current) throw Error(u(177));
        if (
          ((i = t.lanes | t.childLanes),
          (function (e, t, n, r, u, o) {
            var i = e.pendingLanes;
            ((e.pendingLanes = n),
              (e.suspendedLanes = 0),
              (e.pingedLanes = 0),
              (e.warmLanes = 0),
              (e.expiredLanes &= n),
              (e.entangledLanes &= n),
              (e.errorRecoveryDisabledLanes &= n),
              (e.shellSuspendCounter = 0));
            var a = e.entanglements,
              s = e.expirationTimes,
              l = e.hiddenUpdates;
            for (n = i & ~n; 0 < n;) {
              var c = 31 - _e(n),
                f = 1 << c;
              ((a[c] = 0), (s[c] = -1));
              var d = l[c];
              if (null !== d)
                for (l[c] = null, c = 0; c < d.length; c++) {
                  var p = d[c];
                  null !== p && (p.lane &= -536870913);
                }
              n &= ~f;
            }
            (0 !== r && Ne(e, r, 0),
              0 !== o && 0 === u && 0 !== e.tag && (e.suspendedLanes |= o & ~(i & ~t)));
          })(e, n, (i |= Br), a, s, l),
          e === ml && ((gl = ml = null), (vl = 0)),
          (Ul = t),
          (zl = e),
          (Il = n),
          (Wl = i),
          ($l = o),
          (Vl = r),
          10256 & t.subtreeFlags || 10256 & t.flags
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              re(pe, function () {
                return (Ec(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (r = !!(13878 & t.flags)),
          13878 & t.subtreeFlags || r)
        ) {
          ((r = P.T), (P.T = null), (o = T.p), (T.p = 2), (a = hl), (hl |= 4));
          try {
            !(function (e, t) {
              if (((e = e.containerInfo), (gf = _d), or((e = ur(e))))) {
                if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
                else
                  e: {
                    var r =
                      (n = ((n = e.ownerDocument) && n.defaultView) || window).getSelection &&
                      n.getSelection();
                    if (r && 0 !== r.rangeCount) {
                      n = r.anchorNode;
                      var o = r.anchorOffset,
                        i = r.focusNode;
                      r = r.focusOffset;
                      try {
                        (n.nodeType, i.nodeType);
                      } catch (g) {
                        n = null;
                        break e;
                      }
                      var a = 0,
                        s = -1,
                        l = -1,
                        c = 0,
                        f = 0,
                        d = e,
                        p = null;
                      t: for (;;) {
                        for (
                          var h;
                          d !== n || (0 !== o && 3 !== d.nodeType) || (s = a + o),
                            d !== i || (0 !== r && 3 !== d.nodeType) || (l = a + r),
                            3 === d.nodeType && (a += d.nodeValue.length),
                            null !== (h = d.firstChild);
                        )
                          ((p = d), (d = h));
                        for (;;) {
                          if (d === e) break t;
                          if (
                            (p === n && ++c === o && (s = a),
                            p === i && ++f === r && (l = a),
                            null !== (h = d.nextSibling))
                          )
                            break;
                          p = (d = p).parentNode;
                        }
                        d = h;
                      }
                      n = -1 === s || -1 === l ? null : { start: s, end: l };
                    } else n = null;
                  }
                n = n || { start: 0, end: 0 };
              } else n = null;
              for (vf = { focusedElem: e, selectionRange: n }, _d = !1, Ns = t; null !== Ns;)
                if (((e = (t = Ns).child), 1028 & t.subtreeFlags && null !== e))
                  ((e.return = t), (Ns = e));
                else
                  for (; null !== Ns;) {
                    switch (((i = (t = Ns).alternate), (e = t.flags), t.tag)) {
                      case 0:
                        if (4 & e && null !== (e = null !== (e = t.updateQueue) ? e.events : null))
                          for (n = 0; n < e.length; n++) (o = e[n]).ref.impl = o.nextImpl;
                        break;
                      case 11:
                      case 15:
                      case 5:
                      case 26:
                      case 27:
                      case 6:
                      case 4:
                      case 17:
                        break;
                      case 1:
                        if (1024 & e && null !== i) {
                          ((e = void 0),
                            (n = t),
                            (o = i.memoizedProps),
                            (i = i.memoizedState),
                            (r = n.stateNode));
                          try {
                            var m = Ca(n.type, o);
                            ((e = r.getSnapshotBeforeUpdate(m, i)),
                              (r.__reactInternalSnapshotBeforeUpdate = e));
                          } catch (v) {
                            Cc(n, n.return, v);
                          }
                        }
                        break;
                      case 3:
                        if (1024 & e)
                          if (9 === (n = (e = t.stateNode.containerInfo).nodeType)) Of(e);
                          else if (1 === n)
                            switch (e.nodeName) {
                              case "HEAD":
                              case "HTML":
                              case "BODY":
                                Of(e);
                                break;
                              default:
                                e.textContent = "";
                            }
                        break;
                      default:
                        if (1024 & e) throw Error(u(163));
                    }
                    if (null !== (e = t.sibling)) {
                      ((e.return = t.return), (Ns = e));
                      break;
                    }
                    Ns = t.return;
                  }
            })(e, t);
          } finally {
            ((hl = a), (T.p = o), (P.T = r));
          }
        }
        ((Ll = 1), vc(), bc(), yc());
      }
    }
    function vc() {
      if (1 === Ll) {
        Ll = 0;
        var e = zl,
          t = Ul,
          n = !!(13878 & t.flags);
        if (13878 & t.subtreeFlags || n) {
          ((n = P.T), (P.T = null));
          var r = T.p;
          T.p = 2;
          var u = hl;
          hl |= 4;
          try {
            qs(t, e);
            var o = vf,
              i = ur(e.containerInfo),
              a = o.focusedElem,
              s = o.selectionRange;
            if (i !== a && a && a.ownerDocument && rr(a.ownerDocument.documentElement, a)) {
              if (null !== s && or(a)) {
                var l = s.start,
                  c = s.end;
                if ((void 0 === c && (c = l), "selectionStart" in a))
                  ((a.selectionStart = l), (a.selectionEnd = Math.min(c, a.value.length)));
                else {
                  var f = a.ownerDocument || document,
                    d = (f && f.defaultView) || window;
                  if (d.getSelection) {
                    var p = d.getSelection(),
                      h = a.textContent.length,
                      m = Math.min(s.start, h),
                      g = void 0 === s.end ? m : Math.min(s.end, h);
                    !p.extend && m > g && ((i = g), (g = m), (m = i));
                    var v = nr(a, m),
                      b = nr(a, g);
                    if (
                      v &&
                      b &&
                      (1 !== p.rangeCount ||
                        p.anchorNode !== v.node ||
                        p.anchorOffset !== v.offset ||
                        p.focusNode !== b.node ||
                        p.focusOffset !== b.offset)
                    ) {
                      var y = f.createRange();
                      (y.setStart(v.node, v.offset),
                        p.removeAllRanges(),
                        m > g
                          ? (p.addRange(y), p.extend(b.node, b.offset))
                          : (y.setEnd(b.node, b.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (f = [], p = a; (p = p.parentNode);)
                1 === p.nodeType && f.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for ("function" == typeof a.focus && a.focus(), a = 0; a < f.length; a++) {
                var w = f[a];
                ((w.element.scrollLeft = w.left), (w.element.scrollTop = w.top));
              }
            }
            ((_d = !!gf), (vf = gf = null));
          } finally {
            ((hl = u), (T.p = r), (P.T = n));
          }
        }
        ((e.current = t), (Ll = 2));
      }
    }
    function bc() {
      if (2 === Ll) {
        Ll = 0;
        var e = zl,
          t = Ul,
          n = !!(8772 & t.flags);
        if (8772 & t.subtreeFlags || n) {
          ((n = P.T), (P.T = null));
          var r = T.p;
          T.p = 2;
          var u = hl;
          hl |= 4;
          try {
            Rs(e, t.alternate, t);
          } finally {
            ((hl = u), (T.p = r), (P.T = n));
          }
        }
        Ll = 3;
      }
    }
    function yc() {
      if (4 === Ll || 3 === Ll) {
        ((Ll = 0), se());
        var e = zl,
          t = Ul,
          n = Il,
          r = Vl;
        10256 & t.subtreeFlags || 10256 & t.flags
          ? (Ll = 5)
          : ((Ll = 0), (Ul = zl = null), wc(e, e.pendingLanes));
        var u = e.pendingLanes;
        if (
          (0 === u && (Ml = null),
          Le(n),
          (t = t.stateNode),
          ye && "function" == typeof ye.onCommitFiberRoot)
        )
          try {
            ye.onCommitFiberRoot(be, t, void 0, !(128 & ~t.current.flags));
          } catch (s) {}
        if (null !== r) {
          ((t = P.T), (u = T.p), (T.p = 2), (P.T = null));
          try {
            for (var o = e.onRecoverableError, i = 0; i < r.length; i++) {
              var a = r[i];
              o(a.value, { componentStack: a.stack });
            }
          } finally {
            ((P.T = t), (T.p = u));
          }
        }
        (3 & Il && _c(),
          jc(e),
          (u = e.pendingLanes),
          261930 & n && 42 & u ? (e === ql ? Hl++ : ((Hl = 0), (ql = e))) : (Hl = 0),
          Mc(0, !1));
      }
    }
    function wc(e, t) {
      0 === (e.pooledCacheLanes &= t) &&
        null != (t = e.pooledCache) &&
        ((e.pooledCache = null), Iu(t));
    }
    function _c() {
      return (vc(), bc(), yc(), Ec());
    }
    function Ec() {
      if (5 !== Ll) return !1;
      var e = zl,
        t = Wl;
      Wl = 0;
      var n = Le(Il),
        r = P.T,
        o = T.p;
      try {
        ((T.p = 32 > n ? 32 : n), (P.T = null), (n = $l), ($l = null));
        var i = zl,
          a = Il;
        if (((Ll = 0), (Ul = zl = null), (Il = 0), 6 & hl)) throw Error(u(331));
        var s = hl;
        if (
          ((hl |= 4),
          ll(i.current),
          tl(i, i.current, a, n),
          (hl = s),
          Mc(0, !1),
          ye && "function" == typeof ye.onPostCommitFiberRoot)
        )
          try {
            ye.onPostCommitFiberRoot(be, i);
          } catch (l) {}
        return !0;
      } finally {
        ((T.p = o), (P.T = r), wc(e, t));
      }
    }
    function Ac(e, t, n) {
      ((t = Kr(n, t)), null !== (e = _o(e, (t = Ba(e.stateNode, t, 2)), 2)) && (Te(e, 2), jc(e)));
    }
    function Cc(e, t, n) {
      if (3 === e.tag) Ac(e, e, n);
      else
        for (; null !== t;) {
          if (3 === t.tag) {
            Ac(t, e, n);
            break;
          }
          if (1 === t.tag) {
            var r = t.stateNode;
            if (
              "function" == typeof t.type.getDerivedStateFromError ||
              ("function" == typeof r.componentDidCatch && (null === Ml || !Ml.has(r)))
            ) {
              ((e = Kr(n, e)),
                null !== (r = _o(t, (n = Oa(2)), 2)) && (Pa(n, r, t, e), Te(r, 2), jc(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Fc(e, t, n) {
      var r = e.pingCache;
      if (null === r) {
        r = e.pingCache = new pl();
        var u = new Set();
        r.set(t, u);
      } else void 0 === (u = r.get(t)) && ((u = new Set()), r.set(t, u));
      u.has(n) || ((El = !0), u.add(n), (e = Sc.bind(null, e, t, n)), t.then(e, e));
    }
    function Sc(e, t, n) {
      var r = e.pingCache;
      (null !== r && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        ml === e &&
          (vl & n) === n &&
          (4 === Cl || (3 === Cl && (62914560 & vl) === vl && 300 > le() - Tl)
            ? !(2 & hl) && nc(e, 0)
            : (kl |= n),
          xl === vl && (xl = 0)),
        jc(e));
    }
    function kc(e, t) {
      (0 === t && (t = Oe()), null !== (e = Nr(e, t)) && (Te(e, t), jc(e)));
    }
    function Dc(e) {
      var t = e.memoizedState,
        n = 0;
      (null !== t && (n = t.retryLane), kc(e, n));
    }
    function xc(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            o = e.memoizedState;
          null !== o && (n = o.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(u(314));
      }
      (null !== r && r.delete(t), kc(e, n));
    }
    var Bc = null,
      Oc = null,
      Pc = !1,
      Tc = !1,
      Nc = !1,
      Rc = 0;
    function jc(e) {
      (e !== Oc && null === e.next && (null === Oc ? (Bc = Oc = e) : (Oc = Oc.next = e)),
        (Tc = !0),
        Pc ||
          ((Pc = !0),
          Sf(function () {
            6 & hl ? re(fe, Lc) : zc();
          })));
    }
    function Mc(e, t) {
      if (!Nc && Tc) {
        Nc = !0;
        do {
          for (var n = !1, r = Bc; null !== r;) {
            if (!t)
              if (0 !== e) {
                var u = r.pendingLanes;
                if (0 === u) var o = 0;
                else {
                  var i = r.suspendedLanes,
                    a = r.pingedLanes;
                  ((o = (1 << (31 - _e(42 | e) + 1)) - 1),
                    (o = 201326741 & (o &= u & ~(i & ~a)) ? (201326741 & o) | 1 : o ? 2 | o : 0));
                }
                0 !== o && ((n = !0), Wc(r, o));
              } else
                ((o = vl),
                  !(
                    3 &
                    (o = De(
                      r,
                      r === ml ? o : 0,
                      null !== r.cancelPendingCommit || -1 !== r.timeoutHandle,
                    ))
                  ) ||
                    xe(r, o) ||
                    ((n = !0), Wc(r, o)));
            r = r.next;
          }
        } while (n);
        Nc = !1;
      }
    }
    function Lc() {
      zc();
    }
    function zc() {
      Tc = Pc = !1;
      var e = 0;
      0 !== Rc &&
        (function () {
          var e = window.event;
          if (e && "popstate" === e.type) return e !== Ef && ((Ef = e), !0);
          return ((Ef = null), !1);
        })() &&
        (e = Rc);
      for (var t = le(), n = null, r = Bc; null !== r;) {
        var u = r.next,
          o = Uc(r, t);
        (0 === o
          ? ((r.next = null), null === n ? (Bc = u) : (n.next = u), null === u && (Oc = n))
          : ((n = r), (0 !== e || 3 & o) && (Tc = !0)),
          (r = u));
      }
      ((0 !== Ll && 5 !== Ll) || Mc(e, !1), 0 !== Rc && (Rc = 0));
    }
    function Uc(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          u = e.expirationTimes,
          o = -62914561 & e.pendingLanes;
        0 < o;
      ) {
        var i = 31 - _e(o),
          a = 1 << i,
          s = u[i];
        (-1 === s
          ? (0 !== (a & n) && 0 === (a & r)) || (u[i] = Be(a, t))
          : s <= t && (e.expiredLanes |= a),
          (o &= ~a));
      }
      if (
        ((n = vl),
        (n = De(
          e,
          e === (t = ml) ? n : 0,
          null !== e.cancelPendingCommit || -1 !== e.timeoutHandle,
        )),
        (r = e.callbackNode),
        0 === n || (e === t && (2 === bl || 9 === bl)) || null !== e.cancelPendingCommit)
      )
        return (
          null !== r && null !== r && oe(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(3 & n) || xe(e, n)) {
        if ((t = n & -n) === e.callbackPriority) return t;
        switch ((null !== r && oe(r), Le(n))) {
          case 2:
          case 8:
            n = de;
            break;
          case 32:
          default:
            n = pe;
            break;
          case 268435456:
            n = me;
        }
        return (
          (r = Ic.bind(null, e)),
          (n = re(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        null !== r && null !== r && oe(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function Ic(e, t) {
      if (0 !== Ll && 5 !== Ll) return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (_c() && e.callbackNode !== n) return null;
      var r = vl;
      return 0 ===
        (r = De(e, e === ml ? r : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle))
        ? null
        : (Xl(e, r, t),
          Uc(e, le()),
          null != e.callbackNode && e.callbackNode === n ? Ic.bind(null, e) : null);
    }
    function Wc(e, t) {
      if (_c()) return null;
      Xl(e, t, !0);
    }
    function $c() {
      if (0 === Rc) {
        var e = Vu;
        (0 === e && ((e = Ce), !(261888 & (Ce <<= 1)) && (Ce = 256)), (Rc = e));
      }
      return Rc;
    }
    function Vc(e) {
      return null == e || "symbol" == typeof e || "boolean" == typeof e
        ? null
        : "function" == typeof e
          ? e
          : Pt("" + e);
    }
    function Hc(e, t) {
      var n = t.ownerDocument.createElement("input");
      return (
        (n.name = t.name),
        (n.value = t.value),
        e.id && n.setAttribute("form", e.id),
        t.parentNode.insertBefore(n, t),
        (e = new FormData(e)),
        n.parentNode.removeChild(n),
        e
      );
    }
    for (var qc = 0; qc < Fr.length; qc++) {
      var Qc = Fr[qc];
      Sr(Qc.toLowerCase(), "on" + (Qc[0].toUpperCase() + Qc.slice(1)));
    }
    (Sr(vr, "onAnimationEnd"),
      Sr(br, "onAnimationIteration"),
      Sr(yr, "onAnimationStart"),
      Sr("dblclick", "onDoubleClick"),
      Sr("focusin", "onFocus"),
      Sr("focusout", "onBlur"),
      Sr(wr, "onTransitionRun"),
      Sr(_r, "onTransitionStart"),
      Sr(Er, "onTransitionCancel"),
      Sr(Ar, "onTransitionEnd"),
      ot("onMouseEnter", ["mouseout", "mouseover"]),
      ot("onMouseLeave", ["mouseout", "mouseover"]),
      ot("onPointerEnter", ["pointerout", "pointerover"]),
      ot("onPointerLeave", ["pointerout", "pointerover"]),
      ut(
        "onChange",
        "change click focusin focusout input keydown keyup selectionchange".split(" "),
      ),
      ut(
        "onSelect",
        "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
          " ",
        ),
      ),
      ut("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
      ut("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
      ut(
        "onCompositionStart",
        "compositionstart focusout keydown keypress keyup mousedown".split(" "),
      ),
      ut(
        "onCompositionUpdate",
        "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
      ));
    var Gc =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Kc = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gc),
      );
    function Xc(e, t) {
      t = !!(4 & t);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          u = r.event;
        r = r.listeners;
        e: {
          var o = void 0;
          if (t)
            for (var i = r.length - 1; 0 <= i; i--) {
              var a = r[i],
                s = a.instance,
                l = a.currentTarget;
              if (((a = a.listener), s !== o && u.isPropagationStopped())) break e;
              ((o = a), (u.currentTarget = l));
              try {
                o(u);
              } catch (c) {
                kr(c);
              }
              ((u.currentTarget = null), (o = s));
            }
          else
            for (i = 0; i < r.length; i++) {
              if (
                ((s = (a = r[i]).instance),
                (l = a.currentTarget),
                (a = a.listener),
                s !== o && u.isPropagationStopped())
              )
                break e;
              ((o = a), (u.currentTarget = l));
              try {
                o(u);
              } catch (c) {
                kr(c);
              }
              ((u.currentTarget = null), (o = s));
            }
        }
      }
    }
    function Yc(e, t) {
      var n = t[He];
      void 0 === n && (n = t[He] = new Set());
      var r = e + "__bubble";
      n.has(r) || (tf(t, e, 2, !1), n.add(r));
    }
    function Zc(e, t, n) {
      var r = 0;
      (t && (r |= 4), tf(n, e, r, t));
    }
    var Jc = "_reactListening" + Math.random().toString(36).slice(2);
    function ef(e) {
      if (!e[Jc]) {
        ((e[Jc] = !0),
          nt.forEach(function (t) {
            "selectionchange" !== t && (Kc.has(t) || Zc(t, !1, e), Zc(t, !0, e));
          }));
        var t = 9 === e.nodeType ? e : e.ownerDocument;
        null === t || t[Jc] || ((t[Jc] = !0), Zc("selectionchange", !1, t));
      }
    }
    function tf(e, t, n, r) {
      switch (Dd(t)) {
        case 2:
          var u = Ed;
          break;
        case 8:
          u = Ad;
          break;
        default:
          u = Cd;
      }
      ((n = u.bind(null, t, n, e)),
        (u = void 0),
        !$t || ("touchstart" !== t && "touchmove" !== t && "wheel" !== t) || (u = !0),
        r
          ? void 0 !== u
            ? e.addEventListener(t, n, { capture: !0, passive: u })
            : e.addEventListener(t, n, !0)
          : void 0 !== u
            ? e.addEventListener(t, n, { passive: u })
            : e.addEventListener(t, n, !1));
    }
    function nf(e, t, n, r, u) {
      var o = r;
      if (!(1 & t || 2 & t || null === r))
        e: for (;;) {
          if (null === r) return;
          var a = r.tag;
          if (3 === a || 4 === a) {
            var s = r.stateNode.containerInfo;
            if (s === u) break;
            if (4 === a)
              for (a = r.return; null !== a;) {
                var l = a.tag;
                if ((3 === l || 4 === l) && a.stateNode.containerInfo === u) return;
                a = a.return;
              }
            for (; null !== s;) {
              if (null === (a = Ye(s))) return;
              if (5 === (l = a.tag) || 6 === l || 26 === l || 27 === l) {
                r = o = a;
                continue e;
              }
              s = s.parentNode;
            }
          }
          r = r.return;
        }
      Ut(function () {
        var r = o,
          u = Rt(n),
          a = [];
        e: {
          var s = Cr.get(e);
          if (void 0 !== s) {
            var l = rn,
              c = e;
            switch (e) {
              case "keypress":
                if (0 === Kt(n)) break e;
              case "keydown":
              case "keyup":
                l = yn;
                break;
              case "focusin":
                ((c = "focus"), (l = cn));
                break;
              case "focusout":
                ((c = "blur"), (l = cn));
                break;
              case "beforeblur":
              case "afterblur":
                l = cn;
                break;
              case "click":
                if (2 === n.button) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                l = sn;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                l = ln;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                l = _n;
                break;
              case vr:
              case br:
              case yr:
                l = fn;
                break;
              case Ar:
                l = En;
                break;
              case "scroll":
              case "scrollend":
                l = on;
                break;
              case "wheel":
                l = An;
                break;
              case "copy":
              case "cut":
              case "paste":
                l = dn;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                l = wn;
                break;
              case "toggle":
              case "beforetoggle":
                l = Cn;
            }
            var f = !!(4 & t),
              d = !f && ("scroll" === e || "scrollend" === e),
              p = f ? (null !== s ? s + "Capture" : null) : s;
            f = [];
            for (var h, m = r; null !== m;) {
              var g = m;
              if (
                ((h = g.stateNode),
                (5 !== (g = g.tag) && 26 !== g && 27 !== g) ||
                  null === h ||
                  null === p ||
                  (null != (g = It(m, p)) && f.push(rf(m, g, h))),
                d)
              )
                break;
              m = m.return;
            }
            0 < f.length && ((s = new l(s, c, null, n, u)), a.push({ event: s, listeners: f }));
          }
        }
        if (!(7 & t)) {
          if (
            ((l = "mouseout" === e || "pointerout" === e),
            (!(s = "mouseover" === e || "pointerover" === e) ||
              n === Nt ||
              !(c = n.relatedTarget || n.fromElement) ||
              (!Ye(c) && !c[Ve])) &&
              (l || s) &&
              ((s =
                u.window === u
                  ? u
                  : (s = u.ownerDocument)
                    ? s.defaultView || s.parentWindow
                    : window),
              l
                ? ((l = r),
                  null !== (c = (c = n.relatedTarget || n.toElement) ? Ye(c) : null) &&
                    ((d = i(c)), (f = c.tag), c !== d || (5 !== f && 27 !== f && 6 !== f)) &&
                    (c = null))
                : ((l = null), (c = r)),
              l !== c))
          ) {
            if (
              ((f = sn),
              (g = "onMouseLeave"),
              (p = "onMouseEnter"),
              (m = "mouse"),
              ("pointerout" !== e && "pointerover" !== e) ||
                ((f = wn), (g = "onPointerLeave"), (p = "onPointerEnter"), (m = "pointer")),
              (d = null == l ? s : Je(l)),
              (h = null == c ? s : Je(c)),
              ((s = new f(g, m + "leave", l, n, u)).target = d),
              (s.relatedTarget = h),
              (g = null),
              Ye(u) === r &&
                (((f = new f(p, m + "enter", c, n, u)).target = h), (f.relatedTarget = d), (g = f)),
              (d = g),
              l && c)
            )
              e: {
                for (f = of, m = c, h = 0, g = p = l; g; g = f(g)) h++;
                g = 0;
                for (var v = m; v; v = f(v)) g++;
                for (; 0 < h - g;) ((p = f(p)), h--);
                for (; 0 < g - h;) ((m = f(m)), g--);
                for (; h--;) {
                  if (p === m || (null !== m && p === m.alternate)) {
                    f = p;
                    break e;
                  }
                  ((p = f(p)), (m = f(m)));
                }
                f = null;
              }
            else f = null;
            (null !== l && af(a, s, l, f, !1), null !== c && null !== d && af(a, d, c, f, !0));
          }
          if (
            "select" === (l = (s = r ? Je(r) : window).nodeName && s.nodeName.toLowerCase()) ||
            ("input" === l && "file" === s.type)
          )
            var b = Wn;
          else if (jn(s))
            if ($n) b = Zn;
            else {
              b = Xn;
              var y = Kn;
            }
          else
            !(l = s.nodeName) ||
            "input" !== l.toLowerCase() ||
            ("checkbox" !== s.type && "radio" !== s.type)
              ? r && xt(r.elementType) && (b = Wn)
              : (b = Yn);
          switch (
            (b && (b = b(e, r))
              ? Mn(a, b, n, u)
              : (y && y(e, s, r),
                "focusout" === e &&
                  r &&
                  "number" === s.type &&
                  null != r.memoizedProps.value &&
                  _t(s, "number", s.value)),
            (y = r ? Je(r) : window),
            e)
          ) {
            case "focusin":
              (jn(y) || "true" === y.contentEditable) && ((ar = y), (sr = r), (lr = null));
              break;
            case "focusout":
              lr = sr = ar = null;
              break;
            case "mousedown":
              cr = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((cr = !1), fr(a, n, u));
              break;
            case "selectionchange":
              if (ir) break;
            case "keydown":
            case "keyup":
              fr(a, n, u);
          }
          var w;
          if (Sn)
            e: {
              switch (e) {
                case "compositionstart":
                  var _ = "onCompositionStart";
                  break e;
                case "compositionend":
                  _ = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  _ = "onCompositionUpdate";
                  break e;
              }
              _ = void 0;
            }
          else
            Nn
              ? Pn(e, n) && (_ = "onCompositionEnd")
              : "keydown" === e && 229 === n.keyCode && (_ = "onCompositionStart");
          (_ &&
            (xn &&
              "ko" !== n.locale &&
              (Nn || "onCompositionStart" !== _
                ? "onCompositionEnd" === _ && Nn && (w = Gt())
                : ((qt = "value" in (Ht = u) ? Ht.value : Ht.textContent), (Nn = !0))),
            0 < (y = uf(r, _)).length &&
              ((_ = new pn(_, e, null, n, u)),
              a.push({ event: _, listeners: y }),
              w ? (_.data = w) : null !== (w = Tn(n)) && (_.data = w))),
            (w = Dn
              ? (function (e, t) {
                  switch (e) {
                    case "compositionend":
                      return Tn(t);
                    case "keypress":
                      return 32 !== t.which ? null : ((On = !0), Bn);
                    case "textInput":
                      return (e = t.data) === Bn && On ? null : e;
                    default:
                      return null;
                  }
                })(e, n)
              : (function (e, t) {
                  if (Nn)
                    return "compositionend" === e || (!Sn && Pn(e, t))
                      ? ((e = Gt()), (Qt = qt = Ht = null), (Nn = !1), e)
                      : null;
                  switch (e) {
                    case "paste":
                    default:
                      return null;
                    case "keypress":
                      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
                        if (t.char && 1 < t.char.length) return t.char;
                        if (t.which) return String.fromCharCode(t.which);
                      }
                      return null;
                    case "compositionend":
                      return xn && "ko" !== t.locale ? null : t.data;
                  }
                })(e, n)) &&
              0 < (_ = uf(r, "onBeforeInput")).length &&
              ((y = new pn("onBeforeInput", "beforeinput", null, n, u)),
              a.push({ event: y, listeners: _ }),
              (y.data = w)),
            (function (e, t, n, r, u) {
              if ("submit" === t && n && n.stateNode === u) {
                var o = Vc((u[$e] || null).action),
                  i = r.submitter;
                i &&
                  null !==
                    (t = (t = i[$e] || null) ? Vc(t.formAction) : i.getAttribute("formAction")) &&
                  ((o = t), (i = null));
                var a = new rn("action", "action", null, r, u);
                e.push({
                  event: a,
                  listeners: [
                    {
                      instance: null,
                      listener: function () {
                        if (r.defaultPrevented) {
                          if (0 !== Rc) {
                            var e = i ? Hc(u, i) : new FormData(u);
                            na(n, { pending: !0, data: e, method: u.method, action: o }, null, e);
                          }
                        } else
                          "function" == typeof o &&
                            (a.preventDefault(),
                            (e = i ? Hc(u, i) : new FormData(u)),
                            na(n, { pending: !0, data: e, method: u.method, action: o }, o, e));
                      },
                      currentTarget: u,
                    },
                  ],
                });
              }
            })(a, e, r, n, u));
        }
        Xc(a, t);
      });
    }
    function rf(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function uf(e, t) {
      for (var n = t + "Capture", r = []; null !== e;) {
        var u = e,
          o = u.stateNode;
        if (
          ((5 !== (u = u.tag) && 26 !== u && 27 !== u) ||
            null === o ||
            (null != (u = It(e, n)) && r.unshift(rf(e, u, o)),
            null != (u = It(e, t)) && r.push(rf(e, u, o))),
          3 === e.tag)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function of(e) {
      if (null === e) return null;
      do {
        e = e.return;
      } while (e && 5 !== e.tag && 27 !== e.tag);
      return e || null;
    }
    function af(e, t, n, r, u) {
      for (var o = t._reactName, i = []; null !== n && n !== r;) {
        var a = n,
          s = a.alternate,
          l = a.stateNode;
        if (((a = a.tag), null !== s && s === r)) break;
        ((5 !== a && 26 !== a && 27 !== a) ||
          null === l ||
          ((s = l),
          u
            ? null != (l = It(n, o)) && i.unshift(rf(n, l, s))
            : u || (null != (l = It(n, o)) && i.push(rf(n, l, s)))),
          (n = n.return));
      }
      0 !== i.length && e.push({ event: t, listeners: i });
    }
    var sf = /\r\n?/g,
      lf = /\u0000|\uFFFD/g;
    function cf(e) {
      return ("string" == typeof e ? e : "" + e).replace(sf, "\n").replace(lf, "");
    }
    function ff(e, t) {
      return ((t = cf(t)), cf(e) === t);
    }
    function df(e, t, n, r, o, i) {
      switch (n) {
        case "children":
          "string" == typeof r
            ? "body" === t || ("textarea" === t && "" === r) || Ft(e, r)
            : ("number" == typeof r || "bigint" == typeof r) && "body" !== t && Ft(e, "" + r);
          break;
        case "className":
          ct(e, "class", r);
          break;
        case "tabIndex":
          ct(e, "tabindex", r);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          ct(e, n, r);
          break;
        case "style":
          Dt(e, r, i);
          break;
        case "data":
          if ("object" !== t) {
            ct(e, "data", r);
            break;
          }
        case "src":
        case "href":
          if ("" === r && ("a" !== t || "href" !== n)) {
            e.removeAttribute(n);
            break;
          }
          if (
            null == r ||
            "function" == typeof r ||
            "symbol" == typeof r ||
            "boolean" == typeof r
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = Pt("" + r)), e.setAttribute(n, r));
          break;
        case "action":
        case "formAction":
          if ("function" == typeof r) {
            e.setAttribute(
              n,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          }
          if (
            ("function" == typeof i &&
              ("formAction" === n
                ? ("input" !== t && df(e, t, "name", o.name, o, null),
                  df(e, t, "formEncType", o.formEncType, o, null),
                  df(e, t, "formMethod", o.formMethod, o, null),
                  df(e, t, "formTarget", o.formTarget, o, null))
                : (df(e, t, "encType", o.encType, o, null),
                  df(e, t, "method", o.method, o, null),
                  df(e, t, "target", o.target, o, null))),
            null == r || "symbol" == typeof r || "boolean" == typeof r)
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = Pt("" + r)), e.setAttribute(n, r));
          break;
        case "onClick":
          null != r && (e.onclick = Tt);
          break;
        case "onScroll":
          null != r && Yc("scroll", e);
          break;
        case "onScrollEnd":
          null != r && Yc("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (null != r) {
            if ("object" != typeof r || !("__html" in r)) throw Error(u(61));
            if (null != (n = r.__html)) {
              if (null != o.children) throw Error(u(60));
              e.innerHTML = n;
            }
          }
          break;
        case "multiple":
          e.multiple = r && "function" != typeof r && "symbol" != typeof r;
          break;
        case "muted":
          e.muted = r && "function" != typeof r && "symbol" != typeof r;
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            null == r ||
            "function" == typeof r ||
            "boolean" == typeof r ||
            "symbol" == typeof r
          ) {
            e.removeAttribute("xlink:href");
            break;
          }
          ((n = Pt("" + r)), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          null != r && "function" != typeof r && "symbol" != typeof r
            ? e.setAttribute(n, "" + r)
            : e.removeAttribute(n);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          r && "function" != typeof r && "symbol" != typeof r
            ? e.setAttribute(n, "")
            : e.removeAttribute(n);
          break;
        case "capture":
        case "download":
          !0 === r
            ? e.setAttribute(n, "")
            : !1 !== r && null != r && "function" != typeof r && "symbol" != typeof r
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          null != r && "function" != typeof r && "symbol" != typeof r && !isNaN(r) && 1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case "rowSpan":
        case "start":
          null == r || "function" == typeof r || "symbol" == typeof r || isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case "popover":
          (Yc("beforetoggle", e), Yc("toggle", e), lt(e, "popover", r));
          break;
        case "xlinkActuate":
          ft(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
          break;
        case "xlinkArcrole":
          ft(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
          break;
        case "xlinkRole":
          ft(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
          break;
        case "xlinkShow":
          ft(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
          break;
        case "xlinkTitle":
          ft(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
          break;
        case "xlinkType":
          ft(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
          break;
        case "xmlBase":
          ft(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
          break;
        case "xmlLang":
          ft(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
          break;
        case "xmlSpace":
          ft(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
          break;
        case "is":
          lt(e, "is", r);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < n.length) || ("o" !== n[0] && "O" !== n[0]) || ("n" !== n[1] && "N" !== n[1])) &&
            lt(e, (n = Bt.get(n) || n), r);
      }
    }
    function pf(e, t, n, r, o, i) {
      switch (n) {
        case "style":
          Dt(e, r, i);
          break;
        case "dangerouslySetInnerHTML":
          if (null != r) {
            if ("object" != typeof r || !("__html" in r)) throw Error(u(61));
            if (null != (n = r.__html)) {
              if (null != o.children) throw Error(u(60));
              e.innerHTML = n;
            }
          }
          break;
        case "children":
          "string" == typeof r
            ? Ft(e, r)
            : ("number" == typeof r || "bigint" == typeof r) && Ft(e, "" + r);
          break;
        case "onScroll":
          null != r && Yc("scroll", e);
          break;
        case "onScrollEnd":
          null != r && Yc("scrollend", e);
          break;
        case "onClick":
          null != r && (e.onclick = Tt);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
        case "innerText":
        case "textContent":
          break;
        default:
          rt.hasOwnProperty(n) ||
            ("o" !== n[0] ||
            "n" !== n[1] ||
            ((o = n.endsWith("Capture")),
            (t = n.slice(2, o ? n.length - 7 : void 0)),
            "function" == typeof (i = null != (i = e[$e] || null) ? i[n] : null) &&
              e.removeEventListener(t, i, o),
            "function" != typeof r)
              ? n in e
                ? (e[n] = r)
                : !0 === r
                  ? e.setAttribute(n, "")
                  : lt(e, n, r)
              : ("function" != typeof i &&
                  null !== i &&
                  (n in e ? (e[n] = null) : e.hasAttribute(n) && e.removeAttribute(n)),
                e.addEventListener(t, r, o)));
      }
    }
    function hf(e, t, n) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (Yc("error", e), Yc("load", e));
          var r,
            o = !1,
            i = !1;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var a = n[r];
              if (null != a)
                switch (r) {
                  case "src":
                    o = !0;
                    break;
                  case "srcSet":
                    i = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(u(137, t));
                  default:
                    df(e, t, r, a, n, null);
                }
            }
          return (
            i && df(e, t, "srcSet", n.srcSet, n, null),
            void (o && df(e, t, "src", n.src, n, null))
          );
        case "input":
          Yc("invalid", e);
          var s = (r = a = i = null),
            l = null,
            c = null;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var f = n[o];
              if (null != f)
                switch (o) {
                  case "name":
                    i = f;
                    break;
                  case "type":
                    a = f;
                    break;
                  case "checked":
                    l = f;
                    break;
                  case "defaultChecked":
                    c = f;
                    break;
                  case "value":
                    r = f;
                    break;
                  case "defaultValue":
                    s = f;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (null != f) throw Error(u(137, t));
                    break;
                  default:
                    df(e, t, o, f, n, null);
                }
            }
          return void wt(e, r, s, l, c, a, i, !1);
        case "select":
          for (i in (Yc("invalid", e), (o = a = r = null), n))
            if (n.hasOwnProperty(i) && null != (s = n[i]))
              switch (i) {
                case "value":
                  r = s;
                  break;
                case "defaultValue":
                  a = s;
                  break;
                case "multiple":
                  o = s;
                default:
                  df(e, t, i, s, n, null);
              }
          return (
            (t = r),
            (n = a),
            (e.multiple = !!o),
            void (null != t ? Et(e, !!o, t, !1) : null != n && Et(e, !!o, n, !0))
          );
        case "textarea":
          for (a in (Yc("invalid", e), (r = i = o = null), n))
            if (n.hasOwnProperty(a) && null != (s = n[a]))
              switch (a) {
                case "value":
                  o = s;
                  break;
                case "defaultValue":
                  i = s;
                  break;
                case "children":
                  r = s;
                  break;
                case "dangerouslySetInnerHTML":
                  if (null != s) throw Error(u(91));
                  break;
                default:
                  df(e, t, a, s, n, null);
              }
          return void Ct(e, o, i, r);
        case "option":
          for (l in n)
            if (n.hasOwnProperty(l) && null != (o = n[l]))
              if ("selected" === l)
                e.selected = o && "function" != typeof o && "symbol" != typeof o;
              else df(e, t, l, o, n, null);
          return;
        case "dialog":
          (Yc("beforetoggle", e), Yc("toggle", e), Yc("cancel", e), Yc("close", e));
          break;
        case "iframe":
        case "object":
          Yc("load", e);
          break;
        case "video":
        case "audio":
          for (o = 0; o < Gc.length; o++) Yc(Gc[o], e);
          break;
        case "image":
          (Yc("error", e), Yc("load", e));
          break;
        case "details":
          Yc("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          (Yc("error", e), Yc("load", e));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (c in n)
            if (n.hasOwnProperty(c) && null != (o = n[c]))
              switch (c) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  df(e, t, c, o, n, null);
              }
          return;
        default:
          if (xt(t)) {
            for (f in n) n.hasOwnProperty(f) && void 0 !== (o = n[f]) && pf(e, t, f, o, n, void 0);
            return;
          }
      }
      for (s in n) n.hasOwnProperty(s) && null != (o = n[s]) && df(e, t, s, o, n, null);
    }
    function mf(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    var gf = null,
      vf = null;
    function bf(e) {
      return 9 === e.nodeType ? e : e.ownerDocument;
    }
    function yf(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function wf(e, t) {
      if (0 === e)
        switch (t) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return 1 === e && "foreignObject" === t ? 0 : e;
    }
    function _f(e, t) {
      return (
        "textarea" === e ||
        "noscript" === e ||
        "string" == typeof t.children ||
        "number" == typeof t.children ||
        "bigint" == typeof t.children ||
        ("object" == typeof t.dangerouslySetInnerHTML &&
          null !== t.dangerouslySetInnerHTML &&
          null != t.dangerouslySetInnerHTML.__html)
      );
    }
    var Ef = null;
    var Af = "function" == typeof setTimeout ? setTimeout : void 0,
      Cf = "function" == typeof clearTimeout ? clearTimeout : void 0,
      Ff = "function" == typeof Promise ? Promise : void 0,
      Sf =
        "function" == typeof queueMicrotask
          ? queueMicrotask
          : void 0 !== Ff
            ? function (e) {
                return Ff.resolve(null).then(e).catch(kf);
              }
            : Af;
    function kf(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Df(e) {
      return "head" === e;
    }
    function xf(e, t) {
      var n = t,
        r = 0;
      do {
        var u = n.nextSibling;
        if ((e.removeChild(n), u && 8 === u.nodeType))
          if ("/$" === (n = u.data) || "/&" === n) {
            if (0 === r) return (e.removeChild(u), void qd(t));
            r--;
          } else if ("$" === n || "$?" === n || "$~" === n || "$!" === n || "&" === n) r++;
          else if ("html" === n) Uf(e.ownerDocument.documentElement);
          else if ("head" === n) {
            Uf((n = e.ownerDocument.head));
            for (var o = n.firstChild; o;) {
              var i = o.nextSibling,
                a = o.nodeName;
              (o[Ke] ||
                "SCRIPT" === a ||
                "STYLE" === a ||
                ("LINK" === a && "stylesheet" === o.rel.toLowerCase()) ||
                n.removeChild(o),
                (o = i));
            }
          } else "body" === n && Uf(e.ownerDocument.body);
        n = u;
      } while (n);
      qd(t);
    }
    function Bf(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (1 === n.nodeType
            ? t
              ? ((n._stashedDisplay = n.style.display), (n.style.display = "none"))
              : ((n.style.display = n._stashedDisplay || ""),
                "" === n.getAttribute("style") && n.removeAttribute("style"))
            : 3 === n.nodeType &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
                : (n.nodeValue = n._stashedText || "")),
          r && 8 === r.nodeType)
        )
          if ("/$" === (n = r.data)) {
            if (0 === e) break;
            e--;
          } else ("$" !== n && "$?" !== n && "$~" !== n && "$!" !== n) || e++;
        n = r;
      } while (n);
    }
    function Of(e) {
      var t = e.firstChild;
      for (t && 10 === t.nodeType && (t = t.nextSibling); t;) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Of(n), Xe(n));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if ("stylesheet" === n.rel.toLowerCase()) continue;
        }
        e.removeChild(n);
      }
    }
    function Pf(e, t) {
      for (; 8 !== e.nodeType;) {
        if ((1 !== e.nodeType || "INPUT" !== e.nodeName || "hidden" !== e.type) && !t) return null;
        if (null === (e = Rf(e.nextSibling))) return null;
      }
      return e;
    }
    function Tf(e) {
      return "$?" === e.data || "$~" === e.data;
    }
    function Nf(e) {
      return "$!" === e.data || ("$?" === e.data && "loading" !== e.ownerDocument.readyState);
    }
    function Rf(e) {
      for (; null != e; e = e.nextSibling) {
        var t = e.nodeType;
        if (1 === t || 3 === t) break;
        if (8 === t) {
          if (
            "$" === (t = e.data) ||
            "$!" === t ||
            "$?" === t ||
            "$~" === t ||
            "&" === t ||
            "F!" === t ||
            "F" === t
          )
            break;
          if ("/$" === t || "/&" === t) return null;
        }
      }
      return e;
    }
    var jf = null;
    function Mf(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (8 === e.nodeType) {
          var n = e.data;
          if ("/$" === n || "/&" === n) {
            if (0 === t) return Rf(e.nextSibling);
            t--;
          } else ("$" !== n && "$!" !== n && "$?" !== n && "$~" !== n && "&" !== n) || t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Lf(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (8 === e.nodeType) {
          var n = e.data;
          if ("$" === n || "$!" === n || "$?" === n || "$~" === n || "&" === n) {
            if (0 === t) return e;
            t--;
          } else ("/$" !== n && "/&" !== n) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function zf(e, t, n) {
      switch (((t = bf(n)), e)) {
        case "html":
          if (!(e = t.documentElement)) throw Error(u(452));
          return e;
        case "head":
          if (!(e = t.head)) throw Error(u(453));
          return e;
        case "body":
          if (!(e = t.body)) throw Error(u(454));
          return e;
        default:
          throw Error(u(451));
      }
    }
    function Uf(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      Xe(e);
    }
    var If = new Map(),
      Wf = new Set();
    function $f(e) {
      return "function" == typeof e.getRootNode
        ? e.getRootNode()
        : 9 === e.nodeType
          ? e
          : e.ownerDocument;
    }
    var Vf = T.d;
    T.d = {
      f: function () {
        var e = Vf.f(),
          t = ec();
        return e || t;
      },
      r: function (e) {
        var t = Ze(e);
        null !== t && 5 === t.tag && "form" === t.type ? ua(t) : Vf.r(e);
      },
      D: function (e) {
        (Vf.D(e), qf("dns-prefetch", e, null));
      },
      C: function (e, t) {
        (Vf.C(e, t), qf("preconnect", e, t));
      },
      L: function (e, t, n) {
        Vf.L(e, t, n);
        var r = Hf;
        if (r && e && t) {
          var u = 'link[rel="preload"][as="' + bt(t) + '"]';
          "image" === t && n && n.imageSrcSet
            ? ((u += '[imagesrcset="' + bt(n.imageSrcSet) + '"]'),
              "string" == typeof n.imageSizes && (u += '[imagesizes="' + bt(n.imageSizes) + '"]'))
            : (u += '[href="' + bt(e) + '"]');
          var o = u;
          switch (t) {
            case "style":
              o = Gf(e);
              break;
            case "script":
              o = Yf(e);
          }
          If.has(o) ||
            ((e = f(
              { rel: "preload", href: "image" === t && n && n.imageSrcSet ? void 0 : e, as: t },
              n,
            )),
            If.set(o, e),
            null !== r.querySelector(u) ||
              ("style" === t && r.querySelector(Kf(o))) ||
              ("script" === t && r.querySelector(Zf(o))) ||
              (hf((t = r.createElement("link")), "link", e), tt(t), r.head.appendChild(t)));
        }
      },
      m: function (e, t) {
        Vf.m(e, t);
        var n = Hf;
        if (n && e) {
          var r = t && "string" == typeof t.as ? t.as : "script",
            u = 'link[rel="modulepreload"][as="' + bt(r) + '"][href="' + bt(e) + '"]',
            o = u;
          switch (r) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              o = Yf(e);
          }
          if (
            !If.has(o) &&
            ((e = f({ rel: "modulepreload", href: e }, t)),
            If.set(o, e),
            null === n.querySelector(u))
          ) {
            switch (r) {
              case "audioworklet":
              case "paintworklet":
              case "serviceworker":
              case "sharedworker":
              case "worker":
              case "script":
                if (n.querySelector(Zf(o))) return;
            }
            (hf((r = n.createElement("link")), "link", e), tt(r), n.head.appendChild(r));
          }
        }
      },
      X: function (e, t) {
        Vf.X(e, t);
        var n = Hf;
        if (n && e) {
          var r = et(n).hoistableScripts,
            u = Yf(e),
            o = r.get(u);
          o ||
            ((o = n.querySelector(Zf(u))) ||
              ((e = f({ src: e, async: !0 }, t)),
              (t = If.get(u)) && nd(e, t),
              tt((o = n.createElement("script"))),
              hf(o, "link", e),
              n.head.appendChild(o)),
            (o = { type: "script", instance: o, count: 1, state: null }),
            r.set(u, o));
        }
      },
      S: function (e, t, n) {
        Vf.S(e, t, n);
        var r = Hf;
        if (r && e) {
          var u = et(r).hoistableStyles,
            o = Gf(e);
          t = t || "default";
          var i = u.get(o);
          if (!i) {
            var a = { loading: 0, preload: null };
            if ((i = r.querySelector(Kf(o)))) a.loading = 5;
            else {
              ((e = f({ rel: "stylesheet", href: e, "data-precedence": t }, n)),
                (n = If.get(o)) && td(e, n));
              var s = (i = r.createElement("link"));
              (tt(s),
                hf(s, "link", e),
                (s._p = new Promise(function (e, t) {
                  ((s.onload = e), (s.onerror = t));
                })),
                s.addEventListener("load", function () {
                  a.loading |= 1;
                }),
                s.addEventListener("error", function () {
                  a.loading |= 2;
                }),
                (a.loading |= 4),
                ed(i, t, r));
            }
            ((i = { type: "stylesheet", instance: i, count: 1, state: a }), u.set(o, i));
          }
        }
      },
      M: function (e, t) {
        Vf.M(e, t);
        var n = Hf;
        if (n && e) {
          var r = et(n).hoistableScripts,
            u = Yf(e),
            o = r.get(u);
          o ||
            ((o = n.querySelector(Zf(u))) ||
              ((e = f({ src: e, async: !0, type: "module" }, t)),
              (t = If.get(u)) && nd(e, t),
              tt((o = n.createElement("script"))),
              hf(o, "link", e),
              n.head.appendChild(o)),
            (o = { type: "script", instance: o, count: 1, state: null }),
            r.set(u, o));
        }
      },
    };
    var Hf = "undefined" == typeof document ? null : document;
    function qf(e, t, n) {
      var r = Hf;
      if (r && "string" == typeof t && t) {
        var u = bt(t);
        ((u = 'link[rel="' + e + '"][href="' + u + '"]'),
          "string" == typeof n && (u += '[crossorigin="' + n + '"]'),
          Wf.has(u) ||
            (Wf.add(u),
            (e = { rel: e, crossOrigin: n, href: t }),
            null === r.querySelector(u) &&
              (hf((t = r.createElement("link")), "link", e), tt(t), r.head.appendChild(t))));
      }
    }
    function Qf(e, t, n, r) {
      var o,
        i,
        a,
        s,
        l = (l = V.current) ? $f(l) : null;
      if (!l) throw Error(u(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return "string" == typeof n.precedence && "string" == typeof n.href
            ? ((t = Gf(n.href)),
              (r = (n = et(l).hoistableStyles).get(t)) ||
                ((r = { type: "style", instance: null, count: 0, state: null }), n.set(t, r)),
              r)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            "stylesheet" === n.rel &&
            "string" == typeof n.href &&
            "string" == typeof n.precedence
          ) {
            e = Gf(n.href);
            var c = et(l).hoistableStyles,
              f = c.get(e);
            if (
              (f ||
                ((l = l.ownerDocument || l),
                (f = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                c.set(e, f),
                (c = l.querySelector(Kf(e))) && !c._p && ((f.instance = c), (f.state.loading = 5)),
                If.has(e) ||
                  ((n = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy,
                  }),
                  If.set(e, n),
                  c ||
                    ((o = l),
                    (i = e),
                    (a = n),
                    (s = f.state),
                    o.querySelector('link[rel="preload"][as="style"][' + i + "]")
                      ? (s.loading = 1)
                      : ((i = o.createElement("link")),
                        (s.preload = i),
                        i.addEventListener("load", function () {
                          return (s.loading |= 1);
                        }),
                        i.addEventListener("error", function () {
                          return (s.loading |= 2);
                        }),
                        hf(i, "link", a),
                        tt(i),
                        o.head.appendChild(i))))),
              t && null === r)
            )
              throw Error(u(528, ""));
            return f;
          }
          if (t && null !== r) throw Error(u(529, ""));
          return null;
        case "script":
          return (
            (t = n.async),
            "string" == typeof (n = n.src) && t && "function" != typeof t && "symbol" != typeof t
              ? ((t = Yf(n)),
                (r = (n = et(l).hoistableScripts).get(t)) ||
                  ((r = { type: "script", instance: null, count: 0, state: null }), n.set(t, r)),
                r)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(u(444, e));
      }
    }
    function Gf(e) {
      return 'href="' + bt(e) + '"';
    }
    function Kf(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Xf(e) {
      return f({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Yf(e) {
      return '[src="' + bt(e) + '"]';
    }
    function Zf(e) {
      return "script[async]" + e;
    }
    function Jf(e, t, n) {
      if ((t.count++, null === t.instance))
        switch (t.type) {
          case "style":
            var r = e.querySelector('style[data-href~="' + bt(n.href) + '"]');
            if (r) return ((t.instance = r), tt(r), r);
            var o = f({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              tt((r = (e.ownerDocument || e).createElement("style"))),
              hf(r, "style", o),
              ed(r, n.precedence, e),
              (t.instance = r)
            );
          case "stylesheet":
            o = Gf(n.href);
            var i = e.querySelector(Kf(o));
            if (i) return ((t.state.loading |= 4), (t.instance = i), tt(i), i);
            ((r = Xf(n)),
              (o = If.get(o)) && td(r, o),
              tt((i = (e.ownerDocument || e).createElement("link"))));
            var a = i;
            return (
              (a._p = new Promise(function (e, t) {
                ((a.onload = e), (a.onerror = t));
              })),
              hf(i, "link", r),
              (t.state.loading |= 4),
              ed(i, n.precedence, e),
              (t.instance = i)
            );
          case "script":
            return (
              (i = Yf(n.src)),
              (o = e.querySelector(Zf(i)))
                ? ((t.instance = o), tt(o), o)
                : ((r = n),
                  (o = If.get(i)) && nd((r = f({}, n)), o),
                  tt((o = (e = e.ownerDocument || e).createElement("script"))),
                  hf(o, "link", r),
                  e.head.appendChild(o),
                  (t.instance = o))
            );
          case "void":
            return null;
          default:
            throw Error(u(443, t.type));
        }
      else
        "stylesheet" === t.type &&
          !(4 & t.state.loading) &&
          ((r = t.instance), (t.state.loading |= 4), ed(r, n.precedence, e));
      return t.instance;
    }
    function ed(e, t, n) {
      for (
        var r = n.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          u = r.length ? r[r.length - 1] : null,
          o = u,
          i = 0;
        i < r.length;
        i++
      ) {
        var a = r[i];
        if (a.dataset.precedence === t) o = a;
        else if (o !== u) break;
      }
      o
        ? o.parentNode.insertBefore(e, o.nextSibling)
        : (t = 9 === n.nodeType ? n.head : n).insertBefore(e, t.firstChild);
    }
    function td(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function nd(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var rd = null;
    function ud(e, t, n) {
      if (null === rd) {
        var r = new Map(),
          u = (rd = new Map());
        u.set(n, r);
      } else (r = (u = rd).get(n)) || ((r = new Map()), u.set(n, r));
      if (r.has(e)) return r;
      for (r.set(e, null), n = n.getElementsByTagName(e), u = 0; u < n.length; u++) {
        var o = n[u];
        if (
          !(o[Ke] || o[We] || ("link" === e && "stylesheet" === o.getAttribute("rel"))) &&
          "http://www.w3.org/2000/svg" !== o.namespaceURI
        ) {
          var i = o.getAttribute(t) || "";
          i = e + i;
          var a = r.get(i);
          a ? a.push(o) : r.set(i, [o]);
        }
      }
      return r;
    }
    function od(e, t, n) {
      (e = e.ownerDocument || e).head.insertBefore(
        n,
        "title" === t ? e.querySelector("head > title") : null,
      );
    }
    function id(e) {
      return !!("stylesheet" !== e.type || 3 & e.state.loading);
    }
    var ad = 0;
    function sd() {
      if ((this.count--, 0 === this.count && (0 === this.imgCount || !this.waitingForImages)))
        if (this.stylesheets) cd(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          ((this.unsuspend = null), e());
        }
    }
    var ld = null;
    function cd(e, t) {
      ((e.stylesheets = null),
        null !== e.unsuspend &&
          (e.count++, (ld = new Map()), t.forEach(fd, e), (ld = null), sd.call(e)));
    }
    function fd(e, t) {
      if (!(4 & t.state.loading)) {
        var n = ld.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), ld.set(e, n));
          for (
            var u = e.querySelectorAll("link[data-precedence],style[data-precedence]"), o = 0;
            o < u.length;
            o++
          ) {
            var i = u[o];
            ("LINK" !== i.nodeName && "not all" === i.getAttribute("media")) ||
              (n.set(i.dataset.precedence, i), (r = i));
          }
          r && n.set(null, r);
        }
        ((i = (u = t.instance).getAttribute("data-precedence")),
          (o = n.get(i) || r) === r && n.set(null, u),
          n.set(i, u),
          this.count++,
          (r = sd.bind(this)),
          u.addEventListener("load", r),
          u.addEventListener("error", r),
          o
            ? o.parentNode.insertBefore(u, o.nextSibling)
            : (e = 9 === e.nodeType ? e.head : e).insertBefore(u, e.firstChild),
          (t.state.loading |= 4));
      }
    }
    var dd = {
      $$typeof: y,
      Provider: null,
      Consumer: null,
      _currentValue: N,
      _currentValue2: N,
      _threadCount: 0,
    };
    function pd(e, t, n, r, u, o, i, a, s) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = Pe(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Pe(0)),
        (this.hiddenUpdates = Pe(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = u),
        (this.onCaughtError = o),
        (this.onRecoverableError = i),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = s),
        (this.incompleteTransitions = new Map()));
    }
    function hd(e, t, n, r, u, o, i, a, s, l, c, f) {
      return (
        (e = new pd(e, t, n, i, s, l, c, f, a)),
        (t = 1),
        !0 === o && (t |= 24),
        (o = zr(3, null, null, t)),
        (e.current = o),
        (o.stateNode = e),
        (t = Uu()).refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (o.memoizedState = { element: r, isDehydrated: n, cache: t }),
        bo(o),
        e
      );
    }
    function md(e) {
      return e ? (e = Mr) : Mr;
    }
    function gd(e, t, n, r, u, o) {
      ((u = md(u)),
        null === r.context ? (r.context = u) : (r.pendingContext = u),
        ((r = wo(t)).payload = { element: n }),
        null !== (o = void 0 === o ? null : o) && (r.callback = o),
        null !== (n = _o(e, r, t)) && (Kl(n, 0, t), Eo(n, e, t)));
    }
    function vd(e, t) {
      if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
        var n = e.retryLane;
        e.retryLane = 0 !== n && n < t ? n : t;
      }
    }
    function bd(e, t) {
      (vd(e, t), (e = e.alternate) && vd(e, t));
    }
    function yd(e) {
      if (13 === e.tag || 31 === e.tag) {
        var t = Nr(e, 67108864);
        (null !== t && Kl(t, 0, 67108864), bd(e, 67108864));
      }
    }
    function wd(e) {
      if (13 === e.tag || 31 === e.tag) {
        var t = Ql(),
          n = Nr(e, (t = Me(t)));
        (null !== n && Kl(n, 0, t), bd(e, t));
      }
    }
    var _d = !0;
    function Ed(e, t, n, r) {
      var u = P.T;
      P.T = null;
      var o = T.p;
      try {
        ((T.p = 2), Cd(e, t, n, r));
      } finally {
        ((T.p = o), (P.T = u));
      }
    }
    function Ad(e, t, n, r) {
      var u = P.T;
      P.T = null;
      var o = T.p;
      try {
        ((T.p = 8), Cd(e, t, n, r));
      } finally {
        ((T.p = o), (P.T = u));
      }
    }
    function Cd(e, t, n, r) {
      if (_d) {
        var u = Fd(r);
        if (null === u) (nf(e, t, r, Sd, n), Md(e, r));
        else if (
          (function (e, t, n, r, u) {
            switch (t) {
              case "focusin":
                return ((Bd = Ld(Bd, e, t, n, r, u)), !0);
              case "dragenter":
                return ((Od = Ld(Od, e, t, n, r, u)), !0);
              case "mouseover":
                return ((Pd = Ld(Pd, e, t, n, r, u)), !0);
              case "pointerover":
                var o = u.pointerId;
                return (Td.set(o, Ld(Td.get(o) || null, e, t, n, r, u)), !0);
              case "gotpointercapture":
                return ((o = u.pointerId), Nd.set(o, Ld(Nd.get(o) || null, e, t, n, r, u)), !0);
            }
            return !1;
          })(u, e, t, n, r)
        )
          r.stopPropagation();
        else if ((Md(e, r), 4 & t && -1 < jd.indexOf(e))) {
          for (; null !== u;) {
            var o = Ze(u);
            if (null !== o)
              switch (o.tag) {
                case 3:
                  if ((o = o.stateNode).current.memoizedState.isDehydrated) {
                    var i = ke(o.pendingLanes);
                    if (0 !== i) {
                      var a = o;
                      for (a.pendingLanes |= 2, a.entangledLanes |= 2; i;) {
                        var s = 1 << (31 - _e(i));
                        ((a.entanglements[1] |= s), (i &= ~s));
                      }
                      (jc(o), !(6 & hl) && ((Rl = le() + 500), Mc(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  (null !== (a = Nr(o, 2)) && Kl(a, 0, 2), ec(), bd(o, 2));
              }
            if ((null === (o = Fd(r)) && nf(e, t, r, Sd, n), o === u)) break;
            u = o;
          }
          null !== u && r.stopPropagation();
        } else nf(e, t, r, null, n);
      }
    }
    function Fd(e) {
      return kd((e = Rt(e)));
    }
    var Sd = null;
    function kd(e) {
      if (((Sd = null), null !== (e = Ye(e)))) {
        var t = i(e);
        if (null === t) e = null;
        else {
          var n = t.tag;
          if (13 === n) {
            if (null !== (e = a(t))) return e;
            e = null;
          } else if (31 === n) {
            if (null !== (e = s(t))) return e;
            e = null;
          } else if (3 === n) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return 3 === t.tag ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((Sd = e), null);
    }
    function Dd(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (ce()) {
            case fe:
              return 2;
            case de:
              return 8;
            case pe:
            case he:
              return 32;
            case me:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var xd = !1,
      Bd = null,
      Od = null,
      Pd = null,
      Td = new Map(),
      Nd = new Map(),
      Rd = [],
      jd =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function Md(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Bd = null;
          break;
        case "dragenter":
        case "dragleave":
          Od = null;
          break;
        case "mouseover":
        case "mouseout":
          Pd = null;
          break;
        case "pointerover":
        case "pointerout":
          Td.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Nd.delete(t.pointerId);
      }
    }
    function Ld(e, t, n, r, u, o) {
      return null === e || e.nativeEvent !== o
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: o,
            targetContainers: [u],
          }),
          null !== t && null !== (t = Ze(t)) && yd(t),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          null !== u && -1 === t.indexOf(u) && t.push(u),
          e);
    }
    function zd(e) {
      var t = Ye(e.target);
      if (null !== t) {
        var n = i(t);
        if (null !== n)
          if (13 === (t = n.tag)) {
            if (null !== (t = a(n)))
              return (
                (e.blockedOn = t),
                void Ue(e.priority, function () {
                  wd(n);
                })
              );
          } else if (31 === t) {
            if (null !== (t = s(n)))
              return (
                (e.blockedOn = t),
                void Ue(e.priority, function () {
                  wd(n);
                })
              );
          } else if (3 === t && n.stateNode.current.memoizedState.isDehydrated)
            return void (e.blockedOn = 3 === n.tag ? n.stateNode.containerInfo : null);
      }
      e.blockedOn = null;
    }
    function Ud(e) {
      if (null !== e.blockedOn) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = Fd(e.nativeEvent);
        if (null !== n) return (null !== (t = Ze(n)) && yd(t), (e.blockedOn = n), !1);
        var r = new (n = e.nativeEvent).constructor(n.type, n);
        ((Nt = r), n.target.dispatchEvent(r), (Nt = null), t.shift());
      }
      return !0;
    }
    function Id(e, t, n) {
      Ud(e) && n.delete(t);
    }
    function Wd() {
      ((xd = !1),
        null !== Bd && Ud(Bd) && (Bd = null),
        null !== Od && Ud(Od) && (Od = null),
        null !== Pd && Ud(Pd) && (Pd = null),
        Td.forEach(Id),
        Nd.forEach(Id));
    }
    function $d(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        xd || ((xd = !0), t.unstable_scheduleCallback(t.unstable_NormalPriority, Wd)));
    }
    var Vd = null;
    function Hd(e) {
      Vd !== e &&
        ((Vd = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          Vd === e && (Vd = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              u = e[t + 2];
            if ("function" != typeof r) {
              if (null === kd(r || n)) continue;
              break;
            }
            var o = Ze(n);
            null !== o &&
              (e.splice(t, 3),
              (t -= 3),
              na(o, { pending: !0, data: u, method: n.method, action: r }, r, u));
          }
        }));
    }
    function qd(e) {
      function t(t) {
        return $d(t, e);
      }
      (null !== Bd && $d(Bd, e),
        null !== Od && $d(Od, e),
        null !== Pd && $d(Pd, e),
        Td.forEach(t),
        Nd.forEach(t));
      for (var n = 0; n < Rd.length; n++) {
        var r = Rd[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Rd.length && null === (n = Rd[0]).blockedOn;)
        (zd(n), null === n.blockedOn && Rd.shift());
      if (null != (n = (e.ownerDocument || e).$$reactFormReplay))
        for (r = 0; r < n.length; r += 3) {
          var u = n[r],
            o = n[r + 1],
            i = u[$e] || null;
          if ("function" == typeof o) i || Hd(n);
          else if (i) {
            var a = null;
            if (o && o.hasAttribute("formAction")) {
              if (((u = o), (i = o[$e] || null))) a = i.formAction;
              else if (null !== kd(u)) continue;
            } else a = i.action;
            ("function" == typeof a ? (n[r + 1] = a) : (n.splice(r, 3), (r -= 3)), Hd(n));
          }
        }
    }
    function Qd() {
      function e(e) {
        e.canIntercept &&
          "react-transition" === e.info &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (u = e);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function t() {
        (null !== u && (u(), (u = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            null != e.url &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if ("object" == typeof navigation) {
        var r = !1,
          u = null;
        return (
          navigation.addEventListener("navigate", e),
          navigation.addEventListener("navigatesuccess", t),
          navigation.addEventListener("navigateerror", t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener("navigate", e),
              navigation.removeEventListener("navigatesuccess", t),
              navigation.removeEventListener("navigateerror", t),
              null !== u && (u(), (u = null)));
          }
        );
      }
    }
    function Gd(e) {
      this._internalRoot = e;
    }
    function Kd(e) {
      this._internalRoot = e;
    }
    ((Kd.prototype.render = Gd.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (null === t) throw Error(u(409));
        gd(t.current, Ql(), e, t, null, null);
      }),
      (Kd.prototype.unmount = Gd.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (null !== e) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (gd(e.current, 2, null, e, null, null), ec(), (t[Ve] = null));
          }
        }),
      (Kd.prototype.unstable_scheduleHydration = function (e) {
        if (e) {
          var t = ze();
          e = { blockedOn: null, target: e, priority: t };
          for (var n = 0; n < Rd.length && 0 !== t && t < Rd[n].priority; n++);
          (Rd.splice(n, 0, e), 0 === n && zd(e));
        }
      }));
    var Xd = n.version;
    if ("19.2.3" !== Xd) throw Error(u(527, Xd, "19.2.3"));
    T.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (void 0 === t) {
        if ("function" == typeof e.render) throw Error(u(188));
        throw ((e = Object.keys(e).join(",")), Error(u(268, e)));
      }
      return (
        (e = (function (e) {
          var t = e.alternate;
          if (!t) {
            if (null === (t = i(e))) throw Error(u(188));
            return t !== e ? null : e;
          }
          for (var n = e, r = t; ;) {
            var o = n.return;
            if (null === o) break;
            var a = o.alternate;
            if (null === a) {
              if (null !== (r = o.return)) {
                n = r;
                continue;
              }
              break;
            }
            if (o.child === a.child) {
              for (a = o.child; a;) {
                if (a === n) return (l(o), e);
                if (a === r) return (l(o), t);
                a = a.sibling;
              }
              throw Error(u(188));
            }
            if (n.return !== r.return) ((n = o), (r = a));
            else {
              for (var s = !1, c = o.child; c;) {
                if (c === n) {
                  ((s = !0), (n = o), (r = a));
                  break;
                }
                if (c === r) {
                  ((s = !0), (r = o), (n = a));
                  break;
                }
                c = c.sibling;
              }
              if (!s) {
                for (c = a.child; c;) {
                  if (c === n) {
                    ((s = !0), (n = a), (r = o));
                    break;
                  }
                  if (c === r) {
                    ((s = !0), (r = a), (n = o));
                    break;
                  }
                  c = c.sibling;
                }
                if (!s) throw Error(u(189));
              }
            }
            if (n.alternate !== r) throw Error(u(190));
          }
          if (3 !== n.tag) throw Error(u(188));
          return n.stateNode.current === n ? e : t;
        })(t)),
        (e = null === (e = null !== e ? c(e) : null) ? null : e.stateNode)
      );
    };
    var Yd = {
      bundleType: 0,
      version: "19.2.3",
      rendererPackageName: "react-dom",
      currentDispatcherRef: P,
      reconcilerVersion: "19.2.3",
    };
    if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
      var Zd = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Zd.isDisabled && Zd.supportsFiber)
        try {
          ((be = Zd.inject(Yd)), (ye = Zd));
        } catch (ep) {}
    }
    ((e.createRoot = function (e, t) {
      if (!o(e)) throw Error(u(299));
      var n = !1,
        r = "",
        i = Fa,
        a = Sa,
        s = ka;
      return (
        null != t &&
          (!0 === t.unstable_strictMode && (n = !0),
          void 0 !== t.identifierPrefix && (r = t.identifierPrefix),
          void 0 !== t.onUncaughtError && (i = t.onUncaughtError),
          void 0 !== t.onCaughtError && (a = t.onCaughtError),
          void 0 !== t.onRecoverableError && (s = t.onRecoverableError)),
        (t = hd(e, 1, !1, null, 0, n, r, null, i, a, s, Qd)),
        (e[Ve] = t.current),
        ef(e),
        new Gd(t)
      );
    }),
      (e.hydrateRoot = function (e, t, n) {
        if (!o(e)) throw Error(u(299));
        var r = !1,
          i = "",
          a = Fa,
          s = Sa,
          l = ka,
          c = null;
        return (
          null != n &&
            (!0 === n.unstable_strictMode && (r = !0),
            void 0 !== n.identifierPrefix && (i = n.identifierPrefix),
            void 0 !== n.onUncaughtError && (a = n.onUncaughtError),
            void 0 !== n.onCaughtError && (s = n.onCaughtError),
            void 0 !== n.onRecoverableError && (l = n.onRecoverableError),
            void 0 !== n.formState && (c = n.formState)),
          ((t = hd(e, 1, !0, t, 0, r, i, c, a, s, l, Qd)).context = md(null)),
          (n = t.current),
          ((i = wo((r = Me((r = Ql()))))).callback = null),
          _o(n, i, r),
          (n = r),
          (t.current.lanes = n),
          Te(t, n),
          jc(t),
          (e[Ve] = t.current),
          ef(e),
          new Kd(t)
        );
      }),
      (e.version = "19.2.3"));
  }),
  se = n((e, t) => {
    (!(function e() {
      if (
        "undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
        "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
        } catch (t) {
          console.error(t);
        }
    })(),
      (t.exports = ae()));
  }),
  le = t(ne()),
  ce = t(se(), 1);
function fe(e) {
  var t,
    n,
    r = "";
  if ("string" == typeof e || "number" == typeof e) r += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var u = e.length;
      for (t = 0; t < u; t++) e[t] && (n = fe(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function de() {
  for (var e, t, n = 0, r = "", u = arguments.length; n < u; n++)
    (e = arguments[n]) && (t = fe(e)) && (r && (r += " "), (r += t));
  return r;
}
var pe = {
  linear: (e) => e,
  easeInQuad: (e) => e * e,
  easeOutQuad: (e) => e * (2 - e),
  easeInOutQuad: (e) => (e < 0.5 ? 2 * e * e : (4 - 2 * e) * e - 1),
  easeInCubic: (e) => e * e * e,
  easeOutCubic: (e) => --e * e * e + 1,
  easeInOutCubic: (e) => (e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1),
  easeInQuart: (e) => e * e * e * e,
  easeOutQuart: (e) => 1 - --e * e * e * e,
  easeInOutQuart: (e) => (e < 0.5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e),
  easeInQuint: (e) => e * e * e * e * e,
  easeOutQuint: (e) => 1 + --e * e * e * e * e,
  easeInOutQuint: (e) => (e < 0.5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e),
  easeInCirc: (e) => 1 - Math.sqrt(1 - Math.pow(e, 2)),
  easeOutCirc: (e) => Math.sqrt(1 - Math.pow(e - 1, 2)),
  easeInOutSine: (e) => (1 - Math.cos(Math.PI * e)) / 2,
  easeInOutCirc(e) {
    const t = Math.sqrt,
      n = Math.pow;
    return e < 0.5 ? (1 - t(1 - n(2 * e, 2))) / 2 : (t(1 - n(-2 * e + 2, 2)) + 1) / 2;
  },
  reverseEaseInOutCirc: (e) => 1 - pe.easeInOutCirc(1 - e),
  easeOutBack: (e) => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
  bezier: (e, t, n, r) => (u) =>
    (1 - u) * (1 - u) * (1 - u) * e +
    3 * (1 - u) * (1 - u) * u * t +
    3 * (1 - u) * u * u * n +
    u * u * u * r,
  cubicBezier: (e, t, n, r) => (u) => {
    const o = (function (e, t, n, r = 1e-5) {
      let u = e;
      for (let o = 0; o < 8; o++) {
        const o = he(u, t, n) - e;
        if (Math.abs(o) < r) return u;
        const i = me(u, t, n);
        if (Math.abs(i) < r) break;
        u -= o / i;
      }
      return u;
    })(u, e, n);
    return 3 * t * (1 - o) ** 2 * o + 3 * r * (1 - o) * o ** 2 + o ** 3;
  },
};
function he(e, t, n) {
  return 3 * t * (1 - e) ** 2 * e + 3 * n * (1 - e) * e ** 2 + e ** 3;
}
function me(e, t, n) {
  return 9 * t * (1 - e) ** 2 + 6 * (n - t) * (1 - e) * e + 3 * (1 - n) * e ** 2;
}
function ge(e) {
  return function (t, n) {
    switch (arguments.length) {
      case 1:
        return function (n) {
          return e(t, n);
        };
      case 2:
        return e(t, n);
    }
  };
}
var ve = Symbol("Duration");
function be(e) {
  return "object" == typeof e && null !== e && e[ve] === ve;
}
function ye(e) {
  return { [ve]: ve, value: e, unit: "millis" };
}
var we = ye(0);
function _e(e) {
  return { [ve]: ve, value: e, unit: "seconds" };
}
var Ee = {
    millis: (e) => e,
    seconds: (e) => 1e3 * e,
    minutes: (e) => 1e3 * e * 60,
    hours: (e) => 1e3 * e * 60 * 60,
    days: (e) => 1e3 * e * 60 * 60 * 24,
    weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
  },
  Ae = (e) => e / 1e3,
  Ce = (e) => e / 1e3 / 60,
  Fe = (e) => e / 1e3 / 60 / 60,
  Se = (e) => e / 1e3 / 60 / 60 / 24,
  ke = (e) => e / 1e3 / 60 / 60 / 24 / 7;
function De(e) {
  return (0, Ee[e.unit])(e.value);
}
var xe = ge(function (e, t) {
    return ye(De(e) + De(t));
  }),
  Be = ge(function (e, t) {
    return ye(De(e) - De(t));
  }),
  Oe =
    (ge(function (e, t) {
      return ye(De(e) * t);
    }),
    ge(function (e, t) {
      return ye(De(e) / t);
    }),
    ge(function (e, t) {
      return De(e) - De(t);
    }),
    ge(function (e, t) {
      return De(e) === De(t);
    }),
    ge(function (e, t) {
      return De(e) > De(t);
    })),
  Pe =
    (ge(function (e, t) {
      return De(e) >= De(t);
    }),
    ge(function (e, t) {
      return De(e) < De(t);
    })),
  Te =
    (ge(function (e, t) {
      return De(e) <= De(t);
    }),
    {
      DD: (e) => Math.floor(Se(e)).toString().padStart(2, "0"),
      D: (e) => Math.floor(Se(e)).toString(),
      WW: (e) => Math.floor(ke(e)).toString().padStart(2, "0"),
      W: (e) => Math.floor(ke(e)).toString(),
      hh: (e) =>
        Math.floor(Fe(e) % 24)
          .toString()
          .padStart(2, "0"),
      mm: (e) =>
        Math.floor(Ce(e) % 60)
          .toString()
          .padStart(2, "0"),
      ss: (e) =>
        Math.floor(Ae(e) % 60)
          .toString()
          .padStart(2, "0"),
      h: (e) => Math.floor(Fe(e) % 24).toString(),
      m: (e) => Math.floor(Ce(e) % 60).toString(),
      s: (e) => Math.floor(Ae(e) % 60).toString(),
      S: (e) => Math.floor(e % 1e3).toString(),
      SS: (e) =>
        Math.floor(e % 1e3)
          .toString()
          .padStart(2, "0"),
      SSS: (e) =>
        Math.floor(e % 1e3)
          .toString()
          .padStart(3, "0"),
    });
Date.now();
function Ne(e) {
  return e.replaceAll("-", "_");
}
var Re = (e) => e.replace(/&nbsp;/g, " ");
function je(e, t) {
  return e.replace(/\{\w+\}/g, (e) => String(t[e.slice(1, -1)]));
}
function Me(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
function Le(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var ze = Me("clientResized"),
  Ue = Me("self.onScaleUpdated"),
  Ie = Me("clientMinimized"),
  We = { down: Me("mousedown"), up: Me("mouseup"), move: Me("mousemove") };
var $e = (function () {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Le(!1);
  }
  function n() {
    e.enabled && Le(!0);
  }
  function r() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", n),
          Le(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", n))
      : Le(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, n) => (
        (t[n] = (function (t) {
          return (n) => {
            e.listeners += 1;
            const u = `mouse${t}`,
              o = We[t]((e) => n([e, "outside"]));
            function i(e) {
              n([e, "inside"]);
            }
            return (
              window.addEventListener(u, i),
              r(),
              () => {
                (o(), window.removeEventListener(u, i), (e.listeners -= 1), r());
              }
            );
          };
        })(n)),
        t
      ),
      {},
    ),
    disable() {
      ((e.enabled = !1), r());
    },
    enable() {
      ((e.enabled = !0), r());
    },
    enableOutside() {
      e.enabled && Le(!0);
    },
    disableOutside() {
      e.enabled && Le(!1);
    },
  };
})();
function Ve(e = "px") {
  return "rem" === e ? viewEnv.getClientSizeRem() : viewEnv.getClientSizePx();
}
function He(e) {
  engine.call("PlaySound", e);
}
var qe = {
    isLow: () => 1 === viewEnv.getGraphicsQuality(),
    isHigh: () => 0 === viewEnv.getGraphicsQuality(),
    get: () => viewEnv.getGraphicsQuality(),
  },
  Qe = { highlight: "highlight", click: "play", yes1: "yes1" },
  Ge = { ...Object.keys(Qe).reduce((e, t) => ((e[t] = () => He(Qe[t])), e), {}), sound: He },
  Ke =
    ((() => {
      let e = 0;
    })(),
    { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 }),
  Xe = {
    onTextureFrozen: Me("self.onTextureFrozen"),
    onTextureReady: Me("self.onTextureReady"),
    onDomBuilt: Me("self.onDomBuilt"),
    onLoaded: Me("self.onLoaded"),
    onHitTest: (() => {
      const e = new Set(),
        t = (t, n) => {
          for (const r of e.values())
            if (r(t)) {
              n.value = !1;
              break;
            }
        };
      return (n) => (
        e.add(n),
        1 === e.size && (viewEnv.setHitTestEnabled(!0), engine.on("self.onHitTest", t)),
        () => {
          (e.delete(n),
            0 === e.size && (viewEnv.setHitTestEnabled(!1), engine.off("self.onHitTest", t)));
        }
      );
    })(),
    onDisplayChanged: Me("self.onShowingStatusChanged"),
    onFocusUpdated: Me("self.onFocusChanged"),
    onExternalPaddingsUpdated: Me("self.onPaddingsUpdated"),
    children: {
      onAdded: Me("children.onAdded"),
      onLoaded: Me("children.onLoaded"),
      onRemoved: Me("children.onRemoved"),
      onAttached: Me("children.onAttached"),
      onTextureReady: Me("children.onTextureReady"),
      onRequestPosition: Me("children.requestPosition"),
    },
  },
  Ye = 1,
  Ze = 2,
  Je = 4,
  et = 16,
  tt = 32,
  nt = 64;
function rt(e) {
  switch (typeof e) {
    case "number":
      return { number: e };
    case "boolean":
      return { bool: e };
    case "undefined":
      return;
    case "string":
      return { string: e };
    default:
      return void (null !== e && console.warn("Unsupported argument type", typeof e));
  }
}
var ut = (e) => {
    const t = [];
    for (const [n, r] of Object.entries(e)) {
      const e = rt(r);
      void 0 !== e && t.push({ __Type: "GFValueProxy", name: n, ...e });
    }
    return t;
  },
  ot = (e, t) => {
    const n = "GFViewEventProxy";
    if (void 0 !== t) {
      const { args: r, ...u } = t;
      return void 0 !== r
        ? viewEnv.handleViewEvent({ __Type: n, type: e, ...u, arguments: ut(r) })
        : viewEnv.handleViewEvent({ __Type: n, type: e, ...u });
    }
    return viewEnv.handleViewEvent({ __Type: n, type: e });
  },
  it = new Map(),
  at = new Map(),
  st = {
    close(e) {
      ot("popover" === e ? Ze : tt);
    },
    closeView() {
      ot(tt);
    },
    minimize() {
      ot(nt);
    },
    move(e) {
      ot(et, { isMouseEvent: !0, on: e });
    },
    popover: {
      open({
        contentID: e,
        decoratorID: t = 0,
        targetID: n,
        direction: r,
        boundingBox: u,
        args: o,
      }) {
        var i;
        ot(Ze, {
          contentID: e,
          decoratorID: t,
          targetID: n,
          direction: r,
          bbox:
            ((i = u),
            { __Type: "GFBoundingBox", x: i.x, y: i.y, width: i.width, height: i.height }),
          on: !0,
          isMouseEvent: !0,
          args: o,
        });
      },
      close() {
        ot(Ze, { on: !1 });
      },
    },
    tooltip: {
      open(e, t, n = 0, r) {
        (ot(Ye, { contentID: t, decoratorID: n, targetID: e, isMouseEvent: !0, on: !0, args: r }),
          it.set(`${e}-${t}`, { targetID: e, contentID: t }));
      },
      hide(e, t, n = 0) {
        (ot(Ye, { contentID: t, decoratorID: n, targetID: e, on: !1 }), it.delete(`${e}-${t}`));
      },
      hideAll() {
        const e = Array.from(it.values());
        for (const t of e) this.hide(t.targetID, t.contentID);
      },
    },
    contextMenu: {
      open(e, t, n = 0, r) {
        (ot(Je, { contentID: t, decoratorID: n, targetID: e, isMouseEvent: !0, on: !0, args: r }),
          at.set(`${e}-${t}`, { targetID: e, contentID: t }));
      },
      hide(e, t, n = 0) {
        (ot(Je, { contentID: t, decoratorID: n, targetID: e, on: !1, isMouseEvent: !1 }),
          at.delete(`${e}-${t}`));
      },
      hideAll() {
        const e = Array.from(at.values());
        for (const t of e) this.hide(t.targetID, t.contentID);
      },
    },
  };
var lt = { type: "added" },
  ct = { type: "removed" },
  ft = new Map();
function dt(e) {
  e.forEach((e) => {
    const t = ft.get(e);
    t && t.forEach((e) => e(lt));
  });
}
function pt(e) {
  e.forEach((e) => {
    const t = ft.get(e);
    t && t.forEach((e) => e(ct));
  });
}
(() => {
  let e = !1;
})();
function ht(e) {
  return viewEnv.pxToRem(e);
}
function mt(e) {
  return viewEnv.remToPx(e);
}
function gt() {
  return viewEnv.setEventHandled();
}
function vt() {
  return viewEnv.isEventHandled();
}
Object.keys(Ke).reduce((e, t) => ((e[t] = () => viewEnv.getShowingStatus() === Ke[t]), e), {});
function bt() {
  viewEnv.setFullscreenModeSupported(!0);
}
window.sharedLayout;
var yt = "layoutNodeUpdated",
  wt = "layoutNodeRemoved";
function _t(e) {
  const t = { callbacks: new Map(), callbackId: void 0 };
  function n(e, ...n) {
    const r = t.callbacks.get(e);
    if (r) for (let t = 0; t < r.length; t++) r[t](...n);
  }
  return function (r, u) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, n));
    const o = (function (e) {
      const n = t.callbacks.get(e);
      if (n) return n;
      const r = [];
      return (t.callbacks.set(e, r), r);
    })(r);
    return (
      -1 === o.indexOf(u) && o.push(u),
      () =>
        (function (r, u) {
          const o = t.callbacks.get(r);
          if (!o) return console.warn(`Can't unsubscribe ${r} because no subscribers was found`);
          const i = o.indexOf(u);
          if (i < 0)
            return console.warn(`Can't unsubscribe ${String(r)} because callback was not found`);
          (o.splice(i, 1),
            0 === o.length && t.callbacks.delete(r),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, n), (t.callbackId = void 0)));
        })(r, u)
    );
  };
}
(_t("layoutNodeAdded"), _t(yt), _t(wt));
var Et = class {
    listeners = new Set();
    on(e) {
      return (this.listeners.add(e), () => this.off(e));
    }
    off(e) {
      this.listeners.delete(e);
    }
    emit(e) {
      this.listeners.forEach((t) => t(e));
    }
  },
  At = (e) => (0 === e ? window : window.subViews.get(e));
function Ct(
  { initializer: e = !0, rootId: t = 0, getRoot: n = At, context: r = "model" } = {},
  { name: u = "DataLayer" } = {},
) {
  const o = new Map(),
    i = { subscribersNotified: new Et() },
    a = engine.whenReady.then(() => {
      function e(e, t, n) {
        (n.forEach((n) => {
          const r = o.get(n);
          void 0 !== r && r(e, t);
        }),
          i.subscribersNotified.emit());
      }
      const t = [];
      return (
        engine.on("viewEnv.onDataChanged", e),
        t.push(() => engine.off("viewEnv.onDataChanged", e)),
        () => {
          t.forEach((e) => e());
        }
      );
    });
  function s() {
    try {
      const e = n(t);
      return r.split(".").reduce((e, t) => e[t], e);
    } catch (e) {
      throw new Error(`Failure get root of ${u}. Root id: ${t}. Context: ${r}`);
    }
  }
  const l = (e) => {
    const n = s();
    if ("string" != typeof e || 0 === e.length) return n;
    try {
      return e.split(".").reduce((e, t) => {
        if (!(t in e)) throw new Error(`Key "${t}" doesn't exists in part of model`);
        const n = e[t];
        return "function" == typeof n ? n.bind(e) : n;
      }, n);
    } catch (o) {
      throw new Error(`Failure readByPath in ${u}. Root id: ${t}. Context: ${r}:\n${o}\n`);
    }
  };
  function c(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? o.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, u) => {
      const i = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof u ? `${r}.${u}` : r, t, !0);
      return (o.set(i, n), e && n(l(u), []), i);
    },
    readByPath: l,
    readSafeByPath: (e) => {
      const t = s();
      return "string" != typeof e || 0 === e.length
        ? t
        : e.split(".").reduce((e, t) => {
            const n = e?.[t];
            return "function" == typeof n ? n.bind(e) : n;
          }, t);
    },
    createCallback: (e, t) => {
      const n = l(t);
      return (...t) => {
        n(e(...t));
      };
    },
    createCallbackNoArgs: (e) => {
      const t = l(e);
      return () => {
        t();
      };
    },
    dispose: function () {
      if (0 === t || window.subViews.ids().includes(t)) for (const e of o.keys()) c(e);
      a.then((e) => e());
    },
    unsubscribe: c,
    events: i,
  };
}
function Ft(e, t) {
  return t
    ? (function (e, t) {
        if (!t) return e;
        const n = (function (e) {
          return e.startsWith("model") ? e.split(".").slice(1).join(".") : e;
        })(t);
        return e ? (0 === n.length ? e : `${n}.${e}`) : n;
      })(e, t.context)
    : e;
}
var St = (e, t, n) => (n < e ? e : n > t ? t : n),
  kt = new Set(["number", "string", "boolean", "bigint", "undefined"]),
  Dt = new Set(["number", "string", "boolean", "bigint"]),
  xt = new Set(["Dict"]);
function Bt(e, { shallow: t = !0, depth: n = 0, maxDepth: r = 32 } = {}) {
  const u = e,
    o = typeof e;
  if (n > r) throw new Error(`Too deeply nested to copy. Max is ${r}.`);
  if (kt.has(o)) return u;
  if ("function" === o) return;
  if (null === u) return u;
  const i = { depth: n + 1, maxDepth: r };
  if (Array.isArray(u)) return u.map((e) => Bt(e, i));
  if ("object" === o) {
    const r = u.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === r) return e.map((e) => Bt(e.value, i));
    if ("Dict" === r) return;
    if ("UNKNOWN" === r) return;
    if (r.includes(":ViewModel:") || "Object" === r) {
      if (t && 0 === n) {
        const e = {};
        for (const t in u) {
          const n = u[t];
          Dt.has(typeof n) && (e[t] = n);
        }
        return e;
      }
      {
        const e = {};
        for (const t in u) {
          const n = u[t],
            r = n?.constructor?.name ?? "UNKNOWN";
          xt.has(r) || "function" == typeof n || (e[t] = Bt(n, i));
        }
        return e;
      }
    }
    const o = {};
    for (const e of Object.keys(u)) "function" != typeof u[e] && (o[e] = Bt(u[e], i));
    return o;
  }
  return (console.error("Incorrect value to clone model", u), u);
}
function Ot() {}
function Pt(e) {
  return e;
}
function Tt() {
  return !1;
}
function Nt() {
  throw new Error("Unreachable absurd brach");
}
var Rt = class {
  _disposes = new Set();
  add(e) {
    return (this._disposes.add(e), this);
  }
  remove(e) {
    return (this._disposes.delete(e), this);
  }
  dispose = () => {
    for (const e of this._disposes) e();
  };
};
function jt(e, t, n, r) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r));
}
function Mt(e, t) {
  return e.reduce((e, n) => ({ ...e, [`${t}_${n}`.toUpperCase()]: `${t}${n}` }), {});
}
("symbol" != typeof Symbol.dispose &&
  Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
  "symbol" != typeof Symbol.asyncDispose &&
    Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }),
  (function () {
    if (!self.fetch) {
      ((i.prototype.append = function (e, t) {
        ((e = u(e)), (t = o(t)));
        var n = this.map[e];
        (n || ((n = []), (this.map[e] = n)), n.push(t));
      }),
        (i.prototype.delete = function (e) {
          delete this.map[u(e)];
        }),
        (i.prototype.get = function (e) {
          var t = this.map[u(e)];
          return t ? t[0] : null;
        }),
        (i.prototype.getAll = function (e) {
          return this.map[u(e)] || [];
        }),
        (i.prototype.has = function (e) {
          return this.map.hasOwnProperty(u(e));
        }),
        (i.prototype.set = function (e, t) {
          this.map[u(e)] = [o(t)];
        }),
        (i.prototype.forEach = function (e) {
          var t = this;
          Object.getOwnPropertyNames(this.map).forEach(function (n) {
            e(n, t.map[n]);
          });
        }));
      var e =
          "FileReader" in self &&
          "Blob" in self &&
          (function () {
            try {
              return (new Blob(), !0);
            } catch (e) {
              return !1;
            }
          })(),
        t = "FormData" in self,
        n = ["DELETE", "GET", "HEAD", "OPTIONS", "POST", "PUT"],
        r = !(
          "undefined" == typeof window ||
          !window.ActiveXObject ||
          (window.XMLHttpRequest && new XMLHttpRequest().dispatchEvent)
        );
      (c.call(f.prototype),
        c.call(h.prototype),
        (self.Headers = i),
        (self.Request = f),
        (self.Response = h),
        (self.fetch = function (t, n) {
          var u;
          return (
            (u = f.prototype.isPrototypeOf(t) && !n ? t : new f(t, n)),
            new fetch.Promise(function (t, n) {
              var o = (function () {
                return r && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                  ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                  : new XMLHttpRequest();
              })();
              function i() {
                if (4 === o.readyState) {
                  var e = 1223 === o.status ? 204 : o.status;
                  if (e < 100 || e > 599) n(new TypeError("Network request failed"));
                  else {
                    var r = {
                      status: e,
                      statusText: o.statusText,
                      headers: p(o),
                      url:
                        "responseURL" in o
                          ? o.responseURL
                          : /^X-Request-URL:/m.test(o.getAllResponseHeaders())
                            ? o.getResponseHeader("X-Request-URL")
                            : void 0,
                    };
                    t(new h("response" in o ? o.response : o.responseText, r));
                  }
                }
              }
              ("cors" === u.credentials && (o.withCredentials = !0),
                (o.onreadystatechange = i),
                self.usingActiveXhr ||
                  ((o.onload = i),
                  (o.onerror = function () {
                    n(new TypeError("Network request failed"));
                  })),
                o.open(u.method, u.url, !0),
                "responseType" in o && e && (o.responseType = "blob"),
                u.headers.forEach(function (e, t) {
                  t.forEach(function (t) {
                    o.setRequestHeader(e, t);
                  });
                }),
                o.send(void 0 === u._bodyInit ? null : u._bodyInit));
            })
          );
        }),
        (fetch.Promise = self.Promise),
        (self.fetch.polyfill = !0));
    }
    function u(e) {
      if (("string" != typeof e && (e = e.toString()), /[^a-z0-9\-#$%&'*+.\^_`|~]/i.test(e)))
        throw new TypeError("Invalid character in header field name");
      return e.toLowerCase();
    }
    function o(e) {
      return ("string" != typeof e && (e = e.toString()), e);
    }
    function i(e) {
      this.map = {};
      var t = this;
      e instanceof i
        ? e.forEach(function (e, n) {
            n.forEach(function (n) {
              t.append(e, n);
            });
          })
        : e &&
          Object.getOwnPropertyNames(e).forEach(function (n) {
            t.append(n, e[n]);
          });
    }
    function a(e) {
      if (e.bodyUsed) return fetch.Promise.reject(new TypeError("Already read"));
      e.bodyUsed = !0;
    }
    function s(e) {
      return new fetch.Promise(function (t, n) {
        ((e.onload = function () {
          t(e.result);
        }),
          (e.onerror = function () {
            n(e.error);
          }));
      });
    }
    function l(e) {
      var t = new FileReader();
      return (t.readAsArrayBuffer(e), s(t));
    }
    function c() {
      return (
        (this.bodyUsed = !1),
        (this._initBody = function (n) {
          if (((this._bodyInit = n), "string" == typeof n)) this._bodyText = n;
          else if (e && Blob.prototype.isPrototypeOf(n)) this._bodyBlob = n;
          else if (t && FormData.prototype.isPrototypeOf(n)) this._bodyFormData = n;
          else {
            if (n) throw new Error("unsupported BodyInit type");
            this._bodyText = "";
          }
        }),
        e
          ? ((this.blob = function () {
              var e = a(this);
              if (e) return e;
              if (this._bodyBlob) return fetch.Promise.resolve(this._bodyBlob);
              if (this._bodyFormData) throw new Error("could not read FormData body as blob");
              return fetch.Promise.resolve(new Blob([this._bodyText]));
            }),
            (this.arrayBuffer = function () {
              return this.blob().then(l);
            }),
            (this.text = function () {
              var e,
                t,
                n = a(this);
              if (n) return n;
              if (this._bodyBlob)
                return ((e = this._bodyBlob), (t = new FileReader()).readAsText(e), s(t));
              if (this._bodyFormData) throw new Error("could not read FormData body as text");
              return fetch.Promise.resolve(this._bodyText);
            }))
          : (this.text = function () {
              var e = a(this);
              return e || fetch.Promise.resolve(this._bodyText);
            }),
        t &&
          (this.formData = function () {
            return this.text().then(d);
          }),
        (this.json = function () {
          return this.text().then(function (e) {
            return JSON.parse(e);
          });
        }),
        this
      );
    }
    function f(e, t) {
      var r, u;
      if (
        ((t = t || {}),
        (this.url = e),
        (this.credentials = t.credentials || "omit"),
        (this.headers = new i(t.headers)),
        (this.method = ((r = t.method || "GET"), (u = r.toUpperCase()), n.indexOf(u) > -1 ? u : r)),
        (this.mode = t.mode || null),
        (this.referrer = null),
        ("GET" === this.method || "HEAD" === this.method) && t.body)
      )
        throw new TypeError("Body not allowed for GET or HEAD requests");
      this._initBody(t.body);
    }
    function d(e) {
      var t = new FormData();
      return (
        e
          .trim()
          .split("&")
          .forEach(function (e) {
            if (e) {
              var n = e.split("="),
                r = n.shift().replace(/\+/g, " "),
                u = n.join("=").replace(/\+/g, " ");
              t.append(decodeURIComponent(r), decodeURIComponent(u));
            }
          }),
        t
      );
    }
    function p(e) {
      var t = new i();
      return (
        e
          .getAllResponseHeaders()
          .trim()
          .split("\n")
          .forEach(function (e) {
            var n = e.trim().split(":"),
              r = n.shift().trim(),
              u = n.join(":").trim();
            t.append(r, u);
          }),
        t
      );
    }
    function h(e, t) {
      (t || (t = {}),
        this._initBody(e),
        (this.type = "default"),
        (this.url = null),
        (this.status = t.status),
        (this.ok = this.status >= 200 && this.status < 300),
        (this.statusText = t.statusText),
        (this.headers = t.headers instanceof i ? t.headers : new i(t.headers)),
        (this.url = t.url || ""));
    }
  })());
var Lt = {
  NONE: "NONE",
  ...(function (e) {
    return e.reduce((e, t) => ({ ...e, [`${t}`.toUpperCase()]: t }), {});
  })([
    "Escape",
    "Enter",
    "Space",
    "Delete",
    "Backspace",
    "Tab",
    "Home",
    "Slash",
    "Backslash",
    "Period",
    "Comma",
    "Quote",
    "Semicolon",
    "Insert",
    "End",
    "Minus",
  ]),
  ...Mt(
    [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
    ],
    "Key",
  ),
  ...Mt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "Digit"),
  ...Mt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "NumPad"),
  ...Mt(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "F"),
  ...Mt(["Multiply", "Divide", "Add", "Subtract", "Decimal"], "Numpad"),
  ...Mt(["Left", "Right", "Up", "Down"], "Arrow"),
  ...Mt(["Up", "Down"], "Page"),
  ...Mt(["Left", "Right"], "Bracket"),
};
function zt(e) {
  return "number" == typeof e
    ? (function (e) {
        return window.systemInput.getKeyName(e);
      })(e)
    : e;
}
new Set(Object.values(Lt));
function Ut(e, t) {
  if (!(t >= e.length)) return Array.isArray(e) ? e[t] : e[t]?.value;
}
var It = Ut;
function Wt(e) {
  return e && "object" == typeof e && "value" in e && e.constructor?.name.includes("ArrayItem")
    ? e?.value
    : e;
}
function $t(e, t) {
  return Array.isArray(e) ? e.map(t) : e.map((e, n, r) => t(e?.value, n, r));
}
function Vt(e, t) {
  if (Array.isArray(e)) return e.some(t);
  for (let n = 0; n < e.length; n++) if (t(It(e, n), n, e)) return !0;
  return !1;
}
function Ht(e) {
  return e.length - 1;
}
function qt(e, t = 0, n = e.length - 1) {
  return {
    [Symbol.iterator]() {
      let r = Math.max(t, 0);
      const u = Math.min(
        n,
        (function (e) {
          return Math.max(0, e.length - 1);
        })(e),
      );
      return {
        next: function () {
          if (r > u) return { done: !0, value: null };
          const t = e[r++];
          return t ? { value: Wt(t), done: !1 } : { done: !0, value: null };
        },
      };
    },
  };
}
function Qt(e, t) {
  for (let n = 0; n < e.length; n++) {
    const r = Wt(e[n]);
    if (t(r, n, e)) return r;
  }
}
function Gt(e, t) {
  for (let n = 0; n < e.length; n++) if (t(It(e, n), n, e)) return n;
}
function Kt(e, t, n) {
  if (Array.isArray(e)) return e.reduce(t, n);
  let r = n;
  for (let u = 0; u < e.length; u++) {
    r = t(r, It(e, u), u, e);
  }
  return r;
}
function Xt(e, t) {
  return $t(e, Pt).sort(t);
}
var Yt = e({
  $mobx: () => Wn,
  FlowCancellationError: () => fo,
  ObservableMap: () => vi,
  ObservableSet: () => _i,
  Reaction: () => Su,
  _allowStateChanges: () => Hr,
  _allowStateChangesInsideComputed: () => Vu,
  _allowStateReadsEnd: () => cu,
  _allowStateReadsStart: () => lu,
  _autoAction: () => $u,
  _endAction: () => Vr,
  _getAdministration: () => Vi,
  _getGlobalState: () => vu,
  _interceptReads: () => wo,
  _isComputingDerivation: () => ru,
  _resetGlobalState: () => bu,
  _startAction: () => $r,
  action: () => Wu,
  autorun: () => qu,
  comparer: () => qn,
  computed: () => jr,
  configure: () => uo,
  createAtom: () => Hn,
  defineProperty: () => Ro,
  entries: () => Bo,
  extendObservable: () => oo,
  flow: () => go,
  flowResult: () => bo,
  get: () => No,
  getAtom: () => $i,
  getDebugName: () => Hi,
  getDependencyTree: () => io,
  getObserverTree: () => so,
  has: () => To,
  intercept: () => _o,
  isAction: () => Hu,
  isBoxedObservable: () => Kr,
  isComputed: () => Ao,
  isComputedProp: () => Co,
  isFlow: () => yo,
  isFlowCancellationError: () => po,
  isObservable: () => So,
  isObservableArray: () => pi,
  isObservableMap: () => bi,
  isObservableObject: () => Bi,
  isObservableProp: () => ko,
  isObservableSet: () => Ei,
  keys: () => Do,
  makeAutoObservable: () => ti,
  makeObservable: () => Jo,
  observable: () => Pr,
  observe: () => Mo,
  onBecomeObserved: () => Zu,
  onBecomeUnobserved: () => Ju,
  onReactionError: () => ku,
  override: () => Xn,
  ownKeys: () => jo,
  reaction: () => Ku,
  remove: () => Po,
  runInAction: () => Vu,
  set: () => Oo,
  spy: () => Tu,
  toJS: () => Uo,
  trace: () => Io,
  transaction: () => Wo,
  untracked: () => iu,
  values: () => xo,
  when: () => $o,
});
function Zt(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
    n[r - 1] = arguments[r];
  throw new Error(
    "number" == typeof e
      ? "[MobX] minified error nr: " +
          e +
          (n.length ? " " + n.map(String).join(",") : "") +
          ". Find the full error at: https://github.com/mobxjs/mobx/blob/main/packages/mobx/src/errors.ts"
      : "[MobX] " + e,
  );
}
var Jt = {};
function en() {
  return "undefined" != typeof globalThis
    ? globalThis
    : "undefined" != typeof window
      ? window
      : "undefined" != typeof global
        ? global
        : "undefined" != typeof self
          ? self
          : Jt;
}
var tn = Object.assign,
  nn = Object.getOwnPropertyDescriptor,
  rn = Object.defineProperty,
  un = Object.prototype,
  on = [];
Object.freeze(on);
var an = {};
Object.freeze(an);
var sn = "undefined" != typeof Proxy,
  ln = Object.toString();
function cn() {
  sn || Zt("Proxy not available");
}
function fn(e) {
  var t = !1;
  return function () {
    if (!t) return ((t = !0), e.apply(this, arguments));
  };
}
var dn = function () {};
function pn(e) {
  return "function" == typeof e;
}
function hn(e) {
  switch (typeof e) {
    case "string":
    case "symbol":
    case "number":
      return !0;
  }
  return !1;
}
function mn(e) {
  return null !== e && "object" == typeof e;
}
function gn(e) {
  if (!mn(e)) return !1;
  var t = Object.getPrototypeOf(e);
  if (null == t) return !0;
  var n = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
  return "function" == typeof n && n.toString() === ln;
}
function vn(e) {
  var t = null == e ? void 0 : e.constructor;
  return !!t && ("GeneratorFunction" === t.name || "GeneratorFunction" === t.displayName);
}
function bn(e, t, n) {
  rn(e, t, { enumerable: !1, writable: !0, configurable: !0, value: n });
}
function yn(e, t, n) {
  rn(e, t, { enumerable: !1, writable: !1, configurable: !0, value: n });
}
function wn(e, t) {
  var n = "isMobX" + e;
  return (
    (t.prototype[n] = !0),
    function (e) {
      return mn(e) && !0 === e[n];
    }
  );
}
function _n(e) {
  return null != e && "[object Map]" === Object.prototype.toString.call(e);
}
function En(e) {
  return null != e && "[object Set]" === Object.prototype.toString.call(e);
}
var An = void 0 !== Object.getOwnPropertySymbols;
var Cn =
  "undefined" != typeof Reflect && Reflect.ownKeys
    ? Reflect.ownKeys
    : An
      ? function (e) {
          return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
        }
      : Object.getOwnPropertyNames;
function Fn(e) {
  return null === e ? null : "object" == typeof e ? "" + e : e;
}
function Sn(e, t) {
  return un.hasOwnProperty.call(e, t);
}
var kn =
  Object.getOwnPropertyDescriptors ||
  function (e) {
    var t = {};
    return (
      Cn(e).forEach(function (n) {
        t[n] = nn(e, n);
      }),
      t
    );
  };
function Dn(e, t) {
  return !!(e & t);
}
function xn(e, t, n) {
  return (n ? (e |= t) : (e &= ~t), e);
}
function Bn(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function On(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      "value" in r && (r.writable = !0),
      Object.defineProperty(e, Mn(r.key), r));
  }
}
function Pn(e, t, n) {
  return (
    t && On(e.prototype, t),
    n && On(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Tn(e, t) {
  var n = ("undefined" != typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = (function (e, t) {
      if (e) {
        if ("string" == typeof e) return Bn(e, t);
        var n = {}.toString.call(e).slice(8, -1);
        return (
          "Object" === n && e.constructor && (n = e.constructor.name),
          "Map" === n || "Set" === n
            ? Array.from(e)
            : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? Bn(e, t)
              : void 0
        );
      }
    })(e)) ||
    (t && e && "number" == typeof e.length)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw new TypeError(
    "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
  );
}
function Nn() {
  return (
    (Nn = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Nn.apply(null, arguments)
  );
}
function Rn(e, t) {
  ((e.prototype = Object.create(t.prototype)), (e.prototype.constructor = e), jn(e, t));
}
function jn(e, t) {
  return (
    (jn = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    jn(e, t)
  );
}
function Mn(e) {
  var t = (function (e, t) {
    if ("object" != typeof e || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (void 0 !== n) {
      var r = n.call(e, t || "default");
      if ("object" != typeof r) return r;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === t ? String : Number)(e);
  })(e, "string");
  return "symbol" == typeof t ? t : t + "";
}
var Ln = Symbol("mobx-stored-annotations");
function zn(e) {
  return Object.assign(function (t, n) {
    if (In(n)) return e.decorate_20223_(t, n);
    Un(t, n, e);
  }, e);
}
function Un(e, t, n) {
  (Sn(e, Ln) || bn(e, Ln, Nn({}, e[Ln])),
    (function (e) {
      return e.annotationType_ === Kn;
    })(n) || (e[Ln][t] = n));
}
function In(e) {
  return "object" == typeof e && "string" == typeof e.kind;
}
var Wn = Symbol("mobx administration"),
  $n = (function () {
    function e(e) {
      (void 0 === e && (e = "Atom"),
        (this.name_ = void 0),
        (this.flags_ = 0),
        (this.observers_ = new Set()),
        (this.lastAccessedBy_ = 0),
        (this.lowestObserverState_ = Yr.NOT_TRACKING_),
        (this.onBOL = void 0),
        (this.onBUOL = void 0),
        (this.name_ = e));
    }
    var t = e.prototype;
    return (
      (t.onBO = function () {
        this.onBOL &&
          this.onBOL.forEach(function (e) {
            return e();
          });
      }),
      (t.onBUO = function () {
        this.onBUOL &&
          this.onBUOL.forEach(function (e) {
            return e();
          });
      }),
      (t.reportObserved = function () {
        return Cu(this);
      }),
      (t.reportChanged = function () {
        (Eu(), Fu(this), Au());
      }),
      (t.toString = function () {
        return this.name_;
      }),
      Pn(e, [
        {
          key: "isBeingObserved",
          get: function () {
            return Dn(this.flags_, e.isBeingObservedMask_);
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.isBeingObservedMask_, t);
          },
        },
        {
          key: "isPendingUnobservation",
          get: function () {
            return Dn(this.flags_, e.isPendingUnobservationMask_);
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.isPendingUnobservationMask_, t);
          },
        },
        {
          key: "diffValue",
          get: function () {
            return Dn(this.flags_, e.diffValueMask_) ? 1 : 0;
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.diffValueMask_, 1 === t);
          },
        },
      ])
    );
  })();
(($n.isBeingObservedMask_ = 1), ($n.isPendingUnobservationMask_ = 2), ($n.diffValueMask_ = 4));
var Vn = wn("Atom", $n);
function Hn(e, t, n) {
  (void 0 === t && (t = dn), void 0 === n && (n = dn));
  var r = new $n(e);
  return (t !== dn && Zu(r, t), n !== dn && Ju(r, n), r);
}
var qn = {
  identity: function (e, t) {
    return e === t;
  },
  structural: function (e, t) {
    return Ki(e, t);
  },
  default: function (e, t) {
    return Object.is ? Object.is(e, t) : e === t ? 0 !== e || 1 / e == 1 / t : e != e && t != t;
  },
  shallow: function (e, t) {
    return Ki(e, t, 1);
  },
};
function Qn(e, t, n) {
  return So(e)
    ? e
    : Array.isArray(e)
      ? Pr.array(e, { name: n })
      : gn(e)
        ? Pr.object(e, void 0, { name: n })
        : _n(e)
          ? Pr.map(e, { name: n })
          : En(e)
            ? Pr.set(e, { name: n })
            : "function" != typeof e || Hu(e) || yo(e)
              ? e
              : vn(e)
                ? go(e)
                : $u(n, e);
}
function Gn(e) {
  return e;
}
var Kn = "override",
  Xn = zn({
    annotationType_: Kn,
    make_: function (e, t) {
      return 0;
    },
    extend_: function (e, t, n, r) {
      Zt("'" + this.annotationType_ + "' can only be used with 'makeObservable'");
    },
    decorate_20223_: function (e, t) {
      console.warn(
        "'" + this.annotationType_ + "' cannot be used with decorators - this is a no-op",
      );
    },
  });
function Yn(e, t) {
  return { annotationType_: e, options_: t, make_: Zn, extend_: Jn, decorate_20223_: er };
}
function Zn(e, t, n, r) {
  var u;
  return null != (u = this.options_) && u.bound
    ? null === this.extend_(e, t, n, !1)
      ? 0
      : 1
    : r === e.target_
      ? null === this.extend_(e, t, n, !1)
        ? 0
        : 2
      : Hu(n.value)
        ? 1
        : (rn(r, t, tr(e, this, t, n, !1)), 2);
}
function Jn(e, t, n, r) {
  var u = tr(e, this, t, n);
  return e.defineProperty_(t, u, r);
}
function er(e, t) {
  var n,
    r = t.kind,
    u = t.name,
    o = t.addInitializer,
    i = this,
    a = function (e) {
      var t, n, r, o;
      return Ir(
        null != (t = null == (n = i.options_) ? void 0 : n.name) ? t : u.toString(),
        e,
        null != (r = null == (o = i.options_) ? void 0 : o.autoAction) && r,
      );
    };
  return "field" == r
    ? function (e) {
        var t,
          n = e;
        return (
          Hu(n) || (n = a(n)),
          null != (t = i.options_) && t.bound && ((n = n.bind(this)).isMobxAction = !0),
          n
        );
      }
    : "method" == r
      ? (Hu(e) || (e = a(e)),
        null != (n = this.options_) &&
          n.bound &&
          o(function () {
            var e = this,
              t = e[u].bind(e);
            ((t.isMobxAction = !0), (e[u] = t));
          }),
        e)
      : void Zt(
          "Cannot apply '" +
            i.annotationType_ +
            "' to '" +
            String(u) +
            "' (kind: " +
            r +
            "):\n'" +
            i.annotationType_ +
            "' can only be used on properties with a function value.",
        );
}
function tr(e, t, n, r, u) {
  var o, i, a, s, l, c, f, d;
  (void 0 === u && (u = gu.safeDescriptors), (d = r), t.annotationType_, d.value);
  var p,
    h = r.value;
  null != (o = t.options_) && o.bound && (h = h.bind(null != (p = e.proxy_) ? p : e.target_));
  return {
    value: Ir(
      null != (i = null == (a = t.options_) ? void 0 : a.name) ? i : n.toString(),
      h,
      null != (s = null == (l = t.options_) ? void 0 : l.autoAction) && s,
      null != (c = t.options_) && c.bound ? (null != (f = e.proxy_) ? f : e.target_) : void 0,
    ),
    configurable: !u || e.isPlainObject_,
    enumerable: !1,
    writable: !u,
  };
}
function nr(e, t) {
  return { annotationType_: e, options_: t, make_: rr, extend_: ur, decorate_20223_: or };
}
function rr(e, t, n, r) {
  var u;
  return r === e.target_
    ? null === this.extend_(e, t, n, !1)
      ? 0
      : 2
    : null == (u = this.options_) ||
        !u.bound ||
        (Sn(e.target_, t) && yo(e.target_[t])) ||
        null !== this.extend_(e, t, n, !1)
      ? yo(n.value)
        ? 1
        : (rn(r, t, ir(e, this, t, n, !1, !1)), 2)
      : 0;
}
function ur(e, t, n, r) {
  var u,
    o = ir(e, this, t, n, null == (u = this.options_) ? void 0 : u.bound);
  return e.defineProperty_(t, o, r);
}
function or(e, t) {
  var n,
    r = t.name,
    u = t.addInitializer;
  return (
    yo(e) || (e = go(e)),
    null != (n = this.options_) &&
      n.bound &&
      u(function () {
        var e = this,
          t = e[r].bind(e);
        ((t.isMobXFlow = !0), (e[r] = t));
      }),
    e
  );
}
function ir(e, t, n, r, u, o) {
  var i;
  (void 0 === o && (o = gu.safeDescriptors), (i = r), t.annotationType_, i.value);
  var a,
    s = r.value;
  (yo(s) || (s = go(s)), u) &&
    ((s = s.bind(null != (a = e.proxy_) ? a : e.target_)).isMobXFlow = !0);
  return { value: s, configurable: !o || e.isPlainObject_, enumerable: !1, writable: !o };
}
function ar(e, t) {
  return { annotationType_: e, options_: t, make_: sr, extend_: lr, decorate_20223_: cr };
}
function sr(e, t, n) {
  return null === this.extend_(e, t, n, !1) ? 0 : 1;
}
function lr(e, t, n, r) {
  var u;
  return (
    (u = n),
    this.annotationType_,
    u.get,
    e.defineComputedProperty_(t, Nn({}, this.options_, { get: n.get, set: n.set }), r)
  );
}
function cr(e, t) {
  var n = this,
    r = t.name;
  return (
    (0, t.addInitializer)(function () {
      var t = ki(this)[Wn],
        u = Nn({}, n.options_, { get: e, context: this });
      (u.name || (u.name = "ObservableObject." + r.toString()), t.values_.set(r, new Xr(u)));
    }),
    function () {
      return this[Wn].getObservablePropValue_(r);
    }
  );
}
function fr(e, t) {
  return { annotationType_: e, options_: t, make_: dr, extend_: pr, decorate_20223_: hr };
}
function dr(e, t, n) {
  return null === this.extend_(e, t, n, !1) ? 0 : 1;
}
function pr(e, t, n, r) {
  var u, o;
  return (
    this.annotationType_,
    e.defineObservableProperty_(
      t,
      n.value,
      null != (u = null == (o = this.options_) ? void 0 : o.enhancer) ? u : Qn,
      r,
    )
  );
}
function hr(e, t) {
  var n = this,
    r = t.kind,
    u = t.name,
    o = new WeakSet();
  function i(e, t) {
    var r,
      i,
      a = ki(e)[Wn],
      s = new Gr(
        t,
        null != (r = null == (i = n.options_) ? void 0 : i.enhancer) ? r : Qn,
        "ObservableObject." + u.toString(),
        !1,
      );
    (a.values_.set(u, s), o.add(e));
  }
  if ("accessor" == r)
    return {
      get: function () {
        return (o.has(this) || i(this, e.get.call(this)), this[Wn].getObservablePropValue_(u));
      },
      set: function (e) {
        return (o.has(this) || i(this, e), this[Wn].setObservablePropValue_(u, e));
      },
      init: function (e) {
        return (o.has(this) || i(this, e), e);
      },
    };
}
var mr = "true",
  gr = vr();
function vr(e) {
  return { annotationType_: mr, options_: e, make_: br, extend_: yr, decorate_20223_: wr };
}
function br(e, t, n, r) {
  var u, o, i, a;
  if (n.get) return jr.make_(e, t, n, r);
  if (n.set) {
    var s = Hu(n.set) ? n.set : Ir(t.toString(), n.set);
    return r === e.target_
      ? null ===
        e.defineProperty_(t, { configurable: !gu.safeDescriptors || e.isPlainObject_, set: s })
        ? 0
        : 2
      : (rn(r, t, { configurable: !0, set: s }), 2);
  }
  if (r !== e.target_ && "function" == typeof n.value)
    return vn(n.value)
      ? (null != (a = this.options_) && a.autoBind ? go.bound : go).make_(e, t, n, r)
      : (null != (i = this.options_) && i.autoBind ? $u.bound : $u).make_(e, t, n, r);
  var l,
    c = !1 === (null == (u = this.options_) ? void 0 : u.deep) ? Pr.ref : Pr;
  "function" == typeof n.value &&
    null != (o = this.options_) &&
    o.autoBind &&
    (n.value = n.value.bind(null != (l = e.proxy_) ? l : e.target_));
  return c.make_(e, t, n, r);
}
function yr(e, t, n, r) {
  var u, o, i;
  if (n.get) return jr.extend_(e, t, n, r);
  if (n.set)
    return e.defineProperty_(
      t,
      { configurable: !gu.safeDescriptors || e.isPlainObject_, set: Ir(t.toString(), n.set) },
      r,
    );
  "function" == typeof n.value &&
    null != (u = this.options_) &&
    u.autoBind &&
    (n.value = n.value.bind(null != (i = e.proxy_) ? i : e.target_));
  return (!1 === (null == (o = this.options_) ? void 0 : o.deep) ? Pr.ref : Pr).extend_(e, t, n, r);
}
function wr(e, t) {
  Zt("'" + this.annotationType_ + "' cannot be used as a decorator");
}
var _r = { deep: !0, name: void 0, defaultDecorator: void 0, proxy: !0 };
function Er(e) {
  return e || _r;
}
Object.freeze(_r);
var Ar = fr("observable"),
  Cr = fr("observable.ref", { enhancer: Gn }),
  Fr = fr("observable.shallow", {
    enhancer: function (e, t, n) {
      return null == e || Bi(e) || pi(e) || bi(e) || Ei(e)
        ? e
        : Array.isArray(e)
          ? Pr.array(e, { name: n, deep: !1 })
          : gn(e)
            ? Pr.object(e, void 0, { name: n, deep: !1 })
            : _n(e)
              ? Pr.map(e, { name: n, deep: !1 })
              : En(e)
                ? Pr.set(e, { name: n, deep: !1 })
                : void 0;
    },
  }),
  Sr = fr("observable.struct", {
    enhancer: function (e, t) {
      return Ki(e, t) ? t : e;
    },
  }),
  kr = zn(Ar);
function Dr(e) {
  return !0 === e.deep
    ? Qn
    : !1 === e.deep
      ? Gn
      : (t = e.defaultDecorator) && null != (n = null == (r = t.options_) ? void 0 : r.enhancer)
        ? n
        : Qn;
  var t, n, r;
}
function xr(e, t, n) {
  return In(t)
    ? Ar.decorate_20223_(e, t)
    : hn(t)
      ? void Un(e, t, Ar)
      : So(e)
        ? e
        : gn(e)
          ? Pr.object(e, t, n)
          : Array.isArray(e)
            ? Pr.array(e, t)
            : _n(e)
              ? Pr.map(e, t)
              : En(e)
                ? Pr.set(e, t)
                : "object" == typeof e && null !== e
                  ? e
                  : Pr.box(e, t);
}
tn(xr, kr);
var Br,
  Or,
  Pr = tn(xr, {
    box: function (e, t) {
      var n = Er(t);
      return new Gr(e, Dr(n), n.name, !0, n.equals);
    },
    array: function (e, t) {
      var n = Er(t);
      return (!1 === gu.useProxies || !1 === n.proxy ? Wi : ii)(e, Dr(n), n.name);
    },
    map: function (e, t) {
      var n = Er(t);
      return new vi(e, Dr(n), n.name);
    },
    set: function (e, t) {
      var n = Er(t);
      return new _i(e, Dr(n), n.name);
    },
    object: function (e, t, n) {
      return qi(function () {
        return oo(
          !1 === gu.useProxies || !1 === (null == n ? void 0 : n.proxy)
            ? ki({}, n)
            : (function (e, t) {
                var n, r;
                return (
                  cn(),
                  (e = ki(e, t)),
                  null != (r = (n = e[Wn]).proxy_) ? r : (n.proxy_ = new Proxy(e, qo))
                );
              })({}, n),
          e,
          t,
        );
      });
    },
    ref: zn(Cr),
    shallow: zn(Fr),
    deep: kr,
    struct: zn(Sr),
  }),
  Tr = "computed",
  Nr = ar(Tr),
  Rr = ar("computed.struct", { equals: qn.structural }),
  jr = function (e, t) {
    if (In(t)) return Nr.decorate_20223_(e, t);
    if (hn(t)) return Un(e, t, Nr);
    if (gn(e)) return zn(ar(Tr, e));
    var n = gn(t) ? t : {};
    return ((n.get = e), n.name || (n.name = e.name || ""), new Xr(n));
  };
(Object.assign(jr, Nr), (jr.struct = zn(Rr)));
var Mr = 0,
  Lr = 1,
  zr = null != (Br = null == (Or = nn(function () {}, "name")) ? void 0 : Or.configurable) && Br,
  Ur = { value: "action", configurable: !0, writable: !1, enumerable: !1 };
function Ir(e, t, n, r) {
  function u() {
    return Wr(e, n, t, r || this, arguments);
  }
  return (
    void 0 === n && (n = !1),
    (u.isMobxAction = !0),
    (u.toString = function () {
      return t.toString();
    }),
    zr && ((Ur.value = e), rn(u, "name", Ur)),
    u
  );
}
function Wr(e, t, n, r, u) {
  var o = $r(e, t, r, u);
  try {
    return n.apply(r, u);
  } catch (i) {
    throw ((o.error_ = i), i);
  } finally {
    Vr(o);
  }
}
function $r(e, t, n, r) {
  var u = gu.trackingDerivation,
    o = !t || !u;
  Eu();
  var i = gu.allowStateChanges;
  o && (au(), (i = qr(!0)));
  var a = {
    runAsAction_: o,
    prevDerivation_: u,
    prevAllowStateChanges_: i,
    prevAllowStateReads_: lu(!0),
    notifySpy_: !1,
    startTime_: 0,
    actionId_: Lr++,
    parentActionId_: Mr,
  };
  return ((Mr = a.actionId_), a);
}
function Vr(e) {
  (Mr !== e.actionId_ && Zt(30),
    (Mr = e.parentActionId_),
    void 0 !== e.error_ && (gu.suppressReactionErrors = !0),
    Qr(e.prevAllowStateChanges_),
    cu(e.prevAllowStateReads_),
    Au(),
    e.runAsAction_ && su(e.prevDerivation_),
    (gu.suppressReactionErrors = !1));
}
function Hr(e, t) {
  var n = qr(e);
  try {
    return t();
  } finally {
    Qr(n);
  }
}
function qr(e) {
  var t = gu.allowStateChanges;
  return ((gu.allowStateChanges = e), t);
}
function Qr(e) {
  gu.allowStateChanges = e;
}
var Gr = (function (e) {
    function t(t, n, r, u, o) {
      var i;
      return (
        void 0 === r && (r = "ObservableValue"),
        void 0 === u && (u = !0),
        void 0 === o && (o = qn.default),
        ((i = e.call(this, r) || this).enhancer = void 0),
        (i.name_ = void 0),
        (i.equals = void 0),
        (i.hasUnreportedChange_ = !1),
        (i.interceptors_ = void 0),
        (i.changeListeners_ = void 0),
        (i.value_ = void 0),
        (i.dehancer = void 0),
        (i.enhancer = n),
        (i.name_ = r),
        (i.equals = o),
        (i.value_ = n(t, void 0, r)),
        i
      );
    }
    Rn(t, e);
    var n = t.prototype;
    return (
      (n.dehanceValue = function (e) {
        return void 0 !== this.dehancer ? this.dehancer(e) : e;
      }),
      (n.set = function (e) {
        (this.value_, (e = this.prepareNewValue_(e)) !== gu.UNCHANGED && this.setNewValue_(e));
      }),
      (n.prepareNewValue_ = function (e) {
        if (Qo(this)) {
          var t = Ko(this, { object: this, type: ri, newValue: e });
          if (!t) return gu.UNCHANGED;
          e = t.newValue;
        }
        return (
          (e = this.enhancer(e, this.value_, this.name_)),
          this.equals(this.value_, e) ? gu.UNCHANGED : e
        );
      }),
      (n.setNewValue_ = function (e) {
        var t = this.value_;
        ((this.value_ = e),
          this.reportChanged(),
          Xo(this) && Zo(this, { type: ri, object: this, newValue: e, oldValue: t }));
      }),
      (n.get = function () {
        return (this.reportObserved(), this.dehanceValue(this.value_));
      }),
      (n.intercept_ = function (e) {
        return Go(this, e);
      }),
      (n.observe_ = function (e, t) {
        return (
          t &&
            e({
              observableKind: "value",
              debugObjectName: this.name_,
              object: this,
              type: ri,
              newValue: this.value_,
              oldValue: void 0,
            }),
          Yo(this, e)
        );
      }),
      (n.raw = function () {
        return this.value_;
      }),
      (n.toJSON = function () {
        return this.get();
      }),
      (n.toString = function () {
        return this.name_ + "[" + this.value_ + "]";
      }),
      (n.valueOf = function () {
        return Fn(this.get());
      }),
      (n[Symbol.toPrimitive] = function () {
        return this.valueOf();
      }),
      t
    );
  })($n),
  Kr = wn("ObservableValue", Gr),
  Xr = (function () {
    function e(e) {
      ((this.dependenciesState_ = Yr.NOT_TRACKING_),
        (this.observing_ = []),
        (this.newObserving_ = null),
        (this.observers_ = new Set()),
        (this.runId_ = 0),
        (this.lastAccessedBy_ = 0),
        (this.lowestObserverState_ = Yr.UP_TO_DATE_),
        (this.unboundDepsCount_ = 0),
        (this.value_ = new eu(null)),
        (this.name_ = void 0),
        (this.triggeredBy_ = void 0),
        (this.flags_ = 0),
        (this.derivation = void 0),
        (this.setter_ = void 0),
        (this.isTracing_ = Zr.NONE),
        (this.scope_ = void 0),
        (this.equals_ = void 0),
        (this.requiresReaction_ = void 0),
        (this.keepAlive_ = void 0),
        (this.onBOL = void 0),
        (this.onBUOL = void 0),
        e.get || Zt(31),
        (this.derivation = e.get),
        (this.name_ = e.name || "ComputedValue"),
        e.set && (this.setter_ = Ir("ComputedValue-setter", e.set)),
        (this.equals_ = e.equals || (e.compareStructural || e.struct ? qn.structural : qn.default)),
        (this.scope_ = e.context),
        (this.requiresReaction_ = e.requiresReaction),
        (this.keepAlive_ = !!e.keepAlive));
    }
    var t = e.prototype;
    return (
      (t.onBecomeStale_ = function () {
        !(function (e) {
          if (e.lowestObserverState_ !== Yr.UP_TO_DATE_) return;
          ((e.lowestObserverState_ = Yr.POSSIBLY_STALE_),
            e.observers_.forEach(function (e) {
              e.dependenciesState_ === Yr.UP_TO_DATE_ &&
                ((e.dependenciesState_ = Yr.POSSIBLY_STALE_), e.onBecomeStale_());
            }));
        })(this);
      }),
      (t.onBO = function () {
        this.onBOL &&
          this.onBOL.forEach(function (e) {
            return e();
          });
      }),
      (t.onBUO = function () {
        this.onBUOL &&
          this.onBUOL.forEach(function (e) {
            return e();
          });
      }),
      (t.get = function () {
        if (
          (this.isComputing && Zt(32, this.name_, this.derivation),
          0 !== gu.inBatch || 0 !== this.observers_.size || this.keepAlive_)
        ) {
          if ((Cu(this), nu(this))) {
            var e = gu.trackingContext;
            (this.keepAlive_ && !e && (gu.trackingContext = this),
              this.trackAndCompute() &&
                (function (e) {
                  if (e.lowestObserverState_ === Yr.STALE_) return;
                  ((e.lowestObserverState_ = Yr.STALE_),
                    e.observers_.forEach(function (t) {
                      t.dependenciesState_ === Yr.POSSIBLY_STALE_
                        ? (t.dependenciesState_ = Yr.STALE_)
                        : t.dependenciesState_ === Yr.UP_TO_DATE_ &&
                          (e.lowestObserverState_ = Yr.UP_TO_DATE_);
                    }));
                })(this),
              (gu.trackingContext = e));
          }
        } else
          nu(this) &&
            (this.warnAboutUntrackedRead_(), Eu(), (this.value_ = this.computeValue_(!1)), Au());
        var t = this.value_;
        if (tu(t)) throw t.cause;
        return t;
      }),
      (t.set = function (e) {
        if (this.setter_) {
          (this.isRunningSetter && Zt(33, this.name_), (this.isRunningSetter = !0));
          try {
            this.setter_.call(this.scope_, e);
          } finally {
            this.isRunningSetter = !1;
          }
        } else Zt(34, this.name_);
      }),
      (t.trackAndCompute = function () {
        var e = this.value_,
          t = this.dependenciesState_ === Yr.NOT_TRACKING_,
          n = this.computeValue_(!0),
          r = t || tu(e) || tu(n) || !this.equals_(e, n);
        return (r && (this.value_ = n), r);
      }),
      (t.computeValue_ = function (e) {
        this.isComputing = !0;
        var t,
          n = qr(!1);
        if (e) t = uu(this, this.derivation, this.scope_);
        else if (!0 === gu.disableErrorBoundaries) t = this.derivation.call(this.scope_);
        else
          try {
            t = this.derivation.call(this.scope_);
          } catch (r) {
            t = new eu(r);
          }
        return (Qr(n), (this.isComputing = !1), t);
      }),
      (t.suspend_ = function () {
        this.keepAlive_ || (ou(this), (this.value_ = void 0));
      }),
      (t.observe_ = function (e, t) {
        var n = this,
          r = !0,
          u = void 0;
        return qu(function () {
          var o = n.get();
          if (!r || t) {
            var i = au();
            (e({
              observableKind: "computed",
              debugObjectName: n.name_,
              type: ri,
              object: n,
              newValue: o,
              oldValue: u,
            }),
              su(i));
          }
          ((r = !1), (u = o));
        });
      }),
      (t.warnAboutUntrackedRead_ = function () {}),
      (t.toString = function () {
        return this.name_ + "[" + this.derivation.toString() + "]";
      }),
      (t.valueOf = function () {
        return Fn(this.get());
      }),
      (t[Symbol.toPrimitive] = function () {
        return this.valueOf();
      }),
      Pn(e, [
        {
          key: "isComputing",
          get: function () {
            return Dn(this.flags_, e.isComputingMask_);
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.isComputingMask_, t);
          },
        },
        {
          key: "isRunningSetter",
          get: function () {
            return Dn(this.flags_, e.isRunningSetterMask_);
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.isRunningSetterMask_, t);
          },
        },
        {
          key: "isBeingObserved",
          get: function () {
            return Dn(this.flags_, e.isBeingObservedMask_);
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.isBeingObservedMask_, t);
          },
        },
        {
          key: "isPendingUnobservation",
          get: function () {
            return Dn(this.flags_, e.isPendingUnobservationMask_);
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.isPendingUnobservationMask_, t);
          },
        },
        {
          key: "diffValue",
          get: function () {
            return Dn(this.flags_, e.diffValueMask_) ? 1 : 0;
          },
          set: function (t) {
            this.flags_ = xn(this.flags_, e.diffValueMask_, 1 === t);
          },
        },
      ])
    );
  })();
((Xr.isComputingMask_ = 1),
  (Xr.isRunningSetterMask_ = 2),
  (Xr.isBeingObservedMask_ = 4),
  (Xr.isPendingUnobservationMask_ = 8),
  (Xr.diffValueMask_ = 16));
var Yr,
  Zr,
  Jr = wn("ComputedValue", Xr);
(!(function (e) {
  ((e[(e.NOT_TRACKING_ = -1)] = "NOT_TRACKING_"),
    (e[(e.UP_TO_DATE_ = 0)] = "UP_TO_DATE_"),
    (e[(e.POSSIBLY_STALE_ = 1)] = "POSSIBLY_STALE_"),
    (e[(e.STALE_ = 2)] = "STALE_"));
})(Yr || (Yr = {})),
  (function (e) {
    ((e[(e.NONE = 0)] = "NONE"), (e[(e.LOG = 1)] = "LOG"), (e[(e.BREAK = 2)] = "BREAK"));
  })(Zr || (Zr = {})));
var eu = function (e) {
  ((this.cause = void 0), (this.cause = e));
};
function tu(e) {
  return e instanceof eu;
}
function nu(e) {
  switch (e.dependenciesState_) {
    case Yr.UP_TO_DATE_:
      return !1;
    case Yr.NOT_TRACKING_:
    case Yr.STALE_:
      return !0;
    case Yr.POSSIBLY_STALE_:
      for (var t = lu(!0), n = au(), r = e.observing_, u = r.length, o = 0; o < u; o++) {
        var i = r[o];
        if (Jr(i)) {
          if (gu.disableErrorBoundaries) i.get();
          else
            try {
              i.get();
            } catch (a) {
              return (su(n), cu(t), !0);
            }
          if (e.dependenciesState_ === Yr.STALE_) return (su(n), cu(t), !0);
        }
      }
      return (fu(e), su(n), cu(t), !1);
  }
}
function ru() {
  return null !== gu.trackingDerivation;
}
function uu(e, t, n) {
  var r = lu(!0);
  (fu(e),
    (e.newObserving_ = new Array(0 === e.runId_ ? 100 : e.observing_.length)),
    (e.unboundDepsCount_ = 0),
    (e.runId_ = ++gu.runId));
  var u,
    o = gu.trackingDerivation;
  if (((gu.trackingDerivation = e), gu.inBatch++, !0 === gu.disableErrorBoundaries)) u = t.call(n);
  else
    try {
      u = t.call(n);
    } catch (i) {
      u = new eu(i);
    }
  return (
    gu.inBatch--,
    (gu.trackingDerivation = o),
    (function (e) {
      for (
        var t = e.observing_,
          n = (e.observing_ = e.newObserving_),
          r = Yr.UP_TO_DATE_,
          u = 0,
          o = e.unboundDepsCount_,
          i = 0;
        i < o;
        i++
      ) {
        var a = n[i];
        (0 === a.diffValue && ((a.diffValue = 1), u !== i && (n[u] = a), u++),
          a.dependenciesState_ > r && (r = a.dependenciesState_));
      }
      ((n.length = u), (e.newObserving_ = null), (o = t.length));
      for (; o--;) {
        var s = t[o];
        (0 === s.diffValue && wu(s, e), (s.diffValue = 0));
      }
      for (; u--;) {
        var l = n[u];
        1 === l.diffValue && ((l.diffValue = 0), yu(l, e));
      }
      r !== Yr.UP_TO_DATE_ && ((e.dependenciesState_ = r), e.onBecomeStale_());
    })(e),
    cu(r),
    u
  );
}
function ou(e) {
  var t = e.observing_;
  e.observing_ = [];
  for (var n = t.length; n--;) wu(t[n], e);
  e.dependenciesState_ = Yr.NOT_TRACKING_;
}
function iu(e) {
  var t = au();
  try {
    return e();
  } finally {
    su(t);
  }
}
function au() {
  var e = gu.trackingDerivation;
  return ((gu.trackingDerivation = null), e);
}
function su(e) {
  gu.trackingDerivation = e;
}
function lu(e) {
  var t = gu.allowStateReads;
  return ((gu.allowStateReads = e), t);
}
function cu(e) {
  gu.allowStateReads = e;
}
function fu(e) {
  if (e.dependenciesState_ !== Yr.UP_TO_DATE_) {
    e.dependenciesState_ = Yr.UP_TO_DATE_;
    for (var t = e.observing_, n = t.length; n--;) t[n].lowestObserverState_ = Yr.UP_TO_DATE_;
  }
}
var du = [
    "mobxGuid",
    "spyListeners",
    "enforceActions",
    "computedRequiresReaction",
    "reactionRequiresObservable",
    "observableRequiresReaction",
    "allowStateReads",
    "disableErrorBoundaries",
    "runId",
    "UNCHANGED",
    "useProxies",
  ],
  pu = function () {
    ((this.version = 6),
      (this.UNCHANGED = {}),
      (this.trackingDerivation = null),
      (this.trackingContext = null),
      (this.runId = 0),
      (this.mobxGuid = 0),
      (this.inBatch = 0),
      (this.pendingUnobservations = []),
      (this.pendingReactions = []),
      (this.isRunningReactions = !1),
      (this.allowStateChanges = !1),
      (this.allowStateReads = !0),
      (this.enforceActions = !0),
      (this.spyListeners = []),
      (this.globalReactionErrorHandlers = []),
      (this.computedRequiresReaction = !1),
      (this.reactionRequiresObservable = !1),
      (this.observableRequiresReaction = !1),
      (this.disableErrorBoundaries = !1),
      (this.suppressReactionErrors = !1),
      (this.useProxies = !0),
      (this.verifyProxies = !1),
      (this.safeDescriptors = !0));
  },
  hu = !0,
  mu = !1,
  gu = (function () {
    var e = en();
    return (
      e.__mobxInstanceCount > 0 && !e.__mobxGlobals && (hu = !1),
      e.__mobxGlobals && e.__mobxGlobals.version !== new pu().version && (hu = !1),
      hu
        ? e.__mobxGlobals
          ? ((e.__mobxInstanceCount += 1),
            e.__mobxGlobals.UNCHANGED || (e.__mobxGlobals.UNCHANGED = {}),
            e.__mobxGlobals)
          : ((e.__mobxInstanceCount = 1), (e.__mobxGlobals = new pu()))
        : (setTimeout(function () {
            mu || Zt(35);
          }, 1),
          new pu())
    );
  })();
function vu() {
  return gu;
}
function bu() {
  var e = new pu();
  for (var t in e) -1 === du.indexOf(t) && (gu[t] = e[t]);
  gu.allowStateChanges = !gu.enforceActions;
}
function yu(e, t) {
  (e.observers_.add(t),
    e.lowestObserverState_ > t.dependenciesState_ &&
      (e.lowestObserverState_ = t.dependenciesState_));
}
function wu(e, t) {
  (e.observers_.delete(t), 0 === e.observers_.size && _u(e));
}
function _u(e) {
  !1 === e.isPendingUnobservation &&
    ((e.isPendingUnobservation = !0), gu.pendingUnobservations.push(e));
}
function Eu() {
  gu.inBatch++;
}
function Au() {
  if (0 === --gu.inBatch) {
    Bu();
    for (var e = gu.pendingUnobservations, t = 0; t < e.length; t++) {
      var n = e[t];
      ((n.isPendingUnobservation = !1),
        0 === n.observers_.size &&
          (n.isBeingObserved && ((n.isBeingObserved = !1), n.onBUO()),
          n instanceof Xr && n.suspend_()));
    }
    gu.pendingUnobservations = [];
  }
}
function Cu(e) {
  var t = gu.trackingDerivation;
  return null !== t
    ? (t.runId_ !== e.lastAccessedBy_ &&
        ((e.lastAccessedBy_ = t.runId_),
        (t.newObserving_[t.unboundDepsCount_++] = e),
        !e.isBeingObserved && gu.trackingContext && ((e.isBeingObserved = !0), e.onBO())),
      e.isBeingObserved)
    : (0 === e.observers_.size && gu.inBatch > 0 && _u(e), !1);
}
function Fu(e) {
  e.lowestObserverState_ !== Yr.STALE_ &&
    ((e.lowestObserverState_ = Yr.STALE_),
    e.observers_.forEach(function (e) {
      (e.dependenciesState_ === Yr.UP_TO_DATE_ && e.onBecomeStale_(),
        (e.dependenciesState_ = Yr.STALE_));
    }));
}
var Su = (function () {
  function e(e, t, n, r) {
    (void 0 === e && (e = "Reaction"),
      (this.name_ = void 0),
      (this.onInvalidate_ = void 0),
      (this.errorHandler_ = void 0),
      (this.requiresObservable_ = void 0),
      (this.observing_ = []),
      (this.newObserving_ = []),
      (this.dependenciesState_ = Yr.NOT_TRACKING_),
      (this.runId_ = 0),
      (this.unboundDepsCount_ = 0),
      (this.flags_ = 0),
      (this.isTracing_ = Zr.NONE),
      (this.name_ = e),
      (this.onInvalidate_ = t),
      (this.errorHandler_ = n),
      (this.requiresObservable_ = r));
  }
  var t = e.prototype;
  return (
    (t.onBecomeStale_ = function () {
      this.schedule_();
    }),
    (t.schedule_ = function () {
      this.isScheduled || ((this.isScheduled = !0), gu.pendingReactions.push(this), Bu());
    }),
    (t.runReaction_ = function () {
      if (!this.isDisposed) {
        (Eu(), (this.isScheduled = !1));
        var e = gu.trackingContext;
        if (((gu.trackingContext = this), nu(this))) {
          this.isTrackPending = !0;
          try {
            this.onInvalidate_();
          } catch (t) {
            this.reportExceptionInDerivation_(t);
          }
        }
        ((gu.trackingContext = e), Au());
      }
    }),
    (t.track = function (e) {
      if (!this.isDisposed) {
        (Eu(), (this.isRunning = !0));
        var t = gu.trackingContext;
        gu.trackingContext = this;
        var n = uu(this, e, void 0);
        ((gu.trackingContext = t),
          (this.isRunning = !1),
          (this.isTrackPending = !1),
          this.isDisposed && ou(this),
          tu(n) && this.reportExceptionInDerivation_(n.cause),
          Au());
      }
    }),
    (t.reportExceptionInDerivation_ = function (e) {
      var t = this;
      if (this.errorHandler_) this.errorHandler_(e, this);
      else {
        if (gu.disableErrorBoundaries) throw e;
        var n = "[mobx] uncaught error in '" + this + "'";
        (gu.suppressReactionErrors || console.error(n, e),
          gu.globalReactionErrorHandlers.forEach(function (n) {
            return n(e, t);
          }));
      }
    }),
    (t.dispose = function () {
      this.isDisposed || ((this.isDisposed = !0), this.isRunning || (Eu(), ou(this), Au()));
    }),
    (t.getDisposer_ = function (e) {
      var t = this,
        n = function n() {
          (t.dispose(),
            null == e || null == e.removeEventListener || e.removeEventListener("abort", n));
        };
      return (
        null == e || null == e.addEventListener || e.addEventListener("abort", n),
        (n[Wn] = this),
        "dispose" in Symbol && "symbol" == typeof Symbol.dispose && (n[Symbol.dispose] = n),
        n
      );
    }),
    (t.toString = function () {
      return "Reaction[" + this.name_ + "]";
    }),
    (t.trace = function (e) {
      void 0 === e && (e = !1);
    }),
    Pn(e, [
      {
        key: "isDisposed",
        get: function () {
          return Dn(this.flags_, e.isDisposedMask_);
        },
        set: function (t) {
          this.flags_ = xn(this.flags_, e.isDisposedMask_, t);
        },
      },
      {
        key: "isScheduled",
        get: function () {
          return Dn(this.flags_, e.isScheduledMask_);
        },
        set: function (t) {
          this.flags_ = xn(this.flags_, e.isScheduledMask_, t);
        },
      },
      {
        key: "isTrackPending",
        get: function () {
          return Dn(this.flags_, e.isTrackPendingMask_);
        },
        set: function (t) {
          this.flags_ = xn(this.flags_, e.isTrackPendingMask_, t);
        },
      },
      {
        key: "isRunning",
        get: function () {
          return Dn(this.flags_, e.isRunningMask_);
        },
        set: function (t) {
          this.flags_ = xn(this.flags_, e.isRunningMask_, t);
        },
      },
      {
        key: "diffValue",
        get: function () {
          return Dn(this.flags_, e.diffValueMask_) ? 1 : 0;
        },
        set: function (t) {
          this.flags_ = xn(this.flags_, e.diffValueMask_, 1 === t);
        },
      },
    ])
  );
})();
function ku(e) {
  return (
    gu.globalReactionErrorHandlers.push(e),
    function () {
      var t = gu.globalReactionErrorHandlers.indexOf(e);
      t >= 0 && gu.globalReactionErrorHandlers.splice(t, 1);
    }
  );
}
((Su.isDisposedMask_ = 1),
  (Su.isScheduledMask_ = 2),
  (Su.isTrackPendingMask_ = 4),
  (Su.isRunningMask_ = 8),
  (Su.diffValueMask_ = 16));
var Du = 100,
  xu = function (e) {
    return e();
  };
function Bu() {
  gu.inBatch > 0 || gu.isRunningReactions || xu(Ou);
}
function Ou() {
  gu.isRunningReactions = !0;
  for (var e = gu.pendingReactions, t = 0; e.length > 0;) {
    ++t === Du && (console.error("[mobx] cycle in reaction: " + e[0]), e.splice(0));
    for (var n = e.splice(0), r = 0, u = n.length; r < u; r++) n[r].runReaction_();
  }
  gu.isRunningReactions = !1;
}
var Pu = wn("Reaction", Su);
function Tu(e) {
  return (console.warn("[mobx.spy] Is a no-op in production builds"), function () {});
}
var Nu = "action",
  Ru = "autoAction",
  ju = "<unnamed action>",
  Mu = Yn(Nu),
  Lu = Yn("action.bound", { bound: !0 }),
  zu = Yn(Ru, { autoAction: !0 }),
  Uu = Yn("autoAction.bound", { autoAction: !0, bound: !0 });
function Iu(e) {
  return function (t, n) {
    return pn(t)
      ? Ir(t.name || ju, t, e)
      : pn(n)
        ? Ir(t, n, e)
        : In(n)
          ? (e ? zu : Mu).decorate_20223_(t, n)
          : hn(n)
            ? Un(t, n, e ? zu : Mu)
            : hn(t)
              ? zn(Yn(e ? Ru : Nu, { name: t, autoAction: e }))
              : void 0;
  };
}
var Wu = Iu(!1);
Object.assign(Wu, Mu);
var $u = Iu(!0);
function Vu(e) {
  return Wr(e.name || ju, !1, e, this, void 0);
}
function Hu(e) {
  return pn(e) && !0 === e.isMobxAction;
}
function qu(e, t) {
  var n, r, u, o;
  void 0 === t && (t = an);
  var i,
    a = null != (n = null == (r = t) ? void 0 : r.name) ? n : "Autorun";
  if (!t.scheduler && !t.delay)
    i = new Su(
      a,
      function () {
        this.track(c);
      },
      t.onError,
      t.requiresObservable,
    );
  else {
    var s = Gu(t),
      l = !1;
    i = new Su(
      a,
      function () {
        l ||
          ((l = !0),
          s(function () {
            ((l = !1), i.isDisposed || i.track(c));
          }));
      },
      t.onError,
      t.requiresObservable,
    );
  }
  function c() {
    e(i);
  }
  return (
    (null != (u = t) && null != (u = u.signal) && u.aborted) || i.schedule_(),
    i.getDisposer_(null == (o = t) ? void 0 : o.signal)
  );
}
(Object.assign($u, zu), (Wu.bound = zn(Lu)), ($u.bound = zn(Uu)));
var Qu = function (e) {
  return e();
};
function Gu(e) {
  return e.scheduler
    ? e.scheduler
    : e.delay
      ? function (t) {
          return setTimeout(t, e.delay);
        }
      : Qu;
}
function Ku(e, t, n) {
  var r, u, o;
  void 0 === n && (n = an);
  var i,
    a,
    s,
    l = null != (r = n.name) ? r : "Reaction",
    c = Wu(
      l,
      n.onError
        ? ((i = n.onError),
          (a = t),
          function () {
            try {
              return a.apply(this, arguments);
            } catch (e) {
              i.call(this, e);
            }
          })
        : t,
    ),
    f = !n.scheduler && !n.delay,
    d = Gu(n),
    p = !0,
    h = !1,
    m = n.compareStructural ? qn.structural : n.equals || qn.default,
    g = new Su(
      l,
      function () {
        p || f ? v() : h || ((h = !0), d(v));
      },
      n.onError,
      n.requiresObservable,
    );
  function v() {
    if (((h = !1), !g.isDisposed)) {
      var t = !1,
        r = s;
      (g.track(function () {
        var n = Hr(!1, function () {
          return e(g);
        });
        ((t = p || !m(s, n)), (s = n));
      }),
        ((p && n.fireImmediately) || (!p && t)) && c(s, r, g),
        (p = !1));
    }
  }
  return (
    (null != (u = n) && null != (u = u.signal) && u.aborted) || g.schedule_(),
    g.getDisposer_(null == (o = n) ? void 0 : o.signal)
  );
}
var Xu = "onBO",
  Yu = "onBUO";
function Zu(e, t, n) {
  return eo(Xu, e, t, n);
}
function Ju(e, t, n) {
  return eo(Yu, e, t, n);
}
function eo(e, t, n, r) {
  var u = "function" == typeof r ? $i(t, n) : $i(t),
    o = pn(r) ? r : n,
    i = e + "L";
  return (
    u[i] ? u[i].add(o) : (u[i] = new Set([o])),
    function () {
      var e = u[i];
      e && (e.delete(o), 0 === e.size && delete u[i]);
    }
  );
}
var to = "never",
  no = "always",
  ro = "observed";
function uo(e) {
  !0 === e.isolateGlobalState &&
    (function () {
      if (
        ((gu.pendingReactions.length || gu.inBatch || gu.isRunningReactions) && Zt(36),
        (mu = !0),
        hu)
      ) {
        var e = en();
        (0 === --e.__mobxInstanceCount && (e.__mobxGlobals = void 0), (gu = new pu()));
      }
    })();
  var t,
    n,
    r = e.useProxies,
    u = e.enforceActions;
  if (
    (void 0 !== r && (gu.useProxies = r === no || (r !== to && "undefined" != typeof Proxy)),
    "ifavailable" === r && (gu.verifyProxies = !0),
    void 0 !== u)
  ) {
    var o = u === no ? no : u === ro;
    ((gu.enforceActions = o), (gu.allowStateChanges = !0 !== o && o !== no));
  }
  ([
    "computedRequiresReaction",
    "reactionRequiresObservable",
    "observableRequiresReaction",
    "disableErrorBoundaries",
    "safeDescriptors",
  ].forEach(function (t) {
    t in e && (gu[t] = !!e[t]);
  }),
    (gu.allowStateReads = !gu.observableRequiresReaction),
    e.reactionScheduler &&
      ((t = e.reactionScheduler),
      (n = xu),
      (xu = function (e) {
        return t(function () {
          return n(e);
        });
      })));
}
function oo(e, t, n, r) {
  var u = kn(t);
  return (
    qi(function () {
      var t = ki(e, r)[Wn];
      Cn(u).forEach(function (e) {
        t.extend_(e, u[e], !n || !(e in n) || n[e]);
      });
    }),
    e
  );
}
function io(e, t) {
  return ao($i(e, t));
}
function ao(e) {
  var t,
    n = { name: e.name_ };
  return (
    e.observing_ &&
      e.observing_.length > 0 &&
      (n.dependencies = ((t = e.observing_), Array.from(new Set(t))).map(ao)),
    n
  );
}
function so(e, t) {
  return lo($i(e, t));
}
function lo(e) {
  var t = { name: e.name_ };
  return (
    (function (e) {
      return e.observers_ && e.observers_.size > 0;
    })(e) &&
      (t.observers = Array.from(
        (function (e) {
          return e.observers_;
        })(e),
      ).map(lo)),
    t
  );
}
var co = 0;
function fo() {
  this.message = "FLOW_CANCELLED";
}
function po(e) {
  return e instanceof fo;
}
fo.prototype = Object.create(Error.prototype);
var ho = nr("flow"),
  mo = nr("flow.bound", { bound: !0 }),
  go = Object.assign(function (e, t) {
    if (In(t)) return ho.decorate_20223_(e, t);
    if (hn(t)) return Un(e, t, ho);
    var n = e,
      r = n.name || "<unnamed flow>",
      u = function () {
        var e,
          t = arguments,
          u = ++co,
          o = Wu(r + " - runid: " + u + " - init", n).apply(this, t),
          i = void 0,
          a = new Promise(function (t, n) {
            var a = 0;
            function s(e) {
              var t;
              i = void 0;
              try {
                t = Wu(r + " - runid: " + u + " - yield " + a++, o.next).call(o, e);
              } catch (s) {
                return n(s);
              }
              c(t);
            }
            function l(e) {
              var t;
              i = void 0;
              try {
                t = Wu(r + " - runid: " + u + " - yield " + a++, o.throw).call(o, e);
              } catch (s) {
                return n(s);
              }
              c(t);
            }
            function c(e) {
              if (!pn(null == e ? void 0 : e.then))
                return e.done ? t(e.value) : (i = Promise.resolve(e.value)).then(s, l);
              e.then(c, n);
            }
            ((e = n), s(void 0));
          });
        return (
          (a.cancel = Wu(r + " - runid: " + u + " - cancel", function () {
            try {
              i && vo(i);
              var t = o.return(void 0),
                n = Promise.resolve(t.value);
              (n.then(dn, dn), vo(n), e(new fo()));
            } catch (r) {
              e(r);
            }
          })),
          a
        );
      };
    return ((u.isMobXFlow = !0), u);
  }, ho);
function vo(e) {
  pn(e.cancel) && e.cancel();
}
function bo(e) {
  return e;
}
function yo(e) {
  return !0 === (null == e ? void 0 : e.isMobXFlow);
}
function wo(e, t, n) {
  var r;
  return (
    bi(e) || pi(e) || Kr(e) ? (r = Vi(e)) : Bi(e) && (r = Vi(e, t)),
    (r.dehancer = "function" == typeof t ? t : n),
    function () {
      r.dehancer = void 0;
    }
  );
}
function _o(e, t, n) {
  return pn(n)
    ? (function (e, t, n) {
        return Vi(e, t).intercept_(n);
      })(e, t, n)
    : (function (e, t) {
        return Vi(e).intercept_(t);
      })(e, t);
}
function Eo(e, t) {
  return void 0 === t ? Jr(e) : !1 !== Bi(e) && !!e[Wn].values_.has(t) && Jr($i(e, t));
}
function Ao(e) {
  return Eo(e);
}
function Co(e, t) {
  return Eo(e, t);
}
function Fo(e, t) {
  return (
    !!e &&
    (void 0 !== t ? !!Bi(e) && e[Wn].values_.has(t) : Bi(e) || !!e[Wn] || Vn(e) || Pu(e) || Jr(e))
  );
}
function So(e) {
  return Fo(e);
}
function ko(e, t) {
  return Fo(e, t);
}
function Do(e) {
  return Bi(e)
    ? e[Wn].keys_()
    : bi(e) || Ei(e)
      ? Array.from(e.keys())
      : pi(e)
        ? e.map(function (e, t) {
            return t;
          })
        : void Zt(5);
}
function xo(e) {
  return Bi(e)
    ? Do(e).map(function (t) {
        return e[t];
      })
    : bi(e)
      ? Do(e).map(function (t) {
          return e.get(t);
        })
      : Ei(e)
        ? Array.from(e.values())
        : pi(e)
          ? e.slice()
          : void Zt(6);
}
function Bo(e) {
  return Bi(e)
    ? Do(e).map(function (t) {
        return [t, e[t]];
      })
    : bi(e)
      ? Do(e).map(function (t) {
          return [t, e.get(t)];
        })
      : Ei(e)
        ? Array.from(e.entries())
        : pi(e)
          ? e.map(function (e, t) {
              return [t, e];
            })
          : void Zt(7);
}
function Oo(e, t, n) {
  if (2 !== arguments.length || Ei(e))
    Bi(e)
      ? e[Wn].set_(t, n)
      : bi(e)
        ? e.set(t, n)
        : Ei(e)
          ? e.add(t)
          : pi(e)
            ? ("number" != typeof t && (t = parseInt(t, 10)),
              t < 0 && Zt("Invalid index: '" + t + "'"),
              Eu(),
              t >= e.length && (e.length = t + 1),
              (e[t] = n),
              Au())
            : Zt(8);
  else {
    Eu();
    var r = t;
    try {
      for (var u in r) Oo(e, u, r[u]);
    } finally {
      Au();
    }
  }
}
function Po(e, t) {
  Bi(e)
    ? e[Wn].delete_(t)
    : bi(e) || Ei(e)
      ? e.delete(t)
      : pi(e)
        ? ("number" != typeof t && (t = parseInt(t, 10)), e.splice(t, 1))
        : Zt(9);
}
function To(e, t) {
  return Bi(e)
    ? e[Wn].has_(t)
    : bi(e) || Ei(e)
      ? e.has(t)
      : pi(e)
        ? t >= 0 && t < e.length
        : void Zt(10);
}
function No(e, t) {
  if (To(e, t)) return Bi(e) ? e[Wn].get_(t) : bi(e) ? e.get(t) : pi(e) ? e[t] : void Zt(11);
}
function Ro(e, t, n) {
  if (Bi(e)) return e[Wn].defineProperty_(t, n);
  Zt(39);
}
function jo(e) {
  if (Bi(e)) return e[Wn].ownKeys_();
  Zt(38);
}
function Mo(e, t, n, r) {
  return pn(n)
    ? (function (e, t, n, r) {
        return Vi(e, t).observe_(n, r);
      })(e, t, n, r)
    : (function (e, t, n) {
        return Vi(e).observe_(t, n);
      })(e, t, n);
}
function Lo(e, t, n) {
  return (e.set(t, n), n);
}
function zo(e, t) {
  if (null == e || "object" != typeof e || e instanceof Date || !So(e)) return e;
  if (Kr(e) || Jr(e)) return zo(e.get(), t);
  if (t.has(e)) return t.get(e);
  if (pi(e)) {
    var n = Lo(t, e, new Array(e.length));
    return (
      e.forEach(function (e, r) {
        n[r] = zo(e, t);
      }),
      n
    );
  }
  if (Ei(e)) {
    var r = Lo(t, e, new Set());
    return (
      e.forEach(function (e) {
        r.add(zo(e, t));
      }),
      r
    );
  }
  if (bi(e)) {
    var u = Lo(t, e, new Map());
    return (
      e.forEach(function (e, n) {
        u.set(n, zo(e, t));
      }),
      u
    );
  }
  var o = Lo(t, e, {});
  return (
    jo(e).forEach(function (n) {
      un.propertyIsEnumerable.call(e, n) && (o[n] = zo(e[n], t));
    }),
    o
  );
}
function Uo(e, t) {
  return zo(e, new Map());
}
function Io() {}
function Wo(e, t) {
  (void 0 === t && (t = void 0), Eu());
  try {
    return e.apply(t);
  } finally {
    Au();
  }
}
function $o(e, t, n) {
  return 1 === arguments.length || (t && "object" == typeof t)
    ? (function (e, t) {
        var n, r, u;
        if (null != t && null != (n = t.signal) && n.aborted)
          return Object.assign(Promise.reject(new Error("WHEN_ABORTED")), {
            cancel: function () {
              return null;
            },
          });
        var o = new Promise(function (n, o) {
          var i,
            a = Vo(e, n, Nn({}, t, { onError: o }));
          ((r = function () {
            (a(), o(new Error("WHEN_CANCELLED")));
          }),
            (u = function () {
              (a(), o(new Error("WHEN_ABORTED")));
            }),
            null == t ||
              null == (i = t.signal) ||
              null == i.addEventListener ||
              i.addEventListener("abort", u));
        }).finally(function () {
          var e;
          return null == t || null == (e = t.signal) || null == e.removeEventListener
            ? void 0
            : e.removeEventListener("abort", u);
        });
        return ((o.cancel = r), o);
      })(e, t)
    : Vo(e, t, n || {});
}
function Vo(e, t, n) {
  var r;
  if ("number" == typeof n.timeout) {
    var u = new Error("WHEN_TIMEOUT");
    r = setTimeout(function () {
      if (!i[Wn].isDisposed) {
        if ((i(), !n.onError)) throw u;
        n.onError(u);
      }
    }, n.timeout);
  }
  n.name = "When";
  var o = Ir("When-effect", t),
    i = qu(function (t) {
      Hr(!1, e) && (t.dispose(), r && clearTimeout(r), o());
    }, n);
  return i;
}
function Ho(e) {
  return e[Wn];
}
go.bound = zn(mo);
var qo = {
  has: function (e, t) {
    return Ho(e).has_(t);
  },
  get: function (e, t) {
    return Ho(e).get_(t);
  },
  set: function (e, t, n) {
    var r;
    return !!hn(t) && (null == (r = Ho(e).set_(t, n, !0)) || r);
  },
  deleteProperty: function (e, t) {
    var n;
    return !!hn(t) && (null == (n = Ho(e).delete_(t, !0)) || n);
  },
  defineProperty: function (e, t, n) {
    var r;
    return null == (r = Ho(e).defineProperty_(t, n)) || r;
  },
  ownKeys: function (e) {
    return Ho(e).ownKeys_();
  },
  preventExtensions: function (e) {
    Zt(13);
  },
};
function Qo(e) {
  return void 0 !== e.interceptors_ && e.interceptors_.length > 0;
}
function Go(e, t) {
  var n = e.interceptors_ || (e.interceptors_ = []);
  return (
    n.push(t),
    fn(function () {
      var e = n.indexOf(t);
      -1 !== e && n.splice(e, 1);
    })
  );
}
function Ko(e, t) {
  var n = au();
  try {
    for (
      var r = [].concat(e.interceptors_ || []), u = 0, o = r.length;
      u < o && ((t = r[u](t)) && !t.type && Zt(14), t);
      u++
    );
    return t;
  } finally {
    su(n);
  }
}
function Xo(e) {
  return void 0 !== e.changeListeners_ && e.changeListeners_.length > 0;
}
function Yo(e, t) {
  var n = e.changeListeners_ || (e.changeListeners_ = []);
  return (
    n.push(t),
    fn(function () {
      var e = n.indexOf(t);
      -1 !== e && n.splice(e, 1);
    })
  );
}
function Zo(e, t) {
  var n = au(),
    r = e.changeListeners_;
  if (r) {
    for (var u = 0, o = (r = r.slice()).length; u < o; u++) r[u](t);
    su(n);
  }
}
function Jo(e, t, n) {
  return (
    qi(function () {
      var r = ki(e, n)[Wn];
      ((t ??= (function (e) {
        return (Sn(e, Ln) || bn(e, Ln, Nn({}, e[Ln])), e[Ln]);
      })(e)),
        Cn(t).forEach(function (e) {
          return r.make_(e, t[e]);
        }));
    }),
    e
  );
}
var ei = Symbol("mobx-keys");
function ti(e, t, n) {
  return gn(e)
    ? oo(e, e, t, n)
    : (qi(function () {
        var r = ki(e, n)[Wn];
        if (!e[ei]) {
          var u = Object.getPrototypeOf(e),
            o = new Set([].concat(Cn(e), Cn(u)));
          (o.delete("constructor"), o.delete(Wn), bn(u, ei, o));
        }
        e[ei].forEach(function (e) {
          return r.make_(e, !t || !(e in t) || t[e]);
        });
      }),
      e);
}
var ni = "splice",
  ri = "update",
  ui = {
    get: function (e, t) {
      var n = e[Wn];
      return t === Wn
        ? n
        : "length" === t
          ? n.getArrayLength_()
          : "string" != typeof t || isNaN(t)
            ? Sn(ai, t)
              ? ai[t]
              : e[t]
            : n.get_(parseInt(t));
    },
    set: function (e, t, n) {
      var r = e[Wn];
      return (
        "length" === t && r.setArrayLength_(n),
        "symbol" == typeof t || isNaN(t) ? (e[t] = n) : r.set_(parseInt(t), n),
        !0
      );
    },
    preventExtensions: function () {
      Zt(15);
    },
  },
  oi = (function () {
    function e(e, t, n, r) {
      (void 0 === e && (e = "ObservableArray"),
        (this.owned_ = void 0),
        (this.legacyMode_ = void 0),
        (this.atom_ = void 0),
        (this.values_ = []),
        (this.interceptors_ = void 0),
        (this.changeListeners_ = void 0),
        (this.enhancer_ = void 0),
        (this.dehancer = void 0),
        (this.proxy_ = void 0),
        (this.lastKnownLength_ = 0),
        (this.owned_ = n),
        (this.legacyMode_ = r),
        (this.atom_ = new $n(e)),
        (this.enhancer_ = function (e, n) {
          return t(e, n, "ObservableArray[..]");
        }));
    }
    var t = e.prototype;
    return (
      (t.dehanceValue_ = function (e) {
        return void 0 !== this.dehancer ? this.dehancer(e) : e;
      }),
      (t.dehanceValues_ = function (e) {
        return void 0 !== this.dehancer && e.length > 0 ? e.map(this.dehancer) : e;
      }),
      (t.intercept_ = function (e) {
        return Go(this, e);
      }),
      (t.observe_ = function (e, t) {
        return (
          void 0 === t && (t = !1),
          t &&
            e({
              observableKind: "array",
              object: this.proxy_,
              debugObjectName: this.atom_.name_,
              type: "splice",
              index: 0,
              added: this.values_.slice(),
              addedCount: this.values_.length,
              removed: [],
              removedCount: 0,
            }),
          Yo(this, e)
        );
      }),
      (t.getArrayLength_ = function () {
        return (this.atom_.reportObserved(), this.values_.length);
      }),
      (t.setArrayLength_ = function (e) {
        ("number" != typeof e || isNaN(e) || e < 0) && Zt("Out of range: " + e);
        var t = this.values_.length;
        if (e !== t)
          if (e > t) {
            for (var n = new Array(e - t), r = 0; r < e - t; r++) n[r] = void 0;
            this.spliceWithArray_(t, 0, n);
          } else this.spliceWithArray_(e, t - e);
      }),
      (t.updateArrayLength_ = function (e, t) {
        (e !== this.lastKnownLength_ && Zt(16),
          (this.lastKnownLength_ += t),
          this.legacyMode_ && t > 0 && Ii(e + t + 1));
      }),
      (t.spliceWithArray_ = function (e, t, n) {
        var r = this;
        this.atom_;
        var u = this.values_.length;
        if (
          (void 0 === e ? (e = 0) : e > u ? (e = u) : e < 0 && (e = Math.max(0, u + e)),
          (t = 1 === arguments.length ? u - e : null == t ? 0 : Math.max(0, Math.min(t, u - e))),
          void 0 === n && (n = on),
          Qo(this))
        ) {
          var o = Ko(this, { object: this.proxy_, type: ni, index: e, removedCount: t, added: n });
          if (!o) return on;
          ((t = o.removedCount), (n = o.added));
        }
        if (
          ((n =
            0 === n.length
              ? n
              : n.map(function (e) {
                  return r.enhancer_(e, void 0);
                })),
          this.legacyMode_)
        ) {
          var i = n.length - t;
          this.updateArrayLength_(u, i);
        }
        var a = this.spliceItemsIntoValues_(e, t, n);
        return (
          (0 === t && 0 === n.length) || this.notifyArraySplice_(e, n, a),
          this.dehanceValues_(a)
        );
      }),
      (t.spliceItemsIntoValues_ = function (e, t, n) {
        var r;
        if (n.length < 1e4) return (r = this.values_).splice.apply(r, [e, t].concat(n));
        var u = this.values_.slice(e, e + t),
          o = this.values_.slice(e + t);
        this.values_.length += n.length - t;
        for (var i = 0; i < n.length; i++) this.values_[e + i] = n[i];
        for (var a = 0; a < o.length; a++) this.values_[e + n.length + a] = o[a];
        return u;
      }),
      (t.notifyArrayChildUpdate_ = function (e, t, n) {
        var r = !this.owned_ && !1,
          u = Xo(this),
          o =
            u || r
              ? {
                  observableKind: "array",
                  object: this.proxy_,
                  type: ri,
                  debugObjectName: this.atom_.name_,
                  index: e,
                  newValue: t,
                  oldValue: n,
                }
              : null;
        (this.atom_.reportChanged(), u && Zo(this, o));
      }),
      (t.notifyArraySplice_ = function (e, t, n) {
        var r = !this.owned_ && !1,
          u = Xo(this),
          o =
            u || r
              ? {
                  observableKind: "array",
                  object: this.proxy_,
                  debugObjectName: this.atom_.name_,
                  type: ni,
                  index: e,
                  removed: n,
                  added: t,
                  removedCount: n.length,
                  addedCount: t.length,
                }
              : null;
        (this.atom_.reportChanged(), u && Zo(this, o));
      }),
      (t.get_ = function (e) {
        if (!(this.legacyMode_ && e >= this.values_.length))
          return (this.atom_.reportObserved(), this.dehanceValue_(this.values_[e]));
        console.warn("[mobx] Out of bounds read: " + e);
      }),
      (t.set_ = function (e, t) {
        var n = this.values_;
        if ((this.legacyMode_ && e > n.length && Zt(17, e, n.length), e < n.length)) {
          this.atom_;
          var r = n[e];
          if (Qo(this)) {
            var u = Ko(this, { type: ri, object: this.proxy_, index: e, newValue: t });
            if (!u) return;
            t = u.newValue;
          }
          (t = this.enhancer_(t, r)) !== r && ((n[e] = t), this.notifyArrayChildUpdate_(e, t, r));
        } else {
          for (var o = new Array(e + 1 - n.length), i = 0; i < o.length - 1; i++) o[i] = void 0;
          ((o[o.length - 1] = t), this.spliceWithArray_(n.length, 0, o));
        }
      }),
      e
    );
  })();
function ii(e, t, n, r) {
  return (
    void 0 === n && (n = "ObservableArray"),
    void 0 === r && (r = !1),
    cn(),
    qi(function () {
      var u = new oi(n, t, r, !1);
      yn(u.values_, Wn, u);
      var o = new Proxy(u.values_, ui);
      return ((u.proxy_ = o), e && e.length && u.spliceWithArray_(0, 0, e), o);
    })
  );
}
var ai = {
  clear: function () {
    return this.splice(0);
  },
  replace: function (e) {
    var t = this[Wn];
    return t.spliceWithArray_(0, t.values_.length, e);
  },
  toJSON: function () {
    return this.slice();
  },
  splice: function (e, t) {
    for (var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), u = 2; u < n; u++)
      r[u - 2] = arguments[u];
    var o = this[Wn];
    switch (arguments.length) {
      case 0:
        return [];
      case 1:
        return o.spliceWithArray_(e);
      case 2:
        return o.spliceWithArray_(e, t);
    }
    return o.spliceWithArray_(e, t, r);
  },
  spliceWithArray: function (e, t, n) {
    return this[Wn].spliceWithArray_(e, t, n);
  },
  push: function () {
    for (var e = this[Wn], t = arguments.length, n = new Array(t), r = 0; r < t; r++)
      n[r] = arguments[r];
    return (e.spliceWithArray_(e.values_.length, 0, n), e.values_.length);
  },
  pop: function () {
    return this.splice(Math.max(this[Wn].values_.length - 1, 0), 1)[0];
  },
  shift: function () {
    return this.splice(0, 1)[0];
  },
  unshift: function () {
    for (var e = this[Wn], t = arguments.length, n = new Array(t), r = 0; r < t; r++)
      n[r] = arguments[r];
    return (e.spliceWithArray_(0, 0, n), e.values_.length);
  },
  reverse: function () {
    return (gu.trackingDerivation && Zt(37, "reverse"), this.replace(this.slice().reverse()), this);
  },
  sort: function () {
    gu.trackingDerivation && Zt(37, "sort");
    var e = this.slice();
    return (e.sort.apply(e, arguments), this.replace(e), this);
  },
  remove: function (e) {
    var t = this[Wn],
      n = t.dehanceValues_(t.values_).indexOf(e);
    return n > -1 && (this.splice(n, 1), !0);
  },
};
function si(e, t) {
  "function" == typeof Array.prototype[e] && (ai[e] = t(e));
}
function li(e) {
  return function () {
    var t = this[Wn];
    t.atom_.reportObserved();
    var n = t.dehanceValues_(t.values_);
    return n[e].apply(n, arguments);
  };
}
function ci(e) {
  return function (t, n) {
    var r = this,
      u = this[Wn];
    return (
      u.atom_.reportObserved(),
      u.dehanceValues_(u.values_)[e](function (e, u) {
        return t.call(n, e, u, r);
      })
    );
  };
}
function fi(e) {
  return function () {
    var t = this,
      n = this[Wn];
    n.atom_.reportObserved();
    var r = n.dehanceValues_(n.values_),
      u = arguments[0];
    return (
      (arguments[0] = function (e, n, r) {
        return u(e, n, r, t);
      }),
      r[e].apply(r, arguments)
    );
  };
}
(si("at", li),
  si("concat", li),
  si("flat", li),
  si("includes", li),
  si("indexOf", li),
  si("join", li),
  si("lastIndexOf", li),
  si("slice", li),
  si("toString", li),
  si("toLocaleString", li),
  si("toSorted", li),
  si("toSpliced", li),
  si("with", li),
  si("every", ci),
  si("filter", ci),
  si("find", ci),
  si("findIndex", ci),
  si("findLast", ci),
  si("findLastIndex", ci),
  si("flatMap", ci),
  si("forEach", ci),
  si("map", ci),
  si("some", ci),
  si("toReversed", ci),
  si("reduce", fi),
  si("reduceRight", fi));
var di = wn("ObservableArrayAdministration", oi);
function pi(e) {
  return mn(e) && di(e[Wn]);
}
var hi = {},
  mi = "add",
  gi = "delete",
  vi = (function () {
    function e(e, t, n) {
      var r = this;
      (void 0 === t && (t = Qn),
        void 0 === n && (n = "ObservableMap"),
        (this.enhancer_ = void 0),
        (this.name_ = void 0),
        (this[Wn] = hi),
        (this.data_ = void 0),
        (this.hasMap_ = void 0),
        (this.keysAtom_ = void 0),
        (this.interceptors_ = void 0),
        (this.changeListeners_ = void 0),
        (this.dehancer = void 0),
        (this.enhancer_ = t),
        (this.name_ = n),
        pn(Map) || Zt(18),
        qi(function () {
          ((r.keysAtom_ = Hn("ObservableMap.keys()")),
            (r.data_ = new Map()),
            (r.hasMap_ = new Map()),
            e && r.merge(e));
        }));
    }
    var t = e.prototype;
    return (
      (t.has_ = function (e) {
        return this.data_.has(e);
      }),
      (t.has = function (e) {
        var t = this;
        if (!gu.trackingDerivation) return this.has_(e);
        var n = this.hasMap_.get(e);
        if (!n) {
          var r = (n = new Gr(this.has_(e), Gn, "ObservableMap.key?", !1));
          (this.hasMap_.set(e, r),
            Ju(r, function () {
              return t.hasMap_.delete(e);
            }));
        }
        return n.get();
      }),
      (t.set = function (e, t) {
        var n = this.has_(e);
        if (Qo(this)) {
          var r = Ko(this, { type: n ? ri : mi, object: this, newValue: t, name: e });
          if (!r) return this;
          t = r.newValue;
        }
        return (n ? this.updateValue_(e, t) : this.addValue_(e, t), this);
      }),
      (t.delete = function (e) {
        var t = this;
        if ((this.keysAtom_, Qo(this) && !Ko(this, { type: gi, object: this, name: e }))) return !1;
        if (this.has_(e)) {
          var n = Xo(this),
            r = n
              ? {
                  observableKind: "map",
                  debugObjectName: this.name_,
                  type: gi,
                  object: this,
                  oldValue: this.data_.get(e).value_,
                  name: e,
                }
              : null;
          return (
            Wo(function () {
              var n;
              (t.keysAtom_.reportChanged(),
                null == (n = t.hasMap_.get(e)) || n.setNewValue_(!1),
                t.data_.get(e).setNewValue_(void 0),
                t.data_.delete(e));
            }),
            n && Zo(this, r),
            !0
          );
        }
        return !1;
      }),
      (t.updateValue_ = function (e, t) {
        var n = this.data_.get(e);
        if ((t = n.prepareNewValue_(t)) !== gu.UNCHANGED) {
          var r = Xo(this),
            u = r
              ? {
                  observableKind: "map",
                  debugObjectName: this.name_,
                  type: ri,
                  object: this,
                  oldValue: n.value_,
                  name: e,
                  newValue: t,
                }
              : null;
          (n.setNewValue_(t), r && Zo(this, u));
        }
      }),
      (t.addValue_ = function (e, t) {
        var n = this;
        (this.keysAtom_,
          Wo(function () {
            var r,
              u = new Gr(t, n.enhancer_, "ObservableMap.key", !1);
            (n.data_.set(e, u),
              (t = u.value_),
              null == (r = n.hasMap_.get(e)) || r.setNewValue_(!0),
              n.keysAtom_.reportChanged());
          }));
        var r = Xo(this),
          u = r
            ? {
                observableKind: "map",
                debugObjectName: this.name_,
                type: mi,
                object: this,
                name: e,
                newValue: t,
              }
            : null;
        r && Zo(this, u);
      }),
      (t.get = function (e) {
        return this.has(e)
          ? this.dehanceValue_(this.data_.get(e).get())
          : this.dehanceValue_(void 0);
      }),
      (t.dehanceValue_ = function (e) {
        return void 0 !== this.dehancer ? this.dehancer(e) : e;
      }),
      (t.keys = function () {
        return (this.keysAtom_.reportObserved(), this.data_.keys());
      }),
      (t.values = function () {
        var e = this,
          t = this.keys();
        return yi({
          next: function () {
            var n = t.next(),
              r = n.done,
              u = n.value;
            return { done: r, value: r ? void 0 : e.get(u) };
          },
        });
      }),
      (t.entries = function () {
        var e = this,
          t = this.keys();
        return yi({
          next: function () {
            var n = t.next(),
              r = n.done,
              u = n.value;
            return { done: r, value: r ? void 0 : [u, e.get(u)] };
          },
        });
      }),
      (t[Symbol.iterator] = function () {
        return this.entries();
      }),
      (t.forEach = function (e, t) {
        for (var n, r = Tn(this); !(n = r()).done;) {
          var u = n.value,
            o = u[0],
            i = u[1];
          e.call(t, i, o, this);
        }
      }),
      (t.merge = function (e) {
        var t = this;
        return (
          bi(e) && (e = new Map(e)),
          Wo(function () {
            var n;
            gn(e)
              ? (function (e) {
                  var t = Object.keys(e);
                  if (!An) return t;
                  var n = Object.getOwnPropertySymbols(e);
                  return n.length
                    ? [].concat(
                        t,
                        n.filter(function (t) {
                          return un.propertyIsEnumerable.call(e, t);
                        }),
                      )
                    : t;
                })(e).forEach(function (n) {
                  return t.set(n, e[n]);
                })
              : Array.isArray(e)
                ? e.forEach(function (e) {
                    var n = e[0],
                      r = e[1];
                    return t.set(n, r);
                  })
                : _n(e)
                  ? ((n = e),
                    null !==
                      Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(n))) &&
                      Zt(19, e),
                    e.forEach(function (e, n) {
                      return t.set(n, e);
                    }))
                  : null != e && Zt(20, e);
          }),
          this
        );
      }),
      (t.clear = function () {
        var e = this;
        Wo(function () {
          iu(function () {
            for (var t, n = Tn(e.keys()); !(t = n()).done;) {
              var r = t.value;
              e.delete(r);
            }
          });
        });
      }),
      (t.replace = function (e) {
        var t = this;
        return (
          Wo(function () {
            for (
              var n,
                r = (function (e) {
                  if (_n(e) || bi(e)) return e;
                  if (Array.isArray(e)) return new Map(e);
                  if (gn(e)) {
                    var t = new Map();
                    for (var n in e) t.set(n, e[n]);
                    return t;
                  }
                  return Zt(21, e);
                })(e),
                u = new Map(),
                o = !1,
                i = Tn(t.data_.keys());
              !(n = i()).done;
            ) {
              var a = n.value;
              if (!r.has(a))
                if (t.delete(a)) o = !0;
                else {
                  var s = t.data_.get(a);
                  u.set(a, s);
                }
            }
            for (var l, c = Tn(r.entries()); !(l = c()).done;) {
              var f = l.value,
                d = f[0],
                p = f[1],
                h = t.data_.has(d);
              if ((t.set(d, p), t.data_.has(d))) {
                var m = t.data_.get(d);
                (u.set(d, m), h || (o = !0));
              }
            }
            if (!o)
              if (t.data_.size !== u.size) t.keysAtom_.reportChanged();
              else
                for (var g = t.data_.keys(), v = u.keys(), b = g.next(), y = v.next(); !b.done;) {
                  if (b.value !== y.value) {
                    t.keysAtom_.reportChanged();
                    break;
                  }
                  ((b = g.next()), (y = v.next()));
                }
            t.data_ = u;
          }),
          this
        );
      }),
      (t.toString = function () {
        return "[object ObservableMap]";
      }),
      (t.toJSON = function () {
        return Array.from(this);
      }),
      (t.observe_ = function (e, t) {
        return Yo(this, e);
      }),
      (t.intercept_ = function (e) {
        return Go(this, e);
      }),
      Pn(e, [
        {
          key: "size",
          get: function () {
            return (this.keysAtom_.reportObserved(), this.data_.size);
          },
        },
        {
          key: Symbol.toStringTag,
          get: function () {
            return "Map";
          },
        },
      ])
    );
  })(),
  bi = wn("ObservableMap", vi);
function yi(e) {
  return ((e[Symbol.toStringTag] = "MapIterator"), Ji(e));
}
var wi = {},
  _i = (function () {
    function e(e, t, n) {
      var r = this;
      (void 0 === t && (t = Qn),
        void 0 === n && (n = "ObservableSet"),
        (this.name_ = void 0),
        (this[Wn] = wi),
        (this.data_ = new Set()),
        (this.atom_ = void 0),
        (this.changeListeners_ = void 0),
        (this.interceptors_ = void 0),
        (this.dehancer = void 0),
        (this.enhancer_ = void 0),
        (this.name_ = n),
        pn(Set) || Zt(22),
        (this.enhancer_ = function (e, r) {
          return t(e, r, n);
        }),
        qi(function () {
          ((r.atom_ = Hn(r.name_)), e && r.replace(e));
        }));
    }
    var t = e.prototype;
    return (
      (t.dehanceValue_ = function (e) {
        return void 0 !== this.dehancer ? this.dehancer(e) : e;
      }),
      (t.clear = function () {
        var e = this;
        Wo(function () {
          iu(function () {
            for (var t, n = Tn(e.data_.values()); !(t = n()).done;) {
              var r = t.value;
              e.delete(r);
            }
          });
        });
      }),
      (t.forEach = function (e, t) {
        for (var n, r = Tn(this); !(n = r()).done;) {
          var u = n.value;
          e.call(t, u, u, this);
        }
      }),
      (t.add = function (e) {
        var t = this;
        if ((this.atom_, Qo(this))) {
          var n = Ko(this, { type: mi, object: this, newValue: e });
          if (!n) return this;
          e = n.newValue;
        }
        if (!this.has(e)) {
          Wo(function () {
            (t.data_.add(t.enhancer_(e, void 0)), t.atom_.reportChanged());
          });
          var r = Xo(this),
            u = r
              ? {
                  observableKind: "set",
                  debugObjectName: this.name_,
                  type: mi,
                  object: this,
                  newValue: e,
                }
              : null;
          r && Zo(this, u);
        }
        return this;
      }),
      (t.delete = function (e) {
        var t = this;
        if (Qo(this) && !Ko(this, { type: gi, object: this, oldValue: e })) return !1;
        if (this.has(e)) {
          var n = Xo(this),
            r = n
              ? {
                  observableKind: "set",
                  debugObjectName: this.name_,
                  type: gi,
                  object: this,
                  oldValue: e,
                }
              : null;
          return (
            Wo(function () {
              (t.atom_.reportChanged(), t.data_.delete(e));
            }),
            n && Zo(this, r),
            !0
          );
        }
        return !1;
      }),
      (t.has = function (e) {
        return (this.atom_.reportObserved(), this.data_.has(this.dehanceValue_(e)));
      }),
      (t.entries = function () {
        var e = this.values();
        return Ai({
          next: function () {
            var t = e.next(),
              n = t.value,
              r = t.done;
            return r ? { value: void 0, done: r } : { value: [n, n], done: r };
          },
        });
      }),
      (t.keys = function () {
        return this.values();
      }),
      (t.values = function () {
        this.atom_.reportObserved();
        var e = this,
          t = this.data_.values();
        return Ai({
          next: function () {
            var n = t.next(),
              r = n.value,
              u = n.done;
            return u ? { value: void 0, done: u } : { value: e.dehanceValue_(r), done: u };
          },
        });
      }),
      (t.intersection = function (e) {
        return En(e) && !Ei(e) ? e.intersection(this) : new Set(this).intersection(e);
      }),
      (t.union = function (e) {
        return En(e) && !Ei(e) ? e.union(this) : new Set(this).union(e);
      }),
      (t.difference = function (e) {
        return new Set(this).difference(e);
      }),
      (t.symmetricDifference = function (e) {
        return En(e) && !Ei(e) ? e.symmetricDifference(this) : new Set(this).symmetricDifference(e);
      }),
      (t.isSubsetOf = function (e) {
        return new Set(this).isSubsetOf(e);
      }),
      (t.isSupersetOf = function (e) {
        return new Set(this).isSupersetOf(e);
      }),
      (t.isDisjointFrom = function (e) {
        return En(e) && !Ei(e) ? e.isDisjointFrom(this) : new Set(this).isDisjointFrom(e);
      }),
      (t.replace = function (e) {
        var t = this;
        return (
          Ei(e) && (e = new Set(e)),
          Wo(function () {
            Array.isArray(e) || En(e)
              ? (t.clear(),
                e.forEach(function (e) {
                  return t.add(e);
                }))
              : null != e && Zt("Cannot initialize set from " + e);
          }),
          this
        );
      }),
      (t.observe_ = function (e, t) {
        return Yo(this, e);
      }),
      (t.intercept_ = function (e) {
        return Go(this, e);
      }),
      (t.toJSON = function () {
        return Array.from(this);
      }),
      (t.toString = function () {
        return "[object ObservableSet]";
      }),
      (t[Symbol.iterator] = function () {
        return this.values();
      }),
      Pn(e, [
        {
          key: "size",
          get: function () {
            return (this.atom_.reportObserved(), this.data_.size);
          },
        },
        {
          key: Symbol.toStringTag,
          get: function () {
            return "Set";
          },
        },
      ])
    );
  })(),
  Ei = wn("ObservableSet", _i);
function Ai(e) {
  return ((e[Symbol.toStringTag] = "SetIterator"), Ji(e));
}
var Ci = Object.create(null),
  Fi = "remove",
  Si = (function () {
    function e(e, t, n, r) {
      (void 0 === t && (t = new Map()),
        void 0 === r && (r = gr),
        (this.target_ = void 0),
        (this.values_ = void 0),
        (this.name_ = void 0),
        (this.defaultAnnotation_ = void 0),
        (this.keysAtom_ = void 0),
        (this.changeListeners_ = void 0),
        (this.interceptors_ = void 0),
        (this.proxy_ = void 0),
        (this.isPlainObject_ = void 0),
        (this.appliedAnnotations_ = void 0),
        (this.pendingKeys_ = void 0),
        (this.target_ = e),
        (this.values_ = t),
        (this.name_ = n),
        (this.defaultAnnotation_ = r),
        (this.keysAtom_ = new $n("ObservableObject.keys")),
        (this.isPlainObject_ = gn(this.target_)));
    }
    var t = e.prototype;
    return (
      (t.getObservablePropValue_ = function (e) {
        return this.values_.get(e).get();
      }),
      (t.setObservablePropValue_ = function (e, t) {
        var n = this.values_.get(e);
        if (n instanceof Xr) return (n.set(t), !0);
        if (Qo(this)) {
          var r = Ko(this, { type: ri, object: this.proxy_ || this.target_, name: e, newValue: t });
          if (!r) return null;
          t = r.newValue;
        }
        if ((t = n.prepareNewValue_(t)) !== gu.UNCHANGED) {
          var u = Xo(this),
            o = u
              ? {
                  type: ri,
                  observableKind: "object",
                  debugObjectName: this.name_,
                  object: this.proxy_ || this.target_,
                  oldValue: n.value_,
                  name: e,
                  newValue: t,
                }
              : null;
          (n.setNewValue_(t), u && Zo(this, o));
        }
        return !0;
      }),
      (t.get_ = function (e) {
        return (gu.trackingDerivation && !Sn(this.target_, e) && this.has_(e), this.target_[e]);
      }),
      (t.set_ = function (e, t, n) {
        return (
          void 0 === n && (n = !1),
          Sn(this.target_, e)
            ? this.values_.has(e)
              ? this.setObservablePropValue_(e, t)
              : n
                ? Reflect.set(this.target_, e, t)
                : ((this.target_[e] = t), !0)
            : this.extend_(
                e,
                { value: t, enumerable: !0, writable: !0, configurable: !0 },
                this.defaultAnnotation_,
                n,
              )
        );
      }),
      (t.has_ = function (e) {
        if (!gu.trackingDerivation) return e in this.target_;
        this.pendingKeys_ || (this.pendingKeys_ = new Map());
        var t = this.pendingKeys_.get(e);
        return (
          t ||
            ((t = new Gr(e in this.target_, Gn, "ObservableObject.key?", !1)),
            this.pendingKeys_.set(e, t)),
          t.get()
        );
      }),
      (t.make_ = function (e, t) {
        if ((!0 === t && (t = this.defaultAnnotation_), !1 !== t)) {
          if (!(e in this.target_)) {
            var n;
            if (null != (n = this.target_[Ln]) && n[e]) return;
            Zt(1, t.annotationType_, this.name_ + "." + e.toString());
          }
          for (var r = this.target_; r && r !== un;) {
            var u = nn(r, e);
            if (u) {
              var o = t.make_(this, e, u, r);
              if (0 === o) return;
              if (1 === o) break;
            }
            r = Object.getPrototypeOf(r);
          }
          Oi(this, t, e);
        }
      }),
      (t.extend_ = function (e, t, n, r) {
        if ((void 0 === r && (r = !1), !0 === n && (n = this.defaultAnnotation_), !1 === n))
          return this.defineProperty_(e, t, r);
        var u = n.extend_(this, e, t, r);
        return (u && Oi(this, n, e), u);
      }),
      (t.defineProperty_ = function (e, t, n) {
        (void 0 === n && (n = !1), this.keysAtom_);
        try {
          Eu();
          var r = this.delete_(e);
          if (!r) return r;
          if (Qo(this)) {
            var u = Ko(this, {
              object: this.proxy_ || this.target_,
              name: e,
              type: mi,
              newValue: t.value,
            });
            if (!u) return null;
            var o = u.newValue;
            t.value !== o && (t = Nn({}, t, { value: o }));
          }
          if (n) {
            if (!Reflect.defineProperty(this.target_, e, t)) return !1;
          } else rn(this.target_, e, t);
          this.notifyPropertyAddition_(e, t.value);
        } finally {
          Au();
        }
        return !0;
      }),
      (t.defineObservableProperty_ = function (e, t, n, r) {
        (void 0 === r && (r = !1), this.keysAtom_);
        try {
          Eu();
          var u = this.delete_(e);
          if (!u) return u;
          if (Qo(this)) {
            var o = Ko(this, {
              object: this.proxy_ || this.target_,
              name: e,
              type: mi,
              newValue: t,
            });
            if (!o) return null;
            t = o.newValue;
          }
          var i = xi(e),
            a = {
              configurable: !gu.safeDescriptors || this.isPlainObject_,
              enumerable: !0,
              get: i.get,
              set: i.set,
            };
          if (r) {
            if (!Reflect.defineProperty(this.target_, e, a)) return !1;
          } else rn(this.target_, e, a);
          var s = new Gr(t, n, "ObservableObject.key", !1);
          (this.values_.set(e, s), this.notifyPropertyAddition_(e, s.value_));
        } finally {
          Au();
        }
        return !0;
      }),
      (t.defineComputedProperty_ = function (e, t, n) {
        (void 0 === n && (n = !1), this.keysAtom_);
        try {
          Eu();
          var r = this.delete_(e);
          if (!r) return r;
          if (
            Qo(this) &&
            !Ko(this, { object: this.proxy_ || this.target_, name: e, type: mi, newValue: void 0 })
          )
            return null;
          (t.name || (t.name = "ObservableObject.key"), (t.context = this.proxy_ || this.target_));
          var u = xi(e),
            o = {
              configurable: !gu.safeDescriptors || this.isPlainObject_,
              enumerable: !1,
              get: u.get,
              set: u.set,
            };
          if (n) {
            if (!Reflect.defineProperty(this.target_, e, o)) return !1;
          } else rn(this.target_, e, o);
          (this.values_.set(e, new Xr(t)), this.notifyPropertyAddition_(e, void 0));
        } finally {
          Au();
        }
        return !0;
      }),
      (t.delete_ = function (e, t) {
        if ((void 0 === t && (t = !1), this.keysAtom_, !Sn(this.target_, e))) return !0;
        if (Qo(this) && !Ko(this, { object: this.proxy_ || this.target_, name: e, type: Fi }))
          return null;
        try {
          var n;
          Eu();
          var r,
            u = Xo(this),
            o = this.values_.get(e),
            i = void 0;
          if (!o && u) i = null == (r = nn(this.target_, e)) ? void 0 : r.value;
          if (t) {
            if (!Reflect.deleteProperty(this.target_, e)) return !1;
          } else delete this.target_[e];
          if (
            (o && (this.values_.delete(e), o instanceof Gr && (i = o.value_), Fu(o)),
            this.keysAtom_.reportChanged(),
            null == (n = this.pendingKeys_) || null == (n = n.get(e)) || n.set(e in this.target_),
            u)
          ) {
            var a = {
              type: Fi,
              observableKind: "object",
              object: this.proxy_ || this.target_,
              debugObjectName: this.name_,
              oldValue: i,
              name: e,
            };
            u && Zo(this, a);
          }
        } finally {
          Au();
        }
        return !0;
      }),
      (t.observe_ = function (e, t) {
        return Yo(this, e);
      }),
      (t.intercept_ = function (e) {
        return Go(this, e);
      }),
      (t.notifyPropertyAddition_ = function (e, t) {
        var n,
          r = Xo(this);
        if (r) {
          var u = r
            ? {
                type: mi,
                observableKind: "object",
                debugObjectName: this.name_,
                object: this.proxy_ || this.target_,
                name: e,
                newValue: t,
              }
            : null;
          r && Zo(this, u);
        }
        (null == (n = this.pendingKeys_) || null == (n = n.get(e)) || n.set(!0),
          this.keysAtom_.reportChanged());
      }),
      (t.ownKeys_ = function () {
        return (this.keysAtom_.reportObserved(), Cn(this.target_));
      }),
      (t.keys_ = function () {
        return (this.keysAtom_.reportObserved(), Object.keys(this.target_));
      }),
      e
    );
  })();
function ki(e, t) {
  var n;
  if (Sn(e, Wn)) return e;
  var r = null != (n = null == t ? void 0 : t.name) ? n : "ObservableObject";
  return (
    bn(
      e,
      Wn,
      new Si(
        e,
        new Map(),
        String(r),
        (function (e) {
          var t;
          return e ? (null != (t = e.defaultDecorator) ? t : vr(e)) : void 0;
        })(t),
      ),
    ),
    e
  );
}
var Di = wn("ObservableObjectAdministration", Si);
function xi(e) {
  return (
    Ci[e] ||
    (Ci[e] = {
      get: function () {
        return this[Wn].getObservablePropValue_(e);
      },
      set: function (t) {
        return this[Wn].setObservablePropValue_(e, t);
      },
    })
  );
}
function Bi(e) {
  return !!mn(e) && Di(e[Wn]);
}
function Oi(e, t, n) {
  var r;
  null == (r = e.target_[Ln]) || delete r[n];
}
var Pi,
  Ti,
  Ni = zi(0),
  Ri = (function () {
    var e = !1,
      t = {};
    return (
      Object.defineProperty(t, "0", {
        set: function () {
          e = !0;
        },
      }),
      (Object.create(t)[0] = 1),
      !1 === e
    );
  })(),
  ji = 0,
  Mi = function () {};
((Pi = Mi),
  (Ti = Array.prototype),
  Object.setPrototypeOf
    ? Object.setPrototypeOf(Pi.prototype, Ti)
    : void 0 !== Pi.prototype.__proto__
      ? (Pi.prototype.__proto__ = Ti)
      : (Pi.prototype = Ti));
var Li = (function (e) {
  function t(t, n, r, u) {
    var o;
    return (
      void 0 === r && (r = "ObservableArray"),
      void 0 === u && (u = !1),
      (o = e.call(this) || this),
      qi(function () {
        var e = new oi(r, n, u, !0);
        ((e.proxy_ = o),
          yn(o, Wn, e),
          t && t.length && o.spliceWithArray(0, 0, t),
          Ri && Object.defineProperty(o, "0", Ni));
      }),
      o
    );
  }
  Rn(t, e);
  var n = t.prototype;
  return (
    (n.concat = function () {
      this[Wn].atom_.reportObserved();
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
      return Array.prototype.concat.apply(
        this.slice(),
        t.map(function (e) {
          return pi(e) ? e.slice() : e;
        }),
      );
    }),
    (n[Symbol.iterator] = function () {
      var e = this,
        t = 0;
      return Ji({
        next: function () {
          return t < e.length ? { value: e[t++], done: !1 } : { done: !0, value: void 0 };
        },
      });
    }),
    Pn(t, [
      {
        key: "length",
        get: function () {
          return this[Wn].getArrayLength_();
        },
        set: function (e) {
          this[Wn].setArrayLength_(e);
        },
      },
      {
        key: Symbol.toStringTag,
        get: function () {
          return "Array";
        },
      },
    ])
  );
})(Mi);
function zi(e) {
  return {
    enumerable: !1,
    configurable: !0,
    get: function () {
      return this[Wn].get_(e);
    },
    set: function (t) {
      this[Wn].set_(e, t);
    },
  };
}
function Ui(e) {
  rn(Li.prototype, "" + e, zi(e));
}
function Ii(e) {
  if (e > ji) {
    for (var t = ji; t < e + 100; t++) Ui(t);
    ji = e;
  }
}
function Wi(e, t, n) {
  return new Li(e, t, n);
}
function $i(e, t) {
  if ("object" == typeof e && null !== e) {
    if (pi(e)) return (void 0 !== t && Zt(23), e[Wn].atom_);
    if (Ei(e)) return e.atom_;
    if (bi(e)) {
      if (void 0 === t) return e.keysAtom_;
      var n = e.data_.get(t) || e.hasMap_.get(t);
      return (n || Zt(25, t, Hi(e)), n);
    }
    if (Bi(e)) {
      if (!t) return Zt(26);
      var r = e[Wn].values_.get(t);
      return (r || Zt(27, t, Hi(e)), r);
    }
    if (Vn(e) || Jr(e) || Pu(e)) return e;
  } else if (pn(e) && Pu(e[Wn])) return e[Wn];
  Zt(28);
}
function Vi(e, t) {
  return (
    e || Zt(29),
    void 0 !== t
      ? Vi($i(e, t))
      : Vn(e) || Jr(e) || Pu(e) || bi(e) || Ei(e)
        ? e
        : e[Wn]
          ? e[Wn]
          : void Zt(24, e)
  );
}
function Hi(e, t) {
  var n;
  if (void 0 !== t) n = $i(e, t);
  else {
    if (Hu(e)) return e.name;
    n = Bi(e) || bi(e) || Ei(e) ? Vi(e) : $i(e);
  }
  return n.name_;
}
function qi(e) {
  var t = au(),
    n = qr(!0);
  Eu();
  try {
    return e();
  } finally {
    (Au(), Qr(n), su(t));
  }
}
(Object.entries(ai).forEach(function (e) {
  var t = e[0],
    n = e[1];
  "concat" !== t && bn(Li.prototype, t, n);
}),
  Ii(1e3));
var Qi,
  Gi = un.toString;
function Ki(e, t, n) {
  return (void 0 === n && (n = -1), Xi(e, t, n));
}
function Xi(e, t, n, r, u) {
  if (e === t) return 0 !== e || 1 / e == 1 / t;
  if (null == e || null == t) return !1;
  if (e != e) return t != t;
  var o = typeof e;
  if ("function" !== o && "object" !== o && "object" != typeof t) return !1;
  var i = Gi.call(e);
  if (i !== Gi.call(t)) return !1;
  switch (i) {
    case "[object RegExp]":
    case "[object String]":
      return "" + e == "" + t;
    case "[object Number]":
      return +e != +e ? +t != +t : 0 === +e ? 1 / +e == 1 / t : +e === +t;
    case "[object Date]":
    case "[object Boolean]":
      return +e === +t;
    case "[object Symbol]":
      return "undefined" != typeof Symbol && Symbol.valueOf.call(e) === Symbol.valueOf.call(t);
    case "[object Map]":
    case "[object Set]":
      n >= 0 && n++;
  }
  ((e = Yi(e)), (t = Yi(t)));
  var a = "[object Array]" === i;
  if (!a) {
    if ("object" != typeof e || "object" != typeof t) return !1;
    var s = e.constructor,
      l = t.constructor;
    if (
      s !== l &&
      !(pn(s) && s instanceof s && pn(l) && l instanceof l) &&
      "constructor" in e &&
      "constructor" in t
    )
      return !1;
  }
  if (0 === n) return !1;
  (n < 0 && (n = -1), (u = u || []));
  for (var c = (r = r || []).length; c--;) if (r[c] === e) return u[c] === t;
  if ((r.push(e), u.push(t), a)) {
    if ((c = e.length) !== t.length) return !1;
    for (; c--;) if (!Xi(e[c], t[c], n - 1, r, u)) return !1;
  } else {
    var f = Object.keys(e),
      d = f.length;
    if (Object.keys(t).length !== d) return !1;
    for (var p = 0; p < d; p++) {
      var h = f[p];
      if (!Sn(t, h) || !Xi(e[h], t[h], n - 1, r, u)) return !1;
    }
  }
  return (r.pop(), u.pop(), !0);
}
function Yi(e) {
  return pi(e) ? e.slice() : _n(e) || bi(e) || En(e) || Ei(e) ? Array.from(e.entries()) : e;
}
var Zi = (null == (Qi = en().Iterator) ? void 0 : Qi.prototype) || {};
function Ji(e) {
  return ((e[Symbol.iterator] = ea), Object.assign(Object.create(Zi), e));
}
function ea() {
  return this;
}
(["Symbol", "Map", "Set"].forEach(function (e) {
  void 0 === en()[e] && Zt("MobX requires global '" + e + "' to be available or polyfilled");
}),
  "object" == typeof __MOBX_DEVTOOLS_GLOBAL_HOOK__ &&
    __MOBX_DEVTOOLS_GLOBAL_HOOK__.injectMobx({ spy: Tu, extras: { getDebugName: Hi }, $mobx: Wn }));
var ta = (e) => {
    let t,
      n = null;
    return (
      (n = requestAnimationFrame(() => {
        n = requestAnimationFrame(() => {
          ((n = null), (t = e()));
        });
      })),
      () => {
        ("function" == typeof t && t(), null !== n && cancelAnimationFrame(n));
      }
    );
  },
  na = (e, t) => {
    let n;
    const r = setTimeout(() => {
      n = e();
    }, t);
    return () => {
      ("function" == typeof n && n(), clearTimeout(r));
    };
  };
function ra(e, t) {
  e || console.error(t || "Assertion failed");
}
ra.log = function (e, t) {
  e || console.error(t || "Assertion failed");
};
var ua = ["I", "IV", "V", "IX", "X", "XL", "L", "XC", "C", "CD", "D", "CM", "M"],
  oa = [1, 4, 5, 9, 10, 40, 50, 90, 100, 400, 500, 900, 1e3],
  ia = [void 0, "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"],
  aa = ["ko", "no"].includes(z.resolve("langCode"));
function sa(e) {
  return e <= 0
    ? (console.error("Arabic value must be greater than zero."), String(e))
    : aa
      ? String(e)
      : (function (e) {
          if (e <= 10) return ia[e] ?? String(e);
          let t = "";
          for (let n = oa.length - 1; n >= 0; n--) {
            let r = oa[n];
            for (; void 0 !== r && e >= r;) ((t += ua[n]), (e -= r));
          }
          return t;
        })(e);
}
var la = class {
    items = [];
    get length() {
      return this.items.length;
    }
    push(e) {
      this.items.push(e);
    }
    pop() {
      return this.items.pop();
    }
    peek() {
      return this.items[this.items.length - 1];
    }
    clear() {
      this.items = [];
    }
    includes(e) {
      return this.items.includes(e);
    }
    some(e) {
      return this.items.some(e);
    }
    remove(e) {
      const t = this.items.indexOf(e);
      return -1 !== t && (this.items.splice(t, 1), !0);
    }
    isEmpty() {
      return 0 === this.items.length;
    }
    toArray() {
      return this.items.slice();
    }
  },
  ca = 0;
function fa(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .replace(/ /g, " ")
      .matchAll(
        /[(（《「]*["'][^'"]*["'][。，:;：；—！!？?》」•%)、]*|.*?(?=[(（《「]*["'])|.*/gsu,
      );
  for (const [r] of n) {
    const e = r.matchAll(
      /[(（《「“‘'"]*[\u4E00-\u9FFF\u3400-\u4DBF%][。，:;：；—！!？?》」•%)、’”'"]*|[(（《「“‘'"]*[a-zA-Z0-9-.,]+[。，:;：；—！!？?》」•%)、’”'"]*|\xa0|[^\u4E00-\u9FFF\u3400-\u4DBF\s]/gu,
    );
    for (const [n] of e) t.push(n);
  }
  return t;
}
var da = {
  zh_cn: fa,
  zh_sg: fa,
  zh_tw: fa,
  ja: function (e) {
    const t = [],
      n = e
        .replace(/&nbsp;/g, " ")
        .matchAll(
          /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
        );
    for (const [r] of n) t.push(r);
    return t;
  },
  ko: function (e) {
    const t = [],
      n = e
        .replace(/&nbsp;/g, " ")
        .matchAll(
          /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
        );
    for (const [r] of n) t.push(r);
    return t;
  },
  th: function (e) {
    const t = [],
      n = e
        .replace(/&nbsp;/g, " ")
        .matchAll(
          /[【「(（『"《]?[\u0E00-\u0E7F%](?:[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E。!?,.:、…・/ー—–!%+?）)】」"》』]+)?|[「【(（『《"]?\d+(?:,\d{3})*(?:-\d+(?:,\d{3})*)?(?:\s*[a-zA-Z\u0E00-\u0E7F/%]+)?(?:[。.,，、:;：；!?）)】」"》・%)、]+)?|[「【(（『《"]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?"》】」）)』]+)?|[\u00A0 ]|[^\s]/gu,
        );
    for (const [r] of n)
      /^\s+$/.test(r)
        ? t.length
          ? (t[t.length - 1] += r)
          : t.push(r)
        : 1 === t.length && t[0]?.startsWith("  ")
          ? (t[0] = " " + r)
          : t.push(r);
    return t;
  },
};
function pa(e) {
  return e.split(" ");
}
var ha = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"]);
function ma(e, t, n) {
  return ha.has(t)
    ? e.map(n)
    : e.map((e, t, r) => (t === r.length - 1 ? n(e, t, r) : n(`${e} `, t, r)));
}
function ga(e, t) {
  return (da[t] ?? pa)(e);
}
var va = (0, le.createContext)(void 0);
function ba() {
  const e = (0, le.useContext)(va);
  if (!e) throw new Error("useMediaContext must be used within a MediaProvider");
  return e;
}
var ya = {
    extraSmall: "extraSmall",
    small: "small",
    medium: "medium",
    large: "large",
    extraLarge: "extraLarge",
  },
  wa = {
    extraSmall: {
      weight: 0,
      name: ya.extraSmall,
      className: "mediaExtraSmall",
      width: 1280,
      height: 768,
    },
    small: { weight: 1, name: ya.small, className: "mediaSmall", width: 1366, height: 768 },
    medium: { weight: 2, name: ya.medium, className: "mediaMedium", width: 1600, height: 900 },
    large: { weight: 3, name: ya.large, className: "mediaLarge", width: 1920, height: 1080 },
    extraLarge: {
      weight: 4,
      name: ya.extraLarge,
      className: "mediaExtraLarge",
      width: 2560,
      height: 1440,
    },
  },
  _a = (function (e) {
    return (
      (e[(e.Small = wa.small.width)] = "Small"),
      (e[(e.Medium = wa.medium.width)] = "Medium"),
      (e[(e.Large = wa.large.width)] = "Large"),
      (e[(e.ExtraLarge = wa.extraLarge.width)] = "ExtraLarge"),
      e
    );
  })({}),
  Ea = (function (e) {
    return (
      (e[(e.Small = wa.small.width)] = "Small"),
      (e[(e.Medium = wa.medium.width)] = "Medium"),
      (e[(e.Large = wa.large.width)] = "Large"),
      (e[(e.ExtraLarge = wa.extraLarge.width)] = "ExtraLarge"),
      e
    );
  })({}),
  Aa = (function (e) {
    return (
      (e[(e.Small = wa.small.height)] = "Small"),
      (e[(e.Medium = wa.medium.height)] = "Medium"),
      (e[(e.Large = wa.large.height)] = "Large"),
      (e[(e.ExtraLarge = wa.extraLarge.height)] = "ExtraLarge"),
      e
    );
  })({}),
  Ca = Object.values(wa),
  Fa = n((e) => {
    var t = Symbol.for("react.transitional.element"),
      n = Symbol.for("react.fragment");
    function r(e, n, r) {
      var u = null;
      if ((void 0 !== r && (u = "" + r), void 0 !== n.key && (u = "" + n.key), "key" in n))
        for (var o in ((r = {}), n)) "key" !== o && (r[o] = n[o]);
      else r = n;
      return (
        (n = r.ref),
        { $$typeof: t, type: e, key: u, ref: void 0 !== n ? n : null, props: r }
      );
    }
    ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
  }),
  Sa = n((e, t) => {
    t.exports = Fa();
  }),
  ka = t(Sa());
function Da(e, t) {
  const n = t["width" === e ? "height" : "width"],
    r = new Set(t[e].classes),
    u = new Set(
      n.classes.filter((e) => !(!e.endsWith("Width") && !e.endsWith("Height")) || r.has(e)),
    );
  return Array.from(new Set([...r, ...u])).join(" ");
}
var xa = () => {
  const e = Ve("rem");
  return (function (e, t, n) {
    const r = Ca.reduce(
        (n, r) => (
          r.width <= e &&
            (n.width.classes.push(r.className, `${r.className}Width`),
            n.width.names.push(r.name),
            (n.width.weight += 1)),
          r.height <= t &&
            (n.height.classes.push(r.className, `${r.className}Height`),
            n.height.names.push(r.name),
            (n.height.weight += 1)),
          n
        ),
        {
          width: { classes: [], names: [], weight: 0 },
          height: { classes: [], names: [], weight: 0 },
        },
      ),
      u = r.width.weight <= r.height.weight ? "width" : "height",
      o = r[u],
      i = wa[o.names[o.names.length - 1] ?? ya.extraSmall],
      a = r.width.names,
      s = r.height.names,
      l = a[a.length - 1] ?? ya.extraSmall,
      c = s[s.length - 1] ?? ya.extraSmall,
      f = { width: wa[l].width, height: wa[c].height };
    return {
      mediaClass: Da(u, r),
      breakpoint: i,
      screenWidthRem: e,
      screenHeightRem: t,
      breaks: o.names,
      sides: f,
      mediaSize: i.width,
      mediaWidth: f.width,
      mediaHeight: f.height,
      upscale: n > 1,
    };
  })(e.width, e.height, mt(1));
};
function Ba({ children: e }) {
  const [t, n] = (0, le.useState)(xa);
  return (
    (0, le.useLayoutEffect)(() => {
      function e() {
        n(xa);
      }
      e();
      const t = ze(e),
        r = Ue(e);
      return () => {
        (t(), r());
      };
    }, []),
    (0, ka.jsx)(va.Provider, { value: t, children: e })
  );
}
function Oa() {
  return ba();
}
function Pa({ children: e, className: t, ...n }) {
  const { mediaClass: r, upscale: u } = Oa();
  return (0, ka.jsx)("div", {
    className: de(t, "media-wrapper", r, u && "media-upscale"),
    ...n,
    children: e,
  });
}
function Ta({ children: e, ...t }) {
  return (0, ka.jsx)(Ba, { children: (0, ka.jsx)(Pa, { ...t, children: e }) });
}
function Na(e, t, n) {
  return n ? e.breaks.reduce((e, t) => (n[t] ? { ...e, ...n[t] } : e), t) : t;
}
function Ra(e, t) {
  return Na(Oa(), e, t);
}
function ja(e, t) {
  const n = Oa();
  return (0, le.useMemo)(() => {
    const [t, r] = e();
    return Na(n, t, r);
  }, [n.breakpoint.name, n.breaks, ...t]);
}
function Ma(e, t) {
  return Oa().upscale ? t : e;
}
function La(e, t) {
  const n = Oa();
  return t
    ? Object.values(wa).reduce(
        (e, r) => (t[r.name] && n.sides.width >= r.width ? { ...e, ...t[r.name] } : e),
        e,
      )
    : e;
}
var za = e({
    BREAKPOINTS: () => Ca,
    MediaContext: () => va,
    MediaHeight: () => Aa,
    MediaSize: () => _a,
    MediaWidth: () => Ea,
    MediaWrapper: () => Ta,
    MediaWrapperElement: () => Pa,
    UPSCALE: () => "upscale",
    breakpoints: () => ya,
    breakpointsByType: () => wa,
    useAdaptive: () => Ra,
    useAdaptiveMemo: () => ja,
    useAdaptiveWidth: () => La,
    useMedia: () => Oa,
    useMediaContext: () => ba,
    useUpscale: () => Ma,
  }),
  Ua = (e) => {
    const t = (0, le.useRef)(void 0);
    return (
      (0, le.useEffect)(() => {
        t.current = e;
      }, [e]),
      t.current
    );
  };
function Ia() {
  const [e, t] = (0, le.useState)(() => Ve("rem"));
  return (
    (0, le.useEffect)(() => {
      function e() {
        t(Ve("rem"));
      }
      const n = ze(e),
        r = Ue(e);
      return () => {
        (n(), r());
      };
    }, []),
    e
  );
}
var Wa = [];
function $a(e) {
  const t = (0, le.useRef)(e);
  return (
    (0, le.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, le.useCallback)((...e) => (0, t.current)(...e), Wa)
  );
}
var Va = (e, t, n = !0) => {
  const r = $a((e) => {
    const n = e[0];
    n && t(n);
  });
  (0, le.useEffect)(() => {
    if (!e.current || !n) return;
    const t = new ResizeObserver((e) => r(e));
    return (
      t.observe(e.current),
      () => {
        t.disconnect();
      }
    );
  }, [r, n, e]);
};
function Ha() {
  return (0, le.useMemo)(() => {
    const e = {},
      t = (t) => (e[t] || (e[t] = new Set()), e[t]),
      n = (e, n) => {
        t(e).delete(n);
      };
    return {
      on: (e, r) => (t(e).add(r), () => n(e, r)),
      off: n,
      trigger: (e, ...n) => {
        for (const r of t(e).values()) r(...n);
      },
    };
  }, []);
}
function qa(e) {
  (0, le.useEffect)(e, []);
}
function Qa(e) {
  (0, le.useEffect)(() => e, []);
}
var Ga = () => {
    const e = new Map();
    function t(t) {
      const n = e.get(t);
      if (n) return n;
      const r = new la();
      return (e.set(t, r), r);
    }
    function n(t, n) {
      const r = e.get(t);
      return !!r && r.remove(n);
    }
    return {
      handlers: e,
      obtain: t,
      register: function (e, r) {
        if (e === Lt.NONE) return Tt;
        const u = t(e);
        return (u.includes(r) || u.push(r), () => n(e, r));
      },
      unregister: n,
      takeCurrent: function (t) {
        const n = e.get(t);
        if (!n) return;
        const r = n.peek();
        return r || void 0;
      },
    };
  },
  Ka = (0, le.createContext)(void 0);
function Xa(e, t, n, r = !1) {
  const u = zt(e),
    o = $a((e) => {
      vt() || (n(e), gt(), r && e.stopPropagation());
    }),
    i = (function () {
      const e = (0, le.useContext)(Ka);
      if (!e)
        throw new Error("useHierarchicalKeyEvents must be used within a hierarchyKeyDown.Provider");
      return e;
    })(),
    a = (0, le.useMemo)(() => i[t].register(u, o), [i, t, u, o]);
  (0, le.useEffect)(() => a, [a]);
}
function Ya(e, t, n = !1) {
  return Xa(zt(e), "keydown", t, n);
}
function Za(e) {
  const t = (0, le.useMemo)(Ga, []),
    n = (0, le.useMemo)(Ga, []);
  (0, le.useEffect)(() => {
    function e(e) {
      t.takeCurrent(e.code)?.(e);
    }
    function r(e) {
      n.takeCurrent(e.code)?.(e);
    }
    return (
      window.addEventListener("keydown", e),
      window.addEventListener("keyup", r),
      () => {
        (window.removeEventListener("keydown", e), window.removeEventListener("keyup", r));
      }
    );
  }, [t, n]);
  const r = (0, le.useMemo)(
    () => ({
      keydown: { register: t.register, unregister: t.unregister },
      keyup: { register: n.register, unregister: n.unregister },
    }),
    [t, n],
  );
  return (0, ka.jsx)(Ka.Provider, { value: r, children: e.children });
}
var Ja = (e) => {
  console.error(e.type + ": useKeydownListener hook :: Callback is not defined");
};
function es(e = Lt.ESCAPE, t = Ja, n = !1) {
  const r = zt(e);
  (0, le.useEffect)(() => {
    if (r !== Lt.NONE)
      return (
        window.addEventListener("keydown", e, n),
        () => window.removeEventListener("keydown", e, n)
      );
    function e(e) {
      e.code !== r || vt() || (t(e), gt(), n && e.stopPropagation());
    }
  }, [t, r, n]);
}
function ts(e) {
  return Ya(Lt.ESCAPE, e);
}
var ns = (e) => {
    const t = (0, le.useRef)(0);
    (0, le.useEffect)(() => () => cancelAnimationFrame(t.current), []);
    return [
      () => {
        const n = () => {
          e() && (t.current = requestAnimationFrame(n));
        };
        n();
      },
      () => cancelAnimationFrame(t.current),
    ];
  },
  rs = ys(),
  us = (e) => ms(e, rs),
  os = ys();
us.write = (e) => ms(e, os);
var is = ys();
us.onStart = (e) => ms(e, is);
var as = ys();
us.onFrame = (e) => ms(e, as);
var ss = ys();
us.onFinish = (e) => ms(e, ss);
var ls = [];
us.setTimeout = (e, t) => {
  const n = us.now() + t,
    r = () => {
      const e = ls.findIndex((e) => e.cancel == r);
      (~e && ls.splice(e, 1), (ps -= ~e ? 1 : 0));
    },
    u = { time: n, handler: e, cancel: r };
  return (ls.splice(cs(n), 0, u), (ps += 1), gs(), u);
};
var cs = (e) => ~(~ls.findIndex((t) => t.time > e) || ~ls.length);
((us.cancel = (e) => {
  (is.delete(e), as.delete(e), ss.delete(e), rs.delete(e), os.delete(e));
}),
  (us.sync = (e) => {
    ((hs = !0), us.batchedUpdates(e), (hs = !1));
  }),
  (us.throttle = (e) => {
    let t;
    function n() {
      try {
        e(...t);
      } finally {
        t = null;
      }
    }
    function r(...e) {
      ((t = e), us.onStart(n));
    }
    return (
      (r.handler = e),
      (r.cancel = () => {
        (is.delete(n), (t = null));
      }),
      r
    );
  }));
var fs = "undefined" != typeof window ? window.requestAnimationFrame : () => {};
((us.use = (e) => (fs = e)),
  (us.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
  (us.batchedUpdates = (e) => e()),
  (us.catch = console.error),
  (us.frameLoop = "always"),
  (us.advance = () => {
    "demand" !== us.frameLoop
      ? console.warn(
          "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
        )
      : bs();
  }));
var ds = -1,
  ps = 0,
  hs = !1;
function ms(e, t) {
  hs ? (t.delete(e), e(0)) : (t.add(e), gs());
}
function gs() {
  ds < 0 && ((ds = 0), "demand" !== us.frameLoop && fs(vs));
}
function vs() {
  ~ds && (fs(vs), us.batchedUpdates(bs));
}
function bs() {
  const e = ds;
  ds = us.now();
  const t = cs(ds);
  (t && (ws(ls.splice(0, t), (e) => e.handler()), (ps -= t)),
    ps
      ? (is.flush(),
        rs.flush(e ? Math.min(64, ds - e) : 16.667),
        as.flush(),
        os.flush(),
        ss.flush())
      : (ds = -1));
}
function ys() {
  let e = new Set(),
    t = e;
  return {
    add(n) {
      ((ps += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((ps -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = new Set()), (ps -= t.size), ws(t, (t) => t(n) && e.add(t)), (ps += e.size), (t = e));
    },
  };
}
function ws(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      us.catch(n);
    }
  });
}
var _s = Object.defineProperty,
  Es = {};
function As() {}
((e, t) => {
  for (var n in t) _s(e, n, { get: t[n], enumerable: !0 });
})(Es, {
  assign: () => Ms,
  colors: () => Ns,
  createStringInterpolator: () => Bs,
  skipAnimation: () => Rs,
  to: () => Os,
  willAdvance: () => js,
});
var Cs = {
  arr: Array.isArray,
  obj: (e) => !!e && "Object" === e.constructor.name,
  fun: (e) => "function" == typeof e,
  str: (e) => "string" == typeof e,
  num: (e) => "number" == typeof e,
  und: (e) => void 0 === e,
};
function Fs(e, t) {
  if (Cs.arr(e)) {
    if (!Cs.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
var Ss = (e, t) => e.forEach(t);
function ks(e, t, n) {
  if (Cs.arr(e)) for (let r = 0; r < e.length; r++) t.call(n, e[r], `${r}`);
  else for (const r in e) e.hasOwnProperty(r) && t.call(n, e[r], r);
}
var Ds = (e) => (Cs.und(e) ? [] : Cs.arr(e) ? e : [e]);
function xs(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), Ss(n, t));
  }
}
var Bs,
  Os,
  Ps = (e, ...t) => xs(e, (e) => e(...t)),
  Ts = () =>
    "undefined" == typeof window ||
    !window.navigator ||
    /ServerSideRendering|^Deno\//.test(window.navigator.userAgent),
  Ns = null,
  Rs = !1,
  js = As,
  Ms = (e) => {
    (e.to && (Os = e.to),
      e.now && (us.now = e.now),
      void 0 !== e.colors && (Ns = e.colors),
      null != e.skipAnimation && (Rs = e.skipAnimation),
      e.createStringInterpolator && (Bs = e.createStringInterpolator),
      e.requestAnimationFrame && us.use(e.requestAnimationFrame),
      e.batchedUpdates && (us.batchedUpdates = e.batchedUpdates),
      e.willAdvance && (js = e.willAdvance),
      e.frameLoop && (us.frameLoop = e.frameLoop));
  },
  Ls = new Set(),
  zs = [],
  Us = [],
  Is = 0,
  Ws = {
    get idle() {
      return !Ls.size && !zs.length;
    },
    start(e) {
      Is > e.priority ? (Ls.add(e), us.onStart($s)) : (Vs(e), us(qs));
    },
    advance: qs,
    sort(e) {
      if (Is) us.onFrame(() => Ws.sort(e));
      else {
        const t = zs.indexOf(e);
        ~t && (zs.splice(t, 1), Hs(e));
      }
    },
    clear() {
      ((zs = []), Ls.clear());
    },
  };
function $s() {
  (Ls.forEach(Vs), Ls.clear(), us(qs));
}
function Vs(e) {
  zs.includes(e) || Hs(e);
}
function Hs(e) {
  zs.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(zs, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function qs(e) {
  const t = Us;
  for (let n = 0; n < zs.length; n++) {
    const r = zs[n];
    ((Is = r.priority), r.idle || (js(r), r.advance(e), r.idle || t.push(r)));
  }
  return ((Is = 0), ((Us = zs).length = 0), (zs = t).length > 0);
}
var Qs = "[-+]?\\d*\\.?\\d+",
  Gs = Qs + "%";
function Ks(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
var Xs = new RegExp("rgb" + Ks(Qs, Qs, Qs)),
  Ys = new RegExp("rgba" + Ks(Qs, Qs, Qs, Qs)),
  Zs = new RegExp("hsl" + Ks(Qs, Gs, Gs)),
  Js = new RegExp("hsla" + Ks(Qs, Gs, Gs, Qs)),
  el = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  tl = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  nl = /^#([0-9a-fA-F]{6})$/,
  rl = /^#([0-9a-fA-F]{8})$/;
function ul(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function ol(e, t, n) {
  const r = n < 0.5 ? n * (1 + t) : n + t - n * t,
    u = 2 * n - r,
    o = ul(u, r, e + 1 / 3),
    i = ul(u, r, e),
    a = ul(u, r, e - 1 / 3);
  return (Math.round(255 * o) << 24) | (Math.round(255 * i) << 16) | (Math.round(255 * a) << 8);
}
function il(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function al(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function sl(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function ll(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function cl(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = nl.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : Ns && void 0 !== Ns[e]
          ? Ns[e]
          : (t = Xs.exec(e))
            ? ((il(t[1]) << 24) | (il(t[2]) << 16) | (il(t[3]) << 8) | 255) >>> 0
            : (t = Ys.exec(e))
              ? ((il(t[1]) << 24) | (il(t[2]) << 16) | (il(t[3]) << 8) | sl(t[4])) >>> 0
              : (t = el.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = rl.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = tl.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Zs.exec(e))
                      ? (255 | ol(al(t[1]), ll(t[2]), ll(t[3]))) >>> 0
                      : (t = Js.exec(e))
                        ? (ol(al(t[1]), ll(t[2]), ll(t[3])) | sl(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
var fl = (e, t, n) => {
  if (Cs.fun(e)) return e;
  if (Cs.arr(e)) return fl({ range: e, output: t, extrapolate: n });
  if (Cs.str(e.output[0])) return Bs(e);
  const r = e,
    u = r.output,
    o = r.range || [0, 1],
    i = r.extrapolateLeft || r.extrapolate || "extend",
    a = r.extrapolateRight || r.extrapolate || "extend",
    s = r.easing || ((e) => e);
  return (e) => {
    const t = (function (e, t) {
      for (var n = 1; n < t.length - 1 && !(t[n] >= e); ++n);
      return n - 1;
    })(e, o);
    return (function (e, t, n, r, u, o, i, a, s) {
      let l = s ? s(e) : e;
      if (l < t) {
        if ("identity" === i) return l;
        "clamp" === i && (l = t);
      }
      if (l > n) {
        if ("identity" === a) return l;
        "clamp" === a && (l = n);
      }
      if (r === u) return r;
      if (t === n) return e <= t ? r : u;
      t === -1 / 0 ? (l = -l) : n === 1 / 0 ? (l -= t) : (l = (l - t) / (n - t));
      ((l = o(l)), r === -1 / 0 ? (l = -l) : u === 1 / 0 ? (l += r) : (l = l * (u - r) + r));
      return l;
    })(e, o[t], o[t + 1], u[t], u[t + 1], s, i, a, r.map);
  };
};
var dl = 1.70158,
  pl = 1.525 * dl,
  hl = dl + 1,
  ml = (2 * Math.PI) / 3,
  gl = (2 * Math.PI) / 4.5,
  vl = (e) => {
    const t = 7.5625,
      n = 2.75;
    return e < 1 / n
      ? t * e * e
      : e < 2 / n
        ? t * (e -= 1.5 / n) * e + 0.75
        : e < 2.5 / n
          ? t * (e -= 2.25 / n) * e + 0.9375
          : t * (e -= 2.625 / n) * e + 0.984375;
  },
  bl = {
    linear: (e) => e,
    easeInQuad: (e) => e * e,
    easeOutQuad: (e) => 1 - (1 - e) * (1 - e),
    easeInOutQuad: (e) => (e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2),
    easeInCubic: (e) => e * e * e,
    easeOutCubic: (e) => 1 - Math.pow(1 - e, 3),
    easeInOutCubic: (e) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2),
    easeInQuart: (e) => e * e * e * e,
    easeOutQuart: (e) => 1 - Math.pow(1 - e, 4),
    easeInOutQuart: (e) => (e < 0.5 ? 8 * e * e * e * e : 1 - Math.pow(-2 * e + 2, 4) / 2),
    easeInQuint: (e) => e * e * e * e * e,
    easeOutQuint: (e) => 1 - Math.pow(1 - e, 5),
    easeInOutQuint: (e) => (e < 0.5 ? 16 * e * e * e * e * e : 1 - Math.pow(-2 * e + 2, 5) / 2),
    easeInSine: (e) => 1 - Math.cos((e * Math.PI) / 2),
    easeOutSine: (e) => Math.sin((e * Math.PI) / 2),
    easeInOutSine: (e) => -(Math.cos(Math.PI * e) - 1) / 2,
    easeInExpo: (e) => (0 === e ? 0 : Math.pow(2, 10 * e - 10)),
    easeOutExpo: (e) => (1 === e ? 1 : 1 - Math.pow(2, -10 * e)),
    easeInOutExpo: (e) =>
      0 === e
        ? 0
        : 1 === e
          ? 1
          : e < 0.5
            ? Math.pow(2, 20 * e - 10) / 2
            : (2 - Math.pow(2, -20 * e + 10)) / 2,
    easeInCirc: (e) => 1 - Math.sqrt(1 - Math.pow(e, 2)),
    easeOutCirc: (e) => Math.sqrt(1 - Math.pow(e - 1, 2)),
    easeInOutCirc: (e) =>
      e < 0.5
        ? (1 - Math.sqrt(1 - Math.pow(2 * e, 2))) / 2
        : (Math.sqrt(1 - Math.pow(-2 * e + 2, 2)) + 1) / 2,
    easeInBack: (e) => hl * e * e * e - dl * e * e,
    easeOutBack: (e) => 1 + hl * Math.pow(e - 1, 3) + dl * Math.pow(e - 1, 2),
    easeInOutBack: (e) =>
      e < 0.5
        ? (Math.pow(2 * e, 2) * (7.189819 * e - pl)) / 2
        : (Math.pow(2 * e - 2, 2) * ((pl + 1) * (2 * e - 2) + pl) + 2) / 2,
    easeInElastic: (e) =>
      0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * ml),
    easeOutElastic: (e) =>
      0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * ml) + 1,
    easeInOutElastic: (e) =>
      0 === e
        ? 0
        : 1 === e
          ? 1
          : e < 0.5
            ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * gl)) / 2
            : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * gl)) / 2 + 1,
    easeInBounce: (e) => 1 - vl(1 - e),
    easeOutBounce: vl,
    easeInOutBounce: (e) => (e < 0.5 ? (1 - vl(1 - 2 * e)) / 2 : (1 + vl(2 * e - 1)) / 2),
    steps:
      (e, t = "end") =>
      (n) => {
        const r = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
        return (
          (u = 0),
          (o = 1),
          (i = ("end" === t ? Math.floor(r) : Math.ceil(r)) / e),
          Math.min(Math.max(i, u), o)
        );
        var u, o, i;
      },
  },
  yl = Symbol.for("FluidValue.get"),
  wl = Symbol.for("FluidValue.observers"),
  _l = (e) => Boolean(e && e[yl]),
  El = (e) => (e && e[yl] ? e[yl]() : e),
  Al = (e) => e[wl] || null;
function Cl(e, t) {
  const n = e[wl];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
var Fl = class {
    constructor(e) {
      if (!e && !(e = this.get)) throw Error("Unknown getter");
      Sl(this, e);
    }
  },
  Sl = (e, t) => Bl(e, yl, t);
function kl(e, t) {
  if (e[yl]) {
    let n = e[wl];
    (n || Bl(e, wl, (n = new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function Dl(e, t) {
  const n = e[wl];
  if (n && n.has(t)) {
    const r = n.size - 1;
    (r ? n.delete(t) : (e[wl] = null), e.observerRemoved && e.observerRemoved(r, t));
  }
}
var xl,
  Bl = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 }),
  Ol = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
  Pl = /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,
  Tl = new RegExp(`(${Ol.source})(%|[a-z]+)`, "i"),
  Nl = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,
  Rl = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/,
  jl = (e) => {
    const [t, n] = Ml(e);
    if (!t || Ts()) return e;
    const r = window.getComputedStyle(document.documentElement).getPropertyValue(t);
    if (r) return r.trim();
    if (n && n.startsWith("--")) {
      const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
      return t || e;
    }
    return n && Rl.test(n) ? jl(n) : n || e;
  },
  Ml = (e) => {
    const t = Rl.exec(e);
    if (!t) return [,];
    const [, n, r] = t;
    return [n, r];
  },
  Ll = (e, t, n, r, u) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${u})`,
  zl = (e) => {
    xl || (xl = Ns ? new RegExp(`(${Object.keys(Ns).join("|")})(?!\\w)`, "g") : /^\b$/);
    const t = e.output.map((e) => El(e).replace(Rl, jl).replace(Pl, cl).replace(xl, cl)),
      n = t.map((e) => e.match(Ol).map(Number)),
      r = n[0]
        .map((e, t) =>
          n.map((e) => {
            if (!(t in e)) throw Error('The arity of each "output" value must be equal');
            return e[t];
          }),
        )
        .map((t) => fl({ ...e, output: t }));
    return (e) => {
      const n = !Tl.test(t[0]) && t.find((e) => Tl.test(e))?.replace(Ol, "");
      let u = 0;
      return t[0].replace(Ol, () => `${r[u++](e)}${n || ""}`).replace(Nl, Ll);
    };
  },
  Ul = "react-spring: ",
  Il = (e) => {
    const t = e;
    let n = !1;
    if ("function" != typeof t) throw new TypeError(`${Ul}once requires a function parameter`);
    return (...e) => {
      n || (t(...e), (n = !0));
    };
  },
  Wl = Il(console.warn);
var $l = Il(console.warn);
function Vl(e) {
  return Cs.str(e) && ("#" == e[0] || /\d/.test(e) || (!Ts() && Rl.test(e)) || e in (Ns || {}));
}
var Hl = Ts() ? le.useEffect : le.useLayoutEffect;
function ql() {
  const e = (0, le.useState)()[1],
    t = (() => {
      const e = (0, le.useRef)(!1);
      return (
        Hl(
          () => (
            (e.current = !0),
            () => {
              e.current = !1;
            }
          ),
          [],
        ),
        e
      );
    })();
  return () => {
    t.current && e(Math.random());
  };
}
var Ql = (e) => (0, le.useEffect)(e, Gl),
  Gl = [];
function Kl(e) {
  const t = (0, le.useRef)();
  return (
    (0, le.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var Xl = Symbol.for("Animated:node"),
  Yl = (e) => e && e[Xl],
  Zl = (e, t) => {
    return (
      (n = e),
      (r = Xl),
      (u = t),
      Object.defineProperty(n, r, { value: u, writable: !0, configurable: !0 })
    );
    var n, r, u;
  },
  Jl = (e) => e && e[Xl] && e[Xl].getPayload(),
  ec = class {
    constructor() {
      Zl(this, this);
    }
    getPayload() {
      return this.payload || [];
    }
  },
  tc = class extends ec {
    constructor(e) {
      (super(),
        (this._value = e),
        (this.done = !0),
        (this.durationProgress = 0),
        Cs.num(this._value) && (this.lastPosition = this._value));
    }
    static create(e) {
      return new tc(e);
    }
    getPayload() {
      return [this];
    }
    getValue() {
      return this._value;
    }
    setValue(e, t) {
      return (
        Cs.num(e) &&
          ((this.lastPosition = e),
          t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
        this._value !== e && ((this._value = e), !0)
      );
    }
    reset() {
      const { done: e } = this;
      ((this.done = !1),
        Cs.num(this._value) &&
          ((this.elapsedTime = 0),
          (this.durationProgress = 0),
          (this.lastPosition = this._value),
          e && (this.lastVelocity = null),
          (this.v0 = null)));
    }
  },
  nc = class extends tc {
    constructor(e) {
      (super(0), (this._string = null), (this._toString = fl({ output: [e, e] })));
    }
    static create(e) {
      return new nc(e);
    }
    getValue() {
      const e = this._string;
      return null == e ? (this._string = this._toString(this._value)) : e;
    }
    setValue(e) {
      if (Cs.str(e)) {
        if (e == this._string) return !1;
        ((this._string = e), (this._value = 1));
      } else {
        if (!super.setValue(e)) return !1;
        this._string = null;
      }
      return !0;
    }
    reset(e) {
      (e && (this._toString = fl({ output: [this.getValue(), e] })),
        (this._value = 0),
        super.reset());
    }
  },
  rc = { dependencies: null },
  uc = class extends ec {
    constructor(e) {
      (super(), (this.source = e), this.setValue(e));
    }
    getValue(e) {
      const t = {};
      return (
        ks(this.source, (n, r) => {
          var u;
          (u = n) && u[Xl] === u
            ? (t[r] = n.getValue(e))
            : _l(n)
              ? (t[r] = El(n))
              : e || (t[r] = n);
        }),
        t
      );
    }
    setValue(e) {
      ((this.source = e), (this.payload = this._makePayload(e)));
    }
    reset() {
      this.payload && Ss(this.payload, (e) => e.reset());
    }
    _makePayload(e) {
      if (e) {
        const t = new Set();
        return (ks(e, this._addToPayload, t), Array.from(t));
      }
    }
    _addToPayload(e) {
      rc.dependencies && _l(e) && rc.dependencies.add(e);
      const t = Jl(e);
      t && Ss(t, (e) => this.add(e));
    }
  },
  oc = class extends uc {
    constructor(e) {
      super(e);
    }
    static create(e) {
      return new oc(e);
    }
    getValue() {
      return this.source.map((e) => e.getValue());
    }
    setValue(e) {
      const t = this.getPayload();
      return e.length == t.length
        ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
        : (super.setValue(e.map(ic)), !0);
    }
  };
function ic(e) {
  return (Vl(e) ? nc : tc).create(e);
}
function ac(e) {
  const t = Yl(e);
  return t ? t.constructor : Cs.arr(e) ? oc : Vl(e) ? nc : tc;
}
var sc = (e, t) => {
    const n = !Cs.fun(e) || (e.prototype && e.prototype.isReactComponent);
    return (0, le.forwardRef)((r, u) => {
      const o = (0, le.useRef)(null),
        i =
          n &&
          (0, le.useCallback)(
            (e) => {
              o.current = (function (e, t) {
                e && (Cs.fun(e) ? e(t) : (e.current = t));
                return t;
              })(u, e);
            },
            [u],
          ),
        [a, s] = (function (e, t) {
          const n = new Set();
          ((rc.dependencies = n), e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }));
          return ((e = new uc(e)), (rc.dependencies = null), [e, n]);
        })(r, t),
        l = ql(),
        c = () => {
          const e = o.current;
          (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, a.getValue(!0))) && l());
        },
        f = new lc(c, s),
        d = (0, le.useRef)();
      (Hl(
        () => (
          (d.current = f),
          Ss(s, (e) => kl(e, f)),
          () => {
            d.current && (Ss(d.current.deps, (e) => Dl(e, d.current)), us.cancel(d.current.update));
          }
        ),
      ),
        (0, le.useEffect)(c, []),
        Ql(() => () => {
          const e = d.current;
          Ss(e.deps, (t) => Dl(t, e));
        }));
      const p = t.getComponentProps(a.getValue());
      return le.createElement(e, { ...p, ref: i });
    });
  },
  lc = class {
    constructor(e, t) {
      ((this.update = e), (this.deps = t));
    }
    eventObserved(e) {
      "change" == e.type && us.write(this.update);
    }
  };
var cc = Symbol.for("AnimatedComponent"),
  fc = (e) =>
    Cs.str(e) ? e : e && Cs.str(e.displayName) ? e.displayName : (Cs.fun(e) && e.name) || null;
function dc(e, ...t) {
  return Cs.fun(e) ? e(...t) : e;
}
var pc = (e, t) => !0 === e || !!(t && e && (Cs.fun(e) ? e(t) : Ds(e).includes(t))),
  hc = (e, t) => (Cs.obj(e) ? t && e[t] : e),
  mc = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0),
  gc = (e) => e,
  vc = (e, t = gc) => {
    let n = bc;
    e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
    const r = {};
    for (const u of n) {
      const n = t(e[u], u);
      Cs.und(n) || (r[u] = n);
    }
    return r;
  },
  bc = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"],
  yc = {
    config: 1,
    from: 1,
    to: 1,
    ref: 1,
    loop: 1,
    reset: 1,
    pause: 1,
    cancel: 1,
    reverse: 1,
    immediate: 1,
    default: 1,
    delay: 1,
    onProps: 1,
    onStart: 1,
    onChange: 1,
    onPause: 1,
    onResume: 1,
    onRest: 1,
    onResolve: 1,
    items: 1,
    trail: 1,
    sort: 1,
    expires: 1,
    initial: 1,
    enter: 1,
    update: 1,
    leave: 1,
    children: 1,
    onDestroyed: 1,
    keys: 1,
    callId: 1,
    parentId: 1,
  };
function wc(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (ks(e, (e, r) => {
        yc[r] || ((t[r] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (ks(e, (e, r) => r in t || (n[r] = e)), n);
  }
  return { ...e };
}
function _c(e) {
  return (
    (e = El(e)),
    Cs.arr(e)
      ? e.map(_c)
      : Vl(e)
        ? Es.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function Ec(e) {
  for (const t in e) return !0;
  return !1;
}
function Ac(e) {
  return Cs.fun(e) || (Cs.arr(e) && Cs.obj(e[0]));
}
function Cc(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function Fc(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
var Sc = { tension: 170, friction: 26, mass: 1, damping: 1, easing: bl.linear, clamp: !1 },
  kc = class {
    constructor() {
      ((this.velocity = 0), Object.assign(this, Sc));
    }
  };
function Dc(e, t) {
  if (Cs.und(t.decay)) {
    const n = !Cs.und(t.tension) || !Cs.und(t.friction);
    ((!n && Cs.und(t.frequency) && Cs.und(t.damping) && Cs.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
var xc = [],
  Bc = class {
    constructor() {
      ((this.changed = !1),
        (this.values = xc),
        (this.toValues = null),
        (this.fromValues = xc),
        (this.config = new kc()),
        (this.immediate = !1));
    }
  };
function Oc(e, { key: t, props: n, defaultProps: r, state: u, actions: o }) {
  return new Promise((i, a) => {
    let s,
      l,
      c = pc(n.cancel ?? r?.cancel, t);
    if (c) p();
    else {
      Cs.und(n.pause) || (u.paused = pc(n.pause, t));
      let e = r?.pause;
      (!0 !== e && (e = u.paused || pc(e, t)),
        (s = dc(n.delay || 0, t)),
        e ? (u.resumeQueue.add(d), o.pause()) : (o.resume(), d()));
    }
    function f() {
      (u.resumeQueue.add(d), u.timeouts.delete(l), l.cancel(), (s = l.time - us.now()));
    }
    function d() {
      s > 0 && !Es.skipAnimation
        ? ((u.delayed = !0), (l = us.setTimeout(p, s)), u.pauseQueue.add(f), u.timeouts.add(l))
        : p();
    }
    function p() {
      (u.delayed && (u.delayed = !1),
        u.pauseQueue.delete(f),
        u.timeouts.delete(l),
        e <= (u.cancelId || 0) && (c = !0));
      try {
        o.start({ ...n, callId: e, cancel: c }, i);
      } catch (t) {
        a(t);
      }
    }
  });
}
var Pc = (e, t) =>
    1 == t.length
      ? t[0]
      : t.some((e) => e.cancelled)
        ? Rc(e.get())
        : t.every((e) => e.noop)
          ? Tc(e.get())
          : Nc(
              e.get(),
              t.every((e) => e.finished),
            ),
  Tc = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 }),
  Nc = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n }),
  Rc = (e) => ({ value: e, cancelled: !0, finished: !1 });
function jc(e, t, n, r) {
  const { callId: u, parentId: o, onRest: i } = t,
    { asyncTo: a, promise: s } = n;
  return o || e !== a || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = u), (n.asyncTo = e));
        const l = vc(t, (e, t) => ("onRest" === t ? void 0 : e));
        let c, f;
        const d = new Promise((e, t) => ((c = e), (f = t))),
          p = (e) => {
            const t = (u <= (n.cancelId || 0) && Rc(r)) || (u !== n.asyncId && Nc(r, !1));
            if (t) throw ((e.result = t), f(e), e);
          },
          h = (e, t) => {
            const o = new Lc(),
              i = new zc();
            return (async () => {
              if (Es.skipAnimation) throw (Mc(n), (i.result = Nc(r, !1)), f(i), i);
              p(o);
              const a = Cs.obj(e) ? { ...e } : { ...t, to: e };
              ((a.parentId = u),
                ks(l, (e, t) => {
                  Cs.und(a[t]) && (a[t] = e);
                }));
              const s = await r.start(a);
              return (
                p(o),
                n.paused &&
                  (await new Promise((e) => {
                    n.resumeQueue.add(e);
                  })),
                s
              );
            })();
          };
        let m;
        if (Es.skipAnimation) return (Mc(n), Nc(r, !1));
        try {
          let t;
          ((t = Cs.arr(e)
            ? (async (e) => {
                for (const t of e) await h(t);
              })(e)
            : Promise.resolve(e(h, r.stop.bind(r)))),
            await Promise.all([t.then(c), d]),
            (m = Nc(r.get(), !0, !1)));
        } catch (g) {
          if (g instanceof Lc) m = g.result;
          else {
            if (!(g instanceof zc)) throw g;
            m = g.result;
          }
        } finally {
          u == n.asyncId &&
            ((n.asyncId = o), (n.asyncTo = o ? a : void 0), (n.promise = o ? s : void 0));
        }
        return (
          Cs.fun(i) &&
            us.batchedUpdates(() => {
              i(m, r, r.item);
            }),
          m
        );
      })())
    : s;
}
function Mc(e, t) {
  (xs(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
var Lc = class extends Error {
    constructor() {
      super(
        "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
      );
    }
  },
  zc = class extends Error {
    constructor() {
      super("SkipAnimationSignal");
    }
  },
  Uc = (e) => e instanceof Wc,
  Ic = 1,
  Wc = class extends Fl {
    constructor() {
      (super(...arguments), (this.id = Ic++), (this._priority = 0));
    }
    get priority() {
      return this._priority;
    }
    set priority(e) {
      this._priority != e && ((this._priority = e), this._onPriorityChange(e));
    }
    get() {
      const e = Yl(this);
      return e && e.getValue();
    }
    to(...e) {
      return Es.to(this, e);
    }
    interpolate(...e) {
      return (
        Wl(`${Ul}The "interpolate" function is deprecated in v9 (use "to" instead)`),
        Es.to(this, e)
      );
    }
    toJSON() {
      return this.get();
    }
    observerAdded(e) {
      1 == e && this._attach();
    }
    observerRemoved(e) {
      0 == e && this._detach();
    }
    _attach() {}
    _detach() {}
    _onChange(e, t = !1) {
      Cl(this, { type: "change", parent: this, value: e, idle: t });
    }
    _onPriorityChange(e) {
      (this.idle || Ws.sort(this), Cl(this, { type: "priority", parent: this, priority: e }));
    }
  },
  $c = Symbol.for("SpringPhase"),
  Vc = (e) => (1 & e[$c]) > 0,
  Hc = (e) => (2 & e[$c]) > 0,
  qc = (e) => (4 & e[$c]) > 0,
  Qc = (e, t) => (t ? (e[$c] |= 3) : (e[$c] &= -3)),
  Gc = (e, t) => (t ? (e[$c] |= 4) : (e[$c] &= -5)),
  Kc = class extends Wc {
    constructor(e, t) {
      if (
        (super(),
        (this.animation = new Bc()),
        (this.defaultProps = {}),
        (this._state = {
          paused: !1,
          delayed: !1,
          pauseQueue: new Set(),
          resumeQueue: new Set(),
          timeouts: new Set(),
        }),
        (this._pendingCalls = new Set()),
        (this._lastCallId = 0),
        (this._lastToId = 0),
        (this._memoizedDuration = 0),
        !Cs.und(e) || !Cs.und(t))
      ) {
        const n = Cs.obj(e) ? { ...e } : { ...t, from: e };
        (Cs.und(n.default) && (n.default = !0), this.start(n));
      }
    }
    get idle() {
      return !(Hc(this) || this._state.asyncTo) || qc(this);
    }
    get goal() {
      return El(this.animation.to);
    }
    get velocity() {
      const e = Yl(this);
      return e instanceof tc ? e.lastVelocity || 0 : e.getPayload().map((e) => e.lastVelocity || 0);
    }
    get hasAnimated() {
      return Vc(this);
    }
    get isAnimating() {
      return Hc(this);
    }
    get isPaused() {
      return qc(this);
    }
    get isDelayed() {
      return this._state.delayed;
    }
    advance(e) {
      let t = !0,
        n = !1;
      const r = this.animation;
      let { toValues: u } = r;
      const { config: o } = r,
        i = Jl(r.to);
      (!i && _l(r.to) && (u = Ds(El(r.to))),
        r.values.forEach((a, s) => {
          if (a.done) return;
          const l = a.constructor == nc ? 1 : i ? i[s].lastPosition : u[s];
          let c = r.immediate,
            f = l;
          if (!c) {
            if (((f = a.lastPosition), o.tension <= 0)) return void (a.done = !0);
            let t = (a.elapsedTime += e);
            const n = r.fromValues[s],
              u = null != a.v0 ? a.v0 : (a.v0 = Cs.arr(o.velocity) ? o.velocity[s] : o.velocity);
            let i;
            const d = o.precision || (n == l ? 0.005 : Math.min(1, 0.001 * Math.abs(l - n)));
            if (Cs.und(o.duration))
              if (o.decay) {
                const e = !0 === o.decay ? 0.998 : o.decay,
                  r = Math.exp(-(1 - e) * t);
                ((f = n + (u / (1 - e)) * (1 - r)),
                  (c = Math.abs(a.lastPosition - f) <= d),
                  (i = u * r));
              } else {
                i = null == a.lastVelocity ? u : a.lastVelocity;
                const t = o.restVelocity || d / 10,
                  r = o.clamp ? 0 : o.bounce,
                  s = !Cs.und(r),
                  p = n == l ? a.v0 > 0 : n < l;
                let h,
                  m = !1;
                const g = 1,
                  v = Math.ceil(e / g);
                for (
                  let e = 0;
                  e < v && ((h = Math.abs(i) > t), h || ((c = Math.abs(l - f) <= d), !c));
                  ++e
                ) {
                  s && ((m = f == l || f > l == p), m && ((i = -i * r), (f = l)));
                  ((i += ((1e-6 * -o.tension * (f - l) + 0.001 * -o.friction * i) / o.mass) * g),
                    (f += i * g));
                }
              }
            else {
              let r = 1;
              (o.duration > 0 &&
                (this._memoizedDuration !== o.duration &&
                  ((this._memoizedDuration = o.duration),
                  a.durationProgress > 0 &&
                    ((a.elapsedTime = o.duration * a.durationProgress), (t = a.elapsedTime += e))),
                (r = (o.progress || 0) + t / this._memoizedDuration),
                (r = r > 1 ? 1 : r < 0 ? 0 : r),
                (a.durationProgress = r)),
                (f = n + o.easing(r) * (l - n)),
                (i = (f - a.lastPosition) / e),
                (c = 1 == r));
            }
            ((a.lastVelocity = i),
              Number.isNaN(f) && (console.warn("Got NaN while animating:", this), (c = !0)));
          }
          (i && !i[s].done && (c = !1),
            c ? (a.done = !0) : (t = !1),
            a.setValue(f, o.round) && (n = !0));
        }));
      const a = Yl(this),
        s = a.getValue();
      if (t) {
        const e = El(r.to);
        ((s === e && !n) || o.decay
          ? n && o.decay && this._onChange(s)
          : (a.setValue(e), this._onChange(e)),
          this._stop());
      } else n && this._onChange(s);
    }
    set(e) {
      return (
        us.batchedUpdates(() => {
          (this._stop(), this._focus(e), this._set(e));
        }),
        this
      );
    }
    pause() {
      this._update({ pause: !0 });
    }
    resume() {
      this._update({ pause: !1 });
    }
    finish() {
      if (Hc(this)) {
        const { to: e, config: t } = this.animation;
        us.batchedUpdates(() => {
          (this._onStart(), t.decay || this._set(e, !1), this._stop());
        });
      }
      return this;
    }
    update(e) {
      return ((this.queue || (this.queue = [])).push(e), this);
    }
    start(e, t) {
      let n;
      return (
        Cs.und(e)
          ? ((n = this.queue || []), (this.queue = []))
          : (n = [Cs.obj(e) ? e : { ...t, to: e }]),
        Promise.all(n.map((e) => this._update(e))).then((e) => Pc(this, e))
      );
    }
    stop(e) {
      const { to: t } = this.animation;
      return (
        this._focus(this.get()),
        Mc(this._state, e && this._lastCallId),
        us.batchedUpdates(() => this._stop(t, e)),
        this
      );
    }
    reset() {
      this._update({ reset: !0 });
    }
    eventObserved(e) {
      "change" == e.type ? this._start() : "priority" == e.type && (this.priority = e.priority + 1);
    }
    _prepareNode(e) {
      const t = this.key || "";
      let { to: n, from: r } = e;
      ((n = Cs.obj(n) ? n[t] : n),
        (null == n || Ac(n)) && (n = void 0),
        (r = Cs.obj(r) ? r[t] : r),
        null == r && (r = void 0));
      const u = { to: n, from: r };
      return (
        Vc(this) ||
          (e.reverse && ([n, r] = [r, n]),
          (r = El(r)),
          Cs.und(r) ? Yl(this) || this._set(n) : this._set(r)),
        u
      );
    }
    _update({ ...e }, t) {
      const { key: n, defaultProps: r } = this;
      (e.default &&
        Object.assign(
          r,
          vc(e, (e, t) => (/^on/.test(t) ? hc(e, n) : e)),
        ),
        nf(this, e, "onProps"),
        rf(this, "onProps", e, this));
      const u = this._prepareNode(e);
      if (Object.isFrozen(this))
        throw Error(
          "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
        );
      const o = this._state;
      return Oc(++this._lastCallId, {
        key: n,
        props: e,
        defaultProps: r,
        state: o,
        actions: {
          pause: () => {
            qc(this) ||
              (Gc(this, !0),
              Ps(o.pauseQueue),
              rf(this, "onPause", Nc(this, Xc(this, this.animation.to)), this));
          },
          resume: () => {
            qc(this) &&
              (Gc(this, !1),
              Hc(this) && this._resume(),
              Ps(o.resumeQueue),
              rf(this, "onResume", Nc(this, Xc(this, this.animation.to)), this));
          },
          start: this._merge.bind(this, u),
        },
      }).then((n) => {
        if (e.loop && n.finished && (!t || !n.noop)) {
          const t = Yc(e);
          if (t) return this._update(t, !0);
        }
        return n;
      });
    }
    _merge(e, t, n) {
      if (t.cancel) return (this.stop(!0), n(Rc(this)));
      const r = !Cs.und(e.to),
        u = !Cs.und(e.from);
      if (r || u) {
        if (!(t.callId > this._lastToId)) return n(Rc(this));
        this._lastToId = t.callId;
      }
      const { key: o, defaultProps: i, animation: a } = this,
        { to: s, from: l } = a;
      let { to: c = s, from: f = l } = e;
      (!u || r || (t.default && !Cs.und(c)) || (c = f), t.reverse && ([c, f] = [f, c]));
      const d = !Fs(f, l);
      (d && (a.from = f), (f = El(f)));
      const p = !Fs(c, s);
      p && this._focus(c);
      const h = Ac(t.to),
        { config: m } = a,
        { decay: g, velocity: v } = m;
      ((r || u) && (m.velocity = 0),
        t.config &&
          !h &&
          (function (e, t, n) {
            (n && (Dc((n = { ...n }), t), (t = { ...n, ...t })), Dc(e, t), Object.assign(e, t));
            for (const i in Sc) null == e[i] && (e[i] = Sc[i]);
            let { frequency: r, damping: u } = e;
            const { mass: o } = e;
            Cs.und(r) ||
              (r < 0.01 && (r = 0.01),
              u < 0 && (u = 0),
              (e.tension = Math.pow((2 * Math.PI) / r, 2) * o),
              (e.friction = (4 * Math.PI * u * o) / r));
          })(m, dc(t.config, o), t.config !== i.config ? dc(i.config, o) : void 0));
      let b = Yl(this);
      if (!b || Cs.und(c)) return n(Nc(this, !0));
      const y = Cs.und(t.reset) ? u && !t.default : !Cs.und(f) && pc(t.reset, o),
        w = y ? f : this.get(),
        _ = _c(c),
        E = Cs.num(_) || Cs.arr(_) || Vl(_),
        A = !h && (!E || pc(i.immediate || t.immediate, o));
      if (p) {
        const e = ac(c);
        if (e !== b.constructor) {
          if (!A)
            throw Error(
              `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
            );
          b = this._set(_);
        }
      }
      const C = b.constructor;
      let F = _l(c),
        S = !1;
      if (!F) {
        const e = y || (!Vc(this) && d);
        ((p || e) && ((S = Fs(_c(w), _)), (F = !S)),
          ((Fs(a.immediate, A) || A) && Fs(m.decay, g) && Fs(m.velocity, v)) || (F = !0));
      }
      if (
        (S && Hc(this) && (a.changed && !y ? (F = !0) : F || this._stop(s)),
        !h &&
          ((F || _l(s)) &&
            ((a.values = b.getPayload()), (a.toValues = _l(c) ? null : C == nc ? [1] : Ds(_))),
          a.immediate != A && ((a.immediate = A), A || y || this._set(s)),
          F))
      ) {
        const { onRest: e } = a;
        Ss(tf, (e) => nf(this, t, e));
        const r = Nc(this, Xc(this, s));
        (Ps(this._pendingCalls, r),
          this._pendingCalls.add(n),
          a.changed &&
            us.batchedUpdates(() => {
              ((a.changed = !y), e?.(r, this), y ? dc(i.onRest, r) : a.onStart?.(r, this));
            }));
      }
      (y && this._set(w),
        h
          ? n(jc(t.to, t, this._state, this))
          : F
            ? this._start()
            : Hc(this) && !p
              ? this._pendingCalls.add(n)
              : n(Tc(w)));
    }
    _focus(e) {
      const t = this.animation;
      e !== t.to && (Al(this) && this._detach(), (t.to = e), Al(this) && this._attach());
    }
    _attach() {
      let e = 0;
      const { to: t } = this.animation;
      (_l(t) && (kl(t, this), Uc(t) && (e = t.priority + 1)), (this.priority = e));
    }
    _detach() {
      const { to: e } = this.animation;
      _l(e) && Dl(e, this);
    }
    _set(e, t = !0) {
      const n = El(e);
      if (!Cs.und(n)) {
        const e = Yl(this);
        if (!e || !Fs(n, e.getValue())) {
          const r = ac(n);
          (e && e.constructor == r ? e.setValue(n) : Zl(this, r.create(n)),
            e &&
              us.batchedUpdates(() => {
                this._onChange(n, t);
              }));
        }
      }
      return Yl(this);
    }
    _onStart() {
      const e = this.animation;
      e.changed || ((e.changed = !0), rf(this, "onStart", Nc(this, Xc(this, e.to)), this));
    }
    _onChange(e, t) {
      (t || (this._onStart(), dc(this.animation.onChange, e, this)),
        dc(this.defaultProps.onChange, e, this),
        super._onChange(e, t));
    }
    _start() {
      const e = this.animation;
      (Yl(this).reset(El(e.to)),
        e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
        Hc(this) || (Qc(this, !0), qc(this) || this._resume()));
    }
    _resume() {
      Es.skipAnimation ? this.finish() : Ws.start(this);
    }
    _stop(e, t) {
      if (Hc(this)) {
        Qc(this, !1);
        const n = this.animation;
        (Ss(n.values, (e) => {
          e.done = !0;
        }),
          n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
          Cl(this, { type: "idle", parent: this }));
        const r = t ? Rc(this.get()) : Nc(this.get(), Xc(this, e ?? n.to));
        (Ps(this._pendingCalls, r), n.changed && ((n.changed = !1), rf(this, "onRest", r, this)));
      }
    }
  };
function Xc(e, t) {
  const n = _c(t);
  return Fs(_c(e.get()), n);
}
function Yc(e, t = e.loop, n = e.to) {
  const r = dc(t);
  if (r) {
    const u = !0 !== r && wc(r),
      o = (u || e).reverse,
      i = !u || u.reset;
    return Zc({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !o || Ac(n) ? n : void 0,
      from: i ? e.from : void 0,
      reset: i,
      ...u,
    });
  }
}
function Zc(e) {
  const { to: t, from: n } = (e = wc(e)),
    r = new Set();
  return (
    Cs.obj(t) && ef(t, r),
    Cs.obj(n) && ef(n, r),
    (e.keys = r.size ? Array.from(r) : null),
    e
  );
}
function Jc(e) {
  const t = Zc(e);
  return (Cs.und(t.default) && (t.default = vc(t)), t);
}
function ef(e, t) {
  ks(e, (e, n) => null != e && t.add(n));
}
var tf = ["onStart", "onRest", "onChange", "onPause", "onResume"];
function nf(e, t, n) {
  e.animation[n] = t[n] !== mc(t, n) ? hc(t[n], e.key) : void 0;
}
function rf(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
var uf = ["onStart", "onChange", "onRest"],
  of = 1,
  af = class {
    constructor(e, t) {
      ((this.id = of++),
        (this.springs = {}),
        (this.queue = []),
        (this._lastAsyncId = 0),
        (this._active = new Set()),
        (this._changed = new Set()),
        (this._started = !1),
        (this._state = {
          paused: !1,
          pauseQueue: new Set(),
          resumeQueue: new Set(),
          timeouts: new Set(),
        }),
        (this._events = { onStart: new Map(), onChange: new Map(), onRest: new Map() }),
        (this._onFrame = this._onFrame.bind(this)),
        t && (this._flush = t),
        e && this.start({ default: !0, ...e }));
    }
    get idle() {
      return (
        !this._state.asyncTo &&
        Object.values(this.springs).every((e) => e.idle && !e.isDelayed && !e.isPaused)
      );
    }
    get item() {
      return this._item;
    }
    set item(e) {
      this._item = e;
    }
    get() {
      const e = {};
      return (this.each((t, n) => (e[n] = t.get())), e);
    }
    set(e) {
      for (const t in e) {
        const n = e[t];
        Cs.und(n) || this.springs[t].set(n);
      }
    }
    update(e) {
      return (e && this.queue.push(Zc(e)), this);
    }
    start(e) {
      let { queue: t } = this;
      return (
        e ? (t = Ds(e).map(Zc)) : (this.queue = []),
        this._flush ? this._flush(this, t) : (hf(this, t), sf(this, t))
      );
    }
    stop(e, t) {
      if ((e !== !!e && (t = e), t)) {
        const n = this.springs;
        Ss(Ds(t), (t) => n[t].stop(!!e));
      } else (Mc(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
      return this;
    }
    pause(e) {
      if (Cs.und(e)) this.start({ pause: !0 });
      else {
        const t = this.springs;
        Ss(Ds(e), (e) => t[e].pause());
      }
      return this;
    }
    resume(e) {
      if (Cs.und(e)) this.start({ pause: !1 });
      else {
        const t = this.springs;
        Ss(Ds(e), (e) => t[e].resume());
      }
      return this;
    }
    each(e) {
      ks(this.springs, e);
    }
    _onFrame() {
      const { onStart: e, onChange: t, onRest: n } = this._events,
        r = this._active.size > 0,
        u = this._changed.size > 0;
      ((r && !this._started) || (u && !this._started)) &&
        ((this._started = !0),
        xs(e, ([e, t]) => {
          ((t.value = this.get()), e(t, this, this._item));
        }));
      const o = !r && this._started,
        i = u || (o && n.size) ? this.get() : null;
      (u &&
        t.size &&
        xs(t, ([e, t]) => {
          ((t.value = i), e(t, this, this._item));
        }),
        o &&
          ((this._started = !1),
          xs(n, ([e, t]) => {
            ((t.value = i), e(t, this, this._item));
          })));
    }
    eventObserved(e) {
      if ("change" == e.type) (this._changed.add(e.parent), e.idle || this._active.add(e.parent));
      else {
        if ("idle" != e.type) return;
        this._active.delete(e.parent);
      }
      us.onFrame(this._onFrame);
    }
  };
function sf(e, t) {
  return Promise.all(t.map((t) => lf(e, t))).then((t) => Pc(e, t));
}
async function lf(e, t, n) {
  const { keys: r, to: u, from: o, loop: i, onRest: a, onResolve: s } = t,
    l = Cs.obj(t.default) && t.default;
  (i && (t.loop = !1), !1 === u && (t.to = null), !1 === o && (t.from = null));
  const c = Cs.arr(u) || Cs.fun(u) ? u : void 0;
  c
    ? ((t.to = void 0), (t.onRest = void 0), l && (l.onRest = void 0))
    : Ss(uf, (n) => {
        const r = t[n];
        if (Cs.fun(r)) {
          const u = e._events[n];
          ((t[n] = ({ finished: e, cancelled: t }) => {
            const n = u.get(r);
            n
              ? (e || (n.finished = !1), t && (n.cancelled = !0))
              : u.set(r, { value: null, finished: e || !1, cancelled: t || !1 });
          }),
            l && (l[n] = t[n]));
        }
      });
  const f = e._state;
  t.pause === !f.paused
    ? ((f.paused = t.pause), Ps(t.pause ? f.pauseQueue : f.resumeQueue))
    : f.paused && (t.pause = !0);
  const d = (r || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    p = !0 === t.cancel || !0 === mc(t, "cancel");
  ((c || (p && f.asyncId)) &&
    d.push(
      Oc(++e._lastAsyncId, {
        props: t,
        state: f,
        actions: {
          pause: As,
          resume: As,
          start(t, n) {
            p ? (Mc(f, e._lastAsyncId), n(Rc(e))) : ((t.onRest = a), n(jc(c, t, f, e)));
          },
        },
      }),
    ),
    f.paused &&
      (await new Promise((e) => {
        f.resumeQueue.add(e);
      })));
  const h = Pc(e, await Promise.all(d));
  if (i && h.finished && (!n || !h.noop)) {
    const n = Yc(t, i, u);
    if (n) return (hf(e, [n]), lf(e, n, !0));
  }
  return (s && us.batchedUpdates(() => s(h, e, e.item)), h);
}
function cf(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      Ss(Ds(t), (e) => {
        (Cs.und(e.keys) && (e = Zc(e)),
          Cs.obj(e.to) || (e = { ...e, to: void 0 }),
          pf(n, e, (e) => df(e)));
      }),
    ff(e, n),
    n
  );
}
function ff(e, t) {
  ks(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), kl(t, e));
  });
}
function df(e, t) {
  const n = new Kc();
  return ((n.key = e), t && kl(n, t), n);
}
function pf(e, t, n) {
  t.keys &&
    Ss(t.keys, (r) => {
      (e[r] || (e[r] = n(r)))._prepareNode(t);
    });
}
function hf(e, t) {
  Ss(t, (t) => {
    pf(e.springs, t, (t) => df(t, e));
  });
}
var mf,
  gf,
  vf = ({ children: e, ...t }) => {
    const n = (0, le.useContext)(bf),
      r = t.pause || !!n.pause,
      u = t.immediate || !!n.immediate;
    t = (function (e, t) {
      const [n] = (0, le.useState)(() => ({ inputs: t, result: e() })),
        r = (0, le.useRef)(),
        u = r.current;
      let o = u;
      return (
        o
          ? Boolean(
              t &&
              o.inputs &&
              (function (e, t) {
                if (e.length !== t.length) return !1;
                for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
                return !0;
              })(t, o.inputs),
            ) || (o = { inputs: t, result: e() })
          : (o = n),
        (0, le.useEffect)(() => {
          ((r.current = o), u == n && (n.inputs = n.result = void 0));
        }, [o]),
        o.result
      );
    })(() => ({ pause: r, immediate: u }), [r, u]);
    const { Provider: o } = bf;
    return le.createElement(o, { value: t }, e);
  },
  bf =
    ((mf = vf),
    (gf = {}),
    Object.assign(mf, le.createContext(gf)),
    (mf.Provider._context = mf),
    (mf.Consumer._context = mf),
    mf);
((vf.Provider = bf.Provider), (vf.Consumer = bf.Consumer));
var yf = () => {
  const e = [],
    t = function (t) {
      $l(
        `${Ul}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
      );
      const r = [];
      return (
        Ss(e, (e, u) => {
          if (Cs.und(t)) r.push(e.start());
          else {
            const o = n(t, e, u);
            o && r.push(e.start(o));
          }
        }),
        r
      );
    };
  ((t.current = e),
    (t.add = function (t) {
      e.includes(t) || e.push(t);
    }),
    (t.delete = function (t) {
      const n = e.indexOf(t);
      ~n && e.splice(n, 1);
    }),
    (t.pause = function () {
      return (Ss(e, (e) => e.pause(...arguments)), this);
    }),
    (t.resume = function () {
      return (Ss(e, (e) => e.resume(...arguments)), this);
    }),
    (t.set = function (t) {
      Ss(e, (e, n) => {
        const r = Cs.fun(t) ? t(n, e) : t;
        r && e.set(r);
      });
    }),
    (t.start = function (t) {
      const n = [];
      return (
        Ss(e, (e, r) => {
          if (Cs.und(t)) n.push(e.start());
          else {
            const u = this._getProps(t, e, r);
            u && n.push(e.start(u));
          }
        }),
        n
      );
    }),
    (t.stop = function () {
      return (Ss(e, (e) => e.stop(...arguments)), this);
    }),
    (t.update = function (t) {
      return (Ss(e, (e, n) => e.update(this._getProps(t, e, n))), this);
    }));
  const n = function (e, t, n) {
    return Cs.fun(e) ? e(n, t) : e;
  };
  return ((t._getProps = n), t);
};
function wf(e, t) {
  const n = Cs.fun(e),
    [[r], u] = (function (e, t, n) {
      const r = Cs.fun(t) && t;
      r && !n && (n = []);
      const u = (0, le.useMemo)(() => (r || 3 == arguments.length ? yf() : void 0), []),
        o = (0, le.useRef)(0),
        i = ql(),
        a = (0, le.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = cf(e, t);
              return o.current > 0 && !a.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? sf(e, t)
                : new Promise((r) => {
                    (ff(e, n),
                      a.queue.push(() => {
                        r(sf(e, t));
                      }),
                      i());
                  });
            },
          }),
          [],
        ),
        s = (0, le.useRef)([...a.ctrls]),
        l = [],
        c = Kl(e) || 0;
      function f(e, n) {
        for (let u = e; u < n; u++) {
          const e = s.current[u] || (s.current[u] = new af(null, a.flush)),
            n = r ? r(u, e) : t[u];
          n && (l[u] = Jc(n));
        }
      }
      ((0, le.useMemo)(() => {
        (Ss(s.current.slice(e, c), (e) => {
          (Cc(e, u), e.stop(!0));
        }),
          (s.current.length = e),
          f(c, e));
      }, [e]),
        (0, le.useMemo)(() => {
          f(0, Math.min(c, e));
        }, n));
      const d = s.current.map((e, t) => cf(e, l[t])),
        p = (0, le.useContext)(vf),
        h = p !== Kl(p) && Ec(p);
      (Hl(() => {
        (o.current++, (a.ctrls = s.current));
        const { queue: e } = a;
        (e.length && ((a.queue = []), Ss(e, (e) => e())),
          Ss(s.current, (e, t) => {
            (u?.add(e), h && e.start({ default: p }));
            const n = l[t];
            n && (Fc(e, n.ref), e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        Ql(() => () => {
          Ss(a.ctrls, (e) => e.stop(!0));
        }));
      const m = d.map((e) => ({ ...e }));
      return u ? [m, u] : m;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [r, u] : r;
}
function _f(e, t, n) {
  const r = Cs.fun(t) && t,
    {
      reset: u,
      sort: o,
      trail: i = 0,
      expires: a = !0,
      exitBeforeEnter: s = !1,
      onDestroyed: l,
      ref: c,
      config: f,
    } = r ? r() : t,
    d = (0, le.useMemo)(() => (r || 3 == arguments.length ? yf() : void 0), []),
    p = Ds(e),
    h = [],
    m = (0, le.useRef)(null),
    g = u ? null : m.current;
  (Hl(() => {
    m.current = h;
  }),
    Ql(
      () => (
        Ss(h, (e) => {
          (d?.add(e.ctrl), (e.ctrl.ref = d));
        }),
        () => {
          Ss(m.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), Cc(e.ctrl, d), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const v = (function (e, { key: t, keys: n = t }, r) {
      if (null === n) {
        const t = new Set();
        return e.map((e) => {
          const n = r && r.find((n) => n.item === e && "leave" !== n.phase && !t.has(n));
          return n ? (t.add(n), n.key) : Ef++;
        });
      }
      return Cs.und(n) ? e : Cs.fun(n) ? e.map(n) : Ds(n);
    })(p, r ? r() : t, g),
    b = (u && m.current) || [];
  Hl(() =>
    Ss(b, ({ ctrl: e, item: t, key: n }) => {
      (Cc(e, d), dc(l, t, n));
    }),
  );
  const y = [];
  if (
    (g &&
      Ss(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = y[t] = v.indexOf(e.key)) && (h[t] = e);
      }),
    Ss(p, (e, t) => {
      h[t] ||
        ((h[t] = { key: v[t], item: e, phase: "mount", ctrl: new af() }), (h[t].ctrl.item = e));
    }),
    y.length)
  ) {
    let e = -1;
    const { leave: n } = r ? r() : t;
    Ss(y, (t, r) => {
      const u = g[r];
      ~t ? ((e = h.indexOf(u)), (h[e] = { ...u, item: p[t] })) : n && h.splice(++e, 0, u);
    });
  }
  Cs.fun(o) && h.sort((e, t) => o(e.item, t.item));
  let w = -i;
  const _ = ql(),
    E = vc(t),
    A = new Map(),
    C = (0, le.useRef)(new Map()),
    F = (0, le.useRef)(!1);
  Ss(h, (e, n) => {
    const u = e.key,
      o = e.phase,
      l = r ? r() : t;
    let d, p;
    const h = dc(l.delay || 0, u);
    if ("mount" == o) ((d = l.enter), (p = "enter"));
    else {
      const e = v.indexOf(u) < 0;
      if ("leave" != o)
        if (e) ((d = l.leave), (p = "leave"));
        else {
          if (!(d = l.update)) return;
          p = "update";
        }
      else {
        if (e) return;
        ((d = l.enter), (p = "enter"));
      }
    }
    if (((d = dc(d, e.item, n)), (d = Cs.obj(d) ? wc(d) : { to: d }), !d.config)) {
      const t = f || E.config;
      d.config = dc(t, e.item, n, p);
    }
    w += i;
    const b = { ...E, delay: h + w, ref: c, immediate: l.immediate, reset: !1, ...d };
    if ("enter" == p && Cs.und(b.from)) {
      const u = r ? r() : t;
      b.from = dc(Cs.und(u.initial) || g ? u.from : u.initial, e.item, n);
    }
    const { onResolve: y } = b;
    b.onResolve = (e) => {
      dc(y, e);
      const t = m.current,
        n = t.find((e) => e.key === u);
      if (n && (!e.cancelled || "update" == n.phase) && n.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == n.phase) {
          const t = dc(a, n.item);
          if (!1 !== t) {
            const r = !0 === t ? 0 : t;
            if (((n.expired = !0), !e && r > 0))
              return void (r <= 2147483647 && (n.expirationId = setTimeout(_, r)));
          }
        }
        e && t.some((e) => e.expired) && (C.current.delete(n), s && (F.current = !0), _());
      }
    };
    const S = cf(e.ctrl, b);
    "leave" === p && s
      ? C.current.set(e, { phase: p, springs: S, payload: b })
      : A.set(e, { phase: p, springs: S, payload: b });
  });
  const S = (0, le.useContext)(vf),
    k = S !== Kl(S) && Ec(S);
  (Hl(() => {
    k &&
      Ss(h, (e) => {
        e.ctrl.start({ default: S });
      });
  }, [S]),
    Ss(A, (e, t) => {
      if (C.current.size) {
        const e = h.findIndex((e) => e.key === t.key);
        h.splice(e, 1);
      }
    }),
    Hl(
      () => {
        Ss(C.current.size ? C.current : A, ({ phase: e, payload: t }, n) => {
          const { ctrl: r } = n;
          ((n.phase = e),
            d?.add(r),
            k && "enter" == e && r.start({ default: S }),
            t &&
              (Fc(r, t.ref),
              (!r.ref && !d) || F.current
                ? (r.start(t), F.current && (F.current = !1))
                : r.update(t)));
        });
      },
      u ? void 0 : n,
    ));
  const D = (e) =>
    le.createElement(
      le.Fragment,
      null,
      h.map((t, n) => {
        const { springs: r } = A.get(t) || t.ctrl,
          u = e({ ...r }, t.item, t, n);
        return u && u.type
          ? le.createElement(u.type, {
              ...u.props,
              key: Cs.str(t.key) || Cs.num(t.key) ? t.key : t.ctrl.id,
              ref: u.ref,
            })
          : u;
      }),
    );
  return d ? [D, d] : D;
}
var Ef = 1;
var Af = class extends Wc {
  constructor(e, t) {
    (super(),
      (this.source = e),
      (this.idle = !0),
      (this._active = new Set()),
      (this.calc = fl(...t)));
    const n = this._get(),
      r = ac(n);
    Zl(this, r.create(n));
  }
  advance(e) {
    const t = this._get();
    (Fs(t, this.get()) || (Yl(this).setValue(t), this._onChange(t, this.idle)),
      !this.idle && Ff(this._active) && Sf(this));
  }
  _get() {
    const e = Cs.arr(this.source) ? this.source.map(El) : Ds(El(this.source));
    return this.calc(...e);
  }
  _start() {
    this.idle &&
      !Ff(this._active) &&
      ((this.idle = !1),
      Ss(Jl(this), (e) => {
        e.done = !1;
      }),
      Es.skipAnimation ? (us.batchedUpdates(() => this.advance()), Sf(this)) : Ws.start(this));
  }
  _attach() {
    let e = 1;
    (Ss(Ds(this.source), (t) => {
      (_l(t) && kl(t, this),
        Uc(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
    }),
      (this.priority = e),
      this._start());
  }
  _detach() {
    (Ss(Ds(this.source), (e) => {
      _l(e) && Dl(e, this);
    }),
      this._active.clear(),
      Sf(this));
  }
  eventObserved(e) {
    "change" == e.type
      ? e.idle
        ? this.advance()
        : (this._active.add(e.parent), this._start())
      : "idle" == e.type
        ? this._active.delete(e.parent)
        : "priority" == e.type &&
          (this.priority = Ds(this.source).reduce(
            (e, t) => Math.max(e, (Uc(t) ? t.priority : 0) + 1),
            0,
          ));
  }
};
function Cf(e) {
  return !1 !== e.idle;
}
function Ff(e) {
  return !e.size || Array.from(e).every(Cf);
}
function Sf(e) {
  e.idle ||
    ((e.idle = !0),
    Ss(Jl(e), (e) => {
      e.done = !0;
    }),
    Cl(e, { type: "idle", parent: e }));
}
Es.assign({ createStringInterpolator: zl, to: (e, t) => new Af(e, t) });
Ws.advance;
var kf = ie(),
  Df = /^--/;
function xf(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || Df.test(e) || (Of.hasOwnProperty(e) && Of[e])
      ? ("" + t).trim()
      : t + "px";
}
var Bf = {};
var Of = {
    animationIterationCount: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  Pf = ["Webkit", "Ms", "Moz", "O"];
Of = Object.keys(Of).reduce(
  (e, t) => (
    Pf.forEach((n) => (e[((e, t) => e + t.charAt(0).toUpperCase() + t.substring(1))(n, t)] = e[t])),
    e
  ),
  Of,
);
var Tf = /^(matrix|translate|scale|rotate|skew)/,
  Nf = /^(translate)/,
  Rf = /^(rotate|skew)/,
  jf = (e, t) => (Cs.num(e) && 0 !== e ? e + t : e),
  Mf = (e, t) => (Cs.arr(e) ? e.every((e) => Mf(e, t)) : Cs.num(e) ? e === t : parseFloat(e) === t),
  Lf = class extends uc {
    constructor({ x: e, y: t, z: n, ...r }) {
      const u = [],
        o = [];
      ((e || t || n) &&
        (u.push([e || 0, t || 0, n || 0]),
        o.push((e) => [`translate3d(${e.map((e) => jf(e, "px")).join(",")})`, Mf(e, 0)])),
        ks(r, (e, t) => {
          if ("transform" === t) (u.push([e || ""]), o.push((e) => [e, "" === e]));
          else if (Tf.test(t)) {
            if ((delete r[t], Cs.und(e))) return;
            const n = Nf.test(t) ? "px" : Rf.test(t) ? "deg" : "";
            (u.push(Ds(e)),
              o.push(
                "rotate3d" === t
                  ? ([e, t, r, u]) => [`rotate3d(${e},${t},${r},${jf(u, n)})`, Mf(u, 0)]
                  : (e) => [
                      `${t}(${e.map((e) => jf(e, n)).join(",")})`,
                      Mf(e, t.startsWith("scale") ? 1 : 0),
                    ],
              ));
          }
        }),
        u.length && (r.transform = new zf(u, o)),
        super(r));
    }
  },
  zf = class extends Fl {
    constructor(e, t) {
      (super(), (this.inputs = e), (this.transforms = t), (this._value = null));
    }
    get() {
      return this._value || (this._value = this._get());
    }
    _get() {
      let e = "",
        t = !0;
      return (
        Ss(this.inputs, (n, r) => {
          const u = El(n[0]),
            [o, i] = this.transforms[r](Cs.arr(u) ? u : n.map(El));
          ((e += " " + o), (t = t && i));
        }),
        t ? "none" : e
      );
    }
    observerAdded(e) {
      1 == e && Ss(this.inputs, (e) => Ss(e, (e) => _l(e) && kl(e, this)));
    }
    observerRemoved(e) {
      0 == e && Ss(this.inputs, (e) => Ss(e, (e) => _l(e) && Dl(e, this)));
    }
    eventObserved(e) {
      ("change" == e.type && (this._value = null), Cl(this, e));
    }
  };
Es.assign({
  batchedUpdates: kf.unstable_batchedUpdates,
  createStringInterpolator: zl,
  colors: {
    transparent: 0,
    aliceblue: 4042850303,
    antiquewhite: 4209760255,
    aqua: 16777215,
    aquamarine: 2147472639,
    azure: 4043309055,
    beige: 4126530815,
    bisque: 4293182719,
    black: 255,
    blanchedalmond: 4293643775,
    blue: 65535,
    blueviolet: 2318131967,
    brown: 2771004159,
    burlywood: 3736635391,
    burntsienna: 3934150143,
    cadetblue: 1604231423,
    chartreuse: 2147418367,
    chocolate: 3530104575,
    coral: 4286533887,
    cornflowerblue: 1687547391,
    cornsilk: 4294499583,
    crimson: 3692313855,
    cyan: 16777215,
    darkblue: 35839,
    darkcyan: 9145343,
    darkgoldenrod: 3095792639,
    darkgray: 2846468607,
    darkgreen: 6553855,
    darkgrey: 2846468607,
    darkkhaki: 3182914559,
    darkmagenta: 2332068863,
    darkolivegreen: 1433087999,
    darkorange: 4287365375,
    darkorchid: 2570243327,
    darkred: 2332033279,
    darksalmon: 3918953215,
    darkseagreen: 2411499519,
    darkslateblue: 1211993087,
    darkslategray: 793726975,
    darkslategrey: 793726975,
    darkturquoise: 13554175,
    darkviolet: 2483082239,
    deeppink: 4279538687,
    deepskyblue: 12582911,
    dimgray: 1768516095,
    dimgrey: 1768516095,
    dodgerblue: 512819199,
    firebrick: 2988581631,
    floralwhite: 4294635775,
    forestgreen: 579543807,
    fuchsia: 4278255615,
    gainsboro: 3705462015,
    ghostwhite: 4177068031,
    gold: 4292280575,
    goldenrod: 3668254975,
    gray: 2155905279,
    green: 8388863,
    greenyellow: 2919182335,
    grey: 2155905279,
    honeydew: 4043305215,
    hotpink: 4285117695,
    indianred: 3445382399,
    indigo: 1258324735,
    ivory: 4294963455,
    khaki: 4041641215,
    lavender: 3873897215,
    lavenderblush: 4293981695,
    lawngreen: 2096890111,
    lemonchiffon: 4294626815,
    lightblue: 2916673279,
    lightcoral: 4034953471,
    lightcyan: 3774873599,
    lightgoldenrodyellow: 4210742015,
    lightgray: 3553874943,
    lightgreen: 2431553791,
    lightgrey: 3553874943,
    lightpink: 4290167295,
    lightsalmon: 4288707327,
    lightseagreen: 548580095,
    lightskyblue: 2278488831,
    lightslategray: 2005441023,
    lightslategrey: 2005441023,
    lightsteelblue: 2965692159,
    lightyellow: 4294959359,
    lime: 16711935,
    limegreen: 852308735,
    linen: 4210091775,
    magenta: 4278255615,
    maroon: 2147483903,
    mediumaquamarine: 1724754687,
    mediumblue: 52735,
    mediumorchid: 3126187007,
    mediumpurple: 2473647103,
    mediumseagreen: 1018393087,
    mediumslateblue: 2070474495,
    mediumspringgreen: 16423679,
    mediumturquoise: 1221709055,
    mediumvioletred: 3340076543,
    midnightblue: 421097727,
    mintcream: 4127193855,
    mistyrose: 4293190143,
    moccasin: 4293178879,
    navajowhite: 4292783615,
    navy: 33023,
    oldlace: 4260751103,
    olive: 2155872511,
    olivedrab: 1804477439,
    orange: 4289003775,
    orangered: 4282712319,
    orchid: 3664828159,
    palegoldenrod: 4008225535,
    palegreen: 2566625535,
    paleturquoise: 2951671551,
    palevioletred: 3681588223,
    papayawhip: 4293907967,
    peachpuff: 4292524543,
    peru: 3448061951,
    pink: 4290825215,
    plum: 3718307327,
    powderblue: 2967529215,
    purple: 2147516671,
    rebeccapurple: 1714657791,
    red: 4278190335,
    rosybrown: 3163525119,
    royalblue: 1097458175,
    saddlebrown: 2336560127,
    salmon: 4202722047,
    sandybrown: 4104413439,
    seagreen: 780883967,
    seashell: 4294307583,
    sienna: 2689740287,
    silver: 3233857791,
    skyblue: 2278484991,
    slateblue: 1784335871,
    slategray: 1887473919,
    slategrey: 1887473919,
    snow: 4294638335,
    springgreen: 16744447,
    steelblue: 1182971135,
    tan: 3535047935,
    teal: 8421631,
    thistle: 3636451583,
    tomato: 4284696575,
    turquoise: 1088475391,
    violet: 4001558271,
    wheat: 4125012991,
    white: 4294967295,
    whitesmoke: 4126537215,
    yellow: 4294902015,
    yellowgreen: 2597139199,
  },
});
var Uf = ((
  e,
  {
    applyAnimatedValues: t = () => !1,
    createAnimatedStyle: n = (e) => new uc(e),
    getComponentProps: r = (e) => e,
  } = {},
) => {
  const u = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: r },
    o = (e) => {
      const t = fc(e) || "Anonymous";
      return (
        ((e = Cs.str(e) ? o[e] || (o[e] = sc(e, u)) : e[cc] || (e[cc] = sc(e, u))).displayName =
          `Animated(${t})`),
        e
      );
    };
  return (
    ks(e, (t, n) => {
      (Cs.arr(e) && (n = fc(t)), (o[n] = o(t)));
    }),
    { animated: o }
  );
})(
  [
    "a",
    "abbr",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "base",
    "bdi",
    "bdo",
    "big",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "col",
    "colgroup",
    "data",
    "datalist",
    "dd",
    "del",
    "details",
    "dfn",
    "dialog",
    "div",
    "dl",
    "dt",
    "em",
    "embed",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "keygen",
    "label",
    "legend",
    "li",
    "link",
    "main",
    "map",
    "mark",
    "menu",
    "menuitem",
    "meta",
    "meter",
    "nav",
    "noscript",
    "object",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "param",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "script",
    "section",
    "select",
    "small",
    "source",
    "span",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "title",
    "tr",
    "track",
    "u",
    "ul",
    "var",
    "video",
    "wbr",
    "circle",
    "clipPath",
    "defs",
    "ellipse",
    "foreignObject",
    "g",
    "image",
    "line",
    "linearGradient",
    "mask",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "stop",
    "svg",
    "text",
    "tspan",
  ],
  {
    applyAnimatedValues: function (e, t) {
      if (!e.nodeType || !e.setAttribute) return !1;
      const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
        { className: r, style: u, children: o, scrollTop: i, scrollLeft: a, viewBox: s, ...l } = t,
        c = Object.values(l),
        f = Object.keys(l).map((t) =>
          n || e.hasAttribute(t)
            ? t
            : Bf[t] || (Bf[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
        );
      void 0 !== o && (e.textContent = o);
      for (const d in u)
        if (u.hasOwnProperty(d)) {
          const t = xf(d, u[d]);
          Df.test(d) ? e.style.setProperty(d, t) : (e.style[d] = t);
        }
      (f.forEach((t, n) => {
        e.setAttribute(t, c[n]);
      }),
        void 0 !== r && (e.className = r),
        void 0 !== i && (e.scrollTop = i),
        void 0 !== a && (e.scrollLeft = a),
        void 0 !== s && e.setAttribute("viewBox", s));
    },
    createAnimatedStyle: (e) => new Lf(e),
    getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
  },
).animated;
function If() {
  const e = (0, le.useRef)(0);
  return (
    Qa(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, le.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = 0), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = 0));
        },
        get isRunning() {
          return 0 !== e.current;
        },
      }),
      [],
    )
  );
}
function Wf(e, t, n) {
  const r = (0, le.useMemo)(
    () =>
      (function (e, t, n, r) {
        let u,
          o = !1,
          i = 0;
        function a() {
          u && clearTimeout(u);
        }
        function s(...s) {
          const l = this,
            c = Date.now() - i;
          function f() {
            ((i = Date.now()), n.apply(l, s));
          }
          o ||
            (r && !u && f(),
            a(),
            void 0 === r && c > e
              ? f()
              : !0 !== t &&
                (u = setTimeout(
                  r
                    ? function () {
                        u = void 0;
                      }
                    : f,
                  void 0 === r ? e - c : e,
                )));
        }
        return (
          "boolean" != typeof t && ((r = n), (n = t), (t = void 0)),
          (s.cancel = function () {
            (a(), (o = !0));
          }),
          s
        );
      })(n, e),
    t,
  );
  return ((0, le.useEffect)(() => r.cancel, [r]), r);
}
function $f() {
  const e = (0, le.useRef)(0);
  return (
    Qa(() => {
      window.clearTimeout(e.current);
    }),
    (0, le.useMemo)(
      () => ({
        run: (t, n) => {
          (window.clearTimeout(e.current),
            (e.current = window.setTimeout(() => {
              ((e.current = 0), t());
            }, n)));
        },
        clear: () => {
          (window.clearTimeout(e.current), (e.current = 0));
        },
        get isRunning() {
          return 0 !== e.current;
        },
      }),
      [],
    )
  );
}
function Vf(e, t = !1) {
  const n = (0, le.useRef)(0),
    r = (0, le.useRef)(0),
    u = (0, le.useRef)(Ot);
  return (
    (0, le.useEffect)(
      () => () => {
        window.clearTimeout(n.current);
      },
      [],
    ),
    (0, le.useMemo)(() => {
      if (e <= 0) return { call: (e) => e(), cancel: Ot };
      return {
        call: function (o) {
          u.current = o;
          const i = Date.now();
          i - r.current < e ||
            (t && (u.current(), (u.current = Ot)),
            (r.current = i),
            (n.current = window.setTimeout(() => {
              (u.current(), (n.current = 0));
            }, e)));
        },
        cancel: function () {
          (window.clearTimeout(n.current), (n.current = 0));
        },
      };
    }, [e, t])
  );
}
var Hf = new WeakMap(),
  qf = "await",
  Qf = "idle",
  Gf = "display";
function Kf({
  resId: e = 0,
  contentId: t,
  decoratorId: n,
  disabled: r,
  args: u,
  showDelay: o = 400,
}) {
  const i = (0, le.useRef)({ status: Qf, resId: e, timeoutId: 0 }),
    [a, s] = (0, le.useMemo)(() => {
      let a = null;
      function s() {
        r ||
          ("display" === i.current.status && (st.tooltip.hide(e, t, n), (i.current.status = Qf)),
          (i.current.status = qf),
          window.clearTimeout(i.current.timeoutId),
          (i.current.timeoutId = window.setTimeout(l, o)));
      }
      function l() {
        ((i.current.status = Gf), st.tooltip.open(e, t, n, u), a && Hf.set(a, f));
      }
      function c() {
        if (
          (window.clearTimeout(i.current.timeoutId),
          i.current.status === Gf && st.tooltip.hide(e, t, n),
          (i.current.status = Qf),
          a)
        ) {
          Hf.delete(a);
          let e = a.parentElement;
          for (; e && !Hf.has(e);) e = e.parentElement;
          (e && Hf.get(e).show(), (a = null));
        }
      }
      const f = {
        hide: c,
        show: l,
        rerun: function () {
          i.current.status !== Qf && (r ? f.hide() : s());
        },
      };
      return [
        f,
        {
          onMouseEnter: (e) => {
            ((a = e?.currentTarget), s());
          },
          onMouseLeave: r ? Ot : c,
          onClick: r ? Ot : c,
        },
      ];
    }, [u, t, n, r, e, o]);
  return (
    (0, le.useEffect)(() => {
      a.rerun();
    }, [a]),
    Qa($a(a.hide)),
    s
  );
}
function Xf({ alert: e, body: t, header: n, note: r, hasHtmlContent: u, disabled: o }) {
  const i = z.resolve("views");
  return Kf({
    disabled: o,
    contentId: i.read((e) =>
      u
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, le.useMemo)(() => ({ body: t, header: n, note: r, alert: e }), [e, t, n, r]),
  });
}
function Yf(e) {
  return () => {
    Ge.sound(e);
  };
}
function Zf(e, t) {
  return Object.entries(e).reduce(
    (e, [n, r]) => (
      (e[n] = (e) => {
        e && e.target in r ? Ge.sound(r[e.target]) : t ? t(n, e) : Jf[n]?.(e);
      }),
      e
    ),
    {},
  );
}
var Jf = {
    click: Yf("play"),
    "hot-key": Yf("play"),
    "mouse-enter": Yf("highlight"),
    increaseAmount: Yf("gui_hangar_progressbar_pointer_drag"),
    decreaseAmount: Yf("gui_hangar_progressbar_pointer_drag"),
    increaseAmountRoll: Yf("gui_hangar_progressbar_pointer_drag"),
    decreaseAmountRoll: Yf("gui_hangar_progressbar_pointer_drag"),
    close: Yf("cancelcloseno"),
    "show-context-menu": Yf("tabb"),
    progressSimple: Yf("gui_hangar_progressbar_simple"),
    increaseDelta: Yf("gui_hangar_progressbar_delta_increase"),
    decreaseDelta: Yf("gui_hangar_progressbar_delta_decrease"),
    increaseDeltaMax: Yf("gui_hangar_progressbar_delta_max"),
    pointerGrab: Yf("gui_hangar_progressbar_pointer_grab"),
    pointerDrag: Yf("gui_hangar_progressbar_pointer_drag"),
  },
  ed = (0, le.createContext)(null);
function td({ severity: e, overrides: t, silent: n = !1, children: r }) {
  const u = (0, le.useMemo)(() => ({ ...Jf, ...t }), [t]),
    o = (0, le.useMemo)(
      () => ({
        play: function (t, r) {
          if (n) return;
          const o = u[t];
          if (!o) return (void 0 !== e && I(`There is no sound for event: ${t}`, e), void He(t));
          o(r);
        },
        settings: { plays: u, severity: e, silent: n },
      }),
      [u, e, n],
    );
  return (0, ka.jsx)(ed.Provider, { value: o, children: r });
}
function nd() {
  const e = (0, le.useContext)(ed);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var rd = { deep: !1, equals: Tt },
  ud = { cloneItem: !0 },
  od = { shallow: !1 },
  id = class {
    options;
    _data;
    _keys;
    get keys() {
      return this._keys;
    }
    get size() {
      return this._keys.size;
    }
    get length() {
      return this._keys.size;
    }
    constructor(e, t = ud) {
      this.options = t;
      const n = {},
        r = e.keys();
      for (let u = 0; u < r.length; u++) {
        const t = r[u];
        n[t] = Pr.box(this.takeItem(e, t), rd);
      }
      ((this._keys = Pr.set(new Set(r))), (this._data = Pr.box(n, rd)));
    }
    update(e, t) {
      const n = this._data.get();
      for (let r = 0; r < t.length; r++) {
        const u = t[r],
          o = this.takeItem(e, u);
        u in n
          ? null === o
            ? (delete n[u], this._keys.delete(u), this.set(n))
            : n[u].set(o)
          : null !== o && ((n[u] = Pr.box(o, rd)), this._keys.add(u), this.set(n));
      }
    }
    entries() {
      return Object.entries(this._data.get());
    }
    values() {
      return Object.values(this._data.get());
    }
    get(e) {
      const t = this.untrackedData()[e];
      if (t) return t.get();
      this._data.get();
    }
    unsafeGet(e) {
      const t = this.get(e);
      if (void 0 === t) throw new Error(`Can't resolve ${e} in DLDict`);
      return t;
    }
    mapKeys(e) {
      const t = [];
      for (const n of this.keys.values()) t.push(e(n));
      return t;
    }
    map(e) {
      const t = [],
        n = this._data.get();
      for (const r of this.keys.values()) t.push(e(n[r].get(), r));
      return t;
    }
    reduce(e, t) {
      let n = t;
      const r = this._data.get();
      for (const u of this.keys.values()) n = e(n, r[u].get(), u);
      return n;
    }
    takeItem(e, t) {
      const n = e.get(t);
      return this.options.cloneItem ? Bt(n, od) : n;
    }
    set = Wu((e) => {
      this._data.set(e);
    });
    untrackedData() {
      return iu(() => this._data.get());
    }
  },
  ad = (0, le.createContext)({ mode: "real" }),
  sd = { equals: Tt, deep: !1 };
function ld(e, t, n) {
  const r = [];
  e.events.subscribersNotified.on(
    Wu(() => {
      for (const e of r) e();
      r.splice(0, r.length);
    }),
  );
  const u = (u, o, i = sd) => {
      const a = Pr.box(u(n(o)), i);
      return ("real" === t && e.subscribe((e) => r.push(() => a.set(u(e))), o), a);
    },
    o = (u, o) => {
      const i = new id(n(u), o);
      return ("real" === t && e.subscribe((e, t) => r.push(() => i.update(e, t)), u), i);
    },
    i = (u, o) => {
      const i = Pr.box(n(u) ?? o, sd);
      return ("real" === t && e.subscribe((e) => r.push(() => i.set(e)), u), i);
    };
  return {
    dict: o,
    dictRef: (e, t) => o(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => u(Bt, e),
    array: i,
    object: i,
    transform: u,
    primitives: (u, o) => {
      const i = n(o);
      if (Array.isArray(u)) {
        const n = u.reduce((e, t) => ((e[t] = Pr.box(i[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
                u.forEach((t) => {
                  n[t].set(e[t]);
                }),
              );
            }, o),
          n
        );
      }
      {
        const n = Object.entries(u),
          a = n.reduce((e, [t, n]) => ((e[n] = Pr.box(i[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
                n.forEach(([t, n]) => {
                  a[n].set(e[t]);
                }),
              );
            }, o),
          a
        );
      }
    },
  };
}
var cd =
    (e = "DataLayerProvider") =>
    (t, n, r) => {
      const u = (0, le.createContext)(null);
      function o(o) {
        const { mode: i, options: a, children: s, mocks: l } = o,
          c = (0, le.useContext)(ad),
          f = i ?? c.mode,
          d = l ?? c.mocks,
          p = (0, le.useRef)([]),
          h = r?.useRequires?.(),
          m = $a((u, i, a) => {
            const s =
                "real" !== u && a
                  ? (function (e, t) {
                      return {
                        subscribe: () => 0,
                        readSafeByPath: e,
                        readByPath: e,
                        createCallback: (n, r) => {
                          const u = e(Ft(r, t));
                          return (...e) => {
                            u(n(...e));
                          };
                        },
                        createCallbackNoArgs: (n) => {
                          const r = e(Ft(n, t));
                          return () => {
                            r();
                          };
                        },
                        dispose: () => {},
                        unsubscribe: () => {},
                        events: { subscribersNotified: new Et() },
                      };
                    })(a.getter, i)
                  : Ct(i, { name: e }),
              l = (e) => ("mocks" === u ? a?.getter(e, i) : s.readByPath(e)),
              c = (e) => p.current.push(e),
              f = "initial" in o && { initial: r?.initial?.(o.initial) },
              d = t({
                ...f,
                mode: u,
                readByPath: l,
                requires: h,
                externalModel: s,
                observableModel: ld(s, u, l),
                cleanup: c,
              }),
              m = { ...f, mode: u, model: d, externalModel: s, cleanup: c, requires: h },
              g = "mocks" === u && a?.controls ? a.controls(m) : {};
            return {
              model: d,
              controls: { ...n?.(m), ...g },
              externalModel: s,
              mode: u,
              rootId: i?.rootId ?? 0,
            };
          }),
          g = (0, le.useRef)(!1),
          [v, b] = (0, le.useState)(f);
        (0, le.useEffect)(() => {
          b(f);
        }, [f]);
        const [y, w] = (0, le.useState)(() => m(v, a, d));
        return (
          (0, le.useEffect)(() => {
            g.current ? w(m(v, a, d)) : (g.current = !0);
          }, [m, d, v, a?.context, a?.initializer, a?.getRoot, a?.rootId]),
          (0, le.useEffect)(
            () => () => {
              (y.externalModel.dispose(), p.current.forEach((e) => e()));
            },
            [y],
          ),
          (0, ka.jsx)(u.Provider, { value: y, children: s })
        );
      }
      return (
        (o.displayName = e),
        [
          o,
          function () {
            const e = (0, le.useContext)(u);
            if (!e) throw new Error(`hook useModel must be used within a ${o.displayName}.`);
            return e;
          },
          { Context: u },
        ]
      );
    },
  fd = e({
    FULFILLED: () => wd,
    IDENTITY: () => pd,
    NOOP: () => dd,
    ObservableGroupMap: () => Jd,
    PENDING: () => yd,
    REJECTED: () => _d,
    ViewModel: () => Md,
    addHiddenProp: () => gd,
    chunkProcessor: () => Id,
    computedFn: () => up,
    createTransformer: () => Qd,
    createViewModel: () => Ld,
    deepObserve: () => Xd,
    expr: () => Hd,
    fail: () => hd,
    fromPromise: () => Ad,
    fromResource: () => xd,
    fromStream: () => Td,
    getAllMethodsAndProperties: () => bd,
    invariant: () => md,
    isPromiseBasedObservable: () => Cd,
    keepAlive: () => zd,
    lazyObservable: () => Dd,
    moveItem: () => Sd,
    now: () => Vd,
    queueProcessor: () => Ud,
    resetNowInternalState: () => $d,
    toStream: () => Od,
  }),
  dd = function () {},
  pd = function (e) {
    return e;
  };
function hd(e) {
  throw new Error("[mobx-utils] " + e);
}
function md(e, t) {
  (void 0 === t && (t = "Illegal state"), e || hd(t));
}
function gd(e, t, n) {
  Object.defineProperty(e, t, { enumerable: !1, writable: !0, configurable: !0, value: n });
}
var vd = function (e) {
    return (
      e &&
      e !== Object.prototype &&
      Object.getOwnPropertyNames(e).concat(vd(Object.getPrototypeOf(e)) || [])
    );
  },
  bd = function (e) {
    return (function (e) {
      var t = vd(e);
      return t.filter(function (e, n) {
        return t.indexOf(e) === n;
      });
    })(e).filter(function (e) {
      return "constructor" !== e && !~e.indexOf("__");
    });
  },
  yd = "pending",
  wd = "fulfilled",
  _d = "rejected";
function Ed(e) {
  switch (this.state) {
    case yd:
      return e.pending && e.pending(this.value);
    case _d:
      return e.rejected && e.rejected(this.value);
    case wd:
      return e.fulfilled ? e.fulfilled(this.value) : this.value;
  }
}
function Ad(e, t) {
  if (
    (md(arguments.length <= 2, "fromPromise expects up to two arguments"),
    md(
      "function" == typeof e || ("object" == typeof e && e && "function" == typeof e.then),
      "Please pass a promise or function to fromPromise",
    ),
    !0 === e.isPromiseBasedObservable)
  )
    return e;
  "function" == typeof e && (e = new Promise(e));
  var n = e;
  return (
    e.then(
      Wu("observableFromPromise-resolve", function (e) {
        ((n.value = e), (n.state = wd));
      }),
      Wu("observableFromPromise-reject", function (e) {
        ((n.value = e), (n.state = _d));
      }),
    ),
    (n.isPromiseBasedObservable = !0),
    (n.case = Ed),
    oo(
      n,
      {
        value: !t || ("fulfilled" !== t.state && "pending" !== t.state) ? void 0 : t.value,
        state: yd,
      },
      {},
      { deep: !1 },
    ),
    n
  );
}
function Cd(e) {
  return e && !0 === e.isPromiseBasedObservable;
}
!(function (e) {
  ((e.reject = Wu("fromPromise.reject", function (t) {
    var n = e(Promise.reject(t));
    return ((n.state = _d), (n.value = t), n);
  })),
    (e.resolve = Wu("fromPromise.resolve", function (t) {
      void 0 === t && (t = void 0);
      var n = e(Promise.resolve(t));
      return ((n.state = wd), (n.value = t), n);
    })));
})(Ad || (Ad = {}));
var Fd = function () {
  for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
  var r = Array(e),
    u = 0;
  for (t = 0; t < n; t++)
    for (var o = arguments[t], i = 0, a = o.length; i < a; i++, u++) r[u] = o[i];
  return r;
};
function Sd(e, t, n) {
  if ((kd(e, t), kd(e, n), t !== n)) {
    var r,
      u = e.slice();
    return (
      (r =
        t < n
          ? Fd(u.slice(0, t), u.slice(t + 1, n + 1), [u[t]], u.slice(n + 1))
          : Fd(u.slice(0, n), [u[t]], u.slice(n, t), u.slice(t + 1))),
      e.replace(r),
      e
    );
  }
}
function kd(e, t) {
  if (t < 0) throw new Error("[mobx.array] Index out of bounds: " + t + " is negative");
  var n = e.length;
  if (t >= n)
    throw new Error("[mobx.array] Index out of bounds: " + t + " is not smaller than " + n);
}
function Dd(e, t) {
  void 0 === t && (t = void 0);
  var n = !1,
    r = Pr.box(t, { deep: !1 }),
    u = Pr.box(!1),
    o = function () {
      return (
        n ||
          ((n = !0),
          Hr(!0, function () {
            u.set(!0);
          }),
          e(function (e) {
            Hr(!0, function () {
              (r.set(e), u.set(!1));
            });
          })),
        r.get()
      );
    },
    i = Wu("lazyObservable-reset", function () {
      return ((n = !1), r.set(t), r.get());
    });
  return {
    current: o,
    refresh: function () {
      return n ? ((n = !1), o()) : r.get();
    },
    reset: function () {
      return i();
    },
    get pending() {
      return u.get();
    },
  };
}
function xd(e, t, n) {
  (void 0 === t && (t = dd), void 0 === n && (n = void 0));
  var r = !1,
    u = !1,
    o = n,
    i = function () {
      r && ((r = !1), t());
    },
    a = Hn(
      "ResourceBasedObservable",
      function () {
        (md(!r && !u),
          (r = !0),
          e(function (e) {
            Hr(!0, function () {
              ((o = e), a.reportChanged());
            });
          }));
      },
      i,
    );
  return {
    current: function () {
      return (
        md(!u, "subscribingObservable has already been disposed"),
        a.reportObserved() ||
          r ||
          console.warn(
            "Called `get` of a subscribingObservable outside a reaction. Current value will be returned but no new subscription has started",
          ),
        o
      );
    },
    dispose: function () {
      ((u = !0), i());
    },
    isAlive: function () {
      return r;
    },
  };
}
var Bd = function (e, t, n, r) {
  var u,
    o = arguments.length,
    i = o < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, n)) : r;
  if ("object" == typeof Reflect && "function" == typeof Reflect.decorate)
    i = Reflect.decorate(e, t, n, r);
  else
    for (var a = e.length - 1; a >= 0; a--)
      (u = e[a]) && (i = (o < 3 ? u(i) : o > 3 ? u(t, n, i) : u(t, n)) || i);
  return (o > 3 && i && Object.defineProperty(t, n, i), i);
};
function Od(e, t) {
  var n;
  void 0 === t && (t = !1);
  var r = jr(e);
  return (
    (n = {
      subscribe: function (e) {
        return "function" == typeof e
          ? {
              unsubscribe: Mo(
                r,
                function (t) {
                  var n = t.newValue;
                  return e(n);
                },
                t,
              ),
            }
          : e && "object" == typeof e && e.next
            ? {
                unsubscribe: Mo(
                  r,
                  function (t) {
                    var n = t.newValue;
                    return e.next(n);
                  },
                  t,
                ),
              }
            : { unsubscribe: function () {} };
      },
    }),
    (n[("function" == typeof Symbol && Symbol.observable) || "@@observable"] = function () {
      return this;
    }),
    n
  );
}
var Pd = (function () {
  function e(e, t) {
    var n = this;
    (Object.defineProperty(this, "current", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0,
    }),
      Object.defineProperty(this, "subscription", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Jo(this),
      Vu(function () {
        ((n.current = t), (n.subscription = e.subscribe(n)));
      }));
  }
  return (
    Object.defineProperty(e.prototype, "dispose", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        this.subscription && this.subscription.unsubscribe();
      },
    }),
    Object.defineProperty(e.prototype, "next", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        this.current = e;
      },
    }),
    Object.defineProperty(e.prototype, "complete", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        this.dispose();
      },
    }),
    Object.defineProperty(e.prototype, "error", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        ((this.current = e), this.dispose());
      },
    }),
    Bd([Pr.ref], e.prototype, "current", void 0),
    Bd([Wu.bound], e.prototype, "next", null),
    Bd([Wu.bound], e.prototype, "complete", null),
    Bd([Wu.bound], e.prototype, "error", null),
    e
  );
})();
function Td(e, t) {
  return (void 0 === t && (t = void 0), new Pd(e, t));
}
var Nd = function () {
    return (
      (Nd =
        Object.assign ||
        function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var u in (t = arguments[n]))
              Object.prototype.hasOwnProperty.call(t, u) && (e[u] = t[u]);
          return e;
        }),
      Nd.apply(this, arguments)
    );
  },
  Rd = function (e, t, n, r) {
    var u,
      o = arguments.length,
      i = o < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, n)) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate)
      i = Reflect.decorate(e, t, n, r);
    else
      for (var a = e.length - 1; a >= 0; a--)
        (u = e[a]) && (i = (o < 3 ? u(i) : o > 3 ? u(t, n, i) : u(t, n)) || i);
    return (o > 3 && i && Object.defineProperty(t, n, i), i);
  },
  jd = ["model", "reset", "submit", "isDirty", "isPropertyDirty", "resetProperty"],
  Md = (function () {
    function e(e) {
      var t = this;
      (Object.defineProperty(this, "model", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: e,
      }),
        Object.defineProperty(this, "localValues", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Pr.map({}),
        }),
        Object.defineProperty(this, "localComputedValues", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Pr.map({}),
        }),
        Object.defineProperty(this, "isPropertyDirty", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function (e) {
            return t.localValues.has(e);
          },
        }),
        Jo(this),
        md(Bi(e), "createViewModel expects an observable object"));
      var n = bd(this);
      bd(e).forEach(function (r) {
        var u;
        if (!n.includes(r) && r !== Wn && "__mobxDidRunLazyInitializers" !== r) {
          if (
            (md(
              -1 === jd.indexOf(r),
              "The propertyname " + r + " is reserved and cannot be used with viewModels",
            ),
            Co(e, r))
          ) {
            var o = Vi(e, r),
              i = o.derivation.bind(t),
              a = null === (u = o.setter_) || void 0 === u ? void 0 : u.bind(t);
            t.localComputedValues.set(r, jr(i, { set: a }));
          }
          var s = Object.getOwnPropertyDescriptor(e, r),
            l = s ? { enumerable: s.enumerable } : {};
          Object.defineProperty(
            t,
            r,
            Nd(Nd({}, l), {
              configurable: !0,
              get: function () {
                return Co(e, r)
                  ? t.localComputedValues.get(r).get()
                  : t.isPropertyDirty(r)
                    ? t.localValues.get(r)
                    : t.model[r];
              },
              set: Wu(function (n) {
                Co(e, r)
                  ? t.localComputedValues.get(r).set(n)
                  : n !== t.model[r]
                    ? t.localValues.set(r, n)
                    : t.localValues.delete(r);
              }),
            }),
          );
        }
      });
    }
    return (
      Object.defineProperty(e.prototype, "isDirty", {
        get: function () {
          return this.localValues.size > 0;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "changedValues", {
        get: function () {
          return new Map(this.localValues);
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "submit", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e = this;
          (Do(this.localValues).forEach(function (t) {
            var n = e.localValues.get(t),
              r = e.model[t];
            pi(r) ? r.replace(n) : bi(r) ? (r.clear(), r.merge(n)) : Ao(n) || (e.model[t] = n);
          }),
            this.localValues.clear());
        },
      }),
      Object.defineProperty(e.prototype, "reset", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          this.localValues.clear();
        },
      }),
      Object.defineProperty(e.prototype, "resetProperty", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          this.localValues.delete(e);
        },
      }),
      Rd([jr], e.prototype, "isDirty", null),
      Rd([jr], e.prototype, "changedValues", null),
      Rd([Wu.bound], e.prototype, "submit", null),
      Rd([Wu.bound], e.prototype, "reset", null),
      Rd([Wu.bound], e.prototype, "resetProperty", null),
      e
    );
  })();
function Ld(e) {
  return new Md(e);
}
function zd(e, t) {
  var n = $i(e, t);
  if (!n)
    throw new Error(
      "No computed provided, please provide an object created with `computed(() => expr)` or an object + property name",
    );
  return Mo(n, function () {});
}
function Ud(e, t, n) {
  if ((void 0 === n && (n = 0), !pi(e)))
    throw new Error("Expected observable array as first argument");
  Hu(t) || (t = Wu("queueProcessor", t));
  var r = function () {
    var n = e.slice(0);
    (Vu(function () {
      return e.splice(0);
    }),
      n.forEach(t));
  };
  return n > 0 ? qu(r, { delay: n }) : qu(r);
}
function Id(e, t, n, r) {
  if ((void 0 === n && (n = 0), void 0 === r && (r = 0), !pi(e)))
    throw new Error("Expected observable array as first argument");
  Hu(t) || (t = Wu("chunkProcessor", t));
  var u = function () {
    for (
      var n = function () {
        var n = 0 === r ? e.length : Math.min(e.length, r),
          u = e.slice(0, n);
        (Vu(function () {
          return e.splice(0, n);
        }),
          t(u));
      };
      e.length > 0;
    )
      n();
  };
  return n > 0 ? qu(u, { delay: n }) : qu(u);
}
var Wd = {};
function $d() {
  for (var e = 0, t = Object.getOwnPropertyNames(Wd); e < t.length; e++) {
    var n = t[e];
    (Wd[n].dispose(), delete Wd[n]);
  }
}
function Vd(e) {
  return (
    void 0 === e && (e = 1e3),
    ru()
      ? (Wd[e] ||
          (Wd[e] =
            "number" == typeof e
              ? (function (e) {
                  var t;
                  return xd(
                    function (n) {
                      (n(Date.now()),
                        (t = setInterval(function () {
                          return n(Date.now());
                        }, e)));
                    },
                    function () {
                      clearInterval(t);
                    },
                    Date.now(),
                  );
                })(e)
              : (t = xd(
                  function (e) {
                    function n() {
                      window.requestAnimationFrame(function () {
                        (e(Date.now()), t.isAlive() && n());
                      });
                    }
                    (e(Date.now()), n());
                  },
                  function () {},
                  Date.now(),
                ))),
        Wd[e].current())
      : Date.now()
  );
  var t;
}
function Hd(e) {
  return (
    ru() || console.warn("'expr' should only be used inside other reactive functions."),
    jr(e).get()
  );
}
var qd = function () {
  return (
    (qd =
      Object.assign ||
      function (e) {
        for (var t, n = 1, r = arguments.length; n < r; n++)
          for (var u in (t = arguments[n]))
            Object.prototype.hasOwnProperty.call(t, u) && (e[u] = t[u]);
        return e;
      }),
    qd.apply(this, arguments)
  );
};
function Qd(e, t) {
  md(
    "function" == typeof e && e.length < 2,
    "createTransformer expects a function that accepts one argument",
  );
  var n = new Map(),
    r = (function (e) {
      return "object" == typeof e ? e : "function" == typeof e ? { onCleanup: e } : {};
    })(t),
    u = r.debugNameGenerator,
    o = r.keepAlive,
    i = r.onCleanup;
  var a = !1;
  return function (t) {
    var s;
    !(function (e) {
      var t = typeof e;
      if (null === e || ("object" !== t && "function" !== t && "string" !== t && "number" !== t))
        throw new Error(
          "[mobx-utils] transform expected an object, function, string or number, got: " +
            String(e),
        );
    })(t);
    var l = n.get(t);
    if (l) return l.get();
    if (!o && !ru()) {
      !a &&
        (null !== (s = r.requiresReaction) && void 0 !== s ? s : vu().computedRequiresReaction) &&
        (console.warn(
          "Invoking a transformer from outside a reactive context won't be memoized and is cleaned up immediately, unless keepAlive is set.",
        ),
        (a = !0));
      var c = e(t);
      return (i && i(c, t), c);
    }
    return (
      (l = (function (t) {
        var a,
          s = typeof t,
          l = u
            ? u(t)
            : "Transformer-" + e.name + "-" + ("string" === s || "number" === s ? t : "object"),
          c = jr(
            function () {
              return (a = e(t));
            },
            qd(qd({}, r), { name: l }),
          );
        if (!o)
          var f = Ju(c, function () {
            (n.delete(t), f(), i && i(a, t));
          });
        return c;
      })(t)),
      n.set(t, l),
      l.get()
    );
  };
}
function Gd(e) {
  if (!e) return "ROOT";
  for (var t = []; e.parent;) (t.push(e.path), (e = e.parent));
  return t.reverse().join("/");
}
function Kd(e) {
  return Bi(e) || pi(e) || bi(e);
}
function Xd(e, t) {
  var n = new WeakMap();
  function r(r) {
    var i = n.get(r.object);
    (!(function (e, t) {
      switch (e.type) {
        case "add":
          u(e.newValue, t, e.name);
          break;
        case "update":
          (o(e.oldValue), u(e.newValue, t, e.name || "" + e.index));
          break;
        case "remove":
        case "delete":
          o(e.oldValue);
          break;
        case "splice":
          (e.removed.map(o),
            e.added.forEach(function (n, r) {
              return u(n, t, "" + (e.index + r));
            }));
          for (var r = e.index + e.addedCount; r < e.object.length; r++)
            if (Kd(e.object[r])) {
              var i = n.get(e.object[r]);
              i && (i.path = "" + r);
            }
      }
    })(r, i),
      t(r, Gd(i), e));
  }
  function u(e, t, o) {
    if (Kd(e)) {
      var i = n.get(e);
      if (i) {
        if (i.parent !== t || i.path !== o)
          throw new Error(
            "The same observable object cannot appear twice in the same tree, trying to assign it to '" +
              Gd(t) +
              "/" +
              o +
              "', but it already exists at '" +
              Gd(i.parent) +
              "/" +
              i.path +
              "'",
          );
      } else {
        var a = { parent: t, path: o, dispose: Mo(e, r) };
        (n.set(e, a),
          Bo(e).forEach(function (e) {
            var t = e[0];
            return u(e[1], a, "" + t);
          }));
      }
    }
  }
  function o(e) {
    if (Kd(e)) {
      var t = n.get(e);
      if (!t) return;
      (n.delete(e), t.dispose(), xo(e).forEach(o));
    }
  }
  return (
    u(e, void 0, ""),
    function () {
      o(e);
    }
  );
}
var Yd,
  Zd =
    ((Yd = function (e, t) {
      return (
        (Yd =
          Object.setPrototypeOf ||
          ({ __proto__: [] } instanceof Array &&
            function (e, t) {
              e.__proto__ = t;
            }) ||
          function (e, t) {
            for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
          }),
        Yd(e, t)
      );
    }),
    function (e, t) {
      function n() {
        this.constructor = e;
      }
      (Yd(e, t),
        (e.prototype = null === t ? Object.create(t) : ((n.prototype = t.prototype), new n())));
    }),
  Jd = (function (e) {
    function t(t, n, r) {
      var u = void 0 === r ? {} : r,
        o = u.name,
        i = void 0 === o ? "ogm" + ((1e3 * Math.random()) | 0) : o,
        a = u.keyToName,
        s =
          void 0 === a
            ? function (e) {
                return "" + e;
              }
            : a,
        l = e.call(this) || this;
      (Object.defineProperty(l, "_base", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        Object.defineProperty(l, "_ogmInfoKey", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(l, "_groupBy", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(l, "_keyToName", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(l, "_disposeBaseObserver", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        (l._keyToName = s),
        (l._groupBy = n),
        (l._ogmInfoKey = Symbol("ogmInfo" + i)),
        (l._base = t));
      for (var c = 0; c < t.length; c++) l._addItem(t[c]);
      return (
        (l._disposeBaseObserver = Mo(l._base, function (e) {
          if ("splice" === e.type)
            Wo(function () {
              for (var t = 0, n = e.removed; t < n.length; t++) {
                var r = n[t];
                l._removeItem(r);
              }
              for (var u = 0, o = e.added; u < o.length; u++) {
                var i = o[u];
                l._addItem(i);
              }
            });
          else {
            if ("update" !== e.type) throw new Error("illegal state");
            Wo(function () {
              (l._removeItem(e.oldValue), l._addItem(e.newValue));
            });
          }
        })),
        l
      );
    }
    return (
      Zd(t, e),
      Object.defineProperty(t.prototype, "clear", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          throw new Error("not supported");
        },
      }),
      Object.defineProperty(t.prototype, "delete", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          throw new Error("not supported");
        },
      }),
      Object.defineProperty(t.prototype, "set", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e, t) {
          throw new Error("not supported");
        },
      }),
      Object.defineProperty(t.prototype, "dispose", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          this._disposeBaseObserver();
          for (var e = 0; e < this._base.length; e++) {
            var t = this._base[e];
            (t[this._ogmInfoKey].reaction(), delete t[this._ogmInfoKey]);
          }
        },
      }),
      Object.defineProperty(t.prototype, "_getGroupArr", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (t) {
          var n = e.prototype.get.call(this, t);
          return (
            void 0 === n &&
              ((n = Pr([], { name: "GroupArray[" + this._keyToName(t) + "]", deep: !1 })),
              e.prototype.set.call(this, t, n)),
            n
          );
        },
      }),
      Object.defineProperty(t.prototype, "_removeFromGroupArr", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (t, n) {
          var r = e.prototype.get.call(this, t);
          1 === r.length
            ? e.prototype.delete.call(this, t)
            : (n === r.length - 1 ||
                ((r[n] = r[r.length - 1]), (r[n][this._ogmInfoKey].groupArrIndex = n)),
              r.length--);
        },
      }),
      Object.defineProperty(t.prototype, "_addItem", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          var t = this,
            n = this._groupBy(e),
            r = this._getGroupArr(n),
            u = {
              groupByValue: n,
              groupArrIndex: r.length,
              reaction: Ku(
                function () {
                  return t._groupBy(e);
                },
                function (n, r) {
                  var u = e[t._ogmInfoKey];
                  t._removeFromGroupArr(u.groupByValue, u.groupArrIndex);
                  var o = t._getGroupArr(n),
                    i = o.length;
                  (o.push(e), (u.groupByValue = n), (u.groupArrIndex = i));
                },
              ),
            };
          (Object.defineProperty(e, this._ogmInfoKey, {
            configurable: !0,
            enumerable: !1,
            value: u,
          }),
            r.push(e));
        },
      }),
      Object.defineProperty(t.prototype, "_removeItem", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          var t = e[this._ogmInfoKey];
          (this._removeFromGroupArr(t.groupByValue, t.groupArrIndex),
            t.reaction(),
            delete e[this._ogmInfoKey]);
        },
      }),
      t
    );
  })(vi),
  ep = (function () {
    function e(e, t, n, r) {
      (Object.defineProperty(this, "base", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: e,
      }),
        Object.defineProperty(this, "args", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: t,
        }),
        Object.defineProperty(this, "version", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: n,
        }),
        Object.defineProperty(this, "versionChecker", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: r,
        }),
        Object.defineProperty(this, "root", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "closest", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "closestIdx", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: 0,
        }));
      for (
        var u = (this.closest = this.root = e), o = 0;
        o < this.args.length - 1 && (u = u.get(t[o]));
        o++
      )
        this.closest = u;
      this.closestIdx = o;
    }
    return (
      Object.defineProperty(e.prototype, "exists", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          this.assertCurrentVersion();
          var e = this.args.length;
          return this.closestIdx >= e - 1 && this.closest.has(this.args[e - 1]);
        },
      }),
      Object.defineProperty(e.prototype, "get", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          if ((this.assertCurrentVersion(), !this.exists())) throw new Error("Entry doesn't exist");
          return this.closest.get(this.args[this.args.length - 1]);
        },
      }),
      Object.defineProperty(e.prototype, "set", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          this.assertCurrentVersion();
          for (var t = this.args.length, n = this.closest, r = this.closestIdx; r < t - 1; r++) {
            var u = new Map();
            (n.set(this.args[r], u), (n = u));
          }
          ((this.closestIdx = t - 1), (this.closest = n), n.set(this.args[t - 1], e));
        },
      }),
      Object.defineProperty(e.prototype, "delete", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          if ((this.assertCurrentVersion(), !this.exists())) throw new Error("Entry doesn't exist");
          var e = this.args.length;
          this.closest.delete(this.args[e - 1]);
          for (var t = this.root, n = [t], r = 0; r < e - 1; r++)
            ((t = t.get(this.args[r])), n.push(t));
          for (r = n.length - 1; r > 0; r--) 0 === n[r].size && n[r - 1].delete(this.args[r - 1]);
        },
      }),
      Object.defineProperty(e.prototype, "assertCurrentVersion", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          if (!this.versionChecker(this.version))
            throw new Error("Concurrent modification exception");
        },
      }),
      e
    );
  })(),
  tp = (function () {
    function e() {
      var e = this;
      (Object.defineProperty(this, "store", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: new Map(),
      }),
        Object.defineProperty(this, "argsLength", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: -1,
        }),
        Object.defineProperty(this, "currentVersion", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: 0,
        }),
        Object.defineProperty(this, "checkVersion", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function (t) {
            return e.currentVersion === t;
          },
        }));
    }
    return (
      Object.defineProperty(e.prototype, "entry", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          if (-1 === this.argsLength) this.argsLength = e.length;
          else if (this.argsLength !== e.length)
            throw new Error(
              "DeepMap should be used with functions with a consistent length, expected: " +
                this.argsLength +
                ", got: " +
                e.length,
            );
          return (
            this.currentVersion >= Number.MAX_SAFE_INTEGER && (this.currentVersion = 0),
            this.currentVersion++,
            new ep(this.store, e, this.currentVersion, this.checkVersion)
          );
        },
      }),
      e
    );
  })(),
  np = function () {
    return (
      (np =
        Object.assign ||
        function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var u in (t = arguments[n]))
              Object.prototype.hasOwnProperty.call(t, u) && (e[u] = t[u]);
          return e;
        }),
      np.apply(this, arguments)
    );
  },
  rp = function () {
    for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
    var r = Array(e),
      u = 0;
    for (t = 0; t < n; t++)
      for (var o = arguments[t], i = 0, a = o.length; i < a; i++, u++) r[u] = o[i];
    return r;
  };
function up(e, t) {
  if ((void 0 === t && (t = !1), Hu(e))) throw new Error("computedFn shouldn't be used on actions");
  var n = !1,
    r = 0,
    u = "boolean" == typeof t ? { keepAlive: t } : t,
    o = new tp();
  return function () {
    for (var t, i = this, a = [], s = 0; s < arguments.length; s++) a[s] = arguments[s];
    var l,
      c = o.entry(a);
    if (c.exists()) return c.get().get();
    if (!u.keepAlive && !ru()) {
      !n &&
        (null !== (t = u.requiresReaction) && void 0 !== t ? t : vu().computedRequiresReaction) &&
        (console.warn(
          "Invoking a computedFn from outside a reactive context won't be memoized and is cleaned up immediately, unless keepAlive is set.",
        ),
        (n = !0));
      var f = e.apply(this, a);
      return (u.onCleanup && u.onCleanup.apply(u, rp([f], a)), f);
    }
    var d = jr(
      function () {
        return (l = e.apply(i, a));
      },
      np(np({}, u), { name: "computedFn(" + (u.name || e.name) + "#" + ++r + ")" }),
    );
    return (
      c.set(d),
      u.keepAlive ||
        Ju(d, function () {
          (o.entry(a).delete(), u.onCleanup && u.onCleanup.apply(u, rp([l], a)), (l = void 0));
        }),
      d.get()
    );
  };
}
var op = (e) => (t) => {
    e.forEach((e) =>
      ((e, t) => {
        e && ("function" == typeof e ? e(t) : (e.current = t));
      })(e, t),
    );
  },
  ip =
    ((0, le.forwardRef)(function (e, t) {
      const n = (0, le.useRef)(null);
      return (
        (0, le.useEffect)(() => {
          const e = n.current;
          if (null !== e)
            return Xe.onHitTest((t) => {
              const n = e.getBoundingClientRect();
              return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
            });
        }, []),
        (0, ka.jsx)("div", { ...e, ref: op([t, n]) })
      );
    }),
    class {
      items = [];
      add(e) {
        return (this.items.push([e, {}]), this);
      }
      addWithProps(e, t) {
        return (this.items.push([e, t]), this);
      }
      render(e) {
        return (0, ka.jsx)(ka.Fragment, {
          children: this.items.reduceRight(
            (e, [t, n], r) => (0, le.createElement)(t, { ...n, key: r }, e),
            e,
          ),
        });
      }
    });
async function ap(
  e,
  {
    root: t = document.getElementById("root"),
    withMedia: n = !0,
    fullScreen: r = !1,
    immediateLayout: u = !0,
  } = {},
) {
  !(function () {
    const e = (t = window.model, { depth: n = 16, convertArrays: r = !0 } = {}) => {
      if (n < 0)
        return (
          console.warn(
            "Depth limit has been reached.\n                You can change the limit with second argument.\n                Use _showModel(model, { depth = <number> }) for this. 16 is default.",
          ),
          "Depth limit has been reached"
        );
      if (null === t) return null;
      switch (typeof t) {
        case "number":
        case "string":
        case "boolean":
        case "bigint":
        case "undefined":
          return t;
        case "function":
          return "function";
        case "object": {
          const u = { depth: n - 1, convertArrays: r },
            o = t.constructor?.name ?? "UNKNOWN";
          switch (!0) {
            case o.includes("CoherentArrayProxy"):
              return [...t.values()].map((t) => e(u.convertArrays ? t.value : t, u));
            case "Dict" === o:
              return [...t.entries()].reduce((t, [n, r]) => ((t[n] = e(r, u)), t), {
                $$type: "Dict",
              });
            case "UNKNOWN" === o:
              return "UNKNOWN_TYPE";
            case o.includes("ViewModel"):
            default: {
              const n = {};
              for (const r in t) Object.prototype.hasOwnProperty.call(t, r) && (n[r] = e(t[r], u));
              return n;
            }
          }
        }
        default:
          return `Unknown: ${String(t)}`;
      }
    };
    ((window._showModel = e),
      (window._debugs = {
        subViews: function () {
          const t = {};
          for (const n of window.subViews.ids()) {
            const r = window.subViews.get(n);
            t[n] = {
              id: n,
              uid: r.uid,
              path: r.path,
              get model() {
                return e(r.model);
              },
            };
          }
          return t;
        },
        showModel: e,
        showModelById: (t) => e(window.subViews.get(t).model),
      }));
  })();
  const o = n ? Ta : le.Fragment,
    i = window?.engine?.whenReady ?? Promise.resolve();
  (u && engine.enableImmediateLayout(!0),
    await i,
    document.documentElement.setAttribute("lang", z.resolve("langCode")),
    ce.createRoot(t).render((0, ka.jsx)(o, { children: (0, ka.jsx)(Za, { children: e }) })),
    r &&
      (!(function (e) {
        function t() {
          const { top: t, right: n, bottom: r, left: u } = viewEnv.getExternalPaddingsRem();
          (e.style.setProperty("--external-padding-top", `${t}rem`),
            e.style.setProperty("--external-padding-right", `${n}rem`),
            e.style.setProperty("--external-padding-bottom", `${r}rem`),
            e.style.setProperty("--external-padding-left", `${u}rem`));
        }
        (t(), engine.on("self.onPaddingsUpdated", () => t()));
      })(t),
      bt()));
}
if (!le.useState) throw new Error("mobx-react-lite requires React with Hooks support");
if (!Jo) throw new Error("mobx-react-lite@3 requires mobx at least version 6 to be available");
function sp(e) {
  e();
}
function lp(e) {
  (e || (e = sp), uo({ reactionScheduler: e }));
}
var cp = function () {
  return !0;
};
function fp(e) {
  return io(e);
}
var dp = !1;
function pp(e) {
  dp = e;
}
function hp() {
  return dp;
}
var mp,
  gp,
  vp = (function () {
    function e(e) {
      var t = this;
      (Object.defineProperty(this, "finalize", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: e,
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
          value: function (e) {
            (void 0 === e && (e = 1e4), clearTimeout(t.sweepTimeout), (t.sweepTimeout = void 0));
            var n = Date.now();
            (t.registrations.forEach(function (r, u) {
              n - r.registeredAt >= e && (t.finalize(r.value), t.registrations.delete(u));
            }),
              t.registrations.size > 0 && t.scheduleSweep());
          },
        }),
        Object.defineProperty(this, "finalizeAllImmediately", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function () {
            t.sweep(0);
          },
        }));
    }
    return (
      Object.defineProperty(e.prototype, "register", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e, t, n) {
          (this.registrations.set(n, { value: t, registeredAt: Date.now() }), this.scheduleSweep());
        },
      }),
      Object.defineProperty(e.prototype, "unregister", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          this.registrations.delete(e);
        },
      }),
      Object.defineProperty(e.prototype, "scheduleSweep", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          void 0 === this.sweepTimeout && (this.sweepTimeout = setTimeout(this.sweep, 1e4));
        },
      }),
      e
    );
  })(),
  bp = new ("undefined" != typeof FinalizationRegistry ? FinalizationRegistry : vp)(function (e) {
    var t;
    (null === (t = e.reaction) || void 0 === t || t.dispose(), (e.reaction = null));
  }),
  yp = n((e) => {
    var t = ne();
    var n =
        "function" == typeof Object.is
          ? Object.is
          : function (e, t) {
              return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
            },
      r = t.useState,
      u = t.useEffect,
      o = t.useLayoutEffect,
      i = t.useDebugValue;
    function a(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var r = t();
        return !n(e, r);
      } catch (u) {
        return !0;
      }
    }
    var s =
      "undefined" == typeof window ||
      void 0 === window.document ||
      void 0 === window.document.createElement
        ? function (e, t) {
            return t();
          }
        : function (e, t) {
            var n = t(),
              s = r({ inst: { value: n, getSnapshot: t } }),
              l = s[0].inst,
              c = s[1];
            return (
              o(
                function () {
                  ((l.value = n), (l.getSnapshot = t), a(l) && c({ inst: l }));
                },
                [e, n, t],
              ),
              u(
                function () {
                  return (
                    a(l) && c({ inst: l }),
                    e(function () {
                      a(l) && c({ inst: l });
                    })
                  );
                },
                [e],
              ),
              i(n),
              n
            );
          };
    e.useSyncExternalStore = void 0 !== t.useSyncExternalStore ? t.useSyncExternalStore : s;
  }),
  wp = n((e, t) => {
    t.exports = yp();
  })();
function _p(e) {
  e.reaction = new Su("observer".concat(e.name), function () {
    var t;
    ((e.stateVersion = Symbol()), null === (t = e.onStoreChange) || void 0 === t || t.call(e));
  });
}
function Ep(e, t) {
  if ((void 0 === t && (t = "observed"), hp())) return e();
  var n = le.useRef(null);
  if (!n.current) {
    var r = {
      reaction: null,
      onStoreChange: null,
      stateVersion: Symbol(),
      name: t,
      subscribe: function (e) {
        return (
          bp.unregister(r),
          (r.onStoreChange = e),
          r.reaction || (_p(r), (r.stateVersion = Symbol())),
          function () {
            var e;
            ((r.onStoreChange = null),
              null === (e = r.reaction) || void 0 === e || e.dispose(),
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
  var u,
    o,
    i = n.current;
  if (
    (i.reaction || (_p(i), bp.register(n, i, i)),
    le.useDebugValue(i.reaction, fp),
    (0, wp.useSyncExternalStore)(i.subscribe, i.getSnapshot, i.getSnapshot),
    i.reaction.track(function () {
      try {
        u = e();
      } catch (t) {
        o = t;
      }
    }),
    o)
  )
    throw o;
  return u;
}
var Ap = "function" == typeof Symbol && Symbol.for,
  Cp =
    null !==
      (gp =
        null === (mp = Object.getOwnPropertyDescriptor(function () {}, "name")) || void 0 === mp
          ? void 0
          : mp.configurable) &&
    void 0 !== gp &&
    gp,
  Fp = Ap
    ? Symbol.for("react.forward_ref")
    : "function" == typeof le.forwardRef &&
      (0, le.forwardRef)(function (e) {
        return null;
      }).$$typeof,
  Sp = Ap
    ? Symbol.for("react.memo")
    : "function" == typeof le.memo &&
      (0, le.memo)(function (e) {
        return null;
      }).$$typeof;
function kp(e, t) {
  var n;
  if (Sp && e.$$typeof === Sp)
    throw new Error(
      "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
    );
  if (hp()) return e;
  var r = null !== (n = null == t ? void 0 : t.forwardRef) && void 0 !== n && n,
    u = e,
    o = e.displayName || e.name;
  if (Fp && e.$$typeof === Fp && ((r = !0), "function" != typeof (u = e.render)))
    throw new Error("[mobx-react-lite] `render` property of ForwardRef was not a function");
  var i = function (e, t) {
    return Ep(function () {
      return u(e, t);
    }, o);
  };
  return (
    (i.displayName = e.displayName),
    Cp && Object.defineProperty(i, "name", { value: e.name, writable: !0, configurable: !0 }),
    e.contextTypes && (i.contextTypes = e.contextTypes),
    r && (i = (0, le.forwardRef)(i)),
    (function (e, t) {
      Object.keys(e).forEach(function (n) {
        Dp[n] || Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
      });
    })(e, (i = (0, le.memo)(i))),
    i
  );
}
var Dp = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
function xp(e) {
  var t = e.children,
    n = e.render;
  t &&
    n &&
    console.error("MobX Observer: Do not use children and render in the same time in `Observer`");
  var r = t || n;
  return "function" != typeof r ? null : Ep(r);
}
function Bp(e, t) {
  return (0, le.useState)(function () {
    return Pr(e(), t, { autoBind: !0 });
  })[0];
}
function Op(e) {
  var t = (0, le.useState)(function () {
    return Pr(e, {}, { deep: !1 });
  })[0];
  return (
    Vu(function () {
      Object.assign(t, e);
    }),
    t
  );
}
function Pp(e, t) {
  var n = t && Op(t);
  return (0, le.useState)(function () {
    return Pr(e(n), void 0, { autoBind: !0 });
  })[0];
}
xp.displayName = "Observer";
var Tp,
  Np = e({
    Observer: () => xp,
    _observerFinalizationRegistry: () => bp,
    clearTimers: () => Rp,
    enableStaticRendering: () => pp,
    isObserverBatched: () => cp,
    isUsingStaticRendering: () => hp,
    observer: () => kp,
    observerBatching: () => lp,
    useAsObservableSource: () => Op,
    useLocalObservable: () => Bp,
    useLocalStore: () => Pp,
    useObserver: () => jp,
    useStaticRendering: () => Mp,
  });
lp(kf.unstable_batchedUpdates);
var Rp = null !== (Tp = bp.finalizeAllImmediately) && void 0 !== Tp ? Tp : function () {};
function jp(e, t) {
  return (void 0 === t && (t = "observed"), Ep(e, t));
}
function Mp(e) {
  pp(e);
}
var Lp = { primary: "primary", secondary: "secondary", custom: "custom" },
  zp = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" },
  Up = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e),
  Ip = de,
  Wp = (e, t) => (n) => {
    var r;
    if (null == (null == t ? void 0 : t.variants))
      return Ip(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
    const { variants: u, defaultVariants: o } = t,
      i = Object.keys(u).map((e) => {
        const t = null == n ? void 0 : n[e],
          r = null == o ? void 0 : o[e];
        if (null === t) return null;
        const i = Up(t) || Up(r);
        return u[e][i];
      }),
      a =
        n &&
        Object.entries(n).reduce((e, t) => {
          let [n, r] = t;
          return (void 0 === r || (e[n] = r), e);
        }, {});
    return Ip(
      e,
      i,
      null == t || null === (r = t.compoundVariants) || void 0 === r
        ? void 0
        : r.reduce((e, t) => {
            let { class: n, className: r, ...u } = t;
            return Object.entries(u).every((e) => {
              let [t, n] = e;
              return Array.isArray(n) ? n.includes({ ...o, ...a }[t]) : { ...o, ...a }[t] === n;
            })
              ? [...e, n, r]
              : e;
          }, []),
      null == n ? void 0 : n.class,
      null == n ? void 0 : n.className,
    );
  };
function $p(e, t, n) {
  const r = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    u = r ? Object.keys(r) : [];
  if ("object" == typeof t) {
    const n = t,
      r = Wp(n.className, n.cva),
      o = n.element,
      i = (0, le.forwardRef)(function (e, t) {
        return (0, le.createElement)(o, {
          ...("function" == typeof o ? e : Vp(u, e)),
          ref: t,
          className: r(e),
        });
      });
    return ((i.displayName = e), n.cva && (i.cva = n.cva), i);
  }
  const o = Wp(t, n),
    i = (0, le.forwardRef)(function (t, n) {
      return (0, ka.jsx)("div", { "data-name": e, ...Vp(u, t), ref: n, className: o(t) });
    });
  return ((i.displayName = e), n && (i.cva = n), i);
}
function Vp(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const r of e) delete n[r];
  return n;
}
var Hp = $p("Button", { element: "button", className: "HeadlessButton_df8536fc" }),
  qp = (0, le.forwardRef)(function (
    {
      children: e,
      onClick: t,
      onMouseEnter: n,
      soundTarget: r,
      disabled: u = !1,
      silent: o = !1,
      ...i
    },
    a,
  ) {
    const s = nd();
    return (0, ka.jsx)(Hp, {
      ...i,
      ref: a,
      onMouseEnter: function (e) {
        (u || o || s.play("mouse-enter", { target: r || "Button", original: e }), n?.(e));
      },
      onClick: function (e) {
        u || (o || s.play("click", { target: r || "Button", original: e }), t?.(e));
      },
      children: e,
    });
  }),
  Qp = {
    background: "Button_background_98ebcfb8",
    border: "Button_border_7e6390d7",
    overlay: "Button_overlay_174632c8",
    base: "Button_70871946",
    base__enabled: "Button_base__enabled_96634d40",
    base__disabled: "Button_base__disabled_b713e04a",
    "base__size-extraSmall": "Button_base__size-extraSmall_d0cdb5ed",
    "base__size-small": "Button_base__size-small_fc7095a4",
    "base__size-medium": "Button_base__size-medium_814d61f0",
    "base__size-large": "Button_base__size-large_83da852e",
    "base__theme-primary": "Button_base__theme-primary_8ba55469",
    "base__theme-secondary": "Button_base__theme-secondary_3fa4afc",
    content: "Button_content_298de63f",
    content__fontAligned: "Button_content__fontAligned_66115778",
    fadeIn: "Button_fadeIn_6bcdc8c",
  },
  Gp = (0, le.forwardRef)(function (
    {
      children: e,
      size: t = zp.large,
      theme: n = Lp.primary,
      disabled: r = !1,
      silent: u = !1,
      autoAlignContent: o = !0,
      classNames: i,
      className: a,
      ...s
    },
    l,
  ) {
    return (0, ka.jsxs)(qp, {
      ...s,
      ref: l,
      silent: u,
      disabled: r,
      className: de(
        Qp.base,
        Qp[`base__size-${t}`],
        Qp[`base__theme-${n}`],
        r ? Qp.base__disabled : Qp.base__enabled,
        a,
        i?.base,
      ),
      onClick: function (e) {
        r || s.onClick?.(e);
      },
      children: [
        (0, ka.jsx)("div", { className: de(Qp.background, i?.background) }),
        (0, ka.jsx)("div", { className: de(Qp.border, i?.border) }),
        (0, ka.jsx)("div", { className: de(Qp.overlay, i?.overlay) }),
        (0, ka.jsx)("div", {
          className: de(Qp.content, o && Qp.content__fontAligned, i?.content),
          children: e,
        }),
      ],
    });
  });
((Gp.themes = Lp), (Gp.sizes = zp));
var Kp = n((e, t) => {
    !(function () {
      var e = {}.hasOwnProperty;
      function n() {
        for (var e = "", t = 0; t < arguments.length; t++) {
          var n = arguments[t];
          n && (e = u(e, r(n)));
        }
        return e;
      }
      function r(t) {
        if ("string" == typeof t || "number" == typeof t) return t;
        if ("object" != typeof t) return "";
        if (Array.isArray(t)) return n.apply(null, t);
        if (
          t.toString !== Object.prototype.toString &&
          !t.toString.toString().includes("[native code]")
        )
          return t.toString();
        var r = "";
        for (var o in t) e.call(t, o) && t[o] && (r = u(r, o));
        return r;
      }
      function u(e, t) {
        return t ? (e ? e + " " + t : e + t) : e;
      }
      void 0 !== t && t.exports
        ? ((n.default = n), (t.exports = n))
        : "function" == typeof define && "object" == typeof define.amd && define.amd
          ? define("classnames", [], function () {
              return n;
            })
          : (window.classNames = n);
    })();
  }),
  Xp = t(Kp()),
  Yp = {
    base: "CloseButton_7488a1b8",
    base__medium: "CloseButton_base__medium_97d04067",
    base__small: "CloseButton_base__small_c1b29bae",
    base__extraSmall: "CloseButton_base__extraSmall_f52764c1",
    base__x96x96: "CloseButton_base__x96x96_8157b84d",
    base__x32x32: "CloseButton_base__x32x32_6466ea31",
    fadeIn: "CloseButton_fadeIn_987cb365",
  },
  Zp = { medium: "medium", small: "small", extraSmall: "extraSmall" },
  Jp = { [Zp.medium]: "x96x96", [Zp.small]: Zp.medium, [Zp.extraSmall]: "x32x32" };
function eh({
  size: e = Zp.medium,
  hoverSound: t = Qe.highlight,
  clickSound: n = Qe.click,
  className: r,
  onHover: u,
  onClose: o,
}) {
  const i = Ma(Yp[`base__${e}`], Yp[`base__${Jp[e]}`]);
  return (0, ka.jsx)("div", {
    className: (0, Xp.default)(Yp.base, i, r),
    onMouseEnter: () => {
      (Ge.sound(t), u?.());
    },
    onClick: () => {
      (Ge.sound(n), o());
    },
  });
}
eh.size = Zp;
var th = (function (e) {
    return (
      (e.Items = "items"),
      (e.Equipment = "equipment"),
      (e.Xp = "xp"),
      (e.XpFactor = "xpFactor"),
      (e.Blueprints = "blueprints"),
      (e.BlueprintsAny = "blueprintsAny"),
      (e.Goodies = "goodies"),
      (e.Berths = "berths"),
      (e.Slots = "slots"),
      (e.Tokens = "tokens"),
      (e.CrewSkins = "crewSkins"),
      (e.CrewBooks = "crewBooks"),
      (e.Customizations = "customizations"),
      (e.CreditsFactor = "creditsFactor"),
      (e.Tankman = "tankman"),
      (e.Tankwoman = "tankwoman"),
      (e.TankmenXp = "tankmenXP"),
      (e.TankmenXpFactor = "tankmenXPFactor"),
      (e.FreeXpFactor = "freeXPFactor"),
      (e.BattleToken = "battleToken"),
      (e.PremiumUniversal = "premium_universal"),
      (e.Gold = "gold"),
      (e.Credits = "credits"),
      (e.Crystal = "crystal"),
      (e.FreeXp = "freeXP"),
      (e.Premium = "premium"),
      (e.PremiumPlus = "premium_plus"),
      (e.BattlePassPoints = "battlePassPoints"),
      (e.BattlePassSelectToken = "battlePassSelectToken"),
      (e.StyleProgressToken = "styleProgressToken"),
      (e.TmanToken = "tmanToken"),
      (e.NaturalCover = "naturalCover"),
      (e.BpCoin = "bpcoin"),
      (e.BattlaPassFinalAchievement = "dossier_achievement"),
      (e.BattleBadge = "dossier_badge"),
      (e.BonusX5 = "battle_bonus_x5"),
      (e.CrewBonusX3 = "crew_bonus_x3"),
      (e.Vehicles = "vehicles"),
      (e.EpicSelectToken = "epicSelectToken"),
      (e.Comp7TokenWeeklyReward = "comp7TokenWeeklyReward"),
      (e.DeluxeGift = "deluxe_gift"),
      (e.BattleBoosterGift = "battleBooster_gift"),
      (e.OptionalDevice = "optionalDevice"),
      (e.EquipCoin = "equipCoin"),
      (e.LootBox = "lootBox"),
      (e.BrCoin = "brcoin"),
      (e.Pet = "pet"),
      e
    );
  })({}),
  nh = (function (e) {
    return (
      (e.Big = "big"),
      (e.Small = "small"),
      (e.Mini = "mini"),
      (e.S600x450 = "s600x450"),
      (e.S400x300 = "s400x300"),
      (e.S296x222 = "s296x222"),
      (e.S232x174 = "s232x174"),
      (e.S180x135 = "s180x135"),
      (e.S128x100 = "s128x100"),
      (e.S80x80 = "s80x80"),
      (e.S64x64 = "s64x64"),
      (e.S48x48 = "s48x48"),
      (e.S24x24 = "s24x24"),
      (e.S300x300 = "s300x300"),
      (e.S450x450 = "s450x450"),
      e
    );
  })({}),
  rh = (function (e) {
    return (
      (e.MULTI = "multi"),
      (e.CURRENCY = "currency"),
      (e.PREMIUM_PLUS = "premium_plus"),
      (e.NUMBER = "number"),
      (e.STRING = "string"),
      e
    );
  })({}),
  uh = (0, le.createContext)(void 0);
function oh() {
  const e = (0, le.useContext)(uh);
  if (!e)
    throw new Error("useHorizontalScroll must be used within a Scroll.Horizontal.Base component");
  return e;
}
var ih = (function (e) {
    return ((e[(e.Next = -1)] = "Next"), (e[(e.Prev = 1)] = "Prev"), e);
  })({}),
  ah = {
    step: { type: "proportional", factor: 4, clampedArrowStepTimeout: 100 },
    animationConfig: { tension: 170, friction: 26 },
  },
  sh = ({
    getContainerSize: e,
    getBounds: t,
    setScrollPosition: n,
    getDirection: r,
    getWrapperSize: u,
    triggerMouseMoveOnUpdate: o = !1,
  }) => {
    const i = (e, n) => {
      const [r, u] = t(e);
      return St(r, u, n);
    };
    return (a = {}) => {
      const { settings: s = ah } = a,
        [l, c] = (0, le.useState)(!1),
        f = (0, le.useRef)(null),
        d = (0, le.useRef)(null),
        p = (0, le.useRef)({ wrapper: 0, container: 0 }),
        h = Ha(),
        m = Wf(
          () => {
            viewEnv.forceTriggerMouseMove();
          },
          [],
          150,
        ),
        [g, v] = wf(() => ({
          scrollPosition: 0,
          onChange: (e) => {
            const t = f.current;
            t && (n(t, e), h.trigger("change", e));
          },
          onRest: (e) => h.trigger("rest", e),
          onStart: (e) => h.trigger("start", e),
          onPause: (e) => h.trigger("pause", e),
        })),
        b = (0, le.useCallback)(
          (e, t, n) => {
            const r = g.scrollPosition.get(),
              u = (g.scrollPosition.goal ?? 0) - r;
            return i(e, t * n + u + r);
          },
          [g.scrollPosition],
        ),
        y = (0, le.useCallback)(
          function (e, { immediate: t = !1, reset: n = !0 } = {}) {
            const r = f.current;
            if (!r) return;
            const u = i(r, e);
            g.scrollPosition.goal !== u &&
              v.start({
                scrollPosition: u,
                immediate: t,
                reset: n,
                config: s.animationConfig,
                from: { scrollPosition: i(r, g.scrollPosition.get()) },
                onChange: () => {
                  o && m();
                },
              });
          },
          [g.scrollPosition, v, s.animationConfig, m],
        ),
        w = (0, le.useCallback)(
          function (e) {
            const t = f.current,
              n = d.current;
            t &&
              n &&
              y(
                b(
                  t,
                  e,
                  ((e, t) => {
                    switch (t.type) {
                      case "proportional":
                        return u(e) / t.factor;
                      case "fixed":
                        return t.value;
                    }
                  })(n, s.step),
                ),
              );
          },
          [y, b, s.step],
        ),
        _ = (0, le.useCallback)(
          function (e) {
            l ||
              (0 !== e.deltaY && w(r(e)),
              f.current && h.trigger("mouseWheel", e, g.scrollPosition, t(f.current)));
          },
          [g.scrollPosition, w, h, l],
        ),
        E = (0, le.useCallback)(
          function () {
            const e = f.current;
            e && (y(i(e, g.scrollPosition.goal), { immediate: !0 }), h.trigger("resizeHandled"));
          },
          [y, g.scrollPosition.goal, h],
        );
      Va(d, (e) => {
        const t = e.target;
        if (!(t instanceof HTMLElement)) return;
        const n = u(t);
        p.current.wrapper !== n && E();
      });
      const A = $a(function () {
          const t = f.current;
          if (!t) return;
          const n = e(t),
            r = d.current ? u(d.current) : 0;
          if (p.current.container !== n || p.current.wrapper !== r) {
            const e = i(t, g.scrollPosition.goal);
            (e !== g.scrollPosition.goal && y(e, { immediate: !0 }),
              (p.current.container = n),
              (p.current.wrapper = r),
              h.trigger("recalculateContent"));
          }
        }),
        C = If();
      return (
        (0, le.useEffect)(() => jt(window, "resize", () => C.run(E)), [E, C]),
        (0, le.useMemo)(
          () => ({
            getWrapperSize: () => (d.current ? u(d.current) : void 0),
            getContainerSize: () => (f.current ? e(f.current) : void 0),
            getBounds: () =>
              f.current
                ? t(f.current)
                : (console.warn("getBounds: contentRef.current is null"), [0, 0]),
            stepTimeout: s.step.clampedArrowStepTimeout,
            settings: s,
            clampPosition: i,
            handleMouseWheel: _,
            applyScroll: y,
            applyStepTo: w,
            contentRef: f,
            wrapperRef: d,
            scrollPosition: v,
            animationScroll: g,
            recalculateContent: A,
            disabled: l,
            setDisabled: c,
            events: { on: h.on, off: h.off },
          }),
          [s, _, y, w, v, g, A, l, c, h.on, h.off],
        )
      );
    };
  },
  lh = {
    getBounds: (e) => [0, Math.max(0, e.offsetWidth - (e.parentElement?.offsetWidth ?? 0))],
    getContainerSize: (e) => e.offsetWidth,
    getWrapperSize: (e) => e.offsetWidth,
    setScrollPosition: (e, t) => {
      e.style.transform = `translateX(-${0 | (t.value.scrollPosition ?? 0)}px)`;
    },
    getDirection: (e) => (e.deltaY > 1 ? ih.Next : ih.Prev),
    triggerMouseMoveOnUpdate: !0,
  },
  ch = (sh(lh), [2, 2]);
var fh = { horizontal: "horizontal", vertical: "vertical" },
  dh = {
    background: "Thumb_background_7f3dd6ac",
    border: "Thumb_border_5749138b",
    innerBorder: "Thumb_innerBorder_42bafd18",
    icon: "Thumb_icon_dca8bf26",
    base: "Thumb_6ff3e706",
    base__vertical: "Thumb_base__vertical_55a67c91",
    base__horizontal: "Thumb_base__horizontal_27ca7ace",
    base__active: "Thumb_base__active_830942bb",
    fadeIn: "Thumb_fadeIn_830942bb",
  },
  ph = "forwardDisabled",
  hh = "backwardDisabled";
function mh(e) {
  const t = (0, le.useRef)(null),
    [n, r] = (0, le.useState)(!1),
    u = $a(function () {
      const n = t.current,
        r = e.trackRef.current,
        u = e.api.getWrapperSize(),
        o = e.api.getContainerSize();
      if (!(u && o && n && r)) return;
      const i = Math.min(1, u / o),
        a = "horizontal" === e.direction ? "width" : "height";
      return ((n.style[a] = `${e.calculateSize(r, i)}px`), (n.style.display = "flex"), i);
    }),
    [o, i] = wf(() => ({
      from: { ...e.styles.closed, "--bouncingCorrection": "0px" },
      easings: pe.easeInCubic,
      config: { duration: 200 },
    }));
  (0, le.useEffect)(() => {
    n || e.dragging
      ? i.start({
          to: e.styles.opened,
          onRest() {
            t.current?.classList.add(dh.base__active);
          },
        })
      : i.start({
          to: e.styles.closed,
          delay: 500,
          onRest() {
            t.current?.classList.remove(dh.base__active);
          },
        });
  }, [n, e.dragging, e.styles.closed, e.styles.opened, i]);
  const a = $a(function () {
      const n = e.trackRef.current,
        r = t.current,
        u = e.railBeforeRef.current,
        o = e.railAfterRef.current,
        a = e.api.getWrapperSize(),
        s = e.api.getContainerSize();
      if (!(a && n && r && u && o && s)) return;
      const l = e.api.animationScroll.scrollPosition.get(),
        c = Math.min(1, a / s),
        f = s !== a ? St(0, 1, l / (s - a)) : 0,
        d = e.calculateSize(n, c),
        p = (("horizontal" === e.direction ? n.offsetWidth : n.offsetHeight) - d) * f || 0,
        h = Math.round(2 * (2 * f - 1));
      (r.style.setProperty("--thumbOffset", `${p}px`),
        e.onUpdate?.({ thumbSize: d, thumbOffset: p, newBouncingCorrection: h }));
      const m = 0 === p || e.isBoundThumb(p) ? 0 : h;
      return (
        i.start({
          to: { "--bouncingCorrection": `${m}px` },
          ...(0 === m ? { delay: 100, config: { duration: 100 } } : { immediate: !0 }),
        }),
        p
      );
    }),
    s = If(),
    l = $a(function () {
      u();
      const t = a();
      "number" == typeof t &&
        (function (e, t) {
          if (!e.trackRef.current || !e.thumbRef.current) return;
          const n = e.trackRef.current.parentNode;
          if (n instanceof HTMLElement) {
            if (0 === t) return (n.classList.add(hh), void n.classList.remove(ph));
            if (e.isBoundThumb(t)) return (n.classList.remove(hh), void n.classList.add(ph));
            (n.classList.remove(hh), n.classList.remove(ph));
          }
        })(e, t);
    });
  (0, le.useEffect)(() => s.run(l));
  const { api: c } = e;
  return (
    (0, le.useEffect)(() => {
      function e() {
        s.run(l);
      }
      return (
        c.events.on("recalculateContent", e),
        c.events.on("rest", l),
        c.events.on("change", l),
        c.events.on("resizeHandled", e),
        () => {
          (c.events.off("recalculateContent", e),
            c.events.off("rest", l),
            c.events.off("change", l),
            c.events.off("resizeHandled", e));
        }
      );
    }, [c, s, l]),
    (0, ka.jsxs)(Uf.div, {
      ref: op([t, e.thumbRef]),
      className: de(dh.base, dh[`base__${e.direction}`], e.className),
      style: o,
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(!1),
      children: [
        (0, ka.jsx)("div", { className: dh.background }),
        (0, ka.jsx)("div", { className: dh.border }),
        (0, ka.jsx)("div", { className: dh.innerBorder }),
        (0, ka.jsx)("div", { className: dh.icon }),
      ],
    })
  );
}
var gh = { pending: !1, offset: 0 };
function vh(e, t, n, r, u) {
  const [o, i] = (0, le.useState)(gh),
    a = $a(t),
    s = (0, le.useCallback)(
      (t) => {
        (i(t),
          e.current && a({ type: t.pending ? "dragStart" : "dragEnd", dragElement: e.current }));
      },
      [a, e],
    );
  return (
    (0, le.useEffect)(() => {
      if (!o.pending) return;
      const t = $e.move(function ([t]) {
          const i = n.contentRef.current;
          if (!i) return;
          const s = r.current,
            l = e.current;
          if (!i || !s || !l) return;
          const c = u(t, o, { parent: s, thumb: l }),
            f = c * (n.getContainerSize() ?? 0);
          (n.scrollPosition.start({
            scrollPosition: n.clampPosition(i, f),
            reset: !0,
            immediate: !0,
            from: { scrollPosition: n.animationScroll.scrollPosition.get() },
          }),
            a({ type: "dragging", dragElement: l, elementOffset: c, contentOffset: f }));
        }),
        i = $e.up(() => {
          s(gh);
        });
      return () => {
        (t(), i());
      };
    }, [n, o.offset, o.pending, a, s, e, r, o, u]),
    s
  );
}
var bh = "scroll-active";
function yh({ api: e, baseRef: t }) {
  const n = If(),
    r = $a(function () {
      const n = e.getWrapperSize(),
        r = e.getContainerSize();
      null !== t.current &&
        void 0 !== r &&
        void 0 !== n &&
        (1 === Math.min(1, n / r || 1)
          ? t.current.classList.remove(bh)
          : t.current.classList.add(bh));
    });
  ((0, le.useEffect)(() => n.run(r)),
    (0, le.useEffect)(() => {
      function t() {
        n.run(r);
      }
      return (
        e.events.on("recalculateContent", t),
        e.events.on("resizeHandled", t),
        () => {
          (e.events.off("recalculateContent", t), e.events.off("resizeHandled", t));
        }
      );
    }, [e, n, r]));
}
function wh(e, t) {
  const n = e.getBoundingClientRect(),
    r = t === fh.horizontal ? n.x : n.y;
  return { start: r, end: t === fh.horizontal ? r + n.width : r + n.height };
}
function _h(e, t, n, r, u, o, i) {
  const a = nd(),
    [s, l] = (function (e, t, n = []) {
      const r = (0, le.useRef)(0),
        u = (0, le.useCallback)(() => {
          (window.clearInterval(r.current), (r.current = 0));
        }, n || []);
      return (
        (0, le.useEffect)(() => u, [u]),
        [
          (0, le.useCallback)(
            (n) => {
              (0 !== r.current && u(),
                (r.current = window.setInterval(() => e(n, !0), t)),
                e(n, !1));
            },
            (n ?? []).concat([t]),
          ),
          u,
        ]
      );
    })((e) => u.applyStepTo(e), u.stepTimeout || 100, [u]);
  (0, le.useEffect)(
    () => (
      document.addEventListener("mouseup", l, !0),
      () => document.removeEventListener("mouseup", l, !0)
    ),
    [l],
  );
  const c = (0, le.useCallback)(
      (e) => {
        e.target.classList.contains("disable") ||
          (a.play("click", { target: "Scroll:Back", original: e }), s(ih.Next));
      },
      [s, a],
    ),
    f = (0, le.useCallback)(
      (e) => {
        e.target.classList.contains("disable") ||
          (a.play("click", { target: "Scroll:Forward", original: e }), s(ih.Prev));
      },
      [s, a],
    ),
    d = (0, le.useCallback)(
      (s) => {
        const l = e.current,
          d = t.current,
          p = n.current,
          h = r.current;
        if (!(l && d && p && h && 0 === s.button)) return;
        const m = (function (e, t, n, r, u, o) {
            return {
              occurredEvent: o === fh.horizontal ? e.screenX : e.screenY,
              bar: wh(t, o),
              thumb: wh(n, o),
              backButton: wh(r, o),
              forwardButton: wh(u, o),
            };
          })(s, l, d, p, h, i),
          g = m.thumb.start <= m.occurredEvent && m.occurredEvent <= m.thumb.end,
          v =
            (m.backButton.start <= m.occurredEvent && m.occurredEvent <= m.backButton.end) ||
            (m.forwardButton.start <= m.occurredEvent && m.occurredEvent <= m.forwardButton.end);
        if (g) o({ pending: !0, offset: m.occurredEvent - m.thumb.start });
        else if (v) ((m.occurredEvent > m.thumb.start ? ih.Prev : ih.Next) === ih.Next ? c : f)(s);
        else {
          const e = m.occurredEvent - m.bar.start,
            t = m.thumb.end - m.thumb.start,
            n = m.bar.end - m.bar.start,
            r = u.getContainerSize();
          if ("number" != typeof r || Number.isNaN(r))
            return console.error("Incorrect container size");
          const o = ((e - t / 2) / n) * r;
          u.applyScroll(o);
        }
        a.play("click", { target: "Scroll:" + (g ? "thumb" : v ? "button" : ""), original: s });
      },
      [e, t, n, r, a, i, o, c, f, u],
    ),
    p = (0, le.useCallback)(
      (e) => {
        e.target.classList.contains("disable") ||
          a.play("mouse-enter", { target: "Scroll:Bar", original: e });
      },
      [a],
    );
  return (0, le.useMemo)(
    () => ({
      handleMouseBackDown: c,
      handleMouseEnter: p,
      handleMouseDownTrack: d,
      handleMouseForwardDown: f,
      handleMouseForwardUp: l,
      handleMouseBackUp: l,
    }),
    [c, p, d, f, l],
  );
}
var Eh = "HorizontalBar_rail_37858d8f",
  Ah = "HorizontalBar_4df27ac3",
  Ch = "HorizontalBar_track_649dc296",
  Fh = "HorizontalBar_rail__left_1a906b4e",
  Sh = "HorizontalBar_rail__right_cd24364e",
  kh = "HorizontalBar_button__right_e8f0aa2d",
  Dh = "HorizontalBar_button__left_da330e13",
  xh = "HorizontalBar_button_cbabd91",
  Bh = { closed: { height: "3rem", top: "4rem" }, opened: { height: "11rem", top: "0rem" } },
  Oh = (e, t) => Math.max(mt(13), e.offsetWidth * t),
  Ph = (0, le.memo)(function ({ classNames: e = {}, onDrag: t = Ot }) {
    const n = (0, le.useRef)(null),
      r = (0, le.useRef)(null),
      u = (0, le.useRef)(null),
      o = (0, le.useRef)(null),
      i = (0, le.useRef)(null),
      a = (0, le.useRef)(null),
      s = (0, le.useRef)(null),
      [l, c] = (0, le.useState)(!1),
      { api: f } = oh();
    yh({ baseRef: n, api: f });
    const d = $a(
        (e, t, { parent: n }) =>
          (e.screenX - t.offset - n.getBoundingClientRect().x) / n.offsetWidth,
      ),
      p = $a((e) => e - (o.current.offsetWidth - i.current.offsetWidth) >= -0.5),
      h = vh(
        i,
        (0, le.useCallback)(
          (e) => ("dragStart" === e.type ? c(!0) : "dragEnd" === e.type && c(!1), t(e)),
          [t],
        ),
        f,
        o,
        d,
      ),
      m = $a(({ thumbSize: e, thumbOffset: t, newBouncingCorrection: n }) => {
        const r = o.current,
          u = a.current,
          i = s.current;
        if (!r || !u || !i) return;
        const l = mt(5);
        ((u.style.width = `${t - l + n}px`),
          (i.style.width = r.offsetWidth - e - t - l - n + "px"));
      }),
      { handleMouseEnter: g, handleMouseDownTrack: v } = _h(n, i, u, r, f, h, fh.horizontal);
    return (0, ka.jsxs)("div", {
      className: de(Ah, e.base),
      ref: n,
      onWheel: f.handleMouseWheel,
      onMouseDown: v,
      onMouseEnter: g,
      children: [
        (0, ka.jsx)("div", { ref: r, className: de(xh, Dh, e.leftButton) }),
        (0, ka.jsxs)("div", {
          ref: o,
          className: de(Ch, e.track),
          children: [
            (0, ka.jsx)("div", { ref: a, className: de(Eh, Fh, e.leftRail) }),
            (0, ka.jsx)(mh, {
              dragging: l,
              api: f,
              calculateOffset: d,
              calculateSize: Oh,
              direction: "horizontal",
              isBoundThumb: p,
              railAfterRef: a,
              railBeforeRef: s,
              styles: Bh,
              onUpdate: m,
              thumbRef: i,
              trackRef: o,
            }),
            (0, ka.jsx)("div", { ref: s, className: de(Eh, Sh, e.rightRail) }),
          ],
        }),
        (0, ka.jsx)("div", { ref: u, className: de(xh, kh, e.rightButton) }),
      ],
    });
  }),
  Th = {
    base: "HorizontalScroll_5b201d2b",
    wrapper: "HorizontalScroll_wrapper_2fb60496",
    wrapper__left: "HorizontalScroll_wrapper__left_adacfff",
    wrapper__right: "HorizontalScroll_wrapper__right_a6825027",
    wrapper__both: "HorizontalScroll_wrapper__both_7917ea88",
    defaultScrollArea: "HorizontalScroll_defaultScrollArea_a5c0f45",
    fadeIn: "HorizontalScroll_fadeIn_176a4720",
  };
function Nh({ className: e, classNames: t, children: n }) {
  const { api: r } = oh();
  return (0, ka.jsx)("div", {
    className: de(Th.base, e),
    children: (0, ka.jsx)("div", {
      className: de(Th.wrapper, t?.wrapper),
      onWheel: r.handleMouseWheel,
      ref: r.wrapperRef,
      children: (0, ka.jsx)("div", {
        className: de(Th.content, t?.content),
        ref: r.contentRef,
        children: n,
      }),
    }),
  });
}
((Nh.Bar = Ph),
  (Nh.Default = ({
    children: e,
    className: t,
    barClassNames: n,
    areaClassName: r,
    classNames: u,
    scrollClassName: o,
    onDrag: i,
  }) => {
    const { api: a } = oh(),
      s = (0, le.useMemo)(() => {
        const e = n || {};
        return { ...e, base: de(Th.base, e.base) };
      }, [n]);
    return (0, ka.jsxs)("div", {
      className: de(Th.defaultScroll, t),
      onWheel: a.handleMouseWheel,
      children: [
        (0, ka.jsx)("div", {
          className: de(Th.defaultScrollArea, r),
          children: (0, ka.jsx)(Nh, { className: o, classNames: u, children: e }),
        }),
        (0, ka.jsx)(Ph, { onDrag: i, classNames: s }),
      ],
    });
  }));
var Rh = "horizontal",
  jh = "vertical";
function Mh(e, t) {
  switch (t) {
    case Rh:
      return e.screenX;
    case jh:
      return e.screenY;
    default:
      ra(!1, `Such drag direction ${t} is not supported`);
  }
}
var Lh = { type: "idle" };
function zh(e, t, n, r) {
  const {
      contentRef: u,
      wrapperRef: o,
      scrollPosition: i,
      clampPosition: a,
      animationScroll: s,
      events: l,
      disabled: c,
    } = e,
    [f, d] = (0, le.useState)(Lh),
    [p, h] = (0, le.useState)(0),
    { gapBeforeStart: m } = r ?? {},
    g = If(),
    v = $a(() => {
      g.run(() => {
        const t = e.contentRef.current,
          n = e.getWrapperSize(),
          r = e.getContainerSize();
        t &&
          n &&
          r &&
          !c &&
          (t.style.cursor = r <= n ? "auto" : "dragging" === f.type ? "move" : "grab");
      });
    });
  var b, y;
  return (
    (0, le.useEffect)(() => {
      v();
    }, [f.type, v]),
    (b = () => {
      v();
    }),
    (y = [v]),
    (0, le.useEffect)(
      () => (window.addEventListener("resize", b), () => window.removeEventListener("resize", b)),
      y,
    ),
    (0, le.useEffect)(() => {
      if ("pending" !== f.type) return;
      const e = u.current,
        n = o.current;
      if (null === e || null === n) return;
      const r = $e.move(([e]) => {
          const n = Mh(e, t);
          (void 0 === m || Math.abs(p - n) > m) &&
            d({
              type: "dragging",
              positionFrom: n,
              previousScrollPosition: s.scrollPosition.get(),
            });
        }),
        i = $e.up(() => d({ type: "scrollComplete" }));
      return () => {
        (r(), i());
      };
    }, [s.scrollPosition, u, p, t, f, m, o]),
    (0, le.useEffect)(() => {
      if ("dragging" !== f.type) return;
      const e = $e.move(([e, r]) => {
        const l = u.current,
          c = o.current;
        if ("outside" === r) return void d({ type: "scrollComplete" });
        const p = (function (e, t) {
          switch (t) {
            case Rh:
              return e.clientX;
            case jh:
              return e.clientY;
            default:
              ra(!1, `Such drag direction ${t} is not supported`);
          }
        })(e, t);
        if (null === l || null === c || ("inside" === r && p < 0)) return;
        const h = "vertical" === t ? c.offsetTop : c.offsetLeft,
          m = "inside" === r ? p : p - h,
          g = f.positionFrom - m,
          v = f.previousScrollPosition + g;
        i.start({
          scrollPosition: a(l, v),
          from: { scrollPosition: s.scrollPosition.get() },
          ...(n && { config: n }),
        });
      });
      const r = $e.up(function () {
        d({ type: "scrollComplete" });
      });
      return () => {
        (e(), r());
      };
    }, [s.scrollPosition, a, u, f, i, o, n, t]),
    (0, le.useEffect)(() => {
      if ("scrollComplete" !== f.type) return;
      const e = () => {
        d(Lh);
      };
      return (e(), l.on("rest", e), () => l.off("rest", e));
    }, [s.scrollPosition, f.type, l]),
    (0, le.useEffect)(() => {
      if (c) return;
      const e = u.current;
      if (!e) return;
      const n = (e) => {
        if (e.button !== ca) return;
        const n = Mh(e, t);
        (h(n),
          d(
            void 0 === m || m <= 0
              ? {
                  type: "dragging",
                  positionFrom: n,
                  previousScrollPosition: s.scrollPosition.get(),
                }
              : { type: "pending" },
          ));
      };
      return (e.addEventListener("mousedown", n), () => e.removeEventListener("mousedown", n));
    }, [s.scrollPosition, u, c, t, m]),
    f
  );
}
var Uh = (0, le.createContext)(void 0);
function Ih() {
  const e = (0, le.useContext)(Uh);
  if (!e) throw new Error("useVerticalScroll must be used within a Scroll.Vertical.Base component");
  return e;
}
var Wh = {
    getBounds: (e) => [0, e.scrollHeight - e.offsetHeight],
    getContainerSize: (e) => e.scrollHeight,
    getWrapperSize: (e) => e.offsetHeight,
    setScrollPosition: (e, t) => {
      e.scrollTop = Math.trunc(t.value.scrollPosition ?? 0);
    },
    getDirection: (e) => (e.deltaY > 1 ? ih.Next : ih.Prev),
  },
  $h = sh(Wh),
  Vh = "VerticalBar_rail_3d663c9",
  Hh = "VerticalBar_7187fa00",
  qh = "VerticalBar_track_ff482708",
  Qh = "VerticalBar_rail__top_ee531f43",
  Gh = "VerticalBar_rail__bottom_3eaa33b1",
  Kh = "VerticalBar_button__bottom_6880f123",
  Xh = "VerticalBar_button__top_b8383775",
  Yh = "VerticalBar_button_7b0e4aca",
  Zh = { closed: { width: "3rem", left: "3rem" }, opened: { width: "9rem", left: "0rem" } },
  Jh = (e, t) => Math.max(mt(13), e.offsetHeight * t),
  em = (0, le.memo)(function ({ classNames: e = {}, onDrag: t = Ot }) {
    const n = (0, le.useRef)(null),
      r = (0, le.useRef)(null),
      u = (0, le.useRef)(null),
      o = (0, le.useRef)(null),
      i = (0, le.useRef)(null),
      a = (0, le.useRef)(null),
      s = (0, le.useRef)(null),
      [l, c] = (0, le.useState)(!1),
      { api: f } = Ih();
    yh({ baseRef: n, api: f });
    const d = $a((e) => e - (o.current.offsetHeight - i.current.offsetHeight) >= -0.5),
      p = $a(
        (e, t, { parent: n }) =>
          (e.screenY - t.offset - n.getBoundingClientRect().y) / n.offsetHeight,
      ),
      h = vh(
        i,
        (0, le.useCallback)(
          (e) => ("dragStart" === e.type ? c(!0) : "dragEnd" === e.type && c(!1), t(e)),
          [t],
        ),
        f,
        o,
        p,
      ),
      m = $a(({ thumbSize: e, thumbOffset: t, newBouncingCorrection: n }) => {
        const r = o.current,
          u = a.current,
          i = s.current;
        if (!r || !u || !i) return;
        const l = mt(5);
        ((u.style.height = `${t - l + n}px`),
          (i.style.height = r.offsetHeight - e - t - l - n + "px"));
      }),
      { handleMouseEnter: g, handleMouseDownTrack: v } = _h(n, i, r, u, f, h, fh.vertical);
    return (0, ka.jsxs)("div", {
      className: de(Hh, e.base),
      ref: n,
      onWheel: f.handleMouseWheel,
      onMouseDown: v,
      onMouseEnter: g,
      children: [
        (0, ka.jsx)("div", { ref: r, className: de(Yh, Xh, e.topButton) }),
        (0, ka.jsxs)("div", {
          ref: o,
          className: de(qh, e.track),
          children: [
            (0, ka.jsx)("div", { ref: a, className: de(Vh, Qh, e.topRail) }),
            (0, ka.jsx)(mh, {
              dragging: l,
              api: f,
              calculateOffset: p,
              calculateSize: Jh,
              direction: "vertical",
              isBoundThumb: d,
              railAfterRef: a,
              railBeforeRef: s,
              styles: Zh,
              onUpdate: m,
              thumbRef: i,
              trackRef: o,
            }),
            (0, ka.jsx)("div", { ref: s, className: de(Vh, Gh, e.bottomRail) }),
          ],
        }),
        (0, ka.jsx)("div", { ref: u, className: de(Yh, Kh, e.bottomButton) }),
      ],
    });
  }),
  tm = "top",
  nm = "bottom",
  rm = "both",
  um = "none",
  om = {
    content: "VerticalScroll_content_f30246e6",
    content__top: "VerticalScroll_content__top_b27098a4",
    content__bottom: "VerticalScroll_content__bottom_d6604290",
    content__both: "VerticalScroll_content__both_8d905712",
    defaultScroll: "VerticalScroll_defaultScroll_c69fa70e",
    bar: "VerticalScroll_bar_c5afe570",
    area: "VerticalScroll_area_a3c0086a",
    fadeIn: "VerticalScroll_fadeIn_29606297",
  },
  im = ({ className: e, classNames: t, children: n, ...r }) => {
    const { api: u } = Ih();
    return (
      (0, le.useEffect)(() => ta(() => ta(u.recalculateContent))),
      (0, ka.jsx)("div", {
        className: de(om.base, t?.wrapper, e),
        ref: u.wrapperRef,
        onWheel: u.handleMouseWheel,
        children: (0, ka.jsx)("div", {
          ...r,
          className: de(om.content, t?.content),
          ref: u.contentRef,
          children: n,
        }),
      })
    );
  };
function am({ classNames: e, ...t }) {
  const { api: n } = Ih(),
    [r, u] = (function (e, [t, n] = ch) {
      const [r, u] = (0, le.useState)(!0),
        [o, i] = (0, le.useState)(!0);
      return (
        (0, le.useEffect)(() => {
          function r() {
            if (!e.contentRef.current) return;
            const r = e.animationScroll.scrollPosition.get(),
              [o, a] = e.getBounds(),
              s = r >= a - n;
            (u(r <= o + t), i(s));
          }
          return new Rt()
            .add(ta(r))
            .add(e.events.on("resizeHandled", r))
            .add(e.events.on("recalculateContent", r))
            .add(e.events.on("change", r)).dispose;
        }, [e, t, n]),
        [r, o]
      );
    })(n);
  return (0, ka.jsx)(im, {
    ...t,
    classNames: {
      ...e,
      content: de(
        om[`content__${((o = r), (i = u), o || i ? (o ? (i ? um : nm) : tm) : rm)}`],
        e?.content,
      ),
    },
  });
  var o, i;
}
function sm({ settings: e, children: t }) {
  const n = $h({ settings: e }),
    r = (0, le.useMemo)(() => ({ api: n }), [n]);
  return (0, ka.jsx)(Uh.Provider, { value: r, children: t });
}
im.Default = ({
  children: e,
  className: t,
  barClassNames: n,
  areaClassName: r,
  scrollClassName: u,
  scrollClassNames: o,
  onDrag: i,
}) => {
  const { api: a } = Ih(),
    s = (0, le.useMemo)(() => {
      const e = n || {};
      return { ...e, base: de(om.base, e.base) };
    }, [n]);
  return (0, ka.jsxs)("div", {
    className: de(om.defaultScroll, t),
    onWheel: a.handleMouseWheel,
    children: [
      (0, ka.jsx)("div", {
        className: de(om.area, r),
        children: (0, ka.jsx)(im, { className: u, classNames: o, children: e }),
      }),
      (0, ka.jsx)(em, { onDrag: i, classNames: s }),
    ],
  });
};
var lm = 1,
  cm = 2,
  fm = 3;
function dm(e, t) {
  const n = [],
    r = [];
  let u = "",
    o = !1,
    i = "",
    a = 0;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (l === t.start[0] && e.slice(s, s + t.start.length) === t.start)
      (u &&
        (r.length > 0
          ? r[r.length - 1].node.children.push({ type: lm, value: u })
          : n.push({ type: lm, value: u }),
        (u = "")),
        (o = !0),
        (s += t.start.length - 1));
    else if (l === t.end[0] && e.slice(s, s + t.end.length) === t.end) {
      ((o = !1), (s += t.end.length - 1));
      const e = i.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          u = { type: cm, attrs: t.split("|"), instanceId: ++a, children: [] };
        (r.length > 0 ? r[r.length - 1].node.children.push(u) : n.push(u),
          r.push({ node: u, startIndex: n.length }));
      } else if ("/" === e) r.length > 0 && r.pop();
      else {
        const t = { type: fm, instanceId: ++a, name: e };
        r.length > 0 ? r[r.length - 1].node.children.push(t) : n.push(t);
      }
      i = "";
    } else o ? (i += l) : (u += l);
  }
  return (
    u &&
      (r.length
        ? r[r.length - 1].node.children.push({ type: lm, value: u })
        : n.push({ type: lm, value: u })),
    n
  );
}
var pm = {
    COLORS:
      "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
    base: "FormatText_db904f12",
    base__fullSize: "FormatText_base__fullSize_a514958e",
    nowrap: "FormatText_nowrap_ff69eca3",
    fadeIn: "FormatText_fadeIn_d6a0698c",
  },
  hm = new Set(pm.COLORS?.split(", ") ?? []),
  mm = 0;
function gm() {
  return ++mm;
}
var vm =
  /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u;
function bm(e) {
  const t = z.resolve("langCode");
  return ma(ga(e, t), t, (e, t) => e && (0, ka.jsx)("span", { children: e }, `${e}${t}`));
}
function ym(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const r = e[n],
            u = e[n + 1];
          if ("string" != typeof u || !vm.test(u)) {
            t.push(ym(r));
            continue;
          }
          const o = bm(u.slice(1));
          (t.push(
            (0, ka.jsxs)(
              le.Fragment,
              {
                children: [
                  (0, ka.jsxs)("span", { className: pm.nowrap, children: [ym(r), u[0]] }),
                  o,
                ],
              },
              gm(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? (0, ka.jsx)(le.Fragment, { children: bm(e) }, gm())
      : e;
}
var wm = {
  class: function (e, ...t) {
    return (0, ka.jsx)(
      "span",
      { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
      gm(),
    );
  },
  colorLegacy: function (e, t) {
    const n = gm();
    return hm.has(String(t))
      ? (0, ka.jsx)("span", { className: `FormatText_colorLegacy__${t}`, children: e }, n)
      : (0, ka.jsx)("span", { style: { color: `#${t}` }, children: e }, n);
  },
  bold: (e) => ["fontWeight", "bold"],
  split: ym,
  style: function (e, ...t) {
    return (0, ka.jsx)(
      "span",
      {
        style: t.reduce((n, r) => {
          if (Array.isArray(r)) {
            const [e, t] = r;
            return ((n[e] = t), n);
          }
          return (console.warn(`Invalid argument ${r} in ${e}: ${t}`), n);
        }, {}),
        children: e,
      },
      gm(),
    );
  },
  color: (e, t) => ["color", t],
  fontSize: (e, t) => ["fontSize", t],
  fontWeight: (e, t) => ["fontWeight", t],
  textDecoration: (e, t) => ["textDecoration", t],
};
function _m(e, t, n, r) {
  const u = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...u] = n.slice(1, -1).split(" ");
        return t ? _m(e, t, u, r) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    o = r[t];
  return o ? o(e, ...u) : (console.error(`Function ${t} is not registered`), e);
}
function Em(e, t, n) {
  return e.reduce((e, t) => {
    const [r, ...u] = (function (e) {
      const t = [];
      let n = "",
        r = !1,
        u = !1,
        o = "";
      for (let i = 0; i < e.length; i++) {
        const a = e[i];
        ("'" !== a && '"' !== a) || u || r
          ? a === o && u
            ? ((u = !1), (n += a))
            : "(" !== a || u
              ? ")" === a && r && !u
                ? ((r = !1), (n += a))
                : " " !== a || r || u
                  ? (n += a)
                  : n && (t.push(n), (n = ""))
              : ((r = !0), (n += a))
          : ((u = !0), (o = a), (n += a));
      }
      return (n && t.push(n), t);
    })(t.trim());
    return r ? _m(e, r, u, n) : e;
  }, t);
}
function Am(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function Cm(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let r = n + 1;
      for (; r < e.length && !Am(e[r]);) r++;
      const u = e.slice(n + 1, r),
        o = t[u];
      if (o) return Cm(e.replace(`$${u}`, String(o)), t);
    }
  return e;
}
function Fm(e, t) {
  const n = [];
  for (let r = 0; r < e.length; r++) n[r] = Cm(e[r], t);
  return n;
}
var Sm = ["number", "string", "undefined"];
function km(e, t, n = {}, r = !0) {
  r && (mm = 0);
  const u = [];
  function o(e) {
    if (Sm.includes(typeof e)) {
      const t = u.at(-1);
      if ("string" == typeof t) return void (u[u.length - 1] = t + e);
    }
    u.push(e);
  }
  for (const i of e)
    if (i.type === lm) o(i.value);
    else if (i.type === fm)
      null === n[i.name] || Sm.includes(typeof n[i.name])
        ? o(n[i.name] ?? `{{${i.name}}}`)
        : u.push(
            (0, ka.jsx)(le.Fragment, { children: n[i.name] }, `var-${i.name}-${i.instanceId}`),
          );
    else if (i.type === cm) {
      const e = km(i.children, t, n, !1),
        r = Em(Fm(i.attrs, n), e, t);
      u.push(r);
    }
  return u;
}
function Dm(e) {
  return e
    .replace(
      /%\(([a-zA-Z0-9]+)_(Open|Start)\)s(.+?)%\(\1_(Close|End)\)s/,
      "{{@ colorLegacy '$1'}}$3{{/}}",
    )
    .replace(
      /\{([a-zA-Z0-9]+)_(Open|Start)\}(.+?)\{\1_(Close|End)\}/gi,
      "{{@ colorLegacy '$1'}}$3{{/}}",
    );
}
function xm(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function Bm(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function Om(e) {
  return (function (e, t, n, r, u, o, i, a, s) {
    switch (arguments.length) {
      case 1:
        return e;
      case 2:
        return t(e);
      case 3:
        return n(t(e));
      case 4:
        return r(n(t(e)));
      case 5:
        return u(r(n(t(e))));
      case 6:
        return o(u(r(n(t(e)))));
      case 7:
        return i(o(u(r(n(t(e))))));
      case 8:
        return a(i(o(u(r(n(t(e)))))));
      case 9:
        return s(a(i(o(u(r(n(t(e))))))));
      default: {
        let e = arguments[0];
        for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
        return e;
      }
    }
  })(e, Bm, Dm, xm);
}
var Pm = { start: "{{", end: "}}" },
  Tm = (0, le.memo)(function (e) {
    const {
        brackets: t = Pm,
        text: n,
        params: r,
        upgradeLegacy: u,
        fullSize: o,
        inline: i,
        formatters: a,
        split: s,
        ...l
      } = e,
      c = (0, le.useMemo)(() => (e.upgradeLegacy ? Om(e.text) : e.text), [e.text, e.upgradeLegacy]),
      f = (0, le.useMemo)(() => (e.formatters ? { ...wm, ...e.formatters } : wm), [e.formatters]),
      d = (0, le.useMemo)(() => dm(s ? `{{@ split}}${c}{{/}}` : c, t), [t, c, s]),
      p = (0, le.useMemo)(() => km(d, f, e.params), [d, f, e.params]),
      h = de(pm.base, o && pm.base__fullSize, l.className);
    return e.inline
      ? (console.warn(
          "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
          "Use 'split' prop instead.",
        ),
        (0, ka.jsx)("p", {
          ...l,
          className: h,
          ref: (e) => {
            e?.setAttribute("cohinline", "true");
          },
          children: p,
        }))
      : (0, ka.jsx)("span", { ...l, className: h, children: p });
  }),
  Nm = [
    th.Items,
    th.Equipment,
    th.Xp,
    th.XpFactor,
    th.Blueprints,
    th.BlueprintsAny,
    th.Goodies,
    th.Berths,
    th.Slots,
    th.Tokens,
    th.CrewSkins,
    th.CrewBooks,
    th.Customizations,
    th.CreditsFactor,
    th.TankmenXp,
    th.TankmenXpFactor,
    th.FreeXpFactor,
    th.BattleToken,
    th.LootBox,
    th.PremiumUniversal,
    th.NaturalCover,
    th.BpCoin,
    th.BattlePassSelectToken,
    th.BattlaPassFinalAchievement,
    th.BattleBadge,
    th.BonusX5,
    th.CrewBonusX3,
    th.EpicSelectToken,
    th.Comp7TokenWeeklyReward,
    th.DeluxeGift,
    th.BattleBoosterGift,
    th.OptionalDevice,
    th.TmanToken,
    th.Pet,
  ],
  Rm = [th.Gold, th.Credits, th.Crystal, th.FreeXp],
  jm = [th.BattlePassPoints, th.EquipCoin],
  Mm = [th.PremiumPlus, th.Premium],
  Lm = (e) =>
    Nm.includes(e)
      ? rh.MULTI
      : Rm.includes(e)
        ? rh.CURRENCY
        : jm.includes(e)
          ? rh.NUMBER
          : Mm.includes(e)
            ? rh.PREMIUM_PLUS
            : rh.STRING,
  zm =
    (nh.Small,
    nh.Big,
    (e, t) => {
      const n = z.resolve("intl");
      if (void 0 === e) return null;
      switch (t) {
        case rh.MULTI: {
          const t = Number(e);
          return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
        }
        case rh.CURRENCY:
        case rh.NUMBER:
          return n.formatNumber(n.numberFormats[0] || "integral", Number(e));
        case rh.PREMIUM_PLUS: {
          const t = Number(e);
          return isNaN(t) ? e : null;
        }
        default:
          return e;
      }
    }),
  Um = (e, t) =>
    e.replace(/(\{|%\()\w+(\}|\)s)/g, (e) => {
      const n = 0 === e.indexOf("%") ? 2 : 1;
      return String(t[e.slice(n, -n)]);
    });
function Im(e) {
  return (0, ka.jsx)(ka.Fragment, { children: e.children });
}
function Wm(e) {
  return (0, ka.jsx)(Im, {
    children: (0, ka.jsx)(td, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var $m = () => {};
function Vm(e) {
  const t = e;
  return (0, le.forwardRef)(function (e, n) {
    const r = Ra(e, e.adaptive),
      { path: u, ...o } = r,
      i = r.images ?? z.resolve("images"),
      a = { ...o, ref: n };
    {
      const e = u ? i.readOr(u, $m, "warn") : void 0;
      return e ? (0, ka.jsx)(t, { ...a, src: e }) : (0, ka.jsx)(t, { ...a, unknown: !0 });
    }
  });
}
var Hm = {
    background:
      "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
    backgroundSize: "20rem 20rem",
    backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
    backgroundColor: "#000",
  },
  qm =
    ((0, le.forwardRef)(function (e, t) {
      if (!e.src) {
        const {
          repeat: n,
          fit: r,
          position: u,
          width: o,
          src: i,
          height: a,
          unselectable: s,
          unknownStyle: l = Hm,
          ...c
        } = e;
        return (0, ka.jsx)("div", {
          ...c,
          ref: t,
          style: { width: e.width, height: e.height, ...l, ...e.style },
        });
      }
      const {
        repeat: n,
        fit: r,
        position: u,
        width: o,
        height: i,
        unknownStyle: a,
        unselectable: s,
        ...l
      } = e;
      return (0, ka.jsx)("div", {
        ...l,
        ref: t,
        style: {
          backgroundImage: `url(${e.src})`,
          backgroundRepeat: n ?? "no-repeat",
          backgroundSize: r ?? "contain",
          backgroundPosition: u ?? "center center",
          width: "number" == typeof o ? `${o}rem` : o,
          height: "number" == typeof i ? `${i}rem` : i,
          ...l.style,
        },
      });
    }),
    Vm(
      (0, le.forwardRef)(function (e, t) {
        if (e.unknown) {
          const {
            repeat: n,
            fit: r,
            position: u,
            width: o,
            src: i,
            height: a,
            unselectable: s,
            unknown: l,
            unknownStyle: c = Hm,
            ...f
          } = e;
          return (0, ka.jsx)("div", {
            ...f,
            ref: t,
            style: { width: e.width, height: e.height, ...c, ...e.style },
          });
        }
        const {
          repeat: n,
          fit: r,
          position: u,
          width: o,
          height: i,
          unknownStyle: a,
          unknown: s,
          unselectable: l,
          ...c
        } = e;
        return (0, ka.jsx)("div", {
          ...c,
          ref: t,
          style: {
            backgroundImage: `url(${e.src})`,
            backgroundRepeat: n ?? "no-repeat",
            backgroundSize: r ?? "contain",
            backgroundPosition: u ?? "center center",
            width: "number" == typeof o ? `${o}rem` : o,
            height: "number" == typeof i ? `${i}rem` : i,
            ...c.style,
          },
        });
      }),
    )),
  Qm =
    (Vm(
      (0, le.forwardRef)(function (e, t) {
        const {
          width: n,
          height: r,
          src: u,
          unselectable: o,
          unknown: i,
          unknownStyle: a = Hm,
          ...s
        } = e;
        return e.unknown
          ? (0, ka.jsx)("div", { ...s, style: { width: e.width, height: e.height, ...a } })
          : (0, ka.jsx)("img", { ...s, ref: t, src: u, width: n, height: r });
      }),
    ),
    {
      tankXP: "tankXP",
      freeXP: "freeXP",
      credits: "credits",
      gold: "gold",
      crystal: "crystal",
      equipCoin: "equipCoin",
      stpCoin: "stpcoin",
      brCoin: "brcoin",
      eliteXp: "eliteXp",
      depot: "depot",
      vehicle: "vehicle",
      crew: "crew",
      custom: "custom",
      xp: "xp",
      brProgressionToken: "brProgressionToken",
      battlePassPoints: "battlePassPoints",
    }),
  Gm = Object.values(Qm),
  Km = {
    extraSmall: "extraSmall",
    small: "small",
    medium: "medium",
    large: "large",
    extraLarge: "extraLarge",
    xxl: "xxl",
  },
  Xm = {
    [Km.extraSmall]: 16,
    [Km.small]: 24,
    [Km.medium]: 32,
    [Km.large]: 48,
    [Km.extraLarge]: 80,
    [Km.xxl]: 96,
  },
  Ym = {
    [Km.extraSmall]: 32,
    [Km.small]: 48,
    [Km.medium]: 32,
    [Km.large]: 96,
    [Km.extraLarge]: 80,
    [Km.xxl]: 96,
  },
  Zm = {
    base: "Currency_72d4be39",
    base__reverse: "Currency_base__reverse_f12e61b0",
    base__notEnough: "Currency_base__notEnough_9a7842f",
    base__credits: "Currency_base__credits_7b9ae721",
    base__gold: "Currency_base__gold_d6e3cbc",
    base__freeXP: "Currency_base__freeXP_d29d5a57",
    base__crystal: "Currency_base__crystal_f830cb47",
    base__tankXP: "Currency_base__tankXP_1707c68b",
    fadeIn: "Currency_fadeIn_271064ec",
  },
  Jm = z.resolve("intl"),
  eg = $p("Currency", Zm.base, { variants: { reverse: { true: Zm.base__reverse } } });
function tg(e, t) {
  const n = t === Qm.gold ? "gold" : "integral";
  return Array.isArray(e)
    ? e.map((e) => ("number" == typeof e ? Jm.formatNumber(n, e) : e))
    : "number" == typeof e
      ? Jm.formatNumber(n, e)
      : e;
}
function ng({
  children: e,
  type: t,
  className: n,
  classNames: r,
  imagePath: u,
  size: o = Km.small,
  enough: i = !0,
  ...a
}) {
  const s = Xm[o],
    l = `${t}_${s}x${s}`,
    c = Ym[o],
    f = `${t}_${c}x${c}`,
    d = u || Gm.includes(t),
    p = Ma(`library.currency.${l}`, `library.currency.${f}`);
  return (0, ka.jsxs)(eg, {
    ...a,
    className: de(r?.base, i ? Zm[`base__${t}`] : Zm.base__notEnough, n),
    children: [
      d && (0, ka.jsx)(qm, { width: s, height: s, path: u ?? p, className: r?.icon }),
      tg(e, t),
    ],
  });
}
((ng.sizes = Km), (ng.types = Qm));
var rg = {
    superCompact: "superCompact",
    compact: "compact",
    default: "default",
    detailed: "detailed",
  },
  ug = { x16x16: "x16x16", x24x24: "x24x24", x32x32: "x32x32", x48x48: "x48x48", x80x80: "x80x80" },
  og = { accent: "accent", cooldown: "cooldown" },
  ig = {
    item__x16x16: "FormattedValue_item__x16x16_9eb36ff5",
    item__x24x24: "FormattedValue_item__x24x24_9eb36ff5",
    item__x32x32: "FormattedValue_item__x32x32_bd66be3c",
    item__x48x48: "FormattedValue_item__x48x48_43bf6d1b",
    item__x80x80: "FormattedValue_item__x80x80_c03e8347",
    part__x16x16: "FormattedValue_part__x16x16_2186b32f",
    part__x24x24: "FormattedValue_part__x24x24_2186b32f",
    part__x32x32: "FormattedValue_part__x32x32_f9323fe3",
    part__x48x48: "FormattedValue_part__x48x48_bd002d69",
    part__x80x80: "FormattedValue_part__x80x80_dca9ec18",
    detailedSeparator: "FormattedValue_detailedSeparator_30bfaeef",
    detailedSeparator__x16x16: "FormattedValue_detailedSeparator__x16x16_2b8550e4",
    detailedSeparator__x24x24: "FormattedValue_detailedSeparator__x24x24_2b8550e4",
    detailedSeparator__x32x32: "FormattedValue_detailedSeparator__x32x32_bc7822fa",
    detailedSeparator__x48x48: "FormattedValue_detailedSeparator__x48x48_4cb1e66b",
    detailedSeparator__x80x80: "FormattedValue_detailedSeparator__x80x80_2c1c84ee",
    fadeIn: "FormattedValue_fadeIn_30bfaeef",
  };
function ag({ size: e, preFormatted: t }) {
  const n = [];
  for (let r = 0; r < t.items.length; ++r)
    (t.separator &&
      r > 0 &&
      n.push(
        (0, ka.jsx)(
          "span",
          { className: (0, Xp.default)(ig.detailedSeparator, ig[`detailedSeparator__${e}`]) },
          "separator",
        ),
      ),
      n.push(
        (0, ka.jsx)(
          "span",
          {
            className: (0, Xp.default)(ig.item, ig[`item__${e}`]),
            children: t.items[r]
              ?.split(" ")
              .map((t, n) =>
                (0, ka.jsx)(
                  "span",
                  { className: (0, Xp.default)(ig.part, ig[`part__${e}`]), children: t },
                  `part_${n}`,
                ),
              ),
          },
          `item_${r}`,
        ),
      ));
  return n;
}
var sg = z.resolve("strings"),
  lg = "D",
  cg = "h",
  fg = "m",
  dg = {
    [rg.compact]: [lg, cg, fg],
    [rg.default]: [lg, cg, fg],
    [rg.detailed]: [lg, "hh", "mm", "ss"],
  },
  pg = {
    [rg.compact]: function (e, t) {
      const n = e.length,
        r = dg[t],
        u = { separator: !1, items: [] };
      for (let o = 0; o < n; ++o) if (Number(e[o]) > 0) return ((u.items = [hg[r[o]]?.(e[o])]), u);
      return ((u.items = [hg[fg]?.(1)]), u);
    },
    [rg.default]: function (e, t) {
      let n = 0;
      const r = e.length - 1,
        u = dg[t],
        o = { separator: !1, items: [] };
      for (; n < r && !(Number(e[n]) > 0); ++n);
      u[n] === fg && 0 === Number(e[n])
        ? (o.items = [hg[fg]?.(1)])
        : (o.items = [n, n + 1].map((t) => hg[u[t]]?.(e[t])));
      return o;
    },
    [rg.detailed]: function (e) {
      const [t, ...n] = e,
        r = n.join(":");
      return { separator: !0, items: Number(t) > 0 ? [hg[lg]?.(t), r] : [r] };
    },
  },
  hg = {
    [lg]: (e) =>
      je(
        sg.readOr("common.timer.days", () => lg.toLowerCase()),
        { days: e },
      ),
    [cg]: (e) =>
      je(
        sg.readOr("common.timer.hours", () => cg),
        { hours: e },
      ),
    [fg]: (e) =>
      je(
        sg.readOr("common.timer.minutes", () => fg),
        { minutes: e },
      ),
  };
var mg = (e, t) =>
    pg[t]?.(
      (function (e, t) {
        const n = De(e);
        return t.map((e) => Te[e](n));
      })(e, dg[t]),
      t,
    ),
  gg = {
    base: "Timer_dac0a0aa",
    icon: "Timer_icon_a61415df",
    icon__x16x16: "Timer_icon__x16x16_5bab55e2",
    icon__accent: "Timer_icon__accent_2cf70c3b",
    icon__cooldown: "Timer_icon__cooldown_4a26d3f",
    icon__x24x24: "Timer_icon__x24x24_31571381",
    icon__x32x32: "Timer_icon__x32x32_807dde34",
    icon__x48x48: "Timer_icon__x48x48_ae779a9e",
    icon__x80x80: "Timer_icon__x80x80_251aafea",
    label: "Timer_label_1565f308",
    label__x16x16: "Timer_label__x16x16_e3ff224",
    label__x24x24: "Timer_label__x24x24_ca748cca",
    label__x32x32: "Timer_label__x32x32_13cccf38",
    label__x48x48: "Timer_label__x48x48_e3a9b542",
    label__x80x80: "Timer_label__x80x80_10a84ee6",
    label__accent: "Timer_label__accent_ac7d4f7b",
    label__cooldown: "Timer_label__cooldown_c2349ab9",
    fadeIn: "Timer_fadeIn_6ee5dd6c",
  };
function vg({
  start: e,
  limit: t = 0,
  tick: n = 1,
  size: r = ug.x24x24,
  type: u = og.accent,
  format: o = rg.default,
  autostart: i = !0,
  className: a,
  classNames: s,
}) {
  const [l] = (function (e) {
    const { type: t, tick: n, limit: r } = e,
      u = e.autostart ?? !1,
      o = e.start ?? we,
      i = De(n),
      [a, s] = (0, le.useState)({ current: o, running: u }),
      l = (0, le.useRef)(0),
      c = (0, le.useRef)(null);
    (0, le.useEffect)(() => {
      const e = (e) => {
        s((u) => {
          if (!u.running) return u;
          const o = "countdown" === t ? Be(u.current, e) : xe(u.current, e),
            i = { ...u, current: o };
          return (
            be(r) &&
              ("countdown" === t
                ? Pe(Be(o, n), r) && ((i.current = r), (i.running = !1))
                : Oe(xe(o, n), r) && ((i.current = r), (i.running = !1))),
            i
          );
        });
      };
      l.current = window.setInterval(() => {
        a.running ? e(n) : window.clearInterval(l.current);
      }, i);
      const u = Ie((t) => {
        if (t) c.current = Date.now();
        else {
          if (null === c.current) return;
          const t = Date.now() - c.current,
            n = Math.floor(t / i),
            r = ye(n * i);
          (n > 0 && e(r), (c.current = null));
        }
      });
      return () => {
        (window.clearInterval(l.current), u());
      };
    }, [r, n, i, a.running, t]);
    const f = (0, le.useMemo)(
      () => ({
        start: () => s((e) => ({ ...e, running: !0 })),
        stop: () => s((e) => ({ ...e, running: !1 })),
        isRunning: () => a.running,
      }),
      [a.running],
    );
    return [a.current, f];
  })(
    (0, le.useMemo)(
      () => ({
        type: "countdown",
        start: be(e) ? e : _e(e),
        limit: be(t) ? t : _e(t),
        tick: be(n) ? n : _e(n),
        autostart: i,
      }),
      [i, t, e, n],
    ),
  );
  return (0, ka.jsxs)("div", {
    className: (0, Xp.default)(gg.base, a),
    children: [
      (0, ka.jsx)("div", {
        className: (0, Xp.default)(gg.icon, gg[`icon__${r}`], gg[`icon__${u}`], s?.icon),
      }),
      o !== rg.superCompact &&
        (0, ka.jsx)("div", {
          className: (0, Xp.default)(gg.label, gg[`label__${r}`], gg[`label__${u}`], s?.label),
          children: (0, ka.jsx)(ag, { size: r, preFormatted: mg(l, o) }),
        }),
    ],
  });
}
((vg.format = rg), (vg.size = ug), (vg.type = og));
var bg = [
    0, 128, 256, 384, 592, 688, 768, 880, 1024, 1280, 1328, 1424, 1536, 1792, 1872, 1920, 1984,
    2048, 2112, 2144, 2208, 2304, 2432, 2560, 2688, 2816, 2944, 3072, 3200, 3328, 3456, 3584, 3712,
    3840, 4096, 4256, 4352, 4608, 4992, 5024, 5120, 5760, 5792, 5888, 5920, 5952, 5984, 6016, 6144,
    6320, 6400, 6480, 6528, 6624, 6656, 6688, 6832, 6912, 7040, 7104, 7168, 7248, 7296, 7312, 7360,
    7376, 7424, 7552, 7616, 7680, 7936, 8192, 8304, 8352, 8400, 8448, 8528, 8592, 8704, 8960, 9216,
    9280, 9312, 9472, 9600, 9632, 9728, 9984, 10176, 10224, 10240, 10496, 10624, 10752, 11008,
    11264, 11360, 11392, 11520, 11568, 11648, 11744, 11776, 11904, 12032, 12272, 12288, 12352,
    12448, 12544, 12592, 12688, 12704, 12736, 12784, 12800, 13056, 13312, 19904, 19968, 40960,
    42128, 42192, 42240, 42560, 42656, 42752, 42784, 43008, 43056, 43072, 43136, 43232, 43264,
    43312, 43360, 43392, 43488, 43520, 43616, 43648, 43744, 43776, 43824, 43888, 43968, 44032,
    55216, 55296, 56192, 56320, 57344, 63744, 64256, 64336, 65024, 65040, 65056, 65072, 65104,
    65136, 65280, 65520, 65536, 65664, 65792, 65856, 65936, 66e3, 66176, 66208, 66272, 66304, 66352,
    66384, 66432, 66464, 66560, 66640, 66688, 66736, 66816, 66864, 67072, 67584, 67648, 67680,
    67712, 67808, 67840, 67872, 67968, 68e3, 68096, 68192, 68224, 68288, 68352, 68416, 68448, 68480,
    68608, 68736, 68864, 69216, 69248, 69376, 69424, 69552, 69600, 69632, 69760, 69840, 69888,
    69968, 70016, 70112, 70144, 70272, 70320, 70400, 70656, 70784, 71040, 71168, 71264, 71296,
    71424, 71680, 71840, 71936, 72096, 72192, 72272, 72384, 72704, 72816, 72960, 73056, 73440,
    73648, 73664, 73728, 74752, 74880, 77824, 78896, 82944, 92160, 92736, 92880, 92928, 93760,
    93952, 94176, 94208, 100352, 101120, 101632, 110592, 110848, 110896, 110960, 113664, 113824,
    118784, 119040, 119296, 119520, 119552, 119648, 119808, 120832, 122880, 123136, 123584, 124928,
    125184, 126064, 126208, 126464, 126976, 127024, 127136, 127232, 127488, 127744, 128512, 128592,
    128640, 128768, 128896, 129024, 129280, 129536, 129648, 129792, 131072, 173824, 177984, 178208,
    183984, 194560, 196608, 917504, 917760, 983040, 1048576,
  ],
  yg = {
    "BB2:108120": 1817,
    "BP2:OO": 790,
    "UB3:107": 714,
    "UP3:B": -1495,
    "TQ2:O108108108": -194,
    "TB3:108108108": 562,
    "UB4:108": -2271,
    "UB3:108": 169,
    "BQ1:O108108": -263,
    "BB1:108107": 307,
    "UB4:107": -1743,
    "TB4:108108108": 306,
    "UB3:109": -456,
    "TB3:108109109": 1577,
    "UP1:U": 251,
    "UW3:に": 1629,
    "BB2:109109": -2151,
    "UW3:は": 2029,
    "UW3:が": 2055,
    "UB3:120": -213,
    "UW4:こ": 1449,
    "BQ3:O108107": 187,
    "UB5:107": -851,
    "UW4:お": 3275,
    "UW3:と": 1059,
    "BQ2:O120120": -379,
    "BB3:108120": -298,
    "UW3:の": 1199,
    "UW4:て": -1379,
    "UW3:し": -827,
    "TB1:120120120": -242,
    "BB3:108108": 849,
    "TB2:108108107": -145,
    "BQ1:B120120": 365,
    "UW3:を": 2925,
    "BB3:120108": 255,
    "UW4:「": 3298,
    "BB2:162162": -1613,
    "UW4:あ": 1188,
    "UW4:、": -3540,
    "UW4:。": -1602,
    "UW3:、": 2324,
    "TB1:108120108": -243,
    "UW3:も": 1399,
    "UW4:の": -960,
    "BQ1:O120120": -120,
    "UW5:っ": 772,
    "UW3:っ": -1870,
    "TB2:108108108": -114,
    "UB2:108": 97,
    "TB1:108108108": -91,
    "TB3:108120108": -250,
    "UW5:で": -1030,
    "UQ2:O120": -110,
    "UB5:108": -66,
    "UW4:い": 380,
    "UB4:162": -257,
    "UQ3:B108": -1112,
    "UW4:そ": 1036,
    "BB2:107999": 3411,
    "UW5:う": 211,
    "BQ2:B108120": -221,
    "UW4:で": -924,
    "UW4:る": -1805,
    "TQ2:B108108108": -269,
    "UW5:な": -645,
    "BW3:もの": 2676,
    "BB2:120120": -420,
    "TQ2:B120108120": -336,
    "BB3:107999": -1305,
    "UW3:る": 756,
    "UW4:っ": -1536,
    "UP2:U": 113,
    "UB6:107": -76,
    "BB2:162999": 2668,
    "UB1:162": -208,
    "UW6:う": -420,
    "BQ2:O107108": -896,
    "UW5:き": 664,
    "UW4:に": -1407,
    "UW5:し": -357,
    "UP1:B": -101,
    "BB1:108108": -77,
    "UQ3:B120": 626,
    "BW2:とい": 691,
    "UW5:に": -569,
    "BB2:120999": 2291,
    "UW4:は": -608,
    "TQ1:O108108108": -281,
    "UB1:108": 192,
    "UQ1:O108": -86,
    "UW5:が": -626,
    "UW4:ら": -1582,
    "TQ2:O120108108": -128,
    "UQ3:O162": 222,
    "UW3:れ": -759,
    "TB3:120120120": -151,
    "BB3:162999": -1821,
    "BW3:とこ": 1286,
    "UW5:は": -560,
    "UW5:ん": 676,
    "UW4:れ": -1489,
    "BB1:162162": -251,
    "UW3:う": 464,
    "UW5:す": -771,
    "UW3:く": 821,
    "UW4:・": -2383,
    "UW4:が": -678,
    "UW6:に": 92,
    "TQ1:O108120108": -410,
    "UP2:O": -53,
    "UW5:く": 411,
    "UW2:の": 218,
    "UW3:ま": -959,
    "UW3:，": 1843,
    "UW3:ら": 324,
    "UP3:O": 121,
    "TB4:120108108": 90,
    "UB4:120": -421,
    "BB2:108108": -92,
    "UW3:で": 756,
    "UW3:た": 484,
    "BW3:とい": -1444,
    "UW3:り": -223,
    "UW4:ほ": 1294,
    "TB1:120120108": 125,
    "UW6:。": -99,
    "BW3:いう": 861,
    "UW3:き": -536,
    "BW3:いい": 767,
    "UW4:や": 650,
    "UW6:た": -284,
    "UW4:だ": -569,
    "BW1:から": 816,
    "TB2:109109109": -543,
    "UW5:も": -405,
    "UW3:今": 1340,
    "UW5:あ": -618,
    "UW3:］": 825,
    "UW2:一": 760,
    "BW1:いう": 298,
    "UW5:を": -622,
    "UW5:・": -668,
    "TB1:120108120": -97,
    "UW5:め": 308,
    "UW4:，": -2523,
    "BW2:であ": -1719,
    "BW3:ちょ": 1343,
    "UW1:と": 119,
    "UB2:120": 38,
    "TB3:108120120": 322,
    "UW4:ど": 522,
    "BQ3:O162162": -248,
    "UW1:そ": 204,
    "BW3:して": 220,
    "BW2:てい": -522,
    "UW4:つ": 682,
    "BB1:162120": 397,
    "UW2:と": -94,
    "UW2:で": -227,
    "UW5:と": -476,
    "UW4:ん": -649,
    "UW4:り": -690,
    "BB2:109999": 1320,
    "UW3:だ": -257,
    "UW4:出": -72,
    "UW4:を": -1092,
    "UW2:っ": 55,
    "BW2:ない": -1335,
    "BW3:とき": 1220,
    "TQ3:O162162162": -324,
    "UB4:072": -103,
    "BB2:108999": 1504,
    "UW3:ち": -780,
    "UW4:ご": 1047,
    "UW5:つ": 584,
    "UW3:間": 905,
    "TB3:108162162": 317,
    "UW5:れ": 265,
    "UW4:！": -1144,
    "UW5:来": -31,
    "UW6:っ": 222,
    "BB2:108072": -977,
    "TB4:108108120": 84,
    "UW3:ん": -302,
    "UW2:て": -213,
    "BW3:よう": -892,
    "UW4:わ": 430,
    "TB2:108120108": -413,
    "UW3:人": 945,
    "BW3:ため": 1073,
    "BW3:出来": -1035,
    "UW2:ん": 223,
    "UW6:の": -137,
    "BQ4:O108108": -136,
    "UW3:て": 445,
    "UB4:109": -440,
    "UW5:の": -519,
    "BW1:とが": -1211,
    "UW1:な": -300,
    "TB1:120108108": -188,
    "UW4:す": 366,
    "TW2:気に入": -1623,
    "TW3:ている": -761,
    "TQ3:O107120120": 60,
    "BW1:では": -648,
    "UW2:る": -273,
    "UW3:か": 439,
    "UW4:１": 304,
    "UW1:に": -146,
    "UW6:り": 273,
    "BW2:てお": -1727,
    "TQ2:O108120108": -160,
    "UW5:こ": 104,
    "TQ2:O109109109": -279,
    "BQ4:U120120": -303,
    "UW1:で": -124,
    "BB2:107162": -766,
    "UW3:い": 166,
    "BW2:とし": 540,
    "UW2:ま": 340,
    "BB2:108162": 338,
    "UW4:け": -819,
    "TB4:109109109": 423,
    "TB4:162162162": 297,
    "UB5:162": -311,
    "UW1:い": -104,
    "UW2:毎": 867,
    "UW2:そ": -298,
    "TQ1:B108120120": -172,
    "BW1:ない": 238,
    "UW4:前": -559,
    "UW4:］": -1127,
    "TW4:くらい": 835,
    "UW3:ば": 464,
    "TW1:という": 264,
    "UW4:ー": -655,
    "UW3:中": 764,
    "UW4:…": -669,
    "UW4:ひ": 1182,
    "UW3:・": 567,
    "UW3:「": -514,
    "BW2:です": -1109,
    "BW3:なっ": -546,
    "BQ2:O108108": -40,
    "UW6:を": 84,
    "UB6:109": -136,
    "UW5:だ": -217,
    "BW3:から": -702,
    "UW3:日": 398,
    "BW3:その": 1208,
    "BB2:120162": 170,
    "UW3:け": -354,
    "BW3:こと": 522,
    "TW3:と言っ": -1204,
    "UB5:120": 60,
    "UW5:え": 181,
    "TB1:108107108": -673,
    "BW3:かけ": 1145,
    "UW5:イ": 666,
    "UB4:087": -877,
    "UW3:後": 1076,
    "BW1:とも": -672,
    "UW6:て": -186,
    "BB2:087999": 836,
    "UQ3:O108": -21,
    "BQ2:O108120": 129,
    "BB3:120999": -299,
    "UW4:２": 433,
    "UB3:072": 236,
    "UW2:よ": 156,
    "UW5:ー": 41,
    "UW5:べ": 609,
    "UW5:て": 119,
    "UW1:て": 51,
    "UW4:『": 979,
    "TW4:ところ": 607,
    "UW2:結": 700,
    "UW4:（": 483,
    "TQ4:O120120120": 208,
    "TW2:ではな": -505,
    "TQ4:O108107120": 204,
    "UW6:０": 392,
    "UW5:そ": -283,
    "TQ2:O108107108": -212,
    "BW1:こと": -434,
    "UW1:の": -65,
    "TQ1:O108108120": 87,
    "BW1:かも": -928,
    "UW4:よ": 310,
    "BQ1:O107120": 180,
    "UW5:い": 51,
    "BW2:には": -422,
    "TW4:ことが": -409,
    "UW3:み": -339,
    "TB4:162162999": -491,
    "UW3:こ": -194,
    "TB4:108120108": -129,
    "UW3:さ": -328,
    "UW6:ん": 142,
    "UW3:お": -424,
    "BW3:すぐ": 660,
    "TQ3:B108108120": 158,
    "BW3:この": 830,
    "TB3:109108108": 130,
    "UW1:あ": 111,
    "BW1:んな": 174,
    "TB4:108109108": 595,
    "UW2:も": -199,
    "BW3:わか": 536,
    "UW4:思": 445,
    "BB1:109120": -359,
    "UW4:電": -301,
    "UW1:お": -51,
    "TB4:120108120": 61,
    "TQ4:O120108120": -102,
    "UW4:笑": -506,
    "UW3:な": 215,
    "UW4:間": -430,
    "BW3:でき": 393,
    "UW4:ま": 136,
    "TW4:かなり": 680,
    "TQ1:B108120108": 75,
    "BQ2:B108108": -30,
    "BW3:ない": 95,
    "UW3:べ": -452,
    "TB3:109120108": 169,
    "BW2:と同": -602,
    "BW1:てい": -357,
    "UW6:、": 31,
    "UW2:最": 406,
    "UW3:や": 285,
    "TW3:、ある": -784,
    "UW4:か": -93,
    "BW3:そし": -568,
    "UW5:年": 428,
    "BW1:れて": -342,
    "UW3:昔": 637,
    "UW2:し": 33,
    "UW3:…": 298,
    "UW6:と": -69,
    "UW5:々": 556,
    "BW1:より": 526,
    "UW1:、": 17,
    "BW3:した": 228,
    "BW1:った": 105,
    "UW2:さ": 238,
    "TW3:という": 248,
    "UW2:少": 449,
    "UW4:も": -174,
    "TQ2:B120120108": -76,
    "UW2:き": 89,
    "UW1:や": -201,
    "TW3:である": -318,
    "BW1:い、": -518,
    "UW4:ろ": -287,
    "UW2:全": 435,
    "BW2:くな": -404,
    "BW2:はな": -154,
    "BW1:かし": 627,
    "UW6:あ": -90,
    "UW6:カ": 303,
    "UW4:使": 204,
    "UW5:ち": 161,
    "UW1:っ": 74,
    "UW3:ど": 134,
    "TB3:109120120": -148,
    "UW3:よ": -145,
    "BW2:でき": -373,
    "UW3:電": -286,
    "BW2:いも": 373,
    "BW1:しか": 228,
    "BW1:たら": 328,
    "BW3:かっ": -386,
    "BQ4:O120109": -112,
    "UW4:込": -315,
    "UW2:お": -184,
    "UW3:ー": 99,
    "UW2:う": -44,
    "BW3:どう": 258,
    "UW4:な": 54,
    "UW5:ご": 135,
    "BW2:でし": -337,
    "UW3:光": -182,
    "UW4:み": 95,
    "UW2:ー": -30,
    "UW6:だ": -56,
    "TB3:120162162": 69,
    "UW2:た": -83,
    "TQ1:O120120120": -14,
    "UW1:す": 71,
    "TW3:てしま": -305,
    "UW3:。": 140,
    "UW3:分": 178,
    "BW1:とか": 206,
    "TQ1:U120120108": 43,
    "UW4:３": 82,
    "UW2:人": 27,
    "UW5:料": 317,
    "BW1:んで": -191,
    "UW4:？": -274,
    "UW5:た": -80,
    "TQ3:O120108108": -53,
    "UQ2:O108": 14,
    "UW5:せ": -122,
    "BW1:しい": 135,
    "UW4:物": -245,
    "UW2:思": -15,
    "UW5:ず": 179,
    "UW6:思": -109,
    "BW1:その": -159,
    "BW1:思い": -244,
    "UW4:．": -311,
    "UW6:や": 68,
    "BQ4:B120108": -105,
    "BW2:のよ": -162,
    "UW6:わ": 80,
    "BW1:るの": -148,
    "BW3:よく": 134,
    "UW2:や": -67,
    "UW2:関": 174,
    "UQ1:U109": 39,
    "TW4:ない。": 39,
    "UW4:く": -106,
    "UW6:さ": 40,
    "TW4:ことに": -160,
    "UW4:合": -148,
    "TB4:162120108": 14,
    "BW3:とて": 173,
    "UW6:れ": -14,
    "TB4:108109109": -67,
    "BB3:120162": -27,
    "BW3:すご": 173,
    "UW1:「": -53,
    "BW1:この": -91,
    "UW6:は": -26,
    "UW3:わ": -106,
    "UW4:５": 117,
    "TW4:こと。": 118,
    "UW3:真": 185,
    "UW2:く": -39,
    "BW1:うに": -90,
    "UW6:め": 118,
    "UW4:通": -132,
    "UW1:も": 13,
    "TW3:ること": -38,
    "BW2:たい": -155,
    "BW1:少し": 106,
    "TB4:120120108": 14,
    "UW3:変": 91,
    "UW2:が": 26,
    "UW5:よ": -26,
    "UW3:度": 90,
    "TB3:108108120": 26,
    "UW5:さ": -26,
    "BW3:そう": -112,
    "TW1:ことも": -13,
    "UW5:け": -39,
    "TQ3:O108162120": 52,
    "BW1:の間": 103,
    "BB2:072999": 78,
    "UW6:え": -39,
    "UW3:ご": -77,
    "BW2:りし": 52,
    "BW2:帯電": -52,
    "TW3:らない": -76,
    "TB2:108108162": 26,
    "UW1:社": 51,
    "UW4:と": -26,
    "BW3:さん": -50,
    "UW6:し": 13,
    "UW6:く": 13,
    "TQ3:O120120107": -25,
    "TW4:ことも": -39,
    "BW3:かか": 52,
    "UW5:る": 13,
    "UQ2:O109": -13,
    "BW2:にも": -25,
    "UW6:る": -13,
    "BW2:、と": -13,
    "UW3:ゃ": 13,
    "BW1:とは": -13,
    "UW1:く": 13,
    "UW4:私": 12,
  },
  wg = console.assert,
  _g = 1,
  Eg = 3,
  Ag = 0,
  Cg = 1,
  Fg = 2,
  Sg = 3,
  kg = {
    AREA: Fg,
    BASE: Fg,
    BASEFONT: Fg,
    DATALIST: Fg,
    HEAD: Fg,
    LINK: Fg,
    META: Fg,
    NOEMBED: Fg,
    NOFRAMES: Fg,
    PARAM: Fg,
    RP: Fg,
    SCRIPT: Fg,
    STYLE: Fg,
    TEMPLATE: Fg,
    TITLE: Fg,
    NOSCRIPT: Fg,
    HR: Sg,
    LISTING: Fg,
    PLAINTEXT: Fg,
    PRE: Fg,
    XMP: Fg,
    BR: Sg,
    RT: Fg,
    INPUT: Fg,
    SELECT: Fg,
    BUTTON: Fg,
    TEXTAREA: Fg,
    ABBR: Fg,
    CODE: Fg,
    IFRAME: Fg,
    TIME: Fg,
    VAR: Fg,
  },
  Dg = new Set([
    "HTML",
    "BODY",
    "ADDRESS",
    "BLOCKQUOTE",
    "CENTER",
    "DIALOG",
    "DIV",
    "FIGURE",
    "FIGCAPTION",
    "FOOTER",
    "FORM",
    "HEADER",
    "LEGEND",
    "LISTING",
    "MAIN",
    "P",
    "ARTICLE",
    "ASIDE",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "HGROUP",
    "NAV",
    "SECTION",
    "DIR",
    "DD",
    "DL",
    "DT",
    "MENU",
    "OL",
    "UL",
    "LI",
    "TABLE",
    "CAPTION",
    "COL",
    "TR",
    "TD",
    "TH",
    "FIELDSET",
    "DETAILS",
    "SUMMARY",
    "MARQUEE",
  ]);
var xg = class {
    constructor(e) {
      ((this.textNodes = []), (this.element = e));
    }
    hasText() {
      return this.textNodes.length > 0;
    }
  },
  Bg = class {
    constructor(e, t) {
      ((this.separator = "​"),
        (this.threshold = Pg),
        (this.parser_ = e),
        void 0 !== t &&
          (void 0 !== t.className && (this.className = t.className),
          void 0 !== t.separator && (this.separator = t.separator),
          void 0 !== t.threshold && (this.threshold = t.threshold)));
    }
    applyToElement(e) {
      for (const t of this.getBlocks(e)) (wg(t.hasText()), this.applyToParagraph(t));
    }
    *getBlocks(e, t) {
      if ((wg(e.nodeType === _g), this.className && e.classList.contains(this.className))) return;
      const n = (function (e) {
        const t = e.nodeName,
          n = kg[t];
        if (void 0 !== n) return n;
        if ("function" == typeof getComputedStyle) {
          const t = getComputedStyle(e);
          switch (t.whiteSpace) {
            case "nowrap":
            case "pre":
              return Fg;
          }
          const n = t.display;
          if (n) return "inline" === n ? Ag : Cg;
        }
        return Dg.has(t) ? Cg : Ag;
      })(e);
      if (n === Fg) return;
      if (n === Sg)
        return (t && t.hasText() && (yield t, (t.textNodes = [])), void wg(!e.firstChild));
      wg(n === Cg || n === Ag);
      const r = !t || n === Cg,
        u = r ? new xg(e) : t;
      wg(u);
      for (const o of e.childNodes)
        switch (o.nodeType) {
          case _g:
            for (const e of this.getBlocks(o, u)) yield e;
            break;
          case Eg:
            u.textNodes.push(o);
        }
      r && u.hasText() && (yield u);
    }
    applyToParagraph(e) {
      const t = e.textNodes;
      wg(t.length > 0);
      const n = t.map((e) => e.nodeValue).join("");
      if (/^\s*$/.test(n)) return;
      const r = this.parser_.parse(n, this.threshold);
      if ((wg(r.length > 0), wg(r.reduce((e, t) => e + t.length, 0) === n.length), r.length <= 1))
        return;
      const u = [];
      let o = 0;
      for (const i of r) (wg(i.length > 0), (o += i.length), u.push(o));
      (wg(u[0] > 0),
        wg(u[u.length - 1] === n.length),
        ++u[u.length - 1],
        wg(u.length > 1),
        this.splitTextNodes(t, u),
        this.applyBlockStyle(e.element));
    }
    splitTextNodes(e, t) {
      wg(t.length > 0);
      const n = e.reduce((e, t) => e + (t.nodeValue ? t.nodeValue.length : 0), 0);
      wg(t[t.length - 1] > n);
      let r = 0,
        u = t[0];
      wg(u > 0);
      let o = 0;
      for (const i of e) {
        const e = i.nodeValue;
        if (!e) continue;
        const n = o + e.length;
        if (u >= n) {
          o = n;
          continue;
        }
        const a = [];
        let s = 0;
        for (; u < n;) {
          const n = u - o;
          (wg(n >= s), a.push(e.substring(s, n)), (s = n), ++r, wg(t[r] > u), (u = t[r]));
        }
        (wg(a.length > 0),
          s < e.length && a.push(e.substring(s)),
          this.splitTextNode(i, a),
          (o = n));
      }
      (wg(o === n), wg(r < t.length), wg(t[r] >= n));
    }
    splitTextNode(e, t) {
      (wg(t.length > 1), wg(e.nodeValue === t.join("")));
      const n = this.separator;
      if ("string" == typeof n) return void (e.nodeValue = t.join(n));
      const r = e.ownerDocument;
      let u = [];
      for (const o of t) (o && u.push(r.createTextNode(o)), u.push(null));
      (u.pop(), (u = u.map((e) => e || n.cloneNode(!0))), e.replaceWith(...u));
    }
    applyBlockStyle(e) {
      if (this.className) return void e.classList.add(this.className);
      const t = e.style;
      ((t.wordBreak = "keep-all"), (t.overflowWrap = "break-word"));
    }
    static defineClassAs(e, t) {
      const n = e.createElement("style");
      ((n.textContent = `.${t} { word-break: keep-all; overflow-wrap: break-word; }`),
        e.head.appendChild(n));
    }
  },
  Og = (e, t) => {
    const n = Math.floor(e.length / 2);
    return t === e[n]
      ? n + 1
      : t < e[n]
        ? 1 === e.length
          ? 0
          : Og(e.slice(0, n), t)
        : 1 === e.length
          ? 1
          : n + Og(e.slice(n), t);
  },
  Pg = 1e3,
  Tg = 3,
  Ng = class e {
    constructor(e) {
      this.model = e;
    }
    static getUnicodeBlockFeature(e) {
      if (!e || "▔" === e) return "▔";
      const t = e.codePointAt(0);
      return void 0 === t ? "▔" : `${Og(bg, t)}`.padStart(3, "0");
    }
    static getFeature(t, n, r, u, o, i, a, s, l) {
      const c = e.getUnicodeBlockFeature(t),
        f = e.getUnicodeBlockFeature(n),
        d = e.getUnicodeBlockFeature(r),
        p = e.getUnicodeBlockFeature(u),
        h = e.getUnicodeBlockFeature(o),
        m = e.getUnicodeBlockFeature(i),
        g = {
          UP1: a,
          UP2: s,
          UP3: l,
          BP1: a + s,
          BP2: s + l,
          UW1: t,
          UW2: n,
          UW3: r,
          UW4: u,
          UW5: o,
          UW6: i,
          BW1: n + r,
          BW2: r + u,
          BW3: u + o,
          TW1: t + n + r,
          TW2: n + r + u,
          TW3: r + u + o,
          TW4: u + o + i,
          UB1: c,
          UB2: f,
          UB3: d,
          UB4: p,
          UB5: h,
          UB6: m,
          BB1: f + d,
          BB2: d + p,
          BB3: p + h,
          TB1: c + f + d,
          TB2: f + d + p,
          TB3: d + p + h,
          TB4: p + h + m,
          UQ1: a + c,
          UQ2: s + f,
          UQ3: l + d,
          BQ1: s + f + d,
          BQ2: s + d + p,
          BQ3: l + f + d,
          BQ4: l + d + p,
          TQ1: s + c + f + d,
          TQ2: s + f + d + p,
          TQ3: l + c + f + d,
          TQ4: l + f + d + p,
        };
      return Object.entries(g)
        .filter((e) => !e[1].includes("▔"))
        .map(([e, t]) => `${e}:${t}`);
    }
    static hasChildTextNode(e) {
      for (const t of e.childNodes) if (t.nodeType === Tg) return !0;
      return !1;
    }
    parse(t, n = Pg) {
      if ("" === t) return [];
      let r = "U",
        u = "U",
        o = "U";
      const i = [t[0]];
      for (let a = 1; a < t.length; a++) {
        const s = e
            .getFeature(
              t[a - 3] || "▔",
              t[a - 2] || "▔",
              t[a - 1],
              t[a],
              t[a + 1] || "▔",
              t[a + 2] || "▔",
              r,
              u,
              o,
            )
            .map((e) => this.model.get(e) || 0)
            .reduce((e, t) => e + t),
          l = s > 0 ? "B" : "O";
        (s > n && i.push(""), (i[i.length - 1] += t[a]), (r = u), (u = o), (o = l));
      }
      return i;
    }
    applyElement(e, t = Pg) {
      new Bg(this, {
        separator: e.ownerDocument.createElement("wbr"),
        threshold: t,
      }).applyToElement(e);
    }
    translateHTMLString(t, n = Pg) {
      if ("" === t) return t;
      const r = ((e) => new DOMParser().parseFromString(e, "text/html"))(t);
      if (e.hasChildTextNode(r.body)) {
        const e = r.createElement("span");
        (e.append(...r.body.childNodes), r.body.append(e));
      }
      return (this.applyElement(r.body.childNodes[0], n), r.body.innerHTML);
    }
  },
  Rg = (function (e) {
    return ((e[(e.left = 0)] = "left"), (e[(e.right = 1)] = "right"), e);
  })({});
function jg(e) {
  return e.replace(/_\w/g, (e) => e[1].toUpperCase());
}
var Mg = (e) => e.replace(/&nbsp;/g, " "),
  Lg = (e, t, n) => {
    if (n % 2) {
      const n = e.pop();
      return [...e, n + t];
    }
    return [...e, t];
  },
  zg = (e, t, n) => {
    if (0 === n) return [t];
    if (n % 2) return [...e, " " === t ? " " : t];
    {
      const n = e.pop();
      return [...e, n + t];
    }
  },
  Ug = (e, t, n = 0) => e.split(t).reduce(0 === n ? Lg : zg, []),
  Ig = (() => {
    const e = new RegExp(
      [
        /[\(\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u3005\u3007\u3021-\u3029\u3038-\u303B\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFA6D\uFA70-\uFAD9\u{16FE2}\u{16FE3}\u{16FF0}\u{16FF1}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B738}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}]?[\u3002\uFF01\uFF0C\uFF1A\uFF1B\uFF1F]?[ %\+\x2D-9A-Za-\{\}\xA0\xC0-\u0237\u2013\u2014\u2026]+[\)\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u3002\u3005\u3007\u3021-\u3029\u3038-\u303B\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFA6D\uFA70-\uFAD9\uFF01\uFF0C\uFF1A\uFF1B\uFF1F\u{16FE2}\u{16FE3}\u{16FF0}\u{16FF1}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B738}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}]?[\u3002\uFF01\uFF0C\uFF1A\uFF1B\uFF1F]?/gmu,
        /[\(\xAB\u201C\u275D][\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u3005\u3007\u3021-\u3029\u3038-\u303B\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFA6D\uFA70-\uFAD9\u{16FE2}\u{16FE3}\u{16FF0}\u{16FF1}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B738}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}][\0-\u2E7F\u2E9A\u2EF4-\u2EFF\u2FD6-\u3004\u3006\u3008-\u3020\u302A-\u3037\u303C-\u33FF\u4DC0-\u4DFF\uA000-\uF8FF\uFA6E\uFA6F\uFADA-\u{16FE1}\u{16FE4}-\u{16FEF}\u{16FF2}-\u{1FFFF}\u{2A6E0}-\u{2A6FF}\u{2B739}-\u{2B73F}\u{2B81E}\u{2B81F}\u{2CEA2}-\u{2CEAF}\u{2EBE1}-\u{2F7FF}\u{2FA1E}-\u{2FFFF}\u{3134B}-\u{10FFFF}]?|[\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u3005\u3007\u3021-\u3029\u3038-\u303B\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFA6D\uFA70-\uFAD9\u{16FE2}\u{16FE3}\u{16FF0}\u{16FF1}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B738}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}][\0-\u2E7F\u2E9A\u2EF4-\u2EFF\u2FD6-\u3004\u3006\u3008-\u3020\u302A-\u3037\u303C-\u33FF\u4DC0-\u4DFF\uA000-\uF8FF\uFA6E\uFA6F\uFADA-\u{16FE1}\u{16FE4}-\u{16FEF}\u{16FF2}-\u{1FFFF}\u{2A6E0}-\u{2A6FF}\u{2B739}-\u{2B73F}\u{2B81E}\u{2B81F}\u{2CEA2}-\u{2CEAF}\u{2EBE1}-\u{2F7FF}\u{2FA1E}-\u{2FFFF}\u{3134B}-\u{10FFFF}]?[\u3002\uFF01\uFF0C\uFF1A\uFF1B\uFF1F]?[\)\xBB\u201D\u275E][\u3002\uFF01\uFF0C\uFF1A\uFF1B\uFF1F]?/gmu,
        /[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CA\uA7D0\uA7D1\uA7D3\uA7D5-\uA7D9\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{10300}-\u{1031F}\u{1032D}-\u{10340}\u{10342}-\u{10349}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{103A0}-\u{103C3}\u{103C8}-\u{103CF}\u{10400}-\u{1049D}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{10570}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BA}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10860}-\u{10876}\u{10880}-\u{1089E}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{10900}-\u{10915}\u{10920}-\u{10939}\u{10980}-\u{109B7}\u{109BE}\u{109BF}\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A60}-\u{10A7C}\u{10A80}-\u{10A9C}\u{10AC0}-\u{10AC7}\u{10AC9}-\u{10AE4}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B60}-\u{10B72}\u{10B80}-\u{10B91}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10D00}-\u{10D23}\u{10E80}-\u{10EA9}\u{10EB0}\u{10EB1}\u{10F00}-\u{10F1C}\u{10F27}\u{10F30}-\u{10F45}\u{10F70}-\u{10F81}\u{10FB0}-\u{10FC4}\u{10FE0}-\u{10FF6}\u{11003}-\u{11037}\u{11071}\u{11072}\u{11075}\u{11083}-\u{110AF}\u{110D0}-\u{110E8}\u{11103}-\u{11126}\u{11144}\u{11147}\u{11150}-\u{11172}\u{11176}\u{11183}-\u{111B2}\u{111C1}-\u{111C4}\u{111DA}\u{111DC}\u{11200}-\u{11211}\u{11213}-\u{1122B}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A8}\u{112B0}-\u{112DE}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}\u{11350}\u{1135D}-\u{11361}\u{11400}-\u{11434}\u{11447}-\u{1144A}\u{1145F}-\u{11461}\u{11480}-\u{114AF}\u{114C4}\u{114C5}\u{114C7}\u{11580}-\u{115AE}\u{115D8}-\u{115DB}\u{11600}-\u{1162F}\u{11644}\u{11680}-\u{116AA}\u{116B8}\u{11700}-\u{1171A}\u{11740}-\u{11746}\u{11800}-\u{1182B}\u{118A0}-\u{118DF}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{1192F}\u{1193F}\u{11941}\u{119A0}-\u{119A7}\u{119AA}-\u{119D0}\u{119E1}\u{119E3}\u{11A00}\u{11A0B}-\u{11A32}\u{11A3A}\u{11A50}\u{11A5C}-\u{11A89}\u{11A9D}\u{11AB0}-\u{11AF8}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2E}\u{11C40}\u{11C72}-\u{11C8F}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D89}\u{11D98}\u{11EE0}-\u{11EF2}\u{11FB0}\u{12000}-\u{12399}\u{12480}-\u{12543}\u{12F90}-\u{12FF0}\u{13000}-\u{1342E}\u{14400}-\u{14646}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A70}-\u{16ABE}\u{16AD0}-\u{16AED}\u{16B00}-\u{16B2F}\u{16B40}-\u{16B43}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16E40}-\u{16E7F}\u{16F00}-\u{16F4A}\u{16F50}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{17000}-\u{187F7}\u{18800}-\u{18CD5}\u{18D00}-\u{18D08}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B122}\u{1B150}-\u{1B152}\u{1B164}-\u{1B167}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A5}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1DF00}-\u{1DF1E}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E14E}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1E800}-\u{1E8C4}\u{1E900}-\u{1E943}\u{1E94B}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B738}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}]?[ \):;\u2022\u3001\u3002\u300A-\u300D\uFF01\uFF0C\uFF1A\uFF1B\uFF1F]|[\(,1A-Za-\{\}\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CA\uA7D0\uA7D1\uA7D3\uA7D5-\uA7D9\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{10300}-\u{1031F}\u{1032D}-\u{10340}\u{10342}-\u{10349}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{103A0}-\u{103C3}\u{103C8}-\u{103CF}\u{10400}-\u{1049D}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{10570}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BA}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10860}-\u{10876}\u{10880}-\u{1089E}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{10900}-\u{10915}\u{10920}-\u{10939}\u{10980}-\u{109B7}\u{109BE}\u{109BF}\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A60}-\u{10A7C}\u{10A80}-\u{10A9C}\u{10AC0}-\u{10AC7}\u{10AC9}-\u{10AE4}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B60}-\u{10B72}\u{10B80}-\u{10B91}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10D00}-\u{10D23}\u{10E80}-\u{10EA9}\u{10EB0}\u{10EB1}\u{10F00}-\u{10F1C}\u{10F27}\u{10F30}-\u{10F45}\u{10F70}-\u{10F81}\u{10FB0}-\u{10FC4}\u{10FE0}-\u{10FF6}\u{11003}-\u{11037}\u{11071}\u{11072}\u{11075}\u{11083}-\u{110AF}\u{110D0}-\u{110E8}\u{11103}-\u{11126}\u{11144}\u{11147}\u{11150}-\u{11172}\u{11176}\u{11183}-\u{111B2}\u{111C1}-\u{111C4}\u{111DA}\u{111DC}\u{11200}-\u{11211}\u{11213}-\u{1122B}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A8}\u{112B0}-\u{112DE}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}\u{11350}\u{1135D}-\u{11361}\u{11400}-\u{11434}\u{11447}-\u{1144A}\u{1145F}-\u{11461}\u{11480}-\u{114AF}\u{114C4}\u{114C5}\u{114C7}\u{11580}-\u{115AE}\u{115D8}-\u{115DB}\u{11600}-\u{1162F}\u{11644}\u{11680}-\u{116AA}\u{116B8}\u{11700}-\u{1171A}\u{11740}-\u{11746}\u{11800}-\u{1182B}\u{118A0}-\u{118DF}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{1192F}\u{1193F}\u{11941}\u{119A0}-\u{119A7}\u{119AA}-\u{119D0}\u{119E1}\u{119E3}\u{11A00}\u{11A0B}-\u{11A32}\u{11A3A}\u{11A50}\u{11A5C}-\u{11A89}\u{11A9D}\u{11AB0}-\u{11AF8}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2E}\u{11C40}\u{11C72}-\u{11C8F}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D89}\u{11D98}\u{11EE0}-\u{11EF2}\u{11FB0}\u{12000}-\u{12399}\u{12480}-\u{12543}\u{12F90}-\u{12FF0}\u{13000}-\u{1342E}\u{14400}-\u{14646}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A70}-\u{16ABE}\u{16AD0}-\u{16AED}\u{16B00}-\u{16B2F}\u{16B40}-\u{16B43}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16E40}-\u{16E7F}\u{16F00}-\u{16F4A}\u{16F50}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{17000}-\u{187F7}\u{18800}-\u{18CD5}\u{18D00}-\u{18D08}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B122}\u{1B150}-\u{1B152}\u{1B164}-\u{1B167}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A5}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1DF00}-\u{1DF1E}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E14E}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1E800}-\u{1E8C4}\u{1E900}-\u{1E943}\u{1E94B}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B738}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}]/gmu,
        /[\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u3005\u3007\u3021-\u3029\u3038-\u303B\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFA6D\uFA70-\uFAD9\u{16FE2}\u{16FE3}\u{16FF0}\u{16FF1}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B738}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}]/gmu,
      ]
        .map((e) => e.source)
        .join("|"),
      "gum",
    );
    return (t) =>
      t
        .replace(/&nbsp;/g, " ")
        .replace(/ /g, " ")
        .match(e);
  })(),
  Wg = ["zh_cn", "zh_sg", "zh_tw"],
  $g = (e, t = 0) => {
    const n = R.strings.settings.LANGUAGE_CODE().toLowerCase();
    return Wg.includes(n)
      ? Ig(e)
      : "ja" === n
        ? new Ng(new Map(Object.entries(yg))).parse(e).map((e) => Mg(e))
        : ((e, t = 0) => {
            let n = [];
            const r =
              /(?<=[a-z\xB5\xDF-\xF6\xF8-\xFF\u0101\u0103\u0105\u0107\u0109\u010B\u010D\u010F\u0111\u0113\u0115\u0117\u0119\u011B\u011D\u011F\u0121\u0123\u0125\u0127\u0129\u012B\u012D\u012F\u0131\u0133\u0135\u0137\u0138\u013A\u013C\u013E\u0140\u0142\u0144\u0146\u0148\u0149\u014B\u014D\u014F\u0151\u0153\u0155\u0157\u0159\u015B\u015D\u015F\u0161\u0163\u0165\u0167\u0169\u016B\u016D\u016F\u0171\u0173\u0175\u0177\u017A\u017C\u017E-\u0180\u0183\u0185\u0188\u018C\u018D\u0192\u0195\u0199-\u019B\u019E\u01A1\u01A3\u01A5\u01A8\u01AA\u01AB\u01AD\u01B0\u01B4\u01B6\u01B9\u01BA\u01BD-\u01BF\u01C6\u01C9\u01CC\u01CE\u01D0\u01D2\u01D4\u01D6\u01D8\u01DA\u01DC\u01DD\u01DF\u01E1\u01E3\u01E5\u01E7\u01E9\u01EB\u01ED\u01EF\u01F0\u01F3\u01F5\u01F9\u01FB\u01FD\u01FF\u0201\u0203\u0205\u0207\u0209\u020B\u020D\u020F\u0211\u0213\u0215\u0217\u0219\u021B\u021D\u021F\u0221\u0223\u0225\u0227\u0229\u022B\u022D\u022F\u0231\u0233-\u0239\u023C\u023F\u0240\u0242\u0247\u0249\u024B\u024D\u024F-\u0293\u0295-\u02AF\u0371\u0373\u0377\u037B-\u037D\u0390\u03AC-\u03CE\u03D0\u03D1\u03D5-\u03D7\u03D9\u03DB\u03DD\u03DF\u03E1\u03E3\u03E5\u03E7\u03E9\u03EB\u03ED\u03EF-\u03F3\u03F5\u03F8\u03FB\u03FC\u0430-\u045F\u0461\u0463\u0465\u0467\u0469\u046B\u046D\u046F\u0471\u0473\u0475\u0477\u0479\u047B\u047D\u047F\u0481\u048B\u048D\u048F\u0491\u0493\u0495\u0497\u0499\u049B\u049D\u049F\u04A1\u04A3\u04A5\u04A7\u04A9\u04AB\u04AD\u04AF\u04B1\u04B3\u04B5\u04B7\u04B9\u04BB\u04BD\u04BF\u04C2\u04C4\u04C6\u04C8\u04CA\u04CC\u04CE\u04CF\u04D1\u04D3\u04D5\u04D7\u04D9\u04DB\u04DD\u04DF\u04E1\u04E3\u04E5\u04E7\u04E9\u04EB\u04ED\u04EF\u04F1\u04F3\u04F5\u04F7\u04F9\u04FB\u04FD\u04FF\u0501\u0503\u0505\u0507\u0509\u050B\u050D\u050F\u0511\u0513\u0515\u0517\u0519\u051B\u051D\u051F\u0521\u0523\u0525\u0527\u0529\u052B\u052D\u052F\u0560-\u0588\u10D0-\u10FA\u10FD-\u10FF\u13F8-\u13FD\u1C80-\u1C88\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E01\u1E03\u1E05\u1E07\u1E09\u1E0B\u1E0D\u1E0F\u1E11\u1E13\u1E15\u1E17\u1E19\u1E1B\u1E1D\u1E1F\u1E21\u1E23\u1E25\u1E27\u1E29\u1E2B\u1E2D\u1E2F\u1E31\u1E33\u1E35\u1E37\u1E39\u1E3B\u1E3D\u1E3F\u1E41\u1E43\u1E45\u1E47\u1E49\u1E4B\u1E4D\u1E4F\u1E51\u1E53\u1E55\u1E57\u1E59\u1E5B\u1E5D\u1E5F\u1E61\u1E63\u1E65\u1E67\u1E69\u1E6B\u1E6D\u1E6F\u1E71\u1E73\u1E75\u1E77\u1E79\u1E7B\u1E7D\u1E7F\u1E81\u1E83\u1E85\u1E87\u1E89\u1E8B\u1E8D\u1E8F\u1E91\u1E93\u1E95-\u1E9D\u1E9F\u1EA1\u1EA3\u1EA5\u1EA7\u1EA9\u1EAB\u1EAD\u1EAF\u1EB1\u1EB3\u1EB5\u1EB7\u1EB9\u1EBB\u1EBD\u1EBF\u1EC1\u1EC3\u1EC5\u1EC7\u1EC9\u1ECB\u1ECD\u1ECF\u1ED1\u1ED3\u1ED5\u1ED7\u1ED9\u1EDB\u1EDD\u1EDF\u1EE1\u1EE3\u1EE5\u1EE7\u1EE9\u1EEB\u1EED\u1EEF\u1EF1\u1EF3\u1EF5\u1EF7\u1EF9\u1EFB\u1EFD\u1EFF-\u1F07\u1F10-\u1F15\u1F20-\u1F27\u1F30-\u1F37\u1F40-\u1F45\u1F50-\u1F57\u1F60-\u1F67\u1F70-\u1F7D\u1F80-\u1F87\u1F90-\u1F97\u1FA0-\u1FA7\u1FB0-\u1FB4\u1FB6\u1FB7\u1FBE\u1FC2-\u1FC4\u1FC6\u1FC7\u1FD0-\u1FD3\u1FD6\u1FD7\u1FE0-\u1FE7\u1FF2-\u1FF4\u1FF6\u1FF7\u210A\u210E\u210F\u2113\u212F\u2134\u2139\u213C\u213D\u2146-\u2149\u214E\u2184\u2C30-\u2C5F\u2C61\u2C65\u2C66\u2C68\u2C6A\u2C6C\u2C71\u2C73\u2C74\u2C76-\u2C7B\u2C81\u2C83\u2C85\u2C87\u2C89\u2C8B\u2C8D\u2C8F\u2C91\u2C93\u2C95\u2C97\u2C99\u2C9B\u2C9D\u2C9F\u2CA1\u2CA3\u2CA5\u2CA7\u2CA9\u2CAB\u2CAD\u2CAF\u2CB1\u2CB3\u2CB5\u2CB7\u2CB9\u2CBB\u2CBD\u2CBF\u2CC1\u2CC3\u2CC5\u2CC7\u2CC9\u2CCB\u2CCD\u2CCF\u2CD1\u2CD3\u2CD5\u2CD7\u2CD9\u2CDB\u2CDD\u2CDF\u2CE1\u2CE3\u2CE4\u2CEC\u2CEE\u2CF3\u2D00-\u2D25\u2D27\u2D2D\uA641\uA643\uA645\uA647\uA649\uA64B\uA64D\uA64F\uA651\uA653\uA655\uA657\uA659\uA65B\uA65D\uA65F\uA661\uA663\uA665\uA667\uA669\uA66B\uA66D\uA681\uA683\uA685\uA687\uA689\uA68B\uA68D\uA68F\uA691\uA693\uA695\uA697\uA699\uA69B\uA723\uA725\uA727\uA729\uA72B\uA72D\uA72F-\uA731\uA733\uA735\uA737\uA739\uA73B\uA73D\uA73F\uA741\uA743\uA745\uA747\uA749\uA74B\uA74D\uA74F\uA751\uA753\uA755\uA757\uA759\uA75B\uA75D\uA75F\uA761\uA763\uA765\uA767\uA769\uA76B\uA76D\uA76F\uA771-\uA778\uA77A\uA77C\uA77F\uA781\uA783\uA785\uA787\uA78C\uA78E\uA791\uA793-\uA795\uA797\uA799\uA79B\uA79D\uA79F\uA7A1\uA7A3\uA7A5\uA7A7\uA7A9\uA7AF\uA7B5\uA7B7\uA7B9\uA7BB\uA7BD\uA7BF\uA7C1\uA7C3\uA7C8\uA7CA\uA7D1\uA7D3\uA7D5\uA7D7\uA7D9\uA7F6\uA7FA\uAB30-\uAB5A\uAB60-\uAB68\uAB70-\uABBF\uFB00-\uFB06\uFB13-\uFB17\uFF41-\uFF5A\u{10428}-\u{1044F}\u{104D8}-\u{104FB}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{10CC0}-\u{10CF2}\u{118C0}-\u{118DF}\u{16E60}-\u{16E7F}\u{1D41A}-\u{1D433}\u{1D44E}-\u{1D454}\u{1D456}-\u{1D467}\u{1D482}-\u{1D49B}\u{1D4B6}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D4CF}\u{1D4EA}-\u{1D503}\u{1D51E}-\u{1D537}\u{1D552}-\u{1D56B}\u{1D586}-\u{1D59F}\u{1D5BA}-\u{1D5D3}\u{1D5EE}-\u{1D607}\u{1D622}-\u{1D63B}\u{1D656}-\u{1D66F}\u{1D68A}-\u{1D6A5}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6E1}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D71B}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D755}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D78F}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7C9}\u{1D7CB}\u{1DF00}-\u{1DF09}\u{1DF0B}-\u{1DF1E}\u{1E922}-\u{1E943}])(\x2D)(?=[a-z\xB5\xDF-\xF6\xF8-\xFF\u0101\u0103\u0105\u0107\u0109\u010B\u010D\u010F\u0111\u0113\u0115\u0117\u0119\u011B\u011D\u011F\u0121\u0123\u0125\u0127\u0129\u012B\u012D\u012F\u0131\u0133\u0135\u0137\u0138\u013A\u013C\u013E\u0140\u0142\u0144\u0146\u0148\u0149\u014B\u014D\u014F\u0151\u0153\u0155\u0157\u0159\u015B\u015D\u015F\u0161\u0163\u0165\u0167\u0169\u016B\u016D\u016F\u0171\u0173\u0175\u0177\u017A\u017C\u017E-\u0180\u0183\u0185\u0188\u018C\u018D\u0192\u0195\u0199-\u019B\u019E\u01A1\u01A3\u01A5\u01A8\u01AA\u01AB\u01AD\u01B0\u01B4\u01B6\u01B9\u01BA\u01BD-\u01BF\u01C6\u01C9\u01CC\u01CE\u01D0\u01D2\u01D4\u01D6\u01D8\u01DA\u01DC\u01DD\u01DF\u01E1\u01E3\u01E5\u01E7\u01E9\u01EB\u01ED\u01EF\u01F0\u01F3\u01F5\u01F9\u01FB\u01FD\u01FF\u0201\u0203\u0205\u0207\u0209\u020B\u020D\u020F\u0211\u0213\u0215\u0217\u0219\u021B\u021D\u021F\u0221\u0223\u0225\u0227\u0229\u022B\u022D\u022F\u0231\u0233-\u0239\u023C\u023F\u0240\u0242\u0247\u0249\u024B\u024D\u024F-\u0293\u0295-\u02AF\u0371\u0373\u0377\u037B-\u037D\u0390\u03AC-\u03CE\u03D0\u03D1\u03D5-\u03D7\u03D9\u03DB\u03DD\u03DF\u03E1\u03E3\u03E5\u03E7\u03E9\u03EB\u03ED\u03EF-\u03F3\u03F5\u03F8\u03FB\u03FC\u0430-\u045F\u0461\u0463\u0465\u0467\u0469\u046B\u046D\u046F\u0471\u0473\u0475\u0477\u0479\u047B\u047D\u047F\u0481\u048B\u048D\u048F\u0491\u0493\u0495\u0497\u0499\u049B\u049D\u049F\u04A1\u04A3\u04A5\u04A7\u04A9\u04AB\u04AD\u04AF\u04B1\u04B3\u04B5\u04B7\u04B9\u04BB\u04BD\u04BF\u04C2\u04C4\u04C6\u04C8\u04CA\u04CC\u04CE\u04CF\u04D1\u04D3\u04D5\u04D7\u04D9\u04DB\u04DD\u04DF\u04E1\u04E3\u04E5\u04E7\u04E9\u04EB\u04ED\u04EF\u04F1\u04F3\u04F5\u04F7\u04F9\u04FB\u04FD\u04FF\u0501\u0503\u0505\u0507\u0509\u050B\u050D\u050F\u0511\u0513\u0515\u0517\u0519\u051B\u051D\u051F\u0521\u0523\u0525\u0527\u0529\u052B\u052D\u052F\u0560-\u0588\u10D0-\u10FA\u10FD-\u10FF\u13F8-\u13FD\u1C80-\u1C88\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E01\u1E03\u1E05\u1E07\u1E09\u1E0B\u1E0D\u1E0F\u1E11\u1E13\u1E15\u1E17\u1E19\u1E1B\u1E1D\u1E1F\u1E21\u1E23\u1E25\u1E27\u1E29\u1E2B\u1E2D\u1E2F\u1E31\u1E33\u1E35\u1E37\u1E39\u1E3B\u1E3D\u1E3F\u1E41\u1E43\u1E45\u1E47\u1E49\u1E4B\u1E4D\u1E4F\u1E51\u1E53\u1E55\u1E57\u1E59\u1E5B\u1E5D\u1E5F\u1E61\u1E63\u1E65\u1E67\u1E69\u1E6B\u1E6D\u1E6F\u1E71\u1E73\u1E75\u1E77\u1E79\u1E7B\u1E7D\u1E7F\u1E81\u1E83\u1E85\u1E87\u1E89\u1E8B\u1E8D\u1E8F\u1E91\u1E93\u1E95-\u1E9D\u1E9F\u1EA1\u1EA3\u1EA5\u1EA7\u1EA9\u1EAB\u1EAD\u1EAF\u1EB1\u1EB3\u1EB5\u1EB7\u1EB9\u1EBB\u1EBD\u1EBF\u1EC1\u1EC3\u1EC5\u1EC7\u1EC9\u1ECB\u1ECD\u1ECF\u1ED1\u1ED3\u1ED5\u1ED7\u1ED9\u1EDB\u1EDD\u1EDF\u1EE1\u1EE3\u1EE5\u1EE7\u1EE9\u1EEB\u1EED\u1EEF\u1EF1\u1EF3\u1EF5\u1EF7\u1EF9\u1EFB\u1EFD\u1EFF-\u1F07\u1F10-\u1F15\u1F20-\u1F27\u1F30-\u1F37\u1F40-\u1F45\u1F50-\u1F57\u1F60-\u1F67\u1F70-\u1F7D\u1F80-\u1F87\u1F90-\u1F97\u1FA0-\u1FA7\u1FB0-\u1FB4\u1FB6\u1FB7\u1FBE\u1FC2-\u1FC4\u1FC6\u1FC7\u1FD0-\u1FD3\u1FD6\u1FD7\u1FE0-\u1FE7\u1FF2-\u1FF4\u1FF6\u1FF7\u210A\u210E\u210F\u2113\u212F\u2134\u2139\u213C\u213D\u2146-\u2149\u214E\u2184\u2C30-\u2C5F\u2C61\u2C65\u2C66\u2C68\u2C6A\u2C6C\u2C71\u2C73\u2C74\u2C76-\u2C7B\u2C81\u2C83\u2C85\u2C87\u2C89\u2C8B\u2C8D\u2C8F\u2C91\u2C93\u2C95\u2C97\u2C99\u2C9B\u2C9D\u2C9F\u2CA1\u2CA3\u2CA5\u2CA7\u2CA9\u2CAB\u2CAD\u2CAF\u2CB1\u2CB3\u2CB5\u2CB7\u2CB9\u2CBB\u2CBD\u2CBF\u2CC1\u2CC3\u2CC5\u2CC7\u2CC9\u2CCB\u2CCD\u2CCF\u2CD1\u2CD3\u2CD5\u2CD7\u2CD9\u2CDB\u2CDD\u2CDF\u2CE1\u2CE3\u2CE4\u2CEC\u2CEE\u2CF3\u2D00-\u2D25\u2D27\u2D2D\uA641\uA643\uA645\uA647\uA649\uA64B\uA64D\uA64F\uA651\uA653\uA655\uA657\uA659\uA65B\uA65D\uA65F\uA661\uA663\uA665\uA667\uA669\uA66B\uA66D\uA681\uA683\uA685\uA687\uA689\uA68B\uA68D\uA68F\uA691\uA693\uA695\uA697\uA699\uA69B\uA723\uA725\uA727\uA729\uA72B\uA72D\uA72F-\uA731\uA733\uA735\uA737\uA739\uA73B\uA73D\uA73F\uA741\uA743\uA745\uA747\uA749\uA74B\uA74D\uA74F\uA751\uA753\uA755\uA757\uA759\uA75B\uA75D\uA75F\uA761\uA763\uA765\uA767\uA769\uA76B\uA76D\uA76F\uA771-\uA778\uA77A\uA77C\uA77F\uA781\uA783\uA785\uA787\uA78C\uA78E\uA791\uA793-\uA795\uA797\uA799\uA79B\uA79D\uA79F\uA7A1\uA7A3\uA7A5\uA7A7\uA7A9\uA7AF\uA7B5\uA7B7\uA7B9\uA7BB\uA7BD\uA7BF\uA7C1\uA7C3\uA7C8\uA7CA\uA7D1\uA7D3\uA7D5\uA7D7\uA7D9\uA7F6\uA7FA\uAB30-\uAB5A\uAB60-\uAB68\uAB70-\uABBF\uFB00-\uFB06\uFB13-\uFB17\uFF41-\uFF5A\u{10428}-\u{1044F}\u{104D8}-\u{104FB}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{10CC0}-\u{10CF2}\u{118C0}-\u{118DF}\u{16E60}-\u{16E7F}\u{1D41A}-\u{1D433}\u{1D44E}-\u{1D454}\u{1D456}-\u{1D467}\u{1D482}-\u{1D49B}\u{1D4B6}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D4CF}\u{1D4EA}-\u{1D503}\u{1D51E}-\u{1D537}\u{1D552}-\u{1D56B}\u{1D586}-\u{1D59F}\u{1D5BA}-\u{1D5D3}\u{1D5EE}-\u{1D607}\u{1D622}-\u{1D63B}\u{1D656}-\u{1D66F}\u{1D68A}-\u{1D6A5}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6E1}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D71B}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D755}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D78F}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7C9}\u{1D7CB}\u{1DF00}-\u{1DF09}\u{1DF0B}-\u{1DF1E}\u{1E922}-\u{1E943}])/gu;
            return (Ug(Mg(e), /( )/, t).forEach((e) => (n = n.concat(Ug(e, r, 0)))), n);
          })(e, t);
  },
  Vg = (e, t, n) => e.split(/%\((.*?)\)(?:[sd])?/g).map((e) => (n && e in n ? n[e] : $g(e, t)));
var Hg = (0, le.forwardRef)(function (
    {
      src: e,
      className: t,
      autoplay: n = !1,
      style: r,
      loop: u = !1,
      isPrebufferKeyframes: o,
      keyframesNameConfig: i,
      onClick: a,
      ...s
    },
    l,
  ) {
    const c = l,
      f = (0, le.useRef)(null);
    return (
      qa(() => {
        let e = !1;
        return Xe.onDisplayChanged((t, n) => {
          const r = f.current;
          r && (n === Ke.hidden ? ((e = r.paused), r.pause()) : e || n !== Ke.shown || r.play());
        });
      }),
      qa(() => {
        let e = !1;
        return Ie((t) => {
          const n = f.current;
          n && (t ? ((e = n.paused), n.pause()) : e || n.play());
        });
      }),
      (0, le.useEffect)(
        () =>
          ta(() => {
            const e = f.current;
            if (!c || !e || !o) return void (e?.cohFastSeek && (e.cohFastSeek = !1));
            const t = e.cohGetKeyframeTimestamps ? e.cohGetKeyframeTimestamps() : [];
            t.length > 0
              ? ((e.cohFastSeek = !0),
                t.map((t) => {
                  e?.cohPrebufferKeyframe && e.cohPrebufferKeyframe(t);
                }))
              : console.warn("Can't prebuffered keyframes, keyframes was not found");
          }),
        [o, c],
      ),
      (0, le.useEffect)(() => {
        if (c && f.current) {
          const e = { changeTimeHandlers: [], changeKeyframeHandlers: [], changeTimeLoop: Ot },
            t = () => {
              let t = 0;
              const [n, r] = (function (e) {
                let t = 0;
                return [
                  function n() {
                    (e(), (t = requestAnimationFrame(n)));
                  },
                  function () {
                    cancelAnimationFrame(t);
                  },
                ];
              })(() => {
                if (f.current) {
                  const { currentTime: n, duration: r } = f.current;
                  if (
                    (t !== n &&
                      (e.changeTimeHandlers.forEach((e) => e({ currentTime: n, duration: r })),
                      (t = n)),
                    f.current.paused || !c || !o)
                  )
                    return;
                  const u = f.current.cohGetKeyframeTimestamps
                    ? f.current.cohGetKeyframeTimestamps()
                    : [];
                  u.forEach((t, r) => {
                    void 0 !== u[r] &&
                      n > u[r] - 0.02 &&
                      n < u[r] &&
                      e.changeKeyframeHandlers.forEach((e) => {
                        const n = Object.keys(i ?? {})[r];
                        return e({ time: t, name: `${i ? n : `Point_${r}`}` });
                      });
                  });
                }
              });
              return (n(), r);
            };
          e.changeTimeLoop = t();
          const n = (t) => (
              e.changeTimeHandlers.push(t),
              () => {
                const { changeTimeHandlers: n } = e,
                  r = n.indexOf(t);
                r < 0
                  ? console.warn(
                      "Can't unsubscribe changeTimeHandler, this reference was not found",
                    )
                  : n.splice(r, 1);
              }
            ),
            r = (t) => (
              e.changeKeyframeHandlers.push(t),
              () => {
                const { changeKeyframeHandlers: n } = e,
                  r = n.indexOf(t);
                r < 0
                  ? console.warn(
                      "Can't unsubscribe changeKeyframeHandlers, this reference was not found",
                    )
                  : n.splice(r, 1);
              }
            ),
            u = () => f.current?.currentTime,
            a = () => f.current?.duration,
            s = (e) => {
              f.current && (f.current.currentTime = St(0, f.current.duration, e));
            },
            l = () => f.current?.play(),
            d = () => f.current?.pause(),
            p = () => {
              (d(), s(0));
            },
            h = () =>
              f.current?.cohGetKeyframeTimestamps ? f.current.cohGetKeyframeTimestamps() : [],
            m = (e) => {
              (s(e), l());
            },
            g = (e) => {
              (s(e), d());
            },
            v = () => {
              ((e.changeTimeHandlers = []), (e.changeKeyframeHandlers = []), e.changeTimeLoop?.());
            },
            b = (e, t) => (
              f.current?.addEventListener(e, t),
              () => f.current?.removeEventListener(e, t)
            ),
            y = (e, t) => (
              f.current?.removeEventListener(e, t),
              () => f.current?.removeEventListener(e, t)
            );
          return (
            (c.current = {
              on: b,
              off: y,
              play: l,
              pause: d,
              stop: p,
              cleanup: v,
              getCurrentTime: u,
              getDuration: a,
              getCachedKeyframes: h,
              goToAndPlay: m,
              goToAndStop: g,
              setCurrentTime: s,
              domRef: f.current,
              onChangeTime: n,
              onKeyframes: r,
            }),
            () => {
              (v(), (c.current = null));
            }
          );
        }
      }, [i, c, o]),
      (0, le.useEffect)(() => {
        f.current && n && f.current.play();
      }, [n, u]),
      Qa(() => {
        f.current?.pause();
      }),
      (0, ka.jsx)("video", { src: e, className: t, style: r, loop: u, ref: f, onClick: a, ...s })
    );
  }),
  qg = (0, le.memo)(Hg),
  Qg = "Formattext_bb80854d",
  Gg = ({
    binding: e,
    text: t = "",
    classMix: n,
    alignment: r = Rg.left,
    formatWithBrackets: u,
  }) => {
    return null === t
      ? (console.error("FormatText was supplied with 'null'"), null)
      : (0, ka.jsx)(le.Fragment, {
          children: (u && e
            ? ((o = t), (i = e), o.replace(/\{\w+\}/g, (e) => String(i[e.slice(1, -1)])))
            : t
          )
            .split("\n")
            .map((t, u) =>
              (0, ka.jsx)(
                "div",
                {
                  className: (0, Xp.default)(Qg, n),
                  children: Vg(t, r, e).map((e, t) =>
                    (0, ka.jsx)(le.Fragment, { children: e }, `${t}-${e}`),
                  ),
                },
                `${t}-${u}`,
              ),
            ),
        });
    var o, i;
  },
  Kg = n((e) => {}),
  Xg =
    (n((e, t) => {
      t.exports = Kg();
    })(),
    e({
      $DEVCOMP: () => wv,
      $PROXY: () => vv,
      $TRACK: () => yv,
      DEV: () => {},
      ErrorBoundary: () => uy,
      For: () => Zb,
      Index: () => Jb,
      Match: () => ny,
      Show: () => ey,
      Suspense: () => sy,
      SuspenseList: () => ay,
      Switch: () => ty,
      batch: () => qv,
      cancelCallback: () => fv,
      catchError: () => Yv,
      children: () => lb,
      createComponent: () => Ub,
      createComputed: () => Lv,
      createContext: () => ab,
      createDeferred: () => Vv,
      createEffect: () => Uv,
      createMemo: () => Wv,
      createReaction: () => Iv,
      createRenderEffect: () => zv,
      createResource: () => $v,
      createRoot: () => jv,
      createSelector: () => Hv,
      createSignal: () => Mv,
      createUniqueId: () => Kb,
      enableExternalSource: () => fb,
      enableHydration: () => zb,
      enableScheduling: () => tb,
      equalFn: () => gv,
      from: () => Tb,
      getListener: () => Zv,
      getOwner: () => Jv,
      indexArray: () => Mb,
      lazy: () => Qb,
      mapArray: () => jb,
      mergeProps: () => Hb,
      observable: () => Pb,
      on: () => Gv,
      onCleanup: () => Xv,
      onError: () => Bb,
      onMount: () => Kv,
      requestCallback: () => cv,
      resetErrorBoundaries: () => ry,
      runWithOwner: () => eb,
      sharedConfig: () => pv,
      splitProps: () => qb,
      startTransition: () => nb,
      untrack: () => Qv,
      useContext: () => sb,
      useTransition: () => ib,
    })),
  Yg = 1,
  Zg = !1,
  Jg = !1,
  ev = [],
  tv = null,
  nv = null,
  rv = 5,
  uv = 0,
  ov = 300,
  iv = 0,
  av = null,
  sv = null,
  lv = 1073741823;
function cv(e, t) {
  av ||
    (function () {
      const e = new MessageChannel(),
        t = e.port1,
        n = e.port2;
      if (
        ("function" == typeof t.unref && t.unref(),
        "function" == typeof n.unref && n.unref(),
        (av = () => n.postMessage(null)),
        (t.onmessage = () => {
          if (null !== sv) {
            const t = performance.now();
            ((uv = t + rv), (iv = t + ov));
            try {
              sv(t) ? n.postMessage(null) : (sv = null);
            } catch (e) {
              throw (n.postMessage(null), e);
            }
          }
        }),
        navigator && navigator.scheduling && navigator.scheduling.isInputPending)
      ) {
        const e = navigator.scheduling;
        nv = () => {
          const t = performance.now();
          return t >= uv && (!!e.isInputPending() || t >= iv);
        };
      } else nv = () => performance.now() >= uv;
    })();
  let n = performance.now(),
    r = lv;
  t && t.timeout && (r = t.timeout);
  const u = { id: Yg++, fn: e, startTime: n, expirationTime: n + r };
  return (
    (function (e, t) {
      e.splice(
        (function () {
          let n = 0,
            r = e.length - 1;
          for (; n <= r;) {
            const u = (r + n) >> 1,
              o = t.expirationTime - e[u].expirationTime;
            if (o > 0) n = u + 1;
            else {
              if (!(o < 0)) return u;
              r = u - 1;
            }
          }
          return n;
        })(),
        0,
        t,
      );
    })(ev, u),
    Zg || Jg || ((Zg = !0), (sv = dv), av()),
    u
  );
}
function fv(e) {
  e.fn = null;
}
function dv(e) {
  ((Zg = !1), (Jg = !0));
  try {
    return (function (e) {
      let t = e;
      tv = ev[0] || null;
      for (; null !== tv && !(tv.expirationTime > t && nv());) {
        const e = tv.fn;
        (null !== e
          ? ((tv.fn = null),
            e(tv.expirationTime <= t),
            (t = performance.now()),
            tv === ev[0] && ev.shift())
          : ev.shift(),
          (tv = ev[0] || null));
      }
      return null !== tv;
    })(e);
  } finally {
    ((tv = null), (Jg = !1));
  }
}
var pv = {
  context: void 0,
  registry: void 0,
  effects: void 0,
  done: !1,
  getContextId() {
    return hv(this.context.count);
  },
  getNextContextId() {
    return hv(this.context.count++);
  },
};
function hv(e) {
  const t = String(e),
    n = t.length - 1;
  return pv.context.id + (n ? String.fromCharCode(96 + n) : "") + t;
}
function mv(e) {
  pv.context = e;
}
var gv = (e, t) => e === t,
  vv = Symbol("solid-proxy"),
  bv = "function" == typeof Proxy,
  yv = Symbol("solid-track"),
  wv = Symbol("solid-dev-component"),
  _v = { equals: gv },
  Ev = null,
  Av = yb,
  Cv = 1,
  Fv = 2,
  Sv = { owned: null, cleanups: null, context: null, owner: null },
  kv = {},
  Dv = null,
  xv = null,
  Bv = null,
  Ov = null,
  Pv = null,
  Tv = null,
  Nv = null,
  Rv = 0;
function jv(e, t) {
  const n = Pv,
    r = Dv,
    u = 0 === e.length,
    o = void 0 === t ? r : t,
    i = u ? Sv : { owned: null, cleanups: null, context: o ? o.context : null, owner: o },
    a = u ? e : () => e(() => Qv(() => Ab(i)));
  ((Dv = i), (Pv = null));
  try {
    return bb(a, !0);
  } finally {
    ((Pv = n), (Dv = r));
  }
}
function Mv(e, t) {
  const n = {
    value: e,
    observers: null,
    observerSlots: null,
    comparator: (t = t ? Object.assign({}, _v, t) : _v).equals || void 0,
  };
  return [
    db.bind(n),
    (e) => (
      "function" == typeof e &&
        (e = xv && xv.running && xv.sources.has(n) ? e(n.tValue) : e(n.value)),
      pb(n, e)
    ),
  ];
}
function Lv(e, t, n) {
  const r = gb(e, t, !0, Cv);
  Bv && xv && xv.running ? Tv.push(r) : hb(r);
}
function zv(e, t, n) {
  const r = gb(e, t, !1, Cv);
  Bv && xv && xv.running ? Tv.push(r) : hb(r);
}
function Uv(e, t, n) {
  Av = wb;
  const r = gb(e, t, !1, Cv),
    u = rb && sb(rb);
  (u && (r.suspense = u), (n && n.render) || (r.user = !0), Nv ? Nv.push(r) : hb(r));
}
function Iv(e, t) {
  let n;
  const r = gb(
      () => {
        (n ? n() : Qv(e), (n = void 0));
      },
      void 0,
      !1,
      0,
    ),
    u = rb && sb(rb);
  return (
    u && (r.suspense = u),
    (r.user = !0),
    (e) => {
      ((n = e), hb(r));
    }
  );
}
function Wv(e, t, n) {
  n = n ? Object.assign({}, _v, n) : _v;
  const r = gb(e, t, !0, 0);
  return (
    (r.observers = null),
    (r.observerSlots = null),
    (r.comparator = n.equals || void 0),
    Bv && xv && xv.running ? ((r.tState = Cv), Tv.push(r)) : hb(r),
    db.bind(r)
  );
}
function $v(e, t, n) {
  let r, u, o;
  "function" == typeof t ? ((r = e), (u = t), (o = n || {})) : ((r = !0), (u = e), (o = t || {}));
  let i = null,
    a = kv,
    s = null,
    l = !1,
    c = !1,
    f = "initialValue" in o,
    d = "function" == typeof r && Wv(r);
  const p = new Set(),
    [h, m] = (o.storage || Mv)(o.initialValue),
    [g, v] = Mv(void 0),
    [b, y] = Mv(void 0, { equals: !1 }),
    [w, _] = Mv(f ? "ready" : "unresolved");
  function E(e, t, n, r) {
    return (
      i === e &&
        ((i = null),
        void 0 !== r && (f = !0),
        (e !== a && t !== a) ||
          !o.onHydrated ||
          queueMicrotask(() => o.onHydrated(r, { value: t })),
        (a = kv),
        xv && e && l
          ? (xv.promises.delete(e),
            (l = !1),
            bb(() => {
              ((xv.running = !0), A(t, n));
            }, !1))
          : A(t, n)),
      t
    );
  }
  function A(e, t) {
    bb(() => {
      (void 0 === t && m(() => e), _(void 0 !== t ? "errored" : f ? "ready" : "unresolved"), v(t));
      for (const e of p.keys()) e.decrement();
      p.clear();
    }, !1);
  }
  function C() {
    const e = rb && sb(rb),
      t = h(),
      n = g();
    if (void 0 !== n && !i) throw n;
    return (
      Pv &&
        !Pv.user &&
        e &&
        Lv(() => {
          (b(),
            i &&
              (e.resolved && xv && l ? xv.promises.add(i) : p.has(e) || (e.increment(), p.add(e))));
        }),
      t
    );
  }
  function F(e = !0) {
    if (!1 !== e && c) return;
    c = !1;
    const t = d ? d() : r;
    if (((l = xv && xv.running), null == t || !1 === t)) return void E(i, Qv(h));
    let n;
    xv && i && xv.promises.delete(i);
    const o =
      a !== kv
        ? a
        : Qv(() => {
            try {
              return u(t, { value: h(), refetching: e });
            } catch (r) {
              n = r;
            }
          });
    var s;
    if (void 0 === n)
      return (s = o) && "object" == typeof s && "then" in s
        ? ((i = o),
          "v" in o
            ? (1 === o.s ? E(i, o.v, void 0, t) : E(i, void 0, Fb(o.v), t), o)
            : ((c = !0),
              queueMicrotask(() => (c = !1)),
              bb(() => {
                (_(f ? "refreshing" : "pending"), y());
              }, !1),
              o.then(
                (e) => E(o, e, void 0, t),
                (e) => E(o, void 0, Fb(e), t),
              )))
        : (E(i, o, void 0, t), o);
    E(i, void 0, Fb(n), t);
  }
  (pv.context &&
    ((s = pv.getNextContextId()),
    "initial" === o.ssrLoadFrom ? (a = o.initialValue) : pv.load && pv.has(s) && (a = pv.load(s))),
    Object.defineProperties(C, {
      state: { get: () => w() },
      error: { get: () => g() },
      loading: {
        get() {
          const e = w();
          return "pending" === e || "refreshing" === e;
        },
      },
      latest: {
        get() {
          if (!f) return C();
          const e = g();
          if (e && !i) throw e;
          return h();
        },
      },
    }));
  let S = Dv;
  return (
    d ? Lv(() => ((S = Dv), F(!1))) : F(!1),
    [C, { refetch: (e) => eb(S, () => F(e)), mutate: m }]
  );
}
function Vv(e, t) {
  let n,
    r = t ? t.timeoutMs : void 0;
  const u = gb(
      () => (
        (n && n.fn) || (n = cv(() => i(() => u.value), void 0 !== r ? { timeout: r } : void 0)),
        e()
      ),
      void 0,
      !0,
    ),
    [o, i] = Mv(xv && xv.running && xv.sources.has(u) ? u.tValue : u.value, t);
  return (hb(u), i(() => (xv && xv.running && xv.sources.has(u) ? u.tValue : u.value)), o);
}
function Hv(e, t = gv, n) {
  const r = new Map(),
    u = gb(
      (n) => {
        const u = e();
        for (const [e, o] of r.entries())
          if (t(e, u) !== t(e, n))
            for (const t of o.values()) ((t.state = Cv), t.pure ? Tv.push(t) : Nv.push(t));
        return u;
      },
      void 0,
      !0,
      Cv,
    );
  return (
    hb(u),
    (e) => {
      const n = Pv;
      if (n) {
        let t;
        ((t = r.get(e)) ? t.add(n) : r.set(e, (t = new Set([n]))),
          Xv(() => {
            (t.delete(n), !t.size && r.delete(e));
          }));
      }
      return t(e, xv && xv.running && xv.sources.has(u) ? u.tValue : u.value);
    }
  );
}
function qv(e) {
  return bb(e, !1);
}
function Qv(e) {
  if (!Ov && null === Pv) return e();
  const t = Pv;
  Pv = null;
  try {
    return Ov ? Ov.untrack(e) : e();
  } finally {
    Pv = t;
  }
}
function Gv(e, t, n) {
  const r = Array.isArray(e);
  let u,
    o = n && n.defer;
  return (n) => {
    let i;
    if (r) {
      i = Array(e.length);
      for (let t = 0; t < e.length; t++) i[t] = e[t]();
    } else i = e();
    if (o) return ((o = !1), n);
    const a = Qv(() => t(i, u, n));
    return ((u = i), a);
  };
}
function Kv(e) {
  Uv(() => Qv(e));
}
function Xv(e) {
  return (null === Dv || (null === Dv.cleanups ? (Dv.cleanups = [e]) : Dv.cleanups.push(e)), e);
}
function Yv(e, t) {
  (Ev || (Ev = Symbol("error")),
    ((Dv = gb(void 0, void 0, !0)).context = { ...Dv.context, [Ev]: [t] }),
    xv && xv.running && xv.sources.add(Dv));
  try {
    return e();
  } catch (n) {
    kb(n);
  } finally {
    Dv = Dv.owner;
  }
}
function Zv() {
  return Pv;
}
function Jv() {
  return Dv;
}
function eb(e, t) {
  const n = Dv,
    r = Pv;
  ((Dv = e), (Pv = null));
  try {
    return bb(t, !0);
  } catch (u) {
    kb(u);
  } finally {
    ((Dv = n), (Pv = r));
  }
}
function tb(e = cv) {
  Bv = e;
}
function nb(e) {
  if (xv && xv.running) return (e(), xv.done);
  const t = Pv,
    n = Dv;
  return Promise.resolve().then(() => {
    let r;
    return (
      (Pv = t),
      (Dv = n),
      (Bv || rb) &&
        ((r =
          xv ||
          (xv = {
            sources: new Set(),
            effects: [],
            promises: new Set(),
            disposed: new Set(),
            queue: new Set(),
            running: !0,
          })),
        r.done || (r.done = new Promise((e) => (r.resolve = e))),
        (r.running = !0)),
      bb(e, !1),
      (Pv = Dv = null),
      r ? r.done : void 0
    );
  });
}
var rb,
  [ub, ob] = Mv(!1);
function ib() {
  return [ub, nb];
}
function ab(e, t) {
  const n = Symbol("context");
  return { id: n, Provider: xb(n), defaultValue: e };
}
function sb(e) {
  let t;
  return Dv && Dv.context && void 0 !== (t = Dv.context[e.id]) ? t : e.defaultValue;
}
function lb(e) {
  const t = Wv(e),
    n = Wv(() => Db(t()));
  return (
    (n.toArray = () => {
      const e = n();
      return Array.isArray(e) ? e : null != e ? [e] : [];
    }),
    n
  );
}
function cb() {
  return rb || (rb = ab());
}
function fb(e, t = (e) => e()) {
  if (Ov) {
    const { factory: n, untrack: r } = Ov;
    Ov = {
      factory: (t, r) => {
        const u = n(t, r),
          o = e((e) => u.track(e), r);
        return {
          track: (e) => o.track(e),
          dispose() {
            (o.dispose(), u.dispose());
          },
        };
      },
      untrack: (e) => r(() => t(e)),
    };
  } else Ov = { factory: e, untrack: t };
}
function db() {
  const e = xv && xv.running;
  if (this.sources && (e ? this.tState : this.state))
    if ((e ? this.tState : this.state) === Cv) hb(this);
    else {
      const e = Tv;
      ((Tv = null), bb(() => _b(this), !1), (Tv = e));
    }
  if (Pv) {
    const e = this.observers;
    if (!e || e[e.length - 1] !== Pv) {
      const t = e ? e.length : 0;
      (Pv.sources
        ? (Pv.sources.push(this), Pv.sourceSlots.push(t))
        : ((Pv.sources = [this]), (Pv.sourceSlots = [t])),
        e
          ? (e.push(Pv), this.observerSlots.push(Pv.sources.length - 1))
          : ((this.observers = [Pv]), (this.observerSlots = [Pv.sources.length - 1])));
    }
  }
  return e && xv.sources.has(this) ? this.tValue : this.value;
}
function pb(e, t, n) {
  let r = xv && xv.running && xv.sources.has(e) ? e.tValue : e.value;
  if (!e.comparator || !e.comparator(r, t)) {
    if (xv) {
      const r = xv.running;
      ((r || (!n && xv.sources.has(e))) && (xv.sources.add(e), (e.tValue = t)), r || (e.value = t));
    } else e.value = t;
    e.observers &&
      e.observers.length &&
      bb(() => {
        for (let t = 0; t < e.observers.length; t += 1) {
          const n = e.observers[t],
            r = xv && xv.running;
          (r && xv.disposed.has(n)) ||
            ((r ? n.tState : n.state) || (n.pure ? Tv.push(n) : Nv.push(n), n.observers && Eb(n)),
            r ? (n.tState = Cv) : (n.state = Cv));
        }
        if (Tv.length > 1e6) throw ((Tv = []), new Error());
      }, !1);
  }
  return t;
}
function hb(e) {
  if (!e.fn) return;
  Ab(e);
  const t = Rv;
  (mb(e, xv && xv.running && xv.sources.has(e) ? e.tValue : e.value, t),
    xv &&
      !xv.running &&
      xv.sources.has(e) &&
      queueMicrotask(() => {
        bb(() => {
          (xv && (xv.running = !0), (Pv = Dv = e), mb(e, e.tValue, t), (Pv = Dv = null));
        }, !1);
      }));
}
function mb(e, t, n) {
  let r;
  const u = Dv,
    o = Pv;
  Pv = Dv = e;
  try {
    r = e.fn(t);
  } catch (i) {
    return (
      e.pure &&
        (xv && xv.running
          ? ((e.tState = Cv), e.tOwned && e.tOwned.forEach(Ab), (e.tOwned = void 0))
          : ((e.state = Cv), e.owned && e.owned.forEach(Ab), (e.owned = null))),
      (e.updatedAt = n + 1),
      kb(i)
    );
  } finally {
    ((Pv = o), (Dv = u));
  }
  (!e.updatedAt || e.updatedAt <= n) &&
    (null != e.updatedAt && "observers" in e
      ? pb(e, r, !0)
      : xv && xv.running && e.pure
        ? (xv.sources.has(e) || (e.value = r), xv.sources.add(e), (e.tValue = r))
        : (e.value = r),
    (e.updatedAt = n));
}
function gb(e, t, n, r = Cv, u) {
  const o = {
    fn: e,
    state: r,
    updatedAt: null,
    owned: null,
    sources: null,
    sourceSlots: null,
    cleanups: null,
    value: t,
    owner: Dv,
    context: Dv ? Dv.context : null,
    pure: n,
  };
  if (
    (xv && xv.running && ((o.state = 0), (o.tState = r)),
    null === Dv ||
      (Dv !== Sv &&
        (xv && xv.running && Dv.pure
          ? Dv.tOwned
            ? Dv.tOwned.push(o)
            : (Dv.tOwned = [o])
          : Dv.owned
            ? Dv.owned.push(o)
            : (Dv.owned = [o]))),
    Ov && o.fn)
  ) {
    const e = o.fn,
      [t, n] = Mv(void 0, { equals: !1 }),
      r = Ov.factory(e, n);
    let u;
    Xv(() => r.dispose());
    const i = () =>
      nb(n).then(() => {
        u && (u.dispose(), (u = void 0));
      });
    o.fn = (n) => (t(), xv && xv.running ? (u || (u = Ov.factory(e, i)), u.track(n)) : r.track(n));
  }
  return o;
}
function vb(e) {
  const t = xv && xv.running;
  if (0 === (t ? e.tState : e.state)) return;
  if ((t ? e.tState : e.state) === Fv) return _b(e);
  if (e.suspense && Qv(e.suspense.inFallback)) return e.suspense.effects.push(e);
  const n = [e];
  for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < Rv);) {
    if (t && xv.disposed.has(e)) return;
    (t ? e.tState : e.state) && n.push(e);
  }
  for (let r = n.length - 1; r >= 0; r--) {
    if (((e = n[r]), t)) {
      let t = e,
        u = n[r + 1];
      for (; (t = t.owner) && t !== u;) if (xv.disposed.has(t)) return;
    }
    if ((t ? e.tState : e.state) === Cv) hb(e);
    else if ((t ? e.tState : e.state) === Fv) {
      const t = Tv;
      ((Tv = null), bb(() => _b(e, n[0]), !1), (Tv = t));
    }
  }
}
function bb(e, t) {
  if (Tv) return e();
  let n = !1;
  (t || (Tv = []), Nv ? (n = !0) : (Nv = []), Rv++);
  try {
    const t = e();
    return (
      (function (e) {
        Tv &&
          (Bv && xv && xv.running
            ? (function (e) {
                for (let t = 0; t < e.length; t++) {
                  const n = e[t],
                    r = xv.queue;
                  r.has(n) ||
                    (r.add(n),
                    Bv(() => {
                      (r.delete(n),
                        bb(() => {
                          ((xv.running = !0), vb(n));
                        }, !1),
                        xv && (xv.running = !1));
                    }));
                }
              })(Tv)
            : yb(Tv),
          (Tv = null));
        if (e) return;
        let t;
        if (xv)
          if (xv.promises.size || xv.queue.size) {
            if (xv.running)
              return (
                (xv.running = !1),
                xv.effects.push.apply(xv.effects, Nv),
                (Nv = null),
                void ob(!0)
              );
          } else {
            const e = xv.sources,
              n = xv.disposed;
            (Nv.push.apply(Nv, xv.effects), (t = xv.resolve));
            for (const t of Nv) ("tState" in t && (t.state = t.tState), delete t.tState);
            ((xv = null),
              bb(() => {
                for (const e of n) Ab(e);
                for (const t of e) {
                  if (((t.value = t.tValue), t.owned))
                    for (let e = 0, n = t.owned.length; e < n; e++) Ab(t.owned[e]);
                  (t.tOwned && (t.owned = t.tOwned),
                    delete t.tValue,
                    delete t.tOwned,
                    (t.tState = 0));
                }
                ob(!1);
              }, !1));
          }
        const n = Nv;
        ((Nv = null), n.length && bb(() => Av(n), !1));
        t && t();
      })(n),
      t
    );
  } catch (r) {
    (n || (Nv = null), (Tv = null), kb(r));
  }
}
function yb(e) {
  for (let t = 0; t < e.length; t++) vb(e[t]);
}
function wb(e) {
  let t,
    n = 0;
  for (t = 0; t < e.length; t++) {
    const r = e[t];
    r.user ? (e[n++] = r) : vb(r);
  }
  if (pv.context) {
    if (pv.count) return (pv.effects || (pv.effects = []), void pv.effects.push(...e.slice(0, n)));
    mv();
  }
  for (
    !pv.effects ||
      (!pv.done && pv.count) ||
      ((e = [...pv.effects, ...e]), (n += pv.effects.length), delete pv.effects),
      t = 0;
    t < n;
    t++
  )
    vb(e[t]);
}
function _b(e, t) {
  const n = xv && xv.running;
  n ? (e.tState = 0) : (e.state = 0);
  for (let r = 0; r < e.sources.length; r += 1) {
    const u = e.sources[r];
    if (u.sources) {
      const e = n ? u.tState : u.state;
      e === Cv ? u !== t && (!u.updatedAt || u.updatedAt < Rv) && vb(u) : e === Fv && _b(u, t);
    }
  }
}
function Eb(e) {
  const t = xv && xv.running;
  for (let n = 0; n < e.observers.length; n += 1) {
    const r = e.observers[n];
    (t ? r.tState : r.state) ||
      (t ? (r.tState = Fv) : (r.state = Fv),
      r.pure ? Tv.push(r) : Nv.push(r),
      r.observers && Eb(r));
  }
}
function Ab(e) {
  let t;
  if (e.sources)
    for (; e.sources.length;) {
      const t = e.sources.pop(),
        n = e.sourceSlots.pop(),
        r = t.observers;
      if (r && r.length) {
        const e = r.pop(),
          u = t.observerSlots.pop();
        n < r.length && ((e.sourceSlots[u] = n), (r[n] = e), (t.observerSlots[n] = u));
      }
    }
  if (e.tOwned) {
    for (t = e.tOwned.length - 1; t >= 0; t--) Ab(e.tOwned[t]);
    delete e.tOwned;
  }
  if (xv && xv.running && e.pure) Cb(e, !0);
  else if (e.owned) {
    for (t = e.owned.length - 1; t >= 0; t--) Ab(e.owned[t]);
    e.owned = null;
  }
  if (e.cleanups) {
    for (t = e.cleanups.length - 1; t >= 0; t--) e.cleanups[t]();
    e.cleanups = null;
  }
  xv && xv.running ? (e.tState = 0) : (e.state = 0);
}
function Cb(e, t) {
  if ((t || ((e.tState = 0), xv.disposed.add(e)), e.owned))
    for (let n = 0; n < e.owned.length; n++) Cb(e.owned[n]);
}
function Fb(e) {
  return e instanceof Error
    ? e
    : new Error("string" == typeof e ? e : "Unknown error", { cause: e });
}
function Sb(e, t, n) {
  try {
    for (const n of t) n(e);
  } catch (r) {
    kb(r, (n && n.owner) || null);
  }
}
function kb(e, t = Dv) {
  const n = Ev && t && t.context && t.context[Ev],
    r = Fb(e);
  if (!n) throw r;
  Nv
    ? Nv.push({
        fn() {
          Sb(r, n, t);
        },
        state: Cv,
      })
    : Sb(r, n, t);
}
function Db(e) {
  if ("function" == typeof e && !e.length) return Db(e());
  if (Array.isArray(e)) {
    const t = [];
    for (let n = 0; n < e.length; n++) {
      const r = Db(e[n]);
      if (Array.isArray(r))
        if (r.length < 32768) t.push.apply(t, r);
        else for (let e = 0; e < r.length; e++) t.push(r[e]);
      else t.push(r);
    }
    return t;
  }
  return e;
}
function xb(e, t) {
  return function (t) {
    let n;
    return (
      zv(
        () =>
          (n = Qv(() => ((Dv.context = { ...Dv.context, [e]: t.value }), lb(() => t.children)))),
        void 0,
      ),
      n
    );
  };
}
function Bb(e) {
  (Ev || (Ev = Symbol("error")),
    null === Dv ||
      (null !== Dv.context && Dv.context[Ev]
        ? Dv.context[Ev].push(e)
        : ((Dv.context = { ...Dv.context, [Ev]: [e] }), Ob(Dv, Ev, [e]))));
}
function Ob(e, t, n) {
  if (e.owned)
    for (let r = 0; r < e.owned.length; r++)
      (e.owned[r].context === e.context && Ob(e.owned[r], t, n),
        e.owned[r].context
          ? e.owned[r].context[t] || ((e.owned[r].context[t] = n), Ob(e.owned[r], t, n))
          : ((e.owned[r].context = e.context), Ob(e.owned[r], t, n)));
}
function Pb(e) {
  return {
    subscribe(t) {
      if (!(t instanceof Object) || null == t)
        throw new TypeError("Expected the observer to be an object.");
      const n = "function" == typeof t ? t : t.next && t.next.bind(t);
      if (!n) return { unsubscribe() {} };
      const r = jv(
        (t) => (
          Uv(() => {
            const t = e();
            Qv(() => n(t));
          }),
          t
        ),
      );
      return (
        Jv() && Xv(r),
        {
          unsubscribe() {
            r();
          },
        }
      );
    },
    [Symbol.observable || "@@observable"]() {
      return this;
    },
  };
}
function Tb(e, t = void 0) {
  const [n, r] = Mv(t, { equals: !1 });
  if ("subscribe" in e) {
    const t = e.subscribe((e) => r(() => e));
    Xv(() => ("unsubscribe" in t ? t.unsubscribe() : t()));
  } else Xv(e(r));
  return n;
}
var Nb = Symbol("fallback");
function Rb(e) {
  for (let t = 0; t < e.length; t++) e[t]();
}
function jb(e, t, n = {}) {
  let r = [],
    u = [],
    o = [],
    i = 0,
    a = t.length > 1 ? [] : null;
  return (
    Xv(() => Rb(o)),
    () => {
      let s,
        l,
        c = e() || [],
        f = c.length;
      return (
        c[yv],
        Qv(() => {
          let e, t, p, h, m, g, v, b, y;
          if (0 === f)
            (0 !== i && (Rb(o), (o = []), (r = []), (u = []), (i = 0), a && (a = [])),
              n.fallback && ((r = [Nb]), (u[0] = jv((e) => ((o[0] = e), n.fallback()))), (i = 1)));
          else if (0 === i) {
            for (u = new Array(f), l = 0; l < f; l++) ((r[l] = c[l]), (u[l] = jv(d)));
            i = f;
          } else {
            for (
              p = new Array(f),
                h = new Array(f),
                a && (m = new Array(f)),
                g = 0,
                v = Math.min(i, f);
              g < v && r[g] === c[g];
              g++
            );
            for (v = i - 1, b = f - 1; v >= g && b >= g && r[v] === c[b]; v--, b--)
              ((p[b] = u[v]), (h[b] = o[v]), a && (m[b] = a[v]));
            for (e = new Map(), t = new Array(b + 1), l = b; l >= g; l--)
              ((y = c[l]), (s = e.get(y)), (t[l] = void 0 === s ? -1 : s), e.set(y, l));
            for (s = g; s <= v; s++)
              ((y = r[s]),
                (l = e.get(y)),
                void 0 !== l && -1 !== l
                  ? ((p[l] = u[s]), (h[l] = o[s]), a && (m[l] = a[s]), (l = t[l]), e.set(y, l))
                  : o[s]());
            for (l = g; l < f; l++)
              l in p
                ? ((u[l] = p[l]), (o[l] = h[l]), a && ((a[l] = m[l]), a[l](l)))
                : (u[l] = jv(d));
            ((u = u.slice(0, (i = f))), (r = c.slice(0)));
          }
          return u;
        })
      );
      function d(e) {
        if (((o[l] = e), a)) {
          const [e, n] = Mv(l);
          return ((a[l] = n), t(c[l], e));
        }
        return t(c[l]);
      }
    }
  );
}
function Mb(e, t, n = {}) {
  let r,
    u = [],
    o = [],
    i = [],
    a = [],
    s = 0;
  return (
    Xv(() => Rb(i)),
    () => {
      const l = e() || [],
        c = l.length;
      return (
        l[yv],
        Qv(() => {
          if (0 === c)
            return (
              0 !== s && (Rb(i), (i = []), (u = []), (o = []), (s = 0), (a = [])),
              n.fallback && ((u = [Nb]), (o[0] = jv((e) => ((i[0] = e), n.fallback()))), (s = 1)),
              o
            );
          for (u[0] === Nb && (i[0](), (i = []), (u = []), (o = []), (s = 0)), r = 0; r < c; r++)
            r < u.length && u[r] !== l[r] ? a[r](() => l[r]) : r >= u.length && (o[r] = jv(f));
          for (; r < u.length; r++) i[r]();
          return ((s = a.length = i.length = c), (u = l.slice(0)), (o = o.slice(0, s)));
        })
      );
      function f(e) {
        i[r] = e;
        const [n, u] = Mv(l[r]);
        return ((a[r] = u), t(n, r));
      }
    }
  );
}
var Lb = !1;
function zb() {
  Lb = !0;
}
function Ub(e, t) {
  if (Lb && pv.context) {
    const n = pv.context;
    mv({ ...pv.context, id: pv.getNextContextId(), count: 0 });
    const r = Qv(() => e(t || {}));
    return (mv(n), r);
  }
  return Qv(() => e(t || {}));
}
function Ib() {
  return !0;
}
var Wb = {
  get: (e, t, n) => (t === vv ? n : e.get(t)),
  has: (e, t) => t === vv || e.has(t),
  set: Ib,
  deleteProperty: Ib,
  getOwnPropertyDescriptor: (e, t) => ({
    configurable: !0,
    enumerable: !0,
    get: () => e.get(t),
    set: Ib,
    deleteProperty: Ib,
  }),
  ownKeys: (e) => e.keys(),
};
function $b(e) {
  return (e = "function" == typeof e ? e() : e) ? e : {};
}
function Vb() {
  for (let e = 0, t = this.length; e < t; ++e) {
    const t = this[e]();
    if (void 0 !== t) return t;
  }
}
function Hb(...e) {
  let t = !1;
  for (let i = 0; i < e.length; i++) {
    const n = e[i];
    ((t = t || (!!n && vv in n)), (e[i] = "function" == typeof n ? ((t = !0), Wv(n)) : n));
  }
  if (bv && t)
    return new Proxy(
      {
        get(t) {
          for (let n = e.length - 1; n >= 0; n--) {
            const r = $b(e[n])[t];
            if (void 0 !== r) return r;
          }
        },
        has(t) {
          for (let n = e.length - 1; n >= 0; n--) if (t in $b(e[n])) return !0;
          return !1;
        },
        keys() {
          const t = [];
          for (let n = 0; n < e.length; n++) t.push(...Object.keys($b(e[n])));
          return [...new Set(t)];
        },
      },
      Wb,
    );
  const n = {},
    r = Object.create(null);
  for (let i = e.length - 1; i >= 0; i--) {
    const t = e[i];
    if (!t) continue;
    const u = Object.getOwnPropertyNames(t);
    for (let e = u.length - 1; e >= 0; e--) {
      const o = u[e];
      if ("__proto__" === o || "constructor" === o) continue;
      const i = Object.getOwnPropertyDescriptor(t, o);
      if (r[o]) {
        const e = n[o];
        e && (i.get ? e.push(i.get.bind(t)) : void 0 !== i.value && e.push(() => i.value));
      } else
        r[o] = i.get
          ? { enumerable: !0, configurable: !0, get: Vb.bind((n[o] = [i.get.bind(t)])) }
          : void 0 !== i.value
            ? i
            : void 0;
    }
  }
  const u = {},
    o = Object.keys(r);
  for (let i = o.length - 1; i >= 0; i--) {
    const e = o[i],
      t = r[e];
    t && t.get ? Object.defineProperty(u, e, t) : (u[e] = t ? t.value : void 0);
  }
  return u;
}
function qb(e, ...t) {
  const n = t.length;
  if (bv && vv in e) {
    const r = n > 1 ? t.flat() : t[0],
      u = t.map(
        (t) =>
          new Proxy(
            {
              get: (n) => (t.includes(n) ? e[n] : void 0),
              has: (n) => t.includes(n) && n in e,
              keys: () => t.filter((t) => t in e),
            },
            Wb,
          ),
      );
    return (
      u.push(
        new Proxy(
          {
            get: (t) => (r.includes(t) ? void 0 : e[t]),
            has: (t) => !r.includes(t) && t in e,
            keys: () => Object.keys(e).filter((e) => !r.includes(e)),
          },
          Wb,
        ),
      ),
      u
    );
  }
  const r = [];
  for (let u = 0; u <= n; u++) r[u] = {};
  for (const u of Object.getOwnPropertyNames(e)) {
    let o = n;
    for (let e = 0; e < t.length; e++)
      if (t[e].includes(u)) {
        o = e;
        break;
      }
    const i = Object.getOwnPropertyDescriptor(e, u);
    !i.get && !i.set && i.enumerable && i.writable && i.configurable
      ? (r[o][u] = i.value)
      : Object.defineProperty(r[o], u, i);
  }
  return r;
}
function Qb(e) {
  let t, n;
  const r = (r) => {
    const u = pv.context;
    if (u) {
      const [r, o] = Mv();
      (pv.count || (pv.count = 0),
        pv.count++,
        (n || (n = e())).then((e) => {
          (!pv.done && mv(u), pv.count--, o(() => e.default), mv());
        }),
        (t = r));
    } else if (!t) {
      const [r] = $v(() => (n || (n = e())).then((e) => e.default));
      t = r;
    }
    let o;
    return Wv(() =>
      (o = t())
        ? Qv(() => {
            if (!u || pv.done) return o(r);
            const e = pv.context;
            mv(u);
            const t = o(r);
            return (mv(e), t);
          })
        : "",
    );
  };
  return ((r.preload = () => n || ((n = e()).then((e) => (t = () => e.default)), n)), r);
}
var Gb = 0;
function Kb() {
  return pv.context ? pv.getNextContextId() : "cl-" + Gb++;
}
var Xb,
  Yb = (e) => `Stale read from <${e}>.`;
function Zb(e) {
  const t = "fallback" in e && { fallback: () => e.fallback };
  return Wv(jb(() => e.each, e.children, t || void 0));
}
function Jb(e) {
  const t = "fallback" in e && { fallback: () => e.fallback };
  return Wv(Mb(() => e.each, e.children, t || void 0));
}
function ey(e) {
  const t = e.keyed,
    n = Wv(() => e.when, void 0, void 0),
    r = t ? n : Wv(n, void 0, { equals: (e, t) => !e == !t });
  return Wv(
    () => {
      const u = r();
      if (u) {
        const o = e.children;
        return "function" == typeof o && o.length > 0
          ? Qv(() =>
              o(
                t
                  ? u
                  : () => {
                      if (!Qv(r)) throw Yb("Show");
                      return n();
                    },
              ),
            )
          : o;
      }
      return e.fallback;
    },
    void 0,
    void 0,
  );
}
function ty(e) {
  const t = lb(() => e.children),
    n = Wv(() => {
      const e = t(),
        n = Array.isArray(e) ? e : [e];
      let r = () => {};
      for (let t = 0; t < n.length; t++) {
        const e = t,
          u = n[t],
          o = r,
          i = Wv(() => (o() ? void 0 : u.when), void 0, void 0),
          a = u.keyed ? i : Wv(i, void 0, { equals: (e, t) => !e == !t });
        r = () => o() || (a() ? [e, i, u] : void 0);
      }
      return r;
    });
  return Wv(
    () => {
      const t = n()();
      if (!t) return e.fallback;
      const [r, u, o] = t,
        i = o.children;
      return "function" == typeof i && i.length > 0
        ? Qv(() =>
            i(
              o.keyed
                ? u()
                : () => {
                    if (Qv(n)()?.[0] !== r) throw Yb("Match");
                    return u();
                  },
            ),
          )
        : i;
    },
    void 0,
    void 0,
  );
}
function ny(e) {
  return e;
}
function ry() {
  Xb && [...Xb].forEach((e) => e());
}
function uy(e) {
  let t;
  pv.context && pv.load && (t = pv.load(pv.getContextId()));
  const [n, r] = Mv(t, void 0);
  return (
    Xb || (Xb = new Set()),
    Xb.add(r),
    Xv(() => Xb.delete(r)),
    Wv(
      () => {
        let t;
        if ((t = n())) {
          const n = e.fallback;
          return "function" == typeof n && n.length ? Qv(() => n(t, () => r())) : n;
        }
        return Yv(() => e.children, r);
      },
      void 0,
      void 0,
    )
  );
}
var oy = (e, t) => e.showContent === t.showContent && e.showFallback === t.showFallback,
  iy = ab();
function ay(e) {
  let t,
    [n, r] = Mv(() => ({ inFallback: !1 }));
  const u = sb(iy),
    [o, i] = Mv([]);
  u && (t = u.register(Wv(() => n()().inFallback)));
  const a = Wv(
    (n) => {
      const r = e.revealOrder,
        u = e.tail,
        { showContent: i = !0, showFallback: a = !0 } = t ? t() : {},
        s = o(),
        l = "backwards" === r;
      if ("together" === r) {
        const e = s.every((e) => !e()),
          t = s.map(() => ({ showContent: e && i, showFallback: a }));
        return ((t.inFallback = !e), t);
      }
      let c = !1,
        f = n.inFallback;
      const d = [];
      for (let e = 0, t = s.length; e < t; e++) {
        const n = l ? t - e - 1 : e,
          r = s[n]();
        if (c || r) {
          const e = !c;
          (e && (f = !0),
            (d[n] = { showContent: e, showFallback: !(u && (!e || "collapsed" !== u)) && a }),
            (c = !0));
        } else d[n] = { showContent: i, showFallback: a };
      }
      return (c || (f = !1), (d.inFallback = f), d);
    },
    { inFallback: !1 },
  );
  return (
    r(() => a),
    Ub(iy.Provider, {
      value: {
        register: (e) => {
          let t;
          return (i((n) => ((t = n.length), [...n, e])), Wv(() => a()[t], void 0, { equals: oy }));
        },
      },
      get children() {
        return e.children;
      },
    })
  );
}
function sy(e) {
  let t,
    n,
    r,
    u,
    o,
    i = 0;
  const [a, s] = Mv(!1),
    l = cb(),
    c = {
      increment: () => {
        1 === ++i && s(!0);
      },
      decrement: () => {
        0 === --i && s(!1);
      },
      inFallback: a,
      effects: [],
      resolved: !1,
    },
    f = Jv();
  if (pv.context && pv.load) {
    const e = pv.getContextId();
    let t = pv.load(e);
    if ((t && ("object" != typeof t || 1 !== t.s ? (r = t) : pv.gather(e)), r && "$$f" !== r)) {
      const [t, i] = Mv(void 0, { equals: !1 });
      ((u = t),
        r.then(
          () => {
            if (pv.done) return i();
            (pv.gather(e), mv(n), i(), mv());
          },
          (e) => {
            ((o = e), i());
          },
        ));
    }
  }
  const d = sb(iy);
  let p;
  return (
    d && (t = d.register(c.inFallback)),
    Xv(() => p && p()),
    Ub(l.Provider, {
      value: c,
      get children() {
        return Wv(() => {
          if (o) throw o;
          if (((n = pv.context), u)) return (u(), void (u = void 0));
          n && "$$f" === r && mv();
          const i = Wv(() => e.children);
          return Wv((u) => {
            const o = c.inFallback(),
              { showContent: a = !0, showFallback: s = !0 } = t ? t() : {};
            return (!o || (r && "$$f" !== r)) && a
              ? ((c.resolved = !0),
                p && p(),
                (p = n = r = void 0),
                (l = c.effects),
                Nv.push.apply(Nv, l),
                (l.length = 0),
                i())
              : s
                ? p
                  ? u
                  : jv(
                      (t) => (
                        (p = t),
                        n && (mv({ id: n.id + "F", count: 0 }), (n = void 0)),
                        e.fallback
                      ),
                      f,
                    )
                : void 0;
            var l;
          });
        });
      },
    })
  );
}
var ly = e({
    Aliases: () => dy,
    Assets: () => tw,
    ChildProperties: () => fy,
    DOMElements: () => by,
    DelegatedEvents: () => my,
    Dynamic: () => Ew,
    ErrorBoundary: () => uy,
    For: () => Zb,
    Hydration: () => ew,
    HydrationScript: () => tw,
    Index: () => Jb,
    Match: () => ny,
    NoHydration: () => Jy,
    Portal: () => ww,
    Properties: () => cy,
    RequestContext: () => nw,
    SVGElements: () => gy,
    SVGNamespace: () => vy,
    Show: () => ey,
    Suspense: () => sy,
    SuspenseList: () => ay,
    Switch: () => ty,
    addEventListener: () => By,
    assign: () => Ly,
    classList: () => Oy,
    className: () => xy,
    clearDelegatedEvents: () => Cy,
    createComponent: () => Ub,
    createDynamic: () => _w,
    delegateEvents: () => Ay,
    dynamicProperty: () => Ry,
    effect: () => zv,
    escape: () => mw,
    generateHydrationScript: () => tw,
    getAssets: () => tw,
    getHydrationKey: () => Zy,
    getNextElement: () => zy,
    getNextMarker: () => Iy,
    getNextMatch: () => Uy,
    getOwner: () => Jv,
    getPropAlias: () => hy,
    getRequestEvent: () => tw,
    hydrate: () => yw,
    innerHTML: () => rw,
    insert: () => My,
    isDev: () => !1,
    isServer: () => !1,
    memo: () => yy,
    mergeProps: () => Hb,
    render: () => _y,
    renderToStream: () => aw,
    renderToString: () => ow,
    renderToStringAsync: () => iw,
    resolveSSRNode: () => hw,
    runHydrationEvents: () => Wy,
    setAttribute: () => Sy,
    setAttributeNS: () => ky,
    setBoolAttribute: () => Dy,
    setProperty: () => Fy,
    setStyleProperty: () => Ty,
    spread: () => Ny,
    ssr: () => sw,
    ssrAttribute: () => dw,
    ssrClassList: () => cw,
    ssrElement: () => lw,
    ssrHydrationKey: () => pw,
    ssrSpread: () => gw,
    ssrStyle: () => fw,
    style: () => Py,
    template: () => Ey,
    untrack: () => Qv,
    use: () => jy,
    useAssets: () => tw,
  }),
  cy = new Set([
    "className",
    "value",
    "readOnly",
    "noValidate",
    "formNoValidate",
    "isMap",
    "noModule",
    "playsInline",
    "adAuctionHeaders",
    "allowFullscreen",
    "browsingTopics",
    "defaultChecked",
    "defaultMuted",
    "defaultSelected",
    "disablePictureInPicture",
    "disableRemotePlayback",
    "preservesPitch",
    "shadowRootClonable",
    "shadowRootCustomElementRegistry",
    "shadowRootDelegatesFocus",
    "shadowRootSerializable",
    "sharedStorageWritable",
    "allowfullscreen",
    "async",
    "alpha",
    "autofocus",
    "autoplay",
    "checked",
    "controls",
    "default",
    "disabled",
    "formnovalidate",
    "hidden",
    "indeterminate",
    "inert",
    "ismap",
    "loop",
    "multiple",
    "muted",
    "nomodule",
    "novalidate",
    "open",
    "playsinline",
    "readonly",
    "required",
    "reversed",
    "seamless",
    "selected",
    "adauctionheaders",
    "browsingtopics",
    "credentialless",
    "defaultchecked",
    "defaultmuted",
    "defaultselected",
    "defer",
    "disablepictureinpicture",
    "disableremoteplayback",
    "preservespitch",
    "shadowrootclonable",
    "shadowrootcustomelementregistry",
    "shadowrootdelegatesfocus",
    "shadowrootserializable",
    "sharedstoragewritable",
  ]),
  fy = new Set(["innerHTML", "textContent", "innerText", "children"]),
  dy = Object.assign(Object.create(null), { className: "class", htmlFor: "for" }),
  py = Object.assign(Object.create(null), {
    class: "className",
    novalidate: { $: "noValidate", FORM: 1 },
    formnovalidate: { $: "formNoValidate", BUTTON: 1, INPUT: 1 },
    ismap: { $: "isMap", IMG: 1 },
    nomodule: { $: "noModule", SCRIPT: 1 },
    playsinline: { $: "playsInline", VIDEO: 1 },
    readonly: { $: "readOnly", INPUT: 1, TEXTAREA: 1 },
    adauctionheaders: { $: "adAuctionHeaders", IFRAME: 1 },
    allowfullscreen: { $: "allowFullscreen", IFRAME: 1 },
    browsingtopics: { $: "browsingTopics", IMG: 1 },
    defaultchecked: { $: "defaultChecked", INPUT: 1 },
    defaultmuted: { $: "defaultMuted", AUDIO: 1, VIDEO: 1 },
    defaultselected: { $: "defaultSelected", OPTION: 1 },
    disablepictureinpicture: { $: "disablePictureInPicture", VIDEO: 1 },
    disableremoteplayback: { $: "disableRemotePlayback", AUDIO: 1, VIDEO: 1 },
    preservespitch: { $: "preservesPitch", AUDIO: 1, VIDEO: 1 },
    shadowrootclonable: { $: "shadowRootClonable", TEMPLATE: 1 },
    shadowrootdelegatesfocus: { $: "shadowRootDelegatesFocus", TEMPLATE: 1 },
    shadowrootserializable: { $: "shadowRootSerializable", TEMPLATE: 1 },
    sharedstoragewritable: { $: "sharedStorageWritable", IFRAME: 1, IMG: 1 },
  });
function hy(e, t) {
  const n = py[e];
  return "object" == typeof n ? (n[t] ? n.$ : void 0) : n;
}
var my = new Set([
    "beforeinput",
    "click",
    "dblclick",
    "contextmenu",
    "focusin",
    "focusout",
    "input",
    "keydown",
    "keyup",
    "mousedown",
    "mousemove",
    "mouseout",
    "mouseover",
    "mouseup",
    "pointerdown",
    "pointermove",
    "pointerout",
    "pointerover",
    "pointerup",
    "touchend",
    "touchmove",
    "touchstart",
  ]),
  gy = new Set([
    "altGlyph",
    "altGlyphDef",
    "altGlyphItem",
    "animate",
    "animateColor",
    "animateMotion",
    "animateTransform",
    "circle",
    "clipPath",
    "color-profile",
    "cursor",
    "defs",
    "desc",
    "ellipse",
    "feBlend",
    "feColorMatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feDropShadow",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence",
    "filter",
    "font",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "foreignObject",
    "g",
    "glyph",
    "glyphRef",
    "hkern",
    "image",
    "line",
    "linearGradient",
    "marker",
    "mask",
    "metadata",
    "missing-glyph",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "set",
    "stop",
    "svg",
    "switch",
    "symbol",
    "text",
    "textPath",
    "tref",
    "tspan",
    "use",
    "view",
    "vkern",
  ]),
  vy = { xlink: "http://www.w3.org/1999/xlink", xml: "http://www.w3.org/XML/1998/namespace" },
  by = new Set([
    "html",
    "base",
    "head",
    "link",
    "meta",
    "style",
    "title",
    "body",
    "address",
    "article",
    "aside",
    "footer",
    "header",
    "main",
    "nav",
    "section",
    "body",
    "blockquote",
    "dd",
    "div",
    "dl",
    "dt",
    "figcaption",
    "figure",
    "hr",
    "li",
    "ol",
    "p",
    "pre",
    "ul",
    "a",
    "abbr",
    "b",
    "bdi",
    "bdo",
    "br",
    "cite",
    "code",
    "data",
    "dfn",
    "em",
    "i",
    "kbd",
    "mark",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "small",
    "span",
    "strong",
    "sub",
    "sup",
    "time",
    "u",
    "var",
    "wbr",
    "area",
    "audio",
    "img",
    "map",
    "track",
    "video",
    "embed",
    "iframe",
    "object",
    "param",
    "picture",
    "portal",
    "source",
    "svg",
    "math",
    "canvas",
    "noscript",
    "script",
    "del",
    "ins",
    "caption",
    "col",
    "colgroup",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "tr",
    "button",
    "datalist",
    "fieldset",
    "form",
    "input",
    "label",
    "legend",
    "meter",
    "optgroup",
    "option",
    "output",
    "progress",
    "select",
    "textarea",
    "details",
    "dialog",
    "menu",
    "summary",
    "details",
    "slot",
    "template",
    "acronym",
    "applet",
    "basefont",
    "bgsound",
    "big",
    "blink",
    "center",
    "content",
    "dir",
    "font",
    "frame",
    "frameset",
    "hgroup",
    "image",
    "keygen",
    "marquee",
    "menuitem",
    "nobr",
    "noembed",
    "noframes",
    "plaintext",
    "rb",
    "rtc",
    "shadow",
    "spacer",
    "strike",
    "tt",
    "xmp",
    "a",
    "abbr",
    "acronym",
    "address",
    "applet",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "base",
    "basefont",
    "bdi",
    "bdo",
    "bgsound",
    "big",
    "blink",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "center",
    "cite",
    "code",
    "col",
    "colgroup",
    "content",
    "data",
    "datalist",
    "dd",
    "del",
    "details",
    "dfn",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "em",
    "embed",
    "fieldset",
    "figcaption",
    "figure",
    "font",
    "footer",
    "form",
    "frame",
    "frameset",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "iframe",
    "image",
    "img",
    "input",
    "ins",
    "kbd",
    "keygen",
    "label",
    "legend",
    "li",
    "link",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meta",
    "meter",
    "nav",
    "nobr",
    "noembed",
    "noframes",
    "noscript",
    "object",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "param",
    "picture",
    "plaintext",
    "portal",
    "pre",
    "progress",
    "q",
    "rb",
    "rp",
    "rt",
    "rtc",
    "ruby",
    "s",
    "samp",
    "script",
    "section",
    "select",
    "shadow",
    "slot",
    "small",
    "source",
    "spacer",
    "span",
    "strike",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "template",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "title",
    "tr",
    "track",
    "tt",
    "u",
    "ul",
    "var",
    "video",
    "wbr",
    "xmp",
    "input",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "webview",
    "isindex",
    "listing",
    "multicol",
    "nextid",
    "noindex",
    "search",
  ]),
  yy = (e) => Wv(() => e());
var wy = "_$DX_DELEGATE";
function _y(e, t, n, r = {}) {
  let u;
  return (
    jv((r) => {
      ((u = r), t === document ? e() : My(t, e(), t.firstChild ? null : void 0, n));
    }, r.owner),
    () => {
      (u(), (t.textContent = ""));
    }
  );
}
function Ey(e, t, n, r) {
  let u;
  const o = () => {
      const t = r
        ? document.createElementNS("http://www.w3.org/1998/Math/MathML", "template")
        : document.createElement("template");
      return (
        (t.innerHTML = e),
        n ? t.content.firstChild.firstChild : r ? t.firstChild : t.content.firstChild
      );
    },
    i = t
      ? () => Qv(() => document.importNode(u || (u = o()), !0))
      : () => (u || (u = o())).cloneNode(!0);
  return ((i.cloneNode = i), i);
}
function Ay(e, t = window.document) {
  const n = t[wy] || (t[wy] = new Set());
  for (let r = 0, u = e.length; r < u; r++) {
    const u = e[r];
    n.has(u) || (n.add(u), t.addEventListener(u, qy));
  }
}
function Cy(e = window.document) {
  if (e[wy]) {
    for (let t of e[wy].keys()) e.removeEventListener(t, qy);
    delete e[wy];
  }
}
function Fy(e, t, n) {
  $y(e) || (e[t] = n);
}
function Sy(e, t, n) {
  $y(e) || (null == n ? e.removeAttribute(t) : e.setAttribute(t, n));
}
function ky(e, t, n, r) {
  $y(e) || (null == r ? e.removeAttributeNS(t, n) : e.setAttributeNS(t, n, r));
}
function Dy(e, t, n) {
  $y(e) || (n ? e.setAttribute(t, "") : e.removeAttribute(t));
}
function xy(e, t) {
  $y(e) || (null == t ? e.removeAttribute("class") : (e.className = t));
}
function By(e, t, n, r) {
  if (r) Array.isArray(n) ? ((e[`$$${t}`] = n[0]), (e[`$$${t}Data`] = n[1])) : (e[`$$${t}`] = n);
  else if (Array.isArray(n)) {
    const r = n[0];
    e.addEventListener(t, (n[0] = (t) => r.call(e, n[1], t)));
  } else e.addEventListener(t, n, "function" != typeof n && n);
}
function Oy(e, t, n = {}) {
  const r = Object.keys(t || {}),
    u = Object.keys(n);
  let o, i;
  for (o = 0, i = u.length; o < i; o++) {
    const r = u[o];
    r && "undefined" !== r && !t[r] && (Vy(e, r, !1), delete n[r]);
  }
  for (o = 0, i = r.length; o < i; o++) {
    const u = r[o],
      i = !!t[u];
    u && "undefined" !== u && n[u] !== i && i && (Vy(e, u, !0), (n[u] = i));
  }
  return n;
}
function Py(e, t, n) {
  if (!t) return n ? Sy(e, "style") : t;
  const r = e.style;
  if ("string" == typeof t) return (r.cssText = t);
  let u, o;
  for (o in ("string" == typeof n && (r.cssText = n = void 0), n || (n = {}), t || (t = {}), n))
    (t[o] ?? r.removeProperty(o), delete n[o]);
  for (o in t) ((u = t[o]), u !== n[o] && (r.setProperty(o, u), (n[o] = u)));
  return n;
}
function Ty(e, t, n) {
  null != n ? e.style.setProperty(t, n) : e.style.removeProperty(t);
}
function Ny(e, t = {}, n, r) {
  const u = {};
  return (
    r || zv(() => (u.children = Qy(e, t.children, u.children))),
    zv(() => "function" == typeof t.ref && jy(t.ref, e)),
    zv(() => Ly(e, t, n, !0, u, !0)),
    u
  );
}
function Ry(e, t) {
  const n = e[t];
  return (Object.defineProperty(e, t, { get: () => n(), enumerable: !0 }), e);
}
function jy(e, t, n) {
  return Qv(() => e(t, n));
}
function My(e, t, n, r) {
  if ((void 0 === n || r || (r = []), "function" != typeof t)) return Qy(e, t, r, n);
  zv((r) => Qy(e, t(), r, n), r);
}
function Ly(e, t, n, r, u = {}, o = !1) {
  t || (t = {});
  for (const i in u)
    if (!(i in t)) {
      if ("children" === i) continue;
      u[i] = Hy(e, i, null, u[i], n, o, t);
    }
  for (const i in t) {
    if ("children" === i) {
      r || Qy(e, t.children);
      continue;
    }
    const a = t[i];
    u[i] = Hy(e, i, a, u[i], n, o, t);
  }
}
function zy(e) {
  let t, n;
  return $y() && (t = pv.registry.get((n = Zy())))
    ? (pv.completed && pv.completed.add(t), pv.registry.delete(n), t)
    : e();
}
function Uy(e, t) {
  for (; e && e.localName !== t;) e = e.nextSibling;
  return e;
}
function Iy(e) {
  let t = e,
    n = 0,
    r = [];
  if ($y(e))
    for (; t;) {
      if (8 === t.nodeType) {
        const e = t.nodeValue;
        if ("$" === e) n++;
        else if ("/" === e) {
          if (0 === n) return [t, r];
          n--;
        }
      }
      (r.push(t), (t = t.nextSibling));
    }
  return [t, r];
}
function Wy() {
  pv.events &&
    !pv.events.queued &&
    (queueMicrotask(() => {
      const { completed: e, events: t } = pv;
      if (t) {
        for (t.queued = !1; t.length;) {
          const [n, r] = t[0];
          if (!e.has(n)) return;
          (t.shift(), qy(r));
        }
        pv.done && ((pv.events = _$HY.events = null), (pv.completed = _$HY.completed = null));
      }
    }),
    (pv.events.queued = !0));
}
function $y(e) {
  return !!pv.context && !pv.done && (!e || e.isConnected);
}
function Vy(e, t, n) {
  const r = t.trim().split(/\s+/);
  for (let u = 0, o = r.length; u < o; u++) e.classList.toggle(r[u], n);
}
function Hy(e, t, n, r, u, o, i) {
  let a, s, l, c, f;
  if ("style" === t) return Py(e, n, r);
  if ("classList" === t) return Oy(e, n, r);
  if (n === r) return r;
  if ("ref" === t) o || n(e);
  else if ("on:" === t.slice(0, 3)) {
    const u = t.slice(3);
    (r && e.removeEventListener(u, r, "function" != typeof r && r),
      n && e.addEventListener(u, n, "function" != typeof n && n));
  } else if ("oncapture:" === t.slice(0, 10)) {
    const u = t.slice(10);
    (r && e.removeEventListener(u, r, !0), n && e.addEventListener(u, n, !0));
  } else if ("on" === t.slice(0, 2)) {
    const u = t.slice(2).toLowerCase(),
      o = my.has(u);
    if (!o && r) {
      const t = Array.isArray(r) ? r[0] : r;
      e.removeEventListener(u, t);
    }
    (o || n) && (By(e, u, n, o), o && Ay([u]));
  } else if ("attr:" === t.slice(0, 5)) Sy(e, t.slice(5), n);
  else if ("bool:" === t.slice(0, 5)) Dy(e, t.slice(5), n);
  else if (
    (f = "prop:" === t.slice(0, 5)) ||
    (l = fy.has(t)) ||
    (!u && ((c = hy(t, e.tagName)) || (s = cy.has(t)))) ||
    (a = e.nodeName.includes("-") || "is" in i)
  ) {
    if (f) ((t = t.slice(5)), (s = !0));
    else if ($y(e)) return n;
    "class" === t || "className" === t
      ? xy(e, n)
      : !a || s || l
        ? (e[c || t] = n)
        : (e[((d = t), d.toLowerCase().replace(/-([a-z])/g, (e, t) => t.toUpperCase()))] = n);
  } else {
    const r = u && t.indexOf(":") > -1 && vy[t.split(":")[0]];
    r ? ky(e, r, t, n) : Sy(e, dy[t] || t, n);
  }
  var d;
  return n;
}
function qy(e) {
  if (pv.registry && pv.events && pv.events.find(([t, n]) => n === e)) return;
  let t = e.target;
  const n = `$$${e.type}`,
    r = e.target,
    u = e.currentTarget,
    o = (t) => Object.defineProperty(e, "target", { configurable: !0, value: t }),
    i = () => {
      const r = t[n];
      if (r && !t.disabled) {
        const u = t[`${n}Data`];
        if ((void 0 !== u ? r.call(t, u, e) : r.call(t, e), e.cancelBubble)) return;
      }
      return (
        t.host && "string" != typeof t.host && !t.host._$host && t.contains(e.target) && o(t.host),
        !0
      );
    },
    a = () => {
      for (; i() && (t = t._$host || t.parentNode || t.host););
    };
  if (
    (Object.defineProperty(e, "currentTarget", { configurable: !0, get: () => t || document }),
    pv.registry && !pv.done && (pv.done = _$HY.done = !0),
    e.composedPath)
  ) {
    const n = e.composedPath();
    o(n[0]);
    for (let e = 0; e < n.length - 2 && ((t = n[e]), i()); e++) {
      if (t._$host) {
        ((t = t._$host), a());
        break;
      }
      if (t.parentNode === u) break;
    }
  } else a();
  o(r);
}
function Qy(e, t, n, r, u) {
  const o = $y(e);
  if (o) {
    !n && (n = [...e.childNodes]);
    let t = [];
    for (let e = 0; e < n.length; e++) {
      const r = n[e];
      8 === r.nodeType && "!$" === r.data.slice(0, 2) ? r.remove() : t.push(r);
    }
    n = t;
  }
  for (; "function" == typeof n;) n = n();
  if (t === n) return n;
  const i = typeof t,
    a = void 0 !== r;
  if (((e = (a && n[0] && n[0].parentNode) || e), "string" === i || "number" === i)) {
    if (o) return n;
    if ("number" === i && (t = t.toString()) === n) return n;
    if (a) {
      let u = n[0];
      (u && 3 === u.nodeType ? u.data !== t && (u.data = t) : (u = document.createTextNode(t)),
        (n = Xy(e, n, r, u)));
    } else n = "" !== n && "string" == typeof n ? (e.firstChild.data = t) : (e.textContent = t);
  } else if (null == t || "boolean" === i) {
    if (o) return n;
    n = Xy(e, n, r);
  } else {
    if ("function" === i)
      return (
        zv(() => {
          let u = t();
          for (; "function" == typeof u;) u = u();
          n = Qy(e, u, n, r);
        }),
        () => n
      );
    if (Array.isArray(t)) {
      const i = [],
        s = n && Array.isArray(n);
      if (Gy(i, t, n, u)) return (zv(() => (n = Qy(e, i, n, r, !0))), () => n);
      if (o) {
        if (!i.length) return n;
        if (void 0 === r) return (n = [...e.childNodes]);
        let t = i[0];
        if (t.parentNode !== e) return n;
        const u = [t];
        for (; (t = t.nextSibling) !== r;) u.push(t);
        return (n = u);
      }
      if (0 === i.length) {
        if (((n = Xy(e, n, r)), a)) return n;
      } else
        s
          ? 0 === n.length
            ? Ky(e, i, r)
            : (function (e, t, n) {
                let r = n.length,
                  u = t.length,
                  o = r,
                  i = 0,
                  a = 0,
                  s = t[u - 1].nextSibling,
                  l = null;
                for (; i < u || a < o;)
                  if (t[i] !== n[a]) {
                    for (; t[u - 1] === n[o - 1];) (u--, o--);
                    if (u === i) {
                      const t = o < r ? (a ? n[a - 1].nextSibling : n[o - a]) : s;
                      for (; a < o;) e.insertBefore(n[a++], t);
                    } else if (o === a) for (; i < u;) ((l && l.has(t[i])) || t[i].remove(), i++);
                    else if (t[i] === n[o - 1] && n[a] === t[u - 1]) {
                      const r = t[--u].nextSibling;
                      (e.insertBefore(n[a++], t[i++].nextSibling),
                        e.insertBefore(n[--o], r),
                        (t[u] = n[o]));
                    } else {
                      if (!l) {
                        l = new Map();
                        let e = a;
                        for (; e < o;) l.set(n[e], e++);
                      }
                      const r = l.get(t[i]);
                      if (null != r)
                        if (a < r && r < o) {
                          let s,
                            c = i,
                            f = 1;
                          for (; ++c < u && c < o && null != (s = l.get(t[c])) && s === r + f;) f++;
                          if (f > r - a) {
                            const u = t[i];
                            for (; a < r;) e.insertBefore(n[a++], u);
                          } else e.replaceChild(n[a++], t[i++]);
                        } else i++;
                      else t[i++].remove();
                    }
                  } else (i++, a++);
              })(e, n, i)
          : (n && Xy(e), Ky(e, i));
      n = i;
    } else if (t.nodeType) {
      if (o && t.parentNode) return (n = a ? [t] : t);
      if (Array.isArray(n)) {
        if (a) return (n = Xy(e, n, r, t));
        Xy(e, n, null, t);
      } else
        null != n && "" !== n && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t);
      n = t;
    }
  }
  return n;
}
function Gy(e, t, n, r) {
  let u = !1;
  for (let o = 0, i = t.length; o < i; o++) {
    let i,
      a = t[o],
      s = n && n[e.length];
    if (null == a || !0 === a || !1 === a);
    else if ("object" == (i = typeof a) && a.nodeType) e.push(a);
    else if (Array.isArray(a)) u = Gy(e, a, s) || u;
    else if ("function" === i)
      if (r) {
        for (; "function" == typeof a;) a = a();
        u = Gy(e, Array.isArray(a) ? a : [a], Array.isArray(s) ? s : [s]) || u;
      } else (e.push(a), (u = !0));
    else {
      const t = String(a);
      s && 3 === s.nodeType && s.data === t ? e.push(s) : e.push(document.createTextNode(t));
    }
  }
  return u;
}
function Ky(e, t, n = null) {
  for (let r = 0, u = t.length; r < u; r++) e.insertBefore(t[r], n);
}
function Xy(e, t, n, r) {
  if (void 0 === n) return (e.textContent = "");
  const u = r || document.createTextNode("");
  if (t.length) {
    let r = !1;
    for (let o = t.length - 1; o >= 0; o--) {
      const i = t[o];
      if (u !== i) {
        const t = i.parentNode === e;
        r || o ? t && i.remove() : t ? e.replaceChild(u, i) : e.insertBefore(u, n);
      } else r = !0;
    }
  } else e.insertBefore(u, n);
  return [u];
}
function Yy(e, t) {
  const n = e.querySelectorAll("*[data-hk]");
  for (let r = 0; r < n.length; r++) {
    const e = n[r],
      u = e.getAttribute("data-hk");
    (t && !u.startsWith(t)) || pv.registry.has(u) || pv.registry.set(u, e);
  }
}
function Zy() {
  return pv.getNextContextId();
}
function Jy(e) {
  return pv.context ? void 0 : e.children;
}
function ew(e) {
  return e.children;
}
var tw = () => {},
  nw = Symbol();
function rw(e, t) {
  !pv.context && (e.innerHTML = t);
}
function uw(e) {
  const t = new Error(`${e.name} is not supported in the browser, returning undefined`);
  console.error(t);
}
function ow(e, t) {
  uw(ow);
}
function iw(e, t) {
  uw(iw);
}
function aw(e, t) {
  uw(aw);
}
function sw(e, ...t) {}
function lw(e, t, n, r) {}
function cw(e) {}
function fw(e) {}
function dw(e, t) {}
function pw() {}
function hw(e) {}
function mw(e) {}
function gw(e, t, n) {}
var vw = "http://www.w3.org/2000/svg";
function bw(e, t = !1, n = void 0) {
  return t ? document.createElementNS(vw, e) : document.createElement(e, { is: n });
}
var yw = (...e) => (
  zb(),
  (function (e, t, n = {}) {
    if (globalThis._$HY.done) return _y(e, t, [...t.childNodes], n);
    ((pv.completed = globalThis._$HY.completed),
      (pv.events = globalThis._$HY.events),
      (pv.load = (e) => globalThis._$HY.r[e]),
      (pv.has = (e) => e in globalThis._$HY.r),
      (pv.gather = (e) => Yy(t, e)),
      (pv.registry = new Map()),
      (pv.context = { id: n.renderId || "", count: 0 }));
    try {
      return (Yy(t, n.renderId), _y(e, t, [...t.childNodes], n));
    } finally {
      pv.context = null;
    }
  })(...e)
);
function ww(e) {
  const { useShadow: t } = e,
    n = document.createTextNode(""),
    r = Jv();
  let u,
    o = !!pv.context;
  return (
    Uv(
      () => {
        (o && (Jv().user = o = !1), u || (u = eb(r, () => Wv(() => e.children))));
        const i = e.mount || document.body;
        if (i instanceof HTMLHeadElement) {
          const [e, t] = Mv(!1),
            n = () => t(!0);
          (jv((t) => My(i, () => (e() ? t() : u()), null)), Xv(n));
        } else {
          const r = bw(e.isSVG ? "g" : "div", e.isSVG),
            o = t && r.attachShadow ? r.attachShadow({ mode: "open" }) : r;
          (Object.defineProperty(r, "_$host", { get: () => n.parentNode, configurable: !0 }),
            My(o, u),
            i.appendChild(r),
            e.ref && e.ref(r),
            Xv(() => i.removeChild(r)));
        }
      },
      void 0,
      { render: !o },
    ),
    n
  );
}
function _w(e, t) {
  const n = Wv(e);
  return Wv(() => {
    const e = n();
    switch (typeof e) {
      case "function":
        return Qv(() => e(t));
      case "string":
        const n = gy.has(e),
          r = pv.context
            ? zy()
            : bw(
                e,
                n,
                Qv(() => t.is),
              );
        return (Ny(r, t, n), r);
    }
  });
}
function Ew(e) {
  const [, t] = qb(e, ["component"]);
  return _w(() => e.component, t);
}
var Aw = e({ default: () => Fw }),
  Cw = Symbol("hyper-element");
var Fw = (function (e) {
    function t() {
      let n,
        r = [].slice.call(arguments),
        u = [],
        o = !1;
      for (; Array.isArray(r[0]);) r = r[0];
      (r[0][Cw] && r.unshift(t.Fragment),
        "string" == typeof r[0] &&
          (function e(t) {
            for (let n = 1; n < t.length; n++) {
              if ("function" == typeof t[n]) return void (o = !0);
              Array.isArray(t[n]) && e(t[n]);
            }
          })(r));
      const i = () => {
        for (; r.length;) a(r.shift());
        return (n instanceof Element && u.length && n.classList.add(...u), n);
      };
      return ((i[Cw] = !0), i);
      function a(t) {
        const i = typeof t;
        if (null == t);
        else if ("string" === i)
          n
            ? n.appendChild(document.createTextNode(t))
            : (function (t) {
                const r = t.split(/([\.#]?[^\s#.]+)/);
                /^\.|#/.test(r[1]) && (n = document.createElement("div"));
                for (let o = 0; o < r.length; o++) {
                  const t = r[o],
                    i = t.substring(1, t.length);
                  t &&
                    (n
                      ? "." === t[0]
                        ? u.push(i)
                        : "#" === t[0] && n.setAttribute("id", i)
                      : (n = e.SVGElements.has(t)
                          ? document.createElementNS("http://www.w3.org/2000/svg", t)
                          : document.createElement(t)));
                }
              })(t);
        else if (
          "number" === i ||
          "boolean" === i ||
          "bigint" === i ||
          "symbol" === i ||
          t instanceof Date ||
          t instanceof RegExp
        )
          n.appendChild(document.createTextNode(t.toString()));
        else if (Array.isArray(t)) for (let e = 0; e < t.length; e++) a(t[e]);
        else if (t instanceof Element) e.insert(n, t, o ? null : void 0);
        else if ("object" === i) {
          let o = !1;
          const i = Object.getOwnPropertyDescriptors(t);
          for (const n in i) {
            if ("class" === n && 0 !== u.length) {
              const e = u.join(" "),
                r =
                  "function" == typeof i.class.value
                    ? () => e + " " + i.class.value()
                    : e + " " + t.class;
              (Object.defineProperty(t, "class", { ...i[n], value: r }), (u = []));
            }
            "ref" !== n && "on" !== n.slice(0, 2) && "function" == typeof i[n].value
              ? (e.dynamicProperty(t, n), (o = !0))
              : i[n].get && (o = !0);
          }
          o
            ? e.spread(n, t, n instanceof SVGElement, !!r.length)
            : e.assign(n, t, n instanceof SVGElement, !!r.length);
        } else if ("function" === i)
          if (n) {
            for (; t[Cw];) t = t();
            e.insert(n, t, o ? null : void 0);
          } else {
            let u,
              o = r[0];
            ((null != o && ("object" != typeof o || Array.isArray(o) || o instanceof Element)) ||
              (u = r.shift()),
              u || (u = {}),
              r.length && (u.children = r.length > 1 ? r : r[0]));
            const i = Object.getOwnPropertyDescriptors(u);
            for (const t in i)
              if (Array.isArray(i[t].value)) {
                const n = i[t].value;
                ((u[t] = () => {
                  for (let e = 0; e < n.length; e++) for (; n[e][Cw];) n[e] = n[e]();
                  return n;
                }),
                  e.dynamicProperty(u, t));
              } else
                "function" != typeof i[t].value || i[t].value.length || e.dynamicProperty(u, t);
            ((n = e.createComponent(t, u)), (r = []));
          }
      }
    }
    return ((t.Fragment = (e) => e.children), t);
  })({
    spread: Ny,
    assign: Ly,
    insert: My,
    createComponent: Ub,
    dynamicProperty: Ry,
    SVGElements: gy,
  }),
  Sw = e({ default: () => Hw }),
  kw = /(?:<!--[\S\s]*?-->|<(?:"[^"]*"['"]*|'[^']*'['"]*|[^'">])+>)/g,
  Dw =
    /(?:\s(?<boolean>[^/\s><=]+?)(?=[\s/>]))|(?:(?<name>\S+?)(?:\s*=\s*(?:(['"])(?<quotedValue>[\s\S]*?)\3|(?<unquotedValue>[^\s>]+))))/g,
  xw = {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    menuitem: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  };
function Bw(e, t, n) {
  const r = t.indexOf("<", n),
    u = t.slice(n, -1 === r ? void 0 : r);
  /^\s*$/.test(u) || e.push({ type: "text", content: u });
}
function Ow(e, t) {
  const n = t.replace("\x3c!--", "").replace("--\x3e", "");
  /^\s*$/.test(n) || e.push({ type: "comment", content: n });
}
function Pw(e) {
  const t = [];
  let n,
    r = -1;
  const u = [],
    o = {};
  return (
    e.replace(kw, (i, a) => {
      const s = "/" !== i.charAt(1),
        l = "\x3c!--" === i.slice(0, 4),
        c = a + i.length,
        f = e.charAt(c);
      let d;
      (s &&
        !l &&
        (r++,
        (n = (function (e) {
          const t = { type: "tag", name: "", voidElement: !1, attrs: [], children: [] },
            n = e.match(/<\/?([^\s]+?)[/\s>]/);
          if (
            n &&
            ((t.name = n[1]),
            (xw[n[1].toLowerCase()] || "/" === e.charAt(e.length - 2)) && (t.voidElement = !0),
            t.name.startsWith("!--"))
          ) {
            const t = e.indexOf("--\x3e");
            return { type: "comment", comment: -1 !== t ? e.slice(4, t) : "" };
          }
          const r = new RegExp(Dw);
          for (const u of e.matchAll(r))
            (u[1] || u[2]).startsWith("use:")
              ? t.attrs.push({ type: "directive", name: u[1] || u[2], value: u[4] || u[5] || "" })
              : t.attrs.push({ type: "attr", name: u[1] || u[2], value: u[4] || u[5] || "" });
          return t;
        })(i)),
        !n.voidElement && f && "<" !== f && Bw(n.children, e, c),
        (o[n.tagName] = n),
        0 === r && t.push(n),
        (d = u[r - 1]),
        d && d.children.push(n),
        (u[r] = n)),
        l && Ow(r < 0 ? t : u[r].children, i),
        (l || !s || n.voidElement) &&
          (l || r--, "<" !== f && f && ((d = -1 === r ? t : u[r].children), Bw(d, e, c))));
    }),
    t
  );
}
function Tw(e, t) {
  switch (t.type) {
    case "text":
      return e + t.content;
    case "tag":
      return (
        (e +=
          "<" +
          t.name +
          (t.attrs
            ? (function (e) {
                const t = [];
                for (const n of e) t.push(n.name + '="' + n.value.replace(/"/g, "&quot;") + '"');
                return t.length ? " " + t.join(" ") : "";
              })(t.attrs)
            : "") +
          (t.voidElement ? "/>" : ">")),
        t.voidElement ? e : e + t.children.reduce(Tw, "") + "</" + t.name + ">"
      );
    case "comment":
      return e + "\x3c!--" + t.content + "--\x3e";
  }
}
var Nw = new Map(),
  Rw =
    /^(?:area|base|br|col|embed|hr|img|input|keygen|link|menuitem|meta|param|source|track|wbr)$/i,
  jw = new RegExp(
    "<([A-Za-z$#]+[A-Za-z0-9:_-]*)((?:[  \\f\\n\\r\\t]+(?:use:\x3c!--#--\x3e|[^ \\f\\n\\r\\t\\/>\"'=]+)(?:\\s*=\\s*(?:'[^']*?'|\"[^\"]*?\"|\\([^)]*?\\)|<[^>]*?>|[^ \\f\\n\\r\\t\\/>\"'=]+))?)+)([  \\f\\n\\r\\t]*/?>)",
    "g",
  ),
  Mw = new RegExp(
    "([  \\f\\n\\r\\t]+(?:use:\x3c!--#--\x3e|[^ \\f\\n\\r\\t\\/>\"'=]+)\\s*=\\s*)(\x3c!--#--\x3e|['\"(]([\\w\\s]*\x3c!--#--\x3e[\\w\\s]*)*['\")])",
    "gi",
  ),
  Lw = new RegExp(
    "<([A-Za-z$#]+[A-Za-z0-9:_-]*)((?:[  \\f\\n\\r\\t]+(?:use:\x3c!--#--\x3e|[^ \\f\\n\\r\\t\\/>\"'=]+)(?:\\s*=\\s*(?:'[^']*?'|\"[^\"]*?\"|\\([^)]*?\\)|<[^>]*?>|[^ \\f\\n\\r\\t\\/>\"'=]+))?)*)([  \\f\\n\\r\\t]*/>)",
    "g",
  ),
  zw = "\x3c!--#--\x3e",
  Uw = new Set(["class", "on", "oncapture", "style", "use", "prop", "attr"]);
function Iw(e, t, n, r) {
  return "<" + t + n.replace(Mw, Ww) + r;
}
function Ww(e, t, n) {
  return (
    t.replace(/<!--#-->/g, "###") +
    ('"' === n[0] || "'" === n[0] ? n.replace(/<!--#-->/g, "###") : '"###"')
  );
}
function $w(e, t, n) {
  return Rw.test(t) ? e : "<" + t + n + "></" + t + ">";
}
function Vw(e, t, n, r) {
  if ("use:###" !== e || "###" !== t)
    throw new Error(`Not support syntax ${e} must be use:{function}`);
  {
    const e = r.counter++;
    r.exprs.push(
      `typeof exprs[${e}] === "function" ? r.use(exprs[${e}], ${n}, exprs[${r.counter++}]) : (()=>{throw new Error("use:### must be a function")})()`,
    );
  }
}
var Hw = (function (
    e,
    { delegateEvents: t = !0, functionBuilder: n = (...e) => new Function(...e) } = {},
  ) {
    let r = 1;
    function u(t, n) {
      let u = 0,
        o = "";
      for (; u < t.length - 1; u++) o = o + t[u] + "\x3c!--#--\x3e";
      ((o += t[u]),
        (o = [
          [Lw, $w],
          [/<(<!--#-->)/g, "<###"],
          [/\.\.\.(<!--#-->)/g, "###"],
          [jw, Iw],
          [/>\n+\s*/g, ">"],
          [/\n+\s*</g, "<"],
          [/\s+</g, " <"],
          [/>\s+/g, "> "],
        ].reduce((e, t) => e.replace(t[0], t[1]), o)));
      const [i, l] = (function (t, n) {
          const u = {
              path: "",
              decl: [],
              exprs: [],
              delegatedEvents: new Set(),
              counter: 0,
              first: !0,
              multi: !1,
              templateId: 0,
              templateNodes: [],
            },
            o = r,
            i = t;
          let l;
          t.length > 1 && (t = [{ type: "fragment", children: t }]);
          "###" === t[0].name ? ((l = !0), a(t[0], u)) : s(t[0], u);
          return (
            e.delegateEvents(Array.from(u.delegatedEvents)),
            [
              [i].concat(u.templateNodes).map((e) =>
                e.reduce(function (e, t) {
                  return e + Tw("", t);
                }, ""),
              ),
              n(
                "tmpls",
                "exprs",
                "r",
                u.decl.join(",\n") +
                  ";\n" +
                  u.exprs.join(";\n") +
                  (l ? "" : `;\nreturn _$el${o};\n`),
              ),
            ]
          );
        })(Pw(o), n.funcBuilder),
        c = [];
      for (let e = 0; e < i.length; e++) {
        (c.push(document.createElement("template")), (c[e].innerHTML = i[e]));
        const t = c[e].content.querySelectorAll("script,style");
        for (let n = 0; n < t.length; n++) {
          const r = t[n].firstChild?.data || "";
          if (r.indexOf(zw) > -1) {
            const n = r.split(zw).reduce((e, t, n) => (n && e.push(""), e.push(t), e), []);
            t[e].firstChild.replaceWith(...n);
          }
        }
      }
      return ((c[0].create = l), Nw.set(t, c), c);
    }
    function o(n, u, o, i, a, s, l) {
      if ("on" === o.slice(0, 2))
        if (o.includes(":")) {
          let e = o.startsWith("oncapture:");
          l.exprs.push(
            `${u}.addEventListener("${o.slice(e ? 10 : 3)}",exprs[${l.counter++}]${e ? ",true" : ""})`,
          );
        } else {
          const n = o.slice(2).toLowerCase(),
            r = t && e.DelegatedEvents.has(n);
          (l.exprs.push(`r.addEventListener(${u},"${n}",exprs[${l.counter++}],${r})`),
            r && l.delegatedEvents.add(n));
        }
      else if ("ref" === o) l.exprs.push(`exprs[${l.counter++}](${u})`);
      else {
        const t = Object.assign({}, l, { exprs: [] }),
          c = l.counter;
        if (
          ((function (t, n, u, o, i, a, s) {
            let l,
              c,
              f =
                "###" === o
                  ? `!doNotWrap ? exprs[${s.counter}]() : exprs[${s.counter++}]`
                  : o
                      .split("###")
                      .map((e, t) =>
                        t
                          ? ` + (typeof exprs[${s.counter}] === "function" ? exprs[${s.counter}]() : exprs[${s.counter++}]) + "${e}"`
                          : `"${e}"`,
                      )
                      .join("");
            (l = u.split(":")) && l[1] && Uw.has(l[0]) && ((u = l[1]), (c = l[0]));
            const d = e.ChildProperties.has(u),
              p = e.Properties.has(u);
            if ("style" === u) {
              const e = "_$v" + r++;
              (s.decl.push(`${e}={}`), s.exprs.push(`r.style(${n},${f},${e})`));
            } else if ("classList" === u) {
              const e = "_$v" + r++;
              (s.decl.push(`${e}={}`), s.exprs.push(`r.classList(${n},${f},${e})`));
            } else if (
              "attr" !== c &&
              (d || (!i && (e.getPropAlias(u, t.name.toUpperCase()) || p)) || a || "prop" === c)
            )
              (!a ||
                d ||
                p ||
                "prop" === c ||
                (u = (function (e) {
                  return e.toLowerCase().replace(/-([a-z])/g, (e, t) => t.toUpperCase());
                })(u)),
                s.exprs.push(`${n}.${e.getPropAlias(u, t.name.toUpperCase()) || u} = ${f}`));
            else {
              const t = i && u.indexOf(":") > -1 && e.SVGNamespace[u.split(":")[0]];
              t
                ? s.exprs.push(`r.setAttributeNS(${n},"${t}","${u}",${f})`)
                : s.exprs.push(`r.setAttribute(${n},"${e.Aliases[u] || u}",${f})`);
            }
          })(n, u, o, i, a, s, t),
          l.decl.push(
            `_fn${c} = (${"###" === i ? "doNotWrap" : ""}) => {\n${t.exprs.join(";\n")};\n}`,
          ),
          "###" === i)
        )
          l.exprs.push(`typeof exprs[${c}] === "function" ? r.effect(_fn${c}) : _fn${c}(true)`);
        else {
          let e = "";
          for (let n = c; n < t.counter; n++)
            (n !== c && (e += " || "), (e += `typeof exprs[${n}] === "function"`));
          l.exprs.push(e + ` ? r.effect(_fn${c}) : _fn${c}()`);
        }
        ((l.counter = t.counter), (l.wrap = !1));
      }
    }
    function i(e) {
      let t = [];
      for (const n of e)
        if (Array.isArray(n)) {
          if (!n.length) continue;
          t.push(`r.wrapProps({${n.join(",") || ""}})`);
        } else t.push(n);
      return t.length > 1 ? `r.mergeProps(${t.join(",")})` : t[0];
    }
    function a(e, t) {
      let n = [];
      const u = Object.keys(e.attrs),
        o = [n],
        a = t.counter++;
      for (let i = 0; i < u.length; i++) {
        const { type: u, name: a, value: s } = e.attrs[i];
        if ("attr" === u)
          "###" === a
            ? (o.push(`exprs[${t.counter++}]`), o.push((n = [])))
            : "###" === s
              ? n.push(`"${a}": exprs[${t.counter++}]`)
              : n.push(`"${a}": "${s}"`);
        else if ("directive" === u) {
          const e = "_$el" + r++,
            n = !t.decl.length;
          (t.decl.push(n ? "" : `${e} = ${t.path}.${t.first ? "firstChild" : "nextSibling"}`),
            Vw(a, s, e, t));
        }
      }
      if (
        1 === e.children.length &&
        "comment" === e.children[0].type &&
        "#" === e.children[0].content
      )
        n.push(`children: () => exprs[${t.counter++}]`);
      else if (e.children.length) {
        const r = { type: "fragment", children: e.children },
          u = Object.assign({}, t, { first: !0, decl: [], exprs: [], parent: !1 });
        (s(r, u),
          n.push(`children: () => { ${u.exprs.join(";\n")}}`),
          (t.templateId = u.templateId),
          (t.counter = u.counter));
      }
      let l;
      (t.multi &&
        ((l = "_$el" + r++),
        t.decl.push(`${l} = ${t.path}.${t.first ? "firstChild" : "nextSibling"}`)),
        t.parent
          ? t.exprs.push(
              `r.insert(${t.parent}, r.createComponent(exprs[${a}],${i(o)})${l ? `, ${l}` : ""})`,
            )
          : t.exprs.push(`${t.fragment ? "" : "return "}r.createComponent(exprs[${a}],${i(o)})`),
        (t.path = l),
        (t.first = !1));
    }
    function s(t, n) {
      if ("fragment" === t.type) {
        const e = [];
        (t.children.forEach((t) => {
          if ("tag" === t.type) {
            if ("###" === t.name) {
              const r = Object.assign({}, n, { first: !0, fragment: !0, decl: [], exprs: [] });
              return (
                a(t, r),
                e.push(r.exprs[0]),
                (n.counter = r.counter),
                void (n.templateId = r.templateId)
              );
            }
            n.templateId++;
            const u = r,
              o = Object.assign({}, n, { first: !0, decl: [], exprs: [] });
            (n.templateNodes.push([t]),
              s(t, o),
              e.push(
                `function() { ${o.decl.join(",\n") + ";\n" + o.exprs.join(";\n") + `;\nreturn _$el${u};\n`}}()`,
              ),
              (n.counter = o.counter),
              (n.templateId = o.templateId));
          } else if ("text" === t.type) e.push(`"${t.content}"`);
          else if ("comment" === t.type)
            if ("#" === t.content) e.push(`exprs[${n.counter++}]`);
            else if (t.content)
              for (let r = 0; r < t.content.split("###").length - 1; r++)
                e.push(`exprs[${n.counter++}]`);
        }),
          n.exprs.push(`return [${e.join(", \n")}]`));
      } else if ("tag" === t.type) {
        const u = "_$el" + r++,
          i = !n.decl.length,
          l = n.templateId;
        n.decl.push(i ? "" : `${u} = ${n.path}.${n.first ? "firstChild" : "nextSibling"}`);
        const c = e.SVGElements.has(t.name),
          f = t.name.includes("-") || t.attrs.some((e) => "is" === e.name);
        if (
          ((n.hasCustomElement = f),
          (n.isImportNode =
            ("img" === t.name || "iframe" === t.name) &&
            t.attrs.some((e) => "loading" === e.name && "lazy" === e.value)),
          t.attrs.some((e) => "###" === e.name))
        ) {
          const e = [];
          let r = "";
          const o = [];
          for (let i = 0; i < t.attrs.length; i++) {
            const { type: a, name: s, value: l } = t.attrs[i];
            if ("attr" === a)
              if (l.includes("###")) {
                let e = n.counter++;
                r += `${s}: ${"ref" !== s ? `typeof exprs[${e}] === "function" ? exprs[${e}]() : ` : ""}exprs[${e}],`;
              } else
                "###" === s
                  ? (r.length && (e.push(`()=>({${r}})`), (r = "")),
                    e.push(`exprs[${n.counter++}]`))
                  : o.push(t.attrs[i]);
            else "directive" === a && Vw(s, l, u, n);
          }
          ((t.attrs = o),
            r.length && e.push(`()=>({${r}})`),
            n.exprs.push(
              `r.spread(${u},${1 === e.length ? `typeof ${e[0]} === "function" ? r.mergeProps(${e[0]}) : ${e[0]}` : `r.mergeProps(${e.join(",")})`},${c},${!!t.children.length})`,
            ));
        } else
          for (let e = 0; e < t.attrs.length; e++) {
            const { type: r, name: i, value: a } = t.attrs[e];
            "directive" === r
              ? (Vw(i, a, u, n), t.attrs.splice(e, 1), e--)
              : "attr" === r &&
                a.includes("###") &&
                (t.attrs.splice(e, 1), e--, o(t, u, i, a, c, f, n));
          }
        ((n.path = u),
          (n.first = !1),
          (function (e, t) {
            const n = Object.assign({}, t, { first: !0, multi: !1, parent: t.path });
            if (e.children.length > 1)
              for (let u = 0; u < e.children.length; u++) {
                const t = e.children[u];
                if (
                  ("comment" === t.type && "#" === t.content) ||
                  ("tag" === t.type && "###" === t.name)
                ) {
                  n.multi = !0;
                  break;
                }
              }
            let r = 0;
            for (; r < e.children.length;) {
              const t = e.children[r];
              "###" !== t.name
                ? (s(t, n),
                  n.multi || "comment" !== t.type || "#" !== t.content
                    ? r++
                    : e.children.splice(r, 1))
                : (n.multi
                    ? ((e.children[r] = { type: "comment", content: "#" }), r++)
                    : e.children.splice(r, 1),
                  a(t, n));
            }
            ((t.counter = n.counter),
              (t.templateId = n.templateId),
              (t.hasCustomElement = t.hasCustomElement || n.hasCustomElement),
              (t.isImportNode = t.isImportNode || n.isImportNode));
          })(t, n),
          i &&
            (n.decl[0] =
              n.hasCustomElement || n.isImportNode
                ? `const ${u} = r.untrack(() => document.importNode(tmpls[${l}].content.firstChild, true))`
                : `const ${u} = tmpls[${l}].content.firstChild.cloneNode(true)`));
      } else if ("text" === t.type) {
        const e = "_$el" + r++;
        (n.decl.push(`${e} = ${n.path}.${n.first ? "firstChild" : "nextSibling"}`),
          (n.path = e),
          (n.first = !1));
      } else if ("comment" === t.type) {
        const e = "_$el" + r++;
        (n.decl.push(`${e} = ${n.path}.${n.first ? "firstChild" : "nextSibling"}`),
          "#" === t.content &&
            (n.multi
              ? n.exprs.push(`r.insert(${n.parent}, exprs[${n.counter++}], ${e})`)
              : n.exprs.push(`r.insert(${n.parent}, exprs[${n.counter++}])`)),
          (n.path = e),
          (n.first = !1));
      }
    }
    return (
      (e.wrapProps = (t) => {
        const n = Object.getOwnPropertyDescriptors(t);
        for (const r in n)
          "function" != typeof n[r].value || n[r].value.length || e.dynamicProperty(t, r);
        return t;
      }),
      function (t, ...r) {
        const o = Nw.get(t) || u(t, { funcBuilder: n });
        return o[0].create(o, r, e);
      }
    );
  })({
    effect: zv,
    style: Py,
    insert: My,
    untrack: Qv,
    spread: Ny,
    createComponent: Ub,
    delegateEvents: Ay,
    classList: Oy,
    mergeProps: Hb,
    dynamicProperty: Ry,
    setAttribute: Sy,
    setAttributeNS: ky,
    addEventListener: By,
    Aliases: dy,
    getPropAlias: hy,
    Properties: cy,
    ChildProperties: fy,
    DelegatedEvents: my,
    SVGElements: gy,
    SVGNamespace: vy,
  }),
  qw = e({ Fragment: () => Qw, jsx: () => Gw, jsxDEV: () => Gw, jsxs: () => Gw });
function Qw(e) {
  return e.children;
}
function Gw(e, t) {
  return Fw(e, t);
}
var Kw = e({
    $RAW: () => Xw,
    DEV: () => {},
    createMutable: () => m_,
    createStore: () => d_,
    modifyMutable: () => g_,
    produce: () => A_,
    reconcile: () => w_,
    unwrap: () => n_,
  }),
  Xw = Symbol("store-raw"),
  Yw = Symbol("store-node"),
  Zw = Symbol("store-has"),
  Jw = Symbol("store-self");
function e_(e) {
  let t = e[vv];
  if (!t && (Object.defineProperty(e, vv, { value: (t = new Proxy(e, a_)) }), !Array.isArray(e))) {
    const n = Object.keys(e),
      r = Object.getOwnPropertyDescriptors(e),
      u = Object.getPrototypeOf(e),
      o =
        null !== u &&
        null !== e &&
        "object" == typeof e &&
        !Array.isArray(e) &&
        u !== Object.prototype;
    if (o) {
      const e = Object.getOwnPropertyDescriptors(u);
      (n.push(...Object.keys(e)), Object.assign(r, e));
    }
    for (let i = 0, a = n.length; i < a; i++) {
      const u = n[i];
      (o && "constructor" === u) ||
        (r[u].get &&
          Object.defineProperty(e, u, {
            configurable: !0,
            enumerable: r[u].enumerable,
            get: r[u].get.bind(t),
          }));
    }
  }
  return t;
}
function t_(e) {
  let t;
  return (
    null != e &&
    "object" == typeof e &&
    (e[vv] || !(t = Object.getPrototypeOf(e)) || t === Object.prototype || Array.isArray(e))
  );
}
function n_(e, t = new Set()) {
  let n, r, u, o;
  if ((n = null != e && e[Xw])) return n;
  if (!t_(e) || t.has(e)) return e;
  if (Array.isArray(e)) {
    Object.isFrozen(e) ? (e = e.slice(0)) : t.add(e);
    for (let n = 0, o = e.length; n < o; n++) ((u = e[n]), (r = n_(u, t)) !== u && (e[n] = r));
  } else {
    Object.isFrozen(e) ? (e = Object.assign({}, e)) : t.add(e);
    const n = Object.keys(e),
      i = Object.getOwnPropertyDescriptors(e);
    for (let a = 0, s = n.length; a < s; a++)
      ((o = n[a]), i[o].get || ((u = e[o]), (r = n_(u, t)) !== u && (e[o] = r)));
  }
  return e;
}
function r_(e, t) {
  let n = e[t];
  return (n || Object.defineProperty(e, t, { value: (n = Object.create(null)) }), n);
}
function u_(e, t, n) {
  if (e[t]) return e[t];
  const [r, u] = Mv(n, { equals: !1, internal: !0 });
  return ((r.$ = u), (e[t] = r));
}
function o_(e) {
  Zv() && u_(r_(e, Yw), Jw)();
}
function i_(e) {
  return (o_(e), Reflect.ownKeys(e));
}
var a_ = {
  get(e, t, n) {
    if (t === Xw) return e;
    if (t === vv) return n;
    if (t === yv) return (o_(e), n);
    const r = r_(e, Yw),
      u = r[t];
    let o = u ? u() : e[t];
    if (t === Yw || t === Zw || "__proto__" === t) return o;
    if (!u) {
      const n = Object.getOwnPropertyDescriptor(e, t);
      !Zv() ||
        ("function" == typeof o && !e.hasOwnProperty(t)) ||
        (n && n.get) ||
        (o = u_(r, t, o)());
    }
    return t_(o) ? e_(o) : o;
  },
  has: (e, t) =>
    t === Xw ||
    t === vv ||
    t === yv ||
    t === Yw ||
    t === Zw ||
    "__proto__" === t ||
    (Zv() && u_(r_(e, Zw), t)(), t in e),
  set: () => !0,
  deleteProperty: () => !0,
  ownKeys: i_,
  getOwnPropertyDescriptor: function (e, t) {
    const n = Reflect.getOwnPropertyDescriptor(e, t);
    return n && !n.get && n.configurable && t !== vv && t !== Yw
      ? (delete n.value, delete n.writable, (n.get = () => e[vv][t]), n)
      : n;
  },
};
function s_(e, t, n, r = !1) {
  if ("__proto__" === t) return;
  if (!r && e[t] === n) return;
  const u = e[t],
    o = e.length;
  void 0 === n
    ? (delete e[t], e[Zw] && e[Zw][t] && void 0 !== u && e[Zw][t].$())
    : ((e[t] = n), e[Zw] && e[Zw][t] && void 0 === u && e[Zw][t].$());
  let i,
    a = r_(e, Yw);
  if (((i = u_(a, t, u)) && i.$(() => n), Array.isArray(e) && e.length !== o)) {
    for (let t = e.length; t < o; t++) (i = a[t]) && i.$();
    (i = u_(a, "length", o)) && i.$(e.length);
  }
  (i = a[Jw]) && i.$();
}
function l_(e, t) {
  const n = Object.keys(t);
  for (let r = 0; r < n.length; r += 1) {
    const u = n[r];
    c_(u) || s_(e, u, t[u]);
  }
}
function c_(e) {
  return "__proto__" === e || "constructor" === e || "prototype" === e;
}
function f_(e, t, n = []) {
  let r,
    u = e;
  if (t.length > 1) {
    r = t.shift();
    const o = typeof r,
      i = Array.isArray(e);
    if ("string" === o && ("__proto__" === r || (t.length > 1 && c_(r)))) return;
    if (Array.isArray(r)) {
      for (let u = 0; u < r.length; u++) f_(e, [r[u]].concat(t), n);
      return;
    }
    if (i && "function" === o) {
      for (let u = 0; u < e.length; u++) r(e[u], u) && f_(e, [u].concat(t), n);
      return;
    }
    if (i && "object" === o) {
      const { from: u = 0, to: o = e.length - 1, by: i = 1 } = r;
      for (let r = u; r <= o; r += i) f_(e, [r].concat(t), n);
      return;
    }
    if (t.length > 1) return void f_(e[r], t, [r].concat(n));
    ((u = e[r]), (n = [r].concat(n)));
  }
  let o = t[0];
  ("function" == typeof o && ((o = o(u, n)), o === u)) ||
    (void 0 === r && null == o) ||
    ((o = n_(o)), void 0 === r || (t_(u) && t_(o) && !Array.isArray(o)) ? l_(u, o) : s_(e, r, o));
}
function d_(...[e, t]) {
  const n = n_(e || {}),
    r = Array.isArray(n);
  return [
    e_(n),
    function (...e) {
      qv(() => {
        r && 1 === e.length
          ? (function (e, t) {
              if (("function" == typeof t && (t = t(e)), (t = n_(t)), Array.isArray(t))) {
                if (e === t) return;
                let n = 0,
                  r = t.length;
                for (; n < r; n++) {
                  const r = t[n];
                  e[n] !== r && s_(e, n, r);
                }
                s_(e, "length", r);
              } else l_(e, t);
            })(n, e[0])
          : f_(n, e);
      });
    },
  ];
}
var p_ = {
  get(e, t, n) {
    if (t === Xw) return e;
    if (t === vv) return n;
    if (t === yv) return (o_(e), n);
    const r = r_(e, Yw),
      u = r[t];
    let o = u ? u() : e[t];
    if (t === Yw || t === Zw || "__proto__" === t) return o;
    if (!u) {
      const u = Object.getOwnPropertyDescriptor(e, t),
        i = "function" == typeof o;
      if (!Zv() || (i && !e.hasOwnProperty(t)) || (u && u.get)) {
        if (null != o && i && o === Array.prototype[t])
          return (...e) => qv(() => Array.prototype[t].apply(n, e));
      } else o = u_(r, t, o)();
    }
    return t_(o) ? h_(o) : o;
  },
  has: (e, t) =>
    t === Xw ||
    t === vv ||
    t === yv ||
    t === Yw ||
    t === Zw ||
    "__proto__" === t ||
    (Zv() && u_(r_(e, Zw), t)(), t in e),
  set: (e, t, n) => (qv(() => s_(e, t, n_(n))), !0),
  deleteProperty: (e, t) => (qv(() => s_(e, t, void 0, !0)), !0),
  ownKeys: i_,
  getOwnPropertyDescriptor: function (e, t) {
    const n = Reflect.getOwnPropertyDescriptor(e, t);
    return (
      !n ||
        n.get ||
        n.set ||
        !n.configurable ||
        t === vv ||
        t === Yw ||
        (delete n.value,
        delete n.writable,
        (n.get = () => e[vv][t]),
        (n.set = (n) => (e[vv][t] = n))),
      n
    );
  },
};
function h_(e) {
  let t = e[vv];
  if (!t) {
    Object.defineProperty(e, vv, { value: (t = new Proxy(e, p_)) });
    const n = Object.keys(e),
      r = Object.getOwnPropertyDescriptors(e),
      u = Object.getPrototypeOf(e),
      o =
        null !== u &&
        null !== e &&
        "object" == typeof e &&
        !Array.isArray(e) &&
        u !== Object.prototype;
    if (o) {
      let e = u;
      for (; null != e;) {
        const t = Object.getOwnPropertyDescriptors(e);
        (n.push(...Object.keys(t)), Object.assign(r, t), (e = Object.getPrototypeOf(e)));
      }
    }
    for (let i = 0, a = n.length; i < a; i++) {
      const u = n[i];
      if (!o || "constructor" !== u) {
        if (r[u].get) {
          const n = r[u].get.bind(t);
          Object.defineProperty(e, u, { get: n, configurable: !0 });
        }
        if (r[u].set) {
          const n = r[u].set,
            o = (e) => qv(() => n.call(t, e));
          Object.defineProperty(e, u, { set: o, configurable: !0 });
        }
      }
    }
  }
  return t;
}
function m_(e, t) {
  return h_(n_(e || {}));
}
function g_(e, t) {
  qv(() => t(n_(e)));
}
var v_ = Symbol("store-root");
function b_(e) {
  return "__proto__" === e || "constructor" === e || "prototype" === e;
}
function y_(e, t, n, r, u) {
  if (b_(n)) return;
  const o = t[n];
  if (e === o) return;
  const i = Array.isArray(e);
  if (n !== v_ && (!t_(e) || !t_(o) || i !== Array.isArray(o) || (u && e[u] !== o[u])))
    return void s_(t, n, e);
  if (i) {
    if (e.length && o.length && (!r || (u && e[0] && null != e[0][u]))) {
      let t, n, i, a, s, l, c, f;
      for (
        i = 0, a = Math.min(o.length, e.length);
        i < a && (o[i] === e[i] || (u && o[i] && e[i] && o[i][u] && o[i][u] === e[i][u]));
        i++
      )
        y_(e[i], o, i, r, u);
      const d = new Array(e.length),
        p = new Map();
      for (
        a = o.length - 1, s = e.length - 1;
        a >= i &&
        s >= i &&
        (o[a] === e[s] || (u && o[a] && e[s] && o[a][u] && o[a][u] === e[s][u]));
        a--, s--
      )
        d[s] = o[a];
      if (i > s || i > a) {
        for (n = i; n <= s; n++) s_(o, n, e[n]);
        for (; n < e.length; n++) (s_(o, n, d[n]), y_(e[n], o, n, r, u));
        return void (o.length > e.length && s_(o, "length", e.length));
      }
      for (c = new Array(s + 1), n = s; n >= i; n--)
        ((l = e[n]),
          (f = u && l ? l[u] : l),
          (t = p.get(f)),
          (c[n] = void 0 === t ? -1 : t),
          p.set(f, n));
      for (t = i; t <= a; t++)
        ((l = o[t]),
          (f = u && l ? l[u] : l),
          (n = p.get(f)),
          void 0 !== n && -1 !== n && ((d[n] = o[t]), (n = c[n]), p.set(f, n)));
      for (n = i; n < e.length; n++)
        n in d ? (s_(o, n, d[n]), y_(e[n], o, n, r, u)) : s_(o, n, e[n]);
    } else for (let t = 0, n = e.length; t < n; t++) y_(e[t], o, t, r, u);
    return void (o.length > e.length && s_(o, "length", e.length));
  }
  const a = Object.keys(e);
  for (let l = 0, c = a.length; l < c; l++) b_(a[l]) || y_(e[a[l]], o, a[l], r, u);
  const s = Object.keys(o);
  for (let l = 0, c = s.length; l < c; l++) void 0 === e[s[l]] && s_(o, s[l], void 0);
}
function w_(e, t = {}) {
  const { merge: n, key: r = "id" } = t,
    u = n_(e);
  return (e) => {
    if (!t_(e) || !t_(u)) return u;
    const t = y_(u, { [v_]: e }, v_, n, r);
    return void 0 === t ? e : t;
  };
}
var __ = new WeakMap(),
  E_ = {
    get(e, t) {
      if (t === Xw) return e;
      const n = e[t];
      if (t === vv || t === yv || t === Yw || t === Zw || "__proto__" === t) return n;
      let r;
      return t_(n) ? __.get(n) || (__.set(n, (r = new Proxy(n, E_))), r) : n;
    },
    set: (e, t, n) => (s_(e, t, n_(n)), !0),
    deleteProperty: (e, t) => (s_(e, t, void 0, !0), !0),
  };
function A_(e) {
  return (t) => {
    if (t_(t)) {
      let n;
      ((n = __.get(t)) || __.set(t, (n = new Proxy(t, E_))), e(n));
    }
    return t;
  };
}
function C_(e) {
  return {
    lang: e?.lang ?? undefined,
    message: e?.message,
    abortEarly: e?.abortEarly ?? undefined,
    abortPipeEarly: e?.abortPipeEarly ?? undefined,
  };
}
function F_(e) {
  const t = typeof e;
  return "string" === t
    ? `"${e}"`
    : "number" === t || "bigint" === t || "boolean" === t
      ? `${e}`
      : "object" === t || "function" === t
        ? ((e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null")
        : t;
}
function S_(e, t, n, r, u) {
  const o = u && "input" in u ? u.input : n.value,
    i = u?.expected ?? e.expects ?? null,
    a = u?.received ?? F_(o),
    s = {
      kind: e.kind,
      type: e.type,
      input: o,
      expected: i,
      received: a,
      message: `Invalid ${t}: ${i ? `Expected ${i} but r` : "R"}eceived ${a}`,
      requirement: e.requirement,
      path: u?.path,
      issues: u?.issues,
      lang: r.lang,
      abortEarly: r.abortEarly,
      abortPipeEarly: r.abortPipeEarly,
    },
    l = "schema" === e.kind,
    c =
      u?.message ??
      e.message ??
      (e.reference, void s.lang) ??
      (l ? void s.lang : null) ??
      r.message ??
      void s.lang;
  (void 0 !== c && (s.message = "function" == typeof c ? c(s) : c),
    l && (n.typed = !1),
    n.issues ? n.issues.push(s) : (n.issues = [s]));
}
function k_(e) {
  return { version: 1, vendor: "valibot", validate: (t) => e["~run"]({ value: t }, C_()) };
}
function D_(e, t, n) {
  return "function" == typeof e.fallback ? e.fallback(t, n) : e.fallback;
}
function x_(e, t, n) {
  return "function" == typeof e.default ? e.default(t, n) : e.default;
}
function B_(e, t) {
  return {
    kind: "schema",
    type: "custom",
    reference: B_,
    expects: "unknown",
    async: !1,
    check: e,
    message: t,
    get "~standard"() {
      return k_(this);
    },
    "~run"(e, t) {
      return (this.check(e.value) ? (e.typed = !0) : S_(this, "type", e, t), e);
    },
  };
}
function O_(e, t) {
  return {
    kind: "schema",
    type: "object",
    reference: O_,
    expects: "Object",
    async: !1,
    entries: e,
    message: t,
    get "~standard"() {
      return k_(this);
    },
    "~run"(e, t) {
      const n = e.value;
      if (n && "object" == typeof n) {
        ((e.typed = !0), (e.value = {}));
        for (const r in this.entries) {
          const u = this.entries[r];
          if (
            r in n ||
            (("exact_optional" === u.type || "optional" === u.type || "nullish" === u.type) &&
              void 0 !== u.default)
          ) {
            const o = r in n ? n[r] : x_(u),
              i = u["~run"]({ value: o }, t);
            if (i.issues) {
              const u = { type: "object", origin: "value", input: n, key: r, value: o };
              for (const t of i.issues)
                (t.path ? t.path.unshift(u) : (t.path = [u]), e.issues?.push(t));
              if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
                e.typed = !1;
                break;
              }
            }
            (i.typed || (e.typed = !1), (e.value[r] = i.value));
          } else if (void 0 !== u.fallback) e.value[r] = D_(u);
          else if (
            "exact_optional" !== u.type &&
            "optional" !== u.type &&
            "nullish" !== u.type &&
            (S_(this, "key", e, t, {
              input: void 0,
              expected: `"${r}"`,
              path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
            }),
            t.abortEarly)
          )
            break;
        }
      } else S_(this, "type", e, t);
      return e;
    },
  };
}
var P_ = (function () {
    const e = "undefined" != typeof document && document.createElement("link").relList;
    return e && e.supports && e.supports("modulepreload") ? "modulepreload" : "preload";
  })(),
  T_ = {},
  N_ = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      const e = document.getElementsByTagName("link"),
        o = document.querySelector("meta[property=csp-nonce]"),
        i = o?.nonce || o?.getAttribute("nonce");
      ((u = t.map((t) => {
        if (
          ((t = (function (e, t) {
            return new URL(e, t).href;
          })(t, n)),
          t in T_)
        )
          return;
        T_[t] = !0;
        const r = t.endsWith(".css"),
          u = r ? '[rel="stylesheet"]' : "";
        if (n)
          for (let n = e.length - 1; n >= 0; n--) {
            const u = e[n];
            if (u.href === t && (!r || "stylesheet" === u.rel)) return;
          }
        else if (document.querySelector(`link[href="${t}"]${u}`)) return;
        const o = document.createElement("link");
        return (
          (o.rel = r ? "stylesheet" : P_),
          r || (o.as = "script"),
          (o.crossOrigin = ""),
          (o.href = t),
          i && o.setAttribute("nonce", i),
          document.head.appendChild(o),
          r
            ? new Promise((e, n) => {
                (o.addEventListener("load", e),
                  o.addEventListener("error", () =>
                    n(new Error(`Unable to preload CSS for ${t}`)),
                  ));
              })
            : void 0
        );
      })),
        (r = Promise.all(
          u.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: "fulfilled", value: e }),
              (e) => ({ status: "rejected", reason: e }),
            ),
          ),
        )));
    }
    var u;
    function o(e) {
      const t = new Event("vite:preloadError", { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return r.then((t) => {
      for (const e of t || []) "rejected" === e.status && o(e.reason);
      return e().catch(o);
    });
  },
  R_ = !1,
  j_ = new Map(),
  M_ = new Map();
var L_ = O_({ default: O_({ plugin: B_((e) => "function" == typeof e, "Is not a function") }) });
async function z_(e) {
  try {
    var t = (function () {
      var e =
          "function" == typeof SuppressedError
            ? SuppressedError
            : function (e, t) {
                var n = Error();
                return ((n.name = "SuppressedError"), (n.error = e), (n.suppressed = t), n);
              },
        t = {},
        n = [];
      function r(e, t) {
        if (null != t) {
          if (Object(t) !== t)
            throw new TypeError(
              "using declarations can only be used with objects, functions, null, or undefined.",
            );
          if (e) var r = t[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
          if (void 0 === r && ((r = t[Symbol.dispose || Symbol.for("Symbol.dispose")]), e))
            var u = r;
          if ("function" != typeof r) throw new TypeError("Object is not disposable.");
          (u &&
            (r = function () {
              try {
                u.call(t);
              } catch (e) {
                return Promise.reject(e);
              }
            }),
            n.push({ v: t, d: r, a: e }));
        } else e && n.push({ d: t, a: e });
        return t;
      }
      return {
        e: t,
        u: r.bind(null, !1),
        a: r.bind(null, !0),
        d: function () {
          var r,
            u = this.e,
            o = 0;
          function i() {
            for (; (r = n.pop());)
              try {
                if (!r.a && 1 === o) return ((o = 0), n.push(r), Promise.resolve().then(i));
                if (r.d) {
                  var e = r.d.call(r.v);
                  if (r.a) return ((o |= 2), Promise.resolve(e).then(i, a));
                } else o |= 1;
              } catch (e) {
                return a(e);
              }
            if (1 === o) return u !== t ? Promise.reject(u) : Promise.resolve();
            if (u !== t) throw u;
          }
          function a(n) {
            return ((u = u !== t ? new e(n, u) : n), i());
          }
          return i();
        },
      };
    })();
    if (!e) throw new Error(`Can't load plugin with incorrect url: ${e}`);
    if (!R_)
      throw new Error(
        "Can't load plugin because it's not injected.\n\nPlease add this code into main file (usually index.tsx):\n\nimport { injectGFPlugins } from '@wg/plugin_sdk'\n\ninjectGFPlugins()\n",
      );
    const u = ((r = e), Symbol.for(r.split("mono/")[1] || "unknown"));
    if (M_.has(u)) return M_.get(u);
    if (j_.has(u)) return j_.get(u);
    const o = (function () {
      let e = Nt,
        t = Nt;
      const n = new Promise((n, r) => {
        ((t = n), (e = r));
      });
      return {
        then: n.then.bind(n),
        catch: n.catch.bind(n),
        finally: n.finally.bind(n),
        reject: e,
        resolve: t,
      };
    })();
    t.u(((n = () => M_.delete(u)), { [Symbol.dispose]: n }));
    const i = await N_(() => import(e), [], import.meta.url);
    if (
      !(function (e, t) {
        return !e["~run"]({ value: t }, { abortEarly: !0 }).issues;
      })(L_, i)
    )
      throw new Error(`Not is plugin ${e}`);
    const a = await i.default.plugin({ id: u, url: e });
    return (
      j_.set(u, a),
      o.resolve(a),
      {
        id: u,
        init: a.init,
        destroy: async () => {
          (j_.delete(u), await a.destroy());
        },
      }
    );
  } catch (u) {
    t.e = u;
  } finally {
    t.d();
  }
  var n, r;
}
function U_() {
  R_
    ? console.warn("Plugin system already injected")
    : ((window.module_externals = {
        React: le.default,
        ReactDOM: ce.default,
        jsxDevRuntime: !1,
        jsxRuntime: ka.default,
        mobx: Yt,
        mobxUtils: fd,
        mobxReactLite: Np,
        awilix: r,
        solid: Xg,
        solidH: Aw,
        solidHtml: Sw,
        solidJsxDevRuntime: !1,
        solidJsxRuntime: qw,
        solidStore: Kw,
        solidWeb: ly,
        wg: { mediaWrapper: za },
      }),
      (R_ = !0));
}
var I_ = "Tooltip_decorator_b3486d4e",
  W_ = $p("Base", "Tooltip_6d997cee"),
  $_ = $p("Decorator", I_),
  V_ = (0, le.forwardRef)(function ({ children: e, ...t }, n) {
    const r = (0, le.useRef)(null);
    return (
      (0, le.useLayoutEffect)(() => {
        const e = Ve("rem");
        ((document.body.style.width = `${e.width}rem`),
          (document.body.style.height = `${e.height}rem`));
      }, []),
      Va(r, (e) => {
        const t = e.target;
        if (!(t instanceof HTMLElement)) return;
        const n = t.getBoundingClientRect(),
          r = Math.ceil(ht(Math.max(t.scrollWidth, n.width))),
          u = Math.ceil(ht(Math.max(t.scrollHeight, n.height)));
        (!(function (e, t, n = "px") {
          "rem" === n ? viewEnv.resizeViewRem(e, t) : viewEnv.resizeViewPx(e, t);
        })(r, u, "rem"),
          (document.body.style.width = `${r}rem`),
          (document.body.style.height = `${u}rem`));
        const o = window.getComputedStyle(t);
        var i;
        ((i = {
          top: parseInt(o.getPropertyValue("padding-top"), 10),
          left: parseInt(o.getPropertyValue("padding-left"), 10),
          right: parseInt(o.getPropertyValue("padding-right"), 10),
          bottom: parseInt(o.getPropertyValue("padding-bottom"), 10),
        }),
          viewEnv.setHitAreaPaddingsRem(i.top, i.right, i.bottom, i.left, 15));
      }),
      (0, ka.jsx)(W_, {
        ...t,
        ref: function (e) {
          ((r.current = e), "function" == typeof n ? n(e) : n && (n.current = e));
        },
        children: e,
      })
    );
  });
V_.Decorator = $_;
function H_(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
function q_(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Q_ = e({
    mouse: () => eE,
    off: () => Z_,
    on: () => Y_,
    onMinimize: () => X_,
    onResize: () => G_,
    onScaleUpdated: () => K_,
  }),
  G_ = H_("clientResized"),
  K_ = H_("self.onScaleUpdated"),
  X_ = H_("clientMinimized"),
  Y_ = (e, t) => engine.on(e, t),
  Z_ = (e, t) => engine.off(e, t),
  J_ = { down: H_("mousedown"), up: H_("mouseup"), move: H_("mousemove") };
var eE = (function () {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && q_(!1);
  }
  function n() {
    e.enabled && q_(!0);
  }
  function r() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", n))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", n))
      : q_(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, n) => (
        (t[n] = (function (t) {
          return (n) => {
            e.listeners += 1;
            let u = !0;
            const o = `mouse${t}`,
              i = J_[t]((e) => n([e, "outside"]));
            function a(e) {
              n([e, "inside"]);
            }
            return (
              window.addEventListener(o, a),
              r(),
              () => {
                u && (i(), window.removeEventListener(o, a), (e.listeners -= 1), r(), (u = !1));
              }
            );
          };
        })(n)),
        t
      ),
      {},
    ),
    disable() {
      ((e.enabled = !1), r());
    },
    enable() {
      ((e.enabled = !0), r());
    },
    enableOutside() {
      e.enabled && q_(!0);
    },
    disableOutside() {
      e.enabled && q_(!1);
    },
  };
})();
function tE(e) {
  engine.call("PlaySound", e).catch((t) => {
    console.error(`playSound('${e}'): `, t);
  });
}
function nE(e, t) {
  engine.call("SetRTPCGlobal", e, t).catch((n) => {
    console.error(`setRTPC('${e}', '${t}'): `, n);
  });
}
var rE = e({
  events: () => Q_,
  getMouseGlobalPosition: () => oE,
  getSize: () => uE,
  graphicsQuality: () => iE,
  playSound: () => tE,
  setRTPC: () => nE,
});
function uE(e = "px") {
  return "rem" === e ? viewEnv.getClientSizeRem() : viewEnv.getClientSizePx();
}
function oE(e = "px") {
  return "rem" === e ? viewEnv.getMouseGlobalPositionRem() : viewEnv.getMouseGlobalPositionPx();
}
var iE = {
    isLow: () => 1 === viewEnv.getGraphicsQuality(),
    isHigh: () => 0 === viewEnv.getGraphicsQuality(),
    get: () => viewEnv.getGraphicsQuality(),
  },
  aE = {
    toUpperCase: (e) => window.systemLocale.toUpperCase(e),
    toLowerCase: (e) => window.systemLocale.toLowerCase(e),
  },
  sE = { highlight: "highlight", click: "play", yes1: "yes1" },
  lE = {
    play: { ...Object.keys(sE).reduce((e, t) => ((e[t] = () => tE(sE[t])), e), {}), sound: tE },
    setRTPC: nE,
  },
  cE = ["I", "IV", "V", "IX", "X", "XL", "L", "XC", "C", "CD", "D", "CM", "M"],
  fE = [1, 4, 5, 9, 10, 40, 50, 90, 100, 400, 500, 900, 1e3];
["ko", "no"].includes(R.strings.settings.LANGUAGE_CODE());
var dE = e({ getBgUrl: () => hE, getTextureUrl: () => pE });
function pE(e, t, n = 1) {
  return viewEnv.getChildTexturePath(e, t.width, t.height, n);
}
function hE(e, t, n) {
  return `url(${pE(e, t, n)})`;
}
var mE = { showing: 0, shown: 1, hiding: 2, hidden: 3 },
  gE = {
    onTextureFrozen: H_("self.onTextureFrozen"),
    onTextureReady: H_("self.onTextureReady"),
    onDomBuilt: H_("self.onDomBuilt"),
    onLoaded: H_("self.onLoaded"),
    onDisplayChanged: H_("self.onShowingStatusChanged"),
    onFocusUpdated: H_("self.onFocusChanged"),
    children: {
      onAdded: H_("children.onAdded"),
      onLoaded: H_("children.onLoaded"),
      onRemoved: H_("children.onRemoved"),
      onAttached: H_("children.onAttached"),
      onTextureReady: H_("children.onTextureReady"),
      onRequestPosition: H_("children.requestPosition"),
    },
  },
  vE = 2,
  bE = 16,
  yE = 32,
  wE = 64,
  _E = (e, t) => {
    const n = "GFViewEventProxy";
    if (void 0 !== t) {
      const { args: u, ...o } = t;
      return void 0 !== u
        ? viewEnv.handleViewEvent({
            __Type: n,
            type: e,
            ...o,
            arguments:
              ((r = u),
              Object.entries(r).map(([e, t]) => {
                const n = "GFValueProxy";
                switch (typeof t) {
                  case "number":
                    return { __Type: n, name: e, number: t };
                  case "boolean":
                    return { __Type: n, name: e, bool: t };
                  default:
                    return { __Type: n, name: e, string: t.toString() };
                }
              })),
          })
        : viewEnv.handleViewEvent({ __Type: n, type: e, ...o });
    }
    return viewEnv.handleViewEvent({ __Type: n, type: e });
    var r;
  },
  EE = {
    close(e) {
      _E("popover" === e ? vE : yE);
    },
    minimize() {
      _E(wE);
    },
    move(e) {
      _E(bE, { isMouseEvent: !0, on: e });
    },
  },
  AE = e({
    addModelObserver: () => DE,
    addPreloadTexture: () => FE,
    arabic2roman: () => VE,
    children: () => dE,
    displayStatus: () => mE,
    displayStatusIs: () => qE,
    enableFullScreenModeSupported: () => KE,
    events: () => gE,
    extraSize: () => QE,
    forceTriggerMouseMove: () => IE,
    freezeTextureBeforeResize: () => TE,
    getBrowserTexturePath: () => kE,
    getDisplayStatus: () => WE,
    getExternalPaddingsRem: () => HE,
    getFontNames: () => $E,
    getScale: () => NE,
    getSize: () => BE,
    getViewGlobalPosition: () => PE,
    initExternalPaddings: () => XE,
    isEventHandled: () => UE,
    isFocused: () => LE,
    pxToRem: () => RE,
    remToPx: () => jE,
    resize: () => OE,
    sendEvent: () => EE,
    setAnimateWindow: () => ME,
    setEventHandled: () => zE,
    setInputPaddingsRem: () => SE,
    setSidePaddingsRem: () => xE,
    whenTutorialReady: () => GE,
  }),
  CE = 15;
function FE(e) {
  viewEnv.addPreloadTexture(e);
}
function SE(e) {
  viewEnv.setHitAreaPaddingsRem(e, e, e, e, CE);
}
function kE(e, t, n, r = 1) {
  return viewEnv.getWebBrowserTexturePath(e, t, n, r);
}
function DE(e, t, n) {
  return viewEnv.addDataChangedCallback(e, t, n);
}
function xE(e) {
  viewEnv.setHitAreaPaddingsRem(e.top, e.right, e.bottom, e.left, CE);
}
function BE(e = "px") {
  return "rem" === e ? viewEnv.getViewSizeRem() : viewEnv.getViewSizePx();
}
function OE(e, t, n = "px") {
  return "rem" === n ? viewEnv.resizeViewRem(e, t) : viewEnv.resizeViewPx(e, t);
}
function PE(e = "rem") {
  const t = viewEnv.getViewGlobalPositionRem();
  return "rem" === e ? t : { x: jE(t.x), y: jE(t.y) };
}
function TE() {
  viewEnv.freezeTextureBeforeResize();
}
function NE() {
  return viewEnv.getScale();
}
function RE(e) {
  return viewEnv.pxToRem(e);
}
function jE(e) {
  return viewEnv.remToPx(e);
}
function ME(e, t) {
  viewEnv.setAnimateWindow(e, t);
}
function LE() {
  return viewEnv.isFocused();
}
function zE() {
  return viewEnv.setEventHandled();
}
function UE() {
  return viewEnv.isEventHandled();
}
function IE() {
  viewEnv.forceTriggerMouseMove();
}
function WE() {
  return viewEnv.getShowingStatus();
}
var $E = (() => {
    let e = [];
    return () => (0 === e.length && (e = Object.keys(viewEnv.getFontsConfig())), e);
  })(),
  VE = function (e) {
    let t = "";
    for (let n = fE.length - 1; n >= 0; n--) for (; e >= fE[n];) ((t += cE[n]), (e -= fE[n]));
    return t;
  };
function HE() {
  return viewEnv.getExternalPaddingsRem();
}
var qE = Object.keys(mE).reduce(
    (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === mE[t]), e),
    {},
  ),
  QE = {
    set: (e, t) => {
      viewEnv.setExtraSizeRem(e, t);
    },
    get: (e, t) => {
      viewEnv.getExtraSizeRem(e, t);
    },
  },
  GE = Promise.all([
    new Promise((e) => {
      window.isDomBuilt ? e() : gE.onDomBuilt(e);
    }),
    engine.whenReady,
  ]);
function KE() {
  viewEnv.setFullscreenModeSupported(!0);
}
function XE(e) {
  function t() {
    const { top: t, right: n, bottom: r, left: u } = viewEnv.getExternalPaddingsRem();
    (e.style.setProperty("--external-padding-top", `${t}rem`),
      e.style.setProperty("--external-padding-right", `${n}rem`),
      e.style.setProperty("--external-padding-bottom", `${r}rem`),
      e.style.setProperty("--external-padding-left", `${u}rem`));
  }
  (t(), engine.on("self.onPaddingsUpdated", () => t()));
}
var YE = { view: AE, client: rE, sound: lE, intl: aE };
function ZE() {}
var JE = (e) => {
  (0, le.useEffect)(e, []);
};
var eA = (0, le.forwardRef)(function (
    {
      src: e,
      className: t,
      autoplay: n = !1,
      style: r,
      loop: u = !1,
      isPrebufferKeyframes: o,
      keyframesNameConfig: i,
      onClick: a,
      ...s
    },
    l,
  ) {
    const c = l,
      f = (0, le.useRef)(null);
    var d;
    return (
      JE(() => {
        let e = !1;
        return YE.view.events.onDisplayChanged((t, n) => {
          const r = f.current;
          r &&
            (n === YE.view.displayStatus.hidden
              ? ((e = r.paused), r.pause())
              : e || n !== YE.view.displayStatus.shown || r.play());
        });
      }),
      JE(() => {
        let e = !1;
        return YE.client.events.onMinimize((t) => {
          const n = f.current;
          n && (t ? ((e = n.paused), n.pause()) : e || n.play());
        });
      }),
      (0, le.useEffect)(
        () =>
          ((e) => {
            let t,
              n = null;
            return (
              (n = requestAnimationFrame(() => {
                n = requestAnimationFrame(() => {
                  ((n = null), (t = e()));
                });
              })),
              () => {
                ("function" == typeof t && t(), null !== n && cancelAnimationFrame(n));
              }
            );
          })(() => {
            const e = f.current;
            if (!c || !e || !o) return void (e?.cohFastSeek && (e.cohFastSeek = !1));
            const t = e.cohGetKeyframeTimestamps ? e.cohGetKeyframeTimestamps() : [];
            t.length > 0
              ? ((e.cohFastSeek = !0),
                t.map((t) => {
                  e?.cohPrebufferKeyframe && e.cohPrebufferKeyframe(t);
                }))
              : console.warn("Can't prebuffered keyframes, keyframes was not found");
          }),
        [o, c],
      ),
      (0, le.useEffect)(() => {
        if (c && f.current) {
          const e = { changeTimeHandlers: [], changeKeyframeHandlers: [], changeTimeLoop: ZE },
            t = () => {
              let t = 0;
              const [n, r] = (function (e) {
                let t = 0;
                return [
                  function n() {
                    (e(), (t = requestAnimationFrame(n)));
                  },
                  function () {
                    cancelAnimationFrame(t);
                  },
                ];
              })(() => {
                if (f.current) {
                  const { currentTime: n, duration: r } = f.current;
                  if (
                    (t !== n &&
                      (e.changeTimeHandlers.forEach((e) => e({ currentTime: n, duration: r })),
                      (t = n)),
                    f.current.paused || !c || !o)
                  )
                    return;
                  const u = f.current.cohGetKeyframeTimestamps
                    ? f.current.cohGetKeyframeTimestamps()
                    : [];
                  u.forEach((t, r) => {
                    void 0 !== u[r] &&
                      n > u[r] - 0.02 &&
                      n < u[r] &&
                      e.changeKeyframeHandlers.forEach((e) => {
                        const n = Object.keys(i ?? {})[r];
                        return e({ time: t, name: `${i ? n : `Point_${r}`}` });
                      });
                  });
                }
              });
              return (n(), r);
            };
          e.changeTimeLoop = t();
          const n = (t) => (
              e.changeTimeHandlers.push(t),
              () => {
                const { changeTimeHandlers: n } = e,
                  r = n.indexOf(t);
                r < 0
                  ? console.warn(
                      "Can't unsubscribe changeTimeHandler, this reference was not found",
                    )
                  : n.splice(r, 1);
              }
            ),
            r = (t) => (
              e.changeKeyframeHandlers.push(t),
              () => {
                const { changeKeyframeHandlers: n } = e,
                  r = n.indexOf(t);
                r < 0
                  ? console.warn(
                      "Can't unsubscribe changeKeyframeHandlers, this reference was not found",
                    )
                  : n.splice(r, 1);
              }
            ),
            u = () => f.current?.currentTime,
            a = () => f.current?.duration,
            s = (e) => {
              var t, n, r;
              f.current &&
                (f.current.currentTime =
                  ((t = 0), (n = f.current.duration), (r = e) < t ? t : r > n ? n : r));
            },
            l = () => f.current?.play(),
            d = () => f.current?.pause(),
            p = () => {
              (d(), s(0));
            },
            h = () =>
              f.current?.cohGetKeyframeTimestamps ? f.current.cohGetKeyframeTimestamps() : [],
            m = (e) => {
              (s(e), l());
            },
            g = (e) => {
              (s(e), d());
            },
            v = () => {
              ((e.changeTimeHandlers = []), (e.changeKeyframeHandlers = []), e.changeTimeLoop?.());
            },
            b = (e, t) => (
              f.current?.addEventListener(e, t),
              () => f.current?.removeEventListener(e, t)
            ),
            y = (e, t) => (
              f.current?.removeEventListener(e, t),
              () => f.current?.removeEventListener(e, t)
            );
          return (
            (c.current = {
              on: b,
              off: y,
              play: l,
              pause: d,
              stop: p,
              cleanup: v,
              getCurrentTime: u,
              getDuration: a,
              getCachedKeyframes: h,
              goToAndPlay: m,
              goToAndStop: g,
              setCurrentTime: s,
              domRef: f.current,
              onChangeTime: n,
              onKeyframes: r,
            }),
            () => {
              (v(), (c.current = null));
            }
          );
        }
      }, [i, c, o]),
      (0, le.useEffect)(() => {
        f.current && n && f.current.play();
      }, [n, u]),
      (d = () => {
        f.current?.pause();
      }),
      (0, le.useEffect)(() => d, []),
      (0, ka.jsx)("video", { src: e, className: t, style: r, loop: u, ref: f, onClick: a, ...s })
    );
  }),
  tA = (0, le.memo)(eA),
  nA = "Checkbox_background_ae1fc797",
  rA = "Checkbox_border_e1946121",
  uA = "Checkbox_overlay_451d33db",
  oA = "Checkbox_e00b9a0",
  iA = "Checkbox_base__enabled_5bfdfae9",
  aA = "Checkbox_label_58a00a56",
  sA = "Checkbox_base__small_70ef629e",
  lA = "Checkbox_base__medium_70ef629e",
  cA = "Checkbox_base__checked_70ef629e",
  fA = "Checkbox_checkIcon_968885f3",
  dA = "Checkbox_check_8341731a",
  pA = (0, le.forwardRef)(function ({ classNames: e, children: t, ...n }, r) {
    return (0, ka.jsxs)("div", {
      ...n,
      ref: r,
      className: de(dA, n.className, e?.base),
      children: [
        (0, ka.jsx)("div", { className: de(nA, e?.background) }),
        (0, ka.jsx)("div", { className: de(rA, e?.border) }),
        (0, ka.jsx)("div", { className: de(uA, e?.overlay) }),
        t,
      ],
    });
  }),
  hA = "medium",
  mA = "small",
  gA = $p("Checkbox", oA, {
    variants: { size: { [mA]: sA, [hA]: lA }, checked: { true: cA }, state: { enabled: iA } },
  }),
  vA = (0, le.forwardRef)(function (
    {
      checked: e,
      size: t = hA,
      disabled: n = !1,
      children: r,
      onMouseEnter: u,
      onClick: o,
      onCheckedChange: i,
      ...a
    },
    s,
  ) {
    const l = nd();
    return (0, ka.jsx)(gA, {
      ...a,
      ref: s,
      size: t,
      checked: e,
      state: n ? void 0 : "enabled",
      onMouseEnter: function (e) {
        (l.play("mouse-enter", { target: gA.displayName, original: e }), u?.(e));
      },
      onClick: function (t) {
        (l.play("click", { target: gA.displayName, original: t }), o?.(t), i(!e));
      },
      children: r,
    });
  });
function bA({ className: e, children: t }) {
  return (0, ka.jsx)("div", { className: de(aA, e), children: t });
}
var yA = (0, le.forwardRef)(function (
  { checked: e, classNames: t, children: n, checkPath: r = "ui_kit.checkbox.icon_check", ...u },
  o,
) {
  return (0, ka.jsxs)(vA, {
    ...u,
    ref: o,
    checked: e,
    children: [
      (0, ka.jsx)(pA, {
        className: t?.check,
        children: (0, ka.jsx)(qm, { path: r, className: de(fA, t?.checkIcon) }),
      }),
      n && (0, ka.jsx)(bA, { className: t?.label, children: n }),
    ],
  });
});
function wA(e, t = []) {
  const [n, r] = (0, le.useState)({ status: "loading" }),
    u = (0, le.useRef)(t);
  return (
    (0, le.useEffect)(() => {
      if (!e) return;
      const t = e;
      const n = (async function () {
        try {
          const e = await z_(t);
          return (r({ status: "loaded", result: await e.init(...u.current), instance: e }), e);
        } catch (e) {
          r({ status: "failure", error: e });
        }
      })();
      return () => {
        n.then((e) => e?.destroy());
      };
    }, [e]),
    n
  );
}
var _A = Object.fromEntries(Object.entries(wm).map(([e]) => [e, (e) => e]));
function EA(e, t = {}) {
  const n = dm(e, Pm);
  return String(km(n, _A, t));
}
var AA = (0, le.createContext)(void 0);
var CA = "Switcher_background_a88161d0",
  FA = "Switcher_border_a19f907",
  SA = "Switcher_overlay_de650936",
  kA = "Switcher_selectedOverlay_959b7a8f",
  DA = "Switcher_selectedItemBackground_f3f7ed7e",
  xA = "Switcher_selectedItemBorder_57699f22",
  BA = "Switcher_base__disabled_863a5f47",
  OA = "Switcher_base__size-small_df4dee40",
  PA = "Switcher_base__size-medium_d287fe48",
  TA = "Switcher_content_c83e02e5",
  NA = "Switcher_content__fontAligned_9342bb29",
  RA = "Switcher_base__type-horizontal_9ba1e4f",
  jA = "Switcher_item_ecea23cf",
  MA = "Switcher_base__type-vertical_9ba1e4f",
  LA = "Switcher_selectedOverlay__moved_beb6c80b",
  zA = "Switcher_selectedItem_c6995287",
  UA = "Switcher_selectedItem__moved_5f74b720",
  IA = "Switcher_selectedItemContent_34994102";
var WA = { small: "small", medium: "medium" },
  $A = { vertical: "vertical", horizontal: "horizontal" },
  VA = $p("Button", "Switcher_825add0a", {
    variants: {
      type: { [$A.horizontal]: RA, [$A.vertical]: MA },
      size: { [WA.small]: OA, [WA.medium]: PA },
      state: { disabled: BA },
    },
    defaultVariants: { type: $A.vertical, size: WA.small },
  }),
  HA = $p("ButtonItem", jA),
  qA = (0, le.forwardRef)(function (
    {
      type: e = $A.vertical,
      checked: t,
      onMouseEnter: n,
      onSwitch: r,
      onClick: u,
      size: o = WA.small,
      disabled: i = !1,
      autoAlignContent: a = !1,
      classNames: s,
      className: l,
      children: c,
      ...f
    },
    d,
  ) {
    const [p, h, m] = c,
      g = nd();
    const v = (0, le.useMemo)(() => ({ checked: t }), [t]);
    return (0, ka.jsx)(AA.Provider, {
      value: v,
      children: (0, ka.jsxs)(VA, {
        ...f,
        ref: d,
        type: e,
        size: o,
        state: i ? "disabled" : void 0,
        className: de(l, s?.base),
        onMouseEnter: function (e) {
          (g.play("mouse-enter", { target: VA.displayName, original: e }), n?.(e));
        },
        onClick: function (e) {
          (g.play("click", { target: VA.displayName, original: e }), r(!t), u?.(e));
        },
        children: [
          (0, ka.jsx)("div", { className: de(CA, s?.background) }),
          (0, ka.jsx)("div", { className: de(FA, s?.border) }),
          (0, ka.jsx)("div", { className: de(SA, s?.overlay) }),
          (0, ka.jsxs)("div", { className: de(TA, a && NA, s?.content), children: [p, h, m] }),
        ],
      }),
    });
  });
((qA.Item = HA),
  (qA.SelectedItem = function ({ children: e, classNames: t }) {
    const { checked: n } = (function () {
      const e = (0, le.useContext)(AA);
      if (!e) throw new Error("useSwitcherChecked must be used within SwitcherCheckedContext");
      return e;
    })();
    return (0, ka.jsx)("div", {
      className: de(kA, n && LA, t?.base),
      children: (0, ka.jsxs)("div", {
        className: de(zA, n && UA, t?.item),
        children: [
          (0, ka.jsx)("div", { className: de(DA, t?.background) }),
          (0, ka.jsx)("div", { className: de(xA, t?.border) }),
          (0, ka.jsx)("div", { className: de(IA, t?.content), children: e }),
        ],
      }),
    });
  }),
  (qA.types = $A),
  (qA.sizes = WA));
export {
  wf as $,
  E as $t,
  zh as A,
  Vt as At,
  ip as B,
  Ve as Bt,
  Tm as C,
  Qt as Ct,
  am as D,
  $t as Dt,
  im as E,
  Ht as Et,
  Kp as F,
  Ot as Ft,
  Zf as G,
  de as Gt,
  cd as H,
  Re as Ht,
  Gp as I,
  St as It,
  Vf as J,
  X as Jt,
  Xf as K,
  ne as Kt,
  zp as L,
  bt as Lt,
  nh as M,
  Lt as Mt,
  th as N,
  jt as Nt,
  em as O,
  Kt as Ot,
  eh as P,
  Tt as Pt,
  Uf as Q,
  z as Qt,
  kp as R,
  ht as Rt,
  Lm as S,
  Pr as St,
  sm as T,
  Ut as Tt,
  td as U,
  Ne as Ut,
  up as V,
  qe as Vt,
  nd as W,
  pe as Wt,
  Wf as X,
  I as Xt,
  $f as Y,
  W as Yt,
  If as Z,
  U as Zt,
  Qm as _,
  ga as _t,
  tA as a,
  qa as at,
  Um as b,
  ta as bt,
  U_ as c,
  Ia as ct,
  qg as d,
  Ma as dt,
  _f as et,
  jg as f,
  Oa as ft,
  Km as g,
  ma as gt,
  ng as h,
  wa as ht,
  yA as i,
  Ya as it,
  fh as j,
  Xt as jt,
  Ih as k,
  qt as kt,
  N_ as l,
  Ua as lt,
  ug as m,
  _a as mt,
  EA as n,
  ts as nt,
  YE as o,
  Ha as ot,
  vg as p,
  Sa as pt,
  Kf as q,
  Y as qt,
  wA as r,
  es as rt,
  V_ as s,
  $a as st,
  qA as t,
  ns as tt,
  Gg as u,
  Ra as ut,
  qm as v,
  sa as vt,
  Om as w,
  Gt as wt,
  zm as x,
  Wu as xt,
  Wm as y,
  na as yt,
  ap as z,
  Ge as zt,
};
