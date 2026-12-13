import "./tooltip.css";
import "./pui-foundation.css";
import { jsx as r, jsxs as E } from "react/jsx-runtime";
import { useState as l, useRef as m, useEffect as M } from "react";
import * as e from "@radix-ui/react-tooltip";
import { usePuiPortalProps as N } from "./theme.js";
/* empty css                               */
const O = "_tip_1yx33_1 _surface_1a7cq_2", R = {
  tip: O
};
let h = 0;
function I({
  children: d,
  content: g,
  disabled: o,
  closeOnClick: n = !0,
  side: P = "top",
  delayDuration: T = 250,
  onPointerDown: _,
  onPointerMove: w,
  onClick: D,
  onFocus: j,
  contentClassName: k,
  ...x
}) {
  const [i, s] = l(!1), [q, c] = l(!1), a = m(!1), f = m(null), y = N();
  M(() => {
    o && s(!1);
  }, [o]);
  function u() {
    a.current = !0, queueMicrotask(() => {
      a.current = !1;
    });
  }
  function C(t) {
    o || a.current || (!t && i && (h = Date.now() + 300), s(t));
  }
  return /* @__PURE__ */ r(e.Provider, { delayDuration: T, children: /* @__PURE__ */ E(e.Root, { open: !o && i, onOpenChange: C, children: [
    /* @__PURE__ */ r(
      e.Trigger,
      {
        asChild: !0,
        ...x,
        onPointerMove: (t) => {
          if (w?.(t), o || t.defaultPrevented || t.pointerType === "touch" || i) return;
          const p = Date.now() < h;
          c(p), p && s(!0);
        },
        onPointerDown: (t) => {
          _?.(t), f.current = t.currentTarget, n || u();
        },
        onClick: (t) => {
          D?.(t), n || u();
        },
        onFocus: (t) => {
          j?.(t), t.currentTarget.matches(":focus-visible") || u(), c(!0);
        },
        children: d
      }
    ),
    /* @__PURE__ */ r(e.Portal, { children: /* @__PURE__ */ r(
      e.Content,
      {
        ...y,
        side: P,
        sideOffset: 6,
        collisionPadding: 10,
        "data-slot": "tooltip",
        onPointerDownOutside: (t) => {
          !n && t.target instanceof Node && f.current?.contains(t.target) && t.preventDefault();
        },
        "data-instant": q || void 0,
        className: [R.tip, k].filter(Boolean).join(" "),
        children: g
      }
    ) })
  ] }) });
}
export {
  I as Tooltip,
  I as default
};
