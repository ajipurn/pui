import "./user-menu.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as s, Fragment as W } from "react/jsx-runtime";
import { isComposing as Ze, isRTL as et, isTypeaheadKey as tt } from "@ui-sdk/core";
import { u as nt } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as at } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as rt, useSyncExternalStore as he, useState as L, useRef as k, useEffect as X, useLayoutEffect as it } from "react";
import { createPortal as fe } from "react-dom";
import { u as ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { motion as y, AnimatePresence as J } from "motion/react";
import { IconSunMoon as st, IconLoader2 as ct, IconLogout as lt, IconChevronDown as ut, IconSun as dt, IconMoon as pt, IconDeviceDesktop as mt } from "@tabler/icons-react";
import { m as c } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { usePuiPortalProps as ht } from "./theme.js";
/* empty css                               */
const ft = "_root_w2wyp_2", yt = "_trigger_w2wyp_5", gt = "_chevron_w2wyp_9", wt = "_triggerName_w2wyp_13", _t = "_face_w2wyp_22", vt = "_portrait_w2wyp_25", bt = "_initials_w2wyp_26", kt = "_dot_w2wyp_27", Nt = "_panel_w2wyp_43", xt = "_header_w2wyp_49", St = "_identity_w2wyp_58", Lt = "_nameRow_w2wyp_60", Mt = "_name_w2wyp_60", Et = "_plan_w2wyp_62", Tt = "_email_w2wyp_81", It = "_list_w2wyp_83", At = "_separator_w2wyp_84", Ct = "_highlight_w2wyp_87", Dt = "_item_w2wyp_98", Pt = "_icon_w2wyp_99", Rt = "_itemLabel_w2wyp_102", $t = "_rise_w2wyp_103", zt = "_keys_w2wyp_107", Wt = "_key_w2wyp_107", Ht = "_row_w2wyp_110", Ft = "_rowLabel_w2wyp_111", qt = "_segments_w2wyp_115", Ot = "_thumb_w2wyp_116", jt = "_segment_w2wyp_115", Bt = "_spinner_w2wyp_123", Kt = "_scrim_w2wyp_129", Ut = "_sheet_w2wyp_131", Qt = "_handle_w2wyp_132", a = {
  root: ft,
  trigger: yt,
  chevron: gt,
  triggerName: wt,
  face: _t,
  portrait: vt,
  initials: bt,
  dot: kt,
  panel: Nt,
  header: xt,
  identity: St,
  nameRow: Lt,
  name: Mt,
  plan: Et,
  email: Tt,
  list: It,
  separator: At,
  highlight: Ct,
  item: Dt,
  icon: Pt,
  itemLabel: Rt,
  rise: $t,
  keys: zt,
  key: Wt,
  row: Ht,
  rowLabel: Ft,
  segments: qt,
  thumb: Ot,
  segment: jt,
  spinner: Bt,
  scrim: Kt,
  sheet: Ut,
  handle: Qt
}, be = [
  { value: "available", label: "Available" },
  { value: "busy", label: "Busy" },
  { value: "away", label: "Away" }
], Xt = [
  {
    value: "light",
    label: "Light",
    icon: /* @__PURE__ */ t(dt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
  },
  {
    value: "dark",
    label: "Dark",
    icon: /* @__PURE__ */ t(pt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
  },
  {
    value: "system",
    label: "System",
    icon: /* @__PURE__ */ t(mt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
  }
], ke = "(max-width: 639px)", Gt = (n) => {
  const i = window.matchMedia(ke);
  return i.addEventListener("change", n), () => i.removeEventListener("change", n);
}, Jt = () => () => {
}, Vt = (n) => be.find((i) => i.value === n)?.label ?? n, Y = [...c.ease.enter], Ne = [...c.ease.standard], xe = [0.4, 0, 1, 1], Yt = {
  closed: { opacity: 0, scale: 0.94 },
  open: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      visualDuration: 0.3,
      bounce: 0,
      opacity: { duration: c.duration.fast, ease: Y },
      delayChildren: 0.03,
      staggerChildren: 0.016
    }
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: c.duration.instant, ease: xe }
  }
}, Zt = {
  closed: { y: "100%" },
  open: {
    y: 0,
    transition: {
      ...c.spring.smooth,
      visualDuration: 0.36,
      delayChildren: 0.06,
      staggerChildren: 0.02
    }
  },
  exit: {
    y: "100%",
    transition: { duration: c.duration.standard, ease: xe }
  }
}, ye = {
  closed: { opacity: 0 },
  open: { opacity: 1, transition: { duration: c.duration.instant } },
  exit: { opacity: 0, transition: { duration: c.duration.instant } }
}, en = {
  closed: { opacity: 0, y: 3 },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: c.duration.standard, ease: Y }
  }
};
function V({
  status: n,
  className: i
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      className: [a.dot, i].filter(Boolean).join(" "),
      "data-status": n,
      "aria-hidden": "true"
    }
  );
}
function tn({ user: n }) {
  const [i, m] = L();
  if (!n.avatarSrc || i === n.avatarSrc) {
    const g = n.name.trim().split(/\s+/).slice(0, 2).map((M) => M[0]?.toUpperCase()).join("");
    return /* @__PURE__ */ t("span", { className: `${a.portrait} ${a.initials}`, children: g });
  }
  return /* @__PURE__ */ t(
    "img",
    {
      className: a.portrait,
      src: n.avatarSrc,
      srcSet: n.avatarSrcSet,
      alt: "",
      decoding: "async",
      draggable: !1,
      onError: () => m(n.avatarSrc)
    }
  );
}
function ge({
  user: n,
  status: i,
  size: m
}) {
  return /* @__PURE__ */ s("span", { className: a.face, "data-size": m, children: [
    /* @__PURE__ */ t(tn, { user: n }),
    i && /* @__PURE__ */ t(V, { status: i })
  ] });
}
function nn({ text: n, reduced: i }) {
  return /* @__PURE__ */ t(J, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    y.span,
    {
      className: a.rise,
      initial: i ? { opacity: 0 } : {
        opacity: 0,
        y: "0.35em",
        filter: `blur(${c.blur.subtle}px)`
      },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: i ? { opacity: 0, transition: { duration: 0 } } : {
        opacity: 0,
        y: "-0.35em",
        filter: `blur(${c.blur.subtle}px)`,
        transition: {
          duration: c.duration.fast,
          ease: Ne
        }
      },
      transition: i ? { duration: 0 } : { duration: c.duration.standard, ease: Y },
      children: n
    },
    n
  ) });
}
function we({ keys: n }) {
  return /* @__PURE__ */ t("kbd", { className: a.keys, "aria-hidden": "true", children: n.map((i, m) => /* @__PURE__ */ t("kbd", { className: a.key, children: i }, `${i}-${m}`)) });
}
function _e({
  label: n,
  icon: i,
  value: m,
  options: g,
  onChange: M,
  variants: H
}) {
  const F = Math.max(
    0,
    g.findIndex((d) => d.value === m)
  );
  return /* @__PURE__ */ s(
    y.div,
    {
      className: a.row,
      "data-stop": "group",
      "data-label": n,
      variants: H,
      children: [
        /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: i }),
        /* @__PURE__ */ t("span", { className: a.rowLabel, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ s(
          "div",
          {
            className: a.segments,
            role: "group",
            "aria-label": n,
            style: { "--index": F, "--count": g.length },
            children: [
              /* @__PURE__ */ t("span", { className: a.thumb, "aria-hidden": "true" }),
              g.map((d) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  role: "menuitemradio",
                  tabIndex: -1,
                  "aria-checked": d.value === m,
                  "aria-label": d.label,
                  title: d.label,
                  className: a.segment,
                  onClick: () => M(d.value),
                  children: d.icon
                },
                d.value
              ))
            ]
          }
        )
      ]
    }
  );
}
const ve = (n) => Array.from(n?.querySelectorAll("[data-stop]") ?? []);
function G(n) {
  if (!n) return;
  (n.dataset.stop === "group" ? n.querySelector('[aria-checked="true"]') ?? n.querySelector("button") : n)?.focus({ preventScroll: !0 });
}
function yn({
  user: n,
  status: i,
  defaultStatus: m = "available",
  onStatusChange: g,
  theme: M,
  defaultTheme: H = "system",
  onThemeChange: F,
  showTheme: d = !0,
  items: Z = [],
  onSignOut: Se,
  signOutKeys: ee,
  align: E = "end",
  showName: te = !1,
  open: Le,
  defaultOpen: Me = !1,
  onOpenChange: Ee,
  portal: Te = !0,
  ref: P,
  className: Ie
}) {
  const ne = rt(), ae = `${ne}-menu`, re = `${ne}-trigger`, ie = ht(), w = ot(), oe = he(
    Jt,
    () => !0,
    () => !1
  ), Ae = he(
    Gt,
    () => window.matchMedia(ke).matches,
    () => !1
  ), [Ce, De] = L(Me), [Pe, Re] = L(m), [$e, ze] = L(H), [q, se] = L(!1), [x, T] = L(null), O = k(!1), l = Le ?? Ce, I = i !== void 0 || g !== void 0, A = i ?? Pe, We = M ?? $e, ce = k(null), R = k(null), N = k(null), j = k(null), B = k(null), He = nt(l), K = k(!0), $ = k(!1), p = oe && Ae, C = !Te && !p;
  X(() => (K.current = !0, () => {
    K.current = !1;
  }), []);
  function Fe(e) {
    R.current = e, typeof P == "function" ? P(e) : P && (P.current = e);
  }
  function U(e, r = null) {
    B.current = e ? r : null, e && se($.current), T(null), De(e), Ee?.(e);
  }
  function _(e) {
    U(!1), e && R.current?.focus({ preventScroll: !0 });
  }
  X(() => {
    if (!l) return;
    const e = B.current;
    if (B.current = null, !e) return;
    const r = requestAnimationFrame(() => {
      const v = ve(j.current);
      e === "first" ? G(v[0]) : e === "last" ? G(v.at(-1)) : N.current?.focus({ preventScroll: !0 });
    });
    return () => cancelAnimationFrame(r);
  }, [l, p]), it(() => {
    if (!l || p) return;
    const e = () => {
      const r = N.current, v = R.current;
      if (!r || !v) return;
      const o = v.getBoundingClientRect(), f = r.offsetWidth, h = r.offsetHeight;
      let b, u;
      if (C) {
        const S = ce.current?.getBoundingClientRect();
        b = (S?.left ?? 0) + r.offsetLeft, u = (S?.top ?? 0) + r.offsetTop;
      } else {
        const S = E === "start" ? o.left : E === "center" ? o.left + o.width / 2 - f / 2 : o.right - f;
        b = Math.min(Math.max(12, S), window.innerWidth - f - 12);
        const me = o.bottom + 8;
        u = me + h > window.innerHeight - 12 && o.top - 8 - h > 12 ? o.top - 8 - h : me, r.style.left = `${b}px`, r.style.top = `${u}px`;
      }
      const Q = o.left + Math.min(o.width, 40) / 2, z = E === "end" && o.width > 40 ? o.right - 20 - b : Q - b;
      r.style.setProperty(
        "--origin-x",
        `${Math.min(Math.max(0, z), f)}px`
      ), r.style.setProperty(
        "--origin-y",
        u < o.top ? `${h}px` : "0px"
      );
    };
    if (e(), !C)
      return window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
        window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0);
      };
  }, [l, p, C, E]), at(l && !p, N, _, R), X(() => {
    if (!l || !p) return;
    const e = document.documentElement, r = e.style.overflow;
    return e.style.overflow = "hidden", () => {
      e.style.overflow = r;
    };
  }, [l, p]);
  function qe(e) {
    Re(e), g?.(e);
  }
  function Oe(e) {
    ze(e), F?.(e);
  }
  function je() {
    if ($.current) return;
    const e = Se?.();
    if (!e || typeof e.then != "function") {
      _(!0);
      return;
    }
    $.current = !0, se(!0);
    const r = () => {
      $.current = !1, K.current && _(!1);
    };
    e.then(r, r);
  }
  function Be(e) {
    const r = e.target instanceof HTMLElement ? e.target.closest("[data-stop]") : null;
    if (!r) {
      T(null);
      return;
    }
    T((v) => ({
      top: r.offsetTop,
      height: r.offsetHeight,
      tone: r.dataset.tone,
      glide: v !== null && O.current
    }));
  }
  function le(e) {
    e.pointerType !== "touch" && (O.current = !0, document.activeElement !== e.currentTarget && e.currentTarget.focus({ preventScroll: !0 }));
  }
  function Ke(e) {
    if (e.pointerType === "touch" || !x) return;
    const r = e.target instanceof HTMLElement ? e.target.closest('[data-stop="group"]') : null;
    !r || r.contains(document.activeElement) || (T(null), N.current?.focus({ preventScroll: !0 }));
  }
  function Ue(e) {
    e.pointerType !== "touch" && (T(null), N.current?.focus({ preventScroll: !0 }));
  }
  function Qe(e) {
    if (Ze(e)) return;
    O.current = !1;
    const r = ve(j.current), o = (document.activeElement instanceof HTMLElement ? document.activeElement : null)?.closest("[data-stop]") ?? null, f = o ? r.indexOf(o) : -1, h = (u) => {
      e.preventDefault(), G(u);
    };
    switch (e.key) {
      case "ArrowDown":
        return h(r[(f + 1) % r.length]);
      case "ArrowUp":
        return h(r[f <= 0 ? r.length - 1 : f - 1]);
      case "Home":
        return h(r[0]);
      case "End":
        return h(r.at(-1));
      case "Escape":
      case "Tab":
        return e.preventDefault(), _(!0);
      case "ArrowLeft":
      case "ArrowRight": {
        if (o?.dataset.stop !== "group") return;
        e.preventDefault();
        const u = Array.from(
          o.querySelectorAll('[role="menuitemradio"]')
        ), Q = Math.max(
          0,
          u.findIndex(
            (S) => S.getAttribute("aria-checked") === "true"
          )
        ), z = u[(Q + (e.key === "ArrowRight" !== et(o) ? 1 : -1) + u.length) % u.length];
        z?.focus({ preventScroll: !0 }), z?.click();
        return;
      }
    }
    if (e.key === " " || !tt(e.nativeEvent)) return;
    const b = He(e.key, r.map((u) => u.dataset.label ?? ""), f);
    b >= 0 && h(r[b]);
  }
  function Xe(e) {
    if (l) {
      _(!1);
      return;
    }
    U(!0, e.detail === 0 ? "first" : "pointer");
  }
  function Ge(e) {
    e.key !== "ArrowDown" && e.key !== "ArrowUp" || (e.preventDefault(), U(!0, e.key === "ArrowDown" ? "first" : "last"));
  }
  function Je(e, r) {
    (r.offset.y > 80 || r.velocity.y > 500) && _(!0);
  }
  const Ve = x?.glide && !w ? c.spring.snappy : { duration: 0 }, D = w ? void 0 : en, ue = {
    ...ie,
    id: ae,
    role: "menu",
    "aria-labelledby": re,
    tabIndex: -1,
    onKeyDown: Qe
  }, de = /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ s(y.div, { className: a.header, variants: D, children: [
      /* @__PURE__ */ t(ge, { user: n, status: I ? A : void 0, size: "md" }),
      /* @__PURE__ */ s("div", { className: a.identity, children: [
        /* @__PURE__ */ s("div", { className: a.nameRow, children: [
          /* @__PURE__ */ t("span", { className: a.name, children: n.name }),
          n.plan && /* @__PURE__ */ t("span", { className: a.plan, children: n.plan })
        ] }),
        /* @__PURE__ */ t("span", { className: a.email, title: n.email, children: n.email })
      ] })
    ] }),
    /* @__PURE__ */ s(
      "div",
      {
        ref: j,
        className: a.list,
        onFocus: Be,
        onPointerMove: Ke,
        onPointerLeave: Ue,
        children: [
          /* @__PURE__ */ t(
            y.span,
            {
              className: a.highlight,
              "data-tone": x?.tone,
              "aria-hidden": "true",
              initial: !1,
              animate: x ? { y: x.top, height: x.height, opacity: 1 } : { opacity: 0 },
              transition: {
                default: Ve,
                opacity: { duration: w ? 0 : c.duration.instant }
              }
            }
          ),
          Z.length > 0 && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
            Z.map((e) => /* @__PURE__ */ s(
              y.button,
              {
                type: "button",
                role: "menuitem",
                tabIndex: -1,
                className: a.item,
                "data-stop": "item",
                "data-label": e.label,
                variants: D,
                onPointerMove: le,
                onClick: () => {
                  _(!0), e.onSelect?.();
                },
                children: [
                  /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: e.icon }),
                  /* @__PURE__ */ t("span", { className: a.itemLabel, children: e.label }),
                  e.keys && /* @__PURE__ */ t(we, { keys: e.keys })
                ]
              },
              e.label
            ))
          ] }),
          (d || I) && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
            I && /* @__PURE__ */ t(
              _e,
              {
                label: "Status",
                icon: /* @__PURE__ */ t(V, { status: A }),
                value: A,
                onChange: qe,
                options: be.map((e) => ({
                  ...e,
                  icon: /* @__PURE__ */ t(V, { status: e.value })
                })),
                variants: D
              }
            ),
            d && /* @__PURE__ */ t(
              _e,
              {
                label: "Theme",
                icon: /* @__PURE__ */ t(st, { "aria-hidden": "true", size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)" }),
                value: We,
                onChange: Oe,
                options: Xt,
                variants: D
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
          /* @__PURE__ */ s(
            y.button,
            {
              type: "button",
              role: "menuitem",
              tabIndex: -1,
              className: a.item,
              "data-stop": "item",
              "data-tone": "danger",
              "data-label": "Sign out",
              variants: D,
              "aria-busy": q || void 0,
              onPointerMove: le,
              onClick: je,
              children: [
                /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: q ? /* @__PURE__ */ t(
                  ct,
                  {
                    "aria-hidden": "true",
                    className: a.spinner,
                    size: "var(--pui-icon-md)",
                    strokeWidth: "var(--pui-icon-stroke, 2)"
                  }
                ) : /* @__PURE__ */ t(lt, { "aria-hidden": "true", size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)" }) }),
                /* @__PURE__ */ t("span", { className: a.itemLabel, children: /* @__PURE__ */ t(
                  nn,
                  {
                    text: q ? "Signing out" : "Sign out",
                    reduced: w
                  }
                ) }),
                ee && /* @__PURE__ */ t(we, { keys: ee })
              ]
            }
          )
        ]
      }
    )
  ] }), pe = /* @__PURE__ */ t(J, { children: l && !p && /* @__PURE__ */ t(
    y.div,
    {
      ref: N,
      ...ue,
      className: a.panel,
      "data-inline": C || void 0,
      "data-align": E,
      variants: w ? ye : Yt,
      initial: "closed",
      animate: "open",
      exit: "exit",
      children: de
    },
    "panel"
  ) }), Ye = /* @__PURE__ */ s(J, { children: [
    l && p && /* @__PURE__ */ t(
      y.div,
      {
        ...ie,
        className: a.scrim,
        "aria-hidden": "true",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: {
          duration: w ? c.duration.instant : c.duration.standard,
          ease: Ne
        },
        onClick: () => _(!0)
      },
      "scrim"
    ),
    l && p && /* @__PURE__ */ s(
      y.div,
      {
        ref: N,
        ...ue,
        className: `${a.panel} ${a.sheet}`,
        "aria-modal": "true",
        variants: w ? ye : Zt,
        initial: "closed",
        animate: "open",
        exit: "exit",
        drag: w ? !1 : "y",
        dragConstraints: { top: 0, bottom: 0 },
        dragElastic: { top: 0.04, bottom: 0.9 },
        dragMomentum: !1,
        onDragEnd: Je,
        children: [
          /* @__PURE__ */ t("span", { className: a.handle, "aria-hidden": "true" }),
          de
        ]
      },
      "sheet"
    )
  ] });
  return /* @__PURE__ */ s("span", { ref: ce, className: a.root, children: [
    /* @__PURE__ */ s(
      "button",
      {
        ref: Fe,
        id: re,
        type: "button",
        className: [a.trigger, Ie].filter(Boolean).join(" "),
        "data-state": l ? "open" : "closed",
        "data-name": te || void 0,
        "aria-haspopup": "menu",
        "aria-expanded": l,
        "aria-controls": l ? ae : void 0,
        "aria-label": `Account menu, ${n.name}${I ? `, ${Vt(A)}` : ""}`,
        onClick: Xe,
        onKeyDown: Ge,
        children: [
          /* @__PURE__ */ t(ge, { user: n, status: I ? A : void 0, size: "sm" }),
          te && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("span", { className: a.triggerName, children: n.name }),
            /* @__PURE__ */ t(
              ut,
              {
                className: a.chevron,
                size: "var(--pui-icon-md)",
                strokeWidth: "var(--pui-icon-stroke, 2)",
                "aria-hidden": "true"
              }
            )
          ] })
        ]
      }
    ),
    p ? fe(Ye, document.body) : C ? pe : oe ? fe(pe, document.body) : null
  ] });
}
export {
  V as PresenceDot,
  yn as UserMenu,
  yn as default,
  be as userStatuses
};
