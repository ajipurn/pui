import "./drawer.css";
import { jsx as t, jsxs as b, Fragment as Q } from "react/jsx-runtime";
import * as r from "@radix-ui/react-dialog";
import { createContext as Y, useState as P, useRef as M, useCallback as H, useMemo as Z, useContext as tt, useLayoutEffect as et } from "react";
import { useReducedMotion as I, useMotionValue as nt, motion as k, AnimatePresence as U, animate as at } from "motion/react";
import { X as ot } from "lucide-react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
const rt = "_overlay_1031e_3", st = "_content_1031e_11", it = "_keyframes_1031e_43", ct = "_header_1031e_60", lt = "_handle_1031e_62", dt = "_title_1031e_64", ut = "_description_1031e_64", ft = "_swap_1031e_66", mt = "_close_1031e_70", pt = "_body_1031e_73", yt = "_actions_1031e_114", o = {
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
function Ct(n) {
  const [s, h] = P(n);
  return n != null && n !== s && h(n), n ?? s;
}
const V = Y(null);
function Nt({ open: n, defaultOpen: s = !1, onOpenChange: h, ...l }) {
  const [u, $] = P(s), [x, p] = P(!1), w = M(0), _ = n ?? u, D = l.modal ?? !0, f = H((y) => {
    p(!1), y && (w.current = performance.now()), n === void 0 && $(y), h?.(y);
  }, [n, h]), i = H(() => {
    f(!1), p(!0);
  }, [f]), d = Z(() => ({ open: _, modal: D, flung: x, setOpen: f, fling: i, openedAt: w }), [_, D, x, f, i]);
  return /* @__PURE__ */ t(V.Provider, { value: d, children: /* @__PURE__ */ t(r.Root, { ...l, open: _, onOpenChange: f }) });
}
const Dt = r.Trigger, Et = r.Close, E = { duration: e.duration.instant }, X = { duration: e.duration.standard, times: [0, 0.65, 1], ease: "linear" }, ht = { default: { duration: e.duration.standard, ease: [...e.ease.standard] }, opacity: X }, _t = { default: { ...e.spring.smooth, visualDuration: e.duration.standard }, opacity: X };
function W({ text: n }) {
  const s = I();
  return /* @__PURE__ */ t(U, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    k.span,
    {
      className: o.swap,
      initial: s ? !1 : { opacity: 0, y: "0.3em", filter: `blur(${e.blur.soft}px)` },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: s ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${e.blur.subtle}px)`, transition: { duration: e.duration.fast, ease: [...e.ease.standard] } },
      transition: { duration: e.duration.standard, ease: [...e.ease.enter] },
      children: n
    },
    n
  ) });
}
function Mt({
  title: n,
  description: s,
  children: h,
  side: l = "right",
  container: u,
  className: $,
  onInteractOutside: x,
  width: p,
  actions: w,
  style: _,
  onCloseAutoFocus: D,
  ...f
}) {
  const i = tt(V), d = I(), y = M(null), v = nt(0), C = M(null), g = l === "left" || l === "right" ? "x" : "y", N = l === "right" || l === "bottom" ? 1 : -1, F = { [g]: `${N * 100}%` }, S = [o.content, $].filter(Boolean).join(" "), T = i !== null && !d, A = M(null), O = i?.open;
  et(() => {
    O && (A.current = document.activeElement instanceof HTMLElement ? document.activeElement : null);
  }, [O]);
  const j = (a) => {
    if (D?.(a), a.defaultPrevented) return;
    const m = A.current;
    queueMicrotask(() => {
      (!document.activeElement || document.activeElement === document.body) && m?.isConnected && m.focus();
    });
  }, L = { "aria-modal": (i?.modal ?? !0) || void 0, ...s ? null : { "aria-describedby": void 0 } }, R = p === void 0 ? _ : { ..._, "--drawer-width": typeof p == "number" ? `${p}px` : p }, z = () => (g === "x" ? y.current?.offsetWidth : y.current?.offsetHeight) ?? 480;
  function G(a) {
    const m = a.target instanceof Element ? a.target : null;
    if (!T || m?.closest("button, a, input, select, textarea, [role='button']")) return;
    const c = v.get();
    C.current = typeof c == "number" ? c : parseFloat(c) / 100 * z(), v.stop();
  }
  function J(a, m) {
    if (C.current === null) return;
    const c = (C.current + m.offset[g]) * N;
    v.set(N * (c >= 0 ? c : -Math.sqrt(-c)));
  }
  function K(a, m) {
    if (C.current === null) return;
    C.current = null;
    const c = Number(v.get()) * N;
    c > z() / 3 || c > 0 && m.velocity[g] * N > 500 ? i?.fling() : at(v, 0, e.spring.snappy);
  }
  const q = /* @__PURE__ */ t(r.Close, { className: o.close, "aria-label": "Close drawer", children: /* @__PURE__ */ t(ot, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) }), B = /* @__PURE__ */ b(Q, { children: [
    /* @__PURE__ */ b(k.div, { className: [o.header, T ? o.handle : ""].filter(Boolean).join(" "), onPanStart: G, onPan: J, onPanEnd: K, children: [
      /* @__PURE__ */ b("div", { children: [
        /* @__PURE__ */ t(r.Title, { className: o.title, children: /* @__PURE__ */ t(W, { text: n }) }),
        s ? /* @__PURE__ */ t(r.Description, { className: o.description, children: /* @__PURE__ */ t(W, { text: s }) }) : null
      ] }),
      w ? /* @__PURE__ */ b("div", { className: o.actions, children: [
        w,
        q
      ] }) : q
    ] }),
    /* @__PURE__ */ t("div", { className: o.body, children: h })
  ] });
  return i === null ? /* @__PURE__ */ b(r.Portal, { container: u, children: [
    /* @__PURE__ */ t(r.Overlay, { className: `${o.overlay} ${o.keyframes}`, "data-contained": u ? "" : void 0 }),
    /* @__PURE__ */ t(r.Content, { ...L, ...f, style: R, onCloseAutoFocus: j, onInteractOutside: x, "data-side": l, "data-contained": u ? "" : void 0, className: `${S} ${o.keyframes}`, children: B })
  ] }) : /* @__PURE__ */ t(U, { custom: i.flung, children: i.open && /* @__PURE__ */ b(r.Portal, { forceMount: !0, container: u, children: [
    /* @__PURE__ */ t(r.Overlay, { asChild: !0, forceMount: !0, children: /* @__PURE__ */ t(
      k.div,
      {
        className: o.overlay,
        "data-contained": u ? "" : void 0,
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: d ? E : { duration: e.duration.fast, ease: [...e.ease.standard] } },
        transition: d ? E : { duration: e.duration.standard, ease: [...e.ease.enter] }
      }
    ) }),
    /* @__PURE__ */ t(
      r.Content,
      {
        ...L,
        ...f,
        style: R,
        onCloseAutoFocus: j,
        asChild: !0,
        forceMount: !0,
        onInteractOutside: (a) => {
          x?.(a), a.detail.originalEvent.timeStamp < i.openedAt.current && a.preventDefault();
        },
        children: /* @__PURE__ */ t(
          k.div,
          {
            ref: y,
            className: S,
            "data-side": l,
            "data-contained": u ? "" : void 0,
            style: { [g]: v },
            variants: { exit: (a) => d ? { opacity: 0, transition: E } : { ...F, opacity: [1, 1, 0], transition: a ? _t : ht } },
            initial: d ? { opacity: 0 } : { ...F, opacity: 1 },
            animate: d ? { opacity: 1 } : { [g]: 0, opacity: 1 },
            exit: "exit",
            transition: d ? E : e.spring.smooth,
            children: B
          }
        )
      }
    )
  ] }, "drawer") });
}
export {
  Nt as Drawer,
  Et as DrawerClose,
  Mt as DrawerContent,
  Dt as DrawerTrigger,
  Nt as default,
  Ct as useDrawerItem
};
