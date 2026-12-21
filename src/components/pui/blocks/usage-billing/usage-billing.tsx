"use client";

import "../../lib/pui-foundation.css";
import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Button } from "../../button/button";
import { AnimatedCounter } from "../../lib/animated-counter";
import { AlertTriangleIcon, CheckIcon } from "../../lib/icons";
import { formatMoney } from "../../lib/money";
import { useControllable } from "../../lib/use-controllable";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { TextMorph } from "../../text-morph/text-morph";
import { AlertsEditor } from "./alerts";
import { meterView, offerLead, offerPerks, pace, periodDate, spendModel } from "./billing-math";
import { MailIcon, SlackIcon } from "./icons";
import { InvoiceTable } from "./invoices";
import { MeterList } from "./meters";
import type { BillingPeriod, Invoice, Meter, PaymentMethod, Plan, SpendAlert } from "./model";
import { EASE } from "./motion";
import { SpendChart } from "./spend-chart";
import { UpgradeSheet } from "./upgrade-sheet";
import styles from "./usage-billing.module.css";

export type { BillingPeriod, Invoice, InvoiceStatus, Meter, MeterUnit, PaymentMethod, Plan, SpendAlert } from "./model";

interface UsageBillingDataProps {
  /** The current billing period and which day it is. */
  period: BillingPeriod;
  /** Usage charges per day so far. Its length is the number of days elapsed. */
  daily: number[];
  /** Monthly budget drawn on the chart. */
  budget: number;
  /** Metered resources: id, name, unit, used, limit, and an overage price label. */
  meters: Meter[];
  /** The current plan: name, monthly price, limits keyed by meter id, and perks. */
  plan: Plan;
  /** Spend alerts. Controlled with `onAlertsChange`; leave it out to let the block keep them. */
  alerts?: SpendAlert[];
  /** Starting alerts when `alerts` is not set. */
  defaultAlerts?: SpendAlert[];
  /** Called whenever alerts are added, edited, re-sorted, or removed, with the whole list. */
  onAlertsChange?: (alerts: SpendAlert[]) => void;
  /** Past invoices with number, period, issue date, amount, and status. */
  invoices: Invoice[];
  /** Card shown on the plan card, the invoices header, and the confirm sheet. */
  payment: PaymentMethod;
  /** Fetches an invoice PDF. The row's button spins until the promise settles and shows a check when it fulfills. Without it rows have no download button. */
  onDownloadInvoice?: (invoice: Invoice) => Promise<void> | void;
  /** ISO currency code for every amount. */
  currency?: string;
  className?: string;
}

/** The upgrade offer and the handler that runs it come together, or not at all. */
type UpgradeOfferProps =
  | {
      /** The plan offered in the upgrade card. */
      upgrade: Plan;
      /** Runs the upgrade from the confirm sheet. Resolve once the plan has changed (then pass the new `plan`); reject to show a declined message. */
      onUpgrade: (plan: Plan) => Promise<void> | void;
    }
  | { upgrade?: null; onUpgrade?: undefined };

export type UsageBillingProps = UsageBillingDataProps & UpgradeOfferProps;

/** Every digit of a figure as zero, so the spend counter can roll up from it on mount. */
const zeroed = (text: string) => text.replace(/\d/g, "0");

/**
 * A usage based billing dashboard: spend so far with a projected line and live alert rules on the chart,
 * per meter usage against limits with warning states, a spend alerts editor, invoice history with
 * downloads, and a plan card that grows into an upgrade confirm sheet. The app runs the upgrade and the
 * downloads; the block shows their progress and the plan it is given.
 */
export function UsageBilling({
  period,
  daily,
  budget,
  meters,
  plan: currentPlan,
  upgrade,
  alerts: alertsProp,
  defaultAlerts = [],
  onAlertsChange,
  invoices,
  payment,
  onUpgrade,
  onDownloadInvoice,
  currency = "USD",
  className,
}: UsageBillingProps) {
  const reduced = useReducedMotion();
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const offer = useRef<HTMLDivElement>(null);
  const [alerts, changeAlerts] = useControllable(alertsProp, defaultAlerts, onAlertsChange);
  // While the sheet is open the card keeps the plans it opened with, so the new plan lands as the sheet folds back.
  const [sheet, setSheet] = useState<{ plan: Plan; upgrade: Plan } | null>(null);
  const [upgradedTo, setUpgradedTo] = useState<string | null>(null);
  const [live, setLive] = useState("");
  const spendPanel = useRef<HTMLElement>(null);
  const [compact, setCompact] = useState(false);

  // Measure the space inside the spend card, including when it shares a row with the plan.
  useLayoutEffect(() => {
    const el = spendPanel.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setCompact(entry.contentRect.width < 28 * parseFloat(getComputedStyle(el).fontSize));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const sheetOpen = sheet !== null;
  const plan = sheet?.plan ?? currentPlan;
  const offerPlan = sheet?.upgrade ?? (upgrade && upgrade.id !== currentPlan.id ? upgrade : null);
  const model = useMemo(() => spendModel(daily, period), [daily, period]);
  const views = meters.map((m) => meterView(m, plan.limits[m.id] ?? m.limit, period));
  const status = pace(model, period, alerts, currency);
  const ids = { spend: `${uid}-spend`, plan: `${uid}-plan`, meters: `${uid}-meters`, alerts: `${uid}-alerts` };

  const closeSheet = (didUpgrade: boolean) => {
    if (didUpgrade && sheet) setUpgradedTo(sheet.upgrade.id);
    setSheet(null);
    returnFocus.current = true;
  };

  // Focus goes back to the plan card once it is visible again, not while the sheet still hides it.
  const returnFocus = useRef(false);
  useLayoutEffect(() => {
    if (sheetOpen || !returnFocus.current) return;
    returnFocus.current = false;
    card.current?.focus({ preventScroll: true });
  }, [sheetOpen]);

  // The offer area cross-fades when the offer changes, as when the upgrade lands.
  const firstOffer = useRef(true);
  const offerId = offerPlan?.id ?? null;
  useLayoutEffect(() => {
    if (firstOffer.current) {
      firstOffer.current = false;
      return;
    }
    offer.current?.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: reduced ? 160 : 320, easing: EASE });
  }, [offerId]);

  const spent = formatMoney(model.spent, currency, 2);
  const renews = periodDate(period, period.days + 1);

  return (
    <div ref={root} className={[styles.root, className].filter(Boolean).join(" ")}>
      <header className={styles.header}>
        <h2>Usage and billing</h2>
        <p>
          {periodDate(period, 1)} to {periodDate(period, period.days)} · day {period.today} of {period.days}
        </p>
      </header>

      <div className={styles.grid}>
        <section ref={spendPanel} className={styles.panel} aria-labelledby={ids.spend}>
          <div className={styles.spendHead}>
            <div className={styles.stat}>
              <h3 id={ids.spend}>Spend so far</h3>
              <span className={styles.big}>
                <AnimatedCounter value={spent} initial={zeroed(spent)} reduced={reduced} />
              </span>
            </div>
            <dl className={styles.substats}>
              <div>
                <dt>Projected</dt>
                <dd>{formatMoney(model.projected, currency, 2)}</dd>
              </div>
              <div>
                <dt>Budget</dt>
                <dd>{formatMoney(budget, currency, 2)}</dd>
              </div>
            </dl>
          </div>
          <SpendChart period={period} daily={daily} model={model} budget={budget} alerts={alerts} currency={currency} reduced={reduced} />
          <PaceLine tone={status.tone} text={status.text} compact={compact} reduced={reduced} />
        </section>

        <section ref={card} className={`${styles.panel} ${styles.plan}`} tabIndex={-1} aria-labelledby={ids.plan} data-flying={sheetOpen || undefined}>
          <div className={styles.planNow}>
            <h3 id={ids.plan}>Plan</h3>
            <p className={styles.planName}>
              <span>
                <TextMorph>{plan.name}</TextMorph>
              </span>
              <span className={styles.planPrice}>
                <span>
                  <TextMorph>{`${formatMoney(plan.price, currency, 0)} a month`}</TextMorph>
                </span>
              </span>
            </p>
            <p className={styles.muted}>
              Renews {renews} · {payment.brand} ending {payment.last4}
            </p>
          </div>
          <div ref={offer} className={styles.offer}>
            {offerPlan ? (
              <>
                <p className={styles.offerLead}>{offerLead(views, offerPlan)}</p>
                <Perks items={offerPerks(meters, plan.limits, offerPlan)} />
                {onUpgrade && (
                  <Button variant="primary" size="sm" className={styles.offerButton} onClick={() => setSheet({ plan, upgrade: offerPlan })}>
                    {`Upgrade to ${offerPlan.name}`}
                  </Button>
                )}
              </>
            ) : (
              <>
                {upgradedTo === plan.id && <p className={styles.offerLead}>Every limit is raised for the rest of {period.label}.</p>}
                <Perks items={plan.perks} />
              </>
            )}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby={ids.meters}>
          <div className={styles.panelHead}>
            <h3 id={ids.meters}>Usage</h3>
            <span className={styles.muted}>Resets {renews}</span>
          </div>
          <MeterList views={views} reduced={reduced} />
        </section>

        <section className={styles.panel} aria-labelledby={ids.alerts}>
          <div className={styles.panelHead}>
            <h3 id={ids.alerts}>Spend alerts</h3>
            <span className={styles.legend} aria-hidden="true">
              <MailIcon size={12} />
              Email
              <SlackIcon size={11} className={styles.slackMark} />
              Slack
            </span>
          </div>
          <AlertsEditor
            alerts={alerts}
            onChange={changeAlerts}
            model={model}
            period={period}
            budget={budget}
            currency={currency}
            reduced={reduced}
            announce={setLive}
          />
        </section>

        <InvoiceTable invoices={invoices} payment={payment} currency={currency} onDownload={onDownloadInvoice} />
      </div>

      {sheet && onUpgrade && (
        <UpgradeSheet
          root={root}
          card={card}
          plan={sheet.plan}
          upgrade={sheet.upgrade}
          meters={meters}
          period={period}
          payment={payment}
          currency={currency}
          reduced={reduced}
          onUpgrade={onUpgrade}
          announce={setLive}
          onClosed={closeSheet}
        />
      )}

      <p className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </p>
    </div>
  );
}

/**
 * The pace line morphs letter by letter on wide cards. On narrow cards, it is plain text
 * that fades between messages instead.
 */
function PaceLine({ tone, text, compact, reduced }: { tone: "ok" | "warning"; text: string; compact: boolean; reduced: boolean }) {
  const plain = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    plain.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduced ? 120 : 220, easing: EASE });
  }, [text, reduced]);

  return (
    <p className={styles.pace} data-tone={tone}>
      {tone === "warning" && <AlertTriangleIcon size={14} />}
      {compact ? (
        <span className={styles.paceText}>
          <span ref={plain}>{text}</span>
        </span>
      ) : (
        <span>
          <TextMorph>{text}</TextMorph>
        </span>
      )}
    </p>
  );
}

function Perks({ items }: { items: string[] }) {
  return (
    <ul className={styles.perks}>
      {items.map((p) => (
        <li key={p}>
          <CheckIcon size={14} />
          {p}
        </li>
      ))}
    </ul>
  );
}
