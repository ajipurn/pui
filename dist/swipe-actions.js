import "./swipe-actions.css";
import "./pui-foundation.css";
import { jsx as d, jsxs as Y } from "react/jsx-runtime";
import { bindLayer as Mt } from "@ui-sdk/core";
import { createContext as It, useState as J, useEffect as G, useMemo as xt, useContext as Ct, useId as Nt, useRef as I, useEffectEvent as it } from "react";
import * as F from "@radix-ui/react-dropdown-menu";
import { AnimatePresence as Pt, useReducedMotion as Ot, useIsPresent as Tt, useMotionValue as st, motion as R, animate as v, useTransform as E } from "motion/react";
import { MoreHorizontal as St } from "lucide-react";
import { m as b } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Xt = "_surface_1ilu5_3", jt = "_list_1ilu5_14", Et = "_row_1ilu5_14", At = "_content_1ilu5_21", Dt = "_body_1ilu5_37", Rt = "_more_1ilu5_39", $t = "_layer_1ilu5_71", kt = "_anchor_1ilu5_90", Lt = "_glyph_1ilu5_93", zt = "_icon_1ilu5_94", Ft = "_label_1ilu5_96", Yt = "_menu_1ilu5_99", Bt = "_item_1ilu5_120", Ht = "_itemIcon_1ilu5_126", f = {
  surface: Xt,
  list: jt,
  row: Et,
  content: At,
  body: Dt,
  more: Rt,
  layer: $t,
  anchor: kt,
  glyph: Lt,
  icon: zt,
  label: Ft,
  menu: Yt,
  item: Bt,
  itemIcon: Ht
}, A = 76, Wt = 8, qt = 0.1, ct = 900, at = (i) => Math.min(1, Math.max(0, i)), Gt = (i, c) => (1 - 1 / (i * 0.55 / c + 1)) * c, tt = (i) => i > 0 ? "leading" : i < 0 ? "trailing" : null, lt = It({
  openId: null,
  setOpenId: () => {
  },
  rows: /* @__PURE__ */ new Map()
});
function en({
  label: i,
  children: c,
  className: a
}) {
  const [m, l] = J(null), [x] = J(() => /* @__PURE__ */ new Map());
  G(() => {
    const _ = m && x.get(m);
    if (_) return Mt(_, { onDismiss: () => l(null) });
  }, [m, x]);
  const C = xt(() => ({ openId: m, setOpenId: l, rows: x }), [m, x]);
  return /* @__PURE__ */ d(lt.Provider, { value: C, children: /* @__PURE__ */ d("div", { className: [f.surface, a].filter(Boolean).join(" "), children: /* @__PURE__ */ d(
    "ul",
    {
      role: "list",
      "aria-label": i,
      tabIndex: -1,
      className: f.list,
      children: /* @__PURE__ */ d(Pt, { initial: !1, children: c })
    }
  ) }) });
}
function Jt(i) {
  const c = i[i.length - 1];
  if (!c) return 0;
  const a = i.find((l) => c[0] - l[0] <= 80) ?? c, m = (c[0] - a[0]) / 1e3;
  return m > 0 ? (c[1] - a[1]) / m : 0;
}
function rn({
  label: i,
  leading: c = [],
  trailing: a = [],
  fullSwipe: m = !0,
  children: l,
  className: x
}) {
  const { openId: C, setOpenId: _, rows: P } = Ct(lt), p = Nt(), O = Ot() ?? !1, B = Tt(), g = I(null), u = st(0), S = st(0), [$, s] = J(null), [y, h] = J(!1), M = I(0), k = I(null), H = I(null), K = I(null), N = I(!1), T = I(!1), L = I(!1), U = I(!1), W = I(0), X = (t) => t === "leading" ? c : a, V = (t) => X(t).length * A, nt = (t) => t === "leading" ? 0 : a.length - 1, Q = (t) => m && X(t).length > 0, et = (t) => Math.max(V(t) + 48, M.current * 0.56);
  function q(t) {
    if (K.current?.stop(), O) {
      S.jump(t);
      return;
    }
    K.current = v(S, t, b.spring.morph);
  }
  function j(t, n = 0) {
    (N.current || t !== 0 && S.get() !== 0) && q(0), N.current = !1;
    const e = u.get(), r = () => {
      t === 0 && (K.current?.stop(), S.jump(0));
    };
    if (O)
      u.jump(t), r();
    else {
      const w = t === 0 && Math.sign(n) === -Math.sign(e) ? Math.sign(n) * Math.min(Math.abs(n), Math.abs(e) * 12) : n;
      H.current = v(u, t, {
        ...t === 0 ? b.spring.smooth : b.spring.snappy,
        velocity: w,
        onComplete: r
      });
    }
    _(t === 0 ? (o) => o === p ? null : o : p);
  }
  function Z(t, n, e = 0) {
    const r = X(t)[n];
    if (!r || T.current) return;
    const o = t === "leading" ? 1 : -1;
    if (N.current = !1, s({ side: t, index: n }), q(1), r.keepRow) {
      r.onSelect(), j(0, e);
      return;
    }
    T.current = !0;
    const w = g.current;
    w && (w.dataset.removing = ""), H.current?.stop();
    const D = o * (M.current + 2);
    O ? u.jump(D) : H.current = v(u, D, {
      ...b.spring.smooth,
      velocity: Math.sign(e) === o ? e : 0
    }), _((z) => z === p ? null : z), r.onSelect(), window.clearTimeout(W.current), W.current = window.setTimeout(() => {
      T.current && (T.current = !1, w && delete w.dataset.removing, j(0));
    }, 1400);
  }
  function ut(t, n) {
    const e = tt(t), r = e ? et(e) : 1 / 0, o = !!e && Q(e) && Math.abs(t) > (N.current ? r - 20 : r);
    if (o === N.current || !e) {
      !e && N.current && (N.current = !1, q(0));
      return;
    }
    N.current = o, o && (s({ side: e, index: nt(e) }), n === "touch" && navigator.vibrate?.(8)), q(o ? 1 : 0);
  }
  function dt(t) {
    const n = tt(t);
    if (!n) return 0;
    const e = M.current || 320, r = X(n).length === 0 ? 0 : Q(n) ? e : V(n), o = Math.abs(t);
    return Math.sign(t) * (o <= r ? o : r + Gt(o - r, e));
  }
  function mt(t) {
    const n = u.get(), e = tt(n);
    if (!e || X(e).length === 0) {
      j(0, t);
      return;
    }
    const r = e === "leading" ? 1 : -1, o = Math.abs(n), w = t * r, D = V(e), z = o + w * qt, bt = o > D && w > ct && z > et(e);
    if (Q(e) && (N.current && w > -ct || bt)) {
      Z(e, nt(e), t);
      return;
    }
    j(z > D / 2 ? r * D : 0, t);
  }
  function ft(t) {
    L.current = !1, !(T.current || !t.isPrimary || t.pointerType === "mouse" && t.button !== 0) && (H.current?.stop(), k.current = {
      pointer: t.pointerId,
      type: t.pointerType,
      startX: t.clientX,
      startY: t.clientY,
      origin: u.get(),
      locked: null,
      samples: [[t.timeStamp, t.clientX]]
    });
  }
  function pt(t) {
    const n = k.current;
    if (!n || n.pointer !== t.pointerId || n.locked === "y")
      return;
    if (!n.locked) {
      const r = t.clientX - n.startX, o = t.clientY - n.startY;
      if (Math.hypot(r, o) < Wt) return;
      if (Math.abs(o) > Math.abs(r)) {
        n.locked = "y";
        return;
      }
      n.locked = "x", n.startX = t.clientX, t.currentTarget.setPointerCapture(t.pointerId), g.current && (g.current.dataset.dragging = ""), _(p);
    }
    const e = dt(n.origin + t.clientX - n.startX);
    u.set(e), n.samples.push([t.timeStamp, t.clientX]), n.samples.length > 12 && n.samples.shift(), ut(e, n.type);
  }
  function rt(t) {
    const n = k.current;
    if (!(!n || n.pointer !== t.pointerId)) {
      if (k.current = null, n.locked === "x") {
        L.current = !0, g.current && delete g.current.dataset.dragging, n.samples.push([t.timeStamp, t.clientX]), mt(t.type === "pointercancel" ? 0 : Jt(n.samples));
        return;
      }
      n.locked === null && Math.abs(u.get()) > 0.5 && (L.current = !0, j(0));
    }
  }
  function ht(t) {
    L.current && (L.current = !1, t.preventDefault(), t.stopPropagation());
  }
  function gt() {
    const t = g.current;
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
    const t = g.current;
    if (!t) return;
    P.set(p, t), M.current = t.offsetWidth;
    const n = new ResizeObserver(([e]) => {
      e && (M.current = e.contentRect.width);
    });
    return n.observe(t), () => {
      n.disconnect(), P.delete(p), window.clearTimeout(W.current), _((e) => e === p ? null : e);
    };
  }, [p, P, _]);
  const yt = it(() => {
    C !== p && !T.current && k.current?.locked !== "x" && u.get() !== 0 && j(0);
  });
  G(() => {
    yt();
  }, [C]);
  const wt = it(() => {
    T.current && (T.current = !1, window.clearTimeout(W.current), g.current && delete g.current.dataset.removing, j(0));
  });
  G(() => {
    B && wt();
  }, [B]);
  const ot = [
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
  ], _t = O ? { opacity: 0, transition: { duration: b.duration.fast } } : {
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
      ref: g,
      className: [f.row, x].filter(Boolean).join(" "),
      style: { "--swipe-action-width": `${A}px` },
      initial: O ? { opacity: 0 } : { height: 0, opacity: 0 },
      animate: { height: "auto", opacity: 1 },
      exit: _t,
      transition: O ? { duration: b.duration.fast } : {
        height: b.spring.smooth,
        opacity: {
          duration: b.duration.standard,
          ease: [...b.ease.enter]
        }
      },
      children: [
        ["leading", "trailing"].map(
          (t) => X(t).map((n, e) => {
            const r = X(t).length, o = t === "leading" ? r - 1 - e : e, w = $?.side === t ? t === "leading" ? r - 1 - $.index : $.index : null;
            return /* @__PURE__ */ d(
              Kt,
              {
                action: n,
                side: t,
                rank: o,
                count: r,
                coverRank: w,
                x: u,
                cover: S,
                onPress: () => Z(t, e)
              },
              `${t}-${e}`
            );
          })
        ),
        /* @__PURE__ */ Y(
          R.div,
          {
            className: f.content,
            style: { x: u },
            onPointerDown: ft,
            onPointerMove: pt,
            onPointerUp: rt,
            onPointerCancel: rt,
            onClickCapture: ht,
            children: [
              /* @__PURE__ */ d("div", { className: f.body, children: l }),
              ot.length > 0 && /* @__PURE__ */ Y(F.Root, { open: y, onOpenChange: h, children: [
                /* @__PURE__ */ d(
                  F.Trigger,
                  {
                    className: f.more,
                    "data-swipe-more": "",
                    "aria-label": `More actions for ${i}`,
                    onPointerDown: (t) => t.preventDefault(),
                    onClick: (t) => {
                      t.detail > 0 && h((n) => !n);
                    },
                    children: /* @__PURE__ */ d(St, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                  }
                ),
                /* @__PURE__ */ d(F.Portal, { children: /* @__PURE__ */ d(
                  F.Content,
                  {
                    className: f.menu,
                    align: "end",
                    sideOffset: 6,
                    collisionPadding: 12,
                    loop: !0,
                    onCloseAutoFocus: (t) => {
                      U.current && (U.current = !1, t.preventDefault(), gt());
                    },
                    children: ot.map(({ action: t, side: n, index: e }, r) => /* @__PURE__ */ Y(
                      F.Item,
                      {
                        className: f.item,
                        "data-tone": t.tone,
                        style: { "--i": r },
                        onSelect: () => {
                          U.current = !t.keepRow, Z(n, e);
                        },
                        children: [
                          /* @__PURE__ */ d("span", { className: f.itemIcon, "aria-hidden": "true", children: t.icon }),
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
function Kt({
  action: i,
  side: c,
  rank: a,
  count: m,
  coverRank: l,
  x,
  cover: C,
  onPress: _
}) {
  const P = c === "leading" ? 1 : -1, p = E(
    x,
    (s) => Math.max(0, s * P) / m
  ), O = E(
    [x, C],
    ([s = 0, y = 0]) => {
      const h = Math.max(0, s * P), M = (m - a) * h / m;
      return l === a ? M + y * (h - M) : l !== null && a > l ? M * (1 - y) : M;
    }
  ), B = E(O, (s) => P * s), g = E(
    [p, C],
    ([s = 0, y = 0]) => -P * (l === a ? s / 2 + y * (A / 2 - s / 2) : s / 2)
  ), u = E(
    [p, C],
    ([s = 0, y = 0]) => {
      const h = at((s - A * 0.25) / (A * 0.55));
      return l === a ? Math.max(h, y) : l === null ? h : h * (1 - y);
    }
  ), S = E(
    [p, C],
    ([s = 0, y = 0]) => {
      const h = at((s - A * 0.72) / (A * 0.24));
      return l === a ? Math.max(h, y) : l === null ? h : h * (1 - y);
    }
  ), $ = E(u, (s) => 0.6 + 0.4 * s);
  return /* @__PURE__ */ d(
    R.button,
    {
      type: "button",
      tabIndex: -1,
      "aria-hidden": "true",
      className: f.layer,
      "data-side": c,
      "data-tone": i.tone ?? "neutral",
      style: { x: B, zIndex: a + 1 },
      onClick: _,
      children: /* @__PURE__ */ d(R.span, { className: f.anchor, style: { x: g }, children: /* @__PURE__ */ Y("span", { className: f.glyph, children: [
        /* @__PURE__ */ d(
          R.span,
          {
            className: f.icon,
            style: { opacity: u, scale: $ },
            children: i.icon
          }
        ),
        /* @__PURE__ */ d(
          R.span,
          {
            className: f.label,
            style: { opacity: S },
            children: i.label
          }
        )
      ] }) })
    }
  );
}
export {
  en as SwipeActions,
  rn as SwipeActionsRow,
  en as default
};
