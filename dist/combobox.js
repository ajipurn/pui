import "./combobox.css";
import "./pui-foundation.css";
import { jsxs as E, Fragment as le, jsx as t } from "react/jsx-runtime";
import { inputHints as ue, isComposing as fe } from "@ui-sdk/core";
import { useState as H, useRef as U, useImperativeHandle as me, useId as de, useMemo as N, useLayoutEffect as pe, useEffect as L } from "react";
import { DismissableLayer as he } from "@radix-ui/react-dismissable-layer";
import { AnimatePresence as ve, useIsPresent as ye, motion as _e } from "motion/react";
import { m as K } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as ge } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as we } from "./chunks/use-reduced-motion-D6botKIT.js";
import { createPortal as xe } from "react-dom";
import { u as be } from "./chunks/option-position-GZPTlh7V.js";
import { IconX as Pe, IconSelector as ke, IconSearch as De, IconCheck as Ce } from "@tabler/icons-react";
import { IconButton as Ie } from "./button.js";
import { Input as Se } from "./input.js";
import { u as Me, n as ze } from "./chunks/use-option-window-BevnTUKg.js";
import { u as Ae } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as Ee } from "./theme.js";
/* empty css                               */
const Ne = "_popup_5tolm_1 _surface_1a7cq_2", Le = "_viewport_5tolm_20", je = "_field_5tolm_28", Be = "_option_5tolm_29", Re = "_empty_5tolm_29", y = {
  popup: Ne,
  viewport: Le,
  field: je,
  option: Be,
  empty: Re
};
function qe({ children: D, viewport: u, ...n }) {
  const p = ye(), h = we();
  return L(() => ge(u.current), [u]), /* @__PURE__ */ t(he, { ...n, asChild: !0, inert: !p, children: /* @__PURE__ */ t(
    _e.div,
    {
      initial: !1,
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: h ? 0 : K.duration.exit, ease: K.ease.exit },
      children: /* @__PURE__ */ t("div", { ref: u, className: y.viewport, "data-slot": "combobox-viewport", children: D })
    }
  ) });
}
function ot({
  ref: D,
  label: u,
  options: n,
  value: p,
  defaultValue: h = "",
  onValueChange: W,
  size: X = "md",
  renderOption: j,
  placeholder: G = "Search or select…",
  emptyMessage: J = "No matches found",
  clearLabel: Q = "Clear selection",
  contentClassName: Y,
  onKeyDown: Z,
  onFocus: $,
  onBlur: O,
  onClick: V,
  disabled: s,
  readOnly: a,
  name: B,
  ..._
}) {
  const [g, w] = Ae(p, h, W), [C, f] = H(null), [c, x] = H(-1), l = U(null), R = U(null);
  me(D, () => l.current, []);
  const I = de(), r = C !== null && !s && !a, q = Ee(), { refs: S, elements: b, floatingStyles: ee, placement: te } = be(r), oe = b.reference && b.reference instanceof Element ? b.reference.closest('[role="dialog"], [role="alertdialog"]') : null, F = N(() => n.map((e) => [e.label, ...e.keywords ?? []].join(" ").toLowerCase()), [n]), m = C?.trim().toLowerCase(), i = N(
    () => m ? n.filter((e, o) => F[o].includes(m)) : n,
    [F, n, m]
  ), M = N(() => n.findIndex((e) => e.value === g), [n, g]), v = n[M], { mapOptions: re, listStyle: ne, pageSize: ie } = Me(R, r ? i.length : 0, c, M, m), P = c >= 0 && c < i.length, T = (e) => I + "-option-" + e;
  pe(() => {
    S.setReference(l.current);
  }, [S]), L(() => {
    (s || a) && f(null);
  }, [s, a]), L(() => {
    const e = l.current?.form;
    if (!e || p !== void 0) return;
    function o(A) {
      queueMicrotask(() => {
        A.defaultPrevented || (w(h), f(null));
      });
    }
    return e.addEventListener("reset", o), () => e.removeEventListener("reset", o);
  }, [_.form, p, w, h]);
  function d(e) {
    a || s || (x(-1), f(e));
  }
  function z(e) {
    e.disabled || (w(e.value), f(null));
  }
  function se(e) {
    if (Z?.(e), e.defaultPrevented || s || a || fe(e)) return;
    if (r && e.key === "Escape") {
      e.stopPropagation(), e.preventDefault(), f(null);
      return;
    }
    if (r && e.key === "Enter" && (P || m)) {
      e.preventDefault(), P ? z(i[c]) : i.length === 1 && z(i[0]);
      return;
    }
    const o = e.key === "PageDown" || e.key === "PageUp";
    if (!(!o && e.key !== "ArrowDown" && e.key !== "ArrowUp")) {
      if (e.preventDefault(), !r) {
        d("");
        return;
      }
      if (!o && !P && !m && v && !v.disabled) {
        x(M);
        return;
      }
      x(ze(i, c, e.key, ie));
    }
  }
  function ae(e, o, A) {
    const k = { active: c === o, selected: g === e.value };
    return /* @__PURE__ */ E(
      "div",
      {
        role: "option",
        id: T(o),
        "data-slot": "option",
        style: A,
        "aria-selected": k.selected,
        "aria-disabled": e.disabled || void 0,
        "data-active": k.active || void 0,
        "aria-setsize": i.length,
        "aria-posinset": o + 1,
        className: y.option,
        onPointerMove: (ce) => {
          !e.disabled && ce.pointerType !== "touch" && x(o);
        },
        onClick: () => z(e),
        children: [
          /* @__PURE__ */ t("span", { children: j ? j(e, k) : e.label }),
          k.selected && /* @__PURE__ */ t(Ce, { size: "var(--pui-icon-md)", "aria-hidden": !0 })
        ]
      },
      e.value
    );
  }
  return /* @__PURE__ */ E(le, { children: [
    /* @__PURE__ */ t(
      Se,
      {
        ...ue("search"),
        ..._,
        ref: l,
        size: X,
        label: u,
        role: "combobox",
        type: "text",
        disabled: s,
        className: [y.field, _.className].filter(Boolean).join(" "),
        readOnly: a,
        value: r ? C : v?.label ?? "",
        placeholder: v?.label ?? G,
        "aria-autocomplete": "list",
        "aria-expanded": r,
        "aria-controls": r ? I : void 0,
        "aria-activedescendant": r && P ? T(c) : void 0,
        onFocus: (e) => {
          $?.(e), e.defaultPrevented || d("");
        },
        onClick: (e) => {
          V?.(e), !e.defaultPrevented && !r && d("");
        },
        onBlur: (e) => {
          O?.(e), f(null);
        },
        onChange: (e) => d(e.currentTarget.value),
        onKeyDown: se,
        startAdornment: /* @__PURE__ */ t(De, { "aria-hidden": !0, size: "var(--_pui-icon)", onMouseDown: (e) => {
          e.preventDefault(), l.current?.focus();
        } }),
        endAdornment: v && !s && !a ? /* @__PURE__ */ t(
          Ie,
          {
            size: "xs",
            variant: "ghost",
            "aria-label": Q,
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => {
              w(""), l.current?.focus(), d("");
            },
            children: /* @__PURE__ */ t(Pe, { size: "var(--_pui-icon)", "aria-hidden": !0 })
          }
        ) : /* @__PURE__ */ t(ke, { "aria-hidden": !0, size: "var(--_pui-icon)", onMouseDown: (e) => {
          e.preventDefault(), l.current?.focus(), d("");
        } })
      }
    ),
    B && /* @__PURE__ */ t("input", { type: "hidden", name: B, form: _.form, value: g, disabled: s }),
    b.reference && xe(
      /* @__PURE__ */ t(ve, { children: r && /* @__PURE__ */ E(
        qe,
        {
          ...q,
          ref: S.setFloating,
          viewport: R,
          style: { ...ee, ...q.style },
          "data-slot": "combobox-popup",
          "data-side": te.split("-")[0],
          className: [y.popup, Y].filter(Boolean).join(" "),
          onMouseDown: (e) => e.preventDefault(),
          children: [
            /* @__PURE__ */ t("div", { id: I, role: "listbox", "aria-label": u + " options", style: ne, children: re(i, ae) }),
            !i.length && /* @__PURE__ */ t("div", { className: y.empty, role: "status", children: J })
          ]
        }
      ) }),
      oe ?? document.body
    )
  ] });
}
export {
  ot as Combobox
};
