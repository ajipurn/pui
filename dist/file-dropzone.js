import "./file-dropzone.css";
import "./pui-foundation.css";
import { jsxs as f, Fragment as Z, jsx as t } from "react/jsx-runtime";
import { forwardRef as ft, useRef as b, useState as N, useId as We, useEffect as G, useLayoutEffect as Ue } from "react";
import { ArrowUp as gt, CircleAlert as Ve, RotateCw as _t, X as yt, FileImage as bt, FilePlay as wt, FileArchive as kt, FileText as vt, File as $t } from "lucide-react";
import { useReducedMotion as $e, useMotionValue as ke, useSpring as Pe, useMotionTemplate as qe, motion as g, AnimatePresence as A, animate as ve, useTransform as He, useMotionValueEvent as xt } from "motion/react";
import { Button as Nt } from "./button.js";
import { P as Ze } from "./chunks/presence-AaJzQ7op.js";
/* empty css                               */
import { m as c } from "./chunks/motion-tokens-CDoU2NWO.js";
const Lt = "_wrapper_1kmd0_4", Rt = "_dropzone_1kmd0_5", Ft = "_compact_1kmd0_7", It = "_edge_1kmd0_9", St = "_trigger_1kmd0_11", Mt = "_dragging_1kmd0_20", zt = "_wash_1kmd0_23", At = "_glow_1kmd0_23", Et = "_iconSlot_1kmd0_28", Dt = "_noteSlot_1kmd0_28", Tt = "_sheets_1kmd0_30", Ct = "_sheet_1kmd0_30", Ot = "_label_1kmd0_56", Bt = "_labelText_1kmd0_57", jt = "_hint_1kmd0_58", Wt = "_note_1kmd0_28", Ut = "_input_1kmd0_60", Pt = "_messageSlot_1kmd0_61", qt = "_error_1kmd0_62", Ht = "_errorIcon_1kmd0_64", Yt = "_errorCopy_1kmd0_65", Xt = "_list_1kmd0_67", Kt = "_inside_1kmd0_68", Vt = "_item_1kmd0_70", Zt = "_row_1kmd0_71", Gt = "_isFailed_1kmd0_72", Jt = "_fileIcon_1kmd0_73", Qt = "_thumb_1kmd0_74", en = "_copy_1kmd0_76", tn = "_name_1kmd0_77", nn = "_meta_1kmd0_78", rn = "_dot_1kmd0_79", an = "_phase_1kmd0_81", on = "_state_1kmd0_82", sn = "_uploaded_1kmd0_83", cn = "_stateIcon_1kmd0_84", ln = "_failed_1kmd0_85", dn = "_reason_1kmd0_87", pn = "_percent_1kmd0_88", un = "_barFrame_1kmd0_89", hn = "_bar_1kmd0_89", mn = "_barFill_1kmd0_92", fn = "_actions_1kmd0_93", gn = "_retrySlot_1kmd0_94", _n = "_retryInner_1kmd0_95", yn = "_retry_1kmd0_94", bn = "_remove_1kmd0_96", wn = "_retryLabel_1kmd0_99", kn = "_words_1kmd0_110", vn = "_word_1kmd0_110", $n = "_srOnly_1kmd0_112", xn = "_region_1kmd0_127", n = {
  wrapper: Lt,
  dropzone: Rt,
  compact: Ft,
  edge: It,
  trigger: St,
  dragging: Mt,
  wash: zt,
  glow: At,
  iconSlot: Et,
  noteSlot: Dt,
  sheets: Tt,
  sheet: Ct,
  label: Ot,
  labelText: Bt,
  hint: jt,
  note: Wt,
  input: Ut,
  messageSlot: Pt,
  error: qt,
  errorIcon: Ht,
  errorCopy: Yt,
  list: Xt,
  inside: Kt,
  item: Vt,
  row: Zt,
  isFailed: Gt,
  fileIcon: Jt,
  thumb: Qt,
  copy: en,
  name: tn,
  meta: nn,
  dot: rn,
  phase: an,
  state: on,
  uploaded: sn,
  stateIcon: cn,
  failed: ln,
  reason: dn,
  percent: pn,
  barFrame: un,
  bar: hn,
  barFill: mn,
  actions: fn,
  retrySlot: gn,
  retryInner: _n,
  retry: yn,
  remove: bn,
  retryLabel: wn,
  words: kn,
  word: vn,
  srOnly: $n,
  region: xn
}, Ye = 1024 * 1024, Xe = 7, O = {
  duration: c.duration.standard,
  ease: [...c.ease.enter]
}, Y = {
  duration: c.duration.fast,
  ease: [...c.ease.standard]
}, ue = { duration: 0 }, v = { duration: c.duration.instant }, le = { ...c.spring.smooth }, Ge = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${c.blur.soft}px)`
}, Je = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${c.blur.subtle}px)`,
  transition: Y
}, Qe = {
  opacity: 1,
  y: "0em",
  filter: "blur(0px)"
}, de = (a) => Math.min(Math.max(a, 0), 100), et = { x: [0, -7, 6, -4, 3, -1.5, 0] }, tt = { duration: 0.42, ease: "easeOut" }, Ke = { ...c.spring.smooth };
function pe(a) {
  if (a < 1024) return `${a} B`;
  if (a < Ye) return `${Math.round(a / 1024)} KB`;
  const r = a / Ye;
  return `${r >= 10 ? Math.round(r) : Number(r.toFixed(1))} MB`;
}
function Nn({ name: a }) {
  const r = { size: 20, strokeWidth: 1.75, "aria-hidden": !0 }, d = a.toLowerCase().split(".").pop() ?? "";
  return ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "heic"].includes(
    d
  ) ? /* @__PURE__ */ t(bt, { ...r }) : ["mov", "mp4", "webm", "m4v", "avi"].includes(d) ? /* @__PURE__ */ t(wt, { ...r }) : ["zip", "gz", "tar", "rar", "7z"].includes(d) ? /* @__PURE__ */ t(kt, { ...r }) : ["pdf", "md", "txt", "doc", "docx", "rtf"].includes(d) ? /* @__PURE__ */ t(vt, { ...r }) : /* @__PURE__ */ t($t, { ...r });
}
function Ln({
  text: a,
  className: r,
  reduce: d
}) {
  return /* @__PURE__ */ t(A, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
    Ze,
    {
      className: r,
      initial: d ? { opacity: 0 } : Ge,
      animate: Qe,
      exit: d ? { opacity: 0, transition: v } : Je,
      transition: d ? v : O,
      children: a
    },
    a
  ) });
}
function Rn({ text: a }) {
  const r = $e(), d = a.split(" ");
  return /* @__PURE__ */ f(Z, { children: [
    /* @__PURE__ */ t("span", { className: n.srOnly, children: a }),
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
function Fn({ text: a }) {
  const r = $e(), d = b(null), [$, L] = N("auto");
  return G(() => {
    const M = d.current;
    if (!M || typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(([w]) => {
      w && L(w.borderBoxSize?.[0]?.blockSize ?? M.offsetHeight);
    });
    return E.observe(M), () => E.disconnect();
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
      children: /* @__PURE__ */ f(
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
            /* @__PURE__ */ t("span", { className: n.errorCopy, children: /* @__PURE__ */ t(Rn, { text: a }) })
          ]
        }
      )
    }
  );
}
function In({ reduce: a }) {
  return /* @__PURE__ */ f(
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
            initial: a ? !1 : { pathLength: 0 },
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
            initial: a ? !1 : { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: { ...O, delay: 0.16 }
          }
        )
      ]
    }
  );
}
function Sn({ item: a }) {
  const [r, d] = N(!1);
  return !a.preview || r ? /* @__PURE__ */ t("span", { className: n.fileIcon, children: /* @__PURE__ */ t(Nn, { name: a.name }) }) : /* @__PURE__ */ t("span", { className: n.thumb, children: /* @__PURE__ */ t(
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
function Mn({
  item: a,
  reduce: r,
  delay: d,
  fresh: $,
  canRetry: L,
  onRemove: M,
  onRetry: E,
  removeRef: w
}) {
  const { status: l } = a, B = b(null), J = b(
    $ ? "new" : l
  );
  G(() => {
    const y = J.current;
    if (l === y) return;
    J.current = l;
    const re = B.current;
    l !== "failed" || r || !re || ve(re, et, {
      ...tt,
      delay: y === "new" ? d + 0.3 : 0
    });
  }, [l, r, d]);
  const D = ke(
    l === "uploaded" ? 100 : a.progress ?? 0
  ), Q = He(D, (y) => `${de(y) - 100}%`), ee = He(
    D,
    (y) => `${Math.round(de(y))}%`
  ), [te, T] = N(l !== "uploading"), [C, k] = N(l);
  C !== l && (k(l), l === "uploading" && T(!1));
  const R = l === "uploaded" && !te && !r ? "uploading" : l, F = l === "uploaded" ? 100 : a.progress ?? 0;
  G(() => {
    if (l !== "uploading" && l !== "uploaded") return;
    if (r || l === "uploading" && F === 0) {
      D.jump(F);
      return;
    }
    const y = ve(D, F, {
      ...c.spring.smooth,
      onComplete: l === "uploaded" ? () => T(!0) : void 0
    });
    return () => y.stop();
  }, [l, F, D, r]), xt(D, "change", (y) => {
    l === "uploaded" && y >= 99.5 && T(!0);
  });
  const j = l === "failed", ne = j && L && a.retryable !== !1;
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
      children: /* @__PURE__ */ f(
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
            /* @__PURE__ */ t(Sn, { item: a }),
            /* @__PURE__ */ f("span", { className: n.copy, children: [
              /* @__PURE__ */ t("span", { className: n.name, title: a.name, children: a.name }),
              /* @__PURE__ */ f("span", { className: n.meta, children: [
                /* @__PURE__ */ t("span", { children: pe(a.size) }),
                R && /* @__PURE__ */ f(Z, { children: [
                  /* @__PURE__ */ t("span", { className: n.dot, "aria-hidden": "true", children: "·" }),
                  /* @__PURE__ */ t("span", { className: n.phase, children: /* @__PURE__ */ t(A, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(
                    Ze,
                    {
                      className: `${n.state} ${R === "uploaded" ? n.uploaded : R === "failed" ? n.failed : ""}`,
                      initial: r ? { opacity: 0 } : Ge,
                      animate: Qe,
                      exit: r ? { opacity: 0, transition: v } : Je,
                      transition: r ? v : O,
                      children: R === "uploading" ? /* @__PURE__ */ f("span", { children: [
                        "Uploading",
                        " ",
                        /* @__PURE__ */ t(g.span, { className: n.percent, children: ee })
                      ] }) : R === "uploaded" ? /* @__PURE__ */ f(Z, { children: [
                        /* @__PURE__ */ t(In, { reduce: r }),
                        /* @__PURE__ */ t("span", { children: "Uploaded" })
                      ] }) : /* @__PURE__ */ f(Z, { children: [
                        /* @__PURE__ */ t(
                          Ve,
                          {
                            className: n.stateIcon,
                            size: 14,
                            strokeWidth: 2.25,
                            "aria-hidden": "true"
                          }
                        ),
                        /* @__PURE__ */ f("span", { className: n.reason, title: a.error, children: [
                          /* @__PURE__ */ t("span", { className: n.srOnly, children: "Failed: " }),
                          a.error || "Upload failed"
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
                      "aria-label": `Uploading ${a.name}`,
                      "aria-valuemin": 0,
                      "aria-valuemax": 100,
                      "aria-valuenow": Math.round(de(F)),
                      children: /* @__PURE__ */ t(g.span, { className: n.barFill, style: { x: Q } })
                    }
                  )
                },
                "bar"
              ) })
            ] }),
            /* @__PURE__ */ f("span", { className: n.actions, children: [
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
                      children: /* @__PURE__ */ f(
                        "button",
                        {
                          type: "button",
                          className: n.retry,
                          onClick: E,
                          "aria-label": `Retry ${a.name}`,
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
                  onClick: M,
                  "aria-label": `Remove ${a.name}`,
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
function Wn({
  accept: a,
  multiple: r = !0,
  maxFiles: d = 5,
  onFilesChange: $,
  label: L = "Add files",
  description: M = "Drop files here or choose from your device",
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
  const T = ee !== void 0, C = T && te !== void 0, [k, R] = N(
    () => E ?? []
  ), [F, j] = N(!1), [ne, y] = N(""), [re, W] = N(""), [nt, rt] = N(0), xe = b(null), Ne = b(null), X = b(null), Le = b(null), U = b(0), at = b(0), z = b(/* @__PURE__ */ new Map()), ae = b(/* @__PURE__ */ new Map()), he = We(), Re = We(), I = !!$e(), P = B === "inside", q = Q !== void 0 && k.length >= Q, [it, ot] = N(
    () => /* @__PURE__ */ new Set()
  ), ie = b(/* @__PURE__ */ new Map()), [st, Fe] = N(!1), [ct, Ie] = N(!1);
  G(() => {
    const e = z.current, i = ie.current;
    return () => {
      e.forEach((s) => s.abort()), i.forEach((s) => URL.revokeObjectURL(s));
    };
  }, []);
  const me = ke(50), fe = ke(50), Se = { stiffness: 260, damping: 32, mass: 0.8 }, ge = Pe(me, Se), _e = Pe(fe, Se), lt = qe`radial-gradient(180px circle at ${ge}% ${_e}%, var(--pui-accent), transparent 70%)`, dt = qe`radial-gradient(260px circle at ${ge}% ${_e}%, color-mix(in oklab, var(--pui-accent) 6%, transparent), transparent 70%)`, Me = (e) => {
    const i = X.current;
    if (!i) return;
    const s = i.getBoundingClientRect(), p = (e.clientX - s.left) / Math.max(1, s.width) * 100, h = (e.clientY - s.top) / Math.max(1, s.height) * 100;
    I || !F ? (me.jump(p), fe.jump(h), ge.jump(p), _e.jump(h)) : (me.set(p), fe.set(h));
  }, ze = () => {
    !I && !C && X.current && ve(X.current, et, tt);
  };
  Ue(() => {
    const e = X.current, i = Le.current;
    if (!e || !i) return;
    const s = () => {
      const m = e.offsetWidth - 1, K = e.offsetHeight - 1, H = Math.max(
        0,
        Math.min(
          parseFloat(getComputedStyle(e).borderTopLeftRadius) - 0.5,
          m / 2,
          K / 2
        )
      ), we = 2 * (m + K) - 8 * H + 2 * Math.PI * H;
      i.setAttribute("rx", String(H)), i.setAttribute(
        "pathLength",
        String(Math.max(8, Math.round(we / Xe)) * Xe)
      );
    };
    s();
    let p = 0;
    const h = () => {
      s(), p = requestAnimationFrame(h);
    }, x = (m) => {
      m.target === e && m.propertyName.includes("radius") && (cancelAnimationFrame(p), h());
    }, _ = (m) => {
      m.target === e && m.propertyName.includes("radius") && (cancelAnimationFrame(p), s());
    };
    e.addEventListener("transitionrun", x), e.addEventListener("transitionend", _), e.addEventListener("transitioncancel", _);
    const ce = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(s);
    return ce?.observe(e), () => {
      ce?.disconnect(), cancelAnimationFrame(p), e.removeEventListener("transitionrun", x), e.removeEventListener("transitionend", _), e.removeEventListener("transitioncancel", _);
    };
  }, []);
  const Ae = (e) => e.flatMap((i) => i.file ? [i.file] : []), oe = (e, i) => R(
    (s) => s.map((p) => p.id === e ? i(p) : p)
  );
  function Ee(e) {
    if (!w) return;
    z.current.get(e.id)?.abort();
    const i = new AbortController();
    z.current.set(e.id, i), oe(e.id, (s) => ({
      ...s,
      status: "uploading",
      progress: 0,
      error: void 0
    })), w(
      { ...e, status: "uploading", progress: 0, error: void 0 },
      {
        signal: i.signal,
        onProgress: (s) => {
          i.signal.aborted || oe(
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
        i.signal.aborted || (oe(e.id, (s) => ({
          ...s,
          status: "uploaded",
          progress: 100
        })), W(`${e.name} uploaded`));
      },
      (s) => {
        if (i.signal.aborted) return;
        const p = s instanceof Error && s.message ? s.message : "Upload failed";
        oe(e.id, (h) => ({
          ...h,
          status: "failed",
          error: p,
          retryable: !0
        })), W(`${e.name} failed. ${p}`);
      }
    ).finally(() => {
      z.current.get(e.id) === i && z.current.delete(e.id);
    });
  }
  function se(e) {
    const i = Array.from(e), s = a?.split(",").map((o) => o.trim().toLowerCase()).filter(Boolean) ?? [], p = i.filter(
      (o) => s.length === 0 || s.some(
        (u) => u.startsWith(".") ? o.name.toLowerCase().endsWith(u) : u.endsWith("/*") ? o.type.startsWith(u.slice(0, -1)) : o.type === u
      )
    ), h = r ? k : [], x = (o, u) => o.name === u.name && o.size === u.size && o.lastModified === u.lastModified, _ = p.filter(
      (o, u) => p.findIndex((S) => x(S, o)) === u && !h.some((S) => S.file && x(S.file, o))
    );
    if (T) {
      const o = r ? _ : _.slice(0, 1), u = o.filter(
        (V) => l === void 0 || V.size <= l
      ), S = p.length !== i.length ? i.length === 1 ? `${i[0].name} is not an accepted file type.` : "Some files were not added because their type is not accepted." : u.length !== o.length ? o.length === 1 ? `${o[0].name} is larger than ${pe(l)}.` : `Some files were not added because they are larger than ${pe(l)}.` : o.length !== _.length ? "You can add one file at a time." : "";
      if (y(S), S && ze(), !u.length) return;
      W(
        `${u.length} ${u.length === 1 ? "file" : "files"} added.`
      ), ee(u);
      return;
    }
    const ce = r ? Math.max(0, d - h.length) : 1, m = _.slice(0, ce).map((o) => {
      const u = l !== void 0 && o.size > l, S = `${o.name}-${o.size}-${o.lastModified}-${at.current++}`, V = o.type.startsWith("image/") && typeof URL.createObjectURL == "function" ? URL.createObjectURL(o) : void 0;
      return V && ie.current.set(S, V), {
        id: S,
        name: o.name,
        size: o.size,
        file: o,
        preview: V,
        status: u ? "failed" : w ? "uploading" : void 0,
        progress: 0,
        error: u ? `File is larger than ${pe(l)}` : void 0,
        retryable: !u
      };
    }), K = p.length !== i.length, H = _.length > m.length;
    if (y(
      K ? i.length - p.length === 1 && i.length === 1 ? `${i[0].name} is not an accepted file type.` : "Some files were not added because their type is not accepted." : H ? `You can add up to ${d} ${d === 1 ? "file" : "files"}.` : ""
    ), (K || H) && ze(), !m.length) return;
    r || (z.current.forEach((o) => o.abort()), z.current.clear());
    const we = [...h, ...m];
    ot(
      (o) => /* @__PURE__ */ new Set([...o, ...m.map((u) => u.id)])
    ), rt(h.length), R((o) => r ? [...o, ...m] : m), $?.(Ae(we));
    const je = m.filter((o) => o.status === "failed");
    W(
      `${m.length} ${m.length === 1 ? "file" : "files"} added.${je.length ? ` ${je.map((o) => `${o.name}: ${o.error}`).join(". ")}.` : ""}`
    ), m.filter((o) => o.status === "uploading").forEach(Ee);
  }
  function pt(e) {
    z.current.get(e.id)?.abort(), z.current.delete(e.id);
    const i = k.findIndex((x) => x.id === e.id), s = k[i + 1] ?? k[i - 1], p = k.filter((x) => x.id !== e.id), h = ie.current.get(e.id);
    h && (ie.current.delete(e.id), window.setTimeout(() => URL.revokeObjectURL(h), 600)), R((x) => x.filter((_) => _.id !== e.id)), y(""), W(`${e.name} removed`), e.file && $?.(Ae(p)), requestAnimationFrame(
      () => (s ? ae.current.get(s.id) : Ne.current)?.focus()
    );
  }
  function ut(e) {
    W(`Retrying ${e.name}`), Ee(e), requestAnimationFrame(() => ae.current.get(e.id)?.focus());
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
    const i = e.target.closest("button"), s = Array.from(
      e.currentTarget.querySelectorAll(`.${n.row}`)
    ), p = i?.closest(`.${n.row}`);
    if (!i || !p) return;
    const h = s[s.indexOf(p) + (e.key === "ArrowDown" ? 1 : -1)];
    h && (e.preventDefault(), (h.querySelector(
      `.${i.classList.contains(n.retry) ? n.retry : n.remove}`
    ) ?? h.querySelector(`.${n.remove}`))?.focus());
  }
  const De = st || ct, Te = b(se);
  Ue(() => {
    Te.current = se;
  }), G(() => {
    if (!De) return;
    const e = (i) => {
      const s = i.clipboardData?.files;
      !s?.length || i.target?.closest(
        "input:not([type=file]), textarea, [contenteditable='true']"
      ) || (i.preventDefault(), Te.current(s));
    };
    return document.addEventListener("paste", e), () => document.removeEventListener("paste", e);
  }, [De]);
  const ye = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files"), mt = D ?? (w ? "Drop to upload" : r ? "Drop to add files" : "Drop to add the file"), be = J ?? (a ? `Accepted: ${a}` : T ? void 0 : `Up to ${d} ${d === 1 ? "file" : "files"}`), Ce = {
    initial: I ? { opacity: 0 } : { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: I ? { opacity: 0, transition: v } : {
      height: 0,
      opacity: 0,
      transition: { height: le, opacity: Y }
    },
    transition: I ? v : { height: c.spring.smooth, opacity: O }
  }, Oe = P && k.length > 0, Be = /* @__PURE__ */ t(
    g.ul,
    {
      className: n.list,
      "aria-label": "Files",
      "aria-hidden": k.length ? void 0 : !0,
      onKeyDown: ht,
      initial: !1,
      animate: {
        paddingTop: k.length && !P ? 4 : 0,
        paddingBottom: k.length && P ? 12 : 0
      },
      transition: I ? ue : c.spring.smooth,
      children: /* @__PURE__ */ t(A, { initial: !1, children: k.map((e, i) => /* @__PURE__ */ t(
        Mn,
        {
          item: e,
          reduce: I,
          delay: I ? 0 : Math.min(Math.max(0, i - nt), 7) * c.stagger.item * 1.6,
          fresh: it.has(e.id),
          canRetry: !!w,
          onRemove: () => pt(e),
          onRetry: () => ut(e),
          removeRef: (s) => {
            s ? ae.current.set(e.id, s) : ae.current.delete(e.id);
          }
        },
        e.id
      )) })
    }
  );
  return /* @__PURE__ */ f(
    "div",
    {
      className: n.wrapper,
      onPointerEnter: () => Fe(!0),
      onPointerLeave: () => Fe(!1),
      onFocus: () => Ie(!0),
      onBlur: (e) => {
        e.currentTarget.contains(e.relatedTarget) || Ie(!1);
      },
      children: [
        /* @__PURE__ */ f(
          "div",
          {
            ref: X,
            className: `${n.dropzone} ${F ? n.dragging : ""} ${P ? n.inside : ""} ${q ? n.compact : ""}${C ? ` ${n.region}` : ""}`,
            role: C ? "group" : void 0,
            "aria-label": C ? L : void 0,
            onDragEnter: (e) => {
              ye(e) && (e.preventDefault(), U.current || Me(e), U.current += 1, j(!0));
            },
            onDragOver: (e) => {
              ye(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy", Me(e));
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
              C ? te : /* @__PURE__ */ f(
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
                  transition: I ? ue : c.spring.smooth,
                  children: [
                    /* @__PURE__ */ t(A, { initial: !1, children: (!q || F) && /* @__PURE__ */ t(g.span, { className: n.iconSlot, ...Ce, children: /* @__PURE__ */ f("span", { className: n.sheets, "aria-hidden": "true", children: [
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "back" }),
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "side" }),
                      /* @__PURE__ */ t("span", { className: n.sheet, "data-sheet": "front", children: /* @__PURE__ */ t(gt, { size: 14, strokeWidth: 2 }) })
                    ] }) }, "icon") }),
                    /* @__PURE__ */ t("strong", { className: n.label, children: /* @__PURE__ */ t(
                      Ln,
                      {
                        text: F ? mt : L,
                        className: n.labelText,
                        reduce: I
                      }
                    ) }),
                    /* @__PURE__ */ t("span", { id: he, className: n.hint, children: M }),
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
            accept: a,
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
const zn = ft(
  function({ accept: r, multiple: d, onFiles: $, onClick: L, ...M }, E) {
    const w = b(null);
    return /* @__PURE__ */ f(Z, { children: [
      /* @__PURE__ */ t(
        Nt,
        {
          ref: E,
          type: "button",
          ...M,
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
zn.displayName = "FileButton";
export {
  zn as FileButton,
  Wn as FileDropzone,
  Wn as default,
  pe as formatFileSize
};
