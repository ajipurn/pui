import "./import-wizard.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as p, Fragment as pe } from "react/jsx-runtime";
/* empty css                               */
import { useState as R, useRef as g, useLayoutEffect as z, useEffect as H, useMemo as me, useId as Re, useReducer as Me, useCallback as Ae } from "react";
import { Button as D, IconButton as ve } from "./button.js";
import { IconRotate as Ee, IconCheck as $e, IconWand as ze, IconX as Le, IconArrowLeft as Be, IconArrowRight as Oe, IconFileSpreadsheet as De, IconUpload as Ve, IconDownload as Fe, IconAlertCircle as We } from "@tabler/icons-react";
import { p as L } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Select as Pe } from "./select.js";
import { isComposing as Ue } from "@ui-sdk/core";
import { SegmentedControl as Xe } from "./segmented-control.js";
const Ge = ({ size: e = 20, ...n }) => /* @__PURE__ */ t(Ve, { size: e, "aria-hidden": "true", ...n }), fe = ({ size: e = 15, ...n }) => /* @__PURE__ */ t(De, { size: e, "aria-hidden": "true", ...n }), se = ({ size: e = 15, ...n }) => /* @__PURE__ */ t(Oe, { size: e, "aria-hidden": "true", ...n }), ye = ({ size: e = 15, ...n }) => /* @__PURE__ */ t(Be, { size: e, "aria-hidden": "true", ...n }), ke = ({ size: e = 16, ...n }) => /* @__PURE__ */ t(Le, { size: e, "aria-hidden": "true", ...n }), J = ({ size: e = 13, ...n }) => /* @__PURE__ */ t($e, { size: e, "aria-hidden": "true", ...n }), He = ({ size: e = 13, ...n }) => /* @__PURE__ */ t(We, { size: e, "aria-hidden": "true", ...n }), qe = ({ size: e = 14, ...n }) => /* @__PURE__ */ t(ze, { size: e, "aria-hidden": "true", ...n }), Ye = ({ size: e = 15, ...n }) => /* @__PURE__ */ t(Fe, { size: e, "aria-hidden": "true", ...n }), Ne = ({ size: e = 15, ...n }) => /* @__PURE__ */ t(Ee, { size: e, "aria-hidden": "true", ...n }), q = "linear(0 0%, 0.0213 2.78%, 0.0739 5.56%, 0.1443 8.33%, 0.2235 11.11%, 0.305 13.89%, 0.3849 16.67%, 0.4606 19.44%, 0.5305 22.22%, 0.594 25%, 0.6508 27.78%, 0.7011 30.56%, 0.7452 33.33%, 0.7836 36.11%, 0.8168 38.89%, 0.8454 41.67%, 0.8699 44.44%, 0.8907 47.22%, 0.9084 50%, 0.9234 52.78%, 0.9361 55.56%, 0.9467 58.33%, 0.9557 61.11%, 0.9632 63.89%, 0.9694 66.67%, 0.9747 69.44%, 0.979 72.22%, 0.9826 75%, 0.9857 77.78%, 0.9882 80.56%, 0.9902 83.33%, 0.992 86.11%, 0.9934 88.89%, 0.9946 91.67%, 0.9955 94.44%, 0.9963 97.22%, 1 100%)", ee = 440, B = "cubic-bezier(0.22, 1, 0.36, 1)";
function he(e, n, { duration: s = ee, delay: r = 0, easing: i = q } = {}) {
  if (!e) return null;
  const c = n[n.length - 1], a = () => {
    const d = e.style;
    for (const [l, f] of Object.entries(c)) l !== "offset" && l !== "easing" && l !== "composite" && d.setProperty(l.replace(/[A-Z]/g, (y) => `-${y.toLowerCase()}`), String(f));
  };
  if (L())
    return a(), null;
  const u = e.animate(n, { duration: s, delay: r, easing: i, fill: "both" });
  return u.finished.then(
    () => {
      a(), u.cancel();
    },
    () => {
    }
  ), u;
}
function O(e, n, { duration: s = ee, delay: r = 0, easing: i = q } = {}) {
  return !e || L() ? null : e.animate([{ ...n, offset: 0 }], { duration: s, delay: r, easing: i, fill: "backwards" });
}
function G(e, n, { from: s, to: r, pop: i = !1, duration: c = ee, easing: a = q }) {
  const [u, d] = R(e), l = g(e);
  return e && !u && d(!0), z(() => {
    const f = n.current, y = l.current;
    if (l.current = e, e) {
      f && Object.assign(f.style, { position: "", top: "", left: "", width: "", margin: "", pointerEvents: "" }), f && s && !y && O(f, s, { duration: c, easing: a });
      return;
    }
    if (!f || L()) {
      d(!1);
      return;
    }
    if (i) {
      const { offsetTop: x, offsetLeft: b, offsetWidth: N } = f;
      Object.assign(f.style, { position: "absolute", top: `${x}px`, left: `${b}px`, width: `${N}px`, margin: "0" });
    }
    f.style.pointerEvents = "none";
    const w = f.animate([r], { duration: c, easing: a, fill: "forwards" });
    return w.finished.then(() => d(!1), () => {
    }), () => w.cancel();
  }, [e]), u;
}
const Ke = "_frame_185ju_2", Ze = "_srOnly_185ju_49", Je = "_roll_185ju_63", Qe = "_rollDigit_185ju_71", et = "_rollStrip_185ju_77", tt = "_progress_185ju_90", nt = "_stepCount_185ju_99", rt = "_stepper_185ju_110", st = "_stepItem_185ju_120", ot = "_connector_185ju_131", at = "_stepButton_185ju_151", ct = "_stepMark_185ju_177", lt = "_stepFill_185ju_224", it = "_stepGlyph_185ju_232", ut = "_stepLabel_185ju_243", dt = "_viewport_185ju_249", pt = "_body_185ju_254", mt = "_leaving_185ju_258", ft = "_step_185ju_99", ht = "_stepHead_185ju_274", _t = "_foot_185ju_294", gt = "_buttonText_185ju_306", wt = "_skipNote_185ju_310", vt = "_drop_185ju_316", yt = "_dropIcon_185ju_349", kt = "_dropTitle_185ju_367", Nt = "_dropText_185ju_373", bt = "_link_185ju_377", xt = "_error_185ju_384", jt = "_fileCard_185ju_389", St = "_fileRow_185ju_397", It = "_fileIcon_185ju_404", Ct = "_fileText_185ju_409", Tt = "_reading_185ju_428", Rt = "_previewWrap_185ju_442", Mt = "_tableScroll_185ju_447", At = "_table_185ju_447", Et = "_empty_185ju_491", $t = "_more_185ju_495", zt = "_mapList_185ju_504", Lt = "_mapRow_185ju_515", Bt = "_source_185ju_529", Ot = "_sourceName_185ju_534", Dt = "_mapArrow_185ju_550", Vt = "_targetCell_185ju_554", Ft = "_selectWrap_185ju_562", Wt = "_confidence_185ju_567", Pt = "_score_185ju_576", Ut = "_skipLabel_185ju_577", Xt = "_warn_185ju_578", Gt = "_manual_185ju_579", Ht = "_matching_185ju_580", qt = "_percent_185ju_595", Yt = "_meter_185ju_611", Kt = "_reviewBar_185ju_650", Zt = "_okIcon_185ju_664", Jt = "_clean_185ju_668", Qt = "_reviewTable_185ju_678", en = "_rowNum_185ju_686", tn = "_cell_185ju_694", nn = "_cellButton_185ju_708", rn = "_cellValue_185ju_721", sn = "_cellIcon_185ju_728", on = "_cellOk_185ju_728", an = "_cellMessage_185ju_740", cn = "_cellInput_185ju_755", ln = "_rowActions_185ju_775", un = "_progressView_185ju_783", dn = "_doneView_185ju_784", pn = "_bigCount_185ju_793", mn = "_of_185ju_804", fn = "_progressText_185ju_811", hn = "_bar_185ju_815", _n = "_batch_185ju_833", gn = "_batchError_185ju_834", wn = "_progressActions_185ju_850", vn = "_doneMark_185ju_857", yn = "_doneTitle_185ju_868", kn = "_summary_185ju_879", Nn = "_doneActions_185ju_912", bn = "_next_185ju_970", o = {
  frame: Ke,
  srOnly: Ze,
  roll: Je,
  rollDigit: Qe,
  rollStrip: et,
  progress: tt,
  stepCount: nt,
  stepper: rt,
  stepItem: st,
  connector: ot,
  stepButton: at,
  stepMark: ct,
  stepFill: lt,
  stepGlyph: it,
  stepLabel: ut,
  viewport: dt,
  body: pt,
  leaving: mt,
  step: ft,
  stepHead: ht,
  foot: _t,
  buttonText: gt,
  skipNote: wt,
  drop: vt,
  dropIcon: yt,
  dropTitle: kt,
  dropText: Nt,
  link: bt,
  error: xt,
  fileCard: jt,
  fileRow: St,
  fileIcon: It,
  fileText: Ct,
  reading: Tt,
  previewWrap: Rt,
  tableScroll: Mt,
  table: At,
  empty: Et,
  more: $t,
  mapList: zt,
  mapRow: Lt,
  source: Bt,
  sourceName: Ot,
  mapArrow: Dt,
  targetCell: Vt,
  selectWrap: Ft,
  confidence: Wt,
  score: Pt,
  skipLabel: Ut,
  warn: Xt,
  manual: Gt,
  matching: Ht,
  percent: qt,
  meter: Yt,
  reviewBar: Kt,
  okIcon: Zt,
  clean: Jt,
  reviewTable: Qt,
  rowNum: en,
  cell: tn,
  cellButton: nn,
  cellValue: rn,
  cellIcon: sn,
  cellOk: on,
  cellMessage: an,
  cellInput: cn,
  rowActions: ln,
  progressView: un,
  doneView: dn,
  bigCount: pn,
  of: mn,
  progressText: fn,
  bar: hn,
  batch: _n,
  batchError: gn,
  progressActions: wn,
  doneMark: vn,
  doneTitle: yn,
  summary: kn,
  doneActions: Nn,
  next: bn
}, xn = Array.from({ length: 10 }, (e, n) => n);
function jn({ digit: e, enter: n }) {
  const s = g(null);
  return z(() => {
    const r = s.current;
    if (!n || !r || L()) return;
    const i = r.offsetWidth, c = r.animate([{ width: "0px", opacity: 0 }, { width: `${i}px`, opacity: 1 }], { duration: 440, easing: q });
    return () => c.cancel();
  }, []), /* @__PURE__ */ t("span", { ref: s, className: o.rollDigit, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: o.rollStrip, style: { transform: `translateY(-${e * 10}%)` }, children: xn.map((r) => /* @__PURE__ */ t("span", { children: r }, r)) }) });
}
function $({ value: e, countUp: n = !1 }) {
  const [s, r] = R(n ? 0 : e), i = g(!1), c = g(0);
  H(() => {
    const d = requestAnimationFrame(() => r(e));
    return () => cancelAnimationFrame(d);
  }, [e]);
  const a = String(Math.max(0, Math.round(s))).split("").map(Number), u = i.current ? c.current : a.length;
  return H(() => {
    i.current = !0, c.current = a.length;
  }), /* @__PURE__ */ p("span", { className: o.roll, children: [
    a.map((d, l) => {
      const f = a.length - 1 - l;
      return /* @__PURE__ */ t(jn, { digit: d, enter: f >= u }, f);
    }),
    /* @__PURE__ */ t("span", { className: o.srOnly, children: e })
  ] });
}
const Sn = 250;
function In({ records: e, batchSize: n, noun: s, result: r, onImportBatch: i, onFinished: c, onCancel: a, onDownload: u, onRestart: d }) {
  const l = e.length, f = Math.max(1, Math.floor(n)), y = Math.max(1, Math.ceil(l / f)), [w, x] = R(0), [b, N] = R(1), [T, k] = R(null), [_, v] = R(0), S = g(0), C = g({ created: 0, updated: 0 }), A = g({ onImportBatch: i, onFinished: c });
  A.current = { onImportBatch: i, onFinished: c }, H(() => {
    if (r) return;
    let V = !1;
    const Y = setTimeout(async () => {
      for (let E = S.current; E < y; E++) {
        N(E + 1);
        let U;
        try {
          U = await A.current.onImportBatch(e.slice(E * f, (E + 1) * f));
        } catch (W) {
          V || k(W instanceof Error && W.message ? W.message : "The batch could not be imported.");
          return;
        }
        if (V) return;
        C.current = { created: C.current.created + U.created, updated: C.current.updated + U.updated }, S.current = E + 1, x(Math.min(l, (E + 1) * f));
      }
      await new Promise((E) => setTimeout(E, Sn)), V || A.current.onFinished(C.current);
    });
    return () => {
      V = !0, clearTimeout(Y);
    };
  }, [_]);
  const M = g(null), F = G(!r, M, { to: { opacity: 0 }, pop: !0, duration: 300, easing: B });
  return /* @__PURE__ */ p("div", { className: o.step, children: [
    F && /* @__PURE__ */ p("div", { ref: M, className: o.progressView, children: [
      /* @__PURE__ */ p("p", { className: o.bigCount, "aria-live": "polite", children: [
        /* @__PURE__ */ t($, { value: w }),
        /* @__PURE__ */ p("span", { className: o.of, children: [
          " of ",
          l
        ] })
      ] }),
      /* @__PURE__ */ p("p", { className: o.progressText, children: [
        "Importing ",
        s[1]
      ] }),
      /* @__PURE__ */ t("div", { className: o.bar, role: "progressbar", "aria-valuemin": 0, "aria-valuemax": l, "aria-valuenow": w, "aria-label": "Import progress", "data-failed": T !== null || void 0, children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${l ? w / l : 1})` } }) }),
      T === null ? /* @__PURE__ */ p("p", { className: o.batch, children: [
        "Batch ",
        b,
        " of ",
        y
      ] }) : /* @__PURE__ */ p("p", { className: o.batchError, role: "alert", children: [
        "Batch ",
        b,
        " of ",
        y,
        " failed. ",
        T
      ] }),
      /* @__PURE__ */ p("div", { className: o.progressActions, children: [
        /* @__PURE__ */ t(D, { variant: T === null ? "ghost" : "secondary", size: "sm", onClick: a, children: T === null ? "Cancel" : "Back to review" }),
        T !== null && /* @__PURE__ */ p(
          D,
          {
            variant: "primary",
            size: "sm",
            onClick: () => {
              k(null), v((V) => V + 1);
            },
            children: [
              /* @__PURE__ */ t(Ne, {}),
              " Retry batch"
            ]
          }
        )
      ] })
    ] }),
    r && /* @__PURE__ */ t(Cn, { result: r, noun: s, onDownload: u, onRestart: d })
  ] });
}
function Cn({ result: e, noun: n, onDownload: s, onRestart: r }) {
  const i = g(null), c = g(null), [a, u] = R(!1);
  z(() => {
    O(i.current, { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" }, { duration: 450, easing: B }), O(c.current, { strokeDashoffset: 1 }, { duration: 500, delay: 120, easing: B });
  }, []);
  const d = e.created + e.updated;
  return /* @__PURE__ */ p("div", { ref: i, className: o.doneView, children: [
    /* @__PURE__ */ t("span", { className: o.doneMark, "aria-hidden": "true", children: /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", width: "24", height: "24", children: /* @__PURE__ */ t("path", { ref: c, d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" }) }) }),
    /* @__PURE__ */ p("h2", { className: o.doneTitle, children: [
      /* @__PURE__ */ t($, { value: d, countUp: !0 }),
      " ",
      d === 1 ? n[0] : n[1],
      " imported"
    ] }),
    /* @__PURE__ */ t("dl", { className: o.summary, children: [
      ["Created", e.created],
      ["Updated", e.updated],
      ["Skipped", e.skipped]
    ].map(([l, f]) => /* @__PURE__ */ p("div", { children: [
      /* @__PURE__ */ t("dt", { children: l }),
      /* @__PURE__ */ t("dd", { children: /* @__PURE__ */ t($, { value: f, countUp: !0 }) })
    ] }, l)) }),
    /* @__PURE__ */ p("div", { className: o.doneActions, children: [
      e.skipped > 0 && /* @__PURE__ */ p(
        D,
        {
          variant: "secondary",
          size: "sm",
          onClick: () => {
            s(), u(!0);
          },
          children: [
            a ? /* @__PURE__ */ t(J, { size: 15 }) : /* @__PURE__ */ t(Ye, {}),
            " ",
            a ? "Saved skipped rows" : "Skipped rows CSV"
          ]
        }
      ),
      /* @__PURE__ */ p(D, { variant: "primary", size: "sm", onClick: r, children: [
        /* @__PURE__ */ t(Ne, {}),
        " Import another file"
      ] })
    ] })
  ] });
}
const Tn = 5e3, Rn = "That file has no header row or no data. Export it as CSV with column names in the first row.", Mn = "That file has more than 5,000 rows. Split it into smaller files and import them one at a time.";
function An(e) {
  const n = [];
  let s = [], r = "", i = !1;
  const c = e.replace(/^﻿/, "");
  for (let a = 0; a < c.length; a++) {
    const u = c[a];
    i ? u === '"' && c[a + 1] === '"' ? (r += '"', a++) : u === '"' ? i = !1 : r += u : u === '"' ? i = !0 : u === "," ? (s.push(r), r = "") : u === `
` || u === "\r" ? (u === "\r" && c[a + 1] === `
` && a++, s.push(r), n.push(s), s = [], r = "") : r += u;
  }
  return (r || s.length) && (s.push(r), n.push(s)), n.filter((a) => a.some((u) => u.trim() !== ""));
}
function En(e, n, s) {
  const [r, ...i] = An(s);
  if (!r || r.length < 2 || !i.length) return Rn;
  if (i.length > Tn) return Mn;
  const c = r.map((u) => u.trim()), a = i.map((u) => c.map((d, l) => u[l] ?? ""));
  return { name: e, size: n, headers: c, rows: a };
}
const $n = (e) => `${(e / 1024).toFixed(1)} KB`, re = (e) => e.toLowerCase().replace(/[-_.]/g, "").replace(/\s+/g, " ").trim(), zn = (e) => e >= 0.9 ? "Exact" : e >= 0.75 ? "Likely" : "Check";
function Ln(e, n, s) {
  const r = re(e);
  if (!r) return 0;
  const i = s.exact.map(re), c = (s.synonyms ?? []).map(re);
  if (i.includes(r)) return 0.99;
  if (c.includes(r)) {
    const a = n.filter((d) => d.trim()), u = s.sniff ? a.filter((d) => s.sniff(d)).length : 0;
    return a.length && u / a.length >= 0.6 ? 0.95 : 0.88;
  }
  return r.length >= 3 && [...i, ...c].some((a) => a.includes(r) || r.includes(a)) ? 0.64 : 0;
}
function Bn(e, n) {
  const s = [];
  e.headers.forEach((c, a) => {
    const u = e.rows.map((d) => d[a]);
    n.forEach((d, l) => {
      const f = Ln(c, u, d);
      f > 0 && s.push({ col: a, t: l, score: f });
    });
  }), s.sort((c, a) => a.score - c.score || c.col - a.col || c.t - a.t);
  const r = e.headers.map(() => ({ target: null, match: { kind: "none" } })), i = /* @__PURE__ */ new Set();
  for (const { col: c, t: a, score: u } of s)
    r[c].target !== null || i.has(a) || (i.add(a), r[c] = { target: n[a].key, match: { kind: "auto", score: u, level: zn(u) } });
  return r;
}
const On = (e, n) => e.rows.map((s) => s[n]).filter((s) => s.trim()).slice(0, 2).join(", ");
function oe(e, n) {
  const s = e?.validate?.(n) ?? null;
  if (!s) return null;
  const r = e?.fix?.(n) ?? null;
  return { message: s, fix: r !== null && r !== n && !e?.validate?.(r) ? r : null };
}
const Dn = (e) => /[",\n\r]/.test(e) || e !== e.trim() ? `"${e.replace(/"/g, '""')}"` : e, Vn = (e, n) => [e, ...n].map((s) => s.map(Dn).join(",")).join(`
`) + `
`, Fn = 240, Wn = 117;
function Pn(e, n, s) {
  const r = n[e];
  if (r === null) return { kind: "skipped" };
  if (n.filter((c) => c === r).length > 1) return { kind: "twice" };
  const i = s[e];
  return i.target !== r || i.match.kind !== "auto" ? { kind: "manual" } : { kind: "auto", score: i.match.score, level: i.match.level };
}
function Un({ file: e, targets: n, auto: s, mapping: r, matched: i, onMatched: c, onMap: a, onBack: u, onNext: d }) {
  const l = e.headers.length, [f, y] = R(i || L() ? l : 0);
  H(() => {
    if (f >= l) {
      i || c();
      return;
    }
    const k = setTimeout(() => y((_) => _ + 1), f === 0 ? Fn : Wn);
    return () => clearTimeout(k);
  }, [f, l, i, c]);
  const w = [{ value: "", label: "Do not import" }, ...n.map((k) => ({ value: k.key, label: k.required ? `${k.label} (required)` : k.label }))], x = r.filter((k, _) => k !== null && _ < f).length, b = new Set(r.filter(Boolean)), N = r.some((k, _) => k !== null && r.indexOf(k) !== _), T = f >= l && !N && n.every((k) => !k.required || b.has(k.key));
  return /* @__PURE__ */ p("div", { className: o.step, children: [
    /* @__PURE__ */ p("div", { className: o.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Map columns" }),
      /* @__PURE__ */ p("p", { children: [
        /* @__PURE__ */ t($, { value: x }),
        " of ",
        l,
        " columns matched"
      ] })
    ] }),
    /* @__PURE__ */ t("ul", { className: o.mapList, children: e.headers.map((k, _) => /* @__PURE__ */ p("li", { className: o.mapRow, "data-skip": r[_] === null || void 0, children: [
      /* @__PURE__ */ p("div", { className: o.source, children: [
        /* @__PURE__ */ t("span", { className: o.sourceName, children: k }),
        /* @__PURE__ */ t("small", { children: On(e, _) })
      ] }),
      /* @__PURE__ */ t(se, { className: o.mapArrow }),
      /* @__PURE__ */ p("div", { className: o.targetCell, children: [
        /* @__PURE__ */ t("div", { className: o.selectWrap, children: /* @__PURE__ */ t(
          Pe,
          {
            label: `Field for ${k}`,
            hideLabel: !0,
            size: "sm",
            value: r[_] ?? "",
            options: w,
            onValueChange: (v) => a(_, v || null)
          }
        ) }),
        /* @__PURE__ */ t(Xn, { badge: _ < f ? Pn(_, r, s) : { kind: "matching" } })
      ] })
    ] }, _)) }),
    /* @__PURE__ */ p("div", { className: o.foot, children: [
      /* @__PURE__ */ p(D, { variant: "secondary", size: "sm", onClick: u, children: [
        /* @__PURE__ */ t(ye, {}),
        " Back"
      ] }),
      /* @__PURE__ */ p(D, { variant: "primary", size: "sm", className: o.next, disabled: !T, onClick: d, children: [
        "Review rows ",
        /* @__PURE__ */ t(se, {})
      ] })
    ] })
  ] });
}
function Xn({ badge: e }) {
  const n = g(null), s = G(e.kind === "matching", n, { to: { opacity: 0 }, duration: 260, easing: B });
  return /* @__PURE__ */ p("div", { className: o.confidence, children: [
    s && /* @__PURE__ */ t("span", { ref: n, className: o.matching, children: "Matching" }),
    e.kind === "auto" && /* @__PURE__ */ t(Gn, { score: e.score, level: e.level }),
    e.kind === "skipped" && /* @__PURE__ */ t("span", { className: o.skipLabel, children: "Skipped" }),
    e.kind === "twice" && /* @__PURE__ */ t("span", { className: o.warn, children: "Used twice" }),
    e.kind === "manual" && /* @__PURE__ */ t("span", { className: o.manual, children: "Manual" })
  ] });
}
function Gn({ score: e, level: n }) {
  const s = g(null), r = g(null);
  return z(() => {
    O(s.current, { opacity: 0, filter: "blur(3px)" }, { duration: 260, easing: B }), O(r.current, { transform: "scaleX(0)" }, { delay: 30 });
  }, []), /* @__PURE__ */ p("span", { ref: s, className: o.score, "data-level": n, children: [
    /* @__PURE__ */ t("span", { className: o.meter, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: r, style: { transform: `scaleX(${e})` } }) }),
    /* @__PURE__ */ p("span", { className: o.percent, children: [
      /* @__PURE__ */ t($, { value: Math.round(e * 100) }),
      "%"
    ] })
  ] });
}
const Hn = 90, qn = 1e3, Yn = 550, Kn = 75, ae = 260, Z = (e, n) => `${e}:${n}`;
function Zn({ values: e, mapping: n, targets: s, skipped: r, noun: i, onEdit: c, onSkip: a, onBack: u, onImport: d }) {
  const l = me(
    () => n.flatMap((m, h) => {
      const j = s.find((I) => I.key === m);
      return j ? [{ col: h, target: j }] : [];
    }),
    [n, s]
  ), f = me(
    () => e.map((m) => new Map(l.flatMap(({ col: h, target: j }) => {
      const I = oe(j, m[h]);
      return I ? [[h, I]] : [];
    }))),
    [e, l]
  ), y = e.map((m, h) => h).filter((m) => !r.has(m)), w = y.filter((m) => f[m].size > 0), x = y.length - w.length, b = w.flatMap((m) => [...f[m]].filter(([, h]) => h.fix !== null).map(([h, j]) => ({ row: m, col: h, fix: j.fix }))), [N, T] = R("issues"), k = g(N);
  k.current = N;
  const [_, v] = R(!1), [S, C] = R(null), [A, M] = R(/* @__PURE__ */ new Set()), [F, V] = R(/* @__PURE__ */ new Set()), [Y, E] = R(/* @__PURE__ */ new Set()), U = g([]), W = g(0);
  H(() => () => {
    U.current.forEach(clearTimeout), clearTimeout(W.current);
  }, []);
  const X = (m, h) => U.current.push(window.setTimeout(h, m)), ce = (m) => {
    M((h) => new Set(h).add(m)), X(qn, () => M((h) => {
      const j = new Set(h);
      return j.delete(m), j;
    }));
  }, [le, je] = R(w);
  if (le.join() !== w.join()) {
    const m = le.filter((h) => !w.includes(h) && !r.has(h));
    m.length && V((h) => /* @__PURE__ */ new Set([...h, ...m])), je(w);
  }
  H(() => {
    clearTimeout(W.current), F.size && (W.current = window.setTimeout(() => {
      const m = [...F].sort((j, I) => j - I);
      if (k.current === "all") {
        V(/* @__PURE__ */ new Set());
        return;
      }
      const h = L() ? 0 : Kn;
      m.forEach((j, I) => X(I * h, () => E((P) => new Set(P).add(j)))), X((m.length - 1) * h + (L() ? 0 : ae), () => {
        V((j) => new Set([...j].filter((I) => !m.includes(I)))), E((j) => new Set([...j].filter((I) => !m.includes(I))));
      });
    }, Yn));
  }, [F, e]);
  const Se = (m) => {
    a(m), E((h) => new Set(h).add(m)), X(L() ? 0 : ae, () => {
      E((h) => {
        const j = new Set(h);
        return j.delete(m), j;
      });
    });
  }, Ie = () => {
    if (_) return;
    const m = L() ? 0 : Hn;
    v(!0), X(b.length * m, () => v(!1)), b.forEach(
      ({ row: h, col: j, fix: I }, P) => X(P * m, () => {
        c(h, j, I), ce(Z(h, j));
      })
    );
  }, Ce = (m, h, j) => {
    if (C(null), j === e[m][h]) return;
    const I = f[m].get(h);
    c(m, h, j);
    const P = l.find((ne) => ne.col === h)?.target;
    I && !oe(P, j) && ce(Z(m, h));
  }, ie = (N === "issues" ? [.../* @__PURE__ */ new Set([...w, ...F, ...Y])] : [.../* @__PURE__ */ new Set([...y, ...Y])]).sort((m, h) => m - h), ue = g(null);
  Qn(ue, Y);
  const de = g(null), te = g(b.length);
  b.length && (te.current = b.length);
  const Te = G(b.length > 0, de, { from: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, to: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, duration: 340, easing: B }), K = w.length;
  return /* @__PURE__ */ p("div", { className: o.step, children: [
    /* @__PURE__ */ p("div", { className: o.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Review" }),
      /* @__PURE__ */ t("p", { "aria-live": "polite", children: K === 0 ? /* @__PURE__ */ p(pe, { children: [
        /* @__PURE__ */ t(J, { size: 14, className: o.okIcon }),
        " All ",
        /* @__PURE__ */ t($, { value: x }),
        " rows are ready"
      ] }) : /* @__PURE__ */ p(pe, { children: [
        /* @__PURE__ */ t($, { value: K }),
        " ",
        K === 1 ? "row needs" : "rows need",
        " attention · ",
        /* @__PURE__ */ t($, { value: x }),
        " ready"
      ] }) })
    ] }),
    /* @__PURE__ */ p("div", { className: o.reviewBar, children: [
      /* @__PURE__ */ t(
        Xe,
        {
          label: "Rows",
          size: "sm",
          value: N,
          onValueChange: (m) => T(m === "all" ? "all" : "issues"),
          options: [
            { value: "issues", label: "Issues", accessory: /* @__PURE__ */ t($, { value: w.reduce((m, h) => m + f[h].size, 0) }) },
            { value: "all", label: "All rows", accessory: /* @__PURE__ */ t($, { value: y.length }) }
          ]
        }
      ),
      Te && /* @__PURE__ */ p(D, { ref: de, variant: "secondary", size: "sm", onClick: Ie, disabled: _ || b.length === 0, children: [
        /* @__PURE__ */ t(qe, {}),
        /* @__PURE__ */ p("span", { className: o.buttonText, children: [
          "Fix ",
          /* @__PURE__ */ t($, { value: te.current }),
          " formatting ",
          te.current === 1 ? "issue" : "issues"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ p("div", { className: o.tableScroll, role: "region", "aria-label": "Rows to review", tabIndex: 0, children: [
      /* @__PURE__ */ p("table", { className: `${o.table} ${o.reviewTable}`, children: [
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ p("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "col", className: o.rowNum, children: "Row" }),
          l.map(({ col: m, target: h }) => /* @__PURE__ */ t("th", { scope: "col", children: h.label }, m)),
          /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t("span", { className: o.srOnly, children: "Actions" }) })
        ] }) }),
        /* @__PURE__ */ t("tbody", { ref: ue, children: ie.map((m) => {
          const h = m + 2, j = f[m].size === 0 && !r.has(m);
          return /* @__PURE__ */ p("tr", { "data-row": m, "data-clean": N === "issues" && j || void 0, children: [
            /* @__PURE__ */ t("td", { className: o.rowNum, children: h }),
            l.map(({ col: I, target: P }) => /* @__PURE__ */ t(
              Jn,
              {
                label: P.label,
                line: h,
                value: e[m][I],
                issue: f[m].get(I) ?? null,
                glowing: A.has(Z(m, I)),
                editing: S === Z(m, I),
                onStart: () => C(Z(m, I)),
                onCommit: (ne) => Ce(m, I, ne),
                onCancel: () => C(null)
              },
              I
            )),
            /* @__PURE__ */ t("td", { className: o.rowActions, children: /* @__PURE__ */ t(ve, { variant: "ghost", size: "xs", "aria-label": `Skip row ${h}`, title: "Skip row", onClick: () => Se(m), children: /* @__PURE__ */ t(ke, { size: 14 }) }) })
          ] }, m);
        }) })
      ] }),
      N === "issues" && ie.length === 0 && /* @__PURE__ */ p("p", { className: o.clean, children: [
        /* @__PURE__ */ t(J, { size: 15 }),
        " Nothing left to fix"
      ] })
    ] }),
    /* @__PURE__ */ p("div", { className: o.foot, children: [
      /* @__PURE__ */ p(D, { variant: "secondary", size: "sm", onClick: u, children: [
        /* @__PURE__ */ t(ye, {}),
        " Back"
      ] }),
      /* @__PURE__ */ t(D, { variant: "primary", size: "sm", className: o.next, disabled: x === 0, onClick: d, children: /* @__PURE__ */ p("span", { className: o.buttonText, children: [
        "Import ",
        /* @__PURE__ */ t($, { value: x }),
        " ",
        x === 1 ? i[0] : i[1],
        K > 0 && /* @__PURE__ */ p("span", { className: o.skipNote, children: [
          " ",
          "· skip ",
          /* @__PURE__ */ t($, { value: K })
        ] })
      ] }) })
    ] })
  ] });
}
function Jn({ label: e, line: n, value: s, issue: r, glowing: i, editing: c, onStart: a, onCommit: u, onCancel: d }) {
  const l = g(null), f = g(null), y = g(!1), w = g(!1);
  z(() => {
    if (c) {
      y.current = !1;
      const N = l.current;
      N?.focus(), N?.setSelectionRange(N.value.length, N.value.length);
    } else w.current && (w.current = !1, f.current?.focus({ preventScroll: !0 }));
  }, [c]);
  const x = (N) => {
    y.current || (y.current = !0, w.current = document.activeElement === l.current, N ? u(l.current?.value ?? s) : d());
  }, b = (N) => {
    Ue(N) || (N.key === "Enter" ? (N.preventDefault(), x(!0)) : N.key === "Escape" && (N.preventDefault(), x(!1)));
  };
  return /* @__PURE__ */ p("td", { className: o.cell, "data-issue": r ? "" : void 0, "data-fixed": i && !r || void 0, "data-editing": c || void 0, children: [
    /* @__PURE__ */ p("button", { ref: f, type: "button", className: o.cellButton, "aria-label": `Edit ${e}, row ${n}${r ? `, ${r.message}` : ""}`, onClick: a, children: [
      r ? /* @__PURE__ */ t(He, { className: o.cellIcon }) : i ? /* @__PURE__ */ t(J, { className: o.cellOk }) : null,
      /* @__PURE__ */ t("span", { className: o.cellValue, children: s.trim() ? s : /* @__PURE__ */ t("span", { className: o.empty, children: "Empty" }) }),
      r && /* @__PURE__ */ t("span", { className: o.cellMessage, children: r.message })
    ] }),
    c && /* @__PURE__ */ t("input", { ref: l, className: o.cellInput, "aria-label": `${e}, row ${n}`, defaultValue: s, onKeyDown: b, onBlur: () => x(!0) })
  ] });
}
function Qn(e, n) {
  const s = g(/* @__PURE__ */ new Map()), r = g(/* @__PURE__ */ new Set());
  z(() => {
    const i = e.current;
    if (!i) return;
    const c = /* @__PURE__ */ new Map(), a = s.current.size === 0;
    for (const u of i.querySelectorAll("tr[data-row]")) {
      const d = u.dataset.row, l = u.offsetTop;
      if (c.set(d, l), n.has(Number(d))) {
        !r.current.has(d) && !L() && (r.current.add(d), u.animate([{ transform: "translateX(24px)", opacity: 0 }], { duration: ae, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "forwards" }));
        continue;
      }
      r.current.delete(d);
      const f = s.current.get(d);
      if (f === void 0) {
        a || O(u, { opacity: 0 }, { duration: 260, easing: B });
        continue;
      }
      const y = new DOMMatrixReadOnly(getComputedStyle(u).transform).m42, w = f - l + y;
      if (!(Math.abs(w) < 0.5)) {
        for (const x of u.getAnimations()) x.cancel();
        L() || u.animate([{ transform: `translate3d(0, ${w}px, 0)` }, { transform: "none" }], { duration: 440, easing: q });
      }
    }
    for (const u of r.current) c.has(u) || r.current.delete(u);
    s.current = c;
  });
}
const er = ["Upload", "Map columns", "Review", "Import"], tr = { duration: 450, easing: B };
function nr({ current: e, locked: n, onGo: s }) {
  const r = g(null), i = g(null);
  return z(() => {
    const c = r.current;
    if (!c) {
      i.current = null;
      return;
    }
    const a = c.getBoundingClientRect().left;
    i.current !== null && Math.abs(i.current - a) > 0.5 && O(c, { transform: `translateX(${i.current - a}px)` }, tr), i.current = a;
  }, [e]), /* @__PURE__ */ p("div", { className: o.progress, children: [
    /* @__PURE__ */ p("p", { className: o.stepCount, "aria-hidden": "true", children: [
      "Step ",
      /* @__PURE__ */ t($, { value: Math.min(e, 3) + 1 }),
      " of 4"
    ] }),
    /* @__PURE__ */ t("ol", { className: o.stepper, "aria-label": "Import steps", children: er.map((c, a) => {
      const u = a < e ? "done" : a === e ? "current" : "todo";
      return /* @__PURE__ */ p("li", { className: o.stepItem, "data-state": u, children: [
        a > 0 && /* @__PURE__ */ t("span", { className: o.connector, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${a <= e ? 1 : 0})` } }) }),
        /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            className: o.stepButton,
            disabled: u !== "done" || n,
            "aria-current": u === "current" ? "step" : void 0,
            "aria-label": `${c}, step ${a + 1} of 4${u === "done" ? ", done" : ""}`,
            onClick: () => s(a),
            children: [
              /* @__PURE__ */ p("span", { className: o.stepMark, "aria-hidden": "true", children: [
                u === "current" && /* @__PURE__ */ t("span", { ref: r, className: o.stepFill }),
                /* @__PURE__ */ t(rr, { done: u === "done", n: a + 1 })
              ] }),
              /* @__PURE__ */ t("span", { className: o.stepLabel, "aria-hidden": "true", children: c })
            ]
          }
        )
      ] }, c);
    }) })
  ] });
}
function rr({ done: e, n }) {
  const s = g(null), r = g(e);
  return z(() => {
    e && !r.current && O(s.current, { opacity: 0, transform: "scale(0.5)" }), r.current = e;
  }, [e]), /* @__PURE__ */ t("span", { ref: s, className: o.stepGlyph, children: e ? /* @__PURE__ */ t(J, { size: 13, stroke: 2.4 }) : n }, e ? "check" : "n");
}
const be = 380, sr = 5;
function or({ upload: e, onFile: n, onSample: s, onRemove: r, onNext: i }) {
  const c = `${Re()}-file`, a = g(null), u = g(null), d = g(null), [l, f] = R(!1), y = e.kind === "empty", w = G(y, a, { from: { opacity: 0, transform: "scale(0.98)" }, to: { opacity: 0, transform: "scale(0.98)" }, pop: !0 }), x = G(!y, u, { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 0, transform: "translateY(-8px)" }, pop: !0 }), b = y ? e.error : null, N = G(b !== null, d, { from: { opacity: 0 }, to: { opacity: 0 }, duration: 200, easing: B }), T = g(b);
  b && (T.current = b);
  const k = g({ name: "", detail: "", file: null });
  if (e.kind === "reading" && (k.current = { name: e.name, detail: "Reading", file: null }), e.kind === "ready") {
    const v = e.file;
    k.current = { name: v.name, detail: `${v.rows.length} rows · ${v.headers.length} columns · ${$n(v.size)}`, file: v };
  }
  z(() => {
    he(a.current?.querySelector(`.${o.dropIcon}`), [{ transform: l ? "translateY(-4px)" : "none" }]), he(a.current, [{ transform: l ? "scale(1.01)" : "none" }]);
  }, [l]);
  const _ = (v, S) => {
    v.preventDefault(), f(S);
  };
  return /* @__PURE__ */ p("div", { className: o.step, children: [
    /* @__PURE__ */ p("div", { className: o.stepHead, children: [
      /* @__PURE__ */ t("h2", { children: "Upload a file" }),
      /* @__PURE__ */ t("p", { children: "A CSV with a header row. Up to 5,000 rows." })
    ] }),
    x && /* @__PURE__ */ p("div", { ref: u, className: o.fileCard, children: [
      /* @__PURE__ */ p("div", { className: o.fileRow, children: [
        /* @__PURE__ */ t(fe, { size: 20, className: o.fileIcon }),
        /* @__PURE__ */ p("div", { className: o.fileText, children: [
          /* @__PURE__ */ t("span", { children: k.current.name }),
          /* @__PURE__ */ t("small", { children: k.current.detail })
        ] }),
        /* @__PURE__ */ t(ve, { variant: "ghost", size: "sm", "aria-label": "Remove file", onClick: r, children: /* @__PURE__ */ t(ke, {}) })
      ] }),
      e.kind === "reading" && /* @__PURE__ */ t(ar, {}),
      k.current.file && /* @__PURE__ */ t(cr, { file: k.current.file })
    ] }),
    w && /* @__PURE__ */ p(
      "label",
      {
        ref: a,
        htmlFor: c,
        className: o.drop,
        "data-dragging": l || void 0,
        onDragEnter: (v) => _(v, !0),
        onDragOver: (v) => _(v, !0),
        onDragLeave: (v) => _(v, !1),
        onDrop: (v) => {
          _(v, !1);
          const S = v.dataTransfer.files[0];
          S && n(S);
        },
        children: [
          /* @__PURE__ */ t("span", { className: o.dropIcon, children: /* @__PURE__ */ t(Ge, {}) }),
          /* @__PURE__ */ t("span", { className: o.dropTitle, children: l ? "Drop to upload" : "Drop a CSV file here" }),
          /* @__PURE__ */ p("span", { className: o.dropText, children: [
            "or ",
            /* @__PURE__ */ t("span", { className: o.link, children: "choose a file" })
          ] }),
          /* @__PURE__ */ t(
            "input",
            {
              id: c,
              type: "file",
              accept: ".csv,text/csv",
              className: o.srOnly,
              onChange: (v) => {
                const S = v.target.files?.[0];
                v.target.value = "", S && n(S);
              }
            }
          )
        ]
      }
    ),
    N && /* @__PURE__ */ t("p", { ref: d, className: o.error, role: "alert", children: T.current }),
    /* @__PURE__ */ p("div", { className: o.foot, children: [
      y && s ? /* @__PURE__ */ p(D, { variant: "secondary", size: "sm", onClick: s, children: [
        /* @__PURE__ */ t(fe, {}),
        " Use sample file"
      ] }) : /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ p(D, { variant: "primary", size: "sm", className: o.next, disabled: e.kind !== "ready", onClick: i, children: [
        "Map columns ",
        /* @__PURE__ */ t(se, {})
      ] })
    ] })
  ] });
}
function ar() {
  const e = g(null);
  return z(() => {
    O(e.current, { transform: "scaleX(0)" }, { duration: be, easing: B });
  }, []), /* @__PURE__ */ t("div", { className: o.reading, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: e }) });
}
function cr({ file: e }) {
  const n = g(null);
  z(() => {
    O(n.current, { opacity: 0 }, { duration: 160, easing: B }), n.current?.querySelectorAll("tbody tr").forEach((r, i) => O(r, { opacity: 0, transform: "translateY(6px)" }, { delay: 30 + i * 35 }));
  }, []);
  const s = e.rows.slice(0, sr);
  return /* @__PURE__ */ p("div", { ref: n, className: o.previewWrap, children: [
    /* @__PURE__ */ t("div", { className: o.tableScroll, tabIndex: 0, role: "region", "aria-label": "File preview", children: /* @__PURE__ */ p("table", { className: o.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: e.headers.map((r, i) => /* @__PURE__ */ t("th", { scope: "col", children: r }, i)) }) }),
      /* @__PURE__ */ t("tbody", { children: s.map((r, i) => /* @__PURE__ */ t("tr", { children: r.map((c, a) => /* @__PURE__ */ t("td", { children: c.trim() ? c : /* @__PURE__ */ t("span", { className: o.empty, children: "Empty" }) }, a)) }, i)) })
    ] }) }),
    /* @__PURE__ */ p("p", { className: o.more, children: [
      "Showing ",
      s.length,
      " of ",
      e.rows.length,
      " rows"
    ] })
  ] });
}
const _e = { duration: 450, easing: B }, ge = 28;
function lr({ stepKey: e, dir: n, children: s }) {
  const [r, i] = R(e), [c, a] = R([]), u = g(s);
  r !== e ? (a((w) => [...w.filter((x) => x.key !== e), { key: r, node: u.current, dir: n }]), i(e)) : u.current = s;
  const d = g(null), l = g(null), f = g(null), y = g(!1);
  return z(() => {
    const w = d.current, x = l.current;
    if (!w || !x) return;
    const b = () => {
      const T = Math.round(x.getBoundingClientRect().height), k = w.getBoundingClientRect().height;
      if (f.current?.cancel(), w.style.height = `${T}px`, !y.current || L() || Math.abs(k - T) < 1) {
        y.current = !0;
        return;
      }
      f.current = w.animate([{ height: `${k}px` }, { height: `${T}px` }], { duration: ee, easing: q });
    };
    b();
    const N = new ResizeObserver(b);
    return N.observe(x), () => N.disconnect();
  }, [r]), /* @__PURE__ */ t("div", { ref: d, className: o.viewport, children: /* @__PURE__ */ p("div", { className: o.body, children: [
    c.map((w) => /* @__PURE__ */ t(we, { dir: w.dir, leaving: !0, onGone: () => a((x) => x.filter((b) => b.key !== w.key)), children: w.node }, w.key)),
    /* @__PURE__ */ t(we, { dir: n, paneRef: l, animateIn: c.length > 0, children: s }, r)
  ] }) });
}
function we({
  dir: e,
  leaving: n = !1,
  animateIn: s = !1,
  paneRef: r,
  onGone: i,
  children: c
}) {
  const a = g(null), u = r ?? a, [d] = R(s);
  return z(() => {
    d && O(u.current, { opacity: 0, filter: "blur(4px)", transform: `translateX(${ge * e}px)` }, _e);
  }, []), z(() => {
    const l = u.current;
    if (!n || !l) return;
    if (L()) {
      i?.();
      return;
    }
    const f = l.animate([{ opacity: 0, filter: "blur(4px)", transform: `translateX(${-ge * e}px)` }], { ..._e, fill: "forwards" });
    return f.finished.then(() => i?.(), () => {
    }), () => f.cancel();
  }, [n]), /* @__PURE__ */ t("div", { ref: u, className: n ? o.leaving : void 0, inert: n || void 0, children: c });
}
const Q = ["upload", "map", "review", "import"], xe = {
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
function ir(e, n) {
  switch (n.type) {
    case "read":
      return { ...e, upload: { kind: "reading", name: n.name, size: n.size } };
    case "loaded": {
      const s = Bn(n.file, n.targets);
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
      const s = Q.indexOf(n.step) >= Q.indexOf(e.step) ? 1 : -1;
      return { ...e, step: n.step, dir: s };
    }
    case "matched":
      return { ...e, matched: !0 };
    case "map":
      return { ...e, mapping: e.mapping.map((s, r) => r === n.col ? n.target : s) };
    case "edit":
      return { ...e, values: e.values.map((s, r) => r === n.row ? s.map((i, c) => c === n.col ? n.value : i) : s) };
    case "skip":
      return { ...e, skipped: new Set(e.skipped).add(n.row) };
    case "finished":
      return { ...e, result: n.result };
    case "restart":
      return { ...xe, dir: -1 };
  }
}
function yr({
  targets: e,
  onImportBatch: n,
  onComplete: s,
  sampleFile: r,
  onDownloadSkipped: i = ur,
  batchSize: c = 100,
  noun: a = ["record", "records"],
  className: u
}) {
  const [d, l] = Me(ir, xe), f = g(0), y = d.upload.kind === "ready" ? d.upload.file : null, w = (_, v, S) => {
    const C = ++f.current;
    l({ type: "read", name: _, size: v });
    const A = performance.now();
    S.then((M) => En(_, v, M)).catch(() => "That file could not be read. Try exporting it again as CSV.").then(async (M) => {
      await new Promise((F) => setTimeout(F, Math.max(0, be - (performance.now() - A)))), C === f.current && l(typeof M == "string" ? { type: "failed", message: M } : { type: "loaded", file: M, targets: e });
    });
  }, x = Ae(() => l({ type: "matched" }), []), b = () => {
    const _ = d.mapping.flatMap((S, C) => {
      const A = e.find((M) => M.key === S);
      return A ? [{ col: C, target: A }] : [];
    }), v = d.values.map((S, C) => !d.skipped.has(C) && _.every(({ col: A, target: M }) => !oe(M, S[A])));
    return {
      records: d.values.filter((S, C) => v[C]).map((S) => Object.fromEntries(_.map(({ col: C, target: A }) => [A.key, S[C].trim()]))),
      skippedRows: d.values.filter((S, C) => !v[C])
    };
  }, N = () => {
    if (!y) return;
    const _ = b().skippedRows;
    i({ fileName: y.name.replace(/\.csv$/i, "") + "-skipped.csv", headers: y.headers, rows: _, csv: Vn(y.headers, _) });
  }, T = d.result ? 4 : Q.indexOf(d.step), k = (() => {
    switch (d.step) {
      case "upload":
        return /* @__PURE__ */ t(
          or,
          {
            upload: d.upload,
            onFile: (_) => w(_.name, _.size, _.text()),
            onSample: r && (() => w(r.name, r.size, r.text())),
            onRemove: () => {
              f.current++, l({ type: "remove" });
            },
            onNext: () => l({ type: "go", step: "map" })
          }
        );
      case "map":
        return y && /* @__PURE__ */ t(
          Un,
          {
            file: y,
            targets: e,
            auto: d.auto,
            mapping: d.mapping,
            matched: d.matched,
            onMatched: x,
            onMap: (_, v) => l({ type: "map", col: _, target: v }),
            onBack: () => l({ type: "go", step: "upload" }),
            onNext: () => l({ type: "go", step: "review" })
          }
        );
      case "review":
        return y && /* @__PURE__ */ t(
          Zn,
          {
            file: y,
            values: d.values,
            mapping: d.mapping,
            targets: e,
            skipped: d.skipped,
            noun: a,
            onEdit: (_, v, S) => l({ type: "edit", row: _, col: v, value: S }),
            onSkip: (_) => l({ type: "skip", row: _ }),
            onBack: () => l({ type: "go", step: "map" }),
            onImport: () => l({ type: "go", step: "import" })
          }
        );
      case "import":
        return /* @__PURE__ */ t(
          In,
          {
            records: b().records,
            batchSize: c,
            noun: a,
            result: d.result,
            onImportBatch: n,
            onFinished: (_) => {
              const v = { ..._, skipped: d.values.length - b().records.length };
              l({ type: "finished", result: v }), s?.(v);
            },
            onCancel: () => l({ type: "go", step: "review" }),
            onDownload: N,
            onRestart: () => l({ type: "restart" })
          }
        );
    }
  })();
  return /* @__PURE__ */ p("div", { className: `${o.frame} ${u ?? ""}`, "data-iw-root": "", children: [
    /* @__PURE__ */ t(nr, { current: T, locked: d.step === "import", onGo: (_) => l({ type: "go", step: Q[_] }) }),
    /* @__PURE__ */ t(lr, { stepKey: d.step, dir: d.dir, children: k })
  ] });
}
function ur({ fileName: e, csv: n }) {
  const s = document.createElement("a");
  s.href = URL.createObjectURL(new Blob([n], { type: "text/csv" })), s.download = e, s.click(), setTimeout(() => URL.revokeObjectURL(s.href), 1e3);
}
export {
  yr as ImportWizard
};
