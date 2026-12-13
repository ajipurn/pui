import "./undo-toast.css";
import "./pui-foundation.css";
import { jsxs as $, jsx as a, Fragment as Dt } from "react/jsx-runtime";
import { c as Kt } from "./chunks/keyboard-CWo-RCLL.js";
import { useState as G, useCallback as ot, useRef as m, useLayoutEffect as P, useEffect as C, memo as Jt, useReducer as Qt, useId as te, useImperativeHandle as ee } from "react";
import { createPortal as ne } from "react-dom";
import { u as se } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as re } from "./theme.js";
/* empty css                               */
function at({ size: t, strokeWidth: e = 1.75, name: n, children: s, ...r }) {
  return /* @__PURE__ */ a(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: t,
      height: t,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: e,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `lucide lucide-${n}`,
      "aria-hidden": "true",
      ...r,
      children: s
    }
  );
}
const oe = ({ size: t = 16 }) => /* @__PURE__ */ $(at, { size: t, name: "archive", children: [
  /* @__PURE__ */ a("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ a("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ a("path", { d: "M10 12h4" })
] }), ae = ({ size: t = 16 }) => /* @__PURE__ */ $(at, { size: t, name: "trash lucide-trash-2", children: [
  /* @__PURE__ */ a("path", { d: "M10 11v6" }),
  /* @__PURE__ */ a("path", { d: "M14 11v6" }),
  /* @__PURE__ */ a("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
  /* @__PURE__ */ a("path", { d: "M3 6h18" }),
  /* @__PURE__ */ a("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), ie = () => /* @__PURE__ */ a(at, { size: 16, strokeWidth: 2, name: "check", children: /* @__PURE__ */ a("path", { d: "M20 6 9 17l-5-5" }) }), ce = () => /* @__PURE__ */ $(at, { size: 16, strokeWidth: 2, name: "circle-alert", children: [
  /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ a("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ a("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), le = ({ className: t }) => /* @__PURE__ */ a(at, { size: 16, strokeWidth: 2, name: "loader-circle", className: `lucide lucide-loader-circle${t ? ` ${t}` : ""}`, children: /* @__PURE__ */ a("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), St = { type: "spring", stiffness: 330, damping: 37 }, B = { type: "spring", stiffness: 330, damping: 37 }, K = { type: "spring", stiffness: 650, damping: 50 };
function ht(t, e, n, s) {
  const r = (i, c, o) => 3 * i * o * (1 - o) ** 2 + 3 * c * o * o * (1 - o) + o ** 3;
  return (i) => {
    if (i <= 0) return 0;
    if (i >= 1) return 1;
    let c = 0, o = 1;
    for (let d = 0; d < 24; d++) {
      const f = (c + o) / 2;
      r(t, n, f) < i ? c = f : o = f;
    }
    return r(e, s, (c + o) / 2);
  };
}
const ue = ht(0.16, 1, 0.3, 1), de = ht(0.7, 0, 0.84, 0), he = ht(0.22, 1, 0.36, 1), kt = ht(0, 0, 0.58, 1), fe = (t) => t, z = (t, e, n = 0) => ({ type: "tween", duration: t, ease: e, delay: n }), Et = (t = 0) => z(0.2, kt, t), pe = 1 / 1e3;
class me {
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
    let c = Math.min(0.064, (e - i) / 1e3);
    for (n.lastTime = e; c > 1e-9; ) {
      const f = Math.min(pe, c);
      this.v += (-s.stiffness * (this.x - this.target) - s.damping * this.v) * f, this.x += this.v * f, c -= f;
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
let dt = 0;
function Ct(t) {
  dt = 0;
  for (const e of [...st]) e.tick(t) || st.delete(e);
  st.size && (dt = requestAnimationFrame(Ct));
}
function ye(t) {
  st.add(t), dt || (dt = requestAnimationFrame(Ct));
}
class Z {
  constructor(e, n) {
    this.render = n, this.tracks = Object.fromEntries(Object.entries(e).map(([s, r]) => [s, new me(r)]));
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
      let c = r.length, o = !0;
      for (const [d, f] of r) {
        const y = "type" in n ? n : n[d];
        if (!y) {
          this.tracks[d].jump(f), --c === 0 && i(o);
          continue;
        }
        this.tracks[d].start(f, y, s, (b) => {
          o &&= b, --c === 0 && i(o);
        });
      }
      ye(this), c === 0 && this.render(this.values());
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
const ge = (t) => `blur(${Math.max(0, Math.round(t * 1e3) / 1e3)}px)`, ve = "_root_1qja7_1", _e = "_toastLayer_1qja7_2", be = "_list_1qja7_21", xe = "_row_1qja7_28", we = "_rowInner_1qja7_33", ke = "_flash_1qja7_38", Ee = "_spin_1qja7_49", Me = "_item_1qja7_80", Te = "_actions_1qja7_102", je = "_meta_1qja7_108", Ne = "_rowAction_1qja7_112", Se = "_undo_1qja7_117", qe = "_leading_1qja7_127", Le = "_body_1qja7_134", Fe = "_title_1qja7_140", $e = "_description_1qja7_141", Ae = "_trailing_1qja7_156", Oe = "_empty_1qja7_243", Re = "_toastShell_1qja7_265", Ie = "_toast_1qja7_2", De = "_lead_1qja7_127", Ce = "_leadFace_1qja7_297", Pe = "_countdown_1qja7_327", He = "_ring_1qja7_335", Ue = "_ringTrack_1qja7_344", Ye = "_ringFill_1qja7_345", Ge = "_seconds_1qja7_359", Be = "_roll_1qja7_367", ze = "_rollDigit_1qja7_373", Ze = "_message_1qja7_377", Ve = "_messageFace_1qja7_385", We = "_kbd_1qja7_426", Xe = "_srOnly_1qja7_449", h = {
  root: ve,
  toastLayer: _e,
  list: be,
  row: xe,
  rowInner: we,
  flash: ke,
  spin: Ee,
  item: Me,
  actions: Te,
  meta: je,
  rowAction: Ne,
  undo: Se,
  leading: qe,
  body: Le,
  title: Fe,
  description: $e,
  trailing: Ae,
  empty: Oe,
  toastShell: Re,
  toast: Ie,
  lead: De,
  leadFace: Ce,
  countdown: Pe,
  ring: He,
  ringTrack: Ue,
  ringFill: Ye,
  seconds: Ge,
  roll: Be,
  rollDigit: ze,
  message: Ze,
  messageFace: Ve,
  kbd: We,
  srOnly: Xe
}, T = { opacity: 1, blur: 0, x: 0, y: 0, scale: 1, rotate: 0 }, nt = (t) => String(Math.round(t * 1e5) / 1e5);
function rt(t, e, n, s = "px") {
  n.includes("opacity") && (t.style.opacity = nt(e.opacity)), n.includes("blur") && (e.blur > 0 || t.style.filter) && (t.style.filter = ge(e.blur));
  const r = [];
  n.includes("x") && Math.abs(e.x) > 1e-4 && r.push(`translateX(${nt(e.x)}px)`), n.includes("y") && Math.abs(e.y) > 1e-4 && r.push(`translateY(${nt(e.y)}${s})`), n.includes("scale") && Math.abs(e.scale - 1) > 1e-6 && r.push(`scale(${nt(e.scale)})`), n.includes("rotate") && Math.abs(e.rotate) > 1e-4 && r.push(`rotate(${nt(e.rotate)}deg)`), n.some((c) => c === "x" || c === "y" || c === "scale" || c === "rotate") && (t.style.transform = r.length ? r.join(" ") : "none");
  const i = r.length > 0 || n.includes("opacity") && e.opacity < 1 || n.includes("blur") && e.blur > 0;
  t.style.willChange = i ? "transform, opacity" : "";
}
function xt(t, e) {
  const [n, s] = G(() => ({ key: t, seq: 1, layers: [{ id: 0, key: t, value: e, leaving: !1, appear: !1 }] }));
  let r = n;
  n.key !== t && (r = {
    key: t,
    seq: n.seq + 1,
    layers: [...n.layers.map((o) => o.leaving ? o : { ...o, leaving: !0 }), { id: n.seq, key: t, value: e, leaving: !1, appear: !0 }]
  }, s(r));
  const i = r.layers.map((o) => o.leaving ? o : { ...o, value: e }), c = ot((o) => s((d) => ({ ...d, layers: d.layers.filter((f) => f.id !== o) })), []);
  return [i, c];
}
function wt({ className: t, attrs: e, children: n, leaving: s, ...r }) {
  const i = m(null);
  return Pt(i, { leaving: s, ...r }), /* @__PURE__ */ a("span", { ref: i, className: t, "aria-hidden": s || void 0, ...e, children: n });
}
function Pt(t, { appear: e, leaving: n, from: s, exit: r, keys: i, transition: c = K, unit: o, reduced: d, onExited: f }) {
  const y = m(null), b = m(f);
  b.current = f;
  const j = { opacity: c, x: c, y: c, scale: c, rotate: c, blur: Et() };
  P(() => {
    const x = t.current, k = new Z({ ...T, ...e && !d ? s : {} }, (g) => rt(x, g, i, o));
    return y.current = k, k.set({}), e && !d && k.to(T, j), () => k.stop();
  }, []);
  const O = m(n);
  P(() => {
    const x = y.current;
    if (!(!x || O.current === n)) {
      if (O.current = n, !n) {
        (x.get("opacity") !== 1 || x.get("scale") !== 1) && x.to(T, j);
        return;
      }
      if (d) {
        b.current();
        return;
      }
      x.to({ ...T, ...r }, j).then((k) => k && b.current());
    }
  }, [n]);
}
function Mt(t) {
  const [e, n] = G(t);
  t && !e && n(!0);
  const s = ot(() => n(!1), []);
  return [t || e, s];
}
const Ke = ["opacity", "blur", "y"];
function Ht({ digit: t, reduced: e }) {
  const [n, s] = xt(t, t);
  return /* @__PURE__ */ a("span", { className: h.roll, children: n.map((r) => /* @__PURE__ */ a(
    wt,
    {
      className: h.rollDigit,
      appear: r.appear,
      leaving: r.leaving,
      from: { y: 80, opacity: 0, blur: 2 },
      exit: { y: -80, opacity: 0, blur: 2 },
      keys: Ke,
      unit: "%",
      reduced: e,
      onExited: () => s(r.id),
      children: r.value
    },
    r.id
  )) });
}
function qt({ value: t, reduced: e }) {
  const n = String(t).split("");
  return /* @__PURE__ */ a(Dt, { children: n.map((s, r) => /* @__PURE__ */ a(Ht, { digit: s, reduced: e }, n.length - r)) });
}
const Lt = (t) => "text" in t ? t.text : `${t.count}${t.after}`, Je = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function Ut(t, e, n) {
  return t === 1 ? { shape: `one:${e[0]} ${n}`, text: `${Je(e[0])} ${n}` } : { shape: `many:${e[1]} ${n}`, count: t, after: ` ${e[1]} ${n}` };
}
function Yt(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const s of Object.keys(e)) n.set(s, 0);
  for (const s of t) n.set(s.kind, (n.get(s.kind) ?? 0) + 1);
  return [...n].filter(([, s]) => s > 0);
}
function Qe(t, e, n) {
  const s = Yt(t, e);
  if (s.length === 1) {
    const [i, c] = s[0];
    return Ut(c, n, e[i]?.done ?? i);
  }
  const r = s.map(([i, c]) => `${c} ${e[i]?.done ?? i}`).join(", ");
  return { shape: `mixed:${r}`, text: r };
}
const tn = (t, e) => Ut(t, e, "restored");
function en(t, e, n) {
  const s = Yt(t, e).map(([i]) => (e[i]?.label ?? i).toLowerCase()), r = t.length === 1 ? n[0] : `${t.length} ${n[1]}`;
  return `Couldn't ${s.join(" or ")} ${r}`;
}
const nn = "Couldn't undo, try again", sn = "Restoring", Gt = () => typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent), rn = (t) => t ? `Press ${Gt() ? "Command" : "Control"} Z or the Undo button to undo.` : "Press the Undo button to undo.";
function on(t) {
  return t instanceof HTMLElement ? t.isContentEditable || t instanceof HTMLTextAreaElement ? !0 : t instanceof HTMLInputElement ? !["button", "checkbox", "radio", "range", "submit", "reset", "color", "file", "image"].includes(t.type) : !1 : !1;
}
function an(t) {
  const e = m(t.view);
  t.view && (e.current = t.view);
  const [n, s] = Mt(t.view !== null);
  return !n || !e.current ? null : /* @__PURE__ */ a(yn, { ...t, view: e.current, leaving: t.view === null, onGone: s });
}
class cn {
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
    this.value.to({ v: 1 }, B).then((s) => s && this.drain());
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
    this.value.to({ v: 0 }, z(e * this.duration / 1e3, fe)).then((n) => {
      !n || !this.active || (this.active = !1, this.expire());
    });
  }
}
function ln() {
  const [t, e] = G(() => typeof document < "u" && document.hidden);
  return C(() => {
    const n = () => e(document.hidden);
    return document.addEventListener("visibilitychange", n), () => document.removeEventListener("visibilitychange", n);
  }, []), t;
}
const un = ["opacity", "blur", "y", "scale"], dn = { opacity: 0, blur: 4, y: 18, scale: 0.94 }, hn = { opacity: 0, blur: 2, y: 12, scale: 0.96 }, Ft = { opacity: B, y: B, scale: B, blur: Et() }, vt = z(0.15, kt), fn = ["opacity", "blur", "y"], pn = ["opacity", "scale", "rotate"], mn = ["opacity", "scale", "blur"], $t = (t, e) => Math.max(1, Math.ceil(t * e / 1e3 - 1e-6));
function yn({ view: t, leaving: e, onGone: n, run: s, counting: r, duration: i, pauseOnHover: c, reduced: o, liveId: d, kbd: f, undoRef: y, onUndo: b, onExpire: j, onEscape: O }) {
  const x = m(null), k = m(null), g = m(null), N = m(null), q = m(null), L = m(!1), [S, v] = G(() => $t(1, i)), H = m(S), _ = m(j);
  _.current = j;
  const E = m(null);
  E.current || (E.current = new cn(
    i,
    (l) => {
      g.current?.setAttribute("stroke-dasharray", `${l} 1`);
      const w = $t(l, i);
      w !== H.current && (H.current = w, v(w));
    },
    () => _.current()
  )), P(() => {
    const l = x.current, w = new Z({ ...T, ...o ? { opacity: 0 } : dn }, (I) => rt(l, I, un));
    N.current = w, w.set({}), w.to(T, o ? vt : Ft);
    const tt = k.current;
    return q.current = new Z({ ...T }, (I) => rt(tt, I, ["scale"])), q.current.set({}), L.current = !0, () => {
      w.stop(), q.current?.stop(), E.current?.stop();
    };
  }, []);
  const U = m(e);
  P(() => {
    const l = N.current;
    !l || U.current === e || (U.current = e, e ? (E.current?.stop(), l.to(o ? { opacity: 0 } : hn, o ? vt : z(0.15, de)).then((w) => w && n())) : l.to(T, o ? vt : Ft));
  }, [e, o, n]), C(() => {
    const l = E.current;
    if (!r || e) {
      l.stop();
      return;
    }
    const w = l.running;
    l.start(!o), w && !o && q.current?.to({ scale: 1 }, { ...K, velocity: 0.9 });
  }, [s, r, e, o]);
  const [ft, V] = G(!1), [it, R] = G(!1), pt = ln(), J = c && (ft || it) || pt;
  C(() => E.current.setPaused(J), [J]);
  const [ct, W] = xt(t.lead, t.lead), [Q, mt] = xt(t.message.shape, t.message), [X, lt] = Mt(t.undoable && !e);
  return C(() => {
    R(!!k.current?.contains(document.activeElement));
  }, [X, t.phase]), /* @__PURE__ */ a("div", { ref: x, className: h.toastShell, children: /* @__PURE__ */ $(
    "div",
    {
      ref: k,
      className: h.toast,
      "data-phase": t.phase,
      role: "group",
      "aria-label": "Undo",
      "aria-describedby": d,
      onPointerEnter: (l) => l.pointerType === "mouse" && V(!0),
      onPointerLeave: () => V(!1),
      onFocus: () => R(!0),
      onBlur: (l) => !l.currentTarget.contains(l.relatedTarget) && R(!1),
      onKeyDown: (l) => {
        l.key === "Escape" && (l.preventDefault(), O());
      },
      children: [
        /* @__PURE__ */ a("span", { className: h.lead, "aria-hidden": "true", children: ct.map((l) => /* @__PURE__ */ a(
          wt,
          {
            className: h.leadFace,
            attrs: { "data-lead": l.value },
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, scale: 0.5, rotate: l.value === "done" ? -45 : 0 },
            exit: { opacity: 0, scale: 0.5 },
            keys: pn,
            reduced: o,
            onExited: () => W(l.id),
            children: l.value === "ring" ? /* @__PURE__ */ $("span", { className: h.countdown, children: [
              /* @__PURE__ */ $("svg", { viewBox: "0 0 24 24", className: h.ring, children: [
                /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "10", className: h.ringTrack }),
                /* @__PURE__ */ a("circle", { ref: l.leaving ? void 0 : g, cx: "12", cy: "12", r: "10", className: h.ringFill, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" })
              ] }),
              /* @__PURE__ */ a("span", { className: h.seconds, children: S > 9 ? /* @__PURE__ */ a(qt, { value: S, reduced: o }) : /* @__PURE__ */ a(Ht, { digit: String(S), reduced: o }) })
            ] }) : l.value === "done" ? /* @__PURE__ */ a(ie, {}) : l.value === "alert" ? /* @__PURE__ */ a(ce, {}) : /* @__PURE__ */ a(le, { className: h.spin })
          },
          l.id
        )) }),
        /* @__PURE__ */ a("span", { className: h.message, children: Q.map((l) => /* @__PURE__ */ a(
          wt,
          {
            className: h.messageFace,
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, blur: 2, y: 8 },
            exit: { opacity: 0, blur: 2, y: -8 },
            keys: fn,
            reduced: o,
            onExited: () => mt(l.id),
            children: "text" in l.value ? l.value.text : /* @__PURE__ */ $(Dt, { children: [
              /* @__PURE__ */ a(qt, { value: l.value.count, reduced: o }),
              l.value.after
            ] })
          },
          l.id
        )) }),
        X && /* @__PURE__ */ a(gn, { buttonRef: y, appear: L.current, leaving: !t.undoable || e, reduced: o, kbd: f, onClick: b, onGone: lt })
      ]
    }
  ) });
}
function gn({ buttonRef: t, appear: e, leaving: n, reduced: s, kbd: r, onClick: i, onGone: c }) {
  const o = m(null);
  return Pt(o, { appear: e, leaving: n, from: { opacity: 0, scale: 0.9, blur: 2 }, exit: { opacity: 0, scale: 0.9, blur: 2 }, keys: mn, reduced: s, onExited: c }), /* @__PURE__ */ $(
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
        r && /* @__PURE__ */ a("kbd", { className: h.kbd, "aria-hidden": "true", children: r })
      ]
    }
  );
}
const vn = {
  archive: { label: "Archive", done: "archived", icon: /* @__PURE__ */ a(oe, {}) },
  delete: { label: "Delete", done: "deleted", icon: /* @__PURE__ */ a(ae, {}) }
}, _n = ["item", "items"], bn = 2e3, xn = 4e3, wn = 0.035, At = 0.06;
function Bt(t, e) {
  const n = new Map(t);
  for (const s of e) n.delete(s);
  return n;
}
function Ot(t, e, n) {
  const s = new Map(t.restored);
  return [...e].sort((r, i) => r.index - i.index).forEach((r, i) => s.set(r.key, { at: n, order: i })), { folded: Bt(t.folded, e.map((r) => r.key)), restored: s };
}
function kn(t, e) {
  switch (e.type) {
    case "remove": {
      const n = new Map(t.folded).set(e.entry.key, e.entry.kind), s = t.toast.phase === "restoring";
      return { ...t, folded: n, batch: [...t.batch, e.entry], toast: s ? t.toast : { phase: "pending", undoFailed: !1 }, run: s ? t.run : t.run + 1 };
    }
    case "restoring":
      return { ...t, toast: { phase: "restoring" } };
    case "restore": {
      const n = new Set(e.entries.map((c) => c.key)), s = t.batch.filter((c) => !n.has(c.key)), r = t.token + 1, i = s.length ? { phase: "pending", undoFailed: !1 } : { phase: "restored", count: e.entries.length, token: r };
      return { ...t, ...Ot(t, e.entries, e.at), batch: s, toast: i, run: s.length ? t.run + 1 : t.run, token: r };
    }
    case "undoFailed":
      return { ...t, toast: { phase: "pending", undoFailed: !0 }, run: t.run + 1 };
    case "commit":
      return { ...t, batch: [], toast: { phase: "idle" } };
    case "committed":
      return { ...t, folded: Bt(t.folded, e.keys) };
    case "commitFailed": {
      const n = t.token + 1, s = t.toast.phase === "pending" || t.toast.phase === "restoring";
      return { ...t, ...Ot(t, e.entries, e.at), toast: s ? t.toast : { phase: "error", text: e.text, token: n }, token: n };
    }
    case "hide":
      return "token" in t.toast && t.toast.token === e.token ? { ...t, toast: { phase: "idle" } } : t;
  }
}
const En = ["opacity", "blur", "x", "scale"], Rt = { opacity: 0, blur: 2, x: 28, scale: 0.985 }, ut = (t) => parseFloat(getComputedStyle(t).height) || t.offsetHeight;
function _t(t) {
  return t ? [...t.querySelectorAll('[tabindex]:not([tabindex="-1"]), button:not([disabled]), a[href], input:not([disabled]), select, textarea')] : [];
}
function Mn({ item: t, rowKey: e, folded: n, restoredAt: s, openDelay: r, appear: i, reduced: c, renderItem: o, onRemove: d, register: f }) {
  const y = m(null), b = m(null), j = m(null), O = m(null);
  P(() => {
    const g = y.current, N = b.current, q = () => {
      g.style.height = "auto";
    }, L = new Z({ h: n || i ? 0 : ut(N) }, ({ h: v }) => {
      g.style.height = `${v}px`;
    }), S = new Z({ ...T, ...n ? Rt : i && !c ? { opacity: 0, x: 28 } : {} }, (v) => rt(N, v, En));
    return j.current = L, O.current = S, S.set({}), n ? L.set({}) : i && !c ? (L.set({}), L.to({ h: ut(N) }, B).then((v) => v && q()), S.to(T, { ...K, delay: At })) : q(), () => {
      L.stop(), S.stop();
    };
  }, []);
  const x = m({ folded: n, restoredAt: s });
  P(() => {
    if (x.current.folded === n && x.current.restoredAt === s) return;
    x.current = { folded: n, restoredAt: s };
    const g = j.current, N = O.current, q = y.current;
    if (q.style.height === "auto" && g.set({ h: ut(q) }), n) {
      if (c) {
        g.set({ h: 0 }), N.set({ opacity: 0 });
        return;
      }
      N.to(Rt, z(0.15, ue)), g.to({ h: 0 }, { ...St, delay: 0.05 });
      return;
    }
    const L = ut(b.current), S = (H) => {
      H && (q.style.height = "auto");
    };
    if (c) {
      g.set({ h: L }), N.set(T), S(!0);
      return;
    }
    const v = r + At;
    g.to({ h: L }, { ...St, delay: r }).then(S), N.to(T, { opacity: { ...K, delay: v }, x: { ...K, delay: v }, scale: { ...K, delay: v }, blur: Et(v) });
  }, [n, s]);
  const k = ot((g) => d(e, g), [d, e]);
  return /* @__PURE__ */ a(
    "li",
    {
      ref: (g) => {
        y.current = g, f(e, g);
      },
      "data-key": e,
      className: h.row,
      "aria-hidden": n || void 0,
      inert: n,
      children: /* @__PURE__ */ $("div", { ref: b, className: h.rowInner, children: [
        s !== void 0 && /* @__PURE__ */ a("span", { className: h.flash, "aria-hidden": "true" }, s),
        o(t, { remove: k, removed: n, restoredAt: s })
      ] })
    }
  );
}
const Tn = Jt(Mn);
function jn({ show: t, appear: e, reduced: n, children: s }) {
  const [r, i] = Mt(t);
  return r ? /* @__PURE__ */ a(Nn, { leaving: !t, appear: e, reduced: n, onGone: i, children: s }) : null;
}
function Nn({ leaving: t, appear: e, reduced: n, onGone: s, children: r }) {
  const i = m(null), c = m(null);
  P(() => {
    const d = i.current, f = new Z({ ...T, ...e ? { opacity: 0, y: n ? 0 : 6 } : {} }, (y) => rt(d, y, ["opacity", "y"]));
    return c.current = f, f.set({}), e && f.to(T, { ...B, delay: 0.18 }), () => f.stop();
  }, []);
  const o = m(t);
  return P(() => {
    const d = c.current;
    o.current !== t && (o.current = t, t ? d.to({ opacity: 0 }, z(0.1, kt)).then((f) => f && s()) : d.to(T, { opacity: z(0.3, he), y: B }));
  }, [t, s]), /* @__PURE__ */ a("div", { ref: i, className: h.empty, "aria-hidden": t || void 0, children: r });
}
function bt(t) {
  const e = m(t);
  return P(() => {
    e.current = t;
  }), ot((...n) => e.current(...n), []);
}
const It = (t) => !!t && typeof t.then == "function";
function In({
  getKey: t,
  renderItem: e,
  label: n,
  items: s,
  defaultItems: r,
  onItemsChange: i,
  actions: c = vn,
  noun: o = _n,
  duration: d = 6e3,
  onRemove: f,
  onUndo: y,
  onCommit: b,
  undoShortcut: j = !0,
  pauseOnHover: O = !0,
  empty: x,
  toastPlacement: k = "container",
  ref: g,
  className: N,
  style: q
}) {
  const [L, S] = G(r ?? []), v = s ?? L, H = m(v);
  H.current = v;
  const [_, E] = Qt(kn, void 0, () => ({ folded: /* @__PURE__ */ new Map(), batch: [], restored: /* @__PURE__ */ new Map(), toast: { phase: "idle" }, run: 0, token: 0 })), U = m(_);
  U.current = _;
  const ft = re(), V = se(), it = te(), R = m(/* @__PURE__ */ new Map()), pt = ot((u, p) => {
    p ? R.current.set(u, p) : R.current.delete(u);
  }, []), J = m(null), ct = m(null), W = m(null), Q = m(!0);
  C(() => {
    Q.current = !1;
  }, []);
  const mt = Object.keys(c), X = bt((u, p) => {
    const M = U.current;
    if (M.folded.has(u)) return;
    const F = H.current, A = F.findIndex((gt) => t(gt) === u);
    if (A < 0) return;
    const et = { key: u, item: F[A], index: A, kind: p && p in c ? p : mt[0] }, Y = R.current.get(u), yt = document.activeElement;
    if (Y && yt && Y.contains(yt)) {
      const gt = Math.max(0, _t(Y).indexOf(yt)), jt = F.map(t).filter((D) => D !== u && !M.folded.has(D)), Wt = F.slice(A + 1).map(t).find((D) => jt.includes(D)), Xt = F.slice(0, A).map(t).reverse().find((D) => jt.includes(D)), Nt = Wt ?? Xt;
      if (Nt) {
        const D = _t(R.current.get(Nt));
        D[Math.min(gt, D.length - 1)]?.focus();
      } else
        W.current = { to: "undo" };
    }
    E({ type: "remove", entry: et }), f?.([et]);
  }), lt = (u, p) => {
    E({ type: "restore", entries: u, at: performance.now() });
    const M = [...u].sort((F, A) => F.index - A.index)[0];
    p && M && (W.current = { to: "row", key: M.key });
  }, l = bt(() => {
    const u = U.current;
    if (u.toast.phase !== "pending" || !u.batch.length) return;
    const p = [...u.batch], M = !!ct.current?.contains(document.activeElement), F = y?.(p);
    if (!It(F)) {
      lt(p, M);
      return;
    }
    E({ type: "restoring" }), F.then(
      () => lt(p, M),
      () => E({ type: "undoFailed" })
    );
  }), w = bt(() => {
    const u = U.current;
    if (!u.batch.length || u.toast.phase === "restoring") return;
    const p = [...u.batch];
    E({ type: "commit" });
    const M = () => {
      const A = new Set(p.map((Y) => Y.key)), et = H.current.filter((Y) => !A.has(t(Y)));
      s === void 0 && S(et), i?.(et), E({ type: "committed", keys: [...A] });
    }, F = b?.(p);
    if (!It(F)) {
      M();
      return;
    }
    F.then(M, () => E({ type: "commitFailed", entries: p, text: en(p, c, o), at: performance.now() }));
  });
  ee(g, () => ({ remove: (u, p) => X(u, p), undo: l, commit: w }), [X, l, w]), C(() => {
    if (!j) return;
    const u = (p) => {
      p.defaultPrevented || !Kt(p, "z") || on(p.target) || U.current.toast.phase !== "pending" || (p.preventDefault(), l());
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [j, l]);
  const tt = "token" in _.toast ? _.toast.token : null;
  C(() => {
    if (tt === null) return;
    const u = setTimeout(() => E({ type: "hide", token: tt }), _.toast.phase === "error" ? xn : bn);
    return () => clearTimeout(u);
  }, [tt, _.toast.phase]), C(() => {
    const u = W.current;
    u && (W.current = null, u.to === "undo" ? J.current?.focus() : _t(R.current.get(u.key))[0]?.focus());
  }), C(() => {
    const u = new Set(v.map(t)), p = [..._.folded.keys()].filter((M) => !u.has(M));
    p.length && E({ type: "committed", keys: p });
  }, [v, t, _.folded]);
  const I = Sn(_, c, o), zt = _.toast.phase === "pending" && !_.toast.undoFailed && I ? `${Lt(I.message)}. ${rn(j)}` : I ? Lt(I.message) : "", Zt = j ? Gt() ? "⌘Z" : "Ctrl Z" : null, Vt = v.filter((u) => !_.folded.has(t(u))).length, Tt = /* @__PURE__ */ a("div", { ...k === "viewport" && ft, ref: ct, className: h.toastLayer, "data-placement": k, children: /* @__PURE__ */ a(
    an,
    {
      view: I,
      run: _.run,
      counting: _.toast.phase === "pending",
      duration: d,
      pauseOnHover: O,
      reduced: V,
      liveId: it,
      kbd: Zt,
      undoRef: J,
      onUndo: l,
      onExpire: w,
      onEscape: w
    }
  ) });
  return /* @__PURE__ */ $("div", { className: N ? `${h.root} ${N}` : h.root, style: q, children: [
    /* @__PURE__ */ a("ul", { className: h.list, "aria-label": n, children: v.map((u) => {
      const p = t(u), M = _.restored.get(p);
      return /* @__PURE__ */ a(
        Tn,
        {
          item: u,
          rowKey: p,
          folded: _.folded.has(p),
          restoredAt: M?.at,
          openDelay: (M?.order ?? 0) * wn,
          appear: !Q.current,
          reduced: V,
          renderItem: e,
          onRemove: X,
          register: pt
        },
        p
      );
    }) }),
    x !== void 0 && /* @__PURE__ */ a(jn, { show: Vt === 0, appear: !Q.current, reduced: V, children: x }),
    /* @__PURE__ */ a("div", { id: it, className: h.srOnly, role: "status", "aria-live": "polite", "aria-atomic": "true", children: zt }),
    k === "viewport" && typeof document < "u" ? ne(Tt, document.body) : Tt
  ] });
}
function Sn(t, e, n) {
  const s = t.toast;
  switch (s.phase) {
    case "idle":
      return null;
    case "pending":
      return { phase: "pending", lead: "ring", undoable: !0, message: s.undoFailed ? { shape: "undo-failed", text: nn } : Qe(t.batch, e, n) };
    case "restoring":
      return { phase: "restoring", lead: "spinner", undoable: !1, message: { shape: "restoring", text: sn } };
    case "restored":
      return { phase: "restored", lead: "done", undoable: !1, message: tn(s.count, n) };
    case "error":
      return { phase: "error", lead: "alert", undoable: !1, message: { shape: `error:${s.text}`, text: s.text } };
  }
}
function Dn({ title: t, leading: e, description: n, meta: s, actions: r, shortcuts: i, label: c, unread: o, className: d }) {
  const f = (y) => {
    if (!i || y.target !== y.currentTarget || y.metaKey || y.ctrlKey || y.altKey) return;
    const b = i[y.key] ?? i[y.key.toLowerCase()];
    b && (y.preventDefault(), b());
  };
  return /* @__PURE__ */ $("div", { className: d ? `${h.item} ${d}` : h.item, "data-unread": o || void 0, tabIndex: 0, "aria-label": c, onKeyDown: f, children: [
    e !== void 0 && /* @__PURE__ */ a("span", { className: h.leading, children: e }),
    /* @__PURE__ */ $("span", { className: h.body, children: [
      /* @__PURE__ */ a("span", { className: h.title, children: t }),
      n !== void 0 && /* @__PURE__ */ a("span", { className: h.description, children: n })
    ] }),
    (s !== void 0 || r !== void 0) && /* @__PURE__ */ $("span", { className: h.trailing, children: [
      s !== void 0 && /* @__PURE__ */ a("span", { className: h.meta, children: s }),
      r !== void 0 && /* @__PURE__ */ a("span", { className: h.actions, children: r })
    ] })
  ] });
}
function Cn({ label: t, icon: e, onClick: n }) {
  return /* @__PURE__ */ a(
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
  In as UndoToast,
  Dn as UndoToastRow,
  Cn as UndoToastRowAction
};
