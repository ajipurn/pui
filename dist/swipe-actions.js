import "./swipe-actions.css";
import "./pui-foundation.css";
import { jsx as m, jsxs as Y } from "react/jsx-runtime";
import { createContext as Mt, useState as v, useEffect as q, useMemo as It, useContext as xt, useId as Ct, useRef as C, useEffectEvent as st } from "react";
import * as F from "@radix-ui/react-dropdown-menu";
import { AnimatePresence as Nt, useReducedMotion as Pt, useIsPresent as Ot, useMotionValue as it, motion as L, animate as Z, useTransform as j } from "motion/react";
import { MoreHorizontal as Tt } from "lucide-react";
/* empty css                               */
import { m as I } from "./chunks/motion-tokens-CDoU2NWO.js";
const St = "_surface_17512_4", Et = "_list_17512_6", Xt = "_row_17512_6", jt = "_content_17512_13", kt = "_body_17512_16", Dt = "_more_17512_17", Lt = "_layer_17512_29", At = "_anchor_17512_35", Rt = "_glyph_17512_38", $t = "_icon_17512_39", zt = "_label_17512_41", Ft = "_menu_17512_44", Yt = "_item_17512_48", Bt = "_itemIcon_17512_53", p = {
  surface: St,
  list: Et,
  row: Xt,
  content: jt,
  body: kt,
  more: Dt,
  layer: Lt,
  anchor: At,
  glyph: Rt,
  icon: $t,
  label: zt,
  menu: Ft,
  item: Yt,
  itemIcon: Bt
}, k = 76, Ht = 8, Wt = 0.1, ct = 900, at = (s) => Math.min(1, Math.max(0, s)), Kt = (s, a) => (1 - 1 / (s * 0.55 / a + 1)) * a, tt = (s) => s > 0 ? "leading" : s < 0 ? "trailing" : null, lt = Mt({
  openId: null,
  setOpenId: () => {
  },
  rows: /* @__PURE__ */ new Map()
});
function tn({
  label: s,
  children: a,
  className: l
}) {
  const [f, u] = v(null), [N] = v(() => /* @__PURE__ */ new Map());
  q(() => {
    if (!f) return;
    const _ = (i) => {
      const M = N.get(f);
      M && i.target instanceof Node && M.contains(i.target) || u(null);
    }, b = (i) => {
      i.key === "Escape" && u(null);
    };
    return document.addEventListener("pointerdown", _, !0), document.addEventListener("keydown", b), () => {
      document.removeEventListener("pointerdown", _, !0), document.removeEventListener("keydown", b);
    };
  }, [f, N]);
  const P = It(() => ({ openId: f, setOpenId: u, rows: N }), [f, N]);
  return /* @__PURE__ */ m(lt.Provider, { value: P, children: /* @__PURE__ */ m("div", { className: [p.surface, l].filter(Boolean).join(" "), children: /* @__PURE__ */ m(
    "ul",
    {
      role: "list",
      "aria-label": s,
      tabIndex: -1,
      className: p.list,
      children: /* @__PURE__ */ m(Nt, { initial: !1, children: a })
    }
  ) }) });
}
function qt(s) {
  const a = s[s.length - 1];
  if (!a) return 0;
  const l = s.find((u) => a[0] - u[0] <= 80) ?? a, f = (a[0] - l[0]) / 1e3;
  return f > 0 ? (a[1] - l[1]) / f : 0;
}
function nn({
  label: s,
  leading: a = [],
  trailing: l = [],
  fullSwipe: f = !0,
  children: u,
  className: N
}) {
  const { openId: P, setOpenId: _, rows: b } = xt(lt), i = Ct(), M = Pt() ?? !1, B = Ot(), g = C(null), d = it(0), S = it(0), [A, c] = v(null), [w, h] = v(!1), x = C(0), R = C(null), H = C(null), G = C(null), O = C(!1), T = C(!1), $ = C(!1), J = C(!1), W = C(0), E = (t) => t === "leading" ? a : l, U = (t) => E(t).length * k, nt = (t) => t === "leading" ? 0 : l.length - 1, V = (t) => f && E(t).length > 0, et = (t) => Math.max(U(t) + 48, x.current * 0.56);
  function K(t) {
    if (G.current?.stop(), M) {
      S.jump(t);
      return;
    }
    G.current = Z(S, t, I.spring.morph);
  }
  function X(t, n = 0) {
    (O.current || t !== 0 && S.get() !== 0) && K(0), O.current = !1;
    const e = d.get(), r = () => {
      t === 0 && (G.current?.stop(), S.jump(0));
    };
    if (M)
      d.jump(t), r();
    else {
      const y = t === 0 && Math.sign(n) === -Math.sign(e) ? Math.sign(n) * Math.min(Math.abs(n), Math.abs(e) * 12) : n;
      H.current = Z(d, t, {
        ...t === 0 ? I.spring.smooth : I.spring.snappy,
        velocity: y,
        onComplete: r
      });
    }
    _(t === 0 ? (o) => o === i ? null : o : i);
  }
  function Q(t, n, e = 0) {
    const r = E(t)[n];
    if (!r || T.current) return;
    const o = t === "leading" ? 1 : -1;
    if (O.current = !1, c({ side: t, index: n }), K(1), r.keepRow) {
      r.onSelect(), X(0, e);
      return;
    }
    T.current = !0;
    const y = g.current;
    y && (y.dataset.removing = ""), H.current?.stop();
    const D = o * (x.current + 2);
    M ? d.jump(D) : H.current = Z(d, D, {
      ...I.spring.smooth,
      velocity: Math.sign(e) === o ? e : 0
    }), _((z) => z === i ? null : z), r.onSelect(), window.clearTimeout(W.current), W.current = window.setTimeout(() => {
      T.current && (T.current = !1, y && delete y.dataset.removing, X(0));
    }, 1400);
  }
  function ut(t, n) {
    const e = tt(t), r = e ? et(e) : 1 / 0, o = !!e && V(e) && Math.abs(t) > (O.current ? r - 20 : r);
    if (o === O.current || !e) {
      !e && O.current && (O.current = !1, K(0));
      return;
    }
    O.current = o, o && (c({ side: e, index: nt(e) }), n === "touch" && navigator.vibrate?.(8)), K(o ? 1 : 0);
  }
  function dt(t) {
    const n = tt(t);
    if (!n) return 0;
    const e = x.current || 320, r = E(n).length === 0 ? 0 : V(n) ? e : U(n), o = Math.abs(t);
    return Math.sign(t) * (o <= r ? o : r + Kt(o - r, e));
  }
  function mt(t) {
    const n = d.get(), e = tt(n);
    if (!e || E(e).length === 0) {
      X(0, t);
      return;
    }
    const r = e === "leading" ? 1 : -1, o = Math.abs(n), y = t * r, D = U(e), z = o + y * Wt, bt = o > D && y > ct && z > et(e);
    if (V(e) && (O.current && y > -ct || bt)) {
      Q(e, nt(e), t);
      return;
    }
    X(z > D / 2 ? r * D : 0, t);
  }
  function ft(t) {
    $.current = !1, !(T.current || !t.isPrimary || t.pointerType === "mouse" && t.button !== 0) && (H.current?.stop(), R.current = {
      pointer: t.pointerId,
      type: t.pointerType,
      startX: t.clientX,
      startY: t.clientY,
      origin: d.get(),
      locked: null,
      samples: [[t.timeStamp, t.clientX]]
    });
  }
  function pt(t) {
    const n = R.current;
    if (!n || n.pointer !== t.pointerId || n.locked === "y")
      return;
    if (!n.locked) {
      const r = t.clientX - n.startX, o = t.clientY - n.startY;
      if (Math.hypot(r, o) < Ht) return;
      if (Math.abs(o) > Math.abs(r)) {
        n.locked = "y";
        return;
      }
      n.locked = "x", n.startX = t.clientX, t.currentTarget.setPointerCapture(t.pointerId), g.current && (g.current.dataset.dragging = ""), _(i);
    }
    const e = dt(n.origin + t.clientX - n.startX);
    d.set(e), n.samples.push([t.timeStamp, t.clientX]), n.samples.length > 12 && n.samples.shift(), ut(e, n.type);
  }
  function rt(t) {
    const n = R.current;
    if (!(!n || n.pointer !== t.pointerId)) {
      if (R.current = null, n.locked === "x") {
        $.current = !0, g.current && delete g.current.dataset.dragging, n.samples.push([t.timeStamp, t.clientX]), mt(t.type === "pointercancel" ? 0 : qt(n.samples));
        return;
      }
      n.locked === null && Math.abs(d.get()) > 0.5 && ($.current = !0, X(0));
    }
  }
  function ht(t) {
    $.current && ($.current = !1, t.preventDefault(), t.stopPropagation());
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
  q(() => {
    const t = g.current;
    if (!t) return;
    b.set(i, t), x.current = t.offsetWidth;
    const n = new ResizeObserver(([e]) => {
      e && (x.current = e.contentRect.width);
    });
    return n.observe(t), () => {
      n.disconnect(), b.delete(i), window.clearTimeout(W.current), _((e) => e === i ? null : e);
    };
  }, [i, b, _]);
  const wt = st(() => {
    P !== i && !T.current && R.current?.locked !== "x" && d.get() !== 0 && X(0);
  });
  q(() => {
    wt();
  }, [P]);
  const yt = st(() => {
    T.current && (T.current = !1, window.clearTimeout(W.current), g.current && delete g.current.dataset.removing, X(0));
  });
  q(() => {
    B && yt();
  }, [B]);
  const ot = [
    ...a.map((t, n) => ({
      action: t,
      side: "leading",
      index: n
    })),
    ...l.map((t, n) => ({
      action: t,
      side: "trailing",
      index: n
    }))
  ], _t = M ? { opacity: 0, transition: { duration: I.duration.fast } } : {
    height: 0,
    opacity: 0,
    transition: {
      height: { ...I.spring.smooth, delay: 0.12 },
      opacity: { duration: I.duration.instant, delay: 0.34 }
    }
  };
  return /* @__PURE__ */ Y(
    L.li,
    {
      ref: g,
      className: [p.row, N].filter(Boolean).join(" "),
      style: { "--swipe-action-width": `${k}px` },
      initial: M ? { opacity: 0 } : { height: 0, opacity: 0 },
      animate: { height: "auto", opacity: 1 },
      exit: _t,
      transition: M ? { duration: I.duration.fast } : {
        height: I.spring.smooth,
        opacity: {
          duration: I.duration.standard,
          ease: [...I.ease.enter]
        }
      },
      children: [
        ["leading", "trailing"].map(
          (t) => E(t).map((n, e) => {
            const r = E(t).length, o = t === "leading" ? r - 1 - e : e, y = A?.side === t ? t === "leading" ? r - 1 - A.index : A.index : null;
            return /* @__PURE__ */ m(
              vt,
              {
                action: n,
                side: t,
                rank: o,
                count: r,
                coverRank: y,
                x: d,
                cover: S,
                onPress: () => Q(t, e)
              },
              `${t}-${e}`
            );
          })
        ),
        /* @__PURE__ */ Y(
          L.div,
          {
            className: p.content,
            style: { x: d },
            onPointerDown: ft,
            onPointerMove: pt,
            onPointerUp: rt,
            onPointerCancel: rt,
            onClickCapture: ht,
            children: [
              /* @__PURE__ */ m("div", { className: p.body, children: u }),
              ot.length > 0 && /* @__PURE__ */ Y(F.Root, { open: w, onOpenChange: h, children: [
                /* @__PURE__ */ m(
                  F.Trigger,
                  {
                    className: p.more,
                    "data-swipe-more": "",
                    "aria-label": `More actions for ${s}`,
                    onPointerDown: (t) => t.preventDefault(),
                    onClick: (t) => {
                      t.detail > 0 && h((n) => !n);
                    },
                    children: /* @__PURE__ */ m(Tt, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                  }
                ),
                /* @__PURE__ */ m(F.Portal, { children: /* @__PURE__ */ m(
                  F.Content,
                  {
                    className: p.menu,
                    align: "end",
                    sideOffset: 6,
                    collisionPadding: 12,
                    loop: !0,
                    onCloseAutoFocus: (t) => {
                      J.current && (J.current = !1, t.preventDefault(), gt());
                    },
                    children: ot.map(({ action: t, side: n, index: e }, r) => /* @__PURE__ */ Y(
                      F.Item,
                      {
                        className: p.item,
                        "data-tone": t.tone,
                        style: { "--i": r },
                        onSelect: () => {
                          J.current = !t.keepRow, Q(n, e);
                        },
                        children: [
                          /* @__PURE__ */ m("span", { className: p.itemIcon, "aria-hidden": "true", children: t.icon }),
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
function vt({
  action: s,
  side: a,
  rank: l,
  count: f,
  coverRank: u,
  x: N,
  cover: P,
  onPress: _
}) {
  const b = a === "leading" ? 1 : -1, i = j(
    N,
    (c) => Math.max(0, c * b) / f
  ), M = j(
    [N, P],
    ([c = 0, w = 0]) => {
      const h = Math.max(0, c * b), x = (f - l) * h / f;
      return u === l ? x + w * (h - x) : u !== null && l > u ? x * (1 - w) : x;
    }
  ), B = j(M, (c) => b * c), g = j(
    [i, P],
    ([c = 0, w = 0]) => -b * (u === l ? c / 2 + w * (k / 2 - c / 2) : c / 2)
  ), d = j(
    [i, P],
    ([c = 0, w = 0]) => {
      const h = at((c - k * 0.25) / (k * 0.55));
      return u === l ? Math.max(h, w) : u === null ? h : h * (1 - w);
    }
  ), S = j(
    [i, P],
    ([c = 0, w = 0]) => {
      const h = at((c - k * 0.72) / (k * 0.24));
      return u === l ? Math.max(h, w) : u === null ? h : h * (1 - w);
    }
  ), A = j(d, (c) => 0.6 + 0.4 * c);
  return /* @__PURE__ */ m(
    L.button,
    {
      type: "button",
      tabIndex: -1,
      "aria-hidden": "true",
      className: p.layer,
      "data-side": a,
      "data-tone": s.tone ?? "neutral",
      style: { x: B, zIndex: l + 1 },
      onClick: _,
      children: /* @__PURE__ */ m(L.span, { className: p.anchor, style: { x: g }, children: /* @__PURE__ */ Y("span", { className: p.glyph, children: [
        /* @__PURE__ */ m(
          L.span,
          {
            className: p.icon,
            style: { opacity: d, scale: A },
            children: s.icon
          }
        ),
        /* @__PURE__ */ m(
          L.span,
          {
            className: p.label,
            style: { opacity: S },
            children: s.label
          }
        )
      ] }) })
    }
  );
}
export {
  tn as SwipeActions,
  nn as SwipeActionsRow,
  tn as default
};
