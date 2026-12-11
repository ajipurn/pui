import "./toggle-group.css";
import "./pui-foundation.css";
import { jsx as d, jsxs as F } from "react/jsx-runtime";
import { createContext as L, useId as v, useRef as S, useState as x, useLayoutEffect as V, useContext as B } from "react";
import { useReducedMotion as P, LayoutGroup as q, motion as z } from "motion/react";
/* empty css                               */
import { m as H } from "./chunks/motion-tokens-CDoU2NWO.js";
const K = "_group_8sgth_6", M = "_sm_8sgth_7", O = "_item_8sgth_12", U = "_content_8sgth_24", J = "_fill_8sgth_30", a = {
  group: K,
  sm: M,
  item: O,
  content: U,
  fill: J
}, D = L(null), G = (e) => Array.from(
  e?.querySelectorAll(
    "[data-toggle-item]:not(:disabled)"
  ) ?? []
);
function Q(e) {
  const { children: u, label: k, size: w = "md", disabled: y = !1, className: I } = e, c = e.type ?? "single", p = v(), C = P() ?? !1, r = S(null), [h, b] = x(() => e.type === "multiple" ? e.defaultValue ?? [] : e.defaultValue ? [e.defaultValue] : []), f = e.value !== void 0, s = e.type === "multiple" ? e.value ?? h : f ? e.value ? [e.value] : [] : h, j = (t) => {
    if (e.type === "multiple") {
      const o = s.includes(t) ? s.filter((l) => l !== t) : [...s, t];
      f || b(o), e.onValueChange?.(o);
      return;
    }
    s[0] !== t && (f || b([t]), e.onValueChange?.(t));
  }, [m, A] = x(null), [n, N] = x([]);
  V(() => {
    const t = G(r.current).map((o) => o.dataset.value ?? "");
    N(
      (o) => o.join("\0") === t.join("\0") ? o : t
    );
  }, [u]);
  const i = (m && n.includes(m) ? m : s.find((t) => n.includes(t))) ?? n[0] ?? null, g = (t) => {
    const o = G(r.current), l = o.findIndex((E) => E === document.activeElement);
    if (l < 0) return;
    const R = o.length - 1, T = t.key === "ArrowRight" || t.key === "ArrowDown" ? l === R ? 0 : l + 1 : t.key === "ArrowLeft" || t.key === "ArrowUp" ? l === 0 ? R : l - 1 : t.key === "Home" ? 0 : t.key === "End" ? R : -1;
    T < 0 || (t.preventDefault(), o[T].focus());
  }, _ = [a.group, a[w], I].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    D.Provider,
    {
      value: {
        type: c,
        id: p,
        pressed: s,
        toggle: j,
        tabStop: i,
        setFocused: A,
        disabled: y,
        reduced: C
      },
      children: /* @__PURE__ */ d(
        "div",
        {
          ref: r,
          className: _,
          role: c === "single" ? "radiogroup" : "group",
          "aria-label": k,
          "aria-disabled": y || void 0,
          "data-type": c,
          onKeyDown: g,
          children: /* @__PURE__ */ d(q, { id: p, children: u })
        }
      )
    }
  );
}
function W({
  value: e,
  label: u,
  children: k,
  disabled: w,
  className: y,
  title: I,
  onClick: c,
  onFocus: p,
  ...C
}) {
  const r = B(D);
  if (!r)
    throw new Error("ToggleGroupItem must be used inside a ToggleGroup.");
  const {
    type: h,
    pressed: b,
    toggle: f,
    tabStop: s,
    setFocused: j,
    disabled: m,
    reduced: A
  } = r, n = b.includes(e), N = m || w, i = h === "single", g = S(null), [_, t] = x();
  return V(() => {
    i && n && g.current && t(parseFloat(getComputedStyle(g.current).borderTopLeftRadius));
  }, [i, n]), /* @__PURE__ */ F(
    "button",
    {
      ...C,
      ref: g,
      type: "button",
      className: [a.item, y].filter(Boolean).join(" "),
      "data-toggle-item": "",
      "data-value": e,
      "data-state": n ? "on" : "off",
      role: i ? "radio" : void 0,
      "aria-checked": i ? n : void 0,
      "aria-pressed": i ? void 0 : n,
      "aria-label": u,
      title: I ?? u,
      disabled: N,
      tabIndex: s === e ? 0 : -1,
      onFocus: (o) => {
        j(e), p?.(o);
      },
      onClick: (o) => {
        c?.(o), o.defaultPrevented || f(e);
      },
      children: [
        i ? n && /* @__PURE__ */ d(
          z.span,
          {
            className: a.fill,
            layoutId: "fill",
            initial: !1,
            style: _ === void 0 ? void 0 : { borderRadius: _ },
            transition: A ? { duration: 0 } : H.spring.morph,
            "aria-hidden": "true"
          }
        ) : /* @__PURE__ */ d("span", { className: a.fill, "aria-hidden": "true" }),
        /* @__PURE__ */ d("span", { className: a.content, children: k })
      ]
    }
  );
}
Q.Item = W;
export {
  Q as ToggleGroup,
  W as ToggleGroupItem,
  Q as default
};
