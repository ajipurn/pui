import "./progress.css";
import "./pui-foundation.css";
import { jsxs as l, jsx as o } from "react/jsx-runtime";
import { IconCheck as g } from "@tabler/icons-react";
/* empty css                               */
const u = "_progress_1ysg7_1", p = "_row_1ysg7_8", f = "_value_1ysg7_9", h = "_track_1ysg7_17", k = "_fill_1ysg7_27", s = {
  progress: u,
  row: p,
  value: f,
  track: h,
  fill: k
};
function x({ value: n = 0, max: e = 100, label: i, showValue: c, valueLabel: m, className: _, ...d }) {
  const r = Number.isFinite(e) && e > 0 ? e : 100, a = n === null ? void 0 : Math.min(r, Math.max(0, n || 0)), v = (a ?? 0) / r * 100, t = a === void 0 ? void 0 : m ?? Math.round(v) + "%";
  return /* @__PURE__ */ l(
    "div",
    {
      ...d,
      role: "progressbar",
      "data-slot": "progress",
      "aria-valuemin": 0,
      "aria-valuemax": r,
      "data-complete": a === r || void 0,
      "data-indeterminate": a === void 0 || void 0,
      "aria-label": i ?? d["aria-label"] ?? "Progress",
      "aria-valuenow": a,
      "aria-valuetext": t,
      className: [s.progress, _].filter(Boolean).join(" "),
      children: [
        (i || c && t) && /* @__PURE__ */ l("div", { className: s.row, children: [
          /* @__PURE__ */ o("span", { children: i }),
          c && t && /* @__PURE__ */ l("span", { className: s.value, children: [
            a === r && /* @__PURE__ */ o(g, { size: "1em", "aria-hidden": !0 }),
            t
          ] })
        ] }),
        /* @__PURE__ */ o("div", { className: s.track, "data-slot": "track", children: /* @__PURE__ */ o("div", { className: s.fill, "data-slot": "indicator", style: a === void 0 ? void 0 : { translate: v - 100 + "%" } }) })
      ]
    }
  );
}
export {
  x as Progress,
  x as default
};
