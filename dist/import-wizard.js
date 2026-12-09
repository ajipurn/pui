import "./import-wizard.css";
import { jsx as t, jsxs as u, Fragment as ge } from "react/jsx-runtime";
import { useState as E, useRef as v, useLayoutEffect as R, useEffect as H, useId as le, useMemo as ye, useReducer as ze, useCallback as Ve } from "react";
import { createPortal as He } from "react-dom";
function F({ size: e, stroke: n = 2, className: a, children: r }) {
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
      className: a,
      "aria-hidden": "true",
      children: r
    }
  );
}
const We = ({ size: e = 20, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M12 3v12" }),
  /* @__PURE__ */ t("path", { d: "m17 8-5-5-5 5" }),
  /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" })
] }), we = ({ size: e = 15, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M8 13h2" }),
  /* @__PURE__ */ t("path", { d: "M14 13h2" }),
  /* @__PURE__ */ t("path", { d: "M8 17h2" }),
  /* @__PURE__ */ t("path", { d: "M14 17h2" })
] }), ie = ({ size: e = 15, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), Le = ({ size: e = 15, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m12 19-7-7 7-7" }),
  /* @__PURE__ */ t("path", { d: "M19 12H5" })
] }), Ee = ({ size: e = 16, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), Ge = ({ size: e = 16, ...n }) => /* @__PURE__ */ t(F, { size: e, stroke: 1.75, ...n, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), X = ({ size: e = 13, ...n }) => /* @__PURE__ */ t(F, { size: e, ...n, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), Ke = ({ size: e = 13, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), je = ({ size: e = 14, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" }),
  /* @__PURE__ */ t("path", { d: "m14 7 3 3" }),
  /* @__PURE__ */ t("path", { d: "M5 6v4" }),
  /* @__PURE__ */ t("path", { d: "M19 14v4" }),
  /* @__PURE__ */ t("path", { d: "M10 2v2" }),
  /* @__PURE__ */ t("path", { d: "M7 8H3" }),
  /* @__PURE__ */ t("path", { d: "M21 16h-4" }),
  /* @__PURE__ */ t("path", { d: "M11 3H9" })
] }), Xe = ({ size: e = 15, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M12 15V3" }),
  /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ t("path", { d: "m7 10 5 5 5-5" })
] }), qe = ({ size: e = 15, ...n }) => /* @__PURE__ */ u(F, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), q = "linear(0 0%, 0.0213 2.78%, 0.0739 5.56%, 0.1443 8.33%, 0.2235 11.11%, 0.305 13.89%, 0.3849 16.67%, 0.4606 19.44%, 0.5305 22.22%, 0.594 25%, 0.6508 27.78%, 0.7011 30.56%, 0.7452 33.33%, 0.7836 36.11%, 0.8168 38.89%, 0.8454 41.67%, 0.8699 44.44%, 0.8907 47.22%, 0.9084 50%, 0.9234 52.78%, 0.9361 55.56%, 0.9467 58.33%, 0.9557 61.11%, 0.9632 63.89%, 0.9694 66.67%, 0.9747 69.44%, 0.979 72.22%, 0.9826 75%, 0.9857 77.78%, 0.9882 80.56%, 0.9902 83.33%, 0.992 86.11%, 0.9934 88.89%, 0.9946 91.67%, 0.9955 94.44%, 0.9963 97.22%, 1 100%)", te = 440, D = "cubic-bezier(0.22, 1, 0.36, 1)", Ye = "(prefers-reduced-motion: reduce)", B = () => typeof matchMedia == "function" && matchMedia(Ye).matches;
function be(e, n, { duration: a = te, delay: r = 0, easing: i = q } = {}) {
  if (!e) return null;
  const l = n[n.length - 1], c = () => {
    const d = e.style;
    for (const [p, m] of Object.entries(l)) p !== "offset" && p !== "easing" && p !== "composite" && d.setProperty(p.replace(/[A-Z]/g, (k) => `-${k.toLowerCase()}`), String(m));
  };
  if (B())
    return c(), null;
  const s = e.animate(n, { duration: a, delay: r, easing: i, fill: "both" });
  return s.finished.then(
    () => {
      c(), s.cancel();
    },
    () => {
    }
  ), s;
}
function P(e, n, { duration: a = te, delay: r = 0, easing: i = q } = {}) {
  return !e || B() ? null : e.animate([{ ...n, offset: 0 }], { duration: a, delay: r, easing: i, fill: "backwards" });
}
function j(e, n, { from: a, to: r, pop: i = !1, duration: l = te, easing: c = q }) {
  const [s, d] = E(e), p = v(e);
  return e && !s && d(!0), R(() => {
    const m = n.current, k = p.current;
    if (p.current = e, e) {
      m && Object.assign(m.style, { position: "", top: "", left: "", width: "", margin: "", pointerEvents: "" }), m && a && !k && P(m, a, { duration: l, easing: c });
      return;
    }
    if (!m || B()) {
      d(!1);
      return;
    }
    if (i) {
      const { offsetTop: N, offsetLeft: C, offsetWidth: S } = m;
      Object.assign(m.style, { position: "absolute", top: `${N}px`, left: `${C}px`, width: `${S}px`, margin: "0" });
    }
    m.style.pointerEvents = "none";
    const w = m.animate([r], { duration: l, easing: c, fill: "forwards" });
    return w.finished.then(() => d(!1), () => {
    }), () => w.cancel();
  }, [e]), s;
}
const Je = "_frame_drvce_1", Ze = "_srOnly_drvce_49", Qe = "_roll_drvce_63", et = "_rollDigit_drvce_71", tt = "_rollStrip_drvce_77", nt = "_progress_drvce_90", rt = "_stepCount_drvce_97", st = "_stepper_drvce_108", at = "_stepItem_drvce_118", ot = "_connector_drvce_129", ct = "_stepButton_drvce_149", lt = "_stepMark_drvce_173", it = "_stepFill_drvce_213", dt = "_stepGlyph_drvce_220", ut = "_stepLabel_drvce_231", pt = "_viewport_drvce_237", mt = "_body_drvce_242", ht = "_leaving_drvce_246", ft = "_step_drvce_97", _t = "_stepHead_drvce_260", vt = "_foot_drvce_280", gt = "_ghost_drvce_290", yt = "_primary_drvce_291", wt = "_buttonText_drvce_333", bt = "_skipNote_drvce_337", kt = "_inline_drvce_341", Nt = "_icon_drvce_347", St = "_drop_drvce_370", xt = "_dropIcon_drvce_402", Mt = "_dropTitle_drvce_413", Ct = "_dropText_drvce_419", It = "_link_drvce_423", Tt = "_error_drvce_430", Lt = "_fileCard_drvce_435", Et = "_fileRow_drvce_442", Rt = "_fileIcon_drvce_449", At = "_fileText_drvce_454", $t = "_reading_drvce_473", Pt = "_previewWrap_drvce_487", Ot = "_tableScroll_drvce_492", Bt = "_table_drvce_492", Dt = "_empty_drvce_526", Ut = "_more_drvce_530", Ft = "_mapList_drvce_539", zt = "_mapRow_drvce_549", Vt = "_source_drvce_563", Ht = "_sourceName_drvce_568", Wt = "_mapArrow_drvce_584", Gt = "_targetCell_drvce_588", Kt = "_selectWrap_drvce_596", jt = "_confidence_drvce_601", Xt = "_score_drvce_610", qt = "_skipLabel_drvce_611", Yt = "_warn_drvce_612", Jt = "_manual_drvce_613", Zt = "_matching_drvce_614", Qt = "_meter_drvce_635", en = "_reviewBar_drvce_674", tn = "_filter_drvce_682", nn = "_filterOption_drvce_690", rn = "_filterPill_drvce_705", sn = "_filterLabel_drvce_715", an = "_fixButton_drvce_725", on = "_okIcon_drvce_761", cn = "_clean_drvce_765", ln = "_reviewTable_drvce_775", dn = "_rowNum_drvce_783", un = "_cell_drvce_790", pn = "_cellButton_drvce_804", mn = "_cellValue_drvce_817", hn = "_cellIcon_drvce_824", fn = "_cellOk_drvce_824", _n = "_cellMessage_drvce_836", vn = "_cellInput_drvce_845", gn = "_rowActions_drvce_864", yn = "_progressView_drvce_872", wn = "_doneView_drvce_873", bn = "_bigCount_drvce_881", kn = "_of_drvce_891", Nn = "_progressText_drvce_896", Sn = "_bar_drvce_900", xn = "_batch_drvce_918", Mn = "_doneMark_drvce_925", Cn = "_doneTitle_drvce_936", In = "_summary_drvce_946", Tn = "_doneActions_drvce_976", o = {
  frame: Je,
  srOnly: Ze,
  roll: Qe,
  rollDigit: et,
  rollStrip: tt,
  progress: nt,
  stepCount: rt,
  stepper: st,
  stepItem: at,
  connector: ot,
  stepButton: ct,
  stepMark: lt,
  stepFill: it,
  stepGlyph: dt,
  stepLabel: ut,
  viewport: pt,
  body: mt,
  leaving: ht,
  step: ft,
  stepHead: _t,
  foot: vt,
  ghost: gt,
  primary: yt,
  buttonText: wt,
  skipNote: bt,
  inline: kt,
  icon: Nt,
  drop: St,
  dropIcon: xt,
  dropTitle: Mt,
  dropText: Ct,
  link: It,
  error: Tt,
  fileCard: Lt,
  fileRow: Et,
  fileIcon: Rt,
  fileText: At,
  reading: $t,
  previewWrap: Pt,
  tableScroll: Ot,
  table: Bt,
  empty: Dt,
  more: Ut,
  mapList: Ft,
  mapRow: zt,
  source: Vt,
  sourceName: Ht,
  mapArrow: Wt,
  targetCell: Gt,
  selectWrap: Kt,
  confidence: jt,
  score: Xt,
  skipLabel: qt,
  warn: Yt,
  manual: Jt,
  matching: Zt,
  meter: Qt,
  reviewBar: en,
  filter: tn,
  filterOption: nn,
  filterPill: rn,
  filterLabel: sn,
  fixButton: an,
  okIcon: on,
  clean: cn,
  reviewTable: ln,
  rowNum: dn,
  cell: un,
  cellButton: pn,
  cellValue: mn,
  cellIcon: hn,
  cellOk: fn,
  cellMessage: _n,
  cellInput: vn,
  rowActions: gn,
  progressView: yn,
  doneView: wn,
  bigCount: bn,
  of: kn,
  progressText: Nn,
  bar: Sn,
  batch: xn,
  doneMark: Mn,
  doneTitle: Cn,
  summary: In,
  doneActions: Tn
}, Ln = Array.from({ length: 10 }, (e, n) => n);
function En({ digit: e, enter: n }) {
  const a = v(null);
  return R(() => {
    const r = a.current;
    if (!n || !r || B()) return;
    const i = r.offsetWidth, l = r.animate([{ width: "0px", opacity: 0 }, { width: `${i}px`, opacity: 1 }], { duration: 440, easing: q });
    return () => l.cancel();
  }, []), /* @__PURE__ */ t("span", { ref: a, className: o.rollDigit, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: o.rollStrip, style: { transform: `translateY(-${e * 10}%)` }, children: Ln.map((r) => /* @__PURE__ */ t("span", { children: r }, r)) }) });
}
function O({ value: e, countUp: n = !1 }) {
  const [a, r] = E(n ? 0 : e), i = v(!1), l = v(0);
  H(() => {
    const d = requestAnimationFrame(() => r(e));
    return () => cancelAnimationFrame(d);
  }, [e]);
  const c = String(Math.max(0, Math.round(a))).split("").map(Number), s = i.current ? l.current : c.length;
  return H(() => {
    i.current = !0, l.current = c.length;
  }), /* @__PURE__ */ u("span", { className: o.roll, children: [
    c.map((d, p) => {
      const m = c.length - 1 - p;
      return /* @__PURE__ */ t(En, { digit: d, enter: m >= s }, m);
    }),
    /* @__PURE__ */ t("span", { className: o.srOnly, children: e })
  ] });
}
const Rn = 400, An = 250;
function $n({ records: e, batchSize: n, noun: a, result: r, tally: i, onImportBatch: l, onFinished: c, onCancel: s, onDownload: d, onRestart: p }) {
  const m = e.length, k = Math.max(1, Math.floor(n)), w = Math.max(1, Math.ceil(m / k)), [N, C] = E(0), [S, A] = E(1), b = v({ onImportBatch: l, onFinished: c, tally: i });
  b.current = { onImportBatch: l, onFinished: c, tally: i }, H(() => {
    if (r) return;
    let M = !1;
    const g = setTimeout(async () => {
      for (let x = 0; x < w; x++) {
        const L = e.slice(x * k, (x + 1) * k);
        A(x + 1);
        const { onImportBatch: $ } = b.current;
        if ($ ? await $(L) : await new Promise((U) => setTimeout(U, Rn)), M) return;
        C(Math.min(m, (x + 1) * k));
      }
      await new Promise((x) => setTimeout(x, An)), M || b.current.onFinished(b.current.tally(e));
    });
    return () => {
      M = !0, clearTimeout(g);
    };
  }, []);
  const f = v(null), _ = j(!r, f, { to: { opacity: 0 }, pop: !0, duration: 300, easing: D });
  return /* @__PURE__ */ u("div", { className: o.step, children: [
    _ && /* @__PURE__ */ u("div", { ref: f, className: o.progressView, children: [
      /* @__PURE__ */ u("p", { className: o.bigCount, "aria-live": "polite", children: [
        /* @__PURE__ */ t(O, { value: N }),
        /* @__PURE__ */ u("span", { className: o.of, children: [
          " of ",
          m
        ] })
      ] }),
      /* @__PURE__ */ u("p", { className: o.progressText, children: [
        "Importing ",
        a[1]
      ] }),
      /* @__PURE__ */ t("div", { className: o.bar, role: "progressbar", "aria-valuemin": 0, "aria-valuemax": m, "aria-valuenow": N, "aria-label": "Import progress", children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${m ? N / m : 1})` } }) }),
      /* @__PURE__ */ u("p", { className: o.batch, children: [
        "Batch ",
        S,
        " of ",
        w
      ] }),
      /* @__PURE__ */ t("button", { type: "button", className: o.ghost, onClick: s, children: "Cancel" })
    ] }),
    r && /* @__PURE__ */ t(Pn, { result: r, noun: a, onDownload: d, onRestart: p })
  ] });
}
function Pn({ result: e, noun: n, onDownload: a, onRestart: r }) {
  const i = v(null), l = v(null), [c, s] = E(!1);
  R(() => {
    P(i.current, { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" }, { duration: 520, easing: D }), P(l.current, { strokeDashoffset: 1 }, { duration: 500, delay: 120, easing: D });
  }, []);
  const d = e.created + e.updated;
  return /* @__PURE__ */ u("div", { ref: i, className: o.doneView, children: [
    /* @__PURE__ */ t("span", { className: o.doneMark, "aria-hidden": "true", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "24", height: "24", children: /* @__PURE__ */ t("path", { ref: l, d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) }) }),
    /* @__PURE__ */ u("h2", { className: o.doneTitle, children: [
      /* @__PURE__ */ t(O, { value: d, countUp: !0 }),
      " ",
      d === 1 ? n[0] : n[1],
      " imported"
    ] }),
    /* @__PURE__ */ t("dl", { className: o.summary, children: [
      ["Created", e.created],
      ["Updated", e.updated],
      ["Skipped", e.skipped]
    ].map(([p, m]) => /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ t("dt", { children: p }),
      /* @__PURE__ */ t("dd", { children: /* @__PURE__ */ t(O, { value: m, countUp: !0 }) })
    ] }, p)) }),
    /* @__PURE__ */ u("div", { className: o.doneActions, children: [
      e.skipped > 0 && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: o.ghost,
          onClick: () => {
            a(), s(!0);
          },
          children: /* @__PURE__ */ u("span", { className: o.inline, children: [
            c ? /* @__PURE__ */ t(X, { size: 15 }) : /* @__PURE__ */ t(Xe, {}),
            " ",
            c ? "Saved skipped rows" : "Skipped rows CSV"
          ] }, c ? "saved" : "csv")
        }
      ),
      /* @__PURE__ */ u("button", { type: "button", className: o.primary, onClick: r, children: [
        /* @__PURE__ */ t(qe, {}),
        " Import another file"
      ] })
    ] })
  ] });
}
const On = 5e3, Bn = "That file has no header row or no data. Export it as CSV with column names in the first row.", Dn = "That file has more than 5,000 rows. Split it into smaller files and import them one at a time.";
function Un(e) {
  const n = [];
  let a = [], r = "", i = !1;
  const l = e.replace(/^﻿/, "");
  for (let c = 0; c < l.length; c++) {
    const s = l[c];
    i ? s === '"' && l[c + 1] === '"' ? (r += '"', c++) : s === '"' ? i = !1 : r += s : s === '"' ? i = !0 : s === "," ? (a.push(r), r = "") : s === `
` || s === "\r" ? (s === "\r" && l[c + 1] === `
` && c++, a.push(r), n.push(a), a = [], r = "") : r += s;
  }
  return (r || a.length) && (a.push(r), n.push(a)), n.filter((c) => c.some((s) => s.trim() !== ""));
}
function Fn(e, n, a) {
  const [r, ...i] = Un(a);
  if (!r || r.length < 2 || !i.length) return Bn;
  if (i.length > On) return Dn;
  const l = r.map((s) => s.trim()), c = i.map((s) => l.map((d, p) => s[p] ?? ""));
  return { name: e, size: n, headers: l, rows: c };
}
const zn = (e) => `${(e / 1024).toFixed(1)} KB`, ae = (e) => e.toLowerCase().replace(/[-_.]/g, "").replace(/\s+/g, " ").trim(), Vn = (e) => e >= 0.9 ? "Exact" : e >= 0.75 ? "Likely" : "Check";
function Hn(e, n, a) {
  const r = ae(e);
  if (!r) return 0;
  const i = a.exact.map(ae), l = (a.synonyms ?? []).map(ae);
  if (i.includes(r)) return 0.99;
  if (l.includes(r)) {
    const c = n.filter((d) => d.trim()), s = a.sniff ? c.filter((d) => a.sniff(d)).length : 0;
    return c.length && s / c.length >= 0.6 ? 0.95 : 0.88;
  }
  return r.length >= 3 && [...i, ...l].some((c) => c.includes(r) || r.includes(c)) ? 0.64 : 0;
}
function Wn(e, n) {
  const a = [];
  e.headers.forEach((l, c) => {
    const s = e.rows.map((d) => d[c]);
    n.forEach((d, p) => {
      const m = Hn(l, s, d);
      m > 0 && a.push({ col: c, t: p, score: m });
    });
  }), a.sort((l, c) => c.score - l.score || l.col - c.col || l.t - c.t);
  const r = e.headers.map(() => ({ target: null, match: { kind: "none" } })), i = /* @__PURE__ */ new Set();
  for (const { col: l, t: c, score: s } of a)
    r[l].target !== null || i.has(c) || (i.add(c), r[l] = { target: n[c].key, match: { kind: "auto", score: s, level: Vn(s) } });
  return r;
}
const Gn = (e, n) => e.rows.map((a) => a[n]).filter((a) => a.trim()).slice(0, 2).join(", "), Z = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, Kn = /^\+?[\d\s().-]+$/, ke = (e) => e.replace(/\D/g, "").length, Ne = (e) => Kn.test(e.trim()) && ke(e) >= 7 && ke(e) <= 15, Se = [
  "Australia",
  "Brazil",
  "Canada",
  "France",
  "Germany",
  "India",
  "Ireland",
  "Italy",
  "Japan",
  "Mexico",
  "Netherlands",
  "Portugal",
  "Spain",
  "Sweden",
  "Switzerland",
  "United Kingdom",
  "United States"
], jn = {
  us: "United States",
  usa: "United States",
  "united states of america": "United States",
  uk: "United Kingdom",
  gb: "United Kingdom",
  "great britain": "United Kingdom",
  deutschland: "Germany",
  de: "Germany",
  espana: "Spain",
  españa: "Spain",
  italia: "Italy",
  nippon: "Japan"
}, oe = (e) => jn[e.trim().toLowerCase().replace(/\./g, "")] ?? null, Re = ["Free", "Pro", "Business"], xe = (e) => Re.find((n) => n.toLowerCase() === e.trim().toLowerCase()) ?? null, Xn = [
  {
    key: "name",
    label: "Full name",
    required: !0,
    exact: ["name", "full name"],
    synonyms: ["contact", "contact name", "person"],
    validate: (e) => e.trim() ? null : "Name is missing"
  },
  {
    key: "email",
    label: "Email",
    required: !0,
    exact: ["email", "email address"],
    synonyms: ["mail", "work email", "contact email"],
    validate: (e) => e.trim() ? e !== e.trim().toLowerCase() && Z.test(e.trim().toLowerCase()) ? "Has spaces or capitals" : Z.test(e) ? null : "Not a valid email" : "Email is missing",
    fix: (e) => Z.test(e.trim().toLowerCase()) ? e.trim().toLowerCase() : null,
    sniff: (e) => Z.test(e.trim().toLowerCase())
  },
  {
    key: "company",
    label: "Company",
    exact: ["company", "company name"],
    synonyms: ["org", "organization", "employer", "account"]
  },
  {
    key: "title",
    label: "Job title",
    exact: ["job title", "role"],
    synonyms: ["position", "job role"]
  },
  {
    key: "phone",
    label: "Phone",
    exact: ["phone", "phone number"],
    synonyms: ["mobile", "cell", "telephone"],
    validate: (e) => !e.trim() || Ne(e) ? null : "Not a phone number",
    sniff: Ne
  },
  {
    key: "country",
    label: "Country",
    exact: ["country"],
    synonyms: ["country name"],
    validate: (e) => !e.trim() || Se.includes(e) ? null : oe(e) ? "Use the full country name" : "Unknown country",
    fix: oe,
    sniff: (e) => Se.includes(e) || oe(e) !== null
  },
  {
    key: "plan",
    label: "Plan",
    exact: ["plan"],
    synonyms: ["tier", "plan tier", "subscription"],
    validate: (e) => !e.trim() || Re.includes(e) ? null : xe(e) ? "Plan names are capitalized" : "Use Free, Pro, or Business",
    fix: xe
  }
], qn = /* @__PURE__ */ new Set(["olivia@lumen.io", "d.kim@parcel.dev", "ava@brightline.co", "nathan@kestrel.ai"]), Yn = "contacts-september.csv", Me = `Name,E-mail address,Org,Title,Mobile,Country,Plan tier,Notes
Emma Collins,emma@northwind.studio,Northwind Studio,Product designer,+49 30 1234 5678,Germany,Business,Renewal in March
Olivia Bennett,olivia@lumen.io,Lumen,Platform engineer,+1 415 555 0142,United States,Pro,
Priya Shah,priya.shah@@lumen.io,Lumen,Data lead,+1 415 555 0178,United States,Pro,Asked about SSO
Daniel Kim,d.kim@parcel.dev,Parcel,Backend engineer,+81 3 5550 0199,Japan,Free,
Sofia Ramirez,sofia@alto.es,Alto,Operations lead,+34 91 555 0101,Spain,Pro,
Ryan Sullivan,ryan@fieldwork.io,Fieldwork,Account executive,+1 646 555 0110,United States,Business,Champion
Marco Rossi," Marco.Rossi@Fieldwork.IT ",Fieldwork,Sales engineer,+39 02 555 0133,Italy,Pro,
Hannah Walsh,hannah@brightline.co,Brightline,Customer success,+44 20 5550 1234,United Kingdom,Pro,
,chloe@brightline.co,Brightline,Data analyst,+44 20 5550 9876,United Kingdom,Free,Name missing in CRM
Ava Mitchell,ava@brightline.co,Brightline,Marketing manager,+44 20 5550 4567,United Kingdom,Business,
Jordan Reyes,jordan@kestrel.ai,Kestrel,Support specialist,+1 512 555 0166,USA,Pro,
Mateo Alvarez,mateo@alto.es,Alto,Mobile engineer,+34 93 555 0122,Spain,Free,
Tyler Hayes,tyler@kestrel.ai,Kestrel,Sales lead,call me,United States,Pro,Prefers email
Andre Williams,andre@parcel.dev,Parcel,Finance partner,+1 312 555 0188,United States,"pro ",
Nathan Cole,nathan@kestrel.ai,Kestrel,Engineering manager,+1 512 555 0144,United States,Business,
Diane Foster,diane@lumen.io,Lumen,Chief operating officer,+1 415 555 0111,United States,Business,Exec sponsor
Hana Sato,hana.sato@kumo,Kumo,Designer,+81 3 5550 1212,Japan,Pro,
Lukas Weber,lukas@feld.de,Feld,Frontend engineer,+49 89 5550 2211,Germany,Free,
Chloe Martin,chloe@maison.fr,Maison,Product manager,+33 1 5550 3344,France,Pro,
Oliver Grant,oliver@harbor.co.uk,Harbor,Head of data,+44 161 555 0100,U.K.,Business,
Leo Park,LEO@NORTHWIND.STUDIO,Northwind Studio,Engineer,+49 30 1234 9999,Germany,Pro,
Isabel Costa,isabel@praia.pt,Praia,Founder,+351 21 555 0123,Portugal,Business,
`;
function de(e, n) {
  const a = e?.validate?.(n) ?? null;
  if (!a) return null;
  const r = e?.fix?.(n) ?? null;
  return { message: a, fix: r !== null && r !== n && !e?.validate?.(r) ? r : null };
}
const Jn = (e) => /[",\n\r]/.test(e) || e !== e.trim() ? `"${e.replace(/"/g, '""')}"` : e, Zn = (e, n) => [e, ...n].map((a) => a.map(Jn).join(",")).join(`
`) + `
`, Qn = "_field_et8cv_1", er = "_srOnly_et8cv_7", tr = "_trigger_et8cv_25", nr = "_valueText_et8cv_60", rr = "_chevron_et8cv_73", sr = "_content_et8cv_87", ar = "_viewport_et8cv_125", or = "_item_et8cv_133", cr = "_indicator_et8cv_154", z = {
  field: Qn,
  srOnly: er,
  trigger: tr,
  valueText: nr,
  chevron: rr,
  content: sr,
  viewport: ar,
  item: or,
  indicator: cr
}, lr = "_tokens_1b4uw_2", Ae = {
  tokens: lr
}, ce = 4, Q = 8;
function ir(e, n, a) {
  R(() => {
    const r = n.current, i = a.current;
    if (!e || !r || !i) return;
    const l = () => {
      const c = i.getBoundingClientRect(), s = r.offsetHeight, d = c.bottom + ce, p = d + s <= innerHeight - Q || c.top - ce - s < Q ? "bottom" : "top";
      r.style.left = `${Math.max(Q, Math.min(c.left, innerWidth - r.offsetWidth - Q))}px`, r.style.top = `${p === "bottom" ? d : c.top - ce - s}px`, r.style.minWidth = `${c.width}px`, r.dataset.side = p;
    };
    return l(), addEventListener("resize", l), addEventListener("scroll", l, !0), () => {
      removeEventListener("resize", l), removeEventListener("scroll", l, !0);
    };
  }, [e, n, a]);
}
function dr({ label: e, value: n, options: a, onValueChange: r, className: i }) {
  const l = le(), c = le(), [s, d] = E(!1), [p, m] = E(0), k = v(null), w = v(null), N = v(null), C = v({ text: "", at: 0 }), S = a.find((g) => g.value === n) ?? a[0];
  ir(s, w, k), R(() => {
    s && w.current?.querySelectorAll("[role=option]")[p]?.focus({ preventScroll: !0 });
  }, [s, p]), H(() => {
    if (!s) return;
    const g = (x) => {
      const L = x.target;
      w.current?.contains(L) || k.current?.contains(L) || d(!1);
    };
    return document.addEventListener("pointerdown", g), () => document.removeEventListener("pointerdown", g);
  }, [s]);
  const A = v(!0);
  R(() => {
    if (A.current) {
      A.current = !1;
      return;
    }
    P(N.current, { opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" }, { duration: 300 });
  }, [n]);
  const b = () => {
    m(Math.max(0, a.findIndex((g) => g.value === n))), d(!0);
  }, f = () => {
    d(!1), k.current?.focus();
  }, _ = (g) => {
    const x = a[g];
    x && x.value !== n && r(x.value), f();
  }, M = (g) => {
    const L = {
      ArrowDown: () => m(($) => Math.min(a.length - 1, $ + 1)),
      ArrowUp: () => m(($) => Math.max(0, $ - 1)),
      Home: () => m(0),
      End: () => m(a.length - 1),
      Enter: () => _(p),
      " ": () => _(p),
      Escape: () => f(),
      Tab: () => {
      }
    }[g.key];
    if (L) {
      g.preventDefault(), g.stopPropagation(), L();
      return;
    }
    if (g.key.length === 1 && !g.metaKey && !g.ctrlKey && !g.altKey) {
      const $ = performance.now(), U = C.current;
      U.text = ($ - U.at < 700 ? U.text : "") + g.key.toLowerCase(), U.at = $;
      const W = a.findIndex((G) => G.label.toLowerCase().startsWith(U.text));
      W >= 0 && m(W);
    }
  };
  return /* @__PURE__ */ u("div", { className: z.field, children: [
    /* @__PURE__ */ t("label", { htmlFor: l, children: e }),
    /* @__PURE__ */ u(
      "button",
      {
        ref: k,
        id: l,
        type: "button",
        role: "combobox",
        "aria-expanded": s,
        "aria-controls": s ? c : void 0,
        "aria-autocomplete": "none",
        "data-state": s ? "open" : "closed",
        className: `${z.trigger} ${i ?? ""}`,
        onClick: () => s ? d(!1) : b(),
        onKeyDown: (g) => {
          (g.key === "Enter" || g.key === " " || g.key === "ArrowDown" || g.key === "ArrowUp") && (g.preventDefault(), b());
        },
        children: [
          /* @__PURE__ */ t("span", { className: z.srOnly, children: /* @__PURE__ */ t("span", { style: { pointerEvents: "none" }, children: S?.label }) }),
          /* @__PURE__ */ t("span", { className: z.valueText, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: N, children: S?.label }) }),
          /* @__PURE__ */ t("span", { "aria-hidden": "true", className: z.chevron, children: /* @__PURE__ */ t(Ge, {}) })
        ]
      }
    ),
    s && He(
      /* @__PURE__ */ t(
        "div",
        {
          ref: w,
          id: c,
          role: "listbox",
          tabIndex: -1,
          "data-state": "open",
          "data-side": "bottom",
          className: `${Ae.tokens} ${z.content}`,
          onKeyDown: M,
          children: /* @__PURE__ */ t("div", { className: z.viewport, role: "presentation", children: a.map((g, x) => /* @__PURE__ */ u(
            "div",
            {
              role: "option",
              "aria-labelledby": `${c}-${x}`,
              "aria-selected": g.value === n && x === p,
              "data-state": g.value === n ? "checked" : "unchecked",
              "data-highlighted": x === p ? "" : void 0,
              tabIndex: -1,
              className: z.item,
              onPointerMove: () => x !== p && m(x),
              onClick: () => _(x),
              children: [
                /* @__PURE__ */ t("span", { id: `${c}-${x}`, children: g.label }),
                g.value === n && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: z.indicator, children: /* @__PURE__ */ t(X, { size: 16, stroke: 1.75 }) })
              ]
            },
            g.value
          )) })
        }
      ),
      document.body
    )
  ] });
}
const ur = 240, pr = 117;
function mr(e, n, a) {
  const r = n[e];
  if (r === null) return { kind: "skipped" };
  if (n.filter((l) => l === r).length > 1) return { kind: "twice" };
  const i = a[e];
  return i.target !== r || i.match.kind !== "auto" ? { kind: "manual" } : { kind: "auto", score: i.match.score, level: i.match.level };
}
function hr({ file: e, targets: n, auto: a, mapping: r, matched: i, onMatched: l, onMap: c, onBack: s, onNext: d }) {
  const p = e.headers.length, [m, k] = E(i || B() ? p : 0);
  H(() => {
    if (m >= p) {
      i || l();
      return;
    }
    const b = setTimeout(() => k((f) => f + 1), m === 0 ? ur : pr);
    return () => clearTimeout(b);
  }, [m, p, i, l]);
  const w = [{ value: "", label: "Do not import" }, ...n.map((b) => ({ value: b.key, label: b.required ? `${b.label} (required)` : b.label }))], N = r.filter((b, f) => b !== null && f < m).length, C = new Set(r.filter(Boolean)), S = r.some((b, f) => b !== null && r.indexOf(b) !== f), A = m >= p && !S && n.every((b) => !b.required || C.has(b.key));
  return /* @__PURE__ */ u("div", { className: o.step, children: [
    /* @__PURE__ */ u("div", { className: o.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Map columns" }),
      /* @__PURE__ */ u("p", { children: [
        /* @__PURE__ */ t(O, { value: N }),
        " of ",
        p,
        " columns matched"
      ] })
    ] }),
    /* @__PURE__ */ t("ul", { className: o.mapList, children: e.headers.map((b, f) => /* @__PURE__ */ u("li", { className: o.mapRow, "data-skip": r[f] === null || void 0, children: [
      /* @__PURE__ */ u("div", { className: o.source, children: [
        /* @__PURE__ */ t("span", { className: o.sourceName, children: b }),
        /* @__PURE__ */ t("small", { children: Gn(e, f) })
      ] }),
      /* @__PURE__ */ t(ie, { className: o.mapArrow }),
      /* @__PURE__ */ u("div", { className: o.targetCell, children: [
        /* @__PURE__ */ t("div", { className: o.selectWrap, children: /* @__PURE__ */ t(
          dr,
          {
            label: `Field for ${b}`,
            value: r[f] ?? "",
            options: w,
            className: o.mapSelect,
            onValueChange: (_) => c(f, _ || null)
          }
        ) }),
        /* @__PURE__ */ t(fr, { badge: f < m ? mr(f, r, a) : { kind: "matching" } })
      ] })
    ] }, f)) }),
    /* @__PURE__ */ u("div", { className: o.foot, children: [
      /* @__PURE__ */ u("button", { type: "button", className: o.ghost, onClick: s, children: [
        /* @__PURE__ */ t(Le, {}),
        " Back"
      ] }),
      /* @__PURE__ */ u("button", { type: "button", className: o.primary, disabled: !A, onClick: d, children: [
        "Review rows ",
        /* @__PURE__ */ t(ie, {})
      ] })
    ] })
  ] });
}
function fr({ badge: e }) {
  const n = v(null), a = j(e.kind === "matching", n, { to: { opacity: 0 }, duration: 260, easing: D });
  return /* @__PURE__ */ u("div", { className: o.confidence, children: [
    a && /* @__PURE__ */ t("span", { ref: n, className: o.matching, children: "Matching" }),
    e.kind === "auto" && /* @__PURE__ */ t(_r, { score: e.score, level: e.level }),
    e.kind === "skipped" && /* @__PURE__ */ t("span", { className: o.skipLabel, children: "Skipped" }),
    e.kind === "twice" && /* @__PURE__ */ t("span", { className: o.warn, children: "Used twice" }),
    e.kind === "manual" && /* @__PURE__ */ t("span", { className: o.manual, children: "Manual" })
  ] });
}
function _r({ score: e, level: n }) {
  const a = v(null), r = v(null);
  return R(() => {
    P(a.current, { opacity: 0, filter: "blur(3px)" }, { duration: 260, easing: D }), P(r.current, { transform: "scaleX(0)" }, { delay: 30 });
  }, []), /* @__PURE__ */ u("span", { ref: a, className: o.score, "data-level": n, children: [
    /* @__PURE__ */ t("span", { className: o.meter, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: r, style: { transform: `scaleX(${e})` } }) }),
    /* @__PURE__ */ t(O, { value: Math.round(e * 100) }),
    "%"
  ] });
}
const vr = 90, gr = 1e3, yr = 550, wr = 75, ue = 260, J = (e, n) => `${e}:${n}`;
function br({ values: e, mapping: n, targets: a, skipped: r, noun: i, onEdit: l, onSkip: c, onBack: s, onImport: d }) {
  const p = ye(
    () => n.flatMap((h, y) => {
      const I = a.find((T) => T.key === h);
      return I ? [{ col: y, target: I }] : [];
    }),
    [n, a]
  ), m = ye(
    () => e.map((h) => new Map(p.flatMap(({ col: y, target: I }) => {
      const T = de(I, h[y]);
      return T ? [[y, T]] : [];
    }))),
    [e, p]
  ), k = e.map((h, y) => y).filter((h) => !r.has(h)), w = k.filter((h) => m[h].size > 0), N = k.length - w.length, C = w.flatMap((h) => [...m[h]].filter(([, y]) => y.fix !== null).map(([y, I]) => ({ row: h, col: y, fix: I.fix }))), [S, A] = E("issues"), b = v(S);
  b.current = S;
  const [f, _] = E(!1), [M, g] = E(null), [x, L] = E(/* @__PURE__ */ new Set()), [$, U] = E(/* @__PURE__ */ new Set()), [W, G] = E(/* @__PURE__ */ new Set()), pe = v([]), ne = v(0);
  H(() => () => {
    pe.current.forEach(clearTimeout), clearTimeout(ne.current);
  }, []);
  const K = (h, y) => pe.current.push(window.setTimeout(y, h)), me = (h) => {
    L((y) => new Set(y).add(h)), K(gr, () => L((y) => {
      const I = new Set(y);
      return I.delete(h), I;
    }));
  }, [he, Oe] = E(w);
  if (he.join() !== w.join()) {
    const h = he.filter((y) => !w.includes(y) && !r.has(y));
    h.length && U((y) => /* @__PURE__ */ new Set([...y, ...h])), Oe(w);
  }
  H(() => {
    clearTimeout(ne.current), $.size && (ne.current = window.setTimeout(() => {
      const h = [...$].sort((I, T) => I - T);
      if (b.current === "all") {
        U(/* @__PURE__ */ new Set());
        return;
      }
      const y = B() ? 0 : wr;
      h.forEach((I, T) => K(T * y, () => G((V) => new Set(V).add(I)))), K((h.length - 1) * y + (B() ? 0 : ue), () => {
        U((I) => new Set([...I].filter((T) => !h.includes(T)))), G((I) => new Set([...I].filter((T) => !h.includes(T))));
      });
    }, yr));
  }, [$, e]);
  const Be = (h) => {
    c(h), G((y) => new Set(y).add(h)), K(B() ? 0 : ue, () => {
      G((y) => {
        const I = new Set(y);
        return I.delete(h), I;
      });
    });
  }, De = () => {
    if (f) return;
    const h = B() ? 0 : vr;
    _(!0), K(C.length * h, () => _(!1)), C.forEach(
      ({ row: y, col: I, fix: T }, V) => K(V * h, () => {
        l(y, I, T), me(J(y, I));
      })
    );
  }, Ue = (h, y, I) => {
    if (g(null), I === e[h][y]) return;
    const T = m[h].get(y);
    l(h, y, I);
    const V = p.find((se) => se.col === y)?.target;
    T && !de(V, I) && me(J(h, y));
  }, fe = (S === "issues" ? [.../* @__PURE__ */ new Set([...w, ...$, ...W])] : [.../* @__PURE__ */ new Set([...k, ...W])]).sort((h, y) => h - y), _e = v(null);
  Sr(_e, W);
  const ve = v(null), re = v(C.length);
  C.length && (re.current = C.length);
  const Fe = j(C.length > 0, ve, { from: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, to: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, duration: 340, easing: D }), Y = w.length;
  return /* @__PURE__ */ u("div", { className: o.step, children: [
    /* @__PURE__ */ u("div", { className: o.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Review" }),
      /* @__PURE__ */ t("p", { "aria-live": "polite", children: Y === 0 ? /* @__PURE__ */ u(ge, { children: [
        /* @__PURE__ */ t(X, { size: 14, className: o.okIcon }),
        " All ",
        /* @__PURE__ */ t(O, { value: N }),
        " rows are ready"
      ] }) : /* @__PURE__ */ u(ge, { children: [
        /* @__PURE__ */ t(O, { value: Y }),
        " ",
        Y === 1 ? "row needs" : "rows need",
        " attention · ",
        /* @__PURE__ */ t(O, { value: N }),
        " ready"
      ] }) })
    ] }),
    /* @__PURE__ */ u("div", { className: o.reviewBar, children: [
      /* @__PURE__ */ t(kr, { view: S, onView: A, issues: w.reduce((h, y) => h + m[y].size, 0), all: k.length }),
      Fe && /* @__PURE__ */ u("button", { ref: ve, type: "button", className: o.fixButton, onClick: De, disabled: f || C.length === 0, children: [
        /* @__PURE__ */ t(je, {}),
        " Fix ",
        /* @__PURE__ */ t(O, { value: re.current }),
        " formatting ",
        re.current === 1 ? "issue" : "issues"
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: o.tableScroll, role: "region", "aria-label": "Rows to review", tabIndex: 0, children: [
      /* @__PURE__ */ u("table", { className: `${o.table} ${o.reviewTable}`, children: [
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ u("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "col", className: o.rowNum, children: "Row" }),
          p.map(({ col: h, target: y }) => /* @__PURE__ */ t("th", { scope: "col", children: y.label }, h)),
          /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t("span", { className: o.srOnly, children: "Actions" }) })
        ] }) }),
        /* @__PURE__ */ t("tbody", { ref: _e, children: fe.map((h) => {
          const y = h + 2, I = m[h].size === 0 && !r.has(h);
          return /* @__PURE__ */ u("tr", { "data-row": h, "data-clean": S === "issues" && I || void 0, children: [
            /* @__PURE__ */ t("td", { className: o.rowNum, children: y }),
            p.map(({ col: T, target: V }) => /* @__PURE__ */ t(
              Nr,
              {
                label: V.label,
                line: y,
                value: e[h][T],
                issue: m[h].get(T) ?? null,
                glowing: x.has(J(h, T)),
                editing: M === J(h, T),
                onStart: () => g(J(h, T)),
                onCommit: (se) => Ue(h, T, se),
                onCancel: () => g(null)
              },
              T
            )),
            /* @__PURE__ */ t("td", { className: o.rowActions, children: /* @__PURE__ */ t("button", { type: "button", className: o.icon, "aria-label": `Skip row ${y}`, title: "Skip row", onClick: () => Be(h), children: /* @__PURE__ */ t(Ee, { size: 14 }) }) })
          ] }, h);
        }) })
      ] }),
      S === "issues" && fe.length === 0 && /* @__PURE__ */ u("p", { className: o.clean, children: [
        /* @__PURE__ */ t(X, { size: 15 }),
        " Nothing left to fix"
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: o.foot, children: [
      /* @__PURE__ */ u("button", { type: "button", className: o.ghost, onClick: s, children: [
        /* @__PURE__ */ t(Le, {}),
        " Back"
      ] }),
      /* @__PURE__ */ t("button", { type: "button", className: o.primary, disabled: N === 0, onClick: d, children: /* @__PURE__ */ u("span", { className: o.buttonText, children: [
        "Import ",
        /* @__PURE__ */ t(O, { value: N }),
        " ",
        N === 1 ? i[0] : i[1],
        Y > 0 && /* @__PURE__ */ u("span", { className: o.skipNote, children: [
          " ",
          "· skip ",
          /* @__PURE__ */ t(O, { value: Y })
        ] })
      ] }) })
    ] })
  ] });
}
function kr({ view: e, onView: n, issues: a, all: r }) {
  const i = v(null), l = v(null);
  R(() => {
    const s = i.current;
    if (!s) return;
    const d = s.getBoundingClientRect(), p = l.current;
    p && Math.abs(p.left - d.left) > 0.5 && P(s, { transformOrigin: "0 0", transform: `translateX(${p.left - d.left}px) scaleX(${p.width / d.width})` }), l.current = d;
  }, [e]);
  const c = (s, d, p) => /* @__PURE__ */ u("button", { type: "button", role: "radio", "aria-checked": e === s, className: o.filterOption, onClick: () => n(s), children: [
    e === s && /* @__PURE__ */ t("span", { ref: i, className: o.filterPill }),
    /* @__PURE__ */ u("span", { className: o.filterLabel, children: [
      d,
      " ",
      /* @__PURE__ */ t(O, { value: p })
    ] })
  ] });
  return /* @__PURE__ */ u("div", { className: o.filter, role: "radiogroup", "aria-label": "Rows", children: [
    c("issues", "Issues", a),
    c("all", "All rows", r)
  ] });
}
function Nr({ label: e, line: n, value: a, issue: r, glowing: i, editing: l, onStart: c, onCommit: s, onCancel: d }) {
  const p = v(null), m = v(null), k = v(!1), w = v(!1);
  R(() => {
    if (l) {
      k.current = !1;
      const S = p.current;
      S?.focus(), S?.setSelectionRange(S.value.length, S.value.length);
    } else w.current && (w.current = !1, m.current?.focus({ preventScroll: !0 }));
  }, [l]);
  const N = (S) => {
    k.current || (k.current = !0, w.current = document.activeElement === p.current, S ? s(p.current?.value ?? a) : d());
  }, C = (S) => {
    S.key === "Enter" ? (S.preventDefault(), N(!0)) : S.key === "Escape" && (S.preventDefault(), N(!1));
  };
  return /* @__PURE__ */ t("td", { className: o.cell, "data-issue": r ? "" : void 0, "data-fixed": i && !r || void 0, children: l ? /* @__PURE__ */ t("input", { ref: p, className: o.cellInput, "aria-label": `${e}, row ${n}`, defaultValue: a, onKeyDown: C, onBlur: () => N(!0) }) : /* @__PURE__ */ u("button", { ref: m, type: "button", className: o.cellButton, "aria-label": `Edit ${e}, row ${n}${r ? `, ${r.message}` : ""}`, onClick: c, children: [
    r ? /* @__PURE__ */ t(Ke, { className: o.cellIcon }) : i ? /* @__PURE__ */ t(X, { className: o.cellOk }) : null,
    /* @__PURE__ */ t("span", { className: o.cellValue, children: a.trim() ? a : /* @__PURE__ */ t("span", { className: o.empty, children: "Empty" }) }),
    r && /* @__PURE__ */ t("span", { className: o.cellMessage, children: r.message })
  ] }) });
}
function Sr(e, n) {
  const a = v(/* @__PURE__ */ new Map()), r = v(/* @__PURE__ */ new Set());
  R(() => {
    const i = e.current;
    if (!i) return;
    const l = /* @__PURE__ */ new Map(), c = a.current.size === 0;
    for (const s of i.querySelectorAll("tr[data-row]")) {
      const d = s.dataset.row, p = s.offsetTop;
      if (l.set(d, p), n.has(Number(d))) {
        !r.current.has(d) && !B() && (r.current.add(d), s.animate([{ transform: "translateX(24px)", opacity: 0 }], { duration: ue, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "forwards" }));
        continue;
      }
      r.current.delete(d);
      const m = a.current.get(d);
      if (m === void 0) {
        c || P(s, { opacity: 0 }, { duration: 260, easing: D });
        continue;
      }
      const k = new DOMMatrixReadOnly(getComputedStyle(s).transform).m42, w = m - p + k;
      if (!(Math.abs(w) < 0.5)) {
        for (const N of s.getAnimations()) N.cancel();
        B() || s.animate([{ transform: `translate3d(0, ${w}px, 0)` }, { transform: "none" }], { duration: 440, easing: q });
      }
    }
    for (const s of r.current) l.has(s) || r.current.delete(s);
    a.current = l;
  });
}
const xr = ["Upload", "Map columns", "Review", "Import"], Mr = { duration: 520, easing: D };
function Cr({ current: e, locked: n, onGo: a }) {
  const r = v(null), i = v(null);
  return R(() => {
    const l = r.current;
    if (!l) {
      i.current = null;
      return;
    }
    const c = l.getBoundingClientRect().left;
    i.current !== null && Math.abs(i.current - c) > 0.5 && P(l, { transform: `translateX(${i.current - c}px)` }, Mr), i.current = c;
  }, [e]), /* @__PURE__ */ u("div", { className: o.progress, children: [
    /* @__PURE__ */ u("p", { className: o.stepCount, "aria-hidden": "true", children: [
      "Step ",
      /* @__PURE__ */ t(O, { value: Math.min(e, 3) + 1 }),
      " of 4"
    ] }),
    /* @__PURE__ */ t("ol", { className: o.stepper, "aria-label": "Import steps", children: xr.map((l, c) => {
      const s = c < e ? "done" : c === e ? "current" : "todo";
      return /* @__PURE__ */ u("li", { className: o.stepItem, "data-state": s, children: [
        c > 0 && /* @__PURE__ */ t("span", { className: o.connector, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${c <= e ? 1 : 0})` } }) }),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: o.stepButton,
            disabled: s !== "done" || n,
            "aria-current": s === "current" ? "step" : void 0,
            "aria-label": `${l}, step ${c + 1} of 4${s === "done" ? ", done" : ""}`,
            onClick: () => a(c),
            children: [
              /* @__PURE__ */ u("span", { className: o.stepMark, "aria-hidden": "true", children: [
                s === "current" && /* @__PURE__ */ t("span", { ref: r, className: o.stepFill }),
                /* @__PURE__ */ t(Ir, { done: s === "done", n: c + 1 })
              ] }),
              /* @__PURE__ */ t("span", { className: o.stepLabel, "aria-hidden": "true", children: l })
            ]
          }
        )
      ] }, l);
    }) })
  ] });
}
function Ir({ done: e, n }) {
  const a = v(null), r = v(e);
  return R(() => {
    e && !r.current && P(a.current, { opacity: 0, transform: "scale(0.5)" }), r.current = e;
  }, [e]), /* @__PURE__ */ t("span", { ref: a, className: o.stepGlyph, children: e ? /* @__PURE__ */ t(X, { size: 13, stroke: 2.4 }) : n }, e ? "check" : "n");
}
const $e = 380, Tr = 5;
function Lr({ upload: e, onFile: n, onSample: a, onRemove: r, onNext: i }) {
  const l = `${le()}-file`, c = v(null), s = v(null), d = v(null), [p, m] = E(!1), k = e.kind === "empty", w = j(k, c, { from: { opacity: 0, transform: "scale(0.98)" }, to: { opacity: 0, transform: "scale(0.98)" }, pop: !0 }), N = j(!k, s, { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 0, transform: "translateY(-8px)" }, pop: !0 }), C = k ? e.error : null, S = j(C !== null, d, { from: { opacity: 0 }, to: { opacity: 0 }, duration: 200, easing: D }), A = v(C);
  C && (A.current = C);
  const b = v({ name: "", detail: "", file: null });
  if (e.kind === "reading" && (b.current = { name: e.name, detail: "Reading", file: null }), e.kind === "ready") {
    const _ = e.file;
    b.current = { name: _.name, detail: `${_.rows.length} rows · ${_.headers.length} columns · ${zn(_.size)}`, file: _ };
  }
  R(() => {
    be(c.current?.querySelector(`.${o.dropIcon}`), [{ transform: p ? "translateY(-4px)" : "none" }]), be(c.current, [{ transform: p ? "scale(1.01)" : "none" }]);
  }, [p]);
  const f = (_, M) => {
    _.preventDefault(), m(M);
  };
  return /* @__PURE__ */ u("div", { className: o.step, children: [
    /* @__PURE__ */ u("div", { className: o.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Upload a file" }),
      /* @__PURE__ */ t("p", { children: "A CSV with a header row. Up to 5,000 rows." })
    ] }),
    N && /* @__PURE__ */ u("div", { ref: s, className: o.fileCard, children: [
      /* @__PURE__ */ u("div", { className: o.fileRow, children: [
        /* @__PURE__ */ t(we, { size: 20, className: o.fileIcon }),
        /* @__PURE__ */ u("div", { className: o.fileText, children: [
          /* @__PURE__ */ t("span", { children: b.current.name }),
          /* @__PURE__ */ t("small", { children: b.current.detail })
        ] }),
        /* @__PURE__ */ t("button", { type: "button", className: o.icon, "aria-label": "Remove file", onClick: r, children: /* @__PURE__ */ t(Ee, {}) })
      ] }),
      e.kind === "reading" && /* @__PURE__ */ t(Er, {}),
      b.current.file && /* @__PURE__ */ t(Rr, { file: b.current.file })
    ] }),
    w && /* @__PURE__ */ u(
      "label",
      {
        ref: c,
        htmlFor: l,
        className: o.drop,
        "data-dragging": p || void 0,
        onDragEnter: (_) => f(_, !0),
        onDragOver: (_) => f(_, !0),
        onDragLeave: (_) => f(_, !1),
        onDrop: (_) => {
          f(_, !1);
          const M = _.dataTransfer.files[0];
          M && n(M);
        },
        children: [
          /* @__PURE__ */ t("span", { className: o.dropIcon, children: /* @__PURE__ */ t(We, {}) }),
          /* @__PURE__ */ t("span", { className: o.dropTitle, children: p ? "Drop to upload" : "Drop a CSV file here" }),
          /* @__PURE__ */ u("span", { className: o.dropText, children: [
            "or ",
            /* @__PURE__ */ t("span", { className: o.link, children: "choose a file" })
          ] }),
          /* @__PURE__ */ t(
            "input",
            {
              id: l,
              type: "file",
              accept: ".csv,text/csv",
              className: o.srOnly,
              onChange: (_) => {
                const M = _.target.files?.[0];
                _.target.value = "", M && n(M);
              }
            }
          )
        ]
      }
    ),
    S && /* @__PURE__ */ t("p", { ref: d, className: o.error, role: "alert", children: A.current }),
    /* @__PURE__ */ u("div", { className: o.foot, children: [
      k ? /* @__PURE__ */ u("button", { type: "button", className: o.ghost, onClick: a, children: [
        /* @__PURE__ */ t(we, {}),
        " Use sample file"
      ] }) : /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ u("button", { type: "button", className: o.primary, disabled: e.kind !== "ready", onClick: i, children: [
        "Map columns ",
        /* @__PURE__ */ t(ie, {})
      ] })
    ] })
  ] });
}
function Er() {
  const e = v(null);
  return R(() => {
    P(e.current, { transform: "scaleX(0)" }, { duration: $e, easing: D });
  }, []), /* @__PURE__ */ t("div", { className: o.reading, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: e }) });
}
function Rr({ file: e }) {
  const n = v(null);
  R(() => {
    P(n.current, { opacity: 0 }, { duration: 160, easing: D }), n.current?.querySelectorAll("tbody tr").forEach((r, i) => P(r, { opacity: 0, transform: "translateY(6px)" }, { delay: 30 + i * 35 }));
  }, []);
  const a = e.rows.slice(0, Tr);
  return /* @__PURE__ */ u("div", { ref: n, className: o.previewWrap, children: [
    /* @__PURE__ */ t("div", { className: o.tableScroll, tabIndex: 0, role: "region", "aria-label": "File preview", children: /* @__PURE__ */ u("table", { className: o.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: e.headers.map((r, i) => /* @__PURE__ */ t("th", { scope: "col", children: r }, i)) }) }),
      /* @__PURE__ */ t("tbody", { children: a.map((r, i) => /* @__PURE__ */ t("tr", { children: r.map((l, c) => /* @__PURE__ */ t("td", { children: l.trim() ? l : /* @__PURE__ */ t("span", { className: o.empty, children: "Empty" }) }, c)) }, i)) })
    ] }) }),
    /* @__PURE__ */ u("p", { className: o.more, children: [
      "Showing ",
      a.length,
      " of ",
      e.rows.length,
      " rows"
    ] })
  ] });
}
const Ce = { duration: 520, easing: D }, Ie = 28;
function Ar({ stepKey: e, dir: n, children: a }) {
  const [r, i] = E(e), [l, c] = E([]), s = v(a);
  r !== e ? (c((w) => [...w.filter((N) => N.key !== e), { key: r, node: s.current, dir: n }]), i(e)) : s.current = a;
  const d = v(null), p = v(null), m = v(null), k = v(!1);
  return R(() => {
    const w = d.current, N = p.current;
    if (!w || !N) return;
    const C = () => {
      const A = Math.round(N.getBoundingClientRect().height), b = w.getBoundingClientRect().height;
      if (m.current?.cancel(), w.style.height = `${A}px`, !k.current || B() || Math.abs(b - A) < 1) {
        k.current = !0;
        return;
      }
      m.current = w.animate([{ height: `${b}px` }, { height: `${A}px` }], { duration: te, easing: q });
    };
    C();
    const S = new ResizeObserver(C);
    return S.observe(N), () => S.disconnect();
  }, [r]), /* @__PURE__ */ t("div", { ref: d, className: o.viewport, children: /* @__PURE__ */ u("div", { className: o.body, children: [
    l.map((w) => /* @__PURE__ */ t(Te, { dir: w.dir, leaving: !0, onGone: () => c((N) => N.filter((C) => C.key !== w.key)), children: w.node }, w.key)),
    /* @__PURE__ */ t(Te, { dir: n, paneRef: p, animateIn: l.length > 0, children: a }, r)
  ] }) });
}
function Te({
  dir: e,
  leaving: n = !1,
  animateIn: a = !1,
  paneRef: r,
  onGone: i,
  children: l
}) {
  const c = v(null), s = r ?? c, [d] = E(a);
  return R(() => {
    d && P(s.current, { opacity: 0, filter: "blur(4px)", transform: `translateX(${Ie * e}px)` }, Ce);
  }, []), R(() => {
    const p = s.current;
    if (!n || !p) return;
    if (B()) {
      i?.();
      return;
    }
    const m = p.animate([{ opacity: 0, filter: "blur(4px)", transform: `translateX(${-Ie * e}px)` }], { ...Ce, fill: "forwards" });
    return m.finished.then(() => i?.(), () => {
    }), () => m.cancel();
  }, [n]), /* @__PURE__ */ t("div", { ref: s, className: n ? o.leaving : void 0, inert: n || void 0, children: l });
}
const ee = ["upload", "map", "review", "import"], Pe = {
  step: "upload",
  dir: 1,
  upload: { kind: "empty", error: null },
  auto: [],
  mapping: [],
  matched: !1,
  values: [],
  skipped: /* @__PURE__ */ new Set(),
  result: null
};
function $r(e, n) {
  switch (n.type) {
    case "read":
      return { ...e, upload: { kind: "reading", name: n.name, size: n.size } };
    case "loaded": {
      const a = Wn(n.file, n.targets);
      return {
        ...e,
        upload: { kind: "ready", file: n.file },
        auto: a,
        mapping: a.map((r) => r.target),
        matched: !1,
        values: n.file.rows.map((r) => [...r]),
        skipped: /* @__PURE__ */ new Set()
      };
    }
    case "failed":
      return { ...e, upload: { kind: "empty", error: n.message } };
    case "remove":
      return { ...e, upload: { kind: "empty", error: null } };
    case "go": {
      const a = ee.indexOf(n.step) >= ee.indexOf(e.step) ? 1 : -1;
      return { ...e, step: n.step, dir: a };
    }
    case "matched":
      return { ...e, matched: !0 };
    case "map":
      return { ...e, mapping: e.mapping.map((a, r) => r === n.col ? n.target : a) };
    case "edit":
      return { ...e, values: e.values.map((a, r) => r === n.row ? a.map((i, l) => l === n.col ? n.value : i) : a) };
    case "skip":
      return { ...e, skipped: new Set(e.skipped).add(n.row) };
    case "finished":
      return { ...e, result: n.result };
    case "restart":
      return { ...Pe, dir: -1 };
  }
}
function Dr({
  targets: e = Xn,
  existingEmails: n = qn,
  onImportBatch: a,
  onComplete: r,
  batchSize: i = 5,
  noun: l = ["contact", "contacts"],
  className: c
}) {
  const [s, d] = ze($r, Pe), p = v(0), m = s.upload.kind === "ready" ? s.upload.file : null, k = (f, _, M) => {
    const g = ++p.current;
    d({ type: "read", name: f, size: _ });
    const x = performance.now();
    M.then((L) => Fn(f, _, L)).catch(() => "That file could not be read. Try exporting it again as CSV.").then(async (L) => {
      await new Promise(($) => setTimeout($, Math.max(0, $e - (performance.now() - x)))), g === p.current && d(typeof L == "string" ? { type: "failed", message: L } : { type: "loaded", file: L, targets: e });
    });
  }, w = Ve(() => d({ type: "matched" }), []), N = () => {
    const f = s.mapping.flatMap((M, g) => {
      const x = e.find((L) => L.key === M);
      return x ? [{ col: g, target: x }] : [];
    }), _ = s.values.map((M, g) => !s.skipped.has(g) && f.every(({ col: x, target: L }) => !de(L, M[x])));
    return {
      records: s.values.filter((M, g) => _[g]).map((M) => Object.fromEntries(f.map(({ col: g, target: x }) => [x.key, M[g].trim()]))),
      skippedRows: s.values.filter((M, g) => !_[g])
    };
  }, C = (f) => {
    const _ = f.filter((M) => M.email !== void 0 && n.has(M.email.toLowerCase())).length;
    return { created: f.length - _, updated: _, skipped: s.values.length - f.length };
  }, S = () => {
    if (!m) return;
    const f = new Blob([Zn(m.headers, N().skippedRows)], { type: "text/csv" }), _ = document.createElement("a");
    _.href = URL.createObjectURL(f), _.download = m.name.replace(/\.csv$/i, "") + "-skipped.csv", _.click(), setTimeout(() => URL.revokeObjectURL(_.href), 1e3);
  }, A = s.result ? 4 : ee.indexOf(s.step), b = (() => {
    switch (s.step) {
      case "upload":
        return /* @__PURE__ */ t(
          Lr,
          {
            upload: s.upload,
            onFile: (f) => k(f.name, f.size, f.text()),
            onSample: () => k(Yn, new Blob([Me]).size, Promise.resolve(Me)),
            onRemove: () => {
              p.current++, d({ type: "remove" });
            },
            onNext: () => d({ type: "go", step: "map" })
          }
        );
      case "map":
        return m && /* @__PURE__ */ t(
          hr,
          {
            file: m,
            targets: e,
            auto: s.auto,
            mapping: s.mapping,
            matched: s.matched,
            onMatched: w,
            onMap: (f, _) => d({ type: "map", col: f, target: _ }),
            onBack: () => d({ type: "go", step: "upload" }),
            onNext: () => d({ type: "go", step: "review" })
          }
        );
      case "review":
        return m && /* @__PURE__ */ t(
          br,
          {
            file: m,
            values: s.values,
            mapping: s.mapping,
            targets: e,
            skipped: s.skipped,
            noun: l,
            onEdit: (f, _, M) => d({ type: "edit", row: f, col: _, value: M }),
            onSkip: (f) => d({ type: "skip", row: f }),
            onBack: () => d({ type: "go", step: "map" }),
            onImport: () => d({ type: "go", step: "import" })
          }
        );
      case "import":
        return /* @__PURE__ */ t(
          $n,
          {
            records: N().records,
            batchSize: i,
            noun: l,
            result: s.result,
            tally: C,
            onImportBatch: a,
            onFinished: (f) => {
              d({ type: "finished", result: f }), r?.(f);
            },
            onCancel: () => d({ type: "go", step: "review" }),
            onDownload: S,
            onRestart: () => d({ type: "restart" })
          }
        );
    }
  })();
  return /* @__PURE__ */ u("div", { className: `${Ae.tokens} ${o.frame} ${c ?? ""}`, "data-iw-root": "", children: [
    /* @__PURE__ */ t(Cr, { current: A, locked: s.step === "import", onGo: (f) => d({ type: "go", step: ee[f] }) }),
    /* @__PURE__ */ t(Ar, { stepKey: s.step, dir: s.dir, children: b })
  ] });
}
export {
  Dr as ImportWizard
};
