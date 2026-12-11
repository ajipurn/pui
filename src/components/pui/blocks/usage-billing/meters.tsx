import { useLayoutEffect, useRef } from "react";
import { AlertTriangleIcon } from "../../lib/icons";
import { Spring, Ticker } from "../../lib/spring";
import type { MeterView } from "./billing-math";
import { TextMorph } from "../../text-morph/text-morph";
import { OMEGA } from "./motion";
import styles from "./usage-billing.module.css";

const STAGGER = 0.06;

interface Bar {
  used: Spring;
  ahead: Spring;
  wait: number;
}

const scale = (v: number) => (v >= 1 ? "none" : `scaleX(${+v.toFixed(4)})`);

/**
 * Each meter's bar shows what is used and, fainter, where the period's projection lands. Bars fill with a
 * short stagger on mount and glide when a limit changes, so an upgrade shrinks them in place.
 */
export function MeterList({ views, reduced }: { views: MeterView[]; reduced: boolean }) {
  const nodes = useRef(new Map<string, { used: HTMLSpanElement | null; ahead: HTMLSpanElement | null }>());
  const bars = useRef(new Map<string, Bar>());
  const ticker = useRef<Ticker | null>(null);
  if (!ticker.current) {
    ticker.current = new Ticker((dt) => {
      let moving = false;
      for (const bar of bars.current.values()) {
        if (bar.wait > 0) {
          bar.wait -= dt;
          moving = true;
          continue;
        }
        bar.used.step(dt);
        bar.ahead.step(dt);
        moving ||= !bar.used.resting || !bar.ahead.resting;
      }
      write();
      return moving;
    });
  }
  const write = () => {
    for (const [id, bar] of bars.current) {
      const n = nodes.current.get(id);
      if (n?.used) n.used.style.transform = scale(Math.max(0, bar.used.x));
      if (n?.ahead) n.ahead.style.transform = scale(Math.max(0, bar.ahead.x));
    }
  };

  useLayoutEffect(() => {
    let kick = false;
    views.forEach((v, i) => {
      const used = Math.min(1, v.meter.used / v.limit);
      const ahead = Math.min(1, v.projected / v.limit);
      let bar = bars.current.get(v.meter.id);
      if (!bar) {
        // A new bar fills from empty, after the bars above it.
        bar = { used: new Spring(reduced ? used : 0, { omega: OMEGA, eps: 0.0005 }), ahead: new Spring(reduced ? ahead : 0, { omega: OMEGA, eps: 0.0005 }), wait: reduced ? 0 : i * STAGGER };
        bars.current.set(v.meter.id, bar);
      }
      bar.used.target = used;
      bar.ahead.target = ahead;
      if (reduced) {
        bar.used.snap();
        bar.ahead.snap();
      } else if (!bar.used.resting || !bar.ahead.resting) kick = true;
    });
    write();
    if (kick) ticker.current!.kick();
  });

  useLayoutEffect(() => () => ticker.current?.stop(), []);

  return (
    <ul className={styles.meterList}>
      {views.map((v) => (
        <li key={v.meter.id} className={styles.meter} data-tone={v.tone}>
          <div className={styles.meterHead}>
            <span className={styles.meterName}>
              {v.tone !== "ok" && <AlertTriangleIcon size={14} />}
              {v.meter.name}
            </span>
            <span className={styles.meterValue}>
              <strong>{v.usedLabel}</strong> of{" "}
              <span>
                <TextMorph>{v.limitLabel}</TextMorph>
              </span>
            </span>
          </div>
          <div
            className={styles.track}
            role="meter"
            aria-label={v.meter.name}
            aria-valuemin={0}
            aria-valuemax={v.limit}
            aria-valuenow={v.meter.used}
            aria-valuetext={v.valueText}
          >
            <span
              className={styles.ahead}
              ref={(n) => {
                const entry = nodes.current.get(v.meter.id) ?? { used: null, ahead: null };
                entry.ahead = n;
                nodes.current.set(v.meter.id, entry);
              }}
            />
            <span
              className={styles.used}
              ref={(n) => {
                const entry = nodes.current.get(v.meter.id) ?? { used: null, ahead: null };
                entry.used = n;
                nodes.current.set(v.meter.id, entry);
              }}
            />
          </div>
          <div className={styles.meterFoot}>
            <span className={styles.meterNote}>
              <span>
                <TextMorph>{v.note}</TextMorph>
              </span>
            </span>
            <span>{v.meter.overage}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
