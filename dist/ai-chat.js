import "./ai-chat.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as g, Fragment as _t } from "react/jsx-runtime";
import * as J from "@radix-ui/react-tooltip";
import { IconCheck as en, IconCopy as tn, IconFileText as nn, IconLoader2 as wt, IconAlertCircle as Fe, IconX as rn, IconPaperclip as sn, IconSquare as on, IconArrowUp as an, IconChevronDown as gt, IconEdit as kt, IconPencil as ln, IconChevronRight as bt, IconShieldQuestion as cn, IconTool as dn, IconChevronLeft as un, IconRotate as hn, IconThumbUp as pn, IconThumbDown as mn, IconClock as fn, IconArrowDown as vn } from "@tabler/icons-react";
/* empty css                               */
import { createContext as _n, useContext as wn, useState as T, useRef as x, useEffect as F, useLayoutEffect as pe, useCallback as B, memo as xe, useMemo as Q, Fragment as at, useId as Nt, useImperativeHandle as gn } from "react";
import { flushSync as kn } from "react-dom";
import { o as bn } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as Nn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as yn } from "@ui-sdk/core";
import { S as Ie } from "./chunks/swap-BgkkopKK.js";
import { Tooltip as zn } from "./tooltip.js";
import { DropdownMenu as yt } from "./dropdown-menu.js";
import { Button as me } from "./button.js";
import { T as zt } from "./chunks/text-shimmer-2YCom34d.js";
import { usePuiPortalProps as Cn } from "./theme.js";
const xn = "_root_wzlv7_4", In = "_composerRoot_wzlv7_5", Tn = "_srOnly_wzlv7_44", Rn = "_chip_wzlv7_56", Sn = "_headerButton_wzlv7_57", Mn = "_action_wzlv7_58", Ln = "_thought_wzlv7_59", $n = "_toolChip_wzlv7_60", An = "_labelButton_wzlv7_61", Dn = "_roundButton_wzlv7_62", En = "_suggestion_wzlv7_63", Bn = "_attachmentRemove_wzlv7_64", Wn = "_jump_wzlv7_65", On = "_send_wzlv7_66", Hn = "_header_wzlv7_57", Fn = "_spacer_wzlv7_134", jn = "_title_wzlv7_160", Kn = "_chipChevron_wzlv7_170", Pn = "_titleSlot_wzlv7_179", Un = "_titleText_wzlv7_182", qn = "_chipMark_wzlv7_188", Vn = "_replyMark_wzlv7_195", Gn = "_sourceMark_wzlv7_196", Yn = "_toolMark_wzlv7_197", Jn = "_suggestionIcon_wzlv7_198", Qn = "_menu_wzlv7_212", Xn = "_swap_wzlv7_218", Zn = "_swapItem_wzlv7_225", er = "_glyph_wzlv7_251", tr = "_glyphItem_wzlv7_256", nr = "_body_wzlv7_282", rr = "_scroller_wzlv7_289", sr = "_content_wzlv7_297", or = "_pane_wzlv7_303", ir = "_thread_wzlv7_321", ar = "_turn_wzlv7_332", lr = "_turnBody_wzlv7_336", cr = "_userRow_wzlv7_351", dr = "_userLine_wzlv7_357", ur = "_userActions_wzlv7_364", hr = "_bubble_wzlv7_369", pr = "_bubbleText_wzlv7_377", mr = "_sentAttachments_wzlv7_382", fr = "_attachments_wzlv7_383", vr = "_sentImage_wzlv7_396", _r = "_editCard_wzlv7_408", wr = "_editActions_wzlv7_424", gr = "_reply_wzlv7_195", kr = "_replyHead_wzlv7_439", br = "_reasoning_wzlv7_455", Nr = "_fold_wzlv7_455", yr = "_markDot_wzlv7_467", zr = "_thoughtStatic_wzlv7_475", Cr = "_thoughtLabel_wzlv7_487", xr = "_thoughtChevron_wzlv7_490", Ir = "_statusLine_wzlv7_499", Tr = "_statusIcon_wzlv7_519", Rr = "_reasoningText_wzlv7_523", Sr = "_markdown_wzlv7_533", Mr = "_heading_wzlv7_536", Lr = "_strong_wzlv7_539", $r = "_foldInner_wzlv7_554", Ar = "_tools_wzlv7_561", Dr = "_tool_wzlv7_60", Er = "_toolIcon_wzlv7_590", Br = "_toolName_wzlv7_594", Wr = "_toolError_wzlv7_597", Or = "_toolWaiting_wzlv7_600", Hr = "_toolRow_wzlv7_604", Fr = "_approval_wzlv7_611", jr = "_toolMarks_wzlv7_620", Kr = "_toolSummary_wzlv7_630", Pr = "_spinner_wzlv7_636", Ur = "_toolDetail_wzlv7_644", qr = "_sourceList_wzlv7_650", Vr = "_sourceRow_wzlv7_658", Gr = "_sourceRowIndex_wzlv7_676", Yr = "_sourceRowTitle_wzlv7_683", Jr = "_sourceRowDomain_wzlv7_689", Qr = "_io_wzlv7_695", Xr = "_ioLabel_wzlv7_699", Zr = "_ioPre_wzlv7_704", es = "_paragraph_wzlv7_725", ts = "_list_wzlv7_727", ns = "_inlineCode_wzlv7_750", rs = "_chunk_wzlv7_761", ss = "_cites_wzlv7_770", os = "_cite_wzlv7_770", is = "_sourceCard_wzlv7_799 _surface_1a7cq_2", as = "_sourceHead_wzlv7_817", ls = "_sourceDomain_wzlv7_830", cs = "_sourceIndex_wzlv7_836", ds = "_sourceTitle_wzlv7_840", us = "_sourceSnippet_wzlv7_843", hs = "_codeBlock_wzlv7_849", ps = "_codeHead_wzlv7_856", ms = "_codeLang_wzlv7_865", fs = "_codePre_wzlv7_876", vs = "_tokKeyword_wzlv7_884", _s = "_tokNumber_wzlv7_887", ws = "_tokString_wzlv7_890", gs = "_tokComment_wzlv7_893", ks = "_error_wzlv7_898", bs = "_errorIcon_wzlv7_909", Ns = "_errorText_wzlv7_913", ys = "_errorTitle_wzlv7_918", zs = "_errorMessage_wzlv7_921", Cs = "_stopped_wzlv7_924", xs = "_actions_wzlv7_933", Is = "_meta_wzlv7_945", Ts = "_actionGroup_wzlv7_982", Rs = "_versions_wzlv7_999", Ss = "_versionCount_wzlv7_1003", Ms = "_hoverable_wzlv7_1011", Ls = "_empty_wzlv7_1029", $s = "_greeting_wzlv7_1038", As = "_suggestions_wzlv7_1046", Ds = "_dock_wzlv7_1098", Es = "_composer_wzlv7_5", Bs = "_attachment_wzlv7_64", Ws = "_attachmentThumb_wzlv7_1141", Os = "_attachmentLead_wzlv7_1149", Hs = "_attachmentBusy_wzlv7_1168", Fs = "_attachmentError_wzlv7_1171", js = "_attachmentIcon_wzlv7_1174", Ks = "_attachmentName_wzlv7_1178", Ps = "_attachmentSize_wzlv7_1184", Us = "_composerRow_wzlv7_1196", qs = "_field_wzlv7_1210", Vs = "_input_wzlv7_1216", Gs = "_editField_wzlv7_1248", Ys = "_modelName_wzlv7_1300", o = {
  root: xn,
  composerRoot: In,
  srOnly: Tn,
  chip: Rn,
  headerButton: Sn,
  action: Mn,
  thought: Ln,
  toolChip: $n,
  labelButton: An,
  roundButton: Dn,
  suggestion: En,
  attachmentRemove: Bn,
  jump: Wn,
  send: On,
  header: Hn,
  spacer: Fn,
  title: jn,
  chipChevron: Kn,
  titleSlot: Pn,
  titleText: Un,
  chipMark: qn,
  replyMark: Vn,
  sourceMark: Gn,
  toolMark: Yn,
  suggestionIcon: Jn,
  menu: Qn,
  swap: Xn,
  swapItem: Zn,
  glyph: er,
  glyphItem: tr,
  body: nr,
  scroller: rr,
  content: sr,
  pane: or,
  thread: ir,
  turn: ar,
  turnBody: lr,
  userRow: cr,
  userLine: dr,
  userActions: ur,
  bubble: hr,
  bubbleText: pr,
  sentAttachments: mr,
  attachments: fr,
  sentImage: vr,
  editCard: _r,
  editActions: wr,
  reply: gr,
  replyHead: kr,
  reasoning: br,
  fold: Nr,
  markDot: yr,
  thoughtStatic: zr,
  thoughtLabel: Cr,
  thoughtChevron: xr,
  statusLine: Ir,
  statusIcon: Tr,
  reasoningText: Rr,
  markdown: Sr,
  heading: Mr,
  strong: Lr,
  foldInner: $r,
  tools: Ar,
  tool: Dr,
  toolIcon: Er,
  toolName: Br,
  toolError: Wr,
  toolWaiting: Or,
  toolRow: Hr,
  approval: Fr,
  toolMarks: jr,
  toolSummary: Kr,
  spinner: Pr,
  toolDetail: Ur,
  sourceList: qr,
  sourceRow: Vr,
  sourceRowIndex: Gr,
  sourceRowTitle: Yr,
  sourceRowDomain: Jr,
  io: Qr,
  ioLabel: Xr,
  ioPre: Zr,
  paragraph: es,
  list: ts,
  inlineCode: ns,
  chunk: rs,
  cites: ss,
  cite: os,
  sourceCard: is,
  sourceHead: as,
  sourceDomain: ls,
  sourceIndex: cs,
  sourceTitle: ds,
  sourceSnippet: us,
  codeBlock: hs,
  codeHead: ps,
  codeLang: ms,
  codePre: fs,
  tokKeyword: vs,
  tokNumber: _s,
  tokString: ws,
  tokComment: gs,
  error: ks,
  errorIcon: bs,
  errorText: Ns,
  errorTitle: ys,
  errorMessage: zs,
  stopped: Cs,
  actions: xs,
  meta: Is,
  actionGroup: Ts,
  versions: Rs,
  versionCount: Ss,
  hoverable: Ms,
  empty: Ls,
  greeting: $s,
  suggestions: As,
  dock: Ds,
  composer: Es,
  attachment: Bs,
  attachmentThumb: Ws,
  attachmentLead: Os,
  attachmentBusy: Hs,
  attachmentError: Fs,
  attachmentIcon: js,
  attachmentName: Ks,
  attachmentSize: Ps,
  composerRow: Us,
  field: qs,
  input: Vs,
  editField: Gs,
  modelName: Ys
}, O = (...e) => e.filter(Boolean).join(" "), Ct = _n(null);
function X() {
  const e = wn(Ct);
  if (!e) throw new Error("AI chat parts render inside AiChat.");
  return e;
}
const Js = { omega: 30, eps: 0.05 };
function Z({ swapKey: e, className: t, children: r }) {
  return /* @__PURE__ */ n(Ie, { swapKey: e, className: O(o.swap, t), itemClassName: o.swapItem, width: Js, children: r });
}
function Te({ open: e, id: t, className: r, children: s }) {
  return /* @__PURE__ */ n("div", { id: t, className: o.fold, "data-open": e || void 0, inert: !e || void 0, children: /* @__PURE__ */ n("div", { className: O(o.foldInner, r), children: s }) });
}
function P({ label: e, className: t, children: r, ...s }) {
  return /* @__PURE__ */ n(zn, { content: e, children: /* @__PURE__ */ n("button", { type: "button", ...s, "aria-label": e, className: O(o.action, t), children: r }) });
}
function je({ text: e, what: t, withLabel: r, className: s }) {
  const { copy: l } = X(), [d, a] = T(!1), c = x(0);
  F(() => () => clearTimeout(c.current), []);
  const h = async () => {
    await l(e, t) && (a(!0), clearTimeout(c.current), c.current = window.setTimeout(() => a(!1), 1600));
  }, m = /* @__PURE__ */ n(Ie, { swapKey: d ? "done" : "copy", className: o.glyph, itemClassName: o.glyphItem, children: d ? /* @__PURE__ */ n(en, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) : /* @__PURE__ */ n(tn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) });
  return r ? /* @__PURE__ */ g("button", { type: "button", className: O(o.labelButton, s), onClick: h, children: [
    m,
    /* @__PURE__ */ n(Z, { swapKey: d ? "Copied" : "Copy", children: d ? "Copied" : "Copy" })
  ] }) : /* @__PURE__ */ n(P, { label: "Copy", className: s, onClick: h, children: m });
}
function Qs(e) {
  if (e != null)
    return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
const Ke = (e) => !!e.type?.startsWith("image/");
function lt(e, t) {
  if (!t?.trim()) return !0;
  const r = e.name.toLowerCase(), s = e.type.toLowerCase();
  return t.split(",").some((l) => {
    const d = l.trim().toLowerCase();
    return d ? d.startsWith(".") ? r.endsWith(d) : d.endsWith("/*") ? s.startsWith(d.slice(0, -1)) : s === d : !1;
  });
}
const Be = (e) => e.map((t) => t.name).join(", ");
let Xs = 0;
const ct = () => `draft-${(Xs++).toString(36)}`;
function Zs({ accept: e, onAttach: t, announce: r }) {
  const [s, l] = T([]), d = x(s);
  pe(() => {
    d.current = s;
  });
  const a = x(!0);
  F(() => (a.current = !0, () => {
    a.current = !1;
    for (const u of d.current) u.preview && URL.revokeObjectURL(u.preview);
  }), []);
  const c = B(
    (u) => {
      const k = u.filter((w) => lt(w, e)), f = u.filter((w) => !lt(w, e));
      if (f.length && r(`Can't attach ${Be(f)}: this chat doesn't accept that file type`), !k.length) return;
      const N = k.map((w) => ({
        key: ct(),
        status: t ? "uploading" : "ready",
        file: { name: w.name, size: w.size, ...w.type ? { type: w.type } : {} },
        preview: Ke(w) ? URL.createObjectURL(w) : void 0
      }));
      if (l((w) => [...w, ...N]), !t) {
        f.length || r(`Attached ${Be(k)}`);
        return;
      }
      const v = new Set(N.map((w) => w.key));
      t(k).then(
        (w) => {
          if (a.current) {
            for (const y of N.slice(w.length)) y.preview && URL.revokeObjectURL(y.preview);
            l((y) => {
              const M = new Set(y.filter(($) => v.has($.key)).map(($) => $.key)), R = w.flatMap(
                ($, j) => N[j] && !M.has(N[j].key) ? [] : [{ key: N[j]?.key ?? ct(), status: "ready", file: $, preview: N[j]?.preview }]
              ), L = y.findIndex(($) => v.has($.key)), W = y.filter(($) => !v.has($.key));
              return L >= 0 && W.splice(L, 0, ...R), W;
            }), r(`Attached ${w.map((y) => y.name).join(", ")}`);
          }
        },
        (w) => {
          if (!a.current) return;
          const y = w instanceof Error ? w.message : String(w ?? "Upload failed");
          l((M) => M.map((R) => v.has(R.key) ? { ...R, status: "failed", error: y } : R)), r(`Couldn't upload ${Be(k)}: ${y}`);
        }
      );
    },
    [e, t, r]
  ), h = B((u) => {
    const k = d.current.find((f) => f.key === u);
    k?.preview && URL.revokeObjectURL(k.preview), l((f) => f.filter((N) => N.key !== u));
  }, []), m = B(() => {
    for (const u of d.current) u.preview && URL.revokeObjectURL(u.preview);
    l([]);
  }, []);
  return { drafts: s, add: c, remove: h, clear: m };
}
function xt({
  file: e,
  thumb: t,
  status: r = "ready",
  error: s,
  onRemove: l
}) {
  const d = Qs(e.size), [a, c] = T(!1), h = r !== "failed" && !a ? t : void 0;
  return /* @__PURE__ */ g("span", { className: o.attachment, "data-status": r, title: s, children: [
    /* @__PURE__ */ g("span", { className: o.attachmentLead, "aria-hidden": !0, children: [
      h ? /* @__PURE__ */ n("img", { src: h, alt: "", className: o.attachmentThumb, onError: () => c(!0) }) : r === "ready" && /* @__PURE__ */ n(nn, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentIcon }),
      r === "uploading" && /* @__PURE__ */ n(wt, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: O(o.spinner, h && o.attachmentBusy) }),
      r === "failed" && /* @__PURE__ */ n(Fe, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentError })
    ] }),
    /* @__PURE__ */ n("span", { className: o.attachmentName, children: e.name }),
    r === "uploading" && /* @__PURE__ */ n("span", { className: o.srOnly, children: ", uploading" }),
    r === "failed" && /* @__PURE__ */ g("span", { className: o.srOnly, children: [
      ", upload failed: ",
      s
    ] }),
    d && r !== "failed" && /* @__PURE__ */ n("span", { className: o.attachmentSize, children: d }),
    l && /* @__PURE__ */ n("button", { type: "button", className: o.attachmentRemove, "aria-label": `Remove ${e.name}`, onClick: l, children: /* @__PURE__ */ n(rn, { size: 13, strokeWidth: 2, "aria-hidden": !0 }) })
  ] });
}
function eo({ file: e }) {
  const [t, r] = T(!1);
  return Ke(e) && e.url && !t ? /* @__PURE__ */ n("img", { src: e.url, alt: e.name, className: o.sentImage, onError: () => r(!0) }) : /* @__PURE__ */ n(xt, { file: e });
}
function It({ value: e, onChange: t, label: r, placeholder: s, onKeyDown: l, fieldRef: d, className: a }) {
  return /* @__PURE__ */ n("div", { className: O(o.field, a), "data-value": e, children: /* @__PURE__ */ n(
    "textarea",
    {
      ref: d,
      rows: 1,
      "aria-label": r,
      placeholder: s,
      value: e,
      className: o.input,
      onChange: (c) => t(c.target.value),
      onKeyDown: l
    }
  ) });
}
const Tt = (e) => e.key === "Enter" && !e.shiftKey && !yn(e), ye = (e) => e.dataTransfer.types.includes("Files"), Rt = xe(function({ placeholder: t, busy: r, onSend: s, onStop: l, onAttach: d, accept: a, announce: c, fieldRef: h }) {
  const [m, u] = T(""), { drafts: k, add: f, remove: N, clear: v } = Zs({ accept: a, onAttach: d, announce: c }), [w, y] = T(!1), M = x(0), R = x(null), L = !!(m.trim() || k.length), W = k.some((b) => b.status === "uploading") ? "Wait for the upload to finish" : k.some((b) => b.status === "failed") ? "Remove the file that failed to upload" : null, $ = L && !W, j = () => {
    if (L) {
      if (W) return c(W);
      s(m.trim(), k.map((b) => b.file)), u(""), v();
    }
  };
  return /* @__PURE__ */ g(
    "form",
    {
      className: o.composer,
      "data-dropping": w || void 0,
      onSubmit: (b) => {
        b.preventDefault(), r && !L ? l() : j();
      },
      onPaste: (b) => {
        const ve = [...b.clipboardData.files];
        ve.length && (b.preventDefault(), f(ve));
      },
      onDragEnter: (b) => {
        ye(b) && (b.preventDefault(), M.current++, y(!0));
      },
      onDragOver: (b) => {
        ye(b) && (b.preventDefault(), b.dataTransfer.dropEffect = "copy");
      },
      onDragLeave: (b) => {
        !ye(b) || --M.current > 0 || (M.current = 0, y(!1));
      },
      onDrop: (b) => {
        ye(b) && (b.preventDefault(), M.current = 0, y(!1), f([...b.dataTransfer.files]));
      },
      children: [
        /* @__PURE__ */ n(Te, { open: k.length > 0, children: /* @__PURE__ */ n("ul", { className: o.attachments, "aria-label": "Attachments", children: k.map((b) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          xt,
          {
            file: b.file,
            thumb: Ke(b.file) ? b.preview ?? b.file.url : void 0,
            status: b.status,
            error: b.status === "failed" ? b.error : void 0,
            onRemove: () => N(b.key)
          }
        ) }, b.key)) }) }),
        /* @__PURE__ */ g("div", { className: o.composerRow, children: [
          /* @__PURE__ */ n(P, { label: "Attach files", className: o.roundButton, onClick: () => R.current?.click(), children: /* @__PURE__ */ n(sn, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
          /* @__PURE__ */ n(
            "input",
            {
              ref: R,
              type: "file",
              multiple: !0,
              hidden: !0,
              accept: a,
              onChange: (b) => {
                f([...b.target.files ?? []]), b.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ n(
            It,
            {
              value: m,
              onChange: u,
              label: "Message",
              placeholder: t,
              fieldRef: h,
              className: o.composerField,
              onKeyDown: (b) => {
                b.key === "Escape" && r ? (b.preventDefault(), l()) : Tt(b) && (b.preventDefault(), j());
              }
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: r ? "button" : "submit",
              className: o.send,
              "data-state": r ? "stop" : $ ? "ready" : "idle",
              "aria-label": r ? "Stop reply" : "Send message",
              title: !r && L && W ? W : void 0,
              disabled: !r && !$,
              onClick: r ? l : void 0,
              children: /* @__PURE__ */ n(Ie, { swapKey: r ? "stop" : "send", className: o.glyph, itemClassName: o.glyphItem, children: r ? /* @__PURE__ */ n(on, { size: 13, fill: "currentColor", strokeWidth: 0, "aria-hidden": !0 }) : /* @__PURE__ */ n(an, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
            }
          )
        ] })
      ]
    }
  );
});
function to(e, t, r) {
  const [s, l] = T(!1), d = x({ stuck: !0, raf: 0, top: 0, reduced: r });
  pe(() => {
    d.current.reduced = r;
  }, [r]);
  const a = B(() => {
    const u = d.current;
    if (u.raf) return;
    const k = () => {
      u.raf = 0;
      const f = e.current;
      if (!f || !u.stuck) return;
      const N = f.scrollHeight - f.clientHeight, v = N - f.scrollTop;
      if (v <= 1 || u.reduced) {
        f.scrollTop = N, u.top = f.scrollTop;
        return;
      }
      f.scrollTop += Math.max(1, v * 0.22), u.top = f.scrollTop, u.raf = requestAnimationFrame(k);
    };
    u.raf = requestAnimationFrame(k);
  }, [e]);
  F(() => {
    const u = e.current, k = t.current;
    if (!u || !k) return;
    const f = d.current, N = () => u.scrollHeight - u.clientHeight - u.scrollTop, v = () => {
      u.style.setProperty("--chat-viewport", `${u.clientHeight}px`), f.stuck ? a() : l(N() > 48);
    }, w = () => {
      const R = N();
      u.scrollTop < f.top - 2 && (f.stuck = !1), R < 2 && (f.stuck = !0), f.top = u.scrollTop, l(!f.stuck && R > 48);
    }, y = (R) => {
      R.deltaY < 0 && u.scrollHeight > u.clientHeight && (f.stuck = !1);
    }, M = new ResizeObserver(v);
    return M.observe(u), M.observe(k), u.addEventListener("scroll", w, { passive: !0 }), u.addEventListener("wheel", y, { passive: !0 }), () => {
      M.disconnect(), u.removeEventListener("scroll", w), u.removeEventListener("wheel", y), cancelAnimationFrame(f.raf), f.raf = 0;
    };
  }, [e, t, a]);
  const c = B(() => {
    d.current.stuck = !0, l(!1), a();
  }, [a]), h = B(
    (u) => {
      const k = e.current, f = d.current;
      k && (cancelAnimationFrame(f.raf), f.raf = 0, f.stuck = u == null, k.scrollTop = u ?? k.scrollHeight, f.top = k.scrollTop, l(u != null && k.scrollHeight - k.clientHeight - k.scrollTop > 48));
    },
    [e]
  ), m = B(() => d.current.stuck ? null : e.current?.scrollTop ?? null, [e]);
  return { away: s, stick: c, place: h, position: m };
}
const no = /* @__PURE__ */ n(kt, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 });
function ro(e, t, r, s) {
  const l = [{ label: "New chat", icon: no, onSelect: s }], d = /* @__PURE__ */ new Map();
  for (const a of e) d.set(a.group ?? "", [...d.get(a.group ?? "") ?? [], a]);
  for (const [a, c] of d)
    a && l.push({ type: "label", label: a, separatorBefore: !0 }), c.forEach(
      (h, m) => l.push({ label: h.title, current: h.id === t, onSelect: () => r(h.id), separatorBefore: !a && m === 0 })
    );
  return l;
}
const so = xe(function({ title: t, chats: r, openId: s, modelPicker: l, model: d, models: a, onOpenChat: c, onNewChat: h, onModel: m }) {
  const u = /* @__PURE__ */ n(Z, { swapKey: t, className: o.titleSlot, children: /* @__PURE__ */ n("span", { className: o.titleText, children: t }) });
  return /* @__PURE__ */ g("header", { className: o.header, children: [
    r ? /* @__PURE__ */ n(
      yt,
      {
        align: "start",
        contentClassName: o.menu,
        items: ro(r, s, c, h),
        trigger: /* @__PURE__ */ g("button", { type: "button", className: o.chip, "data-kind": "title", "aria-label": `Chats, current: ${t}`, children: [
          u,
          /* @__PURE__ */ n(gt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.chipChevron })
        ] })
      }
    ) : /* @__PURE__ */ n("span", { className: o.title, children: u }),
    /* @__PURE__ */ n("span", { className: o.spacer }),
    l ?? (d && a?.length ? /* @__PURE__ */ n(oo, { model: d, models: a, onModel: m }) : null),
    /* @__PURE__ */ n(P, { label: "New chat", className: o.headerButton, onClick: h, children: /* @__PURE__ */ n(kt, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
  ] });
});
function oo({ model: e, models: t, onModel: r }) {
  return /* @__PURE__ */ n(
    yt,
    {
      align: "end",
      contentClassName: o.menu,
      items: [
        {
          type: "radio",
          value: e.id,
          onValueChange: r,
          options: t.map((s) => ({ value: s.id, label: s.name, icon: s.mark, accessory: s.note }))
        }
      ],
      trigger: /* @__PURE__ */ g("button", { type: "button", className: o.chip, "data-kind": "model", "aria-label": `Model: ${e.name}`, children: [
        /* @__PURE__ */ g(Z, { swapKey: e.id, className: o.modelSlot, children: [
          e.mark != null && /* @__PURE__ */ n("span", { className: o.chipMark, children: e.mark }),
          /* @__PURE__ */ n("span", { className: o.modelName, children: e.name })
        ] }),
        /* @__PURE__ */ n(gt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.chipChevron })
      ] })
    }
  );
}
const St = (e) => Math.max(1, Math.round(e)), Mt = (e, t) => e.reasoning && e.thoughtFor == null ? { ...e, thoughtFor: St(t) } : e;
function Pe({ statusText: e, ...t }, r) {
  return Mt(t, r);
}
function dt(e, t, r) {
  switch (t.type) {
    case "reasoning":
      return { ...e, reasoning: (e.reasoning ?? "") + t.delta };
    case "reasoning-end":
      return { ...e, thoughtFor: t.seconds ?? St(r) };
    case "tool": {
      const s = e.tools ?? [], l = s.findIndex((d) => d.id === t.tool.id);
      return { ...e, tools: l < 0 ? [...s, t.tool] : s.map((d, a) => a === l ? { ...d, ...t.tool } : d) };
    }
    case "sources":
      return { ...e, sources: t.sources };
    case "text":
      return { ...Mt(e, r), content: e.content + t.delta, status: "streaming" };
    case "status": {
      const { statusText: s, ...l } = e;
      return t.text ? { ...l, statusText: t.text } : l;
    }
    case "error":
      return Lt(e, t.message, r);
  }
}
const io = (e, t) => ({ ...Pe(e, t), status: "done" }), Lt = (e, t, r) => ({
  ...Pe(e, r),
  status: "error",
  error: t
}), ao = (e, t, r) => ({
  ...Pe(e, r),
  content: e.content.slice(0, t),
  status: "stopped"
}), V = (e) => e?.status === "thinking" || e?.status === "streaming", Oe = (e) => e === " " || e === `
` || e === "	" || e === "\r";
function lo(e, t, r) {
  let s = t;
  for (; s < e.length && !Oe(e[s]); )
    if (e[s] === "`" && !e.startsWith("```", s)) {
      const l = e.indexOf("`", s + 1);
      if (l < 0) return r ? e.length : null;
      s = l + 1;
    } else s++;
  return s === e.length && !r ? null : s;
}
function co(e, t, r) {
  let s = t;
  for (; s > 0 && e[s - 1] === " "; ) s--;
  return s > 0 && e[s - 1] !== `
` ? !1 : /^(?:[-*+]|\d+[.)]|#{1,4}|```[\w+-]*|~~~[\w+-]*)$/.test(e.slice(t, r));
}
function uo(e, t, r, s) {
  let l = t, d = null;
  for (let a = 0; a < r; ) {
    let c = l;
    for (; c < e.length && Oe(e[c]); ) c++;
    if (c >= e.length) break;
    const h = lo(e, c, s);
    if (h === null) break;
    let m = h;
    for (; m < e.length && Oe(e[m]); ) m++;
    l = m, !co(e, c, h) && (a++, d = m);
  }
  return d;
}
const ce = 34, ho = 240;
function po(e, t) {
  const [r, s] = T(null), l = x(e), d = x(t);
  pe(() => {
    l.current = e, d.current = t;
  });
  const a = x({ reveal: null, raf: 0, timer: 0, last: 0, debt: 0, words: 3 }), c = e?.id, h = e?.content.length ?? 0, m = e?.final ?? !0;
  return F(() => {
    const u = a.current;
    return c && u.reveal?.id !== c && (u.reveal = { id: c, shown: 0, cuts: [0], live: !0 }, Object.assign(u, { last: 0, debt: 0, words: 3 }), s(u.reveal)), () => {
      cancelAnimationFrame(u.raf), clearTimeout(u.timer), u.raf = 0, u.timer = 0;
    };
  }, [c]), F(() => {
    const u = a.current;
    if (!c || u.reveal?.id !== c || !u.reveal.live || u.raf || u.timer) return;
    const k = (N) => {
      u.reveal = N, s(N);
    }, f = (N) => {
      u.raf = 0;
      const v = l.current, w = u.reveal;
      if (!v || !w || v.id !== w.id) return;
      u.debt = Math.min(u.debt + (u.last ? N - u.last : ce), ce * 2), u.last = N;
      let y = w.shown;
      const M = [...w.cuts];
      let R = !1;
      for (; u.debt >= ce; ) {
        u.debt -= ce;
        const L = uo(v.content, y, u.words, v.final) ?? (v.final && y < v.content.length ? v.content.length : null);
        if (L === null) {
          u.debt += ce, R = !0;
          break;
        }
        u.words = u.words === 3 ? 4 : 3, y = L, M.push(L);
      }
      y !== w.shown && k({ ...w, shown: y, cuts: M }), y < v.content.length && !R ? u.raf = requestAnimationFrame(f) : v.final && y >= v.content.length && (u.timer = window.setTimeout(() => {
        u.timer = 0, u.reveal?.id === w.id && (k({ ...u.reveal, live: !1 }), d.current(w.id));
      }, ho));
    };
    u.raf = requestAnimationFrame(f);
  }, [c, h, m]), r?.id === c ? r : null;
}
function $t(e, t) {
  return { id: e.id, versions: [{ id: e.id, user: e, reply: t, next: null }], active: 0 };
}
function ut(e) {
  let t = null;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (s.role !== "user") continue;
    const l = e[r + 1]?.role === "assistant" ? e[r + 1] : void 0;
    t = Ue(t, $t(s, l));
  }
  return t;
}
function ze(e) {
  const t = [];
  for (let r = e; r; ) {
    const s = r.versions[r.active];
    t.push({ turn: r, version: s }), r = s.next;
  }
  return t;
}
function ht(e) {
  return ze(e).flatMap(({ version: t }) => t.reply ? [t.user, t.reply] : [t.user]);
}
function Ue(e, t) {
  if (!e) return t;
  const r = e.versions[e.active];
  return qe(e, e.active, { ...r, next: Ue(r.next, t) });
}
function pt(e, t, r, s) {
  return fe(
    e,
    (l) => l.id === t ? { ...l, versions: [...l.versions, { id: r.id, user: r, reply: s, next: null }], active: l.versions.length } : void 0
  );
}
function mo(e, t, r) {
  return fe(e, (s) => {
    const l = s.versions.findIndex((d) => d.id === t);
    return l < 0 ? void 0 : qe(s, l, { ...s.versions[l], reply: r });
  });
}
function fo(e, t, r) {
  return fe(
    e,
    (s) => s.id === t ? { ...s, active: Math.max(0, Math.min(s.versions.length - 1, r)) } : void 0
  );
}
function mt(e, t, r) {
  return fe(e, (s) => {
    const l = s.versions.findIndex((a) => a.reply?.id === t);
    if (l < 0) return;
    const d = s.versions[l];
    return qe(s, l, { ...d, reply: r(d.reply) });
  });
}
function ue(e, t) {
  for (const r of e?.versions ?? []) {
    const s = r.reply?.id === t ? r.reply : ue(r.next, t);
    if (s) return s;
  }
}
function qe(e, t, r) {
  return { ...e, versions: e.versions.map((s, l) => l === t ? r : s) };
}
function fe(e, t) {
  if (!e) return e;
  const r = t(e);
  if (r) return r;
  let s = !1;
  const l = e.versions.map((d) => {
    const a = fe(d.next, t);
    return a === d.next ? d : (s = !0, { ...d, next: a });
  });
  return s ? { ...e, versions: l } : e;
}
function he(e, t, r, s = !1) {
  const l = [];
  let d = t;
  const a = (c) => {
    c > d && l.push({ kind: "text", at: d, text: e.slice(d, c) });
  };
  for (let c = t; c < r; ) {
    if (e.startsWith("**", c)) {
      const h = e.indexOf("**", c + 2), m = h >= 0 && h + 2 <= r;
      if (m || s && c + 2 < r) {
        const u = m ? h : r;
        a(c), l.push({ kind: "strong", at: c, children: he(e, c + 2, u, s) }), c = d = Math.min(r, u + 2);
        continue;
      }
    } else if (e[c] === "`") {
      const h = e.indexOf("`", c + 1);
      if (h > c + 1 && h < r) {
        a(c), l.push({ kind: "code", at: c, text: e.slice(c + 1, h) }), c = d = h + 1;
        continue;
      }
    } else if (e[c] === "[") {
      const h = /^\[(\d{1,2})\]/.exec(e.slice(c, Math.min(r, c + 4)));
      if (h) {
        a(c), l.push({ kind: "cite", at: c, n: Number(h[1]) }), c = d = c + h[0].length;
        continue;
      }
    }
    c++;
  }
  return a(r), l.filter((c, h) => !(c.kind === "text" && !c.text.trim() && l[h - 1]?.kind === "cite" && l[h + 1]?.kind === "cite"));
}
const ft = /^\s*(```|~~~)\s*([\w+-]*)\s*$/, vo = /^\s*([-*+]|(\d{1,3})[.)])\s+/, _o = /^#{1,4}\s+/;
function wo(e, t = !1) {
  const r = [];
  let s = 0;
  for (const h of e.split(`
`))
    r.push({ at: s, text: h }), s += h.length + 1;
  const l = [];
  let d = null, a = null;
  const c = () => {
    if (d && l.push({ kind: "paragraph", at: d.at, inlines: he(e, d.at, d.end, t) }), a) {
      const h = a.items.filter((m) => m.end > m.at).map((m) => ({ at: m.at, inlines: he(e, m.at, m.end, t) }));
      h.length && l.push({ kind: "list", at: a.at, ordered: a.ordered, start: a.start, items: h });
    }
    d = a = null;
  };
  for (let h = 0; h < r.length; h++) {
    const { at: m, text: u } = r[h], k = ft.exec(u);
    if (k) {
      c();
      let v = h + 1;
      for (; v < r.length && !ft.test(r[v].text); ) v++;
      const w = r.slice(h + 1, v).map((y) => y.text).join(`
`);
      w.trim() && l.push({ kind: "code", at: m, lang: k[2], code: w, codeAt: r[h + 1].at }), h = v;
      continue;
    }
    if (!u.trim()) {
      c();
      continue;
    }
    const f = _o.exec(u);
    if (f) {
      c(), l.push({ kind: "heading", at: m, inlines: he(e, m + f[0].length, m + u.length, t) });
      continue;
    }
    const N = vo.exec(u);
    if (N) {
      const v = N[2] != null;
      (d || a && a.ordered !== v) && c(), a ??= { at: m, ordered: v, start: v ? Number(N[2]) : 1, items: [] }, a.items.push({ at: m + N[0].length, end: m + u.length });
      continue;
    }
    a ? a.items[a.items.length - 1].end = m + u.length : d ? d.end = m + u.length : d = { at: m, end: m + u.length };
  }
  return c(), l;
}
function He({ at: e, text: t, cuts: r }) {
  if (!r) return t;
  const s = e + t.length;
  let l = 0, d = r.length;
  for (; l < d; ) {
    const c = l + d >> 1;
    r[c] <= e ? l = c + 1 : d = c;
  }
  const a = [];
  for (let c = e, h = l; c < s; h++) {
    const m = h < r.length && r[h] < s ? r[h] : s;
    a.push(
      /* @__PURE__ */ n("span", { className: o.chunk, children: t.slice(c - e, m - e) }, c)
    ), c = m;
  }
  return a;
}
const At = (e) => {
  if (e.domain) return e.domain;
  try {
    return new URL(e.url).hostname.replace(/^www\./, "");
  } catch {
    return;
  }
};
function go({ n: e, source: t }) {
  const r = Cn();
  if (!t) return /* @__PURE__ */ n("span", { className: o.cite, children: e });
  const s = At(t);
  return /* @__PURE__ */ g(J.Root, { disableHoverableContent: !0, children: [
    /* @__PURE__ */ n(J.Trigger, { asChild: !0, children: /* @__PURE__ */ n("a", { className: o.cite, href: t.url, target: "_blank", rel: "noreferrer", "aria-label": `Source ${e}: ${t.title}${s ? `, ${s}` : ""}`, children: e }) }),
    /* @__PURE__ */ n(J.Portal, { children: /* @__PURE__ */ g(J.Content, { ...r, side: "top", align: "center", sideOffset: 6, collisionPadding: 12, className: o.sourceCard, "aria-label": t.title, children: [
      /* @__PURE__ */ g("span", { className: o.sourceHead, children: [
        t.mark != null && /* @__PURE__ */ n("span", { className: o.sourceMark, "aria-hidden": "true", children: t.mark }),
        /* @__PURE__ */ n("span", { className: o.sourceDomain, children: s }),
        /* @__PURE__ */ n("span", { className: o.sourceIndex, children: e })
      ] }),
      /* @__PURE__ */ n("span", { className: o.sourceTitle, children: t.title }),
      t.snippet && /* @__PURE__ */ n("span", { className: o.sourceSnippet, children: t.snippet })
    ] }) })
  ] });
}
function Ce({ nodes: e, sources: t, cuts: r }) {
  const s = [];
  for (let l = 0; l < e.length; l++) {
    const d = e[l];
    if (d.kind !== "cite") {
      s.push(/* @__PURE__ */ n(ko, { node: d, sources: t, cuts: r }, d.at));
      continue;
    }
    const a = [];
    for (; e[l]?.kind === "cite"; l++) a.push(e[l]);
    l--, s.push(
      /* @__PURE__ */ n("span", { className: o.cites, children: a.map((c) => /* @__PURE__ */ n("span", { className: r ? o.chunk : void 0, children: /* @__PURE__ */ n(go, { n: c.n, source: t?.[c.n - 1] }) }, c.at)) }, d.at)
    );
  }
  return s;
}
function ko({ node: e, sources: t, cuts: r }) {
  switch (e.kind) {
    case "text":
      return /* @__PURE__ */ n(He, { at: e.at, text: e.text, cuts: r });
    case "strong":
      return /* @__PURE__ */ n("strong", { className: o.strong, children: /* @__PURE__ */ n(Ce, { nodes: e.children, sources: t, cuts: r }) });
    case "code":
      return /* @__PURE__ */ n("code", { className: r ? `${o.inlineCode} ${o.chunk}` : o.inlineCode, children: e.text });
  }
}
const vt = {
  sql: new Set(
    "add alter and as asc begin between by case check column commit constraint create default delete desc distinct drop else end exists foreign from group having if in index insert into is join key left limit not null on or order primary references returning right rollback select set table text then transaction union unique update using valid validate values when where with integer bigint boolean timestamp varchar concurrently lock_timeout".split(" ")
  ),
  js: new Set(
    "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof interface let new null of return static super switch this throw true try type typeof undefined var void while yield".split(" ")
  )
}, bo = (e) => /^(sql|psql|postgres(ql)?)$/i.test(e) ? vt.sql : /^(js|jsx|ts|tsx|javascript|typescript)$/i.test(e) ? vt.js : null, No = /(--[^\n]*|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\$\d+|\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_]\w*)/g, yo = { keyword: o.tokKeyword, string: o.tokString, number: o.tokNumber, comment: o.tokComment };
function zo(e, t, r) {
  const s = bo(r);
  if (!s) return [{ at: t, text: e }];
  const l = [];
  let d = 0;
  for (const a of e.matchAll(No)) {
    const c = a[1] ? "comment" : a[2] ? "string" : a[3] ? "number" : s.has(a[4].toLowerCase()) ? "keyword" : void 0;
    c && (a.index > d && l.push({ at: t + d, text: e.slice(d, a.index) }), l.push({ at: t + a.index, text: a[0], tone: c }), d = a.index + a[0].length);
  }
  return d < e.length && l.push({ at: t + d, text: e.slice(d) }), l;
}
function Co({ block: e, cuts: t }) {
  const r = Q(() => zo(e.code, e.codeAt, e.lang), [e.code, e.codeAt, e.lang]);
  return /* @__PURE__ */ g("div", { className: o.codeBlock, children: [
    /* @__PURE__ */ g("div", { className: o.codeHead, children: [
      /* @__PURE__ */ n("span", { className: o.codeLang, children: e.lang || "code" }),
      /* @__PURE__ */ n(je, { text: e.code, what: "Code", withLabel: !0, className: o.codeCopy })
    ] }),
    /* @__PURE__ */ n("pre", { className: o.codePre, tabIndex: 0, "aria-label": `${e.lang || "Code"} code`, children: /* @__PURE__ */ n("code", { children: r.map(
      (s) => s.tone ? /* @__PURE__ */ n("span", { className: yo[s.tone], children: /* @__PURE__ */ n(He, { at: s.at, text: s.text, cuts: t }) }, s.at) : /* @__PURE__ */ n(He, { at: s.at, text: s.text, cuts: t }, s.at)
    ) }) })
  ] });
}
const Dt = xe(function({ text: t, sources: r, cuts: s, open: l = s != null }) {
  const d = Q(() => wo(t, l), [t, l]);
  return /* @__PURE__ */ n("div", { className: o.markdown, children: d.map((a) => {
    switch (a.kind) {
      case "paragraph":
        return /* @__PURE__ */ n("p", { className: o.paragraph, children: /* @__PURE__ */ n(Ce, { nodes: a.inlines, sources: r, cuts: s }) }, a.at);
      case "heading":
        return /* @__PURE__ */ n("h3", { className: o.heading, children: /* @__PURE__ */ n(Ce, { nodes: a.inlines, sources: r, cuts: s }) }, a.at);
      case "list": {
        const c = a.ordered ? "ol" : "ul";
        return /* @__PURE__ */ n(c, { className: o.list, start: a.ordered && a.start !== 1 ? a.start : void 0, children: a.items.map((h) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(Ce, { nodes: h.inlines, sources: r, cuts: s }) }, h.at)) }, a.at);
      }
      case "code":
        return /* @__PURE__ */ n(Co, { block: a, cuts: s }, a.at);
    }
  }) });
}), xo = (e) => e < 60 ? `${e}s` : `${Math.floor(e / 60)}m ${e % 60}s`;
function Et({ nodes: e }) {
  return e.map((t) => {
    switch (t.kind) {
      case "code":
        return /* @__PURE__ */ n("code", { className: o.inlineCode, children: t.text }, t.at);
      case "strong":
        return /* @__PURE__ */ n("strong", { className: o.strong, children: /* @__PURE__ */ n(Et, { nodes: t.children }) }, t.at);
      case "cite":
        return /* @__PURE__ */ g(at, { children: [
          "[",
          t.n,
          "]"
        ] }, t.at);
      case "text":
        return /* @__PURE__ */ n(at, { children: t.text }, t.at);
    }
  });
}
function Io({ initial: e, onCancel: t, onSend: r }) {
  const [s, l] = T(e), d = x(null);
  F(() => {
    const c = d.current;
    c?.focus(), c?.setSelectionRange(c.value.length, c.value.length);
  }, []);
  const a = () => {
    s.trim() && r(s.trim());
  };
  return /* @__PURE__ */ g(
    "form",
    {
      className: o.editCard,
      onSubmit: (c) => {
        c.preventDefault(), a();
      },
      children: [
        /* @__PURE__ */ n(
          It,
          {
            value: s,
            onChange: l,
            label: "Edit message",
            fieldRef: d,
            className: o.editField,
            onKeyDown: (c) => {
              c.key === "Escape" ? (c.preventDefault(), c.stopPropagation(), t()) : Tt(c) && (c.preventDefault(), a());
            }
          }
        ),
        /* @__PURE__ */ g("div", { className: o.editActions, children: [
          /* @__PURE__ */ n(me, { variant: "ghost", size: "sm", onClick: t, children: "Cancel" }),
          /* @__PURE__ */ n(me, { type: "submit", size: "sm", disabled: !s.trim(), children: "Send" })
        ] })
      ]
    }
  );
}
function To({ turnId: e, message: t, editing: r }) {
  const s = X(), l = x(null), d = x(!1);
  return F(() => {
    r || !d.current || (d.current = !1, l.current?.focus());
  }, [r]), r ? /* @__PURE__ */ n("div", { className: o.userRow, children: /* @__PURE__ */ n(
    Io,
    {
      initial: t.content,
      onCancel: () => {
        d.current = !0, s.setEditing(null);
      },
      onSend: (a) => s.edit(e, a)
    }
  ) }) : /* @__PURE__ */ g("div", { className: o.userRow, children: [
    t.attachments?.length ? /* @__PURE__ */ n("ul", { className: o.sentAttachments, "aria-label": "Attachments", children: t.attachments.map((a, c) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(eo, { file: a }) }, a.id ?? `${a.name}-${c}`)) }) : null,
    /* @__PURE__ */ g("div", { className: o.userLine, children: [
      /* @__PURE__ */ g("div", { className: O(o.userActions, o.hoverable), children: [
        /* @__PURE__ */ n(je, { text: t.content, what: "Message" }),
        /* @__PURE__ */ n(P, { label: "Edit", ref: l, onClick: () => s.setEditing(e), children: /* @__PURE__ */ n(ln, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] }),
      /* @__PURE__ */ n("div", { className: o.bubble, children: /* @__PURE__ */ n("p", { className: o.bubbleText, children: /* @__PURE__ */ n(Et, { nodes: he(t.content, 0, t.content.length) }) }) })
    ] })
  ] });
}
function Ro({ tool: e, reply: t }) {
  const r = X(), [s, l] = T(null), d = (a) => {
    s || (l(a), a === "approve" ? r.approve(e, t) : r.deny(e, t));
  };
  return /* @__PURE__ */ g("span", { role: "group", "aria-label": `Approve ${e.label}?`, className: o.approval, children: [
    /* @__PURE__ */ n(me, { size: "xs", loading: s === "approve", "aria-disabled": s ? !0 : void 0, onClick: () => d("approve"), children: "Approve" }),
    /* @__PURE__ */ n(me, { size: "xs", variant: "secondary", loading: s === "deny", "aria-disabled": s ? !0 : void 0, onClick: () => d("deny"), children: "Deny" })
  ] });
}
function So({ tool: e, reply: t, approvable: r }) {
  const [s, l] = T(!1), d = Nt(), a = e.status === "running", c = e.status === "approval", h = a || c ? e.label : e.doneLabel ?? e.label, m = [...new Map((e.sources ?? []).filter((v) => v.mark != null).map((v) => [v.domain ?? v.url, v])).values()].slice(0, 3), u = !!(e.sources?.length || e.input || e.output), k = /* @__PURE__ */ g(_t, { children: [
    /* @__PURE__ */ n(Ie, { swapKey: e.status, className: O(o.glyph, o.toolIcon), itemClassName: o.glyphItem, "aria-hidden": "true", children: a ? /* @__PURE__ */ n(wt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.spinner }) : c ? /* @__PURE__ */ n(cn, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolWaiting }) : e.status === "error" ? /* @__PURE__ */ n(Fe, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolError }) : e.icon ?? /* @__PURE__ */ n(dn, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
    /* @__PURE__ */ n(Z, { swapKey: h, className: o.toolName, children: a ? /* @__PURE__ */ n(zt, { display: "inline-block", children: h }) : h }),
    m.length > 0 && /* @__PURE__ */ n("span", { className: o.toolMarks, "aria-hidden": !0, children: m.map((v, w) => /* @__PURE__ */ n("span", { className: o.toolMark, children: v.mark }, w)) }),
    e.status === "error" && /* @__PURE__ */ n("span", { className: o.srOnly, children: ", failed" }),
    c ? /* @__PURE__ */ n("span", { className: o.toolSummary, children: "Awaiting approval" }) : e.summary && /* @__PURE__ */ n("span", { className: o.toolSummary, children: e.summary })
  ] }), f = u ? /* @__PURE__ */ n("button", { type: "button", className: o.toolChip, "aria-expanded": s, "aria-controls": d, onClick: () => l((v) => !v), children: k }) : /* @__PURE__ */ n("span", { className: o.toolChip, children: k }), N = c && r && V(t);
  return /* @__PURE__ */ g("div", { className: o.tool, children: [
    N ? /* @__PURE__ */ g("div", { className: o.toolRow, children: [
      f,
      /* @__PURE__ */ n(Ro, { tool: e, reply: t })
    ] }) : f,
    u && /* @__PURE__ */ n(Te, { open: s, id: d, children: /* @__PURE__ */ g("div", { className: o.toolDetail, children: [
      e.sources?.length ? /* @__PURE__ */ n("ol", { className: o.sourceList, children: e.sources.map((v, w) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ g("a", { className: o.sourceRow, href: v.url, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ n("span", { className: o.sourceRowIndex, children: w + 1 }),
        v.mark != null && /* @__PURE__ */ n("span", { className: o.sourceMark, "aria-hidden": "true", children: v.mark }),
        /* @__PURE__ */ n("span", { className: o.sourceRowTitle, children: v.title }),
        /* @__PURE__ */ n("span", { className: o.sourceRowDomain, children: At(v) })
      ] }) }, w)) }) : null,
      e.input && /* @__PURE__ */ g("div", { className: o.io, children: [
        /* @__PURE__ */ n("span", { className: o.ioLabel, children: "Input" }),
        /* @__PURE__ */ n("pre", { className: o.ioPre, tabIndex: 0, children: e.input })
      ] }),
      e.output && /* @__PURE__ */ g("div", { className: o.io, children: [
        /* @__PURE__ */ n("span", { className: o.ioLabel, children: "Output" }),
        /* @__PURE__ */ n("pre", { className: o.ioPre, tabIndex: 0, children: e.output })
      ] })
    ] }) })
  ] });
}
function Mo({ text: e }) {
  const [t, r] = T(e);
  return e && e !== t && r(e), /* @__PURE__ */ n(Te, { open: !!e, children: /* @__PURE__ */ g("p", { className: o.statusLine, children: [
    /* @__PURE__ */ n(fn, { size: 13, strokeWidth: 2, "aria-hidden": !0, className: o.statusIcon }),
    t && /* @__PURE__ */ n(Z, { swapKey: t, children: t })
  ] }) });
}
function Lo({ reply: e }) {
  const { modelOf: t } = X(), r = t(e.model), [s, l] = T(!1), d = Nt(), a = e.status === "thinking" && e.thoughtFor == null, c = a ? "Thinking" : e.thoughtFor != null ? `Thought for ${xo(e.thoughtFor)}` : e.reasoning ? "Reasoning" : null, h = c && /* @__PURE__ */ n(Z, { swapKey: c, className: o.thoughtLabel, children: a ? /* @__PURE__ */ n(zt, { display: "inline-block", children: c }) : c });
  return /* @__PURE__ */ g("div", { className: o.reasoning, children: [
    /* @__PURE__ */ n("span", { className: o.srOnly, children: r?.name ?? "Assistant" }),
    /* @__PURE__ */ g("div", { className: o.replyHead, "data-unmarked": !r || void 0, hidden: !h, children: [
      r && /* @__PURE__ */ n("span", { className: o.replyMark, "aria-hidden": !0, children: r.mark ?? /* @__PURE__ */ n("span", { className: o.markDot }) }),
      e.reasoning ? /* @__PURE__ */ g("button", { type: "button", className: o.thought, "aria-expanded": s, "aria-controls": d, onClick: () => l((m) => !m), children: [
        h,
        /* @__PURE__ */ n(bt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.thoughtChevron })
      ] }) : h && /* @__PURE__ */ n("span", { className: o.thoughtStatic, children: h })
    ] }),
    V(e) && /* @__PURE__ */ n(Mo, { text: e.statusText }),
    e.reasoning && /* @__PURE__ */ n(Te, { open: s, id: d, children: /* @__PURE__ */ n("div", { className: o.reasoningText, children: /* @__PURE__ */ n(Dt, { text: e.reasoning, cuts: null, open: a }) }) })
  ] });
}
function $o({
  turnId: e,
  active: t,
  count: r,
  reply: s,
  feedback: l,
  rateable: d,
  meta: a,
  versionsOnly: c
}) {
  const h = X(), m = (u) => h.rate(s, l === u ? null : u);
  return /* @__PURE__ */ g("div", { className: o.actions, children: [
    r > 1 && /* @__PURE__ */ g("div", { role: "group", "aria-label": `Version ${t + 1} of ${r}`, className: o.versions, children: [
      /* @__PURE__ */ n(P, { label: "Previous version", disabled: t === 0, onClick: () => h.switchVersion(e, t - 1), children: /* @__PURE__ */ n(un, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      /* @__PURE__ */ g("span", { className: o.versionCount, "aria-hidden": !0, children: [
        t + 1,
        " / ",
        r
      ] }),
      /* @__PURE__ */ n(P, { label: "Next version", disabled: t === r - 1, onClick: () => h.switchVersion(e, t + 1), children: /* @__PURE__ */ n(bt, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
    ] }),
    !c && /* @__PURE__ */ g("div", { className: O(o.actionGroup, o.hoverable), children: [
      /* @__PURE__ */ n(je, { text: s.content, what: "Reply" }),
      /* @__PURE__ */ n(P, { label: "Retry", onClick: () => h.retry(e), children: /* @__PURE__ */ n(hn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      d && /* @__PURE__ */ g(_t, { children: [
        /* @__PURE__ */ n(P, { label: "Good response", "aria-pressed": l === "up", onClick: () => m("up"), children: /* @__PURE__ */ n(pn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
        /* @__PURE__ */ n(P, { label: "Bad response", "aria-pressed": l === "down", onClick: () => m("down"), children: /* @__PURE__ */ n(mn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] })
    ] }),
    a != null && a !== !1 && /* @__PURE__ */ n("div", { className: o.meta, children: a })
  ] });
}
function Ao({ turnId: e, active: t, count: r, reply: s, reveal: l, feedback: d, options: a }) {
  const c = X(), h = l?.live ? l : null, m = h ? s.content.slice(0, h.shown) : s.content, u = !V(s) && !h, k = u ? a.renderMeta?.(s) : null, f = s.status === "error";
  return /* @__PURE__ */ g("div", { className: o.reply, children: [
    /* @__PURE__ */ n(Lo, { reply: s }),
    s.tools?.length ? /* @__PURE__ */ n("div", { className: o.tools, children: s.tools.map((N) => /* @__PURE__ */ n(So, { tool: N, reply: s, approvable: a.approvable }, N.id)) }) : null,
    m && /* @__PURE__ */ n(Dt, { text: m, sources: s.sources, cuts: h ? h.cuts : null }),
    s.status === "error" && /* @__PURE__ */ g("div", { className: o.error, children: [
      /* @__PURE__ */ n(Fe, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.errorIcon }),
      /* @__PURE__ */ g("div", { className: o.errorText, children: [
        /* @__PURE__ */ n("span", { className: o.errorTitle, children: "Reply failed" }),
        s.error && /* @__PURE__ */ n("span", { className: o.errorMessage, children: s.error })
      ] }),
      /* @__PURE__ */ n(me, { variant: "secondary", size: "xs", onClick: () => c.retry(e), children: "Retry" })
    ] }),
    s.status === "stopped" && u && /* @__PURE__ */ n("p", { className: o.stopped, children: "Stopped" }),
    u && (!f || r > 1 || k != null && k !== !1) && /* @__PURE__ */ n(
      $o,
      {
        turnId: e,
        active: t,
        count: r,
        reply: s,
        feedback: d,
        rateable: a.rateable,
        meta: k,
        versionsOnly: f
      }
    )
  ] });
}
const Do = xe(function({
  turnId: t,
  versionId: r,
  active: s,
  count: l,
  user: d,
  reply: a,
  index: c,
  last: h,
  reveal: m,
  feedback: u,
  editing: k,
  options: f
}) {
  const N = V(a) || !!m?.live;
  return /* @__PURE__ */ n("article", { className: o.turn, "aria-label": `Message ${c + 1}`, "aria-busy": N || void 0, "data-last": h || void 0, children: /* @__PURE__ */ g("div", { className: o.turnBody, children: [
    /* @__PURE__ */ n(To, { turnId: t, message: d, editing: k }),
    a && /* @__PURE__ */ n(Ao, { turnId: t, active: s, count: l, reply: a, reveal: m, feedback: u, options: f })
  ] }, r) });
});
let Eo = 0;
const de = (e) => `${e}-${Date.now().toString(36)}${(Eo++).toString(36)}`, Y = "chat-open";
function We(e) {
  if (e.title) return e.title;
  const t = e.thread?.versions[e.thread.active].user.content.replace(/[`*]/g, "").trim();
  if (!t) return "New chat";
  const r = t.split(/\s+/).slice(0, 6).join(" ");
  return r.length > 40 ? `${r.slice(0, 39).trimEnd()}…` : r.length < t.length ? `${r}…` : r;
}
function Bt() {
  const [e, t] = T(""), r = x(!1), s = B((l) => {
    r.current = !r.current, t(r.current ? `${l} ` : l);
  }, []);
  return [e, s];
}
function Zo(e) {
  return /* @__PURE__ */ n(Bo, { ...e }, e.chatId);
}
function Bo({
  respond: e,
  models: t,
  model: r,
  defaultModel: s,
  modelPicker: l,
  initialMessages: d,
  title: a,
  history: c,
  suggestions: h,
  greeting: m = "What are we working on?",
  placeholder: u = "Ask anything",
  onAttach: k,
  accept: f,
  onMessagesChange: N,
  renderMeta: v,
  onFeedback: w,
  onModelChange: y,
  onNewChat: M,
  onApprove: R,
  onDeny: L,
  composer: W = !0,
  onBusyChange: $,
  ref: j,
  label: b = "AI chat",
  fill: ve,
  className: Wt
}) {
  const Ve = Nn(), E = x(null);
  E.current ??= [
    { id: Y, title: a, group: c?.[0]?.group, thread: ut(d ?? []), scroll: null },
    ...(c ?? []).map((i) => ({ id: i.id, title: i.title, group: i.group, thread: ut(i.messages), scroll: null }))
  ];
  const [ee, Ot] = T(E.current), _e = B((i) => {
    E.current = i(E.current), Ot(E.current);
  }, []), we = B(
    (i, p) => _e((_) => _.map((I) => I.id === i ? { ...I, thread: p(I.thread) } : I)),
    [_e]
  ), [A, Ge] = T(Y), Ye = x(Y), [Ht, Je] = T(!1), [Ft, jt] = T(s ?? t?.[0]?.id), ge = r ?? Ft, ke = t?.find((i) => i.id === ge), [Kt, Pt] = T({}), [Ut, Re] = T(null), [te, Qe] = T(null), ne = x(null), [qt, D] = Bt(), Xe = x(null), Ze = x(null), et = x(null), Se = x(null), U = to(Ze, et, Ve), Vt = B((i) => (Ze.current = i, bn(i)), []), re = ee.find((i) => i.id === A) ?? ee[0], tt = te && ee.find((i) => i.id === te.chatId)?.thread, se = te && tt ? ue(tt, te.replyId) : void 0, Gt = Q(
    () => se ? { id: se.id, content: se.content, final: !V(se) } : null,
    [se]
  ), Yt = B(
    (i) => {
      E.current.map((_) => ue(_.thread, i)).find(Boolean)?.status === "done" && D("Reply finished"), ne.current?.replyId === i && (ne.current = null), Qe((_) => _?.replyId === i ? null : _);
    },
    [D]
  ), oe = po(Gt, Yt), ie = x(oe), ae = (i) => (performance.now() - i.started) / 1e3, G = (i) => {
    if (i !== Ye.current || !N) return;
    const p = E.current.find((_) => _.id === i)?.thread ?? null;
    N(ht(p).filter((_) => !V(_)));
  }, Me = () => {
    const i = ne.current;
    if (!i) return;
    i.controller.abort();
    const p = ue(E.current.find((z) => z.id === i.chatId)?.thread ?? null, i.replyId), _ = ie.current?.id === i.replyId && ie.current.live;
    if (!p || !V(p) && !_) return;
    const I = ie.current?.id === i.replyId ? ie.current.shown : 0;
    we(i.chatId, (z) => mt(z, i.replyId, (q) => ao(q, I, ae(i)))), D("Reply stopped"), G(i.chatId);
  }, be = (i, p) => {
    Me();
    const _ = { id: de("reply"), role: "assistant", content: "", ...ge ? { model: ge } : {}, status: "thinking" };
    let I = null;
    we(i, (C) => I = p(C, _)), Re(null), U.stick();
    const z = { chatId: i, replyId: _.id, controller: new AbortController(), started: performance.now() };
    ne.current = z, Qe({ chatId: i, replyId: _.id }), D(ke ? `${ke.name} is replying` : "Replying"), G(i);
    const q = ht(I).filter((C) => C.id !== _.id), Zt = () => ue(E.current.find((C) => C.id === i)?.thread ?? null, _.id), it = (C) => we(i, (K) => mt(K, _.id, C)), De = (C) => {
      it(C), S.current.report(i);
    }, { signal: Ne } = z.controller;
    (async () => {
      try {
        for await (const C of e(q, { signal: Ne, model: ke, replyId: _.id })) {
          if (Ne.aborted) return;
          if (C.type === "tool" && C.tool.status === "approval" && Zt()?.tools?.find((Ee) => Ee.id === C.tool.id)?.status !== "approval" && D(`Approval needed: ${C.tool.label}`), C.type === "error") {
            De((K) => dt(K, C, ae(z))), D(`Reply failed: ${C.message}`);
            return;
          }
          it((K) => dt(K, C, ae(z)));
        }
        Ne.aborted || De((C) => io(C, ae(z)));
      } catch (C) {
        if (Ne.aborted) return;
        const K = C instanceof Error ? C.message : String(C);
        De((Ee) => Lt(Ee, K, ae(z))), D(`Reply failed: ${K}`);
      }
    })();
  }, Le = (i, p) => ze(E.current.find((_) => _.id === i)?.thread ?? null).find((_) => _.turn.id === p), Jt = (i, p = []) => {
    const _ = { id: de("user"), role: "user", content: i, ...p.length ? { attachments: p } : {} };
    be(A, (I, z) => Ue(I, $t(_, z)));
  }, nt = (i, p) => {
    if (i === A) return;
    const _ = U.position();
    _e(
      (I) => I.flatMap((z) => z.id !== A ? [z] : z.thread || z.id === Y ? [{ ...z, scroll: _ }] : [])
    ), Re(null), D(p), Ye.current = i, G(i), Ve ? Ge(i) : (Je(!0), window.setTimeout(() => {
      Ge(i), Je(!1);
    }, 100));
  }, rt = {
    modelOf: (i) => t?.find((p) => p.id === i),
    report: G,
    copy: async (i, p) => {
      try {
        return await navigator.clipboard.writeText(i), D(`${p} copied`), !0;
      } catch {
        return D(`Couldn't copy the ${p.toLowerCase()}`), !1;
      }
    },
    retry: (i) => {
      const p = Le(A, i);
      if (!p) return;
      const _ = { ...p.version.user, id: de("user") };
      be(A, (I, z) => pt(I, i, _, z));
    },
    edit: (i, p) => {
      const _ = Le(A, i);
      if (!_) return;
      const I = { ..._.version.user, id: de("user"), content: p };
      be(A, (z, q) => pt(z, i, I, q)), Se.current?.focus();
    },
    setEditing: Re,
    switchVersion: (i, p) => {
      const _ = Le(A, i);
      _ && (we(A, (I) => fo(I, i, p)), D(`Version ${p + 1} of ${_.turn.versions.length}`), G(A));
    },
    rate: (i, p) => {
      Pt((_) => ({ ..._, [i.id]: p })), w?.(i, p), D(p === "up" ? "Marked as a good response" : p === "down" ? "Marked as a bad response" : "Rating cleared");
    },
    busyChange: (i) => $?.(i),
    approve: (i, p) => R?.(i, p),
    deny: (i, p) => L?.(i, p),
    send: Jt,
    stop: Me,
    openChat: (i) => {
      const p = E.current.find((_) => _.id === i);
      p && nt(i, `Opened ${We(p)}`);
    },
    newChat: () => {
      if (M?.(), c || Me(), !re.thread) {
        G(A), Se.current?.focus();
        return;
      }
      const i = { id: de("chat"), group: c?.[0]?.group, thread: null, scroll: null };
      _e((p) => [i, ...p]), nt(i.id, "New chat");
    },
    answerTrailing: (i) => be(Y, (p, _) => mo(p, i, _)),
    pickModel: (i) => {
      const p = t?.find((_) => _.id === i);
      !p || p.id === ge || (r === void 0 && jt(i), y?.(p), D(`Model: ${p.name}`));
    }
  }, S = x(rt);
  pe(() => {
    S.current = rt, ie.current = oe;
  });
  const H = Q(
    () => ({
      modelOf: (i) => S.current.modelOf(i),
      copy: (i, p) => S.current.copy(i, p),
      retry: (i) => S.current.retry(i),
      edit: (i, p) => S.current.edit(i, p),
      setEditing: (i) => S.current.setEditing(i),
      switchVersion: (i, p) => S.current.switchVersion(i, p),
      rate: (i, p) => S.current.rate(i, p),
      approve: (i, p) => S.current.approve(i, p),
      deny: (i, p) => S.current.deny(i, p),
      send: (i, p) => S.current.send(i, p),
      stop: () => S.current.stop(),
      openChat: (i) => S.current.openChat(i),
      newChat: () => S.current.newChat(),
      pickModel: (i) => S.current.pickModel(i)
    }),
    []
  );
  pe(() => {
    U.place(E.current.find((i) => i.id === A)?.scroll ?? null);
  }, [A, U.place]), F(() => {
    const i = Xe.current;
    if (!i) return;
    const p = new IntersectionObserver(
      ([_]) => {
        if (!_.isIntersecting) return;
        p.disconnect();
        const I = E.current.find((q) => q.id === Y), z = ze(I?.thread ?? null).at(-1);
        z && !z.version.reply && S.current.answerTrailing(z.version.id);
      },
      { threshold: 0.2 }
    );
    return p.observe(i), () => p.disconnect();
  }, []), gn(j, () => ({ send: (i, p = []) => H.send(i, p), stop: H.stop }), [H]);
  const le = te != null, $e = x(!1);
  F(() => {
    le !== $e.current && ($e.current = le, S.current.busyChange(le));
  }, [le]), F(
    () => () => {
      ne.current?.controller.abort(), $e.current && S.current.busyChange(!1);
    },
    []
  );
  const Qt = Q(
    () => ee.filter((i) => i.thread).map((i) => ({ id: i.id, title: We(i), group: i.group })),
    [ee]
  ), Ae = ze(re.thread), st = w != null, ot = R != null && L != null, Xt = Q(() => ({ rateable: st, approvable: ot, renderMeta: v }), [st, ot, v]);
  return /* @__PURE__ */ n(Ct, { value: H, children: /* @__PURE__ */ n(J.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ g("section", { ref: Xe, "aria-label": b, className: O(o.root, Wt), "data-fill": ve || void 0, children: [
    /* @__PURE__ */ n(
      so,
      {
        title: We(re),
        chats: c ? Qt : null,
        openId: re.id,
        modelPicker: l,
        model: ke,
        models: t,
        onOpenChat: H.openChat,
        onNewChat: H.newChat,
        onModel: H.pickModel
      }
    ),
    /* @__PURE__ */ g("div", { className: o.body, children: [
      /* @__PURE__ */ n("div", { ref: Vt, className: o.scroller, children: /* @__PURE__ */ n("div", { ref: et, className: o.content, children: /* @__PURE__ */ n("div", { className: o.pane, "data-leaving": Ht || void 0, children: Ae.length ? /* @__PURE__ */ n("div", { className: o.thread, children: Ae.map(({ turn: i, version: p }, _) => /* @__PURE__ */ n(
        Do,
        {
          turnId: i.id,
          versionId: p.id,
          active: i.active,
          count: i.versions.length,
          user: p.user,
          reply: p.reply,
          index: _,
          last: _ === Ae.length - 1,
          reveal: oe && p.reply?.id === oe.id ? oe : null,
          feedback: p.reply ? Kt[p.reply.id] ?? null : null,
          editing: Ut === i.id,
          options: Xt
        },
        i.id
      )) }) : /* @__PURE__ */ g("div", { className: o.empty, children: [
        /* @__PURE__ */ n("h2", { className: o.greeting, children: m }),
        W && h?.length ? /* @__PURE__ */ n("div", { className: o.suggestions, children: h.slice(0, 3).map((i) => /* @__PURE__ */ g(
          "button",
          {
            type: "button",
            className: o.suggestion,
            onClick: () => {
              i.onSelect && kn(i.onSelect), H.send(i.prompt ?? i.label, []);
            },
            children: [
              i.icon != null && /* @__PURE__ */ n("span", { className: o.suggestionIcon, "aria-hidden": "true", children: i.icon }),
              i.label
            ]
          },
          i.label
        )) }) : null
      ] }) }, re.id) }) }),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: o.jump,
          "data-visible": U.away || void 0,
          inert: !U.away || void 0,
          "aria-label": "Jump to latest",
          onClick: U.stick,
          children: /* @__PURE__ */ n(vn, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 })
        }
      )
    ] }),
    W && /* @__PURE__ */ n("div", { className: o.dock, children: /* @__PURE__ */ n(
      Rt,
      {
        placeholder: u,
        busy: le,
        onSend: H.send,
        onStop: H.stop,
        onAttach: k,
        accept: f,
        announce: D,
        fieldRef: Se
      }
    ) }),
    /* @__PURE__ */ n("p", { role: "status", className: o.srOnly, children: qt })
  ] }) }) });
}
function ei({ placeholder: e = "Ask anything", className: t, ...r }) {
  const [s, l] = Bt();
  return /* @__PURE__ */ n(J.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ g("div", { className: O(o.composerRoot, t), children: [
    /* @__PURE__ */ n(Rt, { placeholder: e, announce: l, ...r }),
    /* @__PURE__ */ n("p", { role: "status", className: o.srOnly, children: s })
  ] }) });
}
export {
  Zo as AiChat,
  ei as ChatComposer
};
