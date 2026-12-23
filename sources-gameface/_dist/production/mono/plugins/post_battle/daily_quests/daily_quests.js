var e,
  t,
  n = Object.create,
  s = Object.defineProperty,
  r = Object.getOwnPropertyDescriptor,
  a = Object.getOwnPropertyNames,
  o = Object.getPrototypeOf,
  i = Object.prototype.hasOwnProperty,
  l = (e, t) => () => (e && (t = e((e = 0))), t),
  u = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), (e = null)), t.exports),
  c = (e, t, l) => (
    (l = null != e ? n(o(e)) : {}),
    ((e, t, n, o) => {
      if ((t && "object" == typeof t) || "function" == typeof t)
        for (var l, u = a(t), c = 0, d = u.length; c < d; c++)
          ((l = u[c]),
            i.call(e, l) ||
              l === n ||
              s(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(o = r(t, l)) || o.enumerable,
              }));
      return e;
    })(!t && e && e.__esModule ? l : s(l, "default", { value: e, enumerable: !0 }), e)
  ),
  d = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.awilix;
  }),
  p = l(() => {
    ((e = d()), (t = (0, e.createContainer)()));
  });
function m(e, t) {
  return e && e.length > 0 ? `${e}.${t}` : t;
}
var f = l(() => {});
function h(e, t) {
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
var g,
  _ = l(() => {});
var b,
  y,
  v,
  w,
  x,
  E,
  T,
  C,
  k = l(() => {
    (f(),
      _(),
      (g = class {
        root;
        prefix;
        constructor(e = window.R.images, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, n = "silent") {
          const s = e.startsWith("R.images") ? e : m(this.prefix, e),
            r = (function (e, t) {
              const n = t.split(".");
              if (window.R && window.R.images) {
                const t = n[n.length - 1];
                if (!t) return;
                const s = n.slice(0, -1).reduce((e, t) => {
                  if ("object" == typeof e?.[t]) return e[t];
                }, e);
                if (!s) return;
                return "function" == typeof s[t] ? s[t]() : void 0;
              }
              throw new Error("R class with images field is not defined");
            })(e.startsWith("R.images") ? window : this.root, s);
          return void 0 === r ? ("silent" !== n && h(`Resource not found: ${s}`, n), t()) : r;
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
      }));
  }),
  P = l(() => {
    b = /* @__PURE__ */ (function (e) {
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
    })({});
  });
function S(e) {
  return e in y;
}
function I(e, t) {
  return window.formatters.getNumberFormat(t, y[e]);
}
function N(e) {
  return e in v;
}
function M(e, t, n = 2) {
  return window.formatters.getRealFormat(t, v[e], n);
}
function A(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function D(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function j(e) {
  const t = /* @__PURE__ */ new Date(1e3 * e);
  return {
    year: t.getFullYear(),
    month: t.getMonth() + 1,
    hours: t.getHours(),
    minutes: t.getMinutes(),
    seconds: t.getSeconds(),
  };
}
function O(e, n) {
  const s = (function (e, t) {
      const n = e.year === t.year;
      var s, r;
      return [
        "datetime_formats",
        "dateRange",
        "dateWithYear",
        n ? "sameYear" : "differentYear",
        n && e.month === t.month ? "sameMonth" : "differentMonth",
        ((r = t),
        (s = e).hours === r.hours && s.minutes === r.minutes && s.seconds === r.seconds
          ? "sameTime"
          : "differentTime"),
      ].join(".");
    })(j(e), j(n)),
    r = t.resolve("strings");
  return {
    start: window.regionalDateTime.getFormattedDateTime(e, r.readOrEmpty(`${s}.start`), !0),
    end: window.regionalDateTime.getFormattedDateTime(n, r.readOrEmpty(`${s}.end`), !0),
  };
}
var B,
  $,
  F = l(() => {
    (P(),
      p(),
      (y = { integral: 0, gold: 1 }),
      (v = { fractional: 0, woZeroDigits: 1 }),
      (w = Object.keys(y)),
      (x = Object.keys(v)),
      (E = { full: b.FullTime, short: b.ShortTime }),
      (T = Object.keys(E)),
      (C = {
        isNumberFormat: S,
        formatNumber: I,
        numberFormats: w,
        isRealFormat: N,
        formatReal: M,
        realFormats: x,
        formatDateTime: A,
        dateTimeFormats: b,
        formatTime: D,
        timeFormats: T,
        formatRange: O,
        toUpperCase: (e) => window.systemLocale.toUpperCase(e),
        toLowerCase: (e) => window.systemLocale.toLowerCase(e),
      }));
  }),
  U = l(() => {
    (_(),
      (B = class {
        play(e) {
          const t = window.R.sounds[e];
          "function" == typeof t
            ? engine.call("PlaySound", t.apply(window.R.sounds))
            : h(`Sound not found: ${e}`, "warn");
        }
      }));
  });
function L(e, t, n) {
  const s = e.split("."),
    r = s[s.length - 1];
  if (!r) return;
  const a = s.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, n);
  return a && "function" == typeof a[r] ? (t ? a[r](t) : a[r]()) : void 0;
}
var z,
  q = l(() => {
    (f(),
      _(),
      ($ = class {
        root;
        prefix;
        constructor(e = window.R.strings, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, n = "silent") {
          const s = e.startsWith("R.strings") ? e : m(this.prefix, e),
            r = L(s, void 0, e.startsWith("R.strings") ? window : this.root);
          return void 0 === r ? ("silent" !== n && h(`Resource not found: ${s}`, n), t()) : r;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = e.startsWith("R.strings") ? e : m(this.prefix, e),
            n = L(t, void 0, e.startsWith("R.strings") ? window : this.root);
          if (void 0 === n) throw new Error(`Resource not found: ${t}`);
          return n;
        }
        plural(e, t) {
          return this.pluralOr(e, t, () => {});
        }
        pluralOr(e, t, n, s = "silent") {
          const r = e.startsWith("R.strings") ? e : m(this.prefix, e),
            a = L(r, t, e.startsWith("R.strings") ? window : this.root);
          return void 0 === a ? ("silent" !== s && h(`Resource not found: ${r}`, s), n()) : a;
        }
        pluralOrEmpty(e, t, n = "warn") {
          return this.pluralOr(e, t, () => "", n);
        }
      }));
  });
var V,
  G,
  Q,
  H = l(() => {
    (f(),
      _(),
      (z = class {
        root;
        prefix;
        constructor(e = window.R.videos, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, n = "silent") {
          const s = e.startsWith("R.videos") ? e : m(this.prefix, e),
            r = (function (e, t) {
              const n = t.split(".");
              if (window.R && window.R.videos) {
                const t = n[n.length - 1];
                if (!t) return;
                const s = n.slice(0, -1).reduce((e, t) => {
                  if ("object" == typeof e?.[t]) return e[t];
                }, e);
                if (!s) return;
                return "function" == typeof s[t] ? s[t]() : void 0;
              }
              throw new Error("R class with videos field is not defined");
            })(e.startsWith("R.videos") ? window : this.root, s);
          return void 0 === r ? ("silent" !== n && h(`Resource not found: ${e}`, n), t()) : r;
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
      }));
  }),
  W = l(() => {
    ((V = class {
      read(e) {
        return e(window.R.views);
      }
    }),
      (G = class {
        read(e) {
          return e(window.R.aliases);
        }
      }));
  }),
  Y = l(() => {
    ((Q = d()),
      p(),
      k(),
      F(),
      U(),
      q(),
      H(),
      W(),
      t.register({
        strings: (0, Q.asFunction)(() => new $()).singleton(),
        images: (0, Q.asFunction)(() => new g(window.R.images.gui.maps.icons)).singleton(),
        atlases: (0, Q.asFunction)(() => new g(window.R.atlases)).singleton(),
        videos: (0, Q.asFunction)(() => new z(window.R.videos)).singleton(),
        views: (0, Q.asClass)(V).singleton(),
        aliases: (0, Q.asClass)(G).singleton(),
        sounds: (0, Q.asClass)(B).singleton(),
        langCode: (0, Q.asValue)(R.strings.settings.LANGUAGE_CODE()),
        intl: (0, Q.asValue)(C),
      }));
  });
var X,
  Z,
  K,
  J,
  ee = l(() => {
    Y();
  }),
  te = l(() => {
    ((X = "overview"), (Z = "teamScore"), (K = "missionProgress"), (J = "financialReport"));
  });
function ne(e) {
  var t,
    n,
    s = "";
  if ("string" == typeof e || "number" == typeof e) s += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var r = e.length;
      for (t = 0; t < r; t++) e[t] && (n = ne(e[t])) && (s && (s += " "), (s += n));
    } else for (n in e) e[n] && (s && (s += " "), (s += n));
  return s;
}
function se() {
  for (var e, t, n = 0, s = "", r = arguments.length; n < r; n++)
    (e = arguments[n]) && (t = ne(e)) && (s && (s += " "), (s += t));
  return s;
}
var re,
  ae = l(() => {});
function oe(e, t, n) {
  return 3 * t * (1 - e) ** 2 * e + 3 * n * (1 - e) * e ** 2 + e ** 3;
}
function ie(e, t, n) {
  return 9 * t * (1 - e) ** 2 + 6 * (n - t) * (1 - e) * e + 3 * (1 - n) * e ** 2;
}
var le = l(() => {
  re = {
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
    reverseEaseInOutCirc: (e) => 1 - re.easeInOutCirc(1 - e),
    easeOutBack: (e) => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
    bezier: (e, t, n, s) => (r) =>
      (1 - r) * (1 - r) * (1 - r) * e +
      3 * (1 - r) * (1 - r) * r * t +
      3 * (1 - r) * r * r * n +
      r * r * r * s,
    cubicBezier: (e, t, n, s) => (r) => {
      const a = (function (e, t, n, s = 1e-5) {
        let r = e;
        for (let a = 0; a < 8; a++) {
          const a = oe(r, t, n) - e;
          if (Math.abs(a) < s) return r;
          const o = ie(r, t, n);
          if (Math.abs(o) < s) break;
          r -= a / o;
        }
        return r;
      })(r, e, n);
      return 3 * t * (1 - a) ** 2 * a + 3 * s * (1 - a) * a ** 2 + a ** 3;
    },
  };
});
function ue(e) {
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
var ce,
  de,
  pe = l(() => {});
function me(e) {
  return { [ce]: ce, value: e, unit: "millis" };
}
function fe(e) {
  return (0, de[e.unit])(e.value);
}
var he = l(() => {
    (pe(),
      (ce = Symbol("Duration")),
      me(0),
      (de = {
        millis: (e) => e,
        seconds: (e) => 1e3 * e,
        minutes: (e) => 1e3 * e * 60,
        hours: (e) => 1e3 * e * 60 * 60,
        days: (e) => 1e3 * e * 60 * 60 * 24,
        weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
      }),
      ue(function (e, t) {
        return me(fe(e) + fe(t));
      }),
      ue(function (e, t) {
        return me(fe(e) - fe(t));
      }),
      ue(function (e, t) {
        return me(fe(e) * t);
      }),
      ue(function (e, t) {
        return me(fe(e) / t);
      }),
      ue(function (e, t) {
        return fe(e) - fe(t);
      }),
      ue(function (e, t) {
        return fe(e) === fe(t);
      }),
      ue(function (e, t) {
        return fe(e) > fe(t);
      }),
      ue(function (e, t) {
        return fe(e) >= fe(t);
      }),
      ue(function (e, t) {
        return fe(e) < fe(t);
      }),
      ue(function (e, t) {
        return fe(e) <= fe(t);
      }));
  }),
  ge = l(() => {
    he();
  }),
  _e = l(() => {
    (he(), ge());
  }),
  be = l(() => {
    _e();
  }),
  ye = l(() => {
    be();
  });
var ve = l(() => {}),
  we = l(() => {
    Date.now() / 1e3;
  });
function xe(e) {
  return e
    ? (function (e) {
        return window.systemLocale.toUpperCase(e);
      })(e.charAt(0)) + e.slice(1)
    : "";
}
var Ee,
  Re = l(() => {
    ve();
  }),
  Te = l(() => {
    (we(), (Ee = { start: "start", end: "end" }));
  }),
  Ce = l(() => {
    (ve(), Te());
  });
function ke(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
var Pe = l(() => {});
function Se(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Ie,
  Ne = l(() => {});
function Me() {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Se(!1);
  }
  function n() {
    e.enabled && Se(!0);
  }
  function s() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", n),
          Se(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", n))
      : Se(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, n) => (
        (t[n] = (function (t) {
          return (n) => {
            e.listeners += 1;
            const r = `mouse${t}`,
              a = Ie[t]((e) => n([e, "outside"]));
            function o(e) {
              n([e, "inside"]);
            }
            return (
              window.addEventListener(r, o),
              s(),
              () => {
                (a(), window.removeEventListener(r, o), (e.listeners -= 1), s());
              }
            );
          };
        })(n)),
        t
      ),
      {},
    ),
    disable() {
      ((e.enabled = !1), s());
    },
    enable() {
      ((e.enabled = !0), s());
    },
    enableOutside() {
      e.enabled && Se(!0);
    },
    disableOutside() {
      e.enabled && Se(!1);
    },
  };
}
var Ae = l(() => {
  (Pe(),
    Ne(),
    ke("clientResized"),
    ke("self.onScaleUpdated"),
    ke("clientMinimized"),
    (Ie = { down: ke("mousedown"), up: ke("mouseup"), move: ke("mousemove") }),
    Me());
});
function De(e) {
  engine.call("PlaySound", e);
}
var je,
  Oe,
  Be,
  $e,
  Fe,
  Ue,
  Le,
  ze,
  qe,
  Ve,
  Ge,
  Qe,
  He = l(() => {
    Ae();
  }),
  We = l(() => {
    (He(),
      (je = { highlight: "highlight", click: "play", yes1: "yes1" }),
      (Oe = Object.keys(je).reduce((e, t) => ((e[t] = () => De(je[t])), e), {})),
      (Be = { ...Oe, sound: De }));
  }),
  Ye = l(() => {
    (() => {
      let e = 0;
      return () => ++e;
    })();
  }),
  Xe = l(() => {
    $e = { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 };
  }),
  Ze = l(() => {
    (Pe(),
      (Fe = () => {
        const e = /* @__PURE__ */ new Set(),
          t = (t, n) => {
            for (const s of e.values())
              if (s(t)) {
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
      }),
      (Ue = {
        onTextureFrozen: ke("self.onTextureFrozen"),
        onTextureReady: ke("self.onTextureReady"),
        onDomBuilt: ke("self.onDomBuilt"),
        onLoaded: ke("self.onLoaded"),
        onHitTest: Fe(),
        onDisplayChanged: ke("self.onShowingStatusChanged"),
        onFocusUpdated: ke("self.onFocusChanged"),
        onExternalPaddingsUpdated: ke("self.onPaddingsUpdated"),
        children: {
          onAdded: ke("children.onAdded"),
          onLoaded: ke("children.onLoaded"),
          onRemoved: ke("children.onRemoved"),
          onAttached: ke("children.onAttached"),
          onTextureReady: ke("children.onTextureReady"),
          onRequestPosition: ke("children.requestPosition"),
        },
      }));
  });
function Ke(e) {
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
var Je,
  et,
  tt = l(() => {
    ((Le = {
      undefined: 0,
      tooltip: 1,
      popover: 2,
      contextMenu: 4,
      move: 16,
      close: 32,
      minimize: 64,
    }),
      (ze = (e) => {
        const t = [];
        for (const [n, s] of Object.entries(e)) {
          const e = Ke(s);
          void 0 !== e && t.push({ __Type: "GFValueProxy", name: n, ...e });
        }
        return t;
      }),
      (qe = (e, t) => {
        const n = "GFViewEventProxy";
        if (void 0 !== t) {
          const { args: s, ...r } = t;
          return void 0 !== s
            ? viewEnv.handleViewEvent({ __Type: n, type: e, ...r, arguments: ze(s) })
            : viewEnv.handleViewEvent({ __Type: n, type: e, ...r });
        }
        return viewEnv.handleViewEvent({ __Type: n, type: e });
      }),
      (Ve = /* @__PURE__ */ new Map()),
      (Ge = /* @__PURE__ */ new Map()),
      (Qe = {
        close(e) {
          qe("popover" === e ? Le.popover : Le.close);
        },
        closeView() {
          qe(Le.close);
        },
        minimize() {
          qe(Le.minimize);
        },
        move(e) {
          qe(Le.move, { isMouseEvent: !0, on: e });
        },
        popover: {
          open({
            contentID: e,
            decoratorID: t = 0,
            targetID: n,
            direction: s,
            boundingBox: r,
            args: a,
          }) {
            var o;
            qe(Le.popover, {
              contentID: e,
              decoratorID: t,
              targetID: n,
              direction: s,
              bbox:
                ((o = r),
                { __Type: "GFBoundingBox", x: o.x, y: o.y, width: o.width, height: o.height }),
              on: !0,
              isMouseEvent: !0,
              args: a,
            });
          },
          close() {
            qe(Le.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, n = 0, s) {
            (qe(Le.tooltip, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: s,
            }),
              Ve.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (qe(Le.tooltip, { contentID: t, decoratorID: n, targetID: e, on: !1 }),
              Ve.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Ve.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, n = 0, s) {
            (qe(Le.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: s,
            }),
              Ge.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (qe(Le.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              on: !1,
              isMouseEvent: !1,
            }),
              Ge.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Ge.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
      }));
  });
function nt(e) {
  e.forEach((e) => {
    const t = et.get(e);
    t && t.forEach((e) => e(Je.added));
  });
}
function st(e) {
  e.forEach((e) => {
    const t = et.get(e);
    t && t.forEach((e) => e(Je.removed));
  });
}
var rt = l(() => {
  ((Je = { added: { type: "added" }, removed: { type: "removed" } }),
    (et = /* @__PURE__ */ new Map()),
    (() => {
      let e = !1;
      return function () {
        if (e && 0 === et.size)
          return (
            engine.off("subViews.onAdded", nt),
            engine.off("subViews.onRemoved", st),
            void (e = !1)
          );
        !1 === e &&
          et.size > 0 &&
          (engine.on("subViews.onAdded", nt), engine.on("subViews.onRemoved", st), (e = !0));
      };
    })());
});
var at,
  ot = l(() => {
    (He(),
      Ye(),
      Xe(),
      Ze(),
      tt(),
      rt(),
      Object.keys($e).reduce(
        (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === $e[t]), e),
        {},
      ));
  });
function it(e) {
  const t = { callbacks: /* @__PURE__ */ new Map(), callbackId: void 0 };
  function n(e, ...n) {
    const s = t.callbacks.get(e);
    if (s) for (let t = 0; t < s.length; t++) s[t](...n);
  }
  return function (s, r) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, n));
    const a = (function (e) {
      const n = t.callbacks.get(e);
      if (n) return n;
      const s = [];
      return (t.callbacks.set(e, s), s);
    })(s);
    return (
      -1 === a.indexOf(r) && a.push(r),
      () =>
        (function (s, r) {
          const a = t.callbacks.get(s);
          if (!a) return console.warn(`Can't unsubscribe ${s} because no subscribers was found`);
          const o = a.indexOf(r);
          if (o < 0)
            return console.warn(`Can't unsubscribe ${String(s)} because callback was not found`);
          (a.splice(o, 1),
            0 === a.length && t.callbacks.delete(s),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, n), (t.callbackId = void 0)));
        })(s, r)
    );
  };
}
var lt = l(() => {
    (window.sharedLayout,
      {
        nodeAdded: it(
          (at = {
            NodeAdded: "layoutNodeAdded",
            NodeUpdated: "layoutNodeUpdated",
            NodeRemoved: "layoutNodeRemoved",
          }).NodeAdded,
        ),
        nodeUpdated: it(at.NodeUpdated),
        nodeRemoved: it(at.NodeRemoved),
      });
  }),
  ut = l(() => {
    (ye(), Ce(), He(), We(), ot(), lt());
  }),
  ct = l(() => {
    (ut(), lt());
  });
var dt,
  pt,
  mt = l(() => {}),
  ft = l(() => {
    dt = class {
      listeners = /* @__PURE__ */ new Set();
      on(e) {
        return (this.listeners.add(e), () => this.off(e));
      }
      off(e) {
        this.listeners.delete(e);
      }
      emit(e) {
        this.listeners.forEach((t) => t(e));
      }
    };
  });
function ht(
  { initializer: e = !0, rootId: t = 0, getRoot: n = pt, context: s = "model" } = {},
  { name: r = "DataLayer" } = {},
) {
  const a = /* @__PURE__ */ new Map(),
    o = { subscribersNotified: new dt() },
    i = engine.whenReady.then(() => {
      function e(e, t, n) {
        (n.forEach((n) => {
          const s = a.get(n);
          void 0 !== s && s(e, t);
        }),
          o.subscribersNotified.emit());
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
  function l() {
    try {
      const e = n(t);
      return s.split(".").reduce((e, t) => e[t], e);
    } catch (e) {
      throw new Error(`Failure get root of ${r}. Root id: ${t}. Context: ${s}`);
    }
  }
  const u = (e) => {
    const n = l();
    if ("string" != typeof e || 0 === e.length) return n;
    try {
      return e.split(".").reduce((e, t) => {
        if (!(t in e)) throw new Error(`Key "${t}" doesn't exists in part of model`);
        const n = e[t];
        return "function" == typeof n ? n.bind(e) : n;
      }, n);
    } catch (a) {
      throw new Error(`Failure readByPath in ${r}. Root id: ${t}. Context: ${s}:\n${a}\n`);
    }
  };
  function c(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? a.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, r) => {
      const o = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof r ? `${s}.${r}` : s, t, !0);
      return (a.set(o, n), e && n(u(r), []), o);
    },
    readByPath: u,
    readSafeByPath: (e) => {
      const t = l();
      return "string" != typeof e || 0 === e.length
        ? t
        : e.split(".").reduce((e, t) => {
            const n = e?.[t];
            return "function" == typeof n ? n.bind(e) : n;
          }, t);
    },
    createCallback: (e, t) => {
      const n = u(t);
      return (...t) => {
        n(e(...t));
      };
    },
    createCallbackNoArgs: (e) => {
      const t = u(e);
      return () => {
        t();
      };
    },
    dispose: function () {
      if (0 === t || window.subViews.ids().includes(t)) for (const e of a.keys()) c(e);
      i.then((e) => e());
    },
    unsubscribe: c,
    events: o,
  };
}
var gt = l(() => {
  (ct(), ft(), (pt = (e) => (0 === e ? window : window.subViews.get(e))));
});
function _t(e, t) {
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
var bt,
  yt,
  vt,
  wt = l(() => {
    ft();
  }),
  xt = l(() => {
    (gt(), wt());
  }),
  Et = l(() => {});
function Rt(e, { shallow: t = !0, depth: n = 0, maxDepth: s = 32 } = {}) {
  const r = e,
    a = typeof e;
  if (n > s) throw new Error(`Too deeply nested to copy. Max is ${s}.`);
  if (bt.has(a)) return r;
  if ("function" === a) return;
  if (null === r) return r;
  const o = { depth: n + 1, maxDepth: s };
  if (Array.isArray(r)) return r.map((e) => Rt(e, o));
  if ("object" === a) {
    const s = r.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === s) return e.map((e) => Rt(e.value, o));
    if ("Dict" === s) return;
    if ("UNKNOWN" === s) return;
    if (s.includes(":ViewModel:") || "Object" === s) {
      if (t && 0 === n) {
        const e = {};
        for (const t in r) {
          const n = r[t];
          yt.has(typeof n) && (e[t] = n);
        }
        return e;
      }
      {
        const e = {};
        for (const t in r) {
          const n = r[t],
            s = n?.constructor?.name ?? "UNKNOWN";
          vt.has(s) || "function" == typeof n || (e[t] = Rt(n, o));
        }
        return e;
      }
    }
    const a = {};
    for (const e of Object.keys(r)) "function" != typeof r[e] && (a[e] = Rt(r[e], o));
    return a;
  }
  return (console.error("Incorrect value to clone model", r), r);
}
var Tt = l(() => {
    ((bt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (yt = new Set(["number", "string", "boolean", "bigint"])),
      (vt = new Set(["Dict"])));
  }),
  Ct = l(() => {}),
  kt = l(() => {}),
  Pt = l(() => {}),
  St = l(() => {}),
  It = l(() => {}),
  Nt = l(() => {}),
  Mt = l(() => {
    (Ct(), kt(), Pt(), St(), It(), Nt());
  });
var At = l(() => {});
function Dt() {}
function jt(e) {
  return e;
}
function Ot() {
  return !1;
}
function Bt() {
  throw new Error("Unreachable absurd brach");
}
var $t,
  Ft = l(() => {});
function Ut(e, t, n, s) {
  return (e.addEventListener(t, n, s), () => e.removeEventListener(t, n, s));
}
var Lt = l(() => {
  $t = class {
    _disposes = /* @__PURE__ */ new Set();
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
});
var zt = l(() => {
  Ft();
});
var qt = l(() => {});
var Vt,
  Gt,
  Qt = l(() => {
    ("symbol" != typeof Symbol.dispose &&
      Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
      "symbol" != typeof Symbol.asyncDispose &&
        Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }));
  }),
  Ht = l(() => {
    !(function () {
      if (!self.fetch) {
        ((o.prototype.append = function (e, t) {
          ((e = r(e)), (t = a(t)));
          var n = this.map[e];
          (n || ((n = []), (this.map[e] = n)), n.push(t));
        }),
          (o.prototype.delete = function (e) {
            delete this.map[r(e)];
          }),
          (o.prototype.get = function (e) {
            var t = this.map[r(e)];
            return t ? t[0] : null;
          }),
          (o.prototype.getAll = function (e) {
            return this.map[r(e)] || [];
          }),
          (o.prototype.has = function (e) {
            return this.map.hasOwnProperty(r(e));
          }),
          (o.prototype.set = function (e, t) {
            this.map[r(e)] = [a(t)];
          }),
          (o.prototype.forEach = function (e) {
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
          s = !(
            "undefined" == typeof window ||
            !window.ActiveXObject ||
            (window.XMLHttpRequest && new XMLHttpRequest().dispatchEvent)
          );
        (c.call(d.prototype),
          c.call(f.prototype),
          (self.Headers = o),
          (self.Request = d),
          (self.Response = f),
          (self.fetch = function (t, n) {
            var r;
            return (
              (r = d.prototype.isPrototypeOf(t) && !n ? t : new d(t, n)),
              new fetch.Promise(function (t, n) {
                var a = (function () {
                  return s && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                    ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                    : new XMLHttpRequest();
                })();
                function o() {
                  if (4 === a.readyState) {
                    var e = 1223 === a.status ? 204 : a.status;
                    if (e < 100 || e > 599)
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    else {
                      var s = {
                        status: e,
                        statusText: a.statusText,
                        headers: m(a),
                        url:
                          "responseURL" in a
                            ? a.responseURL
                            : /^X-Request-URL:/m.test(a.getAllResponseHeaders())
                              ? a.getResponseHeader("X-Request-URL")
                              : void 0,
                      };
                      t(new f("response" in a ? a.response : a.responseText, s));
                    }
                  }
                }
                ("cors" === r.credentials && (a.withCredentials = !0),
                  (a.onreadystatechange = o),
                  self.usingActiveXhr ||
                    ((a.onload = o),
                    (a.onerror = function () {
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    })),
                  a.open(r.method, r.url, !0),
                  "responseType" in a && e && (a.responseType = "blob"),
                  r.headers.forEach(function (e, t) {
                    t.forEach(function (t) {
                      a.setRequestHeader(e, t);
                    });
                  }),
                  a.send(void 0 === r._bodyInit ? null : r._bodyInit));
              })
            );
          }),
          (fetch.Promise = self.Promise),
          (self.fetch.polyfill = !0));
      }
      function r(e) {
        if (("string" != typeof e && (e = e.toString()), /[^a-z0-9\-#$%&'*+.\^_`|~]/i.test(e)))
          throw new TypeError("Invalid character in header field name");
        return e.toLowerCase();
      }
      function a(e) {
        return ("string" != typeof e && (e = e.toString()), e);
      }
      function o(e) {
        this.map = {};
        var t = this;
        e instanceof o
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
      function i(e) {
        if (e.bodyUsed) return fetch.Promise.reject(/* @__PURE__ */ new TypeError("Already read"));
        e.bodyUsed = !0;
      }
      function l(e) {
        return new fetch.Promise(function (t, n) {
          ((e.onload = function () {
            t(e.result);
          }),
            (e.onerror = function () {
              n(e.error);
            }));
        });
      }
      function u(e) {
        var t = new FileReader();
        return (t.readAsArrayBuffer(e), l(t));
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
                var e = i(this);
                if (e) return e;
                if (this._bodyBlob) return fetch.Promise.resolve(this._bodyBlob);
                if (this._bodyFormData) throw new Error("could not read FormData body as blob");
                return fetch.Promise.resolve(new Blob([this._bodyText]));
              }),
              (this.arrayBuffer = function () {
                return this.blob().then(u);
              }),
              (this.text = function () {
                var e,
                  t,
                  n = i(this);
                if (n) return n;
                if (this._bodyBlob)
                  return ((e = this._bodyBlob), (t = new FileReader()).readAsText(e), l(t));
                if (this._bodyFormData) throw new Error("could not read FormData body as text");
                return fetch.Promise.resolve(this._bodyText);
              }))
            : (this.text = function () {
                var e = i(this);
                return e || fetch.Promise.resolve(this._bodyText);
              }),
          t &&
            (this.formData = function () {
              return this.text().then(p);
            }),
          (this.json = function () {
            return this.text().then(function (e) {
              return JSON.parse(e);
            });
          }),
          this
        );
      }
      function d(e, t) {
        var s, r;
        if (
          ((t = t || {}),
          (this.url = e),
          (this.credentials = t.credentials || "omit"),
          (this.headers = new o(t.headers)),
          (this.method =
            ((s = t.method || "GET"), (r = s.toUpperCase()), n.indexOf(r) > -1 ? r : s)),
          (this.mode = t.mode || null),
          (this.referrer = null),
          ("GET" === this.method || "HEAD" === this.method) && t.body)
        )
          throw new TypeError("Body not allowed for GET or HEAD requests");
        this._initBody(t.body);
      }
      function p(e) {
        var t = new FormData();
        return (
          e
            .trim()
            .split("&")
            .forEach(function (e) {
              if (e) {
                var n = e.split("="),
                  s = n.shift().replace(/\+/g, " "),
                  r = n.join("=").replace(/\+/g, " ");
                t.append(decodeURIComponent(s), decodeURIComponent(r));
              }
            }),
          t
        );
      }
      function m(e) {
        var t = new o();
        return (
          e
            .getAllResponseHeaders()
            .trim()
            .split("\n")
            .forEach(function (e) {
              var n = e.trim().split(":"),
                s = n.shift().trim(),
                r = n.join(":").trim();
              t.append(s, r);
            }),
          t
        );
      }
      function f(e, t) {
        (t || (t = {}),
          this._initBody(e),
          (this.type = "default"),
          (this.url = null),
          (this.status = t.status),
          (this.ok = this.status >= 200 && this.status < 300),
          (this.statusText = t.statusText),
          (this.headers = t.headers instanceof o ? t.headers : new o(t.headers)),
          (this.url = t.url || ""));
      }
    })();
  }),
  Wt = l(() => {
    (Ht(), (Vt = fetch));
  });
function Yt(e, t) {
  return e.reduce((e, n) => ({ ...e, [`${t}_${n}`.toUpperCase()]: `${t}${n}` }), {});
}
var Xt,
  Zt = l(() => {
    var e;
    ((Gt = {
      NONE: "NONE",
      ...((e = [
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
      e.reduce((e, t) => ({ ...e, [`${t}`.toUpperCase()]: t }), {})),
      ...Yt(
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
      ...Yt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "Digit"),
      ...Yt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "NumPad"),
      ...Yt(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "F"),
      ...Yt(["Multiply", "Divide", "Add", "Subtract", "Decimal"], "Numpad"),
      ...Yt(["Left", "Right", "Up", "Down"], "Arrow"),
      ...Yt(["Up", "Down"], "Page"),
      ...Yt(["Left", "Right"], "Bracket"),
    }),
      new Set(Object.values(Gt)));
  }),
  Kt = l(() => {}),
  Jt = l(() => {});
function en(e, t) {
  if (!(t >= e.length)) return Array.isArray(e) ? e[t] : e[t]?.value;
}
function tn(e, t) {
  return Array.isArray(e) ? e.map(t) : e.map((e, n, s) => t(e?.value, n, s));
}
function nn(e, t, n) {
  const s = [];
  for (let r = 0; r < e.length; r++) {
    const a = Xt(e, r);
    t(a, r, e) && s.push(n(a, r, e));
  }
  return s;
}
function sn(e) {
  const t = [];
  return (
    (function (e, t) {
      for (let n = 0; n < e.length; n++) t(Xt(e, n), n, e);
    })(e, (e) => {
      !1 !== e && null != e && t.push(e);
    }),
    t
  );
}
var rn = l(() => {
    (Ft(), (Xt = en));
  }),
  an = l(() => {
    rn();
  }),
  on = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  ln = l(() => {
    on();
  }),
  un = l(() => {}),
  cn = l(() => {}),
  dn = l(() => {}),
  pn = l(() => {}),
  mn = l(() => {}),
  fn = l(() => {}),
  hn = l(() => {}),
  gn = l(() => {}),
  _n = l(() => {});
function bn(e, t) {
  e || console.error(t || "Assertion failed");
}
var yn = l(() => {
  bn.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function vn(e, t, n) {
  return "function" == typeof t
    ? wn(0, e, t)
    : (bn(void 0 !== n, "fn must be defined"), wn(e, t, n));
}
function wn(e, t, n) {
  const s = new Array(t - e);
  for (let r = e; r < t; r++) s[r] = n(r);
  return s;
}
var xn,
  En,
  Rn = l(() => {
    yn();
  }),
  Tn = l(() => {}),
  Cn = l(() => {}),
  kn = l(() => {}),
  Pn = l(() => {}),
  Sn = l(() => {}),
  In = l(() => {}),
  Nn = l(() => {}),
  Mn = l(() => {}),
  An = l(() => {}),
  Dn = l(() => {
    p();
  }),
  jn = l(() => {
    Dn();
  }),
  On = l(() => {
    (jn(), ["ko", "no"].includes(t.resolve("langCode")));
  }),
  Bn = l(() => {}),
  $n = l(() => {}),
  Fn = l(() => {}),
  Un = l(() => {}),
  Ln = l(() => {}),
  zn = l(() => {}),
  qn = l(() => {});
function Vn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .replace(/ /g, " ")
      .matchAll(
        /[(（《「]*["'][^'"]*["'][。，:;：；—！!？?》」•%)、]*|.*?(?=[(（《「]*["'])|.*/gsu,
      );
  for (const [s] of n) {
    const e = s.matchAll(
      /[(（《「“‘'"]*[\u4E00-\u9FFF\u3400-\u4DBF%][。，:;：；—！!？?》」•%)、’”'"]*|[(（《「“‘'"]*[a-zA-Z0-9-.,]+[。，:;：；—！!？?》」•%)、’”'"]*|\xa0|[^\u4E00-\u9FFF\u3400-\u4DBF\s]/gu,
    );
    for (const [n] of e) t.push(n);
  }
  return t;
}
function Gn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
      );
  for (const [s] of n) t.push(s);
  return t;
}
function Qn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
      );
  for (const [s] of n) t.push(s);
  return t;
}
function Hn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『"《]?[\u0E00-\u0E7F%](?:[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E。!?,.:、…・/ー—–!%+?）)】」"》』]+)?|[「【(（『《"]?\d+(?:,\d{3})*(?:-\d+(?:,\d{3})*)?(?:\s*[a-zA-Z\u0E00-\u0E7F/%]+)?(?:[。.,，、:;：；!?）)】」"》・%)、]+)?|[「【(（『《"]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?"》】」）)』]+)?|[\u00A0 ]|[^\s]/gu,
      );
  for (const [s] of n)
    /^\s+$/.test(s)
      ? t.length
        ? (t[t.length - 1] += s)
        : t.push(s)
      : 1 === t.length && t[0]?.startsWith("  ")
        ? (t[0] = " " + s)
        : t.push(s);
  return t;
}
function Wn(e) {
  return e.split(" ");
}
var Yn,
  Xn = l(() => {
    ((xn = { zh_cn: Vn, zh_sg: Vn, zh_tw: Vn, ja: Gn, ko: Qn, th: Hn }),
      (En = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Zn = l(() => {}),
  Kn = l(() => {
    (ae(),
      le(),
      xt(),
      Et(),
      Tt(),
      Mt(),
      At(),
      ct(),
      Ft(),
      Lt(),
      zt(),
      qt(),
      Qt(),
      Wt(),
      Zt(),
      an(),
      ln(),
      Jt(),
      un(),
      cn(),
      dn(),
      pn(),
      mn(),
      fn(),
      hn(),
      Kt(),
      gn(),
      _n(),
      Rn(),
      yn(),
      ft(),
      be(),
      Tn(),
      Cn(),
      kn(),
      Pn(),
      Sn(),
      In(),
      mt(),
      Nn(),
      Mn(),
      An(),
      On(),
      Re(),
      we(),
      Bn(),
      $n(),
      Fn(),
      Un(),
      Ln(),
      zn(),
      qn(),
      Xn(),
      Zn());
  });
function Jn() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}
var es,
  ts,
  ns,
  ss,
  rs,
  as,
  os = l(() => {
    (te(),
      Kn(),
      (Yn = { overview: X, teamsStatistics: Z, progression: K, financialReport: J }),
      Object.values(Yn));
  }),
  is = l(() => {
    es = /* @__PURE__ */ (function (e) {
      return ((e.Done = "done"), (e.Locked = "notAvailable"), (e.Active = ""), e);
    })({});
  }),
  ls = l(() => {
    ts = /* @__PURE__ */ (function (e) {
      return (
        (e.EASY = "easy"),
        (e.MEDIUM = "medium"),
        (e.HARD = "hard"),
        (e.BONUS = "bonus"),
        (e.PREMIUM = "premium"),
        (e.EPIC = "epic"),
        e
      );
    })({});
  }),
  us = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  cs = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  ds = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  }),
  ps = l(() => {
    ((ns = /* @__PURE__ */ c(us(), 1)),
      (ss = (e) => {
        const t = (0, ns.useRef)(void 0);
        return (
          (0, ns.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  ms = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  }),
  fs = l(() => {
    /* @__PURE__ */ c(us(), 1);
  });
function hs(e) {
  const t = (0, rs.useRef)(e);
  return (
    (0, rs.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, rs.useCallback)((...e) => (0, t.current)(...e), as)
  );
}
var gs,
  _s = l(() => {
    ((rs = /* @__PURE__ */ c(us(), 1)), (as = []));
  }),
  bs = l(() => {
    /* @__PURE__ */ (c(us(), 1), _s());
  }),
  ys = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn(), bs());
  }),
  vs = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  ws = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  xs = l(() => {
    /* @__PURE__ */ c(us(), 1);
  });
function Es(e) {
  (0, gs.useEffect)(() => e, []);
}
var Rs,
  Ts,
  Cs,
  ks,
  Ps,
  Ss,
  Is,
  Ns,
  Ms,
  As,
  Ds,
  js,
  Os,
  Bs = l(() => {
    gs = /* @__PURE__ */ c(us(), 1);
  }),
  $s = l(() => {
    /* @__PURE__ */ (c(us(), 1), Bs());
  }),
  Fs = l(() => {
    /* @__PURE__ */ (c(us(), 1), _s());
  }),
  Us = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  Ls = l(() => {
    Kn();
  }),
  zs = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  }),
  qs = l(() => {
    ((Rs = /* @__PURE__ */ c(us(), 1)), Kn(), ru(), Ls(), zs(), (0, Rs.createContext)(void 0));
  }),
  Vs = l(() => {
    qs();
  }),
  Gs = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn(), Vs());
  }),
  Qs = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  Hs = l(() => {
    /* @__PURE__ */ c(us(), 1);
  });
function Ws(e, t) {
  Os ? (t.delete(e), e(0)) : (t.add(e), Ys());
}
function Ys() {
  Ds < 0 && ((Ds = 0), "demand" !== Cs.frameLoop && As(Xs));
}
function Xs() {
  ~Ds && (As(Xs), Cs.batchedUpdates(Zs));
}
function Zs() {
  const e = Ds;
  Ds = Cs.now();
  const t = Ms(Ds);
  (t && (Js(Ns.splice(0, t), (e) => e.handler()), (js -= t)),
    js
      ? (Ps.flush(),
        Ts.flush(e ? Math.min(64, Ds - e) : 16.667),
        Ss.flush(),
        ks.flush(),
        Is.flush())
      : (Ds = -1));
}
function Ks() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(n) {
      ((js += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((js -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (js -= t.size),
        Js(t, (t) => t(n) && e.add(t)),
        (js += e.size),
        (t = e));
    },
  };
}
function Js(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      Cs.catch(n);
    }
  });
}
var er,
  tr,
  nr,
  sr,
  rr,
  ar,
  or,
  ir,
  lr,
  ur,
  cr,
  dr,
  pr,
  mr,
  fr,
  hr,
  gr,
  _r,
  br,
  yr,
  vr,
  wr,
  xr,
  Er,
  Rr,
  Tr,
  Cr,
  kr,
  Pr,
  Sr,
  Ir,
  Nr,
  Mr,
  Ar,
  Dr,
  jr,
  Or,
  Br,
  $r,
  Fr,
  Ur,
  Lr,
  zr,
  qr,
  Vr,
  Gr,
  Qr,
  Hr,
  Wr,
  Yr,
  Xr,
  Zr,
  Kr,
  Jr,
  ea,
  ta,
  na,
  sa,
  ra,
  aa,
  oa,
  ia,
  la,
  ua,
  ca,
  da,
  pa,
  ma,
  fa,
  ha,
  ga,
  _a,
  ba = l(() => {
    ((Ts = Ks()),
      (Cs = (e) => Ws(e, Ts)),
      (ks = Ks()),
      (Cs.write = (e) => Ws(e, ks)),
      (Ps = Ks()),
      (Cs.onStart = (e) => Ws(e, Ps)),
      (Ss = Ks()),
      (Cs.onFrame = (e) => Ws(e, Ss)),
      (Is = Ks()),
      (Cs.onFinish = (e) => Ws(e, Is)),
      (Ns = []),
      (Cs.setTimeout = (e, t) => {
        const n = Cs.now() + t,
          s = () => {
            const e = Ns.findIndex((e) => e.cancel == s);
            (~e && Ns.splice(e, 1), (js -= ~e ? 1 : 0));
          },
          r = { time: n, handler: e, cancel: s };
        return (Ns.splice(Ms(n), 0, r), (js += 1), Ys(), r);
      }),
      (Ms = (e) => ~(~Ns.findIndex((t) => t.time > e) || ~Ns.length)),
      (Cs.cancel = (e) => {
        (Ps.delete(e), Ss.delete(e), Is.delete(e), Ts.delete(e), ks.delete(e));
      }),
      (Cs.sync = (e) => {
        ((Os = !0), Cs.batchedUpdates(e), (Os = !1));
      }),
      (Cs.throttle = (e) => {
        let t;
        function n() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function s(...e) {
          ((t = e), Cs.onStart(n));
        }
        return (
          (s.handler = e),
          (s.cancel = () => {
            (Ps.delete(n), (t = null));
          }),
          s
        );
      }),
      (As = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (Cs.use = (e) => (As = e)),
      (Cs.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (Cs.batchedUpdates = (e) => e()),
      (Cs.catch = console.error),
      (Cs.frameLoop = "always"),
      (Cs.advance = () => {
        "demand" !== Cs.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : Zs();
      }),
      (Ds = -1),
      (js = 0),
      (Os = !1));
  });
function ya() {}
function va(e, t) {
  if (ur.arr(e)) {
    if (!ur.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
function wa(e, t, n) {
  if (ur.arr(e)) for (let s = 0; s < e.length; s++) t.call(n, e[s], `${s}`);
  else for (const s in e) e.hasOwnProperty(s) && t.call(n, e[s], s);
}
function xa(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), cr(n, t));
  }
}
function Ea() {
  (vr.forEach(Ra), vr.clear(), Cs(Ca));
}
function Ra(e) {
  wr.includes(e) || Ta(e);
}
function Ta(e) {
  wr.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(wr, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Ca(e) {
  const t = xr;
  for (let n = 0; n < wr.length; n++) {
    const s = wr[n];
    ((Er = s.priority), s.idle || (br(s), s.advance(e), s.idle || t.push(s)));
  }
  return ((Er = 0), ((xr = wr).length = 0), (wr = t).length > 0);
}
function ka(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function Pa(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Sa(e, t, n) {
  const s = n < 0.5 ? n * (1 + t) : n + t - n * t,
    r = 2 * n - s,
    a = Pa(r, s, e + 1 / 3),
    o = Pa(r, s, e),
    i = Pa(r, s, e - 1 / 3);
  return (Math.round(255 * a) << 24) | (Math.round(255 * o) << 16) | (Math.round(255 * i) << 8);
}
function Ia(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function Na(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function Ma(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function Aa(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function Da(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = jr.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : gr && void 0 !== gr[e]
          ? gr[e]
          : (t = Sr.exec(e))
            ? ((Ia(t[1]) << 24) | (Ia(t[2]) << 16) | (Ia(t[3]) << 8) | 255) >>> 0
            : (t = Ir.exec(e))
              ? ((Ia(t[1]) << 24) | (Ia(t[2]) << 16) | (Ia(t[3]) << 8) | Ma(t[4])) >>> 0
              : (t = Ar.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = Or.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = Dr.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Nr.exec(e))
                      ? (255 | Sa(Na(t[1]), Aa(t[2]), Aa(t[3]))) >>> 0
                      : (t = Mr.exec(e))
                        ? (Sa(Na(t[1]), Aa(t[2]), Aa(t[3])) | Ma(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function ja(e, t) {
  const n = e[Hr];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function Oa(e, t) {
  if (e[Qr]) {
    let n = e[Hr];
    (n || Jr(e, Hr, (n = /* @__PURE__ */ new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function Ba(e, t) {
  const n = e[Hr];
  if (n && n.has(t)) {
    const s = n.size - 1;
    (s ? n.delete(t) : (e[Hr] = null), e.observerRemoved && e.observerRemoved(s, t));
  }
}
function $a(e) {
  return ur.str(e) && ("#" == e[0] || /\d/.test(e) || (!mr() && ra.test(e)) || e in (gr || {}));
}
function Fa() {
  const e = (0, er.useState)()[1],
    t = ha();
  return () => {
    t.current && e(Math.random());
  };
}
function Ua(e) {
  const t = (0, ar.useRef)();
  return (
    (0, ar.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var La,
  za,
  qa,
  Va,
  Ga,
  Qa,
  Ha,
  Wa,
  Ya,
  Xa,
  Za,
  Ka,
  Ja,
  eo,
  to,
  no,
  so,
  ro,
  ao = l(() => {
    (ba(),
      /* @__PURE__ */ c(us(), 1),
      (er = /* @__PURE__ */ c(us(), 1)),
      (tr = /* @__PURE__ */ c(us(), 1)),
      (nr = /* @__PURE__ */ c(us(), 1)),
      (sr = /* @__PURE__ */ c(us(), 1)),
      (rr = /* @__PURE__ */ c(us(), 1)),
      (ar = /* @__PURE__ */ c(us(), 1)),
      /* @__PURE__ */ c(us(), 1),
      (or = Object.defineProperty),
      ((e, t) => {
        for (var n in t) or(e, n, { get: t[n], enumerable: !0 });
      })((ir = {}), {
        assign: () => yr,
        colors: () => gr,
        createStringInterpolator: () => fr,
        skipAnimation: () => _r,
        to: () => hr,
        willAdvance: () => br,
      }),
      (lr = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (ur = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (cr = (e, t) => e.forEach(t)),
      (dr = (e) => (ur.und(e) ? [] : ur.arr(e) ? e : [e])),
      (pr = (e, ...t) => xa(e, (e) => e(...t))),
      (mr = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (gr = null),
      (_r = !1),
      (br = ya),
      (yr = (e) => {
        (e.to && (hr = e.to),
          e.now && (Cs.now = e.now),
          void 0 !== e.colors && (gr = e.colors),
          null != e.skipAnimation && (_r = e.skipAnimation),
          e.createStringInterpolator && (fr = e.createStringInterpolator),
          e.requestAnimationFrame && Cs.use(e.requestAnimationFrame),
          e.batchedUpdates && (Cs.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (br = e.willAdvance),
          e.frameLoop && (Cs.frameLoop = e.frameLoop));
      }),
      (vr = /* @__PURE__ */ new Set()),
      (wr = []),
      (xr = []),
      (Er = 0),
      (Rr = {
        get idle() {
          return !vr.size && !wr.length;
        },
        start(e) {
          Er > e.priority ? (vr.add(e), Cs.onStart(Ea)) : (Ra(e), Cs(Ca));
        },
        advance: Ca,
        sort(e) {
          if (Er) Cs.onFrame(() => Rr.sort(e));
          else {
            const t = wr.indexOf(e);
            ~t && (wr.splice(t, 1), Ta(e));
          }
        },
        clear() {
          ((wr = []), vr.clear());
        },
      }),
      (Tr = (e, t, n) => Math.min(Math.max(n, e), t)),
      (Cr = {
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
      }),
      (Pr = (kr = "[-+]?\\d*\\.?\\d+") + "%"),
      (Sr = new RegExp("rgb" + ka(kr, kr, kr))),
      (Ir = new RegExp("rgba" + ka(kr, kr, kr, kr))),
      (Nr = new RegExp("hsl" + ka(kr, Pr, Pr))),
      (Mr = new RegExp("hsla" + ka(kr, Pr, Pr, kr))),
      (Ar = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Dr = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (jr = /^#([0-9a-fA-F]{6})$/),
      (Or = /^#([0-9a-fA-F]{8})$/),
      (Br = (e, t, n) => {
        if (ur.fun(e)) return e;
        if (ur.arr(e)) return Br({ range: e, output: t, extrapolate: n });
        if (ur.str(e.output[0])) return fr(e);
        const s = e,
          r = s.output,
          a = s.range || [0, 1],
          o = s.extrapolateLeft || s.extrapolate || "extend",
          i = s.extrapolateRight || s.extrapolate || "extend",
          l = s.easing || ((e) => e);
        return (e) => {
          const t = (function (e, t) {
            for (var n = 1; n < t.length - 1 && !(t[n] >= e); ++n);
            return n - 1;
          })(e, a);
          return (function (e, t, n, s, r, a, o, i, l) {
            let u = l ? l(e) : e;
            if (u < t) {
              if ("identity" === o) return u;
              "clamp" === o && (u = t);
            }
            if (u > n) {
              if ("identity" === i) return u;
              "clamp" === i && (u = n);
            }
            return s === r
              ? s
              : t === n
                ? e <= t
                  ? s
                  : r
                : (t === -1 / 0 ? (u = -u) : n === 1 / 0 ? (u -= t) : (u = (u - t) / (n - t)),
                  (u = a(u)),
                  s === -1 / 0 ? (u = -u) : r === 1 / 0 ? (u += s) : (u = u * (r - s) + s),
                  u);
          })(e, a[t], a[t + 1], r[t], r[t + 1], l, o, i, s.map);
        };
      }),
      ($r =
        (e, t = "end") =>
        (n) => {
          const s = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
          return Tr(0, 1, ("end" === t ? Math.floor(s) : Math.ceil(s)) / e);
        }),
      (Ur = 1.525 * (Fr = 1.70158)),
      (Lr = Fr + 1),
      (zr = (2 * Math.PI) / 3),
      (qr = (2 * Math.PI) / 4.5),
      (Gr = {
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
        easeInBack: (e) => Lr * e * e * e - Fr * e * e,
        easeOutBack: (e) => 1 + Lr * Math.pow(e - 1, 3) + Fr * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - Ur)) / 2
            : (Math.pow(2 * e - 2, 2) * ((Ur + 1) * (2 * e - 2) + Ur) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * zr),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * zr) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * qr)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * qr)) / 2 + 1,
        easeInBounce: (e) => 1 - Vr(1 - e),
        easeOutBounce: (Vr = (e) => {
          const t = 7.5625,
            n = 2.75;
          return e < 1 / n
            ? t * e * e
            : e < 2 / n
              ? t * (e -= 1.5 / n) * e + 0.75
              : e < 2.5 / n
                ? t * (e -= 2.25 / n) * e + 0.9375
                : t * (e -= 2.625 / n) * e + 0.984375;
        }),
        easeInOutBounce: (e) => (e < 0.5 ? (1 - Vr(1 - 2 * e)) / 2 : (1 + Vr(2 * e - 1)) / 2),
        steps: $r,
      }),
      (Qr = Symbol.for("FluidValue.get")),
      (Hr = Symbol.for("FluidValue.observers")),
      (Wr = (e) => Boolean(e && e[Qr])),
      (Yr = (e) => (e && e[Qr] ? e[Qr]() : e)),
      (Xr = (e) => e[Hr] || null),
      (Zr = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          Kr(this, e);
        }
      }),
      (Kr = (e, t) => Jr(e, Qr, t)),
      (Jr = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (ea = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (ta =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (na = new RegExp(`(${ea.source})(%|[a-z]+)`, "i")),
      (sa = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (ra = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (aa = (e) => {
        const [t, n] = oa(e);
        if (!t || mr()) return e;
        const s = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (s) return s.trim();
        if (n && n.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
          return t || e;
        }
        return n && ra.test(n) ? aa(n) : n || e;
      }),
      (oa = (e) => {
        const t = ra.exec(e);
        if (!t) return [,];
        const [, n, s] = t;
        return [n, s];
      }),
      (la = (e, t, n, s, r) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(s)}, ${r})`),
      (ua = (e) => {
        ia || (ia = gr ? new RegExp(`(${Object.keys(gr).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => Yr(e).replace(ra, aa).replace(ta, Da).replace(ia, Da)),
          n = t.map((e) => e.match(ea).map(Number)),
          s = n[0]
            .map((e, t) =>
              n.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => Br({ ...e, output: t }));
        return (e) => {
          const n = !na.test(t[0]) && t.find((e) => na.test(e))?.replace(ea, "");
          let r = 0;
          return t[0].replace(ea, () => `${s[r++](e)}${n || ""}`).replace(sa, la);
        };
      }),
      (ca = "react-spring: "),
      (pa = (da = (e) => {
        const t = e;
        let n = !1;
        if ("function" != typeof t) throw new TypeError(`${ca}once requires a function parameter`);
        return (...e) => {
          n || (t(...e), (n = !0));
        };
      })(console.warn)),
      (ma = da(console.warn)),
      (fa = mr() ? nr.useEffect : nr.useLayoutEffect),
      (ha = () => {
        const e = (0, tr.useRef)(!1);
        return (
          fa(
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
      }),
      (ga = (e) => (0, rr.useEffect)(e, _a)),
      (_a = []));
  });
function oo(e) {
  return ($a(e) ? Xa : Ya).create(e);
}
function io(e) {
  const t = Ga(e);
  return t ? t.constructor : ur.arr(e) ? Ja : $a(e) ? Xa : Ya;
}
var lo,
  uo,
  co,
  po,
  mo,
  fo,
  ho,
  go,
  _o,
  bo,
  yo,
  vo,
  wo,
  xo,
  Eo,
  Ro,
  To,
  Co,
  ko,
  Po,
  So,
  Io,
  No,
  Mo,
  Ao,
  Do,
  jo,
  Oo,
  Bo,
  $o,
  Fo,
  Uo,
  Lo,
  zo,
  qo,
  Vo,
  Go,
  Qo,
  Ho,
  Wo,
  Yo,
  Xo,
  Zo,
  Ko,
  Jo = l(() => {
    (ao(),
      (La = /* @__PURE__ */ c(us(), 1)),
      (za = /* @__PURE__ */ c(us(), 1)),
      (qa = Symbol.for("Animated:node")),
      (Va = (e) => !!e && e[qa] === e),
      (Ga = (e) => e && e[qa]),
      (Qa = (e, t) => lr(e, qa, t)),
      (Ha = (e) => e && e[qa] && e[qa].getPayload()),
      (Wa = class {
        constructor() {
          Qa(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (Ya = class extends Wa {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            ur.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new Ya(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            ur.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            ur.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (Xa = class extends Ya {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = Br({ output: [e, e] })));
        }
        static create(e) {
          return new Xa(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (ur.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = Br({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (Za = { dependencies: null }),
      (Ka = class extends Wa {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            wa(this.source, (n, s) => {
              Va(n) ? (t[s] = n.getValue(e)) : Wr(n) ? (t[s] = Yr(n)) : e || (t[s] = n);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && cr(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (wa(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          Za.dependencies && Wr(e) && Za.dependencies.add(e);
          const t = Ha(e);
          t && cr(t, (e) => this.add(e));
        }
      }),
      (Ja = class extends Ka {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new Ja(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
            : (super.setValue(e.map(oo)), !0);
        }
      }),
      (eo = (e, t) => {
        const n = !ur.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, za.forwardRef)((s, r) => {
          const a = (0, za.useRef)(null),
            o =
              n &&
              (0, za.useCallback)(
                (e) => {
                  a.current = (function (e, t) {
                    return (e && (ur.fun(e) ? e(t) : (e.current = t)), t);
                  })(r, e);
                },
                [r],
              ),
            [i, l] = (function (e, t) {
              const n = /* @__PURE__ */ new Set();
              return (
                (Za.dependencies = n),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new Ka(e)),
                (Za.dependencies = null),
                [e, n]
              );
            })(s, t),
            u = Fa(),
            c = () => {
              const e = a.current;
              (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && u());
            },
            d = new to(c, l),
            p = (0, za.useRef)();
          (fa(
            () => (
              (p.current = d),
              cr(l, (e) => Oa(e, d)),
              () => {
                p.current &&
                  (cr(p.current.deps, (e) => Ba(e, p.current)), Cs.cancel(p.current.update));
              }
            ),
          ),
            (0, za.useEffect)(c, []),
            ga(() => () => {
              const e = p.current;
              cr(e.deps, (t) => Ba(t, e));
            }));
          const m = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return La.createElement(e, { ...m, ref: o });
        });
      }),
      (to = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && Cs.write(this.update);
        }
      }),
      (no = Symbol.for("AnimatedComponent")),
      (so = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: n = (e) => new Ka(e),
          getComponentProps: s = (e) => e,
        } = {},
      ) => {
        const r = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: s },
          a = (e) => {
            const t = ro(e) || "Anonymous";
            return (
              ((e = ur.str(e)
                ? a[e] || (a[e] = eo(e, r))
                : e[no] || (e[no] = eo(e, r))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          wa(e, (t, n) => {
            (ur.arr(e) && (n = ro(t)), (a[n] = a(t)));
          }),
          { animated: a }
        );
      }),
      (ro = (e) =>
        ur.str(e)
          ? e
          : e && ur.str(e.displayName)
            ? e.displayName
            : (ur.fun(e) && e.name) || null));
  }),
  ei = l(() => {});
function ti(e, ...t) {
  return ur.fun(e) ? e(...t) : e;
}
function ni(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (wa(e, (e, s) => {
        wo[s] || ((t[s] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (wa(e, (e, s) => s in t || (n[s] = e)), n);
  }
  return { ...e };
}
function si(e) {
  return (
    (e = Yr(e)),
    ur.arr(e)
      ? e.map(si)
      : $a(e)
        ? ir.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function ri(e) {
  for (const t in e) return !0;
  return !1;
}
function ai(e) {
  return ur.fun(e) || (ur.arr(e) && ur.obj(e[0]));
}
function oi(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function ii(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function li(e, t) {
  if (ur.und(t.decay)) {
    const n = !ur.und(t.tension) || !ur.und(t.friction);
    ((!n && ur.und(t.frequency) && ur.und(t.damping) && ur.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
function ui(e, { key: t, props: n, defaultProps: s, state: r, actions: a }) {
  return new Promise((o, i) => {
    let l,
      u,
      c = ho(n.cancel ?? s?.cancel, t);
    if (c) m();
    else {
      ur.und(n.pause) || (r.paused = ho(n.pause, t));
      let e = s?.pause;
      (!0 !== e && (e = r.paused || ho(e, t)),
        (l = ti(n.delay || 0, t)),
        e ? (r.resumeQueue.add(p), a.pause()) : (a.resume(), p()));
    }
    function d() {
      (r.resumeQueue.add(p), r.timeouts.delete(u), u.cancel(), (l = u.time - Cs.now()));
    }
    function p() {
      l > 0 && !ir.skipAnimation
        ? ((r.delayed = !0), (u = Cs.setTimeout(m, l)), r.pauseQueue.add(d), r.timeouts.add(u))
        : m();
    }
    function m() {
      (r.delayed && (r.delayed = !1),
        r.pauseQueue.delete(d),
        r.timeouts.delete(u),
        e <= (r.cancelId || 0) && (c = !0));
      try {
        a.start({ ...n, callId: e, cancel: c }, o);
      } catch (t) {
        i(t);
      }
    }
  });
}
function ci(e, t, n, s) {
  const { callId: r, parentId: a, onRest: o } = t,
    { asyncTo: i, promise: l } = n;
  return a || e !== i || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = r), (n.asyncTo = e));
        const u = yo(t, (e, t) => ("onRest" === t ? void 0 : e));
        let c, d;
        const p = new Promise((e, t) => ((c = e), (d = t))),
          m = (e) => {
            const t = (r <= (n.cancelId || 0) && So(s)) || (r !== n.asyncId && Po(s, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          f = (e, t) => {
            const a = new Io(),
              o = new No();
            return (async () => {
              if (ir.skipAnimation) throw (di(n), (o.result = Po(s, !1)), d(o), o);
              m(a);
              const i = ur.obj(e) ? { ...e } : { ...t, to: e };
              ((i.parentId = r),
                wa(u, (e, t) => {
                  ur.und(i[t]) && (i[t] = e);
                }));
              const l = await s.start(i);
              return (
                m(a),
                n.paused &&
                  (await new Promise((e) => {
                    n.resumeQueue.add(e);
                  })),
                l
              );
            })();
          };
        let h;
        if (ir.skipAnimation) return (di(n), Po(s, !1));
        try {
          let t;
          ((t = ur.arr(e)
            ? (async (e) => {
                for (const t of e) await f(t);
              })(e)
            : Promise.resolve(e(f, s.stop.bind(s)))),
            await Promise.all([t.then(c), p]),
            (h = Po(s.get(), !0, !1)));
        } catch (g) {
          if (g instanceof Io) h = g.result;
          else {
            if (!(g instanceof No)) throw g;
            h = g.result;
          }
        } finally {
          r == n.asyncId &&
            ((n.asyncId = a), (n.asyncTo = a ? i : void 0), (n.promise = a ? l : void 0));
        }
        return (
          ur.fun(o) &&
            Cs.batchedUpdates(() => {
              o(h, s, s.item);
            }),
          h
        );
      })())
    : l;
}
function di(e, t) {
  (xa(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function pi(e, t) {
  const n = si(t);
  return va(si(e.get()), n);
}
function mi(e, t = e.loop, n = e.to) {
  const s = ti(t);
  if (s) {
    const r = !0 !== s && ni(s),
      a = (r || e).reverse,
      o = !r || r.reset;
    return fi({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !a || ai(n) ? n : void 0,
      from: o ? e.from : void 0,
      reset: o,
      ...r,
    });
  }
}
function fi(e) {
  const { to: t, from: n } = (e = ni(e)),
    s = /* @__PURE__ */ new Set();
  return (
    ur.obj(t) && gi(t, s),
    ur.obj(n) && gi(n, s),
    (e.keys = s.size ? Array.from(s) : null),
    e
  );
}
function hi(e) {
  const t = fi(e);
  return (ur.und(t.default) && (t.default = yo(t)), t);
}
function gi(e, t) {
  wa(e, (e, n) => null != e && t.add(n));
}
function _i(e, t, n) {
  e.animation[n] = t[n] !== _o(t, n) ? go(t[n], e.key) : void 0;
}
function bi(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
function yi(e, t) {
  return Promise.all(t.map((t) => vi(e, t))).then((t) => Co(e, t));
}
async function vi(e, t, n) {
  const { keys: s, to: r, from: a, loop: o, onRest: i, onResolve: l } = t,
    u = ur.obj(t.default) && t.default;
  (o && (t.loop = !1), !1 === r && (t.to = null), !1 === a && (t.from = null));
  const c = ur.arr(r) || ur.fun(r) ? r : void 0;
  c
    ? ((t.to = void 0), (t.onRest = void 0), u && (u.onRest = void 0))
    : cr(qo, (n) => {
        const s = t[n];
        if (ur.fun(s)) {
          const r = e._events[n];
          ((t[n] = ({ finished: e, cancelled: t }) => {
            const n = r.get(s);
            n
              ? (e || (n.finished = !1), t && (n.cancelled = !0))
              : r.set(s, { value: null, finished: e || !1, cancelled: t || !1 });
          }),
            u && (u[n] = t[n]));
        }
      });
  const d = e._state;
  t.pause === !d.paused
    ? ((d.paused = t.pause), pr(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const p = (s || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    m = !0 === t.cancel || !0 === _o(t, "cancel");
  ((c || (m && d.asyncId)) &&
    p.push(
      ui(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: ya,
          resume: ya,
          start(t, n) {
            m ? (di(d, e._lastAsyncId), n(So(e))) : ((t.onRest = i), n(ci(c, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const f = Co(e, await Promise.all(p));
  if (o && f.finished && (!n || !f.noop)) {
    const n = mi(t, o, r);
    if (n) return (Ti(e, [n]), vi(e, n, !0));
  }
  return (l && Cs.batchedUpdates(() => l(f, e, e.item)), f);
}
function wi(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      cr(dr(t), (e) => {
        (ur.und(e.keys) && (e = fi(e)),
          ur.obj(e.to) || (e = { ...e, to: void 0 }),
          Ri(n, e, (e) => Ei(e)));
      }),
    xi(e, n),
    n
  );
}
function xi(e, t) {
  wa(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), Oa(t, e));
  });
}
function Ei(e, t) {
  const n = new Lo();
  return ((n.key = e), t && Oa(n, t), n);
}
function Ri(e, t, n) {
  t.keys &&
    cr(t.keys, (s) => {
      (e[s] || (e[s] = n(s)))._prepareNode(t);
    });
}
function Ti(e, t) {
  cr(t, (t) => {
    Ri(e.springs, t, (t) => Ei(t, e));
  });
}
function Ci(e, t) {
  const n = ur.fun(e),
    [[s], r] = (function (e, t, n) {
      const s = ur.fun(t) && t;
      s && !n && (n = []);
      const r = (0, lo.useMemo)(() => (s || 3 == arguments.length ? Wo() : void 0), []),
        a = (0, lo.useRef)(0),
        o = Fa(),
        i = (0, lo.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = wi(e, t);
              return a.current > 0 && !i.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? yi(e, t)
                : new Promise((s) => {
                    (xi(e, n),
                      i.queue.push(() => {
                        s(yi(e, t));
                      }),
                      o());
                  });
            },
          }),
          [],
        ),
        l = (0, lo.useRef)([...i.ctrls]),
        u = [],
        c = Ua(e) || 0;
      function d(e, n) {
        for (let r = e; r < n; r++) {
          const e = l.current[r] || (l.current[r] = new Go(null, i.flush)),
            n = s ? s(r, e) : t[r];
          n && (u[r] = hi(n));
        }
      }
      ((0, lo.useMemo)(() => {
        (cr(l.current.slice(e, c), (e) => {
          (oi(e, r), e.stop(!0));
        }),
          (l.current.length = e),
          d(c, e));
      }, [e]),
        (0, lo.useMemo)(() => {
          d(0, Math.min(c, e));
        }, n));
      const p = l.current.map((e, t) => wi(e, u[t])),
        m = (0, lo.useContext)(Qo),
        f = m !== Ua(m) && ri(m);
      (fa(() => {
        (a.current++, (i.ctrls = l.current));
        const { queue: e } = i;
        (e.length && ((i.queue = []), cr(e, (e) => e())),
          cr(l.current, (e, t) => {
            (r?.add(e), f && e.start({ default: m }));
            const n = u[t];
            n && (ii(e, n.ref), e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        ga(() => () => {
          cr(i.ctrls, (e) => e.stop(!0));
        }));
      const h = p.map((e) => ({ ...e }));
      return r ? [h, r] : h;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [s, r] : s;
}
function ki(e, t, n) {
  const s = ur.fun(t) && t,
    {
      reset: r,
      sort: a,
      trail: o = 0,
      expires: i = !0,
      exitBeforeEnter: l = !1,
      onDestroyed: u,
      ref: c,
      config: d,
    } = s ? s() : t,
    p = (0, fo.useMemo)(() => (s || 3 == arguments.length ? Wo() : void 0), []),
    m = dr(e),
    f = [],
    h = (0, fo.useRef)(null),
    g = r ? null : h.current;
  (fa(() => {
    h.current = f;
  }),
    ga(
      () => (
        cr(f, (e) => {
          (p?.add(e.ctrl), (e.ctrl.ref = p));
        }),
        () => {
          cr(h.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), oi(e.ctrl, p), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const _ = (function (e, { key: t, keys: n = t }, s) {
      if (null === n) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const n = s && s.find((n) => n.item === e && "leave" !== n.phase && !t.has(n));
          return n ? (t.add(n), n.key) : Zo++;
        });
      }
      return ur.und(n) ? e : ur.fun(n) ? e.map(n) : dr(n);
    })(m, s ? s() : t, g),
    b = (r && h.current) || [];
  fa(() =>
    cr(b, ({ ctrl: e, item: t, key: n }) => {
      (oi(e, p), ti(u, t, n));
    }),
  );
  const y = [];
  if (
    (g &&
      cr(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = y[t] = _.indexOf(e.key)) && (f[t] = e);
      }),
    cr(m, (e, t) => {
      f[t] ||
        ((f[t] = { key: _[t], item: e, phase: "mount", ctrl: new Go() }), (f[t].ctrl.item = e));
    }),
    y.length)
  ) {
    let e = -1;
    const { leave: n } = s ? s() : t;
    cr(y, (t, s) => {
      const r = g[s];
      ~t ? ((e = f.indexOf(r)), (f[e] = { ...r, item: m[t] })) : n && f.splice(++e, 0, r);
    });
  }
  ur.fun(a) && f.sort((e, t) => a(e.item, t.item));
  let v = -o;
  const w = Fa(),
    x = yo(t),
    E = /* @__PURE__ */ new Map(),
    R = (0, fo.useRef)(/* @__PURE__ */ new Map()),
    T = (0, fo.useRef)(!1);
  cr(f, (e, n) => {
    const r = e.key,
      a = e.phase,
      u = s ? s() : t;
    let p, m;
    const f = ti(u.delay || 0, r);
    if ("mount" == a) ((p = u.enter), (m = "enter"));
    else {
      const e = _.indexOf(r) < 0;
      if ("leave" != a)
        if (e) ((p = u.leave), (m = "leave"));
        else {
          if (!(p = u.update)) return;
          m = "update";
        }
      else {
        if (e) return;
        ((p = u.enter), (m = "enter"));
      }
    }
    if (((p = ti(p, e.item, n)), (p = ur.obj(p) ? ni(p) : { to: p }), !p.config)) {
      const t = d || x.config;
      p.config = ti(t, e.item, n, m);
    }
    v += o;
    const b = { ...x, delay: f + v, ref: c, immediate: u.immediate, reset: !1, ...p };
    if ("enter" == m && ur.und(b.from)) {
      const r = s ? s() : t;
      b.from = ti(ur.und(r.initial) || g ? r.from : r.initial, e.item, n);
    }
    const { onResolve: y } = b;
    b.onResolve = (e) => {
      ti(y, e);
      const t = h.current,
        n = t.find((e) => e.key === r);
      if (n && (!e.cancelled || "update" == n.phase) && n.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == n.phase) {
          const t = ti(i, n.item);
          if (!1 !== t) {
            const s = !0 === t ? 0 : t;
            if (((n.expired = !0), !e && s > 0))
              return void (s <= 2147483647 && (n.expirationId = setTimeout(w, s)));
          }
        }
        e && t.some((e) => e.expired) && (R.current.delete(n), l && (T.current = !0), w());
      }
    };
    const C = wi(e.ctrl, b);
    "leave" === m && l
      ? R.current.set(e, { phase: m, springs: C, payload: b })
      : E.set(e, { phase: m, springs: C, payload: b });
  });
  const C = (0, fo.useContext)(Qo),
    k = C !== Ua(C) && ri(C);
  (fa(() => {
    k &&
      cr(f, (e) => {
        e.ctrl.start({ default: C });
      });
  }, [C]),
    cr(E, (e, t) => {
      if (R.current.size) {
        const e = f.findIndex((e) => e.key === t.key);
        f.splice(e, 1);
      }
    }),
    fa(
      () => {
        cr(R.current.size ? R.current : E, ({ phase: e, payload: t }, n) => {
          const { ctrl: s } = n;
          ((n.phase = e),
            p?.add(s),
            k && "enter" == e && s.start({ default: C }),
            t &&
              (ii(s, t.ref),
              (!s.ref && !p) || T.current
                ? (s.start(t), T.current && (T.current = !1))
                : s.update(t)));
        });
      },
      r ? void 0 : n,
    ));
  const P = (e) =>
    /* @__PURE__ */ mo.createElement(
      mo.Fragment,
      null,
      f.map((t, n) => {
        const { springs: s } = E.get(t) || t.ctrl,
          r = e({ ...s }, t.item, t, n);
        return r && r.type
          ? /* @__PURE__ */ mo.createElement(r.type, {
              ...r.props,
              key: ur.str(t.key) || ur.num(t.key) ? t.key : t.ctrl.id,
              ref: r.ref,
            })
          : r;
      }),
    );
  return p ? [P, p] : P;
}
function Pi(e) {
  return !1 !== e.idle;
}
function Si(e) {
  return !e.size || Array.from(e).every(Pi);
}
function Ii(e) {
  e.idle ||
    ((e.idle = !0),
    cr(Ha(e), (e) => {
      e.done = !0;
    }),
    ja(e, { type: "idle", parent: e }));
}
var Ni,
  Mi,
  Ai,
  Di,
  ji,
  Oi,
  Bi,
  $i,
  Fi,
  Ui,
  Li,
  zi,
  qi,
  Vi,
  Gi,
  Qi = l(() => {
    var e, t;
    (ao(),
      (lo = /* @__PURE__ */ c(us(), 1)),
      Jo(),
      (uo = /* @__PURE__ */ c(us(), 1)),
      (co = /* @__PURE__ */ c(us(), 1)),
      (po = /* @__PURE__ */ c(us(), 1)),
      (mo = /* @__PURE__ */ c(us(), 1)),
      (fo = /* @__PURE__ */ c(us(), 1)),
      /* @__PURE__ */ c(us(), 1),
      ei(),
      (ho = (e, t) => !0 === e || !!(t && e && (ur.fun(e) ? e(t) : dr(e).includes(t)))),
      (go = (e, t) => (ur.obj(e) ? t && e[t] : e)),
      (_o = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (bo = (e) => e),
      (yo = (e, t = bo) => {
        let n = vo;
        e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
        const s = {};
        for (const r of n) {
          const n = t(e[r], r);
          ur.und(n) || (s[r] = n);
        }
        return s;
      }),
      (vo = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (wo = {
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
      }),
      (xo = {
        ...{
          default: { tension: 170, friction: 26 },
          gentle: { tension: 120, friction: 14 },
          wobbly: { tension: 180, friction: 12 },
          stiff: { tension: 210, friction: 20 },
          slow: { tension: 280, friction: 60 },
          molasses: { tension: 280, friction: 120 },
        }.default,
        mass: 1,
        damping: 1,
        easing: Gr.linear,
        clamp: !1,
      }),
      (Eo = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, xo));
        }
      }),
      (Ro = []),
      (To = class {
        constructor() {
          ((this.changed = !1),
            (this.values = Ro),
            (this.toValues = null),
            (this.fromValues = Ro),
            (this.config = new Eo()),
            (this.immediate = !1));
        }
      }),
      (Co = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? So(e.get())
            : t.every((e) => e.noop)
              ? ko(e.get())
              : Po(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (ko = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (Po = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n })),
      (So = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      (Io = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (No = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (Mo = (e) => e instanceof Do),
      (Ao = 1),
      (Do = class extends Zr {
        constructor() {
          (super(...arguments), (this.id = Ao++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = Ga(this);
          return e && e.getValue();
        }
        to(...e) {
          return ir.to(this, e);
        }
        interpolate(...e) {
          return (
            pa(`${ca}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            ir.to(this, e)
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
          ja(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || Rr.sort(this), ja(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (jo = Symbol.for("SpringPhase")),
      (Oo = (e) => (1 & e[jo]) > 0),
      (Bo = (e) => (2 & e[jo]) > 0),
      ($o = (e) => (4 & e[jo]) > 0),
      (Fo = (e, t) => (t ? (e[jo] |= 3) : (e[jo] &= -3))),
      (Uo = (e, t) => (t ? (e[jo] |= 4) : (e[jo] &= -5))),
      (Lo = class extends Do {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new To()),
            (this.defaultProps = {}),
            (this._state = {
              paused: !1,
              delayed: !1,
              pauseQueue: /* @__PURE__ */ new Set(),
              resumeQueue: /* @__PURE__ */ new Set(),
              timeouts: /* @__PURE__ */ new Set(),
            }),
            (this._pendingCalls = /* @__PURE__ */ new Set()),
            (this._lastCallId = 0),
            (this._lastToId = 0),
            (this._memoizedDuration = 0),
            !ur.und(e) || !ur.und(t))
          ) {
            const n = ur.obj(e) ? { ...e } : { ...t, from: e };
            (ur.und(n.default) && (n.default = !0), this.start(n));
          }
        }
        get idle() {
          return !(Bo(this) || this._state.asyncTo) || $o(this);
        }
        get goal() {
          return Yr(this.animation.to);
        }
        get velocity() {
          const e = Ga(this);
          return e instanceof Ya
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return Oo(this);
        }
        get isAnimating() {
          return Bo(this);
        }
        get isPaused() {
          return $o(this);
        }
        get isDelayed() {
          return this._state.delayed;
        }
        advance(e) {
          let t = !0,
            n = !1;
          const s = this.animation;
          let { toValues: r } = s;
          const { config: a } = s,
            o = Ha(s.to);
          (!o && Wr(s.to) && (r = dr(Yr(s.to))),
            s.values.forEach((i, l) => {
              if (i.done) return;
              const u = i.constructor == Xa ? 1 : o ? o[l].lastPosition : r[l];
              let c = s.immediate,
                d = u;
              if (!c) {
                if (((d = i.lastPosition), a.tension <= 0)) return void (i.done = !0);
                let t = (i.elapsedTime += e);
                const n = s.fromValues[l],
                  r =
                    null != i.v0 ? i.v0 : (i.v0 = ur.arr(a.velocity) ? a.velocity[l] : a.velocity);
                let o;
                const p = a.precision || (n == u ? 0.005 : Math.min(1, 0.001 * Math.abs(u - n)));
                if (ur.und(a.duration))
                  if (a.decay) {
                    const e = !0 === a.decay ? 0.998 : a.decay,
                      s = Math.exp(-(1 - e) * t);
                    ((d = n + (r / (1 - e)) * (1 - s)),
                      (c = Math.abs(i.lastPosition - d) <= p),
                      (o = r * s));
                  } else {
                    o = null == i.lastVelocity ? r : i.lastVelocity;
                    const t = a.restVelocity || p / 10,
                      s = a.clamp ? 0 : a.bounce,
                      l = !ur.und(s),
                      m = n == u ? i.v0 > 0 : n < u;
                    let f,
                      h = !1;
                    const g = 1,
                      _ = Math.ceil(e / g);
                    for (
                      let e = 0;
                      e < _ && ((f = Math.abs(o) > t), f || ((c = Math.abs(u - d) <= p), !c));
                      ++e
                    ) {
                      l && ((h = d == u || d > u == m), h && ((o = -o * s), (d = u)));
                      ((o +=
                        ((1e-6 * -a.tension * (d - u) + 0.001 * -a.friction * o) / a.mass) * g),
                        (d += o * g));
                    }
                  }
                else {
                  let s = 1;
                  (a.duration > 0 &&
                    (this._memoizedDuration !== a.duration &&
                      ((this._memoizedDuration = a.duration),
                      i.durationProgress > 0 &&
                        ((i.elapsedTime = a.duration * i.durationProgress),
                        (t = i.elapsedTime += e))),
                    (s = (a.progress || 0) + t / this._memoizedDuration),
                    (s = s > 1 ? 1 : s < 0 ? 0 : s),
                    (i.durationProgress = s)),
                    (d = n + a.easing(s) * (u - n)),
                    (o = (d - i.lastPosition) / e),
                    (c = 1 == s));
                }
                ((i.lastVelocity = o),
                  Number.isNaN(d) && (console.warn("Got NaN while animating:", this), (c = !0)));
              }
              (o && !o[l].done && (c = !1),
                c ? (i.done = !0) : (t = !1),
                i.setValue(d, a.round) && (n = !0));
            }));
          const i = Ga(this),
            l = i.getValue();
          if (t) {
            const e = Yr(s.to);
            ((l === e && !n) || a.decay
              ? n && a.decay && this._onChange(l)
              : (i.setValue(e), this._onChange(e)),
              this._stop());
          } else n && this._onChange(l);
        }
        set(e) {
          return (
            Cs.batchedUpdates(() => {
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
          if (Bo(this)) {
            const { to: e, config: t } = this.animation;
            Cs.batchedUpdates(() => {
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
            ur.und(e)
              ? ((n = this.queue || []), (this.queue = []))
              : (n = [ur.obj(e) ? e : { ...t, to: e }]),
            Promise.all(n.map((e) => this._update(e))).then((e) => Co(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            di(this._state, e && this._lastCallId),
            Cs.batchedUpdates(() => this._stop(t, e)),
            this
          );
        }
        reset() {
          this._update({ reset: !0 });
        }
        eventObserved(e) {
          "change" == e.type
            ? this._start()
            : "priority" == e.type && (this.priority = e.priority + 1);
        }
        _prepareNode(e) {
          const t = this.key || "";
          let { to: n, from: s } = e;
          ((n = ur.obj(n) ? n[t] : n),
            (null == n || ai(n)) && (n = void 0),
            (s = ur.obj(s) ? s[t] : s),
            null == s && (s = void 0));
          const r = { to: n, from: s };
          return (
            Oo(this) ||
              (e.reverse && ([n, s] = [s, n]),
              (s = Yr(s)),
              ur.und(s) ? Ga(this) || this._set(n) : this._set(s)),
            r
          );
        }
        _update({ ...e }, t) {
          const { key: n, defaultProps: s } = this;
          (e.default &&
            Object.assign(
              s,
              yo(e, (e, t) => (/^on/.test(t) ? go(e, n) : e)),
            ),
            _i(this, e, "onProps"),
            bi(this, "onProps", e, this));
          const r = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const a = this._state;
          return ui(++this._lastCallId, {
            key: n,
            props: e,
            defaultProps: s,
            state: a,
            actions: {
              pause: () => {
                $o(this) ||
                  (Uo(this, !0),
                  pr(a.pauseQueue),
                  bi(this, "onPause", Po(this, pi(this, this.animation.to)), this));
              },
              resume: () => {
                $o(this) &&
                  (Uo(this, !1),
                  Bo(this) && this._resume(),
                  pr(a.resumeQueue),
                  bi(this, "onResume", Po(this, pi(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, r),
            },
          }).then((n) => {
            if (e.loop && n.finished && (!t || !n.noop)) {
              const t = mi(e);
              if (t) return this._update(t, !0);
            }
            return n;
          });
        }
        _merge(e, t, n) {
          if (t.cancel) return (this.stop(!0), n(So(this)));
          const s = !ur.und(e.to),
            r = !ur.und(e.from);
          if (s || r) {
            if (!(t.callId > this._lastToId)) return n(So(this));
            this._lastToId = t.callId;
          }
          const { key: a, defaultProps: o, animation: i } = this,
            { to: l, from: u } = i;
          let { to: c = l, from: d = u } = e;
          (!r || s || (t.default && !ur.und(c)) || (c = d), t.reverse && ([c, d] = [d, c]));
          const p = !va(d, u);
          (p && (i.from = d), (d = Yr(d)));
          const m = !va(c, l);
          m && this._focus(c);
          const f = ai(t.to),
            { config: h } = i,
            { decay: g, velocity: _ } = h;
          ((s || r) && (h.velocity = 0),
            t.config &&
              !f &&
              (function (e, t, n) {
                (n && (li((n = { ...n }), t), (t = { ...n, ...t })), li(e, t), Object.assign(e, t));
                for (const o in xo) null == e[o] && (e[o] = xo[o]);
                let { frequency: s, damping: r } = e;
                const { mass: a } = e;
                ur.und(s) ||
                  (s < 0.01 && (s = 0.01),
                  r < 0 && (r = 0),
                  (e.tension = Math.pow((2 * Math.PI) / s, 2) * a),
                  (e.friction = (4 * Math.PI * r * a) / s));
              })(h, ti(t.config, a), t.config !== o.config ? ti(o.config, a) : void 0));
          let b = Ga(this);
          if (!b || ur.und(c)) return n(Po(this, !0));
          const y = ur.und(t.reset) ? r && !t.default : !ur.und(d) && ho(t.reset, a),
            v = y ? d : this.get(),
            w = si(c),
            x = ur.num(w) || ur.arr(w) || $a(w),
            E = !f && (!x || ho(o.immediate || t.immediate, a));
          if (m) {
            const e = io(c);
            if (e !== b.constructor) {
              if (!E)
                throw Error(
                  `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              b = this._set(w);
            }
          }
          const R = b.constructor;
          let T = Wr(c),
            C = !1;
          if (!T) {
            const e = y || (!Oo(this) && p);
            ((m || e) && ((C = va(si(v), w)), (T = !C)),
              ((va(i.immediate, E) || E) && va(h.decay, g) && va(h.velocity, _)) || (T = !0));
          }
          if (
            (C && Bo(this) && (i.changed && !y ? (T = !0) : T || this._stop(l)),
            !f &&
              ((T || Wr(l)) &&
                ((i.values = b.getPayload()), (i.toValues = Wr(c) ? null : R == Xa ? [1] : dr(w))),
              i.immediate != E && ((i.immediate = E), E || y || this._set(l)),
              T))
          ) {
            const { onRest: e } = i;
            cr(zo, (e) => _i(this, t, e));
            const s = Po(this, pi(this, l));
            (pr(this._pendingCalls, s),
              this._pendingCalls.add(n),
              i.changed &&
                Cs.batchedUpdates(() => {
                  ((i.changed = !y), e?.(s, this), y ? ti(o.onRest, s) : i.onStart?.(s, this));
                }));
          }
          (y && this._set(v),
            f
              ? n(ci(t.to, t, this._state, this))
              : T
                ? this._start()
                : Bo(this) && !m
                  ? this._pendingCalls.add(n)
                  : n(ko(v)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (Xr(this) && this._detach(), (t.to = e), Xr(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (Wr(t) && (Oa(t, this), Mo(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          Wr(e) && Ba(e, this);
        }
        _set(e, t = !0) {
          const n = Yr(e);
          if (!ur.und(n)) {
            const e = Ga(this);
            if (!e || !va(n, e.getValue())) {
              const s = io(n);
              (e && e.constructor == s ? e.setValue(n) : Qa(this, s.create(n)),
                e &&
                  Cs.batchedUpdates(() => {
                    this._onChange(n, t);
                  }));
            }
          }
          return Ga(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), bi(this, "onStart", Po(this, pi(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), ti(this.animation.onChange, e, this)),
            ti(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (Ga(this).reset(Yr(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            Bo(this) || (Fo(this, !0), $o(this) || this._resume()));
        }
        _resume() {
          ir.skipAnimation ? this.finish() : Rr.start(this);
        }
        _stop(e, t) {
          if (Bo(this)) {
            Fo(this, !1);
            const n = this.animation;
            (cr(n.values, (e) => {
              e.done = !0;
            }),
              n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
              ja(this, { type: "idle", parent: this }));
            const s = t ? So(this.get()) : Po(this.get(), pi(this, e ?? n.to));
            (pr(this._pendingCalls, s),
              n.changed && ((n.changed = !1), bi(this, "onRest", s, this)));
          }
        }
      }),
      (zo = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (qo = ["onStart", "onChange", "onRest"]),
      (Vo = 1),
      (Go = class {
        constructor(e, t) {
          ((this.id = Vo++),
            (this.springs = {}),
            (this.queue = []),
            (this._lastAsyncId = 0),
            (this._active = /* @__PURE__ */ new Set()),
            (this._changed = /* @__PURE__ */ new Set()),
            (this._started = !1),
            (this._state = {
              paused: !1,
              pauseQueue: /* @__PURE__ */ new Set(),
              resumeQueue: /* @__PURE__ */ new Set(),
              timeouts: /* @__PURE__ */ new Set(),
            }),
            (this._events = {
              onStart: /* @__PURE__ */ new Map(),
              onChange: /* @__PURE__ */ new Map(),
              onRest: /* @__PURE__ */ new Map(),
            }),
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
            ur.und(n) || this.springs[t].set(n);
          }
        }
        update(e) {
          return (e && this.queue.push(fi(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = dr(e).map(fi)) : (this.queue = []),
            this._flush ? this._flush(this, t) : (Ti(this, t), yi(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const n = this.springs;
            cr(dr(t), (t) => n[t].stop(!!e));
          } else (di(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (ur.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            cr(dr(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (ur.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            cr(dr(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          wa(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: n } = this._events,
            s = this._active.size > 0,
            r = this._changed.size > 0;
          ((s && !this._started) || (r && !this._started)) &&
            ((this._started = !0),
            xa(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const a = !s && this._started,
            o = r || (a && n.size) ? this.get() : null;
          (r &&
            t.size &&
            xa(t, ([e, t]) => {
              ((t.value = o), e(t, this, this._item));
            }),
            a &&
              ((this._started = !1),
              xa(n, ([e, t]) => {
                ((t.value = o), e(t, this, this._item));
              })));
        }
        eventObserved(e) {
          if ("change" == e.type)
            (this._changed.add(e.parent), e.idle || this._active.add(e.parent));
          else {
            if ("idle" != e.type) return;
            this._active.delete(e.parent);
          }
          Cs.onFrame(this._onFrame);
        }
      }),
      (e = Qo =
        ({ children: e, ...t }) => {
          const n = (0, co.useContext)(Ho),
            s = t.pause || !!n.pause,
            r = t.immediate || !!n.immediate;
          t = (function (e, t) {
            const [n] = (0, sr.useState)(() => ({ inputs: t, result: e() })),
              s = (0, sr.useRef)(),
              r = s.current;
            let a = r;
            return (
              a
                ? Boolean(
                    t &&
                    a.inputs &&
                    (function (e, t) {
                      if (e.length !== t.length) return !1;
                      for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
                      return !0;
                    })(t, a.inputs),
                  ) || (a = { inputs: t, result: e() })
                : (a = n),
              (0, sr.useEffect)(() => {
                ((s.current = a), r == n && (n.inputs = n.result = void 0));
              }, [a]),
              a.result
            );
          })(() => ({ pause: s, immediate: r }), [s, r]);
          const { Provider: a } = Ho; /* @__PURE__ */
          return uo.createElement(a, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, uo.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (Ho = e),
      (Qo.Provider = Ho.Provider),
      (Qo.Consumer = Ho.Consumer),
      (Wo = () => {
        const e = [],
          t = function (t) {
            ma(
              `${ca}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const s = [];
            return (
              cr(e, (e, r) => {
                if (ur.und(t)) s.push(e.start());
                else {
                  const a = n(t, e, r);
                  a && s.push(e.start(a));
                }
              }),
              s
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
            return (cr(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (cr(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            cr(e, (e, n) => {
              const s = ur.fun(t) ? t(n, e) : t;
              s && e.set(s);
            });
          }),
          (t.start = function (t) {
            const n = [];
            return (
              cr(e, (e, s) => {
                if (ur.und(t)) n.push(e.start());
                else {
                  const r = this._getProps(t, e, s);
                  r && n.push(e.start(r));
                }
              }),
              n
            );
          }),
          (t.stop = function () {
            return (cr(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (cr(e, (e, n) => e.update(this._getProps(t, e, n))), this);
          }));
        const n = function (e, t, n) {
          return ur.fun(e) ? e(n, t) : e;
        };
        return ((t._getProps = n), t);
      }),
      (Yo = () => Wo()),
      (Xo = () => (0, po.useState)(Yo)[0]),
      (Zo = 1),
      (Ko = class extends Do {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = Br(...t)));
          const n = this._get(),
            s = io(n);
          Qa(this, s.create(n));
        }
        advance(e) {
          const t = this._get();
          (va(t, this.get()) || (Ga(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && Si(this._active) && Ii(this));
        }
        _get() {
          const e = ur.arr(this.source) ? this.source.map(Yr) : dr(Yr(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !Si(this._active) &&
            ((this.idle = !1),
            cr(Ha(this), (e) => {
              e.done = !1;
            }),
            ir.skipAnimation
              ? (Cs.batchedUpdates(() => this.advance()), Ii(this))
              : Rr.start(this));
        }
        _attach() {
          let e = 1;
          (cr(dr(this.source), (t) => {
            (Wr(t) && Oa(t, this),
              Mo(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (cr(dr(this.source), (e) => {
            Wr(e) && Ba(e, this);
          }),
            this._active.clear(),
            Ii(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = dr(this.source).reduce(
                  (e, t) => Math.max(e, (Mo(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      ir.assign({ createStringInterpolator: ua, to: (e, t) => new Ko(e, t) }),
      Rr.advance);
  }),
  Hi = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function Wi(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || Mi.test(e) || (Di.hasOwnProperty(e) && Di[e])
      ? ("" + t).trim()
      : t + "px";
}
function Yi(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: s, style: r, children: a, scrollTop: o, scrollLeft: i, viewBox: l, ...u } = t,
    c = Object.values(u),
    d = Object.keys(u).map((t) =>
      n || e.hasAttribute(t)
        ? t
        : Ai[t] || (Ai[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== a && (e.textContent = a);
  for (const p in r)
    if (r.hasOwnProperty(p)) {
      const t = Wi(p, r[p]);
      Mi.test(p) ? e.style.setProperty(p, t) : (e.style[p] = t);
    }
  (d.forEach((t, n) => {
    e.setAttribute(t, c[n]);
  }),
    void 0 !== s && (e.className = s),
    void 0 !== o && (e.scrollTop = o),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var Xi,
  Zi,
  Ki = l(() => {
    (Qi(),
      (Ni = Hi()),
      ao(),
      Jo(),
      Qi(),
      (Mi = /^--/),
      (Ai = {}),
      (Di = {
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
      }),
      (ji = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (Oi = ["Webkit", "Ms", "Moz", "O"]),
      (Di = Object.keys(Di).reduce((e, t) => (Oi.forEach((n) => (e[ji(n, t)] = e[t])), e), Di)),
      (Bi = /^(matrix|translate|scale|rotate|skew)/),
      ($i = /^(translate)/),
      (Fi = /^(rotate|skew)/),
      (Ui = (e, t) => (ur.num(e) && 0 !== e ? e + t : e)),
      (Li = (e, t) =>
        ur.arr(e) ? e.every((e) => Li(e, t)) : ur.num(e) ? e === t : parseFloat(e) === t),
      (zi = class extends Ka {
        constructor({ x: e, y: t, z: n, ...s }) {
          const r = [],
            a = [];
          ((e || t || n) &&
            (r.push([e || 0, t || 0, n || 0]),
            a.push((e) => [`translate3d(${e.map((e) => Ui(e, "px")).join(",")})`, Li(e, 0)])),
            wa(s, (e, t) => {
              if ("transform" === t) (r.push([e || ""]), a.push((e) => [e, "" === e]));
              else if (Bi.test(t)) {
                if ((delete s[t], ur.und(e))) return;
                const n = $i.test(t) ? "px" : Fi.test(t) ? "deg" : "";
                (r.push(dr(e)),
                  a.push(
                    "rotate3d" === t
                      ? ([e, t, s, r]) => [`rotate3d(${e},${t},${s},${Ui(r, n)})`, Li(r, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => Ui(e, n)).join(",")})`,
                          Li(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            r.length && (s.transform = new qi(r, a)),
            super(s));
        }
      }),
      (qi = class extends Zr {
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
            cr(this.inputs, (n, s) => {
              const r = Yr(n[0]),
                [a, o] = this.transforms[s](ur.arr(r) ? r : n.map(Yr));
              ((e += " " + a), (t = t && o));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && cr(this.inputs, (e) => cr(e, (e) => Wr(e) && Oa(e, this)));
        }
        observerRemoved(e) {
          0 == e && cr(this.inputs, (e) => cr(e, (e) => Wr(e) && Ba(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), ja(this, e));
        }
      }),
      (Vi = [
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
      ]),
      ir.assign({
        batchedUpdates: Ni.unstable_batchedUpdates,
        createStringInterpolator: ua,
        colors: Cr,
      }),
      (Gi = so(Vi, {
        applyAnimatedValues: Yi,
        createAnimatedStyle: (e) => new zi(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
      }).animated));
  }),
  Ji = l(() => {
    (Ki(), /* @__PURE__ */ c(us(), 1), Kn());
  }),
  el = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  tl = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  }),
  nl = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  sl = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  });
function rl() {
  const e = (0, Xi.useRef)(Zi);
  return (
    Es(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, Xi.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = Zi), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = Zi));
        },
        get isRunning() {
          return e.current !== Zi;
        },
      }),
      [],
    )
  );
}
var al,
  ol,
  il,
  ll,
  ul = l(() => {
    ((Xi = /* @__PURE__ */ c(us(), 1)), Bs(), (Zi = 0));
  }),
  cl = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  dl = l(() => {
    /* @__PURE__ */ (c(us(), 1), Bs());
  }),
  pl = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  ml = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  }),
  fl = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  hl = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  gl = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  }),
  _l = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  }),
  bl = l(() => {
    /* @__PURE__ */ (c(us(), 1), _s());
  }),
  yl = l(() => {
    (Kn(), nl());
  }),
  vl = l(() => {
    (jn(), /* @__PURE__ */ c(us(), 1), Kn());
  }),
  wl = l(() => {
    (Ki(), /* @__PURE__ */ c(us(), 1));
  });
function xl({
  resId: e = il,
  contentId: t,
  decoratorId: n,
  disabled: s,
  args: r,
  showDelay: a = 400,
}) {
  const o = (0, al.useRef)({ status: ll.idle, resId: e, timeoutId: 0 }),
    [i, l] = (0, al.useMemo)(() => {
      let i = null;
      function l() {
        s ||
          ("display" === o.current.status &&
            (Qe.tooltip.hide(e, t, n), (o.current.status = ll.idle)),
          (o.current.status = ll.await),
          window.clearTimeout(o.current.timeoutId),
          (o.current.timeoutId = window.setTimeout(u, a)));
      }
      function u() {
        ((o.current.status = ll.display), Qe.tooltip.open(e, t, n, r), i && ol.set(i, d));
      }
      function c() {
        if (
          (window.clearTimeout(o.current.timeoutId),
          o.current.status === ll.display && Qe.tooltip.hide(e, t, n),
          (o.current.status = ll.idle),
          i)
        ) {
          ol.delete(i);
          let e = i.parentElement;
          for (; e && !ol.has(e);) e = e.parentElement;
          (e && ol.get(e).show(), (i = null));
        }
      }
      const d = {
        hide: c,
        show: u,
        rerun: function () {
          o.current.status !== ll.idle && (s ? d.hide() : l());
        },
      };
      return [
        d,
        {
          onMouseEnter: (e) => {
            ((i = e?.currentTarget), l());
          },
          onMouseLeave: s ? Dt : c,
          onClick: s ? Dt : c,
        },
      ];
    }, [r, t, n, s, e, a]);
  return (
    (0, al.useEffect)(() => {
      i.rerun();
    }, [i]),
    Es(hs(i.hide)),
    l
  );
}
function El({ alert: e, body: n, header: s, note: r, hasHtmlContent: a, disabled: o }) {
  const i = t.resolve("views");
  return xl({
    disabled: o,
    contentId: i.read((e) =>
      a
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, al.useMemo)(() => ({ body: n, header: s, note: r, alert: e }), [e, n, s, r]),
  });
}
var Rl = l(() => {
    (jn(),
      (al = /* @__PURE__ */ c(us(), 1)),
      Kn(),
      _s(),
      Bs(),
      (ol = /* @__PURE__ */ new WeakMap()),
      (il = 0),
      (ll = { await: "await", idle: "idle", display: "display" }));
  }),
  Tl = l(() => {
    jn();
  });
function Cl(e) {
  return () => {
    Be.sound(e);
  };
}
var kl,
  Pl,
  Sl,
  Il,
  Nl = l(() => {
    (Kn(), Ml());
  }),
  Ml = l(() => {
    (Nl(),
      (kl = {
        click: Cl("play"),
        "hot-key": Cl("play"),
        "mouse-enter": Cl("highlight"),
        increaseAmount: Cl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: Cl("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: Cl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: Cl("gui_hangar_progressbar_pointer_drag"),
        close: Cl("cancelcloseno"),
        "show-context-menu": Cl("tabb"),
        progressSimple: Cl("gui_hangar_progressbar_simple"),
        increaseDelta: Cl("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: Cl("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: Cl("gui_hangar_progressbar_delta_max"),
        pointerGrab: Cl("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: Cl("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function Al({ severity: e, overrides: t, silent: n = !1, children: s }) {
  const r = (0, Pl.useMemo)(() => ({ ...kl, ...t }), [t]),
    a = (0, Pl.useMemo)(
      () => ({
        play: function (t, s) {
          if (n) return;
          const a = r[t];
          if (!a) return (void 0 !== e && h(`There is no sound for event: ${t}`, e), void De(t));
          a(s);
        },
        settings: { plays: r, severity: e, silent: n },
      }),
      [r, e, n],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, Sl.jsx)(Il.Provider, { value: a, children: s });
}
function Dl() {
  const e = (0, Pl.useContext)(Il);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var jl,
  Ol,
  Bl,
  $l,
  Fl,
  Ul,
  Ll,
  zl,
  ql,
  Vl,
  Gl,
  Ql,
  Hl,
  Wl = l(() => {
    (_(),
      (Pl = /* @__PURE__ */ c(us())),
      Kn(),
      Ml(),
      (Sl = zs()),
      (Il = (0, Pl.createContext)(null)));
  }),
  Yl = l(() => {
    (Wl(), Nl(), Ml());
  }),
  Xl = l(() => {
    (jn(), /* @__PURE__ */ c(us(), 1), Yl(), Kn());
  }),
  Zl = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  Kl = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  Jl = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn());
  }),
  eu = l(() => {
    /* @__PURE__ */ (c(us(), 1), ms());
  }),
  tu = l(() => {
    /* @__PURE__ */ (c(us(), 1), Kn(), _s(), sl());
  }),
  nu = l(() => {
    xs();
  }),
  su = l(() => {
    /* @__PURE__ */ c(us(), 1);
  }),
  ru = l(() => {
    (cs(),
      ds(),
      ps(),
      ms(),
      fs(),
      ys(),
      vs(),
      ws(),
      _s(),
      xs(),
      $s(),
      Fs(),
      Us(),
      Gs(),
      Qs(),
      Hs(),
      Bs(),
      Ji(),
      el(),
      tl(),
      nl(),
      bs(),
      sl(),
      ul(),
      cl(),
      dl(),
      pl(),
      ml(),
      fl(),
      hl(),
      gl(),
      _l(),
      bl(),
      yl(),
      vl(),
      wl(),
      Rl(),
      Tl(),
      Xl(),
      Zl(),
      Kl(),
      Jl(),
      eu(),
      tu(),
      nu(),
      su());
  }),
  au = l(() => {
    ((jl = on()),
      Kn(),
      (Ol = { deep: !1, equals: Ot }),
      (Bl = { cloneItem: !0 }),
      ($l = { shallow: !1 }),
      (Fl = class {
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
        constructor(e, t = Bl) {
          this.options = t;
          const n = {},
            s = e.keys();
          for (let r = 0; r < s.length; r++) {
            const t = s[r];
            n[t] = jl.observable.box(this.takeItem(e, t), Ol);
          }
          ((this._keys = jl.observable.set(new Set(s))), (this._data = jl.observable.box(n, Ol)));
        }
        update(e, t) {
          const n = this._data.get();
          for (let s = 0; s < t.length; s++) {
            const r = t[s],
              a = this.takeItem(e, r);
            r in n
              ? null === a
                ? (delete n[r], this._keys.delete(r), this.set(n))
                : n[r].set(a)
              : null !== a && ((n[r] = jl.observable.box(a, Ol)), this._keys.add(r), this.set(n));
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
          for (const s of this.keys.values()) t.push(e(n[s].get(), s));
          return t;
        }
        reduce(e, t) {
          let n = t;
          const s = this._data.get();
          for (const r of this.keys.values()) n = e(n, s[r].get(), r);
          return n;
        }
        takeItem(e, t) {
          const n = e.get(t);
          return this.options.cloneItem ? Rt(n, $l) : n;
        }
        set = (0, jl.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, jl.untracked)(() => this._data.get());
        }
      }));
  }),
  ou = l(() => {
    ((Ul = /* @__PURE__ */ c(us(), 1)),
      Kn(),
      zs(),
      (Ll = (0, Ul.createContext)({ mode: "real" })),
      (zl = () => (0, Ul.useContext)(Ll)));
  });
function iu(e, t, n) {
  const s = [];
  e.events.subscribersNotified.on(
    (0, ql.action)(() => {
      for (const e of s) e();
      s.splice(0, s.length);
    }),
  );
  const r = (r, a, o = Ql) => {
      const i = ql.observable.box(r(n(a)), o);
      return ("real" === t && e.subscribe((e) => s.push(() => i.set(r(e))), a), i);
    },
    a = (r, a) => {
      const o = new Fl(n(r), a);
      return ("real" === t && e.subscribe((e, t) => s.push(() => o.update(e, t)), r), o);
    },
    o = (r, a) => {
      const o = ql.observable.box(n(r) ?? a, Ql);
      return ("real" === t && e.subscribe((e) => s.push(() => o.set(e)), r), o);
    };
  return {
    dict: a,
    dictRef: (e, t) => a(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => r(Rt, e),
    array: o,
    object: o,
    transform: r,
    primitives: (r, a) => {
      const o = n(a);
      if (Array.isArray(r)) {
        const n = r.reduce((e, t) => ((e[t] = ql.observable.box(o[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              s.push(() =>
                r.forEach((t) => {
                  n[t].set(e[t]);
                }),
              );
            }, a),
          n
        );
      }
      {
        const n = Object.entries(r),
          i = n.reduce((e, [t, n]) => ((e[n] = ql.observable.box(o[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              s.push(() =>
                n.forEach(([t, n]) => {
                  i[n].set(e[t]);
                }),
              );
            }, a),
          i
        );
      }
    },
  };
}
var lu,
  uu,
  cu,
  du,
  pu,
  mu,
  fu,
  hu,
  gu,
  _u,
  bu,
  yu,
  vu,
  wu,
  xu,
  Eu = l(() => {
    ((ql = on()),
      (Vl = /* @__PURE__ */ c(us(), 1)),
      Kn(),
      ru(),
      au(),
      ou(),
      (Gl = zs()),
      ou(),
      (Ql = { equals: Ot, deep: !1 }),
      (Hl =
        (e = "DataLayerProvider") =>
        (t, n, s) => {
          const r = (0, Vl.createContext)(null);
          function a(a) {
            const { mode: o, options: i, children: l, mocks: u } = a,
              c = zl(),
              d = o ?? c.mode,
              p = u ?? c.mocks,
              m = (0, Vl.useRef)([]),
              f = s?.useRequires?.(),
              h = hs((r, o, i) => {
                const l =
                    "real" !== r && i
                      ? (function (e, t) {
                          return {
                            subscribe: () => 0,
                            readSafeByPath: e,
                            readByPath: e,
                            createCallback: (n, s) => {
                              const r = e(_t(s, t));
                              return (...e) => {
                                r(n(...e));
                              };
                            },
                            createCallbackNoArgs: (n) => {
                              const s = e(_t(n, t));
                              return () => {
                                s();
                              };
                            },
                            dispose: () => {},
                            unsubscribe: () => {},
                            events: { subscribersNotified: new dt() },
                          };
                        })(i.getter, o)
                      : ht(o, { name: e }),
                  u = (e) => ("mocks" === r ? i?.getter(e, o) : l.readByPath(e)),
                  c = (e) => m.current.push(e),
                  d = "initial" in a && { initial: s?.initial?.(a.initial) },
                  p = t({
                    ...d,
                    mode: r,
                    readByPath: u,
                    requires: f,
                    externalModel: l,
                    observableModel: iu(l, r, u),
                    cleanup: c,
                  }),
                  h = { ...d, mode: r, model: p, externalModel: l, cleanup: c, requires: f },
                  g = "mocks" === r && i?.controls ? i.controls(h) : {};
                return {
                  model: p,
                  controls: { ...n?.(h), ...g },
                  externalModel: l,
                  mode: r,
                  rootId: o?.rootId ?? 0,
                };
              }),
              g = (0, Vl.useRef)(!1),
              [_, b] = (0, Vl.useState)(d);
            (0, Vl.useEffect)(() => {
              b(d);
            }, [d]);
            const [y, v] = (0, Vl.useState)(() => h(_, i, p));
            return (
              (0, Vl.useEffect)(() => {
                g.current ? v(h(_, i, p)) : (g.current = !0);
              }, [h, p, _, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, Vl.useEffect)(
                () => () => {
                  (y.externalModel.dispose(), m.current.forEach((e) => e()));
                },
                [y],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, Gl.jsx)(r.Provider, { value: y, children: l })
            );
          }
          return (
            (a.displayName = e),
            [
              a,
              function () {
                const e = (0, Vl.useContext)(r);
                if (!e) throw new Error(`hook useModel must be used within a ${a.displayName}.`);
                return e;
              },
              { Context: r },
            ]
          );
        }));
  }),
  Ru = l(() => {
    (Ki(), /* @__PURE__ */ c(us(), 1), zs());
  }),
  Tu = l(() => {
    Ru();
  }),
  Cu = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  ku = l(() => {
    ((lu = on()),
      (uu = Cu()),
      Kn(),
      (cu = {
        model: (e, t) => (0, uu.computedFn)(e, { equals: Ot, ...t }),
        primitive: uu.computedFn,
        shallow: (e, t) => (0, uu.computedFn)(e, { equals: lu.comparer.shallow, ...t }),
        structural: (e, t) => (0, uu.computedFn)(e, { equals: lu.comparer.structural, ...t }),
      }));
  }),
  Pu = l(() => {
    ((du = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (pu = (e) => (t) => {
        e.forEach((e) => du(e, t));
      }));
  }),
  Su = l(() => {
    ((mu = /* @__PURE__ */ c(us(), 1)),
      Kn(),
      Pu(),
      (fu = zs()),
      (0, mu.forwardRef)(function (e, t) {
        const n = (0, mu.useRef)(null);
        return (
          (0, mu.useEffect)(() => {
            const e = n.current;
            if (null !== e)
              return Ue.onHitTest((t) => {
                const n = e.getBoundingClientRect();
                return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, fu.jsx)("div", { ...e, ref: pu([t, n]) })
        );
      }));
  }),
  Iu = l(() => {
    ((hu = /* @__PURE__ */ c(us(), 1)),
      (gu = zs()),
      (_u = class {
        items = [];
        add(e) {
          return (this.items.push([e, {}]), this);
        }
        addWithProps(e, t) {
          return (this.items.push([e, t]), this);
        }
        render(e) {
          /* @__PURE__ */ /* @__PURE__ */
          return (0, gu.jsx)(gu.Fragment, {
            children: this.items.reduceRight(
              (e, [t, n], s) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, hu.createElement)(t, { ...n, key: s }, e),
              e,
            ),
          });
        }
      }));
  }),
  Nu = l(() => {
    (Eu(), ru(), Tu(), ku(), Su(), Vs(), Pu(), Iu());
  });
function Mu(e) {
  return {
    lang: e?.lang ?? bu?.lang,
    message: e?.message,
    abortEarly: e?.abortEarly ?? bu?.abortEarly,
    abortPipeEarly: e?.abortPipeEarly ?? bu?.abortPipeEarly,
  };
}
function Au(e) {
  return yu?.get(e);
}
function Du(e) {
  return vu?.get(e);
}
function ju(e, t) {
  return wu?.get(e)?.get(t);
}
function Ou(e) {
  const t = typeof e;
  return "string" === t
    ? `"${e}"`
    : "number" === t || "bigint" === t || "boolean" === t
      ? `${e}`
      : "object" === t || "function" === t
        ? ((e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null")
        : t;
}
function Bu(e, t, n, s, r) {
  const a = r && "input" in r ? r.input : n.value,
    o = r?.expected ?? e.expects ?? null,
    i = r?.received ?? /* @__PURE__ */ Ou(a),
    l = {
      kind: e.kind,
      type: e.type,
      input: a,
      expected: o,
      received: i,
      message: `Invalid ${t}: ${o ? `Expected ${o} but r` : "R"}eceived ${i}`,
      requirement: e.requirement,
      path: r?.path,
      issues: r?.issues,
      lang: s.lang,
      abortEarly: s.abortEarly,
      abortPipeEarly: s.abortPipeEarly,
    },
    u = "schema" === e.kind,
    c =
      r?.message ??
      e.message ??
      /* @__PURE__ */ ju(e.reference, l.lang) ??
      (u ? /* @__PURE__ */ Du(l.lang) : null) ??
      s.message ??
      /* @__PURE__ */ Au(l.lang);
  (void 0 !== c && (l.message = "function" == typeof c ? c(l) : c),
    u && (n.typed = !1),
    n.issues ? n.issues.push(l) : (n.issues = [l]));
}
function $u(e) {
  return {
    version: 1,
    vendor: "valibot",
    validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ Mu()),
  };
}
function Fu(e, t) {
  const n = [...new Set(e)];
  return n.length > 1 ? `(${n.join(` ${t} `)})` : (n[0] ?? "never");
}
function Uu(e, t, n) {
  return "function" == typeof e.fallback ? e.fallback(t, n) : e.fallback;
}
function Lu(e, t, n) {
  return "function" == typeof e.default ? e.default(t, n) : e.default;
}
function zu(e, t) {
  return {
    kind: "schema",
    type: "array",
    reference: zu,
    expects: "Array",
    async: !1,
    item: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      const n = e.value;
      if (Array.isArray(n)) {
        ((e.typed = !0), (e.value = []));
        for (let s = 0; s < n.length; s++) {
          const r = n[s],
            a = this.item["~run"]({ value: r }, t);
          if (a.issues) {
            const o = { type: "array", origin: "value", input: n, key: s, value: r };
            for (const t of a.issues)
              (t.path ? t.path.unshift(o) : (t.path = [o]), e.issues?.push(t));
            if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
              e.typed = !1;
              break;
            }
          }
          (a.typed || (e.typed = !1), e.value.push(a.value));
        }
      } else Bu(this, "type", e, t);
      return e;
    },
  };
}
function qu(e) {
  return {
    kind: "schema",
    type: "boolean",
    reference: qu,
    expects: "boolean",
    async: !1,
    message: e,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return ("boolean" == typeof e.value ? (e.typed = !0) : Bu(this, "type", e, t), e);
    },
  };
}
function Vu(e, t) {
  return {
    kind: "schema",
    type: "custom",
    reference: Vu,
    expects: "unknown",
    async: !1,
    check: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return (this.check(e.value) ? (e.typed = !0) : Bu(this, "type", e, t), e);
    },
  };
}
function Gu(e, t) {
  const n = [];
  for (const s in e)
    ("" + +s === s && "string" == typeof e[s] && Object.is(e[e[s]], +s)) || n.push(e[s]);
  return {
    kind: "schema",
    type: "enum",
    reference: Gu,
    expects: /* @__PURE__ */ Fu(n.map(Ou), "|"),
    async: !1,
    enum: e,
    options: n,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return (this.options.includes(e.value) ? (e.typed = !0) : Bu(this, "type", e, t), e);
    },
  };
}
function Qu(e) {
  return {
    kind: "schema",
    type: "lazy",
    reference: Qu,
    expects: "unknown",
    async: !1,
    getter: e,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return this.getter(e.value)["~run"](e, t);
    },
  };
}
function Hu(e, t) {
  return {
    kind: "schema",
    type: "literal",
    reference: Hu,
    expects: /* @__PURE__ */ Ou(e),
    async: !1,
    literal: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return (e.value === this.literal ? (e.typed = !0) : Bu(this, "type", e, t), e);
    },
  };
}
function Wu(e) {
  return {
    kind: "schema",
    type: "number",
    reference: Wu,
    expects: "number",
    async: !1,
    message: e,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return (
        "number" != typeof e.value || isNaN(e.value) ? Bu(this, "type", e, t) : (e.typed = !0),
        e
      );
    },
  };
}
function Yu(e, t) {
  return {
    kind: "schema",
    type: "object",
    reference: Yu,
    expects: "Object",
    async: !1,
    entries: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      const n = e.value;
      if (n && "object" == typeof n) {
        ((e.typed = !0), (e.value = {}));
        for (const s in this.entries) {
          const r = this.entries[s];
          if (
            s in n ||
            (("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
              void 0 !== r.default)
          ) {
            const a = s in n ? n[s] : /* @__PURE__ */ Lu(r),
              o = r["~run"]({ value: a }, t);
            if (o.issues) {
              const r = { type: "object", origin: "value", input: n, key: s, value: a };
              for (const t of o.issues)
                (t.path ? t.path.unshift(r) : (t.path = [r]), e.issues?.push(t));
              if ((e.issues || (e.issues = o.issues), t.abortEarly)) {
                e.typed = !1;
                break;
              }
            }
            (o.typed || (e.typed = !1), (e.value[s] = o.value));
          } else if (void 0 !== r.fallback) e.value[s] = /* @__PURE__ */ Uu(r);
          else if (
            "exact_optional" !== r.type &&
            "optional" !== r.type &&
            "nullish" !== r.type &&
            (Bu(this, "key", e, t, {
              input: void 0,
              expected: `"${s}"`,
              path: [{ type: "object", origin: "key", input: n, key: s, value: n[s] }],
            }),
            t.abortEarly)
          )
            break;
        }
      } else Bu(this, "type", e, t);
      return e;
    },
  };
}
function Xu(e, t) {
  return {
    kind: "schema",
    type: "optional",
    reference: Xu,
    expects: `(${e.expects} | undefined)`,
    async: !1,
    wrapped: e,
    default: t,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return void 0 === e.value &&
        (void 0 !== this.default && (e.value = /* @__PURE__ */ Lu(this, e, t)), void 0 === e.value)
        ? ((e.typed = !0), e)
        : this.wrapped["~run"](e, t);
    },
  };
}
function Zu(e) {
  return {
    kind: "schema",
    type: "string",
    reference: Zu,
    expects: "string",
    async: !1,
    message: e,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      return ("string" == typeof e.value ? (e.typed = !0) : Bu(this, "type", e, t), e);
    },
  };
}
function Ku(e) {
  let t;
  if (e) for (const n of e) t ? t.push(...n.issues) : (t = n.issues);
  return t;
}
function Ju(e, t) {
  return {
    kind: "schema",
    type: "union",
    reference: Ju,
    expects: /* @__PURE__ */ Fu(
      e.map((e) => e.expects),
      "|",
    ),
    async: !1,
    options: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return $u(this);
    },
    "~run"(e, t) {
      let n, s, r;
      for (const a of this.options) {
        const o = a["~run"]({ value: e.value }, t);
        if (o.typed) {
          if (!o.issues) {
            n = o;
            break;
          }
          s ? s.push(o) : (s = [o]);
        } else r ? r.push(o) : (r = [o]);
      }
      if (n) return n;
      if (s) {
        if (1 === s.length) return s[0];
        (Bu(this, "type", e, t, { issues: /* @__PURE__ */ Ku(s) }), (e.typed = !0));
      } else {
        if (1 === r?.length) return r[0];
        Bu(this, "type", e, t, { issues: /* @__PURE__ */ Ku(r) });
      }
      return e;
    },
  };
}
var ec,
  tc,
  nc = l(() => {
    xu = class extends Error {
      constructor(e) {
        (super(e[0].message), (this.name = "ValiError"), (this.issues = e));
      }
    };
  }),
  sc = l(() => {
    nc();
  });
function rc({ model: e, indexer: t, resolveIcon: n, commonIcon: s, guiDisabled: r }) {
  if ("items" in e)
    return {
      type: "items",
      separate:
        ((a = e.conditionType),
        "or" === a || "and" === a ? a : (console.warn(`Unexpected conditionType: ${a}`), "none")),
      groups: tn(e.items, (e) =>
        rc({ model: e, indexer: t, resolveIcon: n, commonIcon: s, guiDisabled: r }),
      ),
    };
  var a;
  const o = {
    type: "item",
    index: t.next(),
    condition: {
      icon: n?.(s ?? e.iconKey),
      title: r ? tc : e.titleData,
      description: e.descrData,
      completed: e.current >= e.total,
      conditionType: e.conditionType,
    },
  };
  return (
    e.total > 0 &&
      (o.condition.progression = { current: e.current, total: e.total, earned: e.earned }),
    o
  );
}
var ac,
  oc,
  ic,
  lc,
  uc,
  cc,
  dc = l(() => {
    (Kn(),
      (ec = class {
        index = 0;
        next() {
          return this.index++;
        }
      }),
      (tc = ""));
  }),
  pc = l(() => {
    dc();
  }),
  mc = l(() => {
    (is(),
      sc(),
      (ac = Yu({
        index: Wu(),
        name: Zu(),
        value: Zu(),
        isCompensation: qu(),
        tooltipId: Zu(),
        tooltipContentId: Zu(),
        label: Zu(),
        probability: Wu(),
        item: Xu(Zu()),
        icon: Xu(Zu()),
        iconBig: Xu(Zu()),
        iconSmall: Xu(Zu()),
      })),
      (oc = Yu({ conditionType: Zu() })),
      (ic = Yu({
        ...oc.entries,
        titleData: Zu(),
        descrData: Zu(),
        iconKey: Zu(),
        current: Wu(),
        total: Wu(),
        earned: Wu(),
        progressType: Zu(),
        sortKey: Zu(),
      })),
      (lc = Yu({ ...oc.entries, items: zu(Ju([ic, Qu(() => lc)])) })),
      (uc = Yu({
        id: Zu(),
        groupId: Zu(),
        type: Wu(),
        title: Zu(),
        description: Zu(),
        decoration: Wu(),
        status: Gu(es),
      })),
      (cc = Yu({
        ...uc.entries,
        bonuses: zu(ac),
        preBattleCondition: lc,
        bonusCondition: lc,
        postBattleCondition: lc,
      })));
  });
var fc,
  hc,
  gc,
  _c,
  bc,
  yc,
  vc,
  wc,
  xc,
  Ec,
  Rc,
  Tc,
  Cc = l(() => {}),
  kc = l(() => {
    ((fc = /* @__PURE__ */ c(us())),
      Cc(),
      sc(),
      (hc = Yu({
        animated: Xu(qu()),
        completed: Xu(qu()),
        component: Vu((e) =>
          (function (e) {
            return (
              ("function" == typeof e && !e.prototype?.isReactComponent) ||
              (function (e) {
                return "object" == typeof e && null !== e && "symbol" == typeof e.$$typeof;
              })(e)
            );
          })(e),
        ),
        categoryOrder: Wu(),
        notifications: Xu(zu(Yu({ id: Zu(), item: Vu((e) => (0, fc.isValidElement)(e)) }))),
      })),
      (gc = Yu({ status: Hu("loaded"), result: hc })),
      (_c = Yu({ status: Hu("loading") })),
      Ju([gc, _c]));
  }),
  Pc = l(() => {
    (mc(), kc());
  });
function Sc(e, t) {
  const n = t === ts.PREMIUM,
    s = n ? "gold" : "silver";
  return {
    default: { path: bc.readOrEmpty(`userMissions.missionIcons.c_32.${e}_${s}`), isGold: n },
    large: { path: bc.readOrEmpty(`userMissions.missionIcons.c_80.${e}_${s}`), isGold: n },
  };
}
function Ic(e) {
  return e.status === es.Done ? xc[e.level] * Ec : xc[e.level];
}
function Nc(e) {
  return (function (e, t) {
    return tn(e, jt).sort(t);
  })(e, (e, t) => Ic(t) - Ic(e));
}
var Mc,
  Ac,
  Dc,
  jc,
  Oc = l(() => {
    (jn(),
      is(),
      ls(),
      Nu(),
      sc(),
      Kn(),
      pc(),
      Pc(),
      (bc = t.resolve("images")),
      (yc = t.resolve("aliases").read((e) => e.battle_results.progression.DailyMissions("resId"))),
      (vc = { rootId: yc }),
      (wc = Yu({ ...cc.entries, icon: Zu(), navigationEnabled: qu(), level: Gu(ts) })),
      (xc = {
        [ts.EASY]: 1,
        [ts.MEDIUM]: 10,
        [ts.HARD]: 20,
        [ts.BONUS]: 30,
        [ts.PREMIUM]: 40,
        [ts.EPIC]: 50,
      }),
      (Ec = 1e3),
      ([Rc, Tc] = Hl("DailyQuestsProgressModelProvider")(
        ({ observableModel: e }) => {
          const t = { dailyQuests: e.arrayClone("dailyQuests") };
          return {
            quests: cu.structural(() =>
              tn(Nc(t.dailyQuests.get()), (e) => {
                const t = (function (e, t, n) {
                    const s = e["~run"]({ value: t }, /* @__PURE__ */ Mu(n));
                    if (s.issues) throw new xu(s.issues);
                    return s.value;
                  })(wc, e),
                  n = new ec(),
                  s = t.status === es.Done,
                  r =
                    t.postBattleCondition.items.length + t.bonusCondition.items.length <= 1
                      ? t.icon
                      : void 0;
                return {
                  questId: t.id,
                  completed: s,
                  bonuses: t.bonuses,
                  rewardsTooltipResId: vc.rootId,
                  questType: t.level,
                  value: {
                    type: "items",
                    separate: "union",
                    groups: sn([
                      t.postBattleCondition.items.length > 0 &&
                        rc({
                          indexer: n,
                          commonIcon: r,
                          model: t.postBattleCondition,
                          resolveIcon: (e) => Sc(e, t.level),
                        }),
                      t.bonusCondition.items.length > 0 &&
                        rc({
                          indexer: n,
                          commonIcon: r,
                          model: t.bonusCondition,
                          resolveIcon: (e) => Sc(e, t.level),
                        }),
                    ]),
                  },
                };
              }),
            ),
          };
        },
        ({ externalModel: e }) => ({ navigate: e.createCallbackNoArgs("onNavigate") }),
      )));
  }),
  Bc = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  }),
  $c = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  });
function Fc(e) {
  const n = e;
  return (0, Mc.forwardRef)(function (e, s) {
    const r = e,
      a = (0, Ac.useAdaptive)(r, r.adaptive),
      { path: o, ...i } = a,
      l = a.images ?? t.resolve("images"),
      u = { ...i, ref: s };
    {
      const e = o ? l.readOr(o, jc, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Dc.jsx)(n, { ...u, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Dc.jsx)(n, { ...u, unknown: !0 });
    }
  });
}
var Uc,
  Lc,
  zc,
  qc,
  Vc,
  Gc,
  Qc = l(() => {
    (jn(), (Mc = /* @__PURE__ */ c(us(), 1)), (Ac = $c()), (Dc = zs()), (jc = () => {}));
  }),
  Hc = l(() => {
    ((Uc = /* @__PURE__ */ c(us(), 1)),
      Qc(),
      (Lc = zs()),
      (zc = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, Uc.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: n,
            fit: s,
            position: r,
            width: a,
            src: o,
            height: i,
            unselectable: l,
            unknownStyle: u = zc,
            ...c
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, Lc.jsx)("div", {
            ...c,
            ref: t,
            style: { width: e.width, height: e.height, ...u, ...e.style },
          });
        }
        const {
          repeat: n,
          fit: s,
          position: r,
          width: a,
          height: o,
          unknownStyle: i,
          unselectable: l,
          ...u
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, Lc.jsx)("div", {
          ...u,
          ref: t,
          style: {
            backgroundImage: `url(${e.src})`,
            backgroundRepeat: n ?? "no-repeat",
            backgroundSize: s ?? "contain",
            backgroundPosition: r ?? "center center",
            width: "number" == typeof a ? `${a}rem` : a,
            height: "number" == typeof o ? `${o}rem` : o,
            ...u.style,
          },
        });
      }),
      (qc = Fc(
        (0, Uc.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: n,
              fit: s,
              position: r,
              width: a,
              src: o,
              height: i,
              unselectable: l,
              unknown: u,
              unknownStyle: c = zc,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, Lc.jsx)("div", {
              ...d,
              ref: t,
              style: { width: e.width, height: e.height, ...c, ...e.style },
            });
          }
          const {
            repeat: n,
            fit: s,
            position: r,
            width: a,
            height: o,
            unknownStyle: i,
            unknown: l,
            unselectable: u,
            ...c
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, Lc.jsx)("div", {
            ...c,
            ref: t,
            style: {
              backgroundImage: `url(${e.src})`,
              backgroundRepeat: n ?? "no-repeat",
              backgroundSize: s ?? "contain",
              backgroundPosition: r ?? "center center",
              width: "number" == typeof a ? `${a}rem` : a,
              height: "number" == typeof o ? `${o}rem` : o,
              ...c.style,
            },
          });
        }),
      )),
      Fc(
        (0, Uc.forwardRef)(function (e, t) {
          const {
            width: n,
            height: s,
            src: r,
            unselectable: a,
            unknown: o,
            unknownStyle: i = zc,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, Lc.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, Lc.jsx)("img", {
                ...l,
                ref: t,
                src: r,
                width: n,
                height: s,
              });
        }),
      ));
  }),
  Wc = l(() => {
    Vc = { base: "Divider_80a19f4b" };
  });
function Yc({ classNames: e }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Gc.jsx)("div", {
    className: se(Vc.base, e?.base),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, Gc.jsx)(qc, {
      className: e?.image,
      width: "100%",
      height: "100%",
      path: "post_battle.row_divider",
      fit: "cover",
    }),
  });
}
var Xc,
  Zc,
  Kc,
  Jc,
  ed,
  td,
  nd,
  sd,
  rd,
  ad = l(() => {
    (Hc(), Kn(), Wc(), (Gc = zs()));
  }),
  od = l(() => {
    Xc = { base: "TruncateText_dcb41d92" };
  }),
  id = l(() => {
    ((Zc = /* @__PURE__ */ c(us(), 1)),
      Kn(),
      Pu(),
      ru(),
      od(),
      (Kc = zs()),
      (Jc = (0, Zc.forwardRef)(function (
        {
          text: e,
          tooltipParams: t,
          className: n,
          onMouseEnter: s,
          onMouseLeave: r,
          onClick: a,
          ...o
        },
        i,
      ) {
        const l = El({ header: t?.header, body: t?.body || e }),
          u = (0, Zc.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, Kc.jsx)("div", {
          ...o,
          ref: pu([i, u]),
          className: se(Xc.base, n),
          onMouseEnter: function (e) {
            (s?.(e),
              u.current &&
                u.current.scrollWidth - Math.ceil(u.current.getBoundingClientRect().width) > 0 &&
                l.onMouseEnter(e));
          },
          onMouseLeave: function (e) {
            (r?.(e), l.onMouseLeave());
          },
          onClick: function (e) {
            (a?.(e), l.onClick());
          },
          children: e,
        });
      })));
  }),
  ld = l(() => {
    id();
  }),
  ud = l(() => {
    (ae(),
      (ed = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (td = se),
      (nd = (e, t) => (n) => {
        var s;
        if (null == (null == t ? void 0 : t.variants))
          return td(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
        const { variants: r, defaultVariants: a } = t,
          o = Object.keys(r).map((e) => {
            const t = null == n ? void 0 : n[e],
              s = null == a ? void 0 : a[e];
            if (null === t) return null;
            const o = ed(t) || ed(s);
            return r[e][o];
          }),
          i =
            n &&
            Object.entries(n).reduce((e, t) => {
              let [n, s] = t;
              return (void 0 === s || (e[n] = s), e);
            }, {});
        return td(
          e,
          o,
          null == t || null === (s = t.compoundVariants) || void 0 === s
            ? void 0
            : s.reduce((e, t) => {
                let { class: n, className: s, ...r } = t;
                return Object.entries(r).every((e) => {
                  let [t, n] = e;
                  return Array.isArray(n) ? n.includes({ ...a, ...i }[t]) : { ...a, ...i }[t] === n;
                })
                  ? [...e, n, s]
                  : e;
              }, []),
          null == n ? void 0 : n.class,
          null == n ? void 0 : n.className,
        );
      }));
  });
function cd(e, t, n) {
  const s = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    r = s ? Object.keys(s) : [];
  if ("object" == typeof t) {
    const n = t,
      s = nd(n.className, n.cva),
      a = n.element,
      o = (0, sd.forwardRef)(function (e, t) {
        return (0, sd.createElement)(a, {
          ...("function" == typeof a ? e : dd(r, e)),
          ref: t,
          className: s(e),
        });
      });
    return ((o.displayName = e), n.cva && (o.cva = n.cva), o);
  }
  const a = nd(t, n),
    o = (0, sd.forwardRef)(function (t, n) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, rd.jsx)("div", { "data-name": e, ...dd(r, t), ref: n, className: a(t) });
    });
  return ((o.displayName = e), n && (o.cva = n), o);
}
function dd(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const s of e) delete n[s];
  return n;
}
var pd,
  md,
  fd,
  hd,
  gd,
  _d,
  bd,
  yd,
  vd,
  wd,
  xd,
  Ed,
  Rd,
  Td,
  Cd,
  kd,
  Pd,
  Sd,
  Id,
  Nd,
  Md,
  Ad,
  Dd,
  jd,
  Od,
  Bd,
  $d,
  Fd,
  Ud,
  Ld,
  zd,
  qd,
  Vd = l(() => {
    (ud(), (sd = /* @__PURE__ */ c(us(), 1)), (rd = zs()));
  }),
  Gd = l(() => {
    ((pd = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (md = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  Qd = l(() => {
    fd = { base: "HeadlessButton_df8536fc" };
  }),
  Hd = l(() => {
    ((hd = /* @__PURE__ */ c(us())),
      Vd(),
      Yl(),
      Qd(),
      (gd = zs()),
      (_d = cd("Button", { element: "button", className: fd.base })),
      (bd = (0, hd.forwardRef)(function (
        {
          children: e,
          onClick: t,
          onMouseEnter: n,
          soundTarget: s,
          disabled: r = !1,
          silent: a = !1,
          ...o
        },
        i,
      ) {
        const l = Dl(); /* @__PURE__ */ /* @__PURE__ */
        return (0, gd.jsx)(_d, {
          ...o,
          ref: i,
          onMouseEnter: function (e) {
            (r || a || l.play("mouse-enter", { target: s || "Button", original: e }), n?.(e));
          },
          onClick: function (e) {
            r || (a || l.play("click", { target: s || "Button", original: e }), t?.(e));
          },
          children: e,
        });
      })));
  }),
  Wd = l(() => {
    yd = {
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
    };
  }),
  Yd = l(() => {
    ((vd = /* @__PURE__ */ c(us())),
      Kn(),
      Gd(),
      Hd(),
      Wd(),
      (wd = zs()),
      (xd = (0, vd.forwardRef)(function (
        {
          children: e,
          size: t = md.large,
          theme: n = pd.primary,
          disabled: s = !1,
          silent: r = !1,
          autoAlignContent: a = !0,
          classNames: o,
          className: i,
          ...l
        },
        u,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, wd.jsxs)(bd, {
          ...l,
          ref: u,
          silent: r,
          disabled: s,
          className: se(
            yd.base,
            yd[`base__size-${t}`],
            yd[`base__theme-${n}`],
            s ? yd.base__disabled : yd.base__enabled,
            i,
            o?.base,
          ),
          onClick: function (e) {
            s || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, wd.jsx)("div", { className: se(yd.background, o?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, wd.jsx)("div", { className: se(yd.border, o?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, wd.jsx)("div", { className: se(yd.overlay, o?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, wd.jsx)("div", {
              className: se(yd.content, a && yd.content__fontAligned, o?.content),
              children: e,
            }),
          ],
        });
      })),
      (xd.themes = pd),
      (xd.sizes = md));
  }),
  Xd = l(() => {
    Yd();
  }),
  Zd = l(() => {
    Ed = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  Kd = l(() => {
    ((Rd = /* @__PURE__ */ c(us())),
      Nu(),
      Hc(),
      Xd(),
      Kn(),
      Zd(),
      (Td = zs()),
      (Cd = (0, Rd.forwardRef)(function (
        { className: e, theme: t = xd.themes.secondary, tooltipParams: n, ...s },
        r,
      ) {
        const a = El({
          alert: n?.alert,
          header: n?.header,
          body: n?.body,
          note: n?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Td.jsx)(xd, {
          ...s,
          ref: r,
          onClick: (e) => {
            (s.onClick(e), n && a.onClick());
          },
          onMouseEnter: (e) => {
            (s.onMouseEnter?.(e), n && a.onMouseEnter(e));
          },
          onMouseLeave: (e) => {
            (s.onMouseLeave?.(e), n && a.onMouseLeave());
          },
          autoAlignContent: !1,
          theme: t,
          className: se(Ed.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Td.jsx)(qc, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: Ed.icon,
          }),
        });
      })));
  }),
  Jd = l(() => {
    kd = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  ep = l(() => {
    ((Pd = /* @__PURE__ */ c(us())),
      Vd(),
      Kn(),
      Jd(),
      (Sd = zs()),
      (Id = cd("CardHeader", kd.base)),
      (Nd = (0, Pd.forwardRef)(function ({ classNames: e, className: t, ...n }, s) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Sd.jsxs)(Id, {
          ...n,
          className: se(e?.base, t),
          ref: s,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, Sd.jsx)("div", { className: se(kd.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Sd.jsx)("div", { className: se(kd.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Sd.jsx)("div", { className: se(kd.border, e?.border) }),
            n.children,
          ],
        });
      })));
  }),
  tp = l(() => {
    Md = { base: "Title_e5ecf295" };
  }),
  np = l(() => {
    ((Ad = /* @__PURE__ */ c(us())),
      Vd(),
      tp(),
      (Dd = zs()),
      (jd = cd("CardTitle", Md.base)),
      (Od = (0, Ad.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Dd.jsx)(jd, { ...e, ref: t, children: e.children });
      })));
  }),
  sp = l(() => {
    Bd = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  rp = l(() => {
    (($d = /* @__PURE__ */ c(us())),
      Vd(),
      Kd(),
      ep(),
      np(),
      sp(),
      (Fd = zs()),
      (Ud = cd("Card", Bd.base)),
      (Ld = cd("CardContent", Bd.content)),
      ((zd = (0, $d.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Fd.jsx)(Ud, { ...e, ref: t, children: e.children });
      })).Header = Nd),
      (zd.Content = Ld),
      (zd.Action = Cd),
      (zd.Title = Od));
  });
function ap(e, t) {
  const n = [],
    s = [];
  let r = "",
    a = !1,
    o = "",
    i = 0;
  for (let l = 0; l < e.length; l++) {
    const u = e[l];
    if (u === t.start[0] && e.slice(l, l + t.start.length) === t.start)
      (r &&
        (s.length > 0
          ? s[s.length - 1].node.children.push({ type: qd.Text, value: r })
          : n.push({ type: qd.Text, value: r }),
        (r = "")),
        (a = !0),
        (l += t.start.length - 1));
    else if (u === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
      ((a = !1), (l += t.end.length - 1));
      const e = o.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          r = { type: qd.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
        (s.length > 0 ? s[s.length - 1].node.children.push(r) : n.push(r),
          s.push({ node: r, startIndex: n.length }));
      } else if ("/" === e) s.length > 0 && s.pop();
      else {
        const t = { type: qd.Var, instanceId: ++i, name: e };
        s.length > 0 ? s[s.length - 1].node.children.push(t) : n.push(t);
      }
      o = "";
    } else a ? (o += u) : (r += u);
  }
  return (
    r &&
      (s.length
        ? s[s.length - 1].node.children.push({ type: qd.Text, value: r })
        : n.push({ type: qd.Text, value: r })),
    n
  );
}
var op,
  ip,
  lp,
  up,
  cp,
  dp,
  pp,
  mp,
  fp = l(() => {
    qd = { Text: 1, Tag: 2, Var: 3 };
  }),
  hp = l(() => {
    op = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function gp() {
  return ++cp;
}
function _p(e) {
  const n = t.resolve("langCode");
  return (function (e, t, n) {
    return En.has(t)
      ? e.map(n)
      : e.map((e, t, s) => (t === s.length - 1 ? n(e, t, s) : n(`${e} `, t, s)));
  })(
    (function (e, t) {
      return (xn[t] ?? Wn)(e);
    })(e, n),
    n,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, lp.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function bp(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const s = e[n],
            r = e[n + 1];
          if ("string" != typeof r || !dp.test(r)) {
            t.push(bp(s));
            continue;
          }
          const a = _p(r.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, lp.jsxs)(
              ip.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, lp.jsxs)("span", {
                    className: op.nowrap,
                    children: [bp(s), r[0]],
                  }),
                  a,
                ],
              },
              gp(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, lp.jsx)(ip.Fragment, { children: _p(e) }, gp())
      : e;
}
function yp(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, lp.jsx)(
    "span",
    {
      style: t.reduce((n, s) => {
        if (Array.isArray(s)) {
          const [e, t] = s;
          return ((n[e] = t), n);
        }
        return (console.warn(`Invalid argument ${s} in ${e}: ${t}`), n);
      }, {}),
      children: e,
    },
    gp(),
  );
}
function vp(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, lp.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    gp(),
  );
}
function wp(e, t) {
  const n = gp();
  return up.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, lp.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        n,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, lp.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        n,
      );
}
function xp(e, t, n, s) {
  const r = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...r] = n.slice(1, -1).split(" ");
        return t ? xp(e, t, r, s) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    a = s[t];
  return a ? a(e, ...r) : (console.error(`Function ${t} is not registered`), e);
}
function Ep(e, t, n) {
  return e.reduce((e, t) => {
    const [s, ...r] = (function (e) {
      const t = [];
      let n = "",
        s = !1,
        r = !1,
        a = "";
      for (let o = 0; o < e.length; o++) {
        const i = e[o];
        ("'" !== i && '"' !== i) || r || s
          ? i === a && r
            ? ((r = !1), (n += i))
            : "(" !== i || r
              ? ")" === i && s && !r
                ? ((s = !1), (n += i))
                : " " !== i || s || r
                  ? (n += i)
                  : n && (t.push(n), (n = ""))
              : ((s = !0), (n += i))
          : ((r = !0), (a = i), (n += i));
      }
      return (n && t.push(n), t);
    })(t.trim());
    return s ? xp(e, s, r, n) : e;
  }, t);
}
function Rp(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function Tp(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let s = n + 1;
      for (; s < e.length && !Rp(e[s]);) s++;
      const r = e.slice(n + 1, s),
        a = t[r];
      if (a) return Tp(e.replace(`$${r}`, String(a)), t);
    }
  return e;
}
function Cp(e, t) {
  const n = [];
  for (let s = 0; s < e.length; s++) n[s] = Tp(e[s], t);
  return n;
}
function kp(e, t, n = {}, s = !0) {
  s && (cp = 0);
  const r = [];
  function a(e) {
    if (mp.includes(typeof e)) {
      const t = r.at(-1);
      if ("string" == typeof t) return void (r[r.length - 1] = t + e);
    }
    r.push(e);
  }
  for (const o of e)
    if (o.type === qd.Text) a(o.value);
    else if (o.type === qd.Var)
      null === n[o.name] || mp.includes(typeof n[o.name])
        ? a(n[o.name] ?? `{{${o.name}}}`)
        : r.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, lp.jsx)(
              ip.Fragment,
              { children: n[o.name] },
              `var-${o.name}-${o.instanceId}`,
            ),
          );
    else if (o.type === qd.Tag) {
      const e = kp(o.children, t, n, !1),
        s = Ep(Cp(o.attrs, n), e, t);
      r.push(s);
    }
  return r;
}
var Pp = l(() => {
  (jn(),
    (ip = /* @__PURE__ */ c(us(), 1)),
    Kn(),
    fp(),
    hp(),
    (lp = zs()),
    (up = new Set(op.COLORS?.split(", ") ?? [])),
    (cp = 0),
    (dp =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (pp = {
      class: vp,
      colorLegacy: wp,
      bold: (e) => ["fontWeight", "bold"],
      split: bp,
      style: yp,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (mp = ["number", "string", "undefined"]));
});
function Sp(e) {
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
function Ip(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function Np(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function Mp(e) {
  return (function (e, t, n, s, r, a, o, i, l) {
    switch (arguments.length) {
      case 1:
        return e;
      case 2:
        return t(e);
      case 3:
        return n(t(e));
      case 4:
        return s(n(t(e)));
      case 5:
        return r(s(n(t(e))));
      case 6:
        return a(r(s(n(t(e)))));
      case 7:
        return o(a(r(s(n(t(e))))));
      case 8:
        return i(o(a(r(s(n(t(e)))))));
      case 9:
        return l(i(o(a(r(s(n(t(e))))))));
      default: {
        let e = arguments[0];
        for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
        return e;
      }
    }
  })(e, Np, Sp, Ip);
}
var Ap,
  Dp,
  jp,
  Op,
  Bp = l(() => {
    Kn();
  });
function $p({ path: e, ...n }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Dp.jsx)(Op, { text: t.resolve("strings").readOrEmpty(e), ...n });
}
var Fp,
  Up,
  Lp,
  zp,
  qp,
  Vp,
  Gp = l(() => {
    (jn(),
      (Ap = /* @__PURE__ */ c(us(), 1)),
      Kn(),
      fp(),
      Pp(),
      Bp(),
      hp(),
      (Dp = zs()),
      (jp = { start: "{{", end: "}}" }),
      (Op = (0, Ap.memo)(function (e) {
        const {
            brackets: t = jp,
            text: n,
            params: s,
            upgradeLegacy: r,
            fullSize: a,
            inline: o,
            formatters: i,
            split: l,
            ...u
          } = e,
          c = (0, Ap.useMemo)(
            () => (e.upgradeLegacy ? Mp(e.text) : e.text),
            [e.text, e.upgradeLegacy],
          ),
          d = (0, Ap.useMemo)(
            () => (e.formatters ? { ...pp, ...e.formatters } : pp),
            [e.formatters],
          ),
          p = (0, Ap.useMemo)(() => ap(l ? `{{@ split}}${c}{{/}}` : c, t), [t, c, l]),
          m = (0, Ap.useMemo)(() => kp(p, d, e.params), [p, d, e.params]),
          f = se(op.base, a && op.base__fullSize, u.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, Dp.jsx)("p", {
              ...u,
              className: f,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: m,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, Dp.jsx)("span", {
              ...u,
              className: f,
              children: m,
            });
      })));
  }),
  Qp = l(() => {
    Fp = { base: "AnimatedValue_d9f4b2f0", animatedValue: "AnimatedValue_animatedValue_4c490d83" };
  });
function Hp(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Wp({ value: e, transition: t, children: n, className: s, classNames: r }) {
  const a = (0, Up.useMemo)(Jn, []),
    o = ki(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: Vp,
        config: { easing: zp, duration: qp },
        onStart: () => {
          const { enterElements: e, leftElements: t } = Hp(a);
          (e.forEach((e) => {
            e instanceof HTMLElement && ((e.style.width = "auto"), (e.style.position = "relative"));
          }),
            t.forEach((e) => {
              e instanceof HTMLElement && (e.style.position = "absolute");
            }));
        },
        ...t?.enter,
      }),
      leave: () => ({
        top: 0,
        left: 0,
        opacity: 0,
        y: "5rem",
        config: { easing: zp, duration: qp },
        onStart: () => {
          let e = 0;
          const { enterElements: t, leftElements: n } = Hp(a);
          (n.forEach((t) => {
            t instanceof HTMLElement &&
              ((e = Math.max(e, t.offsetWidth)), (t.style.position = "relative"));
          }),
            t.forEach((t) => {
              t instanceof HTMLElement &&
                ((t.style.width = `${e}px`), (t.style.position = "absolute"));
            }));
        },
        ...t?.leave,
      }),
    }); /* @__PURE__ */ /* @__PURE__ */
  return (0, Lp.jsx)("div", {
    className: se(Fp.base, s),
    children: o((t, s) => {
      const o =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, Lp.jsx)(Gi.div, {
        className: se(
          Fp.animatedValue,
          `js-animated-value-${a}-${e === s ? "enter" : "leave"}`,
          r?.animatedValue,
        ),
        style: { ...t, position: o ? "absolute" : "relative" },
        children: n(s),
      });
    }),
  });
}
var Yp,
  Xp,
  Zp,
  Kp,
  Jp = l(() => {
    (Ki(),
      (Up = /* @__PURE__ */ c(us())),
      Kn(),
      os(),
      Qp(),
      (Lp = zs()),
      (zp = re.cubicBezier(0.33, 0, 0.25, 1)),
      (qp = 330),
      (Vp = 330));
  }),
  em = l(() => {
    Yp = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function tm({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function nm({ current: e, total: t, withLabel: n, withoutLimit: s, className: r, classNames: a }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Zp.jsx)($p, {
    path: tm({ withLabel: n, withoutLimit: s }),
    className: se(Yp.base, r),
    params: {
      completed: Kp.formatNumber("integral", e),
      total: Kp.formatNumber("integral", t),
      totalClass: se(Yp.total, a?.total),
      labelClass: n && se(Yp.label, a?.label),
    },
  });
}
function sm({
  current: e,
  total: t,
  withLabel: n,
  className: s,
  classNames: r,
  transitionCurrent: a,
  transitionTotal: o,
}) {
  const i = Dl(),
    l = (0, Xp.useRef)({ transitionCurrent: a, transitionTotal: o });
  return (
    (0, Xp.useEffect)(() => {
      l.current = { transitionCurrent: a, transitionTotal: o };
    }, [a, o]),
    /* @__PURE__ */ /* @__PURE__ */ (0, Zp.jsx)($p, {
      path: "battle_results.progression.completedPointsFrom." + (n ? "withLabel" : "withoutLabel"),
      className: se(Yp.base, s),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, Zp.jsx)(Wp, {
          className: r?.currentTransitionWrapper,
          value: Kp.formatNumber("integral", e),
          transition: {
            ...a,
            enter: {
              ...a.enter,
              onRest: (...e) => {
                (!0 !== l.current.transitionCurrent.immediate &&
                  i.play("numbersShown", { target: "mission-progress:progress-stats" }),
                  "function" == typeof l?.current.transitionCurrent?.onRest &&
                    l.current.transitionCurrent.onRest(...e));
              },
            },
          },
          children: jt,
        }),
        total: /* @__PURE__ */ /* @__PURE__ */ (0, Zp.jsx)(Wp, {
          className: r?.totalTransitionWrapper,
          value: Kp.formatNumber("integral", t),
          transition: {
            ...o,
            enter: {
              ...o?.enter,
              onRest: (...e) => {
                (!0 !== l.current.transitionTotal?.immediate &&
                  i.play("numbersShown", { target: "mission-progress:progress-stats" }),
                  "function" == typeof l?.current.transitionTotal?.onRest &&
                    l.current.transitionTotal.onRest(...e));
              },
            },
          },
          children: jt,
        }),
        totalClass: se(Yp.total, r?.total),
        labelClass: n && se(Yp.label, r?.label),
        dividerClass: Yp.divider,
      },
    })
  );
}
var rm,
  am,
  om = l(() => {
    (jn(),
      (Xp = /* @__PURE__ */ c(us())),
      Gp(),
      Yl(),
      Kn(),
      Jp(),
      em(),
      (Zp = zs()),
      (Kp = t.resolve("intl")));
  }),
  im = l(() => {
    rm = {
      content: "RandomCard_content_3a39201a",
      card: "RandomCard_card_719fb411",
      card__disabled: "RandomCard_card__disabled_165d868b",
      cardHeader: "RandomCard_cardHeader_dbd28ae0",
      cardHeaderBackground: "RandomCard_cardHeaderBackground_920052a8",
      cardHeaderBorder: "RandomCard_cardHeaderBorder_363f2a21",
      head: "RandomCard_head_5a6da112",
      tail: "RandomCard_tail_25d8e2a1",
      titleContainer: "RandomCard_titleContainer_25d8e2a1",
      action: "RandomCard_action_78f61cab",
      divider: "RandomCard_divider_edff3732",
    };
  });
function lm({
  title: e,
  titleImageProps: t,
  disabled: n,
  actionTooltipParams: s,
  onHeaderClick: r,
  onButtonAction: a,
  children: o,
  progressionCountProps: i,
  className: l,
  classNames: u,
  ...c
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, am.jsxs)(zd, {
    className: se(rm.card, n && rm.card__disabled, l),
    ...c,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, am.jsxs)(zd.Header, {
        onClick: r,
        className: se(rm.cardHeader, u?.header?.base),
        classNames: {
          ...u?.header,
          background: se(rm.cardHeaderBackground, u?.header?.background),
          border: se(rm.cardHeaderBorder, u?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, am.jsxs)("div", {
            className: se(rm.head, u?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, am.jsxs)("div", {
                className: rm.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(qc, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(zd.Title, {
                    className: se(rm.title, u?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(Jc, { text: e }),
                  }),
                ],
              }),
              void 0 !== a &&
                /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(zd.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), a(e));
                  },
                  className: se(rm.action, u?.action),
                  tooltipParams: s,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)("div", {
            className: se(rm.tail, u?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(nm, { ...i }),
          }),
        ],
      }),
      void 0 !== o &&
        /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(zd.Content, {
          className: se(rm.content, u?.content),
          children: o,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, am.jsx)("div", { className: rm.divider }),
    ],
  });
}
var um,
  cm = l(() => {
    (Hc(), ld(), Kn(), rp(), om(), im(), (am = zs()));
  });
function dm(e) {
  return (
    !(null != e && !["string", "number", "boolean"].includes(typeof e)) ||
    (!(0, um.isValidElement)(e) && !!Array.isArray(e) && e.every(dm))
  );
}
var pm,
  mm,
  fm,
  hm,
  gm = l(() => {
    um = /* @__PURE__ */ c(us(), 1);
  }),
  _m = l(() => {
    pm = { base: "MultilineOverflow_ec9f8e47", content: "MultilineOverflow_content_b539970d" };
  });
function bm(e) {
  return e instanceof HTMLElement
    ? e.cloneNode(!0)
    : e.nodeType === Node.TEXT_NODE
      ? document.createTextNode(e.nodeValue ?? "")
      : void 0;
}
var ym,
  vm,
  wm,
  xm,
  Em,
  Rm = l(() => {
    (jn(),
      (mm = /* @__PURE__ */ c(us(), 1)),
      Kn(),
      Pu(),
      ru(),
      Gp(),
      gm(),
      _m(),
      (fm = zs()),
      (hm = (0, mm.forwardRef)(function (
        {
          text: e,
          brackets: n,
          params: s,
          formatters: r,
          upgradeLegacy: a,
          split: o = !0,
          onMouseEnter: i,
          onMouseLeave: l,
          onClick: u,
          tooltipDisabled: c = !1,
          tooltip: d,
          className: p,
          classNames: m,
          style: f,
          styleBase: h,
          styleText: g,
          ..._
        },
        b,
      ) {
        const y = (0, mm.useRef)(null),
          v = (0, mm.useRef)(null),
          [w, x] = (0, mm.useState)(!1);
        (0, mm.useEffect)(() => {
          if (0 === e.length) return;
          const t = y.current,
            n = v.current;
          if (!t || !n) return;
          const s = document.createElement("div");
          function r() {
            if (!t || !n) return;
            const e = t.children[0];
            if (!e) return console.warn("MultilineOverflow can't get first child to handle it", t);
            (s.remove(),
              (s.className = se(pm.content, t.children[0].className)),
              (s.innerHTML = ""),
              e instanceof HTMLElement && (s.style.cssText = e.style.cssText));
            const r = e.childNodes.length - 1;
            let a = r;
            for (; a >= 0; a--) {
              const n = e.childNodes[a];
              if (n instanceof HTMLElement && !(n.offsetTop + n.offsetHeight > t.clientHeight))
                break;
            }
            if (a === r) x(!1);
            else {
              x(!0);
              const r = (function (e, t) {
                return { x: t.x - e.x, y: t.y - e.y };
              })(t.getBoundingClientRect(), e.getBoundingClientRect());
              for (
                s.style.visibility = "", s.style.left = `${r.x}px`, s.style.top = `${r.y}px`;
                a >= 0;
                a--
              ) {
                const t = e.childNodes[a];
                if (
                  t instanceof HTMLElement &&
                  !(t.offsetLeft + t.offsetWidth + n.offsetWidth > e.clientWidth)
                )
                  break;
              }
              for (let t = 0; t <= a; t++) {
                const n = e.childNodes[t];
                if (!(n instanceof HTMLElement)) continue;
                const r = bm(n);
                r ? s.appendChild(r) : console.warn("Unexpected type of target node", n);
              }
              const o = n.cloneNode(!0);
              (o.removeAttribute("style"), s.appendChild(o), t.appendChild(s));
            }
          }
          const a = new ResizeObserver(r);
          return (
            a.observe(t),
            new $t()
              .add(Ut(window, "resize", r))
              .add(a.disconnect.bind(a))
              .add(s.remove.bind(s)).dispose
          );
        }, [b, e]);
        const E = (function (e) {
            return !e || Object.values(e).every(dm);
          })(s),
          R = (function (e, n, s) {
            return xl({
              ...s,
              disabled: "string" != typeof e || s?.disabled,
              contentId: t.resolve("aliases").read((e) => e.common.tooltip.Param("resId")),
              args: (0, al.useMemo)(
                () => ({ type: e, params: JSON.stringify(n), resId: n.resId }),
                [n, e],
              ),
            });
          })(
            "format_text",
            (0, mm.useMemo)(
              () => ({
                text: e,
                params: E ? s : void 0,
                split: o,
                upgradeLegacy: a,
                brackets: n,
                resId: t.resolve("views").read((e) => e.mono.tooltips.tooltips("resId")),
              }),
              [e, n, o, a, s, E],
            ),
          ),
          T = d ?? R;
        if (
          ((0, mm.useEffect)(() => {
            c || w || T.onMouseLeave();
          }, [w, T, d, c, E]),
          0 === e.length)
        )
          return null; /* @__PURE__ */ /* @__PURE__ */
        return (0, fm.jsxs)("div", {
          ..._,
          onMouseEnter: function (e) {
            (i?.(e), w && !c && T.onMouseEnter(e));
          },
          onClick: function (e) {
            (u?.(e), c || T.onClick());
          },
          onMouseLeave: function (e) {
            (l?.(e), c || T.onMouseLeave());
          },
          ref: pu([b, y]),
          className: se(pm.base, p, m?.base),
          style: { ...f, ...h },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, fm.jsx)(Op, {
              text: e,
              brackets: n,
              params: s,
              upgradeLegacy: a,
              split: o,
              formatters: r,
              className: m?.text,
              style: { ...g, visibility: w ? "hidden" : void 0 },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, fm.jsx)("div", {
              ref: v,
              style: { visibility: "hidden", position: "absolute" },
              children: "...",
            }),
          ],
        });
      })));
  });
function Tm({
  baseValue: e,
  newValue: t,
  animationType: n = vm.simple,
  deltaVisible: s = !1,
  preViewDeltaVisible: r = !1,
  animationConfig: a,
}) {
  return {
    from: { width: e },
    to: { width: t },
    config: a ?? {
      duration: (n === vm.simple && s) || (!s && r) ? 0 : 600,
      easing: Gr.easeInOutCubic,
    },
  };
}
var Cm,
  km,
  Pm = l(() => {
    (Ki(),
      (ym = { duration: 600, easing: Gr.easeInOutCubic }),
      (vm = { simple: "simple", grow: "grow", growFreeze: "growFreeze" }),
      (wm = { medium: "medium", large: "large" }),
      (xm = { disabled: "disabled", doneInactive: "doneInactive", doneStatic: "doneStatic" }),
      (Em = { growing: "growing", shrinking: "shrinking", done: "done" }));
  });
function Sm() {
  const e = (0, Cm.useContext)(km);
  if (!e) throw new Error("ProgressBar must be used within a ProgressBar");
  return e;
}
var Im,
  Nm = l(() => {
    ((Cm = /* @__PURE__ */ c(us())), (km = (0, Cm.createContext)(void 0)));
  });
function Mm(e) {
  const { activeComponents: t } = Sm();
  (0, Im.useEffect)(
    () => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    [t, e],
  );
}
var Am,
  Dm,
  jm,
  Om,
  Bm = l(() => {
    ((Im = /* @__PURE__ */ c(us())), Nm());
  }),
  $m = l(() => {
    Am = {
      base: "BackgroundPattern_8df99ec8",
      backgroundPattern: "BackgroundPattern_backgroundPattern_d9136c40",
      backgroundPattern__medium: "BackgroundPattern_backgroundPattern__medium_84d64a88",
      backgroundPattern__large: "BackgroundPattern_backgroundPattern__large_3e5537fc",
    };
  });
var Fm = l(() => {
  ((Dm = /* @__PURE__ */ c(us())),
    Hc(),
    Kn(),
    Pm(),
    Nm(),
    Bm(),
    $m(),
    (jm = zs()),
    (Om = (0, Dm.memo)(function ({ className: e, backgroundPattern: t }) {
      const n = Sm();
      return (
        Mm("backgroundPattern"),
        /* @__PURE__ */ /* @__PURE__ */ (0, jm.jsx)("div", {
          className: Am.base,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, jm.jsx)(qc, {
            className: se(
              e,
              Am.backgroundPattern,
              0 === n.percentage
                ? Am.backgroundPattern__noProgress
                : Am[`backgroundPattern__${n.size}`],
            ),
            repeat: "repeat",
            position: "left top",
            path:
              t ??
              ((s = n.size),
              (r = n.status),
              r === xm.disabled
                ? `ui.progressbar.bg_pattern_base_disabled_${s}`
                : `ui.progressbar.bg_pattern_base_${s}`),
          }),
        })
      );
      var s, r;
    })));
});
function Um(e, t) {
  const n = Sm(),
    s = Dl();
  return hs((r) => {
    if (r)
      switch (n.animationType) {
        case "simple":
          n.progressCompleted
            ? s.play("increaseDeltaMax", { target: t })
            : s.play("progressSimple", { target: t });
          break;
        case "grow":
          !(function (r) {
            if ("growing" === r) return s.play("progressSimple", { target: t });
            if ("shrinking" === r) {
              if (n.progressCompleted) return s.play("increaseDeltaMax", { target: t });
              if (e > 0) return s.play("increaseDelta", { target: t });
              if (e < 0) s.play("decreaseDelta", { target: t });
            }
          })(r);
          break;
        case "growFreeze":
          !(function (n) {
            e > 0 && "shrinking" === n
              ? s.play("increaseDeltaMax", { target: t })
              : s.play("progressSimple", { target: t });
          })(r);
          break;
        default:
          s.play("progressSimple", { target: t });
      }
  });
}
var Lm,
  zm = l(() => {
    (Nu(), Yl(), Nm());
  });
function qm(e = 0) {
  const t = Sm(),
    n = t.soundTarget ?? Lm,
    s = Dl(),
    r = Um(e, n),
    a = hs(() => {
      t.status !== xm.doneInactive && t.progressCompleted
        ? s.play("increaseDeltaMax", { target: n })
        : s.play("progressSimple", { target: n });
    });
  return hs(({ step: e } = {}) => {
    if (!t.silent)
      return t.activeComponents.has("delta") ? r(e) : t.activeComponents.has("fill") ? a() : void 0;
  });
}
var Vm,
  Gm,
  Qm,
  Hm,
  Wm,
  Ym,
  Xm,
  Zm,
  Km,
  Jm,
  ef,
  tf,
  nf,
  sf,
  rf,
  af,
  of,
  lf,
  uf,
  cf = l(() => {
    (Nu(), Yl(), Pm(), zm(), Nm(), (Lm = "progress-bar"));
  }),
  df = l(() => {
    Vm = {
      delta: "Delta_eb295acb",
      delta__increase: "Delta_delta__increase_e6e76b0b",
      outside: "Delta_outside_b28c01e5",
      outside__increase: "Delta_outside__increase_91391b24",
      inside: "Delta_inside_b1b3a5c5",
      inside__increase: "Delta_inside__increase_fcd871c4",
    };
  }),
  pf = l(() => {
    (Ki(),
      (Gm = /* @__PURE__ */ c(us())),
      Nu(),
      Kn(),
      Pm(),
      Nm(),
      Bm(),
      cf(),
      df(),
      (Qm = zs()),
      (Hm = (0, Gm.memo)(function ({
        from: e,
        growAnimationConfig: t,
        shrinkAnimationConfig: n,
        classNames: s,
        className: r,
        steps: a,
        onState: o,
        ref: i,
        ...l
      }) {
        const u = (0, Gm.useRef)(null),
          c = Sm(),
          [d, p] = Ci(() => ({ width: 0 })),
          [m, f] = Ci(() => ({ width: 0 })),
          [h, g] = Ci(() => ({ left: 0, width: 0 })),
          [_, ...b] = a,
          [y, v] = (0, Gm.useState)(b),
          [w, x] = (0, Gm.useState)(_ ?? "done"),
          E = (c.value - e) / c.maxValue,
          R = qm(E);
        (Mm("delta"),
          (0, Gm.useEffect)(() => {
            if (0 === E) return;
            const [e, ...t] = a;
            (x(e ?? "done"), v(t));
          }, [p, f, a, E]));
        const T = hs(o ?? Dt);
        (0, Gm.useEffect)(() => T(w), [w, T]);
        const C = hs(() => {
          const [e, ...t] = y;
          void 0 !== e ? (x(e), v(t)) : x("done");
        });
        return (
          (0, Gm.useEffect)(() => {
            const e = u.current;
            if (!e || 0 === E)
              return (f.set({ width: 0 }), p.set({ width: 0 }), x("done"), void v([]));
            const s = 100 * Math.max(0, c.percentage - Math.max(0, E)),
              r = 100 * Math.abs(E);
            return (
              e.classList.toggle(Vm.delta__increase, E > 0),
              "growing" === w
                ? (g.set({ left: s, width: r }),
                  f.set({ width: 100 }),
                  void p.start({
                    from: { width: 0 },
                    to: { width: 100 },
                    config: t ?? ym,
                    onRest: C,
                    onStart: () => R({ step: w }),
                  }))
                : "shrinking" === w
                  ? (g.set({ left: s, width: r }),
                    p.set({ width: 100 }),
                    void f.start({
                      from: { width: 100 },
                      to: { width: 0 },
                      config: n ?? ym,
                      onRest: C,
                      onStart: () => R({ step: w }),
                    }))
                  : void 0
            );
          }, [g, c.percentage, E, t, p, C, f, R, n, w]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Qm.jsxs)(Gi.div, {
            ...l,
            ref: pu([i ?? null, u]),
            className: se(r, Vm.delta),
            style: { left: h.left.to((e) => `${e}%`), width: h.width.to((e) => `${e}%`) },
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Qm.jsxs)(Gi.div, {
                ...l,
                style: { width: m.width.to((e) => `${e}%`) },
                className: se(s?.outside, Vm.outside, E > 0 && Vm.outside__increase),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Qm.jsx)(Gi.div, {
                    style: { width: d.width.to((e) => `${e}%`) },
                    className: se(s?.inside, Vm.inside, E > 0 && Vm.inside__increase),
                  }),
                  l.children,
                ],
              }),
              l.children,
            ],
          })
        );
      })));
  }),
  mf = l(() => {
    Wm = {
      base: "Fill_d056f825",
      filled: "Fill_filled_c16bdce3",
      done: "Fill_done_4d97d579",
      complete: "Fill_complete_2cd6c62b",
      filled__hidden: "Fill_filled__hidden_4e5b5ebf",
      filled__disabled: "Fill_filled__disabled_6436ea6a",
      done__hidden: "Fill_done__hidden_4a8ded52",
      done__visible: "Fill_done__visible_91e1c2da",
      fadeInOut: "Fill_fadeInOut_43ad874e",
      done__doneStatic: "Fill_done__doneStatic_6c7a7d30",
      complete__visible: "Fill_complete__visible_3f743fe8",
      edge: "Fill_edge_f22fc9a7",
      edge__visible: "Fill_edge__visible_3f743fe8",
      edge__disabled: "Fill_edge__disabled_8e78bf83",
      edge__noProgress: "Fill_edge__noProgress_387f6e75",
    };
  }),
  ff = l(() => {
    (Ki(),
      (Ym = /* @__PURE__ */ c(us())),
      Nu(),
      Hc(),
      Kn(),
      Pm(),
      Nm(),
      mf(),
      (Xm = zs()),
      (Zm = Gi(qc)),
      (Km = (0, Ym.memo)(function ({ animationConfig: e, classNames: t }) {
        const n = Sm(),
          { activeComponents: s } = Sm(),
          r = 100 * n.percentage,
          a = 100 * (n.previous?.percentage ?? 0),
          o = void 0 === n.previous ? r : a,
          i = n.status === xm.doneStatic,
          l = rl(),
          [u, c] = Ci(() => ({ width: o }));
        return (
          (0, Ym.useEffect)(() => {
            l.run(() =>
              c.start(
                Tm({
                  baseValue: o,
                  newValue: r,
                  animationType: n.animationType,
                  deltaVisible: s.has("delta"),
                  preViewDeltaVisible: s.has("previewDelta"),
                  animationConfig: e,
                }),
              ),
            );
          }, [r, c, o, n.animationType, e, s, l]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Xm.jsxs)(Xm.Fragment, {
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Xm.jsx)(Zm, {
                path: `ui.progressbar.bg_pattern_base_done_${n.size}`,
                className: se(
                  t?.done,
                  Wm.done,
                  !n.progressCompleted && Wm.done__hidden,
                  n.progressCompleted && (i ? Wm.done__doneStatic : Wm.done__visible),
                ),
                repeat: "repeat",
                position: "left top",
                style: { width: u.width.to((e) => `${e}%`) },
              }),
              !i &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Xm.jsx)(Zm, {
                  path: `ui.progressbar.bg_pattern_base_done_complete_${n.size}`,
                  className: se(
                    t?.doneComplete,
                    Wm.complete,
                    n.progressCompleted && Wm.complete__visible,
                  ),
                  repeat: "repeat",
                  position: "left top",
                  style: { width: u.width.to((e) => `${e}%`) },
                }),
            ],
          })
        );
      })));
  }),
  hf = l(() => {
    (Ki(),
      (Jm = /* @__PURE__ */ c(us())),
      Nu(),
      Hc(),
      Kn(),
      Pm(),
      Nm(),
      mf(),
      (ef = zs()),
      (tf = Gi(qc)),
      (nf = (0, Jm.memo)(function ({ filledPattern: e, animationConfig: t, className: n }) {
        const s = Sm(),
          { activeComponents: r } = Sm(),
          a = rl(),
          o = 100 * s.percentage,
          i = 100 * (s.previous?.percentage ?? 0),
          l = void 0 === s.previous ? o : i,
          [u, c] = Ci(() => ({ width: l }));
        return (
          (0, Jm.useEffect)(() => {
            a.run(() =>
              c.start(
                Tm({
                  baseValue: l,
                  newValue: o,
                  animationType: s.animationType,
                  deltaVisible: r.has("delta"),
                  preViewDeltaVisible: r.has("previewDelta"),
                  animationConfig: t,
                }),
              ),
            );
          }, [c, l, s.animationType, r, o, t, a]),
          /* @__PURE__ */ /* @__PURE__ */ (0, ef.jsx)(tf, {
            path: e || `ui.progressbar.bg_pattern_base_filled_${s.size}`,
            className: se(
              n,
              Wm.filled,
              s.status && Wm[`filled__${s.status}`],
              s.progressCompleted && Wm.filled__hidden,
            ),
            repeat: "repeat",
            position: "left top",
            style: { width: u.width.to((e) => `${e}%`) },
          })
        );
      })));
  }),
  gf = l(() => {
    (Ki(),
      (sf = /* @__PURE__ */ c(us())),
      Nu(),
      Kn(),
      Pm(),
      Nm(),
      Bm(),
      cf(),
      ff(),
      hf(),
      mf(),
      (rf = zs()),
      (af = (0, sf.memo)(function ({
        filledPattern: e,
        classNames: t,
        className: n,
        animationConfig: s,
        ...r
      }) {
        const a = Sm(),
          o = qm(),
          i = rl(),
          { activeComponents: l } = Sm(),
          u = 100 * a.percentage,
          c = 100 * (a.previous?.percentage ?? 0),
          d = void 0 === a.previous ? u : c;
        (Mm("fill"),
          (0, sf.useEffect)(() => {
            "growFreeze" === a.animationType &&
              a.progressCompleted &&
              !a.activeComponents.has("delta") &&
              o();
          }, [a.activeComponents, a.animationType, a.progressCompleted, o]));
        const [p, m] = Ci(() => ({ width: d }));
        return (
          (0, sf.useEffect)(() => {
            i.run(() =>
              m.start({
                ...Tm({
                  baseValue: d,
                  newValue: u,
                  animationType: a.animationType,
                  deltaVisible: l.has("delta"),
                  preViewDeltaVisible: l.has("previewDelta"),
                  animationConfig: s,
                }),
                onStart: () => o(),
              }),
            );
          }, [s, m, d, a.animationType, l, u, o, i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, rf.jsxs)("div", {
            className: se(Wm.base, n),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, rf.jsx)(Gi.div, {
                className: t?.fill,
                style: { width: p.width.to((e) => `${e}%`) },
              }),
              r.children ??
                /* @__PURE__ */ /* @__PURE__ */ (0, rf.jsxs)(rf.Fragment, {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, rf.jsx)(nf, {
                      filledPattern: e,
                      className: t?.filledPattern,
                      animationConfig: s,
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, rf.jsx)(Km, {
                      classNames: t,
                      animationConfig: s,
                    }),
                  ],
                }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, rf.jsx)(Gi.div, {
                className: se(
                  t?.edge,
                  Wm.edge,
                  0 === a.percentage && Wm.edge__noProgress,
                  !l.has("previewDelta") && !a.progressCompleted && Wm.edge__visible,
                  a.status && Wm[`edge__${a.status}`],
                ),
                style: { left: p.width.to((e) => `${e}%`) },
              }),
            ],
          })
        );
      })),
      (af.Filled = nf),
      (af.Done = Km));
  }),
  _f = l(() => {
    of = { above: "above", below: "below" };
  }),
  bf = l(() => {
    lf = {
      base: "Indicators_f2e99d31",
      step: "Indicators_step_a78300f3",
      step__above: "Indicators_step__above_a95c746e",
      indicator: "Indicators_indicator_8484a8c7",
      label: "Indicators_label_f8c7ff1e",
    };
  });
function yf({ position: e, value: t, children: n, className: s, classNames: r }) {
  const a = Sm(); /* @__PURE__ */ /* @__PURE__ */
  return (0, uf.jsxs)("div", {
    className: se(lf.step, lf[`step__${e}`], s),
    style: { left: (t / a.maxValue) * 100 + "%" },
    children: [
      e === of.below &&
        /* @__PURE__ */ /* @__PURE__ */ (0, uf.jsx)("div", {
          className: se(lf.indicator, r?.indicator),
        }),
      void 0 !== n &&
        /* @__PURE__ */ /* @__PURE__ */ (0, uf.jsx)("div", {
          className: se(lf.label, r?.label),
          children: n,
        }),
      e === of.above &&
        /* @__PURE__ */ /* @__PURE__ */ (0, uf.jsx)("div", {
          className: se(lf.indicator, r?.indicator),
        }),
    ],
  });
}
var vf,
  wf,
  xf,
  Ef,
  Rf,
  Tf = l(() => {
    (Kn(), Nm(), _f(), bf(), (uf = zs()));
  }),
  Cf = l(() => {
    (Vd(),
      Kn(),
      Nm(),
      Bm(),
      _f(),
      Tf(),
      bf(),
      (vf = zs()),
      (wf = cd("Indicators", lf.base)),
      (xf = function (e) {
        const t = Sm();
        return (
          Mm("stepIndicators"),
          /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsx)(wf, {
            children: vn(e.count, (n) => {
              const s = (n / (e.count - 1)) * 100,
                r = t.value >= s && 0 !== t.value; /* @__PURE__ */ /* @__PURE__ */
              return (0, vf.jsx)(
                yf,
                {
                  position: e.position,
                  value: s,
                  className: se(e.classNames?.step, r && e.classNames?.completed),
                  classNames: e.classNames?.stepClassNames,
                  children: e.children ? e.children(n, s, r) : void 0,
                },
                n,
              );
            }),
          })
        );
      }),
      (xf.Step = yf),
      (xf.positions = of));
  }),
  kf = l(() => {
    Ef = {
      base: "PreviewDelta_86b01c3e",
      negative: "PreviewDelta_negative_1c375892",
      positive: "PreviewDelta_positive_be83fc48",
      negative__visible: "PreviewDelta_negative__visible_19dda1c5",
      positive__visible: "PreviewDelta_positive__visible_19dda1c5",
    };
  });
function Pf({ value: e, classNames: t, ref: n, ...s }) {
  const r = Sm();
  Mm("previewDelta");
  const a = e - r.value,
    o = a < 0 ? "negative" : a > 0 ? "positive" : "neutral";
  if ("neutral" === o) return null;
  const i = Math.abs(a) / r.maxValue,
    l = a < 0 ? i : 0,
    u = 100 * (r.percentage - l),
    c = 100 * i; /* @__PURE__ */ /* @__PURE__ */
  return (0, Rf.jsxs)("div", {
    ...s,
    "data-name": "PreviewDelta",
    ref: n,
    className: se(Ef.base, s.className),
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, Rf.jsx)("div", {
        style: { left: `${u}%`, width: `${c}%`, ...s.style },
        className: se(t?.negative, Ef.negative, "negative" === o && Ef.negative__visible),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, Rf.jsx)("div", {
        style: { left: `${u}%`, width: `${c}%`, ...s.style },
        className: se(t?.positive, Ef.positive, "positive" === o && Ef.positive__visible),
      }),
    ],
  });
}
var Sf,
  If,
  Nf = l(() => {
    (Kn(), Nm(), Bm(), kf(), (Rf = zs()));
  });
function Mf(e) {
  const [t, n] = (0, Sf.useState)(Math.min(e.value, e.maxValue)),
    [s, r] = (0, Sf.useState)(e.maxValue),
    a = ss(t),
    o = ss(s),
    i = (0, Sf.useRef)(/* @__PURE__ */ new Set()),
    l = hs((t) => n(Math.min(t, e.maxValue))),
    u = hs((e) => i.current.has(e));
  ((0, Sf.useLayoutEffect)(() => {
    l(e.value);
  }, [e.value, l]),
    (0, Sf.useLayoutEffect)(() => {
      r(e.maxValue);
    }, [e.maxValue]));
  const c = hs((t) => e.onValueChange?.(t));
  (0, Sf.useEffect)(() => {
    c(t);
  }, [c, t]);
  const d = hs((t) => e.onMaxValueChange?.(t));
  (0, Sf.useEffect)(() => {
    d(s);
  }, [d, s]);
  const p = (0, Sf.useMemo)(() => {
    if (void 0 !== a && void 0 !== o) return { value: a, maxValue: o, percentage: a / o };
  }, [a, o]);
  bn(s > 0, "ProgressBar: maxValue must be greater than 0");
  const m = (0, Sf.useMemo)(() => {
      const n = t / s === 1 && e.status !== xm.doneInactive;
      return e.animationType === vm.growFreeze ? n && e.maxValueAchieved : n;
    }, [s, e.animationType, e.maxValueAchieved, e.status, t]),
    f = (0, Sf.useMemo)(
      () => ({
        value: t,
        maxValue: s,
        setValue: l,
        setMaxValue: r,
        animationType: e.animationType ?? vm.simple,
        size: e.size,
        status: e.status,
        previous: p,
        activeComponents: i.current,
        progressCompleted: m,
        hasComponent: u,
        soundTarget: e.soundTarget,
        silent: e.silent ?? !1,
        freezeUnlocked: e.maxValueAchieved ?? !1,
        percentage: t / s,
      }),
      [
        t,
        s,
        l,
        e.animationType,
        e.size,
        e.status,
        e.soundTarget,
        e.silent,
        e.maxValueAchieved,
        p,
        m,
        u,
      ],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, If.jsx)(km.Provider, { value: f, children: e.children });
}
var Af,
  Df,
  jf,
  Of,
  Bf,
  $f,
  Ff,
  Uf,
  Lf,
  zf,
  qf,
  Vf,
  Gf,
  Qf,
  Hf,
  Wf,
  Yf,
  Xf,
  Zf,
  Kf,
  Jf,
  eh,
  th = l(() => {
    ((Sf = /* @__PURE__ */ c(us())), Nu(), Kn(), Pm(), Nm(), (If = zs()));
  }),
  nh = l(() => {
    Af = {
      background: "ProgressBar_background_b4143753",
      base: "ProgressBar_27c2305c",
      base__medium: "ProgressBar_base__medium_97d40af9",
      base__large: "ProgressBar_base__large_56a06125",
      base__disabled: "ProgressBar_base__disabled_c8466b10",
      base__done: "ProgressBar_base__done_dcd0e31a",
      border: "ProgressBar_border_cc9e47f4",
    };
  }),
  sh = l(() => {
    (Vd(),
      Kn(),
      Pm(),
      Fm(),
      pf(),
      gf(),
      Cf(),
      Nf(),
      th(),
      nh(),
      (Df = zs()),
      (jf = cd("ProgressBar", Af.base, {
        variants: { size: { medium: Af.base__medium, large: Af.base__large } },
      })),
      (Of = function ({
        size: e = wm.medium,
        backgroundPattern: t,
        status: n,
        className: s,
        classNames: r,
        ...a
      }) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Df.jsx)(Mf, {
          size: e,
          status: n,
          ...a,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsxs)(jf, {
            size: e,
            className: se(s, a.value === a.maxValue && n !== xm.doneInactive && Af.base__done),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Df.jsx)("div", {
                className: se(Af.border, Af[`border__${e}`], r?.border),
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Df.jsx)("div", { className: se(Af.background, r?.background) }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Df.jsx)(Om, {
                backgroundPattern: t,
                className: r?.backgroundPattern,
              }),
              a.children,
            ],
          }),
        });
      }),
      (Of.Fill = af),
      (Of.Delta = Hm),
      (Of.PreviewDelta = Pf),
      (Of.NumberIndicators = xf),
      (Of.sizes = wm),
      (Of.statuses = xm),
      (Of.animations = vm));
  }),
  rh = l(() => {
    Bf = { wrapper: "ProgressBar_wrapper_a944db13", base: "ProgressBar_3bfd178a" };
  }),
  ah = l(() => {
    (Ki(),
      ($f = /* @__PURE__ */ c(us())),
      sh(),
      Pm(),
      rh(),
      (Ff = zs()),
      (Uf = [Em.growing, Em.shrinking]),
      (Lf = (0, $f.memo)(function ({ progressBar: e, fill: t, delta: n, wrapperSpringProps: s }) {
        const r = Ci({ from: { opacity: 1 }, ...s }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Ff.jsx)(Of, {
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Ff.jsxs)(Gi.div, {
            className: Bf.wrapper,
            style: r,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Ff.jsx)(Of.Fill, { ...t }),
              void 0 !== n &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Ff.jsx)(Of.Delta, {
                  ...n,
                  steps: n?.steps ?? Uf,
                }),
            ],
          }),
        });
      })));
  }),
  oh = l(() => {
    zf = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
    };
  }),
  ih = l(() => {
    ((qf = /* @__PURE__ */ c(us())),
      Vd(),
      Kn(),
      Jp(),
      oh(),
      (Vf = zs()),
      (Gf = cd("ProgressStatsLabel", zf.label)),
      (Qf = (0, qf.forwardRef)(({ className: e, text: t, transitionProps: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Vf.jsx)("div", {
          ...s,
          className: se(zf.label, e),
          ref: r,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Vf.jsx)(Wp, {
            value: t,
            transition: n,
            children: jt,
          }),
        }),
      )));
  }),
  lh = l(() => {
    ((Hf = /* @__PURE__ */ c(us())),
      Gp(),
      Yl(),
      Kn(),
      Jp(),
      oh(),
      (Wf = zs()),
      (Yf = (0, Hf.forwardRef)(({ value: e, className: t, total: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Wf.jsx)("div", {
          ...s,
          ref: r,
          className: se(zf.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Wf.jsx)($p, {
            path: n ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      (Xf = (0, Hf.forwardRef)(
        ({ value: e, className: t, total: n, transition: s, target: r, ...a }, o) => {
          const i = Dl(),
            l = (0, Hf.useMemo)(
              () => ({
                value: e,
                textPath: n
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, n],
            ),
            u = (0, Hf.useRef)(s);
          return (
            (0, Hf.useEffect)(() => {
              u.current = s;
            }, [s]),
            /* @__PURE__ */ /* @__PURE__ */ (0, Wf.jsx)("div", {
              ...a,
              ref: o,
              className: se(zf.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Wf.jsx)(Wp, {
                value: l,
                transition: {
                  ...s,
                  enter: {
                    ...s.enter,
                    onRest: (...e) => {
                      (!0 !== u.current.immediate &&
                        i.play("numbersShown", { target: r ?? "mission-progress:received-value" }),
                        "function" == typeof s?.enter?.onRest && s.enter.onRest(...e));
                    },
                  },
                },
                children: (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Wf.jsx)($p, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  uh = l(() => {
    (Vd(),
      ih(),
      lh(),
      ((Zf = cd("ProgressStats")).Label = Gf),
      (Zf.ReceivedValue = Yf),
      (Zf.AnimatedReceivedValue = Xf),
      (Zf.AnimatedLabel = Qf));
  });
function ch() {
  const e = (0, Kf.useContext)(Jf);
  return (bn(void 0 !== e, "useCondition must be used under conditionContext.Provider"), e);
}
function dh() {
  const e = (0, Kf.useContext)(eh);
  return (bn(void 0 !== e, "useMissionCard must be used under missionCardContext.Provider"), e);
}
var ph,
  mh,
  fh,
  hh,
  gh,
  _h,
  bh,
  yh,
  vh = l(() => {
    ((Kf = /* @__PURE__ */ c(us())),
      Kn(),
      (Jf = (0, Kf.createContext)(void 0)),
      (eh = (0, Kf.createContext)(void 0)));
  }),
  wh = l(() => {
    ph = {
      base: "MissonCard_b1fbfe09",
      groups: "MissonCard_groups_5fd7af34",
      groups__overflow: "MissonCard_groups__overflow_4afc997d",
      questsWithRewards: "MissonCard_questsWithRewards_2c6acde1",
      questsContainer: "MissonCard_questsContainer_2b78ceb4",
      groups__twoQuests: "MissonCard_groups__twoQuests_713fc99f",
      groups__threeQuests: "MissonCard_groups__threeQuests_713fc99f",
      groups__manyQuests: "MissonCard_groups__manyQuests_713fc99f",
      gap: "MissonCard_gap_7a81161a",
      rewardsContainer: "MissonCard_rewardsContainer_761d4534",
      cardContent: "MissonCard_cardContent_14202111",
      separator: "MissonCard_separator_47d9f7e0",
      separator__union: "MissonCard_separator__union_be302392",
      separator__and: "MissonCard_separator__and_d20efbf5",
      arrow: "MissonCard_arrow_3cc43500",
      invertedArrow: "MissonCard_invertedArrow_fc4b8656",
      body: "MissonCard_body_f5e19bf4",
      iconContainer: "MissonCard_iconContainer_3cd6d5ed",
      iconImage: "MissonCard_iconImage_d53f4e16",
      iconImage__gold: "MissonCard_iconImage__gold_b70dc826",
      base__completed: "MissonCard_base__completed_713fc99f",
      iconImage__regular: "MissonCard_iconImage__regular_9a58890b",
      content: "MissonCard_content_82010dac",
      progressbar: "MissonCard_progressbar_466e122a",
      progressionCounter: "MissonCard_progressionCounter_3af331d",
      title: "MissonCard_title_a3655b9d",
      titleIcon: "MissonCard_titleIcon_7a875fd0",
      titleIcon__gold: "MissonCard_titleIcon__gold_b70dc826",
      description: "MissonCard_description_8624087b",
      multiline: "MissonCard_multiline_fb0e3681",
      numberStats: "MissonCard_numberStats_b1fbfe09",
      completedMark: "MissonCard_completedMark_4f3d9604",
      completedMarkIcon: "MissonCard_completedMarkIcon_58afd8bc",
      reward: "MissonCard_reward_710b2a75",
      rewards: "MissonCard_rewards_e17088a1",
    };
  });
function xh({ completed: e, rewardsGlowRef: t, completedMarkRef: n }) {
  const { progression: s } = ch(),
    { animation: r, immediateAnimation: a } = dh(),
    o = Xo(),
    i = Xo(),
    [[l, u], c] = (0, mh.useState)(() => {
      if (!s) return [0, 0];
      const e = Math.max(0, s.current - s.earned);
      return [e, e];
    });
  ((0, mh.useEffect)(() => {
    (r || a) &&
      s &&
      (function (e) {
        c(([, t]) => [t, e]);
      })(s.current >= s.total ? s.total : s.current);
  }, [r, a, s]),
    (0, mh.useEffect)(() => {
      e && !s && (r || a) && (n?.start(), t?.start());
    }, [s, e, n, t, r, a]),
    (0, mh.useEffect)(() => {
      a && (o.start(), i.start(), e && (n?.start(), t?.start()));
    }, [a, e, o, i, n, t]));
  const d = (0, mh.useMemo)(() => {
    if (void 0 !== s)
      return {
        progress: {
          value: u,
          silent: a,
          animationType: vm.grow,
          status: xm.doneStatic,
          maxValue: s.total,
          className: ph.progressbar,
          maxValueAchieved: u === s.total,
        },
        delta: a
          ? void 0
          : {
              from: l,
              steps: l === u ? [] : [Em.growing, Em.shrinking],
              growAnimationConfig: { duration: hh, easing: _h },
              shrinkAnimationConfig: { duration: hh, easing: _h },
              onState(t) {
                t === Em.done &&
                  u === s.current &&
                  s.earned > 0 &&
                  (o.start(), i.start(), e && n?.start());
              },
            },
        fill: { animationConfig: { duration: a ? 0 : hh, easing: _h } },
      };
  }, [a, l, u, s, e, o, i, n]);
  return s
    ? (bn.log(
        s.total >= s.current && s.current >= 0,
        `Unexpected progression values: current(${s.current}), total(${s.total})`,
      ),
      /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsxs)("div", {
        className: ph.progression,
        children: [
          void 0 !== d &&
            /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)(Lf, {
              progressBar: d.progress,
              delta: d.delta,
              fill: d.fill,
            }),
          /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsxs)("div", {
            className: ph.numberStats,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)(sm, {
                current: a ? s.current : u,
                total: s.total,
                className: ph.progressionCounter,
                transitionCurrent: { ref: o, immediate: a },
                transitionTotal: { immediate: a },
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)(Zf.AnimatedReceivedValue, {
                value: C.formatNumber("integral", s.earned),
                transition: {
                  ref: i,
                  immediate: a,
                  initial: { opacity: 0, y: "-5rem" },
                  enter: {
                    onRest: () => {
                      t?.start();
                    },
                  },
                },
              }),
            ],
          }),
        ],
      }))
    : null;
}
function Eh({ questsAmount: e }) {
  const { title: t, icon: n, completed: s, progression: r, hideTitle: a } = ch(),
    { completed: o } = dh();
  if ((!n && !t) || a) return null;
  const i = (function ({ icon: e, conditionCompleted: t, questsAmount: n, questCompleted: s }) {
    if (e && e.default.path) return (n && n > 1) || (s && 1 === n) || t ? e : void 0;
  })({
    icon: n,
    questCompleted: o,
    questsAmount: e,
    conditionCompleted: s,
  }); /* @__PURE__ */ /* @__PURE__ */
  return (0, fh.jsxs)("div", {
    className: ph.title,
    children: [
      void 0 !== i &&
        /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)("div", {
          style: { backgroundImage: `url(${i.default.path})` },
          className: se(ph.titleIcon, i.default.isGold && ph.titleIcon__gold),
        }),
      r ? C.formatNumber("integral", r.total) : t?.trim(),
    ],
  });
}
function Rh({ guiDisabledDescription: e }) {
  const { description: t, conditionType: n } = ch();
  return n && gh.includes(n)
    ? null
    : /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)("div", {
        className: ph.description,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)(hm, {
          text: xe(e ?? t),
          className: ph.multiline,
        }),
      });
}
function Th({ condition: e, ...t }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, fh.jsx)(Jf.Provider, {
    value: e,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)("div", {
      ...t,
      className: se(ph.content, e.completed && ph.content__completed),
    }),
  });
}
function Ch(e) {
  const t = e.completed && e.multiQuest;
  return (
    e.lastCondition && t && e.animation && (e.rewardsGlowRef?.start(), e.completedMarkRef?.start()),
    /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)(yh.Root, {
      condition: e.value,
      children: /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsxs)(yh.Body, {
        children: [
          /* @__PURE__ */
          /* @__PURE__ */ (0, fh.jsx)(yh.Title, { questsAmount: e.questsAmount }),
          /* @__PURE__ */
          /* @__PURE__ */ (0, fh.jsx)(yh.Description, {
            guiDisabledDescription: e.guiDisabledDescription,
          }),
          !t &&
            /* @__PURE__ */ /* @__PURE__ */ (0, fh.jsx)(yh.Progression, {
              rewardsGlowRef: e.rewardsGlowRef,
              completedMarkRef: e.completedMarkRef,
              completed: e.completed,
            }),
        ],
      }),
    })
  );
}
var kh,
  Ph,
  Sh,
  Ih,
  Nh,
  Mh,
  Ah,
  Dh,
  jh,
  Oh,
  Bh,
  $h,
  Fh,
  Uh,
  Lh,
  zh,
  qh,
  Vh,
  Gh,
  Qh,
  Hh,
  Wh,
  Yh,
  Xh,
  Zh,
  Kh,
  Jh,
  eg,
  tg = l(() => {
    (F(),
      Ki(),
      (mh = /* @__PURE__ */ c(us())),
      Rm(),
      Vd(),
      Pm(),
      Kn(),
      ah(),
      om(),
      uh(),
      vh(),
      wh(),
      (fh = zs()),
      (hh = 600),
      (gh = ["win", "isAlive"]),
      (_h = re.cubicBezier(0.33, 0, 0.25, 1)),
      (bh = cd("MissionCardBody", ph.body)),
      (yh = { Condition: Ch, Root: Th, Description: Rh, Title: Eh, Body: bh, Progression: xh }));
  }),
  ng = l(() => {
    ((kh = /* @__PURE__ */ (function (e) {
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
    })({})),
      (Ph = /* @__PURE__ */ (function (e) {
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
      })({})),
      (Sh = /* @__PURE__ */ (function (e) {
        return (
          (e.MULTI = "multi"),
          (e.CURRENCY = "currency"),
          (e.PREMIUM_PLUS = "premium_plus"),
          (e.NUMBER = "number"),
          (e.STRING = "string"),
          e
        );
      })({})),
      (Ih = /* @__PURE__ */ (function (e) {
        return (
          (e.ATTACHMENT_RARE = "rare"),
          (e.ATTACHMENT_EPIC = "epic"),
          (e.ATTACHMENT_LEGENDARY = "legendary"),
          (e.BATTLE_BOOSTER = "battleBooster"),
          (e.BATTLE_BOOSTER_REPLACE = "battleBoosterReplace"),
          (e.BUILT_IN_EQUIPMENT = "builtInEquipment"),
          (e.EQUIPMENT_PLUS = "equipmentPlus"),
          (e.EQUIPMENT_TROPHY_BASIC = "equipmentTrophyBasic"),
          (e.EQUIPMENT_TROPHY_UPGRADED = "equipmentTrophyUpgraded"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_1 = "equipmentModernized_1"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_2 = "equipmentModernized_2"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_3 = "equipmentModernized_3"),
          (e.PROGRESSION_STYLE_UPGRADED_1 = "progressionStyleUpgraded_1"),
          (e.PROGRESSION_STYLE_UPGRADED_2 = "progressionStyleUpgraded_2"),
          (e.PROGRESSION_STYLE_UPGRADED_3 = "progressionStyleUpgraded_3"),
          (e.PROGRESSION_STYLE_UPGRADED_4 = "progressionStyleUpgraded_4"),
          (e.PROGRESSION_STYLE_UPGRADED_5 = "progressionStyleUpgraded_5"),
          (e.PROGRESSION_STYLE_UPGRADED_6 = "progressionStyleUpgraded_6"),
          e
        );
      })({})),
      (Nh = /* @__PURE__ */ (function (e) {
        return ((e.BATTLE_BOOSTER = "battleBooster"), e);
      })({})),
      (Mh = /* @__PURE__ */ (function (e) {
        return (
          (e.ATTACHMENT_RARE = "rare"),
          (e.ATTACHMENT_EPIC = "epic"),
          (e.ATTACHMENT_LEGENDARY = "legendary"),
          (e.BATTLE_BOOSTER = "battleBooster"),
          (e.BATTLE_BOOSTER_REPLACE = "battleBoosterReplace"),
          (e.BUILT_IN_EQUIPMENT = "builtInEquipment"),
          (e.EQUIPMENT_PLUS = "equipmentPlus"),
          (e.EQUIPMENT_TROPHY_BASIC = "equipmentTrophyBasic"),
          (e.EQUIPMENT_TROPHY_UPGRADED = "equipmentTrophyUpgraded"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_1 = "equipmentModernized_1"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_2 = "equipmentModernized_2"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_3 = "equipmentModernized_3"),
          (e.PROGRESSION_STYLE_UPGRADED_1 = "progressionStyleUpgraded_1"),
          (e.PROGRESSION_STYLE_UPGRADED_2 = "progressionStyleUpgraded_2"),
          (e.PROGRESSION_STYLE_UPGRADED_3 = "progressionStyleUpgraded_3"),
          (e.PROGRESSION_STYLE_UPGRADED_4 = "progressionStyleUpgraded_4"),
          (e.PROGRESSION_STYLE_UPGRADED_5 = "progressionStyleUpgraded_5"),
          (e.PROGRESSION_STYLE_UPGRADED_6 = "progressionStyleUpgraded_6"),
          e
        );
      })({})));
  }),
  sg = /* @__PURE__ */ u((e, t) => {
    !(function () {
      var e = {}.hasOwnProperty;
      function n() {
        for (var e = "", t = 0; t < arguments.length; t++) {
          var n = arguments[t];
          n && (e = r(e, s(n)));
        }
        return e;
      }
      function s(t) {
        if ("string" == typeof t || "number" == typeof t) return t;
        if ("object" != typeof t) return "";
        if (Array.isArray(t)) return n.apply(null, t);
        if (
          t.toString !== Object.prototype.toString &&
          !t.toString.toString().includes("[native code]")
        )
          return t.toString();
        var s = "";
        for (var a in t) e.call(t, a) && t[a] && (s = r(s, a));
        return s;
      }
      function r(e, t) {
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
  rg = l(() => {
    (jn(),
      ng(),
      (Ah = [
        kh.Items,
        kh.Equipment,
        kh.Xp,
        kh.XpFactor,
        kh.Blueprints,
        kh.BlueprintsAny,
        kh.Goodies,
        kh.Berths,
        kh.Slots,
        kh.Tokens,
        kh.CrewSkins,
        kh.CrewBooks,
        kh.Customizations,
        kh.CreditsFactor,
        kh.TankmenXp,
        kh.TankmenXpFactor,
        kh.FreeXpFactor,
        kh.BattleToken,
        kh.LootBox,
        kh.PremiumUniversal,
        kh.NaturalCover,
        kh.BpCoin,
        kh.BattlePassSelectToken,
        kh.BattlaPassFinalAchievement,
        kh.BattleBadge,
        kh.BonusX5,
        kh.CrewBonusX3,
        kh.EpicSelectToken,
        kh.Comp7TokenWeeklyReward,
        kh.DeluxeGift,
        kh.BattleBoosterGift,
        kh.OptionalDevice,
        kh.TmanToken,
        kh.Pet,
      ]),
      (Dh = [kh.Gold, kh.Credits, kh.Crystal, kh.FreeXp]),
      (jh = [kh.BattlePassPoints, kh.EquipCoin]),
      (Oh = [kh.PremiumPlus, kh.Premium]),
      (Bh = (e) => {
        switch (e) {
          case Ph.S600x450:
            return "c_600x450";
          case Ph.S400x300:
            return "c_400x300";
          case Ph.S296x222:
            return "c_296x222";
          case Ph.S232x174:
            return "c_232x174";
          case Ph.Big:
            return "c_80x80";
          case Ph.Small:
            return "c_48x48";
          default:
            return e;
        }
      }),
      ($h = (e) =>
        Ah.includes(e)
          ? Sh.MULTI
          : Dh.includes(e)
            ? Sh.CURRENCY
            : jh.includes(e)
              ? Sh.NUMBER
              : Oh.includes(e)
                ? Sh.PREMIUM_PLUS
                : Sh.STRING),
      (Fh = ["engravings", "backgrounds"]),
      (Uh = ["engraving", "background"]),
      (Lh = (e, t, n) => {
        const s = Fh[e];
        if (s) {
          const r = R.images.gui.maps.icons.dogtags.$dyn(t).$dyn(s),
            a = r.$dyn(n);
          return !a && Uh[e] ? `${r.$dyn(Uh[e])}` : `${a}`;
        }
        return (
          console.error(
            "Unreachable branch: add dogTagType and icon folder for corresponding icon matching",
          ),
          ""
        );
      }),
      (zh = (e, t = Ph.Small) => {
        const { name: n, type: s, value: r, icon: a, item: o, dogTagType: i } = e,
          l = t === Ph.S24x24 ? Ph.Small : t,
          u = Bh(l);
        switch (n) {
          case "basic":
          case "plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${s}_${r}`;
          case "premium":
          case "premium_plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${n}_${r}`;
          case "items":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${o}`;
          case "blueprints":
          case "blueprintsAny":
          case "finalBlueprints":
            return `R.images.gui.maps.icons.blueprints.fragment.${l}.${a}`;
          case "tokens":
          case "lootBox":
          case "battleToken":
            return "big" === t
              ? e.iconBig.replace("..", "img://gui")
              : e.iconSmall.replace("..", "img://gui");
          case "customizations":
          case "styleProgress":
          case "crewSkins":
          case "goodies":
          case "groups":
          case "tmanToken":
          case "battlePassSelectToken":
          case "pet":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${a}`;
          case "crewBooks":
            return `R.images.gui.maps.icons.crewBooks.books.${l}.${a}`;
          case "dogTagComponents":
            return Lh(i, l, a);
          case "dossier_badge":
            return `R.images.gui.maps.icons.quests.bonuses.badges.${u}.${a}`;
          case "dossier_achievement":
            return `R.images.gui.maps.icons.achievement.${u}.${a}`;
          case "xp":
          case "xpFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.exp`;
          case "creditsFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.credits`;
          case "tankmenXPFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.tankmenXP`;
          case "dailyXPFactor":
          case "freeXPFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.freeXP`;
          case "premiumTank":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.vehicles`;
          case "styleProgressToken":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.style_3d`;
          case "collectionItem":
            return `R.images.gui.maps.icons.collectionItems.${u}.${a}`;
          default:
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${n}`;
        }
      }),
      (qh = (e, t) => ({ args: e, contentId: t })),
      (Vh = [Ph.Small, Ph.Big]),
      (Gh = (e, t) => {
        if (void 0 === t || !Vh.includes(e)) return null;
        switch (t) {
          case Ih.BATTLE_BOOSTER:
          case Ih.BATTLE_BOOSTER_REPLACE:
            return Nh.BATTLE_BOOSTER;
        }
      }),
      (Qh = (e) => {
        if (void 0 === e) return null;
        switch (e) {
          case Ih.BATTLE_BOOSTER:
            return Mh.BATTLE_BOOSTER;
          case Ih.BATTLE_BOOSTER_REPLACE:
            return Mh.BATTLE_BOOSTER_REPLACE;
          case Ih.BUILT_IN_EQUIPMENT:
            return Mh.BUILT_IN_EQUIPMENT;
          case Ih.EQUIPMENT_PLUS:
            return Mh.EQUIPMENT_PLUS;
          case Ih.EQUIPMENT_TROPHY_BASIC:
            return Mh.EQUIPMENT_TROPHY_BASIC;
          case Ih.EQUIPMENT_TROPHY_UPGRADED:
            return Mh.EQUIPMENT_TROPHY_UPGRADED;
          case Ih.EQUIPMENT_MODERNIZED_UPGRADED_1:
            return Mh.EQUIPMENT_MODERNIZED_UPGRADED_1;
          case Ih.EQUIPMENT_MODERNIZED_UPGRADED_2:
            return Mh.EQUIPMENT_MODERNIZED_UPGRADED_2;
          case Ih.EQUIPMENT_MODERNIZED_UPGRADED_3:
            return Mh.EQUIPMENT_MODERNIZED_UPGRADED_3;
          case Ih.PROGRESSION_STYLE_UPGRADED_1:
            return Mh.PROGRESSION_STYLE_UPGRADED_1;
          case Ih.PROGRESSION_STYLE_UPGRADED_2:
            return Mh.PROGRESSION_STYLE_UPGRADED_2;
          case Ih.PROGRESSION_STYLE_UPGRADED_3:
            return Mh.PROGRESSION_STYLE_UPGRADED_3;
          case Ih.PROGRESSION_STYLE_UPGRADED_4:
            return Mh.PROGRESSION_STYLE_UPGRADED_4;
          case Ih.PROGRESSION_STYLE_UPGRADED_5:
            return Mh.PROGRESSION_STYLE_UPGRADED_5;
          case Ih.PROGRESSION_STYLE_UPGRADED_6:
            return Mh.PROGRESSION_STYLE_UPGRADED_6;
          case Ih.ATTACHMENT_RARE:
            return Mh.ATTACHMENT_RARE;
          case Ih.ATTACHMENT_EPIC:
            return Mh.ATTACHMENT_EPIC;
          case Ih.ATTACHMENT_LEGENDARY:
            return Mh.ATTACHMENT_LEGENDARY;
        }
      }),
      (Hh = (e, n) => {
        const s = t.resolve("intl");
        if (void 0 === e) return null;
        switch (n) {
          case Sh.MULTI: {
            const t = Number(e);
            return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
          }
          case Sh.CURRENCY:
          case Sh.NUMBER:
            return s.formatNumber(s.numberFormats[0] || "integral", Number(e));
          case Sh.PREMIUM_PLUS: {
            const t = Number(e);
            return isNaN(t) ? e : null;
          }
          default:
            return e;
        }
      }));
  }),
  ag = l(() => {
    Wh = {
      base__s24x24: "Reward_base__s24x24_954b5cee",
      base__s48x48: "Reward_base__s48x48_21f091ec",
      base__small: "Reward_base__small_3eddf28d",
      base__s80x80: "Reward_base__s80x80_21f091ec",
      base__big: "Reward_base__big_e23f2c77",
      base__s128x100: "Reward_base__s128x100_1e08e04b",
      base__s180x135: "Reward_base__s180x135_93fc57c",
      base__s232x174: "Reward_base__s232x174_2904ea89",
      base__s296x222: "Reward_base__s296x222_52f0615b",
      base__s400x300: "Reward_base__s400x300_a8627e1b",
      base__s600x450: "Reward_base__s600x450_e27f3852",
      base__s300x300: "Reward_base__s300x300_b3d79936",
      base__s450x450: "Reward_base__s450x450_8b0abaf7",
      base: "Reward_d65e1e12",
      base__dynamicBox: "Reward_base__dynamicBox_45d7782b",
      tooltipWrapper: "Reward_tooltipWrapper_75b925a5",
      icon: "Reward_icon_e152f13b",
      overlay: "Reward_overlay_8cbe65c9",
      highlight: "Reward_highlight_f1cd08e0",
      image__s24x24: "Reward_image__s24x24_954b5cee",
      image__s48x48: "Reward_image__s48x48_21f091ec",
      image__small: "Reward_image__small_3eddf28d",
      image__s80x80: "Reward_image__s80x80_21f091ec",
      image__big: "Reward_image__big_e23f2c77",
      image__s128x100: "Reward_image__s128x100_1e08e04b",
      image__s180x135: "Reward_image__s180x135_93fc57c",
      image__s232x174: "Reward_image__s232x174_2904ea89",
      image__s296x222: "Reward_image__s296x222_52f0615b",
      image__s400x300: "Reward_image__s400x300_a8627e1b",
      image__s600x450: "Reward_image__s600x450_e27f3852",
      image__s300x300: "Reward_image__s300x300_b3d79936",
      image__s450x450: "Reward_image__s450x450_8b0abaf7",
      image: "Reward_image_810ec3a2",
      image__fixedBox: "Reward_image__fixedBox_e45bdd8a",
      info: "Reward_info_26d38c48",
      info__multi: "Reward_info__multi_465d34bd",
      info__credits: "Reward_info__credits_1643219",
      info__gold: "Reward_info__gold_c751be5d",
      info__crystal: "Reward_info__crystal_18ccfdd0",
      info__premiumTank: "Reward_info__premiumTank_7862152",
      title: "Reward_title_fbcf4b5",
      timer: "Reward_timer_22ba7b8b",
    };
  }),
  og = l(() => {
    (jn(),
      (Yh = /* @__PURE__ */ c(sg(), 1)),
      ru(),
      ng(),
      rg(),
      ag(),
      (Xh = zs()),
      (Zh = t.resolve("images")),
      (Kh = new Map([
        [Ph.S24x24, Ph.Small],
        [Ph.S48x48, Ph.Small],
      ])),
      (Jh = ({
        name: e,
        image: t,
        isPeriodic: n = !1,
        isFixedBoxSize: s = !0,
        size: r = Ph.Big,
        special: a,
        value: o,
        valueType: i,
        title: l,
        style: u,
        className: c,
        classNames: d,
        tooltipArgs: p,
        periodicIconTooltipArgs: m,
      }) => {
        const f = Kh.has(r) ? Kh.get(r) : r,
          h = Gh(r, a),
          g = Qh(a),
          _ = Hh(o, i),
          b = xl({
            contentId: p?.contentId ?? 0,
            args: p?.args,
            resId: p?.resId,
            decoratorId: p?.decoratorId,
          }),
          y = El({ header: m?.header, body: m?.body }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Xh.jsxs)("div", {
          className: (0, Yh.default)(Wh.base, Wh[`base__${r}`], !s && Wh.base__dynamicBox, c),
          style: u,
          ...b,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Xh.jsxs)(Xh.Fragment, {
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, Xh.jsxs)("div", {
                  className: (0, Yh.default)(
                    Wh.image,
                    s ? Wh.image__fixedBox : Wh[`image__${r}`],
                    d?.image,
                  ),
                  children: [
                    h &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Xh.jsx)("div", {
                        className: (0, Yh.default)(Wh.highlight, d?.highlight),
                        style: {
                          backgroundImage: `url(${Zh.readOrEmpty(`quests.bonuses.${f}.${h}_highlight`)})`,
                        },
                      }),
                    t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Xh.jsx)("div", {
                        className: (0, Yh.default)(Wh.icon, d?.rewardIcon),
                        style: { backgroundImage: `url(${t})` },
                      }),
                    g &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Xh.jsx)("div", {
                        className: (0, Yh.default)(Wh.overlay, d?.overlay),
                        style: {
                          backgroundImage: `url(${Zh.readOrEmpty(`quests.bonuses.${f}.${g}_overlay`)})`,
                        },
                      }),
                  ],
                }),
                _ &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Xh.jsx)("div", {
                    className: (0, Yh.default)(
                      Wh.info,
                      Wh[`info__${e}`],
                      i === Sh.MULTI && Wh.info__multi,
                      d?.info,
                    ),
                    children: _,
                  }),
                l &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Xh.jsx)("div", {
                    className: Wh.title,
                    children: l,
                  }),
              ],
            }),
            n &&
              /* @__PURE__ */ /* @__PURE__ */ (0, Xh.jsx)("div", {
                className: (0, Yh.default)(Wh.timer, d?.periodicIcon),
                ...y,
              }),
          ],
        });
      }));
  });
var ig,
  lg,
  ug,
  cg,
  dg,
  pg,
  mg,
  fg,
  hg,
  gg = l(() => {
    (jn(),
      Gp(),
      fp(),
      Pp(),
      (eg = Object.fromEntries(Object.entries(pp).map(([e]) => [e, (e) => e]))));
  }),
  _g = l(() => {
    ig = {
      base: "RewardsList_b956755b",
      base__vertical: "RewardsList_base__vertical_59db3c9f",
      reward: "RewardsList_reward_fc200613",
      reward__vertical: "RewardsList_reward__vertical_5f09c6e0",
      boxRewardClassName: "RewardsList_boxRewardClassName_882c908d",
    };
  }),
  bg = l(() => {
    (jn(),
      (lg = /* @__PURE__ */ c(sg(), 1)),
      (ug = /* @__PURE__ */ c(us(), 1)),
      gg(),
      Bp(),
      ng(),
      og(),
      _g(),
      (cg = zs()),
      (dg = { [Ph.S24x24]: Ph.Small, [Ph.S48x48]: Ph.Small }),
      (pg = (0, ug.memo)(function ({
        data: e,
        isFixedBoxSize: n,
        size: s = Ph.Big,
        isVertical: r = !1,
        count: a,
        classMix: o,
        rewardItemClassMix: i,
        boxRewardTooltip: l,
        boxRewardValue: u,
        boxRewardClassName: c,
        boxRewardClassNames: d,
      }) {
        const p = t.resolve("strings"),
          m = t.resolve("images"),
          f =
            "number" == typeof a && a < e.length
              ? `${m.readOrEmpty(`quests.bonuses.${dg[s] ?? s}.default`)}`
              : void 0,
          h =
            u ||
            (function (e, t = {}) {
              const n = ap(e, jp);
              return String(kp(n, eg, t));
            })(Mp(p.readOrEmpty("tooltips.quests.awards.additional.bottom")), {
              count: e.length - (a || 0),
            }); /* @__PURE__ */ /* @__PURE__ */
        return (0, cg.jsx)("div", {
          className: (0, lg.default)(ig.base, r && ig.base__vertical, o),
          children:
            void 0 !== f
              ? /* @__PURE__ */ /* @__PURE__ */ (0, cg.jsxs)(cg.Fragment, {
                  children: [
                    e
                      .slice(0, a)
                      .map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, cg.jsx)(
                          "div",
                          {
                            className: (0, lg.default)(ig.reward, r && ig.reward__vertical, i),
                            children: /* @__PURE__ */ /* @__PURE__ */ (0, cg.jsx)(Jh, {
                              size: s,
                              isFixedBoxSize: n,
                              ...e,
                            }),
                          },
                          t,
                        ),
                      ),
                    /* @__PURE__ */ /* @__PURE__ */ (0, cg.jsx)("div", {
                      className: (0, lg.default)(ig.reward, r && ig.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, cg.jsx)(Jh, {
                        name: "more",
                        isFixedBoxSize: n,
                        image: f,
                        size: s,
                        value: h,
                        tooltipArgs: l,
                        className: (0, lg.default)(ig.boxRewardClassName, c),
                        classNames: d,
                      }),
                    }),
                  ],
                })
              : e.map((e, t) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, cg.jsx)(
                    "div",
                    {
                      className: (0, lg.default)(ig.reward, r && ig.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, cg.jsx)(Jh, {
                        size: s,
                        isFixedBoxSize: n,
                        ...e,
                      }),
                    },
                    t,
                  ),
                ),
        });
      })));
  }),
  yg = l(() => {
    (og(), bg());
  });
function vg({
  bonuses: e,
  size: t,
  resId: n,
  boxRewardTooltipArgs: s,
  maxRewardsCount: r,
  questId: a,
  ...o
}) {
  const i = (0, mg.useMemo)(
      () =>
        tn(e, (e) => ({
          size: t,
          name: e.name,
          image: zh(e, t),
          value: e.value,
          valueType: $h(e.name),
          special: "overlayType" in e && hg(e.overlayType) ? e.overlayType : void 0,
          tooltipArgs: {
            ...qh(
              { tooltipId: a ? `${a}:${e.tooltipId}` : e.tooltipId, name: e.name },
              Number(e.tooltipContentId) ||
                R.views.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                  "resId",
                ),
            ),
            resId: n,
          },
        })),
      [e, t, n, a],
    ),
    l = void 0 === r ? e.length : r <= 1 ? 1 : e.length <= r ? r : r - 1,
    u = (0, mg.useMemo)(
      () =>
        s || {
          contentId: R.views.lobby.tooltips.AdditionalRewardsTooltip("resId"),
          args: { showFromIndex: l },
          resId: n,
        },
      [l, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, fg.jsx)(pg, { ...o, data: i, count: l, boxRewardTooltip: u, size: t });
}
var wg,
  xg,
  Eg,
  Rg,
  Tg,
  Cg,
  kg,
  Pg,
  Sg,
  Ig = l(() => {
    ((mg = /* @__PURE__ */ c(us())),
      yg(),
      ng(),
      rg(),
      Kn(),
      (fg = zs()),
      (hg = (e) =>
        !("string" != typeof e || !Object.values(Ih).includes(e)) ||
        (console.warn(`Invalid overlayType value: ${e}`), !1)));
  }),
  Ng = l(() => {
    wg = {
      glowContainer: "AnimatedRewards_glowContainer_82630782",
      base: "AnimatedRewards_c981a355",
      rewardsWrapper: "AnimatedRewards_rewardsWrapper_11b576b3",
      glow: "AnimatedRewards_glow_3a2cd010",
      glowImage: "AnimatedRewards_glowImage_4ecce597",
    };
  }),
  Mg = l(() => {
    (Ki(),
      (xg = /* @__PURE__ */ c(us())),
      Hc(),
      Kn(),
      Ig(),
      Ng(),
      (Eg = zs()),
      (Rg = re.cubicBezier(0.33, 0, 0.67, 1)),
      (Tg = re.cubicBezier(0.23, 0, 0.57, 1)),
      (Cg = (0, xg.forwardRef)(function (
        {
          animationRef: e,
          immediateAnimation: t,
          maxRewardsCount: n,
          bonuses: s,
          boxRewardTooltipArgs: r,
          className: a,
          classNames: o,
          ...i
        },
        l,
      ) {
        const u = Xo(),
          [c] = Ci(() => ({
            ref: e,
            from: { opacity: 0, scale: 0.6 },
            to: async (e) => {
              (await e({ opacity: 1, scale: 0.8, config: { duration: 330, easing: Rg } }),
                u.start(),
                await e({ opacity: 0, scale: 1, config: { duration: 330, easing: Rg } }));
            },
          })),
          [d] = Ci(() => ({
            ref: u,
            immediate: t,
            from: { opacity: 1 },
            to: { opacity: 0.4, config: { duration: 330, easing: Tg } },
          }));
        return (
          (0, xg.useEffect)(() => {
            t && (e?.pause(), e?.start({ immediate: !0, to: { opacity: 0, scale: 1 } }), u.start());
          }, [t]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Eg.jsxs)("div", {
            ref: l,
            className: se(wg.base, a),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Eg.jsx)(Gi.div, {
                style: d,
                className: se(wg.rewardsWrapper, o?.rewardsWrapper),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Eg.jsx)(vg, {
                  ...i,
                  maxRewardsCount: n,
                  bonuses: s,
                  boxRewardTooltipArgs: r,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Eg.jsx)("div", {
                className: se(wg.glowContainer, o?.glowContainer),
                children: vn(n ? Math.min(n, s.length) : s.length, (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Eg.jsx)(
                    Gi.div,
                    {
                      style: c,
                      className: wg.glow,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Eg.jsx)(
                        qc,
                        { path: "post_battle.progression.reward_glow", className: wg.glowImage },
                        e,
                      ),
                    },
                    e,
                  ),
                ),
              }),
            ],
          })
        );
      })));
  });
function Ag({
  completed: e,
  rewardsGlowRef: t,
  bonuses: n,
  maxRewardsCount: s,
  rewardsTooltipResId: r,
  boxRewardTooltipContentId: a,
  immediateAnimation: o,
  questId: i,
  level: l,
  chapter: u,
  rewardType: c,
  className: d,
  rewardItemClassName: p,
}) {
  const m = (0, kg.useMemo)(
      () =>
        (function ({ limit: e, rewardsTooltipResId: t, boxRewardTooltipContentId: n, ...s }) {
          return {
            contentId: n ?? Sg.read((e) => e.lobby.tooltips.AdditionalRewardsTooltip("resId")),
            args: { showFromIndex: e - 1, ...s },
            resId: t,
          };
        })({
          limit: s,
          rewardsTooltipResId: r,
          boxRewardTooltipContentId: a,
          rewardType: c,
          level: l ? l - 1 : void 0,
          chapter: u,
          questId: i,
        }),
      [s, r, a, c, l, u, i],
    ),
    f = {
      bonuses: n,
      questId: i,
      maxRewardsCount: s,
      size: Ph.Small,
      resId: r,
      boxRewardTooltipArgs: m,
      rewardItemClassMix: p,
    };
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Pg.jsx)(Cg, {
        ...f,
        animationRef: t,
        immediateAnimation: o,
        className: d,
        classNames: { glowContainer: d },
      })
    : /* @__PURE__ */ /* @__PURE__ */ (0, Pg.jsx)(vg, { ...f, classMix: d });
}
var Dg,
  jg,
  Og,
  Bg,
  $g,
  Fg,
  Ug,
  Lg,
  zg = l(() => {
    (jn(),
      (kg = /* @__PURE__ */ c(us())),
      ng(),
      Ig(),
      Mg(),
      (Pg = zs()),
      (Sg = t.resolve("views")));
  }),
  qg = l(() => {
    Dg = { base: "CompletedMark_fc4eee08", glow: "CompletedMark_glow_33775180" };
  }),
  Vg = l(() => {
    (Ki(),
      (jg = /* @__PURE__ */ c(us())),
      (Og = $c()),
      Hc(),
      Yl(),
      Kn(),
      qg(),
      (Bg = zs()),
      ($g = re.cubicBezier(1, 0, 0.95, 1)),
      (Fg = re.cubicBezier(0.45, 0, 0.52, 1)),
      (Ug = (0, jg.forwardRef)(function (
        {
          target: e,
          animationRef: t,
          className: n,
          path: s,
          width: r,
          height: a,
          glow: o,
          springProps: i,
          style: l,
          classNames: u,
          onGlowRest: c,
          ...d
        },
        p,
      ) {
        const m = (0, jg.useRef)(i),
          f = Dl(),
          h = (0, Og.useAdaptive)(
            {
              icon: { width: 24, height: 24, path: "post_battle.progression.done_24x24" },
              glow: { width: 48, height: 48, path: "post_battle.progression.done_glow_24x24" },
            },
            {
              large: {
                icon: { width: 32, height: 32, path: "post_battle.progression.done_32x32" },
                glow: { width: 64, height: 64, path: "post_battle.progression.done_glow_32x32" },
              },
            },
          ),
          [g, _] = Ci(() => ({ from: { opacity: 0 } })),
          [b] = Ci(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: $g },
                immediate: m.current?.immediate,
                onStart: () => {
                  !0 !== m.current?.immediate &&
                    f.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: $g },
                immediate: m.current?.immediate,
              },
            ],
            onRest: () => {
              _.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Fg } },
                  { opacity: 0, config: { duration: 160, easing: Fg } },
                ],
                onRest: c,
              });
            },
            ...m,
          }));
        return (
          (0, jg.useEffect)(() => {
            m.current = i;
          }, [i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsxs)("div", {
            className: se(Dg.base, n),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)(Gi.div, {
                style: g,
                className: se(Dg.glow, u?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)(qc, {
                  width: o?.width ?? h.glow.width,
                  height: o?.height ?? h.glow.height,
                  path: o?.path ?? h.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)(Gi.div, {
                ...d,
                style: { ...b, ...l },
                ref: p,
                className: u?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)(qc, {
                  width: r ?? h.icon.width,
                  height: a ?? h.icon.height,
                  path: s ?? h.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (0, jg.forwardRef)(function ({ path: e, width: t, height: n, ...s }, r) {
        const a = (0, Og.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Bg.jsx)(qc, {
          ...s,
          ref: r,
          width: t ?? a.size,
          height: n ?? a.size,
          path: e ?? a.path,
        });
      }));
  });
function Gg({ value: e, questType: t, className: n }) {
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Lg.jsx)("div", {
        className: se(
          ph.iconImage,
          ph.iconImage__regular,
          t === ts.PREMIUM && ph.iconImage__gold,
          n,
        ),
        style: { backgroundImage: `url(${e})` },
      })
    : null;
}
var Qg,
  Hg,
  Wg,
  Yg,
  Xg,
  Zg = l(() => {
    (ls(), Kn(), wh(), (Lg = zs()));
  }),
  Kg = l(() => {
    /* @__PURE__ */ (c(us()),
      (Qg = zs()),
      (Hg = (e) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Qg.jsx)("svg", {
          width: 13,
          height: 7,
          viewBox: "0 0 13 7",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Qg.jsx)("path", {
            d: "M9 7L13 3.49026L9 0V2.98374L0 3V4H9V7Z",
            fill: "#454443",
          }),
        })));
  });
function Jg(e) {
  return "none" === e.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Yg.jsx)("div", {
        className: se(ph.separator, ph.separator__none, e.className),
      })
    : "union" === e.type
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Yg.jsx)("div", {
          className: se(ph.separator, ph.separator__union, e.className),
        })
      : "or" === e.type
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Yg.jsxs)("div", {
            className: se(ph.separator, ph.separator__or, e.className),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Yg.jsx)(Hg, {
                width: 16,
                height: 16,
                className: ph.invertedArrow,
              }),
              Xg.readOrEmpty("battle_results.conditions.type.or"),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Yg.jsx)(Hg, { width: 16, height: 16, className: ph.arrow }),
            ],
          })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Yg.jsx)("div", {
            className: se(ph.separator, ph.separator__and, e.className),
            children: Xg.readOrEmpty("battle_results.conditions.type.and"),
          });
}
function e_(e) {
  if (!e.children) return null;
  const t = Wg.Children.toArray(e.children); /* @__PURE__ */ /* @__PURE__ */
  return (0, Yg.jsx)(Yg.Fragment, {
    children: nn(
      t,
      (e) => null != e,
      (t, n) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Yg.jsxs)(
          Wg.Fragment,
          { children: [n > 0 && /* @__PURE__ */ /* @__PURE__ */ (0, Yg.jsx)(Jg, { ...e }), t] },
          n,
        ),
    ),
  });
}
var t_,
  n_,
  s_,
  r_,
  a_,
  o_,
  i_,
  l_,
  u_ = l(() => {
    (jn(),
      (Wg = /* @__PURE__ */ c(us())),
      Kn(),
      Kg(),
      wh(),
      (Yg = zs()),
      (Xg = t.resolve("strings")));
  });
function c_(e) {
  return "item" === e.type ? 1 : e.groups.reduce((e, t) => e + c_(t), 0);
}
function d_(e) {
  if ("item" === e.type) return e.condition?.icon;
  for (const t of e.groups) {
    const e = d_(t);
    if (e) return e;
  }
}
function p_(e) {
  const t = e.value;
  return "item" === t.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)(
        yh.Condition,
        {
          value: t.condition,
          completed: e.completed,
          questsAmount: e.questsAmount,
          guiDisabledDescription: e.guiDisabledDescription,
          rewardsGlowRef: e.rewardsGlowRef,
          completedMarkRef: e.completedMarkRef,
          progressBarTarget: e.progressBarTarget,
          multiQuest: e.multiQuest,
          animation: e.animation,
          lastCondition: e.lastCondition,
        },
        t.index,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)(e_, {
        type: t.separate,
        children: nn(
          t.groups,
          (e) => "items" === e.type || e.index < r_,
          (n, s) =>
            /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)(
              p_,
              {
                value: n,
                completed: e.completed,
                questsAmount: e.questsAmount,
                guiDisabledDescription: e.guiDisabledDescription,
                rewardsGlowRef: e.rewardsGlowRef,
                completedMarkRef: e.completedMarkRef,
                progressBarTarget: e.progressBarTarget,
                multiQuest: t.groups.length > 1,
                animation: e.animation,
                lastCondition: s === t.groups.length - 1,
              },
              s,
            ),
        ),
      });
}
var m_,
  f_,
  h_ = l(() => {
    (Ki(),
      (t_ = /* @__PURE__ */ c(us())),
      (n_ = $c()),
      Kn(),
      zg(),
      Vg(),
      tg(),
      vh(),
      Zg(),
      u_(),
      wh(),
      (s_ = zs()),
      (r_ = 5),
      (a_ = { 1: 5, 2: 5, 3: 3 }),
      (i_ = {
        default: { path: `${(o_ = "R.images.gui.maps.icons.post_battle.general_quest")}_32` },
        medium: { path: o_ },
      }),
      (l_ = (0, t_.memo)(function (e) {
        const t = Xo(),
          n = Xo(),
          { animation: s, immediateAnimation: r } = dh(),
          { icon: a, questsAmount: o } = (0, t_.useMemo)(() => {
            const t = c_(e.value);
            return { icon: t > 1 ? (e.generalIcon ?? i_) : (d_(e.value) ?? i_), questsAmount: t };
          }, [e.generalIcon, e.value]),
          i = (0, n_.useAdaptive)(a.default, a),
          l = a_[o] ?? 0,
          u =
            o > 3
              ? "groups__manyQuests"
              : 3 === o
                ? "groups__threeQuests"
                : "groups__twoQuests"; /* @__PURE__ */ /* @__PURE__ */
        return (0, s_.jsxs)("div", {
          className: se(ph.groups, o > r_ - 1 && ph.groups__overflow, o > 1 && ph[u]),
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)("div", {
              className: ph.iconContainer,
              children: e.completed
                ? /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)(Ug, {
                    animationRef: t,
                    className: ph.completedMark,
                    classNames: { icon: ph.completedMarkIcon },
                    springProps: { immediate: r, delay: 170 },
                  })
                : /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)(Gg, {
                    value: i.path,
                    questType: e.questType,
                    className: e.iconClassName,
                  }),
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)("div", {
              className: ph.questsWithRewards,
              children: /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsxs)(e_, {
                type: e.separate ?? "none",
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)("div", {
                    className: ph.questsContainer,
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)(p_, {
                      value: e.value,
                      completed: e.completed,
                      questsAmount: o,
                      guiDisabledDescription: e.guiDisabledDescription,
                      rewardsGlowRef: n,
                      completedMarkRef: t,
                      progressBarTarget: e.progressBarTarget,
                      animation: r || s,
                    }),
                  }),
                  l > 1 &&
                    /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsxs)(s_.Fragment, {
                      children: [
                        /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)("div", { className: ph.gap }),
                        /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)("div", {
                          className: ph.rewardsContainer,
                          children: /* @__PURE__ */ /* @__PURE__ */ (0, s_.jsx)(Ag, {
                            completed: e.completed,
                            rewardsGlowRef: n,
                            immediateAnimation: r,
                            bonuses: e.bonuses,
                            maxRewardsCount: l,
                            rewardsTooltipResId: e.rewardsTooltipResId,
                            questId: e.questId,
                            className: ph.rewards,
                            rewardItemClassName: ph.reward,
                          }),
                        }),
                      ],
                    }),
                ],
              }),
            }),
          ],
        });
      })));
  });
function g_({ completed: e, progress: t, animation: n, immediateAnimation: s, target: r, ...a }) {
  const o = Dl(),
    i = (0, m_.useMemo)(
      () => ({ completed: e, animation: n, immediateAnimation: s }),
      [e, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, f_.jsx)(eh.Provider, {
    value: i,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, f_.jsx)(lm, {
      ...a,
      onMouseEnter: (e) => {
        (a.onMouseEnter?.(e),
          !0 !== a.disabled &&
            o.play("mouse-enter", { target: r || "mission-progress:mission-card", original: e }));
      },
      progressionCountProps: t,
      className: se(ph.base, e && ph.base__completed, a.className),
      classNames: { content: ph.cardContent, ...a.classNames },
    }),
  });
}
var __,
  b_,
  y_,
  v_,
  w_,
  x_,
  E_,
  R_ = l(() => {
    ((m_ = /* @__PURE__ */ c(us())),
      Yl(),
      Kn(),
      cm(),
      tg(),
      vh(),
      h_(),
      u_(),
      wh(),
      (f_ = zs()),
      vh(),
      (g_.Content = yh),
      (g_.Groups = l_),
      (g_.Separators = e_));
  }),
  T_ = l(() => {
    __ = { divider: "DailyQuests_divider_ac8bb1b5" };
  }),
  C_ = l(() => {
    (jn(),
      (b_ = Bc()),
      (y_ = /* @__PURE__ */ c(us())),
      Yl(),
      Kn(),
      ad(),
      R_(),
      Oc(),
      T_(),
      (v_ = zs()),
      (w_ = t.resolve("strings")),
      (x_ = (0, b_.observer)(function ({ target: e, animation: t, immediateAnimation: n }) {
        const { model: s, controls: r } = Tc(),
          a = Dl(); /* @__PURE__ */ /* @__PURE__ */
        return (0, v_.jsx)(g_, {
          target: e,
          title: w_.readOrEmpty("user_missions.hub.basic_missions.daily.title"),
          onButtonAction: r.navigate,
          onClick: function (t) {
            (a.play("click", { target: e, original: t }), r.navigate());
          },
          animation: t,
          immediateAnimation: n,
          actionTooltipParams: { body: w_.readOrEmpty("battle_results.progression.linkBtn.info") },
          children: /* @__PURE__ */ /* @__PURE__ */ (0, v_.jsx)("div", {
            children: tn(s.quests(), (e, t, n) =>
              /* @__PURE__ */ /* @__PURE__ */ (0, v_.jsxs)(
                y_.default.Fragment,
                {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, v_.jsx)(g_.Groups, { ...e }),
                    n.length - 1 !== t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, v_.jsx)(Yc, {
                        classNames: { base: __.divider },
                      }),
                  ],
                },
                e.questId,
              ),
            ),
          }),
        });
      })));
  }),
  k_ = l(() => {
    (Oc(), C_());
  }),
  P_ = l(() => {
    E_ = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  });
var S_ = l(() => {});
function I_(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const n = document.styleSheets.item(t);
    if (n.ownerNode === e) return n;
  }
}
function N_(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function M_(e) {
  const [t, n] = (function (e) {
      const t = `css-plugin-${e.replaceAll("/", "_").replaceAll(":", "").replaceAll(".", "_")}`,
        n = document.querySelector(`#${t}`);
      if (n instanceof HTMLLinkElement) return [n, !1];
      const s = document.createElement("link");
      return (
        (s.crossOrigin = "anonymous"),
        (s.href = e),
        (s.rel = "stylesheet"),
        (s.id = t),
        document.head.appendChild(s),
        [s, !0]
      );
    })(e),
    s = (function () {
      let e = Bt,
        t = Bt;
      const n = new Promise((n, s) => {
        ((t = n), (e = s));
      });
      return {
        then: n.then.bind(n),
        catch: n.catch.bind(n),
        finally: n.finally.bind(n),
        reject: e,
        resolve: t,
      };
    })(),
    r = document.createElement("style");
  document.body.appendChild(r);
  const a = new $t();
  return (
    n
      ? a.add(
          Ut(t, "load", () => {
            s.resolve(t);
          }),
        )
      : Vt(e)
          .then((e) => e.text())
          .then((e) => {
            const n = I_(t);
            if (!n) throw new Error(`Can't find sheets for ${t}`);
            (N_(n),
              (function (e, t) {
                const n = (function (e) {
                  const t = [];
                  let n = 0,
                    s = 0,
                    r = !1,
                    a = !1;
                  for (let o = 0; o < e.length; o++) {
                    const i = e[o],
                      l = e[o + 1];
                    if (a || "/" !== i || "*" !== l) {
                      if (r && "*" === i && "/" === l) ((r = !1), o++, (n = o + 1));
                      else if (
                        !r &&
                        (a || "@" !== i || ((a = !0), (s = 0)),
                        "{" === i && s++,
                        "}" === i && s--,
                        "}" === i && 0 === s)
                      ) {
                        if (a) (t.push(e.substring(n, o + 1)), (a = !1));
                        else {
                          let s = n;
                          for (; "\n" === e[s] || " " === e[s];) s++;
                          t.push(e.substring(s, o + 1));
                        }
                        n = o + 1;
                      }
                    } else ((r = !0), o++);
                  }
                  return t.filter((e) => {
                    const t = e.trim();
                    return "" !== t && !t.startsWith("/*");
                  });
                })(e);
                for (const s of n) t.insertRule(s, t.cssRules.length);
              })(e, n),
              s.resolve(t));
          })
          .catch(s.reject),
    a
      .add(
        Ut(t, "error", (t) => {
          (console.error(t), s.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const n = I_(t);
          if (!n)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          N_(n);
        })(e, t);
      }),
    { promise: s, link: t, cleanup: a.dispose }
  );
}
var A_,
  D_ = l(() => {
    (Kn(), S_());
  }),
  j_ = l(() => {});
function O_(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, A_.jsx)(A_.Fragment, { children: e.children });
}
var B_,
  $_ = l(() => {
    (j_(), (A_ = zs()));
  }),
  F_ = l(() => {
    $_();
  });
function U_(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, B_.jsx)(O_, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsx)(Al, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var L_ = l(() => {
  (Yl(), F_(), (B_ = zs()));
});
var z_ = l(() => {}),
  q_ = /* @__PURE__ */ u((e) => {
    (ee(), os(), k_(), P_(), is(), ls(), D_(), Nu(), Gp(), L_(), Yl(), Kn());
    var t = zs();
    z_();
    var n,
      s,
      r,
      a = [ts.EASY, ts.MEDIUM, ts.HARD, ts.BONUS],
      o = new _u().addWithProps(Rc, { options: vc }).addWithProps(U_, {
        soundsOverrides:
          ((n = E_),
          Object.entries(n).reduce(
            (e, [t, n]) => (
              (e[t] = (e) => {
                e && e.target in n ? Be.sound(n[e.target]) : s ? s(t, e) : kl[t]?.(e);
              }),
              e
            ),
            {},
          )),
      });
    function i(e) {
      return o.render(
        /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(x_, {
          target: "mission-progress:daily-quests",
          ...e,
        }),
      );
    }
    e.plugin =
      ((r = async ({ url: e }) => {
        const n = new $t();
        return {
          async init() {
            try {
              var s = (function () {
                var e =
                    "function" == typeof SuppressedError
                      ? SuppressedError
                      : function (e, t) {
                          var n = Error();
                          return (
                            (n.name = "SuppressedError"),
                            (n.error = e),
                            (n.suppressed = t),
                            n
                          );
                        },
                  t = {},
                  n = [];
                function s(e, t) {
                  if (null != t) {
                    if (Object(t) !== t)
                      throw new TypeError(
                        "using declarations can only be used with objects, functions, null, or undefined.",
                      );
                    if (e) var s = t[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
                    if (
                      void 0 === s &&
                      ((s = t[Symbol.dispose || Symbol.for("Symbol.dispose")]), e)
                    )
                      var r = s;
                    if ("function" != typeof s) throw new TypeError("Object is not disposable.");
                    (r &&
                      (s = function () {
                        try {
                          r.call(t);
                        } catch (e) {
                          return Promise.reject(e);
                        }
                      }),
                      n.push({ v: t, d: s, a: e }));
                  } else e && n.push({ d: t, a: e });
                  return t;
                }
                return {
                  e: t,
                  u: s.bind(null, !1),
                  a: s.bind(null, !0),
                  d: function () {
                    var s,
                      r = this.e,
                      a = 0;
                    function o() {
                      for (; (s = n.pop());)
                        try {
                          if (!s.a && 1 === a)
                            return ((a = 0), n.push(s), Promise.resolve().then(o));
                          if (s.d) {
                            var e = s.d.call(s.v);
                            if (s.a) return ((a |= 2), Promise.resolve(e).then(o, i));
                          } else a |= 1;
                        } catch (e) {
                          return i(e);
                        }
                      if (1 === a) return r !== t ? Promise.reject(r) : Promise.resolve();
                      if (r !== t) throw r;
                    }
                    function i(n) {
                      return ((r = r !== t ? new e(n, r) : n), o());
                    }
                    return o();
                  },
                };
              })();
              const o = M_(
                `${(function (e, t = "/") {
                  let n = -1;
                  for (let s = 0; s < e.length; s++) {
                    const r = e[s];
                    if ((r === t && (n = s), "." === r)) return e.slice(0, n);
                  }
                  return e;
                })(e)}/daily_quests.css`,
              );
              (n.add(o.cleanup), await o.promise.catch(console.error));
              const l = ht(vc, { name: "DailyQuestsProgressDataLayer" });
              s.u(((r = l.dispose), { [Symbol.dispose]: r }));
              const u = [],
                c = l.readByPath("dailyQuests"),
                {
                  daily: d,
                  premium: p,
                  epic: m,
                } = (function (e, t, n) {
                  if (Array.isArray(e)) return e.reduce(t, n);
                  let s = n;
                  for (let r = 0; r < e.length; r++) s = t(s, Xt(e, r), r, e);
                  return s;
                })(
                  c,
                  (e, t) => (
                    t.status !== es.Done ||
                      (a.includes(t.level)
                        ? (e.daily = !0)
                        : t.level === ts.PREMIUM
                          ? (e.premium = !0)
                          : t.level === ts.EPIC && (e.epic = !0)),
                    e
                  ),
                  { daily: !1, premium: !1, epic: !1 },
                );
              return (
                m &&
                  u.push({
                    id: Jn(),
                    item: /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)($p, {
                      path: "battle_results.missionsProgress.notificationsTabs.epic",
                    }),
                  }),
                p &&
                  u.push({
                    id: Jn(),
                    item: /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)($p, {
                      path: "battle_results.missionsProgress.notificationsTabs.premium",
                    }),
                  }),
                d &&
                  u.push({
                    id: Jn(),
                    item: /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)($p, {
                      path: "battle_results.missionsProgress.notificationsTabs.daily",
                    }),
                  }),
                {
                  notifications: u,
                  animated: !0,
                  component: i,
                  categoryOrder: 800,
                  completed: d || p || m,
                }
              );
            } catch (o) {
              s.e = o;
            } finally {
              s.d();
            }
            var r;
          },
          async destroy() {
            n.dispose();
          },
        };
      }),
      async (e) => ({ ...(await r(e)), id: e.id }));
  });
export default q_();
