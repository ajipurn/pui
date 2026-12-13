import "./prompt-studio.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as l, Fragment as ne } from "react/jsx-runtime";
import { g as Bt, c as Ft } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as Se } from "@ui-sdk/core";
/* empty css                               */
import { useRef as I, useEffect as oe, useLayoutEffect as ce, useState as U, useId as ct, Fragment as Ot } from "react";
import { Button as Z, IconButton as zt } from "./button.js";
import { Input as Ge } from "./input.js";
import { u as Vt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Kt } from "./segmented-control.js";
import { Switch as Ht } from "./switch.js";
import { Tabs as Ut, TabsList as jt, TabsTrigger as Wt, TabsContent as qt } from "./tabs.js";
import { S as Zt, T as it } from "./chunks/spring-D7E6BJgv.js";
import { u as Gt } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { usePuiPortalProps as lt } from "./theme.js";
import { createPortal as dt } from "react-dom";
import { S as Xt } from "./chunks/swap-HkFMuNJ0.js";
import { c as Yt } from "./chunks/edit-history-eSAt38Ga.js";
const J = {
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
}, Jt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), Qt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), ut = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), pt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), en = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), tn = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 18H7a2 2 0 0 1-2-2V9" }),
  /* @__PURE__ */ t("path", { d: "m9 15 3 3-3 3" })
] }), nn = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "m18 9-6-6-6 6" }),
  /* @__PURE__ */ t("path", { d: "M12 3v14" }),
  /* @__PURE__ */ t("path", { d: "M5 21h14" })
] }), sn = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), rn = (e) => /* @__PURE__ */ l("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...e, children: [
  /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), an = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
] }), on = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 6h18" }),
  /* @__PURE__ */ t("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }),
  /* @__PURE__ */ t("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" })
] }), cn = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }) }), ht = 17.5, ln = 25;
function mt(e, o, n) {
  const r = I(null), i = I(n);
  if (i.current = n, !r.current) {
    const h = Array.from({ length: e }, () => new Zt(0, { omega: o, eps: 0.01 })), d = new it((g) => {
      for (const u of h) u.step(g);
      return i.current(h.map((u) => u.x)), !h.every((u) => u.resting);
    });
    r.current = { springs: h, ticker: d };
  }
  oe(() => () => r.current?.ticker.stop(), []);
  const f = r.current;
  return {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(h, d) {
      h.forEach((g, u) => d ? f.springs[u].target = g : f.springs[u].snap(g)), d ? f.ticker.kick() : (f.ticker.stop(), i.current(f.springs.map((g) => g.x)));
    },
    get value() {
      return f.springs.map((h) => h.x);
    },
    get target() {
      return f.springs.map((h) => h.target);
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
  for (const r of e.matchAll(De))
    r.index > n && o.push({ kind: "text", text: e.slice(n, r.index) }), o.push({ kind: "var", name: r[1] }), n = r.index + r[0].length;
  return n < e.length && o.push({ kind: "text", text: e.slice(n) }), o;
}
function Ye(...e) {
  const o = /* @__PURE__ */ new Set();
  for (const n of e) for (const r of n.matchAll(De)) o.add(r[1]);
  return [...o];
}
function $e(e, o) {
  return e.replace(De, (n, r) => o[r] || n);
}
function dn(e) {
  return e < 1e-4 ? "<$0.0001" : e < 0.01 ? `$${e.toFixed(4)}` : e < 1 ? `$${e.toFixed(3)}` : `$${e.toFixed(2)}`;
}
function un(e) {
  return `${(e / 1e3).toFixed(2)} s`;
}
const pn = 864e5;
function hn(e, o) {
  const n = Math.floor((o - Date.parse(e)) / pn);
  return n < 1 ? "today" : n === 1 ? "yesterday" : n < 7 ? `${n} days ago` : n < 14 ? "last week" : n < 30 ? `${Math.floor(n / 7)} weeks ago` : n < 60 ? "last month" : n < 365 ? `${Math.floor(n / 30)} months ago` : n < 730 ? "last year" : `${Math.floor(n / 365)} years ago`;
}
const we = (e) => /^\s/.test(e);
function Je(e) {
  const o = { words: [], gaps: [] };
  let n = "";
  for (const r of e.matchAll(new RegExp(`\\{\\{${ft}\\}\\}|\\s+|[^\\s{]+|\\{`, "g"))) {
    if (we(r[0]) && !/\n[^\S\n]*\n/.test(r[0])) {
      n += r[0];
      continue;
    }
    o.words.push(r[0]), o.gaps.push(n), n = "";
  }
  return o.gaps.push(n), o;
}
function mn(e, o) {
  let n = 0;
  for (; n < e.length && n < o.length && e[n] === o[n]; ) n++;
  let r = 0;
  for (; r < e.length - n && r < o.length - n && e[e.length - 1 - r] === o[o.length - 1 - r]; ) r++;
  const i = e.length - n - r, f = o.length - n - r, h = Array.from({ length: i + 1 }, () => new Uint16Array(f + 1));
  for (let v = i - 1; v >= 0; v--)
    for (let m = f - 1; m >= 0; m--)
      h[v][m] = e[n + v] === o[n + m] ? h[v + 1][m + 1] + 1 : Math.max(h[v + 1][m], h[v][m + 1]);
  const d = [];
  for (let v = 0; v < n; v++) d.push({ kind: "same", i: v, j: v });
  let g = 0, u = 0;
  for (; g < i || u < f; )
    g < i && u < f && e[n + g] === o[n + u] ? d.push({ kind: "same", i: n + g++, j: n + u++ }) : u >= f || g < i && h[g + 1][u] >= h[g][u + 1] ? d.push({ kind: "del", i: n + g++, j: n + u }) : d.push({ kind: "add", i: n + g, j: n + u++ });
  for (let v = r; v > 0; v--) d.push({ kind: "same", i: e.length - v, j: o.length - v });
  return d;
}
function Qe(e, o) {
  let n = 0, r = e.length;
  for (; n < r && we(o[e[n]]); ) n++;
  for (; r > n && we(o[e[r - 1]]); ) r--;
  return [e.slice(0, n), e.slice(n, r), e.slice(r)];
}
function fn(e, o) {
  const n = Je(e), r = Je(o), i = mn(n.words, r.words), f = [], h = (u, v) => {
    if (!v) return;
    const m = f[f.length - 1];
    m && m.kind === u ? m.text += v : f.push({ kind: u, text: v });
  };
  let d = 0, g = 0;
  for (let u = 0; u < i.length; ) {
    const v = i[u];
    if (v.kind === "same") {
      h("same", r.gaps[v.j] + r.words[v.j]), u++;
      continue;
    }
    const m = [], L = [];
    for (; u < i.length && i[u].kind !== "same"; u++)
      i[u].kind === "del" ? m.push(i[u].i) : L.push(i[u].j);
    h("same", L.length ? r.gaps[L[0]] : n.gaps[m[0]]);
    const [F, D, C] = Qe(L, r.words), [, A] = Qe(m, n.words);
    for (const x of F) h("same", r.words[x]);
    A.length && h("del", A.map((x, $) => ($ ? n.gaps[x] : "") + n.words[x]).join("")), D.length && h("add", D.map((x, $) => ($ ? r.gaps[x] : "") + r.words[x]).join(""));
    for (const x of C) h("same", r.gaps[x] + r.words[x]);
    g += A.filter((x) => !we(n.words[x])).length, d += D.filter((x) => !we(r.words[x])).length;
  }
  return h("same", r.gaps[r.words.length]), { runs: f, added: d, removed: g };
}
const vn = "_root_1cpwv_2", gn = "_layer_1cpwv_3", _n = "_card_1cpwv_53", wn = "_srOnly_1cpwv_63", yn = "_header_1cpwv_76", bn = "_titleGroup_1cpwv_86", Nn = "_title_1cpwv_86", xn = "_chip_1cpwv_104", kn = "_chipVersion_1cpwv_119", Cn = "_chipState_1cpwv_124", Sn = "_liveDot_1cpwv_128", Dn = "_draftDot_1cpwv_137", Tn = "_saveState_1cpwv_145", En = "_headerEnd_1cpwv_157", Ln = "_chevron_1cpwv_166", An = "_swap_1cpwv_177", Mn = "_swapItem_1cpwv_185", $n = "_editor_1cpwv_216", Rn = "_editorBar_1cpwv_222", In = "_tabDot_1cpwv_257", Pn = "_corner_1cpwv_265", Bn = "_cornerItem_1cpwv_270", Fn = "_tokens_1cpwv_285", On = "_roll_1cpwv_296", zn = "_rollDigits_1cpwv_301", Vn = "_rollCol_1cpwv_306", Kn = "_rollStrip_1cpwv_311", Hn = "_diffStats_1cpwv_318", Un = "_statAdd_1cpwv_325", jn = "_statRemove_1cpwv_329", Wn = "_autoHeight_1cpwv_333", qn = "_editorStack_1cpwv_337", Zn = "_pane_1cpwv_343", Gn = "_diffPane_1cpwv_344", Xn = "_editable_1cpwv_369", Yn = "_diffText_1cpwv_370", Jn = "_varChip_1cpwv_390", Qn = "_added_1cpwv_434", es = "_removed_1cpwv_435", ts = "_diffLead_1cpwv_453", ns = "_diffSign_1cpwv_457", ss = "_hint_1cpwv_472", rs = "_hintKey_1cpwv_479", as = "_hintVersions_1cpwv_489", os = "_legendAdd_1cpwv_494", cs = "_legendRemove_1cpwv_495", is = "_vars_1cpwv_512", ls = "_fields_1cpwv_516", ds = "_field_1cpwv_516", us = "_fieldLabel_1cpwv_534", ps = "_fieldDot_1cpwv_544", hs = "_suggestDot_1cpwv_545", ms = "_input_1cpwv_553", fs = "_runRow_1cpwv_582", vs = "_cases_1cpwv_582", gs = "_run_1cpwv_582", _s = "_runIcon_1cpwv_636", ws = "_runLabel_1cpwv_637", ys = "_runKeys_1cpwv_666", bs = "_outputFrame_1cpwv_677", Ns = "_output_1cpwv_677", xs = "_outputIdle_1cpwv_691", ks = "_idleCase_1cpwv_699", Cs = "_outputHead_1cpwv_703", Ss = "_outputStatus_1cpwv_712", Ds = "_outputStatusInner_1cpwv_716", Ts = "_statusIcon_1cpwv_722", Es = "_shimmer_1cpwv_745", Ls = "_outputCase_1cpwv_763", As = "_outputCopy_1cpwv_772", Ms = "_outputBody_1cpwv_787", $s = "_reply_1cpwv_797", Rs = "_replyParagraph_1cpwv_807", Is = "_chunk_1cpwv_813", Ps = "_errorBox_1cpwv_817", Bs = "_errorText_1cpwv_826", Fs = "_outputFoot_1cpwv_832", Os = "_outputFootText_1cpwv_840", zs = "_popper_1cpwv_851", Vs = "_menu_1cpwv_859", Ks = "_versionMenu_1cpwv_899", Hs = "_publishMenu_1cpwv_903", Us = "_publishForm_1cpwv_907", js = "_publishTitle_1cpwv_915", Ws = "_publishText_1cpwv_920", qs = "_publishToggle_1cpwv_926", Zs = "_publishActions_1cpwv_934", Gs = "_versionList_1cpwv_940", Xs = "_menuActions_1cpwv_941", Ys = "_versionRow_1cpwv_946", Js = "_avatar_1cpwv_975", Qs = "_versionText_1cpwv_997", er = "_versionMessage_1cpwv_1003", tr = "_versionMeta_1cpwv_1009", nr = "_versionMetaText_1cpwv_1019", sr = "_versionLabel_1cpwv_1026", rr = "_versionSlot_1cpwv_1031", ar = "_draftMarker_1cpwv_1036", or = "_prodMarker_1cpwv_1048", cr = "_menuAction_1cpwv_941", ir = "_menuStatus_1cpwv_1090", lr = "_menuUndo_1cpwv_1103", dr = "_suggest_1cpwv_545", ur = "_suggestList_1cpwv_1125", pr = "_suggestOption_1cpwv_1132", hr = "_suggestIcon_1cpwv_1151", mr = "_suggestName_1cpwv_1159", fr = "_suggestNew_1cpwv_1163", vr = "_readOnly_1cpwv_1241", s = {
  root: vn,
  layer: gn,
  card: _n,
  srOnly: wn,
  header: yn,
  titleGroup: bn,
  title: Nn,
  chip: xn,
  chipVersion: kn,
  chipState: Cn,
  liveDot: Sn,
  draftDot: Dn,
  saveState: Tn,
  headerEnd: En,
  chevron: Ln,
  swap: An,
  swapItem: Mn,
  editor: $n,
  editorBar: Rn,
  tabDot: In,
  corner: Pn,
  cornerItem: Bn,
  tokens: Fn,
  roll: On,
  rollDigits: zn,
  rollCol: Vn,
  rollStrip: Kn,
  diffStats: Hn,
  statAdd: Un,
  statRemove: jn,
  autoHeight: Wn,
  editorStack: qn,
  pane: Zn,
  diffPane: Gn,
  editable: Xn,
  diffText: Yn,
  varChip: Jn,
  added: Qn,
  removed: es,
  diffLead: ts,
  diffSign: ns,
  hint: ss,
  hintKey: rs,
  hintVersions: as,
  legendAdd: os,
  legendRemove: cs,
  vars: is,
  fields: ls,
  field: ds,
  fieldLabel: us,
  fieldDot: ps,
  suggestDot: hs,
  input: ms,
  runRow: fs,
  cases: vs,
  run: gs,
  runIcon: _s,
  runLabel: ws,
  runKeys: ys,
  outputFrame: bs,
  output: Ns,
  outputIdle: xs,
  idleCase: ks,
  outputHead: Cs,
  outputStatus: Ss,
  outputStatusInner: Ds,
  statusIcon: Ts,
  shimmer: Es,
  outputCase: Ls,
  outputCopy: As,
  outputBody: Ms,
  reply: $s,
  replyParagraph: Rs,
  chunk: Is,
  errorBox: Ps,
  errorText: Bs,
  outputFoot: Fs,
  outputFootText: Os,
  popper: zs,
  menu: Vs,
  versionMenu: Ks,
  publishMenu: Hs,
  publishForm: Us,
  publishTitle: js,
  publishText: Ws,
  publishToggle: qs,
  publishActions: Zs,
  versionList: Gs,
  menuActions: Xs,
  versionRow: Ys,
  avatar: Js,
  versionText: Qs,
  versionMessage: er,
  versionMeta: tr,
  versionMetaText: nr,
  versionLabel: sr,
  versionSlot: rr,
  draftMarker: ar,
  prodMarker: or,
  menuAction: cr,
  menuStatus: ir,
  menuUndo: lr,
  suggest: dr,
  suggestList: ur,
  suggestOption: pr,
  suggestIcon: hr,
  suggestName: mr,
  suggestNew: fr,
  readOnly: vr
}, de = (...e) => e.filter(Boolean).join(" ");
function le({ value: e, children: o, className: n, reduced: r }) {
  return /* @__PURE__ */ t(Xt, { swapKey: e, reduced: r, className: de(s.swap, n), itemClassName: s.swapItem, width: { omega: ln, eps: 0.01 }, children: o });
}
const gr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function _r({ value: e }) {
  const o = [...String(e)];
  return /* @__PURE__ */ l("span", { className: s.roll, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: e }),
    /* @__PURE__ */ t("span", { className: s.rollDigits, "aria-hidden": "true", children: o.map((n, r) => /* @__PURE__ */ t("span", { className: s.rollCol, children: /* @__PURE__ */ t("span", { className: s.rollStrip, style: { "--d": n }, children: gr.map((i) => /* @__PURE__ */ t("span", { children: i }, i)) }) }, o.length - r)) })
  ] });
}
function Re({ children: e, className: o, hold: n = !1, reduced: r }) {
  const i = I(null), f = I(null), h = I(!1), d = I(null), g = I({ reduced: r });
  g.current = { reduced: r };
  const u = mt(1, ht, ([m]) => {
    i.current && (i.current.style.height = `${m}px`);
  }), v = (m) => {
    const L = f.current;
    if (!L) return;
    const F = Math.max(Math.ceil(L.getBoundingClientRect().height), d.current ?? 0);
    u.set([F], h.current && !g.current.reduced), h.current = !0;
  };
  return ce(() => {
    d.current = n ? i.current?.getBoundingClientRect().height ?? 0 : null, v();
  }, [n]), ce(() => {
    const m = f.current;
    if (!m) return;
    const L = new ResizeObserver(() => v());
    return L.observe(m), () => L.disconnect();
  }, []), /* @__PURE__ */ t("div", { ref: i, className: de(s.autoHeight, o), children: /* @__PURE__ */ t("div", { ref: f, children: e }) });
}
function et({
  open: e,
  anchor: o,
  align: n,
  label: r,
  className: i,
  onClose: f,
  initialFocus: h,
  reduced: d,
  children: g
}) {
  const u = lt(), [v, m] = U(e);
  e && !v && m(!0);
  const L = I(null), F = I(null), D = I(f);
  return D.current = f, oe(() => {
    if (e || !v) return;
    const C = setTimeout(() => m(!1), d ? 0 : 160);
    return () => clearTimeout(C);
  }, [e, v, d]), ce(() => {
    if (!v) return;
    const C = () => {
      const A = o.current?.getBoundingClientRect(), x = L.current;
      if (!A || !x) return;
      const $ = x.offsetWidth, P = x.offsetHeight, B = Math.min(Math.max(8, n === "start" ? A.left : A.right - $), innerWidth - $ - 8), _ = A.bottom + 6, k = _ + P > innerHeight - 8 && A.top - 6 - P >= 8 ? A.top - 6 - P : _, H = (R) => Math.round(R * devicePixelRatio) / devicePixelRatio;
      x.style.transform = `translate(${H(B)}px, ${H(k)}px)`;
    };
    return C(), addEventListener("resize", C), addEventListener("scroll", C, !0), () => {
      removeEventListener("resize", C), removeEventListener("scroll", C, !0);
    };
  }, [v, o, n]), ce(() => {
    e && h()?.focus({ preventScroll: !0 });
  }, [e]), Gt(e, F, (C) => {
    D.current(), C && o.current?.focus();
  }, o), v ? dt(
    /* @__PURE__ */ t("div", { ...u, className: s.layer, children: /* @__PURE__ */ t("div", { ref: L, className: s.popper, children: /* @__PURE__ */ t(
      "div",
      {
        ref: F,
        role: "dialog",
        "aria-label": r,
        tabIndex: -1,
        className: de(s.menu, i),
        "data-state": e ? "open" : "closed",
        style: { transformOrigin: n === "start" ? "0 0" : "100% 0" },
        onKeyDown: (C) => {
          Se(C) || C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), D.current(), o.current?.focus());
        },
        onBlur: (C) => {
          const A = C.relatedTarget;
          e && A && !F.current?.contains(A) && !o.current?.contains(A) && D.current();
        },
        children: g
      }
    ) }) }),
    document.body
  ) : null;
}
function wr(e, o, n, r) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
  const i = Bt(e, n, o.length, !0);
  if (i < 0) return;
  e.preventDefault(), r(o[i]), e.currentTarget.parentElement?.querySelectorAll('[role="radio"]')?.[i]?.focus();
}
const yr = (e) => e.split(/\s+/).map((o) => o[0]).slice(0, 2).join("");
function br({
  versions: e,
  openId: o,
  productionId: n,
  pickId: r,
  canUndo: i,
  now: f,
  reduced: h,
  listRef: d,
  onPick: g,
  onOpen: u,
  onCompare: v,
  onPromote: m,
  onUndo: L,
  onDiscard: F
}) {
  const D = Math.max(0, e.findIndex((_) => _.id === r)), C = e[D], A = e.find((_) => _.id === n), x = A ? i ? `${A.label} is in production` : `Production serves ${A.label}` : "No version is in production", $ = I(null), P = I(null), B = mt(2, ht, ([_, k]) => {
    $.current && ($.current.style.transform = _ || k ? `translate(${_}px, ${k}px)` : "");
  });
  return ce(() => {
    const _ = $.current;
    if (!_) {
      P.current = null;
      return;
    }
    const [k, H] = B.value, R = _.getBoundingClientRect(), O = { id: n, x: R.left - k, y: R.top - H }, y = P.current;
    P.current = O, !(!y || y.id === O.id || h) && (B.set([y.x - O.x + k, y.y - O.y + H], !1), B.set([0, 0], !0));
  }, [n, h]), /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t("div", { ref: d, className: s.versionList, role: "radiogroup", "aria-label": "Pick a version to open, compare or promote", children: e.map((_, k) => /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": k === D,
        tabIndex: k === D ? 0 : -1,
        className: s.versionRow,
        "data-on": k === D || void 0,
        onClick: () => g(_.id),
        onKeyDown: (H) => wr(H, e, D, (R) => g(R.id)),
        children: [
          /* @__PURE__ */ t("span", { className: s.avatar, role: "img", "aria-label": _.author.name, children: _.author.avatar ? /* @__PURE__ */ t("img", { alt: "", src: _.author.avatar, decoding: "async" }) : yr(_.author.name) }),
          /* @__PURE__ */ l("span", { className: s.versionText, children: [
            /* @__PURE__ */ t("span", { className: s.versionMessage, children: _.message }),
            /* @__PURE__ */ l("span", { className: s.versionMeta, children: [
              /* @__PURE__ */ l("span", { className: s.versionMetaText, children: [
                /* @__PURE__ */ t("span", { className: s.versionLabel, children: _.label }),
                " · ",
                _.author.name,
                " · ",
                hn(_.createdAt, f)
              ] }),
              /* @__PURE__ */ l("span", { className: s.versionSlot, children: [
                _.status === "draft" && /* @__PURE__ */ t("span", { className: s.draftMarker, children: "Draft" }),
                _.id === n && /* @__PURE__ */ l("span", { ref: $, className: s.prodMarker, children: [
                  /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  "Production"
                ] })
              ] })
            ] })
          ] })
        ]
      },
      _.id
    )) }),
    /* @__PURE__ */ l("div", { className: s.menuActions, children: [
      /* @__PURE__ */ l(Z, { variant: "ghost", size: "sm", className: s.menuAction, disabled: C.id === o, onClick: u, children: [
        /* @__PURE__ */ t(an, {}),
        "Open ",
        C.label
      ] }),
      /* @__PURE__ */ l(Z, { variant: "ghost", size: "sm", className: s.menuAction, disabled: C.id === o, onClick: v, children: [
        /* @__PURE__ */ t(tn, {}),
        "Compare with ",
        C.label
      ] }),
      m && /* @__PURE__ */ l(
        Z,
        {
          variant: "ghost",
          size: "sm",
          className: s.menuAction,
          disabled: C.id === n || C.status === "draft",
          onClick: m,
          children: [
            /* @__PURE__ */ t(nn, {}),
            "Promote to production"
          ]
        }
      ),
      F && /* @__PURE__ */ l(Z, { variant: "ghost-danger", size: "sm", className: s.menuAction, onClick: F, children: [
        /* @__PURE__ */ t(on, {}),
        "Discard draft"
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: s.menuStatus, role: "status", children: [
      /* @__PURE__ */ t(le, { value: x, reduced: h, children: x }),
      i && /* @__PURE__ */ t("span", { className: s.menuUndo, children: /* @__PURE__ */ t(Z, { variant: "secondary", size: "xs", onClick: L, children: "Undo" }) })
    ] })
  ] });
}
const re = "​", Nr = /\{\{[A-Za-z_][\w.-]*\}\}$/, xr = /^\{\{[A-Za-z_][\w.-]*\}\}/, kr = /\{\{\s*([A-Za-z_][\w.-]*)?$/, Cr = 600, Be = (e) => e instanceof HTMLElement && e.dataset.var !== void 0;
function _e(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "").length : Be(e) ? e.dataset.var.length + 4 : e.nodeName === "BR" ? 1 : [...e.childNodes].reduce((o, n) => o + _e(n), 0);
}
function gt(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "") : Be(e) ? `{{${e.dataset.var}}}` : e.nodeName === "BR" ? `
` : [...e.childNodes].map(gt).join("");
}
function Pe(e, o, n) {
  if (o === e) return [...e.childNodes].slice(0, n).reduce((i, f) => i + _e(f), 0);
  let r = 0;
  for (const i of e.childNodes) {
    if (i === o || i.contains(o))
      return i.nodeType === Node.TEXT_NODE ? r + i.data.slice(0, n).replaceAll(re, "").length : Be(i) ? r + _e(i) : r + Pe(i, o, n);
    r += _e(i);
  }
  return r;
}
function Sr(e, o) {
  let n = o;
  for (const r of e.childNodes) {
    const i = _e(r);
    if (r.nodeType === Node.TEXT_NODE && n <= i) {
      const f = r.data;
      let h = 0, d = 0;
      for (; d < f.length && (h < n || f[d] === re); )
        f[d] !== re && h++, d++;
      return [r, d];
    }
    if (r.nodeType !== Node.TEXT_NODE && n < i) return [e, [...e.childNodes].indexOf(r) + 1];
    n -= i;
  }
  return [e, e.childNodes.length];
}
function tt(e, o) {
  const n = vt(o), r = [];
  n.forEach((d, g) => {
    if (d.kind === "text") return r.push(d.text);
    const u = n[g - 1], v = n[g + 1];
    (!u || u.kind === "var" || u.text.endsWith(`
`)) && r.push(re), r.push({ name: d.name }), (!v || v.kind === "text" && v.text.startsWith(`
`)) && r.push(re);
  }), o.endsWith(`
`) && r.push(re);
  const i = document.createDocumentFragment();
  let f = "";
  const h = () => {
    f && i.append(f), f = "";
  };
  for (const d of r) {
    if (typeof d == "string") {
      f += d;
      continue;
    }
    h();
    const g = document.createElement("span");
    g.contentEditable = "false", g.dataset.var = d.name, g.className = s.varChip, g.textContent = d.name, i.append(g);
  }
  h(), e.replaceChildren(i), e.dataset.empty = String(o === "");
}
function Dr({
  value: e,
  onChange: o,
  variables: n,
  toneOf: r,
  label: i,
  missing: f,
  activeVariable: h = null,
  flash: d = null,
  onChipClick: g,
  onSubmit: u,
  placeholder: v,
  readOnly: m = !1,
  className: L,
  onKeyDown: F,
  ...D
}) {
  const C = lt(), A = ct(), x = I(null), $ = I(e), [P] = U(() => Yt(
    { value: e, caret: 0 },
    { limit: 200, groupDelay: Cr }
  )), B = I(null), [_, k] = U(null), H = I({ onChange: o, variables: n, toneOf: r, missing: f, activeVariable: h });
  H.current = { onChange: o, variables: n, toneOf: r, missing: f, activeVariable: h };
  const R = () => {
    const { toneOf: a, missing: p, activeVariable: S } = H.current;
    for (const N of x.current?.querySelectorAll("[data-var]") ?? []) {
      const z = N.dataset.var;
      N.dataset.tone = String(a(z)), N.toggleAttribute("data-missing", !!p?.includes(z)), N.toggleAttribute("data-active", S === z);
    }
  }, O = () => {
    const a = x.current, p = getSelection();
    if (!a || !p?.rangeCount || !a.contains(p.anchorNode)) return [$.current.length, $.current.length];
    const S = Pe(a, p.anchorNode, p.anchorOffset), N = Pe(a, p.focusNode, p.focusOffset);
    return [Math.min(S, N), Math.max(S, N)];
  }, y = (a) => {
    const p = x.current;
    if (!p || document.activeElement !== p) return;
    const [S, N] = Sr(p, a);
    getSelection()?.setBaseAndExtent(S, N, S, N);
  }, W = () => {
    const a = x.current;
    if (!a || document.activeElement !== a) return k(null);
    const [p, S] = O(), N = p === S ? $.current.slice(0, p).match(kr) : null;
    if (!N || B.current === N.index) return k(null);
    B.current = null;
    const z = N[1] ?? "", ee = H.current.variables, Y = ee.filter((b) => b.toLowerCase().startsWith(z.toLowerCase())).map((b) => ({ name: b }));
    if (z && !ee.includes(z) && Y.push({ name: z, add: !0 }), !Y.length) return k(null);
    const T = getSelection().getRangeAt(0), w = T.getClientRects()[0] ?? T.getBoundingClientRect();
    k((b) => ({ from: N.index, items: Y, active: b && b.from === N.index ? Math.min(b.active, Y.length - 1) : 0, x: w.left - 10, y: w.bottom + 6 }));
  }, se = (a, p, S, N) => {
    P.current.caret = N;
    const z = { value: Xe(a), caret: Xe(a.slice(0, p)).length };
    P.record(z, S ? "type" : void 0), ue(z.value, z.caret);
  }, ue = (a, p) => {
    $.current = a, x.current && tt(x.current, a), R(), y(p), H.current.onChange(a), W();
  }, pe = (a) => {
    P.current.caret = O()[0];
    const p = P[a]();
    p && ue(p.value, p.caret);
  }, he = () => pe("undo"), ie = () => pe("redo"), j = (a, p = !1) => {
    const [S, N] = O(), z = $.current;
    se(z.slice(0, S) + a + z.slice(N), S + a.length, p, S);
  }, V = (a, p, S) => {
    if (a === p) return;
    const N = $.current;
    se(N.slice(0, a) + N.slice(p), a, !1, S);
  }, ye = () => {
    const [a, p] = O();
    if (a !== p) return V(a, p, a);
    const S = $.current.slice(0, a).match(/(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?\s*$/);
    V(a - S[0].length, a, a);
  }, be = (a) => {
    if (!_) return;
    const [p] = O(), S = $.current, N = `{{${a}}}`;
    se(S.slice(0, _.from) + N + S.slice(p), _.from + N.length, !1, p), k(null);
  };
  ce(() => {
    if (e === $.current && x.current?.dataset.empty !== void 0) return;
    const a = Math.min(O()[0], e.length);
    P.reset({ value: e, caret: a }), $.current = e, x.current && tt(x.current, e), R(), y(a);
  }, [P, e]), ce(R, [f, h, r]), oe(() => {
    if (d)
      for (const a of x.current?.querySelectorAll(`[data-var="${CSS.escape(d.name)}"]`) ?? [])
        a.removeAttribute("data-flash"), a.offsetWidth, a.setAttribute("data-flash", "");
  }, [d?.at]), oe(() => {
    const a = x.current;
    if (!a) return;
    const p = (T) => {
      const [w, b] = O(), q = $.current, ae = w === b;
      switch (T.inputType) {
        case "insertText":
        case "insertReplacementText":
        case "insertFromPaste":
        case "insertFromDrop":
        case "insertFromYank": {
          T.preventDefault();
          const M = (T.data ?? T.dataTransfer?.getData("text/plain") ?? "").replace(/\r\n?/g, `
`);
          M && j(M, T.inputType === "insertText");
          return;
        }
        case "insertParagraph":
        case "insertLineBreak":
          return T.preventDefault(), j(`
`);
        case "deleteContentBackward": {
          if (T.preventDefault(), !ae) return V(w, b, w);
          const M = q.slice(0, w).match(Nr), me = M ? M[0].length : q.codePointAt(w - 2) > 65535 ? 2 : 1;
          return V(Math.max(0, w - me), w, w);
        }
        case "deleteContentForward": {
          if (T.preventDefault(), !ae) return V(w, b, w);
          const M = q.slice(b).match(xr), me = M ? M[0].length : (q.codePointAt(b) ?? 0) > 65535 ? 2 : 1;
          return V(b, Math.min(q.length, b + me), b);
        }
        case "deleteWordBackward":
          return T.preventDefault(), ye();
        case "deleteWordForward": {
          if (T.preventDefault(), !ae) return V(w, b, w);
          const M = q.slice(b).match(/^\s*(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?/);
          return V(b, b + M[0].length, b);
        }
        case "deleteSoftLineBackward":
        case "deleteHardLineBackward": {
          if (T.preventDefault(), !ae) return V(w, b, w);
          const M = q.lastIndexOf(`
`, w - 1) + 1;
          return V(M === w ? Math.max(0, w - 1) : M, w, w);
        }
        case "deleteSoftLineForward":
        case "deleteHardLineForward": {
          if (T.preventDefault(), !ae) return V(w, b, w);
          const M = q.indexOf(`
`, b);
          return V(b, M < 0 ? q.length : M === b ? b + 1 : M, b);
        }
        case "deleteByCut":
        case "deleteByDrag":
        case "deleteContent":
          return T.preventDefault(), V(w, b, w);
        case "historyUndo":
          return T.preventDefault(), he();
        case "historyRedo":
          return T.preventDefault(), ie();
        case "insertCompositionText":
          return;
        default:
          T.preventDefault();
      }
    }, S = (T) => {
      if (Se(T)) return;
      const w = gt(a);
      if (w === $.current) return;
      const b = O()[0];
      se(w, b, !0, b);
    }, N = () => S(new InputEvent("input")), z = (T) => {
      const [w, b] = O();
      w !== b && (T.preventDefault(), T.clipboardData?.setData("text/plain", $.current.slice(w, b)), T.type === "cut" && V(w, b, w));
    }, ee = (T) => {
      T.preventDefault();
      const w = T.clipboardData?.getData("text/plain").replace(/\r\n?/g, `
`);
      w && j(w);
    }, Y = () => {
      document.activeElement === a && W();
    };
    return a.addEventListener("beforeinput", p), a.addEventListener("input", S), a.addEventListener("compositionend", N), a.addEventListener("copy", z), a.addEventListener("cut", z), a.addEventListener("paste", ee), document.addEventListener("selectionchange", Y), () => {
      a.removeEventListener("beforeinput", p), a.removeEventListener("input", S), a.removeEventListener("compositionend", N), a.removeEventListener("copy", z), a.removeEventListener("cut", z), a.removeEventListener("paste", ee), document.removeEventListener("selectionchange", Y);
    };
  }, []);
  const Te = (a) => {
    if (F?.(a), a.defaultPrevented || Se(a)) return;
    const p = a.metaKey || a.ctrlKey;
    if (m) {
      p && a.key === "Enter" && (a.preventDefault(), a.stopPropagation(), u?.());
      return;
    }
    if (_ && !p) {
      const S = _.items.length;
      if (a.key === "ArrowDown" || a.key === "ArrowUp") {
        a.preventDefault();
        const N = (_.active + (a.key === "ArrowDown" ? 1 : S - 1)) % S;
        return k({ ..._, active: N });
      }
      if (a.key === "Enter" || a.key === "Tab")
        return a.preventDefault(), be(_.items[_.active].name);
      if (a.key === "Escape")
        return a.preventDefault(), a.stopPropagation(), B.current = _.from, k(null);
    }
    if (a.key === "Backspace" && a.ctrlKey && !a.metaKey)
      return a.preventDefault(), ye();
    if (p && a.key === "Enter")
      return a.preventDefault(), a.stopPropagation(), u?.();
    if (p && a.key.toLowerCase() === "z")
      return a.preventDefault(), a.shiftKey ? ie() : he();
    a.ctrlKey && a.key.toLowerCase() === "y" && (a.preventDefault(), ie());
  }, X = _ !== null;
  return /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        ref: x,
        className: de(s.editable, L),
        contentEditable: !m,
        role: "textbox",
        "aria-multiline": "true",
        "aria-readonly": m || void 0,
        "aria-label": i,
        "aria-autocomplete": "list",
        "aria-controls": X ? A : void 0,
        "aria-activedescendant": X ? `${A}-${_.active}` : void 0,
        tabIndex: 0,
        spellCheck: !1,
        "data-placeholder": v,
        onKeyDown: Te,
        onBlur: () => k(null),
        onClick: (a) => {
          const p = a.target.closest?.("[data-var]");
          p instanceof HTMLElement && p.dataset.var && g?.(p.dataset.var);
        },
        ...D
      }
    ),
    X && dt(
      /* @__PURE__ */ t("div", { ...C, className: de(s.layer, s.suggest), style: { ...C.style, top: _.y, left: _.x }, children: /* @__PURE__ */ t("ul", { id: A, role: "listbox", "aria-label": "Variables", className: s.suggestList, children: _.items.map(({ name: a, add: p }, S) => /* @__PURE__ */ l(
        "li",
        {
          id: `${A}-${S}`,
          role: "option",
          "aria-selected": S === _.active,
          className: s.suggestOption,
          "data-tone": p ? void 0 : r(a),
          onMouseDown: (N) => N.preventDefault(),
          onMouseMove: () => S !== _.active && k({ ..._, active: S }),
          onClick: () => be(a),
          children: [
            p ? /* @__PURE__ */ t(sn, { className: s.suggestIcon }) : /* @__PURE__ */ t("span", { className: s.suggestDot, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: s.suggestName, children: p ? /* @__PURE__ */ l(ne, { children: [
              "Add ",
              /* @__PURE__ */ t("span", { className: s.suggestNew, children: a })
            ] }) : a })
          ]
        },
        p ? `+${a}` : a
      )) }) }),
      document.body
    )
  ] });
}
const nt = 0.04, st = /\n[^\S\n]*\n/;
class Tr {
  text = "";
  ended = !1;
  shown = 0;
  paragraph = null;
  /** Up to `n` whole words after what is shown, stopping at a blank line. */
  next(o) {
    const n = this.text, r = /^\s*/.exec(n.slice(this.shown))[0], i = this.shown > 0 && st.test(r), f = this.shown === 0 || i ? this.shown + r.length : this.shown, h = /(\S+)(\s*)/g;
    h.lastIndex = this.shown + r.length;
    let d = -1;
    for (let g = 0; g < o; g++) {
      const u = h.exec(n);
      if (!u) break;
      const v = u.index + u[1].length, m = !this.ended && u.index + u[0].length === n.length;
      if (m && !u[2]) break;
      const L = st.test(u[2]) || m && u[2].includes(`
`);
      if (d = L ? v : u.index + u[0].length, L) break;
    }
    return d < 0 ? null : { text: n.slice(f, d), fresh: i, end: d };
  }
  backlog() {
    return this.text.slice(this.shown).match(/\S+/g)?.length ?? 0;
  }
}
const rt = (e) => typeof e == "string" || Symbol.asyncIterator in e;
function Er(e, o) {
  const [n, r] = U(null), i = I(0), f = I(null), h = I(null), d = (m) => {
    h.current = m, r(m);
  }, g = () => {
    const m = f.current;
    m && (m.abort.abort(), m.ticker.stop(), f.current = null);
  };
  return oe(() => g, []), { run: n, start: (m) => {
    g();
    const L = ++i.current, F = new AbortController(), D = new Tr();
    let C;
    e.current?.replaceChildren();
    const A = { id: L, status: "thinking", caseLabel: m.caseLabel, text: "" };
    d(A), o(m.caseLabel ? `Running ${m.caseLabel}` : "Running the prompt");
    const x = (k) => {
      g(), d({ ...A, status: "error", error: k }), o(`Run failed. ${k}`);
    }, $ = () => {
      g(), d({ ...A, status: "done", text: D.text.trim(), stats: C }), o(C ? `Reply ready, ${C.inputTokens + C.outputTokens} tokens` : "Reply ready");
    };
    let P = 0;
    const B = (k) => {
      if (P += k, P < nt) return !0;
      P %= nt;
      const H = D.backlog(), R = 3 + Math.floor(Math.random() * 4) + Math.max(0, Math.floor((H - 12) / 4)), O = D.next(R);
      if (!O)
        return D.ended ? ($(), !1) : !0;
      const y = e.current;
      if (y && O.text) {
        (!D.paragraph || O.fresh) && (D.paragraph = document.createElement("p"), D.paragraph.className = s.replyParagraph, y.append(D.paragraph));
        const W = document.createElement("span");
        W.className = s.chunk, W.textContent = O.text, D.paragraph.append(W);
      }
      return D.shown = O.end, h.current?.id === L && h.current.status === "thinking" && d({ ...A, status: "streaming" }), !0;
    }, _ = new it(B);
    f.current = { abort: F, ticker: _, stream: D }, _.kick(), (async () => {
      try {
        const k = await m.onRun(m.request, F.signal), H = rt(k) ? k : k.text;
        if (typeof H == "string") D.text = H;
        else
          for await (const R of H) {
            if (F.signal.aborted) return;
            D.text += R;
          }
        if (!rt(k) && k.stats && (C = await k.stats), F.signal.aborted) return;
        D.ended = !0;
      } catch (k) {
        if (F.signal.aborted) return;
        x(k instanceof Error ? k.message : String(k));
      }
    })();
  }, stop: () => {
    const m = f.current, L = h.current;
    if (!m || !L || L.status !== "thinking" && L.status !== "streaming") return;
    const F = m.stream.text.slice(0, m.stream.shown).trim();
    g(), d({ ...L, status: "stopped", text: F }), o("Run stopped");
  } };
}
const at = [
  { id: "system", tab: "System", label: "System prompt", placeholder: "Describe how the model should behave" },
  { id: "user", tab: "User", label: "User prompt", placeholder: "Write the message, with {{variables}}" }
], Lr = 28, Ar = { unsaved: "Unsaved changes", saving: "Saving", saved: "Saved", error: "Not saved" };
function Ie({ text: e, toneOf: o }) {
  return /* @__PURE__ */ t(ne, { children: vt(e).map(
    (n, r) => n.kind === "text" ? /* @__PURE__ */ t(Ot, { children: n.text }, r) : /* @__PURE__ */ t("span", { className: s.varChip, "data-tone": o(n.name), "data-static": "", children: n.name }, r)
  ) });
}
function Mr({ run: e, toneOf: o }) {
  if (e.kind === "same") return /* @__PURE__ */ t(Ie, { text: e.text, toneOf: o });
  const n = e.kind === "add", r = e.text.match(/^(\{\{[A-Za-z_][\w.-]*\}\}|\S+)/)?.[0] ?? "";
  return /* @__PURE__ */ l(n ? "ins" : "del", { className: n ? s.added : s.removed, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: n ? "Added: " : "Removed: " }),
    /* @__PURE__ */ l("span", { className: s.diffLead, children: [
      /* @__PURE__ */ t("span", { className: s.diffSign, "aria-hidden": "true", children: n ? "+" : "−" }),
      /* @__PURE__ */ t(Ie, { text: r, toneOf: o })
    ] }),
    /* @__PURE__ */ t(Ie, { text: e.text.slice(r.length), toneOf: o })
  ] });
}
function $r({ text: e, disabled: o }) {
  const [n, r] = U(!1);
  return oe(() => {
    if (!n) return;
    const i = setTimeout(() => r(!1), 1400);
    return () => clearTimeout(i);
  }, [n]), /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t(
      zt,
      {
        variant: "ghost",
        size: "sm",
        "aria-label": "Copy reply",
        "data-copy-state": n ? "copied" : "idle",
        disabled: o,
        onClick: () => navigator.clipboard?.writeText(e).then(() => r(!0), () => {
        }),
        children: n ? /* @__PURE__ */ t(pt, { width: 16, height: 16 }, "done") : /* @__PURE__ */ t(rn, { width: 16, height: 16 }, "copy")
      }
    ),
    /* @__PURE__ */ t("span", { className: s.srOnly, role: "status", "aria-live": "polite", children: n ? "Copy reply: Copied" : "" })
  ] });
}
const Rr = {
  thinking: { label: "Thinking", shimmer: !0 },
  streaming: { label: "Writing", shimmer: !0 },
  done: { label: "Reply", icon: /* @__PURE__ */ t(pt, { className: s.statusIcon }) },
  stopped: { label: "Stopped", icon: /* @__PURE__ */ t(ut, { className: s.statusIcon }) },
  error: { label: "Run failed", icon: /* @__PURE__ */ t(en, { className: s.statusIcon }) }
}, ot = (e) => e.toLocaleString("en-US");
function Ir({ latencyMs: e, inputTokens: o, outputTokens: n, cachedTokens: r, costUsd: i }) {
  return [
    un(e),
    `${ot(o + n)} tokens`,
    r ? `${ot(r)} cached` : "",
    i === null ? "unpriced" : dn(i)
  ].filter(Boolean).join(" · ");
}
function ea({
  name: e,
  versions: o,
  productionId: n,
  onRun: r,
  versionId: i,
  defaultVersionId: f,
  onVersionIdChange: h,
  testCases: d = Pr,
  variables: g,
  modelPicker: u,
  saveState: v,
  countTokens: m,
  now: L,
  onTemplateChange: F,
  onStartDraft: D,
  onPublish: C,
  onDiscardDraft: A,
  onPromote: x,
  className: $
}) {
  const P = ct(), B = Vt(), _ = L !== void 0 ? new Date(L).getTime() : Date.now(), [k, H] = U(f ?? null), R = o.find((c) => c.status === "draft"), O = i ?? k, y = o.find((c) => c.id === O) ?? R ?? o.find((c) => c.id === n) ?? o[0], W = y.status === "draft", se = (c) => {
    i === void 0 && H(c), h?.(c);
  }, [ue, pe] = U(!1);
  oe(() => {
    !ue || !R || (pe(!1), se(R.id));
  }, [ue, R]);
  const [he, ie] = U(() => ({ id: y.id, text: { system: y.system, user: y.user } }));
  let j = he.text;
  if (he.id !== y.id) {
    const c = { id: y.id, text: { system: y.system, user: y.user } };
    ie(c), j = c.text;
  }
  const [V, ye] = U("system"), [be, Te] = U(d[0]?.id ?? ""), [X, a] = U(() => ({ ...d[0]?.values })), [p, S] = U(null), [N, z] = U(() => (o.find((c) => c.id !== y.id) ?? y).id), [ee, Y] = U(null), [T, w] = U(null), [b, q] = U({ message: "", activate: !0, pending: !1 }), [ae, M] = U(""), [me, Fe] = U(null), [_t, wt] = U(null), fe = I(null), Oe = I(null), ze = I(null), Ve = I(null), Ke = I(null), { run: K, start: yt, stop: bt } = Er(Ke, M), ve = d.find((c) => c.id === be) ?? d[0], He = g ?? Ye(y.system, y.user), Ue = Ye(j.system, j.user), Ee = [...He, ...Ue.filter((c) => !He.includes(c))], Le = (c) => Math.max(0, Ee.indexOf(c)) % 4 + 1, je = Ee.filter((c) => Ue.includes(c)), Nt = je.filter((c) => !X[c]), xt = (c) => Math.max((X[c] ?? "").length, ...d.map((E) => (E.values[c] ?? "").length)) > Lr, G = ee ? o.find((c) => c.id === ee) : void 0, ge = G ? fn(G[V], j[V]) : null, te = K?.status === "thinking" || K?.status === "streaming", Ne = (c) => o.find((E) => E.id === c)?.label ?? "", kt = (c, E) => {
    if (!W || j[c] === E) return;
    const Q = { ...j, [c]: E };
    ie({ id: y.id, text: Q }), F?.(Q, y.id);
  }, xe = () => {
    const c = { system: $e(j.system, X), user: $e(j.user, X) };
    yt({
      request: { template: j, rendered: c, values: { ...X }, versionId: y.id, testCaseId: ve?.id },
      caseLabel: ve?.label ?? "",
      onRun: r
    });
  }, Ct = (c) => {
    const E = d.find((Q) => Q.id === c);
    E && (Te(c), a({ ...E.values }), M(`${E.label} test case loaded`));
  }, St = () => {
    Y(null), se(N), w(null), M(`${Ne(N)} opened`), fe.current?.focus();
  }, Dt = () => {
    Y(N), w(null), M(`Comparing ${Ne(N)} with ${y.label}`), fe.current?.focus();
  }, We = () => {
    Y(null), M("Back to editing");
  }, Tt = () => {
    const c = n;
    S(c ? { from: c, to: N } : null), x?.(N, c), M(`${Ne(N)} promoted to production.${c ? " Undo is available." : ""}`);
  }, Et = () => {
    p && (S(null), x?.(p.from, p.to), M(`Promotion undone. Production serves ${Ne(p.from)}.`));
  }, Lt = () => {
    if (R) {
      se(R.id), M(`${R.label} opened`);
      return;
    }
    pe(!0), D?.(y.id), M(`Starting a draft from ${y.label}`);
  }, At = async () => {
    w(null), fe.current?.focus(), await A?.({ ...y, ...j }), M(`${y.label} discarded`);
  }, Mt = () => {
    q({ message: y.message, activate: !0, pending: !1 }), w((c) => c === "publish" ? null : "publish");
  }, $t = async () => {
    if (!C || b.pending) return;
    const c = { message: b.message.trim(), activate: b.activate };
    q((E) => ({ ...E, pending: !0 }));
    try {
      await C({ ...y, ...j }, c), w(null), M(`${y.label} published${c.activate ? " and promoted to production" : ""}`);
    } catch {
      M(`${y.label} was not published`);
    } finally {
      q((E) => ({ ...E, pending: !1 }));
    }
  }, Rt = (c) => document.getElementById(`${P}-field-${c}`)?.focus(), It = (c) => {
    Se(c) || (Ft(c, "enter") ? (c.preventDefault(), xe()) : c.key === "Escape" && ee && (c.preventDefault(), We()));
  }, Ae = n === y.id, ke = Ae ? "Production" : W ? "Draft" : y.id === o[0].id ? "Latest" : "", qe = m?.($e(j[V], X)), Ce = K ? Rr[K.status] : null, Ze = !!K && (K.status === "done" || K.status === "stopped") && K.text.length > 0, Me = K?.status === "done" && K.stats ? Ir(K.stats) : null;
  return /* @__PURE__ */ l("div", { className: de(s.root, $), children: [
    /* @__PURE__ */ l("section", { className: s.card, "aria-label": `${e} prompt`, onKeyDown: It, children: [
      /* @__PURE__ */ l("header", { className: s.header, children: [
        /* @__PURE__ */ l("div", { className: s.titleGroup, children: [
          /* @__PURE__ */ t("h2", { className: s.title, children: e }),
          /* @__PURE__ */ l(
            Z,
            {
              ref: fe,
              variant: "secondary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": T === "version",
              "data-state": T === "version" ? "open" : "closed",
              "aria-label": `Version ${y.label}${Ae ? ", in production" : W ? ", draft" : ""}. Open versions`,
              className: s.chip,
              onClick: () => w((c) => c === "version" ? null : "version"),
              children: [
                /* @__PURE__ */ t("span", { className: s.chipVersion, children: y.label }),
                ke && /* @__PURE__ */ l(le, { value: ke, className: s.chipState, reduced: B, children: [
                  Ae && /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  ke === "Draft" && /* @__PURE__ */ t("span", { className: s.draftDot, "aria-hidden": "true" }),
                  ke
                ] }),
                /* @__PURE__ */ t(Jt, { className: s.chevron })
              ]
            }
          ),
          W && v && /* @__PURE__ */ t("span", { className: s.saveState, "data-state": v, role: "status", children: /* @__PURE__ */ t(le, { value: v, reduced: B, children: Ar[v] }) })
        ] }),
        /* @__PURE__ */ l("div", { className: s.headerEnd, children: [
          W && C && /* @__PURE__ */ t(
            Z,
            {
              ref: Oe,
              variant: "primary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": T === "publish",
              onClick: Mt,
              children: "Publish"
            }
          ),
          u
        ] })
      ] }),
      /* @__PURE__ */ l(Ut, { value: V, onValueChange: (c) => ye(c), className: s.editor, children: [
        /* @__PURE__ */ l("div", { className: s.editorBar, children: [
          /* @__PURE__ */ t(jt, { "aria-label": "Prompt part", children: at.map((c) => {
            const E = !!G && G[c.id] !== j[c.id];
            return /* @__PURE__ */ l(Wt, { value: c.id, children: [
              c.tab,
              E && /* @__PURE__ */ l(ne, { children: [
                /* @__PURE__ */ t("span", { className: s.tabDot, "aria-hidden": "true" }),
                /* @__PURE__ */ t("span", { className: s.srOnly, children: ", changed" })
              ] })
            ] }, c.id);
          }) }),
          /* @__PURE__ */ t("div", { className: s.corner, children: ge ? /* @__PURE__ */ l("div", { className: s.cornerItem, children: [
            /* @__PURE__ */ l("span", { className: s.diffStats, children: [
              /* @__PURE__ */ l("span", { className: s.statAdd, children: [
                /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "+" }),
                ge.added,
                /* @__PURE__ */ t("span", { className: s.srOnly, children: " words added" })
              ] }),
              /* @__PURE__ */ l("span", { className: s.statRemove, children: [
                /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "−" }),
                ge.removed,
                /* @__PURE__ */ t("span", { className: s.srOnly, children: " words removed" })
              ] })
            ] }),
            /* @__PURE__ */ t(Z, { variant: "secondary", size: "xs", onClick: We, children: "Back to editing" })
          ] }, "diff") : qe !== void 0 && /* @__PURE__ */ t("div", { className: s.cornerItem, children: /* @__PURE__ */ l("span", { className: s.tokens, children: [
            /* @__PURE__ */ t(_r, { value: qe }),
            /* @__PURE__ */ t("span", { children: "tokens" })
          ] }) }, "tokens") })
        ] }),
        /* @__PURE__ */ t(Re, { reduced: B, children: /* @__PURE__ */ l("div", { className: s.editorStack, children: [
          at.map((c) => {
            const E = !!G || V !== c.id;
            return /* @__PURE__ */ t(qt, { value: c.id, forceMount: !0, tabIndex: -1, className: s.pane, "data-hidden": E || void 0, inert: E, children: /* @__PURE__ */ t(
              Dr,
              {
                value: j[c.id],
                onChange: (Q) => kt(c.id, Q),
                variables: Ee,
                toneOf: Le,
                label: c.label,
                missing: Nt,
                activeVariable: me,
                flash: _t,
                onChipClick: Rt,
                onSubmit: xe,
                placeholder: c.placeholder,
                readOnly: E || !W,
                "aria-describedby": `${P}-hint`,
                tabIndex: E ? -1 : 0
              }
            ) }, c.id);
          }),
          G && ge && /* @__PURE__ */ t("div", { className: s.diffPane, role: "region", "aria-label": `Changes from ${G.label} to ${y.label}, ${V} prompt`, children: /* @__PURE__ */ t("div", { className: s.diffText, children: ge.runs.map((c, E) => /* @__PURE__ */ t(Mr, { run: c, toneOf: Le }, E)) }) })
        ] }) }),
        /* @__PURE__ */ t("div", { className: s.hint, id: `${P}-hint`, children: !G && !W ? (
          // The read-only note wraps on narrow cards, so it stays out of the one-line Swap.
          /* @__PURE__ */ l("span", { className: s.readOnly, children: [
            y.label,
            " is published and read-only.",
            (R || D) && /* @__PURE__ */ l(Z, { variant: "secondary", size: "xs", onClick: Lt, children: [
              /* @__PURE__ */ t(cn, { width: 13, height: 13 }),
              R ? `Open draft ${R.label}` : "Edit as new draft"
            ] })
          ] })
        ) : /* @__PURE__ */ t(le, { value: G ? `compare-${G.id}` : "edit", reduced: B, children: G ? /* @__PURE__ */ l(ne, { children: [
          /* @__PURE__ */ l("span", { className: s.hintVersions, children: [
            G.label,
            " to ",
            y.label
          ] }),
          /* @__PURE__ */ t("span", { className: s.legendAdd, children: "+ added" }),
          /* @__PURE__ */ t("span", { className: s.legendRemove, children: "− removed" })
        ] }) : /* @__PURE__ */ l(ne, { children: [
          "Type ",
          /* @__PURE__ */ t("span", { className: s.hintKey, children: "{{" }),
          " to add a variable"
        ] }) }) })
      ] }),
      /* @__PURE__ */ l("div", { className: s.vars, children: [
        /* @__PURE__ */ t(Re, { reduced: B, children: /* @__PURE__ */ t("div", { className: s.fields, children: je.map((c) => /* @__PURE__ */ t("div", { className: s.field, "data-tone": Le(c), "data-wide": xt(c) || void 0, children: /* @__PURE__ */ t(
          Ge,
          {
            id: `${P}-field-${c}`,
            label: /* @__PURE__ */ l("span", { className: s.fieldLabel, children: [
              /* @__PURE__ */ t("span", { className: s.fieldDot, "aria-hidden": "true" }),
              c
            ] }),
            size: "sm",
            className: s.input,
            spellCheck: !1,
            autoComplete: "off",
            placeholder: "Empty",
            value: X[c] ?? "",
            onChange: (E) => {
              const Q = E.target.value;
              a((Pt) => ({ ...Pt, [c]: Q })), wt({ name: c, at: performance.now() });
            },
            onFocus: () => Fe(c),
            onBlur: () => Fe((E) => E === c ? null : E)
          }
        ) }, c)) }) }),
        /* @__PURE__ */ l("div", { className: s.runRow, children: [
          d.length > 0 ? /* @__PURE__ */ t(
            Kt,
            {
              label: "Test case",
              size: "sm",
              options: d.map((c) => ({ value: c.id, label: c.label })),
              value: ve?.id ?? "",
              onValueChange: Ct,
              className: s.cases
            }
          ) : /* @__PURE__ */ t("span", {}),
          /* @__PURE__ */ l(
            Z,
            {
              variant: "primary",
              size: "sm",
              className: s.run,
              "aria-label": te ? "Stop run" : "Run prompt",
              "aria-keyshortcuts": "Meta+Enter Control+Enter",
              "data-running": te || void 0,
              onClick: te ? bt : xe,
              children: [
                /* @__PURE__ */ l("span", { className: s.runIcon, "aria-hidden": "true", children: [
                  /* @__PURE__ */ t(Qt, { "data-on": !te || void 0 }),
                  /* @__PURE__ */ t(ut, { "data-on": te || void 0 })
                ] }),
                /* @__PURE__ */ l("span", { className: s.runLabel, "aria-hidden": "true", children: [
                  /* @__PURE__ */ t("span", { "data-on": !te || void 0, children: "Run" }),
                  /* @__PURE__ */ t("span", { "data-on": te || void 0, children: "Stop" })
                ] }),
                /* @__PURE__ */ t("span", { className: s.runKeys, "aria-hidden": "true", children: "⌘↵" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t(Re, { className: s.outputFrame, hold: te, reduced: B, children: /* @__PURE__ */ t("div", { className: s.output, "data-state": K?.status ?? "idle", children: !K || !Ce ? /* @__PURE__ */ t("div", { className: s.outputIdle, children: ve ? /* @__PURE__ */ l("span", { children: [
        "Run ",
        /* @__PURE__ */ t("span", { className: s.idleCase, children: ve.label }),
        " to see the reply here."
      ] }) : /* @__PURE__ */ t("span", { children: "Run the prompt to see the reply here." }) }) : /* @__PURE__ */ l(ne, { children: [
        /* @__PURE__ */ l("div", { className: s.outputHead, children: [
          /* @__PURE__ */ t(le, { value: `${K.status}:${K.caseLabel}`, className: s.outputStatus, reduced: B, children: /* @__PURE__ */ l("span", { className: s.outputStatusInner, "data-status": K.status, children: [
            Ce.icon,
            /* @__PURE__ */ t("span", { className: Ce.shimmer ? s.shimmer : void 0, children: Ce.label }),
            K.caseLabel && /* @__PURE__ */ t("span", { className: s.outputCase, children: K.caseLabel })
          ] }) }),
          /* @__PURE__ */ t("span", { className: s.outputCopy, "data-on": Ze || void 0, children: /* @__PURE__ */ t($r, { text: K.text, disabled: !Ze }) })
        ] }),
        /* @__PURE__ */ t("div", { className: s.outputBody, children: /* @__PURE__ */ t("div", { className: s.outputRun, children: K.status === "error" ? /* @__PURE__ */ l("div", { className: s.errorBox, role: "alert", children: [
          /* @__PURE__ */ t("p", { className: s.errorText, children: K.error }),
          /* @__PURE__ */ t(Z, { variant: "secondary", size: "sm", onClick: xe, children: "Retry" })
        ] }) : /* @__PURE__ */ t("div", { ref: Ke, className: s.reply, "aria-busy": te || void 0 }) }) }),
        Me && /* @__PURE__ */ t("div", { className: s.outputFoot, children: /* @__PURE__ */ t(le, { value: Me, className: s.outputFootText, reduced: B, children: Me }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ t("div", { className: s.srOnly, role: "status", "aria-live": "polite", children: ae }),
    /* @__PURE__ */ t(
      et,
      {
        open: T === "version",
        anchor: fe,
        align: "start",
        label: "Versions",
        className: s.versionMenu,
        onClose: () => w(null),
        initialFocus: () => ze.current?.querySelector('[aria-checked="true"]'),
        reduced: B,
        children: /* @__PURE__ */ t(
          br,
          {
            versions: o,
            openId: y.id,
            productionId: n,
            pickId: N,
            canUndo: !!p,
            now: _,
            reduced: B,
            listRef: ze,
            onPick: z,
            onOpen: St,
            onCompare: Dt,
            onPromote: x && Tt,
            onUndo: Et,
            onDiscard: W && A ? At : void 0
          }
        )
      }
    ),
    /* @__PURE__ */ t(
      et,
      {
        open: T === "publish",
        anchor: Oe,
        align: "end",
        label: `Publish ${y.label}`,
        className: s.publishMenu,
        onClose: () => w(null),
        initialFocus: () => Ve.current,
        reduced: B,
        children: /* @__PURE__ */ l(
          "form",
          {
            className: s.publishForm,
            onSubmit: (c) => {
              c.preventDefault(), $t();
            },
            children: [
              /* @__PURE__ */ l("p", { className: s.publishTitle, children: [
                "Publish ",
                y.label
              ] }),
              /* @__PURE__ */ t("p", { className: s.publishText, children: "Published versions are read-only. Edit one later and it starts a new draft." }),
              /* @__PURE__ */ t(
                Ge,
                {
                  ref: Ve,
                  label: "Change note",
                  size: "sm",
                  placeholder: "What changed",
                  value: b.message,
                  onChange: (c) => {
                    const E = c.target.value;
                    q((Q) => ({ ...Q, message: E }));
                  }
                }
              ),
              /* @__PURE__ */ l("label", { className: s.publishToggle, children: [
                /* @__PURE__ */ t("span", { children: "Promote to production" }),
                /* @__PURE__ */ t(Ht, { checked: b.activate, onCheckedChange: (c) => q((E) => ({ ...E, activate: c })), "aria-label": "Promote to production" })
              ] }),
              /* @__PURE__ */ l("div", { className: s.publishActions, children: [
                /* @__PURE__ */ t(Z, { type: "button", variant: "secondary", size: "sm", onClick: () => w(null), children: "Cancel" }),
                /* @__PURE__ */ t(Z, { type: "submit", variant: "primary", size: "sm", loading: b.pending, children: b.activate ? "Publish and promote" : "Publish" })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const Pr = [];
export {
  ea as PromptStudio
};
