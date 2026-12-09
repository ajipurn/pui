import "./pii-redaction.css";
import { jsx as e, jsxs as l, Fragment as be } from "react/jsx-runtime";
import { useState as x, useEffect as H, useRef as k, useLayoutEffect as ke, useId as Qe, useMemo as vt } from "react";
const Pe = 1 / 240, bt = 26.5;
class kt {
  constructor(s, c, t = 0.3) {
    this.x = s, this.omega = c, this.eps = t, this.target = s;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(s = this.target) {
    this.x = this.target = s, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(s) {
    const c = this.omega * this.omega, t = 2 * this.omega;
    for (let o = Math.min(s, 0.064); o > 1e-9; o -= Pe) {
      const u = Math.min(Pe, o);
      this.v += (-c * (this.x - this.target) - t * this.v) * u, this.x += this.v * u;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class wt {
  constructor(s) {
    this.frame = s;
  }
  frame;
  raf = 0;
  last = 0;
  get running() {
    return this.raf !== 0;
  }
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = () => {
    const s = performance.now(), c = Math.max(0, (s - this.last) / 1e3);
    this.last = s, this.raf = 0, this.frame(c) && (this.raf = requestAnimationFrame(this.run));
  };
}
const et = "(prefers-reduced-motion: reduce)", Nt = () => typeof matchMedia == "function" && matchMedia(et).matches;
function se() {
  const [n, s] = x(Nt);
  return H(() => {
    const c = matchMedia(et), t = () => s(c.matches);
    return t(), c.addEventListener("change", t), () => c.removeEventListener("change", t);
  }, []), n;
}
const St = "_button_ktqb0_2", xt = "_primary_ktqb0_36", qt = "_secondary_ktqb0_42", Mt = "_ghost_ktqb0_48", $t = "_labelSlot_ktqb0_92", It = "_labelContent_ktqb0_104", At = "_labelPhase_ktqb0_110", W = {
  button: St,
  primary: xt,
  secondary: qt,
  ghost: Mt,
  labelSlot: $t,
  labelContent: It,
  labelPhase: At,
  "label-in": "_label-in_ktqb0_1",
  "label-out": "_label-out_ktqb0_1"
};
function De({ variant: n, labelKey: s = "", className: c, children: t, ref: o, ...u }) {
  const m = se(), d = k(null), v = k(null), f = k(t), [b, O] = x({ key: s, leaving: null, n: 0 });
  let p = b;
  p.key !== s && (p = { key: s, leaving: m ? null : f.current, n: p.n + 1 }, O(p)), f.current = t;
  const M = k(null);
  if (!M.current) {
    const _ = new kt(0, bt, 0.2), g = new wt((N) => (_.step(N), d.current && (d.current.style.width = `${_.x}px`), !_.resting));
    M.current = { spring: _, ticker: g };
  }
  return ke(() => {
    const _ = v.current, g = d.current, N = M.current;
    if (!_ || !g) return;
    const C = _.getBoundingClientRect().width;
    if (p.n === 0 || m) {
      N.spring.snap(C), N.ticker.stop(), g.style.width = `${C}px`;
      return;
    }
    N.spring.target = C, N.ticker.kick();
  }, [p.n, m]), ke(() => () => M.current?.ticker.stop(), []), /* @__PURE__ */ e("button", { ref: o, type: "button", className: [W.button, W[n], c].filter(Boolean).join(" "), ...u, children: /* @__PURE__ */ l("span", { ref: d, className: W.labelSlot, "data-morphing": p.leaving ? "" : void 0, children: [
    p.leaving ? /* @__PURE__ */ e(
      "span",
      {
        className: W.labelPhase,
        "data-exit": "",
        "aria-hidden": "true",
        onAnimationEnd: (_) => _.target === _.currentTarget && O((g) => g.n === p.n ? { ...g, leaving: null } : g),
        children: p.leaving
      },
      `out-${p.n}`
    ) : null,
    /* @__PURE__ */ e("span", { ref: v, className: W.labelContent, children: /* @__PURE__ */ e("span", { className: W.labelPhase, "data-enter": p.n > 0 && !m ? "" : void 0, children: t }, p.n) })
  ] }) });
}
const L = ({ size: n = 16, children: s, ...c }) => /* @__PURE__ */ e("svg", { xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...c, children: s }), Lt = (n) => /* @__PURE__ */ l(L, { size: 14, ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "8", r: "5" }),
  /* @__PURE__ */ e("path", { d: "M20 21a8 8 0 0 0-16 0" })
] }), Ct = (n) => /* @__PURE__ */ l(L, { size: 14, ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ e("path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" })
] }), Rt = (n) => /* @__PURE__ */ e(L, { size: 14, ...n, children: /* @__PURE__ */ e("path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" }) }), Tt = (n) => /* @__PURE__ */ l(L, { size: 14, ...n, children: [
  /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
  /* @__PURE__ */ e("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
  /* @__PURE__ */ e("path", { d: "M6 14h2" })
] }), Fe = (n) => /* @__PURE__ */ l(L, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ e("path", { d: "m9 12 2 2 4-4" })
] }), Et = (n) => /* @__PURE__ */ l(L, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }),
  /* @__PURE__ */ e("path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }),
  /* @__PURE__ */ e("path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }),
  /* @__PURE__ */ e("path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }),
  /* @__PURE__ */ e("path", { d: "M7 8h8" }),
  /* @__PURE__ */ e("path", { d: "M7 12h10" }),
  /* @__PURE__ */ e("path", { d: "M7 16h6" })
] }), Ot = (n) => /* @__PURE__ */ e(L, { size: 12, fill: "currentColor", strokeWidth: "2", ...n, children: /* @__PURE__ */ e("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), He = (n) => /* @__PURE__ */ l(L, { ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Pt = (n) => /* @__PURE__ */ l(L, { ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Dt = (n) => /* @__PURE__ */ l(L, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" }),
  /* @__PURE__ */ e("path", { d: "M6 12h16" })
] }), ze = (n) => /* @__PURE__ */ l(L, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), Ft = (n) => /* @__PURE__ */ l("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Ht = (n) => /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", width: "16", height: "16", "aria-hidden": "true", focusable: "false", style: { color: "#D97757" }, ...n, children: /* @__PURE__ */ e("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }), zt = [[0, 1], [0.15, 0.966], [0.3, 0.868], [0.45, 0.712], [0.6, 0.512], [0.72, 0.334], [0.84, 0.16], [1, 0]], Be = [[39, -1.4, 95.5, "#eca45c"], [6.5, 59.7, 89.1, "#3153fe"], [66, 48.1, 84.5, "#f3dd70"], [64.3, 28.4, 82.1, "#3f96ed"], [58.9, 86.8, 73.7, "#3f96ed"], [75.7, 63.5, 64.6, "#3153fe"], [57.6, 60.3, 51.6, "#3f96ed"], [30.4, 23.4, 49.7, "#eca45c"], [67.2, 34.3, 45.4, "#f3dd70"]], fe = { cx: 21.7, cy: 32.3, r: 43.2 };
function Bt() {
  const n = Qe();
  return /* @__PURE__ */ l("svg", { viewBox: "0 0 100 100", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ l("defs", { children: [
      Be.map(([s, c, t, o], u) => /* @__PURE__ */ e("radialGradient", { id: `${n}-${u}`, cx: s, cy: c, r: t, gradientUnits: "userSpaceOnUse", children: zt.map(([m, d]) => /* @__PURE__ */ e("stop", { offset: m, stopColor: o, stopOpacity: d }, m)) }, u)),
      /* @__PURE__ */ l("radialGradient", { id: `${n}-h`, cx: fe.cx, cy: fe.cy, r: fe.r, gradientUnits: "userSpaceOnUse", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#fff", stopOpacity: "0.15" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#fff", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ l("filter", { id: `${n}-blur`, x: "0", y: "0", width: "100", height: "100", filterUnits: "userSpaceOnUse", colorInterpolationFilters: "sRGB", children: [
        /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "11" }),
        /* @__PURE__ */ e("feComponentTransfer", { children: /* @__PURE__ */ e("feFuncA", { type: "table", tableValues: "1 1" }) })
      ] })
    ] }),
    /* @__PURE__ */ l("g", { filter: `url(#${n}-blur)`, children: [
      /* @__PURE__ */ e("rect", { x: "-55", y: "-55", width: "210", height: "210", fill: "#3f96ed" }),
      Be.map((s, c) => /* @__PURE__ */ e("rect", { x: "-55", y: "-55", width: "210", height: "210", fill: `url(#${n}-${c})` }, c)),
      /* @__PURE__ */ e("rect", { x: "-55", y: "-55", width: "210", height: "210", fill: `url(#${n}-h)` })
    ] })
  ] });
}
const Ut = ["name", "email", "phone", "card"], Wt = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g, Gt = new RegExp("(?<![\\d])\\d(?:[ -]?\\d){12,18}(?![\\d])", "g"), Vt = new RegExp("(?<![\\w+]|\\d[\\s.-])(?:\\+\\d{1,3}[\\s.-]?)?(?:\\(\\d{1,4}\\)[\\s.-]?)?\\d{2,4}(?:[\\s.-]\\d{2,4}){1,4}(?![\\s.-]?\\d|\\w)", "g"), Kt = /^\d{4}-\d{2}-\d{2}$/, Zt = /\b(?:[Ii]['’]m|[Ii] am|[Tt]his is|[Mm]y name is)\s+([A-Z][\p{L}'-]+(?:\s+[A-Z][\p{L}'-]+){0,2})/gu, Ue = (n) => n.replace(/\D/g, "");
function jt(n) {
  let s = 0;
  for (let c = 0; c < n.length; c++) {
    let t = Number(n[n.length - 1 - c]);
    c % 2 && (t *= 2, t > 9 && (t -= 9)), s += t;
  }
  return s % 10 === 0;
}
const Yt = (n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function We(n, { names: s = [] } = {}) {
  const c = [];
  for (const t of n.matchAll(Wt)) c.push({ type: "email", start: t.index, end: t.index + t[0].length });
  for (const t of n.matchAll(Gt)) {
    const o = Ue(t[0]);
    o.length >= 13 && o.length <= 19 && jt(o) && c.push({ type: "card", start: t.index, end: t.index + t[0].length });
  }
  for (const t of n.matchAll(Vt)) {
    const o = Ue(t[0]).length;
    o >= 7 && o <= 15 && !Kt.test(t[0]) && c.push({ type: "phone", start: t.index, end: t.index + t[0].length });
  }
  for (const t of s.filter(Boolean))
    for (const o of n.matchAll(new RegExp(`(?<![\\p{L}])${Yt(t)}(?![\\p{L}])`, "gu"))) c.push({ type: "name", start: o.index, end: o.index + t.length });
  for (const t of n.matchAll(Zt)) {
    const o = t.index + t[0].length - t[1].length;
    c.push({ type: "name", start: o, end: o + t[1].length });
  }
  return tt(c);
}
function tt(n) {
  const s = [...n].sort((t, o) => t.start - o.start || o.end - t.end), c = [];
  for (const t of s) t.end > t.start && (!c.length || t.start >= c[c.length - 1].end) && c.push(t);
  return c;
}
function Ge(n, s) {
  const c = { name: 0, email: 0, phone: 0, card: 0 }, t = /* @__PURE__ */ new Map(), o = [];
  let u = "", m = 0;
  for (const d of tt(s)) {
    if (d.start < 0 || d.end > n.length) continue;
    const v = n.slice(d.start, d.end), f = `${d.type}:${v}`;
    let b = t.get(f);
    b || (b = `[${d.type.toUpperCase()}_${++c[d.type]}]`, t.set(f, b)), o.push({ ...d, value: v, token: b }), u += n.slice(m, d.start) + b, m = d.end;
  }
  return { prompt: u + n.slice(m), entities: o };
}
function Xt(n, s) {
  const c = new Map(s.map((t) => [t.token, t.value]));
  return n.replace(/\[(?:NAME|EMAIL|PHONE|CARD)_\d+\]/g, (t) => c.get(t) ?? t);
}
function nt(n) {
  const s = [];
  let c = 0;
  for (const t of n.matchAll(/\[(NAME|EMAIL|PHONE|CARD)_\d+\]/g))
    t.index > c && s.push({ text: n.slice(c, t.index) }), s.push({ text: t[0], type: t[1].toLowerCase() }), c = t.index + t[0].length;
  return c < n.length && s.push({ text: n.slice(c) }), s;
}
const _e = "Hi, this is Sofia Ramirez. I was charged twice for my October 24 order on the card 4539 1488 0343 6467. Could you refund the duplicate $48.00? You can reach me at sofia.ramirez@fastmail.com or +1 415 555 0132.", Ve = ["Sofia Ramirez"], Ke = "Thanks, [NAME_1]. I can see two charges of $48.00 on [CARD_1] from October 24, and the second one is a duplicate. I have started a refund, which usually lands in 3 to 5 business days. A confirmation is on its way to [EMAIL_1], and we will text [PHONE_1] if we need anything else.", Jt = "_root_cnq8m_1", Qt = "_section_cnq8m_50", en = "_head_cnq8m_56", tn = "_swap_cnq8m_65", nn = "_swapItem_cnq8m_72", an = "_label_cnq8m_102", sn = "_toggle_cnq8m_118", cn = "_toggleLabel_cnq8m_125", rn = "_switchTrack_cnq8m_164", on = "_switchThumb_cnq8m_193", ln = "_well_cnq8m_224", dn = "_field_cnq8m_235", hn = "_stack_cnq8m_240", un = "_layer_cnq8m_246", mn = "_mark_cnq8m_294", pn = "_token_cnq8m_309", gn = "_types_cnq8m_321", fn = "_type_cnq8m_321", _n = "_typeIcon_cnq8m_339", yn = "_typeLabel_cnq8m_349", vn = "_typeDetail_cnq8m_363", bn = "_typeToken_cnq8m_376", kn = "_typeMore_cnq8m_384", wn = "_flow_cnq8m_389", Nn = "_node_cnq8m_398", Sn = "_avatar_cnq8m_417", xn = "_nodeLabel_cnq8m_436", qn = "_modelName_cnq8m_440", Mn = "_guardIcon_cnq8m_444", $n = "_nodeMark_cnq8m_455", In = "_replyMark_cnq8m_456", An = "_leg_cnq8m_470", Ln = "_legLine_cnq8m_477", Cn = "_legTrack_cnq8m_491", Rn = "_dot_cnq8m_496", Tn = "_replyMeta_cnq8m_507", En = "_replyRestored_cnq8m_513", On = "_wellClip_cnq8m_526", Pn = "_replyWell_cnq8m_531", Dn = "_placeholder_cnq8m_535", Fn = "_thinking_cnq8m_548", Hn = "_chunk_cnq8m_552", zn = "_footer_cnq8m_563", Bn = "_status_cnq8m_574", Un = "_statusSwap_cnq8m_581", Wn = "_statusIcon_cnq8m_589", Gn = "_spinner_cnq8m_611", Vn = "_statusLabel_cnq8m_621", Kn = "_simulated_cnq8m_625", Zn = "_actions_cnq8m_632", jn = "_resetSlot_cnq8m_639", Yn = "_action_cnq8m_632", Xn = "_accent_cnq8m_648", Jn = "_srOnly_cnq8m_652", Qn = "_you_cnq8m_678", a = {
  root: Jt,
  section: Qt,
  head: en,
  swap: tn,
  swapItem: nn,
  label: an,
  toggle: sn,
  toggleLabel: cn,
  switch: "_switch_cnq8m_136",
  switchTrack: rn,
  switchThumb: on,
  well: ln,
  field: dn,
  stack: hn,
  layer: un,
  mark: mn,
  token: pn,
  types: gn,
  type: fn,
  typeIcon: _n,
  typeLabel: yn,
  typeDetail: vn,
  typeToken: bn,
  typeMore: kn,
  flow: wn,
  node: Nn,
  avatar: Sn,
  nodeLabel: xn,
  modelName: qn,
  guardIcon: Mn,
  nodeMark: $n,
  replyMark: In,
  leg: An,
  legLine: Ln,
  legTrack: Cn,
  dot: Rn,
  replyMeta: Tn,
  replyRestored: En,
  wellClip: On,
  replyWell: Pn,
  placeholder: Dn,
  thinking: Fn,
  chunk: Hn,
  footer: zn,
  status: Bn,
  statusSwap: Un,
  statusIcon: Wn,
  spinner: Gn,
  statusLabel: Vn,
  simulated: Kn,
  actions: Zn,
  resetSlot: jn,
  action: Yn,
  accent: Xn,
  srOnly: Jn,
  you: Qn
};
function K({ swapKey: n, children: s, className: c }) {
  const t = se(), o = k(s), [u, m] = x({ key: n, leaving: null, n: 0 });
  let d = u;
  return d.key !== n && (d = { key: n, leaving: t ? null : { n: d.n, node: o.current }, n: d.n + 1 }, m(d)), o.current = s, /* @__PURE__ */ l("span", { className: c ? `${a.swap} ${c}` : a.swap, children: [
    /* @__PURE__ */ e("span", { className: a.swapItem, "data-enter": d.n > 0 && !t ? "" : void 0, children: s }, d.n),
    d.leaving ? /* @__PURE__ */ e(
      "span",
      {
        className: a.swapItem,
        "data-exit": "",
        "aria-hidden": "true",
        onAnimationEnd: (v) => v.target === v.currentTarget && m((f) => f.n === d.n ? { ...f, leaving: null } : f),
        children: d.leaving.node
      },
      `out-${d.leaving.n}`
    ) : null
  ] });
}
const ea = "_shimmer_axawn_1", ta = "_stage_axawn_8", na = "_label_axawn_15", ne = {
  shimmer: ea,
  stage: ta,
  label: na
}, Z = 1800, ye = 600, aa = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function Ze(n) {
  const s = (n * 100).toFixed(2), c = n * 4.4, t = (u) => `color-mix(in oklab, var(--ts-highlight) ${u.toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${aa.map(([u, m]) => `${t(m)} calc(${s}% + ${(c + u).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function j({ children: n, active: s = !0, className: c, truncate: t }) {
  const o = k(null), u = !se() && s;
  return H(() => {
    const m = o.current;
    if (!m || !u) return;
    let d = 0, v = -160, f = 0, b = !0;
    const O = (N) => {
      d = 0, f && (v += Math.min(N - f, 64)), f = N;
      const C = (v % (Z + ye) + Z + ye) % (Z + ye);
      m.style.backgroundImage = Ze(v < 0 || C > Z ? 0 : C / Z), p();
    }, p = () => {
      !d && b && document.visibilityState === "visible" && (d = requestAnimationFrame(O));
    }, M = () => {
      cancelAnimationFrame(d), d = 0, f = 0;
    }, _ = new IntersectionObserver(
      ([N]) => {
        b = N.isIntersecting, b ? p() : M();
      },
      { rootMargin: "64px" }
    );
    _.observe(m);
    const g = () => document.visibilityState === "visible" ? p() : M();
    return document.addEventListener("visibilitychange", g), m.style.backgroundImage = Ze(0), p(), () => {
      M(), _.disconnect(), document.removeEventListener("visibilitychange", g), m.style.backgroundImage = "";
    };
  }, [u]), /* @__PURE__ */ e("span", { className: c ? `${ne.shimmer} ${c}` : ne.shimmer, "data-state": u ? "active" : "idle", "data-truncate": t || void 0, "aria-busy": u || void 0, children: /* @__PURE__ */ e("span", { className: ne.stage, children: /* @__PURE__ */ e("span", { ref: o, className: ne.label, children: n }) }) });
}
const ve = {
  name: { label: "Name", Icon: Lt },
  email: { label: "Email", Icon: Ct },
  phone: { label: "Phone", Icon: Rt },
  card: { label: "Card", Icon: Tt }
}, w = {
  firstHit: 380,
  hitGap: 120,
  settle: 330,
  hop: 460,
  think: 700,
  chunk: 34,
  afterStream: 270,
  autoFirstScan: 1500,
  autoScan: 920,
  autoSend: 630,
  autoRestart: 2800
}, je = [3, 4, 5, 6], sa = ["scanning", "sending", "thinking", "streaming", "restoring"], F = (n, s) => new Promise((c, t) => {
  if (s.aborted) return t(s.reason);
  const o = setTimeout(c, n);
  s.addEventListener("abort", () => (clearTimeout(o), t(s.reason)), { once: !0 });
});
function ca(n) {
  const s = n.match(/\S+\s*/g) ?? [], c = [];
  for (let t = 0, o = 0; t < s.length; o++) {
    const u = je[o % je.length];
    c.push(s.slice(t, t + u).join("")), t += u;
  }
  return c;
}
function Ye(n, s) {
  const c = new Map(s.map((t) => [t.token, t]));
  return nt(n).map((t) => {
    const o = t.type ? c.get(t.text) : void 0;
    return o ? { text: o.value, type: o.type } : { text: t.text };
  });
}
const ae = (n) => ({ "--t": `var(--pr-${n})` });
function Xe({ text: n }) {
  return /* @__PURE__ */ e(be, { children: nt(n).map(
    (s, c) => s.type ? /* @__PURE__ */ e("span", { className: a.token, "data-type": s.type, style: ae(s.type), children: s.text }, c) : s.text
  ) });
}
function Je({ active: n, hop: s, reduced: c }) {
  const t = k(null), o = k(null);
  return ke(() => {
    if (!s || c || !t.current || !o.current) return;
    const u = ["none", "translateX(100%)"], m = s.dir === "fwd" ? u : [...u].reverse(), d = { duration: w.hop, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }, v = t.current.animate(m.map((b) => ({ transform: b })), d), f = o.current.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], d);
    return () => {
      v.cancel(), f.cancel();
    };
  }, [s, c]), /* @__PURE__ */ l("span", { className: a.leg, "data-active": n || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ e("span", { className: a.legLine }),
    s ? /* @__PURE__ */ e("span", { ref: t, className: a.legTrack, style: { transform: s.dir === "fwd" ? "translateX(100%)" : "none" }, children: /* @__PURE__ */ e("span", { ref: o, className: a.dot, style: { opacity: 0 } }) }) : null
  ] });
}
function oa({
  defaultMessage: n = _e,
  editable: s = !0,
  names: c = Ve,
  detect: t,
  send: o,
  model: u = { name: "Claude Sonnet 5.5" },
  autoPlay: m = !0,
  showOriginal: d,
  defaultShowOriginal: v = !1,
  onShowOriginalChange: f,
  onRedact: b,
  onReply: O,
  onPhaseChange: p,
  className: M
}) {
  const _ = Qe(), g = se(), N = k(null), C = k(null), we = k(null), [$, at] = x(n), [r, I] = x("idle"), [A, ce] = x(null), [Ne, z] = x(0), [Se, B] = x(null), [st, Y] = x(null), [G, xe] = x(null), [X, re] = x(null), [ct, rt] = x(v), [qe, Me] = x(m), [$e, it] = x(!1), Ie = k(0), T = d ?? ct, ie = sa.includes(r), Ae = !o, P = A?.entities ?? [], Le = u.mark ?? /* @__PURE__ */ e(Ht, {}), ot = u.name.split(" ")[0], oe = k({ message: $, names: c, detect: t, send: o, onRedact: b, onReply: O, entities: P, prompt: A?.prompt ?? "" });
  oe.current = { message: $, names: c, detect: t, send: o, onRedact: b, onReply: O, entities: P, prompt: A?.prompt ?? "" };
  const V = k(null), Ce = () => {
    V.current?.abort();
    const i = new AbortController();
    return V.current = i, i.signal;
  };
  H(() => () => V.current?.abort(), []);
  const J = (i, h) => re((y) => ({ leg: i, dir: h, n: (y?.n ?? 0) + 1 })), Q = async () => {
    const i = Ce(), { message: h, names: y, detect: S, onRedact: D } = oe.current;
    B(null), Y(null), xe(null), z(0), I("scanning"), J(0, "fwd");
    try {
      const E = S ? await S(h, i) : We(h, { names: y }), R = Ge(h, E);
      if (ce(R), g) z(R.entities.length);
      else for (let q = 0; q < R.entities.length; q++)
        await F(q ? w.hitGap : w.firstHit, i), z(q + 1);
      await F(R.entities.length && !g ? w.settle : w.firstHit + w.settle, i), z(R.entities.length), I("redacted"), D?.(R);
    } catch {
    }
  }, le = async () => {
    const i = Ce(), { send: h, prompt: y, entities: S, onReply: D } = oe.current;
    B(null), Y(null), I("sending"), J(1, "fwd");
    try {
      await F(w.hop, i), I("thinking");
      let E;
      try {
        E = h ? await h(y, i) : (await F(w.think, i), Ke);
      } catch (q) {
        if (i.aborted) return;
        Y(q instanceof Error ? q.message : String(q)), I("error");
        return;
      }
      const R = g ? [E] : ca(E);
      I("streaming"), J(1, "back");
      for (let q = 0; q < R.length; q++)
        q && await F(w.chunk, i), xe({ raw: E, chunks: R, shown: q + 1 });
      await F(w.afterStream, i), I("restoring"), J(0, "back"), await F(w.hop, i), I("done"), D?.({ raw: E, restored: Xt(E, S) });
    } catch {
    }
  }, lt = () => {
    V.current?.abort(), re(null), r === "scanning" ? (ce(null), z(0), I("idle"), B("Scan stopped")) : (I("redacted"), B("Stopped. No reply was shown"));
  }, de = k(!1), Re = (i) => {
    V.current?.abort(), ce(null), z(0), B(null), Y(null), re(null), I("idle"), de.current = i;
  };
  H(() => {
    r === "idle" && de.current && (de.current = !1, C.current?.focus());
  }, [r]);
  const dt = (i) => {
    d === void 0 && rt(i), f?.(i);
  }, ee = (i) => (...h) => {
    Me(!1), i(...h);
  }, Te = k(r);
  H(() => {
    Te.current !== r && (Te.current = r, p?.(r));
  }, [r, p]), H(() => {
    const i = N.current;
    if (!i) return;
    const h = new IntersectionObserver(([y]) => it(y.isIntersecting), { threshold: 0.25 });
    return h.observe(i), () => h.disconnect();
  }, []), H(() => {
    if (!qe || g || !$e) return;
    let i = 0;
    return r === "idle" && $.trim() ? i = window.setTimeout(() => {
      Ie.current++, Q();
    }, Ie.current ? w.autoScan : w.autoFirstScan) : r === "redacted" ? i = window.setTimeout(() => {
      le();
    }, w.autoSend) : r === "done" && (i = window.setTimeout(() => Re(!1), w.autoRestart)), () => clearTimeout(i);
  }, [qe, g, $e, r]);
  const ht = (i) => {
    if (i.key === "Enter" && (i.metaKey || i.ctrlKey)) {
      if (i.preventDefault(), !$.trim()) return;
      Me(!1), we.current?.focus(), Q();
    }
  }, he = P.length, ue = Se ?? {
    idle: $.trim() ? "Ready to scan" : "Add a message to scan",
    scanning: "Scanning for personal data",
    redacted: he ? `${he} ${he === 1 ? "item" : "items"} redacted` : "No personal data found",
    sending: "Sending the safe prompt",
    thinking: `Waiting for ${ot}`,
    streaming: "Receiving the reply",
    restoring: "Restoring your details",
    done: "Reply restored",
    error: st ?? "Something went wrong"
  }[r], Ee = r === "error" ? "danger" : r === "redacted" && !Se || r === "done" ? "success" : void 0, ut = `${ue}.${Ae && ["streaming", "restoring", "done"].includes(r) ? " Simulated, nothing was sent." : ""}`, mt = ie ? /* @__PURE__ */ e(Ft, { className: a.spinner }) : r === "error" ? /* @__PURE__ */ e(Pt, {}) : Ee === "success" ? /* @__PURE__ */ e(He, {}) : /* @__PURE__ */ e(Fe, {}), pt = r !== "idle" && r !== "scanning", gt = (i) => {
    if (r === "idle") return { state: "idle", detail: "Not scanned" };
    const h = P.filter((S) => S.type === i);
    if ((r === "scanning" ? P.slice(0, Ne).filter((S) => S.type === i) : h).length) {
      const S = [...new Set(h.map((D) => D.token))];
      return { state: "found", detail: S[0], more: S.length - 1 };
    }
    return pt ? { state: "none", detail: "None found" } : { state: "checking", detail: "Checking" };
  }, me = r === "idle" || r === "scanning" || !A ? "Message" : T ? "Original message" : "Safe prompt", ft = vt(() => Ye(Ke, Ge(_e, We(_e, { names: Ve })).entities), []), Oe = r === "streaming" || r === "restoring" || r === "done", pe = !!G && (r === "restoring" || r === "done"), _t = pe ? Ye(G.raw, P) : ft, ge = r === "streaming" ? "placeholders" : r === "restoring" || r === "done" ? "restored" : "", te = r === "thinking", U = ie ? { key: "stop", label: "Stop", icon: /* @__PURE__ */ e(Ot, {}), variant: "secondary", run: lt } : r === "redacted" ? { key: "send", label: "Send", icon: /* @__PURE__ */ e(Dt, {}), variant: "primary", run: () => {
    le();
  } } : r === "done" ? { key: "again", label: "Run again", icon: /* @__PURE__ */ e(ze, {}), variant: "secondary", run: () => {
    Q();
  } } : r === "error" ? { key: "retry", label: "Retry", icon: /* @__PURE__ */ e(ze, {}), variant: "secondary", run: () => {
    le();
  } } : { key: "scan", label: "Scan", icon: /* @__PURE__ */ e(Et, {}), variant: "primary", run: () => {
    Q();
  } }, yt = r === "redacted" || r === "done" || r === "error";
  return /* @__PURE__ */ l("div", { ref: N, className: M ? `${a.root} ${M}` : a.root, "data-phase": r, children: [
    /* @__PURE__ */ l("section", { className: a.section, "aria-label": me, children: [
      /* @__PURE__ */ l("div", { className: a.head, children: [
        /* @__PURE__ */ e(K, { swapKey: me, className: a.label, children: /* @__PURE__ */ e("span", { "aria-hidden": "true", children: me }) }),
        /* @__PURE__ */ l("span", { className: a.toggle, children: [
          /* @__PURE__ */ e("label", { htmlFor: `${_}-original`, className: a.toggleLabel, "data-disabled": !A || r === "scanning" || void 0, children: "Show original" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "switch",
              id: `${_}-original`,
              className: a.switch,
              "aria-checked": T,
              "data-state": T ? "checked" : "unchecked",
              disabled: !A || r === "scanning",
              onClick: ee(() => dt(!T)),
              children: /* @__PURE__ */ e("span", { className: a.switchTrack, children: /* @__PURE__ */ e("span", { className: a.switchThumb }) })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: a.well, children: /* @__PURE__ */ e("div", { className: a.stack, children: r === "idle" ? s ? /* @__PURE__ */ l(be, { children: [
        /* @__PURE__ */ l("p", { className: a.layer, "data-on": "", "data-editing": "", "aria-hidden": "true", children: [
          $,
          "​"
        ] }),
        /* @__PURE__ */ e(
          "textarea",
          {
            ref: C,
            className: a.field,
            spellCheck: !1,
            rows: 1,
            "aria-label": "Message to check for personal data",
            placeholder: "Paste a message with a name, email, phone number or card",
            value: $,
            onChange: ee((i) => {
              at(i.target.value), B(null);
            }),
            onKeyDown: ht
          }
        )
      ] }) : /* @__PURE__ */ e("p", { className: a.layer, "data-on": "", children: $ }) : /* @__PURE__ */ l(be, { children: [
        /* @__PURE__ */ e("p", { className: a.layer, "data-on": r === "scanning" || T || !A || void 0, "aria-hidden": r !== "scanning" && !T && !!A || void 0, children: (() => {
          const i = [];
          let h = 0;
          return P.forEach((y, S) => {
            i.push($.slice(h, y.start));
            const D = r !== "scanning" || S < Ne;
            i.push(
              /* @__PURE__ */ e("mark", { className: a.mark, "data-type": y.type, "data-hit": D || void 0, "aria-label": `${ve[y.type].label}, redacted as ${y.token.slice(1, -1)}`, style: ae(y.type), children: y.value }, S)
            ), h = y.end;
          }), i.push($.slice(h), "​"), i;
        })() }),
        A && r !== "scanning" ? /* @__PURE__ */ e("p", { className: a.layer, "data-on": !T || void 0, "aria-hidden": T || void 0, children: /* @__PURE__ */ e(Xe, { text: A.prompt }) }) : null
      ] }) }) }),
      /* @__PURE__ */ e("ul", { className: a.types, "aria-label": "Detected entities", children: Ut.map((i) => {
        const h = gt(i), { Icon: y } = ve[i];
        return /* @__PURE__ */ l("li", { className: a.type, "data-type": i, "data-state": h.state, style: ae(i), children: [
          /* @__PURE__ */ e(y, { className: a.typeIcon }),
          /* @__PURE__ */ e("span", { className: a.typeLabel, children: ve[i].label }),
          /* @__PURE__ */ e(K, { swapKey: `${h.state}:${h.detail}`, className: a.typeDetail, children: h.state === "found" ? /* @__PURE__ */ l("span", { className: a.typeToken, children: [
            h.detail,
            h.more ? /* @__PURE__ */ l("span", { className: a.typeMore, children: [
              " +",
              h.more
            ] }) : null
          ] }) : h.state === "checking" ? /* @__PURE__ */ e(j, { children: "Checking" }) : /* @__PURE__ */ e("span", { children: h.detail }) })
        ] }, i);
      }) })
    ] }),
    /* @__PURE__ */ l("div", { className: a.flow, "aria-hidden": "true", children: [
      /* @__PURE__ */ l("span", { className: a.node, "data-active": r === "done" || void 0, children: [
        /* @__PURE__ */ e("span", { className: a.avatar, role: "img", "aria-label": "Sofia Ramirez", children: /* @__PURE__ */ e(Bt, {}) }),
        /* @__PURE__ */ e("span", { className: `${a.nodeLabel} ${a.you}`, children: "You" })
      ] }),
      /* @__PURE__ */ e(Je, { active: r === "scanning" || r === "restoring", hop: X?.leg === 0 ? X : null, reduced: g }),
      /* @__PURE__ */ l("span", { className: a.node, "data-active": r === "scanning" || r === "restoring" || void 0, children: [
        /* @__PURE__ */ e(Fe, { className: a.guardIcon, "data-on": A && r !== "scanning" || void 0 }),
        /* @__PURE__ */ e(j, { active: r === "scanning" || r === "restoring", className: a.nodeLabel, children: "PII guard" })
      ] }),
      /* @__PURE__ */ e(Je, { active: r === "sending" || r === "streaming", hop: X?.leg === 1 ? X : null, reduced: g }),
      /* @__PURE__ */ l("span", { className: a.node, "data-active": te || r === "streaming" || void 0, children: [
        /* @__PURE__ */ e("span", { className: a.nodeMark, children: Le }),
        /* @__PURE__ */ e(j, { active: te || r === "streaming", truncate: !0, className: `${a.nodeLabel} ${a.modelName}`, children: u.name })
      ] })
    ] }),
    /* @__PURE__ */ l("section", { className: a.section, "aria-labelledby": `${_}-reply`, children: [
      /* @__PURE__ */ l("div", { className: a.head, children: [
        /* @__PURE__ */ l("span", { className: a.label, children: [
          /* @__PURE__ */ e("span", { className: a.replyMark, "aria-hidden": "true", children: Le }),
          /* @__PURE__ */ l("span", { id: `${_}-reply`, children: [
            "Reply from ",
            u.name
          ] })
        ] }),
        /* @__PURE__ */ e(K, { swapKey: ge, className: a.replyMeta, children: ge === "placeholders" ? /* @__PURE__ */ e("span", { children: "With placeholders" }) : ge === "restored" ? /* @__PURE__ */ l("span", { className: a.replyRestored, children: [
          /* @__PURE__ */ e(He, { width: 14, height: 14 }),
          "Restored"
        ] }) : /* @__PURE__ */ e("span", {}) })
      ] }),
      /* @__PURE__ */ e("div", { className: a.wellClip, children: /* @__PURE__ */ e("div", { className: `${a.well} ${a.replyWell}`, children: /* @__PURE__ */ l("div", { className: a.stack, children: [
        /* @__PURE__ */ e("p", { className: `${a.layer} ${a.placeholder}`, "data-on": !Oe || void 0, "aria-hidden": Oe || void 0, children: /* @__PURE__ */ e(K, { swapKey: te ? "thinking" : "placeholder", children: te ? /* @__PURE__ */ e(j, { className: a.thinking, children: "Thinking" }) : /* @__PURE__ */ e("span", { children: "The reply shows here, with your details put back." }) }) }),
        G ? /* @__PURE__ */ e("p", { className: a.layer, "data-on": r === "streaming" || void 0, "aria-hidden": r !== "streaming" || void 0, children: G.chunks.slice(0, G.shown).map((i, h) => /* @__PURE__ */ e("span", { className: a.chunk, children: /* @__PURE__ */ e(Xe, { text: i }) }, h)) }) : null,
        /* @__PURE__ */ e("p", { className: a.layer, "data-on": pe || void 0, "aria-hidden": !pe || void 0, children: _t.map(
          (i, h) => i.type ? /* @__PURE__ */ e("mark", { className: a.mark, "data-type": i.type, "data-hit": "", style: ae(i.type), children: i.text }, h) : i.text
        ) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ l("div", { className: a.footer, children: [
      /* @__PURE__ */ e("span", { className: a.status, "data-tone": Ee, children: /* @__PURE__ */ l(K, { swapKey: ue, className: a.statusSwap, children: [
        /* @__PURE__ */ e("span", { className: a.statusIcon, "aria-hidden": "true", children: mt }),
        /* @__PURE__ */ e(j, { active: ie, truncate: !0, className: a.statusLabel, children: ue }),
        r === "done" && Ae ? /* @__PURE__ */ e("span", { className: a.simulated, children: "Simulated" }) : null
      ] }) }),
      /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: ut }),
      /* @__PURE__ */ l("span", { className: a.actions, children: [
        yt ? /* @__PURE__ */ e("span", { className: a.resetSlot, children: /* @__PURE__ */ e(De, { variant: "ghost", className: a.action, onClick: ee(() => Re(!0)), children: "Reset" }) }) : null,
        /* @__PURE__ */ l(
          De,
          {
            ref: we,
            variant: U.variant,
            labelKey: U.key,
            className: U.variant === "primary" ? `${a.action} ${a.accent}` : a.action,
            disabled: r === "idle" && !$.trim(),
            onClick: ee(U.run),
            children: [
              U.icon,
              U.label
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  oa as PiiRedaction,
  We as detectPii,
  _e as piiSampleMessage,
  Ge as redactPii,
  Xt as restorePii
};
