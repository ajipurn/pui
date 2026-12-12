import "./pui-foundation.css";
import { jsx as m } from "react/jsx-runtime";
import { createContext as y, useContext as l, useMemo as x } from "react";
/* empty css                               */
const c = y(null), P = Object.freeze({});
function b() {
  return l(c) ?? P;
}
function f(e) {
  const { appearance: i, accent: n, scale: o, density: s, radius: u, motion: a, tokens: r } = e;
  return {
    "data-pui-theme": "",
    "data-pui-appearance": i,
    "data-pui-accent": n,
    "data-pui-density": s,
    "data-pui-radius": u,
    "data-pui-motion": a,
    style: { "--pui-scale": o, ...r }
  };
}
function v() {
  const e = l(c);
  return e ? f(e) : {};
}
function C({ appearance: e, accent: i, scale: n, density: o, radius: s, motion: u, tokens: a, style: r, ...h }) {
  const t = b(), p = x(() => ({
    appearance: e ?? t.appearance,
    accent: i ?? t.accent,
    density: o ?? t.density,
    radius: s ?? t.radius,
    motion: u ?? t.motion,
    scale: n != null && Number.isFinite(n) ? Math.max(0.8, Math.min(1.2, n)) : t.scale,
    tokens: a ? { ...t.tokens, ...a } : t.tokens
  }), [t, e, i, o, s, u, n, a]), d = f(p);
  return /* @__PURE__ */ m(c, { value: p, children: /* @__PURE__ */ m("div", { ...h, ...d, style: { ...d.style, ...r } }) });
}
export {
  C as PuiTheme,
  v as usePuiPortalProps,
  b as usePuiTheme
};
