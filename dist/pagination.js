import "./pagination.css";
import { jsx as n, jsxs as L } from "react/jsx-runtime";
import { useRef as z, useState as _, useLayoutEffect as A } from "react";
import { ChevronLeft as H, ChevronRight as T } from "lucide-react";
import { useReducedMotion as W, useMotionValue as R, motion as $, AnimatePresence as q, animate as w } from "motion/react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
const D = "_nav_w8vdd_2", E = "_mark_w8vdd_6", O = "_step_w8vdd_10", d = {
  nav: D,
  mark: E,
  step: O
}, N = 1e3 / 9, V = {
  enter: (r) => ({ opacity: 0, x: `${N * r}%` }),
  center: { opacity: 1, x: "0%" },
  exit: (r) => ({
    opacity: 0,
    x: `${-N * r}%`,
    transition: {
      x: e.spring.smooth,
      opacity: {
        duration: e.duration.instant,
        ease: [...e.ease.standard]
      }
    }
  })
};
function I({
  page: r,
  pageCount: P,
  onPageChange: p,
  label: f = "Pagination"
}) {
  const i = W() ?? !1, h = z(null), l = R(0), u = R(0), a = Math.max(0, Math.floor(P)), o = a > 0 ? Math.min(Math.max(1, Math.floor(r)), a) : 0, s = a > 0 ? Math.max(1, Math.min(a - 4, o - 2)) : 1, [v, S] = _(s), [y, j] = _(0);
  v !== s && (j(s - v), S(s));
  const C = Array.from(
    { length: Math.min(a, 5) },
    (t, c) => s + c
  );
  return A(() => {
    const t = h.current, c = t?.querySelector("[aria-current='page']");
    if (!t || !c) return;
    const x = (m) => {
      const k = c.offsetLeft, M = c.offsetTop;
      if (m || i) {
        l.jump(k), u.jump(M);
        return;
      }
      w(l, k, e.spring.morph), w(u, M, e.spring.morph);
    };
    x(!("markReady" in t.dataset)), t.dataset.markReady = "";
    let g = `${t.offsetWidth}x${t.offsetHeight}`;
    const b = new ResizeObserver(() => {
      const m = `${t.offsetWidth}x${t.offsetHeight}`;
      m !== g && (g = m, x(!0));
    });
    return b.observe(t), () => b.disconnect();
  }, [o, s, a, i, l, u]), a ? /* @__PURE__ */ L("nav", { ref: h, className: d.nav, "aria-label": f, children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: d.step,
        onClick: () => p(o - 1),
        disabled: o <= 1,
        "aria-label": "Previous page",
        children: /* @__PURE__ */ n(H, { width: 16, height: 16, "aria-hidden": "true" })
      }
    ),
    /* @__PURE__ */ n(
      $.span,
      {
        "aria-hidden": "true",
        className: d.mark,
        style: { x: l, y: u }
      }
    ),
    /* @__PURE__ */ n(q, { mode: "popLayout", initial: !1, custom: y, children: C.map((t) => /* @__PURE__ */ n(
      $.button,
      {
        type: "button",
        onClick: () => p(t),
        "aria-label": `Page ${t}`,
        "aria-current": o === t ? "page" : void 0,
        layout: i ? !1 : "position",
        layoutDependency: s,
        custom: y,
        variants: V,
        initial: i ? !1 : "enter",
        animate: "center",
        exit: i ? void 0 : "exit",
        transition: i ? { duration: 0 } : {
          x: e.spring.smooth,
          layout: e.spring.smooth,
          opacity: {
            duration: e.duration.standard,
            ease: [...e.ease.enter]
          }
        },
        children: t
      },
      t
    )) }),
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: d.step,
        onClick: () => p(o + 1),
        disabled: o >= a,
        "aria-label": "Next page",
        children: /* @__PURE__ */ n(T, { width: 16, height: 16, "aria-hidden": "true" })
      }
    )
  ] }) : /* @__PURE__ */ n("nav", { className: d.nav, "aria-label": f });
}
export {
  I as Pagination
};
