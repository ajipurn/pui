import { jsx as c } from "react/jsx-runtime";
import { createElement as u, useContext as a, useMemo as m, createContext as g } from "react";
function l(e) {
  return /* @__PURE__ */ c("a", { ...e });
}
const f = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%"
};
function A({
  alt: e,
  fill: n,
  priority: r,
  loading: t,
  style: i,
  ...s
}) {
  return /* @__PURE__ */ c(
    "img",
    {
      alt: e,
      decoding: "async",
      ...s,
      loading: t ?? (r ? "eager" : "lazy"),
      fetchPriority: r ? "high" : s.fetchPriority,
      style: n ? { ...f, ...i } : i
    }
  );
}
const o = g({
  link: l,
  image: A
});
function x({ link: e, image: n, children: r }) {
  const t = a(o), i = m(
    () => ({ link: e ?? t.link, image: n ?? t.image }),
    [e, n, t]
  );
  return /* @__PURE__ */ c(o.Provider, { value: i, children: r });
}
const h = () => a(o).link, d = () => a(o).image;
function y(e) {
  return u(h(), e);
}
function v(e) {
  return u(d(), e);
}
export {
  l as A,
  x as P,
  v as a,
  A as b,
  y as c,
  h as d,
  d as u
};
