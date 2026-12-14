import "./billing-overview.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as c } from "react/jsx-runtime";
import { g as cn } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useRef as v, useLayoutEffect as T, useContext as se, createContext as sn, useState as k, useEffect as oe, useId as ln } from "react";
import { Badge as Oe } from "./badge.js";
import { Button as R, IconButton as dn } from "./button.js";
import { Input as $e } from "./input.js";
import { A as W } from "./chunks/animated-counter-BHkXhAFd.js";
import { C as ce, A as un, D as mn } from "./chunks/icons-DCf6EntK.js";
import { S as X, T as le } from "./chunks/spring-D7E6BJgv.js";
import { u as pn } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as _n } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as hn } from "./segmented-control.js";
import { TextMorph as fn } from "./text-morph.js";
import { IconClock as gn, IconAlertCircle as wn } from "@tabler/icons-react";
import { f as ze } from "./chunks/money-BgTXC9J_.js";
import { T as bn } from "./chunks/swap-HkFMuNJ0.js";
const vn = () => /* @__PURE__ */ n(wn, { size: 12, "aria-hidden": "true" }), yn = () => /* @__PURE__ */ n(gn, { size: 12, "aria-hidden": "true" }), Nn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], xn = (e) => `${Nn[e.getUTCMonth()]} ${e.getUTCDate()}`, ae = (e) => `${xn(e)}, ${e.getUTCFullYear()}`;
function $n(e) {
  return { whole: (r) => ze(r, e, 0), exact: (r) => ze(r / 100, e, 2) };
}
const ke = (e) => e.toLocaleString("en-US"), Be = (e, r) => r === "monthly" ? e.monthly : e.yearlyPerMonth, kn = (e, r, a) => r === "monthly" ? "Billed monthly" : `${a.whole(e.yearlyPerMonth * 12)} a year`, Tn = (e, r, a) => r === "monthly" ? "Billed monthly" : `${a.whole(e.yearlyPerMonth * 12)} billed yearly`, Cn = (e) => Math.max(0, ...e.map((r) => r.monthly > 0 ? Math.round((1 - r.yearlyPerMonth / r.monthly) * 100) : 0));
function He(e, r) {
  const a = e.slice(e.findIndex((o) => o.id === r) + 1).find((o) => !o.unavailable);
  return a ? a.id : r;
}
function Mn(e, r, a, o) {
  const s = (l) => e.findIndex((w) => w.id === l), d = s(r.planId), u = s(a);
  return u > d ? "upgrade" : u < d ? "downgrade" : o !== r.period ? "switch" : "none";
}
function Dn(e, r, a) {
  switch (e) {
    case "none":
      return "Current plan";
    case "upgrade":
      return `Upgrade to ${r.name}`;
    case "downgrade":
      return `Move to ${r.name}`;
    case "switch":
      return `Switch to ${a}`;
  }
}
function An(e, { plan: r, period: a, quote: o }, s, d) {
  const u = e === "upgrade" ? `Upgraded to ${r.name}.` : e === "downgrade" ? `Moved to ${r.name}.` : `Switched to ${a} billing.`, l = d.exact(Math.abs(o.cents));
  return o.cents >= 0 ? `${u} ${l} charged to card ending ${s.last4}.` : `${u} ${l} credited to your next invoice.`;
}
const Sn = 0.9;
function In(e) {
  const r = e.unit ?? null, a = r ? ` ${r}` : "", o = e.usedText ?? ke(e.used), s = e.limitText ?? `${ke(e.limit)}${a}`, d = e.limit > 0 ? e.used / e.limit : 1, u = e.remaining ?? `${ke(Math.max(0, Math.round((e.limit - e.used) * 100) / 100))}${a} left`;
  return {
    usedText: o,
    limitText: s,
    unit: r,
    valueText: `${o}${a} of ${s} used`,
    caption: `${Math.round(d * 100)}% used · ${u}`,
    near: d >= Sn
  };
}
const B = (e) => e.replace(/\D/g, ""), Rn = (e) => B(e).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "), zn = (e) => {
  const r = B(e).slice(0, 4);
  return r.length > 2 ? `${r.slice(0, 2)}/${r.slice(2)}` : r;
}, Hn = (e) => B(e).slice(0, 4);
function En(e, r) {
  const a = {};
  B(e.number).length !== 16 && (a.number = "Enter all 16 digits");
  const o = /^(\d{2})\/(\d{2})$/.exec(e.expiry), s = o ? +o[1] : 0, d = o ? 2e3 + +o[2] : 0;
  !o || s < 1 || s > 12 ? a.expiry = "Use MM/YY, like 08/29" : (d < r.getFullYear() || d === r.getFullYear() && s < r.getMonth() + 1) && (a.expiry = "This card has expired");
  const u = B(e.code).length;
  return (u < 3 || u > 4) && (a.code = "Enter 3 or 4 digits"), a;
}
const P = { stiffness: 350, damping: 38 }, L = "cubic-bezier(0.22, 1, 0.36, 1)";
function qn(e, r, a, o, s, d = "x") {
  const u = v(null), l = v({ selected: o, reduced: s });
  if (l.current = { selected: o, reduced: s }, !u.current) {
    const _ = new X(0, { ...P, eps: 0.01 }), h = new X(0, { ...P, eps: 0.01 }), m = new le((p) => (_.step(p), h.step(p), w(), !(_.resting && h.resting)));
    u.current = { pos: _, size: h, ticker: m, placed: !1 };
  }
  const w = () => {
    const _ = r.current, h = u.current;
    _ && (d === "x" ? (_.style.width = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateX(${h.pos.x}px)` : "none") : (_.style.height = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateY(${h.pos.x}px)` : "none"));
  }, b = (_) => {
    const { selected: h, reduced: m } = l.current, p = e.current?.querySelectorAll(a)[h], f = u.current;
    if (!p) return;
    const y = d === "x" ? p.offsetLeft : p.offsetTop, C = d === "x" ? p.offsetWidth : p.offsetHeight;
    if (!_ || m || !f.placed) {
      f.pos.snap(y), f.size.snap(C), f.placed = !0, f.ticker.stop(), w();
      return;
    }
    f.pos.target = y, f.size.target = C, f.ticker.kick();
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
const Fn = "_billing_iwib9_2", On = "_srOnly_iwib9_33", Bn = "_panelNote_iwib9_46", Pn = "_planFacts_iwib9_47", Ln = "_pickerHead_iwib9_48", Un = "_optionCurrent_iwib9_49", Yn = "_optionMeta_iwib9_50", Vn = "_optionBilled_iwib9_51", Kn = "_quoteLabel_iwib9_52", jn = "_quoteDetail_iwib9_53", Gn = "_cardMeta_iwib9_54", Jn = "_meterCaption_iwib9_55", Wn = "_invoiceDetail_iwib9_56", Xn = "_header_iwib9_64", Qn = "_top_iwib9_84", Zn = "_panel_iwib9_46", et = "_panelHead_iwib9_102", nt = "_num_iwib9_123", tt = "_swap_iwib9_130", it = "_swapText_iwib9_136", rt = "_swapOut_iwib9_141", at = "_region_iwib9_149", ot = "_regionInner_iwib9_156", ct = "_regionView_iwib9_161", st = "_regionLeaving_iwib9_165", lt = "_planLine_iwib9_175", dt = "_planName_iwib9_185", ut = "_planPrice_iwib9_186", mt = "_per_iwib9_202", pt = "_planSummary_iwib9_209", _t = "_notice_iwib9_228", ht = "_cardNotice_iwib9_244", ft = "_picker_iwib9_48", gt = "_options_iwib9_277", wt = "_optionHighlight_iwib9_288", bt = "_option_iwib9_49", vt = "_radio_iwib9_335", yt = "_optionName_iwib9_335", Nt = "_optionAmount_iwib9_335", xt = "_quote_iwib9_52", $t = "_quoteText_iwib9_422", kt = "_quoteAmount_iwib9_432", Tt = "_quoteActions_iwib9_444", Ct = "_formActions_iwib9_445", Mt = "_cardRow_iwib9_453", Dt = "_cardFace_iwib9_461", At = "_cardTop_iwib9_480", St = "_cardHolder_iwib9_481", It = "_chip_iwib9_494", Rt = "_cardBottom_iwib9_519", zt = "_cardNumber_iwib9_530", Ht = "_cardExpiry_iwib9_539", Et = "_digits_iwib9_545", qt = "_digit_iwib9_545", Ft = "_digitGhost_iwib9_559", Ot = "_cardDetails_iwib9_565", Bt = "_cardTitle_iwib9_577", Pt = "_cardForm_iwib9_581", Lt = "_formRow_iwib9_588", Ut = "_formFoot_iwib9_595", Yt = "_meters_iwib9_606", Vt = "_meter_iwib9_55", Kt = "_meterHead_iwib9_619", jt = "_meterValue_iwib9_628", Gt = "_meterUnit_iwib9_640", Jt = "_meterOf_iwib9_645", Wt = "_track_iwib9_656", Xt = "_fill_iwib9_665", Qt = "_nearBadge_iwib9_682", Zt = "_payNow_iwib9_683", ei = "_recipient_iwib9_714", ni = "_avatar_iwib9_723", ti = "_invoices_iwib9_746", ii = "_emptyInvoices_iwib9_752", ri = "_invoice_iwib9_56", ai = "_invoiceRow_iwib9_762", oi = "_invoiceText_iwib9_774", ci = "_invoiceTitle_iwib9_780", si = "_invoiceAmount_iwib9_784", li = "_invoiceMeta_iwib9_791", di = "_invoiceDate_iwib9_795", ui = "_invoiceStatus_iwib9_802", mi = "_invoiceActions_iwib9_807", pi = "_done_iwib9_816", t = {
  billing: Fn,
  srOnly: On,
  panelNote: Bn,
  planFacts: Pn,
  pickerHead: Ln,
  optionCurrent: Un,
  optionMeta: Yn,
  optionBilled: Vn,
  quoteLabel: Kn,
  quoteDetail: jn,
  cardMeta: Gn,
  meterCaption: Jn,
  invoiceDetail: Wn,
  header: Xn,
  top: Qn,
  panel: Zn,
  panelHead: et,
  num: nt,
  swap: tt,
  swapText: it,
  swapOut: rt,
  region: at,
  regionInner: ot,
  regionView: ct,
  regionLeaving: st,
  planLine: lt,
  planName: dt,
  planPrice: ut,
  per: mt,
  planSummary: pt,
  notice: _t,
  cardNotice: ht,
  picker: ft,
  options: gt,
  optionHighlight: wt,
  option: bt,
  radio: vt,
  optionName: yt,
  optionAmount: Nt,
  quote: xt,
  quoteText: $t,
  quoteAmount: kt,
  quoteActions: Tt,
  formActions: Ct,
  cardRow: Mt,
  cardFace: Dt,
  cardTop: At,
  cardHolder: St,
  chip: It,
  cardBottom: Rt,
  cardNumber: zt,
  cardExpiry: Ht,
  digits: Et,
  digit: qt,
  digitGhost: Ft,
  cardDetails: Ot,
  cardTitle: Bt,
  cardForm: Pt,
  formRow: Lt,
  formFoot: Ut,
  meters: Yt,
  meter: Vt,
  meterHead: Kt,
  meterValue: jt,
  meterUnit: Gt,
  meterOf: Jt,
  track: Wt,
  fill: Xt,
  nearBadge: Qt,
  payNow: Zt,
  recipient: ei,
  avatar: ni,
  invoices: ti,
  emptyInvoices: ii,
  invoice: ri,
  invoiceRow: ai,
  invoiceText: oi,
  invoiceTitle: ci,
  invoiceAmount: si,
  invoiceMeta: li,
  invoiceDate: di,
  invoiceStatus: ui,
  invoiceActions: mi,
  done: pi
}, Z = sn(!1), Pe = (...e) => e.filter(Boolean).join(" ");
function D({ text: e, className: r }) {
  return /* @__PURE__ */ n(
    bn,
    {
      text: e,
      reduced: se(Z),
      className: Pe(t.swap, r),
      textClassName: t.swapText,
      enter: (a) => a.animate([{ opacity: 0, transform: "translateY(0.35em)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: L }),
      exit: (a) => a.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-0.3em)" }], { duration: 150, easing: L, fill: "forwards" }).finished,
      ghostClassName: t.swapOut
    }
  );
}
function Ee({ view: e, children: r }) {
  const a = se(Z), o = v(a);
  o.current = a;
  const s = v(null), d = v(null), u = v(null), l = v(null), w = v(r), [b, _] = k({ view: e, n: 0, leaving: null });
  b.view !== e && _({ view: e, n: b.n + 1, leaving: a ? null : { node: w.current, n: b.n + 1 } }), T(() => {
    w.current = r;
  });
  const h = v(null);
  if (!h.current) {
    const p = new X(0, { ...P, eps: 0.01 }), f = new le((y) => (p.step(y), s.current && (s.current.style.height = `${p.x}px`), !p.resting));
    h.current = { spring: p, ticker: f };
  }
  T(() => {
    const p = s.current, f = d.current, y = h.current;
    if (!p || !f) return;
    y.spring.snap(f.offsetHeight), p.style.height = `${y.spring.x}px`;
    const C = new ResizeObserver(() => {
      const z = f.offsetHeight;
      if (!(Math.abs(z - y.spring.target) < 0.5)) {
        if (o.current) {
          y.ticker.stop(), y.spring.snap(z), p.style.height = `${z}px`;
          return;
        }
        y.spring.target = z, y.ticker.kick();
      }
    });
    return C.observe(f), () => {
      C.disconnect(), y.ticker.stop();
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
    p && (p.onfinish = () => _((f) => f.leaving?.n === m ? { ...f, leaving: null } : f));
  }, [m, a]), /* @__PURE__ */ n("div", { ref: s, className: t.region, children: /* @__PURE__ */ c("div", { ref: d, className: t.regionInner, children: [
    /* @__PURE__ */ n("div", { ref: u, className: t.regionView, children: r }, `in-${m}`),
    b.leaving && /* @__PURE__ */ n("div", { ref: l, className: Pe(t.regionView, t.regionLeaving), "aria-hidden": "true", inert: !0, children: b.leaving.node }, `out-${b.leaving.n}`)
  ] }) });
}
function Le({ show: e, className: r, exitMs: a = 160, children: o }) {
  const [s, d] = k(e), u = v(o);
  return e && (u.current = o), e && !s && d(!0), oe(() => {
    if (e) return;
    const l = setTimeout(() => d(!1), a);
    return () => clearTimeout(l);
  }, [e, a]), s ? /* @__PURE__ */ n("span", { className: r, "data-state": e ? "in" : "out", "aria-hidden": e ? void 0 : !0, inert: !e, children: u.current }) : null;
}
function _i({ percent: e, index: r }) {
  const a = se(Z), o = v(null), [s, d] = k(!1), u = v(null);
  if (!u.current) {
    const l = new X(0, { ...P, eps: 5e-3 }), w = new le((b) => (l.step(b), o.current && (o.current.style.translate = `${l.x - 100}% 0`), !l.resting));
    u.current = { spring: l, ticker: w, timer: 0 };
  }
  return oe(() => {
    const l = o.current?.parentElement;
    if (!l) return;
    const w = new IntersectionObserver(
      (b) => {
        b.some((_) => _.isIntersecting) && (d(!0), w.disconnect());
      },
      { threshold: 0.3 }
    );
    return w.observe(l), () => w.disconnect();
  }, []), T(() => {
    const l = u.current, w = s ? e : 0;
    if (a || !o.current) {
      l.ticker.stop(), l.spring.snap(w), o.current && (o.current.style.translate = `${w - 100}% 0`);
      return;
    }
    const b = l.spring.x === 0 && l.spring.target === 0 && w > 0;
    l.spring.target = w, window.clearTimeout(l.timer), b && r > 0 ? l.timer = window.setTimeout(() => l.ticker.kick(), r * 60) : l.ticker.kick();
  }, [s, e, a, r]), oe(
    () => () => {
      u.current?.ticker.stop(), window.clearTimeout(u.current?.timer);
    },
    []
  ), /* @__PURE__ */ n("span", { ref: o, className: t.fill });
}
function qe({ text: e, offset: r = 0 }) {
  const a = se(Z), o = v([]), s = v(e);
  return T(() => {
    const d = s.current;
    if (s.current = e, d === e || a) return;
    let u = 0;
    [...e].forEach((l, w) => {
      const b = o.current[w];
      if (!b || d[w] === l) return;
      const _ = (r + u++) * 45, h = b.firstElementChild;
      if (d[w] !== void 0) {
        const m = document.createElement("span");
        m.className = t.digitGhost, m.textContent = d[w], b.appendChild(m), m.animate(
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
  }, [e, a, r]), /* @__PURE__ */ n("span", { className: t.digits, children: [...e].map((d, u) => /* @__PURE__ */ n(
    "span",
    {
      className: t.digit,
      ref: (l) => {
        o.current[u] = l;
      },
      children: /* @__PURE__ */ n("span", { children: d })
    },
    u
  )) });
}
const hi = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" }
], Fe = { number: "", expiry: "", code: "" }, fi = 2200, Q = { spring: P, blur: 0, spaces: "collapse" }, gi = {
  paid: { tone: "success", label: "Paid", icon: () => /* @__PURE__ */ n(ce, { size: 12 }) },
  failed: { tone: "danger", label: "Failed", icon: () => /* @__PURE__ */ n(vn, {}) },
  due: { tone: "warning", label: "Due", icon: () => /* @__PURE__ */ n(yn, {}) }
};
function Fi({
  workspace: e,
  plans: r,
  subscription: a,
  usage: o,
  usagePeriod: s,
  card: d,
  invoices: u,
  recipient: l,
  period: w,
  defaultPeriod: b,
  onPeriodChange: _,
  quote: h,
  onChangePlan: m,
  onSaveCard: p,
  onPayInvoice: f,
  onDownloadInvoice: y,
  currency: C = "USD",
  className: z
}) {
  const $ = ln(), H = _n(), A = $n(C), [E, Ue] = pn(w, b ?? a.period, _), [Ye, U] = k(""), [ee, de] = k("summary"), [Te, Ce] = k(null), [ue, me] = k(() => He(r, a.planId)), [Y, pe] = k("none"), [Ve, Ke] = k(""), [V, Me] = k(Fe), [_e, he] = k({}), [K, je] = k({}), fe = v(null), ge = v(null), we = v([]), j = v({ number: null, expiry: null, code: null }), be = v(/* @__PURE__ */ new Map()), M = v(null);
  T(() => {
    const i = M.current;
    i && (M.current = null, i()?.focus({ preventScroll: !0 }));
  });
  const ve = v(null);
  T(() => {
    ve.current = new Set(u.map((i) => i.id));
  });
  const ne = v(!0), ye = v(/* @__PURE__ */ new Set());
  oe(() => {
    ne.current = !0;
    const i = ye.current;
    return () => {
      ne.current = !1;
      for (const g of i) clearTimeout(g);
      i.clear();
    };
  }, []);
  const Ge = (i, g) => {
    const N = window.setTimeout(() => {
      ye.current.delete(N), g();
    }, i);
    ye.current.add(N);
  }, S = (i, g) => je((N) => {
    const x = { ...N };
    return g ? x[i] = g : delete x[i], x;
  }), Ne = v(/* @__PURE__ */ new Set()), te = async (i, g, N, x) => {
    if (!Ne.current.has(i)) {
      Ne.current.add(i), S(i, "busy");
      try {
        await g(), ne.current && N();
      } catch {
        ne.current && (S(i, null), x?.());
      } finally {
        Ne.current.delete(i);
      }
    }
  }, q = r.find((i) => i.id === a.planId) ?? r[0], ie = r.find((i) => i.id === ue) ?? q, G = Mn(r, a, ie.id, E), F = !h || ee !== "picker" ? null : G === "none" ? { cents: 0, detail: "This is your current plan" } : h(ie.id, E), O = K.confirm === "busy", re = K.save === "busy", De = r.findIndex((i) => i.id === q.id) === r.length - 1, Ae = Cn(r), Je = () => {
    me(He(r, a.planId)), Ce(null), de("picker"), M.current = () => we.current.find((i) => i?.getAttribute("aria-checked") === "true");
  }, Se = () => {
    de("summary"), M.current = () => fe.current;
  }, We = () => {
    if (!m || !F || O || G === "none") return;
    const i = { plan: ie, period: E, quote: F }, g = G;
    te(
      "confirm",
      () => m(i),
      () => {
        const N = An(g, i, d, A);
        Ce(N), U(N), de("summary"), S("confirm", null), M.current = () => fe.current;
      }
    );
  }, Xe = (i) => {
    i.key !== "Escape" || ee !== "picker" || O || (i.preventDefault(), Se());
  }, Qe = (i) => {
    const g = r.filter((J) => !J.unavailable), N = g.findIndex((J) => J.id === ue), x = cn(i, N, g.length, !0);
    if (x < 0) return;
    i.preventDefault();
    const I = g[x].id;
    me(I), we.current[r.findIndex((J) => J.id === I)]?.focus();
  }, Ze = () => {
    Me(Fe), he({}), pe("form"), M.current = () => j.current.number;
  }, Ie = () => {
    pe("none"), M.current = () => ge.current;
  }, xe = (i, g) => (N) => {
    Me((x) => ({ ...x, [i]: g(N) })), he((x) => ({ ...x, [i]: void 0 }));
  }, en = (i) => {
    if (i.preventDefault(), !p || re) return;
    const g = En(V, /* @__PURE__ */ new Date());
    he(g);
    const N = ["number", "expiry", "code"].find((I) => g[I]);
    if (N) {
      j.current[N]?.focus();
      return;
    }
    const x = V;
    te(
      "save",
      () => p(x),
      () => {
        const I = `Card ending ${B(x.number).slice(-4)} saved. Renewals and retries now use it.`;
        Ke(I), U(I), pe("notice"), S("save", null), M.current = () => ge.current;
      },
      () => U("The card was not saved.")
    );
  }, nn = (i) => {
    i.key !== "Escape" || Y !== "form" || re || (i.preventDefault(), Ie());
  }, tn = (i) => {
    if (!f) return;
    const g = `pay:${i.id}`, N = d.last4;
    te(
      g,
      () => f(i),
      () => {
        U(`${A.exact(i.cents)} invoice from ${ae(i.date)} paid with card ending ${N}.`), S(g, null), M.current = () => be.current.get(i.id);
      }
    );
  }, rn = (i) => {
    if (!y) return;
    const g = `download:${i.id}`;
    K[g] || te(
      g,
      () => y(i),
      () => {
        U(`Invoice from ${ae(i.date)} downloaded.`), S(g, "done"), Ge(fi, () => S(g, null));
      }
    );
  }, an = /* @__PURE__ */ c("div", { className: t.planSummary, children: [
    /* @__PURE__ */ c("div", { className: t.planFacts, children: [
      /* @__PURE__ */ c("p", { children: [
        "Renews ",
        ae(a.renews)
      ] }),
      /* @__PURE__ */ n("span", { children: q.limits })
    ] }),
    m && /* @__PURE__ */ n(R, { ref: fe, size: "sm", variant: De ? "secondary" : "primary", onClick: Je, children: De ? "Change plan" : "Upgrade" }),
    Te && /* @__PURE__ */ c("p", { className: t.notice, children: [
      /* @__PURE__ */ n(ce, { size: 14 }),
      Te
    ] })
  ] }), Re = F && /* @__PURE__ */ c("div", { className: t.picker, children: [
    /* @__PURE__ */ c("div", { className: t.pickerHead, children: [
      /* @__PURE__ */ c("div", { children: [
        /* @__PURE__ */ n("h4", { id: `${$}-picker`, children: "Change plan" }),
        Ae > 0 && /* @__PURE__ */ c("p", { children: [
          "Yearly billing saves ",
          Ae,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ n(
        hn,
        {
          label: "Billing period",
          options: hi,
          value: E,
          onValueChange: (i) => !O && Ue(i)
        }
      )
    ] }),
    /* @__PURE__ */ n(
      wi,
      {
        labelledBy: `${$}-picker`,
        plans: r,
        current: a.planId,
        pick: ue,
        period: E,
        money: A,
        reduced: H,
        radios: we,
        onPick: (i) => !O && me(i),
        onKeyDown: Qe
      }
    ),
    /* @__PURE__ */ c("div", { className: t.quote, children: [
      /* @__PURE__ */ c("div", { className: t.quoteText, "aria-live": "polite", children: [
        /* @__PURE__ */ n(D, { className: t.quoteLabel, text: F.cents < 0 ? "Credit to next invoice" : "Due today" }),
        /* @__PURE__ */ n("span", { className: t.quoteAmount, children: /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: A.exact(Math.abs(F.cents)), reduced: H, ...Q }) }) }),
        /* @__PURE__ */ n(D, { className: t.quoteDetail, text: F.detail })
      ] }),
      /* @__PURE__ */ c("div", { className: t.quoteActions, children: [
        /* @__PURE__ */ n(R, { variant: "ghost", size: "sm", disabled: O, onClick: Se, children: "Cancel" }),
        /* @__PURE__ */ n(R, { variant: "primary", size: "sm", loading: O, disabled: G === "none", onClick: We, children: Dn(G, ie, E) })
      ] })
    ] })
  ] }), on = /* @__PURE__ */ c("form", { className: t.cardForm, noValidate: !0, "aria-label": "New card", onSubmit: en, children: [
    /* @__PURE__ */ n(
      $e,
      {
        ref: (i) => {
          j.current.number = i;
        },
        label: "Card number",
        inputMode: "numeric",
        autoComplete: "cc-number",
        placeholder: "1234 1234 1234 1234",
        value: V.number,
        error: _e.number,
        onChange: (i) => xe("number", Rn)(i.target.value)
      }
    ),
    /* @__PURE__ */ c("div", { className: t.formRow, children: [
      /* @__PURE__ */ n(
        $e,
        {
          ref: (i) => {
            j.current.expiry = i;
          },
          label: "Expiry",
          inputMode: "numeric",
          autoComplete: "cc-exp",
          placeholder: "MM/YY",
          value: V.expiry,
          error: _e.expiry,
          onChange: (i) => xe("expiry", zn)(i.target.value)
        }
      ),
      /* @__PURE__ */ n(
        $e,
        {
          ref: (i) => {
            j.current.code = i;
          },
          label: "Security code",
          inputMode: "numeric",
          autoComplete: "cc-csc",
          placeholder: "123",
          value: V.code,
          error: _e.code,
          onChange: (i) => xe("code", Hn)(i.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ n("div", { className: t.formFoot, children: /* @__PURE__ */ c("div", { className: t.formActions, children: [
      /* @__PURE__ */ n(R, { variant: "ghost", size: "sm", disabled: re, onClick: Ie, children: "Cancel" }),
      /* @__PURE__ */ n(R, { variant: "primary", size: "sm", type: "submit", loading: re, children: "Save card" })
    ] }) })
  ] });
  return /* @__PURE__ */ n(Z.Provider, { value: H, children: /* @__PURE__ */ c("section", { className: [t.billing, z].filter(Boolean).join(" "), "aria-labelledby": `${$}-title`, "data-part": "billing", children: [
    /* @__PURE__ */ c("header", { className: t.header, children: [
      /* @__PURE__ */ n("h2", { id: `${$}-title`, children: "Billing" }),
      /* @__PURE__ */ c("p", { children: [
        e,
        " workspace"
      ] })
    ] }),
    /* @__PURE__ */ c("div", { className: t.top, children: [
      /* @__PURE__ */ c("section", { className: t.panel, "aria-labelledby": `${$}-plan`, onKeyDown: Xe, children: [
        /* @__PURE__ */ c("div", { className: t.panelHead, children: [
          /* @__PURE__ */ n("h3", { id: `${$}-plan`, children: "Current plan" }),
          /* @__PURE__ */ n(D, { className: t.panelNote, text: Tn(q, a.period, A) })
        ] }),
        /* @__PURE__ */ c("div", { className: t.planLine, children: [
          /* @__PURE__ */ n("span", { className: t.planName, children: /* @__PURE__ */ n(fn, { children: q.name }) }),
          /* @__PURE__ */ c("span", { className: t.planPrice, children: [
            /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: A.whole(Be(q, a.period)), reduced: H, ...Q }) }),
            /* @__PURE__ */ n("span", { className: t.per, children: "/ month" })
          ] })
        ] }),
        /* @__PURE__ */ n(Ee, { view: ee, children: ee === "picker" && Re ? Re : an })
      ] }),
      /* @__PURE__ */ c("section", { className: t.panel, "aria-labelledby": `${$}-payment`, onKeyDown: nn, children: [
        /* @__PURE__ */ n("div", { className: t.panelHead, children: /* @__PURE__ */ n("h3", { id: `${$}-payment`, children: "Payment method" }) }),
        /* @__PURE__ */ c("div", { className: t.cardRow, children: [
          /* @__PURE__ */ c("div", { className: t.cardFace, "aria-hidden": "true", children: [
            /* @__PURE__ */ c("span", { className: t.cardTop, children: [
              /* @__PURE__ */ n("span", { className: t.chip }),
              d.label && /* @__PURE__ */ n("span", { children: d.label })
            ] }),
            /* @__PURE__ */ c("span", { className: t.cardBottom, children: [
              /* @__PURE__ */ n("span", { className: t.cardHolder, children: e }),
              /* @__PURE__ */ c("span", { className: t.cardNumber, children: [
                /* @__PURE__ */ n("span", { children: "••••" }),
                /* @__PURE__ */ n(qe, { text: d.last4 })
              ] }),
              /* @__PURE__ */ n("span", { className: t.cardExpiry, children: /* @__PURE__ */ n(qe, { text: d.expiry, offset: d.last4.length }) })
            ] })
          ] }),
          /* @__PURE__ */ c("div", { className: t.cardDetails, children: [
            /* @__PURE__ */ n(D, { className: t.cardTitle, text: `Card ending ${d.last4}` }),
            /* @__PURE__ */ n(D, { className: t.cardMeta, text: `Expires ${d.expiry}` }),
            p && /* @__PURE__ */ n(R, { ref: ge, variant: "secondary", size: "sm", disabled: Y === "form", onClick: Ze, children: "Update" })
          ] })
        ] }),
        /* @__PURE__ */ n(Ee, { view: Y, children: Y === "form" ? on : Y === "notice" ? /* @__PURE__ */ c("p", { className: `${t.notice} ${t.cardNotice}`, children: [
          /* @__PURE__ */ n(ce, { size: 14 }),
          Ve
        ] }) : null })
      ] })
    ] }),
    /* @__PURE__ */ c("section", { className: t.panel, "aria-labelledby": `${$}-usage`, children: [
      /* @__PURE__ */ c("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${$}-usage`, children: "Usage this period" }),
        s && /* @__PURE__ */ n("span", { className: t.panelNote, children: s })
      ] }),
      /* @__PURE__ */ n("div", { className: t.meters, children: o.map((i, g) => /* @__PURE__ */ n(bi, { meter: i, index: g, labelId: `${$}-${i.id}-label`, reduced: H }, i.id)) })
    ] }),
    /* @__PURE__ */ c("section", { className: t.panel, "aria-labelledby": `${$}-invoices`, children: [
      /* @__PURE__ */ c("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${$}-invoices`, children: "Invoices" }),
        l && /* @__PURE__ */ c("span", { className: t.recipient, children: [
          l.avatar && /* @__PURE__ */ n("span", { className: t.avatar, role: "img", "aria-label": l.name, children: /* @__PURE__ */ n("img", { alt: "", src: l.avatar, loading: "lazy", decoding: "async" }) }),
          "Sent to ",
          l.name
        ] })
      ] }),
      u.length === 0 ? /* @__PURE__ */ n("p", { className: t.emptyInvoices, children: "No invoices yet" }) : /* @__PURE__ */ n("ul", { className: t.invoices, children: u.map((i) => /* @__PURE__ */ n(
        vi,
        {
          invoice: i,
          fresh: ve.current !== null && !ve.current.has(i.id),
          paying: K[`pay:${i.id}`] === "busy",
          download: K[`download:${i.id}`],
          money: A,
          reduced: H,
          onPay: f && (() => tn(i)),
          onDownload: y && (() => rn(i)),
          downloadRef: (g) => {
            g ? be.current.set(i.id, g) : be.current.delete(i.id);
          }
        },
        i.id
      )) })
    ] }),
    /* @__PURE__ */ n("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: Ye })
  ] }) });
}
function wi({
  labelledBy: e,
  plans: r,
  current: a,
  pick: o,
  period: s,
  money: d,
  reduced: u,
  radios: l,
  onPick: w,
  onKeyDown: b
}) {
  const _ = v(null), h = v(null);
  return qn(_, h, '[role="radio"]', r.findIndex((m) => m.id === o), u, "y"), /* @__PURE__ */ c("div", { ref: _, className: t.options, role: "radiogroup", "aria-labelledby": e, children: [
    /* @__PURE__ */ n("span", { ref: h, className: t.optionHighlight, "aria-hidden": "true" }),
    r.map((m, p) => {
      const f = m.id === o;
      return /* @__PURE__ */ c(
        "button",
        {
          ref: (y) => {
            l.current[p] = y;
          },
          type: "button",
          role: "radio",
          "aria-checked": f,
          disabled: !!m.unavailable,
          tabIndex: f ? 0 : -1,
          className: t.option,
          onClick: () => w(m.id),
          onKeyDown: b,
          children: [
            /* @__PURE__ */ n("span", { className: t.radio, "aria-hidden": "true" }),
            /* @__PURE__ */ c("span", { className: t.optionName, children: [
              m.name,
              m.id === a && /* @__PURE__ */ n("span", { className: t.optionCurrent, children: "Current" })
            ] }),
            /* @__PURE__ */ n("span", { className: t.optionMeta, children: m.unavailable ?? m.limits }),
            /* @__PURE__ */ c("span", { className: t.optionAmount, children: [
              /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: d.whole(Be(m, s)), reduced: u, ...Q }) }),
              /* @__PURE__ */ n("span", { className: t.per, children: "/mo" })
            ] }),
            /* @__PURE__ */ n(D, { className: t.optionBilled, text: kn(m, s, d) })
          ]
        },
        m.id
      );
    })
  ] });
}
function bi({ meter: e, index: r, labelId: a, reduced: o }) {
  const s = In(e);
  return /* @__PURE__ */ c("div", { className: t.meter, "data-near": s.near || void 0, children: [
    /* @__PURE__ */ c("div", { className: t.meterHead, children: [
      /* @__PURE__ */ n("span", { id: a, children: e.label }),
      /* @__PURE__ */ n(Le, { show: s.near, className: t.nearBadge, children: /* @__PURE__ */ n(Oe, { tone: "warning", size: "sm", icon: /* @__PURE__ */ n(un, { size: 12 }), children: "Near limit" }) })
    ] }),
    /* @__PURE__ */ c("p", { className: t.meterValue, children: [
      /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: s.usedText, reduced: o, ...Q }) }),
      s.unit && /* @__PURE__ */ n("span", { className: t.meterUnit, children: s.unit }),
      /* @__PURE__ */ c("span", { className: t.meterOf, children: [
        "of ",
        /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: s.limitText, reduced: o, ...Q }) })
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
        children: /* @__PURE__ */ n(_i, { percent: Math.min(100, e.used / e.limit * 100), index: r })
      }
    ),
    /* @__PURE__ */ n(D, { className: t.meterCaption, text: s.caption })
  ] });
}
function vi({
  invoice: e,
  fresh: r,
  paying: a,
  download: o,
  money: s,
  reduced: d,
  onPay: u,
  onDownload: l,
  downloadRef: w
}) {
  const b = v(null);
  T(() => {
    const p = b.current;
    if (!p || !r || d) return;
    const f = new X(0, { ...P, eps: 0.05 });
    f.target = p.offsetHeight, p.style.height = "0px", p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const y = new le((C) => (f.step(C), p.style.height = f.resting ? "" : `${f.x}px`, !f.resting));
    return y.kick(), () => {
      y.stop(), p.style.height = "";
    };
  }, []);
  const _ = ae(e.date), h = gi[e.status], m = o === "done";
  return /* @__PURE__ */ n("li", { ref: b, className: t.invoice, children: /* @__PURE__ */ c("div", { className: t.invoiceRow, children: [
    /* @__PURE__ */ c("span", { className: t.invoiceText, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceTitle, children: e.title }),
      /* @__PURE__ */ n(D, { className: t.invoiceDetail, text: e.detail })
    ] }),
    /* @__PURE__ */ n("span", { className: t.invoiceAmount, children: s.exact(e.cents) }),
    /* @__PURE__ */ c("span", { className: t.invoiceMeta, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceDate, children: _ }),
      /* @__PURE__ */ n("span", { className: t.invoiceStatus, children: /* @__PURE__ */ n(Oe, { tone: h.tone, size: "sm", icon: h.icon(), children: h.label }) })
    ] }),
    /* @__PURE__ */ c("span", { className: t.invoiceActions, children: [
      u && /* @__PURE__ */ n(Le, { show: e.status === "failed", className: t.payNow, children: /* @__PURE__ */ n(R, { variant: "secondary", size: "sm", loading: a, "aria-label": `Pay ${s.exact(e.cents)} for ${e.title}`, onClick: u, children: "Pay now" }) }),
      l && /* @__PURE__ */ n(
        dn,
        {
          ref: w,
          variant: "ghost",
          size: "sm",
          loading: o === "busy",
          "aria-label": m ? `Invoice from ${_} downloaded` : `Download invoice from ${_}`,
          onClick: l,
          children: m ? /* @__PURE__ */ n(ce, { size: 16, className: t.done }) : /* @__PURE__ */ n(mn, { size: 16, strokeWidth: "var(--pui-icon-stroke, 2)" })
        }
      )
    ] })
  ] }) });
}
export {
  Fi as BillingOverview
};
