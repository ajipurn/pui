import "./toggle-group.css";
import "./pui-foundation.css";
import { jsx as d, jsxs as F } from "react/jsx-runtime";
import { usePuiTheme as w } from "./theme.js";
import { f as L } from "./chunks/keyboard-CWo-RCLL.js";
import { createContext as P, useId as z, useRef as S, useState as v, useLayoutEffect as V, useContext as A } from "react";
import { u as B } from "./chunks/use-reduced-motion-D6botKIT.js";
import { LayoutGroup as D, motion as E } from "motion/react";
import { m as q } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const K = "_group_1sbir_5", M = "_sm_1sbir_6", O = "_item_1sbir_9", H = "_content_1sbir_21", J = "_fill_1sbir_27", a = {
  group: K,
  sm: M,
  item: O,
  content: H,
  fill: J
}, k = P(null), R = (e) => Array.from(
  e?.querySelectorAll(
    "[data-toggle-item]:not(:disabled)"
  ) ?? []
);
function Q(e) {
  const { children: u, label: C, size: p = "md", disabled: y = !1, className: I } = e, c = e.type ?? "single", _ = z(), T = B(), r = S(null), [h, x] = v(() => e.type === "multiple" ? e.defaultValue ?? [] : e.defaultValue ? [e.defaultValue] : []), m = e.value !== void 0, s = e.type === "multiple" ? e.value ?? h : m ? e.value ? [e.value] : [] : h, j = (t) => {
    if (e.type === "multiple") {
      const n = s.includes(t) ? s.filter((l) => l !== t) : [...s, t];
      m || x(n), e.onValueChange?.(n);
      return;
    }
    s[0] !== t && (m || x([t]), e.onValueChange?.(t));
  }, [f, G] = v(null), [o, N] = v([]);
  V(() => {
    const t = R(r.current).map((n) => n.dataset.value ?? "");
    N(
      (n) => n.join("\0") === t.join("\0") ? n : t
    );
  }, [u]);
  const i = (f && o.includes(f) ? f : s.find((t) => o.includes(t))) ?? o[0] ?? null, g = (t) => {
    L(t, R(r.current));
  }, b = [a.group, a[p], I].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    k.Provider,
    {
      value: {
        size: p,
        type: c,
        id: _,
        pressed: s,
        toggle: j,
        tabStop: i,
        setFocused: G,
        disabled: y,
        reduced: T
      },
      children: /* @__PURE__ */ d(
        "div",
        {
          ref: r,
          className: b,
          role: c === "single" ? "radiogroup" : "group",
          "aria-label": C,
          "aria-disabled": y || void 0,
          "data-type": c,
          onKeyDown: g,
          children: /* @__PURE__ */ d(D, { id: _, children: u })
        }
      )
    }
  );
}
function U({
  value: e,
  label: u,
  children: C,
  disabled: p,
  className: y,
  title: I,
  onClick: c,
  onFocus: _,
  ...T
}) {
  const r = A(k);
  if (!r)
    throw new Error("ToggleGroupItem must be used inside a ToggleGroup.");
  const {
    type: h,
    pressed: x,
    toggle: m,
    tabStop: s,
    setFocused: j,
    disabled: f,
    reduced: G
  } = r, o = x.includes(e), N = f || p, i = h === "single", g = S(null), b = w(), [t, n] = v();
  return V(() => {
    i && o && g.current && n(parseFloat(getComputedStyle(g.current).borderTopLeftRadius));
  }, [i, o, r.size, b.radius, b.scale, b.tokens]), /* @__PURE__ */ F(
    "button",
    {
      ...T,
      ref: g,
      type: "button",
      className: [a.item, y].filter(Boolean).join(" "),
      "data-toggle-item": "",
      "data-value": e,
      "data-state": o ? "on" : "off",
      role: i ? "radio" : void 0,
      "aria-checked": i ? o : void 0,
      "aria-pressed": i ? void 0 : o,
      "aria-label": u,
      title: I ?? u,
      disabled: N,
      tabIndex: s === e ? 0 : -1,
      onFocus: (l) => {
        j(e), _?.(l);
      },
      onClick: (l) => {
        c?.(l), l.defaultPrevented || m(e);
      },
      children: [
        i ? o && /* @__PURE__ */ d(
          E.span,
          {
            className: a.fill,
            layoutId: "fill",
            initial: !1,
            style: t === void 0 ? void 0 : { borderRadius: t },
            transition: G ? { duration: 0 } : q.spring.morph,
            "aria-hidden": "true"
          }
        ) : /* @__PURE__ */ d("span", { className: a.fill, "aria-hidden": "true" }),
        /* @__PURE__ */ d("span", { className: a.content, children: C })
      ]
    }
  );
}
Q.Item = U;
export {
  Q as ToggleGroup,
  U as ToggleGroupItem,
  Q as default
};
