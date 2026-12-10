import "./tabs.css";
import { jsx as s, jsxs as $ } from "react/jsx-runtime";
import { createContext as j, useState as q, useId as E, useRef as w, useContext as N, useLayoutEffect as T, createElement as H, useCallback as W } from "react";
import * as C from "@radix-ui/react-tabs";
import { ChevronLeft as k, ChevronRight as I } from "lucide-react";
import { LayoutGroup as A, useReducedMotion as S, animate as O, AnimatePresence as P, motion as M } from "motion/react";
import { m as x } from "./chunks/pui-foundation-BrmobllZ.js";
const D = "_root_1ffq8_3", z = "_listShell_1ffq8_4", F = "_viewport_1ffq8_5", V = "_list_1ffq8_4", G = "_scrollButton_1ffq8_12", K = "_scrollLeft_1ffq8_13", Q = "_scrollRight_1ffq8_14", J = "_trigger_1ffq8_17", U = "_selection_1ffq8_20", X = "_triggerLabel_1ffq8_21", Y = "_content_1ffq8_23", a = {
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
}, B = j({ active: "", layoutId: "tabs", direction: 1, panelHeightRef: { current: null }, leavingRectRef: { current: null } });
function st({ value: f, defaultValue: h, onValueChange: d, className: g, ...m }) {
  const [i, p] = q(h ?? ""), [n, u] = q(1), c = f ?? i, v = E(), y = w(null), o = w(null), t = w(null);
  function r(e) {
    const l = y.current;
    t.current = l?.querySelector(':scope > [role="tabpanel"][data-state="active"]')?.getBoundingClientRect() ?? null;
    const R = l ? Array.from(l.querySelectorAll('[role="tab"][data-value]')).filter((L) => L.closest(`.${a.root}`) === l).map((L) => L.dataset.value) : [], _ = R.indexOf(c), b = R.indexOf(e);
    _ >= 0 && b >= 0 && _ !== b && u(b > _ ? 1 : -1), f === void 0 && p(e), d?.(e);
  }
  return /* @__PURE__ */ s(B.Provider, { value: { active: c, layoutId: v, direction: n, panelHeightRef: o, leavingRectRef: t }, children: /* @__PURE__ */ s(A, { id: v, children: /* @__PURE__ */ s(C.Root, { ...m, ref: y, className: [a.root, g].filter(Boolean).join(" "), value: c, onValueChange: r }) }) });
}
function it({ className: f, ...h }) {
  const { active: d } = N(B), g = S(), m = w(null), i = w(null), p = w(null), [n, u] = q({ overflow: !1, left: !1, right: !1 }), c = W(() => {
    const o = m.current, t = i.current;
    if (!o || !t) return;
    const r = Math.max(0, t.scrollWidth - t.clientWidth), e = { overflow: t.scrollWidth > o.clientWidth + 1, left: t.scrollLeft > 1, right: t.scrollLeft < r - 1 };
    u((l) => l.overflow === e.overflow && l.left === e.left && l.right === e.right ? l : e);
  }, []), v = W((o) => {
    const t = i.current;
    if (!t || !o) return;
    const r = t.getBoundingClientRect(), e = o.getBoundingClientRect(), l = Math.max(0, t.scrollWidth - t.clientWidth), R = r.left + (t.scrollLeft > 1 ? 34 : 0), _ = r.right - (t.scrollLeft < l - 1 ? 34 : 0), b = e.left < R ? e.left - R : e.right > _ ? e.right - _ : 0;
    b && t.scrollBy({ left: b, behavior: g ? "instant" : "smooth" });
  }, [g]);
  T(() => {
    const o = m.current, t = i.current, r = p.current;
    if (!o || !t || !r) return;
    const e = new ResizeObserver(c);
    return e.observe(o), e.observe(t), e.observe(r), t.addEventListener("scroll", c, { passive: !0 }), c(), () => {
      e.disconnect(), t.removeEventListener("scroll", c);
    };
  }, [c]), T(() => {
    v(p.current?.querySelector('[role="tab"][data-state="active"]') ?? null);
  }, [d, v]);
  const y = (o) => i.current?.scrollBy({ left: o * (i.current?.clientWidth ?? 0) * 0.75, behavior: g ? "instant" : "smooth" });
  return /* @__PURE__ */ $("div", { ref: m, className: a.listShell, "data-overflow": n.overflow, "data-left": n.left, "data-right": n.right, children: [
    n.overflow && /* @__PURE__ */ s("button", { type: "button", className: `${a.scrollButton} ${a.scrollLeft}`, "aria-label": "Scroll tabs left", disabled: !n.left, onClick: () => y(-1), children: /* @__PURE__ */ s(k, { width: 17, height: 17, "aria-hidden": "true" }) }),
    /* @__PURE__ */ s(M.div, { ref: i, layoutScroll: !0, className: a.viewport, onFocusCapture: (o) => {
      o.target instanceof HTMLElement && o.target.getAttribute("role") === "tab" && v(o.target);
    }, children: /* @__PURE__ */ s(C.List, { ...h, ref: p, className: [a.list, f].filter(Boolean).join(" ") }) }),
    n.overflow && /* @__PURE__ */ s("button", { type: "button", className: `${a.scrollButton} ${a.scrollRight}`, "aria-label": "Scroll tabs right", disabled: !n.right, onClick: () => y(1), children: /* @__PURE__ */ s(I, { width: 17, height: 17, "aria-hidden": "true" }) })
  ] });
}
function ct({ className: f, children: h, value: d, onMouseDown: g, ...m }) {
  const { active: i } = N(B), p = S(), n = (u) => {
    g?.(u), !u.defaultPrevented && u.button === 0 && !u.ctrlKey && u.currentTarget.focus({ focusVisible: !1 });
  };
  return /* @__PURE__ */ $(C.Trigger, { ...m, onMouseDown: n, value: d, "data-value": d, className: [a.trigger, f].filter(Boolean).join(" "), children: [
    i === d && /* @__PURE__ */ s(M.span, { className: a.selection, layoutId: "selection", layoutDependency: i, transition: p ? { duration: 0 } : x.spring.morph, "aria-hidden": "true" }),
    /* @__PURE__ */ s("span", { className: a.triggerLabel, children: h })
  ] });
}
const Z = {
  enter: (f) => ({ opacity: 0, x: f * 8 }),
  center: { opacity: 1, x: 0, transition: { opacity: { duration: x.duration.standard, ease: [...x.ease.enter] }, x: x.spring.smooth } },
  exit: (f) => ({ opacity: 0, x: f * -6, transition: { duration: x.duration.instant, ease: [...x.ease.standard] } })
}, tt = {
  enter: { opacity: 0, x: 0 },
  center: { opacity: 1, x: 0, transition: { duration: x.duration.instant } },
  exit: { opacity: 0, x: 0, transition: { duration: x.duration.instant } }
};
function at({ className: f, value: h, forceMount: d, children: g, ...m }) {
  const { active: i, direction: p, panelHeightRef: n, leavingRectRef: u } = N(B), c = S(), v = w(null), y = i === h, o = [a.content, f].filter(Boolean).join(" ");
  return T(() => {
    const t = v.current;
    if (!t || d) return;
    if (!y) {
      const b = u.current, L = t.getBoundingClientRect();
      b && (t.style.translate = `${b.left - L.left}px ${b.top - L.top}px`), t.inert = !0;
      return;
    }
    t.style.translate = "", t.inert = !1;
    const r = n.current, e = t.offsetHeight;
    let l;
    const R = () => {
      t.style.height = "", t.style.overflow = "";
    };
    r !== null && Math.abs(r - e) > 1 && !c && (e > r && (t.style.overflow = "clip"), l = O(t, { height: [r, e] }, { ...x.spring.smooth, onComplete: R })), n.current = l && r !== null ? r : e;
    const _ = new ResizeObserver(() => {
      n.current = t.offsetHeight;
    });
    return _.observe(t), () => {
      _.disconnect(), l?.stop(), R();
    };
  }, [y, c, d, n, u]), d ? /* @__PURE__ */ s(C.Content, { ...m, value: h, forceMount: !0, className: o, children: g }) : /* @__PURE__ */ s(P, { initial: !1, mode: "popLayout", custom: p, children: y && /* @__PURE__ */ H(C.Content, { ...m, key: h, value: h, forceMount: !0, asChild: !0 }, /* @__PURE__ */ s(M.div, { ref: v, className: o, custom: p, variants: c ? tt : Z, initial: "enter", animate: "center", exit: "exit", children: g })) });
}
export {
  st as Tabs,
  at as TabsContent,
  it as TabsList,
  ct as TabsTrigger
};
