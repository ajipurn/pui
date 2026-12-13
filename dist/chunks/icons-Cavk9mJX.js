import { jsx as n, jsxs as r } from "react/jsx-runtime";
function t({ size: o = 16, strokeWidth: a = 2, children: e, ...h }) {
  return /* @__PURE__ */ n(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: o,
      height: o,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: a,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...h,
      children: e
    }
  );
}
const s = (o) => /* @__PURE__ */ n(t, { ...o, children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), c = (o) => /* @__PURE__ */ r(t, { ...o, children: [
  /* @__PURE__ */ n("path", { d: "M12 15V3" }),
  /* @__PURE__ */ n("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ n("path", { d: "m7 10 5 5 5-5" })
] }), i = (o) => /* @__PURE__ */ r(t, { ...o, children: [
  /* @__PURE__ */ n("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ n("path", { d: "M12 9v4" }),
  /* @__PURE__ */ n("path", { d: "M12 17h.01" })
] });
export {
  i as A,
  s as C,
  c as D,
  t as S
};
