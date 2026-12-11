import "./prompt-studio.css";
import { jsx as t, jsxs as l, Fragment as se } from "react/jsx-runtime";
import { useRef as P, useEffect as ae, useLayoutEffect as oe, useState as H, useId as at, Fragment as It } from "react";
import { Button as G, IconButton as Pt } from "./button.js";
import { Input as qe } from "./input.js";
import { u as Bt } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as Ft } from "./segmented-control.js";
import { Switch as Ot } from "./switch.js";
import { Tabs as zt, TabsList as Vt, TabsTrigger as Kt, TabsContent as Ht } from "./tabs.js";
import { S as Ut, T as ot } from "./chunks/spring-D7E6BJgv.js";
import { createPortal as it } from "react-dom";
import { S as jt } from "./chunks/swap-BqmEHyVP.js";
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
}, Wt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), qt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), ct = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), lt = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), Zt = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Gt = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "5", cy: "6", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 6h5a2 2 0 0 1 2 2v7" }),
  /* @__PURE__ */ t("path", { d: "m15 9-3-3 3-3" }),
  /* @__PURE__ */ t("circle", { cx: "19", cy: "18", r: "3" }),
  /* @__PURE__ */ t("path", { d: "M12 18H7a2 2 0 0 1-2-2V9" }),
  /* @__PURE__ */ t("path", { d: "m9 15 3 3-3 3" })
] }), Xt = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "m18 9-6-6-6 6" }),
  /* @__PURE__ */ t("path", { d: "M12 3v14" }),
  /* @__PURE__ */ t("path", { d: "M5 21h14" })
] }), Yt = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "M12 5v14" })
] }), Jt = (e) => /* @__PURE__ */ l("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...e, children: [
  /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), Qt = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
  /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
] }), en = (e) => /* @__PURE__ */ l("svg", { ...J, ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 6h18" }),
  /* @__PURE__ */ t("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }),
  /* @__PURE__ */ t("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" })
] }), tn = (e) => /* @__PURE__ */ t("svg", { ...J, ...e, children: /* @__PURE__ */ t("path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }) }), dt = 17.5, nn = 25;
function ut(e, o, n) {
  const r = P(null), c = P(n);
  if (c.current = n, !r.current) {
    const p = Array.from({ length: e }, () => new Ut(0, { omega: o, eps: 0.01 })), u = new ot((g) => {
      for (const d of p) d.step(g);
      return c.current(p.map((d) => d.x)), !p.every((d) => d.resting);
    });
    r.current = { springs: p, ticker: u };
  }
  ae(() => () => r.current?.ticker.stop(), []);
  const m = r.current;
  return {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(p, u) {
      p.forEach((g, d) => u ? m.springs[d].target = g : m.springs[d].snap(g)), u ? m.ticker.kick() : (m.ticker.stop(), c.current(m.springs.map((g) => g.x)));
    },
    get value() {
      return m.springs.map((p) => p.x);
    },
    get target() {
      return m.springs.map((p) => p.target);
    }
  };
}
const pt = "[A-Za-z_][\\w.-]*", Ce = new RegExp(`\\{\\{\\s*(${pt})\\s*\\}\\}`, "g");
function Ze(e) {
  return e.replace(Ce, "{{$1}}");
}
function ht(e) {
  const o = [];
  let n = 0;
  for (const r of e.matchAll(Ce))
    r.index > n && o.push({ kind: "text", text: e.slice(n, r.index) }), o.push({ kind: "var", name: r[1] }), n = r.index + r[0].length;
  return n < e.length && o.push({ kind: "text", text: e.slice(n) }), o;
}
function Ge(...e) {
  const o = /* @__PURE__ */ new Set();
  for (const n of e) for (const r of n.matchAll(Ce)) o.add(r[1]);
  return [...o];
}
function Le(e, o) {
  return e.replace(Ce, (n, r) => o[r] || n);
}
function sn(e) {
  return e < 1e-4 ? "<$0.0001" : e < 0.01 ? `$${e.toFixed(4)}` : e < 1 ? `$${e.toFixed(3)}` : `$${e.toFixed(2)}`;
}
function rn(e) {
  return `${(e / 1e3).toFixed(2)} s`;
}
const an = 864e5;
function on(e, o) {
  const n = Math.floor((o - Date.parse(e)) / an);
  return n < 1 ? "today" : n === 1 ? "yesterday" : n < 7 ? `${n} days ago` : n < 14 ? "last week" : n < 30 ? `${Math.floor(n / 7)} weeks ago` : n < 60 ? "last month" : n < 365 ? `${Math.floor(n / 30)} months ago` : n < 730 ? "last year" : `${Math.floor(n / 365)} years ago`;
}
const ye = (e) => /^\s/.test(e);
function Xe(e) {
  const o = { words: [], gaps: [] };
  let n = "";
  for (const r of e.matchAll(new RegExp(`\\{\\{${pt}\\}\\}|\\s+|[^\\s{]+|\\{`, "g"))) {
    if (ye(r[0]) && !/\n[^\S\n]*\n/.test(r[0])) {
      n += r[0];
      continue;
    }
    o.words.push(r[0]), o.gaps.push(n), n = "";
  }
  return o.gaps.push(n), o;
}
function cn(e, o) {
  let n = 0;
  for (; n < e.length && n < o.length && e[n] === o[n]; ) n++;
  let r = 0;
  for (; r < e.length - n && r < o.length - n && e[e.length - 1 - r] === o[o.length - 1 - r]; ) r++;
  const c = e.length - n - r, m = o.length - n - r, p = Array.from({ length: c + 1 }, () => new Uint16Array(m + 1));
  for (let _ = c - 1; _ >= 0; _--)
    for (let h = m - 1; h >= 0; h--)
      p[_][h] = e[n + _] === o[n + h] ? p[_ + 1][h + 1] + 1 : Math.max(p[_ + 1][h], p[_][h + 1]);
  const u = [];
  for (let _ = 0; _ < n; _++) u.push({ kind: "same", i: _, j: _ });
  let g = 0, d = 0;
  for (; g < c || d < m; )
    g < c && d < m && e[n + g] === o[n + d] ? u.push({ kind: "same", i: n + g++, j: n + d++ }) : d >= m || g < c && p[g + 1][d] >= p[g][d + 1] ? u.push({ kind: "del", i: n + g++, j: n + d }) : u.push({ kind: "add", i: n + g, j: n + d++ });
  for (let _ = r; _ > 0; _--) u.push({ kind: "same", i: e.length - _, j: o.length - _ });
  return u;
}
function Ye(e, o) {
  let n = 0, r = e.length;
  for (; n < r && ye(o[e[n]]); ) n++;
  for (; r > n && ye(o[e[r - 1]]); ) r--;
  return [e.slice(0, n), e.slice(n, r), e.slice(r)];
}
function ln(e, o) {
  const n = Xe(e), r = Xe(o), c = cn(n.words, r.words), m = [], p = (d, _) => {
    if (!_) return;
    const h = m[m.length - 1];
    h && h.kind === d ? h.text += _ : m.push({ kind: d, text: _ });
  };
  let u = 0, g = 0;
  for (let d = 0; d < c.length; ) {
    const _ = c[d];
    if (_.kind === "same") {
      p("same", r.gaps[_.j] + r.words[_.j]), d++;
      continue;
    }
    const h = [], E = [];
    for (; d < c.length && c[d].kind !== "same"; d++)
      c[d].kind === "del" ? h.push(c[d].i) : E.push(c[d].j);
    p("same", E.length ? r.gaps[E[0]] : n.gaps[h[0]]);
    const [B, v, S] = Ye(E, r.words), [, D] = Ye(h, n.words);
    for (const x of B) p("same", r.words[x]);
    D.length && p("del", D.map((x, F) => (F ? n.gaps[x] : "") + n.words[x]).join("")), v.length && p("add", v.map((x, F) => (F ? r.gaps[x] : "") + r.words[x]).join(""));
    for (const x of S) p("same", r.gaps[x] + r.words[x]);
    g += D.filter((x) => !ye(n.words[x])).length, u += v.filter((x) => !ye(r.words[x])).length;
  }
  return p("same", r.gaps[r.words.length]), { runs: m, added: u, removed: g };
}
const dn = "_root_1565s_2", un = "_layer_1565s_3", pn = "_card_1565s_72", hn = "_srOnly_1565s_82", mn = "_header_1565s_95", fn = "_titleGroup_1565s_105", gn = "_title_1565s_105", _n = "_chip_1565s_124", vn = "_chipVersion_1565s_129", yn = "_chipState_1565s_134", bn = "_liveDot_1565s_138", wn = "_draftDot_1565s_146", Nn = "_saveState_1565s_154", xn = "_headerEnd_1565s_166", kn = "_chevron_1565s_175", Cn = "_swap_1565s_186", Sn = "_swapItem_1565s_194", Dn = "_editor_1565s_225", Tn = "_editorBar_1565s_230", An = "_tabDot_1565s_238", En = "_corner_1565s_246", Ln = "_cornerItem_1565s_251", Mn = "_tokens_1565s_266", $n = "_roll_1565s_277", Rn = "_rollDigits_1565s_282", In = "_rollCol_1565s_287", Pn = "_rollStrip_1565s_292", Bn = "_diffStats_1565s_299", Fn = "_statAdd_1565s_306", On = "_statRemove_1565s_310", zn = "_autoHeight_1565s_314", Vn = "_editorStack_1565s_318", Kn = "_pane_1565s_324", Hn = "_diffPane_1565s_325", Un = "_editable_1565s_345", jn = "_diffText_1565s_346", Wn = "_varChip_1565s_366", qn = "_added_1565s_409", Zn = "_removed_1565s_410", Gn = "_diffLead_1565s_428", Xn = "_diffSign_1565s_432", Yn = "_hint_1565s_447", Jn = "_hintKey_1565s_454", Qn = "_hintVersions_1565s_464", es = "_legendAdd_1565s_469", ts = "_legendRemove_1565s_470", ns = "_vars_1565s_487", ss = "_fields_1565s_491", rs = "_field_1565s_491", as = "_fieldLabel_1565s_509", os = "_fieldDot_1565s_519", is = "_suggestDot_1565s_520", cs = "_input_1565s_528", ls = "_runRow_1565s_532", ds = "_run_1565s_532", us = "_runIcon_1565s_546", ps = "_runLabel_1565s_547", hs = "_runKeys_1565s_576", ms = "_outputFrame_1565s_587", fs = "_output_1565s_587", gs = "_outputIdle_1565s_601", _s = "_idleCase_1565s_609", vs = "_outputHead_1565s_613", ys = "_outputStatus_1565s_622", bs = "_outputStatusInner_1565s_626", ws = "_statusIcon_1565s_632", Ns = "_shimmer_1565s_655", xs = "_outputCase_1565s_673", ks = "_outputCopy_1565s_682", Cs = "_outputBody_1565s_697", Ss = "_reply_1565s_707", Ds = "_replyParagraph_1565s_717", Ts = "_chunk_1565s_723", As = "_errorBox_1565s_727", Es = "_errorText_1565s_736", Ls = "_outputFoot_1565s_742", Ms = "_outputFootText_1565s_750", $s = "_popper_1565s_761", Rs = "_menu_1565s_769", Is = "_versionMenu_1565s_809", Ps = "_publishMenu_1565s_813", Bs = "_publishForm_1565s_817", Fs = "_publishTitle_1565s_825", Os = "_publishText_1565s_830", zs = "_publishToggle_1565s_836", Vs = "_publishActions_1565s_844", Ks = "_versionList_1565s_850", Hs = "_menuActions_1565s_851", Us = "_versionRow_1565s_856", js = "_avatar_1565s_885", Ws = "_versionText_1565s_907", qs = "_versionMessage_1565s_913", Zs = "_versionMeta_1565s_919", Gs = "_versionMetaText_1565s_929", Xs = "_versionLabel_1565s_936", Ys = "_versionSlot_1565s_941", Js = "_draftMarker_1565s_946", Qs = "_prodMarker_1565s_958", er = "_menuAction_1565s_851", tr = "_menuStatus_1565s_991", nr = "_menuUndo_1565s_1004", sr = "_suggest_1565s_520", rr = "_suggestList_1565s_1026", ar = "_suggestOption_1565s_1033", or = "_suggestIcon_1565s_1052", ir = "_suggestName_1565s_1060", cr = "_suggestNew_1565s_1064", lr = "_readOnly_1565s_1153", s = {
  root: dn,
  layer: un,
  card: pn,
  srOnly: hn,
  header: mn,
  titleGroup: fn,
  title: gn,
  chip: _n,
  chipVersion: vn,
  chipState: yn,
  liveDot: bn,
  draftDot: wn,
  saveState: Nn,
  headerEnd: xn,
  chevron: kn,
  swap: Cn,
  swapItem: Sn,
  editor: Dn,
  editorBar: Tn,
  tabDot: An,
  corner: En,
  cornerItem: Ln,
  tokens: Mn,
  roll: $n,
  rollDigits: Rn,
  rollCol: In,
  rollStrip: Pn,
  diffStats: Bn,
  statAdd: Fn,
  statRemove: On,
  autoHeight: zn,
  editorStack: Vn,
  pane: Kn,
  diffPane: Hn,
  editable: Un,
  diffText: jn,
  varChip: Wn,
  added: qn,
  removed: Zn,
  diffLead: Gn,
  diffSign: Xn,
  hint: Yn,
  hintKey: Jn,
  hintVersions: Qn,
  legendAdd: es,
  legendRemove: ts,
  vars: ns,
  fields: ss,
  field: rs,
  fieldLabel: as,
  fieldDot: os,
  suggestDot: is,
  input: cs,
  runRow: ls,
  run: ds,
  runIcon: us,
  runLabel: ps,
  runKeys: hs,
  outputFrame: ms,
  output: fs,
  outputIdle: gs,
  idleCase: _s,
  outputHead: vs,
  outputStatus: ys,
  outputStatusInner: bs,
  statusIcon: ws,
  shimmer: Ns,
  outputCase: xs,
  outputCopy: ks,
  outputBody: Cs,
  reply: Ss,
  replyParagraph: Ds,
  chunk: Ts,
  errorBox: As,
  errorText: Es,
  outputFoot: Ls,
  outputFootText: Ms,
  popper: $s,
  menu: Rs,
  versionMenu: Is,
  publishMenu: Ps,
  publishForm: Bs,
  publishTitle: Fs,
  publishText: Os,
  publishToggle: zs,
  publishActions: Vs,
  versionList: Ks,
  menuActions: Hs,
  versionRow: Us,
  avatar: js,
  versionText: Ws,
  versionMessage: qs,
  versionMeta: Zs,
  versionMetaText: Gs,
  versionLabel: Xs,
  versionSlot: Ys,
  draftMarker: Js,
  prodMarker: Qs,
  menuAction: er,
  menuStatus: tr,
  menuUndo: nr,
  suggest: sr,
  suggestList: rr,
  suggestOption: ar,
  suggestIcon: or,
  suggestName: ir,
  suggestNew: cr,
  readOnly: lr
}, ue = (...e) => e.filter(Boolean).join(" ");
function de({ value: e, children: o, className: n, reduced: r }) {
  return /* @__PURE__ */ t(jt, { swapKey: e, reduced: r, className: ue(s.swap, n), itemClassName: s.swapItem, width: { omega: nn, eps: 0.01 }, children: o });
}
const dr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function ur({ value: e }) {
  const o = [...String(e)];
  return /* @__PURE__ */ l("span", { className: s.roll, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: e }),
    /* @__PURE__ */ t("span", { className: s.rollDigits, "aria-hidden": "true", children: o.map((n, r) => /* @__PURE__ */ t("span", { className: s.rollCol, children: /* @__PURE__ */ t("span", { className: s.rollStrip, style: { "--d": n }, children: dr.map((c) => /* @__PURE__ */ t("span", { children: c }, c)) }) }, o.length - r)) })
  ] });
}
function Me({ children: e, className: o, hold: n = !1, reduced: r }) {
  const c = P(null), m = P(null), p = P(!1), u = P(null), g = P({ reduced: r });
  g.current = { reduced: r };
  const d = ut(1, dt, ([h]) => {
    c.current && (c.current.style.height = `${h}px`);
  }), _ = (h) => {
    const E = m.current;
    if (!E) return;
    const B = Math.max(Math.ceil(E.getBoundingClientRect().height), u.current ?? 0);
    d.set([B], p.current && !g.current.reduced), p.current = !0;
  };
  return oe(() => {
    u.current = n ? c.current?.getBoundingClientRect().height ?? 0 : null, _();
  }, [n]), oe(() => {
    const h = m.current;
    if (!h) return;
    const E = new ResizeObserver(() => _());
    return E.observe(h), () => E.disconnect();
  }, []), /* @__PURE__ */ t("div", { ref: c, className: ue(s.autoHeight, o), children: /* @__PURE__ */ t("div", { ref: m, children: e }) });
}
function pr(e, o, n) {
  return e === "ArrowRight" || e === "ArrowDown" ? (o + 1) % n : e === "ArrowLeft" || e === "ArrowUp" ? (o - 1 + n) % n : e === "Home" ? 0 : e === "End" ? n - 1 : null;
}
function Je({
  open: e,
  anchor: o,
  align: n,
  label: r,
  className: c,
  onClose: m,
  initialFocus: p,
  reduced: u,
  children: g
}) {
  const [d, _] = H(e);
  e && !d && _(!0);
  const h = P(null), E = P(null), B = P(m);
  return B.current = m, ae(() => {
    if (e || !d) return;
    const v = setTimeout(() => _(!1), u ? 0 : 160);
    return () => clearTimeout(v);
  }, [e, d, u]), oe(() => {
    if (!d) return;
    const v = () => {
      const S = o.current?.getBoundingClientRect(), D = h.current;
      if (!S || !D) return;
      const x = D.offsetWidth, F = D.offsetHeight, V = Math.min(Math.max(8, n === "start" ? S.left : S.right - x), innerWidth - x - 8), k = S.bottom + 6, C = k + F > innerHeight - 8 && S.top - 6 - F >= 8 ? S.top - 6 - F : k, A = (K) => Math.round(K * devicePixelRatio) / devicePixelRatio;
      D.style.transform = `translate(${A(V)}px, ${A(C)}px)`;
    };
    return v(), addEventListener("resize", v), addEventListener("scroll", v, !0), () => {
      removeEventListener("resize", v), removeEventListener("scroll", v, !0);
    };
  }, [d, o, n]), oe(() => {
    e && p()?.focus({ preventScroll: !0 });
  }, [e]), ae(() => {
    if (!e) return;
    const v = (S) => {
      const D = S.target;
      E.current?.contains(D) || o.current?.contains(D) || B.current();
    };
    return document.addEventListener("pointerdown", v, !0), () => document.removeEventListener("pointerdown", v, !0);
  }, [e, o]), d ? it(
    /* @__PURE__ */ t("div", { className: s.layer, children: /* @__PURE__ */ t("div", { ref: h, className: s.popper, children: /* @__PURE__ */ t(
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
          v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), B.current(), o.current?.focus());
        },
        onBlur: (v) => {
          const S = v.relatedTarget;
          e && S && !E.current?.contains(S) && !o.current?.contains(S) && B.current();
        },
        children: g
      }
    ) }) }),
    document.body
  ) : null;
}
function hr(e, o, n, r) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
  const c = pr(e.key, n, o.length);
  if (c === null) return;
  e.preventDefault(), r(o[c]), e.currentTarget.parentElement?.querySelectorAll('[role="radio"]')?.[c]?.focus();
}
const mr = (e) => e.split(/\s+/).map((o) => o[0]).slice(0, 2).join("");
function fr({
  versions: e,
  openId: o,
  productionId: n,
  pickId: r,
  canUndo: c,
  now: m,
  reduced: p,
  listRef: u,
  onPick: g,
  onOpen: d,
  onCompare: _,
  onPromote: h,
  onUndo: E,
  onDiscard: B
}) {
  const v = Math.max(0, e.findIndex((C) => C.id === r)), S = e[v], D = e.find((C) => C.id === n), x = D ? c ? `${D.label} is in production` : `Production serves ${D.label}` : "No version is in production", F = P(null), V = P(null), k = ut(2, dt, ([C, A]) => {
    F.current && (F.current.style.transform = C || A ? `translate(${C}px, ${A}px)` : "");
  });
  return oe(() => {
    const C = F.current;
    if (!C) {
      V.current = null;
      return;
    }
    const [A, K] = k.value, R = C.getBoundingClientRect(), q = { id: n, x: R.left - A, y: R.top - K }, b = V.current;
    V.current = q, !(!b || b.id === q.id || p) && (k.set([b.x - q.x + A, b.y - q.y + K], !1), k.set([0, 0], !0));
  }, [n, p]), /* @__PURE__ */ l(se, { children: [
    /* @__PURE__ */ t("div", { ref: u, className: s.versionList, role: "radiogroup", "aria-label": "Pick a version to open, compare or promote", children: e.map((C, A) => /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": A === v,
        tabIndex: A === v ? 0 : -1,
        className: s.versionRow,
        "data-on": A === v || void 0,
        onClick: () => g(C.id),
        onKeyDown: (K) => hr(K, e, v, (R) => g(R.id)),
        children: [
          /* @__PURE__ */ t("span", { className: s.avatar, role: "img", "aria-label": C.author.name, children: C.author.avatar ? /* @__PURE__ */ t("img", { alt: "", src: C.author.avatar, decoding: "async" }) : mr(C.author.name) }),
          /* @__PURE__ */ l("span", { className: s.versionText, children: [
            /* @__PURE__ */ t("span", { className: s.versionMessage, children: C.message }),
            /* @__PURE__ */ l("span", { className: s.versionMeta, children: [
              /* @__PURE__ */ l("span", { className: s.versionMetaText, children: [
                /* @__PURE__ */ t("span", { className: s.versionLabel, children: C.label }),
                " · ",
                C.author.name,
                " · ",
                on(C.createdAt, m)
              ] }),
              /* @__PURE__ */ l("span", { className: s.versionSlot, children: [
                C.status === "draft" && /* @__PURE__ */ t("span", { className: s.draftMarker, children: "Draft" }),
                C.id === n && /* @__PURE__ */ l("span", { ref: F, className: s.prodMarker, children: [
                  /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  "Production"
                ] })
              ] })
            ] })
          ] })
        ]
      },
      C.id
    )) }),
    /* @__PURE__ */ l("div", { className: s.menuActions, children: [
      /* @__PURE__ */ l(G, { variant: "ghost", size: "sm", className: s.menuAction, disabled: S.id === o, onClick: d, children: [
        /* @__PURE__ */ t(Qt, {}),
        "Open ",
        S.label
      ] }),
      /* @__PURE__ */ l(G, { variant: "ghost", size: "sm", className: s.menuAction, disabled: S.id === o, onClick: _, children: [
        /* @__PURE__ */ t(Gt, {}),
        "Compare with ",
        S.label
      ] }),
      h && /* @__PURE__ */ l(
        G,
        {
          variant: "ghost",
          size: "sm",
          className: s.menuAction,
          disabled: S.id === n || S.status === "draft",
          onClick: h,
          children: [
            /* @__PURE__ */ t(Xt, {}),
            "Promote to production"
          ]
        }
      ),
      B && /* @__PURE__ */ l(G, { variant: "ghost-danger", size: "sm", className: s.menuAction, onClick: B, children: [
        /* @__PURE__ */ t(en, {}),
        "Discard draft"
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: s.menuStatus, role: "status", children: [
      /* @__PURE__ */ t(de, { value: x, reduced: p, children: x }),
      c && /* @__PURE__ */ t("span", { className: s.menuUndo, children: /* @__PURE__ */ t(G, { variant: "secondary", size: "xs", onClick: E, children: "Undo" }) })
    ] })
  ] });
}
const re = "​", gr = /\{\{[A-Za-z_][\w.-]*\}\}$/, _r = /^\{\{[A-Za-z_][\w.-]*\}\}/, vr = /\{\{\s*([A-Za-z_][\w.-]*)?$/, yr = 600, Ie = (e) => e instanceof HTMLElement && e.dataset.var !== void 0;
function ve(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "").length : Ie(e) ? e.dataset.var.length + 4 : e.nodeName === "BR" ? 1 : [...e.childNodes].reduce((o, n) => o + ve(n), 0);
}
function mt(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "") : Ie(e) ? `{{${e.dataset.var}}}` : e.nodeName === "BR" ? `
` : [...e.childNodes].map(mt).join("");
}
function Re(e, o, n) {
  if (o === e) return [...e.childNodes].slice(0, n).reduce((c, m) => c + ve(m), 0);
  let r = 0;
  for (const c of e.childNodes) {
    if (c === o || c.contains(o))
      return c.nodeType === Node.TEXT_NODE ? r + c.data.slice(0, n).replaceAll(re, "").length : Ie(c) ? r + ve(c) : r + Re(c, o, n);
    r += ve(c);
  }
  return r;
}
function br(e, o) {
  let n = o;
  for (const r of e.childNodes) {
    const c = ve(r);
    if (r.nodeType === Node.TEXT_NODE && n <= c) {
      const m = r.data;
      let p = 0, u = 0;
      for (; u < m.length && (p < n || m[u] === re); )
        m[u] !== re && p++, u++;
      return [r, u];
    }
    if (r.nodeType !== Node.TEXT_NODE && n < c) return [e, [...e.childNodes].indexOf(r) + 1];
    n -= c;
  }
  return [e, e.childNodes.length];
}
function Qe(e, o) {
  const n = ht(o), r = [];
  n.forEach((u, g) => {
    if (u.kind === "text") return r.push(u.text);
    const d = n[g - 1], _ = n[g + 1];
    (!d || d.kind === "var" || d.text.endsWith(`
`)) && r.push(re), r.push({ name: u.name }), (!_ || _.kind === "text" && _.text.startsWith(`
`)) && r.push(re);
  }), o.endsWith(`
`) && r.push(re);
  const c = document.createDocumentFragment();
  let m = "";
  const p = () => {
    m && c.append(m), m = "";
  };
  for (const u of r) {
    if (typeof u == "string") {
      m += u;
      continue;
    }
    p();
    const g = document.createElement("span");
    g.contentEditable = "false", g.dataset.var = u.name, g.className = s.varChip, g.textContent = u.name, c.append(g);
  }
  p(), e.replaceChildren(c), e.dataset.empty = String(o === "");
}
function wr({
  value: e,
  onChange: o,
  variables: n,
  toneOf: r,
  label: c,
  missing: m,
  activeVariable: p = null,
  flash: u = null,
  onChipClick: g,
  onSubmit: d,
  placeholder: _,
  readOnly: h = !1,
  className: E,
  onKeyDown: B,
  ...v
}) {
  const S = at(), D = P(null), x = P(e), F = P({ past: [], future: [], typedAt: 0 }), V = P(null), [k, C] = H(null), A = P({ onChange: o, variables: n, toneOf: r, missing: m, activeVariable: p });
  A.current = { onChange: o, variables: n, toneOf: r, missing: m, activeVariable: p };
  const K = () => {
    const { toneOf: a, missing: f, activeVariable: w } = A.current;
    for (const T of D.current?.querySelectorAll("[data-var]") ?? []) {
      const L = T.dataset.var;
      T.dataset.tone = String(a(L)), T.toggleAttribute("data-missing", !!f?.includes(L)), T.toggleAttribute("data-active", w === L);
    }
  }, R = () => {
    const a = D.current, f = getSelection();
    if (!a || !f?.rangeCount || !a.contains(f.anchorNode)) return [x.current.length, x.current.length];
    const w = Re(a, f.anchorNode, f.anchorOffset), T = Re(a, f.focusNode, f.focusOffset);
    return [Math.min(w, T), Math.max(w, T)];
  }, q = (a) => {
    const f = D.current;
    if (!f || document.activeElement !== f) return;
    const [w, T] = br(f, a);
    getSelection()?.setBaseAndExtent(w, T, w, T);
  }, b = () => {
    const a = D.current;
    if (!a || document.activeElement !== a) return C(null);
    const [f, w] = R(), T = f === w ? x.current.slice(0, f).match(vr) : null;
    if (!T || V.current === T.index) return C(null);
    V.current = null;
    const L = T[1] ?? "", Q = A.current.variables, Z = Q.filter((y) => y.toLowerCase().startsWith(L.toLowerCase())).map((y) => ({ name: y }));
    if (L && !Q.includes(L) && Z.push({ name: L, add: !0 }), !Z.length) return C(null);
    const M = getSelection().getRangeAt(0), N = M.getClientRects()[0] ?? M.getBoundingClientRect();
    C((y) => ({ from: T.index, items: Z, active: y && y.from === T.index ? Math.min(y.active, Z.length - 1) : 0, x: N.left - 10, y: N.bottom + 6 }));
  }, U = (a, f, w, T) => {
    const L = F.current, Q = performance.now();
    (!w || Q - L.typedAt > yr) && L.past.push({ value: x.current, caret: T }), L.past.length > 200 && L.past.shift(), L.future = [], L.typedAt = w ? Q : 0;
    const Z = Ze(a);
    ie(Z, Ze(a.slice(0, f)).length);
  }, ie = (a, f) => {
    x.current = a, D.current && Qe(D.current, a), K(), q(f), A.current.onChange(a), b();
  }, pe = (a, f) => {
    const w = a.pop();
    w && (f.push({ value: x.current, caret: R()[0] }), F.current.typedAt = 0, ie(w.value, w.caret));
  }, he = () => pe(F.current.past, F.current.future), ce = () => pe(F.current.future, F.current.past), le = (a, f = !1) => {
    const [w, T] = R(), L = x.current;
    U(L.slice(0, w) + a + L.slice(T), w + a.length, f, w);
  }, I = (a, f, w) => {
    if (a === f) return;
    const T = x.current;
    U(T.slice(0, a) + T.slice(f), a, !1, w);
  }, te = () => {
    const [a, f] = R();
    if (a !== f) return I(a, f, a);
    const w = x.current.slice(0, a).match(/(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?\s*$/);
    I(a - w[0].length, a, a);
  }, be = (a) => {
    if (!k) return;
    const [f] = R(), w = x.current, T = `{{${a}}}`;
    U(w.slice(0, k.from) + T + w.slice(f), k.from + T.length, !1, f), C(null);
  };
  oe(() => {
    if (e === x.current && D.current?.dataset.empty !== void 0) return;
    const a = Math.min(R()[0], e.length);
    x.current = e, D.current && Qe(D.current, e), K(), q(a);
  }, [e]), oe(K, [m, p, r]), ae(() => {
    if (u)
      for (const a of D.current?.querySelectorAll(`[data-var="${CSS.escape(u.name)}"]`) ?? [])
        a.removeAttribute("data-flash"), a.offsetWidth, a.setAttribute("data-flash", "");
  }, [u?.at]), ae(() => {
    const a = D.current;
    if (!a) return;
    const f = (M) => {
      const [N, y] = R(), j = x.current, Y = N === y;
      switch (M.inputType) {
        case "insertText":
        case "insertReplacementText":
        case "insertFromPaste":
        case "insertFromDrop":
        case "insertFromYank": {
          M.preventDefault();
          const z = (M.data ?? M.dataTransfer?.getData("text/plain") ?? "").replace(/\r\n?/g, `
`);
          z && le(z, M.inputType === "insertText");
          return;
        }
        case "insertParagraph":
        case "insertLineBreak":
          return M.preventDefault(), le(`
`);
        case "deleteContentBackward": {
          if (M.preventDefault(), !Y) return I(N, y, N);
          const z = j.slice(0, N).match(gr), W = z ? z[0].length : j.codePointAt(N - 2) > 65535 ? 2 : 1;
          return I(Math.max(0, N - W), N, N);
        }
        case "deleteContentForward": {
          if (M.preventDefault(), !Y) return I(N, y, N);
          const z = j.slice(y).match(_r), W = z ? z[0].length : (j.codePointAt(y) ?? 0) > 65535 ? 2 : 1;
          return I(y, Math.min(j.length, y + W), y);
        }
        case "deleteWordBackward":
          return M.preventDefault(), te();
        case "deleteWordForward": {
          if (M.preventDefault(), !Y) return I(N, y, N);
          const z = j.slice(y).match(/^\s*(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?/);
          return I(y, y + z[0].length, y);
        }
        case "deleteSoftLineBackward":
        case "deleteHardLineBackward": {
          if (M.preventDefault(), !Y) return I(N, y, N);
          const z = j.lastIndexOf(`
`, N - 1) + 1;
          return I(z === N ? Math.max(0, N - 1) : z, N, N);
        }
        case "deleteSoftLineForward":
        case "deleteHardLineForward": {
          if (M.preventDefault(), !Y) return I(N, y, N);
          const z = j.indexOf(`
`, y);
          return I(y, z < 0 ? j.length : z === y ? y + 1 : z, y);
        }
        case "deleteByCut":
        case "deleteByDrag":
        case "deleteContent":
          return M.preventDefault(), I(N, y, N);
        case "historyUndo":
          return M.preventDefault(), he();
        case "historyRedo":
          return M.preventDefault(), ce();
        case "insertCompositionText":
          return;
        default:
          M.preventDefault();
      }
    }, w = (M) => {
      if (M.isComposing) return;
      const N = mt(a);
      if (N === x.current) return;
      const y = R()[0];
      U(N, y, !0, y);
    }, T = () => w(new InputEvent("input")), L = (M) => {
      const [N, y] = R();
      N !== y && (M.preventDefault(), M.clipboardData?.setData("text/plain", x.current.slice(N, y)), M.type === "cut" && I(N, y, N));
    }, Q = (M) => {
      M.preventDefault();
      const N = M.clipboardData?.getData("text/plain").replace(/\r\n?/g, `
`);
      N && le(N);
    }, Z = () => {
      document.activeElement === a && b();
    };
    return a.addEventListener("beforeinput", f), a.addEventListener("input", w), a.addEventListener("compositionend", T), a.addEventListener("copy", L), a.addEventListener("cut", L), a.addEventListener("paste", Q), document.addEventListener("selectionchange", Z), () => {
      a.removeEventListener("beforeinput", f), a.removeEventListener("input", w), a.removeEventListener("compositionend", T), a.removeEventListener("copy", L), a.removeEventListener("cut", L), a.removeEventListener("paste", Q), document.removeEventListener("selectionchange", Z);
    };
  }, []);
  const Se = (a) => {
    if (B?.(a), a.defaultPrevented) return;
    const f = a.metaKey || a.ctrlKey;
    if (h) {
      f && a.key === "Enter" && (a.preventDefault(), a.stopPropagation(), d?.());
      return;
    }
    if (k && !f) {
      const w = k.items.length;
      if (a.key === "ArrowDown" || a.key === "ArrowUp") {
        a.preventDefault();
        const T = (k.active + (a.key === "ArrowDown" ? 1 : w - 1)) % w;
        return C({ ...k, active: T });
      }
      if (a.key === "Enter" || a.key === "Tab")
        return a.preventDefault(), be(k.items[k.active].name);
      if (a.key === "Escape")
        return a.preventDefault(), a.stopPropagation(), V.current = k.from, C(null);
    }
    if (a.key === "Backspace" && a.ctrlKey && !a.metaKey)
      return a.preventDefault(), te();
    if (f && a.key === "Enter")
      return a.preventDefault(), a.stopPropagation(), d?.();
    if (f && a.key.toLowerCase() === "z")
      return a.preventDefault(), a.shiftKey ? ce() : he();
    a.ctrlKey && a.key.toLowerCase() === "y" && (a.preventDefault(), ce());
  }, me = k !== null;
  return /* @__PURE__ */ l(se, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        ref: D,
        className: ue(s.editable, E),
        contentEditable: !h,
        role: "textbox",
        "aria-multiline": "true",
        "aria-readonly": h || void 0,
        "aria-label": c,
        "aria-autocomplete": "list",
        "aria-controls": me ? S : void 0,
        "aria-activedescendant": me ? `${S}-${k.active}` : void 0,
        tabIndex: 0,
        spellCheck: !1,
        "data-placeholder": _,
        onKeyDown: Se,
        onBlur: () => C(null),
        onClick: (a) => {
          const f = a.target.closest?.("[data-var]");
          f instanceof HTMLElement && f.dataset.var && g?.(f.dataset.var);
        },
        ...v
      }
    ),
    me && it(
      /* @__PURE__ */ t("div", { className: ue(s.layer, s.suggest), style: { top: k.y, left: k.x }, children: /* @__PURE__ */ t("ul", { id: S, role: "listbox", "aria-label": "Variables", className: s.suggestList, children: k.items.map(({ name: a, add: f }, w) => /* @__PURE__ */ l(
        "li",
        {
          id: `${S}-${w}`,
          role: "option",
          "aria-selected": w === k.active,
          className: s.suggestOption,
          "data-tone": f ? void 0 : r(a),
          onMouseDown: (T) => T.preventDefault(),
          onMouseMove: () => w !== k.active && C({ ...k, active: w }),
          onClick: () => be(a),
          children: [
            f ? /* @__PURE__ */ t(Yt, { className: s.suggestIcon }) : /* @__PURE__ */ t("span", { className: s.suggestDot, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: s.suggestName, children: f ? /* @__PURE__ */ l(se, { children: [
              "Add ",
              /* @__PURE__ */ t("span", { className: s.suggestNew, children: a })
            ] }) : a })
          ]
        },
        f ? `+${a}` : a
      )) }) }),
      document.body
    )
  ] });
}
const et = 0.04, tt = /\n[^\S\n]*\n/;
class Nr {
  text = "";
  ended = !1;
  shown = 0;
  paragraph = null;
  /** Up to `n` whole words after what is shown, stopping at a blank line. */
  next(o) {
    const n = this.text, r = /^\s*/.exec(n.slice(this.shown))[0], c = this.shown > 0 && tt.test(r), m = this.shown === 0 || c ? this.shown + r.length : this.shown, p = /(\S+)(\s*)/g;
    p.lastIndex = this.shown + r.length;
    let u = -1;
    for (let g = 0; g < o; g++) {
      const d = p.exec(n);
      if (!d) break;
      const _ = d.index + d[1].length, h = !this.ended && d.index + d[0].length === n.length;
      if (h && !d[2]) break;
      const E = tt.test(d[2]) || h && d[2].includes(`
`);
      if (u = E ? _ : d.index + d[0].length, E) break;
    }
    return u < 0 ? null : { text: n.slice(m, u), fresh: c, end: u };
  }
  backlog() {
    return this.text.slice(this.shown).match(/\S+/g)?.length ?? 0;
  }
}
const nt = (e) => typeof e == "string" || Symbol.asyncIterator in e;
function xr(e, o) {
  const [n, r] = H(null), c = P(0), m = P(null), p = P(null), u = (h) => {
    p.current = h, r(h);
  }, g = () => {
    const h = m.current;
    h && (h.abort.abort(), h.ticker.stop(), m.current = null);
  };
  return ae(() => g, []), { run: n, start: (h) => {
    g();
    const E = ++c.current, B = new AbortController(), v = new Nr();
    let S;
    e.current?.replaceChildren();
    const D = { id: E, status: "thinking", caseLabel: h.caseLabel, text: "" };
    u(D), o(h.caseLabel ? `Running ${h.caseLabel}` : "Running the prompt");
    const x = (A) => {
      g(), u({ ...D, status: "error", error: A }), o(`Run failed. ${A}`);
    }, F = () => {
      g(), u({ ...D, status: "done", text: v.text.trim(), stats: S }), o(S ? `Reply ready, ${S.inputTokens + S.outputTokens} tokens` : "Reply ready");
    };
    let V = 0;
    const k = (A) => {
      if (V += A, V < et) return !0;
      V %= et;
      const K = v.backlog(), R = 3 + Math.floor(Math.random() * 4) + Math.max(0, Math.floor((K - 12) / 4)), q = v.next(R);
      if (!q)
        return v.ended ? (F(), !1) : !0;
      const b = e.current;
      if (b && q.text) {
        (!v.paragraph || q.fresh) && (v.paragraph = document.createElement("p"), v.paragraph.className = s.replyParagraph, b.append(v.paragraph));
        const U = document.createElement("span");
        U.className = s.chunk, U.textContent = q.text, v.paragraph.append(U);
      }
      return v.shown = q.end, p.current?.id === E && p.current.status === "thinking" && u({ ...D, status: "streaming" }), !0;
    }, C = new ot(k);
    m.current = { abort: B, ticker: C, stream: v }, C.kick(), (async () => {
      try {
        const A = await h.onRun(h.request, B.signal), K = nt(A) ? A : A.text;
        if (typeof K == "string") v.text = K;
        else
          for await (const R of K) {
            if (B.signal.aborted) return;
            v.text += R;
          }
        if (!nt(A) && A.stats && (S = await A.stats), B.signal.aborted) return;
        v.ended = !0;
      } catch (A) {
        if (B.signal.aborted) return;
        x(A instanceof Error ? A.message : String(A));
      }
    })();
  }, stop: () => {
    const h = m.current, E = p.current;
    if (!h || !E || E.status !== "thinking" && E.status !== "streaming") return;
    const B = h.stream.text.slice(0, h.stream.shown).trim();
    g(), u({ ...E, status: "stopped", text: B }), o("Run stopped");
  } };
}
const st = [
  { id: "system", tab: "System", label: "System prompt", placeholder: "Describe how the model should behave" },
  { id: "user", tab: "User", label: "User prompt", placeholder: "Write the message, with {{variables}}" }
], kr = 28, Cr = { unsaved: "Unsaved changes", saving: "Saving", saved: "Saved", error: "Not saved" };
function $e({ text: e, toneOf: o }) {
  return /* @__PURE__ */ t(se, { children: ht(e).map(
    (n, r) => n.kind === "text" ? /* @__PURE__ */ t(It, { children: n.text }, r) : /* @__PURE__ */ t("span", { className: s.varChip, "data-tone": o(n.name), "data-static": "", children: n.name }, r)
  ) });
}
function Sr({ run: e, toneOf: o }) {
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
function Dr({ text: e, disabled: o }) {
  const [n, r] = H(!1);
  return ae(() => {
    if (!n) return;
    const c = setTimeout(() => r(!1), 1400);
    return () => clearTimeout(c);
  }, [n]), /* @__PURE__ */ l(se, { children: [
    /* @__PURE__ */ t(
      Pt,
      {
        variant: "ghost",
        size: "sm",
        "aria-label": "Copy reply",
        "data-copy-state": n ? "copied" : "idle",
        disabled: o,
        onClick: () => navigator.clipboard?.writeText(e).then(() => r(!0), () => {
        }),
        children: n ? /* @__PURE__ */ t(lt, { width: 16, height: 16 }, "done") : /* @__PURE__ */ t(Jt, { width: 16, height: 16 }, "copy")
      }
    ),
    /* @__PURE__ */ t("span", { className: s.srOnly, role: "status", "aria-live": "polite", children: n ? "Copy reply: Copied" : "" })
  ] });
}
const Tr = {
  thinking: { label: "Thinking", shimmer: !0 },
  streaming: { label: "Writing", shimmer: !0 },
  done: { label: "Reply", icon: /* @__PURE__ */ t(lt, { className: s.statusIcon }) },
  stopped: { label: "Stopped", icon: /* @__PURE__ */ t(ct, { className: s.statusIcon }) },
  error: { label: "Run failed", icon: /* @__PURE__ */ t(Zt, { className: s.statusIcon }) }
}, rt = (e) => e.toLocaleString("en-US");
function Ar({ latencyMs: e, inputTokens: o, outputTokens: n, cachedTokens: r, costUsd: c }) {
  return [
    rn(e),
    `${rt(o + n)} tokens`,
    r ? `${rt(r)} cached` : "",
    c === null ? "unpriced" : sn(c)
  ].filter(Boolean).join(" · ");
}
function Kr({
  name: e,
  versions: o,
  productionId: n,
  onRun: r,
  versionId: c,
  defaultVersionId: m,
  onVersionIdChange: p,
  testCases: u = Er,
  variables: g,
  modelPicker: d,
  saveState: _,
  countTokens: h,
  now: E,
  onTemplateChange: B,
  onStartDraft: v,
  onPublish: S,
  onDiscardDraft: D,
  onPromote: x,
  className: F
}) {
  const V = at(), k = Bt(), C = E !== void 0 ? new Date(E).getTime() : Date.now(), [A, K] = H(m ?? null), R = o.find((i) => i.status === "draft"), q = c ?? A, b = o.find((i) => i.id === q) ?? R ?? o.find((i) => i.id === n) ?? o[0], U = b.status === "draft", ie = (i) => {
    c === void 0 && K(i), p?.(i);
  }, [pe, he] = H(!1);
  ae(() => {
    !pe || !R || (he(!1), ie(R.id));
  }, [pe, R]);
  const [ce, le] = H(() => ({ id: b.id, text: { system: b.system, user: b.user } }));
  let I = ce.text;
  if (ce.id !== b.id) {
    const i = { id: b.id, text: { system: b.system, user: b.user } };
    le(i), I = i.text;
  }
  const [te, be] = H("system"), [Se, me] = H(u[0]?.id ?? ""), [a, f] = H(() => ({ ...u[0]?.values })), [w, T] = H(null), [L, Q] = H(() => (o.find((i) => i.id !== b.id) ?? b).id), [Z, M] = H(null), [N, y] = H(null), [j, Y] = H({ message: "", activate: !0, pending: !1 }), [z, W] = H(""), [ft, Pe] = H(null), [gt, _t] = H(null), fe = P(null), Be = P(null), Fe = P(null), Oe = P(null), ze = P(null), { run: O, start: vt, stop: yt } = xr(ze, W), ge = u.find((i) => i.id === Se) ?? u[0], Ve = g ?? Ge(b.system, b.user), Ke = Ge(I.system, I.user), De = [...Ve, ...Ke.filter((i) => !Ve.includes(i))], Te = (i) => Math.max(0, De.indexOf(i)) % 4 + 1, He = De.filter((i) => Ke.includes(i)), bt = He.filter((i) => !a[i]), wt = (i) => Math.max((a[i] ?? "").length, ...u.map(($) => ($.values[i] ?? "").length)) > kr, X = Z ? o.find((i) => i.id === Z) : void 0, _e = X ? ln(X[te], I[te]) : null, ne = O?.status === "thinking" || O?.status === "streaming", we = (i) => o.find(($) => $.id === i)?.label ?? "", Nt = (i, $) => {
    if (!U || I[i] === $) return;
    const ee = { ...I, [i]: $ };
    le({ id: b.id, text: ee }), B?.(ee, b.id);
  }, Ne = () => {
    const i = { system: Le(I.system, a), user: Le(I.user, a) };
    vt({
      request: { template: I, rendered: i, values: { ...a }, versionId: b.id, testCaseId: ge?.id },
      caseLabel: ge?.label ?? "",
      onRun: r
    });
  }, xt = (i) => {
    const $ = u.find((ee) => ee.id === i);
    $ && (me(i), f({ ...$.values }), W(`${$.label} test case loaded`));
  }, kt = () => {
    M(null), ie(L), y(null), W(`${we(L)} opened`), fe.current?.focus();
  }, Ct = () => {
    M(L), y(null), W(`Comparing ${we(L)} with ${b.label}`), fe.current?.focus();
  }, Ue = () => {
    M(null), W("Back to editing");
  }, St = () => {
    const i = n;
    T(i ? { from: i, to: L } : null), x?.(L, i), W(`${we(L)} promoted to production.${i ? " Undo is available." : ""}`);
  }, Dt = () => {
    w && (T(null), x?.(w.from, w.to), W(`Promotion undone. Production serves ${we(w.from)}.`));
  }, Tt = () => {
    if (R) {
      ie(R.id), W(`${R.label} opened`);
      return;
    }
    he(!0), v?.(b.id), W(`Starting a draft from ${b.label}`);
  }, At = async () => {
    y(null), fe.current?.focus(), await D?.({ ...b, ...I }), W(`${b.label} discarded`);
  }, Et = () => {
    Y({ message: b.message, activate: !0, pending: !1 }), y((i) => i === "publish" ? null : "publish");
  }, Lt = async () => {
    if (!S || j.pending) return;
    const i = { message: j.message.trim(), activate: j.activate };
    Y(($) => ({ ...$, pending: !0 }));
    try {
      await S({ ...b, ...I }, i), y(null), W(`${b.label} published${i.activate ? " and promoted to production" : ""}`);
    } catch {
      W(`${b.label} was not published`);
    } finally {
      Y(($) => ({ ...$, pending: !1 }));
    }
  }, Mt = (i) => document.getElementById(`${V}-field-${i}`)?.focus(), $t = (i) => {
    (i.metaKey || i.ctrlKey) && i.key === "Enter" ? (i.preventDefault(), Ne()) : i.key === "Escape" && Z && (i.preventDefault(), Ue());
  }, Ae = n === b.id, xe = Ae ? "Production" : U ? "Draft" : b.id === o[0].id ? "Latest" : "", je = h?.(Le(I[te], a)), ke = O ? Tr[O.status] : null, We = !!O && (O.status === "done" || O.status === "stopped") && O.text.length > 0, Ee = O?.status === "done" && O.stats ? Ar(O.stats) : null;
  return /* @__PURE__ */ l("div", { className: ue(s.root, F), children: [
    /* @__PURE__ */ l("section", { className: s.card, "aria-label": `${e} prompt`, onKeyDown: $t, children: [
      /* @__PURE__ */ l("header", { className: s.header, children: [
        /* @__PURE__ */ l("div", { className: s.titleGroup, children: [
          /* @__PURE__ */ t("h2", { className: s.title, children: e }),
          /* @__PURE__ */ l(
            G,
            {
              ref: fe,
              variant: "secondary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": N === "version",
              "data-state": N === "version" ? "open" : "closed",
              "aria-label": `Version ${b.label}${Ae ? ", in production" : U ? ", draft" : ""}. Open versions`,
              className: s.chip,
              onClick: () => y((i) => i === "version" ? null : "version"),
              children: [
                /* @__PURE__ */ t("span", { className: s.chipVersion, children: b.label }),
                xe && /* @__PURE__ */ l(de, { value: xe, className: s.chipState, reduced: k, children: [
                  Ae && /* @__PURE__ */ t("span", { className: s.liveDot, "aria-hidden": "true" }),
                  xe === "Draft" && /* @__PURE__ */ t("span", { className: s.draftDot, "aria-hidden": "true" }),
                  xe
                ] }),
                /* @__PURE__ */ t(Wt, { className: s.chevron })
              ]
            }
          ),
          U && _ && /* @__PURE__ */ t("span", { className: s.saveState, "data-state": _, role: "status", children: /* @__PURE__ */ t(de, { value: _, reduced: k, children: Cr[_] }) })
        ] }),
        /* @__PURE__ */ l("div", { className: s.headerEnd, children: [
          U && S && /* @__PURE__ */ t(
            G,
            {
              ref: Be,
              variant: "primary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": N === "publish",
              onClick: Et,
              children: "Publish"
            }
          ),
          d
        ] })
      ] }),
      /* @__PURE__ */ l(zt, { value: te, onValueChange: (i) => be(i), className: s.editor, children: [
        /* @__PURE__ */ l("div", { className: s.editorBar, children: [
          /* @__PURE__ */ t(Vt, { "aria-label": "Prompt part", children: st.map((i) => {
            const $ = !!X && X[i.id] !== I[i.id];
            return /* @__PURE__ */ l(Kt, { value: i.id, children: [
              i.tab,
              $ && /* @__PURE__ */ l(se, { children: [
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
            /* @__PURE__ */ t(G, { variant: "secondary", size: "xs", onClick: Ue, children: "Back to editing" })
          ] }, "diff") : je !== void 0 && /* @__PURE__ */ t("div", { className: s.cornerItem, children: /* @__PURE__ */ l("span", { className: s.tokens, children: [
            /* @__PURE__ */ t(ur, { value: je }),
            /* @__PURE__ */ t("span", { children: "tokens" })
          ] }) }, "tokens") })
        ] }),
        /* @__PURE__ */ t(Me, { reduced: k, children: /* @__PURE__ */ l("div", { className: s.editorStack, children: [
          st.map((i) => {
            const $ = !!X || te !== i.id;
            return /* @__PURE__ */ t(Ht, { value: i.id, forceMount: !0, tabIndex: -1, className: s.pane, "data-hidden": $ || void 0, inert: $, children: /* @__PURE__ */ t(
              wr,
              {
                value: I[i.id],
                onChange: (ee) => Nt(i.id, ee),
                variables: De,
                toneOf: Te,
                label: i.label,
                missing: bt,
                activeVariable: ft,
                flash: gt,
                onChipClick: Mt,
                onSubmit: Ne,
                placeholder: i.placeholder,
                readOnly: $ || !U,
                "aria-describedby": `${V}-hint`,
                tabIndex: $ ? -1 : 0
              }
            ) }, i.id);
          }),
          X && _e && /* @__PURE__ */ t("div", { className: s.diffPane, role: "region", "aria-label": `Changes from ${X.label} to ${b.label}, ${te} prompt`, children: /* @__PURE__ */ t("div", { className: s.diffText, children: _e.runs.map((i, $) => /* @__PURE__ */ t(Sr, { run: i, toneOf: Te }, $)) }) })
        ] }) }),
        /* @__PURE__ */ t("div", { className: s.hint, id: `${V}-hint`, children: !X && !U ? (
          // The read-only note wraps on narrow cards, so it stays out of the one-line Swap.
          /* @__PURE__ */ l("span", { className: s.readOnly, children: [
            b.label,
            " is published and read-only.",
            (R || v) && /* @__PURE__ */ l(G, { variant: "secondary", size: "xs", onClick: Tt, children: [
              /* @__PURE__ */ t(tn, { width: 13, height: 13 }),
              R ? `Open draft ${R.label}` : "Edit as new draft"
            ] })
          ] })
        ) : /* @__PURE__ */ t(de, { value: X ? `compare-${X.id}` : "edit", reduced: k, children: X ? /* @__PURE__ */ l(se, { children: [
          /* @__PURE__ */ l("span", { className: s.hintVersions, children: [
            X.label,
            " to ",
            b.label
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
        /* @__PURE__ */ t(Me, { reduced: k, children: /* @__PURE__ */ t("div", { className: s.fields, children: He.map((i) => /* @__PURE__ */ t("div", { className: s.field, "data-tone": Te(i), "data-wide": wt(i) || void 0, children: /* @__PURE__ */ t(
          qe,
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
            onChange: ($) => {
              const ee = $.target.value;
              f((Rt) => ({ ...Rt, [i]: ee })), _t({ name: i, at: performance.now() });
            },
            onFocus: () => Pe(i),
            onBlur: () => Pe(($) => $ === i ? null : $)
          }
        ) }, i)) }) }),
        /* @__PURE__ */ l("div", { className: s.runRow, children: [
          u.length > 0 ? /* @__PURE__ */ t(
            Ft,
            {
              label: "Test case",
              size: "sm",
              options: u.map((i) => ({ value: i.id, label: i.label })),
              value: ge?.id ?? "",
              onValueChange: xt,
              className: s.cases
            }
          ) : /* @__PURE__ */ t("span", {}),
          /* @__PURE__ */ l(
            G,
            {
              variant: "primary",
              size: "sm",
              className: s.run,
              "aria-label": ne ? "Stop run" : "Run prompt",
              "aria-keyshortcuts": "Meta+Enter Control+Enter",
              "data-running": ne || void 0,
              onClick: ne ? yt : Ne,
              children: [
                /* @__PURE__ */ l("span", { className: s.runIcon, "aria-hidden": "true", children: [
                  /* @__PURE__ */ t(qt, { "data-on": !ne || void 0 }),
                  /* @__PURE__ */ t(ct, { "data-on": ne || void 0 })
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
      /* @__PURE__ */ t(Me, { className: s.outputFrame, hold: ne, reduced: k, children: /* @__PURE__ */ t("div", { className: s.output, "data-state": O?.status ?? "idle", children: !O || !ke ? /* @__PURE__ */ t("div", { className: s.outputIdle, children: ge ? /* @__PURE__ */ l("span", { children: [
        "Run ",
        /* @__PURE__ */ t("span", { className: s.idleCase, children: ge.label }),
        " to see the reply here."
      ] }) : /* @__PURE__ */ t("span", { children: "Run the prompt to see the reply here." }) }) : /* @__PURE__ */ l(se, { children: [
        /* @__PURE__ */ l("div", { className: s.outputHead, children: [
          /* @__PURE__ */ t(de, { value: `${O.status}:${O.caseLabel}`, className: s.outputStatus, reduced: k, children: /* @__PURE__ */ l("span", { className: s.outputStatusInner, "data-status": O.status, children: [
            ke.icon,
            /* @__PURE__ */ t("span", { className: ke.shimmer ? s.shimmer : void 0, children: ke.label }),
            O.caseLabel && /* @__PURE__ */ t("span", { className: s.outputCase, children: O.caseLabel })
          ] }) }),
          /* @__PURE__ */ t("span", { className: s.outputCopy, "data-on": We || void 0, children: /* @__PURE__ */ t(Dr, { text: O.text, disabled: !We }) })
        ] }),
        /* @__PURE__ */ t("div", { className: s.outputBody, children: /* @__PURE__ */ t("div", { className: s.outputRun, children: O.status === "error" ? /* @__PURE__ */ l("div", { className: s.errorBox, role: "alert", children: [
          /* @__PURE__ */ t("p", { className: s.errorText, children: O.error }),
          /* @__PURE__ */ t(G, { variant: "secondary", size: "sm", onClick: Ne, children: "Retry" })
        ] }) : /* @__PURE__ */ t("div", { ref: ze, className: s.reply, "aria-busy": ne || void 0 }) }) }),
        Ee && /* @__PURE__ */ t("div", { className: s.outputFoot, children: /* @__PURE__ */ t(de, { value: Ee, className: s.outputFootText, reduced: k, children: Ee }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ t("div", { className: s.srOnly, role: "status", "aria-live": "polite", children: z }),
    /* @__PURE__ */ t(
      Je,
      {
        open: N === "version",
        anchor: fe,
        align: "start",
        label: "Versions",
        className: s.versionMenu,
        onClose: () => y(null),
        initialFocus: () => Fe.current?.querySelector('[aria-checked="true"]'),
        reduced: k,
        children: /* @__PURE__ */ t(
          fr,
          {
            versions: o,
            openId: b.id,
            productionId: n,
            pickId: L,
            canUndo: !!w,
            now: C,
            reduced: k,
            listRef: Fe,
            onPick: Q,
            onOpen: kt,
            onCompare: Ct,
            onPromote: x && St,
            onUndo: Dt,
            onDiscard: U && D ? At : void 0
          }
        )
      }
    ),
    /* @__PURE__ */ t(
      Je,
      {
        open: N === "publish",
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
              i.preventDefault(), Lt();
            },
            children: [
              /* @__PURE__ */ l("p", { className: s.publishTitle, children: [
                "Publish ",
                b.label
              ] }),
              /* @__PURE__ */ t("p", { className: s.publishText, children: "Published versions are read-only. Edit one later and it starts a new draft." }),
              /* @__PURE__ */ t(
                qe,
                {
                  ref: Oe,
                  label: "Change note",
                  size: "sm",
                  placeholder: "What changed",
                  value: j.message,
                  onChange: (i) => {
                    const $ = i.target.value;
                    Y((ee) => ({ ...ee, message: $ }));
                  }
                }
              ),
              /* @__PURE__ */ l("label", { className: s.publishToggle, children: [
                /* @__PURE__ */ t("span", { children: "Promote to production" }),
                /* @__PURE__ */ t(Ot, { checked: j.activate, onCheckedChange: (i) => Y(($) => ({ ...$, activate: i })), "aria-label": "Promote to production" })
              ] }),
              /* @__PURE__ */ l("div", { className: s.publishActions, children: [
                /* @__PURE__ */ t(G, { type: "button", variant: "secondary", size: "sm", onClick: () => y(null), children: "Cancel" }),
                /* @__PURE__ */ t(G, { type: "submit", variant: "primary", size: "sm", loading: j.pending, children: j.activate ? "Publish and promote" : "Publish" })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const Er = [];
export {
  Kr as PromptStudio
};
