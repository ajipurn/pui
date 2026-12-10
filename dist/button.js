import "./button.css";
import { jsxs as W, jsx as d } from "react/jsx-runtime";
import { forwardRef as N, useRef as b, useCallback as z, isValidElement as D, useLayoutEffect as K, useEffect as $ } from "react";
import { useReducedMotion as B, motion as _, AnimatePresence as L, useMotionValue as U, animate as g, useIsPresent as q } from "motion/react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
import { c as F } from "./chunks/pui-provider-I59CZoQA.js";
const G = "_button_2eywf_3", H = "_labelSlot_2eywf_10", J = "_labelContent_2eywf_12", Q = "_labelPhase_2eywf_13", X = "_primary_2eywf_15", Y = "_secondary_2eywf_16", Z = "_ghost_2eywf_17", tt = "_danger_2eywf_18", nt = "_xs_2eywf_34", et = "_loader_2eywf_36", at = "_sm_2eywf_37", st = "_md_2eywf_1", ot = "_lg_2eywf_39", rt = "_spinner_2eywf_45", it = "_spin_2eywf_45", ct = "_loadingLabel_2eywf_46", lt = "_icon_2eywf_54", l = {
  button: G,
  labelSlot: H,
  labelContent: J,
  labelPhase: Q,
  primary: X,
  secondary: Y,
  ghost: Z,
  danger: tt,
  xs: nt,
  loader: et,
  sm: at,
  md: st,
  lg: ot,
  spinner: rt,
  spin: it,
  loadingLabel: ct,
  icon: lt
}, I = (t) => t > 220 ? 0.985 : t && t <= 48 ? 0.96 : 0.97, C = {
  duration: e.duration.instant,
  ease: [...e.ease.standard]
}, ut = {
  pressed: (t) => ({
    scale: I(t.current?.offsetWidth ?? 0),
    transition: C
  })
};
function P({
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
const R = { opacity: 1, y: 0, scale: 1 }, dt = { opacity: 0, y: 2 }, ft = {
  opacity: 0,
  transition: {
    duration: e.duration.instant,
    ease: [...e.ease.standard]
  }
}, pt = { opacity: 0, scale: 0.85 }, j = {
  opacity: 0,
  transition: {
    duration: e.duration.instant,
    ease: [...e.ease.standard]
  }
}, yt = { ...R, opacity: 0 }, E = {
  opacity: 0,
  transition: { duration: e.duration.instant }
}, S = {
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
function mt(t, n, s) {
  const o = U("auto"), r = b(n), y = b(0);
  return K(() => {
    r.current !== n && (r.current = n, y.current = performance.now() + 700);
  }, [n]), $(() => {
    const f = t.current, p = f?.parentElement;
    if (!f || !p || typeof ResizeObserver > "u") return;
    let a = !1;
    const c = new ResizeObserver(([i]) => {
      if (!i) return;
      const u = i.contentRect.width;
      if (!u || !a || s || performance.now() > y.current) {
        a = u > 0, o.jump(u || "auto"), delete p.dataset.morphing;
        return;
      }
      p.dataset.morphing = "", g(o, u, {
        ...e.spring.morph,
        onComplete: () => {
          delete p.dataset.morphing;
        }
      });
    });
    return c.observe(f), () => c.disconnect();
  }, [t, s, o]), o;
}
function _t({
  children: t,
  icon: n,
  reduced: s,
  ref: o
}) {
  const r = q();
  return /* @__PURE__ */ d(
    _.span,
    {
      ref: o,
      className: l.labelPhase,
      "aria-hidden": r ? void 0 : !0,
      initial: s ? yt : n ? pt : dt,
      animate: R,
      exit: s ? E : n ? j : ft,
      transition: s ? { duration: e.duration.instant } : n ? S : {
        duration: e.duration.standard,
        ease: [...e.ease.enter]
      },
      children: t
    }
  );
}
const A = N(
  function({
    className: n,
    variant: s = "primary",
    size: o = "md",
    loading: r = !1,
    disabled: y,
    children: f,
    onClick: p,
    ...a
  }, c) {
    const i = B() ?? !1, u = b(null), v = b(null), w = x(f), M = mt(v, w, i), O = z(
      (m) => {
        u.current = m, typeof c == "function" ? c(m) : c && (c.current = m);
      },
      [c]
    ), h = a["aria-haspopup"], k = h !== void 0 && h !== !1 && h !== "false" || a.role === "combobox" || a["data-state"] !== void 0, T = y || r || a["aria-disabled"] === !0 || a["aria-disabled"] === "true", V = P({ variant: s, size: o, className: n });
    return /* @__PURE__ */ W(
      _.button,
      {
        ref: O,
        tabIndex: a.tabIndex ?? 0,
        className: V,
        disabled: y,
        "aria-busy": r || void 0,
        custom: u,
        variants: ut,
        whileTap: i || k || T ? void 0 : "pressed",
        transition: e.spring.snappy,
        ...a,
        "aria-disabled": r || a["aria-disabled"] || void 0,
        onClick: r ? (m) => m.preventDefault() : p,
        children: [
          /* @__PURE__ */ d(L, { initial: !1, children: r ? /* @__PURE__ */ d(
            _.span,
            {
              className: l.loader,
              "aria-hidden": "true",
              initial: i ? { opacity: 0 } : { opacity: 0, scale: 0.7 },
              animate: { opacity: 1, scale: 1 },
              exit: i ? E : { ...j, scale: 0.8 },
              transition: i ? { duration: e.duration.instant } : S,
              children: /* @__PURE__ */ d("span", { className: l.spinner })
            },
            "loader"
          ) : null }),
          /* @__PURE__ */ d(
            _.span,
            {
              className: [l.labelSlot, r ? l.loadingLabel : ""].filter(Boolean).join(" "),
              style: { width: M },
              children: /* @__PURE__ */ d("span", { ref: v, className: l.labelContent, children: /* @__PURE__ */ d(L, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ d(
                _t,
                {
                  icon: !/\S/.test(w.replace(/<[^>]*>/g, "")),
                  reduced: i,
                  children: f
                },
                w
              ) }) })
            }
          )
        ]
      }
    );
  }
);
A.displayName = "Button";
const bt = N(
  function({ className: n, ...s }, o) {
    return /* @__PURE__ */ d(
      A,
      {
        ref: o,
        className: [l.icon, n].filter(Boolean).join(" "),
        ...s
      }
    );
  }
);
bt.displayName = "IconButton";
function Lt({
  variant: t,
  size: n,
  icon: s,
  className: o,
  onPointerDown: r,
  ...y
}) {
  const f = B() ?? !1, p = (a) => {
    if (r?.(a), f || a.button !== 0 || a.defaultPrevented) return;
    const c = a.currentTarget;
    g(c, { scale: I(c.offsetWidth) }, C);
    const i = new AbortController(), u = () => {
      i.abort(), g(c, { scale: 1 }, e.spring.snappy);
    };
    window.addEventListener("pointerup", u, { signal: i.signal }), window.addEventListener("pointercancel", u, {
      signal: i.signal
    });
  };
  return /* @__PURE__ */ d(
    F,
    {
      ...y,
      className: P({ variant: t, size: n, icon: s, className: o }),
      onPointerDown: p
    }
  );
}
export {
  A as Button,
  Lt as ButtonLink,
  bt as IconButton,
  P as buttonClass,
  A as default
};
