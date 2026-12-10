import "./file-dropzone.css";
import { jsx as t, jsxs as g, Fragment as ie } from "react/jsx-runtime";
import { useState as $, useRef as _, useId as Te, useEffect as V, useLayoutEffect as Ce } from "react";
import { ArrowUp as pt, CircleAlert as qe, RotateCw as ut, X as ht, FileImage as ft, FilePlay as mt, FileArchive as gt, FileText as bt, File as _t } from "lucide-react";
import { useReducedMotion as ve, useMotionValue as _e, useSpring as Oe, useMotionTemplate as je, motion as f, AnimatePresence as F, animate as ye, useTransform as We, useMotionValueEvent as yt, useIsPresent as vt } from "motion/react";
import { m as s } from "./chunks/pui-foundation-BrmobllZ.js";
const wt = "_wrapper_1dv4b_4", xt = "_dropzone_1dv4b_5", $t = "_compact_1dv4b_7", Nt = "_edge_1dv4b_9", Lt = "_trigger_1dv4b_11", Rt = "_dragging_1dv4b_20", It = "_wash_1dv4b_23", kt = "_glow_1dv4b_23", Ft = "_iconSlot_1dv4b_28", St = "_noteSlot_1dv4b_28", Mt = "_sheets_1dv4b_30", zt = "_sheet_1dv4b_30", Et = "_label_1dv4b_56", At = "_labelText_1dv4b_57", Dt = "_hint_1dv4b_58", Tt = "_note_1dv4b_28", Ct = "_input_1dv4b_60", Ot = "_messageSlot_1dv4b_61", jt = "_error_1dv4b_62", Wt = "_errorIcon_1dv4b_64", Bt = "_errorCopy_1dv4b_65", Ut = "_list_1dv4b_67", Pt = "_inside_1dv4b_68", qt = "_item_1dv4b_70", Ht = "_row_1dv4b_71", Xt = "_isFailed_1dv4b_72", Yt = "_fileIcon_1dv4b_73", Kt = "_thumb_1dv4b_74", Vt = "_copy_1dv4b_76", Zt = "_name_1dv4b_77", Gt = "_meta_1dv4b_78", Jt = "_dot_1dv4b_79", Qt = "_phase_1dv4b_81", en = "_state_1dv4b_82", tn = "_uploaded_1dv4b_83", nn = "_stateIcon_1dv4b_84", rn = "_failed_1dv4b_85", an = "_reason_1dv4b_87", on = "_percent_1dv4b_88", sn = "_barFrame_1dv4b_89", cn = "_bar_1dv4b_89", ln = "_barFill_1dv4b_92", dn = "_actions_1dv4b_93", pn = "_retrySlot_1dv4b_94", un = "_retryInner_1dv4b_95", hn = "_retry_1dv4b_94", fn = "_remove_1dv4b_96", mn = "_retryLabel_1dv4b_99", gn = "_words_1dv4b_110", bn = "_word_1dv4b_110", _n = "_srOnly_1dv4b_112", n = {
  wrapper: wt,
  dropzone: xt,
  compact: $t,
  edge: Nt,
  trigger: Lt,
  dragging: Rt,
  wash: It,
  glow: kt,
  iconSlot: Ft,
  noteSlot: St,
  sheets: Mt,
  sheet: zt,
  label: Et,
  labelText: At,
  hint: Dt,
  note: Tt,
  input: Ct,
  messageSlot: Ot,
  error: jt,
  errorIcon: Wt,
  errorCopy: Bt,
  list: Ut,
  inside: Pt,
  item: qt,
  row: Ht,
  isFailed: Xt,
  fileIcon: Yt,
  thumb: Kt,
  copy: Vt,
  name: Zt,
  meta: Gt,
  dot: Jt,
  phase: Qt,
  state: en,
  uploaded: tn,
  stateIcon: nn,
  failed: rn,
  reason: an,
  percent: on,
  barFrame: sn,
  bar: cn,
  barFill: ln,
  actions: dn,
  retrySlot: pn,
  retryInner: un,
  retry: hn,
  remove: fn,
  retryLabel: mn,
  words: gn,
  word: bn,
  srOnly: _n
}, Be = 1024 * 1024, Ue = 7, A = {
  duration: s.duration.standard,
  ease: [...s.ease.enter]
}, P = {
  duration: s.duration.fast,
  ease: [...s.ease.standard]
}, ce = { duration: 0 }, y = { duration: s.duration.instant }, oe = { ...s.spring.smooth }, He = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${s.blur.soft}px)`
}, Xe = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${s.blur.subtle}px)`,
  transition: P
}, Ye = {
  opacity: 1,
  y: "0em",
  filter: "blur(0px)"
}, se = (a) => Math.min(Math.max(a, 0), 100), Ke = { x: [0, -7, 6, -4, 3, -1.5, 0] }, Ve = { duration: 0.42, ease: "easeOut" }, Pe = { ...s.spring.smooth };
function Ze(a) {
  if (a < 1024) return `${a} B`;
  if (a < Be) return `${Math.round(a / 1024)} KB`;
  const r = a / Be;
  return `${r >= 10 ? Math.round(r) : Number(r.toFixed(1))} MB`;
}
function yn({ name: a }) {
  const r = { size: 20, strokeWidth: 1.75, "aria-hidden": !0 }, d = a.toLowerCase().split(".").pop() ?? "";
  return ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "heic"].includes(
    d
  ) ? /* @__PURE__ */ t(ft, { ...r }) : ["mov", "mp4", "webm", "m4v", "avi"].includes(d) ? /* @__PURE__ */ t(mt, { ...r }) : ["zip", "gz", "tar", "rar", "7z"].includes(d) ? /* @__PURE__ */ t(gt, { ...r }) : ["pdf", "md", "txt", "doc", "docx", "rtf"].includes(d) ? /* @__PURE__ */ t(bt, { ...r }) : /* @__PURE__ */ t(_t, { ...r });
}
function Ge(a) {
  const r = vt();
  return /* @__PURE__ */ t(
    f.span,
    {
      ...a,
      "aria-hidden": r ? a["aria-hidden"] : !0
    }
  );
}
function vn({
  text: a,
  className: r,
  reduce: d
}) {
  return /* @__PURE__ */ t(F, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    Ge,
    {
      className: r,
      initial: d ? { opacity: 0 } : He,
      animate: Ye,
      exit: d ? { opacity: 0, transition: y } : Xe,
      transition: d ? y : A,
      children: a
    },
    a
  ) });
}
function wn({ text: a }) {
  const r = ve(), d = a.split(" ");
  return /* @__PURE__ */ g(ie, { children: [
    /* @__PURE__ */ t("span", { className: n.srOnly, children: a }),
    /* @__PURE__ */ t("span", { className: n.words, "aria-hidden": "true", children: /* @__PURE__ */ t(F, { initial: !1, mode: "popLayout", children: d.map((N, S) => /* @__PURE__ */ t(
      f.span,
      {
        className: n.word,
        initial: r ? { opacity: 0 } : {
          opacity: 0,
          y: "0.35em",
          filter: `blur(${s.blur.soft}px)`
        },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: r ? { opacity: 0, transition: { duration: 0 } } : {
          opacity: 0,
          y: "-0.35em",
          filter: `blur(${s.blur.subtle}px)`,
          transition: P
        },
        transition: r ? { duration: s.duration.instant } : {
          duration: s.duration.standard,
          ease: [...s.ease.enter]
        },
        children: S < d.length - 1 ? `${N} ` : N
      },
      `${S}:${N}`
    )) }) })
  ] });
}
function xn({ text: a }) {
  const r = ve(), d = _(null), [N, S] = $("auto");
  return V(() => {
    const D = d.current;
    if (!D || typeof ResizeObserver > "u") return;
    const O = new ResizeObserver(([L]) => {
      L && S(L.borderBoxSize?.[0]?.blockSize ?? D.offsetHeight);
    });
    return O.observe(D), () => O.disconnect();
  }, []), /* @__PURE__ */ t(
    f.div,
    {
      className: n.messageSlot,
      initial: { height: 0, opacity: 0 },
      animate: { height: N, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: r ? { duration: 0 } : {
          height: s.spring.smooth,
          opacity: { duration: s.duration.instant }
        }
      },
      transition: r ? { duration: 0 } : {
        height: s.spring.smooth,
        opacity: { duration: s.duration.fast }
      },
      children: /* @__PURE__ */ g(
        f.div,
        {
          ref: d,
          className: n.error,
          role: "alert",
          initial: r ? !1 : { y: "0.35em", filter: `blur(${s.blur.subtle}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: r ? 0 : s.duration.standard,
            ease: [...s.ease.enter]
          },
          children: [
            /* @__PURE__ */ t(
              qe,
              {
                className: n.errorIcon,
                size: 14,
                strokeWidth: 2.25,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ t("span", { className: n.errorCopy, children: /* @__PURE__ */ t(wn, { text: a }) })
          ]
        }
      )
    }
  );
}
function $n({ reduce: a }) {
  return /* @__PURE__ */ g(
    "svg",
    {
      className: n.stateIcon,
      width: 14,
      height: 14,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2.25,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ t(
          f.path,
          {
            d: "M12 2.5a9.5 9.5 0 1 1 0 19a9.5 9.5 0 1 1 0-19",
            initial: a ? !1 : { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: {
              duration: s.duration.standard,
              ease: [...s.ease.enter]
            }
          }
        ),
        /* @__PURE__ */ t(
          f.path,
          {
            d: "m8.2 12.4 2.6 2.6 5-5.2",
            initial: a ? !1 : { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: { ...A, delay: 0.16 }
          }
        )
      ]
    }
  );
}
function Nn({ item: a }) {
  const [r, d] = $(!1);
  return !a.preview || r ? /* @__PURE__ */ t("span", { className: n.fileIcon, children: /* @__PURE__ */ t(yn, { name: a.name }) }) : /* @__PURE__ */ t("span", { className: n.thumb, children: /* @__PURE__ */ t(
    "img",
    {
      src: a.preview,
      alt: "",
      width: 40,
      height: 40,
      decoding: "async",
      onError: () => d(!0)
    }
  ) });
}
function Ln({
  item: a,
  reduce: r,
  delay: d,
  fresh: N,
  canRetry: S,
  onRemove: D,
  onRetry: O,
  removeRef: L
}) {
  const { status: p } = a, Z = _(null), G = _(
    N ? "new" : p
  );
  V(() => {
    const v = G.current;
    if (p === v) return;
    G.current = p;
    const X = Z.current;
    p !== "failed" || r || !X || ye(X, Ke, {
      ...Ve,
      delay: v === "new" ? d + 0.3 : 0
    });
  }, [p, r, d]);
  const M = _e(
    p === "uploaded" ? 100 : a.progress ?? 0
  ), J = We(M, (v) => `${se(v) - 100}%`), b = We(
    M,
    (v) => `${Math.round(se(v))}%`
  ), [q, z] = $(p !== "uploading"), [H, Q] = $(p);
  H !== p && (Q(p), p === "uploading" && z(!1));
  const R = p === "uploaded" && !q && !r ? "uploading" : p, T = p === "uploaded" ? 100 : a.progress ?? 0;
  V(() => {
    if (p !== "uploading" && p !== "uploaded") return;
    if (r || p === "uploading" && T === 0) {
      M.jump(T);
      return;
    }
    const v = ye(M, T, {
      ...s.spring.smooth,
      onComplete: p === "uploaded" ? () => z(!0) : void 0
    });
    return () => v.stop();
  }, [p, T, M, r]), yt(M, "change", (v) => {
    p === "uploaded" && v >= 99.5 && z(!0);
  });
  const E = p === "failed", le = E && S && a.retryable !== !1;
  return /* @__PURE__ */ t(
    f.li,
    {
      className: n.item,
      initial: r ? { opacity: 0 } : { height: 0 },
      animate: { height: "auto", opacity: 1 },
      exit: r ? { opacity: 0, transition: y } : {
        height: 0,
        opacity: 0,
        transition: {
          height: oe,
          opacity: { ...P, delay: 0.04 }
        }
      },
      transition: r ? y : { height: { ...s.spring.smooth, delay: d }, opacity: y },
      children: /* @__PURE__ */ g(
        f.div,
        {
          ref: Z,
          className: `${n.row} ${E ? n.isFailed : ""}`,
          initial: r ? !1 : {
            opacity: 0,
            y: -22,
            scale: 0.94,
            filter: `blur(${s.blur.soft}px)`
          },
          animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
          exit: r ? void 0 : {
            scale: 0.97,
            filter: `blur(${s.blur.subtle}px)`,
            transition: P
          },
          transition: r ? ce : {
            y: { ...Pe, delay: d },
            scale: { ...Pe, delay: d },
            opacity: { ...A, delay: d },
            filter: { ...A, delay: d }
          },
          children: [
            /* @__PURE__ */ t(Nn, { item: a }),
            /* @__PURE__ */ g("span", { className: n.copy, children: [
              /* @__PURE__ */ t("span", { className: n.name, title: a.name, children: a.name }),
              /* @__PURE__ */ g("span", { className: n.meta, children: [
                /* @__PURE__ */ t("span", { children: Ze(a.size) }),
                R && /* @__PURE__ */ g(ie, { children: [
                  /* @__PURE__ */ t("span", { className: n.dot, "aria-hidden": "true", children: "·" }),
                  /* @__PURE__ */ t("span", { className: n.phase, children: /* @__PURE__ */ t(F, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
                    Ge,
                    {
                      className: `${n.state} ${R === "uploaded" ? n.uploaded : R === "failed" ? n.failed : ""}`,
                      initial: r ? { opacity: 0 } : He,
                      animate: Ye,
                      exit: r ? { opacity: 0, transition: y } : Xe,
                      transition: r ? y : A,
                      children: R === "uploading" ? /* @__PURE__ */ g("span", { children: [
                        "Uploading",
                        " ",
                        /* @__PURE__ */ t(f.span, { className: n.percent, children: b })
                      ] }) : R === "uploaded" ? /* @__PURE__ */ g(ie, { children: [
                        /* @__PURE__ */ t($n, { reduce: r }),
                        /* @__PURE__ */ t("span", { children: "Uploaded" })
                      ] }) : /* @__PURE__ */ g(ie, { children: [
                        /* @__PURE__ */ t(
                          qe,
                          {
                            className: n.stateIcon,
                            size: 14,
                            strokeWidth: 2.25,
                            "aria-hidden": "true"
                          }
                        ),
                        /* @__PURE__ */ g("span", { className: n.reason, title: a.error, children: [
                          /* @__PURE__ */ t("span", { className: n.srOnly, children: "Failed: " }),
                          a.error || "Upload failed"
                        ] })
                      ] })
                    },
                    R
                  ) }) })
                ] })
              ] }),
              /* @__PURE__ */ t(F, { initial: !1, children: R === "uploading" && /* @__PURE__ */ t(
                f.span,
                {
                  className: n.barFrame,
                  initial: r ? { opacity: 0 } : { height: 0, opacity: 0 },
                  animate: { height: "auto", opacity: 1 },
                  exit: r ? { opacity: 0, transition: y } : {
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { ...oe, delay: 0.22 },
                      opacity: { ...P, delay: 0.16 }
                    }
                  },
                  transition: r ? y : { height: s.spring.smooth, opacity: A },
                  children: /* @__PURE__ */ t(
                    "span",
                    {
                      className: n.bar,
                      role: "progressbar",
                      "aria-label": `Uploading ${a.name}`,
                      "aria-valuemin": 0,
                      "aria-valuemax": 100,
                      "aria-valuenow": Math.round(se(T)),
                      children: /* @__PURE__ */ t(f.span, { className: n.barFill, style: { x: J } })
                    }
                  )
                },
                "bar"
              ) })
            ] }),
            /* @__PURE__ */ g("span", { className: n.actions, children: [
              /* @__PURE__ */ t(F, { initial: !1, children: le && /* @__PURE__ */ t(
                f.span,
                {
                  className: n.retrySlot,
                  initial: r ? { opacity: 0 } : { width: 0, opacity: 0 },
                  animate: { width: "auto", opacity: 1 },
                  exit: r ? { opacity: 0, transition: y } : {
                    width: 0,
                    opacity: 0,
                    transition: {
                      width: oe,
                      opacity: { duration: s.duration.instant }
                    }
                  },
                  transition: r ? y : { width: s.spring.smooth, opacity: A },
                  children: /* @__PURE__ */ t(
                    f.span,
                    {
                      className: n.retryInner,
                      initial: r ? !1 : {
                        scale: 0.8,
                        filter: `blur(${s.blur.subtle}px)`
                      },
                      animate: { scale: 1, filter: "blur(0px)" },
                      transition: r ? ce : s.spring.snappy,
                      children: /* @__PURE__ */ g(
                        "button",
                        {
                          type: "button",
                          className: n.retry,
                          onClick: O,
                          "aria-label": `Retry ${a.name}`,
                          title: "Retry",
                          children: [
                            /* @__PURE__ */ t(ut, { size: 14, strokeWidth: 2, "aria-hidden": "true" }),
                            /* @__PURE__ */ t("span", { className: n.retryLabel, children: "Retry" })
                          ]
                        }
                      )
                    }
                  )
                },
                "retry"
              ) }),
              /* @__PURE__ */ t(
                "button",
                {
                  ref: L,
                  type: "button",
                  className: n.remove,
                  onClick: D,
                  "aria-label": `Remove ${a.name}`,
                  title: "Remove",
                  children: /* @__PURE__ */ t(ht, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function Mn({
  accept: a,
  multiple: r = !0,
  maxFiles: d = 5,
  onFilesChange: N,
  label: S = "Add files",
  description: D = "Drop files here or choose from your device",
  defaultItems: O,
  onUpload: L,
  maxSize: p,
  listPlacement: Z = "below",
  note: G,
  dropLabel: M,
  compactAt: J
}) {
  const [b, q] = $(
    () => O ?? []
  ), [z, H] = $(!1), [Q, R] = $(""), [T, E] = $(""), [le, v] = $(0), X = _(null), we = _(null), Y = _(null), xe = _(null), j = _(0), Je = _(0), k = _(/* @__PURE__ */ new Map()), ee = _(/* @__PURE__ */ new Map()), de = Te(), $e = Te(), I = !!ve(), W = Z === "inside", B = J !== void 0 && b.length >= J, [Qe, et] = $(
    () => /* @__PURE__ */ new Set()
  ), te = _(/* @__PURE__ */ new Map()), [tt, Ne] = $(!1), [nt, Le] = $(!1);
  V(() => {
    const e = k.current, o = te.current;
    return () => {
      e.forEach((i) => i.abort()), o.forEach((i) => URL.revokeObjectURL(i));
    };
  }, []);
  const pe = _e(50), ue = _e(50), Re = { stiffness: 260, damping: 32, mass: 0.8 }, he = Oe(pe, Re), fe = Oe(ue, Re), rt = je`radial-gradient(180px circle at ${he}% ${fe}%, var(--pui-accent), transparent 70%)`, at = je`radial-gradient(260px circle at ${he}% ${fe}%, color-mix(in oklab, var(--pui-accent) 6%, transparent), transparent 70%)`, Ie = (e) => {
    const o = Y.current;
    if (!o) return;
    const i = o.getBoundingClientRect(), l = (e.clientX - i.left) / Math.max(1, i.width) * 100, u = (e.clientY - i.top) / Math.max(1, i.height) * 100;
    I || !z ? (pe.jump(l), ue.jump(u), he.jump(l), fe.jump(u)) : (pe.set(l), ue.set(u));
  }, it = () => {
    !I && Y.current && ye(Y.current, Ke, Ve);
  };
  Ce(() => {
    const e = Y.current, o = xe.current;
    if (!e || !o) return;
    const i = () => {
      const h = e.offsetWidth - 1, K = e.offsetHeight - 1, U = Math.max(
        0,
        Math.min(
          parseFloat(getComputedStyle(e).borderTopLeftRadius) - 0.5,
          h / 2,
          K / 2
        )
      ), ge = 2 * (h + K) - 8 * U + 2 * Math.PI * U;
      o.setAttribute("rx", String(U)), o.setAttribute(
        "pathLength",
        String(Math.max(8, Math.round(ge / Ue)) * Ue)
      );
    };
    i();
    let l = 0;
    const u = () => {
      i(), l = requestAnimationFrame(u);
    }, w = (h) => {
      h.target === e && h.propertyName.includes("radius") && (cancelAnimationFrame(l), u());
    }, x = (h) => {
      h.target === e && h.propertyName.includes("radius") && (cancelAnimationFrame(l), i());
    };
    e.addEventListener("transitionrun", w), e.addEventListener("transitionend", x), e.addEventListener("transitioncancel", x);
    const ae = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(i);
    return ae?.observe(e), () => {
      ae?.disconnect(), cancelAnimationFrame(l), e.removeEventListener("transitionrun", w), e.removeEventListener("transitionend", x), e.removeEventListener("transitioncancel", x);
    };
  }, []);
  const ke = (e) => e.flatMap((o) => o.file ? [o.file] : []), ne = (e, o) => q(
    (i) => i.map((l) => l.id === e ? o(l) : l)
  );
  function Fe(e) {
    if (!L) return;
    k.current.get(e.id)?.abort();
    const o = new AbortController();
    k.current.set(e.id, o), ne(e.id, (i) => ({
      ...i,
      status: "uploading",
      progress: 0,
      error: void 0
    })), L(
      { ...e, status: "uploading", progress: 0, error: void 0 },
      {
        signal: o.signal,
        onProgress: (i) => {
          o.signal.aborted || ne(
            e.id,
            (l) => l.status === "uploading" ? {
              ...l,
              progress: Math.max(l.progress ?? 0, se(i))
            } : l
          );
        }
      }
    ).then(
      () => {
        o.signal.aborted || (ne(e.id, (i) => ({
          ...i,
          status: "uploaded",
          progress: 100
        })), E(`${e.name} uploaded`));
      },
      (i) => {
        if (o.signal.aborted) return;
        const l = i instanceof Error && i.message ? i.message : "Upload failed";
        ne(e.id, (u) => ({
          ...u,
          status: "failed",
          error: l,
          retryable: !0
        })), E(`${e.name} failed. ${l}`);
      }
    ).finally(() => {
      k.current.get(e.id) === o && k.current.delete(e.id);
    });
  }
  function re(e) {
    const o = Array.from(e), i = a?.split(",").map((c) => c.trim().toLowerCase()).filter(Boolean) ?? [], l = o.filter(
      (c) => i.length === 0 || i.some(
        (m) => m.startsWith(".") ? c.name.toLowerCase().endsWith(m) : m.endsWith("/*") ? c.type.startsWith(m.slice(0, -1)) : c.type === m
      )
    ), u = r ? b : [], w = (c, m) => c.name === m.name && c.size === m.size && c.lastModified === m.lastModified, x = l.filter(
      (c, m) => l.findIndex((C) => w(C, c)) === m && !u.some((C) => C.file && w(C.file, c))
    ), ae = r ? Math.max(0, d - u.length) : 1, h = x.slice(0, ae).map((c) => {
      const m = p !== void 0 && c.size > p, C = `${c.name}-${c.size}-${c.lastModified}-${Je.current++}`, be = c.type.startsWith("image/") && typeof URL.createObjectURL == "function" ? URL.createObjectURL(c) : void 0;
      return be && te.current.set(C, be), {
        id: C,
        name: c.name,
        size: c.size,
        file: c,
        preview: be,
        status: m ? "failed" : L ? "uploading" : void 0,
        progress: 0,
        error: m ? `File is larger than ${Ze(p)}` : void 0,
        retryable: !m
      };
    }), K = l.length !== o.length, U = x.length > h.length;
    if (R(
      K ? o.length - l.length === 1 && o.length === 1 ? `${o[0].name} is not an accepted file type.` : "Some files were not added because their type is not accepted." : U ? `You can add up to ${d} ${d === 1 ? "file" : "files"}.` : ""
    ), (K || U) && it(), !h.length) return;
    r || (k.current.forEach((c) => c.abort()), k.current.clear());
    const ge = [...u, ...h];
    et(
      (c) => /* @__PURE__ */ new Set([...c, ...h.map((m) => m.id)])
    ), v(u.length), q((c) => r ? [...c, ...h] : h), N?.(ke(ge));
    const De = h.filter((c) => c.status === "failed");
    E(
      `${h.length} ${h.length === 1 ? "file" : "files"} added.${De.length ? ` ${De.map((c) => `${c.name}: ${c.error}`).join(". ")}.` : ""}`
    ), h.filter((c) => c.status === "uploading").forEach(Fe);
  }
  function ot(e) {
    k.current.get(e.id)?.abort(), k.current.delete(e.id);
    const o = b.findIndex((w) => w.id === e.id), i = b[o + 1] ?? b[o - 1], l = b.filter((w) => w.id !== e.id), u = te.current.get(e.id);
    u && (te.current.delete(e.id), window.setTimeout(() => URL.revokeObjectURL(u), 600)), q((w) => w.filter((x) => x.id !== e.id)), R(""), E(`${e.name} removed`), e.file && N?.(ke(l)), requestAnimationFrame(
      () => (i ? ee.current.get(i.id) : we.current)?.focus()
    );
  }
  function st(e) {
    E(`Retrying ${e.name}`), Fe(e), requestAnimationFrame(() => ee.current.get(e.id)?.focus());
  }
  function ct(e) {
    if (e.key === "Delete" || e.key === "Backspace") {
      const x = e.target.closest(
        `.${n.row}`
      )?.querySelector(`.${n.remove}`);
      x && (e.preventDefault(), x.click());
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const o = e.target.closest("button"), i = Array.from(
      e.currentTarget.querySelectorAll(`.${n.row}`)
    ), l = o?.closest(`.${n.row}`);
    if (!o || !l) return;
    const u = i[i.indexOf(l) + (e.key === "ArrowDown" ? 1 : -1)];
    u && (e.preventDefault(), (u.querySelector(
      `.${o.classList.contains(n.retry) ? n.retry : n.remove}`
    ) ?? u.querySelector(`.${n.remove}`))?.focus());
  }
  const Se = tt || nt, Me = _(re);
  Ce(() => {
    Me.current = re;
  }), V(() => {
    if (!Se) return;
    const e = (o) => {
      const i = o.clipboardData?.files;
      !i?.length || o.target?.closest(
        "input:not([type=file]), textarea, [contenteditable='true']"
      ) || (o.preventDefault(), Me.current(i));
    };
    return document.addEventListener("paste", e), () => document.removeEventListener("paste", e);
  }, [Se]);
  const me = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files"), lt = M ?? (L ? "Drop to upload" : r ? "Drop to add files" : "Drop to add the file"), dt = G ?? (a ? `Accepted: ${a}` : `Up to ${d} ${d === 1 ? "file" : "files"}`), ze = {
    initial: I ? { opacity: 0 } : { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: I ? { opacity: 0, transition: y } : {
      height: 0,
      opacity: 0,
      transition: { height: oe, opacity: P }
    },
    transition: I ? y : { height: s.spring.smooth, opacity: A }
  }, Ee = W && b.length > 0, Ae = /* @__PURE__ */ t(
    f.ul,
    {
      className: n.list,
      "aria-label": "Files",
      "aria-hidden": b.length ? void 0 : !0,
      onKeyDown: ct,
      initial: !1,
      animate: {
        paddingTop: b.length && !W ? 4 : 0,
        paddingBottom: b.length && W ? 12 : 0
      },
      transition: I ? ce : s.spring.smooth,
      children: /* @__PURE__ */ t(F, { initial: !1, children: b.map((e, o) => /* @__PURE__ */ t(
        Ln,
        {
          item: e,
          reduce: I,
          delay: I ? 0 : Math.min(Math.max(0, o - le), 7) * s.stagger.item * 1.6,
          fresh: Qe.has(e.id),
          canRetry: !!L,
          onRemove: () => ot(e),
          onRetry: () => st(e),
          removeRef: (i) => {
            i ? ee.current.set(e.id, i) : ee.current.delete(e.id);
          }
        },
        e.id
      )) })
    }
  );
  return /* @__PURE__ */ g(
    "div",
    {
      className: n.wrapper,
      onPointerEnter: () => Ne(!0),
      onPointerLeave: () => Ne(!1),
      onFocus: () => Le(!0),
      onBlur: (e) => {
        e.currentTarget.contains(e.relatedTarget) || Le(!1);
      },
      children: [
        /* @__PURE__ */ g(
          "div",
          {
            ref: Y,
            className: `${n.dropzone} ${z ? n.dragging : ""} ${W ? n.inside : ""} ${B ? n.compact : ""}`,
            onDragEnter: (e) => {
              me(e) && (e.preventDefault(), j.current || Ie(e), j.current += 1, H(!0));
            },
            onDragOver: (e) => {
              me(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy", Ie(e));
            },
            onDragLeave: (e) => {
              me(e) && (j.current = Math.max(0, j.current - 1), j.current || H(!1));
            },
            onDrop: (e) => {
              e.preventDefault(), j.current = 0, H(!1), e.dataTransfer.files.length && re(e.dataTransfer.files);
            },
            children: [
              /* @__PURE__ */ t(
                f.span,
                {
                  className: n.wash,
                  style: { backgroundImage: at },
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ t("svg", { className: n.edge, "aria-hidden": "true", children: /* @__PURE__ */ t(
                "rect",
                {
                  ref: xe,
                  width: "100%",
                  height: "100%",
                  rx: 33.5,
                  pathLength: 1358
                }
              ) }),
              /* @__PURE__ */ t(
                f.span,
                {
                  className: n.glow,
                  style: { backgroundImage: rt },
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ g(
                f.button,
                {
                  ref: we,
                  type: "button",
                  className: n.trigger,
                  onClick: () => X.current?.click(),
                  "aria-describedby": B ? de : `${de} ${$e}`,
                  initial: !1,
                  animate: {
                    paddingTop: B ? 16 : 26,
                    paddingBottom: B ? Ee ? 8 : 16 : Ee ? 26 : 34
                  },
                  transition: I ? ce : s.spring.smooth,
                  children: [
                    /* @__PURE__ */ t(F, { initial: !1, children: (!B || z) && /* @__PURE__ */ t(f.span, { className: n.iconSlot, ...ze, children: /* @__PURE__ */ g("span", { className: n.sheets, "aria-hidden": "true", children: [
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "back" }),
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "side" }),
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "front", children: /* @__PURE__ */ t(pt, { size: 14, strokeWidth: 2 }) })
                    ] }) }, "icon") }),
                    /* @__PURE__ */ t("strong", { className: n.label, children: /* @__PURE__ */ t(
                      vn,
                      {
                        text: z ? lt : S,
                        className: n.labelText,
                        reduce: I
                      }
                    ) }),
                    /* @__PURE__ */ t("span", { id: de, className: n.hint, children: D }),
                    /* @__PURE__ */ t(F, { initial: !1, children: !B && /* @__PURE__ */ t(f.span, { className: n.noteSlot, ...ze, children: /* @__PURE__ */ t("small", { id: $e, className: n.note, children: dt }) }, "note") })
                  ]
                }
              ),
              W && Ae
            ]
          }
        ),
        /* @__PURE__ */ t(
          "input",
          {
            ref: X,
            className: n.input,
            type: "file",
            accept: a,
            multiple: r,
            tabIndex: -1,
            "aria-hidden": "true",
            onChange: (e) => {
              e.target.files && re(e.target.files), e.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ t(F, { initial: !1, children: Q ? /* @__PURE__ */ t(xn, { text: Q }, "error") : null }),
        !W && Ae,
        /* @__PURE__ */ t("span", { className: n.srOnly, role: "status", "aria-live": "polite", children: T })
      ]
    }
  );
}
export {
  Mn as FileDropzone,
  Mn as default,
  Ze as formatFileSize
};
