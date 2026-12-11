import "./billing-overview.css";
import { jsxs as a, jsx as n } from "react/jsx-runtime";
import { useRef as v, useLayoutEffect as T, useContext as se, createContext as ln, useState as k, useEffect as ae, useId as dn } from "react";
import { Badge as Be } from "./badge.js";
import { Button as R, IconButton as pn } from "./button.js";
import { Input as $e } from "./input.js";
import { A as W } from "./chunks/animated-counter-DY0HqEAo.js";
import { S as Pe, C as ce, A as un, D as mn } from "./chunks/icons-Cavk9mJX.js";
import { S as X, T as le } from "./chunks/spring-D7E6BJgv.js";
import { u as _n } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as hn } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as fn } from "./segmented-control.js";
import { TextMorph as gn } from "./text-morph.js";
import { f as ze } from "./chunks/money-BgTXC9J_.js";
import { T as bn } from "./chunks/swap-BqmEHyVP.js";
const yn = () => /* @__PURE__ */ a(Pe, { size: 12, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ n("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), vn = () => /* @__PURE__ */ a(Pe, { size: 12, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "M12 6v6h4" })
] }), Nn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], wn = (e) => `${Nn[e.getUTCMonth()]} ${e.getUTCDate()}`, oe = (e) => `${wn(e)}, ${e.getUTCFullYear()}`;
function xn(e) {
  return { whole: (i) => ze(i, e, 0), exact: (i) => ze(i / 100, e, 2) };
}
const ke = (e) => e.toLocaleString("en-US"), Le = (e, i) => i === "monthly" ? e.monthly : e.yearlyPerMonth, $n = (e, i, o) => i === "monthly" ? "Billed monthly" : `${o.whole(e.yearlyPerMonth * 12)} a year`, kn = (e, i, o) => i === "monthly" ? "Billed monthly" : `${o.whole(e.yearlyPerMonth * 12)} billed yearly`, Tn = (e) => Math.max(0, ...e.map((i) => i.monthly > 0 ? Math.round((1 - i.yearlyPerMonth / i.monthly) * 100) : 0));
function Ee(e, i) {
  const o = e.slice(e.findIndex((c) => c.id === i) + 1).find((c) => !c.unavailable);
  return o ? o.id : i;
}
function Cn(e, i, o, c) {
  const s = (l) => e.findIndex((b) => b.id === l), d = s(i.planId), p = s(o);
  return p > d ? "upgrade" : p < d ? "downgrade" : c !== i.period ? "switch" : "none";
}
function Mn(e, i, o) {
  switch (e) {
    case "none":
      return "Current plan";
    case "upgrade":
      return `Upgrade to ${i.name}`;
    case "downgrade":
      return `Move to ${i.name}`;
    case "switch":
      return `Switch to ${o}`;
  }
}
function An(e, { plan: i, period: o, quote: c }, s, d) {
  const p = e === "upgrade" ? `Upgraded to ${i.name}.` : e === "downgrade" ? `Moved to ${i.name}.` : `Switched to ${o} billing.`, l = d.exact(Math.abs(c.cents));
  return c.cents >= 0 ? `${p} ${l} charged to card ending ${s.last4}.` : `${p} ${l} credited to your next invoice.`;
}
const Dn = 0.9;
function Sn(e) {
  const i = e.unit ?? null, o = i ? ` ${i}` : "", c = e.usedText ?? ke(e.used), s = e.limitText ?? `${ke(e.limit)}${o}`, d = e.limit > 0 ? e.used / e.limit : 1, p = e.remaining ?? `${ke(Math.max(0, Math.round((e.limit - e.used) * 100) / 100))}${o} left`;
  return {
    usedText: c,
    limitText: s,
    unit: i,
    valueText: `${c}${o} of ${s} used`,
    caption: `${Math.round(d * 100)}% used · ${p}`,
    near: d >= Dn
  };
}
const B = (e) => e.replace(/\D/g, ""), In = (e) => B(e).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "), Rn = (e) => {
  const i = B(e).slice(0, 4);
  return i.length > 2 ? `${i.slice(0, 2)}/${i.slice(2)}` : i;
}, Hn = (e) => B(e).slice(0, 4);
function zn(e, i) {
  const o = {};
  B(e.number).length !== 16 && (o.number = "Enter all 16 digits");
  const c = /^(\d{2})\/(\d{2})$/.exec(e.expiry), s = c ? +c[1] : 0, d = c ? 2e3 + +c[2] : 0;
  !c || s < 1 || s > 12 ? o.expiry = "Use MM/YY, like 08/29" : (d < i.getFullYear() || d === i.getFullYear() && s < i.getMonth() + 1) && (o.expiry = "This card has expired");
  const p = B(e.code).length;
  return (p < 3 || p > 4) && (o.code = "Enter 3 or 4 digits"), o;
}
const P = { stiffness: 350, damping: 38 }, L = "cubic-bezier(0.22, 1, 0.36, 1)";
function En(e, i, o, c, s, d = "x") {
  const p = v(null), l = v({ selected: c, reduced: s });
  if (l.current = { selected: c, reduced: s }, !p.current) {
    const _ = new X(0, { ...P, eps: 0.01 }), h = new X(0, { ...P, eps: 0.01 }), u = new le((m) => (_.step(m), h.step(m), b(), !(_.resting && h.resting)));
    p.current = { pos: _, size: h, ticker: u, placed: !1 };
  }
  const b = () => {
    const _ = i.current, h = p.current;
    _ && (d === "x" ? (_.style.width = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateX(${h.pos.x}px)` : "none") : (_.style.height = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateY(${h.pos.x}px)` : "none"));
  }, y = (_) => {
    const { selected: h, reduced: u } = l.current, m = e.current?.querySelectorAll(o)[h], f = p.current;
    if (!m) return;
    const N = d === "x" ? m.offsetLeft : m.offsetTop, C = d === "x" ? m.offsetWidth : m.offsetHeight;
    if (!_ || u || !f.placed) {
      f.pos.snap(N), f.size.snap(C), f.placed = !0, f.ticker.stop(), b();
      return;
    }
    f.pos.target = N, f.size.target = C, f.ticker.kick();
  };
  T(() => {
    y(!0);
  }), T(() => {
    const _ = e.current;
    if (!_) return;
    const h = new ResizeObserver(() => y(!1));
    h.observe(_);
    for (const u of _.querySelectorAll(o)) h.observe(u);
    return () => {
      h.disconnect(), p.current?.ticker.stop();
    };
  }, [e, o]);
}
const qn = "_billing_18bpr_2", Fn = "_srOnly_18bpr_57", On = "_header_18bpr_71", Bn = "_top_18bpr_92", Pn = "_panel_18bpr_97", Ln = "_panelHead_18bpr_109", Un = "_panelNote_18bpr_125", Yn = "_num_18bpr_132", Vn = "_swap_18bpr_139", Kn = "_swapText_18bpr_145", jn = "_swapOut_18bpr_150", Gn = "_region_18bpr_158", Jn = "_regionInner_18bpr_165", Wn = "_regionView_18bpr_170", Xn = "_regionLeaving_18bpr_174", Qn = "_planLine_18bpr_184", Zn = "_planName_18bpr_193", et = "_planPrice_18bpr_194", nt = "_per_18bpr_208", tt = "_planSummary_18bpr_216", rt = "_planFacts_18bpr_225", it = "_notice_18bpr_240", ot = "_cardNotice_18bpr_257", at = "_picker_18bpr_263", ct = "_pickerHead_18bpr_270", st = "_options_18bpr_292", lt = "_optionHighlight_18bpr_303", dt = "_option_18bpr_292", pt = "_radio_18bpr_350", ut = "_optionName_18bpr_350", mt = "_optionAmount_18bpr_350", _t = "_optionBilled_18bpr_350", ht = "_optionCurrent_18bpr_404", ft = "_optionMeta_18bpr_410", gt = "_quote_18bpr_439", bt = "_quoteText_18bpr_447", yt = "_quoteLabel_18bpr_453", vt = "_quoteAmount_18bpr_458", Nt = "_quoteDetail_18bpr_470", wt = "_quoteActions_18bpr_475", xt = "_formActions_18bpr_476", $t = "_cardRow_18bpr_484", kt = "_cardFace_18bpr_491", Tt = "_cardTop_18bpr_506", Ct = "_chip_18bpr_515", Mt = "_cardBottom_18bpr_540", At = "_cardHolder_18bpr_547", Dt = "_cardNumber_18bpr_554", St = "_cardExpiry_18bpr_562", It = "_digits_18bpr_567", Rt = "_digit_18bpr_567", Ht = "_digitGhost_18bpr_581", zt = "_cardDetails_18bpr_587", Et = "_cardTitle_18bpr_599", qt = "_cardMeta_18bpr_603", Ft = "_cardForm_18bpr_608", Ot = "_formRow_18bpr_615", Bt = "_formFoot_18bpr_622", Pt = "_meters_18bpr_633", Lt = "_meter_18bpr_633", Ut = "_meterHead_18bpr_646", Yt = "_meterValue_18bpr_655", Vt = "_meterUnit_18bpr_666", Kt = "_meterOf_18bpr_671", jt = "_track_18bpr_681", Gt = "_fill_18bpr_690", Jt = "_meterCaption_18bpr_710", Wt = "_nearBadge_18bpr_715", Xt = "_payNow_18bpr_716", Qt = "_recipient_18bpr_748", Zt = "_avatar_18bpr_756", er = "_invoices_18bpr_777", nr = "_emptyInvoices_18bpr_783", tr = "_invoice_18bpr_777", rr = "_invoiceRow_18bpr_799", ir = "_invoiceText_18bpr_811", or = "_invoiceTitle_18bpr_817", ar = "_invoiceDetail_18bpr_821", cr = "_invoiceAmount_18bpr_826", sr = "_invoiceMeta_18bpr_833", lr = "_invoiceDate_18bpr_837", dr = "_invoiceStatus_18bpr_844", pr = "_invoiceActions_18bpr_849", ur = "_done_18bpr_858", t = {
  billing: qn,
  srOnly: Fn,
  header: On,
  top: Bn,
  panel: Pn,
  panelHead: Ln,
  panelNote: Un,
  num: Yn,
  swap: Vn,
  swapText: Kn,
  swapOut: jn,
  region: Gn,
  regionInner: Jn,
  regionView: Wn,
  regionLeaving: Xn,
  planLine: Qn,
  planName: Zn,
  planPrice: et,
  per: nt,
  planSummary: tt,
  planFacts: rt,
  notice: it,
  cardNotice: ot,
  picker: at,
  pickerHead: ct,
  options: st,
  optionHighlight: lt,
  option: dt,
  radio: pt,
  optionName: ut,
  optionAmount: mt,
  optionBilled: _t,
  optionCurrent: ht,
  optionMeta: ft,
  quote: gt,
  quoteText: bt,
  quoteLabel: yt,
  quoteAmount: vt,
  quoteDetail: Nt,
  quoteActions: wt,
  formActions: xt,
  cardRow: $t,
  cardFace: kt,
  cardTop: Tt,
  chip: Ct,
  cardBottom: Mt,
  cardHolder: At,
  cardNumber: Dt,
  cardExpiry: St,
  digits: It,
  digit: Rt,
  digitGhost: Ht,
  cardDetails: zt,
  cardTitle: Et,
  cardMeta: qt,
  cardForm: Ft,
  formRow: Ot,
  formFoot: Bt,
  meters: Pt,
  meter: Lt,
  meterHead: Ut,
  meterValue: Yt,
  meterUnit: Vt,
  meterOf: Kt,
  track: jt,
  fill: Gt,
  meterCaption: Jt,
  nearBadge: Wt,
  payNow: Xt,
  recipient: Qt,
  avatar: Zt,
  invoices: er,
  emptyInvoices: nr,
  invoice: tr,
  invoiceRow: rr,
  invoiceText: ir,
  invoiceTitle: or,
  invoiceDetail: ar,
  invoiceAmount: cr,
  invoiceMeta: sr,
  invoiceDate: lr,
  invoiceStatus: dr,
  invoiceActions: pr,
  done: ur
}, Z = ln(!1), Ue = (...e) => e.filter(Boolean).join(" ");
function A({ text: e, className: i }) {
  return /* @__PURE__ */ n(
    bn,
    {
      text: e,
      reduced: se(Z),
      className: Ue(t.swap, i),
      textClassName: t.swapText,
      enter: (o) => o.animate([{ opacity: 0, transform: "translateY(0.35em)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: L }),
      exit: (o) => o.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-0.3em)" }], { duration: 150, easing: L, fill: "forwards" }).finished,
      ghostClassName: t.swapOut
    }
  );
}
function qe({ view: e, children: i }) {
  const o = se(Z), c = v(o);
  c.current = o;
  const s = v(null), d = v(null), p = v(null), l = v(null), b = v(i), [y, _] = k({ view: e, n: 0, leaving: null });
  y.view !== e && _({ view: e, n: y.n + 1, leaving: o ? null : { node: b.current, n: y.n + 1 } }), T(() => {
    b.current = i;
  });
  const h = v(null);
  if (!h.current) {
    const m = new X(0, { ...P, eps: 0.01 }), f = new le((N) => (m.step(N), s.current && (s.current.style.height = `${m.x}px`), !m.resting));
    h.current = { spring: m, ticker: f };
  }
  T(() => {
    const m = s.current, f = d.current, N = h.current;
    if (!m || !f) return;
    N.spring.snap(f.offsetHeight), m.style.height = `${N.spring.x}px`;
    const C = new ResizeObserver(() => {
      const H = f.offsetHeight;
      if (!(Math.abs(H - N.spring.target) < 0.5)) {
        if (c.current) {
          N.ticker.stop(), N.spring.snap(H), m.style.height = `${H}px`;
          return;
        }
        N.spring.target = H, N.ticker.kick();
      }
    });
    return C.observe(f), () => {
      C.disconnect(), N.ticker.stop();
    };
  }, []);
  const { n: u } = y;
  return T(() => {
    if (!u || o) return;
    p.current?.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 260, delay: 50, easing: L, fill: "backwards" }
    );
    const m = l.current?.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-4px)" }
      ],
      { duration: 120, easing: L, fill: "forwards" }
    );
    m && (m.onfinish = () => _((f) => f.leaving?.n === u ? { ...f, leaving: null } : f));
  }, [u, o]), /* @__PURE__ */ n("div", { ref: s, className: t.region, children: /* @__PURE__ */ a("div", { ref: d, className: t.regionInner, children: [
    /* @__PURE__ */ n("div", { ref: p, className: t.regionView, children: i }, `in-${u}`),
    y.leaving && /* @__PURE__ */ n("div", { ref: l, className: Ue(t.regionView, t.regionLeaving), "aria-hidden": "true", inert: !0, children: y.leaving.node }, `out-${y.leaving.n}`)
  ] }) });
}
function Ye({ show: e, className: i, exitMs: o = 160, children: c }) {
  const [s, d] = k(e), p = v(c);
  return e && (p.current = c), e && !s && d(!0), ae(() => {
    if (e) return;
    const l = setTimeout(() => d(!1), o);
    return () => clearTimeout(l);
  }, [e, o]), s ? /* @__PURE__ */ n("span", { className: i, "data-state": e ? "in" : "out", "aria-hidden": e ? void 0 : !0, inert: !e, children: p.current }) : null;
}
function mr({ percent: e, index: i }) {
  const o = se(Z), c = v(null), [s, d] = k(!1), p = v(null);
  if (!p.current) {
    const l = new X(0, { ...P, eps: 5e-3 }), b = new le((y) => (l.step(y), c.current && (c.current.style.width = `${l.x}%`), !l.resting));
    p.current = { spring: l, ticker: b, timer: 0 };
  }
  return ae(() => {
    const l = c.current?.parentElement;
    if (!l) return;
    const b = new IntersectionObserver(
      (y) => {
        y.some((_) => _.isIntersecting) && (d(!0), b.disconnect());
      },
      { threshold: 0.3 }
    );
    return b.observe(l), () => b.disconnect();
  }, []), T(() => {
    const l = p.current, b = s ? e : 0;
    if (o || !c.current) {
      l.ticker.stop(), l.spring.snap(b), c.current && (c.current.style.width = `${b}%`);
      return;
    }
    const y = l.spring.x === 0 && l.spring.target === 0 && b > 0;
    l.spring.target = b, window.clearTimeout(l.timer), y && i > 0 ? l.timer = window.setTimeout(() => l.ticker.kick(), i * 60) : l.ticker.kick();
  }, [s, e, o, i]), ae(
    () => () => {
      p.current?.ticker.stop(), window.clearTimeout(p.current?.timer);
    },
    []
  ), /* @__PURE__ */ n("span", { ref: c, className: t.fill });
}
function Fe({ text: e, offset: i = 0 }) {
  const o = se(Z), c = v([]), s = v(e);
  return T(() => {
    const d = s.current;
    if (s.current = e, d === e || o) return;
    let p = 0;
    [...e].forEach((l, b) => {
      const y = c.current[b];
      if (!y || d[b] === l) return;
      const _ = (i + p++) * 45, h = y.firstElementChild;
      if (d[b] !== void 0) {
        const u = document.createElement("span");
        u.className = t.digitGhost, u.textContent = d[b], y.appendChild(u), u.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "translateY(-0.7em)" }
          ],
          { duration: 160, delay: _, easing: L, fill: "both" }
        ).onfinish = () => u.remove();
      }
      h?.animate(
        [
          { opacity: 0, transform: "translateY(0.7em)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 280, delay: _ + 40, easing: L, fill: "backwards" }
      );
    });
  }, [e, o, i]), /* @__PURE__ */ n("span", { className: t.digits, children: [...e].map((d, p) => /* @__PURE__ */ n(
    "span",
    {
      className: t.digit,
      ref: (l) => {
        c.current[p] = l;
      },
      children: /* @__PURE__ */ n("span", { children: d })
    },
    p
  )) });
}
const _r = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" }
], Oe = { number: "", expiry: "", code: "" }, hr = 2200, Q = { spring: P, blur: 0, spaces: "collapse" }, fr = {
  paid: { tone: "success", label: "Paid", icon: () => /* @__PURE__ */ n(ce, { size: 12 }) },
  failed: { tone: "danger", label: "Failed", icon: () => /* @__PURE__ */ n(yn, {}) },
  due: { tone: "warning", label: "Due", icon: () => /* @__PURE__ */ n(vn, {}) }
};
function Hr({
  workspace: e,
  plans: i,
  subscription: o,
  usage: c,
  usagePeriod: s,
  card: d,
  invoices: p,
  recipient: l,
  period: b,
  defaultPeriod: y,
  onPeriodChange: _,
  quote: h,
  onChangePlan: u,
  onSaveCard: m,
  onPayInvoice: f,
  onDownloadInvoice: N,
  currency: C = "USD",
  className: H
}) {
  const $ = dn(), z = hn(), D = xn(C), [E, Ve] = _n(b, y ?? o.period, _), [Ke, U] = k(""), [ee, de] = k("summary"), [Te, Ce] = k(null), [pe, ue] = k(() => Ee(i, o.planId)), [Y, me] = k("none"), [je, Ge] = k(""), [V, Me] = k(Oe), [_e, he] = k({}), [K, Je] = k({}), fe = v(null), ge = v(null), be = v([]), j = v({ number: null, expiry: null, code: null }), ye = v(/* @__PURE__ */ new Map()), M = v(null);
  T(() => {
    const r = M.current;
    r && (M.current = null, r()?.focus({ preventScroll: !0 }));
  });
  const ve = v(null);
  T(() => {
    ve.current = new Set(p.map((r) => r.id));
  });
  const ne = v(!0), Ne = v(/* @__PURE__ */ new Set());
  ae(() => {
    ne.current = !0;
    const r = Ne.current;
    return () => {
      ne.current = !1;
      for (const g of r) clearTimeout(g);
      r.clear();
    };
  }, []);
  const We = (r, g) => {
    const w = window.setTimeout(() => {
      Ne.current.delete(w), g();
    }, r);
    Ne.current.add(w);
  }, S = (r, g) => Je((w) => {
    const x = { ...w };
    return g ? x[r] = g : delete x[r], x;
  }), we = v(/* @__PURE__ */ new Set()), te = async (r, g, w, x) => {
    if (!we.current.has(r)) {
      we.current.add(r), S(r, "busy");
      try {
        await g(), ne.current && w();
      } catch {
        ne.current && (S(r, null), x?.());
      } finally {
        we.current.delete(r);
      }
    }
  }, q = i.find((r) => r.id === o.planId) ?? i[0], re = i.find((r) => r.id === pe) ?? q, G = Cn(i, o, re.id, E), F = !h || ee !== "picker" ? null : G === "none" ? { cents: 0, detail: "This is your current plan" } : h(re.id, E), O = K.confirm === "busy", ie = K.save === "busy", Ae = i.findIndex((r) => r.id === q.id) === i.length - 1, De = Tn(i), Xe = () => {
    ue(Ee(i, o.planId)), Ce(null), de("picker"), M.current = () => be.current.find((r) => r?.getAttribute("aria-checked") === "true");
  }, Se = () => {
    de("summary"), M.current = () => fe.current;
  }, Qe = () => {
    if (!u || !F || O || G === "none") return;
    const r = { plan: re, period: E, quote: F }, g = G;
    te(
      "confirm",
      () => u(r),
      () => {
        const w = An(g, r, d, D);
        Ce(w), U(w), de("summary"), S("confirm", null), M.current = () => fe.current;
      }
    );
  }, Ze = (r) => {
    r.key !== "Escape" || ee !== "picker" || O || (r.preventDefault(), Se());
  }, en = (r) => {
    const g = i.filter((J) => !J.unavailable), w = g.findIndex((J) => J.id === pe), x = g.length, I = r.key === "ArrowDown" || r.key === "ArrowRight" ? (w + 1) % x : r.key === "ArrowUp" || r.key === "ArrowLeft" ? (w - 1 + x) % x : r.key === "Home" ? 0 : r.key === "End" ? x - 1 : -1;
    if (I < 0) return;
    r.preventDefault();
    const He = g[I].id;
    ue(He), be.current[i.findIndex((J) => J.id === He)]?.focus();
  }, nn = () => {
    Me(Oe), he({}), me("form"), M.current = () => j.current.number;
  }, Ie = () => {
    me("none"), M.current = () => ge.current;
  }, xe = (r, g) => (w) => {
    Me((x) => ({ ...x, [r]: g(w) })), he((x) => ({ ...x, [r]: void 0 }));
  }, tn = (r) => {
    if (r.preventDefault(), !m || ie) return;
    const g = zn(V, /* @__PURE__ */ new Date());
    he(g);
    const w = ["number", "expiry", "code"].find((I) => g[I]);
    if (w) {
      j.current[w]?.focus();
      return;
    }
    const x = V;
    te(
      "save",
      () => m(x),
      () => {
        const I = `Card ending ${B(x.number).slice(-4)} saved. Renewals and retries now use it.`;
        Ge(I), U(I), me("notice"), S("save", null), M.current = () => ge.current;
      },
      () => U("The card was not saved.")
    );
  }, rn = (r) => {
    r.key !== "Escape" || Y !== "form" || ie || (r.preventDefault(), Ie());
  }, on = (r) => {
    if (!f) return;
    const g = `pay:${r.id}`, w = d.last4;
    te(
      g,
      () => f(r),
      () => {
        U(`${D.exact(r.cents)} invoice from ${oe(r.date)} paid with card ending ${w}.`), S(g, null), M.current = () => ye.current.get(r.id);
      }
    );
  }, an = (r) => {
    if (!N) return;
    const g = `download:${r.id}`;
    K[g] || te(
      g,
      () => N(r),
      () => {
        U(`Invoice from ${oe(r.date)} downloaded.`), S(g, "done"), We(hr, () => S(g, null));
      }
    );
  }, cn = /* @__PURE__ */ a("div", { className: t.planSummary, children: [
    /* @__PURE__ */ a("div", { className: t.planFacts, children: [
      /* @__PURE__ */ a("p", { children: [
        "Renews ",
        oe(o.renews)
      ] }),
      /* @__PURE__ */ n("span", { children: q.limits })
    ] }),
    u && /* @__PURE__ */ n(R, { ref: fe, size: "sm", variant: Ae ? "secondary" : "primary", onClick: Xe, children: Ae ? "Change plan" : "Upgrade" }),
    Te && /* @__PURE__ */ a("p", { className: t.notice, children: [
      /* @__PURE__ */ n(ce, { size: 14 }),
      Te
    ] })
  ] }), Re = F && /* @__PURE__ */ a("div", { className: t.picker, children: [
    /* @__PURE__ */ a("div", { className: t.pickerHead, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ n("h4", { id: `${$}-picker`, children: "Change plan" }),
        De > 0 && /* @__PURE__ */ a("p", { children: [
          "Yearly billing saves ",
          De,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ n(
        fn,
        {
          label: "Billing period",
          options: _r,
          value: E,
          onValueChange: (r) => !O && Ve(r)
        }
      )
    ] }),
    /* @__PURE__ */ n(
      gr,
      {
        labelledBy: `${$}-picker`,
        plans: i,
        current: o.planId,
        pick: pe,
        period: E,
        money: D,
        reduced: z,
        radios: be,
        onPick: (r) => !O && ue(r),
        onKeyDown: en
      }
    ),
    /* @__PURE__ */ a("div", { className: t.quote, children: [
      /* @__PURE__ */ a("div", { className: t.quoteText, "aria-live": "polite", children: [
        /* @__PURE__ */ n(A, { className: t.quoteLabel, text: F.cents < 0 ? "Credit to next invoice" : "Due today" }),
        /* @__PURE__ */ n("span", { className: t.quoteAmount, children: /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: D.exact(Math.abs(F.cents)), reduced: z, ...Q }) }) }),
        /* @__PURE__ */ n(A, { className: t.quoteDetail, text: F.detail })
      ] }),
      /* @__PURE__ */ a("div", { className: t.quoteActions, children: [
        /* @__PURE__ */ n(R, { variant: "ghost", size: "sm", disabled: O, onClick: Se, children: "Cancel" }),
        /* @__PURE__ */ n(R, { variant: "primary", size: "sm", loading: O, disabled: G === "none", onClick: Qe, children: Mn(G, re, E) })
      ] })
    ] })
  ] }), sn = /* @__PURE__ */ a("form", { className: t.cardForm, noValidate: !0, "aria-label": "New card", onSubmit: tn, children: [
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
        onChange: (r) => xe("number", In)(r.target.value)
      }
    ),
    /* @__PURE__ */ a("div", { className: t.formRow, children: [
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
          onChange: (r) => xe("expiry", Rn)(r.target.value)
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
          onChange: (r) => xe("code", Hn)(r.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ n("div", { className: t.formFoot, children: /* @__PURE__ */ a("div", { className: t.formActions, children: [
      /* @__PURE__ */ n(R, { variant: "ghost", size: "sm", disabled: ie, onClick: Ie, children: "Cancel" }),
      /* @__PURE__ */ n(R, { variant: "primary", size: "sm", type: "submit", loading: ie, children: "Save card" })
    ] }) })
  ] });
  return /* @__PURE__ */ n(Z.Provider, { value: z, children: /* @__PURE__ */ a("section", { className: [t.billing, H].filter(Boolean).join(" "), "aria-labelledby": `${$}-title`, "data-part": "billing", children: [
    /* @__PURE__ */ a("header", { className: t.header, children: [
      /* @__PURE__ */ n("h2", { id: `${$}-title`, children: "Billing" }),
      /* @__PURE__ */ a("p", { children: [
        e,
        " workspace"
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: t.top, children: [
      /* @__PURE__ */ a("section", { className: t.panel, "aria-labelledby": `${$}-plan`, onKeyDown: Ze, children: [
        /* @__PURE__ */ a("div", { className: t.panelHead, children: [
          /* @__PURE__ */ n("h3", { id: `${$}-plan`, children: "Current plan" }),
          /* @__PURE__ */ n(A, { className: t.panelNote, text: kn(q, o.period, D) })
        ] }),
        /* @__PURE__ */ a("div", { className: t.planLine, children: [
          /* @__PURE__ */ n("span", { className: t.planName, children: /* @__PURE__ */ n(gn, { children: q.name }) }),
          /* @__PURE__ */ a("span", { className: t.planPrice, children: [
            /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: D.whole(Le(q, o.period)), reduced: z, ...Q }) }),
            /* @__PURE__ */ n("span", { className: t.per, children: "/ month" })
          ] })
        ] }),
        /* @__PURE__ */ n(qe, { view: ee, children: ee === "picker" && Re ? Re : cn })
      ] }),
      /* @__PURE__ */ a("section", { className: t.panel, "aria-labelledby": `${$}-payment`, onKeyDown: rn, children: [
        /* @__PURE__ */ n("div", { className: t.panelHead, children: /* @__PURE__ */ n("h3", { id: `${$}-payment`, children: "Payment method" }) }),
        /* @__PURE__ */ a("div", { className: t.cardRow, children: [
          /* @__PURE__ */ a("div", { className: t.cardFace, "aria-hidden": "true", children: [
            /* @__PURE__ */ a("span", { className: t.cardTop, children: [
              /* @__PURE__ */ n("span", { className: t.chip }),
              d.label && /* @__PURE__ */ n("span", { children: d.label })
            ] }),
            /* @__PURE__ */ a("span", { className: t.cardBottom, children: [
              /* @__PURE__ */ n("span", { className: t.cardHolder, children: e }),
              /* @__PURE__ */ a("span", { className: t.cardNumber, children: [
                /* @__PURE__ */ n("span", { children: "••••" }),
                /* @__PURE__ */ n(Fe, { text: d.last4 })
              ] }),
              /* @__PURE__ */ n("span", { className: t.cardExpiry, children: /* @__PURE__ */ n(Fe, { text: d.expiry, offset: d.last4.length }) })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: t.cardDetails, children: [
            /* @__PURE__ */ n(A, { className: t.cardTitle, text: `Card ending ${d.last4}` }),
            /* @__PURE__ */ n(A, { className: t.cardMeta, text: `Expires ${d.expiry}` }),
            m && /* @__PURE__ */ n(R, { ref: ge, variant: "secondary", size: "sm", disabled: Y === "form", onClick: nn, children: "Update" })
          ] })
        ] }),
        /* @__PURE__ */ n(qe, { view: Y, children: Y === "form" ? sn : Y === "notice" ? /* @__PURE__ */ a("p", { className: `${t.notice} ${t.cardNotice}`, children: [
          /* @__PURE__ */ n(ce, { size: 14 }),
          je
        ] }) : null })
      ] })
    ] }),
    /* @__PURE__ */ a("section", { className: t.panel, "aria-labelledby": `${$}-usage`, children: [
      /* @__PURE__ */ a("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${$}-usage`, children: "Usage this period" }),
        s && /* @__PURE__ */ n("span", { className: t.panelNote, children: s })
      ] }),
      /* @__PURE__ */ n("div", { className: t.meters, children: c.map((r, g) => /* @__PURE__ */ n(br, { meter: r, index: g, labelId: `${$}-${r.id}-label`, reduced: z }, r.id)) })
    ] }),
    /* @__PURE__ */ a("section", { className: t.panel, "aria-labelledby": `${$}-invoices`, children: [
      /* @__PURE__ */ a("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${$}-invoices`, children: "Invoices" }),
        l && /* @__PURE__ */ a("span", { className: t.recipient, children: [
          l.avatar && /* @__PURE__ */ n("span", { className: t.avatar, role: "img", "aria-label": l.name, children: /* @__PURE__ */ n("img", { alt: "", src: l.avatar, loading: "lazy", decoding: "async" }) }),
          "Sent to ",
          l.name
        ] })
      ] }),
      p.length === 0 ? /* @__PURE__ */ n("p", { className: t.emptyInvoices, children: "No invoices yet" }) : /* @__PURE__ */ n("ul", { className: t.invoices, children: p.map((r) => /* @__PURE__ */ n(
        yr,
        {
          invoice: r,
          fresh: ve.current !== null && !ve.current.has(r.id),
          paying: K[`pay:${r.id}`] === "busy",
          download: K[`download:${r.id}`],
          money: D,
          reduced: z,
          onPay: f && (() => on(r)),
          onDownload: N && (() => an(r)),
          downloadRef: (g) => {
            g ? ye.current.set(r.id, g) : ye.current.delete(r.id);
          }
        },
        r.id
      )) })
    ] }),
    /* @__PURE__ */ n("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: Ke })
  ] }) });
}
function gr({
  labelledBy: e,
  plans: i,
  current: o,
  pick: c,
  period: s,
  money: d,
  reduced: p,
  radios: l,
  onPick: b,
  onKeyDown: y
}) {
  const _ = v(null), h = v(null);
  return En(_, h, '[role="radio"]', i.findIndex((u) => u.id === c), p, "y"), /* @__PURE__ */ a("div", { ref: _, className: t.options, role: "radiogroup", "aria-labelledby": e, children: [
    /* @__PURE__ */ n("span", { ref: h, className: t.optionHighlight, "aria-hidden": "true" }),
    i.map((u, m) => {
      const f = u.id === c;
      return /* @__PURE__ */ a(
        "button",
        {
          ref: (N) => {
            l.current[m] = N;
          },
          type: "button",
          role: "radio",
          "aria-checked": f,
          disabled: !!u.unavailable,
          tabIndex: f ? 0 : -1,
          className: t.option,
          onClick: () => b(u.id),
          onKeyDown: y,
          children: [
            /* @__PURE__ */ n("span", { className: t.radio, "aria-hidden": "true" }),
            /* @__PURE__ */ a("span", { className: t.optionName, children: [
              u.name,
              u.id === o && /* @__PURE__ */ n("span", { className: t.optionCurrent, children: "Current" })
            ] }),
            /* @__PURE__ */ n("span", { className: t.optionMeta, children: u.unavailable ?? u.limits }),
            /* @__PURE__ */ a("span", { className: t.optionAmount, children: [
              /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: d.whole(Le(u, s)), reduced: p, ...Q }) }),
              /* @__PURE__ */ n("span", { className: t.per, children: "/mo" })
            ] }),
            /* @__PURE__ */ n(A, { className: t.optionBilled, text: $n(u, s, d) })
          ]
        },
        u.id
      );
    })
  ] });
}
function br({ meter: e, index: i, labelId: o, reduced: c }) {
  const s = Sn(e);
  return /* @__PURE__ */ a("div", { className: t.meter, "data-near": s.near || void 0, children: [
    /* @__PURE__ */ a("div", { className: t.meterHead, children: [
      /* @__PURE__ */ n("span", { id: o, children: e.label }),
      /* @__PURE__ */ n(Ye, { show: s.near, className: t.nearBadge, children: /* @__PURE__ */ n(Be, { tone: "warning", size: "sm", icon: /* @__PURE__ */ n(un, { size: 12 }), children: "Near limit" }) })
    ] }),
    /* @__PURE__ */ a("p", { className: t.meterValue, children: [
      /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: s.usedText, reduced: c, ...Q }) }),
      s.unit && /* @__PURE__ */ n("span", { className: t.meterUnit, children: s.unit }),
      /* @__PURE__ */ a("span", { className: t.meterOf, children: [
        "of ",
        /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: s.limitText, reduced: c, ...Q }) })
      ] })
    ] }),
    /* @__PURE__ */ n(
      "div",
      {
        className: t.track,
        role: "meter",
        "aria-labelledby": o,
        "aria-valuemin": 0,
        "aria-valuemax": e.limit,
        "aria-valuenow": e.used,
        "aria-valuetext": s.valueText,
        children: /* @__PURE__ */ n(mr, { percent: Math.min(100, e.used / e.limit * 100), index: i })
      }
    ),
    /* @__PURE__ */ n(A, { className: t.meterCaption, text: s.caption })
  ] });
}
function yr({
  invoice: e,
  fresh: i,
  paying: o,
  download: c,
  money: s,
  reduced: d,
  onPay: p,
  onDownload: l,
  downloadRef: b
}) {
  const y = v(null);
  T(() => {
    const m = y.current;
    if (!m || !i || d) return;
    const f = new X(0, { ...P, eps: 0.05 });
    f.target = m.offsetHeight, m.style.height = "0px", m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const N = new le((C) => (f.step(C), m.style.height = f.resting ? "" : `${f.x}px`, !f.resting));
    return N.kick(), () => {
      N.stop(), m.style.height = "";
    };
  }, []);
  const _ = oe(e.date), h = fr[e.status], u = c === "done";
  return /* @__PURE__ */ n("li", { ref: y, className: t.invoice, children: /* @__PURE__ */ a("div", { className: t.invoiceRow, children: [
    /* @__PURE__ */ a("span", { className: t.invoiceText, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceTitle, children: e.title }),
      /* @__PURE__ */ n(A, { className: t.invoiceDetail, text: e.detail })
    ] }),
    /* @__PURE__ */ n("span", { className: t.invoiceAmount, children: s.exact(e.cents) }),
    /* @__PURE__ */ a("span", { className: t.invoiceMeta, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceDate, children: _ }),
      /* @__PURE__ */ n("span", { className: t.invoiceStatus, children: /* @__PURE__ */ n(Be, { tone: h.tone, size: "sm", icon: h.icon(), children: h.label }) })
    ] }),
    /* @__PURE__ */ a("span", { className: t.invoiceActions, children: [
      p && /* @__PURE__ */ n(Ye, { show: e.status === "failed", className: t.payNow, children: /* @__PURE__ */ n(R, { variant: "secondary", size: "sm", loading: o, "aria-label": `Pay ${s.exact(e.cents)} for ${e.title}`, onClick: p, children: "Pay now" }) }),
      l && /* @__PURE__ */ n(
        pn,
        {
          ref: b,
          variant: "ghost",
          size: "sm",
          loading: c === "busy",
          "aria-label": u ? `Invoice from ${_} downloaded` : `Download invoice from ${_}`,
          onClick: l,
          children: u ? /* @__PURE__ */ n(ce, { size: 16, className: t.done }) : /* @__PURE__ */ n(mn, { size: 16, strokeWidth: 1.75 })
        }
      )
    ] })
  ] }) });
}
export {
  Hr as BillingOverview
};
