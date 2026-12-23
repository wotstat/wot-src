var e,
  t,
  n = Object.create,
  s = Object.defineProperty,
  r = Object.getOwnPropertyDescriptor,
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
              s(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(a = r(t, l)) || a.enumerable,
              }));
      return e;
    })(!t && e && e.__esModule ? l : s(l, "default", { value: e, enumerable: !0 }), e)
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
var p = l(() => {});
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
  y,
  v,
  w,
  x,
  E,
  k,
  T,
  P = l(() => {
    (p(),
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
          return void 0 === r ? ("silent" !== n && f(`Resource not found: ${s}`, n), t()) : r;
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
function I(e) {
  return e in y;
}
function N(e, t) {
  return window.formatters.getNumberFormat(t, y[e]);
}
function A(e) {
  return e in v;
}
function C(e, t, n = 2) {
  return window.formatters.getRealFormat(t, v[e], n);
}
function M(e, t, n = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, n);
}
function O(e, t, n = !0) {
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
function j(e, n) {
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
  L,
  $ = l(() => {
    (S(),
      h(),
      (y = { integral: 0, gold: 1 }),
      (v = { fractional: 0, woZeroDigits: 1 }),
      (w = Object.keys(y)),
      (x = Object.keys(v)),
      (E = { full: b.FullTime, short: b.ShortTime }),
      (k = Object.keys(E)),
      (T = {
        isNumberFormat: I,
        formatNumber: N,
        numberFormats: w,
        isRealFormat: A,
        formatReal: C,
        realFormats: x,
        formatDateTime: M,
        dateTimeFormats: b,
        formatTime: O,
        timeFormats: k,
        formatRange: j,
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
            : f(`Sound not found: ${e}`, "warn");
        }
      }));
  });
function F(e, t, n) {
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
    (p(),
      _(),
      (L = class {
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
            r = F(s, void 0, e.startsWith("R.strings") ? window : this.root);
          return void 0 === r ? ("silent" !== n && f(`Resource not found: ${s}`, n), t()) : r;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = e.startsWith("R.strings") ? e : m(this.prefix, e),
            n = F(t, void 0, e.startsWith("R.strings") ? window : this.root);
          if (void 0 === n) throw new Error(`Resource not found: ${t}`);
          return n;
        }
        plural(e, t) {
          return this.pluralOr(e, t, () => {});
        }
        pluralOr(e, t, n, s = "silent") {
          const r = e.startsWith("R.strings") ? e : m(this.prefix, e),
            o = F(r, t, e.startsWith("R.strings") ? window : this.root);
          return void 0 === o ? ("silent" !== s && f(`Resource not found: ${r}`, s), n()) : o;
        }
        pluralOrEmpty(e, t, n = "warn") {
          return this.pluralOr(e, t, () => "", n);
        }
      }));
  });
var G,
  V,
  H,
  Q = l(() => {
    (p(),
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
          return void 0 === r ? ("silent" !== n && f(`Resource not found: ${e}`, n), t()) : r;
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
    ((G = class {
      read(e) {
        return e(window.R.views);
      }
    }),
      (V = class {
        read(e) {
          return e(window.R.aliases);
        }
      }));
  }),
  Y = l(() => {
    ((H = d()),
      h(),
      P(),
      $(),
      U(),
      q(),
      Q(),
      W(),
      t.register({
        strings: (0, H.asFunction)(() => new L()).singleton(),
        images: (0, H.asFunction)(() => new g(window.R.images.gui.maps.icons)).singleton(),
        atlases: (0, H.asFunction)(() => new g(window.R.atlases)).singleton(),
        videos: (0, H.asFunction)(() => new z(window.R.videos)).singleton(),
        views: (0, H.asClass)(G).singleton(),
        aliases: (0, H.asClass)(V).singleton(),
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
    h();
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
          const a = ce(r, t, n);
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
var he,
  me,
  pe = l(() => {});
function fe(e) {
  return { [he]: he, value: e, unit: "millis" };
}
function ge(e) {
  return (0, me[e.unit])(e.value);
}
var _e,
  be = l(() => {
    (pe(),
      (he = Symbol("Duration")),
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
  ye = l(() => {
    be();
  }),
  ve = l(() => {
    (be(), ye());
  }),
  we = l(() => {
    ve();
  }),
  xe = l(() => {
    we();
  }),
  Ee = l(() => {
    Date.now() / 1e3;
  }),
  Re = l(() => {}),
  ke = l(() => {
    (Ee(), (_e = { start: "start", end: "end" }));
  }),
  Te = l(() => {
    ke();
  });
function Pe(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
var Se = l(() => {});
function Ie(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Ne,
  Ae = l(() => {});
function Ce() {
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
              o = Ne[t]((e) => n([e, "outside"]));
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
      e.enabled && Ie(!0);
    },
    disableOutside() {
      e.enabled && Ie(!1);
    },
  };
}
var Me = l(() => {
  (Se(),
    Ae(),
    Pe("clientResized"),
    Pe("self.onScaleUpdated"),
    Pe("clientMinimized"),
    (Ne = { down: Pe("mousedown"), up: Pe("mouseup"), move: Pe("mousemove") }),
    Ce());
});
function Oe(e) {
  engine.call("PlaySound", e);
}
var De,
  je,
  Be,
  Le,
  $e,
  Ue,
  Fe,
  ze,
  qe,
  Ge,
  Ve,
  He,
  Qe = l(() => {
    Me();
  }),
  We = l(() => {
    (Qe(),
      (De = { highlight: "highlight", click: "play", yes1: "yes1" }),
      (je = Object.keys(De).reduce((e, t) => ((e[t] = () => Oe(De[t])), e), {})),
      (Be = { ...je, sound: Oe }));
  }),
  Ye = l(() => {
    (() => {
      let e = 0;
      return () => ++e;
    })();
  }),
  Xe = l(() => {
    Le = { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 };
  }),
  Ze = l(() => {
    (Se(),
      ($e = () => {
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
        onTextureFrozen: Pe("self.onTextureFrozen"),
        onTextureReady: Pe("self.onTextureReady"),
        onDomBuilt: Pe("self.onDomBuilt"),
        onLoaded: Pe("self.onLoaded"),
        onHitTest: $e(),
        onDisplayChanged: Pe("self.onShowingStatusChanged"),
        onFocusUpdated: Pe("self.onFocusChanged"),
        onExternalPaddingsUpdated: Pe("self.onPaddingsUpdated"),
        children: {
          onAdded: Pe("children.onAdded"),
          onLoaded: Pe("children.onLoaded"),
          onRemoved: Pe("children.onRemoved"),
          onAttached: Pe("children.onAttached"),
          onTextureReady: Pe("children.onTextureReady"),
          onRequestPosition: Pe("children.requestPosition"),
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
    ((Fe = {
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
      (Ge = /* @__PURE__ */ new Map()),
      (Ve = /* @__PURE__ */ new Map()),
      (He = {
        close(e) {
          qe("popover" === e ? Fe.popover : Fe.close);
        },
        closeView() {
          qe(Fe.close);
        },
        minimize() {
          qe(Fe.minimize);
        },
        move(e) {
          qe(Fe.move, { isMouseEvent: !0, on: e });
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
            qe(Fe.popover, {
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
            qe(Fe.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, n = 0, s) {
            (qe(Fe.tooltip, {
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
            (qe(Fe.tooltip, { contentID: t, decoratorID: n, targetID: e, on: !1 }),
              Ge.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Ge.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, n = 0, s) {
            (qe(Fe.contextMenu, {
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
            (qe(Fe.contextMenu, {
              contentID: t,
              decoratorID: n,
              targetID: e,
              on: !1,
              isMouseEvent: !1,
            }),
              Ve.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Ve.values());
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
var ot,
  at = l(() => {
    (Qe(),
      Ye(),
      Xe(),
      Ze(),
      tt(),
      rt(),
      Object.keys(Le).reduce(
        (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === Le[t]), e),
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
var lt = l(() => {
    (window.sharedLayout,
      {
        nodeAdded: it(
          (ot = {
            NodeAdded: "layoutNodeAdded",
            NodeUpdated: "layoutNodeUpdated",
            NodeRemoved: "layoutNodeRemoved",
          }).NodeAdded,
        ),
        nodeUpdated: it(ot.NodeUpdated),
        nodeRemoved: it(ot.NodeRemoved),
      });
  }),
  ct = l(() => {
    (xe(), Te(), Qe(), We(), at(), lt());
  }),
  ut = l(() => {
    (ct(), lt());
  });
var dt,
  ht,
  mt = l(() => {}),
  pt = l(() => {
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
  { initializer: e = !0, rootId: t = 0, getRoot: n = ht, context: s = "model" } = {},
  { name: r = "DataLayer" } = {},
) {
  const o = /* @__PURE__ */ new Map(),
    a = { subscribersNotified: new dt() },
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
      throw new Error(`Failure readByPath in ${r}. Root id: ${t}. Context: ${s}:\n${o}\n`);
    }
  };
  function u(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? o.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, r) => {
      const a = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof r ? `${s}.${r}` : s, t, !0);
      return (o.set(a, n), e && n(c(r), []), a);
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
var gt = l(() => {
  (ut(), pt(), (ht = (e) => (0 === e ? window : window.subViews.get(e))));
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
    pt();
  }),
  xt = l(() => {
    (gt(), wt());
  }),
  Et = l(() => {});
function Rt(e, { shallow: t = !0, depth: n = 0, maxDepth: s = 32 } = {}) {
  const r = e,
    o = typeof e;
  if (n > s) throw new Error(`Too deeply nested to copy. Max is ${s}.`);
  if (bt.has(o)) return r;
  if ("function" === o) return;
  if (null === r) return r;
  const a = { depth: n + 1, maxDepth: s };
  if (Array.isArray(r)) return r.map((e) => Rt(e, a));
  if ("object" === o) {
    const s = r.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === s) return e.map((e) => Rt(e.value, a));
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
          vt.has(s) || "function" == typeof n || (e[t] = Rt(n, a));
        }
        return e;
      }
    }
    const o = {};
    for (const e of Object.keys(r)) "function" != typeof r[e] && (o[e] = Rt(r[e], a));
    return o;
  }
  return (console.error("Incorrect value to clone model", r), r);
}
var kt = l(() => {
    ((bt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (yt = new Set(["number", "string", "boolean", "bigint"])),
      (vt = new Set(["Dict"])));
  }),
  Tt = l(() => {}),
  Pt = l(() => {}),
  St = l(() => {}),
  It = l(() => {}),
  Nt = l(() => {}),
  At = l(() => {}),
  Ct = l(() => {
    (Tt(), Pt(), St(), It(), Nt(), At());
  });
var Mt = l(() => {});
function Ot() {}
function Dt(e) {
  return e;
}
function jt() {
  return !1;
}
function Bt() {
  throw new Error("Unreachable absurd brach");
}
var Lt,
  $t = l(() => {});
function Ut(e, t, n, s) {
  return (e.addEventListener(t, n, s), () => e.removeEventListener(t, n, s));
}
var Ft = l(() => {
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
var zt = l(() => {
  $t();
});
var qt,
  Gt,
  Vt = l(() => {}),
  Ht = l(() => {
    ("symbol" != typeof Symbol.dispose &&
      Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
      "symbol" != typeof Symbol.asyncDispose &&
        Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }));
  }),
  Qt = l(() => {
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
        (u.call(d.prototype),
          u.call(p.prototype),
          (self.Headers = a),
          (self.Request = d),
          (self.Response = p),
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
                      t(new p("response" in o ? o.response : o.responseText, s));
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
      function h(e) {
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
  Wt = l(() => {
    (Qt(), (qt = fetch));
  });
function Yt(e, t) {
  return e.reduce((e, n) => ({ ...e, [`${t}_${n}`.toUpperCase()]: `${t}${n}` }), {});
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
function Jt(e, t) {
  return Array.isArray(e) ? e.map(t) : e.map((e, n, s) => t(e?.value, n, s));
}
var en = l(() => {}),
  tn = l(() => {
    en();
  }),
  nn = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  sn = l(() => {
    nn();
  }),
  rn = l(() => {}),
  on = l(() => {}),
  an = l(() => {});
var ln = l(() => {}),
  cn = l(() => {}),
  un = l(() => {}),
  dn = l(() => {}),
  hn = l(() => {}),
  mn = l(() => {});
function pn(e, t) {
  e || console.error(t || "Assertion failed");
}
var fn = l(() => {
  pn.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function gn(e, t, n) {
  return "function" == typeof t
    ? _n(0, e, t)
    : (pn(void 0 !== n, "fn must be defined"), _n(e, t, n));
}
function _n(e, t, n) {
  const s = new Array(t - e);
  for (let r = e; r < t; r++) s[r] = n(r);
  return s;
}
var bn,
  yn,
  vn = l(() => {
    fn();
  }),
  wn = l(() => {}),
  xn = l(() => {}),
  En = l(() => {}),
  Rn = l(() => {}),
  kn = l(() => {}),
  Tn = l(() => {}),
  Pn = l(() => {}),
  Sn = l(() => {}),
  In = l(() => {}),
  Nn = l(() => {
    (ne(), ["ko", "no"].includes(t.resolve("langCode")));
  }),
  An = l(() => {}),
  Cn = l(() => {}),
  Mn = l(() => {}),
  On = l(() => {}),
  Dn = l(() => {}),
  jn = l(() => {}),
  Bn = l(() => {});
function Ln(e) {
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
function $n(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
      );
  for (const [s] of n) t.push(s);
  return t;
}
function Un(e) {
  const t = [],
    n = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
      );
  for (const [s] of n) t.push(s);
  return t;
}
function Fn(e) {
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
function zn(e) {
  return e.split(" ");
}
var qn,
  Gn = l(() => {
    ((bn = { zh_cn: Ln, zh_sg: Ln, zh_tw: Ln, ja: $n, ko: Un, th: Fn }),
      (yn = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Vn = l(() => {}),
  Hn = l(() => {
    (ie(),
      ue(),
      xt(),
      Et(),
      kt(),
      Ct(),
      Mt(),
      ut(),
      $t(),
      Ft(),
      zt(),
      Vt(),
      Ht(),
      Wt(),
      Xt(),
      tn(),
      sn(),
      Kt(),
      rn(),
      on(),
      an(),
      ln(),
      cn(),
      un(),
      dn(),
      Zt(),
      hn(),
      mn(),
      vn(),
      fn(),
      pt(),
      we(),
      wn(),
      xn(),
      En(),
      Rn(),
      kn(),
      Tn(),
      mt(),
      Pn(),
      Sn(),
      In(),
      Nn(),
      Re(),
      Ee(),
      An(),
      Cn(),
      Mn(),
      On(),
      Dn(),
      jn(),
      Bn(),
      Gn(),
      Vn());
  });
function Qn() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}
var Wn,
  Yn,
  Xn,
  Zn,
  Kn = l(() => {
    (se(),
      Hn(),
      (qn = { overview: X, teamsStatistics: Z, progression: K, financialReport: J }),
      Object.values(qn));
  }),
  Jn = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  es = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  }),
  ts = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  });
function ns(e) {
  const n = e;
  return (0, Wn.forwardRef)(function (e, s) {
    const r = e,
      o = (0, Yn.useAdaptive)(r, r.adaptive),
      { path: a, ...i } = o,
      l = o.images ?? t.resolve("images"),
      c = { ...i, ref: s };
    {
      const e = a ? l.readOr(a, Zn, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Xn.jsx)(n, { ...c, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Xn.jsx)(n, { ...c, unknown: !0 });
    }
  });
}
var ss,
  rs,
  os,
  as,
  is,
  ls,
  cs = l(() => {
    (ne(), (Wn = /* @__PURE__ */ u(Jn(), 1)), (Yn = es()), (Xn = ts()), (Zn = () => {}));
  }),
  us = l(() => {
    ((ss = /* @__PURE__ */ u(Jn(), 1)),
      cs(),
      (rs = ts()),
      (os = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, ss.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: n,
            fit: s,
            position: r,
            width: o,
            src: a,
            height: i,
            unselectable: l,
            unknownStyle: c = os,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, rs.jsx)("div", {
            ...u,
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
          unselectable: l,
          ...c
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, rs.jsx)("div", {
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
      (as = ns(
        (0, ss.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: n,
              fit: s,
              position: r,
              width: o,
              src: a,
              height: i,
              unselectable: l,
              unknown: c,
              unknownStyle: u = os,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, rs.jsx)("div", {
              ...d,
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
            unknown: l,
            unselectable: c,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, rs.jsx)("div", {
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
      )),
      ns(
        (0, ss.forwardRef)(function (e, t) {
          const {
            width: n,
            height: s,
            src: r,
            unselectable: o,
            unknown: a,
            unknownStyle: i = os,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, rs.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, rs.jsx)("img", {
                ...l,
                ref: t,
                src: r,
                width: n,
                height: s,
              });
        }),
      ));
  }),
  ds = l(() => {
    is = { base: "Divider_80a19f4b" };
  });
function hs({ classNames: e }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, ls.jsx)("div", {
    className: oe(is.base, e?.base),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, ls.jsx)(as, {
      className: e?.image,
      width: "100%",
      height: "100%",
      path: "post_battle.row_divider",
      fit: "cover",
    }),
  });
}
var ms,
  ps,
  fs,
  gs,
  _s,
  bs,
  ys,
  vs,
  ws,
  xs,
  Es,
  Rs,
  ks = l(() => {
    (us(), Hn(), ds(), (ls = ts()));
  });
function Ts(e, t) {
  Rs ? (t.delete(e), e(0)) : (t.add(e), Ps());
}
function Ps() {
  xs < 0 && ((xs = 0), "demand" !== ps.frameLoop && ws(Ss));
}
function Ss() {
  ~xs && (ws(Ss), ps.batchedUpdates(Is));
}
function Is() {
  const e = xs;
  xs = ps.now();
  const t = vs(xs);
  (t && (As(ys.splice(0, t), (e) => e.handler()), (Es -= t)),
    Es
      ? (gs.flush(),
        ms.flush(e ? Math.min(64, xs - e) : 16.667),
        _s.flush(),
        fs.flush(),
        bs.flush())
      : (xs = -1));
}
function Ns() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(n) {
      ((Es += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((Es -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (Es -= t.size),
        As(t, (t) => t(n) && e.add(t)),
        (Es += e.size),
        (t = e));
    },
  };
}
function As(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      ps.catch(n);
    }
  });
}
var Cs,
  Ms,
  Os,
  Ds,
  js,
  Bs,
  Ls,
  $s,
  Us,
  Fs,
  zs,
  qs,
  Gs,
  Vs,
  Hs,
  Qs,
  Ws,
  Ys,
  Xs,
  Zs,
  Ks,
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
  cr,
  ur,
  dr,
  hr,
  mr,
  pr,
  fr,
  gr,
  _r,
  br,
  yr,
  vr,
  wr,
  xr,
  Er,
  Rr,
  kr,
  Tr,
  Pr,
  Sr,
  Ir,
  Nr,
  Ar,
  Cr,
  Mr,
  Or,
  Dr,
  jr,
  Br,
  Lr,
  $r,
  Ur,
  Fr,
  zr,
  qr,
  Gr,
  Vr,
  Hr,
  Qr,
  Wr,
  Yr,
  Xr = l(() => {
    ((ms = Ns()),
      (ps = (e) => Ts(e, ms)),
      (fs = Ns()),
      (ps.write = (e) => Ts(e, fs)),
      (gs = Ns()),
      (ps.onStart = (e) => Ts(e, gs)),
      (_s = Ns()),
      (ps.onFrame = (e) => Ts(e, _s)),
      (bs = Ns()),
      (ps.onFinish = (e) => Ts(e, bs)),
      (ys = []),
      (ps.setTimeout = (e, t) => {
        const n = ps.now() + t,
          s = () => {
            const e = ys.findIndex((e) => e.cancel == s);
            (~e && ys.splice(e, 1), (Es -= ~e ? 1 : 0));
          },
          r = { time: n, handler: e, cancel: s };
        return (ys.splice(vs(n), 0, r), (Es += 1), Ps(), r);
      }),
      (vs = (e) => ~(~ys.findIndex((t) => t.time > e) || ~ys.length)),
      (ps.cancel = (e) => {
        (gs.delete(e), _s.delete(e), bs.delete(e), ms.delete(e), fs.delete(e));
      }),
      (ps.sync = (e) => {
        ((Rs = !0), ps.batchedUpdates(e), (Rs = !1));
      }),
      (ps.throttle = (e) => {
        let t;
        function n() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function s(...e) {
          ((t = e), ps.onStart(n));
        }
        return (
          (s.handler = e),
          (s.cancel = () => {
            (gs.delete(n), (t = null));
          }),
          s
        );
      }),
      (ws = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (ps.use = (e) => (ws = e)),
      (ps.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (ps.batchedUpdates = (e) => e()),
      (ps.catch = console.error),
      (ps.frameLoop = "always"),
      (ps.advance = () => {
        "demand" !== ps.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : Is();
      }),
      (xs = -1),
      (Es = 0),
      (Rs = !1));
  });
function Zr() {}
function Kr(e, t) {
  if (Fs.arr(e)) {
    if (!Fs.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
function Jr(e, t, n) {
  if (Fs.arr(e)) for (let s = 0; s < e.length; s++) t.call(n, e[s], `${s}`);
  else for (const s in e) e.hasOwnProperty(s) && t.call(n, e[s], s);
}
function eo(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), zs(n, t));
  }
}
function to() {
  (Ks.forEach(no), Ks.clear(), ps(ro));
}
function no(e) {
  Js.includes(e) || so(e);
}
function so(e) {
  Js.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(Js, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function ro(e) {
  const t = er;
  for (let n = 0; n < Js.length; n++) {
    const s = Js[n];
    ((tr = s.priority), s.idle || (Xs(s), s.advance(e), s.idle || t.push(s)));
  }
  return ((tr = 0), ((er = Js).length = 0), (Js = t).length > 0);
}
function oo(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function ao(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function io(e, t, n) {
  const s = n < 0.5 ? n * (1 + t) : n + t - n * t,
    r = 2 * n - s,
    o = ao(r, s, e + 1 / 3),
    a = ao(r, s, e),
    i = ao(r, s, e - 1 / 3);
  return (Math.round(255 * o) << 24) | (Math.round(255 * a) << 16) | (Math.round(255 * i) << 8);
}
function lo(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function co(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function uo(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function ho(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function mo(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = mr.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : Ws && void 0 !== Ws[e]
          ? Ws[e]
          : (t = ir.exec(e))
            ? ((lo(t[1]) << 24) | (lo(t[2]) << 16) | (lo(t[3]) << 8) | 255) >>> 0
            : (t = lr.exec(e))
              ? ((lo(t[1]) << 24) | (lo(t[2]) << 16) | (lo(t[3]) << 8) | uo(t[4])) >>> 0
              : (t = dr.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = pr.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = hr.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = cr.exec(e))
                      ? (255 | io(co(t[1]), ho(t[2]), ho(t[3]))) >>> 0
                      : (t = ur.exec(e))
                        ? (io(co(t[1]), ho(t[2]), ho(t[3])) | uo(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function po(e, t) {
  const n = e[kr];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function fo(e, t) {
  if (e[Rr]) {
    let n = e[kr];
    (n || Ar(e, kr, (n = /* @__PURE__ */ new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function go(e, t) {
  const n = e[kr];
  if (n && n.has(t)) {
    const s = n.size - 1;
    (s ? n.delete(t) : (e[kr] = null), e.observerRemoved && e.observerRemoved(s, t));
  }
}
function _o(e) {
  return Fs.str(e) && ("#" == e[0] || /\d/.test(e) || (!Vs() && jr.test(e)) || e in (Ws || {}));
}
function bo() {
  const e = (0, Cs.useState)()[1],
    t = Qr();
  return () => {
    t.current && e(Math.random());
  };
}
function yo(e) {
  const t = (0, Bs.useRef)();
  return (
    (0, Bs.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var vo,
  wo,
  xo,
  Eo,
  Ro,
  ko,
  To,
  Po,
  So,
  Io,
  No,
  Ao,
  Co,
  Mo,
  Oo,
  Do,
  jo,
  Bo,
  Lo = l(() => {
    (Xr(),
      /* @__PURE__ */ u(Jn(), 1),
      (Cs = /* @__PURE__ */ u(Jn(), 1)),
      (Ms = /* @__PURE__ */ u(Jn(), 1)),
      (Os = /* @__PURE__ */ u(Jn(), 1)),
      (Ds = /* @__PURE__ */ u(Jn(), 1)),
      (js = /* @__PURE__ */ u(Jn(), 1)),
      (Bs = /* @__PURE__ */ u(Jn(), 1)),
      /* @__PURE__ */ u(Jn(), 1),
      (Ls = Object.defineProperty),
      ((e, t) => {
        for (var n in t) Ls(e, n, { get: t[n], enumerable: !0 });
      })(($s = {}), {
        assign: () => Zs,
        colors: () => Ws,
        createStringInterpolator: () => Hs,
        skipAnimation: () => Ys,
        to: () => Qs,
        willAdvance: () => Xs,
      }),
      (Us = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (Fs = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (zs = (e, t) => e.forEach(t)),
      (qs = (e) => (Fs.und(e) ? [] : Fs.arr(e) ? e : [e])),
      (Gs = (e, ...t) => eo(e, (e) => e(...t))),
      (Vs = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (Ws = null),
      (Ys = !1),
      (Xs = Zr),
      (Zs = (e) => {
        (e.to && (Qs = e.to),
          e.now && (ps.now = e.now),
          void 0 !== e.colors && (Ws = e.colors),
          null != e.skipAnimation && (Ys = e.skipAnimation),
          e.createStringInterpolator && (Hs = e.createStringInterpolator),
          e.requestAnimationFrame && ps.use(e.requestAnimationFrame),
          e.batchedUpdates && (ps.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (Xs = e.willAdvance),
          e.frameLoop && (ps.frameLoop = e.frameLoop));
      }),
      (Ks = /* @__PURE__ */ new Set()),
      (Js = []),
      (er = []),
      (tr = 0),
      (nr = {
        get idle() {
          return !Ks.size && !Js.length;
        },
        start(e) {
          tr > e.priority ? (Ks.add(e), ps.onStart(to)) : (no(e), ps(ro));
        },
        advance: ro,
        sort(e) {
          if (tr) ps.onFrame(() => nr.sort(e));
          else {
            const t = Js.indexOf(e);
            ~t && (Js.splice(t, 1), so(e));
          }
        },
        clear() {
          ((Js = []), Ks.clear());
        },
      }),
      (sr = (e, t, n) => Math.min(Math.max(n, e), t)),
      (rr = {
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
      (ar = (or = "[-+]?\\d*\\.?\\d+") + "%"),
      (ir = new RegExp("rgb" + oo(or, or, or))),
      (lr = new RegExp("rgba" + oo(or, or, or, or))),
      (cr = new RegExp("hsl" + oo(or, ar, ar))),
      (ur = new RegExp("hsla" + oo(or, ar, ar, or))),
      (dr = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (hr = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (mr = /^#([0-9a-fA-F]{6})$/),
      (pr = /^#([0-9a-fA-F]{8})$/),
      (fr = (e, t, n) => {
        if (Fs.fun(e)) return e;
        if (Fs.arr(e)) return fr({ range: e, output: t, extrapolate: n });
        if (Fs.str(e.output[0])) return Hs(e);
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
            let c = l ? l(e) : e;
            if (c < t) {
              if ("identity" === a) return c;
              "clamp" === a && (c = t);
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
                  (c = o(c)),
                  s === -1 / 0 ? (c = -c) : r === 1 / 0 ? (c += s) : (c = c * (r - s) + s),
                  c);
          })(e, o[t], o[t + 1], r[t], r[t + 1], l, a, i, s.map);
        };
      }),
      (gr =
        (e, t = "end") =>
        (n) => {
          const s = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
          return sr(0, 1, ("end" === t ? Math.floor(s) : Math.ceil(s)) / e);
        }),
      (br = 1.525 * (_r = 1.70158)),
      (yr = _r + 1),
      (vr = (2 * Math.PI) / 3),
      (wr = (2 * Math.PI) / 4.5),
      (Er = {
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
        easeInBack: (e) => yr * e * e * e - _r * e * e,
        easeOutBack: (e) => 1 + yr * Math.pow(e - 1, 3) + _r * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - br)) / 2
            : (Math.pow(2 * e - 2, 2) * ((br + 1) * (2 * e - 2) + br) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * vr),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * vr) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * wr)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * wr)) / 2 + 1,
        easeInBounce: (e) => 1 - xr(1 - e),
        easeOutBounce: (xr = (e) => {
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
        easeInOutBounce: (e) => (e < 0.5 ? (1 - xr(1 - 2 * e)) / 2 : (1 + xr(2 * e - 1)) / 2),
        steps: gr,
      }),
      (Rr = Symbol.for("FluidValue.get")),
      (kr = Symbol.for("FluidValue.observers")),
      (Tr = (e) => Boolean(e && e[Rr])),
      (Pr = (e) => (e && e[Rr] ? e[Rr]() : e)),
      (Sr = (e) => e[kr] || null),
      (Ir = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          Nr(this, e);
        }
      }),
      (Nr = (e, t) => Ar(e, Rr, t)),
      (Ar = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (Cr = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (Mr =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (Or = new RegExp(`(${Cr.source})(%|[a-z]+)`, "i")),
      (Dr = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (jr = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (Br = (e) => {
        const [t, n] = Lr(e);
        if (!t || Vs()) return e;
        const s = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (s) return s.trim();
        if (n && n.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
          return t || e;
        }
        return n && jr.test(n) ? Br(n) : n || e;
      }),
      (Lr = (e) => {
        const t = jr.exec(e);
        if (!t) return [,];
        const [, n, s] = t;
        return [n, s];
      }),
      (Ur = (e, t, n, s, r) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(s)}, ${r})`),
      (Fr = (e) => {
        $r || ($r = Ws ? new RegExp(`(${Object.keys(Ws).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => Pr(e).replace(jr, Br).replace(Mr, mo).replace($r, mo)),
          n = t.map((e) => e.match(Cr).map(Number)),
          s = n[0]
            .map((e, t) =>
              n.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => fr({ ...e, output: t }));
        return (e) => {
          const n = !Or.test(t[0]) && t.find((e) => Or.test(e))?.replace(Cr, "");
          let r = 0;
          return t[0].replace(Cr, () => `${s[r++](e)}${n || ""}`).replace(Dr, Ur);
        };
      }),
      (zr = "react-spring: "),
      (Gr = (qr = (e) => {
        const t = e;
        let n = !1;
        if ("function" != typeof t) throw new TypeError(`${zr}once requires a function parameter`);
        return (...e) => {
          n || (t(...e), (n = !0));
        };
      })(console.warn)),
      (Vr = qr(console.warn)),
      (Hr = Vs() ? Os.useEffect : Os.useLayoutEffect),
      (Qr = () => {
        const e = (0, Ms.useRef)(!1);
        return (
          Hr(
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
      (Wr = (e) => (0, js.useEffect)(e, Yr)),
      (Yr = []));
  });
function $o(e) {
  return (_o(e) ? Io : So).create(e);
}
function Uo(e) {
  const t = Ro(e);
  return t ? t.constructor : Fs.arr(e) ? Co : _o(e) ? Io : So;
}
var Fo,
  zo,
  qo,
  Go,
  Vo,
  Ho,
  Qo,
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
  ra,
  oa,
  aa,
  ia,
  la,
  ca,
  ua,
  da,
  ha,
  ma,
  pa,
  fa,
  ga,
  _a,
  ba,
  ya,
  va,
  wa,
  xa,
  Ea,
  Ra,
  ka,
  Ta,
  Pa,
  Sa,
  Ia,
  Na,
  Aa = l(() => {
    (Lo(),
      (vo = /* @__PURE__ */ u(Jn(), 1)),
      (wo = /* @__PURE__ */ u(Jn(), 1)),
      (xo = Symbol.for("Animated:node")),
      (Eo = (e) => !!e && e[xo] === e),
      (Ro = (e) => e && e[xo]),
      (ko = (e, t) => Us(e, xo, t)),
      (To = (e) => e && e[xo] && e[xo].getPayload()),
      (Po = class {
        constructor() {
          ko(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (So = class extends Po {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            Fs.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new So(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            Fs.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            Fs.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (Io = class extends So {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = fr({ output: [e, e] })));
        }
        static create(e) {
          return new Io(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (Fs.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = fr({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (No = { dependencies: null }),
      (Ao = class extends Po {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            Jr(this.source, (n, s) => {
              Eo(n) ? (t[s] = n.getValue(e)) : Tr(n) ? (t[s] = Pr(n)) : e || (t[s] = n);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && zs(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (Jr(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          No.dependencies && Tr(e) && No.dependencies.add(e);
          const t = To(e);
          t && zs(t, (e) => this.add(e));
        }
      }),
      (Co = class extends Ao {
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
            : (super.setValue(e.map($o)), !0);
        }
      }),
      (Mo = (e, t) => {
        const n = !Fs.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, wo.forwardRef)((s, r) => {
          const o = (0, wo.useRef)(null),
            a =
              n &&
              (0, wo.useCallback)(
                (e) => {
                  o.current = (function (e, t) {
                    return (e && (Fs.fun(e) ? e(t) : (e.current = t)), t);
                  })(r, e);
                },
                [r],
              ),
            [i, l] = (function (e, t) {
              const n = /* @__PURE__ */ new Set();
              return (
                (No.dependencies = n),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new Ao(e)),
                (No.dependencies = null),
                [e, n]
              );
            })(s, t),
            c = bo(),
            u = () => {
              const e = o.current;
              (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && c());
            },
            d = new Oo(u, l),
            h = (0, wo.useRef)();
          (Hr(
            () => (
              (h.current = d),
              zs(l, (e) => fo(e, d)),
              () => {
                h.current &&
                  (zs(h.current.deps, (e) => go(e, h.current)), ps.cancel(h.current.update));
              }
            ),
          ),
            (0, wo.useEffect)(u, []),
            Wr(() => () => {
              const e = h.current;
              zs(e.deps, (t) => go(t, e));
            }));
          const m = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return vo.createElement(e, { ...m, ref: a });
        });
      }),
      (Oo = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && ps.write(this.update);
        }
      }),
      (Do = Symbol.for("AnimatedComponent")),
      (jo = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: n = (e) => new Ao(e),
          getComponentProps: s = (e) => e,
        } = {},
      ) => {
        const r = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: s },
          o = (e) => {
            const t = Bo(e) || "Anonymous";
            return (
              ((e = Fs.str(e)
                ? o[e] || (o[e] = Mo(e, r))
                : e[Do] || (e[Do] = Mo(e, r))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          Jr(e, (t, n) => {
            (Fs.arr(e) && (n = Bo(t)), (o[n] = o(t)));
          }),
          { animated: o }
        );
      }),
      (Bo = (e) =>
        Fs.str(e)
          ? e
          : e && Fs.str(e.displayName)
            ? e.displayName
            : (Fs.fun(e) && e.name) || null));
  }),
  Ca = l(() => {});
function Ma(e, ...t) {
  return Fs.fun(e) ? e(...t) : e;
}
function Oa(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (Jr(e, (e, s) => {
        Jo[s] || ((t[s] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (Jr(e, (e, s) => s in t || (n[s] = e)), n);
  }
  return { ...e };
}
function Da(e) {
  return (
    (e = Pr(e)),
    Fs.arr(e)
      ? e.map(Da)
      : _o(e)
        ? $s.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function ja(e) {
  for (const t in e) return !0;
  return !1;
}
function Ba(e) {
  return Fs.fun(e) || (Fs.arr(e) && Fs.obj(e[0]));
}
function La(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function $a(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function Ua(e, t) {
  if (Fs.und(t.decay)) {
    const n = !Fs.und(t.tension) || !Fs.und(t.friction);
    ((!n && Fs.und(t.frequency) && Fs.und(t.damping) && Fs.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
function Fa(e, { key: t, props: n, defaultProps: s, state: r, actions: o }) {
  return new Promise((a, i) => {
    let l,
      c,
      u = Qo(n.cancel ?? s?.cancel, t);
    if (u) m();
    else {
      Fs.und(n.pause) || (r.paused = Qo(n.pause, t));
      let e = s?.pause;
      (!0 !== e && (e = r.paused || Qo(e, t)),
        (l = Ma(n.delay || 0, t)),
        e ? (r.resumeQueue.add(h), o.pause()) : (o.resume(), h()));
    }
    function d() {
      (r.resumeQueue.add(h), r.timeouts.delete(c), c.cancel(), (l = c.time - ps.now()));
    }
    function h() {
      l > 0 && !$s.skipAnimation
        ? ((r.delayed = !0), (c = ps.setTimeout(m, l)), r.pauseQueue.add(d), r.timeouts.add(c))
        : m();
    }
    function m() {
      (r.delayed && (r.delayed = !1),
        r.pauseQueue.delete(d),
        r.timeouts.delete(c),
        e <= (r.cancelId || 0) && (u = !0));
      try {
        o.start({ ...n, callId: e, cancel: u }, a);
      } catch (t) {
        i(t);
      }
    }
  });
}
function za(e, t, n, s) {
  const { callId: r, parentId: o, onRest: a } = t,
    { asyncTo: i, promise: l } = n;
  return o || e !== i || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = r), (n.asyncTo = e));
        const c = Zo(t, (e, t) => ("onRest" === t ? void 0 : e));
        let u, d;
        const h = new Promise((e, t) => ((u = e), (d = t))),
          m = (e) => {
            const t = (r <= (n.cancelId || 0) && ia(s)) || (r !== n.asyncId && aa(s, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          p = (e, t) => {
            const o = new la(),
              a = new ca();
            return (async () => {
              if ($s.skipAnimation) throw (qa(n), (a.result = aa(s, !1)), d(a), a);
              m(o);
              const i = Fs.obj(e) ? { ...e } : { ...t, to: e };
              ((i.parentId = r),
                Jr(c, (e, t) => {
                  Fs.und(i[t]) && (i[t] = e);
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
        let f;
        if ($s.skipAnimation) return (qa(n), aa(s, !1));
        try {
          let t;
          ((t = Fs.arr(e)
            ? (async (e) => {
                for (const t of e) await p(t);
              })(e)
            : Promise.resolve(e(p, s.stop.bind(s)))),
            await Promise.all([t.then(u), h]),
            (f = aa(s.get(), !0, !1)));
        } catch (g) {
          if (g instanceof la) f = g.result;
          else {
            if (!(g instanceof ca)) throw g;
            f = g.result;
          }
        } finally {
          r == n.asyncId &&
            ((n.asyncId = o), (n.asyncTo = o ? i : void 0), (n.promise = o ? l : void 0));
        }
        return (
          Fs.fun(a) &&
            ps.batchedUpdates(() => {
              a(f, s, s.item);
            }),
          f
        );
      })())
    : l;
}
function qa(e, t) {
  (eo(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function Ga(e, t) {
  const n = Da(t);
  return Kr(Da(e.get()), n);
}
function Va(e, t = e.loop, n = e.to) {
  const s = Ma(t);
  if (s) {
    const r = !0 !== s && Oa(s),
      o = (r || e).reverse,
      a = !r || r.reset;
    return Ha({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !o || Ba(n) ? n : void 0,
      from: a ? e.from : void 0,
      reset: a,
      ...r,
    });
  }
}
function Ha(e) {
  const { to: t, from: n } = (e = Oa(e)),
    s = /* @__PURE__ */ new Set();
  return (
    Fs.obj(t) && Wa(t, s),
    Fs.obj(n) && Wa(n, s),
    (e.keys = s.size ? Array.from(s) : null),
    e
  );
}
function Qa(e) {
  const t = Ha(e);
  return (Fs.und(t.default) && (t.default = Zo(t)), t);
}
function Wa(e, t) {
  Jr(e, (e, n) => null != e && t.add(n));
}
function Ya(e, t, n) {
  e.animation[n] = t[n] !== Yo(t, n) ? Wo(t[n], e.key) : void 0;
}
function Xa(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
function Za(e, t) {
  return Promise.all(t.map((t) => Ka(e, t))).then((t) => ra(e, t));
}
async function Ka(e, t, n) {
  const { keys: s, to: r, from: o, loop: a, onRest: i, onResolve: l } = t,
    c = Fs.obj(t.default) && t.default;
  (a && (t.loop = !1), !1 === r && (t.to = null), !1 === o && (t.from = null));
  const u = Fs.arr(r) || Fs.fun(r) ? r : void 0;
  u
    ? ((t.to = void 0), (t.onRest = void 0), c && (c.onRest = void 0))
    : zs(wa, (n) => {
        const s = t[n];
        if (Fs.fun(s)) {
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
    ? ((d.paused = t.pause), Gs(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const h = (s || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    m = !0 === t.cancel || !0 === Yo(t, "cancel");
  ((u || (m && d.asyncId)) &&
    h.push(
      Fa(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: Zr,
          resume: Zr,
          start(t, n) {
            m ? (qa(d, e._lastAsyncId), n(ia(e))) : ((t.onRest = i), n(za(u, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const p = ra(e, await Promise.all(h));
  if (a && p.finished && (!n || !p.noop)) {
    const n = Va(t, a, r);
    if (n) return (si(e, [n]), Ka(e, n, !0));
  }
  return (l && ps.batchedUpdates(() => l(p, e, e.item)), p);
}
function Ja(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      zs(qs(t), (e) => {
        (Fs.und(e.keys) && (e = Ha(e)),
          Fs.obj(e.to) || (e = { ...e, to: void 0 }),
          ni(n, e, (e) => ti(e)));
      }),
    ei(e, n),
    n
  );
}
function ei(e, t) {
  Jr(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), fo(t, e));
  });
}
function ti(e, t) {
  const n = new ya();
  return ((n.key = e), t && fo(n, t), n);
}
function ni(e, t, n) {
  t.keys &&
    zs(t.keys, (s) => {
      (e[s] || (e[s] = n(s)))._prepareNode(t);
    });
}
function si(e, t) {
  zs(t, (t) => {
    ni(e.springs, t, (t) => ti(t, e));
  });
}
function ri(e, t) {
  const n = Fs.fun(e),
    [[s], r] = (function (e, t, n) {
      const s = Fs.fun(t) && t;
      s && !n && (n = []);
      const r = (0, Fo.useMemo)(() => (s || 3 == arguments.length ? Ta() : void 0), []),
        o = (0, Fo.useRef)(0),
        a = bo(),
        i = (0, Fo.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = Ja(e, t);
              return o.current > 0 && !i.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? Za(e, t)
                : new Promise((s) => {
                    (ei(e, n),
                      i.queue.push(() => {
                        s(Za(e, t));
                      }),
                      a());
                  });
            },
          }),
          [],
        ),
        l = (0, Fo.useRef)([...i.ctrls]),
        c = [],
        u = yo(e) || 0;
      function d(e, n) {
        for (let r = e; r < n; r++) {
          const e = l.current[r] || (l.current[r] = new Ea(null, i.flush)),
            n = s ? s(r, e) : t[r];
          n && (c[r] = Qa(n));
        }
      }
      ((0, Fo.useMemo)(() => {
        (zs(l.current.slice(e, u), (e) => {
          (La(e, r), e.stop(!0));
        }),
          (l.current.length = e),
          d(u, e));
      }, [e]),
        (0, Fo.useMemo)(() => {
          d(0, Math.min(u, e));
        }, n));
      const h = l.current.map((e, t) => Ja(e, c[t])),
        m = (0, Fo.useContext)(Ra),
        p = m !== yo(m) && ja(m);
      (Hr(() => {
        (o.current++, (i.ctrls = l.current));
        const { queue: e } = i;
        (e.length && ((i.queue = []), zs(e, (e) => e())),
          zs(l.current, (e, t) => {
            (r?.add(e), p && e.start({ default: m }));
            const n = c[t];
            n && ($a(e, n.ref), e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        Wr(() => () => {
          zs(i.ctrls, (e) => e.stop(!0));
        }));
      const f = h.map((e) => ({ ...e }));
      return r ? [f, r] : f;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [s, r] : s;
}
function oi(e, t, n) {
  const s = Fs.fun(t) && t,
    {
      reset: r,
      sort: o,
      trail: a = 0,
      expires: i = !0,
      exitBeforeEnter: l = !1,
      onDestroyed: c,
      ref: u,
      config: d,
    } = s ? s() : t,
    h = (0, Ho.useMemo)(() => (s || 3 == arguments.length ? Ta() : void 0), []),
    m = qs(e),
    p = [],
    f = (0, Ho.useRef)(null),
    g = r ? null : f.current;
  (Hr(() => {
    f.current = p;
  }),
    Wr(
      () => (
        zs(p, (e) => {
          (h?.add(e.ctrl), (e.ctrl.ref = h));
        }),
        () => {
          zs(f.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), La(e.ctrl, h), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const _ = (function (e, { key: t, keys: n = t }, s) {
      if (null === n) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const n = s && s.find((n) => n.item === e && "leave" !== n.phase && !t.has(n));
          return n ? (t.add(n), n.key) : Ia++;
        });
      }
      return Fs.und(n) ? e : Fs.fun(n) ? e.map(n) : qs(n);
    })(m, s ? s() : t, g),
    b = (r && f.current) || [];
  Hr(() =>
    zs(b, ({ ctrl: e, item: t, key: n }) => {
      (La(e, h), Ma(c, t, n));
    }),
  );
  const y = [];
  if (
    (g &&
      zs(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = y[t] = _.indexOf(e.key)) && (p[t] = e);
      }),
    zs(m, (e, t) => {
      p[t] ||
        ((p[t] = { key: _[t], item: e, phase: "mount", ctrl: new Ea() }), (p[t].ctrl.item = e));
    }),
    y.length)
  ) {
    let e = -1;
    const { leave: n } = s ? s() : t;
    zs(y, (t, s) => {
      const r = g[s];
      ~t ? ((e = p.indexOf(r)), (p[e] = { ...r, item: m[t] })) : n && p.splice(++e, 0, r);
    });
  }
  Fs.fun(o) && p.sort((e, t) => o(e.item, t.item));
  let v = -a;
  const w = bo(),
    x = Zo(t),
    E = /* @__PURE__ */ new Map(),
    R = (0, Ho.useRef)(/* @__PURE__ */ new Map()),
    k = (0, Ho.useRef)(!1);
  zs(p, (e, n) => {
    const r = e.key,
      o = e.phase,
      c = s ? s() : t;
    let h, m;
    const p = Ma(c.delay || 0, r);
    if ("mount" == o) ((h = c.enter), (m = "enter"));
    else {
      const e = _.indexOf(r) < 0;
      if ("leave" != o)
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
    if (((h = Ma(h, e.item, n)), (h = Fs.obj(h) ? Oa(h) : { to: h }), !h.config)) {
      const t = d || x.config;
      h.config = Ma(t, e.item, n, m);
    }
    v += a;
    const b = { ...x, delay: p + v, ref: u, immediate: c.immediate, reset: !1, ...h };
    if ("enter" == m && Fs.und(b.from)) {
      const r = s ? s() : t;
      b.from = Ma(Fs.und(r.initial) || g ? r.from : r.initial, e.item, n);
    }
    const { onResolve: y } = b;
    b.onResolve = (e) => {
      Ma(y, e);
      const t = f.current,
        n = t.find((e) => e.key === r);
      if (n && (!e.cancelled || "update" == n.phase) && n.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == n.phase) {
          const t = Ma(i, n.item);
          if (!1 !== t) {
            const s = !0 === t ? 0 : t;
            if (((n.expired = !0), !e && s > 0))
              return void (s <= 2147483647 && (n.expirationId = setTimeout(w, s)));
          }
        }
        e && t.some((e) => e.expired) && (R.current.delete(n), l && (k.current = !0), w());
      }
    };
    const T = Ja(e.ctrl, b);
    "leave" === m && l
      ? R.current.set(e, { phase: m, springs: T, payload: b })
      : E.set(e, { phase: m, springs: T, payload: b });
  });
  const T = (0, Ho.useContext)(Ra),
    P = T !== yo(T) && ja(T);
  (Hr(() => {
    P &&
      zs(p, (e) => {
        e.ctrl.start({ default: T });
      });
  }, [T]),
    zs(E, (e, t) => {
      if (R.current.size) {
        const e = p.findIndex((e) => e.key === t.key);
        p.splice(e, 1);
      }
    }),
    Hr(
      () => {
        zs(R.current.size ? R.current : E, ({ phase: e, payload: t }, n) => {
          const { ctrl: s } = n;
          ((n.phase = e),
            h?.add(s),
            P && "enter" == e && s.start({ default: T }),
            t &&
              ($a(s, t.ref),
              (!s.ref && !h) || k.current
                ? (s.start(t), k.current && (k.current = !1))
                : s.update(t)));
        });
      },
      r ? void 0 : n,
    ));
  const S = (e) =>
    /* @__PURE__ */ Vo.createElement(
      Vo.Fragment,
      null,
      p.map((t, n) => {
        const { springs: s } = E.get(t) || t.ctrl,
          r = e({ ...s }, t.item, t, n);
        return r && r.type
          ? /* @__PURE__ */ Vo.createElement(r.type, {
              ...r.props,
              key: Fs.str(t.key) || Fs.num(t.key) ? t.key : t.ctrl.id,
              ref: r.ref,
            })
          : r;
      }),
    );
  return h ? [S, h] : S;
}
function ai(e) {
  return !1 !== e.idle;
}
function ii(e) {
  return !e.size || Array.from(e).every(ai);
}
function li(e) {
  e.idle ||
    ((e.idle = !0),
    zs(To(e), (e) => {
      e.done = !0;
    }),
    po(e, { type: "idle", parent: e }));
}
var ci,
  ui,
  di,
  hi,
  mi,
  pi,
  fi,
  gi,
  _i,
  bi,
  yi,
  vi,
  wi,
  xi,
  Ei,
  Ri = l(() => {
    var e, t;
    (Lo(),
      (Fo = /* @__PURE__ */ u(Jn(), 1)),
      Aa(),
      (zo = /* @__PURE__ */ u(Jn(), 1)),
      (qo = /* @__PURE__ */ u(Jn(), 1)),
      (Go = /* @__PURE__ */ u(Jn(), 1)),
      (Vo = /* @__PURE__ */ u(Jn(), 1)),
      (Ho = /* @__PURE__ */ u(Jn(), 1)),
      /* @__PURE__ */ u(Jn(), 1),
      Ca(),
      (Qo = (e, t) => !0 === e || !!(t && e && (Fs.fun(e) ? e(t) : qs(e).includes(t)))),
      (Wo = (e, t) => (Fs.obj(e) ? t && e[t] : e)),
      (Yo = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (Xo = (e) => e),
      (Zo = (e, t = Xo) => {
        let n = Ko;
        e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
        const s = {};
        for (const r of n) {
          const n = t(e[r], r);
          Fs.und(n) || (s[r] = n);
        }
        return s;
      }),
      (Ko = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (Jo = {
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
      (ea = {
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
        easing: Er.linear,
        clamp: !1,
      }),
      (ta = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, ea));
        }
      }),
      (na = []),
      (sa = class {
        constructor() {
          ((this.changed = !1),
            (this.values = na),
            (this.toValues = null),
            (this.fromValues = na),
            (this.config = new ta()),
            (this.immediate = !1));
        }
      }),
      (ra = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? ia(e.get())
            : t.every((e) => e.noop)
              ? oa(e.get())
              : aa(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (oa = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (aa = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n })),
      (ia = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      (la = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (ca = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (ua = (e) => e instanceof ha),
      (da = 1),
      (ha = class extends Ir {
        constructor() {
          (super(...arguments), (this.id = da++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = Ro(this);
          return e && e.getValue();
        }
        to(...e) {
          return $s.to(this, e);
        }
        interpolate(...e) {
          return (
            Gr(`${zr}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            $s.to(this, e)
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
          po(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || nr.sort(this), po(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (ma = Symbol.for("SpringPhase")),
      (pa = (e) => (1 & e[ma]) > 0),
      (fa = (e) => (2 & e[ma]) > 0),
      (ga = (e) => (4 & e[ma]) > 0),
      (_a = (e, t) => (t ? (e[ma] |= 3) : (e[ma] &= -3))),
      (ba = (e, t) => (t ? (e[ma] |= 4) : (e[ma] &= -5))),
      (ya = class extends ha {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new sa()),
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
            !Fs.und(e) || !Fs.und(t))
          ) {
            const n = Fs.obj(e) ? { ...e } : { ...t, from: e };
            (Fs.und(n.default) && (n.default = !0), this.start(n));
          }
        }
        get idle() {
          return !(fa(this) || this._state.asyncTo) || ga(this);
        }
        get goal() {
          return Pr(this.animation.to);
        }
        get velocity() {
          const e = Ro(this);
          return e instanceof So
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return pa(this);
        }
        get isAnimating() {
          return fa(this);
        }
        get isPaused() {
          return ga(this);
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
            a = To(s.to);
          (!a && Tr(s.to) && (r = qs(Pr(s.to))),
            s.values.forEach((i, l) => {
              if (i.done) return;
              const c = i.constructor == Io ? 1 : a ? a[l].lastPosition : r[l];
              let u = s.immediate,
                d = c;
              if (!u) {
                if (((d = i.lastPosition), o.tension <= 0)) return void (i.done = !0);
                let t = (i.elapsedTime += e);
                const n = s.fromValues[l],
                  r =
                    null != i.v0 ? i.v0 : (i.v0 = Fs.arr(o.velocity) ? o.velocity[l] : o.velocity);
                let a;
                const h = o.precision || (n == c ? 0.005 : Math.min(1, 0.001 * Math.abs(c - n)));
                if (Fs.und(o.duration))
                  if (o.decay) {
                    const e = !0 === o.decay ? 0.998 : o.decay,
                      s = Math.exp(-(1 - e) * t);
                    ((d = n + (r / (1 - e)) * (1 - s)),
                      (u = Math.abs(i.lastPosition - d) <= h),
                      (a = r * s));
                  } else {
                    a = null == i.lastVelocity ? r : i.lastVelocity;
                    const t = o.restVelocity || h / 10,
                      s = o.clamp ? 0 : o.bounce,
                      l = !Fs.und(s),
                      m = n == c ? i.v0 > 0 : n < c;
                    let p,
                      f = !1;
                    const g = 1,
                      _ = Math.ceil(e / g);
                    for (
                      let e = 0;
                      e < _ && ((p = Math.abs(a) > t), p || ((u = Math.abs(c - d) <= h), !u));
                      ++e
                    ) {
                      l && ((f = d == c || d > c == m), f && ((a = -a * s), (d = c)));
                      ((a +=
                        ((1e-6 * -o.tension * (d - c) + 0.001 * -o.friction * a) / o.mass) * g),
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
                    (d = n + o.easing(s) * (c - n)),
                    (a = (d - i.lastPosition) / e),
                    (u = 1 == s));
                }
                ((i.lastVelocity = a),
                  Number.isNaN(d) && (console.warn("Got NaN while animating:", this), (u = !0)));
              }
              (a && !a[l].done && (u = !1),
                u ? (i.done = !0) : (t = !1),
                i.setValue(d, o.round) && (n = !0));
            }));
          const i = Ro(this),
            l = i.getValue();
          if (t) {
            const e = Pr(s.to);
            ((l === e && !n) || o.decay
              ? n && o.decay && this._onChange(l)
              : (i.setValue(e), this._onChange(e)),
              this._stop());
          } else n && this._onChange(l);
        }
        set(e) {
          return (
            ps.batchedUpdates(() => {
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
          if (fa(this)) {
            const { to: e, config: t } = this.animation;
            ps.batchedUpdates(() => {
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
            Fs.und(e)
              ? ((n = this.queue || []), (this.queue = []))
              : (n = [Fs.obj(e) ? e : { ...t, to: e }]),
            Promise.all(n.map((e) => this._update(e))).then((e) => ra(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            qa(this._state, e && this._lastCallId),
            ps.batchedUpdates(() => this._stop(t, e)),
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
          ((n = Fs.obj(n) ? n[t] : n),
            (null == n || Ba(n)) && (n = void 0),
            (s = Fs.obj(s) ? s[t] : s),
            null == s && (s = void 0));
          const r = { to: n, from: s };
          return (
            pa(this) ||
              (e.reverse && ([n, s] = [s, n]),
              (s = Pr(s)),
              Fs.und(s) ? Ro(this) || this._set(n) : this._set(s)),
            r
          );
        }
        _update({ ...e }, t) {
          const { key: n, defaultProps: s } = this;
          (e.default &&
            Object.assign(
              s,
              Zo(e, (e, t) => (/^on/.test(t) ? Wo(e, n) : e)),
            ),
            Ya(this, e, "onProps"),
            Xa(this, "onProps", e, this));
          const r = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const o = this._state;
          return Fa(++this._lastCallId, {
            key: n,
            props: e,
            defaultProps: s,
            state: o,
            actions: {
              pause: () => {
                ga(this) ||
                  (ba(this, !0),
                  Gs(o.pauseQueue),
                  Xa(this, "onPause", aa(this, Ga(this, this.animation.to)), this));
              },
              resume: () => {
                ga(this) &&
                  (ba(this, !1),
                  fa(this) && this._resume(),
                  Gs(o.resumeQueue),
                  Xa(this, "onResume", aa(this, Ga(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, r),
            },
          }).then((n) => {
            if (e.loop && n.finished && (!t || !n.noop)) {
              const t = Va(e);
              if (t) return this._update(t, !0);
            }
            return n;
          });
        }
        _merge(e, t, n) {
          if (t.cancel) return (this.stop(!0), n(ia(this)));
          const s = !Fs.und(e.to),
            r = !Fs.und(e.from);
          if (s || r) {
            if (!(t.callId > this._lastToId)) return n(ia(this));
            this._lastToId = t.callId;
          }
          const { key: o, defaultProps: a, animation: i } = this,
            { to: l, from: c } = i;
          let { to: u = l, from: d = c } = e;
          (!r || s || (t.default && !Fs.und(u)) || (u = d), t.reverse && ([u, d] = [d, u]));
          const h = !Kr(d, c);
          (h && (i.from = d), (d = Pr(d)));
          const m = !Kr(u, l);
          m && this._focus(u);
          const p = Ba(t.to),
            { config: f } = i,
            { decay: g, velocity: _ } = f;
          ((s || r) && (f.velocity = 0),
            t.config &&
              !p &&
              (function (e, t, n) {
                (n && (Ua((n = { ...n }), t), (t = { ...n, ...t })), Ua(e, t), Object.assign(e, t));
                for (const a in ea) null == e[a] && (e[a] = ea[a]);
                let { frequency: s, damping: r } = e;
                const { mass: o } = e;
                Fs.und(s) ||
                  (s < 0.01 && (s = 0.01),
                  r < 0 && (r = 0),
                  (e.tension = Math.pow((2 * Math.PI) / s, 2) * o),
                  (e.friction = (4 * Math.PI * r * o) / s));
              })(f, Ma(t.config, o), t.config !== a.config ? Ma(a.config, o) : void 0));
          let b = Ro(this);
          if (!b || Fs.und(u)) return n(aa(this, !0));
          const y = Fs.und(t.reset) ? r && !t.default : !Fs.und(d) && Qo(t.reset, o),
            v = y ? d : this.get(),
            w = Da(u),
            x = Fs.num(w) || Fs.arr(w) || _o(w),
            E = !p && (!x || Qo(a.immediate || t.immediate, o));
          if (m) {
            const e = Uo(u);
            if (e !== b.constructor) {
              if (!E)
                throw Error(
                  `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              b = this._set(w);
            }
          }
          const R = b.constructor;
          let k = Tr(u),
            T = !1;
          if (!k) {
            const e = y || (!pa(this) && h);
            ((m || e) && ((T = Kr(Da(v), w)), (k = !T)),
              ((Kr(i.immediate, E) || E) && Kr(f.decay, g) && Kr(f.velocity, _)) || (k = !0));
          }
          if (
            (T && fa(this) && (i.changed && !y ? (k = !0) : k || this._stop(l)),
            !p &&
              ((k || Tr(l)) &&
                ((i.values = b.getPayload()), (i.toValues = Tr(u) ? null : R == Io ? [1] : qs(w))),
              i.immediate != E && ((i.immediate = E), E || y || this._set(l)),
              k))
          ) {
            const { onRest: e } = i;
            zs(va, (e) => Ya(this, t, e));
            const s = aa(this, Ga(this, l));
            (Gs(this._pendingCalls, s),
              this._pendingCalls.add(n),
              i.changed &&
                ps.batchedUpdates(() => {
                  ((i.changed = !y), e?.(s, this), y ? Ma(a.onRest, s) : i.onStart?.(s, this));
                }));
          }
          (y && this._set(v),
            p
              ? n(za(t.to, t, this._state, this))
              : k
                ? this._start()
                : fa(this) && !m
                  ? this._pendingCalls.add(n)
                  : n(oa(v)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (Sr(this) && this._detach(), (t.to = e), Sr(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (Tr(t) && (fo(t, this), ua(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          Tr(e) && go(e, this);
        }
        _set(e, t = !0) {
          const n = Pr(e);
          if (!Fs.und(n)) {
            const e = Ro(this);
            if (!e || !Kr(n, e.getValue())) {
              const s = Uo(n);
              (e && e.constructor == s ? e.setValue(n) : ko(this, s.create(n)),
                e &&
                  ps.batchedUpdates(() => {
                    this._onChange(n, t);
                  }));
            }
          }
          return Ro(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), Xa(this, "onStart", aa(this, Ga(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), Ma(this.animation.onChange, e, this)),
            Ma(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (Ro(this).reset(Pr(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            fa(this) || (_a(this, !0), ga(this) || this._resume()));
        }
        _resume() {
          $s.skipAnimation ? this.finish() : nr.start(this);
        }
        _stop(e, t) {
          if (fa(this)) {
            _a(this, !1);
            const n = this.animation;
            (zs(n.values, (e) => {
              e.done = !0;
            }),
              n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
              po(this, { type: "idle", parent: this }));
            const s = t ? ia(this.get()) : aa(this.get(), Ga(this, e ?? n.to));
            (Gs(this._pendingCalls, s),
              n.changed && ((n.changed = !1), Xa(this, "onRest", s, this)));
          }
        }
      }),
      (va = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (wa = ["onStart", "onChange", "onRest"]),
      (xa = 1),
      (Ea = class {
        constructor(e, t) {
          ((this.id = xa++),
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
            Fs.und(n) || this.springs[t].set(n);
          }
        }
        update(e) {
          return (e && this.queue.push(Ha(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = qs(e).map(Ha)) : (this.queue = []),
            this._flush ? this._flush(this, t) : (si(this, t), Za(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const n = this.springs;
            zs(qs(t), (t) => n[t].stop(!!e));
          } else (qa(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (Fs.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            zs(qs(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (Fs.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            zs(qs(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          Jr(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: n } = this._events,
            s = this._active.size > 0,
            r = this._changed.size > 0;
          ((s && !this._started) || (r && !this._started)) &&
            ((this._started = !0),
            eo(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const o = !s && this._started,
            a = r || (o && n.size) ? this.get() : null;
          (r &&
            t.size &&
            eo(t, ([e, t]) => {
              ((t.value = a), e(t, this, this._item));
            }),
            o &&
              ((this._started = !1),
              eo(n, ([e, t]) => {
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
          ps.onFrame(this._onFrame);
        }
      }),
      (e = Ra =
        ({ children: e, ...t }) => {
          const n = (0, qo.useContext)(ka),
            s = t.pause || !!n.pause,
            r = t.immediate || !!n.immediate;
          t = (function (e, t) {
            const [n] = (0, Ds.useState)(() => ({ inputs: t, result: e() })),
              s = (0, Ds.useRef)(),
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
              (0, Ds.useEffect)(() => {
                ((s.current = o), r == n && (n.inputs = n.result = void 0));
              }, [o]),
              o.result
            );
          })(() => ({ pause: s, immediate: r }), [s, r]);
          const { Provider: o } = ka; /* @__PURE__ */
          return zo.createElement(o, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, zo.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (ka = e),
      (Ra.Provider = ka.Provider),
      (Ra.Consumer = ka.Consumer),
      (Ta = () => {
        const e = [],
          t = function (t) {
            Vr(
              `${zr}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const s = [];
            return (
              zs(e, (e, r) => {
                if (Fs.und(t)) s.push(e.start());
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
            return (zs(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (zs(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            zs(e, (e, n) => {
              const s = Fs.fun(t) ? t(n, e) : t;
              s && e.set(s);
            });
          }),
          (t.start = function (t) {
            const n = [];
            return (
              zs(e, (e, s) => {
                if (Fs.und(t)) n.push(e.start());
                else {
                  const r = this._getProps(t, e, s);
                  r && n.push(e.start(r));
                }
              }),
              n
            );
          }),
          (t.stop = function () {
            return (zs(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (zs(e, (e, n) => e.update(this._getProps(t, e, n))), this);
          }));
        const n = function (e, t, n) {
          return Fs.fun(e) ? e(n, t) : e;
        };
        return ((t._getProps = n), t);
      }),
      (Pa = () => Ta()),
      (Sa = () => (0, Go.useState)(Pa)[0]),
      (Ia = 1),
      (Na = class extends ha {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = fr(...t)));
          const n = this._get(),
            s = Uo(n);
          ko(this, s.create(n));
        }
        advance(e) {
          const t = this._get();
          (Kr(t, this.get()) || (Ro(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && ii(this._active) && li(this));
        }
        _get() {
          const e = Fs.arr(this.source) ? this.source.map(Pr) : qs(Pr(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !ii(this._active) &&
            ((this.idle = !1),
            zs(To(this), (e) => {
              e.done = !1;
            }),
            $s.skipAnimation
              ? (ps.batchedUpdates(() => this.advance()), li(this))
              : nr.start(this));
        }
        _attach() {
          let e = 1;
          (zs(qs(this.source), (t) => {
            (Tr(t) && fo(t, this),
              ua(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (zs(qs(this.source), (e) => {
            Tr(e) && go(e, this);
          }),
            this._active.clear(),
            li(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = qs(this.source).reduce(
                  (e, t) => Math.max(e, (ua(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      $s.assign({ createStringInterpolator: Fr, to: (e, t) => new Na(e, t) }),
      nr.advance);
  }),
  ki = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function Ti(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || ui.test(e) || (hi.hasOwnProperty(e) && hi[e])
      ? ("" + t).trim()
      : t + "px";
}
function Pi(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: s, style: r, children: o, scrollTop: a, scrollLeft: i, viewBox: l, ...c } = t,
    u = Object.values(c),
    d = Object.keys(c).map((t) =>
      n || e.hasAttribute(t)
        ? t
        : di[t] || (di[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== o && (e.textContent = o);
  for (const h in r)
    if (r.hasOwnProperty(h)) {
      const t = Ti(h, r[h]);
      ui.test(h) ? e.style.setProperty(h, t) : (e.style[h] = t);
    }
  (d.forEach((t, n) => {
    e.setAttribute(t, u[n]);
  }),
    void 0 !== s && (e.className = s),
    void 0 !== a && (e.scrollTop = a),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var Si,
  Ii,
  Ni = l(() => {
    (Ri(),
      (ci = ki()),
      Lo(),
      Aa(),
      Ri(),
      (ui = /^--/),
      (di = {}),
      (hi = {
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
      (mi = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (pi = ["Webkit", "Ms", "Moz", "O"]),
      (hi = Object.keys(hi).reduce((e, t) => (pi.forEach((n) => (e[mi(n, t)] = e[t])), e), hi)),
      (fi = /^(matrix|translate|scale|rotate|skew)/),
      (gi = /^(translate)/),
      (_i = /^(rotate|skew)/),
      (bi = (e, t) => (Fs.num(e) && 0 !== e ? e + t : e)),
      (yi = (e, t) =>
        Fs.arr(e) ? e.every((e) => yi(e, t)) : Fs.num(e) ? e === t : parseFloat(e) === t),
      (vi = class extends Ao {
        constructor({ x: e, y: t, z: n, ...s }) {
          const r = [],
            o = [];
          ((e || t || n) &&
            (r.push([e || 0, t || 0, n || 0]),
            o.push((e) => [`translate3d(${e.map((e) => bi(e, "px")).join(",")})`, yi(e, 0)])),
            Jr(s, (e, t) => {
              if ("transform" === t) (r.push([e || ""]), o.push((e) => [e, "" === e]));
              else if (fi.test(t)) {
                if ((delete s[t], Fs.und(e))) return;
                const n = gi.test(t) ? "px" : _i.test(t) ? "deg" : "";
                (r.push(qs(e)),
                  o.push(
                    "rotate3d" === t
                      ? ([e, t, s, r]) => [`rotate3d(${e},${t},${s},${bi(r, n)})`, yi(r, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => bi(e, n)).join(",")})`,
                          yi(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            r.length && (s.transform = new wi(r, o)),
            super(s));
        }
      }),
      (wi = class extends Ir {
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
            zs(this.inputs, (n, s) => {
              const r = Pr(n[0]),
                [o, a] = this.transforms[s](Fs.arr(r) ? r : n.map(Pr));
              ((e += " " + o), (t = t && a));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && zs(this.inputs, (e) => zs(e, (e) => Tr(e) && fo(e, this)));
        }
        observerRemoved(e) {
          0 == e && zs(this.inputs, (e) => zs(e, (e) => Tr(e) && go(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), po(this, e));
        }
      }),
      (xi = [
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
      $s.assign({
        batchedUpdates: ci.unstable_batchedUpdates,
        createStringInterpolator: Fr,
        colors: rr,
      }),
      (Ei = jo(xi, {
        applyAnimatedValues: Pi,
        createAnimatedStyle: (e) => new vi(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
      }).animated));
  }),
  Ai = /* @__PURE__ */ c((e, t) => {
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
  Ci = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  Mi = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  Oi = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  Di = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  ji = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  });
function Bi(e) {
  const t = (0, Si.useRef)(e);
  return (
    (0, Si.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, Si.useCallback)((...e) => (0, t.current)(...e), Ii)
  );
}
var Li,
  $i = l(() => {
    ((Si = /* @__PURE__ */ u(Jn(), 1)), (Ii = []));
  }),
  Ui = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), $i());
  }),
  Fi = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn(), Ui());
  }),
  zi = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  qi = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  Gi = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  });
var Vi,
  Hi,
  Qi,
  Wi,
  Yi,
  Xi = l(() => {
    Li = /* @__PURE__ */ u(Jn(), 1);
  }),
  Zi = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Xi());
  }),
  Ki = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), $i());
  }),
  Ji = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  el = l(() => {
    Hn();
  }),
  tl = l(() => {
    ((Vi = /* @__PURE__ */ u(Jn(), 1)), Hn(), wc(), el(), ts(), (0, Vi.createContext)(void 0));
  }),
  nl = l(() => {
    tl();
  }),
  sl = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn(), nl());
  }),
  rl = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  ol = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  al = l(() => {
    (Ni(), /* @__PURE__ */ u(Jn(), 1), Hn());
  }),
  il = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  ll = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  cl = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  ul = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  dl = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Xi());
  }),
  hl = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  ml = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Xi());
  }),
  pl = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  fl = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  gl = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  _l = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  bl = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  yl = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  vl = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), $i());
  }),
  wl = l(() => {
    (Hn(), cl());
  }),
  xl = l(() => {
    (ne(), /* @__PURE__ */ u(Jn(), 1), Hn());
  }),
  El = l(() => {
    (Ni(), /* @__PURE__ */ u(Jn(), 1));
  });
function Rl({
  resId: e = Wi,
  contentId: t,
  decoratorId: n,
  disabled: s,
  args: r,
  showDelay: o = 400,
}) {
  const a = (0, Hi.useRef)({ status: Yi.idle, resId: e, timeoutId: 0 }),
    [i, l] = (0, Hi.useMemo)(() => {
      let i = null;
      function l() {
        s ||
          ("display" === a.current.status &&
            (He.tooltip.hide(e, t, n), (a.current.status = Yi.idle)),
          (a.current.status = Yi.await),
          window.clearTimeout(a.current.timeoutId),
          (a.current.timeoutId = window.setTimeout(c, o)));
      }
      function c() {
        ((a.current.status = Yi.display), He.tooltip.open(e, t, n, r), i && Qi.set(i, d));
      }
      function u() {
        if (
          (window.clearTimeout(a.current.timeoutId),
          a.current.status === Yi.display && He.tooltip.hide(e, t, n),
          (a.current.status = Yi.idle),
          i)
        ) {
          Qi.delete(i);
          let e = i.parentElement;
          for (; e && !Qi.has(e);) e = e.parentElement;
          (e && Qi.get(e).show(), (i = null));
        }
      }
      const d = {
        hide: u,
        show: c,
        rerun: function () {
          a.current.status !== Yi.idle && (s ? d.hide() : l());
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
    }, [r, t, n, s, e, o]);
  var c;
  return (
    (0, Hi.useEffect)(() => {
      i.rerun();
    }, [i]),
    (c = Bi(i.hide)),
    (0, Li.useEffect)(() => c, []),
    l
  );
}
function kl({ alert: e, body: n, header: s, note: r, hasHtmlContent: o, disabled: a }) {
  const i = t.resolve("views");
  return Rl({
    disabled: a,
    contentId: i.read((e) =>
      o
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, Hi.useMemo)(() => ({ body: n, header: s, note: r, alert: e }), [e, n, s, r]),
  });
}
var Tl = l(() => {
    (ne(),
      (Hi = /* @__PURE__ */ u(Jn(), 1)),
      Hn(),
      $i(),
      Xi(),
      (Qi = /* @__PURE__ */ new WeakMap()),
      (Wi = 0),
      (Yi = { await: "await", idle: "idle", display: "display" }));
  }),
  Pl = l(() => {
    ne();
  });
function Sl(e) {
  return () => {
    Be.sound(e);
  };
}
var Il,
  Nl,
  Al,
  Cl,
  Ml = l(() => {
    (Hn(), Ol());
  }),
  Ol = l(() => {
    (Ml(),
      (Il = {
        click: Sl("play"),
        "hot-key": Sl("play"),
        "mouse-enter": Sl("highlight"),
        increaseAmount: Sl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: Sl("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: Sl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: Sl("gui_hangar_progressbar_pointer_drag"),
        close: Sl("cancelcloseno"),
        "show-context-menu": Sl("tabb"),
        progressSimple: Sl("gui_hangar_progressbar_simple"),
        increaseDelta: Sl("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: Sl("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: Sl("gui_hangar_progressbar_delta_max"),
        pointerGrab: Sl("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: Sl("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function Dl({ severity: e, overrides: t, silent: n = !1, children: s }) {
  const r = (0, Nl.useMemo)(() => ({ ...Il, ...t }), [t]),
    o = (0, Nl.useMemo)(
      () => ({
        play: function (t, s) {
          if (n) return;
          const o = r[t];
          if (!o) return (void 0 !== e && f(`There is no sound for event: ${t}`, e), void Oe(t));
          o(s);
        },
        settings: { plays: r, severity: e, silent: n },
      }),
      [r, e, n],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, Al.jsx)(Cl.Provider, { value: o, children: s });
}
function jl() {
  const e = (0, Nl.useContext)(Cl);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var Bl,
  Ll,
  $l,
  Ul,
  Fl,
  zl,
  ql,
  Gl,
  Vl,
  Hl,
  Ql,
  Wl,
  Yl,
  Xl,
  Zl,
  Kl,
  Jl,
  ec,
  tc,
  nc,
  sc,
  rc,
  oc,
  ac,
  ic,
  lc,
  cc,
  uc,
  dc = l(() => {
    (_(),
      (Nl = /* @__PURE__ */ u(Jn())),
      Hn(),
      Ol(),
      (Al = ts()),
      (Cl = (0, Nl.createContext)(null)));
  }),
  hc = l(() => {
    (dc(), Ml(), Ol());
  }),
  mc = l(() => {
    (ne(), /* @__PURE__ */ u(Jn(), 1), hc(), Hn());
  }),
  pc = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  fc = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  gc = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn());
  }),
  _c = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Di());
  }),
  bc = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), Hn(), $i(), ul());
  }),
  yc = l(() => {
    Gi();
  }),
  vc = l(() => {
    /* @__PURE__ */ u(Jn(), 1);
  }),
  wc = l(() => {
    (Ci(),
      Mi(),
      Oi(),
      Di(),
      ji(),
      Fi(),
      zi(),
      qi(),
      $i(),
      Gi(),
      Zi(),
      Ki(),
      Ji(),
      sl(),
      rl(),
      ol(),
      Xi(),
      al(),
      il(),
      ll(),
      cl(),
      Ui(),
      ul(),
      dl(),
      hl(),
      ml(),
      pl(),
      fl(),
      gl(),
      _l(),
      bl(),
      yl(),
      vl(),
      wl(),
      xl(),
      El(),
      Tl(),
      Pl(),
      mc(),
      pc(),
      fc(),
      gc(),
      _c(),
      bc(),
      yc(),
      vc());
  }),
  xc = l(() => {
    ((Bl = /* @__PURE__ */ (function (e) {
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
      (Ll = /* @__PURE__ */ (function (e) {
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
      ($l = /* @__PURE__ */ (function (e) {
        return (
          (e.MULTI = "multi"),
          (e.CURRENCY = "currency"),
          (e.PREMIUM_PLUS = "premium_plus"),
          (e.NUMBER = "number"),
          (e.STRING = "string"),
          e
        );
      })({})),
      (Ul = /* @__PURE__ */ (function (e) {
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
      (Fl = /* @__PURE__ */ (function (e) {
        return ((e.BATTLE_BOOSTER = "battleBooster"), e);
      })({})),
      (zl = /* @__PURE__ */ (function (e) {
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
  Ec = l(() => {
    (ne(),
      xc(),
      (ql = [
        Bl.Items,
        Bl.Equipment,
        Bl.Xp,
        Bl.XpFactor,
        Bl.Blueprints,
        Bl.BlueprintsAny,
        Bl.Goodies,
        Bl.Berths,
        Bl.Slots,
        Bl.Tokens,
        Bl.CrewSkins,
        Bl.CrewBooks,
        Bl.Customizations,
        Bl.CreditsFactor,
        Bl.TankmenXp,
        Bl.TankmenXpFactor,
        Bl.FreeXpFactor,
        Bl.BattleToken,
        Bl.LootBox,
        Bl.PremiumUniversal,
        Bl.NaturalCover,
        Bl.BpCoin,
        Bl.BattlePassSelectToken,
        Bl.BattlaPassFinalAchievement,
        Bl.BattleBadge,
        Bl.BonusX5,
        Bl.CrewBonusX3,
        Bl.EpicSelectToken,
        Bl.Comp7TokenWeeklyReward,
        Bl.DeluxeGift,
        Bl.BattleBoosterGift,
        Bl.OptionalDevice,
        Bl.TmanToken,
        Bl.Pet,
      ]),
      (Gl = [Bl.Gold, Bl.Credits, Bl.Crystal, Bl.FreeXp]),
      (Vl = [Bl.BattlePassPoints, Bl.EquipCoin]),
      (Hl = [Bl.PremiumPlus, Bl.Premium]),
      (Ql = (e) => {
        switch (e) {
          case Ll.S600x450:
            return "c_600x450";
          case Ll.S400x300:
            return "c_400x300";
          case Ll.S296x222:
            return "c_296x222";
          case Ll.S232x174:
            return "c_232x174";
          case Ll.Big:
            return "c_80x80";
          case Ll.Small:
            return "c_48x48";
          default:
            return e;
        }
      }),
      (Wl = (e) =>
        ql.includes(e)
          ? $l.MULTI
          : Gl.includes(e)
            ? $l.CURRENCY
            : Vl.includes(e)
              ? $l.NUMBER
              : Hl.includes(e)
                ? $l.PREMIUM_PLUS
                : $l.STRING),
      (Yl = ["engravings", "backgrounds"]),
      (Xl = ["engraving", "background"]),
      (Zl = (e, t, n) => {
        const s = Yl[e];
        if (s) {
          const r = R.images.gui.maps.icons.dogtags.$dyn(t).$dyn(s),
            o = r.$dyn(n);
          return !o && Xl[e] ? `${r.$dyn(Xl[e])}` : `${o}`;
        }
        return (
          console.error(
            "Unreachable branch: add dogTagType and icon folder for corresponding icon matching",
          ),
          ""
        );
      }),
      (Kl = (e, t = Ll.Small) => {
        const { name: n, type: s, value: r, icon: o, item: a, dogTagType: i } = e,
          l = t === Ll.S24x24 ? Ll.Small : t,
          c = Ql(l);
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
            return Zl(i, l, o);
          case "dossier_badge":
            return `R.images.gui.maps.icons.quests.bonuses.badges.${c}.${o}`;
          case "dossier_achievement":
            return `R.images.gui.maps.icons.achievement.${c}.${o}`;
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
            return `R.images.gui.maps.icons.collectionItems.${c}.${o}`;
          default:
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${n}`;
        }
      }),
      (Jl = (e, t) => ({ args: e, contentId: t })),
      (ec = [Ll.Small, Ll.Big]),
      (tc = (e, t) => {
        if (void 0 === t || !ec.includes(e)) return null;
        switch (t) {
          case Ul.BATTLE_BOOSTER:
          case Ul.BATTLE_BOOSTER_REPLACE:
            return Fl.BATTLE_BOOSTER;
        }
      }),
      (nc = (e) => {
        if (void 0 === e) return null;
        switch (e) {
          case Ul.BATTLE_BOOSTER:
            return zl.BATTLE_BOOSTER;
          case Ul.BATTLE_BOOSTER_REPLACE:
            return zl.BATTLE_BOOSTER_REPLACE;
          case Ul.BUILT_IN_EQUIPMENT:
            return zl.BUILT_IN_EQUIPMENT;
          case Ul.EQUIPMENT_PLUS:
            return zl.EQUIPMENT_PLUS;
          case Ul.EQUIPMENT_TROPHY_BASIC:
            return zl.EQUIPMENT_TROPHY_BASIC;
          case Ul.EQUIPMENT_TROPHY_UPGRADED:
            return zl.EQUIPMENT_TROPHY_UPGRADED;
          case Ul.EQUIPMENT_MODERNIZED_UPGRADED_1:
            return zl.EQUIPMENT_MODERNIZED_UPGRADED_1;
          case Ul.EQUIPMENT_MODERNIZED_UPGRADED_2:
            return zl.EQUIPMENT_MODERNIZED_UPGRADED_2;
          case Ul.EQUIPMENT_MODERNIZED_UPGRADED_3:
            return zl.EQUIPMENT_MODERNIZED_UPGRADED_3;
          case Ul.PROGRESSION_STYLE_UPGRADED_1:
            return zl.PROGRESSION_STYLE_UPGRADED_1;
          case Ul.PROGRESSION_STYLE_UPGRADED_2:
            return zl.PROGRESSION_STYLE_UPGRADED_2;
          case Ul.PROGRESSION_STYLE_UPGRADED_3:
            return zl.PROGRESSION_STYLE_UPGRADED_3;
          case Ul.PROGRESSION_STYLE_UPGRADED_4:
            return zl.PROGRESSION_STYLE_UPGRADED_4;
          case Ul.PROGRESSION_STYLE_UPGRADED_5:
            return zl.PROGRESSION_STYLE_UPGRADED_5;
          case Ul.PROGRESSION_STYLE_UPGRADED_6:
            return zl.PROGRESSION_STYLE_UPGRADED_6;
          case Ul.ATTACHMENT_RARE:
            return zl.ATTACHMENT_RARE;
          case Ul.ATTACHMENT_EPIC:
            return zl.ATTACHMENT_EPIC;
          case Ul.ATTACHMENT_LEGENDARY:
            return zl.ATTACHMENT_LEGENDARY;
        }
      }),
      (sc = (e, n) => {
        const s = t.resolve("intl");
        if (void 0 === e) return null;
        switch (n) {
          case $l.MULTI: {
            const t = Number(e);
            return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
          }
          case $l.CURRENCY:
          case $l.NUMBER:
            return s.formatNumber(s.numberFormats[0] || "integral", Number(e));
          case $l.PREMIUM_PLUS: {
            const t = Number(e);
            return isNaN(t) ? e : null;
          }
          default:
            return e;
        }
      }));
  }),
  Rc = l(() => {
    rc = {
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
  kc = l(() => {
    (ne(),
      (oc = /* @__PURE__ */ u(Ai(), 1)),
      wc(),
      xc(),
      Ec(),
      Rc(),
      (ac = ts()),
      (ic = t.resolve("images")),
      (lc = new Map([
        [Ll.S24x24, Ll.Small],
        [Ll.S48x48, Ll.Small],
      ])),
      (cc = ({
        name: e,
        image: t,
        isPeriodic: n = !1,
        isFixedBoxSize: s = !0,
        size: r = Ll.Big,
        special: o,
        value: a,
        valueType: i,
        title: l,
        style: c,
        className: u,
        classNames: d,
        tooltipArgs: h,
        periodicIconTooltipArgs: m,
      }) => {
        const p = lc.has(r) ? lc.get(r) : r,
          f = tc(r, o),
          g = nc(o),
          _ = sc(a, i),
          b = Rl({
            contentId: h?.contentId ?? 0,
            args: h?.args,
            resId: h?.resId,
            decoratorId: h?.decoratorId,
          }),
          y = kl({ header: m?.header, body: m?.body }); /* @__PURE__ */ /* @__PURE__ */
        return (0, ac.jsxs)("div", {
          className: (0, oc.default)(rc.base, rc[`base__${r}`], !s && rc.base__dynamicBox, u),
          style: c,
          ...b,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, ac.jsxs)(ac.Fragment, {
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, ac.jsxs)("div", {
                  className: (0, oc.default)(
                    rc.image,
                    s ? rc.image__fixedBox : rc[`image__${r}`],
                    d?.image,
                  ),
                  children: [
                    f &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, ac.jsx)("div", {
                        className: (0, oc.default)(rc.highlight, d?.highlight),
                        style: {
                          backgroundImage: `url(${ic.readOrEmpty(`quests.bonuses.${p}.${f}_highlight`)})`,
                        },
                      }),
                    t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, ac.jsx)("div", {
                        className: (0, oc.default)(rc.icon, d?.rewardIcon),
                        style: { backgroundImage: `url(${t})` },
                      }),
                    g &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, ac.jsx)("div", {
                        className: (0, oc.default)(rc.overlay, d?.overlay),
                        style: {
                          backgroundImage: `url(${ic.readOrEmpty(`quests.bonuses.${p}.${g}_overlay`)})`,
                        },
                      }),
                  ],
                }),
                _ &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, ac.jsx)("div", {
                    className: (0, oc.default)(
                      rc.info,
                      rc[`info__${e}`],
                      i === $l.MULTI && rc.info__multi,
                      d?.info,
                    ),
                    children: _,
                  }),
                l &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, ac.jsx)("div", {
                    className: rc.title,
                    children: l,
                  }),
              ],
            }),
            n &&
              /* @__PURE__ */ /* @__PURE__ */ (0, ac.jsx)("div", {
                className: (0, oc.default)(rc.timer, d?.periodicIcon),
                ...y,
              }),
          ],
        });
      }));
  });
function Tc(e, t) {
  const n = [],
    s = [];
  let r = "",
    o = !1,
    a = "",
    i = 0;
  for (let l = 0; l < e.length; l++) {
    const c = e[l];
    if (c === t.start[0] && e.slice(l, l + t.start.length) === t.start)
      (r &&
        (s.length > 0
          ? s[s.length - 1].node.children.push({ type: uc.Text, value: r })
          : n.push({ type: uc.Text, value: r }),
        (r = "")),
        (o = !0),
        (l += t.start.length - 1));
    else if (c === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
      ((o = !1), (l += t.end.length - 1));
      const e = a.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          r = { type: uc.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
        (s.length > 0 ? s[s.length - 1].node.children.push(r) : n.push(r),
          s.push({ node: r, startIndex: n.length }));
      } else if ("/" === e) s.length > 0 && s.pop();
      else {
        const t = { type: uc.Var, instanceId: ++i, name: e };
        s.length > 0 ? s[s.length - 1].node.children.push(t) : n.push(t);
      }
      a = "";
    } else o ? (a += c) : (r += c);
  }
  return (
    r &&
      (s.length
        ? s[s.length - 1].node.children.push({ type: uc.Text, value: r })
        : n.push({ type: uc.Text, value: r })),
    n
  );
}
var Pc,
  Sc,
  Ic,
  Nc,
  Ac,
  Cc,
  Mc,
  Oc,
  Dc = l(() => {
    uc = { Text: 1, Tag: 2, Var: 3 };
  }),
  jc = l(() => {
    Pc = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function Bc() {
  return ++Ac;
}
function Lc(e) {
  const n = t.resolve("langCode");
  return (function (e, t, n) {
    return yn.has(t)
      ? e.map(n)
      : e.map((e, t, s) => (t === s.length - 1 ? n(e, t, s) : n(`${e} `, t, s)));
  })(
    (function (e, t) {
      return (bn[t] ?? zn)(e);
    })(e, n),
    n,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, Ic.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function $c(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const s = e[n],
            r = e[n + 1];
          if ("string" != typeof r || !Cc.test(r)) {
            t.push($c(s));
            continue;
          }
          const o = Lc(r.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Ic.jsxs)(
              Sc.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Ic.jsxs)("span", {
                    className: Pc.nowrap,
                    children: [$c(s), r[0]],
                  }),
                  o,
                ],
              },
              Bc(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Ic.jsx)(Sc.Fragment, { children: Lc(e) }, Bc())
      : e;
}
function Uc(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Ic.jsx)(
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
    Bc(),
  );
}
function Fc(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Ic.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    Bc(),
  );
}
function zc(e, t) {
  const n = Bc();
  return Nc.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Ic.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        n,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, Ic.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        n,
      );
}
function qc(e, t, n, s) {
  const r = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...r] = n.slice(1, -1).split(" ");
        return t ? qc(e, t, r, s) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    o = s[t];
  return o ? o(e, ...r) : (console.error(`Function ${t} is not registered`), e);
}
function Gc(e, t, n) {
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
    return s ? qc(e, s, r, n) : e;
  }, t);
}
function Vc(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function Hc(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let s = n + 1;
      for (; s < e.length && !Vc(e[s]);) s++;
      const r = e.slice(n + 1, s),
        o = t[r];
      if (o) return Hc(e.replace(`$${r}`, String(o)), t);
    }
  return e;
}
function Qc(e, t) {
  const n = [];
  for (let s = 0; s < e.length; s++) n[s] = Hc(e[s], t);
  return n;
}
function Wc(e, t, n = {}, s = !0) {
  s && (Ac = 0);
  const r = [];
  function o(e) {
    if (Oc.includes(typeof e)) {
      const t = r.at(-1);
      if ("string" == typeof t) return void (r[r.length - 1] = t + e);
    }
    r.push(e);
  }
  for (const a of e)
    if (a.type === uc.Text) o(a.value);
    else if (a.type === uc.Var)
      null === n[a.name] || Oc.includes(typeof n[a.name])
        ? o(n[a.name] ?? `{{${a.name}}}`)
        : r.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Ic.jsx)(
              Sc.Fragment,
              { children: n[a.name] },
              `var-${a.name}-${a.instanceId}`,
            ),
          );
    else if (a.type === uc.Tag) {
      const e = Wc(a.children, t, n, !1),
        s = Gc(Qc(a.attrs, n), e, t);
      r.push(s);
    }
  return r;
}
var Yc = l(() => {
  (ne(),
    (Sc = /* @__PURE__ */ u(Jn(), 1)),
    Hn(),
    Dc(),
    jc(),
    (Ic = ts()),
    (Nc = new Set(Pc.COLORS?.split(", ") ?? [])),
    (Ac = 0),
    (Cc =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (Mc = {
      class: Fc,
      colorLegacy: zc,
      bold: (e) => ["fontWeight", "bold"],
      split: $c,
      style: Uc,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (Oc = ["number", "string", "undefined"]));
});
function Xc(e) {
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
function Zc(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function Kc(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function Jc(e) {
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
  })(e, Kc, Xc, Zc);
}
var eu,
  tu,
  nu,
  su,
  ru = l(() => {
    Hn();
  });
function ou({ path: e, ...n }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, tu.jsx)(su, { text: t.resolve("strings").readOrEmpty(e), ...n });
}
var au,
  iu = l(() => {
    (ne(),
      (eu = /* @__PURE__ */ u(Jn(), 1)),
      Hn(),
      Dc(),
      Yc(),
      ru(),
      jc(),
      (tu = ts()),
      (nu = { start: "{{", end: "}}" }),
      (su = (0, eu.memo)(function (e) {
        const {
            brackets: t = nu,
            text: n,
            params: s,
            upgradeLegacy: r,
            fullSize: o,
            inline: a,
            formatters: i,
            split: l,
            ...c
          } = e,
          u = (0, eu.useMemo)(
            () => (e.upgradeLegacy ? Jc(e.text) : e.text),
            [e.text, e.upgradeLegacy],
          ),
          d = (0, eu.useMemo)(
            () => (e.formatters ? { ...Mc, ...e.formatters } : Mc),
            [e.formatters],
          ),
          h = (0, eu.useMemo)(() => Tc(l ? `{{@ split}}${u}{{/}}` : u, t), [t, u, l]),
          m = (0, eu.useMemo)(() => Wc(h, d, e.params), [h, d, e.params]),
          p = oe(Pc.base, o && Pc.base__fullSize, c.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, tu.jsx)("p", {
              ...c,
              className: p,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: m,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, tu.jsx)("span", {
              ...c,
              className: p,
              children: m,
            });
      })));
  });
var lu,
  cu,
  uu,
  du,
  hu,
  mu,
  pu,
  fu,
  gu,
  _u = l(() => {
    (ne(),
      iu(),
      Dc(),
      Yc(),
      (au = Object.fromEntries(Object.entries(Mc).map(([e]) => [e, (e) => e]))));
  }),
  bu = l(() => {
    lu = {
      base: "RewardsList_b956755b",
      base__vertical: "RewardsList_base__vertical_59db3c9f",
      reward: "RewardsList_reward_fc200613",
      reward__vertical: "RewardsList_reward__vertical_5f09c6e0",
      boxRewardClassName: "RewardsList_boxRewardClassName_882c908d",
    };
  }),
  yu = l(() => {
    (ne(),
      (cu = /* @__PURE__ */ u(Ai(), 1)),
      (uu = /* @__PURE__ */ u(Jn(), 1)),
      _u(),
      ru(),
      xc(),
      kc(),
      bu(),
      (du = ts()),
      (hu = { [Ll.S24x24]: Ll.Small, [Ll.S48x48]: Ll.Small }),
      (mu = (0, uu.memo)(function ({
        data: e,
        isFixedBoxSize: n,
        size: s = Ll.Big,
        isVertical: r = !1,
        count: o,
        classMix: a,
        rewardItemClassMix: i,
        boxRewardTooltip: l,
        boxRewardValue: c,
        boxRewardClassName: u,
        boxRewardClassNames: d,
      }) {
        const h = t.resolve("strings"),
          m = t.resolve("images"),
          p =
            "number" == typeof o && o < e.length
              ? `${m.readOrEmpty(`quests.bonuses.${hu[s] ?? s}.default`)}`
              : void 0,
          f =
            c ||
            (function (e, t = {}) {
              const n = Tc(e, nu);
              return String(Wc(n, au, t));
            })(Jc(h.readOrEmpty("tooltips.quests.awards.additional.bottom")), {
              count: e.length - (o || 0),
            }); /* @__PURE__ */ /* @__PURE__ */
        return (0, du.jsx)("div", {
          className: (0, cu.default)(lu.base, r && lu.base__vertical, a),
          children:
            void 0 !== p
              ? /* @__PURE__ */ /* @__PURE__ */ (0, du.jsxs)(du.Fragment, {
                  children: [
                    e
                      .slice(0, o)
                      .map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, du.jsx)(
                          "div",
                          {
                            className: (0, cu.default)(lu.reward, r && lu.reward__vertical, i),
                            children: /* @__PURE__ */ /* @__PURE__ */ (0, du.jsx)(cc, {
                              size: s,
                              isFixedBoxSize: n,
                              ...e,
                            }),
                          },
                          t,
                        ),
                      ),
                    /* @__PURE__ */ /* @__PURE__ */ (0, du.jsx)("div", {
                      className: (0, cu.default)(lu.reward, r && lu.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, du.jsx)(cc, {
                        name: "more",
                        isFixedBoxSize: n,
                        image: p,
                        size: s,
                        value: f,
                        tooltipArgs: l,
                        className: (0, cu.default)(lu.boxRewardClassName, u),
                        classNames: d,
                      }),
                    }),
                  ],
                })
              : e.map((e, t) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, du.jsx)(
                    "div",
                    {
                      className: (0, cu.default)(lu.reward, r && lu.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, du.jsx)(cc, {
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
  vu = l(() => {
    (kc(), yu());
  });
function wu({
  bonuses: e,
  size: t,
  resId: n,
  boxRewardTooltipArgs: s,
  maxRewardsCount: r,
  questId: o,
  ...a
}) {
  const i = (0, pu.useMemo)(
      () =>
        Jt(e, (e) => ({
          size: t,
          name: e.name,
          image: Kl(e, t),
          value: e.value,
          valueType: Wl(e.name),
          special: "overlayType" in e && gu(e.overlayType) ? e.overlayType : void 0,
          tooltipArgs: {
            ...Jl(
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
    c = (0, pu.useMemo)(
      () =>
        s || {
          contentId: R.views.lobby.tooltips.AdditionalRewardsTooltip("resId"),
          args: { showFromIndex: l },
          resId: n,
        },
      [l, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, fu.jsx)(mu, { ...a, data: i, count: l, boxRewardTooltip: c, size: t });
}
var xu,
  Eu,
  Ru,
  ku,
  Tu,
  Pu,
  Su,
  Iu,
  Nu,
  Au,
  Cu,
  Mu,
  Ou,
  Du,
  ju,
  Bu,
  Lu,
  $u,
  Uu,
  Fu = l(() => {
    ((pu = /* @__PURE__ */ u(Jn())),
      vu(),
      xc(),
      Ec(),
      Hn(),
      (fu = ts()),
      (gu = (e) =>
        !("string" != typeof e || !Object.values(Ul).includes(e)) ||
        (console.warn(`Invalid overlayType value: ${e}`), !1)));
  }),
  zu = l(() => {
    xu = {
      glowContainer: "AnimatedRewards_glowContainer_82630782",
      base: "AnimatedRewards_c981a355",
      rewardsWrapper: "AnimatedRewards_rewardsWrapper_11b576b3",
      glow: "AnimatedRewards_glow_3a2cd010",
      glowImage: "AnimatedRewards_glowImage_4ecce597",
    };
  }),
  qu = l(() => {
    (Ni(),
      (Eu = /* @__PURE__ */ u(Jn())),
      us(),
      Hn(),
      Fu(),
      zu(),
      (Ru = ts()),
      (ku = ae.cubicBezier(0.33, 0, 0.67, 1)),
      (Tu = ae.cubicBezier(0.23, 0, 0.57, 1)),
      (Pu = (0, Eu.forwardRef)(function (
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
        const c = Sa(),
          [u] = ri(() => ({
            ref: e,
            from: { opacity: 0, scale: 0.6 },
            to: async (e) => {
              (await e({ opacity: 1, scale: 0.8, config: { duration: 330, easing: ku } }),
                c.start(),
                await e({ opacity: 0, scale: 1, config: { duration: 330, easing: ku } }));
            },
          })),
          [d] = ri(() => ({
            ref: c,
            immediate: t,
            from: { opacity: 1 },
            to: { opacity: 0.4, config: { duration: 330, easing: Tu } },
          }));
        return (
          (0, Eu.useEffect)(() => {
            t && (e?.pause(), e?.start({ immediate: !0, to: { opacity: 0, scale: 1 } }), c.start());
          }, [t]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Ru.jsxs)("div", {
            ref: l,
            className: oe(xu.base, o),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Ru.jsx)(Ei.div, {
                style: d,
                className: oe(xu.rewardsWrapper, a?.rewardsWrapper),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Ru.jsx)(wu, {
                  ...i,
                  maxRewardsCount: n,
                  bonuses: s,
                  boxRewardTooltipArgs: r,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Ru.jsx)("div", {
                className: oe(xu.glowContainer, a?.glowContainer),
                children: gn(n ? Math.min(n, s.length) : s.length, (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Ru.jsx)(
                    Ei.div,
                    {
                      style: u,
                      className: xu.glow,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Ru.jsx)(
                        as,
                        { path: "post_battle.progression.reward_glow", className: xu.glowImage },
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
  }),
  Gu = l(() => {
    Su = { base: "CompletedMark_fc4eee08", glow: "CompletedMark_glow_33775180" };
  }),
  Vu = l(() => {
    (Ni(),
      (Iu = /* @__PURE__ */ u(Jn())),
      (Nu = es()),
      us(),
      hc(),
      Hn(),
      Gu(),
      (Au = ts()),
      (Cu = ae.cubicBezier(1, 0, 0.95, 1)),
      (Mu = ae.cubicBezier(0.45, 0, 0.52, 1)),
      (Ou = (0, Iu.forwardRef)(function (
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
          classNames: c,
          onGlowRest: u,
          ...d
        },
        h,
      ) {
        const m = (0, Iu.useRef)(i),
          p = jl(),
          f = (0, Nu.useAdaptive)(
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
          [g, _] = ri(() => ({ from: { opacity: 0 } })),
          [b] = ri(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: Cu },
                immediate: m.current?.immediate,
                onStart: () => {
                  !0 !== m.current?.immediate &&
                    p.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: Cu },
                immediate: m.current?.immediate,
              },
            ],
            onRest: () => {
              _.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Mu } },
                  { opacity: 0, config: { duration: 160, easing: Mu } },
                ],
                onRest: u,
              });
            },
            ...m,
          }));
        return (
          (0, Iu.useEffect)(() => {
            m.current = i;
          }, [i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Au.jsxs)("div", {
            className: oe(Su.base, n),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Au.jsx)(Ei.div, {
                style: g,
                className: oe(Su.glow, c?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Au.jsx)(as, {
                  width: a?.width ?? f.glow.width,
                  height: a?.height ?? f.glow.height,
                  path: a?.path ?? f.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Au.jsx)(Ei.div, {
                ...d,
                style: { ...b, ...l },
                ref: h,
                className: c?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Au.jsx)(as, {
                  width: r ?? f.icon.width,
                  height: o ?? f.icon.height,
                  path: s ?? f.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (Du = (0, Iu.forwardRef)(function ({ path: e, width: t, height: n, ...s }, r) {
        const o = (0, Nu.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Au.jsx)(as, {
          ...s,
          ref: r,
          width: t ?? o.size,
          height: n ?? o.size,
          path: e ?? o.path,
        });
      })));
  }),
  Hu = l(() => {
    (ie(),
      (ju = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (Bu = oe),
      (Lu = (e, t) => (n) => {
        var s;
        if (null == (null == t ? void 0 : t.variants))
          return Bu(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
        const { variants: r, defaultVariants: o } = t,
          a = Object.keys(r).map((e) => {
            const t = null == n ? void 0 : n[e],
              s = null == o ? void 0 : o[e];
            if (null === t) return null;
            const a = ju(t) || ju(s);
            return r[e][a];
          }),
          i =
            n &&
            Object.entries(n).reduce((e, t) => {
              let [n, s] = t;
              return (void 0 === s || (e[n] = s), e);
            }, {});
        return Bu(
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
function Qu(e, t, n) {
  const s = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    r = s ? Object.keys(s) : [];
  if ("object" == typeof t) {
    const n = t,
      s = Lu(n.className, n.cva),
      o = n.element,
      a = (0, $u.forwardRef)(function (e, t) {
        return (0, $u.createElement)(o, {
          ...("function" == typeof o ? e : Wu(r, e)),
          ref: t,
          className: s(e),
        });
      });
    return ((a.displayName = e), n.cva && (a.cva = n.cva), a);
  }
  const o = Lu(t, n),
    a = (0, $u.forwardRef)(function (t, n) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, Uu.jsx)("div", { "data-name": e, ...Wu(r, t), ref: n, className: o(t) });
    });
  return ((a.displayName = e), n && (a.cva = n), a);
}
function Wu(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const s of e) delete n[s];
  return n;
}
var Yu,
  Xu,
  Zu,
  Ku,
  Ju,
  ed,
  td = l(() => {
    (Hu(), ($u = /* @__PURE__ */ u(Jn(), 1)), (Uu = ts()));
  }),
  nd = l(() => {
    Yu = { base: "AnimatedValue_d9f4b2f0", animatedValue: "AnimatedValue_animatedValue_4c490d83" };
  });
function sd(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function rd({ value: e, transition: t, children: n, className: s, classNames: r }) {
  const o = (0, Xu.useMemo)(Qn, []),
    a = oi(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: ed,
        config: { easing: Ku, duration: Ju },
        onStart: () => {
          const { enterElements: e, leftElements: t } = sd(o);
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
        config: { easing: Ku, duration: Ju },
        onStart: () => {
          let e = 0;
          const { enterElements: t, leftElements: n } = sd(o);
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
  return (0, Zu.jsx)("div", {
    className: oe(Yu.base, s),
    children: a((t, s) => {
      const a =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, Zu.jsx)(Ei.div, {
        className: oe(
          Yu.animatedValue,
          `js-animated-value-${o}-${e === s ? "enter" : "leave"}`,
          r?.animatedValue,
        ),
        style: { ...t, position: a ? "absolute" : "relative" },
        children: n(s),
      });
    }),
  });
}
var od,
  ad,
  id,
  ld,
  cd,
  ud,
  dd,
  hd,
  md,
  pd,
  fd,
  gd,
  _d,
  bd,
  yd,
  vd,
  wd,
  xd,
  Ed,
  Rd,
  kd,
  Td,
  Pd,
  Sd,
  Id = l(() => {
    (Ni(),
      (Xu = /* @__PURE__ */ u(Jn())),
      Hn(),
      Kn(),
      nd(),
      (Zu = ts()),
      (Ku = ae.cubicBezier(0.33, 0, 0.25, 1)),
      (Ju = 330),
      (ed = 330));
  }),
  Nd = l(() => {
    od = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
    };
  }),
  Ad = l(() => {
    ((ad = /* @__PURE__ */ u(Jn())),
      td(),
      Hn(),
      Id(),
      Nd(),
      (id = ts()),
      (ld = Qu("ProgressStatsLabel", od.label)),
      (cd = (0, ad.forwardRef)(({ className: e, text: t, transitionProps: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, id.jsx)("div", {
          ...s,
          className: oe(od.label, e),
          ref: r,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, id.jsx)(rd, {
            value: t,
            transition: n,
            children: Dt,
          }),
        }),
      )));
  }),
  Cd = l(() => {
    ((ud = /* @__PURE__ */ u(Jn())),
      iu(),
      hc(),
      Hn(),
      Id(),
      Nd(),
      (dd = ts()),
      (hd = (0, ud.forwardRef)(({ value: e, className: t, total: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, dd.jsx)("div", {
          ...s,
          ref: r,
          className: oe(od.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, dd.jsx)(ou, {
            path: n ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      (md = (0, ud.forwardRef)(
        ({ value: e, className: t, total: n, transition: s, target: r, ...o }, a) => {
          const i = jl(),
            l = (0, ud.useMemo)(
              () => ({
                value: e,
                textPath: n
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, n],
            ),
            c = (0, ud.useRef)(s);
          return (
            (0, ud.useEffect)(() => {
              c.current = s;
            }, [s]),
            /* @__PURE__ */ /* @__PURE__ */ (0, dd.jsx)("div", {
              ...o,
              ref: a,
              className: oe(od.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, dd.jsx)(rd, {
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
                  /* @__PURE__ */ /* @__PURE__ */ (0, dd.jsx)(ou, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  Md = l(() => {
    (td(),
      Ad(),
      Cd(),
      ((pd = Qu("ProgressStats")).Label = ld),
      (pd.ReceivedValue = hd),
      (pd.AnimatedReceivedValue = md),
      (pd.AnimatedLabel = cd));
  }),
  Od = l(() => {
    ((fd = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (gd = (e) => (t) => {
        e.forEach((e) => fd(e, t));
      }));
  }),
  Dd = l(() => {
    _d = { base: "TruncateText_dcb41d92" };
  }),
  jd = l(() => {
    ((bd = /* @__PURE__ */ u(Jn(), 1)),
      Hn(),
      Od(),
      wc(),
      Dd(),
      (yd = ts()),
      (vd = (0, bd.forwardRef)(function (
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
        const l = kl({ header: t?.header, body: t?.body || e }),
          c = (0, bd.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, yd.jsx)("div", {
          ...a,
          ref: gd([i, c]),
          className: oe(_d.base, n),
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
            (o?.(e), l.onClick());
          },
          children: e,
        });
      })));
  }),
  Bd = l(() => {
    jd();
  }),
  Ld = l(() => {
    ((wd = nn()),
      Hn(),
      (xd = { deep: !1, equals: jt }),
      (Ed = { cloneItem: !0 }),
      (Rd = { shallow: !1 }),
      (kd = class {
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
        constructor(e, t = Ed) {
          this.options = t;
          const n = {},
            s = e.keys();
          for (let r = 0; r < s.length; r++) {
            const t = s[r];
            n[t] = wd.observable.box(this.takeItem(e, t), xd);
          }
          ((this._keys = wd.observable.set(new Set(s))), (this._data = wd.observable.box(n, xd)));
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
              : null !== o && ((n[r] = wd.observable.box(o, xd)), this._keys.add(r), this.set(n));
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
          return this.options.cloneItem ? Rt(n, Rd) : n;
        }
        set = (0, wd.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, wd.untracked)(() => this._data.get());
        }
      }));
  });
var $d,
  Ud,
  Fd,
  zd,
  qd,
  Gd = l(() => {
    ((Td = /* @__PURE__ */ u(Jn(), 1)),
      Hn(),
      ts(),
      (Pd = (0, Td.createContext)({ mode: "real" })),
      (Sd = () => (0, Td.useContext)(Pd)));
  });
function Vd(e, t, n) {
  const s = [];
  e.events.subscribersNotified.on(
    (0, $d.action)(() => {
      for (const e of s) e();
      s.splice(0, s.length);
    }),
  );
  const r = (r, o, a = zd) => {
      const i = $d.observable.box(r(n(o)), a);
      return ("real" === t && e.subscribe((e) => s.push(() => i.set(r(e))), o), i);
    },
    o = (r, o) => {
      const a = new kd(n(r), o);
      return ("real" === t && e.subscribe((e, t) => s.push(() => a.update(e, t)), r), a);
    },
    a = (r, o) => {
      const a = $d.observable.box(n(r) ?? o, zd);
      return ("real" === t && e.subscribe((e) => s.push(() => a.set(e)), r), a);
    };
  return {
    dict: o,
    dictRef: (e, t) => o(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => r(Rt, e),
    array: a,
    object: a,
    transform: r,
    primitives: (r, o) => {
      const a = n(o);
      if (Array.isArray(r)) {
        const n = r.reduce((e, t) => ((e[t] = $d.observable.box(a[t], {})), e), {});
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
          i = n.reduce((e, [t, n]) => ((e[n] = $d.observable.box(a[t], {})), e), {});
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
var Hd,
  Qd,
  Wd,
  Yd,
  Xd,
  Zd,
  Kd,
  Jd,
  eh,
  th,
  nh,
  sh,
  rh,
  oh,
  ah,
  ih,
  lh,
  ch,
  uh,
  dh,
  hh,
  mh,
  ph,
  fh,
  gh,
  _h,
  bh,
  yh,
  vh,
  wh,
  xh,
  Eh,
  Rh,
  kh,
  Th,
  Ph,
  Sh,
  Ih = l(() => {
    (($d = nn()),
      (Ud = /* @__PURE__ */ u(Jn(), 1)),
      Hn(),
      wc(),
      Ld(),
      Gd(),
      (Fd = ts()),
      Gd(),
      (zd = { equals: jt, deep: !1 }),
      (qd =
        (e = "DataLayerProvider") =>
        (t, n, s) => {
          const r = (0, Ud.createContext)(null);
          function o(o) {
            const { mode: a, options: i, children: l, mocks: c } = o,
              u = Sd(),
              d = a ?? u.mode,
              h = c ?? u.mocks,
              m = (0, Ud.useRef)([]),
              p = s?.useRequires?.(),
              f = Bi((r, a, i) => {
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
                        })(i.getter, a)
                      : ft(a, { name: e }),
                  c = (e) => ("mocks" === r ? i?.getter(e, a) : l.readByPath(e)),
                  u = (e) => m.current.push(e),
                  d = "initial" in o && { initial: s?.initial?.(o.initial) },
                  h = t({
                    ...d,
                    mode: r,
                    readByPath: c,
                    requires: p,
                    externalModel: l,
                    observableModel: Vd(l, r, c),
                    cleanup: u,
                  }),
                  f = { ...d, mode: r, model: h, externalModel: l, cleanup: u, requires: p },
                  g = "mocks" === r && i?.controls ? i.controls(f) : {};
                return {
                  model: h,
                  controls: { ...n?.(f), ...g },
                  externalModel: l,
                  mode: r,
                  rootId: a?.rootId ?? 0,
                };
              }),
              g = (0, Ud.useRef)(!1),
              [_, b] = (0, Ud.useState)(d);
            (0, Ud.useEffect)(() => {
              b(d);
            }, [d]);
            const [y, v] = (0, Ud.useState)(() => f(_, i, h));
            return (
              (0, Ud.useEffect)(() => {
                g.current ? v(f(_, i, h)) : (g.current = !0);
              }, [f, h, _, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, Ud.useEffect)(
                () => () => {
                  (y.externalModel.dispose(), m.current.forEach((e) => e()));
                },
                [y],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, Fd.jsx)(r.Provider, { value: y, children: l })
            );
          }
          return (
            (o.displayName = e),
            [
              o,
              function () {
                const e = (0, Ud.useContext)(r);
                if (!e) throw new Error(`hook useModel must be used within a ${o.displayName}.`);
                return e;
              },
              { Context: r },
            ]
          );
        }));
  }),
  Nh = l(() => {
    (Ni(), /* @__PURE__ */ u(Jn(), 1), ts());
  }),
  Ah = l(() => {
    Nh();
  }),
  Ch = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  Mh = l(() => {
    (nn(), Ch(), Hn());
  }),
  Oh = l(() => {
    ((Hd = /* @__PURE__ */ u(Jn(), 1)),
      Hn(),
      Od(),
      (Qd = ts()),
      (0, Hd.forwardRef)(function (e, t) {
        const n = (0, Hd.useRef)(null);
        return (
          (0, Hd.useEffect)(() => {
            const e = n.current;
            if (null !== e)
              return Ue.onHitTest((t) => {
                const n = e.getBoundingClientRect();
                return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, Qd.jsx)("div", { ...e, ref: gd([t, n]) })
        );
      }));
  }),
  Dh = l(() => {
    /* @__PURE__ */ (u(Jn(), 1), ts());
  }),
  jh = l(() => {
    (Ih(), wc(), Ah(), Mh(), Oh(), nl(), Od(), Dh());
  }),
  Bh = l(() => {
    ((Wd = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (Yd = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  Lh = l(() => {
    Xd = { base: "HeadlessButton_df8536fc" };
  }),
  $h = l(() => {
    ((Zd = /* @__PURE__ */ u(Jn())),
      td(),
      hc(),
      Lh(),
      (Kd = ts()),
      (Jd = Qu("Button", { element: "button", className: Xd.base })),
      (eh = (0, Zd.forwardRef)(function (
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
        const l = jl(); /* @__PURE__ */ /* @__PURE__ */
        return (0, Kd.jsx)(Jd, {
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
  Uh = l(() => {
    th = {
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
  Fh = l(() => {
    ((nh = /* @__PURE__ */ u(Jn())),
      Hn(),
      Bh(),
      $h(),
      Uh(),
      (sh = ts()),
      (rh = (0, nh.forwardRef)(function (
        {
          children: e,
          size: t = Yd.large,
          theme: n = Wd.primary,
          disabled: s = !1,
          silent: r = !1,
          autoAlignContent: o = !0,
          classNames: a,
          className: i,
          ...l
        },
        c,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, sh.jsxs)(eh, {
          ...l,
          ref: c,
          silent: r,
          disabled: s,
          className: oe(
            th.base,
            th[`base__size-${t}`],
            th[`base__theme-${n}`],
            s ? th.base__disabled : th.base__enabled,
            i,
            a?.base,
          ),
          onClick: function (e) {
            s || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, sh.jsx)("div", { className: oe(th.background, a?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, sh.jsx)("div", { className: oe(th.border, a?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, sh.jsx)("div", { className: oe(th.overlay, a?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, sh.jsx)("div", {
              className: oe(th.content, o && th.content__fontAligned, a?.content),
              children: e,
            }),
          ],
        });
      })),
      (rh.themes = Wd),
      (rh.sizes = Yd));
  }),
  zh = l(() => {
    Fh();
  }),
  qh = l(() => {
    oh = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  Gh = l(() => {
    ((ah = /* @__PURE__ */ u(Jn())),
      jh(),
      us(),
      zh(),
      Hn(),
      qh(),
      (ih = ts()),
      (lh = (0, ah.forwardRef)(function (
        { className: e, theme: t = rh.themes.secondary, tooltipParams: n, ...s },
        r,
      ) {
        const o = kl({
          alert: n?.alert,
          header: n?.header,
          body: n?.body,
          note: n?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, ih.jsx)(rh, {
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
          className: oe(oh.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, ih.jsx)(as, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: oh.icon,
          }),
        });
      })));
  }),
  Vh = l(() => {
    ch = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  Hh = l(() => {
    ((uh = /* @__PURE__ */ u(Jn())),
      td(),
      Hn(),
      Vh(),
      (dh = ts()),
      (hh = Qu("CardHeader", ch.base)),
      (mh = (0, uh.forwardRef)(function ({ classNames: e, className: t, ...n }, s) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, dh.jsxs)(hh, {
          ...n,
          className: oe(e?.base, t),
          ref: s,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, dh.jsx)("div", { className: oe(ch.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, dh.jsx)("div", { className: oe(ch.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, dh.jsx)("div", { className: oe(ch.border, e?.border) }),
            n.children,
          ],
        });
      })));
  }),
  Qh = l(() => {
    ph = { base: "Title_e5ecf295" };
  }),
  Wh = l(() => {
    ((fh = /* @__PURE__ */ u(Jn())),
      td(),
      Qh(),
      (gh = ts()),
      (_h = Qu("CardTitle", ph.base)),
      (bh = (0, fh.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, gh.jsx)(_h, { ...e, ref: t, children: e.children });
      })));
  }),
  Yh = l(() => {
    yh = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  Xh = l(() => {
    ((vh = /* @__PURE__ */ u(Jn())),
      td(),
      Gh(),
      Hh(),
      Wh(),
      Yh(),
      (wh = ts()),
      (xh = Qu("Card", yh.base)),
      (Eh = Qu("CardContent", yh.content)),
      ((Rh = (0, vh.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, wh.jsx)(xh, { ...e, ref: t, children: e.children });
      })).Header = mh),
      (Rh.Content = Eh),
      (Rh.Action = lh),
      (Rh.Title = bh));
  }),
  Zh = l(() => {
    kh = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function Kh({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function Jh({ current: e, total: t, withLabel: n, withoutLimit: s, className: r, classNames: o }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Ph.jsx)(ou, {
    path: Kh({ withLabel: n, withoutLimit: s }),
    className: oe(kh.base, r),
    params: {
      completed: Sh.formatNumber("integral", e),
      total: Sh.formatNumber("integral", t),
      totalClass: oe(kh.total, o?.total),
      labelClass: n && oe(kh.label, o?.label),
    },
  });
}
function em({
  current: e,
  total: t,
  withLabel: n,
  className: s,
  classNames: r,
  transitionCurrent: o,
  transitionTotal: a,
}) {
  const i = jl(),
    l = (0, Th.useRef)({ transitionCurrent: o, transitionTotal: a });
  return (
    (0, Th.useEffect)(() => {
      l.current = { transitionCurrent: o, transitionTotal: a };
    }, [o, a]),
    /* @__PURE__ */ /* @__PURE__ */ (0, Ph.jsx)(ou, {
      path: "battle_results.progression.completedPointsFrom." + (n ? "withLabel" : "withoutLabel"),
      className: oe(kh.base, s),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, Ph.jsx)(rd, {
          className: r?.currentTransitionWrapper,
          value: Sh.formatNumber("integral", e),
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
          children: Dt,
        }),
        total: /* @__PURE__ */ /* @__PURE__ */ (0, Ph.jsx)(rd, {
          className: r?.totalTransitionWrapper,
          value: Sh.formatNumber("integral", t),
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
          children: Dt,
        }),
        totalClass: oe(kh.total, r?.total),
        labelClass: n && oe(kh.label, r?.label),
        dividerClass: kh.divider,
      },
    })
  );
}
var tm,
  nm,
  sm = l(() => {
    (ne(),
      (Th = /* @__PURE__ */ u(Jn())),
      iu(),
      hc(),
      Hn(),
      Id(),
      Zh(),
      (Ph = ts()),
      (Sh = t.resolve("intl")));
  }),
  rm = l(() => {
    tm = {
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
function om({
  title: e,
  titleImageProps: t,
  disabled: n,
  actionTooltipParams: s,
  onHeaderClick: r,
  onButtonAction: o,
  children: a,
  progressionCountProps: i,
  className: l,
  classNames: c,
  ...u
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, nm.jsxs)(Rh, {
    className: oe(tm.card, n && tm.card__disabled, l),
    ...u,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, nm.jsxs)(Rh.Header, {
        onClick: r,
        className: oe(tm.cardHeader, c?.header?.base),
        classNames: {
          ...c?.header,
          background: oe(tm.cardHeaderBackground, c?.header?.background),
          border: oe(tm.cardHeaderBorder, c?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsxs)("div", {
            className: oe(tm.head, c?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsxs)("div", {
                className: tm.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsx)(as, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsx)(Rh.Title, {
                    className: oe(tm.title, c?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsx)(vd, { text: e }),
                  }),
                ],
              }),
              void 0 !== o &&
                /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsx)(Rh.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), o(e));
                  },
                  className: oe(tm.action, c?.action),
                  tooltipParams: s,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsx)("div", {
            className: oe(tm.tail, c?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsx)(Jh, { ...i }),
          }),
        ],
      }),
      void 0 !== a &&
        /* @__PURE__ */ /* @__PURE__ */ (0, nm.jsx)(Rh.Content, {
          className: oe(tm.content, c?.content),
          children: a,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, nm.jsx)("div", { className: tm.divider }),
    ],
  });
}
var am,
  im,
  lm,
  cm,
  um,
  dm,
  hm,
  mm,
  pm,
  fm,
  gm,
  _m,
  bm,
  ym,
  vm,
  wm,
  xm,
  Em,
  Rm,
  km,
  Tm,
  Pm = l(() => {
    (us(), Bd(), Hn(), Xh(), sm(), rm(), (nm = ts()));
  }),
  Sm = l(() => {
    am = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  }),
  Im = l(() => {
    im = /* @__PURE__ */ (function (e) {
      return (
        (e.OPERATION_MISSION_PROGRESS = "operation_mission_progress"),
        (e.OPERATION_MISSION_COMPLETE = "operation_mission_complete"),
        (e.OPERATION_COMPLETED_WITH_HONOR = "operation_completed_with_honor"),
        (e.CAMPAIGN_COMPLETED_WITH_HONOR = "campaign_completed_with_honor"),
        e
      );
    })({});
  }),
  Nm = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  }),
  Am = l(() => {
    (jh(),
      ([lm, cm] = qd()(
        ({ observableModel: e }) => ({
          root: e.object(),
          bonuses: e.arrayClone("rewards"),
          quests: e.arrayClone("quests"),
          ...e.primitives(["navigationEnabled"]),
        }),
        ({ externalModel: e }) => ({ navigate: e.createCallbackNoArgs("onNavigate") }),
      )));
  }),
  Cm = l(() => {
    (Ni(),
      (um = Nm()),
      (dm = /* @__PURE__ */ u(Jn(), 1)),
      Am(),
      Hn(),
      (hm = ts()),
      (mm = (0, dm.createContext)(null)),
      (pm = () => {
        const e = (0, dm.useContext)(mm);
        return (pn(null !== e, "Context for pm3 animations does not exist"), e);
      }),
      (fm = (0, um.observer)(function (e) {
        const { model: t } = cm(),
          { currentProgress: n, maxProgress: s } = t.root.get(),
          [r, o] = (0, dm.useState)("idle"),
          a = Sa(),
          i = Sa(),
          l = Sa(),
          c = Sa(),
          u = (0, dm.useCallback)(
            (t) =>
              e.immediateAnimation
                ? { currentProgress: n }
                : "idle" === t
                  ? { currentProgress: n - 1 }
                  : { currentProgress: n },
            [n, e.immediateAnimation],
          );
        ((0, dm.useEffect)(() => {
          e.animating && "idle" === r && o(s > 1 ? "progress" : "labelCheckmark");
        }, [r, s, e.animating, e.immediateAnimation]),
          (0, dm.useEffect)(() => {
            if (e.immediateAnimation) return (i.start(), a.start(), void c.start());
            switch (r) {
              case "progress":
                (l.start(), c.start());
                break;
              case "labelCheckmark":
                i.start();
                break;
              case "rewards":
                a.start();
            }
          }, [r, l, i, c, a, e.immediateAnimation]));
        const d = (0, dm.useMemo)(
          () => ({
            rewardsRef: a,
            immediateAnimation: e.immediateAnimation,
            labelCheckmarkRef: i,
            counterRef: l,
            progressCheckmarkRef: c,
            getValuesByAnimationState: u,
            animationState: r,
            setAnimationState: o,
          }),
          [r, l, u, i, c, a, e.immediateAnimation],
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, hm.jsx)(mm.Provider, { value: d, children: e.children });
      })));
  }),
  Mm = l(() => {
    gm = /* @__PURE__ */ (function (e) {
      return ((e.ASSAULT = "assault"), (e.SNIPER = "sniper"), (e.SUPPORT = "support"), e);
    })({});
  }),
  Om = l(() => {
    var e;
    (Mm(),
      jh(),
      Hn(),
      (_m = {
        icon: "",
        index: 0,
        name: "",
        value: "",
        isCompensation: !1,
        tooltipId: "",
        tooltipContentId: "",
        label: "",
        probability: 0,
      }),
      (bm = { ..._m, name: "equipCoin", label: "Боны", value: "1000" }),
      (ym = { ..._m, name: "freeXP", label: "Свободный опыт", value: "1000" }),
      (vm = { ..._m, name: "credits", label: "Кредиты", value: "400000" }),
      (wm = { ..._m, name: "xpFactor", label: "Коэффициент боевого опыта", value: "3.0" }),
      (xm = [wm, vm, ym, bm]),
      (Em = {
        currentProgress: 2,
        maxProgress: 2,
        missionName: "Vanguard: 1",
        missionCategory: gm.ASSAULT,
        quests: [
          {
            id: "1",
            questType: "",
            summary: "",
            questCondition: "Cause 6 000 HP of damege to enemy light tanks.",
          },
          {
            id: "2",
            questType: "",
            summary: "",
            questCondition: "Be the top player on your team by total damage blocked by armor.",
          },
        ],
        allQuestsRequired: !1,
        rewards: xm,
        onNavigate: Ot,
      }),
      (Rm = {
        getter:
          ((e = Em),
          (t, n) => {
            const s = _t(t, n);
            return s
              ? (function (e, t) {
                  const n = e.split(".");
                  let s = t;
                  for (const r of n) s = s?.[r];
                  return s;
                })(s, e)
              : e;
          }),
      }));
  }),
  Dm = l(() => {
    km = {
      base: "Divider_793b04c9",
      dots: "Divider_dots_756ce4a5",
      dots__bottom: "Divider_dots__bottom_edc64468",
      text: "Divider_text_e360a496",
    };
  });
function jm({ className: e }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Tm.jsxs)("div", {
    className: oe(km.base, e),
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, Tm.jsx)("div", { className: km.dots }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, Tm.jsx)(ou, {
        className: km.text,
        path: "personal_missions_30.main.mission.mission.quest.separator",
      }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, Tm.jsx)("div", { className: oe(km.dots, km.dots__bottom) }),
    ],
  });
}
var Bm,
  Lm = l(() => {
    (iu(), Hn(), Dm(), (Tm = ts()));
  });
function $m(e) {
  return (
    !(null != e && !["string", "number", "boolean"].includes(typeof e)) ||
    (!(0, Bm.isValidElement)(e) && !!Array.isArray(e) && e.every($m))
  );
}
var Um,
  Fm,
  zm,
  qm,
  Gm = l(() => {
    Bm = /* @__PURE__ */ u(Jn(), 1);
  }),
  Vm = l(() => {
    Um = { base: "MultilineOverflow_ec9f8e47", content: "MultilineOverflow_content_b539970d" };
  });
function Hm(e) {
  return e instanceof HTMLElement
    ? e.cloneNode(!0)
    : e.nodeType === Node.TEXT_NODE
      ? document.createTextNode(e.nodeValue ?? "")
      : void 0;
}
var Qm,
  Wm,
  Ym,
  Xm,
  Zm,
  Km,
  Jm,
  ep,
  tp,
  np,
  sp,
  rp,
  op,
  ap,
  ip = l(() => {
    (ne(),
      (Fm = /* @__PURE__ */ u(Jn(), 1)),
      Hn(),
      Od(),
      wc(),
      iu(),
      Gm(),
      Vm(),
      (zm = ts()),
      (qm = (0, Fm.forwardRef)(function (
        {
          text: e,
          brackets: n,
          params: s,
          formatters: r,
          upgradeLegacy: o,
          split: a = !0,
          onMouseEnter: i,
          onMouseLeave: l,
          onClick: c,
          tooltipDisabled: u = !1,
          tooltip: d,
          className: h,
          classNames: m,
          style: p,
          styleBase: f,
          styleText: g,
          ..._
        },
        b,
      ) {
        const y = (0, Fm.useRef)(null),
          v = (0, Fm.useRef)(null),
          [w, x] = (0, Fm.useState)(!1);
        (0, Fm.useEffect)(() => {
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
              (s.className = oe(Um.content, t.children[0].className)),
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
                const r = Hm(n);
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
              .add(Ut(window, "resize", r))
              .add(o.disconnect.bind(o))
              .add(s.remove.bind(s)).dispose
          );
        }, [b, e]);
        const E = (function (e) {
            return !e || Object.values(e).every($m);
          })(s),
          R = (function (e, n, s) {
            return Rl({
              ...s,
              disabled: "string" != typeof e || s?.disabled,
              contentId: t.resolve("aliases").read((e) => e.common.tooltip.Param("resId")),
              args: (0, Hi.useMemo)(
                () => ({ type: e, params: JSON.stringify(n), resId: n.resId }),
                [n, e],
              ),
            });
          })(
            "format_text",
            (0, Fm.useMemo)(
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
          k = d ?? R;
        if (
          ((0, Fm.useEffect)(() => {
            u || w || k.onMouseLeave();
          }, [w, k, d, u, E]),
          0 === e.length)
        )
          return null; /* @__PURE__ */ /* @__PURE__ */
        return (0, zm.jsxs)("div", {
          ..._,
          onMouseEnter: function (e) {
            (i?.(e), w && !u && k.onMouseEnter(e));
          },
          onClick: function (e) {
            (c?.(e), u || k.onClick());
          },
          onMouseLeave: function (e) {
            (l?.(e), u || k.onMouseLeave());
          },
          ref: gd([b, y]),
          className: oe(Um.base, h, m?.base),
          style: { ...p, ...f },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, zm.jsx)(su, {
              text: e,
              brackets: n,
              params: s,
              upgradeLegacy: o,
              split: a,
              formatters: r,
              className: m?.text,
              style: { ...g, visibility: w ? "hidden" : void 0 },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, zm.jsx)("div", {
              ref: v,
              style: { visibility: "hidden", position: "absolute" },
              children: "...",
            }),
          ],
        });
      })));
  }),
  lp = l(() => {
    Qm = {
      condition: "Quests_condition_d44c4c49",
      condition__bulleted: "Quests_condition__bulleted_f09ce410",
      divider: "Quests_divider_ba208b45",
      multiline: "Quests_multiline_e471046b",
    };
  }),
  cp = l(() => {
    ((Wm = Nm()),
      Am(),
      Lm(),
      ip(),
      Hn(),
      lp(),
      (Ym = ts()),
      (Xm = (0, Wm.observer)(function () {
        const { model: e } = cm(),
          { allQuestsRequired: t } = e.root.get(),
          n = e.quests.get(); /* @__PURE__ */ /* @__PURE__ */
        return (0, Ym.jsx)(Ym.Fragment, {
          children: Jt(n, (e, n) =>
            /* @__PURE__ */ /* @__PURE__ */ (0, Ym.jsxs)(
              "div",
              {
                className: oe(Qm.condition, t && Qm.condition__bulleted),
                children: [
                  !t &&
                    n > 0 &&
                    /* @__PURE__ */ /* @__PURE__ */ (0, Ym.jsx)(jm, { className: Qm.divider }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, Ym.jsx)(qm, {
                    text: e.questCondition,
                    className: Qm.multiline,
                  }),
                ],
              },
              e.id,
            ),
          ),
        });
      })));
  }),
  up = l(() => {
    Zm = {
      base: "ProgressItem_48f515a5",
      checkmark: "ProgressItem_checkmark_83f4f907",
      vehicle: "ProgressItem_vehicle_f595c8d3",
      checkmarkWrapper: "ProgressItem_checkmarkWrapper_9a78549d",
      checkmarkIcon: "ProgressItem_checkmarkIcon_67aa0c4f",
    };
  }),
  dp = l(() => {
    (Vu(),
      (Km = Nm()),
      Cm(),
      Am(),
      us(),
      Hn(),
      up(),
      (Jm = ts()),
      (ep = (0, Km.observer)(function ({ index: e, className: t }) {
        const { model: n } = cm(),
          { currentProgress: s, maxProgress: r } = n.root.get(),
          {
            progressCheckmarkRef: o,
            immediateAnimation: a,
            setAnimationState: i,
            animationState: l,
          } = pm(),
          c = e + 1 <= s,
          u = e + 1 === s; /* @__PURE__ */ /* @__PURE__ */
        return (0, Jm.jsxs)("div", {
          className: oe(Zm.base, t),
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Jm.jsx)(as, {
              className: Zm.vehicle,
              path: "personal_missions_30.common.card.vehicle",
              width: "64rem",
              height: "64rem",
            }),
            c &&
              /* @__PURE__ */ /* @__PURE__ */ (0, Jm.jsx)("div", {
                className: Zm.checkmarkWrapper,
                children: u
                  ? /* @__PURE__ */ /* @__PURE__ */ (0, Jm.jsx)(Ou, {
                      animationRef: o,
                      springProps: { immediate: a },
                      onGlowRest: () => {
                        i((e) => ("progress" === e && s === r ? "labelCheckmark" : e));
                      },
                      className: Zm.checkmark,
                      classNames: { icon: Zm.checkmarkIcon },
                      width: "48rem",
                      height: "48rem",
                      path: "personal_missions_30.plugins.post_battle.tank_checkmark",
                      glow: {
                        width: "48rem",
                        height: "48rem",
                        path: "personal_missions_30.plugins.post_battle.tank_checkmark_glow",
                      },
                    })
                  : /* @__PURE__ */ /* @__PURE__ */ (0, Jm.jsx)(Du, {
                      className: Zm.checkmark,
                      width: "48rem",
                      height: "48rem",
                      path: "personal_missions_30.plugins.post_battle.tank_checkmark",
                    }),
              }),
          ],
        });
      })));
  }),
  hp = l(() => {
    tp = {
      checkmarks: "VehiclesProgress_checkmarks_8bab3dda",
      progressItem: "VehiclesProgress_progressItem_908bbb7f",
    };
  }),
  mp = l(() => {
    (ne(),
      sm(),
      (np = Nm()),
      Cm(),
      Am(),
      dp(),
      jh(),
      Hn(),
      hp(),
      (sp = ts()),
      (rp = t.resolve("aliases")),
      (op = t.resolve("views")),
      (ap = (0, np.observer)(function ({ className: e }) {
        const { model: t } = cm(),
          { currentProgress: n, maxProgress: s } = t.root.get(),
          r = n === s,
          {
            counterRef: o,
            animationState: a,
            immediateAnimation: i,
            getValuesByAnimationState: l,
            setAnimationState: c,
          } = pm(),
          u = l(a),
          d = Rl({
            contentId: op.read((e) =>
              e.mono.personal_missions_30.tooltips.mission_progress_tooltip("resId"),
            ),
            resId: rp.read((e) => e.battle_results.progression.PersonalMissions("resId")),
          }); /* @__PURE__ */ /* @__PURE__ */
        return (0, sp.jsxs)("div", {
          className: e,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, sp.jsx)(em, {
              withLabel: !0,
              current: u.currentProgress,
              total: s,
              transitionTotal: { immediate: i },
              transitionCurrent: {
                ref: o,
                immediate: i,
                enter: { onRest: () => r && c("labelCheckmark") },
              },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, sp.jsx)("div", {
              ...d,
              className: tp.checkmarks,
              children: gn(s, (e) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, sp.jsx)(
                  ep,
                  { index: e, className: tp.progressItem },
                  e,
                ),
              ),
            }),
          ],
        });
      })));
  });
var pp = l(() => {});
function fp(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const n = document.styleSheets.item(t);
    if (n.ownerNode === e) return n;
  }
}
function gp(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function _p(e) {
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
  const o = new Lt();
  return (
    n
      ? o.add(
          Ut(t, "load", () => {
            s.resolve(t);
          }),
        )
      : qt(e)
          .then((e) => e.text())
          .then((e) => {
            const n = fp(t);
            if (!n) throw new Error(`Can't find sheets for ${t}`);
            (gp(n),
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
        Ut(t, "error", (t) => {
          (console.error(t), s.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const n = fp(t);
          if (!n)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          gp(n);
        })(e, t);
      }),
    { promise: s, link: t, cleanup: o.dispose }
  );
}
var bp,
  yp = l(() => {
    (Hn(), pp());
  }),
  vp = l(() => {});
function wp(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, bp.jsx)(bp.Fragment, { children: e.children });
}
var xp,
  Ep = l(() => {
    (vp(), (bp = ts()));
  }),
  Rp = l(() => {
    Ep();
  });
function kp(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, xp.jsx)(wp, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, xp.jsx)(Dl, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var Tp,
  Pp = l(() => {
    (hc(), Rp(), (xp = ts()));
  }),
  Sp = l(() => {
    Tp = {
      base: "PersonalMissions_43fb0d20",
      title: "PersonalMissions_title_3440c0ad",
      missionIcon: "PersonalMissions_missionIcon_2f45e854",
      head: "PersonalMissions_head_31f59d66",
      missionInfo: "PersonalMissions_missionInfo_907777c3",
      base__withProgress: "PersonalMissions_base__withProgress_ffb86d3f",
      progress: "PersonalMissions_progress_a31d63d",
      label: "PersonalMissions_label_17593c5e",
      labelCheckmark: "PersonalMissions_labelCheckmark_e49f4228",
      checkmarkIcon: "PersonalMissions_checkmarkIcon_6cca910b",
      rewards: "PersonalMissions_rewards_85d872a1",
      rewardItem: "PersonalMissions_rewardItem_1414c582",
      divider: "PersonalMissions_divider_b75cd1e2",
      dividerImage: "PersonalMissions_dividerImage_106f58ee",
    };
  }),
  Ip = /* @__PURE__ */ c((e) => {
    (ee(), ne(), Kn(), ks(), qu(), Vu(), Md(), Pm(), Sm(), Im());
    var n = Nm(),
      s = /* @__PURE__ */ u(Jn(), 1);
    (Cm(), Om(), Am(), cp(), mp(), yp(), jh(), iu(), xc(), Pp(), hc(), Hn(), Sp());
    var r,
      o = ts(),
      a = "mission-progress:personal-missions:random-card",
      i = t.resolve("strings"),
      l = t.resolve("aliases"),
      c = t.resolve("views"),
      d = { rootId: l.read((e) => e.battle_results.progression.PersonalMissions("resId")) },
      h = (0, n.observer)(function () {
        const e = jl(),
          { model: t, controls: n } = cm(),
          { currentProgress: r, maxProgress: u, missionName: d, missionCategory: h } = t.root.get(),
          m = t.bonuses.get(),
          p = t.navigationEnabled.get(),
          f = Rl({
            resId: l.read((e) => e.battle_results.progression.PersonalMissions("resId")),
            contentId: c.read((e) =>
              e.mono.personal_missions_30.tooltips.missions_category_tooltip("resId"),
            ),
            args: (0, s.useMemo)(() => ({ category: h }), [h]),
          }),
          g = r === u,
          _ = u > 1,
          {
            labelCheckmarkRef: b,
            rewardsRef: y,
            setAnimationState: v,
            immediateAnimation: w,
          } = pm(); /* @__PURE__ */ /* @__PURE__ */
        return (0, o.jsx)(om, {
          disabled: !1 === p,
          title: d,
          titleImageProps: {
            path: `personal_missions_30.category.c_24x24.${h}`,
            width: 24,
            height: 24,
            className: Tp.missionIcon,
            ...f,
          },
          onButtonAction: () => {
            p && n.navigate();
          },
          onClick: function (t) {
            p && (n.navigate(), e.play("click", { target: a, original: t }));
          },
          onMouseEnter: (t) => {
            p && e.play("mouse-enter", { target: a, original: t });
          },
          actionTooltipParams: {
            body: i.readOrEmpty("personal_missions_30.plugin.post_battle.openButton"),
          },
          classNames: { head: Tp.head },
          children: /* @__PURE__ */ /* @__PURE__ */ (0, o.jsxs)("div", {
            className: oe(Tp.base, _ && Tp.base__withProgress),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, o.jsxs)("div", {
                className: Tp.missionInfo,
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, o.jsxs)("div", {
                    className: Tp.progress,
                    children: [
                      g &&
                        /* @__PURE__ */ /* @__PURE__ */ (0, o.jsx)(Ou, {
                          animationRef: b,
                          onGlowRest: () => v("rewards"),
                          className: Tp.labelCheckmark,
                          classNames: { icon: Tp.checkmarkIcon },
                          springProps: { immediate: w },
                        }),
                      /* @__PURE__ */
                      /* @__PURE__ */ (0, o.jsx)(pd.Label, {
                        className: Tp.label,
                        children: i.readOrEmpty(
                          "personal_missions_30.plugin.post_battle.condition",
                        ),
                      }),
                      _ && /* @__PURE__ */ /* @__PURE__ */ (0, o.jsx)(ap, {}),
                    ],
                  }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, o.jsx)(Pu, {
                    className: Tp.rewards,
                    animationRef: y,
                    immediateAnimation: w,
                    maxRewardsCount: 3,
                    bonuses: m,
                    size: Ll.Small,
                    rewardItemClassMix: Tp.rewardItem,
                    resId: l.read((e) => e.battle_results.progression.PersonalMissions("resId")),
                  }),
                ],
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, o.jsx)(hs, {
                classNames: { base: Tp.divider, image: Tp.dividerImage },
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, o.jsx)(Xm, {}),
            ],
          }),
        });
      }),
      m = (0, s.memo)(function (e) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, o.jsx)(lm, {
          mode: "real",
          mocks: Rm,
          options: d,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, o.jsx)(fm, {
            animating: e.animation ?? !0,
            immediateAnimation: e.immediateAnimation,
            children: /* @__PURE__ */ /* @__PURE__ */ (0, o.jsx)(kp, {
              soundsOverrides:
                ((t = am),
                Object.entries(t).reduce(
                  (e, [t, s]) => (
                    (e[t] = (e) => {
                      e && e.target in s ? Be.sound(s[e.target]) : n ? n(t, e) : Il[t]?.(e);
                    }),
                    e
                  ),
                  {},
                )),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, o.jsx)(h, {}),
            }),
          }),
        });
        var t, n;
      });
    e.plugin =
      ((r = async ({ url: e }) => {
        const t = new Lt();
        return {
          async init() {
            const n = _p(
              `${(function (e, t = "/") {
                let n = -1;
                for (let s = 0; s < e.length; s++) {
                  const r = e[s];
                  if ((r === t && (n = s), "." === r)) return e.slice(0, n);
                }
                return e;
              })(e)}/post_battle.css`,
            );
            (t.add(n.cleanup), await n.promise.catch(console.error));
            const s = ft(d, { name: "PersonalMissionsProgressDataLayer" }),
              r = s.readByPath("currentPM3Status");
            return (
              s.dispose(),
              {
                animated: !0,
                component: m,
                notifications:
                  r != im.OPERATION_MISSION_PROGRESS
                    ? [
                        {
                          id: Qn(),
                          item: /* @__PURE__ */ /* @__PURE__ */ (0, o.jsx)(ou, {
                            path: "battle_results.missionsProgress.notificationsTabs.personalMissions.operation_mission_complete",
                          }),
                        },
                      ]
                    : void 0,
                categoryOrder: 700,
                completed: r != im.OPERATION_MISSION_PROGRESS,
              }
            );
          },
          async destroy() {
            t.dispose();
          },
        };
      }),
      async (e) => ({ ...(await r(e)), id: e.id }));
  });
export default Ip();
