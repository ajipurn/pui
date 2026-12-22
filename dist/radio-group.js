import "./radio-group.css";
import "./pui-foundation.css";
import { jsxs as a, jsx as i } from "react/jsx-runtime";
import { useId as g } from "react";
/* empty css                               */
const h = "_group_1ycvv_1", b = "_legend_1ycvv_13", y = "_option_1ycvv_14", f = "_radio_1ycvv_37", N = "_description_1ycvv_78", n = {
  group: h,
  legend: b,
  option: y,
  radio: f,
  description: N
};
function I({ label: r, options: s, value: c, onValueChange: l, name: t, disabled: p, required: u, className: v }) {
  const d = g();
  return /* @__PURE__ */ a("fieldset", { className: [n.group, v].filter(Boolean).join(" "), disabled: p, "data-slot": "radio-group", children: [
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
            checked: c === o.value,
            disabled: o.disabled,
            required: u,
            className: n.radio,
            "aria-labelledby": e,
            "aria-describedby": o.description ? e + "-hint" : void 0,
            onChange: () => l(o.value)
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
  I as RadioGroup
};
