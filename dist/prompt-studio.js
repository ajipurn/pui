import "./prompt-studio.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as p, Fragment as se } from "react/jsx-runtime";
import { g as Ft, c as Ot } from "./chunks/keyboard-CWo-RCLL.js";
import { isComposing as Se } from "@ui-sdk/core";
/* empty css                               */
import { useRef as R, useEffect as oe, useLayoutEffect as ie, useState as K, useId as it, Fragment as zt } from "react";
import { Button as Z, IconButton as Vt } from "./button.js";
import { Input as Ge } from "./input.js";
import { u as Kt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Ht } from "./segmented-control.js";
import { Switch as Ut } from "./switch.js";
import { Tabs as Wt, TabsList as jt, TabsTrigger as qt, TabsContent as Zt } from "./tabs.js";
import { IconPlus as Gt, IconCopy as Xt, IconFile as Yt, IconGitCompare as Jt, IconArrowBarUp as Qt, IconTrash as en, IconChevronDown as tn, IconPlayerPlay as nn, IconSquare as sn, IconCheck as rn, IconAlertCircle as an, IconPencil as on } from "@tabler/icons-react";
import { S as cn, T as ct } from "./chunks/spring-D7E6BJgv.js";
import { u as ln } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { usePuiPortalProps as lt } from "./theme.js";
import { createPortal as dt } from "react-dom";
import { S as dn } from "./chunks/swap-HkFMuNJ0.js";
import { c as un } from "./chunks/edit-history-eSAt38Ga.js";
const Q = (e) => (o) => /* @__PURE__ */ s(e, { "aria-hidden": "true", ...o }), pn = Q(tn), hn = Q(nn), ut = Q(sn), pt = Q(rn), vn = Q(an), mn = Q(Jt), fn = Q(Qt), gn = Q(Gt), _n = Q(Yt), yn = Q(en), bn = Q(on), Nn = (e) => /* @__PURE__ */ s(Xt, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ht = 17.5, wn = 25;
function vt(e, o, t) {
  const a = R(null), c = R(t);
  if (c.current = t, !a.current) {
    const h = Array.from({ length: e }, () => new cn(0, { omega: o, eps: 0.01 })), l = new ct((_) => {
      for (const u of h) u.step(_);
      return c.current(h.map((u) => u.x)), !h.every((u) => u.resting);
    });
    a.current = { springs: h, ticker: l };
  }
  oe(() => () => a.current?.ticker.stop(), []);
  const f = a.current;
  return {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(h, l) {
      h.forEach((_, u) => l ? f.springs[u].target = _ : f.springs[u].snap(_)), l ? f.ticker.kick() : (f.ticker.stop(), c.current(f.springs.map((_) => _.x)));
    },
    get value() {
      return f.springs.map((h) => h.x);
    },
    get target() {
      return f.springs.map((h) => h.target);
    }
  };
}
const mt = "[A-Za-z_][\\w.-]*", De = new RegExp(`\\{\\{\\s*(${mt})\\s*\\}\\}`, "g");
function Xe(e) {
  return e.replace(De, "{{$1}}");
}
function ft(e) {
  const o = [];
  let t = 0;
  for (const a of e.matchAll(De))
    a.index > t && o.push({ kind: "text", text: e.slice(t, a.index) }), o.push({ kind: "var", name: a[1] }), t = a.index + a[0].length;
  return t < e.length && o.push({ kind: "text", text: e.slice(t) }), o;
}
function Ye(...e) {
  const o = /* @__PURE__ */ new Set();
  for (const t of e) for (const a of t.matchAll(De)) o.add(a[1]);
  return [...o];
}
function $e(e, o) {
  return e.replace(De, (t, a) => o[a] || t);
}
function xn(e) {
  return e < 1e-4 ? "<$0.0001" : e < 0.01 ? `$${e.toFixed(4)}` : e < 1 ? `$${e.toFixed(3)}` : `$${e.toFixed(2)}`;
}
function kn(e) {
  return `${(e / 1e3).toFixed(2)} s`;
}
const Cn = 864e5;
function Sn(e, o) {
  const t = Math.floor((o - Date.parse(e)) / Cn);
  return t < 1 ? "today" : t === 1 ? "yesterday" : t < 7 ? `${t} days ago` : t < 14 ? "last week" : t < 30 ? `${Math.floor(t / 7)} weeks ago` : t < 60 ? "last month" : t < 365 ? `${Math.floor(t / 30)} months ago` : t < 730 ? "last year" : `${Math.floor(t / 365)} years ago`;
}
const Ne = (e) => /^\s/.test(e);
function Je(e) {
  const o = { words: [], gaps: [] };
  let t = "";
  for (const a of e.matchAll(new RegExp(`\\{\\{${mt}\\}\\}|\\s+|[^\\s{]+|\\{`, "g"))) {
    if (Ne(a[0]) && !/\n[^\S\n]*\n/.test(a[0])) {
      t += a[0];
      continue;
    }
    o.words.push(a[0]), o.gaps.push(t), t = "";
  }
  return o.gaps.push(t), o;
}
function Dn(e, o) {
  let t = 0;
  for (; t < e.length && t < o.length && e[t] === o[t]; ) t++;
  let a = 0;
  for (; a < e.length - t && a < o.length - t && e[e.length - 1 - a] === o[o.length - 1 - a]; ) a++;
  const c = e.length - t - a, f = o.length - t - a, h = Array.from({ length: c + 1 }, () => new Uint16Array(f + 1));
  for (let g = c - 1; g >= 0; g--)
    for (let m = f - 1; m >= 0; m--)
      h[g][m] = e[t + g] === o[t + m] ? h[g + 1][m + 1] + 1 : Math.max(h[g + 1][m], h[g][m + 1]);
  const l = [];
  for (let g = 0; g < t; g++) l.push({ kind: "same", i: g, j: g });
  let _ = 0, u = 0;
  for (; _ < c || u < f; )
    _ < c && u < f && e[t + _] === o[t + u] ? l.push({ kind: "same", i: t + _++, j: t + u++ }) : u >= f || _ < c && h[_ + 1][u] >= h[_][u + 1] ? l.push({ kind: "del", i: t + _++, j: t + u }) : l.push({ kind: "add", i: t + _, j: t + u++ });
  for (let g = a; g > 0; g--) l.push({ kind: "same", i: e.length - g, j: o.length - g });
  return l;
}
function Qe(e, o) {
  let t = 0, a = e.length;
  for (; t < a && Ne(o[e[t]]); ) t++;
  for (; a > t && Ne(o[e[a - 1]]); ) a--;
  return [e.slice(0, t), e.slice(t, a), e.slice(a)];
}
function Tn(e, o) {
  const t = Je(e), a = Je(o), c = Dn(t.words, a.words), f = [], h = (u, g) => {
    if (!g) return;
    const m = f[f.length - 1];
    m && m.kind === u ? m.text += g : f.push({ kind: u, text: g });
  };
  let l = 0, _ = 0;
  for (let u = 0; u < c.length; ) {
    const g = c[u];
    if (g.kind === "same") {
      h("same", a.gaps[g.j] + a.words[g.j]), u++;
      continue;
    }
    const m = [], A = [];
    for (; u < c.length && c[u].kind !== "same"; u++)
      c[u].kind === "del" ? m.push(c[u].i) : A.push(c[u].j);
    h("same", A.length ? a.gaps[A[0]] : t.gaps[m[0]]);
    const [B, D, C] = Qe(A, a.words), [, L] = Qe(m, t.words);
    for (const N of B) h("same", a.words[N]);
    L.length && h("del", L.map((N, $) => ($ ? t.gaps[N] : "") + t.words[N]).join("")), D.length && h("add", D.map((N, $) => ($ ? a.gaps[N] : "") + a.words[N]).join(""));
    for (const N of C) h("same", a.gaps[N] + a.words[N]);
    _ += L.filter((N) => !Ne(t.words[N])).length, l += D.filter((N) => !Ne(a.words[N])).length;
  }
  return h("same", a.gaps[a.words.length]), { runs: f, added: l, removed: _ };
}
const En = "_root_y31vv_2", An = "_layer_y31vv_3", Ln = "_card_y31vv_53", In = "_srOnly_y31vv_63", $n = "_header_y31vv_76", Mn = "_titleGroup_y31vv_86", Pn = "_title_y31vv_86", Rn = "_chip_y31vv_104", Bn = "_chipVersion_y31vv_119", Fn = "_chipState_y31vv_124", On = "_liveDot_y31vv_128", zn = "_draftDot_y31vv_137", Vn = "_saveState_y31vv_145", Kn = "_headerEnd_y31vv_157", Hn = "_chevron_y31vv_166", Un = "_swap_y31vv_177", Wn = "_swapItem_y31vv_185", jn = "_editor_y31vv_216", qn = "_editorBar_y31vv_222", Zn = "_tabDot_y31vv_257", Gn = "_corner_y31vv_265", Xn = "_cornerItem_y31vv_270", Yn = "_tokens_y31vv_285", Jn = "_roll_y31vv_296", Qn = "_rollDigits_y31vv_301", es = "_rollCol_y31vv_306", ts = "_rollStrip_y31vv_311", ns = "_diffStats_y31vv_318", ss = "_statAdd_y31vv_325", rs = "_statRemove_y31vv_329", as = "_autoHeight_y31vv_333", os = "_editorStack_y31vv_337", is = "_pane_y31vv_343", cs = "_diffPane_y31vv_344", ls = "_editable_y31vv_369", ds = "_diffText_y31vv_370", us = "_varChip_y31vv_390", ps = "_added_y31vv_434", hs = "_removed_y31vv_435", vs = "_diffLead_y31vv_453", ms = "_diffSign_y31vv_457", fs = "_hint_y31vv_472", gs = "_hintKey_y31vv_479", _s = "_hintVersions_y31vv_489", ys = "_legendAdd_y31vv_494", bs = "_legendRemove_y31vv_495", Ns = "_vars_y31vv_512", ws = "_fields_y31vv_516", xs = "_field_y31vv_516", ks = "_fieldLabel_y31vv_534", Cs = "_fieldDot_y31vv_544", Ss = "_suggestDot_y31vv_545", Ds = "_input_y31vv_553", Ts = "_runRow_y31vv_581", Es = "_cases_y31vv_581", As = "_run_y31vv_581", Ls = "_runIcon_y31vv_635", Is = "_runLabel_y31vv_636", $s = "_runKeys_y31vv_665", Ms = "_outputFrame_y31vv_676", Ps = "_output_y31vv_676", Rs = "_outputIdle_y31vv_690", Bs = "_idleCase_y31vv_698", Fs = "_outputHead_y31vv_702", Os = "_outputStatus_y31vv_711", zs = "_outputStatusInner_y31vv_715", Vs = "_statusIcon_y31vv_721", Ks = "_shimmer_y31vv_744", Hs = "_outputCase_y31vv_762", Us = "_outputCopy_y31vv_771", Ws = "_outputBody_y31vv_786", js = "_reply_y31vv_796", qs = "_replyParagraph_y31vv_806", Zs = "_chunk_y31vv_812", Gs = "_errorBox_y31vv_816", Xs = "_errorText_y31vv_825", Ys = "_outputFoot_y31vv_831", Js = "_outputFootText_y31vv_839", Qs = "_popper_y31vv_850", er = "_menu_y31vv_858", tr = "_versionMenu_y31vv_898", nr = "_publishMenu_y31vv_902", sr = "_publishForm_y31vv_906", rr = "_publishTitle_y31vv_914", ar = "_publishText_y31vv_919", or = "_publishToggle_y31vv_925", ir = "_publishActions_y31vv_933", cr = "_versionList_y31vv_939", lr = "_menuActions_y31vv_940", dr = "_versionRow_y31vv_945", ur = "_avatar_y31vv_974", pr = "_versionText_y31vv_996", hr = "_versionMessage_y31vv_1002", vr = "_versionMeta_y31vv_1008", mr = "_versionMetaText_y31vv_1018", fr = "_versionLabel_y31vv_1025", gr = "_versionSlot_y31vv_1030", _r = "_draftMarker_y31vv_1035", yr = "_prodMarker_y31vv_1047", br = "_menuAction_y31vv_940", Nr = "_menuStatus_y31vv_1089", wr = "_menuUndo_y31vv_1102", xr = "_suggest_y31vv_545", kr = "_suggestList_y31vv_1124", Cr = "_suggestOption_y31vv_1131", Sr = "_suggestIcon_y31vv_1150", Dr = "_suggestName_y31vv_1158", Tr = "_suggestNew_y31vv_1162", Er = "_readOnly_y31vv_1240", n = {
  root: En,
  layer: An,
  card: Ln,
  srOnly: In,
  header: $n,
  titleGroup: Mn,
  title: Pn,
  chip: Rn,
  chipVersion: Bn,
  chipState: Fn,
  liveDot: On,
  draftDot: zn,
  saveState: Vn,
  headerEnd: Kn,
  chevron: Hn,
  swap: Un,
  swapItem: Wn,
  editor: jn,
  editorBar: qn,
  tabDot: Zn,
  corner: Gn,
  cornerItem: Xn,
  tokens: Yn,
  roll: Jn,
  rollDigits: Qn,
  rollCol: es,
  rollStrip: ts,
  diffStats: ns,
  statAdd: ss,
  statRemove: rs,
  autoHeight: as,
  editorStack: os,
  pane: is,
  diffPane: cs,
  editable: ls,
  diffText: ds,
  varChip: us,
  added: ps,
  removed: hs,
  diffLead: vs,
  diffSign: ms,
  hint: fs,
  hintKey: gs,
  hintVersions: _s,
  legendAdd: ys,
  legendRemove: bs,
  vars: Ns,
  fields: ws,
  field: xs,
  fieldLabel: ks,
  fieldDot: Cs,
  suggestDot: Ss,
  input: Ds,
  runRow: Ts,
  cases: Es,
  run: As,
  runIcon: Ls,
  runLabel: Is,
  runKeys: $s,
  outputFrame: Ms,
  output: Ps,
  outputIdle: Rs,
  idleCase: Bs,
  outputHead: Fs,
  outputStatus: Os,
  outputStatusInner: zs,
  statusIcon: Vs,
  shimmer: Ks,
  outputCase: Hs,
  outputCopy: Us,
  outputBody: Ws,
  reply: js,
  replyParagraph: qs,
  chunk: Zs,
  errorBox: Gs,
  errorText: Xs,
  outputFoot: Ys,
  outputFootText: Js,
  popper: Qs,
  menu: er,
  versionMenu: tr,
  publishMenu: nr,
  publishForm: sr,
  publishTitle: rr,
  publishText: ar,
  publishToggle: or,
  publishActions: ir,
  versionList: cr,
  menuActions: lr,
  versionRow: dr,
  avatar: ur,
  versionText: pr,
  versionMessage: hr,
  versionMeta: vr,
  versionMetaText: mr,
  versionLabel: fr,
  versionSlot: gr,
  draftMarker: _r,
  prodMarker: yr,
  menuAction: br,
  menuStatus: Nr,
  menuUndo: wr,
  suggest: xr,
  suggestList: kr,
  suggestOption: Cr,
  suggestIcon: Sr,
  suggestName: Dr,
  suggestNew: Tr,
  readOnly: Er
}, pe = (...e) => e.filter(Boolean).join(" ");
function ue({ value: e, children: o, className: t, reduced: a }) {
  return /* @__PURE__ */ s(dn, { swapKey: e, reduced: a, className: pe(n.swap, t), itemClassName: n.swapItem, width: { omega: wn, eps: 0.01 }, children: o });
}
const Ar = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Lr({ value: e }) {
  const o = [...String(e)];
  return /* @__PURE__ */ p("span", { className: n.roll, children: [
    /* @__PURE__ */ s("span", { className: n.srOnly, children: e }),
    /* @__PURE__ */ s("span", { className: n.rollDigits, "aria-hidden": "true", children: o.map((t, a) => /* @__PURE__ */ s("span", { className: n.rollCol, children: /* @__PURE__ */ s("span", { className: n.rollStrip, style: { "--d": t }, children: Ar.map((c) => /* @__PURE__ */ s("span", { children: c }, c)) }) }, o.length - a)) })
  ] });
}
function Me({ children: e, className: o, hold: t = !1, reduced: a }) {
  const c = R(null), f = R(null), h = R(!1), l = R(null), _ = R({ reduced: a });
  _.current = { reduced: a };
  const u = vt(1, ht, ([m]) => {
    c.current && (c.current.style.height = `${m}px`);
  }), g = (m) => {
    const A = f.current;
    if (!A) return;
    const B = Math.max(Math.ceil(A.getBoundingClientRect().height), l.current ?? 0);
    u.set([B], h.current && !_.current.reduced), h.current = !0;
  };
  return ie(() => {
    l.current = t ? c.current?.getBoundingClientRect().height ?? 0 : null, g();
  }, [t]), ie(() => {
    const m = f.current;
    if (!m) return;
    const A = new ResizeObserver(() => g());
    return A.observe(m), () => A.disconnect();
  }, []), /* @__PURE__ */ s("div", { ref: c, className: pe(n.autoHeight, o), children: /* @__PURE__ */ s("div", { ref: f, children: e }) });
}
function et({
  open: e,
  anchor: o,
  align: t,
  label: a,
  className: c,
  onClose: f,
  initialFocus: h,
  reduced: l,
  children: _
}) {
  const u = lt(), [g, m] = K(e);
  e && !g && m(!0);
  const A = R(null), B = R(null), D = R(f);
  return D.current = f, oe(() => {
    if (e || !g) return;
    const C = setTimeout(() => m(!1), l ? 0 : 160);
    return () => clearTimeout(C);
  }, [e, g, l]), ie(() => {
    if (!g) return;
    const C = () => {
      const L = o.current?.getBoundingClientRect(), N = A.current;
      if (!L || !N) return;
      const $ = N.offsetWidth, O = N.offsetHeight, U = Math.min(Math.max(8, t === "start" ? L.left : L.right - $), innerWidth - $ - 8), d = L.bottom + 6, k = d + O > innerHeight - 8 && L.top - 6 - O >= 8 ? L.top - 6 - O : d, z = (W) => Math.round(W * devicePixelRatio) / devicePixelRatio;
      N.style.transform = `translate(${z(U)}px, ${z(k)}px)`;
    };
    return C(), addEventListener("resize", C), addEventListener("scroll", C, !0), () => {
      removeEventListener("resize", C), removeEventListener("scroll", C, !0);
    };
  }, [g, o, t]), ie(() => {
    e && h()?.focus({ preventScroll: !0 });
  }, [e]), ln(e, B, (C) => {
    D.current(), C && o.current?.focus();
  }, o), g ? dt(
    /* @__PURE__ */ s("div", { ...u, className: n.layer, children: /* @__PURE__ */ s("div", { ref: A, className: n.popper, children: /* @__PURE__ */ s(
      "div",
      {
        ref: B,
        role: "dialog",
        "aria-label": a,
        tabIndex: -1,
        className: pe(n.menu, c),
        "data-state": e ? "open" : "closed",
        style: { transformOrigin: t === "start" ? "0 0" : "100% 0" },
        onKeyDown: (C) => {
          Se(C) || C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), D.current(), o.current?.focus());
        },
        onBlur: (C) => {
          const L = C.relatedTarget;
          e && L && !B.current?.contains(L) && !o.current?.contains(L) && D.current();
        },
        children: _
      }
    ) }) }),
    document.body
  ) : null;
}
function Ir(e, o, t, a) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
  const c = Ft(e, t, o.length, !0);
  if (c < 0) return;
  e.preventDefault(), a(o[c]), e.currentTarget.parentElement?.querySelectorAll('[role="radio"]')?.[c]?.focus();
}
const $r = (e) => e.split(/\s+/).map((o) => o[0]).slice(0, 2).join("");
function Mr({
  versions: e,
  openId: o,
  productionId: t,
  pickId: a,
  canUndo: c,
  now: f,
  reduced: h,
  listRef: l,
  onPick: _,
  onOpen: u,
  onCompare: g,
  onPromote: m,
  onUndo: A,
  onDiscard: B
}) {
  const D = Math.max(0, e.findIndex((d) => d.id === a)), C = e[D], L = e.find((d) => d.id === t), N = L ? c ? `${L.label} is in production` : `Production serves ${L.label}` : "No version is in production", $ = R(null), O = R(null), U = vt(2, ht, ([d, k]) => {
    $.current && ($.current.style.transform = d || k ? `translate(${d}px, ${k}px)` : "");
  });
  return ie(() => {
    const d = $.current;
    if (!d) {
      O.current = null;
      return;
    }
    const [k, z] = U.value, W = d.getBoundingClientRect(), I = { id: t, x: W.left - k, y: W.top - z }, G = O.current;
    O.current = I, !(!G || G.id === I.id || h) && (U.set([G.x - I.x + k, G.y - I.y + z], !1), U.set([0, 0], !0));
  }, [t, h]), /* @__PURE__ */ p(se, { children: [
    /* @__PURE__ */ s("div", { ref: l, className: n.versionList, role: "radiogroup", "aria-label": "Pick a version to open, compare or promote", children: e.map((d, k) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": k === D,
        tabIndex: k === D ? 0 : -1,
        className: n.versionRow,
        "data-on": k === D || void 0,
        onClick: () => _(d.id),
        onKeyDown: (z) => Ir(z, e, D, (W) => _(W.id)),
        children: [
          /* @__PURE__ */ s("span", { className: n.avatar, role: "img", "aria-label": d.author.name, children: d.author.avatar ? /* @__PURE__ */ s("img", { alt: "", src: d.author.avatar, decoding: "async" }) : $r(d.author.name) }),
          /* @__PURE__ */ p("span", { className: n.versionText, children: [
            /* @__PURE__ */ s("span", { className: n.versionMessage, children: d.message }),
            /* @__PURE__ */ p("span", { className: n.versionMeta, children: [
              /* @__PURE__ */ p("span", { className: n.versionMetaText, children: [
                /* @__PURE__ */ s("span", { className: n.versionLabel, children: d.label }),
                " · ",
                d.author.name,
                " · ",
                Sn(d.createdAt, f)
              ] }),
              /* @__PURE__ */ p("span", { className: n.versionSlot, children: [
                d.status === "draft" && /* @__PURE__ */ s("span", { className: n.draftMarker, children: "Draft" }),
                d.id === t && /* @__PURE__ */ p("span", { ref: $, className: n.prodMarker, children: [
                  /* @__PURE__ */ s("span", { className: n.liveDot, "aria-hidden": "true" }),
                  "Production"
                ] })
              ] })
            ] })
          ] })
        ]
      },
      d.id
    )) }),
    /* @__PURE__ */ p("div", { className: n.menuActions, children: [
      /* @__PURE__ */ p(Z, { variant: "ghost", size: "sm", className: n.menuAction, disabled: C.id === o, onClick: u, children: [
        /* @__PURE__ */ s(_n, {}),
        "Open ",
        C.label
      ] }),
      /* @__PURE__ */ p(Z, { variant: "ghost", size: "sm", className: n.menuAction, disabled: C.id === o, onClick: g, children: [
        /* @__PURE__ */ s(mn, {}),
        "Compare with ",
        C.label
      ] }),
      m && /* @__PURE__ */ p(
        Z,
        {
          variant: "ghost",
          size: "sm",
          className: n.menuAction,
          disabled: C.id === t || C.status === "draft",
          onClick: m,
          children: [
            /* @__PURE__ */ s(fn, {}),
            "Promote to production"
          ]
        }
      ),
      B && /* @__PURE__ */ p(Z, { variant: "ghost-danger", size: "sm", className: n.menuAction, onClick: B, children: [
        /* @__PURE__ */ s(yn, {}),
        "Discard draft"
      ] })
    ] }),
    /* @__PURE__ */ p("div", { className: n.menuStatus, role: "status", children: [
      /* @__PURE__ */ s(ue, { value: N, reduced: h, children: N }),
      c && /* @__PURE__ */ s("span", { className: n.menuUndo, children: /* @__PURE__ */ s(Z, { variant: "secondary", size: "xs", onClick: A, children: "Undo" }) })
    ] })
  ] });
}
const re = "​", Pr = /\{\{[A-Za-z_][\w.-]*\}\}$/, Rr = /^\{\{[A-Za-z_][\w.-]*\}\}/, Br = /\{\{\s*([A-Za-z_][\w.-]*)?$/, Fr = 600, Be = (e) => e instanceof HTMLElement && e.dataset.var !== void 0;
function be(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "").length : Be(e) ? e.dataset.var.length + 4 : e.nodeName === "BR" ? 1 : [...e.childNodes].reduce((o, t) => o + be(t), 0);
}
function gt(e) {
  return e.nodeType === Node.TEXT_NODE ? e.data.replaceAll(re, "") : Be(e) ? `{{${e.dataset.var}}}` : e.nodeName === "BR" ? `
` : [...e.childNodes].map(gt).join("");
}
function Re(e, o, t) {
  if (o === e) return [...e.childNodes].slice(0, t).reduce((c, f) => c + be(f), 0);
  let a = 0;
  for (const c of e.childNodes) {
    if (c === o || c.contains(o))
      return c.nodeType === Node.TEXT_NODE ? a + c.data.slice(0, t).replaceAll(re, "").length : Be(c) ? a + be(c) : a + Re(c, o, t);
    a += be(c);
  }
  return a;
}
function Or(e, o) {
  let t = o;
  for (const a of e.childNodes) {
    const c = be(a);
    if (a.nodeType === Node.TEXT_NODE && t <= c) {
      const f = a.data;
      let h = 0, l = 0;
      for (; l < f.length && (h < t || f[l] === re); )
        f[l] !== re && h++, l++;
      return [a, l];
    }
    if (a.nodeType !== Node.TEXT_NODE && t < c) return [e, [...e.childNodes].indexOf(a) + 1];
    t -= c;
  }
  return [e, e.childNodes.length];
}
function tt(e, o) {
  const t = ft(o), a = [];
  t.forEach((l, _) => {
    if (l.kind === "text") return a.push(l.text);
    const u = t[_ - 1], g = t[_ + 1];
    (!u || u.kind === "var" || u.text.endsWith(`
`)) && a.push(re), a.push({ name: l.name }), (!g || g.kind === "text" && g.text.startsWith(`
`)) && a.push(re);
  }), o.endsWith(`
`) && a.push(re);
  const c = document.createDocumentFragment();
  let f = "";
  const h = () => {
    f && c.append(f), f = "";
  };
  for (const l of a) {
    if (typeof l == "string") {
      f += l;
      continue;
    }
    h();
    const _ = document.createElement("span");
    _.contentEditable = "false", _.dataset.var = l.name, _.className = n.varChip, _.textContent = l.name, c.append(_);
  }
  h(), e.replaceChildren(c), e.dataset.empty = String(o === "");
}
function zr({
  value: e,
  onChange: o,
  variables: t,
  toneOf: a,
  label: c,
  missing: f,
  activeVariable: h = null,
  flash: l = null,
  onChipClick: _,
  onSubmit: u,
  placeholder: g,
  readOnly: m = !1,
  className: A,
  onKeyDown: B,
  ...D
}) {
  const C = lt(), L = it(), N = R(null), $ = R(e), [O] = K(() => un(
    { value: e, caret: 0 },
    { limit: 200, groupDelay: Fr }
  )), U = R(null), [d, k] = K(null), z = R({ onChange: o, variables: t, toneOf: a, missing: f, activeVariable: h });
  z.current = { onChange: o, variables: t, toneOf: a, missing: f, activeVariable: h };
  const W = () => {
    const { toneOf: r, missing: v, activeVariable: x } = z.current;
    for (const S of N.current?.querySelectorAll("[data-var]") ?? []) {
      const P = S.dataset.var;
      S.dataset.tone = String(r(P)), S.toggleAttribute("data-missing", !!v?.includes(P)), S.toggleAttribute("data-active", x === P);
    }
  }, I = () => {
    const r = N.current, v = getSelection();
    if (!r || !v?.rangeCount || !r.contains(v.anchorNode)) return [$.current.length, $.current.length];
    const x = Re(r, v.anchorNode, v.anchorOffset), S = Re(r, v.focusNode, v.focusOffset);
    return [Math.min(x, S), Math.max(x, S)];
  }, G = (r) => {
    const v = N.current;
    if (!v || document.activeElement !== v) return;
    const [x, S] = Or(v, r);
    getSelection()?.setBaseAndExtent(x, S, x, S);
  }, w = () => {
    const r = N.current;
    if (!r || document.activeElement !== r) return k(null);
    const [v, x] = I(), S = v === x ? $.current.slice(0, v).match(Br) : null;
    if (!S || U.current === S.index) return k(null);
    U.current = null;
    const P = S[1] ?? "", ae = z.current.variables, Y = ae.filter((y) => y.toLowerCase().startsWith(P.toLowerCase())).map((y) => ({ name: y }));
    if (P && !ae.includes(P) && Y.push({ name: P, add: !0 }), !Y.length) return k(null);
    const T = getSelection().getRangeAt(0), b = T.getClientRects()[0] ?? T.getBoundingClientRect();
    k((y) => ({ from: S.index, items: Y, active: y && y.from === S.index ? Math.min(y.active, Y.length - 1) : 0, x: b.left - 10, y: b.bottom + 6 }));
  }, q = (r, v, x, S) => {
    O.current.caret = S;
    const P = { value: Xe(r), caret: Xe(r.slice(0, v)).length };
    O.record(P, x ? "type" : void 0), ce(P.value, P.caret);
  }, ce = (r, v) => {
    $.current = r, N.current && tt(N.current, r), W(), G(v), z.current.onChange(r), w();
  }, he = (r) => {
    O.current.caret = I()[0];
    const v = O[r]();
    v && ce(v.value, v.caret);
  }, ve = () => he("undo"), le = () => he("redo"), de = (r, v = !1) => {
    const [x, S] = I(), P = $.current;
    q(P.slice(0, x) + r + P.slice(S), x + r.length, v, x);
  }, M = (r, v, x) => {
    if (r === v) return;
    const S = $.current;
    q(S.slice(0, r) + S.slice(v), r, !1, x);
  }, te = () => {
    const [r, v] = I();
    if (r !== v) return M(r, v, r);
    const x = $.current.slice(0, r).match(/(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?\s*$/);
    M(r - x[0].length, r, r);
  }, we = (r) => {
    if (!d) return;
    const [v] = I(), x = $.current, S = `{{${r}}}`;
    q(x.slice(0, d.from) + S + x.slice(v), d.from + S.length, !1, v), k(null);
  };
  ie(() => {
    if (e === $.current && N.current?.dataset.empty !== void 0) return;
    const r = Math.min(I()[0], e.length);
    O.reset({ value: e, caret: r }), $.current = e, N.current && tt(N.current, e), W(), G(r);
  }, [O, e]), ie(W, [f, h, a]), oe(() => {
    if (l)
      for (const r of N.current?.querySelectorAll(`[data-var="${CSS.escape(l.name)}"]`) ?? [])
        r.removeAttribute("data-flash"), r.offsetWidth, r.setAttribute("data-flash", "");
  }, [l?.at]), oe(() => {
    const r = N.current;
    if (!r) return;
    const v = (T) => {
      const [b, y] = I(), H = $.current, J = b === y;
      switch (T.inputType) {
        case "insertText":
        case "insertReplacementText":
        case "insertFromPaste":
        case "insertFromDrop":
        case "insertFromYank": {
          T.preventDefault();
          const V = (T.data ?? T.dataTransfer?.getData("text/plain") ?? "").replace(/\r\n?/g, `
`);
          V && de(V, T.inputType === "insertText");
          return;
        }
        case "insertParagraph":
        case "insertLineBreak":
          return T.preventDefault(), de(`
`);
        case "deleteContentBackward": {
          if (T.preventDefault(), !J) return M(b, y, b);
          const V = H.slice(0, b).match(Pr), j = V ? V[0].length : H.codePointAt(b - 2) > 65535 ? 2 : 1;
          return M(Math.max(0, b - j), b, b);
        }
        case "deleteContentForward": {
          if (T.preventDefault(), !J) return M(b, y, b);
          const V = H.slice(y).match(Rr), j = V ? V[0].length : (H.codePointAt(y) ?? 0) > 65535 ? 2 : 1;
          return M(y, Math.min(H.length, y + j), y);
        }
        case "deleteWordBackward":
          return T.preventDefault(), te();
        case "deleteWordForward": {
          if (T.preventDefault(), !J) return M(b, y, b);
          const V = H.slice(y).match(/^\s*(?:\{\{[A-Za-z_][\w.-]*\}\}|[\w'’]+|[^\w\s]+)?/);
          return M(y, y + V[0].length, y);
        }
        case "deleteSoftLineBackward":
        case "deleteHardLineBackward": {
          if (T.preventDefault(), !J) return M(b, y, b);
          const V = H.lastIndexOf(`
`, b - 1) + 1;
          return M(V === b ? Math.max(0, b - 1) : V, b, b);
        }
        case "deleteSoftLineForward":
        case "deleteHardLineForward": {
          if (T.preventDefault(), !J) return M(b, y, b);
          const V = H.indexOf(`
`, y);
          return M(y, V < 0 ? H.length : V === y ? y + 1 : V, y);
        }
        case "deleteByCut":
        case "deleteByDrag":
        case "deleteContent":
          return T.preventDefault(), M(b, y, b);
        case "historyUndo":
          return T.preventDefault(), ve();
        case "historyRedo":
          return T.preventDefault(), le();
        case "insertCompositionText":
          return;
        default:
          T.preventDefault();
      }
    }, x = (T) => {
      if (Se(T)) return;
      const b = gt(r);
      if (b === $.current) return;
      const y = I()[0];
      q(b, y, !0, y);
    }, S = () => x(new InputEvent("input")), P = (T) => {
      const [b, y] = I();
      b !== y && (T.preventDefault(), T.clipboardData?.setData("text/plain", $.current.slice(b, y)), T.type === "cut" && M(b, y, b));
    }, ae = (T) => {
      T.preventDefault();
      const b = T.clipboardData?.getData("text/plain").replace(/\r\n?/g, `
`);
      b && de(b);
    }, Y = () => {
      document.activeElement === r && w();
    };
    return r.addEventListener("beforeinput", v), r.addEventListener("input", x), r.addEventListener("compositionend", S), r.addEventListener("copy", P), r.addEventListener("cut", P), r.addEventListener("paste", ae), document.addEventListener("selectionchange", Y), () => {
      r.removeEventListener("beforeinput", v), r.removeEventListener("input", x), r.removeEventListener("compositionend", S), r.removeEventListener("copy", P), r.removeEventListener("cut", P), r.removeEventListener("paste", ae), document.removeEventListener("selectionchange", Y);
    };
  }, []);
  const Te = (r) => {
    if (B?.(r), r.defaultPrevented || Se(r)) return;
    const v = r.metaKey || r.ctrlKey;
    if (m) {
      v && r.key === "Enter" && (r.preventDefault(), r.stopPropagation(), u?.());
      return;
    }
    if (d && !v) {
      const x = d.items.length;
      if (r.key === "ArrowDown" || r.key === "ArrowUp") {
        r.preventDefault();
        const S = (d.active + (r.key === "ArrowDown" ? 1 : x - 1)) % x;
        return k({ ...d, active: S });
      }
      if (r.key === "Enter" || r.key === "Tab")
        return r.preventDefault(), we(d.items[d.active].name);
      if (r.key === "Escape")
        return r.preventDefault(), r.stopPropagation(), U.current = d.from, k(null);
    }
    if (r.key === "Backspace" && r.ctrlKey && !r.metaKey)
      return r.preventDefault(), te();
    if (v && r.key === "Enter")
      return r.preventDefault(), r.stopPropagation(), u?.();
    if (v && r.key.toLowerCase() === "z")
      return r.preventDefault(), r.shiftKey ? le() : ve();
    r.ctrlKey && r.key.toLowerCase() === "y" && (r.preventDefault(), le());
  }, me = d !== null;
  return /* @__PURE__ */ p(se, { children: [
    /* @__PURE__ */ s(
      "div",
      {
        ref: N,
        className: pe(n.editable, A),
        contentEditable: !m,
        role: "textbox",
        "aria-multiline": "true",
        "aria-readonly": m || void 0,
        "aria-label": c,
        "aria-autocomplete": "list",
        "aria-controls": me ? L : void 0,
        "aria-activedescendant": me ? `${L}-${d.active}` : void 0,
        tabIndex: 0,
        spellCheck: !1,
        "data-placeholder": g,
        onKeyDown: Te,
        onBlur: () => k(null),
        onClick: (r) => {
          const v = r.target.closest?.("[data-var]");
          v instanceof HTMLElement && v.dataset.var && _?.(v.dataset.var);
        },
        ...D
      }
    ),
    me && dt(
      /* @__PURE__ */ s("div", { ...C, className: pe(n.layer, n.suggest), style: { ...C.style, top: d.y, left: d.x }, children: /* @__PURE__ */ s("ul", { id: L, role: "listbox", "aria-label": "Variables", className: n.suggestList, children: d.items.map(({ name: r, add: v }, x) => /* @__PURE__ */ p(
        "li",
        {
          id: `${L}-${x}`,
          role: "option",
          "aria-selected": x === d.active,
          className: n.suggestOption,
          "data-tone": v ? void 0 : a(r),
          onMouseDown: (S) => S.preventDefault(),
          onMouseMove: () => x !== d.active && k({ ...d, active: x }),
          onClick: () => we(r),
          children: [
            v ? /* @__PURE__ */ s(gn, { className: n.suggestIcon }) : /* @__PURE__ */ s("span", { className: n.suggestDot, "aria-hidden": "true" }),
            /* @__PURE__ */ s("span", { className: n.suggestName, children: v ? /* @__PURE__ */ p(se, { children: [
              "Add ",
              /* @__PURE__ */ s("span", { className: n.suggestNew, children: r })
            ] }) : r })
          ]
        },
        v ? `+${r}` : r
      )) }) }),
      document.body
    )
  ] });
}
const nt = 0.04, st = /\n[^\S\n]*\n/;
class Vr {
  text = "";
  ended = !1;
  shown = 0;
  paragraph = null;
  /** Up to `n` whole words after what is shown, stopping at a blank line. */
  next(o) {
    const t = this.text, a = /^\s*/.exec(t.slice(this.shown))[0], c = this.shown > 0 && st.test(a), f = this.shown === 0 || c ? this.shown + a.length : this.shown, h = /(\S+)(\s*)/g;
    h.lastIndex = this.shown + a.length;
    let l = -1;
    for (let _ = 0; _ < o; _++) {
      const u = h.exec(t);
      if (!u) break;
      const g = u.index + u[1].length, m = !this.ended && u.index + u[0].length === t.length;
      if (m && !u[2]) break;
      const A = st.test(u[2]) || m && u[2].includes(`
`);
      if (l = A ? g : u.index + u[0].length, A) break;
    }
    return l < 0 ? null : { text: t.slice(f, l), fresh: c, end: l };
  }
  backlog() {
    return this.text.slice(this.shown).match(/\S+/g)?.length ?? 0;
  }
}
const rt = (e) => typeof e == "string" || Symbol.asyncIterator in e;
function Kr(e, o) {
  const [t, a] = K(null), c = R(0), f = R(null), h = R(null), l = (m) => {
    h.current = m, a(m);
  }, _ = () => {
    const m = f.current;
    m && (m.abort.abort(), m.ticker.stop(), f.current = null);
  };
  return oe(() => _, []), { run: t, start: (m) => {
    _();
    const A = ++c.current, B = new AbortController(), D = new Vr();
    let C;
    e.current?.replaceChildren();
    const L = { id: A, status: "thinking", caseLabel: m.caseLabel, text: "" };
    l(L), o(m.caseLabel ? `Running ${m.caseLabel}` : "Running the prompt");
    const N = (k) => {
      _(), l({ ...L, status: "error", error: k }), o(`Run failed. ${k}`);
    }, $ = () => {
      _(), l({ ...L, status: "done", text: D.text.trim(), stats: C }), o(C ? `Reply ready, ${C.inputTokens + C.outputTokens} tokens` : "Reply ready");
    };
    let O = 0;
    const U = (k) => {
      if (O += k, O < nt) return !0;
      O %= nt;
      const z = D.backlog(), W = 3 + Math.floor(Math.random() * 4) + Math.max(0, Math.floor((z - 12) / 4)), I = D.next(W);
      if (!I)
        return D.ended ? ($(), !1) : !0;
      const G = e.current;
      if (G && I.text) {
        (!D.paragraph || I.fresh) && (D.paragraph = document.createElement("p"), D.paragraph.className = n.replyParagraph, G.append(D.paragraph));
        const w = document.createElement("span");
        w.className = n.chunk, w.textContent = I.text, D.paragraph.append(w);
      }
      return D.shown = I.end, h.current?.id === A && h.current.status === "thinking" && l({ ...L, status: "streaming" }), !0;
    }, d = new ct(U);
    f.current = { abort: B, ticker: d, stream: D }, d.kick(), (async () => {
      try {
        const k = await m.onRun(m.request, B.signal), z = rt(k) ? k : k.text;
        if (typeof z == "string") D.text = z;
        else
          for await (const W of z) {
            if (B.signal.aborted) return;
            D.text += W;
          }
        if (!rt(k) && k.stats && (C = await k.stats), B.signal.aborted) return;
        D.ended = !0;
      } catch (k) {
        if (B.signal.aborted) return;
        N(k instanceof Error ? k.message : String(k));
      }
    })();
  }, stop: () => {
    const m = f.current, A = h.current;
    if (!m || !A || A.status !== "thinking" && A.status !== "streaming") return;
    const B = m.stream.text.slice(0, m.stream.shown).trim();
    _(), l({ ...A, status: "stopped", text: B }), o("Run stopped");
  } };
}
const at = [
  { id: "system", tab: "System", label: "System prompt", placeholder: "Describe how the model should behave" },
  { id: "user", tab: "User", label: "User prompt", placeholder: "Write the message, with {{variables}}" }
], Hr = 28, Ur = { unsaved: "Unsaved changes", saving: "Saving", saved: "Saved", error: "Not saved" };
function Pe({ text: e, toneOf: o }) {
  return /* @__PURE__ */ s(se, { children: ft(e).map(
    (t, a) => t.kind === "text" ? /* @__PURE__ */ s(zt, { children: t.text }, a) : /* @__PURE__ */ s("span", { className: n.varChip, "data-tone": o(t.name), "data-static": "", children: t.name }, a)
  ) });
}
function Wr({ run: e, toneOf: o }) {
  if (e.kind === "same") return /* @__PURE__ */ s(Pe, { text: e.text, toneOf: o });
  const t = e.kind === "add", a = e.text.match(/^(\{\{[A-Za-z_][\w.-]*\}\}|\S+)/)?.[0] ?? "";
  return /* @__PURE__ */ p(t ? "ins" : "del", { className: t ? n.added : n.removed, children: [
    /* @__PURE__ */ s("span", { className: n.srOnly, children: t ? "Added: " : "Removed: " }),
    /* @__PURE__ */ p("span", { className: n.diffLead, children: [
      /* @__PURE__ */ s("span", { className: n.diffSign, "aria-hidden": "true", children: t ? "+" : "−" }),
      /* @__PURE__ */ s(Pe, { text: a, toneOf: o })
    ] }),
    /* @__PURE__ */ s(Pe, { text: e.text.slice(a.length), toneOf: o })
  ] });
}
function jr({ text: e, disabled: o }) {
  const [t, a] = K(!1);
  return oe(() => {
    if (!t) return;
    const c = setTimeout(() => a(!1), 1400);
    return () => clearTimeout(c);
  }, [t]), /* @__PURE__ */ p(se, { children: [
    /* @__PURE__ */ s(
      Vt,
      {
        variant: "ghost",
        size: "sm",
        "aria-label": "Copy reply",
        "data-copy-state": t ? "copied" : "idle",
        disabled: o,
        onClick: () => navigator.clipboard?.writeText(e).then(() => a(!0), () => {
        }),
        children: t ? /* @__PURE__ */ s(pt, { width: 16, height: 16 }, "done") : /* @__PURE__ */ s(Nn, { width: 16, height: 16 }, "copy")
      }
    ),
    /* @__PURE__ */ s("span", { className: n.srOnly, role: "status", "aria-live": "polite", children: t ? "Copy reply: Copied" : "" })
  ] });
}
const qr = {
  thinking: { label: "Thinking", shimmer: !0 },
  streaming: { label: "Writing", shimmer: !0 },
  done: { label: "Reply", icon: /* @__PURE__ */ s(pt, { className: n.statusIcon }) },
  stopped: { label: "Stopped", icon: /* @__PURE__ */ s(ut, { className: n.statusIcon }) },
  error: { label: "Run failed", icon: /* @__PURE__ */ s(vn, { className: n.statusIcon }) }
}, ot = (e) => e.toLocaleString("en-US");
function Zr({ latencyMs: e, inputTokens: o, outputTokens: t, cachedTokens: a, costUsd: c }) {
  return [
    kn(e),
    `${ot(o + t)} tokens`,
    a ? `${ot(a)} cached` : "",
    c === null ? "unpriced" : xn(c)
  ].filter(Boolean).join(" · ");
}
function va({
  name: e,
  versions: o,
  productionId: t,
  onRun: a,
  versionId: c,
  defaultVersionId: f,
  onVersionIdChange: h,
  testCases: l = Gr,
  variables: _,
  modelPicker: u,
  saveState: g,
  countTokens: m,
  now: A,
  onTemplateChange: B,
  onStartDraft: D,
  onPublish: C,
  onDiscardDraft: L,
  onPromote: N,
  idleOutput: $ = "placeholder",
  className: O
}) {
  const U = it(), d = Kt(), k = A !== void 0 ? new Date(A).getTime() : Date.now(), [z, W] = K(f ?? null), I = o.find((i) => i.status === "draft"), G = c ?? z, w = o.find((i) => i.id === G) ?? I ?? o.find((i) => i.id === t) ?? o[0], q = w.status === "draft", ce = (i) => {
    c === void 0 && W(i), h?.(i);
  }, [he, ve] = K(!1);
  oe(() => {
    !he || !I || (ve(!1), ce(I.id));
  }, [he, I]);
  const [le, de] = K(() => ({ id: w.id, text: { system: w.system, user: w.user } }));
  let M = le.text;
  if (le.id !== w.id) {
    const i = { id: w.id, text: { system: w.system, user: w.user } };
    de(i), M = i.text;
  }
  const [te, we] = K("system"), [Te, me] = K(l[0]?.id ?? ""), [r, v] = K(() => ({ ...l[0]?.values })), [x, S] = K(null), [P, ae] = K(() => (o.find((i) => i.id !== w.id) ?? w).id), [Y, T] = K(null), [b, y] = K(null), [H, J] = K({ message: "", activate: !0, pending: !1 }), [V, j] = K(""), [_t, Fe] = K(null), [yt, bt] = K(null), fe = R(null), Oe = R(null), ze = R(null), Ve = R(null), Ke = R(null), { run: F, start: Nt, stop: wt } = Kr(Ke, j), ge = l.find((i) => i.id === Te) ?? l[0], He = _ ?? Ye(w.system, w.user), Ue = Ye(M.system, M.user), Ee = [...He, ...Ue.filter((i) => !He.includes(i))], Ae = (i) => Math.max(0, Ee.indexOf(i)) % 4 + 1, We = Ee.filter((i) => Ue.includes(i)), xt = We.filter((i) => !r[i]), kt = (i) => Math.max((r[i] ?? "").length, ...l.map((E) => (E.values[i] ?? "").length)) > Hr, X = Y ? o.find((i) => i.id === Y) : void 0, _e = X ? Tn(X[te], M[te]) : null, ne = F?.status === "thinking" || F?.status === "streaming", xe = (i) => o.find((E) => E.id === i)?.label ?? "", Ct = (i, E) => {
    if (!q || M[i] === E) return;
    const ee = { ...M, [i]: E };
    de({ id: w.id, text: ee }), B?.(ee, w.id);
  }, ke = () => {
    const i = { system: $e(M.system, r), user: $e(M.user, r) };
    Nt({
      request: { template: M, rendered: i, values: { ...r }, versionId: w.id, testCaseId: ge?.id },
      caseLabel: ge?.label ?? "",
      onRun: a
    });
  }, St = (i) => {
    const E = l.find((ee) => ee.id === i);
    E && (me(i), v({ ...E.values }), j(`${E.label} test case loaded`));
  }, Dt = () => {
    T(null), ce(P), y(null), j(`${xe(P)} opened`), fe.current?.focus();
  }, Tt = () => {
    T(P), y(null), j(`Comparing ${xe(P)} with ${w.label}`), fe.current?.focus();
  }, je = () => {
    T(null), j("Back to editing");
  }, Et = () => {
    const i = t;
    S(i ? { from: i, to: P } : null), N?.(P, i), j(`${xe(P)} promoted to production.${i ? " Undo is available." : ""}`);
  }, At = () => {
    x && (S(null), N?.(x.from, x.to), j(`Promotion undone. Production serves ${xe(x.from)}.`));
  }, Lt = () => {
    if (I) {
      ce(I.id), j(`${I.label} opened`);
      return;
    }
    ve(!0), D?.(w.id), j(`Starting a draft from ${w.label}`);
  }, It = async () => {
    y(null), fe.current?.focus(), await L?.({ ...w, ...M }), j(`${w.label} discarded`);
  }, $t = () => {
    J({ message: w.message, activate: !0, pending: !1 }), y((i) => i === "publish" ? null : "publish");
  }, Mt = async () => {
    if (!C || H.pending) return;
    const i = { message: H.message.trim(), activate: H.activate };
    J((E) => ({ ...E, pending: !0 }));
    try {
      await C({ ...w, ...M }, i), y(null), j(`${w.label} published${i.activate ? " and promoted to production" : ""}`);
    } catch {
      j(`${w.label} was not published`);
    } finally {
      J((E) => ({ ...E, pending: !1 }));
    }
  }, Pt = (i) => document.getElementById(`${U}-field-${i}`)?.focus(), Rt = (i) => {
    Se(i) || (Ot(i, "enter") ? (i.preventDefault(), ke()) : i.key === "Escape" && Y && (i.preventDefault(), je()));
  }, Le = t === w.id, Ce = Le ? "Production" : q ? "Draft" : w.id === o[0].id ? "Latest" : "", qe = m?.($e(M[te], r)), ye = F ? qr[F.status] : null, Ze = !!F && (F.status === "done" || F.status === "stopped") && F.text.length > 0, Ie = F?.status === "done" && F.stats ? Zr(F.stats) : null;
  return /* @__PURE__ */ p("div", { className: pe(n.root, O), children: [
    /* @__PURE__ */ p("section", { className: n.card, "aria-label": `${e} prompt`, onKeyDown: Rt, children: [
      /* @__PURE__ */ p("header", { className: n.header, children: [
        /* @__PURE__ */ p("div", { className: n.titleGroup, children: [
          /* @__PURE__ */ s("h2", { className: n.title, children: e }),
          /* @__PURE__ */ p(
            Z,
            {
              ref: fe,
              variant: "secondary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": b === "version",
              "data-state": b === "version" ? "open" : "closed",
              "aria-label": `Version ${w.label}${Le ? ", in production" : q ? ", draft" : ""}. Open versions`,
              className: n.chip,
              onClick: () => y((i) => i === "version" ? null : "version"),
              children: [
                /* @__PURE__ */ s("span", { className: n.chipVersion, children: w.label }),
                Ce && /* @__PURE__ */ p(ue, { value: Ce, className: n.chipState, reduced: d, children: [
                  Le && /* @__PURE__ */ s("span", { className: n.liveDot, "aria-hidden": "true" }),
                  Ce === "Draft" && /* @__PURE__ */ s("span", { className: n.draftDot, "aria-hidden": "true" }),
                  Ce
                ] }),
                /* @__PURE__ */ s(pn, { className: n.chevron })
              ]
            }
          ),
          q && g && /* @__PURE__ */ s("span", { className: n.saveState, "data-state": g, role: "status", children: /* @__PURE__ */ s(ue, { value: g, reduced: d, children: Ur[g] }) })
        ] }),
        /* @__PURE__ */ p("div", { className: n.headerEnd, children: [
          q && C && /* @__PURE__ */ s(
            Z,
            {
              ref: Oe,
              variant: "primary",
              size: "sm",
              "aria-haspopup": "dialog",
              "aria-expanded": b === "publish",
              onClick: $t,
              children: "Publish"
            }
          ),
          u
        ] })
      ] }),
      /* @__PURE__ */ p(Wt, { value: te, onValueChange: (i) => we(i), className: n.editor, children: [
        /* @__PURE__ */ p("div", { className: n.editorBar, children: [
          /* @__PURE__ */ s(jt, { "aria-label": "Prompt part", children: at.map((i) => {
            const E = !!X && X[i.id] !== M[i.id];
            return /* @__PURE__ */ p(qt, { value: i.id, children: [
              i.tab,
              E && /* @__PURE__ */ p(se, { children: [
                /* @__PURE__ */ s("span", { className: n.tabDot, "aria-hidden": "true" }),
                /* @__PURE__ */ s("span", { className: n.srOnly, children: ", changed" })
              ] })
            ] }, i.id);
          }) }),
          /* @__PURE__ */ s("div", { className: n.corner, children: _e ? /* @__PURE__ */ p("div", { className: n.cornerItem, children: [
            /* @__PURE__ */ p("span", { className: n.diffStats, children: [
              /* @__PURE__ */ p("span", { className: n.statAdd, children: [
                /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "+" }),
                _e.added,
                /* @__PURE__ */ s("span", { className: n.srOnly, children: " words added" })
              ] }),
              /* @__PURE__ */ p("span", { className: n.statRemove, children: [
                /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "−" }),
                _e.removed,
                /* @__PURE__ */ s("span", { className: n.srOnly, children: " words removed" })
              ] })
            ] }),
            /* @__PURE__ */ s(Z, { variant: "secondary", size: "xs", onClick: je, children: "Back to editing" })
          ] }, "diff") : qe !== void 0 && /* @__PURE__ */ s("div", { className: n.cornerItem, children: /* @__PURE__ */ p("span", { className: n.tokens, children: [
            /* @__PURE__ */ s(Lr, { value: qe }),
            /* @__PURE__ */ s("span", { children: "tokens" })
          ] }) }, "tokens") })
        ] }),
        /* @__PURE__ */ s(Me, { reduced: d, children: /* @__PURE__ */ p("div", { className: n.editorStack, children: [
          at.map((i) => {
            const E = !!X || te !== i.id;
            return /* @__PURE__ */ s(Zt, { value: i.id, forceMount: !0, tabIndex: -1, className: n.pane, "data-hidden": E || void 0, inert: E, children: /* @__PURE__ */ s(
              zr,
              {
                value: M[i.id],
                onChange: (ee) => Ct(i.id, ee),
                variables: Ee,
                toneOf: Ae,
                label: i.label,
                missing: xt,
                activeVariable: _t,
                flash: yt,
                onChipClick: Pt,
                onSubmit: ke,
                placeholder: i.placeholder,
                readOnly: E || !q,
                "aria-describedby": `${U}-hint`,
                tabIndex: E ? -1 : 0
              }
            ) }, i.id);
          }),
          X && _e && /* @__PURE__ */ s("div", { className: n.diffPane, role: "region", "aria-label": `Changes from ${X.label} to ${w.label}, ${te} prompt`, children: /* @__PURE__ */ s("div", { className: n.diffText, children: _e.runs.map((i, E) => /* @__PURE__ */ s(Wr, { run: i, toneOf: Ae }, E)) }) })
        ] }) }),
        /* @__PURE__ */ s("div", { className: n.hint, id: `${U}-hint`, children: !X && !q ? (
          // The read-only note wraps on narrow cards, so it stays out of the one-line Swap.
          /* @__PURE__ */ p("span", { className: n.readOnly, children: [
            w.label,
            " is published and read-only.",
            (I || D) && /* @__PURE__ */ p(Z, { variant: "secondary", size: "xs", onClick: Lt, children: [
              /* @__PURE__ */ s(bn, { width: 13, height: 13 }),
              I ? `Open draft ${I.label}` : "Edit as new draft"
            ] })
          ] })
        ) : /* @__PURE__ */ s(ue, { value: X ? `compare-${X.id}` : "edit", reduced: d, children: X ? /* @__PURE__ */ p(se, { children: [
          /* @__PURE__ */ p("span", { className: n.hintVersions, children: [
            X.label,
            " to ",
            w.label
          ] }),
          /* @__PURE__ */ s("span", { className: n.legendAdd, children: "+ added" }),
          /* @__PURE__ */ s("span", { className: n.legendRemove, children: "− removed" })
        ] }) : /* @__PURE__ */ p(se, { children: [
          "Type ",
          /* @__PURE__ */ s("span", { className: n.hintKey, children: "{{" }),
          " to add a variable"
        ] }) }) })
      ] }),
      /* @__PURE__ */ p("div", { className: n.vars, children: [
        /* @__PURE__ */ s(Me, { reduced: d, children: /* @__PURE__ */ s("div", { className: n.fields, children: We.map((i) => /* @__PURE__ */ s("div", { className: n.field, "data-tone": Ae(i), "data-wide": kt(i) || void 0, children: /* @__PURE__ */ s(
          Ge,
          {
            id: `${U}-field-${i}`,
            label: /* @__PURE__ */ p("span", { className: n.fieldLabel, children: [
              /* @__PURE__ */ s("span", { className: n.fieldDot, "aria-hidden": "true" }),
              i
            ] }),
            size: "sm",
            className: n.input,
            spellCheck: !1,
            autoComplete: "off",
            placeholder: "Empty",
            value: r[i] ?? "",
            onChange: (E) => {
              const ee = E.target.value;
              v((Bt) => ({ ...Bt, [i]: ee })), bt({ name: i, at: performance.now() });
            },
            onFocus: () => Fe(i),
            onBlur: () => Fe((E) => E === i ? null : E)
          }
        ) }, i)) }) }),
        /* @__PURE__ */ p("div", { className: n.runRow, children: [
          l.length > 0 ? /* @__PURE__ */ s(
            Ht,
            {
              label: "Test case",
              size: "sm",
              options: l.map((i) => ({ value: i.id, label: i.label })),
              value: ge?.id ?? "",
              onValueChange: St,
              className: n.cases
            }
          ) : /* @__PURE__ */ s("span", {}),
          /* @__PURE__ */ p(
            Z,
            {
              variant: "primary",
              size: "sm",
              className: n.run,
              "aria-label": ne ? "Stop run" : "Run prompt",
              "aria-keyshortcuts": "Meta+Enter Control+Enter",
              "data-running": ne || void 0,
              onClick: ne ? wt : ke,
              children: [
                /* @__PURE__ */ p("span", { className: n.runIcon, "aria-hidden": "true", children: [
                  /* @__PURE__ */ s(hn, { "data-on": !ne || void 0 }),
                  /* @__PURE__ */ s(ut, { "data-on": ne || void 0 })
                ] }),
                /* @__PURE__ */ p("span", { className: n.runLabel, "aria-hidden": "true", children: [
                  /* @__PURE__ */ s("span", { "data-on": !ne || void 0, children: "Run" }),
                  /* @__PURE__ */ s("span", { "data-on": ne || void 0, children: "Stop" })
                ] }),
                /* @__PURE__ */ s("span", { className: n.runKeys, "aria-hidden": "true", children: "⌘↵" })
              ]
            }
          )
        ] })
      ] }),
      F && ye || $ === "placeholder" ? /* @__PURE__ */ s(Me, { className: n.outputFrame, hold: ne, reduced: d, children: /* @__PURE__ */ s("div", { className: n.output, "data-state": F?.status ?? "idle", children: !F || !ye ? /* @__PURE__ */ s("div", { className: n.outputIdle, children: ge ? /* @__PURE__ */ p("span", { children: [
        "Run ",
        /* @__PURE__ */ s("span", { className: n.idleCase, children: ge.label }),
        " to see the reply here."
      ] }) : /* @__PURE__ */ s("span", { children: "Run the prompt to see the reply here." }) }) : /* @__PURE__ */ p(se, { children: [
        /* @__PURE__ */ p("div", { className: n.outputHead, children: [
          /* @__PURE__ */ s(ue, { value: `${F.status}:${F.caseLabel}`, className: n.outputStatus, reduced: d, children: /* @__PURE__ */ p("span", { className: n.outputStatusInner, "data-status": F.status, children: [
            ye.icon,
            /* @__PURE__ */ s("span", { className: ye.shimmer ? n.shimmer : void 0, children: ye.label }),
            F.caseLabel && /* @__PURE__ */ s("span", { className: n.outputCase, children: F.caseLabel })
          ] }) }),
          /* @__PURE__ */ s("span", { className: n.outputCopy, "data-on": Ze || void 0, children: /* @__PURE__ */ s(jr, { text: F.text, disabled: !Ze }) })
        ] }),
        /* @__PURE__ */ s("div", { className: n.outputBody, children: /* @__PURE__ */ s("div", { className: n.outputRun, children: F.status === "error" ? /* @__PURE__ */ p("div", { className: n.errorBox, role: "alert", children: [
          /* @__PURE__ */ s("p", { className: n.errorText, children: F.error }),
          /* @__PURE__ */ s(Z, { variant: "secondary", size: "sm", onClick: ke, children: "Retry" })
        ] }) : /* @__PURE__ */ s("div", { ref: Ke, className: n.reply, "aria-busy": ne || void 0 }) }) }),
        Ie && /* @__PURE__ */ s("div", { className: n.outputFoot, children: /* @__PURE__ */ s(ue, { value: Ie, className: n.outputFootText, reduced: d, children: Ie }) })
      ] }) }) }) : null
    ] }),
    /* @__PURE__ */ s("div", { className: n.srOnly, role: "status", "aria-live": "polite", children: V }),
    /* @__PURE__ */ s(
      et,
      {
        open: b === "version",
        anchor: fe,
        align: "start",
        label: "Versions",
        className: n.versionMenu,
        onClose: () => y(null),
        initialFocus: () => ze.current?.querySelector('[aria-checked="true"]'),
        reduced: d,
        children: /* @__PURE__ */ s(
          Mr,
          {
            versions: o,
            openId: w.id,
            productionId: t,
            pickId: P,
            canUndo: !!x,
            now: k,
            reduced: d,
            listRef: ze,
            onPick: ae,
            onOpen: Dt,
            onCompare: Tt,
            onPromote: N && Et,
            onUndo: At,
            onDiscard: q && L ? It : void 0
          }
        )
      }
    ),
    /* @__PURE__ */ s(
      et,
      {
        open: b === "publish",
        anchor: Oe,
        align: "end",
        label: `Publish ${w.label}`,
        className: n.publishMenu,
        onClose: () => y(null),
        initialFocus: () => Ve.current,
        reduced: d,
        children: /* @__PURE__ */ p(
          "form",
          {
            className: n.publishForm,
            onSubmit: (i) => {
              i.preventDefault(), Mt();
            },
            children: [
              /* @__PURE__ */ p("p", { className: n.publishTitle, children: [
                "Publish ",
                w.label
              ] }),
              /* @__PURE__ */ s("p", { className: n.publishText, children: "Published versions are read-only. Edit one later and it starts a new draft." }),
              /* @__PURE__ */ s(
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
              /* @__PURE__ */ p("label", { className: n.publishToggle, children: [
                /* @__PURE__ */ s("span", { children: "Promote to production" }),
                /* @__PURE__ */ s(Ut, { checked: H.activate, onCheckedChange: (i) => J((E) => ({ ...E, activate: i })), "aria-label": "Promote to production" })
              ] }),
              /* @__PURE__ */ p("div", { className: n.publishActions, children: [
                /* @__PURE__ */ s(Z, { type: "button", variant: "secondary", size: "sm", onClick: () => y(null), children: "Cancel" }),
                /* @__PURE__ */ s(Z, { type: "submit", variant: "primary", size: "sm", loading: H.pending, children: H.activate ? "Publish and promote" : "Publish" })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const Gr = [];
export {
  va as PromptStudio
};
