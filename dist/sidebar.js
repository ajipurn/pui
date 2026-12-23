import "./sidebar.css";
import "./pui-foundation.css";
/* empty css                               */
import { jsxs as s, jsx as e, Fragment as me } from "react/jsx-runtime";
import { useRef as A, useMemo as Lt, useState as M, useLayoutEffect as U, useEffect as Se, useId as Ae, useCallback as De } from "react";
import { S as qe, T as We } from "./chunks/spring-COn8k6aB.js";
import { u as ke } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Ke } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Tooltip as se } from "./tooltip.js";
import { IconX as Ot, IconInfoCircle as Dt, IconFileCode as jt, IconCopy as At, IconList as Mt, IconChevronLeft as Et, IconChevronDown as Ft, IconArrowBackUp as Pt, IconTrash as Bt, IconShieldExclamation as Rt, IconMail as Ht, IconFolderArrowRight as zt, IconFileText as qt, IconDots as Wt, IconTag as Kt, IconArchive as Gt, IconSend as Yt, IconClock as Ut, IconStar as Vt, IconEdit as Xt, IconCheck as Qt, IconPlus as Jt, IconSelector as Zt, IconChevronRight as en, IconInbox as tn } from "@tabler/icons-react";
import { S as nn, a as an } from "./chunks/swap-BgkkopKK.js";
import { isComposing as Me, matchesShortcut as rn, inputHints as ft } from "@ui-sdk/core";
import { u as gt } from "./chunks/use-drag-DxpD1QCo.js";
import { Button as Ce } from "./button.js";
import { DropdownMenu as Ze } from "./dropdown-menu.js";
import { A as Be } from "./chunks/animated-counter-F8TriplE.js";
import { SearchField as vt } from "./search-field.js";
import { TextMorph as bt } from "./text-morph.js";
import { c as on } from "./chunks/keyboard-CWo-RCLL.js";
import { usePuiPortalProps as sn } from "./theme.js";
import { createPortal as cn } from "react-dom";
import { Badge as ln } from "./badge.js";
const dn = "_avatar_1h7k5_1", un = "_img_1h7k5_11", hn = "_initials_1h7k5_23", mn = "_status_1h7k5_32", pn = "_md_1h7k5_45", _n = "_online_1h7k5_51", fn = "_away_1h7k5_55", Te = {
  avatar: dn,
  img: un,
  initials: hn,
  status: mn,
  md: pn,
  online: _n,
  away: fn
}, gn = (t) => t.split(/\s+/).filter(Boolean).slice(0, 2).map((n) => [...n][0].toUpperCase()).join("");
function Ie({ person: t, size: n = 28, presence: o, label: i, className: d }) {
  const { name: c, avatar: h } = t, $ = i ?? (o === "online" ? `${c}, online` : o === "away" ? `${c}, offline` : c);
  return /* @__PURE__ */ s(
    "span",
    {
      className: `${Te.avatar}${n >= 32 ? ` ${Te.md}` : ""}${d ? ` ${d}` : ""}`,
      style: { width: n, height: n },
      role: "img",
      "aria-label": $,
      children: [
        h ? /* @__PURE__ */ e("img", { className: Te.img, src: h, alt: "", draggable: !1 }) : /* @__PURE__ */ e("span", { className: Te.initials, "aria-hidden": "true", children: gn(c) }),
        o && /* @__PURE__ */ e("i", { className: `${Te.status} ${Te[o]}`, "aria-hidden": "true" })
      ]
    }
  );
}
const vn = {
  inbox: tn,
  "chevron-right": en,
  "chevrons-up-down": Zt,
  plus: Jt,
  check: Qt,
  "square-pen": Xt,
  star: Vt,
  "clock-3": Ut,
  send: Yt,
  archive: Gt,
  tag: Kt,
  ellipsis: Wt,
  "file-text": qt,
  "folder-input": zt,
  mail: Ht,
  "shield-alert": Rt,
  trash: Bt,
  "undo-2": Pt,
  "chevron-down": Ft,
  "chevron-left": Et,
  "table-of-contents": Mt,
  copy: At,
  "file-code-corner": jt,
  info: Dt,
  x: Ot
};
function q({ name: t, size: n = 16, strokeWidth: o, className: i }) {
  const d = vn[t];
  return /* @__PURE__ */ e(d, { className: i, size: n, strokeWidth: o ?? "var(--pui-icon-stroke, 2)", "aria-hidden": "true" });
}
function je({ folded: t, className: n }) {
  return /* @__PURE__ */ s("svg", { className: n, width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("rect", { x: "2.75", y: "3.75", width: "14.5", height: "12.5", rx: "3.5" }),
    /* @__PURE__ */ e(
      "path",
      {
        d: "M8.25 4.25v11.5",
        style: {
          transform: t ? "translateX(-2.5px)" : "none",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
          transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
        }
      }
    )
  ] });
}
const bn = "_swap_1inct_1", yn = "_ghost_1inct_11", Qe = {
  swap: bn,
  ghost: yn
}, He = "cubic-bezier(0.22, 1, 0.36, 1)", yt = [
  { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
  { opacity: 1, filter: "blur(0px)", transform: "none" }
], Nt = [
  { opacity: 1, filter: "blur(0px)", transform: "none" },
  { opacity: 0, filter: "blur(2px)", transform: "translateY(-6px)" }
];
function Nn(t, n = 35) {
  if (!t) return;
  t.querySelectorAll("[data-swap-item]").forEach((i, d) => {
    const c = Number(i.dataset.swapItem) || 0;
    i.animate(yt, { duration: 320, delay: (c || d) * n, easing: He, fill: "backwards" });
  });
}
function Ge({ swapKey: t, reduced: n, className: o, children: i }) {
  return /* @__PURE__ */ e(
    nn,
    {
      as: "div",
      swapKey: t,
      reduced: n,
      className: o ? `${Qe.swap} ${o}` : Qe.swap,
      order: "enter-first",
      onEnter: (d) => Nn(d),
      onExit: (d) => {
        d.animate(Nt, { duration: 260, easing: He, fill: "forwards" });
      },
      children: i
    }
  );
}
function ge({ text: t, reduced: n, className: o }) {
  const i = A(null), d = Lt(() => ({ get current() {
    return i.current?.parentElement ?? null;
  } }), []);
  return an(d, t, n, {
    enter: (c) => c.animate(yt, { duration: 320, easing: He, fill: "backwards" }),
    exit: (c) => c.animate(Nt, { duration: 240, easing: He, fill: "forwards" }).finished,
    ghostClassName: Qe.ghost
  }), /* @__PURE__ */ e("span", { ref: i, "data-swap": "", className: o, children: t }, t);
}
const wn = "_fold_1i860_2", $n = {
  fold: wn
};
function et({ open: t, reduced: n, id: o, onClosed: i, children: d }) {
  const c = A(null), [h, $] = M(t);
  !t && h && $(!1);
  const l = A(i);
  l.current = i;
  const m = () => t ? $(!0) : l.current?.();
  U(() => {
    const g = c.current;
    g && (n || !parseFloat(getComputedStyle(g).transitionDuration)) && m();
  }, [t, n]);
  const k = (g) => {
    g.target === g.currentTarget && g.propertyName === "grid-template-rows" && m();
  };
  return /* @__PURE__ */ e("div", { ref: c, id: o, className: $n.fold, "data-open": t || void 0, "data-shown": h || void 0, inert: !t || void 0, onTransitionEnd: k, children: d });
}
function xn(t) {
  const n = t;
  return !n || !n.closest ? !1 : n.isContentEditable || n.closest("input, textarea, select") ? !0 : !!n.closest('[role="menu"], [role="menubar"], [role="listbox"], [role="dialog"]');
}
function Ye(t, n, o = !0) {
  const i = A(n);
  i.current = n, Se(() => {
    if (!o) return;
    const d = (c) => {
      if (c.defaultPrevented || Me(c) || !rn(c, "[") || xn(c.target)) return;
      const h = [...document.querySelectorAll("[data-fold-shortcut]")];
      (h.find((l) => l.contains(document.activeElement)) ?? h[0]) === t.current && (c.preventDefault(), i.current());
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [t, o]);
}
const Ue = 17.5, kn = "_shell_86e0n_1", Sn = "_srOnly_86e0n_42", Tn = "_slot_86e0n_56", Cn = "_sidebar_86e0n_62", In = "_brand_86e0n_80", Ln = "_profile_86e0n_81", On = "_sheetHead_86e0n_82", Dn = "_mark_86e0n_97", jn = "_stack_86e0n_121", An = "_nav_86e0n_146", Mn = "_list_86e0n_156 _list_4a8ja_96", En = "_footerList_86e0n_160", Fn = "_heading_86e0n_166", Pn = "_headingText_86e0n_173 _groupLabel_4a8ja_103", Bn = "_divider_86e0n_184", Rn = "_item_86e0n_196 _row_4a8ja_3", Hn = "_highlight_86e0n_200 _current_4a8ja_51", zn = "_icon_86e0n_204 _icon_4a8ja_61", qn = "_label_86e0n_208 _label_4a8ja_81", Wn = "_count_86e0n_215 _count_4a8ja_88", Kn = "_dot_86e0n_221", Gn = "_chevron_86e0n_238", Yn = "_children_86e0n_255", Un = "_nested_86e0n_281", Vn = "_main_86e0n_316", Xn = "_topbar_86e0n_326", Qn = "_iconButton_86e0n_336", Jn = "_menuButton_86e0n_356", Zn = "_crumbs_86e0n_360", ea = "_crumbRoot_86e0n_372", ta = "_crumbParent_86e0n_373", na = "_crumbCurrent_86e0n_374", aa = "_crumbSwap_86e0n_406", ra = "_team_86e0n_417", oa = "_group_86e0n_422", sa = "_lift_86e0n_428", ia = "_groupAvatar_86e0n_435", ca = "_overflow_86e0n_441", la = "_tip_86e0n_456", da = "_content_86e0n_494", ua = "_railToggle_86e0n_508", ha = "_scrim_86e0n_520", ma = "_sheet_86e0n_82", pa = "_close_86e0n_552", I = {
  shell: kn,
  srOnly: Sn,
  slot: Tn,
  sidebar: Cn,
  brand: In,
  profile: Ln,
  sheetHead: On,
  mark: Dn,
  stack: jn,
  nav: An,
  list: Mn,
  footerList: En,
  heading: Fn,
  headingText: Pn,
  divider: Bn,
  item: Rn,
  highlight: Hn,
  icon: zn,
  label: qn,
  count: Wn,
  dot: Kn,
  chevron: Gn,
  children: Yn,
  nested: Un,
  main: Vn,
  topbar: Xn,
  iconButton: Qn,
  menuButton: Jn,
  crumbs: Zn,
  crumbRoot: ea,
  crumbParent: ta,
  crumbCurrent: na,
  crumbSwap: aa,
  team: ra,
  group: oa,
  lift: sa,
  groupAvatar: ia,
  overflow: ca,
  tip: la,
  content: da,
  railToggle: ua,
  scrim: ha,
  sheet: ma,
  close: pa
}, Fe = 240, _a = 64, nt = 760, at = 480, wt = (t) => "items" in t;
function fa(t, n, o) {
  for (const d of t)
    for (const c of d.entries)
      if (wt(c)) {
        const h = c.items.find(($) => $.id === o);
        if (h) return { item: h, parent: c.label };
      } else if (c.id === o) return { item: c, parent: d.heading ?? null };
  const i = n.find((d) => d.id === o);
  return i ? { item: i, parent: null } : null;
}
function Bi({
  brand: t,
  user: n,
  sections: o,
  footer: i = [],
  activeId: d,
  defaultActiveId: c,
  onActiveIdChange: h,
  people: $ = [],
  morePeople: l = 0,
  children: m,
  className: k
}) {
  const g = Ke(), S = Ae(), [C, L] = ke(d, c), [x, v] = M(!1), [_, D] = M(!1), [z, w] = M({}), [r, T] = M(!1), [P, j] = M(""), E = A(null), V = A(null), ae = A(null), W = A(null), J = A(null), Z = fa(o, i, C), ue = x && !_, Q = A(null);
  if (!Q.current) {
    const O = new qe(Fe, { omega: Ue, eps: 0.05 }), B = new We((K) => (O.step(K), ie(O.x), !O.resting));
    Q.current = { spring: O, ticker: B };
  }
  function ie(O) {
    const B = `${Math.round(O * 1e3) / 1e3}px`;
    V.current && (V.current.style.width = B), ae.current && (ae.current.style.width = B);
  }
  U(() => {
    const { spring: O, ticker: B } = Q.current;
    if (O.target = x ? _a : Fe, g || !E.current?.dataset.ready) {
      B.stop(), O.snap(), ie(O.x);
      return;
    }
    B.kick();
  }, [x, g]), U(() => () => Q.current?.ticker.stop(), []), U(() => {
    const O = E.current;
    if (!O) return;
    let B = O.offsetWidth >= nt;
    v(!B), D(O.offsetWidth < at);
    const K = new ResizeObserver(() => {
      const pe = O.offsetWidth, G = pe >= nt;
      G !== B && v(!G), B = G, D(pe < at);
    });
    return K.observe(O), requestAnimationFrame(() => O.dataset.ready = "1"), () => K.disconnect();
  }, []), Se(() => {
    _ || T(!1);
  }, [_]);
  const F = De((O) => {
    v(O), j(O ? "Sidebar collapsed" : "Sidebar expanded");
  }, []), te = De(() => {
    _ ? T((O) => !O) : F(!x);
  }, [_, x, F]);
  Ye(E, te, !(_ && r));
  const oe = (O) => {
    const B = E.current?.querySelector(`[data-highlight="${r ? "sheet" : "side"}"]`);
    J.current = B?.getBoundingClientRect() ?? null, L(O.id), h?.(O.id, O), j(`${O.label} opened`), r && T(!1);
  };
  U(() => {
    const O = J.current;
    J.current = null;
    const B = E.current?.querySelector('[data-highlight="side"]');
    if (!O || !B || g || ue) return;
    const K = B.getBoundingClientRect();
    K.width && B.animate(
      [
        { transform: `translate(${O.left - K.left}px, ${O.top - K.top}px)`, width: `${O.width}px`, height: `${O.height}px` },
        { transform: "none", width: `${K.width}px`, height: `${K.height}px` }
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }, [C, g, ue]);
  const ce = (O) => /* @__PURE__ */ e(
    ga,
    {
      where: O,
      ids: S,
      label: t.name,
      sections: o,
      footer: i,
      activeId: C,
      rail: O === "side" && ue,
      shut: z,
      reduced: g,
      onOpen: oe,
      onToggleGroup: (B) => w((K) => ({ ...K, [B]: !K[B] }))
    }
  );
  return /* @__PURE__ */ s(
    "section",
    {
      ref: E,
      "data-fold-shortcut": "",
      className: `${I.shell}${k ? ` ${k}` : ""}`,
      "aria-label": t.name,
      "data-rail": ue || void 0,
      "data-narrow": _ || void 0,
      children: [
        /* @__PURE__ */ e("div", { ref: V, className: I.slot, style: { width: Fe }, children: /* @__PURE__ */ s("div", { ref: ae, className: I.sidebar, id: `${S}-sidebar`, style: { width: Fe }, children: [
          /* @__PURE__ */ e($t, { brand: t }),
          ce("side"),
          /* @__PURE__ */ e(xt, { user: n })
        ] }) }),
        /* @__PURE__ */ s("div", { className: I.main, children: [
          /* @__PURE__ */ s("header", { className: I.topbar, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: `${I.iconButton} ${I.railToggle}`,
                "aria-label": x ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !x,
                "aria-controls": `${S}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: () => F(!x),
                children: /* @__PURE__ */ e(je, { folded: x })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                ref: W,
                type: "button",
                className: `${I.iconButton} ${I.menuButton}`,
                "aria-label": "Open navigation",
                "aria-haspopup": "dialog",
                "aria-expanded": r,
                "aria-keyshortcuts": "[",
                onClick: () => T(!0),
                children: /* @__PURE__ */ e(je, { folded: !1 })
              }
            ),
            /* @__PURE__ */ e(ba, { root: t.name, parent: Z?.parent ?? null, title: Z?.item.label ?? "", reduced: g }),
            ($.length > 0 || l > 0) && /* @__PURE__ */ e("div", { className: I.team, children: /* @__PURE__ */ e(ya, { people: $, extra: l, reduced: g }) })
          ] }),
          /* @__PURE__ */ e("div", { className: I.content, children: m })
        ] }),
        /* @__PURE__ */ e("p", { className: I.srOnly, role: "status", "aria-live": "polite", children: P }),
        _ && /* @__PURE__ */ e(Na, { open: r, reduced: g, returnFocus: W, onClose: () => T(!1), ids: S, brand: t, user: n, children: ce("sheet") })
      ]
    }
  );
}
function $t({ brand: t, onClose: n }) {
  return /* @__PURE__ */ s("div", { className: n ? I.sheetHead : I.brand, children: [
    /* @__PURE__ */ e("span", { className: I.mark, "data-logo": "", "aria-hidden": "true", children: t.logo ?? [...t.name][0] }),
    /* @__PURE__ */ s("span", { className: I.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.description && /* @__PURE__ */ e("span", { children: t.description })
    ] }),
    n && /* @__PURE__ */ e("button", { type: "button", className: `${I.iconButton} ${I.close}`, "aria-label": "Close navigation", onClick: n, children: /* @__PURE__ */ e(q, { name: "x", size: 18 }) })
  ] });
}
function xt({ user: t }) {
  return /* @__PURE__ */ s("div", { className: I.profile, children: [
    /* @__PURE__ */ e(Ie, { person: t, presence: "online" }),
    /* @__PURE__ */ s("span", { className: I.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.detail && /* @__PURE__ */ e("span", { children: t.detail })
    ] })
  ] });
}
function ga({ where: t, ids: n, label: o, sections: i, footer: d, activeId: c, rail: h, shut: $, reduced: l, onOpen: m, onToggleGroup: k }) {
  const g = `${n}-${t}`, S = (C) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
    Je,
    {
      label: C.label,
      icon: C.icon,
      count: C.count,
      current: c === C.id,
      rail: h,
      where: t,
      onClick: () => m(C)
    }
  ) }, C.id);
  return /* @__PURE__ */ s("nav", { className: I.nav, "aria-label": o, children: [
    i.map((C) => /* @__PURE__ */ s(
      "div",
      {
        role: C.heading ? "group" : void 0,
        "aria-labelledby": C.heading ? `${g}-${C.id}` : void 0,
        children: [
          C.heading && /* @__PURE__ */ s("div", { className: I.heading, children: [
            /* @__PURE__ */ e("span", { className: I.headingText, id: `${g}-${C.id}`, children: C.heading }),
            /* @__PURE__ */ e("span", { className: I.divider, "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ e("ul", { className: I.list, role: "list", children: C.entries.map(
            (L) => wt(L) ? /* @__PURE__ */ e(
              va,
              {
                group: L,
                listId: `${g}-${L.id}-list`,
                activeId: c,
                open: !$[L.id] && !h,
                rail: h,
                where: t,
                reduced: l,
                onOpen: m,
                onToggle: () => k(L.id)
              },
              L.id
            ) : S(L)
          ) })
        ]
      },
      C.id
    )),
    d.length > 0 && /* @__PURE__ */ e("ul", { className: `${I.list} ${I.footerList}`, role: "list", children: d.map(S) })
  ] });
}
function va({ group: t, listId: n, activeId: o, open: i, rail: d, where: c, reduced: h, onOpen: $, onToggle: l }) {
  const m = t.items.some((k) => k.id === o);
  return /* @__PURE__ */ s("li", { children: [
    /* @__PURE__ */ e(
      Je,
      {
        label: t.label,
        icon: t.icon,
        rail: d,
        where: c,
        lit: m && !i,
        expanded: i,
        controls: n,
        onClick: l
      }
    ),
    /* @__PURE__ */ e(et, { open: i, reduced: h, children: /* @__PURE__ */ e("ul", { className: I.children, id: n, role: "list", children: t.items.map((k) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Je, { label: k.label, nested: !0, current: o === k.id, rail: d, where: c, onClick: () => $(k) }) }, k.id)) }) })
  ] });
}
function Je({ label: t, icon: n, count: o, current: i, lit: d, nested: c, rail: h, where: $, expanded: l, controls: m, onClick: k }) {
  const g = i || d;
  return /* @__PURE__ */ e(se, { content: t, disabled: !h, side: "right", children: /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: c ? `${I.item} ${I.nested}` : I.item,
      "aria-current": i ? "page" : void 0,
      "data-current": d || void 0,
      "aria-expanded": l,
      "aria-controls": m,
      onClick: k,
      children: [
        g && /* @__PURE__ */ e("span", { className: I.highlight, "data-highlight": $ }),
        n && /* @__PURE__ */ e("span", { className: I.icon, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ s("span", { className: I.label, children: [
          t,
          o !== void 0 && /* @__PURE__ */ s("span", { className: I.srOnly, children: [
            ", ",
            o,
            " unread"
          ] })
        ] }),
        o !== void 0 && /* @__PURE__ */ s(me, { children: [
          /* @__PURE__ */ e("span", { className: I.count, "aria-hidden": "true", children: o }),
          /* @__PURE__ */ e("span", { className: I.dot, "aria-hidden": "true" })
        ] }),
        l !== void 0 && /* @__PURE__ */ e("span", { className: I.chevron, "aria-hidden": "true", children: /* @__PURE__ */ e(q, { name: "chevron-right", size: 14 }) })
      ]
    }
  ) });
}
function ba({ root: t, parent: n, title: o, reduced: i }) {
  const d = A(null), [c, h] = M(n);
  n && n !== c && h(n);
  const $ = A(n), l = A(0), m = A(null);
  return U(() => {
    const k = d.current, g = $.current;
    if ($.current = n, g !== n)
      if (m.current?.cancel(), m.current = null, n) {
        if (k && !i) {
          const S = k.offsetWidth;
          m.current = k.animate([{ width: `${g ? l.current : 0}px`, opacity: g ? 1 : 0 }, { width: `${S}px`, opacity: 1 }], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        }
      } else if (!k || i) h(null);
      else {
        const S = k.animate([{ width: `${l.current}px`, opacity: 1 }, { width: "0px", opacity: 0 }], { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
        S.onfinish = () => {
          $.current || h(null);
        }, m.current = S;
      }
    n && k && (l.current = k.scrollWidth);
  }, [n, i]), /* @__PURE__ */ e("nav", { className: I.crumbs, "aria-label": "Breadcrumb", children: /* @__PURE__ */ s("ol", { children: [
    /* @__PURE__ */ e("li", { className: I.crumbRoot, children: t }),
    c && /* @__PURE__ */ e("li", { ref: d, className: I.crumbParent, "aria-hidden": n ? void 0 : !0, children: /* @__PURE__ */ e("span", { className: I.crumbSwap, children: /* @__PURE__ */ e(ge, { text: c, reduced: i }) }) }),
    /* @__PURE__ */ e("li", { className: I.crumbCurrent, "aria-current": "page", children: /* @__PURE__ */ e("span", { className: I.crumbSwap, children: /* @__PURE__ */ e(ge, { text: o, reduced: i }) }) })
  ] }) });
}
function ya({ people: t, extra: n, reduced: o }) {
  const i = A(!1);
  Se(() => {
    i.current = !0;
  }, []);
  const d = (c) => {
    !c || c.dataset.shown || (c.dataset.shown = "1", !(!i.current || o) && c.animate(
      [
        { opacity: 0, transform: "scale(0.6)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ));
  };
  return /* @__PURE__ */ s("div", { className: I.group, role: "group", "aria-label": "People on this page", children: [
    t.map((c) => /* @__PURE__ */ s("span", { className: I.lift, ref: d, children: [
      /* @__PURE__ */ e(Ie, { person: c, className: I.groupAvatar }),
      /* @__PURE__ */ e("span", { className: I.tip, "aria-hidden": "true", children: c.name })
    ] }, c.name)),
    n > 0 && /* @__PURE__ */ e("span", { ref: d, className: `${I.lift} ${I.overflow}`, role: "img", "aria-label": `${n} more people on this page`, children: /* @__PURE__ */ s("span", { "aria-hidden": "true", children: [
      "+",
      n
    ] }) }, `more-${n}`)
  ] });
}
function Na({ open: t, reduced: n, ids: o, brand: i, user: d, returnFocus: c, onClose: h, children: $ }) {
  const l = A(null), [m, k] = M(t);
  t && !m && k(!0);
  const g = A(null);
  if (U(() => {
    const x = l.current;
    if (!x) return;
    if (t) {
      n || x.animate([{ transform: "translateX(-100%)" }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), (x.querySelector('[aria-current="page"]') ?? x).focus();
      return;
    }
    const v = () => {
      k(!1), c.current?.focus();
    };
    if (n) return v();
    const _ = getComputedStyle(x).transform, D = x.animate([{ transform: _ === "none" ? "none" : _ }, { transform: "translateX(-100%)" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    D.onfinish = v;
  }, [t, m, n, c]), Se(() => {
    if (!t) return;
    const x = (v) => {
      if (v.key === "Escape" && (v.preventDefault(), h()), v.key === "Tab" && l.current) {
        const _ = [...l.current.querySelectorAll("button:not([disabled])")].filter((w) => w.offsetParent), D = _[0], z = _[_.length - 1];
        v.shiftKey && document.activeElement === D ? (v.preventDefault(), z?.focus()) : !v.shiftKey && document.activeElement === z && (v.preventDefault(), D?.focus());
      }
    };
    return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
  }, [t, h]), !m) return null;
  const S = (x) => {
    x.button !== 0 || x.target.closest("button") || (g.current = { x: x.clientX, dx: 0, t: performance.now() }, x.currentTarget.setPointerCapture(x.pointerId));
  }, C = (x) => {
    const v = g.current;
    v && (v.dx = Math.min(0, x.clientX - v.x), x.currentTarget.style.transform = v.dx ? `translateX(${v.dx}px)` : "none");
  }, L = (x) => {
    const v = g.current;
    if (g.current = null, !v) return;
    const _ = -v.dx / Math.max(1, performance.now() - v.t);
    if (-v.dx > x.currentTarget.offsetWidth / 3 || _ > 0.6) h();
    else {
      const D = x.currentTarget;
      D.animate([{ transform: D.style.transform || "none" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), D.style.transform = "none";
    }
  };
  return /* @__PURE__ */ s(me, { children: [
    /* @__PURE__ */ e("div", { className: I.scrim, "aria-hidden": "true", "data-open": t || void 0, onClick: h }),
    /* @__PURE__ */ s(
      "div",
      {
        ref: l,
        className: I.sheet,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${o}-sheet-title`,
        tabIndex: -1,
        onPointerDown: S,
        onPointerMove: C,
        onPointerUp: L,
        onPointerCancel: L,
        children: [
          /* @__PURE__ */ e("h2", { className: I.srOnly, id: `${o}-sheet-title`, children: "Navigation" }),
          /* @__PURE__ */ e($t, { brand: i, onClose: h }),
          $,
          /* @__PURE__ */ e(xt, { user: d })
        ]
      }
    )
  ] });
}
const wa = "_sidebar_17h6e_1", $a = "_srOnly_17h6e_55", xa = "_switcherText_17h6e_68", ka = "_searchClip_17h6e_69", Sa = "_sectionText_17h6e_70 _groupLabel_4a8ja_103", Ta = "_name_17h6e_71 _label_4a8ja_81", Ca = "_trail_17h6e_72", Ia = "_composerField_17h6e_73", La = "_composerNote_17h6e_74", Oa = "_storage_17h6e_75", Da = "_userText_17h6e_76", ja = "_userHint_17h6e_77", Aa = "_chevron_17h6e_78", Ma = "_header_17h6e_94", Ea = "_switcher_17h6e_68", Fa = "_markSwap_17h6e_124", Pa = "_mark_17h6e_124", Ba = "_markFace_17h6e_137", Ra = "_markSmall_17h6e_160", Ha = "_workspaceName_17h6e_170", za = "_workspaceMeta_17h6e_176", qa = "_searchRow_17h6e_195", Wa = "_toggle_17h6e_204", Ka = "_scroll_17h6e_227", Ga = "_stack_17h6e_236", Ya = "_panel_17h6e_237", Ua = "_section_17h6e_70", Va = "_footer_17h6e_240", Xa = "_sectionTitle_17h6e_255", Qa = "_divider_17h6e_270", Ja = "_list_17h6e_294 _list_4a8ja_96", Za = "_item_17h6e_299", er = "_row_17h6e_309 _row_4a8ja_3", tr = "_highlight_17h6e_320 _current_4a8ja_51", nr = "_lead_17h6e_324 _icon_4a8ja_61", ar = "_match_17h6e_340", rr = "_unread_17h6e_351", or = "_railDot_17h6e_361", sr = "_dot_17h6e_386", ir = "_composerWrap_17h6e_426", cr = "_composer_17h6e_73", lr = "_plus_17h6e_461", dr = "_composerLabel_17h6e_476", ur = "_composerInput_17h6e_482", hr = "_composerTrigger_17h6e_506", mr = "_empty_17h6e_520", pr = "_showAll_17h6e_535", _r = "_storageFold_17h6e_549", fr = "_storageHead_17h6e_567", gr = "_storageLabel_17h6e_574", vr = "_percent_17h6e_586", br = "_track_17h6e_593", yr = "_fill_17h6e_601", Nr = "_storageDetail_17h6e_616", wr = "_user_17h6e_76", $r = "_userName_17h6e_647", xr = "_userStatus_17h6e_655", N = {
  sidebar: wa,
  srOnly: $a,
  switcherText: xa,
  searchClip: ka,
  sectionText: Sa,
  name: Ta,
  trail: Ca,
  composerField: Ia,
  composerNote: La,
  storage: Oa,
  userText: Da,
  userHint: ja,
  chevron: Aa,
  header: Ma,
  switcher: Ea,
  markSwap: Fa,
  mark: Pa,
  markFace: Ba,
  markSmall: Ra,
  workspaceName: Ha,
  workspaceMeta: za,
  searchRow: qa,
  toggle: Wa,
  scroll: Ka,
  stack: Ga,
  panel: Ya,
  section: Ua,
  footer: Va,
  sectionTitle: Xa,
  divider: Qa,
  list: Ja,
  item: Za,
  row: er,
  highlight: tr,
  lead: nr,
  match: ar,
  unread: rr,
  railDot: or,
  dot: sr,
  composerWrap: ir,
  composer: cr,
  plus: lr,
  composerLabel: dr,
  composerInput: ur,
  composerTrigger: hr,
  empty: mr,
  showAll: pr,
  storageFold: _r,
  storageHead: fr,
  storageLabel: gr,
  percent: vr,
  track: br,
  fill: yr,
  storageDetail: Nr,
  user: wr,
  userName: $r,
  userStatus: xr
}, rt = 32, ot = "cubic-bezier(0.22, 1, 0.36, 1)", st = ["blue", "green", "violet", "amber", "coral", "slate"], kr = 0.9, Pe = (t, n) => t.toLowerCase().includes(n.toLowerCase());
function Ri({
  workspaces: t,
  user: n,
  workspaceId: o,
  defaultWorkspaceId: i,
  onWorkspaceIdChange: d,
  activeId: c,
  defaultActiveId: h,
  onActiveIdChange: $,
  presence: l,
  defaultPresence: m = "active",
  onPresenceChange: k,
  onFavoritesReorder: g,
  onProjectCreate: S,
  className: C,
  defaultCollapsed: L = !1,
  onCollapsedChange: x
}) {
  const v = Ke(), _ = Ae(), [D, z] = ke(o, i ?? t[0]?.id), [w, r] = ke(c, h), [T, P] = ke(l, m), [j, E] = M(L), [V, ae] = M(""), [W, J] = M(""), [Z, ue] = M(!1), Q = A(null), ie = A(null), F = t.find((b) => b.id === D) ?? t[0], te = T === "away", oe = V.trim() !== "", ce = A(null);
  if (!ce.current) {
    const b = new qe(L ? 0 : 1, { omega: Ue, eps: 5e-4 }), X = new We((Y) => (b.step(Y), Q.current?.style.setProperty("--open", String(Math.round(b.x * 1e4) / 1e4)), !b.resting));
    ce.current = { spring: b, ticker: X };
  }
  U(() => {
    const { spring: b, ticker: X } = ce.current;
    if (b.target = j ? 0 : 1, v || !Q.current?.dataset.ready) {
      X.stop(), b.snap(), Q.current?.style.setProperty("--open", String(b.x)), Q.current && (Q.current.dataset.ready = "1");
      return;
    }
    X.kick();
  }, [j, v]), U(() => () => ce.current?.ticker.stop(), []);
  const O = De(() => {
    const b = !j;
    E(b), J(b ? "Sidebar collapsed" : "Sidebar expanded"), x?.(b);
  }, [j, x]);
  U(() => {
    const b = ie.current;
    if (!b || b.workspaceId !== F.id) return;
    const X = F.projects.find((Y) => !b.known.has(Y.id));
    X && (ie.current = null, Q.current?.querySelector(`[data-row-id="${CSS.escape(X.id)}"]`)?.focus(), J(`Created ${X.name}`));
  }), Ye(Q, O);
  const B = (b) => {
    r(b.id), $?.(b.id, b, F);
  }, K = (b) => {
    b.id !== F.id && (z(b.id), d?.(b.id, b), ae(""), ie.current = null, J(`Switched to ${b.name}`));
  }, pe = (b) => {
    P(b), k?.(b), J(`Status set to ${b}`);
  }, G = oe ? F.favorites.filter((b) => Pe(b.name, V)) : F.favorites, le = oe ? F.projects.filter((b) => Pe(b.name, V)) : F.projects, ve = G.length + le.length, H = !!g && !oe, be = !!S && !oe, _e = (b) => {
    if (ae(b), b.trim()) {
      const X = F.favorites.filter((Y) => Pe(Y.name, b)).length + F.projects.filter((Y) => Pe(Y.name, b)).length;
      J(X ? `${X} result${X === 1 ? "" : "s"}` : `No results for ${b.trim()}`);
    } else V && J("Showing all favorites and projects");
  }, ye = (b, X) => {
    const Y = [...F.favorites], [$e] = Y.splice(b, 1);
    Y.splice(X, 0, $e), g?.(F.id, Y), J(`${$e.name} moved to position ${X + 1} of ${Y.length}`);
  }, re = F.storage, we = re && re.total > 0 ? Math.min(1, Math.max(0, re.used / re.total)) : 0, fe = Math.round(we * 100), Ne = we >= kr;
  return /* @__PURE__ */ s(
    "nav",
    {
      ref: Q,
      "data-fold-shortcut": "",
      id: `${_}-sidebar`,
      className: `${N.sidebar}${C ? ` ${C}` : ""}`,
      "aria-label": "Workspace",
      "data-rail": j || void 0,
      children: [
        /* @__PURE__ */ s("div", { className: N.header, "aria-hidden": Z || void 0, children: [
          /* @__PURE__ */ e(Ir, { workspaces: t, workspace: F, rail: j, reduced: v, onSelect: K, onOpenChange: ue }),
          /* @__PURE__ */ s("div", { className: N.searchRow, children: [
            /* @__PURE__ */ e("div", { className: N.searchClip, "data-rail-hidden": "", inert: j || void 0, children: /* @__PURE__ */ e(
              vt,
              {
                id: `${_}-search`,
                label: "Search favorites and projects",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search",
                ...ft("search"),
                value: V,
                onValueChange: _e,
                onKeyDown: (b) => {
                  Me(b) || b.key === "Escape" && V && (b.preventDefault(), _e(""));
                }
              }
            ) }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: N.toggle,
                "aria-label": j ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !j,
                "aria-controls": `${_}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: O,
                children: /* @__PURE__ */ e(je, { folded: j })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: N.scroll, "aria-hidden": Z || void 0, children: /* @__PURE__ */ e(Ge, { swapKey: F.id, reduced: v, className: N.stack, children: /* @__PURE__ */ e("div", { className: N.panel, "data-swap-item": "0", children: oe && ve === 0 ? /* @__PURE__ */ s("div", { className: N.empty, children: [
          /* @__PURE__ */ s("p", { children: [
            "Nothing matches “",
            V.trim(),
            "”"
          ] }),
          /* @__PURE__ */ s("span", { children: [
            "Search looks at favorites and projects in ",
            F.name,
            "."
          ] }),
          /* @__PURE__ */ e(Ce, { variant: "secondary", size: "sm", className: N.showAll, onClick: () => _e(""), children: "Show all projects" })
        ] }) : /* @__PURE__ */ s(me, { children: [
          G.length > 0 && /* @__PURE__ */ s(it, { id: `${_}-${F.id}-favorites`, title: "Favorites", children: [
            H && /* @__PURE__ */ e("p", { className: N.srOnly, id: `${_}-hint`, children: "Drag, or press Alt with the up and down arrows, to reorder." }),
            /* @__PURE__ */ e(
              Tr,
              {
                items: G,
                current: w,
                hint: `${_}-hint`,
                query: V,
                rail: j,
                reorderable: H,
                reduced: v,
                onOpen: B,
                onMove: ye
              },
              F.id
            )
          ] }),
          (le.length > 0 || be) && /* @__PURE__ */ s(it, { id: `${_}-${F.id}-projects`, title: "Projects", children: [
            /* @__PURE__ */ e("ul", { className: N.list, children: le.map((b) => /* @__PURE__ */ e("li", { className: N.item, children: /* @__PURE__ */ e(
              kt,
              {
                id: b.id,
                name: b.name,
                query: V,
                rail: j,
                current: w === b.id,
                unread: b.unread,
                lead: /* @__PURE__ */ e("span", { className: N.dot, "data-tone": b.tone }),
                onClick: () => B(b)
              }
            ) }, b.id)) }),
            be && /* @__PURE__ */ e(
              Cr,
              {
                id: `${_}-${F.id}-composer`,
                tone: st[F.projects.length % st.length],
                taken: F.projects.map((b) => b.name),
                rail: j,
                reduced: v,
                onCreate: (b, X) => {
                  ie.current = { workspaceId: F.id, known: new Set(F.projects.map((Y) => Y.id)) }, S?.({ workspaceId: F.id, name: b, tone: X });
                }
              }
            )
          ] })
        ] }) }) }) }),
        /* @__PURE__ */ s("div", { className: N.footer, "aria-hidden": Z || void 0, children: [
          re && /* @__PURE__ */ e("div", { className: N.storageFold, "data-rail-hidden": "", inert: j || void 0, children: /* @__PURE__ */ s("div", { className: N.storage, children: [
            /* @__PURE__ */ s("div", { className: N.storageHead, children: [
              /* @__PURE__ */ e("span", { className: N.storageLabel, "data-full": Ne || void 0, children: /* @__PURE__ */ e(ge, { text: Ne ? "Storage almost full" : "Storage", reduced: v }) }),
              /* @__PURE__ */ e("span", { className: N.percent, children: /* @__PURE__ */ e(Be, { value: `${fe}%`, reduced: v }) })
            ] }),
            /* @__PURE__ */ e(
              "div",
              {
                className: N.track,
                role: "meter",
                "aria-label": "Storage used",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": fe,
                "aria-valuetext": `${fe}%, ${re.used} of ${re.total} GB`,
                children: /* @__PURE__ */ e("span", { className: N.fill, "data-full": Ne || void 0, style: { transform: `scaleX(${we})` } })
              }
            ),
            /* @__PURE__ */ e("span", { className: N.storageDetail, children: /* @__PURE__ */ e(ge, { text: `${re.used} GB of ${re.total} GB`, reduced: v }) })
          ] }) }),
          /* @__PURE__ */ e(se, { content: `${n.name}, ${te ? "away" : "active"}`, disabled: !j, side: "right", children: /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: N.user,
              "aria-label": te ? `${n.name}, away. Set status to active` : `${n.name}, active. Set status to away`,
              onClick: () => pe(te ? "active" : "away"),
              children: [
                /* @__PURE__ */ e(Ie, { person: n, size: 36, presence: te ? "away" : "online" }),
                /* @__PURE__ */ s("span", { className: N.userText, children: [
                  /* @__PURE__ */ e("span", { className: N.userName, children: n.name }),
                  /* @__PURE__ */ e("span", { className: N.userStatus, children: /* @__PURE__ */ e(bt, { children: te ? "Away" : "Active" }) })
                ] }),
                /* @__PURE__ */ e("span", { className: N.userHint, children: /* @__PURE__ */ e(ge, { text: te ? "Set active" : "Set away", reduced: v }) })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ e("p", { className: N.srOnly, role: "status", "aria-live": "polite", children: W })
      ]
    }
  );
}
function it({ id: t, title: n, children: o }) {
  return /* @__PURE__ */ s("section", { className: N.section, "aria-labelledby": t, children: [
    /* @__PURE__ */ s("h2", { className: N.sectionTitle, id: t, children: [
      /* @__PURE__ */ e("span", { className: N.sectionText, children: n }),
      /* @__PURE__ */ e("span", { className: N.divider, "aria-hidden": "true" })
    ] }),
    o
  ] });
}
function Sr({ text: t, query: n }) {
  const o = n.trim(), i = o ? t.toLowerCase().indexOf(o.toLowerCase()) : -1;
  return i < 0 ? /* @__PURE__ */ e(me, { children: t }) : /* @__PURE__ */ s(me, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: N.match, children: t.slice(i, i + o.length) }),
    t.slice(i + o.length)
  ] });
}
function kt({ id: t, name: n, query: o, rail: i, current: d, unread: c, lead: h, describedBy: $, onClick: l, onKeyDown: m }) {
  return /* @__PURE__ */ e(se, { content: n, disabled: !i, side: "right", children: /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: N.row,
      "data-row-id": t,
      "aria-current": d ? "page" : void 0,
      "aria-describedby": $,
      onClick: l,
      onKeyDown: m,
      children: [
        d && /* @__PURE__ */ e("span", { className: N.highlight, "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: N.lead, children: h }),
        /* @__PURE__ */ e("span", { className: N.name, "data-unread": c || void 0, children: /* @__PURE__ */ e(Sr, { text: n, query: o }) }),
        /* @__PURE__ */ e("span", { className: N.trail, children: c && /* @__PURE__ */ e("span", { className: N.unread, children: /* @__PURE__ */ e("span", { className: N.srOnly, children: ", new activity" }) }) }),
        /* @__PURE__ */ e("span", { className: N.railDot, "aria-hidden": "true", "data-on": c || void 0 })
      ]
    }
  ) });
}
function Tr({ items: t, current: n, hint: o, query: i, rail: d, reorderable: c, reduced: h, onOpen: $, onMove: l }) {
  const m = A(null), k = A(/* @__PURE__ */ new Map()), g = A(null), S = A(null), [C, L] = M(null);
  U(() => {
    const w = m.current;
    if (!w) return;
    for (const T of w.querySelectorAll(":scope > li")) {
      const P = T.dataset.id, j = k.current.get(P), E = T.offsetTop;
      k.current.set(P, E), !(j === void 0 || j === E || h || P === g.current?.id) && T.animate([{ transform: `translateY(${j - E}px)` }, { transform: "none" }], { duration: 300, easing: ot });
    }
    const r = g.current;
    r?.moved && (r.el.style.transform = `translateY(${r.startY + r.pointer - r.el.offsetTop}px)`), S.current && (w.querySelector(`li[data-id="${CSS.escape(S.current)}"] button`)?.focus(), S.current = null);
  });
  const x = gt(), v = (w, r, T) => {
    !c || w.button !== 0 || !w.isPrimary || (g.current = { id: r, origin: w.clientY, pointer: 0, startY: w.currentTarget.offsetTop, index: T, moved: !1, el: w.currentTarget }, x(w, {
      threshold: 4,
      onMove: ({ y: P }) => _(P),
      onEnd: (P, j) => {
        j && g.current && g.current.index !== T && l(g.current.index, T), D();
      }
    }));
  }, _ = (w) => {
    const r = g.current;
    if (!r) return;
    const T = w - r.origin;
    if (!r.moved && Math.abs(T) < 4) return;
    r.moved || (r.moved = !0, L(r.id));
    const P = (t.length - 1) * rt;
    r.pointer = Math.max(-r.startY - 6, Math.min(P - r.startY + 6, T));
    const j = Math.max(0, Math.min(t.length - 1, Math.round((r.startY + r.pointer) / rt)));
    j !== r.index ? (l(r.index, j), r.index = j) : r.el.style.transform = `translateY(${r.startY + r.pointer - r.el.offsetTop}px)`;
  }, D = () => {
    const w = g.current;
    if (g.current = null, !w?.moved) return;
    L(null);
    const r = w.el.style.transform || "none";
    w.el.style.transform = "", h || w.el.animate([{ transform: r }, { transform: "none" }], { duration: 280, easing: ot });
  }, z = (w, r, T) => {
    if (!c || !w.altKey || w.key !== "ArrowUp" && w.key !== "ArrowDown") return;
    w.preventDefault();
    const P = r + (w.key === "ArrowUp" ? -1 : 1);
    P < 0 || P >= t.length || (S.current = T, l(r, P));
  };
  return /* @__PURE__ */ e("ul", { ref: m, className: N.list, style: { overflowAnchor: "none" }, children: t.map((w, r) => /* @__PURE__ */ e(
    "li",
    {
      "data-id": w.id,
      className: N.item,
      "data-dragging": C === w.id || void 0,
      onPointerDown: (T) => v(T, w.id, r),
      children: /* @__PURE__ */ e(
        kt,
        {
          name: w.name,
          query: i,
          rail: d,
          current: n === w.id,
          describedBy: c ? o : void 0,
          lead: w.icon,
          onClick: () => $(w),
          onKeyDown: (T) => z(T, r, w.id)
        }
      )
    },
    w.id
  )) });
}
function Cr({ id: t, tone: n, taken: o, rail: i, reduced: d, onCreate: c }) {
  const [h, $] = M(!1), [l, m] = M(""), [k, g] = M(""), S = A(null), C = A(null), L = A(!1);
  U(() => {
    h ? S.current?.focus() : L.current && C.current?.focus(), L.current = !1;
  }, [h]);
  const x = (_) => {
    L.current = _, $(!1), m(""), g("");
  }, v = (_) => {
    _?.preventDefault();
    const D = l.trim();
    if (!D) return x(!0);
    if (o.some((z) => z.toLowerCase() === D.toLowerCase())) {
      g(`There is already a project named ${D}`);
      return;
    }
    x(!1), c(D, n);
  };
  return /* @__PURE__ */ e("div", { className: N.composerWrap, children: /* @__PURE__ */ s("form", { className: N.composer, "data-state": h ? "open" : "idle", onSubmit: v, children: [
    /* @__PURE__ */ e("span", { className: N.lead, "aria-hidden": "true", children: h ? /* @__PURE__ */ e("span", { className: N.dot, "data-tone": n, "data-hollow": "" }) : /* @__PURE__ */ e("span", { className: N.plus, children: /* @__PURE__ */ e(q, { name: "plus", size: 15 }) }) }),
    /* @__PURE__ */ e("span", { className: N.composerField, children: h ? /* @__PURE__ */ e(
      "input",
      {
        ref: S,
        className: N.composerInput,
        maxLength: 32,
        placeholder: "Project name",
        "aria-label": "Project name",
        "aria-describedby": `${t}-help`,
        "aria-invalid": k ? !0 : void 0,
        autoComplete: "off",
        enterKeyHint: "done",
        value: l,
        onChange: (_) => {
          m(_.target.value), g("");
        },
        onKeyDown: (_) => {
          Me(_) || _.key === "Escape" && (_.preventDefault(), x(!0));
        },
        onBlur: () => {
          l.trim() && !k ? v() : l.trim() || x(!1);
        }
      }
    ) : /* @__PURE__ */ e("span", { className: N.composerLabel, "aria-hidden": "true", children: "New project" }) }),
    /* @__PURE__ */ e("span", { className: N.composerNote, "aria-hidden": "true", children: k ? "Name taken" : "" }),
    !h && /* @__PURE__ */ e(se, { content: "New project", disabled: !i, side: "right", children: /* @__PURE__ */ e(
      "button",
      {
        ref: C,
        type: "button",
        className: N.composerTrigger,
        onClick: () => {
          d || S.current?.focus(), $(!0);
        },
        children: "New project"
      }
    ) }),
    /* @__PURE__ */ e("span", { className: N.srOnly, id: `${t}-help`, children: "Press Enter to create the project or Escape to cancel." }),
    /* @__PURE__ */ e("span", { className: N.srOnly, id: `${t}-error`, role: "alert", children: k })
  ] }) });
}
function ct({ logo: t, small: n }) {
  return /* @__PURE__ */ e("span", { className: `${N.mark}${n ? ` ${N.markSmall}` : ""}`, "aria-hidden": "true", children: "image" in t ? /* @__PURE__ */ e("span", { className: N.markFace, "data-photo": "", children: /* @__PURE__ */ e("img", { src: t.image, alt: "", draggable: !1 }) }) : /* @__PURE__ */ e("span", { className: N.markFace, "data-logo": "", style: { background: t.color }, children: t.icon }) });
}
function Ir({ workspaces: t, workspace: n, rail: o, reduced: i, onSelect: d, onOpenChange: c }) {
  const [h, $] = M(!1);
  return /* @__PURE__ */ e(
    Ze,
    {
      open: h,
      onOpenChange: (l) => {
        $(l), c(l);
      },
      align: "start",
      trigger: /* @__PURE__ */ e(se, { content: n.name, disabled: !o || h, side: "right", children: /* @__PURE__ */ s("button", { type: "button", className: N.switcher, "aria-label": `${n.name}, ${n.plan} plan. Switch workspace`, children: [
        /* @__PURE__ */ e(Ge, { swapKey: n.id, reduced: i, className: N.markSwap, children: /* @__PURE__ */ e("span", { "data-swap-item": "0", children: /* @__PURE__ */ e(ct, { logo: n.logo }) }) }),
        /* @__PURE__ */ s("span", { className: N.switcherText, children: [
          /* @__PURE__ */ e("span", { className: N.workspaceName, children: /* @__PURE__ */ e(bt, { children: n.name }) }),
          /* @__PURE__ */ e("span", { className: N.workspaceMeta, children: /* @__PURE__ */ e(ge, { text: `${n.plan} · ${n.members}`, reduced: i }) })
        ] }),
        /* @__PURE__ */ e(q, { name: "chevrons-up-down", className: N.chevron })
      ] }) }),
      items: [
        {
          type: "radio",
          label: "Switch workspace",
          value: n.id,
          onValueChange: (l) => d(t.find((m) => m.id === l)),
          options: t.map((l) => ({
            value: l.id,
            label: l.name,
            description: `${l.plan} plan · ${l.members}`,
            icon: /* @__PURE__ */ e(ct, { logo: l.logo, small: !0 })
          }))
        }
      ]
    }
  );
}
const Lr = "_root_1obvm_1", Or = "_ghost_1obvm_16", Dr = "_srOnly_1obvm_48", jr = "_shell_1obvm_65", Ar = "_sidebar_1obvm_78", Mr = "_composeText_1obvm_103", Er = "_navLabel_1obvm_104 _label_4a8ja_81", Fr = "_navTrail_1obvm_105", Pr = "_sectionTitle_1obvm_106", Br = "_chevron_1obvm_107", Rr = "_accountText_1obvm_108", Hr = "_composeSlot_1obvm_122", zr = "_compose_1obvm_103", qr = "_composeInner_1obvm_148", Wr = "_nav_1obvm_104", Kr = "_navList_1obvm_167 _list_4a8ja_96", Gr = "_navItem_1obvm_171 _row_4a8ja_3", Yr = "_navActive_1obvm_182 _current_4a8ja_51", Ur = "_navIcon_1obvm_186 _icon_4a8ja_61", Vr = "_navCount_1obvm_199 _count_4a8ja_88", Xr = "_navDot_1obvm_210", Qr = "_navDotFace_1obvm_225", Jr = "_swatch_1obvm_240", Zr = "_section_1obvm_106", eo = "_sectionRule_1obvm_278", to = "_sectionToggle_1obvm_288 _groupLabel_4a8ja_103", no = "_sectionIcon_1obvm_308", ao = "_account_1obvm_108", ro = "_pane_1obvm_365", oo = "_paneHeader_1obvm_373", so = "_paneTitle_1obvm_384", io = "_paneToggle_1obvm_391", co = "_title_1obvm_414", lo = "_titleText_1obvm_422", uo = "_summary_1obvm_427", ho = "_num_1obvm_433", mo = "_unreadClause_1obvm_437", po = "_viewport_1obvm_443", _o = "_list_1obvm_450", fo = "_row_1obvm_454", go = "_rowMain_1obvm_470", vo = "_dot_1obvm_485", bo = "_rowText_1obvm_496", yo = "_rowTop_1obvm_502", No = "_sender_1obvm_510", wo = "_subject_1obvm_516", $o = "_rowLabels_1obvm_520", xo = "_meta_1obvm_531", ko = "_starMark_1obvm_547", So = "_line_1obvm_556", To = "_preview_1obvm_563", Co = "_actions_1obvm_568", Io = "_action_1obvm_568", Lo = "_empty_1obvm_647", Oo = "_statusBar_1obvm_663", Do = "_statusText_1obvm_674", jo = "_undo_1obvm_688", Ao = "_composer_1obvm_694", Mo = "_composerForm_1obvm_708", Eo = "_composerHeader_1obvm_713", Fo = "_field_1obvm_727", Po = "_body_1obvm_748", Bo = "_composerFooter_1obvm_776", f = {
  root: Lr,
  ghost: Or,
  srOnly: Dr,
  shell: jr,
  sidebar: Ar,
  composeText: Mr,
  navLabel: Er,
  navTrail: Fr,
  sectionTitle: Pr,
  chevron: Br,
  accountText: Rr,
  composeSlot: Hr,
  compose: zr,
  composeInner: qr,
  nav: Wr,
  navList: Kr,
  navItem: Gr,
  navActive: Yr,
  navIcon: Ur,
  navCount: Vr,
  navDot: Xr,
  navDotFace: Qr,
  swatch: Jr,
  section: Zr,
  sectionRule: eo,
  sectionToggle: to,
  sectionIcon: no,
  account: ao,
  pane: ro,
  paneHeader: oo,
  paneTitle: so,
  paneToggle: io,
  title: co,
  titleText: lo,
  summary: uo,
  num: ho,
  unreadClause: mo,
  viewport: po,
  list: _o,
  row: fo,
  rowMain: go,
  dot: vo,
  rowText: bo,
  rowTop: yo,
  sender: No,
  subject: wo,
  rowLabels: $o,
  meta: xo,
  starMark: ko,
  line: So,
  preview: To,
  actions: Co,
  action: Io,
  empty: Lo,
  statusBar: Oo,
  statusText: Do,
  undo: jo,
  composer: Ao,
  composerForm: Mo,
  composerHeader: Eo,
  field: Fo,
  body: Po,
  composerFooter: Bo
}, ze = "cubic-bezier(0.22, 1, 0.36, 1)", lt = "Drag a message onto a folder, or use Move to", dt = 720, Ro = { trash: { title: "Trash is empty" } }, St = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: "unread" },
  { id: "starred", name: "Starred", icon: "star", count: "all" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3", count: "all" },
  { id: "sent", name: "Sent", icon: "send", count: null },
  { id: "drafts", name: "Drafts", icon: "file-text", count: "all" },
  { id: "archive", name: "Archive", icon: "archive", count: null }
], Tt = [
  { id: "all", name: "All mail", icon: "mail", count: null },
  { id: "spam", name: "Spam", icon: "shield-alert", count: "unread" },
  { id: "trash", name: "Trash", icon: "trash", count: null }
], Ct = (t, n) => t.some((o) => o.id === n);
function ut(t, n, o) {
  const i = n.folder !== "drafts" && n.folder !== "spam" && n.folder !== "trash";
  return t === "starred" ? i && !!n.starred : t === "all" ? i : Ct(o, t) ? i && n.labelId === t : n.folder === t;
}
const Ve = (t, n) => St.find((o) => o.id === t)?.name ?? Tt.find((o) => o.id === t)?.name ?? n.find((o) => o.id === t)?.name ?? t, Ho = (t, n) => Object.fromEntries(Object.keys(n).map((o) => [o, t[o]])), he = (t) => `“${t.subject}”`, Re = ["archive", "spam", "trash"], zo = (t, n) => `${t} ${n}${t === 1 ? "" : "s"}`;
function Hi({
  messages: t,
  labels: n,
  user: o,
  activeId: i,
  defaultActiveId: d = "inbox",
  onActiveIdChange: c,
  onMessageChange: h,
  onSend: $,
  onSaveDraft: l,
  emptyStates: m = Ro,
  className: k,
  defaultCollapsed: g = !1,
  onCollapsedChange: S
}) {
  const C = sn(), L = Ke(), x = Ae(), [v, _] = ke(i, d), [D, z] = M(g), [w, r] = M(!1), [T, P] = M(!0), [j, E] = M(!1), [V, ae] = M(lt), [W, J] = M(null), [Z, ue] = M(!1), [Q, ie] = M(!1), [F, te] = M(null), [oe, ce] = M(null), O = A(null), B = A(null), K = A(null), pe = A(!1), G = D || w;
  U(() => {
    if (K.current) {
      const a = O.current?.querySelector(`[data-message="${K.current}"]`);
      a && (a.focus(), K.current = null);
    }
    pe.current && O.current?.querySelector("[data-compose]")?.focus(), pe.current = !1;
  });
  const le = A(null);
  if (!le.current) {
    const a = new qe(g ? 0 : 1, { omega: Ue, eps: 5e-4 }), y = new We((R) => (a.step(R), B.current?.style.setProperty(
      "--open",
      String(Math.round(a.x * 1e4) / 1e4)
    ), !a.resting));
    le.current = { spring: a, ticker: y };
  }
  U(() => {
    const { spring: a, ticker: y } = le.current;
    if (a.target = G ? 0 : 1, L || !O.current?.dataset.ready) {
      y.stop(), a.snap(), B.current?.style.setProperty("--open", String(a.x));
      return;
    }
    y.kick();
  }, [G, L]), U(() => () => le.current?.ticker.stop(), []), U(() => {
    const a = O.current;
    if (!a) return;
    r(a.offsetWidth < dt);
    const y = new ResizeObserver(() => r(a.offsetWidth < dt));
    return y.observe(a), requestAnimationFrame(() => a.dataset.ready = "1"), () => y.disconnect();
  }, []);
  const ve = De(() => {
    if (w) return;
    const a = !D;
    z(a), ae(a ? "Sidebar collapsed" : "Sidebar expanded"), S?.(a);
  }, [D, w, S]);
  Ye(O, ve);
  const H = (a, y) => {
    ae(a), J(y ?? null);
  }, be = (a, y, R, ee = !1) => {
    h?.(a, y), H(R, ee ? { id: a.id, old: Ho(a, y) } : void 0);
  }, _e = (a) => be(a, { starred: !a.starred }, a.starred ? `Removed the star from ${he(a)}` : `Starred ${he(a)}`), ye = (a, y) => {
    a.folder !== y && (ce((R) => ({ view: y, n: (R?.n ?? 0) + 1 })), be(
      a,
      { folder: y },
      y === "archive" ? `Archived ${he(a)}` : `Moved ${he(a)} to ${Ve(y, n)}`,
      !0
    ));
  }, re = (a, y) => {
    ce((R) => ({ view: y, n: (R?.n ?? 0) + 1 })), be(a, { labelId: y }, `Labeled ${he(a)} ${Ve(y, n)}`);
  }, we = (a) => ye(a, Re.includes(a.folder) ? "inbox" : "archive"), fe = (a, y) => {
    y === "starred" ? a.starred || _e(a) : Ct(n, y) ? re(a, y) : y !== "all" && ye(a, y);
  }, Ne = (a) => {
    a.unread && be(a, { unread: !1 }, `Marked ${he(a)} as read`, !0);
  }, b = () => {
    const a = W && t.find((y) => y.id === W.id);
    !W || !a || (h?.(a, W.old), H(`Restored ${he(a)}`), K.current = a.id);
  }, X = (a) => {
    _(a), c?.(a), K.current = null, H(lt);
  }, Y = t.filter((a) => ut(v, a, n)), $e = Y.filter((a) => a.unread).length, Le = (a, y) => {
    if (!y) return null;
    const R = t.filter((ee) => ut(a, ee, n));
    return y === "unread" ? R.filter((ee) => ee.unread).length : R.length;
  }, Ee = gt(), Oe = (a, y) => {
    if (a.pointerType !== "mouse" || a.button !== 0 || !a.isPrimary) return;
    let R = null, ee = !1;
    Ee(a, {
      threshold: 6,
      onMove: ({ x: ne, y: de }) => {
        ee = !0, R = document.elementFromPoint(ne, de)?.closest("[data-drop]")?.dataset.drop ?? null, te({ id: y.id, x: ne, y: de, over: R });
      },
      onEnd: (ne, de) => {
        ee && (te(null), de ? H("Drag cancelled") : R && fe(y, R));
      }
    });
  }, xe = (a, y, R, ee) => {
    const ne = Le(a, ee);
    return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(se, { content: y, disabled: !G, side: "right", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: f.navItem,
        "aria-current": v === a ? "page" : void 0,
        "data-drop": a,
        "data-over": F?.over === a || void 0,
        onClick: () => X(a),
        children: [
          v === a && /* @__PURE__ */ e("span", { className: f.navActive }),
          /* @__PURE__ */ e(
            "span",
            {
              className: f.navIcon,
              "aria-hidden": "true",
              ref: (de) => {
                de && oe?.view === a && !L && !de.dataset.pulsed && (de.dataset.pulsed = "1", de.animate(
                  [
                    { transform: "scale(1)" },
                    { transform: "scale(1.35)" },
                    { transform: "scale(1)" }
                  ],
                  { duration: 420, easing: ze }
                ));
              },
              children: "icon" in R ? /* @__PURE__ */ e(q, { name: R.icon }) : /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": R.tone })
            },
            oe?.view === a ? oe.n : 0
          ),
          /* @__PURE__ */ e("span", { className: f.navLabel, children: y }),
          /* @__PURE__ */ e("span", { className: f.navTrail, children: ne ? /* @__PURE__ */ e(
            "span",
            {
              className: f.navCount,
              "data-strong": a === "inbox" && ne > 0 || void 0,
              "aria-hidden": "true",
              children: /* @__PURE__ */ e(Be, { value: String(ne), reduced: L })
            }
          ) : null }),
          ee === "unread" && a === "inbox" && /* @__PURE__ */ e(
            "span",
            {
              className: f.navDot,
              "aria-hidden": "true",
              "data-on": (ne ?? 0) > 0 || void 0,
              children: /* @__PURE__ */ e("span", { className: f.navDotFace })
            }
          ),
          ne ? /* @__PURE__ */ s("span", { className: f.srOnly, children: [
            ", ",
            ee === "unread" ? `${ne} unread` : zo(ne, "message")
          ] }) : null
        ]
      }
    ) }) }, a);
  }, u = F && t.find((a) => a.id === F.id);
  return /* @__PURE__ */ s("div", { ref: O, "data-fold-shortcut": "", className: k ? `${f.root} ${k}` : f.root, "data-dragging": F ? "" : void 0, children: [
    /* @__PURE__ */ s("section", { className: f.shell, "aria-label": "Mail", children: [
      /* @__PURE__ */ s(
        "div",
        {
          ref: B,
          className: f.sidebar,
          id: `${x}-sidebar`,
          "data-rail": G || void 0,
          "aria-hidden": Q || void 0,
          children: [
            /* @__PURE__ */ e("div", { className: f.composeSlot, children: /* @__PURE__ */ e(se, { content: "Compose", disabled: !G || Z, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.compose,
                "aria-haspopup": "dialog",
                "data-compose": "",
                style: { visibility: Z ? "hidden" : void 0 },
                onClick: () => ue(!0),
                children: /* @__PURE__ */ s("span", { className: f.composeInner, children: [
                  /* @__PURE__ */ e(q, { name: "square-pen" }),
                  /* @__PURE__ */ e("span", { className: f.composeText, children: "Compose" })
                ] })
              }
            ) }) }),
            /* @__PURE__ */ s("nav", { className: f.nav, "aria-label": "Mailboxes", children: [
              /* @__PURE__ */ e("ul", { className: f.navList, children: St.map((a) => xe(a.id, a.name, a, a.count)) }),
              /* @__PURE__ */ e(
                ht,
                {
                  id: `${x}-labels`,
                  title: "Labels",
                  icon: "tag",
                  open: T,
                  rail: G,
                  reduced: L,
                  onToggle: () => P((a) => !a),
                  children: /* @__PURE__ */ e("ul", { className: f.navList, children: n.map((a) => xe(a.id, a.name, a, "all")) })
                }
              ),
              /* @__PURE__ */ e(
                ht,
                {
                  id: `${x}-more`,
                  title: "More",
                  icon: "ellipsis",
                  open: j,
                  rail: G,
                  reduced: L,
                  onToggle: () => E((a) => !a),
                  children: /* @__PURE__ */ e("ul", { className: f.navList, children: Tt.map((a) => xe(a.id, a.name, a, a.count)) })
                }
              )
            ] }),
            /* @__PURE__ */ s("div", { className: f.account, children: [
              /* @__PURE__ */ e(Ie, { person: o, presence: "online" }),
              /* @__PURE__ */ s("span", { className: f.accountText, children: [
                /* @__PURE__ */ e("span", { children: o.name }),
                o.detail && /* @__PURE__ */ e("span", { children: o.detail })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ s("div", { className: f.pane, children: [
        /* @__PURE__ */ s("header", { className: f.paneHeader, "aria-hidden": Q || void 0, children: [
          /* @__PURE__ */ s("div", { className: f.paneTitle, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.paneToggle,
                "aria-label": G ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !G,
                "aria-controls": `${x}-sidebar`,
                "aria-keyshortcuts": "[",
                disabled: w || void 0,
                onClick: ve,
                children: /* @__PURE__ */ e(je, { folded: G })
              }
            ),
            /* @__PURE__ */ e("h2", { className: f.title, id: `${x}-title`, tabIndex: -1, children: /* @__PURE__ */ e(
              ge,
              {
                text: Ve(v, n),
                reduced: L,
                className: f.titleText
              }
            ) })
          ] }),
          /* @__PURE__ */ s("p", { className: f.summary, children: [
            /* @__PURE__ */ e("span", { className: f.num, children: /* @__PURE__ */ e(
              Be,
              {
                value: String(Y.length),
                reduced: L
              }
            ) }),
            " ",
            Y.length === 1 ? "message" : "messages",
            $e > 0 && /* @__PURE__ */ e("span", { className: f.unreadClause, children: /* @__PURE__ */ s("span", { children: [
              ",",
              " ",
              /* @__PURE__ */ e("span", { className: f.num, children: /* @__PURE__ */ e(
                Be,
                {
                  value: String($e),
                  reduced: L
                }
              ) }),
              " ",
              "unread"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: f.viewport, "aria-hidden": Q || void 0, children: /* @__PURE__ */ e(Ge, { swapKey: v, reduced: L, children: /* @__PURE__ */ e("div", { className: f.page, "data-swap-item": "0", children: Y.length === 0 && m[v] ? /* @__PURE__ */ s("div", { className: f.empty, children: [
          /* @__PURE__ */ e("p", { children: m[v].title }),
          m[v].body && /* @__PURE__ */ e("span", { children: m[v].body })
        ] }) : /* @__PURE__ */ e(
          qo,
          {
            messages: Y,
            labels: n,
            labelledBy: `${x}-title`,
            draggingId: F?.id,
            reduced: L,
            onRead: Ne,
            onStar: _e,
            onQuick: we,
            onMove: ye,
            onLabel: re,
            onDragStart: Oe,
            onMenuChange: ie
          }
        ) }) }) }),
        /* @__PURE__ */ s("div", { className: f.statusBar, children: [
          /* @__PURE__ */ e("p", { className: f.statusText, "aria-hidden": "true", children: /* @__PURE__ */ e(ge, { text: V, reduced: L }) }),
          /* @__PURE__ */ e("p", { className: f.srOnly, role: "status", "aria-live": "polite", children: V }),
          W && /* @__PURE__ */ s(
            Ce,
            {
              variant: "ghost",
              size: "sm",
              className: f.undo,
              "aria-hidden": Q || void 0,
              onClick: b,
              children: [
                /* @__PURE__ */ e(q, { name: "undo-2" }),
                "Undo"
              ]
            }
          )
        ] })
      ] }),
      Z && /* @__PURE__ */ e(
        Go,
        {
          reduced: L,
          onClose: (a) => {
            ue(!1), pe.current = !0, a.kind === "sent" && ($?.(a.draft), H(`Sent ${a.draft.subject ? `“${a.draft.subject}”` : "your message"}`)), a.kind === "draft" && (l?.(a.draft), H("Draft saved")), a.kind === "discarded" && H("Draft discarded");
          }
        }
      )
    ] }),
    F && u && cn(
      /* @__PURE__ */ s(
        "div",
        {
          ...C,
          className: f.ghost,
          style: {
            ...C.style,
            transform: `translate(${F.x + 12}px, ${F.y + 10}px)`,
            colorScheme: O.current ? getComputedStyle(O.current).colorScheme : void 0
          },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e(q, { name: "mail" }),
            /* @__PURE__ */ e("span", { children: u.subject })
          ]
        }
      ),
      document.body
    )
  ] });
}
function ht({
  id: t,
  title: n,
  icon: o,
  open: i,
  rail: d,
  reduced: c,
  onToggle: h,
  children: $
}) {
  const [l, m] = M(i);
  return i && !l && m(!0), /* @__PURE__ */ s("div", { className: f.section, children: [
    /* @__PURE__ */ e("span", { className: f.sectionRule, "aria-hidden": "true" }),
    /* @__PURE__ */ e(se, { content: n, disabled: !d, side: "right", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: f.sectionToggle,
        "aria-expanded": i,
        "aria-controls": t,
        onClick: h,
        children: [
          /* @__PURE__ */ e(q, { name: o, className: f.sectionIcon }),
          /* @__PURE__ */ e("span", { className: f.sectionTitle, children: n }),
          /* @__PURE__ */ e(q, { name: "chevron-right", size: 14, className: f.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e(et, { id: t, open: i, reduced: c, onClosed: () => m(!1), children: /* @__PURE__ */ e("div", { children: l && $ }) })
  ] });
}
function qo({
  messages: t,
  labels: n,
  labelledBy: o,
  draggingId: i,
  reduced: d,
  onRead: c,
  onStar: h,
  onQuick: $,
  onMove: l,
  onLabel: m,
  onDragStart: k,
  onMenuChange: g
}) {
  const [S, C] = M([]), L = A(t), x = A(null), v = A(null), _ = (r, T) => r.some((P) => P.id === T);
  U(() => {
    const r = L.current;
    L.current = t;
    const T = r.filter((j) => !_(t, j.id));
    (T.length || S.some((j) => _(t, j.m.id))) && C((j) => [
      ...j.filter((E) => !_(t, E.m.id)),
      ...d ? [] : T.map((E) => ({ m: E, at: r.indexOf(E) }))
    ]);
    const P = v.current;
    P && !_(t, P.from) && (v.current = null, P.to && x.current?.querySelector(`[data-message="${P.to}"]`)?.focus());
  }, [t, S, d]);
  const D = [...t];
  for (const { m: r, at: T } of S)
    _(D, r.id) || D.splice(Math.min(T, D.length), 0, r);
  const z = (r, T) => {
    v.current = { from: r.id, to: (t[T + 1] ?? t[T - 1])?.id ?? null }, $(r);
  }, w = (r, T, P) => {
    const j = r.key.toLowerCase();
    r.metaKey || r.ctrlKey || r.altKey || (j === "s" ? (r.preventDefault(), h(T)) : j === "e" && (r.preventDefault(), z(T, P)));
  };
  return /* @__PURE__ */ e("ul", { ref: x, className: f.list, "aria-labelledby": o, children: D.map((r) => {
    const T = !_(t, r.id), P = t.findIndex((E) => E.id === r.id), j = n.find((E) => E.id === r.labelId);
    return /* @__PURE__ */ s(
      "li",
      {
        className: f.row,
        "data-unread": r.unread || void 0,
        "data-dragging": i === r.id || void 0,
        inert: T || void 0,
        "aria-hidden": T || void 0,
        ref: (E) => {
          if (E) {
            if (!T) {
              E.dataset.leaving && (delete E.dataset.leaving, E.getAnimations().forEach((V) => V.cancel()));
              return;
            }
            E.dataset.leaving || (E.dataset.leaving = "1", E.animate(
              [
                { height: `${E.offsetHeight}px`, opacity: 1 },
                { height: "0px", opacity: 0 }
              ],
              { duration: 320, easing: ze, fill: "forwards" }
            ).onfinish = () => C((V) => V.filter((ae) => ae.m.id !== r.id)));
          }
        },
        children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              className: f.rowMain,
              "data-message": r.id,
              "aria-keyshortcuts": "E S",
              onClick: () => c(r),
              onKeyDown: (E) => w(E, r, P),
              onPointerDown: (E) => k(E, r),
              children: [
                r.unread && /* @__PURE__ */ e("span", { className: f.dot }),
                /* @__PURE__ */ e(Ie, { person: r.from, size: 36 }),
                /* @__PURE__ */ s("span", { className: f.rowText, children: [
                  /* @__PURE__ */ s("span", { className: f.rowTop, children: [
                    /* @__PURE__ */ e("span", { className: f.sender, children: r.folder === "sent" ? `To ${r.from.name}` : r.from.name }),
                    /* @__PURE__ */ e("span", { className: f.rowLabels, "aria-hidden": "true", children: j && /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": j.tone }) }),
                    /* @__PURE__ */ s("span", { className: f.meta, children: [
                      r.starred && /* @__PURE__ */ e("span", { className: f.starMark, "aria-hidden": "true", children: /* @__PURE__ */ e(q, { name: "star", size: 12 }) }),
                      /* @__PURE__ */ e("time", { children: r.time })
                    ] })
                  ] }),
                  /* @__PURE__ */ s("span", { className: f.line, children: [
                    /* @__PURE__ */ e("span", { className: f.subject, children: r.subject }),
                    /* @__PURE__ */ e("span", { className: f.preview, children: r.preview })
                  ] })
                ] }),
                /* @__PURE__ */ e("span", { className: f.srOnly, children: [r.unread && "unread", r.starred && "starred", j && `labeled ${j.name}`].filter(Boolean).map((E) => `, ${E}`).join("") })
              ]
            }
          ),
          /* @__PURE__ */ s("div", { className: f.actions, children: [
            /* @__PURE__ */ e(se, { content: r.starred ? "Unstar" : "Star", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.action,
                "aria-label": `Star ${he(r)}`,
                "aria-pressed": !!r.starred,
                onClick: () => h(r),
                children: /* @__PURE__ */ e(q, { name: "star" })
              }
            ) }),
            /* @__PURE__ */ e(se, { content: Re.includes(r.folder) ? "Move to Inbox" : "Archive", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.action,
                "aria-label": Re.includes(r.folder) ? `Move to Inbox: ${he(r)}` : `Archive: ${he(r)}`,
                onClick: () => z(r, P),
                children: /* @__PURE__ */ e(
                  q,
                  {
                    name: Re.includes(r.folder) ? "inbox" : "archive"
                  }
                )
              }
            ) }),
            /* @__PURE__ */ e(
              Ko,
              {
                message: r,
                labels: n,
                onMove: l,
                onLabel: m,
                onStar: h,
                onOpenChange: g
              }
            )
          ] })
        ]
      },
      r.id
    );
  }) });
}
const Wo = [
  { id: "inbox", name: "Inbox", icon: "inbox" },
  { id: "starred", name: "Starred", icon: "star" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3" },
  { id: "archive", name: "Archive", icon: "archive" },
  { id: "spam", name: "Spam", icon: "shield-alert" },
  { id: "trash", name: "Trash", icon: "trash" }
];
function Ko({ message: t, labels: n, onMove: o, onLabel: i, onStar: d, onOpenChange: c }) {
  const [h, $] = M(!1);
  Se(() => (c(h), () => {
    h && c(!1);
  }), [h, c]);
  const l = [
    { type: "label", label: "Move to" },
    ...Wo.filter((m) => m.id !== "inbox" || t.folder !== "inbox").map((m) => ({
      label: m.name,
      icon: /* @__PURE__ */ e(q, { name: m.icon }),
      disabled: m.id === "starred" ? !!t.starred : t.folder === m.id,
      onSelect: () => m.id === "starred" ? d(t) : o(t, m.id)
    }))
  ];
  return n.length > 0 && l.push(
    { type: "label", label: "Label as", separatorBefore: !0 },
    ...n.map((m) => ({
      label: m.name,
      icon: /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": m.tone }),
      disabled: t.labelId === m.id,
      onSelect: () => i(t, m.id)
    }))
  ), /* @__PURE__ */ e(
    Ze,
    {
      open: h,
      onOpenChange: $,
      trigger: /* @__PURE__ */ e(se, { content: "Move to", disabled: h, side: "top", children: /* @__PURE__ */ e("button", { type: "button", className: f.action, "aria-label": `Move ${he(t)}`, children: /* @__PURE__ */ e(q, { name: "folder-input" }) }) }),
      items: l
    }
  );
}
function Go({
  reduced: t,
  onClose: n
}) {
  const o = Ae(), i = A(null), d = A(null), [c, h] = M({ to: "", subject: "", body: "" });
  U(() => {
    const l = i.current;
    d.current?.focus();
    const m = l?.parentElement?.querySelector("[data-compose]");
    if (!l || !m || t) return;
    const k = m.getBoundingClientRect(), g = l.getBoundingClientRect();
    l.animate(
      [
        {
          transform: `translate(${k.left - g.left}px, ${k.top - g.top}px) scale(${k.width / g.width}, ${k.height / g.height})`,
          borderRadius: getComputedStyle(m).borderRadius,
          opacity: 0.4
        },
        { transform: "none", borderRadius: getComputedStyle(l).borderRadius, opacity: 1 }
      ],
      { duration: 380, easing: ze }
    );
  }, [t]);
  const $ = (l) => {
    const m = { to: c.to.trim(), subject: c.subject.trim(), body: c.body.trim() }, k = !m.to && !m.subject && !m.body, g = l === "discarded" || l === "closed" ? { kind: l } : l === "draft" && k ? { kind: "closed" } : { kind: l, draft: m }, S = i.current, C = () => n(g);
    if (!S || t) return C();
    S.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "scale(0.96)" }
      ],
      { duration: 160, easing: ze, fill: "forwards" }
    ).onfinish = C;
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      className: f.composer,
      role: "dialog",
      "aria-labelledby": `${o}-title`,
      onKeyDown: (l) => {
        Me(l) || (l.key === "Escape" && (l.preventDefault(), l.stopPropagation(), $("draft")), on(l, "enter") && (l.preventDefault(), $("sent")));
      },
      children: /* @__PURE__ */ s(
        "form",
        {
          className: f.composerForm,
          noValidate: !0,
          onSubmit: (l) => {
            l.preventDefault(), $("sent");
          },
          children: [
            /* @__PURE__ */ s("header", { className: f.composerHeader, children: [
              /* @__PURE__ */ e("h3", { id: `${o}-title`, children: "New message" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: f.action,
                  "aria-label": "Save draft and close",
                  onClick: () => $("draft"),
                  children: /* @__PURE__ */ e(q, { name: "x" })
                }
              )
            ] }),
            /* @__PURE__ */ s("div", { className: f.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${o}-to`, children: "To" }),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: d,
                  id: `${o}-to`,
                  autoComplete: "off",
                  placeholder: "Name or email",
                  value: c.to,
                  onChange: (l) => h((m) => ({ ...m, to: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ s("div", { className: f.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${o}-subject`, children: "Subject" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${o}-subject`,
                  autoComplete: "off",
                  value: c.subject,
                  onChange: (l) => h((m) => ({ ...m, subject: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                className: f.body,
                "aria-label": "Message",
                placeholder: "Write a message",
                rows: 6,
                value: c.body,
                onChange: (l) => h((m) => ({ ...m, body: l.target.value }))
              }
            ),
            /* @__PURE__ */ s("footer", { className: f.composerFooter, children: [
              /* @__PURE__ */ s(Ce, { type: "submit", variant: "primary", size: "sm", children: [
                /* @__PURE__ */ e(q, { name: "send", size: 15 }),
                "Send"
              ] }),
              /* @__PURE__ */ e(Ce, { type: "button", variant: "ghost", size: "sm", onClick: () => $("discarded"), children: "Discard" })
            ] })
          ]
        }
      )
    }
  );
}
const Yo = "_docs_g4dhc_1", Uo = "_srOnly_g4dhc_50", Vo = "_frame_g4dhc_62", Xo = "_sidebar_g4dhc_73", Qo = "_wordmark_g4dhc_94", Jo = "_brandActions_g4dhc_95", Zo = "_searchClip_g4dhc_96", es = "_groupLabel_g4dhc_97 _label_4a8ja_81", ts = "_chevron_g4dhc_98", ns = "_activeDot_g4dhc_99", as = "_pages_g4dhc_100", rs = "_brandFold_g4dhc_116", os = "_brand_g4dhc_95", ss = "_versionTrigger_g4dhc_158", is = "_versionLabel_g4dhc_181", cs = "_versionChevron_g4dhc_186", ls = "_navPanel_g4dhc_191", ds = "_navInner_g4dhc_198", us = "_searchRow_g4dhc_207", hs = "_railToggle_g4dhc_217", ms = "_nav_g4dhc_191", ps = "_groupInner_g4dhc_246", _s = "_groupButton_g4dhc_250 _row_4a8ja_3", fs = "_groupHighlight_g4dhc_254 _current_4a8ja_51", gs = "_pageHighlight_g4dhc_255 _current_4a8ja_51", vs = "_groupIcon_g4dhc_259 _icon_4a8ja_61", bs = "_page_g4dhc_100 _row_4a8ja_3", ys = "_pageText_g4dhc_314", Ns = "_pageTitle_g4dhc_320", ws = "_pageSection_g4dhc_321", $s = "_mark_g4dhc_334", xs = "_empty_g4dhc_340", ks = "_emptyAction_g4dhc_356", Ss = "_main_g4dhc_363", Ts = "_outline_g4dhc_371", Cs = "_outlineToggle_g4dhc_379", Is = "_outlineTitle_g4dhc_383 _groupLabel_4a8ja_103", Ls = "_outlineBody_g4dhc_388", Os = "_indicator_g4dhc_402", Ds = "_outlineList_g4dhc_412", js = "_scroller_g4dhc_428", As = "_article_g4dhc_438", Ms = "_lede_g4dhc_451", Es = "_byline_g4dhc_459", Fs = "_bylineText_g4dhc_468", Ps = "_section_g4dhc_489", Bs = "_inlineCode_g4dhc_510", Rs = "_note_g4dhc_519", Hs = "_steps_g4dhc_542", zs = "_code_g4dhc_565", qs = "_codeBlock_g4dhc_569", Ws = "_codeHeader_g4dhc_578", Ks = "_codeFile_g4dhc_589", Gs = "_filename_g4dhc_604", Ys = "_language_g4dhc_612", Us = "_pre_g4dhc_626", Vs = "_punctuation_g4dhc_637", Xs = "_number_g4dhc_641", Qs = "_keyword_g4dhc_645", Js = "_string_g4dhc_649", Zs = "_comment_g4dhc_657", ei = "_copy_g4dhc_661", ti = "_copyPlain_g4dhc_686", ni = "_copyGlyph_g4dhc_693", ai = "_copyWord_g4dhc_700", ri = "_pager_g4dhc_704", oi = "_pagerLink_g4dhc_713", si = "_pagerNext_g4dhc_741", ii = "_togglePrefix_g4dhc_756", ci = "_toggleChevron_g4dhc_756", li = "_versionNote_g4dhc_774", di = "_moved_g4dhc_795", ui = "_currentSection_g4dhc_849", hi = "_outlinePanel_g4dhc_862", p = {
  docs: Yo,
  srOnly: Uo,
  frame: Vo,
  sidebar: Xo,
  wordmark: Qo,
  brandActions: Jo,
  searchClip: Zo,
  groupLabel: es,
  chevron: ts,
  activeDot: ns,
  pages: as,
  brandFold: rs,
  brand: os,
  versionTrigger: ss,
  versionLabel: is,
  versionChevron: cs,
  navPanel: ls,
  navInner: ds,
  searchRow: us,
  railToggle: hs,
  nav: ms,
  groupInner: ps,
  groupButton: _s,
  groupHighlight: fs,
  pageHighlight: gs,
  groupIcon: vs,
  page: bs,
  pageText: ys,
  pageTitle: Ns,
  pageSection: ws,
  mark: $s,
  empty: xs,
  emptyAction: ks,
  main: Ss,
  outline: Ts,
  outlineToggle: Cs,
  outlineTitle: Is,
  outlineBody: Ls,
  indicator: Os,
  outlineList: Ds,
  scroller: js,
  article: As,
  lede: Ms,
  byline: Es,
  bylineText: Fs,
  section: Ps,
  inlineCode: Bs,
  note: Rs,
  steps: Hs,
  code: zs,
  codeBlock: qs,
  codeHeader: Ws,
  codeFile: Ks,
  filename: Gs,
  language: Ys,
  pre: Us,
  punctuation: Vs,
  number: Xs,
  keyword: Qs,
  string: Js,
  function: "_function_g4dhc_653",
  comment: Zs,
  copy: ei,
  copyPlain: ti,
  copyGlyph: ni,
  copyWord: ai,
  pager: ri,
  pagerLink: oi,
  pagerNext: si,
  togglePrefix: ii,
  toggleChevron: ci,
  versionNote: li,
  moved: di,
  currentSection: ui,
  outlinePanel: hi
}, mi = "cubic-bezier(0.22, 1, 0.36, 1)", mt = 880;
function pt(t, n) {
  const o = n.trim().toLowerCase();
  return o ? t.flatMap(
    (i) => i.pages.flatMap((d) => {
      const c = d.title.toLowerCase().includes(o) || i.title.toLowerCase().includes(o), h = c ? void 0 : d.sections.find(($) => $.title.toLowerCase().includes(o))?.title;
      return c || h ? [{ page: d.id, title: d.title, section: h }] : [];
    })
  ) : [];
}
function zi({
  brand: t,
  label: n = "Documentation",
  groups: o,
  versions: i,
  version: d,
  defaultVersion: c,
  onVersionChange: h,
  latestNote: $,
  activeId: l,
  defaultActiveId: m,
  onActiveIdChange: k,
  pageUrl: g,
  searchHint: S = "Check the spelling, or try a broader word.",
  defaultCollapsed: C = !1,
  onCollapsedChange: L,
  className: x
}) {
  const v = Ke(), _ = Ae(), D = o.flatMap((u) => u.pages), z = (u) => o.find((a) => a.pages.some((y) => y.id === u)), w = i?.[0], [r, T] = ke(l, m ?? D[0].id), [P, j] = ke(d, c ?? w), E = (u) => P === w || !u.isNew, [V, ae] = M(
    () => Object.fromEntries(o.filter((u) => u.defaultOpen || u.pages.some((a) => a.id === r)).map((u) => [u.id, !0]))
  ), [W, J] = M(C), [Z, ue] = M(""), [Q, ie] = M({}), [F, te] = M(null), [oe, ce] = M(""), [O, B] = M(""), [K, pe] = M(null), G = A(null), le = A(null), ve = A(null), H = D.find((u) => u.id === r), be = K?.page === r ? K.section : H.sections[0].id, _e = pt(o, Z), ye = Z.trim() !== "", [re, we] = M(r);
  re !== r && (we(r), ae((u) => ({ ...u, [z(r).id]: !0 }))), U(() => {
    ve.current?.scrollTo({ top: 0 });
  }, [r]);
  const fe = A(null);
  if (!fe.current) {
    const u = new qe(C ? 0 : 1, { omega: Ue, eps: 5e-4 }), a = new We((y) => (u.step(y), le.current?.style.setProperty("--open", String(Math.round(u.x * 1e4) / 1e4)), !u.resting));
    fe.current = { spring: u, ticker: a };
  }
  U(() => {
    const { spring: u, ticker: a } = fe.current;
    if (u.target = W ? 0 : 1, v || !G.current?.dataset.ready) {
      a.stop(), u.snap(), le.current?.style.setProperty("--open", String(u.x));
      return;
    }
    a.kick();
  }, [W, v]), U(() => () => fe.current?.ticker.stop(), []), U(() => {
    const u = G.current;
    if (!u) return;
    let a = u.offsetWidth >= mt;
    a || J(!0);
    const y = new ResizeObserver(() => {
      const R = u.offsetWidth >= mt;
      R !== a && J(!R), a = R;
    });
    return y.observe(u), requestAnimationFrame(() => u.dataset.ready = "1"), () => y.disconnect();
  }, []);
  const Ne = De(() => {
    const u = !W;
    J(u), B(u ? "Sidebar collapsed" : "Sidebar expanded"), L?.(u);
  }, [W, L]);
  Ye(G, Ne);
  const b = (u) => {
    const a = D.find((y) => y.id === u);
    te(null), T(u), B(a.title), k?.(u, a);
  }, X = (u) => {
    j(u), h?.(u);
    const a = (ee) => u === w || !ee.isNew;
    if (a(H))
      return te(null), B(`Showing ${u}`);
    const y = z(r).pages.find(a) ?? D.find(a);
    b(y.id);
    const R = `${H.title} isn't part of ${u}, so you're on ${y.title}.`;
    te({ page: y.id, text: R }), B(`Showing ${u}. ${R}`);
  }, Y = (u) => {
    ue(u), ie({});
    const a = pt(o, u).length;
    ce(u.trim() ? a ? `${a} ${a === 1 ? "page matches" : "pages match"} ${u.trim()}` : `No pages match ${u.trim()}` : "");
  };
  Se(() => {
    const u = ve.current;
    if (!u) return;
    let a = 0;
    const y = () => {
      a = 0;
      const ee = u.getBoundingClientRect().top + 80;
      let ne = H.sections[0].id;
      for (const de of H.sections) {
        const tt = u.querySelector(`[data-section="${de.id}"]`);
        tt && tt.getBoundingClientRect().top <= ee && (ne = de.id);
      }
      u.scrollTop + u.clientHeight >= u.scrollHeight - 2 && (ne = H.sections[H.sections.length - 1].id), pe({ page: H.id, section: ne });
    }, R = () => {
      a || (a = requestAnimationFrame(y));
    };
    return u.addEventListener("scroll", R, { passive: !0 }), () => {
      u.removeEventListener("scroll", R), cancelAnimationFrame(a);
    };
  }, [H]);
  const $e = (u) => {
    const a = ve.current, y = a?.querySelector(`[data-section="${u}"]`);
    !a || !y || (a.scrollTo({ top: y.offsetTop - 36, behavior: v ? "auto" : "smooth" }), y.querySelector("h3")?.focus({ preventScroll: !0 }));
  }, Le = D.filter(E), Ee = Le.findIndex((u) => u.id === r), Oe = Le[Ee - 1], xe = Le[Ee + 1];
  return /* @__PURE__ */ s("section", { ref: G, "data-fold-shortcut": "", className: x ? `${p.docs} ${x}` : p.docs, "aria-label": n, children: [
    /* @__PURE__ */ s("div", { className: p.frame, children: [
      /* @__PURE__ */ s("div", { ref: le, className: p.sidebar, "data-rail": W || void 0, children: [
        /* @__PURE__ */ e("div", { className: p.brandFold, children: /* @__PURE__ */ s("div", { className: p.brand, "data-rail-hidden": "", inert: W || void 0, children: [
          /* @__PURE__ */ s("span", { className: p.wordmark, children: [
            t.name,
            t.suffix && /* @__PURE__ */ s(me, { children: [
              " ",
              /* @__PURE__ */ e("span", { children: t.suffix })
            ] })
          ] }),
          i && P && /* @__PURE__ */ e("div", { className: p.brandActions, children: /* @__PURE__ */ e(vi, { versions: i, version: P, reduced: v, onSelect: X }) })
        ] }) }),
        /* @__PURE__ */ e("div", { className: p.navPanel, children: /* @__PURE__ */ s("div", { className: p.navInner, children: [
          /* @__PURE__ */ s("div", { className: p.searchRow, children: [
            /* @__PURE__ */ e("div", { className: p.searchClip, "data-rail-hidden": "", inert: W || void 0, children: /* @__PURE__ */ e(
              vt,
              {
                id: `${_}-search`,
                label: "Search docs",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search docs",
                "aria-controls": `${_}-tree`,
                ...ft("search"),
                value: Z,
                onValueChange: Y,
                onKeyDown: (u) => {
                  Me(u) || (u.key === "Enter" ? (u.preventDefault(), _e[0] && b(_e[0].page)) : u.key === "Escape" && Z ? (u.preventDefault(), Y("")) : u.key === "ArrowDown" && (u.preventDefault(), G.current?.querySelector("[data-nav-item]")?.focus()));
                }
              }
            ) }),
            /* @__PURE__ */ e(se, { content: W ? "Expand sidebar" : "Collapse sidebar", disabled: !W, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: p.railToggle,
                "aria-label": W ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !W,
                "aria-keyshortcuts": "[",
                onClick: Ne,
                children: /* @__PURE__ */ e(je, { folded: W })
              }
            ) })
          ] }),
          /* @__PURE__ */ e(
            _i,
            {
              id: `${_}-tree`,
              groups: o,
              current: r,
              open: V,
              rail: W,
              matches: ye ? _e : null,
              visible: E,
              query: Z,
              searchHint: S,
              reduced: v,
              onOpen: b,
              shut: Q,
              onToggle: (u, a) => ye ? ie((y) => ({ ...y, [u]: a === void 0 ? !y[u] : !a })) : ae((y) => ({ ...y, [u]: a ?? !y[u] })),
              onExpand: () => J(!1),
              onClear: () => Y("")
            }
          )
        ] }) }),
        /* @__PURE__ */ e("p", { className: p.srOnly, role: "status", "aria-live": "polite", children: oe })
      ] }),
      /* @__PURE__ */ s("div", { className: p.main, children: [
        /* @__PURE__ */ e(gi, { ids: _, page: r, sections: H.sections, active: be, reduced: v, onJump: $e }),
        /* @__PURE__ */ e("div", { ref: ve, className: p.scroller, children: /* @__PURE__ */ e(Ge, { swapKey: r, reduced: v, children: /* @__PURE__ */ s("article", { className: p.article, "aria-labelledby": `${_}-${r}-title`, "data-swap-item": "0", children: [
          w && P !== w && /* @__PURE__ */ s("aside", { className: p.versionNote, children: [
            /* @__PURE__ */ e(q, { name: "info" }),
            /* @__PURE__ */ s("p", { children: [
              F?.page === r && /* @__PURE__ */ e("span", { className: p.moved, children: F.text }),
              "You're reading ",
              P,
              ".",
              $ && ` ${$}`
            ] }),
            /* @__PURE__ */ s(Ce, { size: "sm", variant: "secondary", onClick: () => X(w), children: [
              "Use ",
              w
            ] })
          ] }),
          /* @__PURE__ */ e("h2", { id: `${_}-${r}-title`, tabIndex: -1, children: H.title }),
          /* @__PURE__ */ e("p", { className: p.lede, children: H.lede }),
          /* @__PURE__ */ s("div", { className: p.byline, children: [
            /* @__PURE__ */ e(Ie, { person: H.author }),
            /* @__PURE__ */ s("span", { className: p.bylineText, children: [
              /* @__PURE__ */ e("strong", { children: H.author.name }),
              /* @__PURE__ */ s("span", { children: [
                "Updated ",
                H.updated
              ] })
            ] }),
            g && /* @__PURE__ */ e(It, { label: "Copy link", plain: !0, text: g(H) })
          ] }),
          H.sections.map((u) => /* @__PURE__ */ s("section", { className: p.section, "data-section": u.id, "aria-labelledby": `${_}-${r}-${u.id}`, children: [
            /* @__PURE__ */ e("h3", { id: `${_}-${r}-${u.id}`, tabIndex: -1, children: u.title }),
            u.blocks.map((a, y) => /* @__PURE__ */ e(pi, { block: a }, y))
          ] }, u.id)),
          /* @__PURE__ */ s("nav", { className: p.pager, "aria-label": "Previous and next page", children: [
            Oe && /* @__PURE__ */ s("button", { type: "button", className: p.pagerLink, onClick: () => b(Oe.id), children: [
              /* @__PURE__ */ s("span", { children: [
                /* @__PURE__ */ e(q, { name: "chevron-left", size: 14 }),
                "Previous"
              ] }),
              /* @__PURE__ */ e("strong", { children: Oe.title })
            ] }),
            xe && /* @__PURE__ */ s("button", { type: "button", className: `${p.pagerLink} ${p.pagerNext}`, onClick: () => b(xe.id), children: [
              /* @__PURE__ */ s("span", { children: [
                "Next",
                /* @__PURE__ */ e(q, { name: "chevron-right", size: 14 })
              ] }),
              /* @__PURE__ */ e("strong", { children: xe.title })
            ] })
          ] })
        ] }, r) }) })
      ] })
    ] }),
    /* @__PURE__ */ e("p", { className: p.srOnly, role: "status", "aria-live": "polite", children: O })
  ] });
}
function Xe({ parts: t }) {
  return /* @__PURE__ */ e(me, { children: t.map(
    (n, o) => typeof n == "string" ? n : /* @__PURE__ */ e("code", { className: p.inlineCode, children: n.code }, o)
  ) });
}
function pi({ block: t }) {
  if (t.kind === "p")
    return /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Xe, { parts: t.text }) });
  if (t.kind === "note")
    return /* @__PURE__ */ s("aside", { className: p.note, children: [
      /* @__PURE__ */ e(q, { name: "info" }),
      /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Xe, { parts: t.text }) })
    ] });
  if (t.kind === "steps")
    return /* @__PURE__ */ e("ol", { className: p.steps, children: t.items.map((o, i) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Xe, { parts: o }) }, i)) });
  const n = t.tokens.map((o) => o[1]).join("");
  return /* @__PURE__ */ e("div", { className: p.code, children: /* @__PURE__ */ s("section", { className: p.codeBlock, "aria-label": `${t.title === "Source code" ? t.lang : t.title} source code`, children: [
    /* @__PURE__ */ s("header", { className: p.codeHeader, children: [
      /* @__PURE__ */ s("div", { className: p.codeFile, children: [
        /* @__PURE__ */ e(q, { name: "file-code-corner" }),
        /* @__PURE__ */ s("span", { className: p.filename, children: [
          /* @__PURE__ */ e("span", { "aria-hidden": "true", children: t.title }),
          /* @__PURE__ */ e("span", { className: p.srOnly, children: t.title })
        ] }),
        /* @__PURE__ */ e("span", { className: p.language, children: t.lang })
      ] }),
      /* @__PURE__ */ e(It, { label: "Copy code", text: n })
    ] }),
    /* @__PURE__ */ e("pre", { className: p.pre, tabIndex: 0, "aria-label": "Selectable source code", children: /* @__PURE__ */ e("code", { children: t.tokens.map(
      ([o, i], d) => o ? /* @__PURE__ */ e("span", { className: p[o], children: i }, d) : i
    ) }) })
  ] }) });
}
function It({ label: t, text: n, plain: o }) {
  const [i, d] = M("idle"), c = A(0);
  Se(() => () => clearTimeout(c.current), []);
  const h = async () => {
    let l = !0;
    try {
      await navigator.clipboard.writeText(n);
    } catch {
      l = !1;
    }
    d(l ? "copied" : "failed"), clearTimeout(c.current), c.current = window.setTimeout(() => d("idle"), 1600);
  }, $ = i === "copied" ? "Copied" : i === "failed" ? "Failed" : t;
  return /* @__PURE__ */ s(me, { children: [
    /* @__PURE__ */ s("button", { type: "button", className: `${p.copy}${o ? ` ${p.copyPlain}` : ""}`, "aria-label": t, "data-copy-state": i, onClick: h, children: [
      /* @__PURE__ */ e("span", { className: p.copyGlyph, "aria-hidden": "true", children: /* @__PURE__ */ e(q, { name: i === "copied" ? "check" : "copy" }) }),
      /* @__PURE__ */ e("span", { className: p.copyWord, "aria-hidden": "true", children: $ })
    ] }),
    /* @__PURE__ */ e("span", { className: p.srOnly, role: "status", "aria-live": "polite", children: i === "idle" ? "" : `${t}: ${$}` })
  ] });
}
function _i({ id: t, groups: n, current: o, open: i, rail: d, matches: c, visible: h, shut: $, query: l, searchHint: m, reduced: k, onOpen: g, onToggle: S, onExpand: C, onClear: L }) {
  const x = A(null), v = (_) => {
    const D = [...x.current?.querySelectorAll("[data-nav-item]") ?? []].filter((P) => !P.closest("[inert]")), z = D.indexOf(document.activeElement);
    if (z < 0) return;
    const w = D[z], r = w.dataset.group;
    let T;
    if (_.key === "ArrowDown") T = D[z + 1];
    else if (_.key === "ArrowUp") T = D[z - 1];
    else if (_.key === "Home") T = D[0];
    else if (_.key === "End") T = D[D.length - 1];
    else if (_.key === "ArrowLeft")
      r && w.getAttribute("aria-expanded") === "true" ? S(r, !1) : r || (T = w.closest("[data-group-wrap]")?.querySelector("[data-group]") ?? void 0);
    else if (_.key === "ArrowRight")
      r && w.getAttribute("aria-expanded") === "false" ? S(r, !0) : r && (T = D[z + 1]);
    else return;
    _.preventDefault(), T?.focus();
  };
  return c && c.length === 0 ? /* @__PURE__ */ e("nav", { ref: x, className: p.nav, id: t, "aria-label": "Documentation", children: /* @__PURE__ */ s("div", { className: p.empty, children: [
    /* @__PURE__ */ s("p", { children: [
      "No pages match “",
      l.trim(),
      "”"
    ] }),
    /* @__PURE__ */ e("span", { children: m }),
    /* @__PURE__ */ e(Ce, { size: "sm", variant: "secondary", className: p.emptyAction, onClick: L, children: "Clear search" })
  ] }) }) : /* @__PURE__ */ e("nav", { ref: x, className: p.nav, id: t, "aria-label": "Documentation", onKeyDown: v, children: n.map((_) => {
    const D = (c ? _.pages.filter((r) => c.some((T) => T.page === r.id)) : _.pages).filter(h);
    if (D.length === 0) return null;
    const z = _.pages.some((r) => r.id === o), w = c ? !$[_.id] : !!i[_.id];
    return /* @__PURE__ */ e(
      fi,
      {
        id: `${t}-${_.id}`,
        group: _.id,
        title: _.title,
        icon: _.icon,
        expanded: w && !d,
        lit: z && (!w || d),
        rail: d,
        reduced: k,
        onToggle: () => {
          d ? (C(), S(_.id, !0)) : S(_.id);
        },
        children: D.map((r) => {
          const T = c?.find((P) => P.page === r.id);
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ s("button", { type: "button", className: p.page, "data-nav-item": "true", "data-page": r.id, "aria-current": o === r.id ? "page" : void 0, onClick: () => g(r.id), children: [
            o === r.id && /* @__PURE__ */ e("span", { className: p.pageHighlight }),
            /* @__PURE__ */ s("span", { className: p.pageText, children: [
              /* @__PURE__ */ e("span", { className: p.pageTitle, children: /* @__PURE__ */ e(_t, { text: r.title, query: l }) }),
              T?.section && /* @__PURE__ */ e("span", { className: p.pageSection, children: /* @__PURE__ */ e(_t, { text: T.section, query: l }) })
            ] }),
            r.isNew && /* @__PURE__ */ e(ln, { tone: "info", size: "sm", children: "New" })
          ] }) }, r.id);
        })
      },
      _.id
    );
  }) });
}
function _t({ text: t, query: n }) {
  const o = n.trim(), i = o ? t.toLowerCase().indexOf(o.toLowerCase()) : -1;
  return i < 0 ? /* @__PURE__ */ e(me, { children: t }) : /* @__PURE__ */ s(me, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: p.mark, children: t.slice(i, i + o.length) }),
    t.slice(i + o.length)
  ] });
}
function fi({ id: t, group: n, title: o, icon: i, expanded: d, lit: c, rail: h, reduced: $, onToggle: l, children: m }) {
  const [k, g] = M(d);
  return d && !k && g(!0), /* @__PURE__ */ s("div", { className: p.groupInner, "data-group-wrap": "", children: [
    /* @__PURE__ */ e(se, { content: o, disabled: !h, side: "right", children: /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: p.groupButton,
        "data-nav-item": "true",
        "data-group": n,
        "aria-expanded": d,
        "aria-controls": d ? t : void 0,
        "data-current": c || void 0,
        onClick: l,
        children: [
          c && /* @__PURE__ */ e("span", { className: p.groupHighlight }),
          /* @__PURE__ */ e("span", { className: p.groupIcon, "aria-hidden": "true", children: i }),
          /* @__PURE__ */ e("span", { className: p.groupLabel, children: o }),
          c && /* @__PURE__ */ s(me, { children: [
            /* @__PURE__ */ e("span", { className: p.activeDot }),
            /* @__PURE__ */ e("span", { className: p.srOnly, children: "Contains the current page" })
          ] }),
          /* @__PURE__ */ e(q, { name: "chevron-right", size: 14, className: p.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e(et, { open: d, reduced: $, onClosed: () => g(!1), children: /* @__PURE__ */ e("div", { children: k && /* @__PURE__ */ e("ul", { className: p.pages, id: t, children: m }) }) })
  ] });
}
function gi({ ids: t, page: n, sections: o, active: i, reduced: d, onJump: c }) {
  const h = A(null), $ = A(null), [l, m] = M(!1), k = A(!1), g = o.find((S) => S.id === i) ?? o[0];
  return U(() => {
    const S = h.current?.querySelector(`[data-outline="${i}"]`), C = $.current;
    if (!S || !C) return;
    const L = S.offsetTop, x = S.offsetHeight;
    if (!k.current || d) {
      C.style.transform = L ? `translateY(${L}px)` : "none", C.style.height = `${x}px`, k.current = !0;
      return;
    }
    const v = getComputedStyle(C);
    C.animate([{ transform: v.transform, height: v.height }, { transform: `translateY(${L}px)`, height: `${x}px` }], { duration: 360, easing: mi }), C.style.transform = L ? `translateY(${L}px)` : "none", C.style.height = `${x}px`;
  }, [i, n, d]), /* @__PURE__ */ s("div", { className: p.outline, children: [
    /* @__PURE__ */ s("button", { type: "button", className: p.outlineToggle, "aria-expanded": l, "aria-controls": `${t}-outline`, "aria-label": `On this page, ${g.title}`, onClick: () => m((S) => !S), children: [
      /* @__PURE__ */ e(q, { name: "table-of-contents" }),
      /* @__PURE__ */ e("span", { className: p.togglePrefix, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ e("span", { className: p.currentSection, "aria-hidden": "true", children: /* @__PURE__ */ e(ge, { text: g.title, reduced: d }) }),
      /* @__PURE__ */ e(q, { name: "chevron-down", className: p.toggleChevron })
    ] }),
    /* @__PURE__ */ e("div", { className: p.outlinePanel, id: `${t}-outline`, "data-open": l, children: /* @__PURE__ */ s("nav", { className: p.outlineNav, "aria-label": "On this page", children: [
      /* @__PURE__ */ e("p", { className: p.outlineTitle, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ s("div", { ref: h, className: p.outlineBody, children: [
        /* @__PURE__ */ e("span", { ref: $, className: p.indicator, "aria-hidden": "true" }),
        /* @__PURE__ */ e("ol", { className: p.outlineList, children: o.map((S) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "a",
          {
            href: `#${t}-${n}-${S.id}`,
            "data-outline": S.id,
            "aria-current": S.id === i ? "location" : void 0,
            onClick: (C) => {
              C.preventDefault(), m(!1), c(S.id);
            },
            children: S.title
          }
        ) }, S.id)) })
      ] })
    ] }) })
  ] });
}
function vi({ versions: t, version: n, reduced: o, onSelect: i }) {
  return /* @__PURE__ */ e("div", { role: "group", "aria-label": "Documentation version", children: /* @__PURE__ */ e(
    Ze,
    {
      trigger: /* @__PURE__ */ s("button", { type: "button", className: p.versionTrigger, children: [
        /* @__PURE__ */ e("span", { className: p.versionLabel, children: /* @__PURE__ */ e(ge, { text: n, reduced: o }) }),
        /* @__PURE__ */ e(q, { name: "chevron-down", size: 15, className: p.versionChevron })
      ] }),
      items: [
        {
          type: "radio",
          label: "Documentation version",
          value: n,
          onValueChange: i,
          options: t.map((d) => ({ value: d, label: d }))
        }
      ]
    }
  ) });
}
export {
  zi as DocsSidebar,
  Hi as InboxSidebar,
  Bi as SidebarRail,
  Ri as WorkspaceSidebar
};
