import "./ai-chat.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as g, Fragment as wt } from "react/jsx-runtime";
import * as X from "@radix-ui/react-tooltip";
import { Check as vt, Copy as kt, Paperclip as Nt, Square as bt, ArrowUp as yt, FileText as Ct, X as xt, ChevronDown as De, SquarePen as qe, Pencil as Tt, CircleAlert as Ve, ChevronRight as Ge, LoaderCircle as It, Wrench as Mt, ChevronLeft as Rt, RotateCcw as St, ThumbsUp as At, ThumbsDown as $t, ArrowDown as Lt } from "lucide-react";
/* empty css                               */
import { createContext as Et, useContext as zt, useState as T, useRef as C, useEffect as B, memo as de, useLayoutEffect as le, useCallback as E, useMemo as Z, Fragment as Oe, useId as Ue } from "react";
import { o as Bt } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as Dt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as Ot } from "@ui-sdk/core";
import { S as ue } from "./chunks/swap-HkFMuNJ0.js";
import { Tooltip as Ft } from "./tooltip.js";
import { DropdownMenu as Fe } from "./dropdown-menu.js";
import { Button as ke } from "./button.js";
import { T as Ye } from "./chunks/text-shimmer-2YCom34d.js";
import { usePuiPortalProps as Ht } from "./theme.js";
const Wt = "_root_1hh3o_3", Pt = "_srOnly_1hh3o_34", Kt = "_chip_1hh3o_46", jt = "_headerButton_1hh3o_47", qt = "_action_1hh3o_48", Vt = "_thought_1hh3o_49", Gt = "_toolChip_1hh3o_50", Ut = "_labelButton_1hh3o_51", Yt = "_roundButton_1hh3o_52", Jt = "_suggestion_1hh3o_53", Xt = "_attachmentRemove_1hh3o_54", Zt = "_jump_1hh3o_55", Qt = "_send_1hh3o_56", en = "_header_1hh3o_47", tn = "_spacer_1hh3o_124", nn = "_chipChevron_1hh3o_148", on = "_titleSlot_1hh3o_157", rn = "_titleText_1hh3o_160", sn = "_chipMark_1hh3o_166", an = "_replyMark_1hh3o_173", cn = "_sourceMark_1hh3o_174", ln = "_toolMark_1hh3o_175", hn = "_suggestionIcon_1hh3o_176", dn = "_menu_1hh3o_189", un = "_swap_1hh3o_195", pn = "_swapItem_1hh3o_202", mn = "_glyph_1hh3o_228", _n = "_glyphItem_1hh3o_233", fn = "_body_1hh3o_259", gn = "_scroller_1hh3o_266", wn = "_content_1hh3o_274", vn = "_pane_1hh3o_280", kn = "_thread_1hh3o_297", Nn = "_turn_1hh3o_308", bn = "_turnBody_1hh3o_312", yn = "_userRow_1hh3o_327", Cn = "_userLine_1hh3o_333", xn = "_userActions_1hh3o_340", Tn = "_bubble_1hh3o_345", In = "_bubbleText_1hh3o_353", Mn = "_sentAttachments_1hh3o_358", Rn = "_attachments_1hh3o_359", Sn = "_editCard_1hh3o_371", An = "_editActions_1hh3o_387", $n = "_reply_1hh3o_173", Ln = "_replyHead_1hh3o_402", En = "_markDot_1hh3o_420", zn = "_thoughtStatic_1hh3o_428", Bn = "_thoughtLabel_1hh3o_439", Dn = "_thoughtChevron_1hh3o_442", On = "_reasoningText_1hh3o_450", Fn = "_fold_1hh3o_461", Hn = "_foldInner_1hh3o_471", Wn = "_tools_1hh3o_478", Pn = "_tool_1hh3o_50", Kn = "_toolIcon_1hh3o_507", jn = "_toolName_1hh3o_511", qn = "_toolError_1hh3o_514", Vn = "_toolMarks_1hh3o_517", Gn = "_toolSummary_1hh3o_527", Un = "_spinner_1hh3o_533", Yn = "_toolDetail_1hh3o_541", Jn = "_sourceList_1hh3o_547", Xn = "_sourceRow_1hh3o_555", Zn = "_sourceRowIndex_1hh3o_573", Qn = "_sourceRowTitle_1hh3o_580", eo = "_sourceRowDomain_1hh3o_586", to = "_io_1hh3o_592", no = "_ioLabel_1hh3o_596", oo = "_ioPre_1hh3o_601", ro = "_markdown_1hh3o_615", so = "_paragraph_1hh3o_622", io = "_heading_1hh3o_623", ao = "_list_1hh3o_624", co = "_strong_1hh3o_644", lo = "_inlineCode_1hh3o_647", ho = "_chunk_1hh3o_658", uo = "_cites_1hh3o_667", po = "_cite_1hh3o_667", mo = "_sourceCard_1hh3o_696 _surface_1a7cq_2", _o = "_sourceHead_1hh3o_714", fo = "_sourceDomain_1hh3o_727", go = "_sourceIndex_1hh3o_733", wo = "_sourceTitle_1hh3o_737", vo = "_sourceSnippet_1hh3o_740", ko = "_codeBlock_1hh3o_746", No = "_codeHead_1hh3o_753", bo = "_codeLang_1hh3o_762", yo = "_codePre_1hh3o_773", Co = "_tokKeyword_1hh3o_781", xo = "_tokNumber_1hh3o_784", To = "_tokString_1hh3o_787", Io = "_tokComment_1hh3o_790", Mo = "_error_1hh3o_795", Ro = "_errorIcon_1hh3o_806", So = "_errorText_1hh3o_810", Ao = "_errorTitle_1hh3o_815", $o = "_errorMessage_1hh3o_818", Lo = "_stopped_1hh3o_821", Eo = "_actions_1hh3o_829", zo = "_actionGroup_1hh3o_835", Bo = "_versions_1hh3o_852", Do = "_versionCount_1hh3o_856", Oo = "_hoverable_1hh3o_864", Fo = "_empty_1hh3o_882", Ho = "_greeting_1hh3o_891", Wo = "_suggestions_1hh3o_899", Po = "_dock_1hh3o_951", Ko = "_composer_1hh3o_958", jo = "_attachment_1hh3o_54", qo = "_attachmentIcon_1hh3o_990", Vo = "_attachmentName_1hh3o_994", Go = "_attachmentSize_1hh3o_1000", Uo = "_composerRow_1hh3o_1012", Yo = "_field_1hh3o_1026", Jo = "_input_1hh3o_1032", Xo = "_editField_1hh3o_1064", Zo = "_modelName_1hh3o_1112", s = {
  root: Wt,
  srOnly: Pt,
  chip: Kt,
  headerButton: jt,
  action: qt,
  thought: Vt,
  toolChip: Gt,
  labelButton: Ut,
  roundButton: Yt,
  suggestion: Jt,
  attachmentRemove: Xt,
  jump: Zt,
  send: Qt,
  header: en,
  spacer: tn,
  chipChevron: nn,
  titleSlot: on,
  titleText: rn,
  chipMark: sn,
  replyMark: an,
  sourceMark: cn,
  toolMark: ln,
  suggestionIcon: hn,
  menu: dn,
  swap: un,
  swapItem: pn,
  glyph: mn,
  glyphItem: _n,
  body: fn,
  scroller: gn,
  content: wn,
  pane: vn,
  thread: kn,
  turn: Nn,
  turnBody: bn,
  userRow: yn,
  userLine: Cn,
  userActions: xn,
  bubble: Tn,
  bubbleText: In,
  sentAttachments: Mn,
  attachments: Rn,
  editCard: Sn,
  editActions: An,
  reply: $n,
  replyHead: Ln,
  markDot: En,
  thoughtStatic: zn,
  thoughtLabel: Bn,
  thoughtChevron: Dn,
  reasoningText: On,
  fold: Fn,
  foldInner: Hn,
  tools: Wn,
  tool: Pn,
  toolIcon: Kn,
  toolName: jn,
  toolError: qn,
  toolMarks: Vn,
  toolSummary: Gn,
  spinner: Un,
  toolDetail: Yn,
  sourceList: Jn,
  sourceRow: Xn,
  sourceRowIndex: Zn,
  sourceRowTitle: Qn,
  sourceRowDomain: eo,
  io: to,
  ioLabel: no,
  ioPre: oo,
  markdown: ro,
  paragraph: so,
  heading: io,
  list: ao,
  strong: co,
  inlineCode: lo,
  chunk: ho,
  cites: uo,
  cite: po,
  sourceCard: mo,
  sourceHead: _o,
  sourceDomain: fo,
  sourceIndex: go,
  sourceTitle: wo,
  sourceSnippet: vo,
  codeBlock: ko,
  codeHead: No,
  codeLang: bo,
  codePre: yo,
  tokKeyword: Co,
  tokNumber: xo,
  tokString: To,
  tokComment: Io,
  error: Mo,
  errorIcon: Ro,
  errorText: So,
  errorTitle: Ao,
  errorMessage: $o,
  stopped: Lo,
  actions: Eo,
  actionGroup: zo,
  versions: Bo,
  versionCount: Do,
  hoverable: Oo,
  empty: Fo,
  greeting: Ho,
  suggestions: Wo,
  dock: Po,
  composer: Ko,
  attachment: jo,
  attachmentIcon: qo,
  attachmentName: Vo,
  attachmentSize: Go,
  composerRow: Uo,
  field: Yo,
  input: Jo,
  editField: Xo,
  modelName: Zo
}, z = (...e) => e.filter(Boolean).join(" "), Je = Et(null);
function te() {
  const e = zt(Je);
  if (!e) throw new Error("AI chat parts render inside AiChat.");
  return e;
}
const Qo = { omega: 30, eps: 0.05 };
function ee({ swapKey: e, className: t, children: o }) {
  return /* @__PURE__ */ n(ue, { swapKey: e, className: z(s.swap, t), itemClassName: s.swapItem, width: Qo, children: o });
}
function ye({ open: e, id: t, className: o, children: r }) {
  return /* @__PURE__ */ n("div", { id: t, className: s.fold, "data-open": e || void 0, inert: !e || void 0, children: /* @__PURE__ */ n("div", { className: z(s.foldInner, o), children: r }) });
}
function L({ label: e, className: t, children: o, ...r }) {
  return /* @__PURE__ */ n(Ft, { content: e, children: /* @__PURE__ */ n("button", { type: "button", ...r, "aria-label": e, className: z(s.action, t), children: o }) });
}
function Ce({ text: e, what: t, withLabel: o, className: r }) {
  const { copy: l } = te(), [c, h] = T(!1), i = C(0);
  B(() => () => clearTimeout(i.current), []);
  const p = async () => {
    await l(e, t) && (h(!0), clearTimeout(i.current), i.current = window.setTimeout(() => h(!1), 1600));
  }, u = /* @__PURE__ */ n(ue, { swapKey: c ? "done" : "copy", className: s.glyph, itemClassName: s.glyphItem, children: c ? /* @__PURE__ */ n(vt, { size: 15, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ n(kt, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) });
  return o ? /* @__PURE__ */ g("button", { type: "button", className: z(s.labelButton, r), onClick: p, children: [
    u,
    /* @__PURE__ */ n(ee, { swapKey: c ? "Copied" : "Copy", children: c ? "Copied" : "Copy" })
  ] }) : /* @__PURE__ */ n(L, { label: "Copy", className: r, onClick: p, children: u });
}
function Xe({ value: e, onChange: t, label: o, placeholder: r, onKeyDown: l, fieldRef: c, className: h }) {
  return /* @__PURE__ */ n("div", { className: z(s.field, h), "data-value": e, children: /* @__PURE__ */ n(
    "textarea",
    {
      ref: c,
      rows: 1,
      "aria-label": o,
      placeholder: r,
      value: e,
      className: s.input,
      onChange: (i) => t(i.target.value),
      onKeyDown: l
    }
  ) });
}
const Ze = (e) => e.key === "Enter" && !e.shiftKey && !Ot(e);
function er(e) {
  if (e != null)
    return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
function Qe({ file: e, onRemove: t }) {
  const o = er(e.size);
  return /* @__PURE__ */ g("span", { className: s.attachment, children: [
    /* @__PURE__ */ n(Ct, { size: 14, strokeWidth: 1.8, "aria-hidden": !0, className: s.attachmentIcon }),
    /* @__PURE__ */ n("span", { className: s.attachmentName, children: e.name }),
    o && /* @__PURE__ */ n("span", { className: s.attachmentSize, children: o }),
    t && /* @__PURE__ */ n("button", { type: "button", className: s.attachmentRemove, "aria-label": `Remove ${e.name}`, onClick: t, children: /* @__PURE__ */ n(xt, { size: 13, strokeWidth: 2, "aria-hidden": !0 }) })
  ] });
}
const tr = de(function({ placeholder: t, busy: o, onSend: r, onStop: l, fieldRef: c }) {
  const [h, i] = T(""), [p, u] = T([]), d = C(null), k = !!(h.trim() || p.length), w = () => {
    k && (r(h.trim(), p), i(""), u([]));
  };
  return /* @__PURE__ */ g(
    "form",
    {
      className: s.composer,
      onSubmit: (v) => {
        v.preventDefault(), o && !k ? l() : w();
      },
      children: [
        /* @__PURE__ */ n(ye, { open: p.length > 0, children: /* @__PURE__ */ n("ul", { className: s.attachments, "aria-label": "Attachments", children: p.map((v, f) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(Qe, { file: v, onRemove: () => u((N) => N.filter((I, S) => S !== f)) }) }, `${v.name}-${f}`)) }) }),
        /* @__PURE__ */ g("div", { className: s.composerRow, children: [
          /* @__PURE__ */ n(L, { label: "Attach files", className: s.roundButton, onClick: () => d.current?.click(), children: /* @__PURE__ */ n(Nt, { size: 18, strokeWidth: 1.8, "aria-hidden": !0 }) }),
          /* @__PURE__ */ n(
            "input",
            {
              ref: d,
              type: "file",
              multiple: !0,
              hidden: !0,
              onChange: (v) => {
                const f = [...v.target.files ?? []].map((N) => ({ name: N.name, size: N.size, type: N.type || void 0 }));
                u((N) => [...N, ...f]), v.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ n(
            Xe,
            {
              value: h,
              onChange: i,
              label: "Message",
              placeholder: t,
              fieldRef: c,
              className: s.composerField,
              onKeyDown: (v) => {
                v.key === "Escape" && o ? (v.preventDefault(), l()) : Ze(v) && (v.preventDefault(), w());
              }
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: o ? "button" : "submit",
              className: s.send,
              "data-state": o ? "stop" : k ? "ready" : "idle",
              "aria-label": o ? "Stop reply" : "Send message",
              disabled: !o && !k,
              onClick: o ? l : void 0,
              children: /* @__PURE__ */ n(ue, { swapKey: o ? "stop" : "send", className: s.glyph, itemClassName: s.glyphItem, children: o ? /* @__PURE__ */ n(bt, { size: 13, fill: "currentColor", strokeWidth: 0, "aria-hidden": !0 }) : /* @__PURE__ */ n(yt, { size: 18, strokeWidth: 2, "aria-hidden": !0 }) })
            }
          )
        ] })
      ]
    }
  );
});
function nr(e, t, o) {
  const [r, l] = T(!1), c = C({ stuck: !0, raf: 0, top: 0, reduced: o });
  le(() => {
    c.current.reduced = o;
  }, [o]);
  const h = E(() => {
    const d = c.current;
    if (d.raf) return;
    const k = () => {
      d.raf = 0;
      const w = e.current;
      if (!w || !d.stuck) return;
      const v = w.scrollHeight - w.clientHeight, f = v - w.scrollTop;
      if (f <= 1 || d.reduced) {
        w.scrollTop = v, d.top = w.scrollTop;
        return;
      }
      w.scrollTop += Math.max(1, f * 0.22), d.top = w.scrollTop, d.raf = requestAnimationFrame(k);
    };
    d.raf = requestAnimationFrame(k);
  }, [e]);
  B(() => {
    const d = e.current, k = t.current;
    if (!d || !k) return;
    const w = c.current, v = () => d.scrollHeight - d.clientHeight - d.scrollTop, f = () => {
      d.style.setProperty("--chat-viewport", `${d.clientHeight}px`), w.stuck ? h() : l(v() > 48);
    }, N = () => {
      const A = v();
      d.scrollTop < w.top - 2 && (w.stuck = !1), A < 2 && (w.stuck = !0), w.top = d.scrollTop, l(!w.stuck && A > 48);
    }, I = (A) => {
      A.deltaY < 0 && d.scrollHeight > d.clientHeight && (w.stuck = !1);
    }, S = new ResizeObserver(f);
    return S.observe(d), S.observe(k), d.addEventListener("scroll", N, { passive: !0 }), d.addEventListener("wheel", I, { passive: !0 }), () => {
      S.disconnect(), d.removeEventListener("scroll", N), d.removeEventListener("wheel", I), cancelAnimationFrame(w.raf), w.raf = 0;
    };
  }, [e, t, h]);
  const i = E(() => {
    c.current.stuck = !0, l(!1), h();
  }, [h]), p = E(
    (d) => {
      const k = e.current, w = c.current;
      k && (cancelAnimationFrame(w.raf), w.raf = 0, w.stuck = d == null, k.scrollTop = d ?? k.scrollHeight, w.top = k.scrollTop, l(d != null && k.scrollHeight - k.clientHeight - k.scrollTop > 48));
    },
    [e]
  ), u = E(() => c.current.stuck ? null : e.current?.scrollTop ?? null, [e]);
  return { away: r, stick: i, place: p, position: u };
}
const or = /* @__PURE__ */ n(qe, { size: 16, strokeWidth: 1.8, "aria-hidden": !0 });
function rr(e, t, o, r) {
  const l = [{ label: "New chat", icon: or, onSelect: r }], c = /* @__PURE__ */ new Map();
  for (const h of e) c.set(h.group ?? "", [...c.get(h.group ?? "") ?? [], h]);
  for (const [h, i] of c)
    h && l.push({ type: "label", label: h, separatorBefore: !0 }), i.forEach(
      (p, u) => l.push({ label: p.title, current: p.id === t, onSelect: () => o(p.id), separatorBefore: !h && u === 0 })
    );
  return l;
}
const sr = de(function({ title: t, chats: o, openId: r, model: l, models: c, onOpenChat: h, onNewChat: i, onModel: p }) {
  return /* @__PURE__ */ g("header", { className: s.header, children: [
    /* @__PURE__ */ n(
      Fe,
      {
        align: "start",
        contentClassName: s.menu,
        items: rr(o, r, h, i),
        trigger: /* @__PURE__ */ g("button", { type: "button", className: s.chip, "data-kind": "title", "aria-label": `Chats, current: ${t}`, children: [
          /* @__PURE__ */ n(ee, { swapKey: t, className: s.titleSlot, children: /* @__PURE__ */ n("span", { className: s.titleText, children: t }) }),
          /* @__PURE__ */ n(De, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: s.chipChevron })
        ] })
      }
    ),
    /* @__PURE__ */ n("span", { className: s.spacer }),
    /* @__PURE__ */ n(
      Fe,
      {
        align: "end",
        contentClassName: s.menu,
        items: [
          {
            type: "radio",
            value: l.id,
            onValueChange: p,
            options: c.map((u) => ({ value: u.id, label: u.name, icon: u.mark, accessory: u.note }))
          }
        ],
        trigger: /* @__PURE__ */ g("button", { type: "button", className: s.chip, "data-kind": "model", "aria-label": `Model: ${l.name}`, children: [
          /* @__PURE__ */ g(ee, { swapKey: l.id, className: s.modelSlot, children: [
            l.mark != null && /* @__PURE__ */ n("span", { className: s.chipMark, children: l.mark }),
            /* @__PURE__ */ n("span", { className: s.modelName, children: l.name })
          ] }),
          /* @__PURE__ */ n(De, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: s.chipChevron })
        ] })
      }
    ),
    /* @__PURE__ */ n(L, { label: "New chat", className: s.headerButton, onClick: i, children: /* @__PURE__ */ n(qe, { size: 18, strokeWidth: 1.8, "aria-hidden": !0 }) })
  ] });
}), et = (e) => Math.max(1, Math.round(e)), pe = (e, t) => e.reasoning && e.thoughtFor == null ? { ...e, thoughtFor: et(t) } : e;
function ir(e, t, o) {
  switch (t.type) {
    case "reasoning":
      return { ...e, reasoning: (e.reasoning ?? "") + t.delta };
    case "reasoning-end":
      return { ...e, thoughtFor: t.seconds ?? et(o) };
    case "tool": {
      const r = e.tools ?? [], l = r.findIndex((c) => c.id === t.tool.id);
      return { ...e, tools: l < 0 ? [...r, t.tool] : r.map((c, h) => h === l ? { ...c, ...t.tool } : c) };
    }
    case "sources":
      return { ...e, sources: t.sources };
    case "text":
      return { ...pe(e, o), content: e.content + t.delta, status: "streaming" };
    case "error":
      return tt(e, t.message, o);
  }
}
const ar = (e, t) => ({ ...pe(e, t), status: "done" }), tt = (e, t, o) => ({
  ...pe(e, o),
  status: "error",
  error: t
}), cr = (e, t, o) => ({
  ...pe(e, o),
  content: e.content.slice(0, t),
  status: "stopped"
}), he = (e) => e?.status === "thinking" || e?.status === "streaming", Ne = (e) => e === " " || e === `
` || e === "	" || e === "\r";
function lr(e, t, o) {
  let r = t;
  for (; r < e.length && !Ne(e[r]); )
    if (e[r] === "`" && !e.startsWith("```", r)) {
      const l = e.indexOf("`", r + 1);
      if (l < 0) return o ? e.length : null;
      r = l + 1;
    } else r++;
  return r === e.length && !o ? null : r;
}
function hr(e, t, o) {
  let r = t;
  for (; r > 0 && e[r - 1] === " "; ) r--;
  return r > 0 && e[r - 1] !== `
` ? !1 : /^(?:[-*+]|\d+[.)]|#{1,4}|```[\w+-]*|~~~[\w+-]*)$/.test(e.slice(t, o));
}
function dr(e, t, o, r) {
  let l = t, c = null;
  for (let h = 0; h < o; ) {
    let i = l;
    for (; i < e.length && Ne(e[i]); ) i++;
    if (i >= e.length) break;
    const p = lr(e, i, r);
    if (p === null) break;
    let u = p;
    for (; u < e.length && Ne(e[u]); ) u++;
    l = u, !hr(e, i, p) && (h++, c = u);
  }
  return c;
}
const U = 34, ur = 240;
function pr(e, t) {
  const [o, r] = T(null), l = C(e), c = C(t);
  le(() => {
    l.current = e, c.current = t;
  });
  const h = C({ reveal: null, raf: 0, timer: 0, last: 0, debt: 0, words: 3 }), i = e?.id, p = e?.content.length ?? 0, u = e?.final ?? !0;
  return B(() => {
    const d = h.current;
    return i && d.reveal?.id !== i && (d.reveal = { id: i, shown: 0, cuts: [0], live: !0 }, Object.assign(d, { last: 0, debt: 0, words: 3 }), r(d.reveal)), () => {
      cancelAnimationFrame(d.raf), clearTimeout(d.timer), d.raf = 0, d.timer = 0;
    };
  }, [i]), B(() => {
    const d = h.current;
    if (!i || d.reveal?.id !== i || !d.reveal.live || d.raf || d.timer) return;
    const k = (v) => {
      d.reveal = v, r(v);
    }, w = (v) => {
      d.raf = 0;
      const f = l.current, N = d.reveal;
      if (!f || !N || f.id !== N.id) return;
      d.debt = Math.min(d.debt + (d.last ? v - d.last : U), U * 2), d.last = v;
      let I = N.shown;
      const S = [...N.cuts];
      let A = !1;
      for (; d.debt >= U; ) {
        d.debt -= U;
        const x = dr(f.content, I, d.words, f.final) ?? (f.final && I < f.content.length ? f.content.length : null);
        if (x === null) {
          d.debt += U, A = !0;
          break;
        }
        d.words = d.words === 3 ? 4 : 3, I = x, S.push(x);
      }
      I !== N.shown && k({ ...N, shown: I, cuts: S }), I < f.content.length && !A ? d.raf = requestAnimationFrame(w) : f.final && I >= f.content.length && (d.timer = window.setTimeout(() => {
        d.timer = 0, d.reveal?.id === N.id && (k({ ...d.reveal, live: !1 }), c.current(N.id));
      }, ur));
    };
    d.raf = requestAnimationFrame(w);
  }, [i, p, u]), o?.id === i ? o : null;
}
function nt(e, t) {
  return { id: e.id, versions: [{ id: e.id, user: e, reply: t, next: null }], active: 0 };
}
function He(e) {
  let t = null;
  for (let o = 0; o < e.length; o++) {
    const r = e[o];
    if (r.role !== "user") continue;
    const l = e[o + 1]?.role === "assistant" ? e[o + 1] : void 0;
    t = xe(t, nt(r, l));
  }
  return t;
}
function ie(e) {
  const t = [];
  for (let o = e; o; ) {
    const r = o.versions[o.active];
    t.push({ turn: o, version: r }), o = r.next;
  }
  return t;
}
function mr(e) {
  return ie(e).flatMap(({ version: t }) => t.reply ? [t.user, t.reply] : [t.user]);
}
function xe(e, t) {
  if (!e) return t;
  const o = e.versions[e.active];
  return Te(e, e.active, { ...o, next: xe(o.next, t) });
}
function We(e, t, o, r) {
  return ne(
    e,
    (l) => l.id === t ? { ...l, versions: [...l.versions, { id: o.id, user: o, reply: r, next: null }], active: l.versions.length } : void 0
  );
}
function _r(e, t, o) {
  return ne(e, (r) => {
    const l = r.versions.findIndex((c) => c.id === t);
    return l < 0 ? void 0 : Te(r, l, { ...r.versions[l], reply: o });
  });
}
function fr(e, t, o) {
  return ne(
    e,
    (r) => r.id === t ? { ...r, active: Math.max(0, Math.min(r.versions.length - 1, o)) } : void 0
  );
}
function Pe(e, t, o) {
  return ne(e, (r) => {
    const l = r.versions.findIndex((h) => h.reply?.id === t);
    if (l < 0) return;
    const c = r.versions[l];
    return Te(r, l, { ...c, reply: o(c.reply) });
  });
}
function ae(e, t) {
  for (const o of e?.versions ?? []) {
    const r = o.reply?.id === t ? o.reply : ae(o.next, t);
    if (r) return r;
  }
}
function Te(e, t, o) {
  return { ...e, versions: e.versions.map((r, l) => l === t ? o : r) };
}
function ne(e, t) {
  if (!e) return e;
  const o = t(e);
  if (o) return o;
  let r = !1;
  const l = e.versions.map((c) => {
    const h = ne(c.next, t);
    return h === c.next ? c : (r = !0, { ...c, next: h });
  });
  return r ? { ...e, versions: l } : e;
}
function Q(e, t, o, r = !1) {
  const l = [];
  let c = t;
  const h = (i) => {
    i > c && l.push({ kind: "text", at: c, text: e.slice(c, i) });
  };
  for (let i = t; i < o; ) {
    if (e.startsWith("**", i)) {
      const p = e.indexOf("**", i + 2), u = p >= 0 && p + 2 <= o;
      if (u || r && i + 2 < o) {
        const d = u ? p : o;
        h(i), l.push({ kind: "strong", at: i, children: Q(e, i + 2, d, r) }), i = c = Math.min(o, d + 2);
        continue;
      }
    } else if (e[i] === "`") {
      const p = e.indexOf("`", i + 1);
      if (p > i + 1 && p < o) {
        h(i), l.push({ kind: "code", at: i, text: e.slice(i + 1, p) }), i = c = p + 1;
        continue;
      }
    } else if (e[i] === "[") {
      const p = /^\[(\d{1,2})\]/.exec(e.slice(i, Math.min(o, i + 4)));
      if (p) {
        h(i), l.push({ kind: "cite", at: i, n: Number(p[1]) }), i = c = i + p[0].length;
        continue;
      }
    }
    i++;
  }
  return h(o), l.filter((i, p) => !(i.kind === "text" && !i.text.trim() && l[p - 1]?.kind === "cite" && l[p + 1]?.kind === "cite"));
}
const Ke = /^\s*(```|~~~)\s*([\w+-]*)\s*$/, gr = /^\s*([-*+]|(\d{1,3})[.)])\s+/, wr = /^#{1,4}\s+/;
function vr(e, t = !1) {
  const o = [];
  let r = 0;
  for (const p of e.split(`
`))
    o.push({ at: r, text: p }), r += p.length + 1;
  const l = [];
  let c = null, h = null;
  const i = () => {
    if (c && l.push({ kind: "paragraph", at: c.at, inlines: Q(e, c.at, c.end, t) }), h) {
      const p = h.items.filter((u) => u.end > u.at).map((u) => ({ at: u.at, inlines: Q(e, u.at, u.end, t) }));
      p.length && l.push({ kind: "list", at: h.at, ordered: h.ordered, start: h.start, items: p });
    }
    c = h = null;
  };
  for (let p = 0; p < o.length; p++) {
    const { at: u, text: d } = o[p], k = Ke.exec(d);
    if (k) {
      i();
      let f = p + 1;
      for (; f < o.length && !Ke.test(o[f].text); ) f++;
      const N = o.slice(p + 1, f).map((I) => I.text).join(`
`);
      N.trim() && l.push({ kind: "code", at: u, lang: k[2], code: N, codeAt: o[p + 1].at }), p = f;
      continue;
    }
    if (!d.trim()) {
      i();
      continue;
    }
    const w = wr.exec(d);
    if (w) {
      i(), l.push({ kind: "heading", at: u, inlines: Q(e, u + w[0].length, u + d.length, t) });
      continue;
    }
    const v = gr.exec(d);
    if (v) {
      const f = v[2] != null;
      (c || h && h.ordered !== f) && i(), h ??= { at: u, ordered: f, start: f ? Number(v[2]) : 1, items: [] }, h.items.push({ at: u + v[0].length, end: u + d.length });
      continue;
    }
    h ? h.items[h.items.length - 1].end = u + d.length : c ? c.end = u + d.length : c = { at: u, end: u + d.length };
  }
  return i(), l;
}
function be({ at: e, text: t, cuts: o }) {
  if (!o) return t;
  const r = e + t.length;
  let l = 0, c = o.length;
  for (; l < c; ) {
    const i = l + c >> 1;
    o[i] <= e ? l = i + 1 : c = i;
  }
  const h = [];
  for (let i = e, p = l; i < r; p++) {
    const u = p < o.length && o[p] < r ? o[p] : r;
    h.push(
      /* @__PURE__ */ n("span", { className: s.chunk, children: t.slice(i - e, u - e) }, i)
    ), i = u;
  }
  return h;
}
const ot = (e) => {
  if (e.domain) return e.domain;
  try {
    return new URL(e.url).hostname.replace(/^www\./, "");
  } catch {
    return;
  }
};
function kr({ n: e, source: t }) {
  const o = Ht();
  if (!t) return /* @__PURE__ */ n("span", { className: s.cite, children: e });
  const r = ot(t);
  return /* @__PURE__ */ g(X.Root, { disableHoverableContent: !0, children: [
    /* @__PURE__ */ n(X.Trigger, { asChild: !0, children: /* @__PURE__ */ n("a", { className: s.cite, href: t.url, target: "_blank", rel: "noreferrer", "aria-label": `Source ${e}: ${t.title}${r ? `, ${r}` : ""}`, children: e }) }),
    /* @__PURE__ */ n(X.Portal, { children: /* @__PURE__ */ g(X.Content, { ...o, side: "top", align: "center", sideOffset: 6, collisionPadding: 12, className: s.sourceCard, "aria-label": t.title, children: [
      /* @__PURE__ */ g("span", { className: s.sourceHead, children: [
        t.mark != null && /* @__PURE__ */ n("span", { className: s.sourceMark, children: t.mark }),
        /* @__PURE__ */ n("span", { className: s.sourceDomain, children: r }),
        /* @__PURE__ */ n("span", { className: s.sourceIndex, children: e })
      ] }),
      /* @__PURE__ */ n("span", { className: s.sourceTitle, children: t.title }),
      t.snippet && /* @__PURE__ */ n("span", { className: s.sourceSnippet, children: t.snippet })
    ] }) })
  ] });
}
function ce({ nodes: e, sources: t, cuts: o }) {
  const r = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l];
    if (c.kind !== "cite") {
      r.push(/* @__PURE__ */ n(Nr, { node: c, sources: t, cuts: o }, c.at));
      continue;
    }
    const h = [];
    for (; e[l]?.kind === "cite"; l++) h.push(e[l]);
    l--, r.push(
      /* @__PURE__ */ n("span", { className: s.cites, children: h.map((i) => /* @__PURE__ */ n("span", { className: o ? s.chunk : void 0, children: /* @__PURE__ */ n(kr, { n: i.n, source: t?.[i.n - 1] }) }, i.at)) }, c.at)
    );
  }
  return r;
}
function Nr({ node: e, sources: t, cuts: o }) {
  switch (e.kind) {
    case "text":
      return /* @__PURE__ */ n(be, { at: e.at, text: e.text, cuts: o });
    case "strong":
      return /* @__PURE__ */ n("strong", { className: s.strong, children: /* @__PURE__ */ n(ce, { nodes: e.children, sources: t, cuts: o }) });
    case "code":
      return /* @__PURE__ */ n("code", { className: o ? `${s.inlineCode} ${s.chunk}` : s.inlineCode, children: e.text });
  }
}
const je = {
  sql: new Set(
    "add alter and as asc begin between by case check column commit constraint create default delete desc distinct drop else end exists foreign from group having if in index insert into is join key left limit not null on or order primary references returning right rollback select set table text then transaction union unique update using valid validate values when where with integer bigint boolean timestamp varchar concurrently lock_timeout".split(" ")
  ),
  js: new Set(
    "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof interface let new null of return static super switch this throw true try type typeof undefined var void while yield".split(" ")
  )
}, br = (e) => /^(sql|psql|postgres(ql)?)$/i.test(e) ? je.sql : /^(js|jsx|ts|tsx|javascript|typescript)$/i.test(e) ? je.js : null, yr = /(--[^\n]*|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\$\d+|\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_]\w*)/g, Cr = { keyword: s.tokKeyword, string: s.tokString, number: s.tokNumber, comment: s.tokComment };
function xr(e, t, o) {
  const r = br(o);
  if (!r) return [{ at: t, text: e }];
  const l = [];
  let c = 0;
  for (const h of e.matchAll(yr)) {
    const i = h[1] ? "comment" : h[2] ? "string" : h[3] ? "number" : r.has(h[4].toLowerCase()) ? "keyword" : void 0;
    i && (h.index > c && l.push({ at: t + c, text: e.slice(c, h.index) }), l.push({ at: t + h.index, text: h[0], tone: i }), c = h.index + h[0].length);
  }
  return c < e.length && l.push({ at: t + c, text: e.slice(c) }), l;
}
function Tr({ block: e, cuts: t }) {
  const o = Z(() => xr(e.code, e.codeAt, e.lang), [e.code, e.codeAt, e.lang]);
  return /* @__PURE__ */ g("div", { className: s.codeBlock, children: [
    /* @__PURE__ */ g("div", { className: s.codeHead, children: [
      /* @__PURE__ */ n("span", { className: s.codeLang, children: e.lang || "code" }),
      /* @__PURE__ */ n(Ce, { text: e.code, what: "Code", withLabel: !0, className: s.codeCopy })
    ] }),
    /* @__PURE__ */ n("pre", { className: s.codePre, tabIndex: 0, "aria-label": `${e.lang || "Code"} code`, children: /* @__PURE__ */ n("code", { children: o.map(
      (r) => r.tone ? /* @__PURE__ */ n("span", { className: Cr[r.tone], children: /* @__PURE__ */ n(be, { at: r.at, text: r.text, cuts: t }) }, r.at) : /* @__PURE__ */ n(be, { at: r.at, text: r.text, cuts: t }, r.at)
    ) }) })
  ] });
}
const Ir = de(function({ text: t, sources: o, cuts: r }) {
  const l = Z(() => vr(t, r != null), [t, r != null]);
  return /* @__PURE__ */ n("div", { className: s.markdown, children: l.map((c) => {
    switch (c.kind) {
      case "paragraph":
        return /* @__PURE__ */ n("p", { className: s.paragraph, children: /* @__PURE__ */ n(ce, { nodes: c.inlines, sources: o, cuts: r }) }, c.at);
      case "heading":
        return /* @__PURE__ */ n("h3", { className: s.heading, children: /* @__PURE__ */ n(ce, { nodes: c.inlines, sources: o, cuts: r }) }, c.at);
      case "list": {
        const h = c.ordered ? "ol" : "ul";
        return /* @__PURE__ */ n(h, { className: s.list, start: c.ordered && c.start !== 1 ? c.start : void 0, children: c.items.map((i) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(ce, { nodes: i.inlines, sources: o, cuts: r }) }, i.at)) }, c.at);
      }
      case "code":
        return /* @__PURE__ */ n(Tr, { block: c, cuts: r }, c.at);
    }
  }) });
}), Mr = (e) => e < 60 ? `${e}s` : `${Math.floor(e / 60)}m ${e % 60}s`;
function rt({ nodes: e }) {
  return e.map((t) => {
    switch (t.kind) {
      case "code":
        return /* @__PURE__ */ n("code", { className: s.inlineCode, children: t.text }, t.at);
      case "strong":
        return /* @__PURE__ */ n("strong", { className: s.strong, children: /* @__PURE__ */ n(rt, { nodes: t.children }) }, t.at);
      case "cite":
        return /* @__PURE__ */ g(Oe, { children: [
          "[",
          t.n,
          "]"
        ] }, t.at);
      case "text":
        return /* @__PURE__ */ n(Oe, { children: t.text }, t.at);
    }
  });
}
function Rr({ initial: e, onCancel: t, onSend: o }) {
  const [r, l] = T(e), c = C(null);
  B(() => {
    const i = c.current;
    i?.focus(), i?.setSelectionRange(i.value.length, i.value.length);
  }, []);
  const h = () => {
    r.trim() && o(r.trim());
  };
  return /* @__PURE__ */ g(
    "form",
    {
      className: s.editCard,
      onSubmit: (i) => {
        i.preventDefault(), h();
      },
      children: [
        /* @__PURE__ */ n(
          Xe,
          {
            value: r,
            onChange: l,
            label: "Edit message",
            fieldRef: c,
            className: s.editField,
            onKeyDown: (i) => {
              i.key === "Escape" ? (i.preventDefault(), i.stopPropagation(), t()) : Ze(i) && (i.preventDefault(), h());
            }
          }
        ),
        /* @__PURE__ */ g("div", { className: s.editActions, children: [
          /* @__PURE__ */ n(ke, { variant: "ghost", size: "sm", onClick: t, children: "Cancel" }),
          /* @__PURE__ */ n(ke, { type: "submit", size: "sm", disabled: !r.trim(), children: "Send" })
        ] })
      ]
    }
  );
}
function Sr({ turnId: e, message: t, editing: o }) {
  const r = te(), l = C(null), c = C(!1);
  return B(() => {
    o || !c.current || (c.current = !1, l.current?.focus());
  }, [o]), o ? /* @__PURE__ */ n("div", { className: s.userRow, children: /* @__PURE__ */ n(
    Rr,
    {
      initial: t.content,
      onCancel: () => {
        c.current = !0, r.setEditing(null);
      },
      onSend: (h) => r.edit(e, h)
    }
  ) }) : /* @__PURE__ */ g("div", { className: s.userRow, children: [
    t.attachments?.length ? /* @__PURE__ */ n("ul", { className: s.sentAttachments, "aria-label": "Attachments", children: t.attachments.map((h, i) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(Qe, { file: h }) }, `${h.name}-${i}`)) }) : null,
    /* @__PURE__ */ g("div", { className: s.userLine, children: [
      /* @__PURE__ */ g("div", { className: z(s.userActions, s.hoverable), children: [
        /* @__PURE__ */ n(Ce, { text: t.content, what: "Message" }),
        /* @__PURE__ */ n(L, { label: "Edit", ref: l, onClick: () => r.setEditing(e), children: /* @__PURE__ */ n(Tt, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) })
      ] }),
      /* @__PURE__ */ n("div", { className: s.bubble, children: /* @__PURE__ */ n("p", { className: s.bubbleText, children: /* @__PURE__ */ n(rt, { nodes: Q(t.content, 0, t.content.length) }) }) })
    ] })
  ] });
}
function Ar({ tool: e }) {
  const [t, o] = T(!1), r = Ue(), l = e.status === "running", c = l ? e.label : e.doneLabel ?? e.label, h = [...new Map((e.sources ?? []).filter((u) => u.mark != null).map((u) => [u.domain ?? u.url, u])).values()].slice(0, 3), i = !!(e.sources?.length || e.input || e.output), p = /* @__PURE__ */ g(wt, { children: [
    /* @__PURE__ */ n(ue, { swapKey: e.status, className: z(s.glyph, s.toolIcon), itemClassName: s.glyphItem, children: l ? /* @__PURE__ */ n(It, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: s.spinner }) : e.status === "error" ? /* @__PURE__ */ n(Ve, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: s.toolError }) : e.icon ?? /* @__PURE__ */ n(Mt, { size: 14, strokeWidth: 1.8, "aria-hidden": !0 }) }),
    /* @__PURE__ */ n(ee, { swapKey: c, className: s.toolName, children: l ? /* @__PURE__ */ n(Ye, { display: "inline-block", children: c }) : c }),
    h.length > 0 && /* @__PURE__ */ n("span", { className: s.toolMarks, "aria-hidden": !0, children: h.map((u, d) => /* @__PURE__ */ n("span", { className: s.toolMark, children: u.mark }, d)) }),
    e.status === "error" && /* @__PURE__ */ n("span", { className: s.srOnly, children: ", failed" }),
    e.summary && /* @__PURE__ */ n("span", { className: s.toolSummary, children: e.summary })
  ] });
  return /* @__PURE__ */ g("div", { className: s.tool, children: [
    i ? /* @__PURE__ */ n("button", { type: "button", className: s.toolChip, "aria-expanded": t, "aria-controls": r, onClick: () => o((u) => !u), children: p }) : /* @__PURE__ */ n("span", { className: s.toolChip, children: p }),
    i && /* @__PURE__ */ n(ye, { open: t, id: r, children: /* @__PURE__ */ g("div", { className: s.toolDetail, children: [
      e.sources?.length ? /* @__PURE__ */ n("ol", { className: s.sourceList, children: e.sources.map((u, d) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ g("a", { className: s.sourceRow, href: u.url, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ n("span", { className: s.sourceRowIndex, children: d + 1 }),
        u.mark != null && /* @__PURE__ */ n("span", { className: s.sourceMark, children: u.mark }),
        /* @__PURE__ */ n("span", { className: s.sourceRowTitle, children: u.title }),
        /* @__PURE__ */ n("span", { className: s.sourceRowDomain, children: ot(u) })
      ] }) }, d)) }) : null,
      e.input && /* @__PURE__ */ g("div", { className: s.io, children: [
        /* @__PURE__ */ n("span", { className: s.ioLabel, children: "Input" }),
        /* @__PURE__ */ n("pre", { className: s.ioPre, tabIndex: 0, children: e.input })
      ] }),
      e.output && /* @__PURE__ */ g("div", { className: s.io, children: [
        /* @__PURE__ */ n("span", { className: s.ioLabel, children: "Output" }),
        /* @__PURE__ */ n("pre", { className: s.ioPre, tabIndex: 0, children: e.output })
      ] })
    ] }) })
  ] });
}
function $r({ reply: e }) {
  const { modelOf: t } = te(), o = t(e.model), [r, l] = T(!1), c = Ue(), h = e.status === "thinking" && e.thoughtFor == null, i = h ? "Thinking" : e.thoughtFor != null ? `Thought for ${Mr(e.thoughtFor)}` : e.reasoning ? "Reasoning" : null, p = i && /* @__PURE__ */ n(ee, { swapKey: i, className: s.thoughtLabel, children: h ? /* @__PURE__ */ n(Ye, { display: "inline-block", children: i }) : i });
  return /* @__PURE__ */ g("div", { className: s.reasoning, children: [
    /* @__PURE__ */ g("div", { className: s.replyHead, children: [
      /* @__PURE__ */ n("span", { className: s.replyMark, "aria-hidden": !0, children: o?.mark ?? /* @__PURE__ */ n("span", { className: s.markDot }) }),
      /* @__PURE__ */ n("span", { className: s.srOnly, children: o?.name ?? "Assistant" }),
      e.reasoning ? /* @__PURE__ */ g("button", { type: "button", className: s.thought, "aria-expanded": r, "aria-controls": c, onClick: () => l((u) => !u), children: [
        p,
        /* @__PURE__ */ n(Ge, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: s.thoughtChevron })
      ] }) : p && /* @__PURE__ */ n("span", { className: s.thoughtStatic, children: p })
    ] }),
    e.reasoning && /* @__PURE__ */ n(ye, { open: r, id: c, children: /* @__PURE__ */ n("p", { className: s.reasoningText, children: e.reasoning }) })
  ] });
}
function Lr({ turnId: e, active: t, count: o, reply: r, feedback: l, versionsOnly: c }) {
  const h = te(), i = (p) => h.rate(r, l === p ? null : p);
  return /* @__PURE__ */ g("div", { className: s.actions, children: [
    o > 1 && /* @__PURE__ */ g("div", { role: "group", "aria-label": `Version ${t + 1} of ${o}`, className: s.versions, children: [
      /* @__PURE__ */ n(L, { label: "Previous version", disabled: t === 0, onClick: () => h.switchVersion(e, t - 1), children: /* @__PURE__ */ n(Rt, { size: 15, strokeWidth: 2, "aria-hidden": !0 }) }),
      /* @__PURE__ */ g("span", { className: s.versionCount, "aria-hidden": !0, children: [
        t + 1,
        " / ",
        o
      ] }),
      /* @__PURE__ */ n(L, { label: "Next version", disabled: t === o - 1, onClick: () => h.switchVersion(e, t + 1), children: /* @__PURE__ */ n(Ge, { size: 15, strokeWidth: 2, "aria-hidden": !0 }) })
    ] }),
    !c && /* @__PURE__ */ g("div", { className: z(s.actionGroup, s.hoverable), children: [
      /* @__PURE__ */ n(Ce, { text: r.content, what: "Reply" }),
      /* @__PURE__ */ n(L, { label: "Retry", onClick: () => h.retry(e), children: /* @__PURE__ */ n(St, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) }),
      /* @__PURE__ */ n(L, { label: "Good response", "aria-pressed": l === "up", onClick: () => i("up"), children: /* @__PURE__ */ n(At, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) }),
      /* @__PURE__ */ n(L, { label: "Bad response", "aria-pressed": l === "down", onClick: () => i("down"), children: /* @__PURE__ */ n($t, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) })
    ] })
  ] });
}
function Er({ turnId: e, active: t, count: o, reply: r, reveal: l, feedback: c }) {
  const h = te(), i = l?.live ? l : null, p = i ? r.content.slice(0, i.shown) : r.content, u = !he(r) && !i;
  return /* @__PURE__ */ g("div", { className: s.reply, children: [
    /* @__PURE__ */ n($r, { reply: r }),
    r.tools?.length ? /* @__PURE__ */ n("div", { className: s.tools, children: r.tools.map((d) => /* @__PURE__ */ n(Ar, { tool: d }, d.id)) }) : null,
    p && /* @__PURE__ */ n(Ir, { text: p, sources: r.sources, cuts: i ? i.cuts : null }),
    r.status === "error" && /* @__PURE__ */ g("div", { className: s.error, children: [
      /* @__PURE__ */ n(Ve, { size: 16, strokeWidth: 2, "aria-hidden": !0, className: s.errorIcon }),
      /* @__PURE__ */ g("div", { className: s.errorText, children: [
        /* @__PURE__ */ n("span", { className: s.errorTitle, children: "Reply failed" }),
        r.error && /* @__PURE__ */ n("span", { className: s.errorMessage, children: r.error })
      ] }),
      /* @__PURE__ */ n(ke, { variant: "secondary", size: "xs", onClick: () => h.retry(e), children: "Retry" })
    ] }),
    r.status === "stopped" && u && /* @__PURE__ */ n("p", { className: s.stopped, children: "Stopped" }),
    u && (r.status !== "error" || o > 1) && /* @__PURE__ */ n(Lr, { turnId: e, active: t, count: o, reply: r, feedback: c, versionsOnly: r.status === "error" })
  ] });
}
const zr = de(function({ turnId: t, versionId: o, active: r, count: l, user: c, reply: h, index: i, last: p, reveal: u, feedback: d, editing: k }) {
  const w = he(h) || !!u?.live;
  return /* @__PURE__ */ n("article", { className: s.turn, "aria-label": `Message ${i + 1}`, "aria-busy": w || void 0, "data-last": p || void 0, children: /* @__PURE__ */ g("div", { className: s.turnBody, children: [
    /* @__PURE__ */ n(Sr, { turnId: t, message: c, editing: k }),
    h && /* @__PURE__ */ n(Er, { turnId: t, active: r, count: l, reply: h, reveal: u, feedback: d })
  ] }, o) });
});
let Br = 0;
const Y = (e) => `${e}-${Date.now().toString(36)}${(Br++).toString(36)}`, J = "chat-open";
function ve(e) {
  if (e.title) return e.title;
  const t = e.thread?.versions[e.thread.active].user.content.replace(/[`*]/g, "").trim();
  if (!t) return "New chat";
  const o = t.split(/\s+/).slice(0, 6).join(" ");
  return o.length > 40 ? `${o.slice(0, 39).trimEnd()}…` : o.length < t.length ? `${o}…` : o;
}
function Dr() {
  const [e, t] = T(""), o = C(!1), r = E((l) => {
    o.current = !o.current, t(o.current ? `${l} ` : l);
  }, []);
  return [e, r];
}
function Zr({
  respond: e,
  models: t,
  defaultModel: o,
  initialMessages: r,
  title: l,
  history: c,
  suggestions: h,
  greeting: i = "What are we working on?",
  placeholder: p = "Ask anything",
  onFeedback: u,
  onModelChange: d,
  onNewChat: k,
  className: w
}) {
  const v = Dt(), f = C(null);
  f.current ??= [
    { id: J, title: l, group: c?.[0]?.group, thread: He(r ?? []), scroll: null },
    ...(c ?? []).map((a) => ({ id: a.id, title: a.title, group: a.group, thread: He(a.messages), scroll: null }))
  ];
  const [N, I] = T(f.current), S = E((a) => {
    f.current = a(f.current), I(f.current);
  }, []), A = E(
    (a, m) => S((_) => _.map((y) => y.id === a ? { ...y, thread: m(y.thread) } : y)),
    [S]
  ), [x, Ie] = T(J), [st, Me] = T(!1), [it, at] = T(o ?? t[0]?.id), W = t.find((a) => a.id === it) ?? t[0], [ct, lt] = T({}), [ht, me] = T(null), [P, Re] = T(null), K = C(null), [dt, $] = Dr(), Se = C(null), Ae = C(null), $e = C(null), _e = C(null), D = nr(Ae, $e, v), ut = E((a) => (Ae.current = a, Bt(a)), []), j = N.find((a) => a.id === x) ?? N[0], Le = P && N.find((a) => a.id === P.chatId)?.thread, q = P && Le ? ae(Le, P.replyId) : void 0, pt = Z(
    () => q ? { id: q.id, content: q.content, final: !he(q) } : null,
    [q]
  ), mt = E(
    (a) => {
      f.current.map((_) => ae(_.thread, a)).find(Boolean)?.status === "done" && $("Reply finished"), K.current?.replyId === a && (K.current = null), Re((_) => _?.replyId === a ? null : _);
    },
    [$]
  ), V = pr(pt, mt), G = C(V), oe = (a) => (performance.now() - a.started) / 1e3, Ee = () => {
    const a = K.current;
    if (!a) return;
    a.controller.abort();
    const m = ae(f.current.find((b) => b.id === a.chatId)?.thread ?? null, a.replyId), _ = G.current?.id === a.replyId && G.current.live;
    if (!m || !he(m) && !_) return;
    const y = G.current?.id === a.replyId ? G.current.shown : 0;
    A(a.chatId, (b) => Pe(b, a.replyId, (F) => cr(F, y, oe(a)))), $("Reply stopped");
  }, re = (a, m) => {
    Ee();
    const _ = { id: Y("reply"), role: "assistant", content: "", model: W.id, status: "thinking" };
    let y = null;
    A(a, (M) => y = m(M, _)), me(null), D.stick();
    const b = { chatId: a, replyId: _.id, controller: new AbortController(), started: performance.now() };
    K.current = b, Re({ chatId: a, replyId: _.id }), $(`${W.name} is replying`);
    const F = mr(y).filter((M) => M.id !== _.id), we = (M) => A(a, (H) => Pe(H, _.id, M)), { signal: se } = b.controller;
    (async () => {
      try {
        for await (const M of e(F, { signal: se, model: W })) {
          if (se.aborted) return;
          if (we((H) => ir(H, M, oe(b))), M.type === "error") {
            $(`Reply failed: ${M.message}`);
            return;
          }
        }
        se.aborted || we((M) => ar(M, oe(b)));
      } catch (M) {
        if (se.aborted) return;
        const H = M instanceof Error ? M.message : String(M);
        we((gt) => tt(gt, H, oe(b))), $(`Reply failed: ${H}`);
      }
    })();
  }, fe = (a, m) => ie(f.current.find((_) => _.id === a)?.thread ?? null).find((_) => _.turn.id === m), _t = (a, m = []) => {
    const _ = { id: Y("user"), role: "user", content: a, ...m.length ? { attachments: m } : {} };
    re(x, (y, b) => xe(y, nt(_, b)));
  }, ze = (a, m) => {
    if (a === x) return;
    const _ = D.position();
    S(
      (y) => y.flatMap((b) => b.id !== x ? [b] : b.thread || b.id === J ? [{ ...b, scroll: _ }] : [])
    ), me(null), $(m), v ? Ie(a) : (Me(!0), window.setTimeout(() => {
      Ie(a), Me(!1);
    }, 100));
  }, Be = {
    modelOf: (a) => t.find((m) => m.id === a),
    copy: async (a, m) => {
      try {
        return await navigator.clipboard.writeText(a), $(`${m} copied`), !0;
      } catch {
        return $(`Couldn't copy the ${m.toLowerCase()}`), !1;
      }
    },
    retry: (a) => {
      const m = fe(x, a);
      if (!m) return;
      const _ = { ...m.version.user, id: Y("user") };
      re(x, (y, b) => We(y, a, _, b));
    },
    edit: (a, m) => {
      const _ = fe(x, a);
      if (!_) return;
      const y = { ..._.version.user, id: Y("user"), content: m };
      re(x, (b, F) => We(b, a, y, F)), _e.current?.focus();
    },
    setEditing: me,
    switchVersion: (a, m) => {
      const _ = fe(x, a);
      _ && (A(x, (y) => fr(y, a, m)), $(`Version ${m + 1} of ${_.turn.versions.length}`));
    },
    rate: (a, m) => {
      lt((_) => ({ ..._, [a.id]: m })), u?.(a, m), $(m === "up" ? "Marked as a good response" : m === "down" ? "Marked as a bad response" : "Rating cleared");
    },
    send: _t,
    stop: Ee,
    openChat: (a) => {
      const m = f.current.find((_) => _.id === a);
      m && ze(a, `Opened ${ve(m)}`);
    },
    newChat: () => {
      if (k?.(), !j.thread) {
        _e.current?.focus();
        return;
      }
      const a = { id: Y("chat"), group: c?.[0]?.group, thread: null, scroll: null };
      S((m) => [a, ...m]), ze(a.id, "New chat");
    },
    answerTrailing: (a) => re(J, (m, _) => _r(m, a, _)),
    pickModel: (a) => {
      const m = t.find((_) => _.id === a);
      !m || m.id === W.id || (at(a), d?.(m), $(`Model: ${m.name}`));
    }
  }, R = C(Be);
  le(() => {
    R.current = Be, G.current = V;
  });
  const O = Z(
    () => ({
      modelOf: (a) => R.current.modelOf(a),
      copy: (a, m) => R.current.copy(a, m),
      retry: (a) => R.current.retry(a),
      edit: (a, m) => R.current.edit(a, m),
      setEditing: (a) => R.current.setEditing(a),
      switchVersion: (a, m) => R.current.switchVersion(a, m),
      rate: (a, m) => R.current.rate(a, m),
      send: (a, m) => R.current.send(a, m),
      stop: () => R.current.stop(),
      openChat: (a) => R.current.openChat(a),
      newChat: () => R.current.newChat(),
      pickModel: (a) => R.current.pickModel(a)
    }),
    []
  );
  le(() => {
    D.place(f.current.find((a) => a.id === x)?.scroll ?? null);
  }, [x, D.place]), B(() => {
    const a = Se.current;
    if (!a) return;
    const m = new IntersectionObserver(
      ([_]) => {
        if (!_.isIntersecting) return;
        m.disconnect();
        const y = f.current.find((F) => F.id === J), b = ie(y?.thread ?? null).at(-1);
        b && !b.version.reply && R.current.answerTrailing(b.version.id);
      },
      { threshold: 0.2 }
    );
    return m.observe(a), () => m.disconnect();
  }, []), B(() => () => K.current?.controller.abort(), []);
  const ft = Z(
    () => N.filter((a) => a.thread).map((a) => ({ id: a.id, title: ve(a), group: a.group })),
    [N]
  ), ge = ie(j.thread);
  return /* @__PURE__ */ n(Je, { value: O, children: /* @__PURE__ */ n(X.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ g("section", { ref: Se, "aria-label": "AI chat", className: z(s.root, w), children: [
    /* @__PURE__ */ n(
      sr,
      {
        title: ve(j),
        chats: ft,
        openId: j.id,
        model: W,
        models: t,
        onOpenChat: O.openChat,
        onNewChat: O.newChat,
        onModel: O.pickModel
      }
    ),
    /* @__PURE__ */ g("div", { className: s.body, children: [
      /* @__PURE__ */ n("div", { ref: ut, className: s.scroller, children: /* @__PURE__ */ n("div", { ref: $e, className: s.content, children: /* @__PURE__ */ n("div", { className: s.pane, "data-leaving": st || void 0, children: ge.length ? /* @__PURE__ */ n("div", { className: s.thread, children: ge.map(({ turn: a, version: m }, _) => /* @__PURE__ */ n(
        zr,
        {
          turnId: a.id,
          versionId: m.id,
          active: a.active,
          count: a.versions.length,
          user: m.user,
          reply: m.reply,
          index: _,
          last: _ === ge.length - 1,
          reveal: V && m.reply?.id === V.id ? V : null,
          feedback: m.reply ? ct[m.reply.id] ?? null : null,
          editing: ht === a.id
        },
        a.id
      )) }) : /* @__PURE__ */ g("div", { className: s.empty, children: [
        /* @__PURE__ */ n("h2", { className: s.greeting, children: i }),
        h?.length ? /* @__PURE__ */ n("div", { className: s.suggestions, children: h.slice(0, 3).map((a) => /* @__PURE__ */ g(
          "button",
          {
            type: "button",
            className: s.suggestion,
            onClick: () => O.send(a.prompt ?? a.label, []),
            children: [
              a.icon != null && /* @__PURE__ */ n("span", { className: s.suggestionIcon, children: a.icon }),
              a.label
            ]
          },
          a.label
        )) }) : null
      ] }) }, j.id) }) }),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: s.jump,
          "data-visible": D.away || void 0,
          inert: !D.away || void 0,
          "aria-label": "Jump to latest",
          onClick: D.stick,
          children: /* @__PURE__ */ n(Lt, { size: 16, strokeWidth: 2, "aria-hidden": !0 })
        }
      )
    ] }),
    /* @__PURE__ */ n("div", { className: s.dock, children: /* @__PURE__ */ n(tr, { placeholder: p, busy: P != null, onSend: O.send, onStop: O.stop, fieldRef: _e }) }),
    /* @__PURE__ */ n("p", { role: "status", className: s.srOnly, children: dt })
  ] }) }) });
}
export {
  Zr as AiChat
};
