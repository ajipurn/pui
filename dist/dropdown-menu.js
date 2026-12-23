import "./dropdown-menu.css";
import "./pui-foundation.css";
import { jsxs as p, jsx as r, Fragment as S } from "react/jsx-runtime";
import * as i from "@radix-ui/react-dropdown-menu";
import { motion as A } from "motion/react";
import { IconChevronDown as B, IconSearch as E, IconCheck as K, IconChevronRight as O } from "@tabler/icons-react";
import { useRef as w, useEffect as I, useState as P, Fragment as V } from "react";
import { m as D } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as x } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as q } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as F } from "./theme.js";
/* empty css                               */
const z = "_trigger_ryyr9_2", j = "_triggerIcon_ryyr9_25", H = "_triggerLabel_ryyr9_26", W = "_chevron_ryyr9_27", G = "_popup_ryyr9_31 _surface_1a7cq_2", U = "_viewport_ryyr9_55", $ = "_rows_ryyr9_56", J = "_search_ryyr9_58", Q = "_field_ryyr9_68", X = "_list_ryyr9_81", Y = "_highlight_ryyr9_82", Z = "_row_ryyr9_56", ee = "_label_ryyr9_94", re = "_detail_ryyr9_123", te = "_end_ryyr9_123", ae = "_copy_ryyr9_128", ne = "_icon_ryyr9_129", oe = "_checked_ryyr9_129", ie = "_arrow_ryyr9_129", ce = "_line_ryyr9_141", n = {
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
  detail: re,
  end: te,
  copy: ae,
  icon: ne,
  checked: oe,
  arrow: ie,
  line: ce
};
function y({ row: e, children: a }) {
  return /* @__PURE__ */ p(S, { children: [
    e.icon != null && /* @__PURE__ */ r("span", { "aria-hidden": !0, className: n.icon, children: e.icon }),
    /* @__PURE__ */ p("span", { className: n.copy, children: [
      /* @__PURE__ */ r("span", { children: e.label }),
      e.description != null && /* @__PURE__ */ r("span", { className: n.detail, children: e.description })
    ] }),
    "accessory" in e && e.accessory != null && /* @__PURE__ */ r("span", { className: n.end, children: e.accessory }),
    a
  ] });
}
const N = /* @__PURE__ */ r(K, { size: "1.05em", "aria-hidden": !0, className: n.checked }), b = (e, a) => ({
  className: n.row,
  disabled: e.disabled,
  textValue: e.label,
  "data-slot": "menu-item",
  style: { "--i": a }
});
function le({ entry: e, order: a, defer: u }) {
  const t = w(null), [c, d] = P(4), m = F();
  return /* @__PURE__ */ p(i.Sub, { onOpenChange: (g) => {
    if (!g || !t.current) return;
    const h = t.current.getBoundingClientRect();
    d(Math.max(h.left, window.innerWidth - h.right) < 216 ? -h.width + 12 : 4);
  }, children: [
    /* @__PURE__ */ r(i.SubTrigger, { ref: t, ...b(e, a), children: /* @__PURE__ */ r(y, { row: e, children: /* @__PURE__ */ r(O, { className: n.arrow, size: "1.05em", "aria-hidden": !0 }) }) }),
    /* @__PURE__ */ r(i.Portal, { children: /* @__PURE__ */ r(
      i.SubContent,
      {
        ...m,
        "data-slot": "submenu",
        className: n.popup,
        sideOffset: c,
        alignOffset: -5,
        collisionPadding: 8,
        loop: !0,
        children: /* @__PURE__ */ r("div", { ref: x, className: n.viewport, children: /* @__PURE__ */ r(L, { items: e.items, defer: u }) })
      }
    ) })
  ] });
}
function se({ entry: e, order: a, defer: u }) {
  switch (e.type) {
    case "label":
      return /* @__PURE__ */ r(i.Label, { className: n.label, children: /* @__PURE__ */ r(y, { row: e }) });
    case "checkbox":
      return /* @__PURE__ */ r(
        i.CheckboxItem,
        {
          ...b(e, a),
          checked: e.checked,
          onSelect: (t) => t.preventDefault(),
          onCheckedChange: e.onCheckedChange,
          children: /* @__PURE__ */ r(y, { row: e, children: e.checked && N })
        }
      );
    case "radio":
      return /* @__PURE__ */ p(
        i.RadioGroup,
        {
          value: e.value,
          "aria-label": e.label,
          onValueChange: (t) => u(() => e.onValueChange(t)),
          children: [
            e.label && /* @__PURE__ */ r(i.Label, { className: n.label, children: e.label }),
            e.options.map((t, c) => /* @__PURE__ */ r(i.RadioItem, { ...b(t, a + c), value: t.value, children: /* @__PURE__ */ r(y, { row: t, children: t.value === e.value && N }) }, t.value))
          ]
        }
      );
    case "submenu":
      return /* @__PURE__ */ r(le, { entry: e, order: a, defer: u });
    default:
      return /* @__PURE__ */ r(
        i.Item,
        {
          ...b(e, a),
          "data-danger": e.destructive || void 0,
          "aria-current": e.current || void 0,
          onSelect: () => {
            e.onSelect && u(e.onSelect);
          },
          children: /* @__PURE__ */ r(y, { row: e, children: e.current && N })
        }
      );
  }
}
function L({ items: e, defer: a, role: u }) {
  const t = q(), [c, d] = P(null), m = w(!1), g = w(0);
  I(() => () => window.clearTimeout(g.current), []);
  const h = (l, s) => s instanceof HTMLElement && l.contains(s) ? s.closest('[data-slot="menu-item"]') : null;
  return /* @__PURE__ */ p(
    "div",
    {
      className: n.list,
      role: u,
      "aria-orientation": u && "vertical",
      onPointerMoveCapture: () => {
        m.current = !0;
      },
      onKeyDownCapture: () => {
        m.current = !1;
      },
      onFocus: (l) => {
        const s = h(l.currentTarget, l.target);
        if (!s) return;
        window.clearTimeout(g.current);
        const f = { top: s.offsetTop, height: s.offsetHeight, danger: s.hasAttribute("data-danger") };
        d((_) => ({ ...f, glide: m.current && _ !== null }));
      },
      onBlur: (l) => {
        !h(l.currentTarget, l.target) || h(l.currentTarget, l.relatedTarget) || (window.clearTimeout(g.current), g.current = window.setTimeout(() => d(null), m.current ? 70 : 0));
      },
      children: [
        /* @__PURE__ */ r(
          A.span,
          {
            "aria-hidden": !0,
            className: n.highlight,
            "data-tone": c?.danger ? "danger" : void 0,
            initial: !1,
            animate: c ? { y: c.top, height: c.height, opacity: 1 } : { opacity: 0 },
            transition: {
              default: c?.glide && !t ? D.spring.morph : { duration: 0 },
              opacity: { duration: t ? 0 : D.duration.instant }
            }
          }
        ),
        e.map((l, s) => /* @__PURE__ */ p(V, { children: [
          s > 0 && l.separatorBefore && /* @__PURE__ */ r(i.Separator, { className: n.line }),
          /* @__PURE__ */ r(se, { entry: l, order: s, defer: a })
        ] }, s))
      ]
    }
  );
}
const M = (e) => e.querySelector('[data-slot="menu-item"]:not([data-disabled])');
function ue({ search: e, field: a }) {
  I(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const t = requestAnimationFrame(() => a.current?.focus());
    return () => cancelAnimationFrame(t);
  }, [a]);
  function u(t) {
    if (t.key === "Tab" || t.key === "Escape" && !e.value) return;
    t.stopPropagation();
    const c = t.currentTarget.closest('[data-slot="menu"]'), d = c && M(c);
    t.key === "Escape" ? (t.preventDefault(), e.onValueChange("")) : d && (t.key === "ArrowDown" || t.key === "Enter") && (t.preventDefault(), t.key === "ArrowDown" ? d.focus() : d.click());
  }
  return /* @__PURE__ */ p("div", { className: n.search, children: [
    /* @__PURE__ */ r("span", { "aria-hidden": !0, className: n.icon, children: /* @__PURE__ */ r(E, { "aria-hidden": "true", size: "1.05em" }) }),
    /* @__PURE__ */ r(
      "input",
      {
        ref: a,
        type: "text",
        "aria-label": e.label,
        placeholder: e.placeholder,
        value: e.value,
        autoComplete: "off",
        spellCheck: !1,
        className: n.field,
        "data-slot": "menu-search",
        onChange: (t) => e.onValueChange(t.target.value),
        onKeyDown: u
      }
    )
  ] });
}
function be({
  items: e,
  search: a,
  label: u,
  icon: t,
  trigger: c,
  contentClassName: d,
  disabled: m,
  side: g = "bottom",
  align: h = "end",
  ...l
}) {
  const s = F(), f = w(null), _ = w(null), v = /* @__PURE__ */ r("div", { ref: x, className: n.viewport, children: /* @__PURE__ */ r(L, { items: e, defer: (o) => {
    f.current = o;
  }, role: a ? "menu" : void 0 }) });
  function R(o) {
    const k = _.current, C = o.target;
    if (!k || C === k || !o.currentTarget.contains(C)) return;
    const T = o.key.length === 1 && o.key !== " " && !o.ctrlKey && !o.metaKey && !o.altKey;
    !T && o.key !== "Backspace" && !(o.key === "ArrowUp" && C === M(o.currentTarget)) || (o.stopPropagation(), T || o.preventDefault(), k.focus());
  }
  return /* @__PURE__ */ p(i.Root, { ...l, children: [
    /* @__PURE__ */ r(i.Trigger, { asChild: !0, disabled: m, children: c ?? /* @__PURE__ */ p("button", { type: "button", className: n.trigger, children: [
      t != null && /* @__PURE__ */ r("span", { "aria-hidden": !0, className: n.triggerIcon, children: t }),
      /* @__PURE__ */ r("span", { className: n.triggerLabel, children: u }),
      /* @__PURE__ */ r(B, { size: 15, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: n.chevron })
    ] }) }),
    /* @__PURE__ */ r(i.Portal, { children: /* @__PURE__ */ r(
      i.Content,
      {
        ...s,
        className: [n.popup, d].filter(Boolean).join(" "),
        "data-slot": "menu",
        side: g,
        align: h,
        sideOffset: 6,
        collisionPadding: 8,
        loop: !0,
        onKeyDownCapture: a && R,
        onEscapeKeyDown: (o) => {
          a?.value && o.target === _.current && o.preventDefault();
        },
        role: a ? "dialog" : void 0,
        "aria-orientation": a ? void 0 : "vertical",
        onCloseAutoFocus: () => {
          const o = f.current;
          f.current = null, o && queueMicrotask(o);
        },
        children: a ? /* @__PURE__ */ p(S, { children: [
          /* @__PURE__ */ r(ue, { search: a, field: _ }),
          /* @__PURE__ */ r("div", { className: n.rows, children: v })
        ] }) : v
      }
    ) })
  ] });
}
export {
  be as DropdownMenu,
  be as default
};
