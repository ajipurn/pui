import "./dialog.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as e, Fragment as I } from "react/jsx-runtime";
import { createContext as P, useState as j, useRef as B, useContext as F } from "react";
import * as t from "@radix-ui/react-dialog";
import { IconX as T } from "@tabler/icons-react";
import { Button as N, IconButton as k } from "./button.js";
import { o as M } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as R } from "./chunks/use-overlay-focus-DZP-iPs3.js";
import { u as S } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as z } from "./theme.js";
/* empty css                               */
const A = "_veil_nibrg_1", E = "_panel_nibrg_1", K = "_header_nibrg_38", W = "_title_nibrg_45", X = "_description_nibrg_50", q = "_body_nibrg_55", G = "_viewport_nibrg_62", H = "_footer_nibrg_63", J = "_close_nibrg_73", r = {
  veil: A,
  panel: E,
  header: K,
  title: W,
  description: X,
  body: q,
  viewport: G,
  footer: H,
  close: J
}, w = P(!0);
function L({ modal: i = !0, ...a }) {
  return /* @__PURE__ */ e(w, { value: i, children: /* @__PURE__ */ e(t.Root, { modal: i, ...a }) });
}
const Q = t.Close, ne = t.Trigger;
function U({
  title: i,
  description: a,
  footer: d,
  children: u,
  width: m,
  style: p,
  className: g,
  closeLabel: _ = "Close",
  onOpenAutoFocus: h,
  onCloseAutoFocus: b,
  ...f
}) {
  const l = F(w), s = z(), v = R(l, h, b);
  return /* @__PURE__ */ c(t.Portal, { children: [
    /* @__PURE__ */ e(t.Overlay, { ...s, className: r.veil, "data-slot": "dialog-overlay" }),
    /* @__PURE__ */ c(
      t.Content,
      {
        ...s,
        "aria-modal": l || void 0,
        ...!a && { "aria-describedby": void 0 },
        ...f,
        "data-slot": "dialog-content",
        className: [r.panel, g].filter(Boolean).join(" "),
        style: { ...s.style, width: m, ...p },
        ...v,
        children: [
          /* @__PURE__ */ c("header", { className: r.header, "data-slot": "header", children: [
            /* @__PURE__ */ e(t.Title, { className: r.title, children: i }),
            a && /* @__PURE__ */ e(t.Description, { className: r.description, children: a })
          ] }),
          u != null && /* @__PURE__ */ e("div", { className: r.body, "data-slot": "body", children: /* @__PURE__ */ e("div", { ref: M, className: r.viewport, children: u }) }),
          d != null && /* @__PURE__ */ e("footer", { className: r.footer, "data-slot": "footer", children: d }),
          /* @__PURE__ */ e(t.Close, { asChild: !0, children: /* @__PURE__ */ e(
            k,
            {
              size: "sm",
              variant: "ghost",
              "aria-label": _,
              className: r.close,
              disabled: f["aria-busy"] === !0,
              children: /* @__PURE__ */ e(T, { size: "var(--_pui-icon)", "aria-hidden": !0 })
            }
          ) })
        ]
      }
    )
  ] });
}
function ie({
  open: i,
  defaultOpen: a = !1,
  onOpenChange: d,
  children: u,
  title: m,
  description: p,
  tone: g,
  closeLabel: _,
  cancelLabel: h = "Cancel",
  confirmLabel: b = "Confirm",
  pending: f,
  size: l = "md",
  onConfirm: s
}) {
  const [v, C] = S(i, a, d), [x, D] = j(!1), y = B(null), n = x || !!f;
  async function O() {
    if (!n) {
      try {
        const o = s();
        o && (D(!0), await o);
      } catch {
        return;
      } finally {
        D(!1);
      }
      C(!1);
    }
  }
  return /* @__PURE__ */ c(L, { open: v, onOpenChange: (o) => {
    n || C(o);
  }, children: [
    u,
    /* @__PURE__ */ e(
      U,
      {
        title: m,
        description: p,
        closeLabel: _,
        role: "alertdialog",
        "aria-busy": n,
        onOpenAutoFocus: (o) => {
          y.current && !n && (o.preventDefault(), y.current.focus());
        },
        onInteractOutside: (o) => o.preventDefault(),
        onEscapeKeyDown: (o) => {
          n && o.preventDefault();
        },
        footer: /* @__PURE__ */ c(I, { children: [
          /* @__PURE__ */ e(Q, { asChild: !0, children: /* @__PURE__ */ e(N, { ref: y, variant: "secondary", size: l, disabled: n, children: h }) }),
          /* @__PURE__ */ e(N, { loading: n, variant: g === "danger" ? "danger" : "primary", size: l, onClick: O, children: b })
        ] })
      }
    )
  ] });
}
export {
  ie as ConfirmDialog,
  L as Dialog,
  Q as DialogClose,
  U as DialogContent,
  ne as DialogTrigger
};
