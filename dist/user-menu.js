import "./user-menu.css";
import { jsx as t, jsxs as s, Fragment as H } from "react/jsx-runtime";
import { useId as et, useSyncExternalStore as ye, useState as L, useRef as _, useEffect as F, useLayoutEffect as tt } from "react";
import { createPortal as _e } from "react-dom";
import { useReducedMotion as nt, motion as b, AnimatePresence as V } from "motion/react";
import { SunMoon as rt, LoaderCircle as at, LogOut as ot, ChevronDown as it, Sun as st, Moon as ct, Monitor as lt } from "lucide-react";
import { m as c } from "./chunks/pui-foundation-BrmobllZ.js";
const ut = "_root_rqlcx_2", dt = "_trigger_rqlcx_5", mt = "_triggerName_rqlcx_10", pt = "_chevron_rqlcx_11", ht = "_face_rqlcx_19", ft = "_portrait_rqlcx_22", gt = "_initials_rqlcx_23", yt = "_dot_rqlcx_24", _t = "_panel_rqlcx_38", bt = "_header_rqlcx_44", vt = "_identity_rqlcx_45", xt = "_nameRow_rqlcx_47", wt = "_name_rqlcx_47", Nt = "_plan_rqlcx_49", kt = "_email_rqlcx_50", qt = "_list_rqlcx_52", St = "_separator_rqlcx_53", Lt = "_highlight_rqlcx_57", Mt = "_item_rqlcx_59", Et = "_icon_rqlcx_60", Tt = "_itemLabel_rqlcx_62", Ct = "_rise_rqlcx_63", At = "_keys_rqlcx_67", Dt = "_key_rqlcx_67", $t = "_row_rqlcx_70", Rt = "_rowLabel_rqlcx_71", Pt = "_segments_rqlcx_74", It = "_thumb_rqlcx_75", zt = "_segment_rqlcx_74", Wt = "_spinner_rqlcx_83", Ht = "_scrim_rqlcx_87", Ft = "_sheet_rqlcx_88", Kt = "_handle_rqlcx_89", a = {
  root: ut,
  trigger: dt,
  triggerName: mt,
  chevron: pt,
  face: ht,
  portrait: ft,
  initials: gt,
  dot: yt,
  panel: _t,
  header: bt,
  identity: vt,
  nameRow: xt,
  name: wt,
  plan: Nt,
  email: kt,
  list: qt,
  separator: St,
  highlight: Lt,
  item: Mt,
  icon: Et,
  itemLabel: Tt,
  rise: Ct,
  keys: At,
  key: Dt,
  row: $t,
  rowLabel: Rt,
  segments: Pt,
  thumb: It,
  segment: zt,
  spinner: Wt,
  scrim: Ht,
  sheet: Ft,
  handle: Kt
}, ke = [
  { value: "available", label: "Available" },
  { value: "busy", label: "Busy" },
  { value: "away", label: "Away" }
], jt = [
  {
    value: "light",
    label: "Light",
    icon: /* @__PURE__ */ t(st, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  },
  {
    value: "dark",
    label: "Dark",
    icon: /* @__PURE__ */ t(ct, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  },
  {
    value: "system",
    label: "System",
    icon: /* @__PURE__ */ t(lt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  }
], qe = "(max-width: 639px)", Bt = (n) => {
  const o = window.matchMedia(qe);
  return o.addEventListener("change", n), () => o.removeEventListener("change", n);
}, Ot = () => () => {
}, Ut = (n) => ke.find((o) => o.value === n)?.label ?? n, Z = [...c.ease.enter], Se = [...c.ease.standard], Le = [0.4, 0, 1, 1], Qt = {
  closed: { opacity: 0, scale: 0.94 },
  open: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      visualDuration: 0.3,
      bounce: 0,
      opacity: { duration: c.duration.fast, ease: Z },
      delayChildren: 0.03,
      staggerChildren: 0.016
    }
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: c.duration.instant, ease: Le }
  }
}, Xt = {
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
    transition: { duration: c.duration.standard, ease: Le }
  }
}, be = {
  closed: { opacity: 0 },
  open: { opacity: 1, transition: { duration: c.duration.instant } },
  exit: { opacity: 0, transition: { duration: c.duration.instant } }
}, Gt = {
  closed: { opacity: 0, y: 3 },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: c.duration.standard, ease: Z }
  }
};
function Y({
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
function Jt({ user: n }) {
  const [o, f] = L();
  if (!n.avatarSrc || o === n.avatarSrc) {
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
      onError: () => f(n.avatarSrc)
    }
  );
}
function ve({
  user: n,
  status: o,
  size: f
}) {
  return /* @__PURE__ */ s("span", { className: a.face, "data-size": f, children: [
    /* @__PURE__ */ t(Jt, { user: n }),
    o && /* @__PURE__ */ t(Y, { status: o })
  ] });
}
function Vt({ text: n, reduced: o }) {
  return /* @__PURE__ */ t(V, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    b.span,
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
          ease: Se
        }
      },
      transition: o ? { duration: 0 } : { duration: c.duration.standard, ease: Z },
      children: n
    },
    n
  ) });
}
function xe({ keys: n }) {
  return /* @__PURE__ */ t("kbd", { className: a.keys, "aria-hidden": "true", children: n.map((o, f) => /* @__PURE__ */ t("kbd", { className: a.key, children: o }, `${o}-${f}`)) });
}
function we({
  label: n,
  icon: o,
  value: f,
  options: v,
  onChange: M,
  variants: K
}) {
  const j = Math.max(
    0,
    v.findIndex((p) => p.value === f)
  );
  return /* @__PURE__ */ s(
    b.div,
    {
      className: a.row,
      "data-stop": "group",
      "data-label": n,
      variants: K,
      children: [
        /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: o }),
        /* @__PURE__ */ t("span", { className: a.rowLabel, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ s(
          "div",
          {
            className: a.segments,
            role: "group",
            "aria-label": n,
            style: { "--index": j, "--count": v.length },
            children: [
              /* @__PURE__ */ t("span", { className: a.thumb, "aria-hidden": "true" }),
              v.map((p) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  role: "menuitemradio",
                  tabIndex: -1,
                  "aria-checked": p.value === f,
                  "aria-label": p.label,
                  title: p.label,
                  className: a.segment,
                  onClick: () => M(p.value),
                  children: p.icon
                },
                p.value
              ))
            ]
          }
        )
      ]
    }
  );
}
const Ne = (n) => Array.from(n?.querySelectorAll("[data-stop]") ?? []);
function J(n) {
  if (!n) return;
  (n.dataset.stop === "group" ? n.querySelector('[aria-checked="true"]') ?? n.querySelector("button") : n)?.focus({ preventScroll: !0 });
}
function an({
  user: n,
  status: o,
  defaultStatus: f = "available",
  onStatusChange: v,
  theme: M,
  defaultTheme: K = "system",
  onThemeChange: j,
  showTheme: p = !0,
  items: ee = [],
  onSignOut: Me,
  signOutKeys: te,
  align: E = "end",
  showName: ne = !1,
  open: Ee,
  defaultOpen: Te = !1,
  onOpenChange: B,
  portal: Ce = !0,
  ref: $,
  className: Ae
}) {
  const re = et(), ae = `${re}-menu`, oe = `${re}-trigger`, x = !!nt(), ie = ye(
    Ot,
    () => !0,
    () => !1
  ), De = ye(
    Bt,
    () => window.matchMedia(qe).matches,
    () => !1
  ), [$e, se] = L(Te), [Re, Pe] = L(f), [Ie, ze] = L(K), [O, ce] = L(!1), [k, q] = L(null), U = _(!1), l = Ee ?? $e, T = o !== void 0 || v !== void 0, C = o ?? Re, We = M ?? Ie, le = _(null), R = _(null), w = _(null), Q = _(null), P = _(null), ue = _({ text: "", timer: 0 }), X = _(!0), I = _(!1), m = ie && De, A = !Ce && !m;
  F(() => {
    X.current = !0;
    const e = ue.current;
    return () => {
      X.current = !1, window.clearTimeout(e.timer);
    };
  }, []);
  function He(e) {
    R.current = e, typeof $ == "function" ? $(e) : $ && ($.current = e);
  }
  function G(e, r = null) {
    P.current = e ? r : null, e && ce(I.current), q(null), se(e), B?.(e);
  }
  function N(e) {
    G(!1), e && R.current?.focus({ preventScroll: !0 });
  }
  F(() => {
    if (!l) return;
    const e = P.current;
    if (P.current = null, !e) return;
    const r = requestAnimationFrame(() => {
      const h = Ne(Q.current);
      e === "first" ? J(h[0]) : e === "last" ? J(h.at(-1)) : w.current?.focus({ preventScroll: !0 });
    });
    return () => cancelAnimationFrame(r);
  }, [l, m]), tt(() => {
    if (!l || m) return;
    const e = () => {
      const r = w.current, h = R.current;
      if (!r || !h) return;
      const i = h.getBoundingClientRect(), g = r.offsetWidth, y = r.offsetHeight;
      let u, S;
      if (A) {
        const d = le.current?.getBoundingClientRect();
        u = (d?.left ?? 0) + r.offsetLeft, S = (d?.top ?? 0) + r.offsetTop;
      } else {
        const d = E === "start" ? i.left : E === "center" ? i.left + i.width / 2 - g / 2 : i.right - g;
        u = Math.min(Math.max(12, d), window.innerWidth - g - 12);
        const W = i.bottom + 8;
        S = W + y > window.innerHeight - 12 && i.top - 8 - y > 12 ? i.top - 8 - y : W, r.style.left = `${u}px`, r.style.top = `${S}px`;
      }
      const fe = i.left + Math.min(i.width, 40) / 2, z = E === "end" && i.width > 40 ? i.right - 20 - u : fe - u;
      r.style.setProperty(
        "--origin-x",
        `${Math.min(Math.max(0, z), g)}px`
      ), r.style.setProperty(
        "--origin-y",
        S < i.top ? `${y}px` : "0px"
      );
    };
    if (e(), !A)
      return window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
        window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0);
      };
  }, [l, m, A, E]), F(() => {
    if (!l || m) return;
    const e = (r) => {
      const h = r.target;
      w.current?.contains(h) || R.current?.contains(h) || (P.current = null, q(null), se(!1), B?.(!1));
    };
    return document.addEventListener("pointerdown", e, !0), () => document.removeEventListener("pointerdown", e, !0);
  }, [l, m, B]), F(() => {
    if (!l || !m) return;
    const e = document.documentElement, r = e.style.overflow;
    return e.style.overflow = "hidden", () => {
      e.style.overflow = r;
    };
  }, [l, m]);
  function Fe(e) {
    Pe(e), v?.(e);
  }
  function Ke(e) {
    ze(e), j?.(e);
  }
  function je() {
    if (I.current) return;
    const e = Me?.();
    if (!e || typeof e.then != "function") {
      N(!0);
      return;
    }
    I.current = !0, ce(!0);
    const r = () => {
      I.current = !1, X.current && N(!1);
    };
    e.then(r, r);
  }
  function Be(e) {
    const r = e.target instanceof HTMLElement ? e.target.closest("[data-stop]") : null;
    if (!r) {
      q(null);
      return;
    }
    q((h) => ({
      top: r.offsetTop,
      height: r.offsetHeight,
      tone: r.dataset.tone,
      glide: h !== null && U.current
    }));
  }
  function de(e) {
    e.pointerType !== "touch" && (U.current = !0, document.activeElement !== e.currentTarget && e.currentTarget.focus({ preventScroll: !0 }));
  }
  function Oe(e) {
    if (e.pointerType === "touch" || !k) return;
    const r = e.target instanceof HTMLElement ? e.target.closest('[data-stop="group"]') : null;
    !r || r.contains(document.activeElement) || (q(null), w.current?.focus({ preventScroll: !0 }));
  }
  function Ue(e) {
    e.pointerType !== "touch" && (q(null), w.current?.focus({ preventScroll: !0 }));
  }
  function Qe(e) {
    U.current = !1;
    const r = Ne(Q.current), i = (document.activeElement instanceof HTMLElement ? document.activeElement : null)?.closest("[data-stop]") ?? null, g = i ? r.indexOf(i) : -1, y = (d) => {
      e.preventDefault(), J(d);
    };
    switch (e.key) {
      case "ArrowDown":
        return y(r[(g + 1) % r.length]);
      case "ArrowUp":
        return y(r[g <= 0 ? r.length - 1 : g - 1]);
      case "Home":
        return y(r[0]);
      case "End":
        return y(r.at(-1));
      case "Escape":
      case "Tab":
        return e.preventDefault(), N(!0);
      case "ArrowLeft":
      case "ArrowRight": {
        if (i?.dataset.stop !== "group") return;
        e.preventDefault();
        const d = Array.from(
          i.querySelectorAll('[role="menuitemradio"]')
        ), W = Math.max(
          0,
          d.findIndex(
            (Ze) => Ze.getAttribute("aria-checked") === "true"
          )
        ), ge = d[(W + (e.key === "ArrowRight" ? 1 : -1) + d.length) % d.length];
        ge?.focus({ preventScroll: !0 }), ge?.click();
        return;
      }
    }
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || e.key === " ")
      return;
    const u = ue.current;
    window.clearTimeout(u.timer), u.text += e.key.toLowerCase(), u.timer = window.setTimeout(() => {
      u.text = "";
    }, 500);
    const S = [...r.slice(g + 1), ...r.slice(0, g + 1)], z = (u.text.length > 1 && i?.dataset.label?.toLowerCase().startsWith(u.text) ? [i] : S).find(
      (d) => d.dataset.label?.toLowerCase().startsWith(u.text)
    );
    z && y(z);
  }
  function Xe(e) {
    if (l) {
      N(!1);
      return;
    }
    G(!0, e.detail === 0 ? "first" : "pointer");
  }
  function Ge(e) {
    e.key !== "ArrowDown" && e.key !== "ArrowUp" || (e.preventDefault(), G(!0, e.key === "ArrowDown" ? "first" : "last"));
  }
  function Je(e, r) {
    (r.offset.y > 80 || r.velocity.y > 500) && N(!0);
  }
  const Ve = k?.glide && !x ? c.spring.snappy : { duration: 0 }, D = x ? void 0 : Gt, me = {
    id: ae,
    role: "menu",
    "aria-labelledby": oe,
    tabIndex: -1,
    onKeyDown: Qe
  }, pe = /* @__PURE__ */ s(H, { children: [
    /* @__PURE__ */ s(b.div, { className: a.header, variants: D, children: [
      /* @__PURE__ */ t(ve, { user: n, status: T ? C : void 0, size: "md" }),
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
        ref: Q,
        className: a.list,
        onFocus: Be,
        onPointerMove: Oe,
        onPointerLeave: Ue,
        children: [
          /* @__PURE__ */ t(
            b.span,
            {
              className: a.highlight,
              "data-tone": k?.tone,
              "aria-hidden": "true",
              initial: !1,
              animate: k ? { y: k.top, height: k.height, opacity: 1 } : { opacity: 0 },
              transition: {
                default: Ve,
                opacity: { duration: x ? 0 : c.duration.instant }
              }
            }
          ),
          ee.length > 0 && /* @__PURE__ */ s(H, { children: [
            /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
            ee.map((e) => /* @__PURE__ */ s(
              b.button,
              {
                type: "button",
                role: "menuitem",
                tabIndex: -1,
                className: a.item,
                "data-stop": "item",
                "data-label": e.label,
                variants: D,
                onPointerMove: de,
                onClick: () => {
                  N(!0), e.onSelect?.();
                },
                children: [
                  /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: e.icon }),
                  /* @__PURE__ */ t("span", { className: a.itemLabel, children: e.label }),
                  e.keys && /* @__PURE__ */ t(xe, { keys: e.keys })
                ]
              },
              e.label
            ))
          ] }),
          (p || T) && /* @__PURE__ */ s(H, { children: [
            /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
            T && /* @__PURE__ */ t(
              we,
              {
                label: "Status",
                icon: /* @__PURE__ */ t(Y, { status: C }),
                value: C,
                onChange: Fe,
                options: ke.map((e) => ({
                  ...e,
                  icon: /* @__PURE__ */ t(Y, { status: e.value })
                })),
                variants: D
              }
            ),
            p && /* @__PURE__ */ t(
              we,
              {
                label: "Theme",
                icon: /* @__PURE__ */ t(rt, { size: 16, strokeWidth: 1.75 }),
                value: We,
                onChange: Ke,
                options: jt,
                variants: D
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
          /* @__PURE__ */ s(
            b.button,
            {
              type: "button",
              role: "menuitem",
              tabIndex: -1,
              className: a.item,
              "data-stop": "item",
              "data-tone": "danger",
              "data-label": "Sign out",
              variants: D,
              "aria-busy": O || void 0,
              onPointerMove: de,
              onClick: je,
              children: [
                /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: O ? /* @__PURE__ */ t(
                  at,
                  {
                    className: a.spinner,
                    size: 16,
                    strokeWidth: 1.75
                  }
                ) : /* @__PURE__ */ t(ot, { size: 16, strokeWidth: 1.75 }) }),
                /* @__PURE__ */ t("span", { className: a.itemLabel, children: /* @__PURE__ */ t(
                  Vt,
                  {
                    text: O ? "Signing out" : "Sign out",
                    reduced: x
                  }
                ) }),
                te && /* @__PURE__ */ t(xe, { keys: te })
              ]
            }
          )
        ]
      }
    )
  ] }), he = /* @__PURE__ */ t(V, { children: l && !m && /* @__PURE__ */ t(
    b.div,
    {
      ref: w,
      ...me,
      className: a.panel,
      "data-inline": A || void 0,
      "data-align": E,
      variants: x ? be : Qt,
      initial: "closed",
      animate: "open",
      exit: "exit",
      children: pe
    },
    "panel"
  ) }), Ye = /* @__PURE__ */ s(V, { children: [
    l && m && /* @__PURE__ */ t(
      b.div,
      {
        className: a.scrim,
        "aria-hidden": "true",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: {
          duration: x ? c.duration.instant : c.duration.standard,
          ease: Se
        },
        onClick: () => N(!0)
      },
      "scrim"
    ),
    l && m && /* @__PURE__ */ s(
      b.div,
      {
        ref: w,
        ...me,
        className: `${a.panel} ${a.sheet}`,
        "aria-modal": "true",
        variants: x ? be : Xt,
        initial: "closed",
        animate: "open",
        exit: "exit",
        drag: x ? !1 : "y",
        dragConstraints: { top: 0, bottom: 0 },
        dragElastic: { top: 0.04, bottom: 0.9 },
        dragMomentum: !1,
        onDragEnd: Je,
        children: [
          /* @__PURE__ */ t("span", { className: a.handle, "aria-hidden": "true" }),
          pe
        ]
      },
      "sheet"
    )
  ] });
  return /* @__PURE__ */ s("span", { ref: le, className: a.root, children: [
    /* @__PURE__ */ s(
      "button",
      {
        ref: He,
        id: oe,
        type: "button",
        className: [a.trigger, Ae].filter(Boolean).join(" "),
        "data-state": l ? "open" : "closed",
        "data-name": ne || void 0,
        "aria-haspopup": "menu",
        "aria-expanded": l,
        "aria-controls": l ? ae : void 0,
        "aria-label": `Account menu, ${n.name}${T ? `, ${Ut(C)}` : ""}`,
        onClick: Xe,
        onKeyDown: Ge,
        children: [
          /* @__PURE__ */ t(ve, { user: n, status: T ? C : void 0, size: "sm" }),
          ne && /* @__PURE__ */ s(H, { children: [
            /* @__PURE__ */ t("span", { className: a.triggerName, children: n.name }),
            /* @__PURE__ */ t(
              it,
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
    m ? _e(Ye, document.body) : A ? he : ie ? _e(he, document.body) : null
  ] });
}
export {
  Y as PresenceDot,
  an as UserMenu,
  an as default,
  ke as userStatuses
};
