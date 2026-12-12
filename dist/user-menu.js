import "./user-menu.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as s, Fragment as W } from "react/jsx-runtime";
import { isComposing as Ye, isRTL as Ze, isTypeaheadKey as et } from "@ui-sdk/core";
import { u as tt } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as nt } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as at, useSyncExternalStore as he, useState as L, useRef as N, useEffect as X, useLayoutEffect as rt } from "react";
import { createPortal as pe } from "react-dom";
import { useReducedMotion as ot, motion as g, AnimatePresence as J } from "motion/react";
import { SunMoon as it, LoaderCircle as st, LogOut as ct, ChevronDown as lt, Sun as ut, Moon as dt, Monitor as mt } from "lucide-react";
import { m as c } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const ht = "_root_7bho1_2", pt = "_trigger_7bho1_5", ft = "_chevron_7bho1_9", gt = "_triggerName_7bho1_13", yt = "_face_7bho1_22", bt = "_portrait_7bho1_25", _t = "_initials_7bho1_26", vt = "_dot_7bho1_27", wt = "_panel_7bho1_43", Nt = "_header_7bho1_49", kt = "_identity_7bho1_58", xt = "_nameRow_7bho1_60", St = "_name_7bho1_60", Lt = "_plan_7bho1_62", Mt = "_email_7bho1_81", Et = "_list_7bho1_83", Tt = "_separator_7bho1_84", Ct = "_highlight_7bho1_87", At = "_item_7bho1_98", Dt = "_icon_7bho1_99", Rt = "_itemLabel_7bho1_101", $t = "_rise_7bho1_102", It = "_keys_7bho1_106", Pt = "_key_7bho1_106", zt = "_row_7bho1_109", Wt = "_rowLabel_7bho1_110", Ht = "_segments_7bho1_114", Ft = "_thumb_7bho1_115", Ot = "_segment_7bho1_114", qt = "_spinner_7bho1_122", jt = "_scrim_7bho1_128", Bt = "_sheet_7bho1_130", Kt = "_handle_7bho1_131", a = {
  root: ht,
  trigger: pt,
  chevron: ft,
  triggerName: gt,
  face: yt,
  portrait: bt,
  initials: _t,
  dot: vt,
  panel: wt,
  header: Nt,
  identity: kt,
  nameRow: xt,
  name: St,
  plan: Lt,
  email: Mt,
  list: Et,
  separator: Tt,
  highlight: Ct,
  item: At,
  icon: Dt,
  itemLabel: Rt,
  rise: $t,
  keys: It,
  key: Pt,
  row: zt,
  rowLabel: Wt,
  segments: Ht,
  thumb: Ft,
  segment: Ot,
  spinner: qt,
  scrim: jt,
  sheet: Bt,
  handle: Kt
}, ve = [
  { value: "available", label: "Available" },
  { value: "busy", label: "Busy" },
  { value: "away", label: "Away" }
], Ut = [
  {
    value: "light",
    label: "Light",
    icon: /* @__PURE__ */ t(ut, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  },
  {
    value: "dark",
    label: "Dark",
    icon: /* @__PURE__ */ t(dt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  },
  {
    value: "system",
    label: "System",
    icon: /* @__PURE__ */ t(mt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
  }
], we = "(max-width: 639px)", Qt = (n) => {
  const o = window.matchMedia(we);
  return o.addEventListener("change", n), () => o.removeEventListener("change", n);
}, Xt = () => () => {
}, Gt = (n) => ve.find((o) => o.value === n)?.label ?? n, Y = [...c.ease.enter], Ne = [...c.ease.standard], ke = [0.4, 0, 1, 1], Jt = {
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
    transition: { duration: c.duration.instant, ease: ke }
  }
}, Vt = {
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
    transition: { duration: c.duration.standard, ease: ke }
  }
}, fe = {
  closed: { opacity: 0 },
  open: { opacity: 1, transition: { duration: c.duration.instant } },
  exit: { opacity: 0, transition: { duration: c.duration.instant } }
}, Yt = {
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
function Zt({ user: n }) {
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
function ge({
  user: n,
  status: o,
  size: h
}) {
  return /* @__PURE__ */ s("span", { className: a.face, "data-size": h, children: [
    /* @__PURE__ */ t(Zt, { user: n }),
    o && /* @__PURE__ */ t(V, { status: o })
  ] });
}
function en({ text: n, reduced: o }) {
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
          ease: Ne
        }
      },
      transition: o ? { duration: 0 } : { duration: c.duration.standard, ease: Y },
      children: n
    },
    n
  ) });
}
function ye({ keys: n }) {
  return /* @__PURE__ */ t("kbd", { className: a.keys, "aria-hidden": "true", children: n.map((o, h) => /* @__PURE__ */ t("kbd", { className: a.key, children: o }, `${o}-${h}`)) });
}
function be({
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
const _e = (n) => Array.from(n?.querySelectorAll("[data-stop]") ?? []);
function G(n) {
  if (!n) return;
  (n.dataset.stop === "group" ? n.querySelector('[aria-checked="true"]') ?? n.querySelector("button") : n)?.focus({ preventScroll: !0 });
}
function mn({
  user: n,
  status: o,
  defaultStatus: h = "available",
  onStatusChange: y,
  theme: M,
  defaultTheme: H = "system",
  onThemeChange: F,
  showTheme: d = !0,
  items: Z = [],
  onSignOut: xe,
  signOutKeys: ee,
  align: E = "end",
  showName: te = !1,
  open: Se,
  defaultOpen: Le = !1,
  onOpenChange: Me,
  portal: Ee = !0,
  ref: $,
  className: Te
}) {
  const ne = at(), ae = `${ne}-menu`, re = `${ne}-trigger`, b = !!ot(), oe = he(
    Xt,
    () => !0,
    () => !1
  ), Ce = he(
    Qt,
    () => window.matchMedia(we).matches,
    () => !1
  ), [Ae, De] = L(Le), [Re, $e] = L(h), [Ie, Pe] = L(H), [O, ie] = L(!1), [x, T] = L(null), q = N(!1), l = Se ?? Ae, C = o !== void 0 || y !== void 0, A = o ?? Re, ze = M ?? Ie, se = N(null), I = N(null), k = N(null), j = N(null), B = N(null), We = tt(l), K = N(!0), P = N(!1), m = oe && Ce, D = !Ee && !m;
  X(() => (K.current = !0, () => {
    K.current = !1;
  }), []);
  function He(e) {
    I.current = e, typeof $ == "function" ? $(e) : $ && ($.current = e);
  }
  function U(e, r = null) {
    B.current = e ? r : null, e && ie(P.current), T(null), De(e), Me?.(e);
  }
  function _(e) {
    U(!1), e && I.current?.focus({ preventScroll: !0 });
  }
  X(() => {
    if (!l) return;
    const e = B.current;
    if (B.current = null, !e) return;
    const r = requestAnimationFrame(() => {
      const v = _e(j.current);
      e === "first" ? G(v[0]) : e === "last" ? G(v.at(-1)) : k.current?.focus({ preventScroll: !0 });
    });
    return () => cancelAnimationFrame(r);
  }, [l, m]), rt(() => {
    if (!l || m) return;
    const e = () => {
      const r = k.current, v = I.current;
      if (!r || !v) return;
      const i = v.getBoundingClientRect(), f = r.offsetWidth, p = r.offsetHeight;
      let w, u;
      if (D) {
        const S = se.current?.getBoundingClientRect();
        w = (S?.left ?? 0) + r.offsetLeft, u = (S?.top ?? 0) + r.offsetTop;
      } else {
        const S = E === "start" ? i.left : E === "center" ? i.left + i.width / 2 - f / 2 : i.right - f;
        w = Math.min(Math.max(12, S), window.innerWidth - f - 12);
        const me = i.bottom + 8;
        u = me + p > window.innerHeight - 12 && i.top - 8 - p > 12 ? i.top - 8 - p : me, r.style.left = `${w}px`, r.style.top = `${u}px`;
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
  }, [l, m, D, E]), nt(l && !m, k, _, I), X(() => {
    if (!l || !m) return;
    const e = document.documentElement, r = e.style.overflow;
    return e.style.overflow = "hidden", () => {
      e.style.overflow = r;
    };
  }, [l, m]);
  function Fe(e) {
    $e(e), y?.(e);
  }
  function Oe(e) {
    Pe(e), F?.(e);
  }
  function qe() {
    if (P.current) return;
    const e = xe?.();
    if (!e || typeof e.then != "function") {
      _(!0);
      return;
    }
    P.current = !0, ie(!0);
    const r = () => {
      P.current = !1, K.current && _(!1);
    };
    e.then(r, r);
  }
  function je(e) {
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
  function ce(e) {
    e.pointerType !== "touch" && (q.current = !0, document.activeElement !== e.currentTarget && e.currentTarget.focus({ preventScroll: !0 }));
  }
  function Be(e) {
    if (e.pointerType === "touch" || !x) return;
    const r = e.target instanceof HTMLElement ? e.target.closest('[data-stop="group"]') : null;
    !r || r.contains(document.activeElement) || (T(null), k.current?.focus({ preventScroll: !0 }));
  }
  function Ke(e) {
    e.pointerType !== "touch" && (T(null), k.current?.focus({ preventScroll: !0 }));
  }
  function Ue(e) {
    if (Ye(e)) return;
    q.current = !1;
    const r = _e(j.current), i = (document.activeElement instanceof HTMLElement ? document.activeElement : null)?.closest("[data-stop]") ?? null, f = i ? r.indexOf(i) : -1, p = (u) => {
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
        ), z = u[(Q + (e.key === "ArrowRight" !== Ze(i) ? 1 : -1) + u.length) % u.length];
        z?.focus({ preventScroll: !0 }), z?.click();
        return;
      }
    }
    if (e.key === " " || !et(e.nativeEvent)) return;
    const w = We(e.key, r.map((u) => u.dataset.label ?? ""), f);
    w >= 0 && p(r[w]);
  }
  function Qe(e) {
    if (l) {
      _(!1);
      return;
    }
    U(!0, e.detail === 0 ? "first" : "pointer");
  }
  function Xe(e) {
    e.key !== "ArrowDown" && e.key !== "ArrowUp" || (e.preventDefault(), U(!0, e.key === "ArrowDown" ? "first" : "last"));
  }
  function Ge(e, r) {
    (r.offset.y > 80 || r.velocity.y > 500) && _(!0);
  }
  const Je = x?.glide && !b ? c.spring.snappy : { duration: 0 }, R = b ? void 0 : Yt, le = {
    id: ae,
    role: "menu",
    "aria-labelledby": re,
    tabIndex: -1,
    onKeyDown: Ue
  }, ue = /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ s(g.div, { className: a.header, variants: R, children: [
      /* @__PURE__ */ t(ge, { user: n, status: C ? A : void 0, size: "md" }),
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
        onFocus: je,
        onPointerMove: Be,
        onPointerLeave: Ke,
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
                default: Je,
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
                variants: R,
                onPointerMove: ce,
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
          (d || C) && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("div", { className: a.separator, role: "separator" }),
            C && /* @__PURE__ */ t(
              be,
              {
                label: "Status",
                icon: /* @__PURE__ */ t(V, { status: A }),
                value: A,
                onChange: Fe,
                options: ve.map((e) => ({
                  ...e,
                  icon: /* @__PURE__ */ t(V, { status: e.value })
                })),
                variants: R
              }
            ),
            d && /* @__PURE__ */ t(
              be,
              {
                label: "Theme",
                icon: /* @__PURE__ */ t(it, { size: 16, strokeWidth: 1.75 }),
                value: ze,
                onChange: Oe,
                options: Ut,
                variants: R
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
              variants: R,
              "aria-busy": O || void 0,
              onPointerMove: ce,
              onClick: qe,
              children: [
                /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: O ? /* @__PURE__ */ t(
                  st,
                  {
                    className: a.spinner,
                    size: 16,
                    strokeWidth: 1.75
                  }
                ) : /* @__PURE__ */ t(ct, { size: 16, strokeWidth: 1.75 }) }),
                /* @__PURE__ */ t("span", { className: a.itemLabel, children: /* @__PURE__ */ t(
                  en,
                  {
                    text: O ? "Signing out" : "Sign out",
                    reduced: b
                  }
                ) }),
                ee && /* @__PURE__ */ t(ye, { keys: ee })
              ]
            }
          )
        ]
      }
    )
  ] }), de = /* @__PURE__ */ t(J, { children: l && !m && /* @__PURE__ */ t(
    g.div,
    {
      ref: k,
      ...le,
      className: a.panel,
      "data-inline": D || void 0,
      "data-align": E,
      variants: b ? fe : Jt,
      initial: "closed",
      animate: "open",
      exit: "exit",
      children: ue
    },
    "panel"
  ) }), Ve = /* @__PURE__ */ s(J, { children: [
    l && m && /* @__PURE__ */ t(
      g.div,
      {
        className: a.scrim,
        "aria-hidden": "true",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: {
          duration: b ? c.duration.instant : c.duration.standard,
          ease: Ne
        },
        onClick: () => _(!0)
      },
      "scrim"
    ),
    l && m && /* @__PURE__ */ s(
      g.div,
      {
        ref: k,
        ...le,
        className: `${a.panel} ${a.sheet}`,
        "aria-modal": "true",
        variants: b ? fe : Vt,
        initial: "closed",
        animate: "open",
        exit: "exit",
        drag: b ? !1 : "y",
        dragConstraints: { top: 0, bottom: 0 },
        dragElastic: { top: 0.04, bottom: 0.9 },
        dragMomentum: !1,
        onDragEnd: Ge,
        children: [
          /* @__PURE__ */ t("span", { className: a.handle, "aria-hidden": "true" }),
          ue
        ]
      },
      "sheet"
    )
  ] });
  return /* @__PURE__ */ s("span", { ref: se, className: a.root, children: [
    /* @__PURE__ */ s(
      "button",
      {
        ref: He,
        id: re,
        type: "button",
        className: [a.trigger, Te].filter(Boolean).join(" "),
        "data-state": l ? "open" : "closed",
        "data-name": te || void 0,
        "aria-haspopup": "menu",
        "aria-expanded": l,
        "aria-controls": l ? ae : void 0,
        "aria-label": `Account menu, ${n.name}${C ? `, ${Gt(A)}` : ""}`,
        onClick: Qe,
        onKeyDown: Xe,
        children: [
          /* @__PURE__ */ t(ge, { user: n, status: C ? A : void 0, size: "sm" }),
          te && /* @__PURE__ */ s(W, { children: [
            /* @__PURE__ */ t("span", { className: a.triggerName, children: n.name }),
            /* @__PURE__ */ t(
              lt,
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
    m ? pe(Ve, document.body) : D ? de : oe ? pe(de, document.body) : null
  ] });
}
export {
  V as PresenceDot,
  mn as UserMenu,
  mn as default,
  ve as userStatuses
};
