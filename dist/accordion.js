import "./accordion.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as h } from "react/jsx-runtime";
import * as i from "@radix-ui/react-accordion";
import { ChevronDown as g } from "lucide-react";
/* empty css                               */
const p = "_root_khiul_2", m = "_section_khiul_12", v = "_heading_khiul_13", f = "_toggle_khiul_14", k = "_title_khiul_36", N = "_chevron_khiul_39", b = "_panel_khiul_50", j = "_inner_khiul_63", o = {
  root: p,
  section: m,
  heading: v,
  toggle: f,
  title: k,
  chevron: N,
  panel: b,
  inner: j
};
function _({ title: l, children: s, value: n, disabled: a }) {
  return /* @__PURE__ */ h(i.Item, { value: n, className: o.section, disabled: a, "data-slot": "section", children: [
    /* @__PURE__ */ t(i.Header, { className: o.heading, children: /* @__PURE__ */ h(i.Trigger, { className: o.toggle, "data-slot": "trigger", children: [
      /* @__PURE__ */ t("span", { className: o.title, children: l }),
      /* @__PURE__ */ t(g, { className: o.chevron, "aria-hidden": !0, size: 17, strokeWidth: 2 })
    ] }) }),
    /* @__PURE__ */ t(i.Content, { forceMount: !0, className: o.panel, "data-slot": "panel", children: /* @__PURE__ */ t("div", { className: o.inner, children: s }) })
  ] });
}
function z({ items: l, size: s = "md", defaultOpen: n = 0, open: a, onOpenChange: d, className: u }) {
  const r = (e) => l[e] && !l[e].disabled ? String(e) : "";
  return /* @__PURE__ */ t(
    i.Root,
    {
      type: "single",
      collapsible: !0,
      "data-size": s,
      "data-slot": "accordion",
      className: [o.root, u].filter(Boolean).join(" "),
      defaultValue: r(n),
      value: a === void 0 ? void 0 : r(a),
      onValueChange: (e) => d?.(e === "" ? -1 : Number(e)),
      children: l.map((e, c) => /* @__PURE__ */ t(_, { value: String(c), title: e.title, disabled: e.disabled, children: e.content }, c))
    }
  );
}
function S({ title: l, children: s, open: n, defaultOpen: a = !1, onOpenChange: d, className: u, size: r = "md", disabled: e }) {
  return /* @__PURE__ */ t(
    i.Root,
    {
      type: "single",
      collapsible: !0,
      className: [o.root, u].filter(Boolean).join(" "),
      "data-size": r,
      "data-slot": "disclosure",
      value: n === void 0 ? void 0 : n ? "panel" : "",
      defaultValue: a ? "panel" : "",
      onValueChange: (c) => d?.(c !== ""),
      children: /* @__PURE__ */ t(_, { value: "panel", title: l, disabled: e, children: s })
    }
  );
}
export {
  z as Accordion,
  S as Disclosure,
  z as default
};
