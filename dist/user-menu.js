import "./user-menu.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as s, Fragment as F } from "react/jsx-runtime";
import { useId as et, useSyncExternalStore as ye, useState as M, useRef as _, useEffect as q, useLayoutEffect as tt } from "react";
import { createPortal as _e } from "react-dom";
import { useReducedMotion as nt, motion as b, AnimatePresence as V } from "motion/react";
import { SunMoon as at, LoaderCircle as rt, LogOut as ot, ChevronDown as it, Sun as st, Moon as ct, Monitor as lt } from "lucide-react";
/* empty css                               */
import { m as c } from "./chunks/motion-tokens-CDoU2NWO.js";
const ut = "_root_a3c59_2", dt = "_trigger_a3c59_5", mt = "_triggerName_a3c59_10", pt = "_chevron_a3c59_11", ht = "_face_a3c59_19", ft = "_portrait_a3c59_22", gt = "_initials_a3c59_23", yt = "_dot_a3c59_24", _t = "_panel_a3c59_39", bt = "_header_a3c59_45", vt = "_identity_a3c59_46", wt = "_nameRow_a3c59_48", xt = "_name_a3c59_48", Nt = "_plan_a3c59_50", kt = "_email_a3c59_51", St = "_list_a3c59_53", Lt = "_separator_a3c59_54", Mt = "_highlight_a3c59_58", Et = "_item_a3c59_60", Tt = "_icon_a3c59_61", Ct = "_itemLabel_a3c59_63", At = "_rise_a3c59_64", Dt = "_keys_a3c59_68", $t = "_key_a3c59_68", Rt = "_row_a3c59_71", Pt = "_rowLabel_a3c59_72", It = "_segments_a3c59_76", zt = "_thumb_a3c59_77", Wt = "_segment_a3c59_76", Ht = "_spinner_a3c59_85", Ft = "_scrim_a3c59_89", qt = "_sheet_a3c59_91", Kt = "_handle_a3c59_92", r = {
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
  nameRow: wt,
  name: xt,
  plan: Nt,
  email: kt,
  list: St,
  separator: Lt,
  highlight: Mt,
  item: Et,
  icon: Tt,
  itemLabel: Ct,
  rise: At,
  keys: Dt,
  key: $t,
  row: Rt,
  rowLabel: Pt,
  segments: It,
  thumb: zt,
  segment: Wt,
  spinner: Ht,
  scrim: Ft,
  sheet: qt,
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
], Se = "(max-width: 639px)", Bt = (n) => {
  const o = window.matchMedia(Se);
  return o.addEventListener("change", n), () => o.removeEventListener("change", n);
}, Ot = () => () => {
}, Ut = (n) => ke.find((o) => o.value === n)?.label ?? n, Z = [...c.ease.enter], Le = [...c.ease.standard], Me = [0.4, 0, 1, 1], Qt = {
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
    transition: { duration: c.duration.instant, ease: Me }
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
    transition: { duration: c.duration.standard, ease: Me }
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
      className: [r.dot, o].filter(Boolean).join(" "),
      "data-status": n,
      "aria-hidden": "true"
    }
  );
}
function Jt({ user: n }) {
  const [o, f] = M();
  if (!n.avatarSrc || o === n.avatarSrc) {
    const v = n.name.trim().split(/\s+/).slice(0, 2).map((E) => E[0]?.toUpperCase()).join("");
    return /* @__PURE__ */ t("span", { className: `${r.portrait} ${r.initials}`, children: v });
  }
  return /* @__PURE__ */ t(
    "img",
    {
      className: r.portrait,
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
  return /* @__PURE__ */ s("span", { className: r.face, "data-size": f, children: [
    /* @__PURE__ */ t(Jt, { user: n }),
    o && /* @__PURE__ */ t(Y, { status: o })
  ] });
}
function Vt({ text: n, reduced: o }) {
  return /* @__PURE__ */ t(V, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    b.span,
    {
      className: r.rise,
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
          ease: Le
        }
      },
      transition: o ? { duration: 0 } : { duration: c.duration.standard, ease: Z },
      children: n
    },
    n
  ) });
}
function we({ keys: n }) {
  return /* @__PURE__ */ t("kbd", { className: r.keys, "aria-hidden": "true", children: n.map((o, f) => /* @__PURE__ */ t("kbd", { className: r.key, children: o }, `${o}-${f}`)) });
}
function xe({
  label: n,
  icon: o,
  value: f,
  options: v,
  onChange: E,
  variants: K
}) {
  const j = Math.max(
    0,
    v.findIndex((p) => p.value === f)
  );
  return /* @__PURE__ */ s(
    b.div,
    {
      className: r.row,
      "data-stop": "group",
      "data-label": n,
      variants: K,
      children: [
        /* @__PURE__ */ t("span", { className: r.icon, "aria-hidden": "true", children: o }),
        /* @__PURE__ */ t("span", { className: r.rowLabel, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ s(
          "div",
          {
            className: r.segments,
            role: "group",
            "aria-label": n,
            style: { "--index": j, "--count": v.length },
            children: [
              /* @__PURE__ */ t("span", { className: r.thumb, "aria-hidden": "true" }),
              v.map((p) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  role: "menuitemradio",
                  tabIndex: -1,
                  "aria-checked": p.value === f,
                  "aria-label": p.label,
                  title: p.label,
                  className: r.segment,
                  onClick: () => E(p.value),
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
function on({
  user: n,
  status: o,
  defaultStatus: f = "available",
  onStatusChange: v,
  theme: E,
  defaultTheme: K = "system",
  onThemeChange: j,
  showTheme: p = !0,
  items: ee = [],
  onSignOut: Ee,
  signOutKeys: te,
  align: T = "end",
  showName: ne = !1,
  open: Te,
  defaultOpen: Ce = !1,
  onOpenChange: B,
  portal: Ae = !0,
  ref: R,
  className: De
}) {
  const ae = et(), re = `${ae}-menu`, oe = `${ae}-trigger`, w = !!nt(), ie = ye(
    Ot,
    () => !0,
    () => !1
  ), $e = ye(
    Bt,
    () => window.matchMedia(Se).matches,
    () => !1
  ), [Re, se] = M(Ce), [Pe, Ie] = M(f), [ze, We] = M(K), [O, ce] = M(!1), [k, S] = M(null), U = _(!1), l = Te ?? Re, C = o !== void 0 || v !== void 0, A = o ?? Pe, He = E ?? ze, le = _(null), P = _(null), x = _(null), Q = _(null), I = _(null), ue = _({ text: "", timer: 0 }), X = _(!0), z = _(!1), m = ie && $e, D = !Ae && !m;
  q(() => {
    X.current = !0;
    const e = ue.current;
    return () => {
      X.current = !1, window.clearTimeout(e.timer);
    };
  }, []);
  function Fe(e) {
    P.current = e, typeof R == "function" ? R(e) : R && (R.current = e);
  }
  function G(e, a = null) {
    I.current = e ? a : null, e && ce(z.current), S(null), se(e), B?.(e);
  }
  function N(e) {
    G(!1), e && P.current?.focus({ preventScroll: !0 });
  }
  q(() => {
    if (!l) return;
    const e = I.current;
    if (I.current = null, !e) return;
    const a = requestAnimationFrame(() => {
      const h = Ne(Q.current);
      e === "first" ? J(h[0]) : e === "last" ? J(h.at(-1)) : x.current?.focus({ preventScroll: !0 });
    });
    return () => cancelAnimationFrame(a);
  }, [l, m]), tt(() => {
    if (!l || m) return;
    const e = () => {
      const a = x.current, h = P.current;
      if (!a || !h) return;
      const i = h.getBoundingClientRect(), g = a.offsetWidth, y = a.offsetHeight;
      let u, L;
      if (D) {
        const d = le.current?.getBoundingClientRect();
        u = (d?.left ?? 0) + a.offsetLeft, L = (d?.top ?? 0) + a.offsetTop;
      } else {
        const d = T === "start" ? i.left : T === "center" ? i.left + i.width / 2 - g / 2 : i.right - g;
        u = Math.min(Math.max(12, d), window.innerWidth - g - 12);
        const H = i.bottom + 8;
        L = H + y > window.innerHeight - 12 && i.top - 8 - y > 12 ? i.top - 8 - y : H, a.style.left = `${u}px`, a.style.top = `${L}px`;
      }
      const fe = i.left + Math.min(i.width, 40) / 2, W = T === "end" && i.width > 40 ? i.right - 20 - u : fe - u;
      a.style.setProperty(
        "--origin-x",
        `${Math.min(Math.max(0, W), g)}px`
      ), a.style.setProperty(
        "--origin-y",
        L < i.top ? `${y}px` : "0px"
      );
    };
    if (e(), !D)
      return window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
        window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0);
      };
  }, [l, m, D, T]), q(() => {
    if (!l || m) return;
    const e = (a) => {
      const h = a.target;
      x.current?.contains(h) || P.current?.contains(h) || (I.current = null, S(null), se(!1), B?.(!1));
    };
    return document.addEventListener("pointerdown", e, !0), () => document.removeEventListener("pointerdown", e, !0);
  }, [l, m, B]), q(() => {
    if (!l || !m) return;
    const e = document.documentElement, a = e.style.overflow;
    return e.style.overflow = "hidden", () => {
      e.style.overflow = a;
    };
  }, [l, m]);
  function qe(e) {
    Ie(e), v?.(e);
  }
  function Ke(e) {
    We(e), j?.(e);
  }
  function je() {
    if (z.current) return;
    const e = Ee?.();
    if (!e || typeof e.then != "function") {
      N(!0);
      return;
    }
    z.current = !0, ce(!0);
    const a = () => {
      z.current = !1, X.current && N(!1);
    };
    e.then(a, a);
  }
  function Be(e) {
    const a = e.target instanceof HTMLElement ? e.target.closest("[data-stop]") : null;
    if (!a) {
      S(null);
      return;
    }
    S((h) => ({
      top: a.offsetTop,
      height: a.offsetHeight,
      tone: a.dataset.tone,
      glide: h !== null && U.current
    }));
  }
  function de(e) {
    e.pointerType !== "touch" && (U.current = !0, document.activeElement !== e.currentTarget && e.currentTarget.focus({ preventScroll: !0 }));
  }
  function Oe(e) {
    if (e.pointerType === "touch" || !k) return;
    const a = e.target instanceof HTMLElement ? e.target.closest('[data-stop="group"]') : null;
    !a || a.contains(document.activeElement) || (S(null), x.current?.focus({ preventScroll: !0 }));
  }
  function Ue(e) {
    e.pointerType !== "touch" && (S(null), x.current?.focus({ preventScroll: !0 }));
  }
  function Qe(e) {
    U.current = !1;
    const a = Ne(Q.current), i = (document.activeElement instanceof HTMLElement ? document.activeElement : null)?.closest("[data-stop]") ?? null, g = i ? a.indexOf(i) : -1, y = (d) => {
      e.preventDefault(), J(d);
    };
    switch (e.key) {
      case "ArrowDown":
        return y(a[(g + 1) % a.length]);
      case "ArrowUp":
        return y(a[g <= 0 ? a.length - 1 : g - 1]);
      case "Home":
        return y(a[0]);
      case "End":
        return y(a.at(-1));
      case "Escape":
      case "Tab":
        return e.preventDefault(), N(!0);
      case "ArrowLeft":
      case "ArrowRight": {
        if (i?.dataset.stop !== "group") return;
        e.preventDefault();
        const d = Array.from(
          i.querySelectorAll('[role="menuitemradio"]')
        ), H = Math.max(
          0,
          d.findIndex(
            (Ze) => Ze.getAttribute("aria-checked") === "true"
          )
        ), ge = d[(H + (e.key === "ArrowRight" ? 1 : -1) + d.length) % d.length];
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
    const L = [...a.slice(g + 1), ...a.slice(0, g + 1)], W = (u.text.length > 1 && i?.dataset.label?.toLowerCase().startsWith(u.text) ? [i] : L).find(
      (d) => d.dataset.label?.toLowerCase().startsWith(u.text)
    );
    W && y(W);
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
  function Je(e, a) {
    (a.offset.y > 80 || a.velocity.y > 500) && N(!0);
  }
  const Ve = k?.glide && !w ? c.spring.snappy : { duration: 0 }, $ = w ? void 0 : Gt, me = {
    id: re,
    role: "menu",
    "aria-labelledby": oe,
    tabIndex: -1,
    onKeyDown: Qe
  }, pe = /* @__PURE__ */ s(F, { children: [
    /* @__PURE__ */ s(b.div, { className: r.header, variants: $, children: [
      /* @__PURE__ */ t(ve, { user: n, status: C ? A : void 0, size: "md" }),
      /* @__PURE__ */ s("div", { className: r.identity, children: [
        /* @__PURE__ */ s("div", { className: r.nameRow, children: [
          /* @__PURE__ */ t("span", { className: r.name, children: n.name }),
          n.plan && /* @__PURE__ */ t("span", { className: r.plan, children: n.plan })
        ] }),
        /* @__PURE__ */ t("span", { className: r.email, title: n.email, children: n.email })
      ] })
    ] }),
    /* @__PURE__ */ s(
      "div",
      {
        ref: Q,
        className: r.list,
        onFocus: Be,
        onPointerMove: Oe,
        onPointerLeave: Ue,
        children: [
          /* @__PURE__ */ t(
            b.span,
            {
              className: r.highlight,
              "data-tone": k?.tone,
              "aria-hidden": "true",
              initial: !1,
              animate: k ? { y: k.top, height: k.height, opacity: 1 } : { opacity: 0 },
              transition: {
                default: Ve,
                opacity: { duration: w ? 0 : c.duration.instant }
              }
            }
          ),
          ee.length > 0 && /* @__PURE__ */ s(F, { children: [
            /* @__PURE__ */ t("div", { className: r.separator, role: "separator" }),
            ee.map((e) => /* @__PURE__ */ s(
              b.button,
              {
                type: "button",
                role: "menuitem",
                tabIndex: -1,
                className: r.item,
                "data-stop": "item",
                "data-label": e.label,
                variants: $,
                onPointerMove: de,
                onClick: () => {
                  N(!0), e.onSelect?.();
                },
                children: [
                  /* @__PURE__ */ t("span", { className: r.icon, "aria-hidden": "true", children: e.icon }),
                  /* @__PURE__ */ t("span", { className: r.itemLabel, children: e.label }),
                  e.keys && /* @__PURE__ */ t(we, { keys: e.keys })
                ]
              },
              e.label
            ))
          ] }),
          (p || C) && /* @__PURE__ */ s(F, { children: [
            /* @__PURE__ */ t("div", { className: r.separator, role: "separator" }),
            C && /* @__PURE__ */ t(
              xe,
              {
                label: "Status",
                icon: /* @__PURE__ */ t(Y, { status: A }),
                value: A,
                onChange: qe,
                options: ke.map((e) => ({
                  ...e,
                  icon: /* @__PURE__ */ t(Y, { status: e.value })
                })),
                variants: $
              }
            ),
            p && /* @__PURE__ */ t(
              xe,
              {
                label: "Theme",
                icon: /* @__PURE__ */ t(at, { size: 16, strokeWidth: 1.75 }),
                value: He,
                onChange: Ke,
                options: jt,
                variants: $
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: r.separator, role: "separator" }),
          /* @__PURE__ */ s(
            b.button,
            {
              type: "button",
              role: "menuitem",
              tabIndex: -1,
              className: r.item,
              "data-stop": "item",
              "data-tone": "danger",
              "data-label": "Sign out",
              variants: $,
              "aria-busy": O || void 0,
              onPointerMove: de,
              onClick: je,
              children: [
                /* @__PURE__ */ t("span", { className: r.icon, "aria-hidden": "true", children: O ? /* @__PURE__ */ t(
                  rt,
                  {
                    className: r.spinner,
                    size: 16,
                    strokeWidth: 1.75
                  }
                ) : /* @__PURE__ */ t(ot, { size: 16, strokeWidth: 1.75 }) }),
                /* @__PURE__ */ t("span", { className: r.itemLabel, children: /* @__PURE__ */ t(
                  Vt,
                  {
                    text: O ? "Signing out" : "Sign out",
                    reduced: w
                  }
                ) }),
                te && /* @__PURE__ */ t(we, { keys: te })
              ]
            }
          )
        ]
      }
    )
  ] }), he = /* @__PURE__ */ t(V, { children: l && !m && /* @__PURE__ */ t(
    b.div,
    {
      ref: x,
      ...me,
      className: r.panel,
      "data-inline": D || void 0,
      "data-align": T,
      variants: w ? be : Qt,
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
        className: r.scrim,
        "aria-hidden": "true",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: {
          duration: w ? c.duration.instant : c.duration.standard,
          ease: Le
        },
        onClick: () => N(!0)
      },
      "scrim"
    ),
    l && m && /* @__PURE__ */ s(
      b.div,
      {
        ref: x,
        ...me,
        className: `${r.panel} ${r.sheet}`,
        "aria-modal": "true",
        variants: w ? be : Xt,
        initial: "closed",
        animate: "open",
        exit: "exit",
        drag: w ? !1 : "y",
        dragConstraints: { top: 0, bottom: 0 },
        dragElastic: { top: 0.04, bottom: 0.9 },
        dragMomentum: !1,
        onDragEnd: Je,
        children: [
          /* @__PURE__ */ t("span", { className: r.handle, "aria-hidden": "true" }),
          pe
        ]
      },
      "sheet"
    )
  ] });
  return /* @__PURE__ */ s("span", { ref: le, className: r.root, children: [
    /* @__PURE__ */ s(
      "button",
      {
        ref: Fe,
        id: oe,
        type: "button",
        className: [r.trigger, De].filter(Boolean).join(" "),
        "data-state": l ? "open" : "closed",
        "data-name": ne || void 0,
        "aria-haspopup": "menu",
        "aria-expanded": l,
        "aria-controls": l ? re : void 0,
        "aria-label": `Account menu, ${n.name}${C ? `, ${Ut(A)}` : ""}`,
        onClick: Xe,
        onKeyDown: Ge,
        children: [
          /* @__PURE__ */ t(ve, { user: n, status: C ? A : void 0, size: "sm" }),
          ne && /* @__PURE__ */ s(F, { children: [
            /* @__PURE__ */ t("span", { className: r.triggerName, children: n.name }),
            /* @__PURE__ */ t(
              it,
              {
                className: r.chevron,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            )
          ] })
        ]
      }
    ),
    m ? _e(Ye, document.body) : D ? he : ie ? _e(he, document.body) : null
  ] });
}
export {
  Y as PresenceDot,
  on as UserMenu,
  on as default,
  ke as userStatuses
};
