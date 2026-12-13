import "./toggle-group.css";
import "./pui-foundation.css";
import { jsx as r, jsxs as k } from "react/jsx-runtime";
import { f as w } from "./chunks/keyboard-CWo-RCLL.js";
import { createContext as L, useId as A, useRef as R, useState as h, useLayoutEffect as S, useContext as B } from "react";
import { u as D } from "./chunks/use-reduced-motion-D6botKIT.js";
import { LayoutGroup as E, motion as P } from "motion/react";
import { m as q } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const z = "_group_1ou9o_5", K = "_sm_1ou9o_6", M = "_item_1ou9o_9", O = "_content_1ou9o_21", H = "_fill_1ou9o_27", a = {
  group: z,
  sm: K,
  item: M,
  content: O,
  fill: H
}, V = L(null), T = (e) => Array.from(
  e?.querySelectorAll(
    "[data-toggle-item]:not(:disabled)"
  ) ?? []
);
function J(e) {
  const { children: u, label: x, size: v = "md", disabled: g = !1, className: C } = e, d = e.type ?? "single", p = A(), I = D(), l = R(null), [b, y] = h(() => e.type === "multiple" ? e.defaultValue ?? [] : e.defaultValue ? [e.defaultValue] : []), c = e.value !== void 0, s = e.type === "multiple" ? e.value ?? b : c ? e.value ? [e.value] : [] : b, j = (t) => {
    if (e.type === "multiple") {
      const o = s.includes(t) ? s.filter((F) => F !== t) : [...s, t];
      c || y(o), e.onValueChange?.(o);
      return;
    }
    s[0] !== t && (c || y([t]), e.onValueChange?.(t));
  }, [f, G] = h(null), [n, N] = h([]);
  S(() => {
    const t = T(l.current).map((o) => o.dataset.value ?? "");
    N(
      (o) => o.join("\0") === t.join("\0") ? o : t
    );
  }, [u]);
  const i = (f && n.includes(f) ? f : s.find((t) => n.includes(t))) ?? n[0] ?? null, m = (t) => {
    w(t, T(l.current));
  }, _ = [a.group, a[v], C].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    V.Provider,
    {
      value: {
        type: d,
        id: p,
        pressed: s,
        toggle: j,
        tabStop: i,
        setFocused: G,
        disabled: g,
        reduced: I
      },
      children: /* @__PURE__ */ r(
        "div",
        {
          ref: l,
          className: _,
          role: d === "single" ? "radiogroup" : "group",
          "aria-label": x,
          "aria-disabled": g || void 0,
          "data-type": d,
          onKeyDown: m,
          children: /* @__PURE__ */ r(E, { id: p, children: u })
        }
      )
    }
  );
}
function Q({
  value: e,
  label: u,
  children: x,
  disabled: v,
  className: g,
  title: C,
  onClick: d,
  onFocus: p,
  ...I
}) {
  const l = B(V);
  if (!l)
    throw new Error("ToggleGroupItem must be used inside a ToggleGroup.");
  const {
    type: b,
    pressed: y,
    toggle: c,
    tabStop: s,
    setFocused: j,
    disabled: f,
    reduced: G
  } = l, n = y.includes(e), N = f || v, i = b === "single", m = R(null), [_, t] = h();
  return S(() => {
    i && n && m.current && t(parseFloat(getComputedStyle(m.current).borderTopLeftRadius));
  }, [i, n]), /* @__PURE__ */ k(
    "button",
    {
      ...I,
      ref: m,
      type: "button",
      className: [a.item, g].filter(Boolean).join(" "),
      "data-toggle-item": "",
      "data-value": e,
      "data-state": n ? "on" : "off",
      role: i ? "radio" : void 0,
      "aria-checked": i ? n : void 0,
      "aria-pressed": i ? void 0 : n,
      "aria-label": u,
      title: C ?? u,
      disabled: N,
      tabIndex: s === e ? 0 : -1,
      onFocus: (o) => {
        j(e), p?.(o);
      },
      onClick: (o) => {
        d?.(o), o.defaultPrevented || c(e);
      },
      children: [
        i ? n && /* @__PURE__ */ r(
          P.span,
          {
            className: a.fill,
            layoutId: "fill",
            initial: !1,
            style: _ === void 0 ? void 0 : { borderRadius: _ },
            transition: G ? { duration: 0 } : q.spring.morph,
            "aria-hidden": "true"
          }
        ) : /* @__PURE__ */ r("span", { className: a.fill, "aria-hidden": "true" }),
        /* @__PURE__ */ r("span", { className: a.content, children: x })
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
