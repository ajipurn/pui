import "./team-members.css";
import "./pui-foundation.css";
import { jsx as a, jsxs as d, Fragment as fe } from "react/jsx-runtime";
/* empty css                               */
import { useRef as b, useLayoutEffect as O, useState as L, useEffect as De, useReducer as Oe, useId as He } from "react";
import { Button as ee, IconButton as je } from "./button.js";
import { A as ue } from "./chunks/animated-counter-BHkXhAFd.js";
import { u as qe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SearchField as Pe } from "./search-field.js";
import { inputHints as Ge, isComposing as Ue } from "@ui-sdk/core";
import { Select as Re } from "./select.js";
import { IconX as Ye, IconAlertCircle as We, IconUserMinus as Xe, IconCheck as Ve } from "@tabler/icons-react";
import { T as Ke, a as Qe } from "./chunks/swap-HkFMuNJ0.js";
const Je = ({ size: e = 16 }) => /* @__PURE__ */ a(Ve, { size: e, "aria-hidden": "true" }), Ze = ({ size: e }) => /* @__PURE__ */ a(Ye, { size: e, "aria-hidden": "true" }), et = () => /* @__PURE__ */ a(Xe, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }), tt = () => /* @__PURE__ */ a(We, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" }), nt = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/, ge = (e) => nt.test(e);
function Ce(e) {
  return e.split("@")[0].split(/[\s._+-]+/).filter(Boolean).slice(0, 2).map((t) => t[0].toUpperCase()).join("");
}
const me = (e, t) => e.find((r) => r.value === t)?.label ?? t, Se = (e, t) => e instanceof Error && e.message ? e.message : t, ye = (e, t, r) => `${e} ${e === 1 ? t : r}`, we = (e) => `${/^[aeiou]/i.test(e) ? "an" : "a"} ${e.toLowerCase()}`, S = {
  incomplete: (e) => `“${e}” is not a complete email address`,
  alreadyMember: (e) => `${e} is already a member`,
  alreadyInvited: (e) => `${e} already has a pending invite`,
  full: (e) => `All ${e} seats are taken`,
  fullWithChips: (e) => `All ${e} seats are taken. Remove someone or revoke an invite first`,
  overSeats: (e, t) => `${ye(e, "seat", "seats")} left. Remove ${ye(t, "address", "addresses")} to send`,
  sendLabel: (e) => e > 1 ? `Send ${e} invites` : "Send invite",
  invited: (e, t) => e.length === 1 ? `Invited ${e[0]} as ${we(t)}` : `Invited ${e.length} people as ${t.toLowerCase()}s`,
  inviteFailed: "The invites could not be sent. Try again",
  chipRemoved: (e) => `Removed ${e} from the invite`,
  memberRemoved: (e, t) => `${e} was removed from ${t}`,
  removeFailed: (e) => `${e} could not be removed. Try again`,
  roleChanged: (e, t) => `${e} is now ${we(t)}`,
  roleFailed: (e) => `The role for ${e} could not be changed. Try again`,
  resent: (e) => `Invite resent to ${e}`,
  resendFailed: (e) => `The invite to ${e} could not be resent. Try again`,
  revoked: (e) => `Invite to ${e} revoked`,
  revokeFailed: (e) => `The invite to ${e} could not be revoked. Try again`,
  noMembers: (e) => `No members match “${e}”`
}, D = "cubic-bezier(0.22, 1, 0.36, 1)";
function he(e) {
  const t = 7.5 / e, r = [], c = 48;
  for (let l = 0; l <= c; l++) {
    const _ = t * l / c, g = l === c ? 1 : 1 - (1 + e * _) * Math.exp(-e * _);
    r.push(g.toFixed(4));
  }
  return { easing: `linear(${r.join(", ")})`, duration: Math.round(t * 1e3) };
}
const X = he(17), Te = he(16), $e = he(11);
function at(e) {
  const t = b(e);
  return t.current = e, t;
}
function Ie(e, t = 6, r = "ease") {
  const c = { opacity: 0, filter: "blur(4px)" }, l = { opacity: 1, filter: "blur(0px)" };
  if (r === "ease") {
    e.animate([{ ...c, transform: `translateY(${t}px)` }, { ...l, transform: "none" }], { duration: 150, easing: D });
    return;
  }
  e.animate([c, l], { duration: 130, easing: D }), e.animate([{ transform: `translateY(${t}px)` }, { transform: "none" }], Te);
}
function Me(e, t = -4, r = 4) {
  return e.animate(
    [
      { opacity: 1, filter: "blur(0px)", transform: "none" },
      { opacity: 0, filter: `blur(${r}px)`, transform: `translateY(${t}px)` }
    ],
    { duration: 120, easing: D, fill: "forwards" }
  ).finished;
}
const st = "_block_36u1u_2", rt = "_srOnly_36u1u_21", it = "_header_36u1u_34", ot = "_heading_36u1u_44", ct = "_seats_36u1u_62", lt = "_seatText_36u1u_69", ut = "_number_36u1u_77", dt = "_seatTrack_36u1u_84", ft = "_seatFill_36u1u_92", mt = "_invite_36u1u_101", ht = "_inviteLabel_36u1u_107", pt = "_inviteRow_36u1u_116", vt = "_field_36u1u_123", _t = "_fieldInner_36u1u_157", gt = "_draft_36u1u_168", yt = "_chip_36u1u_191", wt = "_chipText_36u1u_208", $t = "_chipRemove_36u1u_215", bt = "_ghost_36u1u_261", Nt = "_inviteActions_36u1u_267", kt = "_inviteRole_36u1u_274", xt = "_messageSlot_36u1u_278", Rt = "_messageInner_36u1u_282", Ct = "_message_36u1u_278", St = "_lists_36u1u_316", Tt = "_sectionHead_36u1u_320", It = "_list_36u1u_316", Mt = "_sectionTitle_36u1u_334", At = "_count_36u1u_344", Lt = "_search_36u1u_352", Et = "_row_36u1u_364", Bt = "_emptyRow_36u1u_365", Ft = "_rowInner_36u1u_410", zt = "_rowBody_36u1u_418", Dt = "_view_36u1u_423", Ot = "_role_36u1u_432", Ht = "_identity_36u1u_436", jt = "_name_36u1u_442", qt = "_you_36u1u_451", Pt = "_detail_36u1u_457", Gt = "_activeInline_36u1u_467", Ut = "_active_36u1u_467", Yt = "_owner_36u1u_477", Wt = "_spacer_36u1u_482", Xt = "_confirm_36u1u_486", Vt = "_confirmActions_36u1u_494", Kt = "_pendingAvatar_36u1u_499", Qt = "_pendingBody_36u1u_512", Jt = "_inviteEmail_36u1u_522", Zt = "_pendingActions_36u1u_535", en = "_empty_36u1u_365", tn = "_emptyLine_36u1u_551", nn = "_footer_36u1u_560", an = "_status_36u1u_570", sn = "_swap_36u1u_575", rn = "_swapText_36u1u_582", n = {
  block: st,
  srOnly: rt,
  header: it,
  heading: ot,
  seats: ct,
  seatText: lt,
  number: ut,
  seatTrack: dt,
  seatFill: ft,
  invite: mt,
  inviteLabel: ht,
  inviteRow: pt,
  field: vt,
  fieldInner: _t,
  draft: gt,
  chip: yt,
  chipText: wt,
  chipRemove: $t,
  ghost: bt,
  inviteActions: Nt,
  inviteRole: kt,
  messageSlot: xt,
  messageInner: Rt,
  message: Ct,
  lists: St,
  sectionHead: Tt,
  list: It,
  sectionTitle: Mt,
  count: At,
  search: Lt,
  row: Et,
  emptyRow: Bt,
  rowInner: Ft,
  rowBody: zt,
  view: Dt,
  role: Ot,
  identity: Ht,
  name: jt,
  you: qt,
  detail: Pt,
  activeInline: Gt,
  active: Ut,
  owner: Yt,
  spacer: Wt,
  confirm: Xt,
  confirmActions: Vt,
  pendingAvatar: Kt,
  pendingBody: Qt,
  inviteEmail: Jt,
  pendingActions: Zt,
  empty: en,
  emptyLine: tn,
  footer: nn,
  status: an,
  swap: sn,
  swapText: rn
};
function Ae(e, t, r, c = {}) {
  Qe(e, t, r, {
    enter: (l) => Ie(l, c.rise, c.settle),
    exit: (l) => Me(l, c.fall, c.blurOut),
    ghostClassName: n.ghost
  });
}
function Le({ text: e, reduced: t, className: r, fadeBlur: c }) {
  return /* @__PURE__ */ a(
    Ke,
    {
      text: e,
      reduced: t,
      className: r ? `${n.swap} ${r}` : n.swap,
      textClassName: n.swapText,
      "aria-hidden": !0,
      enter: (l) => Ie(l, 5.4),
      exit: (l) => Me(l, -4.2, c),
      ghostClassName: n.ghost
    }
  );
}
function be(e, t, r) {
  const c = at(r);
  O(() => {
    const l = e.current, _ = t.current;
    if (!l || !_) return;
    let g = _.offsetHeight, p = null;
    const m = new ResizeObserver(() => {
      const C = _.offsetHeight;
      if (Math.abs(C - g) < 0.5) return;
      const x = p ? l.getBoundingClientRect().height : g;
      p?.cancel(), p = null, g = C, !c.current && (p = l.animate([{ height: `${x}px` }, { height: `${C}px` }], X), p.onfinish = () => p = null);
    });
    return m.observe(_), () => m.disconnect();
  }, [e, t, c]);
}
function on({ id: e, members: t, invites: r, seats: c, roles: l, defaultRole: _, hint: g, reduced: p, onStatus: m, onInvite: C, onInvited: x }) {
  const [v, f] = L([]), [w, u] = L(""), [i, R] = L(null), [M, F] = L(_), [T, H] = L(!1), G = b(null), te = b(null), ne = b(null), ae = b(null), V = b(null), j = b(/* @__PURE__ */ new Map()), K = b(!1), Q = c ? v.length - c.left : 0, se = c ? c.left <= 0 ? v.length ? S.fullWithChips(c.total) : S.full(c.total) : Q > 0 ? S.overSeats(c.left, Q) : null : null, A = i ? "error" : se ? "warning" : "hint", U = i ?? se ?? g, re = v.length + (ge(w.trim().toLowerCase()) ? 1 : 0), ce = T || Q > 0 || v.length === 0 && !w.trim();
  be(te, ne, p), be(ae, V, p), Ae(V, `${A}:${U}`, p), cn(ne, v, j, K, p);
  const q = (o, N) => {
    const k = o.trim().toLowerCase();
    if (!k) return { skip: !0 };
    if (!ge(k)) return { error: S.incomplete(o.trim()), keep: !0 };
    const E = t.find((B) => B.email.toLowerCase() === k);
    return E ? { error: S.alreadyMember(E.name), keep: !1 } : r.some((B) => B.email.toLowerCase() === k) ? { error: S.alreadyInvited(k), keep: !1 } : N.includes(k) ? { skip: !0 } : { email: k };
  }, I = (o = w) => {
    const N = q(o, v);
    if ("error" in N)
      return R(N.error), N.keep || u(""), null;
    if (u(""), R(null), "skip" in N) return v;
    const k = [...v, N.email];
    return f(k), k;
  }, z = (o) => {
    f((N) => N.filter((k) => k !== o)), R(null), m(S.chipRemoved(o));
  }, Y = async () => {
    if (T) return;
    const o = w.trim() ? I() : v;
    if (!o || o.length === 0 || c && o.length > c.left) return;
    H(!0);
    try {
      await C(o, M);
    } catch (k) {
      H(!1), R(Se(k, S.inviteFailed));
      return;
    }
    const N = /* @__PURE__ */ new Map();
    for (const k of o) {
      const E = j.current.get(k);
      E?.isConnected && N.set(k, E.getBoundingClientRect());
    }
    K.current = !0, f([]), H(!1), x(o, M, N), G.current?.focus({ preventScroll: !0 });
  }, J = (o) => {
    if (Ue(o)) return;
    if (T) {
      o.key === "Enter" && o.preventDefault();
      return;
    }
    const N = w.trim() !== "";
    o.key === "," || o.key === ";" || o.key === " " && N ? (o.preventDefault(), N && I()) : o.key === "Enter" ? (o.preventDefault(), N ? I() : v.length && Y()) : o.key === "Backspace" && w === "" && v.length && (o.preventDefault(), z(v[v.length - 1]));
  }, le = (o) => {
    const N = o.clipboardData.getData("text");
    if (!/[\s,;]/.test(N.trim())) return;
    o.preventDefault();
    const k = [...v], E = [];
    let B = null;
    for (const ie of `${w} ${N}`.split(/[\s,;]+/)) {
      const W = q(ie, k);
      "email" in W ? k.push(W.email) : "error" in W && (B ??= W.error, W.keep && E.push(ie));
    }
    f(k), u(E.join(" ")), R(B);
  };
  return /* @__PURE__ */ d(
    "form",
    {
      className: n.invite,
      noValidate: !0,
      onSubmit: (o) => {
        o.preventDefault(), Y();
      },
      children: [
        /* @__PURE__ */ a("label", { className: n.inviteLabel, htmlFor: `${e}-invite`, children: "Invite people" }),
        /* @__PURE__ */ d("div", { className: n.inviteRow, children: [
          /* @__PURE__ */ a(
            "div",
            {
              ref: te,
              className: n.field,
              "data-invalid": i ? "" : void 0,
              onMouseDown: (o) => {
                o.target === G.current || o.target.closest("button") || (o.preventDefault(), G.current?.focus());
              },
              children: /* @__PURE__ */ d("div", { ref: ne, className: n.fieldInner, children: [
                v.map((o) => /* @__PURE__ */ d(
                  "span",
                  {
                    "data-chip": o,
                    className: n.chip,
                    ref: (N) => {
                      N && j.current.set(o, N);
                    },
                    children: [
                      /* @__PURE__ */ a("span", { className: n.chipText, children: o }),
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          className: n.chipRemove,
                          "aria-label": `Remove ${o}`,
                          disabled: T,
                          onClick: () => {
                            z(o), G.current?.focus();
                          },
                          children: /* @__PURE__ */ a(Ze, { size: 12 })
                        }
                      )
                    ]
                  },
                  o
                )),
                /* @__PURE__ */ a(
                  "input",
                  {
                    ref: G,
                    id: `${e}-invite`,
                    "data-draft": "",
                    className: n.draft,
                    type: "text",
                    ...Ge("email", { enter: "done" }),
                    autoComplete: "off",
                    autoCapitalize: "off",
                    spellCheck: !1,
                    placeholder: v.length ? "" : "name@example.com",
                    "aria-describedby": `${e}-message`,
                    "aria-invalid": i ? !0 : void 0,
                    readOnly: T,
                    value: w,
                    onChange: (o) => {
                      u(o.target.value), R(null);
                    },
                    onKeyDown: J,
                    onPaste: le,
                    onBlur: () => {
                      "email" in q(w, v) && I();
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ d("div", { className: n.inviteActions, children: [
            /* @__PURE__ */ a(
              Re,
              {
                rootClassName: n.inviteRole,
                label: "Invite as",
                hideLabel: !0,
                size: "sm",
                value: M,
                onValueChange: F,
                disabled: T,
                options: l.map((o) => ({ value: o.value, label: o.label, description: o.description }))
              }
            ),
            /* @__PURE__ */ a(ee, { variant: "primary", size: "sm", type: "submit", loading: T, disabled: ce && !T, children: S.sendLabel(re) })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { ref: ae, className: n.messageSlot, children: /* @__PURE__ */ a("div", { ref: V, id: `${e}-message`, className: n.messageInner, "aria-live": "polite", children: /* @__PURE__ */ d("p", { "data-swap": "", className: n.message, "data-tone": A, children: [
          A !== "hint" && /* @__PURE__ */ a(tt, {}),
          /* @__PURE__ */ a("span", { children: U })
        ] }, `${A}:${U}`) }) })
      ]
    }
  );
}
function cn(e, t, r, c, l) {
  const _ = b({ keys: t, at: /* @__PURE__ */ new Map() });
  O(() => {
    const g = e.current;
    if (!g) return;
    const p = /* @__PURE__ */ new Map();
    for (const u of t) {
      const i = r.current.get(u);
      i && p.set(u, i);
    }
    const m = g.querySelector("[data-draft]");
    m && p.set("", m);
    const C = new Map([...p].map(([u, i]) => [u, { left: i.offsetLeft, top: i.offsetTop }])), x = _.current;
    _.current = { keys: t, at: C };
    const v = c.current;
    c.current = !1;
    const f = x.keys.filter((u) => !t.includes(u)), w = f.map((u) => [u, r.current.get(u)]);
    for (const u of f) r.current.delete(u);
    if (!(l || x.keys === t)) {
      for (const [u, i] of p) {
        const R = x.at.get(u), M = C.get(u);
        if (!R) {
          i.animate(
            [
              { opacity: 0, filter: "blur(4px)" },
              { opacity: 1, filter: "blur(0px)" }
            ],
            { duration: 150, easing: D }
          ), i.animate([{ transform: "scale(0.9)" }, { transform: "none" }], X);
          continue;
        }
        const F = R.left - M.left, T = R.top - M.top;
        (Math.abs(F) > 0.5 || Math.abs(T) > 0.5) && i.animate([{ transform: `translate(${F}px, ${T}px)` }, { transform: "none" }], X);
      }
      if (!v)
        for (const [u, i] of w) {
          const R = x.at.get(u);
          !i || !R || i.isConnected || (i.classList.add(n.ghost), i.setAttribute("aria-hidden", "true"), i.inert = !0, Object.assign(i.style, { left: `${R.left}px`, top: `${R.top}px` }), g.appendChild(i), i.animate(
            [
              { opacity: 1, filter: "blur(0px)", transform: "none" },
              { opacity: 0, filter: "blur(4px)", transform: "scale(0.9)" }
            ],
            { duration: 130, easing: D, fill: "forwards" }
          ).onfinish = () => i.remove());
        }
    }
  }, [t, e, r, c, l]);
}
function Ne(e, t) {
  const r = b([]), c = b(/* @__PURE__ */ new Set()), [, l] = Oe((m) => m + 1, 0), _ = e.map((m) => ({ key: t(m), item: m, leaving: !1 })), g = new Set(_.map((m) => m.key));
  for (const m of g) c.current.delete(m);
  return r.current.forEach((m, C) => {
    if (g.has(m.key) || c.current.has(m.key)) return;
    let x = -1;
    for (let v = C - 1; v >= 0 && x < 0; v--) x = _.findIndex((f) => f.key === r.current[v].key);
    _.splice(x + 1, 0, { ...m, leaving: !0 }), g.add(m.key);
  }), O(() => {
    r.current = _;
  }), [_, (m) => {
    c.current.add(m), l();
  }];
}
function ln() {
  const e = b(!1);
  return De(() => {
    e.current = !0;
  }, []), e;
}
function pe({ leaving: e, appear: t, reduced: r, onGone: c, children: l, ..._ }) {
  const g = b(null), p = b([]), m = b(c);
  m.current = c;
  const C = () => {
    for (const f of p.current) f.cancel();
    p.current = [];
  };
  O(() => {
    const f = g.current;
    if (!f || !t || r) return;
    const w = f.offsetHeight;
    return p.current = [
      f.animate([{ height: "0px" }, { height: `${w}px` }], Te),
      f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: D })
    ], C;
  }, []);
  const x = b(!1);
  O(() => {
    const f = g.current;
    if (!f || e === x.current) return;
    if (x.current = e, e && r) {
      m.current();
      return;
    }
    const w = f.getBoundingClientRect().height, u = getComputedStyle(f).opacity;
    if (C(), !e) {
      const R = f.offsetHeight;
      p.current = [
        f.animate([{ height: `${w}px` }, { height: `${R}px` }], X),
        f.animate([{ opacity: u }, { opacity: 1 }], { duration: 160, easing: D })
      ];
      return;
    }
    const i = f.animate([{ height: `${w}px` }, { height: "0px" }], { ...X, fill: "forwards" });
    p.current = [i, f.animate([{ opacity: u }, { opacity: 0 }], { duration: 130, easing: D, fill: "forwards" })], i.onfinish = () => m.current();
  }, [e, r]);
  const v = b(r);
  return v.current = r, O(() => {
    const f = g.current, w = f?.firstElementChild;
    if (!f || !w) return;
    let u = w.getBoundingClientRect().height, i = null;
    const R = new ResizeObserver(() => {
      const M = w.getBoundingClientRect().height;
      if (Math.abs(M - u) < 0.5) return;
      const F = i?.playState === "running" ? f.getBoundingClientRect().height : u;
      u = M, i?.cancel(), i = null;
      const T = x.current || p.current.some((H) => H.playState === "running");
      v.current || T || (i = f.animate([{ height: `${F}px` }, { height: `${M}px` }], X));
    });
    return R.observe(w), () => R.disconnect();
  }, []), /* @__PURE__ */ a("li", { ref: g, inert: e || void 0, "aria-hidden": e || void 0, ..._, children: l });
}
const un = "_avatar_i6d4a_1", dn = "_md_i6d4a_13", fn = "_status_i6d4a_32", mn = "_online_i6d4a_44", hn = "_initials_i6d4a_48", oe = {
  avatar: un,
  md: dn,
  status: fn,
  online: mn,
  initials: hn
};
function pn({ name: e, photo: t, online: r }) {
  return /* @__PURE__ */ d("span", { className: `${oe.avatar} ${oe.md}`, role: "img", "aria-label": r ? `${e}, online` : e, children: [
    t ? /* @__PURE__ */ a("img", { alt: "", loading: "lazy", decoding: "async", src: t }) : /* @__PURE__ */ a("span", { className: oe.initials, "aria-hidden": "true", children: Ce(e) }),
    r && /* @__PURE__ */ a("i", { className: `${oe.status} ${oe.online}`, "aria-hidden": "true" })
  ] });
}
const vn = { settle: "spring" }, _n = 2;
function gn({ member: e, role: t, roles: r, workspace: c, confirming: l, removing: _, onRoleChange: g, onAskRemove: p, onCancel: m, onConfirm: C, ...x }) {
  const v = b(null), f = b(null), w = b(null), u = b(l);
  return Ae(v, l ? "confirm" : "view", x.reduced, vn), O(() => {
    if (u.current === l) return;
    if (u.current = l, l) {
      f.current?.focus({ preventScroll: !0 });
      return;
    }
    const i = document.activeElement;
    (!i || i === document.body || v.current?.contains(i)) && w.current?.focus({ preventScroll: !0 });
  }, [l]), /* @__PURE__ */ a(
    pe,
    {
      ...x,
      className: n.row,
      "data-confirming": l || void 0,
      onKeyDown: (i) => {
        i.key === "Escape" && l && (i.preventDefault(), m());
      },
      children: /* @__PURE__ */ a("div", { children: /* @__PURE__ */ d("div", { className: n.rowInner, children: [
        /* @__PURE__ */ a(pn, { name: e.name, photo: e.photo, online: e.online }),
        /* @__PURE__ */ a("div", { ref: v, className: n.rowBody, children: l ? /* @__PURE__ */ d("div", { "data-swap": "", className: n.confirm, children: [
          /* @__PURE__ */ d("div", { className: n.identity, children: [
            /* @__PURE__ */ d("span", { className: n.name, children: [
              "Remove ",
              e.name,
              "?"
            ] }),
            /* @__PURE__ */ d("span", { className: n.detail, children: [
              "They lose access to ",
              c,
              " right away"
            ] })
          ] }),
          /* @__PURE__ */ d("div", { className: n.confirmActions, children: [
            /* @__PURE__ */ a(ee, { ref: f, variant: "secondary", size: "sm", disabled: _, onClick: m, children: "Cancel" }),
            /* @__PURE__ */ a(ee, { variant: "danger", size: "sm", loading: _, onClick: C, children: "Remove" })
          ] })
        ] }, "confirm") : /* @__PURE__ */ d("div", { "data-swap": "", className: n.view, children: [
          /* @__PURE__ */ d("div", { className: n.identity, children: [
            /* @__PURE__ */ d("span", { className: n.name, children: [
              e.name,
              e.you && /* @__PURE__ */ a("span", { className: n.you, children: "You" })
            ] }),
            /* @__PURE__ */ a("span", { className: n.detail, children: e.email }),
            /* @__PURE__ */ a("span", { className: `${n.detail} ${n.activeInline}`, children: e.active })
          ] }),
          /* @__PURE__ */ a("span", { className: n.active, children: e.active }),
          e.owner ? /* @__PURE__ */ d(fe, { children: [
            /* @__PURE__ */ a("span", { className: n.owner, children: "Owner" }),
            /* @__PURE__ */ a("span", { className: n.spacer, "aria-hidden": "true" })
          ] }) : /* @__PURE__ */ d(fe, { children: [
            /* @__PURE__ */ a(
              Re,
              {
                rootClassName: n.role,
                label: `Role for ${e.name}`,
                hideLabel: !0,
                size: "sm",
                variant: "quiet",
                value: t,
                onValueChange: g,
                options: r.map((i) => ({ value: i.value, label: i.label, description: i.description }))
              }
            ),
            /* @__PURE__ */ a(
              je,
              {
                ref: w,
                variant: "ghost",
                size: "sm",
                "aria-label": `Remove ${e.name}`,
                "data-remove": e.id,
                onClick: p,
                children: /* @__PURE__ */ a(et, {})
              }
            )
          ] })
        ] }, "view") })
      ] }) })
    }
  );
}
function yn(e, t) {
  const r = e.querySelector(`.${n.inviteEmail}`);
  if (!r) return;
  const c = r.getBoundingClientRect();
  e.dataset.flying = "", r.animate(
    [{ transform: `translate(${t.from.left - c.left}px, ${t.from.top + 3 - c.top}px)` }, { transform: "none" }],
    $e
  ), r.animate(
    [
      { backgroundColor: "var(--pui-wash)", boxShadow: "inset 0 0 0 1px var(--pui-line)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" }
    ],
    { duration: 400, delay: 250, easing: D, fill: "backwards" }
  );
  const l = t.order * 80, _ = (g, p, m, C) => e.querySelector(g)?.animate([p, { opacity: 1, transform: "none" }], { duration: C, delay: m + l, easing: D, fill: "backwards" });
  _(`.${n.pendingAvatar}`, { opacity: 0, transform: "scale(0.7)" }, 200, 320), _(`.${n.identity} > .${n.detail}`, { opacity: 0, transform: "none" }, 250, 220), _(`.${n.pendingActions}`, { opacity: 0, transform: "translateY(4px)" }, 245, 220), window.setTimeout(() => delete e.dataset.flying, $e.duration + l);
}
function wn({ invite: e, roles: t, resend: r, revoking: c, onResend: l, onRevoke: _, ...g }) {
  const p = me(t, e.role);
  return /* @__PURE__ */ a(pe, { ...g, className: n.row, "data-invite": e.email, children: /* @__PURE__ */ a("div", { children: /* @__PURE__ */ d("div", { className: n.rowInner, children: [
    /* @__PURE__ */ a("span", { className: n.pendingAvatar, "aria-hidden": "true", children: Ce(e.email) }),
    /* @__PURE__ */ d("div", { className: n.pendingBody, children: [
      /* @__PURE__ */ d("div", { className: n.identity, children: [
        /* @__PURE__ */ a("span", { className: n.inviteEmail, children: e.email }),
        /* @__PURE__ */ d("span", { className: n.detail, children: [
          /* @__PURE__ */ d("span", { className: n.srOnly, children: [
            p,
            ", ",
            e.sent
          ] }),
          /* @__PURE__ */ a(Le, { text: `${p} · ${e.sent}`, reduced: g.reduced, fadeBlur: _n })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { className: n.pendingActions, children: [
        /* @__PURE__ */ a(
          ee,
          {
            variant: "ghost",
            size: "sm",
            loading: r === "busy",
            "aria-label": r === "sent" ? `Sent, invite to ${e.email} resent` : `Resend invite to ${e.email}`,
            "data-resend": e.id,
            onClick: l,
            children: r === "sent" ? /* @__PURE__ */ d(fe, { children: [
              /* @__PURE__ */ a(Je, { size: 15 }),
              " Sent"
            ] }) : "Resend"
          }
        ),
        /* @__PURE__ */ a(
          ee,
          {
            variant: "ghost",
            size: "sm",
            loading: c,
            "aria-label": `Revoke invite to ${e.email}`,
            "data-revoke": e.id,
            onClick: _,
            children: "Revoke"
          }
        )
      ] })
    ] })
  ] }) }) });
}
function ke({ children: e, ...t }) {
  return /* @__PURE__ */ a(pe, { ...t, className: n.emptyRow, children: /* @__PURE__ */ a("div", { children: e }) });
}
const $n = 1800, P = "empty", xe = (e, t) => new Set([...e].filter((r) => r !== t)), de = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => r !== t));
function Ln({
  workspace: e,
  seats: t,
  roles: r,
  members: c,
  invites: l,
  onInvite: _,
  onRoleChange: g,
  onRemove: p,
  onResend: m,
  onRevoke: C,
  defaultInviteRole: x = r[0]?.value ?? "",
  inviteHint: v = "Separate addresses with commas or press Enter",
  idleStatus: f = "Changes apply right away",
  className: w
}) {
  const u = He(), i = qe(), R = ln(), [M, F] = L(null), [T, H] = L(/* @__PURE__ */ new Set()), [G, te] = L(/* @__PURE__ */ new Set()), [ne, ae] = L({}), [V, j] = L({}), [K, Q] = L(""), [se, A] = L(f), U = b(/* @__PURE__ */ new Map()), re = b(null), ce = b(null), q = b(null), I = c.length + l.length, z = K.trim().toLowerCase(), Y = c.filter((s) => !z || s.name.toLowerCase().includes(z) || s.email.toLowerCase().includes(z)), J = l.filter((s) => !z || s.email.toLowerCase().includes(z)), [le, o] = Ne(
    Y.length ? Y : z ? [P] : [],
    (s) => s === P ? P : s.id
  ), [N, k] = Ne(
    J.length ? J : [P],
    (s) => s === P ? P : s.id
  ), E = b(I);
  O(() => {
    const s = E.current;
    E.current = I, !(s === I || i || t === void 0) && ce.current?.animate([{ transform: `scaleX(${Math.min(1, s / t)})` }, { transform: `scaleX(${Math.min(1, I / t)})` }], X);
  }, [I, t, i]), O(() => {
    for (const [h, $] of U.current) {
      const y = q.current?.querySelector(`li[data-invite="${CSS.escape(h)}"]`);
      y && (i || yn(y, $), U.current.delete(h));
    }
    const s = re.current;
    re.current = null, s && q.current?.querySelector(s)?.focus({ preventScroll: !0 });
  });
  const B = async (s, h) => {
    try {
      return await s(), !0;
    } catch ($) {
      return A(Se($, h)), !1;
    }
  }, ie = (s, h, $) => {
    const y = s.indexOf(h), Z = s[y + 1] ?? s[y - 1];
    re.current = Z ? `[${$}="${CSS.escape(Z.id)}"]` : "input[data-draft]";
  }, W = (s, h, $) => {
    s.forEach((y, Z) => {
      const _e = $.get(y);
      _e && U.current.set(y, { from: _e, order: Z });
    }), A(S.invited(s, me(r, h)));
  }, Ee = async (s, h) => {
    H((y) => new Set(y).add(s.id));
    const $ = await B(() => p(s), S.removeFailed(s.name));
    H((y) => xe(y, s.id)), $ && (ie(
      h.filter((y) => !y.owner),
      s,
      "data-remove"
    ), F(null), A(S.memberRemoved(s.name, e)));
  }, Be = async (s, h) => {
    ae((y) => ({ ...y, [s.id]: h }));
    const $ = await B(() => g(s, h), S.roleFailed(s.name));
    ae((y) => de(y, s.id)), $ && A(S.roleChanged(s.name, me(r, h)));
  }, Fe = async (s) => {
    if (V[s.id]) return;
    if (j(($) => ({ ...$, [s.id]: "busy" })), !await B(() => m(s), S.resendFailed(s.email))) {
      j(($) => de($, s.id));
      return;
    }
    j(($) => ({ ...$, [s.id]: "sent" })), A(S.resent(s.email)), window.setTimeout(() => j(($) => de($, s.id)), $n);
  }, ze = async (s, h) => {
    te((y) => new Set(y).add(s.id));
    const $ = await B(() => C(s), S.revokeFailed(s.email));
    te((y) => xe(y, s.id)), $ && (ie(h, s, "data-revoke"), A(S.revoked(s.email)));
  }, ve = R.current;
  return /* @__PURE__ */ d("section", { ref: q, className: [n.block, w].filter(Boolean).join(" "), "aria-labelledby": `${u}-title`, children: [
    /* @__PURE__ */ d("header", { className: n.header, children: [
      /* @__PURE__ */ d("div", { className: n.heading, children: [
        /* @__PURE__ */ a("h2", { id: `${u}-title`, children: "Members" }),
        /* @__PURE__ */ d("p", { children: [
          "Manage who can work in the ",
          e,
          " workspace."
        ] })
      ] }),
      t !== void 0 && /* @__PURE__ */ d("div", { className: n.seats, children: [
        /* @__PURE__ */ d("p", { className: n.seatText, children: [
          /* @__PURE__ */ a("span", { className: n.number, children: /* @__PURE__ */ a(ue, { value: String(I), reduced: i }) }),
          " ",
          "of ",
          t,
          " seats"
        ] }),
        /* @__PURE__ */ a(
          "div",
          {
            className: n.seatTrack,
            role: "meter",
            "aria-label": "Seats used",
            "aria-valuemin": 0,
            "aria-valuemax": t,
            "aria-valuenow": I,
            "aria-valuetext": `${I} of ${t} seats used`,
            children: /* @__PURE__ */ a("span", { ref: ce, className: n.seatFill, style: { transform: `scaleX(${Math.min(1, I / t)})` } })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a(
      on,
      {
        id: u,
        members: c,
        invites: l,
        seats: t === void 0 ? void 0 : { total: t, left: t - I },
        roles: r,
        defaultRole: x,
        hint: v,
        reduced: i,
        onStatus: A,
        onInvite: _,
        onInvited: W
      }
    ),
    /* @__PURE__ */ d("div", { className: n.lists, children: [
      /* @__PURE__ */ d("div", { className: n.sectionHead, children: [
        /* @__PURE__ */ d("h3", { id: `${u}-members`, className: n.sectionTitle, children: [
          "Members",
          " ",
          /* @__PURE__ */ a("span", { className: n.count, children: /* @__PURE__ */ a(ue, { value: String(Y.length), reduced: i }) })
        ] }),
        /* @__PURE__ */ a("div", { className: n.search, children: /* @__PURE__ */ a(Pe, { label: "Search people", hideLabel: !0, size: "sm", placeholder: "Search by name or email", value: K, onValueChange: Q }) })
      ] }),
      /* @__PURE__ */ a("ul", { className: n.list, "aria-labelledby": `${u}-members`, children: le.map(({ key: s, item: h, leaving: $ }) => {
        const y = { leaving: $, appear: ve, reduced: i, onGone: () => o(s) };
        return h === P ? /* @__PURE__ */ a(ke, { ...y, children: /* @__PURE__ */ d("div", { className: n.empty, children: [
          /* @__PURE__ */ a("p", { children: S.noMembers(K.trim()) }),
          /* @__PURE__ */ a(
            ee,
            {
              variant: "secondary",
              size: "sm",
              onClick: () => {
                Q(""), q.current?.querySelector('input[type="search"]')?.focus();
              },
              children: "Clear search"
            }
          )
        ] }) }, s) : /* @__PURE__ */ a(
          gn,
          {
            ...y,
            member: h,
            role: ne[h.id] ?? h.role,
            roles: r,
            workspace: e,
            confirming: M === h.id && !$,
            removing: T.has(h.id),
            onRoleChange: (Z) => Be(h, Z),
            onAskRemove: () => F(h.id),
            onCancel: () => F(null),
            onConfirm: () => Ee(h, Y)
          },
          s
        );
      }) }),
      /* @__PURE__ */ a("div", { className: n.sectionHead, children: /* @__PURE__ */ d("h3", { id: `${u}-pending`, className: n.sectionTitle, children: [
        "Pending invites",
        " ",
        /* @__PURE__ */ a("span", { className: n.count, children: /* @__PURE__ */ a(ue, { value: String(J.length), reduced: i }) })
      ] }) }),
      /* @__PURE__ */ a("ul", { className: n.list, "aria-labelledby": `${u}-pending`, children: N.map(({ key: s, item: h, leaving: $ }) => {
        const y = { leaving: $, appear: ve, reduced: i, onGone: () => k(s) };
        return h === P ? /* @__PURE__ */ a(ke, { ...y, children: /* @__PURE__ */ a("p", { className: n.emptyLine, children: z ? "No invites match your search" : "No pending invites" }) }, s) : /* @__PURE__ */ a(
          wn,
          {
            ...y,
            invite: h,
            roles: r,
            resend: V[h.id],
            revoking: G.has(h.id),
            onResend: () => Fe(h),
            onRevoke: () => ze(h, J)
          },
          s
        );
      }) })
    ] }),
    /* @__PURE__ */ d("footer", { className: n.footer, children: [
      /* @__PURE__ */ a("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: se }),
      /* @__PURE__ */ a("span", { className: n.status, children: /* @__PURE__ */ a(Le, { text: se, reduced: i }) })
    ] })
  ] });
}
export {
  Ln as TeamMembers
};
