import "./billing-overview.css";
import "./pui-foundation.css";
import { jsxs as o, jsx as n } from "react/jsx-runtime";
import { g as sn } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useRef as N, useLayoutEffect as k, useContext as se, createContext as ln, useState as $, useEffect as oe, useId as dn } from "react";
import { Badge as Fe } from "./badge.js";
import { Button as I, IconButton as mn } from "./button.js";
import { Input as je } from "./input.js";
import { A as W } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as Oe, C as ce, A as un, D as pn } from "./chunks/icons-Cavk9mJX.js";
import { S as X, T as le } from "./chunks/spring-D7E6BJgv.js";
import { u as _n } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as hn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as fn } from "./segmented-control.js";
import { TextMorph as gn } from "./text-morph.js";
import { f as Re } from "./chunks/money-BgTXC9J_.js";
import { T as vn } from "./chunks/swap-HkFMuNJ0.js";
const yn = () => /* @__PURE__ */ o(Oe, { size: 12, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ n("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Nn = () => /* @__PURE__ */ o(Oe, { size: 12, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "M12 6v6h4" })
] }), xn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], wn = (e) => `${xn[e.getUTCMonth()]} ${e.getUTCDate()}`, ae = (e) => `${wn(e)}, ${e.getUTCFullYear()}`;
function bn(e) {
  return { whole: (i) => Re(i, e, 0), exact: (i) => Re(i / 100, e, 2) };
}
const $e = (e) => e.toLocaleString("en-US"), Be = (e, i) => i === "monthly" ? e.monthly : e.yearlyPerMonth, jn = (e, i, a) => i === "monthly" ? "Billed monthly" : `${a.whole(e.yearlyPerMonth * 12)} a year`, $n = (e, i, a) => i === "monthly" ? "Billed monthly" : `${a.whole(e.yearlyPerMonth * 12)} billed yearly`, kn = (e) => Math.max(0, ...e.map((i) => i.monthly > 0 ? Math.round((1 - i.yearlyPerMonth / i.monthly) * 100) : 0));
function ze(e, i) {
  const a = e.slice(e.findIndex((c) => c.id === i) + 1).find((c) => !c.unavailable);
  return a ? a.id : i;
}
function Tn(e, i, a, c) {
  const s = (l) => e.findIndex((v) => v.id === l), d = s(i.planId), m = s(a);
  return m > d ? "upgrade" : m < d ? "downgrade" : c !== i.period ? "switch" : "none";
}
function Cn(e, i, a) {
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
function Mn(e, { plan: i, period: a, quote: c }, s, d) {
  const m = e === "upgrade" ? `Upgraded to ${i.name}.` : e === "downgrade" ? `Moved to ${i.name}.` : `Switched to ${a} billing.`, l = d.exact(Math.abs(c.cents));
  return c.cents >= 0 ? `${m} ${l} charged to card ending ${s.last4}.` : `${m} ${l} credited to your next invoice.`;
}
const Dn = 0.9;
function Sn(e) {
  const i = e.unit ?? null, a = i ? ` ${i}` : "", c = e.usedText ?? $e(e.used), s = e.limitText ?? `${$e(e.limit)}${a}`, d = e.limit > 0 ? e.used / e.limit : 1, m = e.remaining ?? `${$e(Math.max(0, Math.round((e.limit - e.used) * 100) / 100))}${a} left`;
  return {
    usedText: c,
    limitText: s,
    unit: i,
    valueText: `${c}${a} of ${s} used`,
    caption: `${Math.round(d * 100)}% used · ${m}`,
    near: d >= Dn
  };
}
const O = (e) => e.replace(/\D/g, ""), An = (e) => O(e).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "), In = (e) => {
  const i = O(e).slice(0, 4);
  return i.length > 2 ? `${i.slice(0, 2)}/${i.slice(2)}` : i;
}, Rn = (e) => O(e).slice(0, 4);
function zn(e, i) {
  const a = {};
  O(e.number).length !== 16 && (a.number = "Enter all 16 digits");
  const c = /^(\d{2})\/(\d{2})$/.exec(e.expiry), s = c ? +c[1] : 0, d = c ? 2e3 + +c[2] : 0;
  !c || s < 1 || s > 12 ? a.expiry = "Use MM/YY, like 08/29" : (d < i.getFullYear() || d === i.getFullYear() && s < i.getMonth() + 1) && (a.expiry = "This card has expired");
  const m = O(e.code).length;
  return (m < 3 || m > 4) && (a.code = "Enter 3 or 4 digits"), a;
}
const B = { stiffness: 350, damping: 38 }, P = "cubic-bezier(0.22, 1, 0.36, 1)";
function Hn(e, i, a, c, s, d = "x") {
  const m = N(null), l = N({ selected: c, reduced: s });
  if (l.current = { selected: c, reduced: s }, !m.current) {
    const _ = new X(0, { ...B, eps: 0.01 }), h = new X(0, { ...B, eps: 0.01 }), u = new le((p) => (_.step(p), h.step(p), v(), !(_.resting && h.resting)));
    m.current = { pos: _, size: h, ticker: u, placed: !1 };
  }
  const v = () => {
    const _ = i.current, h = m.current;
    _ && (d === "x" ? (_.style.width = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateX(${h.pos.x}px)` : "none") : (_.style.height = `${h.size.x}px`, _.style.transform = h.pos.x ? `translateY(${h.pos.x}px)` : "none"));
  }, y = (_) => {
    const { selected: h, reduced: u } = l.current, p = e.current?.querySelectorAll(a)[h], f = m.current;
    if (!p) return;
    const x = d === "x" ? p.offsetLeft : p.offsetTop, T = d === "x" ? p.offsetWidth : p.offsetHeight;
    if (!_ || u || !f.placed) {
      f.pos.snap(x), f.size.snap(T), f.placed = !0, f.ticker.stop(), v();
      return;
    }
    f.pos.target = x, f.size.target = T, f.ticker.kick();
  };
  k(() => {
    y(!0);
  }), k(() => {
    const _ = e.current;
    if (!_) return;
    const h = new ResizeObserver(() => y(!1));
    h.observe(_);
    for (const u of _.querySelectorAll(a)) h.observe(u);
    return () => {
      h.disconnect(), m.current?.ticker.stop();
    };
  }, [e, a]);
}
const En = "_billing_mej01_2", qn = "_srOnly_mej01_40", Fn = "_panelNote_mej01_53", On = "_planFacts_mej01_54", Bn = "_pickerHead_mej01_55", Pn = "_optionCurrent_mej01_56", Ln = "_optionMeta_mej01_57", Un = "_optionBilled_mej01_58", Yn = "_quoteLabel_mej01_59", Vn = "_quoteDetail_mej01_60", Kn = "_cardMeta_mej01_61", Gn = "_meterCaption_mej01_62", Jn = "_invoiceDetail_mej01_63", Wn = "_header_mej01_71", Xn = "_top_mej01_91", Qn = "_panel_mej01_53", Zn = "_panelHead_mej01_109", et = "_num_mej01_130", nt = "_swap_mej01_137", tt = "_swapText_mej01_143", rt = "_swapOut_mej01_148", it = "_region_mej01_156", at = "_regionInner_mej01_163", ot = "_regionView_mej01_168", ct = "_regionLeaving_mej01_172", st = "_planLine_mej01_182", lt = "_planName_mej01_192", dt = "_planPrice_mej01_193", mt = "_per_mej01_209", ut = "_planSummary_mej01_216", pt = "_notice_mej01_235", _t = "_cardNotice_mej01_251", ht = "_picker_mej01_55", ft = "_options_mej01_284", gt = "_optionHighlight_mej01_295", vt = "_option_mej01_56", yt = "_radio_mej01_342", Nt = "_optionName_mej01_342", xt = "_optionAmount_mej01_342", wt = "_quote_mej01_59", bt = "_quoteText_mej01_429", jt = "_quoteAmount_mej01_439", $t = "_quoteActions_mej01_451", kt = "_formActions_mej01_452", Tt = "_cardRow_mej01_460", Ct = "_cardFace_mej01_468", Mt = "_cardTop_mej01_487", Dt = "_cardHolder_mej01_488", St = "_chip_mej01_501", At = "_cardBottom_mej01_526", It = "_cardNumber_mej01_537", Rt = "_cardExpiry_mej01_546", zt = "_digits_mej01_552", Ht = "_digit_mej01_552", Et = "_digitGhost_mej01_566", qt = "_cardDetails_mej01_572", Ft = "_cardTitle_mej01_584", Ot = "_cardForm_mej01_588", Bt = "_formRow_mej01_595", Pt = "_formFoot_mej01_602", Lt = "_meters_mej01_613", Ut = "_meter_mej01_62", Yt = "_meterHead_mej01_626", Vt = "_meterValue_mej01_635", Kt = "_meterUnit_mej01_647", Gt = "_meterOf_mej01_652", Jt = "_track_mej01_663", Wt = "_fill_mej01_672", Xt = "_nearBadge_mej01_689", Qt = "_payNow_mej01_690", Zt = "_recipient_mej01_721", er = "_avatar_mej01_730", nr = "_invoices_mej01_753", tr = "_emptyInvoices_mej01_759", rr = "_invoice_mej01_63", ir = "_invoiceRow_mej01_769", ar = "_invoiceText_mej01_781", or = "_invoiceTitle_mej01_787", cr = "_invoiceAmount_mej01_791", sr = "_invoiceMeta_mej01_798", lr = "_invoiceDate_mej01_802", dr = "_invoiceStatus_mej01_809", mr = "_invoiceActions_mej01_814", ur = "_done_mej01_823", t = {
  billing: En,
  srOnly: qn,
  panelNote: Fn,
  planFacts: On,
  pickerHead: Bn,
  optionCurrent: Pn,
  optionMeta: Ln,
  optionBilled: Un,
  quoteLabel: Yn,
  quoteDetail: Vn,
  cardMeta: Kn,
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
  per: mt,
  planSummary: ut,
  notice: pt,
  cardNotice: _t,
  picker: ht,
  options: ft,
  optionHighlight: gt,
  option: vt,
  radio: yt,
  optionName: Nt,
  optionAmount: xt,
  quote: wt,
  quoteText: bt,
  quoteAmount: jt,
  quoteActions: $t,
  formActions: kt,
  cardRow: Tt,
  cardFace: Ct,
  cardTop: Mt,
  cardHolder: Dt,
  chip: St,
  cardBottom: At,
  cardNumber: It,
  cardExpiry: Rt,
  digits: zt,
  digit: Ht,
  digitGhost: Et,
  cardDetails: qt,
  cardTitle: Ft,
  cardForm: Ot,
  formRow: Bt,
  formFoot: Pt,
  meters: Lt,
  meter: Ut,
  meterHead: Yt,
  meterValue: Vt,
  meterUnit: Kt,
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
  invoiceActions: mr,
  done: ur
}, Z = ln(!1), Pe = (...e) => e.filter(Boolean).join(" ");
function M({ text: e, className: i }) {
  return /* @__PURE__ */ n(
    vn,
    {
      text: e,
      reduced: se(Z),
      className: Pe(t.swap, i),
      textClassName: t.swapText,
      enter: (a) => a.animate([{ opacity: 0, transform: "translateY(0.35em)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: P }),
      exit: (a) => a.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-0.3em)" }], { duration: 150, easing: P, fill: "forwards" }).finished,
      ghostClassName: t.swapOut
    }
  );
}
function He({ view: e, children: i }) {
  const a = se(Z), c = N(a);
  c.current = a;
  const s = N(null), d = N(null), m = N(null), l = N(null), v = N(i), [y, _] = $({ view: e, n: 0, leaving: null });
  y.view !== e && _({ view: e, n: y.n + 1, leaving: a ? null : { node: v.current, n: y.n + 1 } }), k(() => {
    v.current = i;
  });
  const h = N(null);
  if (!h.current) {
    const p = new X(0, { ...B, eps: 0.01 }), f = new le((x) => (p.step(x), s.current && (s.current.style.height = `${p.x}px`), !p.resting));
    h.current = { spring: p, ticker: f };
  }
  k(() => {
    const p = s.current, f = d.current, x = h.current;
    if (!p || !f) return;
    x.spring.snap(f.offsetHeight), p.style.height = `${x.spring.x}px`;
    const T = new ResizeObserver(() => {
      const R = f.offsetHeight;
      if (!(Math.abs(R - x.spring.target) < 0.5)) {
        if (c.current) {
          x.ticker.stop(), x.spring.snap(R), p.style.height = `${R}px`;
          return;
        }
        x.spring.target = R, x.ticker.kick();
      }
    });
    return T.observe(f), () => {
      T.disconnect(), x.ticker.stop();
    };
  }, []);
  const { n: u } = y;
  return k(() => {
    if (!u || a) return;
    m.current?.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 260, delay: 50, easing: P, fill: "backwards" }
    );
    const p = l.current?.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-4px)" }
      ],
      { duration: 120, easing: P, fill: "forwards" }
    );
    p && (p.onfinish = () => _((f) => f.leaving?.n === u ? { ...f, leaving: null } : f));
  }, [u, a]), /* @__PURE__ */ n("div", { ref: s, className: t.region, children: /* @__PURE__ */ o("div", { ref: d, className: t.regionInner, children: [
    /* @__PURE__ */ n("div", { ref: m, className: t.regionView, children: i }, `in-${u}`),
    y.leaving && /* @__PURE__ */ n("div", { ref: l, className: Pe(t.regionView, t.regionLeaving), "aria-hidden": "true", inert: !0, children: y.leaving.node }, `out-${y.leaving.n}`)
  ] }) });
}
function Le({ show: e, className: i, exitMs: a = 160, children: c }) {
  const [s, d] = $(e), m = N(c);
  return e && (m.current = c), e && !s && d(!0), oe(() => {
    if (e) return;
    const l = setTimeout(() => d(!1), a);
    return () => clearTimeout(l);
  }, [e, a]), s ? /* @__PURE__ */ n("span", { className: i, "data-state": e ? "in" : "out", "aria-hidden": e ? void 0 : !0, inert: !e, children: m.current }) : null;
}
function pr({ percent: e, index: i }) {
  const a = se(Z), c = N(null), [s, d] = $(!1), m = N(null);
  if (!m.current) {
    const l = new X(0, { ...B, eps: 5e-3 }), v = new le((y) => (l.step(y), c.current && (c.current.style.translate = `${l.x - 100}% 0`), !l.resting));
    m.current = { spring: l, ticker: v, timer: 0 };
  }
  return oe(() => {
    const l = c.current?.parentElement;
    if (!l) return;
    const v = new IntersectionObserver(
      (y) => {
        y.some((_) => _.isIntersecting) && (d(!0), v.disconnect());
      },
      { threshold: 0.3 }
    );
    return v.observe(l), () => v.disconnect();
  }, []), k(() => {
    const l = m.current, v = s ? e : 0;
    if (a || !c.current) {
      l.ticker.stop(), l.spring.snap(v), c.current && (c.current.style.translate = `${v - 100}% 0`);
      return;
    }
    const y = l.spring.x === 0 && l.spring.target === 0 && v > 0;
    l.spring.target = v, window.clearTimeout(l.timer), y && i > 0 ? l.timer = window.setTimeout(() => l.ticker.kick(), i * 60) : l.ticker.kick();
  }, [s, e, a, i]), oe(
    () => () => {
      m.current?.ticker.stop(), window.clearTimeout(m.current?.timer);
    },
    []
  ), /* @__PURE__ */ n("span", { ref: c, className: t.fill });
}
function Ee({ text: e, offset: i = 0 }) {
  const a = se(Z), c = N([]), s = N(e);
  return k(() => {
    const d = s.current;
    if (s.current = e, d === e || a) return;
    let m = 0;
    [...e].forEach((l, v) => {
      const y = c.current[v];
      if (!y || d[v] === l) return;
      const _ = (i + m++) * 45, h = y.firstElementChild;
      if (d[v] !== void 0) {
        const u = document.createElement("span");
        u.className = t.digitGhost, u.textContent = d[v], y.appendChild(u), u.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "translateY(-0.7em)" }
          ],
          { duration: 160, delay: _, easing: P, fill: "both" }
        ).onfinish = () => u.remove();
      }
      h?.animate(
        [
          { opacity: 0, transform: "translateY(0.7em)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 280, delay: _ + 40, easing: P, fill: "backwards" }
      );
    });
  }, [e, a, i]), /* @__PURE__ */ n("span", { className: t.digits, children: [...e].map((d, m) => /* @__PURE__ */ n(
    "span",
    {
      className: t.digit,
      ref: (l) => {
        c.current[m] = l;
      },
      children: /* @__PURE__ */ n("span", { children: d })
    },
    m
  )) });
}
const _r = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" }
], qe = { number: "", expiry: "", code: "" }, hr = 2200, Q = { spring: B, blur: 0, spaces: "collapse" }, fr = {
  paid: { tone: "success", label: "Paid", icon: () => /* @__PURE__ */ n(ce, { size: 12 }) },
  failed: { tone: "danger", label: "Failed", icon: () => /* @__PURE__ */ n(yn, {}) },
  due: { tone: "warning", label: "Due", icon: () => /* @__PURE__ */ n(Nn, {}) }
};
function Hr({
  workspace: e,
  plans: i,
  subscription: a,
  usage: c,
  usagePeriod: s,
  card: d,
  invoices: m,
  recipient: l,
  period: v,
  defaultPeriod: y,
  onPeriodChange: _,
  quote: h,
  onChangePlan: u,
  onSaveCard: p,
  onPayInvoice: f,
  onDownloadInvoice: x,
  currency: T = "USD",
  className: R
}) {
  const j = dn(), z = hn(), D = bn(T), [H, Ue] = _n(v, y ?? a.period, _), [Ye, L] = $(""), [ee, de] = $("summary"), [ke, Te] = $(null), [me, ue] = $(() => ze(i, a.planId)), [U, pe] = $("none"), [Ve, Ke] = $(""), [Y, Ce] = $(qe), [_e, he] = $({}), [V, Ge] = $({}), fe = N(null), ge = N(null), ve = N([]), K = N({ number: null, expiry: null, code: null }), ye = N(/* @__PURE__ */ new Map()), C = N(null);
  k(() => {
    const r = C.current;
    r && (C.current = null, r()?.focus({ preventScroll: !0 }));
  });
  const Ne = N(null);
  k(() => {
    Ne.current = new Set(m.map((r) => r.id));
  });
  const ne = N(!0), xe = N(/* @__PURE__ */ new Set());
  oe(() => {
    ne.current = !0;
    const r = xe.current;
    return () => {
      ne.current = !1;
      for (const g of r) clearTimeout(g);
      r.clear();
    };
  }, []);
  const Je = (r, g) => {
    const w = window.setTimeout(() => {
      xe.current.delete(w), g();
    }, r);
    xe.current.add(w);
  }, S = (r, g) => Ge((w) => {
    const b = { ...w };
    return g ? b[r] = g : delete b[r], b;
  }), we = N(/* @__PURE__ */ new Set()), te = async (r, g, w, b) => {
    if (!we.current.has(r)) {
      we.current.add(r), S(r, "busy");
      try {
        await g(), ne.current && w();
      } catch {
        ne.current && (S(r, null), b?.());
      } finally {
        we.current.delete(r);
      }
    }
  }, E = i.find((r) => r.id === a.planId) ?? i[0], re = i.find((r) => r.id === me) ?? E, G = Tn(i, a, re.id, H), q = !h || ee !== "picker" ? null : G === "none" ? { cents: 0, detail: "This is your current plan" } : h(re.id, H), F = V.confirm === "busy", ie = V.save === "busy", Me = i.findIndex((r) => r.id === E.id) === i.length - 1, De = kn(i), We = () => {
    ue(ze(i, a.planId)), Te(null), de("picker"), C.current = () => ve.current.find((r) => r?.getAttribute("aria-checked") === "true");
  }, Se = () => {
    de("summary"), C.current = () => fe.current;
  }, Xe = () => {
    if (!u || !q || F || G === "none") return;
    const r = { plan: re, period: H, quote: q }, g = G;
    te(
      "confirm",
      () => u(r),
      () => {
        const w = Mn(g, r, d, D);
        Te(w), L(w), de("summary"), S("confirm", null), C.current = () => fe.current;
      }
    );
  }, Qe = (r) => {
    r.key !== "Escape" || ee !== "picker" || F || (r.preventDefault(), Se());
  }, Ze = (r) => {
    const g = i.filter((J) => !J.unavailable), w = g.findIndex((J) => J.id === me), b = sn(r, w, g.length, !0);
    if (b < 0) return;
    r.preventDefault();
    const A = g[b].id;
    ue(A), ve.current[i.findIndex((J) => J.id === A)]?.focus();
  }, en = () => {
    Ce(qe), he({}), pe("form"), C.current = () => K.current.number;
  }, Ae = () => {
    pe("none"), C.current = () => ge.current;
  }, be = (r, g) => (w) => {
    Ce((b) => ({ ...b, [r]: g(w) })), he((b) => ({ ...b, [r]: void 0 }));
  }, nn = (r) => {
    if (r.preventDefault(), !p || ie) return;
    const g = zn(Y, /* @__PURE__ */ new Date());
    he(g);
    const w = ["number", "expiry", "code"].find((A) => g[A]);
    if (w) {
      K.current[w]?.focus();
      return;
    }
    const b = Y;
    te(
      "save",
      () => p(b),
      () => {
        const A = `Card ending ${O(b.number).slice(-4)} saved. Renewals and retries now use it.`;
        Ke(A), L(A), pe("notice"), S("save", null), C.current = () => ge.current;
      },
      () => L("The card was not saved.")
    );
  }, tn = (r) => {
    r.key !== "Escape" || U !== "form" || ie || (r.preventDefault(), Ae());
  }, rn = (r) => {
    if (!f) return;
    const g = `pay:${r.id}`, w = d.last4;
    te(
      g,
      () => f(r),
      () => {
        L(`${D.exact(r.cents)} invoice from ${ae(r.date)} paid with card ending ${w}.`), S(g, null), C.current = () => ye.current.get(r.id);
      }
    );
  }, an = (r) => {
    if (!x) return;
    const g = `download:${r.id}`;
    V[g] || te(
      g,
      () => x(r),
      () => {
        L(`Invoice from ${ae(r.date)} downloaded.`), S(g, "done"), Je(hr, () => S(g, null));
      }
    );
  }, on = /* @__PURE__ */ o("div", { className: t.planSummary, children: [
    /* @__PURE__ */ o("div", { className: t.planFacts, children: [
      /* @__PURE__ */ o("p", { children: [
        "Renews ",
        ae(a.renews)
      ] }),
      /* @__PURE__ */ n("span", { children: E.limits })
    ] }),
    u && /* @__PURE__ */ n(I, { ref: fe, size: "sm", variant: Me ? "secondary" : "primary", onClick: We, children: Me ? "Change plan" : "Upgrade" }),
    ke && /* @__PURE__ */ o("p", { className: t.notice, children: [
      /* @__PURE__ */ n(ce, { size: 14 }),
      ke
    ] })
  ] }), Ie = q && /* @__PURE__ */ o("div", { className: t.picker, children: [
    /* @__PURE__ */ o("div", { className: t.pickerHead, children: [
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ n("h4", { id: `${j}-picker`, children: "Change plan" }),
        De > 0 && /* @__PURE__ */ o("p", { children: [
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
          value: H,
          onValueChange: (r) => !F && Ue(r)
        }
      )
    ] }),
    /* @__PURE__ */ n(
      gr,
      {
        labelledBy: `${j}-picker`,
        plans: i,
        current: a.planId,
        pick: me,
        period: H,
        money: D,
        reduced: z,
        radios: ve,
        onPick: (r) => !F && ue(r),
        onKeyDown: Ze
      }
    ),
    /* @__PURE__ */ o("div", { className: t.quote, children: [
      /* @__PURE__ */ o("div", { className: t.quoteText, "aria-live": "polite", children: [
        /* @__PURE__ */ n(M, { className: t.quoteLabel, text: q.cents < 0 ? "Credit to next invoice" : "Due today" }),
        /* @__PURE__ */ n("span", { className: t.quoteAmount, children: /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: D.exact(Math.abs(q.cents)), reduced: z, ...Q }) }) }),
        /* @__PURE__ */ n(M, { className: t.quoteDetail, text: q.detail })
      ] }),
      /* @__PURE__ */ o("div", { className: t.quoteActions, children: [
        /* @__PURE__ */ n(I, { variant: "ghost", size: "sm", disabled: F, onClick: Se, children: "Cancel" }),
        /* @__PURE__ */ n(I, { variant: "primary", size: "sm", loading: F, disabled: G === "none", onClick: Xe, children: Cn(G, re, H) })
      ] })
    ] })
  ] }), cn = /* @__PURE__ */ o("form", { className: t.cardForm, noValidate: !0, "aria-label": "New card", onSubmit: nn, children: [
    /* @__PURE__ */ n(
      je,
      {
        ref: (r) => {
          K.current.number = r;
        },
        label: "Card number",
        inputMode: "numeric",
        autoComplete: "cc-number",
        placeholder: "1234 1234 1234 1234",
        value: Y.number,
        error: _e.number,
        onChange: (r) => be("number", An)(r.target.value)
      }
    ),
    /* @__PURE__ */ o("div", { className: t.formRow, children: [
      /* @__PURE__ */ n(
        je,
        {
          ref: (r) => {
            K.current.expiry = r;
          },
          label: "Expiry",
          inputMode: "numeric",
          autoComplete: "cc-exp",
          placeholder: "MM/YY",
          value: Y.expiry,
          error: _e.expiry,
          onChange: (r) => be("expiry", In)(r.target.value)
        }
      ),
      /* @__PURE__ */ n(
        je,
        {
          ref: (r) => {
            K.current.code = r;
          },
          label: "Security code",
          inputMode: "numeric",
          autoComplete: "cc-csc",
          placeholder: "123",
          value: Y.code,
          error: _e.code,
          onChange: (r) => be("code", Rn)(r.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ n("div", { className: t.formFoot, children: /* @__PURE__ */ o("div", { className: t.formActions, children: [
      /* @__PURE__ */ n(I, { variant: "ghost", size: "sm", disabled: ie, onClick: Ae, children: "Cancel" }),
      /* @__PURE__ */ n(I, { variant: "primary", size: "sm", type: "submit", loading: ie, children: "Save card" })
    ] }) })
  ] });
  return /* @__PURE__ */ n(Z.Provider, { value: z, children: /* @__PURE__ */ o("section", { className: [t.billing, R].filter(Boolean).join(" "), "aria-labelledby": `${j}-title`, "data-part": "billing", children: [
    /* @__PURE__ */ o("header", { className: t.header, children: [
      /* @__PURE__ */ n("h2", { id: `${j}-title`, children: "Billing" }),
      /* @__PURE__ */ o("p", { children: [
        e,
        " workspace"
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: t.top, children: [
      /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${j}-plan`, onKeyDown: Qe, children: [
        /* @__PURE__ */ o("div", { className: t.panelHead, children: [
          /* @__PURE__ */ n("h3", { id: `${j}-plan`, children: "Current plan" }),
          /* @__PURE__ */ n(M, { className: t.panelNote, text: $n(E, a.period, D) })
        ] }),
        /* @__PURE__ */ o("div", { className: t.planLine, children: [
          /* @__PURE__ */ n("span", { className: t.planName, children: /* @__PURE__ */ n(gn, { children: E.name }) }),
          /* @__PURE__ */ o("span", { className: t.planPrice, children: [
            /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: D.whole(Be(E, a.period)), reduced: z, ...Q }) }),
            /* @__PURE__ */ n("span", { className: t.per, children: "/ month" })
          ] })
        ] }),
        /* @__PURE__ */ n(He, { view: ee, children: ee === "picker" && Ie ? Ie : on })
      ] }),
      /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${j}-payment`, onKeyDown: tn, children: [
        /* @__PURE__ */ n("div", { className: t.panelHead, children: /* @__PURE__ */ n("h3", { id: `${j}-payment`, children: "Payment method" }) }),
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
                /* @__PURE__ */ n(Ee, { text: d.last4 })
              ] }),
              /* @__PURE__ */ n("span", { className: t.cardExpiry, children: /* @__PURE__ */ n(Ee, { text: d.expiry, offset: d.last4.length }) })
            ] })
          ] }),
          /* @__PURE__ */ o("div", { className: t.cardDetails, children: [
            /* @__PURE__ */ n(M, { className: t.cardTitle, text: `Card ending ${d.last4}` }),
            /* @__PURE__ */ n(M, { className: t.cardMeta, text: `Expires ${d.expiry}` }),
            p && /* @__PURE__ */ n(I, { ref: ge, variant: "secondary", size: "sm", disabled: U === "form", onClick: en, children: "Update" })
          ] })
        ] }),
        /* @__PURE__ */ n(He, { view: U, children: U === "form" ? cn : U === "notice" ? /* @__PURE__ */ o("p", { className: `${t.notice} ${t.cardNotice}`, children: [
          /* @__PURE__ */ n(ce, { size: 14 }),
          Ve
        ] }) : null })
      ] })
    ] }),
    /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${j}-usage`, children: [
      /* @__PURE__ */ o("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${j}-usage`, children: "Usage this period" }),
        s && /* @__PURE__ */ n("span", { className: t.panelNote, children: s })
      ] }),
      /* @__PURE__ */ n("div", { className: t.meters, children: c.map((r, g) => /* @__PURE__ */ n(vr, { meter: r, index: g, labelId: `${j}-${r.id}-label`, reduced: z }, r.id)) })
    ] }),
    /* @__PURE__ */ o("section", { className: t.panel, "aria-labelledby": `${j}-invoices`, children: [
      /* @__PURE__ */ o("div", { className: t.panelHead, children: [
        /* @__PURE__ */ n("h3", { id: `${j}-invoices`, children: "Invoices" }),
        l && /* @__PURE__ */ o("span", { className: t.recipient, children: [
          l.avatar && /* @__PURE__ */ n("span", { className: t.avatar, role: "img", "aria-label": l.name, children: /* @__PURE__ */ n("img", { alt: "", src: l.avatar, loading: "lazy", decoding: "async" }) }),
          "Sent to ",
          l.name
        ] })
      ] }),
      m.length === 0 ? /* @__PURE__ */ n("p", { className: t.emptyInvoices, children: "No invoices yet" }) : /* @__PURE__ */ n("ul", { className: t.invoices, children: m.map((r) => /* @__PURE__ */ n(
        yr,
        {
          invoice: r,
          fresh: Ne.current !== null && !Ne.current.has(r.id),
          paying: V[`pay:${r.id}`] === "busy",
          download: V[`download:${r.id}`],
          money: D,
          reduced: z,
          onPay: f && (() => rn(r)),
          onDownload: x && (() => an(r)),
          downloadRef: (g) => {
            g ? ye.current.set(r.id, g) : ye.current.delete(r.id);
          }
        },
        r.id
      )) })
    ] }),
    /* @__PURE__ */ n("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: Ye })
  ] }) });
}
function gr({
  labelledBy: e,
  plans: i,
  current: a,
  pick: c,
  period: s,
  money: d,
  reduced: m,
  radios: l,
  onPick: v,
  onKeyDown: y
}) {
  const _ = N(null), h = N(null);
  return Hn(_, h, '[role="radio"]', i.findIndex((u) => u.id === c), m, "y"), /* @__PURE__ */ o("div", { ref: _, className: t.options, role: "radiogroup", "aria-labelledby": e, children: [
    /* @__PURE__ */ n("span", { ref: h, className: t.optionHighlight, "aria-hidden": "true" }),
    i.map((u, p) => {
      const f = u.id === c;
      return /* @__PURE__ */ o(
        "button",
        {
          ref: (x) => {
            l.current[p] = x;
          },
          type: "button",
          role: "radio",
          "aria-checked": f,
          disabled: !!u.unavailable,
          tabIndex: f ? 0 : -1,
          className: t.option,
          onClick: () => v(u.id),
          onKeyDown: y,
          children: [
            /* @__PURE__ */ n("span", { className: t.radio, "aria-hidden": "true" }),
            /* @__PURE__ */ o("span", { className: t.optionName, children: [
              u.name,
              u.id === a && /* @__PURE__ */ n("span", { className: t.optionCurrent, children: "Current" })
            ] }),
            /* @__PURE__ */ n("span", { className: t.optionMeta, children: u.unavailable ?? u.limits }),
            /* @__PURE__ */ o("span", { className: t.optionAmount, children: [
              /* @__PURE__ */ n("span", { className: t.num, children: /* @__PURE__ */ n(W, { value: d.whole(Be(u, s)), reduced: m, ...Q }) }),
              /* @__PURE__ */ n("span", { className: t.per, children: "/mo" })
            ] }),
            /* @__PURE__ */ n(M, { className: t.optionBilled, text: jn(u, s, d) })
          ]
        },
        u.id
      );
    })
  ] });
}
function vr({ meter: e, index: i, labelId: a, reduced: c }) {
  const s = Sn(e);
  return /* @__PURE__ */ o("div", { className: t.meter, "data-near": s.near || void 0, children: [
    /* @__PURE__ */ o("div", { className: t.meterHead, children: [
      /* @__PURE__ */ n("span", { id: a, children: e.label }),
      /* @__PURE__ */ n(Le, { show: s.near, className: t.nearBadge, children: /* @__PURE__ */ n(Fe, { tone: "warning", size: "sm", icon: /* @__PURE__ */ n(un, { size: 12 }), children: "Near limit" }) })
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
    /* @__PURE__ */ n(M, { className: t.meterCaption, text: s.caption })
  ] });
}
function yr({
  invoice: e,
  fresh: i,
  paying: a,
  download: c,
  money: s,
  reduced: d,
  onPay: m,
  onDownload: l,
  downloadRef: v
}) {
  const y = N(null);
  k(() => {
    const p = y.current;
    if (!p || !i || d) return;
    const f = new X(0, { ...B, eps: 0.05 });
    f.target = p.offsetHeight, p.style.height = "0px", p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const x = new le((T) => (f.step(T), p.style.height = f.resting ? "" : `${f.x}px`, !f.resting));
    return x.kick(), () => {
      x.stop(), p.style.height = "";
    };
  }, []);
  const _ = ae(e.date), h = fr[e.status], u = c === "done";
  return /* @__PURE__ */ n("li", { ref: y, className: t.invoice, children: /* @__PURE__ */ o("div", { className: t.invoiceRow, children: [
    /* @__PURE__ */ o("span", { className: t.invoiceText, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceTitle, children: e.title }),
      /* @__PURE__ */ n(M, { className: t.invoiceDetail, text: e.detail })
    ] }),
    /* @__PURE__ */ n("span", { className: t.invoiceAmount, children: s.exact(e.cents) }),
    /* @__PURE__ */ o("span", { className: t.invoiceMeta, children: [
      /* @__PURE__ */ n("span", { className: t.invoiceDate, children: _ }),
      /* @__PURE__ */ n("span", { className: t.invoiceStatus, children: /* @__PURE__ */ n(Fe, { tone: h.tone, size: "sm", icon: h.icon(), children: h.label }) })
    ] }),
    /* @__PURE__ */ o("span", { className: t.invoiceActions, children: [
      m && /* @__PURE__ */ n(Le, { show: e.status === "failed", className: t.payNow, children: /* @__PURE__ */ n(I, { variant: "secondary", size: "sm", loading: a, "aria-label": `Pay ${s.exact(e.cents)} for ${e.title}`, onClick: m, children: "Pay now" }) }),
      l && /* @__PURE__ */ n(
        mn,
        {
          ref: v,
          variant: "ghost",
          size: "sm",
          loading: c === "busy",
          "aria-label": u ? `Invoice from ${_} downloaded` : `Download invoice from ${_}`,
          onClick: l,
          children: u ? /* @__PURE__ */ n(ce, { size: 16, className: t.done }) : /* @__PURE__ */ n(pn, { size: 16, strokeWidth: 1.75 })
        }
      )
    ] })
  ] }) });
}
export {
  Hr as BillingOverview
};
