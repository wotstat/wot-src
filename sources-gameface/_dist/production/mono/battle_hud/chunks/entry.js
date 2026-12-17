import { G as e, H as r, n, o as t } from "./lib.js";
import { i as o, r as s } from "../main/bundle.js";
var i = "Entry_widget_3823495d",
  a = "Entry_cooldown_c7bc2184";
function g() {
  const g = s(),
    u = n(g.cooldownTimer.duration, g.cooldownTimer.startTimestamp);
  return e(o, {
    get state() {
      return g.state();
    },
    mechanicType: "menacing_gaze",
    get hotKey() {
      return g.hotKey();
    },
    get isRunning() {
      return u.isRunning;
    },
    get class() {
      return i;
    },
    get children() {
      return e(r, {
        get when() {
          return g.cooldown();
        },
        get children() {
          return e(t, {
            get class() {
              return a;
            },
            get progress() {
              return u.progress;
            },
            get remaining() {
              return u.remaining;
            },
          });
        },
      });
    },
  });
}
export { g as default };
