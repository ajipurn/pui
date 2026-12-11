import "./import-wizard.css";
import { jsxs as l, jsx as t, Fragment as me } from "react/jsx-runtime";
import { useState as R, useRef as _, useLayoutEffect as z, useEffect as q, useMemo as he, useId as Ae, useReducer as Ee, useCallback as $e } from "react";
import { Button as V, IconButton as we } from "./button.js";
import { p as B } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { Select as Le } from "./select.js";
import { SegmentedControl as ze } from "./segmented-control.js";
function W({ size: e, stroke: n = 2, className: r, children: s }) {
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
      className: r,
      "aria-hidden": "true",
      children: s
    }
  );
}
const Be = ({ size: e = 20, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M12 3v12" }),
  /* @__PURE__ */ t("path", { d: "m17 8-5-5-5 5" }),
  /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" })
] }), fe = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
  /* @__PURE__ */ t("path", { d: "M8 13h2" }),
  /* @__PURE__ */ t("path", { d: "M14 13h2" }),
  /* @__PURE__ */ t("path", { d: "M8 17h2" }),
  /* @__PURE__ */ t("path", { d: "M14 17h2" })
] }), ae = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), ve = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m12 19-7-7 7-7" }),
  /* @__PURE__ */ t("path", { d: "M19 12H5" })
] }), ke = ({ size: e = 16, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), Q = ({ size: e = 13, ...n }) => /* @__PURE__ */ t(W, { size: e, ...n, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), Oe = ({ size: e = 13, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), De = ({ size: e = 14, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" }),
  /* @__PURE__ */ t("path", { d: "m14 7 3 3" }),
  /* @__PURE__ */ t("path", { d: "M5 6v4" }),
  /* @__PURE__ */ t("path", { d: "M19 14v4" }),
  /* @__PURE__ */ t("path", { d: "M10 2v2" }),
  /* @__PURE__ */ t("path", { d: "M7 8H3" }),
  /* @__PURE__ */ t("path", { d: "M21 16h-4" }),
  /* @__PURE__ */ t("path", { d: "M11 3H9" })
] }), Ve = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M12 15V3" }),
  /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ t("path", { d: "m7 10 5 5 5-5" })
] }), Ne = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), Y = "linear(0 0%, 0.0213 2.78%, 0.0739 5.56%, 0.1443 8.33%, 0.2235 11.11%, 0.305 13.89%, 0.3849 16.67%, 0.4606 19.44%, 0.5305 22.22%, 0.594 25%, 0.6508 27.78%, 0.7011 30.56%, 0.7452 33.33%, 0.7836 36.11%, 0.8168 38.89%, 0.8454 41.67%, 0.8699 44.44%, 0.8907 47.22%, 0.9084 50%, 0.9234 52.78%, 0.9361 55.56%, 0.9467 58.33%, 0.9557 61.11%, 0.9632 63.89%, 0.9694 66.67%, 0.9747 69.44%, 0.979 72.22%, 0.9826 75%, 0.9857 77.78%, 0.9882 80.56%, 0.9902 83.33%, 0.992 86.11%, 0.9934 88.89%, 0.9946 91.67%, 0.9955 94.44%, 0.9963 97.22%, 1 100%)", te = 440, O = "cubic-bezier(0.22, 1, 0.36, 1)";
function ye(e, n, { duration: r = te, delay: s = 0, easing: d = Y } = {}) {
  if (!e) return null;
  const c = n[n.length - 1], o = () => {
    const u = e.style;
    for (const [i, h] of Object.entries(c)) i !== "offset" && i !== "easing" && i !== "composite" && u.setProperty(i.replace(/[A-Z]/g, (w) => `-${w.toLowerCase()}`), String(h));
  };
  if (B())
    return o(), null;
  const p = e.animate(n, { duration: r, delay: s, easing: d, fill: "both" });
  return p.finished.then(
    () => {
      o(), p.cancel();
    },
    () => {
    }
  ), p;
}
function D(e, n, { duration: r = te, delay: s = 0, easing: d = Y } = {}) {
  return !e || B() ? null : e.animate([{ ...n, offset: 0 }], { duration: r, delay: s, easing: d, fill: "backwards" });
}
function G(e, n, { from: r, to: s, pop: d = !1, duration: c = te, easing: o = Y }) {
  const [p, u] = R(e), i = _(e);
  return e && !p && u(!0), z(() => {
    const h = n.current, w = i.current;
    if (i.current = e, e) {
      h && Object.assign(h.style, { position: "", top: "", left: "", width: "", margin: "", pointerEvents: "" }), h && r && !w && D(h, r, { duration: c, easing: o });
      return;
    }
    if (!h || B()) {
      u(!1);
      return;
    }
    if (d) {
      const { offsetTop: x, offsetLeft: N, offsetWidth: k } = h;
      Object.assign(h.style, { position: "absolute", top: `${x}px`, left: `${N}px`, width: `${k}px`, margin: "0" });
    }
    h.style.pointerEvents = "none";
    const g = h.animate([s], { duration: c, easing: o, fill: "forwards" });
    return g.finished.then(() => u(!1), () => {
    }), () => g.cancel();
  }, [e]), p;
}
const Fe = "_frame_1yybs_1", We = "_srOnly_1yybs_49", je = "_roll_1yybs_63", Pe = "_rollDigit_1yybs_71", He = "_rollStrip_1yybs_77", Ue = "_progress_1yybs_90", Xe = "_stepCount_1yybs_97", Ge = "_stepper_1yybs_108", qe = "_stepItem_1yybs_118", Ye = "_connector_1yybs_129", Ke = "_stepButton_1yybs_149", Ze = "_stepMark_1yybs_173", Je = "_stepFill_1yybs_213", Qe = "_stepGlyph_1yybs_220", et = "_stepLabel_1yybs_231", tt = "_viewport_1yybs_237", nt = "_body_1yybs_242", st = "_leaving_1yybs_246", rt = "_step_1yybs_97", at = "_stepHead_1yybs_260", ot = "_foot_1yybs_280", ct = "_buttonText_1yybs_290", lt = "_skipNote_1yybs_294", it = "_drop_1yybs_300", dt = "_dropIcon_1yybs_332", pt = "_dropTitle_1yybs_343", ut = "_dropText_1yybs_349", mt = "_link_1yybs_353", ht = "_error_1yybs_360", ft = "_fileCard_1yybs_365", yt = "_fileRow_1yybs_372", _t = "_fileIcon_1yybs_379", gt = "_fileText_1yybs_384", bt = "_reading_1yybs_403", wt = "_previewWrap_1yybs_417", vt = "_tableScroll_1yybs_422", kt = "_table_1yybs_422", Nt = "_empty_1yybs_456", xt = "_more_1yybs_460", St = "_mapList_1yybs_469", Mt = "_mapRow_1yybs_479", Ct = "_source_1yybs_493", It = "_sourceName_1yybs_498", Tt = "_mapArrow_1yybs_514", Rt = "_targetCell_1yybs_518", At = "_selectWrap_1yybs_526", Et = "_confidence_1yybs_531", $t = "_score_1yybs_540", Lt = "_skipLabel_1yybs_541", zt = "_warn_1yybs_542", Bt = "_manual_1yybs_543", Ot = "_matching_1yybs_544", Dt = "_meter_1yybs_565", Vt = "_reviewBar_1yybs_604", Ft = "_okIcon_1yybs_617", Wt = "_clean_1yybs_621", jt = "_reviewTable_1yybs_631", Pt = "_rowNum_1yybs_639", Ht = "_cell_1yybs_646", Ut = "_cellButton_1yybs_660", Xt = "_cellValue_1yybs_673", Gt = "_cellIcon_1yybs_680", qt = "_cellOk_1yybs_680", Yt = "_cellMessage_1yybs_692", Kt = "_cellInput_1yybs_701", Zt = "_rowActions_1yybs_720", Jt = "_progressView_1yybs_728", Qt = "_doneView_1yybs_729", en = "_bigCount_1yybs_737", tn = "_of_1yybs_747", nn = "_progressText_1yybs_753", sn = "_bar_1yybs_757", rn = "_batch_1yybs_775", an = "_batchError_1yybs_776", on = "_progressActions_1yybs_792", cn = "_doneMark_1yybs_799", ln = "_doneTitle_1yybs_810", dn = "_summary_1yybs_820", pn = "_doneActions_1yybs_850", un = "_next_1yybs_908", a = {
  frame: Fe,
  srOnly: We,
  roll: je,
  rollDigit: Pe,
  rollStrip: He,
  progress: Ue,
  stepCount: Xe,
  stepper: Ge,
  stepItem: qe,
  connector: Ye,
  stepButton: Ke,
  stepMark: Ze,
  stepFill: Je,
  stepGlyph: Qe,
  stepLabel: et,
  viewport: tt,
  body: nt,
  leaving: st,
  step: rt,
  stepHead: at,
  foot: ot,
  buttonText: ct,
  skipNote: lt,
  drop: it,
  dropIcon: dt,
  dropTitle: pt,
  dropText: ut,
  link: mt,
  error: ht,
  fileCard: ft,
  fileRow: yt,
  fileIcon: _t,
  fileText: gt,
  reading: bt,
  previewWrap: wt,
  tableScroll: vt,
  table: kt,
  empty: Nt,
  more: xt,
  mapList: St,
  mapRow: Mt,
  source: Ct,
  sourceName: It,
  mapArrow: Tt,
  targetCell: Rt,
  selectWrap: At,
  confidence: Et,
  score: $t,
  skipLabel: Lt,
  warn: zt,
  manual: Bt,
  matching: Ot,
  meter: Dt,
  reviewBar: Vt,
  okIcon: Ft,
  clean: Wt,
  reviewTable: jt,
  rowNum: Pt,
  cell: Ht,
  cellButton: Ut,
  cellValue: Xt,
  cellIcon: Gt,
  cellOk: qt,
  cellMessage: Yt,
  cellInput: Kt,
  rowActions: Zt,
  progressView: Jt,
  doneView: Qt,
  bigCount: en,
  of: tn,
  progressText: nn,
  bar: sn,
  batch: rn,
  batchError: an,
  progressActions: on,
  doneMark: cn,
  doneTitle: ln,
  summary: dn,
  doneActions: pn,
  next: un
}, mn = Array.from({ length: 10 }, (e, n) => n);
function hn({ digit: e, enter: n }) {
  const r = _(null);
  return z(() => {
    const s = r.current;
    if (!n || !s || B()) return;
    const d = s.offsetWidth, c = s.animate([{ width: "0px", opacity: 0 }, { width: `${d}px`, opacity: 1 }], { duration: 440, easing: Y });
    return () => c.cancel();
  }, []), /* @__PURE__ */ t("span", { ref: r, className: a.rollDigit, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: a.rollStrip, style: { transform: `translateY(-${e * 10}%)` }, children: mn.map((s) => /* @__PURE__ */ t("span", { children: s }, s)) }) });
}
function L({ value: e, countUp: n = !1 }) {
  const [r, s] = R(n ? 0 : e), d = _(!1), c = _(0);
  q(() => {
    const u = requestAnimationFrame(() => s(e));
    return () => cancelAnimationFrame(u);
  }, [e]);
  const o = String(Math.max(0, Math.round(r))).split("").map(Number), p = d.current ? c.current : o.length;
  return q(() => {
    d.current = !0, c.current = o.length;
  }), /* @__PURE__ */ l("span", { className: a.roll, children: [
    o.map((u, i) => {
      const h = o.length - 1 - i;
      return /* @__PURE__ */ t(hn, { digit: u, enter: h >= p }, h);
    }),
    /* @__PURE__ */ t("span", { className: a.srOnly, children: e })
  ] });
}
const fn = 250;
function yn({ records: e, batchSize: n, noun: r, result: s, onImportBatch: d, onFinished: c, onCancel: o, onDownload: p, onRestart: u }) {
  const i = e.length, h = Math.max(1, Math.floor(n)), w = Math.max(1, Math.ceil(i / h)), [g, x] = R(0), [N, k] = R(1), [T, v] = R(null), [y, b] = R(0), M = _(0), I = _({ created: 0, updated: 0 }), E = _({ onImportBatch: d, onFinished: c });
  E.current = { onImportBatch: d, onFinished: c }, q(() => {
    if (s) return;
    let F = !1;
    const K = setTimeout(async () => {
      for (let $ = M.current; $ < w; $++) {
        k($ + 1);
        let U;
        try {
          U = await E.current.onImportBatch(e.slice($ * h, ($ + 1) * h));
        } catch (P) {
          F || v(P instanceof Error && P.message ? P.message : "The batch could not be imported.");
          return;
        }
        if (F) return;
        I.current = { created: I.current.created + U.created, updated: I.current.updated + U.updated }, M.current = $ + 1, x(Math.min(i, ($ + 1) * h));
      }
      await new Promise(($) => setTimeout($, fn)), F || E.current.onFinished(I.current);
    });
    return () => {
      F = !0, clearTimeout(K);
    };
  }, [y]);
  const A = _(null), j = G(!s, A, { to: { opacity: 0 }, pop: !0, duration: 300, easing: O });
  return /* @__PURE__ */ l("div", { className: a.step, children: [
    j && /* @__PURE__ */ l("div", { ref: A, className: a.progressView, children: [
      /* @__PURE__ */ l("p", { className: a.bigCount, "aria-live": "polite", children: [
        /* @__PURE__ */ t(L, { value: g }),
        /* @__PURE__ */ l("span", { className: a.of, children: [
          " of ",
          i
        ] })
      ] }),
      /* @__PURE__ */ l("p", { className: a.progressText, children: [
        "Importing ",
        r[1]
      ] }),
      /* @__PURE__ */ t("div", { className: a.bar, role: "progressbar", "aria-valuemin": 0, "aria-valuemax": i, "aria-valuenow": g, "aria-label": "Import progress", "data-failed": T !== null || void 0, children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${i ? g / i : 1})` } }) }),
      T === null ? /* @__PURE__ */ l("p", { className: a.batch, children: [
        "Batch ",
        N,
        " of ",
        w
      ] }) : /* @__PURE__ */ l("p", { className: a.batchError, role: "alert", children: [
        "Batch ",
        N,
        " of ",
        w,
        " failed. ",
        T
      ] }),
      /* @__PURE__ */ l("div", { className: a.progressActions, children: [
        /* @__PURE__ */ t(V, { variant: T === null ? "ghost" : "secondary", size: "sm", onClick: o, children: T === null ? "Cancel" : "Back to review" }),
        T !== null && /* @__PURE__ */ l(
          V,
          {
            variant: "primary",
            size: "sm",
            onClick: () => {
              v(null), b((F) => F + 1);
            },
            children: [
              /* @__PURE__ */ t(Ne, {}),
              " Retry batch"
            ]
          }
        )
      ] })
    ] }),
    s && /* @__PURE__ */ t(_n, { result: s, noun: r, onDownload: p, onRestart: u })
  ] });
}
function _n({ result: e, noun: n, onDownload: r, onRestart: s }) {
  const d = _(null), c = _(null), [o, p] = R(!1);
  z(() => {
    D(d.current, { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" }, { duration: 520, easing: O }), D(c.current, { strokeDashoffset: 1 }, { duration: 500, delay: 120, easing: O });
  }, []);
  const u = e.created + e.updated;
  return /* @__PURE__ */ l("div", { ref: d, className: a.doneView, children: [
    /* @__PURE__ */ t("span", { className: a.doneMark, "aria-hidden": "true", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "24", height: "24", children: /* @__PURE__ */ t("path", { ref: c, d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) }) }),
    /* @__PURE__ */ l("h2", { className: a.doneTitle, children: [
      /* @__PURE__ */ t(L, { value: u, countUp: !0 }),
      " ",
      u === 1 ? n[0] : n[1],
      " imported"
    ] }),
    /* @__PURE__ */ t("dl", { className: a.summary, children: [
      ["Created", e.created],
      ["Updated", e.updated],
      ["Skipped", e.skipped]
    ].map(([i, h]) => /* @__PURE__ */ l("div", { children: [
      /* @__PURE__ */ t("dt", { children: i }),
      /* @__PURE__ */ t("dd", { children: /* @__PURE__ */ t(L, { value: h, countUp: !0 }) })
    ] }, i)) }),
    /* @__PURE__ */ l("div", { className: a.doneActions, children: [
      e.skipped > 0 && /* @__PURE__ */ l(
        V,
        {
          variant: "secondary",
          size: "sm",
          onClick: () => {
            r(), p(!0);
          },
          children: [
            o ? /* @__PURE__ */ t(Q, { size: 15 }) : /* @__PURE__ */ t(Ve, {}),
            " ",
            o ? "Saved skipped rows" : "Skipped rows CSV"
          ]
        }
      ),
      /* @__PURE__ */ l(V, { variant: "primary", size: "sm", onClick: s, children: [
        /* @__PURE__ */ t(Ne, {}),
        " Import another file"
      ] })
    ] })
  ] });
}
const gn = 5e3, bn = "That file has no header row or no data. Export it as CSV with column names in the first row.", wn = "That file has more than 5,000 rows. Split it into smaller files and import them one at a time.";
function vn(e) {
  const n = [];
  let r = [], s = "", d = !1;
  const c = e.replace(/^﻿/, "");
  for (let o = 0; o < c.length; o++) {
    const p = c[o];
    d ? p === '"' && c[o + 1] === '"' ? (s += '"', o++) : p === '"' ? d = !1 : s += p : p === '"' ? d = !0 : p === "," ? (r.push(s), s = "") : p === `
` || p === "\r" ? (p === "\r" && c[o + 1] === `
` && o++, r.push(s), n.push(r), r = [], s = "") : s += p;
  }
  return (s || r.length) && (r.push(s), n.push(r)), n.filter((o) => o.some((p) => p.trim() !== ""));
}
function kn(e, n, r) {
  const [s, ...d] = vn(r);
  if (!s || s.length < 2 || !d.length) return bn;
  if (d.length > gn) return wn;
  const c = s.map((p) => p.trim()), o = d.map((p) => c.map((u, i) => p[i] ?? ""));
  return { name: e, size: n, headers: c, rows: o };
}
const Nn = (e) => `${(e / 1024).toFixed(1)} KB`, re = (e) => e.toLowerCase().replace(/[-_.]/g, "").replace(/\s+/g, " ").trim(), xn = (e) => e >= 0.9 ? "Exact" : e >= 0.75 ? "Likely" : "Check";
function Sn(e, n, r) {
  const s = re(e);
  if (!s) return 0;
  const d = r.exact.map(re), c = (r.synonyms ?? []).map(re);
  if (d.includes(s)) return 0.99;
  if (c.includes(s)) {
    const o = n.filter((u) => u.trim()), p = r.sniff ? o.filter((u) => r.sniff(u)).length : 0;
    return o.length && p / o.length >= 0.6 ? 0.95 : 0.88;
  }
  return s.length >= 3 && [...d, ...c].some((o) => o.includes(s) || s.includes(o)) ? 0.64 : 0;
}
function Mn(e, n) {
  const r = [];
  e.headers.forEach((c, o) => {
    const p = e.rows.map((u) => u[o]);
    n.forEach((u, i) => {
      const h = Sn(c, p, u);
      h > 0 && r.push({ col: o, t: i, score: h });
    });
  }), r.sort((c, o) => o.score - c.score || c.col - o.col || c.t - o.t);
  const s = e.headers.map(() => ({ target: null, match: { kind: "none" } })), d = /* @__PURE__ */ new Set();
  for (const { col: c, t: o, score: p } of r)
    s[c].target !== null || d.has(o) || (d.add(o), s[c] = { target: n[o].key, match: { kind: "auto", score: p, level: xn(p) } });
  return s;
}
const Cn = (e, n) => e.rows.map((r) => r[n]).filter((r) => r.trim()).slice(0, 2).join(", ");
function oe(e, n) {
  const r = e?.validate?.(n) ?? null;
  if (!r) return null;
  const s = e?.fix?.(n) ?? null;
  return { message: r, fix: s !== null && s !== n && !e?.validate?.(s) ? s : null };
}
const In = (e) => /[",\n\r]/.test(e) || e !== e.trim() ? `"${e.replace(/"/g, '""')}"` : e, Tn = (e, n) => [e, ...n].map((r) => r.map(In).join(",")).join(`
`) + `
`, Rn = 240, An = 117;
function En(e, n, r) {
  const s = n[e];
  if (s === null) return { kind: "skipped" };
  if (n.filter((c) => c === s).length > 1) return { kind: "twice" };
  const d = r[e];
  return d.target !== s || d.match.kind !== "auto" ? { kind: "manual" } : { kind: "auto", score: d.match.score, level: d.match.level };
}
function $n({ file: e, targets: n, auto: r, mapping: s, matched: d, onMatched: c, onMap: o, onBack: p, onNext: u }) {
  const i = e.headers.length, [h, w] = R(d || B() ? i : 0);
  q(() => {
    if (h >= i) {
      d || c();
      return;
    }
    const v = setTimeout(() => w((y) => y + 1), h === 0 ? Rn : An);
    return () => clearTimeout(v);
  }, [h, i, d, c]);
  const g = [{ value: "", label: "Do not import" }, ...n.map((v) => ({ value: v.key, label: v.required ? `${v.label} (required)` : v.label }))], x = s.filter((v, y) => v !== null && y < h).length, N = new Set(s.filter(Boolean)), k = s.some((v, y) => v !== null && s.indexOf(v) !== y), T = h >= i && !k && n.every((v) => !v.required || N.has(v.key));
  return /* @__PURE__ */ l("div", { className: a.step, children: [
    /* @__PURE__ */ l("div", { className: a.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Map columns" }),
      /* @__PURE__ */ l("p", { children: [
        /* @__PURE__ */ t(L, { value: x }),
        " of ",
        i,
        " columns matched"
      ] })
    ] }),
    /* @__PURE__ */ t("ul", { className: a.mapList, children: e.headers.map((v, y) => /* @__PURE__ */ l("li", { className: a.mapRow, "data-skip": s[y] === null || void 0, children: [
      /* @__PURE__ */ l("div", { className: a.source, children: [
        /* @__PURE__ */ t("span", { className: a.sourceName, children: v }),
        /* @__PURE__ */ t("small", { children: Cn(e, y) })
      ] }),
      /* @__PURE__ */ t(ae, { className: a.mapArrow }),
      /* @__PURE__ */ l("div", { className: a.targetCell, children: [
        /* @__PURE__ */ t("div", { className: a.selectWrap, children: /* @__PURE__ */ t(
          Le,
          {
            label: `Field for ${v}`,
            hideLabel: !0,
            size: "sm",
            value: s[y] ?? "",
            options: g,
            onValueChange: (b) => o(y, b || null)
          }
        ) }),
        /* @__PURE__ */ t(Ln, { badge: y < h ? En(y, s, r) : { kind: "matching" } })
      ] })
    ] }, y)) }),
    /* @__PURE__ */ l("div", { className: a.foot, children: [
      /* @__PURE__ */ l(V, { variant: "secondary", size: "sm", onClick: p, children: [
        /* @__PURE__ */ t(ve, {}),
        " Back"
      ] }),
      /* @__PURE__ */ l(V, { variant: "primary", size: "sm", className: a.next, disabled: !T, onClick: u, children: [
        "Review rows ",
        /* @__PURE__ */ t(ae, {})
      ] })
    ] })
  ] });
}
function Ln({ badge: e }) {
  const n = _(null), r = G(e.kind === "matching", n, { to: { opacity: 0 }, duration: 260, easing: O });
  return /* @__PURE__ */ l("div", { className: a.confidence, children: [
    r && /* @__PURE__ */ t("span", { ref: n, className: a.matching, children: "Matching" }),
    e.kind === "auto" && /* @__PURE__ */ t(zn, { score: e.score, level: e.level }),
    e.kind === "skipped" && /* @__PURE__ */ t("span", { className: a.skipLabel, children: "Skipped" }),
    e.kind === "twice" && /* @__PURE__ */ t("span", { className: a.warn, children: "Used twice" }),
    e.kind === "manual" && /* @__PURE__ */ t("span", { className: a.manual, children: "Manual" })
  ] });
}
function zn({ score: e, level: n }) {
  const r = _(null), s = _(null);
  return z(() => {
    D(r.current, { opacity: 0, filter: "blur(3px)" }, { duration: 260, easing: O }), D(s.current, { transform: "scaleX(0)" }, { delay: 30 });
  }, []), /* @__PURE__ */ l("span", { ref: r, className: a.score, "data-level": n, children: [
    /* @__PURE__ */ t("span", { className: a.meter, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: s, style: { transform: `scaleX(${e})` } }) }),
    /* @__PURE__ */ t(L, { value: Math.round(e * 100) }),
    "%"
  ] });
}
const Bn = 90, On = 1e3, Dn = 550, Vn = 75, ce = 260, J = (e, n) => `${e}:${n}`;
function Fn({ values: e, mapping: n, targets: r, skipped: s, noun: d, onEdit: c, onSkip: o, onBack: p, onImport: u }) {
  const i = he(
    () => n.flatMap((m, f) => {
      const S = r.find((C) => C.key === m);
      return S ? [{ col: f, target: S }] : [];
    }),
    [n, r]
  ), h = he(
    () => e.map((m) => new Map(i.flatMap(({ col: f, target: S }) => {
      const C = oe(S, m[f]);
      return C ? [[f, C]] : [];
    }))),
    [e, i]
  ), w = e.map((m, f) => f).filter((m) => !s.has(m)), g = w.filter((m) => h[m].size > 0), x = w.length - g.length, N = g.flatMap((m) => [...h[m]].filter(([, f]) => f.fix !== null).map(([f, S]) => ({ row: m, col: f, fix: S.fix }))), [k, T] = R("issues"), v = _(k);
  v.current = k;
  const [y, b] = R(!1), [M, I] = R(null), [E, A] = R(/* @__PURE__ */ new Set()), [j, F] = R(/* @__PURE__ */ new Set()), [K, $] = R(/* @__PURE__ */ new Set()), U = _([]), P = _(0);
  q(() => () => {
    U.current.forEach(clearTimeout), clearTimeout(P.current);
  }, []);
  const X = (m, f) => U.current.push(window.setTimeout(f, m)), le = (m) => {
    A((f) => new Set(f).add(m)), X(On, () => A((f) => {
      const S = new Set(f);
      return S.delete(m), S;
    }));
  }, [ie, Me] = R(g);
  if (ie.join() !== g.join()) {
    const m = ie.filter((f) => !g.includes(f) && !s.has(f));
    m.length && F((f) => /* @__PURE__ */ new Set([...f, ...m])), Me(g);
  }
  q(() => {
    clearTimeout(P.current), j.size && (P.current = window.setTimeout(() => {
      const m = [...j].sort((S, C) => S - C);
      if (v.current === "all") {
        F(/* @__PURE__ */ new Set());
        return;
      }
      const f = B() ? 0 : Vn;
      m.forEach((S, C) => X(C * f, () => $((H) => new Set(H).add(S)))), X((m.length - 1) * f + (B() ? 0 : ce), () => {
        F((S) => new Set([...S].filter((C) => !m.includes(C)))), $((S) => new Set([...S].filter((C) => !m.includes(C))));
      });
    }, Dn));
  }, [j, e]);
  const Ce = (m) => {
    o(m), $((f) => new Set(f).add(m)), X(B() ? 0 : ce, () => {
      $((f) => {
        const S = new Set(f);
        return S.delete(m), S;
      });
    });
  }, Ie = () => {
    if (y) return;
    const m = B() ? 0 : Bn;
    b(!0), X(N.length * m, () => b(!1)), N.forEach(
      ({ row: f, col: S, fix: C }, H) => X(H * m, () => {
        c(f, S, C), le(J(f, S));
      })
    );
  }, Te = (m, f, S) => {
    if (I(null), S === e[m][f]) return;
    const C = h[m].get(f);
    c(m, f, S);
    const H = i.find((se) => se.col === f)?.target;
    C && !oe(H, S) && le(J(m, f));
  }, de = (k === "issues" ? [.../* @__PURE__ */ new Set([...g, ...j, ...K])] : [.../* @__PURE__ */ new Set([...w, ...K])]).sort((m, f) => m - f), pe = _(null);
  jn(pe, K);
  const ue = _(null), ne = _(N.length);
  N.length && (ne.current = N.length);
  const Re = G(N.length > 0, ue, { from: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, to: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, duration: 340, easing: O }), Z = g.length;
  return /* @__PURE__ */ l("div", { className: a.step, children: [
    /* @__PURE__ */ l("div", { className: a.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Review" }),
      /* @__PURE__ */ t("p", { "aria-live": "polite", children: Z === 0 ? /* @__PURE__ */ l(me, { children: [
        /* @__PURE__ */ t(Q, { size: 14, className: a.okIcon }),
        " All ",
        /* @__PURE__ */ t(L, { value: x }),
        " rows are ready"
      ] }) : /* @__PURE__ */ l(me, { children: [
        /* @__PURE__ */ t(L, { value: Z }),
        " ",
        Z === 1 ? "row needs" : "rows need",
        " attention · ",
        /* @__PURE__ */ t(L, { value: x }),
        " ready"
      ] }) })
    ] }),
    /* @__PURE__ */ l("div", { className: a.reviewBar, children: [
      /* @__PURE__ */ t(
        ze,
        {
          label: "Rows",
          size: "sm",
          value: k,
          onValueChange: (m) => T(m === "all" ? "all" : "issues"),
          options: [
            { value: "issues", label: "Issues", accessory: /* @__PURE__ */ t(L, { value: g.reduce((m, f) => m + h[f].size, 0) }) },
            { value: "all", label: "All rows", accessory: /* @__PURE__ */ t(L, { value: w.length }) }
          ]
        }
      ),
      Re && /* @__PURE__ */ l(V, { ref: ue, variant: "secondary", size: "sm", onClick: Ie, disabled: y || N.length === 0, children: [
        /* @__PURE__ */ t(De, {}),
        /* @__PURE__ */ l("span", { className: a.buttonText, children: [
          "Fix ",
          /* @__PURE__ */ t(L, { value: ne.current }),
          " formatting ",
          ne.current === 1 ? "issue" : "issues"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: a.tableScroll, role: "region", "aria-label": "Rows to review", tabIndex: 0, children: [
      /* @__PURE__ */ l("table", { className: `${a.table} ${a.reviewTable}`, children: [
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ l("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "col", className: a.rowNum, children: "Row" }),
          i.map(({ col: m, target: f }) => /* @__PURE__ */ t("th", { scope: "col", children: f.label }, m)),
          /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t("span", { className: a.srOnly, children: "Actions" }) })
        ] }) }),
        /* @__PURE__ */ t("tbody", { ref: pe, children: de.map((m) => {
          const f = m + 2, S = h[m].size === 0 && !s.has(m);
          return /* @__PURE__ */ l("tr", { "data-row": m, "data-clean": k === "issues" && S || void 0, children: [
            /* @__PURE__ */ t("td", { className: a.rowNum, children: f }),
            i.map(({ col: C, target: H }) => /* @__PURE__ */ t(
              Wn,
              {
                label: H.label,
                line: f,
                value: e[m][C],
                issue: h[m].get(C) ?? null,
                glowing: E.has(J(m, C)),
                editing: M === J(m, C),
                onStart: () => I(J(m, C)),
                onCommit: (se) => Te(m, C, se),
                onCancel: () => I(null)
              },
              C
            )),
            /* @__PURE__ */ t("td", { className: a.rowActions, children: /* @__PURE__ */ t(we, { variant: "ghost", size: "xs", "aria-label": `Skip row ${f}`, title: "Skip row", onClick: () => Ce(m), children: /* @__PURE__ */ t(ke, { size: 14 }) }) })
          ] }, m);
        }) })
      ] }),
      k === "issues" && de.length === 0 && /* @__PURE__ */ l("p", { className: a.clean, children: [
        /* @__PURE__ */ t(Q, { size: 15 }),
        " Nothing left to fix"
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: a.foot, children: [
      /* @__PURE__ */ l(V, { variant: "secondary", size: "sm", onClick: p, children: [
        /* @__PURE__ */ t(ve, {}),
        " Back"
      ] }),
      /* @__PURE__ */ t(V, { variant: "primary", size: "sm", className: a.next, disabled: x === 0, onClick: u, children: /* @__PURE__ */ l("span", { className: a.buttonText, children: [
        "Import ",
        /* @__PURE__ */ t(L, { value: x }),
        " ",
        x === 1 ? d[0] : d[1],
        Z > 0 && /* @__PURE__ */ l("span", { className: a.skipNote, children: [
          " ",
          "· skip ",
          /* @__PURE__ */ t(L, { value: Z })
        ] })
      ] }) })
    ] })
  ] });
}
function Wn({ label: e, line: n, value: r, issue: s, glowing: d, editing: c, onStart: o, onCommit: p, onCancel: u }) {
  const i = _(null), h = _(null), w = _(!1), g = _(!1);
  z(() => {
    if (c) {
      w.current = !1;
      const k = i.current;
      k?.focus(), k?.setSelectionRange(k.value.length, k.value.length);
    } else g.current && (g.current = !1, h.current?.focus({ preventScroll: !0 }));
  }, [c]);
  const x = (k) => {
    w.current || (w.current = !0, g.current = document.activeElement === i.current, k ? p(i.current?.value ?? r) : u());
  }, N = (k) => {
    k.key === "Enter" ? (k.preventDefault(), x(!0)) : k.key === "Escape" && (k.preventDefault(), x(!1));
  };
  return /* @__PURE__ */ t("td", { className: a.cell, "data-issue": s ? "" : void 0, "data-fixed": d && !s || void 0, children: c ? /* @__PURE__ */ t("input", { ref: i, className: a.cellInput, "aria-label": `${e}, row ${n}`, defaultValue: r, onKeyDown: N, onBlur: () => x(!0) }) : /* @__PURE__ */ l("button", { ref: h, type: "button", className: a.cellButton, "aria-label": `Edit ${e}, row ${n}${s ? `, ${s.message}` : ""}`, onClick: o, children: [
    s ? /* @__PURE__ */ t(Oe, { className: a.cellIcon }) : d ? /* @__PURE__ */ t(Q, { className: a.cellOk }) : null,
    /* @__PURE__ */ t("span", { className: a.cellValue, children: r.trim() ? r : /* @__PURE__ */ t("span", { className: a.empty, children: "Empty" }) }),
    s && /* @__PURE__ */ t("span", { className: a.cellMessage, children: s.message })
  ] }) });
}
function jn(e, n) {
  const r = _(/* @__PURE__ */ new Map()), s = _(/* @__PURE__ */ new Set());
  z(() => {
    const d = e.current;
    if (!d) return;
    const c = /* @__PURE__ */ new Map(), o = r.current.size === 0;
    for (const p of d.querySelectorAll("tr[data-row]")) {
      const u = p.dataset.row, i = p.offsetTop;
      if (c.set(u, i), n.has(Number(u))) {
        !s.current.has(u) && !B() && (s.current.add(u), p.animate([{ transform: "translateX(24px)", opacity: 0 }], { duration: ce, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "forwards" }));
        continue;
      }
      s.current.delete(u);
      const h = r.current.get(u);
      if (h === void 0) {
        o || D(p, { opacity: 0 }, { duration: 260, easing: O });
        continue;
      }
      const w = new DOMMatrixReadOnly(getComputedStyle(p).transform).m42, g = h - i + w;
      if (!(Math.abs(g) < 0.5)) {
        for (const x of p.getAnimations()) x.cancel();
        B() || p.animate([{ transform: `translate3d(0, ${g}px, 0)` }, { transform: "none" }], { duration: 440, easing: Y });
      }
    }
    for (const p of s.current) c.has(p) || s.current.delete(p);
    r.current = c;
  });
}
const Pn = ["Upload", "Map columns", "Review", "Import"], Hn = { duration: 520, easing: O };
function Un({ current: e, locked: n, onGo: r }) {
  const s = _(null), d = _(null);
  return z(() => {
    const c = s.current;
    if (!c) {
      d.current = null;
      return;
    }
    const o = c.getBoundingClientRect().left;
    d.current !== null && Math.abs(d.current - o) > 0.5 && D(c, { transform: `translateX(${d.current - o}px)` }, Hn), d.current = o;
  }, [e]), /* @__PURE__ */ l("div", { className: a.progress, children: [
    /* @__PURE__ */ l("p", { className: a.stepCount, "aria-hidden": "true", children: [
      "Step ",
      /* @__PURE__ */ t(L, { value: Math.min(e, 3) + 1 }),
      " of 4"
    ] }),
    /* @__PURE__ */ t("ol", { className: a.stepper, "aria-label": "Import steps", children: Pn.map((c, o) => {
      const p = o < e ? "done" : o === e ? "current" : "todo";
      return /* @__PURE__ */ l("li", { className: a.stepItem, "data-state": p, children: [
        o > 0 && /* @__PURE__ */ t("span", { className: a.connector, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${o <= e ? 1 : 0})` } }) }),
        /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            className: a.stepButton,
            disabled: p !== "done" || n,
            "aria-current": p === "current" ? "step" : void 0,
            "aria-label": `${c}, step ${o + 1} of 4${p === "done" ? ", done" : ""}`,
            onClick: () => r(o),
            children: [
              /* @__PURE__ */ l("span", { className: a.stepMark, "aria-hidden": "true", children: [
                p === "current" && /* @__PURE__ */ t("span", { ref: s, className: a.stepFill }),
                /* @__PURE__ */ t(Xn, { done: p === "done", n: o + 1 })
              ] }),
              /* @__PURE__ */ t("span", { className: a.stepLabel, "aria-hidden": "true", children: c })
            ]
          }
        )
      ] }, c);
    }) })
  ] });
}
function Xn({ done: e, n }) {
  const r = _(null), s = _(e);
  return z(() => {
    e && !s.current && D(r.current, { opacity: 0, transform: "scale(0.5)" }), s.current = e;
  }, [e]), /* @__PURE__ */ t("span", { ref: r, className: a.stepGlyph, children: e ? /* @__PURE__ */ t(Q, { size: 13, stroke: 2.4 }) : n }, e ? "check" : "n");
}
const xe = 380, Gn = 5;
function qn({ upload: e, onFile: n, onSample: r, onRemove: s, onNext: d }) {
  const c = `${Ae()}-file`, o = _(null), p = _(null), u = _(null), [i, h] = R(!1), w = e.kind === "empty", g = G(w, o, { from: { opacity: 0, transform: "scale(0.98)" }, to: { opacity: 0, transform: "scale(0.98)" }, pop: !0 }), x = G(!w, p, { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 0, transform: "translateY(-8px)" }, pop: !0 }), N = w ? e.error : null, k = G(N !== null, u, { from: { opacity: 0 }, to: { opacity: 0 }, duration: 200, easing: O }), T = _(N);
  N && (T.current = N);
  const v = _({ name: "", detail: "", file: null });
  if (e.kind === "reading" && (v.current = { name: e.name, detail: "Reading", file: null }), e.kind === "ready") {
    const b = e.file;
    v.current = { name: b.name, detail: `${b.rows.length} rows · ${b.headers.length} columns · ${Nn(b.size)}`, file: b };
  }
  z(() => {
    ye(o.current?.querySelector(`.${a.dropIcon}`), [{ transform: i ? "translateY(-4px)" : "none" }]), ye(o.current, [{ transform: i ? "scale(1.01)" : "none" }]);
  }, [i]);
  const y = (b, M) => {
    b.preventDefault(), h(M);
  };
  return /* @__PURE__ */ l("div", { className: a.step, children: [
    /* @__PURE__ */ l("div", { className: a.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Upload a file" }),
      /* @__PURE__ */ t("p", { children: "A CSV with a header row. Up to 5,000 rows." })
    ] }),
    x && /* @__PURE__ */ l("div", { ref: p, className: a.fileCard, children: [
      /* @__PURE__ */ l("div", { className: a.fileRow, children: [
        /* @__PURE__ */ t(fe, { size: 20, className: a.fileIcon }),
        /* @__PURE__ */ l("div", { className: a.fileText, children: [
          /* @__PURE__ */ t("span", { children: v.current.name }),
          /* @__PURE__ */ t("small", { children: v.current.detail })
        ] }),
        /* @__PURE__ */ t(we, { variant: "ghost", size: "sm", "aria-label": "Remove file", onClick: s, children: /* @__PURE__ */ t(ke, {}) })
      ] }),
      e.kind === "reading" && /* @__PURE__ */ t(Yn, {}),
      v.current.file && /* @__PURE__ */ t(Kn, { file: v.current.file })
    ] }),
    g && /* @__PURE__ */ l(
      "label",
      {
        ref: o,
        htmlFor: c,
        className: a.drop,
        "data-dragging": i || void 0,
        onDragEnter: (b) => y(b, !0),
        onDragOver: (b) => y(b, !0),
        onDragLeave: (b) => y(b, !1),
        onDrop: (b) => {
          y(b, !1);
          const M = b.dataTransfer.files[0];
          M && n(M);
        },
        children: [
          /* @__PURE__ */ t("span", { className: a.dropIcon, children: /* @__PURE__ */ t(Be, {}) }),
          /* @__PURE__ */ t("span", { className: a.dropTitle, children: i ? "Drop to upload" : "Drop a CSV file here" }),
          /* @__PURE__ */ l("span", { className: a.dropText, children: [
            "or ",
            /* @__PURE__ */ t("span", { className: a.link, children: "choose a file" })
          ] }),
          /* @__PURE__ */ t(
            "input",
            {
              id: c,
              type: "file",
              accept: ".csv,text/csv",
              className: a.srOnly,
              onChange: (b) => {
                const M = b.target.files?.[0];
                b.target.value = "", M && n(M);
              }
            }
          )
        ]
      }
    ),
    k && /* @__PURE__ */ t("p", { ref: u, className: a.error, role: "alert", children: T.current }),
    /* @__PURE__ */ l("div", { className: a.foot, children: [
      w && r ? /* @__PURE__ */ l(V, { variant: "secondary", size: "sm", onClick: r, children: [
        /* @__PURE__ */ t(fe, {}),
        " Use sample file"
      ] }) : /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ l(V, { variant: "primary", size: "sm", className: a.next, disabled: e.kind !== "ready", onClick: d, children: [
        "Map columns ",
        /* @__PURE__ */ t(ae, {})
      ] })
    ] })
  ] });
}
function Yn() {
  const e = _(null);
  return z(() => {
    D(e.current, { transform: "scaleX(0)" }, { duration: xe, easing: O });
  }, []), /* @__PURE__ */ t("div", { className: a.reading, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: e }) });
}
function Kn({ file: e }) {
  const n = _(null);
  z(() => {
    D(n.current, { opacity: 0 }, { duration: 160, easing: O }), n.current?.querySelectorAll("tbody tr").forEach((s, d) => D(s, { opacity: 0, transform: "translateY(6px)" }, { delay: 30 + d * 35 }));
  }, []);
  const r = e.rows.slice(0, Gn);
  return /* @__PURE__ */ l("div", { ref: n, className: a.previewWrap, children: [
    /* @__PURE__ */ t("div", { className: a.tableScroll, tabIndex: 0, role: "region", "aria-label": "File preview", children: /* @__PURE__ */ l("table", { className: a.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: e.headers.map((s, d) => /* @__PURE__ */ t("th", { scope: "col", children: s }, d)) }) }),
      /* @__PURE__ */ t("tbody", { children: r.map((s, d) => /* @__PURE__ */ t("tr", { children: s.map((c, o) => /* @__PURE__ */ t("td", { children: c.trim() ? c : /* @__PURE__ */ t("span", { className: a.empty, children: "Empty" }) }, o)) }, d)) })
    ] }) }),
    /* @__PURE__ */ l("p", { className: a.more, children: [
      "Showing ",
      r.length,
      " of ",
      e.rows.length,
      " rows"
    ] })
  ] });
}
const _e = { duration: 520, easing: O }, ge = 28;
function Zn({ stepKey: e, dir: n, children: r }) {
  const [s, d] = R(e), [c, o] = R([]), p = _(r);
  s !== e ? (o((g) => [...g.filter((x) => x.key !== e), { key: s, node: p.current, dir: n }]), d(e)) : p.current = r;
  const u = _(null), i = _(null), h = _(null), w = _(!1);
  return z(() => {
    const g = u.current, x = i.current;
    if (!g || !x) return;
    const N = () => {
      const T = Math.round(x.getBoundingClientRect().height), v = g.getBoundingClientRect().height;
      if (h.current?.cancel(), g.style.height = `${T}px`, !w.current || B() || Math.abs(v - T) < 1) {
        w.current = !0;
        return;
      }
      h.current = g.animate([{ height: `${v}px` }, { height: `${T}px` }], { duration: te, easing: Y });
    };
    N();
    const k = new ResizeObserver(N);
    return k.observe(x), () => k.disconnect();
  }, [s]), /* @__PURE__ */ t("div", { ref: u, className: a.viewport, children: /* @__PURE__ */ l("div", { className: a.body, children: [
    c.map((g) => /* @__PURE__ */ t(be, { dir: g.dir, leaving: !0, onGone: () => o((x) => x.filter((N) => N.key !== g.key)), children: g.node }, g.key)),
    /* @__PURE__ */ t(be, { dir: n, paneRef: i, animateIn: c.length > 0, children: r }, s)
  ] }) });
}
function be({
  dir: e,
  leaving: n = !1,
  animateIn: r = !1,
  paneRef: s,
  onGone: d,
  children: c
}) {
  const o = _(null), p = s ?? o, [u] = R(r);
  return z(() => {
    u && D(p.current, { opacity: 0, filter: "blur(4px)", transform: `translateX(${ge * e}px)` }, _e);
  }, []), z(() => {
    const i = p.current;
    if (!n || !i) return;
    if (B()) {
      d?.();
      return;
    }
    const h = i.animate([{ opacity: 0, filter: "blur(4px)", transform: `translateX(${-ge * e}px)` }], { ..._e, fill: "forwards" });
    return h.finished.then(() => d?.(), () => {
    }), () => h.cancel();
  }, [n]), /* @__PURE__ */ t("div", { ref: p, className: n ? a.leaving : void 0, inert: n || void 0, children: c });
}
const Jn = "_tokens_1b4uw_2", Qn = {
  tokens: Jn
}, ee = ["upload", "map", "review", "import"], Se = {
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
function es(e, n) {
  switch (n.type) {
    case "read":
      return { ...e, upload: { kind: "reading", name: n.name, size: n.size } };
    case "loaded": {
      const r = Mn(n.file, n.targets);
      return {
        ...e,
        upload: { kind: "ready", file: n.file },
        auto: r,
        mapping: r.map((s) => s.target),
        matched: !1,
        values: n.file.rows.map((s) => [...s]),
        skipped: /* @__PURE__ */ new Set()
      };
    }
    case "failed":
      return { ...e, upload: { kind: "empty", error: n.message } };
    case "remove":
      return { ...e, upload: { kind: "empty", error: null } };
    case "go": {
      const r = ee.indexOf(n.step) >= ee.indexOf(e.step) ? 1 : -1;
      return { ...e, step: n.step, dir: r };
    }
    case "matched":
      return { ...e, matched: !0 };
    case "map":
      return { ...e, mapping: e.mapping.map((r, s) => s === n.col ? n.target : r) };
    case "edit":
      return { ...e, values: e.values.map((r, s) => s === n.row ? r.map((d, c) => c === n.col ? n.value : d) : r) };
    case "skip":
      return { ...e, skipped: new Set(e.skipped).add(n.row) };
    case "finished":
      return { ...e, result: n.result };
    case "restart":
      return { ...Se, dir: -1 };
  }
}
function ls({
  targets: e,
  onImportBatch: n,
  onComplete: r,
  sampleFile: s,
  onDownloadSkipped: d = ts,
  batchSize: c = 100,
  noun: o = ["record", "records"],
  className: p
}) {
  const [u, i] = Ee(es, Se), h = _(0), w = u.upload.kind === "ready" ? u.upload.file : null, g = (y, b, M) => {
    const I = ++h.current;
    i({ type: "read", name: y, size: b });
    const E = performance.now();
    M.then((A) => kn(y, b, A)).catch(() => "That file could not be read. Try exporting it again as CSV.").then(async (A) => {
      await new Promise((j) => setTimeout(j, Math.max(0, xe - (performance.now() - E)))), I === h.current && i(typeof A == "string" ? { type: "failed", message: A } : { type: "loaded", file: A, targets: e });
    });
  }, x = $e(() => i({ type: "matched" }), []), N = () => {
    const y = u.mapping.flatMap((M, I) => {
      const E = e.find((A) => A.key === M);
      return E ? [{ col: I, target: E }] : [];
    }), b = u.values.map((M, I) => !u.skipped.has(I) && y.every(({ col: E, target: A }) => !oe(A, M[E])));
    return {
      records: u.values.filter((M, I) => b[I]).map((M) => Object.fromEntries(y.map(({ col: I, target: E }) => [E.key, M[I].trim()]))),
      skippedRows: u.values.filter((M, I) => !b[I])
    };
  }, k = () => {
    if (!w) return;
    const y = N().skippedRows;
    d({ fileName: w.name.replace(/\.csv$/i, "") + "-skipped.csv", headers: w.headers, rows: y, csv: Tn(w.headers, y) });
  }, T = u.result ? 4 : ee.indexOf(u.step), v = (() => {
    switch (u.step) {
      case "upload":
        return /* @__PURE__ */ t(
          qn,
          {
            upload: u.upload,
            onFile: (y) => g(y.name, y.size, y.text()),
            onSample: s && (() => g(s.name, s.size, s.text())),
            onRemove: () => {
              h.current++, i({ type: "remove" });
            },
            onNext: () => i({ type: "go", step: "map" })
          }
        );
      case "map":
        return w && /* @__PURE__ */ t(
          $n,
          {
            file: w,
            targets: e,
            auto: u.auto,
            mapping: u.mapping,
            matched: u.matched,
            onMatched: x,
            onMap: (y, b) => i({ type: "map", col: y, target: b }),
            onBack: () => i({ type: "go", step: "upload" }),
            onNext: () => i({ type: "go", step: "review" })
          }
        );
      case "review":
        return w && /* @__PURE__ */ t(
          Fn,
          {
            file: w,
            values: u.values,
            mapping: u.mapping,
            targets: e,
            skipped: u.skipped,
            noun: o,
            onEdit: (y, b, M) => i({ type: "edit", row: y, col: b, value: M }),
            onSkip: (y) => i({ type: "skip", row: y }),
            onBack: () => i({ type: "go", step: "map" }),
            onImport: () => i({ type: "go", step: "import" })
          }
        );
      case "import":
        return /* @__PURE__ */ t(
          yn,
          {
            records: N().records,
            batchSize: c,
            noun: o,
            result: u.result,
            onImportBatch: n,
            onFinished: (y) => {
              const b = { ...y, skipped: u.values.length - N().records.length };
              i({ type: "finished", result: b }), r?.(b);
            },
            onCancel: () => i({ type: "go", step: "review" }),
            onDownload: k,
            onRestart: () => i({ type: "restart" })
          }
        );
    }
  })();
  return /* @__PURE__ */ l("div", { className: `${Qn.tokens} ${a.frame} ${p ?? ""}`, "data-iw-root": "", children: [
    /* @__PURE__ */ t(Un, { current: T, locked: u.step === "import", onGo: (y) => i({ type: "go", step: ee[y] }) }),
    /* @__PURE__ */ t(Zn, { stepKey: u.step, dir: u.dir, children: v })
  ] });
}
function ts({ fileName: e, csv: n }) {
  const r = document.createElement("a");
  r.href = URL.createObjectURL(new Blob([n], { type: "text/csv" })), r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(r.href), 1e3);
}
export {
  ls as ImportWizard
};
