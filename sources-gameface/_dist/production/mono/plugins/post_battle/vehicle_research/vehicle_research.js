var e,
  t,
  n = Object.create,
  r = Object.defineProperty,
  s = Object.getOwnPropertyDescriptor,
  o = Object.getOwnPropertyNames,
  a = Object.getPrototypeOf,
  i = Object.prototype.hasOwnProperty,
  l = (e, t) => () => (e && (t = e((e = 0))), t),
  c = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), (e = null)), t.exports),
  u = (e, t, l) => (
    (l = null != e ? n(a(e)) : {}),
    ((e, t, n, a) => {
      if ((t && "object" == typeof t) || "function" == typeof t)
        for (var l, c = o(t), u = 0, d = c.length; u < d; u++)
          ((l = c[u]),
            i.call(e, l) ||
              l === n ||
              r(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(a = s(t, l)) || a.enumerable,
              }));
      return e;
    })(!t && e && e.__esModule ? l : r(l, "default", { value: e, enumerable: !0 }), e)
  ),
  d = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.awilix;
  }),
  h = l(() => {
    ((e = d()), (t = (0, e.createContainer)()));
  });
function f(e, t) {
  return e && e.length > 0 ? `${e}.${t}` : t;
}
var p = l(() => {});
function m(e, t) {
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
  b = l(() => {});
var _,
  v,
  y,
  x,
  w,
  k,
  E,
  T,
  I = l(() => {
    (p(),
      b(),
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
          const r = e.startsWith("R.images") ? e : f(this.prefix, e),
            s = (function (e, t) {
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
          return void 0 === s ? ("silent" !== n && m(`Resource not found: ${r}`, n), t()) : s;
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
  N = l(() => {
    _ = /* @__PURE__ */ (function (e) {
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
function C(e) {
  return e in v;
}
function O(e, t) {
  return window.formatters.getNumberFormat(t, v[e]);
}
function M(e) {
  return e in y;
}
function j(e, t, n = 2) {
  return window.formatters.getRealFormat(t, y[e], n);
}
function A(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function S(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function P(e) {
  const t = /* @__PURE__ */ new Date(1e3 * e);
  return {
    year: t.getFullYear(),
    month: t.getMonth() + 1,
    hours: t.getHours(),
    minutes: t.getMinutes(),
    seconds: t.getSeconds(),
  };
}
function $(e, n) {
  const r = (function (e, t) {
      const n = e.year === t.year;
      var r, s;
      return [
        "datetime_formats",
        "dateRange",
        "dateWithYear",
        n ? "sameYear" : "differentYear",
        n && e.month === t.month ? "sameMonth" : "differentMonth",
        ((s = t),
        (r = e).hours === s.hours && r.minutes === s.minutes && r.seconds === s.seconds
          ? "sameTime"
          : "differentTime"),
      ].join(".");
    })(P(e), P(n)),
    s = t.resolve("strings");
  return {
    start: window.regionalDateTime.getFormattedDateTime(e, s.readOrEmpty(`${r}.start`), !0),
    end: window.regionalDateTime.getFormattedDateTime(n, s.readOrEmpty(`${r}.end`), !0),
  };
}
var L,
  D,
  V = l(() => {
    (N(),
      h(),
      (v = { integral: 0, gold: 1 }),
      (y = { fractional: 0, woZeroDigits: 1 }),
      (x = Object.keys(v)),
      (w = Object.keys(y)),
      (k = { full: _.FullTime, short: _.ShortTime }),
      (E = Object.keys(k)),
      (T = {
        isNumberFormat: C,
        formatNumber: O,
        numberFormats: x,
        isRealFormat: M,
        formatReal: j,
        realFormats: w,
        formatDateTime: A,
        dateTimeFormats: _,
        formatTime: S,
        timeFormats: E,
        formatRange: $,
        toUpperCase: (e) => window.systemLocale.toUpperCase(e),
        toLowerCase: (e) => window.systemLocale.toLowerCase(e),
      }));
  }),
  F = l(() => {
    (b(),
      (L = class {
        play(e) {
          const t = window.R.sounds[e];
          "function" == typeof t
            ? engine.call("PlaySound", t.apply(window.R.sounds))
            : m(`Sound not found: ${e}`, "warn");
        }
      }));
  });
function z(e, t, n) {
  const r = e.split("."),
    s = r[r.length - 1];
  if (!s) return;
  const o = r.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, n);
  return o && "function" == typeof o[s] ? (t ? o[s](t) : o[s]()) : void 0;
}
var B,
  U = l(() => {
    (p(),
      b(),
      (D = class {
        root;
        prefix;
        constructor(e = window.R.strings, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, n = "silent") {
          const r = e.startsWith("R.strings") ? e : f(this.prefix, e),
            s = z(r, void 0, e.startsWith("R.strings") ? window : this.root);
          return void 0 === s ? ("silent" !== n && m(`Resource not found: ${r}`, n), t()) : s;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = e.startsWith("R.strings") ? e : f(this.prefix, e),
            n = z(t, void 0, e.startsWith("R.strings") ? window : this.root);
          if (void 0 === n) throw new Error(`Resource not found: ${t}`);
          return n;
        }
        plural(e, t) {
          return this.pluralOr(e, t, () => {});
        }
        pluralOr(e, t, n, r = "silent") {
          const s = e.startsWith("R.strings") ? e : f(this.prefix, e),
            o = z(s, t, e.startsWith("R.strings") ? window : this.root);
          return void 0 === o ? ("silent" !== r && m(`Resource not found: ${s}`, r), n()) : o;
        }
        pluralOrEmpty(e, t, n = "warn") {
          return this.pluralOr(e, t, () => "", n);
        }
      }));
  });
var H,
  W,
  q,
  G = l(() => {
    (p(),
      b(),
      (B = class {
        root;
        prefix;
        constructor(e = window.R.videos, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, n = "silent") {
          const r = e.startsWith("R.videos") ? e : f(this.prefix, e),
            s = (function (e, t) {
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
          return void 0 === s ? ("silent" !== n && m(`Resource not found: ${e}`, n), t()) : s;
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
  X = l(() => {
    ((H = class {
      read(e) {
        return e(window.R.views);
      }
    }),
      (W = class {
        read(e) {
          return e(window.R.aliases);
        }
      }));
  }),
  Q = l(() => {
    ((q = d()),
      h(),
      I(),
      V(),
      F(),
      U(),
      G(),
      X(),
      t.register({
        strings: (0, q.asFunction)(() => new D()).singleton(),
        images: (0, q.asFunction)(() => new g(window.R.images.gui.maps.icons)).singleton(),
        atlases: (0, q.asFunction)(() => new g(window.R.atlases)).singleton(),
        videos: (0, q.asFunction)(() => new B(window.R.videos)).singleton(),
        views: (0, q.asClass)(H).singleton(),
        aliases: (0, q.asClass)(W).singleton(),
        sounds: (0, q.asClass)(L).singleton(),
        langCode: (0, q.asValue)(R.strings.settings.LANGUAGE_CODE()),
        intl: (0, q.asValue)(T),
      }));
  });
var Z,
  K,
  Y,
  J,
  ee = l(() => {
    Q();
  }),
  te = l(() => {
    h();
  }),
  ne = l(() => {
    te();
  }),
  re = l(() => {
    ((Z = "overview"), (K = "teamScore"), (Y = "missionProgress"), (J = "financialReport"));
  });
function se(e) {
  var t,
    n,
    r = "";
  if ("string" == typeof e || "number" == typeof e) r += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var s = e.length;
      for (t = 0; t < s; t++) e[t] && (n = se(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function oe() {
  for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++)
    (e = arguments[n]) && (t = se(e)) && (r && (r += " "), (r += t));
  return r;
}
var ae,
  ie = l(() => {});
function le(e, t, n) {
  return 3 * t * (1 - e) ** 2 * e + 3 * n * (1 - e) * e ** 2 + e ** 3;
}
function ce(e, t, n) {
  return 9 * t * (1 - e) ** 2 + 6 * (n - t) * (1 - e) * e + 3 * (1 - n) * e ** 2;
}
var ue = l(() => {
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
    bezier: (e, t, n, r) => (s) =>
      (1 - s) * (1 - s) * (1 - s) * e +
      3 * (1 - s) * (1 - s) * s * t +
      3 * (1 - s) * s * s * n +
      s * s * s * r,
    cubicBezier: (e, t, n, r) => (s) => {
      const o = (function (e, t, n, r = 1e-5) {
        let s = e;
        for (let o = 0; o < 8; o++) {
          const o = le(s, t, n) - e;
          if (Math.abs(o) < r) return s;
          const a = ce(s, t, n);
          if (Math.abs(a) < r) break;
          s -= o / a;
        }
        return s;
      })(s, e, n);
      return 3 * t * (1 - o) ** 2 * o + 3 * r * (1 - o) * o ** 2 + o ** 3;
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
var he,
  fe,
  pe = l(() => {});
function me(e) {
  return { [he]: he, value: e, unit: "millis" };
}
function ge(e) {
  return (0, fe[e.unit])(e.value);
}
var be = l(() => {
    (pe(),
      (he = Symbol("Duration")),
      me(0),
      (fe = {
        millis: (e) => e,
        seconds: (e) => 1e3 * e,
        minutes: (e) => 1e3 * e * 60,
        hours: (e) => 1e3 * e * 60 * 60,
        days: (e) => 1e3 * e * 60 * 60 * 24,
        weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
      }),
      de(function (e, t) {
        return me(ge(e) + ge(t));
      }),
      de(function (e, t) {
        return me(ge(e) - ge(t));
      }),
      de(function (e, t) {
        return me(ge(e) * t);
      }),
      de(function (e, t) {
        return me(ge(e) / t);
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
  _e = l(() => {
    be();
  }),
  ve = l(() => {
    (be(), _e());
  }),
  ye = l(() => {
    ve();
  }),
  xe = l(() => {
    ye();
  }),
  we = l(() => {
    Date.now() / 1e3;
  });
function ke(e) {
  return e.replaceAll("-", "_");
}
var Ee,
  Te = l(() => {}),
  Ie = l(() => {
    (we(), (Ee = { start: "start", end: "end" }));
  }),
  Ne = l(() => {
    Ie();
  });
function Ce(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
var Oe = l(() => {});
function Re(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Me,
  je = l(() => {});
function Ae() {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Re(!1);
  }
  function n() {
    e.enabled && Re(!0);
  }
  function r() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", n),
          Re(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", n))
      : Re(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, n) => (
        (t[n] = (function (t) {
          return (n) => {
            e.listeners += 1;
            const s = `mouse${t}`,
              o = Me[t]((e) => n([e, "outside"]));
            function a(e) {
              n([e, "inside"]);
            }
            return (
              window.addEventListener(s, a),
              r(),
              () => {
                (o(), window.removeEventListener(s, a), (e.listeners -= 1), r());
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
      e.enabled && Re(!0);
    },
    disableOutside() {
      e.enabled && Re(!1);
    },
  };
}
var Se = l(() => {
  (Oe(),
    je(),
    Ce("clientResized"),
    Ce("self.onScaleUpdated"),
    Ce("clientMinimized"),
    (Me = { down: Ce("mousedown"), up: Ce("mouseup"), move: Ce("mousemove") }),
    Ae());
});
function Pe(e) {
  engine.call("PlaySound", e);
}
var $e,
  Le,
  De,
  Ve,
  Fe,
  ze,
  Be,
  Ue,
  He,
  We,
  qe,
  Ge,
  Xe = l(() => {
    Se();
  }),
  Qe = l(() => {
    (Xe(),
      ($e = { highlight: "highlight", click: "play", yes1: "yes1" }),
      (Le = Object.keys($e).reduce((e, t) => ((e[t] = () => Pe($e[t])), e), {})),
      (De = { ...Le, sound: Pe }));
  }),
  Ze = l(() => {
    (() => {
      let e = 0;
      return () => ++e;
    })();
  }),
  Ke = l(() => {
    Ve = { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 };
  }),
  Ye = l(() => {
    (Oe(),
      (Fe = () => {
        const e = /* @__PURE__ */ new Set(),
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
      }),
      (ze = {
        onTextureFrozen: Ce("self.onTextureFrozen"),
        onTextureReady: Ce("self.onTextureReady"),
        onDomBuilt: Ce("self.onDomBuilt"),
        onLoaded: Ce("self.onLoaded"),
        onHitTest: Fe(),
        onDisplayChanged: Ce("self.onShowingStatusChanged"),
        onFocusUpdated: Ce("self.onFocusChanged"),
        onExternalPaddingsUpdated: Ce("self.onPaddingsUpdated"),
        children: {
          onAdded: Ce("children.onAdded"),
          onLoaded: Ce("children.onLoaded"),
          onRemoved: Ce("children.onRemoved"),
          onAttached: Ce("children.onAttached"),
          onTextureReady: Ce("children.onTextureReady"),
          onRequestPosition: Ce("children.requestPosition"),
        },
      }));
  });
function Je(e) {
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
var et,
  tt,
  nt = l(() => {
    ((Be = {
      undefined: 0,
      tooltip: 1,
      popover: 2,
      contextMenu: 4,
      move: 16,
      close: 32,
      minimize: 64,
    }),
      (Ue = (e) => {
        const t = [];
        for (const [n, r] of Object.entries(e)) {
          const e = Je(r);
          void 0 !== e && t.push({ __Type: "GFValueProxy", name: n, ...e });
        }
        return t;
      }),
      (He = (e, t) => {
        const n = "GFViewEventProxy";
        if (void 0 !== t) {
          const { args: r, ...s } = t;
          return void 0 !== r
            ? viewEnv.handleViewEvent({ __Type: n, type: e, ...s, arguments: Ue(r) })
            : viewEnv.handleViewEvent({ __Type: n, type: e, ...s });
        }
        return viewEnv.handleViewEvent({ __Type: n, type: e });
      }),
      (We = /* @__PURE__ */ new Map()),
      (qe = /* @__PURE__ */ new Map()),
      (Ge = {
        close(e) {
          He("popover" === e ? Be.popover : Be.close);
        },
        closeView() {
          He(Be.close);
        },
        minimize() {
          He(Be.minimize);
        },
        move(e) {
          He(Be.move, { isMouseEvent: !0, on: e });
        },
        popover: {
          open({
            contentID: e,
            decoratorID: t = 0,
            targetID: n,
            direction: r,
            boundingBox: s,
            args: o,
          }) {
            var a;
            He(Be.popover, {
              contentID: e,
              decoratorID: t,
              targetID: n,
              direction: r,
              bbox:
                ((a = s),
                { __Type: "GFBoundingBox", x: a.x, y: a.y, width: a.width, height: a.height }),
              on: !0,
              isMouseEvent: !0,
              args: o,
            });
          },
          close() {
            He(Be.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, n = 0, r) {
            (He(Be.tooltip, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: r,
            }),
              We.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (He(Be.tooltip, { contentID: t, decoratorID: n, targetID: e, on: !1 }),
              We.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(We.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, n = 0, r) {
            (He(Be.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: r,
            }),
              qe.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (He(Be.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              on: !1,
              isMouseEvent: !1,
            }),
              qe.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(qe.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
      }));
  });
function rt(e) {
  e.forEach((e) => {
    const t = tt.get(e);
    t && t.forEach((e) => e(et.added));
  });
}
function st(e) {
  e.forEach((e) => {
    const t = tt.get(e);
    t && t.forEach((e) => e(et.removed));
  });
}
var ot = l(() => {
  ((et = { added: { type: "added" }, removed: { type: "removed" } }),
    (tt = /* @__PURE__ */ new Map()),
    (() => {
      let e = !1;
      return function () {
        if (e && 0 === tt.size)
          return (
            engine.off("subViews.onAdded", rt),
            engine.off("subViews.onRemoved", st),
            void (e = !1)
          );
        !1 === e &&
          tt.size > 0 &&
          (engine.on("subViews.onAdded", rt), engine.on("subViews.onRemoved", st), (e = !0));
      };
    })());
});
var at,
  it = l(() => {
    (Xe(),
      Ze(),
      Ke(),
      Ye(),
      nt(),
      ot(),
      Object.keys(Ve).reduce(
        (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === Ve[t]), e),
        {},
      ));
  });
function lt(e) {
  const t = { callbacks: /* @__PURE__ */ new Map(), callbackId: void 0 };
  function n(e, ...n) {
    const r = t.callbacks.get(e);
    if (r) for (let t = 0; t < r.length; t++) r[t](...n);
  }
  return function (r, s) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, n));
    const o = (function (e) {
      const n = t.callbacks.get(e);
      if (n) return n;
      const r = [];
      return (t.callbacks.set(e, r), r);
    })(r);
    return (
      -1 === o.indexOf(s) && o.push(s),
      () =>
        (function (r, s) {
          const o = t.callbacks.get(r);
          if (!o) return console.warn(`Can't unsubscribe ${r} because no subscribers was found`);
          const a = o.indexOf(s);
          if (a < 0)
            return console.warn(`Can't unsubscribe ${String(r)} because callback was not found`);
          (o.splice(a, 1),
            0 === o.length && t.callbacks.delete(r),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, n), (t.callbackId = void 0)));
        })(r, s)
    );
  };
}
var ct = l(() => {
    (window.sharedLayout,
      {
        nodeAdded: lt(
          (at = {
            NodeAdded: "layoutNodeAdded",
            NodeUpdated: "layoutNodeUpdated",
            NodeRemoved: "layoutNodeRemoved",
          }).NodeAdded,
        ),
        nodeUpdated: lt(at.NodeUpdated),
        nodeRemoved: lt(at.NodeRemoved),
      });
  }),
  ut = l(() => {
    (xe(), Ne(), Xe(), Qe(), it(), ct());
  }),
  dt = l(() => {
    (ut(), ct());
  });
var ht,
  ft,
  pt = l(() => {}),
  mt = l(() => {
    ht = class {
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
function gt(
  { initializer: e = !0, rootId: t = 0, getRoot: n = ft, context: r = "model" } = {},
  { name: s = "DataLayer" } = {},
) {
  const o = /* @__PURE__ */ new Map(),
    a = { subscribersNotified: new ht() },
    i = engine.whenReady.then(() => {
      function e(e, t, n) {
        (n.forEach((n) => {
          const r = o.get(n);
          void 0 !== r && r(e, t);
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
      return r.split(".").reduce((e, t) => e[t], e);
    } catch (e) {
      throw new Error(`Failure get root of ${s}. Root id: ${t}. Context: ${r}`);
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
    } catch (o) {
      throw new Error(`Failure readByPath in ${s}. Root id: ${t}. Context: ${r}:\n${o}\n`);
    }
  };
  function u(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? o.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, s) => {
      const a = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof s ? `${r}.${s}` : r, t, !0);
      return (o.set(a, n), e && n(c(s), []), a);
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
      if (0 === t || window.subViews.ids().includes(t)) for (const e of o.keys()) u(e);
      i.then((e) => e());
    },
    unsubscribe: u,
    events: a,
  };
}
var bt = l(() => {
  (dt(), mt(), (ft = (e) => (0 === e ? window : window.subViews.get(e))));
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
var vt,
  yt,
  xt,
  wt = l(() => {
    mt();
  }),
  kt = l(() => {
    (bt(), wt());
  }),
  Et = l(() => {});
function Tt(e, { shallow: t = !0, depth: n = 0, maxDepth: r = 32 } = {}) {
  const s = e,
    o = typeof e;
  if (n > r) throw new Error(`Too deeply nested to copy. Max is ${r}.`);
  if (vt.has(o)) return s;
  if ("function" === o) return;
  if (null === s) return s;
  const a = { depth: n + 1, maxDepth: r };
  if (Array.isArray(s)) return s.map((e) => Tt(e, a));
  if ("object" === o) {
    const r = s.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === r) return e.map((e) => Tt(e.value, a));
    if ("Dict" === r) return;
    if ("UNKNOWN" === r) return;
    if (r.includes(":ViewModel:") || "Object" === r) {
      if (t && 0 === n) {
        const e = {};
        for (const t in s) {
          const n = s[t];
          yt.has(typeof n) && (e[t] = n);
        }
        return e;
      }
      {
        const e = {};
        for (const t in s) {
          const n = s[t],
            r = n?.constructor?.name ?? "UNKNOWN";
          xt.has(r) || "function" == typeof n || (e[t] = Tt(n, a));
        }
        return e;
      }
    }
    const o = {};
    for (const e of Object.keys(s)) "function" != typeof s[e] && (o[e] = Tt(s[e], a));
    return o;
  }
  return (console.error("Incorrect value to clone model", s), s);
}
var It = l(() => {
    ((vt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (yt = new Set(["number", "string", "boolean", "bigint"])),
      (xt = new Set(["Dict"])));
  }),
  Nt = l(() => {}),
  Ct = l(() => {}),
  Ot = l(() => {}),
  Rt = l(() => {}),
  Mt = l(() => {}),
  jt = l(() => {}),
  At = l(() => {
    (Nt(), Ct(), Ot(), Rt(), Mt(), jt());
  });
var St = l(() => {});
function Pt() {}
function $t(e) {
  return e;
}
function Lt() {
  return !1;
}
function Dt() {
  throw new Error("Unreachable absurd brach");
}
var Vt,
  Ft = l(() => {});
function zt(e, t, n, r) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r));
}
var Bt = l(() => {
  Vt = class {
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
var Ut = l(() => {
  Ft();
});
var Ht = l(() => {});
var Wt,
  qt,
  Gt = l(() => {
    ("symbol" != typeof Symbol.dispose &&
      Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
      "symbol" != typeof Symbol.asyncDispose &&
        Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }));
  }),
  Xt = l(() => {
    !(function () {
      if (!self.fetch) {
        ((a.prototype.append = function (e, t) {
          ((e = s(e)), (t = o(t)));
          var n = this.map[e];
          (n || ((n = []), (this.map[e] = n)), n.push(t));
        }),
          (a.prototype.delete = function (e) {
            delete this.map[s(e)];
          }),
          (a.prototype.get = function (e) {
            var t = this.map[s(e)];
            return t ? t[0] : null;
          }),
          (a.prototype.getAll = function (e) {
            return this.map[s(e)] || [];
          }),
          (a.prototype.has = function (e) {
            return this.map.hasOwnProperty(s(e));
          }),
          (a.prototype.set = function (e, t) {
            this.map[s(e)] = [o(t)];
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
          r = !(
            "undefined" == typeof window ||
            !window.ActiveXObject ||
            (window.XMLHttpRequest && new XMLHttpRequest().dispatchEvent)
          );
        (u.call(d.prototype),
          u.call(p.prototype),
          (self.Headers = a),
          (self.Request = d),
          (self.Response = p),
          (self.fetch = function (t, n) {
            var s;
            return (
              (s = d.prototype.isPrototypeOf(t) && !n ? t : new d(t, n)),
              new fetch.Promise(function (t, n) {
                var o = (function () {
                  return r && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                    ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                    : new XMLHttpRequest();
                })();
                function a() {
                  if (4 === o.readyState) {
                    var e = 1223 === o.status ? 204 : o.status;
                    if (e < 100 || e > 599)
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    else {
                      var r = {
                        status: e,
                        statusText: o.statusText,
                        headers: f(o),
                        url:
                          "responseURL" in o
                            ? o.responseURL
                            : /^X-Request-URL:/m.test(o.getAllResponseHeaders())
                              ? o.getResponseHeader("X-Request-URL")
                              : void 0,
                      };
                      t(new p("response" in o ? o.response : o.responseText, r));
                    }
                  }
                }
                ("cors" === s.credentials && (o.withCredentials = !0),
                  (o.onreadystatechange = a),
                  self.usingActiveXhr ||
                    ((o.onload = a),
                    (o.onerror = function () {
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    })),
                  o.open(s.method, s.url, !0),
                  "responseType" in o && e && (o.responseType = "blob"),
                  s.headers.forEach(function (e, t) {
                    t.forEach(function (t) {
                      o.setRequestHeader(e, t);
                    });
                  }),
                  o.send(void 0 === s._bodyInit ? null : s._bodyInit));
              })
            );
          }),
          (fetch.Promise = self.Promise),
          (self.fetch.polyfill = !0));
      }
      function s(e) {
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
              return this.text().then(h);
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
        var r, s;
        if (
          ((t = t || {}),
          (this.url = e),
          (this.credentials = t.credentials || "omit"),
          (this.headers = new a(t.headers)),
          (this.method =
            ((r = t.method || "GET"), (s = r.toUpperCase()), n.indexOf(s) > -1 ? s : r)),
          (this.mode = t.mode || null),
          (this.referrer = null),
          ("GET" === this.method || "HEAD" === this.method) && t.body)
        )
          throw new TypeError("Body not allowed for GET or HEAD requests");
        this._initBody(t.body);
      }
      function h(e) {
        var t = new FormData();
        return (
          e
            .trim()
            .split("&")
            .forEach(function (e) {
              if (e) {
                var n = e.split("="),
                  r = n.shift().replace(/\+/g, " "),
                  s = n.join("=").replace(/\+/g, " ");
                t.append(decodeURIComponent(r), decodeURIComponent(s));
              }
            }),
          t
        );
      }
      function f(e) {
        var t = new a();
        return (
          e
            .getAllResponseHeaders()
            .trim()
            .split("\n")
            .forEach(function (e) {
              var n = e.trim().split(":"),
                r = n.shift().trim(),
                s = n.join(":").trim();
              t.append(r, s);
            }),
          t
        );
      }
      function p(e, t) {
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
  Qt = l(() => {
    (Xt(), (Wt = fetch));
  });
function Zt(e, t) {
  return e.reduce((e, n) => ({ ...e, [`${t}_${n}`.toUpperCase()]: `${t}${n}` }), {});
}
var Kt = l(() => {
    var e;
    ((qt = {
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
      new Set(Object.values(qt)));
  }),
  Yt = l(() => {}),
  Jt = l(() => {});
function en(e, t) {
  return Array.isArray(e) ? e.map(t) : e.map((e, n, r) => t(e?.value, n, r));
}
var tn = l(() => {
    Ft();
  }),
  nn = l(() => {
    tn();
  }),
  rn = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  sn = l(() => {
    rn();
  }),
  on = l(() => {}),
  an = l(() => {}),
  ln = l(() => {}),
  cn = l(() => {}),
  un = l(() => {}),
  dn = l(() => {}),
  hn = l(() => {}),
  fn = l(() => {}),
  pn = l(() => {});
function mn(e, t) {
  e || console.error(t || "Assertion failed");
}
var gn,
  bn,
  _n,
  vn = l(() => {
    mn.log = function (e, t) {
      e || console.error(t || "Assertion failed");
    };
  }),
  yn = l(() => {
    vn();
  }),
  xn = l(() => {}),
  wn = l(() => {}),
  kn = l(() => {}),
  En = l(() => {}),
  Tn = l(() => {}),
  In = l(() => {}),
  Nn = l(() => {}),
  Cn = l(() => {}),
  On = l(() => {});
var Rn,
  Mn,
  jn = l(() => {
    (ne(),
      (gn = ["I", "IV", "V", "IX", "X", "XL", "L", "XC", "C", "CD", "D", "CM", "M"]),
      (bn = [1, 4, 5, 9, 10, 40, 50, 90, 100, 400, 500, 900, 1e3]),
      (_n = [void 0, "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]),
      ["ko", "no"].includes(t.resolve("langCode")));
  }),
  An = l(() => {}),
  Sn = l(() => {}),
  Pn = l(() => {}),
  $n = l(() => {}),
  Ln = l(() => {}),
  Dn = l(() => {}),
  Vn = l(() => {});
function Fn(e) {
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
function zn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
      );
  for (const [r] of n) t.push(r);
  return t;
}
function Bn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
      );
  for (const [r] of n) t.push(r);
  return t;
}
function Un(e) {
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
}
function Hn(e) {
  return e.split(" ");
}
var Wn,
  qn = l(() => {
    ((Rn = { zh_cn: Fn, zh_sg: Fn, zh_tw: Fn, ja: zn, ko: Bn, th: Un }),
      (Mn = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Gn = l(() => {}),
  Xn = l(() => {
    (ie(),
      ue(),
      kt(),
      Et(),
      It(),
      At(),
      St(),
      dt(),
      Ft(),
      Bt(),
      Ut(),
      Ht(),
      Gt(),
      Qt(),
      Kt(),
      nn(),
      sn(),
      Jt(),
      on(),
      an(),
      ln(),
      cn(),
      un(),
      dn(),
      hn(),
      Yt(),
      fn(),
      pn(),
      yn(),
      vn(),
      mt(),
      ye(),
      xn(),
      wn(),
      kn(),
      En(),
      Tn(),
      In(),
      pt(),
      Nn(),
      Cn(),
      On(),
      jn(),
      Te(),
      we(),
      An(),
      Sn(),
      Pn(),
      $n(),
      Ln(),
      Dn(),
      Vn(),
      qn(),
      Gn());
  });
function Qn() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}
var Zn,
  Kn = l(() => {
    (re(),
      Xn(),
      (Wn = { overview: Z, teamsStatistics: K, progression: Y, financialReport: J }),
      Object.values(Wn));
  }),
  Yn = l(() => {
    Zn = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  });
var Jn = l(() => {});
function er(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const n = document.styleSheets.item(t);
    if (n.ownerNode === e) return n;
  }
}
function tr(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function nr(e) {
  const [t, n] = (function (e) {
      const t = `css-plugin-${e.replaceAll("/", "_").replaceAll(":", "").replaceAll(".", "_")}`,
        n = document.querySelector(`#${t}`);
      if (n instanceof HTMLLinkElement) return [n, !1];
      const r = document.createElement("link");
      return (
        (r.crossOrigin = "anonymous"),
        (r.href = e),
        (r.rel = "stylesheet"),
        (r.id = t),
        document.head.appendChild(r),
        [r, !0]
      );
    })(e),
    r = (function () {
      let e = Dt,
        t = Dt;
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
    })(),
    s = document.createElement("style");
  document.body.appendChild(s);
  const o = new Vt();
  return (
    n
      ? o.add(
          zt(t, "load", () => {
            r.resolve(t);
          }),
        )
      : Wt(e)
          .then((e) => e.text())
          .then((e) => {
            const n = er(t);
            if (!n) throw new Error(`Can't find sheets for ${t}`);
            (tr(n),
              (function (e, t) {
                const n = (function (e) {
                  const t = [];
                  let n = 0,
                    r = 0,
                    s = !1,
                    o = !1;
                  for (let a = 0; a < e.length; a++) {
                    const i = e[a],
                      l = e[a + 1];
                    if (o || "/" !== i || "*" !== l) {
                      if (s && "*" === i && "/" === l) ((s = !1), a++, (n = a + 1));
                      else if (
                        !s &&
                        (o || "@" !== i || ((o = !0), (r = 0)),
                        "{" === i && r++,
                        "}" === i && r--,
                        "}" === i && 0 === r)
                      ) {
                        if (o) (t.push(e.substring(n, a + 1)), (o = !1));
                        else {
                          let r = n;
                          for (; "\n" === e[r] || " " === e[r];) r++;
                          t.push(e.substring(r, a + 1));
                        }
                        n = a + 1;
                      }
                    } else ((s = !0), a++);
                  }
                  return t.filter((e) => {
                    const t = e.trim();
                    return "" !== t && !t.startsWith("/*");
                  });
                })(e);
                for (const r of n) t.insertRule(r, t.cssRules.length);
              })(e, n),
              r.resolve(t));
          })
          .catch(r.reject),
    o
      .add(
        zt(t, "error", (t) => {
          (console.error(t), r.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const n = er(t);
          if (!n)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          tr(n);
        })(e, t);
      }),
    { promise: r, link: t, cleanup: o.dispose }
  );
}
var rr,
  sr,
  or,
  ar,
  ir = l(() => {
    (Xn(), Jn());
  }),
  lr = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  cr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  ur = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  dr = l(() => {
    ((rr = /* @__PURE__ */ u(lr(), 1)),
      (sr = (e) => {
        const t = (0, rr.useRef)(void 0);
        return (
          (0, rr.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  hr = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  fr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  });
function pr(e) {
  const t = (0, or.useRef)(e);
  return (
    (0, or.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, or.useCallback)((...e) => (0, t.current)(...e), ar)
  );
}
var mr,
  gr = l(() => {
    ((or = /* @__PURE__ */ u(lr(), 1)), (ar = []));
  }),
  br = l(() => {
    /* @__PURE__ */ (u(lr(), 1), gr());
  }),
  _r = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn(), br());
  }),
  vr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  yr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  xr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  });
var wr,
  kr,
  Er,
  Tr,
  Ir,
  Nr,
  Cr,
  Or,
  Rr,
  Mr,
  jr,
  Ar,
  Sr,
  Pr = l(() => {
    mr = /* @__PURE__ */ u(lr(), 1);
  }),
  $r = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Pr());
  }),
  Lr = l(() => {
    /* @__PURE__ */ (u(lr(), 1), gr());
  }),
  Dr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Vr = l(() => {
    Xn();
  }),
  Fr = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  }),
  zr = l(() => {
    ((wr = /* @__PURE__ */ u(lr(), 1)), Xn(), Vi(), Vr(), Fr(), (0, wr.createContext)(void 0));
  }),
  Br = l(() => {
    zr();
  }),
  Ur = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn(), Br());
  }),
  Hr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Wr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  });
function qr(e, t) {
  Sr ? (t.delete(e), e(0)) : (t.add(e), Gr());
}
function Gr() {
  jr < 0 && ((jr = 0), "demand" !== Er.frameLoop && Mr(Xr));
}
function Xr() {
  ~jr && (Mr(Xr), Er.batchedUpdates(Qr));
}
function Qr() {
  const e = jr;
  jr = Er.now();
  const t = Rr(jr);
  (t && (Kr(Or.splice(0, t), (e) => e.handler()), (Ar -= t)),
    Ar
      ? (Ir.flush(),
        kr.flush(e ? Math.min(64, jr - e) : 16.667),
        Nr.flush(),
        Tr.flush(),
        Cr.flush())
      : (jr = -1));
}
function Zr() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(n) {
      ((Ar += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((Ar -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (Ar -= t.size),
        Kr(t, (t) => t(n) && e.add(t)),
        (Ar += e.size),
        (t = e));
    },
  };
}
function Kr(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      Er.catch(n);
    }
  });
}
var Yr,
  Jr,
  es,
  ts,
  ns,
  rs,
  ss,
  os,
  as,
  is,
  ls,
  cs,
  us,
  ds,
  hs,
  fs,
  ps,
  ms,
  gs,
  bs,
  _s,
  vs,
  ys,
  xs,
  ws,
  ks,
  Es,
  Ts,
  Is,
  Ns,
  Cs,
  Os,
  Rs,
  Ms,
  js,
  As,
  Ss,
  Ps,
  $s,
  Ls,
  Ds,
  Vs,
  Fs,
  zs,
  Bs,
  Us,
  Hs,
  Ws,
  qs,
  Gs,
  Xs,
  Qs,
  Zs,
  Ks,
  Ys,
  Js,
  eo,
  to,
  no,
  ro,
  so,
  oo,
  ao,
  io,
  lo,
  co,
  uo,
  ho,
  fo,
  po = l(() => {
    ((kr = Zr()),
      (Er = (e) => qr(e, kr)),
      (Tr = Zr()),
      (Er.write = (e) => qr(e, Tr)),
      (Ir = Zr()),
      (Er.onStart = (e) => qr(e, Ir)),
      (Nr = Zr()),
      (Er.onFrame = (e) => qr(e, Nr)),
      (Cr = Zr()),
      (Er.onFinish = (e) => qr(e, Cr)),
      (Or = []),
      (Er.setTimeout = (e, t) => {
        const n = Er.now() + t,
          r = () => {
            const e = Or.findIndex((e) => e.cancel == r);
            (~e && Or.splice(e, 1), (Ar -= ~e ? 1 : 0));
          },
          s = { time: n, handler: e, cancel: r };
        return (Or.splice(Rr(n), 0, s), (Ar += 1), Gr(), s);
      }),
      (Rr = (e) => ~(~Or.findIndex((t) => t.time > e) || ~Or.length)),
      (Er.cancel = (e) => {
        (Ir.delete(e), Nr.delete(e), Cr.delete(e), kr.delete(e), Tr.delete(e));
      }),
      (Er.sync = (e) => {
        ((Sr = !0), Er.batchedUpdates(e), (Sr = !1));
      }),
      (Er.throttle = (e) => {
        let t;
        function n() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function r(...e) {
          ((t = e), Er.onStart(n));
        }
        return (
          (r.handler = e),
          (r.cancel = () => {
            (Ir.delete(n), (t = null));
          }),
          r
        );
      }),
      (Mr = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (Er.use = (e) => (Mr = e)),
      (Er.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (Er.batchedUpdates = (e) => e()),
      (Er.catch = console.error),
      (Er.frameLoop = "always"),
      (Er.advance = () => {
        "demand" !== Er.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : Qr();
      }),
      (jr = -1),
      (Ar = 0),
      (Sr = !1));
  });
function mo() {}
function go(e, t, n) {
  if (is.arr(e)) for (let r = 0; r < e.length; r++) t.call(n, e[r], `${r}`);
  else for (const r in e) e.hasOwnProperty(r) && t.call(n, e[r], r);
}
function bo() {
  (bs.forEach(_o), bs.clear(), Er(yo));
}
function _o(e) {
  _s.includes(e) || vo(e);
}
function vo(e) {
  _s.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(_s, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function yo(e) {
  const t = vs;
  for (let n = 0; n < _s.length; n++) {
    const r = _s[n];
    ((ys = r.priority), r.idle || (ms(r), r.advance(e), r.idle || t.push(r)));
  }
  return ((ys = 0), ((vs = _s).length = 0), (_s = t).length > 0);
}
function xo(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function wo(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function ko(e, t, n) {
  const r = n < 0.5 ? n * (1 + t) : n + t - n * t,
    s = 2 * n - r,
    o = wo(s, r, e + 1 / 3),
    a = wo(s, r, e),
    i = wo(s, r, e - 1 / 3);
  return (Math.round(255 * o) << 24) | (Math.round(255 * a) << 16) | (Math.round(255 * i) << 8);
}
function Eo(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function To(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function Io(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function No(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function Co(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = js.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : fs && void 0 !== fs[e]
          ? fs[e]
          : (t = Is.exec(e))
            ? ((Eo(t[1]) << 24) | (Eo(t[2]) << 16) | (Eo(t[3]) << 8) | 255) >>> 0
            : (t = Ns.exec(e))
              ? ((Eo(t[1]) << 24) | (Eo(t[2]) << 16) | (Eo(t[3]) << 8) | Io(t[4])) >>> 0
              : (t = Rs.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = As.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = Ms.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Cs.exec(e))
                      ? (255 | ko(To(t[1]), No(t[2]), No(t[3]))) >>> 0
                      : (t = Os.exec(e))
                        ? (ko(To(t[1]), No(t[2]), No(t[3])) | Io(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function Oo(e, t) {
  const n = e[Hs];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function Ro(e, t) {
  if (e[Us]) {
    let n = e[Hs];
    (n || Qs(e, Hs, (n = /* @__PURE__ */ new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function Mo(e, t) {
  const n = e[Hs];
  if (n && n.has(t)) {
    const r = n.size - 1;
    (r ? n.delete(t) : (e[Hs] = null), e.observerRemoved && e.observerRemoved(r, t));
  }
}
function jo(e) {
  return is.str(e) && ("#" == e[0] || /\d/.test(e) || (!us() && eo.test(e)) || e in (fs || {}));
}
var Ao,
  So,
  Po,
  $o,
  Lo,
  Do,
  Vo,
  Fo,
  zo,
  Bo,
  Uo,
  Ho,
  Wo,
  qo,
  Go,
  Xo,
  Qo,
  Zo,
  Ko = l(() => {
    (po(),
      /* @__PURE__ */ u(lr(), 1),
      (Yr = /* @__PURE__ */ u(lr(), 1)),
      (Jr = /* @__PURE__ */ u(lr(), 1)),
      (es = /* @__PURE__ */ u(lr(), 1)),
      (ts = /* @__PURE__ */ u(lr(), 1)),
      (ns = /* @__PURE__ */ u(lr(), 1)),
      /* @__PURE__ */ u(lr(), 1),
      /* @__PURE__ */ u(lr(), 1),
      (rs = Object.defineProperty),
      (ss = (e, t) => {
        for (var n in t) rs(e, n, { get: t[n], enumerable: !0 });
      }),
      ss((os = {}), {
        assign: () => gs,
        colors: () => fs,
        createStringInterpolator: () => ds,
        skipAnimation: () => ps,
        to: () => hs,
        willAdvance: () => ms,
      }),
      (as = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (is = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (ls = (e, t) => e.forEach(t)),
      (cs = (e) => (is.und(e) ? [] : is.arr(e) ? e : [e])),
      (us = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (fs = null),
      (ps = !1),
      (ms = mo),
      (gs = (e) => {
        (e.to && (hs = e.to),
          e.now && (Er.now = e.now),
          void 0 !== e.colors && (fs = e.colors),
          null != e.skipAnimation && (ps = e.skipAnimation),
          e.createStringInterpolator && (ds = e.createStringInterpolator),
          e.requestAnimationFrame && Er.use(e.requestAnimationFrame),
          e.batchedUpdates && (Er.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (ms = e.willAdvance),
          e.frameLoop && (Er.frameLoop = e.frameLoop));
      }),
      (bs = /* @__PURE__ */ new Set()),
      (_s = []),
      (vs = []),
      (ys = 0),
      (xs = {
        get idle() {
          return !bs.size && !_s.length;
        },
        start(e) {
          ys > e.priority ? (bs.add(e), Er.onStart(bo)) : (_o(e), Er(yo));
        },
        advance: yo,
        sort(e) {
          if (ys) Er.onFrame(() => xs.sort(e));
          else {
            const t = _s.indexOf(e);
            ~t && (_s.splice(t, 1), vo(e));
          }
        },
        clear() {
          ((_s = []), bs.clear());
        },
      }),
      (ws = (e, t, n) => Math.min(Math.max(n, e), t)),
      (ks = {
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
      (Ts = (Es = "[-+]?\\d*\\.?\\d+") + "%"),
      (Is = new RegExp("rgb" + xo(Es, Es, Es))),
      (Ns = new RegExp("rgba" + xo(Es, Es, Es, Es))),
      (Cs = new RegExp("hsl" + xo(Es, Ts, Ts))),
      (Os = new RegExp("hsla" + xo(Es, Ts, Ts, Es))),
      (Rs = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Ms = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (js = /^#([0-9a-fA-F]{6})$/),
      (As = /^#([0-9a-fA-F]{8})$/),
      (Ss = (e, t, n) => {
        if (is.fun(e)) return e;
        if (is.arr(e)) return Ss({ range: e, output: t, extrapolate: n });
        if (is.str(e.output[0])) return ds(e);
        const r = e,
          s = r.output,
          o = r.range || [0, 1],
          a = r.extrapolateLeft || r.extrapolate || "extend",
          i = r.extrapolateRight || r.extrapolate || "extend",
          l = r.easing || ((e) => e);
        return (e) => {
          const t = (function (e, t) {
            for (var n = 1; n < t.length - 1 && !(t[n] >= e); ++n);
            return n - 1;
          })(e, o);
          return (function (e, t, n, r, s, o, a, i, l) {
            let c = l ? l(e) : e;
            if (c < t) {
              if ("identity" === a) return c;
              "clamp" === a && (c = t);
            }
            if (c > n) {
              if ("identity" === i) return c;
              "clamp" === i && (c = n);
            }
            return r === s
              ? r
              : t === n
                ? e <= t
                  ? r
                  : s
                : (t === -1 / 0 ? (c = -c) : n === 1 / 0 ? (c -= t) : (c = (c - t) / (n - t)),
                  (c = o(c)),
                  r === -1 / 0 ? (c = -c) : s === 1 / 0 ? (c += r) : (c = c * (s - r) + r),
                  c);
          })(e, o[t], o[t + 1], s[t], s[t + 1], l, a, i, r.map);
        };
      }),
      (Ps =
        (e, t = "end") =>
        (n) => {
          const r = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
          return ws(0, 1, ("end" === t ? Math.floor(r) : Math.ceil(r)) / e);
        }),
      (Ls = 1.525 * ($s = 1.70158)),
      (Ds = $s + 1),
      (Vs = (2 * Math.PI) / 3),
      (Fs = (2 * Math.PI) / 4.5),
      (Bs = {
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
        easeInBack: (e) => Ds * e * e * e - $s * e * e,
        easeOutBack: (e) => 1 + Ds * Math.pow(e - 1, 3) + $s * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - Ls)) / 2
            : (Math.pow(2 * e - 2, 2) * ((Ls + 1) * (2 * e - 2) + Ls) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * Vs),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * Vs) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * Fs)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * Fs)) / 2 + 1,
        easeInBounce: (e) => 1 - zs(1 - e),
        easeOutBounce: (zs = (e) => {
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
        easeInOutBounce: (e) => (e < 0.5 ? (1 - zs(1 - 2 * e)) / 2 : (1 + zs(2 * e - 1)) / 2),
        steps: Ps,
      }),
      (Us = Symbol.for("FluidValue.get")),
      (Hs = Symbol.for("FluidValue.observers")),
      (Ws = (e) => Boolean(e && e[Us])),
      (qs = (e) => (e && e[Us] ? e[Us]() : e)),
      (Gs = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          Xs(this, e);
        }
      }),
      (Xs = (e, t) => Qs(e, Us, t)),
      (Qs = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (Zs = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (Ks =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (Ys = new RegExp(`(${Zs.source})(%|[a-z]+)`, "i")),
      (Js = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (eo = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (to = (e) => {
        const [t, n] = no(e);
        if (!t || us()) return e;
        const r = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (r) return r.trim();
        if (n && n.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
          return t || e;
        }
        return n && eo.test(n) ? to(n) : n || e;
      }),
      (no = (e) => {
        const t = eo.exec(e);
        if (!t) return [,];
        const [, n, r] = t;
        return [n, r];
      }),
      (so = (e, t, n, r, s) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${s})`),
      (oo = (e) => {
        ro || (ro = fs ? new RegExp(`(${Object.keys(fs).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => qs(e).replace(eo, to).replace(Ks, Co).replace(ro, Co)),
          n = t.map((e) => e.match(Zs).map(Number)),
          r = n[0]
            .map((e, t) =>
              n.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => Ss({ ...e, output: t }));
        return (e) => {
          const n = !Ys.test(t[0]) && t.find((e) => Ys.test(e))?.replace(Zs, "");
          let s = 0;
          return t[0].replace(Zs, () => `${r[s++](e)}${n || ""}`).replace(Js, so);
        };
      }),
      (ao = "react-spring: "),
      (lo = (io = (e) => {
        const t = e;
        let n = !1;
        if ("function" != typeof t) throw new TypeError(`${ao}once requires a function parameter`);
        return (...e) => {
          n || (t(...e), (n = !0));
        };
      })(console.warn)),
      io(console.warn),
      (co = us() ? es.useEffect : es.useLayoutEffect),
      (uo = () => {
        const e = (0, Jr.useRef)(!1);
        return (
          co(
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
      (ho = (e) => (0, ns.useEffect)(e, fo)),
      (fo = []));
  });
function Yo(e) {
  return (jo(e) ? Bo : zo).create(e);
}
var Jo,
  ea,
  ta,
  na,
  ra,
  sa,
  oa,
  aa,
  ia = l(() => {
    (Ko(),
      (Ao = /* @__PURE__ */ u(lr(), 1)),
      (So = /* @__PURE__ */ u(lr(), 1)),
      (Po = Symbol.for("Animated:node")),
      ($o = (e) => !!e && e[Po] === e),
      (Lo = (e) => e && e[Po]),
      (Do = (e, t) => as(e, Po, t)),
      (Vo = (e) => e && e[Po] && e[Po].getPayload()),
      (Fo = class {
        constructor() {
          Do(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (zo = class extends Fo {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            is.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new zo(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            is.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            is.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (Bo = class extends zo {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = Ss({ output: [e, e] })));
        }
        static create(e) {
          return new Bo(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (is.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = Ss({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (Uo = { dependencies: null }),
      (Ho = class extends Fo {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            go(this.source, (n, r) => {
              $o(n) ? (t[r] = n.getValue(e)) : Ws(n) ? (t[r] = qs(n)) : e || (t[r] = n);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && ls(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (go(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          Uo.dependencies && Ws(e) && Uo.dependencies.add(e);
          const t = Vo(e);
          t && ls(t, (e) => this.add(e));
        }
      }),
      (Wo = class extends Ho {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new Wo(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
            : (super.setValue(e.map(Yo)), !0);
        }
      }),
      (qo = (e, t) => {
        const n = !is.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, So.forwardRef)((r, s) => {
          const o = (0, So.useRef)(null),
            a =
              n &&
              (0, So.useCallback)(
                (e) => {
                  o.current = (function (e, t) {
                    return (e && (is.fun(e) ? e(t) : (e.current = t)), t);
                  })(s, e);
                },
                [s],
              ),
            [i, l] = (function (e, t) {
              const n = /* @__PURE__ */ new Set();
              return (
                (Uo.dependencies = n),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new Ho(e)),
                (Uo.dependencies = null),
                [e, n]
              );
            })(r, t),
            c = (function () {
              const e = (0, Yr.useState)()[1],
                t = uo();
              return () => {
                t.current && e(Math.random());
              };
            })(),
            u = () => {
              const e = o.current;
              (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && c());
            },
            d = new Go(u, l),
            h = (0, So.useRef)();
          (co(
            () => (
              (h.current = d),
              ls(l, (e) => Ro(e, d)),
              () => {
                h.current &&
                  (ls(h.current.deps, (e) => Mo(e, h.current)), Er.cancel(h.current.update));
              }
            ),
          ),
            (0, So.useEffect)(u, []),
            ho(() => () => {
              const e = h.current;
              ls(e.deps, (t) => Mo(t, e));
            }));
          const f = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return Ao.createElement(e, { ...f, ref: a });
        });
      }),
      (Go = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && Er.write(this.update);
        }
      }),
      (Xo = Symbol.for("AnimatedComponent")),
      (Qo = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: n = (e) => new Ho(e),
          getComponentProps: r = (e) => e,
        } = {},
      ) => {
        const s = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: r },
          o = (e) => {
            const t = Zo(e) || "Anonymous";
            return (
              ((e = is.str(e)
                ? o[e] || (o[e] = qo(e, s))
                : e[Xo] || (e[Xo] = qo(e, s))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          go(e, (t, n) => {
            (is.arr(e) && (n = Zo(t)), (o[n] = o(t)));
          }),
          { animated: o }
        );
      }),
      (Zo = (e) =>
        is.str(e)
          ? e
          : e && is.str(e.displayName)
            ? e.displayName
            : (is.fun(e) && e.name) || null));
  }),
  la = l(() => {});
function ca(e) {
  return !1 !== e.idle;
}
function ua(e) {
  return !e.size || Array.from(e).every(ca);
}
function da(e) {
  e.idle ||
    ((e.idle = !0),
    ls(Vo(e), (e) => {
      e.done = !0;
    }),
    Oo(e, { type: "idle", parent: e }));
}
var ha,
  fa,
  pa,
  ma,
  ga,
  ba,
  _a,
  va,
  ya,
  xa,
  wa,
  ka,
  Ea,
  Ta,
  Ia = l(() => {
    var e, t;
    (Ko(),
      /* @__PURE__ */ u(lr(), 1),
      ia(),
      (Jo = /* @__PURE__ */ u(lr(), 1)),
      (ea = /* @__PURE__ */ u(lr(), 1)),
      /* @__PURE__ */ u(lr(), 1),
      /* @__PURE__ */ u(lr(), 1),
      /* @__PURE__ */ u(lr(), 1),
      /* @__PURE__ */ u(lr(), 1),
      la(),
      {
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
        easing: Bs.linear,
        clamp: !1,
      },
      (ta = (e) => e instanceof ra),
      (na = 1),
      (ra = class extends Gs {
        constructor() {
          (super(...arguments), (this.id = na++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = Lo(this);
          return e && e.getValue();
        }
        to(...e) {
          return os.to(this, e);
        }
        interpolate(...e) {
          return (
            lo(`${ao}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            os.to(this, e)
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
          Oo(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || xs.sort(this), Oo(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (e = sa =
        ({ children: e, ...t }) => {
          const n = (0, ea.useContext)(oa),
            r = t.pause || !!n.pause,
            s = t.immediate || !!n.immediate;
          t = (function (e, t) {
            const [n] = (0, ts.useState)(() => ({ inputs: t, result: e() })),
              r = (0, ts.useRef)(),
              s = r.current;
            let o = s;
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
              (0, ts.useEffect)(() => {
                ((r.current = o), s == n && (n.inputs = n.result = void 0));
              }, [o]),
              o.result
            );
          })(() => ({ pause: r, immediate: s }), [r, s]);
          const { Provider: o } = oa; /* @__PURE__ */
          return Jo.createElement(o, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, Jo.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (sa.Provider = (oa = e).Provider),
      (sa.Consumer = oa.Consumer),
      (aa = class extends ra {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = Ss(...t)));
          const n = this._get(),
            r = (function (e) {
              const t = Lo(e);
              return t ? t.constructor : is.arr(e) ? Wo : jo(e) ? Bo : zo;
            })(n);
          Do(this, r.create(n));
        }
        advance(e) {
          const t = this._get();
          ((function (e, t) {
            if (is.arr(e)) {
              if (!is.arr(t) || e.length !== t.length) return !1;
              for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
              return !0;
            }
            return e === t;
          })(t, this.get()) || (Lo(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && ua(this._active) && da(this));
        }
        _get() {
          const e = is.arr(this.source) ? this.source.map(qs) : cs(qs(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !ua(this._active) &&
            ((this.idle = !1),
            ls(Vo(this), (e) => {
              e.done = !1;
            }),
            os.skipAnimation
              ? (Er.batchedUpdates(() => this.advance()), da(this))
              : xs.start(this));
        }
        _attach() {
          let e = 1;
          (ls(cs(this.source), (t) => {
            (Ws(t) && Ro(t, this),
              ta(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (ls(cs(this.source), (e) => {
            Ws(e) && Mo(e, this);
          }),
            this._active.clear(),
            da(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = cs(this.source).reduce(
                  (e, t) => Math.max(e, (ta(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      os.assign({ createStringInterpolator: oo, to: (e, t) => new aa(e, t) }),
      xs.advance);
  }),
  Na = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function Ca(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || fa.test(e) || (ma.hasOwnProperty(e) && ma[e])
      ? ("" + t).trim()
      : t + "px";
}
function Oa(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: r, style: s, children: o, scrollTop: a, scrollLeft: i, viewBox: l, ...c } = t,
    u = Object.values(c),
    d = Object.keys(c).map((t) =>
      n || e.hasAttribute(t)
        ? t
        : pa[t] || (pa[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== o && (e.textContent = o);
  for (const h in s)
    if (s.hasOwnProperty(h)) {
      const t = Ca(h, s[h]);
      fa.test(h) ? e.style.setProperty(h, t) : (e.style[h] = t);
    }
  (d.forEach((t, n) => {
    e.setAttribute(t, u[n]);
  }),
    void 0 !== r && (e.className = r),
    void 0 !== a && (e.scrollTop = a),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var Ra,
  Ma,
  ja,
  Aa,
  Sa,
  Pa = l(() => {
    (Ia(),
      (ha = Na()),
      Ko(),
      ia(),
      Ia(),
      (fa = /^--/),
      (pa = {}),
      (ma = {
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
      (ga = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (ba = ["Webkit", "Ms", "Moz", "O"]),
      (ma = Object.keys(ma).reduce((e, t) => (ba.forEach((n) => (e[ga(n, t)] = e[t])), e), ma)),
      (_a = /^(matrix|translate|scale|rotate|skew)/),
      (va = /^(translate)/),
      (ya = /^(rotate|skew)/),
      (xa = (e, t) => (is.num(e) && 0 !== e ? e + t : e)),
      (wa = (e, t) =>
        is.arr(e) ? e.every((e) => wa(e, t)) : is.num(e) ? e === t : parseFloat(e) === t),
      (ka = class extends Ho {
        constructor({ x: e, y: t, z: n, ...r }) {
          const s = [],
            o = [];
          ((e || t || n) &&
            (s.push([e || 0, t || 0, n || 0]),
            o.push((e) => [`translate3d(${e.map((e) => xa(e, "px")).join(",")})`, wa(e, 0)])),
            go(r, (e, t) => {
              if ("transform" === t) (s.push([e || ""]), o.push((e) => [e, "" === e]));
              else if (_a.test(t)) {
                if ((delete r[t], is.und(e))) return;
                const n = va.test(t) ? "px" : ya.test(t) ? "deg" : "";
                (s.push(cs(e)),
                  o.push(
                    "rotate3d" === t
                      ? ([e, t, r, s]) => [`rotate3d(${e},${t},${r},${xa(s, n)})`, wa(s, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => xa(e, n)).join(",")})`,
                          wa(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            s.length && (r.transform = new Ea(s, o)),
            super(r));
        }
      }),
      (Ea = class extends Gs {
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
            ls(this.inputs, (n, r) => {
              const s = qs(n[0]),
                [o, a] = this.transforms[r](is.arr(s) ? s : n.map(qs));
              ((e += " " + o), (t = t && a));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && ls(this.inputs, (e) => ls(e, (e) => Ws(e) && Ro(e, this)));
        }
        observerRemoved(e) {
          0 == e && ls(this.inputs, (e) => ls(e, (e) => Ws(e) && Mo(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), Oo(this, e));
        }
      }),
      (Ta = [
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
      os.assign({
        batchedUpdates: ha.unstable_batchedUpdates,
        createStringInterpolator: oo,
        colors: ks,
      }),
      Qo(Ta, {
        applyAnimatedValues: Oa,
        createAnimatedStyle: (e) => new ka(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
      }).animated);
  }),
  $a = l(() => {
    (Pa(), /* @__PURE__ */ u(lr(), 1), Xn());
  }),
  La = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Da = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  Va = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Fa = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  za = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Pr());
  }),
  Ba = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Ua = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Pr());
  }),
  Ha = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Wa = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  qa = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Ga = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Xa = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  Qa = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  Za = l(() => {
    /* @__PURE__ */ (u(lr(), 1), gr());
  }),
  Ka = l(() => {
    (Xn(), Va());
  }),
  Ya = l(() => {
    (ne(), /* @__PURE__ */ u(lr(), 1), Xn());
  }),
  Ja = l(() => {
    (Pa(), /* @__PURE__ */ u(lr(), 1));
  });
function ei({
  resId: e = ja,
  contentId: t,
  decoratorId: n,
  disabled: r,
  args: s,
  showDelay: o = 400,
}) {
  const a = (0, Ra.useRef)({ status: Aa.idle, resId: e, timeoutId: 0 }),
    [i, l] = (0, Ra.useMemo)(() => {
      let i = null;
      function l() {
        r ||
          ("display" === a.current.status &&
            (Ge.tooltip.hide(e, t, n), (a.current.status = Aa.idle)),
          (a.current.status = Aa.await),
          window.clearTimeout(a.current.timeoutId),
          (a.current.timeoutId = window.setTimeout(c, o)));
      }
      function c() {
        ((a.current.status = Aa.display), Ge.tooltip.open(e, t, n, s), i && Ma.set(i, d));
      }
      function u() {
        if (
          (window.clearTimeout(a.current.timeoutId),
          a.current.status === Aa.display && Ge.tooltip.hide(e, t, n),
          (a.current.status = Aa.idle),
          i)
        ) {
          Ma.delete(i);
          let e = i.parentElement;
          for (; e && !Ma.has(e);) e = e.parentElement;
          (e && Ma.get(e).show(), (i = null));
        }
      }
      const d = {
        hide: u,
        show: c,
        rerun: function () {
          a.current.status !== Aa.idle && (r ? d.hide() : l());
        },
      };
      return [
        d,
        {
          onMouseEnter: (e) => {
            ((i = e?.currentTarget), l());
          },
          onMouseLeave: r ? Pt : u,
          onClick: r ? Pt : u,
        },
      ];
    }, [s, t, n, r, e, o]);
  var c;
  return (
    (0, Ra.useEffect)(() => {
      i.rerun();
    }, [i]),
    (c = pr(i.hide)),
    (0, mr.useEffect)(() => c, []),
    l
  );
}
function ti({ alert: e, body: n, header: r, note: s, hasHtmlContent: o, disabled: a }) {
  const i = t.resolve("views");
  return ei({
    disabled: a,
    contentId: i.read((e) =>
      o
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, Ra.useMemo)(() => ({ body: n, header: r, note: s, alert: e }), [e, n, r, s]),
  });
}
function ni(e) {
  return ei({
    ...e,
    contentId: t
      .resolve("views")
      .read((e) =>
        e.common.tooltip_window.backport_tooltip_content.BackportTooltipContent("resId"),
      ),
  });
}
function ri(e, n, r) {
  return ei({
    ...r,
    disabled: "string" != typeof e || r?.disabled,
    contentId: t.resolve("aliases").read((e) => e.common.tooltip.Param("resId")),
    args: (0, Ra.useMemo)(() => ({ type: e, params: JSON.stringify(n), resId: n.resId }), [n, e]),
  });
}
var si,
  oi = l(() => {
    (ne(),
      (Ra = /* @__PURE__ */ u(lr(), 1)),
      Xn(),
      gr(),
      Pr(),
      (Ma = /* @__PURE__ */ new WeakMap()),
      (ja = 0),
      (Aa = { await: "await", idle: "idle", display: "display" }),
      (Sa = []));
  });
var ai = l(() => {
  (ne(), (si = ["ko", "no"]));
});
function ii(e) {
  return () => {
    De.sound(e);
  };
}
var li,
  ci,
  ui,
  di,
  hi = l(() => {
    (Xn(), fi());
  }),
  fi = l(() => {
    (hi(),
      (li = {
        click: ii("play"),
        "hot-key": ii("play"),
        "mouse-enter": ii("highlight"),
        increaseAmount: ii("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: ii("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: ii("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: ii("gui_hangar_progressbar_pointer_drag"),
        close: ii("cancelcloseno"),
        "show-context-menu": ii("tabb"),
        progressSimple: ii("gui_hangar_progressbar_simple"),
        increaseDelta: ii("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: ii("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: ii("gui_hangar_progressbar_delta_max"),
        pointerGrab: ii("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: ii("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function pi({ severity: e, overrides: t, silent: n = !1, children: r }) {
  const s = (0, ci.useMemo)(() => ({ ...li, ...t }), [t]),
    o = (0, ci.useMemo)(
      () => ({
        play: function (t, r) {
          if (n) return;
          const o = s[t];
          if (!o) return (void 0 !== e && m(`There is no sound for event: ${t}`, e), void Pe(t));
          o(r);
        },
        settings: { plays: s, severity: e, silent: n },
      }),
      [s, e, n],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, ui.jsx)(di.Provider, { value: o, children: r });
}
function mi() {
  const e = (0, ci.useContext)(di);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var gi,
  bi,
  _i,
  vi,
  yi,
  xi,
  wi,
  ki,
  Ei,
  Ti,
  Ii,
  Ni,
  Ci,
  Oi = l(() => {
    (b(),
      (ci = /* @__PURE__ */ u(lr())),
      Xn(),
      fi(),
      (ui = Fr()),
      (di = (0, ci.createContext)(null)));
  }),
  Ri = l(() => {
    (Oi(), hi(), fi());
  }),
  Mi = l(() => {
    (ne(), /* @__PURE__ */ u(lr(), 1), Ri(), Xn());
  }),
  ji = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Ai = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Si = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn());
  }),
  Pi = l(() => {
    /* @__PURE__ */ (u(lr(), 1), hr());
  }),
  $i = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Xn(), gr(), Fa());
  }),
  Li = l(() => {
    xr();
  }),
  Di = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Vi = l(() => {
    (cr(),
      ur(),
      dr(),
      hr(),
      fr(),
      _r(),
      vr(),
      yr(),
      gr(),
      xr(),
      $r(),
      Lr(),
      Dr(),
      Ur(),
      Hr(),
      Wr(),
      Pr(),
      $a(),
      La(),
      Da(),
      Va(),
      br(),
      Fa(),
      za(),
      Ba(),
      Ua(),
      Ha(),
      Wa(),
      qa(),
      Ga(),
      Xa(),
      Qa(),
      Za(),
      Ka(),
      Ya(),
      Ja(),
      oi(),
      ai(),
      Mi(),
      ji(),
      Ai(),
      Si(),
      Pi(),
      $i(),
      Li(),
      Di());
  }),
  Fi = l(() => {
    ((gi = rn()),
      Xn(),
      (bi = { deep: !1, equals: Lt }),
      (_i = { cloneItem: !0 }),
      (vi = { shallow: !1 }),
      (yi = class {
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
        constructor(e, t = _i) {
          this.options = t;
          const n = {},
            r = e.keys();
          for (let s = 0; s < r.length; s++) {
            const t = r[s];
            n[t] = gi.observable.box(this.takeItem(e, t), bi);
          }
          ((this._keys = gi.observable.set(new Set(r))), (this._data = gi.observable.box(n, bi)));
        }
        update(e, t) {
          const n = this._data.get();
          for (let r = 0; r < t.length; r++) {
            const s = t[r],
              o = this.takeItem(e, s);
            s in n
              ? null === o
                ? (delete n[s], this._keys.delete(s), this.set(n))
                : n[s].set(o)
              : null !== o && ((n[s] = gi.observable.box(o, bi)), this._keys.add(s), this.set(n));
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
          for (const s of this.keys.values()) n = e(n, r[s].get(), s);
          return n;
        }
        takeItem(e, t) {
          const n = e.get(t);
          return this.options.cloneItem ? Tt(n, vi) : n;
        }
        set = (0, gi.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, gi.untracked)(() => this._data.get());
        }
      }));
  }),
  zi = l(() => {
    ((xi = /* @__PURE__ */ u(lr(), 1)),
      Xn(),
      Fr(),
      (wi = (0, xi.createContext)({ mode: "real" })),
      (ki = () => (0, xi.useContext)(wi)));
  });
function Bi(e, t, n) {
  const r = [];
  e.events.subscribersNotified.on(
    (0, Ei.action)(() => {
      for (const e of r) e();
      r.splice(0, r.length);
    }),
  );
  const s = (s, o, a = Ni) => {
      const i = Ei.observable.box(s(n(o)), a);
      return ("real" === t && e.subscribe((e) => r.push(() => i.set(s(e))), o), i);
    },
    o = (s, o) => {
      const a = new yi(n(s), o);
      return ("real" === t && e.subscribe((e, t) => r.push(() => a.update(e, t)), s), a);
    },
    a = (s, o) => {
      const a = Ei.observable.box(n(s) ?? o, Ni);
      return ("real" === t && e.subscribe((e) => r.push(() => a.set(e)), s), a);
    };
  return {
    dict: o,
    dictRef: (e, t) => o(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => s(Tt, e),
    array: a,
    object: a,
    transform: s,
    primitives: (s, o) => {
      const a = n(o);
      if (Array.isArray(s)) {
        const n = s.reduce((e, t) => ((e[t] = Ei.observable.box(a[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
                s.forEach((t) => {
                  n[t].set(e[t]);
                }),
              );
            }, o),
          n
        );
      }
      {
        const n = Object.entries(s),
          i = n.reduce((e, [t, n]) => ((e[n] = Ei.observable.box(a[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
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
var Ui,
  Hi,
  Wi,
  qi,
  Gi,
  Xi,
  Qi,
  Zi,
  Ki,
  Yi,
  Ji,
  el = l(() => {
    ((Ei = rn()),
      (Ti = /* @__PURE__ */ u(lr(), 1)),
      Xn(),
      Vi(),
      Fi(),
      zi(),
      (Ii = Fr()),
      zi(),
      (Ni = { equals: Lt, deep: !1 }),
      (Ci =
        (e = "DataLayerProvider") =>
        (t, n, r) => {
          const s = (0, Ti.createContext)(null);
          function o(o) {
            const { mode: a, options: i, children: l, mocks: c } = o,
              u = ki(),
              d = a ?? u.mode,
              h = c ?? u.mocks,
              f = (0, Ti.useRef)([]),
              p = r?.useRequires?.(),
              m = pr((s, a, i) => {
                const l =
                    "real" !== s && i
                      ? (function (e, t) {
                          return {
                            subscribe: () => 0,
                            readSafeByPath: e,
                            readByPath: e,
                            createCallback: (n, r) => {
                              const s = e(_t(r, t));
                              return (...e) => {
                                s(n(...e));
                              };
                            },
                            createCallbackNoArgs: (n) => {
                              const r = e(_t(n, t));
                              return () => {
                                r();
                              };
                            },
                            dispose: () => {},
                            unsubscribe: () => {},
                            events: { subscribersNotified: new ht() },
                          };
                        })(i.getter, a)
                      : gt(a, { name: e }),
                  c = (e) => ("mocks" === s ? i?.getter(e, a) : l.readByPath(e)),
                  u = (e) => f.current.push(e),
                  d = "initial" in o && { initial: r?.initial?.(o.initial) },
                  h = t({
                    ...d,
                    mode: s,
                    readByPath: c,
                    requires: p,
                    externalModel: l,
                    observableModel: Bi(l, s, c),
                    cleanup: u,
                  }),
                  m = { ...d, mode: s, model: h, externalModel: l, cleanup: u, requires: p },
                  g = "mocks" === s && i?.controls ? i.controls(m) : {};
                return {
                  model: h,
                  controls: { ...n?.(m), ...g },
                  externalModel: l,
                  mode: s,
                  rootId: a?.rootId ?? 0,
                };
              }),
              g = (0, Ti.useRef)(!1),
              [b, _] = (0, Ti.useState)(d);
            (0, Ti.useEffect)(() => {
              _(d);
            }, [d]);
            const [v, y] = (0, Ti.useState)(() => m(b, i, h));
            return (
              (0, Ti.useEffect)(() => {
                g.current ? y(m(b, i, h)) : (g.current = !0);
              }, [m, h, b, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, Ti.useEffect)(
                () => () => {
                  (v.externalModel.dispose(), f.current.forEach((e) => e()));
                },
                [v],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, Ii.jsx)(s.Provider, { value: v, children: l })
            );
          }
          return (
            (o.displayName = e),
            [
              o,
              function () {
                const e = (0, Ti.useContext)(s);
                if (!e) throw new Error(`hook useModel must be used within a ${o.displayName}.`);
                return e;
              },
              { Context: s },
            ]
          );
        }));
  }),
  tl = l(() => {
    (Pa(), /* @__PURE__ */ u(lr(), 1), Fr());
  }),
  nl = l(() => {
    tl();
  }),
  rl = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  sl = l(() => {
    ((Ui = rn()),
      (Hi = rl()),
      Xn(),
      (Wi = {
        model: (e, t) => (0, Hi.computedFn)(e, { equals: Lt, ...t }),
        primitive: Hi.computedFn,
        shallow: (e, t) => (0, Hi.computedFn)(e, { equals: Ui.comparer.shallow, ...t }),
        structural: (e, t) => (0, Hi.computedFn)(e, { equals: Ui.comparer.structural, ...t }),
      }));
  }),
  ol = l(() => {
    ((qi = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (Gi = (e) => (t) => {
        e.forEach((e) => qi(e, t));
      }));
  }),
  al = l(() => {
    ((Xi = /* @__PURE__ */ u(lr(), 1)),
      Xn(),
      ol(),
      (Qi = Fr()),
      (0, Xi.forwardRef)(function (e, t) {
        const n = (0, Xi.useRef)(null);
        return (
          (0, Xi.useEffect)(() => {
            const e = n.current;
            if (null !== e)
              return ze.onHitTest((t) => {
                const n = e.getBoundingClientRect();
                return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, Qi.jsx)("div", { ...e, ref: Gi([t, n]) })
        );
      }));
  }),
  il = l(() => {
    ((Zi = /* @__PURE__ */ u(lr(), 1)),
      (Ki = Fr()),
      (Yi = class {
        items = [];
        add(e) {
          return (this.items.push([e, {}]), this);
        }
        addWithProps(e, t) {
          return (this.items.push([e, t]), this);
        }
        render(e) {
          /* @__PURE__ */ /* @__PURE__ */
          return (0, Ki.jsx)(Ki.Fragment, {
            children: this.items.reduceRight(
              (e, [t, n], r) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, Zi.createElement)(t, { ...n, key: r }, e),
              e,
            ),
          });
        }
      }));
  }),
  ll = l(() => {
    (el(), Vi(), nl(), sl(), al(), Br(), ol(), il());
  });
var cl,
  ul,
  dl,
  hl,
  fl,
  pl,
  ml,
  gl,
  bl = l(() => {
    Ji = { Text: 1, Tag: 2, Var: 3 };
  }),
  _l = l(() => {
    cl = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function vl() {
  return ++fl;
}
function yl(e) {
  const n = t.resolve("langCode");
  return (function (e, t, n) {
    return Mn.has(t)
      ? e.map(n)
      : e.map((e, t, r) => (t === r.length - 1 ? n(e, t, r) : n(`${e} `, t, r)));
  })(
    (function (e, t) {
      return (Rn[t] ?? Hn)(e);
    })(e, n),
    n,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, dl.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function xl(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const r = e[n],
            s = e[n + 1];
          if ("string" != typeof s || !pl.test(s)) {
            t.push(xl(r));
            continue;
          }
          const o = yl(s.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, dl.jsxs)(
              ul.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, dl.jsxs)("span", {
                    className: cl.nowrap,
                    children: [xl(r), s[0]],
                  }),
                  o,
                ],
              },
              vl(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, dl.jsx)(ul.Fragment, { children: yl(e) }, vl())
      : e;
}
function wl(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, dl.jsx)(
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
    vl(),
  );
}
function kl(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, dl.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    vl(),
  );
}
function El(e, t) {
  const n = vl();
  return hl.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, dl.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        n,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, dl.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        n,
      );
}
function Tl(e, t, n, r) {
  const s = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...s] = n.slice(1, -1).split(" ");
        return t ? Tl(e, t, s, r) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    o = r[t];
  return o ? o(e, ...s) : (console.error(`Function ${t} is not registered`), e);
}
function Il(e, t, n) {
  return e.reduce((e, t) => {
    const [r, ...s] = (function (e) {
      const t = [];
      let n = "",
        r = !1,
        s = !1,
        o = "";
      for (let a = 0; a < e.length; a++) {
        const i = e[a];
        ("'" !== i && '"' !== i) || s || r
          ? i === o && s
            ? ((s = !1), (n += i))
            : "(" !== i || s
              ? ")" === i && r && !s
                ? ((r = !1), (n += i))
                : " " !== i || r || s
                  ? (n += i)
                  : n && (t.push(n), (n = ""))
              : ((r = !0), (n += i))
          : ((s = !0), (o = i), (n += i));
      }
      return (n && t.push(n), t);
    })(t.trim());
    return r ? Tl(e, r, s, n) : e;
  }, t);
}
function Nl(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function Cl(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let r = n + 1;
      for (; r < e.length && !Nl(e[r]);) r++;
      const s = e.slice(n + 1, r),
        o = t[s];
      if (o) return Cl(e.replace(`$${s}`, String(o)), t);
    }
  return e;
}
function Ol(e, t) {
  const n = [];
  for (let r = 0; r < e.length; r++) n[r] = Cl(e[r], t);
  return n;
}
function Rl(e, t, n = {}, r = !0) {
  r && (fl = 0);
  const s = [];
  function o(e) {
    if (gl.includes(typeof e)) {
      const t = s.at(-1);
      if ("string" == typeof t) return void (s[s.length - 1] = t + e);
    }
    s.push(e);
  }
  for (const a of e)
    if (a.type === Ji.Text) o(a.value);
    else if (a.type === Ji.Var)
      null === n[a.name] || gl.includes(typeof n[a.name])
        ? o(n[a.name] ?? `{{${a.name}}}`)
        : s.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, dl.jsx)(
              ul.Fragment,
              { children: n[a.name] },
              `var-${a.name}-${a.instanceId}`,
            ),
          );
    else if (a.type === Ji.Tag) {
      const e = Rl(a.children, t, n, !1),
        r = Il(Ol(a.attrs, n), e, t);
      s.push(r);
    }
  return s;
}
var Ml = l(() => {
  (ne(),
    (ul = /* @__PURE__ */ u(lr(), 1)),
    Xn(),
    bl(),
    _l(),
    (dl = Fr()),
    (hl = new Set(cl.COLORS?.split(", ") ?? [])),
    (fl = 0),
    (pl =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (ml = {
      class: kl,
      colorLegacy: El,
      bold: (e) => ["fontWeight", "bold"],
      split: xl,
      style: wl,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (gl = ["number", "string", "undefined"]));
});
function jl(e) {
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
function Al(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function Sl(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
var Pl,
  $l,
  Ll,
  Dl,
  Vl = l(() => {
    Xn();
  });
function Fl({ path: e, ...n }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, $l.jsx)(Dl, { text: t.resolve("strings").readOrEmpty(e), ...n });
}
var zl,
  Bl = l(() => {
    (ne(),
      (Pl = /* @__PURE__ */ u(lr(), 1)),
      Xn(),
      bl(),
      Ml(),
      Vl(),
      _l(),
      ($l = Fr()),
      (Ll = { start: "{{", end: "}}" }),
      (Dl = (0, Pl.memo)(function (e) {
        const {
            brackets: t = Ll,
            text: n,
            params: r,
            upgradeLegacy: s,
            fullSize: o,
            inline: a,
            formatters: i,
            split: l,
            ...c
          } = e,
          u = (0, Pl.useMemo)(
            () =>
              e.upgradeLegacy
                ? (function (e) {
                    return (function (e, t, n, r, s, o, a, i, l) {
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
                          return s(r(n(t(e))));
                        case 6:
                          return o(s(r(n(t(e)))));
                        case 7:
                          return a(o(s(r(n(t(e))))));
                        case 8:
                          return i(a(o(s(r(n(t(e)))))));
                        case 9:
                          return l(i(a(o(s(r(n(t(e))))))));
                        default: {
                          let e = arguments[0];
                          for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
                          return e;
                        }
                      }
                    })(e, Sl, jl, Al);
                  })(e.text)
                : e.text,
            [e.text, e.upgradeLegacy],
          ),
          d = (0, Pl.useMemo)(
            () => (e.formatters ? { ...ml, ...e.formatters } : ml),
            [e.formatters],
          ),
          h = (0, Pl.useMemo)(
            () =>
              (function (e, t) {
                const n = [],
                  r = [];
                let s = "",
                  o = !1,
                  a = "",
                  i = 0;
                for (let l = 0; l < e.length; l++) {
                  const c = e[l];
                  if (c === t.start[0] && e.slice(l, l + t.start.length) === t.start)
                    (s &&
                      (r.length > 0
                        ? r[r.length - 1].node.children.push({ type: Ji.Text, value: s })
                        : n.push({ type: Ji.Text, value: s }),
                      (s = "")),
                      (o = !0),
                      (l += t.start.length - 1));
                  else if (c === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
                    ((o = !1), (l += t.end.length - 1));
                    const e = a.trim();
                    if (e.startsWith("@")) {
                      const t = e.slice(1).trim(),
                        s = { type: Ji.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
                      (r.length > 0 ? r[r.length - 1].node.children.push(s) : n.push(s),
                        r.push({ node: s, startIndex: n.length }));
                    } else if ("/" === e) r.length > 0 && r.pop();
                    else {
                      const t = { type: Ji.Var, instanceId: ++i, name: e };
                      r.length > 0 ? r[r.length - 1].node.children.push(t) : n.push(t);
                    }
                    a = "";
                  } else o ? (a += c) : (s += c);
                }
                return (
                  s &&
                    (r.length
                      ? r[r.length - 1].node.children.push({ type: Ji.Text, value: s })
                      : n.push({ type: Ji.Text, value: s })),
                  n
                );
              })(l ? `{{@ split}}${u}{{/}}` : u, t),
            [t, u, l],
          ),
          f = (0, Pl.useMemo)(() => Rl(h, d, e.params), [h, d, e.params]),
          p = oe(cl.base, o && cl.base__fullSize, c.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, $l.jsx)("p", {
              ...c,
              className: p,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: f,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, $l.jsx)("span", {
              ...c,
              className: p,
              children: f,
            });
      })));
  }),
  Ul = l(() => {});
function Hl(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, zl.jsx)(zl.Fragment, { children: e.children });
}
var Wl,
  ql = l(() => {
    (Ul(), (zl = Fr()));
  }),
  Gl = l(() => {
    ql();
  });
function Xl(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Wl.jsx)(Hl, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, Wl.jsx)(pi, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var Ql,
  Zl,
  Kl,
  Yl,
  Jl,
  ec,
  tc,
  nc = l(() => {
    (Ri(), Gl(), (Wl = Fr()));
  }),
  rc = l(() => {
    (ll(),
      Xn(),
      (Ql = {
        vehicleChassis: "chassis",
        vehicleEngine: "engine",
        vehicleGun: "gun",
        vehicleWheels: "wheel",
        vehicleTurret: "turret",
        vehicleRadio: "radio",
      }),
      ([Zl, Kl] = Ci("DailyQuestsProgressModelProvider")(
        ({ observableModel: e }) => {
          const t = {
              unlockedVehicles: e.arrayClone("unlockedVehicles"),
              unlockedModules: e.arrayClone("unlockedModule"),
            },
            n = Wi.shallow(() => {
              return (
                (e = t.unlockedVehicles.get()),
                (n = (e, t) =>
                  e.price.value !== t.price.value
                    ? e.price.value - t.price.value
                    : e.userName.localeCompare(t.userName)),
                en(e, $t).sort(n)
              );
              var e, n;
            }),
            r = Wi.shallow(() =>
              en(t.unlockedModules.get(), (e) => ({
                ...e,
                moduleTypeName: Ql[e.itemTypeName],
              })).sort((e, t) =>
                e.price.value !== t.price.value
                  ? e.price.value - t.price.value
                  : e.userName.localeCompare(t.userName),
              ),
            ),
            s = Wi.primitive(() =>
              t.unlockedVehicles.get().some((e) => e.avgBattlesTillUnlock <= 0),
            ),
            o = Wi.primitive(() => t.unlockedModules.get().length > 0);
          return {
            ...t,
            computes: {
              isUnlockedVehicles: s,
              isUnlockedModules: o,
              sortedUnlockedVehicles: n,
              mappedUnlockedModules: r,
            },
          };
        },
        ({ externalModel: e }) => ({
          navigate: e.createCallback((e) => ({ vehicleCD: e }), "onNavigate"),
        }),
      )));
  }),
  sc = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  });
function oc(e) {
  const n = e;
  return (0, Yl.forwardRef)(function (e, r) {
    const s = e,
      o = (0, Jl.useAdaptive)(s, s.adaptive),
      { path: a, ...i } = o,
      l = o.images ?? t.resolve("images"),
      c = { ...i, ref: r };
    {
      const e = a ? l.readOr(a, tc, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, ec.jsx)(n, { ...c, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, ec.jsx)(n, { ...c, unknown: !0 });
    }
  });
}
var ac,
  ic,
  lc,
  cc,
  uc,
  dc,
  hc = l(() => {
    (ne(), (Yl = /* @__PURE__ */ u(lr(), 1)), (Jl = sc()), (ec = Fr()), (tc = () => {}));
  }),
  fc = l(() => {
    ((ac = /* @__PURE__ */ u(lr(), 1)),
      hc(),
      (ic = Fr()),
      (lc = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, ac.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: n,
            fit: r,
            position: s,
            width: o,
            src: a,
            height: i,
            unselectable: l,
            unknownStyle: c = lc,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, ic.jsx)("div", {
            ...u,
            ref: t,
            style: { width: e.width, height: e.height, ...c, ...e.style },
          });
        }
        const {
          repeat: n,
          fit: r,
          position: s,
          width: o,
          height: a,
          unknownStyle: i,
          unselectable: l,
          ...c
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, ic.jsx)("div", {
          ...c,
          ref: t,
          style: {
            backgroundImage: `url(${e.src})`,
            backgroundRepeat: n ?? "no-repeat",
            backgroundSize: r ?? "contain",
            backgroundPosition: s ?? "center center",
            width: "number" == typeof o ? `${o}rem` : o,
            height: "number" == typeof a ? `${a}rem` : a,
            ...c.style,
          },
        });
      }),
      (cc = oc(
        (0, ac.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: n,
              fit: r,
              position: s,
              width: o,
              src: a,
              height: i,
              unselectable: l,
              unknown: c,
              unknownStyle: u = lc,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, ic.jsx)("div", {
              ...d,
              ref: t,
              style: { width: e.width, height: e.height, ...u, ...e.style },
            });
          }
          const {
            repeat: n,
            fit: r,
            position: s,
            width: o,
            height: a,
            unknownStyle: i,
            unknown: l,
            unselectable: c,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, ic.jsx)("div", {
            ...u,
            ref: t,
            style: {
              backgroundImage: `url(${e.src})`,
              backgroundRepeat: n ?? "no-repeat",
              backgroundSize: r ?? "contain",
              backgroundPosition: s ?? "center center",
              width: "number" == typeof o ? `${o}rem` : o,
              height: "number" == typeof a ? `${a}rem` : a,
              ...u.style,
            },
          });
        }),
      )),
      oc(
        (0, ac.forwardRef)(function (e, t) {
          const {
            width: n,
            height: r,
            src: s,
            unselectable: o,
            unknown: a,
            unknownStyle: i = lc,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, ic.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, ic.jsx)("img", {
                ...l,
                ref: t,
                src: s,
                width: n,
                height: r,
              });
        }),
      ));
  }),
  pc = l(() => {
    uc = { base: "Divider_80a19f4b" };
  });
function mc({ classNames: e }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, dc.jsx)("div", {
    className: oe(uc.base, e?.base),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, dc.jsx)(cc, {
      className: e?.image,
      width: "100%",
      height: "100%",
      path: "post_battle.row_divider",
      fit: "cover",
    }),
  });
}
var gc,
  bc,
  _c,
  vc,
  yc,
  xc,
  wc,
  kc,
  Ec,
  Tc = l(() => {
    (fc(), Xn(), pc(), (dc = Fr()));
  }),
  Ic = l(() => {
    gc = { base: "TruncateText_dcb41d92" };
  }),
  Nc = l(() => {
    ((bc = /* @__PURE__ */ u(lr(), 1)),
      Xn(),
      ol(),
      Vi(),
      Ic(),
      (_c = Fr()),
      (vc = (0, bc.forwardRef)(function (
        {
          text: e,
          tooltipParams: t,
          className: n,
          onMouseEnter: r,
          onMouseLeave: s,
          onClick: o,
          ...a
        },
        i,
      ) {
        const l = ti({ header: t?.header, body: t?.body || e }),
          c = (0, bc.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, _c.jsx)("div", {
          ...a,
          ref: Gi([i, c]),
          className: oe(gc.base, n),
          onMouseEnter: function (e) {
            (r?.(e),
              c.current &&
                c.current.scrollWidth - Math.ceil(c.current.getBoundingClientRect().width) > 0 &&
                l.onMouseEnter(e));
          },
          onMouseLeave: function (e) {
            (s?.(e), l.onMouseLeave());
          },
          onClick: function (e) {
            (o?.(e), l.onClick());
          },
          children: e,
        });
      })));
  }),
  Cc = l(() => {
    Nc();
  }),
  Oc = l(() => {
    (ie(),
      (yc = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (xc = oe),
      (wc = (e, t) => (n) => {
        var r;
        if (null == (null == t ? void 0 : t.variants))
          return xc(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
        const { variants: s, defaultVariants: o } = t,
          a = Object.keys(s).map((e) => {
            const t = null == n ? void 0 : n[e],
              r = null == o ? void 0 : o[e];
            if (null === t) return null;
            const a = yc(t) || yc(r);
            return s[e][a];
          }),
          i =
            n &&
            Object.entries(n).reduce((e, t) => {
              let [n, r] = t;
              return (void 0 === r || (e[n] = r), e);
            }, {});
        return xc(
          e,
          a,
          null == t || null === (r = t.compoundVariants) || void 0 === r
            ? void 0
            : r.reduce((e, t) => {
                let { class: n, className: r, ...s } = t;
                return Object.entries(s).every((e) => {
                  let [t, n] = e;
                  return Array.isArray(n) ? n.includes({ ...o, ...i }[t]) : { ...o, ...i }[t] === n;
                })
                  ? [...e, n, r]
                  : e;
              }, []),
          null == n ? void 0 : n.class,
          null == n ? void 0 : n.className,
        );
      }));
  });
function Rc(e, t, n) {
  const r = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    s = r ? Object.keys(r) : [];
  if ("object" == typeof t) {
    const n = t,
      r = wc(n.className, n.cva),
      o = n.element,
      a = (0, kc.forwardRef)(function (e, t) {
        return (0, kc.createElement)(o, {
          ...("function" == typeof o ? e : Mc(s, e)),
          ref: t,
          className: r(e),
        });
      });
    return ((a.displayName = e), n.cva && (a.cva = n.cva), a);
  }
  const o = wc(t, n),
    a = (0, kc.forwardRef)(function (t, n) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, Ec.jsx)("div", { "data-name": e, ...Mc(s, t), ref: n, className: o(t) });
    });
  return ((a.displayName = e), n && (a.cva = n), a);
}
function Mc(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const r of e) delete n[r];
  return n;
}
var jc,
  Ac,
  Sc,
  Pc,
  $c,
  Lc,
  Dc,
  Vc,
  Fc,
  zc,
  Bc,
  Uc,
  Hc,
  Wc,
  qc,
  Gc,
  Xc,
  Qc,
  Zc,
  Kc,
  Yc,
  Jc,
  eu,
  tu,
  nu,
  ru,
  su,
  ou,
  au,
  iu,
  lu,
  cu,
  uu,
  du,
  hu = l(() => {
    (Oc(), (kc = /* @__PURE__ */ u(lr(), 1)), (Ec = Fr()));
  }),
  fu = l(() => {
    ((jc = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (Ac = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  pu = l(() => {
    Sc = { base: "HeadlessButton_df8536fc" };
  }),
  mu = l(() => {
    ((Pc = /* @__PURE__ */ u(lr())),
      hu(),
      Ri(),
      pu(),
      ($c = Fr()),
      (Lc = Rc("Button", { element: "button", className: Sc.base })),
      (Dc = (0, Pc.forwardRef)(function (
        {
          children: e,
          onClick: t,
          onMouseEnter: n,
          soundTarget: r,
          disabled: s = !1,
          silent: o = !1,
          ...a
        },
        i,
      ) {
        const l = mi(); /* @__PURE__ */ /* @__PURE__ */
        return (0, $c.jsx)(Lc, {
          ...a,
          ref: i,
          onMouseEnter: function (e) {
            (s || o || l.play("mouse-enter", { target: r || "Button", original: e }), n?.(e));
          },
          onClick: function (e) {
            s || (o || l.play("click", { target: r || "Button", original: e }), t?.(e));
          },
          children: e,
        });
      })));
  }),
  gu = l(() => {
    Vc = {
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
  bu = l(() => {
    ((Fc = /* @__PURE__ */ u(lr())),
      Xn(),
      fu(),
      mu(),
      gu(),
      (zc = Fr()),
      (Bc = (0, Fc.forwardRef)(function (
        {
          children: e,
          size: t = Ac.large,
          theme: n = jc.primary,
          disabled: r = !1,
          silent: s = !1,
          autoAlignContent: o = !0,
          classNames: a,
          className: i,
          ...l
        },
        c,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, zc.jsxs)(Dc, {
          ...l,
          ref: c,
          silent: s,
          disabled: r,
          className: oe(
            Vc.base,
            Vc[`base__size-${t}`],
            Vc[`base__theme-${n}`],
            r ? Vc.base__disabled : Vc.base__enabled,
            i,
            a?.base,
          ),
          onClick: function (e) {
            r || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, zc.jsx)("div", { className: oe(Vc.background, a?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, zc.jsx)("div", { className: oe(Vc.border, a?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, zc.jsx)("div", { className: oe(Vc.overlay, a?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, zc.jsx)("div", {
              className: oe(Vc.content, o && Vc.content__fontAligned, a?.content),
              children: e,
            }),
          ],
        });
      })),
      (Bc.themes = jc),
      (Bc.sizes = Ac));
  }),
  _u = l(() => {
    bu();
  }),
  vu = l(() => {
    Uc = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  yu = l(() => {
    ((Hc = /* @__PURE__ */ u(lr())),
      ll(),
      fc(),
      _u(),
      Xn(),
      vu(),
      (Wc = Fr()),
      (qc = (0, Hc.forwardRef)(function (
        { className: e, theme: t = Bc.themes.secondary, tooltipParams: n, ...r },
        s,
      ) {
        const o = ti({
          alert: n?.alert,
          header: n?.header,
          body: n?.body,
          note: n?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Wc.jsx)(Bc, {
          ...r,
          ref: s,
          onClick: (e) => {
            (r.onClick(e), n && o.onClick());
          },
          onMouseEnter: (e) => {
            (r.onMouseEnter?.(e), n && o.onMouseEnter(e));
          },
          onMouseLeave: (e) => {
            (r.onMouseLeave?.(e), n && o.onMouseLeave());
          },
          autoAlignContent: !1,
          theme: t,
          className: oe(Uc.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsx)(cc, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: Uc.icon,
          }),
        });
      })));
  }),
  xu = l(() => {
    Gc = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  wu = l(() => {
    ((Xc = /* @__PURE__ */ u(lr())),
      hu(),
      Xn(),
      xu(),
      (Qc = Fr()),
      (Zc = Rc("CardHeader", Gc.base)),
      (Kc = (0, Xc.forwardRef)(function ({ classNames: e, className: t, ...n }, r) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Qc.jsxs)(Zc, {
          ...n,
          className: oe(e?.base, t),
          ref: r,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, Qc.jsx)("div", { className: oe(Gc.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Qc.jsx)("div", { className: oe(Gc.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Qc.jsx)("div", { className: oe(Gc.border, e?.border) }),
            n.children,
          ],
        });
      })));
  }),
  ku = l(() => {
    Yc = { base: "Title_e5ecf295" };
  }),
  Eu = l(() => {
    ((Jc = /* @__PURE__ */ u(lr())),
      hu(),
      ku(),
      (eu = Fr()),
      (tu = Rc("CardTitle", Yc.base)),
      (nu = (0, Jc.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, eu.jsx)(tu, { ...e, ref: t, children: e.children });
      })));
  }),
  Tu = l(() => {
    ru = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  Iu = l(() => {
    ((su = /* @__PURE__ */ u(lr())),
      hu(),
      yu(),
      wu(),
      Eu(),
      Tu(),
      (ou = Fr()),
      (au = Rc("Card", ru.base)),
      (iu = Rc("CardContent", ru.content)),
      ((lu = (0, su.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, ou.jsx)(au, { ...e, ref: t, children: e.children });
      })).Header = Kc),
      (lu.Content = iu),
      (lu.Action = qc),
      (lu.Title = nu));
  }),
  Nu = l(() => {
    (Pa(), /* @__PURE__ */ u(lr()), Xn(), Kn(), Fr(), ae.cubicBezier(0.33, 0, 0.25, 1));
  }),
  Cu = l(() => {
    cu = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function Ou({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function Ru({ current: e, total: t, withLabel: n, withoutLimit: r, className: s, classNames: o }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, uu.jsx)(Fl, {
    path: Ou({ withLabel: n, withoutLimit: r }),
    className: oe(cu.base, s),
    params: {
      completed: du.formatNumber("integral", e),
      total: du.formatNumber("integral", t),
      totalClass: oe(cu.total, o?.total),
      labelClass: n && oe(cu.label, o?.label),
    },
  });
}
var Mu,
  ju,
  Au = l(() => {
    (ne(),
      /* @__PURE__ */ u(lr()),
      Bl(),
      Ri(),
      Xn(),
      Nu(),
      Cu(),
      (uu = Fr()),
      (du = t.resolve("intl")));
  }),
  Su = l(() => {
    Mu = {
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
function Pu({
  title: e,
  titleImageProps: t,
  disabled: n,
  actionTooltipParams: r,
  onHeaderClick: s,
  onButtonAction: o,
  children: a,
  progressionCountProps: i,
  className: l,
  classNames: c,
  ...u
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, ju.jsxs)(lu, {
    className: oe(Mu.card, n && Mu.card__disabled, l),
    ...u,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, ju.jsxs)(lu.Header, {
        onClick: s,
        className: oe(Mu.cardHeader, c?.header?.base),
        classNames: {
          ...c?.header,
          background: oe(Mu.cardHeaderBackground, c?.header?.background),
          border: oe(Mu.cardHeaderBorder, c?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsxs)("div", {
            className: oe(Mu.head, c?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsxs)("div", {
                className: Mu.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(cc, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(lu.Title, {
                    className: oe(Mu.title, c?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(vc, { text: e }),
                  }),
                ],
              }),
              void 0 !== o &&
                /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(lu.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), o(e));
                  },
                  className: oe(Mu.action, c?.action),
                  tooltipParams: r,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)("div", {
            className: oe(Mu.tail, c?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(Ru, { ...i }),
          }),
        ],
      }),
      void 0 !== a &&
        /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(lu.Content, {
          className: oe(Mu.content, c?.content),
          children: a,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, ju.jsx)("div", { className: Mu.divider }),
    ],
  });
}
var $u,
  Lu = l(() => {
    (fc(), Cc(), Xn(), Iu(), Au(), Su(), (ju = Fr()));
  }),
  Du = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  });
function Vu(e) {
  return (
    !(null != e && !["string", "number", "boolean"].includes(typeof e)) ||
    (!(0, $u.isValidElement)(e) && !!Array.isArray(e) && e.every(Vu))
  );
}
var Fu,
  zu,
  Bu,
  Uu,
  Hu = l(() => {
    $u = /* @__PURE__ */ u(lr(), 1);
  }),
  Wu = l(() => {
    Fu = { base: "MultilineOverflow_ec9f8e47", content: "MultilineOverflow_content_b539970d" };
  });
function qu(e) {
  return e instanceof HTMLElement
    ? e.cloneNode(!0)
    : e.nodeType === Node.TEXT_NODE
      ? document.createTextNode(e.nodeValue ?? "")
      : void 0;
}
var Gu,
  Xu,
  Qu,
  Zu,
  Ku,
  Yu = l(() => {
    (ne(),
      (zu = /* @__PURE__ */ u(lr(), 1)),
      Xn(),
      ol(),
      Vi(),
      Bl(),
      Hu(),
      Wu(),
      (Bu = Fr()),
      (Uu = (0, zu.forwardRef)(function (
        {
          text: e,
          brackets: n,
          params: r,
          formatters: s,
          upgradeLegacy: o,
          split: a = !0,
          onMouseEnter: i,
          onMouseLeave: l,
          onClick: c,
          tooltipDisabled: u = !1,
          tooltip: d,
          className: h,
          classNames: f,
          style: p,
          styleBase: m,
          styleText: g,
          ...b
        },
        _,
      ) {
        const v = (0, zu.useRef)(null),
          y = (0, zu.useRef)(null),
          [x, w] = (0, zu.useState)(!1);
        (0, zu.useEffect)(() => {
          if (0 === e.length) return;
          const t = v.current,
            n = y.current;
          if (!t || !n) return;
          const r = document.createElement("div");
          function s() {
            if (!t || !n) return;
            const e = t.children[0];
            if (!e) return console.warn("MultilineOverflow can't get first child to handle it", t);
            (r.remove(),
              (r.className = oe(Fu.content, t.children[0].className)),
              (r.innerHTML = ""),
              e instanceof HTMLElement && (r.style.cssText = e.style.cssText));
            const s = e.childNodes.length - 1;
            let o = s;
            for (; o >= 0; o--) {
              const n = e.childNodes[o];
              if (n instanceof HTMLElement && !(n.offsetTop + n.offsetHeight > t.clientHeight))
                break;
            }
            if (o === s) w(!1);
            else {
              w(!0);
              const s = (function (e, t) {
                return { x: t.x - e.x, y: t.y - e.y };
              })(t.getBoundingClientRect(), e.getBoundingClientRect());
              for (
                r.style.visibility = "", r.style.left = `${s.x}px`, r.style.top = `${s.y}px`;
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
                const s = qu(n);
                s ? r.appendChild(s) : console.warn("Unexpected type of target node", n);
              }
              const a = n.cloneNode(!0);
              (a.removeAttribute("style"), r.appendChild(a), t.appendChild(r));
            }
          }
          const o = new ResizeObserver(s);
          return (
            o.observe(t),
            new Vt()
              .add(zt(window, "resize", s))
              .add(o.disconnect.bind(o))
              .add(r.remove.bind(r)).dispose
          );
        }, [_, e]);
        const k = (function (e) {
            return !e || Object.values(e).every(Vu);
          })(r),
          E = ri(
            "format_text",
            (0, zu.useMemo)(
              () => ({
                text: e,
                params: k ? r : void 0,
                split: a,
                upgradeLegacy: o,
                brackets: n,
                resId: t.resolve("views").read((e) => e.mono.tooltips.tooltips("resId")),
              }),
              [e, n, a, o, r, k],
            ),
          ),
          T = d ?? E;
        if (
          ((0, zu.useEffect)(() => {
            u || x || T.onMouseLeave();
          }, [x, T, d, u, k]),
          0 === e.length)
        )
          return null; /* @__PURE__ */ /* @__PURE__ */
        return (0, Bu.jsxs)("div", {
          ...b,
          onMouseEnter: function (e) {
            (i?.(e), x && !u && T.onMouseEnter(e));
          },
          onClick: function (e) {
            (c?.(e), u || T.onClick());
          },
          onMouseLeave: function (e) {
            (l?.(e), u || T.onMouseLeave());
          },
          ref: Gi([_, v]),
          className: oe(Fu.base, h, f?.base),
          style: { ...p, ...m },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Bu.jsx)(Dl, {
              text: e,
              brackets: n,
              params: r,
              upgradeLegacy: o,
              split: a,
              formatters: s,
              className: f?.text,
              style: { ...g, visibility: x ? "hidden" : void 0 },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, Bu.jsx)("div", {
              ref: y,
              style: { visibility: "hidden", position: "absolute" },
              children: "...",
            }),
          ],
        });
      })));
  });
function Ju(e) {
  return Gu.default.isValidElement(e) && e.type === Ku;
}
var ed,
  td,
  nd = l(() => {
    ((Gu = /* @__PURE__ */ u(lr(), 1)),
      ol(),
      (Xu = Fr()),
      ((Qu = Gu.default.forwardRef((e, t) => {
        const { children: n, ...r } = e,
          s = Gu.default.Children.toArray(n),
          o = s.find(Ju);
        if (o) {
          const e = o.props.children,
            n = s.map((t) =>
              t === o
                ? Gu.default.Children.count(e) > 1
                  ? Gu.default.Children.only(null)
                  : Gu.default.isValidElement(e)
                    ? e.props.children
                    : null
                : t,
            ); /* @__PURE__ */ /* @__PURE__ */
          return (0, Xu.jsx)(Zu, {
            ...r,
            ref: t,
            children: Gu.default.isValidElement(e) ? Gu.default.cloneElement(e, void 0, n) : null,
          });
        } /* @__PURE__ */ /* @__PURE__ */
        return (0, Xu.jsx)(Zu, { ...r, ref: t, children: n });
      })).displayName = "Slot"),
      ((Zu = Gu.default.forwardRef((e, t) => {
        const { children: n, ...r } = e;
        if (Gu.default.isValidElement(n)) {
          const e = (s = n).props.ref || s.ref,
            o = (function (e, t) {
              const n = { ...e, ...t };
              for (const r in t) {
                const s = e[r],
                  o = t[r];
                r.startsWith("on")
                  ? s && o
                    ? (n[r] = (...e) => {
                        (o(...e), s(...e));
                      })
                    : s && (n[r] = s)
                  : "style" === r
                    ? (n[r] = { ...s, ...o })
                    : "className" === r && (n[r] = [s, o].filter(Boolean).join(" "));
              }
              return n;
            })(r, n.props);
          return (
            n.type !== Gu.default.Fragment && (o.ref = t ? Gi([t, e]) : e),
            Gu.default.cloneElement(n, o)
          );
        }
        var s;
        return (console.warn("Invalid children", n), null);
      })).displayName = "SlotClone"),
      (Ku = ({ children: e }) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Xu.jsx)(Xu.Fragment, { children: e })));
  });
function rd(e) {
  return ri(e.type, e.args, e.params);
}
function sd(e) {
  return (
    (n = e.tooltipId),
    (r = e.args),
    (s = e.params),
    ei({
      ...s,
      disabled: "string" != typeof n || s?.disabled,
      contentId: t.resolve("aliases").read((e) => e.common.tooltip.Wulf("resId")),
      args: (0, Ra.useMemo)(
        () => ({ tooltipId: n, tooltipArgs: JSON.stringify(r), ...s?.args }),
        [r, n, s?.args],
      ),
    })
  );
  var n, r, s;
}
function od(e) {
  return (function (e, n = Sa, r) {
    return ei({
      ...r,
      disabled: "string" != typeof e || r?.disabled,
      contentId: t.resolve("aliases").read((e) => e.common.tooltip.Backport("resId")),
      args: (0, Ra.useMemo)(
        () => ({ tooltipId: e, tooltipArgs: JSON.stringify(n), ...r?.args }),
        [n, e, r?.args],
      ),
    });
  })(e.tooltipId, e.args, e.params);
}
function ad(e, t) {
  function n({ asChild: t, params: n, disabled: r, ...s }) {
    const o = t ? Qu : "div",
      a = e(r ? { ...n, disabled: r } : n); /* @__PURE__ */ /* @__PURE__ */
    return (0, ed.jsx)(o, { ...s, ...a });
  }
  return ((n.displayName = t), n);
}
var id,
  ld,
  cd,
  ud,
  dd,
  hd,
  fd,
  pd,
  md,
  gd,
  bd = l(() => {
    (oi(),
      nd(),
      (ed = Fr()),
      ad(ei, "Tooltip"),
      (td = ad(ti, "SimpleTooltip")),
      ad(rd, "ParamsTooltip"),
      ad(sd, "WulfTooltip"),
      ad(od, "SpecialTooltip"),
      ad(ni, "BackportTooltip"));
  }),
  _d = l(() => {
    ((id = {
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
      (ld = Object.values(id)),
      (cd = {
        extraSmall: "extraSmall",
        small: "small",
        medium: "medium",
        large: "large",
        extraLarge: "extraLarge",
        xxl: "xxl",
      }),
      (ud = {
        [cd.extraSmall]: 16,
        [cd.small]: 24,
        [cd.medium]: 32,
        [cd.large]: 48,
        [cd.extraLarge]: 80,
        [cd.xxl]: 96,
      }),
      (dd = {
        [cd.extraSmall]: 32,
        [cd.small]: 48,
        [cd.medium]: 32,
        [cd.large]: 96,
        [cd.extraLarge]: 80,
        [cd.xxl]: 96,
      }),
      {
        [cd.extraSmall]: { width: "60rem", height: "36rem" },
        [cd.small]: { width: "80rem", height: "48rem" },
        [cd.medium]: { width: "80rem", height: "48rem" },
        [cd.large]: { width: "106rem", height: "64rem" },
        [cd.extraLarge]: { width: "140rem", height: "84rem" },
        [cd.xxl]: { width: "140rem", height: "84rem" },
      });
  }),
  vd = l(() => {
    hd = {
      base: "Currency_72d4be39",
      base__reverse: "Currency_base__reverse_f12e61b0",
      base__notEnough: "Currency_base__notEnough_9a7842f",
      base__credits: "Currency_base__credits_7b9ae721",
      base__gold: "Currency_base__gold_d6e3cbc",
      base__freeXP: "Currency_base__freeXP_d29d5a57",
      base__crystal: "Currency_base__crystal_f830cb47",
      base__tankXP: "Currency_base__tankXP_1707c68b",
    };
  });
function yd(e, t) {
  const n = t === id.gold ? "gold" : "integral";
  return Array.isArray(e)
    ? e.map((e) => ("number" == typeof e ? md.formatNumber(n, e) : e))
    : "number" == typeof e
      ? md.formatNumber(n, e)
      : e;
}
function xd({
  children: e,
  type: t,
  className: n,
  classNames: r,
  imagePath: s,
  size: o = cd.small,
  enough: a = !0,
  ...i
}) {
  const l = ud[o],
    c = `${t}_${l}x${l}`,
    u = dd[o],
    d = `${t}_${u}x${u}`,
    h = s || ld.includes(t),
    f = (0, fd.useUpscale)(
      `library.currency.${c}`,
      `library.currency.${d}`,
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, pd.jsxs)(gd, {
    ...i,
    className: oe(r?.base, a ? hd[`base__${t}`] : hd.base__notEnough, n),
    children: [
      h &&
        /* @__PURE__ */ /* @__PURE__ */ (0, pd.jsx)(cc, {
          width: l,
          height: l,
          path: s ?? f,
          className: r?.icon,
        }),
      yd(e, t),
    ],
  });
}
var wd,
  kd,
  Ed,
  Td,
  Id,
  Nd = l(() => {
    (ne(),
      /* @__PURE__ */ u(lr()),
      (fd = sc()),
      fc(),
      hu(),
      Xn(),
      _d(),
      vd(),
      (pd = Fr()),
      (md = t.resolve("intl")),
      (gd = Rc("Currency", hd.base, { variants: { reverse: { true: hd.base__reverse } } })),
      (xd.sizes = cd),
      (xd.types = id));
  }),
  Cd = l(() => {
    (fc(), Xn(), _d(), Fr());
  }),
  Od = l(() => {
    (Nd(), Cd(), _d());
  }),
  Rd = l(() => {
    wd = { base: "VehicleLevel_3c938122" };
  });
var Md,
  jd,
  Ad,
  Sd,
  Pd,
  $d,
  Ld = l(() => {
    ((kd = /* @__PURE__ */ u(lr())),
      ll(),
      Xn(),
      Rd(),
      (Ed = Fr()),
      (Td = { arabic: "arabic", roman: "roman" }),
      (Id = (0, kd.forwardRef)(function ({ value: e, numberType: n, ...r }, s) {
        const o =
          (function (e, t) {
            return e || (t ? Td.arabic : Td.roman);
          })(
            n,
            (function () {
              const e = t.resolve("strings");
              return si.includes(e.readOrEmpty("settings.LANGUAGE_CODE"));
            })(),
          ) === Td.roman
            ? (function (e) {
                if (e <= 10) return _n[e] ?? String(e);
                let t = "";
                for (let n = bn.length - 1; n >= 0; n--) {
                  let r = bn[n];
                  for (; void 0 !== r && e >= r;) ((t += gn[n]), (e -= r));
                }
                return t;
              })(e)
            : e; /* @__PURE__ */ /* @__PURE__ */
        return (0, Ed.jsx)("div", {
          ...r,
          "data-name": "VehicleLevel",
          className: oe(wd.base, r.className),
          ref: s,
          children: o,
        });
      })),
      (Id.numberTypes = Td));
  }),
  Dd = l(() => {
    ((Md = { left: "left", right: "right" }),
      (jd = { short: "short", medium: "medium", long: "long" }),
      (Ad = (e) => (e < 10 ? jd.short : e < 100 ? jd.medium : jd.long)),
      (Sd = (e, t, n) => ("prestige" === t ? "prestige" : `${t}.${Ad(e)}.c_${n}`)));
  }),
  Vd = l(() => {
    Pd = {
      base: "VehiclePrestigeLevel_a750cce",
      icon: "VehiclePrestigeLevel_icon_ef024cc3",
      base__left: "VehiclePrestigeLevel_base__left_4426b46c",
      level: "VehiclePrestigeLevel_level_10f410ba",
      level__short: "VehiclePrestigeLevel_level__short_d1939fb1",
      base__right: "VehiclePrestigeLevel_base__right_4426b46c",
      level__medium: "VehiclePrestigeLevel_level__medium_90aed80f",
      level__long: "VehiclePrestigeLevel_level__long_26625167",
      base__iron: "VehiclePrestigeLevel_base__iron_4426b46c",
      base__bronze: "VehiclePrestigeLevel_base__bronze_4426b46c",
      base__silver: "VehiclePrestigeLevel_base__silver_4426b46c",
      base__gold: "VehiclePrestigeLevel_base__gold_4426b46c",
      base__enamel: "VehiclePrestigeLevel_base__enamel_4426b46c",
    };
  });
function Fd({ level: e, grade: t, type: n, direction: r, classNames: s, ...o }) {
  return e < 1 || "undefined" === n
    ? null
    : /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsxs)("div", {
        ...o,
        className: oe(Pd.base, Pd[`base__${n}`], Pd[`base__${r}`], o.className, s?.base),
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)(cc, {
            path: `prestige.tab.${Sd(e, n, t)}`,
            className: oe(Pd.icon, s?.icon),
          }),
          "prestige" !== n &&
            /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)("div", {
              className: oe(Pd.level, Pd[`level__${Ad(e)}`], s?.level),
              children: e,
            }),
        ],
      });
}
var zd,
  Bd,
  Ud,
  Hd,
  Wd,
  qd,
  Gd,
  Xd,
  Qd,
  Zd,
  Kd,
  Yd,
  Jd,
  eh,
  th = l(() => {
    (fc(), Xn(), Dd(), Vd(), ($d = Fr()), (Fd.direction = Md));
  }),
  nh = l(() => {
    th();
  }),
  rh = l(() => {
    zd = {
      base: "VehicleRole_e70537d3",
      icon__x16x16: "VehicleRole_icon__x16x16_f444f190",
      icon__x24x24: "VehicleRole_icon__x24x24_cc02d077",
      icon__x32x32: "VehicleRole_icon__x32x32_2180a099",
      icon__x48x48: "VehicleRole_icon__x48x48_2a01e86c",
    };
  }),
  sh = l(() => {
    (ne(),
      (Bd = /* @__PURE__ */ u(lr())),
      (Ud = sc()),
      Xn(),
      rh(),
      (Hd = Fr()),
      (Wd = { x16x16: "x16x16", x24x24: "x24x24", x32x32: "x32x32", x48x48: "x48x48" }),
      (qd = t.resolve("images")),
      ((Gd = (0, Bd.forwardRef)(function (
        { roleKey: e, size: t = Wd.x24x24, classNames: n, ...r },
        s,
      ) {
        const o = (0, Ud.useUpscale)(t, Wd.x32x32); /* @__PURE__ */ /* @__PURE__ */
        return (0, Hd.jsx)("div", {
          ...r,
          ref: s,
          className: oe(zd.base, n?.base),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Hd.jsx)("img", {
            className: oe(zd[`icon__${t}`], n?.icon),
            src: qd.readOrEmpty(`vehicleRoles.${o}.${e}`),
          }),
        });
      })).sizes = Wd));
  }),
  oh = l(() => {
    ((Xd = "lightTank"), (Qd = "mediumTank"), (Zd = "heavyTank"), (Kd = "AT-SPG"));
  });
function ah(e) {
  const t = e.indexOf(":");
  return ke(t < 0 ? e.toLowerCase() : e.substring(t + 1).toLowerCase());
}
var ih,
  lh,
  ch,
  uh,
  dh,
  hh,
  fh,
  ph,
  mh,
  gh,
  bh,
  _h,
  vh,
  yh,
  xh,
  wh,
  kh,
  Eh,
  Th,
  Ih,
  Nh,
  Ch,
  Oh,
  Rh,
  Mh,
  jh,
  Ah,
  Sh,
  Ph,
  $h = l(() => {
    (oh(),
      Xn(),
      (Yd = { lightTank: Xd, mediumTank: Qd, heavyTank: Zd, SPG: "SPG", "AT-SPG": Kd }),
      (Jd = Object.values(Yd)),
      (eh = (e) => Jd.includes(e)));
  }),
  Lh = l(() => {
    ($h(),
      [
        (ih = "without_role"),
        (lh = {
          assault: "assault",
          sniper: "sniper",
          support: "support",
          universal: "universal",
          break: "break",
          scout: "scout",
          spg: "spg",
        }).spg,
        lh.assault,
        lh.break,
        lh.universal,
        lh.support,
        lh.assault,
        lh.support,
        lh.universal,
        lh.sniper,
        lh.assault,
        lh.universal,
        lh.sniper,
        lh.support,
        lh.universal,
        ih,
        lh.scout,
        lh.support,
      ]);
  }),
  Dh = l(() => {
    ((ch = {
      DAMAGED: "damaged",
      EXPLODED: "exploded",
      DESTROYED: "destroyed",
      UNDAMAGED: "undamaged",
      BATTLE: "battle",
      IN_PREBATTLE: "inPrebattle",
      LOCKED: "locked",
      CREW_NOT_FULL: "crewNotFull",
      AMMO_NOT_FULL: "ammoNotFull",
      AMMO_NOT_FULL_EVENTS: "ammoNotFullEvents",
      SERVER_RESTRICTION: "serverRestriction",
      RENTAL_IS_OVER: "rentalIsOver",
      IGR_RENTAL_IS_OVER: "igrRentalIsOver",
      IN_PREMIUM_IGR_ONLY: "inPremiumIgrOnly",
      GROUP_IS_NOT_READY: "group_is_not_ready",
      NOT_PRESENT: "notpresent",
      UNAVAILABLE: "unavailable",
      UNSUITABLE_TO_QUEUE: "unsuitableToQueue",
      UNSUITABLE_TO_UNIT: "unsuitableToUnit",
      WILL_BE_UNLOCKED_IN_BATTLE: "willBeUnlockedInBattle",
      DEAL_IS_OVER: "dealIsOver",
      ROTATION_GROUP_UNLOCKED: "rotationGroupUnlocked",
      ROTATION_GROUP_LOCKED: "rotationGroupLocked",
      RENTABLE: "rentable",
      RENTABLE_AGAIN: "rentableAgain",
      DISABLED: "disabled",
      SUBSCRIPTION_SUSPENDED: "subscription_suspended",
      WOT_PLUS_EXCLUSIVE_VEHICLE_DISABLED: "wot_plus_exclusive_vehicle_disabled",
    }),
      Object.values(ch));
  }),
  Vh = l(() => {
    ($h(), Lh(), Dh());
  }),
  Fh = l(() => {
    (Vh(),
      (uh = { x24x24: "x24x24", x48x48: "x48x48", x64x64: "x64x64", x96x96: "x96x96" }),
      (dh = { x24x24: "x64x64", x48x48: "x96x96", x64x64: "x96x96", x96x96: "x96x96" }),
      (hh = {
        [Yd.lightTank]: "light_tank",
        [Yd.mediumTank]: "medium_tank",
        [Yd.heavyTank]: "heavy_tank",
        [Yd.SPG]: "spg",
        [Yd["AT-SPG"]]: "tank_destroyer",
      }));
  }),
  zh = l(() => {
    fh = {
      base: "VehicleType_30b4aab0",
      base__x24x24: "VehicleType_base__x24x24_a3dc7aa3",
      base__x48x48: "VehicleType_base__x48x48_cb59f57a",
      base__x64x64: "VehicleType_base__x64x64_bb9b890",
      base__x96x96: "VehicleType_base__x96x96_919f9f92",
      base__premium__x24x24: "VehicleType_base__premium__x24x24_92335fef",
      base__premium__x48x48: "VehicleType_base__premium__x48x48_e19c5d21",
      base__premium__x64x64: "VehicleType_base__premium__x64x64_ba9a2a05",
      base__premium__x96x96: "VehicleType_base__premium__x96x96_d837a523",
      icon: "VehicleType_icon_b15d2628",
    };
  }),
  Bh = l(() => {
    ((ph = /* @__PURE__ */ u(lr())),
      Vh(),
      (mh = sc()),
      fc(),
      Xn(),
      Fh(),
      zh(),
      (gh = Fr()),
      ((bh = (0, ph.forwardRef)(function (
        { type: e, size: t = uh.x48x48, premium: n = !1, fit: r = "contain", ...s },
        o,
      ) {
        const a = (0, mh.useUpscale)(uh[t], dh[t]); /* @__PURE__ */ /* @__PURE__ */
        return (0, gh.jsx)(cc, {
          ...s,
          ref: o,
          fit: r,
          className: oe(fh.base, n ? fh[`base__premium__${t}`] : fh[`base__${t}`], s.className),
          path: `ui_kit.vehicle_type.${a}.${n ? "premium_" : ""}${ke(hh[e])}_${a}`,
        });
      })).types = Yd),
      (bh.sizes = uh));
  }),
  Uh = l(() => {
    (Bh(), Fh());
  }),
  Hh = l(() => {
    _h = {
      base: "VehicleInfo_1732f1f0",
      name: "VehicleInfo_name_3989ca04",
      name__premium: "VehicleInfo_name__premium_258b3b93",
    };
  }),
  Wh = l(() => {
    ((vh = /* @__PURE__ */ u(lr())),
      hu(),
      Xn(),
      Ld(),
      nh(),
      sh(),
      Uh(),
      Hh(),
      (yh = Fr()),
      (xh = Rc("VehicleName", _h.name, { variants: { premium: { true: _h.name__premium } } })),
      ((wh = (0, vh.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, yh.jsx)("div", { ...e, ref: t, className: oe(_h.base, e.className) });
      })).Prestige = Fd),
      (wh.Level = Id),
      (wh.Type = bh),
      (wh.Name = xh),
      (wh.Role = Gd));
  }),
  qh = l(() => {
    kh = {
      base: "Module_90bedba7",
      moduleIcon: "Module_moduleIcon_73484912",
      content: "Module_content_e4970b35",
      title: "Module_title_fca6e045",
      moduleType: "Module_moduleType_15d47b48",
      level: "Module_level_8004dc5",
      name: "Module_name_e5db7b89",
    };
  }),
  Gh = l(() => {
    (ne(),
      (Eh = Du()),
      (Th = sc()),
      (Ih = sc()),
      fc(),
      Cc(),
      Wh(),
      qh(),
      (Nh = Fr()),
      (Ch = t.resolve("strings")),
      (Oh = (0, Eh.observer)(function ({ level: e, iconName: t, moduleTypeName: n, userName: r }) {
        const s = (0, Th.useUpscale)(
          `modules.${t}${(0, Ih.useMedia)().breakpoint.weight >= Ih.breakpointsByType.large.weight ? "Big" : ""}`,
          `modules.${t}Big`,
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Nh.jsxs)("div", {
          className: kh.base,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Nh.jsx)(cc, { className: kh.moduleIcon, path: s }),
            /* @__PURE__ */ /* @__PURE__ */ (0, Nh.jsxs)("div", {
              className: kh.content,
              children: [
                /* @__PURE__ */ /* @__PURE__ */ (0, Nh.jsxs)("div", {
                  className: kh.title,
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, Nh.jsx)(vc, {
                      className: kh.moduleType,
                      text: Ch.readOrEmpty(`item_types.${n}.name`),
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, Nh.jsx)(wh.Level, {
                      className: kh.level,
                      value: e,
                    }),
                  ],
                }),
                /* @__PURE__ */ /* @__PURE__ */ (0, Nh.jsx)("div", {
                  className: kh.name,
                  children: /* @__PURE__ */ /* @__PURE__ */ (0, Nh.jsx)(vc, { text: r }),
                }),
              ],
            }),
          ],
        });
      })));
  }),
  Xh = l(() => {
    Rh = {
      base__x120x96: "VehicleImage_base__x120x96_32ca06f1",
      base__x190x152: "VehicleImage_base__x190x152_41379c70",
      base__x380x304: "VehicleImage_base__x380x304_274f87fe",
    };
  });
function Qh({ size: e = Ah.x380x304, ...t }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, jh.jsx)(Sh, { ...t, size: e, path: `vehicle.${e}.tank_empty` });
}
var Zh,
  Kh,
  Yh,
  Jh,
  ef,
  tf,
  nf,
  rf,
  sf,
  of,
  af,
  lf,
  cf,
  uf = l(() => {
    (ne(),
      (Mh = /* @__PURE__ */ u(lr())),
      Vh(),
      fc(),
      hu(),
      Xh(),
      (jh = Fr()),
      (Ah = { x120x96: "x120x96", x190x152: "x190x152", x380x304: "x380x304" }),
      (Sh = Rc("VehicleImage", {
        element: cc,
        className: Rh.base,
        cva: {
          variants: {
            size: {
              [Ah.x120x96]: Rh.base__x120x96,
              [Ah.x190x152]: Rh.base__x190x152,
              [Ah.x380x304]: Rh.base__x380x304,
            },
          },
        },
      })),
      (Ph = (0, Mh.forwardRef)(function (
        { size: e = Ah.x380x304, name: n, width: r, height: s, className: o, ...a },
        i,
      ) {
        const l = t.resolve("images"),
          c = `vehicle.${e}.${ah(n)}`;
        return l.has(c)
          ? /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsx)(Sh, {
              ...a,
              ref: i,
              size: e,
              className: o,
              path: c,
              width: r,
              height: s,
            })
          : (console.warn(`Fail to retrieve icon maps/icons/vehicle/${e}/${ah(n)}`),
            /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsx)(Qh, {
              size: e,
              className: o,
              width: r,
              height: s,
            }));
      })),
      (Ph.UnknownVehicleImage = Qh),
      (Ph.size = Ah));
  }),
  df = l(() => {
    Zh = {
      base: "Vehicle_976d8d19",
      flag: "Vehicle_flag_c5f283e7",
      content: "Vehicle_content_5718d63e",
      vehicleFrame: "Vehicle_vehicleFrame_4e583c78",
      vehicleIcon: "Vehicle_vehicleIcon_af78190f",
      level: "Vehicle_level_be57c8d0",
      textContent: "Vehicle_textContent_b1dd994e",
      name: "Vehicle_name_101935bf",
    };
  }),
  hf = l(() => {
    ((Kh = Du()),
      Vh(),
      (Yh = sc()),
      fc(),
      Cc(),
      uf(),
      Wh(),
      df(),
      (Jh = Fr()),
      (ef = (0, Kh.observer)(function ({
        nationName: e,
        vehicleIcon: t,
        level: n,
        userName: r,
        vehicleType: s,
      }) {
        const o = (0, Yh.useAdaptive)(
          { vehicleInfoSize: wh.Type.sizes.x24x24, vehicleImage: Ph.size.x120x96 },
          { large: { vehicleInfoSize: wh.Type.sizes.x48x48, vehicleImage: Ph.size.x190x152 } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Jh.jsxs)("div", {
          className: Zh.base,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(cc, {
              className: Zh.flag,
              path: `flags.c_600x450.${e}`,
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsxs)("div", {
              className: Zh.content,
              children: [
                /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)("div", {
                  className: Zh.vehicleFrame,
                  children: /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(Ph, {
                    className: Zh.vehicleIcon,
                    size: o.vehicleImage,
                    name: t,
                  }),
                }),
                /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsxs)("div", {
                  className: Zh.textContent,
                  children: [
                    /* @__PURE__ */
                    /* @__PURE__ */ (0, Jh.jsx)(wh.Level, { className: Zh.level, value: n }),
                    eh(s) &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(wh.Type, {
                        type: s,
                        size: o.vehicleInfoSize,
                      }),
                    /* @__PURE__ */
                    /* @__PURE__ */ (0, Jh.jsx)("div", {
                      className: Zh.name,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Jh.jsx)(vc, { text: r }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      })));
  }),
  ff = l(() => {
    tf = {
      base: "Card_8fd06c33",
      info: "Card_info_9492ce15",
      content: "Card_content_868a9eb1",
      currencyWrapper: "Card_currencyWrapper_e0c0ff9e",
      currency: "Card_currency_997a5058",
      description: "Card_description_e0774020",
      multilineText: "Card_multilineText_e5c8d10b",
      currencyIcon: "Card_currencyIcon_f027b643",
      button: "Card_button_876704f",
    };
  });
function pf(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, sf.jsx)("div", {
    ...ni({
      resId: af.read((e) => e.battle_results.progression.ModuleVehicleUnlocks("resId")),
      args: (0, rf.useMemo)(
        () => ({ itemCD: e.vehicleId, tooltipId: "techtreeVehicle" }),
        [e.vehicleId],
      ),
    }),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(cf, {
      currency: e.price.value,
      avgBattlesTillUnlock: e.avgBattlesTillUnlock,
      vehicleId: e.vehicleId,
      children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(ef, { ...e }),
    }),
  });
}
function mf(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, sf.jsx)("div", {
    ...ni({
      resId: af.read((e) => e.battle_results.progression.ModuleVehicleUnlocks("resId")),
      args: (0, rf.useMemo)(
        () => ({ itemCD: e.moduleId, tooltipId: "techtreeModule" }),
        [e.moduleId],
      ),
    }),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(cf, {
      currency: e.price.value,
      children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(Oh, { ...e }),
    }),
  });
}
var gf,
  bf,
  _f,
  vf,
  yf,
  xf,
  wf,
  kf = l(() => {
    (ne(),
      V(),
      (nf = Du()),
      (rf = /* @__PURE__ */ u(lr(), 1)),
      ll(),
      Yu(),
      bd(),
      Cc(),
      _u(),
      Od(),
      Ri(),
      rc(),
      Tf(),
      Gh(),
      hf(),
      ff(),
      (sf = Fr()),
      (of = t.resolve("strings")),
      (af = t.resolve("aliases")),
      (lf = "mission-progress:vehicle-reserch:card"),
      (cf = (0, nf.observer)(function ({
        currency: e,
        avgBattlesTillUnlock: t = 0,
        vehicleId: n = 0,
        children: r,
      }) {
        const { controls: s } = Kl(),
          o = mi(),
          a =
            (i = t) > 0
              ? { text: of.readOrEmpty(yf + ".prediction"), params: { prediction: i } }
              : { text: of.readOrEmpty(yf + ".description") };
        var i; /* @__PURE__ */ /* @__PURE__ */
        return (0, sf.jsxs)("div", {
          className: tf.base,
          onMouseEnter: (e) => {
            o.play("mouse-enter", { target: lf, original: e });
          },
          onClick: (e) => {
            (o.play("click", { original: e, target: lf }), s.navigate(n));
          },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)("div", { className: tf.info, children: r }),
            /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsxs)("div", {
              className: tf.content,
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, sf.jsx)(Uu, {
                  text: a.text,
                  params: a.params,
                  className: tf.description,
                  classNames: { text: tf.multilineText },
                }),
                /* @__PURE__ */
                /* @__PURE__ */ (0, sf.jsx)("div", {
                  className: tf.currencyWrapper,
                  children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(td, {
                    asChild: !0,
                    params: { body: of.readOrEmpty("battle_results.progression.linkBtn.info") },
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(xd, {
                      className: tf.currency,
                      type: xd.types.tankXP,
                      size: xd.sizes.small,
                      reverse: !0,
                      classNames: { icon: tf.currencyIcon },
                      children: T.formatNumber("integral", e),
                    }),
                  }),
                }),
                /* @__PURE__ */
                /* @__PURE__ */ (0, sf.jsx)(td, {
                  asChild: !0,
                  params: { body: of.readOrEmpty("battle_results.progression.linkBtn.info") },
                  children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(Bc, {
                    className: tf.button,
                    size: "small",
                    theme: Bc.themes.secondary,
                    onClick: () => s.navigate(n),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(vc, {
                      text: of.readOrEmpty(yf + ".button"),
                    }),
                  }),
                }),
              ],
            }),
          ],
        });
      })));
  }),
  Ef = l(() => {
    gf = { divider: "VehicleResearch_divider_9eeb4cbc" };
  }),
  Tf = l(() => {
    (ne(),
      V(),
      Kn(),
      Tc(),
      Lu(),
      (bf = Du()),
      (_f = /* @__PURE__ */ u(lr(), 1)),
      ll(),
      Bl(),
      kf(),
      rc(),
      Ef(),
      (vf = Fr()),
      (yf = "battle_results.missionsProgress.aboutVehicle"),
      (xf = t.resolve("strings")),
      (wf = (0, bf.observer)(function ({ pushNotifications: e }) {
        const { model: t } = Kl(),
          n = t.computes.sortedUnlockedVehicles(),
          r = t.computes.mappedUnlockedModules(),
          s = t.computes.isUnlockedVehicles(),
          o = sr(s),
          a = t.computes.isUnlockedModules(),
          i = sr(a);
        return (
          (0, _f.useEffect)(() => {
            if (void 0 === e) return;
            const t = [];
            (!1 === o &&
              s &&
              t.push({
                id: Qn(),
                item: /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsx)(Fl, {
                  path: "battle_results.missionsProgress.notificationsTabs.aboutVehicle.vehicle",
                }),
              }),
              !1 === i &&
                a &&
                t.push({
                  id: Qn(),
                  item: /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsx)(Fl, {
                    path: "battle_results.missionsProgress.notificationsTabs.aboutVehicle.module",
                  }),
                }),
              t.length > 0 && e(t));
          }, [o, s, i, a, e]),
          /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsxs)(Pu, {
            disabled: !0,
            title: T.toUpperCase(xf.readOrEmpty(`${yf}.title`)),
            children: [
              n.map((e, t) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsxs)(
                  _f.default.Fragment,
                  {
                    children: [
                      t > 0 &&
                        /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsx)(mc, {
                          classNames: { base: gf.divider },
                        }),
                      /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsx)(pf, { ...e }),
                    ],
                  },
                  e.vehicleId,
                ),
              ),
              r.map((e, t) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsxs)(
                  _f.default.Fragment,
                  {
                    children: [
                      (n.length > 0 || t > 0) &&
                        /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsx)(mc, {
                          classNames: { base: gf.divider },
                        }),
                      /* @__PURE__ */ /* @__PURE__ */ (0, vf.jsx)(mf, { ...e }),
                    ],
                  },
                  e.moduleId,
                ),
              ),
            ],
          })
        );
      })));
  });
var If = l(() => {}),
  Nf = /* @__PURE__ */ c((e) => {
    (ee(), ne(), Kn(), Yn(), ir(), ll(), Bl(), nc(), Ri(), Xn(), rc(), Tf());
    var n = Fr();
    If();
    var r,
      s,
      o,
      a = {
        rootId: t
          .resolve("aliases")
          .read((e) => e.battle_results.progression.ModuleVehicleUnlocks("resId")),
      },
      i = new Yi().addWithProps(Zl, { options: a }).addWithProps(Xl, {
        soundsOverrides:
          ((r = Zn),
          Object.entries(r).reduce(
            (e, [t, n]) => (
              (e[t] = (e) => {
                e && e.target in n ? De.sound(n[e.target]) : s ? s(t, e) : li[t]?.(e);
              }),
              e
            ),
            {},
          )),
      });
    function l(e) {
      return i.render(/* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(wf, { ...e }));
    }
    e.plugin =
      ((o = async ({ url: e }) => {
        const t = new Vt();
        return {
          async init() {
            try {
              var r = (function () {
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
                function r(e, t) {
                  if (null != t) {
                    if (Object(t) !== t)
                      throw new TypeError(
                        "using declarations can only be used with objects, functions, null, or undefined.",
                      );
                    if (e) var r = t[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
                    if (
                      void 0 === r &&
                      ((r = t[Symbol.dispose || Symbol.for("Symbol.dispose")]), e)
                    )
                      var s = r;
                    if ("function" != typeof r) throw new TypeError("Object is not disposable.");
                    (s &&
                      (r = function () {
                        try {
                          s.call(t);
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
                      s = this.e,
                      o = 0;
                    function a() {
                      for (; (r = n.pop());)
                        try {
                          if (!r.a && 1 === o)
                            return ((o = 0), n.push(r), Promise.resolve().then(a));
                          if (r.d) {
                            var e = r.d.call(r.v);
                            if (r.a) return ((o |= 2), Promise.resolve(e).then(a, i));
                          } else o |= 1;
                        } catch (e) {
                          return i(e);
                        }
                      if (1 === o) return s !== t ? Promise.reject(s) : Promise.resolve();
                      if (s !== t) throw s;
                    }
                    function i(n) {
                      return ((s = s !== t ? new e(n, s) : n), a());
                    }
                    return a();
                  },
                };
              })();
              const o = nr(
                `${(function (e, t = "/") {
                  let n = -1;
                  for (let r = 0; r < e.length; r++) {
                    const s = e[r];
                    if ((s === t && (n = r), "." === s)) return e.slice(0, n);
                  }
                  return e;
                })(e)}/vehicle_research.css`,
              );
              (t.add(o.cleanup), await o.promise.catch(console.error));
              const i = gt(a, { name: "ModuleVehicleProgressDataLayer" });
              r.u(((s = i.dispose), { [Symbol.dispose]: s }));
              const c = i
                  .readByPath("unlockedVehicles")
                  .some((e) => e.value.avgBattlesTillUnlock <= 0),
                u = i.readByPath("unlockedModule").length,
                d = [];
              return (
                c &&
                  d.push({
                    id: Qn(),
                    item: /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(Fl, {
                      path: "battle_results.missionsProgress.notificationsTabs.aboutVehicle.vehicle",
                    }),
                  }),
                u > 0 &&
                  d.push({
                    id: Qn(),
                    item: /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(Fl, {
                      path: "battle_results.missionsProgress.notificationsTabs.aboutVehicle.module",
                    }),
                  }),
                { notifications: d, component: l, categoryOrder: 650, completed: c || u > 0 }
              );
            } catch (o) {
              r.e = o;
            } finally {
              r.d();
            }
            var s;
          },
          async destroy() {
            t.dispose();
          },
        };
      }),
      async (e) => ({ ...(await o(e)), id: e.id }));
  });
export default Nf();
