import "./pagination.css";
import "./pui-foundation.css";
import { jsx as o, jsxs as L } from "react/jsx-runtime";
import { useRef as w, useState as _, useLayoutEffect as A } from "react";
import { ChevronLeft as H, ChevronRight as T } from "lucide-react";
import { useReducedMotion as W, useMotionValue as R, motion as $, AnimatePresence as q, animate as N } from "motion/react";
/* empty css                               */
import { m as e } from "./chunks/motion-tokens-CDoU2NWO.js";
const D = "_nav_1hzvm_2", E = "_mark_1hzvm_6", O = "_step_1hzvm_10", m = {
  nav: D,
  mark: E,
  step: O
}, P = 1e3 / 9, V = {
  enter: (r) => ({ opacity: 0, x: `${P * r}%` }),
  center: { opacity: 1, x: "0%" },
  exit: (r) => ({
    opacity: 0,
    x: `${-P * r}%`,
    transition: {
      x: e.spring.smooth,
      opacity: {
        duration: e.duration.instant,
        ease: [...e.ease.standard]
      }
    }
  })
};
function J({
  page: r,
  pageCount: z,
  onPageChange: p,
  label: f = "Pagination"
}) {
  const s = W() ?? !1, h = w(null), l = R(0), u = R(0), a = Math.max(0, Math.floor(z)), n = a > 0 ? Math.min(Math.max(1, Math.floor(r)), a) : 0, i = a > 0 ? Math.max(1, Math.min(a - 4, n - 2)) : 1, [v, S] = _(i), [y, j] = _(0);
  v !== i && (j(i - v), S(i));
  const C = Array.from(
    { length: Math.min(a, 5) },
    (t, c) => i + c
  );
  return A(() => {
    const t = h.current, c = t?.querySelector("[aria-current='page']");
    if (!t || !c) return;
    const x = (d) => {
      const k = c.offsetLeft, M = c.offsetTop;
      if (d || s) {
        l.jump(k), u.jump(M);
        return;
      }
      N(l, k, e.spring.morph), N(u, M, e.spring.morph);
    };
    x(!("markReady" in t.dataset)), t.dataset.markReady = "";
    let g = `${t.offsetWidth}x${t.offsetHeight}`;
    const b = new ResizeObserver(() => {
      const d = `${t.offsetWidth}x${t.offsetHeight}`;
      d !== g && (g = d, x(!0));
    });
    return b.observe(t), () => b.disconnect();
  }, [n, i, a, s, l, u]), a ? /* @__PURE__ */ L("nav", { ref: h, className: m.nav, "aria-label": f, children: [
    /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: m.step,
        onClick: () => p(n - 1),
        disabled: n <= 1,
        "aria-label": "Previous page",
        children: /* @__PURE__ */ o(H, { width: 16, height: 16, "aria-hidden": "true" })
      }
    ),
    /* @__PURE__ */ o(
      $.span,
      {
        "aria-hidden": "true",
        className: m.mark,
        style: { x: l, y: u }
      }
    ),
    /* @__PURE__ */ o(q, { mode: "popLayout", initial: !1, custom: y, children: C.map((t) => /* @__PURE__ */ o(
      $.button,
      {
        type: "button",
        onClick: () => p(t),
        "aria-label": `Page ${t}`,
        "aria-current": n === t ? "page" : void 0,
        layout: s ? !1 : "position",
        layoutDependency: i,
        custom: y,
        variants: V,
        initial: s ? !1 : "enter",
        animate: "center",
        exit: s ? void 0 : "exit",
        transition: s ? { duration: 0 } : {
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
    /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: m.step,
        onClick: () => p(n + 1),
        disabled: n >= a,
        "aria-label": "Next page",
        children: /* @__PURE__ */ o(T, { width: 16, height: 16, "aria-hidden": "true" })
      }
    )
  ] }) : /* @__PURE__ */ o("nav", { className: m.nav, "aria-label": f });
}
export {
  J as Pagination
};
