const e = /* @__PURE__ */ new Map();
function i(m, o, n) {
  const r = `${o}:${n}`;
  let t = e.get(r);
  return t || (t = new Intl.NumberFormat("en-US", { style: "currency", currency: o, minimumFractionDigits: n, maximumFractionDigits: n }), e.set(r, t)), t.format(m);
}
export {
  i as f
};
