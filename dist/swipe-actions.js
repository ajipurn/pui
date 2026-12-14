import "./swipe-actions.css";
import "./pui-foundation.css";
import { jsx as u, jsxs as z } from "react/jsx-runtime";
import { bindLayer as Mt } from "@ui-sdk/core";
import { createContext as It, useState as J, useEffect as G, useMemo as Pt, useContext as Ct, useId as Nt, useRef as x, useEffectEvent as it } from "react";
import * as Y from "@radix-ui/react-dropdown-menu";
import { u as Ot } from "./chunks/use-reduced-motion-D6botKIT.js";
import { AnimatePresence as Tt, useIsPresent as St, useMotionValue as ct, motion as A, animate as tt, useTransform as E } from "motion/react";
import { IconDots as Xt } from "@tabler/icons-react";
import { m as b } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { usePuiPortalProps as jt } from "./theme.js";
/* empty css                               */
const Et = "_surface_1nxfo_3", Dt = "_list_1nxfo_14", kt = "_row_1nxfo_14", At = "_content_1nxfo_21", Rt = "_body_1nxfo_37", $t = "_more_1nxfo_39", Lt = "_layer_1nxfo_71", Ft = "_anchor_1nxfo_90", Yt = "_glyph_1nxfo_93", zt = "_icon_1nxfo_94", Bt = "_label_1nxfo_96", Wt = "_menu_1nxfo_99", Ht = "_item_1nxfo_120", qt = "_itemIcon_1nxfo_126", m = {
  surface: Et,
  list: Dt,
  row: kt,
  content: At,
  body: Rt,
  more: $t,
  layer: Lt,
  anchor: Ft,
  glyph: Yt,
  icon: zt,
  label: Bt,
  menu: Wt,
  item: Ht,
  itemIcon: qt
}, D = 76, Gt = 8, Jt = 0.1, at = 900, lt = (i) => Math.min(1, Math.max(0, i)), Kt = (i, c) => (1 - 1 / (i * 0.55 / c + 1)) * c, nt = (i) => i > 0 ? "leading" : i < 0 ? "trailing" : null, ut = It({
  openId: null,
  setOpenId: () => {
  },
  rows: /* @__PURE__ */ new Map()
});
function cn({
  label: i,
  children: c,
  className: a
}) {
  const [f, l] = J(null), [M] = J(() => /* @__PURE__ */ new Map());
  G(() => {
    const _ = f && M.get(f);
    if (_) return Mt(_, { onDismiss: () => l(null) });
  }, [f, M]);
  const I = Pt(() => ({ openId: f, setOpenId: l, rows: M }), [f, M]);
  return /* @__PURE__ */ u(ut.Provider, { value: I, children: /* @__PURE__ */ u("div", { className: [m.surface, a].filter(Boolean).join(" "), children: /* @__PURE__ */ u(
    "ul",
    {
      role: "list",
      "aria-label": i,
      tabIndex: -1,
      className: m.list,
      children: /* @__PURE__ */ u(Tt, { initial: !1, children: c })
    }
  ) }) });
}
function Ut(i) {
  const c = i[i.length - 1];
  if (!c) return 0;
  const a = i.find((l) => c[0] - l[0] <= 80) ?? c, f = (c[0] - a[0]) / 1e3;
  return f > 0 ? (c[1] - a[1]) / f : 0;
}
function an({
  label: i,
  leading: c = [],
  trailing: a = [],
  fullSwipe: f = !0,
  children: l,
  className: M
}) {
  const { openId: I, setOpenId: _, rows: C } = Ct(ut), p = Nt(), K = jt(), N = Ot(), B = St(), h = x(null), d = ct(0), T = ct(0), [s, g] = J(null), [y, S] = J(!1), R = x(0), $ = x(null), W = x(null), U = x(null), P = x(!1), O = x(!1), L = x(!1), V = x(!1), H = x(0), X = (t) => t === "leading" ? c : a, Q = (t) => X(t).length * D, et = (t) => t === "leading" ? 0 : a.length - 1, Z = (t) => f && X(t).length > 0, ot = (t) => Math.max(Q(t) + 48, R.current * 0.56);
  function q(t) {
    if (U.current?.stop(), N) {
      T.jump(t);
      return;
    }
    U.current = tt(T, t, b.spring.morph);
  }
  function j(t, n = 0) {
    (P.current || t !== 0 && T.get() !== 0) && q(0), P.current = !1;
    const e = d.get(), o = () => {
      t === 0 && (U.current?.stop(), T.jump(0));
    };
    if (N)
      d.jump(t), o();
    else {
      const w = t === 0 && Math.sign(n) === -Math.sign(e) ? Math.sign(n) * Math.min(Math.abs(n), Math.abs(e) * 12) : n;
      W.current = tt(d, t, {
        ...t === 0 ? b.spring.smooth : b.spring.snappy,
        velocity: w,
        onComplete: o
      });
    }
    _(t === 0 ? (r) => r === p ? null : r : p);
  }
  function v(t, n, e = 0) {
    const o = X(t)[n];
    if (!o || O.current) return;
    const r = t === "leading" ? 1 : -1;
    if (P.current = !1, g({ side: t, index: n }), q(1), o.keepRow) {
      o.onSelect(), j(0, e);
      return;
    }
    O.current = !0;
    const w = h.current;
    w && (w.dataset.removing = ""), W.current?.stop();
    const k = r * (R.current + 2);
    N ? d.jump(k) : W.current = tt(d, k, {
      ...b.spring.smooth,
      velocity: Math.sign(e) === r ? e : 0
    }), _((F) => F === p ? null : F), o.onSelect(), window.clearTimeout(H.current), H.current = window.setTimeout(() => {
      O.current && (O.current = !1, w && delete w.dataset.removing, j(0));
    }, 1400);
  }
  function ft(t, n) {
    const e = nt(t), o = e ? ot(e) : 1 / 0, r = !!e && Z(e) && Math.abs(t) > (P.current ? o - 20 : o);
    if (r === P.current || !e) {
      !e && P.current && (P.current = !1, q(0));
      return;
    }
    P.current = r, r && (g({ side: e, index: et(e) }), n === "touch" && navigator.vibrate?.(8)), q(r ? 1 : 0);
  }
  function dt(t) {
    const n = nt(t);
    if (!n) return 0;
    const e = R.current || 320, o = X(n).length === 0 ? 0 : Z(n) ? e : Q(n), r = Math.abs(t);
    return Math.sign(t) * (r <= o ? r : o + Kt(r - o, e));
  }
  function mt(t) {
    const n = d.get(), e = nt(n);
    if (!e || X(e).length === 0) {
      j(0, t);
      return;
    }
    const o = e === "leading" ? 1 : -1, r = Math.abs(n), w = t * o, k = Q(e), F = r + w * Jt, xt = r > k && w > at && F > ot(e);
    if (Z(e) && (P.current && w > -at || xt)) {
      v(e, et(e), t);
      return;
    }
    j(F > k / 2 ? o * k : 0, t);
  }
  function pt(t) {
    L.current = !1, !(O.current || !t.isPrimary || t.pointerType === "mouse" && t.button !== 0) && (W.current?.stop(), $.current = {
      pointer: t.pointerId,
      type: t.pointerType,
      startX: t.clientX,
      startY: t.clientY,
      origin: d.get(),
      locked: null,
      samples: [[t.timeStamp, t.clientX]]
    });
  }
  function ht(t) {
    const n = $.current;
    if (!n || n.pointer !== t.pointerId || n.locked === "y")
      return;
    if (!n.locked) {
      const o = t.clientX - n.startX, r = t.clientY - n.startY;
      if (Math.hypot(o, r) < Gt) return;
      if (Math.abs(r) > Math.abs(o)) {
        n.locked = "y";
        return;
      }
      n.locked = "x", n.startX = t.clientX, t.currentTarget.setPointerCapture(t.pointerId), h.current && (h.current.dataset.dragging = ""), _(p);
    }
    const e = dt(n.origin + t.clientX - n.startX);
    d.set(e), n.samples.push([t.timeStamp, t.clientX]), n.samples.length > 12 && n.samples.shift(), ft(e, n.type);
  }
  function rt(t) {
    const n = $.current;
    if (!(!n || n.pointer !== t.pointerId)) {
      if ($.current = null, n.locked === "x") {
        L.current = !0, h.current && delete h.current.dataset.dragging, n.samples.push([t.timeStamp, t.clientX]), mt(t.type === "pointercancel" ? 0 : Ut(n.samples));
        return;
      }
      n.locked === null && Math.abs(d.get()) > 0.5 && (L.current = !0, j(0));
    }
  }
  function gt(t) {
    L.current && (L.current = !1, t.preventDefault(), t.stopPropagation());
  }
  function yt() {
    const t = h.current;
    if (!t) return;
    const n = (o) => {
      let r = t[o];
      for (; r instanceof HTMLElement && "removing" in r.dataset; )
        r = r[o];
      return r;
    };
    ((n("nextElementSibling") ?? n("previousElementSibling"))?.querySelector("[data-swipe-more]") ?? t.parentElement)?.focus({ preventScroll: !0 });
  }
  G(() => {
    const t = h.current;
    if (!t) return;
    C.set(p, t), R.current = t.offsetWidth;
    const n = new ResizeObserver(([e]) => {
      e && (R.current = e.contentRect.width);
    });
    return n.observe(t), () => {
      n.disconnect(), C.delete(p), window.clearTimeout(H.current), _((e) => e === p ? null : e);
    };
  }, [p, C, _]);
  const wt = it(() => {
    I !== p && !O.current && $.current?.locked !== "x" && d.get() !== 0 && j(0);
  });
  G(() => {
    wt();
  }, [I]);
  const _t = it(() => {
    O.current && (O.current = !1, window.clearTimeout(H.current), h.current && delete h.current.dataset.removing, j(0));
  });
  G(() => {
    B && _t();
  }, [B]);
  const st = [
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
  return /* @__PURE__ */ z(
    A.li,
    {
      ref: h,
      className: [m.row, M].filter(Boolean).join(" "),
      style: { "--swipe-action-width": `${D}px` },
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
            const o = X(t).length, r = t === "leading" ? o - 1 - e : e, w = s?.side === t ? t === "leading" ? o - 1 - s.index : s.index : null;
            return /* @__PURE__ */ u(
              Vt,
              {
                action: n,
                side: t,
                rank: r,
                count: o,
                coverRank: w,
                x: d,
                cover: T,
                onPress: () => v(t, e)
              },
              `${t}-${e}`
            );
          })
        ),
        /* @__PURE__ */ z(
          A.div,
          {
            className: m.content,
            style: { x: d },
            onPointerDown: pt,
            onPointerMove: ht,
            onPointerUp: rt,
            onPointerCancel: rt,
            onClickCapture: gt,
            children: [
              /* @__PURE__ */ u("div", { className: m.body, children: l }),
              st.length > 0 && /* @__PURE__ */ z(Y.Root, { open: y, onOpenChange: S, children: [
                /* @__PURE__ */ u(
                  Y.Trigger,
                  {
                    className: m.more,
                    "data-swipe-more": "",
                    "aria-label": `More actions for ${i}`,
                    onPointerDown: (t) => t.preventDefault(),
                    onClick: (t) => {
                      t.detail > 0 && S((n) => !n);
                    },
                    children: /* @__PURE__ */ u(Xt, { size: 18, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                  }
                ),
                /* @__PURE__ */ u(Y.Portal, { children: /* @__PURE__ */ u(
                  Y.Content,
                  {
                    ...K,
                    className: m.menu,
                    align: "end",
                    sideOffset: 6,
                    collisionPadding: 12,
                    loop: !0,
                    onCloseAutoFocus: (t) => {
                      V.current && (V.current = !1, t.preventDefault(), yt());
                    },
                    children: st.map(({ action: t, side: n, index: e }, o) => /* @__PURE__ */ z(
                      Y.Item,
                      {
                        className: m.item,
                        "data-tone": t.tone,
                        style: { "--i": o },
                        onSelect: () => {
                          V.current = !t.keepRow, v(n, e);
                        },
                        children: [
                          /* @__PURE__ */ u("span", { className: m.itemIcon, "aria-hidden": "true", children: t.icon }),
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
  action: i,
  side: c,
  rank: a,
  count: f,
  coverRank: l,
  x: M,
  cover: I,
  onPress: _
}) {
  const C = c === "leading" ? 1 : -1, p = E(
    M,
    (s) => Math.max(0, s * C) / f
  ), K = E(
    [M, I],
    ([s = 0, g = 0]) => {
      const y = Math.max(0, s * C), S = (f - a) * y / f;
      return l === a ? S + g * (y - S) : l !== null && a > l ? S * (1 - g) : S;
    }
  ), N = E(K, (s) => C * s), B = E(
    [p, I],
    ([s = 0, g = 0]) => -C * (l === a ? s / 2 + g * (D / 2 - s / 2) : s / 2)
  ), h = E(
    [p, I],
    ([s = 0, g = 0]) => {
      const y = lt((s - D * 0.25) / (D * 0.55));
      return l === a ? Math.max(y, g) : l === null ? y : y * (1 - g);
    }
  ), d = E(
    [p, I],
    ([s = 0, g = 0]) => {
      const y = lt((s - D * 0.72) / (D * 0.24));
      return l === a ? Math.max(y, g) : l === null ? y : y * (1 - g);
    }
  ), T = E(h, (s) => 0.6 + 0.4 * s);
  return /* @__PURE__ */ u(
    A.button,
    {
      type: "button",
      tabIndex: -1,
      "aria-hidden": "true",
      className: m.layer,
      "data-side": c,
      "data-tone": i.tone ?? "neutral",
      style: { x: N, zIndex: a + 1 },
      onClick: _,
      children: /* @__PURE__ */ u(A.span, { className: m.anchor, style: { x: B }, children: /* @__PURE__ */ z("span", { className: m.glyph, children: [
        /* @__PURE__ */ u(
          A.span,
          {
            className: m.icon,
            style: { opacity: h, scale: T },
            children: i.icon
          }
        ),
        /* @__PURE__ */ u(
          A.span,
          {
            className: m.label,
            style: { opacity: d },
            children: i.label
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
