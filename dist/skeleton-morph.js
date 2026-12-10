import "./skeleton-morph.css";
import { jsxs as L, jsx as M } from "react/jsx-runtime";
import { createContext as D, useContext as F, useState as N, useRef as v, useLayoutEffect as R, useMemo as H, useEffect as z } from "react";
function P(n, o, { k: l, c: a }, t) {
  const s = Math.sqrt(l), r = a / (2 * s);
  if (r < 1) {
    const d = s * Math.sqrt(1 - r * r), p = Math.exp(-r * s * t), _ = (o + r * s * n) / d, E = Math.cos(d * t), S = Math.sin(d * t);
    return [p * (n * E + _ * S), p * ((_ * d - r * s * n) * E - (n * d + r * s * _) * S)];
  }
  const c = Math.sqrt(Math.max(0, r * r - 1)), h = -s * (r - c), e = -s * (r + c);
  if (h - e < 1e-6) {
    const d = Math.exp(-s * t), p = o + s * n;
    return [d * (n + p * t), d * (p - s * (n + p * t))];
  }
  const u = (o - h * n) / (e - h), x = n - u;
  return [x * Math.exp(h * t) + u * Math.exp(e * t), x * h * Math.exp(h * t) + u * e * Math.exp(e * t)];
}
class T {
  constructor(o, l, a, t = 0.01) {
    this.config = l, this.write = a, this.rest = t, this.x = [...o], this.v = o.map(() => 0), this.target = [...o];
  }
  config;
  write;
  rest;
  x;
  v;
  target;
  raf = 0;
  last = 0;
  /** Retargets, keeping position and velocity, and runs until every value lands. */
  to(o) {
    this.target = [...o], !this.raf && (this.last = performance.now(), this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = () => {
    const o = performance.now(), l = Math.min(0.064, (o - this.last) / 1e3);
    this.last = o;
    let a = !1;
    for (let t = 0; t < this.x.length; t++) {
      const [s, r] = P(this.x[t] - this.target[t], this.v[t], this.config, l), c = Math.abs(s) < this.rest && Math.abs(r) < this.rest * 10;
      this.x[t] = c ? this.target[t] : this.target[t] + s, this.v[t] = c ? 0 : r, a ||= !c;
    }
    this.write(this.x, !a), this.raf = a ? requestAnimationFrame(this.frame) : 0;
  };
}
const j = "_root_1hirq_1", U = "_shell_1hirq_15", Y = "_inner_1hirq_23", X = "_srOnly_1hirq_27", G = "_block_1hirq_39", I = "_content_1hirq_52", J = "_placeholder_1hirq_57", K = "_line_1hirq_79", f = {
  root: j,
  shell: U,
  inner: Y,
  srOnly: X,
  block: G,
  content: I,
  placeholder: J,
  line: K
}, Q = { k: 310, c: 35 }, V = { k: 300, c: 34 }, W = { duration: 360, delay: 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }, Z = { duration: 100, delay: 0, easing: "ease-out" }, tt = 0.4, C = "(prefers-reduced-motion: reduce)";
function et() {
  const [n, o] = N(() => typeof matchMedia == "function" && matchMedia(C).matches);
  return z(() => {
    const l = matchMedia(C), a = () => o(l.matches);
    return a(), l.addEventListener("change", a), () => l.removeEventListener("change", a);
  }, []), n;
}
const B = D({ loading: !1, reduced: !1, stagger: 0.04, root: { current: null } }), nt = { height: "auto" };
function it({ loading: n, children: o, stagger: l = 0.04, loadingLabel: a = "Loading", as: t = "div", className: s, style: r }) {
  const c = et(), h = v(null), e = v(null), u = v(null), x = H(() => ({ loading: n, reduced: c, stagger: l, root: h }), [n, c, l]);
  return st(e, u, c), /* @__PURE__ */ L(t, { ref: h, className: s ? `${f.root} ${s}` : f.root, style: r, "aria-busy": n || void 0, children: [
    /* @__PURE__ */ M("span", { className: f.srOnly, role: "status", children: n ? a : "" }),
    /* @__PURE__ */ M("div", { ref: e, className: f.shell, style: nt, children: /* @__PURE__ */ M("div", { ref: u, className: f.inner, children: /* @__PURE__ */ M(B.Provider, { value: x, children: o }) }) })
  ] });
}
function st(n, o, l) {
  const a = v(l);
  R(() => {
    a.current = l;
  }, [l]), R(() => {
    const t = n.current, s = o.current;
    if (!t || !s) return;
    let r = s.offsetHeight;
    const c = new T([r], V, ([e], u) => {
      u ? (t.removeAttribute("data-easing"), t.style.height = "auto") : t.style.height = `${e}px`;
    }), h = new ResizeObserver(() => {
      const e = s.offsetHeight;
      if (e !== r) {
        if (r = e, a.current) {
          c.stop(), c.x = [e], c.v = [0], t.removeAttribute("data-easing"), t.style.height = "auto";
          return;
        }
        t.setAttribute("data-easing", ""), t.style.height = `${c.x[0]}px`, c.v = [0], c.to([e]);
      }
    });
    return h.observe(s), () => {
      h.disconnect(), c.stop();
    };
  }, [n, o]);
}
const $ = (n) => typeof n == "number" ? `${n}px` : n;
function at({ children: n, width: o = "100%", height: l, radius: a = 6, lines: t, lineHeight: s = 20, as: r = "div", className: c, style: h }) {
  const e = F(B), [u, x] = N(!e.loading), d = v(null), p = v(null), _ = v(null);
  R(() => {
    if (e.loading) {
      x(!1);
      return;
    }
    const g = d.current, i = e.root.current;
    if (!g || g.dataset.state === "content") return;
    const m = () => {
      const k = g.getBoundingClientRect();
      _.current = { w: k.width, h: k.height }, x(!0);
    }, q = i ? [...i.querySelectorAll("[data-state]")] : [g], b = Math.max(0, q.indexOf(g)), A = Math.min(e.stagger, tt / Math.max(1, q.length - 1)), w = e.reduced ? 0 : b * A * 1e3;
    if (w === 0) {
      m();
      return;
    }
    const y = setTimeout(m, w);
    return () => clearTimeout(y);
  }, [e.loading, e.reduced, e.stagger, e.root]), R(() => {
    const g = d.current, i = p.current;
    if (!g || !i) return;
    if (!u) {
      for (const y of i.getAnimations()) y instanceof CSSAnimation || y.cancel();
      for (const y of ["width", "height", "opacity", "transform"]) i.style.removeProperty(y);
      return;
    }
    const m = _.current;
    if (_.current = null, i.style.transform = "none", !m) {
      i.style.opacity = "0";
      return;
    }
    const q = e.reduced ? Z : W, b = i.animate([{ opacity: 1 }, { opacity: 0 }], { ...q, fill: "both" });
    if (b.onfinish = () => {
      i.style.opacity = "0", b.cancel();
    }, i.style.opacity = "1", e.reduced)
      return i.style.width = i.style.height = "100%", () => b.cancel();
    const A = g.getBoundingClientRect(), w = new T([m.w, m.h], Q, ([y, k]) => {
      i.style.width = `${y}px`, i.style.height = `${k}px`;
    });
    return i.style.width = `${m.w}px`, i.style.height = `${m.h}px`, w.to([A.width, A.height]), () => {
      w.stop(), b.cancel();
    };
  }, [u, e.reduced]);
  const E = r, S = u ? { ...h } : { width: $(o), height: $(l ?? (t ? t * s : 12)), ...h }, O = { borderRadius: t ? 0 : a === "circle" ? 9999 : $(a), "--line": `${s}px` };
  return /* @__PURE__ */ L(E, { ref: d, className: c ? `${f.block} ${c}` : f.block, "data-state": u ? "content" : "skeleton", style: S, children: [
    u ? /* @__PURE__ */ M("div", { className: f.content, style: rt, children: n }) : null,
    /* @__PURE__ */ M("span", { ref: p, className: f.placeholder, "aria-hidden": "true", "data-lines": t || void 0, style: O, children: t ? Array.from({ length: t }, (g, i) => /* @__PURE__ */ M("span", { className: f.line, "data-last": t > 1 && i === t - 1 ? "true" : void 0 }, i)) : null })
  ] });
}
const rt = { opacity: 1, filter: "blur(0px)" };
export {
  at as MorphBlock,
  it as SkeletonMorph
};
