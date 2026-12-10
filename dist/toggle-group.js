import "./toggle-group.css";
import { jsx as c, jsxs as R } from "react/jsx-runtime";
import { createContext as S, useId as F, useRef as L, useState as N, useLayoutEffect as B, useContext as P } from "react";
import { useReducedMotion as q, LayoutGroup as v, motion as z } from "motion/react";
import { m as H } from "./chunks/pui-foundation-BrmobllZ.js";
const K = "_group_1yelb_4", M = "_sm_1yelb_5", O = "_md_1yelb_1", U = "_item_1yelb_11", J = "_content_1yelb_23", Q = "_fill_1yelb_29", d = {
  group: K,
  sm: M,
  md: O,
  item: U,
  content: J,
  fill: Q
}, V = S(null), T = (e) => Array.from(
  e?.querySelectorAll(
    "[data-toggle-item]:not(:disabled)"
  ) ?? []
);
function W(e) {
  const { children: u, label: h, size: x = "md", disabled: y = !1, className: k } = e, f = e.type ?? "single", b = F(), w = q() ?? !1, i = L(null), [_, p] = N(() => e.type === "multiple" ? e.defaultValue ?? [] : e.defaultValue ? [e.defaultValue] : []), m = e.value !== void 0, n = e.type === "multiple" ? e.value ?? _ : m ? e.value ? [e.value] : [] : _, I = (t) => {
    if (e.type === "multiple") {
      const o = n.includes(t) ? n.filter((s) => s !== t) : [...n, t];
      m || p(o), e.onValueChange?.(o);
      return;
    }
    n[0] !== t && (m || p([t]), e.onValueChange?.(t));
  }, [g, j] = N(null), [l, A] = N([]);
  B(() => {
    const t = T(i.current).map((o) => o.dataset.value ?? "");
    A(
      (o) => o.join("\0") === t.join("\0") ? o : t
    );
  }, [u]);
  const a = (g && l.includes(g) ? g : n.find((t) => l.includes(t))) ?? l[0] ?? null, r = (t) => {
    const o = T(i.current), s = o.findIndex((E) => E === document.activeElement);
    if (s < 0) return;
    const C = o.length - 1, G = t.key === "ArrowRight" || t.key === "ArrowDown" ? s === C ? 0 : s + 1 : t.key === "ArrowLeft" || t.key === "ArrowUp" ? s === 0 ? C : s - 1 : t.key === "Home" ? 0 : t.key === "End" ? C : -1;
    G < 0 || (t.preventDefault(), o[G].focus());
  }, D = [d.group, d[x], k].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    V.Provider,
    {
      value: {
        type: f,
        id: b,
        pressed: n,
        toggle: I,
        tabStop: a,
        setFocused: j,
        disabled: y,
        reduced: w
      },
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: i,
          className: D,
          role: f === "single" ? "radiogroup" : "group",
          "aria-label": h,
          "aria-disabled": y || void 0,
          "data-type": f,
          onKeyDown: r,
          children: /* @__PURE__ */ c(v, { id: b, children: u })
        }
      )
    }
  );
}
function X({
  value: e,
  label: u,
  children: h,
  disabled: x,
  className: y,
  title: k,
  onClick: f,
  onFocus: b,
  ...w
}) {
  const i = P(V);
  if (!i)
    throw new Error("ToggleGroupItem must be used inside a ToggleGroup.");
  const {
    type: _,
    pressed: p,
    toggle: m,
    tabStop: n,
    setFocused: I,
    disabled: g,
    reduced: j
  } = i, l = p.includes(e), A = g || x, a = _ === "single";
  return /* @__PURE__ */ R(
    "button",
    {
      ...w,
      type: "button",
      className: [d.item, y].filter(Boolean).join(" "),
      "data-toggle-item": "",
      "data-value": e,
      "data-state": l ? "on" : "off",
      role: a ? "radio" : void 0,
      "aria-checked": a ? l : void 0,
      "aria-pressed": a ? void 0 : l,
      "aria-label": u,
      title: k ?? u,
      disabled: A,
      tabIndex: n === e ? 0 : -1,
      onFocus: (r) => {
        I(e), b?.(r);
      },
      onClick: (r) => {
        f?.(r), r.defaultPrevented || m(e);
      },
      children: [
        a ? l && /* @__PURE__ */ c(
          z.span,
          {
            className: d.fill,
            layoutId: "fill",
            initial: !1,
            style: { borderRadius: 15 },
            transition: j ? { duration: 0 } : H.spring.morph,
            "aria-hidden": "true"
          }
        ) : /* @__PURE__ */ c("span", { className: d.fill, "aria-hidden": "true" }),
        /* @__PURE__ */ c("span", { className: d.content, children: h })
      ]
    }
  );
}
W.Item = X;
export {
  W as ToggleGroup,
  X as ToggleGroupItem,
  W as default
};
