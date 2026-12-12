import "./combobox.css";
import "./pui-foundation.css";
import { jsxs as A, Fragment as ce, jsx as t } from "react/jsx-runtime";
import { inputHints as ue, isComposing as de } from "@ui-sdk/core";
import { useState as T, useRef as H, useImperativeHandle as fe, useId as me, useMemo as I, useLayoutEffect as pe, useEffect as N } from "react";
import { DismissableLayer as he } from "@radix-ui/react-dismissable-layer";
import { AnimatePresence as ve, useIsPresent as we, motion as ye } from "motion/react";
import { m as K } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as ge } from "./chunks/overlay-scrollbars-2wFbGt6t.js";
import { u as xe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { createPortal as _e } from "react-dom";
import { offset as be, flip as De, shift as Pe, size as ke, useFloating as ze, autoUpdate as Ce } from "@floating-ui/react-dom";
import { X as Me, ChevronsUpDown as Ee, Search as Se, Check as Ae } from "lucide-react";
import { IconButton as Ie } from "./button.js";
import { Input as Ne } from "./input.js";
import { u as Le, n as je } from "./chunks/use-option-window-BevnTUKg.js";
import { u as Be } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as Fe } from "./theme.js";
/* empty css                               */
const Re = "_popup_wv9ze_1 _surface_1a7cq_2", Ue = "_viewport_wv9ze_20", qe = "_field_wv9ze_28", Te = "_option_wv9ze_29", He = "_empty_wv9ze_29", y = {
  popup: Re,
  viewport: Ue,
  field: qe,
  option: Te,
  empty: He
};
function Ke({ children: f, viewport: i, ...o }) {
  const s = we(), h = xe();
  return N(() => ge(i.current), [i]), /* @__PURE__ */ t(he, { ...o, asChild: !0, inert: !s, children: /* @__PURE__ */ t(
    ye.div,
    {
      initial: !1,
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: h ? 0 : K.duration.exit, ease: K.ease.exit },
      children: /* @__PURE__ */ t("div", { ref: i, className: y.viewport, "data-slot": "combobox-viewport", children: f })
    }
  ) });
}
const We = [
  be(5),
  De({ padding: 8 }),
  Pe({ padding: 8 }),
  ke({ padding: 8, apply({ elements: f, rects: i, availableHeight: o, availableWidth: s }) {
    f.floating.style.width = Math.min(i.reference.width, s) + "px", f.floating.style.setProperty("--_max-height", Math.max(0, o) + "px");
  } })
];
function lt({
  ref: f,
  label: i,
  options: o,
  value: s,
  defaultValue: h = "",
  onValueChange: W,
  size: X = "md",
  renderOption: L,
  placeholder: G = "Search or select…",
  emptyMessage: J = "No matches found",
  clearLabel: Q = "Clear selection",
  contentClassName: Y,
  onKeyDown: Z,
  onFocus: $,
  onBlur: V,
  onClick: O,
  disabled: a,
  readOnly: l,
  name: j,
  ...g
}) {
  const [x, _] = Be(s, h, W), [k, m] = T(null), [c, b] = T(-1), u = H(null), B = H(null);
  fe(f, () => u.current, []);
  const z = me(), n = k !== null && !a && !l, F = Fe(), { refs: C, elements: D, floatingStyles: ee, placement: te } = ze({
    open: n,
    strategy: "fixed",
    placement: "bottom-start",
    middleware: We,
    whileElementsMounted: Ce
  }), oe = D.reference && D.reference instanceof Element ? D.reference.closest('[role="dialog"], [role="alertdialog"]') : null, R = I(() => o.map((e) => [e.label, ...e.keywords ?? []].join(" ").toLowerCase()), [o]), v = k?.trim().toLowerCase(), d = I(
    () => v ? o.filter((e, r) => R[r].includes(v)) : o,
    [R, o, v]
  ), M = I(() => o.findIndex((e) => e.value === x), [o, x]), w = o[M], { mapOptions: re, listStyle: ne, pageSize: ie } = Le(B, n ? d.length : 0, c, M, v), E = c >= 0 && c < d.length, U = (e) => z + "-option-" + e;
  pe(() => {
    C.setReference(u.current);
  }, [C]), N(() => {
    (a || l) && m(null);
  }, [a, l]), N(() => {
    const e = u.current?.form;
    if (!e || s !== void 0) return;
    function r(S) {
      queueMicrotask(() => {
        S.defaultPrevented || (_(h), m(null));
      });
    }
    return e.addEventListener("reset", r), () => e.removeEventListener("reset", r);
  }, [g.form, s, _, h]);
  function p(e) {
    l || a || (b(-1), m(e));
  }
  function q(e) {
    e.disabled || (_(e.value), m(null));
  }
  function ae(e) {
    if (Z?.(e), e.defaultPrevented || a || l || de(e)) return;
    if (n && e.key === "Escape") {
      e.stopPropagation(), e.preventDefault(), m(null);
      return;
    }
    if (n && e.key === "Enter" && E) {
      e.preventDefault(), q(d[c]);
      return;
    }
    const r = e.key === "PageDown" || e.key === "PageUp";
    if (!(!r && e.key !== "ArrowDown" && e.key !== "ArrowUp")) {
      if (e.preventDefault(), !n) {
        p("");
        return;
      }
      if (!r && !E && !v && w && !w.disabled) {
        b(M);
        return;
      }
      b(je(d, c, e.key, ie));
    }
  }
  function se(e, r, S) {
    const P = { active: c === r, selected: x === e.value };
    return /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: U(r),
        "data-slot": "option",
        style: S,
        "aria-selected": P.selected,
        "aria-disabled": e.disabled || void 0,
        "data-active": P.active || void 0,
        "aria-setsize": d.length,
        "aria-posinset": r + 1,
        className: y.option,
        onPointerMove: (le) => {
          !e.disabled && le.pointerType !== "touch" && b(r);
        },
        onClick: () => q(e),
        children: [
          /* @__PURE__ */ t("span", { children: L ? L(e, P) : e.label }),
          P.selected && /* @__PURE__ */ t(Ae, { size: "1.1em", "aria-hidden": !0 })
        ]
      },
      e.value
    );
  }
  return /* @__PURE__ */ A(ce, { children: [
    /* @__PURE__ */ t(
      Ne,
      {
        ...ue("search"),
        ...g,
        ref: u,
        size: X,
        label: i,
        role: "combobox",
        type: "text",
        disabled: a,
        className: [y.field, g.className].filter(Boolean).join(" "),
        readOnly: l,
        value: n ? k : w?.label ?? "",
        placeholder: w?.label ?? G,
        "aria-autocomplete": "list",
        "aria-expanded": n,
        "aria-controls": n ? z : void 0,
        "aria-activedescendant": n && E ? U(c) : void 0,
        onFocus: (e) => {
          $?.(e), e.defaultPrevented || p("");
        },
        onClick: (e) => {
          O?.(e), !e.defaultPrevented && !n && p("");
        },
        onBlur: (e) => {
          V?.(e), m(null);
        },
        onChange: (e) => p(e.currentTarget.value),
        onKeyDown: ae,
        startAdornment: /* @__PURE__ */ t(Se, { "aria-hidden": !0, size: "1.1em", onMouseDown: (e) => {
          e.preventDefault(), u.current?.focus();
        } }),
        endAdornment: w && !a && !l ? /* @__PURE__ */ t(
          Ie,
          {
            size: "xs",
            variant: "ghost",
            "aria-label": Q,
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => {
              _(""), u.current?.focus(), p("");
            },
            children: /* @__PURE__ */ t(Me, { size: "1.1em", "aria-hidden": !0 })
          }
        ) : /* @__PURE__ */ t(Ee, { "aria-hidden": !0, size: "1.1em", onMouseDown: (e) => {
          e.preventDefault(), u.current?.focus(), p("");
        } })
      }
    ),
    j && /* @__PURE__ */ t("input", { type: "hidden", name: j, form: g.form, value: x, disabled: a }),
    D.reference && _e(
      /* @__PURE__ */ t(ve, { children: n && /* @__PURE__ */ A(
        Ke,
        {
          ...F,
          ref: C.setFloating,
          viewport: B,
          style: { ...ee, ...F.style },
          "data-slot": "combobox-popup",
          "data-side": te.split("-")[0],
          className: [y.popup, Y].filter(Boolean).join(" "),
          onMouseDown: (e) => e.preventDefault(),
          children: [
            /* @__PURE__ */ t("div", { id: z, role: "listbox", "aria-label": i + " options", style: ne, children: re(d, se) }),
            !d.length && /* @__PURE__ */ t("div", { className: y.empty, role: "status", children: J })
          ]
        }
      ) }),
      oe ?? document.body
    )
  ] });
}
export {
  lt as Combobox
};
