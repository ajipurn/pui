import "./ai-chat.css";
import "./pui-foundation.css";
import { jsx as r, jsxs as N, Fragment as pt } from "react/jsx-runtime";
import * as ce from "@radix-ui/react-tooltip";
import { IconCheck as Ut, IconCopy as qt, IconFileText as Vt, IconLoader2 as ht, IconAlertCircle as ze, IconX as Gt, IconPaperclip as Yt, IconSquare as Jt, IconArrowUp as Qt, IconChevronDown as mt, IconEdit as ft, IconPencil as Xt, IconChevronRight as _t, IconShieldQuestion as Zt, IconTool as en, IconChevronLeft as tn, IconRotate as nn, IconThumbUp as rn, IconThumbDown as sn, IconClock as on, IconArrowDown as an } from "@tabler/icons-react";
/* empty css                               */
import { createContext as cn, useContext as ln, useState as R, useRef as I, useEffect as j, useLayoutEffect as ue, useCallback as B, memo as ye, useMemo as J, Fragment as nt, useId as kt } from "react";
import { flushSync as dn } from "react-dom";
import { o as un } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as pn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as hn } from "@ui-sdk/core";
import { S as Ce } from "./chunks/swap-HkFMuNJ0.js";
import { Tooltip as mn } from "./tooltip.js";
import { DropdownMenu as gt } from "./dropdown-menu.js";
import { Button as pe } from "./button.js";
import { T as vt } from "./chunks/text-shimmer-2YCom34d.js";
import { usePuiPortalProps as fn } from "./theme.js";
const _n = "_root_1d7pk_3", kn = "_srOnly_1d7pk_39", gn = "_chip_1d7pk_51", vn = "_headerButton_1d7pk_52", wn = "_action_1d7pk_53", Nn = "_thought_1d7pk_54", bn = "_toolChip_1d7pk_55", yn = "_labelButton_1d7pk_56", Cn = "_roundButton_1d7pk_57", xn = "_suggestion_1d7pk_58", In = "_attachmentRemove_1d7pk_59", Tn = "_jump_1d7pk_60", Rn = "_send_1d7pk_61", Sn = "_header_1d7pk_52", Mn = "_spacer_1d7pk_129", Ln = "_title_1d7pk_155", $n = "_chipChevron_1d7pk_165", An = "_titleSlot_1d7pk_174", En = "_titleText_1d7pk_177", Dn = "_chipMark_1d7pk_183", Bn = "_replyMark_1d7pk_190", zn = "_sourceMark_1d7pk_191", Wn = "_toolMark_1d7pk_192", On = "_suggestionIcon_1d7pk_193", Fn = "_menu_1d7pk_207", Hn = "_swap_1d7pk_213", jn = "_swapItem_1d7pk_220", Kn = "_glyph_1d7pk_246", Pn = "_glyphItem_1d7pk_251", Un = "_body_1d7pk_277", qn = "_scroller_1d7pk_284", Vn = "_content_1d7pk_292", Gn = "_pane_1d7pk_298", Yn = "_thread_1d7pk_315", Jn = "_turn_1d7pk_326", Qn = "_turnBody_1d7pk_330", Xn = "_userRow_1d7pk_345", Zn = "_userLine_1d7pk_351", er = "_userActions_1d7pk_358", tr = "_bubble_1d7pk_363", nr = "_bubbleText_1d7pk_371", rr = "_sentAttachments_1d7pk_376", sr = "_attachments_1d7pk_377", or = "_sentImage_1d7pk_390", ir = "_editCard_1d7pk_402", ar = "_editActions_1d7pk_418", cr = "_reply_1d7pk_190", lr = "_replyHead_1d7pk_433", dr = "_markDot_1d7pk_457", ur = "_thoughtStatic_1d7pk_465", pr = "_thoughtLabel_1d7pk_476", hr = "_thoughtChevron_1d7pk_479", mr = "_statusLine_1d7pk_488", fr = "_fold_1d7pk_504", _r = "_statusIcon_1d7pk_508", kr = "_reasoningText_1d7pk_512", gr = "_foldInner_1d7pk_533", vr = "_tools_1d7pk_540", wr = "_tool_1d7pk_55", Nr = "_toolIcon_1d7pk_569", br = "_toolName_1d7pk_573", yr = "_toolError_1d7pk_576", Cr = "_toolWaiting_1d7pk_579", xr = "_toolRow_1d7pk_583", Ir = "_approval_1d7pk_590", Tr = "_toolMarks_1d7pk_599", Rr = "_toolSummary_1d7pk_609", Sr = "_spinner_1d7pk_615", Mr = "_toolDetail_1d7pk_623", Lr = "_sourceList_1d7pk_629", $r = "_sourceRow_1d7pk_637", Ar = "_sourceRowIndex_1d7pk_655", Er = "_sourceRowTitle_1d7pk_662", Dr = "_sourceRowDomain_1d7pk_668", Br = "_io_1d7pk_674", zr = "_ioLabel_1d7pk_678", Wr = "_ioPre_1d7pk_683", Or = "_markdown_1d7pk_697", Fr = "_paragraph_1d7pk_704", Hr = "_heading_1d7pk_705", jr = "_list_1d7pk_706", Kr = "_strong_1d7pk_726", Pr = "_inlineCode_1d7pk_729", Ur = "_chunk_1d7pk_740", qr = "_cites_1d7pk_749", Vr = "_cite_1d7pk_749", Gr = "_sourceCard_1d7pk_778 _surface_1a7cq_2", Yr = "_sourceHead_1d7pk_796", Jr = "_sourceDomain_1d7pk_809", Qr = "_sourceIndex_1d7pk_815", Xr = "_sourceTitle_1d7pk_819", Zr = "_sourceSnippet_1d7pk_822", es = "_codeBlock_1d7pk_828", ts = "_codeHead_1d7pk_835", ns = "_codeLang_1d7pk_844", rs = "_codePre_1d7pk_855", ss = "_tokKeyword_1d7pk_863", os = "_tokNumber_1d7pk_866", is = "_tokString_1d7pk_869", as = "_tokComment_1d7pk_872", cs = "_error_1d7pk_877", ls = "_errorIcon_1d7pk_888", ds = "_errorText_1d7pk_892", us = "_errorTitle_1d7pk_897", ps = "_errorMessage_1d7pk_900", hs = "_stopped_1d7pk_903", ms = "_actions_1d7pk_912", fs = "_meta_1d7pk_924", _s = "_actionGroup_1d7pk_961", ks = "_versions_1d7pk_978", gs = "_versionCount_1d7pk_982", vs = "_hoverable_1d7pk_990", ws = "_empty_1d7pk_1008", Ns = "_greeting_1d7pk_1017", bs = "_suggestions_1d7pk_1025", ys = "_dock_1d7pk_1077", Cs = "_composer_1d7pk_1084", xs = "_attachment_1d7pk_59", Is = "_attachmentThumb_1d7pk_1120", Ts = "_attachmentLead_1d7pk_1128", Rs = "_attachmentBusy_1d7pk_1147", Ss = "_attachmentError_1d7pk_1150", Ms = "_attachmentIcon_1d7pk_1153", Ls = "_attachmentName_1d7pk_1157", $s = "_attachmentSize_1d7pk_1163", As = "_composerRow_1d7pk_1175", Es = "_field_1d7pk_1189", Ds = "_input_1d7pk_1195", Bs = "_editField_1d7pk_1227", zs = "_modelName_1d7pk_1279", o = {
  root: _n,
  srOnly: kn,
  chip: gn,
  headerButton: vn,
  action: wn,
  thought: Nn,
  toolChip: bn,
  labelButton: yn,
  roundButton: Cn,
  suggestion: xn,
  attachmentRemove: In,
  jump: Tn,
  send: Rn,
  header: Sn,
  spacer: Mn,
  title: Ln,
  chipChevron: $n,
  titleSlot: An,
  titleText: En,
  chipMark: Dn,
  replyMark: Bn,
  sourceMark: zn,
  toolMark: Wn,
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
  editCard: ir,
  editActions: ar,
  reply: cr,
  replyHead: lr,
  markDot: dr,
  thoughtStatic: ur,
  thoughtLabel: pr,
  thoughtChevron: hr,
  statusLine: mr,
  fold: fr,
  statusIcon: _r,
  reasoningText: kr,
  foldInner: gr,
  tools: vr,
  tool: wr,
  toolIcon: Nr,
  toolName: br,
  toolError: yr,
  toolWaiting: Cr,
  toolRow: xr,
  approval: Ir,
  toolMarks: Tr,
  toolSummary: Rr,
  spinner: Sr,
  toolDetail: Mr,
  sourceList: Lr,
  sourceRow: $r,
  sourceRowIndex: Ar,
  sourceRowTitle: Er,
  sourceRowDomain: Dr,
  io: Br,
  ioLabel: zr,
  ioPre: Wr,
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
  tokString: is,
  tokComment: as,
  error: cs,
  errorIcon: ls,
  errorText: ds,
  errorTitle: us,
  errorMessage: ps,
  stopped: hs,
  actions: ms,
  meta: fs,
  actionGroup: _s,
  versions: ks,
  versionCount: gs,
  hoverable: vs,
  empty: ws,
  greeting: Ns,
  suggestions: bs,
  dock: ys,
  composer: Cs,
  attachment: xs,
  attachmentThumb: Is,
  attachmentLead: Ts,
  attachmentBusy: Rs,
  attachmentError: Ss,
  attachmentIcon: Ms,
  attachmentName: Ls,
  attachmentSize: $s,
  composerRow: As,
  field: Es,
  input: Ds,
  editField: Bs,
  modelName: zs
}, O = (...e) => e.filter(Boolean).join(" "), wt = cn(null);
function Q() {
  const e = ln(wt);
  if (!e) throw new Error("AI chat parts render inside AiChat.");
  return e;
}
const Ws = { omega: 30, eps: 0.05 };
function X({ swapKey: e, className: t, children: n }) {
  return /* @__PURE__ */ r(Ce, { swapKey: e, className: O(o.swap, t), itemClassName: o.swapItem, width: Ws, children: n });
}
function xe({ open: e, id: t, className: n, children: s }) {
  return /* @__PURE__ */ r("div", { id: t, className: o.fold, "data-open": e || void 0, inert: !e || void 0, children: /* @__PURE__ */ r("div", { className: O(o.foldInner, n), children: s }) });
}
function H({ label: e, className: t, children: n, ...s }) {
  return /* @__PURE__ */ r(mn, { content: e, children: /* @__PURE__ */ r("button", { type: "button", ...s, "aria-label": e, className: O(o.action, t), children: n }) });
}
function We({ text: e, what: t, withLabel: n, className: s }) {
  const { copy: l } = Q(), [a, d] = R(!1), c = I(0);
  j(() => () => clearTimeout(c.current), []);
  const p = async () => {
    await l(e, t) && (d(!0), clearTimeout(c.current), c.current = window.setTimeout(() => d(!1), 1600));
  }, m = /* @__PURE__ */ r(Ce, { swapKey: a ? "done" : "copy", className: o.glyph, itemClassName: o.glyphItem, children: a ? /* @__PURE__ */ r(Ut, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) : /* @__PURE__ */ r(qt, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) });
  return n ? /* @__PURE__ */ N("button", { type: "button", className: O(o.labelButton, s), onClick: p, children: [
    m,
    /* @__PURE__ */ r(X, { swapKey: a ? "Copied" : "Copy", children: a ? "Copied" : "Copy" })
  ] }) : /* @__PURE__ */ r(H, { label: "Copy", className: s, onClick: p, children: m });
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
    const a = l.trim().toLowerCase();
    return a ? a.startsWith(".") ? n.endsWith(a) : a.endsWith("/*") ? s.startsWith(a.slice(0, -1)) : s === a : !1;
  });
}
const Ae = (e) => e.map((t) => t.name).join(", ");
let Fs = 0;
const st = () => `draft-${(Fs++).toString(36)}`;
function Hs({ accept: e, onAttach: t, announce: n }) {
  const [s, l] = R([]), a = I(s);
  ue(() => {
    a.current = s;
  });
  const d = I(!0);
  j(() => (d.current = !0, () => {
    d.current = !1;
    for (const u of a.current) u.preview && URL.revokeObjectURL(u.preview);
  }), []);
  const c = B(
    (u) => {
      const w = u.filter((v) => rt(v, e)), _ = u.filter((v) => !rt(v, e));
      if (_.length && n(`Can't attach ${Ae(_)}: this chat doesn't accept that file type`), !w.length) return;
      const b = w.map((v) => ({
        key: st(),
        status: t ? "uploading" : "ready",
        file: { name: v.name, size: v.size, ...v.type ? { type: v.type } : {} },
        preview: Oe(v) ? URL.createObjectURL(v) : void 0
      }));
      if (l((v) => [...v, ...b]), !t) {
        _.length || n(`Attached ${Ae(w)}`);
        return;
      }
      const k = new Set(b.map((v) => v.key));
      t(w).then(
        (v) => {
          if (d.current) {
            for (const y of b.slice(v.length)) y.preview && URL.revokeObjectURL(y.preview);
            l((y) => {
              const M = new Set(y.filter((A) => k.has(A.key)).map((A) => A.key)), S = v.flatMap(
                (A, W) => b[W] && !M.has(b[W].key) ? [] : [{ key: b[W]?.key ?? st(), status: "ready", file: A, preview: b[W]?.preview }]
              ), $ = y.findIndex((A) => k.has(A.key)), z = y.filter((A) => !k.has(A.key));
              return $ >= 0 && z.splice($, 0, ...S), z;
            }), n(`Attached ${v.map((y) => y.name).join(", ")}`);
          }
        },
        (v) => {
          if (!d.current) return;
          const y = v instanceof Error ? v.message : String(v ?? "Upload failed");
          l((M) => M.map((S) => k.has(S.key) ? { ...S, status: "failed", error: y } : S)), n(`Couldn't upload ${Ae(w)}: ${y}`);
        }
      );
    },
    [e, t, n]
  ), p = B((u) => {
    const w = a.current.find((_) => _.key === u);
    w?.preview && URL.revokeObjectURL(w.preview), l((_) => _.filter((b) => b.key !== u));
  }, []), m = B(() => {
    for (const u of a.current) u.preview && URL.revokeObjectURL(u.preview);
    l([]);
  }, []);
  return { drafts: s, add: c, remove: p, clear: m };
}
function Nt({
  file: e,
  thumb: t,
  status: n = "ready",
  error: s,
  onRemove: l
}) {
  const a = Os(e.size), [d, c] = R(!1), p = n !== "failed" && !d ? t : void 0;
  return /* @__PURE__ */ N("span", { className: o.attachment, "data-status": n, title: s, children: [
    /* @__PURE__ */ N("span", { className: o.attachmentLead, "aria-hidden": !0, children: [
      p ? /* @__PURE__ */ r("img", { src: p, alt: "", className: o.attachmentThumb, onError: () => c(!0) }) : n === "ready" && /* @__PURE__ */ r(Vt, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentIcon }),
      n === "uploading" && /* @__PURE__ */ r(ht, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: O(o.spinner, p && o.attachmentBusy) }),
      n === "failed" && /* @__PURE__ */ r(ze, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentError })
    ] }),
    /* @__PURE__ */ r("span", { className: o.attachmentName, children: e.name }),
    n === "uploading" && /* @__PURE__ */ r("span", { className: o.srOnly, children: ", uploading" }),
    n === "failed" && /* @__PURE__ */ N("span", { className: o.srOnly, children: [
      ", upload failed: ",
      s
    ] }),
    a && n !== "failed" && /* @__PURE__ */ r("span", { className: o.attachmentSize, children: a }),
    l && /* @__PURE__ */ r("button", { type: "button", className: o.attachmentRemove, "aria-label": `Remove ${e.name}`, onClick: l, children: /* @__PURE__ */ r(Gt, { size: 13, strokeWidth: 2, "aria-hidden": !0 }) })
  ] });
}
function js({ file: e }) {
  const [t, n] = R(!1);
  return Oe(e) && e.url && !t ? /* @__PURE__ */ r("img", { src: e.url, alt: e.name, className: o.sentImage, onError: () => n(!0) }) : /* @__PURE__ */ r(Nt, { file: e });
}
function bt({ value: e, onChange: t, label: n, placeholder: s, onKeyDown: l, fieldRef: a, className: d }) {
  return /* @__PURE__ */ r("div", { className: O(o.field, d), "data-value": e, children: /* @__PURE__ */ r(
    "textarea",
    {
      ref: a,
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
const yt = (e) => e.key === "Enter" && !e.shiftKey && !hn(e), we = (e) => e.dataTransfer.types.includes("Files"), Ks = ye(function({ placeholder: t, busy: n, onSend: s, onStop: l, onAttach: a, accept: d, announce: c, fieldRef: p }) {
  const [m, u] = R(""), { drafts: w, add: _, remove: b, clear: k } = Hs({ accept: d, onAttach: a, announce: c }), [v, y] = R(!1), M = I(0), S = I(null), $ = !!(m.trim() || w.length), z = w.some((f) => f.status === "uploading") ? "Wait for the upload to finish" : w.some((f) => f.status === "failed") ? "Remove the file that failed to upload" : null, A = $ && !z, W = () => {
    if ($) {
      if (z) return c(z);
      s(m.trim(), w.map((f) => f.file)), u(""), k();
    }
  };
  return /* @__PURE__ */ N(
    "form",
    {
      className: o.composer,
      "data-dropping": v || void 0,
      onSubmit: (f) => {
        f.preventDefault(), n && !$ ? l() : W();
      },
      onPaste: (f) => {
        const K = [...f.clipboardData.files];
        K.length && (f.preventDefault(), _(K));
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
        we(f) && (f.preventDefault(), M.current = 0, y(!1), _([...f.dataTransfer.files]));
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
          /* @__PURE__ */ r(H, { label: "Attach files", className: o.roundButton, onClick: () => S.current?.click(), children: /* @__PURE__ */ r(Yt, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
          /* @__PURE__ */ r(
            "input",
            {
              ref: S,
              type: "file",
              multiple: !0,
              hidden: !0,
              accept: d,
              onChange: (f) => {
                _([...f.target.files ?? []]), f.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ r(
            bt,
            {
              value: m,
              onChange: u,
              label: "Message",
              placeholder: t,
              fieldRef: p,
              className: o.composerField,
              onKeyDown: (f) => {
                f.key === "Escape" && n ? (f.preventDefault(), l()) : yt(f) && (f.preventDefault(), W());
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
              title: !n && $ && z ? z : void 0,
              disabled: !n && !A,
              onClick: n ? l : void 0,
              children: /* @__PURE__ */ r(Ce, { swapKey: n ? "stop" : "send", className: o.glyph, itemClassName: o.glyphItem, children: n ? /* @__PURE__ */ r(Jt, { size: 13, fill: "currentColor", strokeWidth: 0, "aria-hidden": !0 }) : /* @__PURE__ */ r(Qt, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
            }
          )
        ] })
      ]
    }
  );
});
function Ps(e, t, n) {
  const [s, l] = R(!1), a = I({ stuck: !0, raf: 0, top: 0, reduced: n });
  ue(() => {
    a.current.reduced = n;
  }, [n]);
  const d = B(() => {
    const u = a.current;
    if (u.raf) return;
    const w = () => {
      u.raf = 0;
      const _ = e.current;
      if (!_ || !u.stuck) return;
      const b = _.scrollHeight - _.clientHeight, k = b - _.scrollTop;
      if (k <= 1 || u.reduced) {
        _.scrollTop = b, u.top = _.scrollTop;
        return;
      }
      _.scrollTop += Math.max(1, k * 0.22), u.top = _.scrollTop, u.raf = requestAnimationFrame(w);
    };
    u.raf = requestAnimationFrame(w);
  }, [e]);
  j(() => {
    const u = e.current, w = t.current;
    if (!u || !w) return;
    const _ = a.current, b = () => u.scrollHeight - u.clientHeight - u.scrollTop, k = () => {
      u.style.setProperty("--chat-viewport", `${u.clientHeight}px`), _.stuck ? d() : l(b() > 48);
    }, v = () => {
      const S = b();
      u.scrollTop < _.top - 2 && (_.stuck = !1), S < 2 && (_.stuck = !0), _.top = u.scrollTop, l(!_.stuck && S > 48);
    }, y = (S) => {
      S.deltaY < 0 && u.scrollHeight > u.clientHeight && (_.stuck = !1);
    }, M = new ResizeObserver(k);
    return M.observe(u), M.observe(w), u.addEventListener("scroll", v, { passive: !0 }), u.addEventListener("wheel", y, { passive: !0 }), () => {
      M.disconnect(), u.removeEventListener("scroll", v), u.removeEventListener("wheel", y), cancelAnimationFrame(_.raf), _.raf = 0;
    };
  }, [e, t, d]);
  const c = B(() => {
    a.current.stuck = !0, l(!1), d();
  }, [d]), p = B(
    (u) => {
      const w = e.current, _ = a.current;
      w && (cancelAnimationFrame(_.raf), _.raf = 0, _.stuck = u == null, w.scrollTop = u ?? w.scrollHeight, _.top = w.scrollTop, l(u != null && w.scrollHeight - w.clientHeight - w.scrollTop > 48));
    },
    [e]
  ), m = B(() => a.current.stuck ? null : e.current?.scrollTop ?? null, [e]);
  return { away: s, stick: c, place: p, position: m };
}
const Us = /* @__PURE__ */ r(ft, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 });
function qs(e, t, n, s) {
  const l = [{ label: "New chat", icon: Us, onSelect: s }], a = /* @__PURE__ */ new Map();
  for (const d of e) a.set(d.group ?? "", [...a.get(d.group ?? "") ?? [], d]);
  for (const [d, c] of a)
    d && l.push({ type: "label", label: d, separatorBefore: !0 }), c.forEach(
      (p, m) => l.push({ label: p.title, current: p.id === t, onSelect: () => n(p.id), separatorBefore: !d && m === 0 })
    );
  return l;
}
const Vs = ye(function({ title: t, chats: n, openId: s, modelPicker: l, model: a, models: d, onOpenChat: c, onNewChat: p, onModel: m }) {
  const u = /* @__PURE__ */ r(X, { swapKey: t, className: o.titleSlot, children: /* @__PURE__ */ r("span", { className: o.titleText, children: t }) });
  return /* @__PURE__ */ N("header", { className: o.header, children: [
    n ? /* @__PURE__ */ r(
      gt,
      {
        align: "start",
        contentClassName: o.menu,
        items: qs(n, s, c, p),
        trigger: /* @__PURE__ */ N("button", { type: "button", className: o.chip, "data-kind": "title", "aria-label": `Chats, current: ${t}`, children: [
          u,
          /* @__PURE__ */ r(mt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.chipChevron })
        ] })
      }
    ) : /* @__PURE__ */ r("span", { className: o.title, children: u }),
    /* @__PURE__ */ r("span", { className: o.spacer }),
    l ?? (a && d?.length ? /* @__PURE__ */ r(Gs, { model: a, models: d, onModel: m }) : null),
    /* @__PURE__ */ r(H, { label: "New chat", className: o.headerButton, onClick: p, children: /* @__PURE__ */ r(ft, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
  ] });
});
function Gs({ model: e, models: t, onModel: n }) {
  return /* @__PURE__ */ r(
    gt,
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
        /* @__PURE__ */ r(mt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.chipChevron })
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
      const s = e.tools ?? [], l = s.findIndex((a) => a.id === t.tool.id);
      return { ...e, tools: l < 0 ? [...s, t.tool] : s.map((a, d) => d === l ? { ...a, ...t.tool } : a) };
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
      return It(e, t.message, n);
  }
}
const Ys = (e, t) => ({ ...Fe(e, t), status: "done" }), It = (e, t, n) => ({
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
  let l = t, a = null;
  for (let d = 0; d < n; ) {
    let c = l;
    for (; c < e.length && De(e[c]); ) c++;
    if (c >= e.length) break;
    const p = Qs(e, c, s);
    if (p === null) break;
    let m = p;
    for (; m < e.length && De(e[m]); ) m++;
    l = m, !Xs(e, c, p) && (d++, a = m);
  }
  return a;
}
const ie = 34, eo = 240;
function to(e, t) {
  const [n, s] = R(null), l = I(e), a = I(t);
  ue(() => {
    l.current = e, a.current = t;
  });
  const d = I({ reveal: null, raf: 0, timer: 0, last: 0, debt: 0, words: 3 }), c = e?.id, p = e?.content.length ?? 0, m = e?.final ?? !0;
  return j(() => {
    const u = d.current;
    return c && u.reveal?.id !== c && (u.reveal = { id: c, shown: 0, cuts: [0], live: !0 }, Object.assign(u, { last: 0, debt: 0, words: 3 }), s(u.reveal)), () => {
      cancelAnimationFrame(u.raf), clearTimeout(u.timer), u.raf = 0, u.timer = 0;
    };
  }, [c]), j(() => {
    const u = d.current;
    if (!c || u.reveal?.id !== c || !u.reveal.live || u.raf || u.timer) return;
    const w = (b) => {
      u.reveal = b, s(b);
    }, _ = (b) => {
      u.raf = 0;
      const k = l.current, v = u.reveal;
      if (!k || !v || k.id !== v.id) return;
      u.debt = Math.min(u.debt + (u.last ? b - u.last : ie), ie * 2), u.last = b;
      let y = v.shown;
      const M = [...v.cuts];
      let S = !1;
      for (; u.debt >= ie; ) {
        u.debt -= ie;
        const $ = Zs(k.content, y, u.words, k.final) ?? (k.final && y < k.content.length ? k.content.length : null);
        if ($ === null) {
          u.debt += ie, S = !0;
          break;
        }
        u.words = u.words === 3 ? 4 : 3, y = $, M.push($);
      }
      y !== v.shown && w({ ...v, shown: y, cuts: M }), y < k.content.length && !S ? u.raf = requestAnimationFrame(_) : k.final && y >= k.content.length && (u.timer = window.setTimeout(() => {
        u.timer = 0, u.reveal?.id === v.id && (w({ ...u.reveal, live: !1 }), a.current(v.id));
      }, eo));
    };
    u.raf = requestAnimationFrame(_);
  }, [c, p, m]), n?.id === c ? n : null;
}
function Tt(e, t) {
  return { id: e.id, versions: [{ id: e.id, user: e, reply: t, next: null }], active: 0 };
}
function it(e) {
  let t = null;
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    if (s.role !== "user") continue;
    const l = e[n + 1]?.role === "assistant" ? e[n + 1] : void 0;
    t = He(t, Tt(s, l));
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
function at(e) {
  return Ne(e).flatMap(({ version: t }) => t.reply ? [t.user, t.reply] : [t.user]);
}
function He(e, t) {
  if (!e) return t;
  const n = e.versions[e.active];
  return je(e, e.active, { ...n, next: He(n.next, t) });
}
function ct(e, t, n, s) {
  return he(
    e,
    (l) => l.id === t ? { ...l, versions: [...l.versions, { id: n.id, user: n, reply: s, next: null }], active: l.versions.length } : void 0
  );
}
function no(e, t, n) {
  return he(e, (s) => {
    const l = s.versions.findIndex((a) => a.id === t);
    return l < 0 ? void 0 : je(s, l, { ...s.versions[l], reply: n });
  });
}
function ro(e, t, n) {
  return he(
    e,
    (s) => s.id === t ? { ...s, active: Math.max(0, Math.min(s.versions.length - 1, n)) } : void 0
  );
}
function lt(e, t, n) {
  return he(e, (s) => {
    const l = s.versions.findIndex((d) => d.reply?.id === t);
    if (l < 0) return;
    const a = s.versions[l];
    return je(s, l, { ...a, reply: n(a.reply) });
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
function he(e, t) {
  if (!e) return e;
  const n = t(e);
  if (n) return n;
  let s = !1;
  const l = e.versions.map((a) => {
    const d = he(a.next, t);
    return d === a.next ? a : (s = !0, { ...a, next: d });
  });
  return s ? { ...e, versions: l } : e;
}
function de(e, t, n, s = !1) {
  const l = [];
  let a = t;
  const d = (c) => {
    c > a && l.push({ kind: "text", at: a, text: e.slice(a, c) });
  };
  for (let c = t; c < n; ) {
    if (e.startsWith("**", c)) {
      const p = e.indexOf("**", c + 2), m = p >= 0 && p + 2 <= n;
      if (m || s && c + 2 < n) {
        const u = m ? p : n;
        d(c), l.push({ kind: "strong", at: c, children: de(e, c + 2, u, s) }), c = a = Math.min(n, u + 2);
        continue;
      }
    } else if (e[c] === "`") {
      const p = e.indexOf("`", c + 1);
      if (p > c + 1 && p < n) {
        d(c), l.push({ kind: "code", at: c, text: e.slice(c + 1, p) }), c = a = p + 1;
        continue;
      }
    } else if (e[c] === "[") {
      const p = /^\[(\d{1,2})\]/.exec(e.slice(c, Math.min(n, c + 4)));
      if (p) {
        d(c), l.push({ kind: "cite", at: c, n: Number(p[1]) }), c = a = c + p[0].length;
        continue;
      }
    }
    c++;
  }
  return d(n), l.filter((c, p) => !(c.kind === "text" && !c.text.trim() && l[p - 1]?.kind === "cite" && l[p + 1]?.kind === "cite"));
}
const dt = /^\s*(```|~~~)\s*([\w+-]*)\s*$/, so = /^\s*([-*+]|(\d{1,3})[.)])\s+/, oo = /^#{1,4}\s+/;
function io(e, t = !1) {
  const n = [];
  let s = 0;
  for (const p of e.split(`
`))
    n.push({ at: s, text: p }), s += p.length + 1;
  const l = [];
  let a = null, d = null;
  const c = () => {
    if (a && l.push({ kind: "paragraph", at: a.at, inlines: de(e, a.at, a.end, t) }), d) {
      const p = d.items.filter((m) => m.end > m.at).map((m) => ({ at: m.at, inlines: de(e, m.at, m.end, t) }));
      p.length && l.push({ kind: "list", at: d.at, ordered: d.ordered, start: d.start, items: p });
    }
    a = d = null;
  };
  for (let p = 0; p < n.length; p++) {
    const { at: m, text: u } = n[p], w = dt.exec(u);
    if (w) {
      c();
      let k = p + 1;
      for (; k < n.length && !dt.test(n[k].text); ) k++;
      const v = n.slice(p + 1, k).map((y) => y.text).join(`
`);
      v.trim() && l.push({ kind: "code", at: m, lang: w[2], code: v, codeAt: n[p + 1].at }), p = k;
      continue;
    }
    if (!u.trim()) {
      c();
      continue;
    }
    const _ = oo.exec(u);
    if (_) {
      c(), l.push({ kind: "heading", at: m, inlines: de(e, m + _[0].length, m + u.length, t) });
      continue;
    }
    const b = so.exec(u);
    if (b) {
      const k = b[2] != null;
      (a || d && d.ordered !== k) && c(), d ??= { at: m, ordered: k, start: k ? Number(b[2]) : 1, items: [] }, d.items.push({ at: m + b[0].length, end: m + u.length });
      continue;
    }
    d ? d.items[d.items.length - 1].end = m + u.length : a ? a.end = m + u.length : a = { at: m, end: m + u.length };
  }
  return c(), l;
}
function Be({ at: e, text: t, cuts: n }) {
  if (!n) return t;
  const s = e + t.length;
  let l = 0, a = n.length;
  for (; l < a; ) {
    const c = l + a >> 1;
    n[c] <= e ? l = c + 1 : a = c;
  }
  const d = [];
  for (let c = e, p = l; c < s; p++) {
    const m = p < n.length && n[p] < s ? n[p] : s;
    d.push(
      /* @__PURE__ */ r("span", { className: o.chunk, children: t.slice(c - e, m - e) }, c)
    ), c = m;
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
function ao({ n: e, source: t }) {
  const n = fn();
  if (!t) return /* @__PURE__ */ r("span", { className: o.cite, children: e });
  const s = Rt(t);
  return /* @__PURE__ */ N(ce.Root, { disableHoverableContent: !0, children: [
    /* @__PURE__ */ r(ce.Trigger, { asChild: !0, children: /* @__PURE__ */ r("a", { className: o.cite, href: t.url, target: "_blank", rel: "noreferrer", "aria-label": `Source ${e}: ${t.title}${s ? `, ${s}` : ""}`, children: e }) }),
    /* @__PURE__ */ r(ce.Portal, { children: /* @__PURE__ */ N(ce.Content, { ...n, side: "top", align: "center", sideOffset: 6, collisionPadding: 12, className: o.sourceCard, "aria-label": t.title, children: [
      /* @__PURE__ */ N("span", { className: o.sourceHead, children: [
        t.mark != null && /* @__PURE__ */ r("span", { className: o.sourceMark, "aria-hidden": "true", children: t.mark }),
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
    const a = e[l];
    if (a.kind !== "cite") {
      s.push(/* @__PURE__ */ r(co, { node: a, sources: t, cuts: n }, a.at));
      continue;
    }
    const d = [];
    for (; e[l]?.kind === "cite"; l++) d.push(e[l]);
    l--, s.push(
      /* @__PURE__ */ r("span", { className: o.cites, children: d.map((c) => /* @__PURE__ */ r("span", { className: n ? o.chunk : void 0, children: /* @__PURE__ */ r(ao, { n: c.n, source: t?.[c.n - 1] }) }, c.at)) }, a.at)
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
}, lo = (e) => /^(sql|psql|postgres(ql)?)$/i.test(e) ? ut.sql : /^(js|jsx|ts|tsx|javascript|typescript)$/i.test(e) ? ut.js : null, uo = /(--[^\n]*|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\$\d+|\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_]\w*)/g, po = { keyword: o.tokKeyword, string: o.tokString, number: o.tokNumber, comment: o.tokComment };
function ho(e, t, n) {
  const s = lo(n);
  if (!s) return [{ at: t, text: e }];
  const l = [];
  let a = 0;
  for (const d of e.matchAll(uo)) {
    const c = d[1] ? "comment" : d[2] ? "string" : d[3] ? "number" : s.has(d[4].toLowerCase()) ? "keyword" : void 0;
    c && (d.index > a && l.push({ at: t + a, text: e.slice(a, d.index) }), l.push({ at: t + d.index, text: d[0], tone: c }), a = d.index + d[0].length);
  }
  return a < e.length && l.push({ at: t + a, text: e.slice(a) }), l;
}
function mo({ block: e, cuts: t }) {
  const n = J(() => ho(e.code, e.codeAt, e.lang), [e.code, e.codeAt, e.lang]);
  return /* @__PURE__ */ N("div", { className: o.codeBlock, children: [
    /* @__PURE__ */ N("div", { className: o.codeHead, children: [
      /* @__PURE__ */ r("span", { className: o.codeLang, children: e.lang || "code" }),
      /* @__PURE__ */ r(We, { text: e.code, what: "Code", withLabel: !0, className: o.codeCopy })
    ] }),
    /* @__PURE__ */ r("pre", { className: o.codePre, tabIndex: 0, "aria-label": `${e.lang || "Code"} code`, children: /* @__PURE__ */ r("code", { children: n.map(
      (s) => s.tone ? /* @__PURE__ */ r("span", { className: po[s.tone], children: /* @__PURE__ */ r(Be, { at: s.at, text: s.text, cuts: t }) }, s.at) : /* @__PURE__ */ r(Be, { at: s.at, text: s.text, cuts: t }, s.at)
    ) }) })
  ] });
}
const fo = ye(function({ text: t, sources: n, cuts: s }) {
  const l = J(() => io(t, s != null), [t, s != null]);
  return /* @__PURE__ */ r("div", { className: o.markdown, children: l.map((a) => {
    switch (a.kind) {
      case "paragraph":
        return /* @__PURE__ */ r("p", { className: o.paragraph, children: /* @__PURE__ */ r(be, { nodes: a.inlines, sources: n, cuts: s }) }, a.at);
      case "heading":
        return /* @__PURE__ */ r("h3", { className: o.heading, children: /* @__PURE__ */ r(be, { nodes: a.inlines, sources: n, cuts: s }) }, a.at);
      case "list": {
        const d = a.ordered ? "ol" : "ul";
        return /* @__PURE__ */ r(d, { className: o.list, start: a.ordered && a.start !== 1 ? a.start : void 0, children: a.items.map((c) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(be, { nodes: c.inlines, sources: n, cuts: s }) }, c.at)) }, a.at);
      }
      case "code":
        return /* @__PURE__ */ r(mo, { block: a, cuts: s }, a.at);
    }
  }) });
}), _o = (e) => e < 60 ? `${e}s` : `${Math.floor(e / 60)}m ${e % 60}s`;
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
function ko({ initial: e, onCancel: t, onSend: n }) {
  const [s, l] = R(e), a = I(null);
  j(() => {
    const c = a.current;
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
            fieldRef: a,
            className: o.editField,
            onKeyDown: (c) => {
              c.key === "Escape" ? (c.preventDefault(), c.stopPropagation(), t()) : yt(c) && (c.preventDefault(), d());
            }
          }
        ),
        /* @__PURE__ */ N("div", { className: o.editActions, children: [
          /* @__PURE__ */ r(pe, { variant: "ghost", size: "sm", onClick: t, children: "Cancel" }),
          /* @__PURE__ */ r(pe, { type: "submit", size: "sm", disabled: !s.trim(), children: "Send" })
        ] })
      ]
    }
  );
}
function go({ turnId: e, message: t, editing: n }) {
  const s = Q(), l = I(null), a = I(!1);
  return j(() => {
    n || !a.current || (a.current = !1, l.current?.focus());
  }, [n]), n ? /* @__PURE__ */ r("div", { className: o.userRow, children: /* @__PURE__ */ r(
    ko,
    {
      initial: t.content,
      onCancel: () => {
        a.current = !0, s.setEditing(null);
      },
      onSend: (d) => s.edit(e, d)
    }
  ) }) : /* @__PURE__ */ N("div", { className: o.userRow, children: [
    t.attachments?.length ? /* @__PURE__ */ r("ul", { className: o.sentAttachments, "aria-label": "Attachments", children: t.attachments.map((d, c) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(js, { file: d }) }, d.id ?? `${d.name}-${c}`)) }) : null,
    /* @__PURE__ */ N("div", { className: o.userLine, children: [
      /* @__PURE__ */ N("div", { className: O(o.userActions, o.hoverable), children: [
        /* @__PURE__ */ r(We, { text: t.content, what: "Message" }),
        /* @__PURE__ */ r(H, { label: "Edit", ref: l, onClick: () => s.setEditing(e), children: /* @__PURE__ */ r(Xt, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] }),
      /* @__PURE__ */ r("div", { className: o.bubble, children: /* @__PURE__ */ r("p", { className: o.bubbleText, children: /* @__PURE__ */ r(St, { nodes: de(t.content, 0, t.content.length) }) }) })
    ] })
  ] });
}
function vo({ tool: e, reply: t }) {
  const n = Q(), [s, l] = R(null), a = (d) => {
    s || (l(d), d === "approve" ? n.approve(e, t) : n.deny(e, t));
  };
  return /* @__PURE__ */ N("span", { role: "group", "aria-label": `Approve ${e.label}?`, className: o.approval, children: [
    /* @__PURE__ */ r(pe, { size: "xs", loading: s === "approve", "aria-disabled": s ? !0 : void 0, onClick: () => a("approve"), children: "Approve" }),
    /* @__PURE__ */ r(pe, { size: "xs", variant: "secondary", loading: s === "deny", "aria-disabled": s ? !0 : void 0, onClick: () => a("deny"), children: "Deny" })
  ] });
}
function wo({ tool: e, reply: t, approvable: n }) {
  const [s, l] = R(!1), a = kt(), d = e.status === "running", c = e.status === "approval", p = d || c ? e.label : e.doneLabel ?? e.label, m = [...new Map((e.sources ?? []).filter((k) => k.mark != null).map((k) => [k.domain ?? k.url, k])).values()].slice(0, 3), u = !!(e.sources?.length || e.input || e.output), w = /* @__PURE__ */ N(pt, { children: [
    /* @__PURE__ */ r(Ce, { swapKey: e.status, className: O(o.glyph, o.toolIcon), itemClassName: o.glyphItem, "aria-hidden": "true", children: d ? /* @__PURE__ */ r(ht, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.spinner }) : c ? /* @__PURE__ */ r(Zt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolWaiting }) : e.status === "error" ? /* @__PURE__ */ r(ze, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolError }) : e.icon ?? /* @__PURE__ */ r(en, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
    /* @__PURE__ */ r(X, { swapKey: p, className: o.toolName, children: d ? /* @__PURE__ */ r(vt, { display: "inline-block", children: p }) : p }),
    m.length > 0 && /* @__PURE__ */ r("span", { className: o.toolMarks, "aria-hidden": !0, children: m.map((k, v) => /* @__PURE__ */ r("span", { className: o.toolMark, children: k.mark }, v)) }),
    e.status === "error" && /* @__PURE__ */ r("span", { className: o.srOnly, children: ", failed" }),
    c ? /* @__PURE__ */ r("span", { className: o.toolSummary, children: "Awaiting approval" }) : e.summary && /* @__PURE__ */ r("span", { className: o.toolSummary, children: e.summary })
  ] }), _ = u ? /* @__PURE__ */ r("button", { type: "button", className: o.toolChip, "aria-expanded": s, "aria-controls": a, onClick: () => l((k) => !k), children: w }) : /* @__PURE__ */ r("span", { className: o.toolChip, children: w }), b = c && n && V(t);
  return /* @__PURE__ */ N("div", { className: o.tool, children: [
    b ? /* @__PURE__ */ N("div", { className: o.toolRow, children: [
      _,
      /* @__PURE__ */ r(vo, { tool: e, reply: t })
    ] }) : _,
    u && /* @__PURE__ */ r(xe, { open: s, id: a, children: /* @__PURE__ */ N("div", { className: o.toolDetail, children: [
      e.sources?.length ? /* @__PURE__ */ r("ol", { className: o.sourceList, children: e.sources.map((k, v) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ N("a", { className: o.sourceRow, href: k.url, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ r("span", { className: o.sourceRowIndex, children: v + 1 }),
        k.mark != null && /* @__PURE__ */ r("span", { className: o.sourceMark, "aria-hidden": "true", children: k.mark }),
        /* @__PURE__ */ r("span", { className: o.sourceRowTitle, children: k.title }),
        /* @__PURE__ */ r("span", { className: o.sourceRowDomain, children: Rt(k) })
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
  const { modelOf: t } = Q(), n = t(e.model), [s, l] = R(!1), a = kt(), d = e.status === "thinking" && e.thoughtFor == null, c = d ? "Thinking" : e.thoughtFor != null ? `Thought for ${_o(e.thoughtFor)}` : e.reasoning ? "Reasoning" : null, p = c && /* @__PURE__ */ r(X, { swapKey: c, className: o.thoughtLabel, children: d ? /* @__PURE__ */ r(vt, { display: "inline-block", children: c }) : c });
  return /* @__PURE__ */ N("div", { className: o.reasoning, children: [
    /* @__PURE__ */ N("div", { className: o.replyHead, "data-unmarked": !n || void 0, hidden: !n && !p, children: [
      n && /* @__PURE__ */ r("span", { className: o.replyMark, "aria-hidden": !0, children: n.mark ?? /* @__PURE__ */ r("span", { className: o.markDot }) }),
      /* @__PURE__ */ r("span", { className: o.srOnly, children: n?.name ?? "Assistant" }),
      e.reasoning ? /* @__PURE__ */ N("button", { type: "button", className: o.thought, "aria-expanded": s, "aria-controls": a, onClick: () => l((m) => !m), children: [
        p,
        /* @__PURE__ */ r(_t, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.thoughtChevron })
      ] }) : p && /* @__PURE__ */ r("span", { className: o.thoughtStatic, children: p })
    ] }),
    V(e) && /* @__PURE__ */ r(No, { text: e.statusText }),
    e.reasoning && /* @__PURE__ */ r(xe, { open: s, id: a, children: /* @__PURE__ */ r("p", { className: o.reasoningText, children: e.reasoning }) })
  ] });
}
function yo({
  turnId: e,
  active: t,
  count: n,
  reply: s,
  feedback: l,
  rateable: a,
  meta: d,
  versionsOnly: c
}) {
  const p = Q(), m = (u) => p.rate(s, l === u ? null : u);
  return /* @__PURE__ */ N("div", { className: o.actions, children: [
    n > 1 && /* @__PURE__ */ N("div", { role: "group", "aria-label": `Version ${t + 1} of ${n}`, className: o.versions, children: [
      /* @__PURE__ */ r(H, { label: "Previous version", disabled: t === 0, onClick: () => p.switchVersion(e, t - 1), children: /* @__PURE__ */ r(tn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      /* @__PURE__ */ N("span", { className: o.versionCount, "aria-hidden": !0, children: [
        t + 1,
        " / ",
        n
      ] }),
      /* @__PURE__ */ r(H, { label: "Next version", disabled: t === n - 1, onClick: () => p.switchVersion(e, t + 1), children: /* @__PURE__ */ r(_t, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
    ] }),
    !c && /* @__PURE__ */ N("div", { className: O(o.actionGroup, o.hoverable), children: [
      /* @__PURE__ */ r(We, { text: s.content, what: "Reply" }),
      /* @__PURE__ */ r(H, { label: "Retry", onClick: () => p.retry(e), children: /* @__PURE__ */ r(nn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      a && /* @__PURE__ */ N(pt, { children: [
        /* @__PURE__ */ r(H, { label: "Good response", "aria-pressed": l === "up", onClick: () => m("up"), children: /* @__PURE__ */ r(rn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
        /* @__PURE__ */ r(H, { label: "Bad response", "aria-pressed": l === "down", onClick: () => m("down"), children: /* @__PURE__ */ r(sn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] })
    ] }),
    d != null && d !== !1 && /* @__PURE__ */ r("div", { className: o.meta, children: d })
  ] });
}
function Co({ turnId: e, active: t, count: n, reply: s, reveal: l, feedback: a, options: d }) {
  const c = Q(), p = l?.live ? l : null, m = p ? s.content.slice(0, p.shown) : s.content, u = !V(s) && !p, w = u ? d.renderMeta?.(s) : null, _ = s.status === "error";
  return /* @__PURE__ */ N("div", { className: o.reply, children: [
    /* @__PURE__ */ r(bo, { reply: s }),
    s.tools?.length ? /* @__PURE__ */ r("div", { className: o.tools, children: s.tools.map((b) => /* @__PURE__ */ r(wo, { tool: b, reply: s, approvable: d.approvable }, b.id)) }) : null,
    m && /* @__PURE__ */ r(fo, { text: m, sources: s.sources, cuts: p ? p.cuts : null }),
    s.status === "error" && /* @__PURE__ */ N("div", { className: o.error, children: [
      /* @__PURE__ */ r(ze, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.errorIcon }),
      /* @__PURE__ */ N("div", { className: o.errorText, children: [
        /* @__PURE__ */ r("span", { className: o.errorTitle, children: "Reply failed" }),
        s.error && /* @__PURE__ */ r("span", { className: o.errorMessage, children: s.error })
      ] }),
      /* @__PURE__ */ r(pe, { variant: "secondary", size: "xs", onClick: () => c.retry(e), children: "Retry" })
    ] }),
    s.status === "stopped" && u && /* @__PURE__ */ r("p", { className: o.stopped, children: "Stopped" }),
    u && (!_ || n > 1 || w != null && w !== !1) && /* @__PURE__ */ r(
      yo,
      {
        turnId: e,
        active: t,
        count: n,
        reply: s,
        feedback: a,
        rateable: d.rateable,
        meta: w,
        versionsOnly: _
      }
    )
  ] });
}
const xo = ye(function({
  turnId: t,
  versionId: n,
  active: s,
  count: l,
  user: a,
  reply: d,
  index: c,
  last: p,
  reveal: m,
  feedback: u,
  editing: w,
  options: _
}) {
  const b = V(d) || !!m?.live;
  return /* @__PURE__ */ r("article", { className: o.turn, "aria-label": `Message ${c + 1}`, "aria-busy": b || void 0, "data-last": p || void 0, children: /* @__PURE__ */ N("div", { className: o.turnBody, children: [
    /* @__PURE__ */ r(go, { turnId: t, message: a, editing: w }),
    d && /* @__PURE__ */ r(Co, { turnId: t, active: s, count: l, reply: d, reveal: m, feedback: u, options: _ })
  ] }, n) });
});
let Io = 0;
const ae = (e) => `${e}-${Date.now().toString(36)}${(Io++).toString(36)}`, Y = "chat-open";
function Ee(e) {
  if (e.title) return e.title;
  const t = e.thread?.versions[e.thread.active].user.content.replace(/[`*]/g, "").trim();
  if (!t) return "New chat";
  const n = t.split(/\s+/).slice(0, 6).join(" ");
  return n.length > 40 ? `${n.slice(0, 39).trimEnd()}…` : n.length < t.length ? `${n}…` : n;
}
function To() {
  const [e, t] = R(""), n = I(!1), s = B((l) => {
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
  initialMessages: a,
  title: d,
  history: c,
  suggestions: p,
  greeting: m = "What are we working on?",
  placeholder: u = "Ask anything",
  onAttach: w,
  accept: _,
  onMessagesChange: b,
  renderMeta: k,
  onFeedback: v,
  onModelChange: y,
  onNewChat: M,
  onApprove: S,
  onDeny: $,
  fill: z,
  className: A
}) {
  const W = pn(), f = I(null);
  f.current ??= [
    { id: Y, title: d, group: c?.[0]?.group, thread: it(a ?? []), scroll: null },
    ...(c ?? []).map((i) => ({ id: i.id, title: i.title, group: i.group, thread: it(i.messages), scroll: null }))
  ];
  const [K, Mt] = R(f.current), me = B((i) => {
    f.current = i(f.current), Mt(f.current);
  }, []), fe = B(
    (i, h) => me((g) => g.map((T) => T.id === i ? { ...T, thread: h(T.thread) } : T)),
    [me]
  ), [E, Ke] = R(Y), Pe = I(Y), [Lt, Ue] = R(!1), [$t, At] = R(s ?? t?.[0]?.id), _e = n ?? $t, ke = t?.find((i) => i.id === _e), [Et, Dt] = R({}), [Bt, Ie] = R(null), [Z, qe] = R(null), ee = I(null), [zt, D] = To(), Ve = I(null), Ge = I(null), Ye = I(null), Te = I(null), P = Ps(Ge, Ye, W), Wt = B((i) => (Ge.current = i, un(i)), []), te = K.find((i) => i.id === E) ?? K[0], Je = Z && K.find((i) => i.id === Z.chatId)?.thread, ne = Z && Je ? le(Je, Z.replyId) : void 0, Ot = J(
    () => ne ? { id: ne.id, content: ne.content, final: !V(ne) } : null,
    [ne]
  ), Ft = B(
    (i) => {
      f.current.map((g) => le(g.thread, i)).find(Boolean)?.status === "done" && D("Reply finished"), ee.current?.replyId === i && (ee.current = null), qe((g) => g?.replyId === i ? null : g);
    },
    [D]
  ), re = to(Ot, Ft), se = I(re), oe = (i) => (performance.now() - i.started) / 1e3, G = (i) => {
    if (i !== Pe.current || !b) return;
    const h = f.current.find((g) => g.id === i)?.thread ?? null;
    b(at(h).filter((g) => !V(g)));
  }, Re = () => {
    const i = ee.current;
    if (!i) return;
    i.controller.abort();
    const h = le(f.current.find((C) => C.id === i.chatId)?.thread ?? null, i.replyId), g = se.current?.id === i.replyId && se.current.live;
    if (!h || !V(h) && !g) return;
    const T = se.current?.id === i.replyId ? se.current.shown : 0;
    fe(i.chatId, (C) => lt(C, i.replyId, (q) => Js(q, T, oe(i)))), D("Reply stopped"), G(i.chatId);
  }, ge = (i, h) => {
    Re();
    const g = { id: ae("reply"), role: "assistant", content: "", ..._e ? { model: _e } : {}, status: "thinking" };
    let T = null;
    fe(i, (x) => T = h(x, g)), Ie(null), P.stick();
    const C = { chatId: i, replyId: g.id, controller: new AbortController(), started: performance.now() };
    ee.current = C, qe({ chatId: i, replyId: g.id }), D(ke ? `${ke.name} is replying` : "Replying"), G(i);
    const q = at(T).filter((x) => x.id !== g.id), Pt = () => le(f.current.find((x) => x.id === i)?.thread ?? null, g.id), tt = (x) => fe(i, (F) => lt(F, g.id, x)), Le = (x) => {
      tt(x), L.current.report(i);
    }, { signal: ve } = C.controller;
    (async () => {
      try {
        for await (const x of e(q, { signal: ve, model: ke, replyId: g.id })) {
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
        Le(($e) => It($e, F, oe(C))), D(`Reply failed: ${F}`);
      }
    })();
  }, Se = (i, h) => Ne(f.current.find((g) => g.id === i)?.thread ?? null).find((g) => g.turn.id === h), Ht = (i, h = []) => {
    const g = { id: ae("user"), role: "user", content: i, ...h.length ? { attachments: h } : {} };
    ge(E, (T, C) => He(T, Tt(g, C)));
  }, Qe = (i, h) => {
    if (i === E) return;
    const g = P.position();
    me(
      (T) => T.flatMap((C) => C.id !== E ? [C] : C.thread || C.id === Y ? [{ ...C, scroll: g }] : [])
    ), Ie(null), D(h), Pe.current = i, G(i), W ? Ke(i) : (Ue(!0), window.setTimeout(() => {
      Ke(i), Ue(!1);
    }, 100));
  }, Xe = {
    modelOf: (i) => t?.find((h) => h.id === i),
    report: G,
    copy: async (i, h) => {
      try {
        return await navigator.clipboard.writeText(i), D(`${h} copied`), !0;
      } catch {
        return D(`Couldn't copy the ${h.toLowerCase()}`), !1;
      }
    },
    retry: (i) => {
      const h = Se(E, i);
      if (!h) return;
      const g = { ...h.version.user, id: ae("user") };
      ge(E, (T, C) => ct(T, i, g, C));
    },
    edit: (i, h) => {
      const g = Se(E, i);
      if (!g) return;
      const T = { ...g.version.user, id: ae("user"), content: h };
      ge(E, (C, q) => ct(C, i, T, q)), Te.current?.focus();
    },
    setEditing: Ie,
    switchVersion: (i, h) => {
      const g = Se(E, i);
      g && (fe(E, (T) => ro(T, i, h)), D(`Version ${h + 1} of ${g.turn.versions.length}`), G(E));
    },
    rate: (i, h) => {
      Dt((g) => ({ ...g, [i.id]: h })), v?.(i, h), D(h === "up" ? "Marked as a good response" : h === "down" ? "Marked as a bad response" : "Rating cleared");
    },
    approve: (i, h) => S?.(i, h),
    deny: (i, h) => $?.(i, h),
    send: Ht,
    stop: Re,
    openChat: (i) => {
      const h = f.current.find((g) => g.id === i);
      h && Qe(i, `Opened ${Ee(h)}`);
    },
    newChat: () => {
      if (M?.(), c || Re(), !te.thread) {
        G(E), Te.current?.focus();
        return;
      }
      const i = { id: ae("chat"), group: c?.[0]?.group, thread: null, scroll: null };
      me((h) => [i, ...h]), Qe(i.id, "New chat");
    },
    answerTrailing: (i) => ge(Y, (h, g) => no(h, i, g)),
    pickModel: (i) => {
      const h = t?.find((g) => g.id === i);
      !h || h.id === _e || (n === void 0 && At(i), y?.(h), D(`Model: ${h.name}`));
    }
  }, L = I(Xe);
  ue(() => {
    L.current = Xe, se.current = re;
  });
  const U = J(
    () => ({
      modelOf: (i) => L.current.modelOf(i),
      copy: (i, h) => L.current.copy(i, h),
      retry: (i) => L.current.retry(i),
      edit: (i, h) => L.current.edit(i, h),
      setEditing: (i) => L.current.setEditing(i),
      switchVersion: (i, h) => L.current.switchVersion(i, h),
      rate: (i, h) => L.current.rate(i, h),
      approve: (i, h) => L.current.approve(i, h),
      deny: (i, h) => L.current.deny(i, h),
      send: (i, h) => L.current.send(i, h),
      stop: () => L.current.stop(),
      openChat: (i) => L.current.openChat(i),
      newChat: () => L.current.newChat(),
      pickModel: (i) => L.current.pickModel(i)
    }),
    []
  );
  ue(() => {
    P.place(f.current.find((i) => i.id === E)?.scroll ?? null);
  }, [E, P.place]), j(() => {
    const i = Ve.current;
    if (!i) return;
    const h = new IntersectionObserver(
      ([g]) => {
        if (!g.isIntersecting) return;
        h.disconnect();
        const T = f.current.find((q) => q.id === Y), C = Ne(T?.thread ?? null).at(-1);
        C && !C.version.reply && L.current.answerTrailing(C.version.id);
      },
      { threshold: 0.2 }
    );
    return h.observe(i), () => h.disconnect();
  }, []), j(() => () => ee.current?.controller.abort(), []);
  const jt = J(
    () => K.filter((i) => i.thread).map((i) => ({ id: i.id, title: Ee(i), group: i.group })),
    [K]
  ), Me = Ne(te.thread), Ze = v != null, et = S != null && $ != null, Kt = J(() => ({ rateable: Ze, approvable: et, renderMeta: k }), [Ze, et, k]);
  return /* @__PURE__ */ r(wt, { value: U, children: /* @__PURE__ */ r(ce.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ N("section", { ref: Ve, "aria-label": "AI chat", className: O(o.root, A), "data-fill": z || void 0, children: [
    /* @__PURE__ */ r(
      Vs,
      {
        title: Ee(te),
        chats: c ? jt : null,
        openId: te.id,
        modelPicker: l,
        model: ke,
        models: t,
        onOpenChat: U.openChat,
        onNewChat: U.newChat,
        onModel: U.pickModel
      }
    ),
    /* @__PURE__ */ N("div", { className: o.body, children: [
      /* @__PURE__ */ r("div", { ref: Wt, className: o.scroller, children: /* @__PURE__ */ r("div", { ref: Ye, className: o.content, children: /* @__PURE__ */ r("div", { className: o.pane, "data-leaving": Lt || void 0, children: Me.length ? /* @__PURE__ */ r("div", { className: o.thread, children: Me.map(({ turn: i, version: h }, g) => /* @__PURE__ */ r(
        xo,
        {
          turnId: i.id,
          versionId: h.id,
          active: i.active,
          count: i.versions.length,
          user: h.user,
          reply: h.reply,
          index: g,
          last: g === Me.length - 1,
          reveal: re && h.reply?.id === re.id ? re : null,
          feedback: h.reply ? Et[h.reply.id] ?? null : null,
          editing: Bt === i.id,
          options: Kt
        },
        i.id
      )) }) : /* @__PURE__ */ N("div", { className: o.empty, children: [
        /* @__PURE__ */ r("h2", { className: o.greeting, children: m }),
        p?.length ? /* @__PURE__ */ r("div", { className: o.suggestions, children: p.slice(0, 3).map((i) => /* @__PURE__ */ N(
          "button",
          {
            type: "button",
            className: o.suggestion,
            onClick: () => {
              i.onSelect && dn(i.onSelect), U.send(i.prompt ?? i.label, []);
            },
            children: [
              i.icon != null && /* @__PURE__ */ r("span", { className: o.suggestionIcon, "aria-hidden": "true", children: i.icon }),
              i.label
            ]
          },
          i.label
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
          children: /* @__PURE__ */ r(an, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 })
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
        onAttach: w,
        accept: _,
        announce: D,
        fieldRef: Te
      }
    ) }),
    /* @__PURE__ */ r("p", { role: "status", className: o.srOnly, children: zt })
  ] }) }) });
}
export {
  Po as AiChat
};
