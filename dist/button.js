import "./button.css";
import { jsxs as M, jsx as l } from "react/jsx-runtime";
import { forwardRef as w, useRef as b, useCallback as A, isValidElement as V, useLayoutEffect as z, useEffect as K } from "react";
import { useReducedMotion as T, motion as y, AnimatePresence as N, useMotionValue as W, animate as $, useIsPresent as k } from "motion/react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
const D = "_button_1r2gu_3", U = "_labelSlot_1r2gu_10", q = "_labelContent_1r2gu_12", F = "_labelPhase_1r2gu_13", G = "_primary_1r2gu_15", H = "_secondary_1r2gu_16", J = "_ghost_1r2gu_17", Q = "_danger_1r2gu_18", X = "_sm_1r2gu_33", Y = "_md_1r2gu_1", Z = "_lg_1r2gu_35", tt = "_loader_1r2gu_38", nt = "_spinner_1r2gu_39", et = "_spin_1r2gu_39", at = "_loadingLabel_1r2gu_40", st = "_icon_1r2gu_48", i = {
  button: D,
  labelSlot: U,
  labelContent: q,
  labelPhase: F,
  primary: G,
  secondary: H,
  ghost: J,
  danger: Q,
  sm: X,
  md: Y,
  lg: Z,
  loader: tt,
  spinner: nt,
  spin: et,
  loadingLabel: at,
  icon: st
}, ot = {
  pressed: (n) => {
    const t = n.current?.offsetWidth ?? 0;
    return {
      scale: t > 220 ? 0.985 : t && t <= 48 ? 0.96 : 0.97,
      transition: {
        duration: e.duration.instant,
        ease: [...e.ease.standard]
      }
    };
  }
}, B = { opacity: 1, y: 0, scale: 1 }, rt = { opacity: 0, y: 2 }, it = {
  opacity: 0,
  transition: {
    duration: e.duration.instant,
    ease: [...e.ease.standard]
  }
}, ct = { opacity: 0, scale: 0.85 }, I = {
  opacity: 0,
  transition: {
    duration: e.duration.instant,
    ease: [...e.ease.standard]
  }
}, lt = { ...B, opacity: 0 }, R = {
  opacity: 0,
  transition: { duration: e.duration.instant }
}, L = {
  ...e.spring.snappy,
  opacity: {
    duration: e.duration.fast,
    ease: [...e.ease.enter]
  }
};
function v(n) {
  if (n == null || typeof n == "boolean") return "";
  if (typeof n == "string" || typeof n == "number" || typeof n == "bigint")
    return String(n);
  if (Array.isArray(n)) return n.map(v).join("");
  if (!V(n)) return "";
  const t = n.type;
  return `<${typeof t == "string" ? t : t?.displayName ?? t?.name ?? ""}>${v(n.props.children)}`;
}
function ut(n, t, o) {
  const r = W("auto"), a = b(t), m = b(0);
  return z(() => {
    a.current !== t && (a.current = t, m.current = performance.now() + 700);
  }, [t]), K(() => {
    const p = n.current, f = p?.parentElement;
    if (!p || !f || typeof ResizeObserver > "u") return;
    let s = !1;
    const u = new ResizeObserver(([c]) => {
      if (!c) return;
      const d = c.contentRect.width;
      if (!d || !s || o || performance.now() > m.current) {
        s = d > 0, r.jump(d || "auto"), delete f.dataset.morphing;
        return;
      }
      f.dataset.morphing = "", $(r, d, {
        ...e.spring.morph,
        onComplete: () => {
          delete f.dataset.morphing;
        }
      });
    });
    return u.observe(p), () => u.disconnect();
  }, [n, o, r]), r;
}
function dt({
  children: n,
  icon: t,
  reduced: o,
  ref: r
}) {
  const a = k();
  return /* @__PURE__ */ l(
    y.span,
    {
      ref: r,
      className: i.labelPhase,
      "aria-hidden": a ? void 0 : !0,
      initial: o ? lt : t ? ct : rt,
      animate: B,
      exit: o ? R : t ? I : it,
      transition: o ? { duration: e.duration.instant } : t ? L : {
        duration: e.duration.standard,
        ease: [...e.ease.enter]
      },
      children: n
    }
  );
}
const j = w(
  function({
    className: t,
    variant: o = "primary",
    size: r = "md",
    loading: a = !1,
    disabled: m,
    children: p,
    onClick: f,
    ...s
  }, u) {
    const c = T() ?? !1, d = b(null), x = b(null), g = v(p), C = ut(x, g, c), P = A(
      (_) => {
        d.current = _, typeof u == "function" ? u(_) : u && (u.current = _);
      },
      [u]
    ), h = s["aria-haspopup"], S = h !== void 0 && h !== !1 && h !== "false" || s.role === "combobox" || s["data-state"] !== void 0, E = m || a || s["aria-disabled"] === !0 || s["aria-disabled"] === "true", O = [i.button, i[o], i[r], t].filter(Boolean).join(" ");
    return /* @__PURE__ */ M(
      y.button,
      {
        ref: P,
        tabIndex: s.tabIndex ?? 0,
        className: O,
        disabled: m,
        "aria-busy": a || void 0,
        custom: d,
        variants: ot,
        whileTap: c || S || E ? void 0 : "pressed",
        transition: e.spring.snappy,
        ...s,
        "aria-disabled": a || s["aria-disabled"] || void 0,
        onClick: a ? (_) => _.preventDefault() : f,
        children: [
          /* @__PURE__ */ l(N, { initial: !1, children: a ? /* @__PURE__ */ l(
            y.span,
            {
              className: i.loader,
              "aria-hidden": "true",
              initial: c ? { opacity: 0 } : { opacity: 0, scale: 0.7 },
              animate: { opacity: 1, scale: 1 },
              exit: c ? R : { ...I, scale: 0.8 },
              transition: c ? { duration: e.duration.instant } : L,
              children: /* @__PURE__ */ l("span", { className: i.spinner })
            },
            "loader"
          ) : null }),
          /* @__PURE__ */ l(
            y.span,
            {
              className: [i.labelSlot, a ? i.loadingLabel : ""].filter(Boolean).join(" "),
              style: { width: C },
              children: /* @__PURE__ */ l("span", { ref: x, className: i.labelContent, children: /* @__PURE__ */ l(N, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ l(
                dt,
                {
                  icon: !/\S/.test(g.replace(/<[^>]*>/g, "")),
                  reduced: c,
                  children: p
                },
                g
              ) }) })
            }
          )
        ]
      }
    );
  }
);
j.displayName = "Button";
const pt = w(
  function({ className: t, ...o }, r) {
    return /* @__PURE__ */ l(
      j,
      {
        ref: r,
        className: [i.icon, t].filter(Boolean).join(" "),
        ...o
      }
    );
  }
);
pt.displayName = "IconButton";
export {
  j as Button,
  pt as IconButton,
  j as default
};
