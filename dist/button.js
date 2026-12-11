import "./button.css";
import "./pui-foundation.css";
import { jsxs as V, jsx as d } from "react/jsx-runtime";
import { forwardRef as L, useRef as y, useCallback as W, isValidElement as D, useLayoutEffect as K, useEffect as $ } from "react";
import { useReducedMotion as N, motion as b, AnimatePresence as w, useMotionValue as U, animate as z, useIsPresent as q } from "motion/react";
/* empty css                               */
import { c as F } from "./chunks/pui-provider-I59CZoQA.js";
import { m as e } from "./chunks/motion-tokens-CDoU2NWO.js";
const G = "_button_1t2z3_3", H = "_labelSlot_1t2z3_10", J = "_labelContent_1t2z3_12", Q = "_labelPhase_1t2z3_13", X = "_primary_1t2z3_15", Y = "_secondary_1t2z3_16", Z = "_ghost_1t2z3_17", tt = "_danger_1t2z3_18", nt = "_xs_1t2z3_39", et = "_loader_1t2z3_41", at = "_sm_1t2z3_42", st = "_md_1t2z3_1", ot = "_lg_1t2z3_44", rt = "_spinner_1t2z3_50", it = "_spin_1t2z3_50", ct = "_loadingLabel_1t2z3_51", lt = "_icon_1t2z3_59", l = {
  button: G,
  labelSlot: H,
  labelContent: J,
  labelPhase: Q,
  primary: X,
  secondary: Y,
  ghost: Z,
  danger: tt,
  "ghost-danger": "_ghost-danger_1t2z3_30",
  xs: nt,
  loader: et,
  sm: at,
  md: st,
  lg: ot,
  spinner: rt,
  spin: it,
  loadingLabel: ct,
  icon: lt
}, B = (t) => t > 220 ? 0.985 : t && t <= 48 ? 0.96 : 0.97, I = {
  duration: e.duration.instant,
  ease: [...e.ease.standard]
}, ut = {
  pressed: (t) => ({
    scale: B(t.current?.offsetWidth ?? 0),
    transition: I
  })
};
function C({
  variant: t = "primary",
  size: n = "md",
  icon: s = !1,
  className: o
} = {}) {
  return [
    l.button,
    l[t],
    l[n],
    s && l.icon,
    o
  ].filter(Boolean).join(" ");
}
const P = { opacity: 1, y: 0, scale: 1 }, dt = { opacity: 0, y: 2 }, pt = {
  opacity: 0,
  transition: {
    duration: e.duration.instant,
    ease: [...e.ease.standard]
  }
}, ft = { opacity: 0, scale: 0.85 }, R = {
  opacity: 0,
  transition: {
    duration: e.duration.instant,
    ease: [...e.ease.standard]
  }
}, mt = { ...P, opacity: 0 }, j = {
  opacity: 0,
  transition: { duration: e.duration.instant }
}, E = {
  ...e.spring.snappy,
  opacity: {
    duration: e.duration.fast,
    ease: [...e.ease.enter]
  }
};
function x(t) {
  if (t == null || typeof t == "boolean") return "";
  if (typeof t == "string" || typeof t == "number" || typeof t == "bigint")
    return String(t);
  if (Array.isArray(t)) return t.map(x).join("");
  if (!D(t)) return "";
  const n = t.type;
  return `<${typeof n == "string" ? n : n?.displayName ?? n?.name ?? ""}>${x(t.props.children)}`;
}
function _t(t, n, s) {
  const o = U("auto"), r = y(n), m = y(0);
  return K(() => {
    r.current !== n && (r.current = n, m.current = performance.now() + 700);
  }, [n]), $(() => {
    const p = t.current, f = p?.parentElement;
    if (!p || !f || typeof ResizeObserver > "u") return;
    let a = !1;
    const c = new ResizeObserver(([i]) => {
      if (!i) return;
      const u = i.contentRect.width;
      if (!u || !a || s || performance.now() > m.current) {
        a = u > 0, o.jump(u || "auto"), delete f.dataset.morphing;
        return;
      }
      f.dataset.morphing = "", z(o, u, {
        ...e.spring.morph,
        onComplete: () => {
          delete f.dataset.morphing;
        }
      });
    });
    return c.observe(p), () => c.disconnect();
  }, [t, s, o]), o;
}
function bt({
  children: t,
  icon: n,
  reduced: s,
  ref: o
}) {
  const r = q();
  return /* @__PURE__ */ d(
    b.span,
    {
      ref: o,
      className: l.labelPhase,
      "aria-hidden": r ? void 0 : !0,
      initial: s ? mt : n ? ft : dt,
      animate: P,
      exit: s ? j : n ? R : pt,
      transition: s ? { duration: e.duration.instant } : n ? E : {
        duration: e.duration.standard,
        ease: [...e.ease.enter]
      },
      children: t
    }
  );
}
const S = L(
  function({
    className: n,
    variant: s = "primary",
    size: o = "md",
    loading: r = !1,
    disabled: m,
    children: p,
    onClick: f,
    ...a
  }, c) {
    const i = N() ?? !1, u = y(null), v = y(null), h = x(p), A = _t(v, h, i), M = W(
      (_) => {
        u.current = _, typeof c == "function" ? c(_) : c && (c.current = _);
      },
      [c]
    ), g = a["aria-haspopup"], O = g !== void 0 && g !== !1 && g !== "false" || a.role === "combobox" || a["data-state"] !== void 0, k = m || r || a["aria-disabled"] === !0 || a["aria-disabled"] === "true", T = C({ variant: s, size: o, className: n });
    return /* @__PURE__ */ V(
      b.button,
      {
        ref: M,
        type: "button",
        tabIndex: a.tabIndex ?? 0,
        className: T,
        disabled: m,
        "aria-busy": r || void 0,
        custom: u,
        variants: ut,
        whileTap: i || O || k ? void 0 : "pressed",
        transition: e.spring.snappy,
        ...a,
        "aria-disabled": r || a["aria-disabled"] || void 0,
        onClick: r ? (_) => _.preventDefault() : f,
        children: [
          /* @__PURE__ */ d(w, { initial: !1, children: r ? /* @__PURE__ */ d(
            b.span,
            {
              className: l.loader,
              "aria-hidden": "true",
              initial: i ? { opacity: 0 } : { opacity: 0, scale: 0.7 },
              animate: { opacity: 1, scale: 1 },
              exit: i ? j : { ...R, scale: 0.8 },
              transition: i ? { duration: e.duration.instant } : E,
              children: /* @__PURE__ */ d("span", { className: l.spinner })
            },
            "loader"
          ) : null }),
          /* @__PURE__ */ d(
            b.span,
            {
              className: [l.labelSlot, r ? l.loadingLabel : ""].filter(Boolean).join(" "),
              style: { width: A },
              children: /* @__PURE__ */ d("span", { ref: v, className: l.labelContent, children: /* @__PURE__ */ d(w, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ d(
                bt,
                {
                  icon: !/\S/.test(h.replace(/<[^>]*>/g, "")),
                  reduced: i,
                  children: p
                },
                h
              ) }) })
            }
          )
        ]
      }
    );
  }
);
S.displayName = "Button";
const yt = L(
  function({ className: n, ...s }, o) {
    return /* @__PURE__ */ d(
      S,
      {
        ref: o,
        className: [l.icon, n].filter(Boolean).join(" "),
        ...s
      }
    );
  }
);
yt.displayName = "IconButton";
function Lt({
  variant: t,
  size: n,
  icon: s,
  className: o,
  onPointerDown: r,
  ...m
}) {
  const p = N() ?? !1, f = (a) => {
    if (r?.(a), p || a.button !== 0 || a.defaultPrevented) return;
    const c = a.currentTarget;
    z(c, { scale: B(c.offsetWidth) }, I);
    const i = new AbortController(), u = () => {
      i.abort(), z(c, { scale: 1 }, e.spring.snappy);
    };
    window.addEventListener("pointerup", u, { signal: i.signal }), window.addEventListener("pointercancel", u, {
      signal: i.signal
    });
  };
  return /* @__PURE__ */ d(
    F,
    {
      ...m,
      className: C({ variant: t, size: n, icon: s, className: o }),
      onPointerDown: f
    }
  );
}
export {
  S as Button,
  Lt as ButtonLink,
  yt as IconButton,
  C as buttonClass,
  S as default
};
