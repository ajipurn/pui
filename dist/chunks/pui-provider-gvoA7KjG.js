import { jsx as i, Fragment as m } from "react/jsx-runtime";
import { useContext as o, createContext as a } from "react";
import { PuiTheme as P } from "../theme.js";
function g(n) {
  return /* @__PURE__ */ i("a", { ...n });
}
function h({ priority: n, fill: t, style: r, loading: u = "lazy", decoding: e = "async", ...f }) {
  return /* @__PURE__ */ i(
    "img",
    {
      decoding: e,
      loading: n ? "eager" : u,
      fetchPriority: n ? "high" : void 0,
      ...f,
      style: t ? { position: "absolute", inset: 0, height: "100%", width: "100%", ...r } : r
    }
  );
}
const s = a(g), c = a(h);
function d() {
  return o(s);
}
function l() {
  return o(c);
}
function x(n) {
  const t = d();
  return /* @__PURE__ */ i(t, { ...n });
}
function L(n) {
  const t = l();
  return /* @__PURE__ */ i(t, { ...n });
}
function k({ children: n, link: t, image: r, theme: u }) {
  let e = u ? /* @__PURE__ */ i(P, { ...u, children: n }) : n;
  return r && (e = /* @__PURE__ */ i(c, { value: r, children: e })), t && (e = /* @__PURE__ */ i(s, { value: t, children: e })), /* @__PURE__ */ i(m, { children: e });
}
export {
  g as P,
  L as a,
  h as b,
  x as c,
  k as d,
  d as e,
  l as u
};
