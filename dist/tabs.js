import "./tabs.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as W } from "react/jsx-runtime";
import { createContext as $, useState as k, useId as j, useRef as R, useContext as T, useLayoutEffect as B, createElement as E, useCallback as M } from "react";
import * as L from "@radix-ui/react-tabs";
import { ChevronLeft as H, ChevronRight as I } from "lucide-react";
import { LayoutGroup as A, useReducedMotion as N, animate as O, AnimatePresence as P, motion as S } from "motion/react";
/* empty css                               */
import { m as q } from "./chunks/motion-tokens-CDoU2NWO.js";
const D = "_root_qdbkq_3", z = "_listShell_qdbkq_4", F = "_viewport_qdbkq_5", V = "_list_qdbkq_4", G = "_scrollButton_qdbkq_13", K = "_scrollLeft_qdbkq_14", Q = "_scrollRight_qdbkq_15", J = "_trigger_qdbkq_18", U = "_selection_qdbkq_21", X = "_triggerLabel_qdbkq_22", Y = "_content_qdbkq_24", a = {
  root: D,
  listShell: z,
  viewport: F,
  list: V,
  scrollButton: G,
  scrollLeft: K,
  scrollRight: Q,
  trigger: J,
  selection: U,
  triggerLabel: X,
  content: Y
}, C = $({ active: "", layoutId: "tabs", direction: 1, panelHeightRef: { current: null }, leavingRectRef: { current: null } });
function it({ value: u, defaultValue: h, onValueChange: d, className: g, ...m }) {
  const [i, b] = k(h ?? ""), [n, f] = k(1), c = u ?? i, v = j(), y = R(null), o = R(null), t = R(null);
  function r(e) {
    const l = y.current;
    t.current = l?.querySelector(':scope > [role="tabpanel"][data-state="active"]')?.getBoundingClientRect() ?? null;
    const x = l ? Array.from(l.querySelectorAll('[role="tab"][data-value]')).filter((w) => w.closest(`.${a.root}`) === l).map((w) => w.dataset.value) : [], _ = x.indexOf(c), p = x.indexOf(e);
    _ >= 0 && p >= 0 && _ !== p && f(p > _ ? 1 : -1), u === void 0 && b(e), d?.(e);
  }
  return /* @__PURE__ */ s(C.Provider, { value: { active: c, layoutId: v, direction: n, panelHeightRef: o, leavingRectRef: t }, children: /* @__PURE__ */ s(A, { id: v, children: /* @__PURE__ */ s(L.Root, { ...m, ref: y, className: [a.root, g].filter(Boolean).join(" "), value: c, onValueChange: r }) }) });
}
function ct({ className: u, ...h }) {
  const { active: d } = T(C), g = N(), m = R(null), i = R(null), b = R(null), [n, f] = k({ overflow: !1, left: !1, right: !1 }), c = M(() => {
    const o = m.current, t = i.current;
    if (!o || !t) return;
    const r = Math.max(0, t.scrollWidth - t.clientWidth), e = { overflow: t.scrollWidth > o.clientWidth + 1, left: t.scrollLeft > 1, right: t.scrollLeft < r - 1 };
    f((l) => l.overflow === e.overflow && l.left === e.left && l.right === e.right ? l : e);
  }, []), v = M((o) => {
    const t = i.current;
    if (!t || !o) return;
    const r = t.getBoundingClientRect(), e = o.getBoundingClientRect(), l = Math.max(0, t.scrollWidth - t.clientWidth), x = r.left + (t.scrollLeft > 1 ? 34 : 0), _ = r.right - (t.scrollLeft < l - 1 ? 34 : 0), p = e.left < x ? e.left - x : e.right > _ ? e.right - _ : 0;
    p && t.scrollBy({ left: p, behavior: g ? "instant" : "smooth" });
  }, [g]);
  B(() => {
    const o = m.current, t = i.current, r = b.current;
    if (!o || !t || !r) return;
    const e = new ResizeObserver(c);
    return e.observe(o), e.observe(t), e.observe(r), t.addEventListener("scroll", c, { passive: !0 }), c(), () => {
      e.disconnect(), t.removeEventListener("scroll", c);
    };
  }, [c]), B(() => {
    v(b.current?.querySelector('[role="tab"][data-state="active"]') ?? null);
  }, [d, v]);
  const y = (o) => i.current?.scrollBy({ left: o * (i.current?.clientWidth ?? 0) * 0.75, behavior: g ? "instant" : "smooth" });
  return /* @__PURE__ */ W("div", { ref: m, className: a.listShell, "data-overflow": n.overflow, "data-left": n.left, "data-right": n.right, children: [
    n.overflow && /* @__PURE__ */ s("button", { type: "button", className: `${a.scrollButton} ${a.scrollLeft}`, "aria-label": "Scroll tabs left", disabled: !n.left, onClick: () => y(-1), children: /* @__PURE__ */ s(H, { width: 17, height: 17, "aria-hidden": "true" }) }),
    /* @__PURE__ */ s(S.div, { ref: i, layoutScroll: !0, className: a.viewport, onFocusCapture: (o) => {
      o.target instanceof HTMLElement && o.target.getAttribute("role") === "tab" && v(o.target);
    }, children: /* @__PURE__ */ s(L.List, { ...h, ref: b, className: [a.list, u].filter(Boolean).join(" ") }) }),
    n.overflow && /* @__PURE__ */ s("button", { type: "button", className: `${a.scrollButton} ${a.scrollRight}`, "aria-label": "Scroll tabs right", disabled: !n.right, onClick: () => y(1), children: /* @__PURE__ */ s(I, { width: 17, height: 17, "aria-hidden": "true" }) })
  ] });
}
function at({ className: u, children: h, value: d, onMouseDown: g, ...m }) {
  const { active: i } = T(C), b = N(), n = (f) => {
    g?.(f), !f.defaultPrevented && f.button === 0 && !f.ctrlKey && f.currentTarget.focus({ focusVisible: !1 });
  };
  return /* @__PURE__ */ W(L.Trigger, { ...m, onMouseDown: n, value: d, "data-value": d, className: [a.trigger, u].filter(Boolean).join(" "), children: [
    i === d && /* @__PURE__ */ s(S.span, { className: a.selection, layoutId: "selection", layoutDependency: i, transition: b ? { duration: 0 } : q.spring.morph, "aria-hidden": "true" }),
    /* @__PURE__ */ s("span", { className: a.triggerLabel, children: h })
  ] });
}
const Z = {
  enter: (u) => ({ opacity: 0, x: u * 8 }),
  center: { opacity: 1, x: 0, transition: { opacity: { duration: q.duration.standard, ease: [...q.ease.enter] }, x: q.spring.smooth } },
  exit: (u) => ({ opacity: 0, x: u * -6, transition: { duration: q.duration.instant, ease: [...q.ease.standard] } })
}, tt = {
  enter: { opacity: 0, x: 0 },
  center: { opacity: 1, x: 0, transition: { duration: q.duration.instant } },
  exit: { opacity: 0, x: 0, transition: { duration: q.duration.instant } }
};
function ut({ className: u, value: h, forceMount: d, children: g, ...m }) {
  const { active: i, direction: b, panelHeightRef: n, leavingRectRef: f } = T(C), c = N(), v = R(null), y = i === h, o = [a.content, u].filter(Boolean).join(" ");
  return B(() => {
    const t = v.current;
    if (!t || d) return;
    if (!y) {
      const p = f.current, w = t.getBoundingClientRect();
      p && (t.style.translate = `${p.left - w.left}px ${p.top - w.top}px`), t.inert = !0;
      return;
    }
    t.style.translate = "", t.inert = !1;
    const r = n.current, e = t.offsetHeight;
    let l;
    const x = () => {
      t.style.height = "", t.style.overflow = "";
    };
    r !== null && Math.abs(r - e) > 1 && !c && (e > r && (t.style.overflow = "clip"), l = O(t, { height: [r, e] }, { ...q.spring.smooth, onComplete: x })), n.current = l && r !== null ? r : e;
    const _ = new ResizeObserver(() => {
      n.current = t.offsetHeight;
    });
    return _.observe(t), () => {
      _.disconnect(), l?.stop(), x();
    };
  }, [y, c, d, n, f]), d ? /* @__PURE__ */ s(L.Content, { ...m, value: h, forceMount: !0, className: o, children: g }) : /* @__PURE__ */ s(P, { initial: !1, mode: "popLayout", custom: b, children: y && /* @__PURE__ */ E(L.Content, { ...m, key: h, value: h, forceMount: !0, asChild: !0 }, /* @__PURE__ */ s(S.div, { ref: v, className: o, custom: b, variants: c ? tt : Z, initial: "enter", animate: "center", exit: "exit", children: g })) });
}
export {
  it as Tabs,
  ut as TabsContent,
  ct as TabsList,
  at as TabsTrigger
};
