import "./pii-redaction.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as e, Fragment as ie } from "react/jsx-runtime";
import { c as Qe } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useId as et, useRef as I, useState as N, useEffect as re, useImperativeHandle as tt, useLayoutEffect as nt } from "react";
import { Button as be } from "./button.js";
import { T as D } from "./chunks/text-shimmer-2YCom34d.js";
import { u as at } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Switch as st } from "./switch.js";
import { S as rt } from "./chunks/swap-HkFMuNJ0.js";
const g = ({ size: t = 16, children: i, ...o }) => /* @__PURE__ */ e("svg", { xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...o, children: i }), Re = (t) => /* @__PURE__ */ c(g, { size: 14, ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "8", r: "5" }),
  /* @__PURE__ */ e("path", { d: "M20 21a8 8 0 0 0-16 0" })
] }), ot = (t) => /* @__PURE__ */ c(g, { size: 14, ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ e("path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" })
] }), it = (t) => /* @__PURE__ */ e(g, { size: 14, ...t, children: /* @__PURE__ */ e("path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" }) }), ct = (t) => /* @__PURE__ */ c(g, { size: 14, ...t, children: [
  /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
  /* @__PURE__ */ e("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
  /* @__PURE__ */ e("path", { d: "M6 14h2" })
] }), Me = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ e("path", { d: "m9 12 2 2 4-4" })
] }), lt = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }),
  /* @__PURE__ */ e("path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }),
  /* @__PURE__ */ e("path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }),
  /* @__PURE__ */ e("path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }),
  /* @__PURE__ */ e("path", { d: "M7 8h8" }),
  /* @__PURE__ */ e("path", { d: "M7 12h10" }),
  /* @__PURE__ */ e("path", { d: "M7 16h6" })
] }), dt = (t) => /* @__PURE__ */ e(g, { size: 12, fill: "currentColor", strokeWidth: "2", ...t, children: /* @__PURE__ */ e("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), xe = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), ht = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), pt = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" }),
  /* @__PURE__ */ e("path", { d: "M6 12h16" })
] }), Ie = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), ut = (t) => /* @__PURE__ */ c("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), mt = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M12 8V4H8" }),
  /* @__PURE__ */ e("rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }),
  /* @__PURE__ */ e("path", { d: "M2 14h2" }),
  /* @__PURE__ */ e("path", { d: "M20 14h2" }),
  /* @__PURE__ */ e("path", { d: "M15 13v2" }),
  /* @__PURE__ */ e("path", { d: "M9 13v2" })
] }), yt = ["name", "email", "phone", "card"], gt = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g, _t = new RegExp("(?<![\\d])\\d(?:[ -]?\\d){12,18}(?![\\d])", "g"), vt = new RegExp("(?<![\\w+]|\\d[\\s.-])(?:\\+\\d{1,3}[\\s.-]?)?(?:\\(\\d{1,4}\\)[\\s.-]?)?\\d{2,4}(?:[\\s.-]\\d{2,4}){1,4}(?![\\s.-]?\\d|\\w)", "g"), ft = /^\d{4}-\d{2}-\d{2}$/, kt = /\b(?:[Ii]['’]m|[Ii] am|[Tt]his is|[Mm]y name is)\s+([A-Z][\p{L}'-]+(?:\s+[A-Z][\p{L}'-]+){0,2})/gu, Se = (t) => t.replace(/\D/g, "");
function wt(t) {
  let i = 0;
  for (let o = 0; o < t.length; o++) {
    let n = Number(t[t.length - 1 - o]);
    o % 2 && (n *= 2, n > 9 && (n -= 9)), i += n;
  }
  return i % 10 === 0;
}
const Nt = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function bt(t, { names: i = [] } = {}) {
  const o = [];
  for (const n of t.matchAll(gt)) o.push({ type: "email", start: n.index, end: n.index + n[0].length });
  for (const n of t.matchAll(_t)) {
    const l = Se(n[0]);
    l.length >= 13 && l.length <= 19 && wt(l) && o.push({ type: "card", start: n.index, end: n.index + n[0].length });
  }
  for (const n of t.matchAll(vt)) {
    const l = Se(n[0]).length;
    l >= 7 && l <= 15 && !ft.test(n[0]) && o.push({ type: "phone", start: n.index, end: n.index + n[0].length });
  }
  for (const n of i.filter(Boolean))
    for (const l of t.matchAll(new RegExp(`(?<![\\p{L}])${Nt(n)}(?![\\p{L}])`, "gu"))) o.push({ type: "name", start: l.index, end: l.index + n.length });
  for (const n of t.matchAll(kt)) {
    const l = n.index + n[0].length - n[1].length;
    o.push({ type: "name", start: l, end: l + n[1].length });
  }
  return Ae(o);
}
function Ae(t) {
  const i = [...t].sort((n, l) => n.start - l.start || l.end - n.end), o = [];
  for (const n of i) n.end > n.start && (!o.length || n.start >= o[o.length - 1].end) && o.push(n);
  return o;
}
function Mt(t, i) {
  const o = { name: 0, email: 0, phone: 0, card: 0 }, n = /* @__PURE__ */ new Map(), l = [];
  let _ = "", b = 0;
  for (const h of Ae(i)) {
    if (h.start < 0 || h.end > t.length) continue;
    const M = t.slice(h.start, h.end), S = `${h.type}:${M}`;
    let w = n.get(S);
    w || (w = `[${h.type.toUpperCase()}_${++o[h.type]}]`, n.set(S, w)), l.push({ ...h, value: M, token: w }), _ += t.slice(b, h.start) + w, b = h.end;
  }
  return { prompt: _ + t.slice(b), entities: l };
}
function xt(t, i) {
  const o = new Map(i.map((n) => [n.token, n.value]));
  return t.replace(/\[(?:NAME|EMAIL|PHONE|CARD)_\d+\]/g, (n) => o.get(n) ?? n);
}
function Te(t) {
  const i = [];
  let o = 0;
  for (const n of t.matchAll(/\[(NAME|EMAIL|PHONE|CARD)_\d+\]/g))
    n.index > o && i.push({ text: t.slice(o, n.index) }), i.push({ text: n[0], type: n[1].toLowerCase() }), o = n.index + n[0].length;
  return o < t.length && i.push({ text: t.slice(o) }), i;
}
const It = "_root_14yvi_1", St = "_section_14yvi_33", Lt = "_head_14yvi_39", $t = "_swap_14yvi_49", Ct = "_swapItem_14yvi_56", Rt = "_label_14yvi_86", At = "_labelText_14yvi_96", Tt = "_toggle_14yvi_103", Et = "_toggleLabel_14yvi_110", Ot = "_well_14yvi_122", Pt = "_field_14yvi_133", zt = "_stack_14yvi_138", Dt = "_layer_14yvi_144", Ht = "_mark_14yvi_191", Wt = "_token_14yvi_206", Kt = "_types_14yvi_219", Bt = "_type_14yvi_219", Zt = "_typeIcon_14yvi_237", Ft = "_typeLabel_14yvi_247", Ut = "_typeDetail_14yvi_261", Yt = "_typeToken_14yvi_274", jt = "_typeMore_14yvi_282", Vt = "_flow_14yvi_287", Gt = "_node_14yvi_296", Xt = "_avatar_14yvi_315", qt = "_nodeLabel_14yvi_345", Jt = "_modelName_14yvi_349", Qt = "_guardIcon_14yvi_353", en = "_nodeMark_14yvi_364", tn = "_replyMark_14yvi_365", nn = "_leg_14yvi_379", an = "_legLine_14yvi_386", sn = "_legTrack_14yvi_400", rn = "_dot_14yvi_405", on = "_replyMeta_14yvi_416", cn = "_replyRestored_14yvi_422", ln = "_wellClip_14yvi_435", dn = "_replyWell_14yvi_440", hn = "_placeholder_14yvi_444", pn = "_thinking_14yvi_457", un = "_chunk_14yvi_461", mn = "_footer_14yvi_472", yn = "_status_14yvi_483", gn = "_statusSwap_14yvi_490", _n = "_statusIcon_14yvi_498", vn = "_spinner_14yvi_520", fn = "_statusLabel_14yvi_530", kn = "_actions_14yvi_534", wn = "_resetSlot_14yvi_541", Nn = "_action_14yvi_534", bn = "_srOnly_14yvi_550", Mn = "_you_14yvi_576", a = {
  root: It,
  section: St,
  head: Lt,
  swap: $t,
  swapItem: Ct,
  label: Rt,
  labelText: At,
  toggle: Tt,
  toggleLabel: Et,
  well: Ot,
  field: Pt,
  stack: zt,
  layer: Dt,
  mark: Ht,
  token: Wt,
  types: Kt,
  type: Bt,
  typeIcon: Zt,
  typeLabel: Ft,
  typeDetail: Ut,
  typeToken: Yt,
  typeMore: jt,
  flow: Vt,
  node: Gt,
  avatar: Xt,
  nodeLabel: qt,
  modelName: Jt,
  guardIcon: Qt,
  nodeMark: en,
  replyMark: tn,
  leg: nn,
  legLine: an,
  legTrack: sn,
  dot: rn,
  replyMeta: on,
  replyRestored: cn,
  wellClip: ln,
  replyWell: dn,
  placeholder: hn,
  thinking: pn,
  chunk: un,
  footer: mn,
  status: yn,
  statusSwap: gn,
  statusIcon: _n,
  spinner: vn,
  statusLabel: fn,
  actions: kn,
  resetSlot: wn,
  action: Nn,
  srOnly: bn,
  you: Mn
};
function H({ swapKey: t, children: i, className: o }) {
  return /* @__PURE__ */ e(rt, { swapKey: t, className: o ? `${a.swap} ${o}` : a.swap, itemClassName: a.swapItem, order: "enter-first", children: i });
}
const oe = {
  name: { label: "Name", Icon: Re },
  email: { label: "Email", Icon: ot },
  phone: { label: "Phone", Icon: it },
  card: { label: "Card", Icon: ct }
}, k = {
  firstHit: 380,
  hitGap: 120,
  settle: 330,
  hop: 460,
  chunk: 34,
  afterStream: 270
}, Le = [3, 4, 5, 6], xn = ["scanning", "sending", "thinking", "streaming", "restoring"], In = [], O = (t, i) => new Promise((o, n) => {
  if (i.aborted) return n(i.reason);
  const l = setTimeout(o, t);
  i.addEventListener("abort", () => (clearTimeout(l), n(i.reason)), { once: !0 });
});
function Sn(t) {
  const i = t.match(/\S+\s*/g) ?? [], o = [];
  for (let n = 0, l = 0; n < i.length; l++) {
    const _ = Le[l % Le.length];
    o.push(i.slice(n, n + _).join("")), n += _;
  }
  return o;
}
function Ln(t, i) {
  const o = new Map(i.map((n) => [n.token, n]));
  return Te(t).map((n) => {
    const l = n.type ? o.get(n.text) : void 0;
    return l ? { text: l.value, type: l.type } : { text: n.text };
  });
}
const G = (t) => ({ "--t": `var(--pr-${t})` });
function $e({ text: t }) {
  return /* @__PURE__ */ e(ie, { children: Te(t).map(
    (i, o) => i.type ? /* @__PURE__ */ e("span", { className: a.token, "data-type": i.type, style: G(i.type), children: i.text }, o) : i.text
  ) });
}
function Ce({ active: t, hop: i, reduced: o }) {
  const n = I(null), l = I(null);
  return nt(() => {
    if (!i || o || !n.current || !l.current) return;
    const _ = ["none", "translateX(100%)"], b = i.dir === "fwd" ? _ : [..._].reverse(), h = { duration: k.hop, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }, M = n.current.animate(b.map((w) => ({ transform: w })), h), S = l.current.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], h);
    return () => {
      M.cancel(), S.cancel();
    };
  }, [i, o]), /* @__PURE__ */ c("span", { className: a.leg, "data-active": t || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ e("span", { className: a.legLine }),
    i ? /* @__PURE__ */ e("span", { ref: n, className: a.legTrack, style: { transform: i.dir === "fwd" ? "translateX(100%)" : "none" }, children: /* @__PURE__ */ e("span", { ref: l, className: a.dot, style: { opacity: 0 } }) }) : null
  ] });
}
function Dn({
  message: t,
  defaultMessage: i = "",
  onMessageChange: o,
  editable: n = !0,
  names: l = In,
  detect: _,
  onSend: b,
  model: h,
  user: M,
  showOriginal: S,
  defaultShowOriginal: w = !1,
  onShowOriginalChange: Ee,
  onRedact: ce,
  onReply: le,
  onPhaseChange: de,
  ref: Oe,
  className: he
}) {
  const W = et(), P = at(), pe = I(null), ue = I(null), [Pe, ze] = N(i), f = t ?? Pe, [s, v] = N("idle"), [y, X] = N(null), [me, R] = N(0), [ye, A] = N(null), [De, K] = N(null), [T, He] = N(null), [B, q] = N(null), [We, Ke] = N(w), E = S ?? We, J = xn.includes(s), L = y?.entities ?? [], ge = h.mark ?? /* @__PURE__ */ e(mt, {}), Be = h.name.split(" ")[0], Z = I({ message: f, names: l, detect: _, onSend: b, onRedact: ce, onReply: le, entities: L, prompt: y?.prompt ?? "" });
  Z.current = { message: f, names: l, detect: _, onSend: b, onRedact: ce, onReply: le, entities: L, prompt: y?.prompt ?? "" };
  const z = I(null), _e = () => {
    z.current?.abort();
    const r = new AbortController();
    return z.current = r, r.signal;
  };
  re(() => () => z.current?.abort(), []);
  const F = (r, d) => q((p) => ({ leg: r, dir: d, n: (p?.n ?? 0) + 1 })), U = async () => {
    const r = _e(), { message: d, names: p, detect: u, onRedact: $ } = Z.current;
    A(null), K(null), R(0), v("scanning"), F(0, "fwd");
    try {
      const V = u ? await u(d, r) : bt(d, { names: p }), m = Mt(d, V);
      if (X(m), P) R(m.entities.length);
      else for (let C = 0; C < m.entities.length; C++)
        await O(C ? k.hitGap : k.firstHit, r), R(C + 1);
      await O(m.entities.length && !P ? k.settle : k.firstHit + k.settle, r), R(m.entities.length), v("redacted"), $?.(m);
    } catch {
    }
  }, Q = async () => {
    const r = _e(), { onSend: d, prompt: p, entities: u, onReply: $ } = Z.current;
    A(null), K(null), v("sending"), F(1, "fwd");
    try {
      const V = (async () => d(p, r))();
      V.catch(() => {
      }), await O(k.hop, r), v("thinking");
      let m;
      try {
        m = await V;
      } catch (x) {
        if (r.aborted) return;
        K(x instanceof Error ? x.message : String(x)), v("error");
        return;
      }
      const C = P ? [m] : Sn(m);
      v("streaming"), F(1, "back");
      for (let x = 0; x < C.length; x++)
        x && await O(k.chunk, r), He({ raw: m, chunks: C, shown: x + 1 });
      await O(k.afterStream, r), v("restoring"), F(0, "back"), await O(k.hop, r), v("done"), $?.({ raw: m, restored: xt(m, u) });
    } catch {
    }
  }, Ze = () => {
    z.current?.abort(), q(null), s === "scanning" ? (X(null), R(0), v("idle"), A("Scan stopped")) : (v("redacted"), A("Stopped. No reply was shown"));
  }, ee = I(!1), ve = (r) => {
    z.current?.abort(), X(null), R(0), A(null), K(null), q(null), v("idle"), ee.current = r;
  };
  re(() => {
    s === "idle" && ee.current && (ee.current = !1, pe.current?.focus());
  }, [s]);
  const Fe = (r) => {
    S === void 0 && Ke(r), Ee?.(r);
  }, Ue = (r) => {
    t === void 0 && ze(r), o?.(r);
  };
  tt(Oe, () => ({
    scan: () => {
      Z.current.message.trim() && U();
    },
    send: () => {
      y && (s === "redacted" || s === "error") && Q();
    },
    reset: () => ve(!1)
  }));
  const fe = I(s);
  re(() => {
    fe.current !== s && (fe.current = s, de?.(s));
  }, [s, de]);
  const Ye = (r) => {
    if (Qe(r, "enter")) {
      if (r.preventDefault(), !f.trim()) return;
      ue.current?.focus(), U();
    }
  }, te = L.length, ne = ye ?? {
    idle: f.trim() ? "Ready to scan" : "Add a message to scan",
    scanning: "Scanning for personal data",
    redacted: te ? `${te} ${te === 1 ? "item" : "items"} redacted` : "No personal data found",
    sending: "Sending the safe prompt",
    thinking: `Waiting for ${Be}`,
    streaming: "Receiving the reply",
    restoring: "Restoring your details",
    done: "Reply restored",
    error: De ?? "Something went wrong"
  }[s], ke = s === "error" ? "danger" : s === "redacted" && !ye || s === "done" ? "success" : void 0, je = `${ne}.`, Ve = J ? /* @__PURE__ */ e(ut, { className: a.spinner }) : s === "error" ? /* @__PURE__ */ e(ht, {}) : ke === "success" ? /* @__PURE__ */ e(xe, {}) : /* @__PURE__ */ e(Me, {}), Ge = s !== "idle" && s !== "scanning", Xe = (r) => {
    if (s === "idle") return { state: "idle", detail: "Not scanned" };
    const d = L.filter((u) => u.type === r);
    if ((s === "scanning" ? L.slice(0, me).filter((u) => u.type === r) : d).length) {
      const u = [...new Set(d.map(($) => $.token))];
      return { state: "found", detail: u[0], more: u.length - 1 };
    }
    return Ge ? { state: "none", detail: "None found" } : { state: "checking", detail: "Checking" };
  }, ae = s === "idle" || s === "scanning" || !y ? "Message" : E ? "Original message" : "Safe prompt", we = s === "streaming" || s === "restoring" || s === "done", Ne = !!T && (s === "restoring" || s === "done"), qe = T ? Ln(T.raw, L) : [], se = s === "streaming" ? "placeholders" : s === "restoring" || s === "done" ? "restored" : "", Y = s === "thinking", j = J ? { key: "stop", label: "Stop", icon: /* @__PURE__ */ e(dt, {}), variant: "secondary", run: Ze } : s === "redacted" ? { key: "send", label: "Send", icon: /* @__PURE__ */ e(pt, {}), variant: "primary", run: () => {
    Q();
  } } : s === "done" ? { key: "again", label: "Run again", icon: /* @__PURE__ */ e(Ie, {}), variant: "secondary", run: () => {
    U();
  } } : s === "error" ? { key: "retry", label: "Retry", icon: /* @__PURE__ */ e(Ie, {}), variant: "secondary", run: () => {
    Q();
  } } : { key: "scan", label: "Scan", icon: /* @__PURE__ */ e(lt, {}), variant: "primary", run: () => {
    U();
  } }, Je = s === "redacted" || s === "done" || s === "error";
  return /* @__PURE__ */ c("div", { className: he ? `${a.root} ${he}` : a.root, "data-phase": s, children: [
    /* @__PURE__ */ c("section", { className: a.section, "aria-label": ae, children: [
      /* @__PURE__ */ c("div", { className: a.head, children: [
        /* @__PURE__ */ e(H, { swapKey: ae, className: a.label, children: /* @__PURE__ */ e("span", { "aria-hidden": "true", children: ae }) }),
        /* @__PURE__ */ c("span", { className: a.toggle, children: [
          /* @__PURE__ */ e("label", { htmlFor: `${W}-original`, className: a.toggleLabel, "data-disabled": !y || s === "scanning" || void 0, children: "Show original" }),
          /* @__PURE__ */ e(st, { id: `${W}-original`, size: "sm", checked: E, disabled: !y || s === "scanning", onCheckedChange: Fe })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: a.well, children: /* @__PURE__ */ e("div", { className: a.stack, children: s === "idle" ? n ? /* @__PURE__ */ c(ie, { children: [
        /* @__PURE__ */ c("p", { className: a.layer, "data-on": "", "data-editing": "", "aria-hidden": "true", children: [
          f,
          "​"
        ] }),
        /* @__PURE__ */ e(
          "textarea",
          {
            ref: pe,
            className: a.field,
            spellCheck: !1,
            rows: 1,
            "aria-label": "Message to check for personal data",
            placeholder: "Paste a message with a name, email, phone number or card",
            value: f,
            onChange: (r) => {
              Ue(r.target.value), A(null);
            },
            onKeyDown: Ye
          }
        )
      ] }) : /* @__PURE__ */ e("p", { className: a.layer, "data-on": "", children: f }) : /* @__PURE__ */ c(ie, { children: [
        /* @__PURE__ */ e("p", { className: a.layer, "data-on": s === "scanning" || E || !y || void 0, "aria-hidden": s !== "scanning" && !E && !!y || void 0, children: (() => {
          const r = [];
          let d = 0;
          return L.forEach((p, u) => {
            r.push(f.slice(d, p.start));
            const $ = s !== "scanning" || u < me;
            r.push(
              /* @__PURE__ */ e("mark", { className: a.mark, "data-type": p.type, "data-hit": $ || void 0, "aria-label": `${oe[p.type].label}, redacted as ${p.token.slice(1, -1)}`, style: G(p.type), children: p.value }, u)
            ), d = p.end;
          }), r.push(f.slice(d), "​"), r;
        })() }),
        y && s !== "scanning" ? /* @__PURE__ */ e("p", { className: a.layer, "data-on": !E || void 0, "aria-hidden": E || void 0, children: /* @__PURE__ */ e($e, { text: y.prompt }) }) : null
      ] }) }) }),
      /* @__PURE__ */ e("ul", { className: a.types, "aria-label": "Detected entities", children: yt.map((r) => {
        const d = Xe(r), { Icon: p } = oe[r];
        return /* @__PURE__ */ c("li", { className: a.type, "data-type": r, "data-state": d.state, style: G(r), children: [
          /* @__PURE__ */ e(p, { className: a.typeIcon }),
          /* @__PURE__ */ e("span", { className: a.typeLabel, children: oe[r].label }),
          /* @__PURE__ */ e(H, { swapKey: `${d.state}:${d.detail}`, className: a.typeDetail, children: d.state === "found" ? /* @__PURE__ */ c("span", { className: a.typeToken, children: [
            d.detail,
            d.more ? /* @__PURE__ */ c("span", { className: a.typeMore, children: [
              " +",
              d.more
            ] }) : null
          ] }) : d.state === "checking" ? /* @__PURE__ */ e(D, { children: "Checking" }) : /* @__PURE__ */ e("span", { children: d.detail }) })
        ] }, r);
      }) })
    ] }),
    /* @__PURE__ */ c("div", { className: a.flow, "aria-hidden": "true", children: [
      /* @__PURE__ */ c("span", { className: a.node, "data-active": s === "done" || void 0, children: [
        /* @__PURE__ */ e("span", { className: a.avatar, role: "img", "aria-label": M.name, "data-fallback": M.avatar ? void 0 : "", children: M.avatar ?? /* @__PURE__ */ e(Re, {}) }),
        /* @__PURE__ */ e("span", { className: `${a.nodeLabel} ${a.you}`, children: "You" })
      ] }),
      /* @__PURE__ */ e(Ce, { active: s === "scanning" || s === "restoring", hop: B?.leg === 0 ? B : null, reduced: P }),
      /* @__PURE__ */ c("span", { className: a.node, "data-active": s === "scanning" || s === "restoring" || void 0, children: [
        /* @__PURE__ */ e(Me, { className: a.guardIcon, "data-on": y && s !== "scanning" || void 0 }),
        /* @__PURE__ */ e(D, { active: s === "scanning" || s === "restoring", className: a.nodeLabel, children: "PII guard" })
      ] }),
      /* @__PURE__ */ e(Ce, { active: s === "sending" || s === "streaming", hop: B?.leg === 1 ? B : null, reduced: P }),
      /* @__PURE__ */ c("span", { className: a.node, "data-active": Y || s === "streaming" || void 0, children: [
        /* @__PURE__ */ e("span", { className: a.nodeMark, children: ge }),
        /* @__PURE__ */ e(D, { active: Y || s === "streaming", truncate: !0, className: `${a.nodeLabel} ${a.modelName}`, children: h.name })
      ] })
    ] }),
    /* @__PURE__ */ c("section", { className: a.section, "aria-labelledby": `${W}-reply`, children: [
      /* @__PURE__ */ c("div", { className: a.head, children: [
        /* @__PURE__ */ c("span", { className: a.label, children: [
          /* @__PURE__ */ e("span", { className: a.replyMark, "aria-hidden": "true", children: ge }),
          /* @__PURE__ */ c("span", { id: `${W}-reply`, className: a.labelText, children: [
            "Reply from ",
            h.name
          ] })
        ] }),
        /* @__PURE__ */ e(H, { swapKey: se, className: a.replyMeta, children: se === "placeholders" ? /* @__PURE__ */ e("span", { children: "With placeholders" }) : se === "restored" ? /* @__PURE__ */ c("span", { className: a.replyRestored, children: [
          /* @__PURE__ */ e(xe, { width: 14, height: 14 }),
          "Restored"
        ] }) : /* @__PURE__ */ e("span", {}) })
      ] }),
      /* @__PURE__ */ e("div", { className: a.wellClip, children: /* @__PURE__ */ e("div", { className: `${a.well} ${a.replyWell}`, children: /* @__PURE__ */ c("div", { className: a.stack, children: [
        /* @__PURE__ */ e("p", { className: `${a.layer} ${a.placeholder}`, "data-on": !we || void 0, "aria-hidden": we || void 0, children: /* @__PURE__ */ e(H, { swapKey: Y ? "thinking" : "placeholder", children: Y ? /* @__PURE__ */ e(D, { className: a.thinking, children: "Thinking" }) : /* @__PURE__ */ e("span", { children: "The reply shows here, with your details put back." }) }) }),
        T ? /* @__PURE__ */ e("p", { className: a.layer, "data-on": s === "streaming" || void 0, "aria-hidden": s !== "streaming" || void 0, children: T.chunks.slice(0, T.shown).map((r, d) => /* @__PURE__ */ e("span", { className: a.chunk, children: /* @__PURE__ */ e($e, { text: r }) }, d)) }) : null,
        /* @__PURE__ */ e("p", { className: a.layer, "data-on": Ne || void 0, "aria-hidden": !Ne || void 0, children: qe.map(
          (r, d) => r.type ? /* @__PURE__ */ e("mark", { className: a.mark, "data-type": r.type, "data-hit": "", style: G(r.type), children: r.text }, d) : r.text
        ) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ c("div", { className: a.footer, children: [
      /* @__PURE__ */ e("span", { className: a.status, "data-tone": ke, children: /* @__PURE__ */ c(H, { swapKey: ne, className: a.statusSwap, children: [
        /* @__PURE__ */ e("span", { className: a.statusIcon, "aria-hidden": "true", children: Ve }),
        /* @__PURE__ */ e(D, { active: J, truncate: !0, className: a.statusLabel, children: ne })
      ] }) }),
      /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: je }),
      /* @__PURE__ */ c("span", { className: a.actions, children: [
        Je ? /* @__PURE__ */ e("span", { className: a.resetSlot, children: /* @__PURE__ */ e(be, { size: "sm", variant: "ghost", className: a.action, onClick: () => ve(!0), children: "Reset" }) }) : null,
        /* @__PURE__ */ c(
          be,
          {
            ref: ue,
            size: "sm",
            variant: j.variant,
            className: a.action,
            disabled: s === "idle" && !f.trim(),
            onClick: j.run,
            children: [
              j.icon,
              j.label
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  Dn as PiiRedaction,
  bt as detectPii,
  Mt as redactPii,
  xt as restorePii
};
