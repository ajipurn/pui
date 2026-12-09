import "./billing-overview.css";
import { jsxs as g, jsx as t, Fragment as yt } from "react/jsx-runtime";
import { useState as C, useEffect as ne, useRef as w, useLayoutEffect as T, forwardRef as _t, useContext as Q, createContext as wt, useId as Se } from "react";
const bt = 38, Ge = 1 / 240;
class X {
  constructor(n, s = 0.01) {
    this.x = n, this.eps = s, this.target = n;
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
    for (let s = Math.min(n, 0.064); s > 1e-9; s -= Ge) {
      const c = Math.min(Ge, s);
      this.v += (-350 * (this.x - this.target) - bt * this.v) * c, this.x += this.v * c;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class se {
  constructor(n) {
    this.frame = n;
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
  run = (n) => {
    const s = Math.max(0, (n - this.last) / 1e3);
    this.last = n, this.raf = 0, this.frame(s) && (this.raf = requestAnimationFrame(this.run));
  };
}
const S = "cubic-bezier(0.22, 1, 0.36, 1)", Ie = "(prefers-reduced-motion: reduce)";
function We() {
  const [e, n] = C(() => typeof matchMedia == "function" && matchMedia(Ie).matches);
  return ne(() => {
    const s = matchMedia(Ie), c = () => n(s.matches);
    return c(), s.addEventListener("change", c), () => s.removeEventListener("change", c);
  }, []), e;
}
function Me(e) {
  const n = w(e);
  return n.current = e, n;
}
function je(e, n, s, c, h, m = "x") {
  const i = w(null), p = Me({ selected: c, reduced: h });
  if (!i.current) {
    const a = new X(0), l = new X(0), d = new se((y) => (a.step(y), l.step(y), f(), !(a.resting && l.resting)));
    i.current = { pos: a, size: l, ticker: d, placed: !1 };
  }
  const f = () => {
    const a = n.current, l = i.current;
    a && (m === "x" ? (a.style.width = `${l.size.x}px`, a.style.transform = l.pos.x ? `translateX(${l.pos.x}px)` : "none") : (a.style.height = `${l.size.x}px`, a.style.transform = l.pos.x ? `translateY(${l.pos.x}px)` : "none"));
  }, r = (a) => {
    const { selected: l, reduced: d } = p.current, y = e.current?.querySelectorAll(s)[l], _ = i.current;
    if (!y) return;
    const v = m === "x" ? y.offsetLeft : y.offsetTop, k = m === "x" ? y.offsetWidth : y.offsetHeight;
    if (!a || d || !_.placed) {
      _.pos.snap(v), _.size.snap(k), _.placed = !0, _.ticker.stop(), f();
      return;
    }
    _.pos.target = v, _.size.target = k, _.ticker.kick();
  };
  T(() => {
    r(!0);
  }), T(() => {
    const a = e.current;
    if (!a) return;
    const l = new ResizeObserver(() => r(!1));
    l.observe(a);
    for (const d of a.querySelectorAll(s)) l.observe(d);
    return () => {
      l.disconnect(), i.current?.ticker.stop();
    };
  }, [e, s]);
}
const vt = "_counter_19o41_1", xt = "_value_19o41_6", Nt = "_symbol_19o41_12", $t = "_column_19o41_18", kt = "_sizer_19o41_26", zt = "_glyph_19o41_30", Ct = "_next_19o41_36", Tt = "_srOnly_19o41_40", L = {
  counter: vt,
  value: xt,
  symbol: Nt,
  column: $t,
  sizer: kt,
  glyph: zt,
  next: Ct,
  srOnly: Tt
}, St = /^([^\d]*)(\d[\d,]*)(?:\.(\d+))?(.*)$/;
function Pe(e) {
  const n = St.exec(e);
  if (!n) return [{ key: "text", digit: !1, char: e }];
  const [, s, c, h = "", m] = n, i = c.replace(/,/g, ""), p = [];
  return s && p.push({ key: "prefix", digit: !1, char: s }), [...i].forEach((f, r) => {
    const a = i.length - 1 - r;
    p.push({ key: `i${a}`, digit: !0, char: f }), c.includes(",") && a > 0 && a % 3 === 0 && p.push({ key: `c${a}`, digit: !1, char: "," });
  }), h && p.push({ key: "dot", digit: !1, char: "." }), [...h].forEach((f, r) => p.push({ key: `f${r}`, digit: !0, char: f })), m && p.push({ key: "suffix", digit: !1, char: m }), p;
}
const Oe = (e) => parseFloat(e.replace(/[^\d.-]/g, "")) || 0;
function Mt(e, n) {
  const s = Pe(e), c = Pe(n), h = (d, y) => {
    const _ = d.find((v) => v.key === y);
    return _ ? +_.char : null;
  }, m = (d) => c.find((y) => y.key === d) ?? s.find((y) => y.key === d), i = (d, y) => d.filter((_) => _.digit && _.key[0] === y).length, p = Math.max(i(s, "i"), i(c, "i")), f = Math.max(i(s, "f"), i(c, "f")), r = [], a = (d) => {
    const y = m(d);
    y && r.push({ ...y, from: null, to: null });
  }, l = (d) => {
    const y = h(s, d), _ = h(c, d);
    r.push({ key: d, digit: !0, char: String(_ ?? y), from: y, to: _ });
  };
  a("text"), a("prefix");
  for (let d = p - 1; d >= 0; d--)
    l(`i${d}`), a(`c${d}`);
  f && a("dot");
  for (let d = 0; d < f; d++) l(`f${d}`);
  return a("suffix"), r;
}
const Ee = (e) => String((e % 10 + 10) % 10);
function le({ value: e, reduced: n }) {
  const [s, c] = C(e), h = Mt(s, e), m = w(/* @__PURE__ */ new Map()), i = w(() => {
  }), p = w(() => {
  }), f = w(null);
  if (!f.current) {
    const r = new X(1, 5e-4), a = new se((l) => (r.step(l), i.current(), r.resting ? (p.current(), !1) : !0));
    f.current = { p: r, ticker: a };
  }
  return i.current = () => {
    const r = f.current.p.x, a = Oe(e) >= Oe(s);
    for (const l of h) {
      const d = m.current.get(l.key);
      if (!d || !l.digit) continue;
      const [y, _, v] = d.children;
      if (l.from === null || l.to === null) {
        const M = l.from === null ? r : 1 - r;
        _.textContent = String(l.to ?? l.from), v.textContent = "", d.style.width = M < 1 ? `${y.offsetWidth * M}px` : "", d.style.opacity = M < 1 ? String(M * M) : "";
        continue;
      }
      let k = l.to;
      a && k < l.from && (k += 10), !a && k > l.from && (k -= 10);
      const D = l.from + (k - l.from) * r, F = Math.floor(D + 1e-9), I = Math.min(1, Math.max(0, D - F));
      if (_.textContent = Ee(F), v.textContent = I > 0 ? Ee(F + 1) : "", I === 0) {
        _.style.cssText = v.style.cssText = "";
        continue;
      }
      _.style.cssText = `transform: translateY(${-I}em); opacity: ${1 - I}`, v.style.cssText = `transform: translateY(${1 - I}em); opacity: ${I}`;
    }
  }, p.current = () => {
    s !== e && c(e);
  }, T(() => {
    const r = f.current;
    if (s === e) {
      r.ticker.stop(), r.p.snap(1), i.current();
      return;
    }
    if (n) {
      c(e);
      return;
    }
    r.p.snap(0), r.p.target = 1, i.current(), r.ticker.kick();
  }, [s, e, n]), T(() => () => f.current?.ticker.stop(), []), /* @__PURE__ */ g("span", { className: L.counter, children: [
    /* @__PURE__ */ t("span", { className: L.srOnly, children: e }),
    /* @__PURE__ */ t("span", { className: L.value, "aria-hidden": "true", children: h.map(
      (r) => r.digit ? /* @__PURE__ */ g(
        "span",
        {
          className: L.column,
          ref: (a) => {
            a ? m.current.set(r.key, a) : m.current.delete(r.key);
          },
          children: [
            /* @__PURE__ */ t("span", { className: L.sizer, children: "0" }),
            /* @__PURE__ */ t("span", { className: L.glyph }),
            /* @__PURE__ */ t("span", { className: `${L.glyph} ${L.next}` })
          ]
        },
        r.key
      ) : /* @__PURE__ */ t("span", { className: L.symbol, children: r.char }, r.key)
    ) })
  ] });
}
const K = [
  { id: "starter", name: "Starter", monthly: 49, yearlyPerMonth: 39, seats: 5, apiCalls: 1e5, storageGb: 10 },
  { id: "growth", name: "Growth", monthly: 199, yearlyPerMonth: 159, seats: 15, apiCalls: 1e6, storageGb: 100 },
  { id: "scale", name: "Scale", monthly: 499, yearlyPerMonth: 399, seats: 50, apiCalls: 5e6, storageGb: 500 }
], pe = (e) => K.find((n) => n.id === e), ee = (e) => K.findIndex((n) => n.id === e), Fe = "Fieldnote Labs", Re = "Emma Collins", U = { seats: 12, apiCalls: 912480, storageGb: 38.4 }, H = q(2026, 9, 22), Be = { start: q(2026, 9, 14), end: q(2026, 10, 13) }, At = { plan: "growth", period: "monthly", start: q(2026, 9, 14), renews: q(2026, 10, 14) }, Dt = { last4: "7719", expiry: "04/28" }, Ut = [
  { id: "inv-0914", date: q(2026, 9, 14), title: "Growth plan", detail: "Sep 14 – Oct 13", cents: 19900, status: "paid" },
  { id: "inv-0903", date: q(2026, 9, 3), title: "Log retention add-on", detail: "Card declined by the bank", cents: 3600, status: "failed" },
  { id: "inv-0828", date: q(2026, 8, 28), title: "Onboarding workshop", detail: "Bank transfer, due Sep 27", cents: 6e4, status: "due" },
  { id: "inv-0814", date: q(2026, 8, 14), title: "Growth plan", detail: "Aug 14 – Sep 13", cents: 19900, status: "paid" }
];
function q(e, n, s) {
  return new Date(Date.UTC(e, n - 1, s));
}
const Je = 864e5, Le = (e, n) => Math.round((n.getTime() - e.getTime()) / Je), Gt = (e, n) => new Date(e.getTime() + n * Je), It = (e, n) => n === "monthly" ? new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth() + 1, e.getUTCDate())) : new Date(Date.UTC(e.getUTCFullYear() + 1, e.getUTCMonth(), e.getUTCDate())), Pt = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], we = (e) => `${Pt[e.getUTCMonth()]} ${e.getUTCDate()}`, te = (e) => `${we(e)}, ${e.getUTCFullYear()}`, Xe = (e, n) => `${we(e)} – ${e.getUTCFullYear() === n.getUTCFullYear() ? we(n) : te(n)}`, Ot = Xe(Be.start, Be.end), Et = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }), Ft = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }), ve = (e) => Et.format(e), oe = (e) => Ft.format(e / 100), ge = (e) => e.toLocaleString("en-US"), Qe = (e, n) => n === "monthly" ? e.monthly : e.yearlyPerMonth, ye = (e, n) => (n === "monthly" ? e.monthly : e.yearlyPerMonth * 12) * 100, Ze = (e) => `${e.seats} seats · ${et(e.apiCalls)} API calls · ${e.storageGb} GB`, et = (e) => e >= 1e6 ? `${e / 1e6}M` : e >= 1e3 ? `${e / 1e3}K` : String(e), Rt = (e, n) => n === "monthly" ? "Billed monthly" : `${ve(e.yearlyPerMonth * 12)} a year`, Bt = (e) => e.period === "monthly" ? "Billed monthly" : `${ve(pe(e.plan).yearlyPerMonth * 12)} billed yearly`, tt = (e) => U.seats > e.seats ? `${U.seats} seats in use, ${e.name} allows ${e.seats}` : null;
function qe(e) {
  const n = K[ee(e) + 1];
  return n ? n.id : e;
}
const He = (e) => ee(e) === K.length - 1;
function Lt(e, n, s) {
  const c = pe(e.plan), h = pe(n), m = ee(n) > ee(e.plan) ? "upgrade" : ee(n) < ee(e.plan) ? "downgrade" : s !== e.period ? "switch" : "none", i = m === "none" ? "Current plan" : m === "upgrade" ? `Upgrade to ${h.name}` : m === "downgrade" ? `Move to ${h.name}` : `Switch to ${s}`;
  if (m === "none") return { change: m, cents: 0, label: "Due today", detail: "This is your current plan", action: i, renews: null, credit: 0 };
  const p = Le(H, e.renews), f = Le(e.start, e.renews);
  let r, a, l = null, d = 0;
  return s === e.period ? (r = Math.round((ye(h, s) - ye(c, s)) * p / f), a = `Prorated for ${p} days`) : (d = Math.round(ye(c, e.period) * p / f), r = ye(h, s) - d, l = It(H, s), a = `Renews ${te(l)} · ${oe(d)} credited`), { change: m, cents: r, label: r < 0 ? "Credit to next invoice" : "Due today", detail: a, action: i, renews: l, credit: d };
}
function qt(e, n, s, c, h, m) {
  const i = pe(n), p = c.renews ? { plan: n, period: s, start: H, renews: c.renews } : { ...e, plan: n }, f = c.change === "upgrade" ? `Upgraded to ${i.name}.` : c.change === "downgrade" ? `Moved to ${i.name}.` : `Switched to ${s} billing.`, r = oe(Math.abs(c.cents)), a = c.cents >= 0 ? `${f} ${r} charged to card ending ${h.last4}.` : `${f} ${r} credited to your next invoice.`, l = c.renews ? s === "yearly" ? "Yearly" : "Monthly" : "Prorated", d = c.cents > 0 ? {
    id: `inv-new-${m}`,
    date: H,
    title: `${i.name} plan`,
    detail: `${l}, ${Xe(H, Gt(p.renews, -1))}`,
    cents: c.cents,
    status: "paid"
  } : null;
  return { sub: p, invoice: d, message: a };
}
const Ht = 0.9;
function Yt(e) {
  const n = (c, h, m, i, p, f) => ({
    id: c,
    label: h,
    used: m,
    limit: i,
    ...p,
    caption: `${Math.round(m / i * 100)}% used · ${f}`,
    near: m / i >= Ht
  }), s = Math.round((e.storageGb - U.storageGb) * 10) / 10;
  return [
    n("seats", "Seats", U.seats, e.seats, { usedText: String(U.seats), unit: null, limitText: String(e.seats), valueText: `${U.seats} of ${e.seats} seats used` }, `${e.seats - U.seats} seats left`),
    n(
      "apiCalls",
      "API calls",
      U.apiCalls,
      e.apiCalls,
      { usedText: ge(U.apiCalls), unit: null, limitText: et(e.apiCalls), valueText: `${ge(U.apiCalls)} of ${ge(e.apiCalls)} API calls used` },
      `${ge(e.apiCalls - U.apiCalls)} calls left`
    ),
    n(
      "storage",
      "Storage",
      U.storageGb,
      e.storageGb,
      { usedText: String(U.storageGb), unit: "GB", limitText: `${e.storageGb} GB`, valueText: `${U.storageGb} of ${e.storageGb} GB used` },
      `${s} GB left`
    )
  ];
}
const de = (e) => e.replace(/\D/g, ""), Vt = (e) => de(e).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "), Kt = (e) => {
  const n = de(e).slice(0, 4);
  return n.length > 2 ? `${n.slice(0, 2)}/${n.slice(2)}` : n;
}, Wt = (e) => de(e).slice(0, 4);
function jt(e) {
  const n = {};
  de(e.number).length !== 16 && (n.number = "Enter all 16 digits");
  const s = /^(\d{2})\/(\d{2})$/.exec(e.expiry), c = s ? +s[1] : 0;
  !s || c < 1 || c > 12 ? n.expiry = "Use MM/YY, like 08/29" : (2e3 + +s[2] < H.getUTCFullYear() || 2e3 + +s[2] === H.getUTCFullYear() && c < H.getUTCMonth() + 1) && (n.expiry = "This card has expired");
  const h = de(e.code).length;
  return (h < 3 || h > 4) && (n.code = "Enter 3 or 4 digits"), n;
}
const Jt = "_button_1bq1i_2", Xt = "_sm_1bq1i_27", Qt = "_primary_1bq1i_37", Zt = "_secondary_1bq1i_43", en = "_ghost_1bq1i_49", tn = "_labelSlot_1bq1i_100", nn = "_loadingLabel_1bq1i_109", on = "_labelContent_1bq1i_113", sn = "_labelPhase_1bq1i_120", rn = "_fading_1bq1i_127", an = "_loader_1bq1i_132", cn = "_loaderIn_1bq1i_1", ln = "_spinner_1bq1i_141", pn = "_spin_1bq1i_141", G = {
  button: Jt,
  sm: Xt,
  primary: Qt,
  secondary: Zt,
  ghost: en,
  labelSlot: tn,
  loadingLabel: nn,
  labelContent: on,
  labelPhase: sn,
  fading: rn,
  loader: an,
  loaderIn: cn,
  spinner: ln,
  spin: pn
}, Y = _t(function({ variant: n = "secondary", busy: s = !1, labelKey: c, className: h, children: m, type: i = "button", onClick: p, onPointerDown: f, onPointerUp: r, onPointerLeave: a, ...l }, d) {
  const y = w(null), _ = w(null), v = w(null), k = We(), D = Me(k), F = c ?? (typeof m == "string" ? m : ""), I = w({ key: F, html: "" });
  T(() => {
    const x = y.current, A = _.current;
    if (!x || !A) return;
    const N = new X(A.offsetWidth);
    x.style.width = `${N.x}px`;
    const P = new se((E) => (N.step(E), x.style.width = `${N.x}px`, !N.resting)), re = new ResizeObserver(() => {
      const E = A.offsetWidth;
      Math.abs(E - N.target) < 0.25 || (D.current ? (N.snap(E), x.style.width = `${E}px`) : (N.target = E, P.kick()));
    });
    return re.observe(A), () => {
      re.disconnect(), P.stop();
    };
  }, []), T(() => {
    const x = v.current, A = _.current, N = I.current;
    if (I.current = { key: F, html: x?.innerHTML ?? "" }, !x || !A || N.key === F || !N.html || k) return;
    const P = document.createElement("span");
    P.className = `${G.labelPhase} ${G.fading}`, P.setAttribute("aria-hidden", "true"), P.innerHTML = N.html, A.appendChild(P), P.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: S, fill: "forwards" }).onfinish = () => P.remove(), x.animate(
      [
        { opacity: 0, transform: "scale(0.85)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 260, easing: S }
    );
  });
  const M = (x, A) => {
    const N = x.currentTarget;
    D.current || N.disabled || s || N.animate([{ transform: A ? "scale(0.97)" : "none" }], {
      duration: A ? 120 : 260,
      easing: A ? S : "cubic-bezier(0.34, 1.4, 0.64, 1)",
      fill: "forwards"
    });
  }, fe = [G.button, G[n], G.sm, h].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: d,
      type: i,
      className: fe,
      "aria-busy": s || void 0,
      "aria-disabled": s || void 0,
      onClick: (x) => {
        if (s) {
          x.preventDefault();
          return;
        }
        p?.(x);
      },
      onPointerDown: (x) => {
        M(x, !0), f?.(x);
      },
      onPointerUp: (x) => {
        M(x, !1), r?.(x);
      },
      onPointerLeave: (x) => {
        x.buttons && M(x, !1), a?.(x);
      },
      ...l,
      children: [
        s && /* @__PURE__ */ t("span", { className: G.loader, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: G.spinner }) }),
        /* @__PURE__ */ t("span", { ref: y, className: s ? `${G.labelSlot} ${G.loadingLabel}` : G.labelSlot, children: /* @__PURE__ */ t("span", { ref: _, className: G.labelContent, children: /* @__PURE__ */ t("span", { ref: v, className: G.labelPhase, children: m }) }) })
      ]
    }
  );
}), dn = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='42.2'%20cy='62.8'%20r='97.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='48.6'%20cy='68'%20r='89.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='112.4'%20cy='78.4'%20r='87.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='39.4'%20cy='66.3'%20r='75.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='57'%20cy='19.6'%20r='68'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='37.6'%20cy='50'%20r='67.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='46.6'%20cy='25.9'%20r='63.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ee6019'/%3e%3cstop%20offset='0.15'%20stop-color='%23ee6019'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23ee6019'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23ee6019'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23ee6019'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23ee6019'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23ee6019'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23ee6019'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='47.5'%20cy='15.8'%20r='63.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='75.7'%20cy='39.1'%20r='53.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='94.4'%20cy='47.2'%20r='46.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2366fb98'/%3e%3cstop%20offset='0.15'%20stop-color='%2366fb98'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2366fb98'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2366fb98'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2366fb98'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2366fb98'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2366fb98'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2366fb98'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s10'%20cx='37.2'%20cy='25.5'%20r='45.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237a40ef'/%3e%3cstop%20offset='0.15'%20stop-color='%237a40ef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%237a40ef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%237a40ef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%237a40ef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%237a40ef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%237a40ef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%237a40ef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='35'%20cy='40.3'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23ee6019'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s10)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e";
function ue({ size: e, stroke: n, className: s, children: c }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: n,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: s,
      "aria-hidden": "true",
      children: c
    }
  );
}
const be = ({ size: e = 12, stroke: n = 2, className: s }) => /* @__PURE__ */ t(ue, { size: e, stroke: n, className: s, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), un = () => /* @__PURE__ */ g(ue, { size: 12, stroke: 2, children: [
  /* @__PURE__ */ t("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ t("path", { d: "M12 9v4" }),
  /* @__PURE__ */ t("path", { d: "M12 17h.01" })
] }), fn = () => /* @__PURE__ */ g(ue, { size: 12, stroke: 2, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), mn = () => /* @__PURE__ */ g(ue, { size: 12, stroke: 2, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "M12 6v6h4" })
] }), hn = () => /* @__PURE__ */ g(ue, { size: 16, stroke: 1.75, children: [
  /* @__PURE__ */ t("path", { d: "M12 15V3" }),
  /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ t("path", { d: "m7 10 5 5 5-5" })
] }), gn = "_billing_gzwi8_2", yn = "_srOnly_gzwi8_57", _n = "_header_gzwi8_71", wn = "_top_gzwi8_92", bn = "_panel_gzwi8_97", vn = "_panelHead_gzwi8_109", xn = "_panelNote_gzwi8_125", Nn = "_num_gzwi8_132", $n = "_swap_gzwi8_139", kn = "_swapText_gzwi8_145", zn = "_swapOut_gzwi8_150", Cn = "_morphFrame_gzwi8_156", Tn = "_morphTrack_gzwi8_164", Sn = "_morphGlyph_gzwi8_169", Mn = "_morphGhost_gzwi8_174", An = "_region_gzwi8_184", Dn = "_regionInner_gzwi8_191", Un = "_regionView_gzwi8_196", Gn = "_regionLeaving_gzwi8_200", In = "_planLine_gzwi8_210", Pn = "_planName_gzwi8_219", On = "_planPrice_gzwi8_220", En = "_per_gzwi8_234", Fn = "_planSummary_gzwi8_242", Rn = "_planFacts_gzwi8_251", Bn = "_notice_gzwi8_266", Ln = "_cardNotice_gzwi8_283", qn = "_picker_gzwi8_289", Hn = "_pickerHead_gzwi8_296", Yn = "_options_gzwi8_318", Vn = "_optionHighlight_gzwi8_329", Kn = "_option_gzwi8_318", Wn = "_radio_gzwi8_376", jn = "_optionName_gzwi8_376", Jn = "_optionAmount_gzwi8_376", Xn = "_optionBilled_gzwi8_376", Qn = "_optionCurrent_gzwi8_430", Zn = "_optionMeta_gzwi8_436", eo = "_quote_gzwi8_465", to = "_quoteText_gzwi8_473", no = "_quoteLabel_gzwi8_479", oo = "_quoteAmount_gzwi8_484", so = "_quoteDetail_gzwi8_496", ro = "_quoteActions_gzwi8_501", ao = "_formActions_gzwi8_502", co = "_cardRow_gzwi8_510", io = "_cardFace_gzwi8_517", lo = "_cardTop_gzwi8_532", po = "_chip_gzwi8_541", uo = "_cardBottom_gzwi8_566", fo = "_cardHolder_gzwi8_573", mo = "_cardNumber_gzwi8_580", ho = "_cardExpiry_gzwi8_588", go = "_digits_gzwi8_593", yo = "_digit_gzwi8_593", _o = "_digitGhost_gzwi8_607", wo = "_cardDetails_gzwi8_613", bo = "_cardTitle_gzwi8_625", vo = "_cardMeta_gzwi8_629", xo = "_cardForm_gzwi8_634", No = "_field_gzwi8_641", $o = "_label_gzwi8_646", ko = "_input_gzwi8_652", zo = "_messageSlot_gzwi8_687", Co = "_error_gzwi8_692", To = "_word_gzwi8_699", So = "_column_gzwi8_705", Mo = "_formRow_gzwi8_710", Ao = "_formFoot_gzwi8_717", Do = "_meters_gzwi8_728", Uo = "_meter_gzwi8_728", Go = "_meterHead_gzwi8_741", Io = "_meterValue_gzwi8_750", Po = "_meterUnit_gzwi8_761", Oo = "_meterOf_gzwi8_766", Eo = "_track_gzwi8_776", Fo = "_fill_gzwi8_785", Ro = "_meterCaption_gzwi8_805", Bo = "_nearBadge_gzwi8_810", Lo = "_payNow_gzwi8_811", qo = "_badge_gzwi8_841", Ho = "_badgeContent_gzwi8_864", Yo = "_badgeIcon_gzwi8_870", Vo = "_badgeText_gzwi8_880", Ko = "_recipient_gzwi8_905", Wo = "_avatar_gzwi8_913", jo = "_invoices_gzwi8_934", Jo = "_invoice_gzwi8_934", Xo = "_invoiceRow_gzwi8_945", Qo = "_invoiceText_gzwi8_957", Zo = "_invoiceTitle_gzwi8_963", es = "_invoiceDetail_gzwi8_967", ts = "_invoiceAmount_gzwi8_972", ns = "_invoiceMeta_gzwi8_979", os = "_invoiceDate_gzwi8_983", ss = "_invoiceStatus_gzwi8_990", rs = "_invoiceActions_gzwi8_995", as = "_iconButton_gzwi8_1004", cs = "_done_gzwi8_1009", o = {
  billing: gn,
  srOnly: yn,
  header: _n,
  top: wn,
  panel: bn,
  panelHead: vn,
  panelNote: xn,
  num: Nn,
  swap: $n,
  swapText: kn,
  swapOut: zn,
  morphFrame: Cn,
  morphTrack: Tn,
  morphGlyph: Sn,
  morphGhost: Mn,
  region: An,
  regionInner: Dn,
  regionView: Un,
  regionLeaving: Gn,
  planLine: In,
  planName: Pn,
  planPrice: On,
  per: En,
  planSummary: Fn,
  planFacts: Rn,
  notice: Bn,
  cardNotice: Ln,
  picker: qn,
  pickerHead: Hn,
  options: Yn,
  optionHighlight: Vn,
  option: Kn,
  radio: Wn,
  optionName: jn,
  optionAmount: Jn,
  optionBilled: Xn,
  optionCurrent: Qn,
  optionMeta: Zn,
  quote: eo,
  quoteText: to,
  quoteLabel: no,
  quoteAmount: oo,
  quoteDetail: so,
  quoteActions: ro,
  formActions: ao,
  cardRow: co,
  cardFace: io,
  cardTop: lo,
  chip: po,
  cardBottom: uo,
  cardHolder: fo,
  cardNumber: mo,
  cardExpiry: ho,
  digits: go,
  digit: yo,
  digitGhost: _o,
  cardDetails: wo,
  cardTitle: bo,
  cardMeta: vo,
  cardForm: xo,
  field: No,
  label: $o,
  input: ko,
  messageSlot: zo,
  error: Co,
  word: To,
  column: So,
  formRow: Mo,
  formFoot: Ao,
  meters: Do,
  meter: Uo,
  meterHead: Go,
  meterValue: Io,
  meterUnit: Po,
  meterOf: Oo,
  track: Eo,
  fill: Fo,
  meterCaption: Ro,
  nearBadge: Bo,
  payNow: Lo,
  badge: qo,
  badgeContent: Ho,
  badgeIcon: Yo,
  badgeText: Vo,
  recipient: Ko,
  avatar: Wo,
  invoices: jo,
  invoice: Jo,
  invoiceRow: Xo,
  invoiceText: Qo,
  invoiceTitle: Zo,
  invoiceDetail: es,
  invoiceAmount: ts,
  invoiceMeta: ns,
  invoiceDate: os,
  invoiceStatus: ss,
  invoiceActions: rs,
  iconButton: as,
  done: cs
}, W = wt(!1), Te = (...e) => e.filter(Boolean).join(" ");
function V({ text: e, className: n }) {
  const s = Q(W), c = w(null), h = w(e);
  return T(() => {
    const m = h.current;
    h.current = e;
    const i = c.current;
    if (!i || m === e || s) return;
    const p = document.createElement("span");
    p.className = Te(o.swapText, o.swapOut), p.setAttribute("aria-hidden", "true"), p.textContent = m, i.parentElement.appendChild(p), p.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-0.3em)" }
      ],
      { duration: 150, easing: S, fill: "forwards" }
    ).onfinish = () => p.remove(), i.animate(
      [
        { opacity: 0, transform: "translateY(0.35em)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 220, easing: S }
    );
  }, [e, s]), /* @__PURE__ */ t("span", { className: Te(o.swap, n), children: /* @__PURE__ */ t("span", { ref: c, className: o.swapText, children: e }) });
}
function is({ text: e }) {
  const n = Q(W), s = w(null), c = w(null), h = w({ text: e, width: 0 });
  return T(() => {
    const m = s.current, i = c.current, p = h.current, f = i?.offsetWidth ?? 0;
    if (h.current = { text: e, width: f }, !m || !i || p.text === e || n) return;
    i.animate([{ width: `${p.width}px` }, { width: `${f}px` }], { duration: 420, easing: S }), [...i.children].forEach(
      (l, d) => l.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(0.1em) scale(0.86)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: 340, delay: 110 + d * 14, easing: S, fill: "backwards" }
      )
    );
    const r = document.createElement("span");
    r.className = o.morphGhost;
    for (const l of p.text) {
      const d = document.createElement("span");
      d.className = o.morphGlyph, d.textContent = l, r.appendChild(d);
    }
    i.appendChild(r);
    for (const l of r.children)
      l.animate(
        [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-0.1em) scale(0.86)" }
        ],
        { duration: 130, easing: S, fill: "forwards" }
      );
    const a = setTimeout(() => r.remove(), 160);
    return () => {
      clearTimeout(a), r.remove();
    };
  }, [e, n]), /* @__PURE__ */ g(yt, { children: [
    /* @__PURE__ */ t("span", { className: o.srOnly, children: e }),
    /* @__PURE__ */ t("span", { ref: s, className: o.morphFrame, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: c, className: o.morphTrack, children: [...e].map((m, i) => /* @__PURE__ */ t("span", { className: o.morphGlyph, children: m }, `${i}${m}`)) }) })
  ] });
}
function Ye({ view: e, children: n }) {
  const s = Q(W), c = w(s);
  c.current = s;
  const h = w(null), m = w(null), i = w(null), p = w(null), f = w(n), [r, a] = C({ view: e, n: 0, leaving: null });
  r.view !== e && a({ view: e, n: r.n + 1, leaving: s ? null : { node: f.current, n: r.n + 1 } }), T(() => {
    f.current = n;
  });
  const l = w(null);
  if (!l.current) {
    const y = new X(0), _ = new se((v) => (y.step(v), h.current && (h.current.style.height = `${y.x}px`), !y.resting));
    l.current = { spring: y, ticker: _ };
  }
  T(() => {
    const y = h.current, _ = m.current, v = l.current;
    if (!y || !_) return;
    v.spring.snap(_.offsetHeight), y.style.height = `${v.spring.x}px`;
    const k = new ResizeObserver(() => {
      const D = _.offsetHeight;
      if (!(Math.abs(D - v.spring.target) < 0.5)) {
        if (c.current) {
          v.ticker.stop(), v.spring.snap(D), y.style.height = `${D}px`;
          return;
        }
        v.spring.target = D, v.ticker.kick();
      }
    });
    return k.observe(_), () => {
      k.disconnect(), v.ticker.stop();
    };
  }, []);
  const { n: d } = r;
  return T(() => {
    if (!d || s) return;
    i.current?.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 260, delay: 50, easing: S, fill: "backwards" }
    );
    const y = p.current?.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-4px)" }
      ],
      { duration: 120, easing: S, fill: "forwards" }
    );
    y && (y.onfinish = () => a((_) => _.leaving?.n === d ? { ..._, leaving: null } : _));
  }, [d, s]), /* @__PURE__ */ t("div", { ref: h, className: o.region, children: /* @__PURE__ */ g("div", { ref: m, className: o.regionInner, children: [
    /* @__PURE__ */ t("div", { ref: i, className: o.regionView, children: n }, `in-${d}`),
    r.leaving && /* @__PURE__ */ t("div", { ref: p, className: Te(o.regionView, o.regionLeaving), "aria-hidden": "true", inert: !0, children: r.leaving.node }, `out-${r.leaving.n}`)
  ] }) });
}
function nt({ show: e, className: n, exitMs: s = 160, children: c }) {
  const [h, m] = C(e), i = w(c);
  return e && (i.current = c), e && !h && m(!0), ne(() => {
    if (e) return;
    const p = setTimeout(() => m(!1), s);
    return () => clearTimeout(p);
  }, [e, s]), h ? /* @__PURE__ */ t("span", { className: n, "data-state": e ? "in" : "out", "aria-hidden": e ? void 0 : !0, inert: !e, children: i.current }) : null;
}
const ls = { success: () => /* @__PURE__ */ t(be, {}), danger: fn, warning: mn };
function ot({ tone: e, label: n, icon: s }) {
  const c = Q(W), h = w(null), m = w(null), i = w({ label: n, width: 0 });
  T(() => {
    const f = h.current, r = i.current, a = f?.offsetWidth ?? 0;
    i.current = { label: n, width: a }, !(!f || r.label === n || c) && (f.animate([{ width: `${r.width}px` }, { width: `${a}px` }], { duration: 360, easing: S }), m.current?.animate(
      [
        { opacity: 0, filter: "blur(4px)", transform: "translateY(3.3px)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" }
      ],
      { duration: 300, easing: S }
    ));
  }, [n, c]);
  const p = s === "alert" ? un : ls[e];
  return /* @__PURE__ */ t("span", { ref: h, className: o.badge, "data-tone": e, children: /* @__PURE__ */ g("span", { ref: m, className: o.badgeContent, children: [
    /* @__PURE__ */ t("span", { className: o.badgeIcon, "aria-hidden": "true", children: /* @__PURE__ */ t(p, {}) }),
    /* @__PURE__ */ t("span", { className: o.badgeText, children: n })
  ] }) });
}
function ps({ percent: e, index: n }) {
  const s = Q(W), c = w(null), [h, m] = C(!1), i = w(null);
  if (!i.current) {
    const p = new X(0, 5e-3), f = new se((r) => (p.step(r), c.current && (c.current.style.width = `${p.x}%`), !p.resting));
    i.current = { spring: p, ticker: f, timer: 0 };
  }
  return ne(() => {
    const p = c.current?.parentElement;
    if (!p) return;
    const f = new IntersectionObserver(
      (r) => {
        r.some((a) => a.isIntersecting) && (m(!0), f.disconnect());
      },
      { threshold: 0.3 }
    );
    return f.observe(p), () => f.disconnect();
  }, []), T(() => {
    const p = i.current, f = h ? e : 0;
    if (s || !c.current) {
      p.ticker.stop(), p.spring.snap(f), c.current && (c.current.style.width = `${f}%`);
      return;
    }
    const r = p.spring.x === 0 && p.spring.target === 0 && f > 0;
    p.spring.target = f, window.clearTimeout(p.timer), r && n > 0 ? p.timer = window.setTimeout(() => p.ticker.kick(), n * 60) : p.ticker.kick();
  }, [h, e, s, n]), ne(
    () => () => {
      i.current?.ticker.stop(), window.clearTimeout(i.current?.timer);
    },
    []
  ), /* @__PURE__ */ t("span", { ref: c, className: o.fill });
}
function Ve({ text: e, offset: n = 0 }) {
  const s = Q(W), c = w([]), h = w(e);
  return T(() => {
    const m = h.current;
    if (h.current = e, m === e || s) return;
    let i = 0;
    [...e].forEach((p, f) => {
      const r = c.current[f];
      if (!r || m[f] === p) return;
      const a = (n + i++) * 45, l = r.firstElementChild;
      if (m[f] !== void 0) {
        const d = document.createElement("span");
        d.className = o.digitGhost, d.textContent = m[f], r.appendChild(d), d.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "translateY(-0.7em)" }
          ],
          { duration: 160, delay: a, easing: S, fill: "both" }
        ).onfinish = () => d.remove();
      }
      l?.animate(
        [
          { opacity: 0, transform: "translateY(0.7em)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 280, delay: a + 40, easing: S, fill: "backwards" }
      );
    });
  }, [e, s, n]), /* @__PURE__ */ t("span", { className: o.digits, children: [...e].map((m, i) => /* @__PURE__ */ t(
    "span",
    {
      className: o.digit,
      ref: (p) => {
        c.current[i] = p;
      },
      children: /* @__PURE__ */ t("span", { children: m })
    },
    i
  )) });
}
function Ce({ label: e, error: n, inputRef: s, ...c }) {
  const h = Se(), m = Q(W), [i, p] = C(n);
  n && n !== i && p(n);
  const f = w(null), r = w(null);
  return ne(() => {
    if (n || !i) return;
    const a = f.current;
    if (!a || m) {
      p(void 0);
      return;
    }
    const l = a.animate(
      [
        { height: `${a.offsetHeight}px`, opacity: 1 },
        { height: "0px", opacity: 0 }
      ],
      { duration: 200, easing: S, fill: "forwards" }
    );
    return l.onfinish = () => p(void 0), () => l.cancel();
  }, [n, i, m]), T(() => {
    const a = f.current;
    !n || !a || m || (a.animate(
      [
        { height: "0px", opacity: 0 },
        { height: `${a.offsetHeight}px`, opacity: 1 }
      ],
      { duration: 240, easing: S }
    ), [...r.current?.children ?? []].forEach(
      (l, d) => l.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: 260, delay: d * 30, easing: S, fill: "backwards" }
      )
    ));
  }, [n, m]), /* @__PURE__ */ g("div", { className: o.field, children: [
    /* @__PURE__ */ t("label", { className: o.label, htmlFor: h, children: e }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: s,
        id: h,
        className: o.input,
        "aria-invalid": n ? !0 : void 0,
        "aria-describedby": n ? `${h}-error` : void 0,
        ...c
      }
    ),
    i && /* @__PURE__ */ t("span", { ref: f, className: o.messageSlot, children: /* @__PURE__ */ g("span", { id: `${h}-error`, className: o.error, role: "alert", children: [
      /* @__PURE__ */ t("span", { className: o.srOnly, children: i }),
      /* @__PURE__ */ t("span", { ref: r, className: o.words, "aria-hidden": "true", children: i.split(" ").map((a, l, d) => /* @__PURE__ */ g("span", { className: o.word, children: [
        /\d/.test(a) ? [...a].map((y, _) => /* @__PURE__ */ t("span", { className: o.column, children: y }, _)) : a,
        l < d.length - 1 && " "
      ] }, `${i}-${l}`)) })
    ] }) })
  ] });
}
const ds = "_root_k9430_2", us = "_track_k9430_11", fs = "_thumb_k9430_21", ms = "_button_k9430_34", _e = {
  root: ds,
  track: us,
  thumb: fs,
  button: ms
};
function hs({ label: e, options: n, value: s, onValueChange: c, reduced: h }) {
  const m = Se(), i = w(null), p = w(null), f = Math.max(0, n.findIndex((a) => a.value === s));
  je(i, p, "button", f, h);
  const r = (a) => {
    const l = n.length, d = a.key === "ArrowRight" || a.key === "ArrowDown" ? (f + 1) % l : a.key === "ArrowLeft" || a.key === "ArrowUp" ? (f - 1 + l) % l : a.key === "Home" ? 0 : a.key === "End" ? l - 1 : -1;
    d < 0 || (a.preventDefault(), c(n[d].value), i.current?.querySelectorAll("button")[d]?.focus());
  };
  return /* @__PURE__ */ t("div", { className: _e.root, role: "group", "aria-label": e, children: /* @__PURE__ */ g("div", { ref: i, className: _e.track, children: [
    /* @__PURE__ */ t("span", { ref: p, className: _e.thumb, "aria-hidden": "true" }),
    n.map((a, l) => /* @__PURE__ */ t(
      "button",
      {
        id: `${m}-${a.value}`,
        type: "button",
        className: _e.button,
        "data-value": a.value,
        "aria-pressed": l === f,
        tabIndex: l === f ? 0 : -1,
        onClick: () => c(a.value),
        onKeyDown: r,
        children: a.label
      },
      a.value
    ))
  ] }) });
}
const gs = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" }
], Ke = { number: "", expiry: "", code: "" }, ie = { confirm: 850, save: 900, pay: 900, download: 650, downloaded: 2200 }, ys = {
  paid: { tone: "success", label: "Paid" },
  failed: { tone: "danger", label: "Failed" },
  due: { tone: "warning", label: "Due" }
};
function Ns() {
  const e = Se(), n = We(), [s, c] = C(At), [h, m] = C(Dt), [i, p] = C(() => [...Ut]), [f, r] = C(""), [a, l] = C("summary"), [d, y] = C(null), [_, v] = C({ plan: qe(s.plan), period: s.period }), [k, D] = C("none"), [F, I] = C(""), [M, fe] = C(Ke), [x, A] = C({}), [N, P] = C({}), re = Me(h), E = w(null), xe = w(null), Ne = w([]), ae = w({ number: null, expiry: null, code: null }), $e = w(/* @__PURE__ */ new Map()), st = w(0), R = w(null);
  T(() => {
    const u = R.current;
    u && (R.current = null, u()?.focus({ preventScroll: !0 }));
  });
  const ke = w(/* @__PURE__ */ new Set()), ce = (u, b) => {
    const $ = window.setTimeout(() => {
      ke.current.delete($), b();
    }, u);
    ke.current.add($);
  };
  ne(() => {
    const u = ke.current;
    return () => {
      for (const b of u) clearTimeout(b);
      u.clear();
    };
  }, []);
  const B = (u, b) => P(($) => {
    const z = { ...$ };
    return b ? z[u] = b : delete z[u], z;
  }), me = pe(s.plan), j = Lt(s, _.plan, _.period), Z = N.confirm === "busy", he = N.save === "busy", rt = () => {
    v({ plan: qe(s.plan), period: s.period }), y(null), l("picker"), R.current = () => Ne.current.find((u) => u?.getAttribute("aria-checked") === "true");
  }, Ae = () => {
    l("summary"), R.current = () => E.current;
  }, at = () => {
    if (Z || j.change === "none") return;
    const u = _, b = j;
    B("confirm", "busy"), ce(ie.confirm, () => {
      const $ = qt(s, u.plan, u.period, b, re.current, ++st.current);
      c($.sub), $.invoice && p((z) => [$.invoice, ...z]), y($.message), r($.message), l("summary"), B("confirm", null), R.current = () => E.current;
    });
  }, ct = (u) => {
    u.key !== "Escape" || a !== "picker" || Z || (u.preventDefault(), Ae());
  }, it = (u) => {
    const b = K.filter((J) => !tt(J)), $ = b.findIndex((J) => J.id === _.plan), z = b.length, O = u.key === "ArrowDown" || u.key === "ArrowRight" ? ($ + 1) % z : u.key === "ArrowUp" || u.key === "ArrowLeft" ? ($ - 1 + z) % z : u.key === "Home" ? 0 : u.key === "End" ? z - 1 : -1;
    if (O < 0) return;
    u.preventDefault();
    const Ue = b[O].id;
    v((J) => ({ ...J, plan: Ue })), Ne.current[K.findIndex((J) => J.id === Ue)]?.focus();
  }, lt = () => {
    fe(Ke), A({}), D("form"), R.current = () => ae.current.number;
  }, De = () => {
    D("none"), R.current = () => xe.current;
  }, ze = (u, b) => ($) => {
    fe((z) => ({ ...z, [u]: b($) })), A((z) => ({ ...z, [u]: void 0 }));
  }, pt = (u) => {
    if (u.preventDefault(), he) return;
    const b = jt(M);
    A(b);
    const $ = ["number", "expiry", "code"].find((O) => b[O]);
    if ($) {
      ae.current[$]?.focus();
      return;
    }
    const z = { last4: M.number.replace(/\D/g, "").slice(-4), expiry: M.expiry };
    B("save", "busy"), ce(ie.save, () => {
      const O = `Card ending ${z.last4} saved. Renewals and retries now use it.`;
      m(z), I(O), r(O), D("notice"), B("save", null), R.current = () => xe.current;
    });
  }, dt = (u) => {
    u.key !== "Escape" || k !== "form" || he || (u.preventDefault(), De());
  }, ut = (u) => {
    const b = `pay:${u.id}`;
    N[b] || (B(b, "busy"), ce(ie.pay, () => {
      const $ = re.current.last4;
      p(
        (z) => z.map((O) => O.id === u.id ? { ...O, status: "paid", detail: `Paid ${we(H)} with card ending ${$}` } : O)
      ), r(`${oe(u.cents)} invoice from ${te(u.date)} paid with card ending ${$}.`), B(b, null), R.current = () => $e.current.get(u.id);
    }));
  }, ft = (u) => {
    const b = `download:${u.id}`;
    N[b] || (B(b, "busy"), ce(ie.download, () => {
      r(`Invoice from ${te(u.date)} downloaded.`), B(b, "done"), ce(ie.downloaded, () => B(b, null));
    }));
  }, mt = /* @__PURE__ */ g("div", { className: o.planSummary, children: [
    /* @__PURE__ */ g("div", { className: o.planFacts, children: [
      /* @__PURE__ */ g("p", { children: [
        "Renews ",
        te(s.renews)
      ] }),
      /* @__PURE__ */ t("span", { children: Ze(me) })
    ] }),
    /* @__PURE__ */ t(Y, { ref: E, variant: He(s.plan) ? "secondary" : "primary", onClick: rt, children: He(s.plan) ? "Change plan" : "Upgrade" }),
    d && /* @__PURE__ */ g("p", { className: o.notice, children: [
      /* @__PURE__ */ t(be, { size: 14 }),
      d
    ] })
  ] }), ht = /* @__PURE__ */ g("div", { className: o.picker, children: [
    /* @__PURE__ */ g("div", { className: o.pickerHead, children: [
      /* @__PURE__ */ g("div", { children: [
        /* @__PURE__ */ t("h4", { id: `${e}-picker`, children: "Change plan" }),
        /* @__PURE__ */ t("p", { children: "Yearly billing saves 20%" })
      ] }),
      /* @__PURE__ */ t(
        hs,
        {
          label: "Billing period",
          options: gs,
          value: _.period,
          onValueChange: (u) => !Z && v((b) => ({ ...b, period: u })),
          reduced: n
        }
      )
    ] }),
    /* @__PURE__ */ t(
      _s,
      {
        labelledBy: `${e}-picker`,
        current: s.plan,
        pick: _,
        reduced: n,
        radios: Ne,
        onPick: (u) => !Z && v((b) => ({ ...b, plan: u })),
        onKeyDown: it
      }
    ),
    /* @__PURE__ */ g("div", { className: o.quote, children: [
      /* @__PURE__ */ g("div", { className: o.quoteText, "aria-live": "polite", children: [
        /* @__PURE__ */ t(V, { className: o.quoteLabel, text: j.label }),
        /* @__PURE__ */ t("span", { className: o.quoteAmount, children: /* @__PURE__ */ t("span", { className: o.num, children: /* @__PURE__ */ t(le, { value: oe(Math.abs(j.cents)), reduced: n }) }) }),
        /* @__PURE__ */ t(V, { className: o.quoteDetail, text: j.detail })
      ] }),
      /* @__PURE__ */ g("div", { className: o.quoteActions, children: [
        /* @__PURE__ */ t(Y, { variant: "ghost", disabled: Z, onClick: Ae, children: "Cancel" }),
        /* @__PURE__ */ t(Y, { variant: "primary", busy: Z, disabled: j.change === "none", onClick: at, children: j.action })
      ] })
    ] })
  ] }), gt = /* @__PURE__ */ g("form", { className: o.cardForm, noValidate: !0, "aria-label": "New card", onSubmit: pt, children: [
    /* @__PURE__ */ t(
      Ce,
      {
        label: "Card number",
        inputMode: "numeric",
        autoComplete: "cc-number",
        placeholder: "1234 1234 1234 1234",
        value: M.number,
        error: x.number,
        inputRef: (u) => {
          ae.current.number = u;
        },
        onChange: (u) => ze("number", Vt)(u.target.value)
      }
    ),
    /* @__PURE__ */ g("div", { className: o.formRow, children: [
      /* @__PURE__ */ t(
        Ce,
        {
          label: "Expiry",
          inputMode: "numeric",
          autoComplete: "cc-exp",
          placeholder: "MM/YY",
          value: M.expiry,
          error: x.expiry,
          inputRef: (u) => {
            ae.current.expiry = u;
          },
          onChange: (u) => ze("expiry", Kt)(u.target.value)
        }
      ),
      /* @__PURE__ */ t(
        Ce,
        {
          label: "Security code",
          inputMode: "numeric",
          autoComplete: "cc-csc",
          placeholder: "123",
          value: M.code,
          error: x.code,
          inputRef: (u) => {
            ae.current.code = u;
          },
          onChange: (u) => ze("code", Wt)(u.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ t("div", { className: o.formFoot, children: /* @__PURE__ */ g("div", { className: o.formActions, children: [
      /* @__PURE__ */ t(Y, { variant: "ghost", disabled: he, onClick: De, children: "Cancel" }),
      /* @__PURE__ */ t(Y, { variant: "primary", type: "submit", busy: he, children: "Save card" })
    ] }) })
  ] });
  return /* @__PURE__ */ t(W.Provider, { value: n, children: /* @__PURE__ */ g("section", { className: o.billing, "aria-labelledby": `${e}-title`, "data-part": "billing", children: [
    /* @__PURE__ */ g("header", { className: o.header, children: [
      /* @__PURE__ */ t("h2", { id: `${e}-title`, children: "Billing" }),
      /* @__PURE__ */ g("p", { children: [
        Fe,
        " workspace"
      ] })
    ] }),
    /* @__PURE__ */ g("div", { className: o.top, children: [
      /* @__PURE__ */ g("section", { className: o.panel, "aria-labelledby": `${e}-plan`, onKeyDown: ct, children: [
        /* @__PURE__ */ g("div", { className: o.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: `${e}-plan`, children: "Current plan" }),
          /* @__PURE__ */ t(V, { className: o.panelNote, text: Bt(s) })
        ] }),
        /* @__PURE__ */ g("div", { className: o.planLine, children: [
          /* @__PURE__ */ t("span", { className: o.planName, children: /* @__PURE__ */ t(is, { text: me.name }) }),
          /* @__PURE__ */ g("span", { className: o.planPrice, children: [
            /* @__PURE__ */ t("span", { className: o.num, children: /* @__PURE__ */ t(le, { value: ve(Qe(me, s.period)), reduced: n }) }),
            /* @__PURE__ */ t("span", { className: o.per, children: "/ month" })
          ] })
        ] }),
        /* @__PURE__ */ t(Ye, { view: a, children: a === "picker" ? ht : mt })
      ] }),
      /* @__PURE__ */ g("section", { className: o.panel, "aria-labelledby": `${e}-payment`, onKeyDown: dt, children: [
        /* @__PURE__ */ t("div", { className: o.panelHead, children: /* @__PURE__ */ t("h3", { id: `${e}-payment`, children: "Payment method" }) }),
        /* @__PURE__ */ g("div", { className: o.cardRow, children: [
          /* @__PURE__ */ g("div", { className: o.cardFace, "aria-hidden": "true", children: [
            /* @__PURE__ */ g("span", { className: o.cardTop, children: [
              /* @__PURE__ */ t("span", { className: o.chip }),
              /* @__PURE__ */ t("span", { children: "Business" })
            ] }),
            /* @__PURE__ */ g("span", { className: o.cardBottom, children: [
              /* @__PURE__ */ t("span", { className: o.cardHolder, children: Fe }),
              /* @__PURE__ */ g("span", { className: o.cardNumber, children: [
                /* @__PURE__ */ t("span", { children: "••••" }),
                /* @__PURE__ */ t(Ve, { text: h.last4 })
              ] }),
              /* @__PURE__ */ t("span", { className: o.cardExpiry, children: /* @__PURE__ */ t(Ve, { text: h.expiry, offset: h.last4.length }) })
            ] })
          ] }),
          /* @__PURE__ */ g("div", { className: o.cardDetails, children: [
            /* @__PURE__ */ t(V, { className: o.cardTitle, text: `Card ending ${h.last4}` }),
            /* @__PURE__ */ t(V, { className: o.cardMeta, text: `Expires ${h.expiry}` }),
            /* @__PURE__ */ t(Y, { ref: xe, variant: "secondary", disabled: k === "form", onClick: lt, children: "Update" })
          ] })
        ] }),
        /* @__PURE__ */ t(Ye, { view: k, children: k === "form" ? gt : k === "notice" ? /* @__PURE__ */ g("p", { className: `${o.notice} ${o.cardNotice}`, children: [
          /* @__PURE__ */ t(be, { size: 14 }),
          F
        ] }) : null })
      ] })
    ] }),
    /* @__PURE__ */ g("section", { className: o.panel, "aria-labelledby": `${e}-usage`, children: [
      /* @__PURE__ */ g("div", { className: o.panelHead, children: [
        /* @__PURE__ */ t("h3", { id: `${e}-usage`, children: "Usage this period" }),
        /* @__PURE__ */ t("span", { className: o.panelNote, children: Ot })
      ] }),
      /* @__PURE__ */ t("div", { className: o.meters, children: Yt(me).map((u, b) => /* @__PURE__ */ t(ws, { meter: u, index: b, labelId: `${e}-${u.id}-label`, reduced: n }, u.id)) })
    ] }),
    /* @__PURE__ */ g("section", { className: o.panel, "aria-labelledby": `${e}-invoices`, children: [
      /* @__PURE__ */ g("div", { className: o.panelHead, children: [
        /* @__PURE__ */ t("h3", { id: `${e}-invoices`, children: "Invoices" }),
        /* @__PURE__ */ g("span", { className: o.recipient, children: [
          /* @__PURE__ */ t("span", { className: o.avatar, role: "img", "aria-label": Re, children: /* @__PURE__ */ t("img", { alt: "", src: dn, loading: "lazy", decoding: "async" }) }),
          "Sent to ",
          Re
        ] })
      ] }),
      /* @__PURE__ */ t("ul", { className: o.invoices, children: i.map((u) => /* @__PURE__ */ t(
        bs,
        {
          invoice: u,
          fresh: u.id.startsWith("inv-new"),
          paying: N[`pay:${u.id}`] === "busy",
          download: N[`download:${u.id}`],
          reduced: n,
          onPay: () => ut(u),
          onDownload: () => ft(u),
          downloadRef: (b) => {
            b ? $e.current.set(u.id, b) : $e.current.delete(u.id);
          }
        },
        u.id
      )) })
    ] }),
    /* @__PURE__ */ t("p", { className: o.srOnly, role: "status", "aria-live": "polite", children: f })
  ] }) });
}
function _s({
  labelledBy: e,
  current: n,
  pick: s,
  reduced: c,
  radios: h,
  onPick: m,
  onKeyDown: i
}) {
  const p = w(null), f = w(null);
  return je(p, f, '[role="radio"]', K.findIndex((r) => r.id === s.plan), c, "y"), /* @__PURE__ */ g("div", { ref: p, className: o.options, role: "radiogroup", "aria-labelledby": e, children: [
    /* @__PURE__ */ t("span", { ref: f, className: o.optionHighlight, "aria-hidden": "true" }),
    K.map((r, a) => {
      const l = tt(r), d = r.id === s.plan;
      return /* @__PURE__ */ g(
        "button",
        {
          ref: (y) => {
            h.current[a] = y;
          },
          type: "button",
          role: "radio",
          "aria-checked": d,
          disabled: !!l,
          tabIndex: d ? 0 : -1,
          className: o.option,
          onClick: () => m(r.id),
          onKeyDown: i,
          children: [
            /* @__PURE__ */ t("span", { className: o.radio, "aria-hidden": "true" }),
            /* @__PURE__ */ g("span", { className: o.optionName, children: [
              r.name,
              r.id === n && /* @__PURE__ */ t("span", { className: o.optionCurrent, children: "Current" })
            ] }),
            /* @__PURE__ */ t("span", { className: o.optionMeta, children: l ?? Ze(r) }),
            /* @__PURE__ */ g("span", { className: o.optionAmount, children: [
              /* @__PURE__ */ t("span", { className: o.num, children: /* @__PURE__ */ t(le, { value: ve(Qe(r, s.period)), reduced: c }) }),
              /* @__PURE__ */ t("span", { className: o.per, children: "/mo" })
            ] }),
            /* @__PURE__ */ t(V, { className: o.optionBilled, text: Rt(r, s.period) })
          ]
        },
        r.id
      );
    })
  ] });
}
function ws({ meter: e, index: n, labelId: s, reduced: c }) {
  return /* @__PURE__ */ g("div", { className: o.meter, "data-near": e.near || void 0, children: [
    /* @__PURE__ */ g("div", { className: o.meterHead, children: [
      /* @__PURE__ */ t("span", { id: s, children: e.label }),
      /* @__PURE__ */ t(nt, { show: e.near, className: o.nearBadge, children: /* @__PURE__ */ t(ot, { tone: "warning", icon: "alert", label: "Near limit" }) })
    ] }),
    /* @__PURE__ */ g("p", { className: o.meterValue, children: [
      /* @__PURE__ */ t("span", { className: o.num, children: /* @__PURE__ */ t(le, { value: e.usedText, reduced: c }) }),
      e.unit && /* @__PURE__ */ t("span", { className: o.meterUnit, children: e.unit }),
      /* @__PURE__ */ g("span", { className: o.meterOf, children: [
        "of ",
        /* @__PURE__ */ t("span", { className: o.num, children: /* @__PURE__ */ t(le, { value: e.limitText, reduced: c }) })
      ] })
    ] }),
    /* @__PURE__ */ t(
      "div",
      {
        className: o.track,
        role: "meter",
        "aria-labelledby": s,
        "aria-valuemin": 0,
        "aria-valuemax": e.limit,
        "aria-valuenow": e.used,
        "aria-valuetext": e.valueText,
        children: /* @__PURE__ */ t(ps, { percent: e.used / e.limit * 100, index: n })
      }
    ),
    /* @__PURE__ */ t(V, { className: o.meterCaption, text: e.caption })
  ] });
}
function bs({
  invoice: e,
  fresh: n,
  paying: s,
  download: c,
  reduced: h,
  onPay: m,
  onDownload: i,
  downloadRef: p
}) {
  const f = w(null);
  T(() => {
    const d = f.current;
    if (!d || !n || h) return;
    const y = new X(0, 0.05);
    y.target = d.offsetHeight, d.style.height = "0px", d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const _ = new se((v) => (y.step(v), d.style.height = y.resting ? "" : `${y.x}px`, !y.resting));
    return _.kick(), () => {
      _.stop(), d.style.height = "";
    };
  }, []);
  const r = te(e.date), a = ys[e.status], l = c === "done";
  return /* @__PURE__ */ t("li", { ref: f, className: o.invoice, children: /* @__PURE__ */ g("div", { className: o.invoiceRow, children: [
    /* @__PURE__ */ g("span", { className: o.invoiceText, children: [
      /* @__PURE__ */ t("span", { className: o.invoiceTitle, children: e.title }),
      /* @__PURE__ */ t(V, { className: o.invoiceDetail, text: e.detail })
    ] }),
    /* @__PURE__ */ t("span", { className: o.invoiceAmount, children: oe(e.cents) }),
    /* @__PURE__ */ g("span", { className: o.invoiceMeta, children: [
      /* @__PURE__ */ t("span", { className: o.invoiceDate, children: r }),
      /* @__PURE__ */ t("span", { className: o.invoiceStatus, children: /* @__PURE__ */ t(ot, { tone: a.tone, label: a.label }) })
    ] }),
    /* @__PURE__ */ g("span", { className: o.invoiceActions, children: [
      /* @__PURE__ */ t(nt, { show: e.status === "failed", className: o.payNow, children: /* @__PURE__ */ t(Y, { variant: "secondary", busy: s, "aria-label": `Pay ${oe(e.cents)} for ${e.title}`, onClick: m, children: "Pay now" }) }),
      /* @__PURE__ */ t(
        Y,
        {
          ref: p,
          variant: "ghost",
          className: o.iconButton,
          busy: c === "busy",
          labelKey: l ? "done" : "download",
          "aria-label": l ? `Invoice from ${r} downloaded` : `Download invoice from ${r}`,
          onClick: i,
          children: l ? /* @__PURE__ */ t(be, { size: 16, className: o.done }) : /* @__PURE__ */ t(hn, {})
        }
      )
    ] })
  ] }) });
}
export {
  Ns as BillingOverview
};
