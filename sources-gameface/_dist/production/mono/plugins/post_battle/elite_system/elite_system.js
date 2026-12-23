var e,
  t,
  n = Object.create,
  r = Object.defineProperty,
  s = Object.getOwnPropertyDescriptor,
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
              r(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(o = s(t, l)) || o.enumerable,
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
function m(e, t) {
  return e && e.length > 0 ? `${e}.${t}` : t;
}
var f = l(() => {});
function p(e, t) {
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
var v,
  _,
  y,
  w,
  x,
  k,
  P,
  E,
  C = l(() => {
    (f(),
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
          const r = e.startsWith("R.images") ? e : m(this.prefix, e),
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
          return void 0 === s ? ("silent" !== n && p(`Resource not found: ${r}`, n), t()) : s;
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
  S = l(() => {
    v = /* @__PURE__ */ (function (e) {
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
function j(e) {
  return e in _;
}
function M(e, t) {
  return window.formatters.getNumberFormat(t, _[e]);
}
function N(e) {
  return e in y;
}
function A(e, t, n = 2) {
  return window.formatters.getRealFormat(t, y[e], n);
}
function I(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function T(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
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
function F(e, n) {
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
    })(O(e), O(n)),
    s = t.resolve("strings");
  return {
    start: window.regionalDateTime.getFormattedDateTime(e, s.readOrEmpty(`${r}.start`), !0),
    end: window.regionalDateTime.getFormattedDateTime(n, s.readOrEmpty(`${r}.end`), !0),
  };
}
var L,
  V,
  $ = l(() => {
    (S(),
      h(),
      (_ = { integral: 0, gold: 1 }),
      (y = { fractional: 0, woZeroDigits: 1 }),
      (w = Object.keys(_)),
      (x = Object.keys(y)),
      (k = { full: v.FullTime, short: v.ShortTime }),
      (P = Object.keys(k)),
      (E = {
        isNumberFormat: j,
        formatNumber: M,
        numberFormats: w,
        isRealFormat: N,
        formatReal: A,
        realFormats: x,
        formatDateTime: I,
        dateTimeFormats: v,
        formatTime: T,
        timeFormats: P,
        formatRange: F,
        toUpperCase: (e) => window.systemLocale.toUpperCase(e),
        toLowerCase: (e) => window.systemLocale.toLowerCase(e),
      }));
  }),
  D = l(() => {
    (b(),
      (L = class {
        play(e) {
          const t = window.R.sounds[e];
          "function" == typeof t
            ? engine.call("PlaySound", t.apply(window.R.sounds))
            : p(`Sound not found: ${e}`, "warn");
        }
      }));
  });
function z(e, t, n) {
  const r = e.split("."),
    s = r[r.length - 1];
  if (!s) return;
  const a = r.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, n);
  return a && "function" == typeof a[s] ? (t ? a[s](t) : a[s]()) : void 0;
}
var B,
  q = l(() => {
    (f(),
      b(),
      (V = class {
        root;
        prefix;
        constructor(e = window.R.strings, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, n = "silent") {
          const r = e.startsWith("R.strings") ? e : m(this.prefix, e),
            s = z(r, void 0, e.startsWith("R.strings") ? window : this.root);
          return void 0 === s ? ("silent" !== n && p(`Resource not found: ${r}`, n), t()) : s;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = e.startsWith("R.strings") ? e : m(this.prefix, e),
            n = z(t, void 0, e.startsWith("R.strings") ? window : this.root);
          if (void 0 === n) throw new Error(`Resource not found: ${t}`);
          return n;
        }
        plural(e, t) {
          return this.pluralOr(e, t, () => {});
        }
        pluralOr(e, t, n, r = "silent") {
          const s = e.startsWith("R.strings") ? e : m(this.prefix, e),
            a = z(s, t, e.startsWith("R.strings") ? window : this.root);
          return void 0 === a ? ("silent" !== r && p(`Resource not found: ${s}`, r), n()) : a;
        }
        pluralOrEmpty(e, t, n = "warn") {
          return this.pluralOr(e, t, () => "", n);
        }
      }));
  });
var U,
  X,
  H,
  W = l(() => {
    (f(),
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
          const r = e.startsWith("R.videos") ? e : m(this.prefix, e),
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
          return void 0 === s ? ("silent" !== n && p(`Resource not found: ${e}`, n), t()) : s;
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
  Q = l(() => {
    ((U = class {
      read(e) {
        return e(window.R.views);
      }
    }),
      (X = class {
        read(e) {
          return e(window.R.aliases);
        }
      }));
  }),
  G = l(() => {
    ((H = d()),
      h(),
      C(),
      $(),
      D(),
      q(),
      W(),
      Q(),
      t.register({
        strings: (0, H.asFunction)(() => new V()).singleton(),
        images: (0, H.asFunction)(() => new g(window.R.images.gui.maps.icons)).singleton(),
        atlases: (0, H.asFunction)(() => new g(window.R.atlases)).singleton(),
        videos: (0, H.asFunction)(() => new B(window.R.videos)).singleton(),
        views: (0, H.asClass)(U).singleton(),
        aliases: (0, H.asClass)(X).singleton(),
        sounds: (0, H.asClass)(L).singleton(),
        langCode: (0, H.asValue)(R.strings.settings.LANGUAGE_CODE()),
        intl: (0, H.asValue)(E),
      }));
  });
var Z,
  K,
  Y,
  J,
  ee = l(() => {
    G();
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
function ae() {
  for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++)
    (e = arguments[n]) && (t = se(e)) && (r && (r += " "), (r += t));
  return r;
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
    bezier: (e, t, n, r) => (s) =>
      (1 - s) * (1 - s) * (1 - s) * e +
      3 * (1 - s) * (1 - s) * s * t +
      3 * (1 - s) * s * s * n +
      s * s * s * r,
    cubicBezier: (e, t, n, r) => (s) => {
      const a = (function (e, t, n, r = 1e-5) {
        let s = e;
        for (let a = 0; a < 8; a++) {
          const a = le(s, t, n) - e;
          if (Math.abs(a) < r) return s;
          const o = ce(s, t, n);
          if (Math.abs(o) < r) break;
          s -= a / o;
        }
        return s;
      })(s, e, n);
      return 3 * t * (1 - a) ** 2 * a + 3 * r * (1 - a) * a ** 2 + a ** 3;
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
  me,
  fe = l(() => {});
function pe(e) {
  return { [he]: he, value: e, unit: "millis" };
}
function ge(e) {
  return (0, me[e.unit])(e.value);
}
var be,
  ve = l(() => {
    (fe(),
      (he = Symbol("Duration")),
      pe(0),
      (me = {
        millis: (e) => e,
        seconds: (e) => 1e3 * e,
        minutes: (e) => 1e3 * e * 60,
        hours: (e) => 1e3 * e * 60 * 60,
        days: (e) => 1e3 * e * 60 * 60 * 24,
        weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
      }),
      de(function (e, t) {
        return pe(ge(e) + ge(t));
      }),
      de(function (e, t) {
        return pe(ge(e) - ge(t));
      }),
      de(function (e, t) {
        return pe(ge(e) * t);
      }),
      de(function (e, t) {
        return pe(ge(e) / t);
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
    ve();
  }),
  ye = l(() => {
    (ve(), _e());
  }),
  we = l(() => {
    ye();
  }),
  xe = l(() => {
    we();
  }),
  ke = l(() => {
    Date.now() / 1e3;
  }),
  Pe = l(() => {}),
  Ee = l(() => {
    (ke(), (be = { start: "start", end: "end" }));
  }),
  Ce = l(() => {
    Ee();
  });
function Se(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
var je = l(() => {});
function Re(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Me,
  Ne = l(() => {});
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
              a = Me[t]((e) => n([e, "outside"]));
            function o(e) {
              n([e, "inside"]);
            }
            return (
              window.addEventListener(s, o),
              r(),
              () => {
                (a(), window.removeEventListener(s, o), (e.listeners -= 1), r());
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
var Ie = l(() => {
  (je(),
    Ne(),
    Se("clientResized"),
    Se("self.onScaleUpdated"),
    Se("clientMinimized"),
    (Me = { down: Se("mousedown"), up: Se("mouseup"), move: Se("mousemove") }),
    Ae());
});
function Te(e) {
  engine.call("PlaySound", e);
}
var Oe,
  Fe,
  Le,
  Ve,
  $e,
  De,
  ze,
  Be,
  qe,
  Ue,
  Xe,
  He,
  We = l(() => {
    Ie();
  }),
  Qe = l(() => {
    (We(),
      (Oe = { highlight: "highlight", click: "play", yes1: "yes1" }),
      (Fe = Object.keys(Oe).reduce((e, t) => ((e[t] = () => Te(Oe[t])), e), {})),
      (Le = { ...Fe, sound: Te }));
  }),
  Ge = l(() => {
    (() => {
      let e = 0;
      return () => ++e;
    })();
  }),
  Ze = l(() => {
    Ve = { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 };
  }),
  Ke = l(() => {
    (je(),
      ($e = () => {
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
      (De = {
        onTextureFrozen: Se("self.onTextureFrozen"),
        onTextureReady: Se("self.onTextureReady"),
        onDomBuilt: Se("self.onDomBuilt"),
        onLoaded: Se("self.onLoaded"),
        onHitTest: $e(),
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
function Ye(e) {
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
      (Be = (e) => {
        const t = [];
        for (const [n, r] of Object.entries(e)) {
          const e = Ye(r);
          void 0 !== e && t.push({ __Type: "GFValueProxy", name: n, ...e });
        }
        return t;
      }),
      (qe = (e, t) => {
        const n = "GFViewEventProxy";
        if (void 0 !== t) {
          const { args: r, ...s } = t;
          return void 0 !== r
            ? viewEnv.handleViewEvent({ __Type: n, type: e, ...s, arguments: Be(r) })
            : viewEnv.handleViewEvent({ __Type: n, type: e, ...s });
        }
        return viewEnv.handleViewEvent({ __Type: n, type: e });
      }),
      (Ue = /* @__PURE__ */ new Map()),
      (Xe = /* @__PURE__ */ new Map()),
      (He = {
        close(e) {
          qe("popover" === e ? ze.popover : ze.close);
        },
        closeView() {
          qe(ze.close);
        },
        minimize() {
          qe(ze.minimize);
        },
        move(e) {
          qe(ze.move, { isMouseEvent: !0, on: e });
        },
        popover: {
          open({
            contentID: e,
            decoratorID: t = 0,
            targetID: n,
            direction: r,
            boundingBox: s,
            args: a,
          }) {
            var o;
            qe(ze.popover, {
              contentID: e,
              decoratorID: t,
              targetID: n,
              direction: r,
              bbox:
                ((o = s),
                { __Type: "GFBoundingBox", x: o.x, y: o.y, width: o.width, height: o.height }),
              on: !0,
              isMouseEvent: !0,
              args: a,
            });
          },
          close() {
            qe(ze.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, n = 0, r) {
            (qe(ze.tooltip, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: r,
            }),
              Ue.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (qe(ze.tooltip, { contentID: t, decoratorID: n, targetID: e, on: !1 }),
              Ue.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Ue.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, n = 0, r) {
            (qe(ze.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: r,
            }),
              Xe.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, n = 0) {
            (qe(ze.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              on: !1,
              isMouseEvent: !1,
            }),
              Xe.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Xe.values());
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
function rt(e) {
  e.forEach((e) => {
    const t = et.get(e);
    t && t.forEach((e) => e(Je.removed));
  });
}
var st = l(() => {
  ((Je = { added: { type: "added" }, removed: { type: "removed" } }),
    (et = /* @__PURE__ */ new Map()),
    (() => {
      let e = !1;
      return function () {
        if (e && 0 === et.size)
          return (
            engine.off("subViews.onAdded", nt),
            engine.off("subViews.onRemoved", rt),
            void (e = !1)
          );
        !1 === e &&
          et.size > 0 &&
          (engine.on("subViews.onAdded", nt), engine.on("subViews.onRemoved", rt), (e = !0));
      };
    })());
});
var at,
  ot = l(() => {
    (We(),
      Ge(),
      Ze(),
      Ke(),
      tt(),
      st(),
      Object.keys(Ve).reduce(
        (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === Ve[t]), e),
        {},
      ));
  });
function it(e) {
  const t = { callbacks: /* @__PURE__ */ new Map(), callbackId: void 0 };
  function n(e, ...n) {
    const r = t.callbacks.get(e);
    if (r) for (let t = 0; t < r.length; t++) r[t](...n);
  }
  return function (r, s) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, n));
    const a = (function (e) {
      const n = t.callbacks.get(e);
      if (n) return n;
      const r = [];
      return (t.callbacks.set(e, r), r);
    })(r);
    return (
      -1 === a.indexOf(s) && a.push(s),
      () =>
        (function (r, s) {
          const a = t.callbacks.get(r);
          if (!a) return console.warn(`Can't unsubscribe ${r} because no subscribers was found`);
          const o = a.indexOf(s);
          if (o < 0)
            return console.warn(`Can't unsubscribe ${String(r)} because callback was not found`);
          (a.splice(o, 1),
            0 === a.length && t.callbacks.delete(r),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, n), (t.callbackId = void 0)));
        })(r, s)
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
  ct = l(() => {
    (xe(), Ce(), We(), Qe(), ot(), lt());
  }),
  ut = l(() => {
    (ct(), lt());
  });
var dt,
  ht,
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
function pt(
  { initializer: e = !0, rootId: t = 0, getRoot: n = ht, context: r = "model" } = {},
  { name: s = "DataLayer" } = {},
) {
  const a = /* @__PURE__ */ new Map(),
    o = { subscribersNotified: new dt() },
    i = engine.whenReady.then(() => {
      function e(e, t, n) {
        (n.forEach((n) => {
          const r = a.get(n);
          void 0 !== r && r(e, t);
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
    } catch (a) {
      throw new Error(`Failure readByPath in ${s}. Root id: ${t}. Context: ${r}:\n${a}\n`);
    }
  };
  function u(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? a.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, s) => {
      const o = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof s ? `${r}.${s}` : r, t, !0);
      return (a.set(o, n), e && n(c(s), []), o);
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
var gt = l(() => {
  (ut(), ft(), (ht = (e) => (0 === e ? window : window.subViews.get(e))));
});
function bt(e, t) {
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
  _t,
  yt,
  wt = l(() => {
    ft();
  }),
  xt = l(() => {
    (gt(), wt());
  }),
  kt = l(() => {});
function Pt(e, { shallow: t = !0, depth: n = 0, maxDepth: r = 32 } = {}) {
  const s = e,
    a = typeof e;
  if (n > r) throw new Error(`Too deeply nested to copy. Max is ${r}.`);
  if (vt.has(a)) return s;
  if ("function" === a) return;
  if (null === s) return s;
  const o = { depth: n + 1, maxDepth: r };
  if (Array.isArray(s)) return s.map((e) => Pt(e, o));
  if ("object" === a) {
    const r = s.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === r) return e.map((e) => Pt(e.value, o));
    if ("Dict" === r) return;
    if ("UNKNOWN" === r) return;
    if (r.includes(":ViewModel:") || "Object" === r) {
      if (t && 0 === n) {
        const e = {};
        for (const t in s) {
          const n = s[t];
          _t.has(typeof n) && (e[t] = n);
        }
        return e;
      }
      {
        const e = {};
        for (const t in s) {
          const n = s[t],
            r = n?.constructor?.name ?? "UNKNOWN";
          yt.has(r) || "function" == typeof n || (e[t] = Pt(n, o));
        }
        return e;
      }
    }
    const a = {};
    for (const e of Object.keys(s)) "function" != typeof s[e] && (a[e] = Pt(s[e], o));
    return a;
  }
  return (console.error("Incorrect value to clone model", s), s);
}
var Et = l(() => {
    ((vt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (_t = new Set(["number", "string", "boolean", "bigint"])),
      (yt = new Set(["Dict"])));
  }),
  Ct = l(() => {}),
  St = l(() => {}),
  jt = l(() => {}),
  Rt = l(() => {}),
  Mt = l(() => {}),
  Nt = l(() => {}),
  At = l(() => {
    (Ct(), St(), jt(), Rt(), Mt(), Nt());
  }),
  It = l(() => {});
function Tt() {}
function Ot(e) {
  return e;
}
function Ft() {
  return !1;
}
function Lt(e) {
  return "function" == typeof e;
}
function Vt() {
  throw new Error("Unreachable absurd brach");
}
var $t,
  Dt = l(() => {});
function zt(e, t, n, r) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r));
}
var Bt = l(() => {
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
var qt = l(() => {
  Dt();
});
var Ut = l(() => {});
var Xt,
  Ht,
  Wt = l(() => {
    ("symbol" != typeof Symbol.dispose &&
      Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
      "symbol" != typeof Symbol.asyncDispose &&
        Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }));
  }),
  Qt = l(() => {
    !(function () {
      if (!self.fetch) {
        ((o.prototype.append = function (e, t) {
          ((e = s(e)), (t = a(t)));
          var n = this.map[e];
          (n || ((n = []), (this.map[e] = n)), n.push(t));
        }),
          (o.prototype.delete = function (e) {
            delete this.map[s(e)];
          }),
          (o.prototype.get = function (e) {
            var t = this.map[s(e)];
            return t ? t[0] : null;
          }),
          (o.prototype.getAll = function (e) {
            return this.map[s(e)] || [];
          }),
          (o.prototype.has = function (e) {
            return this.map.hasOwnProperty(s(e));
          }),
          (o.prototype.set = function (e, t) {
            this.map[s(e)] = [a(t)];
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
          r = !(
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
            var s;
            return (
              (s = d.prototype.isPrototypeOf(t) && !n ? t : new d(t, n)),
              new fetch.Promise(function (t, n) {
                var a = (function () {
                  return r && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                    ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                    : new XMLHttpRequest();
                })();
                function o() {
                  if (4 === a.readyState) {
                    var e = 1223 === a.status ? 204 : a.status;
                    if (e < 100 || e > 599)
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    else {
                      var r = {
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
                      t(new f("response" in a ? a.response : a.responseText, r));
                    }
                  }
                }
                ("cors" === s.credentials && (a.withCredentials = !0),
                  (a.onreadystatechange = o),
                  self.usingActiveXhr ||
                    ((a.onload = o),
                    (a.onerror = function () {
                      n(/* @__PURE__ */ new TypeError("Network request failed"));
                    })),
                  a.open(s.method, s.url, !0),
                  "responseType" in a && e && (a.responseType = "blob"),
                  s.headers.forEach(function (e, t) {
                    t.forEach(function (t) {
                      a.setRequestHeader(e, t);
                    });
                  }),
                  a.send(void 0 === s._bodyInit ? null : s._bodyInit));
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
          (this.headers = new o(t.headers)),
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
      function m(e) {
        var t = new o();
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
  Gt = l(() => {
    (Qt(), (Xt = fetch));
  });
function Zt(e, t) {
  return e.reduce((e, n) => ({ ...e, [`${t}_${n}`.toUpperCase()]: `${t}${n}` }), {});
}
var Kt = l(() => {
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
  Yt = l(() => {}),
  Jt = l(() => {}),
  en = l(() => {
    (Dt(), Yt(), Jt());
  }),
  tn = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  nn = l(() => {
    tn();
  }),
  rn = l(() => {}),
  sn = l(() => {}),
  an = l(() => {}),
  on = l(() => {}),
  ln = l(() => {}),
  cn = l(() => {}),
  un = l(() => {}),
  dn = l(() => {}),
  hn = l(() => {});
function mn(e, t) {
  e || console.error(t || "Assertion failed");
}
var fn = l(() => {
  mn.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function pn(e, t, n) {
  const r = new Array(t - e);
  for (let s = e; s < t; s++) r[s] = n(s);
  return r;
}
var gn = l(() => {
    fn();
  }),
  bn = l(() => {}),
  vn = l(() => {}),
  _n = l(() => {}),
  yn = l(() => {}),
  wn = l(() => {}),
  xn = l(() => {}),
  kn = l(() => {}),
  Pn = l(() => {}),
  En = l(() => {}),
  Cn = l(() => {
    (ne(), ["ko", "no"].includes(t.resolve("langCode")));
  }),
  Sn = l(() => {}),
  jn = l(() => {}),
  Rn = l(() => {}),
  Mn = l(() => {}),
  Nn = l(() => {});
function An(e, t, n = -1) {
  return In(e, t, n);
}
function In(e, t, n, r, s) {
  if (e === t) return 0 !== e || 1 / Number(e) == 1 / Number(t);
  if (null == e || null == t) return !1;
  if (e != e) return t != t;
  const a = typeof e;
  if ("function" !== a && "object" !== a && "object" != typeof t) return !1;
  const o = toString.call(e);
  if (o !== toString.call(t)) return !1;
  switch (o) {
    case "[object RegExp]":
    case "[object String]":
      return String(e) === String(t);
    case "[object Number]":
      return Number(e) != Number(e)
        ? Number(t) != Number(t)
        : 0 === Number(e)
          ? 1 / Number(e) == 1 / Number(t)
          : Number(e) === Number(t);
    case "[object Date]":
    case "[object Boolean]":
      return Number(e) === Number(t);
    case "[object Symbol]":
      return "undefined" != typeof Symbol && Symbol.valueOf.call(e) === Symbol.valueOf.call(t);
    case "[object Map]":
    case "[object Set]":
      n >= 0 && n++;
  }
  const i = Tn(e),
    l = Tn(t),
    c = Array.isArray(i) && Array.isArray(l);
  if (!c) {
    if ("object" != typeof i || "object" != typeof l) return !1;
    const e = i.constructor,
      t = l.constructor;
    if (
      e !== t &&
      !(Lt(e) && e instanceof e && Lt(t) && t instanceof t) &&
      "constructor" in i &&
      "constructor" in l
    )
      return !1;
  }
  if (0 === n) return !1;
  (n < 0 && (n = -1), (s = s || []));
  let u = (r = r || []).length;
  for (; u--;) if (r[u] === i) return s[u] === l;
  if ((r.push(e), s.push(t), c)) {
    if (((u = i.length), u !== l.length)) return !1;
    for (; u--;) if (!In(i[u], l[u], n - 1, r, s)) return !1;
  } else {
    const e = Object.keys(i);
    let t;
    if (((u = e.length), Object.keys(l).length !== u)) return !1;
    for (; u--;) {
      if (((t = e[u]), void 0 === t))
        return (console.error("Error: met undefined in object during deepEqual comparison"), !1);
      if (!Object.prototype.hasOwnProperty.call(l, t) || !In(i[t], l[t], n - 1, r, s)) return !1;
    }
  }
  return (r.pop(), s.pop(), !0);
}
function Tn(e) {
  return e instanceof Map || e instanceof Set ? Array.from(e.entries()) : e;
}
var On,
  Fn = l(() => {
    Dt();
  });
function Ln(e, t) {
  return e === t;
}
function Vn(e, t) {
  return An(e, t);
}
function $n(e, t) {
  return An(e, t, 1);
}
function Dn(e, t) {
  return Object.is(e, t);
}
var zn,
  Bn,
  qn = l(() => {
    (Fn(), (On = { identity: Ln, structural: Vn, sameValue: Dn, shallow: $n }));
  }),
  Un = l(() => {});
function Xn(e) {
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
function Hn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
      );
  for (const [r] of n) t.push(r);
  return t;
}
function Wn(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
      );
  for (const [r] of n) t.push(r);
  return t;
}
function Qn(e) {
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
function Gn(e) {
  return e.split(" ");
}
var Zn,
  Kn = l(() => {
    ((zn = { zh_cn: Xn, zh_sg: Xn, zh_tw: Xn, ja: Hn, ko: Wn, th: Qn }),
      (Bn = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Yn = l(() => {}),
  Jn = l(() => {
    (ie(),
      ue(),
      xt(),
      kt(),
      Et(),
      At(),
      It(),
      ut(),
      Dt(),
      Bt(),
      qt(),
      Ut(),
      Wt(),
      Gt(),
      Kt(),
      en(),
      nn(),
      Jt(),
      rn(),
      sn(),
      an(),
      on(),
      ln(),
      cn(),
      un(),
      Yt(),
      dn(),
      hn(),
      gn(),
      fn(),
      ft(),
      we(),
      bn(),
      vn(),
      _n(),
      yn(),
      wn(),
      xn(),
      mt(),
      kn(),
      Pn(),
      En(),
      Cn(),
      Pe(),
      ke(),
      Sn(),
      jn(),
      Rn(),
      Mn(),
      Nn(),
      qn(),
      Un(),
      Kn(),
      Yn());
  });
function er() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}
var tr,
  nr,
  rr,
  sr,
  ar,
  or = l(() => {
    (re(),
      Jn(),
      (Zn = { overview: Z, teamsStatistics: K, progression: Y, financialReport: J }),
      Object.values(Zn));
  }),
  ir = l(() => {
    tr = 1e3;
  }),
  lr = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  cr = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  }),
  ur = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  });
function dr(e) {
  const n = e;
  return (0, nr.forwardRef)(function (e, r) {
    const s = e,
      a = (0, rr.useAdaptive)(s, s.adaptive),
      { path: o, ...i } = a,
      l = a.images ?? t.resolve("images"),
      c = { ...i, ref: r };
    {
      const e = o ? l.readOr(o, ar, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, sr.jsx)(n, { ...c, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, sr.jsx)(n, { ...c, unknown: !0 });
    }
  });
}
var hr,
  mr,
  fr,
  pr,
  gr,
  br,
  vr,
  _r,
  yr,
  wr,
  xr = l(() => {
    (ne(), (nr = /* @__PURE__ */ u(lr(), 1)), (rr = cr()), (sr = ur()), (ar = () => {}));
  }),
  kr = l(() => {
    ((hr = /* @__PURE__ */ u(lr(), 1)),
      xr(),
      (mr = ur()),
      (fr = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, hr.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: n,
            fit: r,
            position: s,
            width: a,
            src: o,
            height: i,
            unselectable: l,
            unknownStyle: c = fr,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, mr.jsx)("div", {
            ...u,
            ref: t,
            style: { width: e.width, height: e.height, ...c, ...e.style },
          });
        }
        const {
          repeat: n,
          fit: r,
          position: s,
          width: a,
          height: o,
          unknownStyle: i,
          unselectable: l,
          ...c
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, mr.jsx)("div", {
          ...c,
          ref: t,
          style: {
            backgroundImage: `url(${e.src})`,
            backgroundRepeat: n ?? "no-repeat",
            backgroundSize: r ?? "contain",
            backgroundPosition: s ?? "center center",
            width: "number" == typeof a ? `${a}rem` : a,
            height: "number" == typeof o ? `${o}rem` : o,
            ...c.style,
          },
        });
      }),
      (pr = dr(
        (0, hr.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: n,
              fit: r,
              position: s,
              width: a,
              src: o,
              height: i,
              unselectable: l,
              unknown: c,
              unknownStyle: u = fr,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, mr.jsx)("div", {
              ...d,
              ref: t,
              style: { width: e.width, height: e.height, ...u, ...e.style },
            });
          }
          const {
            repeat: n,
            fit: r,
            position: s,
            width: a,
            height: o,
            unknownStyle: i,
            unknown: l,
            unselectable: c,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, mr.jsx)("div", {
            ...u,
            ref: t,
            style: {
              backgroundImage: `url(${e.src})`,
              backgroundRepeat: n ?? "no-repeat",
              backgroundSize: r ?? "contain",
              backgroundPosition: s ?? "center center",
              width: "number" == typeof a ? `${a}rem` : a,
              height: "number" == typeof o ? `${o}rem` : o,
              ...u.style,
            },
          });
        }),
      )),
      dr(
        (0, hr.forwardRef)(function (e, t) {
          const {
            width: n,
            height: r,
            src: s,
            unselectable: a,
            unknown: o,
            unknownStyle: i = fr,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, mr.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, mr.jsx)("img", {
                ...l,
                ref: t,
                src: s,
                width: n,
                height: r,
              });
        }),
      ));
  }),
  Pr = l(() => {
    ((gr = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (br = (e) => (t) => {
        e.forEach((e) => gr(e, t));
      }));
  }),
  Er = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Cr = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  }),
  Sr = l(() => {
    ((vr = /* @__PURE__ */ u(lr(), 1)),
      (_r = (e) => {
        const t = (0, vr.useRef)(void 0);
        return (
          (0, vr.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  jr = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  }),
  Rr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  });
function Mr(e) {
  const t = (0, yr.useRef)(e);
  return (
    (0, yr.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, yr.useCallback)((...e) => (0, t.current)(...e), wr)
  );
}
var Nr,
  Ar = l(() => {
    ((yr = /* @__PURE__ */ u(lr(), 1)), (wr = []));
  }),
  Ir = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Ar());
  }),
  Tr = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn(), Ir());
  }),
  Or = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Fr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Lr = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  });
function Vr(e) {
  (0, Nr.useEffect)(() => e, []);
}
var $r,
  Dr,
  zr,
  Br,
  qr,
  Ur,
  Xr,
  Hr,
  Wr,
  Qr,
  Gr,
  Zr,
  Kr,
  Yr = l(() => {
    Nr = /* @__PURE__ */ u(lr(), 1);
  }),
  Jr = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Yr());
  }),
  es = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Ar());
  }),
  ts = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  ns = l(() => {
    Jn();
  }),
  rs = l(() => {
    (($r = /* @__PURE__ */ u(lr(), 1)), Jn(), pc(), ns(), ur(), (0, $r.createContext)(void 0));
  }),
  ss = l(() => {
    rs();
  }),
  as = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn(), ss());
  }),
  os = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  is = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  });
function ls(e, t) {
  Kr ? (t.delete(e), e(0)) : (t.add(e), cs());
}
function cs() {
  Gr < 0 && ((Gr = 0), "demand" !== zr.frameLoop && Qr(us));
}
function us() {
  ~Gr && (Qr(us), zr.batchedUpdates(ds));
}
function ds() {
  const e = Gr;
  Gr = zr.now();
  const t = Wr(Gr);
  (t && (ms(Hr.splice(0, t), (e) => e.handler()), (Zr -= t)),
    Zr
      ? (qr.flush(),
        Dr.flush(e ? Math.min(64, Gr - e) : 16.667),
        Ur.flush(),
        Br.flush(),
        Xr.flush())
      : (Gr = -1));
}
function hs() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(n) {
      ((Zr += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((Zr -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (Zr -= t.size),
        ms(t, (t) => t(n) && e.add(t)),
        (Zr += e.size),
        (t = e));
    },
  };
}
function ms(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      zr.catch(n);
    }
  });
}
var fs,
  ps,
  gs,
  bs,
  vs,
  _s,
  ys,
  ws,
  xs,
  ks,
  Ps,
  Es,
  Cs,
  Ss,
  js,
  Rs,
  Ms,
  Ns,
  As,
  Is,
  Ts,
  Os,
  Fs,
  Ls,
  Vs,
  $s,
  Ds,
  zs,
  Bs,
  qs,
  Us,
  Xs,
  Hs,
  Ws,
  Qs,
  Gs,
  Zs,
  Ks,
  Ys,
  Js,
  ea,
  ta,
  na,
  ra,
  sa,
  aa,
  oa,
  ia,
  la,
  ca,
  ua,
  da,
  ha,
  ma,
  fa,
  pa,
  ga,
  ba,
  va,
  _a,
  ya,
  wa,
  xa,
  ka,
  Pa,
  Ea,
  Ca,
  Sa,
  ja,
  Ra,
  Ma,
  Na,
  Aa = l(() => {
    ((Dr = hs()),
      (zr = (e) => ls(e, Dr)),
      (Br = hs()),
      (zr.write = (e) => ls(e, Br)),
      (qr = hs()),
      (zr.onStart = (e) => ls(e, qr)),
      (Ur = hs()),
      (zr.onFrame = (e) => ls(e, Ur)),
      (Xr = hs()),
      (zr.onFinish = (e) => ls(e, Xr)),
      (Hr = []),
      (zr.setTimeout = (e, t) => {
        const n = zr.now() + t,
          r = () => {
            const e = Hr.findIndex((e) => e.cancel == r);
            (~e && Hr.splice(e, 1), (Zr -= ~e ? 1 : 0));
          },
          s = { time: n, handler: e, cancel: r };
        return (Hr.splice(Wr(n), 0, s), (Zr += 1), cs(), s);
      }),
      (Wr = (e) => ~(~Hr.findIndex((t) => t.time > e) || ~Hr.length)),
      (zr.cancel = (e) => {
        (qr.delete(e), Ur.delete(e), Xr.delete(e), Dr.delete(e), Br.delete(e));
      }),
      (zr.sync = (e) => {
        ((Kr = !0), zr.batchedUpdates(e), (Kr = !1));
      }),
      (zr.throttle = (e) => {
        let t;
        function n() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function r(...e) {
          ((t = e), zr.onStart(n));
        }
        return (
          (r.handler = e),
          (r.cancel = () => {
            (qr.delete(n), (t = null));
          }),
          r
        );
      }),
      (Qr = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (zr.use = (e) => (Qr = e)),
      (zr.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (zr.batchedUpdates = (e) => e()),
      (zr.catch = console.error),
      (zr.frameLoop = "always"),
      (zr.advance = () => {
        "demand" !== zr.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : ds();
      }),
      (Gr = -1),
      (Zr = 0),
      (Kr = !1));
  });
function Ia() {}
function Ta(e, t) {
  if (ks.arr(e)) {
    if (!ks.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
function Oa(e, t, n) {
  if (ks.arr(e)) for (let r = 0; r < e.length; r++) t.call(n, e[r], `${r}`);
  else for (const r in e) e.hasOwnProperty(r) && t.call(n, e[r], r);
}
function Fa(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), Ps(n, t));
  }
}
function La() {
  (Ts.forEach(Va), Ts.clear(), zr(Da));
}
function Va(e) {
  Os.includes(e) || $a(e);
}
function $a(e) {
  Os.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(Os, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Da(e) {
  const t = Fs;
  for (let n = 0; n < Os.length; n++) {
    const r = Os[n];
    ((Ls = r.priority), r.idle || (As(r), r.advance(e), r.idle || t.push(r)));
  }
  return ((Ls = 0), ((Fs = Os).length = 0), (Os = t).length > 0);
}
function za(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function Ba(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function qa(e, t, n) {
  const r = n < 0.5 ? n * (1 + t) : n + t - n * t,
    s = 2 * n - r,
    a = Ba(s, r, e + 1 / 3),
    o = Ba(s, r, e),
    i = Ba(s, r, e - 1 / 3);
  return (Math.round(255 * a) << 24) | (Math.round(255 * o) << 16) | (Math.round(255 * i) << 8);
}
function Ua(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function Xa(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function Ha(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function Wa(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function Qa(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = Gs.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : Ms && void 0 !== Ms[e]
          ? Ms[e]
          : (t = qs.exec(e))
            ? ((Ua(t[1]) << 24) | (Ua(t[2]) << 16) | (Ua(t[3]) << 8) | 255) >>> 0
            : (t = Us.exec(e))
              ? ((Ua(t[1]) << 24) | (Ua(t[2]) << 16) | (Ua(t[3]) << 8) | Ha(t[4])) >>> 0
              : (t = Ws.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = Zs.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = Qs.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Xs.exec(e))
                      ? (255 | qa(Xa(t[1]), Wa(t[2]), Wa(t[3]))) >>> 0
                      : (t = Hs.exec(e))
                        ? (qa(Xa(t[1]), Wa(t[2]), Wa(t[3])) | Ha(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function Ga(e, t) {
  const n = e[ia];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function Za(e, t) {
  if (e[oa]) {
    let n = e[ia];
    (n || ma(e, ia, (n = /* @__PURE__ */ new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function Ka(e, t) {
  const n = e[ia];
  if (n && n.has(t)) {
    const r = n.size - 1;
    (r ? n.delete(t) : (e[ia] = null), e.observerRemoved && e.observerRemoved(r, t));
  }
}
function Ya(e) {
  return ks.str(e) && ("#" == e[0] || /\d/.test(e) || (!Ss() && va.test(e)) || e in (Ms || {}));
}
function Ja() {
  const e = (0, fs.useState)()[1],
    t = Ra();
  return () => {
    t.current && e(Math.random());
  };
}
function eo(e) {
  const t = (0, _s.useRef)();
  return (
    (0, _s.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var to,
  no,
  ro,
  so,
  ao,
  oo,
  io,
  lo,
  co,
  uo,
  ho,
  mo,
  fo,
  po,
  go,
  bo,
  vo,
  _o,
  yo = l(() => {
    (Aa(),
      /* @__PURE__ */ u(lr(), 1),
      (fs = /* @__PURE__ */ u(lr(), 1)),
      (ps = /* @__PURE__ */ u(lr(), 1)),
      (gs = /* @__PURE__ */ u(lr(), 1)),
      (bs = /* @__PURE__ */ u(lr(), 1)),
      (vs = /* @__PURE__ */ u(lr(), 1)),
      (_s = /* @__PURE__ */ u(lr(), 1)),
      /* @__PURE__ */ u(lr(), 1),
      (ys = Object.defineProperty),
      ((e, t) => {
        for (var n in t) ys(e, n, { get: t[n], enumerable: !0 });
      })((ws = {}), {
        assign: () => Is,
        colors: () => Ms,
        createStringInterpolator: () => js,
        skipAnimation: () => Ns,
        to: () => Rs,
        willAdvance: () => As,
      }),
      (xs = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (ks = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (Ps = (e, t) => e.forEach(t)),
      (Es = (e) => (ks.und(e) ? [] : ks.arr(e) ? e : [e])),
      (Cs = (e, ...t) => Fa(e, (e) => e(...t))),
      (Ss = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (Ms = null),
      (Ns = !1),
      (As = Ia),
      (Is = (e) => {
        (e.to && (Rs = e.to),
          e.now && (zr.now = e.now),
          void 0 !== e.colors && (Ms = e.colors),
          null != e.skipAnimation && (Ns = e.skipAnimation),
          e.createStringInterpolator && (js = e.createStringInterpolator),
          e.requestAnimationFrame && zr.use(e.requestAnimationFrame),
          e.batchedUpdates && (zr.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (As = e.willAdvance),
          e.frameLoop && (zr.frameLoop = e.frameLoop));
      }),
      (Ts = /* @__PURE__ */ new Set()),
      (Os = []),
      (Fs = []),
      (Ls = 0),
      (Vs = {
        get idle() {
          return !Ts.size && !Os.length;
        },
        start(e) {
          Ls > e.priority ? (Ts.add(e), zr.onStart(La)) : (Va(e), zr(Da));
        },
        advance: Da,
        sort(e) {
          if (Ls) zr.onFrame(() => Vs.sort(e));
          else {
            const t = Os.indexOf(e);
            ~t && (Os.splice(t, 1), $a(e));
          }
        },
        clear() {
          ((Os = []), Ts.clear());
        },
      }),
      ($s = (e, t, n) => Math.min(Math.max(n, e), t)),
      (Ds = {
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
      (Bs = (zs = "[-+]?\\d*\\.?\\d+") + "%"),
      (qs = new RegExp("rgb" + za(zs, zs, zs))),
      (Us = new RegExp("rgba" + za(zs, zs, zs, zs))),
      (Xs = new RegExp("hsl" + za(zs, Bs, Bs))),
      (Hs = new RegExp("hsla" + za(zs, Bs, Bs, zs))),
      (Ws = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Qs = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Gs = /^#([0-9a-fA-F]{6})$/),
      (Zs = /^#([0-9a-fA-F]{8})$/),
      (Ks = (e, t, n) => {
        if (ks.fun(e)) return e;
        if (ks.arr(e)) return Ks({ range: e, output: t, extrapolate: n });
        if (ks.str(e.output[0])) return js(e);
        const r = e,
          s = r.output,
          a = r.range || [0, 1],
          o = r.extrapolateLeft || r.extrapolate || "extend",
          i = r.extrapolateRight || r.extrapolate || "extend",
          l = r.easing || ((e) => e);
        return (e) => {
          const t = (function (e, t) {
            for (var n = 1; n < t.length - 1 && !(t[n] >= e); ++n);
            return n - 1;
          })(e, a);
          return (function (e, t, n, r, s, a, o, i, l) {
            let c = l ? l(e) : e;
            if (c < t) {
              if ("identity" === o) return c;
              "clamp" === o && (c = t);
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
                  (c = a(c)),
                  r === -1 / 0 ? (c = -c) : s === 1 / 0 ? (c += r) : (c = c * (s - r) + r),
                  c);
          })(e, a[t], a[t + 1], s[t], s[t + 1], l, o, i, r.map);
        };
      }),
      (Ys =
        (e, t = "end") =>
        (n) => {
          const r = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
          return $s(0, 1, ("end" === t ? Math.floor(r) : Math.ceil(r)) / e);
        }),
      (ea = 1.525 * (Js = 1.70158)),
      (ta = Js + 1),
      (na = (2 * Math.PI) / 3),
      (ra = (2 * Math.PI) / 4.5),
      (aa = {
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
        easeInBack: (e) => ta * e * e * e - Js * e * e,
        easeOutBack: (e) => 1 + ta * Math.pow(e - 1, 3) + Js * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - ea)) / 2
            : (Math.pow(2 * e - 2, 2) * ((ea + 1) * (2 * e - 2) + ea) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * na),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * na) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * ra)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * ra)) / 2 + 1,
        easeInBounce: (e) => 1 - sa(1 - e),
        easeOutBounce: (sa = (e) => {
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
        easeInOutBounce: (e) => (e < 0.5 ? (1 - sa(1 - 2 * e)) / 2 : (1 + sa(2 * e - 1)) / 2),
        steps: Ys,
      }),
      (oa = Symbol.for("FluidValue.get")),
      (ia = Symbol.for("FluidValue.observers")),
      (la = (e) => Boolean(e && e[oa])),
      (ca = (e) => (e && e[oa] ? e[oa]() : e)),
      (ua = (e) => e[ia] || null),
      (da = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          ha(this, e);
        }
      }),
      (ha = (e, t) => ma(e, oa, t)),
      (ma = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (fa = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (pa =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (ga = new RegExp(`(${fa.source})(%|[a-z]+)`, "i")),
      (ba = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (va = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (_a = (e) => {
        const [t, n] = ya(e);
        if (!t || Ss()) return e;
        const r = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (r) return r.trim();
        if (n && n.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
          return t || e;
        }
        return n && va.test(n) ? _a(n) : n || e;
      }),
      (ya = (e) => {
        const t = va.exec(e);
        if (!t) return [,];
        const [, n, r] = t;
        return [n, r];
      }),
      (xa = (e, t, n, r, s) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${s})`),
      (ka = (e) => {
        wa || (wa = Ms ? new RegExp(`(${Object.keys(Ms).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => ca(e).replace(va, _a).replace(pa, Qa).replace(wa, Qa)),
          n = t.map((e) => e.match(fa).map(Number)),
          r = n[0]
            .map((e, t) =>
              n.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => Ks({ ...e, output: t }));
        return (e) => {
          const n = !ga.test(t[0]) && t.find((e) => ga.test(e))?.replace(fa, "");
          let s = 0;
          return t[0].replace(fa, () => `${r[s++](e)}${n || ""}`).replace(ba, xa);
        };
      }),
      (Pa = "react-spring: "),
      (Ca = (Ea = (e) => {
        const t = e;
        let n = !1;
        if ("function" != typeof t) throw new TypeError(`${Pa}once requires a function parameter`);
        return (...e) => {
          n || (t(...e), (n = !0));
        };
      })(console.warn)),
      (Sa = Ea(console.warn)),
      (ja = Ss() ? gs.useEffect : gs.useLayoutEffect),
      (Ra = () => {
        const e = (0, ps.useRef)(!1);
        return (
          ja(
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
      (Ma = (e) => (0, vs.useEffect)(e, Na)),
      (Na = []));
  });
function wo(e) {
  return (Ya(e) ? uo : co).create(e);
}
function xo(e) {
  const t = ao(e);
  return t ? t.constructor : ks.arr(e) ? fo : Ya(e) ? uo : co;
}
var ko,
  Po,
  Eo,
  Co,
  So,
  jo,
  Ro,
  Mo,
  No,
  Ao,
  Io,
  To,
  Oo,
  Fo,
  Lo,
  Vo,
  $o,
  Do,
  zo,
  Bo,
  qo,
  Uo,
  Xo,
  Ho,
  Wo,
  Qo,
  Go,
  Zo,
  Ko,
  Yo,
  Jo,
  ei,
  ti,
  ni,
  ri,
  si,
  ai,
  oi,
  ii,
  li,
  ci,
  ui,
  di,
  hi,
  mi = l(() => {
    (yo(),
      (to = /* @__PURE__ */ u(lr(), 1)),
      (no = /* @__PURE__ */ u(lr(), 1)),
      (ro = Symbol.for("Animated:node")),
      (so = (e) => !!e && e[ro] === e),
      (ao = (e) => e && e[ro]),
      (oo = (e, t) => xs(e, ro, t)),
      (io = (e) => e && e[ro] && e[ro].getPayload()),
      (lo = class {
        constructor() {
          oo(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (co = class extends lo {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            ks.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new co(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            ks.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            ks.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (uo = class extends co {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = Ks({ output: [e, e] })));
        }
        static create(e) {
          return new uo(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (ks.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = Ks({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (ho = { dependencies: null }),
      (mo = class extends lo {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            Oa(this.source, (n, r) => {
              so(n) ? (t[r] = n.getValue(e)) : la(n) ? (t[r] = ca(n)) : e || (t[r] = n);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && Ps(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (Oa(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          ho.dependencies && la(e) && ho.dependencies.add(e);
          const t = io(e);
          t && Ps(t, (e) => this.add(e));
        }
      }),
      (fo = class extends mo {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new fo(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
            : (super.setValue(e.map(wo)), !0);
        }
      }),
      (po = (e, t) => {
        const n = !ks.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, no.forwardRef)((r, s) => {
          const a = (0, no.useRef)(null),
            o =
              n &&
              (0, no.useCallback)(
                (e) => {
                  a.current = (function (e, t) {
                    return (e && (ks.fun(e) ? e(t) : (e.current = t)), t);
                  })(s, e);
                },
                [s],
              ),
            [i, l] = (function (e, t) {
              const n = /* @__PURE__ */ new Set();
              return (
                (ho.dependencies = n),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new mo(e)),
                (ho.dependencies = null),
                [e, n]
              );
            })(r, t),
            c = Ja(),
            u = () => {
              const e = a.current;
              (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && c());
            },
            d = new go(u, l),
            h = (0, no.useRef)();
          (ja(
            () => (
              (h.current = d),
              Ps(l, (e) => Za(e, d)),
              () => {
                h.current &&
                  (Ps(h.current.deps, (e) => Ka(e, h.current)), zr.cancel(h.current.update));
              }
            ),
          ),
            (0, no.useEffect)(u, []),
            Ma(() => () => {
              const e = h.current;
              Ps(e.deps, (t) => Ka(t, e));
            }));
          const m = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return to.createElement(e, { ...m, ref: o });
        });
      }),
      (go = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && zr.write(this.update);
        }
      }),
      (bo = Symbol.for("AnimatedComponent")),
      (vo = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: n = (e) => new mo(e),
          getComponentProps: r = (e) => e,
        } = {},
      ) => {
        const s = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: r },
          a = (e) => {
            const t = _o(e) || "Anonymous";
            return (
              ((e = ks.str(e)
                ? a[e] || (a[e] = po(e, s))
                : e[bo] || (e[bo] = po(e, s))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          Oa(e, (t, n) => {
            (ks.arr(e) && (n = _o(t)), (a[n] = a(t)));
          }),
          { animated: a }
        );
      }),
      (_o = (e) =>
        ks.str(e)
          ? e
          : e && ks.str(e.displayName)
            ? e.displayName
            : (ks.fun(e) && e.name) || null));
  }),
  fi = l(() => {});
function pi(e, ...t) {
  return ks.fun(e) ? e(...t) : e;
}
function gi(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (Oa(e, (e, r) => {
        Oo[r] || ((t[r] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (Oa(e, (e, r) => r in t || (n[r] = e)), n);
  }
  return { ...e };
}
function bi(e) {
  return (
    (e = ca(e)),
    ks.arr(e)
      ? e.map(bi)
      : Ya(e)
        ? ws.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function vi(e) {
  for (const t in e) return !0;
  return !1;
}
function _i(e) {
  return ks.fun(e) || (ks.arr(e) && ks.obj(e[0]));
}
function yi(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function wi(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function xi(e, t) {
  if (ks.und(t.decay)) {
    const n = !ks.und(t.tension) || !ks.und(t.friction);
    ((!n && ks.und(t.frequency) && ks.und(t.damping) && ks.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
function ki(e, { key: t, props: n, defaultProps: r, state: s, actions: a }) {
  return new Promise((o, i) => {
    let l,
      c,
      u = Ro(n.cancel ?? r?.cancel, t);
    if (u) m();
    else {
      ks.und(n.pause) || (s.paused = Ro(n.pause, t));
      let e = r?.pause;
      (!0 !== e && (e = s.paused || Ro(e, t)),
        (l = pi(n.delay || 0, t)),
        e ? (s.resumeQueue.add(h), a.pause()) : (a.resume(), h()));
    }
    function d() {
      (s.resumeQueue.add(h), s.timeouts.delete(c), c.cancel(), (l = c.time - zr.now()));
    }
    function h() {
      l > 0 && !ws.skipAnimation
        ? ((s.delayed = !0), (c = zr.setTimeout(m, l)), s.pauseQueue.add(d), s.timeouts.add(c))
        : m();
    }
    function m() {
      (s.delayed && (s.delayed = !1),
        s.pauseQueue.delete(d),
        s.timeouts.delete(c),
        e <= (s.cancelId || 0) && (u = !0));
      try {
        a.start({ ...n, callId: e, cancel: u }, o);
      } catch (t) {
        i(t);
      }
    }
  });
}
function Pi(e, t, n, r) {
  const { callId: s, parentId: a, onRest: o } = t,
    { asyncTo: i, promise: l } = n;
  return a || e !== i || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = s), (n.asyncTo = e));
        const c = Io(t, (e, t) => ("onRest" === t ? void 0 : e));
        let u, d;
        const h = new Promise((e, t) => ((u = e), (d = t))),
          m = (e) => {
            const t = (s <= (n.cancelId || 0) && qo(r)) || (s !== n.asyncId && Bo(r, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          f = (e, t) => {
            const a = new Uo(),
              o = new Xo();
            return (async () => {
              if (ws.skipAnimation) throw (Ei(n), (o.result = Bo(r, !1)), d(o), o);
              m(a);
              const i = ks.obj(e) ? { ...e } : { ...t, to: e };
              ((i.parentId = s),
                Oa(c, (e, t) => {
                  ks.und(i[t]) && (i[t] = e);
                }));
              const l = await r.start(i);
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
        let p;
        if (ws.skipAnimation) return (Ei(n), Bo(r, !1));
        try {
          let t;
          ((t = ks.arr(e)
            ? (async (e) => {
                for (const t of e) await f(t);
              })(e)
            : Promise.resolve(e(f, r.stop.bind(r)))),
            await Promise.all([t.then(u), h]),
            (p = Bo(r.get(), !0, !1)));
        } catch (g) {
          if (g instanceof Uo) p = g.result;
          else {
            if (!(g instanceof Xo)) throw g;
            p = g.result;
          }
        } finally {
          s == n.asyncId &&
            ((n.asyncId = a), (n.asyncTo = a ? i : void 0), (n.promise = a ? l : void 0));
        }
        return (
          ks.fun(o) &&
            zr.batchedUpdates(() => {
              o(p, r, r.item);
            }),
          p
        );
      })())
    : l;
}
function Ei(e, t) {
  (Fa(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function Ci(e, t) {
  const n = bi(t);
  return Ta(bi(e.get()), n);
}
function Si(e, t = e.loop, n = e.to) {
  const r = pi(t);
  if (r) {
    const s = !0 !== r && gi(r),
      a = (s || e).reverse,
      o = !s || s.reset;
    return ji({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !a || _i(n) ? n : void 0,
      from: o ? e.from : void 0,
      reset: o,
      ...s,
    });
  }
}
function ji(e) {
  const { to: t, from: n } = (e = gi(e)),
    r = /* @__PURE__ */ new Set();
  return (
    ks.obj(t) && Mi(t, r),
    ks.obj(n) && Mi(n, r),
    (e.keys = r.size ? Array.from(r) : null),
    e
  );
}
function Ri(e) {
  const t = ji(e);
  return (ks.und(t.default) && (t.default = Io(t)), t);
}
function Mi(e, t) {
  Oa(e, (e, n) => null != e && t.add(n));
}
function Ni(e, t, n) {
  e.animation[n] = t[n] !== No(t, n) ? Mo(t[n], e.key) : void 0;
}
function Ai(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
function Ii(e, t) {
  return Promise.all(t.map((t) => Ti(e, t))).then((t) => Do(e, t));
}
async function Ti(e, t, n) {
  const { keys: r, to: s, from: a, loop: o, onRest: i, onResolve: l } = t,
    c = ks.obj(t.default) && t.default;
  (o && (t.loop = !1), !1 === s && (t.to = null), !1 === a && (t.from = null));
  const u = ks.arr(s) || ks.fun(s) ? s : void 0;
  u
    ? ((t.to = void 0), (t.onRest = void 0), c && (c.onRest = void 0))
    : Ps(ri, (n) => {
        const r = t[n];
        if (ks.fun(r)) {
          const s = e._events[n];
          ((t[n] = ({ finished: e, cancelled: t }) => {
            const n = s.get(r);
            n
              ? (e || (n.finished = !1), t && (n.cancelled = !0))
              : s.set(r, { value: null, finished: e || !1, cancelled: t || !1 });
          }),
            c && (c[n] = t[n]));
        }
      });
  const d = e._state;
  t.pause === !d.paused
    ? ((d.paused = t.pause), Cs(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const h = (r || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    m = !0 === t.cancel || !0 === No(t, "cancel");
  ((u || (m && d.asyncId)) &&
    h.push(
      ki(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: Ia,
          resume: Ia,
          start(t, n) {
            m ? (Ei(d, e._lastAsyncId), n(qo(e))) : ((t.onRest = i), n(Pi(u, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const f = Do(e, await Promise.all(h));
  if (o && f.finished && (!n || !f.noop)) {
    const n = Si(t, o, s);
    if (n) return ($i(e, [n]), Ti(e, n, !0));
  }
  return (l && zr.batchedUpdates(() => l(f, e, e.item)), f);
}
function Oi(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      Ps(Es(t), (e) => {
        (ks.und(e.keys) && (e = ji(e)),
          ks.obj(e.to) || (e = { ...e, to: void 0 }),
          Vi(n, e, (e) => Li(e)));
      }),
    Fi(e, n),
    n
  );
}
function Fi(e, t) {
  Oa(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), Za(t, e));
  });
}
function Li(e, t) {
  const n = new ti();
  return ((n.key = e), t && Za(n, t), n);
}
function Vi(e, t, n) {
  t.keys &&
    Ps(t.keys, (r) => {
      (e[r] || (e[r] = n(r)))._prepareNode(t);
    });
}
function $i(e, t) {
  Ps(t, (t) => {
    Vi(e.springs, t, (t) => Li(t, e));
  });
}
function Di(e, t) {
  const n = ks.fun(e),
    [[r], s] = (function (e, t, n) {
      const r = ks.fun(t) && t;
      r && !n && (n = []);
      const s = (0, ko.useMemo)(() => (r || 3 == arguments.length ? li() : void 0), []),
        a = (0, ko.useRef)(0),
        o = Ja(),
        i = (0, ko.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = Oi(e, t);
              return a.current > 0 && !i.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? Ii(e, t)
                : new Promise((r) => {
                    (Fi(e, n),
                      i.queue.push(() => {
                        r(Ii(e, t));
                      }),
                      o());
                  });
            },
          }),
          [],
        ),
        l = (0, ko.useRef)([...i.ctrls]),
        c = [],
        u = eo(e) || 0;
      function d(e, n) {
        for (let s = e; s < n; s++) {
          const e = l.current[s] || (l.current[s] = new ai(null, i.flush)),
            n = r ? r(s, e) : t[s];
          n && (c[s] = Ri(n));
        }
      }
      ((0, ko.useMemo)(() => {
        (Ps(l.current.slice(e, u), (e) => {
          (yi(e, s), e.stop(!0));
        }),
          (l.current.length = e),
          d(u, e));
      }, [e]),
        (0, ko.useMemo)(() => {
          d(0, Math.min(u, e));
        }, n));
      const h = l.current.map((e, t) => Oi(e, c[t])),
        m = (0, ko.useContext)(oi),
        f = m !== eo(m) && vi(m);
      (ja(() => {
        (a.current++, (i.ctrls = l.current));
        const { queue: e } = i;
        (e.length && ((i.queue = []), Ps(e, (e) => e())),
          Ps(l.current, (e, t) => {
            (s?.add(e), f && e.start({ default: m }));
            const n = c[t];
            n && (wi(e, n.ref), e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        Ma(() => () => {
          Ps(i.ctrls, (e) => e.stop(!0));
        }));
      const p = h.map((e) => ({ ...e }));
      return s ? [p, s] : p;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [r, s] : r;
}
function zi(e, t, n) {
  const r = ks.fun(t) && t,
    {
      reset: s,
      sort: a,
      trail: o = 0,
      expires: i = !0,
      exitBeforeEnter: l = !1,
      onDestroyed: c,
      ref: u,
      config: d,
    } = r ? r() : t,
    h = (0, jo.useMemo)(() => (r || 3 == arguments.length ? li() : void 0), []),
    m = Es(e),
    f = [],
    p = (0, jo.useRef)(null),
    g = s ? null : p.current;
  (ja(() => {
    p.current = f;
  }),
    Ma(
      () => (
        Ps(f, (e) => {
          (h?.add(e.ctrl), (e.ctrl.ref = h));
        }),
        () => {
          Ps(p.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), yi(e.ctrl, h), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const b = (function (e, { key: t, keys: n = t }, r) {
      if (null === n) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const n = r && r.find((n) => n.item === e && "leave" !== n.phase && !t.has(n));
          return n ? (t.add(n), n.key) : di++;
        });
      }
      return ks.und(n) ? e : ks.fun(n) ? e.map(n) : Es(n);
    })(m, r ? r() : t, g),
    v = (s && p.current) || [];
  ja(() =>
    Ps(v, ({ ctrl: e, item: t, key: n }) => {
      (yi(e, h), pi(c, t, n));
    }),
  );
  const _ = [];
  if (
    (g &&
      Ps(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), v.push(e))
          : ~(t = _[t] = b.indexOf(e.key)) && (f[t] = e);
      }),
    Ps(m, (e, t) => {
      f[t] ||
        ((f[t] = { key: b[t], item: e, phase: "mount", ctrl: new ai() }), (f[t].ctrl.item = e));
    }),
    _.length)
  ) {
    let e = -1;
    const { leave: n } = r ? r() : t;
    Ps(_, (t, r) => {
      const s = g[r];
      ~t ? ((e = f.indexOf(s)), (f[e] = { ...s, item: m[t] })) : n && f.splice(++e, 0, s);
    });
  }
  ks.fun(a) && f.sort((e, t) => a(e.item, t.item));
  let y = -o;
  const w = Ja(),
    x = Io(t),
    k = /* @__PURE__ */ new Map(),
    P = (0, jo.useRef)(/* @__PURE__ */ new Map()),
    E = (0, jo.useRef)(!1);
  Ps(f, (e, n) => {
    const s = e.key,
      a = e.phase,
      c = r ? r() : t;
    let h, m;
    const f = pi(c.delay || 0, s);
    if ("mount" == a) ((h = c.enter), (m = "enter"));
    else {
      const e = b.indexOf(s) < 0;
      if ("leave" != a)
        if (e) ((h = c.leave), (m = "leave"));
        else {
          if (!(h = c.update)) return;
          m = "update";
        }
      else {
        if (e) return;
        ((h = c.enter), (m = "enter"));
      }
    }
    if (((h = pi(h, e.item, n)), (h = ks.obj(h) ? gi(h) : { to: h }), !h.config)) {
      const t = d || x.config;
      h.config = pi(t, e.item, n, m);
    }
    y += o;
    const v = { ...x, delay: f + y, ref: u, immediate: c.immediate, reset: !1, ...h };
    if ("enter" == m && ks.und(v.from)) {
      const s = r ? r() : t;
      v.from = pi(ks.und(s.initial) || g ? s.from : s.initial, e.item, n);
    }
    const { onResolve: _ } = v;
    v.onResolve = (e) => {
      pi(_, e);
      const t = p.current,
        n = t.find((e) => e.key === s);
      if (n && (!e.cancelled || "update" == n.phase) && n.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == n.phase) {
          const t = pi(i, n.item);
          if (!1 !== t) {
            const r = !0 === t ? 0 : t;
            if (((n.expired = !0), !e && r > 0))
              return void (r <= 2147483647 && (n.expirationId = setTimeout(w, r)));
          }
        }
        e && t.some((e) => e.expired) && (P.current.delete(n), l && (E.current = !0), w());
      }
    };
    const C = Oi(e.ctrl, v);
    "leave" === m && l
      ? P.current.set(e, { phase: m, springs: C, payload: v })
      : k.set(e, { phase: m, springs: C, payload: v });
  });
  const C = (0, jo.useContext)(oi),
    S = C !== eo(C) && vi(C);
  (ja(() => {
    S &&
      Ps(f, (e) => {
        e.ctrl.start({ default: C });
      });
  }, [C]),
    Ps(k, (e, t) => {
      if (P.current.size) {
        const e = f.findIndex((e) => e.key === t.key);
        f.splice(e, 1);
      }
    }),
    ja(
      () => {
        Ps(P.current.size ? P.current : k, ({ phase: e, payload: t }, n) => {
          const { ctrl: r } = n;
          ((n.phase = e),
            h?.add(r),
            S && "enter" == e && r.start({ default: C }),
            t &&
              (wi(r, t.ref),
              (!r.ref && !h) || E.current
                ? (r.start(t), E.current && (E.current = !1))
                : r.update(t)));
        });
      },
      s ? void 0 : n,
    ));
  const j = (e) =>
    /* @__PURE__ */ So.createElement(
      So.Fragment,
      null,
      f.map((t, n) => {
        const { springs: r } = k.get(t) || t.ctrl,
          s = e({ ...r }, t.item, t, n);
        return s && s.type
          ? /* @__PURE__ */ So.createElement(s.type, {
              ...s.props,
              key: ks.str(t.key) || ks.num(t.key) ? t.key : t.ctrl.id,
              ref: s.ref,
            })
          : s;
      }),
    );
  return h ? [j, h] : j;
}
function Bi(e) {
  return !1 !== e.idle;
}
function qi(e) {
  return !e.size || Array.from(e).every(Bi);
}
function Ui(e) {
  e.idle ||
    ((e.idle = !0),
    Ps(io(e), (e) => {
      e.done = !0;
    }),
    Ga(e, { type: "idle", parent: e }));
}
var Xi,
  Hi,
  Wi,
  Qi,
  Gi,
  Zi,
  Ki,
  Yi,
  Ji,
  el,
  tl,
  nl,
  rl,
  sl,
  al,
  ol = l(() => {
    var e, t;
    (yo(),
      (ko = /* @__PURE__ */ u(lr(), 1)),
      mi(),
      (Po = /* @__PURE__ */ u(lr(), 1)),
      (Eo = /* @__PURE__ */ u(lr(), 1)),
      (Co = /* @__PURE__ */ u(lr(), 1)),
      (So = /* @__PURE__ */ u(lr(), 1)),
      (jo = /* @__PURE__ */ u(lr(), 1)),
      /* @__PURE__ */ u(lr(), 1),
      fi(),
      (Ro = (e, t) => !0 === e || !!(t && e && (ks.fun(e) ? e(t) : Es(e).includes(t)))),
      (Mo = (e, t) => (ks.obj(e) ? t && e[t] : e)),
      (No = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (Ao = (e) => e),
      (Io = (e, t = Ao) => {
        let n = To;
        e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
        const r = {};
        for (const s of n) {
          const n = t(e[s], s);
          ks.und(n) || (r[s] = n);
        }
        return r;
      }),
      (To = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (Oo = {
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
      (Fo = {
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
        easing: aa.linear,
        clamp: !1,
      }),
      (Lo = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, Fo));
        }
      }),
      (Vo = []),
      ($o = class {
        constructor() {
          ((this.changed = !1),
            (this.values = Vo),
            (this.toValues = null),
            (this.fromValues = Vo),
            (this.config = new Lo()),
            (this.immediate = !1));
        }
      }),
      (Do = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? qo(e.get())
            : t.every((e) => e.noop)
              ? zo(e.get())
              : Bo(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (zo = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (Bo = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n })),
      (qo = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      (Uo = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (Xo = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (Ho = (e) => e instanceof Qo),
      (Wo = 1),
      (Qo = class extends da {
        constructor() {
          (super(...arguments), (this.id = Wo++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = ao(this);
          return e && e.getValue();
        }
        to(...e) {
          return ws.to(this, e);
        }
        interpolate(...e) {
          return (
            Ca(`${Pa}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            ws.to(this, e)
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
          Ga(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || Vs.sort(this), Ga(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (Go = Symbol.for("SpringPhase")),
      (Zo = (e) => (1 & e[Go]) > 0),
      (Ko = (e) => (2 & e[Go]) > 0),
      (Yo = (e) => (4 & e[Go]) > 0),
      (Jo = (e, t) => (t ? (e[Go] |= 3) : (e[Go] &= -3))),
      (ei = (e, t) => (t ? (e[Go] |= 4) : (e[Go] &= -5))),
      (ti = class extends Qo {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new $o()),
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
            !ks.und(e) || !ks.und(t))
          ) {
            const n = ks.obj(e) ? { ...e } : { ...t, from: e };
            (ks.und(n.default) && (n.default = !0), this.start(n));
          }
        }
        get idle() {
          return !(Ko(this) || this._state.asyncTo) || Yo(this);
        }
        get goal() {
          return ca(this.animation.to);
        }
        get velocity() {
          const e = ao(this);
          return e instanceof co
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return Zo(this);
        }
        get isAnimating() {
          return Ko(this);
        }
        get isPaused() {
          return Yo(this);
        }
        get isDelayed() {
          return this._state.delayed;
        }
        advance(e) {
          let t = !0,
            n = !1;
          const r = this.animation;
          let { toValues: s } = r;
          const { config: a } = r,
            o = io(r.to);
          (!o && la(r.to) && (s = Es(ca(r.to))),
            r.values.forEach((i, l) => {
              if (i.done) return;
              const c = i.constructor == uo ? 1 : o ? o[l].lastPosition : s[l];
              let u = r.immediate,
                d = c;
              if (!u) {
                if (((d = i.lastPosition), a.tension <= 0)) return void (i.done = !0);
                let t = (i.elapsedTime += e);
                const n = r.fromValues[l],
                  s =
                    null != i.v0 ? i.v0 : (i.v0 = ks.arr(a.velocity) ? a.velocity[l] : a.velocity);
                let o;
                const h = a.precision || (n == c ? 0.005 : Math.min(1, 0.001 * Math.abs(c - n)));
                if (ks.und(a.duration))
                  if (a.decay) {
                    const e = !0 === a.decay ? 0.998 : a.decay,
                      r = Math.exp(-(1 - e) * t);
                    ((d = n + (s / (1 - e)) * (1 - r)),
                      (u = Math.abs(i.lastPosition - d) <= h),
                      (o = s * r));
                  } else {
                    o = null == i.lastVelocity ? s : i.lastVelocity;
                    const t = a.restVelocity || h / 10,
                      r = a.clamp ? 0 : a.bounce,
                      l = !ks.und(r),
                      m = n == c ? i.v0 > 0 : n < c;
                    let f,
                      p = !1;
                    const g = 1,
                      b = Math.ceil(e / g);
                    for (
                      let e = 0;
                      e < b && ((f = Math.abs(o) > t), f || ((u = Math.abs(c - d) <= h), !u));
                      ++e
                    ) {
                      l && ((p = d == c || d > c == m), p && ((o = -o * r), (d = c)));
                      ((o +=
                        ((1e-6 * -a.tension * (d - c) + 0.001 * -a.friction * o) / a.mass) * g),
                        (d += o * g));
                    }
                  }
                else {
                  let r = 1;
                  (a.duration > 0 &&
                    (this._memoizedDuration !== a.duration &&
                      ((this._memoizedDuration = a.duration),
                      i.durationProgress > 0 &&
                        ((i.elapsedTime = a.duration * i.durationProgress),
                        (t = i.elapsedTime += e))),
                    (r = (a.progress || 0) + t / this._memoizedDuration),
                    (r = r > 1 ? 1 : r < 0 ? 0 : r),
                    (i.durationProgress = r)),
                    (d = n + a.easing(r) * (c - n)),
                    (o = (d - i.lastPosition) / e),
                    (u = 1 == r));
                }
                ((i.lastVelocity = o),
                  Number.isNaN(d) && (console.warn("Got NaN while animating:", this), (u = !0)));
              }
              (o && !o[l].done && (u = !1),
                u ? (i.done = !0) : (t = !1),
                i.setValue(d, a.round) && (n = !0));
            }));
          const i = ao(this),
            l = i.getValue();
          if (t) {
            const e = ca(r.to);
            ((l === e && !n) || a.decay
              ? n && a.decay && this._onChange(l)
              : (i.setValue(e), this._onChange(e)),
              this._stop());
          } else n && this._onChange(l);
        }
        set(e) {
          return (
            zr.batchedUpdates(() => {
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
          if (Ko(this)) {
            const { to: e, config: t } = this.animation;
            zr.batchedUpdates(() => {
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
            ks.und(e)
              ? ((n = this.queue || []), (this.queue = []))
              : (n = [ks.obj(e) ? e : { ...t, to: e }]),
            Promise.all(n.map((e) => this._update(e))).then((e) => Do(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            Ei(this._state, e && this._lastCallId),
            zr.batchedUpdates(() => this._stop(t, e)),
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
          let { to: n, from: r } = e;
          ((n = ks.obj(n) ? n[t] : n),
            (null == n || _i(n)) && (n = void 0),
            (r = ks.obj(r) ? r[t] : r),
            null == r && (r = void 0));
          const s = { to: n, from: r };
          return (
            Zo(this) ||
              (e.reverse && ([n, r] = [r, n]),
              (r = ca(r)),
              ks.und(r) ? ao(this) || this._set(n) : this._set(r)),
            s
          );
        }
        _update({ ...e }, t) {
          const { key: n, defaultProps: r } = this;
          (e.default &&
            Object.assign(
              r,
              Io(e, (e, t) => (/^on/.test(t) ? Mo(e, n) : e)),
            ),
            Ni(this, e, "onProps"),
            Ai(this, "onProps", e, this));
          const s = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const a = this._state;
          return ki(++this._lastCallId, {
            key: n,
            props: e,
            defaultProps: r,
            state: a,
            actions: {
              pause: () => {
                Yo(this) ||
                  (ei(this, !0),
                  Cs(a.pauseQueue),
                  Ai(this, "onPause", Bo(this, Ci(this, this.animation.to)), this));
              },
              resume: () => {
                Yo(this) &&
                  (ei(this, !1),
                  Ko(this) && this._resume(),
                  Cs(a.resumeQueue),
                  Ai(this, "onResume", Bo(this, Ci(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, s),
            },
          }).then((n) => {
            if (e.loop && n.finished && (!t || !n.noop)) {
              const t = Si(e);
              if (t) return this._update(t, !0);
            }
            return n;
          });
        }
        _merge(e, t, n) {
          if (t.cancel) return (this.stop(!0), n(qo(this)));
          const r = !ks.und(e.to),
            s = !ks.und(e.from);
          if (r || s) {
            if (!(t.callId > this._lastToId)) return n(qo(this));
            this._lastToId = t.callId;
          }
          const { key: a, defaultProps: o, animation: i } = this,
            { to: l, from: c } = i;
          let { to: u = l, from: d = c } = e;
          (!s || r || (t.default && !ks.und(u)) || (u = d), t.reverse && ([u, d] = [d, u]));
          const h = !Ta(d, c);
          (h && (i.from = d), (d = ca(d)));
          const m = !Ta(u, l);
          m && this._focus(u);
          const f = _i(t.to),
            { config: p } = i,
            { decay: g, velocity: b } = p;
          ((r || s) && (p.velocity = 0),
            t.config &&
              !f &&
              (function (e, t, n) {
                (n && (xi((n = { ...n }), t), (t = { ...n, ...t })), xi(e, t), Object.assign(e, t));
                for (const o in Fo) null == e[o] && (e[o] = Fo[o]);
                let { frequency: r, damping: s } = e;
                const { mass: a } = e;
                ks.und(r) ||
                  (r < 0.01 && (r = 0.01),
                  s < 0 && (s = 0),
                  (e.tension = Math.pow((2 * Math.PI) / r, 2) * a),
                  (e.friction = (4 * Math.PI * s * a) / r));
              })(p, pi(t.config, a), t.config !== o.config ? pi(o.config, a) : void 0));
          let v = ao(this);
          if (!v || ks.und(u)) return n(Bo(this, !0));
          const _ = ks.und(t.reset) ? s && !t.default : !ks.und(d) && Ro(t.reset, a),
            y = _ ? d : this.get(),
            w = bi(u),
            x = ks.num(w) || ks.arr(w) || Ya(w),
            k = !f && (!x || Ro(o.immediate || t.immediate, a));
          if (m) {
            const e = xo(u);
            if (e !== v.constructor) {
              if (!k)
                throw Error(
                  `Cannot animate between ${v.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              v = this._set(w);
            }
          }
          const P = v.constructor;
          let E = la(u),
            C = !1;
          if (!E) {
            const e = _ || (!Zo(this) && h);
            ((m || e) && ((C = Ta(bi(y), w)), (E = !C)),
              ((Ta(i.immediate, k) || k) && Ta(p.decay, g) && Ta(p.velocity, b)) || (E = !0));
          }
          if (
            (C && Ko(this) && (i.changed && !_ ? (E = !0) : E || this._stop(l)),
            !f &&
              ((E || la(l)) &&
                ((i.values = v.getPayload()), (i.toValues = la(u) ? null : P == uo ? [1] : Es(w))),
              i.immediate != k && ((i.immediate = k), k || _ || this._set(l)),
              E))
          ) {
            const { onRest: e } = i;
            Ps(ni, (e) => Ni(this, t, e));
            const r = Bo(this, Ci(this, l));
            (Cs(this._pendingCalls, r),
              this._pendingCalls.add(n),
              i.changed &&
                zr.batchedUpdates(() => {
                  ((i.changed = !_), e?.(r, this), _ ? pi(o.onRest, r) : i.onStart?.(r, this));
                }));
          }
          (_ && this._set(y),
            f
              ? n(Pi(t.to, t, this._state, this))
              : E
                ? this._start()
                : Ko(this) && !m
                  ? this._pendingCalls.add(n)
                  : n(zo(y)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (ua(this) && this._detach(), (t.to = e), ua(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (la(t) && (Za(t, this), Ho(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          la(e) && Ka(e, this);
        }
        _set(e, t = !0) {
          const n = ca(e);
          if (!ks.und(n)) {
            const e = ao(this);
            if (!e || !Ta(n, e.getValue())) {
              const r = xo(n);
              (e && e.constructor == r ? e.setValue(n) : oo(this, r.create(n)),
                e &&
                  zr.batchedUpdates(() => {
                    this._onChange(n, t);
                  }));
            }
          }
          return ao(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), Ai(this, "onStart", Bo(this, Ci(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), pi(this.animation.onChange, e, this)),
            pi(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (ao(this).reset(ca(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            Ko(this) || (Jo(this, !0), Yo(this) || this._resume()));
        }
        _resume() {
          ws.skipAnimation ? this.finish() : Vs.start(this);
        }
        _stop(e, t) {
          if (Ko(this)) {
            Jo(this, !1);
            const n = this.animation;
            (Ps(n.values, (e) => {
              e.done = !0;
            }),
              n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
              Ga(this, { type: "idle", parent: this }));
            const r = t ? qo(this.get()) : Bo(this.get(), Ci(this, e ?? n.to));
            (Cs(this._pendingCalls, r),
              n.changed && ((n.changed = !1), Ai(this, "onRest", r, this)));
          }
        }
      }),
      (ni = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (ri = ["onStart", "onChange", "onRest"]),
      (si = 1),
      (ai = class {
        constructor(e, t) {
          ((this.id = si++),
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
            ks.und(n) || this.springs[t].set(n);
          }
        }
        update(e) {
          return (e && this.queue.push(ji(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = Es(e).map(ji)) : (this.queue = []),
            this._flush ? this._flush(this, t) : ($i(this, t), Ii(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const n = this.springs;
            Ps(Es(t), (t) => n[t].stop(!!e));
          } else (Ei(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (ks.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            Ps(Es(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (ks.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            Ps(Es(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          Oa(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: n } = this._events,
            r = this._active.size > 0,
            s = this._changed.size > 0;
          ((r && !this._started) || (s && !this._started)) &&
            ((this._started = !0),
            Fa(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const a = !r && this._started,
            o = s || (a && n.size) ? this.get() : null;
          (s &&
            t.size &&
            Fa(t, ([e, t]) => {
              ((t.value = o), e(t, this, this._item));
            }),
            a &&
              ((this._started = !1),
              Fa(n, ([e, t]) => {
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
          zr.onFrame(this._onFrame);
        }
      }),
      (e = oi =
        ({ children: e, ...t }) => {
          const n = (0, Eo.useContext)(ii),
            r = t.pause || !!n.pause,
            s = t.immediate || !!n.immediate;
          t = (function (e, t) {
            const [n] = (0, bs.useState)(() => ({ inputs: t, result: e() })),
              r = (0, bs.useRef)(),
              s = r.current;
            let a = s;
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
              (0, bs.useEffect)(() => {
                ((r.current = a), s == n && (n.inputs = n.result = void 0));
              }, [a]),
              a.result
            );
          })(() => ({ pause: r, immediate: s }), [r, s]);
          const { Provider: a } = ii; /* @__PURE__ */
          return Po.createElement(a, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, Po.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (ii = e),
      (oi.Provider = ii.Provider),
      (oi.Consumer = ii.Consumer),
      (li = () => {
        const e = [],
          t = function (t) {
            Sa(
              `${Pa}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const r = [];
            return (
              Ps(e, (e, s) => {
                if (ks.und(t)) r.push(e.start());
                else {
                  const a = n(t, e, s);
                  a && r.push(e.start(a));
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
            return (Ps(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (Ps(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            Ps(e, (e, n) => {
              const r = ks.fun(t) ? t(n, e) : t;
              r && e.set(r);
            });
          }),
          (t.start = function (t) {
            const n = [];
            return (
              Ps(e, (e, r) => {
                if (ks.und(t)) n.push(e.start());
                else {
                  const s = this._getProps(t, e, r);
                  s && n.push(e.start(s));
                }
              }),
              n
            );
          }),
          (t.stop = function () {
            return (Ps(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (Ps(e, (e, n) => e.update(this._getProps(t, e, n))), this);
          }));
        const n = function (e, t, n) {
          return ks.fun(e) ? e(n, t) : e;
        };
        return ((t._getProps = n), t);
      }),
      (ci = () => li()),
      (ui = () => (0, Co.useState)(ci)[0]),
      (di = 1),
      (hi = class extends Qo {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = Ks(...t)));
          const n = this._get(),
            r = xo(n);
          oo(this, r.create(n));
        }
        advance(e) {
          const t = this._get();
          (Ta(t, this.get()) || (ao(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && qi(this._active) && Ui(this));
        }
        _get() {
          const e = ks.arr(this.source) ? this.source.map(ca) : Es(ca(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !qi(this._active) &&
            ((this.idle = !1),
            Ps(io(this), (e) => {
              e.done = !1;
            }),
            ws.skipAnimation
              ? (zr.batchedUpdates(() => this.advance()), Ui(this))
              : Vs.start(this));
        }
        _attach() {
          let e = 1;
          (Ps(Es(this.source), (t) => {
            (la(t) && Za(t, this),
              Ho(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (Ps(Es(this.source), (e) => {
            la(e) && Ka(e, this);
          }),
            this._active.clear(),
            Ui(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = Es(this.source).reduce(
                  (e, t) => Math.max(e, (Ho(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      ws.assign({ createStringInterpolator: ka, to: (e, t) => new hi(e, t) }),
      Vs.advance);
  }),
  il = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function ll(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || Hi.test(e) || (Qi.hasOwnProperty(e) && Qi[e])
      ? ("" + t).trim()
      : t + "px";
}
function cl(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: r, style: s, children: a, scrollTop: o, scrollLeft: i, viewBox: l, ...c } = t,
    u = Object.values(c),
    d = Object.keys(c).map((t) =>
      n || e.hasAttribute(t)
        ? t
        : Wi[t] || (Wi[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== a && (e.textContent = a);
  for (const h in s)
    if (s.hasOwnProperty(h)) {
      const t = ll(h, s[h]);
      Hi.test(h) ? e.style.setProperty(h, t) : (e.style[h] = t);
    }
  (d.forEach((t, n) => {
    e.setAttribute(t, u[n]);
  }),
    void 0 !== r && (e.className = r),
    void 0 !== o && (e.scrollTop = o),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var ul,
  dl,
  hl = l(() => {
    (ol(),
      (Xi = il()),
      yo(),
      mi(),
      ol(),
      (Hi = /^--/),
      (Wi = {}),
      (Qi = {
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
      (Gi = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (Zi = ["Webkit", "Ms", "Moz", "O"]),
      (Qi = Object.keys(Qi).reduce((e, t) => (Zi.forEach((n) => (e[Gi(n, t)] = e[t])), e), Qi)),
      (Ki = /^(matrix|translate|scale|rotate|skew)/),
      (Yi = /^(translate)/),
      (Ji = /^(rotate|skew)/),
      (el = (e, t) => (ks.num(e) && 0 !== e ? e + t : e)),
      (tl = (e, t) =>
        ks.arr(e) ? e.every((e) => tl(e, t)) : ks.num(e) ? e === t : parseFloat(e) === t),
      (nl = class extends mo {
        constructor({ x: e, y: t, z: n, ...r }) {
          const s = [],
            a = [];
          ((e || t || n) &&
            (s.push([e || 0, t || 0, n || 0]),
            a.push((e) => [`translate3d(${e.map((e) => el(e, "px")).join(",")})`, tl(e, 0)])),
            Oa(r, (e, t) => {
              if ("transform" === t) (s.push([e || ""]), a.push((e) => [e, "" === e]));
              else if (Ki.test(t)) {
                if ((delete r[t], ks.und(e))) return;
                const n = Yi.test(t) ? "px" : Ji.test(t) ? "deg" : "";
                (s.push(Es(e)),
                  a.push(
                    "rotate3d" === t
                      ? ([e, t, r, s]) => [`rotate3d(${e},${t},${r},${el(s, n)})`, tl(s, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => el(e, n)).join(",")})`,
                          tl(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            s.length && (r.transform = new rl(s, a)),
            super(r));
        }
      }),
      (rl = class extends da {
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
            Ps(this.inputs, (n, r) => {
              const s = ca(n[0]),
                [a, o] = this.transforms[r](ks.arr(s) ? s : n.map(ca));
              ((e += " " + a), (t = t && o));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && Ps(this.inputs, (e) => Ps(e, (e) => la(e) && Za(e, this)));
        }
        observerRemoved(e) {
          0 == e && Ps(this.inputs, (e) => Ps(e, (e) => la(e) && Ka(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), Ga(this, e));
        }
      }),
      (sl = [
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
      ws.assign({
        batchedUpdates: Xi.unstable_batchedUpdates,
        createStringInterpolator: ka,
        colors: Ds,
      }),
      (al = vo(sl, {
        applyAnimatedValues: cl,
        createAnimatedStyle: (e) => new nl(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
      }).animated));
  }),
  ml = l(() => {
    (hl(), /* @__PURE__ */ u(lr(), 1), Jn());
  }),
  fl = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  pl = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  }),
  gl = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  bl = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  });
function vl() {
  const e = (0, ul.useRef)(dl);
  return (
    Vr(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, ul.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = dl), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = dl));
        },
        get isRunning() {
          return e.current !== dl;
        },
      }),
      [],
    )
  );
}
var _l,
  yl,
  wl = l(() => {
    ((ul = /* @__PURE__ */ u(lr(), 1)), Yr(), (dl = 0));
  }),
  xl = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  });
var kl,
  Pl,
  El,
  Cl,
  Sl = l(() => {
    ((_l = /* @__PURE__ */ u(lr(), 1)), Yr(), (yl = 0));
  }),
  jl = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Rl = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  }),
  Ml = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Nl = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  Al = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  }),
  Il = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  }),
  Tl = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Ar());
  }),
  Ol = l(() => {
    (Jn(), gl());
  }),
  Fl = l(() => {
    (ne(), /* @__PURE__ */ u(lr(), 1), Jn());
  }),
  Ll = l(() => {
    (hl(), /* @__PURE__ */ u(lr(), 1));
  });
function Vl({ alert: e, body: n, header: r, note: s, hasHtmlContent: a, disabled: o }) {
  const i = t.resolve("views");
  return (function ({
    resId: e = El,
    contentId: t,
    decoratorId: n,
    disabled: r,
    args: s,
    showDelay: a = 400,
  }) {
    const o = (0, kl.useRef)({ status: Cl.idle, resId: e, timeoutId: 0 }),
      [i, l] = (0, kl.useMemo)(() => {
        let i = null;
        function l() {
          r ||
            ("display" === o.current.status &&
              (He.tooltip.hide(e, t, n), (o.current.status = Cl.idle)),
            (o.current.status = Cl.await),
            window.clearTimeout(o.current.timeoutId),
            (o.current.timeoutId = window.setTimeout(c, a)));
        }
        function c() {
          ((o.current.status = Cl.display), He.tooltip.open(e, t, n, s), i && Pl.set(i, d));
        }
        function u() {
          if (
            (window.clearTimeout(o.current.timeoutId),
            o.current.status === Cl.display && He.tooltip.hide(e, t, n),
            (o.current.status = Cl.idle),
            i)
          ) {
            Pl.delete(i);
            let e = i.parentElement;
            for (; e && !Pl.has(e);) e = e.parentElement;
            (e && Pl.get(e).show(), (i = null));
          }
        }
        const d = {
          hide: u,
          show: c,
          rerun: function () {
            o.current.status !== Cl.idle && (r ? d.hide() : l());
          },
        };
        return [
          d,
          {
            onMouseEnter: (e) => {
              ((i = e?.currentTarget), l());
            },
            onMouseLeave: r ? Tt : u,
            onClick: r ? Tt : u,
          },
        ];
      }, [s, t, n, r, e, a]);
    return (
      (0, kl.useEffect)(() => {
        i.rerun();
      }, [i]),
      Vr(Mr(i.hide)),
      l
    );
  })({
    disabled: o,
    contentId: i.read((e) =>
      a
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, kl.useMemo)(() => ({ body: n, header: r, note: s, alert: e }), [e, n, r, s]),
  });
}
var $l = l(() => {
    (ne(),
      (kl = /* @__PURE__ */ u(lr(), 1)),
      Jn(),
      Ar(),
      Yr(),
      (Pl = /* @__PURE__ */ new WeakMap()),
      (El = 0),
      (Cl = { await: "await", idle: "idle", display: "display" }));
  }),
  Dl = l(() => {
    ne();
  });
function zl(e) {
  return () => {
    Le.sound(e);
  };
}
var Bl,
  ql,
  Ul,
  Xl,
  Hl = l(() => {
    (Jn(), Wl());
  }),
  Wl = l(() => {
    (Hl(),
      (Bl = {
        click: zl("play"),
        "hot-key": zl("play"),
        "mouse-enter": zl("highlight"),
        increaseAmount: zl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: zl("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: zl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: zl("gui_hangar_progressbar_pointer_drag"),
        close: zl("cancelcloseno"),
        "show-context-menu": zl("tabb"),
        progressSimple: zl("gui_hangar_progressbar_simple"),
        increaseDelta: zl("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: zl("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: zl("gui_hangar_progressbar_delta_max"),
        pointerGrab: zl("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: zl("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function Ql({ severity: e, overrides: t, silent: n = !1, children: r }) {
  const s = (0, ql.useMemo)(() => ({ ...Bl, ...t }), [t]),
    a = (0, ql.useMemo)(
      () => ({
        play: function (t, r) {
          if (n) return;
          const a = s[t];
          if (!a) return (void 0 !== e && p(`There is no sound for event: ${t}`, e), void Te(t));
          a(r);
        },
        settings: { plays: s, severity: e, silent: n },
      }),
      [s, e, n],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, Ul.jsx)(Xl.Provider, { value: a, children: r });
}
function Gl() {
  const e = (0, ql.useContext)(Xl);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var Zl,
  Kl,
  Yl,
  Jl,
  ec,
  tc,
  nc,
  rc,
  sc,
  ac = l(() => {
    (b(),
      (ql = /* @__PURE__ */ u(lr())),
      Jn(),
      Wl(),
      (Ul = ur()),
      (Xl = (0, ql.createContext)(null)));
  }),
  oc = l(() => {
    (ac(), Hl(), Wl());
  }),
  ic = l(() => {
    (ne(), /* @__PURE__ */ u(lr(), 1), oc(), Jn());
  }),
  lc = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  cc = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  uc = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn());
  }),
  dc = l(() => {
    /* @__PURE__ */ (u(lr(), 1), jr());
  }),
  hc = l(() => {
    /* @__PURE__ */ (u(lr(), 1), Jn(), Ar(), bl());
  }),
  mc = l(() => {
    Lr();
  }),
  fc = l(() => {
    /* @__PURE__ */ u(lr(), 1);
  }),
  pc = l(() => {
    (Er(),
      Cr(),
      Sr(),
      jr(),
      Rr(),
      Tr(),
      Or(),
      Fr(),
      Ar(),
      Lr(),
      Jr(),
      es(),
      ts(),
      as(),
      os(),
      is(),
      Yr(),
      ml(),
      fl(),
      pl(),
      gl(),
      Ir(),
      bl(),
      wl(),
      xl(),
      Sl(),
      jl(),
      Rl(),
      Ml(),
      Nl(),
      Al(),
      Il(),
      Tl(),
      Ol(),
      Fl(),
      Ll(),
      $l(),
      Dl(),
      ic(),
      lc(),
      cc(),
      uc(),
      dc(),
      hc(),
      mc(),
      fc());
  }),
  gc = l(() => {
    Zl = { base: "TruncateText_dcb41d92" };
  }),
  bc = l(() => {
    ((Kl = /* @__PURE__ */ u(lr(), 1)),
      Jn(),
      Pr(),
      pc(),
      gc(),
      (Yl = ur()),
      (Jl = (0, Kl.forwardRef)(function (
        {
          text: e,
          tooltipParams: t,
          className: n,
          onMouseEnter: r,
          onMouseLeave: s,
          onClick: a,
          ...o
        },
        i,
      ) {
        const l = Vl({ header: t?.header, body: t?.body || e }),
          c = (0, Kl.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, Yl.jsx)("div", {
          ...o,
          ref: br([i, c]),
          className: ae(Zl.base, n),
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
            (a?.(e), l.onClick());
          },
          children: e,
        });
      })));
  }),
  vc = l(() => {
    bc();
  }),
  _c = l(() => {
    (ie(),
      (ec = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (tc = ae),
      (nc = (e, t) => (n) => {
        var r;
        if (null == (null == t ? void 0 : t.variants))
          return tc(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
        const { variants: s, defaultVariants: a } = t,
          o = Object.keys(s).map((e) => {
            const t = null == n ? void 0 : n[e],
              r = null == a ? void 0 : a[e];
            if (null === t) return null;
            const o = ec(t) || ec(r);
            return s[e][o];
          }),
          i =
            n &&
            Object.entries(n).reduce((e, t) => {
              let [n, r] = t;
              return (void 0 === r || (e[n] = r), e);
            }, {});
        return tc(
          e,
          o,
          null == t || null === (r = t.compoundVariants) || void 0 === r
            ? void 0
            : r.reduce((e, t) => {
                let { class: n, className: r, ...s } = t;
                return Object.entries(s).every((e) => {
                  let [t, n] = e;
                  return Array.isArray(n) ? n.includes({ ...a, ...i }[t]) : { ...a, ...i }[t] === n;
                })
                  ? [...e, n, r]
                  : e;
              }, []),
          null == n ? void 0 : n.class,
          null == n ? void 0 : n.className,
        );
      }));
  });
function yc(e, t, n) {
  const r = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    s = r ? Object.keys(r) : [];
  if ("object" == typeof t) {
    const n = t,
      r = nc(n.className, n.cva),
      a = n.element,
      o = (0, rc.forwardRef)(function (e, t) {
        return (0, rc.createElement)(a, {
          ...("function" == typeof a ? e : wc(s, e)),
          ref: t,
          className: r(e),
        });
      });
    return ((o.displayName = e), n.cva && (o.cva = n.cva), o);
  }
  const a = nc(t, n),
    o = (0, rc.forwardRef)(function (t, n) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, sc.jsx)("div", { "data-name": e, ...wc(s, t), ref: n, className: a(t) });
    });
  return ((o.displayName = e), n && (o.cva = n), o);
}
function wc(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const r of e) delete n[r];
  return n;
}
var xc,
  kc,
  Pc,
  Ec,
  Cc,
  Sc,
  jc,
  Rc,
  Mc,
  Nc,
  Ac,
  Ic,
  Tc,
  Oc = l(() => {
    (_c(), (rc = /* @__PURE__ */ u(lr(), 1)), (sc = ur()));
  }),
  Fc = l(() => {
    ((xc = tn()),
      Jn(),
      (kc = { deep: !1, equals: Ft }),
      (Pc = { cloneItem: !0 }),
      (Ec = { shallow: !1 }),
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
        constructor(e, t = Pc) {
          this.options = t;
          const n = {},
            r = e.keys();
          for (let s = 0; s < r.length; s++) {
            const t = r[s];
            n[t] = xc.observable.box(this.takeItem(e, t), kc);
          }
          ((this._keys = xc.observable.set(new Set(r))), (this._data = xc.observable.box(n, kc)));
        }
        update(e, t) {
          const n = this._data.get();
          for (let r = 0; r < t.length; r++) {
            const s = t[r],
              a = this.takeItem(e, s);
            s in n
              ? null === a
                ? (delete n[s], this._keys.delete(s), this.set(n))
                : n[s].set(a)
              : null !== a && ((n[s] = xc.observable.box(a, kc)), this._keys.add(s), this.set(n));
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
          return this.options.cloneItem ? Pt(n, Ec) : n;
        }
        set = (0, xc.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, xc.untracked)(() => this._data.get());
        }
      }));
  }),
  Lc = l(() => {
    ((Sc = /* @__PURE__ */ u(lr(), 1)),
      Jn(),
      ur(),
      (jc = (0, Sc.createContext)({ mode: "real" })),
      (Rc = () => (0, Sc.useContext)(jc)));
  });
function Vc(e, t, n) {
  const r = [];
  e.events.subscribersNotified.on(
    (0, Mc.action)(() => {
      for (const e of r) e();
      r.splice(0, r.length);
    }),
  );
  const s = (s, a, o = Ic) => {
      const i = Mc.observable.box(s(n(a)), o);
      return ("real" === t && e.subscribe((e) => r.push(() => i.set(s(e))), a), i);
    },
    a = (s, a) => {
      const o = new Cc(n(s), a);
      return ("real" === t && e.subscribe((e, t) => r.push(() => o.update(e, t)), s), o);
    },
    o = (s, a) => {
      const o = Mc.observable.box(n(s) ?? a, Ic);
      return ("real" === t && e.subscribe((e) => r.push(() => o.set(e)), s), o);
    };
  return {
    dict: a,
    dictRef: (e, t) => a(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => s(Pt, e),
    array: o,
    object: o,
    transform: s,
    primitives: (s, a) => {
      const o = n(a);
      if (Array.isArray(s)) {
        const n = s.reduce((e, t) => ((e[t] = Mc.observable.box(o[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
                s.forEach((t) => {
                  n[t].set(e[t]);
                }),
              );
            }, a),
          n
        );
      }
      {
        const n = Object.entries(s),
          i = n.reduce((e, [t, n]) => ((e[n] = Mc.observable.box(o[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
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
var $c,
  Dc,
  zc,
  Bc,
  qc,
  Uc,
  Xc,
  Hc,
  Wc,
  Qc,
  Gc,
  Zc,
  Kc,
  Yc,
  Jc,
  eu,
  tu,
  nu,
  ru,
  su,
  au,
  ou,
  iu,
  lu,
  cu,
  uu,
  du,
  hu,
  mu,
  fu,
  pu,
  gu,
  bu,
  vu,
  _u,
  yu,
  wu,
  xu = l(() => {
    ((Mc = tn()),
      (Nc = /* @__PURE__ */ u(lr(), 1)),
      Jn(),
      pc(),
      Fc(),
      Lc(),
      (Ac = ur()),
      Lc(),
      (Ic = { equals: Ft, deep: !1 }),
      (Tc =
        (e = "DataLayerProvider") =>
        (t, n, r) => {
          const s = (0, Nc.createContext)(null);
          function a(a) {
            const { mode: o, options: i, children: l, mocks: c } = a,
              u = Rc(),
              d = o ?? u.mode,
              h = c ?? u.mocks,
              m = (0, Nc.useRef)([]),
              f = r?.useRequires?.(),
              p = Mr((s, o, i) => {
                const l =
                    "real" !== s && i
                      ? (function (e, t) {
                          return {
                            subscribe: () => 0,
                            readSafeByPath: e,
                            readByPath: e,
                            createCallback: (n, r) => {
                              const s = e(bt(r, t));
                              return (...e) => {
                                s(n(...e));
                              };
                            },
                            createCallbackNoArgs: (n) => {
                              const r = e(bt(n, t));
                              return () => {
                                r();
                              };
                            },
                            dispose: () => {},
                            unsubscribe: () => {},
                            events: { subscribersNotified: new dt() },
                          };
                        })(i.getter, o)
                      : pt(o, { name: e }),
                  c = (e) => ("mocks" === s ? i?.getter(e, o) : l.readByPath(e)),
                  u = (e) => m.current.push(e),
                  d = "initial" in a && { initial: r?.initial?.(a.initial) },
                  h = t({
                    ...d,
                    mode: s,
                    readByPath: c,
                    requires: f,
                    externalModel: l,
                    observableModel: Vc(l, s, c),
                    cleanup: u,
                  }),
                  p = { ...d, mode: s, model: h, externalModel: l, cleanup: u, requires: f },
                  g = "mocks" === s && i?.controls ? i.controls(p) : {};
                return {
                  model: h,
                  controls: { ...n?.(p), ...g },
                  externalModel: l,
                  mode: s,
                  rootId: o?.rootId ?? 0,
                };
              }),
              g = (0, Nc.useRef)(!1),
              [b, v] = (0, Nc.useState)(d);
            (0, Nc.useEffect)(() => {
              v(d);
            }, [d]);
            const [_, y] = (0, Nc.useState)(() => p(b, i, h));
            return (
              (0, Nc.useEffect)(() => {
                g.current ? y(p(b, i, h)) : (g.current = !0);
              }, [p, h, b, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, Nc.useEffect)(
                () => () => {
                  (_.externalModel.dispose(), m.current.forEach((e) => e()));
                },
                [_],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, Ac.jsx)(s.Provider, { value: _, children: l })
            );
          }
          return (
            (a.displayName = e),
            [
              a,
              function () {
                const e = (0, Nc.useContext)(s);
                if (!e) throw new Error(`hook useModel must be used within a ${a.displayName}.`);
                return e;
              },
              { Context: s },
            ]
          );
        }));
  }),
  ku = l(() => {
    (hl(), /* @__PURE__ */ u(lr(), 1), ur());
  }),
  Pu = l(() => {
    ku();
  }),
  Eu = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  Cu = l(() => {
    (($c = tn()),
      (Dc = Eu()),
      Jn(),
      (zc = {
        model: (e, t) => (0, Dc.computedFn)(e, { equals: Ft, ...t }),
        primitive: Dc.computedFn,
        shallow: (e, t) => (0, Dc.computedFn)(e, { equals: $c.comparer.shallow, ...t }),
        structural: (e, t) => (0, Dc.computedFn)(e, { equals: $c.comparer.structural, ...t }),
      }));
  }),
  Su = l(() => {
    ((Bc = /* @__PURE__ */ u(lr(), 1)),
      Jn(),
      Pr(),
      (qc = ur()),
      (0, Bc.forwardRef)(function (e, t) {
        const n = (0, Bc.useRef)(null);
        return (
          (0, Bc.useEffect)(() => {
            const e = n.current;
            if (null !== e)
              return De.onHitTest((t) => {
                const n = e.getBoundingClientRect();
                return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, qc.jsx)("div", { ...e, ref: br([t, n]) })
        );
      }));
  }),
  ju = l(() => {
    /* @__PURE__ */ (u(lr(), 1), ur());
  }),
  Ru = l(() => {
    (xu(), pc(), Pu(), Cu(), Su(), ss(), Pr(), ju());
  }),
  Mu = l(() => {
    ((Uc = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (Xc = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  Nu = l(() => {
    Hc = { base: "HeadlessButton_df8536fc" };
  }),
  Au = l(() => {
    ((Wc = /* @__PURE__ */ u(lr())),
      Oc(),
      oc(),
      Nu(),
      (Qc = ur()),
      (Gc = yc("Button", { element: "button", className: Hc.base })),
      (Zc = (0, Wc.forwardRef)(function (
        {
          children: e,
          onClick: t,
          onMouseEnter: n,
          soundTarget: r,
          disabled: s = !1,
          silent: a = !1,
          ...o
        },
        i,
      ) {
        const l = Gl(); /* @__PURE__ */ /* @__PURE__ */
        return (0, Qc.jsx)(Gc, {
          ...o,
          ref: i,
          onMouseEnter: function (e) {
            (s || a || l.play("mouse-enter", { target: r || "Button", original: e }), n?.(e));
          },
          onClick: function (e) {
            s || (a || l.play("click", { target: r || "Button", original: e }), t?.(e));
          },
          children: e,
        });
      })));
  }),
  Iu = l(() => {
    Kc = {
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
  Tu = l(() => {
    ((Yc = /* @__PURE__ */ u(lr())),
      Jn(),
      Mu(),
      Au(),
      Iu(),
      (Jc = ur()),
      (eu = (0, Yc.forwardRef)(function (
        {
          children: e,
          size: t = Xc.large,
          theme: n = Uc.primary,
          disabled: r = !1,
          silent: s = !1,
          autoAlignContent: a = !0,
          classNames: o,
          className: i,
          ...l
        },
        c,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Jc.jsxs)(Zc, {
          ...l,
          ref: c,
          silent: s,
          disabled: r,
          className: ae(
            Kc.base,
            Kc[`base__size-${t}`],
            Kc[`base__theme-${n}`],
            r ? Kc.base__disabled : Kc.base__enabled,
            i,
            o?.base,
          ),
          onClick: function (e) {
            r || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", { className: ae(Kc.background, o?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", { className: ae(Kc.border, o?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", { className: ae(Kc.overlay, o?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, Jc.jsx)("div", {
              className: ae(Kc.content, a && Kc.content__fontAligned, o?.content),
              children: e,
            }),
          ],
        });
      })),
      (eu.themes = Uc),
      (eu.sizes = Xc));
  }),
  Ou = l(() => {
    Tu();
  }),
  Fu = l(() => {
    tu = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  Lu = l(() => {
    ((nu = /* @__PURE__ */ u(lr())),
      Ru(),
      kr(),
      Ou(),
      Jn(),
      Fu(),
      (ru = ur()),
      (su = (0, nu.forwardRef)(function (
        { className: e, theme: t = eu.themes.secondary, tooltipParams: n, ...r },
        s,
      ) {
        const a = Vl({
          alert: n?.alert,
          header: n?.header,
          body: n?.body,
          note: n?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, ru.jsx)(eu, {
          ...r,
          ref: s,
          onClick: (e) => {
            (r.onClick(e), n && a.onClick());
          },
          onMouseEnter: (e) => {
            (r.onMouseEnter?.(e), n && a.onMouseEnter(e));
          },
          onMouseLeave: (e) => {
            (r.onMouseLeave?.(e), n && a.onMouseLeave());
          },
          autoAlignContent: !1,
          theme: t,
          className: ae(tu.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, ru.jsx)(pr, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: tu.icon,
          }),
        });
      })));
  }),
  Vu = l(() => {
    au = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  $u = l(() => {
    ((ou = /* @__PURE__ */ u(lr())),
      Oc(),
      Jn(),
      Vu(),
      (iu = ur()),
      (lu = yc("CardHeader", au.base)),
      (cu = (0, ou.forwardRef)(function ({ classNames: e, className: t, ...n }, r) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, iu.jsxs)(lu, {
          ...n,
          className: ae(e?.base, t),
          ref: r,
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
  Du = l(() => {
    uu = { base: "Title_e5ecf295" };
  }),
  zu = l(() => {
    ((du = /* @__PURE__ */ u(lr())),
      Oc(),
      Du(),
      (hu = ur()),
      (mu = yc("CardTitle", uu.base)),
      (fu = (0, du.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, hu.jsx)(mu, { ...e, ref: t, children: e.children });
      })));
  }),
  Bu = l(() => {
    pu = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  qu = l(() => {
    ((gu = /* @__PURE__ */ u(lr())),
      Oc(),
      Lu(),
      $u(),
      zu(),
      Bu(),
      (bu = ur()),
      (vu = yc("Card", pu.base)),
      (_u = yc("CardContent", pu.content)),
      ((yu = (0, gu.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, bu.jsx)(vu, { ...e, ref: t, children: e.children });
      })).Header = cu),
      (yu.Content = _u),
      (yu.Action = su),
      (yu.Title = fu));
  });
var Uu,
  Xu,
  Hu,
  Wu,
  Qu,
  Gu,
  Zu,
  Ku,
  Yu = l(() => {
    wu = { Text: 1, Tag: 2, Var: 3 };
  }),
  Ju = l(() => {
    Uu = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function ed() {
  return ++Qu;
}
function td(e) {
  const n = t.resolve("langCode");
  return (function (e, t, n) {
    return Bn.has(t)
      ? e.map(n)
      : e.map((e, t, r) => (t === r.length - 1 ? n(e, t, r) : n(`${e} `, t, r)));
  })(
    (function (e, t) {
      return (zn[t] ?? Gn)(e);
    })(e, n),
    n,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function nd(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const r = e[n],
            s = e[n + 1];
          if ("string" != typeof s || !Gu.test(s)) {
            t.push(nd(r));
            continue;
          }
          const a = td(s.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsxs)(
              Xu.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsxs)("span", {
                    className: Uu.nowrap,
                    children: [nd(r), s[0]],
                  }),
                  a,
                ],
              },
              ed(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)(Xu.Fragment, { children: td(e) }, ed())
      : e;
}
function rd(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Hu.jsx)(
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
    ed(),
  );
}
function sd(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Hu.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    ed(),
  );
}
function ad(e, t) {
  const n = ed();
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
function od(e, t, n, r) {
  const s = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...s] = n.slice(1, -1).split(" ");
        return t ? od(e, t, s, r) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    a = r[t];
  return a ? a(e, ...s) : (console.error(`Function ${t} is not registered`), e);
}
function id(e, t, n) {
  return e.reduce((e, t) => {
    const [r, ...s] = (function (e) {
      const t = [];
      let n = "",
        r = !1,
        s = !1,
        a = "";
      for (let o = 0; o < e.length; o++) {
        const i = e[o];
        ("'" !== i && '"' !== i) || s || r
          ? i === a && s
            ? ((s = !1), (n += i))
            : "(" !== i || s
              ? ")" === i && r && !s
                ? ((r = !1), (n += i))
                : " " !== i || r || s
                  ? (n += i)
                  : n && (t.push(n), (n = ""))
              : ((r = !0), (n += i))
          : ((s = !0), (a = i), (n += i));
      }
      return (n && t.push(n), t);
    })(t.trim());
    return r ? od(e, r, s, n) : e;
  }, t);
}
function ld(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function cd(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let r = n + 1;
      for (; r < e.length && !ld(e[r]);) r++;
      const s = e.slice(n + 1, r),
        a = t[s];
      if (a) return cd(e.replace(`$${s}`, String(a)), t);
    }
  return e;
}
function ud(e, t) {
  const n = [];
  for (let r = 0; r < e.length; r++) n[r] = cd(e[r], t);
  return n;
}
function dd(e, t, n = {}, r = !0) {
  r && (Qu = 0);
  const s = [];
  function a(e) {
    if (Ku.includes(typeof e)) {
      const t = s.at(-1);
      if ("string" == typeof t) return void (s[s.length - 1] = t + e);
    }
    s.push(e);
  }
  for (const o of e)
    if (o.type === wu.Text) a(o.value);
    else if (o.type === wu.Var)
      null === n[o.name] || Ku.includes(typeof n[o.name])
        ? a(n[o.name] ?? `{{${o.name}}}`)
        : s.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Hu.jsx)(
              Xu.Fragment,
              { children: n[o.name] },
              `var-${o.name}-${o.instanceId}`,
            ),
          );
    else if (o.type === wu.Tag) {
      const e = dd(o.children, t, n, !1),
        r = id(ud(o.attrs, n), e, t);
      s.push(r);
    }
  return s;
}
var hd = l(() => {
  (ne(),
    (Xu = /* @__PURE__ */ u(lr(), 1)),
    Jn(),
    Yu(),
    Ju(),
    (Hu = ur()),
    (Wu = new Set(Uu.COLORS?.split(", ") ?? [])),
    (Qu = 0),
    (Gu =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (Zu = {
      class: sd,
      colorLegacy: ad,
      bold: (e) => ["fontWeight", "bold"],
      split: nd,
      style: rd,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (Ku = ["number", "string", "undefined"]));
});
function md(e) {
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
function fd(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function pd(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
var gd,
  bd,
  vd,
  _d,
  yd = l(() => {
    Jn();
  });
function wd({ path: e, ...n }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, bd.jsx)(_d, { text: t.resolve("strings").readOrEmpty(e), ...n });
}
var xd,
  kd,
  Pd,
  Ed,
  Cd,
  Sd,
  jd = l(() => {
    (ne(),
      (gd = /* @__PURE__ */ u(lr(), 1)),
      Jn(),
      Yu(),
      hd(),
      yd(),
      Ju(),
      (bd = ur()),
      (vd = { start: "{{", end: "}}" }),
      (_d = (0, gd.memo)(function (e) {
        const {
            brackets: t = vd,
            text: n,
            params: r,
            upgradeLegacy: s,
            fullSize: a,
            inline: o,
            formatters: i,
            split: l,
            ...c
          } = e,
          u = (0, gd.useMemo)(
            () =>
              e.upgradeLegacy
                ? (function (e) {
                    return (function (e, t, n, r, s, a, o, i, l) {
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
                          return a(s(r(n(t(e)))));
                        case 7:
                          return o(a(s(r(n(t(e))))));
                        case 8:
                          return i(o(a(s(r(n(t(e)))))));
                        case 9:
                          return l(i(o(a(s(r(n(t(e))))))));
                        default: {
                          let e = arguments[0];
                          for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
                          return e;
                        }
                      }
                    })(e, pd, md, fd);
                  })(e.text)
                : e.text,
            [e.text, e.upgradeLegacy],
          ),
          d = (0, gd.useMemo)(
            () => (e.formatters ? { ...Zu, ...e.formatters } : Zu),
            [e.formatters],
          ),
          h = (0, gd.useMemo)(
            () =>
              (function (e, t) {
                const n = [],
                  r = [];
                let s = "",
                  a = !1,
                  o = "",
                  i = 0;
                for (let l = 0; l < e.length; l++) {
                  const c = e[l];
                  if (c === t.start[0] && e.slice(l, l + t.start.length) === t.start)
                    (s &&
                      (r.length > 0
                        ? r[r.length - 1].node.children.push({ type: wu.Text, value: s })
                        : n.push({ type: wu.Text, value: s }),
                      (s = "")),
                      (a = !0),
                      (l += t.start.length - 1));
                  else if (c === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
                    ((a = !1), (l += t.end.length - 1));
                    const e = o.trim();
                    if (e.startsWith("@")) {
                      const t = e.slice(1).trim(),
                        s = { type: wu.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
                      (r.length > 0 ? r[r.length - 1].node.children.push(s) : n.push(s),
                        r.push({ node: s, startIndex: n.length }));
                    } else if ("/" === e) r.length > 0 && r.pop();
                    else {
                      const t = { type: wu.Var, instanceId: ++i, name: e };
                      r.length > 0 ? r[r.length - 1].node.children.push(t) : n.push(t);
                    }
                    o = "";
                  } else a ? (o += c) : (s += c);
                }
                return (
                  s &&
                    (r.length
                      ? r[r.length - 1].node.children.push({ type: wu.Text, value: s })
                      : n.push({ type: wu.Text, value: s })),
                  n
                );
              })(l ? `{{@ split}}${u}{{/}}` : u, t),
            [t, u, l],
          ),
          m = (0, gd.useMemo)(() => dd(h, d, e.params), [h, d, e.params]),
          f = ae(Uu.base, a && Uu.base__fullSize, c.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, bd.jsx)("p", {
              ...c,
              className: f,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: m,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, bd.jsx)("span", {
              ...c,
              className: f,
              children: m,
            });
      })));
  }),
  Rd = l(() => {
    xd = { base: "AnimatedValue_d9f4b2f0", animatedValue: "AnimatedValue_animatedValue_4c490d83" };
  });
function Md(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Nd({ value: e, transition: t, children: n, className: r, classNames: s }) {
  const a = (0, kd.useMemo)(er, []),
    o = zi(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: Sd,
        config: { easing: Ed, duration: Cd },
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
        config: { easing: Ed, duration: Cd },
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
  return (0, Pd.jsx)("div", {
    className: ae(xd.base, r),
    children: o((t, r) => {
      const o =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, Pd.jsx)(al.div, {
        className: ae(
          xd.animatedValue,
          `js-animated-value-${a}-${e === r ? "enter" : "leave"}`,
          s?.animatedValue,
        ),
        style: { ...t, position: o ? "absolute" : "relative" },
        children: n(r),
      });
    }),
  });
}
var Ad,
  Id,
  Td,
  Od,
  Fd = l(() => {
    (hl(),
      (kd = /* @__PURE__ */ u(lr())),
      Jn(),
      or(),
      Rd(),
      (Pd = ur()),
      (Ed = oe.cubicBezier(0.33, 0, 0.25, 1)),
      (Cd = 330),
      (Sd = 330));
  }),
  Ld = l(() => {
    Ad = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function Vd({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function $d({ current: e, total: t, withLabel: n, withoutLimit: r, className: s, classNames: a }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Td.jsx)(wd, {
    path: Vd({ withLabel: n, withoutLimit: r }),
    className: ae(Ad.base, s),
    params: {
      completed: Od.formatNumber("integral", e),
      total: Od.formatNumber("integral", t),
      totalClass: ae(Ad.total, a?.total),
      labelClass: n && ae(Ad.label, a?.label),
    },
  });
}
function Dd({
  current: e,
  total: t,
  withLabel: n,
  className: r,
  classNames: s,
  transitionCurrent: a,
  transitionTotal: o,
}) {
  const i = Gl(),
    l = (0, Id.useRef)({ transitionCurrent: a, transitionTotal: o });
  return (
    (0, Id.useEffect)(() => {
      l.current = { transitionCurrent: a, transitionTotal: o };
    }, [a, o]),
    /* @__PURE__ */ /* @__PURE__ */ (0, Td.jsx)(wd, {
      path: "battle_results.progression.completedPointsFrom." + (n ? "withLabel" : "withoutLabel"),
      className: ae(Ad.base, r),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, Td.jsx)(Nd, {
          className: s?.currentTransitionWrapper,
          value: Od.formatNumber("integral", e),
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
          children: Ot,
        }),
        total: /* @__PURE__ */ /* @__PURE__ */ (0, Td.jsx)(Nd, {
          className: s?.totalTransitionWrapper,
          value: Od.formatNumber("integral", t),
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
          children: Ot,
        }),
        totalClass: ae(Ad.total, s?.total),
        labelClass: n && ae(Ad.label, s?.label),
        dividerClass: Ad.divider,
      },
    })
  );
}
var zd,
  Bd,
  qd = l(() => {
    (ne(),
      (Id = /* @__PURE__ */ u(lr())),
      jd(),
      oc(),
      Jn(),
      Fd(),
      Ld(),
      (Td = ur()),
      (Od = t.resolve("intl")));
  }),
  Ud = l(() => {
    zd = {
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
function Xd({
  title: e,
  titleImageProps: t,
  disabled: n,
  actionTooltipParams: r,
  onHeaderClick: s,
  onButtonAction: a,
  children: o,
  progressionCountProps: i,
  className: l,
  classNames: c,
  ...u
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Bd.jsxs)(yu, {
    className: ae(zd.card, n && zd.card__disabled, l),
    ...u,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, Bd.jsxs)(yu.Header, {
        onClick: s,
        className: ae(zd.cardHeader, c?.header?.base),
        classNames: {
          ...c?.header,
          background: ae(zd.cardHeaderBackground, c?.header?.background),
          border: ae(zd.cardHeaderBorder, c?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsxs)("div", {
            className: ae(zd.head, c?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsxs)("div", {
                className: zd.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsx)(pr, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsx)(yu.Title, {
                    className: ae(zd.title, c?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsx)(Jl, { text: e }),
                  }),
                ],
              }),
              void 0 !== a &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsx)(yu.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), a(e));
                  },
                  className: ae(zd.action, c?.action),
                  tooltipParams: r,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsx)("div", {
            className: ae(zd.tail, c?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsx)($d, { ...i }),
          }),
        ],
      }),
      void 0 !== o &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Bd.jsx)(yu.Content, {
          className: ae(zd.content, c?.content),
          children: o,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, Bd.jsx)("div", { className: zd.divider }),
    ],
  });
}
var Hd,
  Wd,
  Qd = l(() => {
    (kr(), vc(), Jn(), qu(), qd(), Ud(), (Bd = ur()));
  }),
  Gd = l(() => {
    Hd = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  }),
  Zd = l(() => {
    Wd = /* @__PURE__ */ (function (e) {
      return (
        (e.IRON = "iron"),
        (e.BRONZE = "bronze"),
        (e.SILVER = "silver"),
        (e.GOLD = "gold"),
        (e.ENAMEL = "enamel"),
        (e.MAXIMUM = "prestige"),
        (e.UNDEFINED = "undefined"),
        e
      );
    })({});
  }),
  Kd = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  });
var Yd = l(() => {});
function Jd(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const n = document.styleSheets.item(t);
    if (n.ownerNode === e) return n;
  }
}
function eh(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function th(e) {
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
      let e = Vt,
        t = Vt;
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
  const a = new $t();
  return (
    n
      ? a.add(
          zt(t, "load", () => {
            r.resolve(t);
          }),
        )
      : Xt(e)
          .then((e) => e.text())
          .then((e) => {
            const n = Jd(t);
            if (!n) throw new Error(`Can't find sheets for ${t}`);
            (eh(n),
              (function (e, t) {
                const n = (function (e) {
                  const t = [];
                  let n = 0,
                    r = 0,
                    s = !1,
                    a = !1;
                  for (let o = 0; o < e.length; o++) {
                    const i = e[o],
                      l = e[o + 1];
                    if (a || "/" !== i || "*" !== l) {
                      if (s && "*" === i && "/" === l) ((s = !1), o++, (n = o + 1));
                      else if (
                        !s &&
                        (a || "@" !== i || ((a = !0), (r = 0)),
                        "{" === i && r++,
                        "}" === i && r--,
                        "}" === i && 0 === r)
                      ) {
                        if (a) (t.push(e.substring(n, o + 1)), (a = !1));
                        else {
                          let r = n;
                          for (; "\n" === e[r] || " " === e[r];) r++;
                          t.push(e.substring(r, o + 1));
                        }
                        n = o + 1;
                      }
                    } else ((s = !0), o++);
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
    a
      .add(
        zt(t, "error", (t) => {
          (console.error(t), r.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const n = Jd(t);
          if (!n)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          eh(n);
        })(e, t);
      }),
    { promise: r, link: t, cleanup: a.dispose }
  );
}
var nh,
  rh = l(() => {
    (Jn(), Yd());
  }),
  sh = l(() => {});
function ah(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, nh.jsx)(nh.Fragment, { children: e.children });
}
var oh,
  ih = l(() => {
    (sh(), (nh = ur()));
  }),
  lh = l(() => {
    ih();
  });
function ch(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, oh.jsx)(ah, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, oh.jsx)(Ql, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var uh = l(() => {
  (oc(), lh(), (oh = ur()));
});
function dh(e, t) {
  return t
    ? "battle_results.prestige.max.description"
    : e
      ? "battle_results.prestige.newLevelAchieved.description"
      : "battle_results.prestige.common.description";
}
var hh,
  mh,
  fh = l(() => {});
function ph(e) {
  return { level: e.level, grade: e.grade, type: e.type };
}
var gh,
  bh,
  vh,
  _h,
  yh,
  wh,
  xh = l(() => {
    (Zd(),
      Ru(),
      Jn(),
      ([hh, mh] = Tc()(
        ({ observableModel: e }) => {
          const t = {
              ...e.primitives([
                "vehCD",
                "oldLvl",
                "newLvl",
                "currentXP",
                "currentNextLevelXP",
                "oldXP",
                "oldNextLvlXP",
                "gainedXP",
                "isNavigationEnabled",
              ]),
              currentPrestigeEmblem: e.transform(ph, "currentPrestigeEmblemModel", {
                equals: On.shallow,
              }),
              oldPrestigeEmblemModel: e.transform(ph, "oldPrestigeEmblemModel", {
                equals: On.shallow,
              }),
            },
            n = zc.primitive(() => t.oldXP.get() + t.gainedXP.get() === t.oldNextLvlXP.get()),
            r = zc.primitive(() => t.currentPrestigeEmblem.get().type === Wd.MAXIMUM),
            s = zc.primitive(() => t.oldLvl.get() < t.newLvl.get());
          return {
            ...t,
            computes: { gainedEqualsMaxValue: n, maxLevelReached: r, isNextLevel: s },
          };
        },
        ({ externalModel: e }) => ({
          navigate: e.createCallback((e) => ({ vehCD: e }), "onNavigate"),
        }),
      )));
  });
function kh() {
  const e = (0, bh.useContext)(yh);
  if (null === e)
    throw new Error(
      "You can use the animation context hooks only with the AnimationProvider component",
    );
  return e;
}
var Ph,
  Eh,
  Ch,
  Sh,
  jh,
  Rh,
  Mh,
  Nh,
  Ah,
  Ih,
  Th,
  Oh,
  Fh,
  Lh,
  Vh,
  $h,
  Dh,
  zh,
  Bh,
  qh,
  Uh,
  Xh = l(() => {
    (hl(),
      (gh = Kd()),
      (bh = /* @__PURE__ */ u(lr(), 1)),
      Ru(),
      fh(),
      xh(),
      (vh = ur()),
      (_h = {
        idle: "idle",
        oldLevelFilled: "oldLevelFilled",
        progressFade: "progressFade",
        newLevelStart: "newLevelStart",
        newLevelProgressFilled: "newLevelProgressFilled",
        checkMarkShown: "checkMarkShown",
        maxLevelReached: "maxLevelReached",
      }),
      (yh = (0, bh.createContext)(null)),
      (wh = (0, gh.observer)(function ({ children: e, visible: t, immediateAnimation: n }) {
        const [r, s] = (0, bh.useState)(_h.idle),
          a = (function () {
            const e = (0, _l.useRef)(yl);
            return (
              Vr(() => {
                window.clearTimeout(e.current);
              }),
              (0, _l.useMemo)(
                () => ({
                  run: (t, n) => {
                    (window.clearTimeout(e.current),
                      (e.current = window.setTimeout(() => {
                        ((e.current = yl), t());
                      }, n)));
                  },
                  clear: () => {
                    (window.clearTimeout(e.current), (e.current = yl));
                  },
                  get isRunning() {
                    return e.current !== yl;
                  },
                }),
                [],
              )
            );
          })(),
          o = ui(),
          i = ui(),
          l = ui(),
          c = ui(),
          u = ui(),
          d = ui(),
          h = ui(),
          m = ui(),
          f = ui(),
          { model: p } = mh(),
          g = p.oldXP.get(),
          b = p.gainedXP.get(),
          v = p.oldNextLvlXP.get(),
          _ = p.currentNextLevelXP.get(),
          y = p.currentXP.get(),
          w = p.currentPrestigeEmblem.get(),
          x = p.oldPrestigeEmblemModel.get(),
          k = p.computes.isNextLevel(),
          P = p.computes.maxLevelReached(),
          E = p.computes.gainedEqualsMaxValue(),
          C = (0, bh.useCallback)(function (e) {
            s(e);
          }, []);
        ((0, bh.useEffect)(() => {
          t && s(_h.oldLevelFilled);
        }, [t]),
          (0, bh.useEffect)(() => {
            if (n)
              return (
                o.start(),
                l.start(),
                u.start(),
                d.start(),
                m.start(),
                f.start({ to: { opacity: 1 }, immediate: !0 }),
                void (k && (i.start(), c.start(), h.start()))
              );
            switch (r) {
              case _h.idle:
                return;
              case _h.oldLevelFilled:
                (o.start(), l.start());
                break;
              case _h.progressFade:
                f.start({
                  to: { opacity: 0 },
                  config: { duration: 200 },
                  onRest: () => {
                    s(_h.newLevelStart);
                  },
                });
                break;
              case _h.newLevelStart:
                (u.start(),
                  a.run(() => {
                    (s(_h.newLevelProgressFilled),
                      f.start({ to: { opacity: 1 }, immediate: !0 }),
                      a.clear());
                  }, 500));
                break;
              case _h.newLevelProgressFilled:
                (i.start(),
                  o.start(),
                  l.start(),
                  h.start(),
                  E &&
                    0 === y &&
                    a.run(() => {
                      (s(_h.checkMarkShown), a.clear());
                    }, 1e3));
                break;
              case _h.checkMarkShown:
                c.start();
                break;
              case _h.maxLevelReached:
                (d.start(),
                  h.start(),
                  a.run(() => {
                    m.start();
                  }, 450));
            }
          }, [r, n]));
        const S = (0, bh.useMemo)(() => {
            if (n)
              return {
                deltaFrom: y,
                progressBarValue: y,
                progressBarMaxValue: _,
                currentXP: y,
                maxLevelXP: _,
                totalLabel: k,
                emblem: w,
                labelPathKey: dh(k, P),
                deltaPoints: b,
              };
            switch (r) {
              case _h.idle:
                return {
                  deltaFrom: g,
                  progressBarValue: g,
                  progressBarMaxValue: v,
                  currentXP: g,
                  maxLevelXP: v,
                  earnedValue: v - g,
                  totalLabel: !1,
                  emblem: x,
                  labelPathKey: "battle_results.prestige.common.description",
                  deltaPoints: 0,
                };
              case _h.oldLevelFilled:
              case _h.progressFade: {
                const e = k ? v : g + b;
                return {
                  deltaFrom: r === _h.progressFade ? v : g,
                  progressBarValue: e,
                  progressBarMaxValue: v,
                  currentXP: e,
                  maxLevelXP: v,
                  totalLabel: !1,
                  emblem: x,
                  labelPathKey: "battle_results.prestige.common.description",
                  deltaPoints: k ? v - g : b,
                };
              }
              case _h.newLevelStart:
                return {
                  deltaFrom: 0,
                  progressBarValue: 0,
                  progressBarMaxValue: _,
                  currentXP: y,
                  maxLevelXP: _,
                  totalLabel: !1,
                  emblem: w,
                  labelPathKey: "battle_results.prestige.newLevelAchieved.description",
                  deltaPoints: b,
                };
              case _h.newLevelProgressFilled:
              case _h.checkMarkShown:
                return {
                  deltaFrom: r === _h.checkMarkShown ? y : 0,
                  progressBarValue: y,
                  progressBarMaxValue: _,
                  currentXP: y,
                  maxLevelXP: _,
                  totalLabel: !0,
                  emblem: w,
                  labelPathKey: "battle_results.prestige.newLevelAchieved.description",
                  deltaPoints: b,
                };
              case _h.maxLevelReached: {
                const e = k ? v : g + b;
                return {
                  deltaFrom: e,
                  progressBarValue: e,
                  progressBarMaxValue: v,
                  currentXP: e,
                  maxLevelXP: v,
                  totalLabel: !1,
                  emblem: w,
                  labelPathKey: "battle_results.prestige.maxLevelReached.description",
                  deltaPoints: k ? v - g : b,
                };
              }
            }
          }, [r, g, b, k, y, v, _, x, w, n, P]),
          j = (0, bh.useMemo)(
            () => ({
              state: r,
              handleState: C,
              stepValues: S,
              immediateAnimation: n,
              emblemRef: h,
              currentPointsRef: o,
              totalPointsRef: i,
              completedMarkRef: c,
              receivedValueRef: l,
              contentRef: d,
              progressStatsLabelRef: u,
              maxLevelReachedMarkRef: m,
              progressWrapperRef: f,
            }),
            [r, S, n, C],
          ); /* @__PURE__ */ /* @__PURE__ */
        return (0, vh.jsx)(yh.Provider, { value: j, children: e });
      })));
  }),
  Hh = l(() => {
    Ph = { base: "CompletedMark_fc4eee08", glow: "CompletedMark_glow_33775180" };
  }),
  Wh = l(() => {
    (hl(),
      (Eh = /* @__PURE__ */ u(lr())),
      (Ch = cr()),
      kr(),
      oc(),
      Jn(),
      Hh(),
      (Sh = ur()),
      (jh = oe.cubicBezier(1, 0, 0.95, 1)),
      (Rh = oe.cubicBezier(0.45, 0, 0.52, 1)),
      (Mh = (0, Eh.forwardRef)(function (
        {
          target: e,
          animationRef: t,
          className: n,
          path: r,
          width: s,
          height: a,
          glow: o,
          springProps: i,
          style: l,
          classNames: c,
          onGlowRest: u,
          ...d
        },
        h,
      ) {
        const m = (0, Eh.useRef)(i),
          f = Gl(),
          p = (0, Ch.useAdaptive)(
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
          [g, b] = Di(() => ({ from: { opacity: 0 } })),
          [v] = Di(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: jh },
                immediate: m.current?.immediate,
                onStart: () => {
                  !0 !== m.current?.immediate &&
                    f.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: jh },
                immediate: m.current?.immediate,
              },
            ],
            onRest: () => {
              b.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Rh } },
                  { opacity: 0, config: { duration: 160, easing: Rh } },
                ],
                onRest: u,
              });
            },
            ...m,
          }));
        return (
          (0, Eh.useEffect)(() => {
            m.current = i;
          }, [i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Sh.jsxs)("div", {
            className: ae(Ph.base, n),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Sh.jsx)(al.div, {
                style: g,
                className: ae(Ph.glow, c?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Sh.jsx)(pr, {
                  width: o?.width ?? p.glow.width,
                  height: o?.height ?? p.glow.height,
                  path: o?.path ?? p.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Sh.jsx)(al.div, {
                ...d,
                style: { ...v, ...l },
                ref: h,
                className: c?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Sh.jsx)(pr, {
                  width: s ?? p.icon.width,
                  height: a ?? p.icon.height,
                  path: r ?? p.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (0, Eh.forwardRef)(function ({ path: e, width: t, height: n, ...r }, s) {
        const a = (0, Ch.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Sh.jsx)(pr, {
          ...r,
          ref: s,
          width: t ?? a.size,
          height: n ?? a.size,
          path: e ?? a.path,
        });
      }));
  }),
  Qh = l(() => {
    Nh = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
    };
  }),
  Gh = l(() => {
    ((Ah = /* @__PURE__ */ u(lr())),
      Oc(),
      Jn(),
      Fd(),
      Qh(),
      (Ih = ur()),
      (Th = yc("ProgressStatsLabel", Nh.label)),
      (Oh = (0, Ah.forwardRef)(({ className: e, text: t, transitionProps: n, ...r }, s) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Ih.jsx)("div", {
          ...r,
          className: ae(Nh.label, e),
          ref: s,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Ih.jsx)(Nd, {
            value: t,
            transition: n,
            children: Ot,
          }),
        }),
      )));
  }),
  Zh = l(() => {
    ((Fh = /* @__PURE__ */ u(lr())),
      jd(),
      oc(),
      Jn(),
      Fd(),
      Qh(),
      (Lh = ur()),
      (Vh = (0, Fh.forwardRef)(({ value: e, className: t, total: n, ...r }, s) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Lh.jsx)("div", {
          ...r,
          ref: s,
          className: ae(Nh.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Lh.jsx)(wd, {
            path: n ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      ($h = (0, Fh.forwardRef)(
        ({ value: e, className: t, total: n, transition: r, target: s, ...a }, o) => {
          const i = Gl(),
            l = (0, Fh.useMemo)(
              () => ({
                value: e,
                textPath: n
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, n],
            ),
            c = (0, Fh.useRef)(r);
          return (
            (0, Fh.useEffect)(() => {
              c.current = r;
            }, [r]),
            /* @__PURE__ */ /* @__PURE__ */ (0, Lh.jsx)("div", {
              ...a,
              ref: o,
              className: ae(Nh.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Lh.jsx)(Nd, {
                value: l,
                transition: {
                  ...r,
                  enter: {
                    ...r.enter,
                    onRest: (...e) => {
                      (!0 !== c.current.immediate &&
                        i.play("numbersShown", { target: s ?? "mission-progress:received-value" }),
                        "function" == typeof r?.enter?.onRest && r.enter.onRest(...e));
                    },
                  },
                },
                children: (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Lh.jsx)(wd, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  Kh = l(() => {
    (Oc(),
      Gh(),
      Zh(),
      ((Dh = yc("ProgressStats")).Label = Th),
      (Dh.ReceivedValue = Vh),
      (Dh.AnimatedReceivedValue = $h),
      (Dh.AnimatedLabel = Oh));
  });
function Yh(e, t, n) {
  return t === zh.prestige ? `.c_${qh[n]}.${t}` : `.c_${qh[n]}.${t}.c_${e}`;
}
var Jh,
  em,
  tm = l(() => {
    ((zh = {
      iron: "iron",
      bronze: "bronze",
      silver: "silver",
      gold: "gold",
      enamel: "enamel",
      prestige: "prestige",
    }),
      (Bh = { xs: "xs", sm: "sm", md: "md", mdLg: "mdLg", lg: "lg", xl: "xl", xxl: "xxl" }),
      (qh = {
        xs: "48x48",
        sm: "72x72",
        md: "115x84",
        mdLg: "143x104",
        lg: "170x124",
        xl: "400x300",
        xxl: "600x450",
      }),
      (Uh = {
        xs: "6x12",
        sm: "9x19",
        md: "16x33",
        mdLg: "20x41",
        lg: "23x48",
        xl: "53x120",
        xxl: "77x176",
      }));
  }),
  nm = l(() => {
    Jh = {
      icon: "VehiclePrestigeEmblem_icon_940474a9",
      base__xs: "VehiclePrestigeEmblem_base__xs_678b197f",
      base__sm: "VehiclePrestigeEmblem_base__sm_f0368fa3",
      base__md: "VehiclePrestigeEmblem_base__md_63f722e6",
      base__mdLg: "VehiclePrestigeEmblem_base__mdLg_bb48be4b",
      base__lg: "VehiclePrestigeEmblem_base__lg_69373327",
      base__xl: "VehiclePrestigeEmblem_base__xl_3144948a",
      base__xxl: "VehiclePrestigeEmblem_base__xxl_fec732e8",
      base: "VehiclePrestigeEmblem_24849b0a",
      level: "VehiclePrestigeEmblem_level_8cc4a042",
      levelIcon__xs: "VehiclePrestigeEmblem_levelIcon__xs_d11b6645",
      levelIcon__sm: "VehiclePrestigeEmblem_levelIcon__sm_900b8c7f",
      levelIcon__md: "VehiclePrestigeEmblem_levelIcon__md_914fcef3",
      levelIcon__mdLg: "VehiclePrestigeEmblem_levelIcon__mdLg_cf5f7370",
      levelIcon__lg: "VehiclePrestigeEmblem_levelIcon__lg_2fd402cc",
      levelIcon__xl: "VehiclePrestigeEmblem_levelIcon__xl_8c7e5b4d",
      levelIcon__xxl: "VehiclePrestigeEmblem_levelIcon__xxl_f852cb4e",
    };
  });
function rm({ level: e, type: t, size: n, classNames: r, ...s }) {
  const a = e.toString().split(""); /* @__PURE__ */ /* @__PURE__ */
  return (0, em.jsx)("div", {
    ...s,
    className: Jh.level,
    children: a.map((e, s) =>
      /* @__PURE__ */ /* @__PURE__ */ (0, em.jsx)(
        pr,
        {
          className: ae(Jh.levelIcon, Jh[`levelIcon__${n}`], r?.levelIcon),
          path: `prestige.emblemFont.c_${Uh[n]}.${t === zh.enamel ? zh.gold : t}.c_${e}`,
        },
        s,
      ),
    ),
  });
}
var sm,
  am,
  om,
  im,
  lm,
  cm = l(() => {
    (kr(), Jn(), tm(), nm(), (em = ur()));
  }),
  um = l(() => {
    ((sm = /* @__PURE__ */ u(lr())),
      kr(),
      Jn(),
      tm(),
      cm(),
      nm(),
      (am = ur()),
      (om = (0, sm.forwardRef)(function (
        { level: e, grade: t, type: n, size: r, classNames: s, ...a },
        o,
      ) {
        return e < 1
          ? null
          : /* @__PURE__ */ /* @__PURE__ */ (0, am.jsxs)("div", {
              ...a,
              ref: o,
              className: ae(Jh.base, Jh[`base__${r}`], s?.base),
              children: [
                /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(pr, {
                  path: `prestige.emblem${Yh(t, n, r)}`,
                  className: ae(Jh.icon, s?.icon),
                }),
                n !== zh.prestige &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(rm, {
                    level: e,
                    type: n,
                    size: r,
                    classNames: { levelIcon: s?.level },
                  }),
              ],
            });
      })),
      (om.sizes = Bh));
  });
function dm() {
  const { breakpoint: e } = (0, im.useMedia)(),
    { emblemRef: t, stepValues: n, immediateAnimation: r } = kh();
  return r
    ? /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)(om, {
        level: n.emblem.level,
        grade: n.emblem.grade,
        type: n.emblem.type,
        size: e.weight < im.breakpointsByType.large.weight ? om.sizes.sm : om.sizes.md,
      })
    : /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)(Nd, {
        value: n.emblem,
        transition: { ref: t, from: { y: "-10rem" }, leave: { y: "10rem" } },
        children: (t) =>
          /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)(om, {
            level: t.level,
            grade: t.grade,
            type: t.type,
            size: e.weight < im.breakpointsByType.large.weight ? om.sizes.sm : om.sizes.md,
          }),
      });
}
var hm,
  mm,
  fm,
  pm = l(() => {
    (Fd(), (im = cr()), um(), Xh(), (lm = ur()));
  }),
  gm = l(() => {
    hm = {
      content: "EliteSystem_content_19cb9e91",
      animatedContent: "EliteSystem_animatedContent_af4fd82e",
      progressStats: "EliteSystem_progressStats_2c5cb458",
      label: "EliteSystem_label_1d822bd9",
      label__zeroIndent: "EliteSystem_label__zeroIndent_bb41ea6b",
      completedMark: "EliteSystem_completedMark_23032e55",
      completedMarkIcon: "EliteSystem_completedMarkIcon_7ff8a2b7",
      currency: "EliteSystem_currency_42f07642",
      progressCount: "EliteSystem_progressCount_34f8dc47",
      progressBar: "EliteSystem_progressBar_88f96644",
      numberStats: "EliteSystem_numberStats_8dc9720",
    };
  });
function bm() {
  const {
    progressStatsLabelRef: e,
    completedMarkRef: t,
    stepValues: n,
    immediateAnimation: r,
  } = kh(); /* @__PURE__ */ /* @__PURE__ */
  return (0, mm.jsxs)("div", {
    className: hm.label,
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, mm.jsx)(Dh.AnimatedLabel, {
        transitionProps: { immediate: r, ref: e },
        text: fm.readOrEmpty(n.labelPathKey),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, mm.jsx)(Mh, {
        animationRef: t,
        className: hm.completedMark,
        classNames: { icon: hm.completedMarkIcon },
        springProps: { immediate: r },
      }),
    ],
  });
}
var vm,
  _m,
  ym,
  wm,
  xm,
  km,
  Pm,
  Em,
  Cm,
  Sm,
  jm = l(() => {
    (ne(), Wh(), Kh(), Xh(), gm(), (mm = ur()), (fm = t.resolve("strings")));
  }),
  Rm = l(() => {
    ((vm = {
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
      (_m = Object.values(vm)),
      (ym = {
        extraSmall: "extraSmall",
        small: "small",
        medium: "medium",
        large: "large",
        extraLarge: "extraLarge",
        xxl: "xxl",
      }),
      (wm = {
        [ym.extraSmall]: 16,
        [ym.small]: 24,
        [ym.medium]: 32,
        [ym.large]: 48,
        [ym.extraLarge]: 80,
        [ym.xxl]: 96,
      }),
      (xm = {
        [ym.extraSmall]: 32,
        [ym.small]: 48,
        [ym.medium]: 32,
        [ym.large]: 96,
        [ym.extraLarge]: 80,
        [ym.xxl]: 96,
      }),
      {
        [ym.extraSmall]: { width: "60rem", height: "36rem" },
        [ym.small]: { width: "80rem", height: "48rem" },
        [ym.medium]: { width: "80rem", height: "48rem" },
        [ym.large]: { width: "106rem", height: "64rem" },
        [ym.extraLarge]: { width: "140rem", height: "84rem" },
        [ym.xxl]: { width: "140rem", height: "84rem" },
      });
  }),
  Mm = l(() => {
    km = {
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
function Nm(e, t) {
  const n = t === vm.gold ? "gold" : "integral";
  return Array.isArray(e)
    ? e.map((e) => ("number" == typeof e ? Cm.formatNumber(n, e) : e))
    : "number" == typeof e
      ? Cm.formatNumber(n, e)
      : e;
}
function Am({
  children: e,
  type: t,
  className: n,
  classNames: r,
  imagePath: s,
  size: a = ym.small,
  enough: o = !0,
  ...i
}) {
  const l = wm[a],
    c = `${t}_${l}x${l}`,
    u = xm[a],
    d = `${t}_${u}x${u}`,
    h = s || _m.includes(t),
    m = (0, Pm.useUpscale)(
      `library.currency.${c}`,
      `library.currency.${d}`,
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, Em.jsxs)(Sm, {
    ...i,
    className: ae(r?.base, o ? km[`base__${t}`] : km.base__notEnough, n),
    children: [
      h &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Em.jsx)(pr, {
          width: l,
          height: l,
          path: s ?? m,
          className: r?.icon,
        }),
      Nm(e, t),
    ],
  });
}
var Im,
  Tm = l(() => {
    (ne(),
      /* @__PURE__ */ u(lr()),
      (Pm = cr()),
      kr(),
      Oc(),
      Jn(),
      Rm(),
      Mm(),
      (Em = ur()),
      (Cm = t.resolve("intl")),
      (Sm = yc("Currency", km.base, { variants: { reverse: { true: km.base__reverse } } })),
      (Am.sizes = ym),
      (Am.types = vm));
  }),
  Om = l(() => {
    (kr(), Jn(), Rm(), ur());
  }),
  Fm = l(() => {
    (Tm(), Om(), Rm());
  });
function Lm() {
  const {
    stepValues: e,
    immediateAnimation: t,
    currentPointsRef: n,
    totalPointsRef: r,
  } = kh(); /* @__PURE__ */ /* @__PURE__ */
  return (0, Im.jsx)(Am, {
    reverse: !0,
    type: "tankXP",
    className: hm.currency,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, Im.jsx)(Dd, {
      current: e.currentXP,
      total: e.maxLevelXP,
      transitionCurrent: { immediate: t, ref: n },
      transitionTotal: { ref: r, immediate: t },
      className: hm.progressCount,
    }),
  });
}
var Vm,
  $m,
  Dm,
  zm,
  Bm,
  qm = l(() => {
    (qd(), Fm(), Xh(), gm(), (Im = ur()));
  });
function Um({
  baseValue: e,
  newValue: t,
  animationType: n = $m.simple,
  deltaVisible: r = !1,
  preViewDeltaVisible: s = !1,
  animationConfig: a,
}) {
  return {
    from: { width: e },
    to: { width: t },
    config: a ?? {
      duration: (n === $m.simple && r) || (!r && s) ? 0 : 600,
      easing: aa.easeInOutCubic,
    },
  };
}
var Xm,
  Hm,
  Wm = l(() => {
    (hl(),
      (Vm = { duration: 600, easing: aa.easeInOutCubic }),
      ($m = { simple: "simple", grow: "grow", growFreeze: "growFreeze" }),
      (Dm = { medium: "medium", large: "large" }),
      (zm = { disabled: "disabled", doneInactive: "doneInactive", doneStatic: "doneStatic" }),
      (Bm = { growing: "growing", shrinking: "shrinking", done: "done" }));
  });
function Qm() {
  const e = (0, Xm.useContext)(Hm);
  if (!e) throw new Error("ProgressBar must be used within a ProgressBar");
  return e;
}
var Gm,
  Zm = l(() => {
    ((Xm = /* @__PURE__ */ u(lr())), (Hm = (0, Xm.createContext)(void 0)));
  });
function Km(e) {
  const { activeComponents: t } = Qm();
  (0, Gm.useEffect)(
    () => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    [t, e],
  );
}
var Ym,
  Jm,
  ef,
  tf,
  nf = l(() => {
    ((Gm = /* @__PURE__ */ u(lr())), Zm());
  }),
  rf = l(() => {
    Ym = {
      base: "BackgroundPattern_8df99ec8",
      backgroundPattern: "BackgroundPattern_backgroundPattern_d9136c40",
      backgroundPattern__medium: "BackgroundPattern_backgroundPattern__medium_84d64a88",
      backgroundPattern__large: "BackgroundPattern_backgroundPattern__large_3e5537fc",
    };
  });
var sf = l(() => {
  ((Jm = /* @__PURE__ */ u(lr())),
    kr(),
    Jn(),
    Wm(),
    Zm(),
    nf(),
    rf(),
    (ef = ur()),
    (tf = (0, Jm.memo)(function ({ className: e, backgroundPattern: t }) {
      const n = Qm();
      return (
        Km("backgroundPattern"),
        /* @__PURE__ */ /* @__PURE__ */ (0, ef.jsx)("div", {
          className: Ym.base,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, ef.jsx)(pr, {
            className: ae(
              e,
              Ym.backgroundPattern,
              0 === n.percentage
                ? Ym.backgroundPattern__noProgress
                : Ym[`backgroundPattern__${n.size}`],
            ),
            repeat: "repeat",
            position: "left top",
            path:
              t ??
              ((r = n.size),
              (s = n.status),
              s === zm.disabled
                ? `ui.progressbar.bg_pattern_base_disabled_${r}`
                : `ui.progressbar.bg_pattern_base_${r}`),
          }),
        })
      );
      var r, s;
    })));
});
function af(e, t) {
  const n = Qm(),
    r = Gl();
  return Mr((s) => {
    if (s)
      switch (n.animationType) {
        case "simple":
          n.progressCompleted
            ? r.play("increaseDeltaMax", { target: t })
            : r.play("progressSimple", { target: t });
          break;
        case "grow":
          !(function (s) {
            if ("growing" === s) return r.play("progressSimple", { target: t });
            if ("shrinking" === s) {
              if (n.progressCompleted) return r.play("increaseDeltaMax", { target: t });
              if (e > 0) return r.play("increaseDelta", { target: t });
              if (e < 0) r.play("decreaseDelta", { target: t });
            }
          })(s);
          break;
        case "growFreeze":
          !(function (n) {
            e > 0 && "shrinking" === n
              ? r.play("increaseDeltaMax", { target: t })
              : r.play("progressSimple", { target: t });
          })(s);
          break;
        default:
          r.play("progressSimple", { target: t });
      }
  });
}
var of,
  lf = l(() => {
    (Ru(), oc(), Zm());
  });
function cf(e = 0) {
  const t = Qm(),
    n = t.soundTarget ?? of,
    r = Gl(),
    s = af(e, n),
    a = Mr(() => {
      t.status !== zm.doneInactive && t.progressCompleted
        ? r.play("increaseDeltaMax", { target: n })
        : r.play("progressSimple", { target: n });
    });
  return Mr(({ step: e } = {}) => {
    if (!t.silent)
      return t.activeComponents.has("delta") ? s(e) : t.activeComponents.has("fill") ? a() : void 0;
  });
}
var uf,
  df,
  hf,
  mf,
  ff,
  pf,
  gf,
  bf,
  vf,
  _f,
  yf,
  wf,
  xf,
  kf,
  Pf,
  Ef,
  Cf,
  Sf,
  jf,
  Rf = l(() => {
    (Ru(), oc(), Wm(), lf(), Zm(), (of = "progress-bar"));
  }),
  Mf = l(() => {
    uf = {
      delta: "Delta_eb295acb",
      delta__increase: "Delta_delta__increase_e6e76b0b",
      outside: "Delta_outside_b28c01e5",
      outside__increase: "Delta_outside__increase_91391b24",
      inside: "Delta_inside_b1b3a5c5",
      inside__increase: "Delta_inside__increase_fcd871c4",
    };
  }),
  Nf = l(() => {
    (hl(),
      (df = /* @__PURE__ */ u(lr())),
      Ru(),
      Jn(),
      Wm(),
      Zm(),
      nf(),
      Rf(),
      Mf(),
      (hf = ur()),
      (mf = (0, df.memo)(function ({
        from: e,
        growAnimationConfig: t,
        shrinkAnimationConfig: n,
        classNames: r,
        className: s,
        steps: a,
        onState: o,
        ref: i,
        ...l
      }) {
        const c = (0, df.useRef)(null),
          u = Qm(),
          [d, h] = Di(() => ({ width: 0 })),
          [m, f] = Di(() => ({ width: 0 })),
          [p, g] = Di(() => ({ left: 0, width: 0 })),
          [b, ...v] = a,
          [_, y] = (0, df.useState)(v),
          [w, x] = (0, df.useState)(b ?? "done"),
          k = (u.value - e) / u.maxValue,
          P = cf(k);
        (Km("delta"),
          (0, df.useEffect)(() => {
            if (0 === k) return;
            const [e, ...t] = a;
            (x(e ?? "done"), y(t));
          }, [h, f, a, k]));
        const E = Mr(o ?? Tt);
        (0, df.useEffect)(() => E(w), [w, E]);
        const C = Mr(() => {
          const [e, ...t] = _;
          void 0 !== e ? (x(e), y(t)) : x("done");
        });
        return (
          (0, df.useEffect)(() => {
            const e = c.current;
            if (!e || 0 === k)
              return (f.set({ width: 0 }), h.set({ width: 0 }), x("done"), void y([]));
            const r = 100 * Math.max(0, u.percentage - Math.max(0, k)),
              s = 100 * Math.abs(k);
            return (
              e.classList.toggle(uf.delta__increase, k > 0),
              "growing" === w
                ? (g.set({ left: r, width: s }),
                  f.set({ width: 100 }),
                  void h.start({
                    from: { width: 0 },
                    to: { width: 100 },
                    config: t ?? Vm,
                    onRest: C,
                    onStart: () => P({ step: w }),
                  }))
                : "shrinking" === w
                  ? (g.set({ left: r, width: s }),
                    h.set({ width: 100 }),
                    void f.start({
                      from: { width: 100 },
                      to: { width: 0 },
                      config: n ?? Vm,
                      onRest: C,
                      onStart: () => P({ step: w }),
                    }))
                  : void 0
            );
          }, [g, u.percentage, k, t, h, C, f, P, n, w]),
          /* @__PURE__ */ /* @__PURE__ */ (0, hf.jsxs)(al.div, {
            ...l,
            ref: br([i ?? null, c]),
            className: ae(s, uf.delta),
            style: { left: p.left.to((e) => `${e}%`), width: p.width.to((e) => `${e}%`) },
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, hf.jsxs)(al.div, {
                ...l,
                style: { width: m.width.to((e) => `${e}%`) },
                className: ae(r?.outside, uf.outside, k > 0 && uf.outside__increase),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, hf.jsx)(al.div, {
                    style: { width: d.width.to((e) => `${e}%`) },
                    className: ae(r?.inside, uf.inside, k > 0 && uf.inside__increase),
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
  Af = l(() => {
    ff = {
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
  If = l(() => {
    (hl(),
      (pf = /* @__PURE__ */ u(lr())),
      Ru(),
      kr(),
      Jn(),
      Wm(),
      Zm(),
      Af(),
      (gf = ur()),
      (bf = al(pr)),
      (vf = (0, pf.memo)(function ({ animationConfig: e, classNames: t }) {
        const n = Qm(),
          { activeComponents: r } = Qm(),
          s = 100 * n.percentage,
          a = 100 * (n.previous?.percentage ?? 0),
          o = void 0 === n.previous ? s : a,
          i = n.status === zm.doneStatic,
          l = vl(),
          [c, u] = Di(() => ({ width: o }));
        return (
          (0, pf.useEffect)(() => {
            l.run(() =>
              u.start(
                Um({
                  baseValue: o,
                  newValue: s,
                  animationType: n.animationType,
                  deltaVisible: r.has("delta"),
                  preViewDeltaVisible: r.has("previewDelta"),
                  animationConfig: e,
                }),
              ),
            );
          }, [s, u, o, n.animationType, e, r, l]),
          /* @__PURE__ */ /* @__PURE__ */ (0, gf.jsxs)(gf.Fragment, {
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, gf.jsx)(bf, {
                path: `ui.progressbar.bg_pattern_base_done_${n.size}`,
                className: ae(
                  t?.done,
                  ff.done,
                  !n.progressCompleted && ff.done__hidden,
                  n.progressCompleted && (i ? ff.done__doneStatic : ff.done__visible),
                ),
                repeat: "repeat",
                position: "left top",
                style: { width: c.width.to((e) => `${e}%`) },
              }),
              !i &&
                /* @__PURE__ */ /* @__PURE__ */ (0, gf.jsx)(bf, {
                  path: `ui.progressbar.bg_pattern_base_done_complete_${n.size}`,
                  className: ae(
                    t?.doneComplete,
                    ff.complete,
                    n.progressCompleted && ff.complete__visible,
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
  Tf = l(() => {
    (hl(),
      (_f = /* @__PURE__ */ u(lr())),
      Ru(),
      kr(),
      Jn(),
      Wm(),
      Zm(),
      Af(),
      (yf = ur()),
      (wf = al(pr)),
      (xf = (0, _f.memo)(function ({ filledPattern: e, animationConfig: t, className: n }) {
        const r = Qm(),
          { activeComponents: s } = Qm(),
          a = vl(),
          o = 100 * r.percentage,
          i = 100 * (r.previous?.percentage ?? 0),
          l = void 0 === r.previous ? o : i,
          [c, u] = Di(() => ({ width: l }));
        return (
          (0, _f.useEffect)(() => {
            a.run(() =>
              u.start(
                Um({
                  baseValue: l,
                  newValue: o,
                  animationType: r.animationType,
                  deltaVisible: s.has("delta"),
                  preViewDeltaVisible: s.has("previewDelta"),
                  animationConfig: t,
                }),
              ),
            );
          }, [u, l, r.animationType, s, o, t, a]),
          /* @__PURE__ */ /* @__PURE__ */ (0, yf.jsx)(wf, {
            path: e || `ui.progressbar.bg_pattern_base_filled_${r.size}`,
            className: ae(
              n,
              ff.filled,
              r.status && ff[`filled__${r.status}`],
              r.progressCompleted && ff.filled__hidden,
            ),
            repeat: "repeat",
            position: "left top",
            style: { width: c.width.to((e) => `${e}%`) },
          })
        );
      })));
  }),
  Of = l(() => {
    (hl(),
      (kf = /* @__PURE__ */ u(lr())),
      Ru(),
      Jn(),
      Wm(),
      Zm(),
      nf(),
      Rf(),
      If(),
      Tf(),
      Af(),
      (Pf = ur()),
      (Ef = (0, kf.memo)(function ({
        filledPattern: e,
        classNames: t,
        className: n,
        animationConfig: r,
        ...s
      }) {
        const a = Qm(),
          o = cf(),
          i = vl(),
          { activeComponents: l } = Qm(),
          c = 100 * a.percentage,
          u = 100 * (a.previous?.percentage ?? 0),
          d = void 0 === a.previous ? c : u;
        (Km("fill"),
          (0, kf.useEffect)(() => {
            "growFreeze" === a.animationType &&
              a.progressCompleted &&
              !a.activeComponents.has("delta") &&
              o();
          }, [a.activeComponents, a.animationType, a.progressCompleted, o]));
        const [h, m] = Di(() => ({ width: d }));
        return (
          (0, kf.useEffect)(() => {
            i.run(() =>
              m.start({
                ...Um({
                  baseValue: d,
                  newValue: c,
                  animationType: a.animationType,
                  deltaVisible: l.has("delta"),
                  preViewDeltaVisible: l.has("previewDelta"),
                  animationConfig: r,
                }),
                onStart: () => o(),
              }),
            );
          }, [r, m, d, a.animationType, l, c, o, i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Pf.jsxs)("div", {
            className: ae(ff.base, n),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Pf.jsx)(al.div, {
                className: t?.fill,
                style: { width: h.width.to((e) => `${e}%`) },
              }),
              s.children ??
                /* @__PURE__ */ /* @__PURE__ */ (0, Pf.jsxs)(Pf.Fragment, {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, Pf.jsx)(xf, {
                      filledPattern: e,
                      className: t?.filledPattern,
                      animationConfig: r,
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, Pf.jsx)(vf, {
                      classNames: t,
                      animationConfig: r,
                    }),
                  ],
                }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Pf.jsx)(al.div, {
                className: ae(
                  t?.edge,
                  ff.edge,
                  0 === a.percentage && ff.edge__noProgress,
                  !l.has("previewDelta") && !a.progressCompleted && ff.edge__visible,
                  a.status && ff[`edge__${a.status}`],
                ),
                style: { left: h.width.to((e) => `${e}%`) },
              }),
            ],
          })
        );
      })),
      (Ef.Filled = xf),
      (Ef.Done = vf));
  }),
  Ff = l(() => {
    Cf = { above: "above", below: "below" };
  }),
  Lf = l(() => {
    Sf = {
      base: "Indicators_f2e99d31",
      step: "Indicators_step_a78300f3",
      step__above: "Indicators_step__above_a95c746e",
      indicator: "Indicators_indicator_8484a8c7",
      label: "Indicators_label_f8c7ff1e",
    };
  });
function Vf({ position: e, value: t, children: n, className: r, classNames: s }) {
  const a = Qm(); /* @__PURE__ */ /* @__PURE__ */
  return (0, jf.jsxs)("div", {
    className: ae(Sf.step, Sf[`step__${e}`], r),
    style: { left: (t / a.maxValue) * 100 + "%" },
    children: [
      e === Cf.below &&
        /* @__PURE__ */ /* @__PURE__ */ (0, jf.jsx)("div", {
          className: ae(Sf.indicator, s?.indicator),
        }),
      void 0 !== n &&
        /* @__PURE__ */ /* @__PURE__ */ (0, jf.jsx)("div", {
          className: ae(Sf.label, s?.label),
          children: n,
        }),
      e === Cf.above &&
        /* @__PURE__ */ /* @__PURE__ */ (0, jf.jsx)("div", {
          className: ae(Sf.indicator, s?.indicator),
        }),
    ],
  });
}
var $f,
  Df,
  zf,
  Bf,
  qf,
  Uf = l(() => {
    (Jn(), Zm(), Ff(), Lf(), (jf = ur()));
  }),
  Xf = l(() => {
    (Oc(),
      Jn(),
      Zm(),
      nf(),
      Ff(),
      Uf(),
      Lf(),
      ($f = ur()),
      (Df = yc("Indicators", Sf.base)),
      (zf = function (e) {
        const t = Qm();
        return (
          Km("stepIndicators"),
          /* @__PURE__ */ /* @__PURE__ */ (0, $f.jsx)(Df, {
            children:
              ((n = e.count),
              (r = (n) => {
                const r = (n / (e.count - 1)) * 100,
                  s = t.value >= r && 0 !== t.value; /* @__PURE__ */ /* @__PURE__ */
                return (0, $f.jsx)(
                  Vf,
                  {
                    position: e.position,
                    value: r,
                    className: ae(e.classNames?.step, s && e.classNames?.completed),
                    classNames: e.classNames?.stepClassNames,
                    children: e.children ? e.children(n, r, s) : void 0,
                  },
                  n,
                );
              }),
              "function" == typeof r
                ? pn(0, n, r)
                : (mn(void 0 !== s, "fn must be defined"), pn(n, r, s))),
          })
        );
        var n, r, s;
      }),
      (zf.Step = Vf),
      (zf.positions = Cf));
  }),
  Hf = l(() => {
    Bf = {
      base: "PreviewDelta_86b01c3e",
      negative: "PreviewDelta_negative_1c375892",
      positive: "PreviewDelta_positive_be83fc48",
      negative__visible: "PreviewDelta_negative__visible_19dda1c5",
      positive__visible: "PreviewDelta_positive__visible_19dda1c5",
    };
  });
function Wf({ value: e, classNames: t, ref: n, ...r }) {
  const s = Qm();
  Km("previewDelta");
  const a = e - s.value,
    o = a < 0 ? "negative" : a > 0 ? "positive" : "neutral";
  if ("neutral" === o) return null;
  const i = Math.abs(a) / s.maxValue,
    l = a < 0 ? i : 0,
    c = 100 * (s.percentage - l),
    u = 100 * i; /* @__PURE__ */ /* @__PURE__ */
  return (0, qf.jsxs)("div", {
    ...r,
    "data-name": "PreviewDelta",
    ref: n,
    className: ae(Bf.base, r.className),
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, qf.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...r.style },
        className: ae(t?.negative, Bf.negative, "negative" === o && Bf.negative__visible),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, qf.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...r.style },
        className: ae(t?.positive, Bf.positive, "positive" === o && Bf.positive__visible),
      }),
    ],
  });
}
var Qf,
  Gf,
  Zf = l(() => {
    (Jn(), Zm(), nf(), Hf(), (qf = ur()));
  });
function Kf(e) {
  const [t, n] = (0, Qf.useState)(Math.min(e.value, e.maxValue)),
    [r, s] = (0, Qf.useState)(e.maxValue),
    a = _r(t),
    o = _r(r),
    i = (0, Qf.useRef)(/* @__PURE__ */ new Set()),
    l = Mr((t) => n(Math.min(t, e.maxValue))),
    c = Mr((e) => i.current.has(e));
  ((0, Qf.useLayoutEffect)(() => {
    l(e.value);
  }, [e.value, l]),
    (0, Qf.useLayoutEffect)(() => {
      s(e.maxValue);
    }, [e.maxValue]));
  const u = Mr((t) => e.onValueChange?.(t));
  (0, Qf.useEffect)(() => {
    u(t);
  }, [u, t]);
  const d = Mr((t) => e.onMaxValueChange?.(t));
  (0, Qf.useEffect)(() => {
    d(r);
  }, [d, r]);
  const h = (0, Qf.useMemo)(() => {
    if (void 0 !== a && void 0 !== o) return { value: a, maxValue: o, percentage: a / o };
  }, [a, o]);
  mn(r > 0, "ProgressBar: maxValue must be greater than 0");
  const m = (0, Qf.useMemo)(() => {
      const n = t / r === 1 && e.status !== zm.doneInactive;
      return e.animationType === $m.growFreeze ? n && e.maxValueAchieved : n;
    }, [r, e.animationType, e.maxValueAchieved, e.status, t]),
    f = (0, Qf.useMemo)(
      () => ({
        value: t,
        maxValue: r,
        setValue: l,
        setMaxValue: s,
        animationType: e.animationType ?? $m.simple,
        size: e.size,
        status: e.status,
        previous: h,
        activeComponents: i.current,
        progressCompleted: m,
        hasComponent: c,
        soundTarget: e.soundTarget,
        silent: e.silent ?? !1,
        freezeUnlocked: e.maxValueAchieved ?? !1,
        percentage: t / r,
      }),
      [
        t,
        r,
        l,
        e.animationType,
        e.size,
        e.status,
        e.soundTarget,
        e.silent,
        e.maxValueAchieved,
        h,
        m,
        c,
      ],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, Gf.jsx)(Hm.Provider, { value: f, children: e.children });
}
var Yf,
  Jf,
  ep,
  tp,
  np,
  rp,
  sp,
  ap,
  op,
  ip = l(() => {
    ((Qf = /* @__PURE__ */ u(lr())), Ru(), Jn(), Wm(), Zm(), (Gf = ur()));
  }),
  lp = l(() => {
    Yf = {
      background: "ProgressBar_background_b4143753",
      base: "ProgressBar_27c2305c",
      base__medium: "ProgressBar_base__medium_97d40af9",
      base__large: "ProgressBar_base__large_56a06125",
      base__disabled: "ProgressBar_base__disabled_c8466b10",
      base__done: "ProgressBar_base__done_dcd0e31a",
      border: "ProgressBar_border_cc9e47f4",
    };
  }),
  cp = l(() => {
    (Oc(),
      Jn(),
      Wm(),
      sf(),
      Nf(),
      Of(),
      Xf(),
      Zf(),
      ip(),
      lp(),
      (Jf = ur()),
      (ep = yc("ProgressBar", Yf.base, {
        variants: { size: { medium: Yf.base__medium, large: Yf.base__large } },
      })),
      (tp = function ({
        size: e = Dm.medium,
        backgroundPattern: t,
        status: n,
        className: r,
        classNames: s,
        ...a
      }) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Jf.jsx)(Kf, {
          size: e,
          status: n,
          ...a,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Jf.jsxs)(ep, {
            size: e,
            className: ae(r, a.value === a.maxValue && n !== zm.doneInactive && Yf.base__done),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Jf.jsx)("div", {
                className: ae(Yf.border, Yf[`border__${e}`], s?.border),
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Jf.jsx)("div", { className: ae(Yf.background, s?.background) }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Jf.jsx)(tf, {
                backgroundPattern: t,
                className: s?.backgroundPattern,
              }),
              a.children,
            ],
          }),
        });
      }),
      (tp.Fill = Ef),
      (tp.Delta = mf),
      (tp.PreviewDelta = Wf),
      (tp.NumberIndicators = zf),
      (tp.sizes = Dm),
      (tp.statuses = zm),
      (tp.animations = $m));
  }),
  up = l(() => {
    np = { wrapper: "ProgressBar_wrapper_a944db13", base: "ProgressBar_3bfd178a" };
  }),
  dp = l(() => {
    (hl(),
      (rp = /* @__PURE__ */ u(lr())),
      cp(),
      Wm(),
      up(),
      (sp = ur()),
      (ap = [Bm.growing, Bm.shrinking]),
      (op = (0, rp.memo)(function ({ progressBar: e, fill: t, delta: n, wrapperSpringProps: r }) {
        const s = Di({ from: { opacity: 1 }, ...r }); /* @__PURE__ */ /* @__PURE__ */
        return (0, sp.jsx)(tp, {
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, sp.jsxs)(al.div, {
            className: np.wrapper,
            style: s,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, sp.jsx)(tp.Fill, { ...t }),
              void 0 !== n &&
                /* @__PURE__ */ /* @__PURE__ */ (0, sp.jsx)(tp.Delta, {
                  ...n,
                  steps: n?.steps ?? ap,
                }),
            ],
          }),
        });
      })));
  });
var hp,
  mp,
  fp,
  pp,
  gp,
  bp,
  vp = l(() => {}),
  _p = l(() => {
    (dp(),
      (hp = Kd()),
      (mp = /* @__PURE__ */ u(lr(), 1)),
      vp(),
      Wm(),
      Jn(),
      Xh(),
      xh(),
      gm(),
      (fp = ur()),
      (pp = oe.cubicBezier(0.33, 0, 0.25, 1)),
      (gp = (0, hp.observer)(function () {
        const {
            state: e,
            handleState: t,
            progressWrapperRef: n,
            immediateAnimation: r,
            stepValues: { progressBarValue: s, progressBarMaxValue: a, deltaFrom: o },
          } = kh(),
          { model: i } = mh(),
          l = i.computes.isNextLevel(),
          c = i.computes.maxLevelReached(),
          u = (0, mp.useMemo)(() => {
            const i = (l && e === _h.newLevelStart) || r;
            return {
              progress: {
                value: s,
                silent: r,
                animationType: l ? $m.simple : $m.grow,
                status: zm.doneInactive,
                maxValue: a,
                className: hm.progressBar,
                maxValueAchieved: s === a,
              },
              delta: r
                ? void 0
                : {
                    from: o,
                    steps: l ? [Bm.shrinking] : [Bm.growing, Bm.shrinking],
                    growAnimationConfig: { duration: i ? 0 : 600, easing: pp },
                    shrinkAnimationConfig: { duration: i ? 0 : 600, easing: pp },
                    onState: (n) => {
                      if (n === Bm.done) {
                        if (e === _h.newLevelProgressFilled) return void t(_h.checkMarkShown);
                        if (e === _h.oldLevelFilled)
                          return c
                            ? void t(_h.maxLevelReached)
                            : l
                              ? void t(_h.progressFade)
                              : void 0;
                      }
                    },
                  },
              fill: { animationConfig: { duration: l ? 0 : 600, easing: pp } },
              wrapper: { ref: n },
            };
          }, [e, l, r, c, s, o, a, t, n]); /* @__PURE__ */ /* @__PURE__ */
        return (0, fp.jsx)(op, {
          wrapperSpringProps: u.wrapper,
          progressBar: u.progress,
          delta: u.delta,
          fill: u.fill,
        });
      })));
  });
function yp() {
  const {
    stepValues: e,
    immediateAnimation: t,
    receivedValueRef: n,
  } = kh(); /* @__PURE__ */ /* @__PURE__ */
  return (0, bp.jsx)(Dh.AnimatedReceivedValue, {
    total: e.totalLabel,
    value: E.formatNumber("integral", e.deltaPoints),
    transition: { immediate: t, ref: n, initial: { opacity: 0, y: "-5rem" } },
  });
}
var wp,
  xp,
  kp,
  Pp,
  Ep = l(() => {
    ($(), Kh(), Xh(), (bp = ur()));
  });
function Cp() {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, xp.jsxs)(Dh, {
    className: hm.progressStats,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, xp.jsx)(bm, {}),
      /* @__PURE__ */
      /* @__PURE__ */ (0, xp.jsx)(gp, {}),
      /* @__PURE__ */
      /* @__PURE__ */ (0, xp.jsxs)("div", {
        className: hm.numberStats,
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(Lm, {}),
          /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(yp, {}),
        ],
      }),
    ],
  });
}
function Sp() {
  const {
    stepValues: e,
    progressStatsLabelRef: t,
    immediateAnimation: n,
    maxLevelReachedMarkRef: r,
  } = kh(); /* @__PURE__ */ /* @__PURE__ */
  return (0, xp.jsx)(Dh, {
    className: hm.progressStats,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsxs)("div", {
      className: ae(hm.label, hm.label__zeroIndent),
      children: [
        /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(Dh.AnimatedLabel, {
          transitionProps: { immediate: n, ref: t },
          text: kp.readOrEmpty(e.labelPathKey),
        }),
        /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(Mh, {
          animationRef: r,
          className: hm.completedMark,
          classNames: { icon: hm.completedMarkIcon },
          springProps: { immediate: n },
        }),
      ],
    }),
  });
}
var jp = l(() => {
  (ne(),
    Fd(),
    Wh(),
    Kh(),
    (wp = Kd()),
    Jn(),
    pm(),
    Xh(),
    jm(),
    qm(),
    xh(),
    _p(),
    Ep(),
    gm(),
    (xp = ur()),
    (kp = t.resolve("strings")),
    (Pp = (0, wp.observer)(function () {
      const { contentRef: e, state: t, immediateAnimation: n } = kh(),
        { model: r } = mh(),
        s = r.computes.maxLevelReached(); /* @__PURE__ */ /* @__PURE__ */
      return (0, xp.jsxs)("div", {
        className: hm.content,
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(Nd, {
            value: t === _h.maxLevelReached || Boolean(s && n),
            className: hm.animatedContent,
            transition: { immediate: n, ref: e, from: { y: "-10rem" }, leave: { y: "10rem" } },
            children: (e) =>
              e
                ? /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(Sp, {})
                : /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(Cp, {}),
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(dm, {}),
        ],
      });
    })));
});
var Rp = l(() => {}),
  Mp = /* @__PURE__ */ c((e) => {
    (ee(), ne(), $(), or(), ir(), Qd(), Gd(), Zd());
    var n = Kd();
    (rh(), Ru(), jd(), uh(), oc(), Jn(), Xh(), jp(), xh());
    var r = ur();
    Rp();
    var s,
      a = "mission-progress:elite-system:random-card",
      o = t.resolve("strings"),
      i = {
        rootId: t.resolve("aliases").read((e) => e.battle_results.progression.Prestige("resId")),
      },
      l = (0, n.observer)(function () {
        const { model: e, controls: t } = mh(),
          n = Gl(),
          s = e.isNavigationEnabled.get(),
          i = e.vehCD.get(),
          l = Vl({
            body: o.readOrEmpty("battle_results.progression.progressUnavailable"),
          }); /* @__PURE__ */ /* @__PURE__ */
        return (0, r.jsx)(Xd, {
          ...(!1 === s && l),
          disabled: !1 === s,
          title: E.toUpperCase(o.readOrEmpty("battle_results.prestige.title")),
          onButtonAction: () => {
            s && t.navigate(i);
          },
          onClick: function (e) {
            s && (n.play("click", { target: a, original: e }), t.navigate(i));
          },
          actionTooltipParams: { body: o.readOrEmpty("tooltips.quests.prestigeProgress.linkBtn") },
          onMouseEnter: (e) => {
            s ? n.play("mouse-enter", { target: a, original: e }) : l.onMouseEnter(e);
          },
          children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(Pp, {}),
        });
      });
    function c(e) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, r.jsx)(hh, {
        options: i,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(ch, {
          soundsOverrides:
            ((t = Hd),
            Object.entries(t).reduce(
              (e, [t, r]) => (
                (e[t] = (e) => {
                  e && e.target in r ? Le.sound(r[e.target]) : n ? n(t, e) : Bl[t]?.(e);
                }),
                e
              ),
              {},
            )),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(wh, {
            visible: e.animation,
            immediateAnimation: e.immediateAnimation,
            children: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(l, {}),
          }),
        }),
      });
      var t, n;
    }
    e.plugin =
      ((s = async ({ url: e }) => {
        const t = new $t();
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
                      a = 0;
                    function o() {
                      for (; (r = n.pop());)
                        try {
                          if (!r.a && 1 === a)
                            return ((a = 0), n.push(r), Promise.resolve().then(o));
                          if (r.d) {
                            var e = r.d.call(r.v);
                            if (r.a) return ((a |= 2), Promise.resolve(e).then(o, i));
                          } else a |= 1;
                        } catch (e) {
                          return i(e);
                        }
                      if (1 === a) return s !== t ? Promise.reject(s) : Promise.resolve();
                      if (s !== t) throw s;
                    }
                    function i(n) {
                      return ((s = s !== t ? new e(n, s) : n), o());
                    }
                    return o();
                  },
                };
              })();
              const a = th(
                `${(function (e, t = "/") {
                  let n = -1;
                  for (let r = 0; r < e.length; r++) {
                    const s = e[r];
                    if ((s === t && (n = r), "." === s)) return e.slice(0, n);
                  }
                  return e;
                })(e)}/elite_system.css`,
              );
              (t.add(a.cleanup), await a.promise.catch(console.error));
              const o = pt(i, { name: "EliteSystemProgressDataLayer" });
              n.u(((s = o.dispose), { [Symbol.dispose]: s }));
              const l = o.readByPath("gainedXP"),
                u = o.readByPath("oldXP"),
                d = o.readByPath("oldNextLvlXP"),
                h = o.readByPath("currentPrestigeEmblemModel").type === Wd.MAXIMUM,
                m = u + l > d,
                f = [];
              return (
                h
                  ? f.push({
                      id: er(),
                      item: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(wd, {
                        path: "battle_results.missionsProgress.notificationsTabs.eliteSystem.maxLevel",
                      }),
                    })
                  : m &&
                    f.push({
                      id: er(),
                      item: /* @__PURE__ */ /* @__PURE__ */ (0, r.jsx)(wd, {
                        path: "battle_results.missionsProgress.notificationsTabs.eliteSystem.newLevel",
                      }),
                    }),
                {
                  animated: !0,
                  notifications: f,
                  component: c,
                  categoryOrder: m ? 600 * tr : 600,
                  completed: m,
                }
              );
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
      async (e) => ({ ...(await s(e)), id: e.id }));
  });
export default Mp();
