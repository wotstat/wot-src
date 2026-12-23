var e,
  t,
  s = Object.create,
  n = Object.defineProperty,
  r = Object.getOwnPropertyDescriptor,
  a = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  o = Object.prototype.hasOwnProperty,
  l = (e, t) => () => (e && (t = e((e = 0))), t),
  c = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), (e = null)), t.exports),
  u = (e, t, l) => (
    (l = null != e ? s(i(e)) : {}),
    ((e, t, s, i) => {
      if ((t && "object" == typeof t) || "function" == typeof t)
        for (var l, c = a(t), u = 0, d = c.length; u < d; u++)
          ((l = c[u]),
            o.call(e, l) ||
              l === s ||
              n(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(i = r(t, l)) || i.enumerable,
              }));
      return e;
    })(!t && e && e.__esModule ? l : n(l, "default", { value: e, enumerable: !0 }), e)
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
var h = l(() => {});
function f(e, t) {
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
  w,
  x,
  y,
  P,
  E,
  T,
  S = l(() => {
    (h(),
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
        readOr(e, t, s = "silent") {
          const n = e.startsWith("R.images") ? e : m(this.prefix, e),
            r = (function (e, t) {
              const s = t.split(".");
              if (window.R && window.R.images) {
                const t = s[s.length - 1];
                if (!t) return;
                const n = s.slice(0, -1).reduce((e, t) => {
                  if ("object" == typeof e?.[t]) return e[t];
                }, e);
                if (!n) return;
                return "function" == typeof n[t] ? n[t]() : void 0;
              }
              throw new Error("R class with images field is not defined");
            })(e.startsWith("R.images") ? window : this.root, n);
          return void 0 === r ? ("silent" !== s && f(`Resource not found: ${n}`, s), t()) : r;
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
  C = l(() => {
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
function N(e) {
  return e in v;
}
function k(e, t) {
  return window.formatters.getNumberFormat(t, v[e]);
}
function I(e) {
  return e in w;
}
function A(e, t, s = 2) {
  return window.formatters.getRealFormat(t, w[e], s);
}
function j(e, t, s = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, s);
}
function M(e, t, s = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, s);
}
function O(e) {
  const t = /* @__PURE__ */ new Date(1e3 * e);
  return {
    year: t.getFullYear(),
    month: t.getMonth() + 1,
    hours: t.getHours(),
    minutes: t.getMinutes(),
    seconds: t.getSeconds(),
  };
}
function D(e, s) {
  const n = (function (e, t) {
      const s = e.year === t.year;
      var n, r;
      return [
        "datetime_formats",
        "dateRange",
        "dateWithYear",
        s ? "sameYear" : "differentYear",
        s && e.month === t.month ? "sameMonth" : "differentMonth",
        ((r = t),
        (n = e).hours === r.hours && n.minutes === r.minutes && n.seconds === r.seconds
          ? "sameTime"
          : "differentTime"),
      ].join(".");
    })(O(e), O(s)),
    r = t.resolve("strings");
  return {
    start: window.regionalDateTime.getFormattedDateTime(e, r.readOrEmpty(`${n}.start`), !0),
    end: window.regionalDateTime.getFormattedDateTime(s, r.readOrEmpty(`${n}.end`), !0),
  };
}
var B,
  $,
  F = l(() => {
    (C(),
      p(),
      (v = { integral: 0, gold: 1 }),
      (w = { fractional: 0, woZeroDigits: 1 }),
      (x = Object.keys(v)),
      (y = Object.keys(w)),
      (P = { full: b.FullTime, short: b.ShortTime }),
      (E = Object.keys(P)),
      (T = {
        isNumberFormat: N,
        formatNumber: k,
        numberFormats: x,
        isRealFormat: I,
        formatReal: A,
        realFormats: y,
        formatDateTime: j,
        dateTimeFormats: b,
        formatTime: M,
        timeFormats: E,
        formatRange: D,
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
            : f(`Sound not found: ${e}`, "warn");
        }
      }));
  });
function z(e, t, s) {
  const n = e.split("."),
    r = n[n.length - 1];
  if (!r) return;
  const a = n.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, s);
  return a && "function" == typeof a[r] ? (t ? a[r](t) : a[r]()) : void 0;
}
var U,
  V = l(() => {
    (h(),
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
        readOr(e, t, s = "silent") {
          const n = e.startsWith("R.strings") ? e : m(this.prefix, e),
            r = z(n, void 0, e.startsWith("R.strings") ? window : this.root);
          return void 0 === r ? ("silent" !== s && f(`Resource not found: ${n}`, s), t()) : r;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = e.startsWith("R.strings") ? e : m(this.prefix, e),
            s = z(t, void 0, e.startsWith("R.strings") ? window : this.root);
          if (void 0 === s) throw new Error(`Resource not found: ${t}`);
          return s;
        }
        plural(e, t) {
          return this.pluralOr(e, t, () => {});
        }
        pluralOr(e, t, s, n = "silent") {
          const r = e.startsWith("R.strings") ? e : m(this.prefix, e),
            a = z(r, t, e.startsWith("R.strings") ? window : this.root);
          return void 0 === a ? ("silent" !== n && f(`Resource not found: ${r}`, n), s()) : a;
        }
        pluralOrEmpty(e, t, s = "warn") {
          return this.pluralOr(e, t, () => "", s);
        }
      }));
  });
var q,
  G,
  H,
  Q = l(() => {
    (h(),
      _(),
      (U = class {
        root;
        prefix;
        constructor(e = window.R.videos, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, s = "silent") {
          const n = e.startsWith("R.videos") ? e : m(this.prefix, e),
            r = (function (e, t) {
              const s = t.split(".");
              if (window.R && window.R.videos) {
                const t = s[s.length - 1];
                if (!t) return;
                const n = s.slice(0, -1).reduce((e, t) => {
                  if ("object" == typeof e?.[t]) return e[t];
                }, e);
                if (!n) return;
                return "function" == typeof n[t] ? n[t]() : void 0;
              }
              throw new Error("R class with videos field is not defined");
            })(e.startsWith("R.videos") ? window : this.root, n);
          return void 0 === r ? ("silent" !== s && f(`Resource not found: ${e}`, s), t()) : r;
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
    ((q = class {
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
    ((H = d()),
      p(),
      S(),
      F(),
      L(),
      V(),
      Q(),
      W(),
      t.register({
        strings: (0, H.asFunction)(() => new $()).singleton(),
        images: (0, H.asFunction)(() => new g(window.R.images.gui.maps.icons)).singleton(),
        atlases: (0, H.asFunction)(() => new g(window.R.atlases)).singleton(),
        videos: (0, H.asFunction)(() => new U(window.R.videos)).singleton(),
        views: (0, H.asClass)(q).singleton(),
        aliases: (0, H.asClass)(G).singleton(),
        sounds: (0, H.asClass)(B).singleton(),
        langCode: (0, H.asValue)(R.strings.settings.LANGUAGE_CODE()),
        intl: (0, H.asValue)(T),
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
  se = l(() => {
    te();
  }),
  ne = l(() => {
    ((X = "overview"), (Z = "teamScore"), (K = "missionProgress"), (J = "financialReport"));
  });
function re(e) {
  var t,
    s,
    n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var r = e.length;
      for (t = 0; t < r; t++) e[t] && (s = re(e[t])) && (n && (n += " "), (n += s));
    } else for (s in e) e[s] && (n && (n += " "), (n += s));
  return n;
}
function ae() {
  for (var e, t, s = 0, n = "", r = arguments.length; s < r; s++)
    (e = arguments[s]) && (t = re(e)) && (n && (n += " "), (n += t));
  return n;
}
var ie,
  oe = l(() => {});
function le(e, t, s) {
  return 3 * t * (1 - e) ** 2 * e + 3 * s * (1 - e) * e ** 2 + e ** 3;
}
function ce(e, t, s) {
  return 9 * t * (1 - e) ** 2 + 6 * (s - t) * (1 - e) * e + 3 * (1 - s) * e ** 2;
}
var ue = l(() => {
  ie = {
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
        s = Math.pow;
      return e < 0.5 ? (1 - t(1 - s(2 * e, 2))) / 2 : (t(1 - s(-2 * e + 2, 2)) + 1) / 2;
    },
    reverseEaseInOutCirc: (e) => 1 - ie.easeInOutCirc(1 - e),
    easeOutBack: (e) => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
    bezier: (e, t, s, n) => (r) =>
      (1 - r) * (1 - r) * (1 - r) * e +
      3 * (1 - r) * (1 - r) * r * t +
      3 * (1 - r) * r * r * s +
      r * r * r * n,
    cubicBezier: (e, t, s, n) => (r) => {
      const a = (function (e, t, s, n = 1e-5) {
        let r = e;
        for (let a = 0; a < 8; a++) {
          const a = le(r, t, s) - e;
          if (Math.abs(a) < n) return r;
          const i = ce(r, t, s);
          if (Math.abs(i) < n) break;
          r -= a / i;
        }
        return r;
      })(r, e, s);
      return 3 * t * (1 - a) ** 2 * a + 3 * n * (1 - a) * a ** 2 + a ** 3;
    },
  };
});
function de(e) {
  return function (t, s) {
    switch (arguments.length) {
      case 1:
        return function (s) {
          return e(t, s);
        };
      case 2:
        return e(t, s);
    }
  };
}
var pe,
  me,
  he = l(() => {});
function fe(e) {
  return { [pe]: pe, value: e, unit: "millis" };
}
function ge(e) {
  return (0, me[e.unit])(e.value);
}
var _e,
  be = l(() => {
    (he(),
      (pe = Symbol("Duration")),
      fe(0),
      (me = {
        millis: (e) => e,
        seconds: (e) => 1e3 * e,
        minutes: (e) => 1e3 * e * 60,
        hours: (e) => 1e3 * e * 60 * 60,
        days: (e) => 1e3 * e * 60 * 60 * 24,
        weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
      }),
      de(function (e, t) {
        return fe(ge(e) + ge(t));
      }),
      de(function (e, t) {
        return fe(ge(e) - ge(t));
      }),
      de(function (e, t) {
        return fe(ge(e) * t);
      }),
      de(function (e, t) {
        return fe(ge(e) / t);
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
  ve = l(() => {
    be();
  }),
  we = l(() => {
    (be(), ve());
  }),
  xe = l(() => {
    we();
  }),
  ye = l(() => {
    xe();
  }),
  Pe = l(() => {
    Date.now() / 1e3;
  }),
  Ee = l(() => {}),
  Re = l(() => {
    (Pe(), (_e = { start: "start", end: "end" }));
  }),
  Te = l(() => {
    Re();
  });
function Se(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
var Ce = l(() => {});
function Ne(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var ke,
  Ie = l(() => {});
function Ae() {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Ne(!1);
  }
  function s() {
    e.enabled && Ne(!0);
  }
  function n() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", s),
          Ne(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", s))
      : Ne(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, s) => (
        (t[s] = (function (t) {
          return (s) => {
            e.listeners += 1;
            const r = `mouse${t}`,
              a = ke[t]((e) => s([e, "outside"]));
            function i(e) {
              s([e, "inside"]);
            }
            return (
              window.addEventListener(r, i),
              n(),
              () => {
                (a(), window.removeEventListener(r, i), (e.listeners -= 1), n());
              }
            );
          };
        })(s)),
        t
      ),
      {},
    ),
    disable() {
      ((e.enabled = !1), n());
    },
    enable() {
      ((e.enabled = !0), n());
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
  (Ce(),
    Ie(),
    Se("clientResized"),
    Se("self.onScaleUpdated"),
    Se("clientMinimized"),
    (ke = { down: Se("mousedown"), up: Se("mouseup"), move: Se("mousemove") }),
    Ae());
});
function Me(e) {
  engine.call("PlaySound", e);
}
var Oe,
  De,
  Be,
  $e,
  Fe,
  Le,
  ze,
  Ue,
  Ve,
  qe,
  Ge,
  He,
  Qe = l(() => {
    je();
  }),
  We = l(() => {
    (Qe(),
      (Oe = { highlight: "highlight", click: "play", yes1: "yes1" }),
      (De = Object.keys(Oe).reduce((e, t) => ((e[t] = () => Me(Oe[t])), e), {})),
      (Be = { ...De, sound: Me }));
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
    (Ce(),
      (Fe = () => {
        const e = /* @__PURE__ */ new Set(),
          t = (t, s) => {
            for (const n of e.values())
              if (n(t)) {
                s.value = !1;
                break;
              }
          };
        return (s) => (
          e.add(s),
          1 === e.size && (viewEnv.setHitTestEnabled(!0), engine.on("self.onHitTest", t)),
          () => {
            (e.delete(s),
              0 === e.size && (viewEnv.setHitTestEnabled(!1), engine.off("self.onHitTest", t)));
          }
        );
      }),
      (Le = {
        onTextureFrozen: Se("self.onTextureFrozen"),
        onTextureReady: Se("self.onTextureReady"),
        onDomBuilt: Se("self.onDomBuilt"),
        onLoaded: Se("self.onLoaded"),
        onHitTest: Fe(),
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
    ((ze = {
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
        for (const [s, n] of Object.entries(e)) {
          const e = Ke(n);
          void 0 !== e && t.push({ __Type: "GFValueProxy", name: s, ...e });
        }
        return t;
      }),
      (Ve = (e, t) => {
        const s = "GFViewEventProxy";
        if (void 0 !== t) {
          const { args: n, ...r } = t;
          return void 0 !== n
            ? viewEnv.handleViewEvent({ __Type: s, type: e, ...r, arguments: Ue(n) })
            : viewEnv.handleViewEvent({ __Type: s, type: e, ...r });
        }
        return viewEnv.handleViewEvent({ __Type: s, type: e });
      }),
      (qe = /* @__PURE__ */ new Map()),
      (Ge = /* @__PURE__ */ new Map()),
      (He = {
        close(e) {
          Ve("popover" === e ? ze.popover : ze.close);
        },
        closeView() {
          Ve(ze.close);
        },
        minimize() {
          Ve(ze.minimize);
        },
        move(e) {
          Ve(ze.move, { isMouseEvent: !0, on: e });
        },
        popover: {
          open({
            contentID: e,
            decoratorID: t = 0,
            targetID: s,
            direction: n,
            boundingBox: r,
            args: a,
          }) {
            var i;
            Ve(ze.popover, {
              contentID: e,
              decoratorID: t,
              targetID: s,
              direction: n,
              bbox:
                ((i = r),
                { __Type: "GFBoundingBox", x: i.x, y: i.y, width: i.width, height: i.height }),
              on: !0,
              isMouseEvent: !0,
              args: a,
            });
          },
          close() {
            Ve(ze.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, s = 0, n) {
            (Ve(ze.tooltip, {
              contentID: t,
              decoratorID: s,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: n,
            }),
              qe.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, s = 0) {
            (Ve(ze.tooltip, { contentID: t, decoratorID: s, targetID: e, on: !1 }),
              qe.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(qe.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, s = 0, n) {
            (Ve(ze.contextMenu, {
              contentID: t,
              decoratorID: s,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: n,
            }),
              Ge.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, s = 0) {
            (Ve(ze.contextMenu, {
              contentID: t,
              decoratorID: s,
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
function st(e) {
  e.forEach((e) => {
    const t = et.get(e);
    t && t.forEach((e) => e(Je.added));
  });
}
function nt(e) {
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
            engine.off("subViews.onAdded", st),
            engine.off("subViews.onRemoved", nt),
            void (e = !1)
          );
        !1 === e &&
          et.size > 0 &&
          (engine.on("subViews.onAdded", st), engine.on("subViews.onRemoved", nt), (e = !0));
      };
    })());
});
var at,
  it = l(() => {
    (Qe(),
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
function ot(e) {
  const t = { callbacks: /* @__PURE__ */ new Map(), callbackId: void 0 };
  function s(e, ...s) {
    const n = t.callbacks.get(e);
    if (n) for (let t = 0; t < n.length; t++) n[t](...s);
  }
  return function (n, r) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, s));
    const a = (function (e) {
      const s = t.callbacks.get(e);
      if (s) return s;
      const n = [];
      return (t.callbacks.set(e, n), n);
    })(n);
    return (
      -1 === a.indexOf(r) && a.push(r),
      () =>
        (function (n, r) {
          const a = t.callbacks.get(n);
          if (!a) return console.warn(`Can't unsubscribe ${n} because no subscribers was found`);
          const i = a.indexOf(r);
          if (i < 0)
            return console.warn(`Can't unsubscribe ${String(n)} because callback was not found`);
          (a.splice(i, 1),
            0 === a.length && t.callbacks.delete(n),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, s), (t.callbackId = void 0)));
        })(n, r)
    );
  };
}
var lt = l(() => {
    (window.sharedLayout,
      {
        nodeAdded: ot(
          (at = {
            NodeAdded: "layoutNodeAdded",
            NodeUpdated: "layoutNodeUpdated",
            NodeRemoved: "layoutNodeRemoved",
          }).NodeAdded,
        ),
        nodeUpdated: ot(at.NodeUpdated),
        nodeRemoved: ot(at.NodeRemoved),
      });
  }),
  ct = l(() => {
    (ye(), Te(), Qe(), We(), it(), lt());
  }),
  ut = l(() => {
    (ct(), lt());
  });
var dt,
  pt,
  mt = l(() => {}),
  ht = l(() => {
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
function ft(
  { initializer: e = !0, rootId: t = 0, getRoot: s = pt, context: n = "model" } = {},
  { name: r = "DataLayer" } = {},
) {
  const a = /* @__PURE__ */ new Map(),
    i = { subscribersNotified: new dt() },
    o = engine.whenReady.then(() => {
      function e(e, t, s) {
        (s.forEach((s) => {
          const n = a.get(s);
          void 0 !== n && n(e, t);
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
  function l() {
    try {
      const e = s(t);
      return n.split(".").reduce((e, t) => e[t], e);
    } catch (e) {
      throw new Error(`Failure get root of ${r}. Root id: ${t}. Context: ${n}`);
    }
  }
  const c = (e) => {
    const s = l();
    if ("string" != typeof e || 0 === e.length) return s;
    try {
      return e.split(".").reduce((e, t) => {
        if (!(t in e)) throw new Error(`Key "${t}" doesn't exists in part of model`);
        const s = e[t];
        return "function" == typeof s ? s.bind(e) : s;
      }, s);
    } catch (a) {
      throw new Error(`Failure readByPath in ${r}. Root id: ${t}. Context: ${n}:\n${a}\n`);
    }
  };
  function u(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? a.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (s, r) => {
      const i = (function (e, t, s) {
        return viewEnv.addDataChangedCallback(e, t, s);
      })("string" == typeof r ? `${n}.${r}` : n, t, !0);
      return (a.set(i, s), e && s(c(r), []), i);
    },
    readByPath: c,
    readSafeByPath: (e) => {
      const t = l();
      return "string" != typeof e || 0 === e.length
        ? t
        : e.split(".").reduce((e, t) => {
            const s = e?.[t];
            return "function" == typeof s ? s.bind(e) : s;
          }, t);
    },
    createCallback: (e, t) => {
      const s = c(t);
      return (...t) => {
        s(e(...t));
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
      o.then((e) => e());
    },
    unsubscribe: u,
    events: i,
  };
}
var gt = l(() => {
  (ut(), ht(), (pt = (e) => (0 === e ? window : window.subViews.get(e))));
});
function _t(e, t) {
  return t
    ? (function (e, t) {
        if (!t) return e;
        const s = (function (e) {
          return e.startsWith("model") ? e.split(".").slice(1).join(".") : e;
        })(t);
        return e ? (0 === s.length ? e : `${s}.${e}`) : s;
      })(e, t.context)
    : e;
}
var bt,
  vt,
  wt,
  xt = l(() => {
    ht();
  }),
  yt = l(() => {
    (gt(), xt());
  }),
  Pt = l(() => {});
function Et(e, { shallow: t = !0, depth: s = 0, maxDepth: n = 32 } = {}) {
  const r = e,
    a = typeof e;
  if (s > n) throw new Error(`Too deeply nested to copy. Max is ${n}.`);
  if (bt.has(a)) return r;
  if ("function" === a) return;
  if (null === r) return r;
  const i = { depth: s + 1, maxDepth: n };
  if (Array.isArray(r)) return r.map((e) => Et(e, i));
  if ("object" === a) {
    const n = r.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === n) return e.map((e) => Et(e.value, i));
    if ("Dict" === n) return;
    if ("UNKNOWN" === n) return;
    if (n.includes(":ViewModel:") || "Object" === n) {
      if (t && 0 === s) {
        const e = {};
        for (const t in r) {
          const s = r[t];
          vt.has(typeof s) && (e[t] = s);
        }
        return e;
      }
      {
        const e = {};
        for (const t in r) {
          const s = r[t],
            n = s?.constructor?.name ?? "UNKNOWN";
          wt.has(n) || "function" == typeof s || (e[t] = Et(s, i));
        }
        return e;
      }
    }
    const a = {};
    for (const e of Object.keys(r)) "function" != typeof r[e] && (a[e] = Et(r[e], i));
    return a;
  }
  return (console.error("Incorrect value to clone model", r), r);
}
var Rt = l(() => {
    ((bt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (vt = new Set(["number", "string", "boolean", "bigint"])),
      (wt = new Set(["Dict"])));
  }),
  Tt = l(() => {}),
  St = l(() => {}),
  Ct = l(() => {}),
  Nt = l(() => {}),
  kt = l(() => {}),
  It = l(() => {}),
  At = l(() => {
    (Tt(), St(), Ct(), Nt(), kt(), It());
  }),
  jt = l(() => {});
function Mt() {}
function Ot(e) {
  return e;
}
function Dt() {
  return !1;
}
function Bt() {
  throw new Error("Unreachable absurd brach");
}
var $t,
  Ft = l(() => {});
function Lt(e, t, s, n) {
  return (e.addEventListener(t, s, n), () => e.removeEventListener(t, s, n));
}
var zt = l(() => {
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
var Ut = l(() => {
  Ft();
});
var Vt = l(() => {});
var qt,
  Gt,
  Ht = l(() => {
    ("symbol" != typeof Symbol.dispose &&
      Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
      "symbol" != typeof Symbol.asyncDispose &&
        Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }));
  }),
  Qt = l(() => {
    !(function () {
      if (!self.fetch) {
        ((i.prototype.append = function (e, t) {
          ((e = r(e)), (t = a(t)));
          var s = this.map[e];
          (s || ((s = []), (this.map[e] = s)), s.push(t));
        }),
          (i.prototype.delete = function (e) {
            delete this.map[r(e)];
          }),
          (i.prototype.get = function (e) {
            var t = this.map[r(e)];
            return t ? t[0] : null;
          }),
          (i.prototype.getAll = function (e) {
            return this.map[r(e)] || [];
          }),
          (i.prototype.has = function (e) {
            return this.map.hasOwnProperty(r(e));
          }),
          (i.prototype.set = function (e, t) {
            this.map[r(e)] = [a(t)];
          }),
          (i.prototype.forEach = function (e) {
            var t = this;
            Object.getOwnPropertyNames(this.map).forEach(function (s) {
              e(s, t.map[s]);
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
          s = ["DELETE", "GET", "HEAD", "OPTIONS", "POST", "PUT"],
          n = !(
            "undefined" == typeof window ||
            !window.ActiveXObject ||
            (window.XMLHttpRequest && new XMLHttpRequest().dispatchEvent)
          );
        (u.call(d.prototype),
          u.call(h.prototype),
          (self.Headers = i),
          (self.Request = d),
          (self.Response = h),
          (self.fetch = function (t, s) {
            var r;
            return (
              (r = d.prototype.isPrototypeOf(t) && !s ? t : new d(t, s)),
              new fetch.Promise(function (t, s) {
                var a = (function () {
                  return n && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                    ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                    : new XMLHttpRequest();
                })();
                function i() {
                  if (4 === a.readyState) {
                    var e = 1223 === a.status ? 204 : a.status;
                    if (e < 100 || e > 599)
                      s(/* @__PURE__ */ new TypeError("Network request failed"));
                    else {
                      var n = {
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
                      t(new h("response" in a ? a.response : a.responseText, n));
                    }
                  }
                }
                ("cors" === r.credentials && (a.withCredentials = !0),
                  (a.onreadystatechange = i),
                  self.usingActiveXhr ||
                    ((a.onload = i),
                    (a.onerror = function () {
                      s(/* @__PURE__ */ new TypeError("Network request failed"));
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
      function i(e) {
        this.map = {};
        var t = this;
        e instanceof i
          ? e.forEach(function (e, s) {
              s.forEach(function (s) {
                t.append(e, s);
              });
            })
          : e &&
            Object.getOwnPropertyNames(e).forEach(function (s) {
              t.append(s, e[s]);
            });
      }
      function o(e) {
        if (e.bodyUsed) return fetch.Promise.reject(/* @__PURE__ */ new TypeError("Already read"));
        e.bodyUsed = !0;
      }
      function l(e) {
        return new fetch.Promise(function (t, s) {
          ((e.onload = function () {
            t(e.result);
          }),
            (e.onerror = function () {
              s(e.error);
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
          (this._initBody = function (s) {
            if (((this._bodyInit = s), "string" == typeof s)) this._bodyText = s;
            else if (e && Blob.prototype.isPrototypeOf(s)) this._bodyBlob = s;
            else if (t && FormData.prototype.isPrototypeOf(s)) this._bodyFormData = s;
            else {
              if (s) throw new Error("unsupported BodyInit type");
              this._bodyText = "";
            }
          }),
          e
            ? ((this.blob = function () {
                var e = o(this);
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
                  s = o(this);
                if (s) return s;
                if (this._bodyBlob)
                  return ((e = this._bodyBlob), (t = new FileReader()).readAsText(e), l(t));
                if (this._bodyFormData) throw new Error("could not read FormData body as text");
                return fetch.Promise.resolve(this._bodyText);
              }))
            : (this.text = function () {
                var e = o(this);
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
        var n, r;
        if (
          ((t = t || {}),
          (this.url = e),
          (this.credentials = t.credentials || "omit"),
          (this.headers = new i(t.headers)),
          (this.method =
            ((n = t.method || "GET"), (r = n.toUpperCase()), s.indexOf(r) > -1 ? r : n)),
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
                var s = e.split("="),
                  n = s.shift().replace(/\+/g, " "),
                  r = s.join("=").replace(/\+/g, " ");
                t.append(decodeURIComponent(n), decodeURIComponent(r));
              }
            }),
          t
        );
      }
      function m(e) {
        var t = new i();
        return (
          e
            .getAllResponseHeaders()
            .trim()
            .split("\n")
            .forEach(function (e) {
              var s = e.trim().split(":"),
                n = s.shift().trim(),
                r = s.join(":").trim();
              t.append(n, r);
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
    })();
  }),
  Wt = l(() => {
    (Qt(), (qt = fetch));
  });
function Yt(e, t) {
  return e.reduce((e, s) => ({ ...e, [`${t}_${s}`.toUpperCase()]: `${t}${s}` }), {});
}
var Xt = l(() => {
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
  Zt = l(() => {}),
  Kt = l(() => {});
var Jt = l(() => {}),
  es = l(() => {
    Jt();
  }),
  ts = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  ss = l(() => {
    ts();
  }),
  ns = l(() => {}),
  rs = l(() => {}),
  as = l(() => {}),
  is = l(() => {}),
  os = l(() => {}),
  ls = l(() => {}),
  cs = l(() => {}),
  us = l(() => {}),
  ds = l(() => {});
function ps(e, t) {
  e || console.error(t || "Assertion failed");
}
var ms = l(() => {
  ps.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function hs(e, t, s) {
  return "function" == typeof t
    ? fs(0, e, t)
    : (ps(void 0 !== s, "fn must be defined"), fs(e, t, s));
}
function fs(e, t, s) {
  const n = new Array(t - e);
  for (let r = e; r < t; r++) n[r] = s(r);
  return n;
}
var gs,
  _s,
  bs = l(() => {
    ms();
  }),
  vs = l(() => {}),
  ws = l(() => {}),
  xs = l(() => {}),
  ys = l(() => {}),
  Ps = l(() => {}),
  Es = l(() => {}),
  Rs = l(() => {}),
  Ts = l(() => {}),
  Ss = l(() => {}),
  Cs = l(() => {
    (se(), ["ko", "no"].includes(t.resolve("langCode")));
  }),
  Ns = l(() => {}),
  ks = l(() => {}),
  Is = l(() => {}),
  As = l(() => {}),
  js = l(() => {}),
  Ms = l(() => {}),
  Os = l(() => {});
function Ds(e) {
  const t = [],
    s = e
      .replace(/&nbsp;/g, " ")
      .replace(/ /g, " ")
      .matchAll(
        /[(（《「]*["'][^'"]*["'][。，:;：；—！!？?》」•%)、]*|.*?(?=[(（《「]*["'])|.*/gsu,
      );
  for (const [n] of s) {
    const e = n.matchAll(
      /[(（《「“‘'"]*[\u4E00-\u9FFF\u3400-\u4DBF%][。，:;：；—！!？?》」•%)、’”'"]*|[(（《「“‘'"]*[a-zA-Z0-9-.,]+[。，:;：；—！!？?》」•%)、’”'"]*|\xa0|[^\u4E00-\u9FFF\u3400-\u4DBF\s]/gu,
    );
    for (const [s] of e) t.push(s);
  }
  return t;
}
function Bs(e) {
  const t = [],
    s = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
      );
  for (const [n] of s) t.push(n);
  return t;
}
function $s(e) {
  const t = [],
    s = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
      );
  for (const [n] of s) t.push(n);
  return t;
}
function Fs(e) {
  const t = [],
    s = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『"《]?[\u0E00-\u0E7F%](?:[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E。!?,.:、…・/ー—–!%+?）)】」"》』]+)?|[「【(（『《"]?\d+(?:,\d{3})*(?:-\d+(?:,\d{3})*)?(?:\s*[a-zA-Z\u0E00-\u0E7F/%]+)?(?:[。.,，、:;：；!?）)】」"》・%)、]+)?|[「【(（『《"]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?"》】」）)』]+)?|[\u00A0 ]|[^\s]/gu,
      );
  for (const [n] of s)
    /^\s+$/.test(n)
      ? t.length
        ? (t[t.length - 1] += n)
        : t.push(n)
      : 1 === t.length && t[0]?.startsWith("  ")
        ? (t[0] = " " + n)
        : t.push(n);
  return t;
}
function Ls(e) {
  return e.split(" ");
}
var zs,
  Us = l(() => {
    ((gs = { zh_cn: Ds, zh_sg: Ds, zh_tw: Ds, ja: Bs, ko: $s, th: Fs }),
      (_s = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Vs = l(() => {}),
  qs = l(() => {
    (oe(),
      ue(),
      yt(),
      Pt(),
      Rt(),
      At(),
      jt(),
      ut(),
      Ft(),
      zt(),
      Ut(),
      Vt(),
      Ht(),
      Wt(),
      Xt(),
      es(),
      ss(),
      Kt(),
      ns(),
      rs(),
      as(),
      is(),
      os(),
      ls(),
      cs(),
      Zt(),
      us(),
      ds(),
      bs(),
      ms(),
      ht(),
      xe(),
      vs(),
      ws(),
      xs(),
      ys(),
      Ps(),
      Es(),
      mt(),
      Rs(),
      Ts(),
      Ss(),
      Cs(),
      Ee(),
      Pe(),
      Ns(),
      ks(),
      Is(),
      As(),
      js(),
      Ms(),
      Os(),
      Us(),
      Vs());
  });
function Gs() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}
var Hs,
  Qs,
  Ws,
  Ys,
  Xs = l(() => {
    (ne(),
      qs(),
      (zs = { overview: X, teamsStatistics: Z, progression: K, financialReport: J }),
      Object.values(zs));
  }),
  Zs = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  Ks = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  }),
  Js = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  });
function en(e) {
  const s = e;
  return (0, Hs.forwardRef)(function (e, n) {
    const r = e,
      a = (0, Qs.useAdaptive)(r, r.adaptive),
      { path: i, ...o } = a,
      l = a.images ?? t.resolve("images"),
      c = { ...o, ref: n };
    {
      const e = i ? l.readOr(i, Ys, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Ws.jsx)(s, { ...c, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Ws.jsx)(s, { ...c, unknown: !0 });
    }
  });
}
var tn,
  sn,
  nn,
  rn,
  an,
  on,
  ln = l(() => {
    (se(), (Hs = /* @__PURE__ */ u(Zs(), 1)), (Qs = Ks()), (Ws = Js()), (Ys = () => {}));
  }),
  cn = l(() => {
    ((tn = /* @__PURE__ */ u(Zs(), 1)),
      ln(),
      (sn = Js()),
      (nn = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, tn.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: s,
            fit: n,
            position: r,
            width: a,
            src: i,
            height: o,
            unselectable: l,
            unknownStyle: c = nn,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, sn.jsx)("div", {
            ...u,
            ref: t,
            style: { width: e.width, height: e.height, ...c, ...e.style },
          });
        }
        const {
          repeat: s,
          fit: n,
          position: r,
          width: a,
          height: i,
          unknownStyle: o,
          unselectable: l,
          ...c
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, sn.jsx)("div", {
          ...c,
          ref: t,
          style: {
            backgroundImage: `url(${e.src})`,
            backgroundRepeat: s ?? "no-repeat",
            backgroundSize: n ?? "contain",
            backgroundPosition: r ?? "center center",
            width: "number" == typeof a ? `${a}rem` : a,
            height: "number" == typeof i ? `${i}rem` : i,
            ...c.style,
          },
        });
      }),
      (rn = en(
        (0, tn.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: s,
              fit: n,
              position: r,
              width: a,
              src: i,
              height: o,
              unselectable: l,
              unknown: c,
              unknownStyle: u = nn,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, sn.jsx)("div", {
              ...d,
              ref: t,
              style: { width: e.width, height: e.height, ...u, ...e.style },
            });
          }
          const {
            repeat: s,
            fit: n,
            position: r,
            width: a,
            height: i,
            unknownStyle: o,
            unknown: l,
            unselectable: c,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, sn.jsx)("div", {
            ...u,
            ref: t,
            style: {
              backgroundImage: `url(${e.src})`,
              backgroundRepeat: s ?? "no-repeat",
              backgroundSize: n ?? "contain",
              backgroundPosition: r ?? "center center",
              width: "number" == typeof a ? `${a}rem` : a,
              height: "number" == typeof i ? `${i}rem` : i,
              ...u.style,
            },
          });
        }),
      )),
      en(
        (0, tn.forwardRef)(function (e, t) {
          const {
            width: s,
            height: n,
            src: r,
            unselectable: a,
            unknown: i,
            unknownStyle: o = nn,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, sn.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...o },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, sn.jsx)("img", {
                ...l,
                ref: t,
                src: r,
                width: s,
                height: n,
              });
        }),
      ));
  }),
  un = l(() => {
    an = { base: "Divider_80a19f4b" };
  });
function dn({ classNames: e }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, on.jsx)("div", {
    className: ae(an.base, e?.base),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, on.jsx)(rn, {
      className: e?.image,
      width: "100%",
      height: "100%",
      path: "post_battle.row_divider",
      fit: "cover",
    }),
  });
}
var pn,
  mn,
  hn,
  fn,
  gn,
  _n,
  bn = l(() => {
    (cn(), qs(), un(), (on = Js()));
  }),
  vn = l(() => {
    ((pn = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (mn = (e) => (t) => {
        e.forEach((e) => pn(e, t));
      }));
  }),
  wn = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  xn = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  }),
  yn = l(() => {
    ((hn = /* @__PURE__ */ u(Zs(), 1)),
      (fn = (e) => {
        const t = (0, hn.useRef)(void 0);
        return (
          (0, hn.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  Pn = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  }),
  En = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  });
function Rn(e) {
  const t = (0, gn.useRef)(e);
  return (
    (0, gn.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, gn.useCallback)((...e) => (0, t.current)(...e), _n)
  );
}
var Tn,
  Sn = l(() => {
    ((gn = /* @__PURE__ */ u(Zs(), 1)), (_n = []));
  }),
  Cn = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), Sn());
  }),
  Nn = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs(), Cn());
  }),
  kn = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  In = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  An = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  });
function jn(e) {
  (0, Tn.useEffect)(() => e, []);
}
var Mn,
  On,
  Dn,
  Bn,
  $n,
  Fn,
  Ln,
  zn,
  Un,
  Vn,
  qn,
  Gn,
  Hn,
  Qn = l(() => {
    Tn = /* @__PURE__ */ u(Zs(), 1);
  }),
  Wn = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), Qn());
  }),
  Yn = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), Sn());
  }),
  Xn = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  Zn = l(() => {
    qs();
  }),
  Kn = l(() => {
    ((Mn = /* @__PURE__ */ u(Zs(), 1)), qs(), cc(), Zn(), Js(), (0, Mn.createContext)(void 0));
  }),
  Jn = l(() => {
    Kn();
  }),
  er = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs(), Jn());
  }),
  tr = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  sr = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  });
function nr(e, t) {
  Hn ? (t.delete(e), e(0)) : (t.add(e), rr());
}
function rr() {
  qn < 0 && ((qn = 0), "demand" !== Dn.frameLoop && Vn(ar));
}
function ar() {
  ~qn && (Vn(ar), Dn.batchedUpdates(ir));
}
function ir() {
  const e = qn;
  qn = Dn.now();
  const t = Un(qn);
  (t && (lr(zn.splice(0, t), (e) => e.handler()), (Gn -= t)),
    Gn
      ? ($n.flush(),
        On.flush(e ? Math.min(64, qn - e) : 16.667),
        Fn.flush(),
        Bn.flush(),
        Ln.flush())
      : (qn = -1));
}
function or() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(s) {
      ((Gn += t != e || e.has(s) ? 0 : 1), e.add(s));
    },
    delete: (s) => ((Gn -= t == e && e.has(s) ? 1 : 0), e.delete(s)),
    flush(s) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (Gn -= t.size),
        lr(t, (t) => t(s) && e.add(t)),
        (Gn += e.size),
        (t = e));
    },
  };
}
function lr(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (s) {
      Dn.catch(s);
    }
  });
}
var cr,
  ur,
  dr,
  pr,
  mr,
  hr,
  fr,
  gr,
  _r,
  br,
  vr,
  wr,
  xr,
  yr,
  Pr,
  Er,
  Rr,
  Tr,
  Sr,
  Cr,
  Nr,
  kr,
  Ir,
  Ar,
  jr,
  Mr,
  Or,
  Dr,
  Br,
  $r,
  Fr,
  Lr,
  zr,
  Ur,
  Vr,
  qr,
  Gr,
  Hr,
  Qr,
  Wr,
  Yr,
  Xr,
  Zr,
  Kr,
  Jr,
  ea,
  ta,
  sa,
  na,
  ra,
  aa,
  ia,
  oa,
  la,
  ca,
  ua,
  da,
  pa,
  ma,
  ha,
  fa,
  ga,
  _a,
  ba,
  va,
  wa,
  xa,
  ya,
  Pa,
  Ea,
  Ra,
  Ta,
  Sa = l(() => {
    ((On = or()),
      (Dn = (e) => nr(e, On)),
      (Bn = or()),
      (Dn.write = (e) => nr(e, Bn)),
      ($n = or()),
      (Dn.onStart = (e) => nr(e, $n)),
      (Fn = or()),
      (Dn.onFrame = (e) => nr(e, Fn)),
      (Ln = or()),
      (Dn.onFinish = (e) => nr(e, Ln)),
      (zn = []),
      (Dn.setTimeout = (e, t) => {
        const s = Dn.now() + t,
          n = () => {
            const e = zn.findIndex((e) => e.cancel == n);
            (~e && zn.splice(e, 1), (Gn -= ~e ? 1 : 0));
          },
          r = { time: s, handler: e, cancel: n };
        return (zn.splice(Un(s), 0, r), (Gn += 1), rr(), r);
      }),
      (Un = (e) => ~(~zn.findIndex((t) => t.time > e) || ~zn.length)),
      (Dn.cancel = (e) => {
        ($n.delete(e), Fn.delete(e), Ln.delete(e), On.delete(e), Bn.delete(e));
      }),
      (Dn.sync = (e) => {
        ((Hn = !0), Dn.batchedUpdates(e), (Hn = !1));
      }),
      (Dn.throttle = (e) => {
        let t;
        function s() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function n(...e) {
          ((t = e), Dn.onStart(s));
        }
        return (
          (n.handler = e),
          (n.cancel = () => {
            ($n.delete(s), (t = null));
          }),
          n
        );
      }),
      (Vn = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (Dn.use = (e) => (Vn = e)),
      (Dn.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (Dn.batchedUpdates = (e) => e()),
      (Dn.catch = console.error),
      (Dn.frameLoop = "always"),
      (Dn.advance = () => {
        "demand" !== Dn.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : ir();
      }),
      (qn = -1),
      (Gn = 0),
      (Hn = !1));
  });
function Ca() {}
function Na(e, t) {
  if (br.arr(e)) {
    if (!br.arr(t) || e.length !== t.length) return !1;
    for (let s = 0; s < e.length; s++) if (e[s] !== t[s]) return !1;
    return !0;
  }
  return e === t;
}
function ka(e, t, s) {
  if (br.arr(e)) for (let n = 0; n < e.length; n++) t.call(s, e[n], `${n}`);
  else for (const n in e) e.hasOwnProperty(n) && t.call(s, e[n], n);
}
function Ia(e, t) {
  if (e.size) {
    const s = Array.from(e);
    (e.clear(), vr(s, t));
  }
}
function Aa() {
  (Nr.forEach(ja), Nr.clear(), Dn(Oa));
}
function ja(e) {
  kr.includes(e) || Ma(e);
}
function Ma(e) {
  kr.splice(
    (function (e, t) {
      const s = e.findIndex(t);
      return s < 0 ? e.length : s;
    })(kr, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Oa(e) {
  const t = Ir;
  for (let s = 0; s < kr.length; s++) {
    const n = kr[s];
    ((Ar = n.priority), n.idle || (Sr(n), n.advance(e), n.idle || t.push(n)));
  }
  return ((Ar = 0), ((Ir = kr).length = 0), (kr = t).length > 0);
}
function Da(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function Ba(e, t, s) {
  return (
    s < 0 && (s += 1),
    s > 1 && (s -= 1),
    s < 1 / 6 ? e + 6 * (t - e) * s : s < 0.5 ? t : s < 2 / 3 ? e + (t - e) * (2 / 3 - s) * 6 : e
  );
}
function $a(e, t, s) {
  const n = s < 0.5 ? s * (1 + t) : s + t - s * t,
    r = 2 * s - n,
    a = Ba(r, n, e + 1 / 3),
    i = Ba(r, n, e),
    o = Ba(r, n, e - 1 / 3);
  return (Math.round(255 * a) << 24) | (Math.round(255 * i) << 16) | (Math.round(255 * o) << 8);
}
function Fa(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function La(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function za(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function Ua(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function Va(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = qr.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : Rr && void 0 !== Rr[e]
          ? Rr[e]
          : (t = $r.exec(e))
            ? ((Fa(t[1]) << 24) | (Fa(t[2]) << 16) | (Fa(t[3]) << 8) | 255) >>> 0
            : (t = Fr.exec(e))
              ? ((Fa(t[1]) << 24) | (Fa(t[2]) << 16) | (Fa(t[3]) << 8) | za(t[4])) >>> 0
              : (t = Ur.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = Gr.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = Vr.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Lr.exec(e))
                      ? (255 | $a(La(t[1]), Ua(t[2]), Ua(t[3]))) >>> 0
                      : (t = zr.exec(e))
                        ? ($a(La(t[1]), Ua(t[2]), Ua(t[3])) | za(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function qa(e, t) {
  const s = e[sa];
  s &&
    s.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function Ga(e, t) {
  if (e[ta]) {
    let s = e[sa];
    (s || la(e, sa, (s = /* @__PURE__ */ new Set())),
      s.has(t) || (s.add(t), e.observerAdded && e.observerAdded(s.size, t)));
  }
  return t;
}
function Ha(e, t) {
  const s = e[sa];
  if (s && s.has(t)) {
    const n = s.size - 1;
    (n ? s.delete(t) : (e[sa] = null), e.observerRemoved && e.observerRemoved(n, t));
  }
}
function Qa(e) {
  return br.str(e) && ("#" == e[0] || /\d/.test(e) || (!yr() && ma.test(e)) || e in (Rr || {}));
}
function Wa() {
  const e = (0, cr.useState)()[1],
    t = Ea();
  return () => {
    t.current && e(Math.random());
  };
}
function Ya(e) {
  const t = (0, hr.useRef)();
  return (
    (0, hr.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var Xa,
  Za,
  Ka,
  Ja,
  ei,
  ti,
  si,
  ni,
  ri,
  ai,
  ii,
  oi,
  li,
  ci,
  ui,
  di,
  pi,
  mi,
  hi = l(() => {
    (Sa(),
      /* @__PURE__ */ u(Zs(), 1),
      (cr = /* @__PURE__ */ u(Zs(), 1)),
      (ur = /* @__PURE__ */ u(Zs(), 1)),
      (dr = /* @__PURE__ */ u(Zs(), 1)),
      (pr = /* @__PURE__ */ u(Zs(), 1)),
      (mr = /* @__PURE__ */ u(Zs(), 1)),
      (hr = /* @__PURE__ */ u(Zs(), 1)),
      /* @__PURE__ */ u(Zs(), 1),
      (fr = Object.defineProperty),
      ((e, t) => {
        for (var s in t) fr(e, s, { get: t[s], enumerable: !0 });
      })((gr = {}), {
        assign: () => Cr,
        colors: () => Rr,
        createStringInterpolator: () => Pr,
        skipAnimation: () => Tr,
        to: () => Er,
        willAdvance: () => Sr,
      }),
      (_r = (e, t, s) => Object.defineProperty(e, t, { value: s, writable: !0, configurable: !0 })),
      (br = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (vr = (e, t) => e.forEach(t)),
      (wr = (e) => (br.und(e) ? [] : br.arr(e) ? e : [e])),
      (xr = (e, ...t) => Ia(e, (e) => e(...t))),
      (yr = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (Rr = null),
      (Tr = !1),
      (Sr = Ca),
      (Cr = (e) => {
        (e.to && (Er = e.to),
          e.now && (Dn.now = e.now),
          void 0 !== e.colors && (Rr = e.colors),
          null != e.skipAnimation && (Tr = e.skipAnimation),
          e.createStringInterpolator && (Pr = e.createStringInterpolator),
          e.requestAnimationFrame && Dn.use(e.requestAnimationFrame),
          e.batchedUpdates && (Dn.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (Sr = e.willAdvance),
          e.frameLoop && (Dn.frameLoop = e.frameLoop));
      }),
      (Nr = /* @__PURE__ */ new Set()),
      (kr = []),
      (Ir = []),
      (Ar = 0),
      (jr = {
        get idle() {
          return !Nr.size && !kr.length;
        },
        start(e) {
          Ar > e.priority ? (Nr.add(e), Dn.onStart(Aa)) : (ja(e), Dn(Oa));
        },
        advance: Oa,
        sort(e) {
          if (Ar) Dn.onFrame(() => jr.sort(e));
          else {
            const t = kr.indexOf(e);
            ~t && (kr.splice(t, 1), Ma(e));
          }
        },
        clear() {
          ((kr = []), Nr.clear());
        },
      }),
      (Mr = (e, t, s) => Math.min(Math.max(s, e), t)),
      (Or = {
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
      (Br = (Dr = "[-+]?\\d*\\.?\\d+") + "%"),
      ($r = new RegExp("rgb" + Da(Dr, Dr, Dr))),
      (Fr = new RegExp("rgba" + Da(Dr, Dr, Dr, Dr))),
      (Lr = new RegExp("hsl" + Da(Dr, Br, Br))),
      (zr = new RegExp("hsla" + Da(Dr, Br, Br, Dr))),
      (Ur = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Vr = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (qr = /^#([0-9a-fA-F]{6})$/),
      (Gr = /^#([0-9a-fA-F]{8})$/),
      (Hr = (e, t, s) => {
        if (br.fun(e)) return e;
        if (br.arr(e)) return Hr({ range: e, output: t, extrapolate: s });
        if (br.str(e.output[0])) return Pr(e);
        const n = e,
          r = n.output,
          a = n.range || [0, 1],
          i = n.extrapolateLeft || n.extrapolate || "extend",
          o = n.extrapolateRight || n.extrapolate || "extend",
          l = n.easing || ((e) => e);
        return (e) => {
          const t = (function (e, t) {
            for (var s = 1; s < t.length - 1 && !(t[s] >= e); ++s);
            return s - 1;
          })(e, a);
          return (function (e, t, s, n, r, a, i, o, l) {
            let c = l ? l(e) : e;
            if (c < t) {
              if ("identity" === i) return c;
              "clamp" === i && (c = t);
            }
            if (c > s) {
              if ("identity" === o) return c;
              "clamp" === o && (c = s);
            }
            return n === r
              ? n
              : t === s
                ? e <= t
                  ? n
                  : r
                : (t === -1 / 0 ? (c = -c) : s === 1 / 0 ? (c -= t) : (c = (c - t) / (s - t)),
                  (c = a(c)),
                  n === -1 / 0 ? (c = -c) : r === 1 / 0 ? (c += n) : (c = c * (r - n) + n),
                  c);
          })(e, a[t], a[t + 1], r[t], r[t + 1], l, i, o, n.map);
        };
      }),
      (Qr =
        (e, t = "end") =>
        (s) => {
          const n = (s = "end" === t ? Math.min(s, 0.999) : Math.max(s, 0.001)) * e;
          return Mr(0, 1, ("end" === t ? Math.floor(n) : Math.ceil(n)) / e);
        }),
      (Yr = 1.525 * (Wr = 1.70158)),
      (Xr = Wr + 1),
      (Zr = (2 * Math.PI) / 3),
      (Kr = (2 * Math.PI) / 4.5),
      (ea = {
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
        easeInBack: (e) => Xr * e * e * e - Wr * e * e,
        easeOutBack: (e) => 1 + Xr * Math.pow(e - 1, 3) + Wr * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - Yr)) / 2
            : (Math.pow(2 * e - 2, 2) * ((Yr + 1) * (2 * e - 2) + Yr) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * Zr),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * Zr) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * Kr)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * Kr)) / 2 + 1,
        easeInBounce: (e) => 1 - Jr(1 - e),
        easeOutBounce: (Jr = (e) => {
          const t = 7.5625,
            s = 2.75;
          return e < 1 / s
            ? t * e * e
            : e < 2 / s
              ? t * (e -= 1.5 / s) * e + 0.75
              : e < 2.5 / s
                ? t * (e -= 2.25 / s) * e + 0.9375
                : t * (e -= 2.625 / s) * e + 0.984375;
        }),
        easeInOutBounce: (e) => (e < 0.5 ? (1 - Jr(1 - 2 * e)) / 2 : (1 + Jr(2 * e - 1)) / 2),
        steps: Qr,
      }),
      (ta = Symbol.for("FluidValue.get")),
      (sa = Symbol.for("FluidValue.observers")),
      (na = (e) => Boolean(e && e[ta])),
      (ra = (e) => (e && e[ta] ? e[ta]() : e)),
      (aa = (e) => e[sa] || null),
      (ia = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          oa(this, e);
        }
      }),
      (oa = (e, t) => la(e, ta, t)),
      (la = (e, t, s) => Object.defineProperty(e, t, { value: s, writable: !0, configurable: !0 })),
      (ca = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (ua =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (da = new RegExp(`(${ca.source})(%|[a-z]+)`, "i")),
      (pa = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (ma = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (ha = (e) => {
        const [t, s] = fa(e);
        if (!t || yr()) return e;
        const n = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (n) return n.trim();
        if (s && s.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(s);
          return t || e;
        }
        return s && ma.test(s) ? ha(s) : s || e;
      }),
      (fa = (e) => {
        const t = ma.exec(e);
        if (!t) return [,];
        const [, s, n] = t;
        return [s, n];
      }),
      (_a = (e, t, s, n, r) => `rgba(${Math.round(t)}, ${Math.round(s)}, ${Math.round(n)}, ${r})`),
      (ba = (e) => {
        ga || (ga = Rr ? new RegExp(`(${Object.keys(Rr).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => ra(e).replace(ma, ha).replace(ua, Va).replace(ga, Va)),
          s = t.map((e) => e.match(ca).map(Number)),
          n = s[0]
            .map((e, t) =>
              s.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => Hr({ ...e, output: t }));
        return (e) => {
          const s = !da.test(t[0]) && t.find((e) => da.test(e))?.replace(ca, "");
          let r = 0;
          return t[0].replace(ca, () => `${n[r++](e)}${s || ""}`).replace(pa, _a);
        };
      }),
      (va = "react-spring: "),
      (xa = (wa = (e) => {
        const t = e;
        let s = !1;
        if ("function" != typeof t) throw new TypeError(`${va}once requires a function parameter`);
        return (...e) => {
          s || (t(...e), (s = !0));
        };
      })(console.warn)),
      (ya = wa(console.warn)),
      (Pa = yr() ? dr.useEffect : dr.useLayoutEffect),
      (Ea = () => {
        const e = (0, ur.useRef)(!1);
        return (
          Pa(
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
      (Ra = (e) => (0, mr.useEffect)(e, Ta)),
      (Ta = []));
  });
function fi(e) {
  return (Qa(e) ? ai : ri).create(e);
}
function gi(e) {
  const t = ei(e);
  return t ? t.constructor : br.arr(e) ? li : Qa(e) ? ai : ri;
}
var _i,
  bi,
  vi,
  wi,
  xi,
  yi,
  Pi,
  Ei,
  Ri,
  Ti,
  Si,
  Ci,
  Ni,
  ki,
  Ii,
  Ai,
  ji,
  Mi,
  Oi,
  Di,
  Bi,
  $i,
  Fi,
  Li,
  zi,
  Ui,
  Vi,
  qi,
  Gi,
  Hi,
  Qi,
  Wi,
  Yi,
  Xi,
  Zi,
  Ki,
  Ji,
  eo,
  to,
  so,
  no,
  ro,
  ao,
  io,
  oo = l(() => {
    (hi(),
      (Xa = /* @__PURE__ */ u(Zs(), 1)),
      (Za = /* @__PURE__ */ u(Zs(), 1)),
      (Ka = Symbol.for("Animated:node")),
      (Ja = (e) => !!e && e[Ka] === e),
      (ei = (e) => e && e[Ka]),
      (ti = (e, t) => _r(e, Ka, t)),
      (si = (e) => e && e[Ka] && e[Ka].getPayload()),
      (ni = class {
        constructor() {
          ti(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (ri = class extends ni {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            br.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new ri(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            br.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            br.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (ai = class extends ri {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = Hr({ output: [e, e] })));
        }
        static create(e) {
          return new ai(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (br.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = Hr({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (ii = { dependencies: null }),
      (oi = class extends ni {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            ka(this.source, (s, n) => {
              Ja(s) ? (t[n] = s.getValue(e)) : na(s) ? (t[n] = ra(s)) : e || (t[n] = s);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && vr(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (ka(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          ii.dependencies && na(e) && ii.dependencies.add(e);
          const t = si(e);
          t && vr(t, (e) => this.add(e));
        }
      }),
      (li = class extends oi {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new li(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, s) => t.setValue(e[s])).some(Boolean)
            : (super.setValue(e.map(fi)), !0);
        }
      }),
      (ci = (e, t) => {
        const s = !br.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, Za.forwardRef)((n, r) => {
          const a = (0, Za.useRef)(null),
            i =
              s &&
              (0, Za.useCallback)(
                (e) => {
                  a.current = (function (e, t) {
                    return (e && (br.fun(e) ? e(t) : (e.current = t)), t);
                  })(r, e);
                },
                [r],
              ),
            [o, l] = (function (e, t) {
              const s = /* @__PURE__ */ new Set();
              return (
                (ii.dependencies = s),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new oi(e)),
                (ii.dependencies = null),
                [e, s]
              );
            })(n, t),
            c = Wa(),
            u = () => {
              const e = a.current;
              (s && !e) || (!1 === (!!e && t.applyAnimatedValues(e, o.getValue(!0))) && c());
            },
            d = new ui(u, l),
            p = (0, Za.useRef)();
          (Pa(
            () => (
              (p.current = d),
              vr(l, (e) => Ga(e, d)),
              () => {
                p.current &&
                  (vr(p.current.deps, (e) => Ha(e, p.current)), Dn.cancel(p.current.update));
              }
            ),
          ),
            (0, Za.useEffect)(u, []),
            Ra(() => () => {
              const e = p.current;
              vr(e.deps, (t) => Ha(t, e));
            }));
          const m = t.getComponentProps(o.getValue()); /* @__PURE__ */
          return Xa.createElement(e, { ...m, ref: i });
        });
      }),
      (ui = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && Dn.write(this.update);
        }
      }),
      (di = Symbol.for("AnimatedComponent")),
      (pi = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: s = (e) => new oi(e),
          getComponentProps: n = (e) => e,
        } = {},
      ) => {
        const r = { applyAnimatedValues: t, createAnimatedStyle: s, getComponentProps: n },
          a = (e) => {
            const t = mi(e) || "Anonymous";
            return (
              ((e = br.str(e)
                ? a[e] || (a[e] = ci(e, r))
                : e[di] || (e[di] = ci(e, r))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          ka(e, (t, s) => {
            (br.arr(e) && (s = mi(t)), (a[s] = a(t)));
          }),
          { animated: a }
        );
      }),
      (mi = (e) =>
        br.str(e)
          ? e
          : e && br.str(e.displayName)
            ? e.displayName
            : (br.fun(e) && e.name) || null));
  }),
  lo = l(() => {});
function co(e, ...t) {
  return br.fun(e) ? e(...t) : e;
}
function uo(e) {
  const t = (function (e) {
    const t = {};
    let s = 0;
    if (
      (ka(e, (e, n) => {
        Ni[n] || ((t[n] = e), s++);
      }),
      s)
    )
      return t;
  })(e);
  if (t) {
    const s = { to: t };
    return (ka(e, (e, n) => n in t || (s[n] = e)), s);
  }
  return { ...e };
}
function po(e) {
  return (
    (e = ra(e)),
    br.arr(e)
      ? e.map(po)
      : Qa(e)
        ? gr.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function mo(e) {
  for (const t in e) return !0;
  return !1;
}
function ho(e) {
  return br.fun(e) || (br.arr(e) && br.obj(e[0]));
}
function fo(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function go(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function _o(e, t) {
  if (br.und(t.decay)) {
    const s = !br.und(t.tension) || !br.und(t.friction);
    ((!s && br.und(t.frequency) && br.und(t.damping) && br.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      s && (e.frequency = void 0));
  } else e.duration = void 0;
}
function bo(e, { key: t, props: s, defaultProps: n, state: r, actions: a }) {
  return new Promise((i, o) => {
    let l,
      c,
      u = Pi(s.cancel ?? n?.cancel, t);
    if (u) m();
    else {
      br.und(s.pause) || (r.paused = Pi(s.pause, t));
      let e = n?.pause;
      (!0 !== e && (e = r.paused || Pi(e, t)),
        (l = co(s.delay || 0, t)),
        e ? (r.resumeQueue.add(p), a.pause()) : (a.resume(), p()));
    }
    function d() {
      (r.resumeQueue.add(p), r.timeouts.delete(c), c.cancel(), (l = c.time - Dn.now()));
    }
    function p() {
      l > 0 && !gr.skipAnimation
        ? ((r.delayed = !0), (c = Dn.setTimeout(m, l)), r.pauseQueue.add(d), r.timeouts.add(c))
        : m();
    }
    function m() {
      (r.delayed && (r.delayed = !1),
        r.pauseQueue.delete(d),
        r.timeouts.delete(c),
        e <= (r.cancelId || 0) && (u = !0));
      try {
        a.start({ ...s, callId: e, cancel: u }, i);
      } catch (t) {
        o(t);
      }
    }
  });
}
function vo(e, t, s, n) {
  const { callId: r, parentId: a, onRest: i } = t,
    { asyncTo: o, promise: l } = s;
  return a || e !== o || t.reset
    ? (s.promise = (async () => {
        ((s.asyncId = r), (s.asyncTo = e));
        const c = Si(t, (e, t) => ("onRest" === t ? void 0 : e));
        let u, d;
        const p = new Promise((e, t) => ((u = e), (d = t))),
          m = (e) => {
            const t = (r <= (s.cancelId || 0) && Bi(n)) || (r !== s.asyncId && Di(n, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          h = (e, t) => {
            const a = new $i(),
              i = new Fi();
            return (async () => {
              if (gr.skipAnimation) throw (wo(s), (i.result = Di(n, !1)), d(i), i);
              m(a);
              const o = br.obj(e) ? { ...e } : { ...t, to: e };
              ((o.parentId = r),
                ka(c, (e, t) => {
                  br.und(o[t]) && (o[t] = e);
                }));
              const l = await n.start(o);
              return (
                m(a),
                s.paused &&
                  (await new Promise((e) => {
                    s.resumeQueue.add(e);
                  })),
                l
              );
            })();
          };
        let f;
        if (gr.skipAnimation) return (wo(s), Di(n, !1));
        try {
          let t;
          ((t = br.arr(e)
            ? (async (e) => {
                for (const t of e) await h(t);
              })(e)
            : Promise.resolve(e(h, n.stop.bind(n)))),
            await Promise.all([t.then(u), p]),
            (f = Di(n.get(), !0, !1)));
        } catch (g) {
          if (g instanceof $i) f = g.result;
          else {
            if (!(g instanceof Fi)) throw g;
            f = g.result;
          }
        } finally {
          r == s.asyncId &&
            ((s.asyncId = a), (s.asyncTo = a ? o : void 0), (s.promise = a ? l : void 0));
        }
        return (
          br.fun(i) &&
            Dn.batchedUpdates(() => {
              i(f, n, n.item);
            }),
          f
        );
      })())
    : l;
}
function wo(e, t) {
  (Ia(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function xo(e, t) {
  const s = po(t);
  return Na(po(e.get()), s);
}
function yo(e, t = e.loop, s = e.to) {
  const n = co(t);
  if (n) {
    const r = !0 !== n && uo(n),
      a = (r || e).reverse,
      i = !r || r.reset;
    return Po({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !a || ho(s) ? s : void 0,
      from: i ? e.from : void 0,
      reset: i,
      ...r,
    });
  }
}
function Po(e) {
  const { to: t, from: s } = (e = uo(e)),
    n = /* @__PURE__ */ new Set();
  return (
    br.obj(t) && Ro(t, n),
    br.obj(s) && Ro(s, n),
    (e.keys = n.size ? Array.from(n) : null),
    e
  );
}
function Eo(e) {
  const t = Po(e);
  return (br.und(t.default) && (t.default = Si(t)), t);
}
function Ro(e, t) {
  ka(e, (e, s) => null != e && t.add(s));
}
function To(e, t, s) {
  e.animation[s] = t[s] !== Ri(t, s) ? Ei(t[s], e.key) : void 0;
}
function So(e, t, ...s) {
  (e.animation[t]?.(...s), e.defaultProps[t]?.(...s));
}
function Co(e, t) {
  return Promise.all(t.map((t) => No(e, t))).then((t) => Mi(e, t));
}
async function No(e, t, s) {
  const { keys: n, to: r, from: a, loop: i, onRest: o, onResolve: l } = t,
    c = br.obj(t.default) && t.default;
  (i && (t.loop = !1), !1 === r && (t.to = null), !1 === a && (t.from = null));
  const u = br.arr(r) || br.fun(r) ? r : void 0;
  u
    ? ((t.to = void 0), (t.onRest = void 0), c && (c.onRest = void 0))
    : vr(Zi, (s) => {
        const n = t[s];
        if (br.fun(n)) {
          const r = e._events[s];
          ((t[s] = ({ finished: e, cancelled: t }) => {
            const s = r.get(n);
            s
              ? (e || (s.finished = !1), t && (s.cancelled = !0))
              : r.set(n, { value: null, finished: e || !1, cancelled: t || !1 });
          }),
            c && (c[s] = t[s]));
        }
      });
  const d = e._state;
  t.pause === !d.paused
    ? ((d.paused = t.pause), xr(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const p = (n || Object.keys(e.springs)).map((s) => e.springs[s].start(t)),
    m = !0 === t.cancel || !0 === Ri(t, "cancel");
  ((u || (m && d.asyncId)) &&
    p.push(
      bo(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: Ca,
          resume: Ca,
          start(t, s) {
            m ? (wo(d, e._lastAsyncId), s(Bi(e))) : ((t.onRest = o), s(vo(u, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const h = Mi(e, await Promise.all(p));
  if (i && h.finished && (!s || !h.noop)) {
    const s = yo(t, i, r);
    if (s) return (Mo(e, [s]), No(e, s, !0));
  }
  return (l && Dn.batchedUpdates(() => l(h, e, e.item)), h);
}
function ko(e, t) {
  const s = { ...e.springs };
  return (
    t &&
      vr(wr(t), (e) => {
        (br.und(e.keys) && (e = Po(e)),
          br.obj(e.to) || (e = { ...e, to: void 0 }),
          jo(s, e, (e) => Ao(e)));
      }),
    Io(e, s),
    s
  );
}
function Io(e, t) {
  ka(t, (t, s) => {
    e.springs[s] || ((e.springs[s] = t), Ga(t, e));
  });
}
function Ao(e, t) {
  const s = new Yi();
  return ((s.key = e), t && Ga(s, t), s);
}
function jo(e, t, s) {
  t.keys &&
    vr(t.keys, (n) => {
      (e[n] || (e[n] = s(n)))._prepareNode(t);
    });
}
function Mo(e, t) {
  vr(t, (t) => {
    jo(e.springs, t, (t) => Ao(t, e));
  });
}
function Oo(e, t) {
  const s = br.fun(e),
    [[n], r] = (function (e, t, s) {
      const n = br.fun(t) && t;
      n && !s && (s = []);
      const r = (0, _i.useMemo)(() => (n || 3 == arguments.length ? so() : void 0), []),
        a = (0, _i.useRef)(0),
        i = Wa(),
        o = (0, _i.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const s = ko(e, t);
              return a.current > 0 && !o.queue.length && !Object.keys(s).some((t) => !e.springs[t])
                ? Co(e, t)
                : new Promise((n) => {
                    (Io(e, s),
                      o.queue.push(() => {
                        n(Co(e, t));
                      }),
                      i());
                  });
            },
          }),
          [],
        ),
        l = (0, _i.useRef)([...o.ctrls]),
        c = [],
        u = Ya(e) || 0;
      function d(e, s) {
        for (let r = e; r < s; r++) {
          const e = l.current[r] || (l.current[r] = new Ji(null, o.flush)),
            s = n ? n(r, e) : t[r];
          s && (c[r] = Eo(s));
        }
      }
      ((0, _i.useMemo)(() => {
        (vr(l.current.slice(e, u), (e) => {
          (fo(e, r), e.stop(!0));
        }),
          (l.current.length = e),
          d(u, e));
      }, [e]),
        (0, _i.useMemo)(() => {
          d(0, Math.min(u, e));
        }, s));
      const p = l.current.map((e, t) => ko(e, c[t])),
        m = (0, _i.useContext)(eo),
        h = m !== Ya(m) && mo(m);
      (Pa(() => {
        (a.current++, (o.ctrls = l.current));
        const { queue: e } = o;
        (e.length && ((o.queue = []), vr(e, (e) => e())),
          vr(l.current, (e, t) => {
            (r?.add(e), h && e.start({ default: m }));
            const s = c[t];
            s && (go(e, s.ref), e.ref ? e.queue.push(s) : e.start(s));
          }));
      }),
        Ra(() => () => {
          vr(o.ctrls, (e) => e.stop(!0));
        }));
      const f = p.map((e) => ({ ...e }));
      return r ? [f, r] : f;
    })(1, s ? e : [e], s ? t || [] : t);
  return s || 2 == arguments.length ? [n, r] : n;
}
function Do(e, t, s) {
  const n = br.fun(t) && t,
    {
      reset: r,
      sort: a,
      trail: i = 0,
      expires: o = !0,
      exitBeforeEnter: l = !1,
      onDestroyed: c,
      ref: u,
      config: d,
    } = n ? n() : t,
    p = (0, yi.useMemo)(() => (n || 3 == arguments.length ? so() : void 0), []),
    m = wr(e),
    h = [],
    f = (0, yi.useRef)(null),
    g = r ? null : f.current;
  (Pa(() => {
    f.current = h;
  }),
    Ra(
      () => (
        vr(h, (e) => {
          (p?.add(e.ctrl), (e.ctrl.ref = p));
        }),
        () => {
          vr(f.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), fo(e.ctrl, p), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const _ = (function (e, { key: t, keys: s = t }, n) {
      if (null === s) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const s = n && n.find((s) => s.item === e && "leave" !== s.phase && !t.has(s));
          return s ? (t.add(s), s.key) : ao++;
        });
      }
      return br.und(s) ? e : br.fun(s) ? e.map(s) : wr(s);
    })(m, n ? n() : t, g),
    b = (r && f.current) || [];
  Pa(() =>
    vr(b, ({ ctrl: e, item: t, key: s }) => {
      (fo(e, p), co(c, t, s));
    }),
  );
  const v = [];
  if (
    (g &&
      vr(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = v[t] = _.indexOf(e.key)) && (h[t] = e);
      }),
    vr(m, (e, t) => {
      h[t] ||
        ((h[t] = { key: _[t], item: e, phase: "mount", ctrl: new Ji() }), (h[t].ctrl.item = e));
    }),
    v.length)
  ) {
    let e = -1;
    const { leave: s } = n ? n() : t;
    vr(v, (t, n) => {
      const r = g[n];
      ~t ? ((e = h.indexOf(r)), (h[e] = { ...r, item: m[t] })) : s && h.splice(++e, 0, r);
    });
  }
  br.fun(a) && h.sort((e, t) => a(e.item, t.item));
  let w = -i;
  const x = Wa(),
    y = Si(t),
    P = /* @__PURE__ */ new Map(),
    E = (0, yi.useRef)(/* @__PURE__ */ new Map()),
    R = (0, yi.useRef)(!1);
  vr(h, (e, s) => {
    const r = e.key,
      a = e.phase,
      c = n ? n() : t;
    let p, m;
    const h = co(c.delay || 0, r);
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
    if (((p = co(p, e.item, s)), (p = br.obj(p) ? uo(p) : { to: p }), !p.config)) {
      const t = d || y.config;
      p.config = co(t, e.item, s, m);
    }
    w += i;
    const b = { ...y, delay: h + w, ref: u, immediate: c.immediate, reset: !1, ...p };
    if ("enter" == m && br.und(b.from)) {
      const r = n ? n() : t;
      b.from = co(br.und(r.initial) || g ? r.from : r.initial, e.item, s);
    }
    const { onResolve: v } = b;
    b.onResolve = (e) => {
      co(v, e);
      const t = f.current,
        s = t.find((e) => e.key === r);
      if (s && (!e.cancelled || "update" == s.phase) && s.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == s.phase) {
          const t = co(o, s.item);
          if (!1 !== t) {
            const n = !0 === t ? 0 : t;
            if (((s.expired = !0), !e && n > 0))
              return void (n <= 2147483647 && (s.expirationId = setTimeout(x, n)));
          }
        }
        e && t.some((e) => e.expired) && (E.current.delete(s), l && (R.current = !0), x());
      }
    };
    const T = ko(e.ctrl, b);
    "leave" === m && l
      ? E.current.set(e, { phase: m, springs: T, payload: b })
      : P.set(e, { phase: m, springs: T, payload: b });
  });
  const T = (0, yi.useContext)(eo),
    S = T !== Ya(T) && mo(T);
  (Pa(() => {
    S &&
      vr(h, (e) => {
        e.ctrl.start({ default: T });
      });
  }, [T]),
    vr(P, (e, t) => {
      if (E.current.size) {
        const e = h.findIndex((e) => e.key === t.key);
        h.splice(e, 1);
      }
    }),
    Pa(
      () => {
        vr(E.current.size ? E.current : P, ({ phase: e, payload: t }, s) => {
          const { ctrl: n } = s;
          ((s.phase = e),
            p?.add(n),
            S && "enter" == e && n.start({ default: T }),
            t &&
              (go(n, t.ref),
              (!n.ref && !p) || R.current
                ? (n.start(t), R.current && (R.current = !1))
                : n.update(t)));
        });
      },
      r ? void 0 : s,
    ));
  const C = (e) =>
    /* @__PURE__ */ xi.createElement(
      xi.Fragment,
      null,
      h.map((t, s) => {
        const { springs: n } = P.get(t) || t.ctrl,
          r = e({ ...n }, t.item, t, s);
        return r && r.type
          ? /* @__PURE__ */ xi.createElement(r.type, {
              ...r.props,
              key: br.str(t.key) || br.num(t.key) ? t.key : t.ctrl.id,
              ref: r.ref,
            })
          : r;
      }),
    );
  return p ? [C, p] : C;
}
function Bo(e) {
  return !1 !== e.idle;
}
function $o(e) {
  return !e.size || Array.from(e).every(Bo);
}
function Fo(e) {
  e.idle ||
    ((e.idle = !0),
    vr(si(e), (e) => {
      e.done = !0;
    }),
    qa(e, { type: "idle", parent: e }));
}
var Lo,
  zo,
  Uo,
  Vo,
  qo,
  Go,
  Ho,
  Qo,
  Wo,
  Yo,
  Xo,
  Zo,
  Ko,
  Jo,
  el,
  tl = l(() => {
    var e, t;
    (hi(),
      (_i = /* @__PURE__ */ u(Zs(), 1)),
      oo(),
      (bi = /* @__PURE__ */ u(Zs(), 1)),
      (vi = /* @__PURE__ */ u(Zs(), 1)),
      (wi = /* @__PURE__ */ u(Zs(), 1)),
      (xi = /* @__PURE__ */ u(Zs(), 1)),
      (yi = /* @__PURE__ */ u(Zs(), 1)),
      /* @__PURE__ */ u(Zs(), 1),
      lo(),
      (Pi = (e, t) => !0 === e || !!(t && e && (br.fun(e) ? e(t) : wr(e).includes(t)))),
      (Ei = (e, t) => (br.obj(e) ? t && e[t] : e)),
      (Ri = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (Ti = (e) => e),
      (Si = (e, t = Ti) => {
        let s = Ci;
        e.default && !0 !== e.default && ((e = e.default), (s = Object.keys(e)));
        const n = {};
        for (const r of s) {
          const s = t(e[r], r);
          br.und(s) || (n[r] = s);
        }
        return n;
      }),
      (Ci = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (Ni = {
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
      (ki = {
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
        easing: ea.linear,
        clamp: !1,
      }),
      (Ii = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, ki));
        }
      }),
      (Ai = []),
      (ji = class {
        constructor() {
          ((this.changed = !1),
            (this.values = Ai),
            (this.toValues = null),
            (this.fromValues = Ai),
            (this.config = new Ii()),
            (this.immediate = !1));
        }
      }),
      (Mi = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? Bi(e.get())
            : t.every((e) => e.noop)
              ? Oi(e.get())
              : Di(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (Oi = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (Di = (e, t, s = !1) => ({ value: e, finished: t, cancelled: s })),
      (Bi = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      ($i = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (Fi = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (Li = (e) => e instanceof Ui),
      (zi = 1),
      (Ui = class extends ia {
        constructor() {
          (super(...arguments), (this.id = zi++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = ei(this);
          return e && e.getValue();
        }
        to(...e) {
          return gr.to(this, e);
        }
        interpolate(...e) {
          return (
            xa(`${va}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            gr.to(this, e)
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
          qa(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || jr.sort(this), qa(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (Vi = Symbol.for("SpringPhase")),
      (qi = (e) => (1 & e[Vi]) > 0),
      (Gi = (e) => (2 & e[Vi]) > 0),
      (Hi = (e) => (4 & e[Vi]) > 0),
      (Qi = (e, t) => (t ? (e[Vi] |= 3) : (e[Vi] &= -3))),
      (Wi = (e, t) => (t ? (e[Vi] |= 4) : (e[Vi] &= -5))),
      (Yi = class extends Ui {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new ji()),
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
            !br.und(e) || !br.und(t))
          ) {
            const s = br.obj(e) ? { ...e } : { ...t, from: e };
            (br.und(s.default) && (s.default = !0), this.start(s));
          }
        }
        get idle() {
          return !(Gi(this) || this._state.asyncTo) || Hi(this);
        }
        get goal() {
          return ra(this.animation.to);
        }
        get velocity() {
          const e = ei(this);
          return e instanceof ri
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return qi(this);
        }
        get isAnimating() {
          return Gi(this);
        }
        get isPaused() {
          return Hi(this);
        }
        get isDelayed() {
          return this._state.delayed;
        }
        advance(e) {
          let t = !0,
            s = !1;
          const n = this.animation;
          let { toValues: r } = n;
          const { config: a } = n,
            i = si(n.to);
          (!i && na(n.to) && (r = wr(ra(n.to))),
            n.values.forEach((o, l) => {
              if (o.done) return;
              const c = o.constructor == ai ? 1 : i ? i[l].lastPosition : r[l];
              let u = n.immediate,
                d = c;
              if (!u) {
                if (((d = o.lastPosition), a.tension <= 0)) return void (o.done = !0);
                let t = (o.elapsedTime += e);
                const s = n.fromValues[l],
                  r =
                    null != o.v0 ? o.v0 : (o.v0 = br.arr(a.velocity) ? a.velocity[l] : a.velocity);
                let i;
                const p = a.precision || (s == c ? 0.005 : Math.min(1, 0.001 * Math.abs(c - s)));
                if (br.und(a.duration))
                  if (a.decay) {
                    const e = !0 === a.decay ? 0.998 : a.decay,
                      n = Math.exp(-(1 - e) * t);
                    ((d = s + (r / (1 - e)) * (1 - n)),
                      (u = Math.abs(o.lastPosition - d) <= p),
                      (i = r * n));
                  } else {
                    i = null == o.lastVelocity ? r : o.lastVelocity;
                    const t = a.restVelocity || p / 10,
                      n = a.clamp ? 0 : a.bounce,
                      l = !br.und(n),
                      m = s == c ? o.v0 > 0 : s < c;
                    let h,
                      f = !1;
                    const g = 1,
                      _ = Math.ceil(e / g);
                    for (
                      let e = 0;
                      e < _ && ((h = Math.abs(i) > t), h || ((u = Math.abs(c - d) <= p), !u));
                      ++e
                    ) {
                      l && ((f = d == c || d > c == m), f && ((i = -i * n), (d = c)));
                      ((i +=
                        ((1e-6 * -a.tension * (d - c) + 0.001 * -a.friction * i) / a.mass) * g),
                        (d += i * g));
                    }
                  }
                else {
                  let n = 1;
                  (a.duration > 0 &&
                    (this._memoizedDuration !== a.duration &&
                      ((this._memoizedDuration = a.duration),
                      o.durationProgress > 0 &&
                        ((o.elapsedTime = a.duration * o.durationProgress),
                        (t = o.elapsedTime += e))),
                    (n = (a.progress || 0) + t / this._memoizedDuration),
                    (n = n > 1 ? 1 : n < 0 ? 0 : n),
                    (o.durationProgress = n)),
                    (d = s + a.easing(n) * (c - s)),
                    (i = (d - o.lastPosition) / e),
                    (u = 1 == n));
                }
                ((o.lastVelocity = i),
                  Number.isNaN(d) && (console.warn("Got NaN while animating:", this), (u = !0)));
              }
              (i && !i[l].done && (u = !1),
                u ? (o.done = !0) : (t = !1),
                o.setValue(d, a.round) && (s = !0));
            }));
          const o = ei(this),
            l = o.getValue();
          if (t) {
            const e = ra(n.to);
            ((l === e && !s) || a.decay
              ? s && a.decay && this._onChange(l)
              : (o.setValue(e), this._onChange(e)),
              this._stop());
          } else s && this._onChange(l);
        }
        set(e) {
          return (
            Dn.batchedUpdates(() => {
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
          if (Gi(this)) {
            const { to: e, config: t } = this.animation;
            Dn.batchedUpdates(() => {
              (this._onStart(), t.decay || this._set(e, !1), this._stop());
            });
          }
          return this;
        }
        update(e) {
          return ((this.queue || (this.queue = [])).push(e), this);
        }
        start(e, t) {
          let s;
          return (
            br.und(e)
              ? ((s = this.queue || []), (this.queue = []))
              : (s = [br.obj(e) ? e : { ...t, to: e }]),
            Promise.all(s.map((e) => this._update(e))).then((e) => Mi(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            wo(this._state, e && this._lastCallId),
            Dn.batchedUpdates(() => this._stop(t, e)),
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
          let { to: s, from: n } = e;
          ((s = br.obj(s) ? s[t] : s),
            (null == s || ho(s)) && (s = void 0),
            (n = br.obj(n) ? n[t] : n),
            null == n && (n = void 0));
          const r = { to: s, from: n };
          return (
            qi(this) ||
              (e.reverse && ([s, n] = [n, s]),
              (n = ra(n)),
              br.und(n) ? ei(this) || this._set(s) : this._set(n)),
            r
          );
        }
        _update({ ...e }, t) {
          const { key: s, defaultProps: n } = this;
          (e.default &&
            Object.assign(
              n,
              Si(e, (e, t) => (/^on/.test(t) ? Ei(e, s) : e)),
            ),
            To(this, e, "onProps"),
            So(this, "onProps", e, this));
          const r = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const a = this._state;
          return bo(++this._lastCallId, {
            key: s,
            props: e,
            defaultProps: n,
            state: a,
            actions: {
              pause: () => {
                Hi(this) ||
                  (Wi(this, !0),
                  xr(a.pauseQueue),
                  So(this, "onPause", Di(this, xo(this, this.animation.to)), this));
              },
              resume: () => {
                Hi(this) &&
                  (Wi(this, !1),
                  Gi(this) && this._resume(),
                  xr(a.resumeQueue),
                  So(this, "onResume", Di(this, xo(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, r),
            },
          }).then((s) => {
            if (e.loop && s.finished && (!t || !s.noop)) {
              const t = yo(e);
              if (t) return this._update(t, !0);
            }
            return s;
          });
        }
        _merge(e, t, s) {
          if (t.cancel) return (this.stop(!0), s(Bi(this)));
          const n = !br.und(e.to),
            r = !br.und(e.from);
          if (n || r) {
            if (!(t.callId > this._lastToId)) return s(Bi(this));
            this._lastToId = t.callId;
          }
          const { key: a, defaultProps: i, animation: o } = this,
            { to: l, from: c } = o;
          let { to: u = l, from: d = c } = e;
          (!r || n || (t.default && !br.und(u)) || (u = d), t.reverse && ([u, d] = [d, u]));
          const p = !Na(d, c);
          (p && (o.from = d), (d = ra(d)));
          const m = !Na(u, l);
          m && this._focus(u);
          const h = ho(t.to),
            { config: f } = o,
            { decay: g, velocity: _ } = f;
          ((n || r) && (f.velocity = 0),
            t.config &&
              !h &&
              (function (e, t, s) {
                (s && (_o((s = { ...s }), t), (t = { ...s, ...t })), _o(e, t), Object.assign(e, t));
                for (const i in ki) null == e[i] && (e[i] = ki[i]);
                let { frequency: n, damping: r } = e;
                const { mass: a } = e;
                br.und(n) ||
                  (n < 0.01 && (n = 0.01),
                  r < 0 && (r = 0),
                  (e.tension = Math.pow((2 * Math.PI) / n, 2) * a),
                  (e.friction = (4 * Math.PI * r * a) / n));
              })(f, co(t.config, a), t.config !== i.config ? co(i.config, a) : void 0));
          let b = ei(this);
          if (!b || br.und(u)) return s(Di(this, !0));
          const v = br.und(t.reset) ? r && !t.default : !br.und(d) && Pi(t.reset, a),
            w = v ? d : this.get(),
            x = po(u),
            y = br.num(x) || br.arr(x) || Qa(x),
            P = !h && (!y || Pi(i.immediate || t.immediate, a));
          if (m) {
            const e = gi(u);
            if (e !== b.constructor) {
              if (!P)
                throw Error(
                  `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              b = this._set(x);
            }
          }
          const E = b.constructor;
          let R = na(u),
            T = !1;
          if (!R) {
            const e = v || (!qi(this) && p);
            ((m || e) && ((T = Na(po(w), x)), (R = !T)),
              ((Na(o.immediate, P) || P) && Na(f.decay, g) && Na(f.velocity, _)) || (R = !0));
          }
          if (
            (T && Gi(this) && (o.changed && !v ? (R = !0) : R || this._stop(l)),
            !h &&
              ((R || na(l)) &&
                ((o.values = b.getPayload()), (o.toValues = na(u) ? null : E == ai ? [1] : wr(x))),
              o.immediate != P && ((o.immediate = P), P || v || this._set(l)),
              R))
          ) {
            const { onRest: e } = o;
            vr(Xi, (e) => To(this, t, e));
            const n = Di(this, xo(this, l));
            (xr(this._pendingCalls, n),
              this._pendingCalls.add(s),
              o.changed &&
                Dn.batchedUpdates(() => {
                  ((o.changed = !v), e?.(n, this), v ? co(i.onRest, n) : o.onStart?.(n, this));
                }));
          }
          (v && this._set(w),
            h
              ? s(vo(t.to, t, this._state, this))
              : R
                ? this._start()
                : Gi(this) && !m
                  ? this._pendingCalls.add(s)
                  : s(Oi(w)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (aa(this) && this._detach(), (t.to = e), aa(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (na(t) && (Ga(t, this), Li(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          na(e) && Ha(e, this);
        }
        _set(e, t = !0) {
          const s = ra(e);
          if (!br.und(s)) {
            const e = ei(this);
            if (!e || !Na(s, e.getValue())) {
              const n = gi(s);
              (e && e.constructor == n ? e.setValue(s) : ti(this, n.create(s)),
                e &&
                  Dn.batchedUpdates(() => {
                    this._onChange(s, t);
                  }));
            }
          }
          return ei(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), So(this, "onStart", Di(this, xo(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), co(this.animation.onChange, e, this)),
            co(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (ei(this).reset(ra(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            Gi(this) || (Qi(this, !0), Hi(this) || this._resume()));
        }
        _resume() {
          gr.skipAnimation ? this.finish() : jr.start(this);
        }
        _stop(e, t) {
          if (Gi(this)) {
            Qi(this, !1);
            const s = this.animation;
            (vr(s.values, (e) => {
              e.done = !0;
            }),
              s.toValues && (s.onChange = s.onPause = s.onResume = void 0),
              qa(this, { type: "idle", parent: this }));
            const n = t ? Bi(this.get()) : Di(this.get(), xo(this, e ?? s.to));
            (xr(this._pendingCalls, n),
              s.changed && ((s.changed = !1), So(this, "onRest", n, this)));
          }
        }
      }),
      (Xi = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (Zi = ["onStart", "onChange", "onRest"]),
      (Ki = 1),
      (Ji = class {
        constructor(e, t) {
          ((this.id = Ki++),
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
          return (this.each((t, s) => (e[s] = t.get())), e);
        }
        set(e) {
          for (const t in e) {
            const s = e[t];
            br.und(s) || this.springs[t].set(s);
          }
        }
        update(e) {
          return (e && this.queue.push(Po(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = wr(e).map(Po)) : (this.queue = []),
            this._flush ? this._flush(this, t) : (Mo(this, t), Co(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const s = this.springs;
            vr(wr(t), (t) => s[t].stop(!!e));
          } else (wo(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (br.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            vr(wr(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (br.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            vr(wr(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          ka(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: s } = this._events,
            n = this._active.size > 0,
            r = this._changed.size > 0;
          ((n && !this._started) || (r && !this._started)) &&
            ((this._started = !0),
            Ia(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const a = !n && this._started,
            i = r || (a && s.size) ? this.get() : null;
          (r &&
            t.size &&
            Ia(t, ([e, t]) => {
              ((t.value = i), e(t, this, this._item));
            }),
            a &&
              ((this._started = !1),
              Ia(s, ([e, t]) => {
                ((t.value = i), e(t, this, this._item));
              })));
        }
        eventObserved(e) {
          if ("change" == e.type)
            (this._changed.add(e.parent), e.idle || this._active.add(e.parent));
          else {
            if ("idle" != e.type) return;
            this._active.delete(e.parent);
          }
          Dn.onFrame(this._onFrame);
        }
      }),
      (e = eo =
        ({ children: e, ...t }) => {
          const s = (0, vi.useContext)(to),
            n = t.pause || !!s.pause,
            r = t.immediate || !!s.immediate;
          t = (function (e, t) {
            const [s] = (0, pr.useState)(() => ({ inputs: t, result: e() })),
              n = (0, pr.useRef)(),
              r = n.current;
            let a = r;
            return (
              a
                ? Boolean(
                    t &&
                    a.inputs &&
                    (function (e, t) {
                      if (e.length !== t.length) return !1;
                      for (let s = 0; s < e.length; s++) if (e[s] !== t[s]) return !1;
                      return !0;
                    })(t, a.inputs),
                  ) || (a = { inputs: t, result: e() })
                : (a = s),
              (0, pr.useEffect)(() => {
                ((n.current = a), r == s && (s.inputs = s.result = void 0));
              }, [a]),
              a.result
            );
          })(() => ({ pause: n, immediate: r }), [n, r]);
          const { Provider: a } = to; /* @__PURE__ */
          return bi.createElement(a, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, bi.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (to = e),
      (eo.Provider = to.Provider),
      (eo.Consumer = to.Consumer),
      (so = () => {
        const e = [],
          t = function (t) {
            ya(
              `${va}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const n = [];
            return (
              vr(e, (e, r) => {
                if (br.und(t)) n.push(e.start());
                else {
                  const a = s(t, e, r);
                  a && n.push(e.start(a));
                }
              }),
              n
            );
          };
        ((t.current = e),
          (t.add = function (t) {
            e.includes(t) || e.push(t);
          }),
          (t.delete = function (t) {
            const s = e.indexOf(t);
            ~s && e.splice(s, 1);
          }),
          (t.pause = function () {
            return (vr(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (vr(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            vr(e, (e, s) => {
              const n = br.fun(t) ? t(s, e) : t;
              n && e.set(n);
            });
          }),
          (t.start = function (t) {
            const s = [];
            return (
              vr(e, (e, n) => {
                if (br.und(t)) s.push(e.start());
                else {
                  const r = this._getProps(t, e, n);
                  r && s.push(e.start(r));
                }
              }),
              s
            );
          }),
          (t.stop = function () {
            return (vr(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (vr(e, (e, s) => e.update(this._getProps(t, e, s))), this);
          }));
        const s = function (e, t, s) {
          return br.fun(e) ? e(s, t) : e;
        };
        return ((t._getProps = s), t);
      }),
      (no = () => so()),
      (ro = () => (0, wi.useState)(no)[0]),
      (ao = 1),
      (io = class extends Ui {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = Hr(...t)));
          const s = this._get(),
            n = gi(s);
          ti(this, n.create(s));
        }
        advance(e) {
          const t = this._get();
          (Na(t, this.get()) || (ei(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && $o(this._active) && Fo(this));
        }
        _get() {
          const e = br.arr(this.source) ? this.source.map(ra) : wr(ra(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !$o(this._active) &&
            ((this.idle = !1),
            vr(si(this), (e) => {
              e.done = !1;
            }),
            gr.skipAnimation
              ? (Dn.batchedUpdates(() => this.advance()), Fo(this))
              : jr.start(this));
        }
        _attach() {
          let e = 1;
          (vr(wr(this.source), (t) => {
            (na(t) && Ga(t, this),
              Li(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (vr(wr(this.source), (e) => {
            na(e) && Ha(e, this);
          }),
            this._active.clear(),
            Fo(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = wr(this.source).reduce(
                  (e, t) => Math.max(e, (Li(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      gr.assign({ createStringInterpolator: ba, to: (e, t) => new io(e, t) }),
      jr.advance);
  }),
  sl = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function nl(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || zo.test(e) || (Vo.hasOwnProperty(e) && Vo[e])
      ? ("" + t).trim()
      : t + "px";
}
function rl(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const s = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: n, style: r, children: a, scrollTop: i, scrollLeft: o, viewBox: l, ...c } = t,
    u = Object.values(c),
    d = Object.keys(c).map((t) =>
      s || e.hasAttribute(t)
        ? t
        : Uo[t] || (Uo[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== a && (e.textContent = a);
  for (const p in r)
    if (r.hasOwnProperty(p)) {
      const t = nl(p, r[p]);
      zo.test(p) ? e.style.setProperty(p, t) : (e.style[p] = t);
    }
  (d.forEach((t, s) => {
    e.setAttribute(t, u[s]);
  }),
    void 0 !== n && (e.className = n),
    void 0 !== i && (e.scrollTop = i),
    void 0 !== o && (e.scrollLeft = o),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var al,
  il,
  ol = l(() => {
    (tl(),
      (Lo = sl()),
      hi(),
      oo(),
      tl(),
      (zo = /^--/),
      (Uo = {}),
      (Vo = {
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
      (qo = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (Go = ["Webkit", "Ms", "Moz", "O"]),
      (Vo = Object.keys(Vo).reduce((e, t) => (Go.forEach((s) => (e[qo(s, t)] = e[t])), e), Vo)),
      (Ho = /^(matrix|translate|scale|rotate|skew)/),
      (Qo = /^(translate)/),
      (Wo = /^(rotate|skew)/),
      (Yo = (e, t) => (br.num(e) && 0 !== e ? e + t : e)),
      (Xo = (e, t) =>
        br.arr(e) ? e.every((e) => Xo(e, t)) : br.num(e) ? e === t : parseFloat(e) === t),
      (Zo = class extends oi {
        constructor({ x: e, y: t, z: s, ...n }) {
          const r = [],
            a = [];
          ((e || t || s) &&
            (r.push([e || 0, t || 0, s || 0]),
            a.push((e) => [`translate3d(${e.map((e) => Yo(e, "px")).join(",")})`, Xo(e, 0)])),
            ka(n, (e, t) => {
              if ("transform" === t) (r.push([e || ""]), a.push((e) => [e, "" === e]));
              else if (Ho.test(t)) {
                if ((delete n[t], br.und(e))) return;
                const s = Qo.test(t) ? "px" : Wo.test(t) ? "deg" : "";
                (r.push(wr(e)),
                  a.push(
                    "rotate3d" === t
                      ? ([e, t, n, r]) => [`rotate3d(${e},${t},${n},${Yo(r, s)})`, Xo(r, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => Yo(e, s)).join(",")})`,
                          Xo(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            r.length && (n.transform = new Ko(r, a)),
            super(n));
        }
      }),
      (Ko = class extends ia {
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
            vr(this.inputs, (s, n) => {
              const r = ra(s[0]),
                [a, i] = this.transforms[n](br.arr(r) ? r : s.map(ra));
              ((e += " " + a), (t = t && i));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && vr(this.inputs, (e) => vr(e, (e) => na(e) && Ga(e, this)));
        }
        observerRemoved(e) {
          0 == e && vr(this.inputs, (e) => vr(e, (e) => na(e) && Ha(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), qa(this, e));
        }
      }),
      (Jo = [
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
      gr.assign({
        batchedUpdates: Lo.unstable_batchedUpdates,
        createStringInterpolator: ba,
        colors: Or,
      }),
      (el = pi(Jo, {
        applyAnimatedValues: rl,
        createAnimatedStyle: (e) => new Zo(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...s }) => s,
      }).animated));
  }),
  ll = l(() => {
    (ol(), /* @__PURE__ */ u(Zs(), 1), qs());
  }),
  cl = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  ul = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  }),
  dl = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  pl = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  });
function ml() {
  const e = (0, al.useRef)(il);
  return (
    jn(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, al.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = il), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = il));
        },
        get isRunning() {
          return e.current !== il;
        },
      }),
      [],
    )
  );
}
var hl,
  fl,
  gl,
  _l,
  bl = l(() => {
    ((al = /* @__PURE__ */ u(Zs(), 1)), Qn(), (il = 0));
  }),
  vl = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  wl = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), Qn());
  }),
  xl = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  yl = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  }),
  Pl = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  El = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  Rl = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  }),
  Tl = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  }),
  Sl = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), Sn());
  }),
  Cl = l(() => {
    (qs(), dl());
  }),
  Nl = l(() => {
    (se(), /* @__PURE__ */ u(Zs(), 1), qs());
  }),
  kl = l(() => {
    (ol(), /* @__PURE__ */ u(Zs(), 1));
  });
function Il({
  resId: e = gl,
  contentId: t,
  decoratorId: s,
  disabled: n,
  args: r,
  showDelay: a = 400,
}) {
  const i = (0, hl.useRef)({ status: _l.idle, resId: e, timeoutId: 0 }),
    [o, l] = (0, hl.useMemo)(() => {
      let o = null;
      function l() {
        n ||
          ("display" === i.current.status &&
            (He.tooltip.hide(e, t, s), (i.current.status = _l.idle)),
          (i.current.status = _l.await),
          window.clearTimeout(i.current.timeoutId),
          (i.current.timeoutId = window.setTimeout(c, a)));
      }
      function c() {
        ((i.current.status = _l.display), He.tooltip.open(e, t, s, r), o && fl.set(o, d));
      }
      function u() {
        if (
          (window.clearTimeout(i.current.timeoutId),
          i.current.status === _l.display && He.tooltip.hide(e, t, s),
          (i.current.status = _l.idle),
          o)
        ) {
          fl.delete(o);
          let e = o.parentElement;
          for (; e && !fl.has(e);) e = e.parentElement;
          (e && fl.get(e).show(), (o = null));
        }
      }
      const d = {
        hide: u,
        show: c,
        rerun: function () {
          i.current.status !== _l.idle && (n ? d.hide() : l());
        },
      };
      return [
        d,
        {
          onMouseEnter: (e) => {
            ((o = e?.currentTarget), l());
          },
          onMouseLeave: n ? Mt : u,
          onClick: n ? Mt : u,
        },
      ];
    }, [r, t, s, n, e, a]);
  return (
    (0, hl.useEffect)(() => {
      o.rerun();
    }, [o]),
    jn(Rn(o.hide)),
    l
  );
}
function Al({ alert: e, body: s, header: n, note: r, hasHtmlContent: a, disabled: i }) {
  const o = t.resolve("views");
  return Il({
    disabled: i,
    contentId: o.read((e) =>
      a
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: o.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, hl.useMemo)(() => ({ body: s, header: n, note: r, alert: e }), [e, s, n, r]),
  });
}
var jl = l(() => {
    (se(),
      (hl = /* @__PURE__ */ u(Zs(), 1)),
      qs(),
      Sn(),
      Qn(),
      (fl = /* @__PURE__ */ new WeakMap()),
      (gl = 0),
      (_l = { await: "await", idle: "idle", display: "display" }));
  }),
  Ml = l(() => {
    se();
  });
function Ol(e) {
  return () => {
    Be.sound(e);
  };
}
var Dl,
  Bl,
  $l,
  Fl,
  Ll = l(() => {
    (qs(), zl());
  }),
  zl = l(() => {
    (Ll(),
      (Dl = {
        click: Ol("play"),
        "hot-key": Ol("play"),
        "mouse-enter": Ol("highlight"),
        increaseAmount: Ol("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: Ol("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: Ol("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: Ol("gui_hangar_progressbar_pointer_drag"),
        close: Ol("cancelcloseno"),
        "show-context-menu": Ol("tabb"),
        progressSimple: Ol("gui_hangar_progressbar_simple"),
        increaseDelta: Ol("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: Ol("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: Ol("gui_hangar_progressbar_delta_max"),
        pointerGrab: Ol("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: Ol("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function Ul({ severity: e, overrides: t, silent: s = !1, children: n }) {
  const r = (0, Bl.useMemo)(() => ({ ...Dl, ...t }), [t]),
    a = (0, Bl.useMemo)(
      () => ({
        play: function (t, n) {
          if (s) return;
          const a = r[t];
          if (!a) return (void 0 !== e && f(`There is no sound for event: ${t}`, e), void Me(t));
          a(n);
        },
        settings: { plays: r, severity: e, silent: s },
      }),
      [r, e, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, $l.jsx)(Fl.Provider, { value: a, children: n });
}
function Vl() {
  const e = (0, Bl.useContext)(Fl);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var ql,
  Gl,
  Hl,
  Ql,
  Wl,
  Yl,
  Xl,
  Zl,
  Kl,
  Jl = l(() => {
    (_(),
      (Bl = /* @__PURE__ */ u(Zs())),
      qs(),
      zl(),
      ($l = Js()),
      (Fl = (0, Bl.createContext)(null)));
  }),
  ec = l(() => {
    (Jl(), Ll(), zl());
  }),
  tc = l(() => {
    (se(), /* @__PURE__ */ u(Zs(), 1), ec(), qs());
  }),
  sc = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  nc = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  rc = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs());
  }),
  ac = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), Pn());
  }),
  ic = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), qs(), Sn(), pl());
  }),
  oc = l(() => {
    An();
  }),
  lc = l(() => {
    /* @__PURE__ */ u(Zs(), 1);
  }),
  cc = l(() => {
    (wn(),
      xn(),
      yn(),
      Pn(),
      En(),
      Nn(),
      kn(),
      In(),
      Sn(),
      An(),
      Wn(),
      Yn(),
      Xn(),
      er(),
      tr(),
      sr(),
      Qn(),
      ll(),
      cl(),
      ul(),
      dl(),
      Cn(),
      pl(),
      bl(),
      vl(),
      wl(),
      xl(),
      yl(),
      Pl(),
      El(),
      Rl(),
      Tl(),
      Sl(),
      Cl(),
      Nl(),
      kl(),
      jl(),
      Ml(),
      tc(),
      sc(),
      nc(),
      rc(),
      ac(),
      ic(),
      oc(),
      lc());
  }),
  uc = l(() => {
    ql = { base: "TruncateText_dcb41d92" };
  }),
  dc = l(() => {
    ((Gl = /* @__PURE__ */ u(Zs(), 1)),
      qs(),
      vn(),
      cc(),
      uc(),
      (Hl = Js()),
      (Ql = (0, Gl.forwardRef)(function (
        {
          text: e,
          tooltipParams: t,
          className: s,
          onMouseEnter: n,
          onMouseLeave: r,
          onClick: a,
          ...i
        },
        o,
      ) {
        const l = Al({ header: t?.header, body: t?.body || e }),
          c = (0, Gl.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, Hl.jsx)("div", {
          ...i,
          ref: mn([o, c]),
          className: ae(ql.base, s),
          onMouseEnter: function (e) {
            (n?.(e),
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
  pc = l(() => {
    dc();
  }),
  mc = l(() => {
    (oe(),
      (Wl = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (Yl = ae),
      (Xl = (e, t) => (s) => {
        var n;
        if (null == (null == t ? void 0 : t.variants))
          return Yl(e, null == s ? void 0 : s.class, null == s ? void 0 : s.className);
        const { variants: r, defaultVariants: a } = t,
          i = Object.keys(r).map((e) => {
            const t = null == s ? void 0 : s[e],
              n = null == a ? void 0 : a[e];
            if (null === t) return null;
            const i = Wl(t) || Wl(n);
            return r[e][i];
          }),
          o =
            s &&
            Object.entries(s).reduce((e, t) => {
              let [s, n] = t;
              return (void 0 === n || (e[s] = n), e);
            }, {});
        return Yl(
          e,
          i,
          null == t || null === (n = t.compoundVariants) || void 0 === n
            ? void 0
            : n.reduce((e, t) => {
                let { class: s, className: n, ...r } = t;
                return Object.entries(r).every((e) => {
                  let [t, s] = e;
                  return Array.isArray(s) ? s.includes({ ...a, ...o }[t]) : { ...a, ...o }[t] === s;
                })
                  ? [...e, s, n]
                  : e;
              }, []),
          null == s ? void 0 : s.class,
          null == s ? void 0 : s.className,
        );
      }));
  });
function hc(e, t, s) {
  const n = "object" == typeof t && "cva" in t ? t.cva?.variants : s?.variants,
    r = n ? Object.keys(n) : [];
  if ("object" == typeof t) {
    const s = t,
      n = Xl(s.className, s.cva),
      a = s.element,
      i = (0, Zl.forwardRef)(function (e, t) {
        return (0, Zl.createElement)(a, {
          ...("function" == typeof a ? e : fc(r, e)),
          ref: t,
          className: n(e),
        });
      });
    return ((i.displayName = e), s.cva && (i.cva = s.cva), i);
  }
  const a = Xl(t, s),
    i = (0, Zl.forwardRef)(function (t, s) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, Kl.jsx)("div", { "data-name": e, ...fc(r, t), ref: s, className: a(t) });
    });
  return ((i.displayName = e), s && (i.cva = s), i);
}
function fc(e, t) {
  if (0 === e.length) return t;
  const s = { ...t };
  for (const n of e) delete s[n];
  return s;
}
var gc,
  _c,
  bc,
  vc,
  wc,
  xc,
  yc,
  Pc,
  Ec,
  Rc,
  Tc,
  Sc,
  Cc,
  Nc = l(() => {
    (mc(), (Zl = /* @__PURE__ */ u(Zs(), 1)), (Kl = Js()));
  }),
  kc = l(() => {
    ((gc = ts()),
      qs(),
      (_c = { deep: !1, equals: Dt }),
      (bc = { cloneItem: !0 }),
      (vc = { shallow: !1 }),
      (wc = class {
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
        constructor(e, t = bc) {
          this.options = t;
          const s = {},
            n = e.keys();
          for (let r = 0; r < n.length; r++) {
            const t = n[r];
            s[t] = gc.observable.box(this.takeItem(e, t), _c);
          }
          ((this._keys = gc.observable.set(new Set(n))), (this._data = gc.observable.box(s, _c)));
        }
        update(e, t) {
          const s = this._data.get();
          for (let n = 0; n < t.length; n++) {
            const r = t[n],
              a = this.takeItem(e, r);
            r in s
              ? null === a
                ? (delete s[r], this._keys.delete(r), this.set(s))
                : s[r].set(a)
              : null !== a && ((s[r] = gc.observable.box(a, _c)), this._keys.add(r), this.set(s));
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
          for (const s of this.keys.values()) t.push(e(s));
          return t;
        }
        map(e) {
          const t = [],
            s = this._data.get();
          for (const n of this.keys.values()) t.push(e(s[n].get(), n));
          return t;
        }
        reduce(e, t) {
          let s = t;
          const n = this._data.get();
          for (const r of this.keys.values()) s = e(s, n[r].get(), r);
          return s;
        }
        takeItem(e, t) {
          const s = e.get(t);
          return this.options.cloneItem ? Et(s, vc) : s;
        }
        set = (0, gc.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, gc.untracked)(() => this._data.get());
        }
      }));
  }),
  Ic = l(() => {
    ((xc = /* @__PURE__ */ u(Zs(), 1)),
      qs(),
      Js(),
      (yc = (0, xc.createContext)({ mode: "real" })),
      (Pc = () => (0, xc.useContext)(yc)));
  });
function Ac(e, t, s) {
  const n = [];
  e.events.subscribersNotified.on(
    (0, Ec.action)(() => {
      for (const e of n) e();
      n.splice(0, n.length);
    }),
  );
  const r = (r, a, i = Sc) => {
      const o = Ec.observable.box(r(s(a)), i);
      return ("real" === t && e.subscribe((e) => n.push(() => o.set(r(e))), a), o);
    },
    a = (r, a) => {
      const i = new wc(s(r), a);
      return ("real" === t && e.subscribe((e, t) => n.push(() => i.update(e, t)), r), i);
    },
    i = (r, a) => {
      const i = Ec.observable.box(s(r) ?? a, Sc);
      return ("real" === t && e.subscribe((e) => n.push(() => i.set(e)), r), i);
    };
  return {
    dict: a,
    dictRef: (e, t) => a(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => r(Et, e),
    array: i,
    object: i,
    transform: r,
    primitives: (r, a) => {
      const i = s(a);
      if (Array.isArray(r)) {
        const s = r.reduce((e, t) => ((e[t] = Ec.observable.box(i[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              n.push(() =>
                r.forEach((t) => {
                  s[t].set(e[t]);
                }),
              );
            }, a),
          s
        );
      }
      {
        const s = Object.entries(r),
          o = s.reduce((e, [t, s]) => ((e[s] = Ec.observable.box(i[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              n.push(() =>
                s.forEach(([t, s]) => {
                  o[s].set(e[t]);
                }),
              );
            }, a),
          o
        );
      }
    },
  };
}
var jc,
  Mc,
  Oc,
  Dc,
  Bc,
  $c,
  Fc,
  Lc,
  zc,
  Uc,
  Vc,
  qc,
  Gc,
  Hc,
  Qc,
  Wc,
  Yc,
  Xc,
  Zc,
  Kc,
  Jc,
  eu,
  tu,
  su,
  nu,
  ru,
  au,
  iu,
  ou,
  lu,
  cu,
  uu,
  du,
  pu,
  mu,
  hu,
  fu,
  gu = l(() => {
    ((Ec = ts()),
      (Rc = /* @__PURE__ */ u(Zs(), 1)),
      qs(),
      cc(),
      kc(),
      Ic(),
      (Tc = Js()),
      Ic(),
      (Sc = { equals: Dt, deep: !1 }),
      (Cc =
        (e = "DataLayerProvider") =>
        (t, s, n) => {
          const r = (0, Rc.createContext)(null);
          function a(a) {
            const { mode: i, options: o, children: l, mocks: c } = a,
              u = Pc(),
              d = i ?? u.mode,
              p = c ?? u.mocks,
              m = (0, Rc.useRef)([]),
              h = n?.useRequires?.(),
              f = Rn((r, i, o) => {
                const l =
                    "real" !== r && o
                      ? (function (e, t) {
                          return {
                            subscribe: () => 0,
                            readSafeByPath: e,
                            readByPath: e,
                            createCallback: (s, n) => {
                              const r = e(_t(n, t));
                              return (...e) => {
                                r(s(...e));
                              };
                            },
                            createCallbackNoArgs: (s) => {
                              const n = e(_t(s, t));
                              return () => {
                                n();
                              };
                            },
                            dispose: () => {},
                            unsubscribe: () => {},
                            events: { subscribersNotified: new dt() },
                          };
                        })(o.getter, i)
                      : ft(i, { name: e }),
                  c = (e) => ("mocks" === r ? o?.getter(e, i) : l.readByPath(e)),
                  u = (e) => m.current.push(e),
                  d = "initial" in a && { initial: n?.initial?.(a.initial) },
                  p = t({
                    ...d,
                    mode: r,
                    readByPath: c,
                    requires: h,
                    externalModel: l,
                    observableModel: Ac(l, r, c),
                    cleanup: u,
                  }),
                  f = { ...d, mode: r, model: p, externalModel: l, cleanup: u, requires: h },
                  g = "mocks" === r && o?.controls ? o.controls(f) : {};
                return {
                  model: p,
                  controls: { ...s?.(f), ...g },
                  externalModel: l,
                  mode: r,
                  rootId: i?.rootId ?? 0,
                };
              }),
              g = (0, Rc.useRef)(!1),
              [_, b] = (0, Rc.useState)(d);
            (0, Rc.useEffect)(() => {
              b(d);
            }, [d]);
            const [v, w] = (0, Rc.useState)(() => f(_, o, p));
            return (
              (0, Rc.useEffect)(() => {
                g.current ? w(f(_, o, p)) : (g.current = !0);
              }, [f, p, _, o?.context, o?.initializer, o?.getRoot, o?.rootId]),
              (0, Rc.useEffect)(
                () => () => {
                  (v.externalModel.dispose(), m.current.forEach((e) => e()));
                },
                [v],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, Tc.jsx)(r.Provider, { value: v, children: l })
            );
          }
          return (
            (a.displayName = e),
            [
              a,
              function () {
                const e = (0, Rc.useContext)(r);
                if (!e) throw new Error(`hook useModel must be used within a ${a.displayName}.`);
                return e;
              },
              { Context: r },
            ]
          );
        }));
  }),
  _u = l(() => {
    (ol(), /* @__PURE__ */ u(Zs(), 1), Js());
  }),
  bu = l(() => {
    _u();
  }),
  vu = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  wu = l(() => {
    ((jc = ts()),
      (Mc = vu()),
      qs(),
      (Oc = {
        model: (e, t) => (0, Mc.computedFn)(e, { equals: Dt, ...t }),
        primitive: Mc.computedFn,
        shallow: (e, t) => (0, Mc.computedFn)(e, { equals: jc.comparer.shallow, ...t }),
        structural: (e, t) => (0, Mc.computedFn)(e, { equals: jc.comparer.structural, ...t }),
      }));
  }),
  xu = l(() => {
    ((Dc = /* @__PURE__ */ u(Zs(), 1)),
      qs(),
      vn(),
      (Bc = Js()),
      (0, Dc.forwardRef)(function (e, t) {
        const s = (0, Dc.useRef)(null);
        return (
          (0, Dc.useEffect)(() => {
            const e = s.current;
            if (null !== e)
              return Le.onHitTest((t) => {
                const s = e.getBoundingClientRect();
                return s.left <= t.x && t.x <= s.right && s.top <= t.y && t.y <= s.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, Bc.jsx)("div", { ...e, ref: mn([t, s]) })
        );
      }));
  }),
  yu = l(() => {
    /* @__PURE__ */ (u(Zs(), 1), Js());
  }),
  Pu = l(() => {
    (gu(), cc(), bu(), wu(), xu(), Jn(), vn(), yu());
  }),
  Eu = l(() => {
    (($c = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (Fc = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  Ru = l(() => {
    Lc = { base: "HeadlessButton_df8536fc" };
  }),
  Tu = l(() => {
    ((zc = /* @__PURE__ */ u(Zs())),
      Nc(),
      ec(),
      Ru(),
      (Uc = Js()),
      (Vc = hc("Button", { element: "button", className: Lc.base })),
      (qc = (0, zc.forwardRef)(function (
        {
          children: e,
          onClick: t,
          onMouseEnter: s,
          soundTarget: n,
          disabled: r = !1,
          silent: a = !1,
          ...i
        },
        o,
      ) {
        const l = Vl(); /* @__PURE__ */ /* @__PURE__ */
        return (0, Uc.jsx)(Vc, {
          ...i,
          ref: o,
          onMouseEnter: function (e) {
            (r || a || l.play("mouse-enter", { target: n || "Button", original: e }), s?.(e));
          },
          onClick: function (e) {
            r || (a || l.play("click", { target: n || "Button", original: e }), t?.(e));
          },
          children: e,
        });
      })));
  }),
  Su = l(() => {
    Gc = {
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
  Cu = l(() => {
    ((Hc = /* @__PURE__ */ u(Zs())),
      qs(),
      Eu(),
      Tu(),
      Su(),
      (Qc = Js()),
      (Wc = (0, Hc.forwardRef)(function (
        {
          children: e,
          size: t = Fc.large,
          theme: s = $c.primary,
          disabled: n = !1,
          silent: r = !1,
          autoAlignContent: a = !0,
          classNames: i,
          className: o,
          ...l
        },
        c,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Qc.jsxs)(qc, {
          ...l,
          ref: c,
          silent: r,
          disabled: n,
          className: ae(
            Gc.base,
            Gc[`base__size-${t}`],
            Gc[`base__theme-${s}`],
            n ? Gc.base__disabled : Gc.base__enabled,
            o,
            i?.base,
          ),
          onClick: function (e) {
            n || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, Qc.jsx)("div", { className: ae(Gc.background, i?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Qc.jsx)("div", { className: ae(Gc.border, i?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Qc.jsx)("div", { className: ae(Gc.overlay, i?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Qc.jsx)("div", {
              className: ae(Gc.content, a && Gc.content__fontAligned, i?.content),
              children: e,
            }),
          ],
        });
      })),
      (Wc.themes = $c),
      (Wc.sizes = Fc));
  }),
  Nu = l(() => {
    Cu();
  }),
  ku = l(() => {
    Yc = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  Iu = l(() => {
    ((Xc = /* @__PURE__ */ u(Zs())),
      Pu(),
      cn(),
      Nu(),
      qs(),
      ku(),
      (Zc = Js()),
      (Kc = (0, Xc.forwardRef)(function (
        { className: e, theme: t = Wc.themes.secondary, tooltipParams: s, ...n },
        r,
      ) {
        const a = Al({
          alert: s?.alert,
          header: s?.header,
          body: s?.body,
          note: s?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Zc.jsx)(Wc, {
          ...n,
          ref: r,
          onClick: (e) => {
            (n.onClick(e), s && a.onClick());
          },
          onMouseEnter: (e) => {
            (n.onMouseEnter?.(e), s && a.onMouseEnter(e));
          },
          onMouseLeave: (e) => {
            (n.onMouseLeave?.(e), s && a.onMouseLeave());
          },
          autoAlignContent: !1,
          theme: t,
          className: ae(Yc.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Zc.jsx)(rn, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: Yc.icon,
          }),
        });
      })));
  }),
  Au = l(() => {
    Jc = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  ju = l(() => {
    ((eu = /* @__PURE__ */ u(Zs())),
      Nc(),
      qs(),
      Au(),
      (tu = Js()),
      (su = hc("CardHeader", Jc.base)),
      (nu = (0, eu.forwardRef)(function ({ classNames: e, className: t, ...s }, n) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, tu.jsxs)(su, {
          ...s,
          className: ae(e?.base, t),
          ref: n,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, tu.jsx)("div", { className: ae(Jc.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, tu.jsx)("div", { className: ae(Jc.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, tu.jsx)("div", { className: ae(Jc.border, e?.border) }),
            s.children,
          ],
        });
      })));
  }),
  Mu = l(() => {
    ru = { base: "Title_e5ecf295" };
  }),
  Ou = l(() => {
    ((au = /* @__PURE__ */ u(Zs())),
      Nc(),
      Mu(),
      (iu = Js()),
      (ou = hc("CardTitle", ru.base)),
      (lu = (0, au.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, iu.jsx)(ou, { ...e, ref: t, children: e.children });
      })));
  }),
  Du = l(() => {
    cu = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  Bu = l(() => {
    ((uu = /* @__PURE__ */ u(Zs())),
      Nc(),
      Iu(),
      ju(),
      Ou(),
      Du(),
      (du = Js()),
      (pu = hc("Card", cu.base)),
      (mu = hc("CardContent", cu.content)),
      ((hu = (0, uu.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, du.jsx)(pu, { ...e, ref: t, children: e.children });
      })).Header = nu),
      (hu.Content = mu),
      (hu.Action = Kc),
      (hu.Title = lu));
  });
function $u(e, t) {
  const s = [],
    n = [];
  let r = "",
    a = !1,
    i = "",
    o = 0;
  for (let l = 0; l < e.length; l++) {
    const c = e[l];
    if (c === t.start[0] && e.slice(l, l + t.start.length) === t.start)
      (r &&
        (n.length > 0
          ? n[n.length - 1].node.children.push({ type: fu.Text, value: r })
          : s.push({ type: fu.Text, value: r }),
        (r = "")),
        (a = !0),
        (l += t.start.length - 1));
    else if (c === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
      ((a = !1), (l += t.end.length - 1));
      const e = i.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          r = { type: fu.Tag, attrs: t.split("|"), instanceId: ++o, children: [] };
        (n.length > 0 ? n[n.length - 1].node.children.push(r) : s.push(r),
          n.push({ node: r, startIndex: s.length }));
      } else if ("/" === e) n.length > 0 && n.pop();
      else {
        const t = { type: fu.Var, instanceId: ++o, name: e };
        n.length > 0 ? n[n.length - 1].node.children.push(t) : s.push(t);
      }
      i = "";
    } else a ? (i += c) : (r += c);
  }
  return (
    r &&
      (n.length
        ? n[n.length - 1].node.children.push({ type: fu.Text, value: r })
        : s.push({ type: fu.Text, value: r })),
    s
  );
}
var Fu,
  Lu,
  zu,
  Uu,
  Vu,
  qu,
  Gu,
  Hu,
  Qu = l(() => {
    fu = { Text: 1, Tag: 2, Var: 3 };
  }),
  Wu = l(() => {
    Fu = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function Yu() {
  return ++Vu;
}
function Xu(e) {
  const s = t.resolve("langCode");
  return (function (e, t, s) {
    return _s.has(t)
      ? e.map(s)
      : e.map((e, t, n) => (t === n.length - 1 ? s(e, t, n) : s(`${e} `, t, n)));
  })(
    (function (e, t) {
      return (gs[t] ?? Ls)(e);
    })(e, s),
    s,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, zu.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function Zu(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let s = 0; s < e.length; s++) {
          const n = e[s],
            r = e[s + 1];
          if ("string" != typeof r || !qu.test(r)) {
            t.push(Zu(n));
            continue;
          }
          const a = Xu(r.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, zu.jsxs)(
              Lu.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, zu.jsxs)("span", {
                    className: Fu.nowrap,
                    children: [Zu(n), r[0]],
                  }),
                  a,
                ],
              },
              Yu(),
            ),
          ),
            (s += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, zu.jsx)(Lu.Fragment, { children: Xu(e) }, Yu())
      : e;
}
function Ku(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, zu.jsx)(
    "span",
    {
      style: t.reduce((s, n) => {
        if (Array.isArray(n)) {
          const [e, t] = n;
          return ((s[e] = t), s);
        }
        return (console.warn(`Invalid argument ${n} in ${e}: ${t}`), s);
      }, {}),
      children: e,
    },
    Yu(),
  );
}
function Ju(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, zu.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    Yu(),
  );
}
function ed(e, t) {
  const s = Yu();
  return Uu.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, zu.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        s,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, zu.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        s,
      );
}
function td(e, t, s, n) {
  const r = s.map((t) => {
      if ("string" != typeof t) return t;
      const s = t.trim();
      if (s.startsWith("(") && s.endsWith(")")) {
        const [t, ...r] = s.slice(1, -1).split(" ");
        return t ? td(e, t, r, n) : e;
      }
      return s.startsWith("'") && s.endsWith("'") ? s.slice(1, -1) : s;
    }),
    a = n[t];
  return a ? a(e, ...r) : (console.error(`Function ${t} is not registered`), e);
}
function sd(e, t, s) {
  return e.reduce((e, t) => {
    const [n, ...r] = (function (e) {
      const t = [];
      let s = "",
        n = !1,
        r = !1,
        a = "";
      for (let i = 0; i < e.length; i++) {
        const o = e[i];
        ("'" !== o && '"' !== o) || r || n
          ? o === a && r
            ? ((r = !1), (s += o))
            : "(" !== o || r
              ? ")" === o && n && !r
                ? ((n = !1), (s += o))
                : " " !== o || n || r
                  ? (s += o)
                  : s && (t.push(s), (s = ""))
              : ((n = !0), (s += o))
          : ((r = !0), (a = o), (s += o));
      }
      return (s && t.push(s), t);
    })(t.trim());
    return n ? td(e, n, r, s) : e;
  }, t);
}
function nd(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function rd(e, t) {
  for (let s = 0; s < e.length; s++)
    if ("$" === e[s]) {
      let n = s + 1;
      for (; n < e.length && !nd(e[n]);) n++;
      const r = e.slice(s + 1, n),
        a = t[r];
      if (a) return rd(e.replace(`$${r}`, String(a)), t);
    }
  return e;
}
function ad(e, t) {
  const s = [];
  for (let n = 0; n < e.length; n++) s[n] = rd(e[n], t);
  return s;
}
function id(e, t, s = {}, n = !0) {
  n && (Vu = 0);
  const r = [];
  function a(e) {
    if (Hu.includes(typeof e)) {
      const t = r.at(-1);
      if ("string" == typeof t) return void (r[r.length - 1] = t + e);
    }
    r.push(e);
  }
  for (const i of e)
    if (i.type === fu.Text) a(i.value);
    else if (i.type === fu.Var)
      null === s[i.name] || Hu.includes(typeof s[i.name])
        ? a(s[i.name] ?? `{{${i.name}}}`)
        : r.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, zu.jsx)(
              Lu.Fragment,
              { children: s[i.name] },
              `var-${i.name}-${i.instanceId}`,
            ),
          );
    else if (i.type === fu.Tag) {
      const e = id(i.children, t, s, !1),
        n = sd(ad(i.attrs, s), e, t);
      r.push(n);
    }
  return r;
}
var od = l(() => {
  (se(),
    (Lu = /* @__PURE__ */ u(Zs(), 1)),
    qs(),
    Qu(),
    Wu(),
    (zu = Js()),
    (Uu = new Set(Fu.COLORS?.split(", ") ?? [])),
    (Vu = 0),
    (qu =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (Gu = {
      class: Ju,
      colorLegacy: ed,
      bold: (e) => ["fontWeight", "bold"],
      split: Zu,
      style: Ku,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (Hu = ["number", "string", "undefined"]));
});
function ld(e) {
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
function cd(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function ud(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function dd(e) {
  return (function (e, t, s, n, r, a, i, o, l) {
    switch (arguments.length) {
      case 1:
        return e;
      case 2:
        return t(e);
      case 3:
        return s(t(e));
      case 4:
        return n(s(t(e)));
      case 5:
        return r(n(s(t(e))));
      case 6:
        return a(r(n(s(t(e)))));
      case 7:
        return i(a(r(n(s(t(e))))));
      case 8:
        return o(i(a(r(n(s(t(e)))))));
      case 9:
        return l(o(i(a(r(n(s(t(e))))))));
      default: {
        let e = arguments[0];
        for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
        return e;
      }
    }
  })(e, ud, ld, cd);
}
var pd,
  md,
  hd,
  fd,
  gd = l(() => {
    qs();
  });
function _d({ path: e, ...s }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, md.jsx)(fd, { text: t.resolve("strings").readOrEmpty(e), ...s });
}
var bd,
  vd,
  wd,
  xd,
  yd,
  Pd,
  Ed = l(() => {
    (se(),
      (pd = /* @__PURE__ */ u(Zs(), 1)),
      qs(),
      Qu(),
      od(),
      gd(),
      Wu(),
      (md = Js()),
      (hd = { start: "{{", end: "}}" }),
      (fd = (0, pd.memo)(function (e) {
        const {
            brackets: t = hd,
            text: s,
            params: n,
            upgradeLegacy: r,
            fullSize: a,
            inline: i,
            formatters: o,
            split: l,
            ...c
          } = e,
          u = (0, pd.useMemo)(
            () => (e.upgradeLegacy ? dd(e.text) : e.text),
            [e.text, e.upgradeLegacy],
          ),
          d = (0, pd.useMemo)(
            () => (e.formatters ? { ...Gu, ...e.formatters } : Gu),
            [e.formatters],
          ),
          p = (0, pd.useMemo)(() => $u(l ? `{{@ split}}${u}{{/}}` : u, t), [t, u, l]),
          m = (0, pd.useMemo)(() => id(p, d, e.params), [p, d, e.params]),
          h = ae(Fu.base, a && Fu.base__fullSize, c.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, md.jsx)("p", {
              ...c,
              className: h,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: m,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, md.jsx)("span", {
              ...c,
              className: h,
              children: m,
            });
      })));
  }),
  Rd = l(() => {
    bd = { base: "AnimatedValue_d9f4b2f0", animatedValue: "AnimatedValue_animatedValue_4c490d83" };
  });
function Td(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Sd({ value: e, transition: t, children: s, className: n, classNames: r }) {
  const a = (0, vd.useMemo)(Gs, []),
    i = Do(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: Pd,
        config: { easing: xd, duration: yd },
        onStart: () => {
          const { enterElements: e, leftElements: t } = Td(a);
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
        config: { easing: xd, duration: yd },
        onStart: () => {
          let e = 0;
          const { enterElements: t, leftElements: s } = Td(a);
          (s.forEach((t) => {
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
  return (0, wd.jsx)("div", {
    className: ae(bd.base, n),
    children: i((t, n) => {
      const i =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, wd.jsx)(el.div, {
        className: ae(
          bd.animatedValue,
          `js-animated-value-${a}-${e === n ? "enter" : "leave"}`,
          r?.animatedValue,
        ),
        style: { ...t, position: i ? "absolute" : "relative" },
        children: s(n),
      });
    }),
  });
}
var Cd,
  Nd,
  kd,
  Id,
  Ad = l(() => {
    (ol(),
      (vd = /* @__PURE__ */ u(Zs())),
      qs(),
      Xs(),
      Rd(),
      (wd = Js()),
      (xd = ie.cubicBezier(0.33, 0, 0.25, 1)),
      (yd = 330),
      (Pd = 330));
  }),
  jd = l(() => {
    Cd = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function Md({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function Od({ current: e, total: t, withLabel: s, withoutLimit: n, className: r, classNames: a }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, kd.jsx)(_d, {
    path: Md({ withLabel: s, withoutLimit: n }),
    className: ae(Cd.base, r),
    params: {
      completed: Id.formatNumber("integral", e),
      total: Id.formatNumber("integral", t),
      totalClass: ae(Cd.total, a?.total),
      labelClass: s && ae(Cd.label, a?.label),
    },
  });
}
function Dd({
  current: e,
  total: t,
  withLabel: s,
  className: n,
  classNames: r,
  transitionCurrent: a,
  transitionTotal: i,
}) {
  const o = Vl(),
    l = (0, Nd.useRef)({ transitionCurrent: a, transitionTotal: i });
  return (
    (0, Nd.useEffect)(() => {
      l.current = { transitionCurrent: a, transitionTotal: i };
    }, [a, i]),
    /* @__PURE__ */ /* @__PURE__ */ (0, kd.jsx)(_d, {
      path: "battle_results.progression.completedPointsFrom." + (s ? "withLabel" : "withoutLabel"),
      className: ae(Cd.base, n),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, kd.jsx)(Sd, {
          className: r?.currentTransitionWrapper,
          value: Id.formatNumber("integral", e),
          transition: {
            ...a,
            enter: {
              ...a.enter,
              onRest: (...e) => {
                (!0 !== l.current.transitionCurrent.immediate &&
                  o.play("numbersShown", { target: "mission-progress:progress-stats" }),
                  "function" == typeof l?.current.transitionCurrent?.onRest &&
                    l.current.transitionCurrent.onRest(...e));
              },
            },
          },
          children: Ot,
        }),
        total: /* @__PURE__ */ /* @__PURE__ */ (0, kd.jsx)(Sd, {
          className: r?.totalTransitionWrapper,
          value: Id.formatNumber("integral", t),
          transition: {
            ...i,
            enter: {
              ...i?.enter,
              onRest: (...e) => {
                (!0 !== l.current.transitionTotal?.immediate &&
                  o.play("numbersShown", { target: "mission-progress:progress-stats" }),
                  "function" == typeof l?.current.transitionTotal?.onRest &&
                    l.current.transitionTotal.onRest(...e));
              },
            },
          },
          children: Ot,
        }),
        totalClass: ae(Cd.total, r?.total),
        labelClass: s && ae(Cd.label, r?.label),
        dividerClass: Cd.divider,
      },
    })
  );
}
var Bd,
  $d,
  Fd = l(() => {
    (se(),
      (Nd = /* @__PURE__ */ u(Zs())),
      Ed(),
      ec(),
      qs(),
      Ad(),
      jd(),
      (kd = Js()),
      (Id = t.resolve("intl")));
  }),
  Ld = l(() => {
    Bd = {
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
function zd({
  title: e,
  titleImageProps: t,
  disabled: s,
  actionTooltipParams: n,
  onHeaderClick: r,
  onButtonAction: a,
  children: i,
  progressionCountProps: o,
  className: l,
  classNames: c,
  ...u
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, $d.jsxs)(hu, {
    className: ae(Bd.card, s && Bd.card__disabled, l),
    ...u,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, $d.jsxs)(hu.Header, {
        onClick: r,
        className: ae(Bd.cardHeader, c?.header?.base),
        classNames: {
          ...c?.header,
          background: ae(Bd.cardHeaderBackground, c?.header?.background),
          border: ae(Bd.cardHeaderBorder, c?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsxs)("div", {
            className: ae(Bd.head, c?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsxs)("div", {
                className: Bd.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)(rn, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)(hu.Title, {
                    className: ae(Bd.title, c?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)(Ql, { text: e }),
                  }),
                ],
              }),
              void 0 !== a &&
                /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)(hu.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), a(e));
                  },
                  className: ae(Bd.action, c?.action),
                  tooltipParams: n,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)("div", {
            className: ae(Bd.tail, c?.tail),
            children: void 0 !== o && /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)(Od, { ...o }),
          }),
        ],
      }),
      void 0 !== i &&
        /* @__PURE__ */ /* @__PURE__ */ (0, $d.jsx)(hu.Content, {
          className: ae(Bd.content, c?.content),
          children: i,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, $d.jsx)("div", { className: Bd.divider }),
    ],
  });
}
var Ud,
  Vd = l(() => {
    (cn(), pc(), qs(), Bu(), Fd(), Ld(), ($d = Js()));
  }),
  qd = l(() => {
    Ud = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  }),
  Gd = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  });
var Hd = l(() => {});
function Qd(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const s = document.styleSheets.item(t);
    if (s.ownerNode === e) return s;
  }
}
function Wd(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function Yd(e) {
  const [t, s] = (function (e) {
      const t = `css-plugin-${e.replaceAll("/", "_").replaceAll(":", "").replaceAll(".", "_")}`,
        s = document.querySelector(`#${t}`);
      if (s instanceof HTMLLinkElement) return [s, !1];
      const n = document.createElement("link");
      return (
        (n.crossOrigin = "anonymous"),
        (n.href = e),
        (n.rel = "stylesheet"),
        (n.id = t),
        document.head.appendChild(n),
        [n, !0]
      );
    })(e),
    n = (function () {
      let e = Bt,
        t = Bt;
      const s = new Promise((s, n) => {
        ((t = s), (e = n));
      });
      return {
        then: s.then.bind(s),
        catch: s.catch.bind(s),
        finally: s.finally.bind(s),
        reject: e,
        resolve: t,
      };
    })(),
    r = document.createElement("style");
  document.body.appendChild(r);
  const a = new $t();
  return (
    s
      ? a.add(
          Lt(t, "load", () => {
            n.resolve(t);
          }),
        )
      : qt(e)
          .then((e) => e.text())
          .then((e) => {
            const s = Qd(t);
            if (!s) throw new Error(`Can't find sheets for ${t}`);
            (Wd(s),
              (function (e, t) {
                const s = (function (e) {
                  const t = [];
                  let s = 0,
                    n = 0,
                    r = !1,
                    a = !1;
                  for (let i = 0; i < e.length; i++) {
                    const o = e[i],
                      l = e[i + 1];
                    if (a || "/" !== o || "*" !== l) {
                      if (r && "*" === o && "/" === l) ((r = !1), i++, (s = i + 1));
                      else if (
                        !r &&
                        (a || "@" !== o || ((a = !0), (n = 0)),
                        "{" === o && n++,
                        "}" === o && n--,
                        "}" === o && 0 === n)
                      ) {
                        if (a) (t.push(e.substring(s, i + 1)), (a = !1));
                        else {
                          let n = s;
                          for (; "\n" === e[n] || " " === e[n];) n++;
                          t.push(e.substring(n, i + 1));
                        }
                        s = i + 1;
                      }
                    } else ((r = !0), i++);
                  }
                  return t.filter((e) => {
                    const t = e.trim();
                    return "" !== t && !t.startsWith("/*");
                  });
                })(e);
                for (const n of s) t.insertRule(n, t.cssRules.length);
              })(e, s),
              n.resolve(t));
          })
          .catch(n.reject),
    a
      .add(
        Lt(t, "error", (t) => {
          (console.error(t), n.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const s = Qd(t);
          if (!s)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          Wd(s);
        })(e, t);
      }),
    { promise: n, link: t, cleanup: a.dispose }
  );
}
var Xd,
  Zd = l(() => {
    (qs(), Hd());
  }),
  Kd = l(() => {});
function Jd(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Xd.jsx)(Xd.Fragment, { children: e.children });
}
var ep,
  tp = l(() => {
    (Kd(), (Xd = Js()));
  }),
  sp = l(() => {
    tp();
  });
function np(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, ep.jsx)(Jd, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, ep.jsx)(Ul, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var rp,
  ap,
  ip,
  op,
  lp = l(() => {
    (ec(), sp(), (ep = Js()));
  }),
  cp = l(() => {
    rp = {
      base: "BattlePass_4584ba54",
      pointsTransfer: "BattlePass_pointsTransfer_54437a70",
      amount: "BattlePass_amount_eb24689f",
      freePoints: "BattlePass_freePoints_e7285302",
      freePoints__holiday: "BattlePass_freePoints__holiday_17460439",
      achievements: "BattlePass_achievements_356aa939",
      achievements__topMargin: "BattlePass_achievements__topMargin_b86489aa",
      achievementsRow: "BattlePass_achievementsRow_5b2f8a7",
      achievementsRow__disabled: "BattlePass_achievementsRow__disabled_c00b9c45",
      icon: "BattlePass_icon_c5efd81b",
      icon__lock: "BattlePass_icon__lock_20218601",
      divider: "BattlePass_divider_dacb409f",
      divider__battlePassComplete: "BattlePass_divider__battlePassComplete_9e942559",
      title: "BattlePass_title_c5296481",
      title__freePoints: "BattlePass_title__freePoints_cdf0d62f",
    };
  });
function up({
  bpTopPoints: e,
  questPoints: t,
  bonusCapPoints: s,
  bpTopExternalPoints: n,
  className: r,
}) {
  const a = e > 0,
    i = n && n.length > 0 && a; /* @__PURE__ */ /* @__PURE__ */
  return (0, ap.jsxs)("div", {
    className: ae(rp.achievements, r),
    children: [
      a &&
        /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsxs)("div", {
          className: rp.achievementsRow,
          children: [
            op.readOrEmpty("battle_pass.reward.postBattle.progress.points.battle"),
            /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)("span", {
              className: rp.amount,
              children: ip.formatNumber("integral", e),
            }),
          ],
        }),
      i &&
        n.map((e) =>
          /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsxs)(
            "div",
            {
              className: ae(rp.achievementsRow, !e.isActive && rp.achievementsRow__disabled),
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, ap.jsx)("div", {
                  className: ae(rp.icon, !e.isActive && rp.icon__lock),
                }),
                /* @__PURE__ */
                /* @__PURE__ */ (0, ap.jsx)("div", { className: rp.label, children: e.label }),
                /* @__PURE__ */
                /* @__PURE__ */ (0, ap.jsx)("span", {
                  className: rp.amount,
                  children: ip.formatNumber("integral", e.points),
                }),
              ],
            },
            e.label,
          ),
        ),
      t > 0 &&
        /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsxs)("div", {
          className: rp.achievementsRow,
          children: [
            op.readOrEmpty("battle_pass.reward.postBattle.progress.points.quest"),
            /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)("span", {
              className: rp.amount,
              children: ip.formatNumber("integral", t),
            }),
          ],
        }),
      s > 0 &&
        /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsxs)("div", {
          className: rp.achievementsRow,
          children: [
            op.readOrEmpty("battle_pass.reward.postBattle.progress.points.bonus"),
            /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)("span", {
              className: rp.amount,
              children: ip.formatNumber("integral", s),
            }),
          ],
        }),
    ],
  });
}
var dp,
  pp,
  mp,
  hp,
  fp,
  gp,
  _p,
  bp,
  vp,
  wp,
  xp,
  yp,
  Pp,
  Ep,
  Rp,
  Tp,
  Sp,
  Cp,
  Np,
  kp,
  Ip,
  Ap,
  jp,
  Mp,
  Op,
  Dp,
  Bp,
  $p,
  Fp,
  Lp,
  zp,
  Up,
  Vp,
  qp,
  Gp,
  Hp,
  Qp,
  Wp,
  Yp,
  Xp,
  Zp,
  Kp = l(() => {
    (se(),
      qs(),
      cp(),
      (ap = Js()),
      (ip = t.resolve("intl")),
      (op = t.resolve("strings")),
      t.resolve("images"));
  }),
  Jp = l(() => {
    dp = {
      base__x60x60: "Emblem_base__x60x60_d8756e36",
      base__x100x100: "Emblem_base__x100x100_547cf3ad",
      base__x160x160: "Emblem_base__x160x160_c9c06954",
      base__x200x200: "Emblem_base__x200x200_2ddeb5ee",
      base__x240x240: "Emblem_base__x240x240_308c1aa9",
      base__x360x360: "Emblem_base__x360x360_98f20cf9",
      shield: "Emblem_shield_451cf2c9",
      icon: "Emblem_icon_73d84087",
      shield__x74x74: "Emblem_shield__x74x74_a298d905",
      shield__x120x120: "Emblem_shield__x120x120_c8aa5234",
      shield__x200x200: "Emblem_shield__x200x200_f1ed9db0",
      shield__x260x260: "Emblem_shield__x260x260_ef1c262b",
      shield__x300x300: "Emblem_shield__x300x300_7c6d6f97",
      shield__x456x456: "Emblem_shield__x456x456_c818292e",
      icon__x28x28: "Emblem_icon__x28x28_6ea3e635",
      icon__x48x48: "Emblem_icon__x48x48_f2526f88",
      icon__x60x60: "Emblem_icon__x60x60_628dbf9a",
      icon__x80x80: "Emblem_icon__x80x80_34079478",
      icon__x100x100: "Emblem_icon__x100x100_e8181a63",
      icon__x120x120: "Emblem_icon__x120x120_c8aa5234",
      icon__x160x160: "Emblem_icon__x160x160_aec06e5c",
    };
  }),
  em = l(() => {
    (se(),
      (pp = Ks()),
      qs(),
      Jp(),
      (mp = Js()),
      (hp = {
        x60x60: "x60x60",
        x100x100: "x100x100",
        x160x160: "x160x160",
        x200x200: "x200x200",
        x240x240: "x240x240",
        x360x360: "x360x360",
      }),
      (fp = {
        x74x74: "x74x74",
        x120x120: "x120x120",
        x200x200: "x200x200",
        x260x260: "x260x260",
        x300x300: "x300x300",
        x456x456: "x456x456",
        x600x600: "x600x600",
        x912x912: "x912x912",
      }),
      (gp = {
        x28x28: "x28x28",
        x48x48: "x48x48",
        x60x60: "x60x60",
        x80x80: "x80x80",
        x100x100: "x100x100",
        x120x120: "x120x120",
        x160x160: "x160x160",
        x240x240: "x240x240",
        x320x320: "x320x320",
      }),
      (_p = t.resolve("images")),
      (bp = function ({
        iconSize: e,
        shieldSize: t,
        containerSize: s,
        chapterID: n,
        bpPurchased: r,
        className: a = "",
      }) {
        const i = r ? "purchased" : "basic",
          o = String(n).slice(-1),
          l =
            t === fp.x74x74
              ? fp.x120x120
              : t === fp.x120x120
                ? fp.x260x260
                : t === fp.x200x200
                  ? fp.x456x456
                  : t === fp.x260x260 || t === fp.x300x300
                    ? fp.x600x600
                    : fp.x912x912,
          c =
            e === gp.x28x28
              ? gp.x60x60
              : e === gp.x48x48
                ? gp.x100x100
                : e === gp.x60x60
                  ? gp.x120x120
                  : e === gp.x80x80
                    ? gp.x160x160
                    : e === gp.x100x100 || e === gp.x120x120
                      ? gp.x240x240
                      : gp.x320x320,
          u =
            _p.readOrEmpty(
              `battlePass.emblem.shield.c_${n}.${i}.${(0, pp.useUpscale)(t, l)}`,
              "silent",
            ) || _p.readOrEmpty(`battlePass.emblem.shield.default.${i}.${t}`),
          d =
            _p.readOrEmpty(
              `battlePass.emblem.icon.c_${n}.${i}.${(0, pp.useUpscale)(e, c)}`,
              "silent",
            ) ||
            _p.readOrEmpty(
              `battlePass.emblem.icon.default_${o}.${i}.${e}`,
            ); /* @__PURE__ */ /* @__PURE__ */
        return (0, mp.jsxs)("div", {
          className: ae(dp.base, dp[`base__${s}`], a),
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, mp.jsx)("div", {
              className: ae(dp.shield, dp[`shield__${t}`]),
              style: { backgroundImage: `url(${u})` },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, mp.jsx)("div", {
              className: ae(dp.icon, dp[`icon__${e}`]),
              style: {
                backgroundImage: `url(${n > 0 ? d : _p.readOrEmpty(`battlePass.emblem.icon.not_chosen.${(0, pp.useUpscale)(e, gp.x60x60)}`)})`,
              },
            }),
          ],
        });
      }));
  }),
  tm = l(() => {
    (se(),
      Pu(),
      (vp = t.resolve("strings")),
      (wp = t.resolve("aliases")),
      (xp = wp.read((e) => e.battle_results.progression.BattlePass("resId"))),
      ([yp, Pp] = Cc()(
        ({ observableModel: e }) => {
          const t = {
              ...e.primitives([
                "previousChapterID",
                "currentChapterID",
                "hasBattlePass",
                "battlePassComplete",
                "bpTopPoints",
                "pointsAux",
                "questPoints",
                "bonusCapPoints",
                "currentLevelPoints",
                "maxLevelPoints",
                "currentLevel",
                "previousLevel",
                "pointsDiff",
                "levelReached",
                "levelMax",
                "navigationEnabled",
                "holidayBattlePass",
                "levelsInPostProgression",
                "previousMaxLevelPoints",
                "levelsInPreviousChapter",
                "extraChapter",
              ]),
              previousFreeAwards: e.arrayClone("previousFreeAwards"),
              previousPaidAwards: e.arrayClone("previousPaidAwards"),
              currentFreeAwards: e.arrayClone("currentFreeAwards"),
              currentPaidAwards: e.arrayClone("currentPaidAwards"),
              bpTopExternalPoints: e.arrayClone("bpTopExternalPoints"),
            },
            s = Oc.model(() => [...t.currentFreeAwards.get(), ...t.currentPaidAwards.get()]),
            n = Oc.structural(() => t.previousFreeAwards.get().map((e) => e.items)),
            r = Oc.structural(() => t.previousPaidAwards.get().map((e) => e.items)),
            a = Oc.structural(() => {
              const e = n(),
                t = r();
              if (0 === t.length) return e;
              if (0 === e.length) return t;
              const s = Math.max(e.length, t.length),
                a = new Array(s);
              for (let n = 0; n < s; n++) {
                const s = e[n] ?? [],
                  r = t[n] ?? [];
                a[n] = [...s.values(), ...r.values()];
              }
              return a;
            }),
            i = Oc.primitive(() => {
              const e = t.bpTopExternalPoints
                .get()
                .reduce((e, t) => (t.isActive ? e + t.points : e), 0);
              return t.bpTopPoints.get() + t.questPoints.get() + t.bonusCapPoints.get() + e;
            }),
            o = Oc.primitive(
              () =>
                t.currentChapterID.get() <= 0 ||
                (t.levelMax.get() && (t.pointsAux.get() > 0 || t.battlePassComplete.get())),
            ),
            l = Oc.primitive(
              () => t.levelMax.get() && !t.battlePassComplete.get() && t.pointsAux.get() > 0,
            ),
            c = Oc.primitive(() => t.currentChapterID.get() <= 0 && !t.levelMax.get() && i() > 0),
            u = Oc.primitive(
              () =>
                t.battlePassComplete.get() &&
                !t.levelMax.get() &&
                !t.holidayBattlePass.get() &&
                !t.extraChapter.get(),
            ),
            d = Oc.primitive(() =>
              t.levelMax.get()
                ? t.levelsInPreviousChapter.get() - t.previousLevel.get()
                : t.currentLevel.get() - t.previousLevel.get(),
            ),
            p = Oc.primitive((e) => (u() ? ((e - 1) % t.levelsInPostProgression.get()) + 1 : e)),
            m = Oc.primitive(() => {
              const e =
                t.levelMax.get() && !t.battlePassComplete.get()
                  ? t.pointsAux.get()
                  : t.pointsDiff.get();
              return i() - e - t.previousMaxLevelPoints.get() * (d() - 1);
            }),
            h = Oc.primitive((e, s) =>
              0 !== e || s
                ? t.hasBattlePass.get()
                  ? void 0
                  : vp.readOrEmpty("battle_pass.battlePassStatus.improve")
                : vp.readOrEmpty("battle_pass.battlePassStatus.activateChapter"),
            ),
            f = Oc.primitive((e, s) =>
              s
                ? vp.readOrEmpty("battle_pass.tooltips.inProgress.postProgression.header")
                : t.levelMax.get()
                  ? vp.readOrEmpty("battle_pass.chapterChoice.chapterCompleted")
                  : e > 0
                    ? vp.readOrEmpty(`battle_pass.chapter.fullName.c_${e}`)
                    : vp.readOrEmpty("battle_pass.chapterStatus.notSelected"),
            ),
            g = Oc.primitive(() => t.holidayBattlePass.get() && t.levelMax.get()),
            _ = Oc.primitive(
              () => t.holidayBattlePass.get() && t.battlePassComplete.get() && !t.levelMax.get(),
            );
          return {
            ...t,
            computes: {
              totalPoints: i,
              levelsDiff: d,
              stageNumber: p,
              prevLevelDiff: m,
              battlePassStatus: h,
              chapterTitle: f,
              currentCombinedRewards: s,
              previousFreeRewards: n,
              previousPaidRewards: r,
              previousCombinedRewards: a,
              postProgression: u,
              dividerVisible: o,
              freePointsTransfer: l,
              freePointsVisible: c,
              holidayBattlePassFinished: g,
              holidayBattlePassCompleted: _,
            },
          };
        },
        ({ externalModel: e }) => ({ navigateTo: e.createCallbackNoArgs("onNavigate") }),
      )));
  }),
  sm = l(() => {
    ((Ep = /* @__PURE__ */ (function (e) {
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
      (Rp = /* @__PURE__ */ (function (e) {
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
      (Tp = /* @__PURE__ */ (function (e) {
        return (
          (e.MULTI = "multi"),
          (e.CURRENCY = "currency"),
          (e.PREMIUM_PLUS = "premium_plus"),
          (e.NUMBER = "number"),
          (e.STRING = "string"),
          e
        );
      })({})),
      (Sp = /* @__PURE__ */ (function (e) {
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
      (Cp = /* @__PURE__ */ (function (e) {
        return ((e.BATTLE_BOOSTER = "battleBooster"), e);
      })({})),
      (Np = /* @__PURE__ */ (function (e) {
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
  nm = /* @__PURE__ */ c((e, t) => {
    !(function () {
      var e = {}.hasOwnProperty;
      function s() {
        for (var e = "", t = 0; t < arguments.length; t++) {
          var s = arguments[t];
          s && (e = r(e, n(s)));
        }
        return e;
      }
      function n(t) {
        if ("string" == typeof t || "number" == typeof t) return t;
        if ("object" != typeof t) return "";
        if (Array.isArray(t)) return s.apply(null, t);
        if (
          t.toString !== Object.prototype.toString &&
          !t.toString.toString().includes("[native code]")
        )
          return t.toString();
        var n = "";
        for (var a in t) e.call(t, a) && t[a] && (n = r(n, a));
        return n;
      }
      function r(e, t) {
        return t ? (e ? e + " " + t : e + t) : e;
      }
      void 0 !== t && t.exports
        ? ((s.default = s), (t.exports = s))
        : "function" == typeof define && "object" == typeof define.amd && define.amd
          ? define("classnames", [], function () {
              return s;
            })
          : (window.classNames = s);
    })();
  }),
  rm = l(() => {
    (se(),
      sm(),
      (kp = [
        Ep.Items,
        Ep.Equipment,
        Ep.Xp,
        Ep.XpFactor,
        Ep.Blueprints,
        Ep.BlueprintsAny,
        Ep.Goodies,
        Ep.Berths,
        Ep.Slots,
        Ep.Tokens,
        Ep.CrewSkins,
        Ep.CrewBooks,
        Ep.Customizations,
        Ep.CreditsFactor,
        Ep.TankmenXp,
        Ep.TankmenXpFactor,
        Ep.FreeXpFactor,
        Ep.BattleToken,
        Ep.LootBox,
        Ep.PremiumUniversal,
        Ep.NaturalCover,
        Ep.BpCoin,
        Ep.BattlePassSelectToken,
        Ep.BattlaPassFinalAchievement,
        Ep.BattleBadge,
        Ep.BonusX5,
        Ep.CrewBonusX3,
        Ep.EpicSelectToken,
        Ep.Comp7TokenWeeklyReward,
        Ep.DeluxeGift,
        Ep.BattleBoosterGift,
        Ep.OptionalDevice,
        Ep.TmanToken,
        Ep.Pet,
      ]),
      (Ip = [Ep.Gold, Ep.Credits, Ep.Crystal, Ep.FreeXp]),
      (Ap = [Ep.BattlePassPoints, Ep.EquipCoin]),
      (jp = [Ep.PremiumPlus, Ep.Premium]),
      (Mp = (e) => {
        switch (e) {
          case Rp.S600x450:
            return "c_600x450";
          case Rp.S400x300:
            return "c_400x300";
          case Rp.S296x222:
            return "c_296x222";
          case Rp.S232x174:
            return "c_232x174";
          case Rp.Big:
            return "c_80x80";
          case Rp.Small:
            return "c_48x48";
          default:
            return e;
        }
      }),
      (Op = (e) =>
        kp.includes(e)
          ? Tp.MULTI
          : Ip.includes(e)
            ? Tp.CURRENCY
            : Ap.includes(e)
              ? Tp.NUMBER
              : jp.includes(e)
                ? Tp.PREMIUM_PLUS
                : Tp.STRING),
      (Dp = ["engravings", "backgrounds"]),
      (Bp = ["engraving", "background"]),
      ($p = (e, t, s) => {
        const n = Dp[e];
        if (n) {
          const r = R.images.gui.maps.icons.dogtags.$dyn(t).$dyn(n),
            a = r.$dyn(s);
          return !a && Bp[e] ? `${r.$dyn(Bp[e])}` : `${a}`;
        }
        return (
          console.error(
            "Unreachable branch: add dogTagType and icon folder for corresponding icon matching",
          ),
          ""
        );
      }),
      (Fp = (e, t = Rp.Small) => {
        const { name: s, type: n, value: r, icon: a, item: i, dogTagType: o } = e,
          l = t === Rp.S24x24 ? Rp.Small : t,
          c = Mp(l);
        switch (s) {
          case "basic":
          case "plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${n}_${r}`;
          case "premium":
          case "premium_plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${s}_${r}`;
          case "items":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${i}`;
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
            return $p(o, l, a);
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
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${s}`;
        }
      }),
      (Lp = (e, t) => ({ args: e, contentId: t })),
      (zp = [Rp.Small, Rp.Big]),
      (Up = (e, t) => {
        if (void 0 === t || !zp.includes(e)) return null;
        switch (t) {
          case Sp.BATTLE_BOOSTER:
          case Sp.BATTLE_BOOSTER_REPLACE:
            return Cp.BATTLE_BOOSTER;
        }
      }),
      (Vp = (e) => {
        if (void 0 === e) return null;
        switch (e) {
          case Sp.BATTLE_BOOSTER:
            return Np.BATTLE_BOOSTER;
          case Sp.BATTLE_BOOSTER_REPLACE:
            return Np.BATTLE_BOOSTER_REPLACE;
          case Sp.BUILT_IN_EQUIPMENT:
            return Np.BUILT_IN_EQUIPMENT;
          case Sp.EQUIPMENT_PLUS:
            return Np.EQUIPMENT_PLUS;
          case Sp.EQUIPMENT_TROPHY_BASIC:
            return Np.EQUIPMENT_TROPHY_BASIC;
          case Sp.EQUIPMENT_TROPHY_UPGRADED:
            return Np.EQUIPMENT_TROPHY_UPGRADED;
          case Sp.EQUIPMENT_MODERNIZED_UPGRADED_1:
            return Np.EQUIPMENT_MODERNIZED_UPGRADED_1;
          case Sp.EQUIPMENT_MODERNIZED_UPGRADED_2:
            return Np.EQUIPMENT_MODERNIZED_UPGRADED_2;
          case Sp.EQUIPMENT_MODERNIZED_UPGRADED_3:
            return Np.EQUIPMENT_MODERNIZED_UPGRADED_3;
          case Sp.PROGRESSION_STYLE_UPGRADED_1:
            return Np.PROGRESSION_STYLE_UPGRADED_1;
          case Sp.PROGRESSION_STYLE_UPGRADED_2:
            return Np.PROGRESSION_STYLE_UPGRADED_2;
          case Sp.PROGRESSION_STYLE_UPGRADED_3:
            return Np.PROGRESSION_STYLE_UPGRADED_3;
          case Sp.PROGRESSION_STYLE_UPGRADED_4:
            return Np.PROGRESSION_STYLE_UPGRADED_4;
          case Sp.PROGRESSION_STYLE_UPGRADED_5:
            return Np.PROGRESSION_STYLE_UPGRADED_5;
          case Sp.PROGRESSION_STYLE_UPGRADED_6:
            return Np.PROGRESSION_STYLE_UPGRADED_6;
          case Sp.ATTACHMENT_RARE:
            return Np.ATTACHMENT_RARE;
          case Sp.ATTACHMENT_EPIC:
            return Np.ATTACHMENT_EPIC;
          case Sp.ATTACHMENT_LEGENDARY:
            return Np.ATTACHMENT_LEGENDARY;
        }
      }),
      (qp = (e, s) => {
        const n = t.resolve("intl");
        if (void 0 === e) return null;
        switch (s) {
          case Tp.MULTI: {
            const t = Number(e);
            return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
          }
          case Tp.CURRENCY:
          case Tp.NUMBER:
            return n.formatNumber(n.numberFormats[0] || "integral", Number(e));
          case Tp.PREMIUM_PLUS: {
            const t = Number(e);
            return isNaN(t) ? e : null;
          }
          default:
            return e;
        }
      }));
  }),
  am = l(() => {
    Gp = {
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
  im = l(() => {
    (se(),
      (Hp = /* @__PURE__ */ u(nm(), 1)),
      cc(),
      sm(),
      rm(),
      am(),
      (Qp = Js()),
      (Wp = t.resolve("images")),
      (Yp = new Map([
        [Rp.S24x24, Rp.Small],
        [Rp.S48x48, Rp.Small],
      ])),
      (Xp = ({
        name: e,
        image: t,
        isPeriodic: s = !1,
        isFixedBoxSize: n = !0,
        size: r = Rp.Big,
        special: a,
        value: i,
        valueType: o,
        title: l,
        style: c,
        className: u,
        classNames: d,
        tooltipArgs: p,
        periodicIconTooltipArgs: m,
      }) => {
        const h = Yp.has(r) ? Yp.get(r) : r,
          f = Up(r, a),
          g = Vp(a),
          _ = qp(i, o),
          b = Il({
            contentId: p?.contentId ?? 0,
            args: p?.args,
            resId: p?.resId,
            decoratorId: p?.decoratorId,
          }),
          v = Al({ header: m?.header, body: m?.body }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Qp.jsxs)("div", {
          className: (0, Hp.default)(Gp.base, Gp[`base__${r}`], !n && Gp.base__dynamicBox, u),
          style: c,
          ...b,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsxs)(Qp.Fragment, {
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, Qp.jsxs)("div", {
                  className: (0, Hp.default)(
                    Gp.image,
                    n ? Gp.image__fixedBox : Gp[`image__${r}`],
                    d?.image,
                  ),
                  children: [
                    f &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)("div", {
                        className: (0, Hp.default)(Gp.highlight, d?.highlight),
                        style: {
                          backgroundImage: `url(${Wp.readOrEmpty(`quests.bonuses.${h}.${f}_highlight`)})`,
                        },
                      }),
                    t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)("div", {
                        className: (0, Hp.default)(Gp.icon, d?.rewardIcon),
                        style: { backgroundImage: `url(${t})` },
                      }),
                    g &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)("div", {
                        className: (0, Hp.default)(Gp.overlay, d?.overlay),
                        style: {
                          backgroundImage: `url(${Wp.readOrEmpty(`quests.bonuses.${h}.${g}_overlay`)})`,
                        },
                      }),
                  ],
                }),
                _ &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)("div", {
                    className: (0, Hp.default)(
                      Gp.info,
                      Gp[`info__${e}`],
                      o === Tp.MULTI && Gp.info__multi,
                      d?.info,
                    ),
                    children: _,
                  }),
                l &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)("div", {
                    className: Gp.title,
                    children: l,
                  }),
              ],
            }),
            s &&
              /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)("div", {
                className: (0, Hp.default)(Gp.timer, d?.periodicIcon),
                ...v,
              }),
          ],
        });
      }));
  });
var om,
  lm,
  cm,
  um,
  dm,
  pm,
  mm,
  hm,
  fm,
  gm = l(() => {
    (se(),
      Ed(),
      Qu(),
      od(),
      (Zp = Object.fromEntries(Object.entries(Gu).map(([e]) => [e, (e) => e]))));
  }),
  _m = l(() => {
    om = {
      base: "RewardsList_b956755b",
      base__vertical: "RewardsList_base__vertical_59db3c9f",
      reward: "RewardsList_reward_fc200613",
      reward__vertical: "RewardsList_reward__vertical_5f09c6e0",
      boxRewardClassName: "RewardsList_boxRewardClassName_882c908d",
    };
  }),
  bm = l(() => {
    (se(),
      (lm = /* @__PURE__ */ u(nm(), 1)),
      (cm = /* @__PURE__ */ u(Zs(), 1)),
      gm(),
      gd(),
      sm(),
      im(),
      _m(),
      (um = Js()),
      (dm = { [Rp.S24x24]: Rp.Small, [Rp.S48x48]: Rp.Small }),
      (pm = (0, cm.memo)(function ({
        data: e,
        isFixedBoxSize: s,
        size: n = Rp.Big,
        isVertical: r = !1,
        count: a,
        classMix: i,
        rewardItemClassMix: o,
        boxRewardTooltip: l,
        boxRewardValue: c,
        boxRewardClassName: u,
        boxRewardClassNames: d,
      }) {
        const p = t.resolve("strings"),
          m = t.resolve("images"),
          h =
            "number" == typeof a && a < e.length
              ? `${m.readOrEmpty(`quests.bonuses.${dm[n] ?? n}.default`)}`
              : void 0,
          f =
            c ||
            (function (e, t = {}) {
              const s = $u(e, hd);
              return String(id(s, Zp, t));
            })(dd(p.readOrEmpty("tooltips.quests.awards.additional.bottom")), {
              count: e.length - (a || 0),
            }); /* @__PURE__ */ /* @__PURE__ */
        return (0, um.jsx)("div", {
          className: (0, lm.default)(om.base, r && om.base__vertical, i),
          children:
            void 0 !== h
              ? /* @__PURE__ */ /* @__PURE__ */ (0, um.jsxs)(um.Fragment, {
                  children: [
                    e
                      .slice(0, a)
                      .map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, um.jsx)(
                          "div",
                          {
                            className: (0, lm.default)(om.reward, r && om.reward__vertical, o),
                            children: /* @__PURE__ */ /* @__PURE__ */ (0, um.jsx)(Xp, {
                              size: n,
                              isFixedBoxSize: s,
                              ...e,
                            }),
                          },
                          t,
                        ),
                      ),
                    /* @__PURE__ */ /* @__PURE__ */ (0, um.jsx)("div", {
                      className: (0, lm.default)(om.reward, r && om.reward__vertical, o),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, um.jsx)(Xp, {
                        name: "more",
                        isFixedBoxSize: s,
                        image: h,
                        size: n,
                        value: f,
                        tooltipArgs: l,
                        className: (0, lm.default)(om.boxRewardClassName, u),
                        classNames: d,
                      }),
                    }),
                  ],
                })
              : e.map((e, t) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, um.jsx)(
                    "div",
                    {
                      className: (0, lm.default)(om.reward, r && om.reward__vertical, o),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, um.jsx)(Xp, {
                        size: n,
                        isFixedBoxSize: s,
                        ...e,
                      }),
                    },
                    t,
                  ),
                ),
        });
      })));
  }),
  vm = l(() => {
    (im(), bm());
  });
function wm({
  bonuses: e,
  size: t,
  resId: s,
  boxRewardTooltipArgs: n,
  maxRewardsCount: r,
  questId: a,
  ...i
}) {
  const o = (0, mm.useMemo)(() => {
      return (
        (n = e),
        (r = (e) => ({
          size: t,
          name: e.name,
          image: Fp(e, t),
          value: e.value,
          valueType: Op(e.name),
          special: "overlayType" in e && fm(e.overlayType) ? e.overlayType : void 0,
          tooltipArgs: {
            ...Lp(
              { tooltipId: a ? `${a}:${e.tooltipId}` : e.tooltipId, name: e.name },
              Number(e.tooltipContentId) ||
                R.views.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                  "resId",
                ),
            ),
            resId: s,
          },
        })),
        Array.isArray(n) ? n.map(r) : n.map((e, t, s) => r(e?.value, t, s))
      );
      var n, r;
    }, [e, t, s, a]),
    l = void 0 === r ? e.length : r <= 1 ? 1 : e.length <= r ? r : r - 1,
    c = (0, mm.useMemo)(
      () =>
        n || {
          contentId: R.views.lobby.tooltips.AdditionalRewardsTooltip("resId"),
          args: { showFromIndex: l },
          resId: s,
        },
      [l, s, n],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, hm.jsx)(pm, { ...i, data: o, count: l, boxRewardTooltip: c, size: t });
}
var xm,
  ym,
  Pm,
  Em,
  Rm,
  Tm,
  Sm,
  Cm,
  Nm,
  km,
  Im = l(() => {
    ((mm = /* @__PURE__ */ u(Zs())),
      vm(),
      sm(),
      rm(),
      qs(),
      (hm = Js()),
      (fm = (e) =>
        !("string" != typeof e || !Object.values(Sp).includes(e)) ||
        (console.warn(`Invalid overlayType value: ${e}`), !1)));
  }),
  Am = l(() => {
    xm = {
      glowContainer: "AnimatedRewards_glowContainer_82630782",
      base: "AnimatedRewards_c981a355",
      rewardsWrapper: "AnimatedRewards_rewardsWrapper_11b576b3",
      glow: "AnimatedRewards_glow_3a2cd010",
      glowImage: "AnimatedRewards_glowImage_4ecce597",
    };
  }),
  jm = l(() => {
    (ol(),
      (ym = /* @__PURE__ */ u(Zs())),
      cn(),
      qs(),
      Im(),
      Am(),
      (Pm = Js()),
      (Em = ie.cubicBezier(0.33, 0, 0.67, 1)),
      (Rm = ie.cubicBezier(0.23, 0, 0.57, 1)),
      (Tm = (0, ym.forwardRef)(function (
        {
          animationRef: e,
          immediateAnimation: t,
          maxRewardsCount: s,
          bonuses: n,
          boxRewardTooltipArgs: r,
          className: a,
          classNames: i,
          ...o
        },
        l,
      ) {
        const c = ro(),
          [u] = Oo(() => ({
            ref: e,
            from: { opacity: 0, scale: 0.6 },
            to: async (e) => {
              (await e({ opacity: 1, scale: 0.8, config: { duration: 330, easing: Em } }),
                c.start(),
                await e({ opacity: 0, scale: 1, config: { duration: 330, easing: Em } }));
            },
          })),
          [d] = Oo(() => ({
            ref: c,
            immediate: t,
            from: { opacity: 1 },
            to: { opacity: 0.4, config: { duration: 330, easing: Rm } },
          }));
        return (
          (0, ym.useEffect)(() => {
            t && (e?.pause(), e?.start({ immediate: !0, to: { opacity: 0, scale: 1 } }), c.start());
          }, [t]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsxs)("div", {
            ref: l,
            className: ae(xm.base, a),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsx)(el.div, {
                style: d,
                className: ae(xm.rewardsWrapper, i?.rewardsWrapper),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsx)(wm, {
                  ...o,
                  maxRewardsCount: s,
                  bonuses: n,
                  boxRewardTooltipArgs: r,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsx)("div", {
                className: ae(xm.glowContainer, i?.glowContainer),
                children: hs(s ? Math.min(s, n.length) : n.length, (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsx)(
                    el.div,
                    {
                      style: u,
                      className: xm.glow,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Pm.jsx)(
                        rn,
                        { path: "post_battle.progression.reward_glow", className: xm.glowImage },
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
function Mm({
  completed: e,
  rewardsGlowRef: t,
  bonuses: s,
  maxRewardsCount: n,
  rewardsTooltipResId: r,
  boxRewardTooltipContentId: a,
  immediateAnimation: i,
  questId: o,
  level: l,
  chapter: c,
  rewardType: u,
  className: d,
  rewardItemClassName: p,
}) {
  const m = (0, Sm.useMemo)(
      () =>
        (function ({ limit: e, rewardsTooltipResId: t, boxRewardTooltipContentId: s, ...n }) {
          return {
            contentId: s ?? Nm.read((e) => e.lobby.tooltips.AdditionalRewardsTooltip("resId")),
            args: { showFromIndex: e - 1, ...n },
            resId: t,
          };
        })({
          limit: n,
          rewardsTooltipResId: r,
          boxRewardTooltipContentId: a,
          rewardType: u,
          level: l ? l - 1 : void 0,
          chapter: c,
          questId: o,
        }),
      [n, r, a, u, l, c, o],
    ),
    h = {
      bonuses: s,
      questId: o,
      maxRewardsCount: n,
      size: Rp.Small,
      resId: r,
      boxRewardTooltipArgs: m,
      rewardItemClassMix: p,
    };
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Cm.jsx)(Tm, {
        ...h,
        animationRef: t,
        immediateAnimation: i,
        className: d,
        classNames: { glowContainer: d },
      })
    : /* @__PURE__ */ /* @__PURE__ */ (0, Cm.jsx)(wm, { ...h, classMix: d });
}
var Om,
  Dm,
  Bm,
  $m,
  Fm,
  Lm,
  zm,
  Um,
  Vm,
  qm,
  Gm,
  Hm,
  Qm = l(() => {
    (se(),
      (Sm = /* @__PURE__ */ u(Zs())),
      sm(),
      Im(),
      jm(),
      (Cm = Js()),
      (Nm = t.resolve("views")),
      (km = { free: "free", paid: "paid", combined: "both" }));
  }),
  Wm = l(() => {
    Om = { base: "CompletedMark_fc4eee08", glow: "CompletedMark_glow_33775180" };
  }),
  Ym = l(() => {
    (ol(),
      (Dm = /* @__PURE__ */ u(Zs())),
      (Bm = Ks()),
      cn(),
      ec(),
      qs(),
      Wm(),
      ($m = Js()),
      (Fm = ie.cubicBezier(1, 0, 0.95, 1)),
      (Lm = ie.cubicBezier(0.45, 0, 0.52, 1)),
      (zm = (0, Dm.forwardRef)(function (
        {
          target: e,
          animationRef: t,
          className: s,
          path: n,
          width: r,
          height: a,
          glow: i,
          springProps: o,
          style: l,
          classNames: c,
          onGlowRest: u,
          ...d
        },
        p,
      ) {
        const m = (0, Dm.useRef)(o),
          h = Vl(),
          f = (0, Bm.useAdaptive)(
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
          [g, _] = Oo(() => ({ from: { opacity: 0 } })),
          [b] = Oo(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: Fm },
                immediate: m.current?.immediate,
                onStart: () => {
                  !0 !== m.current?.immediate &&
                    h.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: Fm },
                immediate: m.current?.immediate,
              },
            ],
            onRest: () => {
              _.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Lm } },
                  { opacity: 0, config: { duration: 160, easing: Lm } },
                ],
                onRest: u,
              });
            },
            ...m,
          }));
        return (
          (0, Dm.useEffect)(() => {
            m.current = o;
          }, [o]),
          /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsxs)("div", {
            className: ae(Om.base, s),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsx)(el.div, {
                style: g,
                className: ae(Om.glow, c?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsx)(rn, {
                  width: i?.width ?? f.glow.width,
                  height: i?.height ?? f.glow.height,
                  path: i?.path ?? f.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsx)(el.div, {
                ...d,
                style: { ...b, ...l },
                ref: p,
                className: c?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsx)(rn, {
                  width: r ?? f.icon.width,
                  height: a ?? f.icon.height,
                  path: n ?? f.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (0, Dm.forwardRef)(function ({ path: e, width: t, height: s, ...n }, r) {
        const a = (0, Bm.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, $m.jsx)(rn, {
          ...n,
          ref: r,
          width: t ?? a.size,
          height: s ?? a.size,
          path: e ?? a.path,
        });
      }));
  });
function Xm({
  baseValue: e,
  newValue: t,
  animationType: s = Vm.simple,
  deltaVisible: n = !1,
  preViewDeltaVisible: r = !1,
  animationConfig: a,
}) {
  return {
    from: { width: e },
    to: { width: t },
    config: a ?? {
      duration: (s === Vm.simple && n) || (!n && r) ? 0 : 600,
      easing: ea.easeInOutCubic,
    },
  };
}
var Zm,
  Km,
  Jm = l(() => {
    (ol(),
      (Um = { duration: 600, easing: ea.easeInOutCubic }),
      (Vm = { simple: "simple", grow: "grow", growFreeze: "growFreeze" }),
      (qm = { medium: "medium", large: "large" }),
      (Gm = { disabled: "disabled", doneInactive: "doneInactive", doneStatic: "doneStatic" }),
      (Hm = { growing: "growing", shrinking: "shrinking", done: "done" }));
  });
function eh() {
  const e = (0, Zm.useContext)(Km);
  if (!e) throw new Error("ProgressBar must be used within a ProgressBar");
  return e;
}
var th,
  sh = l(() => {
    ((Zm = /* @__PURE__ */ u(Zs())), (Km = (0, Zm.createContext)(void 0)));
  });
function nh(e) {
  const { activeComponents: t } = eh();
  (0, th.useEffect)(
    () => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    [t, e],
  );
}
var rh,
  ah,
  ih,
  oh,
  lh = l(() => {
    ((th = /* @__PURE__ */ u(Zs())), sh());
  }),
  ch = l(() => {
    rh = {
      base: "BackgroundPattern_8df99ec8",
      backgroundPattern: "BackgroundPattern_backgroundPattern_d9136c40",
      backgroundPattern__medium: "BackgroundPattern_backgroundPattern__medium_84d64a88",
      backgroundPattern__large: "BackgroundPattern_backgroundPattern__large_3e5537fc",
    };
  });
function uh(e, t) {
  return t === Gm.disabled
    ? `ui.progressbar.bg_pattern_base_disabled_${e}`
    : `ui.progressbar.bg_pattern_base_${e}`;
}
var dh = l(() => {
  ((ah = /* @__PURE__ */ u(Zs())),
    cn(),
    qs(),
    Jm(),
    sh(),
    lh(),
    ch(),
    (ih = Js()),
    (oh = (0, ah.memo)(function ({ className: e, backgroundPattern: t }) {
      const s = eh();
      return (
        nh("backgroundPattern"),
        /* @__PURE__ */ /* @__PURE__ */ (0, ih.jsx)("div", {
          className: rh.base,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, ih.jsx)(rn, {
            className: ae(
              e,
              rh.backgroundPattern,
              0 === s.percentage
                ? rh.backgroundPattern__noProgress
                : rh[`backgroundPattern__${s.size}`],
            ),
            repeat: "repeat",
            position: "left top",
            path: t ?? uh(s.size, s.status),
          }),
        })
      );
    })));
});
function ph(e, t) {
  const s = eh(),
    n = Vl();
  return Rn((r) => {
    if (r)
      switch (s.animationType) {
        case "simple":
          s.progressCompleted
            ? n.play("increaseDeltaMax", { target: t })
            : n.play("progressSimple", { target: t });
          break;
        case "grow":
          !(function (r) {
            if ("growing" === r) return n.play("progressSimple", { target: t });
            if ("shrinking" === r) {
              if (s.progressCompleted) return n.play("increaseDeltaMax", { target: t });
              if (e > 0) return n.play("increaseDelta", { target: t });
              if (e < 0) n.play("decreaseDelta", { target: t });
            }
          })(r);
          break;
        case "growFreeze":
          !(function (s) {
            e > 0 && "shrinking" === s
              ? n.play("increaseDeltaMax", { target: t })
              : n.play("progressSimple", { target: t });
          })(r);
          break;
        default:
          n.play("progressSimple", { target: t });
      }
  });
}
var mh,
  hh = l(() => {
    (Pu(), ec(), sh());
  });
function fh(e = 0) {
  const t = eh(),
    s = t.soundTarget ?? mh,
    n = Vl(),
    r = ph(e, s),
    a = Rn(() => {
      t.status !== Gm.doneInactive && t.progressCompleted
        ? n.play("increaseDeltaMax", { target: s })
        : n.play("progressSimple", { target: s });
    });
  return Rn(({ step: e } = {}) => {
    if (!t.silent)
      return t.activeComponents.has("delta") ? r(e) : t.activeComponents.has("fill") ? a() : void 0;
  });
}
var gh,
  _h,
  bh,
  vh,
  wh,
  xh,
  yh,
  Ph,
  Eh,
  Rh,
  Th,
  Sh,
  Ch,
  Nh,
  kh,
  Ih,
  Ah,
  jh,
  Mh,
  Oh = l(() => {
    (Pu(), ec(), Jm(), hh(), sh(), (mh = "progress-bar"));
  }),
  Dh = l(() => {
    gh = {
      delta: "Delta_eb295acb",
      delta__increase: "Delta_delta__increase_e6e76b0b",
      outside: "Delta_outside_b28c01e5",
      outside__increase: "Delta_outside__increase_91391b24",
      inside: "Delta_inside_b1b3a5c5",
      inside__increase: "Delta_inside__increase_fcd871c4",
    };
  }),
  Bh = l(() => {
    (ol(),
      (_h = /* @__PURE__ */ u(Zs())),
      Pu(),
      qs(),
      Jm(),
      sh(),
      lh(),
      Oh(),
      Dh(),
      (bh = Js()),
      (vh = (0, _h.memo)(function ({
        from: e,
        growAnimationConfig: t,
        shrinkAnimationConfig: s,
        classNames: n,
        className: r,
        steps: a,
        onState: i,
        ref: o,
        ...l
      }) {
        const c = (0, _h.useRef)(null),
          u = eh(),
          [d, p] = Oo(() => ({ width: 0 })),
          [m, h] = Oo(() => ({ width: 0 })),
          [f, g] = Oo(() => ({ left: 0, width: 0 })),
          [_, ...b] = a,
          [v, w] = (0, _h.useState)(b),
          [x, y] = (0, _h.useState)(_ ?? "done"),
          P = (u.value - e) / u.maxValue,
          E = fh(P);
        (nh("delta"),
          (0, _h.useEffect)(() => {
            if (0 === P) return;
            const [e, ...t] = a;
            (y(e ?? "done"), w(t));
          }, [p, h, a, P]));
        const R = Rn(i ?? Mt);
        (0, _h.useEffect)(() => R(x), [x, R]);
        const T = Rn(() => {
          const [e, ...t] = v;
          void 0 !== e ? (y(e), w(t)) : y("done");
        });
        return (
          (0, _h.useEffect)(() => {
            const e = c.current;
            if (!e || 0 === P)
              return (h.set({ width: 0 }), p.set({ width: 0 }), y("done"), void w([]));
            const n = 100 * Math.max(0, u.percentage - Math.max(0, P)),
              r = 100 * Math.abs(P);
            return (
              e.classList.toggle(gh.delta__increase, P > 0),
              "growing" === x
                ? (g.set({ left: n, width: r }),
                  h.set({ width: 100 }),
                  void p.start({
                    from: { width: 0 },
                    to: { width: 100 },
                    config: t ?? Um,
                    onRest: T,
                    onStart: () => E({ step: x }),
                  }))
                : "shrinking" === x
                  ? (g.set({ left: n, width: r }),
                    p.set({ width: 100 }),
                    void h.start({
                      from: { width: 100 },
                      to: { width: 0 },
                      config: s ?? Um,
                      onRest: T,
                      onStart: () => E({ step: x }),
                    }))
                  : void 0
            );
          }, [g, u.percentage, P, t, p, T, h, E, s, x]),
          /* @__PURE__ */ /* @__PURE__ */ (0, bh.jsxs)(el.div, {
            ...l,
            ref: mn([o ?? null, c]),
            className: ae(r, gh.delta),
            style: { left: f.left.to((e) => `${e}%`), width: f.width.to((e) => `${e}%`) },
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, bh.jsxs)(el.div, {
                ...l,
                style: { width: m.width.to((e) => `${e}%`) },
                className: ae(n?.outside, gh.outside, P > 0 && gh.outside__increase),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, bh.jsx)(el.div, {
                    style: { width: d.width.to((e) => `${e}%`) },
                    className: ae(n?.inside, gh.inside, P > 0 && gh.inside__increase),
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
  $h = l(() => {
    wh = {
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
  Fh = l(() => {
    (ol(),
      (xh = /* @__PURE__ */ u(Zs())),
      Pu(),
      cn(),
      qs(),
      Jm(),
      sh(),
      $h(),
      (yh = Js()),
      (Ph = el(rn)),
      (Eh = (0, xh.memo)(function ({ animationConfig: e, classNames: t }) {
        const s = eh(),
          { activeComponents: n } = eh(),
          r = 100 * s.percentage,
          a = 100 * (s.previous?.percentage ?? 0),
          i = void 0 === s.previous ? r : a,
          o = s.status === Gm.doneStatic,
          l = ml(),
          [c, u] = Oo(() => ({ width: i }));
        return (
          (0, xh.useEffect)(() => {
            l.run(() =>
              u.start(
                Xm({
                  baseValue: i,
                  newValue: r,
                  animationType: s.animationType,
                  deltaVisible: n.has("delta"),
                  preViewDeltaVisible: n.has("previewDelta"),
                  animationConfig: e,
                }),
              ),
            );
          }, [r, u, i, s.animationType, e, n, l]),
          /* @__PURE__ */ /* @__PURE__ */ (0, yh.jsxs)(yh.Fragment, {
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, yh.jsx)(Ph, {
                path: `ui.progressbar.bg_pattern_base_done_${s.size}`,
                className: ae(
                  t?.done,
                  wh.done,
                  !s.progressCompleted && wh.done__hidden,
                  s.progressCompleted && (o ? wh.done__doneStatic : wh.done__visible),
                ),
                repeat: "repeat",
                position: "left top",
                style: { width: c.width.to((e) => `${e}%`) },
              }),
              !o &&
                /* @__PURE__ */ /* @__PURE__ */ (0, yh.jsx)(Ph, {
                  path: `ui.progressbar.bg_pattern_base_done_complete_${s.size}`,
                  className: ae(
                    t?.doneComplete,
                    wh.complete,
                    s.progressCompleted && wh.complete__visible,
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
  Lh = l(() => {
    (ol(),
      (Rh = /* @__PURE__ */ u(Zs())),
      Pu(),
      cn(),
      qs(),
      Jm(),
      sh(),
      $h(),
      (Th = Js()),
      (Sh = el(rn)),
      (Ch = (0, Rh.memo)(function ({ filledPattern: e, animationConfig: t, className: s }) {
        const n = eh(),
          { activeComponents: r } = eh(),
          a = ml(),
          i = 100 * n.percentage,
          o = 100 * (n.previous?.percentage ?? 0),
          l = void 0 === n.previous ? i : o,
          [c, u] = Oo(() => ({ width: l }));
        return (
          (0, Rh.useEffect)(() => {
            a.run(() =>
              u.start(
                Xm({
                  baseValue: l,
                  newValue: i,
                  animationType: n.animationType,
                  deltaVisible: r.has("delta"),
                  preViewDeltaVisible: r.has("previewDelta"),
                  animationConfig: t,
                }),
              ),
            );
          }, [u, l, n.animationType, r, i, t, a]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Th.jsx)(Sh, {
            path: e || `ui.progressbar.bg_pattern_base_filled_${n.size}`,
            className: ae(
              s,
              wh.filled,
              n.status && wh[`filled__${n.status}`],
              n.progressCompleted && wh.filled__hidden,
            ),
            repeat: "repeat",
            position: "left top",
            style: { width: c.width.to((e) => `${e}%`) },
          })
        );
      })));
  }),
  zh = l(() => {
    (ol(),
      (Nh = /* @__PURE__ */ u(Zs())),
      Pu(),
      qs(),
      Jm(),
      sh(),
      lh(),
      Oh(),
      Fh(),
      Lh(),
      $h(),
      (kh = Js()),
      (Ih = (0, Nh.memo)(function ({
        filledPattern: e,
        classNames: t,
        className: s,
        animationConfig: n,
        ...r
      }) {
        const a = eh(),
          i = fh(),
          o = ml(),
          { activeComponents: l } = eh(),
          c = 100 * a.percentage,
          u = 100 * (a.previous?.percentage ?? 0),
          d = void 0 === a.previous ? c : u;
        (nh("fill"),
          (0, Nh.useEffect)(() => {
            "growFreeze" === a.animationType &&
              a.progressCompleted &&
              !a.activeComponents.has("delta") &&
              i();
          }, [a.activeComponents, a.animationType, a.progressCompleted, i]));
        const [p, m] = Oo(() => ({ width: d }));
        return (
          (0, Nh.useEffect)(() => {
            o.run(() =>
              m.start({
                ...Xm({
                  baseValue: d,
                  newValue: c,
                  animationType: a.animationType,
                  deltaVisible: l.has("delta"),
                  preViewDeltaVisible: l.has("previewDelta"),
                  animationConfig: n,
                }),
                onStart: () => i(),
              }),
            );
          }, [n, m, d, a.animationType, l, c, i, o]),
          /* @__PURE__ */ /* @__PURE__ */ (0, kh.jsxs)("div", {
            className: ae(wh.base, s),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, kh.jsx)(el.div, {
                className: t?.fill,
                style: { width: p.width.to((e) => `${e}%`) },
              }),
              r.children ??
                /* @__PURE__ */ /* @__PURE__ */ (0, kh.jsxs)(kh.Fragment, {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, kh.jsx)(Ch, {
                      filledPattern: e,
                      className: t?.filledPattern,
                      animationConfig: n,
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, kh.jsx)(Eh, {
                      classNames: t,
                      animationConfig: n,
                    }),
                  ],
                }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, kh.jsx)(el.div, {
                className: ae(
                  t?.edge,
                  wh.edge,
                  0 === a.percentage && wh.edge__noProgress,
                  !l.has("previewDelta") && !a.progressCompleted && wh.edge__visible,
                  a.status && wh[`edge__${a.status}`],
                ),
                style: { left: p.width.to((e) => `${e}%`) },
              }),
            ],
          })
        );
      })),
      (Ih.Filled = Ch),
      (Ih.Done = Eh));
  }),
  Uh = l(() => {
    Ah = { above: "above", below: "below" };
  }),
  Vh = l(() => {
    jh = {
      base: "Indicators_f2e99d31",
      step: "Indicators_step_a78300f3",
      step__above: "Indicators_step__above_a95c746e",
      indicator: "Indicators_indicator_8484a8c7",
      label: "Indicators_label_f8c7ff1e",
    };
  });
function qh({ position: e, value: t, children: s, className: n, classNames: r }) {
  const a = eh(); /* @__PURE__ */ /* @__PURE__ */
  return (0, Mh.jsxs)("div", {
    className: ae(jh.step, jh[`step__${e}`], n),
    style: { left: (t / a.maxValue) * 100 + "%" },
    children: [
      e === Ah.below &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Mh.jsx)("div", {
          className: ae(jh.indicator, r?.indicator),
        }),
      void 0 !== s &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Mh.jsx)("div", {
          className: ae(jh.label, r?.label),
          children: s,
        }),
      e === Ah.above &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Mh.jsx)("div", {
          className: ae(jh.indicator, r?.indicator),
        }),
    ],
  });
}
var Gh,
  Hh,
  Qh,
  Wh,
  Yh,
  Xh = l(() => {
    (qs(), sh(), Uh(), Vh(), (Mh = Js()));
  }),
  Zh = l(() => {
    (Nc(),
      qs(),
      sh(),
      lh(),
      Uh(),
      Xh(),
      Vh(),
      (Gh = Js()),
      (Hh = hc("Indicators", jh.base)),
      (Qh = function (e) {
        const t = eh();
        return (
          nh("stepIndicators"),
          /* @__PURE__ */ /* @__PURE__ */ (0, Gh.jsx)(Hh, {
            children: hs(e.count, (s) => {
              const n = (s / (e.count - 1)) * 100,
                r = t.value >= n && 0 !== t.value; /* @__PURE__ */ /* @__PURE__ */
              return (0, Gh.jsx)(
                qh,
                {
                  position: e.position,
                  value: n,
                  className: ae(e.classNames?.step, r && e.classNames?.completed),
                  classNames: e.classNames?.stepClassNames,
                  children: e.children ? e.children(s, n, r) : void 0,
                },
                s,
              );
            }),
          })
        );
      }),
      (Qh.Step = qh),
      (Qh.positions = Ah));
  }),
  Kh = l(() => {
    Wh = {
      base: "PreviewDelta_86b01c3e",
      negative: "PreviewDelta_negative_1c375892",
      positive: "PreviewDelta_positive_be83fc48",
      negative__visible: "PreviewDelta_negative__visible_19dda1c5",
      positive__visible: "PreviewDelta_positive__visible_19dda1c5",
    };
  });
function Jh({ value: e, classNames: t, ref: s, ...n }) {
  const r = eh();
  nh("previewDelta");
  const a = e - r.value,
    i = a < 0 ? "negative" : a > 0 ? "positive" : "neutral";
  if ("neutral" === i) return null;
  const o = Math.abs(a) / r.maxValue,
    l = a < 0 ? o : 0,
    c = 100 * (r.percentage - l),
    u = 100 * o; /* @__PURE__ */ /* @__PURE__ */
  return (0, Yh.jsxs)("div", {
    ...n,
    "data-name": "PreviewDelta",
    ref: s,
    className: ae(Wh.base, n.className),
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, Yh.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...n.style },
        className: ae(t?.negative, Wh.negative, "negative" === i && Wh.negative__visible),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, Yh.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...n.style },
        className: ae(t?.positive, Wh.positive, "positive" === i && Wh.positive__visible),
      }),
    ],
  });
}
var ef,
  tf,
  sf = l(() => {
    (qs(), sh(), lh(), Kh(), (Yh = Js()));
  });
function nf(e) {
  const [t, s] = (0, ef.useState)(Math.min(e.value, e.maxValue)),
    [n, r] = (0, ef.useState)(e.maxValue),
    a = fn(t),
    i = fn(n),
    o = (0, ef.useRef)(/* @__PURE__ */ new Set()),
    l = Rn((t) => s(Math.min(t, e.maxValue))),
    c = Rn((e) => o.current.has(e));
  ((0, ef.useLayoutEffect)(() => {
    l(e.value);
  }, [e.value, l]),
    (0, ef.useLayoutEffect)(() => {
      r(e.maxValue);
    }, [e.maxValue]));
  const u = Rn((t) => e.onValueChange?.(t));
  (0, ef.useEffect)(() => {
    u(t);
  }, [u, t]);
  const d = Rn((t) => e.onMaxValueChange?.(t));
  (0, ef.useEffect)(() => {
    d(n);
  }, [d, n]);
  const p = (0, ef.useMemo)(() => {
    if (void 0 !== a && void 0 !== i) return { value: a, maxValue: i, percentage: a / i };
  }, [a, i]);
  ps(n > 0, "ProgressBar: maxValue must be greater than 0");
  const m = (0, ef.useMemo)(() => {
      const s = t / n === 1 && e.status !== Gm.doneInactive;
      return e.animationType === Vm.growFreeze ? s && e.maxValueAchieved : s;
    }, [n, e.animationType, e.maxValueAchieved, e.status, t]),
    h = (0, ef.useMemo)(
      () => ({
        value: t,
        maxValue: n,
        setValue: l,
        setMaxValue: r,
        animationType: e.animationType ?? Vm.simple,
        size: e.size,
        status: e.status,
        previous: p,
        activeComponents: o.current,
        progressCompleted: m,
        hasComponent: c,
        soundTarget: e.soundTarget,
        silent: e.silent ?? !1,
        freezeUnlocked: e.maxValueAchieved ?? !1,
        percentage: t / n,
      }),
      [
        t,
        n,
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
  return (0, tf.jsx)(Km.Provider, { value: h, children: e.children });
}
var rf,
  af,
  of,
  lf,
  cf,
  uf,
  df,
  pf,
  mf,
  hf,
  ff,
  gf,
  _f,
  bf,
  vf,
  wf,
  xf,
  yf,
  Pf,
  Ef = l(() => {
    ((ef = /* @__PURE__ */ u(Zs())), Pu(), qs(), Jm(), sh(), (tf = Js()));
  }),
  Rf = l(() => {
    rf = {
      background: "ProgressBar_background_b4143753",
      base: "ProgressBar_27c2305c",
      base__medium: "ProgressBar_base__medium_97d40af9",
      base__large: "ProgressBar_base__large_56a06125",
      base__disabled: "ProgressBar_base__disabled_c8466b10",
      base__done: "ProgressBar_base__done_dcd0e31a",
      border: "ProgressBar_border_cc9e47f4",
    };
  }),
  Tf = l(() => {
    (Nc(),
      qs(),
      Jm(),
      dh(),
      Bh(),
      zh(),
      Zh(),
      sf(),
      Ef(),
      Rf(),
      (af = Js()),
      (of = hc("ProgressBar", rf.base, {
        variants: { size: { medium: rf.base__medium, large: rf.base__large } },
      })),
      (lf = function ({
        size: e = qm.medium,
        backgroundPattern: t,
        status: s,
        className: n,
        classNames: r,
        ...a
      }) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, af.jsx)(nf, {
          size: e,
          status: s,
          ...a,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, af.jsxs)(of, {
            size: e,
            className: ae(n, a.value === a.maxValue && s !== Gm.doneInactive && rf.base__done),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, af.jsx)("div", {
                className: ae(rf.border, rf[`border__${e}`], r?.border),
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, af.jsx)("div", { className: ae(rf.background, r?.background) }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, af.jsx)(oh, {
                backgroundPattern: t,
                className: r?.backgroundPattern,
              }),
              a.children,
            ],
          }),
        });
      }),
      (lf.Fill = Ih),
      (lf.Delta = vh),
      (lf.PreviewDelta = Jh),
      (lf.NumberIndicators = Qh),
      (lf.sizes = qm),
      (lf.statuses = Gm),
      (lf.animations = Vm));
  }),
  Sf = l(() => {
    cf = { wrapper: "ProgressBar_wrapper_a944db13", base: "ProgressBar_3bfd178a" };
  }),
  Cf = l(() => {
    (ol(),
      (uf = /* @__PURE__ */ u(Zs())),
      Tf(),
      Jm(),
      Sf(),
      (df = Js()),
      (pf = [Hm.growing, Hm.shrinking]),
      (mf = (0, uf.memo)(function ({ progressBar: e, fill: t, delta: s, wrapperSpringProps: n }) {
        const r = Oo({ from: { opacity: 1 }, ...n }); /* @__PURE__ */ /* @__PURE__ */
        return (0, df.jsx)(lf, {
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, df.jsxs)(el.div, {
            className: cf.wrapper,
            style: r,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, df.jsx)(lf.Fill, { ...t }),
              void 0 !== s &&
                /* @__PURE__ */ /* @__PURE__ */ (0, df.jsx)(lf.Delta, {
                  ...s,
                  steps: s?.steps ?? pf,
                }),
            ],
          }),
        });
      })));
  }),
  Nf = l(() => {
    hf = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
    };
  }),
  kf = l(() => {
    ((ff = /* @__PURE__ */ u(Zs())),
      Nc(),
      qs(),
      Ad(),
      Nf(),
      (gf = Js()),
      (_f = hc("ProgressStatsLabel", hf.label)),
      (bf = (0, ff.forwardRef)(({ className: e, text: t, transitionProps: s, ...n }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, gf.jsx)("div", {
          ...n,
          className: ae(hf.label, e),
          ref: r,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, gf.jsx)(Sd, {
            value: t,
            transition: s,
            children: Ot,
          }),
        }),
      )));
  }),
  If = l(() => {
    ((vf = /* @__PURE__ */ u(Zs())),
      Ed(),
      ec(),
      qs(),
      Ad(),
      Nf(),
      (wf = Js()),
      (xf = (0, vf.forwardRef)(({ value: e, className: t, total: s, ...n }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, wf.jsx)("div", {
          ...n,
          ref: r,
          className: ae(hf.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, wf.jsx)(_d, {
            path: s ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      (yf = (0, vf.forwardRef)(
        ({ value: e, className: t, total: s, transition: n, target: r, ...a }, i) => {
          const o = Vl(),
            l = (0, vf.useMemo)(
              () => ({
                value: e,
                textPath: s
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, s],
            ),
            c = (0, vf.useRef)(n);
          return (
            (0, vf.useEffect)(() => {
              c.current = n;
            }, [n]),
            /* @__PURE__ */ /* @__PURE__ */ (0, wf.jsx)("div", {
              ...a,
              ref: i,
              className: ae(hf.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, wf.jsx)(Sd, {
                value: l,
                transition: {
                  ...n,
                  enter: {
                    ...n.enter,
                    onRest: (...e) => {
                      (!0 !== c.current.immediate &&
                        o.play("numbersShown", { target: r ?? "mission-progress:received-value" }),
                        "function" == typeof n?.enter?.onRest && n.enter.onRest(...e));
                    },
                  },
                },
                children: (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, wf.jsx)(_d, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  Af = l(() => {
    (Nc(),
      kf(),
      If(),
      ((Pf = hc("ProgressStats")).Label = _f),
      (Pf.ReceivedValue = xf),
      (Pf.AnimatedReceivedValue = yf),
      (Pf.AnimatedLabel = bf));
  });
var jf,
  Mf,
  Of = l(() => {});
var Df,
  Bf,
  $f,
  Ff,
  Lf,
  zf,
  Uf,
  Vf = l(() => {
    ((jf = /* @__PURE__ */ u(Zs(), 1)), qs(), (Mf = (0, jf.createContext)(void 0)));
  }),
  qf = l(() => {
    Df = {
      unpaidRewards: "Stage_unpaidRewards_e2e037a2",
      base: "Stage_71984661",
      progress: "Stage_progress_c5675d64",
      progressStats: "Stage_progressStats_f3ded1ed",
      label: "Stage_label_56ecd03c",
      completedMark: "Stage_completedMark_7ff4d47",
      completedMarkIcon: "Stage_completedMarkIcon_8c8e3dd0",
      currency: "Stage_currency_7f0db2dc",
      progressBar: "Stage_progressBar_7044093c",
      numberStats: "Stage_numberStats_cfdc0117",
      progressCount: "Stage_progressCount_c3fb4e69",
      rewardsContainer: "Stage_rewardsContainer_4dab8280",
      rewardsReceiveable: "Stage_rewardsReceiveable_5f425965",
      reward: "Stage_reward_fd572cb9",
      dividerBlock: "Stage_dividerBlock_21d542b4",
      divider: "Stage_divider_b1969cd7",
      lock: "Stage_lock_1e42671c",
      unpaidContainer: "Stage_unpaidContainer_37d54891",
      lastRewards: "Stage_lastRewards_9578652b",
    };
  });
function Gf({
  level: e,
  chapter: t,
  currentLevelPoints: s,
  maxLevelPoints: n,
  pointsDiff: r,
  battlePassPaid: a,
  freeAwards: i,
  paidAwards: o,
  combinedRewards: l,
}) {
  const c = Al({ body: Lf.readOrEmpty("battle_pass.tooltip.lock") }),
    { animation: u, immediateAnimation: d } = (function () {
      const e = (0, jf.useContext)(Mf);
      return (ps(void 0 !== e, "useBattlePass must be used under battlePassContext.Provider"), e);
    })(),
    p = ro(),
    m = ro(),
    h = ro(),
    f = ro(),
    { model: g } = Pp(),
    _ = g.computes.holidayBattlePassFinished(),
    b = s >= n,
    v = o.length >= 3 ? 2 : 3,
    w = s - r,
    x = w > 0 ? w : 0,
    y = d || _,
    [[P, E], R] = (0, Bf.useState)([x, x]);
  ((0, Bf.useEffect)(() => {
    (u || y) &&
      (function (e) {
        R(([, t]) => [t, e]);
      })(s);
  }, [s, u, y]),
    (0, Bf.useEffect)(() => {
      y && (m.start(), h.start(), s === n && (p?.start(), f?.start()));
    }, [y, s, n, m, h, p, f]));
  const S = (0, Bf.useMemo)(
    () => ({
      progress: {
        value: E,
        silent: y,
        status: Gm.doneStatic,
        animationType: Vm.grow,
        maxValue: n,
        className: Df.progressBar,
        maxValueAchieved: E === n,
      },
      delta: y
        ? void 0
        : {
            from: P,
            steps: [Hm.growing, Hm.shrinking],
            growAnimationConfig: { duration: zf, easing: Uf },
            shrinkAnimationConfig: { easing: Uf, duration: zf },
            onState(e) {
              e === Hm.done && E === s && (m.start(), b && p.start(), h.start());
            },
          },
      fill: { animationConfig: { duration: y ? 0 : zf, easing: Uf } },
    }),
    [P, E, n, y, m, p, h, b, s],
  ); /* @__PURE__ */ /* @__PURE__ */
  return (0, $f.jsxs)("div", {
    className: Df.base,
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)("div", {
        className: Df.progress,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsxs)(Pf, {
          className: Df.progressStats,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, $f.jsxs)("div", {
              className: Df.label,
              children: [
                /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)(Pf.Label, {
                  children: /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)(_d, {
                    path: "battle_pass.title.stage",
                    params: { level: e },
                  }),
                }),
                b &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)(zm, {
                    animationRef: p,
                    className: Df.completedMark,
                    classNames: { icon: Df.completedMarkIcon },
                    springProps: { immediate: y },
                  }),
              ],
            }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, $f.jsx)(mf, {
              progressBar: S.progress,
              fill: S.fill,
              delta: S.delta,
            }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, $f.jsxs)("div", {
              className: Df.numberStats,
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, $f.jsx)(Dd, {
                  current: y ? s : E,
                  total: n,
                  className: Df.progressCount,
                  transitionTotal: { immediate: y },
                  transitionCurrent: { ref: m, immediate: y },
                }),
                /* @__PURE__ */
                /* @__PURE__ */ (0, $f.jsx)(rn, {
                  className: Df.currency,
                  path: "battlePass.icons.bp_points",
                }),
                /* @__PURE__ */
                /* @__PURE__ */ (0, $f.jsx)(Pf.AnimatedReceivedValue, {
                  value: T.formatNumber("integral", r),
                  transition: {
                    ref: h,
                    immediate: y,
                    initial: { opacity: 0, y: "-5rem" },
                    enter: { onRest: () => f.start() },
                  },
                }),
              ],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)("div", {
        className: Df.rewardsContainer,
        children: a
          ? /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)(Mm, {
              completed: b,
              rewardsGlowRef: f,
              bonuses: l,
              immediateAnimation: y,
              maxRewardsCount: 5,
              rewardsTooltipResId: xp,
              boxRewardTooltipContentId: Ff,
              level: e,
              chapter: t,
              rewardType: km.combined,
              className: Df.lastRewards,
              rewardItemClassName: Df.reward,
            })
          : /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsxs)($f.Fragment, {
              children: [
                /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)(Mm, {
                  completed: b,
                  rewardsGlowRef: f,
                  bonuses: i,
                  immediateAnimation: y,
                  maxRewardsCount: v,
                  rewardsTooltipResId: xp,
                  boxRewardTooltipContentId: Ff,
                  level: e,
                  chapter: t,
                  rewardType: km.free,
                  className: ae(0 === o.length && Df.lastRewards),
                  rewardItemClassName: Df.reward,
                }),
                o.length > 0 &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsxs)($f.Fragment, {
                    children: [
                      /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsxs)("div", {
                        ...c,
                        className: Df.dividerBlock,
                        children: [
                          /* @__PURE__ */
                          /* @__PURE__ */ (0, $f.jsx)("div", { className: Df.divider }),
                          /* @__PURE__ */
                          /* @__PURE__ */ (0, $f.jsx)(rn, {
                            className: Df.lock,
                            path: "battlePass.widget.lock",
                          }),
                          /* @__PURE__ */
                          /* @__PURE__ */ (0, $f.jsx)("div", { className: Df.divider }),
                        ],
                      }),
                      /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsxs)("div", {
                        className: Df.unpaidContainer,
                        children: [
                          /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)("div", {
                            className: Df.unpaidRewards,
                          }),
                          /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)(Mm, {
                            completed: !1,
                            bonuses: o,
                            maxRewardsCount: 3,
                            rewardsTooltipResId: xp,
                            boxRewardTooltipContentId: Ff,
                            level: e,
                            chapter: t,
                            rewardType: km.paid,
                            className: Df.lastRewards,
                            rewardItemClassName: Df.reward,
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
      }),
    ],
  });
}
var Hf,
  Qf,
  Wf,
  Yf,
  Xf,
  Zf,
  Kf,
  Jf = l(() => {
    (se(),
      F(),
      ol(),
      Qm(),
      Ym(),
      Cf(),
      Fd(),
      Af(),
      (Bf = /* @__PURE__ */ u(Zs(), 1)),
      Pu(),
      Ed(),
      cn(),
      Of(),
      Jm(),
      qs(),
      Vf(),
      tm(),
      qf(),
      ($f = Js()),
      (Ff = t
        .resolve("views")
        .read((e) => e.lobby.tooltips.AdditionalBattlePassRewardsTooltip("resId"))),
      (Lf = t.resolve("strings")),
      (zf = 600),
      (Uf = ie.cubicBezier(0.33, 0, 0.25, 1)));
  }),
  eg = l(() => {
    Hf = {
      header: "ChapterContent_header_31f4031e",
      content: "ChapterContent_content_10fd4769",
      info: "ChapterContent_info_cb358338",
      title: "ChapterContent_title_481bdaeb",
      title__freePoints: "ChapterContent_title__freePoints_95230362",
      navigation: "ChapterContent_navigation_b57418c9",
      status: "ChapterContent_status_18ebfb9b",
      achievements: "ChapterContent_achievements_ab6a323f",
      logo: "ChapterContent_logo_d27a1604",
    };
  }),
  tg = l(() => {
    (se(),
      em(),
      (Qf = Gd()),
      /* @__PURE__ */ u(Zs(), 1),
      (Wf = Ks()),
      Pu(),
      Nu(),
      tm(),
      Kp(),
      Jf(),
      eg(),
      (Yf = Js()),
      (Xf = t.resolve("strings")),
      (Zf = []),
      (Kf = (0, Qf.observer)(function ({ chapterId: e, postProgression: t, handleCardAction: s }) {
        const { model: n } = Pp(),
          r = n.levelMax.get(),
          a = e > 0,
          i = a && !r && !t,
          o = Al({
            body: Xf.readOrEmpty(
              n.navigationEnabled.get()
                ? i
                  ? "tooltips.quests.battlePass.linkBtn"
                  : "tooltips.quests.prestigeProgress.linkBtn"
                : "battle_pass.tooltip.cardButton.disabled.body",
            ),
          }),
          l = r ? !t : a || n.battlePassComplete.get(),
          c = n.currentLevel.get() + (r && !t ? 0 : 1),
          u = n.computes.stageNumber(c),
          d = u - n.computes.levelsDiff(),
          p = (d < 0 ? n.previousLevel.get() + 1 : d) + 1,
          m = d < 0 ? n.previousMaxLevelPoints.get() : n.maxLevelPoints.get(),
          h = n.computes.levelsDiff() > 0 && (!t || !r),
          f = !(t && r) && n.computes.levelsDiff() > 1,
          g = n.pointsDiff.get() > 0 && (t || (a && !r)),
          _ = n.computes.battlePassStatus(e, r),
          b = (0, Wf.useAdaptive)(
            { iconSize: gp.x28x28, shieldSize: fp.x74x74, containerSize: hp.x60x60 },
            { large: { iconSize: gp.x48x48, shieldSize: fp.x120x120, containerSize: hp.x100x100 } },
          ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Yf.jsxs)(Yf.Fragment, {
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsxs)("div", {
              className: Hf.header,
              children: [
                /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(bp, {
                  iconSize: b.iconSize,
                  shieldSize: b.shieldSize,
                  containerSize: b.containerSize,
                  bpPurchased: n.hasBattlePass.get() && !t,
                  chapterID: e,
                  className: Hf.logo,
                }),
                /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsxs)("div", {
                  className: Hf.content,
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsxs)("div", {
                      className: Hf.info,
                      children: [
                        /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)("div", {
                          className: Hf.title,
                          children: n.computes.chapterTitle(e, t),
                        }),
                        l &&
                          /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(up, {
                            bpTopPoints: n.bpTopPoints.get(),
                            questPoints: n.questPoints.get(),
                            bonusCapPoints: n.bonusCapPoints.get(),
                            bpTopExternalPoints: n.bpTopExternalPoints.get(),
                            className: Hf.achievements,
                          }),
                      ],
                    }),
                    !(r && t) &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsxs)("div", {
                        className: Hf.navigation,
                        children: [
                          !t &&
                            n.navigationEnabled.get() &&
                            _ &&
                            /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)("div", {
                              className: Hf.status,
                              children: _,
                            }),
                          /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(Wc, {
                            ...o,
                            theme: Wc.themes.secondary,
                            size: Wc.sizes.small,
                            onClick: s,
                            disabled: !n.navigationEnabled.get(),
                            children: Xf.readOrEmpty("tooltips.quests.linkBtn.battlePass.select"),
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
            (a || r) &&
              /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsxs)(Yf.Fragment, {
                children: [
                  h &&
                    /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(Gf, {
                      level: n.computes.stageNumber(n.previousLevel.get() + 1),
                      chapter: r ? n.previousChapterID.get() : n.currentChapterID.get(),
                      currentLevelPoints: n.previousMaxLevelPoints.get(),
                      maxLevelPoints: n.previousMaxLevelPoints.get(),
                      pointsDiff: n.computes.prevLevelDiff(),
                      battlePassPaid: n.hasBattlePass.get(),
                      freeAwards: n.computes.previousFreeRewards()[0] || Zf,
                      paidAwards: n.computes.previousPaidRewards()[0] || Zf,
                      combinedRewards: n.computes.previousCombinedRewards()[0] || Zf,
                    }),
                  f &&
                    /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(Yf.Fragment, {
                      children: Array.from({ length: n.computes.levelsDiff() - 1 }).map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(
                          Gf,
                          {
                            level: n.computes.stageNumber(p + t),
                            chapter: n.previousChapterID.get(),
                            currentLevelPoints: m,
                            maxLevelPoints: m,
                            pointsDiff: m,
                            battlePassPaid: n.hasBattlePass.get(),
                            freeAwards: n.computes.previousFreeRewards()[t + 1] || Zf,
                            paidAwards: n.computes.previousPaidRewards()[t + 1] || Zf,
                            combinedRewards: n.computes.previousCombinedRewards()[t + 1] || Zf,
                          },
                          t,
                        ),
                      ),
                    }),
                  g &&
                    /* @__PURE__ */ /* @__PURE__ */ (0, Yf.jsx)(Gf, {
                      level: u,
                      chapter: n.currentChapterID.get(),
                      currentLevelPoints: n.currentLevelPoints.get(),
                      maxLevelPoints: n.maxLevelPoints.get(),
                      pointsDiff: n.pointsDiff.get(),
                      battlePassPaid: n.hasBattlePass.get(),
                      freeAwards: n.currentFreeAwards.get(),
                      paidAwards: n.currentPaidAwards.get(),
                      combinedRewards: n.computes.currentCombinedRewards(),
                    }),
                ],
              }),
          ],
        });
      })));
  });
var sg = l(() => {}),
  ng = /* @__PURE__ */ c((e) => {
    (ee(), se(), Xs(), bn(), Vd(), qd());
    var s = Gd(),
      n = /* @__PURE__ */ u(Zs(), 1);
    (Zd(), Pu(), Ed(), lp(), ec(), qs(), Kp(), tg(), Vf(), tm(), cp());
    var r = Js();
    sg();
    var a,
      i = "missions-progress:battle-pass:random-card",
      o = t.resolve("strings"),
      l = {
        rootId: t.resolve("aliases").read((e) => e.battle_results.progression.BattlePass("resId")),
      },
      c = (0, s.observer)(function () {
        const e = Vl(),
          { model: t, controls: s } = Pp(),
          n = t.navigationEnabled.get();
        function a() {
          n && s.navigateTo();
        }
        const l = Al({
          header: o.readOrEmpty("battle_pass.tooltip.freePoints.header"),
          body: o.readOrEmpty("battle_pass.tooltip.freePoints.body"),
        });
        return t.computes.holidayBattlePassCompleted()
          ? /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(zd, {
              title: o.readOrEmpty("battle_pass.battlePassVehicleAwardView.content.title"),
              className: rp.base,
              children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsxs)("div", {
                className: ae(rp.freePoints, rp.freePoints__holiday),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)("div", {
                    className: ae(rp.title, rp.title__freePoints),
                    children: o.readOrEmpty("battle_pass.title.earningPoints"),
                  }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(up, {
                    bpTopPoints: t.bpTopPoints.get(),
                    questPoints: t.questPoints.get(),
                    bonusCapPoints: t.bonusCapPoints.get(),
                    bpTopExternalPoints: t.bpTopExternalPoints.get(),
                  }),
                ],
              }),
            })
          : /* @__PURE__ */ /* @__PURE__ */ (0, r.jsxs)(zd, {
              title: o.readOrEmpty("battle_pass.battlePassVehicleAwardView.content.title"),
              onButtonAction: a,
              onClick: (t) => {
                n && (e.play("click", { target: i, original: t }), a());
              },
              onMouseEnter: (t) => {
                e.play("mouse-enter", { target: i, original: t });
              },
              actionTooltipParams: {
                body: o.readOrEmpty("tooltips.quests.prestigeProgress.linkBtn"),
              },
              className: rp.base,
              disabled: !t.navigationEnabled.get(),
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, r.jsx)(Kf, {
                  chapterId: t.previousChapterID.get(),
                  postProgression: t.computes.postProgression(),
                  handleCardAction: a,
                }),
                t.computes.dividerVisible() &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(dn, {
                    classNames: {
                      base: ae(
                        rp.divider,
                        t.battlePassComplete.get() &&
                          t.levelMax.get() &&
                          rp.divider__battlePassComplete,
                      ),
                    },
                  }),
                t.computes.freePointsTransfer() &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, r.jsxs)("div", {
                    ...l,
                    className: rp.pointsTransfer,
                    children: [
                      o.readOrEmpty("battle_pass.points.transfer"),
                      /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)("span", {
                        className: rp.amount,
                        children: t.pointsAux.get(),
                      }),
                    ],
                  }),
                t.computes.freePointsVisible() &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, r.jsxs)("div", {
                    className: rp.freePoints,
                    children: [
                      /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)("div", {
                        className: ae(rp.title, rp.title__freePoints),
                        children: o.readOrEmpty("battle_pass.title.freePoints"),
                      }),
                      /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(up, {
                        bpTopPoints: t.bpTopPoints.get(),
                        questPoints: t.questPoints.get(),
                        bonusCapPoints: t.bonusCapPoints.get(),
                        bpTopExternalPoints: t.bpTopExternalPoints.get(),
                      }),
                    ],
                  }),
                t.battlePassComplete.get() &&
                  t.levelMax.get() &&
                  !t.holidayBattlePass.get() &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(Kf, {
                    chapterId: t.currentChapterID.get(),
                    postProgression: !0,
                    handleCardAction: a,
                  }),
              ],
            });
      });
    function d({ animation: e, immediateAnimation: t }) {
      const s = (0, n.useMemo)(
        () => ({ animation: e, immediateAnimation: t }),
        [e, t],
      ); /* @__PURE__ */ /* @__PURE__ */
      return (0, r.jsx)(yp, {
        options: l,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(Mf.Provider, {
          value: s,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(np, {
            soundsOverrides:
              ((a = Ud),
              Object.entries(a).reduce(
                (e, [t, s]) => (
                  (e[t] = (e) => {
                    e && e.target in s ? Be.sound(s[e.target]) : i ? i(t, e) : Dl[t]?.(e);
                  }),
                  e
                ),
                {},
              )),
            children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(c, {}),
          }),
        }),
      });
      var a, i;
    }
    e.plugin =
      ((a = async ({ url: e }) => {
        const t = new $t();
        return {
          async init() {
            try {
              var s = (function () {
                var e =
                    "function" == typeof SuppressedError
                      ? SuppressedError
                      : function (e, t) {
                          var s = Error();
                          return (
                            (s.name = "SuppressedError"),
                            (s.error = e),
                            (s.suppressed = t),
                            s
                          );
                        },
                  t = {},
                  s = [];
                function n(e, t) {
                  if (null != t) {
                    if (Object(t) !== t)
                      throw new TypeError(
                        "using declarations can only be used with objects, functions, null, or undefined.",
                      );
                    if (e) var n = t[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
                    if (
                      void 0 === n &&
                      ((n = t[Symbol.dispose || Symbol.for("Symbol.dispose")]), e)
                    )
                      var r = n;
                    if ("function" != typeof n) throw new TypeError("Object is not disposable.");
                    (r &&
                      (n = function () {
                        try {
                          r.call(t);
                        } catch (e) {
                          return Promise.reject(e);
                        }
                      }),
                      s.push({ v: t, d: n, a: e }));
                  } else e && s.push({ d: t, a: e });
                  return t;
                }
                return {
                  e: t,
                  u: n.bind(null, !1),
                  a: n.bind(null, !0),
                  d: function () {
                    var n,
                      r = this.e,
                      a = 0;
                    function i() {
                      for (; (n = s.pop());)
                        try {
                          if (!n.a && 1 === a)
                            return ((a = 0), s.push(n), Promise.resolve().then(i));
                          if (n.d) {
                            var e = n.d.call(n.v);
                            if (n.a) return ((a |= 2), Promise.resolve(e).then(i, o));
                          } else a |= 1;
                        } catch (e) {
                          return o(e);
                        }
                      if (1 === a) return r !== t ? Promise.reject(r) : Promise.resolve();
                      if (r !== t) throw r;
                    }
                    function o(s) {
                      return ((r = r !== t ? new e(s, r) : s), i());
                    }
                    return i();
                  },
                };
              })();
              const a = Yd(
                `${(function (e, t = "/") {
                  let s = -1;
                  for (let n = 0; n < e.length; n++) {
                    const r = e[n];
                    if ((r === t && (s = n), "." === r)) return e.slice(0, s);
                  }
                  return e;
                })(e)}/battle_pass.css`,
              );
              (t.add(a.cleanup), await a.promise.catch(console.error));
              const i = ft(l, { name: "BattlePassProgressDataLayer" });
              s.u(((n = i.dispose), { [Symbol.dispose]: n }));
              const o = i.readByPath("levelMax"),
                c = i.readByPath("levelReached"),
                u = [];
              return (
                o
                  ? u.push({
                      id: Gs(),
                      item: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(_d, {
                        path: "battle_results.missionsProgress.notificationsTabs.battlePass.chapterComplete",
                      }),
                    })
                  : c &&
                    u.push({
                      id: Gs(),
                      item: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(_d, {
                        path: "battle_results.missionsProgress.notificationsTabs.battlePass.stageComplete",
                      }),
                    }),
                {
                  notifications: u,
                  animated: !0,
                  component: d,
                  categoryOrder: 950,
                  completed: o || c,
                }
              );
            } catch (a) {
              s.e = a;
            } finally {
              s.d();
            }
            var n;
          },
          async destroy() {
            t.dispose();
          },
        };
      }),
      async (e) => ({ ...(await a(e)), id: e.id }));
  });
export default ng();
