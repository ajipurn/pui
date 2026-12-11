import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "../../button/button";
import { DropdownMenu } from "../../dropdown-menu/dropdown-menu";
import { Select } from "../../select/select";
import { Switch } from "../../switch/switch";
import { Collapse } from "./bits";
import { Slider } from "./controls";
import { KindIcon, PlusIcon, SlidersIcon, UploadIcon } from "./icons";
import { usePlacement, useOutsidePress } from "./layer";
import { MENU_ITEMS, type EmbeddingModel, type RetrievalSettings, type SourceKind } from "./model";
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
      <span className={parts.settingsAnchor}>
        <IconButton
          ref={trigger}
          variant="secondary"
          aria-label={needsReindex ? "Retrieval settings, re-index needed" : "Retrieval settings"}
          aria-haspopup="dialog"
          aria-expanded={open}
          data-state={open ? "open" : "closed"}
          onClick={() => (open ? close(false) : setOpen(true))}
        >
          <SlidersIcon width={16} height={16} />
        </IconButton>
        {needsReindex && <span className={parts.badgeDot} aria-hidden="true" />}
      </span>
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
                  <Switch aria-label="Hybrid search" checked={settings.hybrid} onCheckedChange={(hybrid) => onChange({ hybrid })} />
                </label>
                <label className={parts.toggleRow}>
                  <span className={parts.toggleText}>
                    <span>Reranking</span>
                    <span className={parts.toggleHint}>Re-score the top 20 with a cross-encoder</span>
                  </span>
                  <Switch aria-label="Reranking" checked={settings.rerank} onCheckedChange={(rerank) => onChange({ rerank })} />
                </label>
              </div>
              <div className={parts.field}>
                <Select label="Embedding model" size="sm" value={settings.embeddingModel} options={models} onValueChange={(embeddingModel) => onChange({ embeddingModel })} />
              </div>
              <Collapse open={showPrompt} className={parts.collapse}>
                <div className={parts.reindex}>
                  <p>
                    Chunking or the model changed. Re-index {reindexCount} {reindexCount === 1 ? "source" : "sources"} to apply it.
                  </p>
                  <Button size="xs" variant="primary" onClick={onReindex}>
                    Re-index
                  </Button>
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
  accept: string;
  onAdd: (kind: Exclude<SourceKind, "file">) => void;
  onFiles: (files: File[]) => void;
  fileInput: RefObject<HTMLInputElement | null>;
}

/** The Add source menu: one item per kind to connect, then an upload that opens the file picker. */
export function AddSourceMenu({ accept, onAdd, onFiles, fileInput }: AddSourceProps) {
  return (
    <>
      <DropdownMenu
        label="Add source"
        icon={<PlusIcon width={16} height={16} />}
        align="end"
        items={[
          ...MENU_ITEMS.map((m) => ({ label: m.label, icon: <KindIcon kind={m.kind} width={16} height={16} />, onSelect: () => onAdd(m.kind) })),
          { label: "Upload from computer", icon: <UploadIcon width={16} height={16} />, separatorBefore: true, onSelect: () => fileInput.current?.click() },
        ]}
      />
      <input
        ref={fileInput}
        type="file"
        multiple
        hidden
        accept={accept}
        onChange={(e) => {
          const files = [...(e.currentTarget.files ?? [])];
          e.currentTarget.value = "";
          if (files.length) onFiles(files);
        }}
      />
    </>
  );
}
