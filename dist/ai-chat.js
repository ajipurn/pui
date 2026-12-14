import "./ai-chat.css";
import "./pui-foundation.css";
import { jsx as r, jsxs as N, Fragment as pt } from "react/jsx-runtime";
import * as ce from "@radix-ui/react-tooltip";
import { IconCheck as qt, IconCopy as Vt, IconFileText as Gt, IconLoader2 as ht, IconAlertCircle as ze, IconX as Yt, IconPaperclip as Jt, IconSquare as Qt, IconArrowUp as Xt, IconChevronDown as mt, IconEdit as ft, IconPencil as Zt, IconChevronRight as _t, IconShieldQuestion as en, IconTool as tn, IconChevronLeft as nn, IconRotate as rn, IconThumbUp as sn, IconThumbDown as on, IconClock as an, IconArrowDown as cn } from "@tabler/icons-react";
/* empty css                               */
import { createContext as ln, useContext as un, useState as R, useRef as I, useEffect as j, useLayoutEffect as de, useCallback as B, memo as ye, useMemo as J, Fragment as nt, useId as wt } from "react";
import { flushSync as dn } from "react-dom";
import { o as pn } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as hn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as mn } from "@ui-sdk/core";
import { S as Ce } from "./chunks/swap-HkFMuNJ0.js";
import { Tooltip as fn } from "./tooltip.js";
import { DropdownMenu as gt } from "./dropdown-menu.js";
import { Button as pe } from "./button.js";
import { T as vt } from "./chunks/text-shimmer-2YCom34d.js";
import { usePuiPortalProps as _n } from "./theme.js";
const wn = "_root_pw02u_3", gn = "_srOnly_pw02u_39", vn = "_chip_pw02u_51", kn = "_headerButton_pw02u_52", Nn = "_action_pw02u_53", bn = "_thought_pw02u_54", yn = "_toolChip_pw02u_55", Cn = "_labelButton_pw02u_56", xn = "_roundButton_pw02u_57", In = "_suggestion_pw02u_58", Tn = "_attachmentRemove_pw02u_59", Rn = "_jump_pw02u_60", Sn = "_send_pw02u_61", Mn = "_header_pw02u_52", Ln = "_spacer_pw02u_129", $n = "_title_pw02u_155", An = "_chipChevron_pw02u_165", En = "_titleSlot_pw02u_174", Dn = "_titleText_pw02u_177", Bn = "_chipMark_pw02u_183", zn = "_replyMark_pw02u_190", Wn = "_sourceMark_pw02u_191", On = "_toolMark_pw02u_192", Fn = "_suggestionIcon_pw02u_193", Hn = "_menu_pw02u_207", jn = "_swap_pw02u_213", Kn = "_swapItem_pw02u_220", Pn = "_glyph_pw02u_246", Un = "_glyphItem_pw02u_251", qn = "_body_pw02u_277", Vn = "_scroller_pw02u_284", Gn = "_content_pw02u_292", Yn = "_pane_pw02u_298", Jn = "_thread_pw02u_315", Qn = "_turn_pw02u_326", Xn = "_turnBody_pw02u_330", Zn = "_userRow_pw02u_345", er = "_userLine_pw02u_351", tr = "_userActions_pw02u_358", nr = "_bubble_pw02u_363", rr = "_bubbleText_pw02u_371", sr = "_sentAttachments_pw02u_376", or = "_attachments_pw02u_377", ir = "_sentImage_pw02u_390", ar = "_editCard_pw02u_402", cr = "_editActions_pw02u_418", lr = "_reply_pw02u_190", ur = "_replyHead_pw02u_433", dr = "_reasoning_pw02u_449", pr = "_fold_pw02u_449", hr = "_markDot_pw02u_461", mr = "_thoughtStatic_pw02u_469", fr = "_thoughtLabel_pw02u_480", _r = "_thoughtChevron_pw02u_483", wr = "_statusLine_pw02u_492", gr = "_statusIcon_pw02u_512", vr = "_reasoningText_pw02u_516", kr = "_markdown_pw02u_526", Nr = "_heading_pw02u_529", br = "_strong_pw02u_532", yr = "_foldInner_pw02u_547", Cr = "_tools_pw02u_554", xr = "_tool_pw02u_55", Ir = "_toolIcon_pw02u_583", Tr = "_toolName_pw02u_587", Rr = "_toolError_pw02u_590", Sr = "_toolWaiting_pw02u_593", Mr = "_toolRow_pw02u_597", Lr = "_approval_pw02u_604", $r = "_toolMarks_pw02u_613", Ar = "_toolSummary_pw02u_623", Er = "_spinner_pw02u_629", Dr = "_toolDetail_pw02u_637", Br = "_sourceList_pw02u_643", zr = "_sourceRow_pw02u_651", Wr = "_sourceRowIndex_pw02u_669", Or = "_sourceRowTitle_pw02u_676", Fr = "_sourceRowDomain_pw02u_682", Hr = "_io_pw02u_688", jr = "_ioLabel_pw02u_692", Kr = "_ioPre_pw02u_697", Pr = "_paragraph_pw02u_718", Ur = "_list_pw02u_720", qr = "_inlineCode_pw02u_743", Vr = "_chunk_pw02u_754", Gr = "_cites_pw02u_763", Yr = "_cite_pw02u_763", Jr = "_sourceCard_pw02u_792 _surface_1a7cq_2", Qr = "_sourceHead_pw02u_810", Xr = "_sourceDomain_pw02u_823", Zr = "_sourceIndex_pw02u_829", es = "_sourceTitle_pw02u_833", ts = "_sourceSnippet_pw02u_836", ns = "_codeBlock_pw02u_842", rs = "_codeHead_pw02u_849", ss = "_codeLang_pw02u_858", os = "_codePre_pw02u_869", is = "_tokKeyword_pw02u_877", as = "_tokNumber_pw02u_880", cs = "_tokString_pw02u_883", ls = "_tokComment_pw02u_886", us = "_error_pw02u_891", ds = "_errorIcon_pw02u_902", ps = "_errorText_pw02u_906", hs = "_errorTitle_pw02u_911", ms = "_errorMessage_pw02u_914", fs = "_stopped_pw02u_917", _s = "_actions_pw02u_926", ws = "_meta_pw02u_938", gs = "_actionGroup_pw02u_975", vs = "_versions_pw02u_992", ks = "_versionCount_pw02u_996", Ns = "_hoverable_pw02u_1004", bs = "_empty_pw02u_1022", ys = "_greeting_pw02u_1031", Cs = "_suggestions_pw02u_1039", xs = "_dock_pw02u_1091", Is = "_composer_pw02u_1098", Ts = "_attachment_pw02u_59", Rs = "_attachmentThumb_pw02u_1134", Ss = "_attachmentLead_pw02u_1142", Ms = "_attachmentBusy_pw02u_1161", Ls = "_attachmentError_pw02u_1164", $s = "_attachmentIcon_pw02u_1167", As = "_attachmentName_pw02u_1171", Es = "_attachmentSize_pw02u_1177", Ds = "_composerRow_pw02u_1189", Bs = "_field_pw02u_1203", zs = "_input_pw02u_1209", Ws = "_editField_pw02u_1241", Os = "_modelName_pw02u_1293", o = {
  root: wn,
  srOnly: gn,
  chip: vn,
  headerButton: kn,
  action: Nn,
  thought: bn,
  toolChip: yn,
  labelButton: Cn,
  roundButton: xn,
  suggestion: In,
  attachmentRemove: Tn,
  jump: Rn,
  send: Sn,
  header: Mn,
  spacer: Ln,
  title: $n,
  chipChevron: An,
  titleSlot: En,
  titleText: Dn,
  chipMark: Bn,
  replyMark: zn,
  sourceMark: Wn,
  toolMark: On,
  suggestionIcon: Fn,
  menu: Hn,
  swap: jn,
  swapItem: Kn,
  glyph: Pn,
  glyphItem: Un,
  body: qn,
  scroller: Vn,
  content: Gn,
  pane: Yn,
  thread: Jn,
  turn: Qn,
  turnBody: Xn,
  userRow: Zn,
  userLine: er,
  userActions: tr,
  bubble: nr,
  bubbleText: rr,
  sentAttachments: sr,
  attachments: or,
  sentImage: ir,
  editCard: ar,
  editActions: cr,
  reply: lr,
  replyHead: ur,
  reasoning: dr,
  fold: pr,
  markDot: hr,
  thoughtStatic: mr,
  thoughtLabel: fr,
  thoughtChevron: _r,
  statusLine: wr,
  statusIcon: gr,
  reasoningText: vr,
  markdown: kr,
  heading: Nr,
  strong: br,
  foldInner: yr,
  tools: Cr,
  tool: xr,
  toolIcon: Ir,
  toolName: Tr,
  toolError: Rr,
  toolWaiting: Sr,
  toolRow: Mr,
  approval: Lr,
  toolMarks: $r,
  toolSummary: Ar,
  spinner: Er,
  toolDetail: Dr,
  sourceList: Br,
  sourceRow: zr,
  sourceRowIndex: Wr,
  sourceRowTitle: Or,
  sourceRowDomain: Fr,
  io: Hr,
  ioLabel: jr,
  ioPre: Kr,
  paragraph: Pr,
  list: Ur,
  inlineCode: qr,
  chunk: Vr,
  cites: Gr,
  cite: Yr,
  sourceCard: Jr,
  sourceHead: Qr,
  sourceDomain: Xr,
  sourceIndex: Zr,
  sourceTitle: es,
  sourceSnippet: ts,
  codeBlock: ns,
  codeHead: rs,
  codeLang: ss,
  codePre: os,
  tokKeyword: is,
  tokNumber: as,
  tokString: cs,
  tokComment: ls,
  error: us,
  errorIcon: ds,
  errorText: ps,
  errorTitle: hs,
  errorMessage: ms,
  stopped: fs,
  actions: _s,
  meta: ws,
  actionGroup: gs,
  versions: vs,
  versionCount: ks,
  hoverable: Ns,
  empty: bs,
  greeting: ys,
  suggestions: Cs,
  dock: xs,
  composer: Is,
  attachment: Ts,
  attachmentThumb: Rs,
  attachmentLead: Ss,
  attachmentBusy: Ms,
  attachmentError: Ls,
  attachmentIcon: $s,
  attachmentName: As,
  attachmentSize: Es,
  composerRow: Ds,
  field: Bs,
  input: zs,
  editField: Ws,
  modelName: Os
}, O = (...e) => e.filter(Boolean).join(" "), kt = ln(null);
function Q() {
  const e = un(kt);
  if (!e) throw new Error("AI chat parts render inside AiChat.");
  return e;
}
const Fs = { omega: 30, eps: 0.05 };
function X({ swapKey: e, className: t, children: n }) {
  return /* @__PURE__ */ r(Ce, { swapKey: e, className: O(o.swap, t), itemClassName: o.swapItem, width: Fs, children: n });
}
function xe({ open: e, id: t, className: n, children: s }) {
  return /* @__PURE__ */ r("div", { id: t, className: o.fold, "data-open": e || void 0, inert: !e || void 0, children: /* @__PURE__ */ r("div", { className: O(o.foldInner, n), children: s }) });
}
function H({ label: e, className: t, children: n, ...s }) {
  return /* @__PURE__ */ r(fn, { content: e, children: /* @__PURE__ */ r("button", { type: "button", ...s, "aria-label": e, className: O(o.action, t), children: n }) });
}
function We({ text: e, what: t, withLabel: n, className: s }) {
  const { copy: l } = Q(), [u, a] = R(!1), c = I(0);
  j(() => () => clearTimeout(c.current), []);
  const p = async () => {
    await l(e, t) && (a(!0), clearTimeout(c.current), c.current = window.setTimeout(() => a(!1), 1600));
  }, m = /* @__PURE__ */ r(Ce, { swapKey: u ? "done" : "copy", className: o.glyph, itemClassName: o.glyphItem, children: u ? /* @__PURE__ */ r(qt, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) : /* @__PURE__ */ r(Vt, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) });
  return n ? /* @__PURE__ */ N("button", { type: "button", className: O(o.labelButton, s), onClick: p, children: [
    m,
    /* @__PURE__ */ r(X, { swapKey: u ? "Copied" : "Copy", children: u ? "Copied" : "Copy" })
  ] }) : /* @__PURE__ */ r(H, { label: "Copy", className: s, onClick: p, children: m });
}
function Hs(e) {
  if (e != null)
    return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
const Oe = (e) => !!e.type?.startsWith("image/");
function rt(e, t) {
  if (!t?.trim()) return !0;
  const n = e.name.toLowerCase(), s = e.type.toLowerCase();
  return t.split(",").some((l) => {
    const u = l.trim().toLowerCase();
    return u ? u.startsWith(".") ? n.endsWith(u) : u.endsWith("/*") ? s.startsWith(u.slice(0, -1)) : s === u : !1;
  });
}
const Ae = (e) => e.map((t) => t.name).join(", ");
let js = 0;
const st = () => `draft-${(js++).toString(36)}`;
function Ks({ accept: e, onAttach: t, announce: n }) {
  const [s, l] = R([]), u = I(s);
  de(() => {
    u.current = s;
  });
  const a = I(!0);
  j(() => (a.current = !0, () => {
    a.current = !1;
    for (const d of u.current) d.preview && URL.revokeObjectURL(d.preview);
  }), []);
  const c = B(
    (d) => {
      const k = d.filter((v) => rt(v, e)), _ = d.filter((v) => !rt(v, e));
      if (_.length && n(`Can't attach ${Ae(_)}: this chat doesn't accept that file type`), !k.length) return;
      const b = k.map((v) => ({
        key: st(),
        status: t ? "uploading" : "ready",
        file: { name: v.name, size: v.size, ...v.type ? { type: v.type } : {} },
        preview: Oe(v) ? URL.createObjectURL(v) : void 0
      }));
      if (l((v) => [...v, ...b]), !t) {
        _.length || n(`Attached ${Ae(k)}`);
        return;
      }
      const w = new Set(b.map((v) => v.key));
      t(k).then(
        (v) => {
          if (a.current) {
            for (const y of b.slice(v.length)) y.preview && URL.revokeObjectURL(y.preview);
            l((y) => {
              const M = new Set(y.filter((A) => w.has(A.key)).map((A) => A.key)), S = v.flatMap(
                (A, W) => b[W] && !M.has(b[W].key) ? [] : [{ key: b[W]?.key ?? st(), status: "ready", file: A, preview: b[W]?.preview }]
              ), $ = y.findIndex((A) => w.has(A.key)), z = y.filter((A) => !w.has(A.key));
              return $ >= 0 && z.splice($, 0, ...S), z;
            }), n(`Attached ${v.map((y) => y.name).join(", ")}`);
          }
        },
        (v) => {
          if (!a.current) return;
          const y = v instanceof Error ? v.message : String(v ?? "Upload failed");
          l((M) => M.map((S) => w.has(S.key) ? { ...S, status: "failed", error: y } : S)), n(`Couldn't upload ${Ae(k)}: ${y}`);
        }
      );
    },
    [e, t, n]
  ), p = B((d) => {
    const k = u.current.find((_) => _.key === d);
    k?.preview && URL.revokeObjectURL(k.preview), l((_) => _.filter((b) => b.key !== d));
  }, []), m = B(() => {
    for (const d of u.current) d.preview && URL.revokeObjectURL(d.preview);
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
  const u = Hs(e.size), [a, c] = R(!1), p = n !== "failed" && !a ? t : void 0;
  return /* @__PURE__ */ N("span", { className: o.attachment, "data-status": n, title: s, children: [
    /* @__PURE__ */ N("span", { className: o.attachmentLead, "aria-hidden": !0, children: [
      p ? /* @__PURE__ */ r("img", { src: p, alt: "", className: o.attachmentThumb, onError: () => c(!0) }) : n === "ready" && /* @__PURE__ */ r(Gt, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentIcon }),
      n === "uploading" && /* @__PURE__ */ r(ht, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: O(o.spinner, p && o.attachmentBusy) }),
      n === "failed" && /* @__PURE__ */ r(ze, { "aria-hidden": "true", size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", className: o.attachmentError })
    ] }),
    /* @__PURE__ */ r("span", { className: o.attachmentName, children: e.name }),
    n === "uploading" && /* @__PURE__ */ r("span", { className: o.srOnly, children: ", uploading" }),
    n === "failed" && /* @__PURE__ */ N("span", { className: o.srOnly, children: [
      ", upload failed: ",
      s
    ] }),
    u && n !== "failed" && /* @__PURE__ */ r("span", { className: o.attachmentSize, children: u }),
    l && /* @__PURE__ */ r("button", { type: "button", className: o.attachmentRemove, "aria-label": `Remove ${e.name}`, onClick: l, children: /* @__PURE__ */ r(Yt, { size: 13, strokeWidth: 2, "aria-hidden": !0 }) })
  ] });
}
function Ps({ file: e }) {
  const [t, n] = R(!1);
  return Oe(e) && e.url && !t ? /* @__PURE__ */ r("img", { src: e.url, alt: e.name, className: o.sentImage, onError: () => n(!0) }) : /* @__PURE__ */ r(Nt, { file: e });
}
function bt({ value: e, onChange: t, label: n, placeholder: s, onKeyDown: l, fieldRef: u, className: a }) {
  return /* @__PURE__ */ r("div", { className: O(o.field, a), "data-value": e, children: /* @__PURE__ */ r(
    "textarea",
    {
      ref: u,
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
const yt = (e) => e.key === "Enter" && !e.shiftKey && !mn(e), ke = (e) => e.dataTransfer.types.includes("Files"), Us = ye(function({ placeholder: t, busy: n, onSend: s, onStop: l, onAttach: u, accept: a, announce: c, fieldRef: p }) {
  const [m, d] = R(""), { drafts: k, add: _, remove: b, clear: w } = Ks({ accept: a, onAttach: u, announce: c }), [v, y] = R(!1), M = I(0), S = I(null), $ = !!(m.trim() || k.length), z = k.some((f) => f.status === "uploading") ? "Wait for the upload to finish" : k.some((f) => f.status === "failed") ? "Remove the file that failed to upload" : null, A = $ && !z, W = () => {
    if ($) {
      if (z) return c(z);
      s(m.trim(), k.map((f) => f.file)), d(""), w();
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
        ke(f) && (f.preventDefault(), M.current++, y(!0));
      },
      onDragOver: (f) => {
        ke(f) && (f.preventDefault(), f.dataTransfer.dropEffect = "copy");
      },
      onDragLeave: (f) => {
        !ke(f) || --M.current > 0 || (M.current = 0, y(!1));
      },
      onDrop: (f) => {
        ke(f) && (f.preventDefault(), M.current = 0, y(!1), _([...f.dataTransfer.files]));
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
          /* @__PURE__ */ r(H, { label: "Attach files", className: o.roundButton, onClick: () => S.current?.click(), children: /* @__PURE__ */ r(Jt, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
          /* @__PURE__ */ r(
            "input",
            {
              ref: S,
              type: "file",
              multiple: !0,
              hidden: !0,
              accept: a,
              onChange: (f) => {
                _([...f.target.files ?? []]), f.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ r(
            bt,
            {
              value: m,
              onChange: d,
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
              children: /* @__PURE__ */ r(Ce, { swapKey: n ? "stop" : "send", className: o.glyph, itemClassName: o.glyphItem, children: n ? /* @__PURE__ */ r(Qt, { size: 13, fill: "currentColor", strokeWidth: 0, "aria-hidden": !0 }) : /* @__PURE__ */ r(Xt, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
            }
          )
        ] })
      ]
    }
  );
});
function qs(e, t, n) {
  const [s, l] = R(!1), u = I({ stuck: !0, raf: 0, top: 0, reduced: n });
  de(() => {
    u.current.reduced = n;
  }, [n]);
  const a = B(() => {
    const d = u.current;
    if (d.raf) return;
    const k = () => {
      d.raf = 0;
      const _ = e.current;
      if (!_ || !d.stuck) return;
      const b = _.scrollHeight - _.clientHeight, w = b - _.scrollTop;
      if (w <= 1 || d.reduced) {
        _.scrollTop = b, d.top = _.scrollTop;
        return;
      }
      _.scrollTop += Math.max(1, w * 0.22), d.top = _.scrollTop, d.raf = requestAnimationFrame(k);
    };
    d.raf = requestAnimationFrame(k);
  }, [e]);
  j(() => {
    const d = e.current, k = t.current;
    if (!d || !k) return;
    const _ = u.current, b = () => d.scrollHeight - d.clientHeight - d.scrollTop, w = () => {
      d.style.setProperty("--chat-viewport", `${d.clientHeight}px`), _.stuck ? a() : l(b() > 48);
    }, v = () => {
      const S = b();
      d.scrollTop < _.top - 2 && (_.stuck = !1), S < 2 && (_.stuck = !0), _.top = d.scrollTop, l(!_.stuck && S > 48);
    }, y = (S) => {
      S.deltaY < 0 && d.scrollHeight > d.clientHeight && (_.stuck = !1);
    }, M = new ResizeObserver(w);
    return M.observe(d), M.observe(k), d.addEventListener("scroll", v, { passive: !0 }), d.addEventListener("wheel", y, { passive: !0 }), () => {
      M.disconnect(), d.removeEventListener("scroll", v), d.removeEventListener("wheel", y), cancelAnimationFrame(_.raf), _.raf = 0;
    };
  }, [e, t, a]);
  const c = B(() => {
    u.current.stuck = !0, l(!1), a();
  }, [a]), p = B(
    (d) => {
      const k = e.current, _ = u.current;
      k && (cancelAnimationFrame(_.raf), _.raf = 0, _.stuck = d == null, k.scrollTop = d ?? k.scrollHeight, _.top = k.scrollTop, l(d != null && k.scrollHeight - k.clientHeight - k.scrollTop > 48));
    },
    [e]
  ), m = B(() => u.current.stuck ? null : e.current?.scrollTop ?? null, [e]);
  return { away: s, stick: c, place: p, position: m };
}
const Vs = /* @__PURE__ */ r(ft, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 });
function Gs(e, t, n, s) {
  const l = [{ label: "New chat", icon: Vs, onSelect: s }], u = /* @__PURE__ */ new Map();
  for (const a of e) u.set(a.group ?? "", [...u.get(a.group ?? "") ?? [], a]);
  for (const [a, c] of u)
    a && l.push({ type: "label", label: a, separatorBefore: !0 }), c.forEach(
      (p, m) => l.push({ label: p.title, current: p.id === t, onSelect: () => n(p.id), separatorBefore: !a && m === 0 })
    );
  return l;
}
const Ys = ye(function({ title: t, chats: n, openId: s, modelPicker: l, model: u, models: a, onOpenChat: c, onNewChat: p, onModel: m }) {
  const d = /* @__PURE__ */ r(X, { swapKey: t, className: o.titleSlot, children: /* @__PURE__ */ r("span", { className: o.titleText, children: t }) });
  return /* @__PURE__ */ N("header", { className: o.header, children: [
    n ? /* @__PURE__ */ r(
      gt,
      {
        align: "start",
        contentClassName: o.menu,
        items: Gs(n, s, c, p),
        trigger: /* @__PURE__ */ N("button", { type: "button", className: o.chip, "data-kind": "title", "aria-label": `Chats, current: ${t}`, children: [
          d,
          /* @__PURE__ */ r(mt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.chipChevron })
        ] })
      }
    ) : /* @__PURE__ */ r("span", { className: o.title, children: d }),
    /* @__PURE__ */ r("span", { className: o.spacer }),
    l ?? (u && a?.length ? /* @__PURE__ */ r(Js, { model: u, models: a, onModel: m }) : null),
    /* @__PURE__ */ r(H, { label: "New chat", className: o.headerButton, onClick: p, children: /* @__PURE__ */ r(ft, { size: "var(--pui-icon-lg)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
  ] });
});
function Js({ model: e, models: t, onModel: n }) {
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
      const s = e.tools ?? [], l = s.findIndex((u) => u.id === t.tool.id);
      return { ...e, tools: l < 0 ? [...s, t.tool] : s.map((u, a) => a === l ? { ...u, ...t.tool } : u) };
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
const Qs = (e, t) => ({ ...Fe(e, t), status: "done" }), It = (e, t, n) => ({
  ...Fe(e, n),
  status: "error",
  error: t
}), Xs = (e, t, n) => ({
  ...Fe(e, n),
  content: e.content.slice(0, t),
  status: "stopped"
}), V = (e) => e?.status === "thinking" || e?.status === "streaming", De = (e) => e === " " || e === `
` || e === "	" || e === "\r";
function Zs(e, t, n) {
  let s = t;
  for (; s < e.length && !De(e[s]); )
    if (e[s] === "`" && !e.startsWith("```", s)) {
      const l = e.indexOf("`", s + 1);
      if (l < 0) return n ? e.length : null;
      s = l + 1;
    } else s++;
  return s === e.length && !n ? null : s;
}
function eo(e, t, n) {
  let s = t;
  for (; s > 0 && e[s - 1] === " "; ) s--;
  return s > 0 && e[s - 1] !== `
` ? !1 : /^(?:[-*+]|\d+[.)]|#{1,4}|```[\w+-]*|~~~[\w+-]*)$/.test(e.slice(t, n));
}
function to(e, t, n, s) {
  let l = t, u = null;
  for (let a = 0; a < n; ) {
    let c = l;
    for (; c < e.length && De(e[c]); ) c++;
    if (c >= e.length) break;
    const p = Zs(e, c, s);
    if (p === null) break;
    let m = p;
    for (; m < e.length && De(e[m]); ) m++;
    l = m, !eo(e, c, p) && (a++, u = m);
  }
  return u;
}
const ie = 34, no = 240;
function ro(e, t) {
  const [n, s] = R(null), l = I(e), u = I(t);
  de(() => {
    l.current = e, u.current = t;
  });
  const a = I({ reveal: null, raf: 0, timer: 0, last: 0, debt: 0, words: 3 }), c = e?.id, p = e?.content.length ?? 0, m = e?.final ?? !0;
  return j(() => {
    const d = a.current;
    return c && d.reveal?.id !== c && (d.reveal = { id: c, shown: 0, cuts: [0], live: !0 }, Object.assign(d, { last: 0, debt: 0, words: 3 }), s(d.reveal)), () => {
      cancelAnimationFrame(d.raf), clearTimeout(d.timer), d.raf = 0, d.timer = 0;
    };
  }, [c]), j(() => {
    const d = a.current;
    if (!c || d.reveal?.id !== c || !d.reveal.live || d.raf || d.timer) return;
    const k = (b) => {
      d.reveal = b, s(b);
    }, _ = (b) => {
      d.raf = 0;
      const w = l.current, v = d.reveal;
      if (!w || !v || w.id !== v.id) return;
      d.debt = Math.min(d.debt + (d.last ? b - d.last : ie), ie * 2), d.last = b;
      let y = v.shown;
      const M = [...v.cuts];
      let S = !1;
      for (; d.debt >= ie; ) {
        d.debt -= ie;
        const $ = to(w.content, y, d.words, w.final) ?? (w.final && y < w.content.length ? w.content.length : null);
        if ($ === null) {
          d.debt += ie, S = !0;
          break;
        }
        d.words = d.words === 3 ? 4 : 3, y = $, M.push($);
      }
      y !== v.shown && k({ ...v, shown: y, cuts: M }), y < w.content.length && !S ? d.raf = requestAnimationFrame(_) : w.final && y >= w.content.length && (d.timer = window.setTimeout(() => {
        d.timer = 0, d.reveal?.id === v.id && (k({ ...d.reveal, live: !1 }), u.current(v.id));
      }, no));
    };
    d.raf = requestAnimationFrame(_);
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
function so(e, t, n) {
  return he(e, (s) => {
    const l = s.versions.findIndex((u) => u.id === t);
    return l < 0 ? void 0 : je(s, l, { ...s.versions[l], reply: n });
  });
}
function oo(e, t, n) {
  return he(
    e,
    (s) => s.id === t ? { ...s, active: Math.max(0, Math.min(s.versions.length - 1, n)) } : void 0
  );
}
function lt(e, t, n) {
  return he(e, (s) => {
    const l = s.versions.findIndex((a) => a.reply?.id === t);
    if (l < 0) return;
    const u = s.versions[l];
    return je(s, l, { ...u, reply: n(u.reply) });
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
  const l = e.versions.map((u) => {
    const a = he(u.next, t);
    return a === u.next ? u : (s = !0, { ...u, next: a });
  });
  return s ? { ...e, versions: l } : e;
}
function ue(e, t, n, s = !1) {
  const l = [];
  let u = t;
  const a = (c) => {
    c > u && l.push({ kind: "text", at: u, text: e.slice(u, c) });
  };
  for (let c = t; c < n; ) {
    if (e.startsWith("**", c)) {
      const p = e.indexOf("**", c + 2), m = p >= 0 && p + 2 <= n;
      if (m || s && c + 2 < n) {
        const d = m ? p : n;
        a(c), l.push({ kind: "strong", at: c, children: ue(e, c + 2, d, s) }), c = u = Math.min(n, d + 2);
        continue;
      }
    } else if (e[c] === "`") {
      const p = e.indexOf("`", c + 1);
      if (p > c + 1 && p < n) {
        a(c), l.push({ kind: "code", at: c, text: e.slice(c + 1, p) }), c = u = p + 1;
        continue;
      }
    } else if (e[c] === "[") {
      const p = /^\[(\d{1,2})\]/.exec(e.slice(c, Math.min(n, c + 4)));
      if (p) {
        a(c), l.push({ kind: "cite", at: c, n: Number(p[1]) }), c = u = c + p[0].length;
        continue;
      }
    }
    c++;
  }
  return a(n), l.filter((c, p) => !(c.kind === "text" && !c.text.trim() && l[p - 1]?.kind === "cite" && l[p + 1]?.kind === "cite"));
}
const ut = /^\s*(```|~~~)\s*([\w+-]*)\s*$/, io = /^\s*([-*+]|(\d{1,3})[.)])\s+/, ao = /^#{1,4}\s+/;
function co(e, t = !1) {
  const n = [];
  let s = 0;
  for (const p of e.split(`
`))
    n.push({ at: s, text: p }), s += p.length + 1;
  const l = [];
  let u = null, a = null;
  const c = () => {
    if (u && l.push({ kind: "paragraph", at: u.at, inlines: ue(e, u.at, u.end, t) }), a) {
      const p = a.items.filter((m) => m.end > m.at).map((m) => ({ at: m.at, inlines: ue(e, m.at, m.end, t) }));
      p.length && l.push({ kind: "list", at: a.at, ordered: a.ordered, start: a.start, items: p });
    }
    u = a = null;
  };
  for (let p = 0; p < n.length; p++) {
    const { at: m, text: d } = n[p], k = ut.exec(d);
    if (k) {
      c();
      let w = p + 1;
      for (; w < n.length && !ut.test(n[w].text); ) w++;
      const v = n.slice(p + 1, w).map((y) => y.text).join(`
`);
      v.trim() && l.push({ kind: "code", at: m, lang: k[2], code: v, codeAt: n[p + 1].at }), p = w;
      continue;
    }
    if (!d.trim()) {
      c();
      continue;
    }
    const _ = ao.exec(d);
    if (_) {
      c(), l.push({ kind: "heading", at: m, inlines: ue(e, m + _[0].length, m + d.length, t) });
      continue;
    }
    const b = io.exec(d);
    if (b) {
      const w = b[2] != null;
      (u || a && a.ordered !== w) && c(), a ??= { at: m, ordered: w, start: w ? Number(b[2]) : 1, items: [] }, a.items.push({ at: m + b[0].length, end: m + d.length });
      continue;
    }
    a ? a.items[a.items.length - 1].end = m + d.length : u ? u.end = m + d.length : u = { at: m, end: m + d.length };
  }
  return c(), l;
}
function Be({ at: e, text: t, cuts: n }) {
  if (!n) return t;
  const s = e + t.length;
  let l = 0, u = n.length;
  for (; l < u; ) {
    const c = l + u >> 1;
    n[c] <= e ? l = c + 1 : u = c;
  }
  const a = [];
  for (let c = e, p = l; c < s; p++) {
    const m = p < n.length && n[p] < s ? n[p] : s;
    a.push(
      /* @__PURE__ */ r("span", { className: o.chunk, children: t.slice(c - e, m - e) }, c)
    ), c = m;
  }
  return a;
}
const Rt = (e) => {
  if (e.domain) return e.domain;
  try {
    return new URL(e.url).hostname.replace(/^www\./, "");
  } catch {
    return;
  }
};
function lo({ n: e, source: t }) {
  const n = _n();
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
    const u = e[l];
    if (u.kind !== "cite") {
      s.push(/* @__PURE__ */ r(uo, { node: u, sources: t, cuts: n }, u.at));
      continue;
    }
    const a = [];
    for (; e[l]?.kind === "cite"; l++) a.push(e[l]);
    l--, s.push(
      /* @__PURE__ */ r("span", { className: o.cites, children: a.map((c) => /* @__PURE__ */ r("span", { className: n ? o.chunk : void 0, children: /* @__PURE__ */ r(lo, { n: c.n, source: t?.[c.n - 1] }) }, c.at)) }, u.at)
    );
  }
  return s;
}
function uo({ node: e, sources: t, cuts: n }) {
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
}, po = (e) => /^(sql|psql|postgres(ql)?)$/i.test(e) ? dt.sql : /^(js|jsx|ts|tsx|javascript|typescript)$/i.test(e) ? dt.js : null, ho = /(--[^\n]*|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\$\d+|\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_]\w*)/g, mo = { keyword: o.tokKeyword, string: o.tokString, number: o.tokNumber, comment: o.tokComment };
function fo(e, t, n) {
  const s = po(n);
  if (!s) return [{ at: t, text: e }];
  const l = [];
  let u = 0;
  for (const a of e.matchAll(ho)) {
    const c = a[1] ? "comment" : a[2] ? "string" : a[3] ? "number" : s.has(a[4].toLowerCase()) ? "keyword" : void 0;
    c && (a.index > u && l.push({ at: t + u, text: e.slice(u, a.index) }), l.push({ at: t + a.index, text: a[0], tone: c }), u = a.index + a[0].length);
  }
  return u < e.length && l.push({ at: t + u, text: e.slice(u) }), l;
}
function _o({ block: e, cuts: t }) {
  const n = J(() => fo(e.code, e.codeAt, e.lang), [e.code, e.codeAt, e.lang]);
  return /* @__PURE__ */ N("div", { className: o.codeBlock, children: [
    /* @__PURE__ */ N("div", { className: o.codeHead, children: [
      /* @__PURE__ */ r("span", { className: o.codeLang, children: e.lang || "code" }),
      /* @__PURE__ */ r(We, { text: e.code, what: "Code", withLabel: !0, className: o.codeCopy })
    ] }),
    /* @__PURE__ */ r("pre", { className: o.codePre, tabIndex: 0, "aria-label": `${e.lang || "Code"} code`, children: /* @__PURE__ */ r("code", { children: n.map(
      (s) => s.tone ? /* @__PURE__ */ r("span", { className: mo[s.tone], children: /* @__PURE__ */ r(Be, { at: s.at, text: s.text, cuts: t }) }, s.at) : /* @__PURE__ */ r(Be, { at: s.at, text: s.text, cuts: t }, s.at)
    ) }) })
  ] });
}
const St = ye(function({ text: t, sources: n, cuts: s, open: l = s != null }) {
  const u = J(() => co(t, l), [t, l]);
  return /* @__PURE__ */ r("div", { className: o.markdown, children: u.map((a) => {
    switch (a.kind) {
      case "paragraph":
        return /* @__PURE__ */ r("p", { className: o.paragraph, children: /* @__PURE__ */ r(be, { nodes: a.inlines, sources: n, cuts: s }) }, a.at);
      case "heading":
        return /* @__PURE__ */ r("h3", { className: o.heading, children: /* @__PURE__ */ r(be, { nodes: a.inlines, sources: n, cuts: s }) }, a.at);
      case "list": {
        const c = a.ordered ? "ol" : "ul";
        return /* @__PURE__ */ r(c, { className: o.list, start: a.ordered && a.start !== 1 ? a.start : void 0, children: a.items.map((p) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(be, { nodes: p.inlines, sources: n, cuts: s }) }, p.at)) }, a.at);
      }
      case "code":
        return /* @__PURE__ */ r(_o, { block: a, cuts: s }, a.at);
    }
  }) });
}), wo = (e) => e < 60 ? `${e}s` : `${Math.floor(e / 60)}m ${e % 60}s`;
function Mt({ nodes: e }) {
  return e.map((t) => {
    switch (t.kind) {
      case "code":
        return /* @__PURE__ */ r("code", { className: o.inlineCode, children: t.text }, t.at);
      case "strong":
        return /* @__PURE__ */ r("strong", { className: o.strong, children: /* @__PURE__ */ r(Mt, { nodes: t.children }) }, t.at);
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
function go({ initial: e, onCancel: t, onSend: n }) {
  const [s, l] = R(e), u = I(null);
  j(() => {
    const c = u.current;
    c?.focus(), c?.setSelectionRange(c.value.length, c.value.length);
  }, []);
  const a = () => {
    s.trim() && n(s.trim());
  };
  return /* @__PURE__ */ N(
    "form",
    {
      className: o.editCard,
      onSubmit: (c) => {
        c.preventDefault(), a();
      },
      children: [
        /* @__PURE__ */ r(
          bt,
          {
            value: s,
            onChange: l,
            label: "Edit message",
            fieldRef: u,
            className: o.editField,
            onKeyDown: (c) => {
              c.key === "Escape" ? (c.preventDefault(), c.stopPropagation(), t()) : yt(c) && (c.preventDefault(), a());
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
function vo({ turnId: e, message: t, editing: n }) {
  const s = Q(), l = I(null), u = I(!1);
  return j(() => {
    n || !u.current || (u.current = !1, l.current?.focus());
  }, [n]), n ? /* @__PURE__ */ r("div", { className: o.userRow, children: /* @__PURE__ */ r(
    go,
    {
      initial: t.content,
      onCancel: () => {
        u.current = !0, s.setEditing(null);
      },
      onSend: (a) => s.edit(e, a)
    }
  ) }) : /* @__PURE__ */ N("div", { className: o.userRow, children: [
    t.attachments?.length ? /* @__PURE__ */ r("ul", { className: o.sentAttachments, "aria-label": "Attachments", children: t.attachments.map((a, c) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(Ps, { file: a }) }, a.id ?? `${a.name}-${c}`)) }) : null,
    /* @__PURE__ */ N("div", { className: o.userLine, children: [
      /* @__PURE__ */ N("div", { className: O(o.userActions, o.hoverable), children: [
        /* @__PURE__ */ r(We, { text: t.content, what: "Message" }),
        /* @__PURE__ */ r(H, { label: "Edit", ref: l, onClick: () => s.setEditing(e), children: /* @__PURE__ */ r(Zt, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] }),
      /* @__PURE__ */ r("div", { className: o.bubble, children: /* @__PURE__ */ r("p", { className: o.bubbleText, children: /* @__PURE__ */ r(Mt, { nodes: ue(t.content, 0, t.content.length) }) }) })
    ] })
  ] });
}
function ko({ tool: e, reply: t }) {
  const n = Q(), [s, l] = R(null), u = (a) => {
    s || (l(a), a === "approve" ? n.approve(e, t) : n.deny(e, t));
  };
  return /* @__PURE__ */ N("span", { role: "group", "aria-label": `Approve ${e.label}?`, className: o.approval, children: [
    /* @__PURE__ */ r(pe, { size: "xs", loading: s === "approve", "aria-disabled": s ? !0 : void 0, onClick: () => u("approve"), children: "Approve" }),
    /* @__PURE__ */ r(pe, { size: "xs", variant: "secondary", loading: s === "deny", "aria-disabled": s ? !0 : void 0, onClick: () => u("deny"), children: "Deny" })
  ] });
}
function No({ tool: e, reply: t, approvable: n }) {
  const [s, l] = R(!1), u = wt(), a = e.status === "running", c = e.status === "approval", p = a || c ? e.label : e.doneLabel ?? e.label, m = [...new Map((e.sources ?? []).filter((w) => w.mark != null).map((w) => [w.domain ?? w.url, w])).values()].slice(0, 3), d = !!(e.sources?.length || e.input || e.output), k = /* @__PURE__ */ N(pt, { children: [
    /* @__PURE__ */ r(Ce, { swapKey: e.status, className: O(o.glyph, o.toolIcon), itemClassName: o.glyphItem, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(ht, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.spinner }) : c ? /* @__PURE__ */ r(en, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolWaiting }) : e.status === "error" ? /* @__PURE__ */ r(ze, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.toolError }) : e.icon ?? /* @__PURE__ */ r(tn, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
    /* @__PURE__ */ r(X, { swapKey: p, className: o.toolName, children: a ? /* @__PURE__ */ r(vt, { display: "inline-block", children: p }) : p }),
    m.length > 0 && /* @__PURE__ */ r("span", { className: o.toolMarks, "aria-hidden": !0, children: m.map((w, v) => /* @__PURE__ */ r("span", { className: o.toolMark, children: w.mark }, v)) }),
    e.status === "error" && /* @__PURE__ */ r("span", { className: o.srOnly, children: ", failed" }),
    c ? /* @__PURE__ */ r("span", { className: o.toolSummary, children: "Awaiting approval" }) : e.summary && /* @__PURE__ */ r("span", { className: o.toolSummary, children: e.summary })
  ] }), _ = d ? /* @__PURE__ */ r("button", { type: "button", className: o.toolChip, "aria-expanded": s, "aria-controls": u, onClick: () => l((w) => !w), children: k }) : /* @__PURE__ */ r("span", { className: o.toolChip, children: k }), b = c && n && V(t);
  return /* @__PURE__ */ N("div", { className: o.tool, children: [
    b ? /* @__PURE__ */ N("div", { className: o.toolRow, children: [
      _,
      /* @__PURE__ */ r(ko, { tool: e, reply: t })
    ] }) : _,
    d && /* @__PURE__ */ r(xe, { open: s, id: u, children: /* @__PURE__ */ N("div", { className: o.toolDetail, children: [
      e.sources?.length ? /* @__PURE__ */ r("ol", { className: o.sourceList, children: e.sources.map((w, v) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ N("a", { className: o.sourceRow, href: w.url, target: "_blank", rel: "noreferrer", children: [
        /* @__PURE__ */ r("span", { className: o.sourceRowIndex, children: v + 1 }),
        w.mark != null && /* @__PURE__ */ r("span", { className: o.sourceMark, "aria-hidden": "true", children: w.mark }),
        /* @__PURE__ */ r("span", { className: o.sourceRowTitle, children: w.title }),
        /* @__PURE__ */ r("span", { className: o.sourceRowDomain, children: Rt(w) })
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
function bo({ text: e }) {
  const [t, n] = R(e);
  return e && e !== t && n(e), /* @__PURE__ */ r(xe, { open: !!e, children: /* @__PURE__ */ N("p", { className: o.statusLine, children: [
    /* @__PURE__ */ r(an, { size: 13, strokeWidth: 2, "aria-hidden": !0, className: o.statusIcon }),
    t && /* @__PURE__ */ r(X, { swapKey: t, children: t })
  ] }) });
}
function yo({ reply: e }) {
  const { modelOf: t } = Q(), n = t(e.model), [s, l] = R(!1), u = wt(), a = e.status === "thinking" && e.thoughtFor == null, c = a ? "Thinking" : e.thoughtFor != null ? `Thought for ${wo(e.thoughtFor)}` : e.reasoning ? "Reasoning" : null, p = c && /* @__PURE__ */ r(X, { swapKey: c, className: o.thoughtLabel, children: a ? /* @__PURE__ */ r(vt, { display: "inline-block", children: c }) : c });
  return /* @__PURE__ */ N("div", { className: o.reasoning, children: [
    /* @__PURE__ */ r("span", { className: o.srOnly, children: n?.name ?? "Assistant" }),
    /* @__PURE__ */ N("div", { className: o.replyHead, "data-unmarked": !n || void 0, hidden: !p, children: [
      n && /* @__PURE__ */ r("span", { className: o.replyMark, "aria-hidden": !0, children: n.mark ?? /* @__PURE__ */ r("span", { className: o.markDot }) }),
      e.reasoning ? /* @__PURE__ */ N("button", { type: "button", className: o.thought, "aria-expanded": s, "aria-controls": u, onClick: () => l((m) => !m), children: [
        p,
        /* @__PURE__ */ r(_t, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.thoughtChevron })
      ] }) : p && /* @__PURE__ */ r("span", { className: o.thoughtStatic, children: p })
    ] }),
    V(e) && /* @__PURE__ */ r(bo, { text: e.statusText }),
    e.reasoning && /* @__PURE__ */ r(xe, { open: s, id: u, children: /* @__PURE__ */ r("div", { className: o.reasoningText, children: /* @__PURE__ */ r(St, { text: e.reasoning, cuts: null, open: a }) }) })
  ] });
}
function Co({
  turnId: e,
  active: t,
  count: n,
  reply: s,
  feedback: l,
  rateable: u,
  meta: a,
  versionsOnly: c
}) {
  const p = Q(), m = (d) => p.rate(s, l === d ? null : d);
  return /* @__PURE__ */ N("div", { className: o.actions, children: [
    n > 1 && /* @__PURE__ */ N("div", { role: "group", "aria-label": `Version ${t + 1} of ${n}`, className: o.versions, children: [
      /* @__PURE__ */ r(H, { label: "Previous version", disabled: t === 0, onClick: () => p.switchVersion(e, t - 1), children: /* @__PURE__ */ r(nn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      /* @__PURE__ */ N("span", { className: o.versionCount, "aria-hidden": !0, children: [
        t + 1,
        " / ",
        n
      ] }),
      /* @__PURE__ */ r(H, { label: "Next version", disabled: t === n - 1, onClick: () => p.switchVersion(e, t + 1), children: /* @__PURE__ */ r(_t, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
    ] }),
    !c && /* @__PURE__ */ N("div", { className: O(o.actionGroup, o.hoverable), children: [
      /* @__PURE__ */ r(We, { text: s.content, what: "Reply" }),
      /* @__PURE__ */ r(H, { label: "Retry", onClick: () => p.retry(e), children: /* @__PURE__ */ r(rn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
      u && /* @__PURE__ */ N(pt, { children: [
        /* @__PURE__ */ r(H, { label: "Good response", "aria-pressed": l === "up", onClick: () => m("up"), children: /* @__PURE__ */ r(sn, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) }),
        /* @__PURE__ */ r(H, { label: "Bad response", "aria-pressed": l === "down", onClick: () => m("down"), children: /* @__PURE__ */ r(on, { size: "var(--pui-icon-sm)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 }) })
      ] })
    ] }),
    a != null && a !== !1 && /* @__PURE__ */ r("div", { className: o.meta, children: a })
  ] });
}
function xo({ turnId: e, active: t, count: n, reply: s, reveal: l, feedback: u, options: a }) {
  const c = Q(), p = l?.live ? l : null, m = p ? s.content.slice(0, p.shown) : s.content, d = !V(s) && !p, k = d ? a.renderMeta?.(s) : null, _ = s.status === "error";
  return /* @__PURE__ */ N("div", { className: o.reply, children: [
    /* @__PURE__ */ r(yo, { reply: s }),
    s.tools?.length ? /* @__PURE__ */ r("div", { className: o.tools, children: s.tools.map((b) => /* @__PURE__ */ r(No, { tool: b, reply: s, approvable: a.approvable }, b.id)) }) : null,
    m && /* @__PURE__ */ r(St, { text: m, sources: s.sources, cuts: p ? p.cuts : null }),
    s.status === "error" && /* @__PURE__ */ N("div", { className: o.error, children: [
      /* @__PURE__ */ r(ze, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0, className: o.errorIcon }),
      /* @__PURE__ */ N("div", { className: o.errorText, children: [
        /* @__PURE__ */ r("span", { className: o.errorTitle, children: "Reply failed" }),
        s.error && /* @__PURE__ */ r("span", { className: o.errorMessage, children: s.error })
      ] }),
      /* @__PURE__ */ r(pe, { variant: "secondary", size: "xs", onClick: () => c.retry(e), children: "Retry" })
    ] }),
    s.status === "stopped" && d && /* @__PURE__ */ r("p", { className: o.stopped, children: "Stopped" }),
    d && (!_ || n > 1 || k != null && k !== !1) && /* @__PURE__ */ r(
      Co,
      {
        turnId: e,
        active: t,
        count: n,
        reply: s,
        feedback: u,
        rateable: a.rateable,
        meta: k,
        versionsOnly: _
      }
    )
  ] });
}
const Io = ye(function({
  turnId: t,
  versionId: n,
  active: s,
  count: l,
  user: u,
  reply: a,
  index: c,
  last: p,
  reveal: m,
  feedback: d,
  editing: k,
  options: _
}) {
  const b = V(a) || !!m?.live;
  return /* @__PURE__ */ r("article", { className: o.turn, "aria-label": `Message ${c + 1}`, "aria-busy": b || void 0, "data-last": p || void 0, children: /* @__PURE__ */ N("div", { className: o.turnBody, children: [
    /* @__PURE__ */ r(vo, { turnId: t, message: u, editing: k }),
    a && /* @__PURE__ */ r(xo, { turnId: t, active: s, count: l, reply: a, reveal: m, feedback: d, options: _ })
  ] }, n) });
});
let To = 0;
const ae = (e) => `${e}-${Date.now().toString(36)}${(To++).toString(36)}`, Y = "chat-open";
function Ee(e) {
  if (e.title) return e.title;
  const t = e.thread?.versions[e.thread.active].user.content.replace(/[`*]/g, "").trim();
  if (!t) return "New chat";
  const n = t.split(/\s+/).slice(0, 6).join(" ");
  return n.length > 40 ? `${n.slice(0, 39).trimEnd()}…` : n.length < t.length ? `${n}…` : n;
}
function Ro() {
  const [e, t] = R(""), n = I(!1), s = B((l) => {
    n.current = !n.current, t(n.current ? `${l} ` : l);
  }, []);
  return [e, s];
}
function Uo(e) {
  return /* @__PURE__ */ r(So, { ...e }, e.chatId);
}
function So({
  respond: e,
  models: t,
  model: n,
  defaultModel: s,
  modelPicker: l,
  initialMessages: u,
  title: a,
  history: c,
  suggestions: p,
  greeting: m = "What are we working on?",
  placeholder: d = "Ask anything",
  onAttach: k,
  accept: _,
  onMessagesChange: b,
  renderMeta: w,
  onFeedback: v,
  onModelChange: y,
  onNewChat: M,
  onApprove: S,
  onDeny: $,
  fill: z,
  className: A
}) {
  const W = hn(), f = I(null);
  f.current ??= [
    { id: Y, title: a, group: c?.[0]?.group, thread: it(u ?? []), scroll: null },
    ...(c ?? []).map((i) => ({ id: i.id, title: i.title, group: i.group, thread: it(i.messages), scroll: null }))
  ];
  const [K, Lt] = R(f.current), me = B((i) => {
    f.current = i(f.current), Lt(f.current);
  }, []), fe = B(
    (i, h) => me((g) => g.map((T) => T.id === i ? { ...T, thread: h(T.thread) } : T)),
    [me]
  ), [E, Ke] = R(Y), Pe = I(Y), [$t, Ue] = R(!1), [At, Et] = R(s ?? t?.[0]?.id), _e = n ?? At, we = t?.find((i) => i.id === _e), [Dt, Bt] = R({}), [zt, Ie] = R(null), [Z, qe] = R(null), ee = I(null), [Wt, D] = Ro(), Ve = I(null), Ge = I(null), Ye = I(null), Te = I(null), P = qs(Ge, Ye, W), Ot = B((i) => (Ge.current = i, pn(i)), []), te = K.find((i) => i.id === E) ?? K[0], Je = Z && K.find((i) => i.id === Z.chatId)?.thread, ne = Z && Je ? le(Je, Z.replyId) : void 0, Ft = J(
    () => ne ? { id: ne.id, content: ne.content, final: !V(ne) } : null,
    [ne]
  ), Ht = B(
    (i) => {
      f.current.map((g) => le(g.thread, i)).find(Boolean)?.status === "done" && D("Reply finished"), ee.current?.replyId === i && (ee.current = null), qe((g) => g?.replyId === i ? null : g);
    },
    [D]
  ), re = ro(Ft, Ht), se = I(re), oe = (i) => (performance.now() - i.started) / 1e3, G = (i) => {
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
    fe(i.chatId, (C) => lt(C, i.replyId, (q) => Xs(q, T, oe(i)))), D("Reply stopped"), G(i.chatId);
  }, ge = (i, h) => {
    Re();
    const g = { id: ae("reply"), role: "assistant", content: "", ..._e ? { model: _e } : {}, status: "thinking" };
    let T = null;
    fe(i, (x) => T = h(x, g)), Ie(null), P.stick();
    const C = { chatId: i, replyId: g.id, controller: new AbortController(), started: performance.now() };
    ee.current = C, qe({ chatId: i, replyId: g.id }), D(we ? `${we.name} is replying` : "Replying"), G(i);
    const q = at(T).filter((x) => x.id !== g.id), Ut = () => le(f.current.find((x) => x.id === i)?.thread ?? null, g.id), tt = (x) => fe(i, (F) => lt(F, g.id, x)), Le = (x) => {
      tt(x), L.current.report(i);
    }, { signal: ve } = C.controller;
    (async () => {
      try {
        for await (const x of e(q, { signal: ve, model: we, replyId: g.id })) {
          if (ve.aborted) return;
          if (x.type === "tool" && x.tool.status === "approval" && Ut()?.tools?.find(($e) => $e.id === x.tool.id)?.status !== "approval" && D(`Approval needed: ${x.tool.label}`), x.type === "error") {
            Le((F) => ot(F, x, oe(C))), D(`Reply failed: ${x.message}`);
            return;
          }
          tt((F) => ot(F, x, oe(C)));
        }
        ve.aborted || Le((x) => Qs(x, oe(C)));
      } catch (x) {
        if (ve.aborted) return;
        const F = x instanceof Error ? x.message : String(x);
        Le(($e) => It($e, F, oe(C))), D(`Reply failed: ${F}`);
      }
    })();
  }, Se = (i, h) => Ne(f.current.find((g) => g.id === i)?.thread ?? null).find((g) => g.turn.id === h), jt = (i, h = []) => {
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
      g && (fe(E, (T) => oo(T, i, h)), D(`Version ${h + 1} of ${g.turn.versions.length}`), G(E));
    },
    rate: (i, h) => {
      Bt((g) => ({ ...g, [i.id]: h })), v?.(i, h), D(h === "up" ? "Marked as a good response" : h === "down" ? "Marked as a bad response" : "Rating cleared");
    },
    approve: (i, h) => S?.(i, h),
    deny: (i, h) => $?.(i, h),
    send: jt,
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
    answerTrailing: (i) => ge(Y, (h, g) => so(h, i, g)),
    pickModel: (i) => {
      const h = t?.find((g) => g.id === i);
      !h || h.id === _e || (n === void 0 && Et(i), y?.(h), D(`Model: ${h.name}`));
    }
  }, L = I(Xe);
  de(() => {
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
  de(() => {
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
  const Kt = J(
    () => K.filter((i) => i.thread).map((i) => ({ id: i.id, title: Ee(i), group: i.group })),
    [K]
  ), Me = Ne(te.thread), Ze = v != null, et = S != null && $ != null, Pt = J(() => ({ rateable: Ze, approvable: et, renderMeta: w }), [Ze, et, w]);
  return /* @__PURE__ */ r(kt, { value: U, children: /* @__PURE__ */ r(ce.Provider, { delayDuration: 180, skipDelayDuration: 300, children: /* @__PURE__ */ N("section", { ref: Ve, "aria-label": "AI chat", className: O(o.root, A), "data-fill": z || void 0, children: [
    /* @__PURE__ */ r(
      Ys,
      {
        title: Ee(te),
        chats: c ? Kt : null,
        openId: te.id,
        modelPicker: l,
        model: we,
        models: t,
        onOpenChat: U.openChat,
        onNewChat: U.newChat,
        onModel: U.pickModel
      }
    ),
    /* @__PURE__ */ N("div", { className: o.body, children: [
      /* @__PURE__ */ r("div", { ref: Ot, className: o.scroller, children: /* @__PURE__ */ r("div", { ref: Ye, className: o.content, children: /* @__PURE__ */ r("div", { className: o.pane, "data-leaving": $t || void 0, children: Me.length ? /* @__PURE__ */ r("div", { className: o.thread, children: Me.map(({ turn: i, version: h }, g) => /* @__PURE__ */ r(
        Io,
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
          feedback: h.reply ? Dt[h.reply.id] ?? null : null,
          editing: zt === i.id,
          options: Pt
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
          children: /* @__PURE__ */ r(cn, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": !0 })
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: o.dock, children: /* @__PURE__ */ r(
      Us,
      {
        placeholder: d,
        busy: Z != null,
        onSend: U.send,
        onStop: U.stop,
        onAttach: k,
        accept: _,
        announce: D,
        fieldRef: Te
      }
    ) }),
    /* @__PURE__ */ r("p", { role: "status", className: o.srOnly, children: Wt })
  ] }) }) });
}
export {
  Uo as AiChat
};
