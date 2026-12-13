import "./ai-chat.css";
import "./pui-foundation.css";
import { jsx as r, jsxs as N, Fragment as ht } from "react/jsx-runtime";
import * as ce from "@radix-ui/react-tooltip";
import { Check as Ut, Copy as qt, FileText as Vt, LoaderCircle as mt, CircleAlert as We, X as Gt, Paperclip as Yt, Square as Jt, ArrowUp as Qt, ChevronDown as pt, SquarePen as ft, Pencil as Xt, ChevronRight as gt, ShieldQuestion as Zt, Wrench as en, ChevronLeft as tn, RotateCcw as nn, ThumbsUp as rn, ThumbsDown as sn, Clock as on, ArrowDown as an } from "lucide-react";
/* empty css                               */
import { createContext as cn, useContext as ln, useState as R, useRef as T, useEffect as j, useLayoutEffect as ue, useCallback as B, memo as ye, useMemo as J, Fragment as nt, useId as _t } from "react";
import { flushSync as dn } from "react-dom";
import { o as un } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as hn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as mn } from "@ui-sdk/core";
import { S as Ce } from "./chunks/swap-HkFMuNJ0.js";
import { Tooltip as pn } from "./tooltip.js";
import { DropdownMenu as vt } from "./dropdown-menu.js";
import { Button as he } from "./button.js";
import { T as wt } from "./chunks/text-shimmer-2YCom34d.js";
import { usePuiPortalProps as fn } from "./theme.js";
const gn = "_root_gme53_3", _n = "_srOnly_gme53_39", vn = "_chip_gme53_51", wn = "_headerButton_gme53_52", kn = "_action_gme53_53", Nn = "_thought_gme53_54", bn = "_toolChip_gme53_55", yn = "_labelButton_gme53_56", Cn = "_roundButton_gme53_57", xn = "_suggestion_gme53_58", Tn = "_attachmentRemove_gme53_59", In = "_jump_gme53_60", Rn = "_send_gme53_61", Sn = "_header_gme53_52", Mn = "_spacer_gme53_129", Ln = "_title_gme53_154", $n = "_chipChevron_gme53_164", An = "_titleSlot_gme53_173", En = "_titleText_gme53_176", Dn = "_chipMark_gme53_182", Bn = "_replyMark_gme53_189", Wn = "_sourceMark_gme53_190", zn = "_toolMark_gme53_191", On = "_suggestionIcon_gme53_192", Fn = "_menu_gme53_205", Hn = "_swap_gme53_211", jn = "_swapItem_gme53_218", Kn = "_glyph_gme53_244", Pn = "_glyphItem_gme53_249", Un = "_body_gme53_275", qn = "_scroller_gme53_282", Vn = "_content_gme53_290", Gn = "_pane_gme53_296", Yn = "_thread_gme53_313", Jn = "_turn_gme53_324", Qn = "_turnBody_gme53_328", Xn = "_userRow_gme53_343", Zn = "_userLine_gme53_349", er = "_userActions_gme53_356", tr = "_bubble_gme53_361", nr = "_bubbleText_gme53_369", rr = "_sentAttachments_gme53_374", sr = "_attachments_gme53_375", or = "_sentImage_gme53_388", ar = "_editCard_gme53_400", ir = "_editActions_gme53_416", cr = "_reply_gme53_189", lr = "_replyHead_gme53_431", dr = "_markDot_gme53_455", ur = "_thoughtStatic_gme53_463", hr = "_thoughtLabel_gme53_474", mr = "_thoughtChevron_gme53_477", pr = "_statusLine_gme53_486", fr = "_fold_gme53_502", gr = "_statusIcon_gme53_506", _r = "_reasoningText_gme53_510", vr = "_foldInner_gme53_531", wr = "_tools_gme53_538", kr = "_tool_gme53_55", Nr = "_toolIcon_gme53_567", br = "_toolName_gme53_571", yr = "_toolError_gme53_574", Cr = "_toolWaiting_gme53_577", xr = "_toolRow_gme53_581", Tr = "_approval_gme53_588", Ir = "_toolMarks_gme53_597", Rr = "_toolSummary_gme53_607", Sr = "_spinner_gme53_613", Mr = "_toolDetail_gme53_621", Lr = "_sourceList_gme53_627", $r = "_sourceRow_gme53_635", Ar = "_sourceRowIndex_gme53_653", Er = "_sourceRowTitle_gme53_660", Dr = "_sourceRowDomain_gme53_666", Br = "_io_gme53_672", Wr = "_ioLabel_gme53_676", zr = "_ioPre_gme53_681", Or = "_markdown_gme53_695", Fr = "_paragraph_gme53_702", Hr = "_heading_gme53_703", jr = "_list_gme53_704", Kr = "_strong_gme53_724", Pr = "_inlineCode_gme53_727", Ur = "_chunk_gme53_738", qr = "_cites_gme53_747", Vr = "_cite_gme53_747", Gr = "_sourceCard_gme53_776 _surface_1a7cq_2", Yr = "_sourceHead_gme53_794", Jr = "_sourceDomain_gme53_807", Qr = "_sourceIndex_gme53_813", Xr = "_sourceTitle_gme53_817", Zr = "_sourceSnippet_gme53_820", es = "_codeBlock_gme53_826", ts = "_codeHead_gme53_833", ns = "_codeLang_gme53_842", rs = "_codePre_gme53_853", ss = "_tokKeyword_gme53_861", os = "_tokNumber_gme53_864", as = "_tokString_gme53_867", is = "_tokComment_gme53_870", cs = "_error_gme53_875", ls = "_errorIcon_gme53_886", ds = "_errorText_gme53_890", us = "_errorTitle_gme53_895", hs = "_errorMessage_gme53_898", ms = "_stopped_gme53_901", ps = "_actions_gme53_910", fs = "_meta_gme53_922", gs = "_actionGroup_gme53_959", _s = "_versions_gme53_976", vs = "_versionCount_gme53_980", ws = "_hoverable_gme53_988", ks = "_empty_gme53_1006", Ns = "_greeting_gme53_1015", bs = "_suggestions_gme53_1023", ys = "_dock_gme53_1075", Cs = "_composer_gme53_1082", xs = "_attachment_gme53_59", Ts = "_attachmentThumb_gme53_1118", Is = "_attachmentLead_gme53_1126", Rs = "_attachmentBusy_gme53_1145", Ss = "_attachmentError_gme53_1148", Ms = "_attachmentIcon_gme53_1151", Ls = "_attachmentName_gme53_1155", $s = "_attachmentSize_gme53_1161", As = "_composerRow_gme53_1173", Es = "_field_gme53_1187", Ds = "_input_gme53_1193", Bs = "_editField_gme53_1225", Ws = "_modelName_gme53_1277", o = {
  root: gn,
  srOnly: _n,
  chip: vn,
  headerButton: wn,
  action: kn,
  thought: Nn,
  toolChip: bn,
  labelButton: yn,
  roundButton: Cn,
  suggestion: xn,
  attachmentRemove: Tn,
  jump: In,
  send: Rn,
  header: Sn,
  spacer: Mn,
  title: Ln,
  chipChevron: $n,
  titleSlot: An,
  titleText: En,
  chipMark: Dn,
  replyMark: Bn,
  sourceMark: Wn,
  toolMark: zn,
  suggestionIcon: On,
  menu: Fn,
  swap: Hn,
  swapItem: jn,
  glyph: Kn,
  glyphItem: Pn,
  body: Un,
  scroller: qn,
  content: Vn,
  pane: Gn,
  thread: Yn,
  turn: Jn,
  turnBody: Qn,
  userRow: Xn,
  userLine: Zn,
  userActions: er,
  bubble: tr,
  bubbleText: nr,
  sentAttachments: rr,
  attachments: sr,
  sentImage: or,
  editCard: ar,
  editActions: ir,
  reply: cr,
  replyHead: lr,
  markDot: dr,
  thoughtStatic: ur,
  thoughtLabel: hr,
  thoughtChevron: mr,
  statusLine: pr,
  fold: fr,
  statusIcon: gr,
  reasoningText: _r,
  foldInner: vr,
  tools: wr,
  tool: kr,
  toolIcon: Nr,
  toolName: br,
  toolError: yr,
  toolWaiting: Cr,
  toolRow: xr,
  approval: Tr,
  toolMarks: Ir,
  toolSummary: Rr,
  spinner: Sr,
  toolDetail: Mr,
  sourceList: Lr,
  sourceRow: $r,
  sourceRowIndex: Ar,
  sourceRowTitle: Er,
  sourceRowDomain: Dr,
  io: Br,
  ioLabel: Wr,
  ioPre: zr,
  markdown: Or,
  paragraph: Fr,
  heading: Hr,
  list: jr,
  strong: Kr,
  inlineCode: Pr,
  chunk: Ur,
  cites: qr,
  cite: Vr,
  sourceCard: Gr,
  sourceHead: Yr,
  sourceDomain: Jr,
  sourceIndex: Qr,
  sourceTitle: Xr,
  sourceSnippet: Zr,
  codeBlock: es,
  codeHead: ts,
  codeLang: ns,
  codePre: rs,
  tokKeyword: ss,
  tokNumber: os,
  tokString: as,
  tokComment: is,
  error: cs,
  errorIcon: ls,
  errorText: ds,
  errorTitle: us,
  errorMessage: hs,
  stopped: ms,
  actions: ps,
  meta: fs,
  actionGroup: gs,
  versions: _s,
  versionCount: vs,
  hoverable: ws,
  empty: ks,
  greeting: Ns,
  suggestions: bs,
  dock: ys,
  composer: Cs,
  attachment: xs,
  attachmentThumb: Ts,
  attachmentLead: Is,
  attachmentBusy: Rs,
  attachmentError: Ss,
  attachmentIcon: Ms,
  attachmentName: Ls,
  attachmentSize: $s,
  composerRow: As,
  field: Es,
  input: Ds,
  editField: Bs,
  modelName: Ws
}, O = (...e) => e.filter(Boolean).join(" "), kt = cn(null);
function Q() {
  const e = ln(kt);
  if (!e) throw new Error("AI chat parts render inside AiChat.");
  return e;
}
const zs = { omega: 30, eps: 0.05 };
function X({ swapKey: e, className: t, children: n }) {
  return /* @__PURE__ */ r(Ce, { swapKey: e, className: O(o.swap, t), itemClassName: o.swapItem, width: zs, children: n });
}
function xe({ open: e, id: t, className: n, children: s }) {
  return /* @__PURE__ */ r("div", { id: t, className: o.fold, "data-open": e || void 0, inert: !e || void 0, children: /* @__PURE__ */ r("div", { className: O(o.foldInner, n), children: s }) });
}
function H({ label: e, className: t, children: n, ...s }) {
  return /* @__PURE__ */ r(pn, { content: e, children: /* @__PURE__ */ r("button", { type: "button", ...s, "aria-label": e, className: O(o.action, t), children: n }) });
}
function ze({ text: e, what: t, withLabel: n, className: s }) {
  const { copy: l } = Q(), [i, d] = R(!1), c = T(0);
  j(() => () => clearTimeout(c.current), []);
  const h = async () => {
    await l(e, t) && (d(!0), clearTimeout(c.current), c.current = window.setTimeout(() => d(!1), 1600));
  }, p = /* @__PURE__ */ r(Ce, { swapKey: i ? "done" : "copy", className: o.glyph, itemClassName: o.glyphItem, children: i ? /* @__PURE__ */ r(Ut, { size: 15, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ r(qt, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) });
  return n ? /* @__PURE__ */ N("button", { type: "button", className: O(o.labelButton, s), onClick: h, children: [
    p,
    /* @__PURE__ */ r(X, { swapKey: i ? "Copied" : "Copy", children: i ? "Copied" : "Copy" })
  ] }) : /* @__PURE__ */ r(H, { label: "Copy", className: s, onClick: h, children: p });
}
function Os(e) {
  if (e != null)
    return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
const Oe = (e) => !!e.type?.startsWith("image/");
function rt(e, t) {
  if (!t?.trim()) return !0;
  const n = e.name.toLowerCase(), s = e.type.toLowerCase();
  return t.split(",").some((l) => {
    const i = l.trim().toLowerCase();
    return i ? i.startsWith(".") ? n.endsWith(i) : i.endsWith("/*") ? s.startsWith(i.slice(0, -1)) : s === i : !1;
  });
}
const Ae = (e) => e.map((t) => t.name).join(", ");
let Fs = 0;
const st = () => `draft-${(Fs++).toString(36)}`;
function Hs({ accept: e, onAttach: t, announce: n }) {
  const [s, l] = R([]), i = T(s);
  ue(() => {
    i.current = s;
  });
  const d = T(!0);
  j(() => (d.current = !0, () => {
    d.current = !1;
    for (const u of i.current) u.preview && URL.revokeObjectURL(u.preview);
  }), []);
  const c = B(
    (u) => {
      const k = u.filter((w) => rt(w, e)), g = u.filter((w) => !rt(w, e));
      if (g.length && n(`Can't attach ${Ae(g)}: this chat doesn't accept that file type`), !k.length) return;
      const b = k.map((w) => ({
        key: st(),
        status: t ? "uploading" : "ready",
        file: { name: w.name, size: w.size, ...w.type ? { type: w.type } : {} },
        preview: Oe(w) ? URL.createObjectURL(w) : void 0
      }));
      if (l((w) => [...w, ...b]), !t) {
        g.length || n(`Attached ${Ae(k)}`);
        return;
      }
      const _ = new Set(b.map((w) => w.key));
      t(k).then(
        (w) => {
          if (d.current) {
            for (const y of b.slice(w.length)) y.preview && URL.revokeObjectURL(y.preview);
            l((y) => {
              const M = new Set(y.filter((A) => _.has(A.key)).map((A) => A.key)), S = w.flatMap(
                (A, z) => b[z] && !M.has(b[z].key) ? [] : [{ key: b[z]?.key ?? st(), status: "ready", file: A, preview: b[z]?.preview }]
              ), $ = y.findIndex((A) => _.has(A.key)), W = y.filter((A) => !_.has(A.key));
              return $ >= 0 && W.splice($, 0, ...S), W;
            }), n(`Attached ${w.map((y) => y.name).join(", ")}`);
          }
        },
        (w) => {
          if (!d.current) return;
          const y = w instanceof Error ? w.message : String(w ?? "Upload failed");
          l((M) => M.map((S) => _.has(S.key) ? { ...S, status: "failed", error: y } : S)), n(`Couldn't upload ${Ae(k)}: ${y}`);
        }
      );
    },
    [e, t, n]
  ), h = B((u) => {
    const k = i.current.find((g) => g.key === u);
    k?.preview && URL.revokeObjectURL(k.preview), l((g) => g.filter((b) => b.key !== u));
  }, []), p = B(() => {
    for (const u of i.current) u.preview && URL.revokeObjectURL(u.preview);
    l([]);
  }, []);
  return { drafts: s, add: c, remove: h, clear: p };
}
function Nt({
  file: e,
  thumb: t,
  status: n = "ready",
  error: s,
  onRemove: l
}) {
  const i = Os(e.size), [d, c] = R(!1), h = n !== "failed" && !d ? t : void 0;
  return /* @__PURE__ */ N("span", { className: o.attachment, "data-status": n, title: s, children: [
    /* @__PURE__ */ N("span", { className: o.attachmentLead, "aria-hidden": !0, children: [
      h ? /* @__PURE__ */ r("img", { src: h, alt: "", className: o.attachmentThumb, onError: () => c(!0) }) : n === "ready" && /* @__PURE__ */ r(Vt, { size: 14, strokeWidth: 1.8, className: o.attachmentIcon }),
      n === "uploading" && /* @__PURE__ */ r(mt, { size: 14, strokeWidth: 2, className: O(o.spinner, h && o.attachmentBusy) }),
      n === "failed" && /* @__PURE__ */ r(We, { size: 14, strokeWidth: 2, className: o.attachmentError })
    ] }),
    /* @__PURE__ */ r("span", { className: o.attachmentName, children: e.name }),
    n === "uploading" && /* @__PURE__ */ r("span", { className: o.srOnly, children: ", uploading" }),
    n === "failed" && /* @__PURE__ */ N("span", { className: o.srOnly, children: [
      ", upload failed: ",
      s
    ] }),
    i && n !== "failed" && /* @__PURE__ */ r("span", { className: o.attachmentSize, children: i }),
    l && /* @__PURE__ */ r("button", { type: "button", className: o.attachmentRemove, "aria-label": `Remove ${e.name}`, onClick: l, children: /* @__PURE__ */ r(Gt, { size: 13, strokeWidth: 2, "aria-hidden": !0 }) })
  ] });
}
function js({ file: e }) {
  const [t, n] = R(!1);
  return Oe(e) && e.url && !t ? /* @__PURE__ */ r("img", { src: e.url, alt: e.name, className: o.sentImage, onError: () => n(!0) }) : /* @__PURE__ */ r(Nt, { file: e });
}
function bt({ value: e, onChange: t, label: n, placeholder: s, onKeyDown: l, fieldRef: i, className: d }) {
  return /* @__PURE__ */ r("div", { className: O(o.field, d), "data-value": e, children: /* @__PURE__ */ r(
    "textarea",
    {
      ref: i,
      rows: 1,
      "aria-label": n,
      placeholder: s,
      value: e,
      className: o.input,
      onChange: (c) => t(c.target.value),
      onKeyDown: l
    }
  ) });
}
const yt = (e) => e.key === "Enter" && !e.shiftKey && !mn(e), ke = (e) => e.dataTransfer.types.includes("Files"), Ks = ye(function({ placeholder: t, busy: n, onSend: s, onStop: l, onAttach: i, accept: d, announce: c, fieldRef: h }) {
  const [p, u] = R(""), { drafts: k, add: g, remove: b, clear: _ } = Hs({ accept: d, onAttach: i, announce: c }), [w, y] = R(!1), M = T(0), S = T(null), $ = !!(p.trim() || k.length), W = k.some((f) => f.status === "uploading") ? "Wait for the upload to finish" : k.some((f) => f.status === "failed") ? "Remove the file that failed to upload" : null, A = $ && !W, z = () => {
    if ($) {
      if (W) return c(W);
      s(p.trim(), k.map((f) => f.file)), u(""), _();
    }
  };
  return /* @__PURE__ */ N(
    "form",
    {
      className: o.composer,
      "data-dropping": w || void 0,
      onSubmit: (f) => {
        f.preventDefault(), n && !$ ? l() : z();
      },
      onPaste: (f) => {
        const K = [...f.clipboardData.files];
        K.length && (f.preventDefault(), g(K));
      },
      onDragEnter: (f) => {
        ke(f) && (f.preventDefault(), M.current++, y(!0));
      },
      onDragOver: (f) => {
        ke(f) && (f.preventDefault(), f.dataTransfer.dropEffect = "copy");
      },
      onDragLeave: (f) => {
        !ke(f) || --M.current > 0 || (M.current = 0, y(!1));
      },
      onDrop: (f) => {
        ke(f) && (f.preventDefault(), M.current = 0, y(!1), g([...f.dataTransfer.files]));
      },
      children: [
        /* @__PURE__ */ r(xe, { open: k.length > 0, children: /* @__PURE__ */ r("ul", { className: o.attachments, "aria-label": "Attachments", children: k.map((f) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
          Nt,
          {
            file: f.file,
            thumb: Oe(f.file) ? f.preview ?? f.file.url : void 0,
            status: f.status,
            error: f.status === "failed" ? f.error : void 0,
            onRemove: () => b(f.key)
          }
        ) }, f.key)) }) }),
        /* @__PURE__ */ N("div", { className: o.composerRow, children: [
          /* @__PURE__ */ r(H, { label: "Attach files", className: o.roundButton, onClick: () => S.current?.click(), children: /* @__PURE__ */ r(Yt, { size: 18, strokeWidth: 1.8, "aria-hidden": !0 }) }),
          /* @__PURE__ */ r(
            "input",
            {
              ref: S,
              type: "file",
              multiple: !0,
              hidden: !0,
              accept: d,
              onChange: (f) => {
                g([...f.target.files ?? []]), f.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ r(
            bt,
            {
              value: p,
              onChange: u,
              label: "Message",
              placeholder: t,
              fieldRef: h,
              className: o.composerField,
              onKeyDown: (f) => {
                f.key === "Escape" && n ? (f.preventDefault(), l()) : yt(f) && (f.preventDefault(), z());
              }
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: n ? "button" : "submit",
              className: o.send,
              "data-state": n ? "stop" : A ? "ready" : "idle",
              "aria-label": n ? "Stop reply" : "Send message",
              title: !n && $ && W ? W : void 0,
              disabled: !n && !A,
              onClick: n ? l : void 0,
              children: /* @__PURE__ */ r(Ce, { swapKey: n ? "stop" : "send", className: o.glyph, itemClassName: o.glyphItem, children: n ? /* @__PURE__ */ r(Jt, { size: 13, fill: "currentColor", strokeWidth: 0, "aria-hidden": !0 }) : /* @__PURE__ */ r(Qt, { size: 18, strokeWidth: 2, "aria-hidden": !0 }) })
            }
          )
        ] })
      ]
    }
  );
});
function Ps(e, t, n) {
  const [s, l] = R(!1), i = T({ stuck: !0, raf: 0, top: 0, reduced: n });
  ue(() => {
    i.current.reduced = n;
  }, [n]);
  const d = B(() => {
    const u = i.current;
    if (u.raf) return;
    const k = () => {
      u.raf = 0;
      const g = e.current;
      if (!g || !u.stuck) return;
      const b = g.scrollHeight - g.clientHeight, _ = b - g.scrollTop;
      if (_ <= 1 || u.reduced) {
        g.scrollTop = b, u.top = g.scrollTop;
        return;
      }
      g.scrollTop += Math.max(1, _ * 0.22), u.top = g.scrollTop, u.raf = requestAnimationFrame(k);
    };
    u.raf = requestAnimationFrame(k);
  }, [e]);
  j(() => {
    const u = e.current, k = t.current;
    if (!u || !k) return;
    const g = i.current, b = () => u.scrollHeight - u.clientHeight - u.scrollTop, _ = () => {
      u.style.setProperty("--chat-viewport", `${u.clientHeight}px`), g.stuck ? d() : l(b() > 48);
    }, w = () => {
      const S = b();
      u.scrollTop < g.top - 2 && (g.stuck = !1), S < 2 && (g.stuck = !0), g.top = u.scrollTop, l(!g.stuck && S > 48);
    }, y = (S) => {
      S.deltaY < 0 && u.scrollHeight > u.clientHeight && (g.stuck = !1);
    }, M = new ResizeObserver(_);
    return M.observe(u), M.observe(k), u.addEventListener("scroll", w, { passive: !0 }), u.addEventListener("wheel", y, { passive: !0 }), () => {
      M.disconnect(), u.removeEventListener("scroll", w), u.removeEventListener("wheel", y), cancelAnimationFrame(g.raf), g.raf = 0;
    };
  }, [e, t, d]);
  const c = B(() => {
    i.current.stuck = !0, l(!1), d();
  }, [d]), h = B(
    (u) => {
      const k = e.current, g = i.current;
      k && (cancelAnimationFrame(g.raf), g.raf = 0, g.stuck = u == null, k.scrollTop = u ?? k.scrollHeight, g.top = k.scrollTop, l(u != null && k.scrollHeight - k.clientHeight - k.scrollTop > 48));
    },
    [e]
  ), p = B(() => i.current.stuck ? null : e.current?.scrollTop ?? null, [e]);
  return { away: s, stick: c, place: h, position: p };
}
const Us = /* @__PURE__ */ r(ft, { size: 16, strokeWidth: 1.8, "aria-hidden": !0 });
function qs(e, t, n, s) {
  const l = [{ label: "New chat", icon: Us, onSelect: s }], i = /* @__PURE__ */ new Map();
  for (const d of e) i.set(d.group ?? "", [...i.get(d.group ?? "") ?? [], d]);
  for (const [d, c] of i)
    d && l.push({ type: "label", label: d, separatorBefore: !0 }), c.forEach(
      (h, p) => l.push({ label: h.title, current: h.id === t, onSelect: () => n(h.id), separatorBefore: !d && p === 0 })
    );
  return l;
}
const Vs = ye(function({ title: t, chats: n, openId: s, modelPicker: l, model: i, models: d, onOpenChat: c, onNewChat: h, onModel: p }) {
  const u = /* @__PURE__ */ r(X, { swapKey: t, className: o.titleSlot, children: /* @__PURE__ */ r("span", { className: o.titleText, children: t }) });
  return /* @__PURE__ */ N("header", { className: o.header, children: [
    n ? /* @__PURE__ */ r(
      vt,
      {
        align: "start",
        contentClassName: o.menu,
        items: qs(n, s, c, h),
        trigger: /* @__PURE__ */ N("button", { type: "button", className: o.chip, "data-kind": "title", "aria-label": `Chats, current: ${t}`, children: [
          u,
          /* @__PURE__ */ r(pt, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.chipChevron })
        ] })
      }
    ) : /* @__PURE__ */ r("span", { className: o.title, children: u }),
    /* @__PURE__ */ r("span", { className: o.spacer }),
    l ?? (i && d?.length ? /* @__PURE__ */ r(Gs, { model: i, models: d, onModel: p }) : null),
    /* @__PURE__ */ r(H, { label: "New chat", className: o.headerButton, onClick: h, children: /* @__PURE__ */ r(ft, { size: 18, strokeWidth: 1.8, "aria-hidden": !0 }) })
  ] });
});
function Gs({ model: e, models: t, onModel: n }) {
  return /* @__PURE__ */ r(
    vt,
    {
      align: "end",
      contentClassName: o.menu,
      items: [
        {
          type: "radio",
          value: e.id,
          onValueChange: n,
          options: t.map((s) => ({ value: s.id, label: s.name, icon: s.mark, accessory: s.note }))
        }
      ],
      trigger: /* @__PURE__ */ N("button", { type: "button", className: o.chip, "data-kind": "model", "aria-label": `Model: ${e.name}`, children: [
        /* @__PURE__ */ N(X, { swapKey: e.id, className: o.modelSlot, children: [
          e.mark != null && /* @__PURE__ */ r("span", { className: o.chipMark, children: e.mark }),
          /* @__PURE__ */ r("span", { className: o.modelName, children: e.name })
        ] }),
        /* @__PURE__ */ r(pt, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.chipChevron })
      ] })
    }
  );
}
const Ct = (e) => Math.max(1, Math.round(e)), xt = (e, t) => e.reasoning && e.thoughtFor == null ? { ...e, thoughtFor: Ct(t) } : e;
function Fe({ statusText: e, ...t }, n) {
  return xt(t, n);
}
function ot(e, t, n) {
  switch (t.type) {
    case "reasoning":
      return { ...e, reasoning: (e.reasoning ?? "") + t.delta };
    case "reasoning-end":
      return { ...e, thoughtFor: t.seconds ?? Ct(n) };
    case "tool": {
      const s = e.tools ?? [], l = s.findIndex((i) => i.id === t.tool.id);
      return { ...e, tools: l < 0 ? [...s, t.tool] : s.map((i, d) => d === l ? { ...i, ...t.tool } : i) };
    }
    case "sources":
      return { ...e, sources: t.sources };
    case "text":
      return { ...xt(e, n), content: e.content + t.delta, status: "streaming" };
    case "status": {
      const { statusText: s, ...l } = e;
      return t.text ? { ...l, statusText: t.text } : l;
    }
    case "error":
      return Tt(e, t.message, n);
  }
}
const Ys = (e, t) => ({ ...Fe(e, t), status: "done" }), Tt = (e, t, n) => ({
  ...Fe(e, n),
  status: "error",
  error: t
}), Js = (e, t, n) => ({
  ...Fe(e, n),
  content: e.content.slice(0, t),
  status: "stopped"
}), V = (e) => e?.status === "thinking" || e?.status === "streaming", De = (e) => e === " " || e === `
` || e === "	" || e === "\r";
function Qs(e, t, n) {
  let s = t;
  for (; s < e.length && !De(e[s]); )
    if (e[s] === "`" && !e.startsWith("```", s)) {
      const l = e.indexOf("`", s + 1);
      if (l < 0) return n ? e.length : null;
      s = l + 1;
    } else s++;
  return s === e.length && !n ? null : s;
}
function Xs(e, t, n) {
  let s = t;
  for (; s > 0 && e[s - 1] === " "; ) s--;
  return s > 0 && e[s - 1] !== `
` ? !1 : /^(?:[-*+]|\d+[.)]|#{1,4}|```[\w+-]*|~~~[\w+-]*)$/.test(e.slice(t, n));
}
function Zs(e, t, n, s) {
  let l = t, i = null;
  for (let d = 0; d < n; ) {
    let c = l;
    for (; c < e.length && De(e[c]); ) c++;
    if (c >= e.length) break;
    const h = Qs(e, c, s);
    if (h === null) break;
    let p = h;
    for (; p < e.length && De(e[p]); ) p++;
    l = p, !Xs(e, c, h) && (d++, i = p);
  }
  return i;
}
const ae = 34, eo = 240;
function to(e, t) {
  const [n, s] = R(null), l = T(e), i = T(t);
  ue(() => {
    l.current = e, i.current = t;
  });
  const d = T({ reveal: null, raf: 0, timer: 0, last: 0, debt: 0, words: 3 }), c = e?.id, h = e?.content.length ?? 0, p = e?.final ?? !0;
  return j(() => {
    const u = d.current;
    return c && u.reveal?.id !== c && (u.reveal = { id: c, shown: 0, cuts: [0], live: !0 }, Object.assign(u, { last: 0, debt: 0, words: 3 }), s(u.reveal)), () => {
      cancelAnimationFrame(u.raf), clearTimeout(u.timer), u.raf = 0, u.timer = 0;
    };
  }, [c]), j(() => {
    const u = d.current;
    if (!c || u.reveal?.id !== c || !u.reveal.live || u.raf || u.timer) return;
    const k = (b) => {
      u.reveal = b, s(b);
    }, g = (b) => {
      u.raf = 0;
      const _ = l.current, w = u.reveal;
      if (!_ || !w || _.id !== w.id) return;
      u.debt = Math.min(u.debt + (u.last ? b - u.last : ae), ae * 2), u.last = b;
      let y = w.shown;
      const M = [...w.cuts];
      let S = !1;
      for (; u.debt >= ae; ) {
        u.debt -= ae;
        const $ = Zs(_.content, y, u.words, _.final) ?? (_.final && y < _.content.length ? _.content.length : null);
        if ($ === null) {
          u.debt += ae, S = !0;
          break;
        }
        u.words = u.words === 3 ? 4 : 3, y = $, M.push($);
      }
      y !== w.shown && k({ ...w, shown: y, cuts: M }), y < _.content.length && !S ? u.raf = requestAnimationFrame(g) : _.final && y >= _.content.length && (u.timer = window.setTimeout(() => {
        u.timer = 0, u.reveal?.id === w.id && (k({ ...u.reveal, live: !1 }), i.current(w.id));
      }, eo));
    };
    u.raf = requestAnimationFrame(g);
  }, [c, h, p]), n?.id === c ? n : null;
}
function It(e, t) {
  return { id: e.id, versions: [{ id: e.id, user: e, reply: t, next: null }], active: 0 };
}
function at(e) {
  let t = null;
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    if (s.role !== "user") continue;
    const l = e[n + 1]?.role === "assistant" ? e[n + 1] : void 0;
    t = He(t, It(s, l));
  }
  return t;
}
function Ne(e) {
  const t = [];
  for (let n = e; n; ) {
    const s = n.versions[n.active];
    t.push({ turn: n, version: s }), n = s.next;
  }
  return t;
}
function it(e) {
  return Ne(e).flatMap(({ version: t }) => t.reply ? [t.user, t.reply] : [t.user]);
}
function He(e, t) {
  if (!e) return t;
  const n = e.versions[e.active];
  return je(e, e.active, { ...n, next: He(n.next, t) });
}
function ct(e, t, n, s) {
  return me(
    e,
    (l) => l.id === t ? { ...l, versions: [...l.versions, { id: n.id, user: n, reply: s, next: null }], active: l.versions.length } : void 0
  );
}
function no(e, t, n) {
  return me(e, (s) => {
    const l = s.versions.findIndex((i) => i.id === t);
    return l < 0 ? void 0 : je(s, l, { ...s.versions[l], reply: n });
  });
}
function ro(e, t, n) {
  return me(
    e,
    (s) => s.id === t ? { ...s, active: Math.max(0, Math.min(s.versions.length - 1, n)) } : void 0
  );
}
function lt(e, t, n) {
  return me(e, (s) => {
    const l = s.versions.findIndex((d) => d.reply?.id === t);
    if (l < 0) return;
    const i = s.versions[l];
    return je(s, l, { ...i, reply: n(i.reply) });
  });
}
function le(e, t) {
  for (const n of e?.versions ?? []) {
    const s = n.reply?.id === t ? n.reply : le(n.next, t);
    if (s) return s;
  }
}
function je(e, t, n) {
  return { ...e, versions: e.versions.map((s, l) => l === t ? n : s) };
}
function me(e, t) {
  if (!e) return e;
  const n = t(e);
  if (n) return n;
  let s = !1;
  const l = e.versions.map((i) => {
    const d = me(i.next, t);
    return d === i.next ? i : (s = !0, { ...i, next: d });
  });
  return s ? { ...e, versions: l } : e;
}
function de(e, t, n, s = !1) {
  const l = [];
  let i = t;
  const d = (c) => {
    c > i && l.push({ kind: "text", at: i, text: e.slice(i, c) });
  };
  for (let c = t; c < n; ) {
    if (e.startsWith("**", c)) {
      const h = e.indexOf("**", c + 2), p = h >= 0 && h + 2 <= n;
      if (p || s && c + 2 < n) {
        const u = p ? h : n;
        d(c), l.push({ kind: "strong", at: c, children: de(e, c + 2, u, s) }), c = i = Math.min(n, u + 2);
        continue;
      }
    } else if (e[c] === "`") {
      const h = e.indexOf("`", c + 1);
      if (h > c + 1 && h < n) {
        d(c), l.push({ kind: "code", at: c, text: e.slice(c + 1, h) }), c = i = h + 1;
        continue;
      }
    } else if (e[c] === "[") {
      const h = /^\[(\d{1,2})\]/.exec(e.slice(c, Math.min(n, c + 4)));
      if (h) {
        d(c), l.push({ kind: "cite", at: c, n: Number(h[1]) }), c = i = c + h[0].length;
        continue;
      }
    }
    c++;
  }
  return d(n), l.filter((c, h) => !(c.kind === "text" && !c.text.trim() && l[h - 1]?.kind === "cite" && l[h + 1]?.kind === "cite"));
}
const dt = /^\s*(```|~~~)\s*([\w+-]*)\s*$/, so = /^\s*([-*+]|(\d{1,3})[.)])\s+/, oo = /^#{1,4}\s+/;
function ao(e, t = !1) {
  const n = [];
  let s = 0;
  for (const h of e.split(`
`))
    n.push({ at: s, text: h }), s += h.length + 1;
  const l = [];
  let i = null, d = null;
  const c = () => {
    if (i && l.push({ kind: "paragraph", at: i.at, inlines: de(e, i.at, i.end, t) }), d) {
      const h = d.items.filter((p) => p.end > p.at).map((p) => ({ at: p.at, inlines: de(e, p.at, p.end, t) }));
      h.length && l.push({ kind: "list", at: d.at, ordered: d.ordered, start: d.start, items: h });
    }
    i = d = null;
  };
  for (let h = 0; h < n.length; h++) {
    const { at: p, text: u } = n[h], k = dt.exec(u);
    if (k) {
      c();
      let _ = h + 1;
      for (; _ < n.length && !dt.test(n[_].text); ) _++;
      const w = n.slice(h + 1, _).map((y) => y.text).join(`
`);
      w.trim() && l.push({ kind: "code", at: p, lang: k[2], code: w, codeAt: n[h + 1].at }), h = _;
      continue;
    }
    if (!u.trim()) {
      c();
      continue;
    }
    const g = oo.exec(u);
    if (g) {
      c(), l.push({ kind: "heading", at: p, inlines: de(e, p + g[0].length, p + u.length, t) });
      continue;
    }
    const b = so.exec(u);
    if (b) {
      const _ = b[2] != null;
      (i || d && d.ordered !== _) && c(), d ??= { at: p, ordered: _, start: _ ? Number(b[2]) : 1, items: [] }, d.items.push({ at: p + b[0].length, end: p + u.length });
      continue;
    }
    d ? d.items[d.items.length - 1].end = p + u.length : i ? i.end = p + u.length : i = { at: p, end: p + u.length };
  }
  return c(), l;
}
function Be({ at: e, text: t, cuts: n }) {
  if (!n) return t;
  const s = e + t.length;
  let l = 0, i = n.length;
  for (; l < i; ) {
    const c = l + i >> 1;
    n[c] <= e ? l = c + 1 : i = c;
  }
  const d = [];
  for (let c = e, h = l; c < s; h++) {
    const p = h < n.length && n[h] < s ? n[h] : s;
    d.push(
      /* @__PURE__ */ r("span", { className: o.chunk, children: t.slice(c - e, p - e) }, c)
    ), c = p;
  }
  return d;
}
const Rt = (e) => {
  if (e.domain) return e.domain;
  try {
    return new URL(e.url).hostname.replace(/^www\./, "");
  } catch {
    return;
  }
};
function io({ n: e, source: t }) {
  const n = fn();
  if (!t) return /* @__PURE__ */ r("span", { className: o.cite, children: e });
  const s = Rt(t);
  return /* @__PURE__ */ N(ce.Root, { disableHoverableContent: !0, children: [
    /* @__PURE__ */ r(ce.Trigger, { asChild: !0, children: /* @__PURE__ */ r("a", { className: o.cite, href: t.url, target: "_blank", rel: "noreferrer", "aria-label": `Source ${e}: ${t.title}${s ? `, ${s}` : ""}`, children: e }) }),
    /* @__PURE__ */ r(ce.Portal, { children: /* @__PURE__ */ N(ce.Content, { ...n, side: "top", align: "center", sideOffset: 6, collisionPadding: 12, className: o.sourceCard, "aria-label": t.title, children: [
      /* @__PURE__ */ N("span", { className: o.sourceHead, children: [
        t.mark != null && /* @__PURE__ */ r("span", { className: o.sourceMark, children: t.mark }),
        /* @__PURE__ */ r("span", { className: o.sourceDomain, children: s }),
        /* @__PURE__ */ r("span", { className: o.sourceIndex, children: e })
      ] }),
      /* @__PURE__ */ r("span", { className: o.sourceTitle, children: t.title }),
      t.snippet && /* @__PURE__ */ r("span", { className: o.sourceSnippet, children: t.snippet })
    ] }) })
  ] });
}
function be({ nodes: e, sources: t, cuts: n }) {
  const s = [];
  for (let l = 0; l < e.length; l++) {
    const i = e[l];
    if (i.kind !== "cite") {
      s.push(/* @__PURE__ */ r(co, { node: i, sources: t, cuts: n }, i.at));
      continue;
    }
    const d = [];
    for (; e[l]?.kind === "cite"; l++) d.push(e[l]);
    l--, s.push(
      /* @__PURE__ */ r("span", { className: o.cites, children: d.map((c) => /* @__PURE__ */ r("span", { className: n ? o.chunk : void 0, children: /* @__PURE__ */ r(io, { n: c.n, source: t?.[c.n - 1] }) }, c.at)) }, i.at)
    );
  }
  return s;
}
function co({ node: e, sources: t, cuts: n }) {
  switch (e.kind) {
    case "text":
      return /* @__PURE__ */ r(Be, { at: e.at, text: e.text, cuts: n });
    case "strong":
      return /* @__PURE__ */ r("strong", { className: o.strong, children: /* @__PURE__ */ r(be, { nodes: e.children, sources: t, cuts: n }) });
    case "code":
      return /* @__PURE__ */ r("code", { className: n ? `${o.inlineCode} ${o.chunk}` : o.inlineCode, children: e.text });
  }
}
const ut = {
  sql: new Set(
    "add alter and as asc begin between by case check column commit constraint create default delete desc distinct drop else end exists foreign from group having if in index insert into is join key left limit not null on or order primary references returning right rollback select set table text then transaction union unique update using valid validate values when where with integer bigint boolean timestamp varchar concurrently lock_timeout".split(" ")
  ),
  js: new Set(
    "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof interface let new null of return static super switch this throw true try type typeof undefined var void while yield".split(" ")
  )
}, lo = (e) => /^(sql|psql|postgres(ql)?)$/i.test(e) ? ut.sql : /^(js|jsx|ts|tsx|javascript|typescript)$/i.test(e) ? ut.js : null, uo = /(--[^\n]*|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\$\d+|\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_]\w*)/g, ho = { keyword: o.tokKeyword, string: o.tokString, number: o.tokNumber, comment: o.tokComment };
function mo(e, t, n) {
  const s = lo(n);
  if (!s) return [{ at: t, text: e }];
  const l = [];
  let i = 0;
  for (const d of e.matchAll(uo)) {
    const c = d[1] ? "comment" : d[2] ? "string" : d[3] ? "number" : s.has(d[4].toLowerCase()) ? "keyword" : void 0;
    c && (d.index > i && l.push({ at: t + i, text: e.slice(i, d.index) }), l.push({ at: t + d.index, text: d[0], tone: c }), i = d.index + d[0].length);
  }
  return i < e.length && l.push({ at: t + i, text: e.slice(i) }), l;
}
function po({ block: e, cuts: t }) {
  const n = J(() => mo(e.code, e.codeAt, e.lang), [e.code, e.codeAt, e.lang]);
  return /* @__PURE__ */ N("div", { className: o.codeBlock, children: [
    /* @__PURE__ */ N("div", { className: o.codeHead, children: [
      /* @__PURE__ */ r("span", { className: o.codeLang, children: e.lang || "code" }),
      /* @__PURE__ */ r(ze, { text: e.code, what: "Code", withLabel: !0, className: o.codeCopy })
    ] }),
    /* @__PURE__ */ r("pre", { className: o.codePre, tabIndex: 0, "aria-label": `${e.lang || "Code"} code`, children: /* @__PURE__ */ r("code", { children: n.map(
      (s) => s.tone ? /* @__PURE__ */ r("span", { className: ho[s.tone], children: /* @__PURE__ */ r(Be, { at: s.at, text: s.text, cuts: t }) }, s.at) : /* @__PURE__ */ r(Be, { at: s.at, text: s.text, cuts: t }, s.at)
    ) }) })
  ] });
}
const fo = ye(function({ text: t, sources: n, cuts: s }) {
  const l = J(() => ao(t, s != null), [t, s != null]);
  return /* @__PURE__ */ r("div", { className: o.markdown, children: l.map((i) => {
    switch (i.kind) {
      case "paragraph":
        return /* @__PURE__ */ r("p", { className: o.paragraph, children: /* @__PURE__ */ r(be, { nodes: i.inlines, sources: n, cuts: s }) }, i.at);
      case "heading":
        return /* @__PURE__ */ r("h3", { className: o.heading, children: /* @__PURE__ */ r(be, { nodes: i.inlines, sources: n, cuts: s }) }, i.at);
      case "list": {
        const d = i.ordered ? "ol" : "ul";
        return /* @__PURE__ */ r(d, { className: o.list, start: i.ordered && i.start !== 1 ? i.start : void 0, children: i.items.map((c) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(be, { nodes: c.inlines, sources: n, cuts: s }) }, c.at)) }, i.at);
      }
      case "code":
        return /* @__PURE__ */ r(po, { block: i, cuts: s }, i.at);
    }
  }) });
}), go = (e) => e < 60 ? `${e}s` : `${Math.floor(e / 60)}m ${e % 60}s`;
function St({ nodes: e }) {
  return e.map((t) => {
    switch (t.kind) {
      case "code":
        return /* @__PURE__ */ r("code", { className: o.inlineCode, children: t.text }, t.at);
      case "strong":
        return /* @__PURE__ */ r("strong", { className: o.strong, children: /* @__PURE__ */ r(St, { nodes: t.children }) }, t.at);
      case "cite":
        return /* @__PURE__ */ N(nt, { children: [
          "[",
          t.n,
          "]"
        ] }, t.at);
      case "text":
        return /* @__PURE__ */ r(nt, { children: t.text }, t.at);
    }
  });
}
function _o({ initial: e, onCancel: t, onSend: n }) {
  const [s, l] = R(e), i = T(null);
  j(() => {
    const c = i.current;
    c?.focus(), c?.setSelectionRange(c.value.length, c.value.length);
  }, []);
  const d = () => {
    s.trim() && n(s.trim());
  };
  return /* @__PURE__ */ N(
    "form",
    {
      className: o.editCard,
      onSubmit: (c) => {
        c.preventDefault(), d();
      },
      children: [
        /* @__PURE__ */ r(
          bt,
          {
            value: s,
            onChange: l,
            label: "Edit message",
            fieldRef: i,
            className: o.editField,
            onKeyDown: (c) => {
              c.key === "Escape" ? (c.preventDefault(), c.stopPropagation(), t()) : yt(c) && (c.preventDefault(), d());
            }
          }
        ),
        /* @__PURE__ */ N("div", { className: o.editActions, children: [
          /* @__PURE__ */ r(he, { variant: "ghost", size: "sm", onClick: t, children: "Cancel" }),
          /* @__PURE__ */ r(he, { type: "submit", size: "sm", disabled: !s.trim(), children: "Send" })
        ] })
      ]
    }
  );
}
function vo({ turnId: e, message: t, editing: n }) {
  const s = Q(), l = T(null), i = T(!1);
  return j(() => {
    n || !i.current || (i.current = !1, l.current?.focus());
  }, [n]), n ? /* @__PURE__ */ r("div", { className: o.userRow, children: /* @__PURE__ */ r(
    _o,
    {
      initial: t.content,
      onCancel: () => {
        i.current = !0, s.setEditing(null);
      },
      onSend: (d) => s.edit(e, d)
    }
  ) }) : /* @__PURE__ */ N("div", { className: o.userRow, children: [
    t.attachments?.length ? /* @__PURE__ */ r("ul", { className: o.sentAttachments, "aria-label": "Attachments", children: t.attachments.map((d, c) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(js, { file: d }) }, d.id ?? `${d.name}-${c}`)) }) : null,
    /* @__PURE__ */ N("div", { className: o.userLine, children: [
      /* @__PURE__ */ N("div", { className: O(o.userActions, o.hoverable), children: [
        /* @__PURE__ */ r(ze, { text: t.content, what: "Message" }),
        /* @__PURE__ */ r(H, { label: "Edit", ref: l, onClick: () => s.setEditing(e), children: /* @__PURE__ */ r(Xt, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) })
      ] }),
      /* @__PURE__ */ r("div", { className: o.bubble, children: /* @__PURE__ */ r("p", { className: o.bubbleText, children: /* @__PURE__ */ r(St, { nodes: de(t.content, 0, t.content.length) }) }) })
    ] })
  ] });
}
function wo({ tool: e, reply: t }) {
  const n = Q(), [s, l] = R(null), i = (d) => {
    s || (l(d), d === "approve" ? n.approve(e, t) : n.deny(e, t));
  };
  return /* @__PURE__ */ N("span", { role: "group", "aria-label": `Approve ${e.label}?`, className: o.approval, children: [
    /* @__PURE__ */ r(he, { size: "xs", loading: s === "approve", "aria-disabled": s ? !0 : void 0, onClick: () => i("approve"), children: "Approve" }),
    /* @__PURE__ */ r(he, { size: "xs", variant: "secondary", loading: s === "deny", "aria-disabled": s ? !0 : void 0, onClick: () => i("deny"), children: "Deny" })
  ] });
}
function ko({ tool: e, reply: t, approvable: n }) {
  const [s, l] = R(!1), i = _t(), d = e.status === "running", c = e.status === "approval", h = d || c ? e.label : e.doneLabel ?? e.label, p = [...new Map((e.sources ?? []).filter((_) => _.mark != null).map((_) => [_.domain ?? _.url, _])).values()].slice(0, 3), u = !!(e.sources?.length || e.input || e.output), k = /* @__PURE__ */ N(ht, { children: [
    /* @__PURE__ */ r(Ce, { swapKey: e.status, className: O(o.glyph, o.toolIcon), itemClassName: o.glyphItem, children: d ? /* @__PURE__ */ r(mt, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.spinner }) : c ? /* @__PURE__ */ r(Zt, { size: 14, strokeWidth: 1.8, "aria-hidden": !0, className: o.toolWaiting }) : e.status === "error" ? /* @__PURE__ */ r(We, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.toolError }) : e.icon ?? /* @__PURE__ */ r(en, { size: 14, strokeWidth: 1.8, "aria-hidden": !0 }) }),
    /* @__PURE__ */ r(X, { swapKey: h, className: o.toolName, children: d ? /* @__PURE__ */ r(wt, { display: "inline-block", children: h }) : h }),
    p.length > 0 && /* @__PURE__ */ r("span", { className: o.toolMarks, "aria-hidden": !0, children: p.map((_, w) => /* @__PURE__ */ r("span", { className: o.toolMark, children: _.mark }, w)) }),
    e.status === "error" && /* @__PURE__ */ r("span", { className: o.srOnly, children: ", failed" }),
    c ? /* @__PURE__ */ r("span", { className: o.toolSummary, children: "Awaiting approval" }) : e.summary && /* @__PURE__ */ r("span", { className: o.toolSummary, children: e.summary })
  ] }), g = u ? /* @__PURE__ */ r("button", { type: "button", className: o.toolChip, "aria-expanded": s, "aria-controls": i, onClick: () => l((_) => !_), children: k }) : /* @__PURE__ */ r("span", { className: o.toolChip, children: k }), b = c && n && V(t);
  return /* @__PURE__ */ N("div", { className: o.tool, children: [
    b ? /* @__PURE__ */ N("div", { className: o.toolRow, children: [
      g,
      /* @__PURE__ */ r(wo, { tool: e, reply: t })
    ] }) : g,
    u && /* @__PURE__ */ r(xe, { open: s, id: i, children: /* @__PURE__ */ N("div", { className: o.toolDetail, children: [
      e.sources?.length ? /* @__PURE__ */ r("ol", { className: o.sourceList, children: e.sources.map((_, w) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ N("a", { className: o.sourceRow, href: _.url, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ r("span", { className: o.sourceRowIndex, children: w + 1 }),
        _.mark != null && /* @__PURE__ */ r("span", { className: o.sourceMark, children: _.mark }),
        /* @__PURE__ */ r("span", { className: o.sourceRowTitle, children: _.title }),
        /* @__PURE__ */ r("span", { className: o.sourceRowDomain, children: Rt(_) })
      ] }) }, w)) }) : null,
      e.input && /* @__PURE__ */ N("div", { className: o.io, children: [
        /* @__PURE__ */ r("span", { className: o.ioLabel, children: "Input" }),
        /* @__PURE__ */ r("pre", { className: o.ioPre, tabIndex: 0, children: e.input })
      ] }),
      e.output && /* @__PURE__ */ N("div", { className: o.io, children: [
        /* @__PURE__ */ r("span", { className: o.ioLabel, children: "Output" }),
        /* @__PURE__ */ r("pre", { className: o.ioPre, tabIndex: 0, children: e.output })
      ] })
    ] }) })
  ] });
}
function No({ text: e }) {
  const [t, n] = R(e);
  return e && e !== t && n(e), /* @__PURE__ */ r(xe, { open: !!e, children: /* @__PURE__ */ N("p", { className: o.statusLine, children: [
    /* @__PURE__ */ r(on, { size: 13, strokeWidth: 2, "aria-hidden": !0, className: o.statusIcon }),
    t && /* @__PURE__ */ r(X, { swapKey: t, children: t })
  ] }) });
}
function bo({ reply: e }) {
  const { modelOf: t } = Q(), n = t(e.model), [s, l] = R(!1), i = _t(), d = e.status === "thinking" && e.thoughtFor == null, c = d ? "Thinking" : e.thoughtFor != null ? `Thought for ${go(e.thoughtFor)}` : e.reasoning ? "Reasoning" : null, h = c && /* @__PURE__ */ r(X, { swapKey: c, className: o.thoughtLabel, children: d ? /* @__PURE__ */ r(wt, { display: "inline-block", children: c }) : c });
  return /* @__PURE__ */ N("div", { className: o.reasoning, children: [
    /* @__PURE__ */ N("div", { className: o.replyHead, "data-unmarked": !n || void 0, hidden: !n && !h, children: [
      n && /* @__PURE__ */ r("span", { className: o.replyMark, "aria-hidden": !0, children: n.mark ?? /* @__PURE__ */ r("span", { className: o.markDot }) }),
      /* @__PURE__ */ r("span", { className: o.srOnly, children: n?.name ?? "Assistant" }),
      e.reasoning ? /* @__PURE__ */ N("button", { type: "button", className: o.thought, "aria-expanded": s, "aria-controls": i, onClick: () => l((p) => !p), children: [
        h,
        /* @__PURE__ */ r(gt, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.thoughtChevron })
      ] }) : h && /* @__PURE__ */ r("span", { className: o.thoughtStatic, children: h })
    ] }),
    V(e) && /* @__PURE__ */ r(No, { text: e.statusText }),
    e.reasoning && /* @__PURE__ */ r(xe, { open: s, id: i, children: /* @__PURE__ */ r("p", { className: o.reasoningText, children: e.reasoning }) })
  ] });
}
function yo({
  turnId: e,
  active: t,
  count: n,
  reply: s,
  feedback: l,
  rateable: i,
  meta: d,
  versionsOnly: c
}) {
  const h = Q(), p = (u) => h.rate(s, l === u ? null : u);
  return /* @__PURE__ */ N("div", { className: o.actions, children: [
    n > 1 && /* @__PURE__ */ N("div", { role: "group", "aria-label": `Version ${t + 1} of ${n}`, className: o.versions, children: [
      /* @__PURE__ */ r(H, { label: "Previous version", disabled: t === 0, onClick: () => h.switchVersion(e, t - 1), children: /* @__PURE__ */ r(tn, { size: 15, strokeWidth: 2, "aria-hidden": !0 }) }),
      /* @__PURE__ */ N("span", { className: o.versionCount, "aria-hidden": !0, children: [
        t + 1,
        " / ",
        n
      ] }),
      /* @__PURE__ */ r(H, { label: "Next version", disabled: t === n - 1, onClick: () => h.switchVersion(e, t + 1), children: /* @__PURE__ */ r(gt, { size: 15, strokeWidth: 2, "aria-hidden": !0 }) })
    ] }),
    !c && /* @__PURE__ */ N("div", { className: O(o.actionGroup, o.hoverable), children: [
      /* @__PURE__ */ r(ze, { text: s.content, what: "Reply" }),
      /* @__PURE__ */ r(H, { label: "Retry", onClick: () => h.retry(e), children: /* @__PURE__ */ r(nn, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) }),
      i && /* @__PURE__ */ N(ht, { children: [
        /* @__PURE__ */ r(H, { label: "Good response", "aria-pressed": l === "up", onClick: () => p("up"), children: /* @__PURE__ */ r(rn, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) }),
        /* @__PURE__ */ r(H, { label: "Bad response", "aria-pressed": l === "down", onClick: () => p("down"), children: /* @__PURE__ */ r(sn, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) })
      ] })
    ] }),
    d != null && d !== !1 && /* @__PURE__ */ r("div", { className: o.meta, children: d })
  ] });
}
function Co({ turnId: e, active: t, count: n, reply: s, reveal: l, feedback: i, options: d }) {
  const c = Q(), h = l?.live ? l : null, p = h ? s.content.slice(0, h.shown) : s.content, u = !V(s) && !h, k = u ? d.renderMeta?.(s) : null, g = s.status === "error";
  return /* @__PURE__ */ N("div", { className: o.reply, children: [
    /* @__PURE__ */ r(bo, { reply: s }),
    s.tools?.length ? /* @__PURE__ */ r("div", { className: o.tools, children: s.tools.map((b) => /* @__PURE__ */ r(ko, { tool: b, reply: s, approvable: d.approvable }, b.id)) }) : null,
    p && /* @__PURE__ */ r(fo, { text: p, sources: s.sources, cuts: h ? h.cuts : null }),
    s.status === "error" && /* @__PURE__ */ N("div", { className: o.error, children: [
      /* @__PURE__ */ r(We, { size: 16, strokeWidth: 2, "aria-hidden": !0, className: o.errorIcon }),
      /* @__PURE__ */ N("div", { className: o.errorText, children: [
        /* @__PURE__ */ r("span", { className: o.errorTitle, children: "Reply failed" }),
        s.error && /* @__PURE__ */ r("span", { className: o.errorMessage, children: s.error })
      ] }),
      /* @__PURE__ */ r(he, { variant: "secondary", size: "xs", onClick: () => c.retry(e), children: "Retry" })
    ] }),
    s.status === "stopped" && u && /* @__PURE__ */ r("p", { className: o.stopped, children: "Stopped" }),
    u && (!g || n > 1 || k != null && k !== !1) && /* @__PURE__ */ r(
      yo,
      {
        turnId: e,
        active: t,
        count: n,
        reply: s,
        feedback: i,
        rateable: d.rateable,
        meta: k,
        versionsOnly: g
      }
    )
  ] });
}
const xo = ye(function({
  turnId: t,
  versionId: n,
  active: s,
  count: l,
  user: i,
  reply: d,
  index: c,
  last: h,
  reveal: p,
  feedback: u,
  editing: k,
  options: g
}) {
  const b = V(d) || !!p?.live;
  return /* @__PURE__ */ r("article", { className: o.turn, "aria-label": `Message ${c + 1}`, "aria-busy": b || void 0, "data-last": h || void 0, children: /* @__PURE__ */ N("div", { className: o.turnBody, children: [
    /* @__PURE__ */ r(vo, { turnId: t, message: i, editing: k }),
    d && /* @__PURE__ */ r(Co, { turnId: t, active: s, count: l, reply: d, reveal: p, feedback: u, options: g })
  ] }, n) });
});
let To = 0;
const ie = (e) => `${e}-${Date.now().toString(36)}${(To++).toString(36)}`, Y = "chat-open";
function Ee(e) {
  if (e.title) return e.title;
  const t = e.thread?.versions[e.thread.active].user.content.replace(/[`*]/g, "").trim();
  if (!t) return "New chat";
  const n = t.split(/\s+/).slice(0, 6).join(" ");
  return n.length > 40 ? `${n.slice(0, 39).trimEnd()}…` : n.length < t.length ? `${n}…` : n;
}
function Io() {
  const [e, t] = R(""), n = T(!1), s = B((l) => {
    n.current = !n.current, t(n.current ? `${l} ` : l);
  }, []);
  return [e, s];
}
function Po(e) {
  return /* @__PURE__ */ r(Ro, { ...e }, e.chatId);
}
function Ro({
  respond: e,
  models: t,
  model: n,
  defaultModel: s,
  modelPicker: l,
  initialMessages: i,
  title: d,
  history: c,
  suggestions: h,
  greeting: p = "What are we working on?",
  placeholder: u = "Ask anything",
  onAttach: k,
  accept: g,
  onMessagesChange: b,
  renderMeta: _,
  onFeedback: w,
  onModelChange: y,
  onNewChat: M,
  onApprove: S,
  onDeny: $,
  fill: W,
  className: A
}) {
  const z = hn(), f = T(null);
  f.current ??= [
    { id: Y, title: d, group: c?.[0]?.group, thread: at(i ?? []), scroll: null },
    ...(c ?? []).map((a) => ({ id: a.id, title: a.title, group: a.group, thread: at(a.messages), scroll: null }))
  ];
  const [K, Mt] = R(f.current), pe = B((a) => {
    f.current = a(f.current), Mt(f.current);
  }, []), fe = B(
    (a, m) => pe((v) => v.map((I) => I.id === a ? { ...I, thread: m(I.thread) } : I)),
    [pe]
  ), [E, Ke] = R(Y), Pe = T(Y), [Lt, Ue] = R(!1), [$t, At] = R(s ?? t?.[0]?.id), ge = n ?? $t, _e = t?.find((a) => a.id === ge), [Et, Dt] = R({}), [Bt, Te] = R(null), [Z, qe] = R(null), ee = T(null), [Wt, D] = Io(), Ve = T(null), Ge = T(null), Ye = T(null), Ie = T(null), P = Ps(Ge, Ye, z), zt = B((a) => (Ge.current = a, un(a)), []), te = K.find((a) => a.id === E) ?? K[0], Je = Z && K.find((a) => a.id === Z.chatId)?.thread, ne = Z && Je ? le(Je, Z.replyId) : void 0, Ot = J(
    () => ne ? { id: ne.id, content: ne.content, final: !V(ne) } : null,
    [ne]
  ), Ft = B(
    (a) => {
      f.current.map((v) => le(v.thread, a)).find(Boolean)?.status === "done" && D("Reply finished"), ee.current?.replyId === a && (ee.current = null), qe((v) => v?.replyId === a ? null : v);
    },
    [D]
  ), re = to(Ot, Ft), se = T(re), oe = (a) => (performance.now() - a.started) / 1e3, G = (a) => {
    if (a !== Pe.current || !b) return;
    const m = f.current.find((v) => v.id === a)?.thread ?? null;
    b(it(m).filter((v) => !V(v)));
  }, Re = () => {
    const a = ee.current;
    if (!a) return;
    a.controller.abort();
    const m = le(f.current.find((C) => C.id === a.chatId)?.thread ?? null, a.replyId), v = se.current?.id === a.replyId && se.current.live;
    if (!m || !V(m) && !v) return;
    const I = se.current?.id === a.replyId ? se.current.shown : 0;
    fe(a.chatId, (C) => lt(C, a.replyId, (q) => Js(q, I, oe(a)))), D("Reply stopped"), G(a.chatId);
  }, ve = (a, m) => {
    Re();
    const v = { id: ie("reply"), role: "assistant", content: "", ...ge ? { model: ge } : {}, status: "thinking" };
    let I = null;
    fe(a, (x) => I = m(x, v)), Te(null), P.stick();
    const C = { chatId: a, replyId: v.id, controller: new AbortController(), started: performance.now() };
    ee.current = C, qe({ chatId: a, replyId: v.id }), D(_e ? `${_e.name} is replying` : "Replying"), G(a);
    const q = it(I).filter((x) => x.id !== v.id), Pt = () => le(f.current.find((x) => x.id === a)?.thread ?? null, v.id), tt = (x) => fe(a, (F) => lt(F, v.id, x)), Le = (x) => {
      tt(x), L.current.report(a);
    }, { signal: we } = C.controller;
    (async () => {
      try {
        for await (const x of e(q, { signal: we, model: _e, replyId: v.id })) {
          if (we.aborted) return;
          if (x.type === "tool" && x.tool.status === "approval" && Pt()?.tools?.find(($e) => $e.id === x.tool.id)?.status !== "approval" && D(`Approval needed: ${x.tool.label}`), x.type === "error") {
            Le((F) => ot(F, x, oe(C))), D(`Reply failed: ${x.message}`);
            return;
          }
          tt((F) => ot(F, x, oe(C)));
        }
        we.aborted || Le((x) => Ys(x, oe(C)));
      } catch (x) {
        if (we.aborted) return;
        const F = x instanceof Error ? x.message : String(x);
        Le(($e) => Tt($e, F, oe(C))), D(`Reply failed: ${F}`);
      }
    })();
  }, Se = (a, m) => Ne(f.current.find((v) => v.id === a)?.thread ?? null).find((v) => v.turn.id === m), Ht = (a, m = []) => {
    const v = { id: ie("user"), role: "user", content: a, ...m.length ? { attachments: m } : {} };
    ve(E, (I, C) => He(I, It(v, C)));
  }, Qe = (a, m) => {
    if (a === E) return;
    const v = P.position();
    pe(
      (I) => I.flatMap((C) => C.id !== E ? [C] : C.thread || C.id === Y ? [{ ...C, scroll: v }] : [])
    ), Te(null), D(m), Pe.current = a, G(a), z ? Ke(a) : (Ue(!0), window.setTimeout(() => {
      Ke(a), Ue(!1);
    }, 100));
  }, Xe = {
    modelOf: (a) => t?.find((m) => m.id === a),
    report: G,
    copy: async (a, m) => {
      try {
        return await navigator.clipboard.writeText(a), D(`${m} copied`), !0;
      } catch {
        return D(`Couldn't copy the ${m.toLowerCase()}`), !1;
      }
    },
    retry: (a) => {
      const m = Se(E, a);
      if (!m) return;
      const v = { ...m.version.user, id: ie("user") };
      ve(E, (I, C) => ct(I, a, v, C));
    },
    edit: (a, m) => {
      const v = Se(E, a);
      if (!v) return;
      const I = { ...v.version.user, id: ie("user"), content: m };
      ve(E, (C, q) => ct(C, a, I, q)), Ie.current?.focus();
    },
    setEditing: Te,
    switchVersion: (a, m) => {
      const v = Se(E, a);
      v && (fe(E, (I) => ro(I, a, m)), D(`Version ${m + 1} of ${v.turn.versions.length}`), G(E));
    },
    rate: (a, m) => {
      Dt((v) => ({ ...v, [a.id]: m })), w?.(a, m), D(m === "up" ? "Marked as a good response" : m === "down" ? "Marked as a bad response" : "Rating cleared");
    },
    approve: (a, m) => S?.(a, m),
    deny: (a, m) => $?.(a, m),
    send: Ht,
    stop: Re,
    openChat: (a) => {
      const m = f.current.find((v) => v.id === a);
      m && Qe(a, `Opened ${Ee(m)}`);
    },
    newChat: () => {
      if (M?.(), c || Re(), !te.thread) {
        G(E), Ie.current?.focus();
        return;
      }
      const a = { id: ie("chat"), group: c?.[0]?.group, thread: null, scroll: null };
      pe((m) => [a, ...m]), Qe(a.id, "New chat");
    },
    answerTrailing: (a) => ve(Y, (m, v) => no(m, a, v)),
    pickModel: (a) => {
      const m = t?.find((v) => v.id === a);
      !m || m.id === ge || (n === void 0 && At(a), y?.(m), D(`Model: ${m.name}`));
    }
  }, L = T(Xe);
  ue(() => {
    L.current = Xe, se.current = re;
  });
  const U = J(
    () => ({
      modelOf: (a) => L.current.modelOf(a),
      copy: (a, m) => L.current.copy(a, m),
      retry: (a) => L.current.retry(a),
      edit: (a, m) => L.current.edit(a, m),
      setEditing: (a) => L.current.setEditing(a),
      switchVersion: (a, m) => L.current.switchVersion(a, m),
      rate: (a, m) => L.current.rate(a, m),
      approve: (a, m) => L.current.approve(a, m),
      deny: (a, m) => L.current.deny(a, m),
      send: (a, m) => L.current.send(a, m),
      stop: () => L.current.stop(),
      openChat: (a) => L.current.openChat(a),
      newChat: () => L.current.newChat(),
      pickModel: (a) => L.current.pickModel(a)
    }),
    []
  );
  ue(() => {
    P.place(f.current.find((a) => a.id === E)?.scroll ?? null);
  }, [E, P.place]), j(() => {
    const a = Ve.current;
    if (!a) return;
    const m = new IntersectionObserver(
      ([v]) => {
        if (!v.isIntersecting) return;
        m.disconnect();
        const I = f.current.find((q) => q.id === Y), C = Ne(I?.thread ?? null).at(-1);
        C && !C.version.reply && L.current.answerTrailing(C.version.id);
      },
      { threshold: 0.2 }
    );
    return m.observe(a), () => m.disconnect();
  }, []), j(() => () => ee.current?.controller.abort(), []);
  const jt = J(
    () => K.filter((a) => a.thread).map((a) => ({ id: a.id, title: Ee(a), group: a.group })),
    [K]
  ), Me = Ne(te.thread), Ze = w != null, et = S != null && $ != null, Kt = J(() => ({ rateable: Ze, approvable: et, renderMeta: _ }), [Ze, et, _]);
  return /* @__PURE__ */ r(kt, { value: U, children: /* @__PURE__ */ r(ce.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ N("section", { ref: Ve, "aria-label": "AI chat", className: O(o.root, A), "data-fill": W || void 0, children: [
    /* @__PURE__ */ r(
      Vs,
      {
        title: Ee(te),
        chats: c ? jt : null,
        openId: te.id,
        modelPicker: l,
        model: _e,
        models: t,
        onOpenChat: U.openChat,
        onNewChat: U.newChat,
        onModel: U.pickModel
      }
    ),
    /* @__PURE__ */ N("div", { className: o.body, children: [
      /* @__PURE__ */ r("div", { ref: zt, className: o.scroller, children: /* @__PURE__ */ r("div", { ref: Ye, className: o.content, children: /* @__PURE__ */ r("div", { className: o.pane, "data-leaving": Lt || void 0, children: Me.length ? /* @__PURE__ */ r("div", { className: o.thread, children: Me.map(({ turn: a, version: m }, v) => /* @__PURE__ */ r(
        xo,
        {
          turnId: a.id,
          versionId: m.id,
          active: a.active,
          count: a.versions.length,
          user: m.user,
          reply: m.reply,
          index: v,
          last: v === Me.length - 1,
          reveal: re && m.reply?.id === re.id ? re : null,
          feedback: m.reply ? Et[m.reply.id] ?? null : null,
          editing: Bt === a.id,
          options: Kt
        },
        a.id
      )) }) : /* @__PURE__ */ N("div", { className: o.empty, children: [
        /* @__PURE__ */ r("h2", { className: o.greeting, children: p }),
        h?.length ? /* @__PURE__ */ r("div", { className: o.suggestions, children: h.slice(0, 3).map((a) => /* @__PURE__ */ N(
          "button",
          {
            type: "button",
            className: o.suggestion,
            onClick: () => {
              a.onSelect && dn(a.onSelect), U.send(a.prompt ?? a.label, []);
            },
            children: [
              a.icon != null && /* @__PURE__ */ r("span", { className: o.suggestionIcon, children: a.icon }),
              a.label
            ]
          },
          a.label
        )) }) : null
      ] }) }, te.id) }) }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          className: o.jump,
          "data-visible": P.away || void 0,
          inert: !P.away || void 0,
          "aria-label": "Jump to latest",
          onClick: P.stick,
          children: /* @__PURE__ */ r(an, { size: 16, strokeWidth: 2, "aria-hidden": !0 })
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: o.dock, children: /* @__PURE__ */ r(
      Ks,
      {
        placeholder: u,
        busy: Z != null,
        onSend: U.send,
        onStop: U.stop,
        onAttach: k,
        accept: g,
        announce: D,
        fieldRef: Ie
      }
    ) }),
    /* @__PURE__ */ r("p", { role: "status", className: o.srOnly, children: Wt })
  ] }) }) });
}
export {
  Po as AiChat
};
