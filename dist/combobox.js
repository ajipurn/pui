import "./combobox.css";
import "./pui-foundation.css";
import { jsxs as I, Fragment as le, jsx as t } from "react/jsx-runtime";
import { inputHints as ue, isComposing as fe } from "@ui-sdk/core";
import { useState as U, useRef as H, useImperativeHandle as me, useId as de, useMemo as N, useLayoutEffect as pe, useEffect as L } from "react";
import { DismissableLayer as he } from "@radix-ui/react-dismissable-layer";
import { AnimatePresence as ve, useIsPresent as we, motion as ye } from "motion/react";
import { m as K } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as ge } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as _e } from "./chunks/use-reduced-motion-D6botKIT.js";
import { createPortal as xe } from "react-dom";
import { u as be } from "./chunks/option-position-GZPTlh7V.js";
import { X as De, ChevronsUpDown as Pe, Search as ke, Check as Ce } from "lucide-react";
import { IconButton as ze } from "./button.js";
import { Input as Me } from "./input.js";
import { u as Se, n as Ae } from "./chunks/use-option-window-BevnTUKg.js";
import { u as Ee } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as Ie } from "./theme.js";
/* empty css                               */
const Ne = "_popup_wv9ze_1 _surface_1a7cq_2", Le = "_viewport_wv9ze_20", je = "_field_wv9ze_28", Be = "_option_wv9ze_29", Re = "_empty_wv9ze_29", w = {
  popup: Ne,
  viewport: Le,
  field: je,
  option: Be,
  empty: Re
};
function qe({ children: k, viewport: u, ...n }) {
  const p = we(), h = _e();
  return L(() => ge(u.current), [u]), /* @__PURE__ */ t(he, { ...n, asChild: !0, inert: !p, children: /* @__PURE__ */ t(
    ye.div,
    {
      initial: !1,
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: h ? 0 : K.duration.exit, ease: K.ease.exit },
      children: /* @__PURE__ */ t("div", { ref: u, className: w.viewport, "data-slot": "combobox-viewport", children: k })
    }
  ) });
}
function ot({
  ref: k,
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
  ...y
}) {
  const [g, _] = Ee(p, h, W), [C, f] = U(null), [c, x] = U(-1), l = H(null), R = H(null);
  me(k, () => l.current, []);
  const z = de(), r = C !== null && !s && !a, q = Ie(), { refs: M, elements: b, floatingStyles: ee, placement: te } = be(r), oe = b.reference && b.reference instanceof Element ? b.reference.closest('[role="dialog"], [role="alertdialog"]') : null, F = N(() => n.map((e) => [e.label, ...e.keywords ?? []].join(" ").toLowerCase()), [n]), m = C?.trim().toLowerCase(), i = N(
    () => m ? n.filter((e, o) => F[o].includes(m)) : n,
    [F, n, m]
  ), S = N(() => n.findIndex((e) => e.value === g), [n, g]), v = n[S], { mapOptions: re, listStyle: ne, pageSize: ie } = Se(R, r ? i.length : 0, c, S, m), D = c >= 0 && c < i.length, T = (e) => z + "-option-" + e;
  pe(() => {
    M.setReference(l.current);
  }, [M]), L(() => {
    (s || a) && f(null);
  }, [s, a]), L(() => {
    const e = l.current?.form;
    if (!e || p !== void 0) return;
    function o(E) {
      queueMicrotask(() => {
        E.defaultPrevented || (_(h), f(null));
      });
    }
    return e.addEventListener("reset", o), () => e.removeEventListener("reset", o);
  }, [y.form, p, _, h]);
  function d(e) {
    a || s || (x(-1), f(e));
  }
  function A(e) {
    e.disabled || (_(e.value), f(null));
  }
  function se(e) {
    if (Z?.(e), e.defaultPrevented || s || a || fe(e)) return;
    if (r && e.key === "Escape") {
      e.stopPropagation(), e.preventDefault(), f(null);
      return;
    }
    if (r && e.key === "Enter" && (D || m)) {
      e.preventDefault(), D ? A(i[c]) : i.length === 1 && A(i[0]);
      return;
    }
    const o = e.key === "PageDown" || e.key === "PageUp";
    if (!(!o && e.key !== "ArrowDown" && e.key !== "ArrowUp")) {
      if (e.preventDefault(), !r) {
        d("");
        return;
      }
      if (!o && !D && !m && v && !v.disabled) {
        x(S);
        return;
      }
      x(Ae(i, c, e.key, ie));
    }
  }
  function ae(e, o, E) {
    const P = { active: c === o, selected: g === e.value };
    return /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: T(o),
        "data-slot": "option",
        style: E,
        "aria-selected": P.selected,
        "aria-disabled": e.disabled || void 0,
        "data-active": P.active || void 0,
        "aria-setsize": i.length,
        "aria-posinset": o + 1,
        className: w.option,
        onPointerMove: (ce) => {
          !e.disabled && ce.pointerType !== "touch" && x(o);
        },
        onClick: () => A(e),
        children: [
          /* @__PURE__ */ t("span", { children: j ? j(e, P) : e.label }),
          P.selected && /* @__PURE__ */ t(Ce, { size: "1.1em", "aria-hidden": !0 })
        ]
      },
      e.value
    );
  }
  return /* @__PURE__ */ I(le, { children: [
    /* @__PURE__ */ t(
      Me,
      {
        ...ue("search"),
        ...y,
        ref: l,
        size: X,
        label: u,
        role: "combobox",
        type: "text",
        disabled: s,
        className: [w.field, y.className].filter(Boolean).join(" "),
        readOnly: a,
        value: r ? C : v?.label ?? "",
        placeholder: v?.label ?? G,
        "aria-autocomplete": "list",
        "aria-expanded": r,
        "aria-controls": r ? z : void 0,
        "aria-activedescendant": r && D ? T(c) : void 0,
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
        startAdornment: /* @__PURE__ */ t(ke, { "aria-hidden": !0, size: "1.1em", onMouseDown: (e) => {
          e.preventDefault(), l.current?.focus();
        } }),
        endAdornment: v && !s && !a ? /* @__PURE__ */ t(
          ze,
          {
            size: "xs",
            variant: "ghost",
            "aria-label": Q,
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => {
              _(""), l.current?.focus(), d("");
            },
            children: /* @__PURE__ */ t(De, { size: "1.1em", "aria-hidden": !0 })
          }
        ) : /* @__PURE__ */ t(Pe, { "aria-hidden": !0, size: "1.1em", onMouseDown: (e) => {
          e.preventDefault(), l.current?.focus(), d("");
        } })
      }
    ),
    B && /* @__PURE__ */ t("input", { type: "hidden", name: B, form: y.form, value: g, disabled: s }),
    b.reference && xe(
      /* @__PURE__ */ t(ve, { children: r && /* @__PURE__ */ I(
        qe,
        {
          ...q,
          ref: M.setFloating,
          viewport: R,
          style: { ...ee, ...q.style },
          "data-slot": "combobox-popup",
          "data-side": te.split("-")[0],
          className: [w.popup, Y].filter(Boolean).join(" "),
          onMouseDown: (e) => e.preventDefault(),
          children: [
            /* @__PURE__ */ t("div", { id: z, role: "listbox", "aria-label": u + " options", style: ne, children: re(i, ae) }),
            !i.length && /* @__PURE__ */ t("div", { className: w.empty, role: "status", children: J })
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
