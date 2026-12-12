import "./skeleton-morph.css";
import "./pui-foundation.css";
import { jsxs as M, jsx as m } from "react/jsx-runtime";
import { createContext as O, useContext as D, useState as B, useRef as y, useLayoutEffect as S, useMemo as H } from "react";
import { u as P } from "./chunks/use-reduced-motion-D6botKIT.js";
import { T as j, s as F } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
class z {
  constructor(o, i, s, t = 0.01) {
    this.config = i, this.write = s, this.rest = t, this.x = [...o], this.v = o.map(() => 0), this.target = [...o];
  }
  config;
  write;
  rest;
  x;
  v;
  target;
  ticker = new j((o) => this.frame(Math.min(0.064, o)));
  /** Retargets, keeping position and velocity, and runs until every value lands. */
  to(o) {
    this.target = [...o], this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  frame(o) {
    let i = !1;
    for (let s = 0; s < this.x.length; s++) {
      const [t, l] = F(this.x[s] - this.target[s], this.v[s], this.config, o), a = Math.abs(t) < this.rest && Math.abs(l) < this.rest * 10;
      this.x[s] = a ? this.target[s] : this.target[s] + t, this.v[s] = a ? 0 : l, i ||= !a;
    }
    return this.write(this.x, !i), i;
  }
}
const Y = "_root_1vwzi_1", q = "_shell_1vwzi_14", U = "_inner_1vwzi_22", X = "_srOnly_1vwzi_26", G = "_block_1vwzi_38", I = "_content_1vwzi_51", J = "_placeholder_1vwzi_56", K = "_line_1vwzi_74", u = {
  root: Y,
  shell: q,
  inner: U,
  srOnly: X,
  block: G,
  content: I,
  placeholder: J,
  line: K
}, Q = { stiffness: 310, damping: 35 }, V = { stiffness: 300, damping: 34 }, W = { duration: 360, delay: 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }, Z = { duration: 100, delay: 0, easing: "ease-out" }, tt = 0.4, T = O({ loading: !1, reduced: !1, stagger: 0.04, root: { current: null } }), et = { height: "auto" };
function at({ loading: r, children: o, stagger: i = 0.04, loadingLabel: s = "Loading", as: t = "div", className: l, style: a }) {
  const c = P(), f = y(null), e = y(null), h = y(null), x = H(() => ({ loading: r, reduced: c, stagger: i, root: f }), [r, c, i]);
  return nt(e, h, c), /* @__PURE__ */ M(t, { ref: f, className: l ? `${u.root} ${l}` : u.root, style: a, "aria-busy": r || void 0, children: [
    /* @__PURE__ */ m("span", { className: u.srOnly, role: "status", children: r ? s : "" }),
    /* @__PURE__ */ m("div", { ref: e, className: u.shell, style: et, children: /* @__PURE__ */ m("div", { ref: h, className: u.inner, children: /* @__PURE__ */ m(T.Provider, { value: x, children: o }) }) })
  ] });
}
function nt(r, o, i) {
  const s = y(i);
  S(() => {
    s.current = i;
  }, [i]), S(() => {
    const t = r.current, l = o.current;
    if (!t || !l) return;
    let a = l.offsetHeight;
    const c = new z([a], V, ([e], h) => {
      h ? (t.removeAttribute("data-easing"), t.style.height = "auto") : t.style.height = `${e}px`;
    }), f = new ResizeObserver(() => {
      const e = l.offsetHeight;
      if (e !== a) {
        if (a = e, s.current) {
          c.stop(), c.x = [e], c.v = [0], t.removeAttribute("data-easing"), t.style.height = "auto";
          return;
        }
        t.setAttribute("data-easing", ""), t.style.height = `${c.x[0]}px`, c.v = [0], c.to([e]);
      }
    });
    return f.observe(l), () => {
      f.disconnect(), c.stop();
    };
  }, [r, o]);
}
const $ = (r) => typeof r == "number" ? `${r}px` : r;
function ht({ children: r, width: o = "100%", height: i, radius: s = 6, lines: t, lineHeight: l = 20, as: a = "div", className: c, style: f }) {
  const e = D(T), [h, x] = B(!e.loading), E = y(null), A = y(null), R = y(null);
  S(() => {
    if (e.loading) {
      x(!1);
      return;
    }
    const d = E.current, n = e.root.current;
    if (!d || d.dataset.state === "content") return;
    const g = () => {
      const k = d.getBoundingClientRect();
      R.current = { w: k.width, h: k.height }, x(!0);
    }, w = n ? [...n.querySelectorAll("[data-state]")] : [d], v = Math.max(0, w.indexOf(d)), b = Math.min(e.stagger, tt / Math.max(1, w.length - 1)), _ = e.reduced ? 0 : v * b * 1e3;
    if (_ === 0) {
      g();
      return;
    }
    const p = setTimeout(g, _);
    return () => clearTimeout(p);
  }, [e.loading, e.reduced, e.stagger, e.root]), S(() => {
    const d = E.current, n = A.current;
    if (!d || !n) return;
    if (!h) {
      for (const p of n.getAnimations()) p instanceof CSSAnimation || p.cancel();
      for (const p of ["width", "height", "opacity", "transform"]) n.style.removeProperty(p);
      return;
    }
    const g = R.current;
    if (R.current = null, n.style.transform = "none", !g) {
      n.style.opacity = "0";
      return;
    }
    const w = e.reduced ? Z : W, v = n.animate([{ opacity: 1 }, { opacity: 0 }], { ...w, fill: "both" });
    if (v.onfinish = () => {
      n.style.opacity = "0", v.cancel();
    }, n.style.opacity = "1", e.reduced)
      return n.style.width = n.style.height = "100%", () => v.cancel();
    const b = d.getBoundingClientRect(), _ = new z([g.w, g.h], Q, ([p, k]) => {
      n.style.width = `${p}px`, n.style.height = `${k}px`;
    });
    return n.style.width = `${g.w}px`, n.style.height = `${g.h}px`, _.to([b.width, b.height]), () => {
      _.stop(), v.cancel();
    };
  }, [h, e.reduced]);
  const C = a, L = h ? { ...f } : { width: $(o), height: $(i ?? (t ? t * l : 12)), ...f }, N = { borderRadius: t ? 0 : s === "circle" ? 9999 : $(s), "--line": `${l}px` };
  return /* @__PURE__ */ M(C, { ref: E, className: c ? `${u.block} ${c}` : u.block, "data-state": h ? "content" : "skeleton", style: L, children: [
    h ? /* @__PURE__ */ m("div", { className: u.content, style: st, children: r }) : null,
    /* @__PURE__ */ m("span", { ref: A, className: u.placeholder, "aria-hidden": "true", "data-lines": t || void 0, style: N, children: t ? Array.from({ length: t }, (d, n) => /* @__PURE__ */ m("span", { className: u.line, "data-last": t > 1 && n === t - 1 ? "true" : void 0 }, n)) : null })
  ] });
}
const st = { opacity: 1, filter: "blur(0px)" };
export {
  ht as MorphBlock,
  at as SkeletonMorph
};
