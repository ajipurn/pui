import { jsx as b, Fragment as L } from "react/jsx-runtime";
import { useRef as w, useLayoutEffect as S, useState as N, useCallback as $ } from "react";
import { S as B, T as A } from "./spring-D7E6BJgv.js";
import { u as E } from "./use-reduced-motion-D6botKIT.js";
const M = (i) => i == null || i === !1;
function j(i, s, o) {
  const [u, p] = N(() => ({ next: 1, layers: [{ id: 0, key: i, value: s, phase: "rest" }] })), c = w(s);
  let { layers: t } = u;
  const d = t[t.length - 1];
  if (d.key !== i) {
    const a = o ? [] : t.slice(0, -1).filter((m) => m.key !== i), l = o || M(c.current) ? [] : [{ ...d, value: c.current, phase: "exit" }], n = { next: u.next + 1, layers: [...a, ...l, { id: u.next, key: i, value: s, phase: o ? "rest" : "enter" }] };
    p(n), t = n.layers;
  }
  S(() => {
    c.current = s;
  });
  const r = $((a) => p((l) => ({ ...l, layers: l.layers.filter((n, m) => n.id !== a || m === l.layers.length - 1) })), []), f = t[t.length - 1];
  return { layers: t.map((a) => a === f ? { ...a, value: s } : a), drop: r };
}
async function q(i) {
  for (; ; ) {
    const s = i.getAnimations({ subtree: !0 }).filter((o) => (o.playState === "running" || o.playState === "paused") && o.effect?.getComputedTiming().endTime !== 1 / 0);
    if (!s.length) return;
    await Promise.allSettled(s.map((o) => o.finished));
  }
}
function z({
  swapKey: i,
  children: s,
  reduced: o,
  as: u = "span",
  bare: p,
  itemClassName: c,
  itemProps: t,
  order: d = "exit-first",
  onEnter: r,
  onExit: f,
  width: a,
  ref: l,
  ...n
}) {
  const m = E(), h = o ?? m, { layers: g, drop: T } = j(i, { node: s, className: c, props: t }, h), v = w(/* @__PURE__ */ new Map()), y = w(/* @__PURE__ */ new Map()), C = w(null), k = w({ onEnter: r, onExit: f });
  k.current = { onEnter: r, onExit: f }, S(() => {
    for (const e of g) {
      const x = v.current.get(e.id);
      !x || y.current.get(e.id) === e.phase || (y.current.set(e.id, e.phase), e.phase === "enter" && k.current.onEnter?.(x), e.phase === "exit" && (k.current.onExit?.(x), q(x).then(() => {
        y.current.get(e.id) === "exit" && (y.current.delete(e.id), T(e.id));
      })));
    }
    for (const e of y.current.keys()) g.some((x) => x.id === e) || y.current.delete(e);
  }), F(a ? C : null, g[g.length - 1].id, h, a);
  const R = (d === "exit-first" ? g : [g[g.length - 1], ...g.slice(0, -1)]).map(
    (e) => M(e.value.node) ? null : /* @__PURE__ */ b(
      u,
      {
        ref: (x) => {
          x ? v.current.set(e.id, x) : v.current.delete(e.id);
        },
        className: e.value.className,
        ...e.value.props,
        "data-phase": e.phase === "rest" ? void 0 : e.phase,
        "aria-hidden": e.phase === "exit" || void 0,
        inert: e.phase === "exit" || void 0,
        children: e.value.node
      },
      e.id
    )
  );
  return p ? /* @__PURE__ */ b(L, { children: R }) : /* @__PURE__ */ b(
    u,
    {
      ref: (e) => {
        C.current = e, typeof l == "function" ? l(e) : l && (l.current = e);
      },
      ...n,
      children: R
    }
  );
}
function F(i, s, o, u) {
  const p = w({ id: s, width: 0 });
  S(() => {
    const c = i?.current, t = p.current;
    if (!c || !u) return;
    if (t.el = c, !t.spring) {
      const n = new B(0, u);
      t.spring = n, t.ticker = new A((m) => (n.step(m), t.width = n.x, t.el && (t.el.style.width = n.resting ? "" : `${n.x}px`), !n.resting));
    }
    const { spring: d, ticker: r } = t;
    if (t.id === s) {
      r.running || (t.width = c.getBoundingClientRect().width);
      return;
    }
    t.id = s;
    const f = t.width;
    c.style.width = "";
    const a = [...c.children].filter((n) => n instanceof HTMLElement && n.dataset.phase === "exit");
    for (const n of a) n.style.display = "none";
    const l = c.getBoundingClientRect().width;
    for (const n of a) n.style.display = "";
    if (o || !f || Math.abs(l - f) < 0.5) {
      r.stop(), t.width = l;
      return;
    }
    r.running || d.snap(f), d.target = l, c.style.width = `${d.x}px`, r.kick();
  }), S(() => () => p.current.ticker?.stop(), []);
}
function G(i, s, o, u) {
  const p = w(u);
  p.current = u;
  const c = w({
    key: s,
    node: null,
    box: { left: 0, top: 0, width: 0 }
  });
  S(() => {
    const t = i.current;
    if (!t) return;
    const d = t.querySelector(":scope > [data-swap]"), r = c.current, f = t.getBoundingClientRect(), a = d?.getBoundingClientRect();
    if (c.current = { key: s, node: d, box: a ? { left: a.left - f.left, top: a.top - f.top, width: a.width } : r.box }, r.key === s || o || !r.node || !d || r.node === d) return;
    const { enter: l, exit: n, ghostClassName: m } = p.current, h = r.node;
    h.removeAttribute("data-swap"), h.setAttribute("aria-hidden", "true"), h.inert = !0, m && h.classList.add(m), Object.assign(h.style, { left: `${r.box.left}px`, top: `${r.box.top}px`, width: `${r.box.width}px` }), t.appendChild(h);
    const g = () => h.remove();
    n(h).then(g, g), l?.(d);
  }, [s, o, i]);
}
function D({ text: i, reduced: s, className: o, textClassName: u, enter: p, exit: c, ghostClassName: t, "aria-hidden": d }) {
  const r = w(null);
  return G(r, i, s, { enter: p, exit: c, ghostClassName: t }), /* @__PURE__ */ b("span", { ref: r, className: o, "aria-hidden": d, children: /* @__PURE__ */ b("span", { "data-swap": "", className: u, children: i }, i) });
}
export {
  z as S,
  D as T,
  G as a,
  j as u
};
