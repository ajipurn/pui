import { useLayoutEffect, useRef, type KeyboardEvent, type RefObject } from "react";
import { ArrowUpFromLine, Check, CompareArrows, ModelMark } from "./icons";
import { SMOOTH, useSprings } from "./motion";
import { EFFORTS, type Effort, type PromptModel, type PromptVersion } from "./prompt-data";
import { formatPrice, relativeDate } from "./prompt-math";
import { Segmented, Swap, stepKey } from "./parts";
import styles from "./prompt-studio.module.css";

/** Up and down move between radio rows and select them; focus follows. */
function rowKeys<T>(e: KeyboardEvent<HTMLElement>, items: T[], index: number, select: (item: T) => void) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
  const next = stepKey(e.key, index, items.length);
  if (next === null) return;
  e.preventDefault();
  select(items[next]);
  const rows = e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="radio"]');
  rows?.[next]?.focus();
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export function VersionMenu({
  versions,
  openId,
  productionId,
  pickId,
  canUndo,
  now,
  reduced,
  listRef,
  onPick,
  onCompare,
  onPromote,
  onUndo,
}: {
  versions: PromptVersion[];
  openId: string;
  productionId: string | null;
  pickId: string;
  canUndo: boolean;
  now: number;
  reduced: boolean;
  listRef: RefObject<HTMLDivElement | null>;
  onPick: (id: string) => void;
  onCompare: () => void;
  onPromote: () => void;
  onUndo: () => void;
}) {
  const pickIndex = Math.max(0, versions.findIndex((v) => v.id === pickId));
  const pick = versions[pickIndex];
  const production = versions.find((v) => v.id === productionId);
  const status = production ? (canUndo ? `${production.label} is in production` : `Production serves ${production.label}`) : "No version is in production";

  // The Production marker glides from its old row to the new one on the smooth spring.
  const marker = useRef<HTMLSpanElement>(null);
  const last = useRef<{ id: string | null; x: number; y: number } | null>(null);
  const glide = useSprings(2, SMOOTH, ([x, y]) => {
    if (marker.current) marker.current.style.transform = x || y ? `translate(${x}px, ${y}px)` : "";
  });
  useLayoutEffect(() => {
    const el = marker.current;
    if (!el) {
      last.current = null;
      return;
    }
    const [tx, ty] = glide.value;
    const r = el.getBoundingClientRect();
    const here = { id: productionId, x: r.left - tx, y: r.top - ty };
    const prev = last.current;
    last.current = here;
    if (!prev || prev.id === here.id || reduced) return;
    glide.set([prev.x - here.x + tx, prev.y - here.y + ty], false);
    glide.set([0, 0], true);
  }, [productionId, reduced]);

  return (
    <>
      <div ref={listRef} className={styles.versionList} role="radiogroup" aria-label="Pick a version to compare or promote">
        {versions.map((v, i) => (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={i === pickIndex}
            tabIndex={i === pickIndex ? 0 : -1}
            className={styles.versionRow}
            data-on={i === pickIndex || undefined}
            onClick={() => onPick(v.id)}
            onKeyDown={(e) => rowKeys(e, versions, pickIndex, (x) => onPick(x.id))}
          >
            <span className={styles.avatar} role="img" aria-label={v.author.name}>
              {v.author.avatar ? <img alt="" src={v.author.avatar} decoding="async" /> : initials(v.author.name)}
            </span>
            <span className={styles.versionText}>
              <span className={styles.versionMessage}>{v.message}</span>
              <span className={styles.versionMeta}>
                <span className={styles.versionMetaText}>
                  <span className={styles.versionLabel}>{v.label}</span> · {v.author.name} · {relativeDate(v.createdAt, now)}
                </span>
                <span className={styles.versionSlot}>
                  {v.id === productionId && (
                    <span ref={marker} className={styles.prodMarker}>
                      <span className={styles.liveDot} aria-hidden="true" />
                      Production
                    </span>
                  )}
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className={styles.menuActions}>
        <button type="button" className={styles.menuAction} disabled={pick.id === openId} onClick={onCompare}>
          <CompareArrows />
          Compare with {pick.label}
        </button>
        <button type="button" className={styles.menuAction} disabled={pick.id === productionId} onClick={onPromote}>
          <ArrowUpFromLine />
          Promote to production
        </button>
      </div>
      <div className={styles.menuStatus} role="status">
        <Swap value={status} reduced={reduced}>
          {status}
        </Swap>
        {canUndo && (
          <span className={styles.menuUndo}>
            <button type="button" className={styles.button} onClick={onUndo}>
              Undo
            </button>
          </span>
        )}
      </div>
    </>
  );
}

const BRAND_NAMES: Record<PromptModel["mark"], string> = { claude: "Claude", openai: "GPT", gemini: "Gemini" };

const EFFORT_OPTIONS = EFFORTS.map((e) => ({ value: e.id, label: e.short }));

export function ModelMenu({
  models,
  modelId,
  effort,
  reduced,
  listRef,
  onModel,
  onEffort,
}: {
  models: PromptModel[];
  modelId: string;
  effort: Effort;
  reduced: boolean;
  listRef: RefObject<HTMLDivElement | null>;
  onModel: (id: string) => void;
  onEffort: (effort: Effort) => void;
}) {
  const index = Math.max(0, models.findIndex((m) => m.id === modelId));
  const samples = [...new Set(models.filter((m) => m.sample).map((m) => BRAND_NAMES[m.mark]))];
  const note = `Input · output per 1M tokens.${samples.length ? ` ${samples.join(" and ")} prices are samples.` : ""}`;
  return (
    <>
      <div ref={listRef} className={styles.modelList} role="radiogroup" aria-label="Model">
        {models.map((m, i) => (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={i === index}
            tabIndex={i === index ? 0 : -1}
            className={styles.modelRow}
            data-on={i === index || undefined}
            onClick={() => onModel(m.id)}
            onKeyDown={(e) => rowKeys(e, models, index, (x) => onModel(x.id))}
          >
            <ModelMark mark={m.mark} className={styles.mark} />
            <span className={styles.modelRowName}>{m.name}</span>
            <span
              className={styles.modelPrice}
              aria-label={`${formatPrice(m.input)} input, ${formatPrice(m.output)} output per million tokens${m.sample ? ", sample price" : ""}`}
            >
              {formatPrice(m.input)} · {formatPrice(m.output)}
            </span>
            <Check className={styles.modelCheck} />
          </button>
        ))}
      </div>
      <div className={styles.effortRow}>
        <span className={styles.effortLabel}>Effort</span>
        <Segmented label="Effort" options={EFFORT_OPTIONS} value={effort} onChange={onEffort} className={styles.effortSeg} reduced={reduced} />
      </div>
      <p className={styles.menuNote}>{note}</p>
    </>
  );
}
