import "./dropdown-menu.css";
import "./pui-foundation.css";
import { jsxs as h, jsx as t, Fragment as T } from "react/jsx-runtime";
import * as i from "@radix-ui/react-dropdown-menu";
import { motion as S } from "motion/react";
import { ChevronDown as x, Check as L, ChevronRight as P } from "lucide-react";
import { useRef as f, useState as w, useEffect as I, Fragment as M } from "react";
import { m as k } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as v } from "./chunks/overlay-scrollbars-2wFbGt6t.js";
import { u as R } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as j } from "./theme.js";
/* empty css                               */
const B = "_trigger_1ejak_2", F = "_triggerIcon_1ejak_25", O = "_triggerLabel_1ejak_26", D = "_chevron_1ejak_27", z = "_popup_1ejak_31 _surface_1a7cq_2", E = "_viewport_1ejak_55", V = "_list_1ejak_56", q = "_highlight_1ejak_57", A = "_row_1ejak_69", H = "_label_1ejak_69", W = "_detail_1ejak_96", G = "_end_1ejak_96", K = "_copy_1ejak_101", $ = "_icon_1ejak_102", J = "_checked_1ejak_105", Q = "_arrow_1ejak_105", U = "_line_1ejak_109", r = {
  trigger: B,
  triggerIcon: F,
  triggerLabel: O,
  chevron: D,
  popup: z,
  viewport: E,
  list: V,
  highlight: q,
  row: A,
  label: H,
  detail: W,
  end: G,
  copy: K,
  icon: $,
  checked: J,
  arrow: Q,
  line: U
};
function m({ row: e, children: c }) {
  return /* @__PURE__ */ h(T, { children: [
    e.icon != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: r.icon, children: e.icon }),
    /* @__PURE__ */ h("span", { className: r.copy, children: [
      /* @__PURE__ */ t("span", { children: e.label }),
      e.description != null && /* @__PURE__ */ t("span", { className: r.detail, children: e.description })
    ] }),
    "accessory" in e && e.accessory != null && /* @__PURE__ */ t("span", { className: r.end, children: e.accessory }),
    c
  ] });
}
const b = /* @__PURE__ */ t(L, { size: "1.05em", "aria-hidden": !0, className: r.checked }), _ = (e, c) => ({
  className: r.row,
  disabled: e.disabled,
  textValue: e.label,
  "data-slot": "menu-item",
  style: { "--i": c }
});
function X({ entry: e, order: c, defer: l }) {
  const a = f(null), [s, u] = w(4), d = j();
  return /* @__PURE__ */ h(i.Sub, { onOpenChange: (p) => {
    if (!p || !a.current) return;
    const n = a.current.getBoundingClientRect();
    u(Math.max(n.left, window.innerWidth - n.right) < 216 ? -n.width + 12 : 4);
  }, children: [
    /* @__PURE__ */ t(i.SubTrigger, { ref: a, ..._(e, c), children: /* @__PURE__ */ t(m, { row: e, children: /* @__PURE__ */ t(P, { className: r.arrow, size: "1.05em", "aria-hidden": !0 }) }) }),
    /* @__PURE__ */ t(i.Portal, { children: /* @__PURE__ */ t(
      i.SubContent,
      {
        ...d,
        "data-slot": "submenu",
        className: r.popup,
        sideOffset: s,
        alignOffset: -5,
        collisionPadding: 8,
        loop: !0,
        children: /* @__PURE__ */ t("div", { ref: v, className: r.viewport, children: /* @__PURE__ */ t(N, { items: e.items, defer: l }) })
      }
    ) })
  ] });
}
function Y({ entry: e, order: c, defer: l }) {
  switch (e.type) {
    case "label":
      return /* @__PURE__ */ t(i.Label, { className: r.label, children: /* @__PURE__ */ t(m, { row: e }) });
    case "checkbox":
      return /* @__PURE__ */ t(
        i.CheckboxItem,
        {
          ..._(e, c),
          checked: e.checked,
          onSelect: (a) => a.preventDefault(),
          onCheckedChange: e.onCheckedChange,
          children: /* @__PURE__ */ t(m, { row: e, children: e.checked && b })
        }
      );
    case "radio":
      return /* @__PURE__ */ h(
        i.RadioGroup,
        {
          value: e.value,
          "aria-label": e.label,
          onValueChange: (a) => l(() => e.onValueChange(a)),
          children: [
            e.label && /* @__PURE__ */ t(i.Label, { className: r.label, children: e.label }),
            e.options.map((a, s) => /* @__PURE__ */ t(i.RadioItem, { ..._(a, c + s), value: a.value, children: /* @__PURE__ */ t(m, { row: a, children: a.value === e.value && b }) }, a.value))
          ]
        }
      );
    case "submenu":
      return /* @__PURE__ */ t(X, { entry: e, order: c, defer: l });
    default:
      return /* @__PURE__ */ t(
        i.Item,
        {
          ..._(e, c),
          "data-danger": e.destructive || void 0,
          "aria-current": e.current || void 0,
          onSelect: () => {
            e.onSelect && l(e.onSelect);
          },
          children: /* @__PURE__ */ t(m, { row: e, children: e.current && b })
        }
      );
  }
}
function N({ items: e, defer: c }) {
  const l = R(), [a, s] = w(null), u = f(!1), d = f(0);
  I(() => () => window.clearTimeout(d.current), []);
  const p = (n, o) => o instanceof HTMLElement && n.contains(o) ? o.closest('[data-slot="menu-item"]') : null;
  return /* @__PURE__ */ h(
    "div",
    {
      className: r.list,
      onPointerMoveCapture: () => {
        u.current = !0;
      },
      onKeyDownCapture: () => {
        u.current = !1;
      },
      onFocus: (n) => {
        const o = p(n.currentTarget, n.target);
        if (!o) return;
        window.clearTimeout(d.current);
        const g = { top: o.offsetTop, height: o.offsetHeight, danger: o.hasAttribute("data-danger") };
        s((C) => ({ ...g, glide: u.current && C !== null }));
      },
      onBlur: (n) => {
        !p(n.currentTarget, n.target) || p(n.currentTarget, n.relatedTarget) || (window.clearTimeout(d.current), d.current = window.setTimeout(() => s(null), u.current ? 70 : 0));
      },
      children: [
        /* @__PURE__ */ t(
          S.span,
          {
            "aria-hidden": !0,
            className: r.highlight,
            "data-tone": a?.danger ? "danger" : void 0,
            initial: !1,
            animate: a ? { y: a.top, height: a.height, opacity: 1 } : { opacity: 0 },
            transition: {
              default: a?.glide && !l ? k.spring.morph : { duration: 0 },
              opacity: { duration: l ? 0 : k.duration.instant }
            }
          }
        ),
        e.map((n, o) => /* @__PURE__ */ h(M, { children: [
          o > 0 && n.separatorBefore && /* @__PURE__ */ t(i.Separator, { className: r.line }),
          /* @__PURE__ */ t(Y, { entry: n, order: o, defer: c })
        ] }, o))
      ]
    }
  );
}
function ce({
  items: e,
  label: c,
  icon: l,
  trigger: a,
  contentClassName: s,
  side: u = "bottom",
  align: d = "end",
  ...p
}) {
  const n = j(), o = f(null);
  return /* @__PURE__ */ h(i.Root, { ...p, children: [
    /* @__PURE__ */ t(i.Trigger, { asChild: !0, children: a ?? /* @__PURE__ */ h("button", { type: "button", className: r.trigger, children: [
      l != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: r.triggerIcon, children: l }),
      /* @__PURE__ */ t("span", { className: r.triggerLabel, children: c }),
      /* @__PURE__ */ t(x, { size: 15, strokeWidth: 1.8, "aria-hidden": !0, className: r.chevron })
    ] }) }),
    /* @__PURE__ */ t(i.Portal, { children: /* @__PURE__ */ t(
      i.Content,
      {
        ...n,
        className: [r.popup, s].filter(Boolean).join(" "),
        "data-slot": "menu",
        side: u,
        align: d,
        sideOffset: 6,
        collisionPadding: 8,
        loop: !0,
        onCloseAutoFocus: () => {
          const g = o.current;
          o.current = null, g && queueMicrotask(g);
        },
        children: /* @__PURE__ */ t("div", { ref: v, className: r.viewport, children: /* @__PURE__ */ t(N, { items: e, defer: (g) => {
          o.current = g;
        } }) })
      }
    ) })
  ] });
}
export {
  ce as DropdownMenu,
  ce as default
};
