import "./pii-redaction.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as d, Fragment as re } from "react/jsx-runtime";
import { c as Ve } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useId as et, useRef as C, useState as N, useEffect as ce, useImperativeHandle as tt, useLayoutEffect as nt } from "react";
import { Button as be } from "./button.js";
import { T as W } from "./chunks/text-shimmer-2YCom34d.js";
import { u as at } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Switch as st } from "./switch.js";
import { IconAlertCircle as ct, IconSquare as ot, IconSend as rt, IconRotate as lt, IconTextScan2 as it, IconUser as dt, IconAt as pt, IconPhone as ht, IconCreditCard as ut, IconShieldCheck as mt, IconCircleCheck as yt, IconRobotFace as gt } from "@tabler/icons-react";
import { S as _t } from "./chunks/swap-BgkkopKK.js";
const f = (c, r = 16) => (o) => /* @__PURE__ */ n(c, { size: r, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...o }), xe = f(dt, 14), ft = f(pt, 14), vt = f(ht, 14), kt = f(ut, 14), Ie = f(mt), wt = f(it), Se = f(yt), Nt = f(ct), bt = f(rt), Ce = f(lt), It = f(gt), St = (c) => /* @__PURE__ */ n(ot, { size: 12, fill: "currentColor", strokeWidth: 2, "aria-hidden": "true", ...c }), Ct = (c) => /* @__PURE__ */ d("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...c, children: [
  /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ n("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Lt = ["name", "email", "phone", "card"], Mt = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g, $t = new RegExp("(?<![\\d])\\d(?:[ -]?\\d){12,18}(?![\\d])", "g"), Rt = new RegExp("(?<![\\w+]|\\d[\\s.-])(?:\\+\\d{1,3}[\\s.-]?)?(?:\\(\\d{1,4}\\)[\\s.-]?)?\\d{2,4}(?:[\\s.-]\\d{2,4}){1,4}(?![\\s.-]?\\d|\\w)", "g"), xt = /^\d{4}-\d{2}-\d{2}$/, At = /\b(?:[Ii]['’]m|[Ii] am|[Tt]his is|[Mm]y name is)\s+([A-Z][\p{L}'-]+(?:\s+[A-Z][\p{L}'-]+){0,2})/gu, Le = (c) => c.replace(/\D/g, "");
function Tt(c) {
  let r = 0;
  for (let o = 0; o < c.length; o++) {
    let e = Number(c[c.length - 1 - o]);
    o % 2 && (e *= 2, e > 9 && (e -= 9)), r += e;
  }
  return r % 10 === 0;
}
const Et = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function Ot(c, { names: r = [] } = {}) {
  const o = [];
  for (const e of c.matchAll(Mt)) o.push({ type: "email", start: e.index, end: e.index + e[0].length });
  for (const e of c.matchAll($t)) {
    const l = Le(e[0]);
    l.length >= 13 && l.length <= 19 && Tt(l) && o.push({ type: "card", start: e.index, end: e.index + e[0].length });
  }
  for (const e of c.matchAll(Rt)) {
    const l = Le(e[0]).length;
    l >= 7 && l <= 15 && !xt.test(e[0]) && o.push({ type: "phone", start: e.index, end: e.index + e[0].length });
  }
  for (const e of r.filter(Boolean))
    for (const l of c.matchAll(new RegExp(`(?<![\\p{L}])${Et(e)}(?![\\p{L}])`, "gu"))) o.push({ type: "name", start: l.index, end: l.index + e.length });
  for (const e of c.matchAll(At)) {
    const l = e.index + e[0].length - e[1].length;
    o.push({ type: "name", start: l, end: l + e[1].length });
  }
  return Ae(o);
}
function Ae(c) {
  const r = [...c].sort((e, l) => e.start - l.start || l.end - e.end), o = [];
  for (const e of r) e.end > e.start && (!o.length || e.start >= o[o.length - 1].end) && o.push(e);
  return o;
}
function Pt(c, r) {
  const o = { name: 0, email: 0, phone: 0, card: 0 }, e = /* @__PURE__ */ new Map(), l = [];
  let g = "", b = 0;
  for (const p of Ae(r)) {
    if (p.start < 0 || p.end > c.length) continue;
    const I = c.slice(p.start, p.end), L = `${p.type}:${I}`;
    let w = e.get(L);
    w || (w = `[${p.type.toUpperCase()}_${++o[p.type]}]`, e.set(L, w)), l.push({ ...p, value: I, token: w }), g += c.slice(b, p.start) + w, b = p.end;
  }
  return { prompt: g + c.slice(b), entities: l };
}
function Dt(c, r) {
  const o = new Map(r.map((e) => [e.token, e.value]));
  return c.replace(/\[(?:NAME|EMAIL|PHONE|CARD)_\d+\]/g, (e) => o.get(e) ?? e);
}
function Te(c) {
  const r = [];
  let o = 0;
  for (const e of c.matchAll(/\[(NAME|EMAIL|PHONE|CARD)_\d+\]/g))
    e.index > o && r.push({ text: c.slice(o, e.index) }), r.push({ text: e[0], type: e[1].toLowerCase() }), o = e.index + e[0].length;
  return o < c.length && r.push({ text: c.slice(o) }), r;
}
const Wt = "_root_1cvy9_1", Ht = "_section_1cvy9_26", zt = "_head_1cvy9_32", Kt = "_swap_1cvy9_42", Zt = "_swapItem_1cvy9_49", Bt = "_label_1cvy9_80", Ft = "_labelText_1cvy9_91", Ut = "_toggle_1cvy9_98", Yt = "_toggleLabel_1cvy9_105", jt = "_well_1cvy9_117", qt = "_field_1cvy9_128", Gt = "_stack_1cvy9_133", Xt = "_layer_1cvy9_139", Jt = "_mark_1cvy9_186", Qt = "_token_1cvy9_201", Vt = "_types_1cvy9_214", en = "_type_1cvy9_214", tn = "_typeIcon_1cvy9_232", nn = "_typeLabel_1cvy9_242", an = "_typeDetail_1cvy9_256", sn = "_typeToken_1cvy9_269", cn = "_typeMore_1cvy9_277", on = "_flow_1cvy9_282", rn = "_node_1cvy9_291", ln = "_avatar_1cvy9_311", dn = "_nodeLabel_1cvy9_341", pn = "_modelName_1cvy9_345", hn = "_guardIcon_1cvy9_349", un = "_nodeMark_1cvy9_360", mn = "_replyMark_1cvy9_361", yn = "_leg_1cvy9_375", gn = "_legLine_1cvy9_382", _n = "_legTrack_1cvy9_396", fn = "_dot_1cvy9_401", vn = "_replyMeta_1cvy9_412", kn = "_replyRestored_1cvy9_418", wn = "_wellClip_1cvy9_431", Nn = "_replyWell_1cvy9_436", bn = "_placeholder_1cvy9_440", In = "_thinking_1cvy9_453", Sn = "_chunk_1cvy9_457", Cn = "_footer_1cvy9_468", Ln = "_status_1cvy9_479", Mn = "_statusSwap_1cvy9_486", $n = "_statusIcon_1cvy9_494", Rn = "_spinner_1cvy9_516", xn = "_statusLabel_1cvy9_526", An = "_actions_1cvy9_530", Tn = "_resetSlot_1cvy9_537", En = "_action_1cvy9_530", On = "_srOnly_1cvy9_546", Pn = "_you_1cvy9_572", t = {
  root: Wt,
  section: Ht,
  head: zt,
  swap: Kt,
  swapItem: Zt,
  label: Bt,
  labelText: Ft,
  toggle: Ut,
  toggleLabel: Yt,
  well: jt,
  field: qt,
  stack: Gt,
  layer: Xt,
  mark: Jt,
  token: Qt,
  types: Vt,
  type: en,
  typeIcon: tn,
  typeLabel: nn,
  typeDetail: an,
  typeToken: sn,
  typeMore: cn,
  flow: on,
  node: rn,
  avatar: ln,
  nodeLabel: dn,
  modelName: pn,
  guardIcon: hn,
  nodeMark: un,
  replyMark: mn,
  leg: yn,
  legLine: gn,
  legTrack: _n,
  dot: fn,
  replyMeta: vn,
  replyRestored: kn,
  wellClip: wn,
  replyWell: Nn,
  placeholder: bn,
  thinking: In,
  chunk: Sn,
  footer: Cn,
  status: Ln,
  statusSwap: Mn,
  statusIcon: $n,
  spinner: Rn,
  statusLabel: xn,
  actions: An,
  resetSlot: Tn,
  action: En,
  srOnly: On,
  you: Pn
};
function H({ swapKey: c, children: r, className: o }) {
  return /* @__PURE__ */ n(_t, { swapKey: c, className: o ? `${t.swap} ${o}` : t.swap, itemClassName: t.swapItem, order: "enter-first", children: r });
}
const oe = {
  name: { label: "Name", Icon: xe },
  email: { label: "Email", Icon: ft },
  phone: { label: "Phone", Icon: vt },
  card: { label: "Card", Icon: kt }
}, k = {
  firstHit: 380,
  hitGap: 120,
  settle: 330,
  hop: 460,
  chunk: 34,
  afterStream: 270
}, Me = [3, 4, 5, 6], Dn = ["scanning", "sending", "thinking", "streaming", "restoring"], Wn = [], O = (c, r) => new Promise((o, e) => {
  if (r.aborted) return e(r.reason);
  const l = setTimeout(o, c);
  r.addEventListener("abort", () => (clearTimeout(l), e(r.reason)), { once: !0 });
});
function Hn(c) {
  const r = c.match(/\S+\s*/g) ?? [], o = [];
  for (let e = 0, l = 0; e < r.length; l++) {
    const g = Me[l % Me.length];
    o.push(r.slice(e, e + g).join("")), e += g;
  }
  return o;
}
function zn(c, r) {
  const o = new Map(r.map((e) => [e.token, e]));
  return Te(c).map((e) => {
    const l = e.type ? o.get(e.text) : void 0;
    return l ? { text: l.value, type: l.type } : { text: e.text };
  });
}
const G = (c) => ({ "--t": `var(--pr-${c})` });
function $e({ text: c }) {
  return /* @__PURE__ */ n(re, { children: Te(c).map(
    (r, o) => r.type ? /* @__PURE__ */ n("span", { className: t.token, "data-type": r.type, style: G(r.type), children: r.text }, o) : r.text
  ) });
}
function Re({ active: c, hop: r, reduced: o }) {
  const e = C(null), l = C(null);
  return nt(() => {
    if (!r || o || !e.current || !l.current) return;
    const g = ["none", "translateX(100%)"], b = r.dir === "fwd" ? g : [...g].reverse(), p = { duration: k.hop, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }, I = e.current.animate(b.map((w) => ({ transform: w })), p), L = l.current.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], p);
    return () => {
      I.cancel(), L.cancel();
    };
  }, [r, o]), /* @__PURE__ */ d("span", { className: t.leg, "data-active": c || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ n("span", { className: t.legLine }),
    r ? /* @__PURE__ */ n("span", { ref: e, className: t.legTrack, style: { transform: r.dir === "fwd" ? "translateX(100%)" : "none" }, children: /* @__PURE__ */ n("span", { ref: l, className: t.dot, style: { opacity: 0 } }) }) : null
  ] });
}
function Jn({
  message: c,
  defaultMessage: r = "",
  onMessageChange: o,
  editable: e = !0,
  names: l = Wn,
  detect: g,
  onSend: b,
  model: p,
  user: I,
  showOriginal: L,
  defaultShowOriginal: w = !1,
  onShowOriginalChange: Ee,
  onRedact: le,
  onReply: ie,
  onPhaseChange: de,
  ref: Oe,
  className: pe
}) {
  const z = et(), P = at(), he = C(null), ue = C(null), [Pe, De] = N(r), v = c ?? Pe, [a, _] = N("idle"), [y, X] = N(null), [me, x] = N(0), [ye, A] = N(null), [We, K] = N(null), [T, He] = N(null), [Z, J] = N(null), [ze, Ke] = N(w), E = L ?? ze, Q = Dn.includes(a), M = y?.entities ?? [], ge = p.mark ?? /* @__PURE__ */ n(It, {}), Ze = p.name.split(" ")[0], B = C({ message: v, names: l, detect: g, onSend: b, onRedact: le, onReply: ie, entities: M, prompt: y?.prompt ?? "" });
  B.current = { message: v, names: l, detect: g, onSend: b, onRedact: le, onReply: ie, entities: M, prompt: y?.prompt ?? "" };
  const D = C(null), _e = () => {
    D.current?.abort();
    const s = new AbortController();
    return D.current = s, s.signal;
  };
  ce(() => () => D.current?.abort(), []);
  const F = (s, i) => J((h) => ({ leg: s, dir: i, n: (h?.n ?? 0) + 1 })), U = async () => {
    const s = _e(), { message: i, names: h, detect: u, onRedact: $ } = B.current;
    A(null), K(null), x(0), _("scanning"), F(0, "fwd");
    try {
      const q = u ? await u(i, s) : Ot(i, { names: h }), m = Pt(i, q);
      if (X(m), P) x(m.entities.length);
      else for (let R = 0; R < m.entities.length; R++)
        await O(R ? k.hitGap : k.firstHit, s), x(R + 1);
      await O(m.entities.length && !P ? k.settle : k.firstHit + k.settle, s), x(m.entities.length), _("redacted"), $?.(m);
    } catch {
    }
  }, V = async () => {
    const s = _e(), { onSend: i, prompt: h, entities: u, onReply: $ } = B.current;
    A(null), K(null), _("sending"), F(1, "fwd");
    try {
      const q = (async () => i(h, s))();
      q.catch(() => {
      }), await O(k.hop, s), _("thinking");
      let m;
      try {
        m = await q;
      } catch (S) {
        if (s.aborted) return;
        K(S instanceof Error ? S.message : String(S)), _("error");
        return;
      }
      const R = P ? [m] : Hn(m);
      _("streaming"), F(1, "back");
      for (let S = 0; S < R.length; S++)
        S && await O(k.chunk, s), He({ raw: m, chunks: R, shown: S + 1 });
      await O(k.afterStream, s), _("restoring"), F(0, "back"), await O(k.hop, s), _("done"), $?.({ raw: m, restored: Dt(m, u) });
    } catch {
    }
  }, Be = () => {
    D.current?.abort(), J(null), a === "scanning" ? (X(null), x(0), _("idle"), A("Scan stopped")) : (_("redacted"), A("Stopped. No reply was shown"));
  }, ee = C(!1), fe = (s) => {
    D.current?.abort(), X(null), x(0), A(null), K(null), J(null), _("idle"), ee.current = s;
  };
  ce(() => {
    a === "idle" && ee.current && (ee.current = !1, he.current?.focus());
  }, [a]);
  const Fe = (s) => {
    L === void 0 && Ke(s), Ee?.(s);
  }, Ue = (s) => {
    c === void 0 && De(s), o?.(s);
  };
  tt(Oe, () => ({
    scan: () => {
      B.current.message.trim() && U();
    },
    send: () => {
      y && (a === "redacted" || a === "error") && V();
    },
    reset: () => fe(!1)
  }));
  const ve = C(a);
  ce(() => {
    ve.current !== a && (ve.current = a, de?.(a));
  }, [a, de]);
  const Ye = (s) => {
    if (Ve(s, "enter")) {
      if (s.preventDefault(), !v.trim()) return;
      ue.current?.focus(), U();
    }
  }, te = M.length, ne = ye ?? {
    idle: v.trim() ? "Ready to scan" : "Add a message to scan",
    scanning: "Scanning for personal data",
    redacted: te ? `${te} ${te === 1 ? "item" : "items"} redacted` : "No personal data found",
    sending: "Sending the safe prompt",
    thinking: `Waiting for ${Ze}`,
    streaming: "Receiving the reply",
    restoring: "Restoring your details",
    done: "Reply restored",
    error: We ?? "Something went wrong"
  }[a], ke = a === "error" ? "danger" : a === "redacted" && !ye || a === "done" ? "success" : void 0, je = `${ne}.`, qe = Q ? /* @__PURE__ */ n(Ct, { className: t.spinner }) : a === "error" ? /* @__PURE__ */ n(Nt, {}) : ke === "success" ? /* @__PURE__ */ n(Se, {}) : /* @__PURE__ */ n(Ie, {}), Ge = a !== "idle" && a !== "scanning", Xe = (s) => {
    if (a === "idle") return { state: "idle", detail: "Not scanned" };
    const i = M.filter((u) => u.type === s);
    if ((a === "scanning" ? M.slice(0, me).filter((u) => u.type === s) : i).length) {
      const u = [...new Set(i.map(($) => $.token))];
      return { state: "found", detail: u[0], more: u.length - 1 };
    }
    return Ge ? { state: "none", detail: "None found" } : { state: "checking", detail: "Checking" };
  }, ae = a === "idle" || a === "scanning" || !y ? "Message" : E ? "Original message" : "Safe prompt", we = a === "streaming" || a === "restoring" || a === "done", Ne = !!T && (a === "restoring" || a === "done"), Je = T ? zn(T.raw, M) : [], se = a === "streaming" ? "placeholders" : a === "restoring" || a === "done" ? "restored" : "", Y = a === "thinking", j = Q ? { key: "stop", label: "Stop", icon: /* @__PURE__ */ n(St, {}), variant: "secondary", run: Be } : a === "redacted" ? { key: "send", label: "Send", icon: /* @__PURE__ */ n(bt, {}), variant: "primary", run: () => {
    V();
  } } : a === "done" ? { key: "again", label: "Run again", icon: /* @__PURE__ */ n(Ce, {}), variant: "secondary", run: () => {
    U();
  } } : a === "error" ? { key: "retry", label: "Retry", icon: /* @__PURE__ */ n(Ce, {}), variant: "secondary", run: () => {
    V();
  } } : { key: "scan", label: "Scan", icon: /* @__PURE__ */ n(wt, {}), variant: "primary", run: () => {
    U();
  } }, Qe = a === "redacted" || a === "done" || a === "error";
  return /* @__PURE__ */ d("div", { className: pe ? `${t.root} ${pe}` : t.root, "data-phase": a, children: [
    /* @__PURE__ */ d("section", { className: t.section, "aria-label": ae, children: [
      /* @__PURE__ */ d("div", { className: t.head, children: [
        /* @__PURE__ */ n(H, { swapKey: ae, className: t.label, children: /* @__PURE__ */ n("span", { "aria-hidden": "true", children: ae }) }),
        /* @__PURE__ */ d("span", { className: t.toggle, children: [
          /* @__PURE__ */ n("label", { htmlFor: `${z}-original`, className: t.toggleLabel, "data-disabled": !y || a === "scanning" || void 0, children: "Show original" }),
          /* @__PURE__ */ n(st, { id: `${z}-original`, size: "sm", checked: E, disabled: !y || a === "scanning", onCheckedChange: Fe })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: t.well, children: /* @__PURE__ */ n("div", { className: t.stack, children: a === "idle" ? e ? /* @__PURE__ */ d(re, { children: [
        /* @__PURE__ */ d("p", { className: t.layer, "data-on": "", "data-editing": "", "aria-hidden": "true", children: [
          v,
          "​"
        ] }),
        /* @__PURE__ */ n(
          "textarea",
          {
            ref: he,
            className: t.field,
            spellCheck: !1,
            rows: 1,
            "aria-label": "Message to check for personal data",
            placeholder: "Paste a message with a name, email, phone number or card",
            value: v,
            onChange: (s) => {
              Ue(s.target.value), A(null);
            },
            onKeyDown: Ye
          }
        )
      ] }) : /* @__PURE__ */ n("p", { className: t.layer, "data-on": "", children: v }) : /* @__PURE__ */ d(re, { children: [
        /* @__PURE__ */ n("p", { className: t.layer, "data-on": a === "scanning" || E || !y || void 0, "aria-hidden": a !== "scanning" && !E && !!y || void 0, children: (() => {
          const s = [];
          let i = 0;
          return M.forEach((h, u) => {
            s.push(v.slice(i, h.start));
            const $ = a !== "scanning" || u < me;
            s.push(
              /* @__PURE__ */ n("mark", { className: t.mark, "data-type": h.type, "data-hit": $ || void 0, "aria-label": `${oe[h.type].label}, redacted as ${h.token.slice(1, -1)}`, style: G(h.type), children: h.value }, u)
            ), i = h.end;
          }), s.push(v.slice(i), "​"), s;
        })() }),
        y && a !== "scanning" ? /* @__PURE__ */ n("p", { className: t.layer, "data-on": !E || void 0, "aria-hidden": E || void 0, children: /* @__PURE__ */ n($e, { text: y.prompt }) }) : null
      ] }) }) }),
      /* @__PURE__ */ n("ul", { className: t.types, "aria-label": "Detected entities", children: Lt.map((s) => {
        const i = Xe(s), { Icon: h } = oe[s];
        return /* @__PURE__ */ d("li", { className: t.type, "data-type": s, "data-state": i.state, style: G(s), children: [
          /* @__PURE__ */ n(h, { className: t.typeIcon }),
          /* @__PURE__ */ n("span", { className: t.typeLabel, children: oe[s].label }),
          /* @__PURE__ */ n(H, { swapKey: `${i.state}:${i.detail}`, className: t.typeDetail, children: i.state === "found" ? /* @__PURE__ */ d("span", { className: t.typeToken, children: [
            i.detail,
            i.more ? /* @__PURE__ */ d("span", { className: t.typeMore, children: [
              " +",
              i.more
            ] }) : null
          ] }) : i.state === "checking" ? /* @__PURE__ */ n(W, { children: "Checking" }) : /* @__PURE__ */ n("span", { children: i.detail }) })
        ] }, s);
      }) })
    ] }),
    /* @__PURE__ */ d("div", { className: t.flow, "aria-hidden": "true", children: [
      /* @__PURE__ */ d("span", { className: t.node, "data-active": a === "done" || void 0, children: [
        /* @__PURE__ */ n("span", { className: t.avatar, role: "img", "aria-label": I.name, "data-fallback": I.avatar ? void 0 : "", children: I.avatar ?? /* @__PURE__ */ n(xe, {}) }),
        /* @__PURE__ */ n("span", { className: `${t.nodeLabel} ${t.you}`, children: "You" })
      ] }),
      /* @__PURE__ */ n(Re, { active: a === "scanning" || a === "restoring", hop: Z?.leg === 0 ? Z : null, reduced: P }),
      /* @__PURE__ */ d("span", { className: t.node, "data-active": a === "scanning" || a === "restoring" || void 0, children: [
        /* @__PURE__ */ n(Ie, { className: t.guardIcon, "data-on": y && a !== "scanning" || void 0 }),
        /* @__PURE__ */ n(W, { active: a === "scanning" || a === "restoring", className: t.nodeLabel, children: "PII guard" })
      ] }),
      /* @__PURE__ */ n(Re, { active: a === "sending" || a === "streaming", hop: Z?.leg === 1 ? Z : null, reduced: P }),
      /* @__PURE__ */ d("span", { className: t.node, "data-active": Y || a === "streaming" || void 0, children: [
        /* @__PURE__ */ n("span", { className: t.nodeMark, children: ge }),
        /* @__PURE__ */ n(W, { active: Y || a === "streaming", truncate: !0, className: `${t.nodeLabel} ${t.modelName}`, children: p.name })
      ] })
    ] }),
    /* @__PURE__ */ d("section", { className: t.section, "aria-labelledby": `${z}-reply`, children: [
      /* @__PURE__ */ d("div", { className: t.head, children: [
        /* @__PURE__ */ d("span", { className: t.label, children: [
          /* @__PURE__ */ n("span", { className: t.replyMark, "aria-hidden": "true", children: ge }),
          /* @__PURE__ */ d("span", { id: `${z}-reply`, className: t.labelText, children: [
            "Reply from ",
            p.name
          ] })
        ] }),
        /* @__PURE__ */ n(H, { swapKey: se, className: t.replyMeta, children: se === "placeholders" ? /* @__PURE__ */ n("span", { children: "With placeholders" }) : se === "restored" ? /* @__PURE__ */ d("span", { className: t.replyRestored, children: [
          /* @__PURE__ */ n(Se, { width: 14, height: 14 }),
          "Restored"
        ] }) : /* @__PURE__ */ n("span", {}) })
      ] }),
      /* @__PURE__ */ n("div", { className: t.wellClip, children: /* @__PURE__ */ n("div", { className: `${t.well} ${t.replyWell}`, children: /* @__PURE__ */ d("div", { className: t.stack, children: [
        /* @__PURE__ */ n("p", { className: `${t.layer} ${t.placeholder}`, "data-on": !we || void 0, "aria-hidden": we || void 0, children: /* @__PURE__ */ n(H, { swapKey: Y ? "thinking" : "placeholder", children: Y ? /* @__PURE__ */ n(W, { className: t.thinking, children: "Thinking" }) : /* @__PURE__ */ n("span", { children: "The reply shows here, with your details put back." }) }) }),
        T ? /* @__PURE__ */ n("p", { className: t.layer, "data-on": a === "streaming" || void 0, "aria-hidden": a !== "streaming" || void 0, children: T.chunks.slice(0, T.shown).map((s, i) => /* @__PURE__ */ n("span", { className: t.chunk, children: /* @__PURE__ */ n($e, { text: s }) }, i)) }) : null,
        /* @__PURE__ */ n("p", { className: t.layer, "data-on": Ne || void 0, "aria-hidden": !Ne || void 0, children: Je.map(
          (s, i) => s.type ? /* @__PURE__ */ n("mark", { className: t.mark, "data-type": s.type, "data-hit": "", style: G(s.type), children: s.text }, i) : s.text
        ) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ d("div", { className: t.footer, children: [
      /* @__PURE__ */ n("span", { className: t.status, "data-tone": ke, children: /* @__PURE__ */ d(H, { swapKey: ne, className: t.statusSwap, children: [
        /* @__PURE__ */ n("span", { className: t.statusIcon, "aria-hidden": "true", children: qe }),
        /* @__PURE__ */ n(W, { active: Q, truncate: !0, className: t.statusLabel, children: ne })
      ] }) }),
      /* @__PURE__ */ n("span", { className: t.srOnly, role: "status", "aria-live": "polite", children: je }),
      /* @__PURE__ */ d("span", { className: t.actions, children: [
        Qe ? /* @__PURE__ */ n("span", { className: t.resetSlot, children: /* @__PURE__ */ n(be, { size: "sm", variant: "ghost", className: t.action, onClick: () => fe(!0), children: "Reset" }) }) : null,
        /* @__PURE__ */ d(
          be,
          {
            ref: ue,
            size: "sm",
            variant: j.variant,
            className: t.action,
            disabled: a === "idle" && !v.trim(),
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
  Jn as PiiRedaction,
  Ot as detectPii,
  Pt as redactPii,
  Dt as restorePii
};
