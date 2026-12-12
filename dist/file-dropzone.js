import "./file-dropzone.css";
import "./pui-foundation.css";
import { jsxs as i, Fragment as Y, jsx as t } from "react/jsx-runtime";
import { motion as ae } from "motion/react";
import { m as re } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as se } from "./chunks/use-reduced-motion-D6botKIT.js";
import { forwardRef as ne, useRef as _, useId as le, useState as b, useEffect as T } from "react";
import { RotateCw as ie, X as oe, ArrowUp as ce, CircleAlert as q, FileImage as de, FilePlay as fe, FileArchive as ue, FileText as he, File as pe, CircleCheck as me } from "lucide-react";
import { Button as G, IconButton as ge } from "./button.js";
import { Progress as _e } from "./progress.js";
/* empty css                               */
const be = "_root_fj1l2_1", ye = "_zone_fj1l2_13", Ne = "_edge_fj1l2_24", je = "_wash_fj1l2_34", ve = "_glow_fj1l2_34", ze = "_trigger_fj1l2_56", ke = "_files_fj1l2_62", Re = "_fold_fj1l2_86", Le = "_sheets_fj1l2_96", De = "_sheet_fj1l2_96", Be = "_label_fj1l2_150", Ce = "_hint_fj1l2_151", Fe = "_note_fj1l2_152", Te = "_error_fj1l2_154", Ee = "_file_fj1l2_62", We = "_thumb_fj1l2_182", Ie = "_fileIcon_fj1l2_182", Ue = "_copy_fj1l2_187", xe = "_name_fj1l2_188", Ae = "_meta_fj1l2_189", Me = "_dot_fj1l2_198", Oe = "_state_fj1l2_199", Pe = "_reason_fj1l2_204", we = "_bar_fj1l2_205", $e = "_actions_fj1l2_206", Xe = "_retry_fj1l2_207", Ye = "_remove_fj1l2_208", qe = "_retryLabel_fj1l2_213", Ge = "_srOnly_fj1l2_221", a = {
  root: be,
  zone: ye,
  edge: Ne,
  wash: je,
  glow: ve,
  trigger: ze,
  files: ke,
  fold: Re,
  sheets: Le,
  sheet: De,
  label: Be,
  hint: Ce,
  note: Fe,
  error: Te,
  file: Ee,
  thumb: We,
  fileIcon: Ie,
  copy: Ue,
  name: xe,
  meta: Ae,
  dot: Me,
  state: Oe,
  reason: Pe,
  bar: we,
  actions: $e,
  retry: Xe,
  remove: Ye,
  retryLabel: qe,
  srOnly: Ge
};
function K({ picker: s, onFiles: d, ...o }) {
  return /* @__PURE__ */ t("input", { ...o, hidden: !0, type: "file", ref: s, onChange: (n) => {
    const f = Array.from(n.currentTarget.files ?? []);
    n.currentTarget.value = "", f.length && d(f);
  } });
}
const lt = ne(function({ accept: d, multiple: o, onFiles: n, onClick: f, ...p }, y) {
  const u = _(null);
  return /* @__PURE__ */ i(Y, { children: [
    /* @__PURE__ */ t(G, { ...p, ref: y, type: "button", onClick: (N) => {
      f?.(N), N.defaultPrevented || u.current?.click();
    } }),
    /* @__PURE__ */ t(
      K,
      {
        picker: u,
        accept: d,
        multiple: o,
        onFiles: n,
        disabled: p.disabled || p.loading
      }
    )
  ] });
});
function X(s) {
  const d = Number.isFinite(s) && s > 0 ? s : 0, o = ["B", "KB", "MB", "GB", "TB"], n = Math.min(o.length - 1, Math.max(0, Math.floor(Math.log2(d) / 10)));
  return Number((d / 1024 ** n).toFixed(1)) + " " + o[n];
}
function Ke(s, d) {
  const o = d?.toLowerCase().split(",").map((n) => n.trim()).filter(Boolean);
  return o?.length ? o.some((n) => n === "*" || n === "*/*" ? !0 : n.startsWith(".") ? s.name.toLowerCase().endsWith(n) : n.endsWith("/*") ? s.type.startsWith(n.slice(0, -1)) : s.type === n) : !0;
}
const Se = [
  [/\.(png|jpe?g|gif|webp|svg|avif|heic)$/i, de],
  [/\.(mov|mp4|m4v|webm|mkv|avi)$/i, fe],
  [/\.(zip|rar|7z|gz|tgz|tar)$/i, ue],
  [/\.(pdf|txt|md|rtf|docx?|csv)$/i, he]
];
function He({ item: s }) {
  const [d, o] = b(), [n, f] = b(!1);
  T(() => {
    if (s.preview || !s.file?.type.startsWith("image/") || !URL.createObjectURL) return;
    const u = URL.createObjectURL(s.file);
    return o(u), () => URL.revokeObjectURL(u);
  }, [s.file, s.preview]);
  const p = s.preview || d;
  if (p && !n) return /* @__PURE__ */ t("span", { className: a.thumb, children: /* @__PURE__ */ t("img", { alt: "", src: p, onError: () => f(!0) }) });
  const y = Se.find(([u]) => u.test(s.name))?.[1] ?? pe;
  return /* @__PURE__ */ t("span", { className: a.fileIcon, children: /* @__PURE__ */ t(y, { size: 20, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
function Je({ item: s }) {
  return s.status === "uploading" ? /* @__PURE__ */ i("span", { className: a.state, children: [
    "Uploading ",
    Math.round(s.progress ?? 0),
    "%"
  ] }) : s.status === "uploaded" ? /* @__PURE__ */ i("span", { className: a.state, "data-state": "uploaded", children: [
    /* @__PURE__ */ t(me, { size: 14, strokeWidth: 2.25, "aria-hidden": !0 }),
    "Uploaded"
  ] }) : s.status === "failed" ? /* @__PURE__ */ i("span", { className: a.state, "data-state": "failed", children: [
    /* @__PURE__ */ t(q, { size: 14, strokeWidth: 2.25, "aria-hidden": !0 }),
    /* @__PURE__ */ i("span", { className: a.reason, children: [
      /* @__PURE__ */ t("span", { className: a.srOnly, children: "Failed: " }),
      s.error || "Upload failed"
    ] })
  ] }) : null;
}
function it({
  label: s = "Add files",
  description: d = "Drop files here or choose from your device",
  multiple: o = !0,
  accept: n,
  maxSize: f,
  note: p,
  dropLabel: y,
  children: u,
  className: N,
  onFiles: j,
  maxFiles: E,
  onFilesChange: S,
  onUpload: v,
  defaultItems: H = [],
  listPlacement: J = "below",
  compactAt: Q = 3
}) {
  const V = le(), Z = _(0), [m, W] = b(H), g = _(/* @__PURE__ */ new Map()), I = _(null), z = _(null), U = _(null), [k, R] = b(!1), [x, A] = b(""), [ee, L] = b(""), M = u != null;
  T(() => {
    const e = g.current;
    return () => {
      e.forEach((r) => r.abort()), e.clear();
    };
  }, []);
  async function O(e) {
    if (!v || g.current.has(e.id)) return;
    const r = new AbortController();
    g.current.set(e.id, r);
    function l(h) {
      r.signal.aborted || g.current.get(e.id) !== r || W((c) => c.map((F) => F.id === e.id ? { ...F, ...h } : F));
    }
    l({ status: "uploading", progress: 0, error: void 0 });
    try {
      await v(e, { signal: r.signal, onProgress: (h) => l({ progress: h }) }), l({ status: "uploaded", progress: 100 });
    } catch (h) {
      const c = h instanceof Error ? h.message : "Upload failed";
      l({ status: "failed", error: c }), r.signal.aborted || L(e.name + " failed: " + c);
    } finally {
      g.current.delete(e.id);
    }
  }
  function P(e) {
    W(e), S?.(e.flatMap((r) => r.file ? [r.file] : []));
  }
  function D(e) {
    const r = [];
    let l = "";
    for (const c of e)
      Ke(c, n) ? f != null && c.size > f ? l ||= c.name + " is larger than " + X(f) + "." : !o && r.length ? l ||= "You can add one file at a time." : E != null && m.length + r.length >= E ? l ||= "File limit reached." : r.push(c) : l ||= c.name + " is not an accepted file type.";
    if (A(l), L(r.length ? r.length + (r.length === 1 ? " file added." : " files added.") : ""), !r.length) return;
    if (j) return j(r);
    const h = r.map((c) => ({
      file: c,
      name: c.name,
      size: c.size,
      id: V + "-" + Z.current++
    }));
    P([...m, ...h]), v && h.forEach(O);
  }
  T(() => {
    const e = I.current;
    if (!e) return;
    function r(l) {
      !e || l.defaultPrevented || !l.clipboardData?.files.length || l.target instanceof Element && l.target.closest('input,textarea,[contenteditable="true"]') || !e.contains(document.activeElement) && (!e.matches(":hover") || document.activeElement?.closest('[data-slot="dropzone"]')) || (l.preventDefault(), D(Array.from(l.clipboardData.files)));
    }
    return document.addEventListener("paste", r), () => document.removeEventListener("paste", r);
  });
  const te = se(), B = J === "inside", w = m.length > 0 && !j && /* @__PURE__ */ t("ul", { className: a.files, "data-slot": "files", children: m.map((e, r) => /* @__PURE__ */ i(
    ae.li,
    {
      layout: te ? !1 : "position",
      layoutDependency: r,
      transition: re.spring.morph,
      className: a.file,
      "data-state": e.status,
      children: [
        /* @__PURE__ */ t(He, { item: e }),
        /* @__PURE__ */ i("span", { className: a.copy, children: [
          /* @__PURE__ */ t("span", { className: a.name, children: e.name }),
          /* @__PURE__ */ i("span", { className: a.meta, children: [
            /* @__PURE__ */ t("span", { children: X(e.size) }),
            e.status && /* @__PURE__ */ i(Y, { children: [
              /* @__PURE__ */ t("span", { className: a.dot, "aria-hidden": !0, children: "·" }),
              /* @__PURE__ */ t(Je, { item: e }, e.status)
            ] })
          ] }),
          e.status === "uploading" && /* @__PURE__ */ t(_e, { className: a.bar, "aria-label": "Uploading " + e.name, value: e.progress ?? null })
        ] }),
        /* @__PURE__ */ i("span", { className: a.actions, children: [
          e.status === "failed" && e.retryable !== !1 && v && /* @__PURE__ */ i(
            G,
            {
              variant: "secondary",
              size: "sm",
              className: a.retry,
              "aria-label": "Retry " + e.name,
              onClick: () => O(e),
              children: [
                /* @__PURE__ */ t(ie, { size: 14, strokeWidth: 2, "aria-hidden": !0 }),
                /* @__PURE__ */ t("span", { className: a.retryLabel, children: "Retry" })
              ]
            }
          ),
          /* @__PURE__ */ t(ge, { variant: "ghost", size: "sm", className: a.remove, "aria-label": "Remove " + e.name, onClick: () => {
            g.current.get(e.id)?.abort(), P(m.filter((l) => l.id !== e.id)), A(""), L("Removed " + e.name);
          }, children: /* @__PURE__ */ t(oe, { size: 16, strokeWidth: 1.75, "aria-hidden": !0 }) })
        ] })
      ]
    },
    e.id
  )) }), $ = p ?? (n && "Accepted: " + n), C = m.length >= Q && !j;
  return /* @__PURE__ */ i(
    "div",
    {
      ref: I,
      role: "group",
      "aria-label": s,
      "data-slot": "dropzone",
      "data-region": M || void 0,
      className: [a.root, N].filter(Boolean).join(" "),
      "data-dragging": k || void 0,
      onDragOver: (e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault(), e.dataTransfer.dropEffect = "copy", R(!0);
        const r = z.current?.getBoundingClientRect();
        r && (z.current?.style.setProperty("--_px", e.clientX - r.left + "px"), z.current?.style.setProperty("--_py", e.clientY - r.top + "px"));
      },
      onDragLeave: (e) => {
        (!(e.relatedTarget instanceof Node) || !e.currentTarget.contains(e.relatedTarget)) && R(!1);
      },
      onDrop: (e) => {
        R(!1), !(!e.dataTransfer.files.length || e.defaultPrevented) && (e.preventDefault(), D(Array.from(e.dataTransfer.files)));
      },
      children: [
        M ? u : /* @__PURE__ */ i("div", { ref: z, className: a.zone, "data-compact": C || void 0, "data-inside": B || void 0, children: [
          /* @__PURE__ */ t("span", { className: a.wash, "aria-hidden": !0 }),
          /* @__PURE__ */ t("svg", { className: a.edge, "aria-hidden": !0, children: /* @__PURE__ */ t("rect", { width: "100%", height: "100%" }) }),
          /* @__PURE__ */ t("span", { className: a.glow, "aria-hidden": !0 }),
          /* @__PURE__ */ i("button", { type: "button", className: a.trigger, onClick: () => U.current?.click(), children: [
            /* @__PURE__ */ t("span", { className: a.fold, "data-open": !C || k || void 0, children: /* @__PURE__ */ t("span", { children: /* @__PURE__ */ i("span", { className: a.sheets, "aria-hidden": !0, children: [
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "back" }),
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "side" }),
              /* @__PURE__ */ t("span", { className: a.sheet, "data-sheet": "front", children: /* @__PURE__ */ t(ce, { size: 14, strokeWidth: 2 }) })
            ] }) }) }),
            /* @__PURE__ */ t("strong", { className: a.label, children: k ? y ?? (o ? "Drop to add files" : "Drop to add the file") : s }),
            /* @__PURE__ */ t("span", { className: a.hint, children: d }),
            $ && /* @__PURE__ */ t("span", { className: a.fold, "data-open": !C || void 0, children: /* @__PURE__ */ t("small", { className: a.note, children: $ }) })
          ] }),
          /* @__PURE__ */ t(K, { picker: U, accept: n, multiple: o, onFiles: D }),
          B && w
        ] }),
        x && /* @__PURE__ */ i("div", { className: a.error, role: "alert", children: [
          /* @__PURE__ */ t(q, { size: 14, strokeWidth: 2, "aria-hidden": !0 }),
          x
        ] }),
        !B && w,
        /* @__PURE__ */ t("span", { className: a.srOnly, role: "status", children: ee })
      ]
    }
  );
}
export {
  lt as FileButton,
  it as FileDropzone,
  it as default,
  X as formatFileSize
};
