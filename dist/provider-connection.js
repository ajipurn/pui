import "./provider-connection.css";
import "./pui-foundation.css";
import { jsxs as _, jsx as o, Fragment as de } from "react/jsx-runtime";
import { useId as $, useState as k, useRef as U, useEffect as ue } from "react";
import { IconCircleCheck as me, IconAlertCircle as A } from "@tabler/icons-react";
import { Button as O } from "./button.js";
import { Dialog as ve, DialogContent as he, DialogClose as pe } from "./dialog.js";
import { Input as q } from "./input.js";
import { PasswordField as fe } from "./password-field.js";
import { SegmentedControl as ge } from "./segmented-control.js";
import { Select as Q } from "./select.js";
import { Switch as ye } from "./switch.js";
import { TagInput as _e } from "./tag-input.js";
/* empty css                               */
import { c as T } from "./chunks/control.module-Dnxrmv0v.js";
const be = {
  addTitle: "Add a connection",
  editTitle: (e) => `Edit ${e}`,
  kind: "Provider",
  name: "Name",
  enabled: "Enabled",
  cancel: "Cancel",
  save: "Save",
  models: "Models",
  loadModels: "Load models",
  testKey: "Test key",
  notLoaded: "Not loaded yet. Load the models to check the connection.",
  modelCount: (e) => e === 1 ? "1 model" : `${e} models`,
  keepSecret: (e) => `Stored as ${e}. Leave blank to keep it.`,
  reenter: "The endpoint changed, so enter this again.",
  required: (e) => `${e} is required.`,
  url: "Enter a full URL, such as https://api.example.com.",
  saveFailed: "The connection wasn't saved.",
  testFailed: "The test didn't finish."
}, ke = (e) => e.type === "tags" ? [...e.default ?? []] : e.type === "secret" ? "" : e.type === "select" || e.type === "segmented" ? e.default ?? e.options[0]?.value ?? "" : e.default ?? "";
function J(e, t) {
  return Object.fromEntries(e.map((r) => {
    const n = r.type === "secret" ? void 0 : t?.[r.id];
    return [r.id, n === void 0 ? ke(r) : Array.isArray(n) ? [...n] : n];
  }));
}
function X(e, t) {
  if (!e.when) return !0;
  const r = t[e.when.field], n = typeof e.when.is == "string" ? [e.when.is] : e.when.is;
  return typeof r == "string" && n.includes(r);
}
const Ce = (e, t) => Array.isArray(e) || Array.isArray(t) ? JSON.stringify(e ?? []) === JSON.stringify(t ?? []) : (e ?? "") === (t ?? "");
function D(e, t, r) {
  return e.type !== "secret" || !r?.secrets?.[e.id] ? !1 : (e.boundTo ?? []).some((n) => !Ce(t[n], r.values[n]));
}
const Y = (e, t, r) => e.type === "secret" && !!r?.secrets?.[e.id] && !D(e, t, r), Ne = (e) => {
  try {
    const t = new URL(e);
    return t.protocol === "http:" || t.protocol === "https:";
  } catch {
    return !1;
  }
};
function W(e, t, r, n, a) {
  const s = {};
  r !== null && !r.trim() && (s.name = a.required(a.name));
  for (const c of e) {
    if (!X(c, t)) continue;
    const i = t[c.id], g = Array.isArray(i) ? i.length === 0 : !i?.trim();
    c.type === "secret" && g ? D(c, t, n) ? s[c.id] = a.reenter : c.required && !Y(c, t, n) && (s[c.id] = a.required(c.label)) : g && c.required ? s[c.id] = a.required(c.label) : c.type === "url" && !g && !Ne(String(i).trim()) && (s[c.id] = a.url);
  }
  return s;
}
const Ee = "_form_1mfvv_2", Se = "_grid_1mfvv_10", we = "_full_1mfvv_16", Te = "_tags_1mfvv_20", Fe = "_models_1mfvv_23", $e = "_modelsHead_1mfvv_29", Ae = "_modelsTitle_1mfvv_35", Oe = "_count_1mfvv_41", Ie = "_test_1mfvv_46", xe = "_list_1mfvv_48", Ve = "_chips_1mfvv_55", je = "_chip_1mfvv_55", qe = "_empty_1mfvv_72", De = "_result_1mfvv_78", Ke = "_saveError_1mfvv_78", Le = "_footer_1mfvv_93", Be = "_actions_1mfvv_101", Me = "_card_1mfvv_104", Pe = "_header_1mfvv_117", He = "_mark_1mfvv_118", Re = "_title_1mfvv_120", v = {
  form: Ee,
  grid: Se,
  full: we,
  tags: Te,
  models: Fe,
  modelsHead: $e,
  modelsTitle: Ae,
  count: Oe,
  test: Ie,
  list: xe,
  chips: Ve,
  chip: je,
  empty: qe,
  result: De,
  saveError: Ke,
  footer: Le,
  actions: Be,
  card: Me,
  header: Pe,
  mark: He,
  title: Re
}, z = (e, t) => e instanceof Error && e.message ? e.message : typeof e == "string" && e ? e : t;
function Z(e, t) {
  const { kinds: r, connection: n, extraFields: a = [], onTest: s, onSave: c } = e, i = { ...be, ...e.messages }, [g, y] = k(n?.kind ?? e.defaultKind ?? r[0].id), d = r.find((f) => f.id === g) ?? r[0], h = [...d.fields, ...a], [C, l] = k(n?.name ?? ""), [m, F] = k(n?.enabled ?? !0), [b, K] = k(() => J(h, n?.values)), [ne, S] = k({}), [se, w] = k({ state: "idle" }), [L, I] = k(n?.models), [B, M] = k(!1), [re, x] = k(), N = U(null), P = U(null);
  ue(() => () => N.current?.abort(), []);
  const V = h.filter((f) => X(f, b)), j = () => {
    N.current?.abort(), N.current = null;
  };
  function H() {
    const f = Object.fromEntries(V.map((u) => [u.id, b[u.id]])), p = d.modelsField ? b[d.modelsField] : void 0;
    return {
      kind: d.id,
      name: C.trim(),
      enabled: m,
      values: f,
      keep: V.filter((u) => !b[u.id] && Y(u, b, n)).map((u) => u.id),
      models: Array.isArray(p) ? [...p] : [...L ?? []]
    };
  }
  function oe(f, p) {
    K((u) => ({ ...u, [f]: p })), S(({ [f]: u, ...E }) => E), x(void 0), !(f === d.modelsField || a.some((u) => u.id === f)) && (j(), w({ state: "idle" }), I(void 0));
  }
  function ae(f) {
    const p = r.find((E) => E.id === f);
    if (!p || p.id === d.id) return;
    const u = Object.fromEntries(a.map((E) => [E.id, b[E.id]]));
    j(), y(p.id), K(J([...p.fields, ...a], u)), S({}), w({ state: "idle" }), I(void 0);
  }
  function R() {
    requestAnimationFrame(() => P.current?.querySelector('[aria-invalid="true"]')?.focus());
  }
  async function ie() {
    if (!s) return;
    const f = W(h, b, null, n, i);
    if (S(f), Object.keys(f).length) return R();
    j();
    const p = new AbortController();
    N.current = p, w({ state: "testing" });
    try {
      const u = await s(H(), { signal: p.signal });
      if (p.signal.aborted) return;
      w({ state: "done", result: u }), u.ok && u.models && !d.modelsField && I(u.models);
    } catch (u) {
      if (p.signal.aborted) return;
      w({ state: "done", result: { ok: !1, message: z(u, i.testFailed) } });
    } finally {
      N.current === p && (N.current = null);
    }
  }
  async function le(f) {
    if (f?.preventDefault(), B) return;
    const p = W(h, b, C, n, i);
    if (S(p), Object.keys(p).length) return R();
    M(!0), x(void 0);
    try {
      await c(H()), t?.();
    } catch (u) {
      x(z(u, i.saveFailed));
    } finally {
      M(!1);
    }
  }
  const ce = n ? i.editTitle(n.name) : i.addTitle;
  return {
    text: i,
    kinds: r,
    kind: d,
    fields: V,
    name: C,
    setName: l,
    enabled: m,
    setEnabled: F,
    values: b,
    setValue: oe,
    chooseKind: ae,
    errors: ne,
    setErrors: S,
    test: se,
    canTest: !!s,
    runTest: ie,
    models: L,
    saving: B,
    saveError: re,
    save: le,
    root: P,
    title: ce,
    connection: n
  };
}
function Ue({ id: e, label: t, description: r, error: n, children: a }) {
  return /* @__PURE__ */ _(
    "div",
    {
      className: T.field,
      "data-slot": "field",
      role: "group",
      "aria-labelledby": `${e}-label`,
      "aria-describedby": [r && `${e}-hint`, n && `${e}-error`].filter(Boolean).join(" ") || void 0,
      children: [
        /* @__PURE__ */ o("span", { id: `${e}-label`, className: T.label, "data-slot": "label", children: t }),
        a,
        r && /* @__PURE__ */ o("span", { id: `${e}-hint`, className: T.message, "data-slot": "description", children: r }),
        n && /* @__PURE__ */ _("span", { id: `${e}-error`, role: "alert", className: T.error, "data-slot": "error", children: [
          /* @__PURE__ */ o(A, { size: "1.1em", "aria-hidden": !0 }),
          n
        ] })
      ]
    }
  );
}
function G({ form: e, field: t, size: r, idBase: n }) {
  const { values: a, setValue: s, errors: c, connection: i, text: g } = e, y = `${n}-${t.id}`, d = a[t.id], h = c[t.id], C = { id: y, label: t.label, size: r, error: h, placeholder: t.placeholder };
  switch (t.type) {
    case "secret": {
      const l = i?.secrets?.[t.id], m = D(t, a, i), F = m ? g.reenter : l ? g.keepSecret(l) : t.description;
      return /* @__PURE__ */ o(
        fe,
        {
          ...C,
          autoComplete: "off",
          description: h ? void 0 : F,
          placeholder: l && !m ? l : t.placeholder,
          value: String(d ?? ""),
          onChange: (b) => s(t.id, b.target.value)
        }
      );
    }
    case "select":
      return /* @__PURE__ */ o(
        Q,
        {
          ...C,
          description: t.description,
          value: String(d ?? ""),
          options: t.options.map((l) => ({ ...l })),
          onValueChange: (l) => s(t.id, l)
        }
      );
    case "segmented":
      return /* @__PURE__ */ o(Ue, { id: y, label: t.label, description: t.description, error: h, children: /* @__PURE__ */ o(
        ge,
        {
          label: t.label,
          size: r,
          fullWidth: !0,
          options: t.options,
          value: String(d ?? ""),
          onValueChange: (l) => s(t.id, l)
        }
      ) });
    case "tags":
      return /* @__PURE__ */ _("div", { className: v.tags, children: [
        /* @__PURE__ */ o(
          _e,
          {
            id: y,
            label: t.label,
            size: r,
            description: t.description,
            placeholder: t.placeholder,
            value: Array.isArray(d) ? d : [],
            onValueChange: (l) => s(t.id, l)
          }
        ),
        h && /* @__PURE__ */ _("span", { role: "alert", className: T.error, "data-slot": "error", children: [
          /* @__PURE__ */ o(A, { size: "1.1em", "aria-hidden": !0 }),
          h
        ] })
      ] });
    default:
      return /* @__PURE__ */ o(
        q,
        {
          ...C,
          type: t.type === "url" ? "url" : "text",
          inputMode: t.type === "url" ? "url" : void 0,
          autoComplete: "off",
          spellCheck: !1,
          description: t.description,
          value: String(d ?? ""),
          onChange: (l) => s(t.id, l.target.value)
        }
      );
  }
}
function ee({ form: e, size: t, children: r, formId: n }) {
  const { text: a, kind: s, connection: c, errors: i, test: g, models: y } = e, d = $(), h = s.modelsField ? e.fields.find((m) => m.id === s.modelsField) : void 0, C = g.state === "testing", l = g.state === "done" ? g.result : void 0;
  return /* @__PURE__ */ _("form", { ref: e.root, id: n, className: v.form, noValidate: !0, onSubmit: e.save, "aria-busy": e.saving || void 0, children: [
    /* @__PURE__ */ _("div", { className: v.grid, children: [
      c ? /* @__PURE__ */ o(
        q,
        {
          id: `${d}-kind`,
          label: a.kind,
          size: t,
          description: s.description,
          value: s.label,
          readOnly: !0,
          tabIndex: -1
        }
      ) : /* @__PURE__ */ o(
        Q,
        {
          id: `${d}-kind`,
          label: a.kind,
          size: t,
          description: s.description,
          value: s.id,
          options: e.kinds.map((m) => ({ value: m.id, label: m.label, description: m.description })),
          onValueChange: e.chooseKind
        }
      ),
      /* @__PURE__ */ o(
        q,
        {
          id: `${d}-name`,
          label: a.name,
          size: t,
          placeholder: s.label,
          autoComplete: "off",
          error: i.name,
          value: e.name,
          onChange: (m) => {
            e.setName(m.target.value), e.setErrors(({ name: F, ...b }) => b);
          }
        }
      ),
      e.fields.filter((m) => m !== h).map((m) => /* @__PURE__ */ o("div", { className: m.full ? v.full : void 0, children: /* @__PURE__ */ o(G, { form: e, field: m, size: t, idBase: d }) }, m.id))
    ] }),
    r,
    /* @__PURE__ */ _("section", { className: v.models, "aria-labelledby": `${d}-models`, children: [
      /* @__PURE__ */ _("div", { className: v.modelsHead, children: [
        /* @__PURE__ */ o("h3", { id: `${d}-models`, className: v.modelsTitle, children: a.models }),
        !h && y && y.length > 0 && /* @__PURE__ */ o("span", { className: v.count, children: a.modelCount(y.length) }),
        e.canTest && /* @__PURE__ */ o(O, { variant: "secondary", size: t, className: v.test, loading: C, onClick: e.runTest, children: h ? a.testKey : a.loadModels })
      ] }),
      h ? /* @__PURE__ */ o(G, { form: e, field: h, size: t, idBase: d }) : y && y.length > 0 ? /* @__PURE__ */ o("div", { className: v.list, role: "region", "aria-label": a.modelCount(y.length), tabIndex: 0, children: /* @__PURE__ */ o("ul", { className: v.chips, children: y.map((m) => /* @__PURE__ */ o("li", { className: v.chip, children: m }, m)) }) }) : /* @__PURE__ */ o("p", { className: v.empty, children: a.notLoaded }),
      /* @__PURE__ */ o("p", { role: "status", className: v.result, "data-tone": l ? l.ok ? "ok" : "error" : void 0, children: l && /* @__PURE__ */ _(de, { children: [
        l.ok ? /* @__PURE__ */ o(me, { size: "1.1em", "aria-hidden": !0 }) : /* @__PURE__ */ o(A, { size: "1.1em", "aria-hidden": !0 }),
        l.message
      ] }) })
    ] }),
    e.saveError && /* @__PURE__ */ _("p", { role: "alert", className: v.saveError, children: [
      /* @__PURE__ */ o(A, { size: "1.1em", "aria-hidden": !0 }),
      e.saveError
    ] })
  ] });
}
function te({ form: e, size: t, formId: r, cancel: n }) {
  return /* @__PURE__ */ _("div", { className: v.footer, children: [
    /* @__PURE__ */ o(
      ye,
      {
        label: e.text.enabled,
        size: t === "xs" ? "sm" : t,
        checked: e.enabled,
        onCheckedChange: e.setEnabled
      }
    ),
    /* @__PURE__ */ _("span", { className: v.actions, children: [
      n,
      /* @__PURE__ */ o(O, { type: "submit", form: r, size: t, loading: e.saving, children: e.text.save })
    ] })
  ] });
}
function at(e) {
  const { size: t = "md", className: r, onCancel: n, children: a } = e, s = Z(e), c = $(), i = $();
  return /* @__PURE__ */ _("section", { className: [v.card, r].filter(Boolean).join(" "), "aria-labelledby": i, "data-size": t, children: [
    /* @__PURE__ */ _("header", { className: v.header, children: [
      s.kind.mark != null && /* @__PURE__ */ o("span", { className: v.mark, "aria-hidden": "true", children: s.kind.mark }),
      /* @__PURE__ */ o("h2", { id: i, className: v.title, children: s.title })
    ] }),
    /* @__PURE__ */ o(ee, { form: s, size: t, formId: c, children: a }),
    /* @__PURE__ */ o(
      te,
      {
        form: s,
        size: t,
        formId: c,
        cancel: n && /* @__PURE__ */ o(O, { variant: "secondary", size: t, onClick: n, children: s.text.cancel })
      }
    )
  ] });
}
function Je(e) {
  const { size: t = "md", children: r, width: n = 600, close: a } = e, s = Z(e, a), c = $();
  return /* @__PURE__ */ o(
    he,
    {
      title: s.title,
      width: n,
      className: e.className,
      "data-size": t,
      onEscapeKeyDown: (i) => {
        s.saving && i.preventDefault();
      },
      onInteractOutside: (i) => {
        s.saving && i.preventDefault();
      },
      footer: /* @__PURE__ */ o(
        te,
        {
          form: s,
          size: t,
          formId: c,
          cancel: /* @__PURE__ */ o(pe, { asChild: !0, children: /* @__PURE__ */ o(O, { variant: "secondary", size: t, disabled: s.saving, children: s.text.cancel }) })
        }
      ),
      children: /* @__PURE__ */ o(ee, { form: s, size: t, formId: c, children: r })
    }
  );
}
function it(e) {
  const { open: t, defaultOpen: r = !1, onOpenChange: n, trigger: a } = e, [s, c] = k(r), i = t ?? s, g = (l) => {
    t === void 0 && c(l), n?.(l);
  }, [y, d] = k(0), [h, C] = k(i);
  return i !== h && (C(i), i && d((l) => l + 1)), /* @__PURE__ */ _(ve, { open: i, onOpenChange: (l) => {
    g(l), l || e.onCancel?.();
  }, children: [
    a,
    /* @__PURE__ */ o(Je, { ...e, close: () => g(!1) }, y)
  ] });
}
export {
  at as ProviderConnection,
  it as ProviderConnectionDialog,
  at as default,
  be as defaultProviderConnectionMessages
};
