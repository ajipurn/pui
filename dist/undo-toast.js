import "./undo-toast.css";
import "./pui-foundation.css";
import { jsx as l, Fragment as Ct, jsxs as O } from "react/jsx-runtime";
import { c as Wt } from "./chunks/keyboard-CWo-RCLL.js";
import { useState as G, useCallback as ot, useRef as m, useLayoutEffect as U, useEffect as j, memo as Vt, useReducer as Jt, useId as Qt, useImperativeHandle as te } from "react";
import { createPortal as ee } from "react-dom";
import { u as ne } from "./chunks/use-reduced-motion-D6botKIT.js";
import { IconTrash as se, IconArchive as re, IconCheck as oe, IconAlertCircle as ie, IconLoader2 as ae } from "@tabler/icons-react";
import { usePuiPortalProps as ce } from "./theme.js";
/* empty css                               */
const le = ({ size: t = 16 }) => /* @__PURE__ */ l(re, { size: t, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), ue = ({ size: t = 16 }) => /* @__PURE__ */ l(se, { size: t, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), de = () => /* @__PURE__ */ l(oe, { size: 16, "aria-hidden": "true" }), he = () => /* @__PURE__ */ l(ie, { size: 16, "aria-hidden": "true" }), fe = ({ className: t }) => /* @__PURE__ */ l(ae, { size: 16, className: t, "aria-hidden": "true" }), St = { type: "spring", stiffness: 330, damping: 37 }, z = { type: "spring", stiffness: 330, damping: 37 }, V = { type: "spring", stiffness: 650, damping: 50 };
function dt(t, e, n, s) {
  const r = (i, a, o) => 3 * i * o * (1 - o) ** 2 + 3 * a * o * o * (1 - o) + o ** 3;
  return (i) => {
    if (i <= 0) return 0;
    if (i >= 1) return 1;
    let a = 0, o = 1;
    for (let d = 0; d < 24; d++) {
      const f = (a + o) / 2;
      r(t, n, f) < i ? a = f : o = f;
    }
    return r(e, s, (a + o) / 2);
  };
}
const pe = dt(0.16, 1, 0.3, 1), me = dt(0.7, 0, 0.84, 0), ye = dt(0.22, 1, 0.36, 1), wt = dt(0, 0, 0.58, 1), ge = (t) => t, B = (t, e, n = 0) => ({ type: "tween", duration: t, ease: e, delay: n }), Et = (t = 0) => B(0.2, wt, t), ve = 1 / 1e3;
class _e {
  constructor(e) {
    this.x = e, this.target = e;
  }
  x;
  v = 0;
  target;
  run = null;
  /** Advances to `now`; returns true while still moving. */
  step(e) {
    const n = this.run;
    if (!n) return !1;
    const s = n.transition, r = (s.delay ?? 0) * 1e3;
    if (e < n.startAt + r)
      return n.lastTime = e, !0;
    if (s.type === "tween") {
      const f = Math.min(1, (e - n.startAt - r) / (s.duration * 1e3)), y = n.from + (this.target - n.from) * s.ease(f), b = Math.max(1e-3, (e - n.lastTime) / 1e3);
      return this.v = (y - this.x) / b, this.x = y, n.lastTime = e, f >= 1 ? this.finish() : !0;
    }
    const i = Math.max(n.lastTime, n.startAt + r);
    let a = Math.min(0.064, (e - i) / 1e3);
    for (n.lastTime = e; a > 1e-9; ) {
      const f = Math.min(ve, a);
      this.v += (-s.stiffness * (this.x - this.target) - s.damping * this.v) * f, this.x += this.v * f, a -= f;
    }
    const o = Math.max(Math.abs(this.target - n.from), 1e-3), d = Math.max(1e-4, o * 5e-4);
    return Math.abs(this.x - this.target) < d && Math.abs(this.v) < d * 20 ? this.finish() : !0;
  }
  finish() {
    const e = this.run;
    return this.x = this.target, this.v = 0, this.run = null, e?.done(!0), !1;
  }
  start(e, n, s, r) {
    if (this.run?.done(!1), this.target = e, n.type === "spring" && n.velocity && (this.v += n.velocity), n.type === "tween" && n.duration <= 0) {
      this.x = e, this.v = 0, this.run = null, r(!0);
      return;
    }
    this.run = { transition: n, startAt: s, from: this.x, lastTime: s, done: r };
  }
  jump(e) {
    this.run?.done(!1), this.run = null, this.x = this.target = e, this.v = 0;
  }
}
const st = /* @__PURE__ */ new Set();
let ut = 0;
function Pt(t) {
  ut = 0;
  for (const e of [...st]) e.tick(t) || st.delete(e);
  st.size && (ut = requestAnimationFrame(Pt));
}
function be(t) {
  st.add(t), ut || (ut = requestAnimationFrame(Pt));
}
class Z {
  constructor(e, n) {
    this.render = n, this.tracks = Object.fromEntries(Object.entries(e).map(([s, r]) => [s, new _e(r)]));
  }
  render;
  tracks;
  get(e) {
    return this.tracks[e].x;
  }
  values() {
    return Object.fromEntries(Object.entries(this.tracks).map(([e, n]) => [e, n.x]));
  }
  /** Jumps to values with no motion and renders once. */
  set(e) {
    for (const [n, s] of Object.entries(e)) this.tracks[n].jump(s);
    this.render(this.values());
  }
  /** Animates to values; resolves true when every value arrives, false when any was retargeted first. */
  to(e, n) {
    const s = performance.now(), r = Object.entries(e);
    return r.length ? new Promise((i) => {
      let a = r.length, o = !0;
      for (const [d, f] of r) {
        const y = "type" in n ? n : n[d];
        if (!y) {
          this.tracks[d].jump(f), --a === 0 && i(o);
          continue;
        }
        this.tracks[d].start(f, y, s, (b) => {
          o &&= b, --a === 0 && i(o);
        });
      }
      be(this), a === 0 && this.render(this.values());
    }) : Promise.resolve(!0);
  }
  stop() {
    for (const e of Object.values(this.tracks))
      e.run?.done(!1), e.run = null, e.v = 0, e.target = e.x;
    st.delete(this);
  }
  /** @internal Steps every track; returns true while any is moving. */
  tick(e) {
    let n = !1;
    for (const s of Object.values(this.tracks)) s.step(e) && (n = !0);
    return this.render(this.values()), n;
  }
}
const xe = (t) => `blur(${Math.max(0, Math.round(t * 1e3) / 1e3)}px)`, we = "_root_l6ml8_1", Ee = "_toastLayer_l6ml8_2", ke = "_list_l6ml8_21", Te = "_row_l6ml8_28", Ne = "_rowInner_l6ml8_33", Me = "_flash_l6ml8_38", Se = "_spin_l6ml8_49", Le = "_item_l6ml8_80", Ae = "_actions_l6ml8_102", Fe = "_meta_l6ml8_108", Ie = "_rowAction_l6ml8_112", $e = "_undo_l6ml8_117", Oe = "_leading_l6ml8_127", Re = "_body_l6ml8_134", De = "_title_l6ml8_140", Ce = "_description_l6ml8_141", Pe = "_trailing_l6ml8_156", je = "_empty_l6ml8_243", Ue = "_toastShell_l6ml8_265", He = "_toast_l6ml8_2", Ye = "_lead_l6ml8_127", qe = "_leadFace_l6ml8_297", Ge = "_countdown_l6ml8_327", ze = "_ring_l6ml8_335", Be = "_ringTrack_l6ml8_344", Ze = "_ringFill_l6ml8_345", Xe = "_seconds_l6ml8_359", Ke = "_roll_l6ml8_367", We = "_rollDigit_l6ml8_373", Ve = "_message_l6ml8_377", Je = "_messageFace_l6ml8_385", Qe = "_kbd_l6ml8_426", tn = "_srOnly_l6ml8_449", h = {
  root: we,
  toastLayer: Ee,
  list: ke,
  row: Te,
  rowInner: Ne,
  flash: Me,
  spin: Se,
  item: Le,
  actions: Ae,
  meta: Fe,
  rowAction: Ie,
  undo: $e,
  leading: Oe,
  body: Re,
  title: De,
  description: Ce,
  trailing: Pe,
  empty: je,
  toastShell: Ue,
  toast: He,
  lead: Ye,
  leadFace: qe,
  countdown: Ge,
  ring: ze,
  ringTrack: Be,
  ringFill: Ze,
  seconds: Xe,
  roll: Ke,
  rollDigit: We,
  message: Ve,
  messageFace: Je,
  kbd: Qe,
  srOnly: tn
}, N = { opacity: 1, blur: 0, x: 0, y: 0, scale: 1, rotate: 0 }, nt = (t) => String(Math.round(t * 1e5) / 1e5);
function rt(t, e, n, s = "px") {
  n.includes("opacity") && (t.style.opacity = nt(e.opacity)), n.includes("blur") && (e.blur > 0 || t.style.filter) && (t.style.filter = xe(e.blur));
  const r = [];
  n.includes("x") && Math.abs(e.x) > 1e-4 && r.push(`translateX(${nt(e.x)}px)`), n.includes("y") && Math.abs(e.y) > 1e-4 && r.push(`translateY(${nt(e.y)}${s})`), n.includes("scale") && Math.abs(e.scale - 1) > 1e-6 && r.push(`scale(${nt(e.scale)})`), n.includes("rotate") && Math.abs(e.rotate) > 1e-4 && r.push(`rotate(${nt(e.rotate)}deg)`), n.some((a) => a === "x" || a === "y" || a === "scale" || a === "rotate") && (t.style.transform = r.length ? r.join(" ") : "none");
  const i = r.length > 0 || n.includes("opacity") && e.opacity < 1 || n.includes("blur") && e.blur > 0;
  t.style.willChange = i ? "transform, opacity" : "";
}
function bt(t, e) {
  const [n, s] = G(() => ({ key: t, seq: 1, layers: [{ id: 0, key: t, value: e, leaving: !1, appear: !1 }] }));
  let r = n;
  n.key !== t && (r = {
    key: t,
    seq: n.seq + 1,
    layers: [...n.layers.map((o) => o.leaving ? o : { ...o, leaving: !0 }), { id: n.seq, key: t, value: e, leaving: !1, appear: !0 }]
  }, s(r));
  const i = r.layers.map((o) => o.leaving ? o : { ...o, value: e }), a = ot((o) => s((d) => ({ ...d, layers: d.layers.filter((f) => f.id !== o) })), []);
  return [i, a];
}
function xt({ className: t, attrs: e, children: n, leaving: s, ...r }) {
  const i = m(null);
  return jt(i, { leaving: s, ...r }), /* @__PURE__ */ l("span", { ref: i, className: t, "aria-hidden": s || void 0, ...e, children: n });
}
function jt(t, { appear: e, leaving: n, from: s, exit: r, keys: i, transition: a = V, unit: o, reduced: d, onExited: f }) {
  const y = m(null), b = m(f);
  b.current = f;
  const M = { opacity: a, x: a, y: a, scale: a, rotate: a, blur: Et() };
  U(() => {
    const x = t.current, E = new Z({ ...N, ...e && !d ? s : {} }, (g) => rt(x, g, i, o));
    return y.current = E, E.set({}), e && !d && E.to(N, M), () => E.stop();
  }, []);
  const R = m(n);
  U(() => {
    const x = y.current;
    if (!(!x || R.current === n)) {
      if (R.current = n, !n) {
        (x.get("opacity") !== 1 || x.get("scale") !== 1) && x.to(N, M);
        return;
      }
      if (d) {
        b.current();
        return;
      }
      x.to({ ...N, ...r }, M).then((E) => E && b.current());
    }
  }, [n]);
}
function kt(t) {
  const [e, n] = G(t);
  t && !e && n(!0);
  const s = ot(() => n(!1), []);
  return [t || e, s];
}
const en = ["opacity", "blur", "y"];
function Ut({ digit: t, reduced: e }) {
  const [n, s] = bt(t, t);
  return /* @__PURE__ */ l("span", { className: h.roll, children: n.map((r) => /* @__PURE__ */ l(
    xt,
    {
      className: h.rollDigit,
      appear: r.appear,
      leaving: r.leaving,
      from: { y: 80, opacity: 0, blur: 2 },
      exit: { y: -80, opacity: 0, blur: 2 },
      keys: en,
      unit: "%",
      reduced: e,
      onExited: () => s(r.id),
      children: r.value
    },
    r.id
  )) });
}
function Lt({ value: t, reduced: e }) {
  const n = String(t).split("");
  return /* @__PURE__ */ l(Ct, { children: n.map((s, r) => /* @__PURE__ */ l(Ut, { digit: s, reduced: e }, n.length - r)) });
}
const At = (t) => "text" in t ? t.text : `${t.count}${t.after}`, nn = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function Ht(t, e, n) {
  return t === 1 ? { shape: `one:${e[0]} ${n}`, text: `${nn(e[0])} ${n}` } : { shape: `many:${e[1]} ${n}`, count: t, after: ` ${e[1]} ${n}` };
}
function Yt(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const s of Object.keys(e)) n.set(s, 0);
  for (const s of t) n.set(s.kind, (n.get(s.kind) ?? 0) + 1);
  return [...n].filter(([, s]) => s > 0);
}
function sn(t, e, n) {
  const s = Yt(t, e);
  if (s.length === 1) {
    const [i, a] = s[0];
    return Ht(a, n, e[i]?.done ?? i);
  }
  const r = s.map(([i, a]) => `${a} ${e[i]?.done ?? i}`).join(", ");
  return { shape: `mixed:${r}`, text: r };
}
const rn = (t, e) => Ht(t, e, "restored");
function on(t, e, n) {
  const s = Yt(t, e).map(([i]) => (e[i]?.label ?? i).toLowerCase()), r = t.length === 1 ? n[0] : `${t.length} ${n[1]}`;
  return `Couldn't ${s.join(" or ")} ${r}`;
}
const an = "Couldn't undo, try again", cn = "Restoring", qt = () => typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent), ln = (t) => t ? `Press ${qt() ? "Command" : "Control"} Z or the Undo button to undo.` : "Press the Undo button to undo.";
function un(t) {
  return t instanceof HTMLElement ? t.isContentEditable || t instanceof HTMLTextAreaElement ? !0 : t instanceof HTMLInputElement ? !["button", "checkbox", "radio", "range", "submit", "reset", "color", "file", "image"].includes(t.type) : !1 : !1;
}
function dn(t) {
  const e = m(t.view);
  t.view && (e.current = t.view);
  const [n, s] = kt(t.view !== null);
  return !n || !e.current ? null : /* @__PURE__ */ l(bn, { ...t, view: e.current, leaving: t.view === null, onGone: s });
}
class hn {
  constructor(e, n, s) {
    this.duration = e, this.expire = s, this.value = new Z({ v: 1 }, ({ v: r }) => n(r));
  }
  duration;
  expire;
  value;
  active = !1;
  paused = !1;
  get running() {
    return this.active;
  }
  /** Starts from full, or springs back to full when already running. */
  start(e) {
    const n = this.active;
    if (this.active = !0, !e || !n) {
      this.value.set({ v: 1 }), this.drain();
      return;
    }
    this.value.to({ v: 1 }, z).then((s) => s && this.drain());
  }
  stop() {
    this.active = !1, this.value.stop();
  }
  setPaused(e) {
    e !== this.paused && (this.paused = e, this.active && (e ? this.value.stop() : this.drain()));
  }
  drain() {
    if (!this.active || this.paused) return;
    const e = this.value.get("v");
    this.value.to({ v: 0 }, B(e * this.duration / 1e3, ge)).then((n) => {
      !n || !this.active || (this.active = !1, this.expire());
    });
  }
}
function fn() {
  const [t, e] = G(() => typeof document < "u" && document.hidden);
  return j(() => {
    const n = () => e(document.hidden);
    return document.addEventListener("visibilitychange", n), () => document.removeEventListener("visibilitychange", n);
  }, []), t;
}
const pn = ["opacity", "blur", "y", "scale"], mn = { opacity: 0, blur: 4, y: 18, scale: 0.94 }, yn = { opacity: 0, blur: 2, y: 12, scale: 0.96 }, Ft = { opacity: z, y: z, scale: z, blur: Et() }, gt = B(0.15, wt), gn = ["opacity", "blur", "y"], vn = ["opacity", "scale", "rotate"], _n = ["opacity", "scale", "blur"], It = (t, e) => Math.max(1, Math.ceil(t * e / 1e3 - 1e-6));
function bn({ view: t, leaving: e, onGone: n, run: s, counting: r, duration: i, pauseOnHover: a, reduced: o, liveId: d, kbd: f, undoRef: y, onUndo: b, onExpire: M, onEscape: R }) {
  const x = m(null), E = m(null), g = m(null), S = m(null), A = m(null), F = m(!1), [L, v] = G(() => It(1, i)), H = m(L), _ = m(M);
  _.current = M;
  const k = m(null);
  k.current || (k.current = new hn(
    i,
    (c) => {
      g.current?.setAttribute("stroke-dasharray", `${c} 1`);
      const w = It(c, i);
      w !== H.current && (H.current = w, v(w));
    },
    () => _.current()
  )), U(() => {
    const c = x.current, w = new Z({ ...N, ...o ? { opacity: 0 } : mn }, (C) => rt(c, C, pn));
    S.current = w, w.set({}), w.to(N, o ? gt : Ft);
    const tt = E.current;
    return A.current = new Z({ ...N }, (C) => rt(tt, C, ["scale"])), A.current.set({}), F.current = !0, () => {
      w.stop(), A.current?.stop(), k.current?.stop();
    };
  }, []);
  const Y = m(e);
  U(() => {
    const c = S.current;
    !c || Y.current === e || (Y.current = e, e ? (k.current?.stop(), c.to(o ? { opacity: 0 } : yn, o ? gt : B(0.15, me)).then((w) => w && n())) : c.to(N, o ? gt : Ft));
  }, [e, o, n]), j(() => {
    const c = k.current;
    if (!r || e) {
      c.stop();
      return;
    }
    const w = c.running;
    c.start(!o), w && !o && A.current?.to({ scale: 1 }, { ...V, velocity: 0.9 });
  }, [s, r, e, o]);
  const [ht, X] = G(!1), [it, D] = G(!1), ft = fn(), J = a && (ht || it) || ft;
  j(() => k.current.setPaused(J), [J]);
  const [at, K] = bt(t.lead, t.lead), [Q, pt] = bt(t.message.shape, t.message), [W, ct] = kt(t.undoable && !e);
  return j(() => {
    D(!!E.current?.contains(document.activeElement));
  }, [W, t.phase]), /* @__PURE__ */ l("div", { ref: x, className: h.toastShell, children: /* @__PURE__ */ O(
    "div",
    {
      ref: E,
      className: h.toast,
      "data-phase": t.phase,
      role: "group",
      "aria-label": "Undo",
      "aria-describedby": d,
      onPointerEnter: (c) => c.pointerType === "mouse" && X(!0),
      onPointerLeave: () => X(!1),
      onFocus: () => D(!0),
      onBlur: (c) => !c.currentTarget.contains(c.relatedTarget) && D(!1),
      onKeyDown: (c) => {
        c.key === "Escape" && (c.preventDefault(), R());
      },
      children: [
        /* @__PURE__ */ l("span", { className: h.lead, "aria-hidden": "true", children: at.map((c) => /* @__PURE__ */ l(
          xt,
          {
            className: h.leadFace,
            attrs: { "data-lead": c.value },
            appear: c.appear,
            leaving: c.leaving,
            from: { opacity: 0, scale: 0.5, rotate: c.value === "done" ? -45 : 0 },
            exit: { opacity: 0, scale: 0.5 },
            keys: vn,
            reduced: o,
            onExited: () => K(c.id),
            children: c.value === "ring" ? /* @__PURE__ */ O("span", { className: h.countdown, children: [
              /* @__PURE__ */ O("svg", { viewBox: "0 0 24 24", className: h.ring, children: [
                /* @__PURE__ */ l("circle", { cx: "12", cy: "12", r: "10", className: h.ringTrack }),
                /* @__PURE__ */ l("circle", { ref: c.leaving ? void 0 : g, cx: "12", cy: "12", r: "10", className: h.ringFill, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" })
              ] }),
              /* @__PURE__ */ l("span", { className: h.seconds, children: L > 9 ? /* @__PURE__ */ l(Lt, { value: L, reduced: o }) : /* @__PURE__ */ l(Ut, { digit: String(L), reduced: o }) })
            ] }) : c.value === "done" ? /* @__PURE__ */ l(de, {}) : c.value === "alert" ? /* @__PURE__ */ l(he, {}) : /* @__PURE__ */ l(fe, { className: h.spin })
          },
          c.id
        )) }),
        /* @__PURE__ */ l("span", { className: h.message, children: Q.map((c) => /* @__PURE__ */ l(
          xt,
          {
            className: h.messageFace,
            appear: c.appear,
            leaving: c.leaving,
            from: { opacity: 0, blur: 2, y: 8 },
            exit: { opacity: 0, blur: 2, y: -8 },
            keys: gn,
            reduced: o,
            onExited: () => pt(c.id),
            children: "text" in c.value ? c.value.text : /* @__PURE__ */ O(Ct, { children: [
              /* @__PURE__ */ l(Lt, { value: c.value.count, reduced: o }),
              c.value.after
            ] })
          },
          c.id
        )) }),
        W && /* @__PURE__ */ l(xn, { buttonRef: y, appear: F.current, leaving: !t.undoable || e, reduced: o, kbd: f, onClick: b, onGone: ct })
      ]
    }
  ) });
}
function xn({ buttonRef: t, appear: e, leaving: n, reduced: s, kbd: r, onClick: i, onGone: a }) {
  const o = m(null);
  return jt(o, { appear: e, leaving: n, from: { opacity: 0, scale: 0.9, blur: 2 }, exit: { opacity: 0, scale: 0.9, blur: 2 }, keys: _n, reduced: s, onExited: a }), /* @__PURE__ */ O(
    "button",
    {
      ref: (d) => {
        o.current = d, n ? t.current === d && (t.current = null) : t.current = d;
      },
      type: "button",
      className: h.undo,
      "aria-keyshortcuts": "Meta+Z Control+Z",
      tabIndex: n ? -1 : 0,
      onClick: i,
      children: [
        "Undo",
        r && /* @__PURE__ */ l("kbd", { className: h.kbd, "aria-hidden": "true", children: r })
      ]
    }
  );
}
const wn = {
  archive: { label: "Archive", done: "archived", icon: /* @__PURE__ */ l(le, {}) },
  delete: { label: "Delete", done: "deleted", icon: /* @__PURE__ */ l(ue, {}) }
}, En = ["item", "items"], kn = 2e3, Tn = 4e3, Nn = 0.035, $t = 0.06;
function Gt(t, e) {
  const n = new Map(t);
  for (const s of e) n.delete(s);
  return n;
}
function Ot(t, e, n) {
  const s = new Map(t.restored);
  return [...e].sort((r, i) => r.index - i.index).forEach((r, i) => s.set(r.key, { at: n, order: i })), { folded: Gt(t.folded, e.map((r) => r.key)), restored: s };
}
function Mn(t, e) {
  switch (e.type) {
    case "remove": {
      const n = new Map(t.folded).set(e.entry.key, e.entry.kind), s = t.toast.phase === "restoring";
      return { ...t, folded: n, batch: [...t.batch, e.entry], toast: s ? t.toast : { phase: "pending", undoFailed: !1 }, run: s ? t.run : t.run + 1 };
    }
    case "restoring":
      return { ...t, toast: { phase: "restoring" } };
    case "restore": {
      const n = new Set(e.entries.map((a) => a.key)), s = t.batch.filter((a) => !n.has(a.key)), r = t.token + 1, i = s.length ? { phase: "pending", undoFailed: !1 } : { phase: "restored", count: e.entries.length, token: r };
      return { ...t, ...Ot(t, e.entries, e.at), batch: s, toast: i, run: s.length ? t.run + 1 : t.run, token: r };
    }
    case "undoFailed":
      return { ...t, toast: { phase: "pending", undoFailed: !0 }, run: t.run + 1 };
    case "commit":
      return { ...t, batch: [], toast: { phase: "idle" } };
    case "committed":
      return { ...t, folded: Gt(t.folded, e.keys) };
    case "commitFailed": {
      const n = t.token + 1, s = t.toast.phase === "pending" || t.toast.phase === "restoring";
      return { ...t, ...Ot(t, e.entries, e.at), toast: s ? t.toast : { phase: "error", text: e.text, token: n }, token: n };
    }
    case "hide":
      return "token" in t.toast && t.toast.token === e.token ? { ...t, toast: { phase: "idle" } } : t;
  }
}
const Sn = ["opacity", "blur", "x", "scale"], Rt = { opacity: 0, blur: 2, x: 28, scale: 0.985 }, lt = (t) => parseFloat(getComputedStyle(t).height) || t.offsetHeight;
function vt(t) {
  return t ? [...t.querySelectorAll('[tabindex]:not([tabindex="-1"]), button:not([disabled]), a[href], input:not([disabled]), select, textarea')] : [];
}
function Ln({ item: t, rowKey: e, folded: n, restoredAt: s, openDelay: r, appear: i, reduced: a, renderItem: o, onRemove: d, register: f }) {
  const y = m(null), b = m(null), M = m(null), R = m(null);
  U(() => {
    const g = y.current, S = b.current, A = () => {
      g.style.height = "auto";
    }, F = new Z({ h: n || i ? 0 : lt(S) }, ({ h: v }) => {
      g.style.height = `${v}px`;
    }), L = new Z({ ...N, ...n ? Rt : i && !a ? { opacity: 0, x: 28 } : {} }, (v) => rt(S, v, Sn));
    return M.current = F, R.current = L, L.set({}), n ? F.set({}) : i && !a ? (F.set({}), F.to({ h: lt(S) }, z).then((v) => v && A()), L.to(N, { ...V, delay: $t })) : A(), () => {
      F.stop(), L.stop();
    };
  }, []);
  const x = m({ folded: n, restoredAt: s });
  U(() => {
    if (x.current.folded === n && x.current.restoredAt === s) return;
    x.current = { folded: n, restoredAt: s };
    const g = M.current, S = R.current, A = y.current;
    if (A.style.height === "auto" && g.set({ h: lt(A) }), n) {
      if (a) {
        g.set({ h: 0 }), S.set({ opacity: 0 });
        return;
      }
      S.to(Rt, B(0.15, pe)), g.to({ h: 0 }, { ...St, delay: 0.05 });
      return;
    }
    const F = lt(b.current), L = (H) => {
      H && (A.style.height = "auto");
    };
    if (a) {
      g.set({ h: F }), S.set(N), L(!0);
      return;
    }
    const v = r + $t;
    g.to({ h: F }, { ...St, delay: r }).then(L), S.to(N, { opacity: { ...V, delay: v }, x: { ...V, delay: v }, scale: { ...V, delay: v }, blur: Et(v) });
  }, [n, s]);
  const E = ot((g) => d(e, g), [d, e]);
  return /* @__PURE__ */ l(
    "li",
    {
      ref: (g) => {
        y.current = g, f(e, g);
      },
      "data-key": e,
      className: h.row,
      "aria-hidden": n || void 0,
      inert: n,
      children: /* @__PURE__ */ O("div", { ref: b, className: h.rowInner, children: [
        s !== void 0 && /* @__PURE__ */ l("span", { className: h.flash, "aria-hidden": "true" }, s),
        o(t, { remove: E, removed: n, restoredAt: s })
      ] })
    }
  );
}
const An = Vt(Ln);
function Fn({ show: t, appear: e, reduced: n, children: s }) {
  const [r, i] = kt(t);
  return r ? /* @__PURE__ */ l(In, { leaving: !t, appear: e, reduced: n, onGone: i, children: s }) : null;
}
function In({ leaving: t, appear: e, reduced: n, onGone: s, children: r }) {
  const i = m(null), a = m(null);
  U(() => {
    const d = i.current, f = new Z({ ...N, ...e ? { opacity: 0, y: n ? 0 : 6 } : {} }, (y) => rt(d, y, ["opacity", "y"]));
    return a.current = f, f.set({}), e && f.to(N, { ...z, delay: 0.18 }), () => f.stop();
  }, []);
  const o = m(t);
  return U(() => {
    const d = a.current;
    o.current !== t && (o.current = t, t ? d.to({ opacity: 0 }, B(0.1, wt)).then((f) => f && s()) : d.to(N, { opacity: B(0.3, ye), y: z }));
  }, [t, s]), /* @__PURE__ */ l("div", { ref: i, className: h.empty, "aria-hidden": t || void 0, children: r });
}
function _t(t) {
  const e = m(t);
  return U(() => {
    e.current = t;
  }), ot((...n) => e.current(...n), []);
}
const Dt = (t) => !!t && typeof t.then == "function";
function Yn({
  getKey: t,
  renderItem: e,
  label: n,
  items: s,
  defaultItems: r,
  onItemsChange: i,
  actions: a = wn,
  noun: o = En,
  duration: d = 6e3,
  onRemove: f,
  onUndo: y,
  onCommit: b,
  undoShortcut: M = !0,
  pauseOnHover: R = !0,
  empty: x,
  toastPlacement: E = "container",
  ref: g,
  className: S,
  style: A
}) {
  const [F, L] = G(r ?? []), v = s ?? F, H = m(v);
  H.current = v;
  const [_, k] = Jt(Mn, void 0, () => ({ folded: /* @__PURE__ */ new Map(), batch: [], restored: /* @__PURE__ */ new Map(), toast: { phase: "idle" }, run: 0, token: 0 })), Y = m(_);
  Y.current = _;
  const ht = ce(), X = ne(), it = Qt(), D = m(/* @__PURE__ */ new Map()), ft = ot((u, p) => {
    p ? D.current.set(u, p) : D.current.delete(u);
  }, []), J = m(null), at = m(null), K = m(null), Q = m(!0);
  j(() => {
    Q.current = !1;
  }, []);
  const pt = Object.keys(a), W = _t((u, p) => {
    const T = Y.current;
    if (T.folded.has(u)) return;
    const I = H.current, $ = I.findIndex((yt) => t(yt) === u);
    if ($ < 0) return;
    const et = { key: u, item: I[$], index: $, kind: p && p in a ? p : pt[0] }, q = D.current.get(u), mt = document.activeElement;
    if (q && mt && q.contains(mt)) {
      const yt = Math.max(0, vt(q).indexOf(mt)), Nt = I.map(t).filter((P) => P !== u && !T.folded.has(P)), Xt = I.slice($ + 1).map(t).find((P) => Nt.includes(P)), Kt = I.slice(0, $).map(t).reverse().find((P) => Nt.includes(P)), Mt = Xt ?? Kt;
      if (Mt) {
        const P = vt(D.current.get(Mt));
        P[Math.min(yt, P.length - 1)]?.focus();
      } else
        K.current = { to: "undo" };
    }
    k({ type: "remove", entry: et }), f?.([et]);
  }), ct = (u, p) => {
    k({ type: "restore", entries: u, at: performance.now() });
    const T = [...u].sort((I, $) => I.index - $.index)[0];
    p && T && (K.current = { to: "row", key: T.key });
  }, c = _t(() => {
    const u = Y.current;
    if (u.toast.phase !== "pending" || !u.batch.length) return;
    const p = [...u.batch], T = !!at.current?.contains(document.activeElement), I = y?.(p);
    if (!Dt(I)) {
      ct(p, T);
      return;
    }
    k({ type: "restoring" }), I.then(
      () => ct(p, T),
      () => k({ type: "undoFailed" })
    );
  }), w = _t(() => {
    const u = Y.current;
    if (!u.batch.length || u.toast.phase === "restoring") return;
    const p = [...u.batch];
    k({ type: "commit" });
    const T = () => {
      const $ = new Set(p.map((q) => q.key)), et = H.current.filter((q) => !$.has(t(q)));
      s === void 0 && L(et), i?.(et), k({ type: "committed", keys: [...$] });
    }, I = b?.(p);
    if (!Dt(I)) {
      T();
      return;
    }
    I.then(T, () => k({ type: "commitFailed", entries: p, text: on(p, a, o), at: performance.now() }));
  });
  te(g, () => ({ remove: (u, p) => W(u, p), undo: c, commit: w }), [W, c, w]), j(() => {
    if (!M) return;
    const u = (p) => {
      p.defaultPrevented || !Wt(p, "z") || un(p.target) || Y.current.toast.phase !== "pending" || (p.preventDefault(), c());
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [M, c]);
  const tt = "token" in _.toast ? _.toast.token : null;
  j(() => {
    if (tt === null) return;
    const u = setTimeout(() => k({ type: "hide", token: tt }), _.toast.phase === "error" ? Tn : kn);
    return () => clearTimeout(u);
  }, [tt, _.toast.phase]), j(() => {
    const u = K.current;
    u && (K.current = null, u.to === "undo" ? J.current?.focus() : vt(D.current.get(u.key))[0]?.focus());
  }), j(() => {
    const u = new Set(v.map(t)), p = [..._.folded.keys()].filter((T) => !u.has(T));
    p.length && k({ type: "committed", keys: p });
  }, [v, t, _.folded]);
  const C = $n(_, a, o), zt = _.toast.phase === "pending" && !_.toast.undoFailed && C ? `${At(C.message)}. ${ln(M)}` : C ? At(C.message) : "", Bt = M ? qt() ? "⌘Z" : "Ctrl Z" : null, Zt = v.filter((u) => !_.folded.has(t(u))).length, Tt = /* @__PURE__ */ l("div", { ...E === "viewport" && ht, ref: at, className: h.toastLayer, "data-placement": E, children: /* @__PURE__ */ l(
    dn,
    {
      view: C,
      run: _.run,
      counting: _.toast.phase === "pending",
      duration: d,
      pauseOnHover: R,
      reduced: X,
      liveId: it,
      kbd: Bt,
      undoRef: J,
      onUndo: c,
      onExpire: w,
      onEscape: w
    }
  ) });
  return /* @__PURE__ */ O("div", { className: S ? `${h.root} ${S}` : h.root, style: A, children: [
    /* @__PURE__ */ l("ul", { className: h.list, "aria-label": n, children: v.map((u) => {
      const p = t(u), T = _.restored.get(p);
      return /* @__PURE__ */ l(
        An,
        {
          item: u,
          rowKey: p,
          folded: _.folded.has(p),
          restoredAt: T?.at,
          openDelay: (T?.order ?? 0) * Nn,
          appear: !Q.current,
          reduced: X,
          renderItem: e,
          onRemove: W,
          register: ft
        },
        p
      );
    }) }),
    x !== void 0 && /* @__PURE__ */ l(Fn, { show: Zt === 0, appear: !Q.current, reduced: X, children: x }),
    /* @__PURE__ */ l("div", { id: it, className: h.srOnly, role: "status", "aria-live": "polite", "aria-atomic": "true", children: zt }),
    E === "viewport" && typeof document < "u" ? ee(Tt, document.body) : Tt
  ] });
}
function $n(t, e, n) {
  const s = t.toast;
  switch (s.phase) {
    case "idle":
      return null;
    case "pending":
      return { phase: "pending", lead: "ring", undoable: !0, message: s.undoFailed ? { shape: "undo-failed", text: an } : sn(t.batch, e, n) };
    case "restoring":
      return { phase: "restoring", lead: "spinner", undoable: !1, message: { shape: "restoring", text: cn } };
    case "restored":
      return { phase: "restored", lead: "done", undoable: !1, message: rn(s.count, n) };
    case "error":
      return { phase: "error", lead: "alert", undoable: !1, message: { shape: `error:${s.text}`, text: s.text } };
  }
}
function qn({ title: t, leading: e, description: n, meta: s, actions: r, shortcuts: i, label: a, unread: o, className: d }) {
  const f = (y) => {
    if (!i || y.target !== y.currentTarget || y.metaKey || y.ctrlKey || y.altKey) return;
    const b = i[y.key] ?? i[y.key.toLowerCase()];
    b && (y.preventDefault(), b());
  };
  return /* @__PURE__ */ O("div", { className: d ? `${h.item} ${d}` : h.item, "data-unread": o || void 0, tabIndex: 0, "aria-label": a, onKeyDown: f, children: [
    e !== void 0 && /* @__PURE__ */ l("span", { className: h.leading, children: e }),
    /* @__PURE__ */ O("span", { className: h.body, children: [
      /* @__PURE__ */ l("span", { className: h.title, children: t }),
      n !== void 0 && /* @__PURE__ */ l("span", { className: h.description, children: n })
    ] }),
    (s !== void 0 || r !== void 0) && /* @__PURE__ */ O("span", { className: h.trailing, children: [
      s !== void 0 && /* @__PURE__ */ l("span", { className: h.meta, children: s }),
      r !== void 0 && /* @__PURE__ */ l("span", { className: h.actions, children: r })
    ] })
  ] });
}
function Gn({ label: t, icon: e, onClick: n }) {
  return /* @__PURE__ */ l(
    "button",
    {
      type: "button",
      className: h.rowAction,
      "aria-label": t,
      title: t,
      onClick: (s) => {
        s.stopPropagation(), n();
      },
      children: e
    }
  );
}
export {
  Yn as UndoToast,
  qn as UndoToastRow,
  Gn as UndoToastRowAction
};
