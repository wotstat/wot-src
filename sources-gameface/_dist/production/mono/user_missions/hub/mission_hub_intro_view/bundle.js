import { r as s } from "../../chunks/rolldown-runtime.js";
import {
  Ct as e,
  Jt as i,
  bt as n,
  ft as o,
  mt as t,
  pt as r,
  vt as a,
  yt as l,
  zt as c,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
var [d, m] = e()(
    ({ observableModel: s }) => ({
      ...s.primitives(["header", "description", "buttonText", "icon"]),
    }),
    ({ externalModel: s }) => ({ onClose: s.createCallbackNoArgs("onClose") }),
  ),
  b = "MissionHubIntroView_23a12109",
  u = "MissionHubIntroView_content_61444cea",
  h = "MissionHubIntroView_image_c296ca82",
  j = "MissionHubIntroView_info_938a77f3",
  x = "MissionHubIntroView_title_d8509827",
  _ = "MissionHubIntroView_description_f111e687",
  v = "MissionHubIntroView_divider_c63a837",
  p = s(i(), 1),
  g = a(() => {
    c();
    const { model: s, controls: e } = m();
    return (0, p.jsx)("div", {
      className: b,
      children: (0, p.jsxs)("div", {
        className: u,
        children: [
          (0, p.jsx)("div", {
            className: h,
            style: { background: `url(${s.icon.get()}) no-repeat center` },
          }),
          (0, p.jsxs)("div", {
            className: j,
            children: [
              (0, p.jsx)("div", { className: x, children: s.header.get() }),
              (0, p.jsx)("div", { className: _, children: s.description.get() }),
              (0, p.jsx)("div", { className: v }),
              (0, p.jsx)(o, {
                size: r.small,
                theme: t.primary,
                onClick: e.onClose,
                children: s.buttonText.get(),
              }),
            ],
          }),
        ],
      }),
    });
  });
n((0, p.jsx)(l, { children: (0, p.jsx)(d, { children: (0, p.jsx)(g, {}) }) }));
