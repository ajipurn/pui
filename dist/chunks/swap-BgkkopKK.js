import { jsx as y, Fragment as B } from "react/jsx-runtime";
import { useRef as w, useLayoutEffect as v, useState as L, useCallback as N } from "react";
import { S as $, T as z } from "./spring-COn8k6aB.js";
import { u as A } from "./use-reduced-motion-D6botKIT.js";
const M = (i) => i == null || i === !1;
function E(i, r, c) {
  const [u, p] = L(() => ({ next: 1, layers: [{ id: 0, key: i, value: r, phase: "rest" }] })), n = w(r);
  let { layers: e } = u;
  const d = e[e.length - 1];
  if (d.key !== i) {
    const a = c ? [] : e.slice(0, -1).filter((x) => x.key !== i), l = c || M(n.current) ? [] : [{ ...d, value: n.current, phase: "exit" }], s = { next: u.next + 1, layers: [...a, ...l, { id: u.next, key: i, value: r, phase: c ? "rest" : "enter" }] };
    p(s), e = s.layers;
  }
  v(() => {
    n.current = r;
  });
  const o = N((a) => p((l) => ({ ...l, layers: l.layers.filter((s, x) => s.id !== a || x === l.layers.length - 1) })), []), f = e[e.length - 1];
  return { layers: e.map((a) => a === f ? { ...a, value: r } : a), drop: o };
}
async function j(i) {
  for (; ; ) {
    const r = i.getAnimations({ subtree: !0 }).filter((c) => (c.playState === "running" || c.playState === "paused") && c.effect?.getComputedTiming().endTime !== 1 / 0);
    if (!r.length) return;
    await Promise.allSettled(r.map((c) => c.finished));
  }
}
function W({
  swapKey: i,
  children: r,
  reduced: c,
  as: u = "span",
  bare: p,
  itemClassName: n,
  itemProps: e,
  order: d = "exit-first",
  onEnter: o,
  onExit: f,
  width: a,
  ref: l,
  ...s
}) {
  const x = A(), h = c ?? x, { layers: g, drop: T } = E(i, { node: r, className: n, props: e }, h), S = w(/* @__PURE__ */ new Map()), b = w(/* @__PURE__ */ new Map()), C = w(null), k = w({ onEnter: o, onExit: f });
  k.current = { onEnter: o, onExit: f }, v(() => {
    for (const t of g) {
      const m = S.current.get(t.id);
      !m || b.current.get(t.id) === t.phase || (b.current.set(t.id, t.phase), t.phase === "enter" && k.current.onEnter?.(m), t.phase === "exit" && (k.current.onExit?.(m), j(m).then(() => {
        b.current.get(t.id) === "exit" && (b.current.delete(t.id), T(t.id));
      })));
    }
    for (const t of b.current.keys()) g.some((m) => m.id === t) || b.current.delete(t);
  }), O(a ? C : null, g[g.length - 1].id, h, a);
  const R = (d === "exit-first" ? g : [g[g.length - 1], ...g.slice(0, -1)]).map(
    (t) => M(t.value.node) ? null : /* @__PURE__ */ y(
      u,
      {
        ref: (m) => {
          m ? S.current.set(t.id, m) : S.current.delete(t.id);
        },
        className: t.value.className,
        ...t.value.props,
        "data-phase": t.phase === "rest" ? void 0 : t.phase,
        "aria-hidden": t.phase === "exit" || void 0,
        inert: t.phase === "exit" || void 0,
        children: t.value.node
      },
      t.id
    )
  );
  return p ? /* @__PURE__ */ y(B, { children: R }) : /* @__PURE__ */ y(
    u,
    {
      ref: (t) => {
        C.current = t, typeof l == "function" ? l(t) : l && (l.current = t);
      },
      ...s,
      children: R
    }
  );
}
function O(i, r, c, u) {
  const p = w({ id: r, width: 0 });
  v(() => {
    const n = i?.current, e = p.current;
    if (!n || !u) return;
    if (e.el !== n && (e.el = n, e.width = n.getBoundingClientRect().width, e.observer?.disconnect(), e.observer = new ResizeObserver(([s]) => {
      e.ticker?.running || (e.width = s.borderBoxSize[0].inlineSize);
    }), e.observer.observe(n)), !e.spring) {
      const s = new $(0, u);
      e.spring = s, e.ticker = new z((x) => (s.step(x), e.width = s.x, e.el && (e.el.style.width = s.resting ? "" : `${s.x}px`), !s.resting));
    }
    const { spring: d, ticker: o } = e;
    if (e.id === r) return;
    e.id = r;
    const f = e.width;
    n.style.width = "";
    const a = [...n.children].filter((s) => s instanceof HTMLElement && s.dataset.phase === "exit");
    for (const s of a) s.style.display = "none";
    const l = n.getBoundingClientRect().width;
    for (const s of a) s.style.display = "";
    if (c || !f || Math.abs(l - f) < 0.5) {
      o.stop(), e.width = l;
      return;
    }
    o.running || d.snap(f), d.target = l, n.style.width = `${d.x}px`, o.kick();
  }), v(
    () => () => {
      const n = p.current;
      n.ticker?.stop(), n.observer?.disconnect(), n.el = void 0;
    },
    []
  );
}
function q(i, r, c, u) {
  const p = w(u);
  p.current = u;
  const n = w({
    key: r,
    node: null,
    box: { left: 0, top: 0, width: 0 }
  });
  v(() => {
    const e = i.current;
    if (!e) return;
    const d = e.querySelector(":scope > [data-swap]"), o = n.current, f = e.getBoundingClientRect(), a = d?.getBoundingClientRect();
    if (n.current = { key: r, node: d, box: a ? { left: a.left - f.left, top: a.top - f.top, width: a.width } : o.box }, o.key === r || c || !o.node || !d || o.node === d) return;
    const { enter: l, exit: s, ghostClassName: x } = p.current, h = o.node;
    h.removeAttribute("data-swap"), h.setAttribute("aria-hidden", "true"), h.inert = !0, x && h.classList.add(x), Object.assign(h.style, { left: `${o.box.left}px`, top: `${o.box.top}px`, width: `${o.box.width}px` }), e.appendChild(h);
    const g = () => h.remove();
    s(h).then(g, g), l?.(d);
  }, [r, c, i]);
}
function D({ text: i, reduced: r, className: c, textClassName: u, enter: p, exit: n, ghostClassName: e, "aria-hidden": d }) {
  const o = w(null);
  return q(o, i, r, { enter: p, exit: n, ghostClassName: e }), /* @__PURE__ */ y("span", { ref: o, className: c, "aria-hidden": d, children: /* @__PURE__ */ y("span", { "data-swap": "", className: u, children: i }, i) });
}
export {
  W as S,
  D as T,
  q as a,
  E as u
};
