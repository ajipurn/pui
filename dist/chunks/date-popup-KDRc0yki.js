import "../date-popup.css";
import { jsx as o } from "react/jsx-runtime";
import { useRef as h, useCallback as v } from "react";
import { DismissableLayer as x } from "@radix-ui/react-dismissable-layer";
import { Popover as l } from "@base-ui/react/popover";
import { usePuiPortalProps as C } from "../theme.js";
const S = "_position_1cfau_4", B = "_panel_1cfau_5", d = {
  position: S,
  panel: B
};
function N({ label: f, children: m, boundary: y, container: g, className: b }) {
  const P = C(), i = h(null), _ = v((t) => {
    i.current = t;
    const n = t?.parentElement;
    if (!t || !n) return;
    const c = () => {
      const e = t.ownerDocument.querySelector(`[aria-controls="${CSS.escape(t.id)}"]`);
      if (!e) return;
      const r = e.getBoundingClientRect(), u = n.getBoundingClientRect();
      t.style.setProperty("--_anchor-x", r.left - u.left + "px"), t.style.setProperty("--_anchor-y", r.top - u.top + "px");
    }, s = () => t.toggleAttribute("data-settled", !t.matches("[data-starting-style], [data-ending-style]") && getComputedStyle(t).getPropertyValue("--_pui-date-unfold").trim() === "0"), p = (e) => {
      e.target === t && e.propertyName === "--_pui-date-unfold" && s();
    }, a = new MutationObserver((e) => {
      c(), e.some((r) => r.target === t) && s();
    });
    return a.observe(n, { attributeFilter: ["style"] }), a.observe(t, { attributeFilter: ["data-starting-style", "data-ending-style"] }), t.addEventListener("transitionend", p), c(), s(), () => {
      a.disconnect(), t.removeEventListener("transitionend", p), i.current = null;
    };
  }, []);
  return /* @__PURE__ */ o(l.Portal, { container: g ?? void 0, style: { display: "contents" }, children: /* @__PURE__ */ o(
    l.Positioner,
    {
      className: d.position,
      sideOffset: 6,
      align: "start",
      positionMethod: "fixed",
      collisionBoundary: y ?? void 0,
      collisionPadding: 8,
      children: /* @__PURE__ */ o(x, { asChild: !0, children: /* @__PURE__ */ o(
        l.Popup,
        {
          ...P,
          className: [d.panel, b].filter(Boolean).join(" "),
          ref: _,
          "aria-label": f,
          "data-slot": "date-popup",
          initialFocus: () => i.current?.querySelector('[data-day][tabindex="0"]') ?? !0,
          children: m
        }
      ) })
    }
  ) });
}
export {
  N as D
};
