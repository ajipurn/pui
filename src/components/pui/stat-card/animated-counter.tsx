// pui: the Metrics dashboard screen's odometer counter, private to stat-card. It reads reduced motion itself.
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./animated-counter.module.css";

/** One critically damped spring: ω = 17.5 rad/s settles in about 0.6 s without overshoot. */
const OMEGA = 17.5;
const K = OMEGA * OMEGA;
const C = 2 * OMEGA;
const DT = 1 / 240;

class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    private readonly eps: number,
  ) {
    this.target = x;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(dt: number) {
    for (let left = Math.min(dt, 0.064); left > 1e-9; left -= DT) {
      const h = Math.min(DT, left);
      this.v += (-K * (this.x - this.target) - C * this.v) * h;
      this.x += this.v * h;
    }
    if (this.resting) this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}

/** A requestAnimationFrame loop that runs while `frame` returns true. */
class Ticker {
  private raf = 0;
  private last = 0;
  constructor(private readonly frame: (dt: number) => boolean) {}
  kick() {
    if (this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.run);
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  private run = (now: number) => {
    const dt = Math.max(0, (now - this.last) / 1000);
    this.last = now;
    this.raf = 0;
    if (this.frame(dt)) this.raf = requestAnimationFrame(this.run);
  };
}

const REDUCE = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia === "function" && matchMedia(REDUCE).matches);
  useEffect(() => {
    const query = matchMedia(REDUCE);
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/** One place in the number: a digit column keyed by its place, or a fixed symbol. */
interface Part {
  key: string;
  digit: boolean;
  char: string;
}

const NUMBER = /^([^\d]*)(\d+)(?:\.(\d+))?(.*)$/;

function parse(text: string): Part[] {
  const m = NUMBER.exec(text);
  if (!m) return [{ key: "text", digit: false, char: text }];
  const [, prefix, int, frac = "", suffix] = m;
  const parts: Part[] = [];
  if (prefix) parts.push({ key: "prefix", digit: false, char: prefix });
  [...int].forEach((c, k) => parts.push({ key: `i${int.length - 1 - k}`, digit: true, char: c }));
  if (frac) parts.push({ key: "dot", digit: false, char: "." });
  [...frac].forEach((c, k) => parts.push({ key: `f${k}`, digit: true, char: c }));
  if (suffix) parts.push({ key: "suffix", digit: false, char: suffix });
  return parts;
}

const numeric = (text: string) => parseFloat(text.replace("−", "-").replace(/[^\d.-]/g, "")) || 0;

/** A column of the merged layout: where its digit rolls from and to, or that it enters or leaves. */
interface Column extends Part {
  from: number | null;
  to: number | null;
}

/** Union of both layouts, digits aligned on the decimal point; the new value's symbols win. */
function merge(from: string, to: string): Column[] {
  const a = parse(from);
  const b = parse(to);
  const digitOf = (parts: Part[], key: string) => {
    const p = parts.find((q) => q.key === key);
    return p ? +p.char : null;
  };
  const sym = (key: string) => b.find((p) => p.key === key) ?? a.find((p) => p.key === key);
  const places = (parts: Part[], prefix: string) => parts.filter((p) => p.key[0] === prefix).length;
  const ints = Math.max(places(a, "i"), places(b, "i"));
  const fracs = Math.max(places(a, "f"), places(b, "f"));
  const cols: Column[] = [];
  const pushSym = (key: string) => {
    const p = sym(key);
    if (p) cols.push({ ...p, from: null, to: null });
  };
  const pushDigit = (key: string) => {
    const from = digitOf(a, key);
    const to = digitOf(b, key);
    cols.push({ key, digit: true, char: String(to ?? from), from, to });
  };
  pushSym("text");
  pushSym("prefix");
  for (let k = ints - 1; k >= 0; k--) pushDigit(`i${k}`);
  if (fracs) pushSym("dot");
  for (let k = 0; k < fracs; k++) pushDigit(`f${k}`);
  pushSym("suffix");
  return cols;
}

const mod10 = (n: number) => String(((n % 10) + 10) % 10);

/**
 * A number whose digits roll like an odometer to the new value: each column turns through the
 * digits in between, upward when the value grows and downward when it shrinks. Reduced motion swaps at once.
 */
export function AnimatedCounter({ value: text }: { value: string }) {
  const reduced = useReducedMotion();
  // Spaces become no-break spaces so a suffix such as " pts" never wraps away from its number.
  const value = text.replace(/ /g, "\u00a0");
  const [from, setFrom] = useState(value);
  const columns = merge(from, value);
  const els = useRef(new Map<string, HTMLSpanElement>());
  const draw = useRef<() => void>(() => {});
  const settle = useRef<() => void>(() => {});
  const anim = useRef<{ p: Spring; ticker: Ticker } | null>(null);
  if (!anim.current) {
    const p = new Spring(1, 0.0005);
    const ticker = new Ticker((dt) => {
      p.step(dt);
      draw.current();
      if (!p.resting) return true;
      settle.current();
      return false;
    });
    anim.current = { p, ticker };
  }

  // Glyph text is written here, never by React, so a roll and a re-render cannot fight over it.
  draw.current = () => {
    const p = anim.current!.p.x;
    const up = numeric(value) >= numeric(from);
    for (const col of columns) {
      const el = els.current.get(col.key);
      if (!el || !col.digit) continue;
      const [sizer, a, b] = el.children as unknown as HTMLElement[];
      if (col.from === null || col.to === null) {
        // Entering or leaving: the column opens or closes while its digit stays put.
        const shown = col.from === null ? p : 1 - p;
        a.textContent = String(col.to ?? col.from);
        b.textContent = "";
        el.style.width = shown < 1 ? `${sizer.offsetWidth * shown}px` : "";
        el.style.opacity = shown < 1 ? String(shown * shown) : "";
        continue;
      }
      let end = col.to;
      if (up && end < col.from) end += 10;
      if (!up && end > col.from) end -= 10;
      const v = col.from + (end - col.from) * p;
      const lo = Math.floor(v + 1e-9);
      const f = Math.min(1, Math.max(0, v - lo));
      a.textContent = mod10(lo);
      b.textContent = f > 0 ? mod10(lo + 1) : "";
      if (f === 0) {
        a.style.cssText = b.style.cssText = "";
        continue;
      }
      a.style.cssText = `transform: translateY(${-f}em); opacity: ${1 - f}; filter: blur(${(2 * f).toFixed(2)}px)`;
      b.style.cssText = `transform: translateY(${1 - f}em); opacity: ${f}; filter: blur(${(2 * (1 - f)).toFixed(2)}px)`;
    }
  };
  // When the roll settles, the merged layout collapses to the new value.
  settle.current = () => {
    if (from !== value) setFrom(value);
  };

  useLayoutEffect(() => {
    const a = anim.current!;
    if (from === value) {
      a.ticker.stop();
      a.p.snap(1);
      draw.current();
      return;
    }
    if (reduced) {
      setFrom(value);
      return;
    }
    a.p.snap(0);
    a.p.target = 1;
    draw.current();
    a.ticker.kick();
  }, [from, value, reduced]);

  useLayoutEffect(() => () => anim.current?.ticker.stop(), []);

  return (
    <span className={styles.counter}>
      <span className={styles.srOnly}>{value}</span>
      <span className={styles.value} aria-hidden="true">
        {columns.map((col) =>
          col.digit ? (
            <span
              key={col.key}
              className={styles.column}
              ref={(el) => {
                if (el) els.current.set(col.key, el);
                else els.current.delete(col.key);
              }}
            >
              <span className={styles.sizer}>0</span>
              <span className={styles.glyph} />
              <span className={`${styles.glyph} ${styles.next}`} />
            </span>
          ) : (
            <span key={col.key} className={styles.symbol}>
              {col.char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
