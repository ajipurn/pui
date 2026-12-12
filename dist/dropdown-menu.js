import "./dropdown-menu.css";
import "./pui-foundation.css";
import { jsxs as h, jsx as t, Fragment as D } from "react/jsx-runtime";
import * as i from "@radix-ui/react-dropdown-menu";
import { motion as A } from "motion/react";
import { ChevronDown as B, Search as E, Check as K, ChevronRight as O } from "lucide-react";
import { useRef as w, useEffect as P, useState as x, Fragment as V } from "react";
import { m as S } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as F } from "./chunks/overlay-scrollbars-2wFbGt6t.js";
import { u as q } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as I } from "./theme.js";
/* empty css                               */
const z = "_trigger_19se3_2", j = "_triggerIcon_19se3_25", H = "_triggerLabel_19se3_26", W = "_chevron_19se3_27", G = "_popup_19se3_31 _surface_1a7cq_2", U = "_viewport_19se3_55", $ = "_rows_19se3_56", J = "_search_19se3_58", Q = "_field_19se3_68", X = "_list_19se3_81", Y = "_highlight_19se3_82", Z = "_row_19se3_56", ee = "_label_19se3_94", te = "_detail_19se3_121", re = "_end_19se3_121", ae = "_copy_19se3_126", ne = "_icon_19se3_127", oe = "_checked_19se3_130", ie = "_arrow_19se3_130", se = "_line_19se3_134", a = {
  trigger: z,
  triggerIcon: j,
  triggerLabel: H,
  chevron: W,
  popup: G,
  viewport: U,
  rows: $,
  search: J,
  field: Q,
  list: X,
  highlight: Y,
  row: Z,
  label: ee,
  detail: te,
  end: re,
  copy: ae,
  icon: ne,
  checked: oe,
  arrow: ie,
  line: se
};
function _({ row: e, children: n }) {
  return /* @__PURE__ */ h(D, { children: [
    e.icon != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: a.icon, children: e.icon }),
    /* @__PURE__ */ h("span", { className: a.copy, children: [
      /* @__PURE__ */ t("span", { children: e.label }),
      e.description != null && /* @__PURE__ */ t("span", { className: a.detail, children: e.description })
    ] }),
    "accessory" in e && e.accessory != null && /* @__PURE__ */ t("span", { className: a.end, children: e.accessory }),
    n
  ] });
}
const v = /* @__PURE__ */ t(K, { size: "1.05em", "aria-hidden": !0, className: a.checked }), k = (e, n) => ({
  className: a.row,
  disabled: e.disabled,
  textValue: e.label,
  "data-slot": "menu-item",
  style: { "--i": n }
});
function ce({ entry: e, order: n, defer: u }) {
  const r = w(null), [s, d] = x(4), m = I();
  return /* @__PURE__ */ h(i.Sub, { onOpenChange: (g) => {
    if (!g || !r.current) return;
    const p = r.current.getBoundingClientRect();
    d(Math.max(p.left, window.innerWidth - p.right) < 216 ? -p.width + 12 : 4);
  }, children: [
    /* @__PURE__ */ t(i.SubTrigger, { ref: r, ...k(e, n), children: /* @__PURE__ */ t(_, { row: e, children: /* @__PURE__ */ t(O, { className: a.arrow, size: "1.05em", "aria-hidden": !0 }) }) }),
    /* @__PURE__ */ t(i.Portal, { children: /* @__PURE__ */ t(
      i.SubContent,
      {
        ...m,
        "data-slot": "submenu",
        className: a.popup,
        sideOffset: s,
        alignOffset: -5,
        collisionPadding: 8,
        loop: !0,
        children: /* @__PURE__ */ t("div", { ref: F, className: a.viewport, children: /* @__PURE__ */ t(L, { items: e.items, defer: u }) })
      }
    ) })
  ] });
}
function le({ entry: e, order: n, defer: u }) {
  switch (e.type) {
    case "label":
      return /* @__PURE__ */ t(i.Label, { className: a.label, children: /* @__PURE__ */ t(_, { row: e }) });
    case "checkbox":
      return /* @__PURE__ */ t(
        i.CheckboxItem,
        {
          ...k(e, n),
          checked: e.checked,
          onSelect: (r) => r.preventDefault(),
          onCheckedChange: e.onCheckedChange,
          children: /* @__PURE__ */ t(_, { row: e, children: e.checked && v })
        }
      );
    case "radio":
      return /* @__PURE__ */ h(
        i.RadioGroup,
        {
          value: e.value,
          "aria-label": e.label,
          onValueChange: (r) => u(() => e.onValueChange(r)),
          children: [
            e.label && /* @__PURE__ */ t(i.Label, { className: a.label, children: e.label }),
            e.options.map((r, s) => /* @__PURE__ */ t(i.RadioItem, { ...k(r, n + s), value: r.value, children: /* @__PURE__ */ t(_, { row: r, children: r.value === e.value && v }) }, r.value))
          ]
        }
      );
    case "submenu":
      return /* @__PURE__ */ t(ce, { entry: e, order: n, defer: u });
    default:
      return /* @__PURE__ */ t(
        i.Item,
        {
          ...k(e, n),
          "data-danger": e.destructive || void 0,
          "aria-current": e.current || void 0,
          onSelect: () => {
            e.onSelect && u(e.onSelect);
          },
          children: /* @__PURE__ */ t(_, { row: e, children: e.current && v })
        }
      );
  }
}
function L({ items: e, defer: n, role: u }) {
  const r = q(), [s, d] = x(null), m = w(!1), g = w(0);
  P(() => () => window.clearTimeout(g.current), []);
  const p = (c, l) => l instanceof HTMLElement && c.contains(l) ? l.closest('[data-slot="menu-item"]') : null;
  return /* @__PURE__ */ h(
    "div",
    {
      className: a.list,
      role: u,
      "aria-orientation": u && "vertical",
      onPointerMoveCapture: () => {
        m.current = !0;
      },
      onKeyDownCapture: () => {
        m.current = !1;
      },
      onFocus: (c) => {
        const l = p(c.currentTarget, c.target);
        if (!l) return;
        window.clearTimeout(g.current);
        const f = { top: l.offsetTop, height: l.offsetHeight, danger: l.hasAttribute("data-danger") };
        d((b) => ({ ...f, glide: m.current && b !== null }));
      },
      onBlur: (c) => {
        !p(c.currentTarget, c.target) || p(c.currentTarget, c.relatedTarget) || (window.clearTimeout(g.current), g.current = window.setTimeout(() => d(null), m.current ? 70 : 0));
      },
      children: [
        /* @__PURE__ */ t(
          A.span,
          {
            "aria-hidden": !0,
            className: a.highlight,
            "data-tone": s?.danger ? "danger" : void 0,
            initial: !1,
            animate: s ? { y: s.top, height: s.height, opacity: 1 } : { opacity: 0 },
            transition: {
              default: s?.glide && !r ? S.spring.morph : { duration: 0 },
              opacity: { duration: r ? 0 : S.duration.instant }
            }
          }
        ),
        e.map((c, l) => /* @__PURE__ */ h(V, { children: [
          l > 0 && c.separatorBefore && /* @__PURE__ */ t(i.Separator, { className: a.line }),
          /* @__PURE__ */ t(le, { entry: c, order: l, defer: n })
        ] }, l))
      ]
    }
  );
}
const M = (e) => e.querySelector('[data-slot="menu-item"]:not([data-disabled])');
function ue({ search: e, field: n }) {
  P(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const r = requestAnimationFrame(() => n.current?.focus());
    return () => cancelAnimationFrame(r);
  }, [n]);
  function u(r) {
    if (r.key === "Tab" || r.key === "Escape" && !e.value) return;
    r.stopPropagation();
    const s = r.currentTarget.closest('[data-slot="menu"]'), d = s && M(s);
    r.key === "Escape" ? (r.preventDefault(), e.onValueChange("")) : d && (r.key === "ArrowDown" || r.key === "Enter") && (r.preventDefault(), r.key === "ArrowDown" ? d.focus() : d.click());
  }
  return /* @__PURE__ */ h("div", { className: a.search, children: [
    /* @__PURE__ */ t("span", { "aria-hidden": !0, className: a.icon, children: /* @__PURE__ */ t(E, { size: "1.05em" }) }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: n,
        type: "text",
        "aria-label": e.label,
        placeholder: e.placeholder,
        value: e.value,
        autoComplete: "off",
        spellCheck: !1,
        className: a.field,
        "data-slot": "menu-search",
        onChange: (r) => e.onValueChange(r.target.value),
        onKeyDown: u
      }
    )
  ] });
}
function ke({
  items: e,
  search: n,
  label: u,
  icon: r,
  trigger: s,
  contentClassName: d,
  disabled: m,
  side: g = "bottom",
  align: p = "end",
  ...c
}) {
  const l = I(), f = w(null), b = w(null), T = /* @__PURE__ */ t("div", { ref: F, className: a.viewport, children: /* @__PURE__ */ t(L, { items: e, defer: (o) => {
    f.current = o;
  }, role: n ? "menu" : void 0 }) });
  function R(o) {
    const C = b.current, N = o.target;
    if (!C || N === C || !o.currentTarget.contains(N)) return;
    const y = o.key.length === 1 && o.key !== " " && !o.ctrlKey && !o.metaKey && !o.altKey;
    !y && o.key !== "Backspace" && !(o.key === "ArrowUp" && N === M(o.currentTarget)) || (o.stopPropagation(), y || o.preventDefault(), C.focus());
  }
  return /* @__PURE__ */ h(i.Root, { ...c, children: [
    /* @__PURE__ */ t(i.Trigger, { asChild: !0, disabled: m, children: s ?? /* @__PURE__ */ h("button", { type: "button", className: a.trigger, children: [
      r != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: a.triggerIcon, children: r }),
      /* @__PURE__ */ t("span", { className: a.triggerLabel, children: u }),
      /* @__PURE__ */ t(B, { size: 15, strokeWidth: 1.8, "aria-hidden": !0, className: a.chevron })
    ] }) }),
    /* @__PURE__ */ t(i.Portal, { children: /* @__PURE__ */ t(
      i.Content,
      {
        ...l,
        className: [a.popup, d].filter(Boolean).join(" "),
        "data-slot": "menu",
        side: g,
        align: p,
        sideOffset: 6,
        collisionPadding: 8,
        loop: !0,
        onKeyDownCapture: n && R,
        role: n ? "dialog" : void 0,
        "aria-orientation": n ? void 0 : "vertical",
        onCloseAutoFocus: () => {
          const o = f.current;
          f.current = null, o && queueMicrotask(o);
        },
        children: n ? /* @__PURE__ */ h(D, { children: [
          /* @__PURE__ */ t(ue, { search: n, field: b }),
          /* @__PURE__ */ t("div", { className: a.rows, children: T })
        ] }) : T
      }
    ) })
  ] });
}
export {
  ke as DropdownMenu,
  ke as default
};
