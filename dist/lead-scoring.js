import "./lead-scoring.css";
import { jsxs as p, jsx as e, Fragment as E } from "react/jsx-runtime";
import { useState as T, useEffect as H, useRef as w, useLayoutEffect as O, useId as fe, useMemo as me } from "react";
import { createPortal as qe } from "react-dom";
const Ke = 17.5, Ue = 2 * Ke, Ne = 1 / 240;
class Z {
  constructor(r, s = 1e-3) {
    this.x = r, this.eps = s, this.target = r;
  }
  x;
  eps;
  v = 0;
  target;
  snap(r = this.target) {
    this.x = this.target = r, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(r) {
    for (let s = Math.min(r, 0.064); s > 1e-9; s -= Ne) {
      const o = Math.min(Ne, s);
      this.v += (-306.25 * (this.x - this.target) - Ue * this.v) * o, this.x += this.v * o;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class J {
  constructor(r) {
    this.frame = r;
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
  run = (r) => {
    const s = Math.max(0, (r - this.last) / 1e3);
    this.last = r, this.raf = 0, this.frame(s) && (this.raf = requestAnimationFrame(this.run));
  };
}
const Ge = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t), Ae = "(prefers-reduced-motion: reduce)";
function Ze() {
  const [t, r] = T(() => typeof matchMedia == "function" && matchMedia(Ae).matches);
  return H(() => {
    const s = matchMedia(Ae), o = () => r(s.matches);
    return o(), s.addEventListener("change", o), () => s.removeEventListener("change", o);
  }, []), t;
}
function Xe(t, r, s, o, u) {
  const d = w(null), _ = w({ selected: o, reduced: u });
  if (_.current = { selected: o, reduced: u }, !d.current) {
    const m = new Z(0, 0.01), i = new Z(0, 0.01), f = new J((c) => (m.step(c), i.step(c), h(), !(m.resting && i.resting)));
    d.current = { x: m, w: i, ticker: f, placed: !1 };
  }
  const h = () => {
    const m = r.current, i = d.current;
    m && (m.style.width = `${i.w.x}px`, m.style.transform = i.x.x ? `translateX(${i.x.x}px)` : "none");
  }, b = (m) => {
    const { selected: i, reduced: f } = _.current, c = t.current?.querySelectorAll(s)[i], l = d.current;
    if (!c) return;
    const x = c.getBoundingClientRect(), N = t.current.getBoundingClientRect(), j = x.left - N.left - t.current.clientLeft, A = x.width;
    if (!m || f || !l.placed) {
      l.x.snap(j), l.w.snap(A), l.placed = !0, l.ticker.stop(), h();
      return;
    }
    l.x.target = j, l.w.target = A, l.ticker.kick();
  };
  O(() => {
    b(!0);
  }), O(() => {
    const m = t.current;
    if (!m) return;
    const i = new ResizeObserver(() => b(!1));
    i.observe(m);
    for (const f of m.querySelectorAll(s)) i.observe(f);
    return () => {
      i.disconnect(), d.current?.ticker.stop();
    };
  }, [t, s]);
}
const Ye = "_button_1d8vk_1", We = "_primary_1d8vk_42", Je = "_secondary_1d8vk_48", Qe = "_ghost_1d8vk_54", et = "_loader_1d8vk_106", tt = "_spinner_1d8vk_124", nt = "_spin_1d8vk_124", rt = "_labelSlot_1d8vk_144", st = "_loadingLabel_1d8vk_152", at = "_labelContent_1d8vk_156", ot = "_labelPhase_1d8vk_163", P = {
  button: Ye,
  primary: We,
  secondary: Je,
  ghost: Qe,
  loader: et,
  spinner: tt,
  spin: nt,
  labelSlot: rt,
  loadingLabel: st,
  labelContent: at,
  labelPhase: ot,
  "phase-in": "_phase-in_1d8vk_1",
  "phase-out": "_phase-out_1d8vk_1"
}, it = 160, je = (...t) => t.filter(Boolean).join(" ");
function Te({ variant: t, label: r, labelKey: s, loading: o = !1, reduced: u, className: d, ..._ }) {
  const [h, b] = T({ key: s, node: r }), [m, i] = T(null);
  h.key !== s && (i(h), b({ key: s, node: r }));
  const f = w(null), c = w(null), l = w(null);
  H(() => {
    if (!m) return;
    const N = setTimeout(() => i(null), u ? 0 : it);
    return () => clearTimeout(N);
  }, [m, u]);
  const x = w(null);
  return O(() => {
    const N = f.current, j = c.current;
    if (!N || !j) return;
    const A = j.getBoundingClientRect().width, L = l.current && !l.current.spring.resting, S = L ? l.current.spring.x : x.current ?? A;
    if (x.current = A, u || Math.abs(A - S) < 0.5) {
      l.current?.ticker.stop(), N.style.width = "";
      return;
    }
    if (!l.current) {
      const R = new Z(S, 0.05), X = new J((D) => (R.step(D), f.current && (f.current.style.width = R.resting ? "" : `${R.x}px`), !R.resting));
      l.current = { spring: R, ticker: X };
    }
    const { spring: $, ticker: I } = l.current;
    L || $.snap(S), $.target = A, N.style.width = `${$.x}px`, I.kick();
  }, [s, u]), O(() => () => l.current?.ticker.stop(), []), /* @__PURE__ */ p("button", { type: "button", className: je(P.button, P[t], d), "aria-busy": o || void 0, ..._, children: [
    /* @__PURE__ */ e("span", { className: P.loader, "data-on": o || void 0, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: P.spinner }) }),
    /* @__PURE__ */ e("span", { ref: f, className: je(P.labelSlot, o && P.loadingLabel), children: /* @__PURE__ */ p("span", { className: P.labelContent, children: [
      m && /* @__PURE__ */ e("span", { className: P.labelPhase, "data-phase": "out", "aria-hidden": "true", children: m.node }, `out-${m.key}`),
      /* @__PURE__ */ e("span", { ref: c, className: P.labelPhase, "data-phase": m ? "in" : void 0, children: r }, s)
    ] }) })
  ] });
}
function Q({ size: t, className: r, children: s }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: t,
      height: t,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: r,
      "aria-hidden": "true",
      children: s
    }
  );
}
const ct = () => /* @__PURE__ */ p(Q, { size: 16, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), lt = ({ className: t }) => /* @__PURE__ */ e(Q, { size: 16, className: t, children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) }), $e = () => /* @__PURE__ */ e(Q, { size: 14, children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), dt = () => /* @__PURE__ */ p(Q, { size: 14, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "M12 8v4" }),
  /* @__PURE__ */ e("path", { d: "M12 16h.01" })
] }), ut = {
  pricing: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  team: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
    /* @__PURE__ */ e("path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }),
    /* @__PURE__ */ e("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
    /* @__PURE__ */ e("circle", { cx: "9", cy: "7", r: "4" })
  ] }),
  hiring: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "M12 12h.01" }),
    /* @__PURE__ */ e("path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
    /* @__PURE__ */ e("path", { d: "M22 13a18.15 18.15 0 0 1-20 0" }),
    /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "6", rx: "2" })
  ] }),
  email: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  demo: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "M8 2v3" }),
    /* @__PURE__ */ e("path", { d: "M16 2v3" }),
    /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M3 9h18" }),
    /* @__PURE__ */ e("path", { d: "m9 15 2 2 4-4" })
  ] }),
  stack: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "m18 16 4-4-4-4" }),
    /* @__PURE__ */ e("path", { d: "m6 8-4 4 4 4" }),
    /* @__PURE__ */ e("path", { d: "m14.5 4-5 16" })
  ] }),
  docs: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  repo: /* @__PURE__ */ e("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }),
  security: /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e("path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }),
    /* @__PURE__ */ e("circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor" })
  ] })
}, ht = ({ kind: t }) => /* @__PURE__ */ e(Q, { size: 14, children: ut[t] }), mt = ({ className: t }) => /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "#D97757", "aria-hidden": "true", focusable: "false", width: "14", height: "14", className: t, children: /* @__PURE__ */ e("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
function Re({ crm: t, size: r }) {
  return t === "hubspot" ? /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "#FF7A59", "aria-hidden": "true", focusable: "false", width: r, height: r, children: /* @__PURE__ */ e("path", { d: "M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z" }) }) : /* @__PURE__ */ e("svg", { viewBox: "0 2.2 24 20", fill: "#00A1E0", "aria-hidden": "true", focusable: "false", width: r, height: r, children: /* @__PURE__ */ e("path", { d: "M10.006 5.415a4.195 4.195 0 013.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.176 5.22c-.345 0-.69-.044-1.02-.104a3.75 3.75 0 01-3.3 1.95c-.6 0-1.155-.15-1.65-.375A4.314 4.314 0 018.88 20.4a4.302 4.302 0 01-4.05-2.82c-.27.062-.54.076-.825.076-2.204 0-4.005-1.8-4.005-4.05 0-1.5.811-2.805 2.01-3.51-.255-.57-.39-1.2-.39-1.846 0-2.58 2.1-4.65 4.65-4.65 1.53 0 2.85.705 3.72 1.8" }) });
}
const Ce = {
  ramp: /* @__PURE__ */ e("svg", { viewBox: "51.4 -1.6 19 19", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "20", height: "20", children: /* @__PURE__ */ e("path", { d: "M70.028 15.612v.07h-9.983v-.07c1.439-.82 2.432-1.654 3.327-2.526h4.1zm-2.473-13.11L65.027 0h-.074s.042 4.664-4.205 8.906c-4.156 4.15-9.046 4.16-9.046 4.16v.074l2.578 2.546s4.819.05 9.074-4.16c4.24-4.195 4.205-9.022 4.205-9.022z" }) }),
  retool: /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "20", height: "20", children: /* @__PURE__ */ e("path", { d: "M0 2.2A2.2 2.2 0 0 1 2.2 0h8.6A2.2 2.2 0 0 1 13 2.2v1.7A1.1 1.1 0 0 1 11.9 5H1.1A1.1 1.1 0 0 1 0 3.9V2.2zm0 6.9A1.1 1.1 0 0 1 1.1 8h20.7a2.2 2.2 0 0 1 2.2 2.2v5.7a1.1 1.1 0 0 1-1.1 1.1H2.2A2.2 2.2 0 0 1 0 14.8V9.1zm11 12a1.1 1.1 0 0 1 1.1-1.1h10.8a1.1 1.1 0 0 1 1.1 1.1v.7a2.2 2.2 0 0 1-2.2 2.2h-8.6a2.2 2.2 0 0 1-2.2-2.2v-.7z" }) }),
  vercel: /* @__PURE__ */ e("svg", { viewBox: "0 .6 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "20", height: "20", children: /* @__PURE__ */ e("path", { d: "m12 1.608 12 20.784H0Z" }) }),
  notion: /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "20", height: "20", children: /* @__PURE__ */ e("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) }),
  linear: /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "#5E6AD2", "aria-hidden": "true", focusable: "false", width: "20", height: "20", children: /* @__PURE__ */ e("path", { d: "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z" }) }),
  figma: /* @__PURE__ */ p("svg", { viewBox: "-9.5 0 57 57", "aria-hidden": "true", focusable: "false", width: "20", height: "20", children: [
    /* @__PURE__ */ e("path", { fill: "#1ABCFE", d: "M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" }),
    /* @__PURE__ */ e("path", { fill: "#0ACF83", d: "M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" }),
    /* @__PURE__ */ e("path", { fill: "#FF7262", d: "M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" }),
    /* @__PURE__ */ e("path", { fill: "#F24E1E", d: "M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" }),
    /* @__PURE__ */ e("path", { fill: "#A259FF", d: "M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" })
  ] })
};
function pt({ mark: t, company: r, monogramClass: s }) {
  return typeof t == "string" && t in Ce ? Ce[t] : t != null && typeof t != "string" ? t : /* @__PURE__ */ e("span", { className: s, children: r.trim().charAt(0).toUpperCase() });
}
const ie = { hubspot: "HubSpot", salesforce: "Salesforce" }, Le = "Claude Sonnet 5.5";
function gt(t) {
  return t.score !== void 0 ? Math.round(Math.min(100, Math.max(0, t.score))) : t.breakdown?.length ? Math.round(t.breakdown.reduce((r, s) => r + s.value * s.weight, 0)) : 0;
}
const _e = (t) => t >= 80 ? "strong" : t >= 60 ? "good" : "low", ft = { strong: "strong fit", good: "possible fit", low: "weak fit" }, G = (t, r, s, o) => [
  { id: "fit", label: "Company fit", value: t, weight: 0.35 },
  { id: "intent", label: "Buying intent", value: r, weight: 0.3 },
  { id: "engagement", label: "Engagement", value: s, weight: 0.2 },
  { id: "timing", label: "Timing", value: o, weight: 0.15 }
], _t = [
  {
    id: "alex-kim",
    name: "Alex Kim",
    title: "Product designer",
    company: "Figma",
    mark: "figma",
    received: "2m ago",
    reason: "Single seat, downloaded the free kit only",
    signals: [
      { kind: "docs", label: "Read 2 docs pages" },
      { kind: "team", label: "1 seat" }
    ],
    breakdown: G(54, 40, 52, 38)
  },
  {
    id: "sofia-lindqvist",
    name: "Sofia Lindqvist",
    title: "Engineering manager",
    company: "Retool",
    mark: "retool",
    received: "6m ago",
    reason: "Series C, 40 engineers, visited pricing 3x",
    signals: [
      { kind: "pricing", label: "Pricing page 3x" },
      { kind: "hiring", label: "Hiring 4 frontend roles" },
      { kind: "stack", label: "React, TypeScript" }
    ],
    breakdown: G(92, 90, 84, 80)
  },
  {
    id: "tomas-herrera",
    name: "Tomás Herrera",
    title: "Design engineer",
    company: "Linear",
    mark: "linear",
    received: "14m ago",
    reason: "Starred the repo, opened 2 of 3 emails",
    signals: [
      { kind: "repo", label: "Starred on GitHub" },
      { kind: "email", label: "Opened 2 emails" }
    ],
    breakdown: G(72, 60, 64, 48)
  },
  {
    id: "maya-chen",
    name: "Maya Chen",
    title: "VP of Engineering",
    company: "Ramp",
    mark: "ramp",
    received: "21m ago",
    reason: "Booked a demo, 120 engineers, contract ends Dec",
    signals: [
      { kind: "demo", label: "Demo booked Oct 29" },
      { kind: "pricing", label: "Compared plans" },
      { kind: "team", label: "12 trial seats" },
      { kind: "security", label: "Asked about SSO" }
    ],
    breakdown: G(96, 95, 92, 90)
  },
  {
    id: "daniel-okafor",
    name: "Daniel Okafor",
    title: "Staff engineer",
    company: "Notion",
    mark: "notion",
    received: "38m ago",
    reason: "Read 6 docs pages, asked about SAML",
    signals: [
      { kind: "docs", label: "Read 6 docs pages" },
      { kind: "security", label: "Asked about SAML" }
    ],
    breakdown: G(84, 70, 62, 60)
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    title: "Director of platform",
    company: "Vercel",
    mark: "vercel",
    received: "1h ago",
    reason: "Enterprise page twice, 3 teammates signed up",
    signals: [
      { kind: "pricing", label: "Enterprise page 2x" },
      { kind: "team", label: "3 teammates joined" },
      { kind: "email", label: "Replied to intro" }
    ],
    breakdown: G(90, 80, 78, 74)
  }
], bt = "_root_wjtmb_1", wt = "_head_wjtmb_52", vt = "_headText_wjtmb_60", kt = "_title_wjtmb_66", yt = "_meta_wjtmb_75", xt = "_metaMark_wjtmb_84", St = "_metaText_wjtmb_89", Mt = "_swap_wjtmb_96", Nt = "_headActions_wjtmb_105", At = "_iconButton_wjtmb_112", jt = "_list_wjtmb_119", $t = "_item_wjtmb_128", Ct = "_row_wjtmb_137", Lt = "_chevron_wjtmb_162", Tt = "_mark_wjtmb_176", Rt = "_monogram_wjtmb_187", Dt = "_text_wjtmb_200", Et = "_line_wjtmb_206", Ot = "_name_wjtmb_213", Ft = "_role_wjtmb_221", It = "_when_wjtmb_230", Bt = "_synced_wjtmb_239", Pt = "_reason_wjtmb_252", zt = "_ring_wjtmb_260", Vt = "_ringSvg_wjtmb_268", Ht = "_ringTrack_wjtmb_283", qt = "_ringArc_wjtmb_287", Kt = "_ringValue_wjtmb_304", Ut = "_ringSpin_wjtmb_308", Gt = "_ringSpinner_wjtmb_325", Zt = "_panel_wjtmb_359", Xt = "_panelInner_wjtmb_376", Yt = "_signals_wjtmb_382", Wt = "_chip_wjtmb_391", Jt = "_factors_wjtmb_409", Qt = "_factor_wjtmb_409", en = "_factorLabel_wjtmb_424", tn = "_bar_wjtmb_431", nn = "_barFill_wjtmb_439", rn = "_factorValue_wjtmb_447", sn = "_footer_wjtmb_452", an = "_status_wjtmb_461", on = "_statusDone_wjtmb_469", cn = "_statusError_wjtmb_470", ln = "_actions_wjtmb_490", dn = "_picker_wjtmb_498", un = "_pickerOption_wjtmb_508", hn = "_srOnly_wjtmb_557", mn = "_jobTitle_wjtmb_570", a = {
  root: bt,
  head: wt,
  headText: vt,
  title: kt,
  meta: yt,
  metaMark: xt,
  metaText: St,
  swap: Mt,
  headActions: Nt,
  iconButton: At,
  list: jt,
  item: $t,
  row: Ct,
  chevron: Lt,
  mark: Tt,
  monogram: Rt,
  text: Dt,
  line: Et,
  name: Ot,
  role: Ft,
  when: It,
  synced: Bt,
  reason: Pt,
  ring: zt,
  ringSvg: Vt,
  ringTrack: Ht,
  ringArc: qt,
  ringValue: Kt,
  ringSpin: Ut,
  ringSpinner: Gt,
  panel: Zt,
  panelInner: Xt,
  signals: Yt,
  chip: Wt,
  factors: Jt,
  factor: Qt,
  factorLabel: en,
  bar: tn,
  barFill: nn,
  factorValue: rn,
  footer: sn,
  status: an,
  statusDone: on,
  statusError: cn,
  actions: ln,
  picker: dn,
  pickerOption: un,
  srOnly: hn,
  jobTitle: mn
}, pn = 640;
function gn({ value: t, band: r, scoring: s, reduced: o }) {
  const u = w(null), d = w(null), _ = w(s ? 0 : t), h = w(0);
  O(() => {
    const m = (x) => {
      _.current = x, u.current?.setAttribute("stroke-dasharray", `${+(x / 100).toFixed(4)} 1`), d.current && (d.current.textContent = String(Math.round(x)));
    };
    cancelAnimationFrame(h.current);
    const i = s ? 0 : t, f = _.current;
    if (s || o || f === i) {
      m(i);
      return;
    }
    m(f);
    const c = Number(document.timeline?.currentTime ?? performance.now()), l = (x) => {
      const N = Math.min(1, (x - c) / pn);
      m(f + (i - f) * Ge(N)), N < 1 && (h.current = requestAnimationFrame(l));
    };
    return h.current = requestAnimationFrame(l), () => cancelAnimationFrame(h.current);
  }, [t, s, o]);
  const b = s ? 0 : t;
  return /* @__PURE__ */ p("span", { className: a.ring, "data-band": r, "data-scoring": s || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ p("svg", { viewBox: "0 0 36 36", className: a.ringSvg, children: [
      /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: a.ringTrack }),
      /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: a.ringArc, pathLength: 1, strokeDashoffset: 0, strokeDasharray: `${b / 100} 1` }),
      /* @__PURE__ */ e("g", { className: a.ringSpin, children: /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: a.ringSpinner }) })
    ] }),
    /* @__PURE__ */ e("span", { ref: d, className: a.ringValue, children: Math.round(b) })
  ] });
}
const fn = "_shimmer_ascaj_8", _n = "_stage_ascaj_13", bn = "_label_ascaj_18", pe = {
  shimmer: fn,
  stage: _n,
  label: bn
};
function wn({ children: t }) {
  return /* @__PURE__ */ e("span", { className: pe.shimmer, "data-state": "active", "aria-busy": "true", children: /* @__PURE__ */ e("span", { className: pe.stage, children: /* @__PURE__ */ e("span", { className: pe.label, children: t }) }) });
}
const vn = "_tooltip_1fe47_1", kn = {
  tooltip: vn
}, yn = 250, xn = 150;
function De(t) {
  const r = fe(), s = w(null), [o, u] = T("closed"), [d, _] = T({ x: 0, y: 0 }), h = w(0), b = () => {
    const c = s.current?.getBoundingClientRect();
    c && (_({ x: c.left + c.width / 2, y: c.top }), u("open"));
  }, m = () => {
    clearTimeout(h.current), u((c) => c === "open" ? "closing" : c);
  };
  H(() => {
    if (o !== "closing") return;
    const c = setTimeout(() => u("closed"), xn);
    return () => clearTimeout(c);
  }, [o]), H(() => () => clearTimeout(h.current), []);
  const i = {
    ref: s,
    "aria-describedby": o === "open" ? r : void 0,
    onPointerEnter: (c) => {
      c.pointerType === "mouse" && (clearTimeout(h.current), h.current = window.setTimeout(b, yn));
    },
    onPointerLeave: m,
    onPointerDown: m,
    onFocus: (c) => {
      c.currentTarget.matches(":focus-visible") && b();
    },
    onBlur: m
  }, f = o === "closed" ? null : qe(
    /* @__PURE__ */ e(
      "div",
      {
        id: r,
        role: "tooltip",
        className: kn.tooltip,
        "data-state": o,
        style: { left: d.x, top: d.y },
        children: t
      }
    ),
    document.body
  );
  return { trigger: i, tooltip: f };
}
const Sn = 30, ge = (...t) => t.filter(Boolean).join(" ");
function Mn(t, r) {
  const s = `${t.name}, ${t.title} at ${t.company}`;
  return t.scoring ? `${s}, scoring` : `${s}, score ${r}, ${ft[_e(r)]}. ${t.reason}`;
}
function Nn({ factors: t, score: r, scoring: s, reduced: o }) {
  const u = w([]), d = w(null);
  return O(() => {
    const _ = t.map((c) => s ? 0 : c.value / 100), h = (c, l) => {
      const x = u.current[c];
      x && (x.style.transform = `scaleX(${+l.toFixed(6)})`);
    };
    if (!d.current) {
      const c = t.map(() => new Z(0, 5e-4)), l = [], x = new J((N) => {
        const j = performance.now();
        let A = !1;
        return c.forEach((L, S) => {
          j >= l[S] && L.step(N), h(S, L.x), (!L.resting || j < l[S]) && (A = !0);
        }), A;
      });
      d.current = { springs: c, starts: l, ticker: x };
    }
    const { springs: b, starts: m, ticker: i } = d.current, f = performance.now();
    b.forEach((c, l) => {
      c.target = _[l] ?? 0, m[l] = f + Sn * (l + 1), o && c.snap(), h(l, c.x);
    }), o ? i.stop() : i.kick();
  }, [t, s, o]), O(() => () => d.current?.ticker.stop(), []), /* @__PURE__ */ e("ul", { className: a.factors, "aria-label": `Score breakdown, ${r} of 100`, children: t.map((_, h) => /* @__PURE__ */ p("li", { className: a.factor, children: [
    /* @__PURE__ */ e("span", { className: a.factorLabel, children: _.label }),
    /* @__PURE__ */ e("span", { className: a.bar, "aria-hidden": "true", children: /* @__PURE__ */ e(
      "span",
      {
        ref: (b) => {
          u.current[h] = b;
        },
        className: a.barFill,
        "data-band": _e(_.value),
        style: { transform: "scaleX(0)" }
      }
    ) }),
    /* @__PURE__ */ e("span", { className: a.factorValue, children: s ? "" : _.value })
  ] }, _.id)) });
}
function An({ crm: t, checked: r, onSelect: s, onKeyDown: o }) {
  const { trigger: u, tooltip: d } = De(ie[t]);
  return /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e(
      "button",
      {
        ...u,
        type: "button",
        role: "radio",
        "aria-checked": r,
        "aria-label": ie[t],
        tabIndex: r ? 0 : -1,
        "data-crm": t,
        className: a.pickerOption,
        onClick: s,
        onKeyDown: o,
        children: /* @__PURE__ */ e(Re, { crm: t, size: 16 })
      }
    ),
    d
  ] });
}
function jn({ crms: t, value: r, onChange: s }) {
  const o = w(null), u = (d) => {
    const _ = d.key === "ArrowRight" || d.key === "ArrowDown" ? 1 : d.key === "ArrowLeft" || d.key === "ArrowUp" ? -1 : 0;
    if (!_) return;
    d.preventDefault();
    const h = (t.indexOf(r) + _ + t.length) % t.length;
    s(t[h]), o.current?.querySelectorAll('[role="radio"]')[h]?.focus();
  };
  return /* @__PURE__ */ e("div", { ref: o, className: a.picker, role: "radiogroup", "aria-label": "Destination", children: t.map((d) => /* @__PURE__ */ e(An, { crm: d, checked: d === r, onSelect: () => s(d), onKeyDown: u }, d)) });
}
function $n({ lead: t, crms: r, crm: s, onCrmChange: o, push: u, onPush: d, reduced: _ }) {
  const h = ie[s], b = u === "done" ? /* @__PURE__ */ p("span", { className: ge(a.swap, a.statusDone), children: [
    /* @__PURE__ */ e($e, {}),
    "Contact and deal created in ",
    h
  ] }, `done-${s}`) : u === "error" ? /* @__PURE__ */ p("span", { className: ge(a.swap, a.statusError), children: [
    /* @__PURE__ */ e(dt, {}),
    "Couldn’t push to ",
    h
  ] }, `error-${s}`) : /* @__PURE__ */ e("span", { className: a.swap, children: u === "pushing" ? `Creating contact and deal in ${h}` : "Creates a contact and an open deal" }, u === "pushing" ? `pushing-${s}` : "idle"), [m, i] = u === "done" ? [`in-${s}`, /* @__PURE__ */ p(E, { children: [
    /* @__PURE__ */ e($e, {}),
    "In ",
    h
  ] })] : u === "pushing" ? ["pushing", "Pushing"] : u === "error" ? ["retry", "Retry"] : [`push-${s}`, `Push to ${h}`], f = u === "done" || u === "pushing";
  return /* @__PURE__ */ p("div", { className: a.footer, children: [
    /* @__PURE__ */ e("p", { className: a.status, children: b }),
    /* @__PURE__ */ p("div", { className: a.actions, children: [
      r.length > 1 && /* @__PURE__ */ e(jn, { crms: r, value: s, onChange: o }),
      /* @__PURE__ */ e(
        Te,
        {
          variant: u === "done" ? "secondary" : "primary",
          label: i,
          labelKey: m,
          loading: u === "pushing",
          reduced: _,
          disabled: t.scoring,
          "aria-disabled": f || void 0,
          onClick: () => {
            f || d();
          }
        }
      )
    ] })
  ] });
}
function Cn(t) {
  const { lead: r, score: s, open: o, panelId: u, onToggle: d, onRowKeyDown: _, syncedTo: h, reduced: b, itemRef: m, rowRef: i } = t, f = _e(s), [c, l] = T(o);
  o && !c && l(!0);
  const x = w(null), N = w(null), j = w(null), A = w(null);
  return O(() => {
    const L = A.current !== null && A.current !== o;
    A.current = o;
    const S = x.current;
    if (!S || !N.current) return;
    if (!j.current) {
      const D = new Z(0, 0.05), ee = new J((q) => {
        D.step(q);
        const K = x.current;
        return D.resting ? (D.target === 0 ? l(!1) : K && (K.style.height = "auto"), !1) : (K && (K.style.height = `${D.x}px`), !0);
      });
      j.current = { spring: D, ticker: ee };
    }
    const { spring: $, ticker: I } = j.current, R = o ? N.current.offsetHeight : 0, X = () => {
      $.snap(R), I.stop(), R === 0 ? l(!1) : S.style.height = "auto";
    };
    if (!L || b) {
      X();
      return;
    }
    $.resting && $.snap(o ? 0 : S.getBoundingClientRect().height), $.target = R, S.style.height = `${$.x}px`, I.kick();
  }, [o, b]), O(() => () => j.current?.ticker.stop(), []), /* @__PURE__ */ p("li", { ref: m, className: a.item, "data-expanded": o || void 0, children: [
    /* @__PURE__ */ p(
      "button",
      {
        ref: i,
        type: "button",
        className: a.row,
        "data-row": "",
        "aria-expanded": o,
        "aria-controls": u,
        "aria-label": Mn(r, s),
        onClick: d,
        onKeyDown: _,
        children: [
          /* @__PURE__ */ e("span", { className: a.mark, children: /* @__PURE__ */ e(pt, { mark: r.mark, company: r.company, monogramClass: a.monogram }) }),
          /* @__PURE__ */ p("span", { className: a.text, children: [
            /* @__PURE__ */ p("span", { className: a.line, children: [
              /* @__PURE__ */ e("span", { className: a.name, children: r.name }),
              /* @__PURE__ */ p("span", { className: a.role, children: [
                /* @__PURE__ */ p("span", { className: a.jobTitle, children: [
                  r.title,
                  ", "
                ] }),
                r.company
              ] }),
              /* @__PURE__ */ e("span", { className: a.when, children: h ? /* @__PURE__ */ p("span", { className: ge(a.swap, a.synced), children: [
                /* @__PURE__ */ e(Re, { crm: h, size: 14 }),
                "Synced"
              ] }, "synced") : /* @__PURE__ */ e("span", { className: a.swap, children: r.received }, "received") })
            ] }),
            /* @__PURE__ */ e("span", { className: a.reason, children: /* @__PURE__ */ e("span", { className: a.swap, children: r.scoring ? /* @__PURE__ */ e(wn, { children: "Scoring fit and intent" }) : r.reason }, r.scoring ? "scoring" : "reason") })
          ] }),
          /* @__PURE__ */ e(gn, { value: s, band: f, scoring: !!r.scoring, reduced: b }),
          /* @__PURE__ */ e(lt, { className: a.chevron })
        ]
      }
    ),
    c && /* @__PURE__ */ e("div", { ref: x, id: u, role: "region", "aria-label": `${r.name} score details`, className: a.panel, "data-open": o || void 0, children: /* @__PURE__ */ p("div", { ref: N, className: a.panelInner, children: [
      !!r.signals?.length && /* @__PURE__ */ e("ul", { className: a.signals, "aria-label": "Signals", children: r.signals.map((L, S) => /* @__PURE__ */ p("li", { className: a.chip, children: [
        /* @__PURE__ */ e(ht, { kind: L.kind }),
        L.label
      ] }, S)) }),
      !!r.breakdown?.length && /* @__PURE__ */ e(Nn, { factors: r.breakdown, score: s, scoring: !!r.scoring, reduced: b }),
      /* @__PURE__ */ e($n, { ...t })
    ] }) })
  ] });
}
const Ln = "_root_175bn_1", Tn = "_track_175bn_25", Rn = "_thumb_175bn_34", Dn = "_button_175bn_47", oe = {
  root: Ln,
  track: Tn,
  thumb: Rn,
  button: Dn
};
function En({ label: t, options: r, value: s, onValueChange: o, reduced: u }) {
  const d = fe(), _ = w(null), h = w(null), b = Math.max(0, r.findIndex((i) => i.value === s));
  Xe(_, h, "button", b, u);
  const m = (i) => {
    const f = r.length, c = i.key === "ArrowRight" || i.key === "ArrowDown" ? (b + 1) % f : i.key === "ArrowLeft" || i.key === "ArrowUp" ? (b - 1 + f) % f : i.key === "Home" ? 0 : i.key === "End" ? f - 1 : -1;
    c < 0 || (i.preventDefault(), o(r[c].value), _.current?.querySelectorAll("button")[c]?.focus());
  };
  return /* @__PURE__ */ e("div", { className: oe.root, role: "group", "aria-label": t, children: /* @__PURE__ */ p("div", { ref: _, className: oe.track, children: [
    /* @__PURE__ */ e("span", { ref: h, className: oe.thumb, "aria-hidden": "true" }),
    r.map((i, f) => /* @__PURE__ */ e(
      "button",
      {
        id: `${d}-${i.value}`,
        type: "button",
        className: oe.button,
        "data-value": i.value,
        "aria-pressed": f === b,
        tabIndex: f === b ? 0 : -1,
        onClick: () => o(i.value),
        onKeyDown: m,
        children: i.label
      },
      i.value
    ))
  ] }) });
}
const On = [
  { value: "score", label: "Score" },
  { value: "newest", label: "Newest" }
], Fn = ["hubspot", "salesforce"], z = {
  introLand: 642,
  rescoreLand: 700,
  landStagger: 34,
  rescoreAnnounce: 680,
  introSort: 930,
  introOpen: 800,
  introPush: 1100,
  simulatedPush: 900
}, In = (t, r) => `${t} ${r}${t === 1 ? "" : "s"}`;
function Vn({
  leads: t,
  title: r = "Inbound leads",
  description: s,
  sort: o,
  defaultSort: u,
  onSortChange: d,
  crms: _ = Fn,
  onPush: h,
  onRescore: b,
  autoPlay: m,
  defaultExpandedId: i = null,
  className: f
}) {
  const c = fe(), l = Ze(), x = t === void 0, N = t ?? _t, j = m ?? x, [A, L] = T(() => new Set(j ? N.map((n) => n.id) : [])), S = me(() => N.map((n) => A.has(n.id) && !n.scoring ? { ...n, scoring: !0 } : n), [N, A]), $ = me(() => new Map(S.map((n) => [n.id, gt(n)])), [S]), I = S.some((n) => n.scoring), [R, X] = T(u ?? (j ? "newest" : "score")), D = o ?? R, ee = (n) => {
    o === void 0 && X(n), d?.(n);
  }, q = me(
    () => D === "newest" ? S : [...S].sort((n, g) => $.get(g.id) - $.get(n.id)),
    [S, $, D]
  ), [K, be] = T(i), [we, Ee] = T(_[0]), Y = _.includes(we) ? we : _[0], [Oe, Fe] = T({}), [Ie, Be] = T({}), [Pe, U] = T(""), ce = w(null), W = w(/* @__PURE__ */ new Map()), le = w(/* @__PURE__ */ new Map()), de = w(/* @__PURE__ */ new Set()), ve = w(/* @__PURE__ */ new Set()), te = w(!1), ne = w({ ordered: q, scores: $, crm: Y });
  ne.current = { ordered: q, scores: $, crm: Y };
  const re = (n, g) => {
    const v = window.setTimeout(() => {
      de.current.delete(v), g();
    }, n);
    de.current.add(v);
  };
  H(
    () => () => {
      for (const n of de.current) clearTimeout(n);
      for (const n of ve.current) n.abort();
    },
    []
  );
  const ke = (n, g) => Oe[n.id]?.[g] ?? (n.pushedTo?.includes(g) ? "done" : void 0), ue = (n, g, v) => Fe((k) => ({ ...k, [n]: { ...k[n], [g]: v } })), ye = (n, g) => {
    const v = ie[g];
    ue(n.id, g, "pushing"), U(`Pushing ${n.name} to ${v}`);
    const k = () => {
      ue(n.id, g, "done"), Be((y) => ({ ...y, [n.id]: g })), U(`${n.name} added to ${v} with an open deal.${h ? "" : " Simulated, nothing was sent."}`);
    }, M = () => {
      ue(n.id, g, "error"), U(`Couldn't push ${n.name} to ${v}. Retry from the row.`);
    };
    if (!h) return re(z.simulatedPush, k);
    const C = new AbortController();
    ve.current.add(C), h(n, g, C.signal).then(
      () => !C.signal.aborted && k(),
      () => !C.signal.aborted && M()
    );
  }, xe = (n, g) => {
    const v = ne.current.ordered.filter((k) => g.has(k.id)).map((k) => k.id);
    return v.forEach(
      (k, M) => re(
        n + z.landStagger * M,
        () => L((C) => {
          const y = new Set(C);
          return y.delete(k), y;
        })
      )
    ), n + z.landStagger * Math.max(0, v.length - 1);
  };
  H(() => {
    const n = ce.current;
    if (!j || !n) return;
    const g = new IntersectionObserver(
      ([v]) => {
        if (!v?.isIntersecting) return;
        g.disconnect();
        let k = xe(z.introLand, A);
        const M = (y, B) => {
          k += y, re(k, () => !te.current && B());
        }, C = () => [...N].sort((y, B) => ne.current.scores.get(B.id) - ne.current.scores.get(y.id))[0];
        M(z.introSort, () => ee("score")), M(z.introOpen, () => be(C()?.id ?? null)), M(z.introPush, () => {
          const y = C();
          y && ye(y, _[0]);
        });
      },
      { threshold: 0.35 }
    );
    return g.observe(n), () => g.disconnect();
  }, []);
  const he = w(!1);
  H(() => {
    !he.current || I || A.size || (he.current = !1, U("Leads rescored."));
  }, [I, A]);
  const ze = () => {
    if (te.current = !0, U("Rescoring leads"), b) {
      he.current = !0, b();
      return;
    }
    const n = new Set(N.map((v) => v.id));
    L(n);
    const g = xe(z.rescoreLand, n);
    re(g + z.rescoreAnnounce, () => U("Leads rescored. Simulated with sample data."));
  };
  H(() => {
    const n = ce.current;
    if (!n) return;
    const g = new IntersectionObserver(([v]) => n.toggleAttribute("data-offscreen", !v?.isIntersecting));
    return g.observe(n), () => g.disconnect();
  }, []);
  const V = q.map((n) => n.id), Se = V.join("|"), se = w(null);
  if (!se.current) {
    const n = /* @__PURE__ */ new Map(), g = new J((v) => {
      let k = !1;
      for (const [M, C] of n) {
        C.step(v);
        const y = W.current.get(M);
        y && (y.style.transform = C.resting ? "" : `translateY(${C.x}px)`), C.resting || (k = !0);
      }
      return k;
    });
    se.current = { prev: V, springs: n, ticker: g };
  }
  O(() => {
    const n = se.current, g = n.prev;
    if (n.prev = V, g.join("|") === Se || l) return;
    const v = new Map(V.map((y) => [y, W.current.get(y)?.offsetHeight ?? 0])), k = (y) => {
      let B = 0;
      return new Map(y.map((F) => {
        const ae = B;
        return B += v.get(F) ?? 0, [F, ae];
      }));
    }, M = k(g.filter((y) => v.has(y))), C = k(V);
    for (const y of V) {
      const B = M.get(y);
      if (B === void 0) continue;
      const F = n.springs.get(y) ?? new Z(0, 0.05);
      n.springs.set(y, F), F.snap(B - C.get(y) + (F.resting ? 0 : F.x)), F.target = 0;
      const ae = W.current.get(y);
      ae && !F.resting && (ae.style.transform = `translateY(${F.x}px)`);
    }
    n.ticker.kick();
  }, [Se, l]), O(() => () => se.current?.ticker.stop(), []);
  const Ve = (n, g) => {
    const v = V.length - 1, k = n.key === "ArrowDown" ? Math.min(v, g + 1) : n.key === "ArrowUp" ? Math.max(0, g - 1) : n.key === "Home" ? 0 : n.key === "End" ? v : -1;
    k < 0 || (n.preventDefault(), le.current.get(V[k])?.focus());
  }, Me = De("Rescore"), He = s ?? (I ? `Scoring ${In(S.length, "lead")} with ${Le}` : `${S.length} new today, scored by ${Le}`);
  return /* @__PURE__ */ p(
    "section",
    {
      ref: ce,
      className: f ? `${a.root} ${f}` : a.root,
      "aria-label": r,
      onPointerDownCapture: () => te.current = !0,
      onKeyDownCapture: () => te.current = !0,
      children: [
        /* @__PURE__ */ p("header", { className: a.head, children: [
          /* @__PURE__ */ p("div", { className: a.headText, children: [
            /* @__PURE__ */ e("h3", { className: a.title, children: r }),
            /* @__PURE__ */ p("p", { className: a.meta, children: [
              s === void 0 && /* @__PURE__ */ e(mt, { className: a.metaMark }),
              /* @__PURE__ */ e("span", { className: a.metaText, children: /* @__PURE__ */ e("span", { className: a.swap, children: He }) })
            ] })
          ] }),
          /* @__PURE__ */ p("div", { className: a.headActions, children: [
            /* @__PURE__ */ e(En, { label: "Sort leads", options: On, value: D, onValueChange: ee, reduced: l }),
            (b || x) && /* @__PURE__ */ p(E, { children: [
              /* @__PURE__ */ e(
                Te,
                {
                  ...Me.trigger,
                  variant: "ghost",
                  className: a.iconButton,
                  label: /* @__PURE__ */ e(ct, {}),
                  labelKey: "rescore",
                  reduced: l,
                  "aria-label": "Rescore leads",
                  disabled: I,
                  onClick: ze
                }
              ),
              Me.tooltip
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("ul", { className: a.list, children: q.map((n, g) => {
          const v = _.filter((M) => ke(n, M) === "done"), k = Ie[n.id];
          return /* @__PURE__ */ e(
            Cn,
            {
              lead: n,
              score: $.get(n.id),
              open: K === n.id,
              panelId: `${c}-${n.id}`,
              onToggle: () => be((M) => M === n.id ? null : n.id),
              onRowKeyDown: (M) => Ve(M, g),
              crms: _,
              crm: Y,
              onCrmChange: Ee,
              push: ke(n, Y),
              syncedTo: k && v.includes(k) ? k : v[0] ?? null,
              onPush: () => ye(n, Y),
              reduced: l,
              itemRef: (M) => {
                M ? W.current.set(n.id, M) : W.current.delete(n.id);
              },
              rowRef: (M) => {
                M ? le.current.set(n.id, M) : le.current.delete(n.id);
              }
            },
            n.id
          );
        }) }),
        /* @__PURE__ */ e("p", { className: a.srOnly, "aria-live": "polite", children: Pe })
      ]
    }
  );
}
export {
  Vn as LeadScoring,
  _t as leadScoringSamples
};
