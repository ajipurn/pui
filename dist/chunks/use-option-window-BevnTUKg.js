import { useMemo as v, useSyncExternalStore as H, useLayoutEffect as b, useState as w } from "react";
import { createVirtualizer as T } from "@ui-sdk/core";
const M = () => () => {
}, O = () => null;
function y(r, { count: o, height: e, overscan: d, scrollMargin: c, active: l, editing: g }) {
  const s = v(() => o > 0 ? T({
    count: () => o,
    estimate: () => e,
    overscan: d,
    scrollMargin: c
  }) : null, [o, e, d, c]), u = s?.items ?? O, i = H(s?.subscribe ?? M, u, u);
  b(() => {
    const t = r.current;
    if (t && s) return s.connect(t);
  }, [r, s]);
  const p = i?.[0]?.index ?? 0, f = i ? p + i.length : 0, a = i?.map((t) => t.index) ?? [];
  for (const t of [l, g])
    t === void 0 || t < 0 || t >= o || a.includes(t) || (t < p ? a.unshift(t) : a.push(t));
  return { virtual: s, indices: a, start: p, end: f };
}
function z(r, o, e, d, c = 0) {
  const [l, g] = w(36), [s, u] = w(280), [i, p] = w(8), { virtual: f, indices: a } = y(r, {
    count: o > 60 ? o : 0,
    height: l + c,
    overscan: 5,
    active: e,
    scrollMargin: i
  }), t = a[0];
  return b(() => {
    const n = r.current;
    if (!n || !o) return;
    const h = n.querySelector('[role="option"]'), x = () => {
      h?.offsetHeight && g(parseFloat(getComputedStyle(h).height) || h.offsetHeight);
      const S = getComputedStyle(n);
      p(parseFloat(S.paddingTop) + parseFloat(S.paddingBottom)), n.clientHeight && u(n.clientHeight);
    }, m = new ResizeObserver(x);
    return h && m.observe(h), m.observe(n), x(), () => m.disconnect();
  }, [r, o, t, d]), {
    virtual: f,
    indices: a,
    height: l,
    viewport: s,
    padding: i,
    listStyle: f ? { position: "relative", height: f.size() - c } : void 0,
    styleAt: (n) => f ? { position: "absolute", top: n * (l + c), insetInline: 0 } : void 0
  };
}
function D(r, o, e, d = -1, c) {
  const { virtual: l, indices: g, height: s, viewport: u, padding: i, listStyle: p, styleAt: f } = z(r, o, e, c);
  return b(() => {
    const a = r.current;
    if (!a || !o) return;
    const t = e >= 0 ? e : c ? -1 : d;
    if (l)
      l.scrollToIndex(Math.max(0, t), { align: t < 0 ? "start" : e < 0 ? "center" : "auto" });
    else if (e < 0)
      a.scrollTop = Math.max(0, t * s - (u - s) / 2);
    else {
      const n = e * s;
      n < a.scrollTop && (a.scrollTop = n), n + s > a.scrollTop + u - i && (a.scrollTop = n + s - u + i);
    }
  }, [r, o, l, e, c, d, u, s, i]), {
    pageSize: Math.max(1, Math.floor(u / s) - 1),
    listStyle: p,
    mapOptions(a, t) {
      return l ? g.map((n) => t(a[n], n, f(n))) : a.map((n, h) => t(n, h));
    }
  };
}
function E(r, o, e, d) {
  const c = e === "PageUp" || e === "PageDown", l = o >= 0 && o < r.length, g = e.endsWith("Down") || e === "Home" || c && !l, s = g ? 1 : -1;
  let u = c && (l || e === "PageDown") ? d : 1, i = l && e !== "Home" && e !== "End" ? o : g ? -1 : r.length, p = l ? o : -1;
  for (let f = 0; f < r.length; f++) {
    if (i += s, i < 0 || i >= r.length) {
      if (c) break;
      i = g ? 0 : r.length - 1;
    }
    if (!r[i].disabled && (p = i, --u === 0))
      break;
  }
  return p;
}
export {
  z as a,
  y as b,
  E as n,
  D as u
};
