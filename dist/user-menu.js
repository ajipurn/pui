import "./user-menu.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as s, Fragment as W } from "react/jsx-runtime";
import { isComposing as Ze, isRTL as et, isTypeaheadKey as tt } from "@ui-sdk/core";
import { u as nt } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as at } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as rt, useSyncExternalStore as pe, useState as L, useRef as N, useEffect as X, useLayoutEffect as ot } from "react";
import { createPortal as fe } from "react-dom";
import { u as it } from "./chunks/use-reduced-motion-D6botKIT.js";
import { motion as g, AnimatePresence as J } from "motion/react";
import { SunMoon as st, LoaderCircle as ct, LogOut as lt, ChevronDown as ut, Sun as dt, Moon as mt, Monitor as ht } from "lucide-react";
import { m as c } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { usePuiPortalProps as pt } from "./theme.js";
/* empty css                               */
const ft = "_root_7bho1_2", gt = "_trigger_7bho1_5", yt = "_chevron_7bho1_9", bt = "_triggerName_7bho1_13", _t = "_face_7bho1_22", vt = "_portrait_7bho1_25", wt = "_initials_7bho1_26", Nt = "_dot_7bho1_27", kt = "_panel_7bho1_43", xt = "_header_7bho1_49", St = "_identity_7bho1_58", Lt = "_nameRow_7bho1_60", Mt = "_name_7bho1_60", Et = "_plan_7bho1_62", Tt = "_email_7bho1_81", Ct = "_list_7bho1_83", At = "_separator_7bho1_84", Dt = "_highlight_7bho1_87", Pt = "_item_7bho1_98", Rt = "_icon_7bho1_99", $t = "_itemLabel_7bho1_101", It = "_rise_7bho1_102", zt = "_keys_7bho1_106", Wt = "_key_7bho1_106", Ht = "_row_7bho1_109", Ft = "_rowLabel_7bho1_110", Ot = "_segments_7bho1_114", qt = "_thumb_7bho1_115", jt = "_segment_7bho1_114", Bt = "_spinner_7bho1_122", Kt = "_scrim_7bho1_128", Ut = "_sheet_7bho1_130", Qt = "_handle_7bho1_131", a = {
  root: ft,
  trigger: gt,
  chevron: yt,
  triggerName: bt,
  face: _t,
  portrait: vt,
  initials: wt,
  dot: Nt,
  panel: kt,
  header: xt,
  identity: St,
  nameRow: Lt,
  name: Mt,
  plan: Et,
  email: Tt,
  list: Ct,
  separator: At,
  highlight: Dt,
  item: Pt,
  icon: Rt,
  itemLabel: $t,
  rise: It,
  keys: zt,
  key: Wt,
  row: Ht,
  rowLabel: Ft,
  segments: Ot,
  thumb: qt,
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
    icon: /* @__PURE__ */ t(dt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  },
  {
    value: "dark",
    label: "Dark",
    icon: /* @__PURE__ */ t(mt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  },
  {
    value: "system",
    label: "System",
    icon: /* @__PURE__ */ t(ht, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  }
], Ne = "(max-width: 639px)", Gt = (n) => {
  const o = window.matchMedia(Ne);
  return o.addEventListener("change", n), () => o.removeEventListener("change", n);
}, Jt = () => () => {
}, Vt = (n) => we.find((o) => o.value === n)?.label ?? n, Y = [...c.ease.enter], ke = [...c.ease.standard], xe = [0.4, 0, 1, 1], Yt = {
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
  className: o
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      className: [a.dot, o].filter(Boolean).join(" "),
      "data-status": n,
      "aria-hidden": "true"
    }
  );
}
function tn({ user: n }) {
  const [o, h] = L();
  if (!n.avatarSrc || o === n.avatarSrc) {
    const y = n.name.trim().split(/\s+/).slice(0, 2).map((M) => M[0]?.toUpperCase()).join("");
    return /* @__PURE__ */ t("span", { className: `${a.portrait} ${a.initials}`, children: y });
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
      onError: () => h(n.avatarSrc)
    }
  );
}
function ye({
  user: n,
  status: o,
  size: h
}) {
  return /* @__PURE__ */ s("span", { className: a.face, "data-size": h, children: [
    /* @__PURE__ */ t(tn, { user: n }),
    o && /* @__PURE__ */ t(V, { status: o })
  ] });
}
function nn({ text: n, reduced: o }) {
  return /* @__PURE__ */ t(J, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    g.span,
    {
      className: a.rise,
      initial: o ? { opacity: 0 } : {
        opacity: 0,
        y: "0.35em",
        filter: `blur(${c.blur.subtle}px)`
      },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: o ? { opacity: 0, transition: { duration: 0 } } : {
        opacity: 0,
        y: "-0.35em",
        filter: `blur(${c.blur.subtle}px)`,
        transition: {
          duration: c.duration.fast,
          ease: ke
        }
      },
      transition: o ? { duration: 0 } : { duration: c.duration.standard, ease: Y },
      children: n
    },
    n
  ) });
}
function be({ keys: n }) {
  return /* @__PURE__ */ t("kbd", { className: a.keys, "aria-hidden": "true", children: n.map((o, h) => /* @__PURE__ */ t("kbd", { className: a.key, children: o }, `${o}-${h}`)) });
}
function _e({
  label: n,
  icon: o,
  value: h,
  options: y,
  onChange: M,
  variants: H
}) {
  const F = Math.max(
    0,
    y.findIndex((d) => d.value === h)
  );
  return /* @__PURE__ */ s(
    g.div,
    {
      className: a.row,
      "data-stop": "group",
      "data-label": n,
      variants: H,
      children: [
        /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: o }),
        /* @__PURE__ */ t("span", { className: a.rowLabel, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ s(
          "div",
          {
            className: a.segments,
            role: "group",
            "aria-label": n,
            style: { "--index": F, "--count": y.length },
            children: [
              /* @__PURE__ */ t("span", { className: a.thumb, "aria-hidden": "true" }),
              y.map((d) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  role: "menuitemradio",
                  tabIndex: -1,
                  "aria-checked": d.value === h,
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
function gn({
  user: n,
  status: o,
  defaultStatus: h = "available",
  onStatusChange: y,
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
  ref: R,
  className: Ce
}) {
  const ne = rt(), ae = `${ne}-menu`, re = `${ne}-trigger`, oe = pt(), b = it(), ie = pe(
    Jt,
    () => !0,
    () => !1
  ), Ae = pe(
    Gt,
    () => window.matchMedia(Ne).matches,
    () => !1
  ), [De, Pe] = L(Me), [Re, $e] = L(h), [Ie, ze] = L(H), [O, se] = L(!1), [x, T] = L(null), q = N(!1), l = Le ?? De, C = o !== void 0 || y !== void 0, A = o ?? Re, We = M ?? Ie, ce = N(null), $ = N(null), k = N(null), j = N(null), B = N(null), He = nt(l), K = N(!0), I = N(!1), m = ie && Ae, D = !Te && !m;
  X(() => (K.current = !0, () => {
    K.current = !1;
  }), []);
  function Fe(e) {
    $.current = e, typeof R == "function" ? R(e) : R && (R.current = e);
  }
  function U(e, r = null) {
    B.current = e ? r : null, e && se(I.current), T(null), Pe(e), Ee?.(e);
  }
  function _(e) {
    U(!1), e && $.current?.focus({ preventScroll: !0 });
  }
  X(() => {
    if (!l) return;
    const e = B.current;
    if (B.current = null, !e) return;
    const r = requestAnimationFrame(() => {
      const v = ve(j.current);
      e === "first" ? G(v[0]) : e === "last" ? G(v.at(-1)) : k.current?.focus({ preventScroll: !0 });
    });
    return () => cancelAnimationFrame(r);
  }, [l, m]), ot(() => {
    if (!l || m) return;
    const e = () => {
      const r = k.current, v = $.current;
      if (!r || !v) return;
      const i = v.getBoundingClientRect(), f = r.offsetWidth, p = r.offsetHeight;
      let w, u;
      if (D) {
        const S = ce.current?.getBoundingClientRect();
        w = (S?.left ?? 0) + r.offsetLeft, u = (S?.top ?? 0) + r.offsetTop;
      } else {
        const S = E === "start" ? i.left : E === "center" ? i.left + i.width / 2 - f / 2 : i.right - f;
        w = Math.min(Math.max(12, S), window.innerWidth - f - 12);
        const he = i.bottom + 8;
        u = he + p > window.innerHeight - 12 && i.top - 8 - p > 12 ? i.top - 8 - p : he, r.style.left = `${w}px`, r.style.top = `${u}px`;
      }
      const Q = i.left + Math.min(i.width, 40) / 2, z = E === "end" && i.width > 40 ? i.right - 20 - w : Q - w;
      r.style.setProperty(
        "--origin-x",
        `${Math.min(Math.max(0, z), f)}px`
      ), r.style.setProperty(
        "--origin-y",
        u < i.top ? `${p}px` : "0px"
      );
    };
    if (e(), !D)
      return window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
        window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0);
      };
  }, [l, m, D, E]), at(l && !m, k, _, $), X(() => {
    if (!l || !m) return;
    const e = document.documentElement, r = e.style.overflow;
    return e.style.overflow = "hidden", () => {
      e.style.overflow = r;
    };
  }, [l, m]);
  function Oe(e) {
    $e(e), y?.(e);
  }
  function qe(e) {
    ze(e), F?.(e);
  }
  function je() {
    if (I.current) return;
    const e = Se?.();
    if (!e || typeof e.then != "function") {
      _(!0);
      return;
    }
    I.current = !0, se(!0);
    const r = () => {
      I.current = !1, K.current && _(!1);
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
      glide: v !== null && q.current
    }));
  }
  function le(e) {
    e.pointerType !== "touch" && (q.current = !0, document.activeElement !== e.currentTarget && e.currentTarget.focus({ preventScroll: !0 }));
  }
  function Ke(e) {
    if (e.pointerType === "touch" || !x) return;
    const r = e.target instanceof HTMLElement ? e.target.closest('[data-stop="group"]') : null;
    !r || r.contains(document.activeElement) || (T(null), k.current?.focus({ preventScroll: !0 }));
  }
  function Ue(e) {
    e.pointerType !== "touch" && (T(null), k.current?.focus({ preventScroll: !0 }));
  }
  function Qe(e) {
    if (Ze(e)) return;
    q.current = !1;
    const r = ve(j.current), i = (document.activeElement instanceof HTMLElement ? document.activeElement : null)?.closest("[data-stop]") ?? null, f = i ? r.indexOf(i) : -1, p = (u) => {
      e.preventDefault(), G(u);
    };
    switch (e.key) {
      case "ArrowDown":
        return p(r[(f + 1) % r.length]);
      case "ArrowUp":
        return p(r[f <= 0 ? r.length - 1 : f - 1]);
      case "Home":
        return p(r[0]);
      case "End":
        return p(r.at(-1));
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
    const w = He(e.key, r.map((u) => u.dataset.label ?? ""), f);
    w >= 0 && p(r[w]);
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
  const Ve = x?.glide && !b ? c.spring.snappy : { duration: 0 }, P = b ? void 0 : en, ue = {
    ...oe,
    id: ae,
    role: "menu",
    "aria-labelledby": re,
    tabIndex: -1,
    onKeyDown: Qe
  }, de = /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ s(g.div, { className: a.header, variants: P, children: [
      /* @__PURE__ */ t(ye, { user: n, status: C ? A : void 0, size: "md" }),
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
                opacity: { duration: b ? 0 : c.duration.instant }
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
                variants: P,
                onPointerMove: le,
                onClick: () => {
                  _(!0), e.onSelect?.();
                },
                children: [
                  /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: e.icon }),
                  /* @__PURE__ */ t("span", { className: a.itemLabel, children: e.label }),
                  e.keys && /* @__PURE__ */ t(be, { keys: e.keys })
                ]
              },
              e.label
            ))
          ] }),
          (d || C) && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
            C && /* @__PURE__ */ t(
              _e,
              {
                label: "Status",
                icon: /* @__PURE__ */ t(V, { status: A }),
                value: A,
                onChange: Oe,
                options: we.map((e) => ({
                  ...e,
                  icon: /* @__PURE__ */ t(V, { status: e.value })
                })),
                variants: P
              }
            ),
            d && /* @__PURE__ */ t(
              _e,
              {
                label: "Theme",
                icon: /* @__PURE__ */ t(st, { size: 16, strokeWidth: 1.75 }),
                value: We,
                onChange: qe,
                options: Xt,
                variants: P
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
              variants: P,
              "aria-busy": O || void 0,
              onPointerMove: le,
              onClick: je,
              children: [
                /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: O ? /* @__PURE__ */ t(
                  ct,
                  {
                    className: a.spinner,
                    size: 16,
                    strokeWidth: 1.75
                  }
                ) : /* @__PURE__ */ t(lt, { size: 16, strokeWidth: 1.75 }) }),
                /* @__PURE__ */ t("span", { className: a.itemLabel, children: /* @__PURE__ */ t(
                  nn,
                  {
                    text: O ? "Signing out" : "Sign out",
                    reduced: b
                  }
                ) }),
                ee && /* @__PURE__ */ t(be, { keys: ee })
              ]
            }
          )
        ]
      }
    )
  ] }), me = /* @__PURE__ */ t(J, { children: l && !m && /* @__PURE__ */ t(
    g.div,
    {
      ref: k,
      ...ue,
      className: a.panel,
      "data-inline": D || void 0,
      "data-align": E,
      variants: b ? ge : Yt,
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
        ...oe,
        className: a.scrim,
        "aria-hidden": "true",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: {
          duration: b ? c.duration.instant : c.duration.standard,
          ease: ke
        },
        onClick: () => _(!0)
      },
      "scrim"
    ),
    l && m && /* @__PURE__ */ s(
      g.div,
      {
        ref: k,
        ...ue,
        className: `${a.panel} ${a.sheet}`,
        "aria-modal": "true",
        variants: b ? ge : Zt,
        initial: "closed",
        animate: "open",
        exit: "exit",
        drag: b ? !1 : "y",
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
        className: [a.trigger, Ce].filter(Boolean).join(" "),
        "data-state": l ? "open" : "closed",
        "data-name": te || void 0,
        "aria-haspopup": "menu",
        "aria-expanded": l,
        "aria-controls": l ? ae : void 0,
        "aria-label": `Account menu, ${n.name}${C ? `, ${Vt(A)}` : ""}`,
        onClick: Xe,
        onKeyDown: Ge,
        children: [
          /* @__PURE__ */ t(ye, { user: n, status: C ? A : void 0, size: "sm" }),
          te && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("span", { className: a.triggerName, children: n.name }),
            /* @__PURE__ */ t(
              ut,
              {
                className: a.chevron,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            )
          ] })
        ]
      }
    ),
    m ? fe(Ye, document.body) : D ? me : ie ? fe(me, document.body) : null
  ] });
}
export {
  V as PresenceDot,
  gn as UserMenu,
  gn as default,
  we as userStatuses
};
