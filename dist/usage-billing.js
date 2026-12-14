import "./usage-billing.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as i, Fragment as ee } from "react/jsx-runtime";
/* empty css                               */
import { useState as O, useRef as v, useLayoutEffect as B, useId as ie, useEffect as re, useMemo as ze } from "react";
import { IconButton as $e, Button as ce } from "./button.js";
import { A as je } from "./chunks/animated-counter-BHkXhAFd.js";
import { C as le, D as Be, A as Me } from "./chunks/icons-DCf6EntK.js";
import { f as S } from "./chunks/money-BgTXC9J_.js";
import { u as Fe } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Oe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { TextMorph as J } from "./text-morph.js";
import { isComposing as Ce, inputHints as Pe } from "@ui-sdk/core";
import { IconMail as Ee, IconX as Ue, IconPlus as Ve, IconCreditCard as Ge, IconArrowRight as qe } from "@tabler/icons-react";
import { T as de, S as K } from "./chunks/spring-D7E6BJgv.js";
function Ke(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e }).formatToParts(0).find((r) => r.type === "currency")?.value ?? e;
}
function Xe(e) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: e, currencyDisplay: "name" }).formatToParts(2).find((c) => c.type === "currency")?.value ?? e;
}
const Se = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function Ye(e) {
  return Se.format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`));
}
function W(e, r) {
  const c = /* @__PURE__ */ new Date(`${e.start}T00:00:00Z`);
  return c.setUTCDate(c.getUTCDate() + r - 1), Se.format(c);
}
const te = (e, r) => String(+e.toFixed(r));
function Le(e) {
  return e >= 1e6 ? `${te(e / 1e6, 2)}M` : e >= 1e3 ? `${te(e / 1e3, 1)}K` : String(Math.round(e));
}
const oe = (e) => Math.round(e).toLocaleString("en-US");
function X(e, r) {
  switch (r) {
    case "requests":
    case "invocations":
      return Le(e);
    case "gigabytes":
      return e >= 1e3 ? `${te(e / 1e3, 2)} TB` : `${te(e, 1)} GB`;
    case "minutes":
      return `${oe(e)} min`;
    case "seats":
      return `${oe(e)} ${Math.round(e) === 1 ? "seat" : "seats"}`;
  }
}
function se(e) {
  const r = e.split(" ")[0];
  return r === r.toUpperCase() ? e : e[0].toLowerCase() + e.slice(1);
}
function We(e, r) {
  switch (e.unit) {
    case "requests":
    case "invocations":
      return `${Le(r)} ${se(e.name)}`;
    case "gigabytes":
      return `${X(r, "gigabytes")} ${se(e.name)}`;
    case "minutes":
      return `${oe(r)} ${se(e.name)}`;
    case "seats":
      return X(r, "seats");
  }
}
const Ze = new Intl.ListFormat("en", { type: "conjunction" });
function Je(e, r) {
  const c = [];
  e.reduce((p, T, b) => c[b] = Math.round((p + T) * 100) / 100, 0);
  const d = e.length, l = c[d - 1] ?? 0, h = e.slice(-7), f = h.length ? h.reduce((p, T) => p + T, 0) / h.length : 0, g = (p) => p <= d ? c[p - 1] ?? 0 : l + f * (p - d);
  return { cumulative: c, spent: l, perDay: f, projected: g(r.days), at: g };
}
function Te(e, r, c) {
  for (let d = 1; d <= r.days; d++) if (e.at(d) >= c) return d;
  return null;
}
function Qe(e) {
  const r = Math.max(1, ...e) * 1.1, c = 10 ** Math.floor(Math.log10(r)) / 2;
  return Math.ceil(r / c) * c;
}
function et(e, r) {
  const c = r >= 360 ? 7 : 14, d = [];
  for (let l = 1; l <= e - c / 2; l += c) d.push(l);
  return d.push(e), d;
}
function tt(e, r, c, d) {
  const l = c.filter((h) => h.amount > e.spent).sort((h, f) => h.amount - f.amount).map((h) => ({ a: h, day: Te(e, r, h.amount) })).find((h) => h.day !== null);
  return l ? { tone: "warning", text: `On pace to reach your ${S(l.a.amount, d, 0)} alert around ${W(r, l.day)}` } : { tone: "ok", text: "On pace to stay under every alert" };
}
function nt(e, r, c, d) {
  if (c <= e.spent) {
    const l = Te(e, r, c);
    return { sent: !0, label: l ? W(r, l) : "" };
  }
  return { sent: !1, label: `${Math.round(c / d * 100)}%` };
}
function st(e, r, c) {
  const d = Math.max(r, ...e.map((l) => l.amount));
  return Math.min(c, (Math.floor(d / 250) + 1) * 250);
}
function at(e, r, c) {
  const d = e.unit !== "seats", l = d ? e.used * c.days / c.today : e.used, h = e.used >= r * 0.9 ? "critical" : l > r ? "warning" : "ok", f = X(e.used, e.unit), g = X(r, e.unit);
  let p;
  if (d) {
    const b = l > r ? `, ${Math.round((l / r - 1) * 100)}% over` : "";
    p = `Projected ${X(l, e.unit)}${b}`;
  } else {
    const b = `${X(Math.max(0, r - e.used), e.unit)} left`;
    p = h === "critical" ? `Near limit. ${b}` : b;
  }
  return { meter: e, limit: r, projected: l, tone: h, usedLabel: f, limitLabel: g, note: p, valueText: `${f} of ${g}${h === "critical" ? ", near the limit" : h === "warning" ? ", projected over" : ""}` };
}
function rt(e, r) {
  const c = e.filter((d) => d.projected > d.limit && (r.limits[d.meter.id] ?? 0) > d.limit);
  return c.length ? `${r.name} gives you room on ${Ze.format(c.map((d) => d.meter.name.toLowerCase()))}.` : `${r.name} raises every limit.`;
}
function ct(e, r, c) {
  return [...e.filter((l) => (c.limits[l.id] ?? 0) > (r[l.id] ?? l.limit)).slice(0, 3).map((l) => We(l, c.limits[l.id])), ...c.perks.slice(0, 1)];
}
const ae = (e) => Math.round(e * 100) / 100;
function ot(e, r, c) {
  const d = c.days - c.today + 1, l = ae(r.price * d / c.days), h = ae(e.price * d / c.days);
  return { daysLeft: d, charge: l, credit: h, due: ae(l - h) };
}
const Ie = (e) => /* @__PURE__ */ t(Ee, { size: 14, "aria-hidden": "true", ...e }), Ae = (e) => /* @__PURE__ */ t(Ue, { size: 14, "aria-hidden": "true", ...e }), it = (e) => /* @__PURE__ */ t(Ve, { size: 14, "aria-hidden": "true", ...e }), lt = (e) => /* @__PURE__ */ t(Ge, { size: 13, "aria-hidden": "true", ...e }), dt = (e) => /* @__PURE__ */ t(qe, { size: 13, "aria-hidden": "true", ...e }), Re = ({ size: e = 14, ...r }) => /* @__PURE__ */ i("svg", { width: e, height: e, viewBox: "0 0 122.8 122.8", "aria-hidden": "true", ...r, children: [
  /* @__PURE__ */ t("path", { fill: "#e01e5a", d: "M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z" }),
  /* @__PURE__ */ t("path", { fill: "#36c5f0", d: "M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#2eb67d", d: "M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z" }),
  /* @__PURE__ */ t("path", { fill: "#ecb22e", d: "M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z" })
] }), Y = 15, G = "cubic-bezier(0.22, 1, 0.36, 1)", ut = "_root_1hbve_2", ht = "_srOnly_1hbve_27", mt = "_planName_1hbve_56", ft = "_pace_1hbve_56", pt = "_meterList_1hbve_56", _t = "_meter_1hbve_56", gt = "_meterHead_1hbve_56", bt = "_meterValue_1hbve_56", yt = "_header_1hbve_62", vt = "_grid_1hbve_85", Nt = "_panel_1hbve_92", wt = "_panelHead_1hbve_101", xt = "_sheet_1hbve_102", kt = "_muted_1hbve_117", $t = "_stat_1hbve_125", Mt = "_planNow_1hbve_126", Ct = "_spendHead_1hbve_134", St = "_big_1hbve_144", Lt = "_substats_1hbve_154", Tt = "_chart_1hbve_177", It = "_gridLine_1hbve_194", At = "_axis_1hbve_198", Rt = "_budget_1hbve_202", Dt = "_alertRule_1hbve_214", Ht = "_area_1hbve_226", zt = "_line_1hbve_230", jt = "_projection_1hbve_238", Bt = "_today_1hbve_246", Ft = "_cursor_1hbve_252", Ot = "_tip_1hbve_262", Pt = "_paceText_1hbve_311", Et = "_plan_1hbve_56", Ut = "_planPrice_1hbve_351", Vt = "_offer_1hbve_364", Gt = "_offerLead_1hbve_373", qt = "_perks_1hbve_377", Kt = "_offerButton_1hbve_394", Xt = "_meterName_1hbve_429", Yt = "_track_1hbve_453", Wt = "_ahead_1hbve_461", Zt = "_used_1hbve_462", Jt = "_meterFoot_1hbve_476", Qt = "_meterNote_1hbve_485", en = "_legend_1hbve_501", tn = "_slackMark_1hbve_508", nn = "_alertList_1hbve_512", sn = "_alert_1hbve_214", an = "_alertInner_1hbve_524", rn = "_amount_1hbve_540", cn = "_alertMeta_1hbve_584", on = "_channels_1hbve_597", ln = "_channel_1hbve_597", dn = "_remove_1hbve_603", un = "_slack_1hbve_508", hn = "_add_1hbve_644", mn = "_alertFoot_1hbve_686", fn = "_invoices_1hbve_694", pn = "_table_1hbve_698", _n = "_emptyRow_1hbve_721", gn = "_num_1hbve_725", bn = "_action_1hbve_730", yn = "_invoiceName_1hbve_740", vn = "_invoiceNumber_1hbve_746", Nn = "_status_1hbve_754", wn = "_statusInline_1hbve_780", xn = "_download_1hbve_784", kn = "_scrim_1hbve_789", $n = "_sheetContent_1hbve_809", Mn = "_sheetHead_1hbve_814", Cn = "_limits_1hbve_826", Sn = "_charges_1hbve_858", Ln = "_due_1hbve_876", Tn = "_sheetNote_1hbve_883", In = "_declined_1hbve_884", An = "_sheetActions_1hbve_894", Rn = "_sheetDone_1hbve_901", Dn = "_doneCheck_1hbve_914", Hn = "_issued_1hbve_955", zn = "_statusCol_1hbve_984", a = {
  root: ut,
  srOnly: ht,
  planName: mt,
  pace: ft,
  meterList: pt,
  meter: _t,
  meterHead: gt,
  meterValue: bt,
  header: yt,
  grid: vt,
  panel: Nt,
  panelHead: wt,
  sheet: xt,
  muted: kt,
  stat: $t,
  planNow: Mt,
  spendHead: Ct,
  big: St,
  substats: Lt,
  chart: Tt,
  gridLine: It,
  axis: At,
  budget: Rt,
  alertRule: Dt,
  area: Ht,
  line: zt,
  projection: jt,
  today: Bt,
  cursor: Ft,
  tip: Ot,
  paceText: Pt,
  plan: Et,
  planPrice: Ut,
  offer: Vt,
  offerLead: Gt,
  perks: qt,
  offerButton: Kt,
  meterName: Xt,
  track: Yt,
  ahead: Wt,
  used: Zt,
  meterFoot: Jt,
  meterNote: Qt,
  legend: en,
  slackMark: tn,
  alertList: nn,
  alert: sn,
  alertInner: an,
  amount: rn,
  alertMeta: cn,
  channels: on,
  channel: ln,
  remove: dn,
  slack: un,
  add: hn,
  alertFoot: mn,
  invoices: fn,
  table: pn,
  emptyRow: _n,
  num: gn,
  action: bn,
  invoiceName: yn,
  invoiceNumber: vn,
  status: Nn,
  statusInline: wn,
  download: xn,
  scrim: kn,
  sheetContent: $n,
  sheetHead: Mn,
  limits: Cn,
  charges: Sn,
  due: Ln,
  sheetNote: Tn,
  declined: In,
  sheetActions: An,
  sheetDone: Rn,
  doneCheck: Dn,
  issued: Hn,
  statusCol: zn
}, pe = 5, _e = (e) => [...e].sort((r, c) => r.amount - c.amount);
function jn(e) {
  const r = e.replace(/[\s,]/g, "");
  if (!/^\d+(\.\d+)?$/.test(r)) return null;
  const c = Number(r);
  return c > 0 ? c : null;
}
let Bn = 0;
const ge = "add";
function Fn({ alerts: e, onChange: r, model: c, period: d, budget: l, currency: h, reduced: f, announce: g }) {
  const [p, T] = O({}), [b, w] = O([]), k = v(/* @__PURE__ */ new Map()), _ = v(/* @__PURE__ */ new Map()), z = v(null), N = v(null), x = v(/* @__PURE__ */ new Set()), C = v(null), R = Ke(h), D = Xe(h), [I, F] = O(e);
  if (I !== e) {
    const m = I.flatMap((s, n) => e.some((o) => o.id === s.id) ? [] : [{ alert: s, index: n }]);
    m.length && w((s) => [...s, ...m]), F(e);
  }
  const M = (m, s) => r(e.map((n) => n.id === m ? { ...n, ...s } : n)), j = (m) => {
    T(({ [m]: n, ...o }) => o);
    const s = _e(e);
    s.some((n, o) => n.id !== e[o].id) && (N.current = new Map([...k.current].map(([n, o]) => [n, o.getBoundingClientRect().top])), r(s));
  }, P = (m) => {
    r(e.filter((s) => s.id !== m.id)), g(`Removed the ${S(m.amount, h, 2)} alert`), C.current = ge;
  }, Z = () => {
    if (e.length >= pe) return;
    const m = `alert-${Date.now().toString(36)}-${Bn++}`;
    x.current.add(m), C.current = m, r(_e([...e, { id: m, amount: st(e, c.spent, l), email: !0, slack: !1 }])), g("Alert added");
  };
  B(() => {
    const m = N.current;
    if (N.current = null, m && !f)
      for (const [s, n] of k.current) {
        const o = m.get(s);
        if (o === void 0) continue;
        const u = o - n.getBoundingClientRect().top;
        Math.abs(u) > 0.5 && n.animate([{ transform: `translateY(${u}px)` }, { transform: "none" }], { duration: 420, easing: G });
      }
    for (const s of x.current) {
      const n = k.current.get(s);
      if (!n) continue;
      x.current.delete(s);
      const o = n.offsetHeight, u = f ? [{ opacity: 0 }, { opacity: 1 }] : [{ height: "0px", opacity: 0 }, { height: `${o}px`, opacity: 1 }];
      n.animate(u, { duration: f ? 160 : 320, easing: G });
    }
    C.current && ((C.current === ge ? z.current : _.current.get(C.current))?.focus(), C.current = null);
  });
  const E = (m, s) => {
    if (!m || m.dataset.leaving) return;
    m.dataset.leaving = "true";
    const n = () => w((o) => o.filter((u) => u.alert.id !== s));
    if (f) {
      m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }).onfinish = n;
      return;
    }
    m.animate([{ height: `${m.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 280, easing: G, fill: "forwards" }).onfinish = n;
  }, H = e.map((m) => ({ alert: m, gone: !1 }));
  for (const m of b) H.splice(Math.min(m.index, H.length), 0, { alert: m.alert, gone: !0 });
  return /* @__PURE__ */ i(ee, { children: [
    /* @__PURE__ */ t("ul", { className: a.alertList, children: H.map(({ alert: m, gone: s }) => {
      const n = S(m.amount, h, 2), o = nt(c, d, m.amount, l);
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
                D
              ] }),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: R }),
              /* @__PURE__ */ t(
                "input",
                {
                  ref: (u) => {
                    u && !s ? _.current.set(m.id, u) : _.current.delete(m.id);
                  },
                  ...Pe("numeric", { enter: "done" }),
                  value: p[m.id] ?? String(m.amount),
                  disabled: s,
                  onChange: (u) => {
                    const y = u.target.value;
                    T((U) => ({ ...U, [m.id]: y }));
                    const $ = jn(y);
                    $ !== null && $ !== m.amount && M(m.id, { amount: $ });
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
                  children: /* @__PURE__ */ t(Ie, {})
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
              /* @__PURE__ */ t("button", { type: "button", className: a.remove, "aria-label": `Remove the ${n} alert`, disabled: s, onClick: () => P(m), children: /* @__PURE__ */ t(Ae, {}) })
            ] })
          ] })
        },
        m.id
      );
    }) }),
    /* @__PURE__ */ t("div", { className: a.alertFoot, children: /* @__PURE__ */ i("button", { ref: z, type: "button", className: a.add, disabled: e.length >= pe, onClick: Z, children: [
      /* @__PURE__ */ t(it, {}),
      "Add alert"
    ] }) })
  ] });
}
const be = { paid: "Paid", open: "Open", refunded: "Refunded", failed: "Failed" }, On = 1800;
function Pn({ invoices: e, payment: r, currency: c, onDownload: d }) {
  const l = ie();
  return /* @__PURE__ */ i("section", { className: `${a.panel} ${a.invoices}`, "aria-labelledby": l, children: [
    /* @__PURE__ */ i("div", { className: a.panelHead, children: [
      /* @__PURE__ */ t("h3", { id: l, children: "Invoices" }),
      /* @__PURE__ */ i("span", { className: a.muted, children: [
        /* @__PURE__ */ t(lt, {}),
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
          /* @__PURE__ */ t("td", { className: a.issued, children: Ye(h.issued) }),
          /* @__PURE__ */ i("td", { className: a.num, children: [
            S(h.amount, c, 2),
            /* @__PURE__ */ t("span", { className: `${a.status} ${a.statusInline}`, "data-status": h.status, "aria-hidden": "true", children: be[h.status] })
          ] }),
          /* @__PURE__ */ t("td", { className: a.statusCol, children: /* @__PURE__ */ t("span", { className: a.status, "data-status": h.status, children: be[h.status] }) }),
          /* @__PURE__ */ t("td", { className: a.action, children: d && /* @__PURE__ */ t(En, { invoice: h, onDownload: d }) })
        ] }, h.id))
      ] })
    ] })
  ] });
}
function En({ invoice: e, onDownload: r }) {
  const [c, d] = O("idle"), l = v(!0);
  re(() => (l.current = !0, () => {
    l.current = !1;
  }), []), re(() => {
    if (c !== "done") return;
    const f = setTimeout(() => d("idle"), On);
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
    $e,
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
const Un = 0.06, ye = (e) => e >= 1 ? "none" : `scaleX(${+e.toFixed(4)})`;
function Vn({ views: e, reduced: r }) {
  const c = v(/* @__PURE__ */ new Map()), d = v(/* @__PURE__ */ new Map()), l = v(null);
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
      p?.used && (p.used.style.transform = ye(Math.max(0, g.used.x))), p?.ahead && (p.ahead.style.transform = ye(Math.max(0, g.ahead.x)));
    }
  };
  return B(() => {
    let f = !1;
    e.forEach((g, p) => {
      const T = Math.min(1, g.meter.used / g.limit), b = Math.min(1, g.projected / g.limit);
      let w = d.current.get(g.meter.id);
      w || (w = { used: new K(r ? T : 0, { omega: Y, eps: 5e-4 }), ahead: new K(r ? b : 0, { omega: Y, eps: 5e-4 }), wait: r ? 0 : p * Un }, d.current.set(g.meter.id, w)), w.used.target = T, w.ahead.target = b, r ? (w.used.snap(), w.ahead.snap()) : (!w.used.resting || !w.ahead.resting) && (f = !0);
    }), h(), f && l.current.kick();
  }), B(() => () => l.current?.stop(), []), /* @__PURE__ */ t("ul", { className: a.meterList, children: e.map((f) => /* @__PURE__ */ i("li", { className: a.meter, "data-tone": f.tone, children: [
    /* @__PURE__ */ i("div", { className: a.meterHead, children: [
      /* @__PURE__ */ i("span", { className: a.meterName, children: [
        f.tone !== "ok" && /* @__PURE__ */ t(Me, { size: 14 }),
        f.meter.name
      ] }),
      /* @__PURE__ */ i("span", { className: a.meterValue, children: [
        /* @__PURE__ */ t("strong", { children: f.usedLabel }),
        " of",
        " ",
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(J, { children: f.limitLabel }) })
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
      /* @__PURE__ */ t("span", { className: a.meterNote, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(J, { children: f.note }) }) }),
      /* @__PURE__ */ t("span", { children: f.meter.overage })
    ] })
  ] }, f.meter.id)) });
}
const Gn = 188, ve = 12, V = 166, qn = 56, Ne = 64, we = (e, r) => `${e.toFixed(1)},${r.toFixed(1)}`;
function Kn({ period: e, daily: r, model: c, budget: d, alerts: l, currency: h, reduced: f }) {
  const g = v(null), [p, T] = O(0), [b, w] = O(null), k = v({
    budgetLine: null,
    budgetText: null,
    area: null,
    line: null,
    projection: null,
    today: null,
    rules: /* @__PURE__ */ new Map()
  }), _ = Math.max(0, p - qn), z = V - ve, { days: N, today: x } = e, C = (s) => (s - 1) / Math.max(1, N - 1) * _, R = Qe([d, c.projected, ...l.map((s) => s.amount)]), D = v(null);
  if (!D.current) {
    const s = {
      top: new K(R, { omega: Y, eps: 0.01 }),
      rules: /* @__PURE__ */ new Map(),
      ticker: new de((n) => {
        s.top.step(n);
        let o = !s.top.resting;
        for (const u of s.rules.values())
          u.step(n), o ||= !u.resting;
        return I.current(), o;
      })
    };
    D.current = s;
  }
  const I = v(() => {
  });
  I.current = () => {
    const s = D.current, n = k.current;
    if (!_) return;
    const o = (A) => V - A / s.top.x * z, u = o(d);
    n.budgetLine?.setAttribute("y1", String(u)), n.budgetLine?.setAttribute("y2", String(u)), n.budgetText?.setAttribute("y", String(u + 4));
    const $ = `M${r.map((A, L) => we(C(L + 1), o(c.cumulative[L]))).join("L")}`;
    n.line?.setAttribute("d", $), n.area?.setAttribute("d", `${$}L${C(x).toFixed(1)},${V}L0,${V}Z`);
    const U = [];
    for (let A = x; A <= N; A++) U.push(we(C(A), o(c.at(A))));
    n.projection?.setAttribute("d", x < N ? `M${U.join("L")}` : ""), n.today?.setAttribute("cx", String(C(x))), n.today?.setAttribute("cy", String(o(c.spent)));
    for (const [A, L] of n.rules) {
      const Q = s.rules.get(A);
      Q && (L.style.transform = `translateY(${+o(Q.x).toFixed(3)}px)`);
    }
  }, B(() => {
    const s = D.current, n = new Set(l.map((o) => o.id));
    for (const o of s.rules.keys()) n.has(o) || s.rules.delete(o);
    for (const o of l) {
      const u = s.rules.get(o.id);
      u ? u.target = o.amount : s.rules.set(o.id, new K(o.amount, { omega: Y, eps: 0.05 }));
    }
    if (s.top.target = R, f || !_) {
      s.top.snap();
      for (const o of s.rules.values()) o.snap();
    }
    I.current(), !f && _ && s.ticker.kick();
  }), B(() => () => D.current?.ticker.stop(), []), B(() => {
    const s = g.current;
    if (!s) return;
    const n = new ResizeObserver(() => T(Math.floor(s.getBoundingClientRect().width)));
    return n.observe(s), () => n.disconnect();
  }, []);
  const F = v(!1);
  B(() => {
    if (!p || F.current) return;
    F.current = !0;
    const s = k.current, n = (o, u, y) => o?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: y, delay: u, easing: G, fill: "backwards" });
    if (f) {
      for (const o of [s.line, s.area, s.projection, s.today]) n(o, 0, 160);
      return;
    }
    s.line?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "backwards" }), n(s.area, 150, 700), n(s.projection, 750, 360), n(s.today, 750, 360), s.rules.forEach((o, u) => {
      const y = l.findIndex(($) => $.id === u);
      n(o, 820 + y * 60, 360);
    });
  }, [p]);
  const M = (s) => {
    const n = g.current.getBoundingClientRect(), o = _ ? (s - n.left) / _ : 0;
    return Math.min(N, Math.max(1, Math.round(o * (N - 1)) + 1));
  }, j = (s) => w(M(s.clientX)), P = (s) => {
    Ce(s) || (s.key === "ArrowLeft" || s.key === "ArrowRight" ? (s.preventDefault(), w(Math.min(N, Math.max(1, (b ?? x) + (s.key === "ArrowRight" ? 1 : -1))))) : s.key === "Escape" && b !== null && w(null));
  }, Z = (s) => V - s / R * z, E = et(N, _), H = `Spend so far ${S(c.spent, h, 2)}, projected ${S(c.projected, h, 2)} by ${W(e, N)}, budget ${S(d, h, 2)}.`, m = b === null ? 0 : C(b);
  return /* @__PURE__ */ i(
    "div",
    {
      ref: g,
      className: a.chart,
      tabIndex: 0,
      role: "img",
      "aria-label": H,
      onPointerMove: j,
      onPointerLeave: () => w(null),
      onKeyDown: P,
      onBlur: () => w(null),
      children: [
        p > 0 && /* @__PURE__ */ i("svg", { width: p, height: Gn, "aria-hidden": "true", children: [
          [1, 2, 3].map((s) => /* @__PURE__ */ t("line", { className: a.gridLine, x1: 0, x2: _, y1: V - z / 4 * s, y2: V - z / 4 * s }, s)),
          /* @__PURE__ */ t("line", { className: a.axis, x1: 0, x2: _, y1: V, y2: V }),
          /* @__PURE__ */ i("g", { className: a.budget, children: [
            /* @__PURE__ */ t("line", { ref: (s) => {
              k.current.budgetLine = s;
            }, x1: 0, x2: _ }),
            /* @__PURE__ */ t("text", { ref: (s) => {
              k.current.budgetText = s;
            }, x: _ + 8, children: S(d, h, 0) })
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
                /* @__PURE__ */ t("text", { x: _ + 8, y: 4, children: S(s.amount, h, 0) })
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
          b !== null && /* @__PURE__ */ i("g", { className: a.cursor, children: [
            /* @__PURE__ */ t("line", { x1: m, x2: m, y1: ve, y2: V }),
            /* @__PURE__ */ t("circle", { cx: m, cy: Z(c.at(b)), r: 3.5 })
          ] }),
          E.map((s, n) => /* @__PURE__ */ t("text", { className: a.tick, x: C(s), y: 182, textAnchor: n === 0 ? "start" : n === E.length - 1 ? "end" : "middle", children: W(e, s) }, s))
        ] }),
        b !== null && p > 0 && /* @__PURE__ */ i("div", { className: a.tip, style: { left: `${+Math.min(_ - Ne, Math.max(Ne, m)).toFixed(3)}px` }, children: [
          /* @__PURE__ */ i("span", { children: [
            W(e, b),
            b > x && ", projected"
          ] }),
          /* @__PURE__ */ t("strong", { children: S(c.at(b), h, 2) }),
          b <= x && /* @__PURE__ */ i("small", { children: [
            S(r[b - 1], h, 2),
            " that day"
          ] })
        ] })
      ]
    }
  );
}
const Xn = 440, Yn = 12, Wn = 1100;
function Zn(e) {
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
const xe = (e, r) => {
  const c = e.getBoundingClientRect();
  return { x: c.left - r.left, y: c.top - r.top, w: c.width, h: c.height };
};
function Jn(e) {
  const { root: r, card: c, plan: d, upgrade: l, meters: h, period: f, payment: g, currency: p, reduced: T, onUpgrade: b, announce: w } = e, k = ie(), [_, z] = O("review"), N = v(null), x = v(null), C = v(null), R = v(null), D = v(!1), I = v(e);
  I.current = e;
  const F = ot(d, l, f), M = _ === "paying", j = v(null);
  if (!j.current) {
    const n = {
      x: new K(0, { omega: Y, eps: 0.05 }),
      y: new K(0, { omega: Y, eps: 0.05 }),
      w: new K(0, { omega: Y, eps: 0.05 }),
      h: new K(0, { omega: Y, eps: 0.05 }),
      onRest: null,
      ticker: new de((o) => {
        for (const y of ["x", "y", "w", "h"]) n[y].step(o);
        P();
        const u = n.x.resting && n.y.resting && n.w.resting && n.h.resting;
        if (u && n.onRest) {
          const y = n.onRest;
          n.onRest = null, y();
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
    const n = r.current.getBoundingClientRect(), o = c.current.getBoundingClientRect(), u = Math.min(Xn, n.width - Yn * 2);
    x.current.style.width = `${u}px`;
    const y = x.current.offsetHeight, $ = Zn(n.left + n.width / 2) + 24 - n.top;
    return { x: (n.width - u) / 2, y: Math.max(o.top - n.top - 24, $), w: u, h: y };
  }, E = (n, o) => {
    const u = j.current;
    if (u.x.target = n.x, u.y.target = n.y, u.w.target = n.w, u.h.target = n.h, u.onRest = o ?? null, I.current.reduced) {
      for (const y of ["x", "y", "w", "h"]) u[y].snap();
      P(), u.onRest = null, o?.();
      return;
    }
    u.ticker.kick();
  };
  B(() => {
    const n = j.current, o = xe(c.current, r.current.getBoundingClientRect()), u = Z();
    if (T) {
      for (const [y, $] of Object.entries(u)) n[y].snap($);
      P(), N.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: G });
    } else {
      for (const [y, $] of Object.entries(o)) n[y].snap($);
      P(), E(u), x.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 70, easing: G, fill: "backwards" });
    }
    return C.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T ? 160 : 220, easing: "ease-out" }), R.current?.focus({ preventScroll: !0 }), () => n.ticker.stop();
  }, []);
  const H = (n) => {
    if (D.current) return;
    D.current = !0;
    const o = r.current.getBoundingClientRect(), u = xe(c.current, o), { reduced: y } = I.current, $ = y ? 140 : 200;
    if (C.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: $, easing: "ease-out", fill: "forwards" }), y) {
      const L = N.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: $, easing: G, fill: "forwards" });
      L && (L.onfinish = () => I.current.onClosed(n));
      return;
    }
    x.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: G, fill: "forwards" });
    let U = !1;
    const A = () => {
      if (U) return;
      U = !0;
      const L = N.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "linear", fill: "forwards" });
      L && (L.onfinish = () => I.current.onClosed(n));
    };
    window.setTimeout(A, 300), E(u, A);
  };
  B(() => {
    if (D.current || !x.current) return;
    const n = j.current, o = x.current.offsetHeight;
    Math.abs(o - n.h.target) < 0.5 || E({ x: n.x.target, y: n.y.target, w: n.w.target, h: o });
  }, [_]), re(() => {
    if (_ !== "done") return;
    R.current?.focus({ preventScroll: !0 });
    const n = window.setTimeout(() => H(!0), Wn);
    return () => window.clearTimeout(n);
  }, [_]);
  const m = async () => {
    if (!M) {
      z("paying"), w(`Upgrading to ${l.name}`);
      try {
        await b(l), z("done"), w(`You are on ${l.name}. New limits apply right away.`);
      } catch {
        z("declined"), w("The payment was declined. Nothing was charged.");
      }
    }
  }, s = (n) => {
    if (n.key === "Escape") {
      n.stopPropagation(), !M && _ !== "done" && H(!1);
      return;
    }
    if (n.key !== "Tab") return;
    const o = [...N.current.querySelectorAll("button:not(:disabled)")];
    if (!o.length) {
      n.preventDefault();
      return;
    }
    const u = o.indexOf(document.activeElement), y = n.shiftKey ? u <= 0 ? o.length - 1 : u - 1 : u === o.length - 1 ? 0 : u + 1;
    n.preventDefault(), o[y].focus();
  };
  return /* @__PURE__ */ i(ee, { children: [
    /* @__PURE__ */ t("div", { ref: C, className: a.scrim, onClick: () => !M && _ !== "done" && H(!1), "aria-hidden": "true" }),
    /* @__PURE__ */ t("div", { ref: N, className: a.sheet, role: "dialog", "aria-modal": "true", "aria-labelledby": k, onKeyDown: s, children: /* @__PURE__ */ t("div", { ref: x, className: a.sheetContent, children: _ === "done" ? /* @__PURE__ */ i("div", { className: a.sheetDone, children: [
      /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "28", height: "28", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, className: a.doneCheck }) }),
      /* @__PURE__ */ i("h3", { id: k, ref: R, tabIndex: -1, children: [
        "You are on ",
        l.name
      ] }),
      /* @__PURE__ */ t("p", { children: "New limits apply right away." })
    ] }, "done") : /* @__PURE__ */ i("div", { children: [
      /* @__PURE__ */ i("div", { className: a.sheetHead, children: [
        /* @__PURE__ */ i("h3", { id: k, ref: R, tabIndex: -1, children: [
          "Upgrade to ",
          l.name
        ] }),
        /* @__PURE__ */ t($e, { variant: "ghost", size: "sm", "aria-label": "Close", disabled: M, onClick: () => H(!1), children: /* @__PURE__ */ t(Ae, { size: 16 }) })
      ] }),
      /* @__PURE__ */ i("table", { className: a.limits, children: [
        /* @__PURE__ */ t("caption", { className: a.srOnly, children: "Limits before and after the upgrade" }),
        /* @__PURE__ */ t("tbody", { children: h.map((n) => /* @__PURE__ */ i("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "row", children: n.name }),
          /* @__PURE__ */ t("td", { children: X(d.limits[n.id] ?? n.limit, n.unit) }),
          /* @__PURE__ */ t("td", { "aria-hidden": "true", children: /* @__PURE__ */ t(dt, {}) }),
          /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t("strong", { children: X(l.limits[n.id] ?? n.limit, n.unit) }) })
        ] }, n.id)) })
      ] }),
      /* @__PURE__ */ i("dl", { className: a.charges, children: [
        /* @__PURE__ */ i("div", { children: [
          /* @__PURE__ */ i("dt", { children: [
            l.name,
            ", ",
            F.daysLeft,
            " days"
          ] }),
          /* @__PURE__ */ t("dd", { children: S(F.charge, p, 2) })
        ] }),
        /* @__PURE__ */ i("div", { children: [
          /* @__PURE__ */ i("dt", { children: [
            "Unused ",
            d.name,
            " time"
          ] }),
          /* @__PURE__ */ i("dd", { children: [
            "−",
            S(F.credit, p, 2)
          ] })
        ] }),
        /* @__PURE__ */ i("div", { className: a.due, children: [
          /* @__PURE__ */ t("dt", { children: "Due today" }),
          /* @__PURE__ */ t("dd", { children: S(F.due, p, 2) })
        ] })
      ] }),
      /* @__PURE__ */ i("p", { className: a.sheetNote, children: [
        "Then ",
        S(l.price, p, 2),
        " a month. Charged to ",
        g.brand,
        " ending ",
        g.last4,
        "."
      ] }),
      _ === "declined" && /* @__PURE__ */ t("p", { className: a.declined, children: "The payment was declined. Nothing was charged." }),
      /* @__PURE__ */ i("div", { className: a.sheetActions, children: [
        /* @__PURE__ */ t(ce, { variant: "ghost", size: "sm", disabled: M, onClick: () => H(!1), children: "Cancel" }),
        /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", loading: M, onClick: m, children: M ? "Upgrading" : `Pay ${S(F.due, p, 2)}` })
      ] })
    ] }, "review") }) })
  ] });
}
const Qn = (e) => e.replace(/\d/g, "0");
function fs({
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
  payment: b,
  onUpgrade: w,
  onDownloadInvoice: k,
  currency: _ = "USD",
  className: z
}) {
  const N = Oe(), x = ie(), C = v(null), R = v(null), D = v(null), [I, F] = Fe(f, g, p), [M, j] = O(null), [P, Z] = O(null), [E, H] = O(""), m = v(null), [s, n] = O(!1);
  B(() => {
    const q = m.current;
    if (!q) return;
    const fe = new ResizeObserver(([He]) => {
      n(He.contentRect.width < 28 * parseFloat(getComputedStyle(q).fontSize));
    });
    return fe.observe(q), () => fe.disconnect();
  }, []);
  const o = M !== null, u = M?.plan ?? l, y = M?.upgrade ?? (h && h.id !== l.id ? h : null), $ = ze(() => Je(r, e), [r, e]), U = d.map((q) => at(q, u.limits[q.id] ?? q.limit, e)), A = tt($, e, I, _), L = { spend: `${x}-spend`, plan: `${x}-plan`, meters: `${x}-meters`, alerts: `${x}-alerts` }, Q = (q) => {
    q && M && Z(M.upgrade.id), j(null), ne.current = !0;
  }, ne = v(!1);
  B(() => {
    o || !ne.current || (ne.current = !1, R.current?.focus({ preventScroll: !0 }));
  }, [o]);
  const ue = v(!0), De = y?.id ?? null;
  B(() => {
    if (ue.current) {
      ue.current = !1;
      return;
    }
    D.current?.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: N ? 160 : 320, easing: G });
  }, [De]);
  const he = S($.spent, _, 2), me = W(e, e.days + 1);
  return /* @__PURE__ */ i("div", { ref: C, className: [a.root, z].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i("header", { className: a.header, children: [
      /* @__PURE__ */ t("h2", { children: "Usage and billing" }),
      /* @__PURE__ */ i("p", { children: [
        W(e, 1),
        " to ",
        W(e, e.days),
        " · day ",
        e.today,
        " of ",
        e.days
      ] })
    ] }),
    /* @__PURE__ */ i("div", { className: a.grid, children: [
      /* @__PURE__ */ i("section", { ref: m, className: a.panel, "aria-labelledby": L.spend, children: [
        /* @__PURE__ */ i("div", { className: a.spendHead, children: [
          /* @__PURE__ */ i("div", { className: a.stat, children: [
            /* @__PURE__ */ t("h3", { id: L.spend, children: "Spend so far" }),
            /* @__PURE__ */ t("span", { className: a.big, children: /* @__PURE__ */ t(je, { value: he, initial: Qn(he), reduced: N }) })
          ] }),
          /* @__PURE__ */ i("dl", { className: a.substats, children: [
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Projected" }),
              /* @__PURE__ */ t("dd", { children: S($.projected, _, 2) })
            ] }),
            /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ t("dt", { children: "Budget" }),
              /* @__PURE__ */ t("dd", { children: S(c, _, 2) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(Kn, { period: e, daily: r, model: $, budget: c, alerts: I, currency: _, reduced: N }),
        /* @__PURE__ */ t(es, { tone: A.tone, text: A.text, compact: s, reduced: N })
      ] }),
      /* @__PURE__ */ i("section", { ref: R, className: `${a.panel} ${a.plan}`, tabIndex: -1, "aria-labelledby": L.plan, "data-flying": o || void 0, children: [
        /* @__PURE__ */ i("div", { className: a.planNow, children: [
          /* @__PURE__ */ t("h3", { id: L.plan, children: "Plan" }),
          /* @__PURE__ */ i("p", { className: a.planName, children: [
            /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(J, { children: u.name }) }),
            /* @__PURE__ */ t("span", { className: a.planPrice, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(J, { children: `${S(u.price, _, 0)} a month` }) }) })
          ] }),
          /* @__PURE__ */ i("p", { className: a.muted, children: [
            "Renews ",
            me,
            " · ",
            b.brand,
            " ending ",
            b.last4
          ] })
        ] }),
        /* @__PURE__ */ t("div", { ref: D, className: a.offer, children: y ? /* @__PURE__ */ i(ee, { children: [
          /* @__PURE__ */ t("p", { className: a.offerLead, children: rt(U, y) }),
          /* @__PURE__ */ t(ke, { items: ct(d, u.limits, y) }),
          w && /* @__PURE__ */ t(ce, { variant: "primary", size: "sm", className: a.offerButton, onClick: () => j({ plan: u, upgrade: y }), children: `Upgrade to ${y.name}` })
        ] }) : /* @__PURE__ */ i(ee, { children: [
          P === u.id && /* @__PURE__ */ i("p", { className: a.offerLead, children: [
            "Every limit is raised for the rest of ",
            e.label,
            "."
          ] }),
          /* @__PURE__ */ t(ke, { items: u.perks })
        ] }) })
      ] }),
      /* @__PURE__ */ i("section", { className: a.panel, "aria-labelledby": L.meters, children: [
        /* @__PURE__ */ i("div", { className: a.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: L.meters, children: "Usage" }),
          /* @__PURE__ */ i("span", { className: a.muted, children: [
            "Resets ",
            me
          ] })
        ] }),
        /* @__PURE__ */ t(Vn, { views: U, reduced: N })
      ] }),
      /* @__PURE__ */ i("section", { className: a.panel, "aria-labelledby": L.alerts, children: [
        /* @__PURE__ */ i("div", { className: a.panelHead, children: [
          /* @__PURE__ */ t("h3", { id: L.alerts, children: "Spend alerts" }),
          /* @__PURE__ */ i("span", { className: a.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ t(Ie, { size: 12 }),
            "Email",
            /* @__PURE__ */ t(Re, { size: 11, className: a.slackMark }),
            "Slack"
          ] })
        ] }),
        /* @__PURE__ */ t(
          Fn,
          {
            alerts: I,
            onChange: F,
            model: $,
            period: e,
            budget: c,
            currency: _,
            reduced: N,
            announce: H
          }
        )
      ] }),
      /* @__PURE__ */ t(Pn, { invoices: T, payment: b, currency: _, onDownload: k })
    ] }),
    M && w && /* @__PURE__ */ t(
      Jn,
      {
        root: C,
        card: R,
        plan: M.plan,
        upgrade: M.upgrade,
        meters: d,
        period: e,
        payment: b,
        currency: _,
        reduced: N,
        onUpgrade: w,
        announce: H,
        onClosed: Q
      }
    ),
    /* @__PURE__ */ t("p", { className: a.srOnly, role: "status", "aria-live": "polite", children: E })
  ] });
}
function es({ tone: e, text: r, compact: c, reduced: d }) {
  const l = v(null), h = v(!0);
  return B(() => {
    if (h.current) {
      h.current = !1;
      return;
    }
    l.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: d ? 120 : 220, easing: G });
  }, [r, d]), /* @__PURE__ */ i("p", { className: a.pace, "data-tone": e, children: [
    e === "warning" && /* @__PURE__ */ t(Me, { size: 14 }),
    c ? /* @__PURE__ */ t("span", { className: a.paceText, children: /* @__PURE__ */ t("span", { ref: l, children: r }) }) : /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(J, { children: r }) })
  ] });
}
function ke({ items: e }) {
  return /* @__PURE__ */ t("ul", { className: a.perks, children: e.map((r) => /* @__PURE__ */ i("li", { children: [
    /* @__PURE__ */ t(le, { size: 14 }),
    r
  ] }, r)) });
}
export {
  fs as UsageBilling
};
