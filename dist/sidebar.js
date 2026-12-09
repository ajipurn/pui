import "./sidebar.css";
import { jsxs as s, jsx as e, Fragment as U } from "react/jsx-runtime";
import { useState as L, useEffect as J, useRef as T, useLayoutEffect as H, useId as fe, cloneElement as Pt, useCallback as Te } from "react";
import { createPortal as Ee } from "react-dom";
const It = 17.5, Bt = 2 * It, rt = 1 / 240;
class Ae {
  constructor(n, o = 1e-3) {
    this.x = n, this.eps = o, this.target = n;
  }
  x;
  eps;
  v = 0;
  target;
  snap(n = this.target) {
    this.x = this.target = n, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(n) {
    for (let o = Math.min(n, 0.064); o > 1e-9; o -= rt) {
      const a = Math.min(rt, o);
      this.v += (-306.25 * (this.x - this.target) - Bt * this.v) * a, this.x += this.v * a;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class Le {
  constructor(n) {
    this.frame = n;
  }
  frame;
  raf = 0;
  last = 0;
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = (n) => {
    const o = Math.max(0, (n - this.last) / 1e3);
    this.last = n, this.raf = 0, this.frame(o) && (this.raf = requestAnimationFrame(this.run));
  };
}
const it = "(prefers-reduced-motion: reduce)";
function je() {
  const [t, n] = L(() => typeof matchMedia == "function" && matchMedia(it).matches);
  return J(() => {
    const o = matchMedia(it), a = () => n(o.matches);
    return a(), o.addEventListener("change", a), () => o.removeEventListener("change", a);
  }, []), t;
}
const Ht = "_counter_1nux0_1", jt = "_value_1nux0_6", Ft = "_symbol_1nux0_11", zt = "_column_1nux0_17", Kt = "_sizer_1nux0_25", Wt = "_glyph_1nux0_29", Yt = "_next_1nux0_35", Vt = "_srOnly_1nux0_39", ue = {
  counter: Ht,
  value: jt,
  symbol: Ft,
  column: zt,
  sizer: Kt,
  glyph: Wt,
  next: Yt,
  srOnly: Vt
}, Jt = /^([^\d]*)(\d+)(?:\.(\d+))?(.*)$/;
function ct(t) {
  const n = Jt.exec(t);
  if (!n) return [{ key: "text", digit: !1, char: t }];
  const [, o, a, c = "", f] = n, d = [];
  return o && d.push({ key: "prefix", digit: !1, char: o }), [...a].forEach((_, p) => d.push({ key: `i${a.length - 1 - p}`, digit: !0, char: _ })), c && d.push({ key: "dot", digit: !1, char: "." }), [...c].forEach((_, p) => d.push({ key: `f${p}`, digit: !0, char: _ })), f && d.push({ key: "suffix", digit: !1, char: f }), d;
}
const lt = (t) => parseFloat(t.replace("−", "-").replace(/[^\d.-]/g, "")) || 0;
function Xt(t, n) {
  const o = ct(t), a = ct(n), c = (u, g) => {
    const w = u.find((C) => C.key === g);
    return w ? +w.char : null;
  }, f = (u) => a.find((g) => g.key === u) ?? o.find((g) => g.key === u), d = (u, g) => u.filter((w) => w.key[0] === g).length, _ = Math.max(d(o, "i"), d(a, "i")), p = Math.max(d(o, "f"), d(a, "f")), h = [], l = (u) => {
    const g = f(u);
    g && h.push({ ...g, from: null, to: null });
  }, v = (u) => {
    const g = c(o, u), w = c(a, u);
    h.push({ key: u, digit: !0, char: String(w ?? g), from: g, to: w });
  };
  l("text"), l("prefix");
  for (let u = _ - 1; u >= 0; u--) v(`i${u}`);
  p && l("dot");
  for (let u = 0; u < p; u++) v(`f${u}`);
  return l("suffix"), h;
}
const pt = (t) => String((t % 10 + 10) % 10);
function $e({ value: t, reduced: n }) {
  const o = t.replace(/ /g, " "), [a, c] = L(o), f = Xt(a, o), d = T(/* @__PURE__ */ new Map()), _ = T(() => {
  }), p = T(() => {
  }), h = T(null);
  if (!h.current) {
    const l = new Ae(1, 5e-4), v = new Le((u) => (l.step(u), _.current(), l.resting ? (p.current(), !1) : !0));
    h.current = { p: l, ticker: v };
  }
  return _.current = () => {
    const l = h.current.p.x, v = lt(o) >= lt(a);
    for (const u of f) {
      const g = d.current.get(u.key);
      if (!g || !u.digit) continue;
      const [w, C, N] = g.children;
      if (u.from === null || u.to === null) {
        const b = u.from === null ? l : 1 - l;
        C.textContent = String(u.to ?? u.from), N.textContent = "", g.style.width = b < 1 ? `${w.offsetWidth * b}px` : "", g.style.opacity = b < 1 ? String(b * b) : "";
        continue;
      }
      let A = u.to;
      v && A < u.from && (A += 10), !v && A > u.from && (A -= 10);
      const i = u.from + (A - u.from) * l, m = Math.floor(i + 1e-9), r = Math.min(1, Math.max(0, i - m));
      if (C.textContent = pt(m), N.textContent = r > 0 ? pt(m + 1) : "", r === 0) {
        C.style.cssText = N.style.cssText = "";
        continue;
      }
      C.style.cssText = `transform: translateY(${-r}em); opacity: ${1 - r}; filter: blur(${(2 * r).toFixed(2)}px)`, N.style.cssText = `transform: translateY(${1 - r}em); opacity: ${r}; filter: blur(${(2 * (1 - r)).toFixed(2)}px)`;
    }
  }, p.current = () => {
    a !== o && c(o);
  }, H(() => {
    const l = h.current;
    if (a === o) {
      l.ticker.stop(), l.p.snap(1), _.current();
      return;
    }
    if (n) {
      c(o);
      return;
    }
    l.p.snap(0), l.p.target = 1, _.current(), l.ticker.kick();
  }, [a, o, n]), H(() => () => h.current?.ticker.stop(), []), /* @__PURE__ */ s("span", { className: ue.counter, children: [
    /* @__PURE__ */ e("span", { className: ue.srOnly, children: o }),
    /* @__PURE__ */ e("span", { className: ue.value, "aria-hidden": "true", children: f.map(
      (l) => l.digit ? /* @__PURE__ */ s(
        "span",
        {
          className: ue.column,
          ref: (v) => {
            v ? d.current.set(l.key, v) : d.current.delete(l.key);
          },
          children: [
            /* @__PURE__ */ e("span", { className: ue.sizer, children: "0" }),
            /* @__PURE__ */ e("span", { className: ue.glyph }),
            /* @__PURE__ */ e("span", { className: `${ue.glyph} ${ue.next}` })
          ]
        },
        l.key
      ) : /* @__PURE__ */ e("span", { className: ue.symbol, children: l.char }, l.key)
    ) })
  ] });
}
const Qt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='51.5'%20cy='90.5'%20r='98.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fd7d63'/%3e%3cstop%20offset='0.15'%20stop-color='%23fd7d63'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fd7d63'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fd7d63'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fd7d63'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fd7d63'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fd7d63'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fd7d63'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='39.4'%20cy='42.6'%20r='83.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ffc552'/%3e%3cstop%20offset='0.15'%20stop-color='%23ffc552'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ffc552'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ffc552'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ffc552'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ffc552'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ffc552'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ffc552'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='34.1'%20cy='103.1'%20r='75.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2380f545'/%3e%3cstop%20offset='0.15'%20stop-color='%2380f545'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2380f545'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2380f545'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2380f545'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2380f545'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2380f545'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2380f545'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='97.8'%20cy='13.1'%20r='75.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2380f545'/%3e%3cstop%20offset='0.15'%20stop-color='%2380f545'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2380f545'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2380f545'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2380f545'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2380f545'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2380f545'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2380f545'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='28.8'%20cy='58.6'%20r='70.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23daf16c'/%3e%3cstop%20offset='0.15'%20stop-color='%23daf16c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23daf16c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23daf16c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23daf16c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23daf16c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23daf16c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23daf16c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='61.3'%20cy='48.1'%20r='60.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23daf16c'/%3e%3cstop%20offset='0.15'%20stop-color='%23daf16c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23daf16c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23daf16c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23daf16c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23daf16c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23daf16c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23daf16c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='48.6'%20cy='75.3'%20r='53.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fd7d63'/%3e%3cstop%20offset='0.15'%20stop-color='%23fd7d63'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fd7d63'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fd7d63'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fd7d63'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fd7d63'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fd7d63'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fd7d63'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='17.7'%20cy='66.4'%20r='46.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ffc552'/%3e%3cstop%20offset='0.15'%20stop-color='%23ffc552'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ffc552'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ffc552'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ffc552'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ffc552'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ffc552'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ffc552'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='106.5'%20cy='62.7'%20r='45'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ffc552'/%3e%3cstop%20offset='0.15'%20stop-color='%23ffc552'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ffc552'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ffc552'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ffc552'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ffc552'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ffc552'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ffc552'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='44.6'%20cy='45.2'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23ffc552'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", Zt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='42.2'%20cy='62.8'%20r='97.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='48.6'%20cy='68'%20r='89.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='112.4'%20cy='78.4'%20r='87.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='39.4'%20cy='66.3'%20r='75.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='57'%20cy='19.6'%20r='68'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='37.6'%20cy='50'%20r='67.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='46.6'%20cy='25.9'%20r='63.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='47.5'%20cy='15.8'%20r='63.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='75.7'%20cy='39.1'%20r='53.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='94.4'%20cy='47.2'%20r='46.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s10'%20cx='37.2'%20cy='25.5'%20r='45.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='35'%20cy='40.3'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23ee6019'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s10)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", eo = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='44.3'%20cy='74.9'%20r='100.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e366ef'/%3e%3cstop%20offset='0.15'%20stop-color='%23e366ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e366ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e366ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e366ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e366ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e366ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e366ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='68.9'%20cy='51.3'%20r='90.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233aea2a'/%3e%3cstop%20offset='0.15'%20stop-color='%233aea2a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233aea2a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233aea2a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233aea2a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233aea2a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233aea2a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233aea2a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='37.7'%20cy='47.2'%20r='87.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233aea2a'/%3e%3cstop%20offset='0.15'%20stop-color='%233aea2a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233aea2a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233aea2a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233aea2a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233aea2a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233aea2a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233aea2a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='60'%20cy='32.3'%20r='79.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e366ef'/%3e%3cstop%20offset='0.15'%20stop-color='%23e366ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e366ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e366ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e366ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e366ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e366ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e366ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='28.8'%20cy='99.2'%20r='79.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f26cd0'/%3e%3cstop%20offset='0.15'%20stop-color='%23f26cd0'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f26cd0'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f26cd0'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f26cd0'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f26cd0'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f26cd0'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f26cd0'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='36'%20cy='2.7'%20r='71.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233aea2a'/%3e%3cstop%20offset='0.15'%20stop-color='%233aea2a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233aea2a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233aea2a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233aea2a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233aea2a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233aea2a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233aea2a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='52.4'%20cy='9.7'%20r='69.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f26cd0'/%3e%3cstop%20offset='0.15'%20stop-color='%23f26cd0'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f26cd0'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f26cd0'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f26cd0'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f26cd0'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f26cd0'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f26cd0'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='14'%20cy='40.6'%20r='67.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2374eb92'/%3e%3cstop%20offset='0.15'%20stop-color='%2374eb92'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2374eb92'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2374eb92'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2374eb92'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2374eb92'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2374eb92'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2374eb92'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='65.9'%20cy='8.2'%20r='65.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2374eb92'/%3e%3cstop%20offset='0.15'%20stop-color='%2374eb92'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2374eb92'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2374eb92'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2374eb92'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2374eb92'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2374eb92'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2374eb92'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='76.9'%20cy='59.4'%20r='58'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e366ef'/%3e%3cstop%20offset='0.15'%20stop-color='%23e366ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e366ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e366ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e366ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e366ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e366ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e366ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s10'%20cx='73.6'%20cy='93.4'%20r='57'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f26cd0'/%3e%3cstop%20offset='0.15'%20stop-color='%23f26cd0'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f26cd0'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f26cd0'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f26cd0'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f26cd0'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f26cd0'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f26cd0'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='48.6'%20cy='24.2'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23e366ef'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s10)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", to = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='58.1'%20cy='-12.7'%20r='78.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f944e3'/%3e%3cstop%20offset='0.15'%20stop-color='%23f944e3'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f944e3'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f944e3'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f944e3'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f944e3'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f944e3'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f944e3'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='57.6'%20cy='46'%20r='72.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='38.8'%20cy='68'%20r='70.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f944e3'/%3e%3cstop%20offset='0.15'%20stop-color='%23f944e3'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f944e3'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f944e3'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f944e3'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f944e3'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f944e3'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f944e3'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='35.2'%20cy='56.6'%20r='69.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e86553'/%3e%3cstop%20offset='0.15'%20stop-color='%23e86553'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e86553'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e86553'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e86553'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e86553'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e86553'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e86553'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='16.8'%20cy='52.4'%20r='66.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='94.3'%20cy='40.6'%20r='63.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e86553'/%3e%3cstop%20offset='0.15'%20stop-color='%23e86553'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e86553'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e86553'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e86553'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e86553'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e86553'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e86553'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='79.5'%20cy='35.7'%20r='59.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f944e3'/%3e%3cstop%20offset='0.15'%20stop-color='%23f944e3'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f944e3'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f944e3'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f944e3'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f944e3'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f944e3'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f944e3'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='17.6'%20cy='1.2'%20r='55.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='8.5'%20cy='99'%20r='44.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='61.3'%20cy='54.8'%20r='43.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e86553'/%3e%3cstop%20offset='0.15'%20stop-color='%23e86553'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e86553'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e86553'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e86553'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e86553'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e86553'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e86553'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='41.7'%20cy='36.9'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%2341f0af'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", oo = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='39'%20cy='-1.4'%20r='95.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23eca45c'/%3e%3cstop%20offset='0.15'%20stop-color='%23eca45c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23eca45c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23eca45c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23eca45c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23eca45c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23eca45c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23eca45c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='6.5'%20cy='59.7'%20r='89.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233153fe'/%3e%3cstop%20offset='0.15'%20stop-color='%233153fe'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233153fe'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233153fe'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233153fe'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233153fe'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233153fe'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233153fe'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='66'%20cy='48.1'%20r='84.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f3dd70'/%3e%3cstop%20offset='0.15'%20stop-color='%23f3dd70'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f3dd70'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f3dd70'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f3dd70'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f3dd70'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f3dd70'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f3dd70'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='64.3'%20cy='28.4'%20r='82.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233f96ed'/%3e%3cstop%20offset='0.15'%20stop-color='%233f96ed'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233f96ed'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233f96ed'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233f96ed'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233f96ed'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233f96ed'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233f96ed'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='58.9'%20cy='86.8'%20r='73.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233f96ed'/%3e%3cstop%20offset='0.15'%20stop-color='%233f96ed'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233f96ed'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233f96ed'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233f96ed'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233f96ed'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233f96ed'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233f96ed'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='75.7'%20cy='63.5'%20r='64.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233153fe'/%3e%3cstop%20offset='0.15'%20stop-color='%233153fe'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233153fe'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233153fe'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233153fe'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233153fe'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233153fe'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233153fe'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='57.6'%20cy='60.3'%20r='51.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233f96ed'/%3e%3cstop%20offset='0.15'%20stop-color='%233f96ed'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233f96ed'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233f96ed'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233f96ed'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233f96ed'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233f96ed'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233f96ed'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='30.4'%20cy='23.4'%20r='49.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23eca45c'/%3e%3cstop%20offset='0.15'%20stop-color='%23eca45c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23eca45c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23eca45c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23eca45c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23eca45c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23eca45c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23eca45c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='67.2'%20cy='34.3'%20r='45.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f3dd70'/%3e%3cstop%20offset='0.15'%20stop-color='%23f3dd70'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f3dd70'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f3dd70'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f3dd70'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f3dd70'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f3dd70'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f3dd70'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='21.7'%20cy='32.3'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%233f96ed'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", $t = {
  "Ava Mitchell": Qt,
  "Emma Collins": Zt,
  "Jasmine Brooks": eo,
  "Marcus Johnson": to,
  "Sofia Ramirez": oo
}, so = "_avatar_i7aq7_1", no = "_img_i7aq7_11", ao = "_status_i7aq7_23", ro = "_md_i7aq7_36", io = "_online_i7aq7_42", co = "_away_i7aq7_46", ke = {
  avatar: so,
  img: no,
  status: ao,
  md: ro,
  online: io,
  away: co
};
function be({ person: t, size: n = 28, presence: o, label: a, className: c }) {
  const f = a ?? (o === "online" ? `${t}, online` : o === "away" ? `${t}, offline` : t);
  return /* @__PURE__ */ s(
    "span",
    {
      className: `${ke.avatar}${n >= 32 ? ` ${ke.md}` : ""}${c ? ` ${c}` : ""}`,
      style: { width: n, height: n },
      role: "img",
      "aria-label": f,
      children: [
        /* @__PURE__ */ e("img", { className: ke.img, src: $t[t], alt: "", draggable: !1 }),
        o && /* @__PURE__ */ e("i", { className: `${ke.status} ${ke[o]}`, "aria-hidden": "true" })
      ]
    }
  );
}
const lo = "_badge_l4lte_1", po = "_neutral_l4lte_18", uo = "_info_l4lte_23", fo = "_success_l4lte_28", ho = "_warning_l4lte_33", dt = {
  badge: lo,
  neutral: po,
  info: uo,
  success: fo,
  warning: ho
};
function Tt({ tone: t, children: n }) {
  return /* @__PURE__ */ e("span", { className: `${dt.badge} ${dt[t]}`, children: n });
}
const mo = {
  house: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }),
    /* @__PURE__ */ e("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })
  ] }),
  inbox: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }),
    /* @__PURE__ */ e("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" })
  ] }),
  folder: /* @__PURE__ */ e("path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }),
  "chevron-right": /* @__PURE__ */ e("path", { d: "m9 18 6-6-6-6" }),
  route: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("circle", { cx: "6", cy: "19", r: "3" }),
    /* @__PURE__ */ e("path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" })
  ] }),
  "flask-conical": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" }),
    /* @__PURE__ */ e("path", { d: "M6.453 15h11.094" }),
    /* @__PURE__ */ e("path", { d: "M8.5 2h7" })
  ] }),
  "file-text": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  "message-square-text": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
    /* @__PURE__ */ e("path", { d: "M7 11h10" }),
    /* @__PURE__ */ e("path", { d: "M7 15h6" }),
    /* @__PURE__ */ e("path", { d: "M7 7h8" })
  ] }),
  settings: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  frame: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "6", y2: "6" }),
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "18", y2: "18" }),
    /* @__PURE__ */ e("line", { x1: "6", x2: "6", y1: "2", y2: "22" }),
    /* @__PURE__ */ e("line", { x1: "18", x2: "18", y1: "2", y2: "22" })
  ] }),
  map: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" }),
    /* @__PURE__ */ e("path", { d: "M15 5.764v15" }),
    /* @__PURE__ */ e("path", { d: "M9 3.236v15" })
  ] }),
  "layout-grid": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" })
  ] }),
  "chevrons-up-down": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "m7 15 5 5 5-5" }),
    /* @__PURE__ */ e("path", { d: "m7 9 5-5 5 5" })
  ] }),
  search: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  plus: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M5 12h14" }),
    /* @__PURE__ */ e("path", { d: "M12 5v14" })
  ] }),
  check: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }),
  "square-pen": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
    /* @__PURE__ */ e("path", { d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" })
  ] }),
  star: /* @__PURE__ */ e("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }),
  "clock-3": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 6v6h4" })
  ] }),
  send: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }),
    /* @__PURE__ */ e("path", { d: "m21.854 2.147-10.94 10.939" })
  ] }),
  archive: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
    /* @__PURE__ */ e("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
    /* @__PURE__ */ e("path", { d: "M10 12h4" })
  ] }),
  tag: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }),
    /* @__PURE__ */ e("circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" })
  ] }),
  ellipsis: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "19", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "5", cy: "12", r: "1" })
  ] }),
  "folder-input": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" }),
    /* @__PURE__ */ e("path", { d: "M2 13h10" }),
    /* @__PURE__ */ e("path", { d: "m9 16 3-3-3-3" })
  ] }),
  mail: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  "shield-alert": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
    /* @__PURE__ */ e("path", { d: "M12 8v4" }),
    /* @__PURE__ */ e("path", { d: "M12 16h.01" })
  ] }),
  trash: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M10 11v6" }),
    /* @__PURE__ */ e("path", { d: "M14 11v6" }),
    /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
    /* @__PURE__ */ e("path", { d: "M3 6h18" }),
    /* @__PURE__ */ e("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
  ] }),
  "undo-2": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M9 14 4 9l5-5" }),
    /* @__PURE__ */ e("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
  ] }),
  "chevron-down": /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }),
  "chevron-left": /* @__PURE__ */ e("path", { d: "m15 18-6-6 6-6" }),
  menu: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M4 5h16" }),
    /* @__PURE__ */ e("path", { d: "M4 12h16" }),
    /* @__PURE__ */ e("path", { d: "M4 19h16" })
  ] }),
  rocket: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" }),
    /* @__PURE__ */ e("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" }),
    /* @__PURE__ */ e("path", { d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" }),
    /* @__PURE__ */ e("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" })
  ] }),
  boxes: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" }),
    /* @__PURE__ */ e("path", { d: "m7 16.5-4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "m7 16.5 5-3" }),
    /* @__PURE__ */ e("path", { d: "M7 16.5v5.17" }),
    /* @__PURE__ */ e("path", { d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" }),
    /* @__PURE__ */ e("path", { d: "m17 16.5-5-3" }),
    /* @__PURE__ */ e("path", { d: "m17 16.5 4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "M17 16.5v5.17" }),
    /* @__PURE__ */ e("path", { d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" }),
    /* @__PURE__ */ e("path", { d: "M12 8 7.26 5.15" }),
    /* @__PURE__ */ e("path", { d: "m12 8 4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "M12 13.5V8" })
  ] }),
  "credit-card": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
    /* @__PURE__ */ e("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
    /* @__PURE__ */ e("path", { d: "M6 14h2" })
  ] }),
  webhook: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" }),
    /* @__PURE__ */ e("path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" }),
    /* @__PURE__ */ e("path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" })
  ] }),
  code: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "m16 18 6-6-6-6" }),
    /* @__PURE__ */ e("path", { d: "m8 6-6 6 6 6" })
  ] }),
  "table-of-contents": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M16 5H3" }),
    /* @__PURE__ */ e("path", { d: "M16 12H3" }),
    /* @__PURE__ */ e("path", { d: "M16 19H3" }),
    /* @__PURE__ */ e("path", { d: "M21 5h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 12h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 19h.01" })
  ] }),
  copy: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ e("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  "file-code-corner": /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "m5 16-3 3 3 3" }),
    /* @__PURE__ */ e("path", { d: "m9 22 3-3-3-3" })
  ] }),
  info: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 16v-4" }),
    /* @__PURE__ */ e("path", { d: "M12 8h.01" })
  ] }),
  x: /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] })
};
function B({ name: t, size: n = 16, strokeWidth: o = 1.75, className: a }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: a,
      width: n,
      height: n,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: o,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: mo[t]
    }
  );
}
function Ce({ folded: t, className: n }) {
  return /* @__PURE__ */ s("svg", { className: n, width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("rect", { x: "2.75", y: "3.75", width: "14.5", height: "12.5", rx: "3.5" }),
    /* @__PURE__ */ e(
      "path",
      {
        d: "M8.25 4.25v11.5",
        style: {
          transform: t ? "translateX(-2.5px)" : "none",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
          transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
        }
      }
    )
  ] });
}
const Ie = {
  home: {
    title: "Home",
    parent: null,
    summary: "Three reviews need you before Thursday's critique.",
    stats: [["Assigned to you", "12"], ["In review", "3"], ["Shipped this week", "5"]],
    listTitle: "Needs you",
    rows: [
      { person: "Marcus Johnson", title: "Address step spacing", detail: "Checkout redesign", status: "In review", tone: "info", when: "Today" },
      { person: "Sofia Ramirez", title: "Onboarding empty states", detail: "Mobile onboarding", status: "In progress", tone: "neutral", when: "Wed" },
      { person: "Ava Mitchell", title: "Dark mode token audit", detail: "Design system 2.0", status: "Blocked", tone: "warning", when: "Fri" }
    ]
  },
  inbox: {
    title: "Inbox",
    parent: null,
    summary: "Four unread, most of them about the checkout flow.",
    stats: [["Unread", "4"], ["Mentions", "2"], ["Review requests", "1"]],
    listTitle: "Unread",
    rows: [
      { person: "Marcus Johnson", title: "Marcus commented on Address step", detail: "Can the postcode field move above the city?", status: "Comment", tone: "neutral", when: "9:42 AM" },
      { person: "Jasmine Brooks", title: "Jasmine asked for your review", detail: "Payment sheet, second pass", status: "Review", tone: "info", when: "8:15 AM" },
      { person: "Ava Mitchell", title: "Ava mentioned you", detail: "Surface levels in the token audit", status: "Mention", tone: "neutral", when: "Yesterday" }
    ]
  },
  checkout: {
    title: "Checkout redesign",
    parent: "Projects",
    summary: "Fewer steps from bag to confirmation. Beta opens October 14.",
    stats: [["Screens", "38"], ["Open issues", "7"], ["Days to beta", "22"]],
    listTitle: "Screens in flight",
    extra: 1,
    rows: [
      { person: "Marcus Johnson", title: "Address step", detail: "Autocomplete and postcode order", status: "In review", tone: "info", when: "Today" },
      { person: "Jasmine Brooks", title: "Payment sheet", detail: "Apple Pay and saved cards", status: "In progress", tone: "neutral", when: "Thu" },
      { person: "Emma Collins", title: "Confirmation", detail: "Receipt, tracking, and next steps", status: "Done", tone: "success", when: "Mon" }
    ]
  },
  onboarding: {
    title: "Mobile onboarding",
    parent: "Projects",
    summary: "A shorter first run that ends in a real first project.",
    stats: [["Screens", "24"], ["Open issues", "4"], ["Test sessions", "9"]],
    listTitle: "Screens in flight",
    rows: [
      { person: "Sofia Ramirez", title: "Welcome and sign in", detail: "Passkeys first, email as fallback", status: "Done", tone: "success", when: "Sep 12" },
      { person: "Sofia Ramirez", title: "Workspace setup", detail: "Invite step moved after first project", status: "In progress", tone: "neutral", when: "Wed" },
      { person: "Emma Collins", title: "Empty states", detail: "Starter templates for each role", status: "Not started", tone: "neutral", when: "Oct 2" }
    ]
  },
  system: {
    title: "Design system 2.0",
    parent: "Projects",
    summary: "New tokens, fewer components, and a dark mode that holds up.",
    stats: [["Components", "64"], ["Tokens", "212"], ["Adoption", "71%"]],
    listTitle: "Workstreams",
    rows: [
      { person: "Ava Mitchell", title: "Surface levels", detail: "Waiting on the contrast review", status: "Blocked", tone: "warning", when: "Fri" },
      { person: "Jasmine Brooks", title: "Button variants", detail: "Four sizes down to three", status: "In review", tone: "info", when: "Thu" },
      { person: "Emma Collins", title: "Motion tokens", detail: "Springs for panels and highlights", status: "Done", tone: "success", when: "Sep 18" }
    ]
  },
  roadmap: {
    title: "Roadmap",
    parent: null,
    summary: "Four bets this quarter. One needs a decision this week.",
    stats: [["Bets", "4"], ["On track", "2"], ["At risk", "1"]],
    listTitle: "Q4 bets",
    rows: [
      { person: "Marcus Johnson", title: "Checkout redesign", detail: "Beta with 5% of traffic", status: "On track", tone: "success", when: "Oct 14" },
      { person: "Sofia Ramirez", title: "Mobile onboarding", detail: "Second usability round", status: "On track", tone: "success", when: "Nov 3" },
      { person: "Jasmine Brooks", title: "Team workspaces", detail: "Needs a pricing decision", status: "At risk", tone: "warning", when: "Dec 1" }
    ]
  },
  research: {
    title: "Research",
    parent: null,
    summary: "Twelve interviews so far. Checkout friction came up in nine.",
    stats: [["Interviews", "12"], ["Insights", "31"], ["Open questions", "6"]],
    listTitle: "Studies",
    rows: [
      { person: "Ava Mitchell", title: "Returning shoppers", detail: "Six sessions, synthesis ready", status: "Ready", tone: "success", when: "Sep 19" },
      { person: "Sofia Ramirez", title: "First run on mobile", detail: "Four sessions booked", status: "Scheduled", tone: "info", when: "Sep 29" },
      { person: "Emma Collins", title: "Checkout drop off", detail: "Survey with 412 responses", status: "Analyzing", tone: "neutral", when: "Oct 1" }
    ]
  },
  launch: {
    title: "Q4 launch plan",
    parent: "Pinned",
    summary: "Dates, owners, and what has to be true before each launch.",
    stats: [["Milestones", "9"], ["Complete", "4"], ["Weeks left", "11"]],
    listTitle: "Next milestones",
    extra: 2,
    rows: [
      { person: "Jasmine Brooks", title: "Beta invite list", detail: "1,200 customers from the waitlist", status: "Done", tone: "success", when: "Sep 20" },
      { person: "Emma Collins", title: "Launch review", detail: "Go or no go with support and sales", status: "Scheduled", tone: "info", when: "Oct 8" },
      { person: "Sofia Ramirez", title: "Support playbook", detail: "Macros for payment questions", status: "In progress", tone: "neutral", when: "Oct 10" }
    ]
  },
  critique: {
    title: "Critique notes",
    parent: "Pinned",
    summary: "Decisions from Thursday critiques, newest first.",
    stats: [["Sessions", "14"], ["Decisions", "38"], ["Follow ups", "5"]],
    listTitle: "Recent decisions",
    rows: [
      { person: "Jasmine Brooks", title: "Payment sheet", detail: "Keep saved cards above the fold", status: "Decided", tone: "success", when: "Sep 18" },
      { person: "Sofia Ramirez", title: "Onboarding tour", detail: "Cut the tour to three steps", status: "Decided", tone: "success", when: "Sep 11" },
      { person: "Ava Mitchell", title: "Surface contrast", detail: "Revisit after the token audit", status: "Follow up", tone: "warning", when: "Sep 4" }
    ]
  },
  settings: {
    title: "Settings",
    parent: null,
    summary: "Northline workspace, 14 members on the team plan.",
    stats: [["Members", "14"], ["Guests", "3"], ["Integrations", "5"]],
    listTitle: "Connected tools",
    rows: [
      { person: "Emma Collins", title: "Figma sync", detail: "Libraries and comments", status: "Connected", tone: "success", when: "4 min ago" },
      { person: "Marcus Johnson", title: "Slack digest", detail: "Posts to #design at 9:00 AM", status: "Daily", tone: "neutral", when: "Today" },
      { person: "Emma Collins", title: "Guest access", detail: "Three guests, comment only", status: "Limited", tone: "neutral", when: "Sep 2" }
    ]
  }
}, yo = [
  { id: "main", entries: [{ id: "home", icon: "house" }, { id: "inbox", icon: "inbox", count: 4 }] },
  {
    id: "workspace",
    heading: "Workspace",
    entries: [
      { id: "projects", label: "Projects", icon: "folder", children: ["checkout", "onboarding", "system"] },
      { id: "roadmap", icon: "route" },
      { id: "research", icon: "flask-conical" }
    ]
  },
  { id: "pinned", heading: "Pinned", entries: [{ id: "launch", icon: "file-text" }, { id: "critique", icon: "message-square-text" }] }
], go = { id: "settings", icon: "settings" }, _o = (t) => [...new Set(t.rows.map((n) => n.person))], bo = "_swap_15zbg_1", vo = "_exit_15zbg_5", wo = "_ghost_15zbg_11", Xe = {
  swap: bo,
  exit: vo,
  ghost: wo
}, Be = "cubic-bezier(0.22, 1, 0.36, 1)", Ct = [
  { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
  { opacity: 1, filter: "blur(0px)", transform: "none" }
], Mt = [
  { opacity: 1, filter: "blur(0px)", transform: "none" },
  { opacity: 0, filter: "blur(2px)", transform: "translateY(-6px)" }
];
function ko(t, n = 35) {
  if (!t) return;
  t.querySelectorAll("[data-swap-item]").forEach((a, c) => {
    const f = Number(a.dataset.swapItem) || 0;
    a.animate(Ct, { duration: 320, delay: (f || c) * n, easing: Be, fill: "backwards" });
  });
}
function we({ swapKey: t, reduced: n, className: o, children: a }) {
  const [c, f] = L([]), d = T({ key: t, node: a }), _ = T(null), p = T(0);
  return H(() => {
    const h = d.current;
    if (d.current = { key: t, node: a }, h.key === t || n) return;
    const l = ++p.current;
    f((v) => [...v, { id: l, node: h.node }]), ko(_.current);
  }), /* @__PURE__ */ s("div", { className: `${Xe.swap}${o ? ` ${o}` : ""}`, children: [
    /* @__PURE__ */ e("div", { ref: _, children: a }),
    c.map((h) => /* @__PURE__ */ e(
      "div",
      {
        className: Xe.exit,
        "aria-hidden": "true",
        inert: !0,
        ref: (l) => {
          !l || l.dataset.leaving || (l.dataset.leaving = "1", l.animate(Mt, { duration: 260, easing: Be, fill: "forwards" }).onfinish = () => f((v) => v.filter((u) => u.id !== h.id)));
        },
        children: h.node
      },
      h.id
    ))
  ] });
}
function le({ text: t, reduced: n, className: o }) {
  const a = T(null), c = T(t);
  return H(() => {
    const f = c.current;
    c.current = t;
    const d = a.current;
    if (f === t || n || !d) return;
    const _ = d.parentElement;
    if (_) {
      const p = document.createElement("span");
      p.className = Xe.ghost, p.textContent = f, p.setAttribute("aria-hidden", "true"), _.appendChild(p), p.animate(Mt, { duration: 240, easing: Be, fill: "forwards" }).onfinish = () => p.remove();
    }
    d.animate(Ct, { duration: 320, easing: Be, fill: "backwards" });
  }, [t, n]), /* @__PURE__ */ e("span", { ref: a, className: o, children: t });
}
const xo = "_wrapper_5w50d_1", No = "_tip_5w50d_10", ut = {
  wrapper: xo,
  tip: No
}, So = 300;
let ft = 0;
function ae({ label: t, enabled: n = !0, side: o = "right", offset: a = 14, children: c }) {
  const f = fe(), d = T(null), _ = T(null), [p, h] = L(!1), l = T(p);
  l.current = p;
  const [v, u] = L(), g = T(0);
  J(() => {
    const N = d.current;
    if (!N || !n) return;
    const A = (Y) => {
      clearTimeout(g.current), Y || performance.now() < ft ? h(!0) : g.current = window.setTimeout(() => {
        g.current = 0, h(!0);
      }, So);
    }, i = () => {
      clearTimeout(g.current), g.current = 0, h((Y) => (Y && (ft = performance.now() + 300), !1));
    };
    let m = !1;
    const r = () => {
      !m && !g.current && !l.current && A(!1);
    }, b = () => {
      m = !0, i();
    }, R = () => {
      m = !1, i();
    }, I = () => {
      N.matches(":focus-visible") && A(!0);
    }, j = (Y) => {
      Y.key === "Escape" && i();
    };
    return N.addEventListener("pointermove", r), N.addEventListener("pointerleave", R), N.addEventListener("pointerdown", b), N.addEventListener("focus", I), N.addEventListener("blur", i), N.addEventListener("keydown", j), document.activeElement === N && N.matches(":focus-visible") && A(!0), () => {
      clearTimeout(g.current), N.removeEventListener("pointermove", r), N.removeEventListener("pointerleave", R), N.removeEventListener("pointerdown", b), N.removeEventListener("focus", I), N.removeEventListener("blur", i), N.removeEventListener("keydown", j);
    };
  }, [n]), J(() => {
    n || h(!1);
  }, [n]), H(() => {
    const N = d.current, A = _.current;
    if (!p || !N || !A) return;
    u(getComputedStyle(N).colorScheme);
    const i = N.getBoundingClientRect(), m = o === "right" ? i.right + a : i.left + i.width / 2 - A.offsetWidth / 2, r = o === "right" ? i.top + i.height / 2 - A.offsetHeight / 2 : i.top - a - A.offsetHeight;
    A.style.transform = `translate(${Math.round(m)}px, ${Math.round(r)}px)`;
  }, [p, o, a]);
  const w = c.props.ref, C = Pt(c, {
    ref: (N) => {
      d.current = N, typeof w == "function" ? w(N) : w && (w.current = N);
    },
    "aria-describedby": p ? f : void 0
  });
  return /* @__PURE__ */ s(U, { children: [
    C,
    p && Ee(
      /* @__PURE__ */ e("div", { ref: _, className: ut.wrapper, style: { colorScheme: v }, children: /* @__PURE__ */ e("div", { id: f, role: "tooltip", className: ut.tip, "data-side": o, children: t }) }),
      document.body
    )
  ] });
}
function Fe(t) {
  const n = t;
  return !n || !n.closest ? !1 : n.isContentEditable || n.closest("input, textarea, select") ? !0 : !!n.closest('[role="menu"], [role="menubar"], [role="listbox"], [role="dialog"]');
}
const $o = "cubic-bezier(0.22, 1, 0.36, 1)";
function Ze(t, n, o, a = 420, c) {
  const f = T(!0), d = T(null), _ = T(c);
  _.current = c, H(() => {
    const p = t.current;
    if (!p) return;
    p.inert = !n;
    const h = () => {
      p.style.height = n ? "auto" : "0px", p.style.opacity = n ? "1" : "0", p.style.overflow = n ? "visible" : "hidden", _.current?.(n);
    };
    if (f.current || o) {
      f.current = !1, d.current?.cancel(), h();
      return;
    }
    const l = p.getBoundingClientRect().height, v = getComputedStyle(p).opacity;
    d.current?.cancel(), p.style.height = "auto";
    const u = n ? p.scrollHeight : 0;
    p.style.overflow = "hidden", p.style.height = `${u}px`, p.style.opacity = n ? "1" : "0";
    const g = p.animate(
      [
        { height: `${l}px`, opacity: v },
        { height: `${u}px`, opacity: n ? 1 : 0 }
      ],
      { duration: a, easing: $o }
    );
    d.current = g, g.onfinish = () => {
      d.current = null, h();
    };
  }, [n, o, a, t]);
}
const To = "_shell_1q1nu_1", Co = "_srOnly_1q1nu_66", Mo = "_slot_1q1nu_80", Oo = "_sidebar_1q1nu_86", Eo = "_brand_1q1nu_103", Ao = "_profile_1q1nu_104", Lo = "_sheetHead_1q1nu_105", Go = "_mark_1q1nu_119", Uo = "_stack_1q1nu_136", Do = "_nav_1q1nu_161", qo = "_section_1q1nu_171", Ro = "_list_1q1nu_175", Po = "_footerList_1q1nu_181", Io = "_heading_1q1nu_186", Bo = "_headingText_1q1nu_193", Ho = "_divider_1q1nu_207", jo = "_item_1q1nu_219", Fo = "_lit_1q1nu_244", zo = "_highlight_1q1nu_253", Ko = "_icon_1q1nu_263", Wo = "_label_1q1nu_274", Yo = "_count_1q1nu_283", Vo = "_dot_1q1nu_290", Jo = "_chevron_1q1nu_306", Xo = "_children_1q1nu_322", Qo = "_nested_1q1nu_347", Zo = "_main_1q1nu_384", es = "_topbar_1q1nu_394", ts = "_iconButton_1q1nu_404", os = "_menuButton_1q1nu_424", ss = "_crumbs_1q1nu_428", ns = "_crumbRoot_1q1nu_442", as = "_crumbParent_1q1nu_443", rs = "_crumbCurrent_1q1nu_444", is = "_crumbSwap_1q1nu_474", cs = "_team_1q1nu_485", ls = "_group_1q1nu_490", ps = "_lift_1q1nu_496", ds = "_groupAvatar_1q1nu_503", us = "_overflow_1q1nu_513", fs = "_tip_1q1nu_528", hs = "_content_1q1nu_554", ms = "_title_1q1nu_562", ys = "_summary_1q1nu_570", gs = "_stats_1q1nu_578", _s = "_stat_1q1nu_578", bs = "_counter_1q1nu_595", vs = "_statLabel_1q1nu_603", ws = "_statValue_1q1nu_616", ks = "_listBlock_1q1nu_626", xs = "_listTitle_1q1nu_630", Ns = "_row_1q1nu_639", Ss = "_rowText_1q1nu_652", $s = "_when_1q1nu_675", Ts = "_railToggle_1q1nu_700", Cs = "_scrim_1q1nu_712", Ms = "_sheet_1q1nu_105", Os = "_close_1q1nu_746", M = {
  shell: To,
  srOnly: Co,
  slot: Mo,
  sidebar: Oo,
  brand: Eo,
  profile: Ao,
  sheetHead: Lo,
  mark: Go,
  stack: Uo,
  nav: Do,
  section: qo,
  list: Ro,
  footerList: Po,
  heading: Io,
  headingText: Bo,
  divider: Ho,
  item: jo,
  lit: Fo,
  highlight: zo,
  icon: Ko,
  label: Wo,
  count: Yo,
  dot: Vo,
  chevron: Jo,
  children: Xo,
  nested: Qo,
  main: Zo,
  topbar: es,
  iconButton: ts,
  menuButton: os,
  crumbs: ss,
  crumbRoot: ns,
  crumbParent: as,
  crumbCurrent: rs,
  crumbSwap: is,
  team: cs,
  group: ls,
  lift: ps,
  groupAvatar: ds,
  overflow: us,
  tip: fs,
  content: hs,
  title: ms,
  summary: ys,
  stats: gs,
  stat: _s,
  counter: bs,
  statLabel: vs,
  statValue: ws,
  listBlock: ks,
  listTitle: xs,
  row: Ns,
  rowText: Ss,
  when: $s,
  railToggle: Ts,
  scrim: Cs,
  sheet: Ms,
  close: Os
}, Ue = 240, Es = 64, ht = 760, mt = 480, As = (t) => "children" in t;
function yc() {
  const t = je(), n = fe(), [o, a] = L("checkout"), [c, f] = L(!1), [d, _] = L(!1), [p, h] = L(!0), [l, v] = L(!1), [u, g] = L(""), w = T(null), C = T(null), N = T(null), A = T(null), i = T(null), m = Ie[o], r = c && !d, b = T(null);
  if (!b.current) {
    const O = new Ae(Ue, 0.05), D = new Le((K) => (O.step(K), R(O.x), !O.resting));
    b.current = { spring: O, ticker: D };
  }
  function R(O) {
    const D = `${Math.round(O * 1e3) / 1e3}px`;
    C.current && (C.current.style.width = D), N.current && (N.current.style.width = D);
  }
  H(() => {
    const { spring: O, ticker: D } = b.current;
    if (O.target = c ? Es : Ue, t || !w.current?.dataset.ready) {
      D.stop(), O.snap(), R(O.x);
      return;
    }
    D.kick();
  }, [c, t]), H(() => () => b.current?.ticker.stop(), []), H(() => {
    const O = w.current;
    if (!O) return;
    let D = O.offsetWidth >= ht;
    f(!D), _(O.offsetWidth < mt);
    const K = new ResizeObserver(() => {
      const X = O.offsetWidth, ee = X >= ht;
      ee !== D && f(!ee), D = ee, _(X < mt);
    });
    return K.observe(O), requestAnimationFrame(() => O.dataset.ready = "1"), () => K.disconnect();
  }, []), J(() => {
    d || v(!1);
  }, [d]);
  const I = Te((O) => {
    f(O), g(O ? "Sidebar collapsed" : "Sidebar expanded");
  }, []), j = Te(() => {
    d ? v((O) => !O) : I(!c);
  }, [d, c, I]);
  J(() => {
    const O = (D) => {
      D.key !== "[" || D.metaKey || D.ctrlKey || D.altKey || D.defaultPrevented || Fe(D.target) || d && l || (D.preventDefault(), j());
    };
    return window.addEventListener("keydown", O), () => window.removeEventListener("keydown", O);
  }, [j, d, l]);
  const Y = (O) => {
    const D = w.current?.querySelector(`[data-highlight="${l ? "sheet" : "side"}"]`);
    i.current = D?.getBoundingClientRect() ?? null, a(O), g(`${Ie[O].title} opened`), l && v(!1);
  };
  H(() => {
    const O = i.current;
    i.current = null;
    const D = w.current?.querySelector('[data-highlight="side"]');
    if (!O || !D || t || r) return;
    const K = D.getBoundingClientRect();
    K.width && D.animate(
      [
        { transform: `translate(${O.left - K.left}px, ${O.top - K.top}px)`, width: `${O.width}px`, height: `${O.height}px` },
        { transform: "none", width: `${K.width}px`, height: `${K.height}px` }
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }, [o, t, r]);
  const Z = (O) => /* @__PURE__ */ e(
    Ls,
    {
      where: O,
      ids: n,
      current: o,
      rail: O === "side" && r,
      projectsOpen: p,
      reduced: t,
      onOpen: Y,
      onToggleProjects: () => h((D) => !D)
    }
  );
  return /* @__PURE__ */ s(
    "section",
    {
      ref: w,
      className: M.shell,
      "aria-label": "Northline workspace",
      "data-rail": r || void 0,
      "data-narrow": d || void 0,
      children: [
        /* @__PURE__ */ e("div", { ref: C, className: M.slot, style: { width: Ue }, children: /* @__PURE__ */ s("div", { ref: N, className: M.sidebar, id: `${n}-sidebar`, style: { width: Ue }, children: [
          /* @__PURE__ */ e(Ot, {}),
          Z("side"),
          /* @__PURE__ */ e(Et, {})
        ] }) }),
        /* @__PURE__ */ s("div", { className: M.main, children: [
          /* @__PURE__ */ s("header", { className: M.topbar, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: `${M.iconButton} ${M.railToggle}`,
                "aria-label": c ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !c,
                "aria-controls": `${n}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: () => I(!c),
                children: /* @__PURE__ */ e(Ce, { folded: c })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                ref: A,
                type: "button",
                className: `${M.iconButton} ${M.menuButton}`,
                "aria-label": "Open navigation",
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                "aria-keyshortcuts": "[",
                onClick: () => v(!0),
                children: /* @__PURE__ */ e(Ce, { folded: !1 })
              }
            ),
            /* @__PURE__ */ e(Us, { parent: m.parent, title: m.title, reduced: t }),
            /* @__PURE__ */ e("div", { className: M.team, children: /* @__PURE__ */ e(Ds, { people: _o(m), extra: "extra" in m ? m.extra : 0, reduced: t }) })
          ] }),
          /* @__PURE__ */ s("div", { className: M.content, children: [
            /* @__PURE__ */ e(we, { swapKey: o, reduced: t, children: /* @__PURE__ */ s("div", { "data-swap-item": "0", children: [
              /* @__PURE__ */ e("h2", { className: M.title, children: m.title }),
              /* @__PURE__ */ e("p", { className: M.summary, children: m.summary })
            ] }) }),
            /* @__PURE__ */ e("div", { className: M.stats, children: m.stats.map(([O, D], K) => /* @__PURE__ */ e("div", { className: M.stat, children: /* @__PURE__ */ s("span", { className: M.counter, children: [
              /* @__PURE__ */ e("span", { className: M.statLabel, children: /* @__PURE__ */ e(le, { text: O, reduced: t }) }),
              /* @__PURE__ */ e("span", { className: M.statValue, children: /* @__PURE__ */ e($e, { value: D, reduced: t }) })
            ] }) }, K)) }),
            /* @__PURE__ */ e(we, { swapKey: o, reduced: t, children: /* @__PURE__ */ s("div", { className: M.listBlock, children: [
              /* @__PURE__ */ e("h3", { className: M.listTitle, "data-swap-item": "0", children: m.listTitle }),
              /* @__PURE__ */ e("ul", { className: M.rows, role: "list", children: m.rows.map((O, D) => /* @__PURE__ */ s("li", { className: M.row, "data-swap-item": D + 1, children: [
                /* @__PURE__ */ e(be, { person: O.person }),
                /* @__PURE__ */ s("span", { className: M.rowText, children: [
                  /* @__PURE__ */ e("strong", { children: O.title }),
                  /* @__PURE__ */ e("span", { children: O.detail })
                ] }),
                /* @__PURE__ */ e(Tt, { tone: O.tone, children: O.status }),
                /* @__PURE__ */ e("span", { className: M.when, children: O.when })
              ] }, D)) })
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ e("p", { className: M.srOnly, role: "status", "aria-live": "polite", children: u }),
        d && /* @__PURE__ */ e(qs, { open: l, reduced: t, returnFocus: A, onClose: () => v(!1), ids: n, children: Z("sheet") })
      ]
    }
  );
}
function Ot({ onClose: t }) {
  return /* @__PURE__ */ s("div", { className: t ? M.sheetHead : M.brand, children: [
    /* @__PURE__ */ e("span", { className: M.mark, "data-logo": "", "aria-hidden": "true", children: /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", children: [
      /* @__PURE__ */ e("path", { d: "M12 3.5 5.5 19.5 12 15.6z", fill: "currentColor" }),
      /* @__PURE__ */ e("path", { d: "M12 3.5l6.5 16-6.5-3.9z", fill: "currentColor", opacity: ".55" })
    ] }) }),
    /* @__PURE__ */ s("span", { className: M.stack, children: [
      /* @__PURE__ */ e("strong", { children: "Northline" }),
      /* @__PURE__ */ e("span", { children: "Product design" })
    ] }),
    t && /* @__PURE__ */ e("button", { type: "button", className: `${M.iconButton} ${M.close}`, "aria-label": "Close navigation", onClick: t, children: /* @__PURE__ */ e(B, { name: "x", size: 18 }) })
  ] });
}
function Et() {
  return /* @__PURE__ */ s("div", { className: M.profile, children: [
    /* @__PURE__ */ e(be, { person: "Emma Collins", presence: "online" }),
    /* @__PURE__ */ s("span", { className: M.stack, children: [
      /* @__PURE__ */ e("strong", { children: "Emma Collins" }),
      /* @__PURE__ */ e("span", { children: "Product designer" })
    ] })
  ] });
}
function Ls({ where: t, ids: n, current: o, rail: a, projectsOpen: c, reduced: f, onOpen: d, onToggleProjects: _ }) {
  const p = `${n}-${t}`, h = (l) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
    Qe,
    {
      label: Ie[l.id].title,
      icon: l.icon,
      count: l.count,
      current: o === l.id,
      rail: a,
      where: t,
      onClick: () => d(l.id)
    }
  ) }, l.id);
  return /* @__PURE__ */ s("nav", { className: M.nav, "aria-label": "Northline", children: [
    yo.map((l) => /* @__PURE__ */ s(
      "div",
      {
        className: M.section,
        role: l.heading ? "group" : void 0,
        "aria-labelledby": l.heading ? `${p}-${l.id}` : void 0,
        children: [
          l.heading && /* @__PURE__ */ s("div", { className: M.heading, children: [
            /* @__PURE__ */ e("span", { className: M.headingText, id: `${p}-${l.id}`, children: l.heading }),
            /* @__PURE__ */ e("span", { className: M.divider, "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ e("ul", { className: M.list, role: "list", children: l.entries.map(
            (v) => As(v) ? /* @__PURE__ */ e(
              Gs,
              {
                group: v,
                listId: `${p}-${v.id}-list`,
                current: o,
                open: c && !a,
                rail: a,
                where: t,
                reduced: f,
                onOpen: d,
                onToggle: _
              },
              v.id
            ) : h(v)
          ) })
        ]
      },
      l.id
    )),
    /* @__PURE__ */ e("ul", { className: `${M.list} ${M.footerList}`, role: "list", children: h(go) })
  ] });
}
function Gs({ group: t, listId: n, current: o, open: a, rail: c, where: f, reduced: d, onOpen: _, onToggle: p }) {
  const h = T(null);
  Ze(h, a, d);
  const l = t.children.includes(o);
  return /* @__PURE__ */ s("li", { children: [
    /* @__PURE__ */ e(
      Qe,
      {
        label: t.label,
        icon: t.icon,
        rail: c,
        where: f,
        lit: l && !a,
        expanded: a,
        controls: n,
        onClick: p
      }
    ),
    /* @__PURE__ */ e("ul", { ref: h, className: M.children, id: n, role: "list", children: t.children.map((v) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Qe, { label: Ie[v].title, nested: !0, current: o === v, rail: c, where: f, onClick: () => _(v) }) }, v)) })
  ] });
}
function Qe({ label: t, icon: n, count: o, current: a, lit: c, nested: f, rail: d, where: _, expanded: p, controls: h, onClick: l }) {
  const v = a || c;
  return /* @__PURE__ */ e(ae, { label: t, enabled: d, children: /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: `${M.item}${f ? ` ${M.nested}` : ""}${v ? ` ${M.lit}` : ""}`,
      "aria-current": a ? "page" : void 0,
      "aria-expanded": p,
      "aria-controls": h,
      onClick: l,
      children: [
        v && /* @__PURE__ */ e("span", { className: M.highlight, "data-highlight": _ }),
        n && /* @__PURE__ */ e(B, { name: n, className: M.icon }),
        /* @__PURE__ */ s("span", { className: M.label, children: [
          t,
          o !== void 0 && /* @__PURE__ */ s("span", { className: M.srOnly, children: [
            ", ",
            o,
            " unread"
          ] })
        ] }),
        o !== void 0 && /* @__PURE__ */ s(U, { children: [
          /* @__PURE__ */ e("span", { className: M.count, "aria-hidden": "true", children: o }),
          /* @__PURE__ */ e("span", { className: M.dot, "aria-hidden": "true" })
        ] }),
        p !== void 0 && /* @__PURE__ */ e("span", { className: M.chevron, "aria-hidden": "true", children: /* @__PURE__ */ e(B, { name: "chevron-right", size: 14 }) })
      ]
    }
  ) });
}
function Us({ parent: t, title: n, reduced: o }) {
  const a = T(null), [c, f] = L(t);
  t && t !== c && f(t);
  const d = T(t), _ = T(0), p = T(null);
  return H(() => {
    const h = a.current, l = d.current;
    if (d.current = t, l !== t)
      if (p.current?.cancel(), p.current = null, t) {
        if (h && !o) {
          const v = h.offsetWidth;
          p.current = h.animate([{ width: `${l ? _.current : 0}px`, opacity: l ? 1 : 0 }, { width: `${v}px`, opacity: 1 }], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        }
      } else if (!h || o) f(null);
      else {
        const v = h.animate([{ width: `${_.current}px`, opacity: 1 }, { width: "0px", opacity: 0 }], { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
        v.onfinish = () => {
          d.current || f(null);
        }, p.current = v;
      }
    t && h && (_.current = h.scrollWidth);
  }, [t, o]), /* @__PURE__ */ e("nav", { className: M.crumbs, "aria-label": "Breadcrumb", children: /* @__PURE__ */ s("ol", { children: [
    /* @__PURE__ */ e("li", { className: M.crumbRoot, children: "Northline" }),
    c && /* @__PURE__ */ e("li", { ref: a, className: M.crumbParent, "aria-hidden": t ? void 0 : !0, children: /* @__PURE__ */ e("span", { className: M.crumbSwap, children: /* @__PURE__ */ e(le, { text: c, reduced: o }) }) }),
    /* @__PURE__ */ e("li", { className: M.crumbCurrent, "aria-current": "page", children: /* @__PURE__ */ e("span", { className: M.crumbSwap, children: /* @__PURE__ */ e(le, { text: n, reduced: o }) }) })
  ] }) });
}
function Ds({ people: t, extra: n, reduced: o }) {
  const a = T(!1);
  J(() => {
    a.current = !0;
  }, []);
  const c = (f) => {
    !f || f.dataset.shown || (f.dataset.shown = "1", !(!a.current || o) && f.animate(
      [
        { opacity: 0, transform: "scale(0.6)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ));
  };
  return /* @__PURE__ */ s("div", { className: M.group, role: "group", "aria-label": "People on this page", children: [
    t.map((f) => /* @__PURE__ */ s("span", { className: M.lift, ref: c, children: [
      /* @__PURE__ */ e(be, { person: f, className: M.groupAvatar }),
      /* @__PURE__ */ e("span", { className: M.tip, "aria-hidden": "true", children: f })
    ] }, f)),
    n > 0 && /* @__PURE__ */ e("span", { ref: c, className: `${M.lift} ${M.overflow}`, role: "img", "aria-label": `${n} more people on this page`, children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: [
      "+",
      n
    ] }) }, `more-${n}`)
  ] });
}
function qs({ open: t, reduced: n, ids: o, returnFocus: a, onClose: c, children: f }) {
  const d = T(null), [_, p] = L(t);
  t && !_ && p(!0);
  const h = T(null);
  if (H(() => {
    const g = d.current;
    if (!g) return;
    if (t) {
      n || g.animate([{ transform: "translateX(-100%)" }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), (g.querySelector('[aria-current="page"]') ?? g).focus();
      return;
    }
    const w = () => {
      p(!1), a.current?.focus();
    };
    if (n) return w();
    const C = getComputedStyle(g).transform, N = g.animate([{ transform: C === "none" ? "none" : C }, { transform: "translateX(-100%)" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    N.onfinish = w;
  }, [t, _, n, a]), J(() => {
    if (!t) return;
    const g = (w) => {
      if (w.key === "Escape" && (w.preventDefault(), c()), w.key === "Tab" && d.current) {
        const C = [...d.current.querySelectorAll("button:not([disabled])")].filter((i) => i.offsetParent), N = C[0], A = C[C.length - 1];
        w.shiftKey && document.activeElement === N ? (w.preventDefault(), A?.focus()) : !w.shiftKey && document.activeElement === A && (w.preventDefault(), N?.focus());
      }
    };
    return window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g);
  }, [t, c]), !_) return null;
  const l = (g) => {
    g.button !== 0 || g.target.closest("button") || (h.current = { x: g.clientX, dx: 0, t: performance.now() }, g.currentTarget.setPointerCapture(g.pointerId));
  }, v = (g) => {
    const w = h.current;
    w && (w.dx = Math.min(0, g.clientX - w.x), g.currentTarget.style.transform = w.dx ? `translateX(${w.dx}px)` : "none");
  }, u = (g) => {
    const w = h.current;
    if (h.current = null, !w) return;
    const C = -w.dx / Math.max(1, performance.now() - w.t);
    if (-w.dx > g.currentTarget.offsetWidth / 3 || C > 0.6) c();
    else {
      const N = g.currentTarget;
      N.animate([{ transform: N.style.transform || "none" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), N.style.transform = "none";
    }
  };
  return /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("div", { className: M.scrim, "aria-hidden": "true", "data-open": t || void 0, onClick: c }),
    /* @__PURE__ */ s(
      "div",
      {
        ref: d,
        className: M.sheet,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${o}-sheet-title`,
        tabIndex: -1,
        onPointerDown: l,
        onPointerMove: v,
        onPointerUp: u,
        onPointerCancel: u,
        children: [
          /* @__PURE__ */ e("h2", { className: M.srOnly, id: `${o}-sheet-title`, children: "Navigation" }),
          /* @__PURE__ */ e(Ot, { onClose: c }),
          f,
          /* @__PURE__ */ e(Et, {})
        ]
      }
    )
  ] });
}
const Rs = "_frame_1sutg_2", Ps = "_track_1sutg_13", Is = "_glyph_1sutg_18", Bs = "_ghost_1sutg_23", Hs = "_srOnly_1sutg_31", xe = {
  frame: Rs,
  track: Ps,
  glyph: Is,
  ghost: Bs,
  srOnly: Hs
}, We = "cubic-bezier(0.22, 1, 0.36, 1)";
function At({ text: t, reduced: n }) {
  const o = T(null), a = T(null), c = T({ text: t, width: 0 });
  return H(() => {
    const f = o.current, d = a.current, _ = c.current, p = d?.offsetWidth ?? 0;
    if (c.current = { text: t, width: p }, !f || !d || _.text === t || n) return;
    f.animate([{ width: `${_.width}px` }, { width: `${p}px` }], { duration: 380, easing: We }), [...d.children].forEach(
      (l, v) => l.animate(
        [
          { opacity: 0, filter: "blur(3px)", transform: "translateY(0.3em)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: 320, delay: 60 + v * 16, easing: We, fill: "backwards" }
      )
    );
    const h = document.createElement("span");
    h.className = xe.ghost, h.textContent = _.text, f.appendChild(h), h.animate(
      [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(3px)" }
      ],
      { duration: 200, easing: We, fill: "forwards" }
    ).onfinish = () => h.remove();
  }, [t, n]), /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e("span", { className: xe.srOnly, children: t }),
    /* @__PURE__ */ e("span", { ref: o, className: xe.frame, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { ref: a, className: xe.track, children: [...t].map((f, d) => /* @__PURE__ */ e("span", { className: xe.glyph, children: f }, `${d}${f}`)) }) })
  ] });
}
const De = ["blue", "green", "violet", "amber", "coral", "slate"], ge = [
  {
    id: "northwind",
    name: "Northwind",
    plan: "Business",
    members: "24 members",
    logo: { kind: "wind", color: "rgb(47, 91, 234)" },
    favorites: [
      { id: "checkout-flows", name: "Checkout flows", icon: "frame" },
      { id: "critique-notes", name: "Critique notes", icon: "file-text" },
      { id: "q4-roadmap", name: "Q4 roadmap", icon: "map" },
      { id: "component-audit", name: "Component audit", icon: "layout-grid" }
    ],
    projects: [
      { id: "checkout-redesign", name: "Checkout redesign", tone: "blue" },
      { id: "mobile-app", name: "Mobile app 4.0", tone: "green", unread: !0 },
      { id: "design-system", name: "Design system", tone: "violet" },
      { id: "onboarding", name: "Onboarding", tone: "amber", unread: !0 },
      { id: "help-center", name: "Help center", tone: "coral" },
      { id: "admin-console", name: "Admin console", tone: "slate" }
    ],
    storage: { used: 38.4, total: 100 }
  },
  {
    id: "fieldwork",
    name: "Fieldwork Labs",
    plan: "Team",
    members: "8 members",
    logo: { kind: "leaf", color: "rgb(29, 127, 85)" },
    favorites: [
      { id: "interview-synthesis", name: "Interview synthesis", icon: "file-text" },
      { id: "patient-journey", name: "Patient journey", icon: "map" },
      { id: "booking-prototype", name: "Booking prototype", icon: "frame" }
    ],
    projects: [
      { id: "clinic-scheduling", name: "Clinic scheduling", tone: "green" },
      { id: "patient-intake", name: "Patient intake", tone: "blue", unread: !0 },
      { id: "research-ops", name: "Research ops", tone: "amber" },
      { id: "accessibility-audit", name: "Accessibility audit", tone: "violet", unread: !0 }
    ],
    storage: { used: 58.1, total: 80 }
  },
  {
    id: "personal",
    name: "Personal",
    plan: "Free",
    members: "Just you",
    logo: { kind: "photo" },
    favorites: [
      { id: "case-study", name: "Case study draft", icon: "file-text" },
      { id: "type-explorations", name: "Type explorations", icon: "layout-grid" }
    ],
    projects: [
      { id: "portfolio", name: "Portfolio 2026", tone: "coral" },
      { id: "tide", name: "Tide weather app", tone: "blue", unread: !0 },
      { id: "icon-set", name: "Icon set", tone: "slate" }
    ],
    storage: { used: 4.6, total: 5 }
  }
], js = 0.9, Fs = "_sidebar_125pg_1", zs = "_menu_125pg_42", Ks = "_srOnly_125pg_77", Ws = "_switcherText_125pg_90", Ys = "_searchClip_125pg_91", Vs = "_sectionText_125pg_92", Js = "_name_125pg_93", Xs = "_trail_125pg_94", Qs = "_composerField_125pg_95", Zs = "_composerNote_125pg_96", en = "_storage_125pg_97", tn = "_userText_125pg_98", on = "_userHint_125pg_99", sn = "_chevron_125pg_100", nn = "_header_125pg_116", an = "_switcher_125pg_90", rn = "_markSwap_125pg_143", cn = "_mark_125pg_143", ln = "_markFace_125pg_156", pn = "_markSmall_125pg_181", dn = "_workspaceName_125pg_195", un = "_workspaceMeta_125pg_201", fn = "_searchRow_125pg_220", hn = "_field_125pg_229", mn = "_fieldShell_125pg_234", yn = "_input_125pg_255", gn = "_clearSlot_125pg_278", _n = "_clear_125pg_278", bn = "_toggle_125pg_303", vn = "_scroll_125pg_325", wn = "_stack_125pg_334", kn = "_panel_125pg_335", xn = "_section_125pg_92", Nn = "_footer_125pg_338", Sn = "_sectionTitle_125pg_355", $n = "_divider_125pg_376", Tn = "_list_125pg_400", Cn = "_item_125pg_406", Mn = "_row_125pg_416", On = "_highlight_125pg_454", En = "_lead_125pg_462", An = "_match_125pg_493", Ln = "_unread_125pg_505", Gn = "_railDot_125pg_514", Un = "_dot_125pg_539", Dn = "_composerWrap_125pg_579", qn = "_composer_125pg_95", Rn = "_plus_125pg_617", Pn = "_composerLabel_125pg_632", In = "_composerInput_125pg_638", Bn = "_composerTrigger_125pg_661", Hn = "_empty_125pg_671", jn = "_secondary_125pg_686", Fn = "_storageFold_125pg_720", zn = "_storageHead_125pg_738", Kn = "_storageLabel_125pg_745", Wn = "_percent_125pg_757", Yn = "_track_125pg_765", Vn = "_fill_125pg_773", Jn = "_storageDetail_125pg_788", Xn = "_user_125pg_98", Qn = "_userName_125pg_816", Zn = "_userStatus_125pg_824", ea = "_menuHighlight_125pg_874", ta = "_menuLabel_125pg_889", oa = "_menuItem_125pg_897", sa = "_menuText_125pg_911", na = "_menuCheck_125pg_933", S = {
  sidebar: Fs,
  menu: zs,
  srOnly: Ks,
  switcherText: Ws,
  searchClip: Ys,
  sectionText: Vs,
  name: Js,
  trail: Xs,
  composerField: Qs,
  composerNote: Zs,
  storage: en,
  userText: tn,
  userHint: on,
  chevron: sn,
  header: nn,
  switcher: an,
  markSwap: rn,
  mark: cn,
  markFace: ln,
  markSmall: pn,
  workspaceName: dn,
  workspaceMeta: un,
  searchRow: fn,
  field: hn,
  fieldShell: mn,
  input: yn,
  clearSlot: gn,
  clear: _n,
  toggle: bn,
  scroll: vn,
  stack: wn,
  panel: kn,
  section: xn,
  footer: Nn,
  sectionTitle: Sn,
  divider: $n,
  list: Tn,
  item: Cn,
  row: Mn,
  highlight: On,
  lead: En,
  match: An,
  unread: Ln,
  railDot: Gn,
  dot: Un,
  composerWrap: Dn,
  composer: qn,
  plus: Rn,
  composerLabel: Pn,
  composerInput: In,
  composerTrigger: Bn,
  empty: Hn,
  secondary: jn,
  storageFold: Fn,
  storageHead: zn,
  storageLabel: Kn,
  percent: Wn,
  track: Yn,
  fill: Vn,
  storageDetail: Jn,
  user: Xn,
  userName: Qn,
  userStatus: Zn,
  menuHighlight: ea,
  menuLabel: ta,
  menuItem: oa,
  menuText: sa,
  menuCheck: na
}, yt = 32, He = "cubic-bezier(0.22, 1, 0.36, 1)", aa = () => Object.fromEntries(ge.map((t) => [t.id, { favorites: t.favorites, projects: t.projects, current: t.projects[0].id }])), qe = (t, n) => t.toLowerCase().includes(n.toLowerCase());
function gc({ className: t, onNavigate: n, defaultCollapsed: o = !1, onCollapsedChange: a }) {
  const c = je(), f = fe(), [d, _] = L(ge[0].id), [p, h] = L(aa), [l, v] = L(o), [u, g] = L(""), [w, C] = L(!1), [N, A] = L(""), [i, m] = L(!1), r = T(null), b = T(null), R = ge.find((E) => E.id === d), I = p[d], j = u.trim() !== "", Y = T(null);
  if (!Y.current) {
    const E = new Ae(o ? 0 : 1, 5e-4), P = new Le((W) => (E.step(W), r.current?.style.setProperty("--open", String(Math.round(E.x * 1e4) / 1e4)), !E.resting));
    Y.current = { spring: E, ticker: P };
  }
  H(() => {
    const { spring: E, ticker: P } = Y.current;
    if (E.target = l ? 0 : 1, c || !r.current?.dataset.ready) {
      P.stop(), E.snap(), r.current?.style.setProperty("--open", String(E.x)), r.current && (r.current.dataset.ready = "1");
      return;
    }
    P.kick();
  }, [l, c]), H(() => () => Y.current?.ticker.stop(), []);
  const Z = Te(() => {
    const E = !l;
    v(E), A(E ? "Sidebar collapsed" : "Sidebar expanded"), a?.(E);
  }, [l, a]);
  H(() => {
    b.current && (r.current?.querySelector(`[data-row-id="${b.current}"]`)?.focus(), b.current = null);
  }), J(() => {
    const E = (P) => {
      P.key !== "[" || P.metaKey || P.ctrlKey || P.altKey || P.defaultPrevented || Fe(P.target) || (P.preventDefault(), Z());
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [Z]);
  const O = (E) => h((P) => ({ ...P, [d]: E(P[d]) })), D = (E, P) => {
    O((W) => ({ ...W, current: E, projects: W.projects.map(($) => $.id === E ? { ...$, unread: !1 } : $) })), n?.({ workspace: d, id: E, name: P });
  }, K = (E) => {
    E !== d && (_(E), g(""), A(`Switched to ${ge.find((P) => P.id === E).name}`));
  }, X = j ? I.favorites.filter((E) => qe(E.name, u)) : I.favorites, ee = j ? I.projects.filter((E) => qe(E.name, u)) : I.projects, V = X.length + ee.length, pe = (E) => {
    if (g(E), E.trim()) {
      const P = I.favorites.filter((W) => qe(W.name, E)).length + I.projects.filter((W) => qe(W.name, E)).length;
      A(P ? `${P} result${P === 1 ? "" : "s"}` : `No results for ${E.trim()}`);
    } else u && A("Showing all favorites and projects");
  }, de = R.storage.used / R.storage.total, Q = Math.round(de * 100), re = de >= js;
  return /* @__PURE__ */ s(
    "nav",
    {
      ref: r,
      id: `${f}-sidebar`,
      className: `${S.sidebar}${t ? ` ${t}` : ""}`,
      "aria-label": "Workspace",
      "data-rail": l || void 0,
      children: [
        /* @__PURE__ */ s("div", { className: S.header, "aria-hidden": i || void 0, children: [
          /* @__PURE__ */ e(pa, { workspace: R, rail: l, reduced: c, onSelect: K, onOpenChange: m }),
          /* @__PURE__ */ s("div", { className: S.searchRow, children: [
            /* @__PURE__ */ e("div", { className: S.searchClip, "data-rail-hidden": "", inert: l || void 0, children: /* @__PURE__ */ e(ca, { id: `${f}-search`, value: u, onChange: pe }) }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: S.toggle,
                "aria-label": l ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !l,
                "aria-controls": `${f}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: Z,
                children: /* @__PURE__ */ e(Ce, { folded: l })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: S.scroll, "aria-hidden": i || void 0, children: /* @__PURE__ */ e(we, { swapKey: d, reduced: c, className: S.stack, children: /* @__PURE__ */ e("div", { className: S.panel, "data-swap-item": "0", children: j && V === 0 ? /* @__PURE__ */ s("div", { className: S.empty, children: [
          /* @__PURE__ */ s("p", { children: [
            "Nothing matches “",
            u.trim(),
            "”"
          ] }),
          /* @__PURE__ */ s("span", { children: [
            "Search looks at favorites and projects in ",
            R.name,
            "."
          ] }),
          /* @__PURE__ */ e("button", { type: "button", className: S.secondary, onClick: () => pe(""), children: "Show all projects" })
        ] }) : /* @__PURE__ */ s(U, { children: [
          X.length > 0 && /* @__PURE__ */ s(gt, { id: `${f}-${d}-favorites`, title: "Favorites", children: [
            /* @__PURE__ */ e("p", { className: S.srOnly, id: `${f}-hint`, children: "Drag, or press Alt with the up and down arrows, to reorder." }),
            /* @__PURE__ */ e(
              ia,
              {
                items: X,
                current: I.current,
                hint: `${f}-hint`,
                query: u,
                rail: l,
                reorderable: !j,
                reduced: c,
                onOpen: (E) => D(E.id, E.name),
                onMove: (E, P) => {
                  const W = I.favorites[E];
                  O(($) => {
                    const q = [...$.favorites];
                    return q.splice(P, 0, ...q.splice(E, 1)), { ...$, favorites: q };
                  }), A(`${W.name} moved to position ${P + 1} of ${I.favorites.length}`);
                }
              },
              d
            )
          ] }),
          ee.length > 0 && /* @__PURE__ */ s(gt, { id: `${f}-${d}-projects`, title: "Projects", children: [
            /* @__PURE__ */ e("ul", { className: S.list, children: ee.map((E) => /* @__PURE__ */ e("li", { className: S.item, children: /* @__PURE__ */ e(
              Lt,
              {
                id: E.id,
                name: E.name,
                query: u,
                rail: l,
                current: I.current === E.id,
                unread: E.unread,
                lead: /* @__PURE__ */ e("span", { className: S.dot, "data-tone": E.tone }),
                onClick: () => D(E.id, E.name)
              }
            ) }, E.id)) }),
            !j && /* @__PURE__ */ e(
              la,
              {
                id: `${f}-${d}-composer`,
                tone: De[I.projects.length % De.length],
                taken: I.projects.map((E) => E.name),
                rail: l,
                reduced: c,
                onCreate: (E) => {
                  const P = { id: `new-${Date.now()}`, name: E, tone: De[I.projects.length % De.length] };
                  O((W) => ({ ...W, projects: [...W.projects, P], current: P.id })), b.current = P.id, A(`Created ${E}`), n?.({ workspace: d, id: P.id, name: E });
                }
              }
            )
          ] })
        ] }) }) }) }),
        /* @__PURE__ */ s("div", { className: S.footer, "aria-hidden": i || void 0, children: [
          /* @__PURE__ */ e("div", { className: S.storageFold, "data-rail-hidden": "", inert: l || void 0, children: /* @__PURE__ */ s("div", { className: S.storage, children: [
            /* @__PURE__ */ s("div", { className: S.storageHead, children: [
              /* @__PURE__ */ e("span", { className: S.storageLabel, "data-full": re || void 0, children: /* @__PURE__ */ e(le, { text: re ? "Storage almost full" : "Storage", reduced: c }) }),
              /* @__PURE__ */ e("span", { className: S.percent, children: /* @__PURE__ */ e($e, { value: `${Q}%`, reduced: c }) })
            ] }),
            /* @__PURE__ */ e(
              "div",
              {
                className: S.track,
                role: "meter",
                "aria-label": "Storage used",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": Q,
                "aria-valuetext": `${Q}%, ${R.storage.used} of ${R.storage.total} GB`,
                children: /* @__PURE__ */ e("span", { className: S.fill, "data-full": re || void 0, style: { transform: `scaleX(${de})` } })
              }
            ),
            /* @__PURE__ */ e("span", { className: S.storageDetail, children: /* @__PURE__ */ e(le, { text: `${R.storage.used} GB of ${R.storage.total} GB`, reduced: c }) })
          ] }) }),
          /* @__PURE__ */ e(ae, { label: w ? "Emma Collins, away" : "Emma Collins, active", enabled: l, children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: S.user,
              "aria-label": w ? "Emma Collins, away. Set status to active" : "Emma Collins, active. Set status to away",
              onClick: () => {
                C((E) => !E), A(w ? "Status set to active" : "Status set to away");
              },
              children: [
                /* @__PURE__ */ e(be, { person: "Emma Collins", size: 36, presence: w ? "away" : "online" }),
                /* @__PURE__ */ s("span", { className: S.userText, children: [
                  /* @__PURE__ */ e("span", { className: S.userName, children: "Emma Collins" }),
                  /* @__PURE__ */ e("span", { className: S.userStatus, children: /* @__PURE__ */ e(At, { text: w ? "Away" : "Active", reduced: c }) })
                ] }),
                /* @__PURE__ */ e("span", { className: S.userHint, children: /* @__PURE__ */ e(le, { text: w ? "Set active" : "Set away", reduced: c }) })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ e("p", { className: S.srOnly, role: "status", "aria-live": "polite", children: N })
      ]
    }
  );
}
function gt({ id: t, title: n, children: o }) {
  return /* @__PURE__ */ s("section", { className: S.section, "aria-labelledby": t, children: [
    /* @__PURE__ */ s("h2", { className: S.sectionTitle, id: t, children: [
      /* @__PURE__ */ e("span", { className: S.sectionText, children: n }),
      /* @__PURE__ */ e("span", { className: S.divider, "aria-hidden": "true" })
    ] }),
    o
  ] });
}
function ra({ text: t, query: n }) {
  const o = n.trim(), a = o ? t.toLowerCase().indexOf(o.toLowerCase()) : -1;
  return a < 0 ? /* @__PURE__ */ e(U, { children: t }) : /* @__PURE__ */ s(U, { children: [
    t.slice(0, a),
    /* @__PURE__ */ e("mark", { className: S.match, children: t.slice(a, a + o.length) }),
    t.slice(a + o.length)
  ] });
}
function Lt({ id: t, name: n, query: o, rail: a, current: c, unread: f, lead: d, describedBy: _, onClick: p, onKeyDown: h }) {
  return /* @__PURE__ */ e(ae, { label: n, enabled: a, children: /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: S.row,
      "data-row-id": t,
      "aria-current": c ? "page" : void 0,
      "aria-describedby": _,
      onClick: p,
      onKeyDown: h,
      children: [
        c && /* @__PURE__ */ e("span", { className: S.highlight, "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: S.lead, children: d }),
        /* @__PURE__ */ e("span", { className: S.name, "data-unread": f || void 0, children: /* @__PURE__ */ e(ra, { text: n, query: o }) }),
        /* @__PURE__ */ e("span", { className: S.trail, children: f && /* @__PURE__ */ e("span", { className: S.unread, children: /* @__PURE__ */ e("span", { className: S.srOnly, children: ", new activity" }) }) }),
        /* @__PURE__ */ e("span", { className: S.railDot, "aria-hidden": "true", "data-on": f || void 0 })
      ]
    }
  ) });
}
function ia({ items: t, current: n, hint: o, query: a, rail: c, reorderable: f, reduced: d, onOpen: _, onMove: p }) {
  const h = T(null), l = T(/* @__PURE__ */ new Map()), v = T(null), u = T(null), [g, w] = L(null);
  H(() => {
    const m = h.current;
    if (!m) return;
    for (const b of m.querySelectorAll(":scope > li")) {
      const R = b.dataset.id, I = l.current.get(R), j = b.offsetTop;
      l.current.set(R, j), !(I === void 0 || I === j || d || R === v.current?.id) && b.animate([{ transform: `translateY(${I - j}px)` }, { transform: "none" }], { duration: 300, easing: He });
    }
    const r = v.current;
    r?.moved && (r.el.style.transform = `translateY(${r.startY + r.pointer - r.el.offsetTop}px)`), u.current && (m.querySelector(`li[data-id="${u.current}"] button`)?.focus(), u.current = null);
  });
  const C = (m, r, b) => {
    !f || m.button !== 0 || (v.current = { id: r, origin: m.clientY, pointer: 0, startY: m.currentTarget.offsetTop, index: b, moved: !1, el: m.currentTarget }, m.currentTarget.setPointerCapture(m.pointerId));
  }, N = (m) => {
    const r = v.current;
    if (!r) return;
    const b = m.clientY - r.origin;
    if (!r.moved && Math.abs(b) < 4) return;
    r.moved || (r.moved = !0, w(r.id));
    const R = (t.length - 1) * yt;
    r.pointer = Math.max(-r.startY - 6, Math.min(R - r.startY + 6, b));
    const I = Math.max(0, Math.min(t.length - 1, Math.round((r.startY + r.pointer) / yt)));
    I !== r.index ? (p(r.index, I), r.index = I) : r.el.style.transform = `translateY(${r.startY + r.pointer - r.el.offsetTop}px)`;
  }, A = () => {
    const m = v.current;
    if (v.current = null, !m?.moved) return;
    w(null);
    const r = m.el.style.transform || "none";
    m.el.style.transform = "", d || m.el.animate([{ transform: r }, { transform: "none" }], { duration: 280, easing: He }), window.addEventListener("click", (b) => b.stopPropagation(), { capture: !0, once: !0 });
  }, i = (m, r, b) => {
    if (!f || !m.altKey || m.key !== "ArrowUp" && m.key !== "ArrowDown") return;
    m.preventDefault();
    const R = r + (m.key === "ArrowUp" ? -1 : 1);
    R < 0 || R >= t.length || (u.current = b, p(r, R));
  };
  return /* @__PURE__ */ e("ul", { ref: h, className: S.list, style: { overflowAnchor: "none" }, children: t.map((m, r) => /* @__PURE__ */ e(
    "li",
    {
      "data-id": m.id,
      className: S.item,
      "data-dragging": g === m.id || void 0,
      onPointerDown: (b) => C(b, m.id, r),
      onPointerMove: N,
      onPointerUp: A,
      onPointerCancel: A,
      children: /* @__PURE__ */ e(
        Lt,
        {
          name: m.name,
          query: a,
          rail: c,
          current: n === m.id,
          describedBy: f ? o : void 0,
          lead: /* @__PURE__ */ e(B, { name: m.icon }),
          onClick: () => _(m),
          onKeyDown: (b) => i(b, r, m.id)
        }
      )
    },
    m.id
  )) });
}
function ca({ id: t, value: n, onChange: o }) {
  const a = T(null);
  return /* @__PURE__ */ s("div", { className: S.field, children: [
    /* @__PURE__ */ e("label", { className: S.srOnly, htmlFor: t, children: "Search favorites and projects" }),
    /* @__PURE__ */ s("div", { className: S.fieldShell, children: [
      /* @__PURE__ */ e(B, { name: "search", strokeWidth: 2 }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: a,
          id: t,
          className: S.input,
          type: "search",
          placeholder: "Search",
          autoComplete: "off",
          value: n,
          onChange: (c) => o(c.target.value),
          onKeyDown: (c) => {
            c.key === "Escape" && n && (c.preventDefault(), o(""));
          }
        }
      ),
      /* @__PURE__ */ e("span", { className: S.clearSlot, children: n && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: S.clear,
          "aria-label": "Clear search",
          onClick: () => {
            o(""), a.current?.focus();
          },
          children: /* @__PURE__ */ e(B, { name: "x", strokeWidth: 2 })
        }
      ) })
    ] })
  ] });
}
function la({ id: t, tone: n, taken: o, rail: a, reduced: c, onCreate: f }) {
  const [d, _] = L(!1), [p, h] = L(""), [l, v] = L(""), u = T(null), g = T(null), w = T(!1);
  H(() => {
    d ? u.current?.focus() : w.current && g.current?.focus(), w.current = !1;
  }, [d]);
  const C = (A) => {
    w.current = A, _(!1), h(""), v("");
  }, N = (A) => {
    A?.preventDefault();
    const i = p.trim();
    if (!i) return C(!0);
    if (o.some((m) => m.toLowerCase() === i.toLowerCase())) {
      v(`There is already a project named ${i}`);
      return;
    }
    C(!1), f(i);
  };
  return /* @__PURE__ */ e("div", { className: S.composerWrap, children: /* @__PURE__ */ s("form", { className: S.composer, "data-state": d ? "open" : "idle", onSubmit: N, children: [
    /* @__PURE__ */ e("span", { className: S.lead, "aria-hidden": "true", children: d ? /* @__PURE__ */ e("span", { className: S.dot, "data-tone": n, "data-hollow": "" }) : /* @__PURE__ */ e("span", { className: S.plus, children: /* @__PURE__ */ e(B, { name: "plus", size: 15 }) }) }),
    /* @__PURE__ */ e("span", { className: S.composerField, children: d ? /* @__PURE__ */ e(
      "input",
      {
        ref: u,
        className: S.composerInput,
        maxLength: 32,
        placeholder: "Project name",
        "aria-label": "Project name",
        "aria-describedby": `${t}-help`,
        "aria-invalid": l ? !0 : void 0,
        autoComplete: "off",
        enterKeyHint: "done",
        value: p,
        onChange: (A) => {
          h(A.target.value), v("");
        },
        onKeyDown: (A) => {
          A.key === "Escape" && (A.preventDefault(), C(!0));
        },
        onBlur: () => {
          p.trim() && !l ? N() : p.trim() || C(!1);
        }
      }
    ) : /* @__PURE__ */ e("span", { className: S.composerLabel, "aria-hidden": "true", children: "New project" }) }),
    /* @__PURE__ */ e("span", { className: S.composerNote, "aria-hidden": "true", children: l ? "Name taken" : "" }),
    !d && /* @__PURE__ */ e(ae, { label: "New project", enabled: a, children: /* @__PURE__ */ e(
      "button",
      {
        ref: g,
        type: "button",
        className: S.composerTrigger,
        onClick: () => {
          c || u.current?.focus(), _(!0);
        },
        children: "New project"
      }
    ) }),
    /* @__PURE__ */ e("span", { className: S.srOnly, id: `${t}-help`, children: "Press Enter to create the project or Escape to cancel." }),
    /* @__PURE__ */ e("span", { className: S.srOnly, id: `${t}-error`, role: "alert", children: l })
  ] }) });
}
function _t({ workspace: t, small: n }) {
  const { logo: o } = t;
  return /* @__PURE__ */ e("span", { className: `${S.mark}${n ? ` ${S.markSmall}` : ""}`, "aria-hidden": "true", children: o.kind === "photo" ? /* @__PURE__ */ e("span", { className: S.markFace, "data-photo": "", children: /* @__PURE__ */ e("img", { src: $t["Emma Collins"], alt: "", draggable: !1 }) }) : /* @__PURE__ */ e("span", { className: S.markFace, "data-logo": "", style: { background: o.color }, children: o.kind === "wind" ? /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: [
    /* @__PURE__ */ e("path", { d: "M4 9h9.5a2.75 2.75 0 1 0-2.6-3.6" }),
    /* @__PURE__ */ e("path", { d: "M4 12.5h13a2.75 2.75 0 1 1-2.6 3.6" }),
    /* @__PURE__ */ e("path", { d: "M4 16h5" })
  ] }) : /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ e("path", { d: "M19.5 4.5C10.5 4.5 5 9 5 15.2c0 1.3.25 2.5.7 3.6 1.3-5 4.8-8.3 9.3-10.3-3.8 2.4-6.6 5.8-7.9 11 1.1.3 2.2.5 3.4.5 5.4 0 9-4.6 9-15.5z" }) }) }) });
}
function pa({ workspace: t, rail: n, reduced: o, onSelect: a, onOpenChange: c }) {
  const f = fe(), d = T(null), _ = T(null), p = T(null), [h, l] = L(!1), [v, u] = L(-1), [g, w] = L(), C = T("pointer"), N = () => [..._.current?.querySelectorAll('[role="menuitemradio"]') ?? []];
  J(() => c(h), [h, c]), H(() => {
    const r = _.current, b = d.current;
    if (!h || !r || !b) return;
    w(getComputedStyle(b).colorScheme);
    const R = b.getBoundingClientRect();
    r.style.left = `${Math.round(R.left)}px`, r.style.top = `${Math.round(R.bottom + 6)}px`, C.current === "keyboard" && u(0), r.focus(), o || (r.animate(
      [
        { opacity: 0, transform: "translateY(-6px) scale(0.94)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 440, easing: He }
    ), N().forEach(
      (I, j) => I.animate(
        [
          { opacity: 0, transform: "translateY(-3px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 200, delay: 20 + j * 30, easing: He, fill: "backwards" }
      )
    ));
  }, [h, o]), H(() => {
    const r = p.current, b = N()[v];
    if (!r) return;
    if (!b) {
      r.style.opacity = "0";
      return;
    }
    const R = r.style.opacity !== "1";
    r.style.transition = R || o ? "none" : "", r.style.transform = `translateY(${b.offsetTop - 4}px)`, r.style.opacity = "1", b.focus();
  }, [v, h, o]), J(() => {
    if (!h) return;
    const r = (b) => {
      !_.current?.contains(b.target) && !d.current?.contains(b.target) && l(!1);
    };
    return document.addEventListener("pointerdown", r), () => document.removeEventListener("pointerdown", r);
  }, [h]);
  const A = (r = !0) => {
    l(!1), u(-1), r && d.current?.focus();
  }, i = (r) => {
    A(), a(r);
  }, m = (r) => {
    const b = ge.length;
    if (r.key === "ArrowDown") u((R) => (R + 1) % b);
    else if (r.key === "ArrowUp") u((R) => R <= 0 ? b - 1 : R - 1);
    else if (r.key === "Home") u(0);
    else if (r.key === "End") u(b - 1);
    else if (r.key === "Escape") A();
    else if (r.key === "Tab") A(!1);
    else if ((r.key === "Enter" || r.key === " ") && v >= 0) i(ge[v].id);
    else return;
    r.key !== "Tab" && r.preventDefault();
  };
  return /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e(ae, { label: t.name, enabled: n && !h, children: /* @__PURE__ */ s(
      "button",
      {
        ref: d,
        type: "button",
        className: S.switcher,
        "aria-haspopup": "menu",
        "aria-expanded": h,
        "aria-controls": h ? `${f}-menu` : void 0,
        "aria-label": `${t.name}, ${t.plan} plan. Switch workspace`,
        "data-state": h ? "open" : "closed",
        onPointerDown: (r) => {
          r.button === 0 && (r.preventDefault(), C.current = "pointer", l((b) => !b));
        },
        onKeyDown: (r) => {
          (r.key === "Enter" || r.key === " " || r.key === "ArrowDown") && (r.preventDefault(), C.current = "keyboard", l(!0));
        },
        children: [
          /* @__PURE__ */ e(we, { swapKey: t.id, reduced: o, className: S.markSwap, children: /* @__PURE__ */ e("span", { "data-swap-item": "0", children: /* @__PURE__ */ e(_t, { workspace: t }) }) }),
          /* @__PURE__ */ s("span", { className: S.switcherText, children: [
            /* @__PURE__ */ e("span", { className: S.workspaceName, children: /* @__PURE__ */ e(At, { text: t.name, reduced: o }) }),
            /* @__PURE__ */ e("span", { className: S.workspaceMeta, children: /* @__PURE__ */ e(le, { text: `${t.plan} · ${t.members}`, reduced: o }) })
          ] }),
          /* @__PURE__ */ e(B, { name: "chevrons-up-down", className: S.chevron })
        ]
      }
    ) }),
    h && Ee(
      /* @__PURE__ */ s(
        "div",
        {
          ref: _,
          id: `${f}-menu`,
          className: S.menu,
          role: "menu",
          "aria-orientation": "vertical",
          "aria-label": "Switch workspace",
          tabIndex: -1,
          style: { colorScheme: g },
          onKeyDown: m,
          children: [
            /* @__PURE__ */ e("span", { ref: p, className: S.menuHighlight, "aria-hidden": "true" }),
            /* @__PURE__ */ e("div", { className: S.menuLabel, children: "Switch workspace" }),
            /* @__PURE__ */ e("div", { role: "group", children: ge.map((r, b) => /* @__PURE__ */ s(
              "div",
              {
                role: "menuitemradio",
                "aria-checked": r.id === t.id,
                tabIndex: -1,
                className: S.menuItem,
                onPointerMove: () => v !== b && u(b),
                onPointerLeave: () => u(-1),
                onClick: () => i(r.id),
                children: [
                  /* @__PURE__ */ e(_t, { workspace: r, small: !0 }),
                  /* @__PURE__ */ s("span", { className: S.menuText, children: [
                    /* @__PURE__ */ e("span", { children: r.name }),
                    /* @__PURE__ */ s("small", { children: [
                      r.plan,
                      " plan · ",
                      r.members
                    ] })
                  ] }),
                  r.id === t.id && /* @__PURE__ */ e("span", { className: S.menuCheck, children: /* @__PURE__ */ e(B, { name: "check" }) })
                ]
              },
              r.id
            )) })
          ]
        }
      ),
      document.body
    )
  ] });
}
const _e = [
  { id: "design", name: "Design review" },
  { id: "launch", name: "Launch" },
  { id: "research", name: "Research" },
  { id: "hiring", name: "Hiring" }
], Gt = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: "unread" },
  { id: "starred", name: "Starred", icon: "star", count: "all" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3", count: "all" },
  { id: "sent", name: "Sent", icon: "send", count: null },
  { id: "drafts", name: "Drafts", icon: "file-text", count: "all" },
  { id: "archive", name: "Archive", icon: "archive", count: null }
], Ut = [
  { id: "all", name: "All mail", icon: "mail", count: null },
  { id: "spam", name: "Spam", icon: "shield-alert", count: "unread" },
  { id: "trash", name: "Trash", icon: "trash", count: null }
], Ye = {
  trash: ["Trash is empty", "Deleted messages are kept here for 30 days."]
}, da = [
  { id: "m1", from: "Emma Collins", folder: "inbox", label: "design", time: "9:42 AM", subject: "Onboarding prototype, round two", preview: "I tightened the handoff between steps two and three and left notes on the empty states.", unread: !0 },
  { id: "m2", from: "Ava Mitchell", folder: "inbox", label: "launch", time: "9:10 AM", subject: "Launch checklist: four items left", preview: "Pricing copy and the status page are the last blockers before Tuesday.", unread: !0, starred: !0 },
  { id: "m3", from: "Marcus Johnson", folder: "inbox", label: "design", time: "8:18 AM", subject: "Menu and table states for Thursday", preview: "Two interaction questions before the review, plus what already feels right.", unread: !0 },
  { id: "m4", from: "Jasmine Brooks", folder: "inbox", label: "launch", time: "Yesterday", subject: "Preview build 412 is live", preview: "Keyboard fixes and the reduced motion pass are in. The link is in the thread." },
  { id: "m5", from: "Emma Collins", folder: "inbox", label: "research", time: "Yesterday", subject: "Interview notes from the Lisbon sessions", preview: "Six sessions, three strong patterns. The export flow came up in every one." },
  { id: "m6", from: "Marcus Johnson", folder: "inbox", label: "hiring", time: "Sun", subject: "Portfolio review for the senior role", preview: "Two candidates stood out. Could you take the second review on Friday?", unread: !0 },
  { id: "m7", from: "Ava Mitchell", folder: "inbox", label: "launch", time: "Sat", subject: "Status page copy, final pass", preview: "I shortened the incident states and matched the tone of the docs." },
  { id: "m8", from: "Jasmine Brooks", folder: "snoozed", label: "research", time: "Until Thu", subject: "Quarterly research readout", preview: "Back on Thursday, once the survey numbers are in." },
  { id: "m9", from: "Emma Collins", folder: "snoozed", time: "Until Fri", subject: "Icon set licensing", preview: "The vendor replied. We can pick this up when legal has the terms." },
  { id: "m10", from: "Marcus Johnson", folder: "sent", label: "design", time: "8:31 AM", subject: "Re: Menu and table states", preview: "Thursday at two works. I will bring the focus order notes." },
  { id: "m11", from: "Ava Mitchell", folder: "sent", label: "launch", time: "Yesterday", subject: "Pricing page review", preview: "Left comments on the plan table and the order of the questions." },
  { id: "m12", from: "Jasmine Brooks", folder: "archive", label: "design", time: "Sep 15", subject: "Radius scale merged", preview: "The new radius tokens are live on main. Nothing to migrate.", starred: !0 },
  { id: "m13", from: "Ava Mitchell", folder: "archive", time: "Sep 14", subject: "Offsite agenda", preview: "The room is booked for the 30th. The draft agenda is attached." },
  { id: "m14", from: "Jasmine Brooks", folder: "drafts", time: "Yesterday", subject: "Re: Preview build 412", preview: "Two small things on the settings page before we share it wider." },
  { id: "m15", from: "Design Awards Guild", folder: "spam", time: "Sun", subject: "Your studio has been shortlisted", preview: "Confirm your entry fee today to secure a jury review.", unread: !0 }
];
function bt(t, n) {
  const o = n.folder !== "drafts" && n.folder !== "spam" && n.folder !== "trash";
  return t === "starred" ? o && !!n.starred : t === "all" ? o : _e.some((a) => a.id === t) ? o && n.label === t : n.folder === t;
}
const Ve = (t) => Gt.find((n) => n.id === t)?.name ?? Ut.find((n) => n.id === t)?.name ?? _e.find((n) => n.id === t).name, ua = "_root_1hpsi_1", fa = "_menu_1hpsi_37", ha = "_ghost_1hpsi_37", ma = "_srOnly_1hpsi_72", ya = "_shell_1hpsi_89", ga = "_sidebar_1hpsi_101", _a = "_composeText_1hpsi_126", ba = "_navLabel_1hpsi_127", va = "_navTrail_1hpsi_128", wa = "_sectionTitle_1hpsi_129", ka = "_chevron_1hpsi_130", xa = "_accountText_1hpsi_131", Na = "_composeSlot_1hpsi_145", Sa = "_compose_1hpsi_126", $a = "_composeInner_1hpsi_168", Ta = "_nav_1hpsi_127", Ca = "_navList_1hpsi_188", Ma = "_navItem_1hpsi_194", Oa = "_navActive_1hpsi_233", Ea = "_navIcon_1hpsi_241", Aa = "_navCount_1hpsi_263", La = "_navDot_1hpsi_274", Ga = "_navDotFace_1hpsi_289", Ua = "_swatch_1hpsi_302", Da = "_section_1hpsi_129", qa = "_sectionRule_1hpsi_332", Ra = "_sectionToggle_1hpsi_341", Pa = "_sectionIcon_1hpsi_363", Ia = "_sectionBody_1hpsi_389", Ba = "_account_1hpsi_131", Ha = "_pane_1hpsi_425", ja = "_paneHeader_1hpsi_433", Fa = "_paneTitle_1hpsi_443", za = "_paneToggle_1hpsi_450", Ka = "_title_1hpsi_473", Wa = "_titleText_1hpsi_483", Ya = "_summary_1hpsi_488", Va = "_num_1hpsi_495", Ja = "_unreadClause_1hpsi_499", Xa = "_viewport_1hpsi_505", Qa = "_list_1hpsi_512", Za = "_row_1hpsi_516", er = "_rowMain_1hpsi_534", tr = "_dot_1hpsi_549", or = "_initials_1hpsi_560", sr = "_rowText_1hpsi_573", nr = "_rowTop_1hpsi_579", ar = "_sender_1hpsi_588", rr = "_subject_1hpsi_594", ir = "_rowLabels_1hpsi_598", cr = "_meta_1hpsi_610", lr = "_starMark_1hpsi_625", pr = "_line_1hpsi_634", dr = "_preview_1hpsi_642", ur = "_actions_1hpsi_647", fr = "_action_1hpsi_647", hr = "_empty_1hpsi_695", mr = "_statusBar_1hpsi_712", yr = "_statusText_1hpsi_723", gr = "_undo_1hpsi_738", _r = "_composer_1hpsi_757", br = "_composerForm_1hpsi_771", vr = "_composerHeader_1hpsi_776", wr = "_field_1hpsi_792", kr = "_body_1hpsi_813", xr = "_composerFooter_1hpsi_841", Nr = "_primary_1hpsi_849", Sr = "_ghostButton_1hpsi_850", $r = "_menuLabel_1hpsi_905", Tr = "_menuItem_1hpsi_911", Cr = "_menuSeparator_1hpsi_938", k = {
  root: ua,
  menu: fa,
  ghost: ha,
  srOnly: ma,
  shell: ya,
  sidebar: ga,
  composeText: _a,
  navLabel: ba,
  navTrail: va,
  sectionTitle: wa,
  chevron: ka,
  accountText: xa,
  composeSlot: Na,
  compose: Sa,
  composeInner: $a,
  nav: Ta,
  navList: Ca,
  navItem: Ma,
  navActive: Oa,
  navIcon: Ea,
  navCount: Aa,
  navDot: La,
  navDotFace: Ga,
  swatch: Ua,
  section: Da,
  sectionRule: qa,
  sectionToggle: Ra,
  sectionIcon: Pa,
  sectionBody: Ia,
  account: Ba,
  pane: Ha,
  paneHeader: ja,
  paneTitle: Fa,
  paneToggle: za,
  title: Ka,
  titleText: Wa,
  summary: Ya,
  num: Va,
  unreadClause: Ja,
  viewport: Xa,
  list: Qa,
  row: Za,
  rowMain: er,
  dot: tr,
  initials: or,
  rowText: sr,
  rowTop: nr,
  sender: ar,
  subject: rr,
  rowLabels: ir,
  meta: cr,
  starMark: lr,
  line: pr,
  preview: dr,
  actions: ur,
  action: fr,
  empty: hr,
  statusBar: mr,
  statusText: yr,
  undo: gr,
  composer: _r,
  composerForm: br,
  composerHeader: vr,
  field: wr,
  body: kr,
  composerFooter: xr,
  primary: Nr,
  ghostButton: Sr,
  menuLabel: $r,
  menuItem: Tr,
  menuSeparator: Cr
}, Me = "cubic-bezier(0.22, 1, 0.36, 1)", vt = "Drag a message onto a folder, or use Move to", wt = 720, ce = (t) => `“${t.subject}”`, Re = ["archive", "spam", "trash"], Mr = (t, n) => `${t} ${n}${t === 1 ? "" : "s"}`;
function _c({
  defaultCollapsed: t = !1,
  onCollapsedChange: n
}) {
  const o = je(), a = fe(), [c, f] = L(da), [d, _] = L("inbox"), [p, h] = L(t), [l, v] = L(!1), [u, g] = L(!0), [w, C] = L(!1), [N, A] = L(vt), [i, m] = L(null), [r, b] = L(!1), [R, I] = L(!1), [j, Y] = L(null), [Z, O] = L(null), D = T(null), K = T(null), X = T(null), ee = T(!1), V = p || l;
  H(() => {
    X.current && D.current?.querySelector(
      `[data-message="${X.current}"]`
    )?.focus(), ee.current && D.current?.querySelector("[data-compose]")?.focus(), X.current = null, ee.current = !1;
  });
  const pe = T(null);
  if (!pe.current) {
    const y = new Ae(t ? 0 : 1, 5e-4), G = new Le((z) => (y.step(z), K.current?.style.setProperty(
      "--open",
      String(Math.round(y.x * 1e4) / 1e4)
    ), !y.resting));
    pe.current = { spring: y, ticker: G };
  }
  H(() => {
    const { spring: y, ticker: G } = pe.current;
    if (y.target = V ? 0 : 1, o || !D.current?.dataset.ready) {
      G.stop(), y.snap(), K.current?.style.setProperty("--open", String(y.x));
      return;
    }
    G.kick();
  }, [V, o]), H(() => () => pe.current?.ticker.stop(), []), H(() => {
    const y = D.current;
    if (!y) return;
    v(y.offsetWidth < wt);
    const G = new ResizeObserver(() => v(y.offsetWidth < wt));
    return G.observe(y), requestAnimationFrame(() => y.dataset.ready = "1"), () => G.disconnect();
  }, []);
  const de = Te(() => {
    if (l) return;
    const y = !p;
    h(y), A(y ? "Sidebar collapsed" : "Sidebar expanded"), n?.(y);
  }, [p, l, n]);
  J(() => {
    const y = (G) => {
      G.key !== "[" || G.metaKey || G.ctrlKey || G.altKey || G.defaultPrevented || Fe(G.target) || (G.preventDefault(), de());
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [de]);
  const Q = (y, G) => {
    A(y), m(G ?? null);
  }, re = (y, G) => f((z) => z.map((ne) => ne.id === y ? G(ne) : ne)), E = (y) => {
    re(y.id, (G) => ({ ...G, starred: !G.starred })), Q(
      y.starred ? `Removed the star from ${ce(y)}` : `Starred ${ce(y)}`
    );
  }, P = (y, G) => {
    y.folder !== G && (re(y.id, (z) => ({ ...z, folder: G })), O((z) => ({ view: G, n: (z?.n ?? 0) + 1 })), Q(
      G === "archive" ? `Archived ${ce(y)}` : `Moved ${ce(y)} to ${Ve(G)}`,
      [y]
    ));
  }, W = (y, G) => {
    re(y.id, (z) => ({ ...z, label: G })), O((z) => ({ view: G, n: (z?.n ?? 0) + 1 })), Q(`Labeled ${ce(y)} ${Ve(G)}`);
  }, $ = (y) => P(y, Re.includes(y.folder) ? "inbox" : "archive"), q = (y, G) => {
    G === "starred" ? y.starred || E(y) : _e.some((z) => z.id === G) ? W(y, G) : G !== "all" && P(y, G);
  }, F = (y) => {
    y.unread && (re(y.id, (G) => ({ ...G, unread: !1 })), Q(`Marked ${ce(y)} as read`, [y]));
  }, se = () => {
    if (!i) return;
    const y = new Map(i.map((G) => [G.id, G]));
    f((G) => G.map((z) => y.get(z.id) ?? z)), Q(`Restored ${i.map(ce).join(", ")}`), X.current = i[0].id;
  }, ve = (y) => {
    _(y), Q(vt);
  }, te = c.filter((y) => bt(d, y)), me = te.filter((y) => y.unread).length, Ge = (y, G) => {
    if (!G) return null;
    const z = c.filter((ne) => bt(y, ne));
    return G === "unread" ? z.filter((ne) => ne.unread).length : z.length;
  }, Rt = (y, G) => {
    if (y.pointerType !== "mouse" || y.button !== 0) return;
    const z = y.clientX, ne = y.clientY;
    let ie = !1, ye = null;
    const he = (oe, Ke) => document.elementFromPoint(oe, Ke)?.closest("[data-drop]")?.dataset.drop ?? null, ot = (oe) => {
      !ie && Math.hypot(oe.clientX - z, oe.clientY - ne) < 6 || (ie = !0, ye = he(oe.clientX, oe.clientY), Y({ id: G.id, x: oe.clientX, y: oe.clientY, over: ye }));
    }, st = (oe) => {
      window.removeEventListener("pointermove", ot), window.removeEventListener("pointerup", nt), window.removeEventListener("keydown", at, !0), ie && (Y(null), window.addEventListener("click", (Ke) => Ke.stopPropagation(), {
        capture: !0,
        once: !0
      }), oe && ye ? q(G, ye) : oe || Q("Drag cancelled"));
    }, nt = () => st(!0), at = (oe) => {
      oe.key !== "Escape" || !ie || (oe.preventDefault(), oe.stopPropagation(), st(!1));
    };
    window.addEventListener("pointermove", ot), window.addEventListener("pointerup", nt), window.addEventListener("keydown", at, !0);
  }, ze = (y, G, z, ne) => {
    const ie = Ge(y, ne), ye = _e.some((he) => he.id === z) ? null : z;
    return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(ae, { label: G, enabled: V, children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: k.navItem,
        "aria-current": d === y ? "page" : void 0,
        "data-drop": y,
        "data-over": j?.over === y || void 0,
        onClick: () => ve(y),
        children: [
          d === y && /* @__PURE__ */ e("span", { className: k.navActive }),
          /* @__PURE__ */ e(
            "span",
            {
              className: k.navIcon,
              "aria-hidden": "true",
              ref: (he) => {
                he && Z?.view === y && !o && !he.dataset.pulsed && (he.dataset.pulsed = "1", he.animate(
                  [
                    { transform: "scale(1)" },
                    { transform: "scale(1.35)" },
                    { transform: "scale(1)" }
                  ],
                  { duration: 420, easing: Me }
                ));
              },
              children: ye ? /* @__PURE__ */ e(B, { name: ye }) : /* @__PURE__ */ e("i", { className: k.swatch, "data-tone": z })
            },
            Z?.view === y ? Z.n : 0
          ),
          /* @__PURE__ */ e("span", { className: k.navLabel, children: G }),
          /* @__PURE__ */ e("span", { className: k.navTrail, children: ie ? /* @__PURE__ */ e(
            "span",
            {
              className: k.navCount,
              "data-strong": y === "inbox" && ie > 0 || void 0,
              "aria-hidden": "true",
              children: /* @__PURE__ */ e($e, { value: String(ie), reduced: o })
            }
          ) : null }),
          ne === "unread" && y === "inbox" && /* @__PURE__ */ e(
            "span",
            {
              className: k.navDot,
              "aria-hidden": "true",
              "data-on": (ie ?? 0) > 0 || void 0,
              children: /* @__PURE__ */ e("span", { className: k.navDotFace })
            }
          ),
          ie ? /* @__PURE__ */ s("span", { className: k.srOnly, children: [
            ", ",
            ne === "unread" ? `${ie} unread` : Mr(ie, "message")
          ] }) : null
        ]
      }
    ) }) }, y);
  }, tt = j && c.find((y) => y.id === j.id);
  return /* @__PURE__ */ s("div", { ref: D, className: k.root, "data-dragging": j ? "" : void 0, children: [
    /* @__PURE__ */ s("section", { className: k.shell, "aria-label": "Mail", children: [
      /* @__PURE__ */ s(
        "div",
        {
          ref: K,
          className: k.sidebar,
          id: `${a}-sidebar`,
          "data-rail": V || void 0,
          "aria-hidden": R || void 0,
          children: [
            /* @__PURE__ */ e("div", { className: k.composeSlot, children: /* @__PURE__ */ e(ae, { label: "Compose", enabled: V && !r, children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: k.compose,
                "aria-haspopup": "dialog",
                "data-compose": "",
                style: { visibility: r ? "hidden" : void 0 },
                onClick: () => b(!0),
                children: /* @__PURE__ */ s("span", { className: k.composeInner, children: [
                  /* @__PURE__ */ e(B, { name: "square-pen" }),
                  /* @__PURE__ */ e("span", { className: k.composeText, children: "Compose" })
                ] })
              }
            ) }) }),
            /* @__PURE__ */ s("nav", { className: k.nav, "aria-label": "Mailboxes", children: [
              /* @__PURE__ */ e("ul", { className: k.navList, children: Gt.map((y) => ze(y.id, y.name, y.icon, y.count)) }),
              /* @__PURE__ */ e(
                kt,
                {
                  id: `${a}-labels`,
                  title: "Labels",
                  icon: "tag",
                  open: u,
                  rail: V,
                  reduced: o,
                  onToggle: () => g((y) => !y),
                  children: /* @__PURE__ */ e("ul", { className: k.navList, children: _e.map((y) => ze(y.id, y.name, y.id, "all")) })
                }
              ),
              /* @__PURE__ */ e(
                kt,
                {
                  id: `${a}-more`,
                  title: "More",
                  icon: "ellipsis",
                  open: w,
                  rail: V,
                  reduced: o,
                  onToggle: () => C((y) => !y),
                  children: /* @__PURE__ */ e("ul", { className: k.navList, children: Ut.map((y) => ze(y.id, y.name, y.icon, y.count)) })
                }
              )
            ] }),
            /* @__PURE__ */ s("div", { className: k.account, children: [
              /* @__PURE__ */ e(be, { person: "Sofia Ramirez", presence: "online" }),
              /* @__PURE__ */ s("span", { className: k.accountText, children: [
                /* @__PURE__ */ e("span", { children: "Sofia Ramirez" }),
                /* @__PURE__ */ e("span", { children: "sofia@fieldnote.studio" })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ s("div", { className: k.pane, children: [
        /* @__PURE__ */ s("header", { className: k.paneHeader, "aria-hidden": R || void 0, children: [
          /* @__PURE__ */ s("div", { className: k.paneTitle, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: k.paneToggle,
                "aria-label": V ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !V,
                "aria-controls": `${a}-sidebar`,
                "aria-keyshortcuts": "[",
                disabled: l || void 0,
                onClick: de,
                children: /* @__PURE__ */ e(Ce, { folded: V })
              }
            ),
            /* @__PURE__ */ e("h2", { className: k.title, id: `${a}-title`, tabIndex: -1, children: /* @__PURE__ */ e(
              le,
              {
                text: Ve(d),
                reduced: o,
                className: k.titleText
              }
            ) })
          ] }),
          /* @__PURE__ */ s("p", { className: k.summary, children: [
            /* @__PURE__ */ e("span", { className: k.num, children: /* @__PURE__ */ e(
              $e,
              {
                value: String(te.length),
                reduced: o
              }
            ) }),
            " ",
            te.length === 1 ? "message" : "messages",
            me > 0 && /* @__PURE__ */ e("span", { className: k.unreadClause, children: /* @__PURE__ */ s("span", { children: [
              ",",
              " ",
              /* @__PURE__ */ e("span", { className: k.num, children: /* @__PURE__ */ e(
                $e,
                {
                  value: String(me),
                  reduced: o
                }
              ) }),
              " ",
              "unread"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: k.viewport, "aria-hidden": R || void 0, children: /* @__PURE__ */ e(we, { swapKey: d, reduced: o, children: /* @__PURE__ */ e("div", { className: k.page, "data-swap-item": "0", children: te.length === 0 && Ye[d] ? /* @__PURE__ */ s("div", { className: k.empty, children: [
          /* @__PURE__ */ e("p", { children: Ye[d][0] }),
          /* @__PURE__ */ e("span", { children: Ye[d][1] })
        ] }) : /* @__PURE__ */ e(
          Or,
          {
            messages: te,
            labelledBy: `${a}-title`,
            draggingId: j?.id,
            reduced: o,
            onRead: F,
            onStar: E,
            onQuick: $,
            onMove: P,
            onLabel: W,
            onDragStart: Rt,
            onMenuChange: I
          }
        ) }) }) }),
        /* @__PURE__ */ s("div", { className: k.statusBar, children: [
          /* @__PURE__ */ e("p", { className: k.statusText, "aria-hidden": "true", children: /* @__PURE__ */ e(le, { text: N, reduced: o }) }),
          /* @__PURE__ */ e("p", { className: k.srOnly, role: "status", "aria-live": "polite", children: N }),
          i && /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: k.undo,
              "aria-hidden": R || void 0,
              onClick: se,
              children: [
                /* @__PURE__ */ e(B, { name: "undo-2" }),
                "Undo"
              ]
            }
          )
        ] })
      ] }),
      r && /* @__PURE__ */ e(
        Lr,
        {
          reduced: o,
          onClose: (y) => {
            b(!1), ee.current = !0, y.kind === "sent" && Q(
              `Sent ${y.subject ? `“${y.subject}”` : "your message"}`
            ), y.kind === "draft" && (f((G) => [
              ...G,
              {
                id: `d${Date.now()}`,
                from: "Sofia Ramirez",
                folder: "drafts",
                time: "Now",
                subject: y.subject || "(No subject)",
                preview: y.body || ""
              }
            ]), Q("Draft saved")), y.kind === "discarded" && Q("Draft discarded");
          }
        }
      )
    ] }),
    j && tt && Ee(
      /* @__PURE__ */ s(
        "div",
        {
          className: k.ghost,
          style: {
            transform: `translate(${j.x + 12}px, ${j.y + 10}px)`,
            colorScheme: D.current ? getComputedStyle(D.current).colorScheme : void 0
          },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e(B, { name: "mail" }),
            /* @__PURE__ */ e("span", { children: tt.subject })
          ]
        }
      ),
      document.body
    )
  ] });
}
function kt({
  id: t,
  title: n,
  icon: o,
  open: a,
  rail: c,
  reduced: f,
  onToggle: d,
  children: _
}) {
  const p = T(null), [h, l] = L(a);
  return a && !h && l(!0), Ze(
    p,
    a,
    f,
    420,
    (v) => !v && l(!1)
  ), /* @__PURE__ */ s("div", { className: k.section, children: [
    /* @__PURE__ */ e("span", { className: k.sectionRule, "aria-hidden": "true" }),
    /* @__PURE__ */ e(ae, { label: n, enabled: c, children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: k.sectionToggle,
        "aria-expanded": a,
        "aria-controls": t,
        onClick: d,
        children: [
          /* @__PURE__ */ e(B, { name: o, className: k.sectionIcon }),
          /* @__PURE__ */ e("span", { className: k.sectionTitle, children: n }),
          /* @__PURE__ */ e(B, { name: "chevron-right", size: 14, className: k.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e("div", { ref: p, className: k.sectionBody, id: t, children: h && _ })
  ] });
}
function Or({
  messages: t,
  labelledBy: n,
  draggingId: o,
  reduced: a,
  onRead: c,
  onStar: f,
  onQuick: d,
  onMove: _,
  onLabel: p,
  onDragStart: h,
  onMenuChange: l
}) {
  const [v, u] = L([]), g = T(t), w = T(null), C = T(null);
  H(() => {
    const i = g.current;
    g.current = t;
    const m = i.filter((r) => !t.some((b) => b.id === r.id));
    m.length && !a && u((r) => [
      ...r,
      ...m.map((b) => ({ m: b, at: i.indexOf(b) }))
    ]), C.current && (w.current?.querySelector(
      `[data-message="${C.current}"]`
    )?.focus(), C.current = null);
  }, [t, a]);
  const N = [...t];
  for (const { m: i, at: m } of v)
    N.some((r) => r.id === i.id) || N.splice(Math.min(m, N.length), 0, i);
  const A = (i, m, r) => {
    const b = i.key.toLowerCase();
    i.metaKey || i.ctrlKey || i.altKey || (b === "s" ? (i.preventDefault(), f(m)) : b === "e" && (i.preventDefault(), C.current = (t[r + 1] ?? t[r - 1])?.id ?? null, d(m)));
  };
  return /* @__PURE__ */ e("ul", { ref: w, className: k.list, "aria-labelledby": n, children: N.map((i) => {
    const m = !t.some((b) => b.id === i.id), r = t.findIndex((b) => b.id === i.id);
    return /* @__PURE__ */ s(
      "li",
      {
        className: k.row,
        "data-unread": i.unread || void 0,
        "data-dragging": o === i.id || void 0,
        inert: m || void 0,
        "aria-hidden": m || void 0,
        ref: (b) => {
          !b || !m || b.dataset.leaving || (b.dataset.leaving = "1", b.animate(
            [
              { height: `${b.offsetHeight}px`, opacity: 1 },
              { height: "0px", opacity: 0 }
            ],
            { duration: 320, easing: Me, fill: "forwards" }
          ).onfinish = () => u((R) => R.filter((I) => I.m.id !== i.id)));
        },
        children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: k.rowMain,
              "data-message": i.id,
              "aria-keyshortcuts": "E S",
              onClick: () => c(i),
              onKeyDown: (b) => A(b, i, r),
              onPointerDown: (b) => h(b, i),
              children: [
                i.unread && /* @__PURE__ */ e("span", { className: k.dot }),
                i.from === "Design Awards Guild" ? /* @__PURE__ */ e("span", { className: k.initials, role: "img", "aria-label": i.from, children: /* @__PURE__ */ e("span", { "aria-hidden": "true", children: "DA" }) }) : /* @__PURE__ */ e(be, { person: i.from, size: 36 }),
                /* @__PURE__ */ s("span", { className: k.rowText, children: [
                  /* @__PURE__ */ s("span", { className: k.rowTop, children: [
                    /* @__PURE__ */ e("span", { className: k.sender, children: i.folder === "sent" ? `To ${i.from}` : i.from }),
                    /* @__PURE__ */ e("span", { className: k.rowLabels, "aria-hidden": "true", children: i.label && /* @__PURE__ */ e("i", { className: k.swatch, "data-tone": i.label }) }),
                    /* @__PURE__ */ s("span", { className: k.meta, children: [
                      i.starred && /* @__PURE__ */ e("span", { className: k.starMark, "aria-hidden": "true", children: /* @__PURE__ */ e(B, { name: "star", size: 12 }) }),
                      /* @__PURE__ */ e("time", { children: i.time })
                    ] })
                  ] }),
                  /* @__PURE__ */ s("span", { className: k.line, children: [
                    /* @__PURE__ */ e("span", { className: k.subject, children: i.subject }),
                    /* @__PURE__ */ e("span", { className: k.preview, children: i.preview })
                  ] })
                ] }),
                /* @__PURE__ */ e("span", { className: k.srOnly, children: [
                  i.unread && "unread",
                  i.starred && "starred",
                  i.label && `labeled ${_e.find((b) => b.id === i.label).name}`
                ].filter(Boolean).map((b) => `, ${b}`).join("") })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: k.actions, children: [
            /* @__PURE__ */ e(
              ae,
              {
                label: i.starred ? "Unstar" : "Star",
                side: "top",
                offset: 6,
                children: /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    className: k.action,
                    "aria-label": `Star ${ce(i)}`,
                    "aria-pressed": !!i.starred,
                    onClick: () => f(i),
                    children: /* @__PURE__ */ e(B, { name: "star" })
                  }
                )
              }
            ),
            /* @__PURE__ */ e(
              ae,
              {
                label: Re.includes(i.folder) ? "Move to Inbox" : "Archive",
                side: "top",
                offset: 6,
                children: /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    className: k.action,
                    "aria-label": Re.includes(i.folder) ? `Move to Inbox: ${ce(i)}` : `Archive: ${ce(i)}`,
                    onClick: () => {
                      C.current = (t[r + 1] ?? t[r - 1])?.id ?? null, d(i);
                    },
                    children: /* @__PURE__ */ e(
                      B,
                      {
                        name: Re.includes(i.folder) ? "inbox" : "archive"
                      }
                    )
                  }
                )
              }
            ),
            /* @__PURE__ */ e(
              Ar,
              {
                message: i,
                reduced: a,
                onMove: _,
                onLabel: p,
                onStar: f,
                onOpenChange: l
              }
            )
          ] })
        ]
      },
      i.id
    );
  }) });
}
const Er = [
  { id: "inbox", name: "Inbox", icon: "inbox" },
  { id: "starred", name: "Starred", icon: "star" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3" },
  { id: "archive", name: "Archive", icon: "archive" },
  { id: "spam", name: "Spam", icon: "shield-alert" },
  { id: "trash", name: "Trash", icon: "trash" }
];
function Ar({
  message: t,
  reduced: n,
  onMove: o,
  onLabel: a,
  onStar: c,
  onOpenChange: f
}) {
  const d = fe(), _ = T(null), p = T(null), [h, l] = L(!1), [v, u] = L(), g = () => [
    ...p.current?.querySelectorAll(
      '[role="menuitem"]:not([aria-disabled])'
    ) ?? []
  ];
  J(() => (f(h), () => {
    h && f(!1);
  }), [h, f]), H(() => {
    const i = p.current, m = _.current;
    if (!h || !i || !m) return;
    u(getComputedStyle(m).colorScheme);
    const r = m.getBoundingClientRect();
    i.style.left = `${Math.round(r.right - i.offsetWidth)}px`, i.style.top = `${Math.round(r.bottom + 6)}px`, i.focus(), n || i.animate(
      [
        { opacity: 0, transform: "translateY(-6px) scale(0.96)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 220, easing: Me }
    );
  }, [h, n]), J(() => {
    if (!h) return;
    const i = (m) => {
      !p.current?.contains(m.target) && !_.current?.contains(m.target) && l(!1);
    };
    return document.addEventListener("pointerdown", i), () => document.removeEventListener("pointerdown", i);
  }, [h]);
  const w = () => {
    l(!1), _.current?.focus();
  }, C = (i) => {
    l(!1), i();
  }, N = (i) => {
    const m = g(), r = m.indexOf(document.activeElement);
    if (i.key === "ArrowDown") m[(r + 1) % m.length]?.focus();
    else if (i.key === "ArrowUp")
      m[r <= 0 ? m.length - 1 : r - 1]?.focus();
    else if (i.key === "Home") m[0]?.focus();
    else if (i.key === "End") m[m.length - 1]?.focus();
    else if (i.key === "Escape") w();
    else if (i.key === "Tab") l(!1);
    else if ((i.key === "Enter" || i.key === " ") && r >= 0) m[r].click();
    else return;
    i.key !== "Tab" && i.preventDefault();
  }, A = Er.filter(
    (i) => i.id !== "inbox" || t.folder !== "inbox"
  );
  return /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ e(ae, { label: "Move to", side: "top", offset: 6, enabled: !h, children: /* @__PURE__ */ e(
      "button",
      {
        ref: _,
        type: "button",
        className: k.action,
        "aria-label": `Move ${ce(t)}`,
        "aria-haspopup": "menu",
        "aria-expanded": h,
        "aria-controls": h ? d : void 0,
        onClick: () => l((i) => !i),
        children: /* @__PURE__ */ e(B, { name: "folder-input" })
      }
    ) }),
    h && Ee(
      /* @__PURE__ */ s(
        "div",
        {
          ref: p,
          id: d,
          className: k.menu,
          role: "menu",
          "aria-orientation": "vertical",
          "aria-label": `Move ${ce(t)}`,
          tabIndex: -1,
          style: { colorScheme: v },
          onKeyDown: N,
          children: [
            /* @__PURE__ */ e("div", { className: k.menuLabel, children: "Move to" }),
            A.map((i) => {
              const m = i.id === "starred" ? !!t.starred : t.folder === i.id;
              return /* @__PURE__ */ s(
                "div",
                {
                  role: "menuitem",
                  tabIndex: -1,
                  className: k.menuItem,
                  "aria-disabled": m || void 0,
                  onPointerMove: (r) => !m && r.currentTarget.focus(),
                  onClick: () => !m && C(
                    () => i.id === "starred" ? c(t) : o(t, i.id)
                  ),
                  children: [
                    /* @__PURE__ */ e(B, { name: i.icon }),
                    /* @__PURE__ */ e("span", { children: i.name })
                  ]
                },
                i.id
              );
            }),
            /* @__PURE__ */ e(
              "div",
              {
                role: "separator",
                "aria-orientation": "horizontal",
                className: k.menuSeparator
              }
            ),
            /* @__PURE__ */ e("div", { className: k.menuLabel, children: "Label as" }),
            _e.map((i) => /* @__PURE__ */ s(
              "div",
              {
                role: "menuitem",
                tabIndex: -1,
                className: k.menuItem,
                "aria-disabled": t.label === i.id || void 0,
                onPointerMove: (m) => t.label !== i.id && m.currentTarget.focus(),
                onClick: () => t.label !== i.id && C(() => a(t, i.id)),
                children: [
                  /* @__PURE__ */ e("i", { className: k.swatch, "data-tone": i.id, "aria-hidden": "true" }),
                  /* @__PURE__ */ e("span", { children: i.name })
                ]
              },
              i.id
            ))
          ]
        }
      ),
      document.body
    )
  ] });
}
function Lr({
  reduced: t,
  onClose: n
}) {
  const o = fe(), a = T(null), c = T(null), [f, d] = L({ to: "", subject: "", body: "" });
  H(() => {
    const p = a.current;
    c.current?.focus();
    const h = p?.parentElement?.querySelector("[data-compose]")?.getBoundingClientRect();
    if (!p || !h || t) return;
    const l = p.getBoundingClientRect();
    p.animate(
      [
        {
          transform: `translate(${h.left - l.left}px, ${h.top - l.top}px) scale(${h.width / l.width}, ${h.height / l.height})`,
          borderRadius: "10px",
          opacity: 0.4
        },
        { transform: "none", borderRadius: "16px", opacity: 1 }
      ],
      { duration: 380, easing: Me }
    );
  }, [t]);
  const _ = (p) => {
    const h = !f.to.trim() && !f.subject.trim() && !f.body.trim(), l = p === "draft" && h ? { kind: "closed" } : { kind: p, subject: f.subject.trim(), body: f.body.trim() }, v = a.current, u = () => n(l);
    if (!v || t) return u();
    v.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "scale(0.96)" }
      ],
      { duration: 160, easing: Me, fill: "forwards" }
    ).onfinish = u;
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: a,
      className: k.composer,
      role: "dialog",
      "aria-labelledby": `${o}-title`,
      onKeyDown: (p) => {
        p.key === "Escape" && (p.preventDefault(), p.stopPropagation(), _("draft")), p.key === "Enter" && (p.metaKey || p.ctrlKey) && (p.preventDefault(), _("sent"));
      },
      children: /* @__PURE__ */ s(
        "form",
        {
          className: k.composerForm,
          noValidate: !0,
          onSubmit: (p) => {
            p.preventDefault(), _("sent");
          },
          children: [
            /* @__PURE__ */ s("header", { className: k.composerHeader, children: [
              /* @__PURE__ */ e("h3", { id: `${o}-title`, children: "New message" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: k.action,
                  "aria-label": "Save draft and close",
                  onClick: () => _("draft"),
                  children: /* @__PURE__ */ e(B, { name: "x" })
                }
              )
            ] }),
            /* @__PURE__ */ s("div", { className: k.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${o}-to`, children: "To" }),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: c,
                  id: `${o}-to`,
                  autoComplete: "off",
                  placeholder: "Name or email",
                  value: f.to,
                  onChange: (p) => d((h) => ({ ...h, to: p.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ s("div", { className: k.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${o}-subject`, children: "Subject" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${o}-subject`,
                  autoComplete: "off",
                  value: f.subject,
                  onChange: (p) => d((h) => ({ ...h, subject: p.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                className: k.body,
                "aria-label": "Message",
                placeholder: "Write a message",
                rows: 6,
                value: f.body,
                onChange: (p) => d((h) => ({ ...h, body: p.target.value }))
              }
            ),
            /* @__PURE__ */ s("footer", { className: k.composerFooter, children: [
              /* @__PURE__ */ s("button", { type: "submit", className: k.primary, children: [
                /* @__PURE__ */ e(B, { name: "send", size: 15 }),
                "Send"
              ] }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: k.ghostButton,
                  onClick: () => _("discarded"),
                  children: "Discard"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const Oe = [
  { id: "start", title: "Getting started", icon: "rocket", pages: [{ id: "introduction", title: "Introduction" }, { id: "quickstart", title: "Quickstart" }, { id: "authentication", title: "Authentication" }, { id: "rate-limits", title: "Rate limits" }] },
  { id: "resources", title: "Resources", icon: "boxes", pages: [{ id: "products", title: "Products" }, { id: "orders", title: "Orders" }, { id: "customers", title: "Customers" }] },
  { id: "payments", title: "Payments", icon: "credit-card", pages: [{ id: "payment-intents", title: "Payment intents" }, { id: "refunds", title: "Refunds" }, { id: "disputes", title: "Disputes", isNew: !0 }] },
  { id: "webhooks", title: "Webhooks", icon: "webhook", pages: [{ id: "webhooks-overview", title: "Overview" }, { id: "verify-signatures", title: "Verify signatures" }, { id: "retries", title: "Retries and backoff" }, { id: "event-types", title: "Event types" }] },
  { id: "sdks", title: "SDKs", icon: "code", pages: [{ id: "node", title: "Node.js" }, { id: "python", title: "Python" }, { id: "go", title: "Go", isNew: !0 }] }
], et = ["v4.12", "v4.11", "v4.10"], Gr = Oe.flatMap((t) => t.pages), Ne = {
  introduction: {
    title: "Introduction",
    lede: "Halden is a commerce API for catalogs, orders, and payments. Every object is a REST resource with a predictable URL and a JSON response.",
    author: "Emma Collins",
    updated: "Aug 4, 2026",
    sections: [
      {
        id: "base-url",
        title: "Base URL",
        blocks: [
          { kind: "p", text: ["All requests go to ", { code: "https://api.halden.example/v4" }, " over HTTPS. Calls over plain HTTP are refused rather than redirected, so a leaked key never travels unencrypted."] }
        ]
      },
      {
        id: "modes",
        title: "Test and live mode",
        blocks: [
          { kind: "p", text: ["Every account has a sandbox. Keys that start with ", { code: "sk_test_" }, " only touch test data, so you can build and demo a full checkout without moving money."] }
        ]
      }
    ]
  },
  quickstart: {
    title: "Quickstart",
    lede: "Make your first request in about five minutes: create a key, install the SDK, and list your products.",
    author: "Marcus Johnson",
    updated: "Sep 9, 2026",
    sections: [
      {
        id: "create-key",
        title: "Create an API key",
        blocks: [
          { kind: "p", text: ["Open Developers → API keys and choose Create secret key. Copy it right away, because Halden shows a secret key only once."] }
        ]
      },
      {
        id: "install",
        title: "Install the SDK",
        blocks: [
          { kind: "p", text: ["The Node SDK supports Node 18 and later. The Python and Go clients use the same method names."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "npm"], [null, " "], [null, "install"], [null, " @"], [null, "halden"], ["punctuation", "/"], [null, "node"]] }
        ]
      },
      {
        id: "first-request",
        title: "Make your first request",
        blocks: [
          { kind: "p", text: ["Lists come back newest first, with a cursor you pass as ", { code: "starting_after" }, " to fetch the next page."] },
          { kind: "code", title: "list-products.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "Halden"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", '"@halden/node"'], ["punctuation", ";"], [null, `

`], ["keyword", "const"], [null, " "], [null, "halden"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "new"], [null, " "], ["function", "Halden"], ["punctuation", "("], [null, "process"], ["punctuation", "."], [null, "env"], ["punctuation", "."], [null, "HALDEN_SECRET_KEY"], ["punctuation", "!"], ["punctuation", ")"], ["punctuation", ";"], [null, `
`], ["keyword", "const"], [null, " "], [null, "products"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "await"], [null, " "], [null, "halden"], ["punctuation", "."], [null, "products"], ["punctuation", "."], ["function", "list"], ["punctuation", "("], ["punctuation", "{"], [null, " "], [null, "limit"], ["punctuation", ":"], [null, " "], ["number", "3"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, `

`], [null, "console"], ["punctuation", "."], ["function", "log"], ["punctuation", "("], [null, "products"], ["punctuation", "."], [null, "data"], ["punctuation", "."], ["function", "map"], ["punctuation", "("], ["punctuation", "("], [null, "product"], ["punctuation", ")"], [null, " "], ["punctuation", "="], ["punctuation", ">"], [null, " "], [null, "product"], ["punctuation", "."], [null, "name"], ["punctuation", ")"], ["punctuation", ")"], ["punctuation", ";"]] }
        ]
      },
      {
        id: "go-live",
        title: "Go live",
        blocks: [
          { kind: "p", text: ["Swap your ", { code: "sk_test_" }, " key for an ", { code: "sk_live_" }, " key and register a production webhook endpoint. Nothing else in your code changes."] }
        ]
      }
    ]
  },
  authentication: {
    title: "Authentication",
    lede: "Authenticate every request with a secret key in the Authorization header.",
    author: "Jasmine Brooks",
    updated: "Aug 26, 2026",
    sections: [
      {
        id: "key-types",
        title: "Secret and publishable keys",
        blocks: [
          { kind: "p", text: ["Secret keys can read and write everything in your account and must stay on your server. Publishable keys start with ", { code: "pk_" }, " and can only create checkout sessions from the browser."] }
        ]
      },
      {
        id: "send",
        title: "Send the key",
        blocks: [
          { kind: "p", text: ["Pass the key as a bearer token. Requests without a valid key return 401 with the code ", { code: "invalid_api_key" }, "."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "curl"], [null, " "], [null, "https"], ["punctuation", ":"], ["comment", "//api.halden.example/v4/orders \\"], [null, `
  `], ["punctuation", "-"], [null, "H"], [null, " "], ["string", '"Authorization: Bearer sk_test_51Hq2Lx8vYc"']] }
        ]
      },
      {
        id: "restricted",
        title: "Restricted keys",
        blocks: [
          { kind: "p", text: ["Give each service only what it needs. A restricted key for your warehouse can read orders and update inventory, and nothing else."] }
        ]
      },
      {
        id: "rotate",
        title: "Rotate a key",
        blocks: [
          { kind: "p", text: ["Rolling a key issues a new one and keeps the old key valid for up to 7 days, so you can deploy the change without downtime."] }
        ]
      }
    ]
  },
  "rate-limits": {
    title: "Rate limits",
    lede: "Each live key can make 100 read and 50 write requests per second.",
    author: "Jasmine Brooks",
    updated: "Jul 30, 2026",
    sections: [
      {
        id: "429",
        title: "Handle 429 responses",
        blocks: [
          { kind: "p", text: ["Over the limit, the API answers with 429 and a ", { code: "Retry-After" }, " header in seconds. Wait that long, then retry with the same idempotency key."] }
        ]
      },
      {
        id: "headroom",
        title: "Watch your headroom",
        blocks: [
          { kind: "p", text: ["Every response carries ", { code: "RateLimit-Remaining" }, " and ", { code: "RateLimit-Reset" }, ", so a busy import can slow down before it reaches the limit."] }
        ]
      }
    ]
  },
  products: {
    title: "Products",
    lede: "A product is something you sell, with a variant for each size, color, or material.",
    author: "Sofia Ramirez",
    updated: "Sep 2, 2026",
    sections: [
      {
        id: "variants",
        title: "Variants and prices",
        blocks: [
          { kind: "p", text: ["Each variant has its own SKU, stock count, and a price in every currency you sell in."] }
        ]
      },
      {
        id: "archive",
        title: "Archive instead of delete",
        blocks: [
          { kind: "p", text: ["Products that appear on past orders can't be deleted. Archive them to hide them from your storefront and keep order history intact."] }
        ]
      }
    ]
  },
  orders: {
    title: "Orders",
    lede: "An order records what a customer bought, what they paid, and where it ships.",
    author: "Marcus Johnson",
    updated: "Aug 21, 2026",
    sections: [
      {
        id: "lifecycle",
        title: "Order lifecycle",
        blocks: [
          { kind: "p", text: ["Orders move from ", { code: "pending" }, " to ", { code: "paid" }, ", ", { code: "fulfilled" }, ", and ", { code: "delivered" }, ". A refund can happen at any point after payment."] }
        ]
      },
      {
        id: "expand",
        title: "Expand related objects",
        blocks: [
          { kind: "p", text: ["Pass ", { code: "expand[]=customer" }, " to receive the full customer in the same response instead of an ID."] }
        ]
      }
    ]
  },
  customers: {
    title: "Customers",
    lede: "Customers keep contact details, saved addresses, and payment methods for returning buyers.",
    author: "Sofia Ramirez",
    updated: "Jul 14, 2026",
    sections: [
      {
        id: "find",
        title: "Find a customer",
        blocks: [
          { kind: "p", text: ["Search by email with ", { code: "GET /v4/customers?email=" }, ". Matching is exact and ignores case."] }
        ]
      },
      {
        id: "erase",
        title: "Erase personal data",
        blocks: [
          { kind: "p", text: ["Erasing a customer removes their personal data within 30 days. Their past orders keep only the country and totals."] }
        ]
      }
    ]
  },
  "payment-intents": {
    title: "Payment intents",
    lede: "A payment intent tracks one attempt to collect money, from authorization to capture.",
    author: "Emma Collins",
    updated: "Sep 11, 2026",
    sections: [
      {
        id: "confirm",
        title: "Confirm on the client",
        blocks: [
          { kind: "p", text: ["Create the intent on your server, then confirm it in the browser with its client secret. If the bank asks for authentication, it happens in between."] }
        ]
      },
      {
        id: "capture",
        title: "Capture later",
        blocks: [
          { kind: "p", text: ["Set ", { code: "capture_method" }, " to ", { code: "manual" }, " to hold funds and capture when the order ships. Uncaptured authorizations expire after 7 days."] }
        ]
      }
    ]
  },
  refunds: {
    title: "Refunds",
    lede: "Refund all or part of a payment. Money returns to the original payment method in 5 to 10 business days.",
    author: "Ava Mitchell",
    updated: "Aug 18, 2026",
    sections: [
      {
        id: "partial",
        title: "Partial refunds",
        blocks: [
          { kind: "p", text: ["Pass an ", { code: "amount" }, " in the smallest currency unit. You can issue several partial refunds until the payment is fully refunded."] }
        ]
      },
      {
        id: "reasons",
        title: "Refund reasons",
        blocks: [
          { kind: "p", text: ["Set ", { code: "reason" }, " to ", { code: "duplicate" }, ", ", { code: "fraudulent" }, ", or ", { code: "requested_by_customer" }, ". Fraudulent refunds also block the card for future payments."] }
        ]
      }
    ]
  },
  disputes: {
    title: "Disputes",
    lede: "When a customer disputes a payment with their bank, Halden opens a dispute and holds the amount.",
    author: "Ava Mitchell",
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "evidence",
        title: "Submit evidence",
        blocks: [
          { kind: "p", text: ["Upload receipts, shipping confirmation, and customer messages before the due date. You can submit once, so send everything together."] }
        ]
      },
      {
        id: "outcomes",
        title: "Dispute outcomes",
        blocks: [
          { kind: "p", text: ["Banks usually decide within 60 to 75 days. A won dispute returns the held amount and the dispute fee."] }
        ]
      }
    ]
  },
  "webhooks-overview": {
    title: "Overview",
    lede: "Webhooks tell your server when something happens in your account, such as a paid order or a new refund.",
    author: "Marcus Johnson",
    updated: "Sep 2, 2026",
    sections: [
      {
        id: "register",
        title: "Register an endpoint",
        blocks: [
          { kind: "p", text: ["Add an HTTPS URL under Developers → Webhooks and choose the events it should receive. Each endpoint gets its own signing secret."] }
        ]
      },
      {
        id: "respond",
        title: "Respond quickly",
        blocks: [
          { kind: "p", text: ["Return a 2xx status within 10 seconds, then do slow work in a background job. Slow responses count as failures and are retried."] }
        ]
      }
    ]
  },
  "verify-signatures": {
    title: "Verify signatures",
    lede: "Every webhook request is signed, so you can confirm it came from Halden and wasn't changed on the way.",
    author: "Ava Mitchell",
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "how",
        title: "How signing works",
        blocks: [
          { kind: "p", text: ["Each request carries a ", { code: "Halden-Signature" }, " header with a timestamp and an HMAC-SHA256 signature. The signature covers the timestamp and the raw request body, computed with your endpoint's signing secret."] },
          { kind: "code", title: "Request header", lang: "http", tokens: [[null, "Halden-Signature"], ["punctuation", ":"], [null, " "], [null, "t"], ["punctuation", "="], ["number", "1758451200"], ["punctuation", ","], [null, "v1"], ["punctuation", "="], [null, "5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd"]] }
        ]
      },
      {
        id: "secret",
        title: "Find your signing secret",
        blocks: [
          { kind: "p", text: ["Each endpoint has its own secret that starts with ", { code: "whsec_" }, ". You'll find it under Developers → Webhooks, in the endpoint's details."] },
          { kind: "p", text: ["Rolling a secret keeps the previous one valid for 24 hours, so events sent during a deploy still verify."] }
        ]
      },
      {
        id: "sdk",
        title: "Verify with the SDK",
        blocks: [
          { kind: "p", text: ["Pass the raw body, not parsed JSON. Parsing and serializing again changes the whitespace, and the signature no longer matches."] },
          { kind: "code", title: "app/webhooks/route.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "verifyWebhook"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", '"@halden/node"'], ["punctuation", ";"], [null, `

`], ["keyword", "const"], [null, " "], [null, "secret"], [null, " "], ["punctuation", "="], [null, " "], [null, "process"], ["punctuation", "."], [null, "env"], ["punctuation", "."], [null, "HALDEN_WEBHOOK_SECRET"], ["punctuation", "!"], ["punctuation", ";"], [null, `

`], ["keyword", "export"], [null, " "], ["keyword", "async"], [null, " "], ["keyword", "function"], [null, " "], ["function", "POST"], ["punctuation", "("], [null, "request"], ["punctuation", ":"], [null, " "], [null, "Request"], ["punctuation", ")"], [null, " "], ["punctuation", "{"], [null, `
  `], ["keyword", "const"], [null, " "], [null, "body"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "await"], [null, " "], [null, "request"], ["punctuation", "."], ["function", "text"], ["punctuation", "("], ["punctuation", ")"], ["punctuation", ";"], [null, `
  `], ["keyword", "const"], [null, " "], [null, "event"], [null, " "], ["punctuation", "="], [null, " "], ["function", "verifyWebhook"], ["punctuation", "("], [null, "body"], ["punctuation", ","], [null, " "], [null, "request"], ["punctuation", "."], [null, "headers"], ["punctuation", ","], [null, " "], [null, "secret"], ["punctuation", ")"], ["punctuation", ";"], [null, `

  `], ["keyword", "if"], [null, " "], ["punctuation", "("], [null, "event"], ["punctuation", "."], ["keyword", "type"], [null, " "], ["punctuation", "="], ["punctuation", "="], ["punctuation", "="], [null, " "], ["string", '"order.paid"'], ["punctuation", ")"], [null, " "], ["keyword", "await"], [null, " "], ["function", "fulfil"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "data"], ["punctuation", "."], [null, "order"], ["punctuation", ")"], ["punctuation", ";"], [null, `
  `], ["keyword", "return"], [null, " "], ["keyword", "new"], [null, " "], ["function", "Response"], ["punctuation", "("], ["keyword", "null"], ["punctuation", ","], [null, " "], ["punctuation", "{"], [null, " "], [null, "status"], ["punctuation", ":"], [null, " "], ["number", "204"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, `
`], ["punctuation", "}"]] },
          { kind: "note", text: ["Test locally with ", { code: "halden listen --forward-to localhost:3000/webhooks" }, ". The CLI signs each event with a temporary secret it prints on start."] }
        ]
      },
      {
        id: "manual",
        title: "Verify without the SDK",
        blocks: [
          { kind: "p", text: ["If there's no SDK for your language, verification takes four steps."] },
          { kind: "steps", items: [["Split the header on commas and read ", { code: "t" }, " and ", { code: "v1" }, "."], ["Join ", { code: "t" }, ", a period, and the raw body into one string."], ["Compute an HMAC-SHA256 of that string with your signing secret."], ["Compare the result with ", { code: "v1" }, "."]] }
        ]
      },
      {
        id: "constant-time",
        title: "Compare signatures in constant time",
        blocks: [
          { kind: "p", text: ["Use ", { code: "timingSafeEqual" }, " or your language's equivalent. A plain string comparison stops at the first byte that differs, which can reveal how much of a forged signature was right."] },
          { kind: "code", title: "verify.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "createHmac"], ["punctuation", ","], [null, " "], [null, "timingSafeEqual"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", '"node:crypto"'], ["punctuation", ";"], [null, `

`], ["keyword", "const"], [null, " "], [null, "expected"], [null, " "], ["punctuation", "="], [null, " "], ["function", "createHmac"], ["punctuation", "("], ["string", '"sha256"'], ["punctuation", ","], [null, " "], [null, "secret"], ["punctuation", ")"], ["punctuation", "."], ["function", "update"], ["punctuation", "("], ["string", "`${t}.${body}`"], ["punctuation", ")"], ["punctuation", "."], ["function", "digest"], ["punctuation", "("], ["punctuation", ")"], ["punctuation", ";"], [null, `
`], ["keyword", "const"], [null, " "], [null, "valid"], [null, " "], ["punctuation", "="], [null, " "], ["function", "timingSafeEqual"], ["punctuation", "("], [null, "expected"], ["punctuation", ","], [null, " "], [null, "Buffer"], ["punctuation", "."], ["keyword", "from"], ["punctuation", "("], [null, "v1"], ["punctuation", ","], [null, " "], ["string", '"hex"'], ["punctuation", ")"], ["punctuation", ")"], ["punctuation", ";"]] }
        ]
      },
      {
        id: "replay",
        title: "Reject old events",
        blocks: [
          { kind: "p", text: ["Refuse requests whose timestamp is more than 5 minutes old, so a captured request can't be replayed later. The SDKs use a 300 second tolerance; pass ", { code: "tolerance" }, " to change it."] }
        ]
      }
    ]
  },
  retries: {
    title: "Retries and backoff",
    lede: "If your endpoint doesn't answer with a 2xx status, Halden retries with growing delays for up to 72 hours.",
    author: "Marcus Johnson",
    updated: "Sep 4, 2026",
    sections: [
      {
        id: "schedule",
        title: "Retry schedule",
        blocks: [
          { kind: "p", text: ["Each attempt carries the same event ID and a fresh signature timestamp."] },
          { kind: "steps", items: [["After 1 minute"], ["After 5 minutes"], ["After 30 minutes"], ["After 2 hours"], ["Then every 8 hours until 72 hours have passed"]] }
        ]
      },
      {
        id: "idempotent",
        title: "Make handlers idempotent",
        blocks: [
          { kind: "p", text: ["Store each event ID once you've handled it and skip duplicates. Retries and network timeouts can deliver the same event twice."] },
          { kind: "code", title: "handle-event.ts", lang: "ts", tokens: [["keyword", "if"], [null, " "], ["punctuation", "("], ["keyword", "await"], [null, " "], [null, "db"], ["punctuation", "."], [null, "events"], ["punctuation", "."], ["function", "has"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "id"], ["punctuation", ")"], ["punctuation", ")"], [null, " "], ["keyword", "return"], [null, " "], ["keyword", "new"], [null, " "], ["function", "Response"], ["punctuation", "("], ["keyword", "null"], ["punctuation", ","], [null, " "], ["punctuation", "{"], [null, " "], [null, "status"], ["punctuation", ":"], [null, " "], ["number", "200"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, `

`], ["keyword", "await"], [null, " "], ["function", "handle"], ["punctuation", "("], [null, "event"], ["punctuation", ")"], ["punctuation", ";"], [null, `
`], ["keyword", "await"], [null, " "], [null, "db"], ["punctuation", "."], [null, "events"], ["punctuation", "."], ["function", "add"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "id"], ["punctuation", ")"], ["punctuation", ";"]] }
        ]
      },
      {
        id: "disabled",
        title: "Disabled endpoints",
        blocks: [
          { kind: "p", text: ["An endpoint that fails every attempt for 3 days is turned off, and the account owner gets an email. Fix the endpoint, then turn it back on."] }
        ]
      },
      {
        id: "replay-missed",
        title: "Replay missed events",
        blocks: [
          { kind: "p", text: ["Open the endpoint in the dashboard, filter by failed, and choose Resend. Replays are signed with the current secret."] }
        ]
      }
    ]
  },
  "event-types": {
    title: "Event types",
    lede: "Every event has a type in the form resource.action, like order.paid or refund.created.",
    author: "Sofia Ramirez",
    updated: "Aug 12, 2026",
    sections: [
      {
        id: "order-events",
        title: "Order events",
        blocks: [
          { kind: "p", text: [{ code: "order.created" }, ", ", { code: "order.paid" }, ", ", { code: "order.fulfilled" }, ", and ", { code: "order.cancelled" }, " cover the full order lifecycle."] }
        ]
      },
      {
        id: "wildcards",
        title: "Subscribe with wildcards",
        blocks: [
          { kind: "p", text: ["Use ", { code: "order.*" }, " to receive every order event, including ones added in later versions."] }
        ]
      }
    ]
  },
  node: {
    title: "Node.js",
    lede: "The official Node client is written in TypeScript, with full types for every resource.",
    author: "Jasmine Brooks",
    updated: "Sep 16, 2026",
    sections: [
      {
        id: "node-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Supports Node 18 and later, Bun, and Deno."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "npm"], [null, " "], [null, "install"], [null, " @"], [null, "halden"], ["punctuation", "/"], [null, "node"]] }
        ]
      },
      {
        id: "node-retries",
        title: "Network retries",
        blocks: [
          { kind: "p", text: ["The client retries failed network calls twice with backoff. Set ", { code: "maxNetworkRetries" }, " to change it."] }
        ]
      }
    ]
  },
  python: {
    title: "Python",
    lede: "A typed client for Python 3.9 and later, with sync and async interfaces.",
    author: "Emma Collins",
    updated: "Aug 29, 2026",
    sections: [
      {
        id: "python-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Wheels are published for every supported Python version."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "pip"], [null, " "], [null, "install"], [null, " "], [null, "halden"]] }
        ]
      },
      {
        id: "python-async",
        title: "Async client",
        blocks: [
          { kind: "p", text: ["Import ", { code: "AsyncHalden" }, " to call the same methods with ", { code: "await" }, " inside asyncio applications."] }
        ]
      }
    ]
  },
  go: {
    title: "Go",
    lede: "A Go module with context support on every call and typed errors you can match with errors.As.",
    author: "Marcus Johnson",
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "go-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Requires Go 1.22 or later."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "go"], [null, " "], ["keyword", "get"], [null, " "], [null, "github"], ["punctuation", "."], [null, "com"], ["punctuation", "/"], [null, "halden"], ["punctuation", "/"], [null, "halden-go"], ["punctuation", "/"], [null, "v4"]] }
        ]
      },
      {
        id: "go-errors",
        title: "Handle errors",
        blocks: [
          { kind: "p", text: ["API errors return ", { code: "*halden.Error" }, " with the HTTP status, a code like ", { code: "card_declined" }, ", and the request ID for support."] }
        ]
      }
    ]
  }
}, Ur = "_docs_tth4p_1", Dr = "_menu_tth4p_41", qr = "_srOnly_tth4p_76", Rr = "_frame_tth4p_88", Pr = "_sidebar_tth4p_99", Ir = "_wordmark_tth4p_120", Br = "_brandActions_tth4p_121", Hr = "_searchClip_tth4p_122", jr = "_groupLabel_tth4p_123", Fr = "_chevron_tth4p_124", zr = "_activeDot_tth4p_125", Kr = "_pages_tth4p_126", Wr = "_brand_tth4p_121", Yr = "_versionTrigger_tth4p_178", Vr = "_versionLabel_tth4p_197", Jr = "_versionChevron_tth4p_202", Xr = "_navPanel_tth4p_207", Qr = "_navInner_tth4p_214", Zr = "_searchRow_tth4p_220", ei = "_field_tth4p_229", ti = "_fieldShell_tth4p_234", oi = "_input_tth4p_255", si = "_clearSlot_tth4p_277", ni = "_clear_tth4p_277", ai = "_railToggle_tth4p_299", ri = "_nav_tth4p_207", ii = "_groupInner_tth4p_327", ci = "_groupButton_tth4p_331", li = "_page_tth4p_126", pi = "_groupHighlight_tth4p_377", di = "_pageHighlight_tth4p_378", ui = "_groupIcon_tth4p_389", fi = "_pageText_tth4p_393", hi = "_pageTitle_tth4p_454", mi = "_pageSection_tth4p_455", yi = "_mark_tth4p_467", gi = "_empty_tth4p_473", _i = "_secondary_tth4p_490", bi = "_main_tth4p_510", vi = "_outline_tth4p_518", wi = "_outlineToggle_tth4p_526", ki = "_outlineTitle_tth4p_530", xi = "_outlineBody_tth4p_536", Ni = "_indicator_tth4p_550", Si = "_outlineList_tth4p_560", $i = "_scroller_tth4p_576", Ti = "_article_tth4p_586", Ci = "_lede_tth4p_599", Mi = "_byline_tth4p_606", Oi = "_bylineText_tth4p_615", Ei = "_section_tth4p_631", Ai = "_inlineCode_tth4p_653", Li = "_note_tth4p_662", Gi = "_steps_tth4p_686", Ui = "_code_tth4p_709", Di = "_codeBlock_tth4p_713", qi = "_codeHeader_tth4p_721", Ri = "_codeFile_tth4p_732", Pi = "_filename_tth4p_748", Ii = "_language_tth4p_756", Bi = "_pre_tth4p_770", Hi = "_punctuation_tth4p_780", ji = "_number_tth4p_784", Fi = "_keyword_tth4p_788", zi = "_string_tth4p_792", Ki = "_comment_tth4p_800", Wi = "_copy_tth4p_804", Yi = "_copyPlain_tth4p_828", Vi = "_copyGlyph_tth4p_834", Ji = "_copyWord_tth4p_841", Xi = "_pager_tth4p_845", Qi = "_pagerLink_tth4p_854", Zi = "_pagerNext_tth4p_882", ec = "_versionNote_tth4p_891", tc = "_moved_tth4p_913", oc = "_menuItem_tth4p_945", sc = "_togglePrefix_tth4p_1006", nc = "_currentSection_tth4p_1010", ac = "_toggleChevron_tth4p_1019", rc = "_outlinePanel_tth4p_1023", x = {
  docs: Ur,
  menu: Dr,
  srOnly: qr,
  frame: Rr,
  sidebar: Pr,
  wordmark: Ir,
  brandActions: Br,
  searchClip: Hr,
  groupLabel: jr,
  chevron: Fr,
  activeDot: zr,
  pages: Kr,
  brand: Wr,
  versionTrigger: Yr,
  versionLabel: Vr,
  versionChevron: Jr,
  navPanel: Xr,
  navInner: Qr,
  searchRow: Zr,
  field: ei,
  fieldShell: ti,
  input: oi,
  clearSlot: si,
  clear: ni,
  railToggle: ai,
  nav: ri,
  groupInner: ii,
  groupButton: ci,
  page: li,
  groupHighlight: pi,
  pageHighlight: di,
  groupIcon: ui,
  pageText: fi,
  pageTitle: hi,
  pageSection: mi,
  mark: yi,
  empty: gi,
  secondary: _i,
  main: bi,
  outline: vi,
  outlineToggle: wi,
  outlineTitle: ki,
  outlineBody: xi,
  indicator: Ni,
  outlineList: Si,
  scroller: $i,
  article: Ti,
  lede: Ci,
  byline: Mi,
  bylineText: Oi,
  section: Ei,
  inlineCode: Ai,
  note: Li,
  steps: Gi,
  code: Ui,
  codeBlock: Di,
  codeHeader: qi,
  codeFile: Ri,
  filename: Pi,
  language: Ii,
  pre: Bi,
  punctuation: Hi,
  number: ji,
  keyword: Fi,
  string: zi,
  function: "_function_tth4p_796",
  comment: Ki,
  copy: Wi,
  copyPlain: Yi,
  copyGlyph: Vi,
  copyWord: Ji,
  pager: Xi,
  pagerLink: Qi,
  pagerNext: Zi,
  versionNote: ec,
  moved: tc,
  menuItem: oc,
  togglePrefix: sc,
  currentSection: nc,
  toggleChevron: ac,
  outlinePanel: rc
}, Dt = "cubic-bezier(0.22, 1, 0.36, 1)", xt = 880, Se = et[0], Pe = (t, n) => n === Se || !t.isNew;
function Nt(t) {
  const n = t.trim().toLowerCase();
  return n ? Oe.flatMap(
    (o) => o.pages.flatMap((a) => {
      const c = a.title.toLowerCase().includes(n) || o.title.toLowerCase().includes(n), f = c ? void 0 : Ne[a.id].sections.find((d) => d.title.toLowerCase().includes(n))?.title;
      return c || f ? [{ page: a.id, title: a.title, section: f }] : [];
    })
  ) : [];
}
function bc({ defaultCollapsed: t = !1, onCollapsedChange: n }) {
  const o = je(), a = fe(), [c, f] = L("verify-signatures"), [d, _] = L({ start: !0, webhooks: !0 }), [p, h] = L(t), [l, v] = L(""), [u, g] = L({}), [w, C] = L(et[0]), [N, A] = L(""), [i, m] = L(""), [r, b] = L(""), [R, I] = L(Ne["verify-signatures"].sections[0].id), j = T(null), Y = T(null), Z = T(null), O = Ne[c], D = Nt(l), K = l.trim() !== "", X = T(null);
  if (!X.current) {
    const $ = new Ae(t ? 0 : 1, 5e-4), q = new Le((F) => ($.step(F), Y.current?.style.setProperty("--open", String(Math.round($.x * 1e4) / 1e4)), !$.resting));
    X.current = { spring: $, ticker: q };
  }
  H(() => {
    const { spring: $, ticker: q } = X.current;
    if ($.target = p ? 0 : 1, o || !j.current?.dataset.ready) {
      q.stop(), $.snap(), Y.current?.style.setProperty("--open", String($.x));
      return;
    }
    q.kick();
  }, [p, o]), H(() => () => X.current?.ticker.stop(), []), H(() => {
    const $ = j.current;
    if (!$) return;
    let q = $.offsetWidth >= xt;
    q || h(!0);
    const F = new ResizeObserver(() => {
      const se = $.offsetWidth >= xt;
      se !== q && h(!se), q = se;
    });
    return F.observe($), requestAnimationFrame(() => $.dataset.ready = "1"), () => F.disconnect();
  }, []);
  const ee = Te(() => {
    const $ = !p;
    h($), b($ ? "Sidebar collapsed" : "Sidebar expanded"), n?.($);
  }, [p, n]);
  J(() => {
    const $ = (q) => {
      q.key !== "[" || q.metaKey || q.ctrlKey || q.altKey || q.defaultPrevented || Fe(q.target) || (q.preventDefault(), ee());
    };
    return window.addEventListener("keydown", $), () => window.removeEventListener("keydown", $);
  }, [ee]);
  const V = ($) => {
    A(""), f($), I(Ne[$].sections[0].id), b(Ne[$].title);
    const q = Oe.find((F) => F.pages.some((se) => se.id === $));
    _((F) => ({ ...F, [q.id]: !0 })), Z.current?.scrollTo({ top: 0 });
  }, pe = ($) => {
    C($);
    const q = Oe.find((te) => te.pages.some((me) => me.id === c)), F = q.pages.find((te) => te.id === c);
    if (Pe(F, $))
      return A(""), b(`Showing ${$}`);
    const se = q.pages.find((te) => Pe(te, $));
    V(se.id);
    const ve = `${F.title} isn't part of ${$}, so you're on ${se.title}.`;
    A(ve), b(`Showing ${$}. ${ve}`);
  }, de = ($) => {
    v($), g({});
    const q = Nt($).length;
    m($.trim() ? q ? `${q} ${q === 1 ? "page matches" : "pages match"} ${$.trim()}` : `No pages match ${$.trim()}` : "");
  };
  J(() => {
    const $ = Z.current;
    if (!$) return;
    let q = 0;
    const F = () => {
      q = 0;
      const ve = $.getBoundingClientRect().top + 80;
      let te = O.sections[0].id;
      for (const me of O.sections) {
        const Ge = $.querySelector(`[data-section="${me.id}"]`);
        Ge && Ge.getBoundingClientRect().top <= ve && (te = me.id);
      }
      $.scrollTop + $.clientHeight >= $.scrollHeight - 2 && (te = O.sections[O.sections.length - 1].id), I(te);
    }, se = () => {
      q || (q = requestAnimationFrame(F));
    };
    return $.addEventListener("scroll", se, { passive: !0 }), () => {
      $.removeEventListener("scroll", se), cancelAnimationFrame(q);
    };
  }, [O]);
  const Q = ($) => {
    const q = Z.current, F = q?.querySelector(`[data-section="${$}"]`);
    !q || !F || (q.scrollTo({ top: F.offsetTop - 36, behavior: o ? "auto" : "smooth" }), F.querySelector("h3")?.focus({ preventScroll: !0 }));
  }, re = Gr.filter(($) => Pe($, w)), E = re.findIndex(($) => $.id === c), P = re[E - 1], W = re[E + 1];
  return /* @__PURE__ */ s("section", { ref: j, className: x.docs, "aria-label": "Halden API documentation", children: [
    /* @__PURE__ */ s("div", { className: x.frame, children: [
      /* @__PURE__ */ s("div", { ref: Y, className: x.sidebar, "data-rail": p || void 0, children: [
        /* @__PURE__ */ s("div", { className: x.brand, "data-rail-hidden": "", inert: p || void 0, children: [
          /* @__PURE__ */ s("span", { className: x.wordmark, children: [
            "Halden ",
            /* @__PURE__ */ e("span", { children: "docs" })
          ] }),
          /* @__PURE__ */ e("div", { className: x.brandActions, children: /* @__PURE__ */ e(uc, { version: w, reduced: o, onSelect: pe }) })
        ] }),
        /* @__PURE__ */ e("div", { className: x.navPanel, children: /* @__PURE__ */ s("div", { className: x.navInner, children: [
          /* @__PURE__ */ s("div", { className: x.searchRow, children: [
            /* @__PURE__ */ e("div", { className: x.searchClip, "data-rail-hidden": "", inert: p || void 0, children: /* @__PURE__ */ e(
              cc,
              {
                id: `${a}-search`,
                tree: `${a}-tree`,
                value: l,
                onChange: de,
                onEnter: () => D[0] && V(D[0].page),
                onDown: () => j.current?.querySelector("[data-nav-item]")?.focus()
              }
            ) }),
            /* @__PURE__ */ e(ae, { label: p ? "Expand sidebar" : "Collapse sidebar", enabled: p, children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: x.railToggle,
                "aria-label": p ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !p,
                "aria-keyshortcuts": "[",
                onClick: ee,
                children: /* @__PURE__ */ e(Ce, { folded: p })
              }
            ) })
          ] }),
          /* @__PURE__ */ e(
            lc,
            {
              id: `${a}-tree`,
              current: c,
              open: d,
              rail: p,
              matches: K ? D : null,
              version: w,
              query: l,
              reduced: o,
              onOpen: V,
              shut: u,
              onToggle: ($, q) => K ? g((F) => ({ ...F, [$]: q === void 0 ? !F[$] : !q })) : _((F) => ({ ...F, [$]: q ?? !F[$] })),
              onExpand: () => h(!1),
              onClear: () => de("")
            }
          )
        ] }) }),
        /* @__PURE__ */ e("p", { className: x.srOnly, role: "status", "aria-live": "polite", children: i })
      ] }),
      /* @__PURE__ */ s("div", { className: x.main, children: [
        /* @__PURE__ */ e(dc, { ids: a, page: c, sections: O.sections, active: R, reduced: o, onJump: Q }),
        /* @__PURE__ */ e("div", { ref: Z, className: x.scroller, children: /* @__PURE__ */ e(we, { swapKey: c, reduced: o, children: /* @__PURE__ */ s("article", { className: x.article, "aria-labelledby": `${a}-${c}-title`, "data-swap-item": "0", children: [
          w !== Se && /* @__PURE__ */ s("aside", { className: x.versionNote, children: [
            /* @__PURE__ */ e(B, { name: "info" }),
            /* @__PURE__ */ s("p", { children: [
              N && /* @__PURE__ */ e("span", { className: x.moved, children: N }),
              "You're reading ",
              w,
              ". Version ",
              Se.slice(1),
              " adds disputes and the Go SDK."
            ] }),
            /* @__PURE__ */ s("button", { type: "button", className: x.secondary, onClick: () => pe(Se), children: [
              "Use ",
              Se
            ] })
          ] }),
          /* @__PURE__ */ e("h2", { id: `${a}-${c}-title`, tabIndex: -1, children: O.title }),
          /* @__PURE__ */ e("p", { className: x.lede, children: O.lede }),
          /* @__PURE__ */ s("div", { className: x.byline, children: [
            /* @__PURE__ */ e(be, { person: O.author }),
            /* @__PURE__ */ s("span", { className: x.bylineText, children: [
              /* @__PURE__ */ e("strong", { children: O.author }),
              /* @__PURE__ */ s("span", { children: [
                "Updated ",
                O.updated
              ] })
            ] }),
            /* @__PURE__ */ e(qt, { label: "Copy link", plain: !0, text: `https://docs.halden.dev/${c}` })
          ] }),
          O.sections.map(($) => /* @__PURE__ */ s("section", { className: x.section, "data-section": $.id, "aria-labelledby": `${a}-${c}-${$.id}`, children: [
            /* @__PURE__ */ e("h3", { id: `${a}-${c}-${$.id}`, tabIndex: -1, children: $.title }),
            $.blocks.map((q, F) => /* @__PURE__ */ e(ic, { block: q }, F))
          ] }, $.id)),
          /* @__PURE__ */ s("nav", { className: x.pager, "aria-label": "Previous and next page", children: [
            P && /* @__PURE__ */ s("button", { type: "button", className: x.pagerLink, onClick: () => V(P.id), children: [
              /* @__PURE__ */ s("span", { children: [
                /* @__PURE__ */ e(B, { name: "chevron-left", size: 14 }),
                "Previous"
              ] }),
              /* @__PURE__ */ e("strong", { children: P.title })
            ] }),
            W && /* @__PURE__ */ s("button", { type: "button", className: `${x.pagerLink} ${x.pagerNext}`, onClick: () => V(W.id), children: [
              /* @__PURE__ */ s("span", { children: [
                "Next",
                /* @__PURE__ */ e(B, { name: "chevron-right", size: 14 })
              ] }),
              /* @__PURE__ */ e("strong", { children: W.title })
            ] })
          ] })
        ] }, c) }) })
      ] })
    ] }),
    /* @__PURE__ */ e("p", { className: x.srOnly, role: "status", "aria-live": "polite", children: r })
  ] });
}
function Je({ parts: t }) {
  return /* @__PURE__ */ e(U, { children: t.map(
    (n, o) => typeof n == "string" ? n : /* @__PURE__ */ e("code", { className: x.inlineCode, children: n.code }, o)
  ) });
}
function ic({ block: t }) {
  if (t.kind === "p")
    return /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Je, { parts: t.text }) });
  if (t.kind === "note")
    return /* @__PURE__ */ s("aside", { className: x.note, children: [
      /* @__PURE__ */ e(B, { name: "info" }),
      /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Je, { parts: t.text }) })
    ] });
  if (t.kind === "steps")
    return /* @__PURE__ */ e("ol", { className: x.steps, children: t.items.map((o, a) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Je, { parts: o }) }, a)) });
  const n = t.tokens.map((o) => o[1]).join("");
  return /* @__PURE__ */ e("div", { className: x.code, children: /* @__PURE__ */ s("section", { className: x.codeBlock, "aria-label": `${t.title === "Source code" ? t.lang : t.title} source code`, children: [
    /* @__PURE__ */ s("header", { className: x.codeHeader, children: [
      /* @__PURE__ */ s("div", { className: x.codeFile, children: [
        /* @__PURE__ */ e(B, { name: "file-code-corner" }),
        /* @__PURE__ */ s("span", { className: x.filename, children: [
          /* @__PURE__ */ e("span", { "aria-hidden": "true", children: t.title }),
          /* @__PURE__ */ e("span", { className: x.srOnly, children: t.title })
        ] }),
        /* @__PURE__ */ e("span", { className: x.language, children: t.lang })
      ] }),
      /* @__PURE__ */ e(qt, { label: "Copy code", text: n })
    ] }),
    /* @__PURE__ */ e("pre", { className: x.pre, tabIndex: 0, "aria-label": "Selectable source code", children: /* @__PURE__ */ e("code", { children: t.tokens.map(
      ([o, a], c) => o ? /* @__PURE__ */ e("span", { className: x[o], children: a }, c) : a
    ) }) })
  ] }) });
}
function qt({ label: t, text: n, plain: o }) {
  const [a, c] = L("idle"), f = T(0);
  J(() => () => clearTimeout(f.current), []);
  const d = async () => {
    let p = !0;
    try {
      await navigator.clipboard.writeText(n);
    } catch {
      p = !1;
    }
    c(p ? "copied" : "failed"), clearTimeout(f.current), f.current = window.setTimeout(() => c("idle"), 1600);
  }, _ = a === "copied" ? "Copied" : a === "failed" ? "Failed" : t;
  return /* @__PURE__ */ s(U, { children: [
    /* @__PURE__ */ s("button", { type: "button", className: `${x.copy}${o ? ` ${x.copyPlain}` : ""}`, "aria-label": t, "data-copy-state": a, onClick: d, children: [
      /* @__PURE__ */ e("span", { className: x.copyGlyph, "aria-hidden": "true", children: /* @__PURE__ */ e(B, { name: a === "copied" ? "check" : "copy" }) }),
      /* @__PURE__ */ e("span", { className: x.copyWord, "aria-hidden": "true", children: _ })
    ] }),
    /* @__PURE__ */ e("span", { className: x.srOnly, role: "status", "aria-live": "polite", children: a === "idle" ? "" : `${t}: ${_}` })
  ] });
}
function cc({ id: t, tree: n, value: o, onChange: a, onEnter: c, onDown: f }) {
  const d = T(null);
  return /* @__PURE__ */ s("div", { className: x.field, children: [
    /* @__PURE__ */ e("label", { className: x.srOnly, htmlFor: t, children: "Search docs" }),
    /* @__PURE__ */ s("div", { className: x.fieldShell, children: [
      /* @__PURE__ */ e(B, { name: "search", size: 18, strokeWidth: 2 }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: d,
          id: t,
          className: x.input,
          type: "search",
          placeholder: "Search docs",
          "aria-controls": n,
          autoComplete: "off",
          value: o,
          onChange: (_) => a(_.target.value),
          onKeyDown: (_) => {
            _.key === "Enter" ? (_.preventDefault(), c()) : _.key === "Escape" && o ? (_.preventDefault(), a("")) : _.key === "ArrowDown" && (_.preventDefault(), f());
          }
        }
      ),
      /* @__PURE__ */ e("span", { className: x.clearSlot, children: o && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: x.clear,
          "aria-label": "Clear search",
          onClick: () => {
            a(""), d.current?.focus();
          },
          children: /* @__PURE__ */ e(B, { name: "x", strokeWidth: 2 })
        }
      ) })
    ] })
  ] });
}
function lc({ id: t, current: n, open: o, rail: a, matches: c, version: f, shut: d, query: _, reduced: p, onOpen: h, onToggle: l, onExpand: v, onClear: u }) {
  const g = T(null), w = (C) => {
    const N = [...g.current?.querySelectorAll("[data-nav-item]") ?? []].filter((b) => !b.closest("[inert]")), A = N.indexOf(document.activeElement);
    if (A < 0) return;
    const i = N[A], m = i.dataset.group;
    let r;
    if (C.key === "ArrowDown") r = N[A + 1];
    else if (C.key === "ArrowUp") r = N[A - 1];
    else if (C.key === "Home") r = N[0];
    else if (C.key === "End") r = N[N.length - 1];
    else if (C.key === "ArrowLeft")
      m && i.getAttribute("aria-expanded") === "true" ? l(m, !1) : m || (r = i.closest("[data-group-wrap]")?.querySelector("[data-group]") ?? void 0);
    else if (C.key === "ArrowRight")
      m && i.getAttribute("aria-expanded") === "false" ? l(m, !0) : m && (r = N[A + 1]);
    else return;
    C.preventDefault(), r?.focus();
  };
  return c && c.length === 0 ? /* @__PURE__ */ e("nav", { ref: g, className: x.nav, id: t, "aria-label": "Documentation", children: /* @__PURE__ */ s("div", { className: x.empty, children: [
    /* @__PURE__ */ s("p", { children: [
      "No pages match “",
      _.trim(),
      "”"
    ] }),
    /* @__PURE__ */ e("span", { children: "Check the spelling, or try a broader word like orders or refunds." }),
    /* @__PURE__ */ e("button", { type: "button", className: x.secondary, onClick: u, children: "Clear search" })
  ] }) }) : /* @__PURE__ */ e("nav", { ref: g, className: x.nav, id: t, "aria-label": "Documentation", onKeyDown: w, children: Oe.map((C) => {
    const N = (c ? C.pages.filter((m) => c.some((r) => r.page === m.id)) : C.pages).filter((m) => Pe(m, f));
    if (c && N.length === 0) return null;
    const A = C.pages.some((m) => m.id === n), i = c ? !d[C.id] : !!o[C.id];
    return /* @__PURE__ */ e(
      pc,
      {
        id: `${t}-${C.id}`,
        group: C.id,
        title: C.title,
        icon: C.icon,
        expanded: i && !a,
        lit: A && (!i || a),
        rail: a,
        reduced: p,
        onToggle: () => {
          a ? (v(), l(C.id, !0)) : l(C.id);
        },
        children: N.map((m) => {
          const r = c?.find((b) => b.page === m.id);
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ s("button", { type: "button", className: x.page, "data-nav-item": "true", "data-page": m.id, "aria-current": n === m.id ? "page" : void 0, onClick: () => h(m.id), children: [
            n === m.id && /* @__PURE__ */ e("span", { className: x.pageHighlight }),
            /* @__PURE__ */ s("span", { className: x.pageText, children: [
              /* @__PURE__ */ e("span", { className: x.pageTitle, children: /* @__PURE__ */ e(St, { text: m.title, query: _ }) }),
              r?.section && /* @__PURE__ */ e("span", { className: x.pageSection, children: /* @__PURE__ */ e(St, { text: r.section, query: _ }) })
            ] }),
            m.isNew && /* @__PURE__ */ e(Tt, { tone: "info", children: "New" })
          ] }) }, m.id);
        })
      },
      C.id
    );
  }) });
}
function St({ text: t, query: n }) {
  const o = n.trim(), a = o ? t.toLowerCase().indexOf(o.toLowerCase()) : -1;
  return a < 0 ? /* @__PURE__ */ e(U, { children: t }) : /* @__PURE__ */ s(U, { children: [
    t.slice(0, a),
    /* @__PURE__ */ e("mark", { className: x.mark, children: t.slice(a, a + o.length) }),
    t.slice(a + o.length)
  ] });
}
function pc({ id: t, group: n, title: o, icon: a, expanded: c, lit: f, rail: d, reduced: _, onToggle: p, children: h }) {
  const l = T(null), [v, u] = L(c);
  return c && !v && u(!0), Ze(l, c, _, 420, (g) => !g && u(!1)), /* @__PURE__ */ s("div", { className: x.groupInner, "data-group-wrap": "", children: [
    /* @__PURE__ */ e(ae, { label: o, enabled: d, children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: x.groupButton,
        "data-nav-item": "true",
        "data-group": n,
        "aria-expanded": c,
        "aria-controls": c ? t : void 0,
        onClick: p,
        children: [
          f && /* @__PURE__ */ e("span", { className: x.groupHighlight }),
          /* @__PURE__ */ e(B, { name: a, className: x.groupIcon }),
          /* @__PURE__ */ e("span", { className: x.groupLabel, children: o }),
          f && /* @__PURE__ */ s(U, { children: [
            /* @__PURE__ */ e("span", { className: x.activeDot }),
            /* @__PURE__ */ e("span", { className: x.srOnly, children: "Contains the current page" })
          ] }),
          /* @__PURE__ */ e(B, { name: "chevron-right", size: 14, className: x.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e("div", { ref: l, children: v && /* @__PURE__ */ e("ul", { className: x.pages, id: t, children: h }) })
  ] });
}
function dc({ ids: t, page: n, sections: o, active: a, reduced: c, onJump: f }) {
  const d = T(null), _ = T(null), [p, h] = L(!1), l = T(!1), v = o.find((u) => u.id === a) ?? o[0];
  return H(() => {
    const u = d.current?.querySelector(`[data-outline="${a}"]`), g = _.current;
    if (!u || !g) return;
    const w = u.offsetTop, C = u.offsetHeight;
    if (!l.current || c) {
      g.style.transform = w ? `translateY(${w}px)` : "none", g.style.height = `${C}px`, l.current = !0;
      return;
    }
    const N = getComputedStyle(g);
    g.animate([{ transform: N.transform, height: N.height }, { transform: `translateY(${w}px)`, height: `${C}px` }], { duration: 360, easing: Dt }), g.style.transform = w ? `translateY(${w}px)` : "none", g.style.height = `${C}px`;
  }, [a, n, c]), /* @__PURE__ */ s("div", { className: x.outline, children: [
    /* @__PURE__ */ s("button", { type: "button", className: x.outlineToggle, "aria-expanded": p, "aria-controls": `${t}-outline`, "aria-label": `On this page, ${v.title}`, onClick: () => h((u) => !u), children: [
      /* @__PURE__ */ e(B, { name: "table-of-contents" }),
      /* @__PURE__ */ e("span", { className: x.togglePrefix, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ e("span", { className: x.currentSection, "aria-hidden": "true", children: /* @__PURE__ */ e(le, { text: v.title, reduced: c }) }),
      /* @__PURE__ */ e(B, { name: "chevron-down", className: x.toggleChevron })
    ] }),
    /* @__PURE__ */ e("div", { className: x.outlinePanel, id: `${t}-outline`, "data-open": p, children: /* @__PURE__ */ s("nav", { className: x.outlineNav, "aria-label": "On this page", children: [
      /* @__PURE__ */ e("p", { className: x.outlineTitle, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ s("div", { ref: d, className: x.outlineBody, children: [
        /* @__PURE__ */ e("span", { ref: _, className: x.indicator, "aria-hidden": "true" }),
        /* @__PURE__ */ e("ol", { className: x.outlineList, children: o.map((u) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "a",
          {
            href: `#${t}-${n}-${u.id}`,
            "data-outline": u.id,
            "aria-current": u.id === a ? "location" : void 0,
            onClick: (g) => {
              g.preventDefault(), h(!1), f(u.id);
            },
            children: u.title
          }
        ) }, u.id)) })
      ] })
    ] }) })
  ] });
}
function uc({ version: t, reduced: n, onSelect: o }) {
  const a = fe(), c = T(null), f = T(null), [d, _] = L(!1), [p, h] = L();
  H(() => {
    const u = f.current, g = c.current;
    if (!d || !u || !g) return;
    h(getComputedStyle(g).colorScheme);
    const w = g.getBoundingClientRect();
    u.style.left = `${Math.round(w.right - u.offsetWidth)}px`, u.style.top = `${Math.round(w.bottom + 6)}px`, u.querySelector('[aria-checked="true"]')?.focus(), n || u.animate([{ opacity: 0, transform: "translateY(-4px) scale(0.97)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: Dt });
  }, [d, n]), J(() => {
    if (!d) return;
    const u = (g) => {
      !f.current?.contains(g.target) && !c.current?.contains(g.target) && _(!1);
    };
    return document.addEventListener("pointerdown", u), () => document.removeEventListener("pointerdown", u);
  }, [d]);
  const l = () => {
    _(!1), c.current?.focus();
  }, v = (u) => {
    const g = [...f.current?.querySelectorAll('[role="menuitemradio"]') ?? []], w = g.indexOf(document.activeElement);
    if (u.key === "ArrowDown") g[(w + 1) % g.length]?.focus();
    else if (u.key === "ArrowUp") g[w <= 0 ? g.length - 1 : w - 1]?.focus();
    else if (u.key === "Escape") l();
    else if (u.key === "Tab") _(!1);
    else if ((u.key === "Enter" || u.key === " ") && w >= 0) g[w].click();
    else return;
    u.key !== "Tab" && u.preventDefault();
  };
  return /* @__PURE__ */ s("div", { role: "group", "aria-label": "Documentation version", children: [
    /* @__PURE__ */ s("button", { ref: c, type: "button", className: x.versionTrigger, "aria-haspopup": "menu", "aria-expanded": d, "aria-controls": d ? a : void 0, onClick: () => _((u) => !u), children: [
      /* @__PURE__ */ e("span", { className: x.versionLabel, children: /* @__PURE__ */ e(le, { text: t, reduced: n }) }),
      /* @__PURE__ */ e(B, { name: "chevron-down", size: 15, strokeWidth: 1.8, className: x.versionChevron })
    ] }),
    d && Ee(
      /* @__PURE__ */ e("div", { ref: f, id: a, className: x.menu, role: "menu", "aria-label": "Documentation version", tabIndex: -1, style: { colorScheme: p }, onKeyDown: v, children: et.map((u) => /* @__PURE__ */ s(
        "div",
        {
          role: "menuitemradio",
          "aria-checked": u === t,
          tabIndex: -1,
          className: x.menuItem,
          onPointerMove: (g) => g.currentTarget.focus(),
          onClick: () => {
            l(), u !== t && o(u);
          },
          children: [
            /* @__PURE__ */ e("span", { children: u }),
            u === t && /* @__PURE__ */ e(B, { name: "check" })
          ]
        },
        u
      )) }),
      document.body
    )
  ] });
}
const vc = [
  { id: "sidebar-rail", label: "App rail" },
  { id: "workspace-sidebar", label: "Workspace" },
  { id: "inbox-sidebar", label: "Inbox" },
  { id: "docs-sidebar", label: "Docs" }
];
export {
  bc as DocsSidebar,
  _c as InboxSidebar,
  vc as SIDEBAR_VARIANTS,
  yc as SidebarRail,
  gc as WorkspaceSidebar
};
