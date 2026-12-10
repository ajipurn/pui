import "./file-dropzone.css";
import { jsxs as m, Fragment as Z, jsx as t } from "react/jsx-runtime";
import { forwardRef as gt, useRef as b, useState as N, useId as We, useEffect as G, useLayoutEffect as Ue } from "react";
import { ArrowUp as mt, CircleAlert as Ve, RotateCw as _t, X as yt, FileImage as bt, FilePlay as wt, FileArchive as zt, FileText as vt, File as $t } from "lucide-react";
import { useReducedMotion as $e, useMotionValue as ze, useSpring as Pe, useMotionTemplate as qe, motion as g, AnimatePresence as A, animate as ve, useTransform as He, useMotionValueEvent as xt, useIsPresent as Nt } from "motion/react";
import { Button as Lt } from "./button.js";
import { m as c } from "./chunks/pui-foundation-BrmobllZ.js";
const Rt = "_wrapper_1i3ez_4", kt = "_dropzone_1i3ez_5", Ft = "_compact_1i3ez_7", It = "_edge_1i3ez_9", St = "_trigger_1i3ez_11", Mt = "_dragging_1i3ez_20", At = "_wash_1i3ez_23", Et = "_glow_1i3ez_23", Dt = "_iconSlot_1i3ez_28", Tt = "_noteSlot_1i3ez_28", Ct = "_sheets_1i3ez_30", Ot = "_sheet_1i3ez_30", Bt = "_label_1i3ez_56", jt = "_labelText_1i3ez_57", Wt = "_hint_1i3ez_58", Ut = "_note_1i3ez_28", Pt = "_input_1i3ez_60", qt = "_messageSlot_1i3ez_61", Ht = "_error_1i3ez_62", Yt = "_errorIcon_1i3ez_64", Xt = "_errorCopy_1i3ez_65", Kt = "_list_1i3ez_67", Vt = "_inside_1i3ez_68", Zt = "_item_1i3ez_70", Gt = "_row_1i3ez_71", Jt = "_isFailed_1i3ez_72", Qt = "_fileIcon_1i3ez_73", en = "_thumb_1i3ez_74", tn = "_copy_1i3ez_76", nn = "_name_1i3ez_77", rn = "_meta_1i3ez_78", an = "_dot_1i3ez_79", on = "_phase_1i3ez_81", sn = "_state_1i3ez_82", cn = "_uploaded_1i3ez_83", ln = "_stateIcon_1i3ez_84", dn = "_failed_1i3ez_85", pn = "_reason_1i3ez_87", un = "_percent_1i3ez_88", hn = "_barFrame_1i3ez_89", fn = "_bar_1i3ez_89", gn = "_barFill_1i3ez_92", mn = "_actions_1i3ez_93", _n = "_retrySlot_1i3ez_94", yn = "_retryInner_1i3ez_95", bn = "_retry_1i3ez_94", wn = "_remove_1i3ez_96", zn = "_retryLabel_1i3ez_99", vn = "_words_1i3ez_110", $n = "_word_1i3ez_110", xn = "_srOnly_1i3ez_112", Nn = "_region_1i3ez_127", n = {
  wrapper: Rt,
  dropzone: kt,
  compact: Ft,
  edge: It,
  trigger: St,
  dragging: Mt,
  wash: At,
  glow: Et,
  iconSlot: Dt,
  noteSlot: Tt,
  sheets: Ct,
  sheet: Ot,
  label: Bt,
  labelText: jt,
  hint: Wt,
  note: Ut,
  input: Pt,
  messageSlot: qt,
  error: Ht,
  errorIcon: Yt,
  errorCopy: Xt,
  list: Kt,
  inside: Vt,
  item: Zt,
  row: Gt,
  isFailed: Jt,
  fileIcon: Qt,
  thumb: en,
  copy: tn,
  name: nn,
  meta: rn,
  dot: an,
  phase: on,
  state: sn,
  uploaded: cn,
  stateIcon: ln,
  failed: dn,
  reason: pn,
  percent: un,
  barFrame: hn,
  bar: fn,
  barFill: gn,
  actions: mn,
  retrySlot: _n,
  retryInner: yn,
  retry: bn,
  remove: wn,
  retryLabel: zn,
  words: vn,
  word: $n,
  srOnly: xn,
  region: Nn
}, Ye = 1024 * 1024, Xe = 7, O = {
  duration: c.duration.standard,
  ease: [...c.ease.enter]
}, Y = {
  duration: c.duration.fast,
  ease: [...c.ease.standard]
}, ue = { duration: 0 }, v = { duration: c.duration.instant }, le = { ...c.spring.smooth }, Ze = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${c.blur.soft}px)`
}, Ge = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${c.blur.subtle}px)`,
  transition: Y
}, Je = {
  opacity: 1,
  y: "0em",
  filter: "blur(0px)"
}, de = (i) => Math.min(Math.max(i, 0), 100), Qe = { x: [0, -7, 6, -4, 3, -1.5, 0] }, et = { duration: 0.42, ease: "easeOut" }, Ke = { ...c.spring.smooth };
function pe(i) {
  if (i < 1024) return `${i} B`;
  if (i < Ye) return `${Math.round(i / 1024)} KB`;
  const r = i / Ye;
  return `${r >= 10 ? Math.round(r) : Number(r.toFixed(1))} MB`;
}
function Ln({ name: i }) {
  const r = { size: 20, strokeWidth: 1.75, "aria-hidden": !0 }, d = i.toLowerCase().split(".").pop() ?? "";
  return ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "heic"].includes(
    d
  ) ? /* @__PURE__ */ t(bt, { ...r }) : ["mov", "mp4", "webm", "m4v", "avi"].includes(d) ? /* @__PURE__ */ t(wt, { ...r }) : ["zip", "gz", "tar", "rar", "7z"].includes(d) ? /* @__PURE__ */ t(zt, { ...r }) : ["pdf", "md", "txt", "doc", "docx", "rtf"].includes(d) ? /* @__PURE__ */ t(vt, { ...r }) : /* @__PURE__ */ t($t, { ...r });
}
function tt(i) {
  const r = Nt();
  return /* @__PURE__ */ t(
    g.span,
    {
      ...i,
      "aria-hidden": r ? i["aria-hidden"] : !0
    }
  );
}
function Rn({
  text: i,
  className: r,
  reduce: d
}) {
  return /* @__PURE__ */ t(A, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    tt,
    {
      className: r,
      initial: d ? { opacity: 0 } : Ze,
      animate: Je,
      exit: d ? { opacity: 0, transition: v } : Ge,
      transition: d ? v : O,
      children: i
    },
    i
  ) });
}
function kn({ text: i }) {
  const r = $e(), d = i.split(" ");
  return /* @__PURE__ */ m(Z, { children: [
    /* @__PURE__ */ t("span", { className: n.srOnly, children: i }),
    /* @__PURE__ */ t("span", { className: n.words, "aria-hidden": "true", children: /* @__PURE__ */ t(A, { initial: !1, mode: "popLayout", children: d.map(($, L) => /* @__PURE__ */ t(
      g.span,
      {
        className: n.word,
        initial: r ? { opacity: 0 } : {
          opacity: 0,
          y: "0.35em",
          filter: `blur(${c.blur.soft}px)`
        },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: r ? { opacity: 0, transition: { duration: 0 } } : {
          opacity: 0,
          y: "-0.35em",
          filter: `blur(${c.blur.subtle}px)`,
          transition: Y
        },
        transition: r ? { duration: c.duration.instant } : {
          duration: c.duration.standard,
          ease: [...c.ease.enter]
        },
        children: L < d.length - 1 ? `${$} ` : $
      },
      `${L}:${$}`
    )) }) })
  ] });
}
function Fn({ text: i }) {
  const r = $e(), d = b(null), [$, L] = N("auto");
  return G(() => {
    const S = d.current;
    if (!S || typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(([w]) => {
      w && L(w.borderBoxSize?.[0]?.blockSize ?? S.offsetHeight);
    });
    return E.observe(S), () => E.disconnect();
  }, []), /* @__PURE__ */ t(
    g.div,
    {
      className: n.messageSlot,
      initial: { height: 0, opacity: 0 },
      animate: { height: $, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: r ? { duration: 0 } : {
          height: c.spring.smooth,
          opacity: { duration: c.duration.instant }
        }
      },
      transition: r ? { duration: 0 } : {
        height: c.spring.smooth,
        opacity: { duration: c.duration.fast }
      },
      children: /* @__PURE__ */ m(
        g.div,
        {
          ref: d,
          className: n.error,
          role: "alert",
          initial: r ? !1 : { y: "0.35em", filter: `blur(${c.blur.subtle}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: r ? 0 : c.duration.standard,
            ease: [...c.ease.enter]
          },
          children: [
            /* @__PURE__ */ t(
              Ve,
              {
                className: n.errorIcon,
                size: 14,
                strokeWidth: 2.25,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ t("span", { className: n.errorCopy, children: /* @__PURE__ */ t(kn, { text: i }) })
          ]
        }
      )
    }
  );
}
function In({ reduce: i }) {
  return /* @__PURE__ */ m(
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
          g.path,
          {
            d: "M12 2.5a9.5 9.5 0 1 1 0 19a9.5 9.5 0 1 1 0-19",
            initial: i ? !1 : { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: {
              duration: c.duration.standard,
              ease: [...c.ease.enter]
            }
          }
        ),
        /* @__PURE__ */ t(
          g.path,
          {
            d: "m8.2 12.4 2.6 2.6 5-5.2",
            initial: i ? !1 : { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: { ...O, delay: 0.16 }
          }
        )
      ]
    }
  );
}
function Sn({ item: i }) {
  const [r, d] = N(!1);
  return !i.preview || r ? /* @__PURE__ */ t("span", { className: n.fileIcon, children: /* @__PURE__ */ t(Ln, { name: i.name }) }) : /* @__PURE__ */ t("span", { className: n.thumb, children: /* @__PURE__ */ t(
    "img",
    {
      src: i.preview,
      alt: "",
      width: 40,
      height: 40,
      decoding: "async",
      onError: () => d(!0)
    }
  ) });
}
function Mn({
  item: i,
  reduce: r,
  delay: d,
  fresh: $,
  canRetry: L,
  onRemove: S,
  onRetry: E,
  removeRef: w
}) {
  const { status: l } = i, B = b(null), J = b(
    $ ? "new" : l
  );
  G(() => {
    const y = J.current;
    if (l === y) return;
    J.current = l;
    const re = B.current;
    l !== "failed" || r || !re || ve(re, Qe, {
      ...et,
      delay: y === "new" ? d + 0.3 : 0
    });
  }, [l, r, d]);
  const D = ze(
    l === "uploaded" ? 100 : i.progress ?? 0
  ), Q = He(D, (y) => `${de(y) - 100}%`), ee = He(
    D,
    (y) => `${Math.round(de(y))}%`
  ), [te, T] = N(l !== "uploading"), [C, z] = N(l);
  C !== l && (z(l), l === "uploading" && T(!1));
  const R = l === "uploaded" && !te && !r ? "uploading" : l, k = l === "uploaded" ? 100 : i.progress ?? 0;
  G(() => {
    if (l !== "uploading" && l !== "uploaded") return;
    if (r || l === "uploading" && k === 0) {
      D.jump(k);
      return;
    }
    const y = ve(D, k, {
      ...c.spring.smooth,
      onComplete: l === "uploaded" ? () => T(!0) : void 0
    });
    return () => y.stop();
  }, [l, k, D, r]), xt(D, "change", (y) => {
    l === "uploaded" && y >= 99.5 && T(!0);
  });
  const j = l === "failed", ne = j && L && i.retryable !== !1;
  return /* @__PURE__ */ t(
    g.li,
    {
      className: n.item,
      initial: r ? { opacity: 0 } : { height: 0 },
      animate: { height: "auto", opacity: 1 },
      exit: r ? { opacity: 0, transition: v } : {
        height: 0,
        opacity: 0,
        transition: {
          height: le,
          opacity: { ...Y, delay: 0.04 }
        }
      },
      transition: r ? v : { height: { ...c.spring.smooth, delay: d }, opacity: v },
      children: /* @__PURE__ */ m(
        g.div,
        {
          ref: B,
          className: `${n.row} ${j ? n.isFailed : ""}`,
          initial: r ? !1 : {
            opacity: 0,
            y: -22,
            scale: 0.94,
            filter: `blur(${c.blur.soft}px)`
          },
          animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
          exit: r ? void 0 : {
            scale: 0.97,
            filter: `blur(${c.blur.subtle}px)`,
            transition: Y
          },
          transition: r ? ue : {
            y: { ...Ke, delay: d },
            scale: { ...Ke, delay: d },
            opacity: { ...O, delay: d },
            filter: { ...O, delay: d }
          },
          children: [
            /* @__PURE__ */ t(Sn, { item: i }),
            /* @__PURE__ */ m("span", { className: n.copy, children: [
              /* @__PURE__ */ t("span", { className: n.name, title: i.name, children: i.name }),
              /* @__PURE__ */ m("span", { className: n.meta, children: [
                /* @__PURE__ */ t("span", { children: pe(i.size) }),
                R && /* @__PURE__ */ m(Z, { children: [
                  /* @__PURE__ */ t("span", { className: n.dot, "aria-hidden": "true", children: "·" }),
                  /* @__PURE__ */ t("span", { className: n.phase, children: /* @__PURE__ */ t(A, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
                    tt,
                    {
                      className: `${n.state} ${R === "uploaded" ? n.uploaded : R === "failed" ? n.failed : ""}`,
                      initial: r ? { opacity: 0 } : Ze,
                      animate: Je,
                      exit: r ? { opacity: 0, transition: v } : Ge,
                      transition: r ? v : O,
                      children: R === "uploading" ? /* @__PURE__ */ m("span", { children: [
                        "Uploading",
                        " ",
                        /* @__PURE__ */ t(g.span, { className: n.percent, children: ee })
                      ] }) : R === "uploaded" ? /* @__PURE__ */ m(Z, { children: [
                        /* @__PURE__ */ t(In, { reduce: r }),
                        /* @__PURE__ */ t("span", { children: "Uploaded" })
                      ] }) : /* @__PURE__ */ m(Z, { children: [
                        /* @__PURE__ */ t(
                          Ve,
                          {
                            className: n.stateIcon,
                            size: 14,
                            strokeWidth: 2.25,
                            "aria-hidden": "true"
                          }
                        ),
                        /* @__PURE__ */ m("span", { className: n.reason, title: i.error, children: [
                          /* @__PURE__ */ t("span", { className: n.srOnly, children: "Failed: " }),
                          i.error || "Upload failed"
                        ] })
                      ] })
                    },
                    R
                  ) }) })
                ] })
              ] }),
              /* @__PURE__ */ t(A, { initial: !1, children: R === "uploading" && /* @__PURE__ */ t(
                g.span,
                {
                  className: n.barFrame,
                  initial: r ? { opacity: 0 } : { height: 0, opacity: 0 },
                  animate: { height: "auto", opacity: 1 },
                  exit: r ? { opacity: 0, transition: v } : {
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { ...le, delay: 0.22 },
                      opacity: { ...Y, delay: 0.16 }
                    }
                  },
                  transition: r ? v : { height: c.spring.smooth, opacity: O },
                  children: /* @__PURE__ */ t(
                    "span",
                    {
                      className: n.bar,
                      role: "progressbar",
                      "aria-label": `Uploading ${i.name}`,
                      "aria-valuemin": 0,
                      "aria-valuemax": 100,
                      "aria-valuenow": Math.round(de(k)),
                      children: /* @__PURE__ */ t(g.span, { className: n.barFill, style: { x: Q } })
                    }
                  )
                },
                "bar"
              ) })
            ] }),
            /* @__PURE__ */ m("span", { className: n.actions, children: [
              /* @__PURE__ */ t(A, { initial: !1, children: ne && /* @__PURE__ */ t(
                g.span,
                {
                  className: n.retrySlot,
                  initial: r ? { opacity: 0 } : { width: 0, opacity: 0 },
                  animate: { width: "auto", opacity: 1 },
                  exit: r ? { opacity: 0, transition: v } : {
                    width: 0,
                    opacity: 0,
                    transition: {
                      width: le,
                      opacity: { duration: c.duration.instant }
                    }
                  },
                  transition: r ? v : { width: c.spring.smooth, opacity: O },
                  children: /* @__PURE__ */ t(
                    g.span,
                    {
                      className: n.retryInner,
                      initial: r ? !1 : {
                        scale: 0.8,
                        filter: `blur(${c.blur.subtle}px)`
                      },
                      animate: { scale: 1, filter: "blur(0px)" },
                      transition: r ? ue : c.spring.snappy,
                      children: /* @__PURE__ */ m(
                        "button",
                        {
                          type: "button",
                          className: n.retry,
                          onClick: E,
                          "aria-label": `Retry ${i.name}`,
                          title: "Retry",
                          children: [
                            /* @__PURE__ */ t(_t, { size: 14, strokeWidth: 2, "aria-hidden": "true" }),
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
                  ref: w,
                  type: "button",
                  className: n.remove,
                  onClick: S,
                  "aria-label": `Remove ${i.name}`,
                  title: "Remove",
                  children: /* @__PURE__ */ t(yt, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function jn({
  accept: i,
  multiple: r = !0,
  maxFiles: d = 5,
  onFilesChange: $,
  label: L = "Add files",
  description: S = "Drop files here or choose from your device",
  defaultItems: E,
  onUpload: w,
  maxSize: l,
  listPlacement: B = "below",
  note: J,
  dropLabel: D,
  compactAt: Q,
  onFiles: ee,
  children: te
}) {
  const T = ee !== void 0, C = T && te !== void 0, [z, R] = N(
    () => E ?? []
  ), [k, j] = N(!1), [ne, y] = N(""), [re, W] = N(""), [nt, rt] = N(0), xe = b(null), Ne = b(null), X = b(null), Le = b(null), U = b(0), it = b(0), M = b(/* @__PURE__ */ new Map()), ie = b(/* @__PURE__ */ new Map()), he = We(), Re = We(), F = !!$e(), P = B === "inside", q = Q !== void 0 && z.length >= Q, [at, ot] = N(
    () => /* @__PURE__ */ new Set()
  ), ae = b(/* @__PURE__ */ new Map()), [st, ke] = N(!1), [ct, Fe] = N(!1);
  G(() => {
    const e = M.current, a = ae.current;
    return () => {
      e.forEach((s) => s.abort()), a.forEach((s) => URL.revokeObjectURL(s));
    };
  }, []);
  const fe = ze(50), ge = ze(50), Ie = { stiffness: 260, damping: 32, mass: 0.8 }, me = Pe(fe, Ie), _e = Pe(ge, Ie), lt = qe`radial-gradient(180px circle at ${me}% ${_e}%, var(--pui-accent), transparent 70%)`, dt = qe`radial-gradient(260px circle at ${me}% ${_e}%, color-mix(in oklab, var(--pui-accent) 6%, transparent), transparent 70%)`, Se = (e) => {
    const a = X.current;
    if (!a) return;
    const s = a.getBoundingClientRect(), p = (e.clientX - s.left) / Math.max(1, s.width) * 100, h = (e.clientY - s.top) / Math.max(1, s.height) * 100;
    F || !k ? (fe.jump(p), ge.jump(h), me.jump(p), _e.jump(h)) : (fe.set(p), ge.set(h));
  }, Me = () => {
    !F && !C && X.current && ve(X.current, Qe, et);
  };
  Ue(() => {
    const e = X.current, a = Le.current;
    if (!e || !a) return;
    const s = () => {
      const f = e.offsetWidth - 1, K = e.offsetHeight - 1, H = Math.max(
        0,
        Math.min(
          parseFloat(getComputedStyle(e).borderTopLeftRadius) - 0.5,
          f / 2,
          K / 2
        )
      ), we = 2 * (f + K) - 8 * H + 2 * Math.PI * H;
      a.setAttribute("rx", String(H)), a.setAttribute(
        "pathLength",
        String(Math.max(8, Math.round(we / Xe)) * Xe)
      );
    };
    s();
    let p = 0;
    const h = () => {
      s(), p = requestAnimationFrame(h);
    }, x = (f) => {
      f.target === e && f.propertyName.includes("radius") && (cancelAnimationFrame(p), h());
    }, _ = (f) => {
      f.target === e && f.propertyName.includes("radius") && (cancelAnimationFrame(p), s());
    };
    e.addEventListener("transitionrun", x), e.addEventListener("transitionend", _), e.addEventListener("transitioncancel", _);
    const ce = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(s);
    return ce?.observe(e), () => {
      ce?.disconnect(), cancelAnimationFrame(p), e.removeEventListener("transitionrun", x), e.removeEventListener("transitionend", _), e.removeEventListener("transitioncancel", _);
    };
  }, []);
  const Ae = (e) => e.flatMap((a) => a.file ? [a.file] : []), oe = (e, a) => R(
    (s) => s.map((p) => p.id === e ? a(p) : p)
  );
  function Ee(e) {
    if (!w) return;
    M.current.get(e.id)?.abort();
    const a = new AbortController();
    M.current.set(e.id, a), oe(e.id, (s) => ({
      ...s,
      status: "uploading",
      progress: 0,
      error: void 0
    })), w(
      { ...e, status: "uploading", progress: 0, error: void 0 },
      {
        signal: a.signal,
        onProgress: (s) => {
          a.signal.aborted || oe(
            e.id,
            (p) => p.status === "uploading" ? {
              ...p,
              progress: Math.max(p.progress ?? 0, de(s))
            } : p
          );
        }
      }
    ).then(
      () => {
        a.signal.aborted || (oe(e.id, (s) => ({
          ...s,
          status: "uploaded",
          progress: 100
        })), W(`${e.name} uploaded`));
      },
      (s) => {
        if (a.signal.aborted) return;
        const p = s instanceof Error && s.message ? s.message : "Upload failed";
        oe(e.id, (h) => ({
          ...h,
          status: "failed",
          error: p,
          retryable: !0
        })), W(`${e.name} failed. ${p}`);
      }
    ).finally(() => {
      M.current.get(e.id) === a && M.current.delete(e.id);
    });
  }
  function se(e) {
    const a = Array.from(e), s = i?.split(",").map((o) => o.trim().toLowerCase()).filter(Boolean) ?? [], p = a.filter(
      (o) => s.length === 0 || s.some(
        (u) => u.startsWith(".") ? o.name.toLowerCase().endsWith(u) : u.endsWith("/*") ? o.type.startsWith(u.slice(0, -1)) : o.type === u
      )
    ), h = r ? z : [], x = (o, u) => o.name === u.name && o.size === u.size && o.lastModified === u.lastModified, _ = p.filter(
      (o, u) => p.findIndex((I) => x(I, o)) === u && !h.some((I) => I.file && x(I.file, o))
    );
    if (T) {
      const o = r ? _ : _.slice(0, 1), u = o.filter(
        (V) => l === void 0 || V.size <= l
      ), I = p.length !== a.length ? a.length === 1 ? `${a[0].name} is not an accepted file type.` : "Some files were not added because their type is not accepted." : u.length !== o.length ? o.length === 1 ? `${o[0].name} is larger than ${pe(l)}.` : `Some files were not added because they are larger than ${pe(l)}.` : o.length !== _.length ? "You can add one file at a time." : "";
      if (y(I), I && Me(), !u.length) return;
      W(
        `${u.length} ${u.length === 1 ? "file" : "files"} added.`
      ), ee(u);
      return;
    }
    const ce = r ? Math.max(0, d - h.length) : 1, f = _.slice(0, ce).map((o) => {
      const u = l !== void 0 && o.size > l, I = `${o.name}-${o.size}-${o.lastModified}-${it.current++}`, V = o.type.startsWith("image/") && typeof URL.createObjectURL == "function" ? URL.createObjectURL(o) : void 0;
      return V && ae.current.set(I, V), {
        id: I,
        name: o.name,
        size: o.size,
        file: o,
        preview: V,
        status: u ? "failed" : w ? "uploading" : void 0,
        progress: 0,
        error: u ? `File is larger than ${pe(l)}` : void 0,
        retryable: !u
      };
    }), K = p.length !== a.length, H = _.length > f.length;
    if (y(
      K ? a.length - p.length === 1 && a.length === 1 ? `${a[0].name} is not an accepted file type.` : "Some files were not added because their type is not accepted." : H ? `You can add up to ${d} ${d === 1 ? "file" : "files"}.` : ""
    ), (K || H) && Me(), !f.length) return;
    r || (M.current.forEach((o) => o.abort()), M.current.clear());
    const we = [...h, ...f];
    ot(
      (o) => /* @__PURE__ */ new Set([...o, ...f.map((u) => u.id)])
    ), rt(h.length), R((o) => r ? [...o, ...f] : f), $?.(Ae(we));
    const je = f.filter((o) => o.status === "failed");
    W(
      `${f.length} ${f.length === 1 ? "file" : "files"} added.${je.length ? ` ${je.map((o) => `${o.name}: ${o.error}`).join(". ")}.` : ""}`
    ), f.filter((o) => o.status === "uploading").forEach(Ee);
  }
  function pt(e) {
    M.current.get(e.id)?.abort(), M.current.delete(e.id);
    const a = z.findIndex((x) => x.id === e.id), s = z[a + 1] ?? z[a - 1], p = z.filter((x) => x.id !== e.id), h = ae.current.get(e.id);
    h && (ae.current.delete(e.id), window.setTimeout(() => URL.revokeObjectURL(h), 600)), R((x) => x.filter((_) => _.id !== e.id)), y(""), W(`${e.name} removed`), e.file && $?.(Ae(p)), requestAnimationFrame(
      () => (s ? ie.current.get(s.id) : Ne.current)?.focus()
    );
  }
  function ut(e) {
    W(`Retrying ${e.name}`), Ee(e), requestAnimationFrame(() => ie.current.get(e.id)?.focus());
  }
  function ht(e) {
    if (e.key === "Delete" || e.key === "Backspace") {
      const _ = e.target.closest(
        `.${n.row}`
      )?.querySelector(`.${n.remove}`);
      _ && (e.preventDefault(), _.click());
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const a = e.target.closest("button"), s = Array.from(
      e.currentTarget.querySelectorAll(`.${n.row}`)
    ), p = a?.closest(`.${n.row}`);
    if (!a || !p) return;
    const h = s[s.indexOf(p) + (e.key === "ArrowDown" ? 1 : -1)];
    h && (e.preventDefault(), (h.querySelector(
      `.${a.classList.contains(n.retry) ? n.retry : n.remove}`
    ) ?? h.querySelector(`.${n.remove}`))?.focus());
  }
  const De = st || ct, Te = b(se);
  Ue(() => {
    Te.current = se;
  }), G(() => {
    if (!De) return;
    const e = (a) => {
      const s = a.clipboardData?.files;
      !s?.length || a.target?.closest(
        "input:not([type=file]), textarea, [contenteditable='true']"
      ) || (a.preventDefault(), Te.current(s));
    };
    return document.addEventListener("paste", e), () => document.removeEventListener("paste", e);
  }, [De]);
  const ye = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files"), ft = D ?? (w ? "Drop to upload" : r ? "Drop to add files" : "Drop to add the file"), be = J ?? (i ? `Accepted: ${i}` : T ? void 0 : `Up to ${d} ${d === 1 ? "file" : "files"}`), Ce = {
    initial: F ? { opacity: 0 } : { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: F ? { opacity: 0, transition: v } : {
      height: 0,
      opacity: 0,
      transition: { height: le, opacity: Y }
    },
    transition: F ? v : { height: c.spring.smooth, opacity: O }
  }, Oe = P && z.length > 0, Be = /* @__PURE__ */ t(
    g.ul,
    {
      className: n.list,
      "aria-label": "Files",
      "aria-hidden": z.length ? void 0 : !0,
      onKeyDown: ht,
      initial: !1,
      animate: {
        paddingTop: z.length && !P ? 4 : 0,
        paddingBottom: z.length && P ? 12 : 0
      },
      transition: F ? ue : c.spring.smooth,
      children: /* @__PURE__ */ t(A, { initial: !1, children: z.map((e, a) => /* @__PURE__ */ t(
        Mn,
        {
          item: e,
          reduce: F,
          delay: F ? 0 : Math.min(Math.max(0, a - nt), 7) * c.stagger.item * 1.6,
          fresh: at.has(e.id),
          canRetry: !!w,
          onRemove: () => pt(e),
          onRetry: () => ut(e),
          removeRef: (s) => {
            s ? ie.current.set(e.id, s) : ie.current.delete(e.id);
          }
        },
        e.id
      )) })
    }
  );
  return /* @__PURE__ */ m(
    "div",
    {
      className: n.wrapper,
      onPointerEnter: () => ke(!0),
      onPointerLeave: () => ke(!1),
      onFocus: () => Fe(!0),
      onBlur: (e) => {
        e.currentTarget.contains(e.relatedTarget) || Fe(!1);
      },
      children: [
        /* @__PURE__ */ m(
          "div",
          {
            ref: X,
            className: `${n.dropzone} ${k ? n.dragging : ""} ${P ? n.inside : ""} ${q ? n.compact : ""}${C ? ` ${n.region}` : ""}`,
            role: C ? "group" : void 0,
            "aria-label": C ? L : void 0,
            onDragEnter: (e) => {
              ye(e) && (e.preventDefault(), U.current || Se(e), U.current += 1, j(!0));
            },
            onDragOver: (e) => {
              ye(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy", Se(e));
            },
            onDragLeave: (e) => {
              ye(e) && (U.current = Math.max(0, U.current - 1), U.current || j(!1));
            },
            onDrop: (e) => {
              e.preventDefault(), U.current = 0, j(!1), e.dataTransfer.files.length && se(e.dataTransfer.files);
            },
            children: [
              /* @__PURE__ */ t(
                g.span,
                {
                  className: n.wash,
                  style: { backgroundImage: dt },
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ t("svg", { className: n.edge, "aria-hidden": "true", children: /* @__PURE__ */ t(
                "rect",
                {
                  ref: Le,
                  width: "100%",
                  height: "100%",
                  rx: 33.5,
                  pathLength: 1358
                }
              ) }),
              /* @__PURE__ */ t(
                g.span,
                {
                  className: n.glow,
                  style: { backgroundImage: lt },
                  "aria-hidden": "true"
                }
              ),
              C ? te : /* @__PURE__ */ m(
                g.button,
                {
                  ref: Ne,
                  type: "button",
                  className: n.trigger,
                  onClick: () => xe.current?.click(),
                  "aria-describedby": q || be === void 0 ? he : `${he} ${Re}`,
                  initial: !1,
                  animate: {
                    paddingTop: q ? 16 : 26,
                    paddingBottom: q ? Oe ? 8 : 16 : Oe ? 26 : 34
                  },
                  transition: F ? ue : c.spring.smooth,
                  children: [
                    /* @__PURE__ */ t(A, { initial: !1, children: (!q || k) && /* @__PURE__ */ t(g.span, { className: n.iconSlot, ...Ce, children: /* @__PURE__ */ m("span", { className: n.sheets, "aria-hidden": "true", children: [
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "back" }),
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "side" }),
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "front", children: /* @__PURE__ */ t(mt, { size: 14, strokeWidth: 2 }) })
                    ] }) }, "icon") }),
                    /* @__PURE__ */ t("strong", { className: n.label, children: /* @__PURE__ */ t(
                      Rn,
                      {
                        text: k ? ft : L,
                        className: n.labelText,
                        reduce: F
                      }
                    ) }),
                    /* @__PURE__ */ t("span", { id: he, className: n.hint, children: S }),
                    /* @__PURE__ */ t(A, { initial: !1, children: !q && be !== void 0 && /* @__PURE__ */ t(g.span, { className: n.noteSlot, ...Ce, children: /* @__PURE__ */ t("small", { id: Re, className: n.note, children: be }) }, "note") })
                  ]
                }
              ),
              P && Be
            ]
          }
        ),
        !C && /* @__PURE__ */ t(
          "input",
          {
            ref: xe,
            className: n.input,
            type: "file",
            accept: i,
            multiple: r,
            tabIndex: -1,
            "aria-hidden": "true",
            onChange: (e) => {
              e.target.files && se(e.target.files), e.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ t(A, { initial: !1, children: ne ? /* @__PURE__ */ t(Fn, { text: ne }, "error") : null }),
        !P && !T && Be,
        /* @__PURE__ */ t("span", { className: n.srOnly, role: "status", "aria-live": "polite", children: re })
      ]
    }
  );
}
const An = gt(
  function({ accept: r, multiple: d, onFiles: $, onClick: L, ...S }, E) {
    const w = b(null);
    return /* @__PURE__ */ m(Z, { children: [
      /* @__PURE__ */ t(
        Lt,
        {
          ref: E,
          type: "button",
          ...S,
          onClick: (l) => {
            L?.(l), l.defaultPrevented || w.current?.click();
          }
        }
      ),
      /* @__PURE__ */ t(
        "input",
        {
          ref: w,
          type: "file",
          accept: r,
          multiple: d,
          hidden: !0,
          onChange: (l) => {
            const B = Array.from(l.target.files ?? []);
            l.target.value = "", B.length && $(B);
          }
        }
      )
    ] });
  }
);
An.displayName = "FileButton";
export {
  An as FileButton,
  jn as FileDropzone,
  jn as default,
  pe as formatFileSize
};
