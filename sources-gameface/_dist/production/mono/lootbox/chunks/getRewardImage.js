import { $t as s, M as e, Qt as t, Xt as a, Yt as r, Zt as n, qt as o } from "./lib.js";
var i = class extends o {
    root;
    prefix;
    constructor(s, e) {
      (super(), (this.root = s), (this.prefix = e));
    }
    readOr(s, e, t = "silent") {
      const r = n(this.prefix, s),
        o = (function (s, e) {
          const t = e.split(".");
          if (window.R && window.R.sounds) {
            const e = t[t.length - 1];
            if (!e) return;
            const a = t.slice(0, -1).reduce((s, e) => {
              if ("object" == typeof s?.[e]) return s[e];
            }, s);
            if (!a) return;
            return "function" == typeof a[e] ? a[e]() : void 0;
          }
          throw new Error("R class with images field is not defined");
        })(this.root, r);
      return void 0 === o ? ("silent" !== t && a(`Resource not found: ${r}`, t), e()) : o;
    }
    readOrEmpty(s, e = "warn") {
      return this.readOr(s, () => "", e);
    }
  },
  u = "lootbox_images",
  c = "lootbox_sounds";
(t.register(u, s(() => new r(window.R.images)).singleton()),
  t.register(c, s(() => new i(window.R.sounds)).singleton()));
var m = t.resolve(u),
  l = t.resolve("videos"),
  g = t.resolve(c),
  p = t.resolve("strings"),
  d = (s, e) => {
    switch (s) {
      case R.images:
        return m.readOrEmpty(e, "silent");
      case R.videos:
        return l.readOrEmpty(e, "silent");
      case R.sounds:
        return g.readOrEmpty(e, "silent");
      case R.strings:
        return p.readOrEmpty(e, "silent");
      default:
        return "";
    }
  };
function $(s, e) {
  const t = d(R.images, s);
  return t || e;
}
function b(s, e, t) {
  return $(
    `gui.maps.icons.quests.bonuses.${s}.${e}`,
    `R.images.gui.maps.icons.quests.bonuses.${s}.${t}`,
  );
}
function h(s, e) {
  return b(s, `lootBox_${e}`, "lootBox_default");
}
var f = {
    vehicles: "vehicles",
    customizations: "customizations",
    attachment: "attachment",
    basic: "basic",
    plus: "plus",
    premium: "premium",
    premiumPlus: "premium_plus",
    items: "items",
    blueprints: "blueprints",
    blueprintsAny: "blueprintsAny",
    finalBlueprints: "finalBlueprints",
    randomNationalBlueprint: "randomNationalBlueprint",
    tokens: "tokens",
    styleProgress: "styleProgress",
    crewBooks: "crewBooks",
    randomNationalBrochure: "randomNationalBrochure",
    randomNationalGuide: "randomNationalGuide",
    randomNationalCrewBook: "randomNationalCrewBook",
    crewSkins: "crewSkins",
    goodies: "goodies",
    groups: "groups",
    dossierBadge: "dossier_badge",
    dossierAchievement: "dossier_achievement",
    xp: "xp",
    xpFactor: "xpFactor",
    creditsFactor: "creditsFactor",
    crystal: "crystal",
    tankmenXPFactor: "tankmenXPFactor",
    dailyXPFactor: "dailyXPFactor",
    freeXPFactor: "freeXPFactor",
    tmanToken: "tmanToken",
    battlePassSelectToken: "battlePassSelectToken",
    premiumTank: "premiumTank",
    styleProgressToken: "styleProgressToken",
    lootBox: "lootBox",
    collectionItem: "collectionItem",
  },
  k = (s) => {
    switch (s) {
      case e.S600x450:
        return "c_600x450";
      case e.S180x135:
        return "c_180x135";
      default:
        return s;
    }
  },
  w = (s, t = e.S180x135, a = !1) => {
    const { name: r, icon: n, value: o } = a ? s.compensation : s,
      { id: i, isRent: u } = s;
    switch (r) {
      case f.vehicles:
        return u
          ? `R.images.gui.maps.icons.quests.bonuses.${t}.vehicles_rent`
          : n
            ? `R.images.gui.maps.shop.vehicles.${k(t)}.${n}`
            : `R.images.gui.maps.icons.quests.bonuses.${t}.vehicles`;
      case f.customizations:
        return b(t, `${n}_${i}`, n);
      case f.attachment:
        return (function (s, e, t) {
          return $(
            `gui.maps.vehicles.attachments.${s}.${e}`,
            `R.images.gui.maps.icons.quests.bonuses.${s}.${t}`,
          );
        })(t, n, r);
      case f.basic:
      case f.plus:
      case f.premium:
      case f.premiumPlus:
      case f.items:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.${n}`;
      case f.blueprints:
      case f.blueprintsAny:
      case f.finalBlueprints:
      case f.randomNationalBlueprint:
        return `R.images.gui.maps.icons.blueprints.fragment.${t}.${n}`;
      case f.tokens:
      case f.styleProgress:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.${n}`;
      case f.crewBooks:
      case f.randomNationalBrochure:
      case f.randomNationalGuide:
      case f.randomNationalCrewBook:
        return `R.images.gui.maps.icons.crewBooks.books.${t}.${n}`;
      case f.crewSkins:
      case f.goodies:
      case f.groups:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.${n}`;
      case f.dossierBadge:
        return `R.images.gui.maps.icons.quests.bonuses.badges.${k(t)}.${n}`;
      case f.dossierAchievement:
        return `R.images.gui.maps.icons.achievement.${k(t)}.${n}`;
      case f.xp:
      case f.xpFactor:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.exp`;
      case f.creditsFactor:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.credits`;
      case f.crystal:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.crystal`;
      case f.tankmenXPFactor:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.tankmenXP`;
      case f.dailyXPFactor:
      case f.freeXPFactor:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.freeXP`;
      case f.tmanToken:
      case f.battlePassSelectToken:
        return b(t, `${n}_${o}`, n);
      case f.premiumTank:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.vehicles`;
      case f.styleProgressToken:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.style_3d`;
      case f.lootBox:
        return h(t, n);
      case f.collectionItem:
        return `R.images.gui.maps.icons.collectionItems.${k(t)}.${n}`;
      default:
        return `R.images.gui.maps.icons.quests.bonuses.${t}.${n}`;
    }
  },
  y = (s, e, t) =>
    e === f.attachment
      ? `R.images.gui.maps.icons.customization.rarity.glowWithSign.${s}.${t}`
      : `R.images.gui.maps.icons.quests.bonuses.${s}.${t}_overlay`;
export { d as a, h as i, y as n, f as r, w as t };
