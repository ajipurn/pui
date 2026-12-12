import "./undo-toast.css";
import "./pui-foundation.css";
import { jsxs as O, jsx as c, Fragment as jt } from "react/jsx-runtime";
import { c as Xt } from "./chunks/keyboard-CWo-RCLL.js";
import { useState as B, useCallback as lt, useRef as m, useLayoutEffect as j, useEffect as C, memo as Kt, useReducer as Jt, useId as Qt, useImperativeHandle as te } from "react";
import { createPortal as ee } from "react-dom";
import { u as ne } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
function ut({ size: t, strokeWidth: e = 1.75, name: n, children: s, ...r }) {
  return /* @__PURE__ */ c(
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
const se = ({ size: t = 16 }) => /* @__PURE__ */ O(ut, { size: t, name: "archive", children: [
  /* @__PURE__ */ c("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ c("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ c("path", { d: "M10 12h4" })
] }), re = ({ size: t = 16 }) => /* @__PURE__ */ O(ut, { size: t, name: "trash lucide-trash-2", children: [
  /* @__PURE__ */ c("path", { d: "M10 11v6" }),
  /* @__PURE__ */ c("path", { d: "M14 11v6" }),
  /* @__PURE__ */ c("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
  /* @__PURE__ */ c("path", { d: "M3 6h18" }),
  /* @__PURE__ */ c("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), oe = () => /* @__PURE__ */ c(ut, { size: 16, strokeWidth: 2, name: "check", children: /* @__PURE__ */ c("path", { d: "M20 6 9 17l-5-5" }) }), ce = () => /* @__PURE__ */ O(ut, { size: 16, strokeWidth: 2, name: "circle-alert", children: [
  /* @__PURE__ */ c("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ c("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ c("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), ae = ({ className: t }) => /* @__PURE__ */ c(ut, { size: 16, strokeWidth: 2, name: "loader-circle", className: `lucide lucide-loader-circle${t ? ` ${t}` : ""}`, children: /* @__PURE__ */ c("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Lt = { type: "spring", stiffness: 330, damping: 37 }, z = { type: "spring", stiffness: 330, damping: 37 }, X = { type: "spring", stiffness: 650, damping: 50 };
function pt(t, e, n, s) {
  const r = (a, i, o) => 3 * a * o * (1 - o) ** 2 + 3 * i * o * o * (1 - o) + o ** 3;
  return (a) => {
    if (a <= 0) return 0;
    if (a >= 1) return 1;
    let i = 0, o = 1;
    for (let d = 0; d < 24; d++) {
      const f = (i + o) / 2;
      r(t, n, f) < a ? i = f : o = f;
    }
    return r(e, s, (i + o) / 2);
  };
}
const ie = pt(0.16, 1, 0.3, 1), le = pt(0.7, 0, 0.84, 0), ue = pt(0.22, 1, 0.36, 1), kt = pt(0, 0, 0.58, 1), de = (t) => t, Z = (t, e, n = 0) => ({ type: "tween", duration: t, ease: e, delay: n }), Et = (t = 0) => Z(0.2, kt, t), he = 1 / 1e3;
class fe {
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
    const a = Math.max(n.lastTime, n.startAt + r);
    let i = Math.min(0.064, (e - a) / 1e3);
    for (n.lastTime = e; i > 1e-9; ) {
      const f = Math.min(he, i);
      this.v += (-s.stiffness * (this.x - this.target) - s.damping * this.v) * f, this.x += this.v * f, i -= f;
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
const at = /* @__PURE__ */ new Set();
let ft = 0;
function Ht(t) {
  ft = 0;
  for (const e of [...at]) e.tick(t) || at.delete(e);
  at.size && (ft = requestAnimationFrame(Ht));
}
function pe(t) {
  at.add(t), ft || (ft = requestAnimationFrame(Ht));
}
class V {
  constructor(e, n) {
    this.render = n, this.tracks = Object.fromEntries(Object.entries(e).map(([s, r]) => [s, new fe(r)]));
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
    return r.length ? new Promise((a) => {
      let i = r.length, o = !0;
      for (const [d, f] of r) {
        const y = "type" in n ? n : n[d];
        if (!y) {
          this.tracks[d].jump(f), --i === 0 && a(o);
          continue;
        }
        this.tracks[d].start(f, y, s, (b) => {
          o &&= b, --i === 0 && a(o);
        });
      }
      pe(this), i === 0 && this.render(this.values());
    }) : Promise.resolve(!0);
  }
  stop() {
    for (const e of Object.values(this.tracks))
      e.run?.done(!1), e.run = null, e.v = 0, e.target = e.x;
    at.delete(this);
  }
  /** @internal Steps every track; returns true while any is moving. */
  tick(e) {
    let n = !1;
    for (const s of Object.values(this.tracks)) s.step(e) && (n = !0);
    return this.render(this.values()), n;
  }
}
const me = (t) => `blur(${Math.max(0, Math.round(t * 1e3) / 1e3)}px)`, ye = "_root_1clvy_1", ve = "_toastLayer_1clvy_2", ge = "_list_1clvy_25", _e = "_row_1clvy_32", be = "_rowInner_1clvy_37", xe = "_flash_1clvy_42", we = "_spin_1clvy_53", ke = "_item_1clvy_84", Ee = "_actions_1clvy_106", Me = "_meta_1clvy_112", Te = "_rowAction_1clvy_116", Ne = "_undo_1clvy_121", Se = "_leading_1clvy_131", Le = "_body_1clvy_138", Fe = "_title_1clvy_144", $e = "_description_1clvy_145", Ae = "_trailing_1clvy_160", Oe = "_empty_1clvy_247", Re = "_toastShell_1clvy_269", Ie = "_toast_1clvy_2", De = "_lead_1clvy_131", Ce = "_leadFace_1clvy_301", je = "_countdown_1clvy_331", He = "_ring_1clvy_339", Pe = "_ringTrack_1clvy_348", Ue = "_ringFill_1clvy_349", Ye = "_seconds_1clvy_363", qe = "_roll_1clvy_371", Ge = "_rollDigit_1clvy_377", Be = "_message_1clvy_381", ze = "_messageFace_1clvy_389", Ze = "_kbd_1clvy_430", Ve = "_srOnly_1clvy_453", h = {
  root: ye,
  toastLayer: ve,
  list: ge,
  row: _e,
  rowInner: be,
  flash: xe,
  spin: we,
  item: ke,
  actions: Ee,
  meta: Me,
  rowAction: Te,
  undo: Ne,
  leading: Se,
  body: Le,
  title: Fe,
  description: $e,
  trailing: Ae,
  empty: Oe,
  toastShell: Re,
  toast: Ie,
  lead: De,
  leadFace: Ce,
  countdown: je,
  ring: He,
  ringTrack: Pe,
  ringFill: Ue,
  seconds: Ye,
  roll: qe,
  rollDigit: Ge,
  message: Be,
  messageFace: ze,
  kbd: Ze,
  srOnly: Ve
}, T = { opacity: 1, blur: 0, x: 0, y: 0, scale: 1, rotate: 0 }, ct = (t) => String(Math.round(t * 1e5) / 1e5);
function it(t, e, n, s = "px") {
  n.includes("opacity") && (t.style.opacity = ct(e.opacity)), n.includes("blur") && (e.blur > 0 || t.style.filter) && (t.style.filter = me(e.blur));
  const r = [];
  n.includes("x") && Math.abs(e.x) > 1e-4 && r.push(`translateX(${ct(e.x)}px)`), n.includes("y") && Math.abs(e.y) > 1e-4 && r.push(`translateY(${ct(e.y)}${s})`), n.includes("scale") && Math.abs(e.scale - 1) > 1e-6 && r.push(`scale(${ct(e.scale)})`), n.includes("rotate") && Math.abs(e.rotate) > 1e-4 && r.push(`rotate(${ct(e.rotate)}deg)`), n.some((i) => i === "x" || i === "y" || i === "scale" || i === "rotate") && (t.style.transform = r.length ? r.join(" ") : "none");
  const a = r.length > 0 || n.includes("opacity") && e.opacity < 1 || n.includes("blur") && e.blur > 0;
  t.style.willChange = a ? "transform, opacity" : "";
}
function xt(t, e) {
  const [n, s] = B(() => ({ key: t, seq: 1, layers: [{ id: 0, key: t, value: e, leaving: !1, appear: !1 }] }));
  let r = n;
  n.key !== t && (r = {
    key: t,
    seq: n.seq + 1,
    layers: [...n.layers.map((o) => o.leaving ? o : { ...o, leaving: !0 }), { id: n.seq, key: t, value: e, leaving: !1, appear: !0 }]
  }, s(r));
  const a = r.layers.map((o) => o.leaving ? o : { ...o, value: e }), i = lt((o) => s((d) => ({ ...d, layers: d.layers.filter((f) => f.id !== o) })), []);
  return [a, i];
}
function wt({ className: t, attrs: e, children: n, leaving: s, ...r }) {
  const a = m(null);
  return Pt(a, { leaving: s, ...r }), /* @__PURE__ */ c("span", { ref: a, className: t, "aria-hidden": s || void 0, ...e, children: n });
}
function Pt(t, { appear: e, leaving: n, from: s, exit: r, keys: a, transition: i = X, unit: o, reduced: d, onExited: f }) {
  const y = m(null), b = m(f);
  b.current = f;
  const N = { opacity: i, x: i, y: i, scale: i, rotate: i, blur: Et() };
  j(() => {
    const x = t.current, M = new V({ ...T, ...e && !d ? s : {} }, (v) => it(x, v, a, o));
    return y.current = M, M.set({}), e && !d && M.to(T, N), () => M.stop();
  }, []);
  const I = m(n);
  j(() => {
    const x = y.current;
    if (!(!x || I.current === n)) {
      if (I.current = n, !n) {
        (x.get("opacity") !== 1 || x.get("scale") !== 1) && x.to(T, N);
        return;
      }
      if (d) {
        b.current();
        return;
      }
      x.to({ ...T, ...r }, N).then((M) => M && b.current());
    }
  }, [n]);
}
function Mt(t) {
  const [e, n] = B(t);
  t && !e && n(!0);
  const s = lt(() => n(!1), []);
  return [t || e, s];
}
const We = ["opacity", "blur", "y"];
function Ut({ digit: t, reduced: e }) {
  const [n, s] = xt(t, t);
  return /* @__PURE__ */ c("span", { className: h.roll, children: n.map((r) => /* @__PURE__ */ c(
    wt,
    {
      className: h.rollDigit,
      appear: r.appear,
      leaving: r.leaving,
      from: { y: 80, opacity: 0, blur: 2 },
      exit: { y: -80, opacity: 0, blur: 2 },
      keys: We,
      unit: "%",
      reduced: e,
      onExited: () => s(r.id),
      children: r.value
    },
    r.id
  )) });
}
function Ft({ value: t, reduced: e }) {
  const n = String(t).split("");
  return /* @__PURE__ */ c(jt, { children: n.map((s, r) => /* @__PURE__ */ c(Ut, { digit: s, reduced: e }, n.length - r)) });
}
const $t = (t) => "text" in t ? t.text : `${t.count}${t.after}`, Xe = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function Yt(t, e, n) {
  return t === 1 ? { shape: `one:${e[0]} ${n}`, text: `${Xe(e[0])} ${n}` } : { shape: `many:${e[1]} ${n}`, count: t, after: ` ${e[1]} ${n}` };
}
function qt(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const s of Object.keys(e)) n.set(s, 0);
  for (const s of t) n.set(s.kind, (n.get(s.kind) ?? 0) + 1);
  return [...n].filter(([, s]) => s > 0);
}
function Ke(t, e, n) {
  const s = qt(t, e);
  if (s.length === 1) {
    const [a, i] = s[0];
    return Yt(i, n, e[a]?.done ?? a);
  }
  const r = s.map(([a, i]) => `${i} ${e[a]?.done ?? a}`).join(", ");
  return { shape: `mixed:${r}`, text: r };
}
const Je = (t, e) => Yt(t, e, "restored");
function Qe(t, e, n) {
  const s = qt(t, e).map(([a]) => (e[a]?.label ?? a).toLowerCase()), r = t.length === 1 ? n[0] : `${t.length} ${n[1]}`;
  return `Couldn't ${s.join(" or ")} ${r}`;
}
const tn = "Couldn't undo, try again", en = "Restoring", Gt = () => typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent), nn = (t) => t ? `Press ${Gt() ? "Command" : "Control"} Z or the Undo button to undo.` : "Press the Undo button to undo.";
function sn(t) {
  return t instanceof HTMLElement ? t.isContentEditable || t instanceof HTMLTextAreaElement ? !0 : t instanceof HTMLInputElement ? !["button", "checkbox", "radio", "range", "submit", "reset", "color", "file", "image"].includes(t.type) : !1 : !1;
}
function rn(t) {
  const e = m(t.view);
  t.view && (e.current = t.view);
  const [n, s] = Mt(t.view !== null);
  return !n || !e.current ? null : /* @__PURE__ */ c(pn, { ...t, view: e.current, leaving: t.view === null, onGone: s });
}
class on {
  constructor(e, n, s) {
    this.duration = e, this.expire = s, this.value = new V({ v: 1 }, ({ v: r }) => n(r));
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
    this.value.to({ v: 0 }, Z(e * this.duration / 1e3, de)).then((n) => {
      !n || !this.active || (this.active = !1, this.expire());
    });
  }
}
function cn() {
  const [t, e] = B(() => typeof document < "u" && document.hidden);
  return C(() => {
    const n = () => e(document.hidden);
    return document.addEventListener("visibilitychange", n), () => document.removeEventListener("visibilitychange", n);
  }, []), t;
}
const an = ["opacity", "blur", "y", "scale"], ln = { opacity: 0, blur: 4, y: 18, scale: 0.94 }, un = { opacity: 0, blur: 2, y: 12, scale: 0.96 }, At = { opacity: z, y: z, scale: z, blur: Et() }, gt = Z(0.15, kt), dn = ["opacity", "blur", "y"], hn = ["opacity", "scale", "rotate"], fn = ["opacity", "scale", "blur"], Ot = (t, e) => Math.max(1, Math.ceil(t * e / 1e3 - 1e-6));
function pn({ view: t, leaving: e, onGone: n, run: s, counting: r, duration: a, pauseOnHover: i, reduced: o, liveId: d, kbd: f, undoRef: y, onUndo: b, onExpire: N, onEscape: I }) {
  const x = m(null), M = m(null), v = m(null), S = m(null), F = m(null), $ = m(!1), [L, g] = B(() => Ot(1, a)), H = m(L), _ = m(N);
  _.current = N;
  const w = m(null);
  w.current || (w.current = new on(
    a,
    (l) => {
      v.current?.setAttribute("stroke-dasharray", `${l} 1`);
      const k = Ot(l, a);
      k !== H.current && (H.current = k, g(k));
    },
    () => _.current()
  )), j(() => {
    const l = x.current, k = new V({ ...T, ...o ? { opacity: 0 } : ln }, (rt) => it(l, rt, an));
    S.current = k, k.set({}), k.to(T, o ? gt : At);
    const q = M.current;
    return F.current = new V({ ...T }, (rt) => it(q, rt, ["scale"])), F.current.set({}), $.current = !0, () => {
      k.stop(), F.current?.stop(), w.current?.stop();
    };
  }, []);
  const P = m(e);
  j(() => {
    const l = S.current;
    !l || P.current === e || (P.current = e, e ? (w.current?.stop(), l.to(o ? { opacity: 0 } : un, o ? gt : Z(0.15, le)).then((k) => k && n())) : l.to(T, o ? gt : At));
  }, [e, o, n]), C(() => {
    const l = w.current;
    if (!r || e) {
      l.stop();
      return;
    }
    const k = l.running;
    l.start(!o), k && !o && F.current?.to({ scale: 1 }, { ...X, velocity: 0.9 });
  }, [s, r, e, o]);
  const [K, J] = B(!1), [U, Q] = B(!1), dt = cn(), tt = i && (K || U) || dt;
  C(() => w.current.setPaused(tt), [tt]);
  const [W, et] = xt(t.lead, t.lead), [mt, nt] = xt(t.message.shape, t.message), [st, Y] = Mt(t.undoable && !e);
  return C(() => {
    Q(!!M.current?.contains(document.activeElement));
  }, [st, t.phase]), /* @__PURE__ */ c("div", { ref: x, className: h.toastShell, children: /* @__PURE__ */ O(
    "div",
    {
      ref: M,
      className: h.toast,
      "data-phase": t.phase,
      role: "group",
      "aria-label": "Undo",
      "aria-describedby": d,
      onPointerEnter: (l) => l.pointerType === "mouse" && J(!0),
      onPointerLeave: () => J(!1),
      onFocus: () => Q(!0),
      onBlur: (l) => !l.currentTarget.contains(l.relatedTarget) && Q(!1),
      onKeyDown: (l) => {
        l.key === "Escape" && (l.preventDefault(), I());
      },
      children: [
        /* @__PURE__ */ c("span", { className: h.lead, "aria-hidden": "true", children: W.map((l) => /* @__PURE__ */ c(
          wt,
          {
            className: h.leadFace,
            attrs: { "data-lead": l.value },
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, scale: 0.5, rotate: l.value === "done" ? -45 : 0 },
            exit: { opacity: 0, scale: 0.5 },
            keys: hn,
            reduced: o,
            onExited: () => et(l.id),
            children: l.value === "ring" ? /* @__PURE__ */ O("span", { className: h.countdown, children: [
              /* @__PURE__ */ O("svg", { viewBox: "0 0 24 24", className: h.ring, children: [
                /* @__PURE__ */ c("circle", { cx: "12", cy: "12", r: "10", className: h.ringTrack }),
                /* @__PURE__ */ c("circle", { ref: l.leaving ? void 0 : v, cx: "12", cy: "12", r: "10", className: h.ringFill, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" })
              ] }),
              /* @__PURE__ */ c("span", { className: h.seconds, children: L > 9 ? /* @__PURE__ */ c(Ft, { value: L, reduced: o }) : /* @__PURE__ */ c(Ut, { digit: String(L), reduced: o }) })
            ] }) : l.value === "done" ? /* @__PURE__ */ c(oe, {}) : l.value === "alert" ? /* @__PURE__ */ c(ce, {}) : /* @__PURE__ */ c(ae, { className: h.spin })
          },
          l.id
        )) }),
        /* @__PURE__ */ c("span", { className: h.message, children: mt.map((l) => /* @__PURE__ */ c(
          wt,
          {
            className: h.messageFace,
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, blur: 2, y: 8 },
            exit: { opacity: 0, blur: 2, y: -8 },
            keys: dn,
            reduced: o,
            onExited: () => nt(l.id),
            children: "text" in l.value ? l.value.text : /* @__PURE__ */ O(jt, { children: [
              /* @__PURE__ */ c(Ft, { value: l.value.count, reduced: o }),
              l.value.after
            ] })
          },
          l.id
        )) }),
        st && /* @__PURE__ */ c(mn, { buttonRef: y, appear: $.current, leaving: !t.undoable || e, reduced: o, kbd: f, onClick: b, onGone: Y })
      ]
    }
  ) });
}
function mn({ buttonRef: t, appear: e, leaving: n, reduced: s, kbd: r, onClick: a, onGone: i }) {
  const o = m(null);
  return Pt(o, { appear: e, leaving: n, from: { opacity: 0, scale: 0.9, blur: 2 }, exit: { opacity: 0, scale: 0.9, blur: 2 }, keys: fn, reduced: s, onExited: i }), /* @__PURE__ */ O(
    "button",
    {
      ref: (d) => {
        o.current = d, n ? t.current === d && (t.current = null) : t.current = d;
      },
      type: "button",
      className: h.undo,
      "aria-keyshortcuts": "Meta+Z Control+Z",
      tabIndex: n ? -1 : 0,
      onClick: a,
      children: [
        "Undo",
        r && /* @__PURE__ */ c("kbd", { className: h.kbd, "aria-hidden": "true", children: r })
      ]
    }
  );
}
const yn = {
  archive: { label: "Archive", done: "archived", icon: /* @__PURE__ */ c(se, {}) },
  delete: { label: "Delete", done: "deleted", icon: /* @__PURE__ */ c(re, {}) }
}, vn = ["item", "items"], gn = 2e3, _n = 4e3, bn = 0.035, Rt = 0.06;
function Bt(t, e) {
  const n = new Map(t);
  for (const s of e) n.delete(s);
  return n;
}
function It(t, e, n) {
  const s = new Map(t.restored);
  return [...e].sort((r, a) => r.index - a.index).forEach((r, a) => s.set(r.key, { at: n, order: a })), { folded: Bt(t.folded, e.map((r) => r.key)), restored: s };
}
function xn(t, e) {
  switch (e.type) {
    case "remove": {
      const n = new Map(t.folded).set(e.entry.key, e.entry.kind), s = t.toast.phase === "restoring";
      return { ...t, folded: n, batch: [...t.batch, e.entry], toast: s ? t.toast : { phase: "pending", undoFailed: !1 }, run: s ? t.run : t.run + 1 };
    }
    case "restoring":
      return { ...t, toast: { phase: "restoring" } };
    case "restore": {
      const n = new Set(e.entries.map((i) => i.key)), s = t.batch.filter((i) => !n.has(i.key)), r = t.token + 1, a = s.length ? { phase: "pending", undoFailed: !1 } : { phase: "restored", count: e.entries.length, token: r };
      return { ...t, ...It(t, e.entries, e.at), batch: s, toast: a, run: s.length ? t.run + 1 : t.run, token: r };
    }
    case "undoFailed":
      return { ...t, toast: { phase: "pending", undoFailed: !0 }, run: t.run + 1 };
    case "commit":
      return { ...t, batch: [], toast: { phase: "idle" } };
    case "committed":
      return { ...t, folded: Bt(t.folded, e.keys) };
    case "commitFailed": {
      const n = t.token + 1, s = t.toast.phase === "pending" || t.toast.phase === "restoring";
      return { ...t, ...It(t, e.entries, e.at), toast: s ? t.toast : { phase: "error", text: e.text, token: n }, token: n };
    }
    case "hide":
      return "token" in t.toast && t.toast.token === e.token ? { ...t, toast: { phase: "idle" } } : t;
  }
}
const wn = ["opacity", "blur", "x", "scale"], Dt = { opacity: 0, blur: 2, x: 28, scale: 0.985 }, ht = (t) => parseFloat(getComputedStyle(t).height) || t.offsetHeight;
function _t(t) {
  return t ? [...t.querySelectorAll('[tabindex]:not([tabindex="-1"]), button:not([disabled]), a[href], input:not([disabled]), select, textarea')] : [];
}
function kn({ item: t, rowKey: e, folded: n, restoredAt: s, openDelay: r, appear: a, reduced: i, renderItem: o, onRemove: d, register: f }) {
  const y = m(null), b = m(null), N = m(null), I = m(null);
  j(() => {
    const v = y.current, S = b.current, F = () => {
      v.style.height = "auto";
    }, $ = new V({ h: n || a ? 0 : ht(S) }, ({ h: g }) => {
      v.style.height = `${g}px`;
    }), L = new V({ ...T, ...n ? Dt : a && !i ? { opacity: 0, x: 28 } : {} }, (g) => it(S, g, wn));
    return N.current = $, I.current = L, L.set({}), n ? $.set({}) : a && !i ? ($.set({}), $.to({ h: ht(S) }, z).then((g) => g && F()), L.to(T, { ...X, delay: Rt })) : F(), () => {
      $.stop(), L.stop();
    };
  }, []);
  const x = m({ folded: n, restoredAt: s });
  j(() => {
    if (x.current.folded === n && x.current.restoredAt === s) return;
    x.current = { folded: n, restoredAt: s };
    const v = N.current, S = I.current, F = y.current;
    if (F.style.height === "auto" && v.set({ h: ht(F) }), n) {
      if (i) {
        v.set({ h: 0 }), S.set({ opacity: 0 });
        return;
      }
      S.to(Dt, Z(0.15, ie)), v.to({ h: 0 }, { ...Lt, delay: 0.05 });
      return;
    }
    const $ = ht(b.current), L = (H) => {
      H && (F.style.height = "auto");
    };
    if (i) {
      v.set({ h: $ }), S.set(T), L(!0);
      return;
    }
    const g = r + Rt;
    v.to({ h: $ }, { ...Lt, delay: r }).then(L), S.to(T, { opacity: { ...X, delay: g }, x: { ...X, delay: g }, scale: { ...X, delay: g }, blur: Et(g) });
  }, [n, s]);
  const M = lt((v) => d(e, v), [d, e]);
  return /* @__PURE__ */ c(
    "li",
    {
      ref: (v) => {
        y.current = v, f(e, v);
      },
      "data-key": e,
      className: h.row,
      "aria-hidden": n || void 0,
      inert: n,
      children: /* @__PURE__ */ O("div", { ref: b, className: h.rowInner, children: [
        s !== void 0 && /* @__PURE__ */ c("span", { className: h.flash, "aria-hidden": "true" }, s),
        o(t, { remove: M, removed: n, restoredAt: s })
      ] })
    }
  );
}
const En = Kt(kn);
function Mn({ show: t, appear: e, reduced: n, children: s }) {
  const [r, a] = Mt(t);
  return r ? /* @__PURE__ */ c(Tn, { leaving: !t, appear: e, reduced: n, onGone: a, children: s }) : null;
}
function Tn({ leaving: t, appear: e, reduced: n, onGone: s, children: r }) {
  const a = m(null), i = m(null);
  j(() => {
    const d = a.current, f = new V({ ...T, ...e ? { opacity: 0, y: n ? 0 : 6 } : {} }, (y) => it(d, y, ["opacity", "y"]));
    return i.current = f, f.set({}), e && f.to(T, { ...z, delay: 0.18 }), () => f.stop();
  }, []);
  const o = m(t);
  return j(() => {
    const d = i.current;
    o.current !== t && (o.current = t, t ? d.to({ opacity: 0 }, Z(0.1, kt)).then((f) => f && s()) : d.to(T, { opacity: Z(0.3, ue), y: z }));
  }, [t, s]), /* @__PURE__ */ c("div", { ref: a, className: h.empty, "aria-hidden": t || void 0, children: r });
}
function bt(t) {
  const e = m(t);
  return j(() => {
    e.current = t;
  }), lt((...n) => e.current(...n), []);
}
const Ct = (t) => !!t && typeof t.then == "function";
function Rn({
  getKey: t,
  renderItem: e,
  label: n,
  items: s,
  defaultItems: r,
  onItemsChange: a,
  actions: i = yn,
  noun: o = vn,
  duration: d = 6e3,
  onRemove: f,
  onUndo: y,
  onCommit: b,
  undoShortcut: N = !0,
  pauseOnHover: I = !0,
  empty: x,
  toastPlacement: M = "container",
  ref: v,
  className: S,
  style: F
}) {
  const [$, L] = B(r ?? []), g = s ?? $, H = m(g);
  H.current = g;
  const [_, w] = Jt(xn, void 0, () => ({ folded: /* @__PURE__ */ new Map(), batch: [], restored: /* @__PURE__ */ new Map(), toast: { phase: "idle" }, run: 0, token: 0 })), P = m(_);
  P.current = _;
  const K = ne(), J = Qt(), U = m(/* @__PURE__ */ new Map()), Q = lt((u, p) => {
    p ? U.current.set(u, p) : U.current.delete(u);
  }, []), dt = m(null), tt = m(null), W = m(null), et = m(!0);
  C(() => {
    et.current = !1;
  }, []);
  const mt = Object.keys(i), nt = bt((u, p) => {
    const E = P.current;
    if (E.folded.has(u)) return;
    const A = H.current, R = A.findIndex((vt) => t(vt) === u);
    if (R < 0) return;
    const ot = { key: u, item: A[R], index: R, kind: p && p in i ? p : mt[0] }, G = U.current.get(u), yt = document.activeElement;
    if (G && yt && G.contains(yt)) {
      const vt = Math.max(0, _t(G).indexOf(yt)), Nt = A.map(t).filter((D) => D !== u && !E.folded.has(D)), Vt = A.slice(R + 1).map(t).find((D) => Nt.includes(D)), Wt = A.slice(0, R).map(t).reverse().find((D) => Nt.includes(D)), St = Vt ?? Wt;
      if (St) {
        const D = _t(U.current.get(St));
        D[Math.min(vt, D.length - 1)]?.focus();
      } else
        W.current = { to: "undo" };
    }
    w({ type: "remove", entry: ot }), f?.([ot]);
  }), st = (u, p) => {
    w({ type: "restore", entries: u, at: performance.now() });
    const E = [...u].sort((A, R) => A.index - R.index)[0];
    p && E && (W.current = { to: "row", key: E.key });
  }, Y = bt(() => {
    const u = P.current;
    if (u.toast.phase !== "pending" || !u.batch.length) return;
    const p = [...u.batch], E = !!tt.current?.contains(document.activeElement), A = y?.(p);
    if (!Ct(A)) {
      st(p, E);
      return;
    }
    w({ type: "restoring" }), A.then(
      () => st(p, E),
      () => w({ type: "undoFailed" })
    );
  }), l = bt(() => {
    const u = P.current;
    if (!u.batch.length || u.toast.phase === "restoring") return;
    const p = [...u.batch];
    w({ type: "commit" });
    const E = () => {
      const R = new Set(p.map((G) => G.key)), ot = H.current.filter((G) => !R.has(t(G)));
      s === void 0 && L(ot), a?.(ot), w({ type: "committed", keys: [...R] });
    }, A = b?.(p);
    if (!Ct(A)) {
      E();
      return;
    }
    A.then(E, () => w({ type: "commitFailed", entries: p, text: Qe(p, i, o), at: performance.now() }));
  });
  te(v, () => ({ remove: (u, p) => nt(u, p), undo: Y, commit: l }), [nt, Y, l]), C(() => {
    if (!N) return;
    const u = (p) => {
      p.defaultPrevented || !Xt(p, "z") || sn(p.target) || P.current.toast.phase !== "pending" || (p.preventDefault(), Y());
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [N, Y]);
  const k = "token" in _.toast ? _.toast.token : null;
  C(() => {
    if (k === null) return;
    const u = setTimeout(() => w({ type: "hide", token: k }), _.toast.phase === "error" ? _n : gn);
    return () => clearTimeout(u);
  }, [k, _.toast.phase]), C(() => {
    const u = W.current;
    u && (W.current = null, u.to === "undo" ? dt.current?.focus() : _t(U.current.get(u.key))[0]?.focus());
  }), C(() => {
    const u = new Set(g.map(t)), p = [..._.folded.keys()].filter((E) => !u.has(E));
    p.length && w({ type: "committed", keys: p });
  }, [g, t, _.folded]);
  const q = Nn(_, i, o), rt = _.toast.phase === "pending" && !_.toast.undoFailed && q ? `${$t(q.message)}. ${nn(N)}` : q ? $t(q.message) : "", zt = N ? Gt() ? "⌘Z" : "Ctrl Z" : null, Zt = g.filter((u) => !_.folded.has(t(u))).length, Tt = /* @__PURE__ */ c("div", { ref: tt, className: h.toastLayer, "data-placement": M, children: /* @__PURE__ */ c(
    rn,
    {
      view: q,
      run: _.run,
      counting: _.toast.phase === "pending",
      duration: d,
      pauseOnHover: I,
      reduced: K,
      liveId: J,
      kbd: zt,
      undoRef: dt,
      onUndo: Y,
      onExpire: l,
      onEscape: l
    }
  ) });
  return /* @__PURE__ */ O("div", { className: S ? `${h.root} ${S}` : h.root, style: F, children: [
    /* @__PURE__ */ c("ul", { className: h.list, "aria-label": n, children: g.map((u) => {
      const p = t(u), E = _.restored.get(p);
      return /* @__PURE__ */ c(
        En,
        {
          item: u,
          rowKey: p,
          folded: _.folded.has(p),
          restoredAt: E?.at,
          openDelay: (E?.order ?? 0) * bn,
          appear: !et.current,
          reduced: K,
          renderItem: e,
          onRemove: nt,
          register: Q
        },
        p
      );
    }) }),
    x !== void 0 && /* @__PURE__ */ c(Mn, { show: Zt === 0, appear: !et.current, reduced: K, children: x }),
    /* @__PURE__ */ c("div", { id: J, className: h.srOnly, role: "status", "aria-live": "polite", "aria-atomic": "true", children: rt }),
    M === "viewport" && typeof document < "u" ? ee(Tt, document.body) : Tt
  ] });
}
function Nn(t, e, n) {
  const s = t.toast;
  switch (s.phase) {
    case "idle":
      return null;
    case "pending":
      return { phase: "pending", lead: "ring", undoable: !0, message: s.undoFailed ? { shape: "undo-failed", text: tn } : Ke(t.batch, e, n) };
    case "restoring":
      return { phase: "restoring", lead: "spinner", undoable: !1, message: { shape: "restoring", text: en } };
    case "restored":
      return { phase: "restored", lead: "done", undoable: !1, message: Je(s.count, n) };
    case "error":
      return { phase: "error", lead: "alert", undoable: !1, message: { shape: `error:${s.text}`, text: s.text } };
  }
}
function In({ title: t, leading: e, description: n, meta: s, actions: r, shortcuts: a, label: i, unread: o, className: d }) {
  const f = (y) => {
    if (!a || y.target !== y.currentTarget || y.metaKey || y.ctrlKey || y.altKey) return;
    const b = a[y.key] ?? a[y.key.toLowerCase()];
    b && (y.preventDefault(), b());
  };
  return /* @__PURE__ */ O("div", { className: d ? `${h.item} ${d}` : h.item, "data-unread": o || void 0, tabIndex: 0, "aria-label": i, onKeyDown: f, children: [
    e !== void 0 && /* @__PURE__ */ c("span", { className: h.leading, children: e }),
    /* @__PURE__ */ O("span", { className: h.body, children: [
      /* @__PURE__ */ c("span", { className: h.title, children: t }),
      n !== void 0 && /* @__PURE__ */ c("span", { className: h.description, children: n })
    ] }),
    (s !== void 0 || r !== void 0) && /* @__PURE__ */ O("span", { className: h.trailing, children: [
      s !== void 0 && /* @__PURE__ */ c("span", { className: h.meta, children: s }),
      r !== void 0 && /* @__PURE__ */ c("span", { className: h.actions, children: r })
    ] })
  ] });
}
function Dn({ label: t, icon: e, onClick: n }) {
  return /* @__PURE__ */ c(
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
  Rn as UndoToast,
  In as UndoToastRow,
  Dn as UndoToastRowAction
};
