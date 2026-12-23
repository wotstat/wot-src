var e,
  t,
  n = Object.create,
  s = Object.defineProperty,
  r = Object.getOwnPropertyDescriptor,
  o = Object.getOwnPropertyNames,
  a = Object.getPrototypeOf,
  i = Object.prototype.hasOwnProperty,
  l = (e, t) => () => (e && (t = e((e = 0))), t),
  u = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), (e = null)), t.exports),
  c = (e, t, l) => (
    (l = null != e ? n(a(e)) : {}),
    ((e, t, n, a) => {
      if ((t && "object" == typeof t) || "function" == typeof t)
        for (var l, u = o(t), c = 0, d = u.length; c < d; c++)
          ((l = u[c]),
            i.call(e, l) ||
              l === n ||
              s(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(a = r(t, l)) || a.enumerable,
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
  C,
  T,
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
      (C = Object.keys(E)),
      (T = {
        isNumberFormat: S,
        formatNumber: I,
        numberFormats: w,
        isRealFormat: N,
        formatReal: M,
        realFormats: x,
        formatDateTime: A,
        dateTimeFormats: b,
        formatTime: D,
        timeFormats: C,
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
  const o = s.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, n);
  return o && "function" == typeof o[r] ? (t ? o[r](t) : o[r]()) : void 0;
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
            o = U(r, t, e.startsWith("R.strings") ? window : this.root);
          return void 0 === o ? ("silent" !== s && h(`Resource not found: ${r}`, s), n()) : o;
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
        intl: (0, Q.asValue)(T),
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
function oe() {
  for (var e, t, n = 0, s = "", r = arguments.length; n < r; n++)
    (e = arguments[n]) && (t = re(e)) && (s && (s += " "), (s += t));
  return s;
}
var ae,
  ie = l(() => {});
function le(e, t, n) {
  return 3 * t * (1 - e) ** 2 * e + 3 * n * (1 - e) * e ** 2 + e ** 3;
}
function ue(e, t, n) {
  return 9 * t * (1 - e) ** 2 + 6 * (n - t) * (1 - e) * e + 3 * (1 - n) * e ** 2;
}
var ce = l(() => {
  ae = {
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
    reverseEaseInOutCirc: (e) => 1 - ae.easeInOutCirc(1 - e),
    easeOutBack: (e) => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
    bezier: (e, t, n, s) => (r) =>
      (1 - r) * (1 - r) * (1 - r) * e +
      3 * (1 - r) * (1 - r) * r * t +
      3 * (1 - r) * r * r * n +
      r * r * r * s,
    cubicBezier: (e, t, n, s) => (r) => {
      const o = (function (e, t, n, s = 1e-5) {
        let r = e;
        for (let o = 0; o < 8; o++) {
          const o = le(r, t, n) - e;
          if (Math.abs(o) < s) return r;
          const a = ue(r, t, n);
          if (Math.abs(a) < s) break;
          r -= o / a;
        }
        return r;
      })(r, e, n);
      return 3 * t * (1 - o) ** 2 * o + 3 * s * (1 - o) * o ** 2 + o ** 3;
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
  ye = l(() => {
    (_e(), be());
  }),
  ve = l(() => {
    ye();
  }),
  we = l(() => {
    ve();
  });
var xe = l(() => {}),
  Ee = l(() => {
    Date.now() / 1e3;
  });
function Re(e) {
  return e
    ? (function (e) {
        return window.systemLocale.toUpperCase(e);
      })(e.charAt(0)) + e.slice(1)
    : "";
}
var Ce,
  Te = l(() => {
    xe();
  }),
  ke = l(() => {
    (Ee(), (Ce = { start: "start", end: "end" }));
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
var Ie = l(() => {});
function Ne(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Me,
  Ae = l(() => {});
function De() {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Ne(!1);
  }
  function n() {
    e.enabled && Ne(!0);
  }
  function s() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", n),
          Ne(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", n))
      : Ne(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, n) => (
        (t[n] = (function (t) {
          return (n) => {
            e.listeners += 1;
            const r = `mouse${t}`,
              o = Me[t]((e) => n([e, "outside"]));
            function a(e) {
              n([e, "inside"]);
            }
            return (
              window.addEventListener(r, a),
              s(),
              () => {
                (o(), window.removeEventListener(r, a), (e.listeners -= 1), s());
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
      e.enabled && Ne(!0);
    },
    disableOutside() {
      e.enabled && Ne(!1);
    },
  };
}
var je = l(() => {
  (Ie(),
    Ae(),
    Se("clientResized"),
    Se("self.onScaleUpdated"),
    Se("clientMinimized"),
    (Me = { down: Se("mousedown"), up: Se("mouseup"), move: Se("mousemove") }),
    De());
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
    je();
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
    (Ie(),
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
            args: o,
          }) {
            var a;
            Ge(qe.popover, {
              contentID: e,
              decoratorID: t,
              targetID: n,
              direction: s,
              bbox:
                ((a = r),
                { __Type: "GFBoundingBox", x: a.x, y: a.y, width: a.width, height: a.height }),
              on: !0,
              isMouseEvent: !0,
              args: o,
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
function ot(e) {
  e.forEach((e) => {
    const t = nt.get(e);
    t && t.forEach((e) => e(tt.removed));
  });
}
var at = l(() => {
  ((tt = { added: { type: "added" }, removed: { type: "removed" } }),
    (nt = /* @__PURE__ */ new Map()),
    (() => {
      let e = !1;
      return function () {
        if (e && 0 === nt.size)
          return (
            engine.off("subViews.onAdded", rt),
            engine.off("subViews.onRemoved", ot),
            void (e = !1)
          );
        !1 === e &&
          nt.size > 0 &&
          (engine.on("subViews.onAdded", rt), engine.on("subViews.onRemoved", ot), (e = !0));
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
      at(),
      Object.keys(Le).reduce(
        (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === Le[t]), e),
        {},
      ));
  });
function ut(e) {
  const t = { callbacks: /* @__PURE__ */ new Map(), callbackId: void 0 };
  function n(e, ...n) {
    const s = t.callbacks.get(e);
    if (s) for (let t = 0; t < s.length; t++) s[t](...n);
  }
  return function (s, r) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, n));
    const o = (function (e) {
      const n = t.callbacks.get(e);
      if (n) return n;
      const s = [];
      return (t.callbacks.set(e, s), s);
    })(s);
    return (
      -1 === o.indexOf(r) && o.push(r),
      () =>
        (function (s, r) {
          const o = t.callbacks.get(s);
          if (!o) return console.warn(`Can't unsubscribe ${s} because no subscribers was found`);
          const a = o.indexOf(r);
          if (a < 0)
            return console.warn(`Can't unsubscribe ${String(s)} because callback was not found`);
          (o.splice(a, 1),
            0 === o.length && t.callbacks.delete(s),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, n), (t.callbackId = void 0)));
        })(s, r)
    );
  };
}
var ct = l(() => {
    (window.sharedLayout,
      {
        nodeAdded: ut(
          (it = {
            NodeAdded: "layoutNodeAdded",
            NodeUpdated: "layoutNodeUpdated",
            NodeRemoved: "layoutNodeRemoved",
          }).NodeAdded,
        ),
        nodeUpdated: ut(it.NodeUpdated),
        nodeRemoved: ut(it.NodeRemoved),
      });
  }),
  dt = l(() => {
    (we(), Pe(), Ye(), Xe(), lt(), ct());
  }),
  pt = l(() => {
    (dt(), ct());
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
  const o = /* @__PURE__ */ new Map(),
    a = { subscribersNotified: new mt() },
    i = engine.whenReady.then(() => {
      function e(e, t, n) {
        (n.forEach((n) => {
          const s = o.get(n);
          void 0 !== s && s(e, t);
        }),
          a.subscribersNotified.emit());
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
    } catch (o) {
      throw new Error(`Failure readByPath in ${r}. Root id: ${t}. Context: ${s}:\n${o}\n`);
    }
  };
  function c(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? o.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, r) => {
      const a = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof r ? `${s}.${r}` : s, t, !0);
      return (o.set(a, n), e && n(u(r), []), a);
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
      if (0 === t || window.subViews.ids().includes(t)) for (const e of o.keys()) c(e);
      i.then((e) => e());
    },
    unsubscribe: c,
    events: a,
  };
}
var bt = l(() => {
  (pt(), gt(), (ft = (e) => (0 === e ? window : window.subViews.get(e))));
});
function yt(e, t) {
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
var vt,
  wt,
  xt,
  Et = l(() => {
    gt();
  }),
  Rt = l(() => {
    (bt(), Et());
  }),
  Ct = l(() => {});
function Tt(e, { shallow: t = !0, depth: n = 0, maxDepth: s = 32 } = {}) {
  const r = e,
    o = typeof e;
  if (n > s) throw new Error(`Too deeply nested to copy. Max is ${s}.`);
  if (vt.has(o)) return r;
  if ("function" === o) return;
  if (null === r) return r;
  const a = { depth: n + 1, maxDepth: s };
  if (Array.isArray(r)) return r.map((e) => Tt(e, a));
  if ("object" === o) {
    const s = r.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === s) return e.map((e) => Tt(e.value, a));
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
          xt.has(s) || "function" == typeof n || (e[t] = Tt(n, a));
        }
        return e;
      }
    }
    const o = {};
    for (const e of Object.keys(r)) "function" != typeof r[e] && (o[e] = Tt(r[e], a));
    return o;
  }
  return (console.error("Incorrect value to clone model", r), r);
}
var kt = l(() => {
    ((vt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (wt = new Set(["number", "string", "boolean", "bigint"])),
      (xt = new Set(["Dict"])));
  }),
  Pt = l(() => {}),
  St = l(() => {}),
  It = l(() => {}),
  Nt = l(() => {}),
  Mt = l(() => {}),
  At = l(() => {}),
  Dt = l(() => {
    (Pt(), St(), It(), Nt(), Mt(), At());
  });
var jt = l(() => {});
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
        ((a.prototype.append = function (e, t) {
          ((e = r(e)), (t = o(t)));
          var n = this.map[e];
          (n || ((n = []), (this.map[e] = n)), n.push(t));
        }),
          (a.prototype.delete = function (e) {
            delete this.map[r(e)];
          }),
          (a.prototype.get = function (e) {
            var t = this.map[r(e)];
            return t ? t[0] : null;
          }),
          (a.prototype.getAll = function (e) {
            return this.map[r(e)] || [];
          }),
          (a.prototype.has = function (e) {
            return this.map.hasOwnProperty(r(e));
          }),
          (a.prototype.set = function (e, t) {
            this.map[r(e)] = [o(t)];
          }),
          (a.prototype.forEach = function (e) {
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
          (self.Headers = a),
          (self.Request = d),
          (self.Response = f),
          (self.fetch = function (t, n) {
            var r;
            return (
              (r = d.prototype.isPrototypeOf(t) && !n ? t : new d(t, n)),
              new fetch.Promise(function (t, n) {
                var o = (function () {
                  return s && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                    ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                    : new XMLHttpRequest();
                })();
                function a() {
                  if (4 === o.readyState) {
                    var e = 1223 === o.status ? 204 : o.status;
                    if (e < 100 || e > 599)
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    else {
                      var s = {
                        status: e,
                        statusText: o.statusText,
                        headers: m(o),
                        url:
                          "responseURL" in o
                            ? o.responseURL
                            : /^X-Request-URL:/m.test(o.getAllResponseHeaders())
                              ? o.getResponseHeader("X-Request-URL")
                              : void 0,
                      };
                      t(new f("response" in o ? o.response : o.responseText, s));
                    }
                  }
                }
                ("cors" === r.credentials && (o.withCredentials = !0),
                  (o.onreadystatechange = a),
                  self.usingActiveXhr ||
                    ((o.onload = a),
                    (o.onerror = function () {
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    })),
                  o.open(r.method, r.url, !0),
                  "responseType" in o && e && (o.responseType = "blob"),
                  r.headers.forEach(function (e, t) {
                    t.forEach(function (t) {
                      o.setRequestHeader(e, t);
                    });
                  }),
                  o.send(void 0 === r._bodyInit ? null : r._bodyInit));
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
      function o(e) {
        return ("string" != typeof e && (e = e.toString()), e);
      }
      function a(e) {
        this.map = {};
        var t = this;
        e instanceof a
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
          (this.headers = new a(t.headers)),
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
        var t = new a();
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
          (this.headers = t.headers instanceof a ? t.headers : new a(t.headers)),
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
    const o = Kt(e, r);
    t(o, r, e) && s.push(n(o, r, e));
  }
  return s;
}
function on(e) {
  const t = [];
  return (
    (function (e, t) {
      for (let n = 0; n < e.length; n++) t(Kt(e, n), n, e);
    })(e, (e) => {
      !1 !== e && null != e && t.push(e);
    }),
    t
  );
}
var an = l(() => {
    Kt = nn;
  }),
  ln = l(() => {
    an();
  }),
  un = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  cn = l(() => {
    un();
  }),
  dn = l(() => {}),
  pn = l(() => {}),
  mn = l(() => {}),
  fn = l(() => {}),
  hn = l(() => {}),
  gn = l(() => {}),
  _n = l(() => {}),
  bn = l(() => {}),
  yn = l(() => {});
function vn(e, t) {
  e || console.error(t || "Assertion failed");
}
var wn = l(() => {
  vn.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function xn(e, t, n) {
  return "function" == typeof t
    ? En(0, e, t)
    : (vn(void 0 !== n, "fn must be defined"), En(e, t, n));
}
function En(e, t, n) {
  const s = new Array(t - e);
  for (let r = e; r < t; r++) s[r] = n(r);
  return s;
}
var Rn,
  Cn,
  Tn = l(() => {
    wn();
  }),
  kn = l(() => {}),
  Pn = l(() => {}),
  Sn = l(() => {}),
  In = l(() => {}),
  Nn = l(() => {}),
  Mn = l(() => {}),
  An = l(() => {}),
  Dn = l(() => {}),
  jn = l(() => {}),
  On = l(() => {
    (ne(), ["ko", "no"].includes(t.resolve("langCode")));
  }),
  Bn = l(() => {}),
  $n = l(() => {}),
  Fn = l(() => {}),
  Ln = l(() => {}),
  Un = l(() => {}),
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
    ((Rn = { zh_cn: Vn, zh_sg: Vn, zh_tw: Vn, ja: Gn, ko: Qn, th: Hn }),
      (Cn = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Zn = l(() => {}),
  Kn = l(() => {
    (ie(),
      ce(),
      Rt(),
      Ct(),
      kt(),
      Dt(),
      jt(),
      pt(),
      Ut(),
      qt(),
      Vt(),
      Gt(),
      Wt(),
      Xt(),
      Jt(),
      ln(),
      cn(),
      tn(),
      dn(),
      pn(),
      mn(),
      fn(),
      hn(),
      gn(),
      _n(),
      en(),
      bn(),
      yn(),
      Tn(),
      wn(),
      gt(),
      ve(),
      kn(),
      Pn(),
      Sn(),
      In(),
      Nn(),
      Mn(),
      ht(),
      An(),
      Dn(),
      jn(),
      On(),
      Te(),
      Ee(),
      Bn(),
      $n(),
      Fn(),
      Ln(),
      Un(),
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
  os = l(() => {
    (se(),
      Kn(),
      (Yn = { overview: X, teamsStatistics: Z, progression: K, financialReport: J }),
      Object.values(Yn));
  }),
  as = l(() => {
    es = /* @__PURE__ */ (function (e) {
      return ((e.Done = "done"), (e.Locked = "notAvailable"), (e.Active = ""), e);
    })({});
  }),
  is = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  ls = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  us = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  }),
  cs = l(() => {
    ((ts = /* @__PURE__ */ c(is(), 1)),
      (ns = (e) => {
        const t = (0, ts.useRef)(void 0);
        return (
          (0, ts.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  ds = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  }),
  ps = l(() => {
    /* @__PURE__ */ c(is(), 1);
  });
function ms(e) {
  const t = (0, ss.useRef)(e);
  return (
    (0, ss.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, ss.useCallback)((...e) => (0, t.current)(...e), rs)
  );
}
var fs,
  hs = l(() => {
    ((ss = /* @__PURE__ */ c(is(), 1)), (rs = []));
  }),
  gs = l(() => {
    /* @__PURE__ */ (c(is(), 1), hs());
  }),
  _s = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn(), gs());
  }),
  bs = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  ys = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  vs = l(() => {
    /* @__PURE__ */ c(is(), 1);
  });
function ws(e) {
  (0, fs.useEffect)(() => e, []);
}
var xs,
  Es,
  Rs,
  Cs,
  Ts,
  ks,
  Ps,
  Ss,
  Is,
  Ns,
  Ms,
  As,
  Ds,
  js = l(() => {
    fs = /* @__PURE__ */ c(is(), 1);
  }),
  Os = l(() => {
    /* @__PURE__ */ (c(is(), 1), js());
  }),
  Bs = l(() => {
    /* @__PURE__ */ (c(is(), 1), hs());
  }),
  $s = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  Fs = l(() => {
    Kn();
  }),
  Ls = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  }),
  Us = l(() => {
    ((xs = /* @__PURE__ */ c(is(), 1)), Kn(), nu(), Fs(), Ls(), (0, xs.createContext)(void 0));
  }),
  zs = l(() => {
    Us();
  }),
  qs = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn(), zs());
  }),
  Vs = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  Gs = l(() => {
    /* @__PURE__ */ c(is(), 1);
  });
function Qs(e, t) {
  Ds ? (t.delete(e), e(0)) : (t.add(e), Hs());
}
function Hs() {
  Ms < 0 && ((Ms = 0), "demand" !== Rs.frameLoop && Ns(Ws));
}
function Ws() {
  ~Ms && (Ns(Ws), Rs.batchedUpdates(Ys));
}
function Ys() {
  const e = Ms;
  Ms = Rs.now();
  const t = Is(Ms);
  (t && (Zs(Ss.splice(0, t), (e) => e.handler()), (As -= t)),
    As
      ? (Ts.flush(),
        Es.flush(e ? Math.min(64, Ms - e) : 16.667),
        ks.flush(),
        Cs.flush(),
        Ps.flush())
      : (Ms = -1));
}
function Xs() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(n) {
      ((As += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((As -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (As -= t.size),
        Zs(t, (t) => t(n) && e.add(t)),
        (As += e.size),
        (t = e));
    },
  };
}
function Zs(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      Rs.catch(n);
    }
  });
}
var Ks,
  Js,
  er,
  tr,
  nr,
  sr,
  rr,
  or,
  ar,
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
  Cr,
  Tr,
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
  eo,
  to,
  no,
  so,
  ro,
  oo,
  ao,
  io,
  lo,
  uo,
  co,
  po,
  mo,
  fo,
  ho,
  go,
  _o = l(() => {
    ((Es = Xs()),
      (Rs = (e) => Qs(e, Es)),
      (Cs = Xs()),
      (Rs.write = (e) => Qs(e, Cs)),
      (Ts = Xs()),
      (Rs.onStart = (e) => Qs(e, Ts)),
      (ks = Xs()),
      (Rs.onFrame = (e) => Qs(e, ks)),
      (Ps = Xs()),
      (Rs.onFinish = (e) => Qs(e, Ps)),
      (Ss = []),
      (Rs.setTimeout = (e, t) => {
        const n = Rs.now() + t,
          s = () => {
            const e = Ss.findIndex((e) => e.cancel == s);
            (~e && Ss.splice(e, 1), (As -= ~e ? 1 : 0));
          },
          r = { time: n, handler: e, cancel: s };
        return (Ss.splice(Is(n), 0, r), (As += 1), Hs(), r);
      }),
      (Is = (e) => ~(~Ss.findIndex((t) => t.time > e) || ~Ss.length)),
      (Rs.cancel = (e) => {
        (Ts.delete(e), ks.delete(e), Ps.delete(e), Es.delete(e), Cs.delete(e));
      }),
      (Rs.sync = (e) => {
        ((Ds = !0), Rs.batchedUpdates(e), (Ds = !1));
      }),
      (Rs.throttle = (e) => {
        let t;
        function n() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function s(...e) {
          ((t = e), Rs.onStart(n));
        }
        return (
          (s.handler = e),
          (s.cancel = () => {
            (Ts.delete(n), (t = null));
          }),
          s
        );
      }),
      (Ns = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (Rs.use = (e) => (Ns = e)),
      (Rs.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (Rs.batchedUpdates = (e) => e()),
      (Rs.catch = console.error),
      (Rs.frameLoop = "always"),
      (Rs.advance = () => {
        "demand" !== Rs.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : Ys();
      }),
      (Ms = -1),
      (As = 0),
      (Ds = !1));
  });
function bo() {}
function yo(e, t) {
  if (ir.arr(e)) {
    if (!ir.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
function vo(e, t, n) {
  if (ir.arr(e)) for (let s = 0; s < e.length; s++) t.call(n, e[s], `${s}`);
  else for (const s in e) e.hasOwnProperty(s) && t.call(n, e[s], s);
}
function wo(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), lr(n, t));
  }
}
function xo() {
  (br.forEach(Eo), br.clear(), Rs(Co));
}
function Eo(e) {
  yr.includes(e) || Ro(e);
}
function Ro(e) {
  yr.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(yr, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Co(e) {
  const t = vr;
  for (let n = 0; n < yr.length; n++) {
    const s = yr[n];
    ((wr = s.priority), s.idle || (gr(s), s.advance(e), s.idle || t.push(s)));
  }
  return ((wr = 0), ((vr = yr).length = 0), (yr = t).length > 0);
}
function To(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function ko(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Po(e, t, n) {
  const s = n < 0.5 ? n * (1 + t) : n + t - n * t,
    r = 2 * n - s,
    o = ko(r, s, e + 1 / 3),
    a = ko(r, s, e),
    i = ko(r, s, e - 1 / 3);
  return (Math.round(255 * o) << 24) | (Math.round(255 * a) << 16) | (Math.round(255 * i) << 8);
}
function So(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function Io(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function No(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function Mo(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function Ao(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = Ar.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : fr && void 0 !== fr[e]
          ? fr[e]
          : (t = kr.exec(e))
            ? ((So(t[1]) << 24) | (So(t[2]) << 16) | (So(t[3]) << 8) | 255) >>> 0
            : (t = Pr.exec(e))
              ? ((So(t[1]) << 24) | (So(t[2]) << 16) | (So(t[3]) << 8) | No(t[4])) >>> 0
              : (t = Nr.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = Dr.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = Mr.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Sr.exec(e))
                      ? (255 | Po(Io(t[1]), Mo(t[2]), Mo(t[3]))) >>> 0
                      : (t = Ir.exec(e))
                        ? (Po(Io(t[1]), Mo(t[2]), Mo(t[3])) | No(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function Do(e, t) {
  const n = e[Gr];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function jo(e, t) {
  if (e[Vr]) {
    let n = e[Gr];
    (n || Zr(e, Gr, (n = /* @__PURE__ */ new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function Oo(e, t) {
  const n = e[Gr];
  if (n && n.has(t)) {
    const s = n.size - 1;
    (s ? n.delete(t) : (e[Gr] = null), e.observerRemoved && e.observerRemoved(s, t));
  }
}
function Bo(e) {
  return ir.str(e) && ("#" == e[0] || /\d/.test(e) || (!dr() && no.test(e)) || e in (fr || {}));
}
function $o() {
  const e = (0, Ks.useState)()[1],
    t = fo();
  return () => {
    t.current && e(Math.random());
  };
}
function Fo(e) {
  const t = (0, sr.useRef)();
  return (
    (0, sr.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var Lo,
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
  ea,
  ta,
  na,
  sa,
  ra = l(() => {
    (_o(),
      /* @__PURE__ */ c(is(), 1),
      (Ks = /* @__PURE__ */ c(is(), 1)),
      (Js = /* @__PURE__ */ c(is(), 1)),
      (er = /* @__PURE__ */ c(is(), 1)),
      (tr = /* @__PURE__ */ c(is(), 1)),
      (nr = /* @__PURE__ */ c(is(), 1)),
      (sr = /* @__PURE__ */ c(is(), 1)),
      /* @__PURE__ */ c(is(), 1),
      (rr = Object.defineProperty),
      ((e, t) => {
        for (var n in t) rr(e, n, { get: t[n], enumerable: !0 });
      })((or = {}), {
        assign: () => _r,
        colors: () => fr,
        createStringInterpolator: () => pr,
        skipAnimation: () => hr,
        to: () => mr,
        willAdvance: () => gr,
      }),
      (ar = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (ir = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (lr = (e, t) => e.forEach(t)),
      (ur = (e) => (ir.und(e) ? [] : ir.arr(e) ? e : [e])),
      (cr = (e, ...t) => wo(e, (e) => e(...t))),
      (dr = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (fr = null),
      (hr = !1),
      (gr = bo),
      (_r = (e) => {
        (e.to && (mr = e.to),
          e.now && (Rs.now = e.now),
          void 0 !== e.colors && (fr = e.colors),
          null != e.skipAnimation && (hr = e.skipAnimation),
          e.createStringInterpolator && (pr = e.createStringInterpolator),
          e.requestAnimationFrame && Rs.use(e.requestAnimationFrame),
          e.batchedUpdates && (Rs.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (gr = e.willAdvance),
          e.frameLoop && (Rs.frameLoop = e.frameLoop));
      }),
      (br = /* @__PURE__ */ new Set()),
      (yr = []),
      (vr = []),
      (wr = 0),
      (xr = {
        get idle() {
          return !br.size && !yr.length;
        },
        start(e) {
          wr > e.priority ? (br.add(e), Rs.onStart(xo)) : (Eo(e), Rs(Co));
        },
        advance: Co,
        sort(e) {
          if (wr) Rs.onFrame(() => xr.sort(e));
          else {
            const t = yr.indexOf(e);
            ~t && (yr.splice(t, 1), Ro(e));
          }
        },
        clear() {
          ((yr = []), br.clear());
        },
      }),
      (Er = (e, t, n) => Math.min(Math.max(n, e), t)),
      (Rr = {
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
      (Tr = (Cr = "[-+]?\\d*\\.?\\d+") + "%"),
      (kr = new RegExp("rgb" + To(Cr, Cr, Cr))),
      (Pr = new RegExp("rgba" + To(Cr, Cr, Cr, Cr))),
      (Sr = new RegExp("hsl" + To(Cr, Tr, Tr))),
      (Ir = new RegExp("hsla" + To(Cr, Tr, Tr, Cr))),
      (Nr = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Mr = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Ar = /^#([0-9a-fA-F]{6})$/),
      (Dr = /^#([0-9a-fA-F]{8})$/),
      (jr = (e, t, n) => {
        if (ir.fun(e)) return e;
        if (ir.arr(e)) return jr({ range: e, output: t, extrapolate: n });
        if (ir.str(e.output[0])) return pr(e);
        const s = e,
          r = s.output,
          o = s.range || [0, 1],
          a = s.extrapolateLeft || s.extrapolate || "extend",
          i = s.extrapolateRight || s.extrapolate || "extend",
          l = s.easing || ((e) => e);
        return (e) => {
          const t = (function (e, t) {
            for (var n = 1; n < t.length - 1 && !(t[n] >= e); ++n);
            return n - 1;
          })(e, o);
          return (function (e, t, n, s, r, o, a, i, l) {
            let u = l ? l(e) : e;
            if (u < t) {
              if ("identity" === a) return u;
              "clamp" === a && (u = t);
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
                  (u = o(u)),
                  s === -1 / 0 ? (u = -u) : r === 1 / 0 ? (u += s) : (u = u * (r - s) + s),
                  u);
          })(e, o[t], o[t + 1], r[t], r[t + 1], l, a, i, s.map);
        };
      }),
      (Or =
        (e, t = "end") =>
        (n) => {
          const s = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
          return Er(0, 1, ("end" === t ? Math.floor(s) : Math.ceil(s)) / e);
        }),
      ($r = 1.525 * (Br = 1.70158)),
      (Fr = Br + 1),
      (Lr = (2 * Math.PI) / 3),
      (Ur = (2 * Math.PI) / 4.5),
      (qr = {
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
        easeInBack: (e) => Fr * e * e * e - Br * e * e,
        easeOutBack: (e) => 1 + Fr * Math.pow(e - 1, 3) + Br * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - $r)) / 2
            : (Math.pow(2 * e - 2, 2) * (($r + 1) * (2 * e - 2) + $r) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * Lr),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * Lr) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * Ur)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * Ur)) / 2 + 1,
        easeInBounce: (e) => 1 - zr(1 - e),
        easeOutBounce: (zr = (e) => {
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
        easeInOutBounce: (e) => (e < 0.5 ? (1 - zr(1 - 2 * e)) / 2 : (1 + zr(2 * e - 1)) / 2),
        steps: Or,
      }),
      (Vr = Symbol.for("FluidValue.get")),
      (Gr = Symbol.for("FluidValue.observers")),
      (Qr = (e) => Boolean(e && e[Vr])),
      (Hr = (e) => (e && e[Vr] ? e[Vr]() : e)),
      (Wr = (e) => e[Gr] || null),
      (Yr = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          Xr(this, e);
        }
      }),
      (Xr = (e, t) => Zr(e, Vr, t)),
      (Zr = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (Kr = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (Jr =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (eo = new RegExp(`(${Kr.source})(%|[a-z]+)`, "i")),
      (to = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (no = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (so = (e) => {
        const [t, n] = ro(e);
        if (!t || dr()) return e;
        const s = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (s) return s.trim();
        if (n && n.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
          return t || e;
        }
        return n && no.test(n) ? so(n) : n || e;
      }),
      (ro = (e) => {
        const t = no.exec(e);
        if (!t) return [,];
        const [, n, s] = t;
        return [n, s];
      }),
      (ao = (e, t, n, s, r) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(s)}, ${r})`),
      (io = (e) => {
        oo || (oo = fr ? new RegExp(`(${Object.keys(fr).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => Hr(e).replace(no, so).replace(Jr, Ao).replace(oo, Ao)),
          n = t.map((e) => e.match(Kr).map(Number)),
          s = n[0]
            .map((e, t) =>
              n.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => jr({ ...e, output: t }));
        return (e) => {
          const n = !eo.test(t[0]) && t.find((e) => eo.test(e))?.replace(Kr, "");
          let r = 0;
          return t[0].replace(Kr, () => `${s[r++](e)}${n || ""}`).replace(to, ao);
        };
      }),
      (lo = "react-spring: "),
      (co = (uo = (e) => {
        const t = e;
        let n = !1;
        if ("function" != typeof t) throw new TypeError(`${lo}once requires a function parameter`);
        return (...e) => {
          n || (t(...e), (n = !0));
        };
      })(console.warn)),
      (po = uo(console.warn)),
      (mo = dr() ? er.useEffect : er.useLayoutEffect),
      (fo = () => {
        const e = (0, Js.useRef)(!1);
        return (
          mo(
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
      (ho = (e) => (0, nr.useEffect)(e, go)),
      (go = []));
  });
function oa(e) {
  return (Bo(e) ? Yo : Wo).create(e);
}
function aa(e) {
  const t = Vo(e);
  return t ? t.constructor : ir.arr(e) ? Ko : Bo(e) ? Yo : Wo;
}
var ia,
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
  ba,
  ya,
  va,
  wa,
  xa,
  Ea,
  Ra,
  Ca,
  Ta,
  ka,
  Pa,
  Sa,
  Ia,
  Na,
  Ma,
  Aa,
  Da,
  ja,
  Oa,
  Ba,
  $a,
  Fa,
  La,
  Ua,
  za,
  qa,
  Va,
  Ga,
  Qa,
  Ha,
  Wa,
  Ya,
  Xa,
  Za = l(() => {
    (ra(),
      (Lo = /* @__PURE__ */ c(is(), 1)),
      (Uo = /* @__PURE__ */ c(is(), 1)),
      (zo = Symbol.for("Animated:node")),
      (qo = (e) => !!e && e[zo] === e),
      (Vo = (e) => e && e[zo]),
      (Go = (e, t) => ar(e, zo, t)),
      (Qo = (e) => e && e[zo] && e[zo].getPayload()),
      (Ho = class {
        constructor() {
          Go(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (Wo = class extends Ho {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            ir.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new Wo(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            ir.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            ir.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (Yo = class extends Wo {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = jr({ output: [e, e] })));
        }
        static create(e) {
          return new Yo(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (ir.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = jr({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (Xo = { dependencies: null }),
      (Zo = class extends Ho {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            vo(this.source, (n, s) => {
              qo(n) ? (t[s] = n.getValue(e)) : Qr(n) ? (t[s] = Hr(n)) : e || (t[s] = n);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && lr(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (vo(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          Xo.dependencies && Qr(e) && Xo.dependencies.add(e);
          const t = Qo(e);
          t && lr(t, (e) => this.add(e));
        }
      }),
      (Ko = class extends Zo {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new Ko(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
            : (super.setValue(e.map(oa)), !0);
        }
      }),
      (Jo = (e, t) => {
        const n = !ir.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, Uo.forwardRef)((s, r) => {
          const o = (0, Uo.useRef)(null),
            a =
              n &&
              (0, Uo.useCallback)(
                (e) => {
                  o.current = (function (e, t) {
                    return (e && (ir.fun(e) ? e(t) : (e.current = t)), t);
                  })(r, e);
                },
                [r],
              ),
            [i, l] = (function (e, t) {
              const n = /* @__PURE__ */ new Set();
              return (
                (Xo.dependencies = n),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new Zo(e)),
                (Xo.dependencies = null),
                [e, n]
              );
            })(s, t),
            u = $o(),
            c = () => {
              const e = o.current;
              (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && u());
            },
            d = new ea(c, l),
            p = (0, Uo.useRef)();
          (mo(
            () => (
              (p.current = d),
              lr(l, (e) => jo(e, d)),
              () => {
                p.current &&
                  (lr(p.current.deps, (e) => Oo(e, p.current)), Rs.cancel(p.current.update));
              }
            ),
          ),
            (0, Uo.useEffect)(c, []),
            ho(() => () => {
              const e = p.current;
              lr(e.deps, (t) => Oo(t, e));
            }));
          const m = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return Lo.createElement(e, { ...m, ref: a });
        });
      }),
      (ea = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && Rs.write(this.update);
        }
      }),
      (ta = Symbol.for("AnimatedComponent")),
      (na = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: n = (e) => new Zo(e),
          getComponentProps: s = (e) => e,
        } = {},
      ) => {
        const r = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: s },
          o = (e) => {
            const t = sa(e) || "Anonymous";
            return (
              ((e = ir.str(e)
                ? o[e] || (o[e] = Jo(e, r))
                : e[ta] || (e[ta] = Jo(e, r))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          vo(e, (t, n) => {
            (ir.arr(e) && (n = sa(t)), (o[n] = o(t)));
          }),
          { animated: o }
        );
      }),
      (sa = (e) =>
        ir.str(e)
          ? e
          : e && ir.str(e.displayName)
            ? e.displayName
            : (ir.fun(e) && e.name) || null));
  }),
  Ka = l(() => {});
function Ja(e, ...t) {
  return ir.fun(e) ? e(...t) : e;
}
function ei(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (vo(e, (e, s) => {
        ya[s] || ((t[s] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (vo(e, (e, s) => s in t || (n[s] = e)), n);
  }
  return { ...e };
}
function ti(e) {
  return (
    (e = Hr(e)),
    ir.arr(e)
      ? e.map(ti)
      : Bo(e)
        ? or.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function ni(e) {
  for (const t in e) return !0;
  return !1;
}
function si(e) {
  return ir.fun(e) || (ir.arr(e) && ir.obj(e[0]));
}
function ri(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function oi(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function ai(e, t) {
  if (ir.und(t.decay)) {
    const n = !ir.und(t.tension) || !ir.und(t.friction);
    ((!n && ir.und(t.frequency) && ir.und(t.damping) && ir.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
function ii(e, { key: t, props: n, defaultProps: s, state: r, actions: o }) {
  return new Promise((a, i) => {
    let l,
      u,
      c = ma(n.cancel ?? s?.cancel, t);
    if (c) m();
    else {
      ir.und(n.pause) || (r.paused = ma(n.pause, t));
      let e = s?.pause;
      (!0 !== e && (e = r.paused || ma(e, t)),
        (l = Ja(n.delay || 0, t)),
        e ? (r.resumeQueue.add(p), o.pause()) : (o.resume(), p()));
    }
    function d() {
      (r.resumeQueue.add(p), r.timeouts.delete(u), u.cancel(), (l = u.time - Rs.now()));
    }
    function p() {
      l > 0 && !or.skipAnimation
        ? ((r.delayed = !0), (u = Rs.setTimeout(m, l)), r.pauseQueue.add(d), r.timeouts.add(u))
        : m();
    }
    function m() {
      (r.delayed && (r.delayed = !1),
        r.pauseQueue.delete(d),
        r.timeouts.delete(u),
        e <= (r.cancelId || 0) && (c = !0));
      try {
        o.start({ ...n, callId: e, cancel: c }, a);
      } catch (t) {
        i(t);
      }
    }
  });
}
function li(e, t, n, s) {
  const { callId: r, parentId: o, onRest: a } = t,
    { asyncTo: i, promise: l } = n;
  return o || e !== i || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = r), (n.asyncTo = e));
        const u = _a(t, (e, t) => ("onRest" === t ? void 0 : e));
        let c, d;
        const p = new Promise((e, t) => ((c = e), (d = t))),
          m = (e) => {
            const t = (r <= (n.cancelId || 0) && ka(s)) || (r !== n.asyncId && Ta(s, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          f = (e, t) => {
            const o = new Pa(),
              a = new Sa();
            return (async () => {
              if (or.skipAnimation) throw (ui(n), (a.result = Ta(s, !1)), d(a), a);
              m(o);
              const i = ir.obj(e) ? { ...e } : { ...t, to: e };
              ((i.parentId = r),
                vo(u, (e, t) => {
                  ir.und(i[t]) && (i[t] = e);
                }));
              const l = await s.start(i);
              return (
                m(o),
                n.paused &&
                  (await new Promise((e) => {
                    n.resumeQueue.add(e);
                  })),
                l
              );
            })();
          };
        let h;
        if (or.skipAnimation) return (ui(n), Ta(s, !1));
        try {
          let t;
          ((t = ir.arr(e)
            ? (async (e) => {
                for (const t of e) await f(t);
              })(e)
            : Promise.resolve(e(f, s.stop.bind(s)))),
            await Promise.all([t.then(c), p]),
            (h = Ta(s.get(), !0, !1)));
        } catch (g) {
          if (g instanceof Pa) h = g.result;
          else {
            if (!(g instanceof Sa)) throw g;
            h = g.result;
          }
        } finally {
          r == n.asyncId &&
            ((n.asyncId = o), (n.asyncTo = o ? i : void 0), (n.promise = o ? l : void 0));
        }
        return (
          ir.fun(a) &&
            Rs.batchedUpdates(() => {
              a(h, s, s.item);
            }),
          h
        );
      })())
    : l;
}
function ui(e, t) {
  (wo(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function ci(e, t) {
  const n = ti(t);
  return yo(ti(e.get()), n);
}
function di(e, t = e.loop, n = e.to) {
  const s = Ja(t);
  if (s) {
    const r = !0 !== s && ei(s),
      o = (r || e).reverse,
      a = !r || r.reset;
    return pi({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !o || si(n) ? n : void 0,
      from: a ? e.from : void 0,
      reset: a,
      ...r,
    });
  }
}
function pi(e) {
  const { to: t, from: n } = (e = ei(e)),
    s = /* @__PURE__ */ new Set();
  return (
    ir.obj(t) && fi(t, s),
    ir.obj(n) && fi(n, s),
    (e.keys = s.size ? Array.from(s) : null),
    e
  );
}
function mi(e) {
  const t = pi(e);
  return (ir.und(t.default) && (t.default = _a(t)), t);
}
function fi(e, t) {
  vo(e, (e, n) => null != e && t.add(n));
}
function hi(e, t, n) {
  e.animation[n] = t[n] !== ha(t, n) ? fa(t[n], e.key) : void 0;
}
function gi(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
function _i(e, t) {
  return Promise.all(t.map((t) => bi(e, t))).then((t) => Ra(e, t));
}
async function bi(e, t, n) {
  const { keys: s, to: r, from: o, loop: a, onRest: i, onResolve: l } = t,
    u = ir.obj(t.default) && t.default;
  (a && (t.loop = !1), !1 === r && (t.to = null), !1 === o && (t.from = null));
  const c = ir.arr(r) || ir.fun(r) ? r : void 0;
  c
    ? ((t.to = void 0), (t.onRest = void 0), u && (u.onRest = void 0))
    : lr(Ua, (n) => {
        const s = t[n];
        if (ir.fun(s)) {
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
    ? ((d.paused = t.pause), cr(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const p = (s || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    m = !0 === t.cancel || !0 === ha(t, "cancel");
  ((c || (m && d.asyncId)) &&
    p.push(
      ii(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: bo,
          resume: bo,
          start(t, n) {
            m ? (ui(d, e._lastAsyncId), n(ka(e))) : ((t.onRest = i), n(li(c, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const f = Ra(e, await Promise.all(p));
  if (a && f.finished && (!n || !f.noop)) {
    const n = di(t, a, r);
    if (n) return (Ei(e, [n]), bi(e, n, !0));
  }
  return (l && Rs.batchedUpdates(() => l(f, e, e.item)), f);
}
function yi(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      lr(ur(t), (e) => {
        (ir.und(e.keys) && (e = pi(e)),
          ir.obj(e.to) || (e = { ...e, to: void 0 }),
          xi(n, e, (e) => wi(e)));
      }),
    vi(e, n),
    n
  );
}
function vi(e, t) {
  vo(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), jo(t, e));
  });
}
function wi(e, t) {
  const n = new Fa();
  return ((n.key = e), t && jo(n, t), n);
}
function xi(e, t, n) {
  t.keys &&
    lr(t.keys, (s) => {
      (e[s] || (e[s] = n(s)))._prepareNode(t);
    });
}
function Ei(e, t) {
  lr(t, (t) => {
    xi(e.springs, t, (t) => wi(t, e));
  });
}
function Ri(e, t) {
  const n = ir.fun(e),
    [[s], r] = (function (e, t, n) {
      const s = ir.fun(t) && t;
      s && !n && (n = []);
      const r = (0, ia.useMemo)(() => (s || 3 == arguments.length ? Qa() : void 0), []),
        o = (0, ia.useRef)(0),
        a = $o(),
        i = (0, ia.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = yi(e, t);
              return o.current > 0 && !i.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? _i(e, t)
                : new Promise((s) => {
                    (vi(e, n),
                      i.queue.push(() => {
                        s(_i(e, t));
                      }),
                      a());
                  });
            },
          }),
          [],
        ),
        l = (0, ia.useRef)([...i.ctrls]),
        u = [],
        c = Fo(e) || 0;
      function d(e, n) {
        for (let r = e; r < n; r++) {
          const e = l.current[r] || (l.current[r] = new qa(null, i.flush)),
            n = s ? s(r, e) : t[r];
          n && (u[r] = mi(n));
        }
      }
      ((0, ia.useMemo)(() => {
        (lr(l.current.slice(e, c), (e) => {
          (ri(e, r), e.stop(!0));
        }),
          (l.current.length = e),
          d(c, e));
      }, [e]),
        (0, ia.useMemo)(() => {
          d(0, Math.min(c, e));
        }, n));
      const p = l.current.map((e, t) => yi(e, u[t])),
        m = (0, ia.useContext)(Va),
        f = m !== Fo(m) && ni(m);
      (mo(() => {
        (o.current++, (i.ctrls = l.current));
        const { queue: e } = i;
        (e.length && ((i.queue = []), lr(e, (e) => e())),
          lr(l.current, (e, t) => {
            (r?.add(e), f && e.start({ default: m }));
            const n = u[t];
            n && (oi(e, n.ref), e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        ho(() => () => {
          lr(i.ctrls, (e) => e.stop(!0));
        }));
      const h = p.map((e) => ({ ...e }));
      return r ? [h, r] : h;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [s, r] : s;
}
function Ci(e, t, n) {
  const s = ir.fun(t) && t,
    {
      reset: r,
      sort: o,
      trail: a = 0,
      expires: i = !0,
      exitBeforeEnter: l = !1,
      onDestroyed: u,
      ref: c,
      config: d,
    } = s ? s() : t,
    p = (0, pa.useMemo)(() => (s || 3 == arguments.length ? Qa() : void 0), []),
    m = ur(e),
    f = [],
    h = (0, pa.useRef)(null),
    g = r ? null : h.current;
  (mo(() => {
    h.current = f;
  }),
    ho(
      () => (
        lr(f, (e) => {
          (p?.add(e.ctrl), (e.ctrl.ref = p));
        }),
        () => {
          lr(h.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), ri(e.ctrl, p), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const _ = (function (e, { key: t, keys: n = t }, s) {
      if (null === n) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const n = s && s.find((n) => n.item === e && "leave" !== n.phase && !t.has(n));
          return n ? (t.add(n), n.key) : Ya++;
        });
      }
      return ir.und(n) ? e : ir.fun(n) ? e.map(n) : ur(n);
    })(m, s ? s() : t, g),
    b = (r && h.current) || [];
  mo(() =>
    lr(b, ({ ctrl: e, item: t, key: n }) => {
      (ri(e, p), Ja(u, t, n));
    }),
  );
  const y = [];
  if (
    (g &&
      lr(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = y[t] = _.indexOf(e.key)) && (f[t] = e);
      }),
    lr(m, (e, t) => {
      f[t] ||
        ((f[t] = { key: _[t], item: e, phase: "mount", ctrl: new qa() }), (f[t].ctrl.item = e));
    }),
    y.length)
  ) {
    let e = -1;
    const { leave: n } = s ? s() : t;
    lr(y, (t, s) => {
      const r = g[s];
      ~t ? ((e = f.indexOf(r)), (f[e] = { ...r, item: m[t] })) : n && f.splice(++e, 0, r);
    });
  }
  ir.fun(o) && f.sort((e, t) => o(e.item, t.item));
  let v = -a;
  const w = $o(),
    x = _a(t),
    E = /* @__PURE__ */ new Map(),
    R = (0, pa.useRef)(/* @__PURE__ */ new Map()),
    C = (0, pa.useRef)(!1);
  lr(f, (e, n) => {
    const r = e.key,
      o = e.phase,
      u = s ? s() : t;
    let p, m;
    const f = Ja(u.delay || 0, r);
    if ("mount" == o) ((p = u.enter), (m = "enter"));
    else {
      const e = _.indexOf(r) < 0;
      if ("leave" != o)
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
    if (((p = Ja(p, e.item, n)), (p = ir.obj(p) ? ei(p) : { to: p }), !p.config)) {
      const t = d || x.config;
      p.config = Ja(t, e.item, n, m);
    }
    v += a;
    const b = { ...x, delay: f + v, ref: c, immediate: u.immediate, reset: !1, ...p };
    if ("enter" == m && ir.und(b.from)) {
      const r = s ? s() : t;
      b.from = Ja(ir.und(r.initial) || g ? r.from : r.initial, e.item, n);
    }
    const { onResolve: y } = b;
    b.onResolve = (e) => {
      Ja(y, e);
      const t = h.current,
        n = t.find((e) => e.key === r);
      if (n && (!e.cancelled || "update" == n.phase) && n.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == n.phase) {
          const t = Ja(i, n.item);
          if (!1 !== t) {
            const s = !0 === t ? 0 : t;
            if (((n.expired = !0), !e && s > 0))
              return void (s <= 2147483647 && (n.expirationId = setTimeout(w, s)));
          }
        }
        e && t.some((e) => e.expired) && (R.current.delete(n), l && (C.current = !0), w());
      }
    };
    const T = yi(e.ctrl, b);
    "leave" === m && l
      ? R.current.set(e, { phase: m, springs: T, payload: b })
      : E.set(e, { phase: m, springs: T, payload: b });
  });
  const T = (0, pa.useContext)(Va),
    k = T !== Fo(T) && ni(T);
  (mo(() => {
    k &&
      lr(f, (e) => {
        e.ctrl.start({ default: T });
      });
  }, [T]),
    lr(E, (e, t) => {
      if (R.current.size) {
        const e = f.findIndex((e) => e.key === t.key);
        f.splice(e, 1);
      }
    }),
    mo(
      () => {
        lr(R.current.size ? R.current : E, ({ phase: e, payload: t }, n) => {
          const { ctrl: s } = n;
          ((n.phase = e),
            p?.add(s),
            k && "enter" == e && s.start({ default: T }),
            t &&
              (oi(s, t.ref),
              (!s.ref && !p) || C.current
                ? (s.start(t), C.current && (C.current = !1))
                : s.update(t)));
        });
      },
      r ? void 0 : n,
    ));
  const P = (e) =>
    /* @__PURE__ */ da.createElement(
      da.Fragment,
      null,
      f.map((t, n) => {
        const { springs: s } = E.get(t) || t.ctrl,
          r = e({ ...s }, t.item, t, n);
        return r && r.type
          ? /* @__PURE__ */ da.createElement(r.type, {
              ...r.props,
              key: ir.str(t.key) || ir.num(t.key) ? t.key : t.ctrl.id,
              ref: r.ref,
            })
          : r;
      }),
    );
  return p ? [P, p] : P;
}
function Ti(e) {
  return !1 !== e.idle;
}
function ki(e) {
  return !e.size || Array.from(e).every(Ti);
}
function Pi(e) {
  e.idle ||
    ((e.idle = !0),
    lr(Qo(e), (e) => {
      e.done = !0;
    }),
    Do(e, { type: "idle", parent: e }));
}
var Si,
  Ii,
  Ni,
  Mi,
  Ai,
  Di,
  ji,
  Oi,
  Bi,
  $i,
  Fi,
  Li,
  Ui,
  zi,
  qi,
  Vi = l(() => {
    var e, t;
    (ra(),
      (ia = /* @__PURE__ */ c(is(), 1)),
      Za(),
      (la = /* @__PURE__ */ c(is(), 1)),
      (ua = /* @__PURE__ */ c(is(), 1)),
      (ca = /* @__PURE__ */ c(is(), 1)),
      (da = /* @__PURE__ */ c(is(), 1)),
      (pa = /* @__PURE__ */ c(is(), 1)),
      /* @__PURE__ */ c(is(), 1),
      Ka(),
      (ma = (e, t) => !0 === e || !!(t && e && (ir.fun(e) ? e(t) : ur(e).includes(t)))),
      (fa = (e, t) => (ir.obj(e) ? t && e[t] : e)),
      (ha = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (ga = (e) => e),
      (_a = (e, t = ga) => {
        let n = ba;
        e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
        const s = {};
        for (const r of n) {
          const n = t(e[r], r);
          ir.und(n) || (s[r] = n);
        }
        return s;
      }),
      (ba = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (ya = {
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
      (va = {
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
        easing: qr.linear,
        clamp: !1,
      }),
      (wa = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, va));
        }
      }),
      (xa = []),
      (Ea = class {
        constructor() {
          ((this.changed = !1),
            (this.values = xa),
            (this.toValues = null),
            (this.fromValues = xa),
            (this.config = new wa()),
            (this.immediate = !1));
        }
      }),
      (Ra = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? ka(e.get())
            : t.every((e) => e.noop)
              ? Ca(e.get())
              : Ta(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (Ca = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (Ta = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n })),
      (ka = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      (Pa = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (Sa = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (Ia = (e) => e instanceof Ma),
      (Na = 1),
      (Ma = class extends Yr {
        constructor() {
          (super(...arguments), (this.id = Na++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = Vo(this);
          return e && e.getValue();
        }
        to(...e) {
          return or.to(this, e);
        }
        interpolate(...e) {
          return (
            co(`${lo}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            or.to(this, e)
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
          Do(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || xr.sort(this), Do(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (Aa = Symbol.for("SpringPhase")),
      (Da = (e) => (1 & e[Aa]) > 0),
      (ja = (e) => (2 & e[Aa]) > 0),
      (Oa = (e) => (4 & e[Aa]) > 0),
      (Ba = (e, t) => (t ? (e[Aa] |= 3) : (e[Aa] &= -3))),
      ($a = (e, t) => (t ? (e[Aa] |= 4) : (e[Aa] &= -5))),
      (Fa = class extends Ma {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new Ea()),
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
            !ir.und(e) || !ir.und(t))
          ) {
            const n = ir.obj(e) ? { ...e } : { ...t, from: e };
            (ir.und(n.default) && (n.default = !0), this.start(n));
          }
        }
        get idle() {
          return !(ja(this) || this._state.asyncTo) || Oa(this);
        }
        get goal() {
          return Hr(this.animation.to);
        }
        get velocity() {
          const e = Vo(this);
          return e instanceof Wo
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return Da(this);
        }
        get isAnimating() {
          return ja(this);
        }
        get isPaused() {
          return Oa(this);
        }
        get isDelayed() {
          return this._state.delayed;
        }
        advance(e) {
          let t = !0,
            n = !1;
          const s = this.animation;
          let { toValues: r } = s;
          const { config: o } = s,
            a = Qo(s.to);
          (!a && Qr(s.to) && (r = ur(Hr(s.to))),
            s.values.forEach((i, l) => {
              if (i.done) return;
              const u = i.constructor == Yo ? 1 : a ? a[l].lastPosition : r[l];
              let c = s.immediate,
                d = u;
              if (!c) {
                if (((d = i.lastPosition), o.tension <= 0)) return void (i.done = !0);
                let t = (i.elapsedTime += e);
                const n = s.fromValues[l],
                  r =
                    null != i.v0 ? i.v0 : (i.v0 = ir.arr(o.velocity) ? o.velocity[l] : o.velocity);
                let a;
                const p = o.precision || (n == u ? 0.005 : Math.min(1, 0.001 * Math.abs(u - n)));
                if (ir.und(o.duration))
                  if (o.decay) {
                    const e = !0 === o.decay ? 0.998 : o.decay,
                      s = Math.exp(-(1 - e) * t);
                    ((d = n + (r / (1 - e)) * (1 - s)),
                      (c = Math.abs(i.lastPosition - d) <= p),
                      (a = r * s));
                  } else {
                    a = null == i.lastVelocity ? r : i.lastVelocity;
                    const t = o.restVelocity || p / 10,
                      s = o.clamp ? 0 : o.bounce,
                      l = !ir.und(s),
                      m = n == u ? i.v0 > 0 : n < u;
                    let f,
                      h = !1;
                    const g = 1,
                      _ = Math.ceil(e / g);
                    for (
                      let e = 0;
                      e < _ && ((f = Math.abs(a) > t), f || ((c = Math.abs(u - d) <= p), !c));
                      ++e
                    ) {
                      l && ((h = d == u || d > u == m), h && ((a = -a * s), (d = u)));
                      ((a +=
                        ((1e-6 * -o.tension * (d - u) + 0.001 * -o.friction * a) / o.mass) * g),
                        (d += a * g));
                    }
                  }
                else {
                  let s = 1;
                  (o.duration > 0 &&
                    (this._memoizedDuration !== o.duration &&
                      ((this._memoizedDuration = o.duration),
                      i.durationProgress > 0 &&
                        ((i.elapsedTime = o.duration * i.durationProgress),
                        (t = i.elapsedTime += e))),
                    (s = (o.progress || 0) + t / this._memoizedDuration),
                    (s = s > 1 ? 1 : s < 0 ? 0 : s),
                    (i.durationProgress = s)),
                    (d = n + o.easing(s) * (u - n)),
                    (a = (d - i.lastPosition) / e),
                    (c = 1 == s));
                }
                ((i.lastVelocity = a),
                  Number.isNaN(d) && (console.warn("Got NaN while animating:", this), (c = !0)));
              }
              (a && !a[l].done && (c = !1),
                c ? (i.done = !0) : (t = !1),
                i.setValue(d, o.round) && (n = !0));
            }));
          const i = Vo(this),
            l = i.getValue();
          if (t) {
            const e = Hr(s.to);
            ((l === e && !n) || o.decay
              ? n && o.decay && this._onChange(l)
              : (i.setValue(e), this._onChange(e)),
              this._stop());
          } else n && this._onChange(l);
        }
        set(e) {
          return (
            Rs.batchedUpdates(() => {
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
          if (ja(this)) {
            const { to: e, config: t } = this.animation;
            Rs.batchedUpdates(() => {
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
            ir.und(e)
              ? ((n = this.queue || []), (this.queue = []))
              : (n = [ir.obj(e) ? e : { ...t, to: e }]),
            Promise.all(n.map((e) => this._update(e))).then((e) => Ra(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            ui(this._state, e && this._lastCallId),
            Rs.batchedUpdates(() => this._stop(t, e)),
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
          ((n = ir.obj(n) ? n[t] : n),
            (null == n || si(n)) && (n = void 0),
            (s = ir.obj(s) ? s[t] : s),
            null == s && (s = void 0));
          const r = { to: n, from: s };
          return (
            Da(this) ||
              (e.reverse && ([n, s] = [s, n]),
              (s = Hr(s)),
              ir.und(s) ? Vo(this) || this._set(n) : this._set(s)),
            r
          );
        }
        _update({ ...e }, t) {
          const { key: n, defaultProps: s } = this;
          (e.default &&
            Object.assign(
              s,
              _a(e, (e, t) => (/^on/.test(t) ? fa(e, n) : e)),
            ),
            hi(this, e, "onProps"),
            gi(this, "onProps", e, this));
          const r = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const o = this._state;
          return ii(++this._lastCallId, {
            key: n,
            props: e,
            defaultProps: s,
            state: o,
            actions: {
              pause: () => {
                Oa(this) ||
                  ($a(this, !0),
                  cr(o.pauseQueue),
                  gi(this, "onPause", Ta(this, ci(this, this.animation.to)), this));
              },
              resume: () => {
                Oa(this) &&
                  ($a(this, !1),
                  ja(this) && this._resume(),
                  cr(o.resumeQueue),
                  gi(this, "onResume", Ta(this, ci(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, r),
            },
          }).then((n) => {
            if (e.loop && n.finished && (!t || !n.noop)) {
              const t = di(e);
              if (t) return this._update(t, !0);
            }
            return n;
          });
        }
        _merge(e, t, n) {
          if (t.cancel) return (this.stop(!0), n(ka(this)));
          const s = !ir.und(e.to),
            r = !ir.und(e.from);
          if (s || r) {
            if (!(t.callId > this._lastToId)) return n(ka(this));
            this._lastToId = t.callId;
          }
          const { key: o, defaultProps: a, animation: i } = this,
            { to: l, from: u } = i;
          let { to: c = l, from: d = u } = e;
          (!r || s || (t.default && !ir.und(c)) || (c = d), t.reverse && ([c, d] = [d, c]));
          const p = !yo(d, u);
          (p && (i.from = d), (d = Hr(d)));
          const m = !yo(c, l);
          m && this._focus(c);
          const f = si(t.to),
            { config: h } = i,
            { decay: g, velocity: _ } = h;
          ((s || r) && (h.velocity = 0),
            t.config &&
              !f &&
              (function (e, t, n) {
                (n && (ai((n = { ...n }), t), (t = { ...n, ...t })), ai(e, t), Object.assign(e, t));
                for (const a in va) null == e[a] && (e[a] = va[a]);
                let { frequency: s, damping: r } = e;
                const { mass: o } = e;
                ir.und(s) ||
                  (s < 0.01 && (s = 0.01),
                  r < 0 && (r = 0),
                  (e.tension = Math.pow((2 * Math.PI) / s, 2) * o),
                  (e.friction = (4 * Math.PI * r * o) / s));
              })(h, Ja(t.config, o), t.config !== a.config ? Ja(a.config, o) : void 0));
          let b = Vo(this);
          if (!b || ir.und(c)) return n(Ta(this, !0));
          const y = ir.und(t.reset) ? r && !t.default : !ir.und(d) && ma(t.reset, o),
            v = y ? d : this.get(),
            w = ti(c),
            x = ir.num(w) || ir.arr(w) || Bo(w),
            E = !f && (!x || ma(a.immediate || t.immediate, o));
          if (m) {
            const e = aa(c);
            if (e !== b.constructor) {
              if (!E)
                throw Error(
                  `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              b = this._set(w);
            }
          }
          const R = b.constructor;
          let C = Qr(c),
            T = !1;
          if (!C) {
            const e = y || (!Da(this) && p);
            ((m || e) && ((T = yo(ti(v), w)), (C = !T)),
              ((yo(i.immediate, E) || E) && yo(h.decay, g) && yo(h.velocity, _)) || (C = !0));
          }
          if (
            (T && ja(this) && (i.changed && !y ? (C = !0) : C || this._stop(l)),
            !f &&
              ((C || Qr(l)) &&
                ((i.values = b.getPayload()), (i.toValues = Qr(c) ? null : R == Yo ? [1] : ur(w))),
              i.immediate != E && ((i.immediate = E), E || y || this._set(l)),
              C))
          ) {
            const { onRest: e } = i;
            lr(La, (e) => hi(this, t, e));
            const s = Ta(this, ci(this, l));
            (cr(this._pendingCalls, s),
              this._pendingCalls.add(n),
              i.changed &&
                Rs.batchedUpdates(() => {
                  ((i.changed = !y), e?.(s, this), y ? Ja(a.onRest, s) : i.onStart?.(s, this));
                }));
          }
          (y && this._set(v),
            f
              ? n(li(t.to, t, this._state, this))
              : C
                ? this._start()
                : ja(this) && !m
                  ? this._pendingCalls.add(n)
                  : n(Ca(v)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (Wr(this) && this._detach(), (t.to = e), Wr(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (Qr(t) && (jo(t, this), Ia(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          Qr(e) && Oo(e, this);
        }
        _set(e, t = !0) {
          const n = Hr(e);
          if (!ir.und(n)) {
            const e = Vo(this);
            if (!e || !yo(n, e.getValue())) {
              const s = aa(n);
              (e && e.constructor == s ? e.setValue(n) : Go(this, s.create(n)),
                e &&
                  Rs.batchedUpdates(() => {
                    this._onChange(n, t);
                  }));
            }
          }
          return Vo(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), gi(this, "onStart", Ta(this, ci(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), Ja(this.animation.onChange, e, this)),
            Ja(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (Vo(this).reset(Hr(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            ja(this) || (Ba(this, !0), Oa(this) || this._resume()));
        }
        _resume() {
          or.skipAnimation ? this.finish() : xr.start(this);
        }
        _stop(e, t) {
          if (ja(this)) {
            Ba(this, !1);
            const n = this.animation;
            (lr(n.values, (e) => {
              e.done = !0;
            }),
              n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
              Do(this, { type: "idle", parent: this }));
            const s = t ? ka(this.get()) : Ta(this.get(), ci(this, e ?? n.to));
            (cr(this._pendingCalls, s),
              n.changed && ((n.changed = !1), gi(this, "onRest", s, this)));
          }
        }
      }),
      (La = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (Ua = ["onStart", "onChange", "onRest"]),
      (za = 1),
      (qa = class {
        constructor(e, t) {
          ((this.id = za++),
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
            ir.und(n) || this.springs[t].set(n);
          }
        }
        update(e) {
          return (e && this.queue.push(pi(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = ur(e).map(pi)) : (this.queue = []),
            this._flush ? this._flush(this, t) : (Ei(this, t), _i(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const n = this.springs;
            lr(ur(t), (t) => n[t].stop(!!e));
          } else (ui(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (ir.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            lr(ur(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (ir.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            lr(ur(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          vo(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: n } = this._events,
            s = this._active.size > 0,
            r = this._changed.size > 0;
          ((s && !this._started) || (r && !this._started)) &&
            ((this._started = !0),
            wo(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const o = !s && this._started,
            a = r || (o && n.size) ? this.get() : null;
          (r &&
            t.size &&
            wo(t, ([e, t]) => {
              ((t.value = a), e(t, this, this._item));
            }),
            o &&
              ((this._started = !1),
              wo(n, ([e, t]) => {
                ((t.value = a), e(t, this, this._item));
              })));
        }
        eventObserved(e) {
          if ("change" == e.type)
            (this._changed.add(e.parent), e.idle || this._active.add(e.parent));
          else {
            if ("idle" != e.type) return;
            this._active.delete(e.parent);
          }
          Rs.onFrame(this._onFrame);
        }
      }),
      (e = Va =
        ({ children: e, ...t }) => {
          const n = (0, ua.useContext)(Ga),
            s = t.pause || !!n.pause,
            r = t.immediate || !!n.immediate;
          t = (function (e, t) {
            const [n] = (0, tr.useState)(() => ({ inputs: t, result: e() })),
              s = (0, tr.useRef)(),
              r = s.current;
            let o = r;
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
              (0, tr.useEffect)(() => {
                ((s.current = o), r == n && (n.inputs = n.result = void 0));
              }, [o]),
              o.result
            );
          })(() => ({ pause: s, immediate: r }), [s, r]);
          const { Provider: o } = Ga; /* @__PURE__ */
          return la.createElement(o, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, la.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (Ga = e),
      (Va.Provider = Ga.Provider),
      (Va.Consumer = Ga.Consumer),
      (Qa = () => {
        const e = [],
          t = function (t) {
            po(
              `${lo}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const s = [];
            return (
              lr(e, (e, r) => {
                if (ir.und(t)) s.push(e.start());
                else {
                  const o = n(t, e, r);
                  o && s.push(e.start(o));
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
            return (lr(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (lr(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            lr(e, (e, n) => {
              const s = ir.fun(t) ? t(n, e) : t;
              s && e.set(s);
            });
          }),
          (t.start = function (t) {
            const n = [];
            return (
              lr(e, (e, s) => {
                if (ir.und(t)) n.push(e.start());
                else {
                  const r = this._getProps(t, e, s);
                  r && n.push(e.start(r));
                }
              }),
              n
            );
          }),
          (t.stop = function () {
            return (lr(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (lr(e, (e, n) => e.update(this._getProps(t, e, n))), this);
          }));
        const n = function (e, t, n) {
          return ir.fun(e) ? e(n, t) : e;
        };
        return ((t._getProps = n), t);
      }),
      (Ha = () => Qa()),
      (Wa = () => (0, ca.useState)(Ha)[0]),
      (Ya = 1),
      (Xa = class extends Ma {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = jr(...t)));
          const n = this._get(),
            s = aa(n);
          Go(this, s.create(n));
        }
        advance(e) {
          const t = this._get();
          (yo(t, this.get()) || (Vo(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && ki(this._active) && Pi(this));
        }
        _get() {
          const e = ir.arr(this.source) ? this.source.map(Hr) : ur(Hr(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !ki(this._active) &&
            ((this.idle = !1),
            lr(Qo(this), (e) => {
              e.done = !1;
            }),
            or.skipAnimation
              ? (Rs.batchedUpdates(() => this.advance()), Pi(this))
              : xr.start(this));
        }
        _attach() {
          let e = 1;
          (lr(ur(this.source), (t) => {
            (Qr(t) && jo(t, this),
              Ia(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (lr(ur(this.source), (e) => {
            Qr(e) && Oo(e, this);
          }),
            this._active.clear(),
            Pi(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = ur(this.source).reduce(
                  (e, t) => Math.max(e, (Ia(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      or.assign({ createStringInterpolator: io, to: (e, t) => new Xa(e, t) }),
      xr.advance);
  }),
  Gi = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function Qi(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || Ii.test(e) || (Mi.hasOwnProperty(e) && Mi[e])
      ? ("" + t).trim()
      : t + "px";
}
function Hi(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: s, style: r, children: o, scrollTop: a, scrollLeft: i, viewBox: l, ...u } = t,
    c = Object.values(u),
    d = Object.keys(u).map((t) =>
      n || e.hasAttribute(t)
        ? t
        : Ni[t] || (Ni[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== o && (e.textContent = o);
  for (const p in r)
    if (r.hasOwnProperty(p)) {
      const t = Qi(p, r[p]);
      Ii.test(p) ? e.style.setProperty(p, t) : (e.style[p] = t);
    }
  (d.forEach((t, n) => {
    e.setAttribute(t, c[n]);
  }),
    void 0 !== s && (e.className = s),
    void 0 !== a && (e.scrollTop = a),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var Wi,
  Yi,
  Xi = l(() => {
    (Vi(),
      (Si = Gi()),
      ra(),
      Za(),
      Vi(),
      (Ii = /^--/),
      (Ni = {}),
      (Mi = {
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
      (Ai = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (Di = ["Webkit", "Ms", "Moz", "O"]),
      (Mi = Object.keys(Mi).reduce((e, t) => (Di.forEach((n) => (e[Ai(n, t)] = e[t])), e), Mi)),
      (ji = /^(matrix|translate|scale|rotate|skew)/),
      (Oi = /^(translate)/),
      (Bi = /^(rotate|skew)/),
      ($i = (e, t) => (ir.num(e) && 0 !== e ? e + t : e)),
      (Fi = (e, t) =>
        ir.arr(e) ? e.every((e) => Fi(e, t)) : ir.num(e) ? e === t : parseFloat(e) === t),
      (Li = class extends Zo {
        constructor({ x: e, y: t, z: n, ...s }) {
          const r = [],
            o = [];
          ((e || t || n) &&
            (r.push([e || 0, t || 0, n || 0]),
            o.push((e) => [`translate3d(${e.map((e) => $i(e, "px")).join(",")})`, Fi(e, 0)])),
            vo(s, (e, t) => {
              if ("transform" === t) (r.push([e || ""]), o.push((e) => [e, "" === e]));
              else if (ji.test(t)) {
                if ((delete s[t], ir.und(e))) return;
                const n = Oi.test(t) ? "px" : Bi.test(t) ? "deg" : "";
                (r.push(ur(e)),
                  o.push(
                    "rotate3d" === t
                      ? ([e, t, s, r]) => [`rotate3d(${e},${t},${s},${$i(r, n)})`, Fi(r, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => $i(e, n)).join(",")})`,
                          Fi(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            r.length && (s.transform = new Ui(r, o)),
            super(s));
        }
      }),
      (Ui = class extends Yr {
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
            lr(this.inputs, (n, s) => {
              const r = Hr(n[0]),
                [o, a] = this.transforms[s](ir.arr(r) ? r : n.map(Hr));
              ((e += " " + o), (t = t && a));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && lr(this.inputs, (e) => lr(e, (e) => Qr(e) && jo(e, this)));
        }
        observerRemoved(e) {
          0 == e && lr(this.inputs, (e) => lr(e, (e) => Qr(e) && Oo(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), Do(this, e));
        }
      }),
      (zi = [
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
      or.assign({
        batchedUpdates: Si.unstable_batchedUpdates,
        createStringInterpolator: io,
        colors: Rr,
      }),
      (qi = na(zi, {
        applyAnimatedValues: Hi,
        createAnimatedStyle: (e) => new Li(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
      }).animated));
  }),
  Zi = l(() => {
    (Xi(), /* @__PURE__ */ c(is(), 1), Kn());
  }),
  Ki = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  Ji = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  }),
  el = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  tl = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  });
function nl() {
  const e = (0, Wi.useRef)(Yi);
  return (
    ws(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, Wi.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = Yi), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = Yi));
        },
        get isRunning() {
          return e.current !== Yi;
        },
      }),
      [],
    )
  );
}
var sl,
  rl,
  ol,
  al,
  il = l(() => {
    ((Wi = /* @__PURE__ */ c(is(), 1)), js(), (Yi = 0));
  }),
  ll = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  ul = l(() => {
    /* @__PURE__ */ (c(is(), 1), js());
  }),
  cl = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  dl = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  }),
  pl = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  ml = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  fl = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  }),
  hl = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  }),
  gl = l(() => {
    /* @__PURE__ */ (c(is(), 1), hs());
  }),
  _l = l(() => {
    (Kn(), el());
  }),
  bl = l(() => {
    (ne(), /* @__PURE__ */ c(is(), 1), Kn());
  }),
  yl = l(() => {
    (Xi(), /* @__PURE__ */ c(is(), 1));
  });
function vl({
  resId: e = ol,
  contentId: t,
  decoratorId: n,
  disabled: s,
  args: r,
  showDelay: o = 400,
}) {
  const a = (0, sl.useRef)({ status: al.idle, resId: e, timeoutId: 0 }),
    [i, l] = (0, sl.useMemo)(() => {
      let i = null;
      function l() {
        s ||
          ("display" === a.current.status &&
            (We.tooltip.hide(e, t, n), (a.current.status = al.idle)),
          (a.current.status = al.await),
          window.clearTimeout(a.current.timeoutId),
          (a.current.timeoutId = window.setTimeout(u, o)));
      }
      function u() {
        ((a.current.status = al.display), We.tooltip.open(e, t, n, r), i && rl.set(i, d));
      }
      function c() {
        if (
          (window.clearTimeout(a.current.timeoutId),
          a.current.status === al.display && We.tooltip.hide(e, t, n),
          (a.current.status = al.idle),
          i)
        ) {
          rl.delete(i);
          let e = i.parentElement;
          for (; e && !rl.has(e);) e = e.parentElement;
          (e && rl.get(e).show(), (i = null));
        }
      }
      const d = {
        hide: c,
        show: u,
        rerun: function () {
          a.current.status !== al.idle && (s ? d.hide() : l());
        },
      };
      return [
        d,
        {
          onMouseEnter: (e) => {
            ((i = e?.currentTarget), l());
          },
          onMouseLeave: s ? Ot : c,
          onClick: s ? Ot : c,
        },
      ];
    }, [r, t, n, s, e, o]);
  return (
    (0, sl.useEffect)(() => {
      i.rerun();
    }, [i]),
    ws(ms(i.hide)),
    l
  );
}
function wl({ alert: e, body: n, header: s, note: r, hasHtmlContent: o, disabled: a }) {
  const i = t.resolve("views");
  return vl({
    disabled: a,
    contentId: i.read((e) =>
      o
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, sl.useMemo)(() => ({ body: n, header: s, note: r, alert: e }), [e, n, s, r]),
  });
}
var xl = l(() => {
    (ne(),
      (sl = /* @__PURE__ */ c(is(), 1)),
      Kn(),
      hs(),
      js(),
      (rl = /* @__PURE__ */ new WeakMap()),
      (ol = 0),
      (al = { await: "await", idle: "idle", display: "display" }));
  }),
  El = l(() => {
    ne();
  });
function Rl(e) {
  return () => {
    Fe.sound(e);
  };
}
var Cl,
  Tl,
  kl,
  Pl,
  Sl = l(() => {
    (Kn(), Il());
  }),
  Il = l(() => {
    (Sl(),
      (Cl = {
        click: Rl("play"),
        "hot-key": Rl("play"),
        "mouse-enter": Rl("highlight"),
        increaseAmount: Rl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: Rl("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: Rl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: Rl("gui_hangar_progressbar_pointer_drag"),
        close: Rl("cancelcloseno"),
        "show-context-menu": Rl("tabb"),
        progressSimple: Rl("gui_hangar_progressbar_simple"),
        increaseDelta: Rl("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: Rl("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: Rl("gui_hangar_progressbar_delta_max"),
        pointerGrab: Rl("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: Rl("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function Nl({ severity: e, overrides: t, silent: n = !1, children: s }) {
  const r = (0, Tl.useMemo)(() => ({ ...Cl, ...t }), [t]),
    o = (0, Tl.useMemo)(
      () => ({
        play: function (t, s) {
          if (n) return;
          const o = r[t];
          if (!o) return (void 0 !== e && h(`There is no sound for event: ${t}`, e), void Oe(t));
          o(s);
        },
        settings: { plays: r, severity: e, silent: n },
      }),
      [r, e, n],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, kl.jsx)(Pl.Provider, { value: o, children: s });
}
function Ml() {
  const e = (0, Tl.useContext)(Pl);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var Al,
  Dl,
  jl,
  Ol,
  Bl,
  $l,
  Fl,
  Ll,
  Ul,
  zl,
  ql,
  Vl,
  Gl,
  Ql = l(() => {
    (_(),
      (Tl = /* @__PURE__ */ c(is())),
      Kn(),
      Il(),
      (kl = Ls()),
      (Pl = (0, Tl.createContext)(null)));
  }),
  Hl = l(() => {
    (Ql(), Sl(), Il());
  }),
  Wl = l(() => {
    (ne(), /* @__PURE__ */ c(is(), 1), Hl(), Kn());
  }),
  Yl = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  Xl = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  Zl = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn());
  }),
  Kl = l(() => {
    /* @__PURE__ */ (c(is(), 1), ds());
  }),
  Jl = l(() => {
    /* @__PURE__ */ (c(is(), 1), Kn(), hs(), tl());
  }),
  eu = l(() => {
    vs();
  }),
  tu = l(() => {
    /* @__PURE__ */ c(is(), 1);
  }),
  nu = l(() => {
    (ls(),
      us(),
      cs(),
      ds(),
      ps(),
      _s(),
      bs(),
      ys(),
      hs(),
      vs(),
      Os(),
      Bs(),
      $s(),
      qs(),
      Vs(),
      Gs(),
      js(),
      Zi(),
      Ki(),
      Ji(),
      el(),
      gs(),
      tl(),
      il(),
      ll(),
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
      xl(),
      El(),
      Wl(),
      Yl(),
      Xl(),
      Zl(),
      Kl(),
      Jl(),
      eu(),
      tu());
  }),
  su = l(() => {
    ((Al = un()),
      Kn(),
      (Dl = { deep: !1, equals: $t }),
      (jl = { cloneItem: !0 }),
      (Ol = { shallow: !1 }),
      (Bl = class {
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
        constructor(e, t = jl) {
          this.options = t;
          const n = {},
            s = e.keys();
          for (let r = 0; r < s.length; r++) {
            const t = s[r];
            n[t] = Al.observable.box(this.takeItem(e, t), Dl);
          }
          ((this._keys = Al.observable.set(new Set(s))), (this._data = Al.observable.box(n, Dl)));
        }
        update(e, t) {
          const n = this._data.get();
          for (let s = 0; s < t.length; s++) {
            const r = t[s],
              o = this.takeItem(e, r);
            r in n
              ? null === o
                ? (delete n[r], this._keys.delete(r), this.set(n))
                : n[r].set(o)
              : null !== o && ((n[r] = Al.observable.box(o, Dl)), this._keys.add(r), this.set(n));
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
          return this.options.cloneItem ? Tt(n, Ol) : n;
        }
        set = (0, Al.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, Al.untracked)(() => this._data.get());
        }
      }));
  }),
  ru = l(() => {
    (($l = /* @__PURE__ */ c(is(), 1)),
      Kn(),
      Ls(),
      (Fl = (0, $l.createContext)({ mode: "real" })),
      (Ll = () => (0, $l.useContext)(Fl)));
  });
function ou(e, t, n) {
  const s = [];
  e.events.subscribersNotified.on(
    (0, Ul.action)(() => {
      for (const e of s) e();
      s.splice(0, s.length);
    }),
  );
  const r = (r, o, a = Vl) => {
      const i = Ul.observable.box(r(n(o)), a);
      return ("real" === t && e.subscribe((e) => s.push(() => i.set(r(e))), o), i);
    },
    o = (r, o) => {
      const a = new Bl(n(r), o);
      return ("real" === t && e.subscribe((e, t) => s.push(() => a.update(e, t)), r), a);
    },
    a = (r, o) => {
      const a = Ul.observable.box(n(r) ?? o, Vl);
      return ("real" === t && e.subscribe((e) => s.push(() => a.set(e)), r), a);
    };
  return {
    dict: o,
    dictRef: (e, t) => o(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => r(Tt, e),
    array: a,
    object: a,
    transform: r,
    primitives: (r, o) => {
      const a = n(o);
      if (Array.isArray(r)) {
        const n = r.reduce((e, t) => ((e[t] = Ul.observable.box(a[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              s.push(() =>
                r.forEach((t) => {
                  n[t].set(e[t]);
                }),
              );
            }, o),
          n
        );
      }
      {
        const n = Object.entries(r),
          i = n.reduce((e, [t, n]) => ((e[n] = Ul.observable.box(a[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              s.push(() =>
                n.forEach(([t, n]) => {
                  i[n].set(e[t]);
                }),
              );
            }, o),
          i
        );
      }
    },
  };
}
var au,
  iu,
  lu,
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
  wu = l(() => {
    ((Ul = un()),
      (zl = /* @__PURE__ */ c(is(), 1)),
      Kn(),
      nu(),
      su(),
      ru(),
      (ql = Ls()),
      ru(),
      (Vl = { equals: $t, deep: !1 }),
      (Gl =
        (e = "DataLayerProvider") =>
        (t, n, s) => {
          const r = (0, zl.createContext)(null);
          function o(o) {
            const { mode: a, options: i, children: l, mocks: u } = o,
              c = Ll(),
              d = a ?? c.mode,
              p = u ?? c.mocks,
              m = (0, zl.useRef)([]),
              f = s?.useRequires?.(),
              h = ms((r, a, i) => {
                const l =
                    "real" !== r && i
                      ? (function (e, t) {
                          return {
                            subscribe: () => 0,
                            readSafeByPath: e,
                            readByPath: e,
                            createCallback: (n, s) => {
                              const r = e(yt(s, t));
                              return (...e) => {
                                r(n(...e));
                              };
                            },
                            createCallbackNoArgs: (n) => {
                              const s = e(yt(n, t));
                              return () => {
                                s();
                              };
                            },
                            dispose: () => {},
                            unsubscribe: () => {},
                            events: { subscribersNotified: new mt() },
                          };
                        })(i.getter, a)
                      : _t(a, { name: e }),
                  u = (e) => ("mocks" === r ? i?.getter(e, a) : l.readByPath(e)),
                  c = (e) => m.current.push(e),
                  d = "initial" in o && { initial: s?.initial?.(o.initial) },
                  p = t({
                    ...d,
                    mode: r,
                    readByPath: u,
                    requires: f,
                    externalModel: l,
                    observableModel: ou(l, r, u),
                    cleanup: c,
                  }),
                  h = { ...d, mode: r, model: p, externalModel: l, cleanup: c, requires: f },
                  g = "mocks" === r && i?.controls ? i.controls(h) : {};
                return {
                  model: p,
                  controls: { ...n?.(h), ...g },
                  externalModel: l,
                  mode: r,
                  rootId: a?.rootId ?? 0,
                };
              }),
              g = (0, zl.useRef)(!1),
              [_, b] = (0, zl.useState)(d);
            (0, zl.useEffect)(() => {
              b(d);
            }, [d]);
            const [y, v] = (0, zl.useState)(() => h(_, i, p));
            return (
              (0, zl.useEffect)(() => {
                g.current ? v(h(_, i, p)) : (g.current = !0);
              }, [h, p, _, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, zl.useEffect)(
                () => () => {
                  (y.externalModel.dispose(), m.current.forEach((e) => e()));
                },
                [y],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, ql.jsx)(r.Provider, { value: y, children: l })
            );
          }
          return (
            (o.displayName = e),
            [
              o,
              function () {
                const e = (0, zl.useContext)(r);
                if (!e) throw new Error(`hook useModel must be used within a ${o.displayName}.`);
                return e;
              },
              { Context: r },
            ]
          );
        }));
  }),
  xu = l(() => {
    (Xi(), /* @__PURE__ */ c(is(), 1), Ls());
  }),
  Eu = l(() => {
    xu();
  }),
  Ru = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  Cu = l(() => {
    ((au = un()),
      (iu = Ru()),
      Kn(),
      (lu = {
        model: (e, t) => (0, iu.computedFn)(e, { equals: $t, ...t }),
        primitive: iu.computedFn,
        shallow: (e, t) => (0, iu.computedFn)(e, { equals: au.comparer.shallow, ...t }),
        structural: (e, t) => (0, iu.computedFn)(e, { equals: au.comparer.structural, ...t }),
      }));
  }),
  Tu = l(() => {
    ((uu = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (cu = (e) => (t) => {
        e.forEach((e) => uu(e, t));
      }));
  }),
  ku = l(() => {
    ((du = /* @__PURE__ */ c(is(), 1)),
      Kn(),
      Tu(),
      (pu = Ls()),
      (0, du.forwardRef)(function (e, t) {
        const n = (0, du.useRef)(null);
        return (
          (0, du.useEffect)(() => {
            const e = n.current;
            if (null !== e)
              return ze.onHitTest((t) => {
                const n = e.getBoundingClientRect();
                return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, pu.jsx)("div", { ...e, ref: cu([t, n]) })
        );
      }));
  }),
  Pu = l(() => {
    ((mu = /* @__PURE__ */ c(is(), 1)),
      (fu = Ls()),
      (hu = class {
        items = [];
        add(e) {
          return (this.items.push([e, {}]), this);
        }
        addWithProps(e, t) {
          return (this.items.push([e, t]), this);
        }
        render(e) {
          /* @__PURE__ */ /* @__PURE__ */
          return (0, fu.jsx)(fu.Fragment, {
            children: this.items.reduceRight(
              (e, [t, n], s) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, mu.createElement)(t, { ...n, key: s }, e),
              e,
            ),
          });
        }
      }));
  }),
  Su = l(() => {
    (wu(), nu(), Eu(), Cu(), ku(), zs(), Tu(), Pu());
  });
function Iu(e) {
  return {
    lang: e?.lang ?? gu?.lang,
    message: e?.message,
    abortEarly: e?.abortEarly ?? gu?.abortEarly,
    abortPipeEarly: e?.abortPipeEarly ?? gu?.abortPipeEarly,
  };
}
function Nu(e) {
  return _u?.get(e);
}
function Mu(e) {
  return bu?.get(e);
}
function Au(e, t) {
  return yu?.get(e)?.get(t);
}
function Du(e) {
  const t = typeof e;
  return "string" === t
    ? `"${e}"`
    : "number" === t || "bigint" === t || "boolean" === t
      ? `${e}`
      : "object" === t || "function" === t
        ? ((e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null")
        : t;
}
function ju(e, t, n, s, r) {
  const o = r && "input" in r ? r.input : n.value,
    a = r?.expected ?? e.expects ?? null,
    i = r?.received ?? /* @__PURE__ */ Du(o),
    l = {
      kind: e.kind,
      type: e.type,
      input: o,
      expected: a,
      received: i,
      message: `Invalid ${t}: ${a ? `Expected ${a} but r` : "R"}eceived ${i}`,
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
      /* @__PURE__ */ Au(e.reference, l.lang) ??
      (u ? /* @__PURE__ */ Mu(l.lang) : null) ??
      s.message ??
      /* @__PURE__ */ Nu(l.lang);
  (void 0 !== c && (l.message = "function" == typeof c ? c(l) : c),
    u && (n.typed = !1),
    n.issues ? n.issues.push(l) : (n.issues = [l]));
}
function Ou(e) {
  return {
    version: 1,
    vendor: "valibot",
    validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ Iu()),
  };
}
function Bu(e, t) {
  const n = [...new Set(e)];
  return n.length > 1 ? `(${n.join(` ${t} `)})` : (n[0] ?? "never");
}
function $u(e, t, n) {
  return "function" == typeof e.fallback ? e.fallback(t, n) : e.fallback;
}
function Fu(e, t, n) {
  return "function" == typeof e.default ? e.default(t, n) : e.default;
}
function Lu(e, t) {
  return {
    kind: "schema",
    type: "array",
    reference: Lu,
    expects: "Array",
    async: !1,
    item: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      const n = e.value;
      if (Array.isArray(n)) {
        ((e.typed = !0), (e.value = []));
        for (let s = 0; s < n.length; s++) {
          const r = n[s],
            o = this.item["~run"]({ value: r }, t);
          if (o.issues) {
            const a = { type: "array", origin: "value", input: n, key: s, value: r };
            for (const t of o.issues)
              (t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
            if ((e.issues || (e.issues = o.issues), t.abortEarly)) {
              e.typed = !1;
              break;
            }
          }
          (o.typed || (e.typed = !1), e.value.push(o.value));
        }
      } else ju(this, "type", e, t);
      return e;
    },
  };
}
function Uu(e) {
  return {
    kind: "schema",
    type: "boolean",
    reference: Uu,
    expects: "boolean",
    async: !1,
    message: e,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return ("boolean" == typeof e.value ? (e.typed = !0) : ju(this, "type", e, t), e);
    },
  };
}
function zu(e, t) {
  return {
    kind: "schema",
    type: "custom",
    reference: zu,
    expects: "unknown",
    async: !1,
    check: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return (this.check(e.value) ? (e.typed = !0) : ju(this, "type", e, t), e);
    },
  };
}
function qu(e, t) {
  const n = [];
  for (const s in e)
    ("" + +s === s && "string" == typeof e[s] && Object.is(e[e[s]], +s)) || n.push(e[s]);
  return {
    kind: "schema",
    type: "enum",
    reference: qu,
    expects: /* @__PURE__ */ Bu(n.map(Du), "|"),
    async: !1,
    enum: e,
    options: n,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return (this.options.includes(e.value) ? (e.typed = !0) : ju(this, "type", e, t), e);
    },
  };
}
function Vu(e) {
  return {
    kind: "schema",
    type: "lazy",
    reference: Vu,
    expects: "unknown",
    async: !1,
    getter: e,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return this.getter(e.value)["~run"](e, t);
    },
  };
}
function Gu(e, t) {
  return {
    kind: "schema",
    type: "literal",
    reference: Gu,
    expects: /* @__PURE__ */ Du(e),
    async: !1,
    literal: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return (e.value === this.literal ? (e.typed = !0) : ju(this, "type", e, t), e);
    },
  };
}
function Qu(e) {
  return {
    kind: "schema",
    type: "number",
    reference: Qu,
    expects: "number",
    async: !1,
    message: e,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return (
        "number" != typeof e.value || isNaN(e.value) ? ju(this, "type", e, t) : (e.typed = !0),
        e
      );
    },
  };
}
function Hu(e, t) {
  return {
    kind: "schema",
    type: "object",
    reference: Hu,
    expects: "Object",
    async: !1,
    entries: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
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
            const o = s in n ? n[s] : /* @__PURE__ */ Fu(r),
              a = r["~run"]({ value: o }, t);
            if (a.issues) {
              const r = { type: "object", origin: "value", input: n, key: s, value: o };
              for (const t of a.issues)
                (t.path ? t.path.unshift(r) : (t.path = [r]), e.issues?.push(t));
              if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
                e.typed = !1;
                break;
              }
            }
            (a.typed || (e.typed = !1), (e.value[s] = a.value));
          } else if (void 0 !== r.fallback) e.value[s] = /* @__PURE__ */ $u(r);
          else if (
            "exact_optional" !== r.type &&
            "optional" !== r.type &&
            "nullish" !== r.type &&
            (ju(this, "key", e, t, {
              input: void 0,
              expected: `"${s}"`,
              path: [{ type: "object", origin: "key", input: n, key: s, value: n[s] }],
            }),
            t.abortEarly)
          )
            break;
        }
      } else ju(this, "type", e, t);
      return e;
    },
  };
}
function Wu(e, t) {
  return {
    kind: "schema",
    type: "optional",
    reference: Wu,
    expects: `(${e.expects} | undefined)`,
    async: !1,
    wrapped: e,
    default: t,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return void 0 === e.value &&
        (void 0 !== this.default && (e.value = /* @__PURE__ */ Fu(this, e, t)), void 0 === e.value)
        ? ((e.typed = !0), e)
        : this.wrapped["~run"](e, t);
    },
  };
}
function Yu(e) {
  return {
    kind: "schema",
    type: "string",
    reference: Yu,
    expects: "string",
    async: !1,
    message: e,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      return ("string" == typeof e.value ? (e.typed = !0) : ju(this, "type", e, t), e);
    },
  };
}
function Xu(e) {
  let t;
  if (e) for (const n of e) t ? t.push(...n.issues) : (t = n.issues);
  return t;
}
function Zu(e, t) {
  return {
    kind: "schema",
    type: "union",
    reference: Zu,
    expects: /* @__PURE__ */ Bu(
      e.map((e) => e.expects),
      "|",
    ),
    async: !1,
    options: e,
    message: t,
    get "~standard"() {
      /* @__PURE__ */
      return Ou(this);
    },
    "~run"(e, t) {
      let n, s, r;
      for (const o of this.options) {
        const a = o["~run"]({ value: e.value }, t);
        if (a.typed) {
          if (!a.issues) {
            n = a;
            break;
          }
          s ? s.push(a) : (s = [a]);
        } else r ? r.push(a) : (r = [a]);
      }
      if (n) return n;
      if (s) {
        if (1 === s.length) return s[0];
        (ju(this, "type", e, t, { issues: /* @__PURE__ */ Xu(s) }), (e.typed = !0));
      } else {
        if (1 === r?.length) return r[0];
        ju(this, "type", e, t, { issues: /* @__PURE__ */ Xu(r) });
      }
      return e;
    },
  };
}
var Ku,
  Ju,
  ec = l(() => {
    vu = class extends Error {
      constructor(e) {
        (super(e[0].message), (this.name = "ValiError"), (this.issues = e));
      }
    };
  }),
  tc = l(() => {
    ec();
  });
function nc({ model: e, indexer: t, resolveIcon: n, commonIcon: s, guiDisabled: r }) {
  if ("items" in e)
    return {
      type: "items",
      separate:
        ((o = e.conditionType),
        "or" === o || "and" === o ? o : (console.warn(`Unexpected conditionType: ${o}`), "none")),
      groups: sn(e.items, (e) =>
        nc({ model: e, indexer: t, resolveIcon: n, commonIcon: s, guiDisabled: r }),
      ),
    };
  var o;
  const a = {
    type: "item",
    index: t.next(),
    condition: {
      icon: n?.(s ?? e.iconKey),
      title: r ? Ju : e.titleData,
      description: e.descrData,
      completed: e.current >= e.total,
      conditionType: e.conditionType,
    },
  };
  return (
    e.total > 0 &&
      (a.condition.progression = { current: e.current, total: e.total, earned: e.earned }),
    a
  );
}
var sc,
  rc,
  oc,
  ac,
  ic,
  lc,
  uc = l(() => {
    (Kn(),
      (Ku = class {
        index = 0;
        next() {
          return this.index++;
        }
      }),
      (Ju = ""));
  }),
  cc = l(() => {
    uc();
  }),
  dc = l(() => {
    (as(),
      tc(),
      (sc = Hu({
        index: Qu(),
        name: Yu(),
        value: Yu(),
        isCompensation: Uu(),
        tooltipId: Yu(),
        tooltipContentId: Yu(),
        label: Yu(),
        probability: Qu(),
        item: Wu(Yu()),
        icon: Wu(Yu()),
        iconBig: Wu(Yu()),
        iconSmall: Wu(Yu()),
      })),
      (rc = Hu({ conditionType: Yu() })),
      (oc = Hu({
        ...rc.entries,
        titleData: Yu(),
        descrData: Yu(),
        iconKey: Yu(),
        current: Qu(),
        total: Qu(),
        earned: Qu(),
        progressType: Yu(),
        sortKey: Yu(),
      })),
      (ac = Hu({ ...rc.entries, items: Lu(Zu([oc, Vu(() => ac)])) })),
      (ic = Hu({
        id: Yu(),
        groupId: Yu(),
        type: Qu(),
        title: Yu(),
        description: Yu(),
        decoration: Qu(),
        status: qu(es),
      })),
      (lc = Hu({
        ...ic.entries,
        bonuses: Lu(sc),
        preBattleCondition: ac,
        bonusCondition: ac,
        postBattleCondition: ac,
      })));
  });
var pc,
  mc,
  fc,
  hc,
  gc,
  _c,
  bc,
  yc,
  vc,
  wc,
  xc = l(() => {}),
  Ec = l(() => {
    ((pc = /* @__PURE__ */ c(is())),
      xc(),
      tc(),
      (mc = Hu({
        animated: Wu(Uu()),
        completed: Wu(Uu()),
        component: zu((e) =>
          (function (e) {
            return (
              ("function" == typeof e && !e.prototype?.isReactComponent) ||
              (function (e) {
                return "object" == typeof e && null !== e && "symbol" == typeof e.$$typeof;
              })(e)
            );
          })(e),
        ),
        categoryOrder: Qu(),
        notifications: Wu(Lu(Hu({ id: Yu(), item: zu((e) => (0, pc.isValidElement)(e)) }))),
      })),
      (fc = Hu({ status: Gu("loaded"), result: mc })),
      (hc = Hu({ status: Gu("loading") })),
      Zu([fc, hc]));
  }),
  Rc = l(() => {
    (dc(), Ec());
  });
function Cc(e) {
  return {
    default: { path: _c.readOrEmpty(`userMissions.missionIcons.c_32.${e}_silver`) },
    large: { path: _c.readOrEmpty(`userMissions.missionIcons.c_80.${e}_silver`) },
  };
}
var Tc,
  kc,
  Pc,
  Sc,
  Ic = l(() => {
    (ne(),
      as(),
      Su(),
      tc(),
      Kn(),
      cc(),
      Rc(),
      (gc = t.resolve("aliases")),
      (_c = t.resolve("images")),
      (bc = gc.read((e) => e.battle_results.progression.CommonQuests("resId"))),
      (yc = Hu({
        ...lc.entries,
        icon: Yu(),
        guiDisabled: Uu(),
        hidden: Uu(),
        available: Uu(),
        currentCompletionCount: Qu(),
        maxCompletionCount: Qu(),
        defaultMaxCompletionCount: Qu(),
        navigationEnabled: Uu(),
      })),
      ([vc, wc] = Gl("CommonQuestsProgressModelProvider")(
        ({ observableModel: e }) => {
          const t = { quests: e.arrayClone("commonQuests") };
          return {
            quests: lu.structural(() =>
              sn(t.quests.get(), (e) => {
                const t = (function (e, t, n) {
                    const s = e["~run"]({ value: t }, /* @__PURE__ */ Iu(n));
                    if (s.issues) throw new vu(s.issues);
                    return s.value;
                  })(yc, e),
                  n = new Ku();
                return {
                  id: t.id,
                  title: t.title,
                  completed: t.status === es.Done,
                  navigationEnabled: t.navigationEnabled,
                  guiDisabledDescription: t.guiDisabled ? t.description || "" : void 0,
                  type: t.type,
                  bonuses: t.bonuses,
                  groups: {
                    type: "items",
                    separate: "union",
                    groups: on([
                      t.postBattleCondition.items.length > 0 &&
                        nc({
                          indexer: n,
                          resolveIcon: Cc,
                          model: t.postBattleCondition,
                          guiDisabled: t.guiDisabled,
                        }),
                      t.bonusCondition.items.length > 0 &&
                        nc({
                          indexer: n,
                          resolveIcon: Cc,
                          model: t.bonusCondition,
                          guiDisabled: t.guiDisabled,
                        }),
                    ]),
                  },
                  ...(t.maxCompletionCount > 1 && {
                    progress: {
                      withLabel: !0,
                      withoutLimit: t.defaultMaxCompletionCount === t.maxCompletionCount,
                      current: t.currentCompletionCount,
                      total: t.maxCompletionCount,
                    },
                  }),
                };
              }).sort((e, t) => Number(t.completed) - Number(e.completed)),
            ),
          };
        },
        ({ externalModel: e }) => ({
          navigate: e.createCallback((e, t) => ({ questId: e, eventType: t }), "onNavigate"),
        }),
      )));
  }),
  Nc = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  }),
  Mc = /* @__PURE__ */ u((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  });
function Ac(e) {
  const n = e;
  return (0, Tc.forwardRef)(function (e, s) {
    const r = e,
      o = (0, kc.useAdaptive)(r, r.adaptive),
      { path: a, ...i } = o,
      l = o.images ?? t.resolve("images"),
      u = { ...i, ref: s };
    {
      const e = a ? l.readOr(a, Sc, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Pc.jsx)(n, { ...u, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Pc.jsx)(n, { ...u, unknown: !0 });
    }
  });
}
var Dc,
  jc,
  Oc,
  Bc,
  $c,
  Fc,
  Lc,
  Uc,
  zc,
  qc,
  Vc,
  Gc,
  Qc,
  Hc = l(() => {
    (ne(), (Tc = /* @__PURE__ */ c(is(), 1)), (kc = Mc()), (Pc = Ls()), (Sc = () => {}));
  }),
  Wc = l(() => {
    ((Dc = /* @__PURE__ */ c(is(), 1)),
      Hc(),
      (jc = Ls()),
      (Oc = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, Dc.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: n,
            fit: s,
            position: r,
            width: o,
            src: a,
            height: i,
            unselectable: l,
            unknownStyle: u = Oc,
            ...c
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, jc.jsx)("div", {
            ...c,
            ref: t,
            style: { width: e.width, height: e.height, ...u, ...e.style },
          });
        }
        const {
          repeat: n,
          fit: s,
          position: r,
          width: o,
          height: a,
          unknownStyle: i,
          unselectable: l,
          ...u
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, jc.jsx)("div", {
          ...u,
          ref: t,
          style: {
            backgroundImage: `url(${e.src})`,
            backgroundRepeat: n ?? "no-repeat",
            backgroundSize: s ?? "contain",
            backgroundPosition: r ?? "center center",
            width: "number" == typeof o ? `${o}rem` : o,
            height: "number" == typeof a ? `${a}rem` : a,
            ...u.style,
          },
        });
      }),
      (Bc = Ac(
        (0, Dc.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: n,
              fit: s,
              position: r,
              width: o,
              src: a,
              height: i,
              unselectable: l,
              unknown: u,
              unknownStyle: c = Oc,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, jc.jsx)("div", {
              ...d,
              ref: t,
              style: { width: e.width, height: e.height, ...c, ...e.style },
            });
          }
          const {
            repeat: n,
            fit: s,
            position: r,
            width: o,
            height: a,
            unknownStyle: i,
            unknown: l,
            unselectable: u,
            ...c
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, jc.jsx)("div", {
            ...c,
            ref: t,
            style: {
              backgroundImage: `url(${e.src})`,
              backgroundRepeat: n ?? "no-repeat",
              backgroundSize: s ?? "contain",
              backgroundPosition: r ?? "center center",
              width: "number" == typeof o ? `${o}rem` : o,
              height: "number" == typeof a ? `${a}rem` : a,
              ...c.style,
            },
          });
        }),
      )),
      Ac(
        (0, Dc.forwardRef)(function (e, t) {
          const {
            width: n,
            height: s,
            src: r,
            unselectable: o,
            unknown: a,
            unknownStyle: i = Oc,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, jc.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, jc.jsx)("img", {
                ...l,
                ref: t,
                src: r,
                width: n,
                height: s,
              });
        }),
      ));
  }),
  Yc = l(() => {
    $c = { base: "TruncateText_dcb41d92" };
  }),
  Xc = l(() => {
    ((Fc = /* @__PURE__ */ c(is(), 1)),
      Kn(),
      Tu(),
      nu(),
      Yc(),
      (Lc = Ls()),
      (Uc = (0, Fc.forwardRef)(function (
        {
          text: e,
          tooltipParams: t,
          className: n,
          onMouseEnter: s,
          onMouseLeave: r,
          onClick: o,
          ...a
        },
        i,
      ) {
        const l = wl({ header: t?.header, body: t?.body || e }),
          u = (0, Fc.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, Lc.jsx)("div", {
          ...a,
          ref: cu([i, u]),
          className: oe($c.base, n),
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
            (o?.(e), l.onClick());
          },
          children: e,
        });
      })));
  }),
  Zc = l(() => {
    Xc();
  }),
  Kc = l(() => {
    (ie(),
      (zc = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (qc = oe),
      (Vc = (e, t) => (n) => {
        var s;
        if (null == (null == t ? void 0 : t.variants))
          return qc(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
        const { variants: r, defaultVariants: o } = t,
          a = Object.keys(r).map((e) => {
            const t = null == n ? void 0 : n[e],
              s = null == o ? void 0 : o[e];
            if (null === t) return null;
            const a = zc(t) || zc(s);
            return r[e][a];
          }),
          i =
            n &&
            Object.entries(n).reduce((e, t) => {
              let [n, s] = t;
              return (void 0 === s || (e[n] = s), e);
            }, {});
        return qc(
          e,
          a,
          null == t || null === (s = t.compoundVariants) || void 0 === s
            ? void 0
            : s.reduce((e, t) => {
                let { class: n, className: s, ...r } = t;
                return Object.entries(r).every((e) => {
                  let [t, n] = e;
                  return Array.isArray(n) ? n.includes({ ...o, ...i }[t]) : { ...o, ...i }[t] === n;
                })
                  ? [...e, n, s]
                  : e;
              }, []),
          null == n ? void 0 : n.class,
          null == n ? void 0 : n.className,
        );
      }));
  });
function Jc(e, t, n) {
  const s = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    r = s ? Object.keys(s) : [];
  if ("object" == typeof t) {
    const n = t,
      s = Vc(n.className, n.cva),
      o = n.element,
      a = (0, Gc.forwardRef)(function (e, t) {
        return (0, Gc.createElement)(o, {
          ...("function" == typeof o ? e : ed(r, e)),
          ref: t,
          className: s(e),
        });
      });
    return ((a.displayName = e), n.cva && (a.cva = n.cva), a);
  }
  const o = Vc(t, n),
    a = (0, Gc.forwardRef)(function (t, n) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, Qc.jsx)("div", { "data-name": e, ...ed(r, t), ref: n, className: o(t) });
    });
  return ((a.displayName = e), n && (a.cva = n), a);
}
function ed(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const s of e) delete n[s];
  return n;
}
var td,
  nd,
  sd,
  rd,
  od,
  ad,
  id,
  ld,
  ud,
  cd,
  dd,
  pd,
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
  Cd,
  Td,
  kd,
  Pd,
  Sd,
  Id,
  Nd,
  Md,
  Ad = l(() => {
    (Kc(), (Gc = /* @__PURE__ */ c(is(), 1)), (Qc = Ls()));
  }),
  Dd = l(() => {
    ((td = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (nd = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  jd = l(() => {
    sd = { base: "HeadlessButton_df8536fc" };
  }),
  Od = l(() => {
    ((rd = /* @__PURE__ */ c(is())),
      Ad(),
      Hl(),
      jd(),
      (od = Ls()),
      (ad = Jc("Button", { element: "button", className: sd.base })),
      (id = (0, rd.forwardRef)(function (
        {
          children: e,
          onClick: t,
          onMouseEnter: n,
          soundTarget: s,
          disabled: r = !1,
          silent: o = !1,
          ...a
        },
        i,
      ) {
        const l = Ml(); /* @__PURE__ */ /* @__PURE__ */
        return (0, od.jsx)(ad, {
          ...a,
          ref: i,
          onMouseEnter: function (e) {
            (r || o || l.play("mouse-enter", { target: s || "Button", original: e }), n?.(e));
          },
          onClick: function (e) {
            r || (o || l.play("click", { target: s || "Button", original: e }), t?.(e));
          },
          children: e,
        });
      })));
  }),
  Bd = l(() => {
    ld = {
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
  $d = l(() => {
    ((ud = /* @__PURE__ */ c(is())),
      Kn(),
      Dd(),
      Od(),
      Bd(),
      (cd = Ls()),
      (dd = (0, ud.forwardRef)(function (
        {
          children: e,
          size: t = nd.large,
          theme: n = td.primary,
          disabled: s = !1,
          silent: r = !1,
          autoAlignContent: o = !0,
          classNames: a,
          className: i,
          ...l
        },
        u,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, cd.jsxs)(id, {
          ...l,
          ref: u,
          silent: r,
          disabled: s,
          className: oe(
            ld.base,
            ld[`base__size-${t}`],
            ld[`base__theme-${n}`],
            s ? ld.base__disabled : ld.base__enabled,
            i,
            a?.base,
          ),
          onClick: function (e) {
            s || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, cd.jsx)("div", { className: oe(ld.background, a?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, cd.jsx)("div", { className: oe(ld.border, a?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, cd.jsx)("div", { className: oe(ld.overlay, a?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, cd.jsx)("div", {
              className: oe(ld.content, o && ld.content__fontAligned, a?.content),
              children: e,
            }),
          ],
        });
      })),
      (dd.themes = td),
      (dd.sizes = nd));
  }),
  Fd = l(() => {
    $d();
  }),
  Ld = l(() => {
    pd = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  Ud = l(() => {
    ((md = /* @__PURE__ */ c(is())),
      Su(),
      Wc(),
      Fd(),
      Kn(),
      Ld(),
      (fd = Ls()),
      (hd = (0, md.forwardRef)(function (
        { className: e, theme: t = dd.themes.secondary, tooltipParams: n, ...s },
        r,
      ) {
        const o = wl({
          alert: n?.alert,
          header: n?.header,
          body: n?.body,
          note: n?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, fd.jsx)(dd, {
          ...s,
          ref: r,
          onClick: (e) => {
            (s.onClick(e), n && o.onClick());
          },
          onMouseEnter: (e) => {
            (s.onMouseEnter?.(e), n && o.onMouseEnter(e));
          },
          onMouseLeave: (e) => {
            (s.onMouseLeave?.(e), n && o.onMouseLeave());
          },
          autoAlignContent: !1,
          theme: t,
          className: oe(pd.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, fd.jsx)(Bc, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: pd.icon,
          }),
        });
      })));
  }),
  zd = l(() => {
    gd = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  qd = l(() => {
    ((_d = /* @__PURE__ */ c(is())),
      Ad(),
      Kn(),
      zd(),
      (bd = Ls()),
      (yd = Jc("CardHeader", gd.base)),
      (vd = (0, _d.forwardRef)(function ({ classNames: e, className: t, ...n }, s) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, bd.jsxs)(yd, {
          ...n,
          className: oe(e?.base, t),
          ref: s,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, bd.jsx)("div", { className: oe(gd.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, bd.jsx)("div", { className: oe(gd.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, bd.jsx)("div", { className: oe(gd.border, e?.border) }),
            n.children,
          ],
        });
      })));
  }),
  Vd = l(() => {
    wd = { base: "Title_e5ecf295" };
  }),
  Gd = l(() => {
    ((xd = /* @__PURE__ */ c(is())),
      Ad(),
      Vd(),
      (Ed = Ls()),
      (Rd = Jc("CardTitle", wd.base)),
      (Cd = (0, xd.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Ed.jsx)(Rd, { ...e, ref: t, children: e.children });
      })));
  }),
  Qd = l(() => {
    Td = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  Hd = l(() => {
    ((kd = /* @__PURE__ */ c(is())),
      Ad(),
      Ud(),
      qd(),
      Gd(),
      Qd(),
      (Pd = Ls()),
      (Sd = Jc("Card", Td.base)),
      (Id = Jc("CardContent", Td.content)),
      ((Nd = (0, kd.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Pd.jsx)(Sd, { ...e, ref: t, children: e.children });
      })).Header = vd),
      (Nd.Content = Id),
      (Nd.Action = hd),
      (Nd.Title = Cd));
  });
function Wd(e, t) {
  const n = [],
    s = [];
  let r = "",
    o = !1,
    a = "",
    i = 0;
  for (let l = 0; l < e.length; l++) {
    const u = e[l];
    if (u === t.start[0] && e.slice(l, l + t.start.length) === t.start)
      (r &&
        (s.length > 0
          ? s[s.length - 1].node.children.push({ type: Md.Text, value: r })
          : n.push({ type: Md.Text, value: r }),
        (r = "")),
        (o = !0),
        (l += t.start.length - 1));
    else if (u === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
      ((o = !1), (l += t.end.length - 1));
      const e = a.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          r = { type: Md.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
        (s.length > 0 ? s[s.length - 1].node.children.push(r) : n.push(r),
          s.push({ node: r, startIndex: n.length }));
      } else if ("/" === e) s.length > 0 && s.pop();
      else {
        const t = { type: Md.Var, instanceId: ++i, name: e };
        s.length > 0 ? s[s.length - 1].node.children.push(t) : n.push(t);
      }
      a = "";
    } else o ? (a += u) : (r += u);
  }
  return (
    r &&
      (s.length
        ? s[s.length - 1].node.children.push({ type: Md.Text, value: r })
        : n.push({ type: Md.Text, value: r })),
    n
  );
}
var Yd,
  Xd,
  Zd,
  Kd,
  Jd,
  ep,
  tp,
  np,
  sp = l(() => {
    Md = { Text: 1, Tag: 2, Var: 3 };
  }),
  rp = l(() => {
    Yd = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function op() {
  return ++Jd;
}
function ap(e) {
  const n = t.resolve("langCode");
  return (function (e, t, n) {
    return Cn.has(t)
      ? e.map(n)
      : e.map((e, t, s) => (t === s.length - 1 ? n(e, t, s) : n(`${e} `, t, s)));
  })(
    (function (e, t) {
      return (Rn[t] ?? Wn)(e);
    })(e, n),
    n,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function ip(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const s = e[n],
            r = e[n + 1];
          if ("string" != typeof r || !ep.test(r)) {
            t.push(ip(s));
            continue;
          }
          const o = ap(r.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsxs)(
              Xd.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsxs)("span", {
                    className: Yd.nowrap,
                    children: [ip(s), r[0]],
                  }),
                  o,
                ],
              },
              op(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)(Xd.Fragment, { children: ap(e) }, op())
      : e;
}
function lp(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Zd.jsx)(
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
    op(),
  );
}
function up(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Zd.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    op(),
  );
}
function cp(e, t) {
  const n = op();
  return Kd.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        n,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        n,
      );
}
function dp(e, t, n, s) {
  const r = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...r] = n.slice(1, -1).split(" ");
        return t ? dp(e, t, r, s) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    o = s[t];
  return o ? o(e, ...r) : (console.error(`Function ${t} is not registered`), e);
}
function pp(e, t, n) {
  return e.reduce((e, t) => {
    const [s, ...r] = (function (e) {
      const t = [];
      let n = "",
        s = !1,
        r = !1,
        o = "";
      for (let a = 0; a < e.length; a++) {
        const i = e[a];
        ("'" !== i && '"' !== i) || r || s
          ? i === o && r
            ? ((r = !1), (n += i))
            : "(" !== i || r
              ? ")" === i && s && !r
                ? ((s = !1), (n += i))
                : " " !== i || s || r
                  ? (n += i)
                  : n && (t.push(n), (n = ""))
              : ((s = !0), (n += i))
          : ((r = !0), (o = i), (n += i));
      }
      return (n && t.push(n), t);
    })(t.trim());
    return s ? dp(e, s, r, n) : e;
  }, t);
}
function mp(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function fp(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let s = n + 1;
      for (; s < e.length && !mp(e[s]);) s++;
      const r = e.slice(n + 1, s),
        o = t[r];
      if (o) return fp(e.replace(`$${r}`, String(o)), t);
    }
  return e;
}
function hp(e, t) {
  const n = [];
  for (let s = 0; s < e.length; s++) n[s] = fp(e[s], t);
  return n;
}
function gp(e, t, n = {}, s = !0) {
  s && (Jd = 0);
  const r = [];
  function o(e) {
    if (np.includes(typeof e)) {
      const t = r.at(-1);
      if ("string" == typeof t) return void (r[r.length - 1] = t + e);
    }
    r.push(e);
  }
  for (const a of e)
    if (a.type === Md.Text) o(a.value);
    else if (a.type === Md.Var)
      null === n[a.name] || np.includes(typeof n[a.name])
        ? o(n[a.name] ?? `{{${a.name}}}`)
        : r.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)(
              Xd.Fragment,
              { children: n[a.name] },
              `var-${a.name}-${a.instanceId}`,
            ),
          );
    else if (a.type === Md.Tag) {
      const e = gp(a.children, t, n, !1),
        s = pp(hp(a.attrs, n), e, t);
      r.push(s);
    }
  return r;
}
var _p = l(() => {
  (ne(),
    (Xd = /* @__PURE__ */ c(is(), 1)),
    Kn(),
    sp(),
    rp(),
    (Zd = Ls()),
    (Kd = new Set(Yd.COLORS?.split(", ") ?? [])),
    (Jd = 0),
    (ep =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (tp = {
      class: up,
      colorLegacy: cp,
      bold: (e) => ["fontWeight", "bold"],
      split: ip,
      style: lp,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (np = ["number", "string", "undefined"]));
});
function bp(e) {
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
function yp(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function vp(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function wp(e) {
  return (function (e, t, n, s, r, o, a, i, l) {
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
        return o(r(s(n(t(e)))));
      case 7:
        return a(o(r(s(n(t(e))))));
      case 8:
        return i(a(o(r(s(n(t(e)))))));
      case 9:
        return l(i(a(o(r(s(n(t(e))))))));
      default: {
        let e = arguments[0];
        for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
        return e;
      }
    }
  })(e, vp, bp, yp);
}
var xp,
  Ep,
  Rp,
  Cp,
  Tp = l(() => {
    Kn();
  });
function kp({ path: e, ...n }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Ep.jsx)(Cp, { text: t.resolve("strings").readOrEmpty(e), ...n });
}
var Pp,
  Sp,
  Ip,
  Np,
  Mp,
  Ap,
  Dp = l(() => {
    (ne(),
      (xp = /* @__PURE__ */ c(is(), 1)),
      Kn(),
      sp(),
      _p(),
      Tp(),
      rp(),
      (Ep = Ls()),
      (Rp = { start: "{{", end: "}}" }),
      (Cp = (0, xp.memo)(function (e) {
        const {
            brackets: t = Rp,
            text: n,
            params: s,
            upgradeLegacy: r,
            fullSize: o,
            inline: a,
            formatters: i,
            split: l,
            ...u
          } = e,
          c = (0, xp.useMemo)(
            () => (e.upgradeLegacy ? wp(e.text) : e.text),
            [e.text, e.upgradeLegacy],
          ),
          d = (0, xp.useMemo)(
            () => (e.formatters ? { ...tp, ...e.formatters } : tp),
            [e.formatters],
          ),
          p = (0, xp.useMemo)(() => Wd(l ? `{{@ split}}${c}{{/}}` : c, t), [t, c, l]),
          m = (0, xp.useMemo)(() => gp(p, d, e.params), [p, d, e.params]),
          f = oe(Yd.base, o && Yd.base__fullSize, u.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, Ep.jsx)("p", {
              ...u,
              className: f,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: m,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, Ep.jsx)("span", {
              ...u,
              className: f,
              children: m,
            });
      })));
  }),
  jp = l(() => {
    Pp = { base: "AnimatedValue_d9f4b2f0", animatedValue: "AnimatedValue_animatedValue_4c490d83" };
  });
function Op(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Bp({ value: e, transition: t, children: n, className: s, classNames: r }) {
  const o = (0, Sp.useMemo)(Jn, []),
    a = Ci(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: Ap,
        config: { easing: Np, duration: Mp },
        onStart: () => {
          const { enterElements: e, leftElements: t } = Op(o);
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
        config: { easing: Np, duration: Mp },
        onStart: () => {
          let e = 0;
          const { enterElements: t, leftElements: n } = Op(o);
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
  return (0, Ip.jsx)("div", {
    className: oe(Pp.base, s),
    children: a((t, s) => {
      const a =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, Ip.jsx)(qi.div, {
        className: oe(
          Pp.animatedValue,
          `js-animated-value-${o}-${e === s ? "enter" : "leave"}`,
          r?.animatedValue,
        ),
        style: { ...t, position: a ? "absolute" : "relative" },
        children: n(s),
      });
    }),
  });
}
var $p,
  Fp,
  Lp,
  Up,
  zp = l(() => {
    (Xi(),
      (Sp = /* @__PURE__ */ c(is())),
      Kn(),
      os(),
      jp(),
      (Ip = Ls()),
      (Np = ae.cubicBezier(0.33, 0, 0.25, 1)),
      (Mp = 330),
      (Ap = 330));
  }),
  qp = l(() => {
    $p = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function Vp({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function Gp({ current: e, total: t, withLabel: n, withoutLimit: s, className: r, classNames: o }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Lp.jsx)(kp, {
    path: Vp({ withLabel: n, withoutLimit: s }),
    className: oe($p.base, r),
    params: {
      completed: Up.formatNumber("integral", e),
      total: Up.formatNumber("integral", t),
      totalClass: oe($p.total, o?.total),
      labelClass: n && oe($p.label, o?.label),
    },
  });
}
function Qp({
  current: e,
  total: t,
  withLabel: n,
  className: s,
  classNames: r,
  transitionCurrent: o,
  transitionTotal: a,
}) {
  const i = Ml(),
    l = (0, Fp.useRef)({ transitionCurrent: o, transitionTotal: a });
  return (
    (0, Fp.useEffect)(() => {
      l.current = { transitionCurrent: o, transitionTotal: a };
    }, [o, a]),
    /* @__PURE__ */ /* @__PURE__ */ (0, Lp.jsx)(kp, {
      path: "battle_results.progression.completedPointsFrom." + (n ? "withLabel" : "withoutLabel"),
      className: oe($p.base, s),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, Lp.jsx)(Bp, {
          className: r?.currentTransitionWrapper,
          value: Up.formatNumber("integral", e),
          transition: {
            ...o,
            enter: {
              ...o.enter,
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
        total: /* @__PURE__ */ /* @__PURE__ */ (0, Lp.jsx)(Bp, {
          className: r?.totalTransitionWrapper,
          value: Up.formatNumber("integral", t),
          transition: {
            ...a,
            enter: {
              ...a?.enter,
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
        totalClass: oe($p.total, r?.total),
        labelClass: n && oe($p.label, r?.label),
        dividerClass: $p.divider,
      },
    })
  );
}
var Hp,
  Wp,
  Yp = l(() => {
    (ne(),
      (Fp = /* @__PURE__ */ c(is())),
      Dp(),
      Hl(),
      Kn(),
      zp(),
      qp(),
      (Lp = Ls()),
      (Up = t.resolve("intl")));
  }),
  Xp = l(() => {
    Hp = {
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
function Zp({
  title: e,
  titleImageProps: t,
  disabled: n,
  actionTooltipParams: s,
  onHeaderClick: r,
  onButtonAction: o,
  children: a,
  progressionCountProps: i,
  className: l,
  classNames: u,
  ...c
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Wp.jsxs)(Nd, {
    className: oe(Hp.card, n && Hp.card__disabled, l),
    ...c,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, Wp.jsxs)(Nd.Header, {
        onClick: r,
        className: oe(Hp.cardHeader, u?.header?.base),
        classNames: {
          ...u?.header,
          background: oe(Hp.cardHeaderBackground, u?.header?.background),
          border: oe(Hp.cardHeaderBorder, u?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsxs)("div", {
            className: oe(Hp.head, u?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsxs)("div", {
                className: Hp.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)(Bc, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)(Nd.Title, {
                    className: oe(Hp.title, u?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)(Uc, { text: e }),
                  }),
                ],
              }),
              void 0 !== o &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)(Nd.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), o(e));
                  },
                  className: oe(Hp.action, u?.action),
                  tooltipParams: s,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)("div", {
            className: oe(Hp.tail, u?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)(Gp, { ...i }),
          }),
        ],
      }),
      void 0 !== a &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)(Nd.Content, {
          className: oe(Hp.content, u?.content),
          children: a,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, Wp.jsx)("div", { className: Hp.divider }),
    ],
  });
}
var Kp,
  Jp = l(() => {
    (Wc(), Zc(), Kn(), Hd(), Yp(), Xp(), (Wp = Ls()));
  });
function em(e) {
  return (
    !(null != e && !["string", "number", "boolean"].includes(typeof e)) ||
    (!(0, Kp.isValidElement)(e) && !!Array.isArray(e) && e.every(em))
  );
}
var tm,
  nm,
  sm,
  rm,
  om = l(() => {
    Kp = /* @__PURE__ */ c(is(), 1);
  }),
  am = l(() => {
    tm = { base: "MultilineOverflow_ec9f8e47", content: "MultilineOverflow_content_b539970d" };
  });
function im(e) {
  return e instanceof HTMLElement
    ? e.cloneNode(!0)
    : e.nodeType === Node.TEXT_NODE
      ? document.createTextNode(e.nodeValue ?? "")
      : void 0;
}
var lm,
  um,
  cm,
  dm,
  pm,
  mm = l(() => {
    (ne(),
      (nm = /* @__PURE__ */ c(is(), 1)),
      Kn(),
      Tu(),
      nu(),
      Dp(),
      om(),
      am(),
      (sm = Ls()),
      (rm = (0, nm.forwardRef)(function (
        {
          text: e,
          brackets: n,
          params: s,
          formatters: r,
          upgradeLegacy: o,
          split: a = !0,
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
        const y = (0, nm.useRef)(null),
          v = (0, nm.useRef)(null),
          [w, x] = (0, nm.useState)(!1);
        (0, nm.useEffect)(() => {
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
              (s.className = oe(tm.content, t.children[0].className)),
              (s.innerHTML = ""),
              e instanceof HTMLElement && (s.style.cssText = e.style.cssText));
            const r = e.childNodes.length - 1;
            let o = r;
            for (; o >= 0; o--) {
              const n = e.childNodes[o];
              if (n instanceof HTMLElement && !(n.offsetTop + n.offsetHeight > t.clientHeight))
                break;
            }
            if (o === r) x(!1);
            else {
              x(!0);
              const r = (function (e, t) {
                return { x: t.x - e.x, y: t.y - e.y };
              })(t.getBoundingClientRect(), e.getBoundingClientRect());
              for (
                s.style.visibility = "", s.style.left = `${r.x}px`, s.style.top = `${r.y}px`;
                o >= 0;
                o--
              ) {
                const t = e.childNodes[o];
                if (
                  t instanceof HTMLElement &&
                  !(t.offsetLeft + t.offsetWidth + n.offsetWidth > e.clientWidth)
                )
                  break;
              }
              for (let t = 0; t <= o; t++) {
                const n = e.childNodes[t];
                if (!(n instanceof HTMLElement)) continue;
                const r = im(n);
                r ? s.appendChild(r) : console.warn("Unexpected type of target node", n);
              }
              const a = n.cloneNode(!0);
              (a.removeAttribute("style"), s.appendChild(a), t.appendChild(s));
            }
          }
          const o = new ResizeObserver(r);
          return (
            o.observe(t),
            new Lt()
              .add(zt(window, "resize", r))
              .add(o.disconnect.bind(o))
              .add(s.remove.bind(s)).dispose
          );
        }, [b, e]);
        const E = (function (e) {
            return !e || Object.values(e).every(em);
          })(s),
          R = (function (e, n, s) {
            return vl({
              ...s,
              disabled: "string" != typeof e || s?.disabled,
              contentId: t.resolve("aliases").read((e) => e.common.tooltip.Param("resId")),
              args: (0, sl.useMemo)(
                () => ({ type: e, params: JSON.stringify(n), resId: n.resId }),
                [n, e],
              ),
            });
          })(
            "format_text",
            (0, nm.useMemo)(
              () => ({
                text: e,
                params: E ? s : void 0,
                split: a,
                upgradeLegacy: o,
                brackets: n,
                resId: t.resolve("views").read((e) => e.mono.tooltips.tooltips("resId")),
              }),
              [e, n, a, o, s, E],
            ),
          ),
          C = d ?? R;
        if (
          ((0, nm.useEffect)(() => {
            c || w || C.onMouseLeave();
          }, [w, C, d, c, E]),
          0 === e.length)
        )
          return null; /* @__PURE__ */ /* @__PURE__ */
        return (0, sm.jsxs)("div", {
          ..._,
          onMouseEnter: function (e) {
            (i?.(e), w && !c && C.onMouseEnter(e));
          },
          onClick: function (e) {
            (u?.(e), c || C.onClick());
          },
          onMouseLeave: function (e) {
            (l?.(e), c || C.onMouseLeave());
          },
          ref: cu([b, y]),
          className: oe(tm.base, p, m?.base),
          style: { ...f, ...h },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, sm.jsx)(Cp, {
              text: e,
              brackets: n,
              params: s,
              upgradeLegacy: o,
              split: a,
              formatters: r,
              className: m?.text,
              style: { ...g, visibility: w ? "hidden" : void 0 },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, sm.jsx)("div", {
              ref: v,
              style: { visibility: "hidden", position: "absolute" },
              children: "...",
            }),
          ],
        });
      })));
  });
function fm({
  baseValue: e,
  newValue: t,
  animationType: n = um.simple,
  deltaVisible: s = !1,
  preViewDeltaVisible: r = !1,
  animationConfig: o,
}) {
  return {
    from: { width: e },
    to: { width: t },
    config: o ?? {
      duration: (n === um.simple && s) || (!s && r) ? 0 : 600,
      easing: qr.easeInOutCubic,
    },
  };
}
var hm,
  gm,
  _m = l(() => {
    (Xi(),
      (lm = { duration: 600, easing: qr.easeInOutCubic }),
      (um = { simple: "simple", grow: "grow", growFreeze: "growFreeze" }),
      (cm = { medium: "medium", large: "large" }),
      (dm = { disabled: "disabled", doneInactive: "doneInactive", doneStatic: "doneStatic" }),
      (pm = { growing: "growing", shrinking: "shrinking", done: "done" }));
  });
function bm() {
  const e = (0, hm.useContext)(gm);
  if (!e) throw new Error("ProgressBar must be used within a ProgressBar");
  return e;
}
var ym,
  vm = l(() => {
    ((hm = /* @__PURE__ */ c(is())), (gm = (0, hm.createContext)(void 0)));
  });
function wm(e) {
  const { activeComponents: t } = bm();
  (0, ym.useEffect)(
    () => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    [t, e],
  );
}
var xm,
  Em,
  Rm,
  Cm,
  Tm = l(() => {
    ((ym = /* @__PURE__ */ c(is())), vm());
  }),
  km = l(() => {
    xm = {
      base: "BackgroundPattern_8df99ec8",
      backgroundPattern: "BackgroundPattern_backgroundPattern_d9136c40",
      backgroundPattern__medium: "BackgroundPattern_backgroundPattern__medium_84d64a88",
      backgroundPattern__large: "BackgroundPattern_backgroundPattern__large_3e5537fc",
    };
  });
var Pm = l(() => {
  ((Em = /* @__PURE__ */ c(is())),
    Wc(),
    Kn(),
    _m(),
    vm(),
    Tm(),
    km(),
    (Rm = Ls()),
    (Cm = (0, Em.memo)(function ({ className: e, backgroundPattern: t }) {
      const n = bm();
      return (
        wm("backgroundPattern"),
        /* @__PURE__ */ /* @__PURE__ */ (0, Rm.jsx)("div", {
          className: xm.base,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Rm.jsx)(Bc, {
            className: oe(
              e,
              xm.backgroundPattern,
              0 === n.percentage
                ? xm.backgroundPattern__noProgress
                : xm[`backgroundPattern__${n.size}`],
            ),
            repeat: "repeat",
            position: "left top",
            path:
              t ??
              ((s = n.size),
              (r = n.status),
              r === dm.disabled
                ? `ui.progressbar.bg_pattern_base_disabled_${s}`
                : `ui.progressbar.bg_pattern_base_${s}`),
          }),
        })
      );
      var s, r;
    })));
});
function Sm(e, t) {
  const n = bm(),
    s = Ml();
  return ms((r) => {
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
var Im,
  Nm = l(() => {
    (Su(), Hl(), vm());
  });
function Mm(e = 0) {
  const t = bm(),
    n = t.soundTarget ?? Im,
    s = Ml(),
    r = Sm(e, n),
    o = ms(() => {
      t.status !== dm.doneInactive && t.progressCompleted
        ? s.play("increaseDeltaMax", { target: n })
        : s.play("progressSimple", { target: n });
    });
  return ms(({ step: e } = {}) => {
    if (!t.silent)
      return t.activeComponents.has("delta") ? r(e) : t.activeComponents.has("fill") ? o() : void 0;
  });
}
var Am,
  Dm,
  jm,
  Om,
  Bm,
  $m,
  Fm,
  Lm,
  Um,
  zm,
  qm,
  Vm,
  Gm,
  Qm,
  Hm,
  Wm,
  Ym,
  Xm,
  Zm,
  Km = l(() => {
    (Su(), Hl(), _m(), Nm(), vm(), (Im = "progress-bar"));
  }),
  Jm = l(() => {
    Am = {
      delta: "Delta_eb295acb",
      delta__increase: "Delta_delta__increase_e6e76b0b",
      outside: "Delta_outside_b28c01e5",
      outside__increase: "Delta_outside__increase_91391b24",
      inside: "Delta_inside_b1b3a5c5",
      inside__increase: "Delta_inside__increase_fcd871c4",
    };
  }),
  ef = l(() => {
    (Xi(),
      (Dm = /* @__PURE__ */ c(is())),
      Su(),
      Kn(),
      _m(),
      vm(),
      Tm(),
      Km(),
      Jm(),
      (jm = Ls()),
      (Om = (0, Dm.memo)(function ({
        from: e,
        growAnimationConfig: t,
        shrinkAnimationConfig: n,
        classNames: s,
        className: r,
        steps: o,
        onState: a,
        ref: i,
        ...l
      }) {
        const u = (0, Dm.useRef)(null),
          c = bm(),
          [d, p] = Ri(() => ({ width: 0 })),
          [m, f] = Ri(() => ({ width: 0 })),
          [h, g] = Ri(() => ({ left: 0, width: 0 })),
          [_, ...b] = o,
          [y, v] = (0, Dm.useState)(b),
          [w, x] = (0, Dm.useState)(_ ?? "done"),
          E = (c.value - e) / c.maxValue,
          R = Mm(E);
        (wm("delta"),
          (0, Dm.useEffect)(() => {
            if (0 === E) return;
            const [e, ...t] = o;
            (x(e ?? "done"), v(t));
          }, [p, f, o, E]));
        const C = ms(a ?? Ot);
        (0, Dm.useEffect)(() => C(w), [w, C]);
        const T = ms(() => {
          const [e, ...t] = y;
          void 0 !== e ? (x(e), v(t)) : x("done");
        });
        return (
          (0, Dm.useEffect)(() => {
            const e = u.current;
            if (!e || 0 === E)
              return (f.set({ width: 0 }), p.set({ width: 0 }), x("done"), void v([]));
            const s = 100 * Math.max(0, c.percentage - Math.max(0, E)),
              r = 100 * Math.abs(E);
            return (
              e.classList.toggle(Am.delta__increase, E > 0),
              "growing" === w
                ? (g.set({ left: s, width: r }),
                  f.set({ width: 100 }),
                  void p.start({
                    from: { width: 0 },
                    to: { width: 100 },
                    config: t ?? lm,
                    onRest: T,
                    onStart: () => R({ step: w }),
                  }))
                : "shrinking" === w
                  ? (g.set({ left: s, width: r }),
                    p.set({ width: 100 }),
                    void f.start({
                      from: { width: 100 },
                      to: { width: 0 },
                      config: n ?? lm,
                      onRest: T,
                      onStart: () => R({ step: w }),
                    }))
                  : void 0
            );
          }, [g, c.percentage, E, t, p, T, f, R, n, w]),
          /* @__PURE__ */ /* @__PURE__ */ (0, jm.jsxs)(qi.div, {
            ...l,
            ref: cu([i ?? null, u]),
            className: oe(r, Am.delta),
            style: { left: h.left.to((e) => `${e}%`), width: h.width.to((e) => `${e}%`) },
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, jm.jsxs)(qi.div, {
                ...l,
                style: { width: m.width.to((e) => `${e}%`) },
                className: oe(s?.outside, Am.outside, E > 0 && Am.outside__increase),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, jm.jsx)(qi.div, {
                    style: { width: d.width.to((e) => `${e}%`) },
                    className: oe(s?.inside, Am.inside, E > 0 && Am.inside__increase),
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
  tf = l(() => {
    Bm = {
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
  nf = l(() => {
    (Xi(),
      ($m = /* @__PURE__ */ c(is())),
      Su(),
      Wc(),
      Kn(),
      _m(),
      vm(),
      tf(),
      (Fm = Ls()),
      (Lm = qi(Bc)),
      (Um = (0, $m.memo)(function ({ animationConfig: e, classNames: t }) {
        const n = bm(),
          { activeComponents: s } = bm(),
          r = 100 * n.percentage,
          o = 100 * (n.previous?.percentage ?? 0),
          a = void 0 === n.previous ? r : o,
          i = n.status === dm.doneStatic,
          l = nl(),
          [u, c] = Ri(() => ({ width: a }));
        return (
          (0, $m.useEffect)(() => {
            l.run(() =>
              c.start(
                fm({
                  baseValue: a,
                  newValue: r,
                  animationType: n.animationType,
                  deltaVisible: s.has("delta"),
                  preViewDeltaVisible: s.has("previewDelta"),
                  animationConfig: e,
                }),
              ),
            );
          }, [r, c, a, n.animationType, e, s, l]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Fm.jsxs)(Fm.Fragment, {
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Fm.jsx)(Lm, {
                path: `ui.progressbar.bg_pattern_base_done_${n.size}`,
                className: oe(
                  t?.done,
                  Bm.done,
                  !n.progressCompleted && Bm.done__hidden,
                  n.progressCompleted && (i ? Bm.done__doneStatic : Bm.done__visible),
                ),
                repeat: "repeat",
                position: "left top",
                style: { width: u.width.to((e) => `${e}%`) },
              }),
              !i &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Fm.jsx)(Lm, {
                  path: `ui.progressbar.bg_pattern_base_done_complete_${n.size}`,
                  className: oe(
                    t?.doneComplete,
                    Bm.complete,
                    n.progressCompleted && Bm.complete__visible,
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
  sf = l(() => {
    (Xi(),
      (zm = /* @__PURE__ */ c(is())),
      Su(),
      Wc(),
      Kn(),
      _m(),
      vm(),
      tf(),
      (qm = Ls()),
      (Vm = qi(Bc)),
      (Gm = (0, zm.memo)(function ({ filledPattern: e, animationConfig: t, className: n }) {
        const s = bm(),
          { activeComponents: r } = bm(),
          o = nl(),
          a = 100 * s.percentage,
          i = 100 * (s.previous?.percentage ?? 0),
          l = void 0 === s.previous ? a : i,
          [u, c] = Ri(() => ({ width: l }));
        return (
          (0, zm.useEffect)(() => {
            o.run(() =>
              c.start(
                fm({
                  baseValue: l,
                  newValue: a,
                  animationType: s.animationType,
                  deltaVisible: r.has("delta"),
                  preViewDeltaVisible: r.has("previewDelta"),
                  animationConfig: t,
                }),
              ),
            );
          }, [c, l, s.animationType, r, a, t, o]),
          /* @__PURE__ */ /* @__PURE__ */ (0, qm.jsx)(Vm, {
            path: e || `ui.progressbar.bg_pattern_base_filled_${s.size}`,
            className: oe(
              n,
              Bm.filled,
              s.status && Bm[`filled__${s.status}`],
              s.progressCompleted && Bm.filled__hidden,
            ),
            repeat: "repeat",
            position: "left top",
            style: { width: u.width.to((e) => `${e}%`) },
          })
        );
      })));
  }),
  rf = l(() => {
    (Xi(),
      (Qm = /* @__PURE__ */ c(is())),
      Su(),
      Kn(),
      _m(),
      vm(),
      Tm(),
      Km(),
      nf(),
      sf(),
      tf(),
      (Hm = Ls()),
      (Wm = (0, Qm.memo)(function ({
        filledPattern: e,
        classNames: t,
        className: n,
        animationConfig: s,
        ...r
      }) {
        const o = bm(),
          a = Mm(),
          i = nl(),
          { activeComponents: l } = bm(),
          u = 100 * o.percentage,
          c = 100 * (o.previous?.percentage ?? 0),
          d = void 0 === o.previous ? u : c;
        (wm("fill"),
          (0, Qm.useEffect)(() => {
            "growFreeze" === o.animationType &&
              o.progressCompleted &&
              !o.activeComponents.has("delta") &&
              a();
          }, [o.activeComponents, o.animationType, o.progressCompleted, a]));
        const [p, m] = Ri(() => ({ width: d }));
        return (
          (0, Qm.useEffect)(() => {
            i.run(() =>
              m.start({
                ...fm({
                  baseValue: d,
                  newValue: u,
                  animationType: o.animationType,
                  deltaVisible: l.has("delta"),
                  preViewDeltaVisible: l.has("previewDelta"),
                  animationConfig: s,
                }),
                onStart: () => a(),
              }),
            );
          }, [s, m, d, o.animationType, l, u, a, i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsxs)("div", {
            className: oe(Bm.base, n),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Hm.jsx)(qi.div, {
                className: t?.fill,
                style: { width: p.width.to((e) => `${e}%`) },
              }),
              r.children ??
                /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsxs)(Hm.Fragment, {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsx)(Gm, {
                      filledPattern: e,
                      className: t?.filledPattern,
                      animationConfig: s,
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsx)(Um, {
                      classNames: t,
                      animationConfig: s,
                    }),
                  ],
                }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Hm.jsx)(qi.div, {
                className: oe(
                  t?.edge,
                  Bm.edge,
                  0 === o.percentage && Bm.edge__noProgress,
                  !l.has("previewDelta") && !o.progressCompleted && Bm.edge__visible,
                  o.status && Bm[`edge__${o.status}`],
                ),
                style: { left: p.width.to((e) => `${e}%`) },
              }),
            ],
          })
        );
      })),
      (Wm.Filled = Gm),
      (Wm.Done = Um));
  }),
  of = l(() => {
    Ym = { above: "above", below: "below" };
  }),
  af = l(() => {
    Xm = {
      base: "Indicators_f2e99d31",
      step: "Indicators_step_a78300f3",
      step__above: "Indicators_step__above_a95c746e",
      indicator: "Indicators_indicator_8484a8c7",
      label: "Indicators_label_f8c7ff1e",
    };
  });
function lf({ position: e, value: t, children: n, className: s, classNames: r }) {
  const o = bm(); /* @__PURE__ */ /* @__PURE__ */
  return (0, Zm.jsxs)("div", {
    className: oe(Xm.step, Xm[`step__${e}`], s),
    style: { left: (t / o.maxValue) * 100 + "%" },
    children: [
      e === Ym.below &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Zm.jsx)("div", {
          className: oe(Xm.indicator, r?.indicator),
        }),
      void 0 !== n &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Zm.jsx)("div", {
          className: oe(Xm.label, r?.label),
          children: n,
        }),
      e === Ym.above &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Zm.jsx)("div", {
          className: oe(Xm.indicator, r?.indicator),
        }),
    ],
  });
}
var uf,
  cf,
  df,
  pf,
  mf,
  ff = l(() => {
    (Kn(), vm(), of(), af(), (Zm = Ls()));
  }),
  hf = l(() => {
    (Ad(),
      Kn(),
      vm(),
      Tm(),
      of(),
      ff(),
      af(),
      (uf = Ls()),
      (cf = Jc("Indicators", Xm.base)),
      (df = function (e) {
        const t = bm();
        return (
          wm("stepIndicators"),
          /* @__PURE__ */ /* @__PURE__ */ (0, uf.jsx)(cf, {
            children: xn(e.count, (n) => {
              const s = (n / (e.count - 1)) * 100,
                r = t.value >= s && 0 !== t.value; /* @__PURE__ */ /* @__PURE__ */
              return (0, uf.jsx)(
                lf,
                {
                  position: e.position,
                  value: s,
                  className: oe(e.classNames?.step, r && e.classNames?.completed),
                  classNames: e.classNames?.stepClassNames,
                  children: e.children ? e.children(n, s, r) : void 0,
                },
                n,
              );
            }),
          })
        );
      }),
      (df.Step = lf),
      (df.positions = Ym));
  }),
  gf = l(() => {
    pf = {
      base: "PreviewDelta_86b01c3e",
      negative: "PreviewDelta_negative_1c375892",
      positive: "PreviewDelta_positive_be83fc48",
      negative__visible: "PreviewDelta_negative__visible_19dda1c5",
      positive__visible: "PreviewDelta_positive__visible_19dda1c5",
    };
  });
function _f({ value: e, classNames: t, ref: n, ...s }) {
  const r = bm();
  wm("previewDelta");
  const o = e - r.value,
    a = o < 0 ? "negative" : o > 0 ? "positive" : "neutral";
  if ("neutral" === a) return null;
  const i = Math.abs(o) / r.maxValue,
    l = o < 0 ? i : 0,
    u = 100 * (r.percentage - l),
    c = 100 * i; /* @__PURE__ */ /* @__PURE__ */
  return (0, mf.jsxs)("div", {
    ...s,
    "data-name": "PreviewDelta",
    ref: n,
    className: oe(pf.base, s.className),
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, mf.jsx)("div", {
        style: { left: `${u}%`, width: `${c}%`, ...s.style },
        className: oe(t?.negative, pf.negative, "negative" === a && pf.negative__visible),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, mf.jsx)("div", {
        style: { left: `${u}%`, width: `${c}%`, ...s.style },
        className: oe(t?.positive, pf.positive, "positive" === a && pf.positive__visible),
      }),
    ],
  });
}
var bf,
  yf,
  vf = l(() => {
    (Kn(), vm(), Tm(), gf(), (mf = Ls()));
  });
function wf(e) {
  const [t, n] = (0, bf.useState)(Math.min(e.value, e.maxValue)),
    [s, r] = (0, bf.useState)(e.maxValue),
    o = ns(t),
    a = ns(s),
    i = (0, bf.useRef)(/* @__PURE__ */ new Set()),
    l = ms((t) => n(Math.min(t, e.maxValue))),
    u = ms((e) => i.current.has(e));
  ((0, bf.useLayoutEffect)(() => {
    l(e.value);
  }, [e.value, l]),
    (0, bf.useLayoutEffect)(() => {
      r(e.maxValue);
    }, [e.maxValue]));
  const c = ms((t) => e.onValueChange?.(t));
  (0, bf.useEffect)(() => {
    c(t);
  }, [c, t]);
  const d = ms((t) => e.onMaxValueChange?.(t));
  (0, bf.useEffect)(() => {
    d(s);
  }, [d, s]);
  const p = (0, bf.useMemo)(() => {
    if (void 0 !== o && void 0 !== a) return { value: o, maxValue: a, percentage: o / a };
  }, [o, a]);
  vn(s > 0, "ProgressBar: maxValue must be greater than 0");
  const m = (0, bf.useMemo)(() => {
      const n = t / s === 1 && e.status !== dm.doneInactive;
      return e.animationType === um.growFreeze ? n && e.maxValueAchieved : n;
    }, [s, e.animationType, e.maxValueAchieved, e.status, t]),
    f = (0, bf.useMemo)(
      () => ({
        value: t,
        maxValue: s,
        setValue: l,
        setMaxValue: r,
        animationType: e.animationType ?? um.simple,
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
  return (0, yf.jsx)(gm.Provider, { value: f, children: e.children });
}
var xf,
  Ef,
  Rf,
  Cf,
  Tf,
  kf,
  Pf,
  Sf,
  If,
  Nf,
  Mf,
  Af,
  Df,
  jf,
  Of,
  Bf,
  $f,
  Ff,
  Lf,
  Uf,
  zf,
  qf,
  Vf = l(() => {
    ((bf = /* @__PURE__ */ c(is())), Su(), Kn(), _m(), vm(), (yf = Ls()));
  }),
  Gf = l(() => {
    xf = {
      background: "ProgressBar_background_b4143753",
      base: "ProgressBar_27c2305c",
      base__medium: "ProgressBar_base__medium_97d40af9",
      base__large: "ProgressBar_base__large_56a06125",
      base__disabled: "ProgressBar_base__disabled_c8466b10",
      base__done: "ProgressBar_base__done_dcd0e31a",
      border: "ProgressBar_border_cc9e47f4",
    };
  }),
  Qf = l(() => {
    (Ad(),
      Kn(),
      _m(),
      Pm(),
      ef(),
      rf(),
      hf(),
      vf(),
      Vf(),
      Gf(),
      (Ef = Ls()),
      (Rf = Jc("ProgressBar", xf.base, {
        variants: { size: { medium: xf.base__medium, large: xf.base__large } },
      })),
      (Cf = function ({
        size: e = cm.medium,
        backgroundPattern: t,
        status: n,
        className: s,
        classNames: r,
        ...o
      }) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Ef.jsx)(wf, {
          size: e,
          status: n,
          ...o,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Ef.jsxs)(Rf, {
            size: e,
            className: oe(s, o.value === o.maxValue && n !== dm.doneInactive && xf.base__done),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Ef.jsx)("div", {
                className: oe(xf.border, xf[`border__${e}`], r?.border),
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Ef.jsx)("div", { className: oe(xf.background, r?.background) }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Ef.jsx)(Cm, {
                backgroundPattern: t,
                className: r?.backgroundPattern,
              }),
              o.children,
            ],
          }),
        });
      }),
      (Cf.Fill = Wm),
      (Cf.Delta = Om),
      (Cf.PreviewDelta = _f),
      (Cf.NumberIndicators = df),
      (Cf.sizes = cm),
      (Cf.statuses = dm),
      (Cf.animations = um));
  }),
  Hf = l(() => {
    Tf = { wrapper: "ProgressBar_wrapper_a944db13", base: "ProgressBar_3bfd178a" };
  }),
  Wf = l(() => {
    (Xi(),
      (kf = /* @__PURE__ */ c(is())),
      Qf(),
      _m(),
      Hf(),
      (Pf = Ls()),
      (Sf = [pm.growing, pm.shrinking]),
      (If = (0, kf.memo)(function ({ progressBar: e, fill: t, delta: n, wrapperSpringProps: s }) {
        const r = Ri({ from: { opacity: 1 }, ...s }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Pf.jsx)(Cf, {
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Pf.jsxs)(qi.div, {
            className: Tf.wrapper,
            style: r,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Pf.jsx)(Cf.Fill, { ...t }),
              void 0 !== n &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Pf.jsx)(Cf.Delta, {
                  ...n,
                  steps: n?.steps ?? Sf,
                }),
            ],
          }),
        });
      })));
  }),
  Yf = l(() => {
    Nf = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
    };
  }),
  Xf = l(() => {
    ((Mf = /* @__PURE__ */ c(is())),
      Ad(),
      Kn(),
      zp(),
      Yf(),
      (Af = Ls()),
      (Df = Jc("ProgressStatsLabel", Nf.label)),
      (jf = (0, Mf.forwardRef)(({ className: e, text: t, transitionProps: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Af.jsx)("div", {
          ...s,
          className: oe(Nf.label, e),
          ref: r,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Af.jsx)(Bp, {
            value: t,
            transition: n,
            children: Bt,
          }),
        }),
      )));
  }),
  Zf = l(() => {
    ((Of = /* @__PURE__ */ c(is())),
      Dp(),
      Hl(),
      Kn(),
      zp(),
      Yf(),
      (Bf = Ls()),
      ($f = (0, Of.forwardRef)(({ value: e, className: t, total: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Bf.jsx)("div", {
          ...s,
          ref: r,
          className: oe(Nf.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Bf.jsx)(kp, {
            path: n ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      (Ff = (0, Of.forwardRef)(
        ({ value: e, className: t, total: n, transition: s, target: r, ...o }, a) => {
          const i = Ml(),
            l = (0, Of.useMemo)(
              () => ({
                value: e,
                textPath: n
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, n],
            ),
            u = (0, Of.useRef)(s);
          return (
            (0, Of.useEffect)(() => {
              u.current = s;
            }, [s]),
            /* @__PURE__ */ /* @__PURE__ */ (0, Bf.jsx)("div", {
              ...o,
              ref: a,
              className: oe(Nf.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Bf.jsx)(Bp, {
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
                  /* @__PURE__ */ /* @__PURE__ */ (0, Bf.jsx)(kp, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  Kf = l(() => {
    (Ad(),
      Xf(),
      Zf(),
      ((Lf = Jc("ProgressStats")).Label = Df),
      (Lf.ReceivedValue = $f),
      (Lf.AnimatedReceivedValue = Ff),
      (Lf.AnimatedLabel = jf));
  });
function Jf() {
  const e = (0, Uf.useContext)(zf);
  return (vn(void 0 !== e, "useCondition must be used under conditionContext.Provider"), e);
}
function eh() {
  const e = (0, Uf.useContext)(qf);
  return (vn(void 0 !== e, "useMissionCard must be used under missionCardContext.Provider"), e);
}
var th,
  nh,
  sh,
  rh,
  oh,
  ah,
  ih,
  lh,
  uh = l(() => {
    ((Uf = /* @__PURE__ */ c(is())),
      Kn(),
      (zf = (0, Uf.createContext)(void 0)),
      (qf = (0, Uf.createContext)(void 0)));
  }),
  ch = l(() => {
    th = {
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
function dh({ completed: e, rewardsGlowRef: t, completedMarkRef: n }) {
  const { progression: s } = Jf(),
    { animation: r, immediateAnimation: o } = eh(),
    a = Wa(),
    i = Wa(),
    [[l, u], c] = (0, nh.useState)(() => {
      if (!s) return [0, 0];
      const e = Math.max(0, s.current - s.earned);
      return [e, e];
    });
  ((0, nh.useEffect)(() => {
    (r || o) &&
      s &&
      (function (e) {
        c(([, t]) => [t, e]);
      })(s.current >= s.total ? s.total : s.current);
  }, [r, o, s]),
    (0, nh.useEffect)(() => {
      e && !s && (r || o) && (n?.start(), t?.start());
    }, [s, e, n, t, r, o]),
    (0, nh.useEffect)(() => {
      o && (a.start(), i.start(), e && (n?.start(), t?.start()));
    }, [o, e, a, i, n, t]));
  const d = (0, nh.useMemo)(() => {
    if (void 0 !== s)
      return {
        progress: {
          value: u,
          silent: o,
          animationType: um.grow,
          status: dm.doneStatic,
          maxValue: s.total,
          className: th.progressbar,
          maxValueAchieved: u === s.total,
        },
        delta: o
          ? void 0
          : {
              from: l,
              steps: l === u ? [] : [pm.growing, pm.shrinking],
              growAnimationConfig: { duration: rh, easing: ah },
              shrinkAnimationConfig: { duration: rh, easing: ah },
              onState(t) {
                t === pm.done &&
                  u === s.current &&
                  s.earned > 0 &&
                  (a.start(), i.start(), e && n?.start());
              },
            },
        fill: { animationConfig: { duration: o ? 0 : rh, easing: ah } },
      };
  }, [o, l, u, s, e, a, i, n]);
  return s
    ? (vn.log(
        s.total >= s.current && s.current >= 0,
        `Unexpected progression values: current(${s.current}), total(${s.total})`,
      ),
      /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsxs)("div", {
        className: th.progression,
        children: [
          void 0 !== d &&
            /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)(If, {
              progressBar: d.progress,
              delta: d.delta,
              fill: d.fill,
            }),
          /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsxs)("div", {
            className: th.numberStats,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)(Qp, {
                current: o ? s.current : u,
                total: s.total,
                className: th.progressionCounter,
                transitionCurrent: { ref: a, immediate: o },
                transitionTotal: { immediate: o },
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)(Lf.AnimatedReceivedValue, {
                value: T.formatNumber("integral", s.earned),
                transition: {
                  ref: i,
                  immediate: o,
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
function ph({ questsAmount: e }) {
  const { title: t, icon: n, completed: s, progression: r, hideTitle: o } = Jf(),
    { completed: a } = eh();
  if ((!n && !t) || o) return null;
  const i = (function ({ icon: e, conditionCompleted: t, questsAmount: n, questCompleted: s }) {
    if (e && e.default.path) return (n && n > 1) || (s && 1 === n) || t ? e : void 0;
  })({
    icon: n,
    questCompleted: a,
    questsAmount: e,
    conditionCompleted: s,
  }); /* @__PURE__ */ /* @__PURE__ */
  return (0, sh.jsxs)("div", {
    className: th.title,
    children: [
      void 0 !== i &&
        /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)("div", {
          style: { backgroundImage: `url(${i.default.path})` },
          className: oe(th.titleIcon, i.default.isGold && th.titleIcon__gold),
        }),
      r ? T.formatNumber("integral", r.total) : t?.trim(),
    ],
  });
}
function mh({ guiDisabledDescription: e }) {
  const { description: t, conditionType: n } = Jf();
  return n && oh.includes(n)
    ? null
    : /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)("div", {
        className: th.description,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)(rm, {
          text: Re(e ?? t),
          className: th.multiline,
        }),
      });
}
function fh({ condition: e, ...t }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, sh.jsx)(zf.Provider, {
    value: e,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)("div", {
      ...t,
      className: oe(th.content, e.completed && th.content__completed),
    }),
  });
}
function hh(e) {
  const t = e.completed && e.multiQuest;
  return (
    e.lastCondition && t && e.animation && (e.rewardsGlowRef?.start(), e.completedMarkRef?.start()),
    /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)(lh.Root, {
      condition: e.value,
      children: /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsxs)(lh.Body, {
        children: [
          /* @__PURE__ */
          /* @__PURE__ */ (0, sh.jsx)(lh.Title, { questsAmount: e.questsAmount }),
          /* @__PURE__ */
          /* @__PURE__ */ (0, sh.jsx)(lh.Description, {
            guiDisabledDescription: e.guiDisabledDescription,
          }),
          !t &&
            /* @__PURE__ */ /* @__PURE__ */ (0, sh.jsx)(lh.Progression, {
              rewardsGlowRef: e.rewardsGlowRef,
              completedMarkRef: e.completedMarkRef,
              completed: e.completed,
            }),
        ],
      }),
    })
  );
}
var gh,
  _h,
  bh,
  yh,
  vh,
  wh,
  xh,
  Eh,
  Rh,
  Ch,
  Th,
  kh,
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
  Lh,
  Uh,
  zh,
  qh,
  Vh = l(() => {
    (F(),
      Xi(),
      (nh = /* @__PURE__ */ c(is())),
      mm(),
      Ad(),
      _m(),
      Kn(),
      Wf(),
      Yp(),
      Kf(),
      uh(),
      ch(),
      (sh = Ls()),
      (rh = 600),
      (oh = ["win", "isAlive"]),
      (ah = ae.cubicBezier(0.33, 0, 0.25, 1)),
      (ih = Jc("MissionCardBody", th.body)),
      (lh = { Condition: hh, Root: fh, Description: mh, Title: ph, Body: ih, Progression: dh }));
  }),
  Gh = l(() => {
    ((gh = /* @__PURE__ */ (function (e) {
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
      (_h = /* @__PURE__ */ (function (e) {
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
      (bh = /* @__PURE__ */ (function (e) {
        return (
          (e.MULTI = "multi"),
          (e.CURRENCY = "currency"),
          (e.PREMIUM_PLUS = "premium_plus"),
          (e.NUMBER = "number"),
          (e.STRING = "string"),
          e
        );
      })({})),
      (yh = /* @__PURE__ */ (function (e) {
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
      (vh = /* @__PURE__ */ (function (e) {
        return ((e.BATTLE_BOOSTER = "battleBooster"), e);
      })({})),
      (wh = /* @__PURE__ */ (function (e) {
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
  Qh = /* @__PURE__ */ u((e, t) => {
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
        for (var o in t) e.call(t, o) && t[o] && (s = r(s, o));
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
  Hh = l(() => {
    (ne(),
      Gh(),
      (xh = [
        gh.Items,
        gh.Equipment,
        gh.Xp,
        gh.XpFactor,
        gh.Blueprints,
        gh.BlueprintsAny,
        gh.Goodies,
        gh.Berths,
        gh.Slots,
        gh.Tokens,
        gh.CrewSkins,
        gh.CrewBooks,
        gh.Customizations,
        gh.CreditsFactor,
        gh.TankmenXp,
        gh.TankmenXpFactor,
        gh.FreeXpFactor,
        gh.BattleToken,
        gh.LootBox,
        gh.PremiumUniversal,
        gh.NaturalCover,
        gh.BpCoin,
        gh.BattlePassSelectToken,
        gh.BattlaPassFinalAchievement,
        gh.BattleBadge,
        gh.BonusX5,
        gh.CrewBonusX3,
        gh.EpicSelectToken,
        gh.Comp7TokenWeeklyReward,
        gh.DeluxeGift,
        gh.BattleBoosterGift,
        gh.OptionalDevice,
        gh.TmanToken,
        gh.Pet,
      ]),
      (Eh = [gh.Gold, gh.Credits, gh.Crystal, gh.FreeXp]),
      (Rh = [gh.BattlePassPoints, gh.EquipCoin]),
      (Ch = [gh.PremiumPlus, gh.Premium]),
      (Th = (e) => {
        switch (e) {
          case _h.S600x450:
            return "c_600x450";
          case _h.S400x300:
            return "c_400x300";
          case _h.S296x222:
            return "c_296x222";
          case _h.S232x174:
            return "c_232x174";
          case _h.Big:
            return "c_80x80";
          case _h.Small:
            return "c_48x48";
          default:
            return e;
        }
      }),
      (kh = (e) =>
        xh.includes(e)
          ? bh.MULTI
          : Eh.includes(e)
            ? bh.CURRENCY
            : Rh.includes(e)
              ? bh.NUMBER
              : Ch.includes(e)
                ? bh.PREMIUM_PLUS
                : bh.STRING),
      (Ph = ["engravings", "backgrounds"]),
      (Sh = ["engraving", "background"]),
      (Ih = (e, t, n) => {
        const s = Ph[e];
        if (s) {
          const r = R.images.gui.maps.icons.dogtags.$dyn(t).$dyn(s),
            o = r.$dyn(n);
          return !o && Sh[e] ? `${r.$dyn(Sh[e])}` : `${o}`;
        }
        return (
          console.error(
            "Unreachable branch: add dogTagType and icon folder for corresponding icon matching",
          ),
          ""
        );
      }),
      (Nh = (e, t = _h.Small) => {
        const { name: n, type: s, value: r, icon: o, item: a, dogTagType: i } = e,
          l = t === _h.S24x24 ? _h.Small : t,
          u = Th(l);
        switch (n) {
          case "basic":
          case "plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${s}_${r}`;
          case "premium":
          case "premium_plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${n}_${r}`;
          case "items":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${a}`;
          case "blueprints":
          case "blueprintsAny":
          case "finalBlueprints":
            return `R.images.gui.maps.icons.blueprints.fragment.${l}.${o}`;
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
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${o}`;
          case "crewBooks":
            return `R.images.gui.maps.icons.crewBooks.books.${l}.${o}`;
          case "dogTagComponents":
            return Ih(i, l, o);
          case "dossier_badge":
            return `R.images.gui.maps.icons.quests.bonuses.badges.${u}.${o}`;
          case "dossier_achievement":
            return `R.images.gui.maps.icons.achievement.${u}.${o}`;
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
            return `R.images.gui.maps.icons.collectionItems.${u}.${o}`;
          default:
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${n}`;
        }
      }),
      (Mh = (e, t) => ({ args: e, contentId: t })),
      (Ah = [_h.Small, _h.Big]),
      (Dh = (e, t) => {
        if (void 0 === t || !Ah.includes(e)) return null;
        switch (t) {
          case yh.BATTLE_BOOSTER:
          case yh.BATTLE_BOOSTER_REPLACE:
            return vh.BATTLE_BOOSTER;
        }
      }),
      (jh = (e) => {
        if (void 0 === e) return null;
        switch (e) {
          case yh.BATTLE_BOOSTER:
            return wh.BATTLE_BOOSTER;
          case yh.BATTLE_BOOSTER_REPLACE:
            return wh.BATTLE_BOOSTER_REPLACE;
          case yh.BUILT_IN_EQUIPMENT:
            return wh.BUILT_IN_EQUIPMENT;
          case yh.EQUIPMENT_PLUS:
            return wh.EQUIPMENT_PLUS;
          case yh.EQUIPMENT_TROPHY_BASIC:
            return wh.EQUIPMENT_TROPHY_BASIC;
          case yh.EQUIPMENT_TROPHY_UPGRADED:
            return wh.EQUIPMENT_TROPHY_UPGRADED;
          case yh.EQUIPMENT_MODERNIZED_UPGRADED_1:
            return wh.EQUIPMENT_MODERNIZED_UPGRADED_1;
          case yh.EQUIPMENT_MODERNIZED_UPGRADED_2:
            return wh.EQUIPMENT_MODERNIZED_UPGRADED_2;
          case yh.EQUIPMENT_MODERNIZED_UPGRADED_3:
            return wh.EQUIPMENT_MODERNIZED_UPGRADED_3;
          case yh.PROGRESSION_STYLE_UPGRADED_1:
            return wh.PROGRESSION_STYLE_UPGRADED_1;
          case yh.PROGRESSION_STYLE_UPGRADED_2:
            return wh.PROGRESSION_STYLE_UPGRADED_2;
          case yh.PROGRESSION_STYLE_UPGRADED_3:
            return wh.PROGRESSION_STYLE_UPGRADED_3;
          case yh.PROGRESSION_STYLE_UPGRADED_4:
            return wh.PROGRESSION_STYLE_UPGRADED_4;
          case yh.PROGRESSION_STYLE_UPGRADED_5:
            return wh.PROGRESSION_STYLE_UPGRADED_5;
          case yh.PROGRESSION_STYLE_UPGRADED_6:
            return wh.PROGRESSION_STYLE_UPGRADED_6;
          case yh.ATTACHMENT_RARE:
            return wh.ATTACHMENT_RARE;
          case yh.ATTACHMENT_EPIC:
            return wh.ATTACHMENT_EPIC;
          case yh.ATTACHMENT_LEGENDARY:
            return wh.ATTACHMENT_LEGENDARY;
        }
      }),
      (Oh = (e, n) => {
        const s = t.resolve("intl");
        if (void 0 === e) return null;
        switch (n) {
          case bh.MULTI: {
            const t = Number(e);
            return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
          }
          case bh.CURRENCY:
          case bh.NUMBER:
            return s.formatNumber(s.numberFormats[0] || "integral", Number(e));
          case bh.PREMIUM_PLUS: {
            const t = Number(e);
            return isNaN(t) ? e : null;
          }
          default:
            return e;
        }
      }));
  }),
  Wh = l(() => {
    Bh = {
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
  Yh = l(() => {
    (ne(),
      ($h = /* @__PURE__ */ c(Qh(), 1)),
      nu(),
      Gh(),
      Hh(),
      Wh(),
      (Fh = Ls()),
      (Lh = t.resolve("images")),
      (Uh = new Map([
        [_h.S24x24, _h.Small],
        [_h.S48x48, _h.Small],
      ])),
      (zh = ({
        name: e,
        image: t,
        isPeriodic: n = !1,
        isFixedBoxSize: s = !0,
        size: r = _h.Big,
        special: o,
        value: a,
        valueType: i,
        title: l,
        style: u,
        className: c,
        classNames: d,
        tooltipArgs: p,
        periodicIconTooltipArgs: m,
      }) => {
        const f = Uh.has(r) ? Uh.get(r) : r,
          h = Dh(r, o),
          g = jh(o),
          _ = Oh(a, i),
          b = vl({
            contentId: p?.contentId ?? 0,
            args: p?.args,
            resId: p?.resId,
            decoratorId: p?.decoratorId,
          }),
          y = wl({ header: m?.header, body: m?.body }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Fh.jsxs)("div", {
          className: (0, $h.default)(Bh.base, Bh[`base__${r}`], !s && Bh.base__dynamicBox, c),
          style: u,
          ...b,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Fh.jsxs)(Fh.Fragment, {
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, Fh.jsxs)("div", {
                  className: (0, $h.default)(
                    Bh.image,
                    s ? Bh.image__fixedBox : Bh[`image__${r}`],
                    d?.image,
                  ),
                  children: [
                    h &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Fh.jsx)("div", {
                        className: (0, $h.default)(Bh.highlight, d?.highlight),
                        style: {
                          backgroundImage: `url(${Lh.readOrEmpty(`quests.bonuses.${f}.${h}_highlight`)})`,
                        },
                      }),
                    t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Fh.jsx)("div", {
                        className: (0, $h.default)(Bh.icon, d?.rewardIcon),
                        style: { backgroundImage: `url(${t})` },
                      }),
                    g &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Fh.jsx)("div", {
                        className: (0, $h.default)(Bh.overlay, d?.overlay),
                        style: {
                          backgroundImage: `url(${Lh.readOrEmpty(`quests.bonuses.${f}.${g}_overlay`)})`,
                        },
                      }),
                  ],
                }),
                _ &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Fh.jsx)("div", {
                    className: (0, $h.default)(
                      Bh.info,
                      Bh[`info__${e}`],
                      i === bh.MULTI && Bh.info__multi,
                      d?.info,
                    ),
                    children: _,
                  }),
                l &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Fh.jsx)("div", {
                    className: Bh.title,
                    children: l,
                  }),
              ],
            }),
            n &&
              /* @__PURE__ */ /* @__PURE__ */ (0, Fh.jsx)("div", {
                className: (0, $h.default)(Bh.timer, d?.periodicIcon),
                ...y,
              }),
          ],
        });
      }));
  });
var Xh,
  Zh,
  Kh,
  Jh,
  eg,
  tg,
  ng,
  sg,
  rg,
  og = l(() => {
    (ne(),
      Dp(),
      sp(),
      _p(),
      (qh = Object.fromEntries(Object.entries(tp).map(([e]) => [e, (e) => e]))));
  }),
  ag = l(() => {
    Xh = {
      base: "RewardsList_b956755b",
      base__vertical: "RewardsList_base__vertical_59db3c9f",
      reward: "RewardsList_reward_fc200613",
      reward__vertical: "RewardsList_reward__vertical_5f09c6e0",
      boxRewardClassName: "RewardsList_boxRewardClassName_882c908d",
    };
  }),
  ig = l(() => {
    (ne(),
      (Zh = /* @__PURE__ */ c(Qh(), 1)),
      (Kh = /* @__PURE__ */ c(is(), 1)),
      og(),
      Tp(),
      Gh(),
      Yh(),
      ag(),
      (Jh = Ls()),
      (eg = { [_h.S24x24]: _h.Small, [_h.S48x48]: _h.Small }),
      (tg = (0, Kh.memo)(function ({
        data: e,
        isFixedBoxSize: n,
        size: s = _h.Big,
        isVertical: r = !1,
        count: o,
        classMix: a,
        rewardItemClassMix: i,
        boxRewardTooltip: l,
        boxRewardValue: u,
        boxRewardClassName: c,
        boxRewardClassNames: d,
      }) {
        const p = t.resolve("strings"),
          m = t.resolve("images"),
          f =
            "number" == typeof o && o < e.length
              ? `${m.readOrEmpty(`quests.bonuses.${eg[s] ?? s}.default`)}`
              : void 0,
          h =
            u ||
            (function (e, t = {}) {
              const n = Wd(e, Rp);
              return String(gp(n, qh, t));
            })(wp(p.readOrEmpty("tooltips.quests.awards.additional.bottom")), {
              count: e.length - (o || 0),
            }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Jh.jsx)("div", {
          className: (0, Zh.default)(Xh.base, r && Xh.base__vertical, a),
          children:
            void 0 !== f
              ? /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsxs)(Jh.Fragment, {
                  children: [
                    e
                      .slice(0, o)
                      .map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(
                          "div",
                          {
                            className: (0, Zh.default)(Xh.reward, r && Xh.reward__vertical, i),
                            children: /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(zh, {
                              size: s,
                              isFixedBoxSize: n,
                              ...e,
                            }),
                          },
                          t,
                        ),
                      ),
                    /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)("div", {
                      className: (0, Zh.default)(Xh.reward, r && Xh.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(zh, {
                        name: "more",
                        isFixedBoxSize: n,
                        image: f,
                        size: s,
                        value: h,
                        tooltipArgs: l,
                        className: (0, Zh.default)(Xh.boxRewardClassName, c),
                        classNames: d,
                      }),
                    }),
                  ],
                })
              : e.map((e, t) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(
                    "div",
                    {
                      className: (0, Zh.default)(Xh.reward, r && Xh.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(zh, {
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
  lg = l(() => {
    (Yh(), ig());
  });
function ug({
  bonuses: e,
  size: t,
  resId: n,
  boxRewardTooltipArgs: s,
  maxRewardsCount: r,
  questId: o,
  ...a
}) {
  const i = (0, ng.useMemo)(
      () =>
        sn(e, (e) => ({
          size: t,
          name: e.name,
          image: Nh(e, t),
          value: e.value,
          valueType: kh(e.name),
          special: "overlayType" in e && rg(e.overlayType) ? e.overlayType : void 0,
          tooltipArgs: {
            ...Mh(
              { tooltipId: o ? `${o}:${e.tooltipId}` : e.tooltipId, name: e.name },
              Number(e.tooltipContentId) ||
                R.views.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                  "resId",
                ),
            ),
            resId: n,
          },
        })),
      [e, t, n, o],
    ),
    l = void 0 === r ? e.length : r <= 1 ? 1 : e.length <= r ? r : r - 1,
    u = (0, ng.useMemo)(
      () =>
        s || {
          contentId: R.views.lobby.tooltips.AdditionalRewardsTooltip("resId"),
          args: { showFromIndex: l },
          resId: n,
        },
      [l, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, sg.jsx)(tg, { ...a, data: i, count: l, boxRewardTooltip: u, size: t });
}
var cg,
  dg,
  pg,
  mg,
  fg,
  hg,
  gg,
  _g,
  bg,
  yg = l(() => {
    ((ng = /* @__PURE__ */ c(is())),
      lg(),
      Gh(),
      Hh(),
      Kn(),
      (sg = Ls()),
      (rg = (e) =>
        !("string" != typeof e || !Object.values(yh).includes(e)) ||
        (console.warn(`Invalid overlayType value: ${e}`), !1)));
  }),
  vg = l(() => {
    cg = {
      glowContainer: "AnimatedRewards_glowContainer_82630782",
      base: "AnimatedRewards_c981a355",
      rewardsWrapper: "AnimatedRewards_rewardsWrapper_11b576b3",
      glow: "AnimatedRewards_glow_3a2cd010",
      glowImage: "AnimatedRewards_glowImage_4ecce597",
    };
  }),
  wg = l(() => {
    (Xi(),
      (dg = /* @__PURE__ */ c(is())),
      Wc(),
      Kn(),
      yg(),
      vg(),
      (pg = Ls()),
      (mg = ae.cubicBezier(0.33, 0, 0.67, 1)),
      (fg = ae.cubicBezier(0.23, 0, 0.57, 1)),
      (hg = (0, dg.forwardRef)(function (
        {
          animationRef: e,
          immediateAnimation: t,
          maxRewardsCount: n,
          bonuses: s,
          boxRewardTooltipArgs: r,
          className: o,
          classNames: a,
          ...i
        },
        l,
      ) {
        const u = Wa(),
          [c] = Ri(() => ({
            ref: e,
            from: { opacity: 0, scale: 0.6 },
            to: async (e) => {
              (await e({ opacity: 1, scale: 0.8, config: { duration: 330, easing: mg } }),
                u.start(),
                await e({ opacity: 0, scale: 1, config: { duration: 330, easing: mg } }));
            },
          })),
          [d] = Ri(() => ({
            ref: u,
            immediate: t,
            from: { opacity: 1 },
            to: { opacity: 0.4, config: { duration: 330, easing: fg } },
          }));
        return (
          (0, dg.useEffect)(() => {
            t && (e?.pause(), e?.start({ immediate: !0, to: { opacity: 0, scale: 1 } }), u.start());
          }, [t]),
          /* @__PURE__ */ /* @__PURE__ */ (0, pg.jsxs)("div", {
            ref: l,
            className: oe(cg.base, o),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, pg.jsx)(qi.div, {
                style: d,
                className: oe(cg.rewardsWrapper, a?.rewardsWrapper),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, pg.jsx)(ug, {
                  ...i,
                  maxRewardsCount: n,
                  bonuses: s,
                  boxRewardTooltipArgs: r,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, pg.jsx)("div", {
                className: oe(cg.glowContainer, a?.glowContainer),
                children: xn(n ? Math.min(n, s.length) : s.length, (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, pg.jsx)(
                    qi.div,
                    {
                      style: c,
                      className: cg.glow,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, pg.jsx)(
                        Bc,
                        { path: "post_battle.progression.reward_glow", className: cg.glowImage },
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
function xg({
  completed: e,
  rewardsGlowRef: t,
  bonuses: n,
  maxRewardsCount: s,
  rewardsTooltipResId: r,
  boxRewardTooltipContentId: o,
  immediateAnimation: a,
  questId: i,
  level: l,
  chapter: u,
  rewardType: c,
  className: d,
  rewardItemClassName: p,
}) {
  const m = (0, gg.useMemo)(
      () =>
        (function ({ limit: e, rewardsTooltipResId: t, boxRewardTooltipContentId: n, ...s }) {
          return {
            contentId: n ?? bg.read((e) => e.lobby.tooltips.AdditionalRewardsTooltip("resId")),
            args: { showFromIndex: e - 1, ...s },
            resId: t,
          };
        })({
          limit: s,
          rewardsTooltipResId: r,
          boxRewardTooltipContentId: o,
          rewardType: c,
          level: l ? l - 1 : void 0,
          chapter: u,
          questId: i,
        }),
      [s, r, o, c, l, u, i],
    ),
    f = {
      bonuses: n,
      questId: i,
      maxRewardsCount: s,
      size: _h.Small,
      resId: r,
      boxRewardTooltipArgs: m,
      rewardItemClassMix: p,
    };
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, _g.jsx)(hg, {
        ...f,
        animationRef: t,
        immediateAnimation: a,
        className: d,
        classNames: { glowContainer: d },
      })
    : /* @__PURE__ */ /* @__PURE__ */ (0, _g.jsx)(ug, { ...f, classMix: d });
}
var Eg,
  Rg,
  Cg,
  Tg,
  kg,
  Pg,
  Sg,
  Ig,
  Ng,
  Mg = l(() => {
    (ne(),
      (gg = /* @__PURE__ */ c(is())),
      Gh(),
      yg(),
      wg(),
      (_g = Ls()),
      (bg = t.resolve("views")));
  }),
  Ag = l(() => {
    Eg = { base: "CompletedMark_fc4eee08", glow: "CompletedMark_glow_33775180" };
  }),
  Dg = l(() => {
    (Xi(),
      (Rg = /* @__PURE__ */ c(is())),
      (Cg = Mc()),
      Wc(),
      Hl(),
      Kn(),
      Ag(),
      (Tg = Ls()),
      (kg = ae.cubicBezier(1, 0, 0.95, 1)),
      (Pg = ae.cubicBezier(0.45, 0, 0.52, 1)),
      (Sg = (0, Rg.forwardRef)(function (
        {
          target: e,
          animationRef: t,
          className: n,
          path: s,
          width: r,
          height: o,
          glow: a,
          springProps: i,
          style: l,
          classNames: u,
          onGlowRest: c,
          ...d
        },
        p,
      ) {
        const m = (0, Rg.useRef)(i),
          f = Ml(),
          h = (0, Cg.useAdaptive)(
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
          [g, _] = Ri(() => ({ from: { opacity: 0 } })),
          [b] = Ri(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: kg },
                immediate: m.current?.immediate,
                onStart: () => {
                  !0 !== m.current?.immediate &&
                    f.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: kg },
                immediate: m.current?.immediate,
              },
            ],
            onRest: () => {
              _.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Pg } },
                  { opacity: 0, config: { duration: 160, easing: Pg } },
                ],
                onRest: c,
              });
            },
            ...m,
          }));
        return (
          (0, Rg.useEffect)(() => {
            m.current = i;
          }, [i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Tg.jsxs)("div", {
            className: oe(Eg.base, n),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Tg.jsx)(qi.div, {
                style: g,
                className: oe(Eg.glow, u?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Tg.jsx)(Bc, {
                  width: a?.width ?? h.glow.width,
                  height: a?.height ?? h.glow.height,
                  path: a?.path ?? h.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Tg.jsx)(qi.div, {
                ...d,
                style: { ...b, ...l },
                ref: p,
                className: u?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Tg.jsx)(Bc, {
                  width: r ?? h.icon.width,
                  height: o ?? h.icon.height,
                  path: s ?? h.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (0, Rg.forwardRef)(function ({ path: e, width: t, height: n, ...s }, r) {
        const o = (0, Cg.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Tg.jsx)(Bc, {
          ...s,
          ref: r,
          width: t ?? o.size,
          height: n ?? o.size,
          path: e ?? o.path,
        });
      }));
  }),
  jg = l(() => {
    Ig = /* @__PURE__ */ (function (e) {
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
function Og({ value: e, questType: t, className: n }) {
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Ng.jsx)("div", {
        className: oe(
          th.iconImage,
          th.iconImage__regular,
          t === Ig.PREMIUM && th.iconImage__gold,
          n,
        ),
        style: { backgroundImage: `url(${e})` },
      })
    : null;
}
var Bg,
  $g,
  Fg,
  Lg,
  Ug,
  zg = l(() => {
    (jg(), Kn(), ch(), (Ng = Ls()));
  }),
  qg = l(() => {
    /* @__PURE__ */ (c(is()),
      (Bg = Ls()),
      ($g = (e) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)("svg", {
          width: 13,
          height: 7,
          viewBox: "0 0 13 7",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)("path", {
            d: "M9 7L13 3.49026L9 0V2.98374L0 3V4H9V7Z",
            fill: "#454443",
          }),
        })));
  });
function Vg(e) {
  return "none" === e.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Lg.jsx)("div", {
        className: oe(th.separator, th.separator__none, e.className),
      })
    : "union" === e.type
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Lg.jsx)("div", {
          className: oe(th.separator, th.separator__union, e.className),
        })
      : "or" === e.type
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Lg.jsxs)("div", {
            className: oe(th.separator, th.separator__or, e.className),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Lg.jsx)($g, {
                width: 16,
                height: 16,
                className: th.invertedArrow,
              }),
              Ug.readOrEmpty("battle_results.conditions.type.or"),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Lg.jsx)($g, { width: 16, height: 16, className: th.arrow }),
            ],
          })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Lg.jsx)("div", {
            className: oe(th.separator, th.separator__and, e.className),
            children: Ug.readOrEmpty("battle_results.conditions.type.and"),
          });
}
function Gg(e) {
  if (!e.children) return null;
  const t = Fg.Children.toArray(e.children); /* @__PURE__ */ /* @__PURE__ */
  return (0, Lg.jsx)(Lg.Fragment, {
    children: rn(
      t,
      (e) => null != e,
      (t, n) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Lg.jsxs)(
          Fg.Fragment,
          { children: [n > 0 && /* @__PURE__ */ /* @__PURE__ */ (0, Lg.jsx)(Vg, { ...e }), t] },
          n,
        ),
    ),
  });
}
var Qg,
  Hg,
  Wg,
  Yg,
  Xg,
  Zg,
  Kg,
  Jg,
  e_ = l(() => {
    (ne(),
      (Fg = /* @__PURE__ */ c(is())),
      Kn(),
      qg(),
      ch(),
      (Lg = Ls()),
      (Ug = t.resolve("strings")));
  });
function t_(e) {
  return "item" === e.type ? 1 : e.groups.reduce((e, t) => e + t_(t), 0);
}
function n_(e) {
  if ("item" === e.type) return e.condition?.icon;
  for (const t of e.groups) {
    const e = n_(t);
    if (e) return e;
  }
}
function s_(e) {
  const t = e.value;
  return "item" === t.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)(
        lh.Condition,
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
    : /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)(Gg, {
        type: t.separate,
        children: rn(
          t.groups,
          (e) => "items" === e.type || e.index < Yg,
          (n, s) =>
            /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)(
              s_,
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
var r_,
  o_,
  a_ = l(() => {
    (Xi(),
      (Qg = /* @__PURE__ */ c(is())),
      (Hg = Mc()),
      Kn(),
      Mg(),
      Dg(),
      Vh(),
      uh(),
      zg(),
      e_(),
      ch(),
      (Wg = Ls()),
      (Yg = 5),
      (Xg = { 1: 5, 2: 5, 3: 3 }),
      (Kg = {
        default: { path: `${(Zg = "R.images.gui.maps.icons.post_battle.general_quest")}_32` },
        medium: { path: Zg },
      }),
      (Jg = (0, Qg.memo)(function (e) {
        const t = Wa(),
          n = Wa(),
          { animation: s, immediateAnimation: r } = eh(),
          { icon: o, questsAmount: a } = (0, Qg.useMemo)(() => {
            const t = t_(e.value);
            return { icon: t > 1 ? (e.generalIcon ?? Kg) : (n_(e.value) ?? Kg), questsAmount: t };
          }, [e.generalIcon, e.value]),
          i = (0, Hg.useAdaptive)(o.default, o),
          l = Xg[a] ?? 0,
          u =
            a > 3
              ? "groups__manyQuests"
              : 3 === a
                ? "groups__threeQuests"
                : "groups__twoQuests"; /* @__PURE__ */ /* @__PURE__ */
        return (0, Wg.jsxs)("div", {
          className: oe(th.groups, a > Yg - 1 && th.groups__overflow, a > 1 && th[u]),
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)("div", {
              className: th.iconContainer,
              children: e.completed
                ? /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)(Sg, {
                    animationRef: t,
                    className: th.completedMark,
                    classNames: { icon: th.completedMarkIcon },
                    springProps: { immediate: r, delay: 170 },
                  })
                : /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)(Og, {
                    value: i.path,
                    questType: e.questType,
                    className: e.iconClassName,
                  }),
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)("div", {
              className: th.questsWithRewards,
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsxs)(Gg, {
                type: e.separate ?? "none",
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)("div", {
                    className: th.questsContainer,
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)(s_, {
                      value: e.value,
                      completed: e.completed,
                      questsAmount: a,
                      guiDisabledDescription: e.guiDisabledDescription,
                      rewardsGlowRef: n,
                      completedMarkRef: t,
                      progressBarTarget: e.progressBarTarget,
                      animation: r || s,
                    }),
                  }),
                  l > 1 &&
                    /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsxs)(Wg.Fragment, {
                      children: [
                        /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)("div", { className: th.gap }),
                        /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)("div", {
                          className: th.rewardsContainer,
                          children: /* @__PURE__ */ /* @__PURE__ */ (0, Wg.jsx)(xg, {
                            completed: e.completed,
                            rewardsGlowRef: n,
                            immediateAnimation: r,
                            bonuses: e.bonuses,
                            maxRewardsCount: l,
                            rewardsTooltipResId: e.rewardsTooltipResId,
                            questId: e.questId,
                            className: th.rewards,
                            rewardItemClassName: th.reward,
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
function i_({ completed: e, progress: t, animation: n, immediateAnimation: s, target: r, ...o }) {
  const a = Ml(),
    i = (0, r_.useMemo)(
      () => ({ completed: e, animation: n, immediateAnimation: s }),
      [e, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, o_.jsx)(qf.Provider, {
    value: i,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, o_.jsx)(Zp, {
      ...o,
      onMouseEnter: (e) => {
        (o.onMouseEnter?.(e),
          !0 !== o.disabled &&
            a.play("mouse-enter", { target: r || "mission-progress:mission-card", original: e }));
      },
      progressionCountProps: t,
      className: oe(th.base, e && th.base__completed, o.className),
      classNames: { content: th.cardContent, ...o.classNames },
    }),
  });
}
var l_,
  u_,
  c_,
  d_,
  p_,
  m_ = l(() => {
    ((r_ = /* @__PURE__ */ c(is())),
      Hl(),
      Kn(),
      Jp(),
      Vh(),
      uh(),
      a_(),
      e_(),
      ch(),
      (o_ = Ls()),
      uh(),
      (i_.Content = lh),
      (i_.Groups = Jg),
      (i_.Separators = Gg));
  }),
  f_ = l(() => {
    (ne(),
      (l_ = Nc()),
      Hl(),
      Kn(),
      m_(),
      Ic(),
      (u_ = Ls()),
      (c_ = t.resolve("strings")),
      (d_ = (0, l_.observer)(function ({ target: e, animation: t, immediateAnimation: n }) {
        const s = wc(),
          r = Ml(); /* @__PURE__ */ /* @__PURE__ */
        return (0, u_.jsx)("div", {
          children: sn(s.model.quests(), (o) => {
            const a = !1 === o.navigationEnabled; /* @__PURE__ */ /* @__PURE__ */
            return (0, u_.jsx)(
              i_,
              {
                disabled: a,
                target: e,
                title: o.title,
                completed: o.completed,
                onButtonAction: () => {
                  a || s.controls.navigate(o.id, o.type);
                },
                onClick: (e) => {
                  a ||
                    (r.play("click", { original: e, target: "common-quests:mission-card" }),
                    s.controls.navigate(o.id, o.type));
                },
                progress: o.progress,
                animation: t,
                immediateAnimation: n,
                actionTooltipParams: {
                  body: c_.readOrEmpty("battle_results.progression.linkBtn.info"),
                },
                children: /* @__PURE__ */ /* @__PURE__ */ (0, u_.jsx)(i_.Groups, {
                  value: o.groups,
                  bonuses: o.bonuses,
                  questId: o.id,
                  completed: o.completed,
                  rewardsTooltipResId: bc,
                  guiDisabledDescription: o.guiDisabledDescription,
                }),
              },
              o.id,
            );
          }),
        });
      })));
  }),
  h_ = l(() => {
    (Ic(), f_());
  }),
  g_ = l(() => {
    p_ = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  });
var __ = l(() => {});
function b_(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const n = document.styleSheets.item(t);
    if (n.ownerNode === e) return n;
  }
}
function y_(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function v_(e) {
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
  const o = new Lt();
  return (
    n
      ? o.add(
          zt(t, "load", () => {
            s.resolve(t);
          }),
        )
      : Qt(e)
          .then((e) => e.text())
          .then((e) => {
            const n = b_(t);
            if (!n) throw new Error(`Can't find sheets for ${t}`);
            (y_(n),
              (function (e, t) {
                const n = (function (e) {
                  const t = [];
                  let n = 0,
                    s = 0,
                    r = !1,
                    o = !1;
                  for (let a = 0; a < e.length; a++) {
                    const i = e[a],
                      l = e[a + 1];
                    if (o || "/" !== i || "*" !== l) {
                      if (r && "*" === i && "/" === l) ((r = !1), a++, (n = a + 1));
                      else if (
                        !r &&
                        (o || "@" !== i || ((o = !0), (s = 0)),
                        "{" === i && s++,
                        "}" === i && s--,
                        "}" === i && 0 === s)
                      ) {
                        if (o) (t.push(e.substring(n, a + 1)), (o = !1));
                        else {
                          let s = n;
                          for (; "\n" === e[s] || " " === e[s];) s++;
                          t.push(e.substring(s, a + 1));
                        }
                        n = a + 1;
                      }
                    } else ((r = !0), a++);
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
    o
      .add(
        zt(t, "error", (t) => {
          (console.error(t), s.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const n = b_(t);
          if (!n)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          y_(n);
        })(e, t);
      }),
    { promise: s, link: t, cleanup: o.dispose }
  );
}
var w_,
  x_ = l(() => {
    (Kn(), __());
  }),
  E_ = l(() => {});
function R_(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, w_.jsx)(w_.Fragment, { children: e.children });
}
var C_,
  T_ = l(() => {
    (E_(), (w_ = Ls()));
  }),
  k_ = l(() => {
    T_();
  });
function P_(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, C_.jsx)(R_, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, C_.jsx)(Nl, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var S_ = l(() => {
  (Hl(), k_(), (C_ = Ls()));
});
var I_ = l(() => {}),
  N_ = /* @__PURE__ */ u((e) => {
    (ee(), ne(), os(), h_(), g_(), as(), x_(), Su(), Dp(), S_(), Hl(), Kn());
    var n = Ls();
    I_();
    var s,
      r,
      o,
      a = {
        rootId: t
          .resolve("aliases")
          .read((e) => e.battle_results.progression.CommonQuests("resId")),
      },
      i = new hu().addWithProps(vc, { options: a }).addWithProps(P_, {
        soundsOverrides:
          ((s = p_),
          Object.entries(s).reduce(
            (e, [t, n]) => (
              (e[t] = (e) => {
                e && e.target in n ? Fe.sound(n[e.target]) : r ? r(t, e) : Cl[t]?.(e);
              }),
              e
            ),
            {},
          )),
      });
    function l({ animation: e, immediateAnimation: t }) {
      return i.render(
        /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(d_, {
          target: "mission-progress:common-quests",
          animation: e,
          immediateAnimation: t,
        }),
      );
    }
    e.plugin =
      ((o = async ({ url: e }) => {
        const t = new Lt();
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
                      o = 0;
                    function a() {
                      for (; (s = n.pop());)
                        try {
                          if (!s.a && 1 === o)
                            return ((o = 0), n.push(s), Promise.resolve().then(a));
                          if (s.d) {
                            var e = s.d.call(s.v);
                            if (s.a) return ((o |= 2), Promise.resolve(e).then(a, i));
                          } else o |= 1;
                        } catch (e) {
                          return i(e);
                        }
                      if (1 === o) return r !== t ? Promise.reject(r) : Promise.resolve();
                      if (r !== t) throw r;
                    }
                    function i(n) {
                      return ((r = r !== t ? new e(n, r) : n), a());
                    }
                    return a();
                  },
                };
              })();
              const o = v_(
                `${(function (e, t = "/") {
                  let n = -1;
                  for (let s = 0; s < e.length; s++) {
                    const r = e[s];
                    if ((r === t && (n = s), "." === r)) return e.slice(0, n);
                  }
                  return e;
                })(e)}/common_quests.css`,
              );
              (t.add(o.cleanup), await o.promise.catch(console.error));
              const i = _t(a, { name: "CommonQuestsProgressModelProvider" });
              s.u(((r = i.dispose), { [Symbol.dispose]: r }));
              const u = (function (e, t) {
                if (Array.isArray(e)) return e.some(t);
                for (let n = 0; n < e.length; n++) if (t(Kt(e, n), n, e)) return !0;
                return !1;
              })(i.readByPath("commonQuests"), (e) => e.status === es.Done);
              return {
                animated: !0,
                component: l,
                notifications: u
                  ? [
                      {
                        id: Jn(),
                        item: /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(kp, {
                          path: "battle_results.missionsProgress.notificationsTabs.common",
                        }),
                      },
                    ]
                  : void 0,
                categoryOrder: 850,
                completed: u,
              };
            } catch (o) {
              s.e = o;
            } finally {
              s.d();
            }
            var r;
          },
          async destroy() {
            t.dispose();
          },
        };
      }),
      async (e) => ({ ...(await o(e)), id: e.id }));
  });
export default N_();
