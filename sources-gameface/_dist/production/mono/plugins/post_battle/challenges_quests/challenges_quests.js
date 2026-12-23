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
  P = l(() => {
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
function N(e) {
  return e in v;
}
function k(e, t) {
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
function D(e, t, n = !0) {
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
    })(O(e), O(n)),
    r = t.resolve("strings");
  return {
    start: window.regionalDateTime.getFormattedDateTime(e, r.readOrEmpty(`${s}.start`), !0),
    end: window.regionalDateTime.getFormattedDateTime(n, r.readOrEmpty(`${s}.end`), !0),
  };
}
var B,
  $,
  F = l(() => {
    (S(),
      p(),
      (v = { integral: 0, gold: 1 }),
      (y = { fractional: 0, woZeroDigits: 1 }),
      (w = Object.keys(v)),
      (x = Object.keys(y)),
      (E = { full: b.FullTime, short: b.ShortTime }),
      (T = Object.keys(E)),
      (C = {
        isNumberFormat: N,
        formatNumber: k,
        numberFormats: w,
        isRealFormat: I,
        formatReal: M,
        realFormats: x,
        formatDateTime: A,
        dateTimeFormats: b,
        formatTime: D,
        timeFormats: T,
        formatRange: j,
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
      P(),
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
function ce(e) {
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
var ue,
  de,
  pe = l(() => {});
function me(e) {
  return { [ue]: ue, value: e, unit: "millis" };
}
function fe(e) {
  return (0, de[e.unit])(e.value);
}
var he = l(() => {
    (pe(),
      (ue = Symbol("Duration")),
      me(0),
      (de = {
        millis: (e) => e,
        seconds: (e) => 1e3 * e,
        minutes: (e) => 1e3 * e * 60,
        hours: (e) => 1e3 * e * 60 * 60,
        days: (e) => 1e3 * e * 60 * 60 * 24,
        weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
      }),
      ce(function (e, t) {
        return me(fe(e) + fe(t));
      }),
      ce(function (e, t) {
        return me(fe(e) - fe(t));
      }),
      ce(function (e, t) {
        return me(fe(e) * t);
      }),
      ce(function (e, t) {
        return me(fe(e) / t);
      }),
      ce(function (e, t) {
        return fe(e) - fe(t);
      }),
      ce(function (e, t) {
        return fe(e) === fe(t);
      }),
      ce(function (e, t) {
        return fe(e) > fe(t);
      }),
      ce(function (e, t) {
        return fe(e) >= fe(t);
      }),
      ce(function (e, t) {
        return fe(e) < fe(t);
      }),
      ce(function (e, t) {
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
  ve = l(() => {
    be();
  });
var ye = l(() => {}),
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
    ye();
  }),
  Te = l(() => {
    (we(), (Ee = { start: "start", end: "end" }));
  }),
  Ce = l(() => {
    (ye(), Te());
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
function Ne(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var ke,
  Ie = l(() => {});
function Me() {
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
              a = ke[t]((e) => n([e, "outside"]));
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
      e.enabled && Ne(!0);
    },
    disableOutside() {
      e.enabled && Ne(!1);
    },
  };
}
var Ae = l(() => {
  (Se(),
    Ie(),
    Pe("clientResized"),
    Pe("self.onScaleUpdated"),
    Pe("clientMinimized"),
    (ke = { down: Pe("mousedown"), up: Pe("mouseup"), move: Pe("mousemove") }),
    Me());
});
function De(e) {
  engine.call("PlaySound", e);
}
var Oe,
  je,
  Be,
  $e,
  Fe,
  Le,
  Ue,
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
      (Oe = { highlight: "highlight", click: "play", yes1: "yes1" }),
      (je = Object.keys(Oe).reduce((e, t) => ((e[t] = () => De(Oe[t])), e), {})),
      (Be = { ...je, sound: De }));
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
    (Se(),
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
      (Le = {
        onTextureFrozen: Pe("self.onTextureFrozen"),
        onTextureReady: Pe("self.onTextureReady"),
        onDomBuilt: Pe("self.onDomBuilt"),
        onLoaded: Pe("self.onLoaded"),
        onHitTest: Fe(),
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
    ((Ue = {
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
          qe("popover" === e ? Ue.popover : Ue.close);
        },
        closeView() {
          qe(Ue.close);
        },
        minimize() {
          qe(Ue.minimize);
        },
        move(e) {
          qe(Ue.move, { isMouseEvent: !0, on: e });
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
            qe(Ue.popover, {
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
            qe(Ue.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, n = 0, s) {
            (qe(Ue.tooltip, {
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
            (qe(Ue.tooltip, { contentID: t, decoratorID: n, targetID: e, on: !1 }),
              Ve.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Ve.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, n = 0, s) {
            (qe(Ue.contextMenu, {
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
            (qe(Ue.contextMenu, {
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
  ct = l(() => {
    (ve(), Ce(), He(), We(), ot(), lt());
  }),
  ut = l(() => {
    (ct(), lt());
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
var gt = l(() => {
  (ut(), ft(), (pt = (e) => (0 === e ? window : window.subViews.get(e))));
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
  vt,
  yt,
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
          vt.has(typeof n) && (e[t] = n);
        }
        return e;
      }
      {
        const e = {};
        for (const t in r) {
          const n = r[t],
            s = n?.constructor?.name ?? "UNKNOWN";
          yt.has(s) || "function" == typeof n || (e[t] = Rt(n, o));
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
      (vt = new Set(["number", "string", "boolean", "bigint"])),
      (yt = new Set(["Dict"])));
  }),
  Ct = l(() => {}),
  Pt = l(() => {}),
  St = l(() => {}),
  Nt = l(() => {}),
  kt = l(() => {}),
  It = l(() => {}),
  Mt = l(() => {
    (Ct(), Pt(), St(), Nt(), kt(), It());
  });
var At = l(() => {});
function Dt() {}
function Ot(e) {
  return e;
}
function jt() {
  return !1;
}
function Bt() {
  throw new Error("Unreachable absurd brach");
}
var $t,
  Ft = l(() => {});
function Lt(e, t, n, s) {
  return (e.addEventListener(t, n, s), () => e.removeEventListener(t, n, s));
}
var Ut = l(() => {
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
    Xt = en;
  }),
  an = l(() => {
    rn();
  }),
  on = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  ln = l(() => {
    on();
  }),
  cn = l(() => {}),
  un = l(() => {}),
  dn = l(() => {});
var pn = l(() => {}),
  mn = l(() => {}),
  fn = l(() => {}),
  hn = l(() => {}),
  gn = l(() => {}),
  _n = l(() => {});
function bn(e, t) {
  e || console.error(t || "Assertion failed");
}
var vn = l(() => {
  bn.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function yn(e, t, n) {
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
    vn();
  }),
  Tn = l(() => {}),
  Cn = l(() => {}),
  Pn = l(() => {}),
  Sn = l(() => {}),
  Nn = l(() => {}),
  kn = l(() => {}),
  In = l(() => {}),
  Mn = l(() => {}),
  An = l(() => {}),
  Dn = l(() => {
    p();
  }),
  On = l(() => {
    Dn();
  }),
  jn = l(() => {
    (On(), ["ko", "no"].includes(t.resolve("langCode")));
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
      ut(),
      Ft(),
      Ut(),
      zt(),
      qt(),
      Qt(),
      Wt(),
      Zt(),
      an(),
      ln(),
      Jt(),
      cn(),
      un(),
      dn(),
      pn(),
      mn(),
      fn(),
      hn(),
      Kt(),
      gn(),
      _n(),
      Rn(),
      vn(),
      ft(),
      be(),
      Tn(),
      Cn(),
      Pn(),
      Sn(),
      Nn(),
      kn(),
      mt(),
      In(),
      Mn(),
      An(),
      jn(),
      Re(),
      we(),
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
  ts = l(() => {
    (te(),
      Kn(),
      (Yn = { overview: X, teamsStatistics: Z, progression: K, financialReport: J }),
      Object.values(Yn));
  }),
  ns = l(() => {
    es = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  });
var ss = l(() => {});
function rs(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const n = document.styleSheets.item(t);
    if (n.ownerNode === e) return n;
  }
}
function as(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function os(e) {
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
          Lt(t, "load", () => {
            s.resolve(t);
          }),
        )
      : Vt(e)
          .then((e) => e.text())
          .then((e) => {
            const n = rs(t);
            if (!n) throw new Error(`Can't find sheets for ${t}`);
            (as(n),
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
        Lt(t, "error", (t) => {
          (console.error(t), s.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const n = rs(t);
          if (!n)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          as(n);
        })(e, t);
      }),
    { promise: s, link: t, cleanup: a.dispose }
  );
}
var is,
  ls,
  cs,
  us,
  ds = l(() => {
    (Kn(), ss());
  }),
  ps = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  ms = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  fs = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  }),
  hs = l(() => {
    ((is = /* @__PURE__ */ u(ps(), 1)),
      (ls = (e) => {
        const t = (0, is.useRef)(void 0);
        return (
          (0, is.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  gs = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  }),
  _s = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  });
function bs(e) {
  const t = (0, cs.useRef)(e);
  return (
    (0, cs.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, cs.useCallback)((...e) => (0, t.current)(...e), us)
  );
}
var vs,
  ys = l(() => {
    ((cs = /* @__PURE__ */ u(ps(), 1)), (us = []));
  }),
  ws = l(() => {
    /* @__PURE__ */ (u(ps(), 1), ys());
  }),
  xs = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn(), ws());
  }),
  Es = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  Rs = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  Ts = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  });
function Cs(e) {
  (0, vs.useEffect)(() => e, []);
}
var Ps,
  Ss,
  Ns,
  ks,
  Is,
  Ms,
  As,
  Ds,
  Os,
  js,
  Bs,
  $s,
  Fs,
  Ls = l(() => {
    vs = /* @__PURE__ */ u(ps(), 1);
  }),
  Us = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Ls());
  }),
  zs = l(() => {
    /* @__PURE__ */ (u(ps(), 1), ys());
  }),
  qs = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  Vs = l(() => {
    Kn();
  }),
  Gs = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  }),
  Qs = l(() => {
    ((Ps = /* @__PURE__ */ u(ps(), 1)), Kn(), nc(), Vs(), Gs(), (0, Ps.createContext)(void 0));
  }),
  Hs = l(() => {
    Qs();
  }),
  Ws = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn(), Hs());
  }),
  Ys = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  Xs = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  });
function Zs(e, t) {
  Fs ? (t.delete(e), e(0)) : (t.add(e), Ks());
}
function Ks() {
  Bs < 0 && ((Bs = 0), "demand" !== Ns.frameLoop && js(Js));
}
function Js() {
  ~Bs && (js(Js), Ns.batchedUpdates(er));
}
function er() {
  const e = Bs;
  Bs = Ns.now();
  const t = Os(Bs);
  (t && (nr(Ds.splice(0, t), (e) => e.handler()), ($s -= t)),
    $s
      ? (Is.flush(),
        Ss.flush(e ? Math.min(64, Bs - e) : 16.667),
        Ms.flush(),
        ks.flush(),
        As.flush())
      : (Bs = -1));
}
function tr() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(n) {
      (($s += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => (($s -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        ($s -= t.size),
        nr(t, (t) => t(n) && e.add(t)),
        ($s += e.size),
        (t = e));
    },
  };
}
function nr(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (n) {
      Ns.catch(n);
    }
  });
}
var sr,
  rr,
  ar,
  or,
  ir,
  lr,
  cr,
  ur,
  dr,
  pr,
  mr,
  fr,
  hr,
  gr,
  _r,
  br,
  vr,
  yr,
  wr,
  xr,
  Er,
  Rr,
  Tr,
  Cr,
  Pr,
  Sr,
  Nr,
  kr,
  Ir,
  Mr,
  Ar,
  Dr,
  Or,
  jr,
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
  wa = l(() => {
    ((Ss = tr()),
      (Ns = (e) => Zs(e, Ss)),
      (ks = tr()),
      (Ns.write = (e) => Zs(e, ks)),
      (Is = tr()),
      (Ns.onStart = (e) => Zs(e, Is)),
      (Ms = tr()),
      (Ns.onFrame = (e) => Zs(e, Ms)),
      (As = tr()),
      (Ns.onFinish = (e) => Zs(e, As)),
      (Ds = []),
      (Ns.setTimeout = (e, t) => {
        const n = Ns.now() + t,
          s = () => {
            const e = Ds.findIndex((e) => e.cancel == s);
            (~e && Ds.splice(e, 1), ($s -= ~e ? 1 : 0));
          },
          r = { time: n, handler: e, cancel: s };
        return (Ds.splice(Os(n), 0, r), ($s += 1), Ks(), r);
      }),
      (Os = (e) => ~(~Ds.findIndex((t) => t.time > e) || ~Ds.length)),
      (Ns.cancel = (e) => {
        (Is.delete(e), Ms.delete(e), As.delete(e), Ss.delete(e), ks.delete(e));
      }),
      (Ns.sync = (e) => {
        ((Fs = !0), Ns.batchedUpdates(e), (Fs = !1));
      }),
      (Ns.throttle = (e) => {
        let t;
        function n() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function s(...e) {
          ((t = e), Ns.onStart(n));
        }
        return (
          (s.handler = e),
          (s.cancel = () => {
            (Is.delete(n), (t = null));
          }),
          s
        );
      }),
      (js = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (Ns.use = (e) => (js = e)),
      (Ns.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (Ns.batchedUpdates = (e) => e()),
      (Ns.catch = console.error),
      (Ns.frameLoop = "always"),
      (Ns.advance = () => {
        "demand" !== Ns.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : er();
      }),
      (Bs = -1),
      ($s = 0),
      (Fs = !1));
  });
function xa() {}
function Ea(e, t) {
  if (pr.arr(e)) {
    if (!pr.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
function Ra(e, t, n) {
  if (pr.arr(e)) for (let s = 0; s < e.length; s++) t.call(n, e[s], `${s}`);
  else for (const s in e) e.hasOwnProperty(s) && t.call(n, e[s], s);
}
function Ta(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), mr(n, t));
  }
}
function Ca() {
  (Er.forEach(Pa), Er.clear(), Ns(Na));
}
function Pa(e) {
  Rr.includes(e) || Sa(e);
}
function Sa(e) {
  Rr.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(Rr, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Na(e) {
  const t = Tr;
  for (let n = 0; n < Rr.length; n++) {
    const s = Rr[n];
    ((Cr = s.priority), s.idle || (wr(s), s.advance(e), s.idle || t.push(s)));
  }
  return ((Cr = 0), ((Tr = Rr).length = 0), (Rr = t).length > 0);
}
function ka(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function Ia(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Ma(e, t, n) {
  const s = n < 0.5 ? n * (1 + t) : n + t - n * t,
    r = 2 * n - s,
    a = Ia(r, s, e + 1 / 3),
    o = Ia(r, s, e),
    i = Ia(r, s, e - 1 / 3);
  return (Math.round(255 * a) << 24) | (Math.round(255 * o) << 16) | (Math.round(255 * i) << 8);
}
function Aa(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function Da(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function Oa(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function ja(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function Ba(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = $r.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : vr && void 0 !== vr[e]
          ? vr[e]
          : (t = Mr.exec(e))
            ? ((Aa(t[1]) << 24) | (Aa(t[2]) << 16) | (Aa(t[3]) << 8) | 255) >>> 0
            : (t = Ar.exec(e))
              ? ((Aa(t[1]) << 24) | (Aa(t[2]) << 16) | (Aa(t[3]) << 8) | Oa(t[4])) >>> 0
              : (t = jr.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = Fr.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = Br.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Dr.exec(e))
                      ? (255 | Ma(Da(t[1]), ja(t[2]), ja(t[3]))) >>> 0
                      : (t = Or.exec(e))
                        ? (Ma(Da(t[1]), ja(t[2]), ja(t[3])) | Oa(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function $a(e, t) {
  const n = e[Xr];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function Fa(e, t) {
  if (e[Yr]) {
    let n = e[Xr];
    (n || na(e, Xr, (n = /* @__PURE__ */ new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function La(e, t) {
  const n = e[Xr];
  if (n && n.has(t)) {
    const s = n.size - 1;
    (s ? n.delete(t) : (e[Xr] = null), e.observerRemoved && e.observerRemoved(s, t));
  }
}
function Ua(e) {
  return pr.str(e) && ("#" == e[0] || /\d/.test(e) || (!gr() && ia.test(e)) || e in (vr || {}));
}
function za() {
  const e = (0, sr.useState)()[1],
    t = ba();
  return () => {
    t.current && e(Math.random());
  };
}
function qa(e) {
  const t = (0, lr.useRef)();
  return (
    (0, lr.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var Va,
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
  ao,
  oo,
  io,
  lo = l(() => {
    (wa(),
      /* @__PURE__ */ u(ps(), 1),
      (sr = /* @__PURE__ */ u(ps(), 1)),
      (rr = /* @__PURE__ */ u(ps(), 1)),
      (ar = /* @__PURE__ */ u(ps(), 1)),
      (or = /* @__PURE__ */ u(ps(), 1)),
      (ir = /* @__PURE__ */ u(ps(), 1)),
      (lr = /* @__PURE__ */ u(ps(), 1)),
      /* @__PURE__ */ u(ps(), 1),
      (cr = Object.defineProperty),
      ((e, t) => {
        for (var n in t) cr(e, n, { get: t[n], enumerable: !0 });
      })((ur = {}), {
        assign: () => xr,
        colors: () => vr,
        createStringInterpolator: () => _r,
        skipAnimation: () => yr,
        to: () => br,
        willAdvance: () => wr,
      }),
      (dr = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (pr = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (mr = (e, t) => e.forEach(t)),
      (fr = (e) => (pr.und(e) ? [] : pr.arr(e) ? e : [e])),
      (hr = (e, ...t) => Ta(e, (e) => e(...t))),
      (gr = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (vr = null),
      (yr = !1),
      (wr = xa),
      (xr = (e) => {
        (e.to && (br = e.to),
          e.now && (Ns.now = e.now),
          void 0 !== e.colors && (vr = e.colors),
          null != e.skipAnimation && (yr = e.skipAnimation),
          e.createStringInterpolator && (_r = e.createStringInterpolator),
          e.requestAnimationFrame && Ns.use(e.requestAnimationFrame),
          e.batchedUpdates && (Ns.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (wr = e.willAdvance),
          e.frameLoop && (Ns.frameLoop = e.frameLoop));
      }),
      (Er = /* @__PURE__ */ new Set()),
      (Rr = []),
      (Tr = []),
      (Cr = 0),
      (Pr = {
        get idle() {
          return !Er.size && !Rr.length;
        },
        start(e) {
          Cr > e.priority ? (Er.add(e), Ns.onStart(Ca)) : (Pa(e), Ns(Na));
        },
        advance: Na,
        sort(e) {
          if (Cr) Ns.onFrame(() => Pr.sort(e));
          else {
            const t = Rr.indexOf(e);
            ~t && (Rr.splice(t, 1), Sa(e));
          }
        },
        clear() {
          ((Rr = []), Er.clear());
        },
      }),
      (Sr = (e, t, n) => Math.min(Math.max(n, e), t)),
      (Nr = {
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
      (Ir = (kr = "[-+]?\\d*\\.?\\d+") + "%"),
      (Mr = new RegExp("rgb" + ka(kr, kr, kr))),
      (Ar = new RegExp("rgba" + ka(kr, kr, kr, kr))),
      (Dr = new RegExp("hsl" + ka(kr, Ir, Ir))),
      (Or = new RegExp("hsla" + ka(kr, Ir, Ir, kr))),
      (jr = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (Br = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      ($r = /^#([0-9a-fA-F]{6})$/),
      (Fr = /^#([0-9a-fA-F]{8})$/),
      (Lr = (e, t, n) => {
        if (pr.fun(e)) return e;
        if (pr.arr(e)) return Lr({ range: e, output: t, extrapolate: n });
        if (pr.str(e.output[0])) return _r(e);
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
      (Ur =
        (e, t = "end") =>
        (n) => {
          const s = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
          return Sr(0, 1, ("end" === t ? Math.floor(s) : Math.ceil(s)) / e);
        }),
      (qr = 1.525 * (zr = 1.70158)),
      (Vr = zr + 1),
      (Gr = (2 * Math.PI) / 3),
      (Qr = (2 * Math.PI) / 4.5),
      (Wr = {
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
        easeInBack: (e) => Vr * e * e * e - zr * e * e,
        easeOutBack: (e) => 1 + Vr * Math.pow(e - 1, 3) + zr * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - qr)) / 2
            : (Math.pow(2 * e - 2, 2) * ((qr + 1) * (2 * e - 2) + qr) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * Gr),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * Gr) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * Qr)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * Qr)) / 2 + 1,
        easeInBounce: (e) => 1 - Hr(1 - e),
        easeOutBounce: (Hr = (e) => {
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
        easeInOutBounce: (e) => (e < 0.5 ? (1 - Hr(1 - 2 * e)) / 2 : (1 + Hr(2 * e - 1)) / 2),
        steps: Ur,
      }),
      (Yr = Symbol.for("FluidValue.get")),
      (Xr = Symbol.for("FluidValue.observers")),
      (Zr = (e) => Boolean(e && e[Yr])),
      (Kr = (e) => (e && e[Yr] ? e[Yr]() : e)),
      (Jr = (e) => e[Xr] || null),
      (ea = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          ta(this, e);
        }
      }),
      (ta = (e, t) => na(e, Yr, t)),
      (na = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 })),
      (sa = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (ra =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (aa = new RegExp(`(${sa.source})(%|[a-z]+)`, "i")),
      (oa = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (ia = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (la = (e) => {
        const [t, n] = ca(e);
        if (!t || gr()) return e;
        const s = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (s) return s.trim();
        if (n && n.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
          return t || e;
        }
        return n && ia.test(n) ? la(n) : n || e;
      }),
      (ca = (e) => {
        const t = ia.exec(e);
        if (!t) return [,];
        const [, n, s] = t;
        return [n, s];
      }),
      (da = (e, t, n, s, r) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(s)}, ${r})`),
      (pa = (e) => {
        ua || (ua = vr ? new RegExp(`(${Object.keys(vr).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => Kr(e).replace(ia, la).replace(ra, Ba).replace(ua, Ba)),
          n = t.map((e) => e.match(sa).map(Number)),
          s = n[0]
            .map((e, t) =>
              n.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => Lr({ ...e, output: t }));
        return (e) => {
          const n = !aa.test(t[0]) && t.find((e) => aa.test(e))?.replace(sa, "");
          let r = 0;
          return t[0].replace(sa, () => `${s[r++](e)}${n || ""}`).replace(oa, da);
        };
      }),
      (ma = "react-spring: "),
      (ha = (fa = (e) => {
        const t = e;
        let n = !1;
        if ("function" != typeof t) throw new TypeError(`${ma}once requires a function parameter`);
        return (...e) => {
          n || (t(...e), (n = !0));
        };
      })(console.warn)),
      (ga = fa(console.warn)),
      (_a = gr() ? ar.useEffect : ar.useLayoutEffect),
      (ba = () => {
        const e = (0, rr.useRef)(!1);
        return (
          _a(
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
      (va = (e) => (0, ir.useEffect)(e, ya)),
      (ya = []));
  });
function co(e) {
  return (Ua(e) ? Ja : Ka).create(e);
}
function uo(e) {
  const t = Wa(e);
  return t ? t.constructor : pr.arr(e) ? no : Ua(e) ? Ja : Ka;
}
var po,
  mo,
  fo,
  ho,
  go,
  _o,
  bo,
  vo,
  yo,
  wo,
  xo,
  Eo,
  Ro,
  To,
  Co,
  Po,
  So,
  No,
  ko,
  Io,
  Mo,
  Ao,
  Do,
  Oo,
  jo,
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
  ni = l(() => {
    (lo(),
      (Va = /* @__PURE__ */ u(ps(), 1)),
      (Ga = /* @__PURE__ */ u(ps(), 1)),
      (Qa = Symbol.for("Animated:node")),
      (Ha = (e) => !!e && e[Qa] === e),
      (Wa = (e) => e && e[Qa]),
      (Ya = (e, t) => dr(e, Qa, t)),
      (Xa = (e) => e && e[Qa] && e[Qa].getPayload()),
      (Za = class {
        constructor() {
          Ya(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (Ka = class extends Za {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            pr.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new Ka(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            pr.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            pr.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (Ja = class extends Ka {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = Lr({ output: [e, e] })));
        }
        static create(e) {
          return new Ja(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (pr.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = Lr({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (eo = { dependencies: null }),
      (to = class extends Za {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            Ra(this.source, (n, s) => {
              Ha(n) ? (t[s] = n.getValue(e)) : Zr(n) ? (t[s] = Kr(n)) : e || (t[s] = n);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && mr(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (Ra(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          eo.dependencies && Zr(e) && eo.dependencies.add(e);
          const t = Xa(e);
          t && mr(t, (e) => this.add(e));
        }
      }),
      (no = class extends to {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new no(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
            : (super.setValue(e.map(co)), !0);
        }
      }),
      (so = (e, t) => {
        const n = !pr.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, Ga.forwardRef)((s, r) => {
          const a = (0, Ga.useRef)(null),
            o =
              n &&
              (0, Ga.useCallback)(
                (e) => {
                  a.current = (function (e, t) {
                    return (e && (pr.fun(e) ? e(t) : (e.current = t)), t);
                  })(r, e);
                },
                [r],
              ),
            [i, l] = (function (e, t) {
              const n = /* @__PURE__ */ new Set();
              return (
                (eo.dependencies = n),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new to(e)),
                (eo.dependencies = null),
                [e, n]
              );
            })(s, t),
            c = za(),
            u = () => {
              const e = a.current;
              (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && c());
            },
            d = new ro(u, l),
            p = (0, Ga.useRef)();
          (_a(
            () => (
              (p.current = d),
              mr(l, (e) => Fa(e, d)),
              () => {
                p.current &&
                  (mr(p.current.deps, (e) => La(e, p.current)), Ns.cancel(p.current.update));
              }
            ),
          ),
            (0, Ga.useEffect)(u, []),
            va(() => () => {
              const e = p.current;
              mr(e.deps, (t) => La(t, e));
            }));
          const m = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return Va.createElement(e, { ...m, ref: o });
        });
      }),
      (ro = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && Ns.write(this.update);
        }
      }),
      (ao = Symbol.for("AnimatedComponent")),
      (oo = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: n = (e) => new to(e),
          getComponentProps: s = (e) => e,
        } = {},
      ) => {
        const r = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: s },
          a = (e) => {
            const t = io(e) || "Anonymous";
            return (
              ((e = pr.str(e)
                ? a[e] || (a[e] = so(e, r))
                : e[ao] || (e[ao] = so(e, r))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          Ra(e, (t, n) => {
            (pr.arr(e) && (n = io(t)), (a[n] = a(t)));
          }),
          { animated: a }
        );
      }),
      (io = (e) =>
        pr.str(e)
          ? e
          : e && pr.str(e.displayName)
            ? e.displayName
            : (pr.fun(e) && e.name) || null));
  }),
  si = l(() => {});
function ri(e, ...t) {
  return pr.fun(e) ? e(...t) : e;
}
function ai(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (Ra(e, (e, s) => {
        Ro[s] || ((t[s] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (Ra(e, (e, s) => s in t || (n[s] = e)), n);
  }
  return { ...e };
}
function oi(e) {
  return (
    (e = Kr(e)),
    pr.arr(e)
      ? e.map(oi)
      : Ua(e)
        ? ur.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function ii(e) {
  for (const t in e) return !0;
  return !1;
}
function li(e) {
  return pr.fun(e) || (pr.arr(e) && pr.obj(e[0]));
}
function ci(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function ui(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function di(e, t) {
  if (pr.und(t.decay)) {
    const n = !pr.und(t.tension) || !pr.und(t.friction);
    ((!n && pr.und(t.frequency) && pr.und(t.damping) && pr.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
function pi(e, { key: t, props: n, defaultProps: s, state: r, actions: a }) {
  return new Promise((o, i) => {
    let l,
      c,
      u = bo(n.cancel ?? s?.cancel, t);
    if (u) m();
    else {
      pr.und(n.pause) || (r.paused = bo(n.pause, t));
      let e = s?.pause;
      (!0 !== e && (e = r.paused || bo(e, t)),
        (l = ri(n.delay || 0, t)),
        e ? (r.resumeQueue.add(p), a.pause()) : (a.resume(), p()));
    }
    function d() {
      (r.resumeQueue.add(p), r.timeouts.delete(c), c.cancel(), (l = c.time - Ns.now()));
    }
    function p() {
      l > 0 && !ur.skipAnimation
        ? ((r.delayed = !0), (c = Ns.setTimeout(m, l)), r.pauseQueue.add(d), r.timeouts.add(c))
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
function mi(e, t, n, s) {
  const { callId: r, parentId: a, onRest: o } = t,
    { asyncTo: i, promise: l } = n;
  return a || e !== i || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = r), (n.asyncTo = e));
        const c = xo(t, (e, t) => ("onRest" === t ? void 0 : e));
        let u, d;
        const p = new Promise((e, t) => ((u = e), (d = t))),
          m = (e) => {
            const t = (r <= (n.cancelId || 0) && Mo(s)) || (r !== n.asyncId && Io(s, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          f = (e, t) => {
            const a = new Ao(),
              o = new Do();
            return (async () => {
              if (ur.skipAnimation) throw (fi(n), (o.result = Io(s, !1)), d(o), o);
              m(a);
              const i = pr.obj(e) ? { ...e } : { ...t, to: e };
              ((i.parentId = r),
                Ra(c, (e, t) => {
                  pr.und(i[t]) && (i[t] = e);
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
        if (ur.skipAnimation) return (fi(n), Io(s, !1));
        try {
          let t;
          ((t = pr.arr(e)
            ? (async (e) => {
                for (const t of e) await f(t);
              })(e)
            : Promise.resolve(e(f, s.stop.bind(s)))),
            await Promise.all([t.then(u), p]),
            (h = Io(s.get(), !0, !1)));
        } catch (g) {
          if (g instanceof Ao) h = g.result;
          else {
            if (!(g instanceof Do)) throw g;
            h = g.result;
          }
        } finally {
          r == n.asyncId &&
            ((n.asyncId = a), (n.asyncTo = a ? i : void 0), (n.promise = a ? l : void 0));
        }
        return (
          pr.fun(o) &&
            Ns.batchedUpdates(() => {
              o(h, s, s.item);
            }),
          h
        );
      })())
    : l;
}
function fi(e, t) {
  (Ta(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function hi(e, t) {
  const n = oi(t);
  return Ea(oi(e.get()), n);
}
function gi(e, t = e.loop, n = e.to) {
  const s = ri(t);
  if (s) {
    const r = !0 !== s && ai(s),
      a = (r || e).reverse,
      o = !r || r.reset;
    return _i({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !a || li(n) ? n : void 0,
      from: o ? e.from : void 0,
      reset: o,
      ...r,
    });
  }
}
function _i(e) {
  const { to: t, from: n } = (e = ai(e)),
    s = /* @__PURE__ */ new Set();
  return (
    pr.obj(t) && vi(t, s),
    pr.obj(n) && vi(n, s),
    (e.keys = s.size ? Array.from(s) : null),
    e
  );
}
function bi(e) {
  const t = _i(e);
  return (pr.und(t.default) && (t.default = xo(t)), t);
}
function vi(e, t) {
  Ra(e, (e, n) => null != e && t.add(n));
}
function yi(e, t, n) {
  e.animation[n] = t[n] !== yo(t, n) ? vo(t[n], e.key) : void 0;
}
function wi(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
function xi(e, t) {
  return Promise.all(t.map((t) => Ei(e, t))).then((t) => No(e, t));
}
async function Ei(e, t, n) {
  const { keys: s, to: r, from: a, loop: o, onRest: i, onResolve: l } = t,
    c = pr.obj(t.default) && t.default;
  (o && (t.loop = !1), !1 === r && (t.to = null), !1 === a && (t.from = null));
  const u = pr.arr(r) || pr.fun(r) ? r : void 0;
  u
    ? ((t.to = void 0), (t.onRest = void 0), c && (c.onRest = void 0))
    : mr(Qo, (n) => {
        const s = t[n];
        if (pr.fun(s)) {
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
    ? ((d.paused = t.pause), hr(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const p = (s || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    m = !0 === t.cancel || !0 === yo(t, "cancel");
  ((u || (m && d.asyncId)) &&
    p.push(
      pi(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: xa,
          resume: xa,
          start(t, n) {
            m ? (fi(d, e._lastAsyncId), n(Mo(e))) : ((t.onRest = i), n(mi(u, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const f = No(e, await Promise.all(p));
  if (o && f.finished && (!n || !f.noop)) {
    const n = gi(t, o, r);
    if (n) return (Si(e, [n]), Ei(e, n, !0));
  }
  return (l && Ns.batchedUpdates(() => l(f, e, e.item)), f);
}
function Ri(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      mr(fr(t), (e) => {
        (pr.und(e.keys) && (e = _i(e)),
          pr.obj(e.to) || (e = { ...e, to: void 0 }),
          Pi(n, e, (e) => Ci(e)));
      }),
    Ti(e, n),
    n
  );
}
function Ti(e, t) {
  Ra(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), Fa(t, e));
  });
}
function Ci(e, t) {
  const n = new Vo();
  return ((n.key = e), t && Fa(n, t), n);
}
function Pi(e, t, n) {
  t.keys &&
    mr(t.keys, (s) => {
      (e[s] || (e[s] = n(s)))._prepareNode(t);
    });
}
function Si(e, t) {
  mr(t, (t) => {
    Pi(e.springs, t, (t) => Ci(t, e));
  });
}
function Ni(e, t) {
  const n = pr.fun(e),
    [[s], r] = (function (e, t, n) {
      const s = pr.fun(t) && t;
      s && !n && (n = []);
      const r = (0, po.useMemo)(() => (s || 3 == arguments.length ? Zo() : void 0), []),
        a = (0, po.useRef)(0),
        o = za(),
        i = (0, po.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = Ri(e, t);
              return a.current > 0 && !i.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? xi(e, t)
                : new Promise((s) => {
                    (Ti(e, n),
                      i.queue.push(() => {
                        s(xi(e, t));
                      }),
                      o());
                  });
            },
          }),
          [],
        ),
        l = (0, po.useRef)([...i.ctrls]),
        c = [],
        u = qa(e) || 0;
      function d(e, n) {
        for (let r = e; r < n; r++) {
          const e = l.current[r] || (l.current[r] = new Wo(null, i.flush)),
            n = s ? s(r, e) : t[r];
          n && (c[r] = bi(n));
        }
      }
      ((0, po.useMemo)(() => {
        (mr(l.current.slice(e, u), (e) => {
          (ci(e, r), e.stop(!0));
        }),
          (l.current.length = e),
          d(u, e));
      }, [e]),
        (0, po.useMemo)(() => {
          d(0, Math.min(u, e));
        }, n));
      const p = l.current.map((e, t) => Ri(e, c[t])),
        m = (0, po.useContext)(Yo),
        f = m !== qa(m) && ii(m);
      (_a(() => {
        (a.current++, (i.ctrls = l.current));
        const { queue: e } = i;
        (e.length && ((i.queue = []), mr(e, (e) => e())),
          mr(l.current, (e, t) => {
            (r?.add(e), f && e.start({ default: m }));
            const n = c[t];
            n && (ui(e, n.ref), e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        va(() => () => {
          mr(i.ctrls, (e) => e.stop(!0));
        }));
      const h = p.map((e) => ({ ...e }));
      return r ? [h, r] : h;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [s, r] : s;
}
function ki(e, t, n) {
  const s = pr.fun(t) && t,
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
    p = (0, _o.useMemo)(() => (s || 3 == arguments.length ? Zo() : void 0), []),
    m = fr(e),
    f = [],
    h = (0, _o.useRef)(null),
    g = r ? null : h.current;
  (_a(() => {
    h.current = f;
  }),
    va(
      () => (
        mr(f, (e) => {
          (p?.add(e.ctrl), (e.ctrl.ref = p));
        }),
        () => {
          mr(h.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), ci(e.ctrl, p), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const _ = (function (e, { key: t, keys: n = t }, s) {
      if (null === n) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const n = s && s.find((n) => n.item === e && "leave" !== n.phase && !t.has(n));
          return n ? (t.add(n), n.key) : ei++;
        });
      }
      return pr.und(n) ? e : pr.fun(n) ? e.map(n) : fr(n);
    })(m, s ? s() : t, g),
    b = (r && h.current) || [];
  _a(() =>
    mr(b, ({ ctrl: e, item: t, key: n }) => {
      (ci(e, p), ri(c, t, n));
    }),
  );
  const v = [];
  if (
    (g &&
      mr(g, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = v[t] = _.indexOf(e.key)) && (f[t] = e);
      }),
    mr(m, (e, t) => {
      f[t] ||
        ((f[t] = { key: _[t], item: e, phase: "mount", ctrl: new Wo() }), (f[t].ctrl.item = e));
    }),
    v.length)
  ) {
    let e = -1;
    const { leave: n } = s ? s() : t;
    mr(v, (t, s) => {
      const r = g[s];
      ~t ? ((e = f.indexOf(r)), (f[e] = { ...r, item: m[t] })) : n && f.splice(++e, 0, r);
    });
  }
  pr.fun(a) && f.sort((e, t) => a(e.item, t.item));
  let y = -o;
  const w = za(),
    x = xo(t),
    E = /* @__PURE__ */ new Map(),
    R = (0, _o.useRef)(/* @__PURE__ */ new Map()),
    T = (0, _o.useRef)(!1);
  mr(f, (e, n) => {
    const r = e.key,
      a = e.phase,
      c = s ? s() : t;
    let p, m;
    const f = ri(c.delay || 0, r);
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
    if (((p = ri(p, e.item, n)), (p = pr.obj(p) ? ai(p) : { to: p }), !p.config)) {
      const t = d || x.config;
      p.config = ri(t, e.item, n, m);
    }
    y += o;
    const b = { ...x, delay: f + y, ref: u, immediate: c.immediate, reset: !1, ...p };
    if ("enter" == m && pr.und(b.from)) {
      const r = s ? s() : t;
      b.from = ri(pr.und(r.initial) || g ? r.from : r.initial, e.item, n);
    }
    const { onResolve: v } = b;
    b.onResolve = (e) => {
      ri(v, e);
      const t = h.current,
        n = t.find((e) => e.key === r);
      if (n && (!e.cancelled || "update" == n.phase) && n.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == n.phase) {
          const t = ri(i, n.item);
          if (!1 !== t) {
            const s = !0 === t ? 0 : t;
            if (((n.expired = !0), !e && s > 0))
              return void (s <= 2147483647 && (n.expirationId = setTimeout(w, s)));
          }
        }
        e && t.some((e) => e.expired) && (R.current.delete(n), l && (T.current = !0), w());
      }
    };
    const C = Ri(e.ctrl, b);
    "leave" === m && l
      ? R.current.set(e, { phase: m, springs: C, payload: b })
      : E.set(e, { phase: m, springs: C, payload: b });
  });
  const C = (0, _o.useContext)(Yo),
    P = C !== qa(C) && ii(C);
  (_a(() => {
    P &&
      mr(f, (e) => {
        e.ctrl.start({ default: C });
      });
  }, [C]),
    mr(E, (e, t) => {
      if (R.current.size) {
        const e = f.findIndex((e) => e.key === t.key);
        f.splice(e, 1);
      }
    }),
    _a(
      () => {
        mr(R.current.size ? R.current : E, ({ phase: e, payload: t }, n) => {
          const { ctrl: s } = n;
          ((n.phase = e),
            p?.add(s),
            P && "enter" == e && s.start({ default: C }),
            t &&
              (ui(s, t.ref),
              (!s.ref && !p) || T.current
                ? (s.start(t), T.current && (T.current = !1))
                : s.update(t)));
        });
      },
      r ? void 0 : n,
    ));
  const S = (e) =>
    /* @__PURE__ */ go.createElement(
      go.Fragment,
      null,
      f.map((t, n) => {
        const { springs: s } = E.get(t) || t.ctrl,
          r = e({ ...s }, t.item, t, n);
        return r && r.type
          ? /* @__PURE__ */ go.createElement(r.type, {
              ...r.props,
              key: pr.str(t.key) || pr.num(t.key) ? t.key : t.ctrl.id,
              ref: r.ref,
            })
          : r;
      }),
    );
  return p ? [S, p] : S;
}
function Ii(e) {
  return !1 !== e.idle;
}
function Mi(e) {
  return !e.size || Array.from(e).every(Ii);
}
function Ai(e) {
  e.idle ||
    ((e.idle = !0),
    mr(Xa(e), (e) => {
      e.done = !0;
    }),
    $a(e, { type: "idle", parent: e }));
}
var Di,
  Oi,
  ji,
  Bi,
  $i,
  Fi,
  Li,
  Ui,
  zi,
  qi,
  Vi,
  Gi,
  Qi,
  Hi,
  Wi,
  Yi = l(() => {
    var e, t;
    (lo(),
      (po = /* @__PURE__ */ u(ps(), 1)),
      ni(),
      (mo = /* @__PURE__ */ u(ps(), 1)),
      (fo = /* @__PURE__ */ u(ps(), 1)),
      (ho = /* @__PURE__ */ u(ps(), 1)),
      (go = /* @__PURE__ */ u(ps(), 1)),
      (_o = /* @__PURE__ */ u(ps(), 1)),
      /* @__PURE__ */ u(ps(), 1),
      si(),
      (bo = (e, t) => !0 === e || !!(t && e && (pr.fun(e) ? e(t) : fr(e).includes(t)))),
      (vo = (e, t) => (pr.obj(e) ? t && e[t] : e)),
      (yo = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (wo = (e) => e),
      (xo = (e, t = wo) => {
        let n = Eo;
        e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
        const s = {};
        for (const r of n) {
          const n = t(e[r], r);
          pr.und(n) || (s[r] = n);
        }
        return s;
      }),
      (Eo = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (Ro = {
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
      (To = {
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
        easing: Wr.linear,
        clamp: !1,
      }),
      (Co = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, To));
        }
      }),
      (Po = []),
      (So = class {
        constructor() {
          ((this.changed = !1),
            (this.values = Po),
            (this.toValues = null),
            (this.fromValues = Po),
            (this.config = new Co()),
            (this.immediate = !1));
        }
      }),
      (No = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? Mo(e.get())
            : t.every((e) => e.noop)
              ? ko(e.get())
              : Io(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (ko = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (Io = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n })),
      (Mo = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      (Ao = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (Do = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (Oo = (e) => e instanceof Bo),
      (jo = 1),
      (Bo = class extends ea {
        constructor() {
          (super(...arguments), (this.id = jo++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = Wa(this);
          return e && e.getValue();
        }
        to(...e) {
          return ur.to(this, e);
        }
        interpolate(...e) {
          return (
            ha(`${ma}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            ur.to(this, e)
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
          $a(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || Pr.sort(this), $a(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      ($o = Symbol.for("SpringPhase")),
      (Fo = (e) => (1 & e[$o]) > 0),
      (Lo = (e) => (2 & e[$o]) > 0),
      (Uo = (e) => (4 & e[$o]) > 0),
      (zo = (e, t) => (t ? (e[$o] |= 3) : (e[$o] &= -3))),
      (qo = (e, t) => (t ? (e[$o] |= 4) : (e[$o] &= -5))),
      (Vo = class extends Bo {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new So()),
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
            !pr.und(e) || !pr.und(t))
          ) {
            const n = pr.obj(e) ? { ...e } : { ...t, from: e };
            (pr.und(n.default) && (n.default = !0), this.start(n));
          }
        }
        get idle() {
          return !(Lo(this) || this._state.asyncTo) || Uo(this);
        }
        get goal() {
          return Kr(this.animation.to);
        }
        get velocity() {
          const e = Wa(this);
          return e instanceof Ka
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return Fo(this);
        }
        get isAnimating() {
          return Lo(this);
        }
        get isPaused() {
          return Uo(this);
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
            o = Xa(s.to);
          (!o && Zr(s.to) && (r = fr(Kr(s.to))),
            s.values.forEach((i, l) => {
              if (i.done) return;
              const c = i.constructor == Ja ? 1 : o ? o[l].lastPosition : r[l];
              let u = s.immediate,
                d = c;
              if (!u) {
                if (((d = i.lastPosition), a.tension <= 0)) return void (i.done = !0);
                let t = (i.elapsedTime += e);
                const n = s.fromValues[l],
                  r =
                    null != i.v0 ? i.v0 : (i.v0 = pr.arr(a.velocity) ? a.velocity[l] : a.velocity);
                let o;
                const p = a.precision || (n == c ? 0.005 : Math.min(1, 0.001 * Math.abs(c - n)));
                if (pr.und(a.duration))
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
                      l = !pr.und(s),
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
          const i = Wa(this),
            l = i.getValue();
          if (t) {
            const e = Kr(s.to);
            ((l === e && !n) || a.decay
              ? n && a.decay && this._onChange(l)
              : (i.setValue(e), this._onChange(e)),
              this._stop());
          } else n && this._onChange(l);
        }
        set(e) {
          return (
            Ns.batchedUpdates(() => {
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
          if (Lo(this)) {
            const { to: e, config: t } = this.animation;
            Ns.batchedUpdates(() => {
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
            pr.und(e)
              ? ((n = this.queue || []), (this.queue = []))
              : (n = [pr.obj(e) ? e : { ...t, to: e }]),
            Promise.all(n.map((e) => this._update(e))).then((e) => No(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            fi(this._state, e && this._lastCallId),
            Ns.batchedUpdates(() => this._stop(t, e)),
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
          ((n = pr.obj(n) ? n[t] : n),
            (null == n || li(n)) && (n = void 0),
            (s = pr.obj(s) ? s[t] : s),
            null == s && (s = void 0));
          const r = { to: n, from: s };
          return (
            Fo(this) ||
              (e.reverse && ([n, s] = [s, n]),
              (s = Kr(s)),
              pr.und(s) ? Wa(this) || this._set(n) : this._set(s)),
            r
          );
        }
        _update({ ...e }, t) {
          const { key: n, defaultProps: s } = this;
          (e.default &&
            Object.assign(
              s,
              xo(e, (e, t) => (/^on/.test(t) ? vo(e, n) : e)),
            ),
            yi(this, e, "onProps"),
            wi(this, "onProps", e, this));
          const r = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const a = this._state;
          return pi(++this._lastCallId, {
            key: n,
            props: e,
            defaultProps: s,
            state: a,
            actions: {
              pause: () => {
                Uo(this) ||
                  (qo(this, !0),
                  hr(a.pauseQueue),
                  wi(this, "onPause", Io(this, hi(this, this.animation.to)), this));
              },
              resume: () => {
                Uo(this) &&
                  (qo(this, !1),
                  Lo(this) && this._resume(),
                  hr(a.resumeQueue),
                  wi(this, "onResume", Io(this, hi(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, r),
            },
          }).then((n) => {
            if (e.loop && n.finished && (!t || !n.noop)) {
              const t = gi(e);
              if (t) return this._update(t, !0);
            }
            return n;
          });
        }
        _merge(e, t, n) {
          if (t.cancel) return (this.stop(!0), n(Mo(this)));
          const s = !pr.und(e.to),
            r = !pr.und(e.from);
          if (s || r) {
            if (!(t.callId > this._lastToId)) return n(Mo(this));
            this._lastToId = t.callId;
          }
          const { key: a, defaultProps: o, animation: i } = this,
            { to: l, from: c } = i;
          let { to: u = l, from: d = c } = e;
          (!r || s || (t.default && !pr.und(u)) || (u = d), t.reverse && ([u, d] = [d, u]));
          const p = !Ea(d, c);
          (p && (i.from = d), (d = Kr(d)));
          const m = !Ea(u, l);
          m && this._focus(u);
          const f = li(t.to),
            { config: h } = i,
            { decay: g, velocity: _ } = h;
          ((s || r) && (h.velocity = 0),
            t.config &&
              !f &&
              (function (e, t, n) {
                (n && (di((n = { ...n }), t), (t = { ...n, ...t })), di(e, t), Object.assign(e, t));
                for (const o in To) null == e[o] && (e[o] = To[o]);
                let { frequency: s, damping: r } = e;
                const { mass: a } = e;
                pr.und(s) ||
                  (s < 0.01 && (s = 0.01),
                  r < 0 && (r = 0),
                  (e.tension = Math.pow((2 * Math.PI) / s, 2) * a),
                  (e.friction = (4 * Math.PI * r * a) / s));
              })(h, ri(t.config, a), t.config !== o.config ? ri(o.config, a) : void 0));
          let b = Wa(this);
          if (!b || pr.und(u)) return n(Io(this, !0));
          const v = pr.und(t.reset) ? r && !t.default : !pr.und(d) && bo(t.reset, a),
            y = v ? d : this.get(),
            w = oi(u),
            x = pr.num(w) || pr.arr(w) || Ua(w),
            E = !f && (!x || bo(o.immediate || t.immediate, a));
          if (m) {
            const e = uo(u);
            if (e !== b.constructor) {
              if (!E)
                throw Error(
                  `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              b = this._set(w);
            }
          }
          const R = b.constructor;
          let T = Zr(u),
            C = !1;
          if (!T) {
            const e = v || (!Fo(this) && p);
            ((m || e) && ((C = Ea(oi(y), w)), (T = !C)),
              ((Ea(i.immediate, E) || E) && Ea(h.decay, g) && Ea(h.velocity, _)) || (T = !0));
          }
          if (
            (C && Lo(this) && (i.changed && !v ? (T = !0) : T || this._stop(l)),
            !f &&
              ((T || Zr(l)) &&
                ((i.values = b.getPayload()), (i.toValues = Zr(u) ? null : R == Ja ? [1] : fr(w))),
              i.immediate != E && ((i.immediate = E), E || v || this._set(l)),
              T))
          ) {
            const { onRest: e } = i;
            mr(Go, (e) => yi(this, t, e));
            const s = Io(this, hi(this, l));
            (hr(this._pendingCalls, s),
              this._pendingCalls.add(n),
              i.changed &&
                Ns.batchedUpdates(() => {
                  ((i.changed = !v), e?.(s, this), v ? ri(o.onRest, s) : i.onStart?.(s, this));
                }));
          }
          (v && this._set(y),
            f
              ? n(mi(t.to, t, this._state, this))
              : T
                ? this._start()
                : Lo(this) && !m
                  ? this._pendingCalls.add(n)
                  : n(ko(y)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (Jr(this) && this._detach(), (t.to = e), Jr(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (Zr(t) && (Fa(t, this), Oo(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          Zr(e) && La(e, this);
        }
        _set(e, t = !0) {
          const n = Kr(e);
          if (!pr.und(n)) {
            const e = Wa(this);
            if (!e || !Ea(n, e.getValue())) {
              const s = uo(n);
              (e && e.constructor == s ? e.setValue(n) : Ya(this, s.create(n)),
                e &&
                  Ns.batchedUpdates(() => {
                    this._onChange(n, t);
                  }));
            }
          }
          return Wa(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), wi(this, "onStart", Io(this, hi(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), ri(this.animation.onChange, e, this)),
            ri(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (Wa(this).reset(Kr(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            Lo(this) || (zo(this, !0), Uo(this) || this._resume()));
        }
        _resume() {
          ur.skipAnimation ? this.finish() : Pr.start(this);
        }
        _stop(e, t) {
          if (Lo(this)) {
            zo(this, !1);
            const n = this.animation;
            (mr(n.values, (e) => {
              e.done = !0;
            }),
              n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
              $a(this, { type: "idle", parent: this }));
            const s = t ? Mo(this.get()) : Io(this.get(), hi(this, e ?? n.to));
            (hr(this._pendingCalls, s),
              n.changed && ((n.changed = !1), wi(this, "onRest", s, this)));
          }
        }
      }),
      (Go = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (Qo = ["onStart", "onChange", "onRest"]),
      (Ho = 1),
      (Wo = class {
        constructor(e, t) {
          ((this.id = Ho++),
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
            pr.und(n) || this.springs[t].set(n);
          }
        }
        update(e) {
          return (e && this.queue.push(_i(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = fr(e).map(_i)) : (this.queue = []),
            this._flush ? this._flush(this, t) : (Si(this, t), xi(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const n = this.springs;
            mr(fr(t), (t) => n[t].stop(!!e));
          } else (fi(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (pr.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            mr(fr(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (pr.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            mr(fr(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          Ra(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: n } = this._events,
            s = this._active.size > 0,
            r = this._changed.size > 0;
          ((s && !this._started) || (r && !this._started)) &&
            ((this._started = !0),
            Ta(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const a = !s && this._started,
            o = r || (a && n.size) ? this.get() : null;
          (r &&
            t.size &&
            Ta(t, ([e, t]) => {
              ((t.value = o), e(t, this, this._item));
            }),
            a &&
              ((this._started = !1),
              Ta(n, ([e, t]) => {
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
          Ns.onFrame(this._onFrame);
        }
      }),
      (e = Yo =
        ({ children: e, ...t }) => {
          const n = (0, fo.useContext)(Xo),
            s = t.pause || !!n.pause,
            r = t.immediate || !!n.immediate;
          t = (function (e, t) {
            const [n] = (0, or.useState)(() => ({ inputs: t, result: e() })),
              s = (0, or.useRef)(),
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
              (0, or.useEffect)(() => {
                ((s.current = a), r == n && (n.inputs = n.result = void 0));
              }, [a]),
              a.result
            );
          })(() => ({ pause: s, immediate: r }), [s, r]);
          const { Provider: a } = Xo; /* @__PURE__ */
          return mo.createElement(a, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, mo.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (Xo = e),
      (Yo.Provider = Xo.Provider),
      (Yo.Consumer = Xo.Consumer),
      (Zo = () => {
        const e = [],
          t = function (t) {
            ga(
              `${ma}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const s = [];
            return (
              mr(e, (e, r) => {
                if (pr.und(t)) s.push(e.start());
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
            return (mr(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (mr(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            mr(e, (e, n) => {
              const s = pr.fun(t) ? t(n, e) : t;
              s && e.set(s);
            });
          }),
          (t.start = function (t) {
            const n = [];
            return (
              mr(e, (e, s) => {
                if (pr.und(t)) n.push(e.start());
                else {
                  const r = this._getProps(t, e, s);
                  r && n.push(e.start(r));
                }
              }),
              n
            );
          }),
          (t.stop = function () {
            return (mr(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (mr(e, (e, n) => e.update(this._getProps(t, e, n))), this);
          }));
        const n = function (e, t, n) {
          return pr.fun(e) ? e(n, t) : e;
        };
        return ((t._getProps = n), t);
      }),
      (Ko = () => Zo()),
      (Jo = () => (0, ho.useState)(Ko)[0]),
      (ei = 1),
      (ti = class extends Bo {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = Lr(...t)));
          const n = this._get(),
            s = uo(n);
          Ya(this, s.create(n));
        }
        advance(e) {
          const t = this._get();
          (Ea(t, this.get()) || (Wa(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && Mi(this._active) && Ai(this));
        }
        _get() {
          const e = pr.arr(this.source) ? this.source.map(Kr) : fr(Kr(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !Mi(this._active) &&
            ((this.idle = !1),
            mr(Xa(this), (e) => {
              e.done = !1;
            }),
            ur.skipAnimation
              ? (Ns.batchedUpdates(() => this.advance()), Ai(this))
              : Pr.start(this));
        }
        _attach() {
          let e = 1;
          (mr(fr(this.source), (t) => {
            (Zr(t) && Fa(t, this),
              Oo(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (mr(fr(this.source), (e) => {
            Zr(e) && La(e, this);
          }),
            this._active.clear(),
            Ai(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = fr(this.source).reduce(
                  (e, t) => Math.max(e, (Oo(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      ur.assign({ createStringInterpolator: pa, to: (e, t) => new ti(e, t) }),
      Pr.advance);
  }),
  Xi = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function Zi(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || Oi.test(e) || (Bi.hasOwnProperty(e) && Bi[e])
      ? ("" + t).trim()
      : t + "px";
}
function Ki(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: s, style: r, children: a, scrollTop: o, scrollLeft: i, viewBox: l, ...c } = t,
    u = Object.values(c),
    d = Object.keys(c).map((t) =>
      n || e.hasAttribute(t)
        ? t
        : ji[t] || (ji[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== a && (e.textContent = a);
  for (const p in r)
    if (r.hasOwnProperty(p)) {
      const t = Zi(p, r[p]);
      Oi.test(p) ? e.style.setProperty(p, t) : (e.style[p] = t);
    }
  (d.forEach((t, n) => {
    e.setAttribute(t, u[n]);
  }),
    void 0 !== s && (e.className = s),
    void 0 !== o && (e.scrollTop = o),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var Ji,
  el,
  tl = l(() => {
    (Yi(),
      (Di = Xi()),
      lo(),
      ni(),
      Yi(),
      (Oi = /^--/),
      (ji = {}),
      (Bi = {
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
      ($i = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (Fi = ["Webkit", "Ms", "Moz", "O"]),
      (Bi = Object.keys(Bi).reduce((e, t) => (Fi.forEach((n) => (e[$i(n, t)] = e[t])), e), Bi)),
      (Li = /^(matrix|translate|scale|rotate|skew)/),
      (Ui = /^(translate)/),
      (zi = /^(rotate|skew)/),
      (qi = (e, t) => (pr.num(e) && 0 !== e ? e + t : e)),
      (Vi = (e, t) =>
        pr.arr(e) ? e.every((e) => Vi(e, t)) : pr.num(e) ? e === t : parseFloat(e) === t),
      (Gi = class extends to {
        constructor({ x: e, y: t, z: n, ...s }) {
          const r = [],
            a = [];
          ((e || t || n) &&
            (r.push([e || 0, t || 0, n || 0]),
            a.push((e) => [`translate3d(${e.map((e) => qi(e, "px")).join(",")})`, Vi(e, 0)])),
            Ra(s, (e, t) => {
              if ("transform" === t) (r.push([e || ""]), a.push((e) => [e, "" === e]));
              else if (Li.test(t)) {
                if ((delete s[t], pr.und(e))) return;
                const n = Ui.test(t) ? "px" : zi.test(t) ? "deg" : "";
                (r.push(fr(e)),
                  a.push(
                    "rotate3d" === t
                      ? ([e, t, s, r]) => [`rotate3d(${e},${t},${s},${qi(r, n)})`, Vi(r, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => qi(e, n)).join(",")})`,
                          Vi(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            r.length && (s.transform = new Qi(r, a)),
            super(s));
        }
      }),
      (Qi = class extends ea {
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
            mr(this.inputs, (n, s) => {
              const r = Kr(n[0]),
                [a, o] = this.transforms[s](pr.arr(r) ? r : n.map(Kr));
              ((e += " " + a), (t = t && o));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && mr(this.inputs, (e) => mr(e, (e) => Zr(e) && Fa(e, this)));
        }
        observerRemoved(e) {
          0 == e && mr(this.inputs, (e) => mr(e, (e) => Zr(e) && La(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), $a(this, e));
        }
      }),
      (Hi = [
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
      ur.assign({
        batchedUpdates: Di.unstable_batchedUpdates,
        createStringInterpolator: pa,
        colors: Nr,
      }),
      (Wi = oo(Hi, {
        applyAnimatedValues: Ki,
        createAnimatedStyle: (e) => new Gi(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
      }).animated));
  }),
  nl = l(() => {
    (tl(), /* @__PURE__ */ u(ps(), 1), Kn());
  }),
  sl = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  rl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  }),
  al = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  ol = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  });
function il() {
  const e = (0, Ji.useRef)(el);
  return (
    Cs(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, Ji.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = el), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = el));
        },
        get isRunning() {
          return e.current !== el;
        },
      }),
      [],
    )
  );
}
var ll,
  cl,
  ul,
  dl,
  pl = l(() => {
    ((Ji = /* @__PURE__ */ u(ps(), 1)), Ls(), (el = 0));
  }),
  ml = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  fl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Ls());
  }),
  hl = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  gl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  }),
  _l = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  bl = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  vl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  }),
  yl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  }),
  wl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), ys());
  }),
  xl = l(() => {
    (Kn(), al());
  }),
  El = l(() => {
    (On(), /* @__PURE__ */ u(ps(), 1), Kn());
  }),
  Rl = l(() => {
    (tl(), /* @__PURE__ */ u(ps(), 1));
  });
function Tl({
  resId: e = ul,
  contentId: t,
  decoratorId: n,
  disabled: s,
  args: r,
  showDelay: a = 400,
}) {
  const o = (0, ll.useRef)({ status: dl.idle, resId: e, timeoutId: 0 }),
    [i, l] = (0, ll.useMemo)(() => {
      let i = null;
      function l() {
        s ||
          ("display" === o.current.status &&
            (Qe.tooltip.hide(e, t, n), (o.current.status = dl.idle)),
          (o.current.status = dl.await),
          window.clearTimeout(o.current.timeoutId),
          (o.current.timeoutId = window.setTimeout(c, a)));
      }
      function c() {
        ((o.current.status = dl.display), Qe.tooltip.open(e, t, n, r), i && cl.set(i, d));
      }
      function u() {
        if (
          (window.clearTimeout(o.current.timeoutId),
          o.current.status === dl.display && Qe.tooltip.hide(e, t, n),
          (o.current.status = dl.idle),
          i)
        ) {
          cl.delete(i);
          let e = i.parentElement;
          for (; e && !cl.has(e);) e = e.parentElement;
          (e && cl.get(e).show(), (i = null));
        }
      }
      const d = {
        hide: u,
        show: c,
        rerun: function () {
          o.current.status !== dl.idle && (s ? d.hide() : l());
        },
      };
      return [
        d,
        {
          onMouseEnter: (e) => {
            ((i = e?.currentTarget), l());
          },
          onMouseLeave: s ? Dt : u,
          onClick: s ? Dt : u,
        },
      ];
    }, [r, t, n, s, e, a]);
  return (
    (0, ll.useEffect)(() => {
      i.rerun();
    }, [i]),
    Cs(bs(i.hide)),
    l
  );
}
function Cl({ alert: e, body: n, header: s, note: r, hasHtmlContent: a, disabled: o }) {
  const i = t.resolve("views");
  return Tl({
    disabled: o,
    contentId: i.read((e) =>
      a
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, ll.useMemo)(() => ({ body: n, header: s, note: r, alert: e }), [e, n, s, r]),
  });
}
var Pl = l(() => {
    (On(),
      (ll = /* @__PURE__ */ u(ps(), 1)),
      Kn(),
      ys(),
      Ls(),
      (cl = /* @__PURE__ */ new WeakMap()),
      (ul = 0),
      (dl = { await: "await", idle: "idle", display: "display" }));
  }),
  Sl = l(() => {
    On();
  });
function Nl(e) {
  return () => {
    Be.sound(e);
  };
}
var kl,
  Il,
  Ml,
  Al,
  Dl = l(() => {
    (Kn(), Ol());
  }),
  Ol = l(() => {
    (Dl(),
      (kl = {
        click: Nl("play"),
        "hot-key": Nl("play"),
        "mouse-enter": Nl("highlight"),
        increaseAmount: Nl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: Nl("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: Nl("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: Nl("gui_hangar_progressbar_pointer_drag"),
        close: Nl("cancelcloseno"),
        "show-context-menu": Nl("tabb"),
        progressSimple: Nl("gui_hangar_progressbar_simple"),
        increaseDelta: Nl("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: Nl("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: Nl("gui_hangar_progressbar_delta_max"),
        pointerGrab: Nl("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: Nl("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function jl({ severity: e, overrides: t, silent: n = !1, children: s }) {
  const r = (0, Il.useMemo)(() => ({ ...kl, ...t }), [t]),
    a = (0, Il.useMemo)(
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
  return (0, Ml.jsx)(Al.Provider, { value: a, children: s });
}
function Bl() {
  const e = (0, Il.useContext)(Al);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var $l,
  Fl,
  Ll,
  Ul,
  zl,
  ql,
  Vl,
  Gl,
  Ql = l(() => {
    (_(),
      (Il = /* @__PURE__ */ u(ps())),
      Kn(),
      Ol(),
      (Ml = Gs()),
      (Al = (0, Il.createContext)(null)));
  }),
  Hl = l(() => {
    (Ql(), Dl(), Ol());
  }),
  Wl = l(() => {
    (On(), /* @__PURE__ */ u(ps(), 1), Hl(), Kn());
  }),
  Yl = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  Xl = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  Zl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn());
  }),
  Kl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), gs());
  }),
  Jl = l(() => {
    /* @__PURE__ */ (u(ps(), 1), Kn(), ys(), ol());
  }),
  ec = l(() => {
    Ts();
  }),
  tc = l(() => {
    /* @__PURE__ */ u(ps(), 1);
  }),
  nc = l(() => {
    (ms(),
      fs(),
      hs(),
      gs(),
      _s(),
      xs(),
      Es(),
      Rs(),
      ys(),
      Ts(),
      Us(),
      zs(),
      qs(),
      Ws(),
      Ys(),
      Xs(),
      Ls(),
      nl(),
      sl(),
      rl(),
      al(),
      ws(),
      ol(),
      pl(),
      ml(),
      fl(),
      hl(),
      gl(),
      _l(),
      bl(),
      vl(),
      yl(),
      wl(),
      xl(),
      El(),
      Rl(),
      Pl(),
      Sl(),
      Wl(),
      Yl(),
      Xl(),
      Zl(),
      Kl(),
      Jl(),
      ec(),
      tc());
  }),
  sc = l(() => {
    (($l = on()),
      Kn(),
      (Fl = { deep: !1, equals: jt }),
      (Ll = { cloneItem: !0 }),
      (Ul = { shallow: !1 }),
      (zl = class {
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
        constructor(e, t = Ll) {
          this.options = t;
          const n = {},
            s = e.keys();
          for (let r = 0; r < s.length; r++) {
            const t = s[r];
            n[t] = $l.observable.box(this.takeItem(e, t), Fl);
          }
          ((this._keys = $l.observable.set(new Set(s))), (this._data = $l.observable.box(n, Fl)));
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
              : null !== a && ((n[r] = $l.observable.box(a, Fl)), this._keys.add(r), this.set(n));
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
          return this.options.cloneItem ? Rt(n, Ul) : n;
        }
        set = (0, $l.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, $l.untracked)(() => this._data.get());
        }
      }));
  });
function rc(e) {
  return (t, n) => {
    const s = _t(t, n);
    return s
      ? (function (e, t) {
          const n = e.split(".");
          let s = t;
          for (const r of n) s = s?.[r];
          return s;
        })(s, e)
      : e;
  };
}
var ac,
  oc,
  ic,
  lc,
  cc,
  uc = l(() => {
    ((ql = /* @__PURE__ */ u(ps(), 1)),
      Kn(),
      Gs(),
      (Vl = (0, ql.createContext)({ mode: "real" })),
      (Gl = () => (0, ql.useContext)(Vl)));
  });
function dc(e, t, n) {
  const s = [];
  e.events.subscribersNotified.on(
    (0, ac.action)(() => {
      for (const e of s) e();
      s.splice(0, s.length);
    }),
  );
  const r = (r, a, o = lc) => {
      const i = ac.observable.box(r(n(a)), o);
      return ("real" === t && e.subscribe((e) => s.push(() => i.set(r(e))), a), i);
    },
    a = (r, a) => {
      const o = new zl(n(r), a);
      return ("real" === t && e.subscribe((e, t) => s.push(() => o.update(e, t)), r), o);
    },
    o = (r, a) => {
      const o = ac.observable.box(n(r) ?? a, lc);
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
        const n = r.reduce((e, t) => ((e[t] = ac.observable.box(o[t], {})), e), {});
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
          i = n.reduce((e, [t, n]) => ((e[n] = ac.observable.box(o[t], {})), e), {});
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
var pc,
  mc,
  fc,
  hc,
  gc,
  _c,
  bc,
  vc,
  yc,
  wc,
  xc,
  Ec = l(() => {
    ((ac = on()),
      (oc = /* @__PURE__ */ u(ps(), 1)),
      Kn(),
      nc(),
      sc(),
      uc(),
      (ic = Gs()),
      uc(),
      (lc = { equals: jt, deep: !1 }),
      (cc =
        (e = "DataLayerProvider") =>
        (t, n, s) => {
          const r = (0, oc.createContext)(null);
          function a(a) {
            const { mode: o, options: i, children: l, mocks: c } = a,
              u = Gl(),
              d = o ?? u.mode,
              p = c ?? u.mocks,
              m = (0, oc.useRef)([]),
              f = s?.useRequires?.(),
              h = bs((r, o, i) => {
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
                  c = (e) => ("mocks" === r ? i?.getter(e, o) : l.readByPath(e)),
                  u = (e) => m.current.push(e),
                  d = "initial" in a && { initial: s?.initial?.(a.initial) },
                  p = t({
                    ...d,
                    mode: r,
                    readByPath: c,
                    requires: f,
                    externalModel: l,
                    observableModel: dc(l, r, c),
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
              g = (0, oc.useRef)(!1),
              [_, b] = (0, oc.useState)(d);
            (0, oc.useEffect)(() => {
              b(d);
            }, [d]);
            const [v, y] = (0, oc.useState)(() => h(_, i, p));
            return (
              (0, oc.useEffect)(() => {
                g.current ? y(h(_, i, p)) : (g.current = !0);
              }, [h, p, _, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, oc.useEffect)(
                () => () => {
                  (v.externalModel.dispose(), m.current.forEach((e) => e()));
                },
                [v],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, ic.jsx)(r.Provider, { value: v, children: l })
            );
          }
          return (
            (a.displayName = e),
            [
              a,
              function () {
                const e = (0, oc.useContext)(r);
                if (!e) throw new Error(`hook useModel must be used within a ${a.displayName}.`);
                return e;
              },
              { Context: r },
            ]
          );
        }));
  }),
  Rc = l(() => {
    (tl(), /* @__PURE__ */ u(ps(), 1), Gs());
  }),
  Tc = l(() => {
    Rc();
  }),
  Cc = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  Pc = l(() => {
    ((pc = on()),
      (mc = Cc()),
      Kn(),
      (fc = {
        model: (e, t) => (0, mc.computedFn)(e, { equals: jt, ...t }),
        primitive: mc.computedFn,
        shallow: (e, t) => (0, mc.computedFn)(e, { equals: pc.comparer.shallow, ...t }),
        structural: (e, t) => (0, mc.computedFn)(e, { equals: pc.comparer.structural, ...t }),
      }));
  }),
  Sc = l(() => {
    ((hc = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (gc = (e) => (t) => {
        e.forEach((e) => hc(e, t));
      }));
  }),
  Nc = l(() => {
    ((_c = /* @__PURE__ */ u(ps(), 1)),
      Kn(),
      Sc(),
      (bc = Gs()),
      (0, _c.forwardRef)(function (e, t) {
        const n = (0, _c.useRef)(null);
        return (
          (0, _c.useEffect)(() => {
            const e = n.current;
            if (null !== e)
              return Le.onHitTest((t) => {
                const n = e.getBoundingClientRect();
                return n.left <= t.x && t.x <= n.right && n.top <= t.y && t.y <= n.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, bc.jsx)("div", { ...e, ref: gc([t, n]) })
        );
      }));
  }),
  kc = l(() => {
    ((vc = /* @__PURE__ */ u(ps(), 1)),
      (yc = Gs()),
      (wc = class {
        items = [];
        add(e) {
          return (this.items.push([e, {}]), this);
        }
        addWithProps(e, t) {
          return (this.items.push([e, t]), this);
        }
        render(e) {
          /* @__PURE__ */ /* @__PURE__ */
          return (0, yc.jsx)(yc.Fragment, {
            children: this.items.reduceRight(
              (e, [t, n], s) =>
                /* @__PURE__ */ /* @__PURE__ */ (0, vc.createElement)(t, { ...n, key: s }, e),
              e,
            ),
          });
        }
      }));
  }),
  Ic = l(() => {
    (Ec(), nc(), Tc(), Pc(), Nc(), Hs(), Sc(), kc());
  });
function Mc(e, t) {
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
          ? s[s.length - 1].node.children.push({ type: xc.Text, value: r })
          : n.push({ type: xc.Text, value: r }),
        (r = "")),
        (a = !0),
        (l += t.start.length - 1));
    else if (c === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
      ((a = !1), (l += t.end.length - 1));
      const e = o.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          r = { type: xc.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
        (s.length > 0 ? s[s.length - 1].node.children.push(r) : n.push(r),
          s.push({ node: r, startIndex: n.length }));
      } else if ("/" === e) s.length > 0 && s.pop();
      else {
        const t = { type: xc.Var, instanceId: ++i, name: e };
        s.length > 0 ? s[s.length - 1].node.children.push(t) : n.push(t);
      }
      o = "";
    } else a ? (o += c) : (r += c);
  }
  return (
    r &&
      (s.length
        ? s[s.length - 1].node.children.push({ type: xc.Text, value: r })
        : n.push({ type: xc.Text, value: r })),
    n
  );
}
var Ac,
  Dc,
  Oc,
  jc,
  Bc,
  $c,
  Fc,
  Lc,
  Uc = l(() => {
    xc = { Text: 1, Tag: 2, Var: 3 };
  }),
  zc = l(() => {
    Ac = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
    };
  });
function qc() {
  return ++Bc;
}
function Vc(e) {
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
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, Oc.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function Gc(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const s = e[n],
            r = e[n + 1];
          if ("string" != typeof r || !$c.test(r)) {
            t.push(Gc(s));
            continue;
          }
          const a = Vc(r.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Oc.jsxs)(
              Dc.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Oc.jsxs)("span", {
                    className: Ac.nowrap,
                    children: [Gc(s), r[0]],
                  }),
                  a,
                ],
              },
              qc(),
            ),
          ),
            (n += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Oc.jsx)(Dc.Fragment, { children: Vc(e) }, qc())
      : e;
}
function Qc(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Oc.jsx)(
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
    qc(),
  );
}
function Hc(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Oc.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    qc(),
  );
}
function Wc(e, t) {
  const n = qc();
  return jc.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Oc.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        n,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, Oc.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        n,
      );
}
function Yc(e, t, n, s) {
  const r = n.map((t) => {
      if ("string" != typeof t) return t;
      const n = t.trim();
      if (n.startsWith("(") && n.endsWith(")")) {
        const [t, ...r] = n.slice(1, -1).split(" ");
        return t ? Yc(e, t, r, s) : e;
      }
      return n.startsWith("'") && n.endsWith("'") ? n.slice(1, -1) : n;
    }),
    a = s[t];
  return a ? a(e, ...r) : (console.error(`Function ${t} is not registered`), e);
}
function Xc(e, t, n) {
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
    return s ? Yc(e, s, r, n) : e;
  }, t);
}
function Zc(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function Kc(e, t) {
  for (let n = 0; n < e.length; n++)
    if ("$" === e[n]) {
      let s = n + 1;
      for (; s < e.length && !Zc(e[s]);) s++;
      const r = e.slice(n + 1, s),
        a = t[r];
      if (a) return Kc(e.replace(`$${r}`, String(a)), t);
    }
  return e;
}
function Jc(e, t) {
  const n = [];
  for (let s = 0; s < e.length; s++) n[s] = Kc(e[s], t);
  return n;
}
function eu(e, t, n = {}, s = !0) {
  s && (Bc = 0);
  const r = [];
  function a(e) {
    if (Lc.includes(typeof e)) {
      const t = r.at(-1);
      if ("string" == typeof t) return void (r[r.length - 1] = t + e);
    }
    r.push(e);
  }
  for (const o of e)
    if (o.type === xc.Text) a(o.value);
    else if (o.type === xc.Var)
      null === n[o.name] || Lc.includes(typeof n[o.name])
        ? a(n[o.name] ?? `{{${o.name}}}`)
        : r.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Oc.jsx)(
              Dc.Fragment,
              { children: n[o.name] },
              `var-${o.name}-${o.instanceId}`,
            ),
          );
    else if (o.type === xc.Tag) {
      const e = eu(o.children, t, n, !1),
        s = Xc(Jc(o.attrs, n), e, t);
      r.push(s);
    }
  return r;
}
var tu = l(() => {
  (On(),
    (Dc = /* @__PURE__ */ u(ps(), 1)),
    Kn(),
    Uc(),
    zc(),
    (Oc = Gs()),
    (jc = new Set(Ac.COLORS?.split(", ") ?? [])),
    (Bc = 0),
    ($c =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (Fc = {
      class: Hc,
      colorLegacy: Wc,
      bold: (e) => ["fontWeight", "bold"],
      split: Gc,
      style: Qc,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (Lc = ["number", "string", "undefined"]));
});
function nu(e) {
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
function su(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function ru(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function au(e) {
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
  })(e, ru, nu, su);
}
var ou,
  iu,
  lu,
  cu,
  uu = l(() => {
    Kn();
  });
function du({ path: e, ...n }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, iu.jsx)(cu, { text: t.resolve("strings").readOrEmpty(e), ...n });
}
var pu,
  mu = l(() => {
    (On(),
      (ou = /* @__PURE__ */ u(ps(), 1)),
      Kn(),
      Uc(),
      tu(),
      uu(),
      zc(),
      (iu = Gs()),
      (lu = { start: "{{", end: "}}" }),
      (cu = (0, ou.memo)(function (e) {
        const {
            brackets: t = lu,
            text: n,
            params: s,
            upgradeLegacy: r,
            fullSize: a,
            inline: o,
            formatters: i,
            split: l,
            ...c
          } = e,
          u = (0, ou.useMemo)(
            () => (e.upgradeLegacy ? au(e.text) : e.text),
            [e.text, e.upgradeLegacy],
          ),
          d = (0, ou.useMemo)(
            () => (e.formatters ? { ...Fc, ...e.formatters } : Fc),
            [e.formatters],
          ),
          p = (0, ou.useMemo)(() => Mc(l ? `{{@ split}}${u}{{/}}` : u, t), [t, u, l]),
          m = (0, ou.useMemo)(() => eu(p, d, e.params), [p, d, e.params]),
          f = se(Ac.base, a && Ac.base__fullSize, c.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, iu.jsx)("p", {
              ...c,
              className: f,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: m,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, iu.jsx)("span", {
              ...c,
              className: f,
              children: m,
            });
      })));
  }),
  fu = l(() => {});
function hu(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, pu.jsx)(pu.Fragment, { children: e.children });
}
var gu,
  _u = l(() => {
    (fu(), (pu = Gs()));
  }),
  bu = l(() => {
    _u();
  });
function vu(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, gu.jsx)(hu, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, gu.jsx)(jl, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var yu,
  wu,
  xu,
  Eu,
  Ru = l(() => {
    (Hl(), bu(), (gu = Gs()));
  }),
  Tu = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  });
function Cu(e) {
  const n = e;
  return (0, yu.forwardRef)(function (e, s) {
    const r = e,
      a = (0, wu.useAdaptive)(r, r.adaptive),
      { path: o, ...i } = a,
      l = a.images ?? t.resolve("images"),
      c = { ...i, ref: s };
    {
      const e = o ? l.readOr(o, Eu, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, xu.jsx)(n, { ...c, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, xu.jsx)(n, { ...c, unknown: !0 });
    }
  });
}
var Pu,
  Su,
  Nu,
  ku,
  Iu,
  Mu,
  Au,
  Du,
  Ou,
  ju,
  Bu,
  $u,
  Fu,
  Lu = l(() => {
    (On(), (yu = /* @__PURE__ */ u(ps(), 1)), (wu = Tu()), (xu = Gs()), (Eu = () => {}));
  }),
  Uu = l(() => {
    ((Pu = /* @__PURE__ */ u(ps(), 1)),
      Lu(),
      (Su = Gs()),
      (Nu = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, Pu.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: n,
            fit: s,
            position: r,
            width: a,
            src: o,
            height: i,
            unselectable: l,
            unknownStyle: c = Nu,
            ...u
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, Su.jsx)("div", {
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
        return (0, Su.jsx)("div", {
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
      (ku = Cu(
        (0, Pu.forwardRef)(function (e, t) {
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
              unknownStyle: u = Nu,
              ...d
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, Su.jsx)("div", {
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
          return (0, Su.jsx)("div", {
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
      Cu(
        (0, Pu.forwardRef)(function (e, t) {
          const {
            width: n,
            height: s,
            src: r,
            unselectable: a,
            unknown: o,
            unknownStyle: i = Nu,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, Su.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, Su.jsx)("img", {
                ...l,
                ref: t,
                src: r,
                width: n,
                height: s,
              });
        }),
      ));
  }),
  zu = l(() => {
    Iu = { base: "TruncateText_dcb41d92" };
  }),
  qu = l(() => {
    ((Mu = /* @__PURE__ */ u(ps(), 1)),
      Kn(),
      Sc(),
      nc(),
      zu(),
      (Au = Gs()),
      (Du = (0, Mu.forwardRef)(function (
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
        const l = Cl({ header: t?.header, body: t?.body || e }),
          c = (0, Mu.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, Au.jsx)("div", {
          ...o,
          ref: gc([i, c]),
          className: se(Iu.base, n),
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
  Vu = l(() => {
    qu();
  }),
  Gu = l(() => {
    (ae(),
      (Ou = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (ju = se),
      (Bu = (e, t) => (n) => {
        var s;
        if (null == (null == t ? void 0 : t.variants))
          return ju(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
        const { variants: r, defaultVariants: a } = t,
          o = Object.keys(r).map((e) => {
            const t = null == n ? void 0 : n[e],
              s = null == a ? void 0 : a[e];
            if (null === t) return null;
            const o = Ou(t) || Ou(s);
            return r[e][o];
          }),
          i =
            n &&
            Object.entries(n).reduce((e, t) => {
              let [n, s] = t;
              return (void 0 === s || (e[n] = s), e);
            }, {});
        return ju(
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
function Qu(e, t, n) {
  const s = "object" == typeof t && "cva" in t ? t.cva?.variants : n?.variants,
    r = s ? Object.keys(s) : [];
  if ("object" == typeof t) {
    const n = t,
      s = Bu(n.className, n.cva),
      a = n.element,
      o = (0, $u.forwardRef)(function (e, t) {
        return (0, $u.createElement)(a, {
          ...("function" == typeof a ? e : Hu(r, e)),
          ref: t,
          className: s(e),
        });
      });
    return ((o.displayName = e), n.cva && (o.cva = n.cva), o);
  }
  const a = Bu(t, n),
    o = (0, $u.forwardRef)(function (t, n) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, Fu.jsx)("div", { "data-name": e, ...Hu(r, t), ref: n, className: a(t) });
    });
  return ((o.displayName = e), n && (o.cva = n), o);
}
function Hu(e, t) {
  if (0 === e.length) return t;
  const n = { ...t };
  for (const s of e) delete n[s];
  return n;
}
var Wu,
  Yu,
  Xu,
  Zu,
  Ku,
  Ju,
  ed,
  td,
  nd,
  sd,
  rd,
  ad,
  od,
  id,
  ld,
  cd,
  ud,
  dd,
  pd,
  md,
  fd,
  hd,
  gd,
  _d,
  bd,
  vd,
  yd,
  wd,
  xd,
  Ed,
  Rd,
  Td,
  Cd,
  Pd,
  Sd,
  Nd,
  kd,
  Id = l(() => {
    (Gu(), ($u = /* @__PURE__ */ u(ps(), 1)), (Fu = Gs()));
  }),
  Md = l(() => {
    ((Wu = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (Yu = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  Ad = l(() => {
    Xu = { base: "HeadlessButton_df8536fc" };
  }),
  Dd = l(() => {
    ((Zu = /* @__PURE__ */ u(ps())),
      Id(),
      Hl(),
      Ad(),
      (Ku = Gs()),
      (Ju = Qu("Button", { element: "button", className: Xu.base })),
      (ed = (0, Zu.forwardRef)(function (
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
        const l = Bl(); /* @__PURE__ */ /* @__PURE__ */
        return (0, Ku.jsx)(Ju, {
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
  Od = l(() => {
    td = {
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
  jd = l(() => {
    ((nd = /* @__PURE__ */ u(ps())),
      Kn(),
      Md(),
      Dd(),
      Od(),
      (sd = Gs()),
      (rd = (0, nd.forwardRef)(function (
        {
          children: e,
          size: t = Yu.large,
          theme: n = Wu.primary,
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
        return (0, sd.jsxs)(ed, {
          ...l,
          ref: c,
          silent: r,
          disabled: s,
          className: se(
            td.base,
            td[`base__size-${t}`],
            td[`base__theme-${n}`],
            s ? td.base__disabled : td.base__enabled,
            i,
            o?.base,
          ),
          onClick: function (e) {
            s || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, sd.jsx)("div", { className: se(td.background, o?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, sd.jsx)("div", { className: se(td.border, o?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, sd.jsx)("div", { className: se(td.overlay, o?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, sd.jsx)("div", {
              className: se(td.content, a && td.content__fontAligned, o?.content),
              children: e,
            }),
          ],
        });
      })),
      (rd.themes = Wu),
      (rd.sizes = Yu));
  }),
  Bd = l(() => {
    jd();
  }),
  $d = l(() => {
    ad = { base: "Action_6c7b0c76", icon: "Action_icon_7d5aed3b" };
  }),
  Fd = l(() => {
    ((od = /* @__PURE__ */ u(ps())),
      Ic(),
      Uu(),
      Bd(),
      Kn(),
      $d(),
      (id = Gs()),
      (ld = (0, od.forwardRef)(function (
        { className: e, theme: t = rd.themes.secondary, tooltipParams: n, ...s },
        r,
      ) {
        const a = Cl({
          alert: n?.alert,
          header: n?.header,
          body: n?.body,
          note: n?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, id.jsx)(rd, {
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
          className: se(ad.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, id.jsx)(ku, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: ad.icon,
          }),
        });
      })));
  }),
  Ld = l(() => {
    cd = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
    };
  }),
  Ud = l(() => {
    ((ud = /* @__PURE__ */ u(ps())),
      Id(),
      Kn(),
      Ld(),
      (dd = Gs()),
      (pd = Qu("CardHeader", cd.base)),
      (md = (0, ud.forwardRef)(function ({ classNames: e, className: t, ...n }, s) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, dd.jsxs)(pd, {
          ...n,
          className: se(e?.base, t),
          ref: s,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, dd.jsx)("div", { className: se(cd.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, dd.jsx)("div", { className: se(cd.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, dd.jsx)("div", { className: se(cd.border, e?.border) }),
            n.children,
          ],
        });
      })));
  }),
  zd = l(() => {
    fd = { base: "Title_e5ecf295" };
  }),
  qd = l(() => {
    ((hd = /* @__PURE__ */ u(ps())),
      Id(),
      zd(),
      (gd = Gs()),
      (_d = Qu("CardTitle", fd.base)),
      (bd = (0, hd.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, gd.jsx)(_d, { ...e, ref: t, children: e.children });
      })));
  }),
  Vd = l(() => {
    vd = { base: "Card_3f55e450", content: "Card_content_f7ddaa4a" };
  }),
  Gd = l(() => {
    ((yd = /* @__PURE__ */ u(ps())),
      Id(),
      Fd(),
      Ud(),
      qd(),
      Vd(),
      (wd = Gs()),
      (xd = Qu("Card", vd.base)),
      (Ed = Qu("CardContent", vd.content)),
      ((Rd = (0, yd.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, wd.jsx)(xd, { ...e, ref: t, children: e.children });
      })).Header = md),
      (Rd.Content = Ed),
      (Rd.Action = ld),
      (Rd.Title = bd));
  }),
  Qd = l(() => {
    Td = { base: "AnimatedValue_d9f4b2f0", animatedValue: "AnimatedValue_animatedValue_4c490d83" };
  });
function Hd(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Wd({ value: e, transition: t, children: n, className: s, classNames: r }) {
  const a = (0, Cd.useMemo)(Jn, []),
    o = ki(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: kd,
        config: { easing: Sd, duration: Nd },
        onStart: () => {
          const { enterElements: e, leftElements: t } = Hd(a);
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
        config: { easing: Sd, duration: Nd },
        onStart: () => {
          let e = 0;
          const { enterElements: t, leftElements: n } = Hd(a);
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
    className: se(Td.base, s),
    children: o((t, s) => {
      const o =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, Pd.jsx)(Wi.div, {
        className: se(
          Td.animatedValue,
          `js-animated-value-${a}-${e === s ? "enter" : "leave"}`,
          r?.animatedValue,
        ),
        style: { ...t, position: o ? "absolute" : "relative" },
        children: n(s),
      });
    }),
  });
}
var Yd,
  Xd,
  Zd,
  Kd,
  Jd = l(() => {
    (tl(),
      (Cd = /* @__PURE__ */ u(ps())),
      Kn(),
      ts(),
      Qd(),
      (Pd = Gs()),
      (Sd = re.cubicBezier(0.33, 0, 0.25, 1)),
      (Nd = 330),
      (kd = 330));
  }),
  ep = l(() => {
    Yd = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
    };
  });
function tp({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function np({ current: e, total: t, withLabel: n, withoutLimit: s, className: r, classNames: a }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Zd.jsx)(du, {
    path: tp({ withLabel: n, withoutLimit: s }),
    className: se(Yd.base, r),
    params: {
      completed: Kd.formatNumber("integral", e),
      total: Kd.formatNumber("integral", t),
      totalClass: se(Yd.total, a?.total),
      labelClass: n && se(Yd.label, a?.label),
    },
  });
}
function sp({
  current: e,
  total: t,
  withLabel: n,
  className: s,
  classNames: r,
  transitionCurrent: a,
  transitionTotal: o,
}) {
  const i = Bl(),
    l = (0, Xd.useRef)({ transitionCurrent: a, transitionTotal: o });
  return (
    (0, Xd.useEffect)(() => {
      l.current = { transitionCurrent: a, transitionTotal: o };
    }, [a, o]),
    /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)(du, {
      path: "battle_results.progression.completedPointsFrom." + (n ? "withLabel" : "withoutLabel"),
      className: se(Yd.base, s),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)(Wd, {
          className: r?.currentTransitionWrapper,
          value: Kd.formatNumber("integral", e),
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
        total: /* @__PURE__ */ /* @__PURE__ */ (0, Zd.jsx)(Wd, {
          className: r?.totalTransitionWrapper,
          value: Kd.formatNumber("integral", t),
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
        totalClass: se(Yd.total, r?.total),
        labelClass: n && se(Yd.label, r?.label),
        dividerClass: Yd.divider,
      },
    })
  );
}
var rp,
  ap,
  op = l(() => {
    (On(),
      (Xd = /* @__PURE__ */ u(ps())),
      mu(),
      Hl(),
      Kn(),
      Jd(),
      ep(),
      (Zd = Gs()),
      (Kd = t.resolve("intl")));
  }),
  ip = l(() => {
    rp = {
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
function lp({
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
  return (0, ap.jsxs)(Rd, {
    className: se(rp.card, n && rp.card__disabled, l),
    ...u,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, ap.jsxs)(Rd.Header, {
        onClick: r,
        className: se(rp.cardHeader, c?.header?.base),
        classNames: {
          ...c?.header,
          background: se(rp.cardHeaderBackground, c?.header?.background),
          border: se(rp.cardHeaderBorder, c?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsxs)("div", {
            className: se(rp.head, c?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsxs)("div", {
                className: rp.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)(ku, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)(Rd.Title, {
                    className: se(rp.title, c?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)(Du, { text: e }),
                  }),
                ],
              }),
              void 0 !== a &&
                /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)(Rd.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), a(e));
                  },
                  className: se(rp.action, c?.action),
                  tooltipParams: s,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)("div", {
            className: se(rp.tail, c?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)(np, { ...i }),
          }),
        ],
      }),
      void 0 !== o &&
        /* @__PURE__ */ /* @__PURE__ */ (0, ap.jsx)(Rd.Content, {
          className: se(rp.content, c?.content),
          children: o,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, ap.jsx)("div", { className: rp.divider }),
    ],
  });
}
var cp,
  up = l(() => {
    (Uu(), Vu(), Kn(), Gd(), op(), ip(), (ap = Gs()));
  });
function dp(e) {
  return (
    !(null != e && !["string", "number", "boolean"].includes(typeof e)) ||
    (!(0, cp.isValidElement)(e) && !!Array.isArray(e) && e.every(dp))
  );
}
var pp,
  mp,
  fp,
  hp,
  gp = l(() => {
    cp = /* @__PURE__ */ u(ps(), 1);
  }),
  _p = l(() => {
    pp = { base: "MultilineOverflow_ec9f8e47", content: "MultilineOverflow_content_b539970d" };
  });
function bp(e) {
  return e instanceof HTMLElement
    ? e.cloneNode(!0)
    : e.nodeType === Node.TEXT_NODE
      ? document.createTextNode(e.nodeValue ?? "")
      : void 0;
}
var vp,
  yp,
  wp,
  xp,
  Ep,
  Rp = l(() => {
    (On(),
      (mp = /* @__PURE__ */ u(ps(), 1)),
      Kn(),
      Sc(),
      nc(),
      mu(),
      gp(),
      _p(),
      (fp = Gs()),
      (hp = (0, mp.forwardRef)(function (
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
        const v = (0, mp.useRef)(null),
          y = (0, mp.useRef)(null),
          [w, x] = (0, mp.useState)(!1);
        (0, mp.useEffect)(() => {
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
              (s.className = se(pp.content, t.children[0].className)),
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
                const r = bp(n);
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
              .add(Lt(window, "resize", r))
              .add(a.disconnect.bind(a))
              .add(s.remove.bind(s)).dispose
          );
        }, [b, e]);
        const E = (function (e) {
            return !e || Object.values(e).every(dp);
          })(s),
          R = (function (e, n, s) {
            return Tl({
              ...s,
              disabled: "string" != typeof e || s?.disabled,
              contentId: t.resolve("aliases").read((e) => e.common.tooltip.Param("resId")),
              args: (0, ll.useMemo)(
                () => ({ type: e, params: JSON.stringify(n), resId: n.resId }),
                [n, e],
              ),
            });
          })(
            "format_text",
            (0, mp.useMemo)(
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
          ((0, mp.useEffect)(() => {
            u || w || T.onMouseLeave();
          }, [w, T, d, u, E]),
          0 === e.length)
        )
          return null; /* @__PURE__ */ /* @__PURE__ */
        return (0, fp.jsxs)("div", {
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
          ref: gc([b, v]),
          className: se(pp.base, p, m?.base),
          style: { ...f, ...h },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, fp.jsx)(cu, {
              text: e,
              brackets: n,
              params: s,
              upgradeLegacy: a,
              split: o,
              formatters: r,
              className: m?.text,
              style: { ...g, visibility: w ? "hidden" : void 0 },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, fp.jsx)("div", {
              ref: y,
              style: { visibility: "hidden", position: "absolute" },
              children: "...",
            }),
          ],
        });
      })));
  });
function Tp({
  baseValue: e,
  newValue: t,
  animationType: n = yp.simple,
  deltaVisible: s = !1,
  preViewDeltaVisible: r = !1,
  animationConfig: a,
}) {
  return {
    from: { width: e },
    to: { width: t },
    config: a ?? {
      duration: (n === yp.simple && s) || (!s && r) ? 0 : 600,
      easing: Wr.easeInOutCubic,
    },
  };
}
var Cp,
  Pp,
  Sp = l(() => {
    (tl(),
      (vp = { duration: 600, easing: Wr.easeInOutCubic }),
      (yp = { simple: "simple", grow: "grow", growFreeze: "growFreeze" }),
      (wp = { medium: "medium", large: "large" }),
      (xp = { disabled: "disabled", doneInactive: "doneInactive", doneStatic: "doneStatic" }),
      (Ep = { growing: "growing", shrinking: "shrinking", done: "done" }));
  });
function Np() {
  const e = (0, Cp.useContext)(Pp);
  if (!e) throw new Error("ProgressBar must be used within a ProgressBar");
  return e;
}
var kp,
  Ip = l(() => {
    ((Cp = /* @__PURE__ */ u(ps())), (Pp = (0, Cp.createContext)(void 0)));
  });
function Mp(e) {
  const { activeComponents: t } = Np();
  (0, kp.useEffect)(
    () => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    [t, e],
  );
}
var Ap,
  Dp,
  Op,
  jp,
  Bp = l(() => {
    ((kp = /* @__PURE__ */ u(ps())), Ip());
  }),
  $p = l(() => {
    Ap = {
      base: "BackgroundPattern_8df99ec8",
      backgroundPattern: "BackgroundPattern_backgroundPattern_d9136c40",
      backgroundPattern__medium: "BackgroundPattern_backgroundPattern__medium_84d64a88",
      backgroundPattern__large: "BackgroundPattern_backgroundPattern__large_3e5537fc",
    };
  });
var Fp = l(() => {
  ((Dp = /* @__PURE__ */ u(ps())),
    Uu(),
    Kn(),
    Sp(),
    Ip(),
    Bp(),
    $p(),
    (Op = Gs()),
    (jp = (0, Dp.memo)(function ({ className: e, backgroundPattern: t }) {
      const n = Np();
      return (
        Mp("backgroundPattern"),
        /* @__PURE__ */ /* @__PURE__ */ (0, Op.jsx)("div", {
          className: Ap.base,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Op.jsx)(ku, {
            className: se(
              e,
              Ap.backgroundPattern,
              0 === n.percentage
                ? Ap.backgroundPattern__noProgress
                : Ap[`backgroundPattern__${n.size}`],
            ),
            repeat: "repeat",
            position: "left top",
            path:
              t ??
              ((s = n.size),
              (r = n.status),
              r === xp.disabled
                ? `ui.progressbar.bg_pattern_base_disabled_${s}`
                : `ui.progressbar.bg_pattern_base_${s}`),
          }),
        })
      );
      var s, r;
    })));
});
function Lp(e, t) {
  const n = Np(),
    s = Bl();
  return bs((r) => {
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
var Up,
  zp = l(() => {
    (Ic(), Hl(), Ip());
  });
function qp(e = 0) {
  const t = Np(),
    n = t.soundTarget ?? Up,
    s = Bl(),
    r = Lp(e, n),
    a = bs(() => {
      t.status !== xp.doneInactive && t.progressCompleted
        ? s.play("increaseDeltaMax", { target: n })
        : s.play("progressSimple", { target: n });
    });
  return bs(({ step: e } = {}) => {
    if (!t.silent)
      return t.activeComponents.has("delta") ? r(e) : t.activeComponents.has("fill") ? a() : void 0;
  });
}
var Vp,
  Gp,
  Qp,
  Hp,
  Wp,
  Yp,
  Xp,
  Zp,
  Kp,
  Jp,
  em,
  tm,
  nm,
  sm,
  rm,
  am,
  om,
  im,
  lm,
  cm = l(() => {
    (Ic(), Hl(), Sp(), zp(), Ip(), (Up = "progress-bar"));
  }),
  um = l(() => {
    Vp = {
      delta: "Delta_eb295acb",
      delta__increase: "Delta_delta__increase_e6e76b0b",
      outside: "Delta_outside_b28c01e5",
      outside__increase: "Delta_outside__increase_91391b24",
      inside: "Delta_inside_b1b3a5c5",
      inside__increase: "Delta_inside__increase_fcd871c4",
    };
  }),
  dm = l(() => {
    (tl(),
      (Gp = /* @__PURE__ */ u(ps())),
      Ic(),
      Kn(),
      Sp(),
      Ip(),
      Bp(),
      cm(),
      um(),
      (Qp = Gs()),
      (Hp = (0, Gp.memo)(function ({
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
        const c = (0, Gp.useRef)(null),
          u = Np(),
          [d, p] = Ni(() => ({ width: 0 })),
          [m, f] = Ni(() => ({ width: 0 })),
          [h, g] = Ni(() => ({ left: 0, width: 0 })),
          [_, ...b] = a,
          [v, y] = (0, Gp.useState)(b),
          [w, x] = (0, Gp.useState)(_ ?? "done"),
          E = (u.value - e) / u.maxValue,
          R = qp(E);
        (Mp("delta"),
          (0, Gp.useEffect)(() => {
            if (0 === E) return;
            const [e, ...t] = a;
            (x(e ?? "done"), y(t));
          }, [p, f, a, E]));
        const T = bs(o ?? Dt);
        (0, Gp.useEffect)(() => T(w), [w, T]);
        const C = bs(() => {
          const [e, ...t] = v;
          void 0 !== e ? (x(e), y(t)) : x("done");
        });
        return (
          (0, Gp.useEffect)(() => {
            const e = c.current;
            if (!e || 0 === E)
              return (f.set({ width: 0 }), p.set({ width: 0 }), x("done"), void y([]));
            const s = 100 * Math.max(0, u.percentage - Math.max(0, E)),
              r = 100 * Math.abs(E);
            return (
              e.classList.toggle(Vp.delta__increase, E > 0),
              "growing" === w
                ? (g.set({ left: s, width: r }),
                  f.set({ width: 100 }),
                  void p.start({
                    from: { width: 0 },
                    to: { width: 100 },
                    config: t ?? vp,
                    onRest: C,
                    onStart: () => R({ step: w }),
                  }))
                : "shrinking" === w
                  ? (g.set({ left: s, width: r }),
                    p.set({ width: 100 }),
                    void f.start({
                      from: { width: 100 },
                      to: { width: 0 },
                      config: n ?? vp,
                      onRest: C,
                      onStart: () => R({ step: w }),
                    }))
                  : void 0
            );
          }, [g, u.percentage, E, t, p, C, f, R, n, w]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsxs)(Wi.div, {
            ...l,
            ref: gc([i ?? null, c]),
            className: se(r, Vp.delta),
            style: { left: h.left.to((e) => `${e}%`), width: h.width.to((e) => `${e}%`) },
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsxs)(Wi.div, {
                ...l,
                style: { width: m.width.to((e) => `${e}%`) },
                className: se(s?.outside, Vp.outside, E > 0 && Vp.outside__increase),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)(Wi.div, {
                    style: { width: d.width.to((e) => `${e}%`) },
                    className: se(s?.inside, Vp.inside, E > 0 && Vp.inside__increase),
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
  pm = l(() => {
    Wp = {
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
  mm = l(() => {
    (tl(),
      (Yp = /* @__PURE__ */ u(ps())),
      Ic(),
      Uu(),
      Kn(),
      Sp(),
      Ip(),
      pm(),
      (Xp = Gs()),
      (Zp = Wi(ku)),
      (Kp = (0, Yp.memo)(function ({ animationConfig: e, classNames: t }) {
        const n = Np(),
          { activeComponents: s } = Np(),
          r = 100 * n.percentage,
          a = 100 * (n.previous?.percentage ?? 0),
          o = void 0 === n.previous ? r : a,
          i = n.status === xp.doneStatic,
          l = il(),
          [c, u] = Ni(() => ({ width: o }));
        return (
          (0, Yp.useEffect)(() => {
            l.run(() =>
              u.start(
                Tp({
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
          /* @__PURE__ */ /* @__PURE__ */ (0, Xp.jsxs)(Xp.Fragment, {
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Xp.jsx)(Zp, {
                path: `ui.progressbar.bg_pattern_base_done_${n.size}`,
                className: se(
                  t?.done,
                  Wp.done,
                  !n.progressCompleted && Wp.done__hidden,
                  n.progressCompleted && (i ? Wp.done__doneStatic : Wp.done__visible),
                ),
                repeat: "repeat",
                position: "left top",
                style: { width: c.width.to((e) => `${e}%`) },
              }),
              !i &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Xp.jsx)(Zp, {
                  path: `ui.progressbar.bg_pattern_base_done_complete_${n.size}`,
                  className: se(
                    t?.doneComplete,
                    Wp.complete,
                    n.progressCompleted && Wp.complete__visible,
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
  fm = l(() => {
    (tl(),
      (Jp = /* @__PURE__ */ u(ps())),
      Ic(),
      Uu(),
      Kn(),
      Sp(),
      Ip(),
      pm(),
      (em = Gs()),
      (tm = Wi(ku)),
      (nm = (0, Jp.memo)(function ({ filledPattern: e, animationConfig: t, className: n }) {
        const s = Np(),
          { activeComponents: r } = Np(),
          a = il(),
          o = 100 * s.percentage,
          i = 100 * (s.previous?.percentage ?? 0),
          l = void 0 === s.previous ? o : i,
          [c, u] = Ni(() => ({ width: l }));
        return (
          (0, Jp.useEffect)(() => {
            a.run(() =>
              u.start(
                Tp({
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
          /* @__PURE__ */ /* @__PURE__ */ (0, em.jsx)(tm, {
            path: e || `ui.progressbar.bg_pattern_base_filled_${s.size}`,
            className: se(
              n,
              Wp.filled,
              s.status && Wp[`filled__${s.status}`],
              s.progressCompleted && Wp.filled__hidden,
            ),
            repeat: "repeat",
            position: "left top",
            style: { width: c.width.to((e) => `${e}%`) },
          })
        );
      })));
  }),
  hm = l(() => {
    (tl(),
      (sm = /* @__PURE__ */ u(ps())),
      Ic(),
      Kn(),
      Sp(),
      Ip(),
      Bp(),
      cm(),
      mm(),
      fm(),
      pm(),
      (rm = Gs()),
      (am = (0, sm.memo)(function ({
        filledPattern: e,
        classNames: t,
        className: n,
        animationConfig: s,
        ...r
      }) {
        const a = Np(),
          o = qp(),
          i = il(),
          { activeComponents: l } = Np(),
          c = 100 * a.percentage,
          u = 100 * (a.previous?.percentage ?? 0),
          d = void 0 === a.previous ? c : u;
        (Mp("fill"),
          (0, sm.useEffect)(() => {
            "growFreeze" === a.animationType &&
              a.progressCompleted &&
              !a.activeComponents.has("delta") &&
              o();
          }, [a.activeComponents, a.animationType, a.progressCompleted, o]));
        const [p, m] = Ni(() => ({ width: d }));
        return (
          (0, sm.useEffect)(() => {
            i.run(() =>
              m.start({
                ...Tp({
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
          /* @__PURE__ */ /* @__PURE__ */ (0, rm.jsxs)("div", {
            className: se(Wp.base, n),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, rm.jsx)(Wi.div, {
                className: t?.fill,
                style: { width: p.width.to((e) => `${e}%`) },
              }),
              r.children ??
                /* @__PURE__ */ /* @__PURE__ */ (0, rm.jsxs)(rm.Fragment, {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, rm.jsx)(nm, {
                      filledPattern: e,
                      className: t?.filledPattern,
                      animationConfig: s,
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, rm.jsx)(Kp, {
                      classNames: t,
                      animationConfig: s,
                    }),
                  ],
                }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, rm.jsx)(Wi.div, {
                className: se(
                  t?.edge,
                  Wp.edge,
                  0 === a.percentage && Wp.edge__noProgress,
                  !l.has("previewDelta") && !a.progressCompleted && Wp.edge__visible,
                  a.status && Wp[`edge__${a.status}`],
                ),
                style: { left: p.width.to((e) => `${e}%`) },
              }),
            ],
          })
        );
      })),
      (am.Filled = nm),
      (am.Done = Kp));
  }),
  gm = l(() => {
    om = { above: "above", below: "below" };
  }),
  _m = l(() => {
    im = {
      base: "Indicators_f2e99d31",
      step: "Indicators_step_a78300f3",
      step__above: "Indicators_step__above_a95c746e",
      indicator: "Indicators_indicator_8484a8c7",
      label: "Indicators_label_f8c7ff1e",
    };
  });
function bm({ position: e, value: t, children: n, className: s, classNames: r }) {
  const a = Np(); /* @__PURE__ */ /* @__PURE__ */
  return (0, lm.jsxs)("div", {
    className: se(im.step, im[`step__${e}`], s),
    style: { left: (t / a.maxValue) * 100 + "%" },
    children: [
      e === om.below &&
        /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)("div", {
          className: se(im.indicator, r?.indicator),
        }),
      void 0 !== n &&
        /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)("div", {
          className: se(im.label, r?.label),
          children: n,
        }),
      e === om.above &&
        /* @__PURE__ */ /* @__PURE__ */ (0, lm.jsx)("div", {
          className: se(im.indicator, r?.indicator),
        }),
    ],
  });
}
var vm,
  ym,
  wm,
  xm,
  Em,
  Rm = l(() => {
    (Kn(), Ip(), gm(), _m(), (lm = Gs()));
  }),
  Tm = l(() => {
    (Id(),
      Kn(),
      Ip(),
      Bp(),
      gm(),
      Rm(),
      _m(),
      (vm = Gs()),
      (ym = Qu("Indicators", im.base)),
      (wm = function (e) {
        const t = Np();
        return (
          Mp("stepIndicators"),
          /* @__PURE__ */ /* @__PURE__ */ (0, vm.jsx)(ym, {
            children: yn(e.count, (n) => {
              const s = (n / (e.count - 1)) * 100,
                r = t.value >= s && 0 !== t.value; /* @__PURE__ */ /* @__PURE__ */
              return (0, vm.jsx)(
                bm,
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
      (wm.Step = bm),
      (wm.positions = om));
  }),
  Cm = l(() => {
    xm = {
      base: "PreviewDelta_86b01c3e",
      negative: "PreviewDelta_negative_1c375892",
      positive: "PreviewDelta_positive_be83fc48",
      negative__visible: "PreviewDelta_negative__visible_19dda1c5",
      positive__visible: "PreviewDelta_positive__visible_19dda1c5",
    };
  });
function Pm({ value: e, classNames: t, ref: n, ...s }) {
  const r = Np();
  Mp("previewDelta");
  const a = e - r.value,
    o = a < 0 ? "negative" : a > 0 ? "positive" : "neutral";
  if ("neutral" === o) return null;
  const i = Math.abs(a) / r.maxValue,
    l = a < 0 ? i : 0,
    c = 100 * (r.percentage - l),
    u = 100 * i; /* @__PURE__ */ /* @__PURE__ */
  return (0, Em.jsxs)("div", {
    ...s,
    "data-name": "PreviewDelta",
    ref: n,
    className: se(xm.base, s.className),
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, Em.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...s.style },
        className: se(t?.negative, xm.negative, "negative" === o && xm.negative__visible),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, Em.jsx)("div", {
        style: { left: `${c}%`, width: `${u}%`, ...s.style },
        className: se(t?.positive, xm.positive, "positive" === o && xm.positive__visible),
      }),
    ],
  });
}
var Sm,
  Nm,
  km = l(() => {
    (Kn(), Ip(), Bp(), Cm(), (Em = Gs()));
  });
function Im(e) {
  const [t, n] = (0, Sm.useState)(Math.min(e.value, e.maxValue)),
    [s, r] = (0, Sm.useState)(e.maxValue),
    a = ls(t),
    o = ls(s),
    i = (0, Sm.useRef)(/* @__PURE__ */ new Set()),
    l = bs((t) => n(Math.min(t, e.maxValue))),
    c = bs((e) => i.current.has(e));
  ((0, Sm.useLayoutEffect)(() => {
    l(e.value);
  }, [e.value, l]),
    (0, Sm.useLayoutEffect)(() => {
      r(e.maxValue);
    }, [e.maxValue]));
  const u = bs((t) => e.onValueChange?.(t));
  (0, Sm.useEffect)(() => {
    u(t);
  }, [u, t]);
  const d = bs((t) => e.onMaxValueChange?.(t));
  (0, Sm.useEffect)(() => {
    d(s);
  }, [d, s]);
  const p = (0, Sm.useMemo)(() => {
    if (void 0 !== a && void 0 !== o) return { value: a, maxValue: o, percentage: a / o };
  }, [a, o]);
  bn(s > 0, "ProgressBar: maxValue must be greater than 0");
  const m = (0, Sm.useMemo)(() => {
      const n = t / s === 1 && e.status !== xp.doneInactive;
      return e.animationType === yp.growFreeze ? n && e.maxValueAchieved : n;
    }, [s, e.animationType, e.maxValueAchieved, e.status, t]),
    f = (0, Sm.useMemo)(
      () => ({
        value: t,
        maxValue: s,
        setValue: l,
        setMaxValue: r,
        animationType: e.animationType ?? yp.simple,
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
  return (0, Nm.jsx)(Pp.Provider, { value: f, children: e.children });
}
var Mm,
  Am,
  Dm,
  Om,
  jm,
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
  Km,
  Jm,
  ef = l(() => {
    ((Sm = /* @__PURE__ */ u(ps())), Ic(), Kn(), Sp(), Ip(), (Nm = Gs()));
  }),
  tf = l(() => {
    Mm = {
      background: "ProgressBar_background_b4143753",
      base: "ProgressBar_27c2305c",
      base__medium: "ProgressBar_base__medium_97d40af9",
      base__large: "ProgressBar_base__large_56a06125",
      base__disabled: "ProgressBar_base__disabled_c8466b10",
      base__done: "ProgressBar_base__done_dcd0e31a",
      border: "ProgressBar_border_cc9e47f4",
    };
  }),
  nf = l(() => {
    (Id(),
      Kn(),
      Sp(),
      Fp(),
      dm(),
      hm(),
      Tm(),
      km(),
      ef(),
      tf(),
      (Am = Gs()),
      (Dm = Qu("ProgressBar", Mm.base, {
        variants: { size: { medium: Mm.base__medium, large: Mm.base__large } },
      })),
      (Om = function ({
        size: e = wp.medium,
        backgroundPattern: t,
        status: n,
        className: s,
        classNames: r,
        ...a
      }) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, Am.jsx)(Im, {
          size: e,
          status: n,
          ...a,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Am.jsxs)(Dm, {
            size: e,
            className: se(s, a.value === a.maxValue && n !== xp.doneInactive && Mm.base__done),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Am.jsx)("div", {
                className: se(Mm.border, Mm[`border__${e}`], r?.border),
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Am.jsx)("div", { className: se(Mm.background, r?.background) }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Am.jsx)(jp, {
                backgroundPattern: t,
                className: r?.backgroundPattern,
              }),
              a.children,
            ],
          }),
        });
      }),
      (Om.Fill = am),
      (Om.Delta = Hp),
      (Om.PreviewDelta = Pm),
      (Om.NumberIndicators = wm),
      (Om.sizes = wp),
      (Om.statuses = xp),
      (Om.animations = yp));
  }),
  sf = l(() => {
    jm = { wrapper: "ProgressBar_wrapper_a944db13", base: "ProgressBar_3bfd178a" };
  }),
  rf = l(() => {
    (tl(),
      (Bm = /* @__PURE__ */ u(ps())),
      nf(),
      Sp(),
      sf(),
      ($m = Gs()),
      (Fm = [Ep.growing, Ep.shrinking]),
      (Lm = (0, Bm.memo)(function ({ progressBar: e, fill: t, delta: n, wrapperSpringProps: s }) {
        const r = Ni({ from: { opacity: 1 }, ...s }); /* @__PURE__ */ /* @__PURE__ */
        return (0, $m.jsx)(Om, {
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsxs)(Wi.div, {
            className: jm.wrapper,
            style: r,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsx)(Om.Fill, { ...t }),
              void 0 !== n &&
                /* @__PURE__ */ /* @__PURE__ */ (0, $m.jsx)(Om.Delta, {
                  ...n,
                  steps: n?.steps ?? Fm,
                }),
            ],
          }),
        });
      })));
  }),
  af = l(() => {
    Um = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
    };
  }),
  of = l(() => {
    ((zm = /* @__PURE__ */ u(ps())),
      Id(),
      Kn(),
      Jd(),
      af(),
      (qm = Gs()),
      (Vm = Qu("ProgressStatsLabel", Um.label)),
      (Gm = (0, zm.forwardRef)(({ className: e, text: t, transitionProps: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, qm.jsx)("div", {
          ...s,
          className: se(Um.label, e),
          ref: r,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, qm.jsx)(Wd, {
            value: t,
            transition: n,
            children: Ot,
          }),
        }),
      )));
  }),
  lf = l(() => {
    ((Qm = /* @__PURE__ */ u(ps())),
      mu(),
      Hl(),
      Kn(),
      Jd(),
      af(),
      (Hm = Gs()),
      (Wm = (0, Qm.forwardRef)(({ value: e, className: t, total: n, ...s }, r) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsx)("div", {
          ...s,
          ref: r,
          className: se(Um.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsx)(du, {
            path: n ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      (Ym = (0, Qm.forwardRef)(
        ({ value: e, className: t, total: n, transition: s, target: r, ...a }, o) => {
          const i = Bl(),
            l = (0, Qm.useMemo)(
              () => ({
                value: e,
                textPath: n
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, n],
            ),
            c = (0, Qm.useRef)(s);
          return (
            (0, Qm.useEffect)(() => {
              c.current = s;
            }, [s]),
            /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsx)("div", {
              ...a,
              ref: o,
              className: se(Um.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsx)(Wd, {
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
                  /* @__PURE__ */ /* @__PURE__ */ (0, Hm.jsx)(du, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  cf = l(() => {
    (Id(),
      of(),
      lf(),
      ((Xm = Qu("ProgressStats")).Label = Vm),
      (Xm.ReceivedValue = Wm),
      (Xm.AnimatedReceivedValue = Ym),
      (Xm.AnimatedLabel = Gm));
  });
function uf() {
  const e = (0, Zm.useContext)(Km);
  return (bn(void 0 !== e, "useCondition must be used under conditionContext.Provider"), e);
}
function df() {
  const e = (0, Zm.useContext)(Jm);
  return (bn(void 0 !== e, "useMissionCard must be used under missionCardContext.Provider"), e);
}
var pf,
  mf,
  ff,
  hf,
  gf,
  _f,
  bf,
  vf,
  yf = l(() => {
    ((Zm = /* @__PURE__ */ u(ps())),
      Kn(),
      (Km = (0, Zm.createContext)(void 0)),
      (Jm = (0, Zm.createContext)(void 0)));
  }),
  wf = l(() => {
    pf = {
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
function xf({ completed: e, rewardsGlowRef: t, completedMarkRef: n }) {
  const { progression: s } = uf(),
    { animation: r, immediateAnimation: a } = df(),
    o = Jo(),
    i = Jo(),
    [[l, c], u] = (0, mf.useState)(() => {
      if (!s) return [0, 0];
      const e = Math.max(0, s.current - s.earned);
      return [e, e];
    });
  ((0, mf.useEffect)(() => {
    (r || a) &&
      s &&
      (function (e) {
        u(([, t]) => [t, e]);
      })(s.current >= s.total ? s.total : s.current);
  }, [r, a, s]),
    (0, mf.useEffect)(() => {
      e && !s && (r || a) && (n?.start(), t?.start());
    }, [s, e, n, t, r, a]),
    (0, mf.useEffect)(() => {
      a && (o.start(), i.start(), e && (n?.start(), t?.start()));
    }, [a, e, o, i, n, t]));
  const d = (0, mf.useMemo)(() => {
    if (void 0 !== s)
      return {
        progress: {
          value: c,
          silent: a,
          animationType: yp.grow,
          status: xp.doneStatic,
          maxValue: s.total,
          className: pf.progressbar,
          maxValueAchieved: c === s.total,
        },
        delta: a
          ? void 0
          : {
              from: l,
              steps: l === c ? [] : [Ep.growing, Ep.shrinking],
              growAnimationConfig: { duration: hf, easing: _f },
              shrinkAnimationConfig: { duration: hf, easing: _f },
              onState(t) {
                t === Ep.done &&
                  c === s.current &&
                  s.earned > 0 &&
                  (o.start(), i.start(), e && n?.start());
              },
            },
        fill: { animationConfig: { duration: a ? 0 : hf, easing: _f } },
      };
  }, [a, l, c, s, e, o, i, n]);
  return s
    ? (bn.log(
        s.total >= s.current && s.current >= 0,
        `Unexpected progression values: current(${s.current}), total(${s.total})`,
      ),
      /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsxs)("div", {
        className: pf.progression,
        children: [
          void 0 !== d &&
            /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)(Lm, {
              progressBar: d.progress,
              delta: d.delta,
              fill: d.fill,
            }),
          /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsxs)("div", {
            className: pf.numberStats,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)(sp, {
                current: a ? s.current : c,
                total: s.total,
                className: pf.progressionCounter,
                transitionCurrent: { ref: o, immediate: a },
                transitionTotal: { immediate: a },
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)(Xm.AnimatedReceivedValue, {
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
function Ef({ questsAmount: e }) {
  const { title: t, icon: n, completed: s, progression: r, hideTitle: a } = uf(),
    { completed: o } = df();
  if ((!n && !t) || a) return null;
  const i = (function ({ icon: e, conditionCompleted: t, questsAmount: n, questCompleted: s }) {
    if (e && e.default.path) return (n && n > 1) || (s && 1 === n) || t ? e : void 0;
  })({
    icon: n,
    questCompleted: o,
    questsAmount: e,
    conditionCompleted: s,
  }); /* @__PURE__ */ /* @__PURE__ */
  return (0, ff.jsxs)("div", {
    className: pf.title,
    children: [
      void 0 !== i &&
        /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)("div", {
          style: { backgroundImage: `url(${i.default.path})` },
          className: se(pf.titleIcon, i.default.isGold && pf.titleIcon__gold),
        }),
      r ? C.formatNumber("integral", r.total) : t?.trim(),
    ],
  });
}
function Rf({ guiDisabledDescription: e }) {
  const { description: t, conditionType: n } = uf();
  return n && gf.includes(n)
    ? null
    : /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)("div", {
        className: pf.description,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)(hp, {
          text: xe(e ?? t),
          className: pf.multiline,
        }),
      });
}
function Tf({ condition: e, ...t }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, ff.jsx)(Km.Provider, {
    value: e,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)("div", {
      ...t,
      className: se(pf.content, e.completed && pf.content__completed),
    }),
  });
}
function Cf(e) {
  const t = e.completed && e.multiQuest;
  return (
    e.lastCondition && t && e.animation && (e.rewardsGlowRef?.start(), e.completedMarkRef?.start()),
    /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)(vf.Root, {
      condition: e.value,
      children: /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsxs)(vf.Body, {
        children: [
          /* @__PURE__ */
          /* @__PURE__ */ (0, ff.jsx)(vf.Title, { questsAmount: e.questsAmount }),
          /* @__PURE__ */
          /* @__PURE__ */ (0, ff.jsx)(vf.Description, {
            guiDisabledDescription: e.guiDisabledDescription,
          }),
          !t &&
            /* @__PURE__ */ /* @__PURE__ */ (0, ff.jsx)(vf.Progression, {
              rewardsGlowRef: e.rewardsGlowRef,
              completedMarkRef: e.completedMarkRef,
              completed: e.completed,
            }),
        ],
      }),
    })
  );
}
var Pf,
  Sf,
  Nf,
  kf,
  If,
  Mf,
  Af,
  Df,
  Of,
  jf,
  Bf,
  $f,
  Ff,
  Lf,
  Uf,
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
    (F(),
      tl(),
      (mf = /* @__PURE__ */ u(ps())),
      Rp(),
      Id(),
      Sp(),
      Kn(),
      rf(),
      op(),
      cf(),
      yf(),
      wf(),
      (ff = Gs()),
      (hf = 600),
      (gf = ["win", "isAlive"]),
      (_f = re.cubicBezier(0.33, 0, 0.25, 1)),
      (bf = Qu("MissionCardBody", pf.body)),
      (vf = { Condition: Cf, Root: Tf, Description: Rf, Title: Ef, Body: bf, Progression: xf }));
  }),
  nh = l(() => {
    ((Pf = /* @__PURE__ */ (function (e) {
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
      (Sf = /* @__PURE__ */ (function (e) {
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
      (Nf = /* @__PURE__ */ (function (e) {
        return (
          (e.MULTI = "multi"),
          (e.CURRENCY = "currency"),
          (e.PREMIUM_PLUS = "premium_plus"),
          (e.NUMBER = "number"),
          (e.STRING = "string"),
          e
        );
      })({})),
      (kf = /* @__PURE__ */ (function (e) {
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
      (If = /* @__PURE__ */ (function (e) {
        return ((e.BATTLE_BOOSTER = "battleBooster"), e);
      })({})),
      (Mf = /* @__PURE__ */ (function (e) {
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
  sh = /* @__PURE__ */ c((e, t) => {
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
  rh = l(() => {
    (On(),
      nh(),
      (Af = [
        Pf.Items,
        Pf.Equipment,
        Pf.Xp,
        Pf.XpFactor,
        Pf.Blueprints,
        Pf.BlueprintsAny,
        Pf.Goodies,
        Pf.Berths,
        Pf.Slots,
        Pf.Tokens,
        Pf.CrewSkins,
        Pf.CrewBooks,
        Pf.Customizations,
        Pf.CreditsFactor,
        Pf.TankmenXp,
        Pf.TankmenXpFactor,
        Pf.FreeXpFactor,
        Pf.BattleToken,
        Pf.LootBox,
        Pf.PremiumUniversal,
        Pf.NaturalCover,
        Pf.BpCoin,
        Pf.BattlePassSelectToken,
        Pf.BattlaPassFinalAchievement,
        Pf.BattleBadge,
        Pf.BonusX5,
        Pf.CrewBonusX3,
        Pf.EpicSelectToken,
        Pf.Comp7TokenWeeklyReward,
        Pf.DeluxeGift,
        Pf.BattleBoosterGift,
        Pf.OptionalDevice,
        Pf.TmanToken,
        Pf.Pet,
      ]),
      (Df = [Pf.Gold, Pf.Credits, Pf.Crystal, Pf.FreeXp]),
      (Of = [Pf.BattlePassPoints, Pf.EquipCoin]),
      (jf = [Pf.PremiumPlus, Pf.Premium]),
      (Bf = (e) => {
        switch (e) {
          case Sf.S600x450:
            return "c_600x450";
          case Sf.S400x300:
            return "c_400x300";
          case Sf.S296x222:
            return "c_296x222";
          case Sf.S232x174:
            return "c_232x174";
          case Sf.Big:
            return "c_80x80";
          case Sf.Small:
            return "c_48x48";
          default:
            return e;
        }
      }),
      ($f = (e) =>
        Af.includes(e)
          ? Nf.MULTI
          : Df.includes(e)
            ? Nf.CURRENCY
            : Of.includes(e)
              ? Nf.NUMBER
              : jf.includes(e)
                ? Nf.PREMIUM_PLUS
                : Nf.STRING),
      (Ff = ["engravings", "backgrounds"]),
      (Lf = ["engraving", "background"]),
      (Uf = (e, t, n) => {
        const s = Ff[e];
        if (s) {
          const r = R.images.gui.maps.icons.dogtags.$dyn(t).$dyn(s),
            a = r.$dyn(n);
          return !a && Lf[e] ? `${r.$dyn(Lf[e])}` : `${a}`;
        }
        return (
          console.error(
            "Unreachable branch: add dogTagType and icon folder for corresponding icon matching",
          ),
          ""
        );
      }),
      (zf = (e, t = Sf.Small) => {
        const { name: n, type: s, value: r, icon: a, item: o, dogTagType: i } = e,
          l = t === Sf.S24x24 ? Sf.Small : t,
          c = Bf(l);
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
            return Uf(i, l, a);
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
      (qf = (e, t) => ({ args: e, contentId: t })),
      (Vf = [Sf.Small, Sf.Big]),
      (Gf = (e, t) => {
        if (void 0 === t || !Vf.includes(e)) return null;
        switch (t) {
          case kf.BATTLE_BOOSTER:
          case kf.BATTLE_BOOSTER_REPLACE:
            return If.BATTLE_BOOSTER;
        }
      }),
      (Qf = (e) => {
        if (void 0 === e) return null;
        switch (e) {
          case kf.BATTLE_BOOSTER:
            return Mf.BATTLE_BOOSTER;
          case kf.BATTLE_BOOSTER_REPLACE:
            return Mf.BATTLE_BOOSTER_REPLACE;
          case kf.BUILT_IN_EQUIPMENT:
            return Mf.BUILT_IN_EQUIPMENT;
          case kf.EQUIPMENT_PLUS:
            return Mf.EQUIPMENT_PLUS;
          case kf.EQUIPMENT_TROPHY_BASIC:
            return Mf.EQUIPMENT_TROPHY_BASIC;
          case kf.EQUIPMENT_TROPHY_UPGRADED:
            return Mf.EQUIPMENT_TROPHY_UPGRADED;
          case kf.EQUIPMENT_MODERNIZED_UPGRADED_1:
            return Mf.EQUIPMENT_MODERNIZED_UPGRADED_1;
          case kf.EQUIPMENT_MODERNIZED_UPGRADED_2:
            return Mf.EQUIPMENT_MODERNIZED_UPGRADED_2;
          case kf.EQUIPMENT_MODERNIZED_UPGRADED_3:
            return Mf.EQUIPMENT_MODERNIZED_UPGRADED_3;
          case kf.PROGRESSION_STYLE_UPGRADED_1:
            return Mf.PROGRESSION_STYLE_UPGRADED_1;
          case kf.PROGRESSION_STYLE_UPGRADED_2:
            return Mf.PROGRESSION_STYLE_UPGRADED_2;
          case kf.PROGRESSION_STYLE_UPGRADED_3:
            return Mf.PROGRESSION_STYLE_UPGRADED_3;
          case kf.PROGRESSION_STYLE_UPGRADED_4:
            return Mf.PROGRESSION_STYLE_UPGRADED_4;
          case kf.PROGRESSION_STYLE_UPGRADED_5:
            return Mf.PROGRESSION_STYLE_UPGRADED_5;
          case kf.PROGRESSION_STYLE_UPGRADED_6:
            return Mf.PROGRESSION_STYLE_UPGRADED_6;
          case kf.ATTACHMENT_RARE:
            return Mf.ATTACHMENT_RARE;
          case kf.ATTACHMENT_EPIC:
            return Mf.ATTACHMENT_EPIC;
          case kf.ATTACHMENT_LEGENDARY:
            return Mf.ATTACHMENT_LEGENDARY;
        }
      }),
      (Hf = (e, n) => {
        const s = t.resolve("intl");
        if (void 0 === e) return null;
        switch (n) {
          case Nf.MULTI: {
            const t = Number(e);
            return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
          }
          case Nf.CURRENCY:
          case Nf.NUMBER:
            return s.formatNumber(s.numberFormats[0] || "integral", Number(e));
          case Nf.PREMIUM_PLUS: {
            const t = Number(e);
            return isNaN(t) ? e : null;
          }
          default:
            return e;
        }
      }));
  }),
  ah = l(() => {
    Wf = {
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
  oh = l(() => {
    (On(),
      (Yf = /* @__PURE__ */ u(sh(), 1)),
      nc(),
      nh(),
      rh(),
      ah(),
      (Xf = Gs()),
      (Zf = t.resolve("images")),
      (Kf = new Map([
        [Sf.S24x24, Sf.Small],
        [Sf.S48x48, Sf.Small],
      ])),
      (Jf = ({
        name: e,
        image: t,
        isPeriodic: n = !1,
        isFixedBoxSize: s = !0,
        size: r = Sf.Big,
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
        const f = Kf.has(r) ? Kf.get(r) : r,
          h = Gf(r, a),
          g = Qf(a),
          _ = Hf(o, i),
          b = Tl({
            contentId: p?.contentId ?? 0,
            args: p?.args,
            resId: p?.resId,
            decoratorId: p?.decoratorId,
          }),
          v = Cl({ header: m?.header, body: m?.body }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Xf.jsxs)("div", {
          className: (0, Yf.default)(Wf.base, Wf[`base__${r}`], !s && Wf.base__dynamicBox, u),
          style: c,
          ...b,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Xf.jsxs)(Xf.Fragment, {
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, Xf.jsxs)("div", {
                  className: (0, Yf.default)(
                    Wf.image,
                    s ? Wf.image__fixedBox : Wf[`image__${r}`],
                    d?.image,
                  ),
                  children: [
                    h &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Xf.jsx)("div", {
                        className: (0, Yf.default)(Wf.highlight, d?.highlight),
                        style: {
                          backgroundImage: `url(${Zf.readOrEmpty(`quests.bonuses.${f}.${h}_highlight`)})`,
                        },
                      }),
                    t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Xf.jsx)("div", {
                        className: (0, Yf.default)(Wf.icon, d?.rewardIcon),
                        style: { backgroundImage: `url(${t})` },
                      }),
                    g &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, Xf.jsx)("div", {
                        className: (0, Yf.default)(Wf.overlay, d?.overlay),
                        style: {
                          backgroundImage: `url(${Zf.readOrEmpty(`quests.bonuses.${f}.${g}_overlay`)})`,
                        },
                      }),
                  ],
                }),
                _ &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Xf.jsx)("div", {
                    className: (0, Yf.default)(
                      Wf.info,
                      Wf[`info__${e}`],
                      i === Nf.MULTI && Wf.info__multi,
                      d?.info,
                    ),
                    children: _,
                  }),
                l &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, Xf.jsx)("div", {
                    className: Wf.title,
                    children: l,
                  }),
              ],
            }),
            n &&
              /* @__PURE__ */ /* @__PURE__ */ (0, Xf.jsx)("div", {
                className: (0, Yf.default)(Wf.timer, d?.periodicIcon),
                ...v,
              }),
          ],
        });
      }));
  });
var ih,
  lh,
  ch,
  uh,
  dh,
  ph,
  mh,
  fh,
  hh,
  gh = l(() => {
    (On(),
      mu(),
      Uc(),
      tu(),
      (eh = Object.fromEntries(Object.entries(Fc).map(([e]) => [e, (e) => e]))));
  }),
  _h = l(() => {
    ih = {
      base: "RewardsList_b956755b",
      base__vertical: "RewardsList_base__vertical_59db3c9f",
      reward: "RewardsList_reward_fc200613",
      reward__vertical: "RewardsList_reward__vertical_5f09c6e0",
      boxRewardClassName: "RewardsList_boxRewardClassName_882c908d",
    };
  }),
  bh = l(() => {
    (On(),
      (lh = /* @__PURE__ */ u(sh(), 1)),
      (ch = /* @__PURE__ */ u(ps(), 1)),
      gh(),
      uu(),
      nh(),
      oh(),
      _h(),
      (uh = Gs()),
      (dh = { [Sf.S24x24]: Sf.Small, [Sf.S48x48]: Sf.Small }),
      (ph = (0, ch.memo)(function ({
        data: e,
        isFixedBoxSize: n,
        size: s = Sf.Big,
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
              ? `${m.readOrEmpty(`quests.bonuses.${dh[s] ?? s}.default`)}`
              : void 0,
          h =
            c ||
            (function (e, t = {}) {
              const n = Mc(e, lu);
              return String(eu(n, eh, t));
            })(au(p.readOrEmpty("tooltips.quests.awards.additional.bottom")), {
              count: e.length - (a || 0),
            }); /* @__PURE__ */ /* @__PURE__ */
        return (0, uh.jsx)("div", {
          className: (0, lh.default)(ih.base, r && ih.base__vertical, o),
          children:
            void 0 !== f
              ? /* @__PURE__ */ /* @__PURE__ */ (0, uh.jsxs)(uh.Fragment, {
                  children: [
                    e
                      .slice(0, a)
                      .map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, uh.jsx)(
                          "div",
                          {
                            className: (0, lh.default)(ih.reward, r && ih.reward__vertical, i),
                            children: /* @__PURE__ */ /* @__PURE__ */ (0, uh.jsx)(Jf, {
                              size: s,
                              isFixedBoxSize: n,
                              ...e,
                            }),
                          },
                          t,
                        ),
                      ),
                    /* @__PURE__ */ /* @__PURE__ */ (0, uh.jsx)("div", {
                      className: (0, lh.default)(ih.reward, r && ih.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, uh.jsx)(Jf, {
                        name: "more",
                        isFixedBoxSize: n,
                        image: f,
                        size: s,
                        value: h,
                        tooltipArgs: l,
                        className: (0, lh.default)(ih.boxRewardClassName, u),
                        classNames: d,
                      }),
                    }),
                  ],
                })
              : e.map((e, t) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, uh.jsx)(
                    "div",
                    {
                      className: (0, lh.default)(ih.reward, r && ih.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, uh.jsx)(Jf, {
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
  vh = l(() => {
    (oh(), bh());
  });
function yh({
  bonuses: e,
  size: t,
  resId: n,
  boxRewardTooltipArgs: s,
  maxRewardsCount: r,
  questId: a,
  ...o
}) {
  const i = (0, mh.useMemo)(
      () =>
        tn(e, (e) => ({
          size: t,
          name: e.name,
          image: zf(e, t),
          value: e.value,
          valueType: $f(e.name),
          special: "overlayType" in e && hh(e.overlayType) ? e.overlayType : void 0,
          tooltipArgs: {
            ...qf(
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
    c = (0, mh.useMemo)(
      () =>
        s || {
          contentId: R.views.lobby.tooltips.AdditionalRewardsTooltip("resId"),
          args: { showFromIndex: l },
          resId: n,
        },
      [l, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, fh.jsx)(ph, { ...o, data: i, count: l, boxRewardTooltip: c, size: t });
}
var wh,
  xh,
  Eh,
  Rh,
  Th,
  Ch,
  Ph,
  Sh,
  Nh,
  kh = l(() => {
    ((mh = /* @__PURE__ */ u(ps())),
      vh(),
      nh(),
      rh(),
      Kn(),
      (fh = Gs()),
      (hh = (e) =>
        !("string" != typeof e || !Object.values(kf).includes(e)) ||
        (console.warn(`Invalid overlayType value: ${e}`), !1)));
  }),
  Ih = l(() => {
    wh = {
      glowContainer: "AnimatedRewards_glowContainer_82630782",
      base: "AnimatedRewards_c981a355",
      rewardsWrapper: "AnimatedRewards_rewardsWrapper_11b576b3",
      glow: "AnimatedRewards_glow_3a2cd010",
      glowImage: "AnimatedRewards_glowImage_4ecce597",
    };
  }),
  Mh = l(() => {
    (tl(),
      (xh = /* @__PURE__ */ u(ps())),
      Uu(),
      Kn(),
      kh(),
      Ih(),
      (Eh = Gs()),
      (Rh = re.cubicBezier(0.33, 0, 0.67, 1)),
      (Th = re.cubicBezier(0.23, 0, 0.57, 1)),
      (Ch = (0, xh.forwardRef)(function (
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
        const c = Jo(),
          [u] = Ni(() => ({
            ref: e,
            from: { opacity: 0, scale: 0.6 },
            to: async (e) => {
              (await e({ opacity: 1, scale: 0.8, config: { duration: 330, easing: Rh } }),
                c.start(),
                await e({ opacity: 0, scale: 1, config: { duration: 330, easing: Rh } }));
            },
          })),
          [d] = Ni(() => ({
            ref: c,
            immediate: t,
            from: { opacity: 1 },
            to: { opacity: 0.4, config: { duration: 330, easing: Th } },
          }));
        return (
          (0, xh.useEffect)(() => {
            t && (e?.pause(), e?.start({ immediate: !0, to: { opacity: 0, scale: 1 } }), c.start());
          }, [t]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Eh.jsxs)("div", {
            ref: l,
            className: se(wh.base, a),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Eh.jsx)(Wi.div, {
                style: d,
                className: se(wh.rewardsWrapper, o?.rewardsWrapper),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Eh.jsx)(yh, {
                  ...i,
                  maxRewardsCount: n,
                  bonuses: s,
                  boxRewardTooltipArgs: r,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Eh.jsx)("div", {
                className: se(wh.glowContainer, o?.glowContainer),
                children: yn(n ? Math.min(n, s.length) : s.length, (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Eh.jsx)(
                    Wi.div,
                    {
                      style: u,
                      className: wh.glow,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, Eh.jsx)(
                        ku,
                        { path: "post_battle.progression.reward_glow", className: wh.glowImage },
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
function Ah({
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
  const m = (0, Ph.useMemo)(
      () =>
        (function ({ limit: e, rewardsTooltipResId: t, boxRewardTooltipContentId: n, ...s }) {
          return {
            contentId: n ?? Nh.read((e) => e.lobby.tooltips.AdditionalRewardsTooltip("resId")),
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
      size: Sf.Small,
      resId: r,
      boxRewardTooltipArgs: m,
      rewardItemClassMix: p,
    };
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Sh.jsx)(Ch, {
        ...f,
        animationRef: t,
        immediateAnimation: o,
        className: d,
        classNames: { glowContainer: d },
      })
    : /* @__PURE__ */ /* @__PURE__ */ (0, Sh.jsx)(yh, { ...f, classMix: d });
}
var Dh,
  Oh,
  jh,
  Bh,
  $h,
  Fh,
  Lh,
  Uh,
  zh,
  qh = l(() => {
    (On(),
      (Ph = /* @__PURE__ */ u(ps())),
      nh(),
      kh(),
      Mh(),
      (Sh = Gs()),
      (Nh = t.resolve("views")));
  }),
  Vh = l(() => {
    Dh = { base: "CompletedMark_fc4eee08", glow: "CompletedMark_glow_33775180" };
  }),
  Gh = l(() => {
    (tl(),
      (Oh = /* @__PURE__ */ u(ps())),
      (jh = Tu()),
      Uu(),
      Hl(),
      Kn(),
      Vh(),
      (Bh = Gs()),
      ($h = re.cubicBezier(1, 0, 0.95, 1)),
      (Fh = re.cubicBezier(0.45, 0, 0.52, 1)),
      (Lh = (0, Oh.forwardRef)(function (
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
        const m = (0, Oh.useRef)(i),
          f = Bl(),
          h = (0, jh.useAdaptive)(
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
          [g, _] = Ni(() => ({ from: { opacity: 0 } })),
          [b] = Ni(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: $h },
                immediate: m.current?.immediate,
                onStart: () => {
                  !0 !== m.current?.immediate &&
                    f.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: $h },
                immediate: m.current?.immediate,
              },
            ],
            onRest: () => {
              _.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Fh } },
                  { opacity: 0, config: { duration: 160, easing: Fh } },
                ],
                onRest: u,
              });
            },
            ...m,
          }));
        return (
          (0, Oh.useEffect)(() => {
            m.current = i;
          }, [i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Bh.jsxs)("div", {
            className: se(Dh.base, n),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Bh.jsx)(Wi.div, {
                style: g,
                className: se(Dh.glow, c?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Bh.jsx)(ku, {
                  width: o?.width ?? h.glow.width,
                  height: o?.height ?? h.glow.height,
                  path: o?.path ?? h.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Bh.jsx)(Wi.div, {
                ...d,
                style: { ...b, ...l },
                ref: p,
                className: c?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Bh.jsx)(ku, {
                  width: r ?? h.icon.width,
                  height: a ?? h.icon.height,
                  path: s ?? h.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (0, Oh.forwardRef)(function ({ path: e, width: t, height: n, ...s }, r) {
        const a = (0, jh.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Bh.jsx)(ku, {
          ...s,
          ref: r,
          width: t ?? a.size,
          height: n ?? a.size,
          path: e ?? a.path,
        });
      }));
  }),
  Qh = l(() => {
    Uh = /* @__PURE__ */ (function (e) {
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
function Hh({ value: e, questType: t, className: n }) {
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, zh.jsx)("div", {
        className: se(
          pf.iconImage,
          pf.iconImage__regular,
          t === Uh.PREMIUM && pf.iconImage__gold,
          n,
        ),
        style: { backgroundImage: `url(${e})` },
      })
    : null;
}
var Wh,
  Yh,
  Xh,
  Zh,
  Kh,
  Jh = l(() => {
    (Qh(), Kn(), wf(), (zh = Gs()));
  }),
  eg = l(() => {
    /* @__PURE__ */ (u(ps()),
      (Wh = Gs()),
      (Yh = (e) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Wh.jsx)("svg", {
          width: 13,
          height: 7,
          viewBox: "0 0 13 7",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Wh.jsx)("path", {
            d: "M9 7L13 3.49026L9 0V2.98374L0 3V4H9V7Z",
            fill: "#454443",
          }),
        })));
  });
function tg(e) {
  return "none" === e.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Zh.jsx)("div", {
        className: se(pf.separator, pf.separator__none, e.className),
      })
    : "union" === e.type
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Zh.jsx)("div", {
          className: se(pf.separator, pf.separator__union, e.className),
        })
      : "or" === e.type
        ? /* @__PURE__ */ /* @__PURE__ */ (0, Zh.jsxs)("div", {
            className: se(pf.separator, pf.separator__or, e.className),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Zh.jsx)(Yh, {
                width: 16,
                height: 16,
                className: pf.invertedArrow,
              }),
              Kh.readOrEmpty("battle_results.conditions.type.or"),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Zh.jsx)(Yh, { width: 16, height: 16, className: pf.arrow }),
            ],
          })
        : /* @__PURE__ */ /* @__PURE__ */ (0, Zh.jsx)("div", {
            className: se(pf.separator, pf.separator__and, e.className),
            children: Kh.readOrEmpty("battle_results.conditions.type.and"),
          });
}
function ng(e) {
  if (!e.children) return null;
  const t = Xh.Children.toArray(e.children); /* @__PURE__ */ /* @__PURE__ */
  return (0, Zh.jsx)(Zh.Fragment, {
    children: nn(
      t,
      (e) => null != e,
      (t, n) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Zh.jsxs)(
          Xh.Fragment,
          { children: [n > 0 && /* @__PURE__ */ /* @__PURE__ */ (0, Zh.jsx)(tg, { ...e }), t] },
          n,
        ),
    ),
  });
}
var sg,
  rg,
  ag,
  og,
  ig,
  lg,
  cg,
  ug,
  dg = l(() => {
    (On(),
      (Xh = /* @__PURE__ */ u(ps())),
      Kn(),
      eg(),
      wf(),
      (Zh = Gs()),
      (Kh = t.resolve("strings")));
  });
function pg(e) {
  return "item" === e.type ? 1 : e.groups.reduce((e, t) => e + pg(t), 0);
}
function mg(e) {
  if ("item" === e.type) return e.condition?.icon;
  for (const t of e.groups) {
    const e = mg(t);
    if (e) return e;
  }
}
function fg(e) {
  const t = e.value;
  return "item" === t.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)(
        vf.Condition,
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
    : /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)(ng, {
        type: t.separate,
        children: nn(
          t.groups,
          (e) => "items" === e.type || e.index < og,
          (n, s) =>
            /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)(
              fg,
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
var hg,
  gg,
  _g = l(() => {
    (tl(),
      (sg = /* @__PURE__ */ u(ps())),
      (rg = Tu()),
      Kn(),
      qh(),
      Gh(),
      th(),
      yf(),
      Jh(),
      dg(),
      wf(),
      (ag = Gs()),
      (og = 5),
      (ig = { 1: 5, 2: 5, 3: 3 }),
      (cg = {
        default: { path: `${(lg = "R.images.gui.maps.icons.post_battle.general_quest")}_32` },
        medium: { path: lg },
      }),
      (ug = (0, sg.memo)(function (e) {
        const t = Jo(),
          n = Jo(),
          { animation: s, immediateAnimation: r } = df(),
          { icon: a, questsAmount: o } = (0, sg.useMemo)(() => {
            const t = pg(e.value);
            return { icon: t > 1 ? (e.generalIcon ?? cg) : (mg(e.value) ?? cg), questsAmount: t };
          }, [e.generalIcon, e.value]),
          i = (0, rg.useAdaptive)(a.default, a),
          l = ig[o] ?? 0,
          c =
            o > 3
              ? "groups__manyQuests"
              : 3 === o
                ? "groups__threeQuests"
                : "groups__twoQuests"; /* @__PURE__ */ /* @__PURE__ */
        return (0, ag.jsxs)("div", {
          className: se(pf.groups, o > og - 1 && pf.groups__overflow, o > 1 && pf[c]),
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)("div", {
              className: pf.iconContainer,
              children: e.completed
                ? /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)(Lh, {
                    animationRef: t,
                    className: pf.completedMark,
                    classNames: { icon: pf.completedMarkIcon },
                    springProps: { immediate: r, delay: 170 },
                  })
                : /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)(Hh, {
                    value: i.path,
                    questType: e.questType,
                    className: e.iconClassName,
                  }),
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)("div", {
              className: pf.questsWithRewards,
              children: /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsxs)(ng, {
                type: e.separate ?? "none",
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)("div", {
                    className: pf.questsContainer,
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)(fg, {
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
                    /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsxs)(ag.Fragment, {
                      children: [
                        /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)("div", { className: pf.gap }),
                        /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)("div", {
                          className: pf.rewardsContainer,
                          children: /* @__PURE__ */ /* @__PURE__ */ (0, ag.jsx)(Ah, {
                            completed: e.completed,
                            rewardsGlowRef: n,
                            immediateAnimation: r,
                            bonuses: e.bonuses,
                            maxRewardsCount: l,
                            rewardsTooltipResId: e.rewardsTooltipResId,
                            questId: e.questId,
                            className: pf.rewards,
                            rewardItemClassName: pf.reward,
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
function bg({ completed: e, progress: t, animation: n, immediateAnimation: s, target: r, ...a }) {
  const o = Bl(),
    i = (0, hg.useMemo)(
      () => ({ completed: e, animation: n, immediateAnimation: s }),
      [e, n, s],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, gg.jsx)(Jm.Provider, {
    value: i,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, gg.jsx)(lp, {
      ...a,
      onMouseEnter: (e) => {
        (a.onMouseEnter?.(e),
          !0 !== a.disabled &&
            o.play("mouse-enter", { target: r || "mission-progress:mission-card", original: e }));
      },
      progressionCountProps: t,
      className: se(pf.base, e && pf.base__completed, a.className),
      classNames: { content: pf.cardContent, ...a.classNames },
    }),
  });
}
var vg,
  yg,
  wg = l(() => {
    ((hg = /* @__PURE__ */ u(ps())),
      Hl(),
      Kn(),
      up(),
      th(),
      yf(),
      _g(),
      dg(),
      wf(),
      (gg = Gs()),
      yf(),
      (bg.Content = vf),
      (bg.Groups = ug),
      (bg.Separators = ng));
  }),
  xg = /* @__PURE__ */ c((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  });
function Eg({ model: e, indexer: t, resolveIcon: n, commonIcon: s, guiDisabled: r }) {
  if ("items" in e)
    return {
      type: "items",
      separate:
        ((a = e.conditionType),
        "or" === a || "and" === a ? a : (console.warn(`Unexpected conditionType: ${a}`), "none")),
      groups: tn(e.items, (e) =>
        Eg({ model: e, indexer: t, resolveIcon: n, commonIcon: s, guiDisabled: r }),
      ),
    };
  var a;
  const o = {
    type: "item",
    index: t.next(),
    condition: {
      icon: n?.(s ?? e.iconKey),
      title: r ? yg : e.titleData,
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
var Rg,
  Tg,
  Cg,
  Pg,
  Sg,
  Ng,
  kg,
  Ig,
  Mg = l(() => {
    (Kn(),
      (vg = class {
        index = 0;
        next() {
          return this.index++;
        }
      }),
      (yg = ""));
  }),
  Ag = l(() => {
    Mg();
  });
var Dg,
  Og,
  jg,
  Bg,
  $g,
  Fg,
  Lg,
  Ug,
  zg,
  qg,
  Vg = l(() => {
    (On(),
      Ag(),
      Ic(),
      Kn(),
      (Rg = t.resolve("images")),
      (Tg = t.resolve("aliases")),
      (Cg = t.resolve("strings")),
      (Pg = Tg.read((e) => e.battle_results.progression.Challenges("resId"))),
      (Sg = { rootId: Pg }),
      (Ng = {
        default: { path: Rg.readOrEmpty("userMissions.challenges.icons.shields.loseShield_32") },
        large: { path: Rg.readOrEmpty("userMissions.challenges.icons.shields.loseShield_80") },
      }),
      ([kg, Ig] = cc("ChallengesMissionsProgressModelProvider")(
        ({ externalModel: e }) => ({
          quest: fc.structural(() => {
            const t = e.readByPath("challengeQuest");
            if (!t) return null;
            const n = !0 === t.isCompleted,
              s = new vg(),
              r = (() => {
                if (t.postBattleCondition) {
                  const e = t.postBattleCondition;
                  return en(e.items, 0)?.items || [];
                }
              })();
            return {
              questId: t.id,
              challengeName: `${Cg.readOrEmpty("challenges.postbattle.name")}${t.challengeName}`,
              completed: n,
              navigationEnabled: t.navigationEnabled,
              bonuses: t.bonuses,
              rewardsTooltipResId: Pg,
              generalIcon: Ng,
              progress:
                t.totalProgress > 0
                  ? {
                      withLabel: !0,
                      withoutLimit: !1,
                      current: t.currentProgress,
                      total: t.totalProgress,
                    }
                  : void 0,
              value: {
                type: "items",
                separate: "union",
                groups: sn([
                  t.postBattleCondition?.items?.length > 0 &&
                    Eg({
                      indexer: s,
                      model: t.postBattleCondition,
                      resolveIcon: (e) =>
                        r.length <= 1 && !n
                          ? Ng
                          : (function (e) {
                              return {
                                default: {
                                  path: Rg.readOrEmpty(
                                    `userMissions.challenges.missionIcons.c_32.${e}`,
                                  ),
                                },
                                large: {
                                  path: Rg.readOrEmpty(
                                    `userMissions.challenges.missionIcons.c_80.${e}`,
                                  ),
                                },
                              };
                            })(e),
                    }),
                ]),
              },
            };
          }),
        }),
        ({ externalModel: e }) => ({ navigate: e.createCallbackNoArgs("onNavigate") }),
      )));
  }),
  Gg = l(() => {
    Dg = {
      content: "ChallengesQuests_content_4f523b72",
      customIcon: "ChallengesQuests_customIcon_9154ce6c",
    };
  }),
  Qg = l(() => {
    (On(),
      wg(),
      (Og = xg()),
      (jg = /* @__PURE__ */ u(ps(), 1)),
      Vg(),
      Gg(),
      (Bg = Gs()),
      ($g = t.resolve("strings")),
      (Fg = (0, Og.observer)(function ({ animation: e, immediateAnimation: t }) {
        const { model: n, controls: s } = Ig(),
          r = n.quest(),
          a = (0, jg.useCallback)(() => {
            r?.navigationEnabled && s.navigate();
          }, [s, r?.navigationEnabled]);
        return r
          ? /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)(bg, {
              animation: e,
              immediateAnimation: t,
              target: "mission-progress:challenges-quests:mission-card",
              disabled: !r.navigationEnabled,
              title: r.challengeName,
              completed: r.completed,
              progress: r.progress,
              onButtonAction: a,
              onClick: a,
              actionTooltipParams: {
                body: $g.readOrEmpty("battle_results.progression.linkBtn.info"),
              },
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)("div", {
                className: Dg.content,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Bg.jsx)(bg.Groups, {
                  ...r,
                  iconClassName: Dg.customIcon,
                }),
              }),
            })
          : null;
      })));
  }),
  Hg = l(() => {
    Lg = /* @__PURE__ */ (function (e) {
      return ((e.Done = "done"), (e.Locked = "notAvailable"), (e.Active = ""), e);
    })({});
  }),
  Wg = l(() => {
    (Hg(),
      Ic(),
      Kn(),
      (Ug = {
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
      (zg = {
        challengeQuest: {
          id: "challenge_quest_001",
          groupId: "challenges_group",
          type: 1,
          title: 'Испытание "Стальной дождь"',
          description: "Выполните условия испытания",
          decoration: 0,
          challengeName: 'Испытание "Стальной дождь"',
          navigationEnabled: !0,
          currentProgress: 3,
          totalProgress: 5,
          isCompleted: !0,
          bonuses: [
            { ...Ug, index: 0, name: "credits", label: "Кредиты", value: "500000" },
            { ...Ug, index: 1, name: "freeXP", label: "Свободный опыт", value: "2500" },
            { ...Ug, index: 2, name: "gold", label: "Золото", value: "100" },
            { ...Ug, index: 3, name: "equipCoin", label: "Боны", value: "1000" },
            { ...Ug, index: 4, name: "xp", label: "Опыт", value: "5000" },
            { ...Ug, index: 5, name: "crystal", label: "Бонды", value: "50" },
            { ...Ug, index: 6, name: "premium", label: "Премиум аккаунт", value: "3" },
          ],
          postBattleCondition: {
            conditionType: "or",
            items: [
              {
                conditionType: "preformatted",
                titleData: "Нанести урон",
                descrData: "Нанести урон по целям",
                iconKey: "c_205",
                progressType: "accumulated",
                sortKey: "001",
              },
              {
                conditionType: "preformatted",
                titleData: "Уничтожить технику",
                descrData: "Уничтожить вражескую технику",
                iconKey: "c_205",
                progressType: "accumulated",
                sortKey: "002",
              },
            ],
          },
        },
        onNavigate: Dt,
      }),
      (qg = { getter: rc(zg) }),
      {
        getter: rc({
          ...zg,
          challengeQuest: {
            ...zg.challengeQuest,
            status: Lg.Done,
            isCompleted: !0,
            currentProgress: 5,
          },
        }),
      });
  });
var Yg = l(() => {}),
  Xg = /* @__PURE__ */ c((e) => {
    (ee(), ts(), ns(), ds(), Ic(), mu(), Ru(), Hl(), Kn(), Qg(), Wg(), Vg());
    var t = Gs();
    Yg();
    var n,
      s,
      r,
      a = new wc().addWithProps(kg, { options: Sg, mode: "real", mocks: qg }).addWithProps(vu, {
        soundsOverrides:
          ((n = es),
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
    function o(e) {
      return a.render(/* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(Fg, { ...e }));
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
              const a = os(
                `${(function (e, t = "/") {
                  let n = -1;
                  for (let s = 0; s < e.length; s++) {
                    const r = e[s];
                    if ((r === t && (n = s), "." === r)) return e.slice(0, n);
                  }
                  return e;
                })(e)}/challenges_quests.css`,
              );
              (n.add(a.cleanup), await a.promise.catch(console.error));
              const i = ht(Sg, { name: "ChallengesMissionsProgressDataLayer" });
              s.u(((r = i.dispose), { [Symbol.dispose]: r }));
              const l = !0 === i.readByPath("challengeQuest")?.isCompleted;
              return {
                animated: !0,
                component: o,
                notifications: l
                  ? [
                      {
                        id: Jn(),
                        item: /* @__PURE__ */ /* @__PURE__ */ (0, t.jsx)(du, {
                          path: "battle_results.missionsProgress.notificationsTabs.challenge",
                        }),
                      },
                    ]
                  : void 0,
                categoryOrder: 750,
                completed: l,
              };
            } catch (a) {
              s.e = a;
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
export default Xg();
