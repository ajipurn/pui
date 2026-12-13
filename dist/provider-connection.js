import "./provider-connection.css";
import "./pui-foundation.css";
import { jsxs as _, jsx as o, Fragment as de } from "react/jsx-runtime";
import { useId as T, useState as k, useRef as U, useEffect as ue } from "react";
import { CircleCheck as me, CircleAlert as F } from "lucide-react";
import { Button as $ } from "./button.js";
import { Dialog as he, DialogContent as pe, DialogClose as ye } from "./dialog.js";
import { Input as j } from "./input.js";
import { PasswordField as fe } from "./password-field.js";
import { SegmentedControl as ge } from "./segmented-control.js";
import { Select as Q } from "./select.js";
import { Switch as ve } from "./switch.js";
import { TagInput as _e } from "./tag-input.js";
/* empty css                               */
import { c as S } from "./chunks/control.module-Cw6XsFy9.js";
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
const xe = "_form_1qtxy_2", qe = "_grid_1qtxy_10", Ee = "_full_1qtxy_16", Se = "_tags_1qtxy_20", we = "_models_1qtxy_23", Te = "_modelsHead_1qtxy_29", Fe = "_modelsTitle_1qtxy_35", $e = "_count_1qtxy_41", Ae = "_test_1qtxy_46", Oe = "_list_1qtxy_48", Ie = "_chips_1qtxy_55", Ve = "_chip_1qtxy_55", je = "_empty_1qtxy_72", De = "_result_1qtxy_78", Ke = "_saveError_1qtxy_78", Le = "_footer_1qtxy_93", Be = "_actions_1qtxy_101", Me = "_card_1qtxy_104", Pe = "_header_1qtxy_117", He = "_mark_1qtxy_118", Re = "_title_1qtxy_120", h = {
  form: xe,
  grid: qe,
  full: Ee,
  tags: Se,
  models: we,
  modelsHead: Te,
  modelsTitle: Fe,
  count: $e,
  test: Ae,
  list: Oe,
  chips: Ie,
  chip: Ve,
  empty: je,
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
  const { kinds: r, connection: n, extraFields: a = [], onTest: s, onSave: c } = e, i = { ...be, ...e.messages }, [g, v] = k(n?.kind ?? e.defaultKind ?? r[0].id), d = r.find((f) => f.id === g) ?? r[0], p = [...d.fields, ...a], [C, l] = k(n?.name ?? ""), [m, w] = k(n?.enabled ?? !0), [b, K] = k(() => J(p, n?.values)), [ne, q] = k({}), [se, E] = k({ state: "idle" }), [L, A] = k(n?.models), [B, M] = k(!1), [re, O] = k(), N = U(null), P = U(null);
  ue(() => () => N.current?.abort(), []);
  const I = p.filter((f) => X(f, b)), V = () => {
    N.current?.abort(), N.current = null;
  };
  function H() {
    const f = Object.fromEntries(I.map((u) => [u.id, b[u.id]])), y = d.modelsField ? b[d.modelsField] : void 0;
    return {
      kind: d.id,
      name: C.trim(),
      enabled: m,
      values: f,
      keep: I.filter((u) => !b[u.id] && Y(u, b, n)).map((u) => u.id),
      models: Array.isArray(y) ? [...y] : [...L ?? []]
    };
  }
  function oe(f, y) {
    K((u) => ({ ...u, [f]: y })), q(({ [f]: u, ...x }) => x), O(void 0), !(f === d.modelsField || a.some((u) => u.id === f)) && (V(), E({ state: "idle" }), A(void 0));
  }
  function ae(f) {
    const y = r.find((x) => x.id === f);
    if (!y || y.id === d.id) return;
    const u = Object.fromEntries(a.map((x) => [x.id, b[x.id]]));
    V(), v(y.id), K(J([...y.fields, ...a], u)), q({}), E({ state: "idle" }), A(void 0);
  }
  function R() {
    requestAnimationFrame(() => P.current?.querySelector('[aria-invalid="true"]')?.focus());
  }
  async function ie() {
    if (!s) return;
    const f = W(p, b, null, n, i);
    if (q(f), Object.keys(f).length) return R();
    V();
    const y = new AbortController();
    N.current = y, E({ state: "testing" });
    try {
      const u = await s(H(), { signal: y.signal });
      if (y.signal.aborted) return;
      E({ state: "done", result: u }), u.ok && u.models && !d.modelsField && A(u.models);
    } catch (u) {
      if (y.signal.aborted) return;
      E({ state: "done", result: { ok: !1, message: z(u, i.testFailed) } });
    } finally {
      N.current === y && (N.current = null);
    }
  }
  async function le(f) {
    if (f?.preventDefault(), B) return;
    const y = W(p, b, C, n, i);
    if (q(y), Object.keys(y).length) return R();
    M(!0), O(void 0);
    try {
      await c(H()), t?.();
    } catch (u) {
      O(z(u, i.saveFailed));
    } finally {
      M(!1);
    }
  }
  const ce = n ? i.editTitle(n.name) : i.addTitle;
  return {
    text: i,
    kinds: r,
    kind: d,
    fields: I,
    name: C,
    setName: l,
    enabled: m,
    setEnabled: w,
    values: b,
    setValue: oe,
    chooseKind: ae,
    errors: ne,
    setErrors: q,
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
      className: S.field,
      "data-slot": "field",
      role: "group",
      "aria-labelledby": `${e}-label`,
      "aria-describedby": [r && `${e}-hint`, n && `${e}-error`].filter(Boolean).join(" ") || void 0,
      children: [
        /* @__PURE__ */ o("span", { id: `${e}-label`, className: S.label, "data-slot": "label", children: t }),
        a,
        r && /* @__PURE__ */ o("span", { id: `${e}-hint`, className: S.message, "data-slot": "description", children: r }),
        n && /* @__PURE__ */ _("span", { id: `${e}-error`, role: "alert", className: S.error, "data-slot": "error", children: [
          /* @__PURE__ */ o(F, { size: "1.1em", "aria-hidden": !0 }),
          n
        ] })
      ]
    }
  );
}
function G({ form: e, field: t, size: r, idBase: n }) {
  const { values: a, setValue: s, errors: c, connection: i, text: g } = e, v = `${n}-${t.id}`, d = a[t.id], p = c[t.id], C = { id: v, label: t.label, size: r, error: p, placeholder: t.placeholder };
  switch (t.type) {
    case "secret": {
      const l = i?.secrets?.[t.id], m = D(t, a, i), w = m ? g.reenter : l ? g.keepSecret(l) : t.description;
      return /* @__PURE__ */ o(
        fe,
        {
          ...C,
          autoComplete: "off",
          description: p ? void 0 : w,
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
      return /* @__PURE__ */ o(Ue, { id: v, label: t.label, description: t.description, error: p, children: /* @__PURE__ */ o(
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
      return /* @__PURE__ */ _("div", { className: h.tags, children: [
        /* @__PURE__ */ o(
          _e,
          {
            id: v,
            label: t.label,
            size: r,
            description: t.description,
            placeholder: t.placeholder,
            value: Array.isArray(d) ? d : [],
            onValueChange: (l) => s(t.id, l)
          }
        ),
        p && /* @__PURE__ */ _("span", { role: "alert", className: S.error, "data-slot": "error", children: [
          /* @__PURE__ */ o(F, { size: "1.1em", "aria-hidden": !0 }),
          p
        ] })
      ] });
    default:
      return /* @__PURE__ */ o(
        j,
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
  const { text: a, kind: s, connection: c, errors: i, test: g, models: v } = e, d = T(), p = s.modelsField ? e.fields.find((m) => m.id === s.modelsField) : void 0, C = g.state === "testing", l = g.state === "done" ? g.result : void 0;
  return /* @__PURE__ */ _("form", { ref: e.root, id: n, className: h.form, noValidate: !0, onSubmit: e.save, "aria-busy": e.saving || void 0, children: [
    /* @__PURE__ */ _("div", { className: h.grid, children: [
      c ? /* @__PURE__ */ o(
        j,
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
        j,
        {
          id: `${d}-name`,
          label: a.name,
          size: t,
          placeholder: s.label,
          autoComplete: "off",
          error: i.name,
          value: e.name,
          onChange: (m) => {
            e.setName(m.target.value), e.setErrors(({ name: w, ...b }) => b);
          }
        }
      ),
      e.fields.filter((m) => m !== p).map((m) => /* @__PURE__ */ o("div", { className: m.full ? h.full : void 0, children: /* @__PURE__ */ o(G, { form: e, field: m, size: t, idBase: d }) }, m.id))
    ] }),
    r,
    /* @__PURE__ */ _("section", { className: h.models, "aria-labelledby": `${d}-models`, children: [
      /* @__PURE__ */ _("div", { className: h.modelsHead, children: [
        /* @__PURE__ */ o("h3", { id: `${d}-models`, className: h.modelsTitle, children: a.models }),
        !p && v && v.length > 0 && /* @__PURE__ */ o("span", { className: h.count, children: a.modelCount(v.length) }),
        e.canTest && /* @__PURE__ */ o($, { variant: "secondary", size: t, className: h.test, loading: C, onClick: e.runTest, children: p ? a.testKey : a.loadModels })
      ] }),
      p ? /* @__PURE__ */ o(G, { form: e, field: p, size: t, idBase: d }) : v && v.length > 0 ? /* @__PURE__ */ o("div", { className: h.list, role: "region", "aria-label": a.modelCount(v.length), tabIndex: 0, children: /* @__PURE__ */ o("ul", { className: h.chips, children: v.map((m) => /* @__PURE__ */ o("li", { className: h.chip, children: m }, m)) }) }) : /* @__PURE__ */ o("p", { className: h.empty, children: a.notLoaded }),
      /* @__PURE__ */ o("p", { role: "status", className: h.result, "data-tone": l ? l.ok ? "ok" : "error" : void 0, children: l && /* @__PURE__ */ _(de, { children: [
        l.ok ? /* @__PURE__ */ o(me, { size: "1.1em", "aria-hidden": !0 }) : /* @__PURE__ */ o(F, { size: "1.1em", "aria-hidden": !0 }),
        l.message
      ] }) })
    ] }),
    e.saveError && /* @__PURE__ */ _("p", { role: "alert", className: h.saveError, children: [
      /* @__PURE__ */ o(F, { size: "1.1em", "aria-hidden": !0 }),
      e.saveError
    ] })
  ] });
}
function te({ form: e, size: t, formId: r, cancel: n }) {
  return /* @__PURE__ */ _("div", { className: h.footer, children: [
    /* @__PURE__ */ o(
      ve,
      {
        label: e.text.enabled,
        size: t === "xs" ? "sm" : t,
        checked: e.enabled,
        onCheckedChange: e.setEnabled
      }
    ),
    /* @__PURE__ */ _("span", { className: h.actions, children: [
      n,
      /* @__PURE__ */ o($, { type: "submit", form: r, size: t, loading: e.saving, children: e.text.save })
    ] })
  ] });
}
function at(e) {
  const { size: t = "md", className: r, onCancel: n, children: a } = e, s = Z(e), c = T(), i = T();
  return /* @__PURE__ */ _("section", { className: [h.card, r].filter(Boolean).join(" "), "aria-labelledby": i, "data-size": t, children: [
    /* @__PURE__ */ _("header", { className: h.header, children: [
      s.kind.mark != null && /* @__PURE__ */ o("span", { className: h.mark, "aria-hidden": "true", children: s.kind.mark }),
      /* @__PURE__ */ o("h2", { id: i, className: h.title, children: s.title })
    ] }),
    /* @__PURE__ */ o(ee, { form: s, size: t, formId: c, children: a }),
    /* @__PURE__ */ o(
      te,
      {
        form: s,
        size: t,
        formId: c,
        cancel: n && /* @__PURE__ */ o($, { variant: "secondary", size: t, onClick: n, children: s.text.cancel })
      }
    )
  ] });
}
function Je(e) {
  const { size: t = "md", children: r, width: n = 600, close: a } = e, s = Z(e, a), c = T();
  return /* @__PURE__ */ o(
    pe,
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
          cancel: /* @__PURE__ */ o(ye, { asChild: !0, children: /* @__PURE__ */ o($, { variant: "secondary", size: t, disabled: s.saving, children: s.text.cancel }) })
        }
      ),
      children: /* @__PURE__ */ o(ee, { form: s, size: t, formId: c, children: r })
    }
  );
}
function it(e) {
  const { open: t, defaultOpen: r = !1, onOpenChange: n, trigger: a } = e, [s, c] = k(r), i = t ?? s, g = (l) => {
    t === void 0 && c(l), n?.(l);
  }, [v, d] = k(0), [p, C] = k(i);
  return i !== p && (C(i), i && d((l) => l + 1)), /* @__PURE__ */ _(he, { open: i, onOpenChange: (l) => {
    g(l), l || e.onCancel?.();
  }, children: [
    a,
    /* @__PURE__ */ o(Je, { ...e, close: () => g(!1) }, v)
  ] });
}
export {
  at as ProviderConnection,
  it as ProviderConnectionDialog,
  at as default,
  be as defaultProviderConnectionMessages
};
