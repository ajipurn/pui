import "./select.css";
import "./pui-foundation.css";
import { jsxs as p, jsx as o } from "react/jsx-runtime";
import { forwardRef as R, useId as z } from "react";
import * as a from "@radix-ui/react-select";
import { ChevronsUpDown as T, Check as q } from "lucide-react";
import { u as D } from "./chunks/field-mVbGGT5m.js";
import { o as E } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as F } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as L } from "./theme.js";
/* empty css                               */
import { c as n } from "./chunks/control.module-Cw6XsFy9.js";
const U = "_trigger_z7vla_1", A = "_value_z7vla_14", G = "_popup_z7vla_20 _surface_1a7cq_2", H = "_list_z7vla_39", J = "_option_z7vla_40", K = "_copy_z7vla_59", M = "_detail_z7vla_60", Q = "_check_z7vla_61", t = {
  trigger: U,
  value: A,
  popup: G,
  list: H,
  option: J,
  copy: K,
  detail: M,
  check: Q
};
function W({ label: d, value: u, disabled: l, description: r }) {
  const i = z();
  return /* @__PURE__ */ p(
    a.Item,
    {
      value: u,
      disabled: l,
      textValue: d,
      className: t.option,
      "aria-labelledby": i,
      "data-slot": "option",
      children: [
        /* @__PURE__ */ p("span", { className: t.copy, id: i, children: [
          /* @__PURE__ */ o(a.ItemText, { children: d }),
          r != null && /* @__PURE__ */ o("span", { className: t.detail, children: r })
        ] }),
        /* @__PURE__ */ o(a.ItemIndicator, { className: t.check, children: /* @__PURE__ */ o(q, { size: "1.1em", "aria-hidden": !0 }) })
      ]
    }
  );
}
const re = R(function({
  id: u,
  options: l,
  label: r,
  hideLabel: i,
  description: y,
  error: N,
  rootClassName: b,
  variant: I = "default",
  size: _ = "md",
  className: C,
  contentClassName: w,
  placeholder: P = "Select an option",
  value: j,
  defaultValue: k,
  onValueChange: S,
  name: m,
  ...v
}, x) {
  const f = D(u, { label: r, hideLabel: i, description: y, error: N, rootClassName: b }), V = L(), [B, O] = F(j, k, (e) => {
    e !== void 0 && S?.(e);
  }), s = l.find((e) => e.value === B), h = l.some((e) => e.value === "");
  let c = z();
  for (; l.some((e) => e.value === c); ) c += "-";
  const g = (e) => e === "" ? c : e;
  return f.wrap(
    /* @__PURE__ */ p(
      a.Root,
      {
        ...v,
        name: h ? void 0 : m,
        value: s ? g(s.value) : "",
        onValueChange: (e) => O(e === c ? "" : e),
        children: [
          /* @__PURE__ */ p(
            a.Trigger,
            {
              ...f.attributes,
              ref: x,
              "data-slot": "trigger",
              "data-size": _,
              "data-variant": I,
              className: [n.control, n.focus, n.input, n[_], t.trigger, C].filter(Boolean).join(" "),
              children: [
                /* @__PURE__ */ o("span", { className: t.value, children: s?.label ?? P }),
                /* @__PURE__ */ o(a.Icon, { asChild: !0, children: /* @__PURE__ */ o(T, { size: "1.12em", "aria-hidden": !0 }) })
              ]
            }
          ),
          h && m && /* @__PURE__ */ o("input", { type: "hidden", name: m, form: v.form, disabled: v.disabled, value: s?.value ?? "" }),
          /* @__PURE__ */ o(a.Portal, { children: /* @__PURE__ */ o(
            a.Content,
            {
              ...V,
              position: "popper",
              align: "start",
              sideOffset: 5,
              collisionPadding: 8,
              className: [t.popup, w].filter(Boolean).join(" "),
              "data-slot": "select-popup",
              children: /* @__PURE__ */ o(a.Viewport, { ref: E, className: t.list, children: l.map((e) => /* @__PURE__ */ o(W, { ...e, value: g(e.value) }, e.value)) })
            }
          ) })
        ]
      }
    )
  );
});
export {
  re as Select
};
