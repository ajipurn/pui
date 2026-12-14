import "./ai-chat.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as v, Fragment as wt } from "react/jsx-runtime";
import * as J from "@radix-ui/react-tooltip";
import { IconCheck as en, IconCopy as tn, IconFileText as nn, IconLoader2 as gt, IconAlertCircle as He, IconX as rn, IconPaperclip as sn, IconSquare as on, IconArrowUp as an, IconChevronDown as vt, IconEdit as kt, IconPencil as cn, IconChevronRight as bt, IconShieldQuestion as ln, IconTool as dn, IconChevronLeft as un, IconRotate as pn, IconThumbUp as hn, IconThumbDown as mn, IconClock as fn, IconArrowDown as _n } from "@tabler/icons-react";
/* empty css                               */
import { createContext as wn, useContext as gn, useState as T, useRef as x, useEffect as H, useLayoutEffect as he, useCallback as B, memo as xe, useMemo as Q, Fragment as at, useId as Nt, useImperativeHandle as vn } from "react";
import { flushSync as kn } from "react-dom";
import { o as bn } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as Nn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as yn } from "@ui-sdk/core";
import { S as Ie } from "./chunks/swap-HkFMuNJ0.js";
import { Tooltip as jn } from "./tooltip.js";
import { DropdownMenu as yt } from "./dropdown-menu.js";
import { Button as me } from "./button.js";
import { T as jt } from "./chunks/text-shimmer-2YCom34d.js";
import { usePuiPortalProps as Cn } from "./theme.js";
const xn = "_root_1pcwj_4", In = "_composerRoot_1pcwj_5", Tn = "_srOnly_1pcwj_44", Rn = "_chip_1pcwj_56", Sn = "_headerButton_1pcwj_57", Mn = "_action_1pcwj_58", Ln = "_thought_1pcwj_59", $n = "_toolChip_1pcwj_60", An = "_labelButton_1pcwj_61", Dn = "_roundButton_1pcwj_62", En = "_suggestion_1pcwj_63", Bn = "_attachmentRemove_1pcwj_64", zn = "_jump_1pcwj_65", Wn = "_send_1pcwj_66", On = "_header_1pcwj_57", Hn = "_spacer_1pcwj_134", Fn = "_title_1pcwj_160", Kn = "_chipChevron_1pcwj_170", Pn = "_titleSlot_1pcwj_179", Un = "_titleText_1pcwj_182", qn = "_chipMark_1pcwj_188", Vn = "_replyMark_1pcwj_195", Gn = "_sourceMark_1pcwj_196", Yn = "_toolMark_1pcwj_197", Jn = "_suggestionIcon_1pcwj_198", Qn = "_menu_1pcwj_212", Xn = "_swap_1pcwj_218", Zn = "_swapItem_1pcwj_225", er = "_glyph_1pcwj_251", tr = "_glyphItem_1pcwj_256", nr = "_body_1pcwj_282", rr = "_scroller_1pcwj_289", sr = "_content_1pcwj_297", or = "_pane_1pcwj_303", ir = "_thread_1pcwj_321", ar = "_turn_1pcwj_332", cr = "_turnBody_1pcwj_336", lr = "_userRow_1pcwj_351", dr = "_userLine_1pcwj_357", ur = "_userActions_1pcwj_364", pr = "_bubble_1pcwj_369", hr = "_bubbleText_1pcwj_377", mr = "_sentAttachments_1pcwj_382", fr = "_attachments_1pcwj_383", _r = "_sentImage_1pcwj_396", wr = "_editCard_1pcwj_408", gr = "_editActions_1pcwj_424", vr = "_reply_1pcwj_195", kr = "_replyHead_1pcwj_439", br = "_reasoning_1pcwj_455", Nr = "_fold_1pcwj_455", yr = "_markDot_1pcwj_467", jr = "_thoughtStatic_1pcwj_475", Cr = "_thoughtLabel_1pcwj_486", xr = "_thoughtChevron_1pcwj_489", Ir = "_statusLine_1pcwj_498", Tr = "_statusIcon_1pcwj_518", Rr = "_reasoningText_1pcwj_522", Sr = "_markdown_1pcwj_532", Mr = "_heading_1pcwj_535", Lr = "_strong_1pcwj_538", $r = "_foldInner_1pcwj_553", Ar = "_tools_1pcwj_560", Dr = "_tool_1pcwj_60", Er = "_toolIcon_1pcwj_589", Br = "_toolName_1pcwj_593", zr = "_toolError_1pcwj_596", Wr = "_toolWaiting_1pcwj_599", Or = "_toolRow_1pcwj_603", Hr = "_approval_1pcwj_610", Fr = "_toolMarks_1pcwj_619", Kr = "_toolSummary_1pcwj_629", Pr = "_spinner_1pcwj_635", Ur = "_toolDetail_1pcwj_643", qr = "_sourceList_1pcwj_649", Vr = "_sourceRow_1pcwj_657", Gr = "_sourceRowIndex_1pcwj_675", Yr = "_sourceRowTitle_1pcwj_682", Jr = "_sourceRowDomain_1pcwj_688", Qr = "_io_1pcwj_694", Xr = "_ioLabel_1pcwj_698", Zr = "_ioPre_1pcwj_703", es = "_paragraph_1pcwj_724", ts = "_list_1pcwj_726", ns = "_inlineCode_1pcwj_749", rs = "_chunk_1pcwj_760", ss = "_cites_1pcwj_769", os = "_cite_1pcwj_769", is = "_sourceCard_1pcwj_798 _surface_1a7cq_2", as = "_sourceHead_1pcwj_816", cs = "_sourceDomain_1pcwj_829", ls = "_sourceIndex_1pcwj_835", ds = "_sourceTitle_1pcwj_839", us = "_sourceSnippet_1pcwj_842", ps = "_codeBlock_1pcwj_848", hs = "_codeHead_1pcwj_855", ms = "_codeLang_1pcwj_864", fs = "_codePre_1pcwj_875", _s = "_tokKeyword_1pcwj_883", ws = "_tokNumber_1pcwj_886", gs = "_tokString_1pcwj_889", vs = "_tokComment_1pcwj_892", ks = "_error_1pcwj_897", bs = "_errorIcon_1pcwj_908", Ns = "_errorText_1pcwj_912", ys = "_errorTitle_1pcwj_917", js = "_errorMessage_1pcwj_920", Cs = "_stopped_1pcwj_923", xs = "_actions_1pcwj_932", Is = "_meta_1pcwj_944", Ts = "_actionGroup_1pcwj_981", Rs = "_versions_1pcwj_998", Ss = "_versionCount_1pcwj_1002", Ms = "_hoverable_1pcwj_1010", Ls = "_empty_1pcwj_1028", $s = "_greeting_1pcwj_1037", As = "_suggestions_1pcwj_1045", Ds = "_dock_1pcwj_1097", Es = "_composer_1pcwj_5", Bs = "_attachment_1pcwj_64", zs = "_attachmentThumb_1pcwj_1140", Ws = "_attachmentLead_1pcwj_1148", Os = "_attachmentBusy_1pcwj_1167", Hs = "_attachmentError_1pcwj_1170", Fs = "_attachmentIcon_1pcwj_1173", Ks = "_attachmentName_1pcwj_1177", Ps = "_attachmentSize_1pcwj_1183", Us = "_composerRow_1pcwj_1195", qs = "_field_1pcwj_1209", Vs = "_input_1pcwj_1215", Gs = "_editField_1pcwj_1247", Ys = "_modelName_1pcwj_1299", o = {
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
  jump: zn,
  send: Wn,
  header: On,
  spacer: Hn,
  title: Fn,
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
  turnBody: cr,
  userRow: lr,
  userLine: dr,
  userActions: ur,
  bubble: pr,
  bubbleText: hr,
  sentAttachments: mr,
  attachments: fr,
  sentImage: _r,
  editCard: wr,
  editActions: gr,
  reply: vr,
  replyHead: kr,
  reasoning: br,
  fold: Nr,
  markDot: yr,
  thoughtStatic: jr,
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
  toolError: zr,
  toolWaiting: Wr,
  toolRow: Or,
  approval: Hr,
  toolMarks: Fr,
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
  sourceDomain: cs,
  sourceIndex: ls,
  sourceTitle: ds,
  sourceSnippet: us,
  codeBlock: ps,
  codeHead: hs,
  codeLang: ms,
  codePre: fs,
  tokKeyword: _s,
  tokNumber: ws,
  tokString: gs,
  tokComment: vs,
  error: ks,
  errorIcon: bs,
  errorText: Ns,
  errorTitle: ys,
  errorMessage: js,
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
  attachmentThumb: zs,
  attachmentLead: Ws,
  attachmentBusy: Os,
  attachmentError: Hs,
  attachmentIcon: Fs,
  attachmentName: Ks,
  attachmentSize: Ps,
  composerRow: Us,
  field: qs,
  input: Vs,
  editField: Gs,
  modelName: Ys
}, W = (...e) => e.filter(Boolean).join(" "), Ct = wn(null);
function X() {
  const e = gn(Ct);
  if (!e) throw new Error("AI chat parts render inside AiChat.");
  return e;
}
const Js = { omega: 30, eps: 0.05 };
function Z({ swapKey: e, className: t, children: r }) {
  return /* @__PURE__ */ n(Ie, { swapKey: e, className: W(o.swap, t), itemClassName: o.swapItem, width: Js, children: r });
}
function Te({ open: e, id: t, className: r, children: s }) {
  return /* @__PURE__ */ n("div", { id: t, className: o.fold, "data-open": e || void 0, inert: !e || void 0, children: /* @__PURE__ */ n("div", { className: W(o.foldInner, r), children: s }) });
}
function P({ label: e, className: t, children: r, ...s }) {
  return /* @__PURE__ */ n(jn, { content: e, children: /* @__PURE__ */ n("button", { type: "button", ...s, "aria-label": e, className: W(o.action, t), children: r }) });
}
function Fe({ text: e, what: t, withLabel: r, className: s }) {
  const { copy: c } = X(), [d, a] = T(!1), l = x(0);
  H(() => () => clearTimeout(l.current), []);
  const p = async () => {
    await c(e, t) && (a(!0), clearTimeout(l.current), l.current = window.setTimeout(() => a(!1), 1600));
  }, m = /* @__PURE__ */ n(Ie, { swapKey: d ? "done" : "copy", className: o.glyph, itemClassName: o.glyphItem, children: d ? /* @__PURE__ */ n(en, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) : /* @__PURE__ */ n(tn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) });
  return r ? /* @__PURE__ */ v("button", { type: "button", className: W(o.labelButton, s), onClick: p, children: [
    m,
    /* @__PURE__ */ n(Z, { swapKey: d ? "Copied" : "Copy", children: d ? "Copied" : "Copy" })
  ] }) : /* @__PURE__ */ n(P, { label: "Copy", className: s, onClick: p, children: m });
}
function Qs(e) {
  if (e != null)
    return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
const Ke = (e) => !!e.type?.startsWith("image/");
function ct(e, t) {
  if (!t?.trim()) return !0;
  const r = e.name.toLowerCase(), s = e.type.toLowerCase();
  return t.split(",").some((c) => {
    const d = c.trim().toLowerCase();
    return d ? d.startsWith(".") ? r.endsWith(d) : d.endsWith("/*") ? s.startsWith(d.slice(0, -1)) : s === d : !1;
  });
}
const Be = (e) => e.map((t) => t.name).join(", ");
let Xs = 0;
const lt = () => `draft-${(Xs++).toString(36)}`;
function Zs({ accept: e, onAttach: t, announce: r }) {
  const [s, c] = T([]), d = x(s);
  he(() => {
    d.current = s;
  });
  const a = x(!0);
  H(() => (a.current = !0, () => {
    a.current = !1;
    for (const u of d.current) u.preview && URL.revokeObjectURL(u.preview);
  }), []);
  const l = B(
    (u) => {
      const k = u.filter((g) => ct(g, e)), f = u.filter((g) => !ct(g, e));
      if (f.length && r(`Can't attach ${Be(f)}: this chat doesn't accept that file type`), !k.length) return;
      const N = k.map((g) => ({
        key: lt(),
        status: t ? "uploading" : "ready",
        file: { name: g.name, size: g.size, ...g.type ? { type: g.type } : {} },
        preview: Ke(g) ? URL.createObjectURL(g) : void 0
      }));
      if (c((g) => [...g, ...N]), !t) {
        f.length || r(`Attached ${Be(k)}`);
        return;
      }
      const _ = new Set(N.map((g) => g.key));
      t(k).then(
        (g) => {
          if (a.current) {
            for (const y of N.slice(g.length)) y.preview && URL.revokeObjectURL(y.preview);
            c((y) => {
              const M = new Set(y.filter(($) => _.has($.key)).map(($) => $.key)), R = g.flatMap(
                ($, F) => N[F] && !M.has(N[F].key) ? [] : [{ key: N[F]?.key ?? lt(), status: "ready", file: $, preview: N[F]?.preview }]
              ), L = y.findIndex(($) => _.has($.key)), z = y.filter(($) => !_.has($.key));
              return L >= 0 && z.splice(L, 0, ...R), z;
            }), r(`Attached ${g.map((y) => y.name).join(", ")}`);
          }
        },
        (g) => {
          if (!a.current) return;
          const y = g instanceof Error ? g.message : String(g ?? "Upload failed");
          c((M) => M.map((R) => _.has(R.key) ? { ...R, status: "failed", error: y } : R)), r(`Couldn't upload ${Be(k)}: ${y}`);
        }
      );
    },
    [e, t, r]
  ), p = B((u) => {
    const k = d.current.find((f) => f.key === u);
    k?.preview && URL.revokeObjectURL(k.preview), c((f) => f.filter((N) => N.key !== u));
  }, []), m = B(() => {
    for (const u of d.current) u.preview && URL.revokeObjectURL(u.preview);
    c([]);
  }, []);
  return { drafts: s, add: l, remove: p, clear: m };
}
function xt({
  file: e,
  thumb: t,
  status: r = "ready",
  error: s,
  onRemove: c
}) {
  const d = Qs(e.size), [a, l] = T(!1), p = r !== "failed" && !a ? t : void 0;
  return /* @__PURE__ */ v("span", { className: o.attachment, "data-status": r, title: s, children: [
    /* @__PURE__ */ v("span", { className: o.attachmentLead, "aria-hidden": !0, children: [
      p ? /* @__PURE__ */ n("img", { src: p, alt: "", className: o.attachmentThumb, onError: () => l(!0) }) : r === "ready" && /* @__PURE__ */ n(nn, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentIcon }),
      r === "uploading" && /* @__PURE__ */ n(gt, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: W(o.spinner, p && o.attachmentBusy) }),
      r === "failed" && /* @__PURE__ */ n(He, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentError })
    ] }),
    /* @__PURE__ */ n("span", { className: o.attachmentName, children: e.name }),
    r === "uploading" && /* @__PURE__ */ n("span", { className: o.srOnly, children: ", uploading" }),
    r === "failed" && /* @__PURE__ */ v("span", { className: o.srOnly, children: [
      ", upload failed: ",
      s
    ] }),
    d && r !== "failed" && /* @__PURE__ */ n("span", { className: o.attachmentSize, children: d }),
    c && /* @__PURE__ */ n("button", { type: "button", className: o.attachmentRemove, "aria-label": `Remove ${e.name}`, onClick: c, children: /* @__PURE__ */ n(rn, { size: 13, strokeWidth: 2, "aria-hidden": !0 }) })
  ] });
}
function eo({ file: e }) {
  const [t, r] = T(!1);
  return Ke(e) && e.url && !t ? /* @__PURE__ */ n("img", { src: e.url, alt: e.name, className: o.sentImage, onError: () => r(!0) }) : /* @__PURE__ */ n(xt, { file: e });
}
function It({ value: e, onChange: t, label: r, placeholder: s, onKeyDown: c, fieldRef: d, className: a }) {
  return /* @__PURE__ */ n("div", { className: W(o.field, a), "data-value": e, children: /* @__PURE__ */ n(
    "textarea",
    {
      ref: d,
      rows: 1,
      "aria-label": r,
      placeholder: s,
      value: e,
      className: o.input,
      onChange: (l) => t(l.target.value),
      onKeyDown: c
    }
  ) });
}
const Tt = (e) => e.key === "Enter" && !e.shiftKey && !yn(e), ye = (e) => e.dataTransfer.types.includes("Files"), Rt = xe(function({ placeholder: t, busy: r, onSend: s, onStop: c, onAttach: d, accept: a, announce: l, fieldRef: p }) {
  const [m, u] = T(""), { drafts: k, add: f, remove: N, clear: _ } = Zs({ accept: a, onAttach: d, announce: l }), [g, y] = T(!1), M = x(0), R = x(null), L = !!(m.trim() || k.length), z = k.some((b) => b.status === "uploading") ? "Wait for the upload to finish" : k.some((b) => b.status === "failed") ? "Remove the file that failed to upload" : null, $ = L && !z, F = () => {
    if (L) {
      if (z) return l(z);
      s(m.trim(), k.map((b) => b.file)), u(""), _();
    }
  };
  return /* @__PURE__ */ v(
    "form",
    {
      className: o.composer,
      "data-dropping": g || void 0,
      onSubmit: (b) => {
        b.preventDefault(), r && !L ? c() : F();
      },
      onPaste: (b) => {
        const _e = [...b.clipboardData.files];
        _e.length && (b.preventDefault(), f(_e));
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
        /* @__PURE__ */ v("div", { className: o.composerRow, children: [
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
              fieldRef: p,
              className: o.composerField,
              onKeyDown: (b) => {
                b.key === "Escape" && r ? (b.preventDefault(), c()) : Tt(b) && (b.preventDefault(), F());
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
              title: !r && L && z ? z : void 0,
              disabled: !r && !$,
              onClick: r ? c : void 0,
              children: /* @__PURE__ */ n(Ie, { swapKey: r ? "stop" : "send", className: o.glyph, itemClassName: o.glyphItem, children: r ? /* @__PURE__ */ n(on, { size: 13, fill: "currentColor", strokeWidth: 0, "aria-hidden": !0 }) : /* @__PURE__ */ n(an, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
            }
          )
        ] })
      ]
    }
  );
});
function to(e, t, r) {
  const [s, c] = T(!1), d = x({ stuck: !0, raf: 0, top: 0, reduced: r });
  he(() => {
    d.current.reduced = r;
  }, [r]);
  const a = B(() => {
    const u = d.current;
    if (u.raf) return;
    const k = () => {
      u.raf = 0;
      const f = e.current;
      if (!f || !u.stuck) return;
      const N = f.scrollHeight - f.clientHeight, _ = N - f.scrollTop;
      if (_ <= 1 || u.reduced) {
        f.scrollTop = N, u.top = f.scrollTop;
        return;
      }
      f.scrollTop += Math.max(1, _ * 0.22), u.top = f.scrollTop, u.raf = requestAnimationFrame(k);
    };
    u.raf = requestAnimationFrame(k);
  }, [e]);
  H(() => {
    const u = e.current, k = t.current;
    if (!u || !k) return;
    const f = d.current, N = () => u.scrollHeight - u.clientHeight - u.scrollTop, _ = () => {
      u.style.setProperty("--chat-viewport", `${u.clientHeight}px`), f.stuck ? a() : c(N() > 48);
    }, g = () => {
      const R = N();
      u.scrollTop < f.top - 2 && (f.stuck = !1), R < 2 && (f.stuck = !0), f.top = u.scrollTop, c(!f.stuck && R > 48);
    }, y = (R) => {
      R.deltaY < 0 && u.scrollHeight > u.clientHeight && (f.stuck = !1);
    }, M = new ResizeObserver(_);
    return M.observe(u), M.observe(k), u.addEventListener("scroll", g, { passive: !0 }), u.addEventListener("wheel", y, { passive: !0 }), () => {
      M.disconnect(), u.removeEventListener("scroll", g), u.removeEventListener("wheel", y), cancelAnimationFrame(f.raf), f.raf = 0;
    };
  }, [e, t, a]);
  const l = B(() => {
    d.current.stuck = !0, c(!1), a();
  }, [a]), p = B(
    (u) => {
      const k = e.current, f = d.current;
      k && (cancelAnimationFrame(f.raf), f.raf = 0, f.stuck = u == null, k.scrollTop = u ?? k.scrollHeight, f.top = k.scrollTop, c(u != null && k.scrollHeight - k.clientHeight - k.scrollTop > 48));
    },
    [e]
  ), m = B(() => d.current.stuck ? null : e.current?.scrollTop ?? null, [e]);
  return { away: s, stick: l, place: p, position: m };
}
const no = /* @__PURE__ */ n(kt, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 });
function ro(e, t, r, s) {
  const c = [{ label: "New chat", icon: no, onSelect: s }], d = /* @__PURE__ */ new Map();
  for (const a of e) d.set(a.group ?? "", [...d.get(a.group ?? "") ?? [], a]);
  for (const [a, l] of d)
    a && c.push({ type: "label", label: a, separatorBefore: !0 }), l.forEach(
      (p, m) => c.push({ label: p.title, current: p.id === t, onSelect: () => r(p.id), separatorBefore: !a && m === 0 })
    );
  return c;
}
const so = xe(function({ title: t, chats: r, openId: s, modelPicker: c, model: d, models: a, onOpenChat: l, onNewChat: p, onModel: m }) {
  const u = /* @__PURE__ */ n(Z, { swapKey: t, className: o.titleSlot, children: /* @__PURE__ */ n("span", { className: o.titleText, children: t }) });
  return /* @__PURE__ */ v("header", { className: o.header, children: [
    r ? /* @__PURE__ */ n(
      yt,
      {
        align: "start",
        contentClassName: o.menu,
        items: ro(r, s, l, p),
        trigger: /* @__PURE__ */ v("button", { type: "button", className: o.chip, "data-kind": "title", "aria-label": `Chats, current: ${t}`, children: [
          u,
          /* @__PURE__ */ n(vt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.chipChevron })
        ] })
      }
    ) : /* @__PURE__ */ n("span", { className: o.title, children: u }),
    /* @__PURE__ */ n("span", { className: o.spacer }),
    c ?? (d && a?.length ? /* @__PURE__ */ n(oo, { model: d, models: a, onModel: m }) : null),
    /* @__PURE__ */ n(P, { label: "New chat", className: o.headerButton, onClick: p, children: /* @__PURE__ */ n(kt, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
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
      trigger: /* @__PURE__ */ v("button", { type: "button", className: o.chip, "data-kind": "model", "aria-label": `Model: ${e.name}`, children: [
        /* @__PURE__ */ v(Z, { swapKey: e.id, className: o.modelSlot, children: [
          e.mark != null && /* @__PURE__ */ n("span", { className: o.chipMark, children: e.mark }),
          /* @__PURE__ */ n("span", { className: o.modelName, children: e.name })
        ] }),
        /* @__PURE__ */ n(vt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.chipChevron })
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
      const s = e.tools ?? [], c = s.findIndex((d) => d.id === t.tool.id);
      return { ...e, tools: c < 0 ? [...s, t.tool] : s.map((d, a) => a === c ? { ...d, ...t.tool } : d) };
    }
    case "sources":
      return { ...e, sources: t.sources };
    case "text":
      return { ...Mt(e, r), content: e.content + t.delta, status: "streaming" };
    case "status": {
      const { statusText: s, ...c } = e;
      return t.text ? { ...c, statusText: t.text } : c;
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
}), V = (e) => e?.status === "thinking" || e?.status === "streaming", We = (e) => e === " " || e === `
` || e === "	" || e === "\r";
function co(e, t, r) {
  let s = t;
  for (; s < e.length && !We(e[s]); )
    if (e[s] === "`" && !e.startsWith("```", s)) {
      const c = e.indexOf("`", s + 1);
      if (c < 0) return r ? e.length : null;
      s = c + 1;
    } else s++;
  return s === e.length && !r ? null : s;
}
function lo(e, t, r) {
  let s = t;
  for (; s > 0 && e[s - 1] === " "; ) s--;
  return s > 0 && e[s - 1] !== `
` ? !1 : /^(?:[-*+]|\d+[.)]|#{1,4}|```[\w+-]*|~~~[\w+-]*)$/.test(e.slice(t, r));
}
function uo(e, t, r, s) {
  let c = t, d = null;
  for (let a = 0; a < r; ) {
    let l = c;
    for (; l < e.length && We(e[l]); ) l++;
    if (l >= e.length) break;
    const p = co(e, l, s);
    if (p === null) break;
    let m = p;
    for (; m < e.length && We(e[m]); ) m++;
    c = m, !lo(e, l, p) && (a++, d = m);
  }
  return d;
}
const le = 34, po = 240;
function ho(e, t) {
  const [r, s] = T(null), c = x(e), d = x(t);
  he(() => {
    c.current = e, d.current = t;
  });
  const a = x({ reveal: null, raf: 0, timer: 0, last: 0, debt: 0, words: 3 }), l = e?.id, p = e?.content.length ?? 0, m = e?.final ?? !0;
  return H(() => {
    const u = a.current;
    return l && u.reveal?.id !== l && (u.reveal = { id: l, shown: 0, cuts: [0], live: !0 }, Object.assign(u, { last: 0, debt: 0, words: 3 }), s(u.reveal)), () => {
      cancelAnimationFrame(u.raf), clearTimeout(u.timer), u.raf = 0, u.timer = 0;
    };
  }, [l]), H(() => {
    const u = a.current;
    if (!l || u.reveal?.id !== l || !u.reveal.live || u.raf || u.timer) return;
    const k = (N) => {
      u.reveal = N, s(N);
    }, f = (N) => {
      u.raf = 0;
      const _ = c.current, g = u.reveal;
      if (!_ || !g || _.id !== g.id) return;
      u.debt = Math.min(u.debt + (u.last ? N - u.last : le), le * 2), u.last = N;
      let y = g.shown;
      const M = [...g.cuts];
      let R = !1;
      for (; u.debt >= le; ) {
        u.debt -= le;
        const L = uo(_.content, y, u.words, _.final) ?? (_.final && y < _.content.length ? _.content.length : null);
        if (L === null) {
          u.debt += le, R = !0;
          break;
        }
        u.words = u.words === 3 ? 4 : 3, y = L, M.push(L);
      }
      y !== g.shown && k({ ...g, shown: y, cuts: M }), y < _.content.length && !R ? u.raf = requestAnimationFrame(f) : _.final && y >= _.content.length && (u.timer = window.setTimeout(() => {
        u.timer = 0, u.reveal?.id === g.id && (k({ ...u.reveal, live: !1 }), d.current(g.id));
      }, po));
    };
    u.raf = requestAnimationFrame(f);
  }, [l, p, m]), r?.id === l ? r : null;
}
function $t(e, t) {
  return { id: e.id, versions: [{ id: e.id, user: e, reply: t, next: null }], active: 0 };
}
function ut(e) {
  let t = null;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (s.role !== "user") continue;
    const c = e[r + 1]?.role === "assistant" ? e[r + 1] : void 0;
    t = Ue(t, $t(s, c));
  }
  return t;
}
function je(e) {
  const t = [];
  for (let r = e; r; ) {
    const s = r.versions[r.active];
    t.push({ turn: r, version: s }), r = s.next;
  }
  return t;
}
function pt(e) {
  return je(e).flatMap(({ version: t }) => t.reply ? [t.user, t.reply] : [t.user]);
}
function Ue(e, t) {
  if (!e) return t;
  const r = e.versions[e.active];
  return qe(e, e.active, { ...r, next: Ue(r.next, t) });
}
function ht(e, t, r, s) {
  return fe(
    e,
    (c) => c.id === t ? { ...c, versions: [...c.versions, { id: r.id, user: r, reply: s, next: null }], active: c.versions.length } : void 0
  );
}
function mo(e, t, r) {
  return fe(e, (s) => {
    const c = s.versions.findIndex((d) => d.id === t);
    return c < 0 ? void 0 : qe(s, c, { ...s.versions[c], reply: r });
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
    const c = s.versions.findIndex((a) => a.reply?.id === t);
    if (c < 0) return;
    const d = s.versions[c];
    return qe(s, c, { ...d, reply: r(d.reply) });
  });
}
function ue(e, t) {
  for (const r of e?.versions ?? []) {
    const s = r.reply?.id === t ? r.reply : ue(r.next, t);
    if (s) return s;
  }
}
function qe(e, t, r) {
  return { ...e, versions: e.versions.map((s, c) => c === t ? r : s) };
}
function fe(e, t) {
  if (!e) return e;
  const r = t(e);
  if (r) return r;
  let s = !1;
  const c = e.versions.map((d) => {
    const a = fe(d.next, t);
    return a === d.next ? d : (s = !0, { ...d, next: a });
  });
  return s ? { ...e, versions: c } : e;
}
function pe(e, t, r, s = !1) {
  const c = [];
  let d = t;
  const a = (l) => {
    l > d && c.push({ kind: "text", at: d, text: e.slice(d, l) });
  };
  for (let l = t; l < r; ) {
    if (e.startsWith("**", l)) {
      const p = e.indexOf("**", l + 2), m = p >= 0 && p + 2 <= r;
      if (m || s && l + 2 < r) {
        const u = m ? p : r;
        a(l), c.push({ kind: "strong", at: l, children: pe(e, l + 2, u, s) }), l = d = Math.min(r, u + 2);
        continue;
      }
    } else if (e[l] === "`") {
      const p = e.indexOf("`", l + 1);
      if (p > l + 1 && p < r) {
        a(l), c.push({ kind: "code", at: l, text: e.slice(l + 1, p) }), l = d = p + 1;
        continue;
      }
    } else if (e[l] === "[") {
      const p = /^\[(\d{1,2})\]/.exec(e.slice(l, Math.min(r, l + 4)));
      if (p) {
        a(l), c.push({ kind: "cite", at: l, n: Number(p[1]) }), l = d = l + p[0].length;
        continue;
      }
    }
    l++;
  }
  return a(r), c.filter((l, p) => !(l.kind === "text" && !l.text.trim() && c[p - 1]?.kind === "cite" && c[p + 1]?.kind === "cite"));
}
const ft = /^\s*(```|~~~)\s*([\w+-]*)\s*$/, _o = /^\s*([-*+]|(\d{1,3})[.)])\s+/, wo = /^#{1,4}\s+/;
function go(e, t = !1) {
  const r = [];
  let s = 0;
  for (const p of e.split(`
`))
    r.push({ at: s, text: p }), s += p.length + 1;
  const c = [];
  let d = null, a = null;
  const l = () => {
    if (d && c.push({ kind: "paragraph", at: d.at, inlines: pe(e, d.at, d.end, t) }), a) {
      const p = a.items.filter((m) => m.end > m.at).map((m) => ({ at: m.at, inlines: pe(e, m.at, m.end, t) }));
      p.length && c.push({ kind: "list", at: a.at, ordered: a.ordered, start: a.start, items: p });
    }
    d = a = null;
  };
  for (let p = 0; p < r.length; p++) {
    const { at: m, text: u } = r[p], k = ft.exec(u);
    if (k) {
      l();
      let _ = p + 1;
      for (; _ < r.length && !ft.test(r[_].text); ) _++;
      const g = r.slice(p + 1, _).map((y) => y.text).join(`
`);
      g.trim() && c.push({ kind: "code", at: m, lang: k[2], code: g, codeAt: r[p + 1].at }), p = _;
      continue;
    }
    if (!u.trim()) {
      l();
      continue;
    }
    const f = wo.exec(u);
    if (f) {
      l(), c.push({ kind: "heading", at: m, inlines: pe(e, m + f[0].length, m + u.length, t) });
      continue;
    }
    const N = _o.exec(u);
    if (N) {
      const _ = N[2] != null;
      (d || a && a.ordered !== _) && l(), a ??= { at: m, ordered: _, start: _ ? Number(N[2]) : 1, items: [] }, a.items.push({ at: m + N[0].length, end: m + u.length });
      continue;
    }
    a ? a.items[a.items.length - 1].end = m + u.length : d ? d.end = m + u.length : d = { at: m, end: m + u.length };
  }
  return l(), c;
}
function Oe({ at: e, text: t, cuts: r }) {
  if (!r) return t;
  const s = e + t.length;
  let c = 0, d = r.length;
  for (; c < d; ) {
    const l = c + d >> 1;
    r[l] <= e ? c = l + 1 : d = l;
  }
  const a = [];
  for (let l = e, p = c; l < s; p++) {
    const m = p < r.length && r[p] < s ? r[p] : s;
    a.push(
      /* @__PURE__ */ n("span", { className: o.chunk, children: t.slice(l - e, m - e) }, l)
    ), l = m;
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
function vo({ n: e, source: t }) {
  const r = Cn();
  if (!t) return /* @__PURE__ */ n("span", { className: o.cite, children: e });
  const s = At(t);
  return /* @__PURE__ */ v(J.Root, { disableHoverableContent: !0, children: [
    /* @__PURE__ */ n(J.Trigger, { asChild: !0, children: /* @__PURE__ */ n("a", { className: o.cite, href: t.url, target: "_blank", rel: "noreferrer", "aria-label": `Source ${e}: ${t.title}${s ? `, ${s}` : ""}`, children: e }) }),
    /* @__PURE__ */ n(J.Portal, { children: /* @__PURE__ */ v(J.Content, { ...r, side: "top", align: "center", sideOffset: 6, collisionPadding: 12, className: o.sourceCard, "aria-label": t.title, children: [
      /* @__PURE__ */ v("span", { className: o.sourceHead, children: [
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
  for (let c = 0; c < e.length; c++) {
    const d = e[c];
    if (d.kind !== "cite") {
      s.push(/* @__PURE__ */ n(ko, { node: d, sources: t, cuts: r }, d.at));
      continue;
    }
    const a = [];
    for (; e[c]?.kind === "cite"; c++) a.push(e[c]);
    c--, s.push(
      /* @__PURE__ */ n("span", { className: o.cites, children: a.map((l) => /* @__PURE__ */ n("span", { className: r ? o.chunk : void 0, children: /* @__PURE__ */ n(vo, { n: l.n, source: t?.[l.n - 1] }) }, l.at)) }, d.at)
    );
  }
  return s;
}
function ko({ node: e, sources: t, cuts: r }) {
  switch (e.kind) {
    case "text":
      return /* @__PURE__ */ n(Oe, { at: e.at, text: e.text, cuts: r });
    case "strong":
      return /* @__PURE__ */ n("strong", { className: o.strong, children: /* @__PURE__ */ n(Ce, { nodes: e.children, sources: t, cuts: r }) });
    case "code":
      return /* @__PURE__ */ n("code", { className: r ? `${o.inlineCode} ${o.chunk}` : o.inlineCode, children: e.text });
  }
}
const _t = {
  sql: new Set(
    "add alter and as asc begin between by case check column commit constraint create default delete desc distinct drop else end exists foreign from group having if in index insert into is join key left limit not null on or order primary references returning right rollback select set table text then transaction union unique update using valid validate values when where with integer bigint boolean timestamp varchar concurrently lock_timeout".split(" ")
  ),
  js: new Set(
    "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof interface let new null of return static super switch this throw true try type typeof undefined var void while yield".split(" ")
  )
}, bo = (e) => /^(sql|psql|postgres(ql)?)$/i.test(e) ? _t.sql : /^(js|jsx|ts|tsx|javascript|typescript)$/i.test(e) ? _t.js : null, No = /(--[^\n]*|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\$\d+|\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_]\w*)/g, yo = { keyword: o.tokKeyword, string: o.tokString, number: o.tokNumber, comment: o.tokComment };
function jo(e, t, r) {
  const s = bo(r);
  if (!s) return [{ at: t, text: e }];
  const c = [];
  let d = 0;
  for (const a of e.matchAll(No)) {
    const l = a[1] ? "comment" : a[2] ? "string" : a[3] ? "number" : s.has(a[4].toLowerCase()) ? "keyword" : void 0;
    l && (a.index > d && c.push({ at: t + d, text: e.slice(d, a.index) }), c.push({ at: t + a.index, text: a[0], tone: l }), d = a.index + a[0].length);
  }
  return d < e.length && c.push({ at: t + d, text: e.slice(d) }), c;
}
function Co({ block: e, cuts: t }) {
  const r = Q(() => jo(e.code, e.codeAt, e.lang), [e.code, e.codeAt, e.lang]);
  return /* @__PURE__ */ v("div", { className: o.codeBlock, children: [
    /* @__PURE__ */ v("div", { className: o.codeHead, children: [
      /* @__PURE__ */ n("span", { className: o.codeLang, children: e.lang || "code" }),
      /* @__PURE__ */ n(Fe, { text: e.code, what: "Code", withLabel: !0, className: o.codeCopy })
    ] }),
    /* @__PURE__ */ n("pre", { className: o.codePre, tabIndex: 0, "aria-label": `${e.lang || "Code"} code`, children: /* @__PURE__ */ n("code", { children: r.map(
      (s) => s.tone ? /* @__PURE__ */ n("span", { className: yo[s.tone], children: /* @__PURE__ */ n(Oe, { at: s.at, text: s.text, cuts: t }) }, s.at) : /* @__PURE__ */ n(Oe, { at: s.at, text: s.text, cuts: t }, s.at)
    ) }) })
  ] });
}
const Dt = xe(function({ text: t, sources: r, cuts: s, open: c = s != null }) {
  const d = Q(() => go(t, c), [t, c]);
  return /* @__PURE__ */ n("div", { className: o.markdown, children: d.map((a) => {
    switch (a.kind) {
      case "paragraph":
        return /* @__PURE__ */ n("p", { className: o.paragraph, children: /* @__PURE__ */ n(Ce, { nodes: a.inlines, sources: r, cuts: s }) }, a.at);
      case "heading":
        return /* @__PURE__ */ n("h3", { className: o.heading, children: /* @__PURE__ */ n(Ce, { nodes: a.inlines, sources: r, cuts: s }) }, a.at);
      case "list": {
        const l = a.ordered ? "ol" : "ul";
        return /* @__PURE__ */ n(l, { className: o.list, start: a.ordered && a.start !== 1 ? a.start : void 0, children: a.items.map((p) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(Ce, { nodes: p.inlines, sources: r, cuts: s }) }, p.at)) }, a.at);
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
        return /* @__PURE__ */ v(at, { children: [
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
  const [s, c] = T(e), d = x(null);
  H(() => {
    const l = d.current;
    l?.focus(), l?.setSelectionRange(l.value.length, l.value.length);
  }, []);
  const a = () => {
    s.trim() && r(s.trim());
  };
  return /* @__PURE__ */ v(
    "form",
    {
      className: o.editCard,
      onSubmit: (l) => {
        l.preventDefault(), a();
      },
      children: [
        /* @__PURE__ */ n(
          It,
          {
            value: s,
            onChange: c,
            label: "Edit message",
            fieldRef: d,
            className: o.editField,
            onKeyDown: (l) => {
              l.key === "Escape" ? (l.preventDefault(), l.stopPropagation(), t()) : Tt(l) && (l.preventDefault(), a());
            }
          }
        ),
        /* @__PURE__ */ v("div", { className: o.editActions, children: [
          /* @__PURE__ */ n(me, { variant: "ghost", size: "sm", onClick: t, children: "Cancel" }),
          /* @__PURE__ */ n(me, { type: "submit", size: "sm", disabled: !s.trim(), children: "Send" })
        ] })
      ]
    }
  );
}
function To({ turnId: e, message: t, editing: r }) {
  const s = X(), c = x(null), d = x(!1);
  return H(() => {
    r || !d.current || (d.current = !1, c.current?.focus());
  }, [r]), r ? /* @__PURE__ */ n("div", { className: o.userRow, children: /* @__PURE__ */ n(
    Io,
    {
      initial: t.content,
      onCancel: () => {
        d.current = !0, s.setEditing(null);
      },
      onSend: (a) => s.edit(e, a)
    }
  ) }) : /* @__PURE__ */ v("div", { className: o.userRow, children: [
    t.attachments?.length ? /* @__PURE__ */ n("ul", { className: o.sentAttachments, "aria-label": "Attachments", children: t.attachments.map((a, l) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(eo, { file: a }) }, a.id ?? `${a.name}-${l}`)) }) : null,
    /* @__PURE__ */ v("div", { className: o.userLine, children: [
      /* @__PURE__ */ v("div", { className: W(o.userActions, o.hoverable), children: [
        /* @__PURE__ */ n(Fe, { text: t.content, what: "Message" }),
        /* @__PURE__ */ n(P, { label: "Edit", ref: c, onClick: () => s.setEditing(e), children: /* @__PURE__ */ n(cn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] }),
      /* @__PURE__ */ n("div", { className: o.bubble, children: /* @__PURE__ */ n("p", { className: o.bubbleText, children: /* @__PURE__ */ n(Et, { nodes: pe(t.content, 0, t.content.length) }) }) })
    ] })
  ] });
}
function Ro({ tool: e, reply: t }) {
  const r = X(), [s, c] = T(null), d = (a) => {
    s || (c(a), a === "approve" ? r.approve(e, t) : r.deny(e, t));
  };
  return /* @__PURE__ */ v("span", { role: "group", "aria-label": `Approve ${e.label}?`, className: o.approval, children: [
    /* @__PURE__ */ n(me, { size: "xs", loading: s === "approve", "aria-disabled": s ? !0 : void 0, onClick: () => d("approve"), children: "Approve" }),
    /* @__PURE__ */ n(me, { size: "xs", variant: "secondary", loading: s === "deny", "aria-disabled": s ? !0 : void 0, onClick: () => d("deny"), children: "Deny" })
  ] });
}
function So({ tool: e, reply: t, approvable: r }) {
  const [s, c] = T(!1), d = Nt(), a = e.status === "running", l = e.status === "approval", p = a || l ? e.label : e.doneLabel ?? e.label, m = [...new Map((e.sources ?? []).filter((_) => _.mark != null).map((_) => [_.domain ?? _.url, _])).values()].slice(0, 3), u = !!(e.sources?.length || e.input || e.output), k = /* @__PURE__ */ v(wt, { children: [
    /* @__PURE__ */ n(Ie, { swapKey: e.status, className: W(o.glyph, o.toolIcon), itemClassName: o.glyphItem, "aria-hidden": "true", children: a ? /* @__PURE__ */ n(gt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.spinner }) : l ? /* @__PURE__ */ n(ln, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolWaiting }) : e.status === "error" ? /* @__PURE__ */ n(He, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolError }) : e.icon ?? /* @__PURE__ */ n(dn, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
    /* @__PURE__ */ n(Z, { swapKey: p, className: o.toolName, children: a ? /* @__PURE__ */ n(jt, { display: "inline-block", children: p }) : p }),
    m.length > 0 && /* @__PURE__ */ n("span", { className: o.toolMarks, "aria-hidden": !0, children: m.map((_, g) => /* @__PURE__ */ n("span", { className: o.toolMark, children: _.mark }, g)) }),
    e.status === "error" && /* @__PURE__ */ n("span", { className: o.srOnly, children: ", failed" }),
    l ? /* @__PURE__ */ n("span", { className: o.toolSummary, children: "Awaiting approval" }) : e.summary && /* @__PURE__ */ n("span", { className: o.toolSummary, children: e.summary })
  ] }), f = u ? /* @__PURE__ */ n("button", { type: "button", className: o.toolChip, "aria-expanded": s, "aria-controls": d, onClick: () => c((_) => !_), children: k }) : /* @__PURE__ */ n("span", { className: o.toolChip, children: k }), N = l && r && V(t);
  return /* @__PURE__ */ v("div", { className: o.tool, children: [
    N ? /* @__PURE__ */ v("div", { className: o.toolRow, children: [
      f,
      /* @__PURE__ */ n(Ro, { tool: e, reply: t })
    ] }) : f,
    u && /* @__PURE__ */ n(Te, { open: s, id: d, children: /* @__PURE__ */ v("div", { className: o.toolDetail, children: [
      e.sources?.length ? /* @__PURE__ */ n("ol", { className: o.sourceList, children: e.sources.map((_, g) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ v("a", { className: o.sourceRow, href: _.url, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ n("span", { className: o.sourceRowIndex, children: g + 1 }),
        _.mark != null && /* @__PURE__ */ n("span", { className: o.sourceMark, "aria-hidden": "true", children: _.mark }),
        /* @__PURE__ */ n("span", { className: o.sourceRowTitle, children: _.title }),
        /* @__PURE__ */ n("span", { className: o.sourceRowDomain, children: At(_) })
      ] }) }, g)) }) : null,
      e.input && /* @__PURE__ */ v("div", { className: o.io, children: [
        /* @__PURE__ */ n("span", { className: o.ioLabel, children: "Input" }),
        /* @__PURE__ */ n("pre", { className: o.ioPre, tabIndex: 0, children: e.input })
      ] }),
      e.output && /* @__PURE__ */ v("div", { className: o.io, children: [
        /* @__PURE__ */ n("span", { className: o.ioLabel, children: "Output" }),
        /* @__PURE__ */ n("pre", { className: o.ioPre, tabIndex: 0, children: e.output })
      ] })
    ] }) })
  ] });
}
function Mo({ text: e }) {
  const [t, r] = T(e);
  return e && e !== t && r(e), /* @__PURE__ */ n(Te, { open: !!e, children: /* @__PURE__ */ v("p", { className: o.statusLine, children: [
    /* @__PURE__ */ n(fn, { size: 13, strokeWidth: 2, "aria-hidden": !0, className: o.statusIcon }),
    t && /* @__PURE__ */ n(Z, { swapKey: t, children: t })
  ] }) });
}
function Lo({ reply: e }) {
  const { modelOf: t } = X(), r = t(e.model), [s, c] = T(!1), d = Nt(), a = e.status === "thinking" && e.thoughtFor == null, l = a ? "Thinking" : e.thoughtFor != null ? `Thought for ${xo(e.thoughtFor)}` : e.reasoning ? "Reasoning" : null, p = l && /* @__PURE__ */ n(Z, { swapKey: l, className: o.thoughtLabel, children: a ? /* @__PURE__ */ n(jt, { display: "inline-block", children: l }) : l });
  return /* @__PURE__ */ v("div", { className: o.reasoning, children: [
    /* @__PURE__ */ n("span", { className: o.srOnly, children: r?.name ?? "Assistant" }),
    /* @__PURE__ */ v("div", { className: o.replyHead, "data-unmarked": !r || void 0, hidden: !p, children: [
      r && /* @__PURE__ */ n("span", { className: o.replyMark, "aria-hidden": !0, children: r.mark ?? /* @__PURE__ */ n("span", { className: o.markDot }) }),
      e.reasoning ? /* @__PURE__ */ v("button", { type: "button", className: o.thought, "aria-expanded": s, "aria-controls": d, onClick: () => c((m) => !m), children: [
        p,
        /* @__PURE__ */ n(bt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.thoughtChevron })
      ] }) : p && /* @__PURE__ */ n("span", { className: o.thoughtStatic, children: p })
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
  feedback: c,
  rateable: d,
  meta: a,
  versionsOnly: l
}) {
  const p = X(), m = (u) => p.rate(s, c === u ? null : u);
  return /* @__PURE__ */ v("div", { className: o.actions, children: [
    r > 1 && /* @__PURE__ */ v("div", { role: "group", "aria-label": `Version ${t + 1} of ${r}`, className: o.versions, children: [
      /* @__PURE__ */ n(P, { label: "Previous version", disabled: t === 0, onClick: () => p.switchVersion(e, t - 1), children: /* @__PURE__ */ n(un, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      /* @__PURE__ */ v("span", { className: o.versionCount, "aria-hidden": !0, children: [
        t + 1,
        " / ",
        r
      ] }),
      /* @__PURE__ */ n(P, { label: "Next version", disabled: t === r - 1, onClick: () => p.switchVersion(e, t + 1), children: /* @__PURE__ */ n(bt, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
    ] }),
    !l && /* @__PURE__ */ v("div", { className: W(o.actionGroup, o.hoverable), children: [
      /* @__PURE__ */ n(Fe, { text: s.content, what: "Reply" }),
      /* @__PURE__ */ n(P, { label: "Retry", onClick: () => p.retry(e), children: /* @__PURE__ */ n(pn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      d && /* @__PURE__ */ v(wt, { children: [
        /* @__PURE__ */ n(P, { label: "Good response", "aria-pressed": c === "up", onClick: () => m("up"), children: /* @__PURE__ */ n(hn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
        /* @__PURE__ */ n(P, { label: "Bad response", "aria-pressed": c === "down", onClick: () => m("down"), children: /* @__PURE__ */ n(mn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] })
    ] }),
    a != null && a !== !1 && /* @__PURE__ */ n("div", { className: o.meta, children: a })
  ] });
}
function Ao({ turnId: e, active: t, count: r, reply: s, reveal: c, feedback: d, options: a }) {
  const l = X(), p = c?.live ? c : null, m = p ? s.content.slice(0, p.shown) : s.content, u = !V(s) && !p, k = u ? a.renderMeta?.(s) : null, f = s.status === "error";
  return /* @__PURE__ */ v("div", { className: o.reply, children: [
    /* @__PURE__ */ n(Lo, { reply: s }),
    s.tools?.length ? /* @__PURE__ */ n("div", { className: o.tools, children: s.tools.map((N) => /* @__PURE__ */ n(So, { tool: N, reply: s, approvable: a.approvable }, N.id)) }) : null,
    m && /* @__PURE__ */ n(Dt, { text: m, sources: s.sources, cuts: p ? p.cuts : null }),
    s.status === "error" && /* @__PURE__ */ v("div", { className: o.error, children: [
      /* @__PURE__ */ n(He, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.errorIcon }),
      /* @__PURE__ */ v("div", { className: o.errorText, children: [
        /* @__PURE__ */ n("span", { className: o.errorTitle, children: "Reply failed" }),
        s.error && /* @__PURE__ */ n("span", { className: o.errorMessage, children: s.error })
      ] }),
      /* @__PURE__ */ n(me, { variant: "secondary", size: "xs", onClick: () => l.retry(e), children: "Retry" })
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
  count: c,
  user: d,
  reply: a,
  index: l,
  last: p,
  reveal: m,
  feedback: u,
  editing: k,
  options: f
}) {
  const N = V(a) || !!m?.live;
  return /* @__PURE__ */ n("article", { className: o.turn, "aria-label": `Message ${l + 1}`, "aria-busy": N || void 0, "data-last": p || void 0, children: /* @__PURE__ */ v("div", { className: o.turnBody, children: [
    /* @__PURE__ */ n(To, { turnId: t, message: d, editing: k }),
    a && /* @__PURE__ */ n(Ao, { turnId: t, active: s, count: c, reply: a, reveal: m, feedback: u, options: f })
  ] }, r) });
});
let Eo = 0;
const de = (e) => `${e}-${Date.now().toString(36)}${(Eo++).toString(36)}`, Y = "chat-open";
function ze(e) {
  if (e.title) return e.title;
  const t = e.thread?.versions[e.thread.active].user.content.replace(/[`*]/g, "").trim();
  if (!t) return "New chat";
  const r = t.split(/\s+/).slice(0, 6).join(" ");
  return r.length > 40 ? `${r.slice(0, 39).trimEnd()}…` : r.length < t.length ? `${r}…` : r;
}
function Bt() {
  const [e, t] = T(""), r = x(!1), s = B((c) => {
    r.current = !r.current, t(r.current ? `${c} ` : c);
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
  modelPicker: c,
  initialMessages: d,
  title: a,
  history: l,
  suggestions: p,
  greeting: m = "What are we working on?",
  placeholder: u = "Ask anything",
  onAttach: k,
  accept: f,
  onMessagesChange: N,
  renderMeta: _,
  onFeedback: g,
  onModelChange: y,
  onNewChat: M,
  onApprove: R,
  onDeny: L,
  composer: z = !0,
  onBusyChange: $,
  ref: F,
  label: b = "AI chat",
  fill: _e,
  className: zt
}) {
  const Ve = Nn(), E = x(null);
  E.current ??= [
    { id: Y, title: a, group: l?.[0]?.group, thread: ut(d ?? []), scroll: null },
    ...(l ?? []).map((i) => ({ id: i.id, title: i.title, group: i.group, thread: ut(i.messages), scroll: null }))
  ];
  const [ee, Wt] = T(E.current), we = B((i) => {
    E.current = i(E.current), Wt(E.current);
  }, []), ge = B(
    (i, h) => we((w) => w.map((I) => I.id === i ? { ...I, thread: h(I.thread) } : I)),
    [we]
  ), [A, Ge] = T(Y), Ye = x(Y), [Ot, Je] = T(!1), [Ht, Ft] = T(s ?? t?.[0]?.id), ve = r ?? Ht, ke = t?.find((i) => i.id === ve), [Kt, Pt] = T({}), [Ut, Re] = T(null), [te, Qe] = T(null), ne = x(null), [qt, D] = Bt(), Xe = x(null), Ze = x(null), et = x(null), Se = x(null), U = to(Ze, et, Ve), Vt = B((i) => (Ze.current = i, bn(i)), []), re = ee.find((i) => i.id === A) ?? ee[0], tt = te && ee.find((i) => i.id === te.chatId)?.thread, se = te && tt ? ue(tt, te.replyId) : void 0, Gt = Q(
    () => se ? { id: se.id, content: se.content, final: !V(se) } : null,
    [se]
  ), Yt = B(
    (i) => {
      E.current.map((w) => ue(w.thread, i)).find(Boolean)?.status === "done" && D("Reply finished"), ne.current?.replyId === i && (ne.current = null), Qe((w) => w?.replyId === i ? null : w);
    },
    [D]
  ), oe = ho(Gt, Yt), ie = x(oe), ae = (i) => (performance.now() - i.started) / 1e3, G = (i) => {
    if (i !== Ye.current || !N) return;
    const h = E.current.find((w) => w.id === i)?.thread ?? null;
    N(pt(h).filter((w) => !V(w)));
  }, Me = () => {
    const i = ne.current;
    if (!i) return;
    i.controller.abort();
    const h = ue(E.current.find((j) => j.id === i.chatId)?.thread ?? null, i.replyId), w = ie.current?.id === i.replyId && ie.current.live;
    if (!h || !V(h) && !w) return;
    const I = ie.current?.id === i.replyId ? ie.current.shown : 0;
    ge(i.chatId, (j) => mt(j, i.replyId, (q) => ao(q, I, ae(i)))), D("Reply stopped"), G(i.chatId);
  }, be = (i, h) => {
    Me();
    const w = { id: de("reply"), role: "assistant", content: "", ...ve ? { model: ve } : {}, status: "thinking" };
    let I = null;
    ge(i, (C) => I = h(C, w)), Re(null), U.stick();
    const j = { chatId: i, replyId: w.id, controller: new AbortController(), started: performance.now() };
    ne.current = j, Qe({ chatId: i, replyId: w.id }), D(ke ? `${ke.name} is replying` : "Replying"), G(i);
    const q = pt(I).filter((C) => C.id !== w.id), Zt = () => ue(E.current.find((C) => C.id === i)?.thread ?? null, w.id), it = (C) => ge(i, (K) => mt(K, w.id, C)), De = (C) => {
      it(C), S.current.report(i);
    }, { signal: Ne } = j.controller;
    (async () => {
      try {
        for await (const C of e(q, { signal: Ne, model: ke, replyId: w.id })) {
          if (Ne.aborted) return;
          if (C.type === "tool" && C.tool.status === "approval" && Zt()?.tools?.find((Ee) => Ee.id === C.tool.id)?.status !== "approval" && D(`Approval needed: ${C.tool.label}`), C.type === "error") {
            De((K) => dt(K, C, ae(j))), D(`Reply failed: ${C.message}`);
            return;
          }
          it((K) => dt(K, C, ae(j)));
        }
        Ne.aborted || De((C) => io(C, ae(j)));
      } catch (C) {
        if (Ne.aborted) return;
        const K = C instanceof Error ? C.message : String(C);
        De((Ee) => Lt(Ee, K, ae(j))), D(`Reply failed: ${K}`);
      }
    })();
  }, Le = (i, h) => je(E.current.find((w) => w.id === i)?.thread ?? null).find((w) => w.turn.id === h), Jt = (i, h = []) => {
    const w = { id: de("user"), role: "user", content: i, ...h.length ? { attachments: h } : {} };
    be(A, (I, j) => Ue(I, $t(w, j)));
  }, nt = (i, h) => {
    if (i === A) return;
    const w = U.position();
    we(
      (I) => I.flatMap((j) => j.id !== A ? [j] : j.thread || j.id === Y ? [{ ...j, scroll: w }] : [])
    ), Re(null), D(h), Ye.current = i, G(i), Ve ? Ge(i) : (Je(!0), window.setTimeout(() => {
      Ge(i), Je(!1);
    }, 100));
  }, rt = {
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
      const h = Le(A, i);
      if (!h) return;
      const w = { ...h.version.user, id: de("user") };
      be(A, (I, j) => ht(I, i, w, j));
    },
    edit: (i, h) => {
      const w = Le(A, i);
      if (!w) return;
      const I = { ...w.version.user, id: de("user"), content: h };
      be(A, (j, q) => ht(j, i, I, q)), Se.current?.focus();
    },
    setEditing: Re,
    switchVersion: (i, h) => {
      const w = Le(A, i);
      w && (ge(A, (I) => fo(I, i, h)), D(`Version ${h + 1} of ${w.turn.versions.length}`), G(A));
    },
    rate: (i, h) => {
      Pt((w) => ({ ...w, [i.id]: h })), g?.(i, h), D(h === "up" ? "Marked as a good response" : h === "down" ? "Marked as a bad response" : "Rating cleared");
    },
    busyChange: (i) => $?.(i),
    approve: (i, h) => R?.(i, h),
    deny: (i, h) => L?.(i, h),
    send: Jt,
    stop: Me,
    openChat: (i) => {
      const h = E.current.find((w) => w.id === i);
      h && nt(i, `Opened ${ze(h)}`);
    },
    newChat: () => {
      if (M?.(), l || Me(), !re.thread) {
        G(A), Se.current?.focus();
        return;
      }
      const i = { id: de("chat"), group: l?.[0]?.group, thread: null, scroll: null };
      we((h) => [i, ...h]), nt(i.id, "New chat");
    },
    answerTrailing: (i) => be(Y, (h, w) => mo(h, i, w)),
    pickModel: (i) => {
      const h = t?.find((w) => w.id === i);
      !h || h.id === ve || (r === void 0 && Ft(i), y?.(h), D(`Model: ${h.name}`));
    }
  }, S = x(rt);
  he(() => {
    S.current = rt, ie.current = oe;
  });
  const O = Q(
    () => ({
      modelOf: (i) => S.current.modelOf(i),
      copy: (i, h) => S.current.copy(i, h),
      retry: (i) => S.current.retry(i),
      edit: (i, h) => S.current.edit(i, h),
      setEditing: (i) => S.current.setEditing(i),
      switchVersion: (i, h) => S.current.switchVersion(i, h),
      rate: (i, h) => S.current.rate(i, h),
      approve: (i, h) => S.current.approve(i, h),
      deny: (i, h) => S.current.deny(i, h),
      send: (i, h) => S.current.send(i, h),
      stop: () => S.current.stop(),
      openChat: (i) => S.current.openChat(i),
      newChat: () => S.current.newChat(),
      pickModel: (i) => S.current.pickModel(i)
    }),
    []
  );
  he(() => {
    U.place(E.current.find((i) => i.id === A)?.scroll ?? null);
  }, [A, U.place]), H(() => {
    const i = Xe.current;
    if (!i) return;
    const h = new IntersectionObserver(
      ([w]) => {
        if (!w.isIntersecting) return;
        h.disconnect();
        const I = E.current.find((q) => q.id === Y), j = je(I?.thread ?? null).at(-1);
        j && !j.version.reply && S.current.answerTrailing(j.version.id);
      },
      { threshold: 0.2 }
    );
    return h.observe(i), () => h.disconnect();
  }, []), vn(F, () => ({ send: (i, h = []) => O.send(i, h), stop: O.stop }), [O]);
  const ce = te != null, $e = x(!1);
  H(() => {
    ce !== $e.current && ($e.current = ce, S.current.busyChange(ce));
  }, [ce]), H(
    () => () => {
      ne.current?.controller.abort(), $e.current && S.current.busyChange(!1);
    },
    []
  );
  const Qt = Q(
    () => ee.filter((i) => i.thread).map((i) => ({ id: i.id, title: ze(i), group: i.group })),
    [ee]
  ), Ae = je(re.thread), st = g != null, ot = R != null && L != null, Xt = Q(() => ({ rateable: st, approvable: ot, renderMeta: _ }), [st, ot, _]);
  return /* @__PURE__ */ n(Ct, { value: O, children: /* @__PURE__ */ n(J.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ v("section", { ref: Xe, "aria-label": b, className: W(o.root, zt), "data-fill": _e || void 0, children: [
    /* @__PURE__ */ n(
      so,
      {
        title: ze(re),
        chats: l ? Qt : null,
        openId: re.id,
        modelPicker: c,
        model: ke,
        models: t,
        onOpenChat: O.openChat,
        onNewChat: O.newChat,
        onModel: O.pickModel
      }
    ),
    /* @__PURE__ */ v("div", { className: o.body, children: [
      /* @__PURE__ */ n("div", { ref: Vt, className: o.scroller, children: /* @__PURE__ */ n("div", { ref: et, className: o.content, children: /* @__PURE__ */ n("div", { className: o.pane, "data-leaving": Ot || void 0, children: Ae.length ? /* @__PURE__ */ n("div", { className: o.thread, children: Ae.map(({ turn: i, version: h }, w) => /* @__PURE__ */ n(
        Do,
        {
          turnId: i.id,
          versionId: h.id,
          active: i.active,
          count: i.versions.length,
          user: h.user,
          reply: h.reply,
          index: w,
          last: w === Ae.length - 1,
          reveal: oe && h.reply?.id === oe.id ? oe : null,
          feedback: h.reply ? Kt[h.reply.id] ?? null : null,
          editing: Ut === i.id,
          options: Xt
        },
        i.id
      )) }) : /* @__PURE__ */ v("div", { className: o.empty, children: [
        /* @__PURE__ */ n("h2", { className: o.greeting, children: m }),
        z && p?.length ? /* @__PURE__ */ n("div", { className: o.suggestions, children: p.slice(0, 3).map((i) => /* @__PURE__ */ v(
          "button",
          {
            type: "button",
            className: o.suggestion,
            onClick: () => {
              i.onSelect && kn(i.onSelect), O.send(i.prompt ?? i.label, []);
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
          children: /* @__PURE__ */ n(_n, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 })
        }
      )
    ] }),
    z && /* @__PURE__ */ n("div", { className: o.dock, children: /* @__PURE__ */ n(
      Rt,
      {
        placeholder: u,
        busy: ce,
        onSend: O.send,
        onStop: O.stop,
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
  const [s, c] = Bt();
  return /* @__PURE__ */ n(J.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ v("div", { className: W(o.composerRoot, t), children: [
    /* @__PURE__ */ n(Rt, { placeholder: e, announce: c, ...r }),
    /* @__PURE__ */ n("p", { role: "status", className: o.srOnly, children: s })
  ] }) });
}
export {
  Zo as AiChat,
  ei as ChatComposer
};
