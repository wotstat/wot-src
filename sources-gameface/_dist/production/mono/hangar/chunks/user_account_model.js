import {
  $a as e,
  Ai as s,
  Bi as o,
  Hi as n,
  Ja as t,
  Qa as i,
  Ua as r,
  Vi as a,
  Xa as c,
  Za as u,
  eo as l,
  hr as p,
  ki as b,
  qa as m,
  to as P,
  va as f,
  za as v,
} from "./lib.js";
var g = (function (e) {
    return ((e.None = "None"), (e.Core = "Core"), (e.Pro = "Pro"), e);
  })({}),
  C = (function (e) {
    return ((e.Inactive = "Inactive"), (e.Active = "Active"), (e.Cancelled = "Cancelled"), e);
  })({}),
  k = f(
    b((e) => e > 0),
    s(c),
  ),
  A = [
    [i, r],
    [e, m],
    [l, t],
    [P, () => t(1)],
  ];
function x(e) {
  if (e) {
    const s = u(e, v());
    for (const [e, o] of A) {
      const n = Math.ceil(e(s));
      if (n > 0) return o(n);
    }
  }
}
var y = (function (e) {
    return ((e.Unlock = "unlock"), (e.UnlockCn = "unlockCn"), (e.UnlockPro = "unlockPro"), e);
  })({}),
  [I, d] = p("UserAccountProvider")(
    ({ observableModel: e, cleanup: s }) => {
      const t = e.object("userInfo"),
        i = e.object("subscriptions.wotPlus"),
        r = e.object("subscriptions.premiumAccount"),
        c = e.primitives(["isCnRealm"], "subscriptions"),
        u = e.arrayClone("subscriptions.wotPlus.benefits"),
        l = e.arrayClone("subscriptions.wotPlus.proBenefits"),
        p = { basic: o.box(x(k(r.get().expiryTime))), plus: o.box(x(k(i.get().expiryTime))) };
      const b = a(
          () => r.get().expiryTime,
          (e) => {
            p.basic.set(x(k(e)));
          },
        ),
        m = a(
          () => i.get().expiryTime,
          (e) => {
            p.plus.set(x(k(e)));
          },
        ),
        P = setInterval(function () {
          n(() => {
            (p.basic.set(x(k(r.get().expiryTime))), p.plus.set(x(k(i.get().expiryTime))));
          });
        }, 6e4);
      return (
        s(() => {
          (clearInterval(P), b(), m());
        }),
        {
          userInfo: t,
          premiums: p,
          wotPlus: i,
          premiumAccount: r,
          benefits: u,
          proBenefits: l,
          subscriptionPrimitives: c,
          getTooltipVariant: () => {
            const e = i.get().state,
              s = i.get().type;
            return e === C.Inactive && s === g.None && c.isCnRealm.get()
              ? "unlockCn"
              : e === C.Inactive && s === g.None
                ? "unlock"
                : e !== C.Inactive && s === g.Core
                  ? "unlockPro"
                  : "unlock";
          },
        }
      );
    },
    ({ externalModel: e }) => ({
      openAccountDashboard: e.createCallbackNoArgs("onOpenAccountDashboard"),
      openWotPlusSubscriptionPage: e.createCallbackNoArgs("subscriptions.onOpenWotPlus"),
      openPremiumSubscriptionPage: e.createCallbackNoArgs("subscriptions.onOpenPremium"),
    }),
  );
export { g as a, C as i, I as n, d as r, y as t };
