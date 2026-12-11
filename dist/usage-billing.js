import "./usage-billing.css";
import { jsxs as i, jsx as t, Fragment as te } from "react/jsx-runtime";
import { useState as O, useRef as b, useLayoutEffect as B, useId as ie, useEffect as re, useMemo as De } from "react";
import { IconButton as Me, Button as ce } from "./button.js";
import { A as He } from "./chunks/animated-counter-DY0HqEAo.js";
import { S as ee, C as le, D as je, A as $e } from "./chunks/icons-Cavk9mJX.js";
import { f as L } from "./chunks/money-BgTXC9J_.js";
import { u as Be } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as ze } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { TextMorph as Q } from "./text-morph.js";
import { T as de, S as K } from "./chunks/spring-D7E6BJgv.js";
function Fe(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e }).formatToParts(0).find((s) => s.type === "currency")?.value ?? e;
}
function Oe(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e, currencyDisplay: "name" }).formatToParts(2).find((c) => c.type === "currency")?.value ?? e;
}
const Ce = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function Pe(e) {
  return Ce.format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`));
}
function X(e, s) {
  const c = /* @__PURE__ */ new Date(`${e.start}T00:00:00Z`);
  return c.setUTCDate(c.getUTCDate() + s - 1), Ce.format(c);
}
const ne = (e, s) => String(+e.toFixed(s));
function Se(e) {
  return e >= 1e6 ? `${ne(e / 1e6, 2)}M` : e >= 1e3 ? `${ne(e / 1e3, 1)}K` : String(Math.round(e));
}
const oe = (e) => Math.round(e).toLocaleString("en-US");
function Y(e, s) {
  switch (s) {
    case "requests":
    case "invocations":
      return Se(e);
    case "gigabytes":
      return e >= 1e3 ? `${ne(e / 1e3, 2)} TB` : `${ne(e, 1)} GB`;
    case "minutes":
      return `${oe(e)} min`;
    case "seats":
      return `${oe(e)} ${Math.round(e) === 1 ? "seat" : "seats"}`;
  }
}
function se(e) {
  const s = e.split(" ")[0];
  return s === s.toUpperCase() ? e : e[0].toLowerCase() + e.slice(1);
}
function Ee(e, s) {
  switch (e.unit) {
    case "requests":
    case "invocations":
      return `${Se(s)} ${se(e.name)}`;
    case "gigabytes":
      return `${Y(s, "gigabytes")} ${se(e.name)}`;
    case "minutes":
      return `${oe(s)} ${se(e.name)}`;
    case "seats":
      return Y(s, "seats");
  }
}
const Ue = new Intl.ListFormat("en", { type: "conjunction" });
function Ve(e, s) {
  const c = [];
  e.reduce((p, T, g) => c[g] = Math.round((p + T) * 100) / 100, 0);
  const d = e.length, l = c[d - 1] ?? 0, h = e.slice(-7), f = h.length ? h.reduce((p, T) => p + T, 0) / h.length : 0, _ = (p) => p <= d ? c[p - 1] ?? 0 : l + f * (p - d);
  return { cumulative: c, spent: l, perDay: f, projected: _(s.days), at: _ };
}
function Le(e, s, c) {
  for (let d = 1; d <= s.days; d++) if (e.at(d) >= c) return d;
  return null;
}
function Ge(e) {
  const s = Math.max(1, ...e) * 1.1, c = 10 ** Math.floor(Math.log10(s)) / 2;
  return Math.ceil(s / c) * c;
}
function qe(e, s) {
  const c = s >= 360 ? 7 : 14, d = [];
  for (let l = 1; l <= e - c / 2; l += c) d.push(l);
  return d.push(e), d;
}
function Ke(e, s, c, d) {
  const l = c.filter((h) => h.amount > e.spent).sort((h, f) => h.amount - f.amount).map((h) => ({ a: h, day: Le(e, s, h.amount) })).find((h) => h.day !== null);
  return l ? { tone: "warning", text: `On pace to reach your ${L(l.a.amount, d, 0)} alert around ${X(s, l.day)}` } : { tone: "ok", text: "On pace to stay under every alert" };
}
function Ye(e, s, c, d) {
  if (c <= e.spent) {
    const l = Le(e, s, c);
    return { sent: !0, label: l ? X(s, l) : "" };
  }
  return { sent: !1, label: `${Math.round(c / d * 100)}%` };
}
function We(e, s, c) {
  const d = Math.max(s, ...e.map((l) => l.amount));
  return Math.min(c, (Math.floor(d / 250) + 1) * 250);
}
function Xe(e, s, c) {
  const d = e.unit !== "seats", l = d ? e.used * c.days / c.today : e.used, h = e.used >= s * 0.9 ? "critical" : l > s ? "warning" : "ok", f = Y(e.used, e.unit), _ = Y(s, e.unit);
  let p;
  if (d) {
    const g = l > s ? `, ${Math.round((l / s - 1) * 100)}% over` : "";
    p = `Projected ${Y(l, e.unit)}${g}`;
  } else {
    const g = `${Y(Math.max(0, s - e.used), e.unit)} left`;
    p = h === "critical" ? `Near limit. ${g}` : g;
  }
  return { meter: e, limit: s, projected: l, tone: h, usedLabel: f, limitLabel: _, note: p, valueText: `${f} of ${_}${h === "critical" ? ", near the limit" : h === "warning" ? ", projected over" : ""}` };
}
function Ze(e, s) {
  const c = e.filter((d) => d.projected > d.limit && (s.limits[d.meter.id] ?? 0) > d.limit);
  return c.length ? `${s.name} gives you room on ${Ue.format(c.map((d) => d.meter.name.toLowerCase()))}.` : `${s.name} raises every limit.`;
}
function Je(e, s, c) {
  return [...e.filter((l) => (c.limits[l.id] ?? 0) > (s[l.id] ?? l.limit)).slice(0, 3).map((l) => Ee(l, c.limits[l.id])), ...c.perks.slice(0, 1)];
}
const ae = (e) => Math.round(e * 100) / 100;
function Qe(e, s, c) {
  const d = c.days - c.today + 1, l = ae(s.price * d / c.days), h = ae(e.price * d / c.days);
  return { daysLeft: d, charge: l, credit: h, due: ae(l - h) };
}
const Te = ({ size: e = 14, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
  /* @__PURE__ */ t("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
] }), Ae = ({ size: e = 14, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), et = ({ size: e = 14, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), tt = ({ size: e = 13, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
  /* @__PURE__ */ t("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
  /* @__PURE__ */ t("path", { d: "M6 14h2" })
] }), nt = ({ size: e = 13, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), Ie = ({ size: e = 14, ...s }) => /* @__PURE__ */ i("svg", { width: e, height: e, viewBox: "0 0 122.8 122.8", "aria-hidden": "true", ...s, children: [
  /* @__PURE__ */ t("path", { fill: "#e01e5a", d: "M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z" }),
  /* @__PURE__ */ t("path", { fill: "#36c5f0", d: "M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#2eb67d", d: "M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#ecb22e", d: "M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z" })
] }), W = 15, G = "cubic-bezier(0.22, 1, 0.36, 1)", st = "_root_yv21e_1", at = "_srOnly_yv21e_49", rt = "_header_yv21e_75", ct = "_grid_yv21e_95", ot = "_panel_yv21e_101", it = "_sheet_yv21e_110", lt = "_panelHead_yv21e_117", dt = "_muted_yv21e_126", ut = "_spendHead_yv21e_141", ht = "_stat_yv21e_150", mt = "_planNow_yv21e_151", ft = "_big_yv21e_156", pt = "_substats_yv21e_166", yt = "_chart_yv21e_187", _t = "_gridLine_yv21e_205", gt = "_axis_yv21e_209", vt = "_budget_yv21e_213", bt = "_tick_yv21e_226", Nt = "_alertRule_yv21e_230", wt = "_area_yv21e_242", xt = "_line_yv21e_246", kt = "_projection_yv21e_254", Mt = "_today_yv21e_262", $t = "_cursor_yv21e_268", Ct = "_tip_yv21e_278", St = "_pace_yv21e_317", Lt = "_paceText_yv21e_332", Tt = "_plan_yv21e_151", At = "_planName_yv21e_350", It = "_planPrice_yv21e_366", Rt = "_offer_yv21e_378", Dt = "_offerLead_yv21e_387", Ht = "_perks_yv21e_391", jt = "_offerButton_yv21e_410", Bt = "_meterList_yv21e_415", zt = "_meter_yv21e_415", Ft = "_meterHead_yv21e_436", Ot = "_meterName_yv21e_443", Pt = "_meterValue_yv21e_457", Et = "_track_yv21e_469", Ut = "_ahead_yv21e_477", Vt = "_used_yv21e_478", Gt = "_meterFoot_yv21e_492", qt = "_meterNote_yv21e_502", Kt = "_legend_yv21e_518", Yt = "_slackMark_yv21e_531", Wt = "_alertList_yv21e_535", Xt = "_alert_yv21e_230", Zt = "_alertInner_yv21e_544", Jt = "_amount_yv21e_556", Qt = "_alertMeta_yv21e_588", en = "_channels_yv21e_606", tn = "_channel_yv21e_606", nn = "_remove_yv21e_612", sn = "_slack_yv21e_531", an = "_add_yv21e_661", rn = "_alertFoot_yv21e_677", cn = "_invoices_yv21e_713", on = "_table_yv21e_717", ln = "_emptyRow_yv21e_737", dn = "_num_yv21e_742", un = "_action_yv21e_747", hn = "_invoiceName_yv21e_753", mn = "_invoiceNumber_yv21e_759", fn = "_status_yv21e_767", pn = "_statusInline_yv21e_796", yn = "_download_yv21e_800", _n = "_scrim_yv21e_805", gn = "_sheetContent_yv21e_829", vn = "_sheetHead_yv21e_833", bn = "_limits_yv21e_845", Nn = "_charges_yv21e_881", wn = "_due_yv21e_899", xn = "_sheetNote_yv21e_905", kn = "_declined_yv21e_906", Mn = "_sheetActions_yv21e_917", $n = "_sheetDone_yv21e_924", Cn = "_doneCheck_yv21e_938", Sn = "_issued_yv21e_968", Ln = "_statusCol_yv21e_992", r = {
  root: st,
  srOnly: at,
  header: rt,
  grid: ct,
  panel: ot,
  sheet: it,
  panelHead: lt,
  muted: dt,
  spendHead: ut,
  stat: ht,
  planNow: mt,
  big: ft,
  substats: pt,
  chart: yt,
  gridLine: _t,
  axis: gt,
  budget: vt,
  tick: bt,
  alertRule: Nt,
  area: wt,
  line: xt,
  projection: kt,
  today: Mt,
  cursor: $t,
  tip: Ct,
  pace: St,
  paceText: Lt,
  plan: Tt,
  planName: At,
  planPrice: It,
  offer: Rt,
  offerLead: Dt,
  perks: Ht,
  offerButton: jt,
  meterList: Bt,
  meter: zt,
  meterHead: Ft,
  meterName: Ot,
  meterValue: Pt,
  track: Et,
  ahead: Ut,
  used: Vt,
  meterFoot: Gt,
  meterNote: qt,
  legend: Kt,
  slackMark: Yt,
  alertList: Wt,
  alert: Xt,
  alertInner: Zt,
  amount: Jt,
  alertMeta: Qt,
  channels: en,
  channel: tn,
  remove: nn,
  slack: sn,
  add: an,
  alertFoot: rn,
  invoices: cn,
  table: on,
  emptyRow: ln,
  num: dn,
  action: un,
  invoiceName: hn,
  invoiceNumber: mn,
  status: fn,
  statusInline: pn,
  download: yn,
  scrim: _n,
  sheetContent: gn,
  sheetHead: vn,
  limits: bn,
  charges: Nn,
  due: wn,
  sheetNote: xn,
  declined: kn,
  sheetActions: Mn,
  sheetDone: $n,
  doneCheck: Cn,
  issued: Sn,
  statusCol: Ln
}, pe = 5, ye = (e) => [...e].sort((s, c) => s.amount - c.amount);
function Tn(e) {
  const s = e.replace(/[\s,]/g, "");
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  const c = Number(s);
  return c > 0 ? c : null;
}
let An = 0;
const _e = "add";
function In({ alerts: e, onChange: s, model: c, period: d, budget: l, currency: h, reduced: f, announce: _ }) {
  const [p, T] = O({}), [g, w] = O([]), k = b(/* @__PURE__ */ new Map()), y = b(/* @__PURE__ */ new Map()), H = b(null), N = b(null), x = b(/* @__PURE__ */ new Set()), $ = b(null), I = Fe(h), R = Oe(h), [A, z] = O(e);
  if (A !== e) {
    const m = A.flatMap((a, n) => e.some((o) => o.id === a.id) ? [] : [{ alert: a, index: n }]);
    m.length && w((a) => [...a, ...m]), z(e);
  }
  const M = (m, a) => s(e.map((n) => n.id === m ? { ...n, ...a } : n)), j = (m) => {
    T(({ [m]: n, ...o }) => o);
    const a = ye(e);
    a.some((n, o) => n.id !== e[o].id) && (N.current = new Map([...k.current].map(([n, o]) => [n, o.getBoundingClientRect().top])), s(a));
  }, P = (m) => {
    s(e.filter((a) => a.id !== m.id)), _(`Removed the ${L(m.amount, h, 2)} alert`), $.current = _e;
  }, Z = () => {
    if (e.length >= pe) return;
    const m = `alert-${Date.now().toString(36)}-${An++}`;
    x.current.add(m), $.current = m, s(ye([...e, { id: m, amount: We(e, c.spent, l), email: !0, slack: !1 }])), _("Alert added");
  };
  B(() => {
    const m = N.current;
    if (N.current = null, m && !f)
      for (const [a, n] of k.current) {
        const o = m.get(a);
        if (o === void 0) continue;
        const u = o - n.getBoundingClientRect().top;
        Math.abs(u) > 0.5 && n.animate([{ transform: `translateY(${u}px)` }, { transform: "none" }], { duration: 420, easing: G });
      }
    for (const a of x.current) {
      const n = k.current.get(a);
      if (!n) continue;
      x.current.delete(a);
      const o = n.offsetHeight, u = f ? [{ opacity: 0 }, { opacity: 1 }] : [{ height: "0px", opacity: 0 }, { height: `${o}px`, opacity: 1 }];
      n.animate(u, { duration: f ? 160 : 320, easing: G });
    }
    $.current && (($.current === _e ? H.current : y.current.get($.current))?.focus(), $.current = null);
  });
  const E = (m, a) => {
    if (!m || m.dataset.leaving) return;
    m.dataset.leaving = "true";
    const n = () => w((o) => o.filter((u) => u.alert.id !== a));
    if (f) {
      m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }).onfinish = n;
      return;
    }
    m.animate([{ height: `${m.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 280, easing: G, fill: "forwards" }).onfinish = n;
  }, D = e.map((m) => ({ alert: m, gone: !1 }));
  for (const m of g) D.splice(Math.min(m.index, D.length), 0, { alert: m.alert, gone: !0 });
  return /* @__PURE__ */ i(te, { children: [
    /* @__PURE__ */ t("ul", { className: r.alertList, children: D.map(({ alert: m, gone: a }) => {
      const n = L(m.amount, h, 2), o = Ye(c, d, m.amount, l);
      return /* @__PURE__ */ t(
        "li",
        {
          className: r.alert,
          "aria-hidden": a || void 0,
          ref: (u) => {
            if (a)
              return k.current.delete(m.id), E(u, m.id);
            u ? k.current.set(m.id, u) : k.current.delete(m.id);
          },
          children: /* @__PURE__ */ i("div", { className: r.alertInner, children: [
            /* @__PURE__ */ i("label", { className: r.amount, children: [
              /* @__PURE__ */ i("span", { className: r.srOnly, children: [
                "Alert amount in ",
                R
              ] }),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: I }),
              /* @__PURE__ */ t(
                "input",
                {
                  ref: (u) => {
                    u && !a ? y.current.set(m.id, u) : y.current.delete(m.id);
                  },
                  inputMode: "numeric",
                  value: p[m.id] ?? String(m.amount),
                  disabled: a,
                  onChange: (u) => {
                    const v = u.target.value;
                    T((U) => ({ ...U, [m.id]: v }));
                    const S = Tn(v);
                    S !== null && S !== m.amount && M(m.id, { amount: S });
                  },
                  onKeyDown: (u) => {
                    u.key === "Enter" && u.currentTarget.blur();
                  },
                  onBlur: () => !a && j(m.id)
                }
              )
            ] }),
            o.sent ? /* @__PURE__ */ i("span", { className: r.alertMeta, title: `Sent ${o.label}`, children: [
              /* @__PURE__ */ t(le, { size: 12 }),
              /* @__PURE__ */ t("span", { className: r.srOnly, children: "Sent " }),
              o.label
            ] }) : /* @__PURE__ */ i("span", { className: r.alertMeta, title: `${o.label} of budget`, children: [
              o.label,
              /* @__PURE__ */ t("span", { className: r.srOnly, children: " of budget" })
            ] }),
            /* @__PURE__ */ i("span", { className: r.channels, children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: r.channel,
                  "aria-pressed": m.email,
                  "aria-label": `Email at ${n}`,
                  disabled: a,
                  onClick: () => M(m.id, { email: !m.email }),
                  children: /* @__PURE__ */ t(Te, {})
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: r.channel,
                  "data-brand": "",
                  "aria-pressed": m.slack,
                  "aria-label": `Slack at ${n}`,
                  disabled: a,
                  onClick: () => M(m.id, { slack: !m.slack }),
                  children: /* @__PURE__ */ t(Ie, { className: r.slack })
                }
              ),
              /* @__PURE__ */ t("button", { type: "button", className: r.remove, "aria-label": `Remove the ${n} alert`, disabled: a, onClick: () => P(m), children: /* @__PURE__ */ t(Ae, {}) })
            ] })
          ] })
        },
        m.id
      );
    }) }),
    /* @__PURE__ */ t("div", { className: r.alertFoot, children: /* @__PURE__ */ i("button", { ref: H, type: "button", className: r.add, disabled: e.length >= pe, onClick: Z, children: [
      /* @__PURE__ */ t(et, {}),
      "Add alert"
    ] }) })
  ] });
}
const ge = { paid: "Paid", open: "Open", refunded: "Refunded", failed: "Failed" }, Rn = 1800;
function Dn({ invoices: e, payment: s, currency: c, onDownload: d }) {
  const l = ie();
  return /* @__PURE__ */ i("section", { className: `${r.panel} ${r.invoices}`, "aria-labelledby": l, children: [
    /* @__PURE__ */ i("div", { className: r.panelHead, children: [
      /* @__PURE__ */ t("h3", { id: l, children: "Invoices" }),
      /* @__PURE__ */ i("span", { className: r.muted, children: [
        /* @__PURE__ */ t(tt, {}),
        s.brand,
        " ending ",
        s.last4
      ] })
    ] }),
    /* @__PURE__ */ i("table", { className: r.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ i("tr", { children: [
        /* @__PURE__ */ t("th", { scope: "col", children: "Invoice" }),
        /* @__PURE__ */ t("th", { scope: "col", className: r.issued, children: "Issued" }),
        /* @__PURE__ */ t("th", { scope: "col", className: r.num, children: "Amount" }),
        /* @__PURE__ */ t("th", { scope: "col", className: r.statusCol, children: "Status" }),
        /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t("span", { className: r.srOnly, children: "Download" }) })
      ] }) }),
      /* @__PURE__ */ i("tbody", { children: [
        e.length === 0 && /* @__PURE__ */ t("tr", { children: /* @__PURE__ */ t("td", { colSpan: 5, className: r.emptyRow, children: "No invoices yet" }) }),
        e.map((h) => /* @__PURE__ */ i("tr", { children: [
          /* @__PURE__ */ i("td", { children: [
            /* @__PURE__ */ t("span", { className: r.invoiceName, children: h.period }),
            /* @__PURE__ */ t("span", { className: r.invoiceNumber, children: h.number })
          ] }),
          /* @__PURE__ */ t("td", { className: r.issued, children: Pe(h.issued) }),
          /* @__PURE__ */ i("td", { className: r.num, children: [
            L(h.amount, c, 2),
            /* @__PURE__ */ t("span", { className: `${r.status} ${r.statusInline}`, "data-status": h.status, "aria-hidden": "true", children: ge[h.status] })
          ] }),
          /* @__PURE__ */ t("td", { className: r.statusCol, children: /* @__PURE__ */ t("span", { className: r.status, "data-status": h.status, children: ge[h.status] }) }),
          /* @__PURE__ */ t("td", { className: r.action, children: d && /* @__PURE__ */ t(Hn, { invoice: h, onDownload: d }) })
        ] }, h.id))
      ] })
    ] })
  ] });
}
function Hn({ invoice: e, onDownload: s }) {
  const [c, d] = O("idle"), l = b(!0);
  re(() => (l.current = !0, () => {
    l.current = !1;
  }), []), re(() => {
    if (c !== "done") return;
    const f = setTimeout(() => d("idle"), Rn);
    return () => clearTimeout(f);
  }, [c]);
  const h = async () => {
    if (c === "idle") {
      d("loading");
      try {
        await s(e), l.current && d("done");
      } catch {
        l.current && d("idle");
      }
    }
  };
  return /* @__PURE__ */ t(
    Me,
    {
      variant: "ghost",
      size: "sm",
      className: r.download,
      "data-state": c,
      loading: c === "loading",
      "aria-label": c === "done" ? `${e.number} downloaded` : `Download ${e.number} as PDF`,
      onClick: h,
      children: c === "done" ? /* @__PURE__ */ t(le, { size: 15 }) : /* @__PURE__ */ t(je, { size: 15 })
    }
  );
}
const jn = 0.06, ve = (e) => e >= 1 ? "none" : `scaleX(${+e.toFixed(4)})`;
function Bn({ views: e, reduced: s }) {
  const c = b(/* @__PURE__ */ new Map()), d = b(/* @__PURE__ */ new Map()), l = b(null);
  l.current || (l.current = new de((f) => {
    let _ = !1;
    for (const p of d.current.values()) {
      if (p.wait > 0) {
        p.wait -= f, _ = !0;
        continue;
      }
      p.used.step(f), p.ahead.step(f), _ ||= !p.used.resting || !p.ahead.resting;
    }
    return h(), _;
  }));
  const h = () => {
    for (const [f, _] of d.current) {
      const p = c.current.get(f);
      p?.used && (p.used.style.transform = ve(Math.max(0, _.used.x))), p?.ahead && (p.ahead.style.transform = ve(Math.max(0, _.ahead.x)));
    }
  };
  return B(() => {
    let f = !1;
    e.forEach((_, p) => {
      const T = Math.min(1, _.meter.used / _.limit), g = Math.min(1, _.projected / _.limit);
      let w = d.current.get(_.meter.id);
      w || (w = { used: new K(s ? T : 0, { omega: W, eps: 5e-4 }), ahead: new K(s ? g : 0, { omega: W, eps: 5e-4 }), wait: s ? 0 : p * jn }, d.current.set(_.meter.id, w)), w.used.target = T, w.ahead.target = g, s ? (w.used.snap(), w.ahead.snap()) : (!w.used.resting || !w.ahead.resting) && (f = !0);
    }), h(), f && l.current.kick();
  }), B(() => () => l.current?.stop(), []), /* @__PURE__ */ t("ul", { className: r.meterList, children: e.map((f) => /* @__PURE__ */ i("li", { className: r.meter, "data-tone": f.tone, children: [
    /* @__PURE__ */ i("div", { className: r.meterHead, children: [
      /* @__PURE__ */ i("span", { className: r.meterName, children: [
        f.tone !== "ok" && /* @__PURE__ */ t($e, { size: 14 }),
        f.meter.name
      ] }),
      /* @__PURE__ */ i("span", { className: r.meterValue, children: [
        /* @__PURE__ */ t("strong", { children: f.usedLabel }),
        " of",
        " ",
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: f.limitLabel }) })
      ] })
    ] }),
    /* @__PURE__ */ i(
      "div",
      {
        className: r.track,
        role: "meter",
        "aria-label": f.meter.name,
        "aria-valuemin": 0,
        "aria-valuemax": f.limit,
        "aria-valuenow": f.meter.used,
        "aria-valuetext": f.valueText,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: r.ahead,
              ref: (_) => {
                const p = c.current.get(f.meter.id) ?? { used: null, ahead: null };
                p.ahead = _, c.current.set(f.meter.id, p);
              }
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: r.used,
              ref: (_) => {
                const p = c.current.get(f.meter.id) ?? { used: null, ahead: null };
                p.used = _, c.current.set(f.meter.id, p);
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ i("div", { className: r.meterFoot, children: [
      /* @__PURE__ */ t("span", { className: r.meterNote, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: f.note }) }) }),
      /* @__PURE__ */ t("span", { children: f.meter.overage })
    ] })
  ] }, f.meter.id)) });
}
const zn = 188, be = 12, V = 166, Fn = 56, Ne = 64, we = (e, s) => `${e.toFixed(1)},${s.toFixed(1)}`;
function On({ period: e, daily: s, model: c, budget: d, alerts: l, currency: h, reduced: f }) {
  const _ = b(null), [p, T] = O(0), [g, w] = O(null), k = b({
    budgetLine: null,
    budgetText: null,
    area: null,
    line: null,
    projection: null,
    today: null,
    rules: /* @__PURE__ */ new Map()
  }), y = Math.max(0, p - Fn), H = V - be, { days: N, today: x } = e, $ = (a) => (a - 1) / Math.max(1, N - 1) * y, I = Ge([d, c.projected, ...l.map((a) => a.amount)]), R = b(null);
  if (!R.current) {
    const a = {
      top: new K(I, { omega: W, eps: 0.01 }),
      rules: /* @__PURE__ */ new Map(),
      ticker: new de((n) => {
        a.top.step(n);
        let o = !a.top.resting;
        for (const u of a.rules.values())
          u.step(n), o ||= !u.resting;
        return A.current(), o;
      })
    };
    R.current = a;
  }
  const A = b(() => {
  });
  A.current = () => {
    const a = R.current, n = k.current;
    if (!y) return;
    const o = (C) => V - C / a.top.x * H, u = o(d);
    n.budgetLine?.setAttribute("y1", String(u)), n.budgetLine?.setAttribute("y2", String(u)), n.budgetText?.setAttribute("y", String(u + 4));
    const S = `M${s.map((C, F) => we($(F + 1), o(c.cumulative[F]))).join("L")}`;
    n.line?.setAttribute("d", S), n.area?.setAttribute("d", `${S}L${$(x).toFixed(1)},${V}L0,${V}Z`);
    const U = [];
    for (let C = x; C <= N; C++) U.push(we($(C), o(c.at(C))));
    n.projection?.setAttribute("d", x < N ? `M${U.join("L")}` : ""), n.today?.setAttribute("cx", String($(x))), n.today?.setAttribute("cy", String(o(c.spent)));
    for (const [C, F] of n.rules) {
      const J = a.rules.get(C);
      J && (F.style.transform = `translateY(${+o(J.x).toFixed(3)}px)`);
    }
  }, B(() => {
    const a = R.current, n = new Set(l.map((o) => o.id));
    for (const o of a.rules.keys()) n.has(o) || a.rules.delete(o);
    for (const o of l) {
      const u = a.rules.get(o.id);
      u ? u.target = o.amount : a.rules.set(o.id, new K(o.amount, { omega: W, eps: 0.05 }));
    }
    if (a.top.target = I, f || !y) {
      a.top.snap();
      for (const o of a.rules.values()) o.snap();
    }
    A.current(), !f && y && a.ticker.kick();
  }), B(() => () => R.current?.ticker.stop(), []), B(() => {
    const a = _.current;
    if (!a) return;
    const n = new ResizeObserver(() => T(Math.floor(a.getBoundingClientRect().width)));
    return n.observe(a), () => n.disconnect();
  }, []);
  const z = b(!1);
  B(() => {
    if (!p || z.current) return;
    z.current = !0;
    const a = k.current, n = (o, u, v) => o?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: v, delay: u, easing: G, fill: "backwards" });
    if (f) {
      for (const o of [a.line, a.area, a.projection, a.today]) n(o, 0, 160);
      return;
    }
    a.line?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "backwards" }), n(a.area, 150, 700), n(a.projection, 750, 360), n(a.today, 750, 360), a.rules.forEach((o, u) => {
      const v = l.findIndex((S) => S.id === u);
      n(o, 820 + v * 60, 360);
    });
  }, [p]);
  const M = (a) => {
    const n = _.current.getBoundingClientRect(), o = y ? (a - n.left) / y : 0;
    return Math.min(N, Math.max(1, Math.round(o * (N - 1)) + 1));
  }, j = (a) => w(M(a.clientX)), P = (a) => {
    a.key === "ArrowLeft" || a.key === "ArrowRight" ? (a.preventDefault(), w(Math.min(N, Math.max(1, (g ?? x) + (a.key === "ArrowRight" ? 1 : -1))))) : a.key === "Escape" && g !== null && w(null);
  }, Z = (a) => V - a / I * H, E = qe(N, y), D = `Spend so far ${L(c.spent, h, 2)}, projected ${L(c.projected, h, 2)} by ${X(e, N)}, budget ${L(d, h, 2)}.`, m = g === null ? 0 : $(g);
  return /* @__PURE__ */ i(
    "div",
    {
      ref: _,
      className: r.chart,
      tabIndex: 0,
      role: "img",
      "aria-label": D,
      onPointerMove: j,
      onPointerLeave: () => w(null),
      onKeyDown: P,
      onBlur: () => w(null),
      children: [
        p > 0 && /* @__PURE__ */ i("svg", { width: p, height: zn, "aria-hidden": "true", children: [
          [1, 2, 3].map((a) => /* @__PURE__ */ t("line", { className: r.gridLine, x1: 0, x2: y, y1: V - H / 4 * a, y2: V - H / 4 * a }, a)),
          /* @__PURE__ */ t("line", { className: r.axis, x1: 0, x2: y, y1: V, y2: V }),
          /* @__PURE__ */ i("g", { className: r.budget, children: [
            /* @__PURE__ */ t("line", { ref: (a) => {
              k.current.budgetLine = a;
            }, x1: 0, x2: y }),
            /* @__PURE__ */ t("text", { ref: (a) => {
              k.current.budgetText = a;
            }, x: y + 8, children: L(d, h, 0) })
          ] }),
          l.map((a) => /* @__PURE__ */ i(
            "g",
            {
              className: r.alertRule,
              ref: (n) => {
                n ? k.current.rules.set(a.id, n) : k.current.rules.delete(a.id);
              },
              children: [
                /* @__PURE__ */ t("line", { x1: 0, x2: y, y1: 0, y2: 0 }),
                /* @__PURE__ */ t("circle", { cx: y, cy: 0, r: 2.5 }),
                /* @__PURE__ */ t("text", { x: y + 8, y: 4, children: L(a.amount, h, 0) })
              ]
            },
            a.id
          )),
          /* @__PURE__ */ t("path", { ref: (a) => {
            k.current.area = a;
          }, className: r.area }),
          /* @__PURE__ */ t("path", { ref: (a) => {
            k.current.line = a;
          }, className: r.line, pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 0 }),
          /* @__PURE__ */ t("path", { ref: (a) => {
            k.current.projection = a;
          }, className: r.projection }),
          /* @__PURE__ */ t("circle", { ref: (a) => {
            k.current.today = a;
          }, className: r.today, r: 3.5 }),
          g !== null && /* @__PURE__ */ i("g", { className: r.cursor, children: [
            /* @__PURE__ */ t("line", { x1: m, x2: m, y1: be, y2: V }),
            /* @__PURE__ */ t("circle", { cx: m, cy: Z(c.at(g)), r: 3.5 })
          ] }),
          E.map((a, n) => /* @__PURE__ */ t("text", { className: r.tick, x: $(a), y: 182, textAnchor: n === 0 ? "start" : n === E.length - 1 ? "end" : "middle", children: X(e, a) }, a))
        ] }),
        g !== null && p > 0 && /* @__PURE__ */ i("div", { className: r.tip, style: { left: `${+Math.min(y - Ne, Math.max(Ne, m)).toFixed(3)}px` }, children: [
          /* @__PURE__ */ i("span", { children: [
            X(e, g),
            g > x && ", projected"
          ] }),
          /* @__PURE__ */ t("strong", { children: L(c.at(g), h, 2) }),
          g <= x && /* @__PURE__ */ i("small", { children: [
            L(s[g - 1], h, 2),
            " that day"
          ] })
        ] })
      ]
    }
  );
}
const Pn = 440, En = 12, Un = 1100;
function Vn(e) {
  let s = 0;
  for (const c of document.elementsFromPoint(e, 1))
    for (let d = c; d && d !== document.body; d = d.parentElement) {
      const l = getComputedStyle(d).position;
      if (l === "fixed" || l === "sticky") {
        const h = d.getBoundingClientRect();
        h.top <= 1 && (s = Math.max(s, h.bottom));
        break;
      }
    }
  return s;
}
const xe = (e, s) => {
  const c = e.getBoundingClientRect();
  return { x: c.left - s.left, y: c.top - s.top, w: c.width, h: c.height };
};
function Gn(e) {
  const { root: s, card: c, plan: d, upgrade: l, meters: h, period: f, payment: _, currency: p, reduced: T, onUpgrade: g, announce: w } = e, k = ie(), [y, H] = O("review"), N = b(null), x = b(null), $ = b(null), I = b(null), R = b(!1), A = b(e);
  A.current = e;
  const z = Qe(d, l, f), M = y === "paying", j = b(null);
  if (!j.current) {
    const n = {
      x: new K(0, { omega: W, eps: 0.05 }),
      y: new K(0, { omega: W, eps: 0.05 }),
      w: new K(0, { omega: W, eps: 0.05 }),
      h: new K(0, { omega: W, eps: 0.05 }),
      onRest: null,
      ticker: new de((o) => {
        for (const v of ["x", "y", "w", "h"]) n[v].step(o);
        P();
        const u = n.x.resting && n.y.resting && n.w.resting && n.h.resting;
        if (u && n.onRest) {
          const v = n.onRest;
          n.onRest = null, v();
        }
        return !u;
      })
    };
    j.current = n;
  }
  const P = () => {
    const n = j.current, o = N.current;
    o && (o.style.width = `${n.w.x}px`, o.style.height = `${n.h.x}px`, o.style.transform = `translateX(${n.x.x}px) translateY(${n.y.x}px)`);
  }, Z = () => {
    const n = s.current.getBoundingClientRect(), o = c.current.getBoundingClientRect(), u = Math.min(Pn, n.width - En * 2);
    x.current.style.width = `${u}px`;
    const v = x.current.offsetHeight, S = Vn(n.left + n.width / 2) + 24 - n.top;
    return { x: (n.width - u) / 2, y: Math.max(o.top - n.top - 24, S), w: u, h: v };
  }, E = (n, o) => {
    const u = j.current;
    if (u.x.target = n.x, u.y.target = n.y, u.w.target = n.w, u.h.target = n.h, u.onRest = o ?? null, A.current.reduced) {
      for (const v of ["x", "y", "w", "h"]) u[v].snap();
      P(), u.onRest = null, o?.();
      return;
    }
    u.ticker.kick();
  };
  B(() => {
    const n = j.current, o = xe(c.current, s.current.getBoundingClientRect()), u = Z();
    if (T) {
      for (const [v, S] of Object.entries(u)) n[v].snap(S);
      P(), N.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: G });
    } else {
      for (const [v, S] of Object.entries(o)) n[v].snap(S);
      P(), E(u), x.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 70, easing: G, fill: "backwards" });
    }
    return $.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T ? 160 : 220, easing: "ease-out" }), I.current?.focus({ preventScroll: !0 }), () => n.ticker.stop();
  }, []);
  const D = (n) => {
    if (R.current) return;
    R.current = !0;
    const o = s.current.getBoundingClientRect(), u = xe(c.current, o), { reduced: v } = A.current, S = v ? 140 : 200;
    if ($.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: S, easing: "ease-out", fill: "forwards" }), v) {
      const F = N.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: S, easing: G, fill: "forwards" });
      F && (F.onfinish = () => A.current.onClosed(n));
      return;
    }
    x.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: G, fill: "forwards" });
    let U = !1;
    const C = () => {
      if (U) return;
      U = !0;
      const F = N.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "linear", fill: "forwards" });
      F && (F.onfinish = () => A.current.onClosed(n));
    };
    window.setTimeout(C, 300), E(u, C);
  };
  B(() => {
    if (R.current || !x.current) return;
    const n = j.current, o = x.current.offsetHeight;
    Math.abs(o - n.h.target) < 0.5 || E({ x: n.x.target, y: n.y.target, w: n.w.target, h: o });
  }, [y]), re(() => {
    if (y !== "done") return;
    I.current?.focus({ preventScroll: !0 });
    const n = window.setTimeout(() => D(!0), Un);
    return () => window.clearTimeout(n);
  }, [y]);
  const m = async () => {
    if (!M) {
      H("paying"), w(`Upgrading to ${l.name}`);
      try {
        await g(l), H("done"), w(`You are on ${l.name}. New limits apply right away.`);
      } catch {
        H("declined"), w("The payment was declined. Nothing was charged.");
      }
    }
  }, a = (n) => {
    if (n.key === "Escape") {
      n.stopPropagation(), !M && y !== "done" && D(!1);
      return;
    }
    if (n.key !== "Tab") return;
    const o = [...N.current.querySelectorAll("button:not(:disabled)")];
    if (!o.length) {
      n.preventDefault();
      return;
    }
    const u = o.indexOf(document.activeElement), v = n.shiftKey ? u <= 0 ? o.length - 1 : u - 1 : u === o.length - 1 ? 0 : u + 1;
    n.preventDefault(), o[v].focus();
  };
  return /* @__PURE__ */ i(te, { children: [
    /* @__PURE__ */ t("div", { ref: $, className: r.scrim, onClick: () => !M && y !== "done" && D(!1), "aria-hidden": "true" }),
    /* @__PURE__ */ t("div", { ref: N, className: r.sheet, role: "dialog", "aria-modal": "true", "aria-labelledby": k, onKeyDown: a, children: /* @__PURE__ */ t("div", { ref: x, className: r.sheetContent, children: y === "done" ? /* @__PURE__ */ i("div", { className: r.sheetDone, children: [
      /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "28", height: "28", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, className: r.doneCheck }) }),
      /* @__PURE__ */ i("h3", { id: k, ref: I, tabIndex: -1, children: [
        "You are on ",
        l.name
      ] }),
      /* @__PURE__ */ t("p", { children: "New limits apply right away." })
    ] }, "done") : /* @__PURE__ */ i("div", { children: [
      /* @__PURE__ */ i("div", { className: r.sheetHead, children: [
        /* @__PURE__ */ i("h3", { id: k, ref: I, tabIndex: -1, children: [
          "Upgrade to ",
          l.name
        ] }),
        /* @__PURE__ */ t(Me, { variant: "ghost", size: "sm", "aria-label": "Close", disabled: M, onClick: () => D(!1), children: /* @__PURE__ */ t(Ae, { size: 16 }) })
      ] }),
      /* @__PURE__ */ i("table", { className: r.limits, children: [
        /* @__PURE__ */ t("caption", { className: r.srOnly, children: "Limits before and after the upgrade" }),
        /* @__PURE__ */ t("tbody", { children: h.map((n) => /* @__PURE__ */ i("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "row", children: n.name }),
          /* @__PURE__ */ t("td", { children: Y(d.limits[n.id] ?? n.limit, n.unit) }),
          /* @__PURE__ */ t("td", { "aria-hidden": "true", children: /* @__PURE__ */ t(nt, {}) }),
          /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t("strong", { children: Y(l.limits[n.id] ?? n.limit, n.unit) }) })
        ] }, n.id)) })
      ] }),
      /* @__PURE__ */ i("dl", { className: r.charges, children: [
        /* @__PURE__ */ i("div", { children: [
          /* @__PURE__ */ i("dt", { children: [
            l.name,
            ", ",
            z.daysLeft,
            " days"
          ] }),
          /* @__PURE__ */ t("dd", { children: L(z.charge, p, 2) })
        ] }),
        /* @__PURE__ */ i("div", { children: [
          /* @__PURE__ */ i("dt", { children: [
            "Unused ",
            d.name,
            " time"
          ] }),
          /* @__PURE__ */ i("dd", { children: [
            "−",
            L(z.credit, p, 2)
          ] })
        ] }),
        /* @__PURE__ */ i("div", { className: r.due, children: [
          /* @__PURE__ */ t("dt", { children: "Due today" }),
          /* @__PURE__ */ t("dd", { children: L(z.due, p, 2) })
        ] })
      ] }),
      /* @__PURE__ */ i("p", { className: r.sheetNote, children: [
        "Then ",
        L(l.price, p, 2),
        " a month. Charged to ",
        _.brand,
        " ending ",
        _.last4,
        "."
      ] }),
      y === "declined" && /* @__PURE__ */ t("p", { className: r.declined, children: "The payment was declined. Nothing was charged." }),
      /* @__PURE__ */ i("div", { className: r.sheetActions, children: [
        /* @__PURE__ */ t(ce, { variant: "ghost", size: "sm", disabled: M, onClick: () => D(!1), children: "Cancel" }),
        /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", loading: M, onClick: m, children: M ? "Upgrading" : `Pay ${L(z.due, p, 2)}` })
      ] })
    ] }, "review") }) })
  ] });
}
const qn = (e) => e.replace(/\d/g, "0");
function as({
  period: e,
  daily: s,
  budget: c,
  meters: d,
  plan: l,
  upgrade: h,
  alerts: f,
  defaultAlerts: _ = [],
  onAlertsChange: p,
  invoices: T,
  payment: g,
  onUpgrade: w,
  onDownloadInvoice: k,
  currency: y = "USD",
  className: H
}) {
  const N = ze(), x = ie(), $ = b(null), I = b(null), R = b(null), [A, z] = Be(f, _, p), [M, j] = O(null), [P, Z] = O(null), [E, D] = O(""), [m, a] = O(!1);
  B(() => {
    const q = $.current;
    if (!q) return;
    const fe = new ResizeObserver(() => a(q.getBoundingClientRect().width < 520));
    return fe.observe(q), () => fe.disconnect();
  }, []);
  const n = M !== null, o = M?.plan ?? l, u = M?.upgrade ?? (h && h.id !== l.id ? h : null), v = De(() => Ve(s, e), [s, e]), S = d.map((q) => Xe(q, o.limits[q.id] ?? q.limit, e)), U = Ke(v, e, A, y), C = { spend: `${x}-spend`, plan: `${x}-plan`, meters: `${x}-meters`, alerts: `${x}-alerts` }, F = (q) => {
    q && M && Z(M.upgrade.id), j(null), J.current = !0;
  }, J = b(!1);
  B(() => {
    n || !J.current || (J.current = !1, I.current?.focus({ preventScroll: !0 }));
  }, [n]);
  const ue = b(!0), Re = u?.id ?? null;
  B(() => {
    if (ue.current) {
      ue.current = !1;
      return;
    }
    R.current?.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: N ? 160 : 320, easing: G });
  }, [Re]);
  const he = L(v.spent, y, 2), me = X(e, e.days + 1);
  return /* @__PURE__ */ i("div", { ref: $, className: [r.root, H].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t("header", { className: r.header, children: /* @__PURE__ */ i("div", { children: [
      /* @__PURE__ */ t("h2", { children: "Usage and billing" }),
      /* @__PURE__ */ i("p", { children: [
        X(e, 1),
        " to ",
        X(e, e.days),
        " · day ",
        e.today,
        " of ",
        e.days
      ] })
    ] }) }),
    /* @__PURE__ */ i("div", { className: r.grid, children: [
      /* @__PURE__ */ i("section", { className: r.panel, "aria-labelledby": C.spend, children: [
        /* @__PURE__ */ i("div", { className: r.spendHead, children: [
          /* @__PURE__ */ i("div", { className: r.stat, children: [
            /* @__PURE__ */ t("h3", { id: C.spend, children: "Spend so far" }),
            /* @__PURE__ */ t("span", { className: r.big, children: /* @__PURE__ */ t(He, { value: he, initial: qn(he), reduced: N }) })
          ] }),
          /* @__PURE__ */ i("dl", { className: r.substats, children: [
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Projected" }),
              /* @__PURE__ */ t("dd", { children: L(v.projected, y, 2) })
            ] }),
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Budget" }),
              /* @__PURE__ */ t("dd", { children: L(c, y, 2) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(On, { period: e, daily: s, model: v, budget: c, alerts: A, currency: y, reduced: N }),
        /* @__PURE__ */ t(Kn, { tone: U.tone, text: U.text, compact: m, reduced: N })
      ] }),
      /* @__PURE__ */ i("section", { ref: I, className: `${r.panel} ${r.plan}`, tabIndex: -1, "aria-labelledby": C.plan, "data-flying": n || void 0, children: [
        /* @__PURE__ */ i("div", { className: r.planNow, children: [
          /* @__PURE__ */ t("h3", { id: C.plan, children: "Plan" }),
          /* @__PURE__ */ i("p", { className: r.planName, children: [
            /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: o.name }) }),
            /* @__PURE__ */ t("span", { className: r.planPrice, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: `${L(o.price, y, 0)} a month` }) }) })
          ] }),
          /* @__PURE__ */ i("p", { className: r.muted, children: [
            "Renews ",
            me,
            " · ",
            g.brand,
            " ending ",
            g.last4
          ] })
        ] }),
        /* @__PURE__ */ t("div", { ref: R, className: r.offer, children: u ? /* @__PURE__ */ i(te, { children: [
          /* @__PURE__ */ t("p", { className: r.offerLead, children: Ze(S, u) }),
          /* @__PURE__ */ t(ke, { items: Je(d, o.limits, u) }),
          w && /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", className: r.offerButton, onClick: () => j({ plan: o, upgrade: u }), children: `Upgrade to ${u.name}` })
        ] }) : /* @__PURE__ */ i(te, { children: [
          P === o.id && /* @__PURE__ */ i("p", { className: r.offerLead, children: [
            "Every limit is raised for the rest of ",
            e.label,
            "."
          ] }),
          /* @__PURE__ */ t(ke, { items: o.perks })
        ] }) })
      ] }),
      /* @__PURE__ */ i("section", { className: r.panel, "aria-labelledby": C.meters, children: [
        /* @__PURE__ */ i("div", { className: r.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: C.meters, children: "Usage" }),
          /* @__PURE__ */ i("span", { className: r.muted, children: [
            "Resets ",
            me
          ] })
        ] }),
        /* @__PURE__ */ t(Bn, { views: S, reduced: N })
      ] }),
      /* @__PURE__ */ i("section", { className: r.panel, "aria-labelledby": C.alerts, children: [
        /* @__PURE__ */ i("div", { className: r.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: C.alerts, children: "Spend alerts" }),
          /* @__PURE__ */ i("span", { className: r.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ t(Te, { size: 12 }),
            "Email",
            /* @__PURE__ */ t(Ie, { size: 11, className: r.slackMark }),
            "Slack"
          ] })
        ] }),
        /* @__PURE__ */ t(
          In,
          {
            alerts: A,
            onChange: z,
            model: v,
            period: e,
            budget: c,
            currency: y,
            reduced: N,
            announce: D
          }
        )
      ] }),
      /* @__PURE__ */ t(Dn, { invoices: T, payment: g, currency: y, onDownload: k })
    ] }),
    M && w && /* @__PURE__ */ t(
      Gn,
      {
        root: $,
        card: I,
        plan: M.plan,
        upgrade: M.upgrade,
        meters: d,
        period: e,
        payment: g,
        currency: y,
        reduced: N,
        onUpgrade: w,
        announce: D,
        onClosed: F
      }
    ),
    /* @__PURE__ */ t("p", { className: r.srOnly, role: "status", "aria-live": "polite", children: E })
  ] });
}
function Kn({ tone: e, text: s, compact: c, reduced: d }) {
  const l = b(null), h = b(!0);
  return B(() => {
    if (h.current) {
      h.current = !1;
      return;
    }
    l.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: d ? 120 : 220, easing: G });
  }, [s, d]), /* @__PURE__ */ i("p", { className: r.pace, "data-tone": e, children: [
    e === "warning" && /* @__PURE__ */ t($e, { size: 14 }),
    c ? /* @__PURE__ */ t("span", { className: r.paceText, children: /* @__PURE__ */ t("span", { ref: l, children: s }) }) : /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: s }) })
  ] });
}
function ke({ items: e }) {
  return /* @__PURE__ */ t("ul", { className: r.perks, children: e.map((s) => /* @__PURE__ */ i("li", { children: [
    /* @__PURE__ */ t(le, { size: 14 }),
    s
  ] }, s)) });
}
export {
  as as UsageBilling
};
