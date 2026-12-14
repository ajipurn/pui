import "./user-menu.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as s, Fragment as W } from "react/jsx-runtime";
import { isComposing as Ze, isRTL as et, isTypeaheadKey as tt } from "@ui-sdk/core";
import { u as nt } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as at } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as ot, useSyncExternalStore as he, useState as L, useRef as k, useEffect as X, useLayoutEffect as rt } from "react";
import { createPortal as fe } from "react-dom";
import { u as it } from "./chunks/use-reduced-motion-D6botKIT.js";
import { motion as g, AnimatePresence as J } from "motion/react";
import { IconSunMoon as st, IconLoader2 as ct, IconLogout as lt, IconChevronDown as ut, IconSun as dt, IconMoon as mt, IconDeviceDesktop as pt } from "@tabler/icons-react";
import { m as c } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { usePuiPortalProps as ht } from "./theme.js";
/* empty css                               */
const ft = "_root_1o8vs_2", gt = "_trigger_1o8vs_5", vt = "_chevron_1o8vs_9", yt = "_triggerName_1o8vs_13", _t = "_face_1o8vs_22", bt = "_portrait_1o8vs_25", wt = "_initials_1o8vs_26", kt = "_dot_1o8vs_27", Nt = "_panel_1o8vs_43", xt = "_header_1o8vs_49", St = "_identity_1o8vs_58", Lt = "_nameRow_1o8vs_60", Mt = "_name_1o8vs_60", Et = "_plan_1o8vs_62", Tt = "_email_1o8vs_81", It = "_list_1o8vs_83", At = "_separator_1o8vs_84", Ct = "_highlight_1o8vs_87", Dt = "_item_1o8vs_98", Pt = "_icon_1o8vs_99", Rt = "_itemLabel_1o8vs_102", $t = "_rise_1o8vs_103", zt = "_keys_1o8vs_107", Wt = "_key_1o8vs_107", Ht = "_row_1o8vs_110", Ft = "_rowLabel_1o8vs_111", qt = "_segments_1o8vs_115", Ot = "_thumb_1o8vs_116", jt = "_segment_1o8vs_115", Bt = "_spinner_1o8vs_123", Kt = "_scrim_1o8vs_129", Ut = "_sheet_1o8vs_131", Qt = "_handle_1o8vs_132", a = {
  root: ft,
  trigger: gt,
  chevron: vt,
  triggerName: yt,
  face: _t,
  portrait: bt,
  initials: wt,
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
}, we = [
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
    icon: /* @__PURE__ */ t(mt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
  },
  {
    value: "system",
    label: "System",
    icon: /* @__PURE__ */ t(pt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
  }
], ke = "(max-width: 639px)", Gt = (n) => {
  const r = window.matchMedia(ke);
  return r.addEventListener("change", n), () => r.removeEventListener("change", n);
}, Jt = () => () => {
}, Vt = (n) => we.find((r) => r.value === n)?.label ?? n, Y = [...c.ease.enter], Ne = [...c.ease.standard], xe = [0.4, 0, 1, 1], Yt = {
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
}, ge = {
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
  className: r
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      className: [a.dot, r].filter(Boolean).join(" "),
      "data-status": n,
      "aria-hidden": "true"
    }
  );
}
function tn({ user: n }) {
  const [r, p] = L();
  if (!n.avatarSrc || r === n.avatarSrc) {
    const v = n.name.trim().split(/\s+/).slice(0, 2).map((M) => M[0]?.toUpperCase()).join("");
    return /* @__PURE__ */ t("span", { className: `${a.portrait} ${a.initials}`, children: v });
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
      onError: () => p(n.avatarSrc)
    }
  );
}
function ve({
  user: n,
  status: r,
  size: p
}) {
  return /* @__PURE__ */ s("span", { className: a.face, "data-size": p, children: [
    /* @__PURE__ */ t(tn, { user: n }),
    r && /* @__PURE__ */ t(V, { status: r })
  ] });
}
function nn({ text: n, reduced: r }) {
  return /* @__PURE__ */ t(J, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    g.span,
    {
      className: a.rise,
      initial: r ? { opacity: 0 } : {
        opacity: 0,
        y: "0.35em",
        filter: `blur(${c.blur.subtle}px)`
      },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: r ? { opacity: 0, transition: { duration: 0 } } : {
        opacity: 0,
        y: "-0.35em",
        filter: `blur(${c.blur.subtle}px)`,
        transition: {
          duration: c.duration.fast,
          ease: Ne
        }
      },
      transition: r ? { duration: 0 } : { duration: c.duration.standard, ease: Y },
      children: n
    },
    n
  ) });
}
function ye({ keys: n }) {
  return /* @__PURE__ */ t("kbd", { className: a.keys, "aria-hidden": "true", children: n.map((r, p) => /* @__PURE__ */ t("kbd", { className: a.key, children: r }, `${r}-${p}`)) });
}
function _e({
  label: n,
  icon: r,
  value: p,
  options: v,
  onChange: M,
  variants: H
}) {
  const F = Math.max(
    0,
    v.findIndex((d) => d.value === p)
  );
  return /* @__PURE__ */ s(
    g.div,
    {
      className: a.row,
      "data-stop": "group",
      "data-label": n,
      variants: H,
      children: [
        /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: r }),
        /* @__PURE__ */ t("span", { className: a.rowLabel, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ s(
          "div",
          {
            className: a.segments,
            role: "group",
            "aria-label": n,
            style: { "--index": F, "--count": v.length },
            children: [
              /* @__PURE__ */ t("span", { className: a.thumb, "aria-hidden": "true" }),
              v.map((d) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  role: "menuitemradio",
                  tabIndex: -1,
                  "aria-checked": d.value === p,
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
const be = (n) => Array.from(n?.querySelectorAll("[data-stop]") ?? []);
function G(n) {
  if (!n) return;
  (n.dataset.stop === "group" ? n.querySelector('[aria-checked="true"]') ?? n.querySelector("button") : n)?.focus({ preventScroll: !0 });
}
function gn({
  user: n,
  status: r,
  defaultStatus: p = "available",
  onStatusChange: v,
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
  const ne = ot(), ae = `${ne}-menu`, oe = `${ne}-trigger`, re = ht(), y = it(), ie = he(
    Jt,
    () => !0,
    () => !1
  ), Ae = he(
    Gt,
    () => window.matchMedia(ke).matches,
    () => !1
  ), [Ce, De] = L(Me), [Pe, Re] = L(p), [$e, ze] = L(H), [q, se] = L(!1), [x, T] = L(null), O = k(!1), l = Le ?? Ce, I = r !== void 0 || v !== void 0, A = r ?? Pe, We = M ?? $e, ce = k(null), R = k(null), N = k(null), j = k(null), B = k(null), He = nt(l), K = k(!0), $ = k(!1), m = ie && Ae, C = !Te && !m;
  X(() => (K.current = !0, () => {
    K.current = !1;
  }), []);
  function Fe(e) {
    R.current = e, typeof P == "function" ? P(e) : P && (P.current = e);
  }
  function U(e, o = null) {
    B.current = e ? o : null, e && se($.current), T(null), De(e), Ee?.(e);
  }
  function _(e) {
    U(!1), e && R.current?.focus({ preventScroll: !0 });
  }
  X(() => {
    if (!l) return;
    const e = B.current;
    if (B.current = null, !e) return;
    const o = requestAnimationFrame(() => {
      const b = be(j.current);
      e === "first" ? G(b[0]) : e === "last" ? G(b.at(-1)) : N.current?.focus({ preventScroll: !0 });
    });
    return () => cancelAnimationFrame(o);
  }, [l, m]), rt(() => {
    if (!l || m) return;
    const e = () => {
      const o = N.current, b = R.current;
      if (!o || !b) return;
      const i = b.getBoundingClientRect(), f = o.offsetWidth, h = o.offsetHeight;
      let w, u;
      if (C) {
        const S = ce.current?.getBoundingClientRect();
        w = (S?.left ?? 0) + o.offsetLeft, u = (S?.top ?? 0) + o.offsetTop;
      } else {
        const S = E === "start" ? i.left : E === "center" ? i.left + i.width / 2 - f / 2 : i.right - f;
        w = Math.min(Math.max(12, S), window.innerWidth - f - 12);
        const pe = i.bottom + 8;
        u = pe + h > window.innerHeight - 12 && i.top - 8 - h > 12 ? i.top - 8 - h : pe, o.style.left = `${w}px`, o.style.top = `${u}px`;
      }
      const Q = i.left + Math.min(i.width, 40) / 2, z = E === "end" && i.width > 40 ? i.right - 20 - w : Q - w;
      o.style.setProperty(
        "--origin-x",
        `${Math.min(Math.max(0, z), f)}px`
      ), o.style.setProperty(
        "--origin-y",
        u < i.top ? `${h}px` : "0px"
      );
    };
    if (e(), !C)
      return window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
        window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0);
      };
  }, [l, m, C, E]), at(l && !m, N, _, R), X(() => {
    if (!l || !m) return;
    const e = document.documentElement, o = e.style.overflow;
    return e.style.overflow = "hidden", () => {
      e.style.overflow = o;
    };
  }, [l, m]);
  function qe(e) {
    Re(e), v?.(e);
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
    const o = () => {
      $.current = !1, K.current && _(!1);
    };
    e.then(o, o);
  }
  function Be(e) {
    const o = e.target instanceof HTMLElement ? e.target.closest("[data-stop]") : null;
    if (!o) {
      T(null);
      return;
    }
    T((b) => ({
      top: o.offsetTop,
      height: o.offsetHeight,
      tone: o.dataset.tone,
      glide: b !== null && O.current
    }));
  }
  function le(e) {
    e.pointerType !== "touch" && (O.current = !0, document.activeElement !== e.currentTarget && e.currentTarget.focus({ preventScroll: !0 }));
  }
  function Ke(e) {
    if (e.pointerType === "touch" || !x) return;
    const o = e.target instanceof HTMLElement ? e.target.closest('[data-stop="group"]') : null;
    !o || o.contains(document.activeElement) || (T(null), N.current?.focus({ preventScroll: !0 }));
  }
  function Ue(e) {
    e.pointerType !== "touch" && (T(null), N.current?.focus({ preventScroll: !0 }));
  }
  function Qe(e) {
    if (Ze(e)) return;
    O.current = !1;
    const o = be(j.current), i = (document.activeElement instanceof HTMLElement ? document.activeElement : null)?.closest("[data-stop]") ?? null, f = i ? o.indexOf(i) : -1, h = (u) => {
      e.preventDefault(), G(u);
    };
    switch (e.key) {
      case "ArrowDown":
        return h(o[(f + 1) % o.length]);
      case "ArrowUp":
        return h(o[f <= 0 ? o.length - 1 : f - 1]);
      case "Home":
        return h(o[0]);
      case "End":
        return h(o.at(-1));
      case "Escape":
      case "Tab":
        return e.preventDefault(), _(!0);
      case "ArrowLeft":
      case "ArrowRight": {
        if (i?.dataset.stop !== "group") return;
        e.preventDefault();
        const u = Array.from(
          i.querySelectorAll('[role="menuitemradio"]')
        ), Q = Math.max(
          0,
          u.findIndex(
            (S) => S.getAttribute("aria-checked") === "true"
          )
        ), z = u[(Q + (e.key === "ArrowRight" !== et(i) ? 1 : -1) + u.length) % u.length];
        z?.focus({ preventScroll: !0 }), z?.click();
        return;
      }
    }
    if (e.key === " " || !tt(e.nativeEvent)) return;
    const w = He(e.key, o.map((u) => u.dataset.label ?? ""), f);
    w >= 0 && h(o[w]);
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
  function Je(e, o) {
    (o.offset.y > 80 || o.velocity.y > 500) && _(!0);
  }
  const Ve = x?.glide && !y ? c.spring.snappy : { duration: 0 }, D = y ? void 0 : en, ue = {
    ...re,
    id: ae,
    role: "menu",
    "aria-labelledby": oe,
    tabIndex: -1,
    onKeyDown: Qe
  }, de = /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ s(g.div, { className: a.header, variants: D, children: [
      /* @__PURE__ */ t(ve, { user: n, status: I ? A : void 0, size: "md" }),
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
            g.span,
            {
              className: a.highlight,
              "data-tone": x?.tone,
              "aria-hidden": "true",
              initial: !1,
              animate: x ? { y: x.top, height: x.height, opacity: 1 } : { opacity: 0 },
              transition: {
                default: Ve,
                opacity: { duration: y ? 0 : c.duration.instant }
              }
            }
          ),
          Z.length > 0 && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
            Z.map((e) => /* @__PURE__ */ s(
              g.button,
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
                  e.keys && /* @__PURE__ */ t(ye, { keys: e.keys })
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
                options: we.map((e) => ({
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
            g.button,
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
                    reduced: y
                  }
                ) }),
                ee && /* @__PURE__ */ t(ye, { keys: ee })
              ]
            }
          )
        ]
      }
    )
  ] }), me = /* @__PURE__ */ t(J, { children: l && !m && /* @__PURE__ */ t(
    g.div,
    {
      ref: N,
      ...ue,
      className: a.panel,
      "data-inline": C || void 0,
      "data-align": E,
      variants: y ? ge : Yt,
      initial: "closed",
      animate: "open",
      exit: "exit",
      children: de
    },
    "panel"
  ) }), Ye = /* @__PURE__ */ s(J, { children: [
    l && m && /* @__PURE__ */ t(
      g.div,
      {
        ...re,
        className: a.scrim,
        "aria-hidden": "true",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: {
          duration: y ? c.duration.instant : c.duration.standard,
          ease: Ne
        },
        onClick: () => _(!0)
      },
      "scrim"
    ),
    l && m && /* @__PURE__ */ s(
      g.div,
      {
        ref: N,
        ...ue,
        className: `${a.panel} ${a.sheet}`,
        "aria-modal": "true",
        variants: y ? ge : Zt,
        initial: "closed",
        animate: "open",
        exit: "exit",
        drag: y ? !1 : "y",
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
        id: oe,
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
          /* @__PURE__ */ t(ve, { user: n, status: I ? A : void 0, size: "sm" }),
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
    m ? fe(Ye, document.body) : C ? me : ie ? fe(me, document.body) : null
  ] });
}
export {
  V as PresenceDot,
  gn as UserMenu,
  gn as default,
  we as userStatuses
};
