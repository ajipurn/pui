import "./prompt-studio.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as l, Fragment as ne } from "react/jsx-runtime";
import { g as It, c as Pt } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as je } from "@ui-sdk/core";
/* empty css                               */
import { useRef as I, useEffect as re, useLayoutEffect as oe, useState as z, useId as ot, Fragment as Bt } from "react";
import { Button as Z, IconButton as Ft } from "./button.js";
import { Input as Ze } from "./input.js";
import { u as Ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as zt } from "./segmented-control.js";
import { Switch as Vt } from "./switch.js";
import { Tabs as Kt, TabsList as Ht, TabsTrigger as Ut, TabsContent as Wt } from "./tabs.js";
import { S as qt, T as it } from "./chunks/spring-D7E6BJgv.js";
import { u as Zt } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as ct } from "react-dom";
import { S as Gt } from "./chunks/swap-HkFMuNJ0.js";
import { c as Xt } from "./chunks/edit-history-eSAt38Ga.js";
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
}, Yt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), Jt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), lt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), dt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), Qt = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), en = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 18H7a2 2 0 0 1-2-2V9" }),
  /* @__PURE__ */ t("path", { d: "m9 15 3 3-3 3" })
] }), tn = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "m18 9-6-6-6 6" }),
  /* @__PURE__ */ t("path", { d: "M12 3v14" }),
  /* @__PURE__ */ t("path", { d: "M5 21h14" })
] }), nn = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), sn = (e) => /* @__PURE__ */ l("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...e, children: [
  /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), an = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
] }), rn = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 6h18" }),
  /* @__PURE__ */ t("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }),
  /* @__PURE__ */ t("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" })
] }), on = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }) }), ut = 17.5, cn = 25;
function pt(e, o, n) {
  const r = I(null), c = I(n);
  if (c.current = n, !r.current) {
    const p = Array.from({ length: e }, () => new qt(0, { omega: o, eps: 0.01 })), u = new it((g) => {
      for (const d of p) d.step(g);
      return c.current(p.map((d) => d.x)), !p.every((d) => d.resting);
    });
    r.current = { springs: p, ticker: u };
  }
  re(() => () => r.current?.ticker.stop(), []);
  const f = r.current;
  return {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(p, u) {
      p.forEach((g, d) => u ? f.springs[d].target = g : f.springs[d].snap(g)), u ? f.ticker.kick() : (f.ticker.stop(), c.current(f.springs.map((g) => g.x)));
    },
    get value() {
      return f.springs.map((p) => p.x);
    },
    get target() {
      return f.springs.map((p) => p.target);
    }
  };
}
const ht = "[A-Za-z_][\\w.-]*", Ce = new RegExp(`\\{\\{\\s*(${ht})\\s*\\}\\}`, "g");
function Ge(e) {
  return e.replace(Ce, "{{$1}}");
}
function mt(e) {
  const o = [];
  let n = 0;
  for (const r of e.matchAll(Ce))
    r.index > n && o.push({ kind: "text", text: e.slice(n, r.index) }), o.push({ kind: "var", name: r[1] }), n = r.index + r[0].length;
  return n < e.length && o.push({ kind: "text", text: e.slice(n) }), o;
}
function Xe(...e) {
  const o = /* @__PURE__ */ new Set();
  for (const n of e) for (const r of n.matchAll(Ce)) o.add(r[1]);
  return [...o];
}
function Ae(e, o) {
  return e.replace(Ce, (n, r) => o[r] || n);
}
function ln(e) {
  return e < 1e-4 ? "<$0.0001" : e < 0.01 ? `$${e.toFixed(4)}` : e < 1 ? `$${e.toFixed(3)}` : `$${e.toFixed(2)}`;
}
function dn(e) {
  return `${(e / 1e3).toFixed(2)} s`;
}
const un = 864e5;
function pn(e, o) {
  const n = Math.floor((o - Date.parse(e)) / un);
  return n < 1 ? "today" : n === 1 ? "yesterday" : n < 7 ? `${n} days ago` : n < 14 ? "last week" : n < 30 ? `${Math.floor(n / 7)} weeks ago` : n < 60 ? "last month" : n < 365 ? `${Math.floor(n / 30)} months ago` : n < 730 ? "last year" : `${Math.floor(n / 365)} years ago`;
}
const ye = (e) => /^\s/.test(e);
function Ye(e) {
  const o = { words: [], gaps: [] };
  let n = "";
  for (const r of e.matchAll(new RegExp(`\\{\\{${ht}\\}\\}|\\s+|[^\\s{]+|\\{`, "g"))) {
    if (ye(r[0]) && !/\n[^\S\n]*\n/.test(r[0])) {
      n += r[0];
      continue;
    }
    o.words.push(r[0]), o.gaps.push(n), n = "";
  }
  return o.gaps.push(n), o;
}
function hn(e, o) {
  let n = 0;
  for (; n < e.length && n < o.length && e[n] === o[n]; ) n++;
  let r = 0;
  for (; r < e.length - n && r < o.length - n && e[e.length - 1 - r] === o[o.length - 1 - r]; ) r++;
  const c = e.length - n - r, f = o.length - n - r, p = Array.from({ length: c + 1 }, () => new Uint16Array(f + 1));
  for (let _ = c - 1; _ >= 0; _--)
    for (let m = f - 1; m >= 0; m--)
      p[_][m] = e[n + _] === o[n + m] ? p[_ + 1][m + 1] + 1 : Math.max(p[_ + 1][m], p[_][m + 1]);
  const u = [];
  for (let _ = 0; _ < n; _++) u.push({ kind: "same", i: _, j: _ });
  let g = 0, d = 0;
  for (; g < c || d < f; )
    g < c && d < f && e[n + g] === o[n + d] ? u.push({ kind: "same", i: n + g++, j: n + d++ }) : d >= f || g < c && p[g + 1][d] >= p[g][d + 1] ? u.push({ kind: "del", i: n + g++, j: n + d }) : u.push({ kind: "add", i: n + g, j: n + d++ });
  for (let _ = r; _ > 0; _--) u.push({ kind: "same", i: e.length - _, j: o.length - _ });
  return u;
}
function Je(e, o) {
  let n = 0, r = e.length;
  for (; n < r && ye(o[e[n]]); ) n++;
  for (; r > n && ye(o[e[r - 1]]); ) r--;
  return [e.slice(0, n), e.slice(n, r), e.slice(r)];
}
function mn(e, o) {
  const n = Ye(e), r = Ye(o), c = hn(n.words, r.words), f = [], p = (d, _) => {
    if (!_) return;
    const m = f[f.length - 1];
    m && m.kind === d ? m.text += _ : f.push({ kind: d, text: _ });
  };
  let u = 0, g = 0;
  for (let d = 0; d < c.length; ) {
    const _ = c[d];
    if (_.kind === "same") {
      p("same", r.gaps[_.j] + r.words[_.j]), d++;
      continue;
    }
    const m = [], E = [];
    for (; d < c.length && c[d].kind !== "same"; d++)
      c[d].kind === "del" ? m.push(c[d].i) : E.push(c[d].j);
    p("same", E.length ? r.gaps[E[0]] : n.gaps[m[0]]);
    const [P, v, D] = Je(E, r.words), [, T] = Je(m, n.words);
    for (const N of P) p("same", r.words[N]);
    T.length && p("del", T.map((N, B) => (B ? n.gaps[N] : "") + n.words[N]).join("")), v.length && p("add", v.map((N, B) => (B ? r.gaps[N] : "") + r.words[N]).join(""));
    for (const N of D) p("same", r.gaps[N] + r.words[N]);
    g += T.filter((N) => !ye(n.words[N])).length, u += v.filter((N) => !ye(r.words[N])).length;
  }
  return p("same", r.gaps[r.words.length]), { runs: f, added: u, removed: g };
}
const fn = "_root_17jia_2", gn = "_layer_17jia_3", _n = "_card_17jia_57", vn = "_srOnly_17jia_67", yn = "_header_17jia_80", bn = "_titleGroup_17jia_90", wn = "_title_17jia_90", Nn = "_chip_17jia_108", xn = "_chipVersion_17jia_123", kn = "_chipState_17jia_128", jn = "_liveDot_17jia_132", Cn = "_draftDot_17jia_141", Sn = "_saveState_17jia_149", Dn = "_headerEnd_17jia_161", Tn = "_chevron_17jia_170", En = "_swap_17jia_181", Ln = "_swapItem_17jia_189", An = "_editor_17jia_220", Mn = "_editorBar_17jia_226", $n = "_tabDot_17jia_261", Rn = "_corner_17jia_269", In = "_cornerItem_17jia_274", Pn = "_tokens_17jia_289", Bn = "_roll_17jia_300", Fn = "_rollDigits_17jia_305", On = "_rollCol_17jia_310", zn = "_rollStrip_17jia_315", Vn = "_diffStats_17jia_322", Kn = "_statAdd_17jia_329", Hn = "_statRemove_17jia_333", Un = "_autoHeight_17jia_337", Wn = "_editorStack_17jia_341", qn = "_pane_17jia_347", Zn = "_diffPane_17jia_348", Gn = "_editable_17jia_373", Xn = "_diffText_17jia_374", Yn = "_varChip_17jia_394", Jn = "_added_17jia_438", Qn = "_removed_17jia_439", es = "_diffLead_17jia_457", ts = "_diffSign_17jia_461", ns = "_hint_17jia_476", ss = "_hintKey_17jia_483", as = "_hintVersions_17jia_493", rs = "_legendAdd_17jia_498", os = "_legendRemove_17jia_499", is = "_vars_17jia_516", cs = "_fields_17jia_520", ls = "_field_17jia_520", ds = "_fieldLabel_17jia_538", us = "_fieldDot_17jia_548", ps = "_suggestDot_17jia_549", hs = "_input_17jia_557", ms = "_runRow_17jia_586", fs = "_cases_17jia_586", gs = "_run_17jia_586", _s = "_runIcon_17jia_640", vs = "_runLabel_17jia_641", ys = "_runKeys_17jia_670", bs = "_outputFrame_17jia_681", ws = "_output_17jia_681", Ns = "_outputIdle_17jia_695", xs = "_idleCase_17jia_703", ks = "_outputHead_17jia_707", js = "_outputStatus_17jia_716", Cs = "_outputStatusInner_17jia_720", Ss = "_statusIcon_17jia_726", Ds = "_shimmer_17jia_749", Ts = "_outputCase_17jia_767", Es = "_outputCopy_17jia_776", Ls = "_outputBody_17jia_791", As = "_reply_17jia_801", Ms = "_replyParagraph_17jia_811", $s = "_chunk_17jia_817", Rs = "_errorBox_17jia_821", Is = "_errorText_17jia_830", Ps = "_outputFoot_17jia_836", Bs = "_outputFootText_17jia_844", Fs = "_popper_17jia_855", Os = "_menu_17jia_863", zs = "_versionMenu_17jia_903", Vs = "_publishMenu_17jia_907", Ks = "_publishForm_17jia_911", Hs = "_publishTitle_17jia_919", Us = "_publishText_17jia_924", Ws = "_publishToggle_17jia_930", qs = "_publishActions_17jia_938", Zs = "_versionList_17jia_944", Gs = "_menuActions_17jia_945", Xs = "_versionRow_17jia_950", Ys = "_avatar_17jia_979", Js = "_versionText_17jia_1001", Qs = "_versionMessage_17jia_1007", ea = "_versionMeta_17jia_1013", ta = "_versionMetaText_17jia_1023", na = "_versionLabel_17jia_1030", sa = "_versionSlot_17jia_1035", aa = "_draftMarker_17jia_1040", ra = "_prodMarker_17jia_1052", oa = "_menuAction_17jia_945", ia = "_menuStatus_17jia_1094", ca = "_menuUndo_17jia_1107", la = "_suggest_17jia_549", da = "_suggestList_17jia_1129", ua = "_suggestOption_17jia_1136", pa = "_suggestIcon_17jia_1155", ha = "_suggestName_17jia_1163", ma = "_suggestNew_17jia_1167", fa = "_readOnly_17jia_1245", s = {
  root: fn,
  layer: gn,
  card: _n,
  srOnly: vn,
  header: yn,
  titleGroup: bn,
  title: wn,
  chip: Nn,
  chipVersion: xn,
  chipState: kn,
  liveDot: jn,
  draftDot: Cn,
  saveState: Sn,
  headerEnd: Dn,
  chevron: Tn,
  swap: En,
  swapItem: Ln,
  editor: An,
  editorBar: Mn,
  tabDot: $n,
  corner: Rn,
  cornerItem: In,
  tokens: Pn,
  roll: Bn,
  rollDigits: Fn,
  rollCol: On,
  rollStrip: zn,
  diffStats: Vn,
  statAdd: Kn,
  statRemove: Hn,
  autoHeight: Un,
  editorStack: Wn,
  pane: qn,
  diffPane: Zn,
  editable: Gn,
  diffText: Xn,
  varChip: Yn,
  added: Jn,
  removed: Qn,
  diffLead: es,
  diffSign: ts,
  hint: ns,
  hintKey: ss,
  hintVersions: as,
  legendAdd: rs,
  legendRemove: os,
  vars: is,
  fields: cs,
  field: ls,
  fieldLabel: ds,
  fieldDot: us,
  suggestDot: ps,
  input: hs,
  runRow: ms,
  cases: fs,
  run: gs,
  runIcon: _s,
  runLabel: vs,
  runKeys: ys,
  outputFrame: bs,
  output: ws,
  outputIdle: Ns,
  idleCase: xs,
  outputHead: ks,
  outputStatus: js,
  outputStatusInner: Cs,
  statusIcon: Ss,
  shimmer: Ds,
  outputCase: Ts,
  outputCopy: Es,
  outputBody: Ls,
  reply: As,
  replyParagraph: Ms,
  chunk: $s,
  errorBox: Rs,
  errorText: Is,
  outputFoot: Ps,
  outputFootText: Bs,
  popper: Fs,
  menu: Os,
  versionMenu: zs,
  publishMenu: Vs,
  publishForm: Ks,
  publishTitle: Hs,
  publishText: Us,
  publishToggle: Ws,
  publishActions: qs,
  versionList: Zs,
  menuActions: Gs,
  versionRow: Xs,
  avatar: Ys,
  versionText: Js,
  versionMessage: Qs,
  versionMeta: ea,
  versionMetaText: ta,
  versionLabel: na,
  versionSlot: sa,
  draftMarker: aa,
  prodMarker: ra,
  menuAction: oa,
  menuStatus: ia,
  menuUndo: ca,
  suggest: la,
  suggestList: da,
  suggestOption: ua,
  suggestIcon: pa,
  suggestName: ha,
  suggestNew: ma,
  readOnly: fa
}, ue = (...e) => e.filter(Boolean).join(" ");
function de({ value: e, children: o, className: n, reduced: r }) {
  return /* @__PURE__ */ t(Gt, { swapKey: e, reduced: r, className: ue(s.swap, n), itemClassName: s.swapItem, width: { omega: cn, eps: 0.01 }, children: o });
}
const ga = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function _a({ value: e }) {
  const o = [...String(e)];
  return /* @__PURE__ */ l("span", { className: s.roll, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: e }),
    /* @__PURE__ */ t("span", { className: s.rollDigits, "aria-hidden": "true", children: o.map((n, r) => /* @__PURE__ */ t("span", { className: s.rollCol, children: /* @__PURE__ */ t("span", { className: s.rollStrip, style: { "--d": n }, children: ga.map((c) => /* @__PURE__ */ t("span", { children: c }, c)) }) }, o.length - r)) })
  ] });
}
function Me({ children: e, className: o, hold: n = !1, reduced: r }) {
  const c = I(null), f = I(null), p = I(!1), u = I(null), g = I({ reduced: r });
  g.current = { reduced: r };
  const d = pt(1, ut, ([m]) => {
    c.current && (c.current.style.height = `${m}px`);
  }), _ = (m) => {
    const E = f.current;
    if (!E) return;
    const P = Math.max(Math.ceil(E.getBoundingClientRect().height), u.current ?? 0);
    d.set([P], p.current && !g.current.reduced), p.current = !0;
  };
  return oe(() => {
    u.current = n ? c.current?.getBoundingClientRect().height ?? 0 : null, _();
  }, [n]), oe(() => {
    const m = f.current;
    if (!m) return;
    const E = new ResizeObserver(() => _());
    return E.observe(m), () => E.disconnect();
  }, []), /* @__PURE__ */ t("div", { ref: c, className: ue(s.autoHeight, o), children: /* @__PURE__ */ t("div", { ref: f, children: e }) });
}
function Qe({
  open: e,
  anchor: o,
  align: n,
  label: r,
  className: c,
  onClose: f,
  initialFocus: p,
  reduced: u,
  children: g
}) {
  const [d, _] = z(e);
  e && !d && _(!0);
  const m = I(null), E = I(null), P = I(f);
  return P.current = f, re(() => {
    if (e || !d) return;
    const v = setTimeout(() => _(!1), u ? 0 : 160);
    return () => clearTimeout(v);
  }, [e, d, u]), oe(() => {
    if (!d) return;
    const v = () => {
      const D = o.current?.getBoundingClientRect(), T = m.current;
      if (!D || !T) return;
      const N = T.offsetWidth, B = T.offsetHeight, V = Math.min(Math.max(8, n === "start" ? D.left : D.right - N), innerWidth - N - 8), k = D.bottom + 6, j = k + B > innerHeight - 8 && D.top - 6 - B >= 8 ? D.top - 6 - B : k, S = (K) => Math.round(K * devicePixelRatio) / devicePixelRatio;
      T.style.transform = `translate(${S(V)}px, ${S(j)}px)`;
    };
    return v(), addEventListener("resize", v), addEventListener("scroll", v, !0), () => {
      removeEventListener("resize", v), removeEventListener("scroll", v, !0);
    };
  }, [d, o, n]), oe(() => {
    e && p()?.focus({ preventScroll: !0 });
  }, [e]), Zt(e, E, (v) => {
    P.current(), v && o.current?.focus();
  }, o), d ? ct(
    /* @__PURE__ */ t("div", { className: s.layer, children: /* @__PURE__ */ t("div", { ref: m, className: s.popper, children: /* @__PURE__ */ t(
      "div",
      {
        ref: E,
        role: "dialog",
        "aria-label": r,
        tabIndex: -1,
        className: ue(s.menu, c),
        "data-state": e ? "open" : "closed",
        style: { transformOrigin: n === "start" ? "0 0" : "100% 0" },
        onKeyDown: (v) => {
          je(v) || v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), P.current(), o.current?.focus());
        },
        onBlur: (v) => {
          const D = v.relatedTarget;
          e && D && !E.current?.contains(D) && !o.current?.contains(D) && P.current();
        },
        children: g
      }
    ) }) }),
    document.body
  ) : null;
}
function va(e, o, n, r) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
  const c = It(e, n, o.length, !0);
  if (c < 0) return;
  e.preventDefault(), r(o[c]), e.currentTarget.parentElement?.querySelectorAll('[role="radio"]')?.[c]?.focus();
}
const ya = (e) => e.split(/\s+/).map((o) => o[0]).slice(0, 2).join("");
function ba({
  versions: e,
  openId: o,
  productionId: n,
  pickId: r,
  canUndo: c,
  now: f,
  reduced: p,
  listRef: u,
  onPick: g,
  onOpen: d,
  onCompare: _,
  onPromote: m,
  onUndo: E,
  onDiscard: P
}) {
  const v = Math.max(0, e.findIndex((j) => j.id === r)), D = e[v], T = e.find((j) => j.id === n), N = T ? c ? `${T.label} is in production` : `Production serves ${T.label}` : "No version is in production", B = I(null), V = I(null), k = pt(2, ut, ([j, S]) => {
    B.current && (B.current.style.transform = j || S ? `translate(${j}px, ${S}px)` : "");
  });
  return oe(() => {
    const j = B.current;
    if (!j) {
      V.current = null;
      return;
    }
    const [S, K] = k.value, M = j.getBoundingClientRect(), q = { id: n, x: M.left - S, y: M.top - K }, b = V.current;
    V.current = q, !(!b || b.id === q.id || p) && (k.set([b.x - q.x + S, b.y - q.y + K], !1), k.set([0, 0], !0));
  }, [n, p]), /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t("div", { ref: u, className: s.versionList, role: "radiogroup", "aria-label": "Pick a version to open, compare or promote", children: e.map((j, S) => /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": S === v,
        tabIndex: S === v ? 0 : -1,
        className: s.versionRow,
        "data-on": S === v || void 0,
        onClick: () => g(j.id),
        onKeyDown: (K) => va(K, e, v, (M) => g(M.id)),
        children: [
          /* @__PURE__ */ t("span", { className: s.avatar, role: "img", "aria-label": j.author.name, children: j.author.avatar ? /* @__PURE__ */ t("img", { alt: "", src: j.author.avatar, decoding: "async" }) : ya(j.author.name) }),
          /* @__PURE__ */ l("span", { className: s.versionText, children: [
            /* @__PURE__ */ t("span", { className: s.versionMessage, children: j.message }),
            /* @__PURE__ */ l("span", { className: s.versionMeta, children: [
              /* @__PURE__ */ l("span", { className: s.versionMetaText, children: [
                /* @__PURE__ */ t("span", { className: s.versionLabel, children: j.label }),
                " · ",
                j.author.name,
                " · ",
                pn(j.createdAt, f)
              ] }),
              /* @__PURE__ */ l("span", { className: s.versionSlot, children: [
                j.status === "draft" && /* @__PURE__ */ t("span", { className: s.draftMarker, children: "Draft" }),
                j.id === n && /* @__PURE__ */ l("span", { ref: B, className: s.prodMarker, children: [
                  /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  "Production"
                ] })
              ] })
            ] })
          ] })
        ]
      },
      j.id
    )) }),
    /* @__PURE__ */ l("div", { className: s.menuActions, children: [
      /* @__PURE__ */ l(Z, { variant: "ghost", size: "sm", className: s.menuAction, disabled: D.id === o, onClick: d, children: [
        /* @__PURE__ */ t(an, {}),
        "Open ",
        D.label
      ] }),
      /* @__PURE__ */ l(Z, { variant: "ghost", size: "sm", className: s.menuAction, disabled: D.id === o, onClick: _, children: [
        /* @__PURE__ */ t(en, {}),
        "Compare with ",
        D.label
      ] }),
      m && /* @__PURE__ */ l(
        Z,
        {
          variant: "ghost",
          size: "sm",
          className: s.menuAction,
          disabled: D.id === n || D.status === "draft",
          onClick: m,
          children: [
            /* @__PURE__ */ t(tn, {}),
            "Promote to production"
          ]
        }
      ),
      P && /* @__PURE__ */ l(Z, { variant: "ghost-danger", size: "sm", className: s.menuAction, onClick: P, children: [
        /* @__PURE__ */ t(rn, {}),
        "Discard draft"
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: s.menuStatus, role: "status", children: [
      /* @__PURE__ */ t(de, { value: N, reduced: p, children: N }),
      c && /* @__PURE__ */ t("span", { className: s.menuUndo, children: /* @__PURE__ */ t(Z, { variant: "secondary", size: "xs", onClick: E, children: "Undo" }) })
    ] })
  ] });
}
const se = "​", wa = /\{\{[A-Za-z_][\w.-]*\}\}$/, Na = /^\{\{[A-Za-z_][\w.-]*\}\}/, xa = /\{\{\s*([A-Za-z_][\w.-]*)?$/, ka = 600, Ie = (e) => e instanceof HTMLElement && e.dataset.var !== void 0;
function ve(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(se, "").length : Ie(e) ? e.dataset.var.length + 4 : e.nodeName === "BR" ? 1 : [...e.childNodes].reduce((o, n) => o + ve(n), 0);
}
function ft(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(se, "") : Ie(e) ? `{{${e.dataset.var}}}` : e.nodeName === "BR" ? `
` : [...e.childNodes].map(ft).join("");
}
function Re(e, o, n) {
  if (o === e) return [...e.childNodes].slice(0, n).reduce((c, f) => c + ve(f), 0);
  let r = 0;
  for (const c of e.childNodes) {
    if (c === o || c.contains(o))
      return c.nodeType === Node.TEXT_NODE ? r + c.data.slice(0, n).replaceAll(se, "").length : Ie(c) ? r + ve(c) : r + Re(c, o, n);
    r += ve(c);
  }
  return r;
}
function ja(e, o) {
  let n = o;
  for (const r of e.childNodes) {
    const c = ve(r);
    if (r.nodeType === Node.TEXT_NODE && n <= c) {
      const f = r.data;
      let p = 0, u = 0;
      for (; u < f.length && (p < n || f[u] === se); )
        f[u] !== se && p++, u++;
      return [r, u];
    }
    if (r.nodeType !== Node.TEXT_NODE && n < c) return [e, [...e.childNodes].indexOf(r) + 1];
    n -= c;
  }
  return [e, e.childNodes.length];
}
function et(e, o) {
  const n = mt(o), r = [];
  n.forEach((u, g) => {
    if (u.kind === "text") return r.push(u.text);
    const d = n[g - 1], _ = n[g + 1];
    (!d || d.kind === "var" || d.text.endsWith(`
`)) && r.push(se), r.push({ name: u.name }), (!_ || _.kind === "text" && _.text.startsWith(`
`)) && r.push(se);
  }), o.endsWith(`
`) && r.push(se);
  const c = document.createDocumentFragment();
  let f = "";
  const p = () => {
    f && c.append(f), f = "";
  };
  for (const u of r) {
    if (typeof u == "string") {
      f += u;
      continue;
    }
    p();
    const g = document.createElement("span");
    g.contentEditable = "false", g.dataset.var = u.name, g.className = s.varChip, g.textContent = u.name, c.append(g);
  }
  p(), e.replaceChildren(c), e.dataset.empty = String(o === "");
}
function Ca({
  value: e,
  onChange: o,
  variables: n,
  toneOf: r,
  label: c,
  missing: f,
  activeVariable: p = null,
  flash: u = null,
  onChipClick: g,
  onSubmit: d,
  placeholder: _,
  readOnly: m = !1,
  className: E,
  onKeyDown: P,
  ...v
}) {
  const D = ot(), T = I(null), N = I(e), [B] = z(() => Xt(
    { value: e, caret: 0 },
    { limit: 200, groupDelay: ka }
  )), V = I(null), [k, j] = z(null), S = I({ onChange: o, variables: n, toneOf: r, missing: f, activeVariable: p });
  S.current = { onChange: o, variables: n, toneOf: r, missing: f, activeVariable: p };
  const K = () => {
    const { toneOf: a, missing: h, activeVariable: x } = S.current;
    for (const C of T.current?.querySelectorAll("[data-var]") ?? []) {
      const R = C.dataset.var;
      C.dataset.tone = String(a(R)), C.toggleAttribute("data-missing", !!h?.includes(R)), C.toggleAttribute("data-active", x === R);
    }
  }, M = () => {
    const a = T.current, h = getSelection();
    if (!a || !h?.rangeCount || !a.contains(h.anchorNode)) return [N.current.length, N.current.length];
    const x = Re(a, h.anchorNode, h.anchorOffset), C = Re(a, h.focusNode, h.focusOffset);
    return [Math.min(x, C), Math.max(x, C)];
  }, q = (a) => {
    const h = T.current;
    if (!h || document.activeElement !== h) return;
    const [x, C] = ja(h, a);
    getSelection()?.setBaseAndExtent(x, C, x, C);
  }, b = () => {
    const a = T.current;
    if (!a || document.activeElement !== a) return j(null);
    const [h, x] = M(), C = h === x ? N.current.slice(0, h).match(xa) : null;
    if (!C || V.current === C.index) return j(null);
    V.current = null;
    const R = C[1] ?? "", ae = S.current.variables, X = ae.filter((y) => y.toLowerCase().startsWith(R.toLowerCase())).map((y) => ({ name: y }));
    if (R && !ae.includes(R) && X.push({ name: R, add: !0 }), !X.length) return j(null);
    const L = getSelection().getRangeAt(0), w = L.getClientRects()[0] ?? L.getBoundingClientRect();
    j((y) => ({ from: C.index, items: X, active: y && y.from === C.index ? Math.min(y.active, X.length - 1) : 0, x: w.left - 10, y: w.bottom + 6 }));
  }, H = (a, h, x, C) => {
    B.current.caret = C;
    const R = { value: Ge(a), caret: Ge(a.slice(0, h)).length };
    B.record(R, x ? "type" : void 0), ie(R.value, R.caret);
  }, ie = (a, h) => {
    N.current = a, T.current && et(T.current, a), K(), q(h), S.current.onChange(a), b();
  }, pe = (a) => {
    B.current.caret = M()[0];
    const h = B[a]();
    h && ie(h.value, h.caret);
  }, he = () => pe("undo"), ce = () => pe("redo"), le = (a, h = !1) => {
    const [x, C] = M(), R = N.current;
    H(R.slice(0, x) + a + R.slice(C), x + a.length, h, x);
  }, $ = (a, h, x) => {
    if (a === h) return;
    const C = N.current;
    H(C.slice(0, a) + C.slice(h), a, !1, x);
  }, ee = () => {
    const [a, h] = M();
    if (a !== h) return $(a, h, a);
    const x = N.current.slice(0, a).match(/(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?\s*$/);
    $(a - x[0].length, a, a);
  }, be = (a) => {
    if (!k) return;
    const [h] = M(), x = N.current, C = `{{${a}}}`;
    H(x.slice(0, k.from) + C + x.slice(h), k.from + C.length, !1, h), j(null);
  };
  oe(() => {
    if (e === N.current && T.current?.dataset.empty !== void 0) return;
    const a = Math.min(M()[0], e.length);
    B.reset({ value: e, caret: a }), N.current = e, T.current && et(T.current, e), K(), q(a);
  }, [B, e]), oe(K, [f, p, r]), re(() => {
    if (u)
      for (const a of T.current?.querySelectorAll(`[data-var="${CSS.escape(u.name)}"]`) ?? [])
        a.removeAttribute("data-flash"), a.offsetWidth, a.setAttribute("data-flash", "");
  }, [u?.at]), re(() => {
    const a = T.current;
    if (!a) return;
    const h = (L) => {
      const [w, y] = M(), U = N.current, Y = w === y;
      switch (L.inputType) {
        case "insertText":
        case "insertReplacementText":
        case "insertFromPaste":
        case "insertFromDrop":
        case "insertFromYank": {
          L.preventDefault();
          const O = (L.data ?? L.dataTransfer?.getData("text/plain") ?? "").replace(/\r\n?/g, `
`);
          O && le(O, L.inputType === "insertText");
          return;
        }
        case "insertParagraph":
        case "insertLineBreak":
          return L.preventDefault(), le(`
`);
        case "deleteContentBackward": {
          if (L.preventDefault(), !Y) return $(w, y, w);
          const O = U.slice(0, w).match(wa), W = O ? O[0].length : U.codePointAt(w - 2) > 65535 ? 2 : 1;
          return $(Math.max(0, w - W), w, w);
        }
        case "deleteContentForward": {
          if (L.preventDefault(), !Y) return $(w, y, w);
          const O = U.slice(y).match(Na), W = O ? O[0].length : (U.codePointAt(y) ?? 0) > 65535 ? 2 : 1;
          return $(y, Math.min(U.length, y + W), y);
        }
        case "deleteWordBackward":
          return L.preventDefault(), ee();
        case "deleteWordForward": {
          if (L.preventDefault(), !Y) return $(w, y, w);
          const O = U.slice(y).match(/^\s*(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?/);
          return $(y, y + O[0].length, y);
        }
        case "deleteSoftLineBackward":
        case "deleteHardLineBackward": {
          if (L.preventDefault(), !Y) return $(w, y, w);
          const O = U.lastIndexOf(`
`, w - 1) + 1;
          return $(O === w ? Math.max(0, w - 1) : O, w, w);
        }
        case "deleteSoftLineForward":
        case "deleteHardLineForward": {
          if (L.preventDefault(), !Y) return $(w, y, w);
          const O = U.indexOf(`
`, y);
          return $(y, O < 0 ? U.length : O === y ? y + 1 : O, y);
        }
        case "deleteByCut":
        case "deleteByDrag":
        case "deleteContent":
          return L.preventDefault(), $(w, y, w);
        case "historyUndo":
          return L.preventDefault(), he();
        case "historyRedo":
          return L.preventDefault(), ce();
        case "insertCompositionText":
          return;
        default:
          L.preventDefault();
      }
    }, x = (L) => {
      if (je(L)) return;
      const w = ft(a);
      if (w === N.current) return;
      const y = M()[0];
      H(w, y, !0, y);
    }, C = () => x(new InputEvent("input")), R = (L) => {
      const [w, y] = M();
      w !== y && (L.preventDefault(), L.clipboardData?.setData("text/plain", N.current.slice(w, y)), L.type === "cut" && $(w, y, w));
    }, ae = (L) => {
      L.preventDefault();
      const w = L.clipboardData?.getData("text/plain").replace(/\r\n?/g, `
`);
      w && le(w);
    }, X = () => {
      document.activeElement === a && b();
    };
    return a.addEventListener("beforeinput", h), a.addEventListener("input", x), a.addEventListener("compositionend", C), a.addEventListener("copy", R), a.addEventListener("cut", R), a.addEventListener("paste", ae), document.addEventListener("selectionchange", X), () => {
      a.removeEventListener("beforeinput", h), a.removeEventListener("input", x), a.removeEventListener("compositionend", C), a.removeEventListener("copy", R), a.removeEventListener("cut", R), a.removeEventListener("paste", ae), document.removeEventListener("selectionchange", X);
    };
  }, []);
  const Se = (a) => {
    if (P?.(a), a.defaultPrevented || je(a)) return;
    const h = a.metaKey || a.ctrlKey;
    if (m) {
      h && a.key === "Enter" && (a.preventDefault(), a.stopPropagation(), d?.());
      return;
    }
    if (k && !h) {
      const x = k.items.length;
      if (a.key === "ArrowDown" || a.key === "ArrowUp") {
        a.preventDefault();
        const C = (k.active + (a.key === "ArrowDown" ? 1 : x - 1)) % x;
        return j({ ...k, active: C });
      }
      if (a.key === "Enter" || a.key === "Tab")
        return a.preventDefault(), be(k.items[k.active].name);
      if (a.key === "Escape")
        return a.preventDefault(), a.stopPropagation(), V.current = k.from, j(null);
    }
    if (a.key === "Backspace" && a.ctrlKey && !a.metaKey)
      return a.preventDefault(), ee();
    if (h && a.key === "Enter")
      return a.preventDefault(), a.stopPropagation(), d?.();
    if (h && a.key.toLowerCase() === "z")
      return a.preventDefault(), a.shiftKey ? ce() : he();
    a.ctrlKey && a.key.toLowerCase() === "y" && (a.preventDefault(), ce());
  }, me = k !== null;
  return /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        ref: T,
        className: ue(s.editable, E),
        contentEditable: !m,
        role: "textbox",
        "aria-multiline": "true",
        "aria-readonly": m || void 0,
        "aria-label": c,
        "aria-autocomplete": "list",
        "aria-controls": me ? D : void 0,
        "aria-activedescendant": me ? `${D}-${k.active}` : void 0,
        tabIndex: 0,
        spellCheck: !1,
        "data-placeholder": _,
        onKeyDown: Se,
        onBlur: () => j(null),
        onClick: (a) => {
          const h = a.target.closest?.("[data-var]");
          h instanceof HTMLElement && h.dataset.var && g?.(h.dataset.var);
        },
        ...v
      }
    ),
    me && ct(
      /* @__PURE__ */ t("div", { className: ue(s.layer, s.suggest), style: { top: k.y, left: k.x }, children: /* @__PURE__ */ t("ul", { id: D, role: "listbox", "aria-label": "Variables", className: s.suggestList, children: k.items.map(({ name: a, add: h }, x) => /* @__PURE__ */ l(
        "li",
        {
          id: `${D}-${x}`,
          role: "option",
          "aria-selected": x === k.active,
          className: s.suggestOption,
          "data-tone": h ? void 0 : r(a),
          onMouseDown: (C) => C.preventDefault(),
          onMouseMove: () => x !== k.active && j({ ...k, active: x }),
          onClick: () => be(a),
          children: [
            h ? /* @__PURE__ */ t(nn, { className: s.suggestIcon }) : /* @__PURE__ */ t("span", { className: s.suggestDot, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: s.suggestName, children: h ? /* @__PURE__ */ l(ne, { children: [
              "Add ",
              /* @__PURE__ */ t("span", { className: s.suggestNew, children: a })
            ] }) : a })
          ]
        },
        h ? `+${a}` : a
      )) }) }),
      document.body
    )
  ] });
}
const tt = 0.04, nt = /\n[^\S\n]*\n/;
class Sa {
  text = "";
  ended = !1;
  shown = 0;
  paragraph = null;
  /** Up to `n` whole words after what is shown, stopping at a blank line. */
  next(o) {
    const n = this.text, r = /^\s*/.exec(n.slice(this.shown))[0], c = this.shown > 0 && nt.test(r), f = this.shown === 0 || c ? this.shown + r.length : this.shown, p = /(\S+)(\s*)/g;
    p.lastIndex = this.shown + r.length;
    let u = -1;
    for (let g = 0; g < o; g++) {
      const d = p.exec(n);
      if (!d) break;
      const _ = d.index + d[1].length, m = !this.ended && d.index + d[0].length === n.length;
      if (m && !d[2]) break;
      const E = nt.test(d[2]) || m && d[2].includes(`
`);
      if (u = E ? _ : d.index + d[0].length, E) break;
    }
    return u < 0 ? null : { text: n.slice(f, u), fresh: c, end: u };
  }
  backlog() {
    return this.text.slice(this.shown).match(/\S+/g)?.length ?? 0;
  }
}
const st = (e) => typeof e == "string" || Symbol.asyncIterator in e;
function Da(e, o) {
  const [n, r] = z(null), c = I(0), f = I(null), p = I(null), u = (m) => {
    p.current = m, r(m);
  }, g = () => {
    const m = f.current;
    m && (m.abort.abort(), m.ticker.stop(), f.current = null);
  };
  return re(() => g, []), { run: n, start: (m) => {
    g();
    const E = ++c.current, P = new AbortController(), v = new Sa();
    let D;
    e.current?.replaceChildren();
    const T = { id: E, status: "thinking", caseLabel: m.caseLabel, text: "" };
    u(T), o(m.caseLabel ? `Running ${m.caseLabel}` : "Running the prompt");
    const N = (S) => {
      g(), u({ ...T, status: "error", error: S }), o(`Run failed. ${S}`);
    }, B = () => {
      g(), u({ ...T, status: "done", text: v.text.trim(), stats: D }), o(D ? `Reply ready, ${D.inputTokens + D.outputTokens} tokens` : "Reply ready");
    };
    let V = 0;
    const k = (S) => {
      if (V += S, V < tt) return !0;
      V %= tt;
      const K = v.backlog(), M = 3 + Math.floor(Math.random() * 4) + Math.max(0, Math.floor((K - 12) / 4)), q = v.next(M);
      if (!q)
        return v.ended ? (B(), !1) : !0;
      const b = e.current;
      if (b && q.text) {
        (!v.paragraph || q.fresh) && (v.paragraph = document.createElement("p"), v.paragraph.className = s.replyParagraph, b.append(v.paragraph));
        const H = document.createElement("span");
        H.className = s.chunk, H.textContent = q.text, v.paragraph.append(H);
      }
      return v.shown = q.end, p.current?.id === E && p.current.status === "thinking" && u({ ...T, status: "streaming" }), !0;
    }, j = new it(k);
    f.current = { abort: P, ticker: j, stream: v }, j.kick(), (async () => {
      try {
        const S = await m.onRun(m.request, P.signal), K = st(S) ? S : S.text;
        if (typeof K == "string") v.text = K;
        else
          for await (const M of K) {
            if (P.signal.aborted) return;
            v.text += M;
          }
        if (!st(S) && S.stats && (D = await S.stats), P.signal.aborted) return;
        v.ended = !0;
      } catch (S) {
        if (P.signal.aborted) return;
        N(S instanceof Error ? S.message : String(S));
      }
    })();
  }, stop: () => {
    const m = f.current, E = p.current;
    if (!m || !E || E.status !== "thinking" && E.status !== "streaming") return;
    const P = m.stream.text.slice(0, m.stream.shown).trim();
    g(), u({ ...E, status: "stopped", text: P }), o("Run stopped");
  } };
}
const at = [
  { id: "system", tab: "System", label: "System prompt", placeholder: "Describe how the model should behave" },
  { id: "user", tab: "User", label: "User prompt", placeholder: "Write the message, with {{variables}}" }
], Ta = 28, Ea = { unsaved: "Unsaved changes", saving: "Saving", saved: "Saved", error: "Not saved" };
function $e({ text: e, toneOf: o }) {
  return /* @__PURE__ */ t(ne, { children: mt(e).map(
    (n, r) => n.kind === "text" ? /* @__PURE__ */ t(Bt, { children: n.text }, r) : /* @__PURE__ */ t("span", { className: s.varChip, "data-tone": o(n.name), "data-static": "", children: n.name }, r)
  ) });
}
function La({ run: e, toneOf: o }) {
  if (e.kind === "same") return /* @__PURE__ */ t($e, { text: e.text, toneOf: o });
  const n = e.kind === "add", r = e.text.match(/^(\{\{[A-Za-z_][\w.-]*\}\}|\S+)/)?.[0] ?? "";
  return /* @__PURE__ */ l(n ? "ins" : "del", { className: n ? s.added : s.removed, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: n ? "Added: " : "Removed: " }),
    /* @__PURE__ */ l("span", { className: s.diffLead, children: [
      /* @__PURE__ */ t("span", { className: s.diffSign, "aria-hidden": "true", children: n ? "+" : "−" }),
      /* @__PURE__ */ t($e, { text: r, toneOf: o })
    ] }),
    /* @__PURE__ */ t($e, { text: e.text.slice(r.length), toneOf: o })
  ] });
}
function Aa({ text: e, disabled: o }) {
  const [n, r] = z(!1);
  return re(() => {
    if (!n) return;
    const c = setTimeout(() => r(!1), 1400);
    return () => clearTimeout(c);
  }, [n]), /* @__PURE__ */ l(ne, { children: [
    /* @__PURE__ */ t(
      Ft,
      {
        variant: "ghost",
        size: "sm",
        "aria-label": "Copy reply",
        "data-copy-state": n ? "copied" : "idle",
        disabled: o,
        onClick: () => navigator.clipboard?.writeText(e).then(() => r(!0), () => {
        }),
        children: n ? /* @__PURE__ */ t(dt, { width: 16, height: 16 }, "done") : /* @__PURE__ */ t(sn, { width: 16, height: 16 }, "copy")
      }
    ),
    /* @__PURE__ */ t("span", { className: s.srOnly, role: "status", "aria-live": "polite", children: n ? "Copy reply: Copied" : "" })
  ] });
}
const Ma = {
  thinking: { label: "Thinking", shimmer: !0 },
  streaming: { label: "Writing", shimmer: !0 },
  done: { label: "Reply", icon: /* @__PURE__ */ t(dt, { className: s.statusIcon }) },
  stopped: { label: "Stopped", icon: /* @__PURE__ */ t(lt, { className: s.statusIcon }) },
  error: { label: "Run failed", icon: /* @__PURE__ */ t(Qt, { className: s.statusIcon }) }
}, rt = (e) => e.toLocaleString("en-US");
function $a({ latencyMs: e, inputTokens: o, outputTokens: n, cachedTokens: r, costUsd: c }) {
  return [
    dn(e),
    `${rt(o + n)} tokens`,
    r ? `${rt(r)} cached` : "",
    c === null ? "unpriced" : ln(c)
  ].filter(Boolean).join(" · ");
}
function Ja({
  name: e,
  versions: o,
  productionId: n,
  onRun: r,
  versionId: c,
  defaultVersionId: f,
  onVersionIdChange: p,
  testCases: u = Ra,
  variables: g,
  modelPicker: d,
  saveState: _,
  countTokens: m,
  now: E,
  onTemplateChange: P,
  onStartDraft: v,
  onPublish: D,
  onDiscardDraft: T,
  onPromote: N,
  className: B
}) {
  const V = ot(), k = Ot(), j = E !== void 0 ? new Date(E).getTime() : Date.now(), [S, K] = z(f ?? null), M = o.find((i) => i.status === "draft"), q = c ?? S, b = o.find((i) => i.id === q) ?? M ?? o.find((i) => i.id === n) ?? o[0], H = b.status === "draft", ie = (i) => {
    c === void 0 && K(i), p?.(i);
  }, [pe, he] = z(!1);
  re(() => {
    !pe || !M || (he(!1), ie(M.id));
  }, [pe, M]);
  const [ce, le] = z(() => ({ id: b.id, text: { system: b.system, user: b.user } }));
  let $ = ce.text;
  if (ce.id !== b.id) {
    const i = { id: b.id, text: { system: b.system, user: b.user } };
    le(i), $ = i.text;
  }
  const [ee, be] = z("system"), [Se, me] = z(u[0]?.id ?? ""), [a, h] = z(() => ({ ...u[0]?.values })), [x, C] = z(null), [R, ae] = z(() => (o.find((i) => i.id !== b.id) ?? b).id), [X, L] = z(null), [w, y] = z(null), [U, Y] = z({ message: "", activate: !0, pending: !1 }), [O, W] = z(""), [gt, Pe] = z(null), [_t, vt] = z(null), fe = I(null), Be = I(null), Fe = I(null), Oe = I(null), ze = I(null), { run: F, start: yt, stop: bt } = Da(ze, W), ge = u.find((i) => i.id === Se) ?? u[0], Ve = g ?? Xe(b.system, b.user), Ke = Xe($.system, $.user), De = [...Ve, ...Ke.filter((i) => !Ve.includes(i))], Te = (i) => Math.max(0, De.indexOf(i)) % 4 + 1, He = De.filter((i) => Ke.includes(i)), wt = He.filter((i) => !a[i]), Nt = (i) => Math.max((a[i] ?? "").length, ...u.map((A) => (A.values[i] ?? "").length)) > Ta, G = X ? o.find((i) => i.id === X) : void 0, _e = G ? mn(G[ee], $[ee]) : null, te = F?.status === "thinking" || F?.status === "streaming", we = (i) => o.find((A) => A.id === i)?.label ?? "", xt = (i, A) => {
    if (!H || $[i] === A) return;
    const Q = { ...$, [i]: A };
    le({ id: b.id, text: Q }), P?.(Q, b.id);
  }, Ne = () => {
    const i = { system: Ae($.system, a), user: Ae($.user, a) };
    yt({
      request: { template: $, rendered: i, values: { ...a }, versionId: b.id, testCaseId: ge?.id },
      caseLabel: ge?.label ?? "",
      onRun: r
    });
  }, kt = (i) => {
    const A = u.find((Q) => Q.id === i);
    A && (me(i), h({ ...A.values }), W(`${A.label} test case loaded`));
  }, jt = () => {
    L(null), ie(R), y(null), W(`${we(R)} opened`), fe.current?.focus();
  }, Ct = () => {
    L(R), y(null), W(`Comparing ${we(R)} with ${b.label}`), fe.current?.focus();
  }, Ue = () => {
    L(null), W("Back to editing");
  }, St = () => {
    const i = n;
    C(i ? { from: i, to: R } : null), N?.(R, i), W(`${we(R)} promoted to production.${i ? " Undo is available." : ""}`);
  }, Dt = () => {
    x && (C(null), N?.(x.from, x.to), W(`Promotion undone. Production serves ${we(x.from)}.`));
  }, Tt = () => {
    if (M) {
      ie(M.id), W(`${M.label} opened`);
      return;
    }
    he(!0), v?.(b.id), W(`Starting a draft from ${b.label}`);
  }, Et = async () => {
    y(null), fe.current?.focus(), await T?.({ ...b, ...$ }), W(`${b.label} discarded`);
  }, Lt = () => {
    Y({ message: b.message, activate: !0, pending: !1 }), y((i) => i === "publish" ? null : "publish");
  }, At = async () => {
    if (!D || U.pending) return;
    const i = { message: U.message.trim(), activate: U.activate };
    Y((A) => ({ ...A, pending: !0 }));
    try {
      await D({ ...b, ...$ }, i), y(null), W(`${b.label} published${i.activate ? " and promoted to production" : ""}`);
    } catch {
      W(`${b.label} was not published`);
    } finally {
      Y((A) => ({ ...A, pending: !1 }));
    }
  }, Mt = (i) => document.getElementById(`${V}-field-${i}`)?.focus(), $t = (i) => {
    je(i) || (Pt(i, "enter") ? (i.preventDefault(), Ne()) : i.key === "Escape" && X && (i.preventDefault(), Ue()));
  }, Ee = n === b.id, xe = Ee ? "Production" : H ? "Draft" : b.id === o[0].id ? "Latest" : "", We = m?.(Ae($[ee], a)), ke = F ? Ma[F.status] : null, qe = !!F && (F.status === "done" || F.status === "stopped") && F.text.length > 0, Le = F?.status === "done" && F.stats ? $a(F.stats) : null;
  return /* @__PURE__ */ l("div", { className: ue(s.root, B), children: [
    /* @__PURE__ */ l("section", { className: s.card, "aria-label": `${e} prompt`, onKeyDown: $t, children: [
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
              "aria-expanded": w === "version",
              "data-state": w === "version" ? "open" : "closed",
              "aria-label": `Version ${b.label}${Ee ? ", in production" : H ? ", draft" : ""}. Open versions`,
              className: s.chip,
              onClick: () => y((i) => i === "version" ? null : "version"),
              children: [
                /* @__PURE__ */ t("span", { className: s.chipVersion, children: b.label }),
                xe && /* @__PURE__ */ l(de, { value: xe, className: s.chipState, reduced: k, children: [
                  Ee && /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  xe === "Draft" && /* @__PURE__ */ t("span", { className: s.draftDot, "aria-hidden": "true" }),
                  xe
                ] }),
                /* @__PURE__ */ t(Yt, { className: s.chevron })
              ]
            }
          ),
          H && _ && /* @__PURE__ */ t("span", { className: s.saveState, "data-state": _, role: "status", children: /* @__PURE__ */ t(de, { value: _, reduced: k, children: Ea[_] }) })
        ] }),
        /* @__PURE__ */ l("div", { className: s.headerEnd, children: [
          H && D && /* @__PURE__ */ t(
            Z,
            {
              ref: Be,
              variant: "primary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": w === "publish",
              onClick: Lt,
              children: "Publish"
            }
          ),
          d
        ] })
      ] }),
      /* @__PURE__ */ l(Kt, { value: ee, onValueChange: (i) => be(i), className: s.editor, children: [
        /* @__PURE__ */ l("div", { className: s.editorBar, children: [
          /* @__PURE__ */ t(Ht, { "aria-label": "Prompt part", children: at.map((i) => {
            const A = !!G && G[i.id] !== $[i.id];
            return /* @__PURE__ */ l(Ut, { value: i.id, children: [
              i.tab,
              A && /* @__PURE__ */ l(ne, { children: [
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
            /* @__PURE__ */ t(Z, { variant: "secondary", size: "xs", onClick: Ue, children: "Back to editing" })
          ] }, "diff") : We !== void 0 && /* @__PURE__ */ t("div", { className: s.cornerItem, children: /* @__PURE__ */ l("span", { className: s.tokens, children: [
            /* @__PURE__ */ t(_a, { value: We }),
            /* @__PURE__ */ t("span", { children: "tokens" })
          ] }) }, "tokens") })
        ] }),
        /* @__PURE__ */ t(Me, { reduced: k, children: /* @__PURE__ */ l("div", { className: s.editorStack, children: [
          at.map((i) => {
            const A = !!G || ee !== i.id;
            return /* @__PURE__ */ t(Wt, { value: i.id, forceMount: !0, tabIndex: -1, className: s.pane, "data-hidden": A || void 0, inert: A, children: /* @__PURE__ */ t(
              Ca,
              {
                value: $[i.id],
                onChange: (Q) => xt(i.id, Q),
                variables: De,
                toneOf: Te,
                label: i.label,
                missing: wt,
                activeVariable: gt,
                flash: _t,
                onChipClick: Mt,
                onSubmit: Ne,
                placeholder: i.placeholder,
                readOnly: A || !H,
                "aria-describedby": `${V}-hint`,
                tabIndex: A ? -1 : 0
              }
            ) }, i.id);
          }),
          G && _e && /* @__PURE__ */ t("div", { className: s.diffPane, role: "region", "aria-label": `Changes from ${G.label} to ${b.label}, ${ee} prompt`, children: /* @__PURE__ */ t("div", { className: s.diffText, children: _e.runs.map((i, A) => /* @__PURE__ */ t(La, { run: i, toneOf: Te }, A)) }) })
        ] }) }),
        /* @__PURE__ */ t("div", { className: s.hint, id: `${V}-hint`, children: !G && !H ? (
          // The read-only note wraps on narrow cards, so it stays out of the one-line Swap.
          /* @__PURE__ */ l("span", { className: s.readOnly, children: [
            b.label,
            " is published and read-only.",
            (M || v) && /* @__PURE__ */ l(Z, { variant: "secondary", size: "xs", onClick: Tt, children: [
              /* @__PURE__ */ t(on, { width: 13, height: 13 }),
              M ? `Open draft ${M.label}` : "Edit as new draft"
            ] })
          ] })
        ) : /* @__PURE__ */ t(de, { value: G ? `compare-${G.id}` : "edit", reduced: k, children: G ? /* @__PURE__ */ l(ne, { children: [
          /* @__PURE__ */ l("span", { className: s.hintVersions, children: [
            G.label,
            " to ",
            b.label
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
        /* @__PURE__ */ t(Me, { reduced: k, children: /* @__PURE__ */ t("div", { className: s.fields, children: He.map((i) => /* @__PURE__ */ t("div", { className: s.field, "data-tone": Te(i), "data-wide": Nt(i) || void 0, children: /* @__PURE__ */ t(
          Ze,
          {
            id: `${V}-field-${i}`,
            label: /* @__PURE__ */ l("span", { className: s.fieldLabel, children: [
              /* @__PURE__ */ t("span", { className: s.fieldDot, "aria-hidden": "true" }),
              i
            ] }),
            size: "sm",
            className: s.input,
            spellCheck: !1,
            autoComplete: "off",
            placeholder: "Empty",
            value: a[i] ?? "",
            onChange: (A) => {
              const Q = A.target.value;
              h((Rt) => ({ ...Rt, [i]: Q })), vt({ name: i, at: performance.now() });
            },
            onFocus: () => Pe(i),
            onBlur: () => Pe((A) => A === i ? null : A)
          }
        ) }, i)) }) }),
        /* @__PURE__ */ l("div", { className: s.runRow, children: [
          u.length > 0 ? /* @__PURE__ */ t(
            zt,
            {
              label: "Test case",
              size: "sm",
              options: u.map((i) => ({ value: i.id, label: i.label })),
              value: ge?.id ?? "",
              onValueChange: kt,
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
              onClick: te ? bt : Ne,
              children: [
                /* @__PURE__ */ l("span", { className: s.runIcon, "aria-hidden": "true", children: [
                  /* @__PURE__ */ t(Jt, { "data-on": !te || void 0 }),
                  /* @__PURE__ */ t(lt, { "data-on": te || void 0 })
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
      /* @__PURE__ */ t(Me, { className: s.outputFrame, hold: te, reduced: k, children: /* @__PURE__ */ t("div", { className: s.output, "data-state": F?.status ?? "idle", children: !F || !ke ? /* @__PURE__ */ t("div", { className: s.outputIdle, children: ge ? /* @__PURE__ */ l("span", { children: [
        "Run ",
        /* @__PURE__ */ t("span", { className: s.idleCase, children: ge.label }),
        " to see the reply here."
      ] }) : /* @__PURE__ */ t("span", { children: "Run the prompt to see the reply here." }) }) : /* @__PURE__ */ l(ne, { children: [
        /* @__PURE__ */ l("div", { className: s.outputHead, children: [
          /* @__PURE__ */ t(de, { value: `${F.status}:${F.caseLabel}`, className: s.outputStatus, reduced: k, children: /* @__PURE__ */ l("span", { className: s.outputStatusInner, "data-status": F.status, children: [
            ke.icon,
            /* @__PURE__ */ t("span", { className: ke.shimmer ? s.shimmer : void 0, children: ke.label }),
            F.caseLabel && /* @__PURE__ */ t("span", { className: s.outputCase, children: F.caseLabel })
          ] }) }),
          /* @__PURE__ */ t("span", { className: s.outputCopy, "data-on": qe || void 0, children: /* @__PURE__ */ t(Aa, { text: F.text, disabled: !qe }) })
        ] }),
        /* @__PURE__ */ t("div", { className: s.outputBody, children: /* @__PURE__ */ t("div", { className: s.outputRun, children: F.status === "error" ? /* @__PURE__ */ l("div", { className: s.errorBox, role: "alert", children: [
          /* @__PURE__ */ t("p", { className: s.errorText, children: F.error }),
          /* @__PURE__ */ t(Z, { variant: "secondary", size: "sm", onClick: Ne, children: "Retry" })
        ] }) : /* @__PURE__ */ t("div", { ref: ze, className: s.reply, "aria-busy": te || void 0 }) }) }),
        Le && /* @__PURE__ */ t("div", { className: s.outputFoot, children: /* @__PURE__ */ t(de, { value: Le, className: s.outputFootText, reduced: k, children: Le }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ t("div", { className: s.srOnly, role: "status", "aria-live": "polite", children: O }),
    /* @__PURE__ */ t(
      Qe,
      {
        open: w === "version",
        anchor: fe,
        align: "start",
        label: "Versions",
        className: s.versionMenu,
        onClose: () => y(null),
        initialFocus: () => Fe.current?.querySelector('[aria-checked="true"]'),
        reduced: k,
        children: /* @__PURE__ */ t(
          ba,
          {
            versions: o,
            openId: b.id,
            productionId: n,
            pickId: R,
            canUndo: !!x,
            now: j,
            reduced: k,
            listRef: Fe,
            onPick: ae,
            onOpen: jt,
            onCompare: Ct,
            onPromote: N && St,
            onUndo: Dt,
            onDiscard: H && T ? Et : void 0
          }
        )
      }
    ),
    /* @__PURE__ */ t(
      Qe,
      {
        open: w === "publish",
        anchor: Be,
        align: "end",
        label: `Publish ${b.label}`,
        className: s.publishMenu,
        onClose: () => y(null),
        initialFocus: () => Oe.current,
        reduced: k,
        children: /* @__PURE__ */ l(
          "form",
          {
            className: s.publishForm,
            onSubmit: (i) => {
              i.preventDefault(), At();
            },
            children: [
              /* @__PURE__ */ l("p", { className: s.publishTitle, children: [
                "Publish ",
                b.label
              ] }),
              /* @__PURE__ */ t("p", { className: s.publishText, children: "Published versions are read-only. Edit one later and it starts a new draft." }),
              /* @__PURE__ */ t(
                Ze,
                {
                  ref: Oe,
                  label: "Change note",
                  size: "sm",
                  placeholder: "What changed",
                  value: U.message,
                  onChange: (i) => {
                    const A = i.target.value;
                    Y((Q) => ({ ...Q, message: A }));
                  }
                }
              ),
              /* @__PURE__ */ l("label", { className: s.publishToggle, children: [
                /* @__PURE__ */ t("span", { children: "Promote to production" }),
                /* @__PURE__ */ t(Vt, { checked: U.activate, onCheckedChange: (i) => Y((A) => ({ ...A, activate: i })), "aria-label": "Promote to production" })
              ] }),
              /* @__PURE__ */ l("div", { className: s.publishActions, children: [
                /* @__PURE__ */ t(Z, { type: "button", variant: "secondary", size: "sm", onClick: () => y(null), children: "Cancel" }),
                /* @__PURE__ */ t(Z, { type: "submit", variant: "primary", size: "sm", loading: U.pending, children: U.activate ? "Publish and promote" : "Publish" })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const Ra = [];
export {
  Ja as PromptStudio
};
