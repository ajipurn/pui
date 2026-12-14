import "./dropdown-menu.css";
import "./pui-foundation.css";
import { jsxs as g, jsx as t, Fragment as D } from "react/jsx-runtime";
import * as i from "@radix-ui/react-dropdown-menu";
import { motion as A } from "motion/react";
import { IconChevronDown as B, IconSearch as E, IconCheck as K, IconChevronRight as O } from "@tabler/icons-react";
import { useRef as b, useEffect as S, useState as I, Fragment as V } from "react";
import { m as y } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as P } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as q } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as F } from "./theme.js";
/* empty css                               */
const z = "_trigger_171xg_2", j = "_triggerIcon_171xg_25", H = "_triggerLabel_171xg_26", W = "_chevron_171xg_27", G = "_popup_171xg_31 _surface_1a7cq_2", U = "_viewport_171xg_55", $ = "_rows_171xg_56", J = "_search_171xg_58", Q = "_field_171xg_68", X = "_list_171xg_81", Y = "_highlight_171xg_82", Z = "_row_171xg_56", ee = "_label_171xg_94", te = "_detail_171xg_121", re = "_end_171xg_121", ae = "_copy_171xg_126", ne = "_icon_171xg_127", oe = "_checked_171xg_127", ie = "_arrow_171xg_127", ce = "_line_171xg_139", n = {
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
  return /* @__PURE__ */ g(D, { children: [
    e.icon != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: n.icon, children: e.icon }),
    /* @__PURE__ */ g("span", { className: n.copy, children: [
      /* @__PURE__ */ t("span", { children: e.label }),
      e.description != null && /* @__PURE__ */ t("span", { className: n.detail, children: e.description })
    ] }),
    "accessory" in e && e.accessory != null && /* @__PURE__ */ t("span", { className: n.end, children: e.accessory }),
    a
  ] });
}
const N = /* @__PURE__ */ t(K, { size: "1.05em", "aria-hidden": !0, className: n.checked }), k = (e, a) => ({
  className: n.row,
  disabled: e.disabled,
  textValue: e.label,
  "data-slot": "menu-item",
  style: { "--i": a }
});
function le({ entry: e, order: a, defer: u }) {
  const r = b(null), [c, d] = I(4), h = F();
  return /* @__PURE__ */ g(i.Sub, { onOpenChange: (m) => {
    if (!m || !r.current) return;
    const p = r.current.getBoundingClientRect();
    d(Math.max(p.left, window.innerWidth - p.right) < 216 ? -p.width + 12 : 4);
  }, children: [
    /* @__PURE__ */ t(i.SubTrigger, { ref: r, ...k(e, a), children: /* @__PURE__ */ t(w, { row: e, children: /* @__PURE__ */ t(O, { className: n.arrow, size: "1.05em", "aria-hidden": !0 }) }) }),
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
        children: /* @__PURE__ */ t("div", { ref: P, className: n.viewport, children: /* @__PURE__ */ t(L, { items: e.items, defer: u }) })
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
          ...k(e, a),
          checked: e.checked,
          onSelect: (r) => r.preventDefault(),
          onCheckedChange: e.onCheckedChange,
          children: /* @__PURE__ */ t(w, { row: e, children: e.checked && N })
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
            e.options.map((r, c) => /* @__PURE__ */ t(i.RadioItem, { ...k(r, a + c), value: r.value, children: /* @__PURE__ */ t(w, { row: r, children: r.value === e.value && N }) }, r.value))
          ]
        }
      );
    case "submenu":
      return /* @__PURE__ */ t(le, { entry: e, order: a, defer: u });
    default:
      return /* @__PURE__ */ t(
        i.Item,
        {
          ...k(e, a),
          "data-danger": e.destructive || void 0,
          "aria-current": e.current || void 0,
          onSelect: () => {
            e.onSelect && u(e.onSelect);
          },
          children: /* @__PURE__ */ t(w, { row: e, children: e.current && N })
        }
      );
  }
}
function L({ items: e, defer: a, role: u }) {
  const r = q(), [c, d] = I(null), h = b(!1), m = b(0);
  S(() => () => window.clearTimeout(m.current), []);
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
              default: c?.glide && !r ? y.spring.morph : { duration: 0 },
              opacity: { duration: r ? 0 : y.duration.instant }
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
  S(() => {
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
    /* @__PURE__ */ t("span", { "aria-hidden": !0, className: n.icon, children: /* @__PURE__ */ t(E, { "aria-hidden": "true", size: "1.05em" }) }),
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
function ke({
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
  const s = F(), f = b(null), _ = b(null), v = /* @__PURE__ */ t("div", { ref: P, className: n.viewport, children: /* @__PURE__ */ t(L, { items: e, defer: (o) => {
    f.current = o;
  }, role: a ? "menu" : void 0 }) });
  function R(o) {
    const x = _.current, C = o.target;
    if (!x || C === x || !o.currentTarget.contains(C)) return;
    const T = o.key.length === 1 && o.key !== " " && !o.ctrlKey && !o.metaKey && !o.altKey;
    !T && o.key !== "Backspace" && !(o.key === "ArrowUp" && C === M(o.currentTarget)) || (o.stopPropagation(), T || o.preventDefault(), x.focus());
  }
  return /* @__PURE__ */ g(i.Root, { ...l, children: [
    /* @__PURE__ */ t(i.Trigger, { asChild: !0, disabled: h, children: c ?? /* @__PURE__ */ g("button", { type: "button", className: n.trigger, children: [
      r != null && /* @__PURE__ */ t("span", { "aria-hidden": !0, className: n.triggerIcon, children: r }),
      /* @__PURE__ */ t("span", { className: n.triggerLabel, children: u }),
      /* @__PURE__ */ t(B, { size: 15, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: n.chevron })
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
        children: a ? /* @__PURE__ */ g(D, { children: [
          /* @__PURE__ */ t(ue, { search: a, field: _ }),
          /* @__PURE__ */ t("div", { className: n.rows, children: v })
        ] }) : v
      }
    ) })
  ] });
}
export {
  ke as DropdownMenu,
  ke as default
};
