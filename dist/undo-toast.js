import "./undo-toast.css";
import "./pui-foundation.css";
import { jsxs as F, jsx as i, Fragment as It } from "react/jsx-runtime";
import { useState as G, useCallback as lt, useRef as m, useLayoutEffect as I, useEffect as R, memo as Wt, useReducer as Xt, useId as Jt, useImperativeHandle as Qt } from "react";
import { createPortal as te } from "react-dom";
import { u as ee } from "./chunks/use-reduced-motion-K9i__c_f.js";
/* empty css                               */
function ut({ size: t, strokeWidth: e = 1.75, name: n, children: s, ...r }) {
  return /* @__PURE__ */ i(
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
const ne = ({ size: t = 16 }) => /* @__PURE__ */ F(ut, { size: t, name: "archive", children: [
  /* @__PURE__ */ i("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ i("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ i("path", { d: "M10 12h4" })
] }), se = ({ size: t = 16 }) => /* @__PURE__ */ F(ut, { size: t, name: "trash lucide-trash-2", children: [
  /* @__PURE__ */ i("path", { d: "M10 11v6" }),
  /* @__PURE__ */ i("path", { d: "M14 11v6" }),
  /* @__PURE__ */ i("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
  /* @__PURE__ */ i("path", { d: "M3 6h18" }),
  /* @__PURE__ */ i("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), re = () => /* @__PURE__ */ i(ut, { size: 16, strokeWidth: 2, name: "check", children: /* @__PURE__ */ i("path", { d: "M20 6 9 17l-5-5" }) }), oe = () => /* @__PURE__ */ F(ut, { size: 16, strokeWidth: 2, name: "circle-alert", children: [
  /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ i("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ i("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), ae = ({ className: t }) => /* @__PURE__ */ i(ut, { size: 16, strokeWidth: 2, name: "loader-circle", className: `lucide lucide-loader-circle${t ? ` ${t}` : ""}`, children: /* @__PURE__ */ i("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Lt = { type: "spring", stiffness: 330, damping: 37 }, B = { type: "spring", stiffness: 330, damping: 37 }, W = { type: "spring", stiffness: 650, damping: 50 };
function pt(t, e, n, s) {
  const r = (o, c, a) => 3 * o * a * (1 - a) ** 2 + 3 * c * a * a * (1 - a) + a ** 3;
  return (o) => {
    if (o <= 0) return 0;
    if (o >= 1) return 1;
    let c = 0, a = 1;
    for (let d = 0; d < 24; d++) {
      const p = (c + a) / 2;
      r(t, n, p) < o ? c = p : a = p;
    }
    return r(e, s, (c + a) / 2);
  };
}
const ie = pt(0.16, 1, 0.3, 1), ce = pt(0.7, 0, 0.84, 0), le = pt(0.22, 1, 0.36, 1), kt = pt(0, 0, 0.58, 1), ue = (t) => t, K = (t, e, n = 0) => ({ type: "tween", duration: t, ease: e, delay: n }), Et = (t = 0) => K(0.2, kt, t), de = 1 / 1e3;
class he {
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
      const p = Math.min(1, (e - n.startAt - r) / (s.duration * 1e3)), y = n.from + (this.target - n.from) * s.ease(p), b = Math.max(1e-3, (e - n.lastTime) / 1e3);
      return this.v = (y - this.x) / b, this.x = y, n.lastTime = e, p >= 1 ? this.finish() : !0;
    }
    const o = Math.max(n.lastTime, n.startAt + r);
    let c = Math.min(0.064, (e - o) / 1e3);
    for (n.lastTime = e; c > 1e-9; ) {
      const p = Math.min(de, c);
      this.v += (-s.stiffness * (this.x - this.target) - s.damping * this.v) * p, this.x += this.v * p, c -= p;
    }
    const a = Math.max(Math.abs(this.target - n.from), 1e-3), d = Math.max(1e-4, a * 5e-4);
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
const it = /* @__PURE__ */ new Set();
let ft = 0;
function Dt(t) {
  ft = 0;
  for (const e of [...it]) e.tick(t) || it.delete(e);
  it.size && (ft = requestAnimationFrame(Dt));
}
function fe(t) {
  it.add(t), ft || (ft = requestAnimationFrame(Dt));
}
class Z {
  constructor(e, n) {
    this.render = n, this.tracks = Object.fromEntries(Object.entries(e).map(([s, r]) => [s, new he(r)]));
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
    return r.length ? new Promise((o) => {
      let c = r.length, a = !0;
      for (const [d, p] of r) {
        const y = "type" in n ? n : n[d];
        if (!y) {
          this.tracks[d].jump(p), --c === 0 && o(a);
          continue;
        }
        this.tracks[d].start(p, y, s, (b) => {
          a &&= b, --c === 0 && o(a);
        });
      }
      fe(this), c === 0 && this.render(this.values());
    }) : Promise.resolve(!0);
  }
  stop() {
    for (const e of Object.values(this.tracks))
      e.run?.done(!1), e.run = null, e.v = 0, e.target = e.x;
    it.delete(this);
  }
  /** @internal Steps every track; returns true while any is moving. */
  tick(e) {
    let n = !1;
    for (const s of Object.values(this.tracks)) s.step(e) && (n = !0);
    return this.render(this.values()), n;
  }
}
const pe = (t) => `blur(${Math.max(0, Math.round(t * 1e3) / 1e3)}px)`, me = "_root_jozqu_1", ye = "_toastLayer_jozqu_2", ge = "_list_jozqu_43", ve = "_row_jozqu_50", _e = "_rowInner_jozqu_55", be = "_flash_jozqu_61", xe = "_item_jozqu_91", we = "_leading_jozqu_113", ke = "_body_jozqu_119", Ee = "_title_jozqu_125", Me = "_description_jozqu_126", Te = "_trailing_jozqu_141", je = "_meta_jozqu_147", Ne = "_actions_jozqu_148", Le = "_rowAction_jozqu_197", Se = "_empty_jozqu_231", qe = "_toastShell_jozqu_253", ze = "_toast_jozqu_2", Fe = "_lead_jozqu_113", $e = "_leadFace_jozqu_286", Ae = "_spin_jozqu_306", Oe = "_countdown_jozqu_316", Re = "_ring_jozqu_324", Ie = "_ringTrack_jozqu_333", De = "_ringFill_jozqu_334", Ce = "_seconds_jozqu_348", He = "_roll_jozqu_356", Ue = "_rollDigit_jozqu_362", Pe = "_message_jozqu_366", Ye = "_messageFace_jozqu_374", Ge = "_undo_jozqu_382", Be = "_kbd_jozqu_418", Ke = "_srOnly_jozqu_441", f = {
  root: me,
  toastLayer: ye,
  list: ge,
  row: ve,
  rowInner: _e,
  flash: be,
  item: xe,
  leading: we,
  body: ke,
  title: Ee,
  description: Me,
  trailing: Te,
  meta: je,
  actions: Ne,
  rowAction: Le,
  empty: Se,
  toastShell: qe,
  toast: ze,
  lead: Fe,
  leadFace: $e,
  spin: Ae,
  countdown: Oe,
  ring: Re,
  ringTrack: Ie,
  ringFill: De,
  seconds: Ce,
  roll: He,
  rollDigit: Ue,
  message: Pe,
  messageFace: Ye,
  undo: Ge,
  kbd: Be,
  srOnly: Ke
}, T = { opacity: 1, blur: 0, x: 0, y: 0, scale: 1, rotate: 0 }, at = (t) => String(Math.round(t * 1e5) / 1e5);
function ct(t, e, n, s = "px") {
  n.includes("opacity") && (t.style.opacity = at(e.opacity)), n.includes("blur") && (e.blur > 0 || t.style.filter) && (t.style.filter = pe(e.blur));
  const r = [];
  n.includes("x") && Math.abs(e.x) > 1e-4 && r.push(`translateX(${at(e.x)}px)`), n.includes("y") && Math.abs(e.y) > 1e-4 && r.push(`translateY(${at(e.y)}${s})`), n.includes("scale") && Math.abs(e.scale - 1) > 1e-6 && r.push(`scale(${at(e.scale)})`), n.includes("rotate") && Math.abs(e.rotate) > 1e-4 && r.push(`rotate(${at(e.rotate)}deg)`), n.some((o) => o === "x" || o === "y" || o === "scale" || o === "rotate") && (t.style.transform = r.length ? r.join(" ") : "none");
}
function xt(t, e) {
  const [n, s] = G(() => ({ key: t, seq: 1, layers: [{ id: 0, key: t, value: e, leaving: !1, appear: !1 }] }));
  let r = n;
  n.key !== t && (r = {
    key: t,
    seq: n.seq + 1,
    layers: [...n.layers.map((a) => a.leaving ? a : { ...a, leaving: !0 }), { id: n.seq, key: t, value: e, leaving: !1, appear: !0 }]
  }, s(r));
  const o = r.layers.map((a) => a.leaving ? a : { ...a, value: e }), c = lt((a) => s((d) => ({ ...d, layers: d.layers.filter((p) => p.id !== a) })), []);
  return [o, c];
}
function wt({ className: t, attrs: e, children: n, leaving: s, ...r }) {
  const o = m(null);
  return Ct(o, { leaving: s, ...r }), /* @__PURE__ */ i("span", { ref: o, className: t, "aria-hidden": s || void 0, ...e, children: n });
}
function Ct(t, { appear: e, leaving: n, from: s, exit: r, keys: o, transition: c = W, unit: a, reduced: d, onExited: p }) {
  const y = m(null), b = m(p);
  b.current = p;
  const j = { opacity: c, x: c, y: c, scale: c, rotate: c, blur: Et() };
  I(() => {
    const x = t.current, M = new Z({ ...T, ...e && !d ? s : {} }, (g) => ct(x, g, o, a));
    return y.current = M, M.set({}), e && !d && M.to(T, j), () => M.stop();
  }, []);
  const A = m(n);
  I(() => {
    const x = y.current;
    if (!(!x || A.current === n)) {
      if (A.current = n, !n) {
        (x.get("opacity") !== 1 || x.get("scale") !== 1) && x.to(T, j);
        return;
      }
      if (d) {
        b.current();
        return;
      }
      x.to({ ...T, ...r }, j).then((M) => M && b.current());
    }
  }, [n]);
}
function Mt(t) {
  const [e, n] = G(t);
  t && !e && n(!0);
  const s = lt(() => n(!1), []);
  return [t || e, s];
}
const Ze = ["opacity", "blur", "y"];
function Ht({ digit: t, reduced: e }) {
  const [n, s] = xt(t, t);
  return /* @__PURE__ */ i("span", { className: f.roll, children: n.map((r) => /* @__PURE__ */ i(
    wt,
    {
      className: f.rollDigit,
      appear: r.appear,
      leaving: r.leaving,
      from: { y: 80, opacity: 0, blur: 2 },
      exit: { y: -80, opacity: 0, blur: 2 },
      keys: Ze,
      unit: "%",
      reduced: e,
      onExited: () => s(r.id),
      children: r.value
    },
    r.id
  )) });
}
function St({ value: t, reduced: e }) {
  const n = String(t).split("");
  return /* @__PURE__ */ i(It, { children: n.map((s, r) => /* @__PURE__ */ i(Ht, { digit: s, reduced: e }, n.length - r)) });
}
const qt = (t) => "text" in t ? t.text : `${t.count}${t.after}`, Ve = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function Ut(t, e, n) {
  return t === 1 ? { shape: `one:${e[0]} ${n}`, text: `${Ve(e[0])} ${n}` } : { shape: `many:${e[1]} ${n}`, count: t, after: ` ${e[1]} ${n}` };
}
function Pt(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const s of Object.keys(e)) n.set(s, 0);
  for (const s of t) n.set(s.kind, (n.get(s.kind) ?? 0) + 1);
  return [...n].filter(([, s]) => s > 0);
}
function We(t, e, n) {
  const s = Pt(t, e);
  if (s.length === 1) {
    const [o, c] = s[0];
    return Ut(c, n, e[o]?.done ?? o);
  }
  const r = s.map(([o, c]) => `${c} ${e[o]?.done ?? o}`).join(", ");
  return { shape: `mixed:${r}`, text: r };
}
const Xe = (t, e) => Ut(t, e, "restored");
function Je(t, e, n) {
  const s = Pt(t, e).map(([o]) => (e[o]?.label ?? o).toLowerCase()), r = t.length === 1 ? n[0] : `${t.length} ${n[1]}`;
  return `Couldn't ${s.join(" or ")} ${r}`;
}
const Qe = "Couldn't undo, try again", tn = "Restoring", Yt = () => typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent), en = (t) => t ? `Press ${Yt() ? "Command" : "Control"} Z or the Undo button to undo.` : "Press the Undo button to undo.";
function nn(t) {
  return t instanceof HTMLElement ? t.isContentEditable || t instanceof HTMLTextAreaElement ? !0 : t instanceof HTMLInputElement ? !["button", "checkbox", "radio", "range", "submit", "reset", "color", "file", "image"].includes(t.type) : !1 : !1;
}
function sn(t) {
  const e = m(t.view);
  t.view && (e.current = t.view);
  const [n, s] = Mt(t.view !== null);
  return !n || !e.current ? null : /* @__PURE__ */ i(fn, { ...t, view: e.current, leaving: t.view === null, onGone: s });
}
class rn {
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
    this.value.to({ v: 0 }, K(e * this.duration / 1e3, ue)).then((n) => {
      !n || !this.active || (this.active = !1, this.expire());
    });
  }
}
function on() {
  const [t, e] = G(() => typeof document < "u" && document.hidden);
  return R(() => {
    const n = () => e(document.hidden);
    return document.addEventListener("visibilitychange", n), () => document.removeEventListener("visibilitychange", n);
  }, []), t;
}
const an = ["opacity", "blur", "y", "scale"], cn = { opacity: 0, blur: 4, y: 18, scale: 0.94 }, ln = { opacity: 0, blur: 2, y: 12, scale: 0.96 }, zt = { opacity: B, y: B, scale: B, blur: Et() }, vt = K(0.15, kt), un = ["opacity", "blur", "y"], dn = ["opacity", "scale", "rotate"], hn = ["opacity", "scale", "blur"], Ft = (t, e) => Math.max(1, Math.ceil(t * e / 1e3 - 1e-6));
function fn({ view: t, leaving: e, onGone: n, run: s, counting: r, duration: o, pauseOnHover: c, reduced: a, liveId: d, kbd: p, undoRef: y, onUndo: b, onExpire: j, onEscape: A }) {
  const x = m(null), M = m(null), g = m(null), N = m(null), S = m(null), q = m(!1), [L, v] = G(() => Ft(1, o)), D = m(L), _ = m(j);
  _.current = j;
  const w = m(null);
  w.current || (w.current = new rn(
    o,
    (l) => {
      g.current?.setAttribute("stroke-dasharray", `${l} 1`);
      const k = Ft(l, o);
      k !== D.current && (D.current = k, v(k));
    },
    () => _.current()
  )), I(() => {
    const l = x.current, k = new Z({ ...T, ...a ? { opacity: 0 } : cn }, (rt) => ct(l, rt, an));
    N.current = k, k.set({}), k.to(T, a ? vt : zt);
    const P = M.current;
    return S.current = new Z({ ...T }, (rt) => ct(P, rt, ["scale"])), S.current.set({}), q.current = !0, () => {
      k.stop(), S.current?.stop(), w.current?.stop();
    };
  }, []);
  const C = m(e);
  I(() => {
    const l = N.current;
    !l || C.current === e || (C.current = e, e ? (w.current?.stop(), l.to(a ? { opacity: 0 } : ln, a ? vt : K(0.15, ce)).then((k) => k && n())) : l.to(T, a ? vt : zt));
  }, [e, a, n]), R(() => {
    const l = w.current;
    if (!r || e) {
      l.stop();
      return;
    }
    const k = l.running;
    l.start(!a), k && !a && S.current?.to({ scale: 1 }, { ...W, velocity: 0.9 });
  }, [s, r, e, a]);
  const [X, J] = G(!1), [H, Q] = G(!1), dt = on(), tt = c && (X || H) || dt;
  R(() => w.current.setPaused(tt), [tt]);
  const [V, et] = xt(t.lead, t.lead), [mt, nt] = xt(t.message.shape, t.message), [st, U] = Mt(t.undoable && !e);
  return R(() => {
    Q(!!M.current?.contains(document.activeElement));
  }, [st, t.phase]), /* @__PURE__ */ i("div", { ref: x, className: f.toastShell, children: /* @__PURE__ */ F(
    "div",
    {
      ref: M,
      className: f.toast,
      "data-phase": t.phase,
      role: "group",
      "aria-label": "Undo",
      "aria-describedby": d,
      onPointerEnter: (l) => l.pointerType === "mouse" && J(!0),
      onPointerLeave: () => J(!1),
      onFocus: () => Q(!0),
      onBlur: (l) => !l.currentTarget.contains(l.relatedTarget) && Q(!1),
      onKeyDown: (l) => {
        l.key === "Escape" && (l.preventDefault(), A());
      },
      children: [
        /* @__PURE__ */ i("span", { className: f.lead, "aria-hidden": "true", children: V.map((l) => /* @__PURE__ */ i(
          wt,
          {
            className: f.leadFace,
            attrs: { "data-lead": l.value },
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, scale: 0.5, rotate: l.value === "done" ? -45 : 0 },
            exit: { opacity: 0, scale: 0.5 },
            keys: dn,
            reduced: a,
            onExited: () => et(l.id),
            children: l.value === "ring" ? /* @__PURE__ */ F("span", { className: f.countdown, children: [
              /* @__PURE__ */ F("svg", { viewBox: "0 0 24 24", className: f.ring, children: [
                /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "10", className: f.ringTrack }),
                /* @__PURE__ */ i("circle", { ref: l.leaving ? void 0 : g, cx: "12", cy: "12", r: "10", className: f.ringFill, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" })
              ] }),
              /* @__PURE__ */ i("span", { className: f.seconds, children: L > 9 ? /* @__PURE__ */ i(St, { value: L, reduced: a }) : /* @__PURE__ */ i(Ht, { digit: String(L), reduced: a }) })
            ] }) : l.value === "done" ? /* @__PURE__ */ i(re, {}) : l.value === "alert" ? /* @__PURE__ */ i(oe, {}) : /* @__PURE__ */ i(ae, { className: f.spin })
          },
          l.id
        )) }),
        /* @__PURE__ */ i("span", { className: f.message, children: mt.map((l) => /* @__PURE__ */ i(
          wt,
          {
            className: f.messageFace,
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, blur: 2, y: 8 },
            exit: { opacity: 0, blur: 2, y: -8 },
            keys: un,
            reduced: a,
            onExited: () => nt(l.id),
            children: "text" in l.value ? l.value.text : /* @__PURE__ */ F(It, { children: [
              /* @__PURE__ */ i(St, { value: l.value.count, reduced: a }),
              l.value.after
            ] })
          },
          l.id
        )) }),
        st && /* @__PURE__ */ i(pn, { buttonRef: y, appear: q.current, leaving: !t.undoable || e, reduced: a, kbd: p, onClick: b, onGone: U })
      ]
    }
  ) });
}
function pn({ buttonRef: t, appear: e, leaving: n, reduced: s, kbd: r, onClick: o, onGone: c }) {
  const a = m(null);
  return Ct(a, { appear: e, leaving: n, from: { opacity: 0, scale: 0.9, blur: 2 }, exit: { opacity: 0, scale: 0.9, blur: 2 }, keys: hn, reduced: s, onExited: c }), /* @__PURE__ */ F(
    "button",
    {
      ref: (d) => {
        a.current = d, n ? t.current === d && (t.current = null) : t.current = d;
      },
      type: "button",
      className: f.undo,
      "aria-keyshortcuts": "Meta+Z Control+Z",
      tabIndex: n ? -1 : 0,
      onClick: o,
      children: [
        "Undo",
        r && /* @__PURE__ */ i("kbd", { className: f.kbd, "aria-hidden": "true", children: r })
      ]
    }
  );
}
const mn = {
  archive: { label: "Archive", done: "archived", icon: /* @__PURE__ */ i(ne, {}) },
  delete: { label: "Delete", done: "deleted", icon: /* @__PURE__ */ i(se, {}) }
}, yn = ["item", "items"], gn = 2e3, vn = 4e3, _n = 0.035, $t = 0.06;
function Gt(t, e) {
  const n = new Map(t);
  for (const s of e) n.delete(s);
  return n;
}
function At(t, e, n) {
  const s = new Map(t.restored);
  return [...e].sort((r, o) => r.index - o.index).forEach((r, o) => s.set(r.key, { at: n, order: o })), { folded: Gt(t.folded, e.map((r) => r.key)), restored: s };
}
function bn(t, e) {
  switch (e.type) {
    case "remove": {
      const n = new Map(t.folded).set(e.entry.key, e.entry.kind), s = t.toast.phase === "restoring";
      return { ...t, folded: n, batch: [...t.batch, e.entry], toast: s ? t.toast : { phase: "pending", undoFailed: !1 }, run: s ? t.run : t.run + 1 };
    }
    case "restoring":
      return { ...t, toast: { phase: "restoring" } };
    case "restore": {
      const n = new Set(e.entries.map((c) => c.key)), s = t.batch.filter((c) => !n.has(c.key)), r = t.token + 1, o = s.length ? { phase: "pending", undoFailed: !1 } : { phase: "restored", count: e.entries.length, token: r };
      return { ...t, ...At(t, e.entries, e.at), batch: s, toast: o, run: s.length ? t.run + 1 : t.run, token: r };
    }
    case "undoFailed":
      return { ...t, toast: { phase: "pending", undoFailed: !0 }, run: t.run + 1 };
    case "commit":
      return { ...t, batch: [], toast: { phase: "idle" } };
    case "committed":
      return { ...t, folded: Gt(t.folded, e.keys) };
    case "commitFailed": {
      const n = t.token + 1, s = t.toast.phase === "pending" || t.toast.phase === "restoring";
      return { ...t, ...At(t, e.entries, e.at), toast: s ? t.toast : { phase: "error", text: e.text, token: n }, token: n };
    }
    case "hide":
      return "token" in t.toast && t.toast.token === e.token ? { ...t, toast: { phase: "idle" } } : t;
  }
}
const xn = ["opacity", "blur", "x", "scale"], Ot = { opacity: 0, blur: 2, x: 28, scale: 0.985 }, ht = (t) => parseFloat(getComputedStyle(t).height) || t.offsetHeight;
function _t(t) {
  return t ? [...t.querySelectorAll('[tabindex]:not([tabindex="-1"]), button:not([disabled]), a[href], input:not([disabled]), select, textarea')] : [];
}
function wn({ item: t, rowKey: e, folded: n, restoredAt: s, openDelay: r, appear: o, reduced: c, renderItem: a, onRemove: d, register: p }) {
  const y = m(null), b = m(null), j = m(null), A = m(null);
  I(() => {
    const g = y.current, N = b.current, S = () => {
      g.style.height = "auto";
    }, q = new Z({ h: n || o ? 0 : ht(N) }, ({ h: v }) => {
      g.style.height = `${v}px`;
    }), L = new Z({ ...T, ...n ? Ot : o && !c ? { opacity: 0, x: 28 } : {} }, (v) => ct(N, v, xn));
    return j.current = q, A.current = L, L.set({}), n ? q.set({}) : o && !c ? (q.set({}), q.to({ h: ht(N) }, B).then((v) => v && S()), L.to(T, { ...W, delay: $t })) : S(), () => {
      q.stop(), L.stop();
    };
  }, []);
  const x = m({ folded: n, restoredAt: s });
  I(() => {
    if (x.current.folded === n && x.current.restoredAt === s) return;
    x.current = { folded: n, restoredAt: s };
    const g = j.current, N = A.current, S = y.current;
    if (S.style.height === "auto" && g.set({ h: ht(S) }), n) {
      if (c) {
        g.set({ h: 0 }), N.set({ opacity: 0 });
        return;
      }
      N.to(Ot, K(0.15, ie)), g.to({ h: 0 }, { ...Lt, delay: 0.05 });
      return;
    }
    const q = ht(b.current), L = (D) => {
      D && (S.style.height = "auto");
    };
    if (c) {
      g.set({ h: q }), N.set(T), L(!0);
      return;
    }
    const v = r + $t;
    g.to({ h: q }, { ...Lt, delay: r }).then(L), N.to(T, { opacity: { ...W, delay: v }, x: { ...W, delay: v }, scale: { ...W, delay: v }, blur: Et(v) });
  }, [n, s]);
  const M = lt((g) => d(e, g), [d, e]);
  return /* @__PURE__ */ i(
    "li",
    {
      ref: (g) => {
        y.current = g, p(e, g);
      },
      "data-key": e,
      className: f.row,
      "aria-hidden": n || void 0,
      inert: n,
      children: /* @__PURE__ */ F("div", { ref: b, className: f.rowInner, children: [
        s !== void 0 && /* @__PURE__ */ i("span", { className: f.flash, "aria-hidden": "true" }, s),
        a(t, { remove: M, removed: n, restoredAt: s })
      ] })
    }
  );
}
const kn = Wt(wn);
function En({ show: t, appear: e, reduced: n, children: s }) {
  const [r, o] = Mt(t);
  return r ? /* @__PURE__ */ i(Mn, { leaving: !t, appear: e, reduced: n, onGone: o, children: s }) : null;
}
function Mn({ leaving: t, appear: e, reduced: n, onGone: s, children: r }) {
  const o = m(null), c = m(null);
  I(() => {
    const d = o.current, p = new Z({ ...T, ...e ? { opacity: 0, y: n ? 0 : 6 } : {} }, (y) => ct(d, y, ["opacity", "y"]));
    return c.current = p, p.set({}), e && p.to(T, { ...B, delay: 0.18 }), () => p.stop();
  }, []);
  const a = m(t);
  return I(() => {
    const d = c.current;
    a.current !== t && (a.current = t, t ? d.to({ opacity: 0 }, K(0.1, kt)).then((p) => p && s()) : d.to(T, { opacity: K(0.3, le), y: B }));
  }, [t, s]), /* @__PURE__ */ i("div", { ref: o, className: f.empty, "aria-hidden": t || void 0, children: r });
}
function bt(t) {
  const e = m(t);
  return I(() => {
    e.current = t;
  }), lt((...n) => e.current(...n), []);
}
const Rt = (t) => !!t && typeof t.then == "function";
function zn({
  getKey: t,
  renderItem: e,
  label: n,
  items: s,
  defaultItems: r,
  onItemsChange: o,
  actions: c = mn,
  noun: a = yn,
  duration: d = 6e3,
  onRemove: p,
  onUndo: y,
  onCommit: b,
  undoShortcut: j = !0,
  pauseOnHover: A = !0,
  empty: x,
  toastPlacement: M = "container",
  ref: g,
  className: N,
  style: S
}) {
  const [q, L] = G(r ?? []), v = s ?? q, D = m(v);
  D.current = v;
  const [_, w] = Xt(bn, void 0, () => ({ folded: /* @__PURE__ */ new Map(), batch: [], restored: /* @__PURE__ */ new Map(), toast: { phase: "idle" }, run: 0, token: 0 })), C = m(_);
  C.current = _;
  const X = ee(), J = Jt(), H = m(/* @__PURE__ */ new Map()), Q = lt((u, h) => {
    h ? H.current.set(u, h) : H.current.delete(u);
  }, []), dt = m(null), tt = m(null), V = m(null), et = m(!0);
  R(() => {
    et.current = !1;
  }, []);
  const mt = Object.keys(c), nt = bt((u, h) => {
    const E = C.current;
    if (E.folded.has(u)) return;
    const z = D.current, $ = z.findIndex((gt) => t(gt) === u);
    if ($ < 0) return;
    const ot = { key: u, item: z[$], index: $, kind: h && h in c ? h : mt[0] }, Y = H.current.get(u), yt = document.activeElement;
    if (Y && yt && Y.contains(yt)) {
      const gt = Math.max(0, _t(Y).indexOf(yt)), jt = z.map(t).filter((O) => O !== u && !E.folded.has(O)), Zt = z.slice($ + 1).map(t).find((O) => jt.includes(O)), Vt = z.slice(0, $).map(t).reverse().find((O) => jt.includes(O)), Nt = Zt ?? Vt;
      if (Nt) {
        const O = _t(H.current.get(Nt));
        O[Math.min(gt, O.length - 1)]?.focus();
      } else
        V.current = { to: "undo" };
    }
    w({ type: "remove", entry: ot }), p?.([ot]);
  }), st = (u, h) => {
    w({ type: "restore", entries: u, at: performance.now() });
    const E = [...u].sort((z, $) => z.index - $.index)[0];
    h && E && (V.current = { to: "row", key: E.key });
  }, U = bt(() => {
    const u = C.current;
    if (u.toast.phase !== "pending" || !u.batch.length) return;
    const h = [...u.batch], E = !!tt.current?.contains(document.activeElement), z = y?.(h);
    if (!Rt(z)) {
      st(h, E);
      return;
    }
    w({ type: "restoring" }), z.then(
      () => st(h, E),
      () => w({ type: "undoFailed" })
    );
  }), l = bt(() => {
    const u = C.current;
    if (!u.batch.length || u.toast.phase === "restoring") return;
    const h = [...u.batch];
    w({ type: "commit" });
    const E = () => {
      const $ = new Set(h.map((Y) => Y.key)), ot = D.current.filter((Y) => !$.has(t(Y)));
      s === void 0 && L(ot), o?.(ot), w({ type: "committed", keys: [...$] });
    }, z = b?.(h);
    if (!Rt(z)) {
      E();
      return;
    }
    z.then(E, () => w({ type: "commitFailed", entries: h, text: Je(h, c, a), at: performance.now() }));
  });
  Qt(g, () => ({ remove: (u, h) => nt(u, h), undo: U, commit: l }), [nt, U, l]), R(() => {
    if (!j) return;
    const u = (h) => {
      h.key.toLowerCase() !== "z" || !(h.metaKey || h.ctrlKey) || h.shiftKey || h.altKey || nn(h.target) || C.current.toast.phase !== "pending" || (h.preventDefault(), U());
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [j, U]);
  const k = "token" in _.toast ? _.toast.token : null;
  R(() => {
    if (k === null) return;
    const u = setTimeout(() => w({ type: "hide", token: k }), _.toast.phase === "error" ? vn : gn);
    return () => clearTimeout(u);
  }, [k, _.toast.phase]), R(() => {
    const u = V.current;
    u && (V.current = null, u.to === "undo" ? dt.current?.focus() : _t(H.current.get(u.key))[0]?.focus());
  }), R(() => {
    const u = new Set(v.map(t)), h = [..._.folded.keys()].filter((E) => !u.has(E));
    h.length && w({ type: "committed", keys: h });
  }, [v, t, _.folded]);
  const P = Tn(_, c, a), rt = _.toast.phase === "pending" && !_.toast.undoFailed && P ? `${qt(P.message)}. ${en(j)}` : P ? qt(P.message) : "", Bt = j ? Yt() ? "⌘Z" : "Ctrl Z" : null, Kt = v.filter((u) => !_.folded.has(t(u))).length, Tt = /* @__PURE__ */ i("div", { ref: tt, className: f.toastLayer, "data-placement": M, children: /* @__PURE__ */ i(
    sn,
    {
      view: P,
      run: _.run,
      counting: _.toast.phase === "pending",
      duration: d,
      pauseOnHover: A,
      reduced: X,
      liveId: J,
      kbd: Bt,
      undoRef: dt,
      onUndo: U,
      onExpire: l,
      onEscape: l
    }
  ) });
  return /* @__PURE__ */ F("div", { className: N ? `${f.root} ${N}` : f.root, style: S, children: [
    /* @__PURE__ */ i("ul", { className: f.list, "aria-label": n, children: v.map((u) => {
      const h = t(u), E = _.restored.get(h);
      return /* @__PURE__ */ i(
        kn,
        {
          item: u,
          rowKey: h,
          folded: _.folded.has(h),
          restoredAt: E?.at,
          openDelay: (E?.order ?? 0) * _n,
          appear: !et.current,
          reduced: X,
          renderItem: e,
          onRemove: nt,
          register: Q
        },
        h
      );
    }) }),
    x !== void 0 && /* @__PURE__ */ i(En, { show: Kt === 0, appear: !et.current, reduced: X, children: x }),
    /* @__PURE__ */ i("div", { id: J, className: f.srOnly, role: "status", "aria-live": "polite", "aria-atomic": "true", children: rt }),
    M === "viewport" && typeof document < "u" ? te(Tt, document.body) : Tt
  ] });
}
function Tn(t, e, n) {
  const s = t.toast;
  switch (s.phase) {
    case "idle":
      return null;
    case "pending":
      return { phase: "pending", lead: "ring", undoable: !0, message: s.undoFailed ? { shape: "undo-failed", text: Qe } : We(t.batch, e, n) };
    case "restoring":
      return { phase: "restoring", lead: "spinner", undoable: !1, message: { shape: "restoring", text: tn } };
    case "restored":
      return { phase: "restored", lead: "done", undoable: !1, message: Xe(s.count, n) };
    case "error":
      return { phase: "error", lead: "alert", undoable: !1, message: { shape: `error:${s.text}`, text: s.text } };
  }
}
function Fn({ title: t, leading: e, description: n, meta: s, actions: r, shortcuts: o, label: c, unread: a, className: d }) {
  const p = (y) => {
    if (!o || y.target !== y.currentTarget || y.metaKey || y.ctrlKey || y.altKey) return;
    const b = o[y.key] ?? o[y.key.toLowerCase()];
    b && (y.preventDefault(), b());
  };
  return /* @__PURE__ */ F("div", { className: d ? `${f.item} ${d}` : f.item, "data-unread": a || void 0, tabIndex: 0, "aria-label": c, onKeyDown: p, children: [
    e !== void 0 && /* @__PURE__ */ i("span", { className: f.leading, children: e }),
    /* @__PURE__ */ F("span", { className: f.body, children: [
      /* @__PURE__ */ i("span", { className: f.title, children: t }),
      n !== void 0 && /* @__PURE__ */ i("span", { className: f.description, children: n })
    ] }),
    (s !== void 0 || r !== void 0) && /* @__PURE__ */ F("span", { className: f.trailing, children: [
      s !== void 0 && /* @__PURE__ */ i("span", { className: f.meta, children: s }),
      r !== void 0 && /* @__PURE__ */ i("span", { className: f.actions, children: r })
    ] })
  ] });
}
function $n({ label: t, icon: e, onClick: n }) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: f.rowAction,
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
  zn as UndoToast,
  Fn as UndoToastRow,
  $n as UndoToastRowAction
};
