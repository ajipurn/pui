import "./selection-toolbar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as _ } from "react/jsx-runtime";
import { useState as w, useEffect as C, useLayoutEffect as R, useRef as L } from "react";
import { createPortal as j } from "react-dom";
import { u as z } from "./chunks/use-reduced-motion-D6botKIT.js";
import { AnimatePresence as k, motion as b, useMotionValue as T, animate as A } from "motion/react";
import { IconX as D } from "@tabler/icons-react";
import { Button as W, IconButton as K } from "./button.js";
import { m as E } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { usePuiPortalProps as V } from "./theme.js";
import { Tooltip as X } from "./tooltip.js";
/* empty css                               */
import { c as q } from "./chunks/control.module-Dnxrmv0v.js";
const F = "_bar_1i1v2_3", G = "_danger_1i1v2_35", H = "_divider_1i1v2_39", J = "_dock_1i1v2_42", Q = "_count_1i1v2_57", U = "_countSlot_1i1v2_64", Y = "_countRow_1i1v2_69", Z = "_countNumber_1i1v2_77", tt = "_digits_1i1v2_87", et = "_words_1i1v2_88", nt = "_actions_1i1v2_99", ot = "_actionIcon_1i1v2_106", it = "_clear_1i1v2_112", rt = "_srOnly_1i1v2_116", n = {
  bar: F,
  danger: G,
  divider: H,
  dock: J,
  count: Q,
  countSlot: U,
  countRow: Y,
  countNumber: Z,
  digits: tt,
  words: et,
  actions: nt,
  actionIcon: ot,
  clear: it,
  srOnly: rt
}, { duration: v, ease: h, spring: O, blur: st } = E, x = { duration: v.standard, ease: h.enter }, $ = { duration: v.fast, ease: h.standard }, y = { duration: v.instant, ease: "easeOut" }, N = `blur(${st.subtle}px)`, at = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...O.smooth,
      opacity: { duration: v.fast, ease: h.enter }
    }
  },
  // Leaves faster than it arrives: a short tween instead of the spring.
  gone: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: {
      ...$,
      opacity: { duration: v.exit, ease: h.standard }
    }
  }
}, ct = {
  hidden: { opacity: 0, y: 0, scale: 1 },
  shown: { opacity: 1, y: 0, scale: 1, transition: y },
  gone: { opacity: 0, transition: y }
}, lt = {
  enter: (t) => ({
    opacity: 0,
    filter: N,
    y: `${0.6 * t}em`
  }),
  center: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { y: O.snappy, opacity: x, filter: x }
  },
  exit: (t) => ({
    opacity: 0,
    filter: N,
    y: `${-0.6 * t}em`,
    transition: $
  })
}, dt = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: y },
  exit: { opacity: 0, transition: y }
};
function ut(t, f) {
  const [c, s] = w(null);
  return R(() => {
    if (!f) return;
    const u = () => (t && "current" in t ? t.current : t) ?? null, r = () => {
      const l = u(), d = document.documentElement.clientWidth;
      if (!l) return s({ left: 0, width: d });
      const p = l.getBoundingClientRect(), a = Math.max(0, p.left);
      s({ left: a, width: Math.max(0, Math.min(d, p.right) - a) });
    };
    r();
    const o = u(), m = o && typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
    return o && m?.observe(o), window.addEventListener("resize", r), window.addEventListener("scroll", r, { capture: !0, passive: !0 }), () => {
      m?.disconnect(), window.removeEventListener("resize", r), window.removeEventListener("scroll", r, { capture: !0 });
    };
  }, [f, t]), c;
}
function kt({
  count: t,
  actions: f,
  onClear: c,
  noun: s = "item",
  placement: u = "inline",
  anchor: r,
  size: o = "sm",
  appearance: m = "raised",
  className: l
}) {
  const d = z(), p = u === "floating", a = ut(r, p), S = V(), [I, M] = w(!1);
  C(() => M(!0), []);
  const P = (i) => {
    i.key !== "Escape" || i.defaultPrevented || (i.preventDefault(), i.stopPropagation(), c());
  }, g = /* @__PURE__ */ e(k, { initial: !1, children: t > 0 && /* @__PURE__ */ _(
    b.div,
    {
      role: "toolbar",
      "aria-label": "Selection actions",
      "aria-keyshortcuts": "Escape",
      className: [n.bar, q[o], l].filter(Boolean).join(" "),
      "data-appearance": m,
      "data-placement": u,
      "data-size": o,
      variants: d ? ct : at,
      initial: "hidden",
      animate: "shown",
      exit: "gone",
      onKeyDown: P,
      children: [
        /* @__PURE__ */ e(mt, { count: t, noun: s, reduced: d }),
        /* @__PURE__ */ e("span", { className: n.divider, "aria-hidden": "true" }),
        /* @__PURE__ */ e("div", { className: n.actions, children: f.map((i) => /* @__PURE__ */ _(
          W,
          {
            variant: i.destructive ? "ghost-danger" : "ghost",
            size: o,
            className: i.destructive ? n.danger : void 0,
            onClick: i.onClick,
            children: [
              i.icon && /* @__PURE__ */ e("span", { className: n.actionIcon, "aria-hidden": "true", children: i.icon }),
              i.label
            ]
          },
          i.label
        )) }),
        /* @__PURE__ */ e(X, { content: "Clear selection", children: /* @__PURE__ */ e(K, { variant: "ghost", size: o, className: n.clear, "aria-label": "Clear selection", onClick: c, children: /* @__PURE__ */ e(D, { size: 16, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }) }) })
      ]
    },
    "bar"
  ) });
  if (!p) return g;
  if (!I || !a) return null;
  const B = { "--_left": `${a.left}px`, "--_width": `${a.width}px` };
  return j(
    /* @__PURE__ */ e("div", { ...S, className: n.dock, style: B, "data-slot": "selection-dock", children: g }),
    document.body
  );
}
function mt({
  count: t,
  noun: f,
  reduced: c
}) {
  const [s, u] = w({ count: t, direction: 1 });
  s.count !== t && u({ count: t, direction: t > s.count ? 1 : -1 });
  const r = L(null), o = T("auto");
  return R(() => {
    let m = !1, l;
    const d = new ResizeObserver(([p]) => {
      const a = p.contentRect.width;
      if (l?.stop(), !m || c) {
        m = !0, o.jump(a);
        return;
      }
      l = A(o, a, E.spring.morph);
    });
    return d.observe(r.current), () => {
      d.disconnect(), l?.stop();
    };
  }, [c, o]), /* @__PURE__ */ _("span", { className: n.count, children: [
    /* @__PURE__ */ e(
      b.span,
      {
        className: n.countSlot,
        "aria-hidden": "true",
        style: { width: o },
        children: /* @__PURE__ */ _("span", { ref: r, className: n.countRow, children: [
          /* @__PURE__ */ e("span", { className: n.countNumber, children: /* @__PURE__ */ e(
            k,
            {
              mode: "popLayout",
              initial: !1,
              custom: s.direction,
              children: /* @__PURE__ */ e(
                b.span,
                {
                  className: n.digits,
                  custom: s.direction,
                  variants: c ? dt : lt,
                  initial: "enter",
                  animate: "center",
                  exit: "exit",
                  children: t
                },
                t
              )
            }
          ) }),
          /* @__PURE__ */ e("span", { className: n.words, children: " selected" })
        ] })
      }
    ),
    /* @__PURE__ */ e("span", { className: n.srOnly, "aria-live": "polite", children: `${t} ${f}${t === 1 ? "" : "s"} selected` })
  ] });
}
export {
  kt as SelectionToolbar
};
