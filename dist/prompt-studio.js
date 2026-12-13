import "./prompt-studio.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as l, Fragment as se } from "react/jsx-runtime";
import { g as Ft, c as Ot } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as Se } from "@ui-sdk/core";
/* empty css                               */
import { useRef as P, useEffect as oe, useLayoutEffect as ie, useState as K, useId as it, Fragment as zt } from "react";
import { Button as Z, IconButton as Vt } from "./button.js";
import { Input as Ge } from "./input.js";
import { u as Kt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Ht } from "./segmented-control.js";
import { Switch as Ut } from "./switch.js";
import { Tabs as jt, TabsList as Wt, TabsTrigger as qt, TabsContent as Zt } from "./tabs.js";
import { S as Gt, T as ct } from "./chunks/spring-D7E6BJgv.js";
import { u as Xt } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { usePuiPortalProps as lt } from "./theme.js";
import { createPortal as ut } from "react-dom";
import { S as Yt } from "./chunks/swap-HkFMuNJ0.js";
import { c as Jt } from "./chunks/edit-history-eSAt38Ga.js";
const Q = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": !0
}, Qt = (e) => /* @__PURE__ */ t("svg", { ...Q, ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), en = (e) => /* @__PURE__ */ t("svg", { ...Q, ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), dt = (e) => /* @__PURE__ */ t("svg", { ...Q, ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), pt = (e) => /* @__PURE__ */ t("svg", { ...Q, ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), tn = (e) => /* @__PURE__ */ l("svg", { ...Q, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), nn = (e) => /* @__PURE__ */ l("svg", { ...Q, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 18H7a2 2 0 0 1-2-2V9" }),
  /* @__PURE__ */ t("path", { d: "m9 15 3 3-3 3" })
] }), sn = (e) => /* @__PURE__ */ l("svg", { ...Q, ...e, children: [
  /* @__PURE__ */ t("path", { d: "m18 9-6-6-6 6" }),
  /* @__PURE__ */ t("path", { d: "M12 3v14" }),
  /* @__PURE__ */ t("path", { d: "M5 21h14" })
] }), rn = (e) => /* @__PURE__ */ l("svg", { ...Q, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), an = (e) => /* @__PURE__ */ l("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...e, children: [
  /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), on = (e) => /* @__PURE__ */ l("svg", { ...Q, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
] }), cn = (e) => /* @__PURE__ */ l("svg", { ...Q, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 6h18" }),
  /* @__PURE__ */ t("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }),
  /* @__PURE__ */ t("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" })
] }), ln = (e) => /* @__PURE__ */ t("svg", { ...Q, ...e, children: /* @__PURE__ */ t("path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }) }), ht = 17.5, un = 25;
function mt(e, o, n) {
  const a = P(null), c = P(n);
  if (c.current = n, !a.current) {
    const h = Array.from({ length: e }, () => new Gt(0, { omega: o, eps: 0.01 })), u = new ct((_) => {
      for (const p of h) p.step(_);
      return c.current(h.map((p) => p.x)), !h.every((p) => p.resting);
    });
    a.current = { springs: h, ticker: u };
  }
  oe(() => () => a.current?.ticker.stop(), []);
  const v = a.current;
  return {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(h, u) {
      h.forEach((_, p) => u ? v.springs[p].target = _ : v.springs[p].snap(_)), u ? v.ticker.kick() : (v.ticker.stop(), c.current(v.springs.map((_) => _.x)));
    },
    get value() {
      return v.springs.map((h) => h.x);
    },
    get target() {
      return v.springs.map((h) => h.target);
    }
  };
}
const ft = "[A-Za-z_][\\w.-]*", De = new RegExp(`\\{\\{\\s*(${ft})\\s*\\}\\}`, "g");
function Xe(e) {
  return e.replace(De, "{{$1}}");
}
function vt(e) {
  const o = [];
  let n = 0;
  for (const a of e.matchAll(De))
    a.index > n && o.push({ kind: "text", text: e.slice(n, a.index) }), o.push({ kind: "var", name: a[1] }), n = a.index + a[0].length;
  return n < e.length && o.push({ kind: "text", text: e.slice(n) }), o;
}
function Ye(...e) {
  const o = /* @__PURE__ */ new Set();
  for (const n of e) for (const a of n.matchAll(De)) o.add(a[1]);
  return [...o];
}
function $e(e, o) {
  return e.replace(De, (n, a) => o[a] || n);
}
function dn(e) {
  return e < 1e-4 ? "<$0.0001" : e < 0.01 ? `$${e.toFixed(4)}` : e < 1 ? `$${e.toFixed(3)}` : `$${e.toFixed(2)}`;
}
function pn(e) {
  return `${(e / 1e3).toFixed(2)} s`;
}
const hn = 864e5;
function mn(e, o) {
  const n = Math.floor((o - Date.parse(e)) / hn);
  return n < 1 ? "today" : n === 1 ? "yesterday" : n < 7 ? `${n} days ago` : n < 14 ? "last week" : n < 30 ? `${Math.floor(n / 7)} weeks ago` : n < 60 ? "last month" : n < 365 ? `${Math.floor(n / 30)} months ago` : n < 730 ? "last year" : `${Math.floor(n / 365)} years ago`;
}
const be = (e) => /^\s/.test(e);
function Je(e) {
  const o = { words: [], gaps: [] };
  let n = "";
  for (const a of e.matchAll(new RegExp(`\\{\\{${ft}\\}\\}|\\s+|[^\\s{]+|\\{`, "g"))) {
    if (be(a[0]) && !/\n[^\S\n]*\n/.test(a[0])) {
      n += a[0];
      continue;
    }
    o.words.push(a[0]), o.gaps.push(n), n = "";
  }
  return o.gaps.push(n), o;
}
function fn(e, o) {
  let n = 0;
  for (; n < e.length && n < o.length && e[n] === o[n]; ) n++;
  let a = 0;
  for (; a < e.length - n && a < o.length - n && e[e.length - 1 - a] === o[o.length - 1 - a]; ) a++;
  const c = e.length - n - a, v = o.length - n - a, h = Array.from({ length: c + 1 }, () => new Uint16Array(v + 1));
  for (let g = c - 1; g >= 0; g--)
    for (let f = v - 1; f >= 0; f--)
      h[g][f] = e[n + g] === o[n + f] ? h[g + 1][f + 1] + 1 : Math.max(h[g + 1][f], h[g][f + 1]);
  const u = [];
  for (let g = 0; g < n; g++) u.push({ kind: "same", i: g, j: g });
  let _ = 0, p = 0;
  for (; _ < c || p < v; )
    _ < c && p < v && e[n + _] === o[n + p] ? u.push({ kind: "same", i: n + _++, j: n + p++ }) : p >= v || _ < c && h[_ + 1][p] >= h[_][p + 1] ? u.push({ kind: "del", i: n + _++, j: n + p }) : u.push({ kind: "add", i: n + _, j: n + p++ });
  for (let g = a; g > 0; g--) u.push({ kind: "same", i: e.length - g, j: o.length - g });
  return u;
}
function Qe(e, o) {
  let n = 0, a = e.length;
  for (; n < a && be(o[e[n]]); ) n++;
  for (; a > n && be(o[e[a - 1]]); ) a--;
  return [e.slice(0, n), e.slice(n, a), e.slice(a)];
}
function vn(e, o) {
  const n = Je(e), a = Je(o), c = fn(n.words, a.words), v = [], h = (p, g) => {
    if (!g) return;
    const f = v[v.length - 1];
    f && f.kind === p ? f.text += g : v.push({ kind: p, text: g });
  };
  let u = 0, _ = 0;
  for (let p = 0; p < c.length; ) {
    const g = c[p];
    if (g.kind === "same") {
      h("same", a.gaps[g.j] + a.words[g.j]), p++;
      continue;
    }
    const f = [], L = [];
    for (; p < c.length && c[p].kind !== "same"; p++)
      c[p].kind === "del" ? f.push(c[p].i) : L.push(c[p].j);
    h("same", L.length ? a.gaps[L[0]] : n.gaps[f[0]]);
    const [B, D, C] = Qe(L, a.words), [, A] = Qe(f, n.words);
    for (const b of B) h("same", a.words[b]);
    A.length && h("del", A.map((b, $) => ($ ? n.gaps[b] : "") + n.words[b]).join("")), D.length && h("add", D.map((b, $) => ($ ? a.gaps[b] : "") + a.words[b]).join(""));
    for (const b of C) h("same", a.gaps[b] + a.words[b]);
    _ += A.filter((b) => !be(n.words[b])).length, u += D.filter((b) => !be(a.words[b])).length;
  }
  return h("same", a.gaps[a.words.length]), { runs: v, added: u, removed: _ };
}
const gn = "_root_uwu2v_2", _n = "_layer_uwu2v_3", wn = "_card_uwu2v_53", yn = "_srOnly_uwu2v_63", bn = "_header_uwu2v_76", Nn = "_titleGroup_uwu2v_86", xn = "_title_uwu2v_86", kn = "_chip_uwu2v_104", Cn = "_chipVersion_uwu2v_119", Sn = "_chipState_uwu2v_124", Dn = "_liveDot_uwu2v_128", Tn = "_draftDot_uwu2v_137", En = "_saveState_uwu2v_145", Ln = "_headerEnd_uwu2v_157", An = "_chevron_uwu2v_166", Mn = "_swap_uwu2v_177", $n = "_swapItem_uwu2v_185", Rn = "_editor_uwu2v_216", In = "_editorBar_uwu2v_222", Pn = "_tabDot_uwu2v_257", Bn = "_corner_uwu2v_265", Fn = "_cornerItem_uwu2v_270", On = "_tokens_uwu2v_285", zn = "_roll_uwu2v_296", Vn = "_rollDigits_uwu2v_301", Kn = "_rollCol_uwu2v_306", Hn = "_rollStrip_uwu2v_311", Un = "_diffStats_uwu2v_318", jn = "_statAdd_uwu2v_325", Wn = "_statRemove_uwu2v_329", qn = "_autoHeight_uwu2v_333", Zn = "_editorStack_uwu2v_337", Gn = "_pane_uwu2v_343", Xn = "_diffPane_uwu2v_344", Yn = "_editable_uwu2v_369", Jn = "_diffText_uwu2v_370", Qn = "_varChip_uwu2v_390", es = "_added_uwu2v_434", ts = "_removed_uwu2v_435", ns = "_diffLead_uwu2v_453", ss = "_diffSign_uwu2v_457", rs = "_hint_uwu2v_472", as = "_hintKey_uwu2v_479", os = "_hintVersions_uwu2v_489", is = "_legendAdd_uwu2v_494", cs = "_legendRemove_uwu2v_495", ls = "_vars_uwu2v_512", us = "_fields_uwu2v_516", ds = "_field_uwu2v_516", ps = "_fieldLabel_uwu2v_534", hs = "_fieldDot_uwu2v_544", ms = "_suggestDot_uwu2v_545", fs = "_input_uwu2v_553", vs = "_runRow_uwu2v_581", gs = "_cases_uwu2v_581", _s = "_run_uwu2v_581", ws = "_runIcon_uwu2v_635", ys = "_runLabel_uwu2v_636", bs = "_runKeys_uwu2v_665", Ns = "_outputFrame_uwu2v_676", xs = "_output_uwu2v_676", ks = "_outputIdle_uwu2v_690", Cs = "_idleCase_uwu2v_698", Ss = "_outputHead_uwu2v_702", Ds = "_outputStatus_uwu2v_711", Ts = "_outputStatusInner_uwu2v_715", Es = "_statusIcon_uwu2v_721", Ls = "_shimmer_uwu2v_744", As = "_outputCase_uwu2v_762", Ms = "_outputCopy_uwu2v_771", $s = "_outputBody_uwu2v_786", Rs = "_reply_uwu2v_796", Is = "_replyParagraph_uwu2v_806", Ps = "_chunk_uwu2v_812", Bs = "_errorBox_uwu2v_816", Fs = "_errorText_uwu2v_825", Os = "_outputFoot_uwu2v_831", zs = "_outputFootText_uwu2v_839", Vs = "_popper_uwu2v_850", Ks = "_menu_uwu2v_858", Hs = "_versionMenu_uwu2v_898", Us = "_publishMenu_uwu2v_902", js = "_publishForm_uwu2v_906", Ws = "_publishTitle_uwu2v_914", qs = "_publishText_uwu2v_919", Zs = "_publishToggle_uwu2v_925", Gs = "_publishActions_uwu2v_933", Xs = "_versionList_uwu2v_939", Ys = "_menuActions_uwu2v_940", Js = "_versionRow_uwu2v_945", Qs = "_avatar_uwu2v_974", er = "_versionText_uwu2v_996", tr = "_versionMessage_uwu2v_1002", nr = "_versionMeta_uwu2v_1008", sr = "_versionMetaText_uwu2v_1018", rr = "_versionLabel_uwu2v_1025", ar = "_versionSlot_uwu2v_1030", or = "_draftMarker_uwu2v_1035", ir = "_prodMarker_uwu2v_1047", cr = "_menuAction_uwu2v_940", lr = "_menuStatus_uwu2v_1089", ur = "_menuUndo_uwu2v_1102", dr = "_suggest_uwu2v_545", pr = "_suggestList_uwu2v_1124", hr = "_suggestOption_uwu2v_1131", mr = "_suggestIcon_uwu2v_1150", fr = "_suggestName_uwu2v_1158", vr = "_suggestNew_uwu2v_1162", gr = "_readOnly_uwu2v_1240", s = {
  root: gn,
  layer: _n,
  card: wn,
  srOnly: yn,
  header: bn,
  titleGroup: Nn,
  title: xn,
  chip: kn,
  chipVersion: Cn,
  chipState: Sn,
  liveDot: Dn,
  draftDot: Tn,
  saveState: En,
  headerEnd: Ln,
  chevron: An,
  swap: Mn,
  swapItem: $n,
  editor: Rn,
  editorBar: In,
  tabDot: Pn,
  corner: Bn,
  cornerItem: Fn,
  tokens: On,
  roll: zn,
  rollDigits: Vn,
  rollCol: Kn,
  rollStrip: Hn,
  diffStats: Un,
  statAdd: jn,
  statRemove: Wn,
  autoHeight: qn,
  editorStack: Zn,
  pane: Gn,
  diffPane: Xn,
  editable: Yn,
  diffText: Jn,
  varChip: Qn,
  added: es,
  removed: ts,
  diffLead: ns,
  diffSign: ss,
  hint: rs,
  hintKey: as,
  hintVersions: os,
  legendAdd: is,
  legendRemove: cs,
  vars: ls,
  fields: us,
  field: ds,
  fieldLabel: ps,
  fieldDot: hs,
  suggestDot: ms,
  input: fs,
  runRow: vs,
  cases: gs,
  run: _s,
  runIcon: ws,
  runLabel: ys,
  runKeys: bs,
  outputFrame: Ns,
  output: xs,
  outputIdle: ks,
  idleCase: Cs,
  outputHead: Ss,
  outputStatus: Ds,
  outputStatusInner: Ts,
  statusIcon: Es,
  shimmer: Ls,
  outputCase: As,
  outputCopy: Ms,
  outputBody: $s,
  reply: Rs,
  replyParagraph: Is,
  chunk: Ps,
  errorBox: Bs,
  errorText: Fs,
  outputFoot: Os,
  outputFootText: zs,
  popper: Vs,
  menu: Ks,
  versionMenu: Hs,
  publishMenu: Us,
  publishForm: js,
  publishTitle: Ws,
  publishText: qs,
  publishToggle: Zs,
  publishActions: Gs,
  versionList: Xs,
  menuActions: Ys,
  versionRow: Js,
  avatar: Qs,
  versionText: er,
  versionMessage: tr,
  versionMeta: nr,
  versionMetaText: sr,
  versionLabel: rr,
  versionSlot: ar,
  draftMarker: or,
  prodMarker: ir,
  menuAction: cr,
  menuStatus: lr,
  menuUndo: ur,
  suggest: dr,
  suggestList: pr,
  suggestOption: hr,
  suggestIcon: mr,
  suggestName: fr,
  suggestNew: vr,
  readOnly: gr
}, pe = (...e) => e.filter(Boolean).join(" ");
function de({ value: e, children: o, className: n, reduced: a }) {
  return /* @__PURE__ */ t(Yt, { swapKey: e, reduced: a, className: pe(s.swap, n), itemClassName: s.swapItem, width: { omega: un, eps: 0.01 }, children: o });
}
const _r = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function wr({ value: e }) {
  const o = [...String(e)];
  return /* @__PURE__ */ l("span", { className: s.roll, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: e }),
    /* @__PURE__ */ t("span", { className: s.rollDigits, "aria-hidden": "true", children: o.map((n, a) => /* @__PURE__ */ t("span", { className: s.rollCol, children: /* @__PURE__ */ t("span", { className: s.rollStrip, style: { "--d": n }, children: _r.map((c) => /* @__PURE__ */ t("span", { children: c }, c)) }) }, o.length - a)) })
  ] });
}
function Re({ children: e, className: o, hold: n = !1, reduced: a }) {
  const c = P(null), v = P(null), h = P(!1), u = P(null), _ = P({ reduced: a });
  _.current = { reduced: a };
  const p = mt(1, ht, ([f]) => {
    c.current && (c.current.style.height = `${f}px`);
  }), g = (f) => {
    const L = v.current;
    if (!L) return;
    const B = Math.max(Math.ceil(L.getBoundingClientRect().height), u.current ?? 0);
    p.set([B], h.current && !_.current.reduced), h.current = !0;
  };
  return ie(() => {
    u.current = n ? c.current?.getBoundingClientRect().height ?? 0 : null, g();
  }, [n]), ie(() => {
    const f = v.current;
    if (!f) return;
    const L = new ResizeObserver(() => g());
    return L.observe(f), () => L.disconnect();
  }, []), /* @__PURE__ */ t("div", { ref: c, className: pe(s.autoHeight, o), children: /* @__PURE__ */ t("div", { ref: v, children: e }) });
}
function et({
  open: e,
  anchor: o,
  align: n,
  label: a,
  className: c,
  onClose: v,
  initialFocus: h,
  reduced: u,
  children: _
}) {
  const p = lt(), [g, f] = K(e);
  e && !g && f(!0);
  const L = P(null), B = P(null), D = P(v);
  return D.current = v, oe(() => {
    if (e || !g) return;
    const C = setTimeout(() => f(!1), u ? 0 : 160);
    return () => clearTimeout(C);
  }, [e, g, u]), ie(() => {
    if (!g) return;
    const C = () => {
      const A = o.current?.getBoundingClientRect(), b = L.current;
      if (!A || !b) return;
      const $ = b.offsetWidth, O = b.offsetHeight, U = Math.min(Math.max(8, n === "start" ? A.left : A.right - $), innerWidth - $ - 8), d = A.bottom + 6, k = d + O > innerHeight - 8 && A.top - 6 - O >= 8 ? A.top - 6 - O : d, z = (j) => Math.round(j * devicePixelRatio) / devicePixelRatio;
      b.style.transform = `translate(${z(U)}px, ${z(k)}px)`;
    };
    return C(), addEventListener("resize", C), addEventListener("scroll", C, !0), () => {
      removeEventListener("resize", C), removeEventListener("scroll", C, !0);
    };
  }, [g, o, n]), ie(() => {
    e && h()?.focus({ preventScroll: !0 });
  }, [e]), Xt(e, B, (C) => {
    D.current(), C && o.current?.focus();
  }, o), g ? ut(
    /* @__PURE__ */ t("div", { ...p, className: s.layer, children: /* @__PURE__ */ t("div", { ref: L, className: s.popper, children: /* @__PURE__ */ t(
      "div",
      {
        ref: B,
        role: "dialog",
        "aria-label": a,
        tabIndex: -1,
        className: pe(s.menu, c),
        "data-state": e ? "open" : "closed",
        style: { transformOrigin: n === "start" ? "0 0" : "100% 0" },
        onKeyDown: (C) => {
          Se(C) || C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), D.current(), o.current?.focus());
        },
        onBlur: (C) => {
          const A = C.relatedTarget;
          e && A && !B.current?.contains(A) && !o.current?.contains(A) && D.current();
        },
        children: _
      }
    ) }) }),
    document.body
  ) : null;
}
function yr(e, o, n, a) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
  const c = Ft(e, n, o.length, !0);
  if (c < 0) return;
  e.preventDefault(), a(o[c]), e.currentTarget.parentElement?.querySelectorAll('[role="radio"]')?.[c]?.focus();
}
const br = (e) => e.split(/\s+/).map((o) => o[0]).slice(0, 2).join("");
function Nr({
  versions: e,
  openId: o,
  productionId: n,
  pickId: a,
  canUndo: c,
  now: v,
  reduced: h,
  listRef: u,
  onPick: _,
  onOpen: p,
  onCompare: g,
  onPromote: f,
  onUndo: L,
  onDiscard: B
}) {
  const D = Math.max(0, e.findIndex((d) => d.id === a)), C = e[D], A = e.find((d) => d.id === n), b = A ? c ? `${A.label} is in production` : `Production serves ${A.label}` : "No version is in production", $ = P(null), O = P(null), U = mt(2, ht, ([d, k]) => {
    $.current && ($.current.style.transform = d || k ? `translate(${d}px, ${k}px)` : "");
  });
  return ie(() => {
    const d = $.current;
    if (!d) {
      O.current = null;
      return;
    }
    const [k, z] = U.value, j = d.getBoundingClientRect(), M = { id: n, x: j.left - k, y: j.top - z }, G = O.current;
    O.current = M, !(!G || G.id === M.id || h) && (U.set([G.x - M.x + k, G.y - M.y + z], !1), U.set([0, 0], !0));
  }, [n, h]), /* @__PURE__ */ l(se, { children: [
    /* @__PURE__ */ t("div", { ref: u, className: s.versionList, role: "radiogroup", "aria-label": "Pick a version to open, compare or promote", children: e.map((d, k) => /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": k === D,
        tabIndex: k === D ? 0 : -1,
        className: s.versionRow,
        "data-on": k === D || void 0,
        onClick: () => _(d.id),
        onKeyDown: (z) => yr(z, e, D, (j) => _(j.id)),
        children: [
          /* @__PURE__ */ t("span", { className: s.avatar, role: "img", "aria-label": d.author.name, children: d.author.avatar ? /* @__PURE__ */ t("img", { alt: "", src: d.author.avatar, decoding: "async" }) : br(d.author.name) }),
          /* @__PURE__ */ l("span", { className: s.versionText, children: [
            /* @__PURE__ */ t("span", { className: s.versionMessage, children: d.message }),
            /* @__PURE__ */ l("span", { className: s.versionMeta, children: [
              /* @__PURE__ */ l("span", { className: s.versionMetaText, children: [
                /* @__PURE__ */ t("span", { className: s.versionLabel, children: d.label }),
                " · ",
                d.author.name,
                " · ",
                mn(d.createdAt, v)
              ] }),
              /* @__PURE__ */ l("span", { className: s.versionSlot, children: [
                d.status === "draft" && /* @__PURE__ */ t("span", { className: s.draftMarker, children: "Draft" }),
                d.id === n && /* @__PURE__ */ l("span", { ref: $, className: s.prodMarker, children: [
                  /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  "Production"
                ] })
              ] })
            ] })
          ] })
        ]
      },
      d.id
    )) }),
    /* @__PURE__ */ l("div", { className: s.menuActions, children: [
      /* @__PURE__ */ l(Z, { variant: "ghost", size: "sm", className: s.menuAction, disabled: C.id === o, onClick: p, children: [
        /* @__PURE__ */ t(on, {}),
        "Open ",
        C.label
      ] }),
      /* @__PURE__ */ l(Z, { variant: "ghost", size: "sm", className: s.menuAction, disabled: C.id === o, onClick: g, children: [
        /* @__PURE__ */ t(nn, {}),
        "Compare with ",
        C.label
      ] }),
      f && /* @__PURE__ */ l(
        Z,
        {
          variant: "ghost",
          size: "sm",
          className: s.menuAction,
          disabled: C.id === n || C.status === "draft",
          onClick: f,
          children: [
            /* @__PURE__ */ t(sn, {}),
            "Promote to production"
          ]
        }
      ),
      B && /* @__PURE__ */ l(Z, { variant: "ghost-danger", size: "sm", className: s.menuAction, onClick: B, children: [
        /* @__PURE__ */ t(cn, {}),
        "Discard draft"
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: s.menuStatus, role: "status", children: [
      /* @__PURE__ */ t(de, { value: b, reduced: h, children: b }),
      c && /* @__PURE__ */ t("span", { className: s.menuUndo, children: /* @__PURE__ */ t(Z, { variant: "secondary", size: "xs", onClick: L, children: "Undo" }) })
    ] })
  ] });
}
const re = "​", xr = /\{\{[A-Za-z_][\w.-]*\}\}$/, kr = /^\{\{[A-Za-z_][\w.-]*\}\}/, Cr = /\{\{\s*([A-Za-z_][\w.-]*)?$/, Sr = 600, Be = (e) => e instanceof HTMLElement && e.dataset.var !== void 0;
function ye(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "").length : Be(e) ? e.dataset.var.length + 4 : e.nodeName === "BR" ? 1 : [...e.childNodes].reduce((o, n) => o + ye(n), 0);
}
function gt(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "") : Be(e) ? `{{${e.dataset.var}}}` : e.nodeName === "BR" ? `
` : [...e.childNodes].map(gt).join("");
}
function Pe(e, o, n) {
  if (o === e) return [...e.childNodes].slice(0, n).reduce((c, v) => c + ye(v), 0);
  let a = 0;
  for (const c of e.childNodes) {
    if (c === o || c.contains(o))
      return c.nodeType === Node.TEXT_NODE ? a + c.data.slice(0, n).replaceAll(re, "").length : Be(c) ? a + ye(c) : a + Pe(c, o, n);
    a += ye(c);
  }
  return a;
}
function Dr(e, o) {
  let n = o;
  for (const a of e.childNodes) {
    const c = ye(a);
    if (a.nodeType === Node.TEXT_NODE && n <= c) {
      const v = a.data;
      let h = 0, u = 0;
      for (; u < v.length && (h < n || v[u] === re); )
        v[u] !== re && h++, u++;
      return [a, u];
    }
    if (a.nodeType !== Node.TEXT_NODE && n < c) return [e, [...e.childNodes].indexOf(a) + 1];
    n -= c;
  }
  return [e, e.childNodes.length];
}
function tt(e, o) {
  const n = vt(o), a = [];
  n.forEach((u, _) => {
    if (u.kind === "text") return a.push(u.text);
    const p = n[_ - 1], g = n[_ + 1];
    (!p || p.kind === "var" || p.text.endsWith(`
`)) && a.push(re), a.push({ name: u.name }), (!g || g.kind === "text" && g.text.startsWith(`
`)) && a.push(re);
  }), o.endsWith(`
`) && a.push(re);
  const c = document.createDocumentFragment();
  let v = "";
  const h = () => {
    v && c.append(v), v = "";
  };
  for (const u of a) {
    if (typeof u == "string") {
      v += u;
      continue;
    }
    h();
    const _ = document.createElement("span");
    _.contentEditable = "false", _.dataset.var = u.name, _.className = s.varChip, _.textContent = u.name, c.append(_);
  }
  h(), e.replaceChildren(c), e.dataset.empty = String(o === "");
}
function Tr({
  value: e,
  onChange: o,
  variables: n,
  toneOf: a,
  label: c,
  missing: v,
  activeVariable: h = null,
  flash: u = null,
  onChipClick: _,
  onSubmit: p,
  placeholder: g,
  readOnly: f = !1,
  className: L,
  onKeyDown: B,
  ...D
}) {
  const C = lt(), A = it(), b = P(null), $ = P(e), [O] = K(() => Jt(
    { value: e, caret: 0 },
    { limit: 200, groupDelay: Sr }
  )), U = P(null), [d, k] = K(null), z = P({ onChange: o, variables: n, toneOf: a, missing: v, activeVariable: h });
  z.current = { onChange: o, variables: n, toneOf: a, missing: v, activeVariable: h };
  const j = () => {
    const { toneOf: r, missing: m, activeVariable: x } = z.current;
    for (const S of b.current?.querySelectorAll("[data-var]") ?? []) {
      const I = S.dataset.var;
      S.dataset.tone = String(r(I)), S.toggleAttribute("data-missing", !!m?.includes(I)), S.toggleAttribute("data-active", x === I);
    }
  }, M = () => {
    const r = b.current, m = getSelection();
    if (!r || !m?.rangeCount || !r.contains(m.anchorNode)) return [$.current.length, $.current.length];
    const x = Pe(r, m.anchorNode, m.anchorOffset), S = Pe(r, m.focusNode, m.focusOffset);
    return [Math.min(x, S), Math.max(x, S)];
  }, G = (r) => {
    const m = b.current;
    if (!m || document.activeElement !== m) return;
    const [x, S] = Dr(m, r);
    getSelection()?.setBaseAndExtent(x, S, x, S);
  }, N = () => {
    const r = b.current;
    if (!r || document.activeElement !== r) return k(null);
    const [m, x] = M(), S = m === x ? $.current.slice(0, m).match(Cr) : null;
    if (!S || U.current === S.index) return k(null);
    U.current = null;
    const I = S[1] ?? "", ae = z.current.variables, Y = ae.filter((w) => w.toLowerCase().startsWith(I.toLowerCase())).map((w) => ({ name: w }));
    if (I && !ae.includes(I) && Y.push({ name: I, add: !0 }), !Y.length) return k(null);
    const T = getSelection().getRangeAt(0), y = T.getClientRects()[0] ?? T.getBoundingClientRect();
    k((w) => ({ from: S.index, items: Y, active: w && w.from === S.index ? Math.min(w.active, Y.length - 1) : 0, x: y.left - 10, y: y.bottom + 6 }));
  }, q = (r, m, x, S) => {
    O.current.caret = S;
    const I = { value: Xe(r), caret: Xe(r.slice(0, m)).length };
    O.record(I, x ? "type" : void 0), ce(I.value, I.caret);
  }, ce = (r, m) => {
    $.current = r, b.current && tt(b.current, r), j(), G(m), z.current.onChange(r), N();
  }, he = (r) => {
    O.current.caret = M()[0];
    const m = O[r]();
    m && ce(m.value, m.caret);
  }, me = () => he("undo"), le = () => he("redo"), ue = (r, m = !1) => {
    const [x, S] = M(), I = $.current;
    q(I.slice(0, x) + r + I.slice(S), x + r.length, m, x);
  }, R = (r, m, x) => {
    if (r === m) return;
    const S = $.current;
    q(S.slice(0, r) + S.slice(m), r, !1, x);
  }, te = () => {
    const [r, m] = M();
    if (r !== m) return R(r, m, r);
    const x = $.current.slice(0, r).match(/(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?\s*$/);
    R(r - x[0].length, r, r);
  }, Ne = (r) => {
    if (!d) return;
    const [m] = M(), x = $.current, S = `{{${r}}}`;
    q(x.slice(0, d.from) + S + x.slice(m), d.from + S.length, !1, m), k(null);
  };
  ie(() => {
    if (e === $.current && b.current?.dataset.empty !== void 0) return;
    const r = Math.min(M()[0], e.length);
    O.reset({ value: e, caret: r }), $.current = e, b.current && tt(b.current, e), j(), G(r);
  }, [O, e]), ie(j, [v, h, a]), oe(() => {
    if (u)
      for (const r of b.current?.querySelectorAll(`[data-var="${CSS.escape(u.name)}"]`) ?? [])
        r.removeAttribute("data-flash"), r.offsetWidth, r.setAttribute("data-flash", "");
  }, [u?.at]), oe(() => {
    const r = b.current;
    if (!r) return;
    const m = (T) => {
      const [y, w] = M(), H = $.current, J = y === w;
      switch (T.inputType) {
        case "insertText":
        case "insertReplacementText":
        case "insertFromPaste":
        case "insertFromDrop":
        case "insertFromYank": {
          T.preventDefault();
          const V = (T.data ?? T.dataTransfer?.getData("text/plain") ?? "").replace(/\r\n?/g, `
`);
          V && ue(V, T.inputType === "insertText");
          return;
        }
        case "insertParagraph":
        case "insertLineBreak":
          return T.preventDefault(), ue(`
`);
        case "deleteContentBackward": {
          if (T.preventDefault(), !J) return R(y, w, y);
          const V = H.slice(0, y).match(xr), W = V ? V[0].length : H.codePointAt(y - 2) > 65535 ? 2 : 1;
          return R(Math.max(0, y - W), y, y);
        }
        case "deleteContentForward": {
          if (T.preventDefault(), !J) return R(y, w, y);
          const V = H.slice(w).match(kr), W = V ? V[0].length : (H.codePointAt(w) ?? 0) > 65535 ? 2 : 1;
          return R(w, Math.min(H.length, w + W), w);
        }
        case "deleteWordBackward":
          return T.preventDefault(), te();
        case "deleteWordForward": {
          if (T.preventDefault(), !J) return R(y, w, y);
          const V = H.slice(w).match(/^\s*(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?/);
          return R(w, w + V[0].length, w);
        }
        case "deleteSoftLineBackward":
        case "deleteHardLineBackward": {
          if (T.preventDefault(), !J) return R(y, w, y);
          const V = H.lastIndexOf(`
`, y - 1) + 1;
          return R(V === y ? Math.max(0, y - 1) : V, y, y);
        }
        case "deleteSoftLineForward":
        case "deleteHardLineForward": {
          if (T.preventDefault(), !J) return R(y, w, y);
          const V = H.indexOf(`
`, w);
          return R(w, V < 0 ? H.length : V === w ? w + 1 : V, w);
        }
        case "deleteByCut":
        case "deleteByDrag":
        case "deleteContent":
          return T.preventDefault(), R(y, w, y);
        case "historyUndo":
          return T.preventDefault(), me();
        case "historyRedo":
          return T.preventDefault(), le();
        case "insertCompositionText":
          return;
        default:
          T.preventDefault();
      }
    }, x = (T) => {
      if (Se(T)) return;
      const y = gt(r);
      if (y === $.current) return;
      const w = M()[0];
      q(y, w, !0, w);
    }, S = () => x(new InputEvent("input")), I = (T) => {
      const [y, w] = M();
      y !== w && (T.preventDefault(), T.clipboardData?.setData("text/plain", $.current.slice(y, w)), T.type === "cut" && R(y, w, y));
    }, ae = (T) => {
      T.preventDefault();
      const y = T.clipboardData?.getData("text/plain").replace(/\r\n?/g, `
`);
      y && ue(y);
    }, Y = () => {
      document.activeElement === r && N();
    };
    return r.addEventListener("beforeinput", m), r.addEventListener("input", x), r.addEventListener("compositionend", S), r.addEventListener("copy", I), r.addEventListener("cut", I), r.addEventListener("paste", ae), document.addEventListener("selectionchange", Y), () => {
      r.removeEventListener("beforeinput", m), r.removeEventListener("input", x), r.removeEventListener("compositionend", S), r.removeEventListener("copy", I), r.removeEventListener("cut", I), r.removeEventListener("paste", ae), document.removeEventListener("selectionchange", Y);
    };
  }, []);
  const Te = (r) => {
    if (B?.(r), r.defaultPrevented || Se(r)) return;
    const m = r.metaKey || r.ctrlKey;
    if (f) {
      m && r.key === "Enter" && (r.preventDefault(), r.stopPropagation(), p?.());
      return;
    }
    if (d && !m) {
      const x = d.items.length;
      if (r.key === "ArrowDown" || r.key === "ArrowUp") {
        r.preventDefault();
        const S = (d.active + (r.key === "ArrowDown" ? 1 : x - 1)) % x;
        return k({ ...d, active: S });
      }
      if (r.key === "Enter" || r.key === "Tab")
        return r.preventDefault(), Ne(d.items[d.active].name);
      if (r.key === "Escape")
        return r.preventDefault(), r.stopPropagation(), U.current = d.from, k(null);
    }
    if (r.key === "Backspace" && r.ctrlKey && !r.metaKey)
      return r.preventDefault(), te();
    if (m && r.key === "Enter")
      return r.preventDefault(), r.stopPropagation(), p?.();
    if (m && r.key.toLowerCase() === "z")
      return r.preventDefault(), r.shiftKey ? le() : me();
    r.ctrlKey && r.key.toLowerCase() === "y" && (r.preventDefault(), le());
  }, fe = d !== null;
  return /* @__PURE__ */ l(se, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        ref: b,
        className: pe(s.editable, L),
        contentEditable: !f,
        role: "textbox",
        "aria-multiline": "true",
        "aria-readonly": f || void 0,
        "aria-label": c,
        "aria-autocomplete": "list",
        "aria-controls": fe ? A : void 0,
        "aria-activedescendant": fe ? `${A}-${d.active}` : void 0,
        tabIndex: 0,
        spellCheck: !1,
        "data-placeholder": g,
        onKeyDown: Te,
        onBlur: () => k(null),
        onClick: (r) => {
          const m = r.target.closest?.("[data-var]");
          m instanceof HTMLElement && m.dataset.var && _?.(m.dataset.var);
        },
        ...D
      }
    ),
    fe && ut(
      /* @__PURE__ */ t("div", { ...C, className: pe(s.layer, s.suggest), style: { ...C.style, top: d.y, left: d.x }, children: /* @__PURE__ */ t("ul", { id: A, role: "listbox", "aria-label": "Variables", className: s.suggestList, children: d.items.map(({ name: r, add: m }, x) => /* @__PURE__ */ l(
        "li",
        {
          id: `${A}-${x}`,
          role: "option",
          "aria-selected": x === d.active,
          className: s.suggestOption,
          "data-tone": m ? void 0 : a(r),
          onMouseDown: (S) => S.preventDefault(),
          onMouseMove: () => x !== d.active && k({ ...d, active: x }),
          onClick: () => Ne(r),
          children: [
            m ? /* @__PURE__ */ t(rn, { className: s.suggestIcon }) : /* @__PURE__ */ t("span", { className: s.suggestDot, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: s.suggestName, children: m ? /* @__PURE__ */ l(se, { children: [
              "Add ",
              /* @__PURE__ */ t("span", { className: s.suggestNew, children: r })
            ] }) : r })
          ]
        },
        m ? `+${r}` : r
      )) }) }),
      document.body
    )
  ] });
}
const nt = 0.04, st = /\n[^\S\n]*\n/;
class Er {
  text = "";
  ended = !1;
  shown = 0;
  paragraph = null;
  /** Up to `n` whole words after what is shown, stopping at a blank line. */
  next(o) {
    const n = this.text, a = /^\s*/.exec(n.slice(this.shown))[0], c = this.shown > 0 && st.test(a), v = this.shown === 0 || c ? this.shown + a.length : this.shown, h = /(\S+)(\s*)/g;
    h.lastIndex = this.shown + a.length;
    let u = -1;
    for (let _ = 0; _ < o; _++) {
      const p = h.exec(n);
      if (!p) break;
      const g = p.index + p[1].length, f = !this.ended && p.index + p[0].length === n.length;
      if (f && !p[2]) break;
      const L = st.test(p[2]) || f && p[2].includes(`
`);
      if (u = L ? g : p.index + p[0].length, L) break;
    }
    return u < 0 ? null : { text: n.slice(v, u), fresh: c, end: u };
  }
  backlog() {
    return this.text.slice(this.shown).match(/\S+/g)?.length ?? 0;
  }
}
const rt = (e) => typeof e == "string" || Symbol.asyncIterator in e;
function Lr(e, o) {
  const [n, a] = K(null), c = P(0), v = P(null), h = P(null), u = (f) => {
    h.current = f, a(f);
  }, _ = () => {
    const f = v.current;
    f && (f.abort.abort(), f.ticker.stop(), v.current = null);
  };
  return oe(() => _, []), { run: n, start: (f) => {
    _();
    const L = ++c.current, B = new AbortController(), D = new Er();
    let C;
    e.current?.replaceChildren();
    const A = { id: L, status: "thinking", caseLabel: f.caseLabel, text: "" };
    u(A), o(f.caseLabel ? `Running ${f.caseLabel}` : "Running the prompt");
    const b = (k) => {
      _(), u({ ...A, status: "error", error: k }), o(`Run failed. ${k}`);
    }, $ = () => {
      _(), u({ ...A, status: "done", text: D.text.trim(), stats: C }), o(C ? `Reply ready, ${C.inputTokens + C.outputTokens} tokens` : "Reply ready");
    };
    let O = 0;
    const U = (k) => {
      if (O += k, O < nt) return !0;
      O %= nt;
      const z = D.backlog(), j = 3 + Math.floor(Math.random() * 4) + Math.max(0, Math.floor((z - 12) / 4)), M = D.next(j);
      if (!M)
        return D.ended ? ($(), !1) : !0;
      const G = e.current;
      if (G && M.text) {
        (!D.paragraph || M.fresh) && (D.paragraph = document.createElement("p"), D.paragraph.className = s.replyParagraph, G.append(D.paragraph));
        const N = document.createElement("span");
        N.className = s.chunk, N.textContent = M.text, D.paragraph.append(N);
      }
      return D.shown = M.end, h.current?.id === L && h.current.status === "thinking" && u({ ...A, status: "streaming" }), !0;
    }, d = new ct(U);
    v.current = { abort: B, ticker: d, stream: D }, d.kick(), (async () => {
      try {
        const k = await f.onRun(f.request, B.signal), z = rt(k) ? k : k.text;
        if (typeof z == "string") D.text = z;
        else
          for await (const j of z) {
            if (B.signal.aborted) return;
            D.text += j;
          }
        if (!rt(k) && k.stats && (C = await k.stats), B.signal.aborted) return;
        D.ended = !0;
      } catch (k) {
        if (B.signal.aborted) return;
        b(k instanceof Error ? k.message : String(k));
      }
    })();
  }, stop: () => {
    const f = v.current, L = h.current;
    if (!f || !L || L.status !== "thinking" && L.status !== "streaming") return;
    const B = f.stream.text.slice(0, f.stream.shown).trim();
    _(), u({ ...L, status: "stopped", text: B }), o("Run stopped");
  } };
}
const at = [
  { id: "system", tab: "System", label: "System prompt", placeholder: "Describe how the model should behave" },
  { id: "user", tab: "User", label: "User prompt", placeholder: "Write the message, with {{variables}}" }
], Ar = 28, Mr = { unsaved: "Unsaved changes", saving: "Saving", saved: "Saved", error: "Not saved" };
function Ie({ text: e, toneOf: o }) {
  return /* @__PURE__ */ t(se, { children: vt(e).map(
    (n, a) => n.kind === "text" ? /* @__PURE__ */ t(zt, { children: n.text }, a) : /* @__PURE__ */ t("span", { className: s.varChip, "data-tone": o(n.name), "data-static": "", children: n.name }, a)
  ) });
}
function $r({ run: e, toneOf: o }) {
  if (e.kind === "same") return /* @__PURE__ */ t(Ie, { text: e.text, toneOf: o });
  const n = e.kind === "add", a = e.text.match(/^(\{\{[A-Za-z_][\w.-]*\}\}|\S+)/)?.[0] ?? "";
  return /* @__PURE__ */ l(n ? "ins" : "del", { className: n ? s.added : s.removed, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: n ? "Added: " : "Removed: " }),
    /* @__PURE__ */ l("span", { className: s.diffLead, children: [
      /* @__PURE__ */ t("span", { className: s.diffSign, "aria-hidden": "true", children: n ? "+" : "−" }),
      /* @__PURE__ */ t(Ie, { text: a, toneOf: o })
    ] }),
    /* @__PURE__ */ t(Ie, { text: e.text.slice(a.length), toneOf: o })
  ] });
}
function Rr({ text: e, disabled: o }) {
  const [n, a] = K(!1);
  return oe(() => {
    if (!n) return;
    const c = setTimeout(() => a(!1), 1400);
    return () => clearTimeout(c);
  }, [n]), /* @__PURE__ */ l(se, { children: [
    /* @__PURE__ */ t(
      Vt,
      {
        variant: "ghost",
        size: "sm",
        "aria-label": "Copy reply",
        "data-copy-state": n ? "copied" : "idle",
        disabled: o,
        onClick: () => navigator.clipboard?.writeText(e).then(() => a(!0), () => {
        }),
        children: n ? /* @__PURE__ */ t(pt, { width: 16, height: 16 }, "done") : /* @__PURE__ */ t(an, { width: 16, height: 16 }, "copy")
      }
    ),
    /* @__PURE__ */ t("span", { className: s.srOnly, role: "status", "aria-live": "polite", children: n ? "Copy reply: Copied" : "" })
  ] });
}
const Ir = {
  thinking: { label: "Thinking", shimmer: !0 },
  streaming: { label: "Writing", shimmer: !0 },
  done: { label: "Reply", icon: /* @__PURE__ */ t(pt, { className: s.statusIcon }) },
  stopped: { label: "Stopped", icon: /* @__PURE__ */ t(dt, { className: s.statusIcon }) },
  error: { label: "Run failed", icon: /* @__PURE__ */ t(tn, { className: s.statusIcon }) }
}, ot = (e) => e.toLocaleString("en-US");
function Pr({ latencyMs: e, inputTokens: o, outputTokens: n, cachedTokens: a, costUsd: c }) {
  return [
    pn(e),
    `${ot(o + n)} tokens`,
    a ? `${ot(a)} cached` : "",
    c === null ? "unpriced" : dn(c)
  ].filter(Boolean).join(" · ");
}
function ta({
  name: e,
  versions: o,
  productionId: n,
  onRun: a,
  versionId: c,
  defaultVersionId: v,
  onVersionIdChange: h,
  testCases: u = Br,
  variables: _,
  modelPicker: p,
  saveState: g,
  countTokens: f,
  now: L,
  onTemplateChange: B,
  onStartDraft: D,
  onPublish: C,
  onDiscardDraft: A,
  onPromote: b,
  idleOutput: $ = "placeholder",
  className: O
}) {
  const U = it(), d = Kt(), k = L !== void 0 ? new Date(L).getTime() : Date.now(), [z, j] = K(v ?? null), M = o.find((i) => i.status === "draft"), G = c ?? z, N = o.find((i) => i.id === G) ?? M ?? o.find((i) => i.id === n) ?? o[0], q = N.status === "draft", ce = (i) => {
    c === void 0 && j(i), h?.(i);
  }, [he, me] = K(!1);
  oe(() => {
    !he || !M || (me(!1), ce(M.id));
  }, [he, M]);
  const [le, ue] = K(() => ({ id: N.id, text: { system: N.system, user: N.user } }));
  let R = le.text;
  if (le.id !== N.id) {
    const i = { id: N.id, text: { system: N.system, user: N.user } };
    ue(i), R = i.text;
  }
  const [te, Ne] = K("system"), [Te, fe] = K(u[0]?.id ?? ""), [r, m] = K(() => ({ ...u[0]?.values })), [x, S] = K(null), [I, ae] = K(() => (o.find((i) => i.id !== N.id) ?? N).id), [Y, T] = K(null), [y, w] = K(null), [H, J] = K({ message: "", activate: !0, pending: !1 }), [V, W] = K(""), [_t, Fe] = K(null), [wt, yt] = K(null), ve = P(null), Oe = P(null), ze = P(null), Ve = P(null), Ke = P(null), { run: F, start: bt, stop: Nt } = Lr(Ke, W), ge = u.find((i) => i.id === Te) ?? u[0], He = _ ?? Ye(N.system, N.user), Ue = Ye(R.system, R.user), Ee = [...He, ...Ue.filter((i) => !He.includes(i))], Le = (i) => Math.max(0, Ee.indexOf(i)) % 4 + 1, je = Ee.filter((i) => Ue.includes(i)), xt = je.filter((i) => !r[i]), kt = (i) => Math.max((r[i] ?? "").length, ...u.map((E) => (E.values[i] ?? "").length)) > Ar, X = Y ? o.find((i) => i.id === Y) : void 0, _e = X ? vn(X[te], R[te]) : null, ne = F?.status === "thinking" || F?.status === "streaming", xe = (i) => o.find((E) => E.id === i)?.label ?? "", Ct = (i, E) => {
    if (!q || R[i] === E) return;
    const ee = { ...R, [i]: E };
    ue({ id: N.id, text: ee }), B?.(ee, N.id);
  }, ke = () => {
    const i = { system: $e(R.system, r), user: $e(R.user, r) };
    bt({
      request: { template: R, rendered: i, values: { ...r }, versionId: N.id, testCaseId: ge?.id },
      caseLabel: ge?.label ?? "",
      onRun: a
    });
  }, St = (i) => {
    const E = u.find((ee) => ee.id === i);
    E && (fe(i), m({ ...E.values }), W(`${E.label} test case loaded`));
  }, Dt = () => {
    T(null), ce(I), w(null), W(`${xe(I)} opened`), ve.current?.focus();
  }, Tt = () => {
    T(I), w(null), W(`Comparing ${xe(I)} with ${N.label}`), ve.current?.focus();
  }, We = () => {
    T(null), W("Back to editing");
  }, Et = () => {
    const i = n;
    S(i ? { from: i, to: I } : null), b?.(I, i), W(`${xe(I)} promoted to production.${i ? " Undo is available." : ""}`);
  }, Lt = () => {
    x && (S(null), b?.(x.from, x.to), W(`Promotion undone. Production serves ${xe(x.from)}.`));
  }, At = () => {
    if (M) {
      ce(M.id), W(`${M.label} opened`);
      return;
    }
    me(!0), D?.(N.id), W(`Starting a draft from ${N.label}`);
  }, Mt = async () => {
    w(null), ve.current?.focus(), await A?.({ ...N, ...R }), W(`${N.label} discarded`);
  }, $t = () => {
    J({ message: N.message, activate: !0, pending: !1 }), w((i) => i === "publish" ? null : "publish");
  }, Rt = async () => {
    if (!C || H.pending) return;
    const i = { message: H.message.trim(), activate: H.activate };
    J((E) => ({ ...E, pending: !0 }));
    try {
      await C({ ...N, ...R }, i), w(null), W(`${N.label} published${i.activate ? " and promoted to production" : ""}`);
    } catch {
      W(`${N.label} was not published`);
    } finally {
      J((E) => ({ ...E, pending: !1 }));
    }
  }, It = (i) => document.getElementById(`${U}-field-${i}`)?.focus(), Pt = (i) => {
    Se(i) || (Ot(i, "enter") ? (i.preventDefault(), ke()) : i.key === "Escape" && Y && (i.preventDefault(), We()));
  }, Ae = n === N.id, Ce = Ae ? "Production" : q ? "Draft" : N.id === o[0].id ? "Latest" : "", qe = f?.($e(R[te], r)), we = F ? Ir[F.status] : null, Ze = !!F && (F.status === "done" || F.status === "stopped") && F.text.length > 0, Me = F?.status === "done" && F.stats ? Pr(F.stats) : null;
  return /* @__PURE__ */ l("div", { className: pe(s.root, O), children: [
    /* @__PURE__ */ l("section", { className: s.card, "aria-label": `${e} prompt`, onKeyDown: Pt, children: [
      /* @__PURE__ */ l("header", { className: s.header, children: [
        /* @__PURE__ */ l("div", { className: s.titleGroup, children: [
          /* @__PURE__ */ t("h2", { className: s.title, children: e }),
          /* @__PURE__ */ l(
            Z,
            {
              ref: ve,
              variant: "secondary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": y === "version",
              "data-state": y === "version" ? "open" : "closed",
              "aria-label": `Version ${N.label}${Ae ? ", in production" : q ? ", draft" : ""}. Open versions`,
              className: s.chip,
              onClick: () => w((i) => i === "version" ? null : "version"),
              children: [
                /* @__PURE__ */ t("span", { className: s.chipVersion, children: N.label }),
                Ce && /* @__PURE__ */ l(de, { value: Ce, className: s.chipState, reduced: d, children: [
                  Ae && /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  Ce === "Draft" && /* @__PURE__ */ t("span", { className: s.draftDot, "aria-hidden": "true" }),
                  Ce
                ] }),
                /* @__PURE__ */ t(Qt, { className: s.chevron })
              ]
            }
          ),
          q && g && /* @__PURE__ */ t("span", { className: s.saveState, "data-state": g, role: "status", children: /* @__PURE__ */ t(de, { value: g, reduced: d, children: Mr[g] }) })
        ] }),
        /* @__PURE__ */ l("div", { className: s.headerEnd, children: [
          q && C && /* @__PURE__ */ t(
            Z,
            {
              ref: Oe,
              variant: "primary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": y === "publish",
              onClick: $t,
              children: "Publish"
            }
          ),
          p
        ] })
      ] }),
      /* @__PURE__ */ l(jt, { value: te, onValueChange: (i) => Ne(i), className: s.editor, children: [
        /* @__PURE__ */ l("div", { className: s.editorBar, children: [
          /* @__PURE__ */ t(Wt, { "aria-label": "Prompt part", children: at.map((i) => {
            const E = !!X && X[i.id] !== R[i.id];
            return /* @__PURE__ */ l(qt, { value: i.id, children: [
              i.tab,
              E && /* @__PURE__ */ l(se, { children: [
                /* @__PURE__ */ t("span", { className: s.tabDot, "aria-hidden": "true" }),
                /* @__PURE__ */ t("span", { className: s.srOnly, children: ", changed" })
              ] })
            ] }, i.id);
          }) }),
          /* @__PURE__ */ t("div", { className: s.corner, children: _e ? /* @__PURE__ */ l("div", { className: s.cornerItem, children: [
            /* @__PURE__ */ l("span", { className: s.diffStats, children: [
              /* @__PURE__ */ l("span", { className: s.statAdd, children: [
                /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "+" }),
                _e.added,
                /* @__PURE__ */ t("span", { className: s.srOnly, children: " words added" })
              ] }),
              /* @__PURE__ */ l("span", { className: s.statRemove, children: [
                /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "−" }),
                _e.removed,
                /* @__PURE__ */ t("span", { className: s.srOnly, children: " words removed" })
              ] })
            ] }),
            /* @__PURE__ */ t(Z, { variant: "secondary", size: "xs", onClick: We, children: "Back to editing" })
          ] }, "diff") : qe !== void 0 && /* @__PURE__ */ t("div", { className: s.cornerItem, children: /* @__PURE__ */ l("span", { className: s.tokens, children: [
            /* @__PURE__ */ t(wr, { value: qe }),
            /* @__PURE__ */ t("span", { children: "tokens" })
          ] }) }, "tokens") })
        ] }),
        /* @__PURE__ */ t(Re, { reduced: d, children: /* @__PURE__ */ l("div", { className: s.editorStack, children: [
          at.map((i) => {
            const E = !!X || te !== i.id;
            return /* @__PURE__ */ t(Zt, { value: i.id, forceMount: !0, tabIndex: -1, className: s.pane, "data-hidden": E || void 0, inert: E, children: /* @__PURE__ */ t(
              Tr,
              {
                value: R[i.id],
                onChange: (ee) => Ct(i.id, ee),
                variables: Ee,
                toneOf: Le,
                label: i.label,
                missing: xt,
                activeVariable: _t,
                flash: wt,
                onChipClick: It,
                onSubmit: ke,
                placeholder: i.placeholder,
                readOnly: E || !q,
                "aria-describedby": `${U}-hint`,
                tabIndex: E ? -1 : 0
              }
            ) }, i.id);
          }),
          X && _e && /* @__PURE__ */ t("div", { className: s.diffPane, role: "region", "aria-label": `Changes from ${X.label} to ${N.label}, ${te} prompt`, children: /* @__PURE__ */ t("div", { className: s.diffText, children: _e.runs.map((i, E) => /* @__PURE__ */ t($r, { run: i, toneOf: Le }, E)) }) })
        ] }) }),
        /* @__PURE__ */ t("div", { className: s.hint, id: `${U}-hint`, children: !X && !q ? (
          // The read-only note wraps on narrow cards, so it stays out of the one-line Swap.
          /* @__PURE__ */ l("span", { className: s.readOnly, children: [
            N.label,
            " is published and read-only.",
            (M || D) && /* @__PURE__ */ l(Z, { variant: "secondary", size: "xs", onClick: At, children: [
              /* @__PURE__ */ t(ln, { width: 13, height: 13 }),
              M ? `Open draft ${M.label}` : "Edit as new draft"
            ] })
          ] })
        ) : /* @__PURE__ */ t(de, { value: X ? `compare-${X.id}` : "edit", reduced: d, children: X ? /* @__PURE__ */ l(se, { children: [
          /* @__PURE__ */ l("span", { className: s.hintVersions, children: [
            X.label,
            " to ",
            N.label
          ] }),
          /* @__PURE__ */ t("span", { className: s.legendAdd, children: "+ added" }),
          /* @__PURE__ */ t("span", { className: s.legendRemove, children: "− removed" })
        ] }) : /* @__PURE__ */ l(se, { children: [
          "Type ",
          /* @__PURE__ */ t("span", { className: s.hintKey, children: "{{" }),
          " to add a variable"
        ] }) }) })
      ] }),
      /* @__PURE__ */ l("div", { className: s.vars, children: [
        /* @__PURE__ */ t(Re, { reduced: d, children: /* @__PURE__ */ t("div", { className: s.fields, children: je.map((i) => /* @__PURE__ */ t("div", { className: s.field, "data-tone": Le(i), "data-wide": kt(i) || void 0, children: /* @__PURE__ */ t(
          Ge,
          {
            id: `${U}-field-${i}`,
            label: /* @__PURE__ */ l("span", { className: s.fieldLabel, children: [
              /* @__PURE__ */ t("span", { className: s.fieldDot, "aria-hidden": "true" }),
              i
            ] }),
            size: "sm",
            className: s.input,
            spellCheck: !1,
            autoComplete: "off",
            placeholder: "Empty",
            value: r[i] ?? "",
            onChange: (E) => {
              const ee = E.target.value;
              m((Bt) => ({ ...Bt, [i]: ee })), yt({ name: i, at: performance.now() });
            },
            onFocus: () => Fe(i),
            onBlur: () => Fe((E) => E === i ? null : E)
          }
        ) }, i)) }) }),
        /* @__PURE__ */ l("div", { className: s.runRow, children: [
          u.length > 0 ? /* @__PURE__ */ t(
            Ht,
            {
              label: "Test case",
              size: "sm",
              options: u.map((i) => ({ value: i.id, label: i.label })),
              value: ge?.id ?? "",
              onValueChange: St,
              className: s.cases
            }
          ) : /* @__PURE__ */ t("span", {}),
          /* @__PURE__ */ l(
            Z,
            {
              variant: "primary",
              size: "sm",
              className: s.run,
              "aria-label": ne ? "Stop run" : "Run prompt",
              "aria-keyshortcuts": "Meta+Enter Control+Enter",
              "data-running": ne || void 0,
              onClick: ne ? Nt : ke,
              children: [
                /* @__PURE__ */ l("span", { className: s.runIcon, "aria-hidden": "true", children: [
                  /* @__PURE__ */ t(en, { "data-on": !ne || void 0 }),
                  /* @__PURE__ */ t(dt, { "data-on": ne || void 0 })
                ] }),
                /* @__PURE__ */ l("span", { className: s.runLabel, "aria-hidden": "true", children: [
                  /* @__PURE__ */ t("span", { "data-on": !ne || void 0, children: "Run" }),
                  /* @__PURE__ */ t("span", { "data-on": ne || void 0, children: "Stop" })
                ] }),
                /* @__PURE__ */ t("span", { className: s.runKeys, "aria-hidden": "true", children: "⌘↵" })
              ]
            }
          )
        ] })
      ] }),
      F && we || $ === "placeholder" ? /* @__PURE__ */ t(Re, { className: s.outputFrame, hold: ne, reduced: d, children: /* @__PURE__ */ t("div", { className: s.output, "data-state": F?.status ?? "idle", children: !F || !we ? /* @__PURE__ */ t("div", { className: s.outputIdle, children: ge ? /* @__PURE__ */ l("span", { children: [
        "Run ",
        /* @__PURE__ */ t("span", { className: s.idleCase, children: ge.label }),
        " to see the reply here."
      ] }) : /* @__PURE__ */ t("span", { children: "Run the prompt to see the reply here." }) }) : /* @__PURE__ */ l(se, { children: [
        /* @__PURE__ */ l("div", { className: s.outputHead, children: [
          /* @__PURE__ */ t(de, { value: `${F.status}:${F.caseLabel}`, className: s.outputStatus, reduced: d, children: /* @__PURE__ */ l("span", { className: s.outputStatusInner, "data-status": F.status, children: [
            we.icon,
            /* @__PURE__ */ t("span", { className: we.shimmer ? s.shimmer : void 0, children: we.label }),
            F.caseLabel && /* @__PURE__ */ t("span", { className: s.outputCase, children: F.caseLabel })
          ] }) }),
          /* @__PURE__ */ t("span", { className: s.outputCopy, "data-on": Ze || void 0, children: /* @__PURE__ */ t(Rr, { text: F.text, disabled: !Ze }) })
        ] }),
        /* @__PURE__ */ t("div", { className: s.outputBody, children: /* @__PURE__ */ t("div", { className: s.outputRun, children: F.status === "error" ? /* @__PURE__ */ l("div", { className: s.errorBox, role: "alert", children: [
          /* @__PURE__ */ t("p", { className: s.errorText, children: F.error }),
          /* @__PURE__ */ t(Z, { variant: "secondary", size: "sm", onClick: ke, children: "Retry" })
        ] }) : /* @__PURE__ */ t("div", { ref: Ke, className: s.reply, "aria-busy": ne || void 0 }) }) }),
        Me && /* @__PURE__ */ t("div", { className: s.outputFoot, children: /* @__PURE__ */ t(de, { value: Me, className: s.outputFootText, reduced: d, children: Me }) })
      ] }) }) }) : null
    ] }),
    /* @__PURE__ */ t("div", { className: s.srOnly, role: "status", "aria-live": "polite", children: V }),
    /* @__PURE__ */ t(
      et,
      {
        open: y === "version",
        anchor: ve,
        align: "start",
        label: "Versions",
        className: s.versionMenu,
        onClose: () => w(null),
        initialFocus: () => ze.current?.querySelector('[aria-checked="true"]'),
        reduced: d,
        children: /* @__PURE__ */ t(
          Nr,
          {
            versions: o,
            openId: N.id,
            productionId: n,
            pickId: I,
            canUndo: !!x,
            now: k,
            reduced: d,
            listRef: ze,
            onPick: ae,
            onOpen: Dt,
            onCompare: Tt,
            onPromote: b && Et,
            onUndo: Lt,
            onDiscard: q && A ? Mt : void 0
          }
        )
      }
    ),
    /* @__PURE__ */ t(
      et,
      {
        open: y === "publish",
        anchor: Oe,
        align: "end",
        label: `Publish ${N.label}`,
        className: s.publishMenu,
        onClose: () => w(null),
        initialFocus: () => Ve.current,
        reduced: d,
        children: /* @__PURE__ */ l(
          "form",
          {
            className: s.publishForm,
            onSubmit: (i) => {
              i.preventDefault(), Rt();
            },
            children: [
              /* @__PURE__ */ l("p", { className: s.publishTitle, children: [
                "Publish ",
                N.label
              ] }),
              /* @__PURE__ */ t("p", { className: s.publishText, children: "Published versions are read-only. Edit one later and it starts a new draft." }),
              /* @__PURE__ */ t(
                Ge,
                {
                  ref: Ve,
                  label: "Change note",
                  size: "sm",
                  placeholder: "What changed",
                  value: H.message,
                  onChange: (i) => {
                    const E = i.target.value;
                    J((ee) => ({ ...ee, message: E }));
                  }
                }
              ),
              /* @__PURE__ */ l("label", { className: s.publishToggle, children: [
                /* @__PURE__ */ t("span", { children: "Promote to production" }),
                /* @__PURE__ */ t(Ut, { checked: H.activate, onCheckedChange: (i) => J((E) => ({ ...E, activate: i })), "aria-label": "Promote to production" })
              ] }),
              /* @__PURE__ */ l("div", { className: s.publishActions, children: [
                /* @__PURE__ */ t(Z, { type: "button", variant: "secondary", size: "sm", onClick: () => w(null), children: "Cancel" }),
                /* @__PURE__ */ t(Z, { type: "submit", variant: "primary", size: "sm", loading: H.pending, children: H.activate ? "Publish and promote" : "Publish" })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const Br = [];
export {
  ta as PromptStudio
};
