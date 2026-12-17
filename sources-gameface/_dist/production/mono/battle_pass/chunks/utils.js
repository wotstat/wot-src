import { $t as e, Jt as t, Xt as a, Yt as s, en as i, nn as n } from "./lib.js";
var r = (function (e) {
    return (
      (e.Active = "active"),
      (e.Paused = "paused"),
      (e.Completed = "completed"),
      (e.NotStarted = "notStarted"),
      e
    );
  })({}),
  o = (function (e) {
    return (
      (e.Vehicle = "vehicle"),
      (e.VehicleStyle = "vehicleStyle"),
      (e.Style = "style"),
      (e.Tankman = "tankman"),
      (e.AttachmentsSet = "attachmentsSet"),
      (e.PostProgression = "postProgression"),
      e
    );
  })({}),
  l = (e) => Math.sqrt(1 - Math.pow(e - 1, 2)),
  c = {
    progressiveStyle: "progressiveStyle",
    style: "style",
    tankman: "tankman",
    vehicle: "vehicle",
    battleQuest: "battleQuest",
    attachmentsSet: "attachments_set",
  },
  m = (t) => {
    const { bigIcon: a, overlayType: s, name: n } = t;
    if ("equipmentTrophyBasic" === s) {
      const e = `trophyBasic${a.charAt(0).toUpperCase()}${a.slice(1)}`;
      return { backgroundImage: `url(${R.images.gui.maps.icons.battlePass.rewards.$dyn(e)})` };
    }
    return n === i.CrewBooks
      ? { backgroundImage: `url(R.images.gui.maps.icons.crewBooks.books.${e.S600x450}.${a})` }
      : n === i.Attachment
        ? { backgroundImage: `url(R.images.gui.maps.vehicles.attachments.${e.S600x450}.${a})` }
        : { backgroundImage: `url(${R.images.gui.maps.icons.battlePass.rewards.$dyn(`${a}`)})` };
  },
  u = (e) =>
    e.bigIcon.includes("vehicle")
      ? e.vehicleName
      : e.bigIcon.includes("style_3d")
        ? e.userName
        : void 0,
  d = (i, r = e.Big, o = !1) => {
    const { item: l, name: c, value: m, overlayType: d, tooltipId: p, tooltipContentId: g } = i;
    return {
      ...(() => {
        const e = m.split("_");
        return "universal" === e[0]
          ? { value: e[e.length - 1], valueType: n.MULTI }
          : { value: m, valueType: a(c) };
      })(),
      name: l || c,
      image: t(i, r),
      special: d,
      title: o && u(i),
      tooltipArgs: s({ tooltipId: p }, Number(g), { ignoreShowDelay: !0 }),
      size: r,
    };
  },
  p = [c.battleQuest, c.tankman, c.style, c.progressiveStyle, c.vehicle],
  g = (e, t) => p.indexOf(t) - p.indexOf(e),
  h = (e) => {
    const [t, a] = e.sort(g);
    return { mainReward: t, additionalReward: a };
  },
  v = (e, t, a) => {
    const s = `style_3d_${e}_${t}${a}`;
    return { backgroundImage: `url(${R.images.gui.maps.icons.battlePass.rewards.$dyn(s)})` };
  },
  y = (e) => e === i.Attachment;
function $(e) {
  return e.replace(/_\w/g, (e) => (void 0 === e[1] ? "" : e[1].toUpperCase()));
}
function b(e) {
  const t = ["I", "IV", "V", "IX", "X", "XL", "L", "XC", "C", "CD", "D", "CM", "M"],
    a = [1, 4, 5, 9, 10, 40, 50, 90, 100, 400, 500, 900, 1e3];
  let s = "";
  for (let i = a.length - 1; i >= 0; i--) {
    const n = a[i];
    for (; void 0 !== n && e >= n;) ((s += t[i]), (e -= n));
  }
  return s;
}
var w = () =>
    new Promise((e) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          e();
        });
      });
    }),
  I = { widescreen: 1.6, hd: 16 / 9 },
  f = (e, t, a, s) => {
    const i = s.split(".").slice(-1)[0],
      { videoAspectRatio: n, fill: r } = ((e) =>
        "media_ch4" === e
          ? { videoAspectRatio: I.hd, fill: "contain" }
          : { videoAspectRatio: I.hd, fill: "cover" })(i),
      o = viewEnv.pxToRem(e) * a,
      l = viewEnv.pxToRem(t) * a,
      c = o / n,
      m = l * n,
      u = l > c;
    return "contain" === r
      ? { width: `${u ? o : m}rem`, height: `${u ? c : l}rem` }
      : { width: `${u ? m : o}rem`, height: `${u ? l : c}rem` };
  };
export {
  d as a,
  h as c,
  f as d,
  r as f,
  m as i,
  w as l,
  b as n,
  v as o,
  o as p,
  l as r,
  y as s,
  c as t,
  $ as u,
};
