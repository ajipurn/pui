import "./generation-stats.css";
import { jsxs as d, Fragment as B, jsx as e } from "react/jsx-runtime";
import { useState as M, useEffect as y, useRef as _, useLayoutEffect as fe, useId as q, useCallback as H } from "react";
const Ne = "_root_1aava_1", Se = "_srOnly_1aava_37", Te = "_num_1aava_46", $e = "_card_1aava_52", Ie = "_head_1aava_66", Le = "_mark_1aava_76", Fe = "_model_1aava_82", Ee = "_status_1aava_92", Oe = "_statusInner_1aava_102", Ge = "_statusIcon_1aava_134", Be = "_statusLabel_1aava_155", De = "_spinner_1aava_159", ze = "_check_1aava_170", Ae = "_button_1aava_181", Pe = "_ghost_1aava_209", Re = "_secondary_1aava_215", He = "_labelPhase_1aava_247", Ue = "_copy_1aava_260", je = "_toggle_1aava_270", Ve = "_chevron_1aava_277", We = "_stats_1aava_287", qe = "_cell_1aava_295", Xe = "_label_1aava_247", Je = "_value_1aava_322", Ke = "_unit_1aava_339", Qe = "_unitInline_1aava_344", Ze = "_spark_1aava_348", Ye = "_sparkBase_1aava_355", et = "_sparkLine_1aava_360", tt = "_sparkDot_1aava_367", nt = "_errorClip_1aava_380", at = "_error_1aava_380", ot = "_errorIcon_1aava_397", st = "_errorText_1aava_402", rt = "_retry_1aava_410", lt = "_panelClip_1aava_417", it = "_panel_1aava_417", ct = "_latency_1aava_430", dt = "_bar_1aava_434", ut = "_segTtft_1aava_440", ht = "_segGen_1aava_441", pt = "_swatchTtft_1aava_448", ft = "_swatchGen_1aava_453", mt = "_legend_1aava_457", gt = "_legendItem_1aava_466", vt = "_table_1aava_493", kt = "_rateCol_1aava_529", _t = "_foot_1aava_539", Mt = "_note_1aava_547", yt = "_glyph_1aava_602", bt = "_glyphLayer_1aava_616", xt = "_copyTick_1aava_636", wt = "_inline_1aava_647", Ct = "_toggleLabel_1aava_715", l = {
  root: Ne,
  srOnly: Se,
  num: Te,
  card: $e,
  head: Ie,
  mark: Le,
  model: Fe,
  status: Ee,
  statusInner: Oe,
  statusIcon: Ge,
  statusLabel: Be,
  spinner: De,
  check: ze,
  button: Ae,
  ghost: Pe,
  secondary: Re,
  labelPhase: He,
  copy: Ue,
  toggle: je,
  chevron: Ve,
  stats: We,
  cell: qe,
  label: Xe,
  value: Je,
  unit: Ke,
  unitInline: Qe,
  spark: Ze,
  sparkBase: Ye,
  sparkLine: et,
  sparkDot: tt,
  errorClip: nt,
  error: at,
  errorIcon: ot,
  errorText: st,
  retry: rt,
  panelClip: lt,
  panel: it,
  latency: ct,
  bar: dt,
  segTtft: ut,
  segGen: ht,
  swatchTtft: pt,
  swatchGen: ft,
  legend: mt,
  legendItem: gt,
  table: vt,
  rateCol: kt,
  foot: _t,
  note: Mt,
  glyph: yt,
  glyphLayer: bt,
  copyTick: xt,
  inline: wt,
  toggleLabel: Ct
}, Nt = 1800;
function St({ text: t, label: o, onCopy: a }) {
  const [n, s] = M(!1);
  y(() => {
    if (!n) return;
    const r = setTimeout(() => s(!1), Nt);
    return () => clearTimeout(r);
  }, [n]);
  const c = () => {
    a?.(), navigator.clipboard?.writeText(t).then(
      () => s(!0),
      () => {
      }
    );
  }, p = n ? "copied" : "idle";
  return /* @__PURE__ */ d(B, { children: [
    /* @__PURE__ */ e("button", { type: "button", className: l.copy, "aria-label": o, "data-copy-state": p, onClick: c, children: /* @__PURE__ */ d("span", { className: l.glyph, "data-state": p, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("span", { className: l.glyphLayer, "data-layer": "copy", children: /* @__PURE__ */ d("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
        /* @__PURE__ */ e("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
      ] }) }),
      /* @__PURE__ */ e("span", { className: l.glyphLayer, "data-layer": "done", children: /* @__PURE__ */ e("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { className: l.copyTick, d: "M5 12.5l4.5 4.5L19 7.5", pathLength: "1" }) }) })
    ] }) }),
    /* @__PURE__ */ e("span", { className: l.srOnly, role: "status", "aria-live": "polite", children: n ? `${o}: Copied` : "" })
  ] });
}
const te = "–", D = (t) => {
  const o = Math.max(0, Math.round(t));
  return o < 1e3 ? `${o}ms` : `${(o / 1e3).toFixed(2)}s`;
}, W = (t) => Math.round(t).toLocaleString("en-US"), me = (t) => String(Math.round(t)), ne = (t) => `$${t.toFixed(t < 1 ? 4 : 2)}`, Tt = (t) => `$${t.toFixed(2)}/M`, $t = 250;
function It(t, o) {
  return t > 0 && o >= $t ? t / (o / 1e3) : null;
}
function Lt(t, o) {
  if (t.tokensPerSecond != null) return t.tokensPerSecond;
  const { durationMs: a, ttftMs: n, outputTokens: s = 0 } = t;
  return a != null && n != null && a > n && s > 0 ? s / ((a - n) / 1e3) : o;
}
function Ft(t, o) {
  const a = t.cachedTokens, n = (p, r, u, m) => ({
    key: p,
    label: r,
    tokens: u,
    rate: m,
    cost: m == null ? void 0 : u * m / 1e6
  }), s = [n("input", "Input", Math.max(0, (t.inputTokens ?? 0) - (a ?? 0)), o?.input)];
  a != null && s.push(n("cached", "Cached input", a, o ? o.cachedInput ?? o.input : void 0)), s.push(n("output", "Output", t.outputTokens ?? 0, o?.output)), t.reasoningTokens != null && s.push(n("reasoning", "Reasoning", t.reasoningTokens, o?.output));
  const c = s.reduce((p, r) => p + (r.cost ?? 0), 0);
  return {
    rows: s,
    totalTokens: s.reduce((p, r) => p + r.tokens, 0),
    totalCost: t.costUsd ?? (o ? c : void 0)
  };
}
function Et(t, o) {
  switch (t) {
    case "idle":
      return "Idle";
    case "waiting":
      return "Waiting";
    case "streaming":
      return "Streaming";
    case "done":
      return o == null ? "Done" : `Done in ${D(o)}`;
    case "stopped":
      return o == null ? "Stopped" : `Stopped at ${D(o)}`;
    case "error":
      return "Failed";
  }
}
function Ot({ status: t, name: o, usage: a, speed: n, cost: s, error: c }) {
  const p = `${W(a.outputTokens ?? 0)} output tokens`, r = n == null ? "" : ` at ${me(n)} tokens per second`, u = s == null ? "" : `, ${ne(s)}`, m = (h) => a.durationMs == null ? "" : ` ${h} ${D(a.durationMs)}`;
  switch (t) {
    case "waiting":
      return `Request sent to ${o}.`;
    case "done":
      return `${o} done${m("in")}, ${p}${r}${u}.`;
    case "stopped":
      return `${o} stopped${m("at")}, ${p}${u}.`;
    case "error":
      return c ? `${o} failed. ${c}` : `${o} failed.`;
    default:
      return "";
  }
}
function Gt(t, o, a, n, s) {
  const c = (p, r) => p == null ? void 0 : Number(p.toFixed(r));
  return JSON.stringify(
    {
      model: t?.id ?? t?.name,
      status: o,
      ttftMs: c(a.ttftMs, 0),
      durationMs: c(a.durationMs, 0),
      tokensPerSecond: c(n, 1),
      inputTokens: a.inputTokens,
      cachedTokens: a.cachedTokens,
      outputTokens: a.outputTokens,
      reasoningTokens: a.reasoningTokens,
      costUsd: c(s, 6)
    },
    null,
    2
  );
}
const oe = 1 / 240;
class ge {
  constructor(o, a, n, s = n * 10) {
    this.x = o, this.omega = a, this.eps = n, this.restSpeed = s, this.target = o;
  }
  x;
  omega;
  eps;
  restSpeed;
  v = 0;
  target;
  snap(o = this.target) {
    this.x = this.target = o, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(o) {
    const a = this.omega * this.omega, n = 2 * this.omega;
    for (let s = Math.min(o, 0.064); s > 1e-9; s -= oe) {
      const c = Math.min(oe, s);
      this.v += (-a * (this.x - this.target) - n * this.v) * c, this.x += this.v * c;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.restSpeed;
  }
}
class ve {
  constructor(o) {
    this.frame = o;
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
  // performance.now(), not the frame timestamp: a loop kicked mid-frame would otherwise lose its first step.
  run = () => {
    const o = performance.now(), a = Math.max(0, (o - this.last) / 1e3);
    this.last = o, this.raf = 0, this.frame(a) && (this.raf = requestAnimationFrame(this.run));
  };
}
const se = "(prefers-reduced-motion: reduce)";
function z() {
  const [t, o] = M(() => typeof matchMedia == "function" && matchMedia(se).matches);
  return y(() => {
    const a = matchMedia(se), n = () => o(a.matches);
    return n(), a.addEventListener("change", n), () => a.removeEventListener("change", n);
  }, []), t;
}
const Bt = 17.4, Dt = "opacity 160ms cubic-bezier(0.22, 1, 0.36, 1)";
function zt(t, o) {
  const a = _(null), n = z(), s = _({ open: t, onClosed: o });
  s.current = { open: t, onClosed: o };
  const c = _(null);
  if (!c.current) {
    const r = new ge(0, Bt, 0.5, 2), u = new ve((m) => {
      const h = a.current;
      return h ? (s.current.open && (r.target = h.scrollHeight), r.step(m), r.resting ? (p(h, s.current.open), !1) : (h.style.height = `${Math.max(0, r.x)}px`, !0)) : !1;
    });
    c.current = { spring: r, ticker: u, mounted: !1 };
  }
  const p = (r, u) => {
    r.style.height = u ? "auto" : "0px", u || s.current.onClosed();
  };
  return fe(() => {
    const r = a.current, u = c.current;
    if (!r) return;
    const m = !u.mounted;
    if (u.mounted = !0, n) {
      u.ticker.stop(), r.style.transition = "", r.style.opacity = t ? "1" : "0", u.spring.snap(t ? r.scrollHeight : 0), p(r, t);
      return;
    }
    u.ticker.running || (u.spring.x = m ? 0 : r.getBoundingClientRect().height), u.spring.target = t ? r.scrollHeight : 0, r.style.height = `${u.spring.x}px`, m && (r.style.opacity = "0", r.offsetHeight), r.style.transition = Dt, r.style.opacity = t ? "1" : "0", u.ticker.kick();
  }, [t, n]), y(() => () => c.current?.ticker.stop(), []), a;
}
function At(t) {
  const [o, a] = M(!0);
  return y(() => {
    const n = t.current;
    if (!n || typeof IntersectionObserver != "function") return;
    const s = new IntersectionObserver(([c]) => a(c.isIntersecting));
    return s.observe(n), () => s.disconnect();
  }, [t]), o;
}
const Pt = 14;
function G({ value: t, clock: o = null, format: a, step: n = 1, className: s }) {
  const c = _(null), p = z(), r = _({ clock: o, format: a, reduced: p });
  r.current = { clock: o, format: a, reduced: p };
  const u = _(null);
  if (!u.current) {
    const h = new ge(0, Pt, n * 0.3), f = new ve((g) => {
      const { clock: v, format: i, reduced: k } = r.current;
      return v != null && (h.target = Date.now() - v), k ? h.snap() : h.step(g), m(i(h.x)), v != null || !h.resting;
    });
    u.current = { spring: h, ticker: f, shown: !1 };
  }
  const m = (h) => {
    c.current && c.current.textContent !== h && (c.current.textContent = h);
  };
  return fe(() => {
    const h = u.current, f = o != null ? Math.max(0, Date.now() - o) : t;
    if (f == null) {
      h.ticker.stop(), h.shown = !1, m(te);
      return;
    }
    const g = !h.shown || p || f < h.spring.x - n / 2;
    if (h.shown = !0, g) {
      if (h.spring.snap(f), m(a(f)), o == null) {
        h.ticker.stop();
        return;
      }
    } else h.spring.target = f;
    h.ticker.kick();
  }), y(() => () => u.current?.ticker.stop(), []), /* @__PURE__ */ e("span", { ref: c, className: s });
}
const U = ({ children: t }) => /* @__PURE__ */ e("span", { className: l.num, children: t }), re = (t) => t == null ? te : ne(t);
function Rt({ ttft: t, generation: o, total: a, bar: n, costs: s, note: c, copyText: p, onCopy: r }) {
  const u = n.ttft + n.generation, m = s.rows.some((f) => f.rate != null), h = (f) => /* @__PURE__ */ e(G, { className: l.num, value: f.value, clock: f.clock, format: D });
  return /* @__PURE__ */ d("div", { className: l.panel, children: [
    /* @__PURE__ */ d("section", { className: l.latency, "aria-label": "Latency", children: [
      /* @__PURE__ */ d("div", { className: l.bar, "aria-hidden": "true", children: [
        /* @__PURE__ */ e("span", { className: l.segTtft, style: { flexGrow: u ? n.ttft / u : 0 } }),
        /* @__PURE__ */ e("span", { className: l.segGen, style: { flexGrow: u ? n.generation / u : 0 } })
      ] }),
      /* @__PURE__ */ d("dl", { className: l.legend, children: [
        /* @__PURE__ */ d("div", { className: l.legendItem, children: [
          /* @__PURE__ */ d("dt", { children: [
            /* @__PURE__ */ e("span", { className: l.swatchTtft, "aria-hidden": "true" }),
            "First token"
          ] }),
          /* @__PURE__ */ e("dd", { children: h(t) })
        ] }),
        /* @__PURE__ */ d("div", { className: l.legendItem, children: [
          /* @__PURE__ */ d("dt", { children: [
            /* @__PURE__ */ e("span", { className: l.swatchGen, "aria-hidden": "true" }),
            "Generation"
          ] }),
          /* @__PURE__ */ e("dd", { children: h(o) })
        ] }),
        /* @__PURE__ */ d("div", { className: l.legendItem, children: [
          /* @__PURE__ */ e("dt", { children: "Total" }),
          /* @__PURE__ */ e("dd", { children: h(a) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ d("table", { className: l.table, "data-rates": m, "data-cost": s.totalCost != null, children: [
      /* @__PURE__ */ e("caption", { className: l.srOnly, children: "Token usage and cost" }),
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ d("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "col", children: "Type" }),
        /* @__PURE__ */ e("th", { scope: "col", children: "Tokens" }),
        m && /* @__PURE__ */ e("th", { scope: "col", className: l.rateCol, children: "Rate" }),
        /* @__PURE__ */ e("th", { scope: "col", children: "Cost" })
      ] }) }),
      /* @__PURE__ */ e("tbody", { children: s.rows.map((f) => /* @__PURE__ */ d("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "row", children: f.label }),
        /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(U, { children: W(f.tokens) }) }),
        m && /* @__PURE__ */ e("td", { className: l.rateCol, children: f.rate == null ? te : Tt(f.rate) }),
        /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(U, { children: re(f.cost) }) })
      ] }, f.key)) }),
      /* @__PURE__ */ e("tfoot", { children: /* @__PURE__ */ d("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "row", children: "Total" }),
        /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(U, { children: W(s.totalTokens) }) }),
        m && /* @__PURE__ */ e("td", { className: l.rateCol }),
        /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(U, { children: re(s.totalCost) }) })
      ] }) })
    ] }),
    /* @__PURE__ */ d("div", { className: l.foot, children: [
      c != null && /* @__PURE__ */ e("p", { className: l.note, children: c }),
      /* @__PURE__ */ e(St, { text: p, label: "Copy stats as JSON", onCopy: r })
    ] })
  ] });
}
function Ht({ className: t, style: o, size: a = 16 }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "Claude", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) });
}
function Ut({ className: t, style: o, size: a = 16 }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "OpenAI", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
function jt({ className: t, style: o, size: a = 16 }) {
  const n = q();
  return /* @__PURE__ */ d("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Gemini", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: "#3186FF" }),
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-0-${n})` }),
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-1-${n})` }),
    /* @__PURE__ */ e("path", { d: "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", fill: `url(#lobe-icons-gemini-2-${n})` }),
    /* @__PURE__ */ d("defs", { children: [
      /* @__PURE__ */ d("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-0-${n}`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-1-${n}`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { gradientUnits: "userSpaceOnUse", id: `lobe-icons-gemini-2-${n}`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ e("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ e("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
function Vt({ className: t, style: o, size: a = 16 }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", fill: "currentColor", fillRule: "evenodd", role: "img", "aria-label": "Grok", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" }) });
}
function Wt({ className: t, style: o, size: a = 16 }) {
  return /* @__PURE__ */ d("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Mistral AI", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z", fill: "gold" }),
    /* @__PURE__ */ e("path", { d: "M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z", fill: "#FFAF00" }),
    /* @__PURE__ */ e("path", { d: "M3.428 10.258h17.144v3.428H3.428v-3.428z", fill: "#FF8205" }),
    /* @__PURE__ */ e("path", { d: "M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z", fill: "#FA500F" }),
    /* @__PURE__ */ e("path", { d: "M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z", fill: "#E10500" })
  ] });
}
function qt({ className: t, style: o, size: a = 16 }) {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "DeepSeek", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z", fill: "#4D6BFE" }) });
}
function Xt({ className: t, style: o, size: a = 16 }) {
  const n = q();
  return /* @__PURE__ */ d("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Meta", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M6.897 4h-.024l-.031 2.615h.022c1.715 0 3.046 1.357 5.94 6.246l.175.297.012.02 1.62-2.438-.012-.019a48.763 48.763 0 00-1.098-1.716 28.01 28.01 0 00-1.175-1.629C10.413 4.932 8.812 4 6.896 4z", fill: `url(#lobe-icons-meta-0-${n})` }),
    /* @__PURE__ */ e("path", { d: "M6.873 4C4.95 4.01 3.247 5.258 2.02 7.17a4.352 4.352 0 00-.01.017l2.254 1.231.011-.017c.718-1.083 1.61-1.774 2.568-1.785h.021L6.896 4h-.023z", fill: `url(#lobe-icons-meta-1-${n})` }),
    /* @__PURE__ */ e("path", { d: "M2.019 7.17l-.011.017C1.2 8.447.598 9.995.274 11.664l-.005.022 2.534.6.004-.022c.27-1.467.786-2.828 1.456-3.845l.011-.017L2.02 7.17z", fill: `url(#lobe-icons-meta-2-${n})` }),
    /* @__PURE__ */ e("path", { d: "M2.807 12.264l-2.533-.6-.005.022c-.177.918-.267 1.851-.269 2.786v.023l2.598.233v-.023a12.591 12.591 0 01.21-2.44z", fill: `url(#lobe-icons-meta-3-${n})` }),
    /* @__PURE__ */ e("path", { d: "M2.677 15.537a5.462 5.462 0 01-.079-.813v-.022L0 14.468v.024a8.89 8.89 0 00.146 1.652l2.535-.585a4.106 4.106 0 01-.004-.022z", fill: `url(#lobe-icons-meta-4-${n})` }),
    /* @__PURE__ */ e("path", { d: "M3.27 16.89c-.284-.31-.484-.756-.589-1.328l-.004-.021-2.535.585.004.021c.192 1.01.568 1.85 1.106 2.487l.014.017 2.018-1.745a2.106 2.106 0 01-.015-.016z", fill: `url(#lobe-icons-meta-5-${n})` }),
    /* @__PURE__ */ e("path", { d: "M10.78 9.654c-1.528 2.35-2.454 3.825-2.454 3.825-2.035 3.2-2.739 3.917-3.871 3.917a1.545 1.545 0 01-1.186-.508l-2.017 1.744.014.017C2.01 19.518 3.058 20 4.356 20c1.963 0 3.374-.928 5.884-5.33l1.766-3.13a41.283 41.283 0 00-1.227-1.886z", fill: "#0082FB" }),
    /* @__PURE__ */ e("path", { d: "M13.502 5.946l-.016.016c-.4.43-.786.908-1.16 1.416.378.483.768 1.024 1.175 1.63.48-.743.928-1.345 1.367-1.807l.016-.016-1.382-1.24z", fill: `url(#lobe-icons-meta-6-${n})` }),
    /* @__PURE__ */ e("path", { d: "M20.918 5.713C19.853 4.633 18.583 4 17.225 4c-1.432 0-2.637.787-3.723 1.944l-.016.016 1.382 1.24.016-.017c.715-.747 1.408-1.12 2.176-1.12.826 0 1.6.39 2.27 1.075l.015.016 1.589-1.425-.016-.016z", fill: "#0082FB" }),
    /* @__PURE__ */ e("path", { d: "M23.998 14.125c-.06-3.467-1.27-6.566-3.064-8.396l-.016-.016-1.588 1.424.015.016c1.35 1.392 2.277 3.98 2.361 6.971v.023h2.292v-.022z", fill: `url(#lobe-icons-meta-7-${n})` }),
    /* @__PURE__ */ e("path", { d: "M23.998 14.15v-.023h-2.292v.022c.004.14.006.282.006.424 0 .815-.121 1.474-.368 1.95l-.011.022 1.708 1.782.013-.02c.62-.96.946-2.293.946-3.91 0-.083 0-.165-.002-.247z", fill: `url(#lobe-icons-meta-8-${n})` }),
    /* @__PURE__ */ e("path", { d: "M21.344 16.52l-.011.02c-.214.402-.519.67-.917.787l.778 2.462a3.493 3.493 0 00.438-.182 3.558 3.558 0 001.366-1.218l.044-.065.012-.02-1.71-1.784z", fill: `url(#lobe-icons-meta-9-${n})` }),
    /* @__PURE__ */ e("path", { d: "M19.92 17.393c-.262 0-.492-.039-.718-.14l-.798 2.522c.449.153.927.222 1.46.222.492 0 .943-.073 1.352-.215l-.78-2.462c-.167.05-.341.075-.517.073z", fill: `url(#lobe-icons-meta-10-${n})` }),
    /* @__PURE__ */ e("path", { d: "M18.323 16.534l-.014-.017-1.836 1.914.016.017c.637.682 1.246 1.105 1.937 1.337l.797-2.52c-.291-.125-.573-.353-.9-.731z", fill: `url(#lobe-icons-meta-11-${n})` }),
    /* @__PURE__ */ e("path", { d: "M18.309 16.515c-.55-.642-1.232-1.712-2.303-3.44l-1.396-2.336-.011-.02-1.62 2.438.012.02.989 1.668c.959 1.61 1.74 2.774 2.493 3.585l.016.016 1.834-1.914a2.353 2.353 0 01-.014-.017z", fill: `url(#lobe-icons-meta-12-${n})` }),
    /* @__PURE__ */ d("defs", { children: [
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-0-${n}`, x1: "75.897%", x2: "26.312%", y1: "89.199%", y2: "12.194%", children: [
        /* @__PURE__ */ e("stop", { offset: ".06%", stopColor: "#0867DF" }),
        /* @__PURE__ */ e("stop", { offset: "45.39%", stopColor: "#0668E1" }),
        /* @__PURE__ */ e("stop", { offset: "85.91%", stopColor: "#0064E0" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-1-${n}`, x1: "21.67%", x2: "97.068%", y1: "75.874%", y2: "23.985%", children: [
        /* @__PURE__ */ e("stop", { offset: "13.23%", stopColor: "#0064DF" }),
        /* @__PURE__ */ e("stop", { offset: "99.88%", stopColor: "#0064E0" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-2-${n}`, x1: "38.263%", x2: "60.895%", y1: "89.127%", y2: "16.131%", children: [
        /* @__PURE__ */ e("stop", { offset: "1.47%", stopColor: "#0072EC" }),
        /* @__PURE__ */ e("stop", { offset: "68.81%", stopColor: "#0064DF" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-3-${n}`, x1: "47.032%", x2: "52.15%", y1: "90.19%", y2: "15.745%", children: [
        /* @__PURE__ */ e("stop", { offset: "7.31%", stopColor: "#007CF6" }),
        /* @__PURE__ */ e("stop", { offset: "99.43%", stopColor: "#0072EC" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-4-${n}`, x1: "52.155%", x2: "47.591%", y1: "58.301%", y2: "37.004%", children: [
        /* @__PURE__ */ e("stop", { offset: "7.31%", stopColor: "#007FF9" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#007CF6" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-5-${n}`, x1: "37.689%", x2: "61.961%", y1: "12.502%", y2: "63.624%", children: [
        /* @__PURE__ */ e("stop", { offset: "7.31%", stopColor: "#007FF9" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0082FB" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-6-${n}`, x1: "34.808%", x2: "62.313%", y1: "68.859%", y2: "23.174%", children: [
        /* @__PURE__ */ e("stop", { offset: "27.99%", stopColor: "#007FF8" }),
        /* @__PURE__ */ e("stop", { offset: "91.41%", stopColor: "#0082FB" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-7-${n}`, x1: "43.762%", x2: "57.602%", y1: "6.235%", y2: "98.514%", children: [
        /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#0082FB" }),
        /* @__PURE__ */ e("stop", { offset: "99.95%", stopColor: "#0081FA" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-8-${n}`, x1: "60.055%", x2: "39.88%", y1: "4.661%", y2: "69.077%", children: [
        /* @__PURE__ */ e("stop", { offset: "6.19%", stopColor: "#0081FA" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0080F9" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-9-${n}`, x1: "30.282%", x2: "61.081%", y1: "59.32%", y2: "33.244%", children: [
        /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#027AF3" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0080F9" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-10-${n}`, x1: "20.433%", x2: "82.112%", y1: "50.001%", y2: "50.001%", children: [
        /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#0377EF" }),
        /* @__PURE__ */ e("stop", { offset: "99.94%", stopColor: "#0279F1" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-11-${n}`, x1: "40.303%", x2: "72.394%", y1: "35.298%", y2: "57.811%", children: [
        /* @__PURE__ */ e("stop", { offset: ".19%", stopColor: "#0471E9" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0377EF" })
      ] }),
      /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-meta-12-${n}`, x1: "32.254%", x2: "68.003%", y1: "19.719%", y2: "84.908%", children: [
        /* @__PURE__ */ e("stop", { offset: "27.65%", stopColor: "#0867DF" }),
        /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0471E9" })
      ] })
    ] })
  ] });
}
function Jt({ className: t, style: o, size: a = 16 }) {
  const n = q();
  return /* @__PURE__ */ d("svg", { viewBox: "0 0 24 24", role: "img", "aria-label": "Qwen", width: a, height: a, className: t, style: o, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ e("path", { d: "M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 00.157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 00-.081.05 575.097 575.097 0 01-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 01-.465-.271l-1.335-2.323a.09.09 0 00-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 01-.002-.54l1.207-2.12a.198.198 0 000-.197 550.951 550.951 0 01-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 012.589-.001.124.124 0 00.107-.063l2.806-4.895a.488.488 0 01.422-.246c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34zm-3.432.403a.06.06 0 00-.052.03L6.254 6.788a.157.157 0 01-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 00-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 01.096 0l1.424 2.53a.122.122 0 00.107.062l2.763-.02a.04.04 0 00.035-.02.041.041 0 000-.04l-2.9-5.086a.108.108 0 010-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 000-.114L9.225 1.774a.06.06 0 00-.053-.031zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 01-.05.029.058.058 0 01-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012z", fill: `url(#lobe-icons-qwen-${n})`, fillRule: "nonzero" }),
    /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ d("linearGradient", { id: `lobe-icons-qwen-${n}`, x1: "0%", x2: "100%", y1: "0%", y2: "0%", children: [
      /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#6336E7", stopOpacity: ".84" }),
      /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#6F69F7", stopOpacity: ".84" })
    ] }) })
  ] });
}
const Kt = {
  anthropic: { Mark: Ht, color: "#D97757" },
  openai: { Mark: Ut },
  google: { Mark: jt },
  xai: { Mark: Vt },
  mistral: { Mark: Wt },
  deepseek: { Mark: qt },
  meta: { Mark: Xt },
  qwen: { Mark: Jt }
};
function le({ open: t, children: o, ...a }) {
  const [n, s] = M(t), c = _(o);
  return t && (c.current = o), t && !n && s(!0), n ? /* @__PURE__ */ e(Qt, { open: t, onClosed: () => s(!1), ...a, children: c.current }) : null;
}
function Qt({ open: t, onClosed: o, children: a, ...n }) {
  const s = zt(t, o);
  return /* @__PURE__ */ e("div", { ref: s, ...n, children: a });
}
const Zt = [
  {
    model: { name: "Claude Sonnet 5.5", provider: "anthropic", id: "claude-sonnet-5-5" },
    pricing: { input: 3, cachedInput: 0.3, output: 15 },
    inputTokens: 6214,
    cachedTokens: 5632,
    outputTokens: 284,
    ttftMs: 420,
    tokensPerSecond: 100.9,
    settled: {
      durationMs: 3640,
      speedSamples: [67.45, 74.95, 77.61, 80.61, 85.66, 87.98, 92.75, 90.16, 87.57, 86.61, 85.66, 90.98, 91.73, 91.52, 89.61, 84.98, 87.43, 88.66, 91.8, 93]
    }
  },
  {
    model: { name: "GPT-6.1 Sol", provider: "openai", id: "gpt-6.1-sol" },
    pricing: { input: 2.5, cachedInput: 0.25, output: 12 },
    inputTokens: 3948,
    cachedTokens: 2560,
    reasoningTokens: 224,
    outputTokens: 318,
    ttftMs: 690,
    tokensPerSecond: 115
  },
  {
    model: { name: "Gemini 3.8 Flash", provider: "google", id: "gemini-3.8-flash" },
    pricing: { input: 0.3, cachedInput: 0.03, output: 2.5 },
    inputTokens: 8416,
    cachedTokens: 6144,
    outputTokens: 642,
    ttftMs: 260,
    tokensPerSecond: 252.9
  },
  {
    model: { name: "Mistral Large 4", provider: "mistral", id: "mistral-large-4" },
    pricing: { input: 2, cachedInput: 0.2, output: 6 },
    inputTokens: 4120,
    cachedTokens: 0,
    outputTokens: 356,
    ttftMs: 380,
    tokensPerSecond: 128.3,
    failAtTokens: 131,
    error: "Mistral returned 529 overloaded after 131 tokens."
  }
], ie = 40, Yt = 1700, e1 = 1e3, t1 = 3930, n1 = 4400, a1 = 2400, o1 = 4, ce = 0.55, s1 = 280;
function de(t, o) {
  const a = o[t.index], n = t.phase === "intro", s = t.phase !== "waiting", c = a.settled?.durationMs ?? Math.round(a.ttftMs + a.outputTokens / a.tokensPerSecond * 1e3);
  return {
    model: a.model,
    pricing: a.pricing,
    status: t.phase === "intro" ? "done" : t.phase,
    startedAt: t.startedAt,
    usage: {
      inputTokens: a.inputTokens,
      cachedTokens: a.cachedTokens,
      outputTokens: n ? a.outputTokens : t.tokens,
      reasoningTokens: s ? a.reasoningTokens : void 0,
      ttftMs: s ? a.ttftMs : void 0,
      durationMs: n ? c : t.phase === "done" ? t.durationMs : void 0
    },
    error: t.phase === "error" ? a.error : void 0,
    speedSamples: n ? a.settled?.speedSamples : void 0
  };
}
const j = (t) => t.phase === "done" && t.settled >= e1 && t.settled < t1;
function r1({ runs: t = Zt, active: o = !0, hold: a = !1, loop: n = !0 } = {}) {
  const s = _(null);
  s.current || (s.current = { index: 0, phase: "intro", t: 0, settled: 0, tokens: 0, pending: 0, startedAt: Date.now(), wobble: 0, failed: /* @__PURE__ */ new Set() });
  const c = _({ runs: t, hold: a, loop: n });
  c.current = { runs: t, hold: a, loop: n };
  const [p, r] = M(() => de(s.current, t)), [u, m] = M(!1), h = H(() => {
    r(de(s.current, c.current.runs)), m(j(s.current));
  }, []), f = H(
    (i) => {
      Object.assign(s.current, { index: i, phase: "waiting", t: 0, settled: 0, tokens: 0, pending: 0, durationMs: void 0, startedAt: Date.now(), wobble: Math.random() * Math.PI * 2 }), h();
    },
    [h]
  ), g = H(() => {
    const i = s.current, k = c.current.runs.length;
    if (!c.current.loop && i.index === k - 1 && i.phase !== "intro") return;
    const b = (i.index + 1) % k;
    i.failed.delete(b), f(b);
  }, [f]), v = H(() => {
    s.current.phase === "error" && f(s.current.index);
  }, [f]);
  return y(() => {
    if (!o) return;
    const i = s.current;
    i.startedAt = Date.now() - i.t;
    let k = performance.now();
    const b = setInterval(() => {
      const C = performance.now(), x = Math.min(C - k, 2 * ie);
      k = C;
      const { runs: $, hold: I, loop: X } = c.current, w = $[i.index], N = j(i);
      switch (i.phase) {
        case "intro":
          i.settled = I ? 0 : i.settled + x, i.settled >= Yt && g();
          return;
        case "done":
        case "error": {
          i.settled = I ? 0 : i.settled + x, i.phase === "error" && i.settled >= a1 ? v() : i.phase === "done" && i.settled >= n1 && (X || i.index < $.length - 1) ? g() : j(i) !== N && m(j(i));
          return;
        }
        case "waiting": {
          i.t += x, Math.abs(Date.now() - i.startedAt - i.t) > 50 && (i.startedAt = Date.now() - i.t), i.t >= w.ttftMs && (i.phase = "streaming", h());
          return;
        }
        case "streaming": {
          i.t += x;
          const S = i.t - w.ttftMs, J = ce + (1 - ce) * (1 - Math.exp(-S / s1)), L = 1 + 0.04 * Math.sin(S / 900 * Math.PI * 2 + i.wobble) + 0.025 * Math.sin(S / 530 * Math.PI * 2 + 2 * i.wobble) + 0.02 * (Math.random() * 2 - 1);
          i.pending += w.tokensPerSecond * J * L * x / 1e3;
          const F = w.failAtTokens != null && !i.failed.has(i.index), T = F ? w.failAtTokens : w.outputTokens;
          if (i.pending < o1 && i.tokens + i.pending < T) return;
          const E = Math.min(Math.floor(i.pending), T - i.tokens);
          i.tokens += E, i.pending -= E, i.tokens >= T && (i.settled = 0, F ? (i.failed.add(i.index), i.phase = "error") : (i.phase = "done", i.durationMs = Math.round(i.t))), h();
          return;
        }
      }
    }, ie);
    return () => clearInterval(b);
  }, [o, g, v, h]), { frame: p, cueOpen: u, retry: v, next: g };
}
const l1 = 160, i1 = 48, c1 = 23, d1 = 0.5, Z = 2.5, ue = 53.5, Y = 17.5, u1 = 15;
function h1(t) {
  if (t.length <= i1) return t;
  const o = [];
  for (let a = 0; a < t.length; a += 2) o.push(a + 1 < t.length ? (t[a] + t[a + 1]) / 2 : t[a]);
  return o;
}
function p1(t, o) {
  const [a, n] = M([]), s = _(o);
  return s.current = o, y(() => {
    if ((t === "waiting" || t === "idle") && n([]), t !== "streaming") return;
    let c = s.current, p = performance.now(), r = null;
    const u = setInterval(() => {
      const m = s.current - c;
      if (m <= 0) return;
      const h = performance.now(), f = m / ((h - p) / 1e3);
      r = r == null ? f : r + d1 * (f - r), c = s.current, p = h;
      const g = r;
      n((v) => h1([...v, g]));
    }, l1);
    return () => clearInterval(u);
  }, [t]), a;
}
function f1({ status: t, outputTokens: o, samples: a, className: n, baseClassName: s, lineClassName: c, dotClassName: p }) {
  const r = p1(t, o), u = a ?? r, m = Math.max(...u, 0) * 1.1, h = (ue - Z) / Math.max(u.length - 1, c1), f = m > 0 ? u.map((v, i) => [Z + i * h, Y - u1 * v / m]) : [], g = f.at(-1);
  return /* @__PURE__ */ d("svg", { className: n, width: "56", height: "20", viewBox: "0 0 56 20", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("line", { x1: Z, x2: ue, y1: Y, y2: Y, className: s }),
    f.length > 1 && g && /* @__PURE__ */ d(B, { children: [
      /* @__PURE__ */ e("path", { d: f.map(([v, i], k) => `${k ? "L" : "M"}${v.toFixed(2)} ${i.toFixed(2)}`).join(""), className: c }),
      /* @__PURE__ */ e("circle", { cx: g[0], cy: g[1], r: "2", className: p })
    ] })
  ] });
}
const m1 = "_shimmer_1kvfb_1", g1 = "_stage_1kvfb_8", v1 = "_label_1kvfb_15", V = {
  shimmer: m1,
  stage: g1,
  label: v1
}, O = 1800, ee = 600, k1 = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function he(t) {
  const o = (t * 100).toFixed(2), a = t * 4.4, n = (c) => `color-mix(in oklab, var(--ts-highlight) ${c.toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${k1.map(([c, p]) => `${n(p)} calc(${o}% + ${(a + c).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function _1({ children: t, className: o }) {
  const a = _(null), n = !z();
  return y(() => {
    const s = a.current;
    if (!s || !n) return;
    let c = 0, p = -160, r = 0, u = !0;
    const m = (i) => {
      c = 0, r && (p += Math.min(i - r, 64)), r = i;
      const k = (p % (O + ee) + O + ee) % (O + ee);
      s.style.backgroundImage = he(p < 0 || k > O ? 0 : k / O), h();
    }, h = () => {
      !c && u && document.visibilityState === "visible" && (c = requestAnimationFrame(m));
    }, f = () => {
      cancelAnimationFrame(c), c = 0, r = 0;
    }, g = new IntersectionObserver(
      ([i]) => {
        u = i.isIntersecting, u ? h() : f();
      },
      { rootMargin: "64px" }
    );
    g.observe(s);
    const v = () => document.visibilityState === "visible" ? h() : f();
    return document.addEventListener("visibilitychange", v), s.style.backgroundImage = he(0), h(), () => {
      f(), g.disconnect(), document.removeEventListener("visibilitychange", v), s.style.backgroundImage = "";
    };
  }, [n]), /* @__PURE__ */ e("span", { className: o ? `${V.shimmer} ${o}` : V.shimmer, "data-state": n ? "active" : "idle", "aria-busy": "true", children: /* @__PURE__ */ e("span", { className: V.stage, children: /* @__PURE__ */ e("span", { ref: a, className: V.label, children: t }) }) });
}
function M1({ status: t, draw: o }) {
  switch (t) {
    case "waiting":
    case "streaming":
      return /* @__PURE__ */ d("svg", { className: l.spinner, width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
        /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".22", strokeWidth: "2" }),
        /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
      ] });
    case "done":
      return /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { className: o ? l.check : void 0, d: "M3.25 8.5 6.5 11.75 12.75 4.75", pathLength: "1", strokeDasharray: "1 1", strokeDashoffset: "0" }) });
    case "error":
      return /* @__PURE__ */ d("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
        /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
      ] });
    case "stopped":
      return /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("rect", { x: "4", y: "4", width: "8", height: "8", rx: "1.5" }) });
    case "idle":
      return null;
  }
}
function y1({ status: t, label: o }) {
  const a = z(), [n, s] = M(() => [{ id: 0, status: t, label: o, phase: "rest" }]), c = n[n.length - 1];
  if (c.status !== t) {
    const r = { id: c.id + 1, status: t, label: o, phase: a ? "rest" : "enter" };
    s(a ? [r] : [...n.filter((u) => u.phase !== "exit"), r].map((u) => u === r ? u : { ...u, phase: "exit" }));
  } else c.label !== o && s(n.map((r) => r === c ? { ...r, label: o } : r));
  const p = (r) => s((u) => u.filter((m) => m.id !== r));
  return n.map((r) => /* @__PURE__ */ d(
    "span",
    {
      className: l.statusInner,
      "data-phase": r.phase,
      onAnimationEnd: (u) => {
        u.target === u.currentTarget && r.phase === "exit" && p(r.id);
      },
      children: [
        /* @__PURE__ */ e("span", { className: l.statusIcon, "data-status": r.status, children: /* @__PURE__ */ e(M1, { status: r.status, draw: r.phase === "enter" }) }),
        r.status === "waiting" || r.status === "streaming" ? /* @__PURE__ */ e(_1, { className: l.statusLabel, children: r.label }) : /* @__PURE__ */ e("span", { className: l.statusLabel, children: r.label })
      ]
    },
    r.id
  ));
}
const pe = "Simulated run with sample rates. Nothing was sent.", b1 = " Simulated, nothing was sent.";
function S1(t) {
  return t.status === void 0 ? /* @__PURE__ */ e(x1, { ...t }) : /* @__PURE__ */ e(ke, { ...t, status: t.status });
}
function x1({ expanded: t, defaultExpanded: o = !1, onExpandedChange: a, note: n, variant: s, className: c }) {
  const p = _(null), r = z(), u = At(p), [m, h] = M(!1), [f, g] = M(o), i = r1({ active: u && !r, hold: m && (t ?? f) }), { frame: k } = i, b = t ?? (m ? f : f || i.cueOpen);
  return /* @__PURE__ */ e(
    ke,
    {
      ...k,
      variant: s,
      className: c,
      note: n ?? pe,
      expanded: b,
      onExpandedChange: (C) => {
        h(!0), g(C), a?.(C);
      },
      onRetry: () => {
        h(!0), i.retry();
      },
      rootRef: p,
      quiet: m ? void 0 : pe,
      suffix: b1,
      onInteract: () => h(!0)
    }
  );
}
function w1(t, o, a, n) {
  const [s, c] = M(null), p = _(o);
  return y(() => {
    if (t === "waiting" || t === "idle" || o < p.current) c(null);
    else if (t === "streaming" && o > p.current && a != null && n != null) {
      const r = It(o, Date.now() - a - n);
      r != null && c(r);
    }
    p.current = o;
  }, [t, o, a, n]), s;
}
function ke({
  status: t,
  model: o,
  startedAt: a,
  usage: n = {},
  pricing: s,
  speedSamples: c,
  error: p,
  onRetry: r,
  variant: u = "card",
  expanded: m,
  defaultExpanded: h = !1,
  onExpandedChange: f,
  note: g,
  className: v,
  rootRef: i,
  quiet: k,
  suffix: b = "",
  onInteract: C
}) {
  const x = q(), $ = `${x}-label`, I = `${x}-panel`, [X, w] = M(h), N = m ?? X, S = n.outputTokens ?? 0, J = w1(t, S, a, n.ttftMs), L = Lt(n, J), F = Ft(n, s), T = F.totalCost, E = o?.name ?? "Response", A = o?.provider ? Kt[o.provider] : void 0, _e = t === "waiting" || t === "streaming", K = { value: n.ttftMs ?? null, clock: n.ttftMs == null && t === "waiting" && a != null ? a : null }, Me = { value: n.durationMs ?? null, clock: n.durationMs == null && t === "streaming" && a != null ? a : null }, Q = {
    value: n.durationMs != null && n.ttftMs != null ? n.durationMs - n.ttftMs : null,
    clock: n.durationMs == null && t === "streaming" && a != null && n.ttftMs != null ? a + n.ttftMs : null
  }, ae = _e && a != null ? Date.now() - a : 0, ye = n.ttftMs ?? (t === "waiting" ? ae : 0), be = Q.value ?? (Q.clock != null ? Math.max(0, ae - (n.ttftMs ?? 0)) : 0), xe = k ?? (Ot({ status: t, name: E, usage: n, speed: L, cost: T, error: p }) + (t === "streaming" || t === "idle" ? "" : b)).trim(), we = () => {
    const R = !N;
    m === void 0 && w(R), f?.(R);
  }, P = (R, Ce) => /* @__PURE__ */ d("div", { className: l.cell, children: [
    /* @__PURE__ */ e("dt", { className: l.label, children: R }),
    /* @__PURE__ */ e("dd", { className: l.value, children: Ce })
  ] });
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      className: [l.root, u === "inline" ? l.inline : l.card, v].filter(Boolean).join(" "),
      "data-status": t,
      "data-open": N || void 0,
      role: "group",
      "aria-labelledby": $,
      children: [
        /* @__PURE__ */ d("div", { className: l.head, children: [
          A && /* @__PURE__ */ e(A.Mark, { className: l.mark, style: A.color ? { color: A.color } : void 0 }),
          /* @__PURE__ */ d("span", { id: $, className: l.model, children: [
            E,
            /* @__PURE__ */ e("span", { className: l.srOnly, children: " stats" })
          ] }),
          /* @__PURE__ */ e("span", { className: l.status, children: /* @__PURE__ */ e(y1, { status: t, label: Et(t, n.durationMs) }) })
        ] }),
        /* @__PURE__ */ d("dl", { className: l.stats, children: [
          P(
            "First token",
            /* @__PURE__ */ d(B, { children: [
              /* @__PURE__ */ e(G, { className: l.num, value: K.value, clock: K.clock, format: D }),
              /* @__PURE__ */ e("span", { className: l.unitInline, children: "to first token" })
            ] })
          ),
          P(
            "Speed",
            /* @__PURE__ */ d(B, { children: [
              /* @__PURE__ */ e(G, { className: l.num, value: L, format: me }),
              /* @__PURE__ */ e("span", { className: l.unit, children: "tok/s" }),
              /* @__PURE__ */ e(
                f1,
                {
                  status: t,
                  outputTokens: S,
                  samples: c,
                  className: l.spark,
                  baseClassName: l.sparkBase,
                  lineClassName: l.sparkLine,
                  dotClassName: l.sparkDot
                }
              )
            ] })
          ),
          P(
            "Output tokens",
            /* @__PURE__ */ d(B, { children: [
              /* @__PURE__ */ e(G, { className: l.num, value: t === "idle" ? null : S, format: W }),
              /* @__PURE__ */ e("span", { className: l.unitInline, children: "tokens" })
            ] })
          ),
          P("Cost", /* @__PURE__ */ e(G, { className: l.num, value: T ?? null, format: ne, step: 1e-4 }))
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: `${l.button} ${l.ghost} ${l.toggle}`,
            "aria-expanded": N,
            "aria-controls": I,
            "aria-label": N ? "Hide details" : "Show details",
            onClick: we,
            children: /* @__PURE__ */ d("span", { className: l.labelPhase, children: [
              /* @__PURE__ */ e("span", { className: l.toggleLabel, children: "Details" }),
              /* @__PURE__ */ e("svg", { className: l.chevron, width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) })
            ] })
          }
        ),
        /* @__PURE__ */ e(le, { open: t === "error", className: l.errorClip, children: /* @__PURE__ */ d("div", { className: l.error, children: [
          /* @__PURE__ */ d("svg", { className: l.errorIcon, width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
            /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
            /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
          ] }),
          /* @__PURE__ */ e("p", { className: l.errorText, children: p ?? "The request failed." }),
          r && /* @__PURE__ */ e("button", { type: "button", className: `${l.button} ${l.secondary} ${l.retry}`, onClick: r, children: /* @__PURE__ */ d("span", { className: l.labelPhase, children: [
            /* @__PURE__ */ d("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
              /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
              /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
            ] }),
            "Retry"
          ] }) })
        ] }) }),
        /* @__PURE__ */ e(le, { open: N, id: I, className: l.panelClip, children: /* @__PURE__ */ e(
          Rt,
          {
            ttft: K,
            generation: Q,
            total: Me,
            bar: { ttft: ye, generation: be },
            costs: F,
            note: g,
            copyText: Gt(o, t, n, L, T),
            onCopy: () => C?.()
          }
        ) }),
        /* @__PURE__ */ e("span", { className: l.srOnly, role: "status", "aria-live": "polite", children: xe })
      ]
    }
  );
}
export {
  S1 as GenerationStats,
  Zt as generationSampleRuns,
  r1 as useGenerationSimulation
};
