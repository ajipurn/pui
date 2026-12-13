import "./progress.css";
import "./pui-foundation.css";
import { jsxs as n, jsx as t } from "react/jsx-runtime";
import { Check as u } from "lucide-react";
/* empty css                               */
const p = "_progress_r6ins_1", f = "_row_r6ins_8", h = "_value_r6ins_9", g = "_track_r6ins_17", k = "_fill_r6ins_27", s = {
  progress: p,
  row: f,
  value: h,
  track: g,
  fill: k
};
function j({ value: l = 0, max: e = 100, label: o, showValue: c, valueLabel: m, className: _, ...d }) {
  const r = Number.isFinite(e) && e > 0 ? e : 100, a = l === null ? void 0 : Math.min(r, Math.max(0, l || 0)), v = (a ?? 0) / r * 100, i = a === void 0 ? void 0 : m ?? Math.round(v) + "%";
  return /* @__PURE__ */ n(
    "div",
    {
      ...d,
      role: "progressbar",
      "data-slot": "progress",
      "aria-valuemin": 0,
      "aria-valuemax": r,
      "data-complete": a === r || void 0,
      "data-indeterminate": a === void 0 || void 0,
      "aria-label": o ?? d["aria-label"] ?? "Progress",
      "aria-valuenow": a,
      "aria-valuetext": i,
      className: [s.progress, _].filter(Boolean).join(" "),
      children: [
        (o || c && i) && /* @__PURE__ */ n("div", { className: s.row, children: [
          /* @__PURE__ */ t("span", { children: o }),
          c && i && /* @__PURE__ */ n("span", { className: s.value, children: [
            a === r && /* @__PURE__ */ t(u, { size: "1em", "aria-hidden": !0 }),
            i
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: s.track, "data-slot": "track", children: /* @__PURE__ */ t("div", { className: s.fill, "data-slot": "indicator", style: a === void 0 ? void 0 : { translate: v - 100 + "%" } }) })
      ]
    }
  );
}
export {
  j as Progress,
  j as default
};
