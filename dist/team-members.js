import "./team-members.css";
import "./pui-foundation.css";
import { jsx as a, jsxs as m, Fragment as me } from "react/jsx-runtime";
/* empty css                               */
import { useRef as w, useLayoutEffect as O, useState as B, useEffect as De, useReducer as Oe, useId as He } from "react";
import { Button as te, IconButton as je } from "./button.js";
import { A as de } from "./chunks/animated-counter-BHkXhAFd.js";
import { u as qe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SearchField as Pe } from "./search-field.js";
import { inputHints as Ge, isComposing as Ue } from "@ui-sdk/core";
import { Select as Ce } from "./select.js";
import { IconX as Ye, IconAlertCircle as We, IconUserMinus as Xe, IconCheck as Ve } from "@tabler/icons-react";
import { T as Ke, a as Qe } from "./chunks/swap-HkFMuNJ0.js";
const Je = ({ size: e = 16 }) => /* @__PURE__ */ a(Ve, { size: e, "aria-hidden": "true" }), Ze = ({ size: e }) => /* @__PURE__ */ a(Ye, { size: e, "aria-hidden": "true" }), et = () => /* @__PURE__ */ a(Xe, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }), tt = () => /* @__PURE__ */ a(We, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" }), nt = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/, ye = (e) => nt.test(e);
function Se(e) {
  return e.split("@")[0].split(/[\s._+-]+/).filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join("");
}
const he = (e, n) => e.find((r) => r.value === n)?.label ?? n, Te = (e, n) => e instanceof Error && e.message ? e.message : n, we = (e, n, r) => `${e} ${e === 1 ? n : r}`, $e = (e) => `${/^[aeiou]/i.test(e) ? "an" : "a"} ${e.toLowerCase()}`, C = {
  incomplete: (e) => `“${e}” is not a complete email address`,
  alreadyMember: (e) => `${e} is already a member`,
  alreadyInvited: (e) => `${e} already has a pending invite`,
  full: (e) => `All ${e} seats are taken`,
  fullWithChips: (e) => `All ${e} seats are taken. Remove someone or revoke an invite first`,
  overSeats: (e, n) => `${we(e, "seat", "seats")} left. Remove ${we(n, "address", "addresses")} to send`,
  sendLabel: (e) => e > 1 ? `Send ${e} invites` : "Send invite",
  invited: (e, n) => e.length === 1 ? `Invited ${e[0]} as ${$e(n)}` : `Invited ${e.length} people as ${n.toLowerCase()}s`,
  inviteFailed: "The invites could not be sent. Try again",
  chipRemoved: (e) => `Removed ${e} from the invite`,
  memberRemoved: (e, n) => `${e} was removed from ${n}`,
  removeFailed: (e) => `${e} could not be removed. Try again`,
  roleChanged: (e, n) => `${e} is now ${$e(n)}`,
  roleFailed: (e) => `The role for ${e} could not be changed. Try again`,
  resent: (e) => `Invite resent to ${e}`,
  resendFailed: (e) => `The invite to ${e} could not be resent. Try again`,
  revoked: (e) => `Invite to ${e} revoked`,
  revokeFailed: (e) => `The invite to ${e} could not be revoked. Try again`,
  noMembers: (e) => `No members match “${e}”`
}, z = "cubic-bezier(0.22, 1, 0.36, 1)";
function pe(e) {
  const n = 7.5 / e, r = [], d = 48;
  for (let c = 0; c <= d; c++) {
    const p = n * c / d, _ = c === d ? 1 : 1 - (1 + e * p) * Math.exp(-e * p);
    r.push(_.toFixed(4));
  }
  return { easing: `linear(${r.join(", ")})`, duration: Math.round(n * 1e3) };
}
const K = pe(17), Ie = pe(16), be = pe(11);
function at(e) {
  const n = w(e);
  return n.current = e, n;
}
function Me(e, n = 6, r = "ease") {
  const d = { opacity: 0, filter: "blur(4px)" }, c = { opacity: 1, filter: "blur(0px)" };
  if (r === "ease") {
    e.animate([{ ...d, transform: `translateY(${n}px)` }, { ...c, transform: "none" }], { duration: 150, easing: z });
    return;
  }
  e.animate([d, c], { duration: 130, easing: z }), e.animate([{ transform: `translateY(${n}px)` }, { transform: "none" }], Ie);
}
function Ae(e, n = -4, r = 4) {
  return e.animate(
    [
      { opacity: 1, filter: "blur(0px)", transform: "none" },
      { opacity: 0, filter: `blur(${r}px)`, transform: `translateY(${n}px)` }
    ],
    { duration: 120, easing: z, fill: "forwards" }
  ).finished;
}
const st = "_block_36u1u_2", rt = "_srOnly_36u1u_21", it = "_header_36u1u_34", ot = "_heading_36u1u_44", ct = "_seats_36u1u_62", lt = "_seatText_36u1u_69", ut = "_number_36u1u_77", dt = "_seatTrack_36u1u_84", ft = "_seatFill_36u1u_92", mt = "_invite_36u1u_101", ht = "_inviteLabel_36u1u_107", pt = "_inviteRow_36u1u_116", vt = "_field_36u1u_123", _t = "_fieldInner_36u1u_157", gt = "_draft_36u1u_168", yt = "_chip_36u1u_191", wt = "_chipText_36u1u_208", $t = "_chipRemove_36u1u_215", bt = "_ghost_36u1u_261", Nt = "_inviteActions_36u1u_267", kt = "_inviteRole_36u1u_274", xt = "_messageSlot_36u1u_278", Rt = "_messageInner_36u1u_282", Ct = "_message_36u1u_278", St = "_lists_36u1u_316", Tt = "_sectionHead_36u1u_320", It = "_list_36u1u_316", Mt = "_sectionTitle_36u1u_334", At = "_count_36u1u_344", Lt = "_search_36u1u_352", Et = "_row_36u1u_364", Bt = "_emptyRow_36u1u_365", Ft = "_rowInner_36u1u_410", zt = "_rowBody_36u1u_418", Dt = "_view_36u1u_423", Ot = "_role_36u1u_432", Ht = "_identity_36u1u_436", jt = "_name_36u1u_442", qt = "_you_36u1u_451", Pt = "_detail_36u1u_457", Gt = "_activeInline_36u1u_467", Ut = "_active_36u1u_467", Yt = "_owner_36u1u_477", Wt = "_spacer_36u1u_482", Xt = "_confirm_36u1u_486", Vt = "_confirmActions_36u1u_494", Kt = "_pendingAvatar_36u1u_499", Qt = "_pendingBody_36u1u_512", Jt = "_inviteEmail_36u1u_522", Zt = "_pendingActions_36u1u_535", en = "_empty_36u1u_365", tn = "_emptyLine_36u1u_551", nn = "_footer_36u1u_560", an = "_status_36u1u_570", sn = "_swap_36u1u_575", rn = "_swapText_36u1u_582", t = {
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
function Le(e, n, r, d = {}) {
  Qe(e, n, r, {
    enter: (c) => Me(c, d.rise, d.settle),
    exit: (c) => Ae(c, d.fall, d.blurOut),
    ghostClassName: t.ghost
  });
}
function Ee({ text: e, reduced: n, className: r, fadeBlur: d }) {
  return /* @__PURE__ */ a(
    Ke,
    {
      text: e,
      reduced: n,
      className: r ? `${t.swap} ${r}` : t.swap,
      textClassName: t.swapText,
      "aria-hidden": !0,
      enter: (c) => Me(c, 5.4),
      exit: (c) => Ae(c, -4.2, d),
      ghostClassName: t.ghost
    }
  );
}
function Ne(e, n, r) {
  const d = at(r);
  O(() => {
    const c = e.current, p = n.current;
    if (!c || !p) return;
    let _ = p.offsetHeight, v = null;
    const f = new ResizeObserver(() => {
      const x = p.offsetHeight;
      if (Math.abs(x - _) < 0.5) return;
      const N = v ? c.getBoundingClientRect().height : _;
      v?.cancel(), v = null, _ = x, !d.current && (v = c.animate([{ height: `${N}px` }, { height: `${x}px` }], K), v.onfinish = () => v = null);
    });
    return f.observe(p), () => f.disconnect();
  }, [e, n, d]);
}
function on({ id: e, members: n, invites: r, seats: d, seatsLeft: c, roles: p, defaultRole: _, hint: v, reduced: f, onStatus: x, onInvite: N, onInvited: S }) {
  const [l, k] = B([]), [u, i] = B(""), [R, T] = B(null), [L, H] = B(_), [M, ne] = B(!1), j = w(null), ie = w(null), Q = w(null), ae = w(null), q = w(null), U = w(/* @__PURE__ */ new Map()), se = w(!1), J = l.length - c, F = c <= 0 ? l.length ? C.fullWithChips(d) : C.full(d) : J > 0 ? C.overSeats(c, J) : null, P = R ? "error" : F ? "warning" : "hint", Y = R ?? F ?? v, oe = l.length + (ye(u.trim().toLowerCase()) ? 1 : 0), Z = M || J > 0 || l.length === 0 && !u.trim();
  Ne(ie, Q, f), Ne(ae, q, f), Le(q, `${P}:${Y}`, f), cn(Q, l, U, se, f);
  const I = (o, $) => {
    const b = o.trim().toLowerCase();
    if (!b) return { skip: !0 };
    if (!ye(b)) return { error: C.incomplete(o.trim()), keep: !0 };
    const A = n.find((D) => D.email.toLowerCase() === b);
    return A ? { error: C.alreadyMember(A.name), keep: !1 } : r.some((D) => D.email.toLowerCase() === b) ? { error: C.alreadyInvited(b), keep: !1 } : $.includes(b) ? { skip: !0 } : { email: b };
  }, E = (o = u) => {
    const $ = I(o, l);
    if ("error" in $)
      return T($.error), $.keep || i(""), null;
    if (i(""), T(null), "skip" in $) return l;
    const b = [...l, $.email];
    return k(b), b;
  }, W = (o) => {
    k(($) => $.filter((b) => b !== o)), T(null), x(C.chipRemoved(o));
  }, X = async () => {
    if (M) return;
    const o = u.trim() ? E() : l;
    if (!o || o.length === 0 || o.length > c) return;
    ne(!0);
    try {
      await N(o, L);
    } catch (b) {
      ne(!1), T(Te(b, C.inviteFailed));
      return;
    }
    const $ = /* @__PURE__ */ new Map();
    for (const b of o) {
      const A = U.current.get(b);
      A?.isConnected && $.set(b, A.getBoundingClientRect());
    }
    se.current = !0, k([]), ne(!1), S(o, L, $), j.current?.focus({ preventScroll: !0 });
  }, le = (o) => {
    if (Ue(o)) return;
    if (M) {
      o.key === "Enter" && o.preventDefault();
      return;
    }
    const $ = u.trim() !== "";
    o.key === "," || o.key === ";" || o.key === " " && $ ? (o.preventDefault(), $ && E()) : o.key === "Enter" ? (o.preventDefault(), $ ? E() : l.length && X()) : o.key === "Backspace" && u === "" && l.length && (o.preventDefault(), W(l[l.length - 1]));
  }, ue = (o) => {
    const $ = o.clipboardData.getData("text");
    if (!/[\s,;]/.test($.trim())) return;
    o.preventDefault();
    const b = [...l], A = [];
    let D = null;
    for (const ce of `${u} ${$}`.split(/[\s,;]+/)) {
      const V = I(ce, b);
      "email" in V ? b.push(V.email) : "error" in V && (D ??= V.error, V.keep && A.push(ce));
    }
    k(b), i(A.join(" ")), T(D);
  };
  return /* @__PURE__ */ m(
    "form",
    {
      className: t.invite,
      noValidate: !0,
      onSubmit: (o) => {
        o.preventDefault(), X();
      },
      children: [
        /* @__PURE__ */ a("label", { className: t.inviteLabel, htmlFor: `${e}-invite`, children: "Invite people" }),
        /* @__PURE__ */ m("div", { className: t.inviteRow, children: [
          /* @__PURE__ */ a(
            "div",
            {
              ref: ie,
              className: t.field,
              "data-invalid": R ? "" : void 0,
              onMouseDown: (o) => {
                o.target === j.current || o.target.closest("button") || (o.preventDefault(), j.current?.focus());
              },
              children: /* @__PURE__ */ m("div", { ref: Q, className: t.fieldInner, children: [
                l.map((o) => /* @__PURE__ */ m(
                  "span",
                  {
                    "data-chip": o,
                    className: t.chip,
                    ref: ($) => {
                      $ && U.current.set(o, $);
                    },
                    children: [
                      /* @__PURE__ */ a("span", { className: t.chipText, children: o }),
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          className: t.chipRemove,
                          "aria-label": `Remove ${o}`,
                          disabled: M,
                          onClick: () => {
                            W(o), j.current?.focus();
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
                    ref: j,
                    id: `${e}-invite`,
                    "data-draft": "",
                    className: t.draft,
                    type: "text",
                    ...Ge("email", { enter: "done" }),
                    autoComplete: "off",
                    autoCapitalize: "off",
                    spellCheck: !1,
                    placeholder: l.length ? "" : "name@example.com",
                    "aria-describedby": `${e}-message`,
                    "aria-invalid": R ? !0 : void 0,
                    readOnly: M,
                    value: u,
                    onChange: (o) => {
                      i(o.target.value), T(null);
                    },
                    onKeyDown: le,
                    onPaste: ue,
                    onBlur: () => {
                      "email" in I(u, l) && E();
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ m("div", { className: t.inviteActions, children: [
            /* @__PURE__ */ a(
              Ce,
              {
                rootClassName: t.inviteRole,
                label: "Invite as",
                hideLabel: !0,
                size: "sm",
                value: L,
                onValueChange: H,
                disabled: M,
                options: p.map((o) => ({ value: o.value, label: o.label, description: o.description }))
              }
            ),
            /* @__PURE__ */ a(te, { variant: "primary", size: "sm", type: "submit", loading: M, disabled: Z && !M, children: C.sendLabel(oe) })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { ref: ae, className: t.messageSlot, children: /* @__PURE__ */ a("div", { ref: q, id: `${e}-message`, className: t.messageInner, "aria-live": "polite", children: /* @__PURE__ */ m("p", { "data-swap": "", className: t.message, "data-tone": P, children: [
          P !== "hint" && /* @__PURE__ */ a(tt, {}),
          /* @__PURE__ */ a("span", { children: Y })
        ] }, `${P}:${Y}`) }) })
      ]
    }
  );
}
function cn(e, n, r, d, c) {
  const p = w({ keys: n, at: /* @__PURE__ */ new Map() });
  O(() => {
    const _ = e.current;
    if (!_) return;
    const v = /* @__PURE__ */ new Map();
    for (const u of n) {
      const i = r.current.get(u);
      i && v.set(u, i);
    }
    const f = _.querySelector("[data-draft]");
    f && v.set("", f);
    const x = new Map([...v].map(([u, i]) => [u, { left: i.offsetLeft, top: i.offsetTop }])), N = p.current;
    p.current = { keys: n, at: x };
    const S = d.current;
    d.current = !1;
    const l = N.keys.filter((u) => !n.includes(u)), k = l.map((u) => [u, r.current.get(u)]);
    for (const u of l) r.current.delete(u);
    if (!(c || N.keys === n)) {
      for (const [u, i] of v) {
        const R = N.at.get(u), T = x.get(u);
        if (!R) {
          i.animate(
            [
              { opacity: 0, filter: "blur(4px)" },
              { opacity: 1, filter: "blur(0px)" }
            ],
            { duration: 150, easing: z }
          ), i.animate([{ transform: "scale(0.9)" }, { transform: "none" }], K);
          continue;
        }
        const L = R.left - T.left, H = R.top - T.top;
        (Math.abs(L) > 0.5 || Math.abs(H) > 0.5) && i.animate([{ transform: `translate(${L}px, ${H}px)` }, { transform: "none" }], K);
      }
      if (!S)
        for (const [u, i] of k) {
          const R = N.at.get(u);
          !i || !R || i.isConnected || (i.classList.add(t.ghost), i.setAttribute("aria-hidden", "true"), i.inert = !0, Object.assign(i.style, { left: `${R.left}px`, top: `${R.top}px` }), _.appendChild(i), i.animate(
            [
              { opacity: 1, filter: "blur(0px)", transform: "none" },
              { opacity: 0, filter: "blur(4px)", transform: "scale(0.9)" }
            ],
            { duration: 130, easing: z, fill: "forwards" }
          ).onfinish = () => i.remove());
        }
    }
  }, [n, e, r, d, c]);
}
function ke(e, n) {
  const r = w([]), d = w(/* @__PURE__ */ new Set()), [, c] = Oe((f) => f + 1, 0), p = e.map((f) => ({ key: n(f), item: f, leaving: !1 })), _ = new Set(p.map((f) => f.key));
  for (const f of _) d.current.delete(f);
  return r.current.forEach((f, x) => {
    if (_.has(f.key) || d.current.has(f.key)) return;
    let N = -1;
    for (let S = x - 1; S >= 0 && N < 0; S--) N = p.findIndex((l) => l.key === r.current[S].key);
    p.splice(N + 1, 0, { ...f, leaving: !0 }), _.add(f.key);
  }), O(() => {
    r.current = p;
  }), [p, (f) => {
    d.current.add(f), c();
  }];
}
function ln() {
  const e = w(!1);
  return De(() => {
    e.current = !0;
  }, []), e;
}
function ve({ leaving: e, appear: n, reduced: r, onGone: d, children: c, ...p }) {
  const _ = w(null), v = w([]), f = w(d);
  f.current = d;
  const x = () => {
    for (const l of v.current) l.cancel();
    v.current = [];
  };
  O(() => {
    const l = _.current;
    if (!l || !n || r) return;
    const k = l.offsetHeight;
    return v.current = [
      l.animate([{ height: "0px" }, { height: `${k}px` }], Ie),
      l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: z })
    ], x;
  }, []);
  const N = w(!1);
  O(() => {
    const l = _.current;
    if (!l || e === N.current) return;
    if (N.current = e, e && r) {
      f.current();
      return;
    }
    const k = l.getBoundingClientRect().height, u = getComputedStyle(l).opacity;
    if (x(), !e) {
      const R = l.offsetHeight;
      v.current = [
        l.animate([{ height: `${k}px` }, { height: `${R}px` }], K),
        l.animate([{ opacity: u }, { opacity: 1 }], { duration: 160, easing: z })
      ];
      return;
    }
    const i = l.animate([{ height: `${k}px` }, { height: "0px" }], { ...K, fill: "forwards" });
    v.current = [i, l.animate([{ opacity: u }, { opacity: 0 }], { duration: 130, easing: z, fill: "forwards" })], i.onfinish = () => f.current();
  }, [e, r]);
  const S = w(r);
  return S.current = r, O(() => {
    const l = _.current, k = l?.firstElementChild;
    if (!l || !k) return;
    let u = k.getBoundingClientRect().height, i = null;
    const R = new ResizeObserver(() => {
      const T = k.getBoundingClientRect().height;
      if (Math.abs(T - u) < 0.5) return;
      const L = i?.playState === "running" ? l.getBoundingClientRect().height : u;
      u = T, i?.cancel(), i = null;
      const H = N.current || v.current.some((M) => M.playState === "running");
      S.current || H || (i = l.animate([{ height: `${L}px` }, { height: `${T}px` }], K));
    });
    return R.observe(k), () => R.disconnect();
  }, []), /* @__PURE__ */ a("li", { ref: _, inert: e || void 0, "aria-hidden": e || void 0, ...p, children: c });
}
const un = "_avatar_i6d4a_1", dn = "_md_i6d4a_13", fn = "_status_i6d4a_32", mn = "_online_i6d4a_44", hn = "_initials_i6d4a_48", re = {
  avatar: un,
  md: dn,
  status: fn,
  online: mn,
  initials: hn
};
function pn({ name: e, photo: n, online: r }) {
  return /* @__PURE__ */ m("span", { className: `${re.avatar} ${re.md}`, role: "img", "aria-label": r ? `${e}, online` : e, children: [
    n ? /* @__PURE__ */ a("img", { alt: "", loading: "lazy", decoding: "async", src: n }) : /* @__PURE__ */ a("span", { className: re.initials, "aria-hidden": "true", children: Se(e) }),
    r && /* @__PURE__ */ a("i", { className: `${re.status} ${re.online}`, "aria-hidden": "true" })
  ] });
}
const vn = { settle: "spring" }, _n = 2;
function gn({ member: e, role: n, roles: r, workspace: d, confirming: c, removing: p, onRoleChange: _, onAskRemove: v, onCancel: f, onConfirm: x, ...N }) {
  const S = w(null), l = w(null), k = w(null), u = w(c);
  return Le(S, c ? "confirm" : "view", N.reduced, vn), O(() => {
    if (u.current === c) return;
    if (u.current = c, c) {
      l.current?.focus({ preventScroll: !0 });
      return;
    }
    const i = document.activeElement;
    (!i || i === document.body || S.current?.contains(i)) && k.current?.focus({ preventScroll: !0 });
  }, [c]), /* @__PURE__ */ a(
    ve,
    {
      ...N,
      className: t.row,
      "data-confirming": c || void 0,
      onKeyDown: (i) => {
        i.key === "Escape" && c && (i.preventDefault(), f());
      },
      children: /* @__PURE__ */ a("div", { children: /* @__PURE__ */ m("div", { className: t.rowInner, children: [
        /* @__PURE__ */ a(pn, { name: e.name, photo: e.photo, online: e.online }),
        /* @__PURE__ */ a("div", { ref: S, className: t.rowBody, children: c ? /* @__PURE__ */ m("div", { "data-swap": "", className: t.confirm, children: [
          /* @__PURE__ */ m("div", { className: t.identity, children: [
            /* @__PURE__ */ m("span", { className: t.name, children: [
              "Remove ",
              e.name,
              "?"
            ] }),
            /* @__PURE__ */ m("span", { className: t.detail, children: [
              "They lose access to ",
              d,
              " right away"
            ] })
          ] }),
          /* @__PURE__ */ m("div", { className: t.confirmActions, children: [
            /* @__PURE__ */ a(te, { ref: l, variant: "secondary", size: "sm", disabled: p, onClick: f, children: "Cancel" }),
            /* @__PURE__ */ a(te, { variant: "danger", size: "sm", loading: p, onClick: x, children: "Remove" })
          ] })
        ] }, "confirm") : /* @__PURE__ */ m("div", { "data-swap": "", className: t.view, children: [
          /* @__PURE__ */ m("div", { className: t.identity, children: [
            /* @__PURE__ */ m("span", { className: t.name, children: [
              e.name,
              e.you && /* @__PURE__ */ a("span", { className: t.you, children: "You" })
            ] }),
            /* @__PURE__ */ a("span", { className: t.detail, children: e.email }),
            /* @__PURE__ */ a("span", { className: `${t.detail} ${t.activeInline}`, children: e.active })
          ] }),
          /* @__PURE__ */ a("span", { className: t.active, children: e.active }),
          e.owner ? /* @__PURE__ */ m(me, { children: [
            /* @__PURE__ */ a("span", { className: t.owner, children: "Owner" }),
            /* @__PURE__ */ a("span", { className: t.spacer, "aria-hidden": "true" })
          ] }) : /* @__PURE__ */ m(me, { children: [
            /* @__PURE__ */ a(
              Ce,
              {
                rootClassName: t.role,
                label: `Role for ${e.name}`,
                hideLabel: !0,
                size: "sm",
                variant: "quiet",
                value: n,
                onValueChange: _,
                options: r.map((i) => ({ value: i.value, label: i.label, description: i.description }))
              }
            ),
            /* @__PURE__ */ a(
              je,
              {
                ref: k,
                variant: "ghost",
                size: "sm",
                "aria-label": `Remove ${e.name}`,
                "data-remove": e.id,
                onClick: v,
                children: /* @__PURE__ */ a(et, {})
              }
            )
          ] })
        ] }, "view") })
      ] }) })
    }
  );
}
function yn(e, n) {
  const r = e.querySelector(`.${t.inviteEmail}`);
  if (!r) return;
  const d = r.getBoundingClientRect();
  e.dataset.flying = "", r.animate(
    [{ transform: `translate(${n.from.left - d.left}px, ${n.from.top + 3 - d.top}px)` }, { transform: "none" }],
    be
  ), r.animate(
    [
      { backgroundColor: "var(--pui-wash)", boxShadow: "inset 0 0 0 1px var(--pui-line)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" }
    ],
    { duration: 400, delay: 250, easing: z, fill: "backwards" }
  );
  const c = n.order * 80, p = (_, v, f, x) => e.querySelector(_)?.animate([v, { opacity: 1, transform: "none" }], { duration: x, delay: f + c, easing: z, fill: "backwards" });
  p(`.${t.pendingAvatar}`, { opacity: 0, transform: "scale(0.7)" }, 200, 320), p(`.${t.identity} > .${t.detail}`, { opacity: 0, transform: "none" }, 250, 220), p(`.${t.pendingActions}`, { opacity: 0, transform: "translateY(4px)" }, 245, 220), window.setTimeout(() => delete e.dataset.flying, be.duration + c);
}
function wn({ invite: e, roles: n, resend: r, revoking: d, onResend: c, onRevoke: p, ..._ }) {
  const v = he(n, e.role);
  return /* @__PURE__ */ a(ve, { ..._, className: t.row, "data-invite": e.email, children: /* @__PURE__ */ a("div", { children: /* @__PURE__ */ m("div", { className: t.rowInner, children: [
    /* @__PURE__ */ a("span", { className: t.pendingAvatar, "aria-hidden": "true", children: Se(e.email) }),
    /* @__PURE__ */ m("div", { className: t.pendingBody, children: [
      /* @__PURE__ */ m("div", { className: t.identity, children: [
        /* @__PURE__ */ a("span", { className: t.inviteEmail, children: e.email }),
        /* @__PURE__ */ m("span", { className: t.detail, children: [
          /* @__PURE__ */ m("span", { className: t.srOnly, children: [
            v,
            ", ",
            e.sent
          ] }),
          /* @__PURE__ */ a(Ee, { text: `${v} · ${e.sent}`, reduced: _.reduced, fadeBlur: _n })
        ] })
      ] }),
      /* @__PURE__ */ m("div", { className: t.pendingActions, children: [
        /* @__PURE__ */ a(
          te,
          {
            variant: "ghost",
            size: "sm",
            loading: r === "busy",
            "aria-label": r === "sent" ? `Sent, invite to ${e.email} resent` : `Resend invite to ${e.email}`,
            "data-resend": e.id,
            onClick: c,
            children: r === "sent" ? /* @__PURE__ */ m(me, { children: [
              /* @__PURE__ */ a(Je, { size: 15 }),
              " Sent"
            ] }) : "Resend"
          }
        ),
        /* @__PURE__ */ a(
          te,
          {
            variant: "ghost",
            size: "sm",
            loading: d,
            "aria-label": `Revoke invite to ${e.email}`,
            "data-revoke": e.id,
            onClick: p,
            children: "Revoke"
          }
        )
      ] })
    ] })
  ] }) }) });
}
function xe({ children: e, ...n }) {
  return /* @__PURE__ */ a(ve, { ...n, className: t.emptyRow, children: /* @__PURE__ */ a("div", { children: e }) });
}
const $n = 1800, G = "empty", Re = (e, n) => new Set([...e].filter((r) => r !== n)), fe = (e, n) => Object.fromEntries(Object.entries(e).filter(([r]) => r !== n));
function Ln({
  workspace: e,
  seats: n,
  roles: r,
  members: d,
  invites: c,
  onInvite: p,
  onRoleChange: _,
  onRemove: v,
  onResend: f,
  onRevoke: x,
  defaultInviteRole: N = r[0]?.value ?? "",
  inviteHint: S = "Separate addresses with commas or press Enter",
  idleStatus: l = "Changes apply right away",
  className: k
}) {
  const u = He(), i = qe(), R = ln(), [T, L] = B(null), [H, M] = B(/* @__PURE__ */ new Set()), [ne, j] = B(/* @__PURE__ */ new Set()), [ie, Q] = B({}), [ae, q] = B({}), [U, se] = B(""), [J, F] = B(l), P = w(/* @__PURE__ */ new Map()), Y = w(null), oe = w(null), Z = w(null), I = d.length + c.length, E = U.trim().toLowerCase(), W = d.filter((s) => !E || s.name.toLowerCase().includes(E) || s.email.toLowerCase().includes(E)), X = c.filter((s) => !E || s.email.toLowerCase().includes(E)), [le, ue] = ke(
    W.length ? W : E ? [G] : [],
    (s) => s === G ? G : s.id
  ), [o, $] = ke(
    X.length ? X : [G],
    (s) => s === G ? G : s.id
  ), b = w(I);
  O(() => {
    const s = b.current;
    b.current = I, !(s === I || i) && oe.current?.animate([{ transform: `scaleX(${Math.min(1, s / n)})` }, { transform: `scaleX(${Math.min(1, I / n)})` }], K);
  }, [I, n, i]), O(() => {
    for (const [h, y] of P.current) {
      const g = Z.current?.querySelector(`li[data-invite="${CSS.escape(h)}"]`);
      g && (i || yn(g, y), P.current.delete(h));
    }
    const s = Y.current;
    Y.current = null, s && Z.current?.querySelector(s)?.focus({ preventScroll: !0 });
  });
  const A = async (s, h) => {
    try {
      return await s(), !0;
    } catch (y) {
      return F(Te(y, h)), !1;
    }
  }, D = (s, h, y) => {
    const g = s.indexOf(h), ee = s[g + 1] ?? s[g - 1];
    Y.current = ee ? `[${y}="${CSS.escape(ee.id)}"]` : "input[data-draft]";
  }, ce = (s, h, y) => {
    s.forEach((g, ee) => {
      const ge = y.get(g);
      ge && P.current.set(g, { from: ge, order: ee });
    }), F(C.invited(s, he(r, h)));
  }, V = async (s, h) => {
    M((g) => new Set(g).add(s.id));
    const y = await A(() => v(s), C.removeFailed(s.name));
    M((g) => Re(g, s.id)), y && (D(
      h.filter((g) => !g.owner),
      s,
      "data-remove"
    ), L(null), F(C.memberRemoved(s.name, e)));
  }, Be = async (s, h) => {
    Q((g) => ({ ...g, [s.id]: h }));
    const y = await A(() => _(s, h), C.roleFailed(s.name));
    Q((g) => fe(g, s.id)), y && F(C.roleChanged(s.name, he(r, h)));
  }, Fe = async (s) => {
    if (ae[s.id]) return;
    if (q((y) => ({ ...y, [s.id]: "busy" })), !await A(() => f(s), C.resendFailed(s.email))) {
      q((y) => fe(y, s.id));
      return;
    }
    q((y) => ({ ...y, [s.id]: "sent" })), F(C.resent(s.email)), window.setTimeout(() => q((y) => fe(y, s.id)), $n);
  }, ze = async (s, h) => {
    j((g) => new Set(g).add(s.id));
    const y = await A(() => x(s), C.revokeFailed(s.email));
    j((g) => Re(g, s.id)), y && (D(h, s, "data-revoke"), F(C.revoked(s.email)));
  }, _e = R.current;
  return /* @__PURE__ */ m("section", { ref: Z, className: [t.block, k].filter(Boolean).join(" "), "aria-labelledby": `${u}-title`, children: [
    /* @__PURE__ */ m("header", { className: t.header, children: [
      /* @__PURE__ */ m("div", { className: t.heading, children: [
        /* @__PURE__ */ a("h2", { id: `${u}-title`, children: "Members" }),
        /* @__PURE__ */ m("p", { children: [
          "Manage who can work in the ",
          e,
          " workspace."
        ] })
      ] }),
      /* @__PURE__ */ m("div", { className: t.seats, children: [
        /* @__PURE__ */ m("p", { className: t.seatText, children: [
          /* @__PURE__ */ a("span", { className: t.number, children: /* @__PURE__ */ a(de, { value: String(I), reduced: i }) }),
          " ",
          "of ",
          n,
          " seats"
        ] }),
        /* @__PURE__ */ a(
          "div",
          {
            className: t.seatTrack,
            role: "meter",
            "aria-label": "Seats used",
            "aria-valuemin": 0,
            "aria-valuemax": n,
            "aria-valuenow": I,
            "aria-valuetext": `${I} of ${n} seats used`,
            children: /* @__PURE__ */ a("span", { ref: oe, className: t.seatFill, style: { transform: `scaleX(${Math.min(1, I / n)})` } })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a(
      on,
      {
        id: u,
        members: d,
        invites: c,
        seats: n,
        seatsLeft: n - I,
        roles: r,
        defaultRole: N,
        hint: S,
        reduced: i,
        onStatus: F,
        onInvite: p,
        onInvited: ce
      }
    ),
    /* @__PURE__ */ m("div", { className: t.lists, children: [
      /* @__PURE__ */ m("div", { className: t.sectionHead, children: [
        /* @__PURE__ */ m("h3", { id: `${u}-members`, className: t.sectionTitle, children: [
          "Members",
          " ",
          /* @__PURE__ */ a("span", { className: t.count, children: /* @__PURE__ */ a(de, { value: String(W.length), reduced: i }) })
        ] }),
        /* @__PURE__ */ a("div", { className: t.search, children: /* @__PURE__ */ a(Pe, { label: "Search people", hideLabel: !0, size: "sm", placeholder: "Search by name or email", value: U, onValueChange: se }) })
      ] }),
      /* @__PURE__ */ a("ul", { className: t.list, "aria-labelledby": `${u}-members`, children: le.map(({ key: s, item: h, leaving: y }) => {
        const g = { leaving: y, appear: _e, reduced: i, onGone: () => ue(s) };
        return h === G ? /* @__PURE__ */ a(xe, { ...g, children: /* @__PURE__ */ m("div", { className: t.empty, children: [
          /* @__PURE__ */ a("p", { children: C.noMembers(U.trim()) }),
          /* @__PURE__ */ a(
            te,
            {
              variant: "secondary",
              size: "sm",
              onClick: () => {
                se(""), Z.current?.querySelector('input[type="search"]')?.focus();
              },
              children: "Clear search"
            }
          )
        ] }) }, s) : /* @__PURE__ */ a(
          gn,
          {
            ...g,
            member: h,
            role: ie[h.id] ?? h.role,
            roles: r,
            workspace: e,
            confirming: T === h.id && !y,
            removing: H.has(h.id),
            onRoleChange: (ee) => Be(h, ee),
            onAskRemove: () => L(h.id),
            onCancel: () => L(null),
            onConfirm: () => V(h, W)
          },
          s
        );
      }) }),
      /* @__PURE__ */ a("div", { className: t.sectionHead, children: /* @__PURE__ */ m("h3", { id: `${u}-pending`, className: t.sectionTitle, children: [
        "Pending invites",
        " ",
        /* @__PURE__ */ a("span", { className: t.count, children: /* @__PURE__ */ a(de, { value: String(X.length), reduced: i }) })
      ] }) }),
      /* @__PURE__ */ a("ul", { className: t.list, "aria-labelledby": `${u}-pending`, children: o.map(({ key: s, item: h, leaving: y }) => {
        const g = { leaving: y, appear: _e, reduced: i, onGone: () => $(s) };
        return h === G ? /* @__PURE__ */ a(xe, { ...g, children: /* @__PURE__ */ a("p", { className: t.emptyLine, children: E ? "No invites match your search" : "No pending invites" }) }, s) : /* @__PURE__ */ a(
          wn,
          {
            ...g,
            invite: h,
            roles: r,
            resend: ae[h.id],
            revoking: ne.has(h.id),
            onResend: () => Fe(h),
            onRevoke: () => ze(h, X)
          },
          s
        );
      }) })
    ] }),
    /* @__PURE__ */ m("footer", { className: t.footer, children: [
      /* @__PURE__ */ a("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: J }),
      /* @__PURE__ */ a("span", { className: t.status, children: /* @__PURE__ */ a(Ee, { text: J, reduced: i }) })
    ] })
  ] });
}
export {
  Ln as TeamMembers
};
