import "./dialog.css";
import { jsxs as m, jsx as e, Fragment as L } from "react/jsx-runtime";
import * as a from "@radix-ui/react-dialog";
import { createContext as S, useState as M, useRef as P, useCallback as H, useContext as T, useLayoutEffect as A, Children as I } from "react";
import { useReducedMotion as z, AnimatePresence as B, motion as $ } from "motion/react";
import { X as W } from "lucide-react";
import { Button as F } from "./button.js";
import { m as o } from "./chunks/pui-foundation-BrmobllZ.js";
const X = "_overlay_1o67o_3", G = "_content_1o67o_5", J = "_keyframes_1o67o_7", K = "_header_1o67o_14", Q = "_title_1o67o_15", V = "_description_1o67o_16", Y = "_swap_1o67o_18", Z = "_close_1o67o_22", ee = "_body_1o67o_25", te = "_pinned_1o67o_50", oe = "_footer_1o67o_52", n = {
  overlay: X,
  content: G,
  keyframes: J,
  header: K,
  title: Q,
  description: V,
  swap: Y,
  close: Z,
  body: ee,
  pinned: te,
  footer: oe
}, U = S(null), q = S(!0);
function ne({ open: i, defaultOpen: r = !1, onOpenChange: c, ...p }) {
  const [C, d] = M(r), l = i ?? C, y = H((h) => {
    i === void 0 && d(h), c?.(h);
  }, [i, c]);
  return /* @__PURE__ */ e(U.Provider, { value: l, children: /* @__PURE__ */ e(q.Provider, { value: p.modal ?? !0, children: /* @__PURE__ */ e(a.Root, { ...p, open: l, onOpenChange: y }) }) });
}
const ue = a.Trigger, fe = a.Close, N = { duration: o.duration.instant }, R = { duration: o.duration.fast, ease: [...o.ease.standard] };
function j({ text: i }) {
  const r = z();
  return /* @__PURE__ */ e(B, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ e($.span, { className: n.swap, initial: r ? !1 : { opacity: 0, y: "0.3em", filter: `blur(${o.blur.soft}px)` }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, exit: r ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${o.blur.subtle}px)`, transition: { duration: o.duration.fast, ease: [...o.ease.standard] } }, transition: { duration: o.duration.standard, ease: [...o.ease.enter] }, children: i }, i) });
}
function ae({ title: i, description: r, children: c, className: p, onPointerDownOutside: C, footer: d, width: l, style: y, onCloseAutoFocus: h, ...D }) {
  const s = T(U), O = T(q), u = z(), b = P({ open: s, at: 0 });
  A(() => {
    b.current = { open: s, at: performance.now() };
  }, [s]);
  const v = (g) => {
    C?.(g), s !== null && (!b.current.open || g.detail.originalEvent.timeStamp < b.current.at) && g.preventDefault();
  }, x = P(null);
  A(() => {
    s && (x.current = document.activeElement instanceof HTMLElement ? document.activeElement : null);
  }, [s]);
  const k = (g) => {
    if (h?.(g), g.defaultPrevented) return;
    const w = x.current;
    queueMicrotask(() => {
      (!document.activeElement || document.activeElement === document.body) && w?.isConnected && w.focus();
    });
  }, _ = { "aria-modal": O || void 0, ...r ? null : { "aria-describedby": void 0 } }, f = l === void 0 ? y : { ...y, "--dialog-width": typeof l == "number" ? `${l}px` : l }, E = [n.content, d ? n.pinned : "", p].filter(Boolean).join(" "), t = /* @__PURE__ */ m(L, { children: [
    /* @__PURE__ */ m("div", { className: n.header, children: [
      /* @__PURE__ */ m("div", { children: [
        /* @__PURE__ */ e(a.Title, { className: n.title, children: /* @__PURE__ */ e(j, { text: i }) }),
        r ? /* @__PURE__ */ e(a.Description, { className: n.description, children: /* @__PURE__ */ e(j, { text: r }) }) : null
      ] }),
      /* @__PURE__ */ e(a.Close, { className: n.close, "aria-label": "Close dialog", children: /* @__PURE__ */ e(W, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
    ] }),
    I.toArray(c).length ? /* @__PURE__ */ e("div", { className: n.body, children: c }) : null,
    d ? /* @__PURE__ */ e("div", { className: n.footer, children: d }) : null
  ] });
  return s === null ? /* @__PURE__ */ m(a.Portal, { children: [
    /* @__PURE__ */ e(a.Overlay, { className: `${n.overlay} ${n.keyframes}` }),
    /* @__PURE__ */ e(a.Content, { ..._, ...D, style: f, onCloseAutoFocus: k, onPointerDownOutside: v, className: `${E} ${n.keyframes}`, children: t })
  ] }) : /* @__PURE__ */ e(B, { children: s && /* @__PURE__ */ m(a.Portal, { forceMount: !0, children: [
    /* @__PURE__ */ e(a.Overlay, { asChild: !0, forceMount: !0, children: /* @__PURE__ */ e($.div, { className: n.overlay, initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0, transition: u ? N : R }, transition: u ? N : { duration: o.duration.standard, ease: [...o.ease.enter] } }) }),
    /* @__PURE__ */ e(a.Content, { ..._, ...D, style: f, onCloseAutoFocus: k, onPointerDownOutside: v, asChild: !0, forceMount: !0, children: /* @__PURE__ */ e($.div, { className: E, initial: u ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: u ? { opacity: 0, transition: N } : { opacity: 0, y: 4, scale: 0.98, transition: R }, transition: u ? N : { default: o.spring.smooth, opacity: { duration: o.duration.fast, ease: [...o.ease.enter] } }, children: t }) })
  ] }, "dialog") });
}
function me({ open: i, defaultOpen: r = !1, onOpenChange: c, title: p, description: C, confirmLabel: d = "Confirm", cancelLabel: l = "Cancel", tone: y = "default", pending: h = !1, onConfirm: D, children: s }) {
  const [O, u] = M(r), [b, v] = M(!1), x = P(null), k = i ?? O, _ = h || b, f = (t) => {
    i === void 0 && u(t), c?.(t);
  };
  return /* @__PURE__ */ m(ne, { open: k, onOpenChange: (t) => {
    (t || !_) && f(t);
  }, children: [
    s,
    /* @__PURE__ */ e(
      ae,
      {
        role: "alertdialog",
        title: p,
        description: C,
        onOpenAutoFocus: (t) => {
          t.preventDefault(), x.current?.focus();
        },
        onInteractOutside: (t) => t.preventDefault(),
        footer: /* @__PURE__ */ m(L, { children: [
          /* @__PURE__ */ e(F, { ref: x, variant: "secondary", disabled: _, onClick: () => f(!1), children: l }),
          /* @__PURE__ */ e(F, { variant: y === "danger" ? "danger" : "primary", loading: _, onClick: () => {
            const t = D();
            if (!t) {
              f(!1);
              return;
            }
            v(!0), Promise.resolve(t).then(() => {
              v(!1), f(!1);
            }, () => v(!1));
          }, children: d })
        ] })
      }
    )
  ] });
}
export {
  me as ConfirmDialog,
  ne as Dialog,
  fe as DialogClose,
  ae as DialogContent,
  ue as DialogTrigger
};
