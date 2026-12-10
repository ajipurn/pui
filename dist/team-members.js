import "./team-members.css";
import { jsxs as _, jsx as o, Fragment as pt } from "react/jsx-runtime";
import { useState as F, useEffect as dt, useRef as x, useLayoutEffect as B, forwardRef as Ft, useId as ut, useReducer as qt } from "react";
import { createPortal as Ht } from "react-dom";
const I = "cubic-bezier(0.22, 1, 0.36, 1)";
function lt(t) {
  const e = 7.5 / t, s = [], r = 48;
  for (let l = 0; l <= r; l++) {
    const p = e * l / r, f = l === r ? 1 : 1 - (1 + t * p) * Math.exp(-t * p);
    s.push(f.toFixed(4));
  }
  return { easing: `linear(${s.join(", ")})`, duration: Math.round(e * 1e3) };
}
const W = lt(17), Rt = lt(16), zt = lt(20), vt = lt(11), Pt = 17.5, jt = 2 * Pt, _t = 1 / 240;
class Mt {
  constructor(e, s = 1e-3) {
    this.x = e, this.eps = s, this.target = e;
  }
  x;
  eps;
  v = 0;
  target;
  snap(e = this.target) {
    this.x = this.target = e, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(e) {
    for (let s = Math.min(e, 0.064); s > 1e-9; s -= _t) {
      const r = Math.min(_t, s);
      this.v += (-306.25 * (this.x - this.target) - jt * this.v) * r, this.x += this.v * r;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class Tt {
  constructor(e) {
    this.frame = e;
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
  run = (e) => {
    const s = Math.max(0, (e - this.last) / 1e3);
    this.last = e, this.raf = 0, this.frame(s) && (this.raf = requestAnimationFrame(this.run));
  };
}
const xt = "(prefers-reduced-motion: reduce)";
function At() {
  const [t, e] = F(() => typeof matchMedia == "function" && matchMedia(xt).matches);
  return dt(() => {
    const s = matchMedia(xt), r = () => e(s.matches);
    return r(), s.addEventListener("change", r), () => s.removeEventListener("change", r);
  }, []), t;
}
function Et(t) {
  const e = x(t);
  return e.current = t, e;
}
function Yt(t, e = 6, s = "ease") {
  const r = { opacity: 0, filter: "blur(4px)" }, l = { opacity: 1, filter: "blur(0px)" };
  if (s === "ease") {
    t.animate([{ ...r, transform: `translateY(${e}px)` }, { ...l, transform: "none" }], { duration: 150, easing: I });
    return;
  }
  t.animate([r, l], { duration: 130, easing: I }), t.animate([{ transform: `translateY(${e}px)` }, { transform: "none" }], Rt);
}
function Vt(t, e = -4, s = 4) {
  return t.animate(
    [
      { opacity: 1, filter: "blur(0px)", transform: "none" },
      { opacity: 0, filter: `blur(${s}px)`, transform: `translateY(${e}px)` }
    ],
    { duration: 120, easing: I, fill: "forwards" }
  ).finished;
}
const Wt = "_counter_hku8e_1", Kt = "_value_hku8e_7", Jt = "_symbol_hku8e_14", Xt = "_column_hku8e_20", Qt = "_sizer_hku8e_28", Zt = "_glyph_hku8e_32", te = "_next_hku8e_38", ee = "_srOnly_hku8e_42", Y = {
  counter: Wt,
  value: Kt,
  symbol: Jt,
  column: Xt,
  sizer: Qt,
  glyph: Zt,
  next: te,
  srOnly: ee
}, oe = /^([^\d]*)(\d+)(?:\.(\d+))?(.*)$/;
function wt(t) {
  const e = oe.exec(t);
  if (!e) return [{ key: "text", digit: !1, char: t }];
  const [, s, r, l = "", p] = e, f = [];
  return s && f.push({ key: "prefix", digit: !1, char: s }), [...r].forEach((y, n) => f.push({ key: `i${r.length - 1 - n}`, digit: !0, char: y })), l && f.push({ key: "dot", digit: !1, char: "." }), [...l].forEach((y, n) => f.push({ key: `f${n}`, digit: !0, char: y })), p && f.push({ key: "suffix", digit: !1, char: p }), f;
}
const bt = (t) => parseFloat(t.replace("−", "-").replace(/[^\d.-]/g, "")) || 0;
function se(t, e) {
  const s = wt(t), r = wt(e), l = (c, g) => {
    const d = c.find((w) => w.key === g);
    return d ? +d.char : null;
  }, p = (c) => r.find((g) => g.key === c) ?? s.find((g) => g.key === c), f = (c, g) => c.filter((d) => d.key[0] === g).length, y = Math.max(f(s, "i"), f(r, "i")), n = Math.max(f(s, "f"), f(r, "f")), h = [], a = (c) => {
    const g = p(c);
    g && h.push({ ...g, from: null, to: null });
  }, k = (c) => {
    const g = l(s, c), d = l(r, c);
    h.push({ key: c, digit: !0, char: String(d ?? g), from: g, to: d });
  };
  a("text"), a("prefix");
  for (let c = y - 1; c >= 0; c--) k(`i${c}`);
  n && a("dot");
  for (let c = 0; c < n; c++) k(`f${c}`);
  return a("suffix"), h;
}
const St = (t) => String((t % 10 + 10) % 10);
function ft({ value: t, reduced: e }) {
  const s = t.replace(/ /g, " "), [r, l] = F(s), p = se(r, s), f = x(/* @__PURE__ */ new Map()), y = x(() => {
  }), n = x(() => {
  }), h = x(null);
  if (!h.current) {
    const a = new Mt(1, 5e-4), k = new Tt((c) => (a.step(c), y.current(), a.resting ? (n.current(), !1) : !0));
    h.current = { p: a, ticker: k };
  }
  return y.current = () => {
    const a = h.current.p.x, k = bt(s) >= bt(r);
    for (const c of p) {
      const g = f.current.get(c.key);
      if (!g || !c.digit) continue;
      const [d, w, $] = g.children;
      if (c.from === null || c.to === null) {
        const T = c.from === null ? a : 1 - a;
        w.textContent = String(c.to ?? c.from), $.textContent = "", g.style.width = T < 1 ? `${d.offsetWidth * T}px` : "", g.style.opacity = T < 1 ? String(T * T) : "";
        continue;
      }
      let M = c.to;
      k && M < c.from && (M += 10), !k && M > c.from && (M -= 10);
      const N = c.from + (M - c.from) * a, O = Math.floor(N + 1e-9), b = Math.min(1, Math.max(0, N - O));
      if (w.textContent = St(O), $.textContent = b > 0 ? St(O + 1) : "", b === 0) {
        w.style.cssText = $.style.cssText = "";
        continue;
      }
      w.style.cssText = `transform: translateY(${-b}em); opacity: ${1 - b}; filter: blur(${(2 * b).toFixed(2)}px)`, $.style.cssText = `transform: translateY(${1 - b}em); opacity: ${b}; filter: blur(${(2 * (1 - b)).toFixed(2)}px)`;
    }
  }, n.current = () => {
    r !== s && l(s);
  }, B(() => {
    const a = h.current;
    if (r === s) {
      a.ticker.stop(), a.p.snap(1), y.current();
      return;
    }
    if (e) {
      l(s);
      return;
    }
    a.p.snap(0), a.p.target = 1, y.current(), a.ticker.kick();
  }, [r, s, e]), B(() => () => h.current?.ticker.stop(), []), /* @__PURE__ */ _("span", { className: Y.counter, children: [
    /* @__PURE__ */ o("span", { className: Y.srOnly, children: s }),
    /* @__PURE__ */ o("span", { className: Y.value, "aria-hidden": "true", children: p.map(
      (a) => a.digit ? /* @__PURE__ */ _(
        "span",
        {
          className: Y.column,
          ref: (k) => {
            k ? f.current.set(a.key, k) : f.current.delete(a.key);
          },
          children: [
            /* @__PURE__ */ o("span", { className: Y.sizer, children: "0" }),
            /* @__PURE__ */ o("span", { className: Y.glyph }),
            /* @__PURE__ */ o("span", { className: `${Y.glyph} ${Y.next}` })
          ]
        },
        a.key
      ) : /* @__PURE__ */ o("span", { className: Y.symbol, children: a.char }, a.key)
    ) })
  ] });
}
const ce = "_button_1c8v6_2", re = "_sm_1c8v6_29", ae = "_primary_1c8v6_39", ne = "_secondary_1c8v6_45", ie = "_danger_1c8v6_51", pe = "_ghost_1c8v6_57", le = "_labelSlot_1c8v6_103", fe = "_loadingLabel_1c8v6_112", de = "_labelContent_1c8v6_116", ue = "_labelPhase_1c8v6_122", ye = "_fading_1c8v6_129", he = "_loader_1c8v6_134", me = "_spinner_1c8v6_145", ge = "_spin_1c8v6_145", H = {
  button: ce,
  sm: re,
  primary: ae,
  secondary: ne,
  danger: ie,
  ghost: pe,
  labelSlot: le,
  loadingLabel: fe,
  labelContent: de,
  labelPhase: ue,
  fading: ye,
  loader: he,
  spinner: me,
  spin: ge
}, X = Ft(function({ variant: e = "secondary", busy: s = !1, labelKey: r, className: l, children: p, type: f = "button", onClick: y, ...n }, h) {
  const a = x(null), k = x(null), c = x(null), g = x(null), d = x(null), w = At(), $ = Et(w), M = r ?? (typeof p == "string" ? p : ""), N = x({ key: M, html: "", busy: s });
  B(() => {
    const b = k.current, T = c.current;
    if (!b || !T) return;
    const A = () => T.getBoundingClientRect().width, E = new Mt(A(), 0.01);
    b.style.width = `${E.x}px`;
    const m = new Tt((R) => (E.step(R), b.style.width = `${E.x}px`, !E.resting)), G = new ResizeObserver(() => {
      const R = A();
      Math.abs(R - E.target) < 0.25 || ($.current ? (E.snap(R), b.style.width = `${R}px`) : (E.target = R, m.kick()));
    });
    return G.observe(T), () => {
      G.disconnect(), m.stop();
    };
  }, [$]), B(() => {
    const b = g.current, T = c.current, A = N.current;
    if (N.current = { key: M, html: b?.innerHTML ?? "", busy: s }, w) return;
    s && !A.busy && d.current && (d.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: I }), d.current.animate([{ transform: "scale(0.7)" }, { transform: "none" }], zt));
    const E = d.current;
    if (!s && A.busy && E && a.current && !E.isConnected && (a.current.appendChild(E), E.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(0.8)" }], {
      duration: 120,
      easing: I,
      fill: "forwards"
    }).onfinish = () => E.remove()), !b || !T || A.key === M || !A.html) return;
    const m = document.createElement("span");
    m.className = `${H.labelPhase} ${H.fading}`, m.setAttribute("aria-hidden", "true"), m.innerHTML = A.html, T.appendChild(m), m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: I, fill: "forwards" }).onfinish = () => m.remove(), b.animate(
      [
        { opacity: 0, transform: "translateY(2px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 200, easing: I }
    );
  });
  const O = [H.button, H[e], H.sm, l].filter(Boolean).join(" ");
  return /* @__PURE__ */ _(
    "button",
    {
      ref: (b) => {
        a.current = b, typeof h == "function" ? h(b) : h && (h.current = b);
      },
      type: f,
      className: O,
      "aria-busy": s || void 0,
      "aria-disabled": s || void 0,
      onClick: (b) => {
        if (s) {
          b.preventDefault();
          return;
        }
        y?.(b);
      },
      ...n,
      children: [
        s && /* @__PURE__ */ o(
          "span",
          {
            ref: (b) => {
              b && (d.current = b);
            },
            className: H.loader,
            "aria-hidden": "true",
            children: /* @__PURE__ */ o("span", { className: H.spinner })
          }
        ),
        /* @__PURE__ */ o("span", { ref: k, className: s ? `${H.labelSlot} ${H.loadingLabel}` : H.labelSlot, children: /* @__PURE__ */ o("span", { ref: c, className: H.labelContent, children: /* @__PURE__ */ o("span", { ref: g, className: H.labelPhase, children: p }) }) })
      ]
    }
  );
}), et = ({ size: t, stroke: e = 2, children: s }) => /* @__PURE__ */ o(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: e,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: s
  }
), ve = () => /* @__PURE__ */ o(et, { size: 14, stroke: 1.75, children: /* @__PURE__ */ o("path", { d: "m6 9 6 6 6-6" }) }), It = ({ size: t = 16 }) => /* @__PURE__ */ o(et, { size: t, children: /* @__PURE__ */ o("path", { d: "M20 6 9 17l-5-5" }) }), Bt = ({ size: t }) => /* @__PURE__ */ _(et, { size: t, children: [
  /* @__PURE__ */ o("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ o("path", { d: "m6 6 12 12" })
] }), _e = () => /* @__PURE__ */ _(et, { size: 16, stroke: 1.75, children: [
  /* @__PURE__ */ o("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
  /* @__PURE__ */ o("circle", { cx: "9", cy: "7", r: "4" }),
  /* @__PURE__ */ o("line", { x1: "22", x2: "16", y1: "11", y2: "11" })
] }), xe = () => /* @__PURE__ */ _(et, { size: 18, children: [
  /* @__PURE__ */ o("path", { d: "m21 21-4.34-4.34" }),
  /* @__PURE__ */ o("circle", { cx: "11", cy: "11", r: "8" })
] }), we = () => /* @__PURE__ */ _(et, { size: 14, stroke: 1.75, children: [
  /* @__PURE__ */ o("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ o("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ o("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), be = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='51.5'%20cy='90.5'%20r='98.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fd7d63'/%3e%3cstop%20offset='0.15'%20stop-color='%23fd7d63'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fd7d63'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fd7d63'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fd7d63'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fd7d63'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fd7d63'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fd7d63'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='39.4'%20cy='42.6'%20r='83.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ffc552'/%3e%3cstop%20offset='0.15'%20stop-color='%23ffc552'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ffc552'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ffc552'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ffc552'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ffc552'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ffc552'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ffc552'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='34.1'%20cy='103.1'%20r='75.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2380f545'/%3e%3cstop%20offset='0.15'%20stop-color='%2380f545'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2380f545'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2380f545'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2380f545'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2380f545'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2380f545'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2380f545'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='97.8'%20cy='13.1'%20r='75.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2380f545'/%3e%3cstop%20offset='0.15'%20stop-color='%2380f545'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2380f545'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2380f545'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2380f545'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2380f545'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2380f545'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2380f545'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='28.8'%20cy='58.6'%20r='70.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23daf16c'/%3e%3cstop%20offset='0.15'%20stop-color='%23daf16c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23daf16c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23daf16c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23daf16c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23daf16c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23daf16c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23daf16c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='61.3'%20cy='48.1'%20r='60.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23daf16c'/%3e%3cstop%20offset='0.15'%20stop-color='%23daf16c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23daf16c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23daf16c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23daf16c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23daf16c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23daf16c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23daf16c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='48.6'%20cy='75.3'%20r='53.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fd7d63'/%3e%3cstop%20offset='0.15'%20stop-color='%23fd7d63'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fd7d63'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fd7d63'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fd7d63'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fd7d63'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fd7d63'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fd7d63'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='17.7'%20cy='66.4'%20r='46.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ffc552'/%3e%3cstop%20offset='0.15'%20stop-color='%23ffc552'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ffc552'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ffc552'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ffc552'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ffc552'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ffc552'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ffc552'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='106.5'%20cy='62.7'%20r='45'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ffc552'/%3e%3cstop%20offset='0.15'%20stop-color='%23ffc552'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ffc552'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ffc552'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ffc552'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ffc552'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ffc552'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ffc552'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='44.6'%20cy='45.2'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23ffc552'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", Se = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='42.2'%20cy='62.8'%20r='97.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='48.6'%20cy='68'%20r='89.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='112.4'%20cy='78.4'%20r='87.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='39.4'%20cy='66.3'%20r='75.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='57'%20cy='19.6'%20r='68'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='37.6'%20cy='50'%20r='67.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='46.6'%20cy='25.9'%20r='63.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='47.5'%20cy='15.8'%20r='63.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='75.7'%20cy='39.1'%20r='53.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='94.4'%20cy='47.2'%20r='46.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s10'%20cx='37.2'%20cy='25.5'%20r='45.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='35'%20cy='40.3'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23ee6019'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s10)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", ke = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='44.3'%20cy='74.9'%20r='100.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e366ef'/%3e%3cstop%20offset='0.15'%20stop-color='%23e366ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e366ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e366ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e366ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e366ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e366ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e366ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='68.9'%20cy='51.3'%20r='90.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233aea2a'/%3e%3cstop%20offset='0.15'%20stop-color='%233aea2a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233aea2a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233aea2a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233aea2a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233aea2a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233aea2a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233aea2a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='37.7'%20cy='47.2'%20r='87.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233aea2a'/%3e%3cstop%20offset='0.15'%20stop-color='%233aea2a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233aea2a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233aea2a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233aea2a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233aea2a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233aea2a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233aea2a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='60'%20cy='32.3'%20r='79.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e366ef'/%3e%3cstop%20offset='0.15'%20stop-color='%23e366ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e366ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e366ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e366ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e366ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e366ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e366ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='28.8'%20cy='99.2'%20r='79.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f26cd0'/%3e%3cstop%20offset='0.15'%20stop-color='%23f26cd0'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f26cd0'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f26cd0'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f26cd0'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f26cd0'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f26cd0'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f26cd0'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='36'%20cy='2.7'%20r='71.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233aea2a'/%3e%3cstop%20offset='0.15'%20stop-color='%233aea2a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233aea2a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233aea2a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233aea2a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233aea2a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233aea2a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233aea2a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='52.4'%20cy='9.7'%20r='69.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f26cd0'/%3e%3cstop%20offset='0.15'%20stop-color='%23f26cd0'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f26cd0'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f26cd0'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f26cd0'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f26cd0'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f26cd0'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f26cd0'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='14'%20cy='40.6'%20r='67.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2374eb92'/%3e%3cstop%20offset='0.15'%20stop-color='%2374eb92'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2374eb92'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2374eb92'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2374eb92'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2374eb92'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2374eb92'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2374eb92'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='65.9'%20cy='8.2'%20r='65.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2374eb92'/%3e%3cstop%20offset='0.15'%20stop-color='%2374eb92'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2374eb92'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2374eb92'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2374eb92'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2374eb92'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2374eb92'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2374eb92'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='76.9'%20cy='59.4'%20r='58'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e366ef'/%3e%3cstop%20offset='0.15'%20stop-color='%23e366ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e366ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e366ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e366ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e366ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e366ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e366ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s10'%20cx='73.6'%20cy='93.4'%20r='57'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f26cd0'/%3e%3cstop%20offset='0.15'%20stop-color='%23f26cd0'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f26cd0'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f26cd0'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f26cd0'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f26cd0'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f26cd0'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f26cd0'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='48.6'%20cy='24.2'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23e366ef'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s10)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", $e = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='58.1'%20cy='-12.7'%20r='78.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f944e3'/%3e%3cstop%20offset='0.15'%20stop-color='%23f944e3'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f944e3'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f944e3'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f944e3'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f944e3'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f944e3'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f944e3'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='57.6'%20cy='46'%20r='72.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='38.8'%20cy='68'%20r='70.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f944e3'/%3e%3cstop%20offset='0.15'%20stop-color='%23f944e3'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f944e3'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f944e3'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f944e3'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f944e3'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f944e3'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f944e3'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='35.2'%20cy='56.6'%20r='69.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e86553'/%3e%3cstop%20offset='0.15'%20stop-color='%23e86553'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e86553'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e86553'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e86553'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e86553'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e86553'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e86553'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='16.8'%20cy='52.4'%20r='66.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='94.3'%20cy='40.6'%20r='63.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e86553'/%3e%3cstop%20offset='0.15'%20stop-color='%23e86553'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e86553'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e86553'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e86553'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e86553'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e86553'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e86553'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='79.5'%20cy='35.7'%20r='59.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f944e3'/%3e%3cstop%20offset='0.15'%20stop-color='%23f944e3'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f944e3'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f944e3'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f944e3'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f944e3'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f944e3'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f944e3'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='17.6'%20cy='1.2'%20r='55.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='8.5'%20cy='99'%20r='44.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2341f0af'/%3e%3cstop%20offset='0.15'%20stop-color='%2341f0af'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2341f0af'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2341f0af'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2341f0af'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2341f0af'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2341f0af'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2341f0af'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='61.3'%20cy='54.8'%20r='43.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e86553'/%3e%3cstop%20offset='0.15'%20stop-color='%23e86553'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e86553'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e86553'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e86553'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e86553'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e86553'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e86553'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='41.7'%20cy='36.9'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%2341f0af'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", Ue = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='39'%20cy='-1.4'%20r='95.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23eca45c'/%3e%3cstop%20offset='0.15'%20stop-color='%23eca45c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23eca45c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23eca45c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23eca45c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23eca45c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23eca45c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23eca45c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='6.5'%20cy='59.7'%20r='89.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233153fe'/%3e%3cstop%20offset='0.15'%20stop-color='%233153fe'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233153fe'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233153fe'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233153fe'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233153fe'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233153fe'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233153fe'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='66'%20cy='48.1'%20r='84.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f3dd70'/%3e%3cstop%20offset='0.15'%20stop-color='%23f3dd70'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f3dd70'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f3dd70'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f3dd70'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f3dd70'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f3dd70'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f3dd70'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='64.3'%20cy='28.4'%20r='82.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233f96ed'/%3e%3cstop%20offset='0.15'%20stop-color='%233f96ed'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233f96ed'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233f96ed'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233f96ed'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233f96ed'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233f96ed'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233f96ed'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='58.9'%20cy='86.8'%20r='73.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233f96ed'/%3e%3cstop%20offset='0.15'%20stop-color='%233f96ed'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233f96ed'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233f96ed'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233f96ed'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233f96ed'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233f96ed'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233f96ed'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='75.7'%20cy='63.5'%20r='64.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233153fe'/%3e%3cstop%20offset='0.15'%20stop-color='%233153fe'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233153fe'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233153fe'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233153fe'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233153fe'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233153fe'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233153fe'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='57.6'%20cy='60.3'%20r='51.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233f96ed'/%3e%3cstop%20offset='0.15'%20stop-color='%233f96ed'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%233f96ed'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%233f96ed'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%233f96ed'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%233f96ed'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%233f96ed'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%233f96ed'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='30.4'%20cy='23.4'%20r='49.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23eca45c'/%3e%3cstop%20offset='0.15'%20stop-color='%23eca45c'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23eca45c'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23eca45c'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23eca45c'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23eca45c'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23eca45c'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23eca45c'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='67.2'%20cy='34.3'%20r='45.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f3dd70'/%3e%3cstop%20offset='0.15'%20stop-color='%23f3dd70'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f3dd70'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f3dd70'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f3dd70'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f3dd70'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f3dd70'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f3dd70'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='21.7'%20cy='32.3'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%233f96ed'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", J = [
  { value: "admin", label: "Admin", hint: "Manages members, billing, and settings" },
  { value: "member", label: "Member", hint: "Creates and edits projects" },
  { value: "viewer", label: "Viewer", hint: "Views and comments, no editing" }
], Ge = (t) => J.find((e) => e.value === t).label, yt = "Fieldnote", V = 10, Ne = [
  { id: "emma", name: "Emma Collins", email: "emma@fieldnote.example", photo: Se, role: "owner", active: "Active now", online: !0, you: !0 },
  { id: "ava", name: "Ava Mitchell", email: "ava@fieldnote.example", photo: be, role: "admin", active: "Active now", online: !0 },
  { id: "marcus", name: "Marcus Johnson", email: "marcus@fieldnote.example", photo: $e, role: "member", active: "Active 2 hours ago" },
  { id: "jasmine", name: "Jasmine Brooks", email: "jasmine@fieldnote.example", photo: ke, role: "member", active: "Active yesterday" },
  { id: "sofia", name: "Sofia Ramirez", email: "sofia@fieldnote.example", photo: Ue, role: "viewer", active: "Active Sep 14" }
], Ce = [
  { id: "jordan.blake@fieldnote.example", email: "jordan.blake@fieldnote.example", role: "member", sent: "Invited Sep 19" },
  { id: "priya.shah@harborline.studio", email: "priya.shah@harborline.studio", role: "viewer", sent: "Invited Sep 20" }
], Oe = "Separate addresses with commas or press Enter. Invites expire in 7 days", Re = "Changes apply right away", Me = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/, kt = (t) => Me.test(t);
function Te(t) {
  return t.split("@")[0].split(/[._+-]+/).filter(Boolean).slice(0, 2).map((e) => e[0].toUpperCase()).join("");
}
const $t = (t, e, s) => `${t} ${t === 1 ? e : s}`, Ut = (t) => t === "admin" ? "an admin" : `a ${t}`, q = {
  incomplete: (t) => `“${t}” is not a complete email address`,
  alreadyMember: (t) => `${t} is already a member`,
  alreadyInvited: (t) => `${t} already has a pending invite`,
  full: `All ${V} seats are taken`,
  fullWithChips: `All ${V} seats are taken. Remove someone or revoke an invite first`,
  overSeats: (t, e) => `${$t(t, "seat", "seats")} left. Remove ${$t(e, "address", "addresses")} to send`,
  sendLabel: (t) => t > 1 ? `Send ${t} invites` : "Send invite",
  invited: (t, e) => t.length === 1 ? `Invited ${t[0]} as ${Ut(e)}` : `Invited ${t.length} people as ${e}s`,
  chipRemoved: (t) => `Removed ${t} from the invite`,
  memberRemoved: (t) => `${t} was removed from ${yt}`,
  roleChanged: (t, e) => `${t} is now ${Ut(e)}`,
  resent: (t) => `Invite resent to ${t}`,
  revoked: (t) => `Invite to ${t} revoked`,
  noMembers: (t) => `No members match “${t}”`
}, Ae = "_frame_wyqga_2", Ee = "_track_wyqga_12", Ie = "_glyph_wyqga_17", Be = "_leaving_wyqga_22", Le = "_srOnly_wyqga_28", tt = {
  frame: Ae,
  track: Ee,
  glyph: Ie,
  leaving: Be,
  srOnly: Le
};
function Gt(t) {
  const e = /* @__PURE__ */ new Map();
  return [...t].map((s) => {
    const r = e.get(s) ?? 0;
    return e.set(s, r + 1), { char: s, key: `${s}${r}` };
  });
}
function De({ text: t, reduced: e }) {
  const s = x(null), r = x(null), l = x(null);
  return B(() => {
    const p = s.current, f = r.current;
    if (!p || !f) return;
    const y = [...f.querySelectorAll("[data-glyph]")], n = new Map(y.map((c) => [c.dataset.glyph, c.offsetLeft])), h = l.current;
    if (l.current = { text: t, width: f.offsetWidth, lefts: n }, !h || h.text === t || e) return;
    p.animate([{ width: `${h.width}px` }, { width: `${f.offsetWidth}px` }], W);
    let a = 0;
    for (const c of y) {
      const g = h.lefts.get(c.dataset.glyph);
      if (g !== void 0) {
        const d = g - c.offsetLeft;
        Math.abs(d) > 0.5 && c.animate([{ transform: `translateX(${d}px)` }, { transform: "none" }], W);
        continue;
      }
      c.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(0.14em) scale(0.8)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: 240, delay: 30 + a * 33, easing: I, fill: "backwards" }
      ), a++;
    }
    const k = new Set(y.map((c) => c.dataset.glyph));
    for (const { char: c, key: g } of Gt(h.text)) {
      if (k.has(g)) continue;
      const d = document.createElement("span");
      d.className = `${tt.glyph} ${tt.leaving}`, d.textContent = c, d.style.left = `${h.lefts.get(g) ?? 0}px`, f.appendChild(d), d.animate(
        [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-0.1em) scale(0.86)" }
        ],
        { duration: 150, easing: I, fill: "forwards" }
      ).onfinish = () => d.remove();
    }
  }, [t, e]), /* @__PURE__ */ _("span", { children: [
    /* @__PURE__ */ o("span", { className: tt.srOnly, children: t }),
    /* @__PURE__ */ o("span", { ref: s, className: tt.frame, "aria-hidden": "true", children: /* @__PURE__ */ o("span", { ref: r, className: tt.track, children: Gt(t).map((p) => /* @__PURE__ */ o("span", { "data-glyph": p.key, className: tt.glyph, children: p.char }, p.key)) }) })
  ] });
}
const Fe = "_roleTrigger_1h823_2", qe = "_roleField_1h823_26", He = "_roleChevron_1h823_60", ze = "_srOnly_1h823_78", Pe = "_layer_1h823_90", je = "_roleMenu_1h823_99", Ye = "_roleItem_1h823_130", Ve = "_roleItemText_1h823_146", We = "_roleHint_1h823_160", Ke = "_roleCheck_1h823_165", z = {
  roleTrigger: Fe,
  roleField: qe,
  roleChevron: He,
  srOnly: ze,
  layer: Pe,
  roleMenu: je,
  roleItem: Ye,
  roleItemText: Ve,
  roleHint: We,
  roleCheck: Ke
};
function Je(t) {
  const e = t.filter((l) => !!l), s = [], r = (l) => {
    for (const p of l.children)
      e.includes(p) || (e.some((f) => p.contains(f)) ? r(p) : !p.hasAttribute("aria-hidden") && !["SCRIPT", "STYLE"].includes(p.tagName) && (p.setAttribute("aria-hidden", "true"), s.push(p)));
  };
  return r(document.body), s;
}
function Lt({ value: t, onValueChange: e, field: s, disabled: r, reduced: l, layerClass: p, ...f }) {
  const y = ut(), [n, h] = F("closed"), [a, k] = F(0), c = x(null), g = x(null), d = x(null), w = x([]), $ = x({ text: "", at: 0 }), M = J.find((m) => m.value === t), N = n === "open", O = () => {
    r || (k(J.findIndex((m) => m.value === t)), h("open"));
  }, b = (m = !0) => {
    h((G) => G === "open" ? l ? "closed" : "closing" : G), m && c.current?.focus({ preventScroll: !0 });
  }, T = (m) => {
    const G = J[m];
    b(), G && G.value !== t && e(G.value);
  };
  B(() => {
    if (n === "closed") return;
    const m = () => {
      const G = c.current?.getBoundingClientRect(), R = g.current;
      if (!G || !R) return;
      const L = G.bottom + 6, D = G.top - 6 - R.offsetHeight, j = L + R.offsetHeight > innerHeight - 10 && D > 10, ot = Math.max(10, G.right - R.getBoundingClientRect().width);
      R.style.transform = `translate(${Math.round(ot)}px, ${Math.round(j ? D : L)}px)`, R.dataset.side = j ? "top" : "bottom", d.current?.setAttribute("data-side", j ? "top" : "bottom");
    };
    return m(), addEventListener("resize", m), addEventListener("scroll", m, !0), () => {
      removeEventListener("resize", m), removeEventListener("scroll", m, !0);
    };
  }, [n]), B(() => {
    n === "open" && (w.current[a]?.focus({ preventScroll: !0 }), !l && (d.current?.animate(
      [
        { opacity: 0, transform: "translateY(-6px) scale(0.97)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 200, easing: I }
    ), d.current?.querySelector(`.${z.roleCheck}`)?.animate(
      [
        { opacity: 0, transform: "scale(0.6)", filter: "blur(2px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" }
      ],
      { duration: 220, delay: 50, easing: I, fill: "backwards" }
    )));
  }, [n, l]), B(() => {
    if (n !== "closing") return;
    const m = d.current?.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-3px) scale(0.98)" }
      ],
      { duration: 120, easing: I, fill: "forwards" }
    );
    if (!m) return h("closed");
    m.onfinish = () => h((G) => G === "closing" ? "closed" : G);
  }, [n]), dt(() => {
    if (!N) return;
    const m = document.body, G = m.style.pointerEvents;
    m.style.pointerEvents = "none";
    const R = Je([g.current, ...document.querySelectorAll("[aria-live]")]), L = (D) => {
      g.current?.contains(D.target) || (D.preventDefault(), b());
    };
    return document.addEventListener("pointerdown", L, !0), () => {
      m.style.pointerEvents = G;
      for (const D of R) D.removeAttribute("aria-hidden");
      document.removeEventListener("pointerdown", L, !0);
    };
  }, [N]);
  const A = (m) => {
    const G = Math.max(0, Math.min(J.length - 1, m));
    k(G), w.current[G]?.focus({ preventScroll: !0 });
  }, E = (m) => {
    const R = {
      ArrowDown: () => A(a + 1),
      ArrowUp: () => A(a - 1),
      Home: () => A(0),
      End: () => A(J.length - 1),
      Enter: () => T(a),
      " ": () => T(a),
      Escape: () => b(),
      Tab: () => {
      }
    }[m.key];
    if (R) {
      m.preventDefault(), m.stopPropagation(), R();
      return;
    }
    if (m.key.length === 1 && /\S/.test(m.key)) {
      const L = performance.now();
      $.current = { text: (L - $.current.at < 1e3 ? $.current.text : "") + m.key.toLowerCase(), at: L };
      const D = J.findIndex((j) => j.label.toLowerCase().startsWith($.current.text));
      D >= 0 && A(D);
    }
  };
  return /* @__PURE__ */ _(pt, { children: [
    /* @__PURE__ */ _(
      "button",
      {
        ref: c,
        type: "button",
        role: "combobox",
        "aria-controls": N ? y : void 0,
        "aria-expanded": N,
        "aria-autocomplete": "none",
        "aria-label": f["aria-label"],
        dir: "ltr",
        "data-state": N ? "open" : "closed",
        "data-disabled": r ? "" : void 0,
        disabled: r,
        className: s ? `${z.roleTrigger} ${z.roleField}` : z.roleTrigger,
        onClick: () => N ? b() : O(),
        onKeyDown: (m) => {
          ["Enter", " ", "ArrowDown", "ArrowUp"].includes(m.key) && (m.preventDefault(), O());
        },
        children: [
          /* @__PURE__ */ o("span", { className: z.srOnly, children: /* @__PURE__ */ o("span", { style: { pointerEvents: "none" }, children: M.label }) }),
          /* @__PURE__ */ o("span", { "aria-hidden": "true", children: /* @__PURE__ */ o(De, { text: M.label, reduced: l }) }),
          /* @__PURE__ */ o("span", { "aria-hidden": "true", className: z.roleChevron, children: /* @__PURE__ */ o(ve, {}) })
        ]
      }
    ),
    n !== "closed" && Ht(
      /* @__PURE__ */ o("div", { ref: g, className: `${p} ${z.layer}`, dir: "ltr", children: /* @__PURE__ */ o(
        "div",
        {
          ref: d,
          id: y,
          role: "listbox",
          tabIndex: -1,
          dir: "ltr",
          "data-state": N ? "open" : "closed",
          "data-align": "end",
          className: z.roleMenu,
          onKeyDown: E,
          children: /* @__PURE__ */ o("div", { role: "presentation", children: J.map((m, G) => {
            const R = m.value === t;
            return /* @__PURE__ */ _(
              "div",
              {
                ref: (L) => {
                  w.current[G] = L;
                },
                role: "option",
                "aria-labelledby": `${y}-${m.value}`,
                "aria-selected": R && G === a,
                "data-state": R ? "checked" : "unchecked",
                "data-highlighted": G === a ? "" : void 0,
                tabIndex: -1,
                className: z.roleItem,
                onPointerMove: () => G !== a && A(G),
                onClick: () => T(G),
                children: [
                  /* @__PURE__ */ _("span", { className: z.roleItemText, children: [
                    /* @__PURE__ */ o("span", { id: `${y}-${m.value}`, children: m.label }),
                    /* @__PURE__ */ o("span", { className: z.roleHint, children: m.hint })
                  ] }),
                  R && /* @__PURE__ */ o("span", { "aria-hidden": "true", className: z.roleCheck, children: /* @__PURE__ */ o(It, {}) })
                ]
              },
              m.value
            );
          }) })
        }
      ) }),
      document.body
    )
  ] });
}
const Xe = "_tokens_1o0sn_2", Qe = "_block_1o0sn_40", Ze = "_srOnly_1o0sn_60", to = "_header_1o0sn_73", eo = "_heading_1o0sn_81", oo = "_seats_1o0sn_98", so = "_seatText_1o0sn_105", co = "_number_1o0sn_112", ro = "_seatTrack_1o0sn_118", ao = "_seatFill_1o0sn_126", no = "_invite_1o0sn_137", io = "_inviteLabel_1o0sn_143", po = "_inviteRow_1o0sn_150", lo = "_field_1o0sn_156", fo = "_fieldInner_1o0sn_179", uo = "_draft_1o0sn_189", yo = "_chip_1o0sn_212", ho = "_chipText_1o0sn_226", mo = "_chipRemove_1o0sn_233", go = "_ghost_1o0sn_274", vo = "_inviteActions_1o0sn_280", _o = "_messageSlot_1o0sn_286", xo = "_messageInner_1o0sn_290", wo = "_message_1o0sn_286", bo = "_lists_1o0sn_323", So = "_sectionHead_1o0sn_328", ko = "_list_1o0sn_323", $o = "_sectionTitle_1o0sn_341", Uo = "_count_1o0sn_353", Go = "_search_1o0sn_360", No = "_row_1o0sn_372", Co = "_emptyRow_1o0sn_373", Oo = "_rowInner_1o0sn_417", Ro = "_rowBody_1o0sn_425", Mo = "_view_1o0sn_430", To = "_identity_1o0sn_438", Ao = "_name_1o0sn_444", Eo = "_you_1o0sn_452", Io = "_detail_1o0sn_458", Bo = "_activeInline_1o0sn_466", Lo = "_active_1o0sn_466", Do = "_owner_1o0sn_475", Fo = "_spacer_1o0sn_481", qo = "_iconButton_1o0sn_485", Ho = "_confirm_1o0sn_491", zo = "_confirmActions_1o0sn_499", Po = "_pendingAvatar_1o0sn_504", jo = "_pendingBody_1o0sn_515", Yo = "_inviteEmail_1o0sn_524", Vo = "_pendingActions_1o0sn_536", Wo = "_empty_1o0sn_373", Ko = "_emptyLine_1o0sn_552", Jo = "_footer_1o0sn_561", Xo = "_status_1o0sn_571", Qo = "_swap_1o0sn_576", Zo = "_swapText_1o0sn_583", i = {
  tokens: Xe,
  block: Qe,
  srOnly: Ze,
  header: to,
  heading: eo,
  seats: oo,
  seatText: so,
  number: co,
  seatTrack: ro,
  seatFill: ao,
  invite: no,
  inviteLabel: io,
  inviteRow: po,
  field: lo,
  fieldInner: fo,
  draft: uo,
  chip: yo,
  chipText: ho,
  chipRemove: mo,
  ghost: go,
  inviteActions: vo,
  messageSlot: _o,
  messageInner: xo,
  message: wo,
  lists: bo,
  sectionHead: So,
  list: ko,
  sectionTitle: $o,
  count: Uo,
  search: Go,
  row: No,
  emptyRow: Co,
  rowInner: Oo,
  rowBody: Ro,
  view: Mo,
  identity: To,
  name: Ao,
  you: Eo,
  detail: Io,
  activeInline: Bo,
  active: Lo,
  owner: Do,
  spacer: Fo,
  iconButton: qo,
  confirm: Ho,
  confirmActions: zo,
  pendingAvatar: Po,
  pendingBody: jo,
  inviteEmail: Yo,
  pendingActions: Vo,
  empty: Wo,
  emptyLine: Ko,
  footer: Jo,
  status: Xo,
  swap: Qo,
  swapText: Zo
};
function ht(t, e, s, r = {}) {
  const l = x({
    key: e,
    node: null,
    box: { left: 0, top: 0, width: 0 }
  });
  B(() => {
    const p = t.current;
    if (!p) return;
    const f = p.querySelector(":scope > [data-swap]"), y = l.current, n = p.getBoundingClientRect(), h = f?.getBoundingClientRect();
    if (l.current = { key: e, node: f, box: h ? { left: h.left - n.left, top: h.top - n.top, width: h.width } : y.box }, y.key === e || s || !y.node || !f || y.node === f) return;
    const a = y.node;
    a.removeAttribute("data-swap"), a.setAttribute("aria-hidden", "true"), a.inert = !0, a.classList.add(i.ghost), Object.assign(a.style, { left: `${y.box.left}px`, top: `${y.box.top}px`, width: `${y.box.width}px` }), p.appendChild(a);
    const k = () => a.remove();
    Vt(a, r.fall, r.blurOut).then(k, k), Yt(f, r.rise, r.settle);
  }, [e, s, t, r.rise, r.fall, r.blurOut, r.settle]);
}
function Dt({ text: t, reduced: e, className: s, fadeBlur: r }) {
  const l = x(null);
  return ht(l, t, e, { rise: 5.4, fall: -4.2, blurOut: r }), /* @__PURE__ */ o("span", { ref: l, className: s ? `${i.swap} ${s}` : i.swap, "aria-hidden": "true", children: /* @__PURE__ */ o("span", { "data-swap": "", className: i.swapText, children: t }, t) });
}
function Nt(t, e, s) {
  const r = Et(s);
  B(() => {
    const l = t.current, p = e.current;
    if (!l || !p) return;
    let f = p.offsetHeight, y = null;
    const n = new ResizeObserver(() => {
      const h = p.offsetHeight;
      if (Math.abs(h - f) < 0.5) return;
      const a = y ? l.getBoundingClientRect().height : f;
      y?.cancel(), y = null, f = h, !r.current && (y = l.animate([{ height: `${a}px` }, { height: `${h}px` }], W), y.onfinish = () => y = null);
    });
    return n.observe(p), () => n.disconnect();
  }, [t, e, r]);
}
const ts = 700;
function es({ id: t, members: e, invites: s, seatsLeft: r, reduced: l, layerClass: p, onStatus: f, onInvited: y }) {
  const [n, h] = F([]), [a, k] = F(""), [c, g] = F(null), [d, w] = F("member"), [$, M] = F(!1), N = x(null), O = x(null), b = x(null), T = x(null), A = x(null), E = x(/* @__PURE__ */ new Map()), m = x(!1), G = n.length - r, R = r <= 0 ? n.length ? q.fullWithChips : q.full : G > 0 ? q.overSeats(r, G) : null, L = c ? "error" : R ? "warning" : "hint", D = c ?? R ?? Oe, j = n.length + (kt(a.trim().toLowerCase()) ? 1 : 0), ot = $ || G > 0 || n.length === 0 && !a.trim();
  Nt(O, b, l), Nt(T, A, l), ht(A, `${L}:${D}`, l), os(b, n, E, m, l);
  const st = (u, S) => {
    const C = u.trim().toLowerCase();
    if (!C) return { skip: !0 };
    if (!kt(C)) return { error: q.incomplete(u.trim()), keep: !0 };
    const P = e.find((Z) => Z.email === C);
    return P ? { error: q.alreadyMember(P.name), keep: !1 } : s.some((Z) => Z.email === C) ? { error: q.alreadyInvited(C), keep: !1 } : S.includes(C) ? { skip: !0 } : { email: C };
  }, Q = (u = a) => {
    const S = st(u, n);
    if ("error" in S)
      return g(S.error), S.keep || k(""), null;
    if (k(""), g(null), "skip" in S) return n;
    const C = [...n, S.email];
    return h(C), C;
  }, at = (u) => {
    h((S) => S.filter((C) => C !== u)), g(null), f(q.chipRemoved(u));
  }, ct = () => {
    if ($) return;
    const u = a.trim() ? Q() : n;
    !u || u.length === 0 || u.length > r || (M(!0), window.setTimeout(() => {
      const S = /* @__PURE__ */ new Map();
      for (const C of u) {
        const P = E.current.get(C);
        P?.isConnected && S.set(C, P.getBoundingClientRect());
      }
      m.current = !0, h([]), M(!1), y(u, d, S), N.current?.focus({ preventScroll: !0 });
    }, ts));
  }, v = (u) => {
    if ($) {
      u.key === "Enter" && u.preventDefault();
      return;
    }
    const S = a.trim() !== "";
    u.key === "," || u.key === ";" || u.key === " " && S ? (u.preventDefault(), S && Q()) : u.key === "Enter" ? (u.preventDefault(), S ? Q() : n.length && ct()) : u.key === "Backspace" && a === "" && n.length && (u.preventDefault(), at(n[n.length - 1]));
  }, U = (u) => {
    const S = u.clipboardData.getData("text");
    if (!/[\s,;]/.test(S.trim())) return;
    u.preventDefault();
    const C = [...n], P = [];
    let Z = null;
    for (const gt of `${a} ${S}`.split(/[\s,;]+/)) {
      const rt = st(gt, C);
      "email" in rt ? C.push(rt.email) : "error" in rt && (Z ??= rt.error, rt.keep && P.push(gt));
    }
    h(C), k(P.join(" ")), g(Z);
  };
  return /* @__PURE__ */ _(
    "form",
    {
      className: i.invite,
      noValidate: !0,
      onSubmit: (u) => {
        u.preventDefault(), ct();
      },
      children: [
        /* @__PURE__ */ o("label", { className: i.inviteLabel, htmlFor: `${t}-invite`, children: "Invite people" }),
        /* @__PURE__ */ _("div", { className: i.inviteRow, children: [
          /* @__PURE__ */ o(
            "div",
            {
              ref: O,
              className: i.field,
              "data-invalid": c ? "" : void 0,
              onMouseDown: (u) => {
                u.target === N.current || u.target.closest("button") || (u.preventDefault(), N.current?.focus());
              },
              children: /* @__PURE__ */ _("div", { ref: b, className: i.fieldInner, children: [
                n.map((u) => /* @__PURE__ */ _(
                  "span",
                  {
                    "data-chip": u,
                    className: i.chip,
                    ref: (S) => {
                      S && E.current.set(u, S);
                    },
                    children: [
                      /* @__PURE__ */ o("span", { className: i.chipText, children: u }),
                      /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: i.chipRemove,
                          "aria-label": `Remove ${u}`,
                          disabled: $,
                          onClick: () => {
                            at(u), N.current?.focus();
                          },
                          children: /* @__PURE__ */ o(Bt, { size: 12 })
                        }
                      )
                    ]
                  },
                  u
                )),
                /* @__PURE__ */ o(
                  "input",
                  {
                    ref: N,
                    id: `${t}-invite`,
                    "data-draft": "",
                    className: i.draft,
                    type: "text",
                    inputMode: "email",
                    autoComplete: "off",
                    autoCapitalize: "off",
                    spellCheck: !1,
                    placeholder: n.length ? "" : "name@example.com",
                    "aria-describedby": `${t}-message`,
                    "aria-invalid": c ? !0 : void 0,
                    readOnly: $,
                    value: a,
                    onChange: (u) => {
                      k(u.target.value), g(null);
                    },
                    onKeyDown: v,
                    onPaste: U,
                    onBlur: () => {
                      "email" in st(a, n) && Q();
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ _("div", { className: i.inviteActions, children: [
            /* @__PURE__ */ o(
              Lt,
              {
                field: !0,
                "aria-label": "Invite as",
                value: d,
                onValueChange: w,
                disabled: $,
                reduced: l,
                layerClass: p
              }
            ),
            /* @__PURE__ */ o(X, { variant: "primary", type: "submit", busy: $, disabled: ot && !$, children: q.sendLabel(j) })
          ] })
        ] }),
        /* @__PURE__ */ o("div", { ref: T, className: i.messageSlot, children: /* @__PURE__ */ o("div", { ref: A, id: `${t}-message`, className: i.messageInner, "aria-live": "polite", children: /* @__PURE__ */ _("p", { "data-swap": "", className: i.message, "data-tone": L, children: [
          L !== "hint" && /* @__PURE__ */ o(we, {}),
          /* @__PURE__ */ o("span", { children: D })
        ] }, `${L}:${D}`) }) })
      ]
    }
  );
}
function os(t, e, s, r, l) {
  const p = x({ keys: e, at: /* @__PURE__ */ new Map() });
  B(() => {
    const f = t.current;
    if (!f) return;
    const y = /* @__PURE__ */ new Map();
    for (const d of e) {
      const w = s.current.get(d);
      w && y.set(d, w);
    }
    const n = f.querySelector("[data-draft]");
    n && y.set("", n);
    const h = new Map([...y].map(([d, w]) => [d, { left: w.offsetLeft, top: w.offsetTop }])), a = p.current;
    p.current = { keys: e, at: h };
    const k = r.current;
    r.current = !1;
    const c = a.keys.filter((d) => !e.includes(d)), g = c.map((d) => [d, s.current.get(d)]);
    for (const d of c) s.current.delete(d);
    if (!(l || a.keys === e)) {
      for (const [d, w] of y) {
        const $ = a.at.get(d), M = h.get(d);
        if (!$) {
          w.animate(
            [
              { opacity: 0, filter: "blur(4px)" },
              { opacity: 1, filter: "blur(0px)" }
            ],
            { duration: 150, easing: I }
          ), w.animate([{ transform: "scale(0.9)" }, { transform: "none" }], W);
          continue;
        }
        const N = $.left - M.left, O = $.top - M.top;
        (Math.abs(N) > 0.5 || Math.abs(O) > 0.5) && w.animate([{ transform: `translate(${N}px, ${O}px)` }, { transform: "none" }], W);
      }
      if (!k)
        for (const [d, w] of g) {
          const $ = a.at.get(d);
          !w || !$ || w.isConnected || (w.classList.add(i.ghost), w.setAttribute("aria-hidden", "true"), w.inert = !0, Object.assign(w.style, { left: `${$.left}px`, top: `${$.top}px` }), f.appendChild(w), w.animate(
            [
              { opacity: 1, filter: "blur(0px)", transform: "none" },
              { opacity: 0, filter: "blur(4px)", transform: "scale(0.9)" }
            ],
            { duration: 130, easing: I, fill: "forwards" }
          ).onfinish = () => w.remove());
        }
    }
  }, [e, t, s, r, l]);
}
function Ct(t, e) {
  const s = x([]), r = x(/* @__PURE__ */ new Set()), [, l] = qt((n) => n + 1, 0), p = t.map((n) => ({ key: e(n), item: n, leaving: !1 })), f = new Set(p.map((n) => n.key));
  for (const n of f) r.current.delete(n);
  return s.current.forEach((n, h) => {
    if (f.has(n.key) || r.current.has(n.key)) return;
    let a = -1;
    for (let k = h - 1; k >= 0 && a < 0; k--) a = p.findIndex((c) => c.key === s.current[k].key);
    p.splice(a + 1, 0, { ...n, leaving: !0 }), f.add(n.key);
  }), B(() => {
    s.current = p;
  }), [p, (n) => {
    r.current.add(n), l();
  }];
}
function ss() {
  const t = x(!1);
  return dt(() => {
    t.current = !0;
  }, []), t;
}
function mt({ leaving: t, appear: e, reduced: s, onGone: r, children: l, ...p }) {
  const f = x(null), y = x([]), n = x(r);
  n.current = r;
  const h = () => {
    for (const c of y.current) c.cancel();
    y.current = [];
  };
  B(() => {
    const c = f.current;
    if (!c || !e || s) return;
    const g = c.offsetHeight;
    return y.current = [
      c.animate([{ height: "0px" }, { height: `${g}px` }], Rt),
      c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: I })
    ], h;
  }, []);
  const a = x(!1);
  B(() => {
    const c = f.current;
    if (!c || t === a.current) return;
    if (a.current = t, t && s) {
      n.current();
      return;
    }
    const g = c.getBoundingClientRect().height, d = getComputedStyle(c).opacity;
    if (h(), !t) {
      const $ = c.offsetHeight;
      y.current = [
        c.animate([{ height: `${g}px` }, { height: `${$}px` }], W),
        c.animate([{ opacity: d }, { opacity: 1 }], { duration: 160, easing: I })
      ];
      return;
    }
    const w = c.animate([{ height: `${g}px` }, { height: "0px" }], { ...W, fill: "forwards" });
    y.current = [w, c.animate([{ opacity: d }, { opacity: 0 }], { duration: 130, easing: I, fill: "forwards" })], w.onfinish = () => n.current();
  }, [t, s]);
  const k = x(s);
  return k.current = s, B(() => {
    const c = f.current, g = c?.firstElementChild;
    if (!c || !g) return;
    let d = g.getBoundingClientRect().height, w = null;
    const $ = new ResizeObserver(() => {
      const M = g.getBoundingClientRect().height;
      if (Math.abs(M - d) < 0.5) return;
      const N = w?.playState === "running" ? c.getBoundingClientRect().height : d;
      d = M, w?.cancel(), w = null;
      const O = a.current || y.current.some((b) => b.playState === "running");
      k.current || O || (w = c.animate([{ height: `${N}px` }, { height: `${M}px` }], W));
    });
    return $.observe(g), () => $.disconnect();
  }, []), /* @__PURE__ */ o("li", { ref: f, inert: t || void 0, "aria-hidden": t || void 0, ...p, children: l });
}
const cs = "_avatar_lce30_1", rs = "_md_lce30_12", as = "_status_lce30_30", ns = "_online_lce30_42", nt = {
  avatar: cs,
  md: rs,
  status: as,
  online: ns
};
function is({ name: t, photo: e, online: s }) {
  return /* @__PURE__ */ _("span", { className: `${nt.avatar} ${nt.md}`, role: "img", "aria-label": s ? `${t}, online` : t, children: [
    /* @__PURE__ */ o("img", { alt: "", loading: "lazy", decoding: "async", src: e }),
    s && /* @__PURE__ */ o("i", { className: `${nt.status} ${nt.online}`, "aria-hidden": "true" })
  ] });
}
const ps = { settle: "spring" }, ls = 2;
function fs({ member: t, confirming: e, layerClass: s, onRoleChange: r, onAskRemove: l, onCancel: p, onConfirm: f, ...y }) {
  const n = x(null), h = x(null), a = x(null), k = x(e);
  return ht(n, e ? "confirm" : "view", y.reduced, ps), B(() => {
    if (k.current === e) return;
    if (k.current = e, e) {
      h.current?.focus({ preventScroll: !0 });
      return;
    }
    const c = document.activeElement;
    (!c || c === document.body || n.current?.contains(c)) && a.current?.focus({ preventScroll: !0 });
  }, [e]), /* @__PURE__ */ o(
    mt,
    {
      ...y,
      className: i.row,
      "data-confirming": e || void 0,
      onKeyDown: (c) => {
        c.key === "Escape" && e && (c.preventDefault(), p());
      },
      children: /* @__PURE__ */ o("div", { children: /* @__PURE__ */ _("div", { className: i.rowInner, children: [
        /* @__PURE__ */ o(is, { name: t.name, photo: t.photo, online: t.online }),
        /* @__PURE__ */ o("div", { ref: n, className: i.rowBody, children: e ? /* @__PURE__ */ _("div", { "data-swap": "", className: i.confirm, children: [
          /* @__PURE__ */ _("div", { className: i.identity, children: [
            /* @__PURE__ */ _("span", { className: i.name, children: [
              "Remove ",
              t.name,
              "?"
            ] }),
            /* @__PURE__ */ _("span", { className: i.detail, children: [
              "They lose access to ",
              yt,
              " right away"
            ] })
          ] }),
          /* @__PURE__ */ _("div", { className: i.confirmActions, children: [
            /* @__PURE__ */ o(X, { ref: h, variant: "secondary", onClick: p, children: "Cancel" }),
            /* @__PURE__ */ o(X, { variant: "danger", onClick: f, children: "Remove" })
          ] })
        ] }, "confirm") : /* @__PURE__ */ _("div", { "data-swap": "", className: i.view, children: [
          /* @__PURE__ */ _("div", { className: i.identity, children: [
            /* @__PURE__ */ _("span", { className: i.name, children: [
              t.name,
              t.you && /* @__PURE__ */ o("span", { className: i.you, children: "You" })
            ] }),
            /* @__PURE__ */ o("span", { className: i.detail, children: t.email }),
            /* @__PURE__ */ o("span", { className: `${i.detail} ${i.activeInline}`, children: t.active })
          ] }),
          /* @__PURE__ */ o("span", { className: i.active, children: t.active }),
          t.role === "owner" ? /* @__PURE__ */ _(pt, { children: [
            /* @__PURE__ */ o("span", { className: i.owner, children: "Owner" }),
            /* @__PURE__ */ o("span", { className: i.spacer, "aria-hidden": "true" })
          ] }) : /* @__PURE__ */ _(pt, { children: [
            /* @__PURE__ */ o(
              Lt,
              {
                "aria-label": `Role for ${t.name}`,
                value: t.role,
                onValueChange: r,
                reduced: y.reduced,
                layerClass: s
              }
            ),
            /* @__PURE__ */ o(
              X,
              {
                ref: a,
                variant: "ghost",
                className: i.iconButton,
                "aria-label": `Remove ${t.name}`,
                "data-remove": t.id,
                onClick: l,
                children: /* @__PURE__ */ o(_e, {})
              }
            )
          ] })
        ] }, "view") })
      ] }) })
    }
  );
}
function ds(t, e) {
  const s = t.querySelector(`.${i.inviteEmail}`);
  if (!s) return;
  const r = s.getBoundingClientRect();
  t.dataset.flying = "", s.animate(
    [{ transform: `translate(${e.from.left - r.left}px, ${e.from.top + 3 - r.top}px)` }, { transform: "none" }],
    vt
  ), s.animate(
    [
      { backgroundColor: "var(--tm-fill)", boxShadow: "inset 0 0 0 1px var(--tm-border)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" }
    ],
    { duration: 400, delay: 250, easing: I, fill: "backwards" }
  );
  const l = e.order * 80, p = (f, y, n, h) => t.querySelector(f)?.animate([y, { opacity: 1, transform: "none" }], { duration: h, delay: n + l, easing: I, fill: "backwards" });
  p(`.${i.pendingAvatar}`, { opacity: 0, transform: "scale(0.7)" }, 200, 320), p(`.${i.identity} > .${i.detail}`, { opacity: 0, transform: "none" }, 250, 220), p(`.${i.pendingActions}`, { opacity: 0, transform: "translateY(4px)" }, 245, 220), window.setTimeout(() => delete t.dataset.flying, vt.duration + l);
}
function us({ invite: t, resend: e, onResend: s, onRevoke: r, ...l }) {
  const p = Ge(t.role);
  return /* @__PURE__ */ o(mt, { ...l, className: i.row, "data-invite": t.id, children: /* @__PURE__ */ o("div", { children: /* @__PURE__ */ _("div", { className: i.rowInner, children: [
    /* @__PURE__ */ o("span", { className: i.pendingAvatar, "aria-hidden": "true", children: Te(t.email) }),
    /* @__PURE__ */ _("div", { className: i.pendingBody, children: [
      /* @__PURE__ */ _("div", { className: i.identity, children: [
        /* @__PURE__ */ o("span", { className: i.inviteEmail, children: t.email }),
        /* @__PURE__ */ _("span", { className: i.detail, children: [
          /* @__PURE__ */ _("span", { className: i.srOnly, children: [
            p,
            ", ",
            t.sent
          ] }),
          /* @__PURE__ */ o(Dt, { text: `${p} · ${t.sent}`, reduced: l.reduced, fadeBlur: ls })
        ] })
      ] }),
      /* @__PURE__ */ _("div", { className: i.pendingActions, children: [
        /* @__PURE__ */ o(
          X,
          {
            variant: "ghost",
            busy: e === "busy",
            labelKey: e === "sent" ? "sent" : "resend",
            "aria-label": e === "sent" ? `Sent, invite to ${t.email} resent` : `Resend invite to ${t.email}`,
            "data-resend": t.id,
            onClick: s,
            children: e === "sent" ? /* @__PURE__ */ _(pt, { children: [
              /* @__PURE__ */ o(It, { size: 15 }),
              " Sent"
            ] }) : "Resend"
          }
        ),
        /* @__PURE__ */ o(X, { variant: "ghost", "aria-label": `Revoke invite to ${t.email}`, "data-revoke": t.id, onClick: r, children: "Revoke" })
      ] })
    ] })
  ] }) }) });
}
function Ot({ children: t, ...e }) {
  return /* @__PURE__ */ o(mt, { ...e, className: i.emptyRow, children: /* @__PURE__ */ o("div", { children: t }) });
}
const ys = "_field_doqyw_1", hs = "_shell_doqyw_20", ms = "_input_doqyw_50", gs = "_clearSlot_doqyw_75", it = {
  field: ys,
  shell: hs,
  input: ms,
  clearSlot: gs
};
function vs({ label: t, placeholder: e, value: s, onValueChange: r, reduced: l }) {
  const p = ut(), f = x(null), y = x(null), n = s !== "", h = x(n);
  return B(() => {
    n && !h.current && !l && y.current?.animate(
      [
        { opacity: 0, transform: "scale(0.6)", filter: "blur(2px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" }
      ],
      { duration: 200, easing: I }
    ), h.current = n;
  }, [n, l]), /* @__PURE__ */ _("div", { className: it.field, children: [
    /* @__PURE__ */ o("label", { htmlFor: p, children: t }),
    /* @__PURE__ */ _("div", { className: it.shell, "data-filled": n || void 0, children: [
      /* @__PURE__ */ o(xe, {}),
      /* @__PURE__ */ o(
        "input",
        {
          ref: f,
          id: p,
          type: "search",
          className: it.input,
          placeholder: e,
          value: s,
          onChange: (a) => r(a.target.value),
          onKeyDown: (a) => {
            a.key === "Escape" && s && (a.preventDefault(), r(""));
          }
        }
      ),
      /* @__PURE__ */ o("span", { className: it.clearSlot, children: n && /* @__PURE__ */ o(
        "button",
        {
          ref: y,
          type: "button",
          "aria-label": "Clear search",
          onClick: () => {
            r(""), f.current?.focus();
          },
          children: /* @__PURE__ */ o(Bt, { size: 16 })
        }
      ) })
    ] })
  ] });
}
const _s = 550, xs = 1800, K = "empty";
function ks() {
  const t = ut(), e = At(), s = ss(), [r, l] = F(Ne), [p, f] = F(Ce), [y, n] = F(null), [h, a] = F({}), [k, c] = F(""), [g, d] = F(Re), w = x(/* @__PURE__ */ new Map()), $ = x(null), M = x(null), N = x(null), O = r.length + p.length, b = k.trim().toLowerCase(), T = r.filter((v) => !b || v.name.toLowerCase().includes(b) || v.email.includes(b)), A = p.filter((v) => !b || v.email.includes(b)), [E, m] = Ct(
    T.length ? T : b ? [K] : [],
    (v) => v === K ? K : v.id
  ), [G, R] = Ct(
    A.length ? A : [K],
    (v) => v === K ? K : v.id
  ), L = x(O);
  B(() => {
    const v = L.current;
    L.current = O, !(v === O || e) && M.current?.animate([{ width: `${v / V * 100}%` }, { width: `${O / V * 100}%` }], W);
  }, [O, e]), B(() => {
    if (!e)
      for (const [U, u] of w.current) {
        const S = N.current?.querySelector(`li[data-invite="${CSS.escape(U)}"]`);
        S && ds(S, u);
      }
    w.current.clear();
    const v = $.current;
    $.current = null, v && N.current?.querySelector(v)?.focus({ preventScroll: !0 });
  });
  const D = (v, U, u) => {
    const S = v.indexOf(U), C = v[S + 1] ?? v[S - 1];
    $.current = C ? `[${u}="${CSS.escape(C.id)}"]` : "input[data-draft]";
  }, j = (v, U, u) => {
    v.forEach((S, C) => {
      const P = u.get(S);
      P && w.current.set(S, { from: P, order: C });
    }), f((S) => [...S, ...v.map((C) => ({ id: C, email: C, role: U, sent: "Invited just now" }))]), d(q.invited(v, U));
  }, ot = (v) => {
    D(
      T.filter((U) => U.role !== "owner"),
      v,
      "data-remove"
    ), n(null), l((U) => U.filter((u) => u.id !== v.id)), d(q.memberRemoved(v.name));
  }, st = (v, U) => {
    l((u) => u.map((S) => S.id === v.id ? { ...S, role: U } : S)), d(q.roleChanged(v.name, U));
  }, Q = (v) => {
    h[v.id] || (a((U) => ({ ...U, [v.id]: "busy" })), window.setTimeout(() => {
      a((U) => ({ ...U, [v.id]: "sent" })), f((U) => U.map((u) => u.id === v.id ? { ...u, sent: "Resent just now" } : u)), d(q.resent(v.email)), window.setTimeout(
        () => a((U) => {
          const { [v.id]: u, ...S } = U;
          return S;
        }),
        xs
      );
    }, _s));
  }, at = (v) => {
    D(A, v, "data-revoke"), f((U) => U.filter((u) => u.id !== v.id)), d(q.revoked(v.email));
  }, ct = s.current;
  return /* @__PURE__ */ _("section", { ref: N, className: `${i.tokens} ${i.block}`, "aria-labelledby": `${t}-title`, children: [
    /* @__PURE__ */ _("header", { className: i.header, children: [
      /* @__PURE__ */ _("div", { className: i.heading, children: [
        /* @__PURE__ */ o("h2", { id: `${t}-title`, children: "Members" }),
        /* @__PURE__ */ _("p", { children: [
          "Manage who can work in the ",
          yt,
          " workspace."
        ] })
      ] }),
      /* @__PURE__ */ _("div", { className: i.seats, children: [
        /* @__PURE__ */ _("p", { className: i.seatText, children: [
          /* @__PURE__ */ o("span", { className: i.number, children: /* @__PURE__ */ o(ft, { value: String(O), reduced: e }) }),
          " ",
          "of ",
          V,
          " seats"
        ] }),
        /* @__PURE__ */ o(
          "div",
          {
            className: i.seatTrack,
            role: "meter",
            "aria-label": "Seats used",
            "aria-valuemin": 0,
            "aria-valuemax": V,
            "aria-valuenow": O,
            "aria-valuetext": `${O} of ${V} seats used`,
            children: /* @__PURE__ */ o("span", { ref: M, className: i.seatFill, style: { width: `${O / V * 100}%` } })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ o(
      es,
      {
        id: t,
        members: r,
        invites: p,
        seatsLeft: V - O,
        reduced: e,
        layerClass: i.tokens,
        onStatus: d,
        onInvited: j
      }
    ),
    /* @__PURE__ */ _("div", { className: i.lists, children: [
      /* @__PURE__ */ _("div", { className: i.sectionHead, children: [
        /* @__PURE__ */ _("h3", { id: `${t}-members`, className: i.sectionTitle, children: [
          "Members",
          " ",
          /* @__PURE__ */ o("span", { className: i.count, children: /* @__PURE__ */ o(ft, { value: String(T.length), reduced: e }) })
        ] }),
        /* @__PURE__ */ o("div", { className: i.search, children: /* @__PURE__ */ o(
          vs,
          {
            label: "Search people",
            placeholder: "Search by name or email",
            value: k,
            onValueChange: c,
            reduced: e
          }
        ) })
      ] }),
      /* @__PURE__ */ o("ul", { className: i.list, "aria-labelledby": `${t}-members`, children: E.map(({ key: v, item: U, leaving: u }) => {
        const S = { leaving: u, appear: ct, reduced: e, onGone: () => m(v) };
        return U === K ? /* @__PURE__ */ o(Ot, { ...S, children: /* @__PURE__ */ _("div", { className: i.empty, children: [
          /* @__PURE__ */ o("p", { children: q.noMembers(k.trim()) }),
          /* @__PURE__ */ o(
            X,
            {
              variant: "secondary",
              onClick: () => {
                c(""), N.current?.querySelector('input[type="search"]')?.focus();
              },
              children: "Clear search"
            }
          )
        ] }) }, v) : /* @__PURE__ */ o(
          fs,
          {
            ...S,
            member: U,
            confirming: y === U.id && !u,
            layerClass: i.tokens,
            onRoleChange: (C) => st(U, C),
            onAskRemove: () => n(U.id),
            onCancel: () => n(null),
            onConfirm: () => ot(U)
          },
          v
        );
      }) }),
      /* @__PURE__ */ o("div", { className: i.sectionHead, children: /* @__PURE__ */ _("h3", { id: `${t}-pending`, className: i.sectionTitle, children: [
        "Pending invites",
        " ",
        /* @__PURE__ */ o("span", { className: i.count, children: /* @__PURE__ */ o(ft, { value: String(A.length), reduced: e }) })
      ] }) }),
      /* @__PURE__ */ o("ul", { className: i.list, "aria-labelledby": `${t}-pending`, children: G.map(({ key: v, item: U, leaving: u }) => {
        const S = { leaving: u, appear: ct, reduced: e, onGone: () => R(v) };
        return U === K ? /* @__PURE__ */ o(Ot, { ...S, children: /* @__PURE__ */ o("p", { className: i.emptyLine, children: b ? "No invites match your search" : "No pending invites" }) }, v) : /* @__PURE__ */ o(
          us,
          {
            ...S,
            invite: U,
            resend: h[U.id],
            onResend: () => Q(U),
            onRevoke: () => at(U)
          },
          v
        );
      }) })
    ] }),
    /* @__PURE__ */ _("footer", { className: i.footer, children: [
      /* @__PURE__ */ o("p", { className: i.srOnly, role: "status", "aria-live": "polite", children: g }),
      /* @__PURE__ */ o("span", { className: i.status, children: /* @__PURE__ */ o(Dt, { text: g, reduced: e }) })
    ] })
  ] });
}
export {
  ks as TeamMembers
};
