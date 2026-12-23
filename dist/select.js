import "./select.css";
import "./pui-foundation.css";
import { jsxs as p, jsx as t } from "react/jsx-runtime";
import { forwardRef as R, useId as j } from "react";
import * as o from "@radix-ui/react-select";
import { IconSelector as T, IconCheck as q } from "@tabler/icons-react";
import { u as E } from "./chunks/field-DCBXwRzM.js";
import { o as F } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as L } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as A } from "./theme.js";
/* empty css                               */
import { c as n } from "./chunks/control.module-Dnxrmv0v.js";
const D = "_trigger_1tj1z_1", G = "_value_1tj1z_14", H = "_popup_1tj1z_20 _surface_1a7cq_2", J = "_list_1tj1z_39", K = "_option_1tj1z_40", M = "_copy_1tj1z_59", Q = "_detail_1tj1z_60", U = "_check_1tj1z_61", a = {
  trigger: D,
  value: G,
  popup: H,
  list: J,
  option: K,
  copy: M,
  detail: Q,
  check: U
};
function W({ label: d, value: u, disabled: l, description: r }) {
  const i = j();
  return /* @__PURE__ */ p(
    o.Item,
    {
      value: u,
      disabled: l,
      textValue: d,
      className: a.option,
      "aria-labelledby": i,
      "data-slot": "option",
      children: [
        /* @__PURE__ */ p("span", { className: a.copy, id: i, children: [
          /* @__PURE__ */ t(o.ItemText, { children: d }),
          r != null && /* @__PURE__ */ t("span", { className: a.detail, children: r })
        ] }),
        /* @__PURE__ */ t(o.ItemIndicator, { className: a.check, children: /* @__PURE__ */ t(q, { size: "var(--pui-icon-md)", "aria-hidden": !0 }) })
      ]
    }
  );
}
const re = R(function({
  id: u,
  options: l,
  label: r,
  hideLabel: i,
  description: z,
  error: y,
  rootClassName: I,
  variant: N = "default",
  size: f = "md",
  className: b,
  contentClassName: C,
  placeholder: P = "Select an option",
  value: S,
  defaultValue: k,
  onValueChange: w,
  name: m,
  ..._
}, x) {
  const h = E(u, { label: r, hideLabel: i, description: z, error: y, rootClassName: I }), V = A(), [B, O] = L(S, k, (e) => {
    e !== void 0 && w?.(e);
  }), s = l.find((e) => e.value === B), v = l.some((e) => e.value === "");
  let c = j();
  for (; l.some((e) => e.value === c); ) c += "-";
  const g = (e) => e === "" ? c : e;
  return h.wrap(
    /* @__PURE__ */ p(
      o.Root,
      {
        ..._,
        name: v ? void 0 : m,
        value: s ? g(s.value) : "",
        onValueChange: (e) => O(e === c ? "" : e),
        children: [
          /* @__PURE__ */ p(
            o.Trigger,
            {
              ...h.attributes,
              ref: x,
              "data-slot": "trigger",
              "data-size": f,
              "data-variant": N,
              className: [n.control, n.focus, n.input, n[f], a.trigger, b].filter(Boolean).join(" "),
              children: [
                /* @__PURE__ */ t("span", { className: a.value, children: s?.label ?? P }),
                /* @__PURE__ */ t(o.Icon, { asChild: !0, children: /* @__PURE__ */ t(T, { size: "var(--_pui-icon)", "aria-hidden": !0 }) })
              ]
            }
          ),
          v && m && /* @__PURE__ */ t("input", { type: "hidden", name: m, form: _.form, disabled: _.disabled, value: s?.value ?? "" }),
          /* @__PURE__ */ t(o.Portal, { children: /* @__PURE__ */ t(
            o.Content,
            {
              ...V,
              position: "popper",
              align: "start",
              sideOffset: 5,
              collisionPadding: 8,
              className: [a.popup, C].filter(Boolean).join(" "),
              "data-slot": "select-popup",
              children: /* @__PURE__ */ t(o.Viewport, { ref: F, className: a.list, children: l.map((e) => /* @__PURE__ */ t(W, { ...e, value: g(e.value) }, e.value)) })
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
