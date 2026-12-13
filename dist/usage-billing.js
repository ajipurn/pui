import "./usage-billing.css";
import "./pui-foundation.css";
import { jsxs as i, jsx as t, Fragment as te } from "react/jsx-runtime";
/* empty css                               */
import { useState as O, useRef as N, useLayoutEffect as B, useId as ie, useEffect as re, useMemo as De } from "react";
import { IconButton as ke, Button as ce } from "./button.js";
import { A as He } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as ee, C as le, D as Be, A as Me } from "./chunks/icons-Cavk9mJX.js";
import { f as S } from "./chunks/money-BgTXC9J_.js";
import { u as ze } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Fe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { TextMorph as Q } from "./text-morph.js";
import { isComposing as $e, inputHints as Oe } from "@ui-sdk/core";
import { T as de, S as K } from "./chunks/spring-D7E6BJgv.js";
function Pe(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e }).formatToParts(0).find((s) => s.type === "currency")?.value ?? e;
}
function Ee(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e, currencyDisplay: "name" }).formatToParts(2).find((c) => c.type === "currency")?.value ?? e;
}
const Ce = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function Ue(e) {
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
function Ve(e, s) {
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
const Ge = new Intl.ListFormat("en", { type: "conjunction" });
function qe(e, s) {
  const c = [];
  e.reduce((p, L, y) => c[y] = Math.round((p + L) * 100) / 100, 0);
  const d = e.length, l = c[d - 1] ?? 0, h = e.slice(-7), f = h.length ? h.reduce((p, L) => p + L, 0) / h.length : 0, g = (p) => p <= d ? c[p - 1] ?? 0 : l + f * (p - d);
  return { cumulative: c, spent: l, perDay: f, projected: g(s.days), at: g };
}
function Le(e, s, c) {
  for (let d = 1; d <= s.days; d++) if (e.at(d) >= c) return d;
  return null;
}
function Ke(e) {
  const s = Math.max(1, ...e) * 1.1, c = 10 ** Math.floor(Math.log10(s)) / 2;
  return Math.ceil(s / c) * c;
}
function Ye(e, s) {
  const c = s >= 360 ? 7 : 14, d = [];
  for (let l = 1; l <= e - c / 2; l += c) d.push(l);
  return d.push(e), d;
}
function We(e, s, c, d) {
  const l = c.filter((h) => h.amount > e.spent).sort((h, f) => h.amount - f.amount).map((h) => ({ a: h, day: Le(e, s, h.amount) })).find((h) => h.day !== null);
  return l ? { tone: "warning", text: `On pace to reach your ${S(l.a.amount, d, 0)} alert around ${X(s, l.day)}` } : { tone: "ok", text: "On pace to stay under every alert" };
}
function Xe(e, s, c, d) {
  if (c <= e.spent) {
    const l = Le(e, s, c);
    return { sent: !0, label: l ? X(s, l) : "" };
  }
  return { sent: !1, label: `${Math.round(c / d * 100)}%` };
}
function Ze(e, s, c) {
  const d = Math.max(s, ...e.map((l) => l.amount));
  return Math.min(c, (Math.floor(d / 250) + 1) * 250);
}
function Je(e, s, c) {
  const d = e.unit !== "seats", l = d ? e.used * c.days / c.today : e.used, h = e.used >= s * 0.9 ? "critical" : l > s ? "warning" : "ok", f = Y(e.used, e.unit), g = Y(s, e.unit);
  let p;
  if (d) {
    const y = l > s ? `, ${Math.round((l / s - 1) * 100)}% over` : "";
    p = `Projected ${Y(l, e.unit)}${y}`;
  } else {
    const y = `${Y(Math.max(0, s - e.used), e.unit)} left`;
    p = h === "critical" ? `Near limit. ${y}` : y;
  }
  return { meter: e, limit: s, projected: l, tone: h, usedLabel: f, limitLabel: g, note: p, valueText: `${f} of ${g}${h === "critical" ? ", near the limit" : h === "warning" ? ", projected over" : ""}` };
}
function Qe(e, s) {
  const c = e.filter((d) => d.projected > d.limit && (s.limits[d.meter.id] ?? 0) > d.limit);
  return c.length ? `${s.name} gives you room on ${Ge.format(c.map((d) => d.meter.name.toLowerCase()))}.` : `${s.name} raises every limit.`;
}
function et(e, s, c) {
  return [...e.filter((l) => (c.limits[l.id] ?? 0) > (s[l.id] ?? l.limit)).slice(0, 3).map((l) => Ve(l, c.limits[l.id])), ...c.perks.slice(0, 1)];
}
const ae = (e) => Math.round(e * 100) / 100;
function tt(e, s, c) {
  const d = c.days - c.today + 1, l = ae(s.price * d / c.days), h = ae(e.price * d / c.days);
  return { daysLeft: d, charge: l, credit: h, due: ae(l - h) };
}
const Te = ({ size: e = 14, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
  /* @__PURE__ */ t("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
] }), Ae = ({ size: e = 14, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), nt = ({ size: e = 14, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), st = ({ size: e = 13, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
  /* @__PURE__ */ t("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
  /* @__PURE__ */ t("path", { d: "M6 14h2" })
] }), at = ({ size: e = 13, ...s }) => /* @__PURE__ */ i(ee, { size: e, ...s, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), Ie = ({ size: e = 14, ...s }) => /* @__PURE__ */ i("svg", { width: e, height: e, viewBox: "0 0 122.8 122.8", "aria-hidden": "true", ...s, children: [
  /* @__PURE__ */ t("path", { fill: "#e01e5a", d: "M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z" }),
  /* @__PURE__ */ t("path", { fill: "#36c5f0", d: "M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#2eb67d", d: "M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#ecb22e", d: "M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z" })
] }), W = 15, G = "cubic-bezier(0.22, 1, 0.36, 1)", rt = "_root_96j5d_2", ct = "_srOnly_96j5d_27", ot = "_planName_96j5d_56", it = "_pace_96j5d_56", lt = "_meterList_96j5d_56", dt = "_meter_96j5d_56", ut = "_meterHead_96j5d_56", ht = "_meterValue_96j5d_56", mt = "_header_96j5d_62", ft = "_grid_96j5d_85", pt = "_panel_96j5d_92", _t = "_panelHead_96j5d_101", gt = "_sheet_96j5d_102", yt = "_muted_96j5d_117", bt = "_stat_96j5d_125", Nt = "_planNow_96j5d_126", wt = "_spendHead_96j5d_134", xt = "_big_96j5d_144", jt = "_substats_96j5d_154", vt = "_chart_96j5d_176", kt = "_gridLine_96j5d_193", Mt = "_axis_96j5d_197", $t = "_budget_96j5d_201", Ct = "_alertRule_96j5d_213", St = "_area_96j5d_225", Lt = "_line_96j5d_229", Tt = "_projection_96j5d_237", At = "_today_96j5d_245", It = "_cursor_96j5d_251", Rt = "_tip_96j5d_261", Dt = "_paceText_96j5d_310", Ht = "_plan_96j5d_56", Bt = "_planPrice_96j5d_350", zt = "_offer_96j5d_363", Ft = "_offerLead_96j5d_372", Ot = "_perks_96j5d_376", Pt = "_offerButton_96j5d_393", Et = "_meterName_96j5d_428", Ut = "_track_96j5d_452", Vt = "_ahead_96j5d_460", Gt = "_used_96j5d_461", qt = "_meterFoot_96j5d_475", Kt = "_meterNote_96j5d_484", Yt = "_legend_96j5d_500", Wt = "_slackMark_96j5d_507", Xt = "_alertList_96j5d_511", Zt = "_alert_96j5d_213", Jt = "_alertInner_96j5d_522", Qt = "_amount_96j5d_538", en = "_alertMeta_96j5d_582", tn = "_channels_96j5d_595", nn = "_channel_96j5d_595", sn = "_remove_96j5d_601", an = "_slack_96j5d_507", rn = "_add_96j5d_642", cn = "_alertFoot_96j5d_684", on = "_invoices_96j5d_692", ln = "_table_96j5d_696", dn = "_emptyRow_96j5d_719", un = "_num_96j5d_723", hn = "_action_96j5d_728", mn = "_invoiceName_96j5d_738", fn = "_invoiceNumber_96j5d_744", pn = "_status_96j5d_752", _n = "_statusInline_96j5d_778", gn = "_download_96j5d_782", yn = "_scrim_96j5d_787", bn = "_sheetContent_96j5d_807", Nn = "_sheetHead_96j5d_812", wn = "_limits_96j5d_824", xn = "_charges_96j5d_856", jn = "_due_96j5d_874", vn = "_sheetNote_96j5d_881", kn = "_declined_96j5d_882", Mn = "_sheetActions_96j5d_892", $n = "_sheetDone_96j5d_899", Cn = "_doneCheck_96j5d_912", Sn = "_issued_96j5d_942", Ln = "_statusCol_96j5d_974", r = {
  root: rt,
  srOnly: ct,
  planName: ot,
  pace: it,
  meterList: lt,
  meter: dt,
  meterHead: ut,
  meterValue: ht,
  header: mt,
  grid: ft,
  panel: pt,
  panelHead: _t,
  sheet: gt,
  muted: yt,
  stat: bt,
  planNow: Nt,
  spendHead: wt,
  big: xt,
  substats: jt,
  chart: vt,
  gridLine: kt,
  axis: Mt,
  budget: $t,
  alertRule: Ct,
  area: St,
  line: Lt,
  projection: Tt,
  today: At,
  cursor: It,
  tip: Rt,
  paceText: Dt,
  plan: Ht,
  planPrice: Bt,
  offer: zt,
  offerLead: Ft,
  perks: Ot,
  offerButton: Pt,
  meterName: Et,
  track: Ut,
  ahead: Vt,
  used: Gt,
  meterFoot: qt,
  meterNote: Kt,
  legend: Yt,
  slackMark: Wt,
  alertList: Xt,
  alert: Zt,
  alertInner: Jt,
  amount: Qt,
  alertMeta: en,
  channels: tn,
  channel: nn,
  remove: sn,
  slack: an,
  add: rn,
  alertFoot: cn,
  invoices: on,
  table: ln,
  emptyRow: dn,
  num: un,
  action: hn,
  invoiceName: mn,
  invoiceNumber: fn,
  status: pn,
  statusInline: _n,
  download: gn,
  scrim: yn,
  sheetContent: bn,
  sheetHead: Nn,
  limits: wn,
  charges: xn,
  due: jn,
  sheetNote: vn,
  declined: kn,
  sheetActions: Mn,
  sheetDone: $n,
  doneCheck: Cn,
  issued: Sn,
  statusCol: Ln
}, pe = 5, _e = (e) => [...e].sort((s, c) => s.amount - c.amount);
function Tn(e) {
  const s = e.replace(/[\s,]/g, "");
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  const c = Number(s);
  return c > 0 ? c : null;
}
let An = 0;
const ge = "add";
function In({ alerts: e, onChange: s, model: c, period: d, budget: l, currency: h, reduced: f, announce: g }) {
  const [p, L] = O({}), [y, x] = O([]), v = N(/* @__PURE__ */ new Map()), _ = N(/* @__PURE__ */ new Map()), D = N(null), w = N(null), j = N(/* @__PURE__ */ new Set()), M = N(null), A = Pe(h), I = Ee(h), [T, z] = O(e);
  if (T !== e) {
    const m = T.flatMap((a, n) => e.some((o) => o.id === a.id) ? [] : [{ alert: a, index: n }]);
    m.length && x((a) => [...a, ...m]), z(e);
  }
  const k = (m, a) => s(e.map((n) => n.id === m ? { ...n, ...a } : n)), H = (m) => {
    L(({ [m]: n, ...o }) => o);
    const a = _e(e);
    a.some((n, o) => n.id !== e[o].id) && (w.current = new Map([...v.current].map(([n, o]) => [n, o.getBoundingClientRect().top])), s(a));
  }, P = (m) => {
    s(e.filter((a) => a.id !== m.id)), g(`Removed the ${S(m.amount, h, 2)} alert`), M.current = ge;
  }, Z = () => {
    if (e.length >= pe) return;
    const m = `alert-${Date.now().toString(36)}-${An++}`;
    j.current.add(m), M.current = m, s(_e([...e, { id: m, amount: Ze(e, c.spent, l), email: !0, slack: !1 }])), g("Alert added");
  };
  B(() => {
    const m = w.current;
    if (w.current = null, m && !f)
      for (const [a, n] of v.current) {
        const o = m.get(a);
        if (o === void 0) continue;
        const u = o - n.getBoundingClientRect().top;
        Math.abs(u) > 0.5 && n.animate([{ transform: `translateY(${u}px)` }, { transform: "none" }], { duration: 420, easing: G });
      }
    for (const a of j.current) {
      const n = v.current.get(a);
      if (!n) continue;
      j.current.delete(a);
      const o = n.offsetHeight, u = f ? [{ opacity: 0 }, { opacity: 1 }] : [{ height: "0px", opacity: 0 }, { height: `${o}px`, opacity: 1 }];
      n.animate(u, { duration: f ? 160 : 320, easing: G });
    }
    M.current && ((M.current === ge ? D.current : _.current.get(M.current))?.focus(), M.current = null);
  });
  const E = (m, a) => {
    if (!m || m.dataset.leaving) return;
    m.dataset.leaving = "true";
    const n = () => x((o) => o.filter((u) => u.alert.id !== a));
    if (f) {
      m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }).onfinish = n;
      return;
    }
    m.animate([{ height: `${m.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 280, easing: G, fill: "forwards" }).onfinish = n;
  }, R = e.map((m) => ({ alert: m, gone: !1 }));
  for (const m of y) R.splice(Math.min(m.index, R.length), 0, { alert: m.alert, gone: !0 });
  return /* @__PURE__ */ i(te, { children: [
    /* @__PURE__ */ t("ul", { className: r.alertList, children: R.map(({ alert: m, gone: a }) => {
      const n = S(m.amount, h, 2), o = Xe(c, d, m.amount, l);
      return /* @__PURE__ */ t(
        "li",
        {
          className: r.alert,
          "aria-hidden": a || void 0,
          ref: (u) => {
            if (a)
              return v.current.delete(m.id), E(u, m.id);
            u ? v.current.set(m.id, u) : v.current.delete(m.id);
          },
          children: /* @__PURE__ */ i("div", { className: r.alertInner, children: [
            /* @__PURE__ */ i("label", { className: r.amount, children: [
              /* @__PURE__ */ i("span", { className: r.srOnly, children: [
                "Alert amount in ",
                I
              ] }),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: A }),
              /* @__PURE__ */ t(
                "input",
                {
                  ref: (u) => {
                    u && !a ? _.current.set(m.id, u) : _.current.delete(m.id);
                  },
                  ...Oe("numeric", { enter: "done" }),
                  value: p[m.id] ?? String(m.amount),
                  disabled: a,
                  onChange: (u) => {
                    const b = u.target.value;
                    L((U) => ({ ...U, [m.id]: b }));
                    const C = Tn(b);
                    C !== null && C !== m.amount && k(m.id, { amount: C });
                  },
                  onKeyDown: (u) => {
                    $e(u) || u.key === "Enter" && u.currentTarget.blur();
                  },
                  onBlur: () => !a && H(m.id)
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
                  onClick: () => k(m.id, { email: !m.email }),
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
                  onClick: () => k(m.id, { slack: !m.slack }),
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
    /* @__PURE__ */ t("div", { className: r.alertFoot, children: /* @__PURE__ */ i("button", { ref: D, type: "button", className: r.add, disabled: e.length >= pe, onClick: Z, children: [
      /* @__PURE__ */ t(nt, {}),
      "Add alert"
    ] }) })
  ] });
}
const ye = { paid: "Paid", open: "Open", refunded: "Refunded", failed: "Failed" }, Rn = 1800;
function Dn({ invoices: e, payment: s, currency: c, onDownload: d }) {
  const l = ie();
  return /* @__PURE__ */ i("section", { className: `${r.panel} ${r.invoices}`, "aria-labelledby": l, children: [
    /* @__PURE__ */ i("div", { className: r.panelHead, children: [
      /* @__PURE__ */ t("h3", { id: l, children: "Invoices" }),
      /* @__PURE__ */ i("span", { className: r.muted, children: [
        /* @__PURE__ */ t(st, {}),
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
          /* @__PURE__ */ t("td", { className: r.issued, children: Ue(h.issued) }),
          /* @__PURE__ */ i("td", { className: r.num, children: [
            S(h.amount, c, 2),
            /* @__PURE__ */ t("span", { className: `${r.status} ${r.statusInline}`, "data-status": h.status, "aria-hidden": "true", children: ye[h.status] })
          ] }),
          /* @__PURE__ */ t("td", { className: r.statusCol, children: /* @__PURE__ */ t("span", { className: r.status, "data-status": h.status, children: ye[h.status] }) }),
          /* @__PURE__ */ t("td", { className: r.action, children: d && /* @__PURE__ */ t(Hn, { invoice: h, onDownload: d }) })
        ] }, h.id))
      ] })
    ] })
  ] });
}
function Hn({ invoice: e, onDownload: s }) {
  const [c, d] = O("idle"), l = N(!0);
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
    ke,
    {
      variant: "ghost",
      size: "sm",
      className: r.download,
      "data-state": c,
      loading: c === "loading",
      "aria-label": c === "done" ? `${e.number} downloaded` : `Download ${e.number} as PDF`,
      onClick: h,
      children: c === "done" ? /* @__PURE__ */ t(le, { size: 15 }) : /* @__PURE__ */ t(Be, { size: 15 })
    }
  );
}
const Bn = 0.06, be = (e) => e >= 1 ? "none" : `scaleX(${+e.toFixed(4)})`;
function zn({ views: e, reduced: s }) {
  const c = N(/* @__PURE__ */ new Map()), d = N(/* @__PURE__ */ new Map()), l = N(null);
  l.current || (l.current = new de((f) => {
    let g = !1;
    for (const p of d.current.values()) {
      if (p.wait > 0) {
        p.wait -= f, g = !0;
        continue;
      }
      p.used.step(f), p.ahead.step(f), g ||= !p.used.resting || !p.ahead.resting;
    }
    return h(), g;
  }));
  const h = () => {
    for (const [f, g] of d.current) {
      const p = c.current.get(f);
      p?.used && (p.used.style.transform = be(Math.max(0, g.used.x))), p?.ahead && (p.ahead.style.transform = be(Math.max(0, g.ahead.x)));
    }
  };
  return B(() => {
    let f = !1;
    e.forEach((g, p) => {
      const L = Math.min(1, g.meter.used / g.limit), y = Math.min(1, g.projected / g.limit);
      let x = d.current.get(g.meter.id);
      x || (x = { used: new K(s ? L : 0, { omega: W, eps: 5e-4 }), ahead: new K(s ? y : 0, { omega: W, eps: 5e-4 }), wait: s ? 0 : p * Bn }, d.current.set(g.meter.id, x)), x.used.target = L, x.ahead.target = y, s ? (x.used.snap(), x.ahead.snap()) : (!x.used.resting || !x.ahead.resting) && (f = !0);
    }), h(), f && l.current.kick();
  }), B(() => () => l.current?.stop(), []), /* @__PURE__ */ t("ul", { className: r.meterList, children: e.map((f) => /* @__PURE__ */ i("li", { className: r.meter, "data-tone": f.tone, children: [
    /* @__PURE__ */ i("div", { className: r.meterHead, children: [
      /* @__PURE__ */ i("span", { className: r.meterName, children: [
        f.tone !== "ok" && /* @__PURE__ */ t(Me, { size: 14 }),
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
              ref: (g) => {
                const p = c.current.get(f.meter.id) ?? { used: null, ahead: null };
                p.ahead = g, c.current.set(f.meter.id, p);
              }
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: r.used,
              ref: (g) => {
                const p = c.current.get(f.meter.id) ?? { used: null, ahead: null };
                p.used = g, c.current.set(f.meter.id, p);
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
const Fn = 188, Ne = 12, V = 166, On = 56, we = 64, xe = (e, s) => `${e.toFixed(1)},${s.toFixed(1)}`;
function Pn({ period: e, daily: s, model: c, budget: d, alerts: l, currency: h, reduced: f }) {
  const g = N(null), [p, L] = O(0), [y, x] = O(null), v = N({
    budgetLine: null,
    budgetText: null,
    area: null,
    line: null,
    projection: null,
    today: null,
    rules: /* @__PURE__ */ new Map()
  }), _ = Math.max(0, p - On), D = V - Ne, { days: w, today: j } = e, M = (a) => (a - 1) / Math.max(1, w - 1) * _, A = Ke([d, c.projected, ...l.map((a) => a.amount)]), I = N(null);
  if (!I.current) {
    const a = {
      top: new K(A, { omega: W, eps: 0.01 }),
      rules: /* @__PURE__ */ new Map(),
      ticker: new de((n) => {
        a.top.step(n);
        let o = !a.top.resting;
        for (const u of a.rules.values())
          u.step(n), o ||= !u.resting;
        return T.current(), o;
      })
    };
    I.current = a;
  }
  const T = N(() => {
  });
  T.current = () => {
    const a = I.current, n = v.current;
    if (!_) return;
    const o = ($) => V - $ / a.top.x * D, u = o(d);
    n.budgetLine?.setAttribute("y1", String(u)), n.budgetLine?.setAttribute("y2", String(u)), n.budgetText?.setAttribute("y", String(u + 4));
    const C = `M${s.map(($, F) => xe(M(F + 1), o(c.cumulative[F]))).join("L")}`;
    n.line?.setAttribute("d", C), n.area?.setAttribute("d", `${C}L${M(j).toFixed(1)},${V}L0,${V}Z`);
    const U = [];
    for (let $ = j; $ <= w; $++) U.push(xe(M($), o(c.at($))));
    n.projection?.setAttribute("d", j < w ? `M${U.join("L")}` : ""), n.today?.setAttribute("cx", String(M(j))), n.today?.setAttribute("cy", String(o(c.spent)));
    for (const [$, F] of n.rules) {
      const J = a.rules.get($);
      J && (F.style.transform = `translateY(${+o(J.x).toFixed(3)}px)`);
    }
  }, B(() => {
    const a = I.current, n = new Set(l.map((o) => o.id));
    for (const o of a.rules.keys()) n.has(o) || a.rules.delete(o);
    for (const o of l) {
      const u = a.rules.get(o.id);
      u ? u.target = o.amount : a.rules.set(o.id, new K(o.amount, { omega: W, eps: 0.05 }));
    }
    if (a.top.target = A, f || !_) {
      a.top.snap();
      for (const o of a.rules.values()) o.snap();
    }
    T.current(), !f && _ && a.ticker.kick();
  }), B(() => () => I.current?.ticker.stop(), []), B(() => {
    const a = g.current;
    if (!a) return;
    const n = new ResizeObserver(() => L(Math.floor(a.getBoundingClientRect().width)));
    return n.observe(a), () => n.disconnect();
  }, []);
  const z = N(!1);
  B(() => {
    if (!p || z.current) return;
    z.current = !0;
    const a = v.current, n = (o, u, b) => o?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: b, delay: u, easing: G, fill: "backwards" });
    if (f) {
      for (const o of [a.line, a.area, a.projection, a.today]) n(o, 0, 160);
      return;
    }
    a.line?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "backwards" }), n(a.area, 150, 700), n(a.projection, 750, 360), n(a.today, 750, 360), a.rules.forEach((o, u) => {
      const b = l.findIndex((C) => C.id === u);
      n(o, 820 + b * 60, 360);
    });
  }, [p]);
  const k = (a) => {
    const n = g.current.getBoundingClientRect(), o = _ ? (a - n.left) / _ : 0;
    return Math.min(w, Math.max(1, Math.round(o * (w - 1)) + 1));
  }, H = (a) => x(k(a.clientX)), P = (a) => {
    $e(a) || (a.key === "ArrowLeft" || a.key === "ArrowRight" ? (a.preventDefault(), x(Math.min(w, Math.max(1, (y ?? j) + (a.key === "ArrowRight" ? 1 : -1))))) : a.key === "Escape" && y !== null && x(null));
  }, Z = (a) => V - a / A * D, E = Ye(w, _), R = `Spend so far ${S(c.spent, h, 2)}, projected ${S(c.projected, h, 2)} by ${X(e, w)}, budget ${S(d, h, 2)}.`, m = y === null ? 0 : M(y);
  return /* @__PURE__ */ i(
    "div",
    {
      ref: g,
      className: r.chart,
      tabIndex: 0,
      role: "img",
      "aria-label": R,
      onPointerMove: H,
      onPointerLeave: () => x(null),
      onKeyDown: P,
      onBlur: () => x(null),
      children: [
        p > 0 && /* @__PURE__ */ i("svg", { width: p, height: Fn, "aria-hidden": "true", children: [
          [1, 2, 3].map((a) => /* @__PURE__ */ t("line", { className: r.gridLine, x1: 0, x2: _, y1: V - D / 4 * a, y2: V - D / 4 * a }, a)),
          /* @__PURE__ */ t("line", { className: r.axis, x1: 0, x2: _, y1: V, y2: V }),
          /* @__PURE__ */ i("g", { className: r.budget, children: [
            /* @__PURE__ */ t("line", { ref: (a) => {
              v.current.budgetLine = a;
            }, x1: 0, x2: _ }),
            /* @__PURE__ */ t("text", { ref: (a) => {
              v.current.budgetText = a;
            }, x: _ + 8, children: S(d, h, 0) })
          ] }),
          l.map((a) => /* @__PURE__ */ i(
            "g",
            {
              className: r.alertRule,
              ref: (n) => {
                n ? v.current.rules.set(a.id, n) : v.current.rules.delete(a.id);
              },
              children: [
                /* @__PURE__ */ t("line", { x1: 0, x2: _, y1: 0, y2: 0 }),
                /* @__PURE__ */ t("circle", { cx: _, cy: 0, r: 2.5 }),
                /* @__PURE__ */ t("text", { x: _ + 8, y: 4, children: S(a.amount, h, 0) })
              ]
            },
            a.id
          )),
          /* @__PURE__ */ t("path", { ref: (a) => {
            v.current.area = a;
          }, className: r.area }),
          /* @__PURE__ */ t("path", { ref: (a) => {
            v.current.line = a;
          }, className: r.line, pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 0 }),
          /* @__PURE__ */ t("path", { ref: (a) => {
            v.current.projection = a;
          }, className: r.projection }),
          /* @__PURE__ */ t("circle", { ref: (a) => {
            v.current.today = a;
          }, className: r.today, r: 3.5 }),
          y !== null && /* @__PURE__ */ i("g", { className: r.cursor, children: [
            /* @__PURE__ */ t("line", { x1: m, x2: m, y1: Ne, y2: V }),
            /* @__PURE__ */ t("circle", { cx: m, cy: Z(c.at(y)), r: 3.5 })
          ] }),
          E.map((a, n) => /* @__PURE__ */ t("text", { className: r.tick, x: M(a), y: 182, textAnchor: n === 0 ? "start" : n === E.length - 1 ? "end" : "middle", children: X(e, a) }, a))
        ] }),
        y !== null && p > 0 && /* @__PURE__ */ i("div", { className: r.tip, style: { left: `${+Math.min(_ - we, Math.max(we, m)).toFixed(3)}px` }, children: [
          /* @__PURE__ */ i("span", { children: [
            X(e, y),
            y > j && ", projected"
          ] }),
          /* @__PURE__ */ t("strong", { children: S(c.at(y), h, 2) }),
          y <= j && /* @__PURE__ */ i("small", { children: [
            S(s[y - 1], h, 2),
            " that day"
          ] })
        ] })
      ]
    }
  );
}
const En = 440, Un = 12, Vn = 1100;
function Gn(e) {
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
const je = (e, s) => {
  const c = e.getBoundingClientRect();
  return { x: c.left - s.left, y: c.top - s.top, w: c.width, h: c.height };
};
function qn(e) {
  const { root: s, card: c, plan: d, upgrade: l, meters: h, period: f, payment: g, currency: p, reduced: L, onUpgrade: y, announce: x } = e, v = ie(), [_, D] = O("review"), w = N(null), j = N(null), M = N(null), A = N(null), I = N(!1), T = N(e);
  T.current = e;
  const z = tt(d, l, f), k = _ === "paying", H = N(null);
  if (!H.current) {
    const n = {
      x: new K(0, { omega: W, eps: 0.05 }),
      y: new K(0, { omega: W, eps: 0.05 }),
      w: new K(0, { omega: W, eps: 0.05 }),
      h: new K(0, { omega: W, eps: 0.05 }),
      onRest: null,
      ticker: new de((o) => {
        for (const b of ["x", "y", "w", "h"]) n[b].step(o);
        P();
        const u = n.x.resting && n.y.resting && n.w.resting && n.h.resting;
        if (u && n.onRest) {
          const b = n.onRest;
          n.onRest = null, b();
        }
        return !u;
      })
    };
    H.current = n;
  }
  const P = () => {
    const n = H.current, o = w.current;
    o && (o.style.width = `${n.w.x}px`, o.style.height = `${n.h.x}px`, o.style.transform = `translateX(${n.x.x}px) translateY(${n.y.x}px)`);
  }, Z = () => {
    const n = s.current.getBoundingClientRect(), o = c.current.getBoundingClientRect(), u = Math.min(En, n.width - Un * 2);
    j.current.style.width = `${u}px`;
    const b = j.current.offsetHeight, C = Gn(n.left + n.width / 2) + 24 - n.top;
    return { x: (n.width - u) / 2, y: Math.max(o.top - n.top - 24, C), w: u, h: b };
  }, E = (n, o) => {
    const u = H.current;
    if (u.x.target = n.x, u.y.target = n.y, u.w.target = n.w, u.h.target = n.h, u.onRest = o ?? null, T.current.reduced) {
      for (const b of ["x", "y", "w", "h"]) u[b].snap();
      P(), u.onRest = null, o?.();
      return;
    }
    u.ticker.kick();
  };
  B(() => {
    const n = H.current, o = je(c.current, s.current.getBoundingClientRect()), u = Z();
    if (L) {
      for (const [b, C] of Object.entries(u)) n[b].snap(C);
      P(), w.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: G });
    } else {
      for (const [b, C] of Object.entries(o)) n[b].snap(C);
      P(), E(u), j.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 70, easing: G, fill: "backwards" });
    }
    return M.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: L ? 160 : 220, easing: "ease-out" }), A.current?.focus({ preventScroll: !0 }), () => n.ticker.stop();
  }, []);
  const R = (n) => {
    if (I.current) return;
    I.current = !0;
    const o = s.current.getBoundingClientRect(), u = je(c.current, o), { reduced: b } = T.current, C = b ? 140 : 200;
    if (M.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: C, easing: "ease-out", fill: "forwards" }), b) {
      const F = w.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: C, easing: G, fill: "forwards" });
      F && (F.onfinish = () => T.current.onClosed(n));
      return;
    }
    j.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: G, fill: "forwards" });
    let U = !1;
    const $ = () => {
      if (U) return;
      U = !0;
      const F = w.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "linear", fill: "forwards" });
      F && (F.onfinish = () => T.current.onClosed(n));
    };
    window.setTimeout($, 300), E(u, $);
  };
  B(() => {
    if (I.current || !j.current) return;
    const n = H.current, o = j.current.offsetHeight;
    Math.abs(o - n.h.target) < 0.5 || E({ x: n.x.target, y: n.y.target, w: n.w.target, h: o });
  }, [_]), re(() => {
    if (_ !== "done") return;
    A.current?.focus({ preventScroll: !0 });
    const n = window.setTimeout(() => R(!0), Vn);
    return () => window.clearTimeout(n);
  }, [_]);
  const m = async () => {
    if (!k) {
      D("paying"), x(`Upgrading to ${l.name}`);
      try {
        await y(l), D("done"), x(`You are on ${l.name}. New limits apply right away.`);
      } catch {
        D("declined"), x("The payment was declined. Nothing was charged.");
      }
    }
  }, a = (n) => {
    if (n.key === "Escape") {
      n.stopPropagation(), !k && _ !== "done" && R(!1);
      return;
    }
    if (n.key !== "Tab") return;
    const o = [...w.current.querySelectorAll("button:not(:disabled)")];
    if (!o.length) {
      n.preventDefault();
      return;
    }
    const u = o.indexOf(document.activeElement), b = n.shiftKey ? u <= 0 ? o.length - 1 : u - 1 : u === o.length - 1 ? 0 : u + 1;
    n.preventDefault(), o[b].focus();
  };
  return /* @__PURE__ */ i(te, { children: [
    /* @__PURE__ */ t("div", { ref: M, className: r.scrim, onClick: () => !k && _ !== "done" && R(!1), "aria-hidden": "true" }),
    /* @__PURE__ */ t("div", { ref: w, className: r.sheet, role: "dialog", "aria-modal": "true", "aria-labelledby": v, onKeyDown: a, children: /* @__PURE__ */ t("div", { ref: j, className: r.sheetContent, children: _ === "done" ? /* @__PURE__ */ i("div", { className: r.sheetDone, children: [
      /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "28", height: "28", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, className: r.doneCheck }) }),
      /* @__PURE__ */ i("h3", { id: v, ref: A, tabIndex: -1, children: [
        "You are on ",
        l.name
      ] }),
      /* @__PURE__ */ t("p", { children: "New limits apply right away." })
    ] }, "done") : /* @__PURE__ */ i("div", { children: [
      /* @__PURE__ */ i("div", { className: r.sheetHead, children: [
        /* @__PURE__ */ i("h3", { id: v, ref: A, tabIndex: -1, children: [
          "Upgrade to ",
          l.name
        ] }),
        /* @__PURE__ */ t(ke, { variant: "ghost", size: "sm", "aria-label": "Close", disabled: k, onClick: () => R(!1), children: /* @__PURE__ */ t(Ae, { size: 16 }) })
      ] }),
      /* @__PURE__ */ i("table", { className: r.limits, children: [
        /* @__PURE__ */ t("caption", { className: r.srOnly, children: "Limits before and after the upgrade" }),
        /* @__PURE__ */ t("tbody", { children: h.map((n) => /* @__PURE__ */ i("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "row", children: n.name }),
          /* @__PURE__ */ t("td", { children: Y(d.limits[n.id] ?? n.limit, n.unit) }),
          /* @__PURE__ */ t("td", { "aria-hidden": "true", children: /* @__PURE__ */ t(at, {}) }),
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
          /* @__PURE__ */ t("dd", { children: S(z.charge, p, 2) })
        ] }),
        /* @__PURE__ */ i("div", { children: [
          /* @__PURE__ */ i("dt", { children: [
            "Unused ",
            d.name,
            " time"
          ] }),
          /* @__PURE__ */ i("dd", { children: [
            "−",
            S(z.credit, p, 2)
          ] })
        ] }),
        /* @__PURE__ */ i("div", { className: r.due, children: [
          /* @__PURE__ */ t("dt", { children: "Due today" }),
          /* @__PURE__ */ t("dd", { children: S(z.due, p, 2) })
        ] })
      ] }),
      /* @__PURE__ */ i("p", { className: r.sheetNote, children: [
        "Then ",
        S(l.price, p, 2),
        " a month. Charged to ",
        g.brand,
        " ending ",
        g.last4,
        "."
      ] }),
      _ === "declined" && /* @__PURE__ */ t("p", { className: r.declined, children: "The payment was declined. Nothing was charged." }),
      /* @__PURE__ */ i("div", { className: r.sheetActions, children: [
        /* @__PURE__ */ t(ce, { variant: "ghost", size: "sm", disabled: k, onClick: () => R(!1), children: "Cancel" }),
        /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", loading: k, onClick: m, children: k ? "Upgrading" : `Pay ${S(z.due, p, 2)}` })
      ] })
    ] }, "review") }) })
  ] });
}
const Kn = (e) => e.replace(/\d/g, "0");
function os({
  period: e,
  daily: s,
  budget: c,
  meters: d,
  plan: l,
  upgrade: h,
  alerts: f,
  defaultAlerts: g = [],
  onAlertsChange: p,
  invoices: L,
  payment: y,
  onUpgrade: x,
  onDownloadInvoice: v,
  currency: _ = "USD",
  className: D
}) {
  const w = Fe(), j = ie(), M = N(null), A = N(null), I = N(null), [T, z] = ze(f, g, p), [k, H] = O(null), [P, Z] = O(null), [E, R] = O(""), [m, a] = O(!1);
  B(() => {
    const q = M.current;
    if (!q) return;
    const fe = new ResizeObserver(() => a(q.getBoundingClientRect().width < 520));
    return fe.observe(q), () => fe.disconnect();
  }, []);
  const n = k !== null, o = k?.plan ?? l, u = k?.upgrade ?? (h && h.id !== l.id ? h : null), b = De(() => qe(s, e), [s, e]), C = d.map((q) => Je(q, o.limits[q.id] ?? q.limit, e)), U = We(b, e, T, _), $ = { spend: `${j}-spend`, plan: `${j}-plan`, meters: `${j}-meters`, alerts: `${j}-alerts` }, F = (q) => {
    q && k && Z(k.upgrade.id), H(null), J.current = !0;
  }, J = N(!1);
  B(() => {
    n || !J.current || (J.current = !1, A.current?.focus({ preventScroll: !0 }));
  }, [n]);
  const ue = N(!0), Re = u?.id ?? null;
  B(() => {
    if (ue.current) {
      ue.current = !1;
      return;
    }
    I.current?.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: w ? 160 : 320, easing: G });
  }, [Re]);
  const he = S(b.spent, _, 2), me = X(e, e.days + 1);
  return /* @__PURE__ */ i("div", { ref: M, className: [r.root, D].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i("header", { className: r.header, children: [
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
    ] }),
    /* @__PURE__ */ i("div", { className: r.grid, children: [
      /* @__PURE__ */ i("section", { className: r.panel, "aria-labelledby": $.spend, children: [
        /* @__PURE__ */ i("div", { className: r.spendHead, children: [
          /* @__PURE__ */ i("div", { className: r.stat, children: [
            /* @__PURE__ */ t("h3", { id: $.spend, children: "Spend so far" }),
            /* @__PURE__ */ t("span", { className: r.big, children: /* @__PURE__ */ t(He, { value: he, initial: Kn(he), reduced: w }) })
          ] }),
          /* @__PURE__ */ i("dl", { className: r.substats, children: [
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Projected" }),
              /* @__PURE__ */ t("dd", { children: S(b.projected, _, 2) })
            ] }),
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Budget" }),
              /* @__PURE__ */ t("dd", { children: S(c, _, 2) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(Pn, { period: e, daily: s, model: b, budget: c, alerts: T, currency: _, reduced: w }),
        /* @__PURE__ */ t(Yn, { tone: U.tone, text: U.text, compact: m, reduced: w })
      ] }),
      /* @__PURE__ */ i("section", { ref: A, className: `${r.panel} ${r.plan}`, tabIndex: -1, "aria-labelledby": $.plan, "data-flying": n || void 0, children: [
        /* @__PURE__ */ i("div", { className: r.planNow, children: [
          /* @__PURE__ */ t("h3", { id: $.plan, children: "Plan" }),
          /* @__PURE__ */ i("p", { className: r.planName, children: [
            /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: o.name }) }),
            /* @__PURE__ */ t("span", { className: r.planPrice, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: `${S(o.price, _, 0)} a month` }) }) })
          ] }),
          /* @__PURE__ */ i("p", { className: r.muted, children: [
            "Renews ",
            me,
            " · ",
            y.brand,
            " ending ",
            y.last4
          ] })
        ] }),
        /* @__PURE__ */ t("div", { ref: I, className: r.offer, children: u ? /* @__PURE__ */ i(te, { children: [
          /* @__PURE__ */ t("p", { className: r.offerLead, children: Qe(C, u) }),
          /* @__PURE__ */ t(ve, { items: et(d, o.limits, u) }),
          x && /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", className: r.offerButton, onClick: () => H({ plan: o, upgrade: u }), children: `Upgrade to ${u.name}` })
        ] }) : /* @__PURE__ */ i(te, { children: [
          P === o.id && /* @__PURE__ */ i("p", { className: r.offerLead, children: [
            "Every limit is raised for the rest of ",
            e.label,
            "."
          ] }),
          /* @__PURE__ */ t(ve, { items: o.perks })
        ] }) })
      ] }),
      /* @__PURE__ */ i("section", { className: r.panel, "aria-labelledby": $.meters, children: [
        /* @__PURE__ */ i("div", { className: r.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: $.meters, children: "Usage" }),
          /* @__PURE__ */ i("span", { className: r.muted, children: [
            "Resets ",
            me
          ] })
        ] }),
        /* @__PURE__ */ t(zn, { views: C, reduced: w })
      ] }),
      /* @__PURE__ */ i("section", { className: r.panel, "aria-labelledby": $.alerts, children: [
        /* @__PURE__ */ i("div", { className: r.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: $.alerts, children: "Spend alerts" }),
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
            alerts: T,
            onChange: z,
            model: b,
            period: e,
            budget: c,
            currency: _,
            reduced: w,
            announce: R
          }
        )
      ] }),
      /* @__PURE__ */ t(Dn, { invoices: L, payment: y, currency: _, onDownload: v })
    ] }),
    k && x && /* @__PURE__ */ t(
      qn,
      {
        root: M,
        card: A,
        plan: k.plan,
        upgrade: k.upgrade,
        meters: d,
        period: e,
        payment: y,
        currency: _,
        reduced: w,
        onUpgrade: x,
        announce: R,
        onClosed: F
      }
    ),
    /* @__PURE__ */ t("p", { className: r.srOnly, role: "status", "aria-live": "polite", children: E })
  ] });
}
function Yn({ tone: e, text: s, compact: c, reduced: d }) {
  const l = N(null), h = N(!0);
  return B(() => {
    if (h.current) {
      h.current = !1;
      return;
    }
    l.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: d ? 120 : 220, easing: G });
  }, [s, d]), /* @__PURE__ */ i("p", { className: r.pace, "data-tone": e, children: [
    e === "warning" && /* @__PURE__ */ t(Me, { size: 14 }),
    c ? /* @__PURE__ */ t("span", { className: r.paceText, children: /* @__PURE__ */ t("span", { ref: l, children: s }) }) : /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: s }) })
  ] });
}
function ve({ items: e }) {
  return /* @__PURE__ */ t("ul", { className: r.perks, children: e.map((s) => /* @__PURE__ */ i("li", { children: [
    /* @__PURE__ */ t(le, { size: 14 }),
    s
  ] }, s)) });
}
export {
  os as UsageBilling
};
