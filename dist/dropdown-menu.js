import "./dropdown-menu.css";
import "./pui-foundation.css";
import { jsxs as g, jsx as t, Fragment as S } from "react/jsx-runtime";
import * as i from "@radix-ui/react-dropdown-menu";
import { motion as A } from "motion/react";
import { ChevronDown as B, Search as E, Check as K, ChevronRight as O } from "lucide-react";
import { useRef as v, useEffect as P, useState as x, Fragment as V } from "react";
import { m as D } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as F } from "./chunks/overlay-scrollbars-2wFbGt6t.js";
import { u as q } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as I } from "./theme.js";
/* empty css                               */
const z = "_trigger_4g9yv_2", j = "_triggerIcon_4g9yv_25", H = "_triggerLabel_4g9yv_26", W = "_chevron_4g9yv_27", G = "_popup_4g9yv_31 _surface_1a7cq_2", U = "_viewport_4g9yv_55", $ = "_rows_4g9yv_56", J = "_search_4g9yv_58", Q = "_field_4g9yv_68", X = "_list_4g9yv_81", Y = "_highlight_4g9yv_82", Z = "_row_4g9yv_56", ee = "_label_4g9yv_94", te = "_detail_4g9yv_121", re = "_end_4g9yv_121", ae = "_copy_4g9yv_126", ne = "_icon_4g9yv_127", oe = "_checked_4g9yv_130", ie = "_arrow_4g9yv_130", ce = "_line_4g9yv_134", n = {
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
  line: ce
};
function w({ row: e, children: a }) {
  return /* @__PURE__ */ g(S, { children: [
    e.icon != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: n.icon, children: e.icon }),
    /* @__PURE__ */ g("span", { className: n.copy, children: [
      /* @__PURE__ */ t("span", { children: e.label }),
      e.description != null && /* @__PURE__ */ t("span", { className: n.detail, children: e.description })
    ] }),
    "accessory" in e && e.accessory != null && /* @__PURE__ */ t("span", { className: n.end, children: e.accessory }),
    a
  ] });
}
const C = /* @__PURE__ */ t(K, { size: "1.05em", "aria-hidden": !0, className: n.checked }), b = (e, a) => ({
  className: n.row,
  disabled: e.disabled,
  textValue: e.label,
  "data-slot": "menu-item",
  style: { "--i": a }
});
function le({ entry: e, order: a, defer: u }) {
  const r = v(null), [c, d] = x(4), h = I();
  return /* @__PURE__ */ g(i.Sub, { onOpenChange: (m) => {
    if (!m || !r.current) return;
    const p = r.current.getBoundingClientRect();
    d(Math.max(p.left, window.innerWidth - p.right) < 216 ? -p.width + 12 : 4);
  }, children: [
    /* @__PURE__ */ t(i.SubTrigger, { ref: r, ...b(e, a), children: /* @__PURE__ */ t(w, { row: e, children: /* @__PURE__ */ t(O, { className: n.arrow, size: "1.05em", "aria-hidden": !0 }) }) }),
    /* @__PURE__ */ t(i.Portal, { children: /* @__PURE__ */ t(
      i.SubContent,
      {
        ...h,
        "data-slot": "submenu",
        className: n.popup,
        sideOffset: c,
        alignOffset: -5,
        collisionPadding: 8,
        loop: !0,
        children: /* @__PURE__ */ t("div", { ref: F, className: n.viewport, children: /* @__PURE__ */ t(L, { items: e.items, defer: u }) })
      }
    ) })
  ] });
}
function se({ entry: e, order: a, defer: u }) {
  switch (e.type) {
    case "label":
      return /* @__PURE__ */ t(i.Label, { className: n.label, children: /* @__PURE__ */ t(w, { row: e }) });
    case "checkbox":
      return /* @__PURE__ */ t(
        i.CheckboxItem,
        {
          ...b(e, a),
          checked: e.checked,
          onSelect: (r) => r.preventDefault(),
          onCheckedChange: e.onCheckedChange,
          children: /* @__PURE__ */ t(w, { row: e, children: e.checked && C })
        }
      );
    case "radio":
      return /* @__PURE__ */ g(
        i.RadioGroup,
        {
          value: e.value,
          "aria-label": e.label,
          onValueChange: (r) => u(() => e.onValueChange(r)),
          children: [
            e.label && /* @__PURE__ */ t(i.Label, { className: n.label, children: e.label }),
            e.options.map((r, c) => /* @__PURE__ */ t(i.RadioItem, { ...b(r, a + c), value: r.value, children: /* @__PURE__ */ t(w, { row: r, children: r.value === e.value && C }) }, r.value))
          ]
        }
      );
    case "submenu":
      return /* @__PURE__ */ t(le, { entry: e, order: a, defer: u });
    default:
      return /* @__PURE__ */ t(
        i.Item,
        {
          ...b(e, a),
          "data-danger": e.destructive || void 0,
          "aria-current": e.current || void 0,
          onSelect: () => {
            e.onSelect && u(e.onSelect);
          },
          children: /* @__PURE__ */ t(w, { row: e, children: e.current && C })
        }
      );
  }
}
function L({ items: e, defer: a, role: u }) {
  const r = q(), [c, d] = x(null), h = v(!1), m = v(0);
  P(() => () => window.clearTimeout(m.current), []);
  const p = (l, s) => s instanceof HTMLElement && l.contains(s) ? s.closest('[data-slot="menu-item"]') : null;
  return /* @__PURE__ */ g(
    "div",
    {
      className: n.list,
      role: u,
      "aria-orientation": u && "vertical",
      onPointerMoveCapture: () => {
        h.current = !0;
      },
      onKeyDownCapture: () => {
        h.current = !1;
      },
      onFocus: (l) => {
        const s = p(l.currentTarget, l.target);
        if (!s) return;
        window.clearTimeout(m.current);
        const f = { top: s.offsetTop, height: s.offsetHeight, danger: s.hasAttribute("data-danger") };
        d((_) => ({ ...f, glide: h.current && _ !== null }));
      },
      onBlur: (l) => {
        !p(l.currentTarget, l.target) || p(l.currentTarget, l.relatedTarget) || (window.clearTimeout(m.current), m.current = window.setTimeout(() => d(null), h.current ? 70 : 0));
      },
      children: [
        /* @__PURE__ */ t(
          A.span,
          {
            "aria-hidden": !0,
            className: n.highlight,
            "data-tone": c?.danger ? "danger" : void 0,
            initial: !1,
            animate: c ? { y: c.top, height: c.height, opacity: 1 } : { opacity: 0 },
            transition: {
              default: c?.glide && !r ? D.spring.morph : { duration: 0 },
              opacity: { duration: r ? 0 : D.duration.instant }
            }
          }
        ),
        e.map((l, s) => /* @__PURE__ */ g(V, { children: [
          s > 0 && l.separatorBefore && /* @__PURE__ */ t(i.Separator, { className: n.line }),
          /* @__PURE__ */ t(se, { entry: l, order: s, defer: a })
        ] }, s))
      ]
    }
  );
}
const M = (e) => e.querySelector('[data-slot="menu-item"]:not([data-disabled])');
function ue({ search: e, field: a }) {
  P(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const r = requestAnimationFrame(() => a.current?.focus());
    return () => cancelAnimationFrame(r);
  }, [a]);
  function u(r) {
    if (r.key === "Tab" || r.key === "Escape" && !e.value) return;
    r.stopPropagation();
    const c = r.currentTarget.closest('[data-slot="menu"]'), d = c && M(c);
    r.key === "Escape" ? (r.preventDefault(), e.onValueChange("")) : d && (r.key === "ArrowDown" || r.key === "Enter") && (r.preventDefault(), r.key === "ArrowDown" ? d.focus() : d.click());
  }
  return /* @__PURE__ */ g("div", { className: n.search, children: [
    /* @__PURE__ */ t("span", { "aria-hidden": !0, className: n.icon, children: /* @__PURE__ */ t(E, { size: "1.05em" }) }),
    /* @__PURE__ */ t(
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
        onChange: (r) => e.onValueChange(r.target.value),
        onKeyDown: u
      }
    )
  ] });
}
function be({
  items: e,
  search: a,
  label: u,
  icon: r,
  trigger: c,
  contentClassName: d,
  disabled: h,
  side: m = "bottom",
  align: p = "end",
  ...l
}) {
  const s = I(), f = v(null), _ = v(null), N = /* @__PURE__ */ t("div", { ref: F, className: n.viewport, children: /* @__PURE__ */ t(L, { items: e, defer: (o) => {
    f.current = o;
  }, role: a ? "menu" : void 0 }) });
  function R(o) {
    const y = _.current, k = o.target;
    if (!y || k === y || !o.currentTarget.contains(k)) return;
    const T = o.key.length === 1 && o.key !== " " && !o.ctrlKey && !o.metaKey && !o.altKey;
    !T && o.key !== "Backspace" && !(o.key === "ArrowUp" && k === M(o.currentTarget)) || (o.stopPropagation(), T || o.preventDefault(), y.focus());
  }
  return /* @__PURE__ */ g(i.Root, { ...l, children: [
    /* @__PURE__ */ t(i.Trigger, { asChild: !0, disabled: h, children: c ?? /* @__PURE__ */ g("button", { type: "button", className: n.trigger, children: [
      r != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: n.triggerIcon, children: r }),
      /* @__PURE__ */ t("span", { className: n.triggerLabel, children: u }),
      /* @__PURE__ */ t(B, { size: 15, strokeWidth: 1.8, "aria-hidden": !0, className: n.chevron })
    ] }) }),
    /* @__PURE__ */ t(i.Portal, { children: /* @__PURE__ */ t(
      i.Content,
      {
        ...s,
        className: [n.popup, d].filter(Boolean).join(" "),
        "data-slot": "menu",
        side: m,
        align: p,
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
        children: a ? /* @__PURE__ */ g(S, { children: [
          /* @__PURE__ */ t(ue, { search: a, field: _ }),
          /* @__PURE__ */ t("div", { className: n.rows, children: N })
        ] }) : N
      }
    ) })
  ] });
}
export {
  be as DropdownMenu,
  be as default
};
