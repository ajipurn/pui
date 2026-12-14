import "./skeleton-morph.css";
import "./pui-foundation.css";
import { jsxs as M, jsx as m } from "react/jsx-runtime";
import { createContext as D, useContext as B, useState as H, useRef as y, useLayoutEffect as S, useMemo as P } from "react";
import { u as j } from "./chunks/use-reduced-motion-D6botKIT.js";
import { T as z, s as F } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
class T {
  constructor(n, c, o, t = 0.01) {
    this.config = c, this.write = o, this.rest = t, this.x = [...n], this.v = n.map(() => 0), this.target = [...n];
  }
  config;
  write;
  rest;
  x;
  v;
  target;
  ticker = new z((n) => this.frame(Math.min(0.064, n)));
  /** Retargets, keeping position and velocity, and runs until every value lands. */
  to(n) {
    this.target = [...n], this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  frame(n) {
    let c = !1;
    for (let o = 0; o < this.x.length; o++) {
      const [t, a] = F(this.x[o] - this.target[o], this.v[o], this.config, n), l = Math.abs(t) < this.rest && Math.abs(a) < this.rest * 10;
      this.x[o] = l ? this.target[o] : this.target[o] + t, this.v[o] = l ? 0 : a, c ||= !l;
    }
    return this.write(this.x, !c), c;
  }
}
const Y = "_root_5fpso_1", q = "_shell_5fpso_7", U = "_inner_5fpso_15", X = "_srOnly_5fpso_19", G = "_block_5fpso_31", I = "_content_5fpso_44", J = "_placeholder_5fpso_49", K = "_line_5fpso_67", u = {
  root: Y,
  shell: q,
  inner: U,
  srOnly: X,
  block: G,
  content: I,
  placeholder: J,
  line: K
}, Q = { stiffness: 310, damping: 35 }, V = { stiffness: 300, damping: 34 }, W = { duration: 360, delay: 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }, Z = { duration: 100, delay: 0, easing: "ease-out" }, tt = 0.4, C = D({ loading: !1, reduced: !1, stagger: 0.04, root: { current: null } }), et = { height: "auto" };
function lt({ loading: r, children: n, stagger: c = 0.04, loadingLabel: o = "Loading", as: t = "div", className: a, style: l }) {
  const i = j(), f = y(null), e = y(null), h = y(null), v = P(() => ({ loading: r, reduced: i, stagger: c, root: f }), [r, i, c]);
  return st(e, h, i), /* @__PURE__ */ M(t, { ref: f, className: a ? `${u.root} ${a}` : u.root, style: l, "aria-busy": r || void 0, children: [
    /* @__PURE__ */ m("span", { className: u.srOnly, role: "status", children: r ? o : "" }),
    /* @__PURE__ */ m("div", { ref: e, className: u.shell, style: et, children: /* @__PURE__ */ m("div", { ref: h, className: u.inner, children: /* @__PURE__ */ m(C.Provider, { value: v, children: n }) }) })
  ] });
}
function st(r, n, c) {
  const o = y(c);
  S(() => {
    o.current = c;
  }, [c]), S(() => {
    const t = r.current, a = n.current;
    if (!t || !a) return;
    let l = a.offsetHeight;
    const i = new T([l], V, ([e], h) => {
      h ? (t.removeAttribute("data-easing"), t.style.height = "auto") : t.style.height = `${e}px`;
    }), f = new ResizeObserver(() => {
      const e = a.offsetHeight;
      if (e !== l) {
        if (l = e, o.current) {
          i.stop(), i.x = [e], i.v = [0], t.removeAttribute("data-easing"), t.style.height = "auto";
          return;
        }
        t.setAttribute("data-easing", ""), t.style.height = `${i.x[0]}px`, i.v = [0], i.to([e]);
      }
    });
    return f.observe(a), () => {
      f.disconnect(), i.stop();
    };
  }, [r, n]);
}
const $ = (r) => typeof r == "number" ? `${r}px` : r;
function ht({ children: r, width: n = "100%", height: c, radius: o = "var(--pui-radius-sm)", lines: t, lineHeight: a = 20, as: l = "div", className: i, style: f }) {
  const e = B(C), [h, v] = H(!e.loading), E = y(null), A = y(null), R = y(null);
  S(() => {
    if (e.loading) {
      v(!1);
      return;
    }
    const d = E.current, s = e.root.current;
    if (!d || d.dataset.state === "content") return;
    const p = () => {
      const w = d.getBoundingClientRect();
      R.current = { w: w.width, h: w.height }, v(!0);
    }, b = s ? [...s.querySelectorAll("[data-state]")] : [d], _ = Math.max(0, b.indexOf(d)), k = Math.min(e.stagger, tt / Math.max(1, b.length - 1)), x = e.reduced ? 0 : _ * k * 1e3;
    if (x === 0) {
      p();
      return;
    }
    const g = setTimeout(p, x);
    return () => clearTimeout(g);
  }, [e.loading, e.reduced, e.stagger, e.root]), S(() => {
    const d = E.current, s = A.current;
    if (!d || !s) return;
    if (!h) {
      for (const g of s.getAnimations()) g instanceof CSSAnimation || g.cancel();
      for (const g of ["width", "height", "opacity", "transform"]) s.style.removeProperty(g);
      return;
    }
    const p = R.current;
    if (R.current = null, s.style.transform = "none", !p) {
      s.style.opacity = "0";
      return;
    }
    const b = e.reduced ? Z : W, _ = s.animate([{ opacity: 1 }, { opacity: 0 }], { ...b, fill: "both" });
    if (_.onfinish = () => {
      s.style.opacity = "0", _.cancel();
    }, s.style.opacity = "1", e.reduced)
      return s.style.width = s.style.height = "100%", () => _.cancel();
    const k = d.getBoundingClientRect(), x = new T([p.w, p.h], Q, ([g, w]) => {
      s.style.width = `${g}px`, s.style.height = `${w}px`;
    });
    return s.style.width = `${p.w}px`, s.style.height = `${p.h}px`, x.to([k.width, k.height]), () => {
      x.stop(), _.cancel();
    };
  }, [h, e.reduced]);
  const L = l, N = h ? { ...f } : { width: $(n), height: $(c ?? (t ? t * a : 12)), ...f }, O = { borderRadius: t ? 0 : o === "circle" ? 9999 : $(o), "--line": `${a}px` };
  return /* @__PURE__ */ M(L, { ref: E, className: i ? `${u.block} ${i}` : u.block, "data-state": h ? "content" : "skeleton", style: N, children: [
    h ? /* @__PURE__ */ m("div", { className: u.content, style: ot, children: r }) : null,
    /* @__PURE__ */ m("span", { ref: A, className: u.placeholder, "aria-hidden": "true", "data-lines": t || void 0, style: O, children: t ? Array.from({ length: t }, (d, s) => /* @__PURE__ */ m("span", { className: u.line, "data-last": t > 1 && s === t - 1 ? "true" : void 0 }, s)) : null })
  ] });
}
const ot = { opacity: 1, filter: "blur(0px)" };
export {
  ht as MorphBlock,
  lt as SkeletonMorph
};
