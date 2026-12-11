import "./drawer.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as b, Fragment as J } from "react/jsx-runtime";
import * as o from "@radix-ui/react-dialog";
import { createContext as K, useState as F, useRef as M, useCallback as H, useMemo as Q, useContext as Y, useLayoutEffect as Z } from "react";
import { useReducedMotion as tt, useMotionValue as et, motion as P, AnimatePresence as nt, animate as ot } from "motion/react";
import { X as at } from "lucide-react";
import { a as W } from "./chunks/presence-AaJzQ7op.js";
/* empty css                               */
import { m as a } from "./chunks/motion-tokens-CDoU2NWO.js";
const rt = "_overlay_6oni2_3", st = "_content_6oni2_11", it = "_keyframes_6oni2_44", ct = "_header_6oni2_61", lt = "_handle_6oni2_63", dt = "_title_6oni2_65", ut = "_description_6oni2_65", ft = "_swap_6oni2_67", mt = "_close_6oni2_71", pt = "_body_6oni2_74", yt = "_actions_6oni2_111", e = {
  overlay: rt,
  content: st,
  keyframes: it,
  header: ct,
  handle: lt,
  title: dt,
  description: ut,
  swap: ft,
  close: mt,
  body: pt,
  actions: yt
};
function Dt(r) {
  const [d, _] = F(r);
  return r != null && r !== d && _(r), r ?? d;
}
const I = K(null);
function Et({ open: r, defaultOpen: d = !1, onOpenChange: _, ...c }) {
  const [u, k] = F(d), [w, p] = F(!1), x = M(0), h = r ?? u, D = c.modal ?? !0, f = H((y) => {
    p(!1), y && (x.current = performance.now()), r === void 0 && k(y), _?.(y);
  }, [r, _]), s = H(() => {
    f(!1), p(!0);
  }, [f]), l = Q(() => ({ open: h, modal: D, flung: w, setOpen: f, fling: s, openedAt: x }), [h, D, w, f, s]);
  return /* @__PURE__ */ t(I.Provider, { value: l, children: /* @__PURE__ */ t(o.Root, { ...c, open: h, onOpenChange: f }) });
}
const Mt = o.Trigger, kt = o.Close, E = { duration: a.duration.instant }, U = { duration: a.duration.standard, times: [0, 0.65, 1], ease: "linear" }, _t = { default: { duration: a.duration.standard, ease: [...a.ease.standard] }, opacity: U }, ht = { default: { ...a.spring.smooth, visualDuration: a.duration.standard }, opacity: U };
function Pt({
  title: r,
  description: d,
  children: _,
  side: c = "right",
  container: u,
  className: k,
  onInteractOutside: w,
  width: p,
  actions: x,
  style: h,
  onCloseAutoFocus: D,
  ...f
}) {
  const s = Y(I), l = tt(), y = M(null), v = et(0), C = M(null), g = c === "left" || c === "right" ? "x" : "y", N = c === "right" || c === "bottom" ? 1 : -1, T = { [g]: `${N * 100}%` }, $ = [e.content, k].filter(Boolean).join(" "), A = s !== null && !l, O = M(null), S = s?.open;
  Z(() => {
    S && (O.current = document.activeElement instanceof HTMLElement ? document.activeElement : null);
  }, [S]);
  const j = (n) => {
    if (D?.(n), n.defaultPrevented) return;
    const m = O.current;
    queueMicrotask(() => {
      (!document.activeElement || document.activeElement === document.body) && m?.isConnected && m.focus();
    });
  }, R = { "aria-modal": (s?.modal ?? !0) || void 0, ...d ? null : { "aria-describedby": void 0 } }, z = p === void 0 ? h : { ...h, "--drawer-width": typeof p == "number" ? `${p}px` : p }, L = () => (g === "x" ? y.current?.offsetWidth : y.current?.offsetHeight) ?? 480;
  function V(n) {
    const m = n.target instanceof Element ? n.target : null;
    if (!A || m?.closest("button, a, input, select, textarea, [role='button']")) return;
    const i = v.get();
    C.current = typeof i == "number" ? i : parseFloat(i) / 100 * L(), v.stop();
  }
  function X(n, m) {
    if (C.current === null) return;
    const i = (C.current + m.offset[g]) * N;
    v.set(N * (i >= 0 ? i : -Math.sqrt(-i)));
  }
  function G(n, m) {
    if (C.current === null) return;
    C.current = null;
    const i = Number(v.get()) * N;
    i > L() / 3 || i > 0 && m.velocity[g] * N > 500 ? s?.fling() : ot(v, 0, a.spring.snappy);
  }
  const q = /* @__PURE__ */ t(o.Close, { className: e.close, "aria-label": "Close drawer", children: /* @__PURE__ */ t(at, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) }), B = /* @__PURE__ */ b(J, { children: [
    /* @__PURE__ */ b(P.div, { className: [e.header, A ? e.handle : ""].filter(Boolean).join(" "), onPanStart: V, onPan: X, onPanEnd: G, children: [
      /* @__PURE__ */ b("div", { children: [
        /* @__PURE__ */ t(o.Title, { className: e.title, children: /* @__PURE__ */ t(W, { text: r, className: e.swap }) }),
        d ? /* @__PURE__ */ t(o.Description, { className: e.description, children: /* @__PURE__ */ t(W, { text: d, className: e.swap }) }) : null
      ] }),
      x ? /* @__PURE__ */ b("div", { className: e.actions, children: [
        x,
        q
      ] }) : q
    ] }),
    /* @__PURE__ */ t("div", { className: e.body, children: _ })
  ] });
  return s === null ? /* @__PURE__ */ b(o.Portal, { container: u, children: [
    /* @__PURE__ */ t(o.Overlay, { className: `${e.overlay} ${e.keyframes}`, "data-contained": u ? "" : void 0 }),
    /* @__PURE__ */ t(o.Content, { ...R, ...f, style: z, onCloseAutoFocus: j, onInteractOutside: w, "data-side": c, "data-contained": u ? "" : void 0, className: `${$} ${e.keyframes}`, children: B })
  ] }) : /* @__PURE__ */ t(nt, { custom: s.flung, children: s.open && /* @__PURE__ */ b(o.Portal, { forceMount: !0, container: u, children: [
    /* @__PURE__ */ t(o.Overlay, { asChild: !0, forceMount: !0, children: /* @__PURE__ */ t(
      P.div,
      {
        className: e.overlay,
        "data-contained": u ? "" : void 0,
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: l ? E : { duration: a.duration.fast, ease: [...a.ease.standard] } },
        transition: l ? E : { duration: a.duration.standard, ease: [...a.ease.enter] }
      }
    ) }),
    /* @__PURE__ */ t(
      o.Content,
      {
        ...R,
        ...f,
        style: z,
        onCloseAutoFocus: j,
        asChild: !0,
        forceMount: !0,
        onInteractOutside: (n) => {
          w?.(n), n.detail.originalEvent.timeStamp < s.openedAt.current && n.preventDefault();
        },
        children: /* @__PURE__ */ t(
          P.div,
          {
            ref: y,
            className: $,
            "data-side": c,
            "data-contained": u ? "" : void 0,
            style: { [g]: v },
            variants: { exit: (n) => l ? { opacity: 0, transition: E } : { ...T, opacity: [1, 1, 0], transition: n ? ht : _t } },
            initial: l ? { opacity: 0 } : { ...T, opacity: 1 },
            animate: l ? { opacity: 1 } : { [g]: 0, opacity: 1 },
            exit: "exit",
            transition: l ? E : a.spring.smooth,
            children: B
          }
        )
      }
    )
  ] }, "drawer") });
}
export {
  Et as Drawer,
  kt as DrawerClose,
  Pt as DrawerContent,
  Mt as DrawerTrigger,
  Et as default,
  Dt as useDrawerItem
};
