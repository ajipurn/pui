import "./usage-billing.css";
import { jsxs as l, jsx as t, Fragment as ne } from "react/jsx-runtime";
import { useState as F, useEffect as se, useRef as k, useLayoutEffect as P, useId as Be, useMemo as ze } from "react";
const ge = /* @__PURE__ */ new Map();
function B(e, n, s = 2) {
  const a = `${n}:${s}`;
  let o = ge.get(a);
  return o || (o = new Intl.NumberFormat("en-US", { style: "currency", currency: n, minimumFractionDigits: s, maximumFractionDigits: s }), ge.set(a, o)), o.format(e);
}
function qe(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e }).formatToParts(0).find((n) => n.type === "currency")?.value ?? e;
}
function We(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e, currencyDisplay: "name" }).formatToParts(2).find((s) => s.type === "currency")?.value ?? e;
}
const Pe = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function Ve(e) {
  return Pe.format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`));
}
function J(e, n) {
  const s = /* @__PURE__ */ new Date(`${e.start}T00:00:00Z`);
  return s.setUTCDate(s.getUTCDate() + n - 1), Pe.format(s);
}
const ie = (e, n) => String(+e.toFixed(n));
function Fe(e) {
  return e >= 1e6 ? `${ie(e / 1e6, 2)}M` : e >= 1e3 ? `${ie(e / 1e3, 1)}K` : String(Math.round(e));
}
const ue = (e) => Math.round(e).toLocaleString("en-US");
function Z(e, n) {
  switch (n) {
    case "requests":
    case "invocations":
      return Fe(e);
    case "gigabytes":
      return e >= 1e3 ? `${ie(e / 1e3, 2)} TB` : `${ie(e, 1)} GB`;
    case "minutes":
      return `${ue(e)} min`;
    case "seats":
      return `${ue(e)} ${Math.round(e) === 1 ? "seat" : "seats"}`;
  }
}
function oe(e) {
  const n = e.split(" ")[0];
  return n === n.toUpperCase() ? e : e[0].toLowerCase() + e.slice(1);
}
function Ye(e, n) {
  switch (e.unit) {
    case "requests":
    case "invocations":
      return `${Fe(n)} ${oe(e.name)}`;
    case "gigabytes":
      return `${Z(n, "gigabytes")} ${oe(e.name)}`;
    case "minutes":
      return `${ue(n)} ${oe(e.name)}`;
    case "seats":
      return Z(n, "seats");
  }
}
const Ge = new Intl.ListFormat("en", { type: "conjunction" });
function Ke(e, n) {
  const s = [];
  e.reduce((m, x, y) => s[y] = Math.round((m + x) * 100) / 100, 0);
  const a = e.length, o = s[a - 1] ?? 0, u = e.slice(-7), d = u.length ? u.reduce((m, x) => m + x, 0) / u.length : 0, b = (m) => m <= a ? s[m - 1] ?? 0 : o + d * (m - a);
  return { cumulative: s, spent: o, perDay: d, projected: b(n.days), at: b };
}
function Oe(e, n, s) {
  for (let a = 1; a <= n.days; a++) if (e.at(a) >= s) return a;
  return null;
}
function Xe(e) {
  const n = Math.max(1, ...e) * 1.1, s = 10 ** Math.floor(Math.log10(n)) / 2;
  return Math.ceil(n / s) * s;
}
function Ze(e, n) {
  const s = n >= 360 ? 7 : 14, a = [];
  for (let o = 1; o <= e - s / 2; o += s) a.push(o);
  return a.push(e), a;
}
function Je(e, n, s, a) {
  const o = s.filter((u) => u.amount > e.spent).sort((u, d) => u.amount - d.amount).map((u) => ({ a: u, day: Oe(e, n, u.amount) })).find((u) => u.day !== null);
  return o ? { tone: "warning", text: `On pace to reach your ${B(o.a.amount, a, 0)} alert around ${J(n, o.day)}` } : { tone: "ok", text: "On pace to stay under every alert" };
}
function Qe(e, n, s, a) {
  if (s <= e.spent) {
    const o = Oe(e, n, s);
    return { sent: !0, label: o ? J(n, o) : "" };
  }
  return { sent: !1, label: `${Math.round(s / a * 100)}%` };
}
function et(e, n, s) {
  const a = Math.max(n, ...e.map((o) => o.amount));
  return Math.min(s, (Math.floor(a / 250) + 1) * 250);
}
function tt(e, n, s) {
  const a = e.unit !== "seats", o = a ? e.used * s.days / s.today : e.used, u = e.used >= n * 0.9 ? "critical" : o > n ? "warning" : "ok", d = Z(e.used, e.unit), b = Z(n, e.unit);
  let m;
  if (a) {
    const y = o > n ? `, ${Math.round((o / n - 1) * 100)}% over` : "";
    m = `Projected ${Z(o, e.unit)}${y}`;
  } else {
    const y = `${Z(Math.max(0, n - e.used), e.unit)} left`;
    m = u === "critical" ? `Near limit. ${y}` : y;
  }
  return { meter: e, limit: n, projected: o, tone: u, usedLabel: d, limitLabel: b, note: m, valueText: `${d} of ${b}${u === "critical" ? ", near the limit" : u === "warning" ? ", projected over" : ""}` };
}
function nt(e, n) {
  const s = e.filter((a) => a.projected > a.limit && (n.limits[a.meter.id] ?? 0) > a.limit);
  return s.length ? `${n.name} gives you room on ${Ge.format(s.map((a) => a.meter.name.toLowerCase()))}.` : `${n.name} raises every limit.`;
}
function st(e, n, s) {
  return [...e.filter((o) => (s.limits[o.id] ?? 0) > (n[o.id] ?? o.limit)).slice(0, 3).map((o) => Ye(o, s.limits[o.id])), ...s.perks.slice(0, 1)];
}
const ce = (e) => Math.round(e * 100) / 100;
function at(e, n, s) {
  const a = s.days - s.today + 1, o = ce(n.price * a / s.days), u = ce(e.price * a / s.days);
  return { daysLeft: a, charge: o, credit: u, due: ce(o - u) };
}
function Q({ size: e, children: n, ...s }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...s,
      children: n
    }
  );
}
const Ee = ({ size: e = 14, ...n }) => /* @__PURE__ */ l(Q, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ t("path", { d: "M12 9v4" }),
  /* @__PURE__ */ t("path", { d: "M12 17h.01" })
] }), he = ({ size: e = 14, ...n }) => /* @__PURE__ */ t(Q, { size: e, ...n, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), He = ({ size: e = 14, ...n }) => /* @__PURE__ */ l(Q, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
  /* @__PURE__ */ t("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
] }), je = ({ size: e = 14, ...n }) => /* @__PURE__ */ l(Q, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), rt = ({ size: e = 14, ...n }) => /* @__PURE__ */ l(Q, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), it = ({ size: e = 13, ...n }) => /* @__PURE__ */ l(Q, { size: e, ...n, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
  /* @__PURE__ */ t("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
  /* @__PURE__ */ t("path", { d: "M6 14h2" })
] }), ot = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(Q, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M12 15V3" }),
  /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ t("path", { d: "m7 10 5 5 5-5" })
] }), ct = ({ size: e = 13, ...n }) => /* @__PURE__ */ l(Q, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), Ue = ({ size: e = 14, ...n }) => /* @__PURE__ */ l("svg", { width: e, height: e, viewBox: "0 0 122.8 122.8", "aria-hidden": "true", ...n, children: [
  /* @__PURE__ */ t("path", { fill: "#e01e5a", d: "M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z" }),
  /* @__PURE__ */ t("path", { fill: "#36c5f0", d: "M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#2eb67d", d: "M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#ecb22e", d: "M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z" })
] }), lt = 15, be = 1 / 240;
class G {
  constructor(n, s = 1e-3, a = lt) {
    this.x = n, this.eps = s, this.omega = a, this.target = n;
  }
  x;
  eps;
  omega;
  v = 0;
  target;
  snap(n = this.target) {
    this.x = this.target = n, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(n) {
    const s = this.omega * this.omega, a = 2 * this.omega;
    for (let o = Math.min(n, 0.064); o > 1e-9; o -= be) {
      const u = Math.min(be, o);
      this.v += (-s * (this.x - this.target) - a * this.v) * u, this.x += this.v * u;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class re {
  constructor(n) {
    this.frame = n;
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
  run = (n) => {
    const s = Math.max(0, (n - this.last) / 1e3);
    this.last = n, this.raf = 0, this.frame(s) && (this.raf = requestAnimationFrame(this.run));
  };
}
const V = "cubic-bezier(0.22, 1, 0.36, 1)", ye = "(prefers-reduced-motion: reduce)";
function ut() {
  const [e, n] = F(() => typeof matchMedia == "function" && matchMedia(ye).matches);
  return se(() => {
    const s = matchMedia(ye), a = () => n(s.matches);
    return a(), s.addEventListener("change", a), () => s.removeEventListener("change", a);
  }, []), e;
}
const dt = "_root_t7ibu_1", ht = "_srOnly_t7ibu_49", mt = "_header_t7ibu_75", pt = "_grid_t7ibu_95", ft = "_panel_t7ibu_101", _t = "_sheet_t7ibu_110", gt = "_panelHead_t7ibu_117", bt = "_muted_t7ibu_126", yt = "_spendHead_t7ibu_141", xt = "_stat_t7ibu_150", wt = "_planNow_t7ibu_151", Nt = "_big_t7ibu_156", kt = "_substats_t7ibu_166", vt = "_chart_t7ibu_187", $t = "_gridLine_t7ibu_205", Mt = "_axis_t7ibu_209", St = "_budget_t7ibu_213", Ct = "_tick_t7ibu_226", Lt = "_alertRule_t7ibu_230", Tt = "_area_t7ibu_242", At = "_line_t7ibu_246", It = "_projection_t7ibu_254", Dt = "_today_t7ibu_262", Rt = "_cursor_t7ibu_268", Bt = "_tip_t7ibu_278", Pt = "_pace_t7ibu_317", Ft = "_paceText_t7ibu_332", Ot = "_plan_t7ibu_151", Et = "_planName_t7ibu_350", Ht = "_planPrice_t7ibu_366", jt = "_offer_t7ibu_378", Ut = "_offerLead_t7ibu_387", zt = "_perks_t7ibu_391", qt = "_offerButton_t7ibu_410", Wt = "_meterList_t7ibu_415", Vt = "_meter_t7ibu_415", Yt = "_meterHead_t7ibu_436", Gt = "_meterName_t7ibu_443", Kt = "_meterValue_t7ibu_457", Xt = "_track_t7ibu_469", Zt = "_ahead_t7ibu_477", Jt = "_used_t7ibu_478", Qt = "_meterFoot_t7ibu_492", en = "_meterNote_t7ibu_502", tn = "_legend_t7ibu_518", nn = "_slackMark_t7ibu_531", sn = "_alertList_t7ibu_535", an = "_alert_t7ibu_230", rn = "_alertInner_t7ibu_544", on = "_amount_t7ibu_556", cn = "_alertMeta_t7ibu_588", ln = "_channels_t7ibu_606", un = "_channel_t7ibu_606", dn = "_remove_t7ibu_612", hn = "_iconButton_t7ibu_613", mn = "_download_t7ibu_614", pn = "_slack_t7ibu_531", fn = "_add_t7ibu_666", _n = "_alertFoot_t7ibu_684", gn = "_invoices_t7ibu_720", bn = "_table_t7ibu_724", yn = "_num_t7ibu_744", xn = "_action_t7ibu_749", wn = "_invoiceName_t7ibu_755", Nn = "_invoiceNumber_t7ibu_761", kn = "_status_t7ibu_769", vn = "_statusInline_t7ibu_798", $n = "_downloadIcon_t7ibu_816", Mn = "_spinner_t7ibu_828", Sn = "_scrim_t7ibu_844", Cn = "_sheetContent_t7ibu_868", Ln = "_sheetHead_t7ibu_872", Tn = "_limits_t7ibu_884", An = "_charges_t7ibu_920", In = "_due_t7ibu_938", Dn = "_sheetNote_t7ibu_944", Rn = "_simulated_t7ibu_945", Bn = "_declined_t7ibu_946", Pn = "_sheetActions_t7ibu_957", Fn = "_sheetDone_t7ibu_968", On = "_doneCheck_t7ibu_982", En = "_issued_t7ibu_1012", Hn = "_statusCol_t7ibu_1036", i = {
  root: dt,
  srOnly: ht,
  header: mt,
  grid: pt,
  panel: ft,
  sheet: _t,
  panelHead: gt,
  muted: bt,
  spendHead: yt,
  stat: xt,
  planNow: wt,
  big: Nt,
  substats: kt,
  chart: vt,
  gridLine: $t,
  axis: Mt,
  budget: St,
  tick: Ct,
  alertRule: Lt,
  area: Tt,
  line: At,
  projection: It,
  today: Dt,
  cursor: Rt,
  tip: Bt,
  pace: Pt,
  paceText: Ft,
  plan: Ot,
  planName: Et,
  planPrice: Ht,
  offer: jt,
  offerLead: Ut,
  perks: zt,
  offerButton: qt,
  meterList: Wt,
  meter: Vt,
  meterHead: Yt,
  meterName: Gt,
  meterValue: Kt,
  track: Xt,
  ahead: Zt,
  used: Jt,
  meterFoot: Qt,
  meterNote: en,
  legend: tn,
  slackMark: nn,
  alertList: sn,
  alert: an,
  alertInner: rn,
  amount: on,
  alertMeta: cn,
  channels: ln,
  channel: un,
  remove: dn,
  iconButton: hn,
  download: mn,
  slack: pn,
  add: fn,
  alertFoot: _n,
  invoices: gn,
  table: bn,
  num: yn,
  action: xn,
  invoiceName: wn,
  invoiceNumber: Nn,
  status: kn,
  statusInline: vn,
  downloadIcon: $n,
  spinner: Mn,
  scrim: Sn,
  sheetContent: Cn,
  sheetHead: Ln,
  limits: Tn,
  charges: An,
  due: In,
  sheetNote: Dn,
  simulated: Rn,
  declined: Bn,
  sheetActions: Pn,
  sheetDone: Fn,
  doneCheck: On,
  issued: En,
  statusCol: Hn
}, xe = 5, we = (e) => [...e].sort((n, s) => n.amount - s.amount);
function jn(e) {
  const n = e.replace(/[\s,]/g, "");
  if (!/^\d+(\.\d+)?$/.test(n)) return null;
  const s = Number(n);
  return s > 0 ? s : null;
}
let Un = 0;
const Ne = "add";
function zn({ alerts: e, onChange: n, model: s, period: a, budget: o, currency: u, reduced: d, announce: b }) {
  const [m, x] = F({}), [y, g] = F([]), p = k(/* @__PURE__ */ new Map()), h = k(/* @__PURE__ */ new Map()), w = k(null), $ = k(null), M = k(/* @__PURE__ */ new Set()), S = k(null), D = qe(u), R = We(u), I = (_, C) => n(e.map((v) => v.id === _ ? { ...v, ...C } : v)), T = (_) => {
    x(({ [_]: v, ...c }) => c);
    const C = we(e);
    C.some((v, c) => v.id !== e[c].id) && ($.current = new Map([...p.current].map(([v, c]) => [v, c.getBoundingClientRect().top])), n(C));
  }, A = (_) => {
    const C = e.findIndex((v) => v.id === _.id);
    g((v) => [...v, { alert: _, index: C }]), n(e.filter((v) => v.id !== _.id)), b(`Removed the ${B(_.amount, u)} alert`), S.current = Ne;
  }, O = () => {
    if (e.length >= xe) return;
    const _ = `alert-${Date.now().toString(36)}-${Un++}`;
    M.current.add(_), S.current = _, n(we([...e, { id: _, amount: et(e, s.spent, o), email: !0, slack: !1 }])), b("Alert added");
  };
  P(() => {
    const _ = $.current;
    if ($.current = null, _ && !d)
      for (const [C, v] of p.current) {
        const c = _.get(C);
        if (c === void 0) continue;
        const r = c - v.getBoundingClientRect().top;
        Math.abs(r) > 0.5 && v.animate([{ transform: `translateY(${r}px)` }, { transform: "none" }], { duration: 420, easing: V });
      }
    for (const C of M.current) {
      const v = p.current.get(C);
      if (!v) continue;
      M.current.delete(C);
      const c = v.offsetHeight, r = d ? [{ opacity: 0 }, { opacity: 1 }] : [{ height: "0px", opacity: 0 }, { height: `${c}px`, opacity: 1 }];
      v.animate(r, { duration: d ? 160 : 320, easing: V });
    }
    S.current && ((S.current === Ne ? w.current : h.current.get(S.current))?.focus(), S.current = null);
  });
  const U = (_, C) => {
    if (!_ || _.dataset.leaving) return;
    _.dataset.leaving = "true";
    const v = () => g((c) => c.filter((r) => r.alert.id !== C));
    if (d) {
      _.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }).onfinish = v;
      return;
    }
    _.animate([{ height: `${_.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 280, easing: V, fill: "forwards" }).onfinish = v;
  }, z = e.map((_) => ({ alert: _, gone: !1 }));
  for (const _ of y) z.splice(Math.min(_.index, z.length), 0, { alert: _.alert, gone: !0 });
  return /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t("ul", { className: i.alertList, children: z.map(({ alert: _, gone: C }) => {
      const v = B(_.amount, u), c = Qe(s, a, _.amount, o);
      return /* @__PURE__ */ t(
        "li",
        {
          className: i.alert,
          "aria-hidden": C || void 0,
          ref: (r) => {
            if (C)
              return p.current.delete(_.id), U(r, _.id);
            r ? p.current.set(_.id, r) : p.current.delete(_.id);
          },
          children: /* @__PURE__ */ l("div", { className: i.alertInner, children: [
            /* @__PURE__ */ l("label", { className: i.amount, children: [
              /* @__PURE__ */ l("span", { className: i.srOnly, children: [
                "Alert amount in ",
                R
              ] }),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: D }),
              /* @__PURE__ */ t(
                "input",
                {
                  ref: (r) => {
                    r && !C ? h.current.set(_.id, r) : h.current.delete(_.id);
                  },
                  inputMode: "numeric",
                  value: m[_.id] ?? String(_.amount),
                  disabled: C,
                  onChange: (r) => {
                    const f = r.target.value;
                    x((L) => ({ ...L, [_.id]: f }));
                    const N = jn(f);
                    N !== null && N !== _.amount && I(_.id, { amount: N });
                  },
                  onKeyDown: (r) => {
                    r.key === "Enter" && r.currentTarget.blur();
                  },
                  onBlur: () => !C && T(_.id)
                }
              )
            ] }),
            c.sent ? /* @__PURE__ */ l("span", { className: i.alertMeta, title: `Sent ${c.label}`, children: [
              /* @__PURE__ */ t(he, { size: 12 }),
              /* @__PURE__ */ t("span", { className: i.srOnly, children: "Sent " }),
              c.label
            ] }) : /* @__PURE__ */ l("span", { className: i.alertMeta, title: `${c.label} of budget`, children: [
              c.label,
              /* @__PURE__ */ t("span", { className: i.srOnly, children: " of budget" })
            ] }),
            /* @__PURE__ */ l("span", { className: i.channels, children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: i.channel,
                  "aria-pressed": _.email,
                  "aria-label": `Email at ${v}`,
                  disabled: C,
                  onClick: () => I(_.id, { email: !_.email }),
                  children: /* @__PURE__ */ t(He, {})
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: i.channel,
                  "data-brand": "",
                  "aria-pressed": _.slack,
                  "aria-label": `Slack at ${v}`,
                  disabled: C,
                  onClick: () => I(_.id, { slack: !_.slack }),
                  children: /* @__PURE__ */ t(Ue, { className: i.slack })
                }
              ),
              /* @__PURE__ */ t("button", { type: "button", className: i.remove, "aria-label": `Remove the ${v} alert`, disabled: C, onClick: () => A(_), children: /* @__PURE__ */ t(je, {}) })
            ] })
          ] })
        },
        _.id
      );
    }) }),
    /* @__PURE__ */ t("div", { className: i.alertFoot, children: /* @__PURE__ */ l("button", { ref: w, type: "button", className: i.add, disabled: e.length >= xe, onClick: O, children: [
      /* @__PURE__ */ t(rt, {}),
      "Add alert"
    ] }) })
  ] });
}
const qn = "_counter_1nux0_1", Wn = "_value_1nux0_6", Vn = "_symbol_1nux0_11", Yn = "_column_1nux0_17", Gn = "_sizer_1nux0_25", Kn = "_glyph_1nux0_29", Xn = "_next_1nux0_35", Zn = "_srOnly_1nux0_39", K = {
  counter: qn,
  value: Wn,
  symbol: Vn,
  column: Yn,
  sizer: Gn,
  glyph: Kn,
  next: Xn,
  srOnly: Zn
}, Jn = /^([^\d]*)(\d[\d,]*)(?:\.(\d+))?(.*)$/;
function ke(e) {
  const n = Jn.exec(e);
  if (!n) return [{ key: "text", digit: !1, char: e }];
  const [, s, a, o = "", u] = n, d = [];
  s && d.push({ key: "prefix", digit: !1, char: s });
  let b = a.replace(/,/g, "").length;
  for (const m of a)
    m === "," ? d.push({ key: `g${b}`, digit: !1, char: m }) : d.push({ key: `i${--b}`, digit: !0, char: m });
  return o && d.push({ key: "dot", digit: !1, char: "." }), [...o].forEach((m, x) => d.push({ key: `f${x}`, digit: !0, char: m })), u && d.push({ key: "suffix", digit: !1, char: u }), d;
}
const ve = (e) => parseFloat(e.replace("−", "-").replace(/[^\d.-]/g, "")) || 0;
function Qn(e, n) {
  const s = ke(e), a = ke(n), o = (p, h) => {
    const w = p.find(($) => $.key === h);
    return w ? +w.char : null;
  }, u = (p) => a.find((h) => h.key === p) ?? s.find((h) => h.key === p), d = (p, h) => p.filter((w) => w.key[0] === h).length, b = Math.max(d(s, "i"), d(a, "i")), m = Math.max(d(s, "f"), d(a, "f")), x = [], y = (p) => {
    const h = u(p);
    h && x.push({ ...h, from: null, to: null });
  }, g = (p) => {
    const h = o(s, p), w = o(a, p);
    x.push({ key: p, digit: !0, char: String(w ?? h), from: h, to: w });
  };
  y("text"), y("prefix");
  for (let p = b - 1; p >= 0; p--)
    y(`g${p + 1}`), g(`i${p}`);
  m && y("dot");
  for (let p = 0; p < m; p++) g(`f${p}`);
  return y("suffix"), x;
}
const $e = (e) => String((e % 10 + 10) % 10);
function es({ value: e, initial: n, reduced: s }) {
  const a = e.replace(/ /g, " "), [o, u] = F(() => s ? a : (n ?? a).replace(/ /g, " ")), d = Qn(o, a), b = k(/* @__PURE__ */ new Map()), m = k(() => {
  }), x = k(() => {
  }), y = k(null);
  if (!y.current) {
    const g = new G(1, 5e-4, 17.5), p = new re((h) => (g.step(h), m.current(), g.resting ? (x.current(), !1) : !0));
    y.current = { p: g, ticker: p };
  }
  return m.current = () => {
    const g = y.current.p.x, p = ve(a) >= ve(o);
    for (const h of d) {
      const w = b.current.get(h.key);
      if (!w || !h.digit) continue;
      const [$, M, S] = w.children;
      if (h.from === null || h.to === null) {
        const A = h.from === null ? g : 1 - g;
        M.textContent = String(h.to ?? h.from), S.textContent = "", w.style.width = A < 1 ? `${$.offsetWidth * A}px` : "", w.style.opacity = A < 1 ? String(A * A) : "";
        continue;
      }
      let D = h.to;
      p && D < h.from && (D += 10), !p && D > h.from && (D -= 10);
      const R = h.from + (D - h.from) * g, I = Math.floor(R + 1e-9), T = Math.min(1, Math.max(0, R - I));
      if (M.textContent = $e(I), S.textContent = T > 0 ? $e(I + 1) : "", T === 0) {
        M.style.cssText = S.style.cssText = "";
        continue;
      }
      M.style.cssText = `transform: translateY(${-T}em); opacity: ${1 - T}; filter: blur(${(2 * T).toFixed(2)}px)`, S.style.cssText = `transform: translateY(${1 - T}em); opacity: ${T}; filter: blur(${(2 * (1 - T)).toFixed(2)}px)`;
    }
  }, x.current = () => {
    o !== a && u(a);
  }, P(() => {
    const g = y.current;
    if (o === a) {
      g.ticker.stop(), g.p.snap(1), m.current();
      return;
    }
    if (s) {
      u(a);
      return;
    }
    g.p.snap(0), g.p.target = 1, m.current(), g.ticker.kick();
  }, [o, a, s]), P(() => () => y.current?.ticker.stop(), []), /* @__PURE__ */ l("span", { className: K.counter, children: [
    /* @__PURE__ */ t("span", { className: K.srOnly, children: a }),
    /* @__PURE__ */ t("span", { className: K.value, "aria-hidden": "true", children: d.map(
      (g) => g.digit ? /* @__PURE__ */ l(
        "span",
        {
          className: K.column,
          ref: (p) => {
            p ? b.current.set(g.key, p) : b.current.delete(g.key);
          },
          children: [
            /* @__PURE__ */ t("span", { className: K.sizer, children: "0" }),
            /* @__PURE__ */ t("span", { className: K.glyph }),
            /* @__PURE__ */ t("span", { className: `${K.glyph} ${K.next}` })
          ]
        },
        g.key
      ) : /* @__PURE__ */ t("span", { className: K.symbol, children: g.char }, g.key)
    ) })
  ] });
}
const ts = { label: "Sep", start: "2026-09-01", days: 30, today: 24 }, ns = [
  38.2,
  41.6,
  36.9,
  44.1,
  52.8,
  29.4,
  27.1,
  47.3,
  49.9,
  51.2,
  55.6,
  58.3,
  33.8,
  31.2,
  54.7,
  57.9,
  62.4,
  60.1,
  64.8,
  38.6,
  35.1,
  66.2,
  69.4,
  78.2
], ss = [
  { id: "requests", name: "API requests", unit: "requests", used: 842e4, limit: 1e7, overage: "€2 per extra million" },
  { id: "bandwidth", name: "Bandwidth", unit: "gigabytes", used: 1840, limit: 2e3, overage: "€0.08 per extra GB" },
  { id: "build", name: "Build minutes", unit: "minutes", used: 3120, limit: 6e3, overage: "€0.01 per extra minute" },
  { id: "functions", name: "Function invocations", unit: "invocations", used: 214e5, limit: 5e7, overage: "€0.60 per extra million" },
  { id: "seats", name: "Seats", unit: "seats", used: 18, limit: 20, overage: "€19 per extra seat" }
], as = {
  id: "pro",
  name: "Pro",
  price: 249,
  limits: { requests: 1e7, bandwidth: 2e3, build: 6e3, functions: 5e7, seats: 20 },
  perks: ["Email support", "7 day log retention"]
}, rs = {
  id: "scale",
  name: "Scale",
  price: 699,
  limits: { requests: 25e6, bandwidth: 5e3, build: 12e3, functions: 1e8, seats: 50 },
  perks: ["Priority support", "30 day log retention", "SAML single sign-on"]
}, is = [
  { id: "alert-1000", amount: 1e3, email: !0, slack: !1 },
  { id: "alert-1500", amount: 1500, email: !0, slack: !0 }
], os = [
  { id: "inv-008", number: "NW-2026-008", period: "August 2026", issued: "2026-09-01", amount: 1742.18, status: "paid" },
  { id: "inv-007", number: "NW-2026-007", period: "July 2026", issued: "2026-08-01", amount: 1618.4, status: "paid" },
  { id: "inv-006", number: "NW-2026-006", period: "June 2026", issued: "2026-07-01", amount: 1480.07, status: "paid" },
  { id: "inv-005", number: "NW-2026-005", period: "May 2026", issued: "2026-06-01", amount: 1302.55, status: "refunded" },
  { id: "inv-004", number: "NW-2026-004", period: "April 2026", issued: "2026-05-01", amount: 1211.9, status: "paid" }
], cs = { brand: "Visa", last4: "4242", expires: "08/28" }, ls = "_button_e53ek_1", us = "_primary_e53ek_42", ds = "_secondary_e53ek_48", hs = "_ghost_e53ek_54", ms = "_loader_e53ek_106", ps = "_spinner_e53ek_124", fs = "_spin_e53ek_124", _s = "_labelSlot_e53ek_144", gs = "_loadingLabel_e53ek_152", bs = "_labelContent_e53ek_156", ys = "_labelPhase_e53ek_163", X = {
  button: ls,
  primary: us,
  secondary: ds,
  ghost: hs,
  loader: ms,
  spinner: ps,
  spin: fs,
  labelSlot: _s,
  loadingLabel: gs,
  labelContent: bs,
  labelPhase: ys,
  "phase-in": "_phase-in_e53ek_1",
  "phase-out": "_phase-out_e53ek_1"
}, xs = 160, Me = (...e) => e.filter(Boolean).join(" ");
function de({ variant: e, label: n, labelKey: s, loading: a = !1, reduced: o, className: u, ...d }) {
  const [b, m] = F({ key: s, node: n }), [x, y] = F(null);
  b.key !== s && (y(b), m({ key: s, node: n }));
  const g = k(null), p = k(null), h = k(null);
  se(() => {
    if (!x) return;
    const $ = setTimeout(() => y(null), o ? 0 : xs);
    return () => clearTimeout($);
  }, [x, o]);
  const w = k(null);
  return P(() => {
    const $ = g.current, M = p.current;
    if (!$ || !M) return;
    const S = M.getBoundingClientRect().width, D = h.current && !h.current.spring.resting, R = D ? h.current.spring.x : w.current ?? S;
    if (w.current = S, o || Math.abs(S - R) < 0.5) {
      h.current?.ticker.stop(), $.style.width = "";
      return;
    }
    if (!h.current) {
      const A = new G(R, 0.05), O = new re((U) => (A.step(U), g.current && (g.current.style.width = A.resting ? "" : `${A.x}px`), !A.resting));
      h.current = { spring: A, ticker: O };
    }
    const { spring: I, ticker: T } = h.current;
    D || I.snap(R), I.target = S, $.style.width = `${I.x}px`, T.kick();
  }, [s, o]), P(() => () => h.current?.ticker.stop(), []), /* @__PURE__ */ l("button", { type: "button", className: Me(X.button, X[e], u), "aria-busy": a || void 0, ...d, children: [
    /* @__PURE__ */ t("span", { className: X.loader, "data-on": a || void 0, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: X.spinner }) }),
    /* @__PURE__ */ t("span", { ref: g, className: Me(X.labelSlot, a && X.loadingLabel), children: /* @__PURE__ */ l("span", { className: X.labelContent, children: [
      x && /* @__PURE__ */ t("span", { className: X.labelPhase, "data-phase": "out", "aria-hidden": "true", children: x.node }, `out-${x.key}`),
      /* @__PURE__ */ t("span", { ref: p, className: X.labelPhase, "data-phase": x ? "in" : void 0, children: n }, s)
    ] }) })
  ] });
}
const Se = { paid: "Paid", open: "Open", refunded: "Refunded", failed: "Failed" }, ws = 600, Ns = 1800;
function ks({ invoices: e, payment: n, currency: s, onDownload: a, reduced: o }) {
  return /* @__PURE__ */ l("section", { className: `${i.panel} ${i.invoices}`, "aria-labelledby": "usage-billing-invoices", children: [
    /* @__PURE__ */ l("div", { className: i.panelHead, children: [
      /* @__PURE__ */ t("h3", { id: "usage-billing-invoices", children: "Invoices" }),
      /* @__PURE__ */ l("span", { className: i.muted, children: [
        /* @__PURE__ */ t(it, {}),
        n.brand,
        " ending ",
        n.last4
      ] })
    ] }),
    /* @__PURE__ */ l("table", { className: i.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ l("tr", { children: [
        /* @__PURE__ */ t("th", { scope: "col", children: "Invoice" }),
        /* @__PURE__ */ t("th", { scope: "col", className: i.issued, children: "Issued" }),
        /* @__PURE__ */ t("th", { scope: "col", className: i.num, children: "Amount" }),
        /* @__PURE__ */ t("th", { scope: "col", className: i.statusCol, children: "Status" }),
        /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t("span", { className: i.srOnly, children: "Download" }) })
      ] }) }),
      /* @__PURE__ */ t("tbody", { children: e.map((u) => /* @__PURE__ */ l("tr", { children: [
        /* @__PURE__ */ l("td", { children: [
          /* @__PURE__ */ t("span", { className: i.invoiceName, children: u.period }),
          /* @__PURE__ */ t("span", { className: i.invoiceNumber, children: u.number })
        ] }),
        /* @__PURE__ */ t("td", { className: i.issued, children: Ve(u.issued) }),
        /* @__PURE__ */ l("td", { className: i.num, children: [
          B(u.amount, s),
          /* @__PURE__ */ t("span", { className: `${i.status} ${i.statusInline}`, "data-status": u.status, "aria-hidden": "true", children: Se[u.status] })
        ] }),
        /* @__PURE__ */ t("td", { className: i.statusCol, children: /* @__PURE__ */ t("span", { className: i.status, "data-status": u.status, children: Se[u.status] }) }),
        /* @__PURE__ */ t("td", { className: i.action, children: /* @__PURE__ */ t(vs, { invoice: u, onDownload: a, reduced: o }) })
      ] }, u.id)) })
    ] })
  ] });
}
const Ce = {
  idle: () => /* @__PURE__ */ t(ot, {}),
  loading: () => /* @__PURE__ */ t("span", { className: i.spinner }),
  done: () => /* @__PURE__ */ t(he, { size: 15 })
};
function vs({ invoice: e, onDownload: n, reduced: s }) {
  const [a, o] = F("idle"), [u, d] = F(null), b = k(a), m = k(null), x = k(null), y = k(!0);
  se(() => (y.current = !0, () => {
    y.current = !1;
  }), []), b.current !== a && (d({ state: b.current, key: Date.now() }), b.current = a), P(() => {
    if (!u) return;
    const w = { opacity: 0, transform: "scale(0.6)", filter: "blur(2px)" }, $ = { opacity: 1, transform: "none", filter: "blur(0px)" }, M = s ? 120 : 260, S = (R, I) => s ? [{ opacity: R.opacity }, { opacity: I.opacity }] : [R, I];
    m.current?.animate(S(w, $), { duration: M, easing: V });
    const D = x.current?.animate(S($, w), { duration: M * 0.8, easing: V, fill: "forwards" });
    D && (D.onfinish = () => d(null));
  }, [u, s]), se(() => {
    if (a !== "done") return;
    const w = setTimeout(() => o("idle"), Ns);
    return () => clearTimeout(w);
  }, [a]);
  const g = async () => {
    if (a === "idle") {
      o("loading");
      try {
        n ? await n(e) : await new Promise((w) => setTimeout(w, ws)), y.current && o("done");
      } catch {
        y.current && o("idle");
      }
    }
  }, p = Ce[a], h = u ? Ce[u.state] : null;
  return /* @__PURE__ */ l(
    "button",
    {
      type: "button",
      className: i.download,
      "data-state": a,
      "aria-label": a === "done" ? `${e.number} downloaded` : `Download ${e.number} as PDF`,
      onClick: g,
      children: [
        h && /* @__PURE__ */ t("span", { ref: x, className: i.downloadIcon, "aria-hidden": "true", children: /* @__PURE__ */ t(h, {}) }, `out-${u.key}`),
        /* @__PURE__ */ t("span", { ref: m, className: i.downloadIcon, "aria-hidden": "true", children: /* @__PURE__ */ t(p, {}) }, a)
      ]
    }
  );
}
const $s = "_frame_1sutg_2", Ms = "_track_1sutg_13", Ss = "_glyph_1sutg_18", Cs = "_ghost_1sutg_23", Ls = "_srOnly_1sutg_31", te = {
  frame: $s,
  track: Ms,
  glyph: Ss,
  ghost: Cs,
  srOnly: Ls
}, le = "cubic-bezier(0.22, 1, 0.36, 1)";
function ae({ text: e, reduced: n }) {
  const s = k(null), a = k(null), o = k({ text: e, width: 0 });
  return P(() => {
    const u = s.current, d = a.current, b = o.current, m = d?.offsetWidth ?? 0;
    if (o.current = { text: e, width: m }, !u || !d || b.text === e || n) return;
    u.animate([{ width: `${b.width}px` }, { width: `${m}px` }], { duration: 380, easing: le }), [...d.children].forEach(
      (y, g) => y.animate(
        [
          { opacity: 0, filter: "blur(3px)", transform: "translateY(0.3em)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: 320, delay: 60 + g * 16, easing: le, fill: "backwards" }
      )
    );
    const x = document.createElement("span");
    x.className = te.ghost, x.textContent = b.text, u.appendChild(x), x.animate(
      [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(3px)" }
      ],
      { duration: 200, easing: le, fill: "forwards" }
    ).onfinish = () => x.remove();
  }, [e, n]), /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t("span", { className: te.srOnly, children: e }),
    /* @__PURE__ */ t("span", { ref: s, className: te.frame, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: a, className: te.track, children: [...e].map((u, d) => /* @__PURE__ */ t("span", { className: te.glyph, children: u }, `${d}${u}`)) }) })
  ] });
}
const Ts = 0.06, Le = (e) => e >= 1 ? "none" : `scaleX(${+e.toFixed(4)})`;
function As({ views: e, reduced: n }) {
  const s = k(/* @__PURE__ */ new Map()), a = k(/* @__PURE__ */ new Map()), o = k(null);
  o.current || (o.current = new re((d) => {
    let b = !1;
    for (const m of a.current.values()) {
      if (m.wait > 0) {
        m.wait -= d, b = !0;
        continue;
      }
      m.used.step(d), m.ahead.step(d), b ||= !m.used.resting || !m.ahead.resting;
    }
    return u(), b;
  }));
  const u = () => {
    for (const [d, b] of a.current) {
      const m = s.current.get(d);
      m?.used && (m.used.style.transform = Le(Math.max(0, b.used.x))), m?.ahead && (m.ahead.style.transform = Le(Math.max(0, b.ahead.x)));
    }
  };
  return P(() => {
    let d = !1;
    e.forEach((b, m) => {
      const x = Math.min(1, b.meter.used / b.limit), y = Math.min(1, b.projected / b.limit);
      let g = a.current.get(b.meter.id);
      g || (g = { used: new G(n ? x : 0, 5e-4), ahead: new G(n ? y : 0, 5e-4), wait: n ? 0 : m * Ts }, a.current.set(b.meter.id, g)), g.used.target = x, g.ahead.target = y, n ? (g.used.snap(), g.ahead.snap()) : (!g.used.resting || !g.ahead.resting) && (d = !0);
    }), u(), d && o.current.kick();
  }), P(() => () => o.current?.stop(), []), /* @__PURE__ */ t("ul", { className: i.meterList, children: e.map((d) => /* @__PURE__ */ l("li", { className: i.meter, "data-tone": d.tone, children: [
    /* @__PURE__ */ l("div", { className: i.meterHead, children: [
      /* @__PURE__ */ l("span", { className: i.meterName, children: [
        d.tone !== "ok" && /* @__PURE__ */ t(Ee, {}),
        d.meter.name
      ] }),
      /* @__PURE__ */ l("span", { className: i.meterValue, children: [
        /* @__PURE__ */ t("strong", { children: d.usedLabel }),
        " of",
        " ",
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(ae, { text: d.limitLabel, reduced: n }) })
      ] })
    ] }),
    /* @__PURE__ */ l(
      "div",
      {
        className: i.track,
        role: "meter",
        "aria-label": d.meter.name,
        "aria-valuemin": 0,
        "aria-valuemax": d.limit,
        "aria-valuenow": d.meter.used,
        "aria-valuetext": d.valueText,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: i.ahead,
              ref: (b) => {
                const m = s.current.get(d.meter.id) ?? { used: null, ahead: null };
                m.ahead = b, s.current.set(d.meter.id, m);
              }
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: i.used,
              ref: (b) => {
                const m = s.current.get(d.meter.id) ?? { used: null, ahead: null };
                m.used = b, s.current.set(d.meter.id, m);
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l("div", { className: i.meterFoot, children: [
      /* @__PURE__ */ t("span", { className: i.meterNote, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(ae, { text: d.note, reduced: n }) }) }),
      /* @__PURE__ */ t("span", { children: d.meter.overage })
    ] })
  ] }, d.meter.id)) });
}
const Is = 188, Te = 12, Y = 166, Ds = 56, Ae = 64, Ie = (e, n) => `${e.toFixed(1)},${n.toFixed(1)}`;
function Rs({ period: e, daily: n, model: s, budget: a, alerts: o, currency: u, reduced: d }) {
  const b = k(null), [m, x] = F(0), [y, g] = F(null), p = k({
    budgetLine: null,
    budgetText: null,
    area: null,
    line: null,
    projection: null,
    today: null,
    rules: /* @__PURE__ */ new Map()
  }), h = Math.max(0, m - Ds), w = Y - Te, { days: $, today: M } = e, S = (c) => (c - 1) / Math.max(1, $ - 1) * h, D = Xe([a, s.projected, ...o.map((c) => c.amount)]), R = k(null);
  if (!R.current) {
    const c = {
      top: new G(D, 0.01),
      rules: /* @__PURE__ */ new Map(),
      ticker: new re((r) => {
        c.top.step(r);
        let f = !c.top.resting;
        for (const N of c.rules.values())
          N.step(r), f ||= !N.resting;
        return I.current(), f;
      })
    };
    R.current = c;
  }
  const I = k(() => {
  });
  I.current = () => {
    const c = R.current, r = p.current;
    if (!h) return;
    const f = (j) => Y - j / c.top.x * w, N = f(a);
    r.budgetLine?.setAttribute("y1", String(N)), r.budgetLine?.setAttribute("y2", String(N)), r.budgetText?.setAttribute("y", String(N + 4));
    const E = `M${n.map((j, q) => Ie(S(q + 1), f(s.cumulative[q]))).join("L")}`;
    r.line?.setAttribute("d", E), r.area?.setAttribute("d", `${E}L${S(M).toFixed(1)},${Y}L0,${Y}Z`);
    const H = [];
    for (let j = M; j <= $; j++) H.push(Ie(S(j), f(s.at(j))));
    r.projection?.setAttribute("d", M < $ ? `M${H.join("L")}` : ""), r.today?.setAttribute("cx", String(S(M))), r.today?.setAttribute("cy", String(f(s.spent)));
    for (const [j, q] of r.rules) {
      const ee = c.rules.get(j);
      ee && (q.style.transform = `translateY(${+f(ee.x).toFixed(3)}px)`);
    }
  }, P(() => {
    const c = R.current, r = new Set(o.map((f) => f.id));
    for (const f of c.rules.keys()) r.has(f) || c.rules.delete(f);
    for (const f of o) {
      const N = c.rules.get(f.id);
      N ? N.target = f.amount : c.rules.set(f.id, new G(f.amount, 0.05));
    }
    if (c.top.target = D, d || !h) {
      c.top.snap();
      for (const f of c.rules.values()) f.snap();
    }
    I.current(), !d && h && c.ticker.kick();
  }), P(() => () => R.current?.ticker.stop(), []), P(() => {
    const c = b.current;
    if (!c) return;
    const r = new ResizeObserver(() => x(Math.floor(c.getBoundingClientRect().width)));
    return r.observe(c), () => r.disconnect();
  }, []);
  const T = k(!1);
  P(() => {
    if (!m || T.current) return;
    T.current = !0;
    const c = p.current, r = (f, N, L) => f?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: L, delay: N, easing: V, fill: "backwards" });
    if (d) {
      for (const f of [c.line, c.area, c.projection, c.today]) r(f, 0, 160);
      return;
    }
    c.line?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "backwards" }), r(c.area, 150, 700), r(c.projection, 750, 360), r(c.today, 750, 360), c.rules.forEach((f, N) => {
      const L = o.findIndex((E) => E.id === N);
      r(f, 820 + L * 60, 360);
    });
  }, [m]);
  const A = (c) => {
    const r = b.current.getBoundingClientRect(), f = h ? (c - r.left) / h : 0;
    return Math.min($, Math.max(1, Math.round(f * ($ - 1)) + 1));
  }, O = (c) => g(A(c.clientX)), U = (c) => {
    c.key === "ArrowLeft" || c.key === "ArrowRight" ? (c.preventDefault(), g(Math.min($, Math.max(1, (y ?? M) + (c.key === "ArrowRight" ? 1 : -1))))) : c.key === "Escape" && y !== null && g(null);
  }, z = (c) => Y - c / D * w, _ = Ze($, h), C = `Spend so far ${B(s.spent, u)}, projected ${B(s.projected, u)} by ${J(e, $)}, budget ${B(a, u)}.`, v = y === null ? 0 : S(y);
  return /* @__PURE__ */ l(
    "div",
    {
      ref: b,
      className: i.chart,
      tabIndex: 0,
      role: "img",
      "aria-label": C,
      onPointerMove: O,
      onPointerLeave: () => g(null),
      onKeyDown: U,
      onBlur: () => g(null),
      children: [
        m > 0 && /* @__PURE__ */ l("svg", { width: m, height: Is, "aria-hidden": "true", children: [
          [1, 2, 3].map((c) => /* @__PURE__ */ t("line", { className: i.gridLine, x1: 0, x2: h, y1: Y - w / 4 * c, y2: Y - w / 4 * c }, c)),
          /* @__PURE__ */ t("line", { className: i.axis, x1: 0, x2: h, y1: Y, y2: Y }),
          /* @__PURE__ */ l("g", { className: i.budget, children: [
            /* @__PURE__ */ t("line", { ref: (c) => {
              p.current.budgetLine = c;
            }, x1: 0, x2: h }),
            /* @__PURE__ */ t("text", { ref: (c) => {
              p.current.budgetText = c;
            }, x: h + 8, children: B(a, u, 0) })
          ] }),
          o.map((c) => /* @__PURE__ */ l(
            "g",
            {
              className: i.alertRule,
              ref: (r) => {
                r ? p.current.rules.set(c.id, r) : p.current.rules.delete(c.id);
              },
              children: [
                /* @__PURE__ */ t("line", { x1: 0, x2: h, y1: 0, y2: 0 }),
                /* @__PURE__ */ t("circle", { cx: h, cy: 0, r: 2.5 }),
                /* @__PURE__ */ t("text", { x: h + 8, y: 4, children: B(c.amount, u, 0) })
              ]
            },
            c.id
          )),
          /* @__PURE__ */ t("path", { ref: (c) => {
            p.current.area = c;
          }, className: i.area }),
          /* @__PURE__ */ t("path", { ref: (c) => {
            p.current.line = c;
          }, className: i.line, pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 0 }),
          /* @__PURE__ */ t("path", { ref: (c) => {
            p.current.projection = c;
          }, className: i.projection }),
          /* @__PURE__ */ t("circle", { ref: (c) => {
            p.current.today = c;
          }, className: i.today, r: 3.5 }),
          y !== null && /* @__PURE__ */ l("g", { className: i.cursor, children: [
            /* @__PURE__ */ t("line", { x1: v, x2: v, y1: Te, y2: Y }),
            /* @__PURE__ */ t("circle", { cx: v, cy: z(s.at(y)), r: 3.5 })
          ] }),
          _.map((c, r) => /* @__PURE__ */ t("text", { className: i.tick, x: S(c), y: 182, textAnchor: r === 0 ? "start" : r === _.length - 1 ? "end" : "middle", children: J(e, c) }, c))
        ] }),
        y !== null && m > 0 && /* @__PURE__ */ l("div", { className: i.tip, style: { left: `${+Math.min(h - Ae, Math.max(Ae, v)).toFixed(3)}px` }, children: [
          /* @__PURE__ */ l("span", { children: [
            J(e, y),
            y > M && ", projected"
          ] }),
          /* @__PURE__ */ t("strong", { children: B(s.at(y), u) }),
          y <= M && /* @__PURE__ */ l("small", { children: [
            B(n[y - 1], u),
            " that day"
          ] })
        ] })
      ]
    }
  );
}
const Bs = 440, Ps = 12, Fs = 1150, Os = 1100;
function Es(e) {
  let n = 0;
  for (const s of document.elementsFromPoint(e, 1))
    for (let a = s; a && a !== document.body; a = a.parentElement) {
      const o = getComputedStyle(a).position;
      if (o === "fixed" || o === "sticky") {
        const u = a.getBoundingClientRect();
        u.top <= 1 && (n = Math.max(n, u.bottom));
        break;
      }
    }
  return n;
}
const De = (e, n) => {
  const s = e.getBoundingClientRect();
  return { x: s.left - n.left, y: s.top - n.top, w: s.width, h: s.height };
};
function Hs(e) {
  const { root: n, card: s, plan: a, upgrade: o, meters: u, period: d, payment: b, currency: m, reduced: x, onUpgrade: y, announce: g } = e, p = Be(), [h, w] = F("review"), $ = k(null), M = k(null), S = k(null), D = k(null), R = k(!1), I = k(e);
  I.current = e;
  const T = at(a, o, d), A = h === "paying", O = k(null);
  if (!O.current) {
    const r = {
      x: new G(0, 0.05),
      y: new G(0, 0.05),
      w: new G(0, 0.05),
      h: new G(0, 0.05),
      onRest: null,
      ticker: new re((f) => {
        for (const L of ["x", "y", "w", "h"]) r[L].step(f);
        U();
        const N = r.x.resting && r.y.resting && r.w.resting && r.h.resting;
        if (N && r.onRest) {
          const L = r.onRest;
          r.onRest = null, L();
        }
        return !N;
      })
    };
    O.current = r;
  }
  const U = () => {
    const r = O.current, f = $.current;
    f && (f.style.width = `${r.w.x}px`, f.style.height = `${r.h.x}px`, f.style.transform = `translateX(${r.x.x}px) translateY(${r.y.x}px)`);
  }, z = () => {
    const r = n.current.getBoundingClientRect(), f = s.current.getBoundingClientRect(), N = Math.min(Bs, r.width - Ps * 2);
    M.current.style.width = `${N}px`;
    const L = M.current.offsetHeight, E = Es(r.left + r.width / 2) + 24 - r.top;
    return { x: (r.width - N) / 2, y: Math.max(f.top - r.top - 24, E), w: N, h: L };
  }, _ = (r, f) => {
    const N = O.current;
    if (N.x.target = r.x, N.y.target = r.y, N.w.target = r.w, N.h.target = r.h, N.onRest = f ?? null, I.current.reduced) {
      for (const L of ["x", "y", "w", "h"]) N[L].snap();
      U(), N.onRest = null, f?.();
      return;
    }
    N.ticker.kick();
  };
  P(() => {
    const r = O.current, f = De(s.current, n.current.getBoundingClientRect()), N = z();
    if (x) {
      for (const [L, E] of Object.entries(N)) r[L].snap(E);
      U(), $.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: V });
    } else {
      for (const [L, E] of Object.entries(f)) r[L].snap(E);
      U(), _(N), M.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 70, easing: V, fill: "backwards" });
    }
    return S.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: x ? 160 : 220, easing: "ease-out" }), D.current?.focus({ preventScroll: !0 }), () => r.ticker.stop();
  }, []);
  const C = (r) => {
    if (R.current) return;
    R.current = !0;
    const f = n.current.getBoundingClientRect(), N = De(s.current, f), { reduced: L } = I.current, E = L ? 140 : 200;
    if (S.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: E, easing: "ease-out", fill: "forwards" }), L) {
      const q = $.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: E, easing: V, fill: "forwards" });
      q && (q.onfinish = () => I.current.onClosed(r));
      return;
    }
    M.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: V, fill: "forwards" });
    let H = !1;
    const j = () => {
      if (H) return;
      H = !0;
      const q = $.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "linear", fill: "forwards" });
      q && (q.onfinish = () => I.current.onClosed(r));
    };
    window.setTimeout(j, 300), _(N, j);
  };
  P(() => {
    if (R.current || !M.current) return;
    const r = O.current, f = M.current.offsetHeight;
    Math.abs(f - r.h.target) < 0.5 || _({ x: r.x.target, y: r.y.target, w: r.w.target, h: f });
  }, [h]), se(() => {
    if (h !== "done") return;
    D.current?.focus({ preventScroll: !0 });
    const r = window.setTimeout(() => C(!0), Os);
    return () => window.clearTimeout(r);
  }, [h]);
  const v = async () => {
    if (!A) {
      w("paying"), g(`Upgrading to ${o.name}`);
      try {
        y ? await y(o) : await new Promise((r) => window.setTimeout(r, Fs)), w("done"), g(`You are on ${o.name}. New limits apply right away.`);
      } catch {
        w("declined"), g("The payment was declined. Nothing was charged.");
      }
    }
  }, c = (r) => {
    if (r.key === "Escape") {
      r.stopPropagation(), !A && h !== "done" && C(!1);
      return;
    }
    if (r.key !== "Tab") return;
    const f = [...$.current.querySelectorAll("button:not(:disabled)")];
    if (!f.length) {
      r.preventDefault();
      return;
    }
    const N = f.indexOf(document.activeElement), L = r.shiftKey ? N <= 0 ? f.length - 1 : N - 1 : N === f.length - 1 ? 0 : N + 1;
    r.preventDefault(), f[L].focus();
  };
  return /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t("div", { ref: S, className: i.scrim, onClick: () => !A && h !== "done" && C(!1), "aria-hidden": "true" }),
    /* @__PURE__ */ t("div", { ref: $, className: i.sheet, role: "dialog", "aria-modal": "true", "aria-labelledby": p, onKeyDown: c, children: /* @__PURE__ */ t("div", { ref: M, className: i.sheetContent, children: h === "done" ? /* @__PURE__ */ l("div", { className: i.sheetDone, children: [
      /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "28", height: "28", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, className: i.doneCheck }) }),
      /* @__PURE__ */ l("h3", { id: p, ref: D, tabIndex: -1, children: [
        "You are on ",
        o.name
      ] }),
      /* @__PURE__ */ t("p", { children: "New limits apply right away." })
    ] }, "done") : /* @__PURE__ */ l("div", { children: [
      /* @__PURE__ */ l("div", { className: i.sheetHead, children: [
        /* @__PURE__ */ l("h3", { id: p, ref: D, tabIndex: -1, children: [
          "Upgrade to ",
          o.name
        ] }),
        /* @__PURE__ */ t("button", { type: "button", className: i.iconButton, "aria-label": "Close", disabled: A, onClick: () => C(!1), children: /* @__PURE__ */ t(je, { size: 16 }) })
      ] }),
      /* @__PURE__ */ l("table", { className: i.limits, children: [
        /* @__PURE__ */ t("caption", { className: i.srOnly, children: "Limits before and after the upgrade" }),
        /* @__PURE__ */ t("tbody", { children: u.map((r) => /* @__PURE__ */ l("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "row", children: r.name }),
          /* @__PURE__ */ t("td", { children: Z(a.limits[r.id] ?? r.limit, r.unit) }),
          /* @__PURE__ */ t("td", { "aria-hidden": "true", children: /* @__PURE__ */ t(ct, {}) }),
          /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t("strong", { children: Z(o.limits[r.id] ?? r.limit, r.unit) }) })
        ] }, r.id)) })
      ] }),
      /* @__PURE__ */ l("dl", { className: i.charges, children: [
        /* @__PURE__ */ l("div", { children: [
          /* @__PURE__ */ l("dt", { children: [
            o.name,
            ", ",
            T.daysLeft,
            " days"
          ] }),
          /* @__PURE__ */ t("dd", { children: B(T.charge, m) })
        ] }),
        /* @__PURE__ */ l("div", { children: [
          /* @__PURE__ */ l("dt", { children: [
            "Unused ",
            a.name,
            " time"
          ] }),
          /* @__PURE__ */ l("dd", { children: [
            "−",
            B(T.credit, m)
          ] })
        ] }),
        /* @__PURE__ */ l("div", { className: i.due, children: [
          /* @__PURE__ */ t("dt", { children: "Due today" }),
          /* @__PURE__ */ t("dd", { children: B(T.due, m) })
        ] })
      ] }),
      /* @__PURE__ */ l("p", { className: i.sheetNote, children: [
        "Then ",
        B(o.price, m),
        " a month. Charged to ",
        b.brand,
        " ending ",
        b.last4,
        "."
      ] }),
      h === "declined" && /* @__PURE__ */ t("p", { className: i.declined, children: "The payment was declined. Nothing was charged." }),
      /* @__PURE__ */ l("div", { className: i.sheetActions, children: [
        /* @__PURE__ */ t(de, { variant: "ghost", label: "Cancel", labelKey: "cancel", reduced: x, disabled: A, onClick: () => C(!1) }),
        /* @__PURE__ */ t(
          de,
          {
            variant: "primary",
            label: A ? "Upgrading" : `Pay ${B(T.due, m)}`,
            labelKey: A ? "busy" : "pay",
            loading: A,
            "aria-disabled": A || void 0,
            reduced: x,
            onClick: v
          }
        )
      ] }),
      !y && /* @__PURE__ */ t("p", { className: i.simulated, children: "Preview only. No payment is taken." })
    ] }, "review") }) })
  ] });
}
const js = (e) => e.replace(/\d/g, "0");
function Ws({
  period: e = ts,
  daily: n = ns,
  budget: s = 2e3,
  meters: a = ss,
  plan: o = as,
  upgrade: u = rs,
  defaultAlerts: d = is,
  onAlertsChange: b,
  invoices: m = os,
  payment: x = cs,
  onUpgrade: y,
  onDownloadInvoice: g,
  currency: p = "EUR",
  className: h
}) {
  const w = ut(), $ = Be(), M = k(null), S = k(null), D = k(null), [R, I] = F(d), [T, A] = F(o), [O, U] = F(!1), [z, _] = F(!1), [C, v] = F(""), [c, r] = F(!1);
  P(() => {
    const W = M.current;
    if (!W) return;
    const _e = new ResizeObserver(() => r(W.getBoundingClientRect().width < 520));
    return _e.observe(W), () => _e.disconnect();
  }, []);
  const f = ze(() => Ke(n, e), [n, e]), N = a.map((W) => tt(W, T.limits[W.id] ?? W.limit, e)), L = O ? null : u, E = Je(f, e, R, p), H = { spend: `${$}-spend`, plan: `${$}-plan`, meters: `${$}-meters`, alerts: `${$}-alerts` }, j = (W) => {
    I(W), b?.(W);
  }, q = (W) => {
    W && u && (A(u), U(!0)), _(!1), ee.current = !0;
  }, ee = k(!1);
  P(() => {
    z || !ee.current || (ee.current = !1, S.current?.focus({ preventScroll: !0 }));
  }, [z]);
  const me = k(!0);
  P(() => {
    if (me.current) {
      me.current = !1;
      return;
    }
    D.current?.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: w ? 160 : 320, easing: V });
  }, [O, w]);
  const pe = B(f.spent, p), fe = J(e, e.days + 1);
  return /* @__PURE__ */ l("div", { ref: M, className: [i.root, h].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t("header", { className: i.header, children: /* @__PURE__ */ l("div", { children: [
      /* @__PURE__ */ t("h2", { children: "Usage and billing" }),
      /* @__PURE__ */ l("p", { children: [
        J(e, 1),
        " to ",
        J(e, e.days),
        " · day ",
        e.today,
        " of ",
        e.days
      ] })
    ] }) }),
    /* @__PURE__ */ l("div", { className: i.grid, children: [
      /* @__PURE__ */ l("section", { className: i.panel, "aria-labelledby": H.spend, children: [
        /* @__PURE__ */ l("div", { className: i.spendHead, children: [
          /* @__PURE__ */ l("div", { className: i.stat, children: [
            /* @__PURE__ */ t("h3", { id: H.spend, children: "Spend so far" }),
            /* @__PURE__ */ t("span", { className: i.big, children: /* @__PURE__ */ t(es, { value: pe, initial: js(pe), reduced: w }) })
          ] }),
          /* @__PURE__ */ l("dl", { className: i.substats, children: [
            /* @__PURE__ */ l("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Projected" }),
              /* @__PURE__ */ t("dd", { children: B(f.projected, p) })
            ] }),
            /* @__PURE__ */ l("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Budget" }),
              /* @__PURE__ */ t("dd", { children: B(s, p) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(Rs, { period: e, daily: n, model: f, budget: s, alerts: R, currency: p, reduced: w }),
        /* @__PURE__ */ t(Us, { tone: E.tone, text: E.text, compact: c, reduced: w })
      ] }),
      /* @__PURE__ */ l("section", { ref: S, className: `${i.panel} ${i.plan}`, tabIndex: -1, "aria-labelledby": H.plan, "data-flying": z || void 0, children: [
        /* @__PURE__ */ l("div", { className: i.planNow, children: [
          /* @__PURE__ */ t("h3", { id: H.plan, children: "Plan" }),
          /* @__PURE__ */ l("p", { className: i.planName, children: [
            /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(ae, { text: T.name, reduced: w }) }),
            /* @__PURE__ */ t("span", { className: i.planPrice, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(ae, { text: `${B(T.price, p, 0)} a month`, reduced: w }) }) })
          ] }),
          /* @__PURE__ */ l("p", { className: i.muted, children: [
            "Renews ",
            fe,
            " · ",
            x.brand,
            " ending ",
            x.last4
          ] })
        ] }),
        /* @__PURE__ */ t("div", { ref: D, className: i.offer, children: L ? /* @__PURE__ */ l(ne, { children: [
          /* @__PURE__ */ t("p", { className: i.offerLead, children: nt(N, L) }),
          /* @__PURE__ */ t(Re, { items: st(a, T.limits, L) }),
          /* @__PURE__ */ t(de, { variant: "primary", className: i.offerButton, label: `Upgrade to ${L.name}`, labelKey: "offer", reduced: w, onClick: () => _(!0) })
        ] }) : /* @__PURE__ */ l(ne, { children: [
          O && /* @__PURE__ */ l("p", { className: i.offerLead, children: [
            "Every limit is raised for the rest of ",
            e.label,
            "."
          ] }),
          /* @__PURE__ */ t(Re, { items: T.perks })
        ] }) })
      ] }),
      /* @__PURE__ */ l("section", { className: i.panel, "aria-labelledby": H.meters, children: [
        /* @__PURE__ */ l("div", { className: i.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: H.meters, children: "Usage" }),
          /* @__PURE__ */ l("span", { className: i.muted, children: [
            "Resets ",
            fe
          ] })
        ] }),
        /* @__PURE__ */ t(As, { views: N, reduced: w })
      ] }),
      /* @__PURE__ */ l("section", { className: i.panel, "aria-labelledby": H.alerts, children: [
        /* @__PURE__ */ l("div", { className: i.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: H.alerts, children: "Spend alerts" }),
          /* @__PURE__ */ l("span", { className: i.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ t(He, { size: 12 }),
            "Email",
            /* @__PURE__ */ t(Ue, { size: 11, className: i.slackMark }),
            "Slack"
          ] })
        ] }),
        /* @__PURE__ */ t(
          zn,
          {
            alerts: R,
            onChange: j,
            model: f,
            period: e,
            budget: s,
            currency: p,
            reduced: w,
            announce: v
          }
        )
      ] }),
      /* @__PURE__ */ t(ks, { invoices: m, payment: x, currency: p, onDownload: g, reduced: w })
    ] }),
    z && L && /* @__PURE__ */ t(
      Hs,
      {
        root: M,
        card: S,
        plan: T,
        upgrade: L,
        meters: a,
        period: e,
        payment: x,
        currency: p,
        reduced: w,
        onUpgrade: y,
        announce: v,
        onClosed: q
      }
    ),
    /* @__PURE__ */ t("p", { className: i.srOnly, role: "status", "aria-live": "polite", children: C })
  ] });
}
function Us({ tone: e, text: n, compact: s, reduced: a }) {
  const o = k(null), u = k(!0);
  return P(() => {
    if (u.current) {
      u.current = !1;
      return;
    }
    o.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: a ? 120 : 220, easing: V });
  }, [n, a]), /* @__PURE__ */ l("p", { className: i.pace, "data-tone": e, children: [
    e === "warning" && /* @__PURE__ */ t(Ee, {}),
    s ? /* @__PURE__ */ t("span", { className: i.paceText, children: /* @__PURE__ */ t("span", { ref: o, children: n }) }) : /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(ae, { text: n, reduced: a }) })
  ] });
}
function Re({ items: e }) {
  return /* @__PURE__ */ t("ul", { className: i.perks, children: e.map((n) => /* @__PURE__ */ l("li", { children: [
    /* @__PURE__ */ t(he, {}),
    n
  ] }, n)) });
}
export {
  Ws as UsageBilling
};
