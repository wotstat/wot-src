import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $r as t,
  C as a,
  Cn as s,
  En as r,
  Er as n,
  Fn as o,
  Fr as c,
  Ht as d,
  Jn as l,
  K as i,
  Kt as _,
  Ln as b,
  Mr as u,
  Or as m,
  Rr as p,
  Tn as f,
  Ut as g,
  Vn as C,
  Wt as w,
  Xr as h,
  Y as v,
  Yn as x,
  Zn as y,
  _n as k,
  br as j,
  ci as N,
  cn as I,
  ct as T,
  di as B,
  dt as S,
  fn as E,
  ft as O,
  gn as G,
  hr as A,
  in as $,
  oi as W,
  on as z,
  or as M,
  pn as L,
  rn as U,
  sn as D,
  sr as F,
  st as P,
  ur as q,
  ut as H,
  vt as K,
  w as Y,
  wr as J,
  xr as V,
} from "../chunks/lib.js";
import "../chunks/global.js";
import { h as X } from "../chunks/vendor.js";
import { n as Z, t as Q } from "../chunks/filename.js";
var ee = e(N()),
  te = "state_limited",
  ae = "state_received",
  se = B.resolve("strings"),
  re = B.resolve("images");
function ne(e) {
  const t = e.match(/(?:_(?:t|tier))?(\d+)\b/);
  if (t && void 0 !== t[1]) return t && t[1] ? parseInt(t[1], 10) : null;
}
var oe = (function (e) {
  return (
    (e.None = "none"),
    (e.Trophy = "trophy"),
    (e.Deluxe = "deluxe"),
    (e.Modernized = "modernized_device"),
    (e.BattleBooster = "battleBooster"),
    e
  );
})({});
function ce(e) {
  return e.includes("delux")
    ? "deluxe"
    : e.includes("modernized")
      ? "modernized_device"
      : e.includes("trophy")
        ? "trophy"
        : e.toLowerCase().endsWith("battleBooster".toLowerCase())
          ? "battleBooster"
          : "none";
}
function de(e, t) {
  return t && "none" !== t ? t : e;
}
var le = (e, t = v.Small, a) => {
    if ("modernized_device" === a) {
      const a = ne(e);
      if (a) return re.readOrEmpty(`quests.bonuses.${t}.modernized_devices_t${a}_gift`, "silent");
    }
    return re.readOrEmpty(`quests.bonuses.${t}.${de(e, a)}_gift`, "silent");
  },
  ie = (e, t) => {
    const a = e.match(/^offer:([^:]+):/);
    return a
      ? void 0 === a[1]
        ? ""
        : se.readOrEmpty(`selectable_reward.tabs.items.${a[1]}`, "silent")
      : se.readOrEmpty(`selectable_reward.tabs.items.${de(e, t)}`, "silent");
  },
  _e = (e) => {
    const a = e.split("_")[1],
      s = a && se.readOrEmpty(`blueprints.nations.${a}`, "silent"),
      r = se.readOrEmpty(`artefacts.${e}.name`, "silent");
    return (
      s ||
      (r && "string" == typeof r ? t(r) : (console.error("title for reward is not provided"), null))
    );
  };
function be(e, t) {
  if ("modernized_device" === t) {
    const t = ne(e);
    if (t)
      return re.readOrEmpty(
        `selectableReward.reward.optDeviceType.modernized_devices_t${t}`,
        "silent",
      );
  }
  return re.readOrEmpty(`selectableReward.reward.optDeviceType.${t}`, "silent");
}
var ue = (e, t = "s180x135", a = "R.images.gui.maps.icons.selectableReward.reward") =>
  `${a}.${t}.${e}`;
var me = (function (e) {
    return ((e.None = "none"), (e.Accepting = "accepting"), e);
  })({}),
  [pe, fe] = k()(
    ({ observableModel: e }) => {
      const t = {
          root: e.object(),
          tabs: e.array("tabs"),
          rewards: e.array("rewards"),
          animationState: A.box("none"),
        },
        a = G(
          (e) => {
            const a = u(t.tabs.get(), e);
            return { ...a, optDeviceType: ce(a.type) };
          },
          { equals: p },
        ),
        s = G(
          (e) => {
            const a = u(t.rewards.get(), e);
            return { ...a, optDeviceType: ce(a.type) };
          },
          { equals: p },
        ),
        r = G(() => m(t.tabs.get(), (e, t) => e + t.limit, 0));
      return { ...t, computes: { tabByIndex: a, rewardByIndex: s, rewardsToClaimTotal: r } };
    },
    ({ externalModel: e, model: t }) => {
      const a = q((e) => t.animationState.set(e));
      return {
        close: e.createCallbackNoArgs("onCloseClick"),
        submit: e.createCallbackNoArgs("onOkClick"),
        reduceReward: e.createCallback((e) => ({ type: e }), "onRewardReduce"),
        addReward: e.createCallback((e) => ({ type: e }), "onRewardAdd"),
        openTab: e.createCallback((e) => ({ type: e }), "onTabClick"),
        setAnimationState: a,
      };
    },
  ),
  ge = {
    base: "Category_a031eac",
    title: "Category_title_372b86f3",
    base__completed: "Category_base__completed_b894c2f0",
    imageContainer: "Category_imageContainer_4669b2b4",
    image: "Category_image_16708176",
    base__accepting: "Category_base__accepting_b894c2f0",
    blink: "Category_blink_b894c2f0",
    check: "Category_check_d9fca567",
    counter: "Category_counter_53ffc003",
    fadeInWithScale: "Category_fadeInWithScale_b894c2f0",
    slideUp: "Category_slideUp_b894c2f0",
    scale: "Category_scale_b894c2f0",
    rotate: "Category_rotate_b894c2f0",
    windowIn: "Category_windowIn_b894c2f0",
    fadeOut: "Category_fadeOut_b894c2f0",
    fadeIn: "Category_fadeIn_b894c2f0",
  },
  Ce = x(),
  we = B.resolve("strings"),
  he = B.resolve("views").read((e) =>
    e.common.tooltip_window.backport_tooltip_content.BackportTooltipContent("resId"),
  ),
  ve = X(({ index: e, className: t, classNames: a }) => {
    const {
        breakpoint: { weight: s },
      } = l(),
      { model: r, controls: n } = fe(),
      o = r.animationState.get(),
      { optDeviceType: c, count: d, limit: b, type: u } = r.computes.tabByIndex(e),
      m = d === b,
      p = r.root.get().selectedTab === u,
      g = we.readOrEmpty(`selectable_reward.tabs.items.${c}`, "silent"),
      C = s >= y.medium.weight ? v.Big : v.Small,
      w = f((0, ee.useMemo)(() => ({ contentId: he, args: { type: u } }), [u]));
    return (0, Ce.jsxs)("div", {
      className: W(ge.base, m && ge.base__completed, !p && d && ge[`base__${o}`], t),
      onClick: () => {
        (h.sound("bp_click"), n.openTab(u));
      },
      onMouseEnter: () => h.sound("bp_highlight"),
      children: [
        (0, Ce.jsxs)("div", {
          ...w,
          className: ge.imageContainer,
          children: [
            (0, Ce.jsx)("div", {
              className: ge.image,
              style: { backgroundImage: `url(${le(u, C, c)})` },
            }),
            (0, Ce.jsx)("div", { className: ge.check }),
          ],
        }),
        (0, Ce.jsx)("div", {
          className: ge.counter,
          children: i(we.readOrEmpty("selectable_reward.tabs.counter"), { count: d, limit: b }),
        }),
        (0, Ce.jsx)("div", {
          className: W(ge.title, a?.title),
          children: (0, Ce.jsx)(_, { text: ie(u, c), params: { equipmentType: g } }),
        }),
      ],
    });
  });
var xe = {
    base: "SelectButton_696eeaa5",
    base__plus: "SelectButton_base__plus_caa30688",
    base__disabled: "SelectButton_base__disabled_953b567",
    base__minus: "SelectButton_base__minus_2b97334c",
    fadeInWithScale: "SelectButton_fadeInWithScale_41cc3cb2",
    slideUp: "SelectButton_slideUp_41cc3cb2",
    blink: "SelectButton_blink_41cc3cb2",
    scale: "SelectButton_scale_41cc3cb2",
    rotate: "SelectButton_rotate_41cc3cb2",
    windowIn: "SelectButton_windowIn_41cc3cb2",
    fadeOut: "SelectButton_fadeOut_41cc3cb2",
    fadeIn: "SelectButton_fadeIn_41cc3cb2",
  },
  ye = (function (e) {
    return ((e.Plus = "plus"), (e.Minus = "minus"), e);
  })({}),
  ke = ({ type: e = "plus", isEnabled: t = !0, onClick: a }) =>
    (0, Ce.jsx)("div", {
      className: W(xe.base, xe[`base__${e}`], !t && xe.base__disabled),
      onClick: (e) => {
        (e.stopPropagation(), t && a(e));
      },
    }),
  je = {
    base: "Reward_aafd9d9f",
    reward: "Reward_d159ded4",
    image: "Reward_image_cdd2db9f",
    base__stateReceived: "Reward_base__stateReceived_21f091ec",
    base__stateLimited: "Reward_base__stateLimited_21f091ec",
    base__selected: "Reward_base__selected_21f091ec",
    base__accepting: "Reward_base__accepting_21f091ec",
    blink: "Reward_blink_21f091ec",
    optDeviceType: "Reward_optDeviceType_c9161298",
    packSize: "Reward_packSize_89374a40",
    label: "Reward_label_d9eb8f07",
    storage: "Reward_storage_5970894c",
    storage__hidden: "Reward_storage__hidden_4483c3c4",
    storageIcon: "Reward_storageIcon_3aa10d5a",
    selectControls: "Reward_selectControls_91575dd3",
    countText: "Reward_countText_a516c1a0",
    select: "Reward_select_98cf6062",
    state: "Reward_state_f012fad1",
    stateText: "Reward_stateText_3f71ade9",
    fadeInWithScale: "Reward_fadeInWithScale_21f091ec",
    slideUp: "Reward_slideUp_21f091ec",
    scale: "Reward_scale_21f091ec",
    rotate: "Reward_rotate_21f091ec",
    windowIn: "Reward_windowIn_21f091ec",
    fadeOut: "Reward_fadeOut_21f091ec",
    fadeIn: "Reward_fadeIn_21f091ec",
  },
  Ne = B.resolve("strings"),
  Ie = B.resolve("views").read((e) =>
    e.common.tooltip_window.backport_tooltip_content.BackportTooltipContent("resId"),
  ),
  Re = X(({ index: e, className: t }) => {
    const { model: a, controls: r } = fe(),
      n = a.animationState.get(),
      {
        type: o,
        count: c,
        state: d,
        storageCount: l,
        packSize: _,
        optDeviceType: b,
      } = a.computes.rewardByIndex(e),
      { addReward: u, reduceReward: m } = r,
      p = "state_normal" === d,
      g = d === te,
      C = d === ae,
      w = c > 0 && !C,
      v = w || p,
      x = n === me.Accepting && w,
      y = s(
        (0, ee.useMemo)(
          () =>
            g && 0 === c
              ? {
                  header: Ne.readOrEmpty("selectable_reward.reward.tooltip.state_limited.header"),
                  body: Ne.readOrEmpty("selectable_reward.reward.tooltip.state_limited.body"),
                }
              : { isEnabled: !1 },
          [g, c],
        ),
      ),
      k = f((0, ee.useMemo)(() => ({ contentId: Ie, args: { type: o } }), [o]));
    return (0, Ce.jsxs)("div", {
      className: W(
        je.base,
        t,
        w && je.base__selected,
        x && je.base__accepting,
        je[`base__${((j = d), j.replace(/_\w/g, (e) => e[1]?.toUpperCase() ?? e))}`],
      ),
      onClick: () => {
        p ? (h.sound("bp_click"), u(o)) : (g || C) && h.sound("bp_click_limit");
      },
      onMouseEnter: () => h.sound("bp_highlight"),
      children: [
        (0, Ce.jsxs)("div", {
          className: W(je.storage, l <= 0 && je.storage__hidden),
          children: [(0, Ce.jsx)("div", { className: je.storageIcon }), l],
        }),
        (0, Ce.jsxs)("div", {
          ...k,
          className: je.reward,
          children: [
            (0, Ce.jsx)("div", {
              className: je.image,
              style: { backgroundImage: `url(${ue(o)})` },
            }),
            b !== oe.None &&
              (0, Ce.jsx)("div", {
                className: je.optDeviceType,
                style: { backgroundImage: `url(${be(o, b)})` },
              }),
            _ > 1 &&
              (0, Ce.jsx)("div", {
                className: je.packSize,
                children: i(Ne.readOrEmpty("selectable_reward.reward.packSizeCount"), {
                  packSize: _,
                }),
              }),
          ],
        }),
        (0, Ce.jsx)("div", { className: je.label, children: _e(o) }),
        v
          ? (0, Ce.jsxs)("div", {
              className: je.selectControls,
              children: [
                (0, Ce.jsx)("span", { className: je.countText, children: c }),
                (0, Ce.jsxs)("div", {
                  className: je.select,
                  children: [
                    (0, Ce.jsx)(ke, {
                      type: ye.Minus,
                      isEnabled: w,
                      onClick: () => {
                        (h.sound("bp_click_minus"), m(o));
                      },
                    }),
                    (0, Ce.jsx)(ke, {
                      type: ye.Plus,
                      isEnabled: p,
                      onClick: () => {
                        p && (h.sound("bp_click_plus"), u(o));
                      },
                    }),
                  ],
                }),
              ],
            })
          : (g || C) &&
            (0, Ce.jsx)("div", {
              ...(g ? y : {}),
              className: je.state,
              children: (0, Ce.jsx)("div", {
                className: je.stateText,
                children: Ne.readOrEmpty(`selectable_reward.reward.${d}`),
              }),
            }),
      ],
    });
    var j;
  }),
  Te = {
    base: "ContentGrid_37546c98",
    scrollAreaContent: "ContentGrid_scrollAreaContent_d60bdc1",
    scrollAreaContent__centered: "ContentGrid_scrollAreaContent__centered_56ff9561",
    scrollArea: "ContentGrid_scrollArea_4b1babd8",
    cardsGrid: "ContentGrid_cardsGrid_3142d80",
    mask: "ContentGrid_mask_569ab401",
    mask__top: "ContentGrid_mask__top_a118e885",
    mask__bottom: "ContentGrid_mask__bottom_1cf7186f",
    mask__both: "ContentGrid_mask__both_b371be52",
    scrollBar: "ContentGrid_scrollBar_cc7e0d82",
    rewardCard: "ContentGrid_rewardCard_d9ece749",
    cardContent: "ContentGrid_cardContent_99c00bf7",
    statusWrapper: "ContentGrid_statusWrapper_7a9a6db7",
    statusWrapper__done: "ContentGrid_statusWrapper__done_bb2f9462",
    statusWrapper__alert: "ContentGrid_statusWrapper__alert_bb2f9462",
    icon: "ContentGrid_icon_ec9e371",
    fadeInWithScale: "ContentGrid_fadeInWithScale_e365c19f",
    slideUp: "ContentGrid_slideUp_e365c19f",
    blink: "ContentGrid_blink_e365c19f",
    scale: "ContentGrid_scale_e365c19f",
    rotate: "ContentGrid_rotate_e365c19f",
    windowIn: "ContentGrid_windowIn_e365c19f",
    fadeOut: "ContentGrid_fadeOut_e365c19f",
    fadeIn: "ContentGrid_fadeIn_e365c19f",
  },
  Be = X(({ className: e, onScrollableChange: t }) => {
    const { model: s } = fe(),
      { selectedTab: r } = s.root.get(),
      o = s.rewards.get(),
      c = s.tabs.get(),
      d = j(c, (e) => e.type === r),
      l = d.count >= d.limit,
      { api: i } = O(),
      [_, b] = K(i),
      [u, m] = (0, ee.useState)(!1),
      p = (0, ee.useRef)(t);
    return (
      (p.current = t),
      (0, ee.useEffect)(() => {
        const e = () => {
          const [, e] = i.getBounds(),
            t = e > 0;
          m((e) => (e !== t ? t : e));
        };
        return (i.recalculateContent(), e(), i.events.on("recalculateContent", e));
      }, [o.length, i, r]),
      (0, ee.useEffect)(() => {
        p.current?.(u);
      }, [u]),
      (0, Ce.jsxs)("div", {
        className: W(Te.base, e),
        children: [
          (0, Ce.jsx)("div", {
            className: W(Te.mask, Te[`mask__${H(_, b)}`]),
            children: (0, Ce.jsx)(T, {
              classNames: {
                content: W(Te.scrollAreaContent, !u && Te.scrollAreaContent__centered),
              },
              children: (0, Ce.jsx)("div", {
                className: Te.scrollArea,
                children: (0, Ce.jsx)(a, {
                  border: "contour",
                  enabled: !0,
                  className: Te.cardsGrid,
                  children: n(o, (e, t) => {
                    const { count: a, state: s, type: r } = e,
                      { disabled: n, statusType: o } = (function (e, t, a) {
                        const s = e === te,
                          r = e === ae,
                          n = 0 === t;
                        return {
                          disabled: n && (s || r || a),
                          statusType: r ? "done" : s && n ? "alert" : void 0,
                        };
                      })(s, a, l);
                    return (0, Ce.jsx)(
                      Y,
                      {
                        selected: a > 0,
                        disabled: n,
                        status: o,
                        className: Te.rewardCard,
                        classNames: {
                          mainContainerContent: Te.cardContent,
                          status: {
                            wrapper: W(Te.statusWrapper, Te[`statusWrapper__${o}`]),
                            icon: Te.icon,
                          },
                        },
                        soundTarget: "reward-selection:card",
                        children: (0, Ce.jsx)(Re, { index: t }),
                      },
                      r,
                    );
                  }),
                }),
              }),
            }),
          }),
          (0, Ce.jsx)(S, { classNames: { base: Te.scrollBar } }),
        ],
      })
    );
  }),
  Se = "Footer_775b7239",
  Ee = "Footer_buttons_877c593c",
  Oe = B.resolve("strings"),
  Ge = X(({ buttonsSize: e, classNames: t }) => {
    const { model: a, controls: n } = fe(),
      { totalRewardCount: o } = a.root.get(),
      c = o > 0,
      {
        breakpoint: { weight: d },
      } = l(),
      i = e ?? ((e) => (e > y.small.weight ? z.medium : z.small))(d),
      _ = r(),
      b = s(
        (0, ee.useMemo)(
          () => ({ disabled: c, body: Oe.readOrEmpty("selectable_reward.tooltips.footer.body") }),
          [c],
        ),
      );
    return (0, Ce.jsx)("div", {
      className: Se,
      children: (0, Ce.jsx)("div", {
        ...b,
        className: Ee,
        children: (0, Ce.jsx)($, {
          size: i,
          theme: D.primary,
          disabled: !c,
          className: t?.button,
          onClick: () => {
            (n.setAnimationState(me.Accepting), _.run(n.submit, 600));
          },
          children: Oe.readOrEmpty("selectable_reward.footer.okBtn.label"),
        }),
      }),
    });
  }),
  Ae = {
    base: "Content_563e7cb8",
    base__accepting: "Content_base__accepting_cb7209e5",
    wrapper: "Content_wrapper_8961ad17",
    fadeIn: "Content_fadeIn_da09528a",
    wrapper__shown: "Content_wrapper__shown_9936ffdd",
    heading: "Content_heading_d9a7d80b",
    slideUp: "Content_slideUp_da09528a",
    title: "Content_title_f7727432",
    subTitle: "Content_subTitle_9c09656d",
    tabs: "Content_tabs_2049c8a6",
    tabBase: "Content_tabBase_da4d47fc",
    tabBackground: "Content_tabBackground_d4f2412",
    tabBackground__active: "Content_tabBackground__active_2055b5b",
    tabBackground__hover: "Content_tabBackground__hover_b301ca04",
    tabBorderImage: "Content_tabBorderImage_c9d862a4",
    tabBorderImage__active: "Content_tabBorderImage__active_81864d24",
    tabBorderImage__hover: "Content_tabBorderImage__hover_a26dd782",
    tabContent: "Content_tabContent_c4bf3aa",
    contentTab: "Content_contentTab_d65f5b89",
    contentTab__shown: "Content_contentTab__shown_9936ffdd",
    footer: "Content_footer_eaf6c6e0",
    bottomLip: "Content_bottomLip_f6b13712",
    fadeInWithScale: "Content_fadeInWithScale_da09528a",
    blink: "Content_blink_da09528a",
    scale: "Content_scale_da09528a",
    rotate: "Content_rotate_da09528a",
    windowIn: "Content_windowIn_da09528a",
    fadeOut: "Content_fadeOut_da09528a",
  },
  $e = X(({ title: e, subTitle: t, classNames: a, buttonsSize: s }) => {
    const r = (0, ee.useRef)(!1),
      [o, l] = (0, ee.useState)(!1),
      [i, _] = (0, ee.useState)(null),
      [u, m] = (0, ee.useState)(!1),
      { model: p, controls: f } = fe(),
      C = p.tabs.get(),
      { selectedTab: h } = p.root.get(),
      v = p.animationState.get(),
      x = V(C, (e) => e.type === h) ?? -1;
    return (
      (0, ee.useEffect)(() => {
        if (!o)
          return M(() => {
            l(!0);
          }, 300);
      }, [o]),
      (0, ee.useEffect)(() => {
        const e = (e) => {
          (e.code !== c.ARROW_LEFT && e.code !== c.ARROW_RIGHT) || (r.current = !1);
        };
        return (window.addEventListener("keyup", e), () => window.removeEventListener("keyup", e));
      }, []),
      b(c.ARROW_LEFT, () => {
        if (r.current) return;
        if (((r.current = !0), x <= 0)) return;
        const e = J(C, x - 1);
        f.openTab(e.type);
      }),
      b(c.ARROW_RIGHT, () => {
        if (r.current) return;
        if (((r.current = !0), x < 0 || x === C.length - 1)) return;
        const e = J(C, x + 1);
        f.openTab(e.type);
      }),
      (0, Ce.jsxs)("div", {
        className: W(Ae.base, Ae[`base__${v}`]),
        children: [
          (0, Ce.jsxs)(d, {
            size: g.large,
            theme: w.custom,
            active: h,
            children: [
              (0, Ce.jsxs)("div", {
                className: W(Ae.wrapper, o && Ae.wrapper__shown),
                children: [
                  (0, Ce.jsxs)("div", {
                    className: W(Ae.heading, a?.heading),
                    children: [
                      (0, Ce.jsx)("div", { className: W(Ae.title, a?.title), children: e }),
                      (0, Ce.jsx)("div", { className: W(Ae.subTitle, a?.subTitle), children: t }),
                    ],
                  }),
                  (0, Ce.jsx)("div", {
                    className: Ae.tabs,
                    children: n(C, (e, t) => {
                      const s = h === e.type,
                        r = i === e.type && !s,
                        n = {
                          base: Ae.tabBase,
                          background: W(
                            Ae.tabBackground,
                            s && Ae.tabBackground__active,
                            r && Ae.tabBackground__hover,
                          ),
                          borderImage: W(
                            Ae.tabBorderImage,
                            s && Ae.tabBorderImage__active,
                            r && Ae.tabBorderImage__hover,
                          ),
                          content: Ae.tabContent,
                        };
                      return (0, Ce.jsx)(
                        d.Tab,
                        {
                          tabId: e.type,
                          classNames: n,
                          onMouseEnter: () => _(e.type),
                          onMouseLeave: () => _(null),
                          onClick: () => f.openTab(e.type),
                          children: (0, Ce.jsx)(ve, {
                            index: t,
                            className: a?.category,
                            classNames: { title: a?.categoryTitle },
                          }),
                        },
                        e.type,
                      );
                    }),
                  }),
                ],
              }),
              (0, Ce.jsx)(d.Content, {
                children: () =>
                  (0, Ce.jsx)("div", {
                    className: W(Ae.contentTab, o && Ae.contentTab__shown),
                    children: (0, Ce.jsx)(P, {
                      children: (0, Ce.jsx)(Be, { onScrollableChange: m }),
                    }),
                  }),
              }),
            ],
          }),
          (0, Ce.jsxs)("div", {
            className: W(Ae.footer, a?.footer),
            children: [
              u && (0, Ce.jsx)("div", { className: Ae.bottomLip }),
              (0, Ce.jsx)(Ge, { buttonsSize: s, classNames: a?.footerClassNames }),
            ],
          }),
        ],
      })
    );
  }),
  We = "Error_9f7ff239",
  ze = "Error_title_881f33d",
  Me = "Error_description_9cc31237",
  Le = "Error_footer_2ba80f61",
  Ue = "Error_button_1befe7e6",
  De = B.resolve("strings"),
  Fe = X(() => {
    const { controls: e } = fe();
    return (0, Ce.jsxs)("div", {
      className: We,
      children: [
        (0, Ce.jsx)("div", {
          className: ze,
          children: De.readOrEmpty("selectable_reward.error.title"),
        }),
        (0, Ce.jsx)("div", {
          className: Me,
          children: De.readOrEmpty("selectable_reward.error.description"),
        }),
        (0, Ce.jsx)("div", {
          className: Le,
          children: (0, Ce.jsx)($, {
            className: Ue,
            theme: D.primary,
            size: z.medium,
            onClick: e.close,
            children: De.readOrEmpty("selectable_reward.error.button"),
          }),
        }),
      ],
    });
  }),
  Pe = "RewardSelection_496b50e",
  qe = X(({ title: e, subTitle: t, classNames: a, buttonsSize: s }) => {
    const { model: r } = fe(),
      n = r.tabs.get();
    return (0, Ce.jsx)("div", {
      className: Pe,
      children:
        n.length > 0
          ? (0, Ce.jsx)($e, { title: e, subTitle: t, classNames: a, buttonsSize: s })
          : (0, Ce.jsx)(Fe, {}),
    });
  }),
  He = ({ title: e = "", subTitle: t = "", modelProviderContext: a }) =>
    (0, Ce.jsx)(pe, {
      options: { context: a },
      children: (0, Ce.jsx)(qe, { title: e, subTitle: t }),
    }),
  [Ke, Ye] = k()(
    ({ observableModel: e }) => ({ root: e.object() }),
    ({ externalModel: e }) => ({
      close: e.createCallbackNoArgs("selectableRewardModel.onCloseClick"),
    }),
  ),
  Je = "App_285de3af",
  Ve = "App_background_189ce663",
  Xe = "App_backgroundBlur_b6c090aa",
  Ze = "App_shadow_b56b33f2",
  Qe = "App_content_54c70e4",
  et = "App_close_fbc86043",
  tt = R.strings.battle_pass.rewardChoice,
  at = X(() => {
    const { model: e, controls: t } = Ye(),
      { chapterID: a, level: s } = e.root.get(),
      r = Boolean(s),
      [n, c] = (0, ee.useState)(!1);
    (C(t.close),
      o(t.close),
      (0, ee.useEffect)(
        () =>
          F(() => {
            c(!0);
          }),
        [],
      ));
    const d = (0, ee.useMemo)(
      () =>
        ((e, t) =>
          t
            ? {
                backgroundImage: `url(${Z(R.images.gui.maps.icons.battlePass.backgrounds.chapter_general, e)})`,
              }
            : Q())(a, r),
      [a, r],
    );
    return (0, Ce.jsxs)("div", {
      className: Je,
      children: [
        (0, Ce.jsx)("div", {
          className: Ve,
          style: d,
          children: (0, Ce.jsx)("div", { className: Xe }),
        }),
        (0, Ce.jsx)("div", { className: Ze }),
        n &&
          (0, Ce.jsxs)("div", {
            className: Qe,
            children: [
              (0, Ce.jsx)(I, { className: et, onClose: t.close }),
              (0, Ce.jsx)(He, {
                modelProviderContext: "model.selectableRewardModel",
                title: tt.title(),
              }),
            ],
          }),
      ],
    });
  });
E(
  new L()
    .add(U)
    .add(Ke)
    .render((0, Ce.jsx)(at, {})),
);
