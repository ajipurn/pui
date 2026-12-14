import "./drawer.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as u } from "react/jsx-runtime";
import { u as z } from "./chunks/use-drag-DxpD1QCo.js";
import { createContext as B, useContext as E, useRef as R, useEffect as Y } from "react";
import * as s from "@radix-ui/react-dialog";
import { IconX as F } from "@tabler/icons-react";
import { IconButton as H } from "./button.js";
import { usePuiPortalProps as S } from "./theme.js";
import { o as V } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as W } from "./chunks/use-overlay-focus-DZP-iPs3.js";
import { u as k } from "./chunks/use-controllable-DzgEVa4i.js";
/* empty css                               */
const q = "_shade_1pimn_1", A = "_panel_1pimn_1", G = "_header_1pimn_48", J = "_handle_1pimn_57", K = "_title_1pimn_59", L = "_description_1pimn_60", Q = "_actions_1pimn_61", U = "_body_1pimn_63", Z = "_viewport_1pimn_64", o = {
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
function de(t) {
  const r = R(t);
  return Y(() => {
    t != null && (r.current = t);
  }, [t]), t ?? r.current;
}
const w = B({ modal: !0, close: () => {
} });
function me({ open: t, defaultOpen: r = !1, onOpenChange: m, modal: p = !0, ...n }) {
  const [c, h] = k(t, r, m);
  return /* @__PURE__ */ e(w, { value: { modal: p, close: () => h(!1) }, children: /* @__PURE__ */ e(s.Root, { ...n, open: c, modal: p, onOpenChange: h }) });
}
const pe = s.Trigger, $ = s.Close;
function he({
  title: t,
  description: r,
  actions: m,
  children: p,
  side: n = "right",
  container: c,
  width: h,
  closeLabel: C = "Close",
  className: D,
  style: N,
  onOpenAutoFocus: P,
  onCloseAutoFocus: x,
  ...T
}) {
  const { modal: v, close: j } = E(w), I = W(v, P, x), _ = S(), f = n === "left" || n === "right", y = n === "right" || n === "bottom" ? 1 : -1, M = z();
  function O(i) {
    if (!i.isPrimary || i.button !== 0) return;
    const a = i.currentTarget.closest('[data-slot="drawer"]');
    if (!a) return;
    const X = f ? i.clientX : i.clientY, b = (l, d) => y * ((f ? l : d) - X);
    a.style.removeProperty("--_drag"), a.dataset.dragging = "", M(i, {
      onMove: ({ x: l, y: d }) => {
        const g = y * Math.max(0, b(l, d));
        a.style.setProperty("--_drag", g + "px");
      },
      onEnd: (l, d) => {
        delete a.dataset.dragging;
        const g = (f ? a.offsetWidth : a.offsetHeight) / 3;
        !d && b(l.clientX, l.clientY) >= g ? j() : a.style.removeProperty("--_drag");
      }
    });
  }
  return /* @__PURE__ */ u(s.Portal, { container: c, children: [
    /* @__PURE__ */ e(s.Overlay, { ..._, "data-contained": !!c || void 0, className: o.shade, "data-slot": "drawer-overlay" }),
    /* @__PURE__ */ u(
      s.Content,
      {
        ..._,
        ...I,
        "aria-modal": v || void 0,
        ...!r && { "aria-describedby": void 0 },
        ...T,
        className: [o.panel, D].filter(Boolean).join(" "),
        "data-slot": "drawer",
        "data-side": n,
        "data-contained": !!c || void 0,
        style: { ..._.style, width: f ? h : void 0, ...N },
        children: [
          /* @__PURE__ */ u("header", { className: o.header, children: [
            /* @__PURE__ */ u("div", { "data-slot": "drag-handle", className: o.handle, onPointerDown: O, children: [
              /* @__PURE__ */ e(s.Title, { className: o.title, children: t }),
              r && /* @__PURE__ */ e(s.Description, { className: o.description, children: r })
            ] }),
            m && /* @__PURE__ */ e("div", { "data-slot": "actions", className: o.actions, children: m }),
            /* @__PURE__ */ e($, { asChild: !0, children: /* @__PURE__ */ e(H, { variant: "ghost", size: "sm", "aria-label": C, children: /* @__PURE__ */ e(F, { size: "var(--_pui-icon)", "aria-hidden": !0 }) }) })
          ] }),
          /* @__PURE__ */ e("div", { "data-slot": "body", className: o.body, children: /* @__PURE__ */ e("div", { ref: V, className: o.viewport, children: p }) })
        ]
      }
    )
  ] });
}
export {
  me as Drawer,
  $ as DrawerClose,
  he as DrawerContent,
  pe as DrawerTrigger,
  me as default,
  de as useDrawerItem
};
