import { isComposing as s, matchesShortcut as w, isRTL as m, nearestInDirection as y } from "@ui-sdk/core";
function d(r, t) {
  const o = "nativeEvent" in r ? r.nativeEvent : r;
  return !s(o) && w(o, `meta+${t} ctrl+${t}`);
}
function g(r, t, o, e = !1) {
  if (!o || s(r) || r.altKey || r.ctrlKey || r.metaKey) return -1;
  switch (r.key) {
    case "Home":
      return 0;
    case "End":
      return o - 1;
    case "ArrowDown":
      return e ? (t + 1) % o : -1;
    case "ArrowUp":
      return e ? (t + o - 1) % o : -1;
    case "ArrowRight":
    case "ArrowLeft": {
      const c = r.key === "ArrowRight" !== m(r.currentTarget);
      return (t + (c ? 1 : o - 1)) % o;
    }
    default:
      return -1;
  }
}
function h(r, t) {
  const o = t.indexOf(r.currentTarget.ownerDocument.activeElement);
  if (o === -1) return;
  let e = g(r, o, t.length, !0);
  if (e !== -1) {
    if (r.key === "ArrowUp" || r.key === "ArrowDown") {
      const c = t.map((a, u) => ({ key: String(u), rect: a.getBoundingClientRect() })), n = c[o].rect, f = c.filter(({ rect: a }) => a.bottom <= n.top || a.top >= n.bottom), i = y(n, f, [0, r.key === "ArrowDown" ? 1 : -1]);
      i !== void 0 && (e = Number(i));
    }
    r.preventDefault(), t[e].focus();
  }
}
function l(r, t, o, e, c, n) {
  if (!(s(r) || r.altKey || r.ctrlKey || r.metaKey))
    switch (r.key) {
      case "Home":
        return o;
      case "End":
        return e;
      case "ArrowRight":
      case "ArrowUp":
        return t + (r.shiftKey ? n : c);
      case "ArrowLeft":
      case "ArrowDown":
        return t - (r.shiftKey ? n : c);
      case "PageUp":
        return t + n;
      case "PageDown":
        return t - n;
    }
}
export {
  d as c,
  h as f,
  g,
  l as r
};
