import "./accordion.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as _ } from "react/jsx-runtime";
import * as s from "@radix-ui/react-accordion";
import { IconChevronDown as h } from "@tabler/icons-react";
/* empty css                               */
const p = "_root_o24dl_2", m = "_section_o24dl_12", v = "_heading_o24dl_13", f = "_toggle_o24dl_14", N = "_title_o24dl_36", b = "_chevron_o24dl_39", j = "_panel_o24dl_50", C = "_inner_o24dl_63", o = {
  root: p,
  section: m,
  heading: v,
  toggle: f,
  title: N,
  chevron: b,
  panel: j,
  inner: C
};
function g({ title: l, children: i, value: n, disabled: a }) {
  return /* @__PURE__ */ _(s.Item, { value: n, className: o.section, disabled: a, "data-slot": "section", children: [
    /* @__PURE__ */ t(s.Header, { className: o.heading, children: /* @__PURE__ */ _(s.Trigger, { className: o.toggle, "data-slot": "trigger", children: [
      /* @__PURE__ */ t("span", { className: o.title, children: l }),
      /* @__PURE__ */ t(h, { className: o.chevron, "aria-hidden": !0, size: 17, strokeWidth: 2 })
    ] }) }),
    /* @__PURE__ */ t(s.Content, { forceMount: !0, className: o.panel, "data-slot": "panel", children: /* @__PURE__ */ t("div", { className: o.inner, children: i }) })
  ] });
}
function S({ items: l, size: i = "md", defaultOpen: n = 0, open: a, onOpenChange: d, className: u }) {
  const r = (e) => l[e] && !l[e].disabled ? String(e) : "";
  return /* @__PURE__ */ t(
    s.Root,
    {
      type: "single",
      collapsible: !0,
      "data-size": i,
      "data-slot": "accordion",
      className: [o.root, u].filter(Boolean).join(" "),
      defaultValue: r(n),
      value: a === void 0 ? void 0 : r(a),
      onValueChange: (e) => d?.(e === "" ? -1 : Number(e)),
      children: l.map((e, c) => /* @__PURE__ */ t(g, { value: String(c), title: e.title, disabled: e.disabled, children: e.content }, c))
    }
  );
}
function k({ title: l, children: i, open: n, defaultOpen: a = !1, onOpenChange: d, className: u, size: r = "md", disabled: e }) {
  return /* @__PURE__ */ t(
    s.Root,
    {
      type: "single",
      collapsible: !0,
      className: [o.root, u].filter(Boolean).join(" "),
      "data-size": r,
      "data-slot": "disclosure",
      value: n === void 0 ? void 0 : n ? "panel" : "",
      defaultValue: a ? "panel" : "",
      onValueChange: (c) => d?.(c !== ""),
      children: /* @__PURE__ */ t(g, { value: "panel", title: l, disabled: e, children: i })
    }
  );
}
export {
  S as Accordion,
  k as Disclosure,
  S as default
};
