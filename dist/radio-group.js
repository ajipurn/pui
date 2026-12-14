import "./radio-group.css";
import "./pui-foundation.css";
import { jsxs as a, jsx as i } from "react/jsx-runtime";
import { useId as b } from "react";
/* empty css                               */
const g = "_group_2hw3b_1", v = "_legend_2hw3b_13", f = "_option_2hw3b_14", w = "_radio_2hw3b_37", N = "_description_2hw3b_78", n = {
  group: g,
  legend: v,
  option: f,
  radio: w,
  description: N
};
function y({ label: r, options: s, value: l, onValueChange: c, name: t, disabled: p, required: u, className: h }) {
  const d = b();
  return /* @__PURE__ */ a("fieldset", { className: [n.group, h].filter(Boolean).join(" "), disabled: p, "data-slot": "radio-group", children: [
    /* @__PURE__ */ i("legend", { className: n.legend, children: r }),
    s.map((o, _) => {
      const e = d + "-" + _;
      return /* @__PURE__ */ a("label", { className: n.option, "data-slot": "radio-option", children: [
        /* @__PURE__ */ i(
          "input",
          {
            type: "radio",
            name: t ?? d,
            value: o.value,
            checked: l === o.value,
            disabled: o.disabled,
            required: u,
            className: n.radio,
            "aria-labelledby": e,
            "aria-describedby": o.description ? e + "-hint" : void 0,
            onChange: () => c(o.value)
          }
        ),
        /* @__PURE__ */ a("span", { children: [
          /* @__PURE__ */ i("span", { id: e, children: o.label }),
          o.description && /* @__PURE__ */ i("span", { id: e + "-hint", className: n.description, children: o.description })
        ] })
      ] }, o.value);
    })
  ] });
}
export {
  y as RadioGroup
};
