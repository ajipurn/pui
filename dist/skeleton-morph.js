import "./skeleton-morph.css";
import "./pui-foundation.css";
import { jsxs as M, jsx as m } from "react/jsx-runtime";
import { createContext as D, useContext as B, useState as H, useRef as y, useLayoutEffect as S, useMemo as P } from "react";
import { u as j } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { T as z, s as F } from "./chunks/spring-D7E6BJgv.js";
/* empty css                               */
class T {
  constructor(o, c, s, t = 0.01) {
    this.config = c, this.write = s, this.rest = t, this.x = [...o], this.v = o.map(() => 0), this.target = [...o];
  }
  config;
  write;
  rest;
  x;
  v;
  target;
  ticker = new z((o) => this.frame(Math.min(0.064, o)));
  /** Retargets, keeping position and velocity, and runs until every value lands. */
  to(o) {
    this.target = [...o], this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  frame(o) {
    let c = !1;
    for (let s = 0; s < this.x.length; s++) {
      const [t, l] = F(this.x[s] - this.target[s], this.v[s], this.config, o), a = Math.abs(t) < this.rest && Math.abs(l) < this.rest * 10;
      this.x[s] = a ? this.target[s] : this.target[s] + t, this.v[s] = a ? 0 : l, c ||= !a;
    }
    return this.write(this.x, !c), c;
  }
}
const Y = "_root_h0mbd_1", q = "_shell_h0mbd_15", U = "_inner_h0mbd_23", X = "_srOnly_h0mbd_27", G = "_block_h0mbd_39", I = "_content_h0mbd_52", J = "_placeholder_h0mbd_57", K = "_line_h0mbd_79", u = {
  root: Y,
  shell: q,
  inner: U,
  srOnly: X,
  block: G,
  content: I,
  placeholder: J,
  line: K
}, Q = { stiffness: 310, damping: 35 }, V = { stiffness: 300, damping: 34 }, W = { duration: 360, delay: 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }, Z = { duration: 100, delay: 0, easing: "ease-out" }, tt = 0.4, C = D({ loading: !1, reduced: !1, stagger: 0.04, root: { current: null } }), et = { height: "auto" };
function at({ loading: r, children: o, stagger: c = 0.04, loadingLabel: s = "Loading", as: t = "div", className: l, style: a }) {
  const i = j(), f = y(null), e = y(null), h = y(null), x = P(() => ({ loading: r, reduced: i, stagger: c, root: f }), [r, i, c]);
  return nt(e, h, i), /* @__PURE__ */ M(t, { ref: f, className: l ? `${u.root} ${l}` : u.root, style: a, "aria-busy": r || void 0, children: [
    /* @__PURE__ */ m("span", { className: u.srOnly, role: "status", children: r ? s : "" }),
    /* @__PURE__ */ m("div", { ref: e, className: u.shell, style: et, children: /* @__PURE__ */ m("div", { ref: h, className: u.inner, children: /* @__PURE__ */ m(C.Provider, { value: x, children: o }) }) })
  ] });
}
function nt(r, o, c) {
  const s = y(c);
  S(() => {
    s.current = c;
  }, [c]), S(() => {
    const t = r.current, l = o.current;
    if (!t || !l) return;
    let a = l.offsetHeight;
    const i = new T([a], V, ([e], h) => {
      h ? (t.removeAttribute("data-easing"), t.style.height = "auto") : t.style.height = `${e}px`;
    }), f = new ResizeObserver(() => {
      const e = l.offsetHeight;
      if (e !== a) {
        if (a = e, s.current) {
          i.stop(), i.x = [e], i.v = [0], t.removeAttribute("data-easing"), t.style.height = "auto";
          return;
        }
        t.setAttribute("data-easing", ""), t.style.height = `${i.x[0]}px`, i.v = [0], i.to([e]);
      }
    });
    return f.observe(l), () => {
      f.disconnect(), i.stop();
    };
  }, [r, o]);
}
const $ = (r) => typeof r == "number" ? `${r}px` : r;
function ht({ children: r, width: o = "100%", height: c, radius: s = 6, lines: t, lineHeight: l = 20, as: a = "div", className: i, style: f }) {
  const e = B(C), [h, x] = H(!e.loading), E = y(null), A = y(null), R = y(null);
  S(() => {
    if (e.loading) {
      x(!1);
      return;
    }
    const d = E.current, n = e.root.current;
    if (!d || d.dataset.state === "content") return;
    const g = () => {
      const w = d.getBoundingClientRect();
      R.current = { w: w.width, h: w.height }, x(!0);
    }, v = n ? [...n.querySelectorAll("[data-state]")] : [d], b = Math.max(0, v.indexOf(d)), k = Math.min(e.stagger, tt / Math.max(1, v.length - 1)), _ = e.reduced ? 0 : b * k * 1e3;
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
    const v = e.reduced ? Z : W, b = n.animate([{ opacity: 1 }, { opacity: 0 }], { ...v, fill: "both" });
    if (b.onfinish = () => {
      n.style.opacity = "0", b.cancel();
    }, n.style.opacity = "1", e.reduced)
      return n.style.width = n.style.height = "100%", () => b.cancel();
    const k = d.getBoundingClientRect(), _ = new T([g.w, g.h], Q, ([p, w]) => {
      n.style.width = `${p}px`, n.style.height = `${w}px`;
    });
    return n.style.width = `${g.w}px`, n.style.height = `${g.h}px`, _.to([k.width, k.height]), () => {
      _.stop(), b.cancel();
    };
  }, [h, e.reduced]);
  const L = a, N = h ? { ...f } : { width: $(o), height: $(c ?? (t ? t * l : 12)), ...f }, O = { borderRadius: t ? 0 : s === "circle" ? 9999 : $(s), "--line": `${l}px` };
  return /* @__PURE__ */ M(L, { ref: E, className: i ? `${u.block} ${i}` : u.block, "data-state": h ? "content" : "skeleton", style: N, children: [
    h ? /* @__PURE__ */ m("div", { className: u.content, style: st, children: r }) : null,
    /* @__PURE__ */ m("span", { ref: A, className: u.placeholder, "aria-hidden": "true", "data-lines": t || void 0, style: O, children: t ? Array.from({ length: t }, (d, n) => /* @__PURE__ */ m("span", { className: u.line, "data-last": t > 1 && n === t - 1 ? "true" : void 0 }, n)) : null })
  ] });
}
const st = { opacity: 1, filter: "blur(0px)" };
export {
  ht as MorphBlock,
  at as SkeletonMorph
};
