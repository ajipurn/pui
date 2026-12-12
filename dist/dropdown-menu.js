import "./dropdown-menu.css";
import "./pui-foundation.css";
import { jsxs as h, jsx as t, Fragment as S } from "react/jsx-runtime";
import * as s from "@radix-ui/react-dropdown-menu";
import { motion as R } from "motion/react";
import { ChevronDown as A, Search as B, Check as E, ChevronRight as K } from "lucide-react";
import { useRef as _, useEffect as D, useState as P, Fragment as O } from "react";
import { m as y } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as x } from "./chunks/overlay-scrollbars-2wFbGt6t.js";
import { u as V } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as F } from "./theme.js";
/* empty css                               */
const q = "_trigger_19se3_2", z = "_triggerIcon_19se3_25", j = "_triggerLabel_19se3_26", H = "_chevron_19se3_27", W = "_popup_19se3_31 _surface_1a7cq_2", G = "_viewport_19se3_55", U = "_rows_19se3_56", $ = "_search_19se3_58", J = "_field_19se3_68", Q = "_list_19se3_81", X = "_highlight_19se3_82", Y = "_row_19se3_56", Z = "_label_19se3_94", ee = "_detail_19se3_121", te = "_end_19se3_121", re = "_copy_19se3_126", ae = "_icon_19se3_127", ne = "_checked_19se3_130", oe = "_arrow_19se3_130", ie = "_line_19se3_134", a = {
  trigger: q,
  triggerIcon: z,
  triggerLabel: j,
  chevron: H,
  popup: W,
  viewport: G,
  rows: U,
  search: $,
  field: J,
  list: Q,
  highlight: X,
  row: Y,
  label: Z,
  detail: ee,
  end: te,
  copy: re,
  icon: ae,
  checked: ne,
  arrow: oe,
  line: ie
};
function f({ row: e, children: n }) {
  return /* @__PURE__ */ h(S, { children: [
    e.icon != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: a.icon, children: e.icon }),
    /* @__PURE__ */ h("span", { className: a.copy, children: [
      /* @__PURE__ */ t("span", { children: e.label }),
      e.description != null && /* @__PURE__ */ t("span", { className: a.detail, children: e.description })
    ] }),
    "accessory" in e && e.accessory != null && /* @__PURE__ */ t("span", { className: a.end, children: e.accessory }),
    n
  ] });
}
const v = /* @__PURE__ */ t(E, { size: "1.05em", "aria-hidden": !0, className: a.checked }), k = (e, n) => ({
  className: a.row,
  disabled: e.disabled,
  textValue: e.label,
  "data-slot": "menu-item",
  style: { "--i": n }
});
function se({ entry: e, order: n, defer: u }) {
  const r = _(null), [c, d] = P(4), m = F();
  return /* @__PURE__ */ h(s.Sub, { onOpenChange: (g) => {
    if (!g || !r.current) return;
    const p = r.current.getBoundingClientRect();
    d(Math.max(p.left, window.innerWidth - p.right) < 216 ? -p.width + 12 : 4);
  }, children: [
    /* @__PURE__ */ t(s.SubTrigger, { ref: r, ...k(e, n), children: /* @__PURE__ */ t(f, { row: e, children: /* @__PURE__ */ t(K, { className: a.arrow, size: "1.05em", "aria-hidden": !0 }) }) }),
    /* @__PURE__ */ t(s.Portal, { children: /* @__PURE__ */ t(
      s.SubContent,
      {
        ...m,
        "data-slot": "submenu",
        className: a.popup,
        sideOffset: c,
        alignOffset: -5,
        collisionPadding: 8,
        loop: !0,
        children: /* @__PURE__ */ t("div", { ref: x, className: a.viewport, children: /* @__PURE__ */ t(I, { items: e.items, defer: u }) })
      }
    ) })
  ] });
}
function ce({ entry: e, order: n, defer: u }) {
  switch (e.type) {
    case "label":
      return /* @__PURE__ */ t(s.Label, { className: a.label, children: /* @__PURE__ */ t(f, { row: e }) });
    case "checkbox":
      return /* @__PURE__ */ t(
        s.CheckboxItem,
        {
          ...k(e, n),
          checked: e.checked,
          onSelect: (r) => r.preventDefault(),
          onCheckedChange: e.onCheckedChange,
          children: /* @__PURE__ */ t(f, { row: e, children: e.checked && v })
        }
      );
    case "radio":
      return /* @__PURE__ */ h(
        s.RadioGroup,
        {
          value: e.value,
          "aria-label": e.label,
          onValueChange: (r) => u(() => e.onValueChange(r)),
          children: [
            e.label && /* @__PURE__ */ t(s.Label, { className: a.label, children: e.label }),
            e.options.map((r, c) => /* @__PURE__ */ t(s.RadioItem, { ...k(r, n + c), value: r.value, children: /* @__PURE__ */ t(f, { row: r, children: r.value === e.value && v }) }, r.value))
          ]
        }
      );
    case "submenu":
      return /* @__PURE__ */ t(se, { entry: e, order: n, defer: u });
    default:
      return /* @__PURE__ */ t(
        s.Item,
        {
          ...k(e, n),
          "data-danger": e.destructive || void 0,
          "aria-current": e.current || void 0,
          onSelect: () => {
            e.onSelect && u(e.onSelect);
          },
          children: /* @__PURE__ */ t(f, { row: e, children: e.current && v })
        }
      );
  }
}
function I({ items: e, defer: n, role: u }) {
  const r = V(), [c, d] = P(null), m = _(!1), g = _(0);
  D(() => () => window.clearTimeout(g.current), []);
  const p = (l, i) => i instanceof HTMLElement && l.contains(i) ? i.closest('[data-slot="menu-item"]') : null;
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
      onFocus: (l) => {
        const i = p(l.currentTarget, l.target);
        if (!i) return;
        window.clearTimeout(g.current);
        const w = { top: i.offsetTop, height: i.offsetHeight, danger: i.hasAttribute("data-danger") };
        d((b) => ({ ...w, glide: m.current && b !== null }));
      },
      onBlur: (l) => {
        !p(l.currentTarget, l.target) || p(l.currentTarget, l.relatedTarget) || (window.clearTimeout(g.current), g.current = window.setTimeout(() => d(null), m.current ? 70 : 0));
      },
      children: [
        /* @__PURE__ */ t(
          R.span,
          {
            "aria-hidden": !0,
            className: a.highlight,
            "data-tone": c?.danger ? "danger" : void 0,
            initial: !1,
            animate: c ? { y: c.top, height: c.height, opacity: 1 } : { opacity: 0 },
            transition: {
              default: c?.glide && !r ? y.spring.morph : { duration: 0 },
              opacity: { duration: r ? 0 : y.duration.instant }
            }
          }
        ),
        e.map((l, i) => /* @__PURE__ */ h(O, { children: [
          i > 0 && l.separatorBefore && /* @__PURE__ */ t(s.Separator, { className: a.line }),
          /* @__PURE__ */ t(ce, { entry: l, order: i, defer: n })
        ] }, i))
      ]
    }
  );
}
const L = (e) => e.querySelector('[data-slot="menu-item"]:not([data-disabled])');
function le({ search: e, field: n }) {
  D(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const r = requestAnimationFrame(() => n.current?.focus());
    return () => cancelAnimationFrame(r);
  }, [n]);
  function u(r) {
    if (r.key === "Tab" || r.key === "Escape" && !e.value) return;
    r.stopPropagation();
    const c = r.currentTarget.closest('[data-slot="menu"]'), d = c && L(c);
    r.key === "Escape" ? (r.preventDefault(), e.onValueChange("")) : d && (r.key === "ArrowDown" || r.key === "Enter") && (r.preventDefault(), r.key === "ArrowDown" ? d.focus() : d.click());
  }
  return /* @__PURE__ */ h("div", { className: a.search, children: [
    /* @__PURE__ */ t("span", { "aria-hidden": !0, className: a.icon, children: /* @__PURE__ */ t(B, { size: "1.05em" }) }),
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
function be({
  items: e,
  search: n,
  label: u,
  icon: r,
  trigger: c,
  contentClassName: d,
  side: m = "bottom",
  align: g = "end",
  ...p
}) {
  const l = F(), i = _(null), w = _(null), b = /* @__PURE__ */ t("div", { ref: x, className: a.viewport, children: /* @__PURE__ */ t(I, { items: e, defer: (o) => {
    i.current = o;
  }, role: n ? "menu" : void 0 }) });
  function M(o) {
    const C = w.current, N = o.target;
    if (!C || N === C || !o.currentTarget.contains(N)) return;
    const T = o.key.length === 1 && o.key !== " " && !o.ctrlKey && !o.metaKey && !o.altKey;
    !T && o.key !== "Backspace" && !(o.key === "ArrowUp" && N === L(o.currentTarget)) || (o.stopPropagation(), T || o.preventDefault(), C.focus());
  }
  return /* @__PURE__ */ h(s.Root, { ...p, children: [
    /* @__PURE__ */ t(s.Trigger, { asChild: !0, children: c ?? /* @__PURE__ */ h("button", { type: "button", className: a.trigger, children: [
      r != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: a.triggerIcon, children: r }),
      /* @__PURE__ */ t("span", { className: a.triggerLabel, children: u }),
      /* @__PURE__ */ t(A, { size: 15, strokeWidth: 1.8, "aria-hidden": !0, className: a.chevron })
    ] }) }),
    /* @__PURE__ */ t(s.Portal, { children: /* @__PURE__ */ t(
      s.Content,
      {
        ...l,
        className: [a.popup, d].filter(Boolean).join(" "),
        "data-slot": "menu",
        side: m,
        align: g,
        sideOffset: 6,
        collisionPadding: 8,
        loop: !0,
        onKeyDownCapture: n && M,
        role: n ? "dialog" : void 0,
        "aria-orientation": n ? void 0 : "vertical",
        onCloseAutoFocus: () => {
          const o = i.current;
          i.current = null, o && queueMicrotask(o);
        },
        children: n ? /* @__PURE__ */ h(S, { children: [
          /* @__PURE__ */ t(le, { search: n, field: w }),
          /* @__PURE__ */ t("div", { className: a.rows, children: b })
        ] }) : b
      }
    ) })
  ] });
}
export {
  be as DropdownMenu,
  be as default
};
