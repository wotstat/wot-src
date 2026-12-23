var e,
  t,
  n = Object.create,
  s = Object.defineProperty,
  r = Object.getOwnPropertyDescriptor,
  a = Object.getOwnPropertyNames,
  o = Object.getPrototypeOf,
  i = Object.prototype.hasOwnProperty,
  l = (e, t) => () => (e && (t = e((e = 0))), t),
  c = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), (e = null)), t.exports),
  u = (e, t, l) => (
    (l = null != e ? n(o(e)) : {}),
    ((e, t, n, o) => {
      if ((t && "object" == typeof t) || "function" == typeof t)
        for (var l, c = a(t), u = 0, d = c.length; u < d; u++)
          ((l = c[u]),
            i.call(e, l) ||
              l === n ||
              s(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(o = r(t, l)) || o.enumerable,
              }));
      return e;
    })(!t && e && e.__esModule ? l : s(l, "default", { value: e, enumerable: !0 }), e)
  ),
  d = /* @__PURE__ */ c((e, t) => {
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
  v,
  y,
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
  return e in v;
}
function N(e, t) {
  return window.formatters.getNumberFormat(t, v[e]);
}
function I(e) {
  return e in y;
}
function M(e, t, n = 2) {
  return window.formatters.getRealFormat(t, y[e], n);
}
function A(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function j(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function D(e) {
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
    })(D(e), D(n)),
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
      (v = { integral: 0, gold: 1 }),
      (y = { fractional: 0, woZeroDigits: 1 }),
      (w = Object.keys(v)),
      (x = Object.keys(y)),
      (E = { full: b.FullTime, short: b.ShortTime }),
      (T = Object.keys(E)),
      (C = {
        isNumberFormat: S,
        formatNumber: N,
        numberFormats: w,
        isRealFormat: I,
        formatReal: M,
        realFormats: x,
        formatDateTime: A,
        dateTimeFormats: b,
        formatTime: j,
        timeFormats: T,
        formatRange: O,
        toUpperCase: (e) => window.systemLocale.toUpperCase(e),
        toLowerCase: (e) => window.systemLocale.toLowerCase(e),
      }));
  }),
  L = l(() => {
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
function U(e, t, n) {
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
            r = U(s, void 0, e.startsWith("R.strings") ? window : this.root);
          return void 0 === r ? ("silent" !== n && h(`Resource not found: ${s}`, n), t()) : r;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = e.startsWith("R.strings") ? e : m(this.prefix, e),
            n = U(t, void 0, e.startsWith("R.strings") ? window : this.root);
          if (void 0 === n) throw new Error(`Resource not found: ${t}`);
          return n;
        }
        plural(e, t) {
          return this.pluralOr(e, t, () => {});
        }
        pluralOr(e, t, n, s = "silent") {
          const r = e.startsWith("R.strings") ? e : m(this.prefix, e),
            a = U(r, t, e.startsWith("R.strings") ? window : this.root);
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
      L(),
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
    p();
  }),
  ne = l(() => {
    te();
  }),
  se = l(() => {
    ((X = "overview"), (Z = "teamScore"), (K = "missionProgress"), (J = "financialReport"));
  });
function re(e) {
  var t,
    n,
    s = "";
  if ("string" == typeof e || "number" == typeof e) s += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var r = e.length;
      for (t = 0; t < r; t++) e[t] && (n = re(e[t])) && (s && (s += " "), (s += n));
    } else for (n in e) e[n] && (s && (s += " "), (s += n));
  return s;
}
function ae() {
  for (var e, t, n = 0, s = "", r = arguments.length; n < r; n++)
    (e = arguments[n]) && (t = re(e)) && (s && (s += " "), (s += t));
  return s;
}
var oe,
  ie = l(() => {});
function le(e, t, n) {
  return 3 * t * (1 - e) ** 2 * e + 3 * n * (1 - e) * e ** 2 + e ** 3;
}
function ce(e, t, n) {
  return 9 * t * (1 - e) ** 2 + 6 * (n - t) * (1 - e) * e + 3 * (1 - n) * e ** 2;
}
var ue = l(() => {
  oe = {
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
    reverseEaseInOutCirc: (e) => 1 - oe.easeInOutCirc(1 - e),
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
          const a = le(r, t, n) - e;
          if (Math.abs(a) < s) return r;
          const o = ce(r, t, n);
          if (Math.abs(o) < s) break;
          r -= a / o;
        }
        return r;
      })(r, e, n);
      return 3 * t * (1 - a) ** 2 * a + 3 * s * (1 - a) * a ** 2 + a ** 3;
    },
  };
});
function de(e) {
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
var pe,
  me,
  fe = l(() => {});
function he(e) {
  return { [pe]: pe, value: e, unit: "millis" };
}
function ge(e) {
  return (0, me[e.unit])(e.value);
}
var _e = l(() => {
    (fe(),
      (pe = Symbol("Duration")),
      he(0),
      (me = {
        millis: (e) => e,
        seconds: (e) => 1e3 * e,
        minutes: (e) => 1e3 * e * 60,
        hours: (e) => 1e3 * e * 60 * 60,
        days: (e) => 1e3 * e * 60 * 60 * 24,
        weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
      }),
      de(function (e, t) {
        return he(ge(e) + ge(t));
      }),
      de(function (e, t) {
        return he(ge(e) - ge(t));
      }),
      de(function (e, t) {
        return he(ge(e) * t);
      }),
      de(function (e, t) {
        return he(ge(e) / t);
      }),
      de(function (e, t) {
        return ge(e) - ge(t);
      }),
      de(function (e, t) {
        return ge(e) === ge(t);
      }),
      de(function (e, t) {
        return ge(e) > ge(t);
      }),
      de(function (e, t) {
        return ge(e) >= ge(t);
      }),
      de(function (e, t) {
        return ge(e) < ge(t);
      }),
      de(function (e, t) {
        return ge(e) <= ge(t);
      }));
  }),
  be = l(() => {
    _e();
  }),
  ve = l(() => {
    (_e(), be());
  }),
  ye = l(() => {
    ve();
  }),
  we = l(() => {
    ye();
  });
var xe = l(() => {}),
  Re = l(() => {
    Date.now() / 1e3;
  });
function Ee(e) {
  return e
    ? (function (e) {
        return window.systemLocale.toUpperCase(e);
      })(e.charAt(0)) + e.slice(1)
    : "";
}
var Te,
  Ce = l(() => {
    xe();
  }),
  ke = l(() => {
    (Re(), (Te = { start: "start", end: "end" }));
  }),
  Pe = l(() => {
    (xe(), ke());
  });
function Se(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
var Ne = l(() => {});
function Ie(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Me,
  Ae = l(() => {});
function je() {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Ie(!1);
  }
  function n() {
    e.enabled && Ie(!0);
  }
  function s() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", n),
          Ie(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", n))
      : Ie(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, n) => (
        (t[n] = (function (t) {
          return (n) => {
            e.listeners += 1;
            const r = `mouse${t}`,
              a = Me[t]((e) => n([e, "outside"]));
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
      e.enabled && Ie(!0);
    },
    disableOutside() {
      e.enabled && Ie(!1);
    },
  };
}
var De = l(() => {
  (Ne(),
    Ae(),
    Se("clientResized"),
    Se("self.onScaleUpdated"),
    Se("clientMinimized"),
    (Me = { down: Se("mousedown"), up: Se("mouseup"), move: Se("mousemove") }),
    je());
});
function Oe(e) {
  engine.call("PlaySound", e);
}
var Be,
  $e,
  Fe,
  Le,
  Ue,
  ze,
  qe,
  Ve,
  Ge,
  Qe,
  He,
  We,
  Ye = l(() => {
    De();
  }),
  Xe = l(() => {
    (Ye(),
      (Be = { highlight: "highlight", click: "play", yes1: "yes1" }),
      ($e = Object.keys(Be).reduce((e, t) => ((e[t] = () => Oe(Be[t])), e), {})),
      (Fe = { ...$e, sound: Oe }));
  }),
  Ze = l(() => {
    (() => {
      let e = 0;
      return () => ++e;
    })();
  }),
  Ke = l(() => {
    Le = { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 };
  }),
  Je = l(() => {
    (Ne(),
      (Ue = () => {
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
      (ze = {
        onTextureFrozen: Se("self.onTextureFrozen"),
        onTextureReady: Se("self.onTextureReady"),
        onDomBuilt: Se("self.onDomBuilt"),
        onLoaded: Se("self.onLoaded"),
        onHitTest: Ue(),
        onDisplayChanged: Se("self.onShowingStatusChanged"),
        onFocusUpdated: Se("self.onFocusChanged"),
        onExternalPaddingsUpdated: Se("self.onPaddingsUpdated"),
        children: {
          onAdded: Se("children.onAdded"),
          onLoaded: Se("children.onLoaded"),
          onRemoved: Se("children.onRemoved"),
          onAttached: Se("children.onAttached"),
          onTextureReady: Se("children.onTextureReady"),
          onRequestPosition: Se("children.requestPosition"),
        },
      }));
  });
function et(e) {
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
var tt,
  nt,
  st = l(() => {
    ((qe = {
      undefined: 0,
      tooltip: 1,
      popover: 2,
      contextMenu: 4,
      move: 16,
      close: 32,
      minimize: 64,
    }),
      (Ve = (e) => {
        const t = [];
        for (const [n, s] of Object.entries(e)) {
          const e = et(s);
          void 0 !== e && t.push({ __Type: "GFValueProxy", name: n, ...e });
        }
        return t;
      }),
      (Ge = (e, t) => {
        const n = "GFViewEventProxy";
        if (void 0 !== t) {
          const { args: s, ...r } = t;
          return void 0 !== s
            ? viewEnv.handleViewEvent({ __Type: n, type: e, ...r, arguments: Ve(s) })
            : viewEnv.handleViewEvent({ __Type: n, type: e, ...r });
        }
        return viewEnv.handleViewEvent({ __Type: n, type: e });
      }),
      (Qe = /* @__PURE__ */ new Map()),
      (He = /* @__PURE__ */ new Map()),
      (We = {
        close(e) {
          Ge("popover" === e ? qe.popover : qe.close);
        },
        closeView() {
          Ge(qe.close);
        },
        minimize() {
          Ge(qe.minimize);
        },
        move(e) {
          Ge(qe.move, { isMouseEvent: !0, on: e });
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
            Ge(qe.popover, {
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
            Ge(qe.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, n = 0, s) {
            (Ge(qe.tooltip, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: s,
            }),
              Qe.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (Ge(qe.tooltip, { contentID: t, decoratorID: n, targetID: e, on: !1 }),
              Qe.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Qe.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, n = 0, s) {
            (Ge(qe.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: s,
            }),
              He.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (Ge(qe.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              on: !1,
              isMouseEvent: !1,
            }),
              He.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(He.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
      }));
  });
function rt(e) {
  e.forEach((e) => {
    const t = nt.get(e);
    t && t.forEach((e) => e(tt.added));
  });
}
function at(e) {
  e.forEach((e) => {
    const t = nt.get(e);
    t && t.forEach((e) => e(tt.removed));
  });
}
var ot = l(() => {
  ((tt = { added: { type: "added" }, removed: { type: "removed" } }),
    (nt = /* @__PURE__ */ new Map()),
    (() => {
      let e = !1;
      return function () {
        if (e && 0 === nt.size)
          return (
            engine.off("subViews.onAdded", rt),
            engine.off("subViews.onRemoved", at),
            void (e = !1)
          );
        !1 === e &&
          nt.size > 0 &&
          (engine.on("subViews.onAdded", rt), engine.on("subViews.onRemoved", at), (e = !0));
      };
    })());
});
var it,
  lt = l(() => {
    (Ye(),
      Ze(),
      Ke(),
      Je(),
      st(),
      ot(),
      Object.keys(Le).reduce(
        (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === Le[t]), e),
        {},
      ));
  });
function ct(e) {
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
var ut = l(() => {
    (window.sharedLayout,
      {
        nodeAdded: ct(
          (it = {
            NodeAdded: "layoutNodeAdded",
            NodeUpdated: "layoutNodeUpdated",
            NodeRemoved: "layoutNodeRemoved",
          }).NodeAdded,
        ),
        nodeUpdated: ct(it.NodeUpdated),
        nodeRemoved: ct(it.NodeRemoved),
      });
  }),
  dt = l(() => {
    (we(), Pe(), Ye(), Xe(), lt(), ut());
  }),
  pt = l(() => {
    (dt(), ut());
  });
var mt,
  ft,
  ht = l(() => {}),
  gt = l(() => {
    mt = class {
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
function _t(
  { initializer: e = !0, rootId: t = 0, getRoot: n = ft, context: s = "model" } = {},
  { name: r = "DataLayer" } = {},
) {
  const a = /* @__PURE__ */ new Map(),
    o = { subscribersNotified: new mt() },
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
  const c = (e) => {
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
  function u(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? a.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, r) => {
      const o = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof r ? `${s}.${r}` : s, t, !0);
      return (a.set(o, n), e && n(c(r), []), o);
    },
    readByPath: c,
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
      const n = c(t);
      return (...t) => {
        n(e(...t));
      };
    },
    createCallbackNoArgs: (e) => {
      const t = c(e);
      return () => {
        t();
      };
    },
    dispose: function () {
      if (0 === t || window.subViews.ids().includes(t)) for (const e of a.keys()) u(e);
      i.then((e) => e());
    },
    unsubscribe: u,
    events: o,
  };
}
var bt = l(() => {
  (pt(), gt(), (ft = (e) => (0 === e ? window : window.subViews.get(e))));
});
function vt(e, t) {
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
var yt,
  wt,
  xt,
  Rt = l(() => {
    gt();
  }),
  Et = l(() => {
    (bt(), Rt());
  }),
  Tt = l(() => {});
function Ct(e, { shallow: t = !0, depth: n = 0, maxDepth: s = 32 } = {}) {
  const r = e,
    a = typeof e;
  if (n > s) throw new Error(`Too deeply nested to copy. Max is ${s}.`);
  if (yt.has(a)) return r;
  if ("function" === a) return;
  if (null === r) return r;
  const o = { depth: n + 1, maxDepth: s };
  if (Array.isArray(r)) return r.map((e) => Ct(e, o));
  if ("object" === a) {
    const s = r.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === s) return e.map((e) => Ct(e.value, o));
    if ("Dict" === s) return;
    if ("UNKNOWN" === s) return;
    if (s.includes(":ViewModel:") || "Object" === s) {
      if (t && 0 === n) {
        const e = {};
        for (const t in r) {
          const n = r[t];
          wt.has(typeof n) && (e[t] = n);
        }
        return e;
      }
      {
        const e = {};
        for (const t in r) {
          const n = r[t],
            s = n?.constructor?.name ?? "UNKNOWN";
          xt.has(s) || "function" == typeof n || (e[t] = Ct(n, o));
        }
        return e;
      }
    }
    const a = {};
    for (const e of Object.keys(r)) "function" != typeof r[e] && (a[e] = Ct(r[e], o));
    return a;
  }
  return (console.error("Incorrect value to clone model", r), r);
}
var kt = l(() => {
    ((yt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (wt = new Set(["number", "string", "boolean", "bigint"])),
      (xt = new Set(["Dict"])));
  }),
  Pt = l(() => {}),
  St = l(() => {}),
  Nt = l(() => {}),
  It = l(() => {}),
  Mt = l(() => {}),
  At = l(() => {}),
  jt = l(() => {
    (Pt(), St(), Nt(), It(), Mt(), At());
  });
var Dt = l(() => {});
function Ot() {}
function Bt(e) {
  return e;
}
function $t() {
  return !1;
}
function Ft() {
  throw new Error("Unreachable absurd brach");
}
var Lt,
  Ut = l(() => {});
function zt(e, t, n, s) {
  return (e.addEventListener(t, n, s), () => e.removeEventListener(t, n, s));
}
var qt = l(() => {
  Lt = class {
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
var Vt = l(() => {
  Ut();
});
var Gt = l(() => {});
var Qt,
  Ht,
  Wt = l(() => {
    ("symbol" != typeof Symbol.dispose &&
      Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
      "symbol" != typeof Symbol.asyncDispose &&
        Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }));
  }),
  Yt = l(() => {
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
        (u.call(d.prototype),
          u.call(f.prototype),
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
      function c(e) {
        var t = new FileReader();
        return (t.readAsArrayBuffer(e), l(t));
      }
      function u() {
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
                return this.blob().then(c);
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
  Xt = l(() => {
    (Yt(), (Qt = fetch));
  });
function Zt(e, t) {
  return e.reduce((e, n) => ({ ...e, [`${t}_${n}`.toUpperCase()]: `${t}${n}` }), {});
}
var Kt,
  Jt = l(() => {
    var e;
    ((Ht = {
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
      ...Zt(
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
      ...Zt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "Digit"),
      ...Zt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "NumPad"),
      ...Zt(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "F"),
      ...Zt(["Multiply", "Divide", "Add", "Subtract", "Decimal"], "Numpad"),
      ...Zt(["Left", "Right", "Up", "Down"], "Arrow"),
      ...Zt(["Up", "Down"], "Page"),
      ...Zt(["Left", "Right"], "Bracket"),
    }),
      new Set(Object.values(Ht)));
  }),
  en = l(() => {}),
  tn = l(() => {});
function nn(e, t) {
  if (!(t >= e.length)) return Array.isArray(e) ? e[t] : e[t]?.value;
}
function sn(e, t) {
  return Array.isArray(e) ? e.map(t) : e.map((e, n, s) => t(e?.value, n, s));
}
function rn(e, t, n) {
  const s = [];
  for (let r = 0; r < e.length; r++) {
    const a = Kt(e, r);
    t(a, r, e) && s.push(n(a, r, e));
  }
  return s;
}
var an = l(() => {
    Kt = nn;
  }),
  on = l(() => {
    an();
  }),
  ln = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  cn = l(() => {
    ln();
  }),
  un = l(() => {}),
  dn = l(() => {}),
  pn = l(() => {}),
  mn = l(() => {}),
  fn = l(() => {}),
  hn = l(() => {}),
  gn = l(() => {}),
  _n = l(() => {}),
  bn = l(() => {});
function vn(e, t) {
  e || console.error(t || "Assertion failed");
}
var yn = l(() => {
  vn.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function wn(e, t, n) {
  return "function" == typeof t
    ? xn(0, e, t)
    : (vn(void 0 !== n, "fn must be defined"), xn(e, t, n));
}
function xn(e, t, n) {
  const s = new Array(t - e);
  for (let r = e; r < t; r++) s[r] = n(r);
  return s;
}
var Rn,
  En,
  Tn = l(() => {
    yn();
  }),
  Cn = l(() => {}),
  kn = l(() => {}),
  Pn = l(() => {}),
  Sn = l(() => {}),
  Nn = l(() => {}),
  In = l(() => {}),
  Mn = l(() => {}),
  An = l(() => {}),
  jn = l(() => {}),
  Dn = l(() => {
    (ne(), ["ko", "no"].includes(t.resolve("langCode")));
  }),
  On = l(() => {}),
  Bn = l(() => {}),
  $n = l(() => {}),
  Fn = l(() => {}),
  Ln = l(() => {}),
  Un = l(() => {}),
  zn = l(() => {});
function qn(e) {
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
function Vn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
      );
  for (const [s] of n) t.push(s);
  return t;
}
function Gn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
      );
  for (const [s] of n) t.push(s);
  return t;
}
function Qn(e) {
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
function Hn(e) {
  return e.split(" ");
}
var Wn,
  Yn = l(() => {
    ((Rn = { zh_cn: qn, zh_sg: qn, zh_tw: qn, ja: Vn, ko: Gn, th: Qn }),
      (En = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Xn = l(() => {}),
  Zn = l(() => {
    (ie(),
      ue(),
      Et(),
      Tt(),
      kt(),
      jt(),
      Dt(),
      pt(),
      Ut(),
      qt(),
      Vt(),
      Gt(),
      Wt(),
      Xt(),
      Jt(),
      on(),
      cn(),
      tn(),
      un(),
      dn(),
      pn(),
      mn(),
      fn(),
      hn(),
      gn(),
      en(),
      _n(),
      bn(),
      Tn(),
      yn(),
      gt(),
      ye(),
      Cn(),
      kn(),
      Pn(),
      Sn(),
      Nn(),
      In(),
      ht(),
      Mn(),
      An(),
      jn(),
      Dn(),
      Ce(),
      Re(),
      On(),
      Bn(),
      $n(),
      Fn(),
      Ln(),
      Un(),
      zn(),
      Yn(),
      Xn());
  });
function Kn() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}
var Jn,
  es,
  ts,
  ns,
  ss = l(() => {
    (se(),
      Zn(),
      (Wn = { overview: X, teamsStatistics: Z, progression: K, financialReport: J }),
      Object.values(Wn));
  }),
  rs = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  as = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  }),
  os = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  });
function is(e) {
  const n = e;
  return (0, Jn.forwardRef)(function (e, s) {
    const r = e,
      a = (0, es.useAdaptive)(r, r.adaptive),
      { path: o, ...i } = a,
      l = a.images ?? t.resolve("images"),
      c = { ...i, ref: s };
    {
      const e = o ? l.readOr(o, ns, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, ts.jsx)(n, { ...c, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, ts.jsx)(n, { ...c, unknown: !0 });
    }
  });
}
var ls,
  cs,
  us,
  ds,
  ps,
  ms,
  fs = l(() => {
    (ne(), (Jn = /* @__PURE__ */ u(rs(), 1)), (es = as()), (ts = os()), (ns = () => {}));
  }),
  hs = l(() => {
    ((ls = /* @__PURE__ */ u(rs(), 1)),
      fs(),
      (cs = os()),
      (us = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, ls.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: n,
            fit: s,
            position: r,
            width: a,
            src: o,
            height: i,
            unselectable: l,
            unknownStyle: c = us,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, cs.jsx)("div", {
            ...u,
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
          unselectable: l,
          ...c
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, cs.jsx)("div", {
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
      (ds = is(
        (0, ls.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: n,
              fit: s,
              position: r,
              width: a,
              src: o,
              height: i,
              unselectable: l,
              unknown: c,
              unknownStyle: u = us,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, cs.jsx)("div", {
              ...d,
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
            unknown: l,
            unselectable: c,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, cs.jsx)("div", {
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
      )),
      is(
        (0, ls.forwardRef)(function (e, t) {
          const {
            width: n,
            height: s,
            src: r,
            unselectable: a,
            unknown: o,
            unknownStyle: i = us,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, cs.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, cs.jsx)("img", {
                ...l,
                ref: t,
                src: r,
                width: n,
                height: s,
              });
        }),
      ));
  }),
  gs = l(() => {
    ps = { base: "Divider_80a19f4b" };
  });
function _s({ classNames: e }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, ms.jsx)("div", {
    className: ae(ps.base, e?.base),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, ms.jsx)(ds, {
      className: e?.image,
      width: "100%",
      height: "100%",
      path: "post_battle.row_divider",
      fit: "cover",
    }),
  });
}
var bs = l(() => {
  (hs(), Zn(), gs(), (ms = os()));
});
function vs(e) {
  return () => {
    Fe.sound(e);
  };
}
var ys,
  ws,
  xs,
  Rs,
  Es = l(() => {
    (Zn(), Ts());
  }),
  Ts = l(() => {
    (Es(),
      (ys = {
        click: vs("play"),
        "hot-key": vs("play"),
        "mouse-enter": vs("highlight"),
        increaseAmount: vs("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: vs("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: vs("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: vs("gui_hangar_progressbar_pointer_drag"),
        close: vs("cancelcloseno"),
        "show-context-menu": vs("tabb"),
        progressSimple: vs("gui_hangar_progressbar_simple"),
        increaseDelta: vs("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: vs("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: vs("gui_hangar_progressbar_delta_max"),
        pointerGrab: vs("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: vs("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function Cs({ severity: e, overrides: t, silent: n = !1, children: s }) {
  const r = (0, ws.useMemo)(() => ({ ...ys, ...t }), [t]),
    a = (0, ws.useMemo)(
      () => ({
        play: function (t, s) {
          if (n) return;
          const a = r[t];
          if (!a) return (void 0 !== e && h(`There is no sound for event: ${t}`, e), void Oe(t));
          a(s);
        },
        settings: { plays: r, severity: e, silent: n },
      }),
      [r, e, n],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, xs.jsx)(Rs.Provider, { value: a, children: s });
}
function ks() {
  const e = (0, ws.useContext)(Rs);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var Ps,
  Ss,
  Ns,
  Is,
  Ms,
  As,
  js = l(() => {
    (_(),
      (ws = /* @__PURE__ */ u(rs())),
      Zn(),
      Ts(),
      (xs = os()),
      (Rs = (0, ws.createContext)(null)));
  }),
  Ds = l(() => {
    (js(), Es(), Ts());
  }),
  Os = l(() => {
    ((Ps = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (Ss = (e) => (t) => {
        e.forEach((e) => Ps(e, t));
      }));
  }),
  Bs = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  $s = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  }),
  Fs = l(() => {
    ((Ns = /* @__PURE__ */ u(rs(), 1)),
      (Is = (e) => {
        const t = (0, Ns.useRef)(void 0);
        return (
          (0, Ns.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  Ls = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  }),
  Us = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  });
function zs(e) {
  const t = (0, Ms.useRef)(e);
  return (
    (0, Ms.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, Ms.useCallback)((...e) => (0, t.current)(...e), As)
  );
}
var qs,
  Vs = l(() => {
    ((Ms = /* @__PURE__ */ u(rs(), 1)), (As = []));
  }),
  Gs = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Vs());
  }),
  Qs = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn(), Gs());
  }),
  Hs = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  Ws = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  Ys = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  });
function Xs(e) {
  (0, qs.useEffect)(() => e, []);
}
var Zs,
  Ks,
  Js,
  er,
  tr,
  nr,
  sr,
  rr,
  ar,
  or,
  ir,
  lr,
  cr,
  ur = l(() => {
    qs = /* @__PURE__ */ u(rs(), 1);
  }),
  dr = l(() => {
    /* @__PURE__ */ (u(rs(), 1), ur());
  }),
  pr = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Vs());
  }),
  mr = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  fr = l(() => {
    Zn();
  }),
  hr = l(() => {
    ((Zs = /* @__PURE__ */ u(rs(), 1)), Zn(), hc(), fr(), os(), (0, Zs.createContext)(void 0));
  }),
  gr = l(() => {
    hr();
  }),
  _r = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn(), gr());
  }),
  br = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  vr = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  });
function yr(e, t) {
  cr ? (t.delete(e), e(0)) : (t.add(e), wr());
}
function wr() {
  ir < 0 && ((ir = 0), "demand" !== Js.frameLoop && or(xr));
}
function xr() {
  ~ir && (or(xr), Js.batchedUpdates(Rr));
}
function Rr() {
  const e = ir;
  ir = Js.now();
  const t = ar(ir);
  (t && (Tr(rr.splice(0, t), (e) => e.handler()), (lr -= t)),
    lr
      ? (tr.flush(),
        Ks.flush(e ? Math.min(64, ir - e) : 16.667),
        nr.flush(),
        er.flush(),
        sr.flush())
      : (ir = -1));
}
function Er() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(n) {
      ((lr += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((lr -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (lr -= t.size),
        Tr(t, (t) => t(n) && e.add(t)),
        (lr += e.size),
        (t = e));
    },
  };
}
function Tr(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      Js.catch(n);
    }
  });
}
var Cr,
  kr,
  Pr,
  Sr,
  Nr,
  Ir,
  Mr,
  Ar,
  jr,
  Dr,
  Or,
  Br,
  $r,
  Fr,
  Lr,
  Ur,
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
  ca,
  ua,
  da,
  pa,
  ma,
  fa,
  ha,
  ga,
  _a,
  ba,
  va,
  ya,
  wa,
  xa,
  Ra,
  Ea,
  Ta,
  Ca,
  ka,
  Pa,
  Sa,
  Na,
  Ia,
  Ma,
  Aa,
  ja,
  Da,
  Oa,
  Ba,
  $a,
  Fa,
  La,
  Ua,
  za,
  qa,
  Va = l(() => {
    ((Ks = Er()),
      (Js = (e) => yr(e, Ks)),
      (er = Er()),
      (Js.write = (e) => yr(e, er)),
      (tr = Er()),
      (Js.onStart = (e) => yr(e, tr)),
      (nr = Er()),
      (Js.onFrame = (e) => yr(e, nr)),
      (sr = Er()),
      (Js.onFinish = (e) => yr(e, sr)),
      (rr = []),
      (Js.setTimeout = (e, t) => {
        const n = Js.now() + t,
          s = () => {
            const e = rr.findIndex((e) => e.cancel == s);
            (~e && rr.splice(e, 1), (lr -= ~e ? 1 : 0));
          },
          r = { time: n, handler: e, cancel: s };
        return (rr.splice(ar(n), 0, r), (lr += 1), wr(), r);
      }),
      (ar = (e) => ~(~rr.findIndex((t) => t.time > e) || ~rr.length)),
      (Js.cancel = (e) => {
        (tr.delete(e), nr.delete(e), sr.delete(e), Ks.delete(e), er.delete(e));
      }),
      (Js.sync = (e) => {
        ((cr = !0), Js.batchedUpdates(e), (cr = !1));
      }),
      (Js.throttle = (e) => {
        let t;
        function n() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function s(...e) {
          ((t = e), Js.onStart(n));
        }
        return (
          (s.handler = e),
          (s.cancel = () => {
            (tr.delete(n), (t = null));
          }),
          s
        );
      }),
      (or = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (Js.use = (e) => (or = e)),
      (Js.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (Js.batchedUpdates = (e) => e()),
      (Js.catch = console.error),
      (Js.frameLoop = "always"),
      (Js.advance = () => {
        "demand" !== Js.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : Rr();
      }),
      (ir = -1),
      (lr = 0),
      (cr = !1));
  });
function Ga() {}
function Qa(e, t) {
  if (Dr.arr(e)) {
    if (!Dr.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
function Ha(e, t, n) {
  if (Dr.arr(e)) for (let s = 0; s < e.length; s++) t.call(n, e[s], `${s}`);
  else for (const s in e) e.hasOwnProperty(s) && t.call(n, e[s], s);
}
function Wa(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), Or(n, t));
  }
}
function Ya() {
  (Qr.forEach(Xa), Qr.clear(), Js(Ka));
}
function Xa(e) {
  Hr.includes(e) || Za(e);
}
function Za(e) {
  Hr.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(Hr, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Ka(e) {
  const t = Wr;
  for (let n = 0; n < Hr.length; n++) {
    const s = Hr[n];
    ((Yr = s.priority), s.idle || (Vr(s), s.advance(e), s.idle || t.push(s)));
  }
  return ((Yr = 0), ((Wr = Hr).length = 0), (Hr = t).length > 0);
}
function Ja(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function eo(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function to(e, t, n) {
  const s = n < 0.5 ? n * (1 + t) : n + t - n * t,
    r = 2 * n - s,
    a = eo(r, s, e + 1 / 3),
    o = eo(r, s, e),
    i = eo(r, s, e - 1 / 3);
  return (Math.round(255 * a) << 24) | (Math.round(255 * o) << 16) | (Math.round(255 * i) << 8);
}
function no(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function so(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function ro(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function ao(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function oo(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = ia.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : zr && void 0 !== zr[e]
          ? zr[e]
          : (t = ta.exec(e))
            ? ((no(t[1]) << 24) | (no(t[2]) << 16) | (no(t[3]) << 8) | 255) >>> 0
            : (t = na.exec(e))
              ? ((no(t[1]) << 24) | (no(t[2]) << 16) | (no(t[3]) << 8) | ro(t[4])) >>> 0
              : (t = aa.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = la.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = oa.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = sa.exec(e))
                      ? (255 | to(so(t[1]), ao(t[2]), ao(t[3]))) >>> 0
                      : (t = ra.exec(e))
                        ? (to(so(t[1]), ao(t[2]), ao(t[3])) | ro(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function io(e, t) {
  const n = e[va];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function lo(e, t) {
  if (e[ba]) {
    let n = e[va];
    (n || Ta(e, va, (n = /* @__PURE__ */ new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function co(e, t) {
  const n = e[va];
  if (n && n.has(t)) {
    const s = n.size - 1;
    (s ? n.delete(t) : (e[va] = null), e.observerRemoved && e.observerRemoved(s, t));
  }
}
function uo(e) {
  return Dr.str(e) && ("#" == e[0] || /\d/.test(e) || (!Fr() && Na.test(e)) || e in (zr || {}));
}
function po() {
  const e = (0, Cr.useState)()[1],
    t = Ua();
  return () => {
    t.current && e(Math.random());
  };
}
function mo(e) {
  const t = (0, Ir.useRef)();
  return (
    (0, Ir.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var fo,
  ho,
  go,
  _o,
  bo,
  vo,
  yo,
  wo,
  xo,
  Ro,
  Eo,
  To,
  Co,
  ko,
  Po,
  So,
  No,
  Io,
  Mo = l(() => {
    (Va(),
      /* @__PURE__ */ u(rs(), 1),
      (Cr = /* @__PURE__ */ u(rs(), 1)),
      (kr = /* @__PURE__ */ u(rs(), 1)),
      (Pr = /* @__PURE__ */ u(rs(), 1)),
      (Sr = /* @__PURE__ */ u(rs(), 1)),
      (Nr = /* @__PURE__ */ u(rs(), 1)),
      (Ir = /* @__PURE__ */ u(rs(), 1)),
      /* @__PURE__ */ u(rs(), 1),
      (Mr = Object.defineProperty),
      ((e, t) => {
        for (var n in t) Mr(e, n, { get: t[n], enumerable: !0 });
      })((Ar = {}), {
        assign: () => Gr,
        colors: () => zr,
        createStringInterpolator: () => Lr,
        skipAnimation: () => qr,
        to: () => Ur,
        willAdvance: () => Vr,
      }),
      (jr = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (Dr = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (Or = (e, t) => e.forEach(t)),
      (Br = (e) => (Dr.und(e) ? [] : Dr.arr(e) ? e : [e])),
      ($r = (e, ...t) => Wa(e, (e) => e(...t))),
      (Fr = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (zr = null),
      (qr = !1),
      (Vr = Ga),
      (Gr = (e) => {
        (e.to && (Ur = e.to),
          e.now && (Js.now = e.now),
          void 0 !== e.colors && (zr = e.colors),
          null != e.skipAnimation && (qr = e.skipAnimation),
          e.createStringInterpolator && (Lr = e.createStringInterpolator),
          e.requestAnimationFrame && Js.use(e.requestAnimationFrame),
          e.batchedUpdates && (Js.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (Vr = e.willAdvance),
          e.frameLoop && (Js.frameLoop = e.frameLoop));
      }),
      (Qr = /* @__PURE__ */ new Set()),
      (Hr = []),
      (Wr = []),
      (Yr = 0),
      (Xr = {
        get idle() {
          return !Qr.size && !Hr.length;
        },
        start(e) {
          Yr > e.priority ? (Qr.add(e), Js.onStart(Ya)) : (Xa(e), Js(Ka));
        },
        advance: Ka,
        sort(e) {
          if (Yr) Js.onFrame(() => Xr.sort(e));
          else {
            const t = Hr.indexOf(e);
            ~t && (Hr.splice(t, 1), Za(e));
          }
        },
        clear() {
          ((Hr = []), Qr.clear());
        },
      }),
      (Zr = (e, t, n) => Math.min(Math.max(n, e), t)),
      (Kr = {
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
      (ea = (Jr = "[-+]?\\d*\\.?\\d+") + "%"),
      (ta = new RegExp("rgb" + Ja(Jr, Jr, Jr))),
      (na = new RegExp("rgba" + Ja(Jr, Jr, Jr, Jr))),
      (sa = new RegExp("hsl" + Ja(Jr, ea, ea))),
      (ra = new RegExp("hsla" + Ja(Jr, ea, ea, Jr))),
      (aa = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (oa = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (ia = /^#([0-9a-fA-F]{6})$/),
      (la = /^#([0-9a-fA-F]{8})$/),
      (ca = (e, t, n) => {
        if (Dr.fun(e)) return e;
        if (Dr.arr(e)) return ca({ range: e, output: t, extrapolate: n });
        if (Dr.str(e.output[0])) return Lr(e);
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
            let c = l ? l(e) : e;
            if (c < t) {
              if ("identity" === o) return c;
              "clamp" === o && (c = t);
            }
            if (c > n) {
              if ("identity" === i) return c;
              "clamp" === i && (c = n);
            }
            return s === r
              ? s
              : t === n
                ? e <= t
                  ? s
                  : r
                : (t === -1 / 0 ? (c = -c) : n === 1 / 0 ? (c -= t) : (c = (c - t) / (n - t)),
                  (c = a(c)),
                  s === -1 / 0 ? (c = -c) : r === 1 / 0 ? (c += s) : (c = c * (r - s) + s),
                  c);
          })(e, a[t], a[t + 1], r[t], r[t + 1], l, o, i, s.map);
        };
      }),
      (ua =
        (e, t = "end") =>
        (n) => {
          const s = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
          return Zr(0, 1, ("end" === t ? Math.floor(s) : Math.ceil(s)) / e);
        }),
      (pa = 1.525 * (da = 1.70158)),
      (ma = da + 1),
      (fa = (2 * Math.PI) / 3),
      (ha = (2 * Math.PI) / 4.5),
      (_a = {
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
        easeInBack: (e) => ma * e * e * e - da * e * e,
        easeOutBack: (e) => 1 + ma * Math.pow(e - 1, 3) + da * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - pa)) / 2
            : (Math.pow(2 * e - 2, 2) * ((pa + 1) * (2 * e - 2) + pa) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * fa),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * fa) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * ha)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * ha)) / 2 + 1,
        easeInBounce: (e) => 1 - ga(1 - e),
        easeOutBounce: (ga = (e) => {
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
        easeInOutBounce: (e) => (e < 0.5 ? (1 - ga(1 - 2 * e)) / 2 : (1 + ga(2 * e - 1)) / 2),
        steps: ua,
      }),
      (ba = Symbol.for("FluidValue.get")),
      (va = Symbol.for("FluidValue.observers")),
      (ya = (e) => Boolean(e && e[ba])),
      (wa = (e) => (e && e[ba] ? e[ba]() : e)),
      (xa = (e) => e[va] || null),
      (Ra = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          Ea(this, e);
        }
      }),
      (Ea = (e, t) => Ta(e, ba, t)),
      (Ta = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (Ca = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (ka =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (Pa = new RegExp(`(${Ca.source})(%|[a-z]+)`, "i")),
      (Sa = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (Na = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (Ia = (e) => {
        const [t, n] = Ma(e);
        if (!t || Fr()) return e;
        const s = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (s) return s.trim();
        if (n && n.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
          return t || e;
        }
        return n && Na.test(n) ? Ia(n) : n || e;
      }),
      (Ma = (e) => {
        const t = Na.exec(e);
        if (!t) return [,];
        const [, n, s] = t;
        return [n, s];
      }),
      (ja = (e, t, n, s, r) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(s)}, ${r})`),
      (Da = (e) => {
        Aa || (Aa = zr ? new RegExp(`(${Object.keys(zr).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => wa(e).replace(Na, Ia).replace(ka, oo).replace(Aa, oo)),
          n = t.map((e) => e.match(Ca).map(Number)),
          s = n[0]
            .map((e, t) =>
              n.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => ca({ ...e, output: t }));
        return (e) => {
          const n = !Pa.test(t[0]) && t.find((e) => Pa.test(e))?.replace(Ca, "");
          let r = 0;
          return t[0].replace(Ca, () => `${s[r++](e)}${n || ""}`).replace(Sa, ja);
        };
      }),
      (Oa = "react-spring: "),
      ($a = (Ba = (e) => {
        const t = e;
        let n = !1;
        if ("function" != typeof t) throw new TypeError(`${Oa}once requires a function parameter`);
        return (...e) => {
          n || (t(...e), (n = !0));
        };
      })(console.warn)),
      (Fa = Ba(console.warn)),
      (La = Fr() ? Pr.useEffect : Pr.useLayoutEffect),
      (Ua = () => {
        const e = (0, kr.useRef)(!1);
        return (
          La(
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
      (za = (e) => (0, Nr.useEffect)(e, qa)),
      (qa = []));
  });
function Ao(e) {
  return (uo(e) ? Ro : xo).create(e);
}
function jo(e) {
  const t = bo(e);
  return t ? t.constructor : Dr.arr(e) ? Co : uo(e) ? Ro : xo;
}
var Do,
  Oo,
  Bo,
  $o,
  Fo,
  Lo,
  Uo,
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
  Jo,
  ei,
  ti,
  ni,
  si,
  ri,
  ai,
  oi,
  ii,
  li,
  ci,
  ui,
  di,
  pi,
  mi,
  fi,
  hi,
  gi,
  _i,
  bi,
  vi,
  yi,
  wi,
  xi,
  Ri,
  Ei,
  Ti = l(() => {
    (Mo(),
      (fo = /* @__PURE__ */ u(rs(), 1)),
      (ho = /* @__PURE__ */ u(rs(), 1)),
      (go = Symbol.for("Animated:node")),
      (_o = (e) => !!e && e[go] === e),
      (bo = (e) => e && e[go]),
      (vo = (e, t) => jr(e, go, t)),
      (yo = (e) => e && e[go] && e[go].getPayload()),
      (wo = class {
        constructor() {
          vo(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (xo = class extends wo {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            Dr.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new xo(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            Dr.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            Dr.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (Ro = class extends xo {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = ca({ output: [e, e] })));
        }
        static create(e) {
          return new Ro(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (Dr.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = ca({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (Eo = { dependencies: null }),
      (To = class extends wo {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            Ha(this.source, (n, s) => {
              _o(n) ? (t[s] = n.getValue(e)) : ya(n) ? (t[s] = wa(n)) : e || (t[s] = n);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && Or(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (Ha(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          Eo.dependencies && ya(e) && Eo.dependencies.add(e);
          const t = yo(e);
          t && Or(t, (e) => this.add(e));
        }
      }),
      (Co = class extends To {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new Co(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
            : (super.setValue(e.map(Ao)), !0);
        }
      }),
      (ko = (e, t) => {
        const n = !Dr.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, ho.forwardRef)((s, r) => {
          const a = (0, ho.useRef)(null),
            o =
              n &&
              (0, ho.useCallback)(
                (e) => {
                  a.current = (function (e, t) {
                    return (e && (Dr.fun(e) ? e(t) : (e.current = t)), t);
                  })(r, e);
                },
                [r],
              ),
            [i, l] = (function (e, t) {
              const n = /* @__PURE__ */ new Set();
              return (
                (Eo.dependencies = n),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new To(e)),
                (Eo.dependencies = null),
                [e, n]
              );
            })(s, t),
            c = po(),
            u = () => {
              const e = a.current;
              (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && c());
            },
            d = new Po(u, l),
            p = (0, ho.useRef)();
          (La(
            () => (
              (p.current = d),
              Or(l, (e) => lo(e, d)),
              () => {
                p.current &&
                  (Or(p.current.deps, (e) => co(e, p.current)), Js.cancel(p.current.update));
              }
            ),
          ),
            (0, ho.useEffect)(u, []),
            za(() => () => {
              const e = p.current;
              Or(e.deps, (t) => co(t, e));
            }));
          const m = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return fo.createElement(e, { ...m, ref: o });
        });
      }),
      (Po = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && Js.write(this.update);
        }
      }),
      (So = Symbol.for("AnimatedComponent")),
      (No = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: n = (e) => new To(e),
          getComponentProps: s = (e) => e,
        } = {},
      ) => {
        const r = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: s },
          a = (e) => {
            const t = Io(e) || "Anonymous";
            return (
              ((e = Dr.str(e)
                ? a[e] || (a[e] = ko(e, r))
                : e[So] || (e[So] = ko(e, r))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          Ha(e, (t, n) => {
            (Dr.arr(e) && (n = Io(t)), (a[n] = a(t)));
          }),
          { animated: a }
        );
      }),
      (Io = (e) =>
        Dr.str(e)
          ? e
          : e && Dr.str(e.displayName)
            ? e.displayName
            : (Dr.fun(e) && e.name) || null));
  }),
  Ci = l(() => {});
function ki(e, ...t) {
  return Dr.fun(e) ? e(...t) : e;
}
function Pi(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (Ha(e, (e, s) => {
        Ho[s] || ((t[s] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (Ha(e, (e, s) => s in t || (n[s] = e)), n);
  }
  return { ...e };
}
function Si(e) {
  return (
    (e = wa(e)),
    Dr.arr(e)
      ? e.map(Si)
      : uo(e)
        ? Ar.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function Ni(e) {
  for (const t in e) return !0;
  return !1;
}
function Ii(e) {
  return Dr.fun(e) || (Dr.arr(e) && Dr.obj(e[0]));
}
function Mi(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function Ai(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function ji(e, t) {
  if (Dr.und(t.decay)) {
    const n = !Dr.und(t.tension) || !Dr.und(t.friction);
    ((!n && Dr.und(t.frequency) && Dr.und(t.damping) && Dr.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
function Di(e, { key: t, props: n, defaultProps: s, state: r, actions: a }) {
  return new Promise((o, i) => {
    let l,
      c,
      u = Uo(n.cancel ?? s?.cancel, t);
    if (u) m();
    else {
      Dr.und(n.pause) || (r.paused = Uo(n.pause, t));
      let e = s?.pause;
      (!0 !== e && (e = r.paused || Uo(e, t)),
        (l = ki(n.delay || 0, t)),
        e ? (r.resumeQueue.add(p), a.pause()) : (a.resume(), p()));
    }
    function d() {
      (r.resumeQueue.add(p), r.timeouts.delete(c), c.cancel(), (l = c.time - Js.now()));
    }
    function p() {
      l > 0 && !Ar.skipAnimation
        ? ((r.delayed = !0), (c = Js.setTimeout(m, l)), r.pauseQueue.add(d), r.timeouts.add(c))
        : m();
    }
    function m() {
      (r.delayed && (r.delayed = !1),
        r.pauseQueue.delete(d),
        r.timeouts.delete(c),
        e <= (r.cancelId || 0) && (u = !0));
      try {
        a.start({ ...n, callId: e, cancel: u }, o);
      } catch (t) {
        i(t);
      }
    }
  });
}
function Oi(e, t, n, s) {
  const { callId: r, parentId: a, onRest: o } = t,
    { asyncTo: i, promise: l } = n;
  return a || e !== i || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = r), (n.asyncTo = e));
        const c = Go(t, (e, t) => ("onRest" === t ? void 0 : e));
        let u, d;
        const p = new Promise((e, t) => ((u = e), (d = t))),
          m = (e) => {
            const t = (r <= (n.cancelId || 0) && ti(s)) || (r !== n.asyncId && ei(s, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          f = (e, t) => {
            const a = new ni(),
              o = new si();
            return (async () => {
              if (Ar.skipAnimation) throw (Bi(n), (o.result = ei(s, !1)), d(o), o);
              m(a);
              const i = Dr.obj(e) ? { ...e } : { ...t, to: e };
              ((i.parentId = r),
                Ha(c, (e, t) => {
                  Dr.und(i[t]) && (i[t] = e);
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
        if (Ar.skipAnimation) return (Bi(n), ei(s, !1));
        try {
          let t;
          ((t = Dr.arr(e)
            ? (async (e) => {
                for (const t of e) await f(t);
              })(e)
            : Promise.resolve(e(f, s.stop.bind(s)))),
            await Promise.all([t.then(u), p]),
            (h = ei(s.get(), !0, !1)));
        } catch (g) {
          if (g instanceof ni) h = g.result;
          else {
            if (!(g instanceof si)) throw g;
            h = g.result;
          }
        } finally {
          r == n.asyncId &&
            ((n.asyncId = a), (n.asyncTo = a ? i : void 0), (n.promise = a ? l : void 0));
        }
        return (
          Dr.fun(o) &&
            Js.batchedUpdates(() => {
              o(h, s, s.item);
            }),
          h
        );
      })())
    : l;
}
function Bi(e, t) {
  (Wa(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function $i(e, t) {
  const n = Si(t);
  return Qa(Si(e.get()), n);
}
function Fi(e, t = e.loop, n = e.to) {
  const s = ki(t);
  if (s) {
    const r = !0 !== s && Pi(s),
      a = (r || e).reverse,
      o = !r || r.reset;
    return Li({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !a || Ii(n) ? n : void 0,
      from: o ? e.from : void 0,
      reset: o,
      ...r,
    });
  }
}
function Li(e) {
  const { to: t, from: n } = (e = Pi(e)),
    s = /* @__PURE__ */ new Set();
  return (
    Dr.obj(t) && zi(t, s),
    Dr.obj(n) && zi(n, s),
    (e.keys = s.size ? Array.from(s) : null),
    e
  );
}
function Ui(e) {
  const t = Li(e);
  return (Dr.und(t.default) && (t.default = Go(t)), t);
}
function zi(e, t) {
  Ha(e, (e, n) => null != e && t.add(n));
}
function qi(e, t, n) {
  e.animation[n] = t[n] !== qo(t, n) ? zo(t[n], e.key) : void 0;
}
function Vi(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
function Gi(e, t) {
  return Promise.all(t.map((t) => Qi(e, t))).then((t) => Ko(e, t));
}
async function Qi(e, t, n) {
  const { keys: s, to: r, from: a, loop: o, onRest: i, onResolve: l } = t,
    c = Dr.obj(t.default) && t.default;
  (o && (t.loop = !1), !1 === r && (t.to = null), !1 === a && (t.from = null));
  const u = Dr.arr(r) || Dr.fun(r) ? r : void 0;
  u
    ? ((t.to = void 0), (t.onRest = void 0), c && (c.onRest = void 0))
    : Or(hi, (n) => {
        const s = t[n];
        if (Dr.fun(s)) {
          const r = e._events[n];
          ((t[n] = ({ finished: e, cancelled: t }) => {
            const n = r.get(s);
            n
              ? (e || (n.finished = !1), t && (n.cancelled = !0))
              : r.set(s, { value: null, finished: e || !1, cancelled: t || !1 });
          }),
            c && (c[n] = t[n]));
        }
      });
  const d = e._state;
  t.pause === !d.paused
    ? ((d.paused = t.pause), $r(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const p = (s || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    m = !0 === t.cancel || !0 === qo(t, "cancel");
  ((u || (m && d.asyncId)) &&
    p.push(
      Di(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: Ga,
          resume: Ga,
          start(t, n) {
            m ? (Bi(d, e._lastAsyncId), n(ti(e))) : ((t.onRest = i), n(Oi(u, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const f = Ko(e, await Promise.all(p));
  if (o && f.finished && (!n || !f.noop)) {
    const n = Fi(t, o, r);
    if (n) return (Zi(e, [n]), Qi(e, n, !0));
  }
  return (l && Js.batchedUpdates(() => l(f, e, e.item)), f);
}
function Hi(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      Or(Br(t), (e) => {
        (Dr.und(e.keys) && (e = Li(e)),
          Dr.obj(e.to) || (e = { ...e, to: void 0 }),
          Xi(n, e, (e) => Yi(e)));
      }),
    Wi(e, n),
    n
  );
}
function Wi(e, t) {
  Ha(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), lo(t, e));
  });
}
function Yi(e, t) {
  const n = new mi();
  return ((n.key = e), t && lo(n, t), n);
}
function Xi(e, t, n) {
  t.keys &&
    Or(t.keys, (s) => {
      (e[s] || (e[s] = n(s)))._prepareNode(t);
    });
}
function Zi(e, t) {
  Or(t, (t) => {
    Xi(e.springs, t, (t) => Yi(t, e));
  });
}
function Ki(e, t) {
  const n = Dr.fun(e),
    [[s], r] = (function (e, t, n) {
      const s = Dr.fun(t) && t;
      s && !n && (n = []);
      const r = (0, Do.useMemo)(() => (s || 3 == arguments.length ? yi() : void 0), []),
        a = (0, Do.useRef)(0),
        o = po(),
        i = (0, Do.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = Hi(e, t);
              return a.current > 0 && !i.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? Gi(e, t)
                : new Promise((s) => {
                    (Wi(e, n),
                      i.queue.push(() => {
                        s(Gi(e, t));
                      }),
                      o());
                  });
            },
          }),
          [],
        ),
        l = (0, Do.useRef)([...i.ctrls]),
        c = [],
        u = mo(e) || 0;
      function d(e, n) {
        for (let r = e; r < n; r++) {
          const e = l.current[r] || (l.current[r] = new _i(null, i.flush)),
            n = s ? s(r, e) : t[r];
          n && (c[r] = Ui(n));
        }
      }
      ((0, Do.useMemo)(() => {
        (Or(l.current.slice(e, u), (e) => {
          (Mi(e, r), e.stop(!0));
        }),
          (l.current.length = e),
          d(u, e));
      }, [e]),
        (0, Do.useMemo)(() => {
          d(0, Math.min(u, e));
        }, n));
      const p = l.current.map((e, t) => Hi(e, c[t])),
        m = (0, Do.useContext)(bi),
        f = m !== mo(m) && Ni(m);
      (La(() => {
        (a.current++, (i.ctrls = l.current));
        const { queue: e } = i;
        (e.length && ((i.queue = []), Or(e, (e) => e())),
          Or(l.current, (e, t) => {
            (r?.add(e), f && e.start({ default: m }));
            const n = c[t];
            n && (Ai(e, n.ref), e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        za(() => () => {
          Or(i.ctrls, (e) => e.stop(!0));
        }));
      const h = p.map((e) => ({ ...e }));
      return r ? [h, r] : h;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [s, r] : s;
}
function Ji(e, t, n) {
  const s = Dr.fun(t) && t,
    {
      reset: r,
      sort: a,
      trail: o = 0,
      expires: i = !0,
      exitBeforeEnter: l = !1,
      onDestroyed: c,
      ref: u,
      config: d,
    } = s ? s() : t,
    p = (0, Lo.useMemo)(() => (s || 3 == arguments.length ? yi() : void 0), []),
    m = Br(e),
    f = [],
    h = (0, Lo.useRef)(null),
    g = r ? null : h.current;
  (La(() => {
    h.current = f;
  }),
    za(
      () => (
        Or(f, (e) => {
          (p?.add(e.ctrl), (e.ctrl.ref = p));
        }),
        () => {
          Or(h.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), Mi(e.ctrl, p), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const _ = (function (e, { key: t, keys: n = t }, s) {
      if (null === n) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const n = s && s.find((n) => n.item === e && "leave" !== n.phase && !t.has(n));
          return n ? (t.add(n), n.key) : Ri++;
        });
      }
      return Dr.und(n) ? e : Dr.fun(n) ? e.map(n) : Br(n);
    })(m, s ? s() : t, g),
    b = (r && h.current) || [];
  La(() =>
    Or(b, ({ ctrl: e, item: t, key: n }) => {
      (Mi(e, p), ki(c, t, n));
    }),
  );
  const v = [];
  if (
    (g &&
      Or(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = v[t] = _.indexOf(e.key)) && (f[t] = e);
      }),
    Or(m, (e, t) => {
      f[t] ||
        ((f[t] = { key: _[t], item: e, phase: "mount", ctrl: new _i() }), (f[t].ctrl.item = e));
    }),
    v.length)
  ) {
    let e = -1;
    const { leave: n } = s ? s() : t;
    Or(v, (t, s) => {
      const r = g[s];
      ~t ? ((e = f.indexOf(r)), (f[e] = { ...r, item: m[t] })) : n && f.splice(++e, 0, r);
    });
  }
  Dr.fun(a) && f.sort((e, t) => a(e.item, t.item));
  let y = -o;
  const w = po(),
    x = Go(t),
    R = /* @__PURE__ */ new Map(),
    E = (0, Lo.useRef)(/* @__PURE__ */ new Map()),
    T = (0, Lo.useRef)(!1);
  Or(f, (e, n) => {
    const r = e.key,
      a = e.phase,
      c = s ? s() : t;
    let p, m;
    const f = ki(c.delay || 0, r);
    if ("mount" == a) ((p = c.enter), (m = "enter"));
    else {
      const e = _.indexOf(r) < 0;
      if ("leave" != a)
        if (e) ((p = c.leave), (m = "leave"));
        else {
          if (!(p = c.update)) return;
          m = "update";
        }
      else {
        if (e) return;
        ((p = c.enter), (m = "enter"));
      }
    }
    if (((p = ki(p, e.item, n)), (p = Dr.obj(p) ? Pi(p) : { to: p }), !p.config)) {
      const t = d || x.config;
      p.config = ki(t, e.item, n, m);
    }
    y += o;
    const b = { ...x, delay: f + y, ref: u, immediate: c.immediate, reset: !1, ...p };
    if ("enter" == m && Dr.und(b.from)) {
      const r = s ? s() : t;
      b.from = ki(Dr.und(r.initial) || g ? r.from : r.initial, e.item, n);
    }
    const { onResolve: v } = b;
    b.onResolve = (e) => {
      ki(v, e);
      const t = h.current,
        n = t.find((e) => e.key === r);
      if (n && (!e.cancelled || "update" == n.phase) && n.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == n.phase) {
          const t = ki(i, n.item);
          if (!1 !== t) {
            const s = !0 === t ? 0 : t;
            if (((n.expired = !0), !e && s > 0))
              return void (s <= 2147483647 && (n.expirationId = setTimeout(w, s)));
          }
        }
        e && t.some((e) => e.expired) && (E.current.delete(n), l && (T.current = !0), w());
      }
    };
    const C = Hi(e.ctrl, b);
    "leave" === m && l
      ? E.current.set(e, { phase: m, springs: C, payload: b })
      : R.set(e, { phase: m, springs: C, payload: b });
  });
  const C = (0, Lo.useContext)(bi),
    k = C !== mo(C) && Ni(C);
  (La(() => {
    k &&
      Or(f, (e) => {
        e.ctrl.start({ default: C });
      });
  }, [C]),
    Or(R, (e, t) => {
      if (E.current.size) {
        const e = f.findIndex((e) => e.key === t.key);
        f.splice(e, 1);
      }
    }),
    La(
      () => {
        Or(E.current.size ? E.current : R, ({ phase: e, payload: t }, n) => {
          const { ctrl: s } = n;
          ((n.phase = e),
            p?.add(s),
            k && "enter" == e && s.start({ default: C }),
            t &&
              (Ai(s, t.ref),
              (!s.ref && !p) || T.current
                ? (s.start(t), T.current && (T.current = !1))
                : s.update(t)));
        });
      },
      r ? void 0 : n,
    ));
  const P = (e) =>
    /* @__PURE__ */ Fo.createElement(
      Fo.Fragment,
      null,
      f.map((t, n) => {
        const { springs: s } = R.get(t) || t.ctrl,
          r = e({ ...s }, t.item, t, n);
        return r && r.type
          ? /* @__PURE__ */ Fo.createElement(r.type, {
              ...r.props,
              key: Dr.str(t.key) || Dr.num(t.key) ? t.key : t.ctrl.id,
              ref: r.ref,
            })
          : r;
      }),
    );
  return p ? [P, p] : P;
}
function el(e) {
  return !1 !== e.idle;
}
function tl(e) {
  return !e.size || Array.from(e).every(el);
}
function nl(e) {
  e.idle ||
    ((e.idle = !0),
    Or(yo(e), (e) => {
      e.done = !0;
    }),
    io(e, { type: "idle", parent: e }));
}
var sl,
  rl,
  al,
  ol,
  il,
  ll,
  cl,
  ul,
  dl,
  pl,
  ml,
  fl,
  hl,
  gl,
  _l,
  bl = l(() => {
    var e, t;
    (Mo(),
      (Do = /* @__PURE__ */ u(rs(), 1)),
      Ti(),
      (Oo = /* @__PURE__ */ u(rs(), 1)),
      (Bo = /* @__PURE__ */ u(rs(), 1)),
      ($o = /* @__PURE__ */ u(rs(), 1)),
      (Fo = /* @__PURE__ */ u(rs(), 1)),
      (Lo = /* @__PURE__ */ u(rs(), 1)),
      /* @__PURE__ */ u(rs(), 1),
      Ci(),
      (Uo = (e, t) => !0 === e || !!(t && e && (Dr.fun(e) ? e(t) : Br(e).includes(t)))),
      (zo = (e, t) => (Dr.obj(e) ? t && e[t] : e)),
      (qo = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (Vo = (e) => e),
      (Go = (e, t = Vo) => {
        let n = Qo;
        e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
        const s = {};
        for (const r of n) {
          const n = t(e[r], r);
          Dr.und(n) || (s[r] = n);
        }
        return s;
      }),
      (Qo = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (Ho = {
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
      (Wo = {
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
        easing: _a.linear,
        clamp: !1,
      }),
      (Yo = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, Wo));
        }
      }),
      (Xo = []),
      (Zo = class {
        constructor() {
          ((this.changed = !1),
            (this.values = Xo),
            (this.toValues = null),
            (this.fromValues = Xo),
            (this.config = new Yo()),
            (this.immediate = !1));
        }
      }),
      (Ko = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? ti(e.get())
            : t.every((e) => e.noop)
              ? Jo(e.get())
              : ei(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (Jo = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (ei = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n })),
      (ti = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      (ni = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (si = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (ri = (e) => e instanceof oi),
      (ai = 1),
      (oi = class extends Ra {
        constructor() {
          (super(...arguments), (this.id = ai++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = bo(this);
          return e && e.getValue();
        }
        to(...e) {
          return Ar.to(this, e);
        }
        interpolate(...e) {
          return (
            $a(`${Oa}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            Ar.to(this, e)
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
          io(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || Xr.sort(this), io(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (ii = Symbol.for("SpringPhase")),
      (li = (e) => (1 & e[ii]) > 0),
      (ci = (e) => (2 & e[ii]) > 0),
      (ui = (e) => (4 & e[ii]) > 0),
      (di = (e, t) => (t ? (e[ii] |= 3) : (e[ii] &= -3))),
      (pi = (e, t) => (t ? (e[ii] |= 4) : (e[ii] &= -5))),
      (mi = class extends oi {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new Zo()),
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
            !Dr.und(e) || !Dr.und(t))
          ) {
            const n = Dr.obj(e) ? { ...e } : { ...t, from: e };
            (Dr.und(n.default) && (n.default = !0), this.start(n));
          }
        }
        get idle() {
          return !(ci(this) || this._state.asyncTo) || ui(this);
        }
        get goal() {
          return wa(this.animation.to);
        }
        get velocity() {
          const e = bo(this);
          return e instanceof xo
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return li(this);
        }
        get isAnimating() {
          return ci(this);
        }
        get isPaused() {
          return ui(this);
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
            o = yo(s.to);
          (!o && ya(s.to) && (r = Br(wa(s.to))),
            s.values.forEach((i, l) => {
              if (i.done) return;
              const c = i.constructor == Ro ? 1 : o ? o[l].lastPosition : r[l];
              let u = s.immediate,
                d = c;
              if (!u) {
                if (((d = i.lastPosition), a.tension <= 0)) return void (i.done = !0);
                let t = (i.elapsedTime += e);
                const n = s.fromValues[l],
                  r =
                    null != i.v0 ? i.v0 : (i.v0 = Dr.arr(a.velocity) ? a.velocity[l] : a.velocity);
                let o;
                const p = a.precision || (n == c ? 0.005 : Math.min(1, 0.001 * Math.abs(c - n)));
                if (Dr.und(a.duration))
                  if (a.decay) {
                    const e = !0 === a.decay ? 0.998 : a.decay,
                      s = Math.exp(-(1 - e) * t);
                    ((d = n + (r / (1 - e)) * (1 - s)),
                      (u = Math.abs(i.lastPosition - d) <= p),
                      (o = r * s));
                  } else {
                    o = null == i.lastVelocity ? r : i.lastVelocity;
                    const t = a.restVelocity || p / 10,
                      s = a.clamp ? 0 : a.bounce,
                      l = !Dr.und(s),
                      m = n == c ? i.v0 > 0 : n < c;
                    let f,
                      h = !1;
                    const g = 1,
                      _ = Math.ceil(e / g);
                    for (
                      let e = 0;
                      e < _ && ((f = Math.abs(o) > t), f || ((u = Math.abs(c - d) <= p), !u));
                      ++e
                    ) {
                      l && ((h = d == c || d > c == m), h && ((o = -o * s), (d = c)));
                      ((o +=
                        ((1e-6 * -a.tension * (d - c) + 0.001 * -a.friction * o) / a.mass) * g),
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
                    (d = n + a.easing(s) * (c - n)),
                    (o = (d - i.lastPosition) / e),
                    (u = 1 == s));
                }
                ((i.lastVelocity = o),
                  Number.isNaN(d) && (console.warn("Got NaN while animating:", this), (u = !0)));
              }
              (o && !o[l].done && (u = !1),
                u ? (i.done = !0) : (t = !1),
                i.setValue(d, a.round) && (n = !0));
            }));
          const i = bo(this),
            l = i.getValue();
          if (t) {
            const e = wa(s.to);
            ((l === e && !n) || a.decay
              ? n && a.decay && this._onChange(l)
              : (i.setValue(e), this._onChange(e)),
              this._stop());
          } else n && this._onChange(l);
        }
        set(e) {
          return (
            Js.batchedUpdates(() => {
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
          if (ci(this)) {
            const { to: e, config: t } = this.animation;
            Js.batchedUpdates(() => {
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
            Dr.und(e)
              ? ((n = this.queue || []), (this.queue = []))
              : (n = [Dr.obj(e) ? e : { ...t, to: e }]),
            Promise.all(n.map((e) => this._update(e))).then((e) => Ko(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            Bi(this._state, e && this._lastCallId),
            Js.batchedUpdates(() => this._stop(t, e)),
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
          ((n = Dr.obj(n) ? n[t] : n),
            (null == n || Ii(n)) && (n = void 0),
            (s = Dr.obj(s) ? s[t] : s),
            null == s && (s = void 0));
          const r = { to: n, from: s };
          return (
            li(this) ||
              (e.reverse && ([n, s] = [s, n]),
              (s = wa(s)),
              Dr.und(s) ? bo(this) || this._set(n) : this._set(s)),
            r
          );
        }
        _update({ ...e }, t) {
          const { key: n, defaultProps: s } = this;
          (e.default &&
            Object.assign(
              s,
              Go(e, (e, t) => (/^on/.test(t) ? zo(e, n) : e)),
            ),
            qi(this, e, "onProps"),
            Vi(this, "onProps", e, this));
          const r = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const a = this._state;
          return Di(++this._lastCallId, {
            key: n,
            props: e,
            defaultProps: s,
            state: a,
            actions: {
              pause: () => {
                ui(this) ||
                  (pi(this, !0),
                  $r(a.pauseQueue),
                  Vi(this, "onPause", ei(this, $i(this, this.animation.to)), this));
              },
              resume: () => {
                ui(this) &&
                  (pi(this, !1),
                  ci(this) && this._resume(),
                  $r(a.resumeQueue),
                  Vi(this, "onResume", ei(this, $i(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, r),
            },
          }).then((n) => {
            if (e.loop && n.finished && (!t || !n.noop)) {
              const t = Fi(e);
              if (t) return this._update(t, !0);
            }
            return n;
          });
        }
        _merge(e, t, n) {
          if (t.cancel) return (this.stop(!0), n(ti(this)));
          const s = !Dr.und(e.to),
            r = !Dr.und(e.from);
          if (s || r) {
            if (!(t.callId > this._lastToId)) return n(ti(this));
            this._lastToId = t.callId;
          }
          const { key: a, defaultProps: o, animation: i } = this,
            { to: l, from: c } = i;
          let { to: u = l, from: d = c } = e;
          (!r || s || (t.default && !Dr.und(u)) || (u = d), t.reverse && ([u, d] = [d, u]));
          const p = !Qa(d, c);
          (p && (i.from = d), (d = wa(d)));
          const m = !Qa(u, l);
          m && this._focus(u);
          const f = Ii(t.to),
            { config: h } = i,
            { decay: g, velocity: _ } = h;
          ((s || r) && (h.velocity = 0),
            t.config &&
              !f &&
              (function (e, t, n) {
                (n && (ji((n = { ...n }), t), (t = { ...n, ...t })), ji(e, t), Object.assign(e, t));
                for (const o in Wo) null == e[o] && (e[o] = Wo[o]);
                let { frequency: s, damping: r } = e;
                const { mass: a } = e;
                Dr.und(s) ||
                  (s < 0.01 && (s = 0.01),
                  r < 0 && (r = 0),
                  (e.tension = Math.pow((2 * Math.PI) / s, 2) * a),
                  (e.friction = (4 * Math.PI * r * a) / s));
              })(h, ki(t.config, a), t.config !== o.config ? ki(o.config, a) : void 0));
          let b = bo(this);
          if (!b || Dr.und(u)) return n(ei(this, !0));
          const v = Dr.und(t.reset) ? r && !t.default : !Dr.und(d) && Uo(t.reset, a),
            y = v ? d : this.get(),
            w = Si(u),
            x = Dr.num(w) || Dr.arr(w) || uo(w),
            R = !f && (!x || Uo(o.immediate || t.immediate, a));
          if (m) {
            const e = jo(u);
            if (e !== b.constructor) {
              if (!R)
                throw Error(
                  `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              b = this._set(w);
            }
          }
          const E = b.constructor;
          let T = ya(u),
            C = !1;
          if (!T) {
            const e = v || (!li(this) && p);
            ((m || e) && ((C = Qa(Si(y), w)), (T = !C)),
              ((Qa(i.immediate, R) || R) && Qa(h.decay, g) && Qa(h.velocity, _)) || (T = !0));
          }
          if (
            (C && ci(this) && (i.changed && !v ? (T = !0) : T || this._stop(l)),
            !f &&
              ((T || ya(l)) &&
                ((i.values = b.getPayload()), (i.toValues = ya(u) ? null : E == Ro ? [1] : Br(w))),
              i.immediate != R && ((i.immediate = R), R || v || this._set(l)),
              T))
          ) {
            const { onRest: e } = i;
            Or(fi, (e) => qi(this, t, e));
            const s = ei(this, $i(this, l));
            ($r(this._pendingCalls, s),
              this._pendingCalls.add(n),
              i.changed &&
                Js.batchedUpdates(() => {
                  ((i.changed = !v), e?.(s, this), v ? ki(o.onRest, s) : i.onStart?.(s, this));
                }));
          }
          (v && this._set(y),
            f
              ? n(Oi(t.to, t, this._state, this))
              : T
                ? this._start()
                : ci(this) && !m
                  ? this._pendingCalls.add(n)
                  : n(Jo(y)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (xa(this) && this._detach(), (t.to = e), xa(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (ya(t) && (lo(t, this), ri(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          ya(e) && co(e, this);
        }
        _set(e, t = !0) {
          const n = wa(e);
          if (!Dr.und(n)) {
            const e = bo(this);
            if (!e || !Qa(n, e.getValue())) {
              const s = jo(n);
              (e && e.constructor == s ? e.setValue(n) : vo(this, s.create(n)),
                e &&
                  Js.batchedUpdates(() => {
                    this._onChange(n, t);
                  }));
            }
          }
          return bo(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), Vi(this, "onStart", ei(this, $i(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), ki(this.animation.onChange, e, this)),
            ki(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (bo(this).reset(wa(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            ci(this) || (di(this, !0), ui(this) || this._resume()));
        }
        _resume() {
          Ar.skipAnimation ? this.finish() : Xr.start(this);
        }
        _stop(e, t) {
          if (ci(this)) {
            di(this, !1);
            const n = this.animation;
            (Or(n.values, (e) => {
              e.done = !0;
            }),
              n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
              io(this, { type: "idle", parent: this }));
            const s = t ? ti(this.get()) : ei(this.get(), $i(this, e ?? n.to));
            ($r(this._pendingCalls, s),
              n.changed && ((n.changed = !1), Vi(this, "onRest", s, this)));
          }
        }
      }),
      (fi = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (hi = ["onStart", "onChange", "onRest"]),
      (gi = 1),
      (_i = class {
        constructor(e, t) {
          ((this.id = gi++),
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
            Dr.und(n) || this.springs[t].set(n);
          }
        }
        update(e) {
          return (e && this.queue.push(Li(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = Br(e).map(Li)) : (this.queue = []),
            this._flush ? this._flush(this, t) : (Zi(this, t), Gi(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const n = this.springs;
            Or(Br(t), (t) => n[t].stop(!!e));
          } else (Bi(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (Dr.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            Or(Br(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (Dr.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            Or(Br(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          Ha(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: n } = this._events,
            s = this._active.size > 0,
            r = this._changed.size > 0;
          ((s && !this._started) || (r && !this._started)) &&
            ((this._started = !0),
            Wa(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const a = !s && this._started,
            o = r || (a && n.size) ? this.get() : null;
          (r &&
            t.size &&
            Wa(t, ([e, t]) => {
              ((t.value = o), e(t, this, this._item));
            }),
            a &&
              ((this._started = !1),
              Wa(n, ([e, t]) => {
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
          Js.onFrame(this._onFrame);
        }
      }),
      (e = bi =
        ({ children: e, ...t }) => {
          const n = (0, Bo.useContext)(vi),
            s = t.pause || !!n.pause,
            r = t.immediate || !!n.immediate;
          t = (function (e, t) {
            const [n] = (0, Sr.useState)(() => ({ inputs: t, result: e() })),
              s = (0, Sr.useRef)(),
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
              (0, Sr.useEffect)(() => {
                ((s.current = a), r == n && (n.inputs = n.result = void 0));
              }, [a]),
              a.result
            );
          })(() => ({ pause: s, immediate: r }), [s, r]);
          const { Provider: a } = vi; /* @__PURE__ */
          return Oo.createElement(a, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, Oo.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (vi = e),
      (bi.Provider = vi.Provider),
      (bi.Consumer = vi.Consumer),
      (yi = () => {
        const e = [],
          t = function (t) {
            Fa(
              `${Oa}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const s = [];
            return (
              Or(e, (e, r) => {
                if (Dr.und(t)) s.push(e.start());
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
            return (Or(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (Or(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            Or(e, (e, n) => {
              const s = Dr.fun(t) ? t(n, e) : t;
              s && e.set(s);
            });
          }),
          (t.start = function (t) {
            const n = [];
            return (
              Or(e, (e, s) => {
                if (Dr.und(t)) n.push(e.start());
                else {
                  const r = this._getProps(t, e, s);
                  r && n.push(e.start(r));
                }
              }),
              n
            );
          }),
          (t.stop = function () {
            return (Or(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (Or(e, (e, n) => e.update(this._getProps(t, e, n))), this);
          }));
        const n = function (e, t, n) {
          return Dr.fun(e) ? e(n, t) : e;
        };
        return ((t._getProps = n), t);
      }),
      (wi = () => yi()),
      (xi = () => (0, $o.useState)(wi)[0]),
      (Ri = 1),
      (Ei = class extends oi {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = ca(...t)));
          const n = this._get(),
            s = jo(n);
          vo(this, s.create(n));
        }
        advance(e) {
          const t = this._get();
          (Qa(t, this.get()) || (bo(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && tl(this._active) && nl(this));
        }
        _get() {
          const e = Dr.arr(this.source) ? this.source.map(wa) : Br(wa(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !tl(this._active) &&
            ((this.idle = !1),
            Or(yo(this), (e) => {
              e.done = !1;
            }),
            Ar.skipAnimation
              ? (Js.batchedUpdates(() => this.advance()), nl(this))
              : Xr.start(this));
        }
        _attach() {
          let e = 1;
          (Or(Br(this.source), (t) => {
            (ya(t) && lo(t, this),
              ri(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (Or(Br(this.source), (e) => {
            ya(e) && co(e, this);
          }),
            this._active.clear(),
            nl(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = Br(this.source).reduce(
                  (e, t) => Math.max(e, (ri(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      Ar.assign({ createStringInterpolator: Da, to: (e, t) => new Ei(e, t) }),
      Xr.advance);
  }),
  vl = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function yl(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || rl.test(e) || (ol.hasOwnProperty(e) && ol[e])
      ? ("" + t).trim()
      : t + "px";
}
function wl(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: s, style: r, children: a, scrollTop: o, scrollLeft: i, viewBox: l, ...c } = t,
    u = Object.values(c),
    d = Object.keys(c).map((t) =>
      n || e.hasAttribute(t)
        ? t
        : al[t] || (al[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== a && (e.textContent = a);
  for (const p in r)
    if (r.hasOwnProperty(p)) {
      const t = yl(p, r[p]);
      rl.test(p) ? e.style.setProperty(p, t) : (e.style[p] = t);
    }
  (d.forEach((t, n) => {
    e.setAttribute(t, u[n]);
  }),
    void 0 !== s && (e.className = s),
    void 0 !== o && (e.scrollTop = o),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var xl,
  Rl,
  El = l(() => {
    (bl(),
      (sl = vl()),
      Mo(),
      Ti(),
      bl(),
      (rl = /^--/),
      (al = {}),
      (ol = {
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
      (il = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (ll = ["Webkit", "Ms", "Moz", "O"]),
      (ol = Object.keys(ol).reduce((e, t) => (ll.forEach((n) => (e[il(n, t)] = e[t])), e), ol)),
      (cl = /^(matrix|translate|scale|rotate|skew)/),
      (ul = /^(translate)/),
      (dl = /^(rotate|skew)/),
      (pl = (e, t) => (Dr.num(e) && 0 !== e ? e + t : e)),
      (ml = (e, t) =>
        Dr.arr(e) ? e.every((e) => ml(e, t)) : Dr.num(e) ? e === t : parseFloat(e) === t),
      (fl = class extends To {
        constructor({ x: e, y: t, z: n, ...s }) {
          const r = [],
            a = [];
          ((e || t || n) &&
            (r.push([e || 0, t || 0, n || 0]),
            a.push((e) => [`translate3d(${e.map((e) => pl(e, "px")).join(",")})`, ml(e, 0)])),
            Ha(s, (e, t) => {
              if ("transform" === t) (r.push([e || ""]), a.push((e) => [e, "" === e]));
              else if (cl.test(t)) {
                if ((delete s[t], Dr.und(e))) return;
                const n = ul.test(t) ? "px" : dl.test(t) ? "deg" : "";
                (r.push(Br(e)),
                  a.push(
                    "rotate3d" === t
                      ? ([e, t, s, r]) => [`rotate3d(${e},${t},${s},${pl(r, n)})`, ml(r, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => pl(e, n)).join(",")})`,
                          ml(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            r.length && (s.transform = new hl(r, a)),
            super(s));
        }
      }),
      (hl = class extends Ra {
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
            Or(this.inputs, (n, s) => {
              const r = wa(n[0]),
                [a, o] = this.transforms[s](Dr.arr(r) ? r : n.map(wa));
              ((e += " " + a), (t = t && o));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && Or(this.inputs, (e) => Or(e, (e) => ya(e) && lo(e, this)));
        }
        observerRemoved(e) {
          0 == e && Or(this.inputs, (e) => Or(e, (e) => ya(e) && co(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), io(this, e));
        }
      }),
      (gl = [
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
      Ar.assign({
        batchedUpdates: sl.unstable_batchedUpdates,
        createStringInterpolator: Da,
        colors: Kr,
      }),
      (_l = No(gl, {
        applyAnimatedValues: wl,
        createAnimatedStyle: (e) => new fl(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
      }).animated));
  }),
  Tl = l(() => {
    (El(), /* @__PURE__ */ u(rs(), 1), Zn());
  }),
  Cl = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  kl = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  }),
  Pl = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  Sl = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  });
function Nl() {
  const e = (0, xl.useRef)(Rl);
  return (
    Xs(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, xl.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = Rl), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = Rl));
        },
        get isRunning() {
          return e.current !== Rl;
        },
      }),
      [],
    )
  );
}
var Il,
  Ml,
  Al,
  jl,
  Dl = l(() => {
    ((xl = /* @__PURE__ */ u(rs(), 1)), ur(), (Rl = 0));
  }),
  Ol = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  Bl = l(() => {
    /* @__PURE__ */ (u(rs(), 1), ur());
  }),
  $l = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  Fl = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  }),
  Ll = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  Ul = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  zl = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  }),
  ql = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  }),
  Vl = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Vs());
  }),
  Gl = l(() => {
    (Zn(), Pl());
  }),
  Ql = l(() => {
    (ne(), /* @__PURE__ */ u(rs(), 1), Zn());
  }),
  Hl = l(() => {
    (El(), /* @__PURE__ */ u(rs(), 1));
  });
function Wl({
  resId: e = Al,
  contentId: t,
  decoratorId: n,
  disabled: s,
  args: r,
  showDelay: a = 400,
}) {
  const o = (0, Il.useRef)({ status: jl.idle, resId: e, timeoutId: 0 }),
    [i, l] = (0, Il.useMemo)(() => {
      let i = null;
      function l() {
        s ||
          ("display" === o.current.status &&
            (We.tooltip.hide(e, t, n), (o.current.status = jl.idle)),
          (o.current.status = jl.await),
          window.clearTimeout(o.current.timeoutId),
          (o.current.timeoutId = window.setTimeout(c, a)));
      }
      function c() {
        ((o.current.status = jl.display), We.tooltip.open(e, t, n, r), i && Ml.set(i, d));
      }
      function u() {
        if (
          (window.clearTimeout(o.current.timeoutId),
          o.current.status === jl.display && We.tooltip.hide(e, t, n),
          (o.current.status = jl.idle),
          i)
        ) {
          Ml.delete(i);
          let e = i.parentElement;
          for (; e && !Ml.has(e);) e = e.parentElement;
          (e && Ml.get(e).show(), (i = null));
        }
      }
      const d = {
        hide: u,
        show: c,
        rerun: function () {
          o.current.status !== jl.idle && (s ? d.hide() : l());
        },
      };
      return [
        d,
        {
          onMouseEnter: (e) => {
            ((i = e?.currentTarget), l());
          },
          onMouseLeave: s ? Ot : u,
          onClick: s ? Ot : u,
        },
      ];
    }, [r, t, n, s, e, a]);
  return (
    (0, Il.useEffect)(() => {
      i.rerun();
    }, [i]),
    Xs(zs(i.hide)),
    l
  );
}
function Yl({ alert: e, body: n, header: s, note: r, hasHtmlContent: a, disabled: o }) {
  const i = t.resolve("views");
  return Wl({
    disabled: o,
    contentId: i.read((e) =>
      a
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, Il.useMemo)(() => ({ body: n, header: s, note: r, alert: e }), [e, n, s, r]),
  });
}
var Xl,
  Zl,
  Kl,
  Jl,
  ec,
  tc,
  nc,
  sc,
  rc,
  ac = l(() => {
    (ne(),
      (Il = /* @__PURE__ */ u(rs(), 1)),
      Zn(),
      Vs(),
      ur(),
      (Ml = /* @__PURE__ */ new WeakMap()),
      (Al = 0),
      (jl = { await: "await", idle: "idle", display: "display" }));
  }),
  oc = l(() => {
    ne();
  }),
  ic = l(() => {
    (ne(), /* @__PURE__ */ u(rs(), 1), Ds(), Zn());
  }),
  lc = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  cc = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  uc = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn());
  }),
  dc = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Ls());
  }),
  pc = l(() => {
    /* @__PURE__ */ (u(rs(), 1), Zn(), Vs(), Sl());
  }),
  mc = l(() => {
    Ys();
  }),
  fc = l(() => {
    /* @__PURE__ */ u(rs(), 1);
  }),
  hc = l(() => {
    (Bs(),
      $s(),
      Fs(),
      Ls(),
      Us(),
      Qs(),
      Hs(),
      Ws(),
      Vs(),
      Ys(),
      dr(),
      pr(),
      mr(),
      _r(),
      br(),
      vr(),
      ur(),
      Tl(),
      Cl(),
      kl(),
      Pl(),
      Gs(),
      Sl(),
      Dl(),
      Ol(),
      Bl(),
      $l(),
      Fl(),
      Ll(),
      Ul(),
      zl(),
      ql(),
      Vl(),
      Gl(),
      Ql(),
      Hl(),
      ac(),
      oc(),
      ic(),
      lc(),
      cc(),
      uc(),
      dc(),
      pc(),
      mc(),
      fc());
  }),
  gc = l(() => {
    Xl = { base: "TruncateText_dcb41d92" };
  }),
  _c = l(() => {
    ((Zl = /* @__PURE__ */ u(rs(), 1)),
      Zn(),
      Os(),
      hc(),
      gc(),
      (Kl = os()),
      (Jl = (0, Zl.forwardRef)(function (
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
        const l = Yl({ header: t?.header, body: t?.body || e }),
          c = (0, Zl.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, Kl.jsx)("div", {
          ...o,
          ref: Ss([i, c]),
          className: ae(Xl.base, n),
          onMouseEnter: function (e) {
            (s?.(e),
              c.current &&
                c.current.scrollWidth - Math.ceil(c.current.getBoundingClientRect().width) > 0 &&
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
  bc = l(() => {
    _c();
  }),
  vc = l(() => {
    (ie(),
      (ec = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (tc = ae),
      (nc = (e, t) => (n) => {
        var s;
        if (null == (null == t ? void 0 : t.variants))
          return tc(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
        const { variants: r, defaultVariants: a } = t,
          o = Object.keys(r).map((e) => {
            const t = null == n ? void 0 : n[e],
              s = null == a ? void 0 : a[e];
            if (null === t) return null;
            const o = ec(t) || ec(s);
            return r[e][o];
          }),
          i =
            n &&
            Object.entries(n).reduce((e, t) => {
              let [n, s] = t;
              return (void 0 === s || (e[n] = s), e);
            }, {});
        return tc(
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
function yc(e, t, n) {
  const s = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    r = s ? Object.keys(s) : [];
  if ("object" == typeof t) {
    const n = t,
      s = nc(n.className, n.cva),
      a = n.element,
      o = (0, sc.forwardRef)(function (e, t) {
        return (0, sc.createElement)(a, {
          ...("function" == typeof a ? e : wc(r, e)),
          ref: t,
          className: s(e),
        });
      });
    return ((o.displayName = e), n.cva && (o.cva = n.cva), o);
  }
  const a = nc(t, n),
    o = (0, sc.forwardRef)(function (t, n) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, rc.jsx)("div", { "data-name": e, ...wc(r, t), ref: n, className: a(t) });
    });
  return ((o.displayName = e), n && (o.cva = n), o);
}
function wc(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const s of e) delete n[s];
  return n;
}
var xc,
  Rc,
  Ec,
  Tc,
  Cc,
  kc,
  Pc,
  Sc,
  Nc,
  Ic,
  Mc,
  Ac,
  jc,
  Dc = l(() => {
    (vc(), (sc = /* @__PURE__ */ u(rs(), 1)), (rc = os()));
  }),
  Oc = l(() => {
    ((xc = ln()),
      Zn(),
      (Rc = { deep: !1, equals: $t }),
      (Ec = { cloneItem: !0 }),
      (Tc = { shallow: !1 }),
      (Cc = class {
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
        constructor(e, t = Ec) {
          this.options = t;
          const n = {},
            s = e.keys();
          for (let r = 0; r < s.length; r++) {
            const t = s[r];
            n[t] = xc.observable.box(this.takeItem(e, t), Rc);
          }
          ((this._keys = xc.observable.set(new Set(s))), (this._data = xc.observable.box(n, Rc)));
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
              : null !== a && ((n[r] = xc.observable.box(a, Rc)), this._keys.add(r), this.set(n));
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
          return this.options.cloneItem ? Ct(n, Tc) : n;
        }
        set = (0, xc.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, xc.untracked)(() => this._data.get());
        }
      }));
  }),
  Bc = l(() => {
    ((kc = /* @__PURE__ */ u(rs(), 1)),
      Zn(),
      os(),
      (Pc = (0, kc.createContext)({ mode: "real" })),
      (Sc = () => (0, kc.useContext)(Pc)));
  });
function $c(e, t, n) {
  const s = [];
  e.events.subscribersNotified.on(
    (0, Nc.action)(() => {
      for (const e of s) e();
      s.splice(0, s.length);
    }),
  );
  const r = (r, a, o = Ac) => {
      const i = Nc.observable.box(r(n(a)), o);
      return ("real" === t && e.subscribe((e) => s.push(() => i.set(r(e))), a), i);
    },
    a = (r, a) => {
      const o = new Cc(n(r), a);
      return ("real" === t && e.subscribe((e, t) => s.push(() => o.update(e, t)), r), o);
    },
    o = (r, a) => {
      const o = Nc.observable.box(n(r) ?? a, Ac);
      return ("real" === t && e.subscribe((e) => s.push(() => o.set(e)), r), o);
    };
  return {
    dict: a,
    dictRef: (e, t) => a(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => r(Ct, e),
    array: o,
    object: o,
    transform: r,
    primitives: (r, a) => {
      const o = n(a);
      if (Array.isArray(r)) {
        const n = r.reduce((e, t) => ((e[t] = Nc.observable.box(o[t], {})), e), {});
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
          i = n.reduce((e, [t, n]) => ((e[n] = Nc.observable.box(o[t], {})), e), {});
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
var Fc,
  Lc,
  Uc,
  zc,
  qc,
  Vc,
  Gc,
  Qc,
  Hc,
  Wc,
  Yc,
  Xc,
  Zc,
  Kc,
  Jc,
  eu,
  tu,
  nu,
  su,
  ru,
  au,
  ou,
  iu,
  lu,
  cu,
  uu,
  du,
  pu,
  mu,
  fu,
  hu,
  gu,
  _u,
  bu,
  vu,
  yu,
  wu,
  xu = l(() => {
    ((Nc = ln()),
      (Ic = /* @__PURE__ */ u(rs(), 1)),
      Zn(),
      hc(),
      Oc(),
      Bc(),
      (Mc = os()),
      Bc(),
      (Ac = { equals: $t, deep: !1 }),
      (jc =
        (e = "DataLayerProvider") =>
        (t, n, s) => {
          const r = (0, Ic.createContext)(null);
          function a(a) {
            const { mode: o, options: i, children: l, mocks: c } = a,
              u = Sc(),
              d = o ?? u.mode,
              p = c ?? u.mocks,
              m = (0, Ic.useRef)([]),
              f = s?.useRequires?.(),
              h = zs((r, o, i) => {
                const l =
                    "real" !== r && i
                      ? (function (e, t) {
                          return {
                            subscribe: () => 0,
                            readSafeByPath: e,
                            readByPath: e,
                            createCallback: (n, s) => {
                              const r = e(vt(s, t));
                              return (...e) => {
                                r(n(...e));
                              };
                            },
                            createCallbackNoArgs: (n) => {
                              const s = e(vt(n, t));
                              return () => {
                                s();
                              };
                            },
                            dispose: () => {},
                            unsubscribe: () => {},
                            events: { subscribersNotified: new mt() },
                          };
                        })(i.getter, o)
                      : _t(o, { name: e }),
                  c = (e) => ("mocks" === r ? i?.getter(e, o) : l.readByPath(e)),
                  u = (e) => m.current.push(e),
                  d = "initial" in a && { initial: s?.initial?.(a.initial) },
                  p = t({
                    ...d,
                    mode: r,
                    readByPath: c,
                    requires: f,
                    externalModel: l,
                    observableModel: $c(l, r, c),
                    cleanup: u,
                  }),
                  h = { ...d, mode: r, model: p, externalModel: l, cleanup: u, requires: f },
                  g = "mocks" === r && i?.controls ? i.controls(h) : {};
                return {
                  model: p,
                  controls: { ...n?.(h), ...g },
                  externalModel: l,
                  mode: r,
                  rootId: o?.rootId ?? 0,
                };
              }),
              g = (0, Ic.useRef)(!1),
              [_, b] = (0, Ic.useState)(d);
            (0, Ic.useEffect)(() => {
              b(d);
            }, [d]);
            const [v, y] = (0, Ic.useState)(() => h(_, i, p));
            return (
              (0, Ic.useEffect)(() => {
                g.current ? y(h(_, i, p)) : (g.current = !0);
              }, [h, p, _, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, Ic.useEffect)(
                () => () => {
                  (v.externalModel.dispose(), m.current.forEach((e) => e()));
                },
                [v],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, Mc.jsx)(r.Provider, { value: v, children: l })
            );
          }
          return (
            (a.displayName = e),
            [
              a,
              function () {
                const e = (0, Ic.useContext)(r);
                if (!e) throw new Error(`hook useModel must be used within a ${a.displayName}.`);
                return e;
              },
              { Context: r },
            ]
          );
        }));
  }),
  Ru = l(() => {
    (El(), /* @__PURE__ */ u(rs(), 1), os());
  }),
  Eu = l(() => {
    Ru();
  }),
  Tu = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  Cu = l(() => {
    ((Fc = ln()),
      (Lc = Tu()),
      Zn(),
      (Uc = {
        model: (e, t) => (0, Lc.computedFn)(e, { equals: $t, ...t }),
        primitive: Lc.computedFn,
        shallow: (e, t) => (0, Lc.computedFn)(e, { equals: Fc.comparer.shallow, ...t }),
        structural: (e, t) => (0, Lc.computedFn)(e, { equals: Fc.comparer.structural, ...t }),
      }));
  }),
  ku = l(() => {
    ((zc = /* @__PURE__ */ u(rs(), 1)),
      Zn(),
      Os(),
      (qc = os()),
      (0, zc.forwardRef)(function (e, t) {
        const n = (0, zc.useRef)(null);
        return (
          (0, zc.useEffect)(() => {
            const e = n.current;
            if (null !== e)
              return ze.onHitTest((t) => {
                const n = e.getBoundingClientRect();
                return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, qc.jsx)("div", { ...e, ref: Ss([t, n]) })
        );
      }));
  }),
  Pu = l(() => {
    /* @__PURE__ */ (u(rs(), 1), os());
  }),
  Su = l(() => {
    (xu(), hc(), Eu(), Cu(), ku(), gr(), Os(), Pu());
  }),
  Nu = l(() => {
    ((Vc = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (Gc = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  Iu = l(() => {
    Qc = { base: "HeadlessButton_df8536fc" };
  }),
  Mu = l(() => {
    ((Hc = /* @__PURE__ */ u(rs())),
      Dc(),
      Ds(),
      Iu(),
      (Wc = os()),
      (Yc = yc("Button", { element: "button", className: Qc.base })),
      (Xc = (0, Hc.forwardRef)(function (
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
        const l = ks(); /* @__PURE__ */ /* @__PURE__ */
        return (0, Wc.jsx)(Yc, {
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
  Au = l(() => {
    Zc = {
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
  ju = l(() => {
    ((Kc = /* @__PURE__ */ u(rs())),
      Zn(),
      Nu(),
      Mu(),
      Au(),
      (Jc = os()),
      (eu = (0, Kc.forwardRef)(function (
        {
          children: e,
          size: t = Gc.large,
          theme: n = Vc.primary,
          disabled: s = !1,
          silent: r = !1,
          autoAlignContent: a = !0,
          classNames: o,
          className: i,
          ...l
        },
        c,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Jc.jsxs)(Xc, {
          ...l,
          ref: c,
          silent: r,
          disabled: s,
          className: ae(
            Zc.base,
            Zc[`base__size-${t}`],
            Zc[`base__theme-${n}`],
            s ? Zc.base__disabled : Zc.base__enabled,
            i,
            o?.base,
          ),
          onClick: function (e) {
            s || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", { className: ae(Zc.background, o?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", { className: ae(Zc.border, o?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", { className: ae(Zc.overlay, o?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", {
              className: ae(Zc.content, a && Zc.content__fontAligned, o?.content),
              children: e,
            }),
          ],
        });
      })),
      (eu.themes = Vc),
      (eu.sizes = Gc));
  }),
  Du = l(() => {
    ju();
  }),
  Ou = l(() => {
    tu = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  Bu = l(() => {
    ((nu = /* @__PURE__ */ u(rs())),
      Su(),
      hs(),
      Du(),
      Zn(),
      Ou(),
      (su = os()),
      (ru = (0, nu.forwardRef)(function (
        { className: e, theme: t = eu.themes.secondary, tooltipParams: n, ...s },
        r,
      ) {
        const a = Yl({
          alert: n?.alert,
          header: n?.header,
          body: n?.body,
          note: n?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, su.jsx)(eu, {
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
          className: ae(tu.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, su.jsx)(ds, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: tu.icon,
          }),
        });
      })));
  }),
  $u = l(() => {
    au = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  Fu = l(() => {
    ((ou = /* @__PURE__ */ u(rs())),
      Dc(),
      Zn(),
      $u(),
      (iu = os()),
      (lu = yc("CardHeader", au.base)),
      (cu = (0, ou.forwardRef)(function ({ classNames: e, className: t, ...n }, s) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, iu.jsxs)(lu, {
          ...n,
          className: ae(e?.base, t),
          ref: s,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, iu.jsx)("div", { className: ae(au.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, iu.jsx)("div", { className: ae(au.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, iu.jsx)("div", { className: ae(au.border, e?.border) }),
            n.children,
          ],
        });
      })));
  }),
  Lu = l(() => {
    uu = { base: "Title_e5ecf295" };
  }),
  Uu = l(() => {
    ((du = /* @__PURE__ */ u(rs())),
      Dc(),
      Lu(),
      (pu = os()),
      (mu = yc("CardTitle", uu.base)),
      (fu = (0, du.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, pu.jsx)(mu, { ...e, ref: t, children: e.children });
      })));
  }),
  zu = l(() => {
    hu = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  qu = l(() => {
    ((gu = /* @__PURE__ */ u(rs())),
      Dc(),
      Bu(),
      Fu(),
      Uu(),
      zu(),
      (_u = os()),
      (bu = yc("Card", hu.base)),
      (vu = yc("CardContent", hu.content)),
      ((yu = (0, gu.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, _u.jsx)(bu, { ...e, ref: t, children: e.children });
      })).Header = cu),
      (yu.Content = vu),
      (yu.Action = ru),
      (yu.Title = fu));
  });
function Vu(e, t) {
  const n = [],
    s = [];
  let r = "",
    a = !1,
    o = "",
    i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = e[l];
    if (c === t.start[0] && e.slice(l, l + t.start.length) === t.start)
      (r &&
        (s.length > 0
          ? s[s.length - 1].node.children.push({ type: wu.Text, value: r })
          : n.push({ type: wu.Text, value: r }),
        (r = "")),
        (a = !0),
        (l += t.start.length - 1));
    else if (c === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
      ((a = !1), (l += t.end.length - 1));
      const e = o.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          r = { type: wu.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
        (s.length > 0 ? s[s.length - 1].node.children.push(r) : n.push(r),
          s.push({ node: r, startIndex: n.length }));
      } else if ("/" === e) s.length > 0 && s.pop();
      else {
        const t = { type: wu.Var, instanceId: ++i, name: e };
        s.length > 0 ? s[s.length - 1].node.children.push(t) : n.push(t);
      }
      o = "";
    } else a ? (o += c) : (r += c);
  }
  return (
    r &&
      (s.length
        ? s[s.length - 1].node.children.push({ type: wu.Text, value: r })
        : n.push({ type: wu.Text, value: r })),
    n
  );
}
var Gu,
  Qu,
  Hu,
  Wu,
  Yu,
  Xu,
  Zu,
  Ku,
  Ju = l(() => {
    wu = { Text: 1, Tag: 2, Var: 3 };
  }),
  ed = l(() => {
    Gu = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function td() {
  return ++Yu;
}
function nd(e) {
  const n = t.resolve("langCode");
  return (function (e, t, n) {
    return En.has(t)
      ? e.map(n)
      : e.map((e, t, s) => (t === s.length - 1 ? n(e, t, s) : n(`${e} `, t, s)));
  })(
    (function (e, t) {
      return (Rn[t] ?? Hn)(e);
    })(e, n),
    n,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function sd(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const s = e[n],
            r = e[n + 1];
          if ("string" != typeof r || !Xu.test(r)) {
            t.push(sd(s));
            continue;
          }
          const a = nd(r.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsxs)(
              Qu.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsxs)("span", {
                    className: Gu.nowrap,
                    children: [sd(s), r[0]],
                  }),
                  a,
                ],
              },
              td(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)(Qu.Fragment, { children: nd(e) }, td())
      : e;
}
function rd(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Hu.jsx)(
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
    td(),
  );
}
function ad(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Hu.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    td(),
  );
}
function od(e, t) {
  const n = td();
  return Wu.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        n,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        n,
      );
}
function id(e, t, n, s) {
  const r = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...r] = n.slice(1, -1).split(" ");
        return t ? id(e, t, r, s) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    a = s[t];
  return a ? a(e, ...r) : (console.error(`Function ${t} is not registered`), e);
}
function ld(e, t, n) {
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
    return s ? id(e, s, r, n) : e;
  }, t);
}
function cd(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function ud(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let s = n + 1;
      for (; s < e.length && !cd(e[s]);) s++;
      const r = e.slice(n + 1, s),
        a = t[r];
      if (a) return ud(e.replace(`$${r}`, String(a)), t);
    }
  return e;
}
function dd(e, t) {
  const n = [];
  for (let s = 0; s < e.length; s++) n[s] = ud(e[s], t);
  return n;
}
function pd(e, t, n = {}, s = !0) {
  s && (Yu = 0);
  const r = [];
  function a(e) {
    if (Ku.includes(typeof e)) {
      const t = r.at(-1);
      if ("string" == typeof t) return void (r[r.length - 1] = t + e);
    }
    r.push(e);
  }
  for (const o of e)
    if (o.type === wu.Text) a(o.value);
    else if (o.type === wu.Var)
      null === n[o.name] || Ku.includes(typeof n[o.name])
        ? a(n[o.name] ?? `{{${o.name}}}`)
        : r.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)(
              Qu.Fragment,
              { children: n[o.name] },
              `var-${o.name}-${o.instanceId}`,
            ),
          );
    else if (o.type === wu.Tag) {
      const e = pd(o.children, t, n, !1),
        s = ld(dd(o.attrs, n), e, t);
      r.push(s);
    }
  return r;
}
var md = l(() => {
  (ne(),
    (Qu = /* @__PURE__ */ u(rs(), 1)),
    Zn(),
    Ju(),
    ed(),
    (Hu = os()),
    (Wu = new Set(Gu.COLORS?.split(", ") ?? [])),
    (Yu = 0),
    (Xu =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (Zu = {
      class: ad,
      colorLegacy: od,
      bold: (e) => ["fontWeight", "bold"],
      split: sd,
      style: rd,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (Ku = ["number", "string", "undefined"]));
});
function fd(e) {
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
function hd(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function gd(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function _d(e) {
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
  })(e, gd, fd, hd);
}
var bd,
  vd,
  yd,
  wd,
  xd = l(() => {
    Zn();
  });
function Rd({ path: e, ...n }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, vd.jsx)(wd, { text: t.resolve("strings").readOrEmpty(e), ...n });
}
var Ed,
  Td,
  Cd,
  kd,
  Pd,
  Sd,
  Nd = l(() => {
    (ne(),
      (bd = /* @__PURE__ */ u(rs(), 1)),
      Zn(),
      Ju(),
      md(),
      xd(),
      ed(),
      (vd = os()),
      (yd = { start: "{{", end: "}}" }),
      (wd = (0, bd.memo)(function (e) {
        const {
            brackets: t = yd,
            text: n,
            params: s,
            upgradeLegacy: r,
            fullSize: a,
            inline: o,
            formatters: i,
            split: l,
            ...c
          } = e,
          u = (0, bd.useMemo)(
            () => (e.upgradeLegacy ? _d(e.text) : e.text),
            [e.text, e.upgradeLegacy],
          ),
          d = (0, bd.useMemo)(
            () => (e.formatters ? { ...Zu, ...e.formatters } : Zu),
            [e.formatters],
          ),
          p = (0, bd.useMemo)(() => Vu(l ? `{{@ split}}${u}{{/}}` : u, t), [t, u, l]),
          m = (0, bd.useMemo)(() => pd(p, d, e.params), [p, d, e.params]),
          f = ae(Gu.base, a && Gu.base__fullSize, c.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, vd.jsx)("p", {
              ...c,
              className: f,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: m,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, vd.jsx)("span", {
              ...c,
              className: f,
              children: m,
            });
      })));
  }),
  Id = l(() => {
    Ed = { base: "AnimatedValue_d9f4b2f0", animatedValue: "AnimatedValue_animatedValue_4c490d83" };
  });
function Md(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Ad({ value: e, transition: t, children: n, className: s, classNames: r }) {
  const a = (0, Td.useMemo)(Kn, []),
    o = Ji(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: Sd,
        config: { easing: kd, duration: Pd },
        onStart: () => {
          const { enterElements: e, leftElements: t } = Md(a);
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
        config: { easing: kd, duration: Pd },
        onStart: () => {
          let e = 0;
          const { enterElements: t, leftElements: n } = Md(a);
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
  return (0, Cd.jsx)("div", {
    className: ae(Ed.base, s),
    children: o((t, s) => {
      const o =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, Cd.jsx)(_l.div, {
        className: ae(
          Ed.animatedValue,
          `js-animated-value-${a}-${e === s ? "enter" : "leave"}`,
          r?.animatedValue,
        ),
        style: { ...t, position: o ? "absolute" : "relative" },
        children: n(s),
      });
    }),
  });
}
var jd,
  Dd,
  Od,
  Bd,
  $d = l(() => {
    (El(),
      (Td = /* @__PURE__ */ u(rs())),
      Zn(),
      ss(),
      Id(),
      (Cd = os()),
      (kd = oe.cubicBezier(0.33, 0, 0.25, 1)),
      (Pd = 330),
      (Sd = 330));
  }),
  Fd = l(() => {
    jd = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function Ld({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function Ud({ current: e, total: t, withLabel: n, withoutLimit: s, className: r, classNames: a }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Od.jsx)(Rd, {
    path: Ld({ withLabel: n, withoutLimit: s }),
    className: ae(jd.base, r),
    params: {
      completed: Bd.formatNumber("integral", e),
      total: Bd.formatNumber("integral", t),
      totalClass: ae(jd.total, a?.total),
      labelClass: n && ae(jd.label, a?.label),
    },
  });
}
function zd({
  current: e,
  total: t,
  withLabel: n,
  className: s,
  classNames: r,
  transitionCurrent: a,
  transitionTotal: o,
}) {
  const i = ks(),
    l = (0, Dd.useRef)({ transitionCurrent: a, transitionTotal: o });
  return (
    (0, Dd.useEffect)(() => {
      l.current = { transitionCurrent: a, transitionTotal: o };
    }, [a, o]),
    /* @__PURE__ */ /* @__PURE__ */ (0, Od.jsx)(Rd, {
      path: "battle_results.progression.completedPointsFrom." + (n ? "withLabel" : "withoutLabel"),
      className: ae(jd.base, s),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, Od.jsx)(Ad, {
          className: r?.currentTransitionWrapper,
          value: Bd.formatNumber("integral", e),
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
          children: Bt,
        }),
        total: /* @__PURE__ */ /* @__PURE__ */ (0, Od.jsx)(Ad, {
          className: r?.totalTransitionWrapper,
          value: Bd.formatNumber("integral", t),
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
          children: Bt,
        }),
        totalClass: ae(jd.total, r?.total),
        labelClass: n && ae(jd.label, r?.label),
        dividerClass: jd.divider,
      },
    })
  );
}
var qd,
  Vd,
  Gd = l(() => {
    (ne(),
      (Dd = /* @__PURE__ */ u(rs())),
      Nd(),
      Ds(),
      Zn(),
      $d(),
      Fd(),
      (Od = os()),
      (Bd = t.resolve("intl")));
  }),
  Qd = l(() => {
    qd = {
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
function Hd({
  title: e,
  titleImageProps: t,
  disabled: n,
  actionTooltipParams: s,
  onHeaderClick: r,
  onButtonAction: a,
  children: o,
  progressionCountProps: i,
  className: l,
  classNames: c,
  ...u
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Vd.jsxs)(yu, {
    className: ae(qd.card, n && qd.card__disabled, l),
    ...u,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, Vd.jsxs)(yu.Header, {
        onClick: r,
        className: ae(qd.cardHeader, c?.header?.base),
        classNames: {
          ...c?.header,
          background: ae(qd.cardHeaderBackground, c?.header?.background),
          border: ae(qd.cardHeaderBorder, c?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsxs)("div", {
            className: ae(qd.head, c?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsxs)("div", {
                className: qd.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsx)(ds, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsx)(yu.Title, {
                    className: ae(qd.title, c?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsx)(Jl, { text: e }),
                  }),
                ],
              }),
              void 0 !== a &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsx)(yu.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), a(e));
                  },
                  className: ae(qd.action, c?.action),
                  tooltipParams: s,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsx)("div", {
            className: ae(qd.tail, c?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsx)(Ud, { ...i }),
          }),
        ],
      }),
      void 0 !== o &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Vd.jsx)(yu.Content, {
          className: ae(qd.content, c?.content),
          children: o,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, Vd.jsx)("div", { className: qd.divider }),
    ],
  });
}
var Wd,
  Yd = l(() => {
    (hs(), bc(), Zn(), qu(), Gd(), Qd(), (Vd = os()));
  });
function Xd(e) {
  return (
    !(null != e && !["string", "number", "boolean"].includes(typeof e)) ||
    (!(0, Wd.isValidElement)(e) && !!Array.isArray(e) && e.every(Xd))
  );
}
var Zd,
  Kd,
  Jd,
  ep,
  tp = l(() => {
    Wd = /* @__PURE__ */ u(rs(), 1);
  }),
  np = l(() => {
    Zd = { base: "MultilineOverflow_ec9f8e47", content: "MultilineOverflow_content_b539970d" };
  });
function sp(e) {
  return e instanceof HTMLElement
    ? e.cloneNode(!0)
    : e.nodeType === Node.TEXT_NODE
      ? document.createTextNode(e.nodeValue ?? "")
      : void 0;
}
var rp,
  ap,
  op,
  ip,
  lp,
  cp = l(() => {
    (ne(),
      (Kd = /* @__PURE__ */ u(rs(), 1)),
      Zn(),
      Os(),
      hc(),
      Nd(),
      tp(),
      np(),
      (Jd = os()),
      (ep = (0, Kd.forwardRef)(function (
        {
          text: e,
          brackets: n,
          params: s,
          formatters: r,
          upgradeLegacy: a,
          split: o = !0,
          onMouseEnter: i,
          onMouseLeave: l,
          onClick: c,
          tooltipDisabled: u = !1,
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
        const v = (0, Kd.useRef)(null),
          y = (0, Kd.useRef)(null),
          [w, x] = (0, Kd.useState)(!1);
        (0, Kd.useEffect)(() => {
          if (0 === e.length) return;
          const t = v.current,
            n = y.current;
          if (!t || !n) return;
          const s = document.createElement("div");
          function r() {
            if (!t || !n) return;
            const e = t.children[0];
            if (!e) return console.warn("MultilineOverflow can't get first child to handle it", t);
            (s.remove(),
              (s.className = ae(Zd.content, t.children[0].className)),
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
                const r = sp(n);
                r ? s.appendChild(r) : console.warn("Unexpected type of target node", n);
              }
              const o = n.cloneNode(!0);
              (o.removeAttribute("style"), s.appendChild(o), t.appendChild(s));
            }
          }
          const a = new ResizeObserver(r);
          return (
            a.observe(t),
            new Lt()
              .add(zt(window, "resize", r))
              .add(a.disconnect.bind(a))
              .add(s.remove.bind(s)).dispose
          );
        }, [b, e]);
        const R = (function (e) {
            return !e || Object.values(e).every(Xd);
          })(s),
          E = (function (e, n, s) {
            return Wl({
              ...s,
              disabled: "string" != typeof e || s?.disabled,
              contentId: t.resolve("aliases").read((e) => e.common.tooltip.Param("resId")),
              args: (0, Il.useMemo)(
                () => ({ type: e, params: JSON.stringify(n), resId: n.resId }),
                [n, e],
              ),
            });
          })(
            "format_text",
            (0, Kd.useMemo)(
              () => ({
                text: e,
                params: R ? s : void 0,
                split: o,
                upgradeLegacy: a,
                brackets: n,
                resId: t.resolve("views").read((e) => e.mono.tooltips.tooltips("resId")),
              }),
              [e, n, o, a, s, R],
            ),
          ),
          T = d ?? E;
        if (
          ((0, Kd.useEffect)(() => {
            u || w || T.onMouseLeave();
          }, [w, T, d, u, R]),
          0 === e.length)
        )
          return null; /* @__PURE__ */ /* @__PURE__ */
        return (0, Jd.jsxs)("div", {
          ..._,
          onMouseEnter: function (e) {
            (i?.(e), w && !u && T.onMouseEnter(e));
          },
          onClick: function (e) {
            (c?.(e), u || T.onClick());
          },
          onMouseLeave: function (e) {
            (l?.(e), u || T.onMouseLeave());
          },
          ref: Ss([b, v]),
          className: ae(Zd.base, p, m?.base),
          style: { ...f, ...h },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Jd.jsx)(wd, {
              text: e,
              brackets: n,
              params: s,
              upgradeLegacy: a,
              split: o,
              formatters: r,
              className: m?.text,
              style: { ...g, visibility: w ? "hidden" : void 0 },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, Jd.jsx)("div", {
              ref: y,
              style: { visibility: "hidden", position: "absolute" },
              children: "...",
            }),
          ],
        });
      })));
  });
function up({
  baseValue: e,
  newValue: t,
  animationType: n = ap.simple,
  deltaVisible: s = !1,
  preViewDeltaVisible: r = !1,
  animationConfig: a,
}) {
  return {
    from: { width: e },
    to: { width: t },
    config: a ?? {
      duration: (n === ap.simple && s) || (!s && r) ? 0 : 600,
      easing: _a.easeInOutCubic,
    },
  };
}
var dp,
  pp,
  mp = l(() => {
    (El(),
      (rp = { duration: 600, easing: _a.easeInOutCubic }),
      (ap = { simple: "simple", grow: "grow", growFreeze: "growFreeze" }),
      (op = { medium: "medium", large: "large" }),
      (ip = { disabled: "disabled", doneInactive: "doneInactive", doneStatic: "doneStatic" }),
      (lp = { growing: "growing", shrinking: "shrinking", done: "done" }));
  });
function fp() {
  const e = (0, dp.useContext)(pp);
  if (!e) throw new Error("ProgressBar must be used within a ProgressBar");
  return e;
}
var hp,
  gp = l(() => {
    ((dp = /* @__PURE__ */ u(rs())), (pp = (0, dp.createContext)(void 0)));
  });
function _p(e) {
  const { activeComponents: t } = fp();
  (0, hp.useEffect)(
    () => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    [t, e],
  );
}
var bp,
  vp,
  yp,
  wp,
  xp = l(() => {
    ((hp = /* @__PURE__ */ u(rs())), gp());
  }),
  Rp = l(() => {
    bp = {
      base: "BackgroundPattern_8df99ec8",
      backgroundPattern: "BackgroundPattern_backgroundPattern_d9136c40",
      backgroundPattern__medium: "BackgroundPattern_backgroundPattern__medium_84d64a88",
      backgroundPattern__large: "BackgroundPattern_backgroundPattern__large_3e5537fc",
    };
  });
var Ep = l(() => {
  ((vp = /* @__PURE__ */ u(rs())),
    hs(),
    Zn(),
    mp(),
    gp(),
    xp(),
    Rp(),
    (yp = os()),
    (wp = (0, vp.memo)(function ({ className: e, backgroundPattern: t }) {
      const n = fp();
      return (
        _p("backgroundPattern"),
        /* @__PURE__ */ /* @__PURE__ */ (0, yp.jsx)("div", {
          className: bp.base,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, yp.jsx)(ds, {
            className: ae(
              e,
              bp.backgroundPattern,
              0 === n.percentage
                ? bp.backgroundPattern__noProgress
                : bp[`backgroundPattern__${n.size}`],
            ),
            repeat: "repeat",
            position: "left top",
            path:
              t ??
              ((s = n.size),
              (r = n.status),
              r === ip.disabled
                ? `ui.progressbar.bg_pattern_base_disabled_${s}`
                : `ui.progressbar.bg_pattern_base_${s}`),
          }),
        })
      );
      var s, r;
    })));
});
function Tp(e, t) {
  const n = fp(),
    s = ks();
  return zs((r) => {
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
var Cp,
  kp = l(() => {
    (Su(), Ds(), gp());
  });
function Pp(e = 0) {
  const t = fp(),
    n = t.soundTarget ?? Cp,
    s = ks(),
    r = Tp(e, n),
    a = zs(() => {
      t.status !== ip.doneInactive && t.progressCompleted
        ? s.play("increaseDeltaMax", { target: n })
        : s.play("progressSimple", { target: n });
    });
  return zs(({ step: e } = {}) => {
    if (!t.silent)
      return t.activeComponents.has("delta") ? r(e) : t.activeComponents.has("fill") ? a() : void 0;
  });
}
var Sp,
  Np,
  Ip,
  Mp,
  Ap,
  jp,
  Dp,
  Op,
  Bp,
  $p,
  Fp,
  Lp,
  Up,
  zp,
  qp,
  Vp,
  Gp,
  Qp,
  Hp,
  Wp = l(() => {
    (Su(), Ds(), mp(), kp(), gp(), (Cp = "progress-bar"));
  }),
  Yp = l(() => {
    Sp = {
      delta: "Delta_eb295acb",
      delta__increase: "Delta_delta__increase_e6e76b0b",
      outside: "Delta_outside_b28c01e5",
      outside__increase: "Delta_outside__increase_91391b24",
      inside: "Delta_inside_b1b3a5c5",
      inside__increase: "Delta_inside__increase_fcd871c4",
    };
  }),
  Xp = l(() => {
    (El(),
      (Np = /* @__PURE__ */ u(rs())),
      Su(),
      Zn(),
      mp(),
      gp(),
      xp(),
      Wp(),
      Yp(),
      (Ip = os()),
      (Mp = (0, Np.memo)(function ({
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
        const c = (0, Np.useRef)(null),
          u = fp(),
          [d, p] = Ki(() => ({ width: 0 })),
          [m, f] = Ki(() => ({ width: 0 })),
          [h, g] = Ki(() => ({ left: 0, width: 0 })),
          [_, ...b] = a,
          [v, y] = (0, Np.useState)(b),
          [w, x] = (0, Np.useState)(_ ?? "done"),
          R = (u.value - e) / u.maxValue,
          E = Pp(R);
        (_p("delta"),
          (0, Np.useEffect)(() => {
            if (0 === R) return;
            const [e, ...t] = a;
            (x(e ?? "done"), y(t));
          }, [p, f, a, R]));
        const T = zs(o ?? Ot);
        (0, Np.useEffect)(() => T(w), [w, T]);
        const C = zs(() => {
          const [e, ...t] = v;
          void 0 !== e ? (x(e), y(t)) : x("done");
        });
        return (
          (0, Np.useEffect)(() => {
            const e = c.current;
            if (!e || 0 === R)
              return (f.set({ width: 0 }), p.set({ width: 0 }), x("done"), void y([]));
            const s = 100 * Math.max(0, u.percentage - Math.max(0, R)),
              r = 100 * Math.abs(R);
            return (
              e.classList.toggle(Sp.delta__increase, R > 0),
              "growing" === w
                ? (g.set({ left: s, width: r }),
                  f.set({ width: 100 }),
                  void p.start({
                    from: { width: 0 },
                    to: { width: 100 },
                    config: t ?? rp,
                    onRest: C,
                    onStart: () => E({ step: w }),
                  }))
                : "shrinking" === w
                  ? (g.set({ left: s, width: r }),
                    p.set({ width: 100 }),
                    void f.start({
                      from: { width: 100 },
                      to: { width: 0 },
                      config: n ?? rp,
                      onRest: C,
                      onStart: () => E({ step: w }),
                    }))
                  : void 0
            );
          }, [g, u.percentage, R, t, p, C, f, E, n, w]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Ip.jsxs)(_l.div, {
            ...l,
            ref: Ss([i ?? null, c]),
            className: ae(r, Sp.delta),
            style: { left: h.left.to((e) => `${e}%`), width: h.width.to((e) => `${e}%`) },
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Ip.jsxs)(_l.div, {
                ...l,
                style: { width: m.width.to((e) => `${e}%`) },
                className: ae(s?.outside, Sp.outside, R > 0 && Sp.outside__increase),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Ip.jsx)(_l.div, {
                    style: { width: d.width.to((e) => `${e}%`) },
                    className: ae(s?.inside, Sp.inside, R > 0 && Sp.inside__increase),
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
  Zp = l(() => {
    Ap = {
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
  Kp = l(() => {
    (El(),
      (jp = /* @__PURE__ */ u(rs())),
      Su(),
      hs(),
      Zn(),
      mp(),
      gp(),
      Zp(),
      (Dp = os()),
      (Op = _l(ds)),
      (Bp = (0, jp.memo)(function ({ animationConfig: e, classNames: t }) {
        const n = fp(),
          { activeComponents: s } = fp(),
          r = 100 * n.percentage,
          a = 100 * (n.previous?.percentage ?? 0),
          o = void 0 === n.previous ? r : a,
          i = n.status === ip.doneStatic,
          l = Nl(),
          [c, u] = Ki(() => ({ width: o }));
        return (
          (0, jp.useEffect)(() => {
            l.run(() =>
              u.start(
                up({
                  baseValue: o,
                  newValue: r,
                  animationType: n.animationType,
                  deltaVisible: s.has("delta"),
                  preViewDeltaVisible: s.has("previewDelta"),
                  animationConfig: e,
                }),
              ),
            );
          }, [r, u, o, n.animationType, e, s, l]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Dp.jsxs)(Dp.Fragment, {
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Dp.jsx)(Op, {
                path: `ui.progressbar.bg_pattern_base_done_${n.size}`,
                className: ae(
                  t?.done,
                  Ap.done,
                  !n.progressCompleted && Ap.done__hidden,
                  n.progressCompleted && (i ? Ap.done__doneStatic : Ap.done__visible),
                ),
                repeat: "repeat",
                position: "left top",
                style: { width: c.width.to((e) => `${e}%`) },
              }),
              !i &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Dp.jsx)(Op, {
                  path: `ui.progressbar.bg_pattern_base_done_complete_${n.size}`,
                  className: ae(
                    t?.doneComplete,
                    Ap.complete,
                    n.progressCompleted && Ap.complete__visible,
                  ),
                  repeat: "repeat",
                  position: "left top",
                  style: { width: c.width.to((e) => `${e}%`) },
                }),
            ],
          })
        );
      })));
  }),
  Jp = l(() => {
    (El(),
      ($p = /* @__PURE__ */ u(rs())),
      Su(),
      hs(),
      Zn(),
      mp(),
      gp(),
      Zp(),
      (Fp = os()),
      (Lp = _l(ds)),
      (Up = (0, $p.memo)(function ({ filledPattern: e, animationConfig: t, className: n }) {
        const s = fp(),
          { activeComponents: r } = fp(),
          a = Nl(),
          o = 100 * s.percentage,
          i = 100 * (s.previous?.percentage ?? 0),
          l = void 0 === s.previous ? o : i,
          [c, u] = Ki(() => ({ width: l }));
        return (
          (0, $p.useEffect)(() => {
            a.run(() =>
              u.start(
                up({
                  baseValue: l,
                  newValue: o,
                  animationType: s.animationType,
                  deltaVisible: r.has("delta"),
                  preViewDeltaVisible: r.has("previewDelta"),
                  animationConfig: t,
                }),
              ),
            );
          }, [u, l, s.animationType, r, o, t, a]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Fp.jsx)(Lp, {
            path: e || `ui.progressbar.bg_pattern_base_filled_${s.size}`,
            className: ae(
              n,
              Ap.filled,
              s.status && Ap[`filled__${s.status}`],
              s.progressCompleted && Ap.filled__hidden,
            ),
            repeat: "repeat",
            position: "left top",
            style: { width: c.width.to((e) => `${e}%`) },
          })
        );
      })));
  }),
  em = l(() => {
    (El(),
      (zp = /* @__PURE__ */ u(rs())),
      Su(),
      Zn(),
      mp(),
      gp(),
      xp(),
      Wp(),
      Kp(),
      Jp(),
      Zp(),
      (qp = os()),
      (Vp = (0, zp.memo)(function ({
        filledPattern: e,
        classNames: t,
        className: n,
        animationConfig: s,
        ...r
      }) {
        const a = fp(),
          o = Pp(),
          i = Nl(),
          { activeComponents: l } = fp(),
          c = 100 * a.percentage,
          u = 100 * (a.previous?.percentage ?? 0),
          d = void 0 === a.previous ? c : u;
        (_p("fill"),
          (0, zp.useEffect)(() => {
            "growFreeze" === a.animationType &&
              a.progressCompleted &&
              !a.activeComponents.has("delta") &&
              o();
          }, [a.activeComponents, a.animationType, a.progressCompleted, o]));
        const [p, m] = Ki(() => ({ width: d }));
        return (
          (0, zp.useEffect)(() => {
            i.run(() =>
              m.start({
                ...up({
                  baseValue: d,
                  newValue: c,
                  animationType: a.animationType,
                  deltaVisible: l.has("delta"),
                  preViewDeltaVisible: l.has("previewDelta"),
                  animationConfig: s,
                }),
                onStart: () => o(),
              }),
            );
          }, [s, m, d, a.animationType, l, c, o, i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, qp.jsxs)("div", {
            className: ae(Ap.base, n),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, qp.jsx)(_l.div, {
                className: t?.fill,
                style: { width: p.width.to((e) => `${e}%`) },
              }),
              r.children ??
                /* @__PURE__ */ /* @__PURE__ */ (0, qp.jsxs)(qp.Fragment, {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, qp.jsx)(Up, {
                      filledPattern: e,
                      className: t?.filledPattern,
                      animationConfig: s,
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, qp.jsx)(Bp, {
                      classNames: t,
                      animationConfig: s,
                    }),
                  ],
                }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, qp.jsx)(_l.div, {
                className: ae(
                  t?.edge,
                  Ap.edge,
                  0 === a.percentage && Ap.edge__noProgress,
                  !l.has("previewDelta") && !a.progressCompleted && Ap.edge__visible,
                  a.status && Ap[`edge__${a.status}`],
                ),
                style: { left: p.width.to((e) => `${e}%`) },
              }),
            ],
          })
        );
      })),
      (Vp.Filled = Up),
      (Vp.Done = Bp));
  }),
  tm = l(() => {
    Gp = { above: "above", below: "below" };
  }),
  nm = l(() => {
    Qp = {
      base: "Indicators_f2e99d31",
      step: "Indicators_step_a78300f3",
      step__above: "Indicators_step__above_a95c746e",
      indicator: "Indicators_indicator_8484a8c7",
      label: "Indicators_label_f8c7ff1e",
    };
  });
function sm({ position: e, value: t, children: n, className: s, classNames: r }) {
  const a = fp(); /* @__PURE__ */ /* @__PURE__ */
  return (0, Hp.jsxs)("div", {
    className: ae(Qp.step, Qp[`step__${e}`], s),
    style: { left: (t / a.maxValue) * 100 + "%" },
    children: [
      e === Gp.below &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Hp.jsx)("div", {
          className: ae(Qp.indicator, r?.indicator),
        }),
      void 0 !== n &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Hp.jsx)("div", {
          className: ae(Qp.label, r?.label),
          children: n,
        }),
      e === Gp.above &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Hp.jsx)("div", {
          className: ae(Qp.indicator, r?.indicator),
        }),
    ],
  });
}
var rm,
  am,
  om,
  im,
  lm,
  cm = l(() => {
    (Zn(), gp(), tm(), nm(), (Hp = os()));
  }),
  um = l(() => {
    (Dc(),
      Zn(),
      gp(),
      xp(),
      tm(),
      cm(),
      nm(),
      (rm = os()),
      (am = yc("Indicators", Qp.base)),
      (om = function (e) {
        const t = fp();
        return (
          _p("stepIndicators"),
          /* @__PURE__ */ /* @__PURE__ */ (0, rm.jsx)(am, {
            children: wn(e.count, (n) => {
              const s = (n / (e.count - 1)) * 100,
                r = t.value >= s && 0 !== t.value; /* @__PURE__ */ /* @__PURE__ */
              return (0, rm.jsx)(
                sm,
                {
                  position: e.position,
                  value: s,
                  className: ae(e.classNames?.step, r && e.classNames?.completed),
                  classNames: e.classNames?.stepClassNames,
                  children: e.children ? e.children(n, s, r) : void 0,
                },
                n,
              );
            }),
          })
        );
      }),
      (om.Step = sm),
      (om.positions = Gp));
  }),
  dm = l(() => {
    im = {
      base: "PreviewDelta_86b01c3e",
      negative: "PreviewDelta_negative_1c375892",
      positive: "PreviewDelta_positive_be83fc48",
      negative__visible: "PreviewDelta_negative__visible_19dda1c5",
      positive__visible: "PreviewDelta_positive__visible_19dda1c5",
    };
  });
function pm({ value: e, classNames: t, ref: n, ...s }) {
  const r = fp();
  _p("previewDelta");
  const a = e - r.value,
    o = a < 0 ? "negative" : a > 0 ? "positive" : "neutral";
  if ("neutral" === o) return null;
  const i = Math.abs(a) / r.maxValue,
    l = a < 0 ? i : 0,
    c = 100 * (r.percentage - l),
    u = 100 * i; /* @__PURE__ */ /* @__PURE__ */
  return (0, lm.jsxs)("div", {
    ...s,
    "data-name": "PreviewDelta",
    ref: n,
    className: ae(im.base, s.className),
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...s.style },
        className: ae(t?.negative, im.negative, "negative" === o && im.negative__visible),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...s.style },
        className: ae(t?.positive, im.positive, "positive" === o && im.positive__visible),
      }),
    ],
  });
}
var mm,
  fm,
  hm = l(() => {
    (Zn(), gp(), xp(), dm(), (lm = os()));
  });
function gm(e) {
  const [t, n] = (0, mm.useState)(Math.min(e.value, e.maxValue)),
    [s, r] = (0, mm.useState)(e.maxValue),
    a = Is(t),
    o = Is(s),
    i = (0, mm.useRef)(/* @__PURE__ */ new Set()),
    l = zs((t) => n(Math.min(t, e.maxValue))),
    c = zs((e) => i.current.has(e));
  ((0, mm.useLayoutEffect)(() => {
    l(e.value);
  }, [e.value, l]),
    (0, mm.useLayoutEffect)(() => {
      r(e.maxValue);
    }, [e.maxValue]));
  const u = zs((t) => e.onValueChange?.(t));
  (0, mm.useEffect)(() => {
    u(t);
  }, [u, t]);
  const d = zs((t) => e.onMaxValueChange?.(t));
  (0, mm.useEffect)(() => {
    d(s);
  }, [d, s]);
  const p = (0, mm.useMemo)(() => {
    if (void 0 !== a && void 0 !== o) return { value: a, maxValue: o, percentage: a / o };
  }, [a, o]);
  vn(s > 0, "ProgressBar: maxValue must be greater than 0");
  const m = (0, mm.useMemo)(() => {
      const n = t / s === 1 && e.status !== ip.doneInactive;
      return e.animationType === ap.growFreeze ? n && e.maxValueAchieved : n;
    }, [s, e.animationType, e.maxValueAchieved, e.status, t]),
    f = (0, mm.useMemo)(
      () => ({
        value: t,
        maxValue: s,
        setValue: l,
        setMaxValue: r,
        animationType: e.animationType ?? ap.simple,
        size: e.size,
        status: e.status,
        previous: p,
        activeComponents: i.current,
        progressCompleted: m,
        hasComponent: c,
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
        c,
      ],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, fm.jsx)(pp.Provider, { value: f, children: e.children });
}
var _m,
  bm,
  vm,
  ym,
  wm,
  xm,
  Rm,
  Em,
  Tm,
  Cm,
  km,
  Pm,
  Sm,
  Nm,
  Im,
  Mm,
  Am,
  jm,
  Dm,
  Om,
  Bm,
  $m,
  Fm = l(() => {
    ((mm = /* @__PURE__ */ u(rs())), Su(), Zn(), mp(), gp(), (fm = os()));
  }),
  Lm = l(() => {
    _m = {
      background: "ProgressBar_background_b4143753",
      base: "ProgressBar_27c2305c",
      base__medium: "ProgressBar_base__medium_97d40af9",
      base__large: "ProgressBar_base__large_56a06125",
      base__disabled: "ProgressBar_base__disabled_c8466b10",
      base__done: "ProgressBar_base__done_dcd0e31a",
      border: "ProgressBar_border_cc9e47f4",
    };
  }),
  Um = l(() => {
    (Dc(),
      Zn(),
      mp(),
      Ep(),
      Xp(),
      em(),
      um(),
      hm(),
      Fm(),
      Lm(),
      (bm = os()),
      (vm = yc("ProgressBar", _m.base, {
        variants: { size: { medium: _m.base__medium, large: _m.base__large } },
      })),
      (ym = function ({
        size: e = op.medium,
        backgroundPattern: t,
        status: n,
        className: s,
        classNames: r,
        ...a
      }) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, bm.jsx)(gm, {
          size: e,
          status: n,
          ...a,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, bm.jsxs)(vm, {
            size: e,
            className: ae(s, a.value === a.maxValue && n !== ip.doneInactive && _m.base__done),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, bm.jsx)("div", {
                className: ae(_m.border, _m[`border__${e}`], r?.border),
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, bm.jsx)("div", { className: ae(_m.background, r?.background) }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, bm.jsx)(wp, {
                backgroundPattern: t,
                className: r?.backgroundPattern,
              }),
              a.children,
            ],
          }),
        });
      }),
      (ym.Fill = Vp),
      (ym.Delta = Mp),
      (ym.PreviewDelta = pm),
      (ym.NumberIndicators = om),
      (ym.sizes = op),
      (ym.statuses = ip),
      (ym.animations = ap));
  }),
  zm = l(() => {
    wm = { wrapper: "ProgressBar_wrapper_a944db13", base: "ProgressBar_3bfd178a" };
  }),
  qm = l(() => {
    (El(),
      (xm = /* @__PURE__ */ u(rs())),
      Um(),
      mp(),
      zm(),
      (Rm = os()),
      (Em = [lp.growing, lp.shrinking]),
      (Tm = (0, xm.memo)(function ({ progressBar: e, fill: t, delta: n, wrapperSpringProps: s }) {
        const r = Ki({ from: { opacity: 1 }, ...s }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Rm.jsx)(ym, {
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Rm.jsxs)(_l.div, {
            className: wm.wrapper,
            style: r,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Rm.jsx)(ym.Fill, { ...t }),
              void 0 !== n &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Rm.jsx)(ym.Delta, {
                  ...n,
                  steps: n?.steps ?? Em,
                }),
            ],
          }),
        });
      })));
  }),
  Vm = l(() => {
    Cm = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
    };
  }),
  Gm = l(() => {
    ((km = /* @__PURE__ */ u(rs())),
      Dc(),
      Zn(),
      $d(),
      Vm(),
      (Pm = os()),
      (Sm = yc("ProgressStatsLabel", Cm.label)),
      (Nm = (0, km.forwardRef)(({ className: e, text: t, transitionProps: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsx)("div", {
          ...s,
          className: ae(Cm.label, e),
          ref: r,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsx)(Ad, {
            value: t,
            transition: n,
            children: Bt,
          }),
        }),
      )));
  }),
  Qm = l(() => {
    ((Im = /* @__PURE__ */ u(rs())),
      Nd(),
      Ds(),
      Zn(),
      $d(),
      Vm(),
      (Mm = os()),
      (Am = (0, Im.forwardRef)(({ value: e, className: t, total: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Mm.jsx)("div", {
          ...s,
          ref: r,
          className: ae(Cm.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Mm.jsx)(Rd, {
            path: n ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      (jm = (0, Im.forwardRef)(
        ({ value: e, className: t, total: n, transition: s, target: r, ...a }, o) => {
          const i = ks(),
            l = (0, Im.useMemo)(
              () => ({
                value: e,
                textPath: n
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, n],
            ),
            c = (0, Im.useRef)(s);
          return (
            (0, Im.useEffect)(() => {
              c.current = s;
            }, [s]),
            /* @__PURE__ */ /* @__PURE__ */ (0, Mm.jsx)("div", {
              ...a,
              ref: o,
              className: ae(Cm.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Mm.jsx)(Ad, {
                value: l,
                transition: {
                  ...s,
                  enter: {
                    ...s.enter,
                    onRest: (...e) => {
                      (!0 !== c.current.immediate &&
                        i.play("numbersShown", { target: r ?? "mission-progress:received-value" }),
                        "function" == typeof s?.enter?.onRest && s.enter.onRest(...e));
                    },
                  },
                },
                children: (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Mm.jsx)(Rd, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  Hm = l(() => {
    (Dc(),
      Gm(),
      Qm(),
      ((Dm = yc("ProgressStats")).Label = Sm),
      (Dm.ReceivedValue = Am),
      (Dm.AnimatedReceivedValue = jm),
      (Dm.AnimatedLabel = Nm));
  });
function Wm() {
  const e = (0, Om.useContext)(Bm);
  return (vn(void 0 !== e, "useCondition must be used under conditionContext.Provider"), e);
}
function Ym() {
  const e = (0, Om.useContext)($m);
  return (vn(void 0 !== e, "useMissionCard must be used under missionCardContext.Provider"), e);
}
var Xm,
  Zm,
  Km,
  Jm,
  ef,
  tf,
  nf,
  sf,
  rf = l(() => {
    ((Om = /* @__PURE__ */ u(rs())),
      Zn(),
      (Bm = (0, Om.createContext)(void 0)),
      ($m = (0, Om.createContext)(void 0)));
  }),
  af = l(() => {
    Xm = {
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
function of({ completed: e, rewardsGlowRef: t, completedMarkRef: n }) {
  const { progression: s } = Wm(),
    { animation: r, immediateAnimation: a } = Ym(),
    o = xi(),
    i = xi(),
    [[l, c], u] = (0, Zm.useState)(() => {
      if (!s) return [0, 0];
      const e = Math.max(0, s.current - s.earned);
      return [e, e];
    });
  ((0, Zm.useEffect)(() => {
    (r || a) &&
      s &&
      (function (e) {
        u(([, t]) => [t, e]);
      })(s.current >= s.total ? s.total : s.current);
  }, [r, a, s]),
    (0, Zm.useEffect)(() => {
      e && !s && (r || a) && (n?.start(), t?.start());
    }, [s, e, n, t, r, a]),
    (0, Zm.useEffect)(() => {
      a && (o.start(), i.start(), e && (n?.start(), t?.start()));
    }, [a, e, o, i, n, t]));
  const d = (0, Zm.useMemo)(() => {
    if (void 0 !== s)
      return {
        progress: {
          value: c,
          silent: a,
          animationType: ap.grow,
          status: ip.doneStatic,
          maxValue: s.total,
          className: Xm.progressbar,
          maxValueAchieved: c === s.total,
        },
        delta: a
          ? void 0
          : {
              from: l,
              steps: l === c ? [] : [lp.growing, lp.shrinking],
              growAnimationConfig: { duration: Jm, easing: tf },
              shrinkAnimationConfig: { duration: Jm, easing: tf },
              onState(t) {
                t === lp.done &&
                  c === s.current &&
                  s.earned > 0 &&
                  (o.start(), i.start(), e && n?.start());
              },
            },
        fill: { animationConfig: { duration: a ? 0 : Jm, easing: tf } },
      };
  }, [a, l, c, s, e, o, i, n]);
  return s
    ? (vn.log(
        s.total >= s.current && s.current >= 0,
        `Unexpected progression values: current(${s.current}), total(${s.total})`,
      ),
      /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsxs)("div", {
        className: Xm.progression,
        children: [
          void 0 !== d &&
            /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)(Tm, {
              progressBar: d.progress,
              delta: d.delta,
              fill: d.fill,
            }),
          /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsxs)("div", {
            className: Xm.numberStats,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)(zd, {
                current: a ? s.current : c,
                total: s.total,
                className: Xm.progressionCounter,
                transitionCurrent: { ref: o, immediate: a },
                transitionTotal: { immediate: a },
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)(Dm.AnimatedReceivedValue, {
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
function lf({ questsAmount: e }) {
  const { title: t, icon: n, completed: s, progression: r, hideTitle: a } = Wm(),
    { completed: o } = Ym();
  if ((!n && !t) || a) return null;
  const i = (function ({ icon: e, conditionCompleted: t, questsAmount: n, questCompleted: s }) {
    if (e && e.default.path) return (n && n > 1) || (s && 1 === n) || t ? e : void 0;
  })({
    icon: n,
    questCompleted: o,
    questsAmount: e,
    conditionCompleted: s,
  }); /* @__PURE__ */ /* @__PURE__ */
  return (0, Km.jsxs)("div", {
    className: Xm.title,
    children: [
      void 0 !== i &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)("div", {
          style: { backgroundImage: `url(${i.default.path})` },
          className: ae(Xm.titleIcon, i.default.isGold && Xm.titleIcon__gold),
        }),
      r ? C.formatNumber("integral", r.total) : t?.trim(),
    ],
  });
}
function cf({ guiDisabledDescription: e }) {
  const { description: t, conditionType: n } = Wm();
  return n && ef.includes(n)
    ? null
    : /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)("div", {
        className: Xm.description,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)(ep, {
          text: Ee(e ?? t),
          className: Xm.multiline,
        }),
      });
}
function uf({ condition: e, ...t }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Km.jsx)(Bm.Provider, {
    value: e,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)("div", {
      ...t,
      className: ae(Xm.content, e.completed && Xm.content__completed),
    }),
  });
}
function df(e) {
  const t = e.completed && e.multiQuest;
  return (
    e.lastCondition && t && e.animation && (e.rewardsGlowRef?.start(), e.completedMarkRef?.start()),
    /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)(sf.Root, {
      condition: e.value,
      children: /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsxs)(sf.Body, {
        children: [
          /* @__PURE__ */
          /* @__PURE__ */ (0, Km.jsx)(sf.Title, { questsAmount: e.questsAmount }),
          /* @__PURE__ */
          /* @__PURE__ */ (0, Km.jsx)(sf.Description, {
            guiDisabledDescription: e.guiDisabledDescription,
          }),
          !t &&
            /* @__PURE__ */ /* @__PURE__ */ (0, Km.jsx)(sf.Progression, {
              rewardsGlowRef: e.rewardsGlowRef,
              completedMarkRef: e.completedMarkRef,
              completed: e.completed,
            }),
        ],
      }),
    })
  );
}
var pf,
  mf,
  ff,
  hf,
  gf,
  _f,
  bf,
  vf,
  yf,
  wf,
  xf,
  Rf,
  Ef,
  Tf,
  Cf,
  kf,
  Pf,
  Sf,
  Nf,
  If,
  Mf,
  Af,
  jf,
  Df,
  Of,
  Bf,
  $f,
  Ff,
  Lf = l(() => {
    (F(),
      El(),
      (Zm = /* @__PURE__ */ u(rs())),
      cp(),
      Dc(),
      mp(),
      Zn(),
      qm(),
      Gd(),
      Hm(),
      rf(),
      af(),
      (Km = os()),
      (Jm = 600),
      (ef = ["win", "isAlive"]),
      (tf = oe.cubicBezier(0.33, 0, 0.25, 1)),
      (nf = yc("MissionCardBody", Xm.body)),
      (sf = { Condition: df, Root: uf, Description: cf, Title: lf, Body: nf, Progression: of }));
  }),
  Uf = l(() => {
    ((pf = /* @__PURE__ */ (function (e) {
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
      (mf = /* @__PURE__ */ (function (e) {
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
      (ff = /* @__PURE__ */ (function (e) {
        return (
          (e.MULTI = "multi"),
          (e.CURRENCY = "currency"),
          (e.PREMIUM_PLUS = "premium_plus"),
          (e.NUMBER = "number"),
          (e.STRING = "string"),
          e
        );
      })({})),
      (hf = /* @__PURE__ */ (function (e) {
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
      (gf = /* @__PURE__ */ (function (e) {
        return ((e.BATTLE_BOOSTER = "battleBooster"), e);
      })({})),
      (_f = /* @__PURE__ */ (function (e) {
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
  zf = /* @__PURE__ */ c((e, t) => {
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
  qf = l(() => {
    (ne(),
      Uf(),
      (bf = [
        pf.Items,
        pf.Equipment,
        pf.Xp,
        pf.XpFactor,
        pf.Blueprints,
        pf.BlueprintsAny,
        pf.Goodies,
        pf.Berths,
        pf.Slots,
        pf.Tokens,
        pf.CrewSkins,
        pf.CrewBooks,
        pf.Customizations,
        pf.CreditsFactor,
        pf.TankmenXp,
        pf.TankmenXpFactor,
        pf.FreeXpFactor,
        pf.BattleToken,
        pf.LootBox,
        pf.PremiumUniversal,
        pf.NaturalCover,
        pf.BpCoin,
        pf.BattlePassSelectToken,
        pf.BattlaPassFinalAchievement,
        pf.BattleBadge,
        pf.BonusX5,
        pf.CrewBonusX3,
        pf.EpicSelectToken,
        pf.Comp7TokenWeeklyReward,
        pf.DeluxeGift,
        pf.BattleBoosterGift,
        pf.OptionalDevice,
        pf.TmanToken,
        pf.Pet,
      ]),
      (vf = [pf.Gold, pf.Credits, pf.Crystal, pf.FreeXp]),
      (yf = [pf.BattlePassPoints, pf.EquipCoin]),
      (wf = [pf.PremiumPlus, pf.Premium]),
      (xf = (e) => {
        switch (e) {
          case mf.S600x450:
            return "c_600x450";
          case mf.S400x300:
            return "c_400x300";
          case mf.S296x222:
            return "c_296x222";
          case mf.S232x174:
            return "c_232x174";
          case mf.Big:
            return "c_80x80";
          case mf.Small:
            return "c_48x48";
          default:
            return e;
        }
      }),
      (Rf = (e) =>
        bf.includes(e)
          ? ff.MULTI
          : vf.includes(e)
            ? ff.CURRENCY
            : yf.includes(e)
              ? ff.NUMBER
              : wf.includes(e)
                ? ff.PREMIUM_PLUS
                : ff.STRING),
      (Ef = ["engravings", "backgrounds"]),
      (Tf = ["engraving", "background"]),
      (Cf = (e, t, n) => {
        const s = Ef[e];
        if (s) {
          const r = R.images.gui.maps.icons.dogtags.$dyn(t).$dyn(s),
            a = r.$dyn(n);
          return !a && Tf[e] ? `${r.$dyn(Tf[e])}` : `${a}`;
        }
        return (
          console.error(
            "Unreachable branch: add dogTagType and icon folder for corresponding icon matching",
          ),
          ""
        );
      }),
      (kf = (e, t = mf.Small) => {
        const { name: n, type: s, value: r, icon: a, item: o, dogTagType: i } = e,
          l = t === mf.S24x24 ? mf.Small : t,
          c = xf(l);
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
            return Cf(i, l, a);
          case "dossier_badge":
            return `R.images.gui.maps.icons.quests.bonuses.badges.${c}.${a}`;
          case "dossier_achievement":
            return `R.images.gui.maps.icons.achievement.${c}.${a}`;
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
            return `R.images.gui.maps.icons.collectionItems.${c}.${a}`;
          default:
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${n}`;
        }
      }),
      (Pf = (e, t) => ({ args: e, contentId: t })),
      (Sf = [mf.Small, mf.Big]),
      (Nf = (e, t) => {
        if (void 0 === t || !Sf.includes(e)) return null;
        switch (t) {
          case hf.BATTLE_BOOSTER:
          case hf.BATTLE_BOOSTER_REPLACE:
            return gf.BATTLE_BOOSTER;
        }
      }),
      (If = (e) => {
        if (void 0 === e) return null;
        switch (e) {
          case hf.BATTLE_BOOSTER:
            return _f.BATTLE_BOOSTER;
          case hf.BATTLE_BOOSTER_REPLACE:
            return _f.BATTLE_BOOSTER_REPLACE;
          case hf.BUILT_IN_EQUIPMENT:
            return _f.BUILT_IN_EQUIPMENT;
          case hf.EQUIPMENT_PLUS:
            return _f.EQUIPMENT_PLUS;
          case hf.EQUIPMENT_TROPHY_BASIC:
            return _f.EQUIPMENT_TROPHY_BASIC;
          case hf.EQUIPMENT_TROPHY_UPGRADED:
            return _f.EQUIPMENT_TROPHY_UPGRADED;
          case hf.EQUIPMENT_MODERNIZED_UPGRADED_1:
            return _f.EQUIPMENT_MODERNIZED_UPGRADED_1;
          case hf.EQUIPMENT_MODERNIZED_UPGRADED_2:
            return _f.EQUIPMENT_MODERNIZED_UPGRADED_2;
          case hf.EQUIPMENT_MODERNIZED_UPGRADED_3:
            return _f.EQUIPMENT_MODERNIZED_UPGRADED_3;
          case hf.PROGRESSION_STYLE_UPGRADED_1:
            return _f.PROGRESSION_STYLE_UPGRADED_1;
          case hf.PROGRESSION_STYLE_UPGRADED_2:
            return _f.PROGRESSION_STYLE_UPGRADED_2;
          case hf.PROGRESSION_STYLE_UPGRADED_3:
            return _f.PROGRESSION_STYLE_UPGRADED_3;
          case hf.PROGRESSION_STYLE_UPGRADED_4:
            return _f.PROGRESSION_STYLE_UPGRADED_4;
          case hf.PROGRESSION_STYLE_UPGRADED_5:
            return _f.PROGRESSION_STYLE_UPGRADED_5;
          case hf.PROGRESSION_STYLE_UPGRADED_6:
            return _f.PROGRESSION_STYLE_UPGRADED_6;
          case hf.ATTACHMENT_RARE:
            return _f.ATTACHMENT_RARE;
          case hf.ATTACHMENT_EPIC:
            return _f.ATTACHMENT_EPIC;
          case hf.ATTACHMENT_LEGENDARY:
            return _f.ATTACHMENT_LEGENDARY;
        }
      }),
      (Mf = (e, n) => {
        const s = t.resolve("intl");
        if (void 0 === e) return null;
        switch (n) {
          case ff.MULTI: {
            const t = Number(e);
            return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
          }
          case ff.CURRENCY:
          case ff.NUMBER:
            return s.formatNumber(s.numberFormats[0] || "integral", Number(e));
          case ff.PREMIUM_PLUS: {
            const t = Number(e);
            return isNaN(t) ? e : null;
          }
          default:
            return e;
        }
      }));
  }),
  Vf = l(() => {
    Af = {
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
  Gf = l(() => {
    (ne(),
      (jf = /* @__PURE__ */ u(zf(), 1)),
      hc(),
      Uf(),
      qf(),
      Vf(),
      (Df = os()),
      (Of = t.resolve("images")),
      (Bf = new Map([
        [mf.S24x24, mf.Small],
        [mf.S48x48, mf.Small],
      ])),
      ($f = ({
        name: e,
        image: t,
        isPeriodic: n = !1,
        isFixedBoxSize: s = !0,
        size: r = mf.Big,
        special: a,
        value: o,
        valueType: i,
        title: l,
        style: c,
        className: u,
        classNames: d,
        tooltipArgs: p,
        periodicIconTooltipArgs: m,
      }) => {
        const f = Bf.has(r) ? Bf.get(r) : r,
          h = Nf(r, a),
          g = If(a),
          _ = Mf(o, i),
          b = Wl({
            contentId: p?.contentId ?? 0,
            args: p?.args,
            resId: p?.resId,
            decoratorId: p?.decoratorId,
          }),
          v = Yl({ header: m?.header, body: m?.body }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Df.jsxs)("div", {
          className: (0, jf.default)(Af.base, Af[`base__${r}`], !s && Af.base__dynamicBox, u),
          style: c,
          ...b,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsxs)(Df.Fragment, {
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, Df.jsxs)("div", {
                  className: (0, jf.default)(
                    Af.image,
                    s ? Af.image__fixedBox : Af[`image__${r}`],
                    d?.image,
                  ),
                  children: [
                    h &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsx)("div", {
                        className: (0, jf.default)(Af.highlight, d?.highlight),
                        style: {
                          backgroundImage: `url(${Of.readOrEmpty(`quests.bonuses.${f}.${h}_highlight`)})`,
                        },
                      }),
                    t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsx)("div", {
                        className: (0, jf.default)(Af.icon, d?.rewardIcon),
                        style: { backgroundImage: `url(${t})` },
                      }),
                    g &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsx)("div", {
                        className: (0, jf.default)(Af.overlay, d?.overlay),
                        style: {
                          backgroundImage: `url(${Of.readOrEmpty(`quests.bonuses.${f}.${g}_overlay`)})`,
                        },
                      }),
                  ],
                }),
                _ &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsx)("div", {
                    className: (0, jf.default)(
                      Af.info,
                      Af[`info__${e}`],
                      i === ff.MULTI && Af.info__multi,
                      d?.info,
                    ),
                    children: _,
                  }),
                l &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsx)("div", {
                    className: Af.title,
                    children: l,
                  }),
              ],
            }),
            n &&
              /* @__PURE__ */ /* @__PURE__ */ (0, Df.jsx)("div", {
                className: (0, jf.default)(Af.timer, d?.periodicIcon),
                ...v,
              }),
          ],
        });
      }));
  });
var Qf,
  Hf,
  Wf,
  Yf,
  Xf,
  Zf,
  Kf,
  Jf,
  eh,
  th = l(() => {
    (ne(),
      Nd(),
      Ju(),
      md(),
      (Ff = Object.fromEntries(Object.entries(Zu).map(([e]) => [e, (e) => e]))));
  }),
  nh = l(() => {
    Qf = {
      base: "RewardsList_b956755b",
      base__vertical: "RewardsList_base__vertical_59db3c9f",
      reward: "RewardsList_reward_fc200613",
      reward__vertical: "RewardsList_reward__vertical_5f09c6e0",
      boxRewardClassName: "RewardsList_boxRewardClassName_882c908d",
    };
  }),
  sh = l(() => {
    (ne(),
      (Hf = /* @__PURE__ */ u(zf(), 1)),
      (Wf = /* @__PURE__ */ u(rs(), 1)),
      th(),
      xd(),
      Uf(),
      Gf(),
      nh(),
      (Yf = os()),
      (Xf = { [mf.S24x24]: mf.Small, [mf.S48x48]: mf.Small }),
      (Zf = (0, Wf.memo)(function ({
        data: e,
        isFixedBoxSize: n,
        size: s = mf.Big,
        isVertical: r = !1,
        count: a,
        classMix: o,
        rewardItemClassMix: i,
        boxRewardTooltip: l,
        boxRewardValue: c,
        boxRewardClassName: u,
        boxRewardClassNames: d,
      }) {
        const p = t.resolve("strings"),
          m = t.resolve("images"),
          f =
            "number" == typeof a && a < e.length
              ? `${m.readOrEmpty(`quests.bonuses.${Xf[s] ?? s}.default`)}`
              : void 0,
          h =
            c ||
            (function (e, t = {}) {
              const n = Vu(e, yd);
              return String(pd(n, Ff, t));
            })(_d(p.readOrEmpty("tooltips.quests.awards.additional.bottom")), {
              count: e.length - (a || 0),
            }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Yf.jsx)("div", {
          className: (0, Hf.default)(Qf.base, r && Qf.base__vertical, o),
          children:
            void 0 !== f
              ? /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsxs)(Yf.Fragment, {
                  children: [
                    e
                      .slice(0, a)
                      .map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(
                          "div",
                          {
                            className: (0, Hf.default)(Qf.reward, r && Qf.reward__vertical, i),
                            children: /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)($f, {
                              size: s,
                              isFixedBoxSize: n,
                              ...e,
                            }),
                          },
                          t,
                        ),
                      ),
                    /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)("div", {
                      className: (0, Hf.default)(Qf.reward, r && Qf.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)($f, {
                        name: "more",
                        isFixedBoxSize: n,
                        image: f,
                        size: s,
                        value: h,
                        tooltipArgs: l,
                        className: (0, Hf.default)(Qf.boxRewardClassName, u),
                        classNames: d,
                      }),
                    }),
                  ],
                })
              : e.map((e, t) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(
                    "div",
                    {
                      className: (0, Hf.default)(Qf.reward, r && Qf.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)($f, {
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
  rh = l(() => {
    (Gf(), sh());
  });
function ah({
  bonuses: e,
  size: t,
  resId: n,
  boxRewardTooltipArgs: s,
  maxRewardsCount: r,
  questId: a,
  ...o
}) {
  const i = (0, Kf.useMemo)(
      () =>
        sn(e, (e) => ({
          size: t,
          name: e.name,
          image: kf(e, t),
          value: e.value,
          valueType: Rf(e.name),
          special: "overlayType" in e && eh(e.overlayType) ? e.overlayType : void 0,
          tooltipArgs: {
            ...Pf(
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
    c = (0, Kf.useMemo)(
      () =>
        s || {
          contentId: R.views.lobby.tooltips.AdditionalRewardsTooltip("resId"),
          args: { showFromIndex: l },
          resId: n,
        },
      [l, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, Jf.jsx)(Zf, { ...o, data: i, count: l, boxRewardTooltip: c, size: t });
}
var oh,
  ih,
  lh,
  ch,
  uh,
  dh,
  ph,
  mh,
  fh,
  hh = l(() => {
    ((Kf = /* @__PURE__ */ u(rs())),
      rh(),
      Uf(),
      qf(),
      Zn(),
      (Jf = os()),
      (eh = (e) =>
        !("string" != typeof e || !Object.values(hf).includes(e)) ||
        (console.warn(`Invalid overlayType value: ${e}`), !1)));
  }),
  gh = l(() => {
    oh = {
      glowContainer: "AnimatedRewards_glowContainer_82630782",
      base: "AnimatedRewards_c981a355",
      rewardsWrapper: "AnimatedRewards_rewardsWrapper_11b576b3",
      glow: "AnimatedRewards_glow_3a2cd010",
      glowImage: "AnimatedRewards_glowImage_4ecce597",
    };
  }),
  _h = l(() => {
    (El(),
      (ih = /* @__PURE__ */ u(rs())),
      hs(),
      Zn(),
      hh(),
      gh(),
      (lh = os()),
      (ch = oe.cubicBezier(0.33, 0, 0.67, 1)),
      (uh = oe.cubicBezier(0.23, 0, 0.57, 1)),
      (dh = (0, ih.forwardRef)(function (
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
        const c = xi(),
          [u] = Ki(() => ({
            ref: e,
            from: { opacity: 0, scale: 0.6 },
            to: async (e) => {
              (await e({ opacity: 1, scale: 0.8, config: { duration: 330, easing: ch } }),
                c.start(),
                await e({ opacity: 0, scale: 1, config: { duration: 330, easing: ch } }));
            },
          })),
          [d] = Ki(() => ({
            ref: c,
            immediate: t,
            from: { opacity: 1 },
            to: { opacity: 0.4, config: { duration: 330, easing: uh } },
          }));
        return (
          (0, ih.useEffect)(() => {
            t && (e?.pause(), e?.start({ immediate: !0, to: { opacity: 0, scale: 1 } }), c.start());
          }, [t]),
          /* @__PURE__ */ /* @__PURE__ */ (0, lh.jsxs)("div", {
            ref: l,
            className: ae(oh.base, a),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, lh.jsx)(_l.div, {
                style: d,
                className: ae(oh.rewardsWrapper, o?.rewardsWrapper),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, lh.jsx)(ah, {
                  ...i,
                  maxRewardsCount: n,
                  bonuses: s,
                  boxRewardTooltipArgs: r,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, lh.jsx)("div", {
                className: ae(oh.glowContainer, o?.glowContainer),
                children: wn(n ? Math.min(n, s.length) : s.length, (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, lh.jsx)(
                    _l.div,
                    {
                      style: u,
                      className: oh.glow,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, lh.jsx)(
                        ds,
                        { path: "post_battle.progression.reward_glow", className: oh.glowImage },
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
function bh({
  completed: e,
  rewardsGlowRef: t,
  bonuses: n,
  maxRewardsCount: s,
  rewardsTooltipResId: r,
  boxRewardTooltipContentId: a,
  immediateAnimation: o,
  questId: i,
  level: l,
  chapter: c,
  rewardType: u,
  className: d,
  rewardItemClassName: p,
}) {
  const m = (0, ph.useMemo)(
      () =>
        (function ({ limit: e, rewardsTooltipResId: t, boxRewardTooltipContentId: n, ...s }) {
          return {
            contentId: n ?? fh.read((e) => e.lobby.tooltips.AdditionalRewardsTooltip("resId")),
            args: { showFromIndex: e - 1, ...s },
            resId: t,
          };
        })({
          limit: s,
          rewardsTooltipResId: r,
          boxRewardTooltipContentId: a,
          rewardType: u,
          level: l ? l - 1 : void 0,
          chapter: c,
          questId: i,
        }),
      [s, r, a, u, l, c, i],
    ),
    f = {
      bonuses: n,
      questId: i,
      maxRewardsCount: s,
      size: mf.Small,
      resId: r,
      boxRewardTooltipArgs: m,
      rewardItemClassMix: p,
    };
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, mh.jsx)(dh, {
        ...f,
        animationRef: t,
        immediateAnimation: o,
        className: d,
        classNames: { glowContainer: d },
      })
    : /* @__PURE__ */ /* @__PURE__ */ (0, mh.jsx)(ah, { ...f, classMix: d });
}
var vh,
  yh,
  wh,
  xh,
  Rh,
  Eh,
  Th,
  Ch,
  kh,
  Ph = l(() => {
    (ne(),
      (ph = /* @__PURE__ */ u(rs())),
      Uf(),
      hh(),
      _h(),
      (mh = os()),
      (fh = t.resolve("views")));
  }),
  Sh = l(() => {
    vh = { base: "CompletedMark_fc4eee08", glow: "CompletedMark_glow_33775180" };
  }),
  Nh = l(() => {
    (El(),
      (yh = /* @__PURE__ */ u(rs())),
      (wh = as()),
      hs(),
      Ds(),
      Zn(),
      Sh(),
      (xh = os()),
      (Rh = oe.cubicBezier(1, 0, 0.95, 1)),
      (Eh = oe.cubicBezier(0.45, 0, 0.52, 1)),
      (Th = (0, yh.forwardRef)(function (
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
          classNames: c,
          onGlowRest: u,
          ...d
        },
        p,
      ) {
        const m = (0, yh.useRef)(i),
          f = ks(),
          h = (0, wh.useAdaptive)(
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
          [g, _] = Ki(() => ({ from: { opacity: 0 } })),
          [b] = Ki(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: Rh },
                immediate: m.current?.immediate,
                onStart: () => {
                  !0 !== m.current?.immediate &&
                    f.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: Rh },
                immediate: m.current?.immediate,
              },
            ],
            onRest: () => {
              _.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Eh } },
                  { opacity: 0, config: { duration: 160, easing: Eh } },
                ],
                onRest: u,
              });
            },
            ...m,
          }));
        return (
          (0, yh.useEffect)(() => {
            m.current = i;
          }, [i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, xh.jsxs)("div", {
            className: ae(vh.base, n),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, xh.jsx)(_l.div, {
                style: g,
                className: ae(vh.glow, c?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, xh.jsx)(ds, {
                  width: o?.width ?? h.glow.width,
                  height: o?.height ?? h.glow.height,
                  path: o?.path ?? h.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, xh.jsx)(_l.div, {
                ...d,
                style: { ...b, ...l },
                ref: p,
                className: c?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, xh.jsx)(ds, {
                  width: r ?? h.icon.width,
                  height: a ?? h.icon.height,
                  path: s ?? h.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (0, yh.forwardRef)(function ({ path: e, width: t, height: n, ...s }, r) {
        const a = (0, wh.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, xh.jsx)(ds, {
          ...s,
          ref: r,
          width: t ?? a.size,
          height: n ?? a.size,
          path: e ?? a.path,
        });
      }));
  }),
  Ih = l(() => {
    Ch = /* @__PURE__ */ (function (e) {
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
  });
function Mh({ value: e, questType: t, className: n }) {
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, kh.jsx)("div", {
        className: ae(
          Xm.iconImage,
          Xm.iconImage__regular,
          t === Ch.PREMIUM && Xm.iconImage__gold,
          n,
        ),
        style: { backgroundImage: `url(${e})` },
      })
    : null;
}
var Ah,
  jh,
  Dh,
  Oh,
  Bh,
  $h = l(() => {
    (Ih(), Zn(), af(), (kh = os()));
  }),
  Fh = l(() => {
    /* @__PURE__ */ (u(rs()),
      (Ah = os()),
      (jh = (e) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Ah.jsx)("svg", {
          width: 13,
          height: 7,
          viewBox: "0 0 13 7",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Ah.jsx)("path", {
            d: "M9 7L13 3.49026L9 0V2.98374L0 3V4H9V7Z",
            fill: "#454443",
          }),
        })));
  });
function Lh(e) {
  return "none" === e.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsx)("div", {
        className: ae(Xm.separator, Xm.separator__none, e.className),
      })
    : "union" === e.type
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsx)("div", {
          className: ae(Xm.separator, Xm.separator__union, e.className),
        })
      : "or" === e.type
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsxs)("div", {
            className: ae(Xm.separator, Xm.separator__or, e.className),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Oh.jsx)(jh, {
                width: 16,
                height: 16,
                className: Xm.invertedArrow,
              }),
              Bh.readOrEmpty("battle_results.conditions.type.or"),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Oh.jsx)(jh, { width: 16, height: 16, className: Xm.arrow }),
            ],
          })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsx)("div", {
            className: ae(Xm.separator, Xm.separator__and, e.className),
            children: Bh.readOrEmpty("battle_results.conditions.type.and"),
          });
}
function Uh(e) {
  if (!e.children) return null;
  const t = Dh.Children.toArray(e.children); /* @__PURE__ */ /* @__PURE__ */
  return (0, Oh.jsx)(Oh.Fragment, {
    children: rn(
      t,
      (e) => null != e,
      (t, n) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsxs)(
          Dh.Fragment,
          { children: [n > 0 && /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsx)(Lh, { ...e }), t] },
          n,
        ),
    ),
  });
}
var zh,
  qh,
  Vh,
  Gh,
  Qh,
  Hh,
  Wh,
  Yh,
  Xh = l(() => {
    (ne(),
      (Dh = /* @__PURE__ */ u(rs())),
      Zn(),
      Fh(),
      af(),
      (Oh = os()),
      (Bh = t.resolve("strings")));
  });
function Zh(e) {
  return "item" === e.type ? 1 : e.groups.reduce((e, t) => e + Zh(t), 0);
}
function Kh(e) {
  if ("item" === e.type) return e.condition?.icon;
  for (const t of e.groups) {
    const e = Kh(t);
    if (e) return e;
  }
}
function Jh(e) {
  const t = e.value;
  return "item" === t.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(
        sf.Condition,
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
    : /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(Uh, {
        type: t.separate,
        children: rn(
          t.groups,
          (e) => "items" === e.type || e.index < Gh,
          (n, s) =>
            /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(
              Jh,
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
var eg,
  tg,
  ng = l(() => {
    (El(),
      (zh = /* @__PURE__ */ u(rs())),
      (qh = as()),
      Zn(),
      Ph(),
      Nh(),
      Lf(),
      rf(),
      $h(),
      Xh(),
      af(),
      (Vh = os()),
      (Gh = 5),
      (Qh = { 1: 5, 2: 5, 3: 3 }),
      (Wh = {
        default: { path: `${(Hh = "R.images.gui.maps.icons.post_battle.general_quest")}_32` },
        medium: { path: Hh },
      }),
      (Yh = (0, zh.memo)(function (e) {
        const t = xi(),
          n = xi(),
          { animation: s, immediateAnimation: r } = Ym(),
          { icon: a, questsAmount: o } = (0, zh.useMemo)(() => {
            const t = Zh(e.value);
            return { icon: t > 1 ? (e.generalIcon ?? Wh) : (Kh(e.value) ?? Wh), questsAmount: t };
          }, [e.generalIcon, e.value]),
          i = (0, qh.useAdaptive)(a.default, a),
          l = Qh[o] ?? 0,
          c =
            o > 3
              ? "groups__manyQuests"
              : 3 === o
                ? "groups__threeQuests"
                : "groups__twoQuests"; /* @__PURE__ */ /* @__PURE__ */
        return (0, Vh.jsxs)("div", {
          className: ae(Xm.groups, o > Gh - 1 && Xm.groups__overflow, o > 1 && Xm[c]),
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
              className: Xm.iconContainer,
              children: e.completed
                ? /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(Th, {
                    animationRef: t,
                    className: Xm.completedMark,
                    classNames: { icon: Xm.completedMarkIcon },
                    springProps: { immediate: r, delay: 170 },
                  })
                : /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(Mh, {
                    value: i.path,
                    questType: e.questType,
                    className: e.iconClassName,
                  }),
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
              className: Xm.questsWithRewards,
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsxs)(Uh, {
                type: e.separate ?? "none",
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
                    className: Xm.questsContainer,
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(Jh, {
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
                    /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsxs)(Vh.Fragment, {
                      children: [
                        /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", { className: Xm.gap }),
                        /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
                          className: Xm.rewardsContainer,
                          children: /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(bh, {
                            completed: e.completed,
                            rewardsGlowRef: n,
                            immediateAnimation: r,
                            bonuses: e.bonuses,
                            maxRewardsCount: l,
                            rewardsTooltipResId: e.rewardsTooltipResId,
                            questId: e.questId,
                            className: Xm.rewards,
                            rewardItemClassName: Xm.reward,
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
function sg({ completed: e, progress: t, animation: n, immediateAnimation: s, target: r, ...a }) {
  const o = ks(),
    i = (0, eg.useMemo)(
      () => ({ completed: e, animation: n, immediateAnimation: s }),
      [e, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, tg.jsx)($m.Provider, {
    value: i,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, tg.jsx)(Hd, {
      ...a,
      onMouseEnter: (e) => {
        (a.onMouseEnter?.(e),
          !0 !== a.disabled &&
            o.play("mouse-enter", { target: r || "mission-progress:mission-card", original: e }));
      },
      progressionCountProps: t,
      className: ae(Xm.base, e && Xm.base__completed, a.className),
      classNames: { content: Xm.cardContent, ...a.classNames },
    }),
  });
}
var rg,
  ag = l(() => {
    ((eg = /* @__PURE__ */ u(rs())),
      Ds(),
      Zn(),
      Yd(),
      Lf(),
      rf(),
      ng(),
      Xh(),
      af(),
      (tg = os()),
      rf(),
      (sg.Content = sf),
      (sg.Groups = Yh),
      (sg.Separators = Uh));
  }),
  og = l(() => {
    rg = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  }),
  ig = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  });
var lg = l(() => {});
function cg(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const n = document.styleSheets.item(t);
    if (n.ownerNode === e) return n;
  }
}
function ug(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function dg(e) {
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
      let e = Ft,
        t = Ft;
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
  const a = new Lt();
  return (
    n
      ? a.add(
          zt(t, "load", () => {
            s.resolve(t);
          }),
        )
      : Qt(e)
          .then((e) => e.text())
          .then((e) => {
            const n = cg(t);
            if (!n) throw new Error(`Can't find sheets for ${t}`);
            (ug(n),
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
        zt(t, "error", (t) => {
          (console.error(t), s.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const n = cg(t);
          if (!n)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          ug(n);
        })(e, t);
      }),
    { promise: s, link: t, cleanup: a.dispose }
  );
}
var pg,
  mg = l(() => {
    (Zn(), lg());
  }),
  fg = l(() => {});
function hg(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, pg.jsx)(pg.Fragment, { children: e.children });
}
var gg,
  _g = l(() => {
    (fg(), (pg = os()));
  }),
  bg = l(() => {
    _g();
  });
function vg(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, gg.jsx)(hg, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, gg.jsx)(Cs, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var yg,
  wg,
  xg,
  Rg,
  Eg,
  Tg,
  Cg = l(() => {
    (Ds(), bg(), (gg = os()));
  }),
  kg = l(() => {
    (ne(),
      Su(),
      Zn(),
      (yg = t.resolve("strings")),
      (wg = t.resolve("aliases")),
      (xg = wg.read((e) => e.battle_results.progression.WeeklyMissions("resId"))),
      ([Rg, Eg] = jc()(
        ({ observableModel: e }) => {
          const t = { quests: e.arrayClone("weeklyQuests") };
          return {
            quests: Uc.structural(() =>
              sn(t.quests.get(), (e) => ({
                value: {
                  type: "item",
                  index: 0,
                  condition: {
                    icon: {
                      default: {
                        path: `R.images.gui.maps.icons.userMissions.weekly.commonCond.x32x32.c_${e.commonConditionId}`,
                      },
                      large: {
                        path: `R.images.gui.maps.icons.userMissions.weekly.commonCond.x80x80.c_${e.commonConditionId}`,
                      },
                    },
                    description: yg.readOrEmpty(
                      `weekly_quests.condition.common.c_${e.commonConditionId}`,
                    ),
                    progression: {
                      current: e.currentProgress,
                      total: e.totalProgress,
                      earned: e.earned,
                    },
                  },
                },
                bonuses: e.bonuses,
                completed: e.isCompleted,
                rewardsTooltipResId: xg,
                questId: e.id,
              })).sort((e, t) => Number(t.completed) - Number(e.completed)),
            ),
          };
        },
        ({ externalModel: e }) => ({ navigateTo: e.createCallbackNoArgs("onNavigate") }),
      )));
  }),
  Pg = l(() => {
    Tg = { divider: "WeeklyQuests_divider_dc4e9ffb" };
  });
var Sg = l(() => {}),
  Ng = /* @__PURE__ */ c((e) => {
    (ee(), ne(), ss(), bs(), ag(), og());
    var n = ig(),
      s = /* @__PURE__ */ u(rs(), 1);
    (mg(), Nd(), Cg(), Ds(), Zn(), kg(), Pg());
    var r = os();
    Sg();
    var a,
      o = "mission-progress:weekly-quests:mission-card",
      i = t.resolve("aliases"),
      l = t.resolve("strings"),
      c = { rootId: i.read((e) => e.battle_results.progression.WeeklyMissions("resId")) },
      d = (0, n.observer)(function ({ animation: e, immediateAnimation: t }) {
        const n = ks(),
          { model: a, controls: i } = Eg(); /* @__PURE__ */ /* @__PURE__ */
        return (0, r.jsx)(r.Fragment, {
          children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(sg, {
            target: o,
            title: l.readOrEmpty("user_missions.hub.basic_missions.weekly.title"),
            onButtonAction: i.navigateTo,
            onClick: function (e) {
              (n.play("click", { target: o, original: e }), i.navigateTo());
            },
            animation: e,
            immediateAnimation: t,
            actionTooltipParams: { body: l.readOrEmpty("battle_results.progression.linkBtn.info") },
            children: a
              .quests()
              .map((e, t, n) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, r.jsxs)(
                  s.default.Fragment,
                  {
                    children: [
                      /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(sg.Groups, { ...e }),
                      n.length - 1 !== t &&
                        /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(_s, {
                          classNames: { base: Tg.divider },
                        }),
                    ],
                  },
                  e.questId,
                ),
              ),
          }),
        });
      });
    function p(e) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, r.jsx)(Rg, {
        options: c,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(vg, {
          soundsOverrides:
            ((t = rg),
            Object.entries(t).reduce(
              (e, [t, s]) => (
                (e[t] = (e) => {
                  e && e.target in s ? Fe.sound(s[e.target]) : n ? n(t, e) : ys[t]?.(e);
                }),
                e
              ),
              {},
            )),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(d, { ...e }),
        }),
      });
      var t, n;
    }
    e.plugin =
      ((a = async ({ url: e }) => {
        const t = new Lt();
        return {
          async init() {
            try {
              var n = (function () {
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
              const a = dg(
                `${(function (e, t = "/") {
                  let n = -1;
                  for (let s = 0; s < e.length; s++) {
                    const r = e[s];
                    if ((r === t && (n = s), "." === r)) return e.slice(0, n);
                  }
                  return e;
                })(e)}/weekly_quests.css`,
              );
              (t.add(a.cleanup), await a.promise.catch(console.error));
              const o = _t(c, { name: "WeeklyQuestsProgressDataLayer" });
              n.u(((s = o.dispose), { [Symbol.dispose]: s }));
              const i = (function (e, t) {
                if (Array.isArray(e)) return e.some(t);
                for (let n = 0; n < e.length; n++) if (t(Kt(e, n), n, e)) return !0;
                return !1;
              })(o.readByPath("weeklyQuests"), (e) => e.isCompleted);
              return {
                animated: !0,
                component: p,
                notifications: i
                  ? [
                      {
                        id: Kn(),
                        item: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(Rd, {
                          path: "battle_results.missionsProgress.notificationsTabs.weekly",
                        }),
                      },
                    ]
                  : void 0,
                categoryOrder: 750,
                completed: i,
              };
            } catch (a) {
              n.e = a;
            } finally {
              n.d();
            }
            var s;
          },
          async destroy() {
            t.dispose();
          },
        };
      }),
      async (e) => ({ ...(await a(e)), id: e.id }));
  });
export default Ng();
