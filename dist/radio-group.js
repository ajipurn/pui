import "./radio-group.css";
import "./pui-foundation.css";
import { jsxs as r, jsx as i } from "react/jsx-runtime";
import { useId as h } from "react";
/* empty css                               */
const m = "_group_1rm1n_1", b = "_legend_1rm1n_13", v = "_option_1rm1n_14", f = "_radio_1rm1n_37", N = "_description_1rm1n_78", n = {
  group: m,
  legend: b,
  option: v,
  radio: f,
  description: N
};
function I({ label: d, options: s, value: l, onValueChange: c, name: t, disabled: p, required: u, className: _ }) {
  const a = h();
  return /* @__PURE__ */ r("fieldset", { className: [n.group, _].filter(Boolean).join(" "), disabled: p, "data-slot": "radio-group", children: [
    /* @__PURE__ */ i("legend", { className: n.legend, children: d }),
    s.map((o, g) => {
      const e = a + "-" + g;
      return /* @__PURE__ */ r("label", { className: n.option, "data-slot": "radio-option", children: [
        /* @__PURE__ */ i(
          "input",
          {
            type: "radio",
            name: t ?? a,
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
        /* @__PURE__ */ r("span", { children: [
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
