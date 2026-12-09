import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Collapse } from "./bits";
import { Select, Slider, Switch } from "./controls";
import { ChevronDownIcon, KindIcon, PlusIcon, SlidersIcon, UploadIcon } from "./icons";
import { usePlacement, useOutsidePress } from "./layer";
import { ACCEPT, MENU_ITEMS } from "./sample-data";
import type { EmbeddingModel, RetrievalSettings, SourceKind } from "./types";
import parts from "./parts.module.css";
import tokens from "./tokens.module.css";

/** Calls `close` when Escape is pressed inside the open layer. */
function useEscape(open: boolean, layer: RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    const el = layer.current;
    if (!open || !el) return;
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      close();
    };
    el.addEventListener("keydown", key);
    return () => el.removeEventListener("keydown", key);
  });
}

interface SettingsProps {
  settings: RetrievalSettings;
  onChange: (patch: Partial<RetrievalSettings>) => void;
  models: EmbeddingModel[];
  /** Indexed sources that a re-index would rebuild, or 0 when nothing needs it. */
  reindexCount: number;
  needsReindex: boolean;
  onReindex: () => void;
}

/** The settings button and its popover: chunking sliders, top k, the two retrieval switches and the model. */
export function SettingsPopover({ settings, onChange, models, reindexCount, needsReindex, onReindex }: SettingsProps) {
  const titleId = useId();
  const modelId = useId();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const showPrompt = needsReindex && reindexCount > 0;
  usePlacement(open, layer, trigger, "end", 6);

  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  };
  useOutsidePress(open, [layer, trigger], () => close(false));
  useEscape(open, layer, () => close(true));

  useEffect(() => {
    if (open) layer.current?.focus();
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={parts.iconButton}
        aria-label={needsReindex ? "Retrieval settings, re-index needed" : "Retrieval settings"}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-state={open ? "open" : "closed"}
        onClick={() => (open ? close(false) : setOpen(true))}
      >
        <SlidersIcon />
        {needsReindex && <span className={parts.badgeDot} aria-hidden="true" />}
      </button>
      {open &&
        createPortal(
          <div className={`${tokens.tokens} ${parts.layer}`}>
            <div ref={layer} role="dialog" aria-labelledby={titleId} tabIndex={-1} data-state="open" className={parts.settings}>
              <p id={titleId} className={parts.settingsTitle}>
                Retrieval settings
              </p>
              <div className={parts.settingsGroup}>
                <Slider
                  label="Chunk size"
                  value={settings.chunkSize}
                  min={128}
                  max={2048}
                  step={64}
                  bigStep={192}
                  unit="tokens"
                  onValueChange={(chunkSize) => onChange({ chunkSize })}
                />
                <Slider
                  label="Overlap"
                  value={settings.overlap}
                  min={0}
                  max={Math.floor(settings.chunkSize / 2)}
                  step={16}
                  bigStep={32}
                  unit="tokens"
                  onValueChange={(overlap) => onChange({ overlap })}
                />
                <Slider label="Top k" value={settings.topK} min={1} max={10} step={1} bigStep={1} onValueChange={(topK) => onChange({ topK })} />
              </div>
              <div className={parts.toggles}>
                <label className={parts.toggleRow}>
                  <span className={parts.toggleText}>
                    <span>Hybrid search</span>
                    <span className={parts.toggleHint}>Blend keyword matches with vectors</span>
                  </span>
                  <Switch label="Hybrid search" checked={settings.hybrid} onCheckedChange={(hybrid) => onChange({ hybrid })} />
                </label>
                <label className={parts.toggleRow}>
                  <span className={parts.toggleText}>
                    <span>Reranking</span>
                    <span className={parts.toggleHint}>Re-score the top 20 with a cross-encoder</span>
                  </span>
                  <Switch label="Reranking" checked={settings.rerank} onCheckedChange={(rerank) => onChange({ rerank })} />
                </label>
              </div>
              <div className={parts.field}>
                <label htmlFor={modelId}>Embedding model</label>
                <Select id={modelId} value={settings.embeddingModel} options={models} onValueChange={(embeddingModel) => onChange({ embeddingModel })} />
              </div>
              <Collapse open={showPrompt} className={parts.collapse}>
                <div className={parts.reindex}>
                  <p>
                    Chunking or the model changed. Re-index {reindexCount} {reindexCount === 1 ? "source" : "sources"} to apply it.
                  </p>
                  <button type="button" className={parts.accentButton} onClick={onReindex}>
                    Re-index
                  </button>
                </div>
              </Collapse>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

interface AddSourceProps {
  added: Set<SourceKind>;
  onAdd: (kind: Exclude<SourceKind, "file">) => void;
  onFiles: (files: File[]) => void;
  fileInput: RefObject<HTMLInputElement | null>;
}

/** The Add source button and its menu: one sample per kind, then an upload that opens the file picker. */
export function AddSourceMenu({ added, onAdd, onFiles, fileInput }: AddSourceProps) {
  const id = useId();
  const triggerId = `${id}-trigger`;
  const [open, setOpen] = useState<null | "pointer" | "keyboard">(null);
  const [highlight, setHighlight] = useState(-1);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const entries = [
    ...MENU_ITEMS.map((m) => ({ key: m.kind, label: added.has(m.kind) ? m.added : m.label, disabled: added.has(m.kind), icon: <KindIcon kind={m.kind} /> })),
    { key: "upload" as const, label: "Upload from computer", disabled: false, icon: <UploadIcon /> },
  ];
  usePlacement(!!open, menu, trigger, "end", 6);

  const close = (refocus: boolean) => {
    setOpen(null);
    setHighlight(-1);
    if (refocus) trigger.current?.focus();
  };
  useOutsidePress(!!open, [menu, trigger], () => close(false));

  const enabled = entries.map((e, k) => (e.disabled ? -1 : k)).filter((k) => k >= 0);
  const move = (k: number) => {
    setHighlight(k);
    items.current[k]?.focus();
  };

  useEffect(() => {
    if (open === "keyboard") move(enabled[0] ?? 0);
    else if (open) menu.current?.focus();
  }, [open]);

  const activate = (k: number) => {
    const entry = entries[k];
    if (!entry || entry.disabled) return;
    close(true);
    if (entry.key === "upload") fileInput.current?.click();
    else onAdd(entry.key);
  };

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const at = enabled.indexOf(highlight);
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(enabled[at < 0 ? 0 : Math.min(enabled.length - 1, at + 1)]),
      ArrowUp: () => move(enabled[at < 0 ? enabled.length - 1 : Math.max(0, at - 1)]),
      Home: () => move(enabled[0]),
      End: () => move(enabled[enabled.length - 1]),
      Enter: () => activate(highlight),
      " ": () => activate(highlight),
      Escape: () => close(true),
      Tab: () => close(false),
    };
    const run = keys[e.key];
    if (!run) return;
    if (e.key !== "Tab") e.preventDefault();
    e.stopPropagation();
    run();
  };

  const highlightStyle: CSSProperties | undefined = (() => {
    const el = items.current[highlight];
    if (highlight < 0 || !el) return { opacity: 0 };
    return { opacity: 1, transform: `translateY(${el.offsetTop}px)`, height: el.offsetHeight };
  })();

  return (
    <>
      <button
        ref={trigger}
        id={triggerId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={!!open}
        data-state={open ? "open" : "closed"}
        className={parts.trigger}
        onClick={(e) => (open ? close(false) : setOpen(e.detail === 0 ? "keyboard" : "pointer"))}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen("keyboard");
          }
        }}
      >
        <span className={parts.triggerIcon} aria-hidden="true">
          <PlusIcon />
        </span>
        <span className={parts.triggerLabel}>
          <span className={parts.labelMeasure} aria-hidden="true">
            Add source
          </span>
          <span className={parts.labelText}>Add source</span>
        </span>
        <ChevronDownIcon className={parts.triggerChevron} />
      </button>
      <input
        ref={fileInput}
        type="file"
        multiple
        hidden
        accept={ACCEPT}
        onChange={(e) => {
          const files = [...(e.currentTarget.files ?? [])];
          e.currentTarget.value = "";
          if (files.length) onFiles(files);
        }}
      />
      {open &&
        createPortal(
          <div className={`${tokens.tokens} ${parts.layer}`}>
            <div
              ref={menu}
              role="menu"
              aria-orientation="vertical"
              aria-labelledby={triggerId}
              tabIndex={-1}
              data-state="open"
              className={parts.menu}
              onKeyDown={onMenuKey}
            >
              <span className={parts.menuHighlight} aria-hidden="true" style={highlightStyle} />
              {entries.map((entry, k) => (
                <div key={entry.key} style={{ display: "contents" }}>
                  {entry.key === "upload" && <div role="separator" aria-orientation="horizontal" className={parts.separator} />}
                  <div
                    ref={(el) => void (items.current[k] = el)}
                    role="menuitem"
                    tabIndex={-1}
                    aria-disabled={entry.disabled || undefined}
                    data-disabled={entry.disabled ? "" : undefined}
                    data-highlighted={highlight === k ? "" : undefined}
                    className={parts.menuItem}
                    style={{ "--i": k } as CSSProperties}
                    onPointerMove={(e) => e.pointerType !== "touch" && !entry.disabled && highlight !== k && move(k)}
                    onPointerLeave={() => {
                      setHighlight(-1);
                      menu.current?.focus();
                    }}
                    onClick={() => activate(k)}
                  >
                    <span className={parts.menuIcon} aria-hidden="true">
                      {entry.icon}
                    </span>
                    {entry.label}
                  </div>
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
