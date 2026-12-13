import "./billing-overview.css";
import "./pui-foundation.css";
import { jsxs as o, jsx as n } from "react/jsx-runtime";
import { g as sn } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useRef as y, useLayoutEffect as T, useContext as se, createContext as ln, useState as k, useEffect as oe, useId as dn } from "react";
import { Badge as Oe } from "./badge.js";
import { Button as R, IconButton as un } from "./button.js";
import { Input as $e } from "./input.js";
import { A as W } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as Be, C as ce, A as mn, D as pn } from "./chunks/icons-Cavk9mJX.js";
import { S as X, T as le } from "./chunks/spring-D7E6BJgv.js";
import { u as _n } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as hn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as vn } from "./segmented-control.js";
import { TextMorph as fn } from "./text-morph.js";
import { f as ze } from "./chunks/money-BgTXC9J_.js";
import { T as gn } from "./chunks/swap-HkFMuNJ0.js";
const bn = () => /* @__PURE__ */ o(Be, { size: 12, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ n("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), yn = () => /* @__PURE__ */ o(Be, { size: 12, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "M12 6v6h4" })
] }), Nn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], xn = (e) => `${Nn[e.getUTCMonth()]} ${e.getUTCDate()}`, ae = (e) => `${xn(e)}, ${e.getUTCFullYear()}`;
function wn(e) {
  return { whole: (i) => ze(i, e, 0), exact: (i) => ze(i / 100, e, 2) };
}
const ke = (e) => e.toLocaleString("en-US"), Pe = (e, i) => i === "monthly" ? e.monthly : e.yearlyPerMonth, $n = (e, i, a) => i === "monthly" ? "Billed monthly" : `${a.whole(e.yearlyPerMonth * 12)} a year`, kn = (e, i, a) => i === "monthly" ? "Billed monthly" : `${a.whole(e.yearlyPerMonth * 12)} billed yearly`, Tn = (e) => Math.max(0, ...e.map((i) => i.monthly > 0 ? Math.round((1 - i.yearlyPerMonth / i.monthly) * 100) : 0));
function He(e, i) {
  const a = e.slice(e.findIndex((c) => c.id === i) + 1).find((c) => !c.unavailable);
  return a ? a.id : i;
}
function Cn(e, i, a, c) {
  const s = (l) => e.findIndex((g) => g.id === l), d = s(i.planId), u = s(a);
  return u > d ? "upgrade" : u < d ? "downgrade" : c !== i.period ? "switch" : "none";
}
function Mn(e, i, a) {
  switch (e) {
    case "none":
      return "Current plan";
    case "upgrade":
      return `Upgrade to ${i.name}`;
    case "downgrade":
      return `Move to ${i.name}`;
    case "switch":
      return `Switch to ${a}`;
  }
}
function Dn(e, { plan: i, period: a, quote: c }, s, d) {
  const u = e === "upgrade" ? `Upgraded to ${i.name}.` : e === "downgrade" ? `Moved to ${i.name}.` : `Switched to ${a} billing.`, l = d.exact(Math.abs(c.cents));
  return c.cents >= 0 ? `${u} ${l} charged to card ending ${s.last4}.` : `${u} ${l} credited to your next invoice.`;
}
const Sn = 0.9;
function An(e) {
  const i = e.unit ?? null, a = i ? ` ${i}` : "", c = e.usedText ?? ke(e.used), s = e.limitText ?? `${ke(e.limit)}${a}`, d = e.limit > 0 ? e.used / e.limit : 1, u = e.remaining ?? `${ke(Math.max(0, Math.round((e.limit - e.used) * 100) / 100))}${a} left`;
  return {
    usedText: c,
    limitText: s,
    unit: i,
    valueText: `${c}${a} of ${s} used`,
    caption: `${Math.round(d * 100)}% used · ${u}`,
    near: d >= Sn
  };
}
const B = (e) => e.replace(/\D/g, ""), In = (e) => B(e).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "), Rn = (e) => {
  const i = B(e).slice(0, 4);
  return i.length > 2 ? `${i.slice(0, 2)}/${i.slice(2)}` : i;
}, zn = (e) => B(e).slice(0, 4);
function Hn(e, i) {
  const a = {};
  B(e.number).length !== 16 && (a.number = "Enter all 16 digits");
  const c = /^(\d{2})\/(\d{2})$/.exec(e.expiry), s = c ? +c[1] : 0, d = c ? 2e3 + +c[2] : 0;
  !c || s < 1 || s > 12 ? a.expiry = "Use MM/YY, like 08/29" : (d < i.getFullYear() || d === i.getFullYear() && s < i.getMonth() + 1) && (a.expiry = "This card has expired");
  const u = B(e.code).length;
  return (u < 3 || u > 4) && (a.code = "Enter 3 or 4 digits"), a;
}
const P = { stiffness: 350, damping: 38 }, L = "cubic-bezier(0.22, 1, 0.36, 1)";
function En(e, i, a, c, s, d = "x") {
  const u = y(null), l = y({ selected: c, reduced: s });
  if (l.current = { selected: c, reduced: s }, !u.current) {
    const _ = new X(0, { ...P, eps: 0.01 }), h = new X(0, { ...P, eps: 0.01 }), m = new le((p) => (_.step(p), h.step(p), g(), !(_.resting && h.resting)));
    u.current = { pos: _, size: h, ticker: m, placed: !1 };
  }
  const g = () => {
    const _ = i.current, h = u.current;
    _ && (d === "x" ? (_.style.width = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateX(${h.pos.x}px)` : "none") : (_.style.height = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateY(${h.pos.x}px)` : "none"));
  }, b = (_) => {
    const { selected: h, reduced: m } = l.current, p = e.current?.querySelectorAll(a)[h], v = u.current;
    if (!p) return;
    const N = d === "x" ? p.offsetLeft : p.offsetTop, C = d === "x" ? p.offsetWidth : p.offsetHeight;
    if (!_ || m || !v.placed) {
      v.pos.snap(N), v.size.snap(C), v.placed = !0, v.ticker.stop(), g();
      return;
    }
    v.pos.target = N, v.size.target = C, v.ticker.kick();
  };
  T(() => {
    b(!0);
  }), T(() => {
    const _ = e.current;
    if (!_) return;
    const h = new ResizeObserver(() => b(!1));
    h.observe(_);
    for (const m of _.querySelectorAll(a)) h.observe(m);
    return () => {
      h.disconnect(), u.current?.ticker.stop();
    };
  }, [e, a]);
}
const qn = "_billing_7bdv9_2", Fn = "_srOnly_7bdv9_33", On = "_panelNote_7bdv9_46", Bn = "_planFacts_7bdv9_47", Pn = "_pickerHead_7bdv9_48", Ln = "_optionCurrent_7bdv9_49", Un = "_optionMeta_7bdv9_50", Yn = "_optionBilled_7bdv9_51", Vn = "_quoteLabel_7bdv9_52", Kn = "_quoteDetail_7bdv9_53", jn = "_cardMeta_7bdv9_54", Gn = "_meterCaption_7bdv9_55", Jn = "_invoiceDetail_7bdv9_56", Wn = "_header_7bdv9_64", Xn = "_top_7bdv9_84", Qn = "_panel_7bdv9_46", Zn = "_panelHead_7bdv9_102", et = "_num_7bdv9_123", nt = "_swap_7bdv9_130", tt = "_swapText_7bdv9_136", rt = "_swapOut_7bdv9_141", it = "_region_7bdv9_149", at = "_regionInner_7bdv9_156", ot = "_regionView_7bdv9_161", ct = "_regionLeaving_7bdv9_165", st = "_planLine_7bdv9_175", lt = "_planName_7bdv9_185", dt = "_planPrice_7bdv9_186", ut = "_per_7bdv9_202", mt = "_planSummary_7bdv9_209", pt = "_notice_7bdv9_228", _t = "_cardNotice_7bdv9_244", ht = "_picker_7bdv9_48", vt = "_options_7bdv9_277", ft = "_optionHighlight_7bdv9_288", gt = "_option_7bdv9_49", bt = "_radio_7bdv9_335", yt = "_optionName_7bdv9_335", Nt = "_optionAmount_7bdv9_335", xt = "_quote_7bdv9_52", wt = "_quoteText_7bdv9_422", $t = "_quoteAmount_7bdv9_432", kt = "_quoteActions_7bdv9_444", Tt = "_formActions_7bdv9_445", Ct = "_cardRow_7bdv9_453", Mt = "_cardFace_7bdv9_461", Dt = "_cardTop_7bdv9_480", St = "_cardHolder_7bdv9_481", At = "_chip_7bdv9_494", It = "_cardBottom_7bdv9_519", Rt = "_cardNumber_7bdv9_530", zt = "_cardExpiry_7bdv9_539", Ht = "_digits_7bdv9_545", Et = "_digit_7bdv9_545", qt = "_digitGhost_7bdv9_559", Ft = "_cardDetails_7bdv9_565", Ot = "_cardTitle_7bdv9_577", Bt = "_cardForm_7bdv9_581", Pt = "_formRow_7bdv9_588", Lt = "_formFoot_7bdv9_595", Ut = "_meters_7bdv9_606", Yt = "_meter_7bdv9_55", Vt = "_meterHead_7bdv9_619", Kt = "_meterValue_7bdv9_628", jt = "_meterUnit_7bdv9_640", Gt = "_meterOf_7bdv9_645", Jt = "_track_7bdv9_656", Wt = "_fill_7bdv9_665", Xt = "_nearBadge_7bdv9_682", Qt = "_payNow_7bdv9_683", Zt = "_recipient_7bdv9_714", er = "_avatar_7bdv9_723", nr = "_invoices_7bdv9_746", tr = "_emptyInvoices_7bdv9_752", rr = "_invoice_7bdv9_56", ir = "_invoiceRow_7bdv9_762", ar = "_invoiceText_7bdv9_774", or = "_invoiceTitle_7bdv9_780", cr = "_invoiceAmount_7bdv9_784", sr = "_invoiceMeta_7bdv9_791", lr = "_invoiceDate_7bdv9_795", dr = "_invoiceStatus_7bdv9_802", ur = "_invoiceActions_7bdv9_807", mr = "_done_7bdv9_816", t = {
  billing: qn,
  srOnly: Fn,
  panelNote: On,
  planFacts: Bn,
  pickerHead: Pn,
  optionCurrent: Ln,
  optionMeta: Un,
  optionBilled: Yn,
  quoteLabel: Vn,
  quoteDetail: Kn,
  cardMeta: jn,
  meterCaption: Gn,
  invoiceDetail: Jn,
  header: Wn,
  top: Xn,
  panel: Qn,
  panelHead: Zn,
  num: et,
  swap: nt,
  swapText: tt,
  swapOut: rt,
  region: it,
  regionInner: at,
  regionView: ot,
  regionLeaving: ct,
  planLine: st,
  planName: lt,
  planPrice: dt,
  per: ut,
  planSummary: mt,
  notice: pt,
  cardNotice: _t,
  picker: ht,
  options: vt,
  optionHighlight: ft,
  option: gt,
  radio: bt,
  optionName: yt,
  optionAmount: Nt,
  quote: xt,
  quoteText: wt,
  quoteAmount: $t,
  quoteActions: kt,
  formActions: Tt,
  cardRow: Ct,
  cardFace: Mt,
  cardTop: Dt,
  cardHolder: St,
  chip: At,
  cardBottom: It,
  cardNumber: Rt,
  cardExpiry: zt,
  digits: Ht,
  digit: Et,
  digitGhost: qt,
  cardDetails: Ft,
  cardTitle: Ot,
  cardForm: Bt,
  formRow: Pt,
  formFoot: Lt,
  meters: Ut,
  meter: Yt,
  meterHead: Vt,
  meterValue: Kt,
  meterUnit: jt,
  meterOf: Gt,
  track: Jt,
  fill: Wt,
  nearBadge: Xt,
  payNow: Qt,
  recipient: Zt,
  avatar: er,
  invoices: nr,
  emptyInvoices: tr,
  invoice: rr,
  invoiceRow: ir,
  invoiceText: ar,
  invoiceTitle: or,
  invoiceAmount: cr,
  invoiceMeta: sr,
  invoiceDate: lr,
  invoiceStatus: dr,
  invoiceActions: ur,
  done: mr
}, Z = ln(!1), Le = (...e) => e.filter(Boolean).join(" ");
function D({ text: e, className: i }) {
  return /* @__PURE__ */ n(
    gn,
    {
      text: e,
      reduced: se(Z),
      className: Le(t.swap, i),
      textClassName: t.swapText,
      enter: (a) => a.animate([{ opacity: 0, transform: "translateY(0.35em)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: L }),
      exit: (a) => a.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-0.3em)" }], { duration: 150, easing: L, fill: "forwards" }).finished,
      ghostClassName: t.swapOut
    }
  );
}
function Ee({ view: e, children: i }) {
  const a = se(Z), c = y(a);
  c.current = a;
  const s = y(null), d = y(null), u = y(null), l = y(null), g = y(i), [b, _] = k({ view: e, n: 0, leaving: null });
  b.view !== e && _({ view: e, n: b.n + 1, leaving: a ? null : { node: g.current, n: b.n + 1 } }), T(() => {
    g.current = i;
  });
  const h = y(null);
  if (!h.current) {
    const p = new X(0, { ...P, eps: 0.01 }), v = new le((N) => (p.step(N), s.current && (s.current.style.height = `${p.x}px`), !p.resting));
    h.current = { spring: p, ticker: v };
  }
  T(() => {
    const p = s.current, v = d.current, N = h.current;
    if (!p || !v) return;
    N.spring.snap(v.offsetHeight), p.style.height = `${N.spring.x}px`;
    const C = new ResizeObserver(() => {
      const z = v.offsetHeight;
      if (!(Math.abs(z - N.spring.target) < 0.5)) {
        if (c.current) {
          N.ticker.stop(), N.spring.snap(z), p.style.height = `${z}px`;
          return;
        }
        N.spring.target = z, N.ticker.kick();
      }
    });
    return C.observe(v), () => {
      C.disconnect(), N.ticker.stop();
    };
  }, []);
  const { n: m } = b;
  return T(() => {
    if (!m || a) return;
    u.current?.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 260, delay: 50, easing: L, fill: "backwards" }
    );
    const p = l.current?.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-4px)" }
      ],
      { duration: 120, easing: L, fill: "forwards" }
    );
    p && (p.onfinish = () => _((v) => v.leaving?.n === m ? { ...v, leaving: null } : v));
  }, [m, a]), /* @__PURE__ */ n("div", { ref: s, className: t.region, children: /* @__PURE__ */ o("div", { ref: d, className: t.regionInner, children: [
    /* @__PURE__ */ n("div", { ref: u, className: t.regionView, children: i }, `in-${m}`),
    b.leaving && /* @__PURE__ */ n("div", { ref: l, className: Le(t.regionView, t.regionLeaving), "aria-hidden": "true", inert: !0, children: b.leaving.node }, `out-${b.leaving.n}`)
  ] }) });
}
function Ue({ show: e, className: i, exitMs: a = 160, children: c }) {
  const [s, d] = k(e), u = y(c);
  return e && (u.current = c), e && !s && d(!0), oe(() => {
    if (e) return;
    const l = setTimeout(() => d(!1), a);
    return () => clearTimeout(l);
  }, [e, a]), s ? /* @__PURE__ */ n("span", { className: i, "data-state": e ? "in" : "out", "aria-hidden": e ? void 0 : !0, inert: !e, children: u.current }) : null;
}
function pr({ percent: e, index: i }) {
  const a = se(Z), c = y(null), [s, d] = k(!1), u = y(null);
  if (!u.current) {
    const l = new X(0, { ...P, eps: 5e-3 }), g = new le((b) => (l.step(b), c.current && (c.current.style.translate = `${l.x - 100}% 0`), !l.resting));
    u.current = { spring: l, ticker: g, timer: 0 };
  }
  return oe(() => {
    const l = c.current?.parentElement;
    if (!l) return;
    const g = new IntersectionObserver(
      (b) => {
        b.some((_) => _.isIntersecting) && (d(!0), g.disconnect());
      },
      { threshold: 0.3 }
    );
    return g.observe(l), () => g.disconnect();
  }, []), T(() => {
    const l = u.current, g = s ? e : 0;
    if (a || !c.current) {
      l.ticker.stop(), l.spring.snap(g), c.current && (c.current.style.translate = `${g - 100}% 0`);
      return;
    }
    const b = l.spring.x === 0 && l.spring.target === 0 && g > 0;
    l.spring.target = g, window.clearTimeout(l.timer), b && i > 0 ? l.timer = window.setTimeout(() => l.ticker.kick(), i * 60) : l.ticker.kick();
  }, [s, e, a, i]), oe(
    () => () => {
      u.current?.ticker.stop(), window.clearTimeout(u.current?.timer);
    },
    []
  ), /* @__PURE__ */ n("span", { ref: c, className: t.fill });
}
function qe({ text: e, offset: i = 0 }) {
  const a = se(Z), c = y([]), s = y(e);
  return T(() => {
    const d = s.current;
    if (s.current = e, d === e || a) return;
    let u = 0;
    [...e].forEach((l, g) => {
      const b = c.current[g];
      if (!b || d[g] === l) return;
      const _ = (i + u++) * 45, h = b.firstElementChild;
      if (d[g] !== void 0) {
        const m = document.createElement("span");
        m.className = t.digitGhost, m.textContent = d[g], b.appendChild(m), m.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "translateY(-0.7em)" }
          ],
          { duration: 160, delay: _, easing: L, fill: "both" }
        ).onfinish = () => m.remove();
      }
      h?.animate(
        [
          { opacity: 0, transform: "translateY(0.7em)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 280, delay: _ + 40, easing: L, fill: "backwards" }
      );
    });
  }, [e, a, i]), /* @__PURE__ */ n("span", { className: t.digits, children: [...e].map((d, u) => /* @__PURE__ */ n(
    "span",
    {
      className: t.digit,
      ref: (l) => {
        c.current[u] = l;
      },
      children: /* @__PURE__ */ n("span", { children: d })
    },
    u
  )) });
}
const _r = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" }
], Fe = { number: "", expiry: "", code: "" }, hr = 2200, Q = { spring: P, blur: 0, spaces: "collapse" }, vr = {
  paid: { tone: "success", label: "Paid", icon: () => /* @__PURE__ */ n(ce, { size: 12 }) },
  failed: { tone: "danger", label: "Failed", icon: () => /* @__PURE__ */ n(bn, {}) },
  due: { tone: "warning", label: "Due", icon: () => /* @__PURE__ */ n(yn, {}) }
};
function Er({
  workspace: e,
  plans: i,
  subscription: a,
  usage: c,
  usagePeriod: s,
  card: d,
  invoices: u,
  recipient: l,
  period: g,
  defaultPeriod: b,
  onPeriodChange: _,
  quote: h,
  onChangePlan: m,
  onSaveCard: p,
  onPayInvoice: v,
  onDownloadInvoice: N,
  currency: C = "USD",
  className: z
}) {
  const $ = dn(), H = hn(), S = wn(C), [E, Ye] = _n(g, b ?? a.period, _), [Ve, U] = k(""), [ee, de] = k("summary"), [Te, Ce] = k(null), [ue, me] = k(() => He(i, a.planId)), [Y, pe] = k("none"), [Ke, je] = k(""), [V, Me] = k(Fe), [_e, he] = k({}), [K, Ge] = k({}), ve = y(null), fe = y(null), ge = y([]), j = y({ number: null, expiry: null, code: null }), be = y(/* @__PURE__ */ new Map()), M = y(null);
  T(() => {
    const r = M.current;
    r && (M.current = null, r()?.focus({ preventScroll: !0 }));
  });
  const ye = y(null);
  T(() => {
    ye.current = new Set(u.map((r) => r.id));
  });
  const ne = y(!0), Ne = y(/* @__PURE__ */ new Set());
  oe(() => {
    ne.current = !0;
    const r = Ne.current;
    return () => {
      ne.current = !1;
      for (const f of r) clearTimeout(f);
      r.clear();
    };
  }, []);
  const Je = (r, f) => {
    const x = window.setTimeout(() => {
      Ne.current.delete(x), f();
    }, r);
    Ne.current.add(x);
  }, A = (r, f) => Ge((x) => {
    const w = { ...x };
    return f ? w[r] = f : delete w[r], w;
  }), xe = y(/* @__PURE__ */ new Set()), te = async (r, f, x, w) => {
    if (!xe.current.has(r)) {
      xe.current.add(r), A(r, "busy");
      try {
        await f(), ne.current && x();
      } catch {
        ne.current && (A(r, null), w?.());
      } finally {
        xe.current.delete(r);
      }
    }
  }, q = i.find((r) => r.id === a.planId) ?? i[0], re = i.find((r) => r.id === ue) ?? q, G = Cn(i, a, re.id, E), F = !h || ee !== "picker" ? null : G === "none" ? { cents: 0, detail: "This is your current plan" } : h(re.id, E), O = K.confirm === "busy", ie = K.save === "busy", De = i.findIndex((r) => r.id === q.id) === i.length - 1, Se = Tn(i), We = () => {
    me(He(i, a.planId)), Ce(null), de("picker"), M.current = () => ge.current.find((r) => r?.getAttribute("aria-checked") === "true");
  }, Ae = () => {
    de("summary"), M.current = () => ve.current;
  }, Xe = () => {
    if (!m || !F || O || G === "none") return;
    const r = { plan: re, period: E, quote: F }, f = G;
    te(
      "confirm",
      () => m(r),
      () => {
        const x = Dn(f, r, d, S);
        Ce(x), U(x), de("summary"), A("confirm", null), M.current = () => ve.current;
      }
    );
  }, Qe = (r) => {
    r.key !== "Escape" || ee !== "picker" || O || (r.preventDefault(), Ae());
  }, Ze = (r) => {
    const f = i.filter((J) => !J.unavailable), x = f.findIndex((J) => J.id === ue), w = sn(r, x, f.length, !0);
    if (w < 0) return;
    r.preventDefault();
    const I = f[w].id;
    me(I), ge.current[i.findIndex((J) => J.id === I)]?.focus();
  }, en = () => {
    Me(Fe), he({}), pe("form"), M.current = () => j.current.number;
  }, Ie = () => {
    pe("none"), M.current = () => fe.current;
  }, we = (r, f) => (x) => {
    Me((w) => ({ ...w, [r]: f(x) })), he((w) => ({ ...w, [r]: void 0 }));
  }, nn = (r) => {
    if (r.preventDefault(), !p || ie) return;
    const f = Hn(V, /* @__PURE__ */ new Date());
    he(f);
    const x = ["number", "expiry", "code"].find((I) => f[I]);
    if (x) {
      j.current[x]?.focus();
      return;
    }
    const w = V;
    te(
      "save",
      () => p(w),
      () => {
        const I = `Card ending ${B(w.number).slice(-4)} saved. Renewals and retries now use it.`;
        je(I), U(I), pe("notice"), A("save", null), M.current = () => fe.current;
      },
      () => U("The card was not saved.")
    );
  }, tn = (r) => {
    r.key !== "Escape" || Y !== "form" || ie || (r.preventDefault(), Ie());
  }, rn = (r) => {
    if (!v) return;
    const f = `pay:${r.id}`, x = d.last4;
    te(
      f,
      () => v(r),
      () => {
        U(`${S.exact(r.cents)} invoice from ${ae(r.date)} paid with card ending ${x}.`), A(f, null), M.current = () => be.current.get(r.id);
      }
    );
  }, an = (r) => {
    if (!N) return;
    const f = `download:${r.id}`;
    K[f] || te(
      f,
      () => N(r),
      () => {
        U(`Invoice from ${ae(r.date)} downloaded.`), A(f, "done"), Je(hr, () => A(f, null));
      }
    );
  }, on = /* @__PURE__ */ o("div", { className: t.planSummary, children: [
    /* @__PURE__ */ o("div", { className: t.planFacts, children: [
      /* @__PURE__ */ o("p", { children: [
        "Renews ",
        ae(a.renews)
      ] }),
      /* @__PURE__ */ n("span", { children: q.limits })
    ] }),
    m && /* @__PURE__ */ n(R, { ref: ve, size: "sm", variant: De ? "secondary" : "primary", onClick: We, children: De ? "Change plan" : "Upgrade" }),
    Te && /* @__PURE__ */ o("p", { className: t.notice, children: [
      /* @__PURE__ */ n(ce, { size: 14 }),
      Te
    ] })
  ] }), Re = F && /* @__PURE__ */ o("div", { className: t.picker, children: [
    /* @__PURE__ */ o("div", { className: t.pickerHead, children: [
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ n("h4", { id: `${$}-picker`, children: "Change plan" }),
        Se > 0 && /* @__PURE__ */ o("p", { children: [
          "Yearly billing saves ",
          Se,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ n(
        vn,
        {
          label: "Billing period",
          options: _r,
          value: E,
          onValueChange: (r) => !O && Ye(r)
        }
      )
    ] }),
    /* @__PURE__ */ n(
      fr,
      {
        labelledBy: `${$}-picker`,
        plans: i,
        current: a.planId,
        pick: ue,
        period: E,
        money: S,
        reduced: H,
        radios: ge,
        onPick: (r) => !O && me(r),
        onKeyDown: Ze
      }
    ),
    /* @__PURE__ */ o("div", { className: t.quote, children: [
      /* @__PURE__ */ o("div", { className: t.quoteText, "aria-live": "polite", children: [
        /* @__PURE__ */ n(D, { className: t.quoteLabel, text: F.cents < 0 ? "Credit to next invoice" : "Due today" }),
        /* @__PURE__ */ n("span", { className: t.quoteAmount, children: /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: S.exact(Math.abs(F.cents)), reduced: H, ...Q }) }) }),
        /* @__PURE__ */ n(D, { className: t.quoteDetail, text: F.detail })
      ] }),
      /* @__PURE__ */ o("div", { className: t.quoteActions, children: [
        /* @__PURE__ */ n(R, { variant: "ghost", size: "sm", disabled: O, onClick: Ae, children: "Cancel" }),
        /* @__PURE__ */ n(R, { variant: "primary", size: "sm", loading: O, disabled: G === "none", onClick: Xe, children: Mn(G, re, E) })
      ] })
    ] })
  ] }), cn = /* @__PURE__ */ o("form", { className: t.cardForm, noValidate: !0, "aria-label": "New card", onSubmit: nn, children: [
    /* @__PURE__ */ n(
      $e,
      {
        ref: (r) => {
          j.current.number = r;
        },
        label: "Card number",
        inputMode: "numeric",
        autoComplete: "cc-number",
        placeholder: "1234 1234 1234 1234",
        value: V.number,
        error: _e.number,
        onChange: (r) => we("number", In)(r.target.value)
      }
    ),
    /* @__PURE__ */ o("div", { className: t.formRow, children: [
      /* @__PURE__ */ n(
        $e,
        {
          ref: (r) => {
            j.current.expiry = r;
          },
          label: "Expiry",
          inputMode: "numeric",
          autoComplete: "cc-exp",
          placeholder: "MM/YY",
          value: V.expiry,
          error: _e.expiry,
          onChange: (r) => we("expiry", Rn)(r.target.value)
        }
      ),
      /* @__PURE__ */ n(
        $e,
        {
          ref: (r) => {
            j.current.code = r;
          },
          label: "Security code",
          inputMode: "numeric",
          autoComplete: "cc-csc",
          placeholder: "123",
          value: V.code,
          error: _e.code,
          onChange: (r) => we("code", zn)(r.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ n("div", { className: t.formFoot, children: /* @__PURE__ */ o("div", { className: t.formActions, children: [
      /* @__PURE__ */ n(R, { variant: "ghost", size: "sm", disabled: ie, onClick: Ie, children: "Cancel" }),
      /* @__PURE__ */ n(R, { variant: "primary", size: "sm", type: "submit", loading: ie, children: "Save card" })
    ] }) })
  ] });
  return /* @__PURE__ */ n(Z.Provider, { value: H, children: /* @__PURE__ */ o("section", { className: [t.billing, z].filter(Boolean).join(" "), "aria-labelledby": `${$}-title`, "data-part": "billing", children: [
    /* @__PURE__ */ o("header", { className: t.header, children: [
      /* @__PURE__ */ n("h2", { id: `${$}-title`, children: "Billing" }),
      /* @__PURE__ */ o("p", { children: [
        e,
        " workspace"
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: t.top, children: [
      /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${$}-plan`, onKeyDown: Qe, children: [
        /* @__PURE__ */ o("div", { className: t.panelHead, children: [
          /* @__PURE__ */ n("h3", { id: `${$}-plan`, children: "Current plan" }),
          /* @__PURE__ */ n(D, { className: t.panelNote, text: kn(q, a.period, S) })
        ] }),
        /* @__PURE__ */ o("div", { className: t.planLine, children: [
          /* @__PURE__ */ n("span", { className: t.planName, children: /* @__PURE__ */ n(fn, { children: q.name }) }),
          /* @__PURE__ */ o("span", { className: t.planPrice, children: [
            /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: S.whole(Pe(q, a.period)), reduced: H, ...Q }) }),
            /* @__PURE__ */ n("span", { className: t.per, children: "/ month" })
          ] })
        ] }),
        /* @__PURE__ */ n(Ee, { view: ee, children: ee === "picker" && Re ? Re : on })
      ] }),
      /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${$}-payment`, onKeyDown: tn, children: [
        /* @__PURE__ */ n("div", { className: t.panelHead, children: /* @__PURE__ */ n("h3", { id: `${$}-payment`, children: "Payment method" }) }),
        /* @__PURE__ */ o("div", { className: t.cardRow, children: [
          /* @__PURE__ */ o("div", { className: t.cardFace, "aria-hidden": "true", children: [
            /* @__PURE__ */ o("span", { className: t.cardTop, children: [
              /* @__PURE__ */ n("span", { className: t.chip }),
              d.label && /* @__PURE__ */ n("span", { children: d.label })
            ] }),
            /* @__PURE__ */ o("span", { className: t.cardBottom, children: [
              /* @__PURE__ */ n("span", { className: t.cardHolder, children: e }),
              /* @__PURE__ */ o("span", { className: t.cardNumber, children: [
                /* @__PURE__ */ n("span", { children: "••••" }),
                /* @__PURE__ */ n(qe, { text: d.last4 })
              ] }),
              /* @__PURE__ */ n("span", { className: t.cardExpiry, children: /* @__PURE__ */ n(qe, { text: d.expiry, offset: d.last4.length }) })
            ] })
          ] }),
          /* @__PURE__ */ o("div", { className: t.cardDetails, children: [
            /* @__PURE__ */ n(D, { className: t.cardTitle, text: `Card ending ${d.last4}` }),
            /* @__PURE__ */ n(D, { className: t.cardMeta, text: `Expires ${d.expiry}` }),
            p && /* @__PURE__ */ n(R, { ref: fe, variant: "secondary", size: "sm", disabled: Y === "form", onClick: en, children: "Update" })
          ] })
        ] }),
        /* @__PURE__ */ n(Ee, { view: Y, children: Y === "form" ? cn : Y === "notice" ? /* @__PURE__ */ o("p", { className: `${t.notice} ${t.cardNotice}`, children: [
          /* @__PURE__ */ n(ce, { size: 14 }),
          Ke
        ] }) : null })
      ] })
    ] }),
    /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${$}-usage`, children: [
      /* @__PURE__ */ o("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${$}-usage`, children: "Usage this period" }),
        s && /* @__PURE__ */ n("span", { className: t.panelNote, children: s })
      ] }),
      /* @__PURE__ */ n("div", { className: t.meters, children: c.map((r, f) => /* @__PURE__ */ n(gr, { meter: r, index: f, labelId: `${$}-${r.id}-label`, reduced: H }, r.id)) })
    ] }),
    /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${$}-invoices`, children: [
      /* @__PURE__ */ o("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${$}-invoices`, children: "Invoices" }),
        l && /* @__PURE__ */ o("span", { className: t.recipient, children: [
          l.avatar && /* @__PURE__ */ n("span", { className: t.avatar, role: "img", "aria-label": l.name, children: /* @__PURE__ */ n("img", { alt: "", src: l.avatar, loading: "lazy", decoding: "async" }) }),
          "Sent to ",
          l.name
        ] })
      ] }),
      u.length === 0 ? /* @__PURE__ */ n("p", { className: t.emptyInvoices, children: "No invoices yet" }) : /* @__PURE__ */ n("ul", { className: t.invoices, children: u.map((r) => /* @__PURE__ */ n(
        br,
        {
          invoice: r,
          fresh: ye.current !== null && !ye.current.has(r.id),
          paying: K[`pay:${r.id}`] === "busy",
          download: K[`download:${r.id}`],
          money: S,
          reduced: H,
          onPay: v && (() => rn(r)),
          onDownload: N && (() => an(r)),
          downloadRef: (f) => {
            f ? be.current.set(r.id, f) : be.current.delete(r.id);
          }
        },
        r.id
      )) })
    ] }),
    /* @__PURE__ */ n("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: Ve })
  ] }) });
}
function fr({
  labelledBy: e,
  plans: i,
  current: a,
  pick: c,
  period: s,
  money: d,
  reduced: u,
  radios: l,
  onPick: g,
  onKeyDown: b
}) {
  const _ = y(null), h = y(null);
  return En(_, h, '[role="radio"]', i.findIndex((m) => m.id === c), u, "y"), /* @__PURE__ */ o("div", { ref: _, className: t.options, role: "radiogroup", "aria-labelledby": e, children: [
    /* @__PURE__ */ n("span", { ref: h, className: t.optionHighlight, "aria-hidden": "true" }),
    i.map((m, p) => {
      const v = m.id === c;
      return /* @__PURE__ */ o(
        "button",
        {
          ref: (N) => {
            l.current[p] = N;
          },
          type: "button",
          role: "radio",
          "aria-checked": v,
          disabled: !!m.unavailable,
          tabIndex: v ? 0 : -1,
          className: t.option,
          onClick: () => g(m.id),
          onKeyDown: b,
          children: [
            /* @__PURE__ */ n("span", { className: t.radio, "aria-hidden": "true" }),
            /* @__PURE__ */ o("span", { className: t.optionName, children: [
              m.name,
              m.id === a && /* @__PURE__ */ n("span", { className: t.optionCurrent, children: "Current" })
            ] }),
            /* @__PURE__ */ n("span", { className: t.optionMeta, children: m.unavailable ?? m.limits }),
            /* @__PURE__ */ o("span", { className: t.optionAmount, children: [
              /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: d.whole(Pe(m, s)), reduced: u, ...Q }) }),
              /* @__PURE__ */ n("span", { className: t.per, children: "/mo" })
            ] }),
            /* @__PURE__ */ n(D, { className: t.optionBilled, text: $n(m, s, d) })
          ]
        },
        m.id
      );
    })
  ] });
}
function gr({ meter: e, index: i, labelId: a, reduced: c }) {
  const s = An(e);
  return /* @__PURE__ */ o("div", { className: t.meter, "data-near": s.near || void 0, children: [
    /* @__PURE__ */ o("div", { className: t.meterHead, children: [
      /* @__PURE__ */ n("span", { id: a, children: e.label }),
      /* @__PURE__ */ n(Ue, { show: s.near, className: t.nearBadge, children: /* @__PURE__ */ n(Oe, { tone: "warning", size: "sm", icon: /* @__PURE__ */ n(mn, { size: 12 }), children: "Near limit" }) })
    ] }),
    /* @__PURE__ */ o("p", { className: t.meterValue, children: [
      /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: s.usedText, reduced: c, ...Q }) }),
      s.unit && /* @__PURE__ */ n("span", { className: t.meterUnit, children: s.unit }),
      /* @__PURE__ */ o("span", { className: t.meterOf, children: [
        "of ",
        /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: s.limitText, reduced: c, ...Q }) })
      ] })
    ] }),
    /* @__PURE__ */ n(
      "div",
      {
        className: t.track,
        role: "meter",
        "aria-labelledby": a,
        "aria-valuemin": 0,
        "aria-valuemax": e.limit,
        "aria-valuenow": e.used,
        "aria-valuetext": s.valueText,
        children: /* @__PURE__ */ n(pr, { percent: Math.min(100, e.used / e.limit * 100), index: i })
      }
    ),
    /* @__PURE__ */ n(D, { className: t.meterCaption, text: s.caption })
  ] });
}
function br({
  invoice: e,
  fresh: i,
  paying: a,
  download: c,
  money: s,
  reduced: d,
  onPay: u,
  onDownload: l,
  downloadRef: g
}) {
  const b = y(null);
  T(() => {
    const p = b.current;
    if (!p || !i || d) return;
    const v = new X(0, { ...P, eps: 0.05 });
    v.target = p.offsetHeight, p.style.height = "0px", p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const N = new le((C) => (v.step(C), p.style.height = v.resting ? "" : `${v.x}px`, !v.resting));
    return N.kick(), () => {
      N.stop(), p.style.height = "";
    };
  }, []);
  const _ = ae(e.date), h = vr[e.status], m = c === "done";
  return /* @__PURE__ */ n("li", { ref: b, className: t.invoice, children: /* @__PURE__ */ o("div", { className: t.invoiceRow, children: [
    /* @__PURE__ */ o("span", { className: t.invoiceText, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceTitle, children: e.title }),
      /* @__PURE__ */ n(D, { className: t.invoiceDetail, text: e.detail })
    ] }),
    /* @__PURE__ */ n("span", { className: t.invoiceAmount, children: s.exact(e.cents) }),
    /* @__PURE__ */ o("span", { className: t.invoiceMeta, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceDate, children: _ }),
      /* @__PURE__ */ n("span", { className: t.invoiceStatus, children: /* @__PURE__ */ n(Oe, { tone: h.tone, size: "sm", icon: h.icon(), children: h.label }) })
    ] }),
    /* @__PURE__ */ o("span", { className: t.invoiceActions, children: [
      u && /* @__PURE__ */ n(Ue, { show: e.status === "failed", className: t.payNow, children: /* @__PURE__ */ n(R, { variant: "secondary", size: "sm", loading: a, "aria-label": `Pay ${s.exact(e.cents)} for ${e.title}`, onClick: u, children: "Pay now" }) }),
      l && /* @__PURE__ */ n(
        un,
        {
          ref: g,
          variant: "ghost",
          size: "sm",
          loading: c === "busy",
          "aria-label": m ? `Invoice from ${_} downloaded` : `Download invoice from ${_}`,
          onClick: l,
          children: m ? /* @__PURE__ */ n(ce, { size: 16, className: t.done }) : /* @__PURE__ */ n(pn, { size: 16, strokeWidth: 1.75 })
        }
      )
    ] })
  ] }) });
}
export {
  Er as BillingOverview
};
