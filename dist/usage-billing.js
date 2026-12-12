import "./usage-billing.css";
import "./pui-foundation.css";
import { jsxs as i, jsx as t, Fragment as te } from "react/jsx-runtime";
/* empty css                               */
import { useState as O, useRef as N, useLayoutEffect as B, useId as ie, useEffect as ae, useMemo as He } from "react";
import { IconButton as Me, Button as ce } from "./button.js";
import { A as je } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as ee, C as le, D as Be, A as $e } from "./chunks/icons-Cavk9mJX.js";
import { f as L } from "./chunks/money-BgTXC9J_.js";
import { u as ze } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Fe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { TextMorph as Q } from "./text-morph.js";
import { isComposing as Ce, inputHints as Oe } from "@ui-sdk/core";
import { T as de, S as K } from "./chunks/spring-D7E6BJgv.js";
function Pe(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e }).formatToParts(0).find((r) => r.type === "currency")?.value ?? e;
}
function Ee(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e, currencyDisplay: "name" }).formatToParts(2).find((c) => c.type === "currency")?.value ?? e;
}
const Se = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function Ue(e) {
  return Se.format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`));
}
function X(e, r) {
  const c = /* @__PURE__ */ new Date(`${e.start}T00:00:00Z`);
  return c.setUTCDate(c.getUTCDate() + r - 1), Se.format(c);
}
const ne = (e, r) => String(+e.toFixed(r));
function Le(e) {
  return e >= 1e6 ? `${ne(e / 1e6, 2)}M` : e >= 1e3 ? `${ne(e / 1e3, 1)}K` : String(Math.round(e));
}
const oe = (e) => Math.round(e).toLocaleString("en-US");
function Y(e, r) {
  switch (r) {
    case "requests":
    case "invocations":
      return Le(e);
    case "gigabytes":
      return e >= 1e3 ? `${ne(e / 1e3, 2)} TB` : `${ne(e, 1)} GB`;
    case "minutes":
      return `${oe(e)} min`;
    case "seats":
      return `${oe(e)} ${Math.round(e) === 1 ? "seat" : "seats"}`;
  }
}
function re(e) {
  const r = e.split(" ")[0];
  return r === r.toUpperCase() ? e : e[0].toLowerCase() + e.slice(1);
}
function Ve(e, r) {
  switch (e.unit) {
    case "requests":
    case "invocations":
      return `${Le(r)} ${re(e.name)}`;
    case "gigabytes":
      return `${Y(r, "gigabytes")} ${re(e.name)}`;
    case "minutes":
      return `${oe(r)} ${re(e.name)}`;
    case "seats":
      return Y(r, "seats");
  }
}
const Ge = new Intl.ListFormat("en", { type: "conjunction" });
function qe(e, r) {
  const c = [];
  e.reduce((p, T, y) => c[y] = Math.round((p + T) * 100) / 100, 0);
  const d = e.length, l = c[d - 1] ?? 0, h = e.slice(-7), f = h.length ? h.reduce((p, T) => p + T, 0) / h.length : 0, g = (p) => p <= d ? c[p - 1] ?? 0 : l + f * (p - d);
  return { cumulative: c, spent: l, perDay: f, projected: g(r.days), at: g };
}
function Te(e, r, c) {
  for (let d = 1; d <= r.days; d++) if (e.at(d) >= c) return d;
  return null;
}
function Ke(e) {
  const r = Math.max(1, ...e) * 1.1, c = 10 ** Math.floor(Math.log10(r)) / 2;
  return Math.ceil(r / c) * c;
}
function Ye(e, r) {
  const c = r >= 360 ? 7 : 14, d = [];
  for (let l = 1; l <= e - c / 2; l += c) d.push(l);
  return d.push(e), d;
}
function We(e, r, c, d) {
  const l = c.filter((h) => h.amount > e.spent).sort((h, f) => h.amount - f.amount).map((h) => ({ a: h, day: Te(e, r, h.amount) })).find((h) => h.day !== null);
  return l ? { tone: "warning", text: `On pace to reach your ${L(l.a.amount, d, 0)} alert around ${X(r, l.day)}` } : { tone: "ok", text: "On pace to stay under every alert" };
}
function Xe(e, r, c, d) {
  if (c <= e.spent) {
    const l = Te(e, r, c);
    return { sent: !0, label: l ? X(r, l) : "" };
  }
  return { sent: !1, label: `${Math.round(c / d * 100)}%` };
}
function Ze(e, r, c) {
  const d = Math.max(r, ...e.map((l) => l.amount));
  return Math.min(c, (Math.floor(d / 250) + 1) * 250);
}
function Je(e, r, c) {
  const d = e.unit !== "seats", l = d ? e.used * c.days / c.today : e.used, h = e.used >= r * 0.9 ? "critical" : l > r ? "warning" : "ok", f = Y(e.used, e.unit), g = Y(r, e.unit);
  let p;
  if (d) {
    const y = l > r ? `, ${Math.round((l / r - 1) * 100)}% over` : "";
    p = `Projected ${Y(l, e.unit)}${y}`;
  } else {
    const y = `${Y(Math.max(0, r - e.used), e.unit)} left`;
    p = h === "critical" ? `Near limit. ${y}` : y;
  }
  return { meter: e, limit: r, projected: l, tone: h, usedLabel: f, limitLabel: g, note: p, valueText: `${f} of ${g}${h === "critical" ? ", near the limit" : h === "warning" ? ", projected over" : ""}` };
}
function Qe(e, r) {
  const c = e.filter((d) => d.projected > d.limit && (r.limits[d.meter.id] ?? 0) > d.limit);
  return c.length ? `${r.name} gives you room on ${Ge.format(c.map((d) => d.meter.name.toLowerCase()))}.` : `${r.name} raises every limit.`;
}
function et(e, r, c) {
  return [...e.filter((l) => (c.limits[l.id] ?? 0) > (r[l.id] ?? l.limit)).slice(0, 3).map((l) => Ve(l, c.limits[l.id])), ...c.perks.slice(0, 1)];
}
const se = (e) => Math.round(e * 100) / 100;
function tt(e, r, c) {
  const d = c.days - c.today + 1, l = se(r.price * d / c.days), h = se(e.price * d / c.days);
  return { daysLeft: d, charge: l, credit: h, due: se(l - h) };
}
const Ae = ({ size: e = 14, ...r }) => /* @__PURE__ */ i(ee, { size: e, ...r, children: [
  /* @__PURE__ */ t("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
  /* @__PURE__ */ t("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
] }), Ie = ({ size: e = 14, ...r }) => /* @__PURE__ */ i(ee, { size: e, ...r, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), nt = ({ size: e = 14, ...r }) => /* @__PURE__ */ i(ee, { size: e, ...r, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), rt = ({ size: e = 13, ...r }) => /* @__PURE__ */ i(ee, { size: e, ...r, children: [
  /* @__PURE__ */ t("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
  /* @__PURE__ */ t("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
  /* @__PURE__ */ t("path", { d: "M6 14h2" })
] }), st = ({ size: e = 13, ...r }) => /* @__PURE__ */ i(ee, { size: e, ...r, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), Re = ({ size: e = 14, ...r }) => /* @__PURE__ */ i("svg", { width: e, height: e, viewBox: "0 0 122.8 122.8", "aria-hidden": "true", ...r, children: [
  /* @__PURE__ */ t("path", { fill: "#e01e5a", d: "M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z" }),
  /* @__PURE__ */ t("path", { fill: "#36c5f0", d: "M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#2eb67d", d: "M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#ecb22e", d: "M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z" })
] }), W = 15, G = "cubic-bezier(0.22, 1, 0.36, 1)", at = "_root_1r7u1_2", ct = "_srOnly_1r7u1_34", ot = "_planName_1r7u1_63", it = "_pace_1r7u1_63", lt = "_meterList_1r7u1_63", dt = "_meter_1r7u1_63", ut = "_meterHead_1r7u1_63", ht = "_meterValue_1r7u1_63", mt = "_header_1r7u1_69", ft = "_grid_1r7u1_92", pt = "_panel_1r7u1_99", _t = "_panelHead_1r7u1_108", gt = "_sheet_1r7u1_109", yt = "_muted_1r7u1_124", bt = "_stat_1r7u1_132", Nt = "_planNow_1r7u1_133", wt = "_spendHead_1r7u1_141", xt = "_big_1r7u1_151", vt = "_substats_1r7u1_161", kt = "_chart_1r7u1_183", Mt = "_gridLine_1r7u1_200", $t = "_axis_1r7u1_204", Ct = "_budget_1r7u1_208", St = "_alertRule_1r7u1_220", Lt = "_area_1r7u1_232", Tt = "_line_1r7u1_236", At = "_projection_1r7u1_244", It = "_today_1r7u1_252", Rt = "_cursor_1r7u1_258", Dt = "_tip_1r7u1_268", Ht = "_paceText_1r7u1_317", jt = "_plan_1r7u1_63", Bt = "_planPrice_1r7u1_357", zt = "_offer_1r7u1_370", Ft = "_offerLead_1r7u1_379", Ot = "_perks_1r7u1_383", Pt = "_offerButton_1r7u1_400", Et = "_meterName_1r7u1_435", Ut = "_track_1r7u1_459", Vt = "_ahead_1r7u1_467", Gt = "_used_1r7u1_468", qt = "_meterFoot_1r7u1_482", Kt = "_meterNote_1r7u1_491", Yt = "_legend_1r7u1_507", Wt = "_slackMark_1r7u1_514", Xt = "_alertList_1r7u1_518", Zt = "_alert_1r7u1_220", Jt = "_alertInner_1r7u1_529", Qt = "_amount_1r7u1_545", en = "_alertMeta_1r7u1_589", tn = "_channels_1r7u1_602", nn = "_channel_1r7u1_602", rn = "_remove_1r7u1_608", sn = "_slack_1r7u1_514", an = "_add_1r7u1_649", cn = "_alertFoot_1r7u1_691", on = "_invoices_1r7u1_699", ln = "_table_1r7u1_703", dn = "_emptyRow_1r7u1_726", un = "_num_1r7u1_730", hn = "_action_1r7u1_735", mn = "_invoiceName_1r7u1_745", fn = "_invoiceNumber_1r7u1_751", pn = "_status_1r7u1_759", _n = "_statusInline_1r7u1_785", gn = "_download_1r7u1_789", yn = "_scrim_1r7u1_794", bn = "_sheetContent_1r7u1_814", Nn = "_sheetHead_1r7u1_819", wn = "_limits_1r7u1_831", xn = "_charges_1r7u1_863", vn = "_due_1r7u1_881", kn = "_sheetNote_1r7u1_888", Mn = "_declined_1r7u1_889", $n = "_sheetActions_1r7u1_899", Cn = "_sheetDone_1r7u1_906", Sn = "_doneCheck_1r7u1_919", Ln = "_issued_1r7u1_949", Tn = "_statusCol_1r7u1_981", a = {
  root: at,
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
  substats: vt,
  chart: kt,
  gridLine: Mt,
  axis: $t,
  budget: Ct,
  alertRule: St,
  area: Lt,
  line: Tt,
  projection: At,
  today: It,
  cursor: Rt,
  tip: Dt,
  paceText: Ht,
  plan: jt,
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
  remove: rn,
  slack: sn,
  add: an,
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
  due: vn,
  sheetNote: kn,
  declined: Mn,
  sheetActions: $n,
  sheetDone: Cn,
  doneCheck: Sn,
  issued: Ln,
  statusCol: Tn
}, pe = 5, _e = (e) => [...e].sort((r, c) => r.amount - c.amount);
function An(e) {
  const r = e.replace(/[\s,]/g, "");
  if (!/^\d+(\.\d+)?$/.test(r)) return null;
  const c = Number(r);
  return c > 0 ? c : null;
}
let In = 0;
const ge = "add";
function Rn({ alerts: e, onChange: r, model: c, period: d, budget: l, currency: h, reduced: f, announce: g }) {
  const [p, T] = O({}), [y, x] = O([]), k = N(/* @__PURE__ */ new Map()), _ = N(/* @__PURE__ */ new Map()), H = N(null), w = N(null), v = N(/* @__PURE__ */ new Set()), $ = N(null), I = Pe(h), R = Ee(h), [A, z] = O(e);
  if (A !== e) {
    const m = A.flatMap((s, n) => e.some((o) => o.id === s.id) ? [] : [{ alert: s, index: n }]);
    m.length && x((s) => [...s, ...m]), z(e);
  }
  const M = (m, s) => r(e.map((n) => n.id === m ? { ...n, ...s } : n)), j = (m) => {
    T(({ [m]: n, ...o }) => o);
    const s = _e(e);
    s.some((n, o) => n.id !== e[o].id) && (w.current = new Map([...k.current].map(([n, o]) => [n, o.getBoundingClientRect().top])), r(s));
  }, P = (m) => {
    r(e.filter((s) => s.id !== m.id)), g(`Removed the ${L(m.amount, h, 2)} alert`), $.current = ge;
  }, Z = () => {
    if (e.length >= pe) return;
    const m = `alert-${Date.now().toString(36)}-${In++}`;
    v.current.add(m), $.current = m, r(_e([...e, { id: m, amount: Ze(e, c.spent, l), email: !0, slack: !1 }])), g("Alert added");
  };
  B(() => {
    const m = w.current;
    if (w.current = null, m && !f)
      for (const [s, n] of k.current) {
        const o = m.get(s);
        if (o === void 0) continue;
        const u = o - n.getBoundingClientRect().top;
        Math.abs(u) > 0.5 && n.animate([{ transform: `translateY(${u}px)` }, { transform: "none" }], { duration: 420, easing: G });
      }
    for (const s of v.current) {
      const n = k.current.get(s);
      if (!n) continue;
      v.current.delete(s);
      const o = n.offsetHeight, u = f ? [{ opacity: 0 }, { opacity: 1 }] : [{ height: "0px", opacity: 0 }, { height: `${o}px`, opacity: 1 }];
      n.animate(u, { duration: f ? 160 : 320, easing: G });
    }
    $.current && (($.current === ge ? H.current : _.current.get($.current))?.focus(), $.current = null);
  });
  const E = (m, s) => {
    if (!m || m.dataset.leaving) return;
    m.dataset.leaving = "true";
    const n = () => x((o) => o.filter((u) => u.alert.id !== s));
    if (f) {
      m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }).onfinish = n;
      return;
    }
    m.animate([{ height: `${m.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 280, easing: G, fill: "forwards" }).onfinish = n;
  }, D = e.map((m) => ({ alert: m, gone: !1 }));
  for (const m of y) D.splice(Math.min(m.index, D.length), 0, { alert: m.alert, gone: !0 });
  return /* @__PURE__ */ i(te, { children: [
    /* @__PURE__ */ t("ul", { className: a.alertList, children: D.map(({ alert: m, gone: s }) => {
      const n = L(m.amount, h, 2), o = Xe(c, d, m.amount, l);
      return /* @__PURE__ */ t(
        "li",
        {
          className: a.alert,
          "aria-hidden": s || void 0,
          ref: (u) => {
            if (s)
              return k.current.delete(m.id), E(u, m.id);
            u ? k.current.set(m.id, u) : k.current.delete(m.id);
          },
          children: /* @__PURE__ */ i("div", { className: a.alertInner, children: [
            /* @__PURE__ */ i("label", { className: a.amount, children: [
              /* @__PURE__ */ i("span", { className: a.srOnly, children: [
                "Alert amount in ",
                R
              ] }),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: I }),
              /* @__PURE__ */ t(
                "input",
                {
                  ref: (u) => {
                    u && !s ? _.current.set(m.id, u) : _.current.delete(m.id);
                  },
                  ...Oe("numeric", { enter: "done" }),
                  value: p[m.id] ?? String(m.amount),
                  disabled: s,
                  onChange: (u) => {
                    const b = u.target.value;
                    T((U) => ({ ...U, [m.id]: b }));
                    const S = An(b);
                    S !== null && S !== m.amount && M(m.id, { amount: S });
                  },
                  onKeyDown: (u) => {
                    Ce(u) || u.key === "Enter" && u.currentTarget.blur();
                  },
                  onBlur: () => !s && j(m.id)
                }
              )
            ] }),
            o.sent ? /* @__PURE__ */ i("span", { className: a.alertMeta, title: `Sent ${o.label}`, children: [
              /* @__PURE__ */ t(le, { size: 12 }),
              /* @__PURE__ */ t("span", { className: a.srOnly, children: "Sent " }),
              o.label
            ] }) : /* @__PURE__ */ i("span", { className: a.alertMeta, title: `${o.label} of budget`, children: [
              o.label,
              /* @__PURE__ */ t("span", { className: a.srOnly, children: " of budget" })
            ] }),
            /* @__PURE__ */ i("span", { className: a.channels, children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: a.channel,
                  "aria-pressed": m.email,
                  "aria-label": `Email at ${n}`,
                  disabled: s,
                  onClick: () => M(m.id, { email: !m.email }),
                  children: /* @__PURE__ */ t(Ae, {})
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: a.channel,
                  "data-brand": "",
                  "aria-pressed": m.slack,
                  "aria-label": `Slack at ${n}`,
                  disabled: s,
                  onClick: () => M(m.id, { slack: !m.slack }),
                  children: /* @__PURE__ */ t(Re, { className: a.slack })
                }
              ),
              /* @__PURE__ */ t("button", { type: "button", className: a.remove, "aria-label": `Remove the ${n} alert`, disabled: s, onClick: () => P(m), children: /* @__PURE__ */ t(Ie, {}) })
            ] })
          ] })
        },
        m.id
      );
    }) }),
    /* @__PURE__ */ t("div", { className: a.alertFoot, children: /* @__PURE__ */ i("button", { ref: H, type: "button", className: a.add, disabled: e.length >= pe, onClick: Z, children: [
      /* @__PURE__ */ t(nt, {}),
      "Add alert"
    ] }) })
  ] });
}
const ye = { paid: "Paid", open: "Open", refunded: "Refunded", failed: "Failed" }, Dn = 1800;
function Hn({ invoices: e, payment: r, currency: c, onDownload: d }) {
  const l = ie();
  return /* @__PURE__ */ i("section", { className: `${a.panel} ${a.invoices}`, "aria-labelledby": l, children: [
    /* @__PURE__ */ i("div", { className: a.panelHead, children: [
      /* @__PURE__ */ t("h3", { id: l, children: "Invoices" }),
      /* @__PURE__ */ i("span", { className: a.muted, children: [
        /* @__PURE__ */ t(rt, {}),
        r.brand,
        " ending ",
        r.last4
      ] })
    ] }),
    /* @__PURE__ */ i("table", { className: a.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ i("tr", { children: [
        /* @__PURE__ */ t("th", { scope: "col", children: "Invoice" }),
        /* @__PURE__ */ t("th", { scope: "col", className: a.issued, children: "Issued" }),
        /* @__PURE__ */ t("th", { scope: "col", className: a.num, children: "Amount" }),
        /* @__PURE__ */ t("th", { scope: "col", className: a.statusCol, children: "Status" }),
        /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t("span", { className: a.srOnly, children: "Download" }) })
      ] }) }),
      /* @__PURE__ */ i("tbody", { children: [
        e.length === 0 && /* @__PURE__ */ t("tr", { children: /* @__PURE__ */ t("td", { colSpan: 5, className: a.emptyRow, children: "No invoices yet" }) }),
        e.map((h) => /* @__PURE__ */ i("tr", { children: [
          /* @__PURE__ */ i("td", { children: [
            /* @__PURE__ */ t("span", { className: a.invoiceName, children: h.period }),
            /* @__PURE__ */ t("span", { className: a.invoiceNumber, children: h.number })
          ] }),
          /* @__PURE__ */ t("td", { className: a.issued, children: Ue(h.issued) }),
          /* @__PURE__ */ i("td", { className: a.num, children: [
            L(h.amount, c, 2),
            /* @__PURE__ */ t("span", { className: `${a.status} ${a.statusInline}`, "data-status": h.status, "aria-hidden": "true", children: ye[h.status] })
          ] }),
          /* @__PURE__ */ t("td", { className: a.statusCol, children: /* @__PURE__ */ t("span", { className: a.status, "data-status": h.status, children: ye[h.status] }) }),
          /* @__PURE__ */ t("td", { className: a.action, children: d && /* @__PURE__ */ t(jn, { invoice: h, onDownload: d }) })
        ] }, h.id))
      ] })
    ] })
  ] });
}
function jn({ invoice: e, onDownload: r }) {
  const [c, d] = O("idle"), l = N(!0);
  ae(() => (l.current = !0, () => {
    l.current = !1;
  }), []), ae(() => {
    if (c !== "done") return;
    const f = setTimeout(() => d("idle"), Dn);
    return () => clearTimeout(f);
  }, [c]);
  const h = async () => {
    if (c === "idle") {
      d("loading");
      try {
        await r(e), l.current && d("done");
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
      className: a.download,
      "data-state": c,
      loading: c === "loading",
      "aria-label": c === "done" ? `${e.number} downloaded` : `Download ${e.number} as PDF`,
      onClick: h,
      children: c === "done" ? /* @__PURE__ */ t(le, { size: 15 }) : /* @__PURE__ */ t(Be, { size: 15 })
    }
  );
}
const Bn = 0.06, be = (e) => e >= 1 ? "none" : `scaleX(${+e.toFixed(4)})`;
function zn({ views: e, reduced: r }) {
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
      const T = Math.min(1, g.meter.used / g.limit), y = Math.min(1, g.projected / g.limit);
      let x = d.current.get(g.meter.id);
      x || (x = { used: new K(r ? T : 0, { omega: W, eps: 5e-4 }), ahead: new K(r ? y : 0, { omega: W, eps: 5e-4 }), wait: r ? 0 : p * Bn }, d.current.set(g.meter.id, x)), x.used.target = T, x.ahead.target = y, r ? (x.used.snap(), x.ahead.snap()) : (!x.used.resting || !x.ahead.resting) && (f = !0);
    }), h(), f && l.current.kick();
  }), B(() => () => l.current?.stop(), []), /* @__PURE__ */ t("ul", { className: a.meterList, children: e.map((f) => /* @__PURE__ */ i("li", { className: a.meter, "data-tone": f.tone, children: [
    /* @__PURE__ */ i("div", { className: a.meterHead, children: [
      /* @__PURE__ */ i("span", { className: a.meterName, children: [
        f.tone !== "ok" && /* @__PURE__ */ t($e, { size: 14 }),
        f.meter.name
      ] }),
      /* @__PURE__ */ i("span", { className: a.meterValue, children: [
        /* @__PURE__ */ t("strong", { children: f.usedLabel }),
        " of",
        " ",
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: f.limitLabel }) })
      ] })
    ] }),
    /* @__PURE__ */ i(
      "div",
      {
        className: a.track,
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
              className: a.ahead,
              ref: (g) => {
                const p = c.current.get(f.meter.id) ?? { used: null, ahead: null };
                p.ahead = g, c.current.set(f.meter.id, p);
              }
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: a.used,
              ref: (g) => {
                const p = c.current.get(f.meter.id) ?? { used: null, ahead: null };
                p.used = g, c.current.set(f.meter.id, p);
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ i("div", { className: a.meterFoot, children: [
      /* @__PURE__ */ t("span", { className: a.meterNote, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: f.note }) }) }),
      /* @__PURE__ */ t("span", { children: f.meter.overage })
    ] })
  ] }, f.meter.id)) });
}
const Fn = 188, Ne = 12, V = 166, On = 56, we = 64, xe = (e, r) => `${e.toFixed(1)},${r.toFixed(1)}`;
function Pn({ period: e, daily: r, model: c, budget: d, alerts: l, currency: h, reduced: f }) {
  const g = N(null), [p, T] = O(0), [y, x] = O(null), k = N({
    budgetLine: null,
    budgetText: null,
    area: null,
    line: null,
    projection: null,
    today: null,
    rules: /* @__PURE__ */ new Map()
  }), _ = Math.max(0, p - On), H = V - Ne, { days: w, today: v } = e, $ = (s) => (s - 1) / Math.max(1, w - 1) * _, I = Ke([d, c.projected, ...l.map((s) => s.amount)]), R = N(null);
  if (!R.current) {
    const s = {
      top: new K(I, { omega: W, eps: 0.01 }),
      rules: /* @__PURE__ */ new Map(),
      ticker: new de((n) => {
        s.top.step(n);
        let o = !s.top.resting;
        for (const u of s.rules.values())
          u.step(n), o ||= !u.resting;
        return A.current(), o;
      })
    };
    R.current = s;
  }
  const A = N(() => {
  });
  A.current = () => {
    const s = R.current, n = k.current;
    if (!_) return;
    const o = (C) => V - C / s.top.x * H, u = o(d);
    n.budgetLine?.setAttribute("y1", String(u)), n.budgetLine?.setAttribute("y2", String(u)), n.budgetText?.setAttribute("y", String(u + 4));
    const S = `M${r.map((C, F) => xe($(F + 1), o(c.cumulative[F]))).join("L")}`;
    n.line?.setAttribute("d", S), n.area?.setAttribute("d", `${S}L${$(v).toFixed(1)},${V}L0,${V}Z`);
    const U = [];
    for (let C = v; C <= w; C++) U.push(xe($(C), o(c.at(C))));
    n.projection?.setAttribute("d", v < w ? `M${U.join("L")}` : ""), n.today?.setAttribute("cx", String($(v))), n.today?.setAttribute("cy", String(o(c.spent)));
    for (const [C, F] of n.rules) {
      const J = s.rules.get(C);
      J && (F.style.transform = `translateY(${+o(J.x).toFixed(3)}px)`);
    }
  }, B(() => {
    const s = R.current, n = new Set(l.map((o) => o.id));
    for (const o of s.rules.keys()) n.has(o) || s.rules.delete(o);
    for (const o of l) {
      const u = s.rules.get(o.id);
      u ? u.target = o.amount : s.rules.set(o.id, new K(o.amount, { omega: W, eps: 0.05 }));
    }
    if (s.top.target = I, f || !_) {
      s.top.snap();
      for (const o of s.rules.values()) o.snap();
    }
    A.current(), !f && _ && s.ticker.kick();
  }), B(() => () => R.current?.ticker.stop(), []), B(() => {
    const s = g.current;
    if (!s) return;
    const n = new ResizeObserver(() => T(Math.floor(s.getBoundingClientRect().width)));
    return n.observe(s), () => n.disconnect();
  }, []);
  const z = N(!1);
  B(() => {
    if (!p || z.current) return;
    z.current = !0;
    const s = k.current, n = (o, u, b) => o?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: b, delay: u, easing: G, fill: "backwards" });
    if (f) {
      for (const o of [s.line, s.area, s.projection, s.today]) n(o, 0, 160);
      return;
    }
    s.line?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "backwards" }), n(s.area, 150, 700), n(s.projection, 750, 360), n(s.today, 750, 360), s.rules.forEach((o, u) => {
      const b = l.findIndex((S) => S.id === u);
      n(o, 820 + b * 60, 360);
    });
  }, [p]);
  const M = (s) => {
    const n = g.current.getBoundingClientRect(), o = _ ? (s - n.left) / _ : 0;
    return Math.min(w, Math.max(1, Math.round(o * (w - 1)) + 1));
  }, j = (s) => x(M(s.clientX)), P = (s) => {
    Ce(s) || (s.key === "ArrowLeft" || s.key === "ArrowRight" ? (s.preventDefault(), x(Math.min(w, Math.max(1, (y ?? v) + (s.key === "ArrowRight" ? 1 : -1))))) : s.key === "Escape" && y !== null && x(null));
  }, Z = (s) => V - s / I * H, E = Ye(w, _), D = `Spend so far ${L(c.spent, h, 2)}, projected ${L(c.projected, h, 2)} by ${X(e, w)}, budget ${L(d, h, 2)}.`, m = y === null ? 0 : $(y);
  return /* @__PURE__ */ i(
    "div",
    {
      ref: g,
      className: a.chart,
      tabIndex: 0,
      role: "img",
      "aria-label": D,
      onPointerMove: j,
      onPointerLeave: () => x(null),
      onKeyDown: P,
      onBlur: () => x(null),
      children: [
        p > 0 && /* @__PURE__ */ i("svg", { width: p, height: Fn, "aria-hidden": "true", children: [
          [1, 2, 3].map((s) => /* @__PURE__ */ t("line", { className: a.gridLine, x1: 0, x2: _, y1: V - H / 4 * s, y2: V - H / 4 * s }, s)),
          /* @__PURE__ */ t("line", { className: a.axis, x1: 0, x2: _, y1: V, y2: V }),
          /* @__PURE__ */ i("g", { className: a.budget, children: [
            /* @__PURE__ */ t("line", { ref: (s) => {
              k.current.budgetLine = s;
            }, x1: 0, x2: _ }),
            /* @__PURE__ */ t("text", { ref: (s) => {
              k.current.budgetText = s;
            }, x: _ + 8, children: L(d, h, 0) })
          ] }),
          l.map((s) => /* @__PURE__ */ i(
            "g",
            {
              className: a.alertRule,
              ref: (n) => {
                n ? k.current.rules.set(s.id, n) : k.current.rules.delete(s.id);
              },
              children: [
                /* @__PURE__ */ t("line", { x1: 0, x2: _, y1: 0, y2: 0 }),
                /* @__PURE__ */ t("circle", { cx: _, cy: 0, r: 2.5 }),
                /* @__PURE__ */ t("text", { x: _ + 8, y: 4, children: L(s.amount, h, 0) })
              ]
            },
            s.id
          )),
          /* @__PURE__ */ t("path", { ref: (s) => {
            k.current.area = s;
          }, className: a.area }),
          /* @__PURE__ */ t("path", { ref: (s) => {
            k.current.line = s;
          }, className: a.line, pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 0 }),
          /* @__PURE__ */ t("path", { ref: (s) => {
            k.current.projection = s;
          }, className: a.projection }),
          /* @__PURE__ */ t("circle", { ref: (s) => {
            k.current.today = s;
          }, className: a.today, r: 3.5 }),
          y !== null && /* @__PURE__ */ i("g", { className: a.cursor, children: [
            /* @__PURE__ */ t("line", { x1: m, x2: m, y1: Ne, y2: V }),
            /* @__PURE__ */ t("circle", { cx: m, cy: Z(c.at(y)), r: 3.5 })
          ] }),
          E.map((s, n) => /* @__PURE__ */ t("text", { className: a.tick, x: $(s), y: 182, textAnchor: n === 0 ? "start" : n === E.length - 1 ? "end" : "middle", children: X(e, s) }, s))
        ] }),
        y !== null && p > 0 && /* @__PURE__ */ i("div", { className: a.tip, style: { left: `${+Math.min(_ - we, Math.max(we, m)).toFixed(3)}px` }, children: [
          /* @__PURE__ */ i("span", { children: [
            X(e, y),
            y > v && ", projected"
          ] }),
          /* @__PURE__ */ t("strong", { children: L(c.at(y), h, 2) }),
          y <= v && /* @__PURE__ */ i("small", { children: [
            L(r[y - 1], h, 2),
            " that day"
          ] })
        ] })
      ]
    }
  );
}
const En = 440, Un = 12, Vn = 1100;
function Gn(e) {
  let r = 0;
  for (const c of document.elementsFromPoint(e, 1))
    for (let d = c; d && d !== document.body; d = d.parentElement) {
      const l = getComputedStyle(d).position;
      if (l === "fixed" || l === "sticky") {
        const h = d.getBoundingClientRect();
        h.top <= 1 && (r = Math.max(r, h.bottom));
        break;
      }
    }
  return r;
}
const ve = (e, r) => {
  const c = e.getBoundingClientRect();
  return { x: c.left - r.left, y: c.top - r.top, w: c.width, h: c.height };
};
function qn(e) {
  const { root: r, card: c, plan: d, upgrade: l, meters: h, period: f, payment: g, currency: p, reduced: T, onUpgrade: y, announce: x } = e, k = ie(), [_, H] = O("review"), w = N(null), v = N(null), $ = N(null), I = N(null), R = N(!1), A = N(e);
  A.current = e;
  const z = tt(d, l, f), M = _ === "paying", j = N(null);
  if (!j.current) {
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
    j.current = n;
  }
  const P = () => {
    const n = j.current, o = w.current;
    o && (o.style.width = `${n.w.x}px`, o.style.height = `${n.h.x}px`, o.style.transform = `translateX(${n.x.x}px) translateY(${n.y.x}px)`);
  }, Z = () => {
    const n = r.current.getBoundingClientRect(), o = c.current.getBoundingClientRect(), u = Math.min(En, n.width - Un * 2);
    v.current.style.width = `${u}px`;
    const b = v.current.offsetHeight, S = Gn(n.left + n.width / 2) + 24 - n.top;
    return { x: (n.width - u) / 2, y: Math.max(o.top - n.top - 24, S), w: u, h: b };
  }, E = (n, o) => {
    const u = j.current;
    if (u.x.target = n.x, u.y.target = n.y, u.w.target = n.w, u.h.target = n.h, u.onRest = o ?? null, A.current.reduced) {
      for (const b of ["x", "y", "w", "h"]) u[b].snap();
      P(), u.onRest = null, o?.();
      return;
    }
    u.ticker.kick();
  };
  B(() => {
    const n = j.current, o = ve(c.current, r.current.getBoundingClientRect()), u = Z();
    if (T) {
      for (const [b, S] of Object.entries(u)) n[b].snap(S);
      P(), w.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: G });
    } else {
      for (const [b, S] of Object.entries(o)) n[b].snap(S);
      P(), E(u), v.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 70, easing: G, fill: "backwards" });
    }
    return $.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T ? 160 : 220, easing: "ease-out" }), I.current?.focus({ preventScroll: !0 }), () => n.ticker.stop();
  }, []);
  const D = (n) => {
    if (R.current) return;
    R.current = !0;
    const o = r.current.getBoundingClientRect(), u = ve(c.current, o), { reduced: b } = A.current, S = b ? 140 : 200;
    if ($.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: S, easing: "ease-out", fill: "forwards" }), b) {
      const F = w.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: S, easing: G, fill: "forwards" });
      F && (F.onfinish = () => A.current.onClosed(n));
      return;
    }
    v.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: G, fill: "forwards" });
    let U = !1;
    const C = () => {
      if (U) return;
      U = !0;
      const F = w.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "linear", fill: "forwards" });
      F && (F.onfinish = () => A.current.onClosed(n));
    };
    window.setTimeout(C, 300), E(u, C);
  };
  B(() => {
    if (R.current || !v.current) return;
    const n = j.current, o = v.current.offsetHeight;
    Math.abs(o - n.h.target) < 0.5 || E({ x: n.x.target, y: n.y.target, w: n.w.target, h: o });
  }, [_]), ae(() => {
    if (_ !== "done") return;
    I.current?.focus({ preventScroll: !0 });
    const n = window.setTimeout(() => D(!0), Vn);
    return () => window.clearTimeout(n);
  }, [_]);
  const m = async () => {
    if (!M) {
      H("paying"), x(`Upgrading to ${l.name}`);
      try {
        await y(l), H("done"), x(`You are on ${l.name}. New limits apply right away.`);
      } catch {
        H("declined"), x("The payment was declined. Nothing was charged.");
      }
    }
  }, s = (n) => {
    if (n.key === "Escape") {
      n.stopPropagation(), !M && _ !== "done" && D(!1);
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
    /* @__PURE__ */ t("div", { ref: $, className: a.scrim, onClick: () => !M && _ !== "done" && D(!1), "aria-hidden": "true" }),
    /* @__PURE__ */ t("div", { ref: w, className: a.sheet, role: "dialog", "aria-modal": "true", "aria-labelledby": k, onKeyDown: s, children: /* @__PURE__ */ t("div", { ref: v, className: a.sheetContent, children: _ === "done" ? /* @__PURE__ */ i("div", { className: a.sheetDone, children: [
      /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "28", height: "28", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, className: a.doneCheck }) }),
      /* @__PURE__ */ i("h3", { id: k, ref: I, tabIndex: -1, children: [
        "You are on ",
        l.name
      ] }),
      /* @__PURE__ */ t("p", { children: "New limits apply right away." })
    ] }, "done") : /* @__PURE__ */ i("div", { children: [
      /* @__PURE__ */ i("div", { className: a.sheetHead, children: [
        /* @__PURE__ */ i("h3", { id: k, ref: I, tabIndex: -1, children: [
          "Upgrade to ",
          l.name
        ] }),
        /* @__PURE__ */ t(Me, { variant: "ghost", size: "sm", "aria-label": "Close", disabled: M, onClick: () => D(!1), children: /* @__PURE__ */ t(Ie, { size: 16 }) })
      ] }),
      /* @__PURE__ */ i("table", { className: a.limits, children: [
        /* @__PURE__ */ t("caption", { className: a.srOnly, children: "Limits before and after the upgrade" }),
        /* @__PURE__ */ t("tbody", { children: h.map((n) => /* @__PURE__ */ i("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "row", children: n.name }),
          /* @__PURE__ */ t("td", { children: Y(d.limits[n.id] ?? n.limit, n.unit) }),
          /* @__PURE__ */ t("td", { "aria-hidden": "true", children: /* @__PURE__ */ t(st, {}) }),
          /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t("strong", { children: Y(l.limits[n.id] ?? n.limit, n.unit) }) })
        ] }, n.id)) })
      ] }),
      /* @__PURE__ */ i("dl", { className: a.charges, children: [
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
        /* @__PURE__ */ i("div", { className: a.due, children: [
          /* @__PURE__ */ t("dt", { children: "Due today" }),
          /* @__PURE__ */ t("dd", { children: L(z.due, p, 2) })
        ] })
      ] }),
      /* @__PURE__ */ i("p", { className: a.sheetNote, children: [
        "Then ",
        L(l.price, p, 2),
        " a month. Charged to ",
        g.brand,
        " ending ",
        g.last4,
        "."
      ] }),
      _ === "declined" && /* @__PURE__ */ t("p", { className: a.declined, children: "The payment was declined. Nothing was charged." }),
      /* @__PURE__ */ i("div", { className: a.sheetActions, children: [
        /* @__PURE__ */ t(ce, { variant: "ghost", size: "sm", disabled: M, onClick: () => D(!1), children: "Cancel" }),
        /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", loading: M, onClick: m, children: M ? "Upgrading" : `Pay ${L(z.due, p, 2)}` })
      ] })
    ] }, "review") }) })
  ] });
}
const Kn = (e) => e.replace(/\d/g, "0");
function or({
  period: e,
  daily: r,
  budget: c,
  meters: d,
  plan: l,
  upgrade: h,
  alerts: f,
  defaultAlerts: g = [],
  onAlertsChange: p,
  invoices: T,
  payment: y,
  onUpgrade: x,
  onDownloadInvoice: k,
  currency: _ = "USD",
  className: H
}) {
  const w = Fe(), v = ie(), $ = N(null), I = N(null), R = N(null), [A, z] = ze(f, g, p), [M, j] = O(null), [P, Z] = O(null), [E, D] = O(""), [m, s] = O(!1);
  B(() => {
    const q = $.current;
    if (!q) return;
    const fe = new ResizeObserver(() => s(q.getBoundingClientRect().width < 520));
    return fe.observe(q), () => fe.disconnect();
  }, []);
  const n = M !== null, o = M?.plan ?? l, u = M?.upgrade ?? (h && h.id !== l.id ? h : null), b = He(() => qe(r, e), [r, e]), S = d.map((q) => Je(q, o.limits[q.id] ?? q.limit, e)), U = We(b, e, A, _), C = { spend: `${v}-spend`, plan: `${v}-plan`, meters: `${v}-meters`, alerts: `${v}-alerts` }, F = (q) => {
    q && M && Z(M.upgrade.id), j(null), J.current = !0;
  }, J = N(!1);
  B(() => {
    n || !J.current || (J.current = !1, I.current?.focus({ preventScroll: !0 }));
  }, [n]);
  const ue = N(!0), De = u?.id ?? null;
  B(() => {
    if (ue.current) {
      ue.current = !1;
      return;
    }
    R.current?.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: w ? 160 : 320, easing: G });
  }, [De]);
  const he = L(b.spent, _, 2), me = X(e, e.days + 1);
  return /* @__PURE__ */ i("div", { ref: $, className: [a.root, H].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i("header", { className: a.header, children: [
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
    /* @__PURE__ */ i("div", { className: a.grid, children: [
      /* @__PURE__ */ i("section", { className: a.panel, "aria-labelledby": C.spend, children: [
        /* @__PURE__ */ i("div", { className: a.spendHead, children: [
          /* @__PURE__ */ i("div", { className: a.stat, children: [
            /* @__PURE__ */ t("h3", { id: C.spend, children: "Spend so far" }),
            /* @__PURE__ */ t("span", { className: a.big, children: /* @__PURE__ */ t(je, { value: he, initial: Kn(he), reduced: w }) })
          ] }),
          /* @__PURE__ */ i("dl", { className: a.substats, children: [
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Projected" }),
              /* @__PURE__ */ t("dd", { children: L(b.projected, _, 2) })
            ] }),
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Budget" }),
              /* @__PURE__ */ t("dd", { children: L(c, _, 2) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(Pn, { period: e, daily: r, model: b, budget: c, alerts: A, currency: _, reduced: w }),
        /* @__PURE__ */ t(Yn, { tone: U.tone, text: U.text, compact: m, reduced: w })
      ] }),
      /* @__PURE__ */ i("section", { ref: I, className: `${a.panel} ${a.plan}`, tabIndex: -1, "aria-labelledby": C.plan, "data-flying": n || void 0, children: [
        /* @__PURE__ */ i("div", { className: a.planNow, children: [
          /* @__PURE__ */ t("h3", { id: C.plan, children: "Plan" }),
          /* @__PURE__ */ i("p", { className: a.planName, children: [
            /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: o.name }) }),
            /* @__PURE__ */ t("span", { className: a.planPrice, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: `${L(o.price, _, 0)} a month` }) }) })
          ] }),
          /* @__PURE__ */ i("p", { className: a.muted, children: [
            "Renews ",
            me,
            " · ",
            y.brand,
            " ending ",
            y.last4
          ] })
        ] }),
        /* @__PURE__ */ t("div", { ref: R, className: a.offer, children: u ? /* @__PURE__ */ i(te, { children: [
          /* @__PURE__ */ t("p", { className: a.offerLead, children: Qe(S, u) }),
          /* @__PURE__ */ t(ke, { items: et(d, o.limits, u) }),
          x && /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", className: a.offerButton, onClick: () => j({ plan: o, upgrade: u }), children: `Upgrade to ${u.name}` })
        ] }) : /* @__PURE__ */ i(te, { children: [
          P === o.id && /* @__PURE__ */ i("p", { className: a.offerLead, children: [
            "Every limit is raised for the rest of ",
            e.label,
            "."
          ] }),
          /* @__PURE__ */ t(ke, { items: o.perks })
        ] }) })
      ] }),
      /* @__PURE__ */ i("section", { className: a.panel, "aria-labelledby": C.meters, children: [
        /* @__PURE__ */ i("div", { className: a.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: C.meters, children: "Usage" }),
          /* @__PURE__ */ i("span", { className: a.muted, children: [
            "Resets ",
            me
          ] })
        ] }),
        /* @__PURE__ */ t(zn, { views: S, reduced: w })
      ] }),
      /* @__PURE__ */ i("section", { className: a.panel, "aria-labelledby": C.alerts, children: [
        /* @__PURE__ */ i("div", { className: a.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: C.alerts, children: "Spend alerts" }),
          /* @__PURE__ */ i("span", { className: a.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ t(Ae, { size: 12 }),
            "Email",
            /* @__PURE__ */ t(Re, { size: 11, className: a.slackMark }),
            "Slack"
          ] })
        ] }),
        /* @__PURE__ */ t(
          Rn,
          {
            alerts: A,
            onChange: z,
            model: b,
            period: e,
            budget: c,
            currency: _,
            reduced: w,
            announce: D
          }
        )
      ] }),
      /* @__PURE__ */ t(Hn, { invoices: T, payment: y, currency: _, onDownload: k })
    ] }),
    M && x && /* @__PURE__ */ t(
      qn,
      {
        root: $,
        card: I,
        plan: M.plan,
        upgrade: M.upgrade,
        meters: d,
        period: e,
        payment: y,
        currency: _,
        reduced: w,
        onUpgrade: x,
        announce: D,
        onClosed: F
      }
    ),
    /* @__PURE__ */ t("p", { className: a.srOnly, role: "status", "aria-live": "polite", children: E })
  ] });
}
function Yn({ tone: e, text: r, compact: c, reduced: d }) {
  const l = N(null), h = N(!0);
  return B(() => {
    if (h.current) {
      h.current = !1;
      return;
    }
    l.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: d ? 120 : 220, easing: G });
  }, [r, d]), /* @__PURE__ */ i("p", { className: a.pace, "data-tone": e, children: [
    e === "warning" && /* @__PURE__ */ t($e, { size: 14 }),
    c ? /* @__PURE__ */ t("span", { className: a.paceText, children: /* @__PURE__ */ t("span", { ref: l, children: r }) }) : /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(Q, { children: r }) })
  ] });
}
function ke({ items: e }) {
  return /* @__PURE__ */ t("ul", { className: a.perks, children: e.map((r) => /* @__PURE__ */ i("li", { children: [
    /* @__PURE__ */ t(le, { size: 14 }),
    r
  ] }, r)) });
}
export {
  or as UsageBilling
};
