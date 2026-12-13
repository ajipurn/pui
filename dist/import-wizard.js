import "./import-wizard.css";
import "./pui-foundation.css";
import { jsxs as l, jsx as t, Fragment as me } from "react/jsx-runtime";
/* empty css                               */
import { useState as R, useRef as _, useLayoutEffect as z, useEffect as q, useMemo as he, useId as Ae, useReducer as Ee, useCallback as Le } from "react";
import { Button as V, IconButton as ye } from "./button.js";
import { p as B } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Select as $e } from "./select.js";
import { isComposing as ze } from "@ui-sdk/core";
import { SegmentedControl as Be } from "./segmented-control.js";
function W({ size: e, stroke: n = 2, className: s, children: r }) {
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
      children: r
    }
  );
}
const Oe = ({ size: e = 20, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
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
] }), ke = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m12 19-7-7 7-7" }),
  /* @__PURE__ */ t("path", { d: "M19 12H5" })
] }), Ne = ({ size: e = 16, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), Q = ({ size: e = 13, ...n }) => /* @__PURE__ */ t(W, { size: e, ...n, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), De = ({ size: e = 13, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Ve = ({ size: e = 14, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" }),
  /* @__PURE__ */ t("path", { d: "m14 7 3 3" }),
  /* @__PURE__ */ t("path", { d: "M5 6v4" }),
  /* @__PURE__ */ t("path", { d: "M19 14v4" }),
  /* @__PURE__ */ t("path", { d: "M10 2v2" }),
  /* @__PURE__ */ t("path", { d: "M7 8H3" }),
  /* @__PURE__ */ t("path", { d: "M21 16h-4" }),
  /* @__PURE__ */ t("path", { d: "M11 3H9" })
] }), Fe = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M12 15V3" }),
  /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ t("path", { d: "m7 10 5 5 5-5" })
] }), be = ({ size: e = 15, ...n }) => /* @__PURE__ */ l(W, { size: e, ...n, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), Y = "linear(0 0%, 0.0213 2.78%, 0.0739 5.56%, 0.1443 8.33%, 0.2235 11.11%, 0.305 13.89%, 0.3849 16.67%, 0.4606 19.44%, 0.5305 22.22%, 0.594 25%, 0.6508 27.78%, 0.7011 30.56%, 0.7452 33.33%, 0.7836 36.11%, 0.8168 38.89%, 0.8454 41.67%, 0.8699 44.44%, 0.8907 47.22%, 0.9084 50%, 0.9234 52.78%, 0.9361 55.56%, 0.9467 58.33%, 0.9557 61.11%, 0.9632 63.89%, 0.9694 66.67%, 0.9747 69.44%, 0.979 72.22%, 0.9826 75%, 0.9857 77.78%, 0.9882 80.56%, 0.9902 83.33%, 0.992 86.11%, 0.9934 88.89%, 0.9946 91.67%, 0.9955 94.44%, 0.9963 97.22%, 1 100%)", te = 440, O = "cubic-bezier(0.22, 1, 0.36, 1)";
function ge(e, n, { duration: s = te, delay: r = 0, easing: d = Y } = {}) {
  if (!e) return null;
  const c = n[n.length - 1], o = () => {
    const u = e.style;
    for (const [i, h] of Object.entries(c)) i !== "offset" && i !== "easing" && i !== "composite" && u.setProperty(i.replace(/[A-Z]/g, (y) => `-${y.toLowerCase()}`), String(h));
  };
  if (B())
    return o(), null;
  const p = e.animate(n, { duration: s, delay: r, easing: d, fill: "both" });
  return p.finished.then(
    () => {
      o(), p.cancel();
    },
    () => {
    }
  ), p;
}
function D(e, n, { duration: s = te, delay: r = 0, easing: d = Y } = {}) {
  return !e || B() ? null : e.animate([{ ...n, offset: 0 }], { duration: s, delay: r, easing: d, fill: "backwards" });
}
function G(e, n, { from: s, to: r, pop: d = !1, duration: c = te, easing: o = Y }) {
  const [p, u] = R(e), i = _(e);
  return e && !p && u(!0), z(() => {
    const h = n.current, y = i.current;
    if (i.current = e, e) {
      h && Object.assign(h.style, { position: "", top: "", left: "", width: "", margin: "", pointerEvents: "" }), h && s && !y && D(h, s, { duration: c, easing: o });
      return;
    }
    if (!h || B()) {
      u(!1);
      return;
    }
    if (d) {
      const { offsetTop: x, offsetLeft: b, offsetWidth: N } = h;
      Object.assign(h.style, { position: "absolute", top: `${x}px`, left: `${b}px`, width: `${N}px`, margin: "0" });
    }
    h.style.pointerEvents = "none";
    const v = h.animate([r], { duration: c, easing: o, fill: "forwards" });
    return v.finished.then(() => u(!1), () => {
    }), () => v.cancel();
  }, [e]), p;
}
const We = "_frame_m9g8v_2", je = "_srOnly_m9g8v_49", Pe = "_roll_m9g8v_63", He = "_rollDigit_m9g8v_71", Ue = "_rollStrip_m9g8v_77", Xe = "_progress_m9g8v_90", Ge = "_stepCount_m9g8v_99", qe = "_stepper_m9g8v_110", Ye = "_stepItem_m9g8v_120", Ke = "_connector_m9g8v_131", Ze = "_stepButton_m9g8v_151", Je = "_stepMark_m9g8v_177", Qe = "_stepFill_m9g8v_224", et = "_stepGlyph_m9g8v_232", tt = "_stepLabel_m9g8v_243", nt = "_viewport_m9g8v_249", rt = "_body_m9g8v_254", st = "_leaving_m9g8v_258", at = "_step_m9g8v_99", ot = "_stepHead_m9g8v_274", ct = "_foot_m9g8v_294", lt = "_buttonText_m9g8v_306", it = "_skipNote_m9g8v_310", dt = "_drop_m9g8v_316", pt = "_dropIcon_m9g8v_349", ut = "_dropTitle_m9g8v_367", mt = "_dropText_m9g8v_373", ht = "_link_m9g8v_377", ft = "_error_m9g8v_384", gt = "_fileCard_m9g8v_389", _t = "_fileRow_m9g8v_397", vt = "_fileIcon_m9g8v_404", wt = "_fileText_m9g8v_409", yt = "_reading_m9g8v_428", kt = "_previewWrap_m9g8v_442", Nt = "_tableScroll_m9g8v_447", bt = "_table_m9g8v_447", xt = "_empty_m9g8v_491", St = "_more_m9g8v_495", Mt = "_mapList_m9g8v_504", Ct = "_mapRow_m9g8v_515", It = "_source_m9g8v_529", Tt = "_sourceName_m9g8v_534", Rt = "_mapArrow_m9g8v_550", At = "_targetCell_m9g8v_554", Et = "_selectWrap_m9g8v_562", Lt = "_confidence_m9g8v_567", $t = "_score_m9g8v_576", zt = "_skipLabel_m9g8v_577", Bt = "_warn_m9g8v_578", Ot = "_manual_m9g8v_579", Dt = "_matching_m9g8v_580", Vt = "_percent_m9g8v_595", Ft = "_meter_m9g8v_611", Wt = "_reviewBar_m9g8v_650", jt = "_okIcon_m9g8v_664", Pt = "_clean_m9g8v_668", Ht = "_reviewTable_m9g8v_678", Ut = "_rowNum_m9g8v_686", Xt = "_cell_m9g8v_694", Gt = "_cellButton_m9g8v_708", qt = "_cellValue_m9g8v_721", Yt = "_cellIcon_m9g8v_728", Kt = "_cellOk_m9g8v_728", Zt = "_cellMessage_m9g8v_740", Jt = "_cellInput_m9g8v_755", Qt = "_rowActions_m9g8v_775", en = "_progressView_m9g8v_783", tn = "_doneView_m9g8v_784", nn = "_bigCount_m9g8v_793", rn = "_of_m9g8v_804", sn = "_progressText_m9g8v_811", an = "_bar_m9g8v_815", on = "_batch_m9g8v_833", cn = "_batchError_m9g8v_834", ln = "_progressActions_m9g8v_850", dn = "_doneMark_m9g8v_857", pn = "_doneTitle_m9g8v_868", un = "_summary_m9g8v_879", mn = "_doneActions_m9g8v_912", hn = "_next_m9g8v_970", a = {
  frame: We,
  srOnly: je,
  roll: Pe,
  rollDigit: He,
  rollStrip: Ue,
  progress: Xe,
  stepCount: Ge,
  stepper: qe,
  stepItem: Ye,
  connector: Ke,
  stepButton: Ze,
  stepMark: Je,
  stepFill: Qe,
  stepGlyph: et,
  stepLabel: tt,
  viewport: nt,
  body: rt,
  leaving: st,
  step: at,
  stepHead: ot,
  foot: ct,
  buttonText: lt,
  skipNote: it,
  drop: dt,
  dropIcon: pt,
  dropTitle: ut,
  dropText: mt,
  link: ht,
  error: ft,
  fileCard: gt,
  fileRow: _t,
  fileIcon: vt,
  fileText: wt,
  reading: yt,
  previewWrap: kt,
  tableScroll: Nt,
  table: bt,
  empty: xt,
  more: St,
  mapList: Mt,
  mapRow: Ct,
  source: It,
  sourceName: Tt,
  mapArrow: Rt,
  targetCell: At,
  selectWrap: Et,
  confidence: Lt,
  score: $t,
  skipLabel: zt,
  warn: Bt,
  manual: Ot,
  matching: Dt,
  percent: Vt,
  meter: Ft,
  reviewBar: Wt,
  okIcon: jt,
  clean: Pt,
  reviewTable: Ht,
  rowNum: Ut,
  cell: Xt,
  cellButton: Gt,
  cellValue: qt,
  cellIcon: Yt,
  cellOk: Kt,
  cellMessage: Zt,
  cellInput: Jt,
  rowActions: Qt,
  progressView: en,
  doneView: tn,
  bigCount: nn,
  of: rn,
  progressText: sn,
  bar: an,
  batch: on,
  batchError: cn,
  progressActions: ln,
  doneMark: dn,
  doneTitle: pn,
  summary: un,
  doneActions: mn,
  next: hn
}, fn = Array.from({ length: 10 }, (e, n) => n);
function gn({ digit: e, enter: n }) {
  const s = _(null);
  return z(() => {
    const r = s.current;
    if (!n || !r || B()) return;
    const d = r.offsetWidth, c = r.animate([{ width: "0px", opacity: 0 }, { width: `${d}px`, opacity: 1 }], { duration: 440, easing: Y });
    return () => c.cancel();
  }, []), /* @__PURE__ */ t("span", { ref: s, className: a.rollDigit, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: a.rollStrip, style: { transform: `translateY(-${e * 10}%)` }, children: fn.map((r) => /* @__PURE__ */ t("span", { children: r }, r)) }) });
}
function $({ value: e, countUp: n = !1 }) {
  const [s, r] = R(n ? 0 : e), d = _(!1), c = _(0);
  q(() => {
    const u = requestAnimationFrame(() => r(e));
    return () => cancelAnimationFrame(u);
  }, [e]);
  const o = String(Math.max(0, Math.round(s))).split("").map(Number), p = d.current ? c.current : o.length;
  return q(() => {
    d.current = !0, c.current = o.length;
  }), /* @__PURE__ */ l("span", { className: a.roll, children: [
    o.map((u, i) => {
      const h = o.length - 1 - i;
      return /* @__PURE__ */ t(gn, { digit: u, enter: h >= p }, h);
    }),
    /* @__PURE__ */ t("span", { className: a.srOnly, children: e })
  ] });
}
const _n = 250;
function vn({ records: e, batchSize: n, noun: s, result: r, onImportBatch: d, onFinished: c, onCancel: o, onDownload: p, onRestart: u }) {
  const i = e.length, h = Math.max(1, Math.floor(n)), y = Math.max(1, Math.ceil(i / h)), [v, x] = R(0), [b, N] = R(1), [T, k] = R(null), [g, w] = R(0), M = _(0), I = _({ created: 0, updated: 0 }), E = _({ onImportBatch: d, onFinished: c });
  E.current = { onImportBatch: d, onFinished: c }, q(() => {
    if (r) return;
    let F = !1;
    const K = setTimeout(async () => {
      for (let L = M.current; L < y; L++) {
        N(L + 1);
        let U;
        try {
          U = await E.current.onImportBatch(e.slice(L * h, (L + 1) * h));
        } catch (P) {
          F || k(P instanceof Error && P.message ? P.message : "The batch could not be imported.");
          return;
        }
        if (F) return;
        I.current = { created: I.current.created + U.created, updated: I.current.updated + U.updated }, M.current = L + 1, x(Math.min(i, (L + 1) * h));
      }
      await new Promise((L) => setTimeout(L, _n)), F || E.current.onFinished(I.current);
    });
    return () => {
      F = !0, clearTimeout(K);
    };
  }, [g]);
  const A = _(null), j = G(!r, A, { to: { opacity: 0 }, pop: !0, duration: 300, easing: O });
  return /* @__PURE__ */ l("div", { className: a.step, children: [
    j && /* @__PURE__ */ l("div", { ref: A, className: a.progressView, children: [
      /* @__PURE__ */ l("p", { className: a.bigCount, "aria-live": "polite", children: [
        /* @__PURE__ */ t($, { value: v }),
        /* @__PURE__ */ l("span", { className: a.of, children: [
          " of ",
          i
        ] })
      ] }),
      /* @__PURE__ */ l("p", { className: a.progressText, children: [
        "Importing ",
        s[1]
      ] }),
      /* @__PURE__ */ t("div", { className: a.bar, role: "progressbar", "aria-valuemin": 0, "aria-valuemax": i, "aria-valuenow": v, "aria-label": "Import progress", "data-failed": T !== null || void 0, children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${i ? v / i : 1})` } }) }),
      T === null ? /* @__PURE__ */ l("p", { className: a.batch, children: [
        "Batch ",
        b,
        " of ",
        y
      ] }) : /* @__PURE__ */ l("p", { className: a.batchError, role: "alert", children: [
        "Batch ",
        b,
        " of ",
        y,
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
              k(null), w((F) => F + 1);
            },
            children: [
              /* @__PURE__ */ t(be, {}),
              " Retry batch"
            ]
          }
        )
      ] })
    ] }),
    r && /* @__PURE__ */ t(wn, { result: r, noun: s, onDownload: p, onRestart: u })
  ] });
}
function wn({ result: e, noun: n, onDownload: s, onRestart: r }) {
  const d = _(null), c = _(null), [o, p] = R(!1);
  z(() => {
    D(d.current, { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" }, { duration: 450, easing: O }), D(c.current, { strokeDashoffset: 1 }, { duration: 500, delay: 120, easing: O });
  }, []);
  const u = e.created + e.updated;
  return /* @__PURE__ */ l("div", { ref: d, className: a.doneView, children: [
    /* @__PURE__ */ t("span", { className: a.doneMark, "aria-hidden": "true", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "24", height: "24", children: /* @__PURE__ */ t("path", { ref: c, d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) }) }),
    /* @__PURE__ */ l("h2", { className: a.doneTitle, children: [
      /* @__PURE__ */ t($, { value: u, countUp: !0 }),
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
      /* @__PURE__ */ t("dd", { children: /* @__PURE__ */ t($, { value: h, countUp: !0 }) })
    ] }, i)) }),
    /* @__PURE__ */ l("div", { className: a.doneActions, children: [
      e.skipped > 0 && /* @__PURE__ */ l(
        V,
        {
          variant: "secondary",
          size: "sm",
          onClick: () => {
            s(), p(!0);
          },
          children: [
            o ? /* @__PURE__ */ t(Q, { size: 15 }) : /* @__PURE__ */ t(Fe, {}),
            " ",
            o ? "Saved skipped rows" : "Skipped rows CSV"
          ]
        }
      ),
      /* @__PURE__ */ l(V, { variant: "primary", size: "sm", onClick: r, children: [
        /* @__PURE__ */ t(be, {}),
        " Import another file"
      ] })
    ] })
  ] });
}
const yn = 5e3, kn = "That file has no header row or no data. Export it as CSV with column names in the first row.", Nn = "That file has more than 5,000 rows. Split it into smaller files and import them one at a time.";
function bn(e) {
  const n = [];
  let s = [], r = "", d = !1;
  const c = e.replace(/^﻿/, "");
  for (let o = 0; o < c.length; o++) {
    const p = c[o];
    d ? p === '"' && c[o + 1] === '"' ? (r += '"', o++) : p === '"' ? d = !1 : r += p : p === '"' ? d = !0 : p === "," ? (s.push(r), r = "") : p === `
` || p === "\r" ? (p === "\r" && c[o + 1] === `
` && o++, s.push(r), n.push(s), s = [], r = "") : r += p;
  }
  return (r || s.length) && (s.push(r), n.push(s)), n.filter((o) => o.some((p) => p.trim() !== ""));
}
function xn(e, n, s) {
  const [r, ...d] = bn(s);
  if (!r || r.length < 2 || !d.length) return kn;
  if (d.length > yn) return Nn;
  const c = r.map((p) => p.trim()), o = d.map((p) => c.map((u, i) => p[i] ?? ""));
  return { name: e, size: n, headers: c, rows: o };
}
const Sn = (e) => `${(e / 1024).toFixed(1)} KB`, se = (e) => e.toLowerCase().replace(/[-_.]/g, "").replace(/\s+/g, " ").trim(), Mn = (e) => e >= 0.9 ? "Exact" : e >= 0.75 ? "Likely" : "Check";
function Cn(e, n, s) {
  const r = se(e);
  if (!r) return 0;
  const d = s.exact.map(se), c = (s.synonyms ?? []).map(se);
  if (d.includes(r)) return 0.99;
  if (c.includes(r)) {
    const o = n.filter((u) => u.trim()), p = s.sniff ? o.filter((u) => s.sniff(u)).length : 0;
    return o.length && p / o.length >= 0.6 ? 0.95 : 0.88;
  }
  return r.length >= 3 && [...d, ...c].some((o) => o.includes(r) || r.includes(o)) ? 0.64 : 0;
}
function In(e, n) {
  const s = [];
  e.headers.forEach((c, o) => {
    const p = e.rows.map((u) => u[o]);
    n.forEach((u, i) => {
      const h = Cn(c, p, u);
      h > 0 && s.push({ col: o, t: i, score: h });
    });
  }), s.sort((c, o) => o.score - c.score || c.col - o.col || c.t - o.t);
  const r = e.headers.map(() => ({ target: null, match: { kind: "none" } })), d = /* @__PURE__ */ new Set();
  for (const { col: c, t: o, score: p } of s)
    r[c].target !== null || d.has(o) || (d.add(o), r[c] = { target: n[o].key, match: { kind: "auto", score: p, level: Mn(p) } });
  return r;
}
const Tn = (e, n) => e.rows.map((s) => s[n]).filter((s) => s.trim()).slice(0, 2).join(", ");
function oe(e, n) {
  const s = e?.validate?.(n) ?? null;
  if (!s) return null;
  const r = e?.fix?.(n) ?? null;
  return { message: s, fix: r !== null && r !== n && !e?.validate?.(r) ? r : null };
}
const Rn = (e) => /[",\n\r]/.test(e) || e !== e.trim() ? `"${e.replace(/"/g, '""')}"` : e, An = (e, n) => [e, ...n].map((s) => s.map(Rn).join(",")).join(`
`) + `
`, En = 240, Ln = 117;
function $n(e, n, s) {
  const r = n[e];
  if (r === null) return { kind: "skipped" };
  if (n.filter((c) => c === r).length > 1) return { kind: "twice" };
  const d = s[e];
  return d.target !== r || d.match.kind !== "auto" ? { kind: "manual" } : { kind: "auto", score: d.match.score, level: d.match.level };
}
function zn({ file: e, targets: n, auto: s, mapping: r, matched: d, onMatched: c, onMap: o, onBack: p, onNext: u }) {
  const i = e.headers.length, [h, y] = R(d || B() ? i : 0);
  q(() => {
    if (h >= i) {
      d || c();
      return;
    }
    const k = setTimeout(() => y((g) => g + 1), h === 0 ? En : Ln);
    return () => clearTimeout(k);
  }, [h, i, d, c]);
  const v = [{ value: "", label: "Do not import" }, ...n.map((k) => ({ value: k.key, label: k.required ? `${k.label} (required)` : k.label }))], x = r.filter((k, g) => k !== null && g < h).length, b = new Set(r.filter(Boolean)), N = r.some((k, g) => k !== null && r.indexOf(k) !== g), T = h >= i && !N && n.every((k) => !k.required || b.has(k.key));
  return /* @__PURE__ */ l("div", { className: a.step, children: [
    /* @__PURE__ */ l("div", { className: a.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Map columns" }),
      /* @__PURE__ */ l("p", { children: [
        /* @__PURE__ */ t($, { value: x }),
        " of ",
        i,
        " columns matched"
      ] })
    ] }),
    /* @__PURE__ */ t("ul", { className: a.mapList, children: e.headers.map((k, g) => /* @__PURE__ */ l("li", { className: a.mapRow, "data-skip": r[g] === null || void 0, children: [
      /* @__PURE__ */ l("div", { className: a.source, children: [
        /* @__PURE__ */ t("span", { className: a.sourceName, children: k }),
        /* @__PURE__ */ t("small", { children: Tn(e, g) })
      ] }),
      /* @__PURE__ */ t(ae, { className: a.mapArrow }),
      /* @__PURE__ */ l("div", { className: a.targetCell, children: [
        /* @__PURE__ */ t("div", { className: a.selectWrap, children: /* @__PURE__ */ t(
          $e,
          {
            label: `Field for ${k}`,
            hideLabel: !0,
            size: "sm",
            value: r[g] ?? "",
            options: v,
            onValueChange: (w) => o(g, w || null)
          }
        ) }),
        /* @__PURE__ */ t(Bn, { badge: g < h ? $n(g, r, s) : { kind: "matching" } })
      ] })
    ] }, g)) }),
    /* @__PURE__ */ l("div", { className: a.foot, children: [
      /* @__PURE__ */ l(V, { variant: "secondary", size: "sm", onClick: p, children: [
        /* @__PURE__ */ t(ke, {}),
        " Back"
      ] }),
      /* @__PURE__ */ l(V, { variant: "primary", size: "sm", className: a.next, disabled: !T, onClick: u, children: [
        "Review rows ",
        /* @__PURE__ */ t(ae, {})
      ] })
    ] })
  ] });
}
function Bn({ badge: e }) {
  const n = _(null), s = G(e.kind === "matching", n, { to: { opacity: 0 }, duration: 260, easing: O });
  return /* @__PURE__ */ l("div", { className: a.confidence, children: [
    s && /* @__PURE__ */ t("span", { ref: n, className: a.matching, children: "Matching" }),
    e.kind === "auto" && /* @__PURE__ */ t(On, { score: e.score, level: e.level }),
    e.kind === "skipped" && /* @__PURE__ */ t("span", { className: a.skipLabel, children: "Skipped" }),
    e.kind === "twice" && /* @__PURE__ */ t("span", { className: a.warn, children: "Used twice" }),
    e.kind === "manual" && /* @__PURE__ */ t("span", { className: a.manual, children: "Manual" })
  ] });
}
function On({ score: e, level: n }) {
  const s = _(null), r = _(null);
  return z(() => {
    D(s.current, { opacity: 0, filter: "blur(3px)" }, { duration: 260, easing: O }), D(r.current, { transform: "scaleX(0)" }, { delay: 30 });
  }, []), /* @__PURE__ */ l("span", { ref: s, className: a.score, "data-level": n, children: [
    /* @__PURE__ */ t("span", { className: a.meter, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: r, style: { transform: `scaleX(${e})` } }) }),
    /* @__PURE__ */ l("span", { className: a.percent, children: [
      /* @__PURE__ */ t($, { value: Math.round(e * 100) }),
      "%"
    ] })
  ] });
}
const Dn = 90, Vn = 1e3, Fn = 550, Wn = 75, ce = 260, J = (e, n) => `${e}:${n}`;
function jn({ values: e, mapping: n, targets: s, skipped: r, noun: d, onEdit: c, onSkip: o, onBack: p, onImport: u }) {
  const i = he(
    () => n.flatMap((m, f) => {
      const S = s.find((C) => C.key === m);
      return S ? [{ col: f, target: S }] : [];
    }),
    [n, s]
  ), h = he(
    () => e.map((m) => new Map(i.flatMap(({ col: f, target: S }) => {
      const C = oe(S, m[f]);
      return C ? [[f, C]] : [];
    }))),
    [e, i]
  ), y = e.map((m, f) => f).filter((m) => !r.has(m)), v = y.filter((m) => h[m].size > 0), x = y.length - v.length, b = v.flatMap((m) => [...h[m]].filter(([, f]) => f.fix !== null).map(([f, S]) => ({ row: m, col: f, fix: S.fix }))), [N, T] = R("issues"), k = _(N);
  k.current = N;
  const [g, w] = R(!1), [M, I] = R(null), [E, A] = R(/* @__PURE__ */ new Set()), [j, F] = R(/* @__PURE__ */ new Set()), [K, L] = R(/* @__PURE__ */ new Set()), U = _([]), P = _(0);
  q(() => () => {
    U.current.forEach(clearTimeout), clearTimeout(P.current);
  }, []);
  const X = (m, f) => U.current.push(window.setTimeout(f, m)), le = (m) => {
    A((f) => new Set(f).add(m)), X(Vn, () => A((f) => {
      const S = new Set(f);
      return S.delete(m), S;
    }));
  }, [ie, Me] = R(v);
  if (ie.join() !== v.join()) {
    const m = ie.filter((f) => !v.includes(f) && !r.has(f));
    m.length && F((f) => /* @__PURE__ */ new Set([...f, ...m])), Me(v);
  }
  q(() => {
    clearTimeout(P.current), j.size && (P.current = window.setTimeout(() => {
      const m = [...j].sort((S, C) => S - C);
      if (k.current === "all") {
        F(/* @__PURE__ */ new Set());
        return;
      }
      const f = B() ? 0 : Wn;
      m.forEach((S, C) => X(C * f, () => L((H) => new Set(H).add(S)))), X((m.length - 1) * f + (B() ? 0 : ce), () => {
        F((S) => new Set([...S].filter((C) => !m.includes(C)))), L((S) => new Set([...S].filter((C) => !m.includes(C))));
      });
    }, Fn));
  }, [j, e]);
  const Ce = (m) => {
    o(m), L((f) => new Set(f).add(m)), X(B() ? 0 : ce, () => {
      L((f) => {
        const S = new Set(f);
        return S.delete(m), S;
      });
    });
  }, Ie = () => {
    if (g) return;
    const m = B() ? 0 : Dn;
    w(!0), X(b.length * m, () => w(!1)), b.forEach(
      ({ row: f, col: S, fix: C }, H) => X(H * m, () => {
        c(f, S, C), le(J(f, S));
      })
    );
  }, Te = (m, f, S) => {
    if (I(null), S === e[m][f]) return;
    const C = h[m].get(f);
    c(m, f, S);
    const H = i.find((re) => re.col === f)?.target;
    C && !oe(H, S) && le(J(m, f));
  }, de = (N === "issues" ? [.../* @__PURE__ */ new Set([...v, ...j, ...K])] : [.../* @__PURE__ */ new Set([...y, ...K])]).sort((m, f) => m - f), pe = _(null);
  Hn(pe, K);
  const ue = _(null), ne = _(b.length);
  b.length && (ne.current = b.length);
  const Re = G(b.length > 0, ue, { from: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, to: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, duration: 340, easing: O }), Z = v.length;
  return /* @__PURE__ */ l("div", { className: a.step, children: [
    /* @__PURE__ */ l("div", { className: a.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Review" }),
      /* @__PURE__ */ t("p", { "aria-live": "polite", children: Z === 0 ? /* @__PURE__ */ l(me, { children: [
        /* @__PURE__ */ t(Q, { size: 14, className: a.okIcon }),
        " All ",
        /* @__PURE__ */ t($, { value: x }),
        " rows are ready"
      ] }) : /* @__PURE__ */ l(me, { children: [
        /* @__PURE__ */ t($, { value: Z }),
        " ",
        Z === 1 ? "row needs" : "rows need",
        " attention · ",
        /* @__PURE__ */ t($, { value: x }),
        " ready"
      ] }) })
    ] }),
    /* @__PURE__ */ l("div", { className: a.reviewBar, children: [
      /* @__PURE__ */ t(
        Be,
        {
          label: "Rows",
          size: "sm",
          value: N,
          onValueChange: (m) => T(m === "all" ? "all" : "issues"),
          options: [
            { value: "issues", label: "Issues", accessory: /* @__PURE__ */ t($, { value: v.reduce((m, f) => m + h[f].size, 0) }) },
            { value: "all", label: "All rows", accessory: /* @__PURE__ */ t($, { value: y.length }) }
          ]
        }
      ),
      Re && /* @__PURE__ */ l(V, { ref: ue, variant: "secondary", size: "sm", onClick: Ie, disabled: g || b.length === 0, children: [
        /* @__PURE__ */ t(Ve, {}),
        /* @__PURE__ */ l("span", { className: a.buttonText, children: [
          "Fix ",
          /* @__PURE__ */ t($, { value: ne.current }),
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
          const f = m + 2, S = h[m].size === 0 && !r.has(m);
          return /* @__PURE__ */ l("tr", { "data-row": m, "data-clean": N === "issues" && S || void 0, children: [
            /* @__PURE__ */ t("td", { className: a.rowNum, children: f }),
            i.map(({ col: C, target: H }) => /* @__PURE__ */ t(
              Pn,
              {
                label: H.label,
                line: f,
                value: e[m][C],
                issue: h[m].get(C) ?? null,
                glowing: E.has(J(m, C)),
                editing: M === J(m, C),
                onStart: () => I(J(m, C)),
                onCommit: (re) => Te(m, C, re),
                onCancel: () => I(null)
              },
              C
            )),
            /* @__PURE__ */ t("td", { className: a.rowActions, children: /* @__PURE__ */ t(ye, { variant: "ghost", size: "xs", "aria-label": `Skip row ${f}`, title: "Skip row", onClick: () => Ce(m), children: /* @__PURE__ */ t(Ne, { size: 14 }) }) })
          ] }, m);
        }) })
      ] }),
      N === "issues" && de.length === 0 && /* @__PURE__ */ l("p", { className: a.clean, children: [
        /* @__PURE__ */ t(Q, { size: 15 }),
        " Nothing left to fix"
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: a.foot, children: [
      /* @__PURE__ */ l(V, { variant: "secondary", size: "sm", onClick: p, children: [
        /* @__PURE__ */ t(ke, {}),
        " Back"
      ] }),
      /* @__PURE__ */ t(V, { variant: "primary", size: "sm", className: a.next, disabled: x === 0, onClick: u, children: /* @__PURE__ */ l("span", { className: a.buttonText, children: [
        "Import ",
        /* @__PURE__ */ t($, { value: x }),
        " ",
        x === 1 ? d[0] : d[1],
        Z > 0 && /* @__PURE__ */ l("span", { className: a.skipNote, children: [
          " ",
          "· skip ",
          /* @__PURE__ */ t($, { value: Z })
        ] })
      ] }) })
    ] })
  ] });
}
function Pn({ label: e, line: n, value: s, issue: r, glowing: d, editing: c, onStart: o, onCommit: p, onCancel: u }) {
  const i = _(null), h = _(null), y = _(!1), v = _(!1);
  z(() => {
    if (c) {
      y.current = !1;
      const N = i.current;
      N?.focus(), N?.setSelectionRange(N.value.length, N.value.length);
    } else v.current && (v.current = !1, h.current?.focus({ preventScroll: !0 }));
  }, [c]);
  const x = (N) => {
    y.current || (y.current = !0, v.current = document.activeElement === i.current, N ? p(i.current?.value ?? s) : u());
  }, b = (N) => {
    ze(N) || (N.key === "Enter" ? (N.preventDefault(), x(!0)) : N.key === "Escape" && (N.preventDefault(), x(!1)));
  };
  return /* @__PURE__ */ l("td", { className: a.cell, "data-issue": r ? "" : void 0, "data-fixed": d && !r || void 0, "data-editing": c || void 0, children: [
    /* @__PURE__ */ l("button", { ref: h, type: "button", className: a.cellButton, "aria-label": `Edit ${e}, row ${n}${r ? `, ${r.message}` : ""}`, onClick: o, children: [
      r ? /* @__PURE__ */ t(De, { className: a.cellIcon }) : d ? /* @__PURE__ */ t(Q, { className: a.cellOk }) : null,
      /* @__PURE__ */ t("span", { className: a.cellValue, children: s.trim() ? s : /* @__PURE__ */ t("span", { className: a.empty, children: "Empty" }) }),
      r && /* @__PURE__ */ t("span", { className: a.cellMessage, children: r.message })
    ] }),
    c && /* @__PURE__ */ t("input", { ref: i, className: a.cellInput, "aria-label": `${e}, row ${n}`, defaultValue: s, onKeyDown: b, onBlur: () => x(!0) })
  ] });
}
function Hn(e, n) {
  const s = _(/* @__PURE__ */ new Map()), r = _(/* @__PURE__ */ new Set());
  z(() => {
    const d = e.current;
    if (!d) return;
    const c = /* @__PURE__ */ new Map(), o = s.current.size === 0;
    for (const p of d.querySelectorAll("tr[data-row]")) {
      const u = p.dataset.row, i = p.offsetTop;
      if (c.set(u, i), n.has(Number(u))) {
        !r.current.has(u) && !B() && (r.current.add(u), p.animate([{ transform: "translateX(24px)", opacity: 0 }], { duration: ce, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "forwards" }));
        continue;
      }
      r.current.delete(u);
      const h = s.current.get(u);
      if (h === void 0) {
        o || D(p, { opacity: 0 }, { duration: 260, easing: O });
        continue;
      }
      const y = new DOMMatrixReadOnly(getComputedStyle(p).transform).m42, v = h - i + y;
      if (!(Math.abs(v) < 0.5)) {
        for (const x of p.getAnimations()) x.cancel();
        B() || p.animate([{ transform: `translate3d(0, ${v}px, 0)` }, { transform: "none" }], { duration: 440, easing: Y });
      }
    }
    for (const p of r.current) c.has(p) || r.current.delete(p);
    s.current = c;
  });
}
const Un = ["Upload", "Map columns", "Review", "Import"], Xn = { duration: 450, easing: O };
function Gn({ current: e, locked: n, onGo: s }) {
  const r = _(null), d = _(null);
  return z(() => {
    const c = r.current;
    if (!c) {
      d.current = null;
      return;
    }
    const o = c.getBoundingClientRect().left;
    d.current !== null && Math.abs(d.current - o) > 0.5 && D(c, { transform: `translateX(${d.current - o}px)` }, Xn), d.current = o;
  }, [e]), /* @__PURE__ */ l("div", { className: a.progress, children: [
    /* @__PURE__ */ l("p", { className: a.stepCount, "aria-hidden": "true", children: [
      "Step ",
      /* @__PURE__ */ t($, { value: Math.min(e, 3) + 1 }),
      " of 4"
    ] }),
    /* @__PURE__ */ t("ol", { className: a.stepper, "aria-label": "Import steps", children: Un.map((c, o) => {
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
            onClick: () => s(o),
            children: [
              /* @__PURE__ */ l("span", { className: a.stepMark, "aria-hidden": "true", children: [
                p === "current" && /* @__PURE__ */ t("span", { ref: r, className: a.stepFill }),
                /* @__PURE__ */ t(qn, { done: p === "done", n: o + 1 })
              ] }),
              /* @__PURE__ */ t("span", { className: a.stepLabel, "aria-hidden": "true", children: c })
            ]
          }
        )
      ] }, c);
    }) })
  ] });
}
function qn({ done: e, n }) {
  const s = _(null), r = _(e);
  return z(() => {
    e && !r.current && D(s.current, { opacity: 0, transform: "scale(0.5)" }), r.current = e;
  }, [e]), /* @__PURE__ */ t("span", { ref: s, className: a.stepGlyph, children: e ? /* @__PURE__ */ t(Q, { size: 13, stroke: 2.4 }) : n }, e ? "check" : "n");
}
const xe = 380, Yn = 5;
function Kn({ upload: e, onFile: n, onSample: s, onRemove: r, onNext: d }) {
  const c = `${Ae()}-file`, o = _(null), p = _(null), u = _(null), [i, h] = R(!1), y = e.kind === "empty", v = G(y, o, { from: { opacity: 0, transform: "scale(0.98)" }, to: { opacity: 0, transform: "scale(0.98)" }, pop: !0 }), x = G(!y, p, { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 0, transform: "translateY(-8px)" }, pop: !0 }), b = y ? e.error : null, N = G(b !== null, u, { from: { opacity: 0 }, to: { opacity: 0 }, duration: 200, easing: O }), T = _(b);
  b && (T.current = b);
  const k = _({ name: "", detail: "", file: null });
  if (e.kind === "reading" && (k.current = { name: e.name, detail: "Reading", file: null }), e.kind === "ready") {
    const w = e.file;
    k.current = { name: w.name, detail: `${w.rows.length} rows · ${w.headers.length} columns · ${Sn(w.size)}`, file: w };
  }
  z(() => {
    ge(o.current?.querySelector(`.${a.dropIcon}`), [{ transform: i ? "translateY(-4px)" : "none" }]), ge(o.current, [{ transform: i ? "scale(1.01)" : "none" }]);
  }, [i]);
  const g = (w, M) => {
    w.preventDefault(), h(M);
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
          /* @__PURE__ */ t("span", { children: k.current.name }),
          /* @__PURE__ */ t("small", { children: k.current.detail })
        ] }),
        /* @__PURE__ */ t(ye, { variant: "ghost", size: "sm", "aria-label": "Remove file", onClick: r, children: /* @__PURE__ */ t(Ne, {}) })
      ] }),
      e.kind === "reading" && /* @__PURE__ */ t(Zn, {}),
      k.current.file && /* @__PURE__ */ t(Jn, { file: k.current.file })
    ] }),
    v && /* @__PURE__ */ l(
      "label",
      {
        ref: o,
        htmlFor: c,
        className: a.drop,
        "data-dragging": i || void 0,
        onDragEnter: (w) => g(w, !0),
        onDragOver: (w) => g(w, !0),
        onDragLeave: (w) => g(w, !1),
        onDrop: (w) => {
          g(w, !1);
          const M = w.dataTransfer.files[0];
          M && n(M);
        },
        children: [
          /* @__PURE__ */ t("span", { className: a.dropIcon, children: /* @__PURE__ */ t(Oe, {}) }),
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
              onChange: (w) => {
                const M = w.target.files?.[0];
                w.target.value = "", M && n(M);
              }
            }
          )
        ]
      }
    ),
    N && /* @__PURE__ */ t("p", { ref: u, className: a.error, role: "alert", children: T.current }),
    /* @__PURE__ */ l("div", { className: a.foot, children: [
      y && s ? /* @__PURE__ */ l(V, { variant: "secondary", size: "sm", onClick: s, children: [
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
function Zn() {
  const e = _(null);
  return z(() => {
    D(e.current, { transform: "scaleX(0)" }, { duration: xe, easing: O });
  }, []), /* @__PURE__ */ t("div", { className: a.reading, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: e }) });
}
function Jn({ file: e }) {
  const n = _(null);
  z(() => {
    D(n.current, { opacity: 0 }, { duration: 160, easing: O }), n.current?.querySelectorAll("tbody tr").forEach((r, d) => D(r, { opacity: 0, transform: "translateY(6px)" }, { delay: 30 + d * 35 }));
  }, []);
  const s = e.rows.slice(0, Yn);
  return /* @__PURE__ */ l("div", { ref: n, className: a.previewWrap, children: [
    /* @__PURE__ */ t("div", { className: a.tableScroll, tabIndex: 0, role: "region", "aria-label": "File preview", children: /* @__PURE__ */ l("table", { className: a.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: e.headers.map((r, d) => /* @__PURE__ */ t("th", { scope: "col", children: r }, d)) }) }),
      /* @__PURE__ */ t("tbody", { children: s.map((r, d) => /* @__PURE__ */ t("tr", { children: r.map((c, o) => /* @__PURE__ */ t("td", { children: c.trim() ? c : /* @__PURE__ */ t("span", { className: a.empty, children: "Empty" }) }, o)) }, d)) })
    ] }) }),
    /* @__PURE__ */ l("p", { className: a.more, children: [
      "Showing ",
      s.length,
      " of ",
      e.rows.length,
      " rows"
    ] })
  ] });
}
const _e = { duration: 450, easing: O }, ve = 28;
function Qn({ stepKey: e, dir: n, children: s }) {
  const [r, d] = R(e), [c, o] = R([]), p = _(s);
  r !== e ? (o((v) => [...v.filter((x) => x.key !== e), { key: r, node: p.current, dir: n }]), d(e)) : p.current = s;
  const u = _(null), i = _(null), h = _(null), y = _(!1);
  return z(() => {
    const v = u.current, x = i.current;
    if (!v || !x) return;
    const b = () => {
      const T = Math.round(x.getBoundingClientRect().height), k = v.getBoundingClientRect().height;
      if (h.current?.cancel(), v.style.height = `${T}px`, !y.current || B() || Math.abs(k - T) < 1) {
        y.current = !0;
        return;
      }
      h.current = v.animate([{ height: `${k}px` }, { height: `${T}px` }], { duration: te, easing: Y });
    };
    b();
    const N = new ResizeObserver(b);
    return N.observe(x), () => N.disconnect();
  }, [r]), /* @__PURE__ */ t("div", { ref: u, className: a.viewport, children: /* @__PURE__ */ l("div", { className: a.body, children: [
    c.map((v) => /* @__PURE__ */ t(we, { dir: v.dir, leaving: !0, onGone: () => o((x) => x.filter((b) => b.key !== v.key)), children: v.node }, v.key)),
    /* @__PURE__ */ t(we, { dir: n, paneRef: i, animateIn: c.length > 0, children: s }, r)
  ] }) });
}
function we({
  dir: e,
  leaving: n = !1,
  animateIn: s = !1,
  paneRef: r,
  onGone: d,
  children: c
}) {
  const o = _(null), p = r ?? o, [u] = R(s);
  return z(() => {
    u && D(p.current, { opacity: 0, filter: "blur(4px)", transform: `translateX(${ve * e}px)` }, _e);
  }, []), z(() => {
    const i = p.current;
    if (!n || !i) return;
    if (B()) {
      d?.();
      return;
    }
    const h = i.animate([{ opacity: 0, filter: "blur(4px)", transform: `translateX(${-ve * e}px)` }], { ..._e, fill: "forwards" });
    return h.finished.then(() => d?.(), () => {
    }), () => h.cancel();
  }, [n]), /* @__PURE__ */ t("div", { ref: p, className: n ? a.leaving : void 0, inert: n || void 0, children: c });
}
const ee = ["upload", "map", "review", "import"], Se = {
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
function er(e, n) {
  switch (n.type) {
    case "read":
      return { ...e, upload: { kind: "reading", name: n.name, size: n.size } };
    case "loaded": {
      const s = In(n.file, n.targets);
      return {
        ...e,
        upload: { kind: "ready", file: n.file },
        auto: s,
        mapping: s.map((r) => r.target),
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
      const s = ee.indexOf(n.step) >= ee.indexOf(e.step) ? 1 : -1;
      return { ...e, step: n.step, dir: s };
    }
    case "matched":
      return { ...e, matched: !0 };
    case "map":
      return { ...e, mapping: e.mapping.map((s, r) => r === n.col ? n.target : s) };
    case "edit":
      return { ...e, values: e.values.map((s, r) => r === n.row ? s.map((d, c) => c === n.col ? n.value : d) : s) };
    case "skip":
      return { ...e, skipped: new Set(e.skipped).add(n.row) };
    case "finished":
      return { ...e, result: n.result };
    case "restart":
      return { ...Se, dir: -1 };
  }
}
function dr({
  targets: e,
  onImportBatch: n,
  onComplete: s,
  sampleFile: r,
  onDownloadSkipped: d = tr,
  batchSize: c = 100,
  noun: o = ["record", "records"],
  className: p
}) {
  const [u, i] = Ee(er, Se), h = _(0), y = u.upload.kind === "ready" ? u.upload.file : null, v = (g, w, M) => {
    const I = ++h.current;
    i({ type: "read", name: g, size: w });
    const E = performance.now();
    M.then((A) => xn(g, w, A)).catch(() => "That file could not be read. Try exporting it again as CSV.").then(async (A) => {
      await new Promise((j) => setTimeout(j, Math.max(0, xe - (performance.now() - E)))), I === h.current && i(typeof A == "string" ? { type: "failed", message: A } : { type: "loaded", file: A, targets: e });
    });
  }, x = Le(() => i({ type: "matched" }), []), b = () => {
    const g = u.mapping.flatMap((M, I) => {
      const E = e.find((A) => A.key === M);
      return E ? [{ col: I, target: E }] : [];
    }), w = u.values.map((M, I) => !u.skipped.has(I) && g.every(({ col: E, target: A }) => !oe(A, M[E])));
    return {
      records: u.values.filter((M, I) => w[I]).map((M) => Object.fromEntries(g.map(({ col: I, target: E }) => [E.key, M[I].trim()]))),
      skippedRows: u.values.filter((M, I) => !w[I])
    };
  }, N = () => {
    if (!y) return;
    const g = b().skippedRows;
    d({ fileName: y.name.replace(/\.csv$/i, "") + "-skipped.csv", headers: y.headers, rows: g, csv: An(y.headers, g) });
  }, T = u.result ? 4 : ee.indexOf(u.step), k = (() => {
    switch (u.step) {
      case "upload":
        return /* @__PURE__ */ t(
          Kn,
          {
            upload: u.upload,
            onFile: (g) => v(g.name, g.size, g.text()),
            onSample: r && (() => v(r.name, r.size, r.text())),
            onRemove: () => {
              h.current++, i({ type: "remove" });
            },
            onNext: () => i({ type: "go", step: "map" })
          }
        );
      case "map":
        return y && /* @__PURE__ */ t(
          zn,
          {
            file: y,
            targets: e,
            auto: u.auto,
            mapping: u.mapping,
            matched: u.matched,
            onMatched: x,
            onMap: (g, w) => i({ type: "map", col: g, target: w }),
            onBack: () => i({ type: "go", step: "upload" }),
            onNext: () => i({ type: "go", step: "review" })
          }
        );
      case "review":
        return y && /* @__PURE__ */ t(
          jn,
          {
            file: y,
            values: u.values,
            mapping: u.mapping,
            targets: e,
            skipped: u.skipped,
            noun: o,
            onEdit: (g, w, M) => i({ type: "edit", row: g, col: w, value: M }),
            onSkip: (g) => i({ type: "skip", row: g }),
            onBack: () => i({ type: "go", step: "map" }),
            onImport: () => i({ type: "go", step: "import" })
          }
        );
      case "import":
        return /* @__PURE__ */ t(
          vn,
          {
            records: b().records,
            batchSize: c,
            noun: o,
            result: u.result,
            onImportBatch: n,
            onFinished: (g) => {
              const w = { ...g, skipped: u.values.length - b().records.length };
              i({ type: "finished", result: w }), s?.(w);
            },
            onCancel: () => i({ type: "go", step: "review" }),
            onDownload: N,
            onRestart: () => i({ type: "restart" })
          }
        );
    }
  })();
  return /* @__PURE__ */ l("div", { className: `${a.frame} ${p ?? ""}`, "data-iw-root": "", children: [
    /* @__PURE__ */ t(Gn, { current: T, locked: u.step === "import", onGo: (g) => i({ type: "go", step: ee[g] }) }),
    /* @__PURE__ */ t(Qn, { stepKey: u.step, dir: u.dir, children: k })
  ] });
}
function tr({ fileName: e, csv: n }) {
  const s = document.createElement("a");
  s.href = URL.createObjectURL(new Blob([n], { type: "text/csv" })), s.download = e, s.click(), setTimeout(() => URL.revokeObjectURL(s.href), 1e3);
}
export {
  dr as ImportWizard
};
