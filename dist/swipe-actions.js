import "./swipe-actions.css";
import "./pui-foundation.css";
import { jsx as u, jsxs as Y } from "react/jsx-runtime";
import { bindLayer as It } from "@ui-sdk/core";
import { createContext as xt, useState as J, useEffect as G, useMemo as Pt, useContext as Ct, useId as Nt, useRef as M, useEffectEvent as st } from "react";
import * as F from "@radix-ui/react-dropdown-menu";
import { u as Ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { AnimatePresence as Tt, useIsPresent as St, useMotionValue as ct, motion as R, animate as tt, useTransform as E } from "motion/react";
import { MoreHorizontal as Xt } from "lucide-react";
import { m as b } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { usePuiPortalProps as jt } from "./theme.js";
/* empty css                               */
const Et = "_surface_1ilu5_3", At = "_list_1ilu5_14", Dt = "_row_1ilu5_14", Rt = "_content_1ilu5_21", $t = "_body_1ilu5_37", kt = "_more_1ilu5_39", Lt = "_layer_1ilu5_71", zt = "_anchor_1ilu5_90", Ft = "_glyph_1ilu5_93", Yt = "_icon_1ilu5_94", Bt = "_label_1ilu5_96", Ht = "_menu_1ilu5_99", Wt = "_item_1ilu5_120", qt = "_itemIcon_1ilu5_126", f = {
  surface: Et,
  list: At,
  row: Dt,
  content: Rt,
  body: $t,
  more: kt,
  layer: Lt,
  anchor: zt,
  glyph: Ft,
  icon: Yt,
  label: Bt,
  menu: Ht,
  item: Wt,
  itemIcon: qt
}, A = 76, Gt = 8, Jt = 0.1, at = 900, lt = (s) => Math.min(1, Math.max(0, s)), Kt = (s, c) => (1 - 1 / (s * 0.55 / c + 1)) * c, nt = (s) => s > 0 ? "leading" : s < 0 ? "trailing" : null, ut = xt({
  openId: null,
  setOpenId: () => {
  },
  rows: /* @__PURE__ */ new Map()
});
function cn({
  label: s,
  children: c,
  className: a
}) {
  const [d, l] = J(null), [I] = J(() => /* @__PURE__ */ new Map());
  G(() => {
    const _ = d && I.get(d);
    if (_) return It(_, { onDismiss: () => l(null) });
  }, [d, I]);
  const x = Pt(() => ({ openId: d, setOpenId: l, rows: I }), [d, I]);
  return /* @__PURE__ */ u(ut.Provider, { value: x, children: /* @__PURE__ */ u("div", { className: [f.surface, a].filter(Boolean).join(" "), children: /* @__PURE__ */ u(
    "ul",
    {
      role: "list",
      "aria-label": s,
      tabIndex: -1,
      className: f.list,
      children: /* @__PURE__ */ u(Tt, { initial: !1, children: c })
    }
  ) }) });
}
function Ut(s) {
  const c = s[s.length - 1];
  if (!c) return 0;
  const a = s.find((l) => c[0] - l[0] <= 80) ?? c, d = (c[0] - a[0]) / 1e3;
  return d > 0 ? (c[1] - a[1]) / d : 0;
}
function an({
  label: s,
  leading: c = [],
  trailing: a = [],
  fullSwipe: d = !0,
  children: l,
  className: I
}) {
  const { openId: x, setOpenId: _, rows: C } = Ct(ut), p = Nt(), K = jt(), N = Ot(), B = St(), h = M(null), m = ct(0), T = ct(0), [i, g] = J(null), [y, S] = J(!1), $ = M(0), k = M(null), H = M(null), U = M(null), P = M(!1), O = M(!1), L = M(!1), V = M(!1), W = M(0), X = (t) => t === "leading" ? c : a, Q = (t) => X(t).length * A, et = (t) => t === "leading" ? 0 : a.length - 1, Z = (t) => d && X(t).length > 0, rt = (t) => Math.max(Q(t) + 48, $.current * 0.56);
  function q(t) {
    if (U.current?.stop(), N) {
      T.jump(t);
      return;
    }
    U.current = tt(T, t, b.spring.morph);
  }
  function j(t, n = 0) {
    (P.current || t !== 0 && T.get() !== 0) && q(0), P.current = !1;
    const e = m.get(), r = () => {
      t === 0 && (U.current?.stop(), T.jump(0));
    };
    if (N)
      m.jump(t), r();
    else {
      const w = t === 0 && Math.sign(n) === -Math.sign(e) ? Math.sign(n) * Math.min(Math.abs(n), Math.abs(e) * 12) : n;
      H.current = tt(m, t, {
        ...t === 0 ? b.spring.smooth : b.spring.snappy,
        velocity: w,
        onComplete: r
      });
    }
    _(t === 0 ? (o) => o === p ? null : o : p);
  }
  function v(t, n, e = 0) {
    const r = X(t)[n];
    if (!r || O.current) return;
    const o = t === "leading" ? 1 : -1;
    if (P.current = !1, g({ side: t, index: n }), q(1), r.keepRow) {
      r.onSelect(), j(0, e);
      return;
    }
    O.current = !0;
    const w = h.current;
    w && (w.dataset.removing = ""), H.current?.stop();
    const D = o * ($.current + 2);
    N ? m.jump(D) : H.current = tt(m, D, {
      ...b.spring.smooth,
      velocity: Math.sign(e) === o ? e : 0
    }), _((z) => z === p ? null : z), r.onSelect(), window.clearTimeout(W.current), W.current = window.setTimeout(() => {
      O.current && (O.current = !1, w && delete w.dataset.removing, j(0));
    }, 1400);
  }
  function dt(t, n) {
    const e = nt(t), r = e ? rt(e) : 1 / 0, o = !!e && Z(e) && Math.abs(t) > (P.current ? r - 20 : r);
    if (o === P.current || !e) {
      !e && P.current && (P.current = !1, q(0));
      return;
    }
    P.current = o, o && (g({ side: e, index: et(e) }), n === "touch" && navigator.vibrate?.(8)), q(o ? 1 : 0);
  }
  function mt(t) {
    const n = nt(t);
    if (!n) return 0;
    const e = $.current || 320, r = X(n).length === 0 ? 0 : Z(n) ? e : Q(n), o = Math.abs(t);
    return Math.sign(t) * (o <= r ? o : r + Kt(o - r, e));
  }
  function ft(t) {
    const n = m.get(), e = nt(n);
    if (!e || X(e).length === 0) {
      j(0, t);
      return;
    }
    const r = e === "leading" ? 1 : -1, o = Math.abs(n), w = t * r, D = Q(e), z = o + w * Jt, Mt = o > D && w > at && z > rt(e);
    if (Z(e) && (P.current && w > -at || Mt)) {
      v(e, et(e), t);
      return;
    }
    j(z > D / 2 ? r * D : 0, t);
  }
  function pt(t) {
    L.current = !1, !(O.current || !t.isPrimary || t.pointerType === "mouse" && t.button !== 0) && (H.current?.stop(), k.current = {
      pointer: t.pointerId,
      type: t.pointerType,
      startX: t.clientX,
      startY: t.clientY,
      origin: m.get(),
      locked: null,
      samples: [[t.timeStamp, t.clientX]]
    });
  }
  function ht(t) {
    const n = k.current;
    if (!n || n.pointer !== t.pointerId || n.locked === "y")
      return;
    if (!n.locked) {
      const r = t.clientX - n.startX, o = t.clientY - n.startY;
      if (Math.hypot(r, o) < Gt) return;
      if (Math.abs(o) > Math.abs(r)) {
        n.locked = "y";
        return;
      }
      n.locked = "x", n.startX = t.clientX, t.currentTarget.setPointerCapture(t.pointerId), h.current && (h.current.dataset.dragging = ""), _(p);
    }
    const e = mt(n.origin + t.clientX - n.startX);
    m.set(e), n.samples.push([t.timeStamp, t.clientX]), n.samples.length > 12 && n.samples.shift(), dt(e, n.type);
  }
  function ot(t) {
    const n = k.current;
    if (!(!n || n.pointer !== t.pointerId)) {
      if (k.current = null, n.locked === "x") {
        L.current = !0, h.current && delete h.current.dataset.dragging, n.samples.push([t.timeStamp, t.clientX]), ft(t.type === "pointercancel" ? 0 : Ut(n.samples));
        return;
      }
      n.locked === null && Math.abs(m.get()) > 0.5 && (L.current = !0, j(0));
    }
  }
  function gt(t) {
    L.current && (L.current = !1, t.preventDefault(), t.stopPropagation());
  }
  function yt() {
    const t = h.current;
    if (!t) return;
    const n = (r) => {
      let o = t[r];
      for (; o instanceof HTMLElement && "removing" in o.dataset; )
        o = o[r];
      return o;
    };
    ((n("nextElementSibling") ?? n("previousElementSibling"))?.querySelector("[data-swipe-more]") ?? t.parentElement)?.focus({ preventScroll: !0 });
  }
  G(() => {
    const t = h.current;
    if (!t) return;
    C.set(p, t), $.current = t.offsetWidth;
    const n = new ResizeObserver(([e]) => {
      e && ($.current = e.contentRect.width);
    });
    return n.observe(t), () => {
      n.disconnect(), C.delete(p), window.clearTimeout(W.current), _((e) => e === p ? null : e);
    };
  }, [p, C, _]);
  const wt = st(() => {
    x !== p && !O.current && k.current?.locked !== "x" && m.get() !== 0 && j(0);
  });
  G(() => {
    wt();
  }, [x]);
  const _t = st(() => {
    O.current && (O.current = !1, window.clearTimeout(W.current), h.current && delete h.current.dataset.removing, j(0));
  });
  G(() => {
    B && _t();
  }, [B]);
  const it = [
    ...c.map((t, n) => ({
      action: t,
      side: "leading",
      index: n
    })),
    ...a.map((t, n) => ({
      action: t,
      side: "trailing",
      index: n
    }))
  ], bt = N ? { opacity: 0, transition: { duration: b.duration.fast } } : {
    height: 0,
    opacity: 0,
    transition: {
      height: { ...b.spring.smooth, delay: 0.12 },
      opacity: { duration: b.duration.instant, delay: 0.34 }
    }
  };
  return /* @__PURE__ */ Y(
    R.li,
    {
      ref: h,
      className: [f.row, I].filter(Boolean).join(" "),
      style: { "--swipe-action-width": `${A}px` },
      initial: N ? { opacity: 0 } : { height: 0, opacity: 0 },
      animate: { height: "auto", opacity: 1 },
      exit: bt,
      transition: N ? { duration: b.duration.fast } : {
        height: b.spring.smooth,
        opacity: {
          duration: b.duration.standard,
          ease: [...b.ease.enter]
        }
      },
      children: [
        ["leading", "trailing"].map(
          (t) => X(t).map((n, e) => {
            const r = X(t).length, o = t === "leading" ? r - 1 - e : e, w = i?.side === t ? t === "leading" ? r - 1 - i.index : i.index : null;
            return /* @__PURE__ */ u(
              Vt,
              {
                action: n,
                side: t,
                rank: o,
                count: r,
                coverRank: w,
                x: m,
                cover: T,
                onPress: () => v(t, e)
              },
              `${t}-${e}`
            );
          })
        ),
        /* @__PURE__ */ Y(
          R.div,
          {
            className: f.content,
            style: { x: m },
            onPointerDown: pt,
            onPointerMove: ht,
            onPointerUp: ot,
            onPointerCancel: ot,
            onClickCapture: gt,
            children: [
              /* @__PURE__ */ u("div", { className: f.body, children: l }),
              it.length > 0 && /* @__PURE__ */ Y(F.Root, { open: y, onOpenChange: S, children: [
                /* @__PURE__ */ u(
                  F.Trigger,
                  {
                    className: f.more,
                    "data-swipe-more": "",
                    "aria-label": `More actions for ${s}`,
                    onPointerDown: (t) => t.preventDefault(),
                    onClick: (t) => {
                      t.detail > 0 && S((n) => !n);
                    },
                    children: /* @__PURE__ */ u(Xt, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                  }
                ),
                /* @__PURE__ */ u(F.Portal, { children: /* @__PURE__ */ u(
                  F.Content,
                  {
                    ...K,
                    className: f.menu,
                    align: "end",
                    sideOffset: 6,
                    collisionPadding: 12,
                    loop: !0,
                    onCloseAutoFocus: (t) => {
                      V.current && (V.current = !1, t.preventDefault(), yt());
                    },
                    children: it.map(({ action: t, side: n, index: e }, r) => /* @__PURE__ */ Y(
                      F.Item,
                      {
                        className: f.item,
                        "data-tone": t.tone,
                        style: { "--i": r },
                        onSelect: () => {
                          V.current = !t.keepRow, v(n, e);
                        },
                        children: [
                          /* @__PURE__ */ u("span", { className: f.itemIcon, "aria-hidden": "true", children: t.icon }),
                          t.label
                        ]
                      },
                      `${n}-${e}`
                    ))
                  }
                ) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Vt({
  action: s,
  side: c,
  rank: a,
  count: d,
  coverRank: l,
  x: I,
  cover: x,
  onPress: _
}) {
  const C = c === "leading" ? 1 : -1, p = E(
    I,
    (i) => Math.max(0, i * C) / d
  ), K = E(
    [I, x],
    ([i = 0, g = 0]) => {
      const y = Math.max(0, i * C), S = (d - a) * y / d;
      return l === a ? S + g * (y - S) : l !== null && a > l ? S * (1 - g) : S;
    }
  ), N = E(K, (i) => C * i), B = E(
    [p, x],
    ([i = 0, g = 0]) => -C * (l === a ? i / 2 + g * (A / 2 - i / 2) : i / 2)
  ), h = E(
    [p, x],
    ([i = 0, g = 0]) => {
      const y = lt((i - A * 0.25) / (A * 0.55));
      return l === a ? Math.max(y, g) : l === null ? y : y * (1 - g);
    }
  ), m = E(
    [p, x],
    ([i = 0, g = 0]) => {
      const y = lt((i - A * 0.72) / (A * 0.24));
      return l === a ? Math.max(y, g) : l === null ? y : y * (1 - g);
    }
  ), T = E(h, (i) => 0.6 + 0.4 * i);
  return /* @__PURE__ */ u(
    R.button,
    {
      type: "button",
      tabIndex: -1,
      "aria-hidden": "true",
      className: f.layer,
      "data-side": c,
      "data-tone": s.tone ?? "neutral",
      style: { x: N, zIndex: a + 1 },
      onClick: _,
      children: /* @__PURE__ */ u(R.span, { className: f.anchor, style: { x: B }, children: /* @__PURE__ */ Y("span", { className: f.glyph, children: [
        /* @__PURE__ */ u(
          R.span,
          {
            className: f.icon,
            style: { opacity: h, scale: T },
            children: s.icon
          }
        ),
        /* @__PURE__ */ u(
          R.span,
          {
            className: f.label,
            style: { opacity: m },
            children: s.label
          }
        )
      ] }) })
    }
  );
}
export {
  cn as SwipeActions,
  an as SwipeActionsRow,
  cn as default
};
