import { ExactSpring, Ticker } from "../lib/spring";
import { EASE_FADE, EASE_KICK, EASE_OUT, EASE_PRESS, settle } from "./motion";

/**
 * Per-frame motion of the button, written straight to the DOM: the width spring, the label layers, the press
 * scale and the success kick. Every animation is timed from the moment it was asked for, sampled at frame time.
 */

interface Layer {
  el: HTMLElement;
  enter: boolean;
  /** Initial y offset when entering, final y offset when exiting. */
  offset: number;
  reduced: boolean;
  born: number;
  done?: () => void;
}

const ENTER_MS = 200;
const EXIT_MS = 150;
const FADE_MS = 100;
const LABEL_OMEGA = 25.5;
const KICK_UP_MS = 130;
const KICK_DOWN_MS = 330;
const KICK_SCALE = 1.07;
export const PRESS_SCALE = 0.96;

const round = (v: number) => Math.round(v * 1000) / 1000;

export class ButtonMotion {
  private width = new ExactSpring(0, { stiffness: 325, damping: 36.5 });
  private sized = false;
  private widthClock = 0;
  private layers = new Set<Layer>();
  private kick: number | null = null;
  private press = { from: 1, to: 1, start: 0, ms: 0, ease: EASE_OUT, value: 1, active: false };
  private ticker = new Ticker((_, now) => this.frame(now));

  private readonly buttonRef: { current: HTMLButtonElement | null };
  private readonly popRef: { current: HTMLElement | null };
  constructor(
    buttonRef: { current: HTMLButtonElement | null },
    popRef: { current: HTMLElement | null },
  ) {
    this.buttonRef = buttonRef;
    this.popRef = popRef;
  }

  get button() {
    return this.buttonRef.current;
  }

  setWidth(px: number, instant: boolean) {
    if (!this.sized || instant) {
      this.sized = true;
      this.width.snap(px);
      this.writeWidth();
      return;
    }
    if (px === this.width.target) return;
    this.width.set(px);
    this.widthClock = performance.now();
    this.wake();
  }

  enter(el: HTMLElement, offset: number, reduced: boolean) {
    this.layers.add({ el, enter: true, offset, reduced, born: performance.now() });
    el.style.opacity = "0";
    el.style.filter = reduced ? "none" : "blur(2px)";
    el.style.transform = reduced ? "none" : `translateY(${offset}px)`;
    this.wake();
  }

  /** Pins the layer where it sat and fades it out; `done` runs when it can leave the DOM. */
  exit(el: HTMLElement, offset: number, reduced: boolean, done: () => void) {
    for (const l of this.layers) if (l.el === el) this.layers.delete(l);
    const button = this.button;
    if (button) {
      el.style.position = "absolute";
      el.style.left = `${(button.clientWidth - el.offsetWidth) / 2}px`;
      el.style.top = `${(button.clientHeight - el.offsetHeight) / 2}px`;
    }
    this.layers.add({ el, enter: false, offset, reduced, born: performance.now(), done });
    this.wake();
  }

  kickOff() {
    this.kick = performance.now();
    this.wake();
  }

  pressIn(reduced: boolean) {
    if (reduced) return;
    this.tweenPress(PRESS_SCALE, 130, EASE_PRESS);
  }

  pressOut() {
    if (this.press.to === 1 && !this.press.active) return;
    this.tweenPress(1, 110, EASE_OUT);
  }

  dispose() {
    this.ticker.stop();
  }

  private tweenPress(to: number, ms: number, ease: (t: number) => number) {
    Object.assign(this.press, { from: this.press.value, to, start: performance.now(), ms, ease, active: true });
    this.wake();
  }

  private wake() {
    this.ticker.kick();
  }

  private writeWidth() {
    if (this.button) this.button.style.width = `${round(this.width.x)}px`;
  }

  private frame(now: number) {
    let busy = false;

    if (this.width.x !== this.width.target) {
      this.width.step(Math.max(0, now - this.widthClock) / 1000);
      this.widthClock = Math.max(now, this.widthClock);
      this.writeWidth();
      busy = this.width.x !== this.width.target;
    }

    for (const l of this.layers) {
      const t = Math.max(0, now - l.born);
      const s = l.el.style;
      if (l.reduced) {
        const p = EASE_FADE(t / FADE_MS);
        s.opacity = String(round(l.enter ? p : 1 - p));
        s.filter = "blur(0px)";
        if (t >= FADE_MS) this.finish(l);
        continue;
      }
      if (l.enter) {
        const p = EASE_OUT(t / ENTER_MS);
        const y = settle(l.offset, LABEL_OMEGA, t / 1000);
        s.opacity = String(round(p));
        s.filter = `blur(${round(2 * (1 - p))}px)`;
        const resting = Math.abs(y) < 5e-4 && t >= ENTER_MS;
        s.transform = resting ? "none" : `translateY(${y}px)`;
        if (resting) this.finish(l);
      } else {
        const p = EASE_OUT(t / EXIT_MS);
        s.opacity = String(round(1 - p));
        s.filter = `blur(${round(2 * p)}px)`;
        s.transform = `translateY(${l.offset * p}px)`;
        if (t >= EXIT_MS) this.finish(l);
      }
    }
    busy ||= this.layers.size > 0;

    const pop = this.popRef.current;
    if (this.kick !== null && pop) {
      const t = Math.max(0, now - this.kick);
      let scale: number;
      if (t < KICK_UP_MS) scale = 1 + (KICK_SCALE - 1) * EASE_KICK(t / KICK_UP_MS);
      else scale = KICK_SCALE - (KICK_SCALE - 1) * EASE_KICK((t - KICK_UP_MS) / KICK_DOWN_MS);
      if (t >= KICK_UP_MS + KICK_DOWN_MS) {
        pop.style.transform = "none";
        this.kick = null;
      } else {
        pop.style.transform = `scale(${Math.round(scale * 1e5) / 1e5})`;
        busy = true;
      }
    }

    const pr = this.press;
    if (pr.active && this.button) {
      const t = Math.max(0, now - pr.start) / pr.ms;
      pr.value = pr.from + (pr.to - pr.from) * pr.ease(t);
      if (t >= 1) {
        pr.value = pr.to;
        pr.active = false;
      }
      this.button.style.transform = pr.value === 1 ? "none" : `scale(${round(pr.value)})`;
      busy ||= pr.active;
    }

    return busy;
  }

  private finish(l: Layer) {
    this.layers.delete(l);
    l.done?.();
  }
}
