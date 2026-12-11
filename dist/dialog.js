import "./dialog.css";
import "./pui-foundation.css";
import { jsxs as f, jsx as e, Fragment as z } from "react/jsx-runtime";
import * as o from "@radix-ui/react-dialog";
import { createContext as B, useState as E, useRef as M, useCallback as U, useContext as T, useLayoutEffect as A, Children as q } from "react";
import { useReducedMotion as H, AnimatePresence as I, motion as F } from "motion/react";
import { X as W } from "lucide-react";
import { Button as $ } from "./button.js";
import { a as R } from "./chunks/presence-AaJzQ7op.js";
/* empty css                               */
import { m as s } from "./chunks/motion-tokens-CDoU2NWO.js";
const X = "_overlay_1vrx5_3", G = "_content_1vrx5_5", J = "_keyframes_1vrx5_7", K = "_header_1vrx5_14", Q = "_title_1vrx5_15", V = "_description_1vrx5_16", Y = "_swap_1vrx5_18", Z = "_close_1vrx5_22", ee = "_body_1vrx5_25", te = "_pinned_1vrx5_50", ne = "_footer_1vrx5_52", n = {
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
  footer: ne
}, L = B(null), S = B(!0);
function oe({ open: i, defaultOpen: l = !1, onOpenChange: c, ...v }) {
  const [C, d] = E(l), a = i ?? C, p = U((y) => {
    i === void 0 && d(y), c?.(y);
  }, [i, c]);
  return /* @__PURE__ */ e(L.Provider, { value: a, children: /* @__PURE__ */ e(S.Provider, { value: v.modal ?? !0, children: /* @__PURE__ */ e(o.Root, { ...v, open: a, onOpenChange: p }) }) });
}
const fe = o.Trigger, ve = o.Close, k = { duration: s.duration.instant }, j = { duration: s.duration.fast, ease: [...s.ease.standard] };
function re({ title: i, description: l, children: c, className: v, onPointerDownOutside: C, footer: d, width: a, style: p, onCloseAutoFocus: y, ...D }) {
  const r = T(L), O = T(S), u = H(), x = M({ open: r, at: 0 });
  A(() => {
    x.current = { open: r, at: performance.now() };
  }, [r]);
  const _ = (g) => {
    C?.(g), r !== null && (!x.current.open || g.detail.originalEvent.timeStamp < x.current.at) && g.preventDefault();
  }, b = M(null);
  A(() => {
    r && (b.current = document.activeElement instanceof HTMLElement ? document.activeElement : null);
  }, [r]);
  const N = (g) => {
    if (y?.(g), g.defaultPrevented) return;
    const w = b.current;
    queueMicrotask(() => {
      (!document.activeElement || document.activeElement === document.body) && w?.isConnected && w.focus();
    });
  }, h = { "aria-modal": O || void 0, ...l ? null : { "aria-describedby": void 0 } }, m = a === void 0 ? p : { ...p, "--dialog-width": typeof a == "number" ? `${a}px` : a }, P = [n.content, d ? n.pinned : "", v].filter(Boolean).join(" "), t = /* @__PURE__ */ f(z, { children: [
    /* @__PURE__ */ f("div", { className: n.header, children: [
      /* @__PURE__ */ f("div", { children: [
        /* @__PURE__ */ e(o.Title, { className: n.title, children: /* @__PURE__ */ e(R, { text: i, className: n.swap }) }),
        l ? /* @__PURE__ */ e(o.Description, { className: n.description, children: /* @__PURE__ */ e(R, { text: l, className: n.swap }) }) : null
      ] }),
      /* @__PURE__ */ e(o.Close, { className: n.close, "aria-label": "Close dialog", children: /* @__PURE__ */ e(W, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
    ] }),
    q.toArray(c).length ? /* @__PURE__ */ e("div", { className: n.body, children: c }) : null,
    d ? /* @__PURE__ */ e("div", { className: n.footer, children: d }) : null
  ] });
  return r === null ? /* @__PURE__ */ f(o.Portal, { children: [
    /* @__PURE__ */ e(o.Overlay, { className: `${n.overlay} ${n.keyframes}` }),
    /* @__PURE__ */ e(o.Content, { ...h, ...D, style: m, onCloseAutoFocus: N, onPointerDownOutside: _, className: `${P} ${n.keyframes}`, children: t })
  ] }) : /* @__PURE__ */ e(I, { children: r && /* @__PURE__ */ f(o.Portal, { forceMount: !0, children: [
    /* @__PURE__ */ e(o.Overlay, { asChild: !0, forceMount: !0, children: /* @__PURE__ */ e(F.div, { className: n.overlay, initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0, transition: u ? k : j }, transition: u ? k : { duration: s.duration.standard, ease: [...s.ease.enter] } }) }),
    /* @__PURE__ */ e(o.Content, { ...h, ...D, style: m, onCloseAutoFocus: N, onPointerDownOutside: _, asChild: !0, forceMount: !0, children: /* @__PURE__ */ e(F.div, { className: P, initial: u ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: u ? { opacity: 0, transition: k } : { opacity: 0, y: 4, scale: 0.98, transition: j }, transition: u ? k : { default: s.spring.smooth, opacity: { duration: s.duration.fast, ease: [...s.ease.enter] } }, children: t }) })
  ] }, "dialog") });
}
function pe({ open: i, defaultOpen: l = !1, onOpenChange: c, title: v, description: C, confirmLabel: d = "Confirm", cancelLabel: a = "Cancel", tone: p = "default", pending: y = !1, onConfirm: D, children: r }) {
  const [O, u] = E(l), [x, _] = E(!1), b = M(null), N = i ?? O, h = y || x, m = (t) => {
    i === void 0 && u(t), c?.(t);
  };
  return /* @__PURE__ */ f(oe, { open: N, onOpenChange: (t) => {
    (t || !h) && m(t);
  }, children: [
    r,
    /* @__PURE__ */ e(
      re,
      {
        role: "alertdialog",
        title: v,
        description: C,
        onOpenAutoFocus: (t) => {
          t.preventDefault(), b.current?.focus();
        },
        onInteractOutside: (t) => t.preventDefault(),
        footer: /* @__PURE__ */ f(z, { children: [
          /* @__PURE__ */ e($, { ref: b, variant: "secondary", disabled: h, onClick: () => m(!1), children: a }),
          /* @__PURE__ */ e($, { variant: p === "danger" ? "danger" : "primary", loading: h, onClick: () => {
            const t = D();
            if (!t) {
              m(!1);
              return;
            }
            _(!0), Promise.resolve(t).then(() => {
              _(!1), m(!1);
            }, () => _(!1));
          }, children: d })
        ] })
      }
    )
  ] });
}
export {
  pe as ConfirmDialog,
  oe as Dialog,
  ve as DialogClose,
  re as DialogContent,
  fe as DialogTrigger
};
