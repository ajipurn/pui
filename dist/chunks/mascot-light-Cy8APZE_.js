import { jsxs as t, jsx as o } from "react/jsx-runtime";
function s({ id: r }) {
  return /* @__PURE__ */ t("radialGradient", { id: r, cx: "32%", cy: "18%", r: "85%", children: [
    /* @__PURE__ */ o("stop", { stopColor: "color-mix(in oklab, currentColor 65%, white)" }),
    /* @__PURE__ */ o("stop", { offset: ".62", stopColor: "currentColor" }),
    /* @__PURE__ */ o("stop", { offset: "1", stopColor: "color-mix(in oklab, currentColor 82%, black)" })
  ] });
}
export {
  s as M
};
