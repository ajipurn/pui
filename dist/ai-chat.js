import "./ai-chat.css";
import "./pui-foundation.css";
import { jsx as r, jsxs as N, Fragment as ht } from "react/jsx-runtime";
import * as ce from "@radix-ui/react-tooltip";
import { Check as Ut, Copy as qt, FileText as Vt, LoaderCircle as mt, CircleAlert as We, X as Gt, Paperclip as Yt, Square as Jt, ArrowUp as Qt, ChevronDown as pt, SquarePen as ft, Pencil as Xt, ChevronRight as gt, ShieldQuestion as Zt, Wrench as en, ChevronLeft as tn, RotateCcw as nn, ThumbsUp as rn, ThumbsDown as sn, Clock as on, ArrowDown as an } from "lucide-react";
/* empty css                               */
import { createContext as cn, useContext as ln, useState as R, useRef as T, useEffect as j, useLayoutEffect as de, useCallback as B, memo as ye, useMemo as J, Fragment as nt, useId as _t } from "react";
import { flushSync as un } from "react-dom";
import { o as dn } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as hn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as mn } from "@ui-sdk/core";
import { S as Ce } from "./chunks/swap-HkFMuNJ0.js";
import { Tooltip as pn } from "./tooltip.js";
import { DropdownMenu as kt } from "./dropdown-menu.js";
import { Button as he } from "./button.js";
import { T as vt } from "./chunks/text-shimmer-2YCom34d.js";
import { usePuiPortalProps as fn } from "./theme.js";
const gn = "_root_cugkm_3", _n = "_srOnly_cugkm_39", kn = "_chip_cugkm_51", vn = "_headerButton_cugkm_52", wn = "_action_cugkm_53", Nn = "_thought_cugkm_54", bn = "_toolChip_cugkm_55", yn = "_labelButton_cugkm_56", Cn = "_roundButton_cugkm_57", xn = "_suggestion_cugkm_58", Tn = "_attachmentRemove_cugkm_59", In = "_jump_cugkm_60", Rn = "_send_cugkm_61", Sn = "_header_cugkm_52", Mn = "_spacer_cugkm_129", Ln = "_title_cugkm_154", $n = "_chipChevron_cugkm_164", An = "_titleSlot_cugkm_173", En = "_titleText_cugkm_176", Dn = "_chipMark_cugkm_182", Bn = "_replyMark_cugkm_189", Wn = "_sourceMark_cugkm_190", zn = "_toolMark_cugkm_191", On = "_suggestionIcon_cugkm_192", Fn = "_menu_cugkm_205", Hn = "_swap_cugkm_211", jn = "_swapItem_cugkm_218", Kn = "_glyph_cugkm_244", Pn = "_glyphItem_cugkm_249", Un = "_body_cugkm_275", qn = "_scroller_cugkm_282", Vn = "_content_cugkm_290", Gn = "_pane_cugkm_296", Yn = "_thread_cugkm_313", Jn = "_turn_cugkm_324", Qn = "_turnBody_cugkm_328", Xn = "_userRow_cugkm_343", Zn = "_userLine_cugkm_349", er = "_userActions_cugkm_356", tr = "_bubble_cugkm_361", nr = "_bubbleText_cugkm_369", rr = "_sentAttachments_cugkm_374", sr = "_attachments_cugkm_375", or = "_sentImage_cugkm_388", ar = "_editCard_cugkm_400", ir = "_editActions_cugkm_416", cr = "_reply_cugkm_189", lr = "_replyHead_cugkm_431", ur = "_markDot_cugkm_455", dr = "_thoughtStatic_cugkm_463", hr = "_thoughtLabel_cugkm_474", mr = "_thoughtChevron_cugkm_477", pr = "_statusLine_cugkm_486", fr = "_fold_cugkm_502", gr = "_statusIcon_cugkm_506", _r = "_reasoningText_cugkm_510", kr = "_foldInner_cugkm_531", vr = "_tools_cugkm_538", wr = "_tool_cugkm_55", Nr = "_toolIcon_cugkm_567", br = "_toolName_cugkm_571", yr = "_toolError_cugkm_574", Cr = "_toolWaiting_cugkm_577", xr = "_toolRow_cugkm_581", Tr = "_approval_cugkm_588", Ir = "_toolMarks_cugkm_597", Rr = "_toolSummary_cugkm_607", Sr = "_spinner_cugkm_613", Mr = "_toolDetail_cugkm_621", Lr = "_sourceList_cugkm_627", $r = "_sourceRow_cugkm_635", Ar = "_sourceRowIndex_cugkm_653", Er = "_sourceRowTitle_cugkm_660", Dr = "_sourceRowDomain_cugkm_666", Br = "_io_cugkm_672", Wr = "_ioLabel_cugkm_676", zr = "_ioPre_cugkm_681", Or = "_markdown_cugkm_695", Fr = "_paragraph_cugkm_702", Hr = "_heading_cugkm_703", jr = "_list_cugkm_704", Kr = "_strong_cugkm_724", Pr = "_inlineCode_cugkm_727", Ur = "_chunk_cugkm_738", qr = "_cites_cugkm_747", Vr = "_cite_cugkm_747", Gr = "_sourceCard_cugkm_776 _surface_1a7cq_2", Yr = "_sourceHead_cugkm_794", Jr = "_sourceDomain_cugkm_807", Qr = "_sourceIndex_cugkm_813", Xr = "_sourceTitle_cugkm_817", Zr = "_sourceSnippet_cugkm_820", es = "_codeBlock_cugkm_826", ts = "_codeHead_cugkm_833", ns = "_codeLang_cugkm_842", rs = "_codePre_cugkm_853", ss = "_tokKeyword_cugkm_861", os = "_tokNumber_cugkm_864", as = "_tokString_cugkm_867", is = "_tokComment_cugkm_870", cs = "_error_cugkm_875", ls = "_errorIcon_cugkm_886", us = "_errorText_cugkm_890", ds = "_errorTitle_cugkm_895", hs = "_errorMessage_cugkm_898", ms = "_stopped_cugkm_901", ps = "_actions_cugkm_909", fs = "_meta_cugkm_920", gs = "_actionGroup_cugkm_940", _s = "_versions_cugkm_957", ks = "_versionCount_cugkm_961", vs = "_hoverable_cugkm_969", ws = "_empty_cugkm_987", Ns = "_greeting_cugkm_996", bs = "_suggestions_cugkm_1004", ys = "_dock_cugkm_1056", Cs = "_composer_cugkm_1063", xs = "_attachment_cugkm_59", Ts = "_attachmentThumb_cugkm_1099", Is = "_attachmentLead_cugkm_1107", Rs = "_attachmentBusy_cugkm_1126", Ss = "_attachmentError_cugkm_1129", Ms = "_attachmentIcon_cugkm_1132", Ls = "_attachmentName_cugkm_1136", $s = "_attachmentSize_cugkm_1142", As = "_composerRow_cugkm_1154", Es = "_field_cugkm_1168", Ds = "_input_cugkm_1174", Bs = "_editField_cugkm_1206", Ws = "_modelName_cugkm_1258", o = {
  root: gn,
  srOnly: _n,
  chip: kn,
  headerButton: vn,
  action: wn,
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
  markDot: ur,
  thoughtStatic: dr,
  thoughtLabel: hr,
  thoughtChevron: mr,
  statusLine: pr,
  fold: fr,
  statusIcon: gr,
  reasoningText: _r,
  foldInner: kr,
  tools: vr,
  tool: wr,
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
  errorText: us,
  errorTitle: ds,
  errorMessage: hs,
  stopped: ms,
  actions: ps,
  meta: fs,
  actionGroup: gs,
  versions: _s,
  versionCount: ks,
  hoverable: vs,
  empty: ws,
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
}, O = (...e) => e.filter(Boolean).join(" "), wt = cn(null);
function Q() {
  const e = ln(wt);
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
  const { copy: l } = Q(), [i, u] = R(!1), c = T(0);
  j(() => () => clearTimeout(c.current), []);
  const h = async () => {
    await l(e, t) && (u(!0), clearTimeout(c.current), c.current = window.setTimeout(() => u(!1), 1600));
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
  de(() => {
    i.current = s;
  });
  const u = T(!0);
  j(() => (u.current = !0, () => {
    u.current = !1;
    for (const d of i.current) d.preview && URL.revokeObjectURL(d.preview);
  }), []);
  const c = B(
    (d) => {
      const w = d.filter((v) => rt(v, e)), g = d.filter((v) => !rt(v, e));
      if (g.length && n(`Can't attach ${Ae(g)}: this chat doesn't accept that file type`), !w.length) return;
      const b = w.map((v) => ({
        key: st(),
        status: t ? "uploading" : "ready",
        file: { name: v.name, size: v.size, ...v.type ? { type: v.type } : {} },
        preview: Oe(v) ? URL.createObjectURL(v) : void 0
      }));
      if (l((v) => [...v, ...b]), !t) {
        g.length || n(`Attached ${Ae(w)}`);
        return;
      }
      const _ = new Set(b.map((v) => v.key));
      t(w).then(
        (v) => {
          if (u.current) {
            for (const y of b.slice(v.length)) y.preview && URL.revokeObjectURL(y.preview);
            l((y) => {
              const M = new Set(y.filter((A) => _.has(A.key)).map((A) => A.key)), S = v.flatMap(
                (A, z) => b[z] && !M.has(b[z].key) ? [] : [{ key: b[z]?.key ?? st(), status: "ready", file: A, preview: b[z]?.preview }]
              ), $ = y.findIndex((A) => _.has(A.key)), W = y.filter((A) => !_.has(A.key));
              return $ >= 0 && W.splice($, 0, ...S), W;
            }), n(`Attached ${v.map((y) => y.name).join(", ")}`);
          }
        },
        (v) => {
          if (!u.current) return;
          const y = v instanceof Error ? v.message : String(v ?? "Upload failed");
          l((M) => M.map((S) => _.has(S.key) ? { ...S, status: "failed", error: y } : S)), n(`Couldn't upload ${Ae(w)}: ${y}`);
        }
      );
    },
    [e, t, n]
  ), h = B((d) => {
    const w = i.current.find((g) => g.key === d);
    w?.preview && URL.revokeObjectURL(w.preview), l((g) => g.filter((b) => b.key !== d));
  }, []), p = B(() => {
    for (const d of i.current) d.preview && URL.revokeObjectURL(d.preview);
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
  const i = Os(e.size), [u, c] = R(!1), h = n !== "failed" && !u ? t : void 0;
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
function bt({ value: e, onChange: t, label: n, placeholder: s, onKeyDown: l, fieldRef: i, className: u }) {
  return /* @__PURE__ */ r("div", { className: O(o.field, u), "data-value": e, children: /* @__PURE__ */ r(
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
const yt = (e) => e.key === "Enter" && !e.shiftKey && !mn(e), we = (e) => e.dataTransfer.types.includes("Files"), Ks = ye(function({ placeholder: t, busy: n, onSend: s, onStop: l, onAttach: i, accept: u, announce: c, fieldRef: h }) {
  const [p, d] = R(""), { drafts: w, add: g, remove: b, clear: _ } = Hs({ accept: u, onAttach: i, announce: c }), [v, y] = R(!1), M = T(0), S = T(null), $ = !!(p.trim() || w.length), W = w.some((f) => f.status === "uploading") ? "Wait for the upload to finish" : w.some((f) => f.status === "failed") ? "Remove the file that failed to upload" : null, A = $ && !W, z = () => {
    if ($) {
      if (W) return c(W);
      s(p.trim(), w.map((f) => f.file)), d(""), _();
    }
  };
  return /* @__PURE__ */ N(
    "form",
    {
      className: o.composer,
      "data-dropping": v || void 0,
      onSubmit: (f) => {
        f.preventDefault(), n && !$ ? l() : z();
      },
      onPaste: (f) => {
        const K = [...f.clipboardData.files];
        K.length && (f.preventDefault(), g(K));
      },
      onDragEnter: (f) => {
        we(f) && (f.preventDefault(), M.current++, y(!0));
      },
      onDragOver: (f) => {
        we(f) && (f.preventDefault(), f.dataTransfer.dropEffect = "copy");
      },
      onDragLeave: (f) => {
        !we(f) || --M.current > 0 || (M.current = 0, y(!1));
      },
      onDrop: (f) => {
        we(f) && (f.preventDefault(), M.current = 0, y(!1), g([...f.dataTransfer.files]));
      },
      children: [
        /* @__PURE__ */ r(xe, { open: w.length > 0, children: /* @__PURE__ */ r("ul", { className: o.attachments, "aria-label": "Attachments", children: w.map((f) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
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
              accept: u,
              onChange: (f) => {
                g([...f.target.files ?? []]), f.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ r(
            bt,
            {
              value: p,
              onChange: d,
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
  de(() => {
    i.current.reduced = n;
  }, [n]);
  const u = B(() => {
    const d = i.current;
    if (d.raf) return;
    const w = () => {
      d.raf = 0;
      const g = e.current;
      if (!g || !d.stuck) return;
      const b = g.scrollHeight - g.clientHeight, _ = b - g.scrollTop;
      if (_ <= 1 || d.reduced) {
        g.scrollTop = b, d.top = g.scrollTop;
        return;
      }
      g.scrollTop += Math.max(1, _ * 0.22), d.top = g.scrollTop, d.raf = requestAnimationFrame(w);
    };
    d.raf = requestAnimationFrame(w);
  }, [e]);
  j(() => {
    const d = e.current, w = t.current;
    if (!d || !w) return;
    const g = i.current, b = () => d.scrollHeight - d.clientHeight - d.scrollTop, _ = () => {
      d.style.setProperty("--chat-viewport", `${d.clientHeight}px`), g.stuck ? u() : l(b() > 48);
    }, v = () => {
      const S = b();
      d.scrollTop < g.top - 2 && (g.stuck = !1), S < 2 && (g.stuck = !0), g.top = d.scrollTop, l(!g.stuck && S > 48);
    }, y = (S) => {
      S.deltaY < 0 && d.scrollHeight > d.clientHeight && (g.stuck = !1);
    }, M = new ResizeObserver(_);
    return M.observe(d), M.observe(w), d.addEventListener("scroll", v, { passive: !0 }), d.addEventListener("wheel", y, { passive: !0 }), () => {
      M.disconnect(), d.removeEventListener("scroll", v), d.removeEventListener("wheel", y), cancelAnimationFrame(g.raf), g.raf = 0;
    };
  }, [e, t, u]);
  const c = B(() => {
    i.current.stuck = !0, l(!1), u();
  }, [u]), h = B(
    (d) => {
      const w = e.current, g = i.current;
      w && (cancelAnimationFrame(g.raf), g.raf = 0, g.stuck = d == null, w.scrollTop = d ?? w.scrollHeight, g.top = w.scrollTop, l(d != null && w.scrollHeight - w.clientHeight - w.scrollTop > 48));
    },
    [e]
  ), p = B(() => i.current.stuck ? null : e.current?.scrollTop ?? null, [e]);
  return { away: s, stick: c, place: h, position: p };
}
const Us = /* @__PURE__ */ r(ft, { size: 16, strokeWidth: 1.8, "aria-hidden": !0 });
function qs(e, t, n, s) {
  const l = [{ label: "New chat", icon: Us, onSelect: s }], i = /* @__PURE__ */ new Map();
  for (const u of e) i.set(u.group ?? "", [...i.get(u.group ?? "") ?? [], u]);
  for (const [u, c] of i)
    u && l.push({ type: "label", label: u, separatorBefore: !0 }), c.forEach(
      (h, p) => l.push({ label: h.title, current: h.id === t, onSelect: () => n(h.id), separatorBefore: !u && p === 0 })
    );
  return l;
}
const Vs = ye(function({ title: t, chats: n, openId: s, modelPicker: l, model: i, models: u, onOpenChat: c, onNewChat: h, onModel: p }) {
  const d = /* @__PURE__ */ r(X, { swapKey: t, className: o.titleSlot, children: /* @__PURE__ */ r("span", { className: o.titleText, children: t }) });
  return /* @__PURE__ */ N("header", { className: o.header, children: [
    n ? /* @__PURE__ */ r(
      kt,
      {
        align: "start",
        contentClassName: o.menu,
        items: qs(n, s, c, h),
        trigger: /* @__PURE__ */ N("button", { type: "button", className: o.chip, "data-kind": "title", "aria-label": `Chats, current: ${t}`, children: [
          d,
          /* @__PURE__ */ r(pt, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.chipChevron })
        ] })
      }
    ) : /* @__PURE__ */ r("span", { className: o.title, children: d }),
    /* @__PURE__ */ r("span", { className: o.spacer }),
    l ?? (i && u?.length ? /* @__PURE__ */ r(Gs, { model: i, models: u, onModel: p }) : null),
    /* @__PURE__ */ r(H, { label: "New chat", className: o.headerButton, onClick: h, children: /* @__PURE__ */ r(ft, { size: 18, strokeWidth: 1.8, "aria-hidden": !0 }) })
  ] });
});
function Gs({ model: e, models: t, onModel: n }) {
  return /* @__PURE__ */ r(
    kt,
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
      return { ...e, tools: l < 0 ? [...s, t.tool] : s.map((i, u) => u === l ? { ...i, ...t.tool } : i) };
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
  for (let u = 0; u < n; ) {
    let c = l;
    for (; c < e.length && De(e[c]); ) c++;
    if (c >= e.length) break;
    const h = Qs(e, c, s);
    if (h === null) break;
    let p = h;
    for (; p < e.length && De(e[p]); ) p++;
    l = p, !Xs(e, c, h) && (u++, i = p);
  }
  return i;
}
const ae = 34, eo = 240;
function to(e, t) {
  const [n, s] = R(null), l = T(e), i = T(t);
  de(() => {
    l.current = e, i.current = t;
  });
  const u = T({ reveal: null, raf: 0, timer: 0, last: 0, debt: 0, words: 3 }), c = e?.id, h = e?.content.length ?? 0, p = e?.final ?? !0;
  return j(() => {
    const d = u.current;
    return c && d.reveal?.id !== c && (d.reveal = { id: c, shown: 0, cuts: [0], live: !0 }, Object.assign(d, { last: 0, debt: 0, words: 3 }), s(d.reveal)), () => {
      cancelAnimationFrame(d.raf), clearTimeout(d.timer), d.raf = 0, d.timer = 0;
    };
  }, [c]), j(() => {
    const d = u.current;
    if (!c || d.reveal?.id !== c || !d.reveal.live || d.raf || d.timer) return;
    const w = (b) => {
      d.reveal = b, s(b);
    }, g = (b) => {
      d.raf = 0;
      const _ = l.current, v = d.reveal;
      if (!_ || !v || _.id !== v.id) return;
      d.debt = Math.min(d.debt + (d.last ? b - d.last : ae), ae * 2), d.last = b;
      let y = v.shown;
      const M = [...v.cuts];
      let S = !1;
      for (; d.debt >= ae; ) {
        d.debt -= ae;
        const $ = Zs(_.content, y, d.words, _.final) ?? (_.final && y < _.content.length ? _.content.length : null);
        if ($ === null) {
          d.debt += ae, S = !0;
          break;
        }
        d.words = d.words === 3 ? 4 : 3, y = $, M.push($);
      }
      y !== v.shown && w({ ...v, shown: y, cuts: M }), y < _.content.length && !S ? d.raf = requestAnimationFrame(g) : _.final && y >= _.content.length && (d.timer = window.setTimeout(() => {
        d.timer = 0, d.reveal?.id === v.id && (w({ ...d.reveal, live: !1 }), i.current(v.id));
      }, eo));
    };
    d.raf = requestAnimationFrame(g);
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
    const l = s.versions.findIndex((u) => u.reply?.id === t);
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
    const u = me(i.next, t);
    return u === i.next ? i : (s = !0, { ...i, next: u });
  });
  return s ? { ...e, versions: l } : e;
}
function ue(e, t, n, s = !1) {
  const l = [];
  let i = t;
  const u = (c) => {
    c > i && l.push({ kind: "text", at: i, text: e.slice(i, c) });
  };
  for (let c = t; c < n; ) {
    if (e.startsWith("**", c)) {
      const h = e.indexOf("**", c + 2), p = h >= 0 && h + 2 <= n;
      if (p || s && c + 2 < n) {
        const d = p ? h : n;
        u(c), l.push({ kind: "strong", at: c, children: ue(e, c + 2, d, s) }), c = i = Math.min(n, d + 2);
        continue;
      }
    } else if (e[c] === "`") {
      const h = e.indexOf("`", c + 1);
      if (h > c + 1 && h < n) {
        u(c), l.push({ kind: "code", at: c, text: e.slice(c + 1, h) }), c = i = h + 1;
        continue;
      }
    } else if (e[c] === "[") {
      const h = /^\[(\d{1,2})\]/.exec(e.slice(c, Math.min(n, c + 4)));
      if (h) {
        u(c), l.push({ kind: "cite", at: c, n: Number(h[1]) }), c = i = c + h[0].length;
        continue;
      }
    }
    c++;
  }
  return u(n), l.filter((c, h) => !(c.kind === "text" && !c.text.trim() && l[h - 1]?.kind === "cite" && l[h + 1]?.kind === "cite"));
}
const ut = /^\s*(```|~~~)\s*([\w+-]*)\s*$/, so = /^\s*([-*+]|(\d{1,3})[.)])\s+/, oo = /^#{1,4}\s+/;
function ao(e, t = !1) {
  const n = [];
  let s = 0;
  for (const h of e.split(`
`))
    n.push({ at: s, text: h }), s += h.length + 1;
  const l = [];
  let i = null, u = null;
  const c = () => {
    if (i && l.push({ kind: "paragraph", at: i.at, inlines: ue(e, i.at, i.end, t) }), u) {
      const h = u.items.filter((p) => p.end > p.at).map((p) => ({ at: p.at, inlines: ue(e, p.at, p.end, t) }));
      h.length && l.push({ kind: "list", at: u.at, ordered: u.ordered, start: u.start, items: h });
    }
    i = u = null;
  };
  for (let h = 0; h < n.length; h++) {
    const { at: p, text: d } = n[h], w = ut.exec(d);
    if (w) {
      c();
      let _ = h + 1;
      for (; _ < n.length && !ut.test(n[_].text); ) _++;
      const v = n.slice(h + 1, _).map((y) => y.text).join(`
`);
      v.trim() && l.push({ kind: "code", at: p, lang: w[2], code: v, codeAt: n[h + 1].at }), h = _;
      continue;
    }
    if (!d.trim()) {
      c();
      continue;
    }
    const g = oo.exec(d);
    if (g) {
      c(), l.push({ kind: "heading", at: p, inlines: ue(e, p + g[0].length, p + d.length, t) });
      continue;
    }
    const b = so.exec(d);
    if (b) {
      const _ = b[2] != null;
      (i || u && u.ordered !== _) && c(), u ??= { at: p, ordered: _, start: _ ? Number(b[2]) : 1, items: [] }, u.items.push({ at: p + b[0].length, end: p + d.length });
      continue;
    }
    u ? u.items[u.items.length - 1].end = p + d.length : i ? i.end = p + d.length : i = { at: p, end: p + d.length };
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
  const u = [];
  for (let c = e, h = l; c < s; h++) {
    const p = h < n.length && n[h] < s ? n[h] : s;
    u.push(
      /* @__PURE__ */ r("span", { className: o.chunk, children: t.slice(c - e, p - e) }, c)
    ), c = p;
  }
  return u;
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
    const u = [];
    for (; e[l]?.kind === "cite"; l++) u.push(e[l]);
    l--, s.push(
      /* @__PURE__ */ r("span", { className: o.cites, children: u.map((c) => /* @__PURE__ */ r("span", { className: n ? o.chunk : void 0, children: /* @__PURE__ */ r(io, { n: c.n, source: t?.[c.n - 1] }) }, c.at)) }, i.at)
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
const dt = {
  sql: new Set(
    "add alter and as asc begin between by case check column commit constraint create default delete desc distinct drop else end exists foreign from group having if in index insert into is join key left limit not null on or order primary references returning right rollback select set table text then transaction union unique update using valid validate values when where with integer bigint boolean timestamp varchar concurrently lock_timeout".split(" ")
  ),
  js: new Set(
    "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof interface let new null of return static super switch this throw true try type typeof undefined var void while yield".split(" ")
  )
}, lo = (e) => /^(sql|psql|postgres(ql)?)$/i.test(e) ? dt.sql : /^(js|jsx|ts|tsx|javascript|typescript)$/i.test(e) ? dt.js : null, uo = /(--[^\n]*|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\$\d+|\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_]\w*)/g, ho = { keyword: o.tokKeyword, string: o.tokString, number: o.tokNumber, comment: o.tokComment };
function mo(e, t, n) {
  const s = lo(n);
  if (!s) return [{ at: t, text: e }];
  const l = [];
  let i = 0;
  for (const u of e.matchAll(uo)) {
    const c = u[1] ? "comment" : u[2] ? "string" : u[3] ? "number" : s.has(u[4].toLowerCase()) ? "keyword" : void 0;
    c && (u.index > i && l.push({ at: t + i, text: e.slice(i, u.index) }), l.push({ at: t + u.index, text: u[0], tone: c }), i = u.index + u[0].length);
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
        const u = i.ordered ? "ol" : "ul";
        return /* @__PURE__ */ r(u, { className: o.list, start: i.ordered && i.start !== 1 ? i.start : void 0, children: i.items.map((c) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(be, { nodes: c.inlines, sources: n, cuts: s }) }, c.at)) }, i.at);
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
  const u = () => {
    s.trim() && n(s.trim());
  };
  return /* @__PURE__ */ N(
    "form",
    {
      className: o.editCard,
      onSubmit: (c) => {
        c.preventDefault(), u();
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
              c.key === "Escape" ? (c.preventDefault(), c.stopPropagation(), t()) : yt(c) && (c.preventDefault(), u());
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
function ko({ turnId: e, message: t, editing: n }) {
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
      onSend: (u) => s.edit(e, u)
    }
  ) }) : /* @__PURE__ */ N("div", { className: o.userRow, children: [
    t.attachments?.length ? /* @__PURE__ */ r("ul", { className: o.sentAttachments, "aria-label": "Attachments", children: t.attachments.map((u, c) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(js, { file: u }) }, u.id ?? `${u.name}-${c}`)) }) : null,
    /* @__PURE__ */ N("div", { className: o.userLine, children: [
      /* @__PURE__ */ N("div", { className: O(o.userActions, o.hoverable), children: [
        /* @__PURE__ */ r(ze, { text: t.content, what: "Message" }),
        /* @__PURE__ */ r(H, { label: "Edit", ref: l, onClick: () => s.setEditing(e), children: /* @__PURE__ */ r(Xt, { size: 15, strokeWidth: 1.8, "aria-hidden": !0 }) })
      ] }),
      /* @__PURE__ */ r("div", { className: o.bubble, children: /* @__PURE__ */ r("p", { className: o.bubbleText, children: /* @__PURE__ */ r(St, { nodes: ue(t.content, 0, t.content.length) }) }) })
    ] })
  ] });
}
function vo({ tool: e, reply: t }) {
  const n = Q(), [s, l] = R(null), i = (u) => {
    s || (l(u), u === "approve" ? n.approve(e, t) : n.deny(e, t));
  };
  return /* @__PURE__ */ N("span", { role: "group", "aria-label": `Approve ${e.label}?`, className: o.approval, children: [
    /* @__PURE__ */ r(he, { size: "xs", loading: s === "approve", "aria-disabled": s ? !0 : void 0, onClick: () => i("approve"), children: "Approve" }),
    /* @__PURE__ */ r(he, { size: "xs", variant: "secondary", loading: s === "deny", "aria-disabled": s ? !0 : void 0, onClick: () => i("deny"), children: "Deny" })
  ] });
}
function wo({ tool: e, reply: t, approvable: n }) {
  const [s, l] = R(!1), i = _t(), u = e.status === "running", c = e.status === "approval", h = u || c ? e.label : e.doneLabel ?? e.label, p = [...new Map((e.sources ?? []).filter((_) => _.mark != null).map((_) => [_.domain ?? _.url, _])).values()].slice(0, 3), d = !!(e.sources?.length || e.input || e.output), w = /* @__PURE__ */ N(ht, { children: [
    /* @__PURE__ */ r(Ce, { swapKey: e.status, className: O(o.glyph, o.toolIcon), itemClassName: o.glyphItem, children: u ? /* @__PURE__ */ r(mt, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.spinner }) : c ? /* @__PURE__ */ r(Zt, { size: 14, strokeWidth: 1.8, "aria-hidden": !0, className: o.toolWaiting }) : e.status === "error" ? /* @__PURE__ */ r(We, { size: 14, strokeWidth: 2, "aria-hidden": !0, className: o.toolError }) : e.icon ?? /* @__PURE__ */ r(en, { size: 14, strokeWidth: 1.8, "aria-hidden": !0 }) }),
    /* @__PURE__ */ r(X, { swapKey: h, className: o.toolName, children: u ? /* @__PURE__ */ r(vt, { display: "inline-block", children: h }) : h }),
    p.length > 0 && /* @__PURE__ */ r("span", { className: o.toolMarks, "aria-hidden": !0, children: p.map((_, v) => /* @__PURE__ */ r("span", { className: o.toolMark, children: _.mark }, v)) }),
    e.status === "error" && /* @__PURE__ */ r("span", { className: o.srOnly, children: ", failed" }),
    c ? /* @__PURE__ */ r("span", { className: o.toolSummary, children: "Awaiting approval" }) : e.summary && /* @__PURE__ */ r("span", { className: o.toolSummary, children: e.summary })
  ] }), g = d ? /* @__PURE__ */ r("button", { type: "button", className: o.toolChip, "aria-expanded": s, "aria-controls": i, onClick: () => l((_) => !_), children: w }) : /* @__PURE__ */ r("span", { className: o.toolChip, children: w }), b = c && n && V(t);
  return /* @__PURE__ */ N("div", { className: o.tool, children: [
    b ? /* @__PURE__ */ N("div", { className: o.toolRow, children: [
      g,
      /* @__PURE__ */ r(vo, { tool: e, reply: t })
    ] }) : g,
    d && /* @__PURE__ */ r(xe, { open: s, id: i, children: /* @__PURE__ */ N("div", { className: o.toolDetail, children: [
      e.sources?.length ? /* @__PURE__ */ r("ol", { className: o.sourceList, children: e.sources.map((_, v) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ N("a", { className: o.sourceRow, href: _.url, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ r("span", { className: o.sourceRowIndex, children: v + 1 }),
        _.mark != null && /* @__PURE__ */ r("span", { className: o.sourceMark, children: _.mark }),
        /* @__PURE__ */ r("span", { className: o.sourceRowTitle, children: _.title }),
        /* @__PURE__ */ r("span", { className: o.sourceRowDomain, children: Rt(_) })
      ] }) }, v)) }) : null,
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
  const { modelOf: t } = Q(), n = t(e.model), [s, l] = R(!1), i = _t(), u = e.status === "thinking" && e.thoughtFor == null, c = u ? "Thinking" : e.thoughtFor != null ? `Thought for ${go(e.thoughtFor)}` : e.reasoning ? "Reasoning" : null, h = c && /* @__PURE__ */ r(X, { swapKey: c, className: o.thoughtLabel, children: u ? /* @__PURE__ */ r(vt, { display: "inline-block", children: c }) : c });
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
  meta: u,
  versionsOnly: c
}) {
  const h = Q(), p = (d) => h.rate(s, l === d ? null : d);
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
    u != null && u !== !1 && /* @__PURE__ */ r("div", { className: o.meta, children: u })
  ] });
}
function Co({ turnId: e, active: t, count: n, reply: s, reveal: l, feedback: i, options: u }) {
  const c = Q(), h = l?.live ? l : null, p = h ? s.content.slice(0, h.shown) : s.content, d = !V(s) && !h, w = d ? u.renderMeta?.(s) : null, g = s.status === "error";
  return /* @__PURE__ */ N("div", { className: o.reply, children: [
    /* @__PURE__ */ r(bo, { reply: s }),
    s.tools?.length ? /* @__PURE__ */ r("div", { className: o.tools, children: s.tools.map((b) => /* @__PURE__ */ r(wo, { tool: b, reply: s, approvable: u.approvable }, b.id)) }) : null,
    p && /* @__PURE__ */ r(fo, { text: p, sources: s.sources, cuts: h ? h.cuts : null }),
    s.status === "error" && /* @__PURE__ */ N("div", { className: o.error, children: [
      /* @__PURE__ */ r(We, { size: 16, strokeWidth: 2, "aria-hidden": !0, className: o.errorIcon }),
      /* @__PURE__ */ N("div", { className: o.errorText, children: [
        /* @__PURE__ */ r("span", { className: o.errorTitle, children: "Reply failed" }),
        s.error && /* @__PURE__ */ r("span", { className: o.errorMessage, children: s.error })
      ] }),
      /* @__PURE__ */ r(he, { variant: "secondary", size: "xs", onClick: () => c.retry(e), children: "Retry" })
    ] }),
    s.status === "stopped" && d && /* @__PURE__ */ r("p", { className: o.stopped, children: "Stopped" }),
    d && (!g || n > 1 || w != null && w !== !1) && /* @__PURE__ */ r(
      yo,
      {
        turnId: e,
        active: t,
        count: n,
        reply: s,
        feedback: i,
        rateable: u.rateable,
        meta: w,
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
  reply: u,
  index: c,
  last: h,
  reveal: p,
  feedback: d,
  editing: w,
  options: g
}) {
  const b = V(u) || !!p?.live;
  return /* @__PURE__ */ r("article", { className: o.turn, "aria-label": `Message ${c + 1}`, "aria-busy": b || void 0, "data-last": h || void 0, children: /* @__PURE__ */ N("div", { className: o.turnBody, children: [
    /* @__PURE__ */ r(ko, { turnId: t, message: i, editing: w }),
    u && /* @__PURE__ */ r(Co, { turnId: t, active: s, count: l, reply: u, reveal: p, feedback: d, options: g })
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
  title: u,
  history: c,
  suggestions: h,
  greeting: p = "What are we working on?",
  placeholder: d = "Ask anything",
  onAttach: w,
  accept: g,
  onMessagesChange: b,
  renderMeta: _,
  onFeedback: v,
  onModelChange: y,
  onNewChat: M,
  onApprove: S,
  onDeny: $,
  fill: W,
  className: A
}) {
  const z = hn(), f = T(null);
  f.current ??= [
    { id: Y, title: u, group: c?.[0]?.group, thread: at(i ?? []), scroll: null },
    ...(c ?? []).map((a) => ({ id: a.id, title: a.title, group: a.group, thread: at(a.messages), scroll: null }))
  ];
  const [K, Mt] = R(f.current), pe = B((a) => {
    f.current = a(f.current), Mt(f.current);
  }, []), fe = B(
    (a, m) => pe((k) => k.map((I) => I.id === a ? { ...I, thread: m(I.thread) } : I)),
    [pe]
  ), [E, Ke] = R(Y), Pe = T(Y), [Lt, Ue] = R(!1), [$t, At] = R(s ?? t?.[0]?.id), ge = n ?? $t, _e = t?.find((a) => a.id === ge), [Et, Dt] = R({}), [Bt, Te] = R(null), [Z, qe] = R(null), ee = T(null), [Wt, D] = Io(), Ve = T(null), Ge = T(null), Ye = T(null), Ie = T(null), P = Ps(Ge, Ye, z), zt = B((a) => (Ge.current = a, dn(a)), []), te = K.find((a) => a.id === E) ?? K[0], Je = Z && K.find((a) => a.id === Z.chatId)?.thread, ne = Z && Je ? le(Je, Z.replyId) : void 0, Ot = J(
    () => ne ? { id: ne.id, content: ne.content, final: !V(ne) } : null,
    [ne]
  ), Ft = B(
    (a) => {
      f.current.map((k) => le(k.thread, a)).find(Boolean)?.status === "done" && D("Reply finished"), ee.current?.replyId === a && (ee.current = null), qe((k) => k?.replyId === a ? null : k);
    },
    [D]
  ), re = to(Ot, Ft), se = T(re), oe = (a) => (performance.now() - a.started) / 1e3, G = (a) => {
    if (a !== Pe.current || !b) return;
    const m = f.current.find((k) => k.id === a)?.thread ?? null;
    b(it(m).filter((k) => !V(k)));
  }, Re = () => {
    const a = ee.current;
    if (!a) return;
    a.controller.abort();
    const m = le(f.current.find((C) => C.id === a.chatId)?.thread ?? null, a.replyId), k = se.current?.id === a.replyId && se.current.live;
    if (!m || !V(m) && !k) return;
    const I = se.current?.id === a.replyId ? se.current.shown : 0;
    fe(a.chatId, (C) => lt(C, a.replyId, (q) => Js(q, I, oe(a)))), D("Reply stopped"), G(a.chatId);
  }, ke = (a, m) => {
    Re();
    const k = { id: ie("reply"), role: "assistant", content: "", ...ge ? { model: ge } : {}, status: "thinking" };
    let I = null;
    fe(a, (x) => I = m(x, k)), Te(null), P.stick();
    const C = { chatId: a, replyId: k.id, controller: new AbortController(), started: performance.now() };
    ee.current = C, qe({ chatId: a, replyId: k.id }), D(_e ? `${_e.name} is replying` : "Replying"), G(a);
    const q = it(I).filter((x) => x.id !== k.id), Pt = () => le(f.current.find((x) => x.id === a)?.thread ?? null, k.id), tt = (x) => fe(a, (F) => lt(F, k.id, x)), Le = (x) => {
      tt(x), L.current.report(a);
    }, { signal: ve } = C.controller;
    (async () => {
      try {
        for await (const x of e(q, { signal: ve, model: _e, replyId: k.id })) {
          if (ve.aborted) return;
          if (x.type === "tool" && x.tool.status === "approval" && Pt()?.tools?.find(($e) => $e.id === x.tool.id)?.status !== "approval" && D(`Approval needed: ${x.tool.label}`), x.type === "error") {
            Le((F) => ot(F, x, oe(C))), D(`Reply failed: ${x.message}`);
            return;
          }
          tt((F) => ot(F, x, oe(C)));
        }
        ve.aborted || Le((x) => Ys(x, oe(C)));
      } catch (x) {
        if (ve.aborted) return;
        const F = x instanceof Error ? x.message : String(x);
        Le(($e) => Tt($e, F, oe(C))), D(`Reply failed: ${F}`);
      }
    })();
  }, Se = (a, m) => Ne(f.current.find((k) => k.id === a)?.thread ?? null).find((k) => k.turn.id === m), Ht = (a, m = []) => {
    const k = { id: ie("user"), role: "user", content: a, ...m.length ? { attachments: m } : {} };
    ke(E, (I, C) => He(I, It(k, C)));
  }, Qe = (a, m) => {
    if (a === E) return;
    const k = P.position();
    pe(
      (I) => I.flatMap((C) => C.id !== E ? [C] : C.thread || C.id === Y ? [{ ...C, scroll: k }] : [])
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
      const k = { ...m.version.user, id: ie("user") };
      ke(E, (I, C) => ct(I, a, k, C));
    },
    edit: (a, m) => {
      const k = Se(E, a);
      if (!k) return;
      const I = { ...k.version.user, id: ie("user"), content: m };
      ke(E, (C, q) => ct(C, a, I, q)), Ie.current?.focus();
    },
    setEditing: Te,
    switchVersion: (a, m) => {
      const k = Se(E, a);
      k && (fe(E, (I) => ro(I, a, m)), D(`Version ${m + 1} of ${k.turn.versions.length}`), G(E));
    },
    rate: (a, m) => {
      Dt((k) => ({ ...k, [a.id]: m })), v?.(a, m), D(m === "up" ? "Marked as a good response" : m === "down" ? "Marked as a bad response" : "Rating cleared");
    },
    approve: (a, m) => S?.(a, m),
    deny: (a, m) => $?.(a, m),
    send: Ht,
    stop: Re,
    openChat: (a) => {
      const m = f.current.find((k) => k.id === a);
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
    answerTrailing: (a) => ke(Y, (m, k) => no(m, a, k)),
    pickModel: (a) => {
      const m = t?.find((k) => k.id === a);
      !m || m.id === ge || (n === void 0 && At(a), y?.(m), D(`Model: ${m.name}`));
    }
  }, L = T(Xe);
  de(() => {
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
  de(() => {
    P.place(f.current.find((a) => a.id === E)?.scroll ?? null);
  }, [E, P.place]), j(() => {
    const a = Ve.current;
    if (!a) return;
    const m = new IntersectionObserver(
      ([k]) => {
        if (!k.isIntersecting) return;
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
  ), Me = Ne(te.thread), Ze = v != null, et = S != null && $ != null, Kt = J(() => ({ rateable: Ze, approvable: et, renderMeta: _ }), [Ze, et, _]);
  return /* @__PURE__ */ r(wt, { value: U, children: /* @__PURE__ */ r(ce.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ N("section", { ref: Ve, "aria-label": "AI chat", className: O(o.root, A), "data-fill": W || void 0, children: [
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
      /* @__PURE__ */ r("div", { ref: zt, className: o.scroller, children: /* @__PURE__ */ r("div", { ref: Ye, className: o.content, children: /* @__PURE__ */ r("div", { className: o.pane, "data-leaving": Lt || void 0, children: Me.length ? /* @__PURE__ */ r("div", { className: o.thread, children: Me.map(({ turn: a, version: m }, k) => /* @__PURE__ */ r(
        xo,
        {
          turnId: a.id,
          versionId: m.id,
          active: a.active,
          count: a.versions.length,
          user: m.user,
          reply: m.reply,
          index: k,
          last: k === Me.length - 1,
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
              a.onSelect && un(a.onSelect), U.send(a.prompt ?? a.label, []);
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
        placeholder: d,
        busy: Z != null,
        onSend: U.send,
        onStop: U.stop,
        onAttach: w,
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
