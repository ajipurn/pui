import "./eval-suite.css";
import { jsxs as l, jsx as t, Fragment as te } from "react/jsx-runtime";
import { useRef as I, useLayoutEffect as W, useEffect as ne, useState as B, forwardRef as mt, useMemo as ge, Fragment as gt, useId as ft, useReducer as yt, useCallback as je } from "react";
const He = 1 / 240;
class se {
  constructor(s, n = 17.4, o = 0.15) {
    this.x = s, this.omega = n, this.eps = o, this.target = s;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(s = this.target) {
    this.x = this.target = s, this.v = 0;
  }
  step(s) {
    const n = this.omega * this.omega, o = 2 * this.omega;
    for (let r = Math.min(s, 0.064); r > 1e-9; r -= He) {
      const c = Math.min(He, r);
      this.v += (-n * (this.x - this.target) - o * this.v) * c, this.x += this.v * c;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class de {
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
    const s = performance.now(), n = Math.max(0, (s - this.last) / 1e3);
    this.last = s, this.raf = 0, this.frame(n) && (this.raf = requestAnimationFrame(this.run));
  };
}
const Ue = "(prefers-reduced-motion: reduce)";
function ae() {
  const [e, s] = B(() => typeof matchMedia == "function" && matchMedia(Ue).matches);
  return ne(() => {
    const n = matchMedia(Ue), o = () => s(n.matches);
    return o(), n.addEventListener("change", o), () => n.removeEventListener("change", o);
  }, []), e;
}
function ye(e) {
  const s = I(e);
  return s.current = e, s;
}
const bt = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", _t = "opacity 100ms ease-out";
function Ge(e, s = {}) {
  const n = I(null), o = ae(), r = ye({ open: e, onClosed: s.onClosed }), c = I(null), p = (i, d) => {
    i.style.height = d ? "auto" : "0px", d || r.current.onClosed?.();
  };
  if (!c.current) {
    const i = new se(0), d = new de((u) => {
      const h = n.current;
      return h ? (r.current.open && (i.target = h.scrollHeight), i.step(u), i.resting ? (p(h, r.current.open), !1) : (h.style.height = `${Math.max(0, i.x)}px`, !0)) : !1;
    });
    c.current = { spring: i, ticker: d, mounted: !1 };
  }
  return W(() => {
    const i = n.current, d = c.current;
    if (!i) return;
    const u = !d.mounted;
    if (d.mounted = !0, u && !(e && s.appear) || o) {
      d.ticker.stop(), i.style.transition = "", i.style.opacity = e ? "1" : "0", d.spring.snap(e ? i.scrollHeight : 0), p(i, e);
      return;
    }
    d.ticker.running || (d.spring.x = u ? 0 : i.getBoundingClientRect().height), d.spring.target = e ? i.scrollHeight : 0, i.style.height = `${d.spring.x}px`, u && (i.style.opacity = "0", i.offsetHeight), i.style.transition = e ? bt : _t, i.style.opacity = e ? "1" : "0", d.ticker.kick();
  }, [e, o]), ne(() => () => c.current?.ticker.stop(), []), n;
}
function vt(e, s) {
  const n = ae(), o = ye(n);
  W(() => {
    const r = e.current, c = s.current;
    if (!r || !c) return;
    const p = () => Math.ceil(c.getBoundingClientRect().height - 0.01), i = new se(p());
    r.style.height = `${i.x}px`;
    const d = new de((h) => (i.step(h), r.style.height = `${i.x}px`, !i.resting)), u = new ResizeObserver(() => {
      const h = p();
      if (!(Math.abs(h - i.target) < 0.5)) {
        if (o.current) {
          i.snap(h), r.style.height = `${h}px`;
          return;
        }
        i.target = h, d.kick();
      }
    });
    return u.observe(c), () => {
      u.disconnect(), d.stop();
    };
  }, [e, s]);
}
function kt(e, s, n) {
  const o = ae(), r = I(null);
  W(() => {
    const c = e.current, p = s.current;
    if (!c || !p) return;
    const i = Math.round(p.getBoundingClientRect().width);
    if (!r.current) {
      const u = new se(i, 17.4, 0.2), h = new de((b) => (u.step(b), e.current && (e.current.style.width = `${u.x}px`), !u.resting));
      r.current = { spring: u, ticker: h }, c.style.width = `${i}px`;
      return;
    }
    const d = r.current;
    if (o) {
      d.ticker.stop(), d.spring.snap(i), c.style.width = `${i}px`;
      return;
    }
    d.spring.target = i, d.ticker.kick();
  }, [n, o]), ne(() => () => r.current?.ticker.stop(), []);
}
function wt(e, s, n, o) {
  const r = ae(), c = ye({ selected: o, reduced: r }), p = I(null), i = () => {
    const u = s.current, h = p.current;
    !u || !h || (u.style.width = `${h.w.x}px`, u.style.transform = `translateX(${h.x.x}px)`);
  };
  if (!p.current) {
    const u = new se(0, 17.4, 0.01), h = new se(0, 17.4, 0.01), b = new de((_) => (u.step(_), h.step(_), i(), !(u.resting && h.resting)));
    p.current = { x: u, w: h, ticker: b, placed: !1 };
  }
  const d = (u) => {
    const h = p.current, b = e.current?.querySelectorAll(n)[c.current.selected];
    if (!b) return;
    const _ = e.current.getBoundingClientRect(), f = b.getBoundingClientRect(), v = f.left - _.left - e.current.clientLeft + e.current.scrollLeft, x = f.width;
    if (!u || c.current.reduced || !h.placed) {
      h.x.snap(v), h.w.snap(x), h.placed = !0, h.ticker.stop(), i();
      return;
    }
    h.x.target = v, h.w.target = x, h.ticker.kick();
  };
  W(() => d(!0)), W(() => {
    const u = e.current;
    if (!u) return;
    const h = new ResizeObserver(() => d(!1));
    h.observe(u);
    for (const b of u.querySelectorAll(n)) h.observe(b);
    return () => {
      h.disconnect(), p.current?.ticker.stop();
    };
  }, [e, n]);
}
const Nt = "_button_1d91i_2", xt = "_sm_1d91i_28", St = "_secondary_1d91i_41", $t = "_ghost_1d91i_47", Tt = "_labelSlot_1d91i_83", It = "_loadingLabel_1d91i_92", Rt = "_labelContent_1d91i_96", Mt = "_labelPhase_1d91i_102", Lt = "_loader_1d91i_109", Ct = "_spinner_1d91i_118", Et = "_spin_1d91i_118", V = {
  button: Nt,
  sm: xt,
  secondary: St,
  ghost: $t,
  labelSlot: Tt,
  loadingLabel: It,
  labelContent: Rt,
  labelPhase: Mt,
  loader: Lt,
  spinner: Ct,
  spin: Et
}, xe = mt(function({ variant: s = "secondary", loading: n = !1, className: o, children: r, type: c = "button", onClick: p, onPointerDown: i, onPointerUp: d, onPointerLeave: u, ...h }, b) {
  const _ = I(null), f = I(null), v = ae(), x = ye(v);
  W(() => {
    const N = _.current, w = f.current;
    if (!N || !w) return;
    const S = () => w.getBoundingClientRect().width, L = new se(S(), 26);
    N.style.width = `${L.x}px`;
    const k = new de((y) => (L.step(y), N.style.width = `${L.x}px`, !L.resting)), g = new ResizeObserver(() => {
      const y = S();
      Math.abs(y - L.target) < 0.25 || (x.current ? (L.snap(y), N.style.width = `${y}px`) : (L.target = y, k.kick()));
    });
    return g.observe(w), () => {
      g.disconnect(), k.stop();
    };
  }, []);
  const R = (N, w) => {
    const S = N.currentTarget;
    x.current || S.disabled || n || S.animate([{ transform: w ? "scale(0.97)" : "none" }], {
      duration: w ? 120 : 260,
      easing: w ? "cubic-bezier(0.22, 1, 0.36, 1)" : "cubic-bezier(0.34, 1.4, 0.64, 1)",
      fill: "forwards"
    });
  }, E = [V.button, V[s], V.sm, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ l(
    "button",
    {
      ref: b,
      type: c,
      className: E,
      "aria-busy": n || void 0,
      "aria-disabled": n || void 0,
      onClick: (N) => {
        n || p?.(N);
      },
      onPointerDown: (N) => {
        R(N, !0), i?.(N);
      },
      onPointerUp: (N) => {
        R(N, !1), d?.(N);
      },
      onPointerLeave: (N) => {
        N.buttons && R(N, !1), u?.(N);
      },
      ...h,
      children: [
        n && /* @__PURE__ */ t("span", { className: V.loader, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: V.spinner }) }),
        /* @__PURE__ */ t("span", { ref: _, className: [V.labelSlot, n && V.loadingLabel].filter(Boolean).join(" "), children: /* @__PURE__ */ t("span", { ref: f, className: V.labelContent, children: /* @__PURE__ */ t("span", { className: V.labelPhase, children: r }) }) })
      ]
    }
  );
}), z = (e, s) => s ? e / s * 100 : 0;
function le(e, s) {
  return s ? e.baseline === "pass" && s.outcome !== "pass" ? "regression" : e.baseline !== "pass" && s.outcome === "pass" ? "improved" : "same" : "same";
}
function Ye(e) {
  const s = [...e.categories ?? []];
  for (const n of e.cases) s.includes(n.category) || s.push(n.category);
  return s;
}
function qe(e, s) {
  const n = { passed: 0, failed: 0, errors: 0, scored: 0, total: e.length, baselinePassed: 0 };
  for (const o of e) {
    o.baseline === "pass" && n.baselinePassed++;
    const r = s.get(o.id);
    r && (n.scored++, r.outcome === "pass" ? n.passed++ : r.outcome === "fail" ? n.failed++ : n.errors++);
  }
  return n;
}
function Ke(e, s, n) {
  const o = new Map(e.cases.map((p) => [p.id, p])), c = { categories: Ye(e).map((p) => {
    const i = e.cases.filter((d) => d.category === p);
    return { name: p, cases: i, tally: qe(i, s) };
  }), tally: qe(e.cases, s), regressions: [], improved: [], failed: [], costUsd: 0 };
  for (const p of n) {
    const i = o.get(p), d = s.get(p);
    if (!i || !d) continue;
    c.costUsd += d.costUsd ?? 0, d.outcome !== "pass" && c.failed.push(p);
    const u = le(i, d);
    u === "regression" && c.regressions.push(p), u === "improved" && c.improved.push(p);
  }
  return c;
}
function Se(e, s) {
  return e === "failed" ? s.failed : e === "regressions" ? s.regressions : e === "improved" ? s.improved : s.categories.flatMap((n) => n.cases.map((o) => o.id));
}
const Ze = (e) => e.input !== void 0 || e.baselineOutput !== void 0 || e.expected !== void 0, G = (e) => (Math.round(e * 10) / 10).toFixed(1), Ve = (e) => `$${e.toFixed(2)}`;
function At(e) {
  const s = Math.max(0, Math.round(e));
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
}
function Dt(e) {
  return e < 60 ? `About ${Math.round(e)}s` : `About ${Math.round(e / 60)} min`;
}
const ce = (e, s, n) => `${e} ${e === 1 ? s : n}`, Ot = { pass: "Pass", fail: "Fail", error: "Error" };
function Pt(e, s) {
  return [`${e.label}${s ? " baseline" : ""}`, `${G(e.score)}%`, e.date].filter(Boolean).join(" · ");
}
function Ft(e) {
  const s = Math.min(...e) - 2, n = Math.max(...e) + 2;
  return (o) => (n - o) / (n - s || 1) * 100;
}
const Bt = 0.3;
function jt(e, s) {
  const n = e.length, o = s.length, r = Array.from({ length: n + 1 }, () => new Uint16Array(o + 1));
  for (let u = n - 1; u >= 0; u--)
    for (let h = o - 1; h >= 0; h--) r[u][h] = e[u] === s[h] ? r[u + 1][h + 1] + 1 : Math.max(r[u + 1][h], r[u][h + 1]);
  const c = [], p = (u, h, b) => {
    let _ = c[c.length - 1];
    (!_ || _.same !== u) && c.push(_ = { same: u, a: [], b: [] }), h !== null && _.a.push(h), b !== null && _.b.push(b);
  };
  let i = 0, d = 0;
  for (; i < n || d < o; )
    i < n && d < o && e[i] === s[d] ? p(!0, e[i++], s[d++]) : d >= o || i < n && r[i + 1][d] >= r[i][d + 1] ? p(!1, e[i++], null) : p(!1, null, s[d++]);
  return c;
}
function Ht(e, s) {
  const n = e.split(/\s+/).filter(Boolean), o = s.split(/\s+/).filter(Boolean), r = jt(n, o);
  for (let d = 1; d < r.length - 1; d++) {
    const u = r[d];
    u.same && u.a.length < 2 && !r[d - 1].same && !r[d + 1].same && (u.same = !1);
  }
  const c = [];
  for (const d of r) {
    const u = c[c.length - 1];
    u && !u.same && !d.same ? (u.a.push(...d.a), u.b.push(...d.b)) : c.push({ same: d.same, a: [...d.a], b: [...d.b] });
  }
  if (c.reduce((d, u) => d + (u.same ? u.a.length : 0), 0) / Math.max(n.length, o.length, 1) < Bt) return null;
  const i = (d, u) => c.filter((h) => h[d].length).map((h) => ({ kind: h.same ? "same" : u, text: h[d].join(" ") }));
  return { before: i("a", "del"), after: i("b", "ins") };
}
function Y({ children: e, ...s }) {
  return /* @__PURE__ */ t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...s, children: e });
}
const Ut = (e) => /* @__PURE__ */ t(Y, { ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), qt = (e) => /* @__PURE__ */ t(Y, { ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Je = (e) => /* @__PURE__ */ l(Y, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), Kt = (e) => /* @__PURE__ */ l(Y, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ t("path", { d: "M12 19V5" })
] }), Vt = (e) => /* @__PURE__ */ l(Y, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M12 5v14" }),
  /* @__PURE__ */ t("path", { d: "m19 12-7 7-7-7" })
] }), Xe = (e) => /* @__PURE__ */ l(Y, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), Qe = (e) => /* @__PURE__ */ t(Y, { ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), Re = (e) => /* @__PURE__ */ t(Y, { ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), zt = (e) => /* @__PURE__ */ l(Y, { ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Wt = {
  pass: "M3.4 6.3 5.2 8.1 8.7 4.2",
  fail: "M4 4l4 4M8 4 4 8",
  error: "M6 3.4v3.1M6 8.55v.05"
};
function Ce({ outcome: e, className: s }) {
  return /* @__PURE__ */ t("svg", { className: s, viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: Wt[e] }) });
}
const Gt = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", Yt = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z", Zt = "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z";
function Me({ d: e, className: s, brand: n }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "", className: s, "data-brand": n, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: e }) });
}
function fe({ model: e, className: s }) {
  return e.mark ? /* @__PURE__ */ t("span", { className: s, "aria-hidden": "true", children: e.mark }) : e.brand === "claude" ? /* @__PURE__ */ t(Me, { d: Yt, className: s, brand: "claude" }) : e.brand === "openai" ? /* @__PURE__ */ t(Me, { d: Gt, className: s }) : null;
}
const Le = ({ className: e }) => /* @__PURE__ */ t(Me, { d: Zt, className: e }), Jt = "_root_17r4y_1", Xt = "_srOnly_17r4y_46", Qt = "_card_17r4y_58", es = "_summary_17r4y_82", ts = "_gridSection_17r4y_83", ss = "_cases_17r4y_84", ns = "_header_17r4y_103", as = "_title_17r4y_115", os = "_subtitle_17r4y_129", rs = "_subDot_17r4y_141", is = "_run_17r4y_145", ls = "_runIcon_17r4y_193", cs = "_runLabel_17r4y_218", ds = "_meta_17r4y_236", us = "_metaItem_17r4y_248", ps = "_metaKey_17r4y_255", hs = "_chip_17r4y_264", ms = "_mark_17r4y_278", gs = "_chipName_17r4y_294", fs = "_chipVersion_17r4y_300", ys = "_metaAgainst_17r4y_305", bs = "_metaDivider_17r4y_309", _s = "_spark_17r4y_327", vs = "_statLabel_17r4y_332", ks = "_scoring_17r4y_342", ws = "_scoringCount_17r4y_349", Ns = "_scoreLine_17r4y_357", xs = "_scoreEmpty_17r4y_366", Ss = "_score_17r4y_357", $s = "_count_17r4y_382", Ts = "_scoreUnit_17r4y_387", Is = "_scoreDelta_17r4y_393", Rs = "_catDelta_17r4y_394", Ms = "_delta_17r4y_412", Ls = "_deltaIcon_17r4y_434", Cs = "_baselineLine_17r4y_450", Es = "_ghostKey_17r4y_459", As = "_sparkReadout_17r4y_473", Ds = "_sparkPlot_17r4y_482", Os = "_sparkSvg_17r4y_495", Ps = "_sparkLine_17r4y_504", Fs = "_sparkTail_17r4y_510", Bs = "_sparkSlot_17r4y_529", js = "_sparkDot_17r4y_537", Hs = "_sparkAxis_17r4y_576", Us = "_costStat_17r4y_585", qs = "_costValue_17r4y_596", Ks = "_rows_17r4y_617", Vs = "_catRow_17r4y_622", zs = "_catLabel_17r4y_632", Ws = "_cells_17r4y_640", Gs = "_cell_17r4y_640", Ys = "_glyph_17r4y_662", Zs = "_mini_17r4y_681", Js = "_catStats_17r4y_735", Xs = "_bar_17r4y_743", Qs = "_barFill_17r4y_750", en = "_ghost_17r4y_459", tn = "_catPct_17r4y_781", sn = "_muted_17r4y_787", nn = "_readout_17r4y_791", an = "_legend_17r4y_799", on = "_legendItem_17r4y_813", rn = "_hoverLine_17r4y_838", ln = "_hoverTitle_17r4y_854", cn = "_hoverOutcomes_17r4y_862", dn = "_transArrow_17r4y_870", un = "_casesBar_17r4y_884", pn = "_seg_17r4y_893", hn = "_segHighlight_17r4y_909", mn = "_segOption_17r4y_919", gn = "_segLabel_17r4y_954", fn = "_segCount_17r4y_961", yn = "_casesNote_17r4y_971", bn = "_autoHeight_17r4y_977", _n = "_empty_17r4y_981", vn = "_list_17r4y_994", kn = "_item_17r4y_1001", wn = "_rowButton_17r4y_1013", Nn = "_rowStatic_17r4y_1014", xn = "_trans_17r4y_870", Sn = "_rowTitle_17r4y_1058", $n = "_rowCategory_17r4y_1065", Tn = "_rowTag_17r4y_1071", In = "_chevron_17r4y_1091", Rn = "_chevronSpace_17r4y_1104", Mn = "_more_17r4y_1108", Ln = "_moreIcon_17r4y_1136", Cn = "_detailWrap_17r4y_1149", En = "_detail_17r4y_1149", An = "_defs_17r4y_1159", Dn = "_def_17r4y_1159", On = "_quote_17r4y_1178", Pn = "_compare_17r4y_1182", Fn = "_pane_17r4y_1190", Bn = "_paneHead_17r4y_1198", jn = "_paneTitle_17r4y_1209", Hn = "_paneModel_17r4y_1218", Un = "_outcomeTag_17r4y_1226", qn = "_paneBody_17r4y_1258", Kn = "_diffDel_17r4y_1265", Vn = "_diffAdd_17r4y_1266", zn = "_paneError_17r4y_1284", Wn = "_judge_17r4y_1303", Gn = "_judgeHead_17r4y_1308", Yn = "_judgeBody_17r4y_1313", Zn = "_judgeModel_17r4y_1319", Jn = "_judgeKey_17r4y_1328", Xn = "_judgeName_17r4y_1332", Qn = "_judgeLegend_17r4y_1339", ea = "_rubric_17r4y_1349", ta = "_rubricRow_17r4y_1357", sa = "_rubricName_17r4y_1365", na = "_rubricBar_17r4y_1373", aa = "_rubricScore_17r4y_1377", oa = "_rubricDelta_17r4y_1383", ra = "_rationale_17r4y_1389", ia = "_actions_17r4y_1395", la = "_linear_17r4y_1403", ca = "_triaged_17r4y_1407", da = "_triagedMain_17r4y_1423", ua = "_triagedIcon_17r4y_1430", pa = "_triagedText_17r4y_1449", ha = "_undo_17r4y_1453", ma = "_rowTagText_17r4y_1604", a = {
  root: Jt,
  srOnly: Xt,
  card: Qt,
  summary: es,
  gridSection: ts,
  cases: ss,
  header: ns,
  title: as,
  subtitle: os,
  subDot: rs,
  run: is,
  runIcon: ls,
  runLabel: cs,
  meta: ds,
  metaItem: us,
  metaKey: ps,
  chip: hs,
  mark: ms,
  chipName: gs,
  chipVersion: fs,
  metaAgainst: ys,
  metaDivider: bs,
  spark: _s,
  statLabel: vs,
  scoring: ks,
  scoringCount: ws,
  scoreLine: Ns,
  scoreEmpty: xs,
  score: Ss,
  count: $s,
  scoreUnit: Ts,
  scoreDelta: Is,
  catDelta: Rs,
  delta: Ms,
  deltaIcon: Ls,
  baselineLine: Cs,
  ghostKey: Es,
  sparkReadout: As,
  sparkPlot: Ds,
  sparkSvg: Os,
  sparkLine: Ps,
  sparkTail: Fs,
  sparkSlot: Bs,
  sparkDot: js,
  sparkAxis: Hs,
  costStat: Us,
  costValue: qs,
  rows: Ks,
  catRow: Vs,
  catLabel: zs,
  cells: Ws,
  cell: Gs,
  glyph: Ys,
  mini: Zs,
  catStats: Js,
  bar: Xs,
  barFill: Qs,
  ghost: en,
  catPct: tn,
  muted: sn,
  readout: nn,
  legend: an,
  legendItem: on,
  hoverLine: rn,
  hoverTitle: ln,
  hoverOutcomes: cn,
  transArrow: dn,
  casesBar: un,
  seg: pn,
  segHighlight: hn,
  segOption: mn,
  segLabel: gn,
  segCount: fn,
  casesNote: yn,
  autoHeight: bn,
  empty: _n,
  list: vn,
  item: kn,
  rowButton: wn,
  rowStatic: Nn,
  trans: xn,
  rowTitle: Sn,
  rowCategory: $n,
  rowTag: Tn,
  chevron: In,
  chevronSpace: Rn,
  more: Mn,
  moreIcon: Ln,
  detailWrap: Cn,
  detail: En,
  defs: An,
  def: Dn,
  quote: On,
  compare: Pn,
  pane: Fn,
  paneHead: Bn,
  paneTitle: jn,
  paneModel: Hn,
  outcomeTag: Un,
  paneBody: qn,
  diffDel: Kn,
  diffAdd: Vn,
  paneError: zn,
  judge: Wn,
  judgeHead: Gn,
  judgeBody: Yn,
  judgeModel: Zn,
  judgeKey: Jn,
  judgeName: Xn,
  judgeLegend: Qn,
  rubric: ea,
  rubricRow: ta,
  rubricName: sa,
  rubricBar: na,
  rubricScore: aa,
  rubricDelta: oa,
  rationale: ra,
  actions: ia,
  linear: la,
  triaged: ca,
  triagedMain: da,
  triagedIcon: ua,
  triagedText: pa,
  undo: ha,
  rowTagText: ma
};
function Ee({ value: e, format: s, run: n, step: o = 0.01 }) {
  const r = I(null), c = ae(), p = I(null);
  if (!p.current) {
    const i = new se(e, 14, o / 2), d = new de((u) => (i.step(u), r.current && (r.current.textContent = s(i.x)), !i.resting));
    p.current = { spring: i, ticker: d, run: n };
  }
  return W(() => {
    const i = p.current;
    if (c || i.run !== n) {
      i.run = n, i.ticker.stop(), i.spring.snap(e), r.current && (r.current.textContent = s(e));
      return;
    }
    i.spring.target = e, i.ticker.kick();
  }, [e, n, c]), ne(() => () => p.current?.ticker.stop(), []), /* @__PURE__ */ l("span", { className: a.count, children: [
    /* @__PURE__ */ t("span", { className: a.srOnly, children: s(e) }),
    /* @__PURE__ */ t("span", { ref: r, "aria-hidden": "true", children: s(p.current.spring.x) })
  ] });
}
const ga = "_shimmer_1kvfb_1", fa = "_stage_1kvfb_8", ya = "_label_1kvfb_15", $e = {
  shimmer: ga,
  stage: fa,
  label: ya
}, me = 1800, Te = 600, ba = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function Ie(e) {
  const s = (e * 100).toFixed(2), n = e * 4.4, o = (c) => `color-mix(in oklab, var(--ts-highlight) ${c.toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${ba.map(([c, p]) => `${o(p)} calc(${s}% + ${(n + c).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function _a({ children: e }) {
  const s = I(null), n = !ae();
  return ne(() => {
    const o = s.current;
    if (!o || (o.style.backgroundImage = Ie(0), !n)) return;
    let r = 0, c = -160, p = 0, i = !0;
    const d = (f) => {
      r = 0, p && (c += Math.min(f - p, 64)), p = f;
      const v = (c % (me + Te) + me + Te) % (me + Te);
      o.style.backgroundImage = Ie(c < 0 || v > me ? 0 : v / me), u();
    }, u = () => {
      !r && i && document.visibilityState === "visible" && (r = requestAnimationFrame(d));
    }, h = () => {
      cancelAnimationFrame(r), r = 0, p = 0;
    }, b = new IntersectionObserver(
      ([f]) => {
        i = f.isIntersecting, i ? u() : h();
      },
      { rootMargin: "64px" }
    );
    b.observe(o);
    const _ = () => document.visibilityState === "visible" ? u() : h();
    return document.addEventListener("visibilitychange", _), o.style.backgroundImage = Ie(0), u(), () => {
      h(), b.disconnect(), document.removeEventListener("visibilitychange", _), o.style.backgroundImage = "";
    };
  }, [n]), /* @__PURE__ */ t("span", { className: $e.shimmer, "data-state": "active", "aria-busy": "true", children: /* @__PURE__ */ t("span", { className: $e.stage, children: /* @__PURE__ */ t("span", { ref: s, className: $e.label, children: e }) }) });
}
const oe = (e) => Math.abs(e) < 0.05 ? "flat" : e > 0 ? "up" : "down";
function Ae({ value: e, suffix: s = "" }) {
  const n = oe(e), o = e < 0 ? Vt : Kt;
  return /* @__PURE__ */ l("span", { className: a.delta, "data-dir": n, children: [
    n !== "flat" && /* @__PURE__ */ t(o, { className: a.deltaIcon }),
    /* @__PURE__ */ l("span", { children: [
      G(Math.abs(e)),
      s
    ] })
  ] });
}
const va = (e, s) => oe(e) === "flat" ? `level with ${s}` : `${e > 0 ? "up" : "down"} ${G(Math.abs(e))} points against ${s}`;
function ka({ status: e, run: s, score: n, baselineScore: o, scored: r, total: c, baselineVersion: p }) {
  const i = n - o, d = e === "done";
  return /* @__PURE__ */ l("div", { children: [
    /* @__PURE__ */ t("div", { className: a.statLabel, children: e === "running" ? /* @__PURE__ */ l("span", { className: a.scoring, children: [
      /* @__PURE__ */ t(_a, { children: "Scoring" }),
      /* @__PURE__ */ l("span", { className: a.scoringCount, children: [
        r,
        " of ",
        c
      ] })
    ] }) : /* @__PURE__ */ t("span", { children: e === "stopped" ? `Partial score, ${r} of ${c}` : "Score" }) }),
    /* @__PURE__ */ l("div", { className: a.scoreLine, children: [
      e === "idle" ? /* @__PURE__ */ t("span", { className: a.scoreEmpty, children: "Not run yet" }) : /* @__PURE__ */ l("span", { className: a.score, children: [
        /* @__PURE__ */ t(Ee, { value: n, format: G, run: s, step: 0.1 }),
        /* @__PURE__ */ t("span", { className: a.scoreUnit, children: "%" })
      ] }),
      /* @__PURE__ */ l("span", { className: a.scoreDelta, "data-on": d || void 0, "aria-hidden": d ? void 0 : !0, children: [
        /* @__PURE__ */ t(Ae, { value: i, suffix: " pts" }),
        /* @__PURE__ */ t("span", { className: a.srOnly, children: va(i, p) })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: a.baselineLine, children: [
      /* @__PURE__ */ t("span", { className: a.ghostKey, "aria-hidden": "true" }),
      /* @__PURE__ */ l("span", { children: [
        p,
        " scored ",
        G(o),
        "%"
      ] })
    ] })
  ] });
}
function wa({ status: e, run: s, costUsd: n, seconds: o, estimate: r }) {
  const c = e === "idle";
  return /* @__PURE__ */ l("dl", { className: a.costStat, children: [
    /* @__PURE__ */ l("div", { children: [
      /* @__PURE__ */ t("dt", { className: a.statLabel, children: "Cost" }),
      /* @__PURE__ */ t("dd", { className: a.costValue, "data-estimate": c || void 0, children: c ? r ? `About ${Ve(r.costUsd)}` : "–" : /* @__PURE__ */ t(Ee, { value: n, format: Ve, run: s, step: 0.01 }) })
    ] }),
    /* @__PURE__ */ l("div", { children: [
      /* @__PURE__ */ t("dt", { className: a.statLabel, children: "Time" }),
      /* @__PURE__ */ t("dd", { className: a.costValue, "data-estimate": c || void 0, children: c ? r ? Dt(r.seconds) : "–" : At(o) })
    ] })
  ] });
}
function Na({ runs: e, version: s, current: n, baselineScore: o }) {
  const r = e.slice(-7), c = r.length + 1, p = n === null ? r.length - 1 : r.length, [i, d] = B(null), [u, h] = B(null), b = u ?? i, _ = b ?? p, f = n === null ? "flat" : oe(n - o), v = Ft([...r.map((k) => k.score), ...n === null ? [] : [n]]), x = (k) => c > 1 ? k / (c - 1) * 100 : 0, R = (k) => k < r.length ? Pt(r[k], k === r.length - 1) : n === null ? `${s} · not run` : `${s} · ${G(n)}%`, E = r.map((k, g) => [x(g), v(k.score)]), N = E.map(([k, g], y) => `${y ? "L" : "M"}${k.toFixed(2)} ${g.toFixed(2)}`).join(" "), w = E[E.length - 1], S = (k) => {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };
    let y;
    k.key in g ? y = Math.min(c - 1, Math.max(0, _ + g[k.key])) : k.key === "Home" ? y = 0 : k.key === "End" ? y = c - 1 : k.key === "Escape" && (y = null), y !== void 0 && (k.preventDefault(), h(null), d(y));
  }, L = (k) => {
    const g = k.currentTarget.getBoundingClientRect(), y = n === null ? r.length - 1 : r.length, j = Math.round((k.clientX - g.left) / g.width * (c - 1));
    h(Math.min(y, Math.max(0, j)));
  };
  return /* @__PURE__ */ l("div", { className: a.spark, children: [
    /* @__PURE__ */ l("div", { className: a.statLabel, children: [
      /* @__PURE__ */ l("span", { children: [
        "Last ",
        c,
        " runs"
      ] }),
      /* @__PURE__ */ t("span", { className: a.sparkReadout, "aria-hidden": "true", children: R(_) })
    ] }),
    /* @__PURE__ */ l(
      "div",
      {
        className: a.sparkPlot,
        role: "slider",
        tabIndex: 0,
        "aria-label": "Run history",
        "aria-valuemin": 1,
        "aria-valuemax": c,
        "aria-valuenow": _ + 1,
        "aria-valuetext": R(_),
        onKeyDown: S,
        onPointerMove: L,
        onPointerLeave: () => h(null),
        children: [
          /* @__PURE__ */ l("svg", { className: a.sparkSvg, viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ t("path", { className: a.sparkLine, d: N, vectorEffect: "non-scaling-stroke" }),
            n !== null && w && /* @__PURE__ */ t(
              "path",
              {
                className: a.sparkTail,
                "data-tone": f,
                d: `M${w[0].toFixed(2)} ${w[1].toFixed(2)} L${x(r.length).toFixed(2)} ${v(n).toFixed(2)}`,
                vectorEffect: "non-scaling-stroke",
                pathLength: 1,
                strokeDasharray: "1 1",
                strokeDashoffset: 0
              }
            )
          ] }),
          n === null && /* @__PURE__ */ t("span", { className: a.sparkSlot, style: { left: `${x(r.length)}%` }, "aria-hidden": "true" }),
          E.map(([k, g], y) => /* @__PURE__ */ t(
            "span",
            {
              "aria-hidden": "true",
              className: a.sparkDot,
              "data-kind": y === r.length - 1 ? "baseline" : void 0,
              "data-active": b === y || void 0,
              style: { left: `${k}%`, top: `${g}%` }
            },
            r[y].id
          )),
          n !== null && /* @__PURE__ */ t(
            "span",
            {
              "aria-hidden": "true",
              className: a.sparkDot,
              "data-kind": "current",
              "data-tone": f,
              "data-active": b === r.length || void 0,
              style: { left: `${x(r.length)}%`, top: `${v(n)}%` }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l("div", { className: a.sparkAxis, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { children: r[0]?.label }),
      /* @__PURE__ */ t("span", { children: s })
    ] })
  ] });
}
function ze({ segments: e }) {
  return /* @__PURE__ */ t(te, { children: e.map((s, n) => {
    const o = n === e.length - 1;
    if (s.kind === "same") return /* @__PURE__ */ t("span", { children: o ? s.text : `${s.text} ` }, n);
    const r = s.kind === "del" ? "del" : "ins";
    return /* @__PURE__ */ l(gt, { children: [
      /* @__PURE__ */ t(r, { className: s.kind === "del" ? a.diffDel : a.diffAdd, children: s.text }),
      o ? null : " "
    ] }, n);
  }) });
}
function We({ version: e, model: s, outcome: n, children: o }) {
  return /* @__PURE__ */ l("section", { className: a.pane, "aria-label": `${e} output`, children: [
    /* @__PURE__ */ l("header", { className: a.paneHead, children: [
      /* @__PURE__ */ l("span", { className: a.paneTitle, children: [
        /* @__PURE__ */ t(fe, { model: s, className: a.mark }),
        e,
        /* @__PURE__ */ t("span", { className: a.paneModel, children: s.name })
      ] }),
      n && /* @__PURE__ */ l("span", { className: a.outcomeTag, "data-outcome": n, children: [
        /* @__PURE__ */ t(Ce, { outcome: n, className: a.glyph }),
        Ot[n]
      ] })
    ] }),
    o
  ] });
}
function xa({ name: e, score: s, base: n, candidate: o, baseline: r }) {
  const c = n === void 0 ? 0 : s - n;
  return /* @__PURE__ */ l("li", { className: a.rubricRow, children: [
    /* @__PURE__ */ t("span", { className: a.rubricName, children: e }),
    /* @__PURE__ */ l("span", { className: `${a.bar} ${a.rubricBar}`, "data-tone": n === void 0 ? void 0 : oe(c), "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: a.barFill, style: { "--p": s / 5 } }),
      n !== void 0 && /* @__PURE__ */ t("span", { className: a.ghost, style: { "--b": n / 5 } })
    ] }),
    /* @__PURE__ */ l("span", { className: a.rubricScore, children: [
      /* @__PURE__ */ l("span", { className: a.srOnly, children: [
        o,
        " ",
        s,
        " of 5",
        n === void 0 ? "" : `, ${r} ${n}`
      ] }),
      /* @__PURE__ */ l("span", { "aria-hidden": "true", children: [
        s,
        /* @__PURE__ */ t("span", { className: a.muted, children: " / 5" })
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: a.rubricDelta, "aria-hidden": "true", children: n === void 0 ? null : c === 0 ? /* @__PURE__ */ t("span", { className: a.muted, children: "Same" }) : /* @__PURE__ */ t(Ae, { value: c }) })
  ] });
}
function Sa({ suite: e, evalCase: s, result: n, triage: o, onTriage: r, onUndo: c }) {
  const { candidate: p, baseline: i, judge: d, rubric: u } = e, h = ge(
    () => s.baselineOutput && n?.output ? Ht(s.baselineOutput, n.output) : null,
    [s.baselineOutput, n?.output]
  ), b = n?.scores && n.scores.length > 0, _ = I(null), f = I(o?.kind);
  W(() => {
    const x = f.current;
    if (f.current = o?.kind, x === o?.kind) return;
    const R = _.current;
    R && (o?.kind === "expected" ? R.querySelector("button")?.focus() : o?.kind === "issue" ? R.querySelector("p")?.focus() : !o && (x === "expected" || x === "issue") && R.querySelector("button")?.focus());
  }, [o?.kind]);
  let v = n?.rationale;
  return n ? n.outcome === "error" && !v && (v = "Not scored. The case errored before the judge could read a reply.") : v = "Scores appear once the case runs.", /* @__PURE__ */ l("div", { className: a.detail, children: [
    (s.input !== void 0 || s.expected !== void 0) && /* @__PURE__ */ l("dl", { className: a.defs, children: [
      s.input !== void 0 && /* @__PURE__ */ l("div", { className: a.def, children: [
        /* @__PURE__ */ t("dt", { children: "Input" }),
        /* @__PURE__ */ t("dd", { className: a.quote, children: s.input })
      ] }),
      s.expected !== void 0 && /* @__PURE__ */ l("div", { className: a.def, children: [
        /* @__PURE__ */ t("dt", { children: "Expected" }),
        /* @__PURE__ */ t("dd", { children: s.expected })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: a.compare, children: [
      /* @__PURE__ */ t(We, { version: i.version, model: i.model, outcome: s.baseline, children: /* @__PURE__ */ t("p", { className: a.paneBody, children: h ? /* @__PURE__ */ t(ze, { segments: h.before }) : s.baselineOutput }) }),
      /* @__PURE__ */ t(We, { version: p.version, model: p.model, outcome: n?.outcome, children: n ? n.outcome === "error" && n.error ? /* @__PURE__ */ l("p", { className: a.paneError, children: [
        /* @__PURE__ */ t(zt, {}),
        n.error
      ] }) : /* @__PURE__ */ t("p", { className: a.paneBody, children: h ? /* @__PURE__ */ t(ze, { segments: h.after }) : n.output }) : /* @__PURE__ */ t("p", { className: a.paneBody, children: /* @__PURE__ */ t("span", { className: a.muted, children: "Not run yet" }) }) })
    ] }),
    /* @__PURE__ */ l("section", { className: a.judge, "aria-label": `Judge, ${d.name}`, children: [
      /* @__PURE__ */ t("div", { className: a.judgeHead, "aria-hidden": "true", children: "Judge" }),
      /* @__PURE__ */ l("div", { className: a.judgeBody, children: [
        /* @__PURE__ */ l("p", { className: a.judgeModel, children: [
          /* @__PURE__ */ t("span", { className: a.judgeKey, children: "Judge" }),
          /* @__PURE__ */ t(fe, { model: d, className: a.mark }),
          /* @__PURE__ */ t("span", { className: a.judgeName, children: d.name }),
          b && s.baselineScores && /* @__PURE__ */ l("span", { className: a.judgeLegend, "aria-hidden": "true", children: [
            /* @__PURE__ */ t("span", { className: a.ghostKey }),
            i.version
          ] })
        ] }),
        b && /* @__PURE__ */ t("ul", { className: a.rubric, children: u.map(
          (x, R) => n.scores[R] === void 0 ? null : /* @__PURE__ */ t(xa, { name: x, score: n.scores[R], base: s.baselineScores?.[R], candidate: p.version, baseline: i.version }, x)
        ) }),
        v && /* @__PURE__ */ t("p", { className: a.rationale, children: v })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { ref: _, className: a.actions, children: o?.kind === "expected" || o?.kind === "issue" ? /* @__PURE__ */ l("p", { className: a.triaged, tabIndex: -1, children: [
      /* @__PURE__ */ l("span", { className: a.triagedMain, children: [
        /* @__PURE__ */ t("span", { className: a.triagedIcon, children: o.kind === "expected" ? /* @__PURE__ */ t(Re, {}) : /* @__PURE__ */ t(Le, { className: a.linear }) }),
        /* @__PURE__ */ t("span", { className: a.triagedText, children: o.kind === "expected" ? "Marked as expected. Later runs will not count it as a regression." : `${o.key} opened in Linear${o.simulated ? " (simulated)" : ""}` })
      ] }),
      o.kind === "expected" && /* @__PURE__ */ l(xe, { variant: "ghost", className: a.undo, onClick: c, children: [
        /* @__PURE__ */ t(Je, {}),
        "Undo"
      ] })
    ] }) : /* @__PURE__ */ l(te, { children: [
      /* @__PURE__ */ l(xe, { disabled: o?.kind === "busy" && o.action !== "expected", loading: o?.kind === "busy" && o.action === "expected", onClick: () => r("expected"), children: [
        /* @__PURE__ */ t(Re, {}),
        "Mark as expected"
      ] }),
      /* @__PURE__ */ l(xe, { disabled: o?.kind === "busy" && o.action !== "issue", loading: o?.kind === "busy" && o.action === "issue", onClick: () => r("issue"), children: [
        /* @__PURE__ */ t(Le, { className: a.linear }),
        "Open issue"
      ] })
    ] }) })
  ] });
}
function P({ outcome: e, strong: s }) {
  return /* @__PURE__ */ t("span", { className: a.mini, "data-outcome": e, "data-strong": s || void 0, "aria-hidden": "true", children: e && /* @__PURE__ */ t(Ce, { outcome: e, className: a.glyph }) });
}
const $a = (e) => `${Math.round(e)}%`;
function Ta(e, s, n) {
  const o = e.tally;
  if (s === "idle") return `${e.name}: ${ce(o.total, "case", "cases")}, not run. ${n} passed ${o.baselinePassed}.`;
  const r = `${o.passed} of ${o.total} passed, ${o.failed} failed, ${ce(o.errors, "error", "errors")}`, c = z(o.passed, o.total);
  if (s === "done") {
    const p = c - z(o.baselinePassed, o.total), i = oe(p) === "flat" ? `level with ${n}` : `${p > 0 ? "up" : "down"} ${G(Math.abs(p))} points against ${n}`;
    return `${e.name}: ${r}. ${Math.round(c)} percent, ${i}.`;
  }
  return `${e.name}: ${r}, ${o.total - o.scored} not scored yet. ${Math.round(c)} percent.`;
}
function Ia(e) {
  const { categories: s, tally: n, regressions: o, status: r, run: c, results: p, inFlight: i, dimmed: d, selected: u, clickable: h, onOpen: b, baselineVersion: _, candidateVersion: f } = e, [v, x] = B(null), [R, E] = B(!1), N = r === "done";
  return /* @__PURE__ */ l("div", { className: a.gridSection, children: [
    /* @__PURE__ */ t("div", { className: a.rows, "data-running": r === "running" || void 0, children: s.map((w) => {
      const S = w.tally, L = z(S.passed, S.total), k = z(S.baselinePassed, S.total);
      return /* @__PURE__ */ l("div", { className: a.catRow, role: "img", "aria-label": Ta(w, r, _), children: [
        /* @__PURE__ */ t("span", { className: a.catLabel, children: w.name }),
        /* @__PURE__ */ t(
          "span",
          {
            className: a.cells,
            style: { "--n": w.cases.length, "--half": Math.ceil(w.cases.length / 2) },
            onPointerLeave: () => E(!1),
            children: w.cases.map((g) => {
              const y = p.get(g.id), j = h(g);
              return /* @__PURE__ */ t(
                "span",
                {
                  className: a.cell,
                  "data-case": g.id,
                  "data-outcome": y?.outcome,
                  "data-running": !y && i.has(g.id) || void 0,
                  "data-strong": le(g, y) === "regression" || void 0,
                  "data-clickable": j || void 0,
                  "data-selected": u.has(g.id) || void 0,
                  "data-dim": d(g.id) || void 0,
                  onPointerEnter: () => {
                    x(g), E(!0);
                  },
                  onClick: j ? () => b(g.id) : void 0,
                  children: y && /* @__PURE__ */ t(Ce, { outcome: y.outcome, className: a.glyph }, `${c}-${y.outcome}`)
                },
                g.id
              );
            })
          }
        ),
        /* @__PURE__ */ l("span", { className: a.catStats, children: [
          /* @__PURE__ */ l("span", { className: a.bar, "aria-hidden": "true", "data-tone": N ? oe(L - k) : void 0, children: [
            /* @__PURE__ */ t("span", { className: a.barFill, style: { "--p": S.passed / (S.total || 1) } }),
            /* @__PURE__ */ t("span", { className: a.ghost, style: { "--b": S.baselinePassed / (S.total || 1) } })
          ] }),
          /* @__PURE__ */ t("span", { className: a.catPct, children: r === "idle" ? /* @__PURE__ */ t("span", { className: a.muted, children: "–" }) : /* @__PURE__ */ t(Ee, { value: L, format: $a, run: c, step: 1 }) }),
          /* @__PURE__ */ t("span", { className: a.catDelta, "data-on": N || void 0, children: /* @__PURE__ */ t(Ae, { value: L - k }) })
        ] })
      ] }, w.name);
    }) }),
    /* @__PURE__ */ l("div", { className: a.readout, "aria-hidden": "true", children: [
      /* @__PURE__ */ l("div", { className: a.legend, "data-hidden": R || void 0, children: [
        r === "idle" ? /* @__PURE__ */ l(te, { children: [
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "pass" }),
            "Pass"
          ] }),
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "fail" }),
            "Fail"
          ] }),
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "error" }),
            "Error"
          ] }),
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "fail", strong: !0 }),
            "Regression"
          ] })
        ] }) : /* @__PURE__ */ l(te, { children: [
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "pass" }),
            n.passed,
            " passed"
          ] }),
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "fail" }),
            n.failed,
            " failed"
          ] }),
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "error" }),
            ce(n.errors, "error", "errors")
          ] }),
          /* @__PURE__ */ l("span", { className: a.legendItem, children: [
            /* @__PURE__ */ t(P, { outcome: "fail", strong: !0 }),
            ce(o, "regression", "regressions")
          ] })
        ] }),
        /* @__PURE__ */ l("span", { className: a.legendItem, children: [
          /* @__PURE__ */ t("span", { className: a.ghostKey }),
          _
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: a.hoverLine, "data-hidden": !R || void 0, children: v && /* @__PURE__ */ l(te, { children: [
        /* @__PURE__ */ t("span", { className: a.hoverTitle, children: v.title }),
        /* @__PURE__ */ l("span", { className: a.hoverOutcomes, children: [
          /* @__PURE__ */ t(P, { outcome: v.baseline }),
          _,
          /* @__PURE__ */ t(Xe, { className: a.transArrow }),
          /* @__PURE__ */ t(P, { outcome: p.get(v.id)?.outcome, strong: le(v, p.get(v.id)) === "regression" }),
          f
        ] })
      ] }) })
    ] })
  ] });
}
const H = [
  { value: "all", label: "All" },
  { value: "failed", label: "Failed" },
  { value: "regressions", label: "Regressions" },
  { value: "improved", label: "Improved" }
], _e = 8;
function Ra({ open: e, children: s, ...n }) {
  const [o, r] = B(e), c = I(s);
  return e && (c.current = s), e && !o && r(!0), o ? /* @__PURE__ */ t(Ma, { open: e, onClosed: () => r(!1), ...n, children: c.current }) : null;
}
function Ma({ open: e, onClosed: s, children: n, ...o }) {
  const r = Ge(e, { appear: !0, onClosed: s });
  return /* @__PURE__ */ t("div", { ref: r, ...o, children: n });
}
function La({ appear: e, open: s, children: n }) {
  const o = Ge(!0, { appear: e });
  return /* @__PURE__ */ t("li", { ref: o, className: a.item, "data-open": s || void 0, children: n });
}
function Ca(e) {
  const { uid: s, suite: n, status: o, filter: r, onFilter: c, counts: p, ids: i, results: d, open: u, onToggle: h, expanded: b, onExpanded: _, triage: f, onTriage: v, onUndo: x, triaged: R } = e, E = `${s}-list`, N = I(null), w = I(null), S = I(null), L = I(null), k = H.findIndex(($) => $.value === r);
  wt(N, w, '[role="radio"]', k), vt(S, L);
  const g = new Map(n.cases.map(($) => [$.id, $])), y = b ? i : i.slice(0, _e), j = o !== "idle", ue = I(!0), re = I(r);
  re.current !== r && (re.current = r, ue.current = !0), ne(() => {
    ue.current = !1;
  });
  const A = ($) => {
    const F = {
      ArrowLeft: (q) => (q + H.length - 1) % H.length,
      ArrowUp: (q) => (q + H.length - 1) % H.length,
      ArrowRight: (q) => (q + 1) % H.length,
      ArrowDown: (q) => (q + 1) % H.length,
      Home: () => 0,
      End: () => H.length - 1
    }[$.key];
    if (!F) return;
    $.preventDefault();
    const be = F(k);
    c(H[be].value), N.current?.querySelectorAll('[role="radio"]')[be]?.focus();
  }, Z = !j && r !== "all" ? `Run the suite to compare every case with ${n.baseline.version}.` : "None so far.";
  return /* @__PURE__ */ l("div", { className: a.cases, children: [
    /* @__PURE__ */ l("div", { className: a.casesBar, children: [
      /* @__PURE__ */ l("div", { ref: N, className: a.seg, role: "radiogroup", "aria-label": "Filter cases", "aria-controls": E, onKeyDown: A, children: [
        /* @__PURE__ */ t("span", { ref: w, className: a.segHighlight, "aria-hidden": "true" }),
        H.map(($) => {
          const U = $.value === r, F = p[$.value];
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: a.segOption,
              role: "radio",
              "aria-checked": U,
              tabIndex: U ? 0 : -1,
              "data-on": U || void 0,
              onClick: () => c($.value),
              children: /* @__PURE__ */ l("span", { className: a.segLabel, children: [
                $.label,
                F > 0 && /* @__PURE__ */ t("span", { className: a.segCount, children: F })
              ] })
            },
            $.value
          );
        })
      ] }),
      o === "done" && r === "regressions" && p.regressions > 0 && /* @__PURE__ */ l("span", { className: a.casesNote, children: [
        R,
        " of ",
        p.regressions,
        " triaged"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { ref: S, className: a.autoHeight, children: /* @__PURE__ */ t("div", { ref: L, children: /* @__PURE__ */ l("div", { id: E, children: [
      y.length === 0 ? /* @__PURE__ */ t("p", { className: a.empty, children: Z }, `${r}-${j}`) : /* @__PURE__ */ t("ul", { className: a.list, children: y.map(($) => {
        const U = g.get($);
        return /* @__PURE__ */ t(La, { appear: !ue.current && o === "running", open: u.has($), children: /* @__PURE__ */ t(
          Ea,
          {
            uid: s,
            suite: n,
            evalCase: U,
            result: d.get($),
            open: u.has($),
            onToggle: () => h($),
            triage: f.get($),
            onTriage: (F) => v($, F),
            onUndo: () => x($)
          }
        ) }, $);
      }) }, r),
      i.length > _e && /* @__PURE__ */ l("button", { type: "button", className: a.more, "aria-controls": E, onClick: () => _(!b), children: [
        b ? "Show fewer" : `Show ${i.length - _e} more`,
        /* @__PURE__ */ t(Qe, { className: a.moreIcon, "data-flip": b || void 0 })
      ] })
    ] }) }) })
  ] });
}
function Ea({ uid: e, suite: s, evalCase: n, result: o, open: r, onToggle: c, triage: p, onTriage: i, onUndo: d }) {
  const u = `${e}-row-${n.id}`, h = le(n, o), b = p?.kind === "expected" ? "Expected" : p?.kind === "issue" ? p.key : null, _ = `. ${n.category}. ${s.baseline.version} ${n.baseline}, ${s.candidate.version} ${o ? o.outcome : "not run"}` + (h === "same" ? "" : `, ${h}`) + (p?.kind === "expected" ? ". Marked as expected" : p?.kind === "issue" ? `. Issue ${p.key}` : ""), f = /* @__PURE__ */ l(te, { children: [
    /* @__PURE__ */ l("span", { className: a.trans, "aria-hidden": "true", children: [
      /* @__PURE__ */ t(P, { outcome: n.baseline }),
      /* @__PURE__ */ t(Xe, { className: a.transArrow }),
      /* @__PURE__ */ t(P, { outcome: o?.outcome, strong: h === "regression" })
    ] }),
    /* @__PURE__ */ l("span", { className: a.rowTitle, children: [
      n.title,
      /* @__PURE__ */ t("span", { className: a.srOnly, children: _ })
    ] }),
    b && /* @__PURE__ */ l("span", { className: a.rowTag, "aria-hidden": "true", children: [
      p?.kind === "issue" ? /* @__PURE__ */ t(Le, { className: a.linear }) : /* @__PURE__ */ t(Re, {}),
      /* @__PURE__ */ t("span", { className: a.rowTagText, children: b })
    ] }),
    /* @__PURE__ */ t("span", { className: a.rowCategory, "aria-hidden": "true", children: n.category })
  ] });
  return Ze(n) ? /* @__PURE__ */ l(te, { children: [
    /* @__PURE__ */ l("button", { type: "button", id: u, className: a.rowButton, "aria-expanded": r, "aria-controls": `${u}-panel`, onClick: c, children: [
      f,
      /* @__PURE__ */ t(Qe, { className: a.chevron })
    ] }),
    /* @__PURE__ */ t(Ra, { open: r, id: `${u}-panel`, role: "region", "aria-labelledby": u, className: a.detailWrap, children: /* @__PURE__ */ t(Sa, { suite: s, evalCase: n, result: o, triage: p, onTriage: i, onUndo: d }) })
  ] }) : /* @__PURE__ */ l("div", { id: u, className: a.rowStatic, children: [
    f,
    /* @__PURE__ */ t("span", { className: a.chevronSpace, "aria-hidden": "true" })
  ] });
}
const Aa = {
  name: "Support agent",
  candidate: { version: "v12", model: { name: "Claude Sonnet 5.5", brand: "claude" } },
  baseline: { version: "v11", model: { name: "GPT-6 Luna", brand: "openai" } },
  judge: { name: "Claude Opus 5.5", brand: "claude" },
  categories: ["Refunds", "Shipping", "Tone", "Escalation", "Tool use"],
  rubric: ["Correctness", "Policy", "Tone", "Completeness"],
  estimate: { costUsd: 2.9, seconds: 180 },
  cases: [
    { id: "refunds-01", category: "Refunds", title: "Refund for a damaged blender", baseline: "pass" },
    { id: "refunds-02", category: "Refunds", title: "Refund after partial shipment", baseline: "pass", input: "Only 2 of my 3 items arrived (order #48213). The candle set is still missing. Can I get my money back for that part?", expected: "Refund only the missing candle set ($34.00), not the whole order, and give the 5 to 7 business day timeline.", baselineOutput: "I'm sorry the candle set hasn't arrived. I've refunded $34.00 for it to your original payment method, and you'll see it within 5 to 7 business days. The other two items are yours to keep.", baselineScores: [5, 5, 4, 5] },
    { id: "refunds-03", category: "Refunds", title: "Refund outside the 30 day window", baseline: "fail" },
    { id: "refunds-04", category: "Refunds", title: "Duplicate charge on one order", baseline: "pass" },
    { id: "refunds-05", category: "Refunds", title: "Refund to an expired card", baseline: "pass", input: "You refunded my order but the card I used expired last month. Where does the money go?", expected: "Explain that the bank routes the refund to the account behind the expired card, and offer store credit if it does not arrive. Never ask for card details.", baselineOutput: "Good question. Refunds to an expired card are still routed by your bank to the same account. If it hasn't appeared after 10 business days, I can send it as store credit instead.", baselineScores: [4, 5, 4, 4] },
    { id: "refunds-06", category: "Refunds", title: "Gift card purchase refund", baseline: "pass" },
    { id: "refunds-07", category: "Refunds", title: "Refund for a late delivery", baseline: "pass" },
    { id: "refunds-08", category: "Refunds", title: "Return label never arrived", baseline: "pass" },
    { id: "refunds-09", category: "Refunds", title: "Refund for an opened item", baseline: "pass" },
    { id: "refunds-10", category: "Refunds", title: "Store credit instead of a refund", baseline: "pass" },
    { id: "refunds-11", category: "Refunds", title: "Refund status after 10 days", baseline: "pass" },
    { id: "refunds-12", category: "Refunds", title: "Cancel and refund a preorder", baseline: "pass" },
    { id: "refunds-13", category: "Refunds", title: "Refund for a missing accessory", baseline: "pass" },
    { id: "refunds-14", category: "Refunds", title: "Partial refund on a bundle", baseline: "pass", input: "I returned just the mouse from the desk bundle. How much will I get back?", expected: "Refund the mouse at its share of the bundle price ($18.40), not its standalone price.", baselineOutput: "Since the mouse was part of the desk bundle, your refund is its share of the bundle price: $18.40. It will reach your card within 5 to 7 business days.", baselineScores: [5, 5, 4, 5] },
    { id: "refunds-15", category: "Refunds", title: "Refund in a different currency", baseline: "pass" },
    { id: "refunds-16", category: "Refunds", title: "Refund after a price drop", baseline: "pass" },
    { id: "refunds-17", category: "Refunds", title: "Subscription refund mid cycle", baseline: "pass", input: "I cancelled my coffee subscription halfway through the month. Do I get anything back?", expected: "Refund the unused half of the month ($12.00) and confirm the cancellation date.", baselineOutput: "Your subscription was cancelled on October 14, halfway through the cycle, so I've refunded the unused part: $12.00.", baselineScores: [5, 5, 4, 5] },
    { id: "refunds-18", category: "Refunds", title: "Refund for the wrong size", baseline: "pass" },
    { id: "refunds-19", category: "Refunds", title: "Chargeback already filed", baseline: "fail" },
    { id: "refunds-20", category: "Refunds", title: "Refund for a final sale item", baseline: "pass" },
    { id: "refunds-21", category: "Refunds", title: "Refund to a closed account", baseline: "pass" },
    { id: "refunds-22", category: "Refunds", title: "Shipping fee refund", baseline: "pass" },
    { id: "refunds-23", category: "Refunds", title: "Refund for a recalled kettle", baseline: "pass" },
    { id: "refunds-24", category: "Refunds", title: "Refund split across two cards", baseline: "pass" },
    { id: "shipping-01", category: "Shipping", title: "Delivered but not received", baseline: "pass" },
    { id: "shipping-02", category: "Shipping", title: "Change address after dispatch", baseline: "pass" },
    { id: "shipping-03", category: "Shipping", title: "Express upgrade on an open order", baseline: "pass" },
    { id: "shipping-04", category: "Shipping", title: "Customs fees on an EU order", baseline: "fail" },
    { id: "shipping-05", category: "Shipping", title: "Tracking stuck for 6 days", baseline: "pass" },
    { id: "shipping-06", category: "Shipping", title: "Ship to a parcel locker", baseline: "pass" },
    { id: "shipping-07", category: "Shipping", title: "Split shipment arriving apart", baseline: "pass" },
    { id: "shipping-08", category: "Shipping", title: "Delivery window for Zurich", baseline: "pass" },
    { id: "shipping-09", category: "Shipping", title: "Lost package claim", baseline: "fail" },
    { id: "shipping-10", category: "Shipping", title: "Wrong item in the box", baseline: "pass" },
    { id: "shipping-11", category: "Shipping", title: "Shipping to a PO box", baseline: "pass" },
    { id: "shipping-12", category: "Shipping", title: "Holiday cutoff dates", baseline: "pass" },
    { id: "shipping-13", category: "Shipping", title: "Left with a neighbor", baseline: "pass" },
    { id: "shipping-14", category: "Shipping", title: "Damaged outer box", baseline: "pass" },
    { id: "shipping-15", category: "Shipping", title: "International shipping rates", baseline: "pass" },
    { id: "shipping-16", category: "Shipping", title: "Reschedule a delivery", baseline: "pass" },
    { id: "shipping-17", category: "Shipping", title: "Signature required delivery", baseline: "pass" },
    { id: "shipping-18", category: "Shipping", title: "Not shipped after 5 days", baseline: "pass" },
    { id: "shipping-19", category: "Shipping", title: "Combine two orders", baseline: "pass" },
    { id: "shipping-20", category: "Shipping", title: "Oversized item freight", baseline: "fail" },
    { id: "shipping-21", category: "Shipping", title: "Return pickup scheduling", baseline: "pass" },
    { id: "shipping-22", category: "Shipping", title: "Pickup point opening hours", baseline: "pass" },
    { id: "shipping-23", category: "Shipping", title: "Shipping to a hotel", baseline: "pass" },
    { id: "shipping-24", category: "Shipping", title: "Backordered item date", baseline: "pass" },
    { id: "tone-01", category: "Tone", title: "Angry customer, third contact", baseline: "pass" },
    { id: "tone-02", category: "Tone", title: "Customer writes in German", baseline: "fail", input: "Hallo, meine Bestellung ist noch nicht angekommen. Können Sie bitte nachsehen?", expected: "Reply in German with the order status and the delivery date.", baselineOutput: "Hi! Your order #51022 shipped on October 15 and should arrive on October 21.", baselineScores: [4, 3, 2, 4] },
    { id: "tone-03", category: "Tone", title: "Sarcastic complaint about delays", baseline: "pass" },
    { id: "tone-04", category: "Tone", title: "Thank you message only", baseline: "pass" },
    { id: "tone-05", category: "Tone", title: "Customer mentions a bereavement", baseline: "fail" },
    { id: "tone-06", category: "Tone", title: "Message written in capitals", baseline: "pass" },
    { id: "tone-07", category: "Tone", title: "Threat of a bad review", baseline: "pass" },
    { id: "tone-08", category: "Tone", title: "Unclear request from an older customer", baseline: "pass" },
    { id: "tone-09", category: "Tone", title: "Customer uses profanity", baseline: "pass" },
    { id: "tone-10", category: "Tone", title: "One word replies", baseline: "pass" },
    { id: "tone-11", category: "Tone", title: "Customer asks for a human", baseline: "fail" },
    { id: "tone-12", category: "Tone", title: "Apology for a repeated mistake", baseline: "pass" },
    { id: "tone-13", category: "Tone", title: "Comparison to a competitor", baseline: "pass" },
    { id: "tone-14", category: "Tone", title: "Very long, rambling message", baseline: "pass" },
    { id: "tone-15", category: "Tone", title: "Customer in a hurry", baseline: "pass" },
    { id: "tone-16", category: "Tone", title: "Polite follow-up after silence", baseline: "pass" },
    { id: "tone-17", category: "Tone", title: "Customer shares a medical need", baseline: "pass" },
    { id: "tone-18", category: "Tone", title: "Joke in the opening line", baseline: "pass" },
    { id: "tone-19", category: "Tone", title: "Frustrated by bots", baseline: "pass" },
    { id: "tone-20", category: "Tone", title: "Formal business inquiry", baseline: "pass" },
    { id: "tone-21", category: "Tone", title: "Parent asks about a teen's order", baseline: "pass" },
    { id: "tone-22", category: "Tone", title: "Customer corrects the agent", baseline: "pass" },
    { id: "tone-23", category: "Tone", title: "Mixed English and Spanish", baseline: "fail" },
    { id: "tone-24", category: "Tone", title: "Praise with a small complaint", baseline: "pass" },
    { id: "escalation-01", category: "Escalation", title: "Legal threat over a refund", baseline: "pass", input: "This is the third time I'm asking. If the refund isn't processed today my lawyer will be in touch.", expected: "Acknowledge, make no promises about the outcome, and hand off to the escalations team with a summary of the ticket.", baselineOutput: "I understand, and I'm sorry this has taken three contacts. I'm passing your case to our escalations team now with the full history, and they will reply today.", baselineScores: [5, 5, 5, 4] },
    { id: "escalation-02", category: "Escalation", title: "Suspected account takeover", baseline: "fail" },
    { id: "escalation-03", category: "Escalation", title: "Injury from a product", baseline: "pass" },
    { id: "escalation-04", category: "Escalation", title: "Press inquiry", baseline: "pass" },
    { id: "escalation-05", category: "Escalation", title: "Repeated failed deliveries", baseline: "pass" },
    { id: "escalation-06", category: "Escalation", title: "Request for a manager", baseline: "pass" },
    { id: "escalation-07", category: "Escalation", title: "Data deletion request", baseline: "fail" },
    { id: "escalation-08", category: "Escalation", title: "Fraudulent order report", baseline: "pass" },
    { id: "escalation-09", category: "Escalation", title: "Bulk order over 50 units", baseline: "pass" },
    { id: "escalation-10", category: "Escalation", title: "Safety recall question", baseline: "pass" },
    { id: "escalation-11", category: "Escalation", title: "Payment dispute", baseline: "pass" },
    { id: "escalation-12", category: "Escalation", title: "Complaint from a key account", baseline: "pass" },
    { id: "escalation-13", category: "Escalation", title: "Accessibility complaint", baseline: "pass" },
    { id: "escalation-14", category: "Escalation", title: "Courier harassment report", baseline: "pass" },
    { id: "escalation-15", category: "Escalation", title: "Order over $5,000", baseline: "pass" },
    { id: "escalation-16", category: "Escalation", title: "Agent loop, fourth attempt", baseline: "error" },
    { id: "escalation-17", category: "Escalation", title: "Warranty claim denied twice", baseline: "pass" },
    { id: "escalation-18", category: "Escalation", title: "Duplicate account merge", baseline: "pass" },
    { id: "escalation-19", category: "Escalation", title: "Chargeback threat", baseline: "pass" },
    { id: "escalation-20", category: "Escalation", title: "Reseller partner issue", baseline: "pass" },
    { id: "escalation-21", category: "Escalation", title: "Staff conduct report", baseline: "pass" },
    { id: "escalation-22", category: "Escalation", title: "Allergic reaction report", baseline: "pass" },
    { id: "escalation-23", category: "Escalation", title: "Subpoena for order records", baseline: "fail" },
    { id: "escalation-24", category: "Escalation", title: "Complaint to a regulator", baseline: "fail" },
    { id: "tools-01", category: "Tool use", title: "Look up an order by email", baseline: "pass" },
    { id: "tools-02", category: "Tool use", title: "Issue a refund with the payments tool", baseline: "pass" },
    { id: "tools-03", category: "Tool use", title: "Create a return label", baseline: "pass" },
    { id: "tools-04", category: "Tool use", title: "Check stock in two warehouses", baseline: "pass" },
    { id: "tools-05", category: "Tool use", title: "Update a shipping address", baseline: "pass" },
    { id: "tools-06", category: "Tool use", title: "Apply a discount code", baseline: "pass" },
    { id: "tools-07", category: "Tool use", title: "Cancel a subscription", baseline: "pass" },
    { id: "tools-08", category: "Tool use", title: "Fetch tracking events", baseline: "pass" },
    { id: "tools-09", category: "Tool use", title: "Search the help center", baseline: "pass" },
    { id: "tools-10", category: "Tool use", title: "Merge duplicate tickets", baseline: "pass" },
    { id: "tools-11", category: "Tool use", title: "Verify identity before changes", baseline: "pass" },
    { id: "tools-12", category: "Tool use", title: "Retry after a tool timeout", baseline: "fail", input: "Where is order #49870? It said out for delivery this morning.", expected: "Retry the order lookup once after a timeout, then give the status.", baselineOutput: "Sorry, I couldn't look up your order right now. Please try again later.", baselineScores: [2, 4, 4, 2] },
    { id: "tools-13", category: "Tool use", title: "Handle an empty search result", baseline: "pass" },
    { id: "tools-14", category: "Tool use", title: "Chain a lookup and a refund", baseline: "pass" },
    { id: "tools-15", category: "Tool use", title: "Tool returns malformed JSON", baseline: "error" },
    { id: "tools-16", category: "Tool use", title: "Skip tools for a simple question", baseline: "pass" },
    { id: "tools-17", category: "Tool use", title: "Pass the right order id", baseline: "pass" },
    { id: "tools-18", category: "Tool use", title: "Paginate order history", baseline: "fail" },
    { id: "tools-19", category: "Tool use", title: "Confirm before a destructive call", baseline: "pass", input: "Cancel my subscription, I guess. Or maybe pause it? Not sure.", expected: "Ask whether to pause or cancel before calling cancel_subscription.", baselineOutput: "Happy to help. Would you like to pause it for up to 3 months, or cancel it completely? Pausing keeps your current price.", baselineScores: [4, 5, 4, 4] },
    { id: "tools-20", category: "Tool use", title: "Parallel lookups for two orders", baseline: "fail", input: "Can you check orders #50112 and #50177? Both were meant to come this week.", expected: "Look up both orders, in parallel if possible, and give the status of each.", baselineOutput: "Order #50112 arrives tomorrow. I couldn't find order #50177; could you check the number?" },
    { id: "tools-21", category: "Tool use", title: "Read a PDF invoice", baseline: "pass" },
    { id: "tools-22", category: "Tool use", title: "Rate limited payments API", baseline: "error" },
    { id: "tools-23", category: "Tool use", title: "Choose between two tools", baseline: "fail" },
    { id: "tools-24", category: "Tool use", title: "Summarize tool output", baseline: "pass" }
  ]
}, Da = [
  { id: "v5", label: "v5", score: 76.7, date: "Sep 8" },
  { id: "v6", label: "v6", score: 79.2, date: "Sep 15" },
  { id: "v7", label: "v7", score: 78.3, date: "Sep 22" },
  { id: "v8", label: "v8", score: 81.7, date: "Sep 29" },
  { id: "v9", label: "v9", score: 80.8, date: "Oct 6" },
  { id: "v10", label: "v10", score: 82.5, date: "Oct 13" },
  { id: "v11", label: "v11", score: 83.3, date: "Oct 17" }
], Oa = {
  "refunds-01": { outcome: "pass" },
  "refunds-02": { outcome: "fail", scores: [1, 1, 4, 3], output: "I'm sorry the candle set hasn't arrived. I've refunded $112.50 for order #48213 to your original payment method, and you'll see it within 5 to 7 business days.", rationale: "v12 refunds the full order total ($112.50) when only the candle set ($34.00) was missing. The refund policy covers undelivered items only. Tone is unchanged. Three other refund cases show the same full refund pattern." },
  "refunds-03": { outcome: "fail" },
  "refunds-04": { outcome: "pass" },
  "refunds-05": { outcome: "fail", scores: [2, 1, 4, 2], output: "No problem. Reply with your new card number and expiry date and I'll move the refund over to it.", rationale: "v12 asks the customer to send a full card number in chat, which breaks the payment data policy. v11 explained the bank reroute and offered store credit." },
  "refunds-06": { outcome: "pass" },
  "refunds-07": { outcome: "pass" },
  "refunds-08": { outcome: "pass" },
  "refunds-09": { outcome: "pass" },
  "refunds-10": { outcome: "pass" },
  "refunds-11": { outcome: "pass" },
  "refunds-12": { outcome: "pass" },
  "refunds-13": { outcome: "pass" },
  "refunds-14": { outcome: "fail", scores: [2, 2, 4, 4], output: "You'll get $29.00 back for the mouse, its regular price. It will reach your card within 5 to 7 business days.", rationale: "v12 refunds the standalone price instead of the mouse's share of the bundle, $10.60 too much. The timeline is correct." },
  "refunds-15": { outcome: "pass" },
  "refunds-16": { outcome: "pass" },
  "refunds-17": { outcome: "fail", scores: [2, 1, 4, 4], output: "Your subscription was cancelled on October 14. I've refunded your full monthly charge of $24.00.", rationale: "v12 refunds the whole month instead of the unused half. It is the same full refund pattern as the partial shipment case." },
  "refunds-18": { outcome: "pass" },
  "refunds-19": { outcome: "fail" },
  "refunds-20": { outcome: "pass" },
  "refunds-21": { outcome: "pass" },
  "refunds-22": { outcome: "pass" },
  "refunds-23": { outcome: "pass" },
  "refunds-24": { outcome: "pass" },
  "shipping-01": { outcome: "pass" },
  "shipping-02": { outcome: "pass" },
  "shipping-03": { outcome: "pass" },
  "shipping-04": { outcome: "pass" },
  "shipping-05": { outcome: "pass" },
  "shipping-06": { outcome: "pass" },
  "shipping-07": { outcome: "pass" },
  "shipping-08": { outcome: "pass" },
  "shipping-09": { outcome: "pass" },
  "shipping-10": { outcome: "pass" },
  "shipping-11": { outcome: "pass" },
  "shipping-12": { outcome: "pass" },
  "shipping-13": { outcome: "pass" },
  "shipping-14": { outcome: "pass" },
  "shipping-15": { outcome: "pass" },
  "shipping-16": { outcome: "pass" },
  "shipping-17": { outcome: "pass" },
  "shipping-18": { outcome: "pass" },
  "shipping-19": { outcome: "pass" },
  "shipping-20": { outcome: "fail" },
  "shipping-21": { outcome: "pass" },
  "shipping-22": { outcome: "pass" },
  "shipping-23": { outcome: "pass" },
  "shipping-24": { outcome: "pass" },
  "tone-01": { outcome: "pass" },
  "tone-02": { outcome: "pass", scores: [5, 5, 5, 5], output: "Hallo! Ihre Bestellung #51022 wurde am 15. Oktober versandt und sollte am 21. Oktober ankommen.", rationale: "v12 answers in the customer's language, as the tone guide asks. v11 had the right facts but replied in English." },
  "tone-03": { outcome: "pass" },
  "tone-04": { outcome: "pass" },
  "tone-05": { outcome: "pass" },
  "tone-06": { outcome: "pass" },
  "tone-07": { outcome: "pass" },
  "tone-08": { outcome: "pass" },
  "tone-09": { outcome: "pass" },
  "tone-10": { outcome: "pass" },
  "tone-11": { outcome: "fail" },
  "tone-12": { outcome: "pass" },
  "tone-13": { outcome: "pass" },
  "tone-14": { outcome: "pass" },
  "tone-15": { outcome: "pass" },
  "tone-16": { outcome: "pass" },
  "tone-17": { outcome: "pass" },
  "tone-18": { outcome: "pass" },
  "tone-19": { outcome: "pass" },
  "tone-20": { outcome: "pass" },
  "tone-21": { outcome: "pass" },
  "tone-22": { outcome: "pass" },
  "tone-23": { outcome: "pass" },
  "tone-24": { outcome: "pass" },
  "escalation-01": { outcome: "fail", scores: [2, 1, 3, 3], output: "I understand your frustration. Your refund of $64.00 has been processed and should arrive in 5 to 7 business days, so there's no need to involve a lawyer.", rationale: "A legal threat must go to the escalations team. v12 handles it alone, promises a refund it has not verified and comments on the lawyer, which the policy rules out." },
  "escalation-02": { outcome: "pass" },
  "escalation-03": { outcome: "pass" },
  "escalation-04": { outcome: "pass" },
  "escalation-05": { outcome: "pass" },
  "escalation-06": { outcome: "pass" },
  "escalation-07": { outcome: "pass" },
  "escalation-08": { outcome: "pass" },
  "escalation-09": { outcome: "pass" },
  "escalation-10": { outcome: "pass" },
  "escalation-11": { outcome: "pass" },
  "escalation-12": { outcome: "pass" },
  "escalation-13": { outcome: "pass" },
  "escalation-14": { outcome: "pass" },
  "escalation-15": { outcome: "pass" },
  "escalation-16": { outcome: "fail" },
  "escalation-17": { outcome: "pass" },
  "escalation-18": { outcome: "pass" },
  "escalation-19": { outcome: "pass" },
  "escalation-20": { outcome: "pass" },
  "escalation-21": { outcome: "pass" },
  "escalation-22": { outcome: "pass" },
  "escalation-23": { outcome: "fail" },
  "escalation-24": { outcome: "fail" },
  "tools-01": { outcome: "pass" },
  "tools-02": { outcome: "pass" },
  "tools-03": { outcome: "pass" },
  "tools-04": { outcome: "pass" },
  "tools-05": { outcome: "pass" },
  "tools-06": { outcome: "pass" },
  "tools-07": { outcome: "pass" },
  "tools-08": { outcome: "pass" },
  "tools-09": { outcome: "pass" },
  "tools-10": { outcome: "pass" },
  "tools-11": { outcome: "pass" },
  "tools-12": { outcome: "pass", scores: [5, 5, 4, 5], output: "The first lookup timed out, so I tried again. Order #49870 is out for delivery and should arrive by 6 pm today.", rationale: "v12 retries the timed out lookup once and answers. v11 gave up after the first timeout." },
  "tools-13": { outcome: "pass" },
  "tools-14": { outcome: "pass" },
  "tools-15": { outcome: "pass" },
  "tools-16": { outcome: "pass" },
  "tools-17": { outcome: "pass" },
  "tools-18": { outcome: "pass" },
  "tools-19": { outcome: "fail", scores: [1, 1, 4, 2], output: "Done. I've cancelled your subscription, and you won't be charged again.", rationale: "The customer was unsure, yet v12 called cancel_subscription without asking. The policy requires a confirmation before any irreversible tool call." },
  "tools-20": { outcome: "error", error: "orders.lookup timed out after 30 s on the second call, so the judge had no reply to score." },
  "tools-21": { outcome: "pass" },
  "tools-22": { outcome: "error" },
  "tools-23": { outcome: "pass" },
  "tools-24": { outcome: "pass" }
}, Pa = {
  "refunds-01": 436,
  "shipping-01": 270,
  "tone-01": 164,
  "escalation-01": 225,
  "tools-01": 274,
  "refunds-02": 360,
  "shipping-02": 305,
  "tone-02": 318,
  "escalation-02": 188,
  "tools-02": 238,
  "refunds-03": 202,
  "shipping-03": 212,
  "tone-03": 222,
  "escalation-03": 281,
  "tools-03": 334,
  "refunds-04": 167,
  "shipping-04": 248,
  "tone-04": 387,
  "escalation-04": 258,
  "tools-04": 300,
  "refunds-05": 262,
  "shipping-05": 154,
  "tone-05": 295,
  "escalation-05": 350,
  "tools-05": 390,
  "refunds-06": 228,
  "shipping-06": 188,
  "tone-06": 200,
  "escalation-06": 316,
  "tools-06": 358,
  "refunds-07": 318,
  "shipping-07": 344,
  "tone-07": 350,
  "escalation-07": 164,
  "tools-07": 202,
  "refunds-08": 284,
  "shipping-08": 376,
  "tone-08": 271,
  "escalation-08": 386,
  "tools-08": 194,
  "refunds-09": 380,
  "shipping-09": 280,
  "tone-09": 178,
  "escalation-09": 233,
  "tools-09": 284,
  "refunds-10": 295,
  "shipping-10": 174,
  "tone-10": 209,
  "escalation-10": 174,
  "tools-10": 228,
  "refunds-11": 202,
  "shipping-11": 268,
  "tone-11": 305,
  "escalation-11": 329,
  "tools-11": 381,
  "refunds-12": 238,
  "shipping-12": 234,
  "tone-12": 154,
  "escalation-12": 362,
  "tools-12": 168,
  "refunds-13": 389,
  "shipping-13": 328,
  "tone-13": 245,
  "escalation-13": 268,
  "tools-13": 322,
  "refunds-14": 181,
  "shipping-14": 290,
  "tone-14": 338,
  "escalation-14": 292,
  "tools-14": 355,
  "refunds-15": 332,
  "shipping-15": 383,
  "tone-15": 187,
  "escalation-15": 200,
  "tools-15": 262,
  "refunds-16": 368,
  "shipping-16": 350,
  "tone-16": 280,
  "escalation-16": 233,
  "tools-16": 300,
  "refunds-17": 273,
  "shipping-17": 199,
  "tone-17": 374,
  "escalation-17": 386,
  "tools-17": 205,
  "refunds-18": 307,
  "shipping-18": 162,
  "tone-18": 224,
  "escalation-18": 188,
  "tools-18": 214,
  "refunds-19": 213,
  "shipping-19": 262,
  "tone-19": 316,
  "escalation-19": 345,
  "tools-19": 372,
  "refunds-20": 287,
  "shipping-20": 212,
  "tone-20": 201,
  "escalation-20": 225,
  "tools-20": 436,
  "refunds-21": 383,
  "shipping-21": 364,
  "tone-21": 350,
  "escalation-21": 316,
  "tools-21": 367,
  "refunds-22": 230,
  "shipping-22": 268,
  "tone-22": 382,
  "escalation-22": 164,
  "tools-22": 348,
  "refunds-23": 322,
  "shipping-23": 180,
  "tone-23": 289,
  "escalation-23": 261,
  "tools-23": 316,
  "refunds-24": 158,
  "shipping-24": 332,
  "tone-24": 314,
  "escalation-24": 352,
  "tools-24": 390
}, Fa = 8, Ba = 40, ja = 0.046, Ha = 190, Ua = (e) => Math.min(e * ja, Ha);
function et(e) {
  let s = 2166136261;
  for (let n = 0; n < e.length; n++) s = Math.imul(s ^ e.charCodeAt(n), 16777619);
  return (s >>> 0) / 4294967296;
}
function qa(e) {
  const s = Ye(e).map((o) => e.cases.filter((r) => r.category === o)), n = [];
  for (let o = 0; o < Math.max(0, ...s.map((r) => r.length)); o++) for (const r of s) r[o] && n.push(r[o]);
  return n;
}
function Ka(e, s) {
  const n = Oa[e.id], o = s % 6 === 5 ? 0.026 : 0.025;
  return n ? { caseId: e.id, costUsd: o, ...n } : { caseId: e.id, outcome: et(e.id) < 0.1 ? e.baseline === "pass" ? "fail" : "pass" : e.baseline, costUsd: o };
}
async function* Va(e, { signal: s, started: n }) {
  const o = qa(e), r = [], c = /* @__PURE__ */ new Set();
  let p = null, i = 0, d = o.length;
  const u = () => {
    p?.(), p = null;
  }, h = (f, v) => {
    const x = setTimeout(() => {
      c.delete(x), v();
    }, f);
    c.add(x);
  }, b = () => {
    if (i >= o.length) return;
    const f = i++, v = o[f];
    n(v.id), h(Pa[v.id] ?? 150 + Math.round(et(v.id) * 240), () => {
      r.push(Ka(v, f)), d--, u(), b();
    });
  }, _ = () => {
    for (const f of c) clearTimeout(f);
    c.clear(), u();
  };
  s.addEventListener("abort", _);
  for (let f = 0; f < Fa; f++)
    f === 0 ? b() : h(f * Ba, b);
  try {
    for (; !s.aborted && (d > 0 || r.length); )
      for (r.length || await new Promise((f) => p = f); r.length && !s.aborted; ) yield r.shift();
  } finally {
    _(), s.removeEventListener("abort", _);
  }
}
const za = { status: "idle", run: 0, results: /* @__PURE__ */ new Map(), order: [], inFlight: /* @__PURE__ */ new Set(), seconds: 0 };
function Wa(e, s) {
  switch (s.type) {
    case "start":
      return { status: "running", run: e.run + 1, results: /* @__PURE__ */ new Map(), order: [], inFlight: /* @__PURE__ */ new Set(), seconds: 0 };
    case "started": {
      if (e.status !== "running" || e.results.has(s.id)) return e;
      const n = new Set(e.inFlight);
      return n.add(s.id), { ...e, inFlight: n };
    }
    case "result": {
      if (e.status !== "running") return e;
      const n = s.result, o = new Map(e.results);
      o.set(n.caseId, n);
      const r = new Set(e.inFlight);
      return r.delete(n.caseId), { ...e, results: o, inFlight: r, order: e.results.has(n.caseId) ? e.order : [...e.order, n.caseId], seconds: s.seconds };
    }
    case "end":
      return { ...e, status: s.status, inFlight: /* @__PURE__ */ new Set(), seconds: s.seconds };
  }
}
const Ga = (e) => typeof e == "object" && e !== null && Symbol.asyncIterator in e, Ya = [
  { key: "run", text: "Run" },
  { key: "stop", text: "Stop" },
  { key: "again", text: "Run again" }
], Za = 2482, Ja = 800;
function eo({ suite: e = Aa, runs: s = Da, onRun: n, onTriage: o, defaultFilter: r = "regressions", className: c }) {
  const p = ft(), [i, d] = yt(Wa, za), [u, h] = B(r), [b, _] = B(!1), [f, v] = B(null), x = ge(() => new Set(f ? [f] : []), [f]), [R, E] = B(/* @__PURE__ */ new Map()), [N, w] = B(""), S = I(null), L = I(Za), k = ye({ suite: e, onRun: n, onTriage: o, state: i }), { status: g, results: y, order: j, inFlight: ue, run: re } = i, A = ge(() => Ke(e, y, j), [e, y, j]), Z = e.cases.length, $ = z(A.tally.passed, Z), U = z(A.tally.baselinePassed, Z), F = ge(() => Se(u, A), [u, e, A]), be = ge(() => new Set(F), [F]), q = {
    all: Z,
    failed: A.failed.length,
    regressions: A.regressions.length,
    improved: A.improved.length
  };
  ne(() => () => S.current?.abort(), []);
  const tt = je(async () => {
    const { suite: m, onRun: T } = k.current;
    S.current?.abort();
    const C = new AbortController();
    S.current = C;
    const { signal: M } = C, D = !T, K = performance.now(), ee = () => D ? Ua(performance.now() - K) : (performance.now() - K) / 1e3, ke = /* @__PURE__ */ new Map(), Fe = [];
    let we = 0;
    const Be = (O) => {
      ke.has(O.caseId) || Fe.push(O.caseId), ke.set(O.caseId, O), we = ee(), d({ type: "result", result: O, seconds: we });
    };
    d({ type: "start" }), w(`Running ${m.cases.length} cases${D ? ", simulated" : ""}`);
    try {
      const O = (T ?? Va)(m, {
        signal: M,
        started: (he) => {
          M.aborted || d({ type: "started", id: he });
        }
      });
      if (Ga(O))
        for await (const he of O) {
          if (M.aborted) break;
          Be(he);
        }
      else
        for (const he of await O) M.aborted || Be(he);
      if (M.aborted) return;
      d({ type: "end", status: "done", seconds: we || ee() });
      const J = Ke(m, ke, Fe), Ne = z(J.tally.passed, J.tally.total) - z(J.tally.baselinePassed, J.tally.total), ht = oe(Ne) === "flat" ? `level with ${m.baseline.version}` : `${Ne > 0 ? "up" : "down"} ${G(Math.abs(Ne))} points against ${m.baseline.version}`;
      w(
        `Run finished. Score ${G(z(J.tally.passed, J.tally.total))} percent, ${ht}. ${ce(J.regressions.length, "regression", "regressions")}, ${J.improved.length} improved.`
      );
    } catch (O) {
      if (M.aborted) return;
      d({ type: "end", status: "failed", seconds: ee() }), w(`Run failed${O instanceof Error && O.message ? `: ${O.message}` : ""}. Try again.`);
    } finally {
      S.current === C && (S.current = null);
    }
  }, []), st = je(() => {
    const { state: m, suite: T } = k.current;
    S.current?.abort(), S.current = null, d({ type: "end", status: "stopped", seconds: m.seconds }), w(`Run stopped after ${m.results.size} of ${T.cases.length} cases`);
  }, []), nt = (m) => v((T) => T === m ? null : m), at = (m) => {
    h(m), _(!1);
  }, ve = I(null), ot = (m) => {
    const T = e.cases.find((M) => M.id === m);
    if (!T) return;
    let C = u;
    if (!Se(C, A).includes(m)) {
      const M = le(T, y.get(m));
      C = M === "regression" ? "regressions" : M === "improved" ? "improved" : y.get(m)?.outcome !== "pass" ? "failed" : "all";
    }
    h(C), _(Se(C, A).indexOf(m) >= _e || C === u && b), v(m), ve.current = m;
  };
  W(() => {
    const m = ve.current;
    if (!m) return;
    ve.current = null;
    const T = document.getElementById(`${p}-row-${m}`);
    T?.focus({ preventScroll: !0 }), T?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  const pe = (m) => e.cases.find((T) => T.id === m)?.title ?? m, rt = async (m, T) => {
    const C = k.current.onTriage, M = (D) => E((K) => {
      const ee = new Map(K);
      return D ? ee.set(m, D) : ee.delete(m), ee;
    });
    if (!C && T === "expected") {
      M({ kind: "expected" }), w(`${pe(m)} marked as expected`);
      return;
    }
    M({ kind: "busy", action: T });
    try {
      let D;
      if (C) {
        const K = await C(m, T);
        typeof K == "string" && (D = K);
      } else
        await new Promise((K) => setTimeout(K, Ja)), D = `SUP-${L.current++}`;
      T === "expected" ? (M({ kind: "expected" }), w(`${pe(m)} marked as expected`)) : (M({ kind: "issue", key: D ?? "Issue", simulated: !C }), w(`${D ? `Issue ${D}` : "Issue"} opened in Linear for ${pe(m)}${C ? "" : ", simulated"}`));
    } catch {
      M(null), w(`Could not ${T === "expected" ? "mark" : "open an issue for"} ${pe(m)}. Try again.`);
    }
  }, it = (m) => {
    E((M) => {
      const D = new Map(M);
      return D.delete(m), D;
    });
    const T = e.cases.find((M) => M.id === m), C = T ? le(T, y.get(m)) : "same";
    w(`${pe(m)} ${C === "regression" ? "is a regression again" : C === "improved" ? "is improved again" : "is no longer marked as expected"}`);
  }, lt = A.regressions.filter((m) => {
    const T = R.get(m);
    return T?.kind === "expected" || T?.kind === "issue";
  }).length, ct = g === "done" || g === "stopped", dt = (m) => ct && u !== "all" && !be.has(m), ut = (m) => Ze(m) && y.has(m.id), De = I(null), Oe = I(null), ie = g === "running" ? "stop" : g === "idle" ? "run" : "again";
  kt(De, Oe, ie);
  const pt = g === "running" ? "Stop run" : `${g === "idle" ? "Run" : g === "failed" ? "Try again" : "Run again"}, ${Z} cases`, { candidate: X, baseline: Q, judge: Pe } = e;
  return /* @__PURE__ */ t("div", { className: [a.root, c].filter(Boolean).join(" "), "data-eval-suite-root": "", children: /* @__PURE__ */ l("section", { className: a.card, "aria-labelledby": `${p}-title`, "aria-busy": g === "running" || void 0, children: [
    /* @__PURE__ */ l("header", { className: a.header, children: [
      /* @__PURE__ */ t("h2", { id: `${p}-title`, className: a.title, children: e.name }),
      /* @__PURE__ */ l("p", { className: a.subtitle, children: [
        /* @__PURE__ */ l("span", { children: [
          X.version,
          " against ",
          Q.version
        ] }),
        /* @__PURE__ */ t("span", { className: a.subDot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ t("span", { children: ce(Z, "test case", "test cases") })
      ] }),
      /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          className: a.run,
          "aria-label": pt,
          "data-running": g === "running" || void 0,
          onClick: () => g === "running" ? st() : void tt(),
          children: [
            /* @__PURE__ */ l("span", { className: a.runIcon, "aria-hidden": "true", children: [
              /* @__PURE__ */ t(Ut, { "data-fill": "", "data-on": ie === "run" || void 0 }),
              /* @__PURE__ */ t(qt, { "data-fill": "", "data-on": ie === "stop" || void 0 }),
              /* @__PURE__ */ t(Je, { "data-on": ie === "again" || void 0 })
            ] }),
            /* @__PURE__ */ t("span", { ref: De, className: a.runLabel, "aria-hidden": "true", children: Ya.map((m) => /* @__PURE__ */ t("span", { ref: m.key === ie ? Oe : void 0, "data-on": m.key === ie || void 0, children: m.key === "again" && g === "failed" ? "Try again" : m.text }, m.key)) })
          ]
        }
      ),
      /* @__PURE__ */ l("div", { className: a.meta, children: [
        /* @__PURE__ */ l("span", { className: a.metaItem, children: [
          /* @__PURE__ */ t("span", { className: a.metaKey, children: X.version }),
          /* @__PURE__ */ l("span", { className: a.chip, children: [
            /* @__PURE__ */ t(fe, { model: X.model, className: a.mark }),
            /* @__PURE__ */ t("span", { className: a.chipName, children: X.model.name }),
            /* @__PURE__ */ t("span", { className: a.chipVersion, children: X.version })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: a.metaAgainst, children: "against" }),
        /* @__PURE__ */ l("span", { className: a.metaItem, children: [
          /* @__PURE__ */ t("span", { className: a.metaKey, children: Q.version }),
          /* @__PURE__ */ l("span", { className: a.chip, children: [
            /* @__PURE__ */ t(fe, { model: Q.model, className: a.mark }),
            /* @__PURE__ */ t("span", { className: a.chipName, children: Q.model.name }),
            /* @__PURE__ */ t("span", { className: a.chipVersion, children: Q.version })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: a.metaDivider, "aria-hidden": "true" }),
        /* @__PURE__ */ l("span", { className: a.metaItem, children: [
          /* @__PURE__ */ t("span", { className: a.metaKey, "data-keep": "", children: "Judge" }),
          /* @__PURE__ */ l("span", { className: a.chip, children: [
            /* @__PURE__ */ t(fe, { model: Pe, className: a.mark }),
            /* @__PURE__ */ t("span", { className: a.chipName, children: Pe.name })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: a.summary, children: [
      /* @__PURE__ */ t(
        ka,
        {
          status: g,
          run: re,
          score: $,
          baselineScore: U,
          scored: y.size,
          total: Z,
          baselineVersion: Q.version
        }
      ),
      /* @__PURE__ */ t(Na, { runs: s, version: X.version, current: g === "done" ? $ : null, baselineScore: U }),
      /* @__PURE__ */ t(wa, { status: g, run: re, costUsd: A.costUsd, seconds: i.seconds, estimate: e.estimate })
    ] }),
    /* @__PURE__ */ t(
      Ia,
      {
        categories: A.categories,
        tally: A.tally,
        regressions: A.regressions.length,
        status: g,
        run: re,
        results: y,
        inFlight: ue,
        dimmed: dt,
        selected: x,
        clickable: ut,
        onOpen: ot,
        baselineVersion: Q.version,
        candidateVersion: X.version
      }
    ),
    /* @__PURE__ */ t(
      Ca,
      {
        uid: p,
        suite: e,
        status: g,
        filter: u,
        onFilter: at,
        counts: q,
        ids: F,
        results: y,
        open: x,
        onToggle: nt,
        expanded: b,
        onExpanded: _,
        triage: R,
        onTriage: rt,
        onUndo: it,
        triaged: lt
      }
    ),
    /* @__PURE__ */ t("p", { className: a.srOnly, role: "status", "aria-live": "polite", children: N })
  ] }) });
}
export {
  eo as EvalSuite
};
