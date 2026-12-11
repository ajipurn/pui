import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { EASE, enter, prefersReduced, usePresence } from "./motion";
import { examples, type ColumnMapping, type ImportTarget, type ParsedFile } from "./model";
import { Roll } from "./roll";
import { Button } from "../../button/button";
import { Select } from "../../select/select";
import styles from "./import-wizard.module.css";

/** The option value for "Do not import": pui's Select keeps "" for its placeholder. */
const SKIP = "__skip__";

/** Mapping resolves one column at a time after the step has slid in. */
const FIRST_MS = 240;
const EACH_MS = 117;

type Badge = { kind: "matching" } | { kind: "skipped" } | { kind: "twice" } | { kind: "manual" } | { kind: "auto"; score: number; level: string };

/** What the confidence cell says for a column, given the current mapping. */
function badgeFor(col: number, mapping: (string | null)[], auto: ColumnMapping[]): Badge {
  const target = mapping[col];
  if (target === null) return { kind: "skipped" };
  if (mapping.filter((t) => t === target).length > 1) return { kind: "twice" };
  const a = auto[col];
  if (a.target !== target || a.match.kind !== "auto") return { kind: "manual" };
  return { kind: "auto", score: a.match.score, level: a.match.level };
}

interface MapStepProps {
  file: ParsedFile;
  targets: ImportTarget[];
  auto: ColumnMapping[];
  mapping: (string | null)[];
  matched: boolean;
  onMatched: () => void;
  onMap: (col: number, target: string | null) => void;
  onBack: () => void;
  onNext: () => void;
}

export function MapStep({ file, targets, auto, mapping, matched, onMatched, onMap, onBack, onNext }: MapStepProps) {
  const total = file.headers.length;
  const [resolved, setResolved] = useState(matched || prefersReduced() ? total : 0);

  useEffect(() => {
    if (resolved >= total) {
      if (!matched) onMatched();
      return;
    }
    const t = setTimeout(() => setResolved((r) => r + 1), resolved === 0 ? FIRST_MS : EACH_MS);
    return () => clearTimeout(t);
  }, [resolved, total, matched, onMatched]);

  const options = [{ value: SKIP, label: "Do not import" }, ...targets.map((t) => ({ value: t.key, label: t.required ? `${t.label} (required)` : t.label }))];
  const count = mapping.filter((t, col) => t !== null && col < resolved).length;
  const used = new Set(mapping.filter(Boolean));
  const duplicate = mapping.some((t, col) => t !== null && mapping.indexOf(t) !== col);
  const ready = resolved >= total && !duplicate && targets.every((t) => !t.required || used.has(t.key));

  return (
    <div className={styles.step}>
      <div className={styles.stepHead}>
        <h2>Map columns</h2>
        <p>
          <Roll value={count} /> of {total} columns matched
        </p>
      </div>
      <ul className={styles.mapList}>
        {file.headers.map((header, col) => (
          <li key={col} className={styles.mapRow} data-skip={mapping[col] === null || undefined}>
            <div className={styles.source}>
              <span className={styles.sourceName}>{header}</span>
              <small>{examples(file, col)}</small>
            </div>
            <ArrowRightIcon className={styles.mapArrow} />
            <div className={styles.targetCell}>
              <div className={styles.selectWrap}>
                <Select
                  label={`Field for ${header}`}
                  hideLabel
                  size="sm"
                  value={mapping[col] ?? SKIP}
                  options={options}
                  onValueChange={(v) => onMap(col, v === SKIP ? null : v)}
                />
              </div>
              <Confidence badge={col < resolved ? badgeFor(col, mapping, auto) : { kind: "matching" }} />
            </div>
          </li>
        ))}
      </ul>
      <div className={styles.foot}>
        <Button variant="secondary" size="sm" onClick={onBack}>
          <ArrowLeftIcon /> Back
        </Button>
        <Button variant="primary" size="sm" className={styles.next} disabled={!ready} onClick={onNext}>
          Review rows <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}

/** "Matching" gives way to a meter and a percentage once the column resolves. */
function Confidence({ badge }: { badge: Badge }) {
  const matchingRef = useRef<HTMLSpanElement>(null);
  const showMatching = usePresence(badge.kind === "matching", matchingRef, { to: { opacity: 0 }, duration: 260, easing: EASE });
  return (
    <div className={styles.confidence}>
      {showMatching && (
        <span ref={matchingRef} className={styles.matching}>
          Matching
        </span>
      )}
      {badge.kind === "auto" && <Score score={badge.score} level={badge.level} />}
      {badge.kind === "skipped" && <span className={styles.skipLabel}>Skipped</span>}
      {badge.kind === "twice" && <span className={styles.warn}>Used twice</span>}
      {badge.kind === "manual" && <span className={styles.manual}>Manual</span>}
    </div>
  );
}

function Score({ score, level }: { score: number; level: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    enter(el.current, { opacity: 0, filter: "blur(3px)" }, { duration: 260, easing: EASE });
    enter(fill.current, { transform: "scaleX(0)" }, { delay: 30 });
  }, []);
  return (
    <span ref={el} className={styles.score} data-level={level}>
      <span className={styles.meter} aria-hidden="true">
        <span ref={fill} style={{ transform: `scaleX(${score})` }} />
      </span>
      <Roll value={Math.round(score * 100)} />%
    </span>
  );
}
