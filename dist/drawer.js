import "./drawer.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as p } from "react/jsx-runtime";
import { u as B } from "./chunks/use-drag-DxpD1QCo.js";
import { createContext as E, useContext as I, useRef as R, useEffect as Y } from "react";
import * as s from "@radix-ui/react-dialog";
import { X as F } from "lucide-react";
import { IconButton as H } from "./button.js";
import { usePuiPortalProps as S } from "./theme.js";
import { o as V } from "./chunks/overlay-scrollbars-2wFbGt6t.js";
import { u as W } from "./chunks/use-overlay-focus-DZP-iPs3.js";
import { u as k } from "./chunks/use-controllable-DzgEVa4i.js";
/* empty css                               */
const q = "_shade_1d2lh_1", A = "_panel_1d2lh_1", G = "_header_1d2lh_47", J = "_handle_1d2lh_56", K = "_title_1d2lh_58", L = "_description_1d2lh_59", Q = "_actions_1d2lh_60", U = "_body_1d2lh_62", Z = "_viewport_1d2lh_63", o = {
  shade: q,
  panel: A,
  header: G,
  handle: J,
  title: K,
  description: L,
  actions: Q,
  body: U,
  viewport: Z
};
function ce(t) {
  const r = R(t);
  return Y(() => {
    t != null && (r.current = t);
  }, [t]), t ?? r.current;
}
const w = E({ modal: !0, close: () => {
} });
function he({ open: t, defaultOpen: r = !1, onOpenChange: h, modal: m = !0, ...l }) {
  const [d, f] = k(t, r, h);
  return /* @__PURE__ */ e(w, { value: { modal: m, close: () => f(!1) }, children: /* @__PURE__ */ e(s.Root, { ...l, open: d, modal: m, onOpenChange: f }) });
}
const me = s.Trigger, $ = s.Close;
function fe({
  title: t,
  description: r,
  actions: h,
  children: m,
  side: l = "right",
  container: d,
  width: f,
  closeLabel: C = "Close",
  className: D,
  style: N,
  onOpenAutoFocus: P,
  onCloseAutoFocus: x,
  ...T
}) {
  const { modal: y, close: j } = I(w), M = W(y, P, x), _ = S(), u = l === "left" || l === "right", v = l === "right" || l === "bottom" ? 1 : -1, O = B();
  function X(n) {
    if (!n.isPrimary || n.button !== 0) return;
    const a = n.currentTarget.closest('[data-slot="drawer"]');
    if (!a) return;
    const z = u ? n.clientX : n.clientY, b = (i, c) => v * ((u ? i : c) - z);
    a.style.removeProperty("--_drag"), a.dataset.dragging = "", O(n, {
      onMove: ({ x: i, y: c }) => {
        const g = v * Math.max(0, b(i, c));
        a.style.setProperty("--_drag", g + "px");
      },
      onEnd: (i, c) => {
        delete a.dataset.dragging;
        const g = (u ? a.offsetWidth : a.offsetHeight) / 3;
        !c && b(i.clientX, i.clientY) >= g ? j() : a.style.removeProperty("--_drag");
      }
    });
  }
  return /* @__PURE__ */ p(s.Portal, { container: d, children: [
    /* @__PURE__ */ e(s.Overlay, { ..._, "data-contained": !!d || void 0, className: o.shade, "data-slot": "drawer-overlay" }),
    /* @__PURE__ */ p(
      s.Content,
      {
        ..._,
        ...M,
        "aria-modal": y || void 0,
        ...!r && { "aria-describedby": void 0 },
        ...T,
        className: [o.panel, D].filter(Boolean).join(" "),
        "data-slot": "drawer",
        "data-side": l,
        "data-contained": !!d || void 0,
        style: { ..._.style, width: u ? f : void 0, ...N },
        children: [
          /* @__PURE__ */ p("header", { className: o.header, children: [
            /* @__PURE__ */ p("div", { "data-slot": "drag-handle", className: o.handle, onPointerDown: X, children: [
              /* @__PURE__ */ e(s.Title, { className: o.title, children: t }),
              r && /* @__PURE__ */ e(s.Description, { className: o.description, children: r })
            ] }),
            h && /* @__PURE__ */ e("div", { "data-slot": "actions", className: o.actions, children: h }),
            /* @__PURE__ */ e($, { asChild: !0, children: /* @__PURE__ */ e(H, { variant: "ghost", size: "sm", "aria-label": C, children: /* @__PURE__ */ e(F, { size: "1.2em", "aria-hidden": !0 }) }) })
          ] }),
          /* @__PURE__ */ e("div", { "data-slot": "body", className: o.body, children: /* @__PURE__ */ e("div", { ref: V, className: o.viewport, children: m }) })
        ]
      }
    )
  ] });
}
export {
  he as Drawer,
  $ as DrawerClose,
  fe as DrawerContent,
  me as DrawerTrigger,
  he as default,
  ce as useDrawerItem
};
