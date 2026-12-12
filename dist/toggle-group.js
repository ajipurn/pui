import "./toggle-group.css";
import "./pui-foundation.css";
import { jsx as a, jsxs as F } from "react/jsx-runtime";
import { f as k } from "./chunks/keyboard-CWo-RCLL.js";
import { createContext as L, useId as A, useRef as T, useState as h, useLayoutEffect as R, useContext as B } from "react";
import { useReducedMotion as D, LayoutGroup as E, motion as P } from "motion/react";
import { m as q } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const z = "_group_1rwfs_5", K = "_sm_1rwfs_6", M = "_item_1rwfs_9", O = "_content_1rwfs_21", H = "_fill_1rwfs_27", r = {
  group: z,
  sm: K,
  item: M,
  content: O,
  fill: H
}, S = L(null), N = (e) => Array.from(
  e?.querySelectorAll(
    "[data-toggle-item]:not(:disabled)"
  ) ?? []
);
function J(e) {
  const { children: d, label: x, size: w = "md", disabled: g = !1, className: v } = e, u = e.type ?? "single", p = A(), C = D() ?? !1, l = T(null), [b, y] = h(() => e.type === "multiple" ? e.defaultValue ?? [] : e.defaultValue ? [e.defaultValue] : []), c = e.value !== void 0, s = e.type === "multiple" ? e.value ?? b : c ? e.value ? [e.value] : [] : b, I = (t) => {
    if (e.type === "multiple") {
      const o = s.includes(t) ? s.filter((V) => V !== t) : [...s, t];
      c || y(o), e.onValueChange?.(o);
      return;
    }
    s[0] !== t && (c || y([t]), e.onValueChange?.(t));
  }, [f, j] = h(null), [n, G] = h([]);
  R(() => {
    const t = N(l.current).map((o) => o.dataset.value ?? "");
    G(
      (o) => o.join("\0") === t.join("\0") ? o : t
    );
  }, [d]);
  const i = (f && n.includes(f) ? f : s.find((t) => n.includes(t))) ?? n[0] ?? null, m = (t) => {
    k(t, N(l.current));
  }, _ = [r.group, r[w], v].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    S.Provider,
    {
      value: {
        type: u,
        id: p,
        pressed: s,
        toggle: I,
        tabStop: i,
        setFocused: j,
        disabled: g,
        reduced: C
      },
      children: /* @__PURE__ */ a(
        "div",
        {
          ref: l,
          className: _,
          role: u === "single" ? "radiogroup" : "group",
          "aria-label": x,
          "aria-disabled": g || void 0,
          "data-type": u,
          onKeyDown: m,
          children: /* @__PURE__ */ a(E, { id: p, children: d })
        }
      )
    }
  );
}
function Q({
  value: e,
  label: d,
  children: x,
  disabled: w,
  className: g,
  title: v,
  onClick: u,
  onFocus: p,
  ...C
}) {
  const l = B(S);
  if (!l)
    throw new Error("ToggleGroupItem must be used inside a ToggleGroup.");
  const {
    type: b,
    pressed: y,
    toggle: c,
    tabStop: s,
    setFocused: I,
    disabled: f,
    reduced: j
  } = l, n = y.includes(e), G = f || w, i = b === "single", m = T(null), [_, t] = h();
  return R(() => {
    i && n && m.current && t(parseFloat(getComputedStyle(m.current).borderTopLeftRadius));
  }, [i, n]), /* @__PURE__ */ F(
    "button",
    {
      ...C,
      ref: m,
      type: "button",
      className: [r.item, g].filter(Boolean).join(" "),
      "data-toggle-item": "",
      "data-value": e,
      "data-state": n ? "on" : "off",
      role: i ? "radio" : void 0,
      "aria-checked": i ? n : void 0,
      "aria-pressed": i ? void 0 : n,
      "aria-label": d,
      title: v ?? d,
      disabled: G,
      tabIndex: s === e ? 0 : -1,
      onFocus: (o) => {
        I(e), p?.(o);
      },
      onClick: (o) => {
        u?.(o), o.defaultPrevented || c(e);
      },
      children: [
        i ? n && /* @__PURE__ */ a(
          P.span,
          {
            className: r.fill,
            layoutId: "fill",
            initial: !1,
            style: _ === void 0 ? void 0 : { borderRadius: _ },
            transition: j ? { duration: 0 } : q.spring.morph,
            "aria-hidden": "true"
          }
        ) : /* @__PURE__ */ a("span", { className: r.fill, "aria-hidden": "true" }),
        /* @__PURE__ */ a("span", { className: r.content, children: x })
      ]
    }
  );
}
J.Item = Q;
export {
  J as ToggleGroup,
  Q as ToggleGroupItem,
  J as default
};
