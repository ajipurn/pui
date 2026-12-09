import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import type { BillingPeriod, Meter, PaymentMethod, Plan } from "./billing-data";
import { money, prorate, quantity } from "./billing-math";
import { Button } from "./button";
import { ArrowRightIcon, CloseIcon } from "./icons";
import { EASE, Spring, Ticker } from "./motion";
import styles from "./usage-billing.module.css";

type SheetStep = "review" | "paying" | "declined" | "done";

const WIDTH = 440;
const MARGIN = 12;
const SIMULATED_PAY_MS = 1150;
const DONE_HOLD_MS = 1100;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** One element's position and size on four springs; `onRest` runs once they settle. */
interface Flight {
  x: Spring;
  y: Spring;
  w: Spring;
  h: Spring;
  ticker: Ticker;
  onRest: (() => void) | null;
}

interface UpgradeSheetProps {
  root: RefObject<HTMLDivElement | null>;
  card: RefObject<HTMLElement | null>;
  plan: Plan;
  upgrade: Plan;
  meters: Meter[];
  period: BillingPeriod;
  payment: PaymentMethod;
  currency: string;
  reduced: boolean;
  onUpgrade?: (plan: Plan) => Promise<void> | void;
  announce: (message: string) => void;
  /** The sheet has folded back into the card; `upgraded` says whether the plan changed. */
  onClosed: (upgraded: boolean) => void;
}

/** The bottom edge of sticky or fixed page chrome over the top of the viewport, so the sheet lands clear of it. */
function chromeBottom(x: number) {
  let bottom = 0;
  for (const el of document.elementsFromPoint(x, 1)) {
    for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) {
      const pos = getComputedStyle(n).position;
      if (pos === "fixed" || pos === "sticky") {
        const r = n.getBoundingClientRect();
        if (r.top <= 1) bottom = Math.max(bottom, r.bottom);
        break;
      }
    }
  }
  return bottom;
}

const rectIn = (el: Element, root: DOMRect): Rect => {
  const r = el.getBoundingClientRect();
  return { x: r.left - root.left, y: r.top - root.top, w: r.width, h: r.height };
};

/**
 * The plan card grows into this confirm sheet on one spring (position and size of one element) and folds
 * back into the card when it closes or once the upgrade lands. The sheet is a modal dialog: it traps Tab,
 * focuses its heading, closes on Escape unless a payment is running, and says that the preview takes no payment.
 */
export function UpgradeSheet(props: UpgradeSheetProps) {
  const { root, card, plan, upgrade, meters, period, payment, currency, reduced, onUpgrade, announce } = props;
  const headingId = useId();
  const [step, setStep] = useState<SheetStep>("review");
  const sheet = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const closing = useRef(false);
  const latest = useRef(props);
  latest.current = props;
  const bill = prorate(plan, upgrade, period);
  const busy = step === "paying";

  const springs = useRef<Flight | null>(null);
  if (!springs.current) {
    const s: Flight = {
      x: new Spring(0, 0.05),
      y: new Spring(0, 0.05),
      w: new Spring(0, 0.05),
      h: new Spring(0, 0.05),
      onRest: null,
      ticker: new Ticker((dt): boolean => {
        for (const k of ["x", "y", "w", "h"] as const) s[k].step(dt);
        write();
        const resting = s.x.resting && s.y.resting && s.w.resting && s.h.resting;
        if (resting && s.onRest) {
          const fn = s.onRest;
          s.onRest = null;
          fn();
        }
        return !resting;
      }),
    };
    springs.current = s;
  }
  const write = () => {
    const s = springs.current!;
    const el = sheet.current;
    if (!el) return;
    el.style.width = `${s.w.x}px`;
    el.style.height = `${s.h.x}px`;
    el.style.transform = `translateX(${s.x.x}px) translateY(${s.y.x}px)`;
  };

  /** Where the sheet lands: centred in the block, a little above the card, clear of sticky chrome. */
  const target = (): Rect => {
    const r = root.current!.getBoundingClientRect();
    const c = card.current!.getBoundingClientRect();
    const w = Math.min(WIDTH, r.width - MARGIN * 2);
    // The content is laid out at the landing width; the sheet takes its size and clips the border's 2px.
    content.current!.style.width = `${w}px`;
    const h = content.current!.offsetHeight;
    const minTop = chromeBottom(r.left + r.width / 2) + 24 - r.top;
    return { x: (r.width - w) / 2, y: Math.max(c.top - r.top - 24, minTop), w, h };
  };

  const fly = (to: Rect, onRest?: () => void) => {
    const s = springs.current!;
    s.x.target = to.x;
    s.y.target = to.y;
    s.w.target = to.w;
    s.h.target = to.h;
    s.onRest = onRest ?? null;
    if (latest.current.reduced) {
      for (const k of ["x", "y", "w", "h"] as const) s[k].snap();
      write();
      s.onRest = null;
      onRest?.();
      return;
    }
    s.ticker.kick();
  };

  // Open, once per mount: start on the card's rect and spring to the sheet's.
  useLayoutEffect(() => {
    const s = springs.current!;
    const from = rectIn(card.current!, root.current!.getBoundingClientRect());
    const to = target();
    if (reduced) {
      for (const [k, v] of Object.entries(to) as [keyof Rect, number][]) s[k].snap(v);
      write();
      sheet.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: EASE });
    } else {
      for (const [k, v] of Object.entries(from) as [keyof Rect, number][]) s[k].snap(v);
      write();
      fly(to);
      content.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 70, easing: EASE, fill: "backwards" });
    }
    scrim.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduced ? 160 : 220, easing: "ease-out" });
    heading.current?.focus({ preventScroll: true });
    return () => s.ticker.stop();
  }, []);

  /** Fold back into the card, fade out on landing, then hand back to the block. */
  const close = (upgraded: boolean) => {
    if (closing.current) return;
    closing.current = true;
    const r = root.current!.getBoundingClientRect();
    const to = rectIn(card.current!, r);
    const { reduced } = latest.current;
    const fade = reduced ? 140 : 200;
    scrim.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fade, easing: "ease-out", fill: "forwards" });
    if (reduced) {
      const out = sheet.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fade, easing: EASE, fill: "forwards" });
      if (out) out.onfinish = () => latest.current.onClosed(upgraded);
      return;
    }
    content.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: EASE, fill: "forwards" });
    let landed = false;
    const land = () => {
      if (landed) return;
      landed = true;
      const out = sheet.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "linear", fill: "forwards" });
      if (out) out.onfinish = () => latest.current.onClosed(upgraded);
    };
    // The fade starts as the sheet nears the card, not after the spring's long tail.
    window.setTimeout(land, 300);
    fly(to, land);
  };

  // A new step changes the content's height; the sheet springs to it.
  useLayoutEffect(() => {
    if (closing.current || !content.current) return;
    const s = springs.current!;
    const h = content.current.offsetHeight;
    if (Math.abs(h - s.h.target) < 0.5) return;
    fly({ x: s.x.target, y: s.y.target, w: s.w.target, h });
  }, [step]);

  // Success holds for a moment, then the sheet folds back and the plan switches as it lands.
  useEffect(() => {
    if (step !== "done") return;
    heading.current?.focus({ preventScroll: true });
    const id = window.setTimeout(() => close(true), DONE_HOLD_MS);
    return () => window.clearTimeout(id);
  }, [step]);

  const pay = async () => {
    if (busy) return;
    setStep("paying");
    announce(`Upgrading to ${upgrade.name}`);
    try {
      if (onUpgrade) await onUpgrade(upgrade);
      else await new Promise((r) => window.setTimeout(r, SIMULATED_PAY_MS));
      setStep("done");
      announce(`You are on ${upgrade.name}. New limits apply right away.`);
    } catch {
      setStep("declined");
      announce("The payment was declined. Nothing was charged.");
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (!busy && step !== "done") close(false);
      return;
    }
    if (e.key !== "Tab") return;
    const items = [...sheet.current!.querySelectorAll<HTMLElement>("button:not(:disabled)")];
    if (!items.length) {
      e.preventDefault();
      return;
    }
    const i = items.indexOf(document.activeElement as HTMLElement);
    const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
    e.preventDefault();
    items[next].focus();
  };

  return (
    <>
      <div ref={scrim} className={styles.scrim} onClick={() => !busy && step !== "done" && close(false)} aria-hidden="true" />
      <div ref={sheet} className={styles.sheet} role="dialog" aria-modal="true" aria-labelledby={headingId} onKeyDown={onKeyDown}>
        <div ref={content} className={styles.sheetContent}>
          {step === "done" ? (
            <div className={styles.sheetDone} key="done">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} className={styles.doneCheck} />
              </svg>
              <h3 id={headingId} ref={heading} tabIndex={-1}>
                You are on {upgrade.name}
              </h3>
              <p>New limits apply right away.</p>
            </div>
          ) : (
            <div key="review">
              <div className={styles.sheetHead}>
                <h3 id={headingId} ref={heading} tabIndex={-1}>
                  Upgrade to {upgrade.name}
                </h3>
                <button type="button" className={styles.iconButton} aria-label="Close" disabled={busy} onClick={() => close(false)}>
                  <CloseIcon size={16} />
                </button>
              </div>
              <table className={styles.limits}>
                <caption className={styles.srOnly}>Limits before and after the upgrade</caption>
                <tbody>
                  {meters.map((m) => (
                    <tr key={m.id}>
                      <th scope="row">{m.name}</th>
                      <td>{quantity(plan.limits[m.id] ?? m.limit, m.unit)}</td>
                      <td aria-hidden="true">
                        <ArrowRightIcon />
                      </td>
                      <td>
                        <strong>{quantity(upgrade.limits[m.id] ?? m.limit, m.unit)}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <dl className={styles.charges}>
                <div>
                  <dt>
                    {upgrade.name}, {bill.daysLeft} days
                  </dt>
                  <dd>{money(bill.charge, currency)}</dd>
                </div>
                <div>
                  <dt>Unused {plan.name} time</dt>
                  <dd>−{money(bill.credit, currency)}</dd>
                </div>
                <div className={styles.due}>
                  <dt>Due today</dt>
                  <dd>{money(bill.due, currency)}</dd>
                </div>
              </dl>
              <p className={styles.sheetNote}>
                Then {money(upgrade.price, currency)} a month. Charged to {payment.brand} ending {payment.last4}.
              </p>
              {step === "declined" && (
                <p className={styles.declined}>The payment was declined. Nothing was charged.</p>
              )}
              <div className={styles.sheetActions}>
                <Button variant="ghost" label="Cancel" labelKey="cancel" reduced={reduced} disabled={busy} onClick={() => close(false)} />
                <Button
                  variant="primary"
                  label={busy ? "Upgrading" : `Pay ${money(bill.due, currency)}`}
                  labelKey={busy ? "busy" : "pay"}
                  loading={busy}
                  aria-disabled={busy || undefined}
                  reduced={reduced}
                  onClick={pay}
                />
              </div>
              {!onUpgrade && <p className={styles.simulated}>Preview only. No payment is taken.</p>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
