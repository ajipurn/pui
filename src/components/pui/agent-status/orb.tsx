import type { ReactNode } from "react";
import type { Glyph } from "./model";
import { useCrossfade } from "../lib/swap";
import type { AgentRunStatus } from "./types";
import styles from "./agent-status.module.css";

function GlyphContent({ glyph, mark }: { glyph: Glyph; mark: ReactNode }) {
  switch (glyph) {
    case "mark":
      return mark;
    case "check":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M5.5 12.5l4.25 4.25L18.5 7.75"
            pathLength="1"
            strokeDashoffset="0"
            strokeDasharray="1 1"
          />
        </svg>
      );
    case "cross":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M7.5 7.5l9 9M16.5 7.5l-9 9"
            pathLength="1"
            strokeDashoffset="0"
            strokeDasharray="1 1"
          />
        </svg>
      );
    case "stop":
      return <span className={styles.stopGlyph} />;
  }
}

/**
 * The agent's mark in a thin live ring. The ring spins a short arc while working and freezes when paused; an
 * accent dot pings once when input is needed; at the end the ring closes while the mark morphs into a drawn check
 * or cross, or a stop square.
 */
export function Orb({
  state,
  glyph,
  mark,
  reduced,
}: {
  state: AgentRunStatus;
  glyph: Glyph;
  mark: ReactNode;
  reduced: boolean;
}) {
  const glyphs = useCrossfade(glyph, glyph, reduced);
  const dot = useCrossfade(
    state === "needs-input" ? "dot" : "none",
    state === "needs-input",
    reduced,
  );
  const closed = glyph === "check" || glyph === "cross";
  return (
    <span className={styles.orb} data-state={state} aria-hidden="true">
      <svg className={styles.ring} viewBox="0 0 24 24" fill="none">
        <circle className={styles.track} cx="12" cy="12" r="10.75" />
        <g className={styles.spinner}>
          <circle
            className={styles.arc}
            cx="12"
            cy="12"
            r="10.75"
            pathLength="100"
            strokeDasharray="24 76"
          />
        </g>
        <circle
          className={styles.closed}
          data-on={closed || undefined}
          data-tone={glyph}
          cx="12"
          cy="12"
          r="10.75"
          pathLength="1"
          strokeDasharray="1 1"
        />
      </svg>
      {glyphs.layers.map((g) => (
        <span
          key={g.id}
          className={styles.glyph}
          data-glyph={g.key}
          data-phase={g.phase}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget && g.phase === "exit")
              glyphs.drop(g.id);
          }}
        >
          <GlyphContent glyph={g.key as Glyph} mark={mark} />
        </span>
      ))}
      {dot.layers
        .filter((d) => d.value)
        .map((d) => (
          <span
            key={d.id}
            className={styles.dot}
            data-phase={d.phase}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget && d.phase === "exit")
                dot.drop(d.id);
            }}
          />
        ))}
    </span>
  );
}
