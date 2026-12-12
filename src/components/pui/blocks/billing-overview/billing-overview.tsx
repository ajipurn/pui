import "../../lib/pui-foundation.css";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactElement, type RefObject } from "react";
import { Badge, type BadgeTone } from "../../badge/badge";
import { Button, IconButton } from "../../button/button";
import { Input } from "../../input/input";
import { AnimatedCounter } from "../../lib/animated-counter";
import { AlertTriangleIcon, CheckIcon, DownloadIcon } from "../../lib/icons";
import { Spring, Ticker } from "../../lib/spring";
import { useControllable } from "../../lib/use-controllable";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { SegmentedControl, type Segment } from "../../segmented-control/segmented-control";
import { TextMorph } from "../../text-morph/text-morph";
import { AlertCircleIcon, ClockIcon } from "./icons";
import {
  actionLabel,
  billedLabel,
  changeOf,
  confirmation,
  digits,
  formatCode,
  formatExpiry,
  formatNumber,
  longDate,
  meterView,
  moneyFormat,
  pricePerMonth,
  subscriptionNote,
  suggestedPlan,
  validateCard,
  yearlySaving,
  type BillingPeriod,
  type CardDraft,
  type CardErrors,
  type Invoice,
  type Money,
  type PaymentCard,
  type Plan,
  type PlanChange,
  type PlanQuote,
  type Recipient,
  type Subscription,
  type UsageMeter,
} from "./model";
import { GLIDE, useIndicator } from "./motion";
import { Digits, Fill, Presence, Reduced, Region, Swap } from "./parts";
import styles from "./billing-overview.module.css";

export type {
  BillingPeriod,
  CardDraft,
  Invoice,
  InvoiceStatus,
  PaymentCard,
  Plan,
  PlanChange,
  PlanQuote,
  Recipient,
  Subscription,
  UsageMeter,
} from "./model";

const PERIODS: Segment<BillingPeriod>[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

const EMPTY_DRAFT: CardDraft = { number: "", expiry: "", code: "" };

/** How long a download's check stays. */
const DOWNLOADED_MS = 2200;

/** Figures roll on the block's glide spring without blur, and a unit's leading space collapses ("100GB"), as the original's do. */
const COUNTER = { spring: GLIDE, blur: 0, spaces: "collapse" } as const;

const STATUS: Record<Invoice["status"], { tone: BadgeTone; label: string; icon: () => ReactElement }> = {
  paid: { tone: "success", label: "Paid", icon: () => <CheckIcon size={12} /> },
  failed: { tone: "danger", label: "Failed", icon: () => <AlertCircleIcon /> },
  due: { tone: "warning", label: "Due", icon: () => <ClockIcon /> },
};

/** A running call to the app, keyed "confirm", "save", "pay:<invoice>" or "download:<invoice>". */
type Jobs = Record<string, "busy" | "done">;

interface BillingOverviewDataProps {
  /** The workspace name: in the header and on the card face. */
  workspace: string;
  /** Every plan, from smallest to largest; a pick further down the list is an upgrade. */
  plans: Plan[];
  /** The current plan, billing period and renewal date. Pass the new one once a plan change has gone through. */
  subscription: Subscription;
  /** Usage meters against the current plan's allowance. */
  usage: UsageMeter[];
  /** The usage period, beside the usage heading: "Sep 14 – Oct 13". */
  usagePeriod?: string;
  /** The card on file. Pass the new one once `onSaveCard` has gone through. */
  card: PaymentCard;
  /** Invoices, newest first. A row whose id is new since the last render opens in. */
  invoices: Invoice[];
  /** Who receives the invoices, beside the invoices heading. */
  recipient?: Recipient;
  /** The billing period picked in the plan picker. Controlled with `onPeriodChange`. */
  period?: BillingPeriod;
  /** The picker's starting period when `period` is not set. Defaults to the subscription's. */
  defaultPeriod?: BillingPeriod;
  onPeriodChange?: (period: BillingPeriod) => void;
  /** Saves a new card. Pending until it settles: fulfilled shows "Card ending … saved"; rejected keeps the form as typed. Without it there is no Update button. */
  onSaveCard?: (card: CardDraft) => Promise<void> | void;
  /** Retries a failed invoice. Pending until it settles; pass the paid invoice back to clear the Pay now button. Without it failed invoices have no Pay now button. */
  onPayInvoice?: (invoice: Invoice) => Promise<void> | void;
  /** Fetches an invoice PDF. Pending until it settles, then a check for a moment. Without it the rows have no download button. */
  onDownloadInvoice?: (invoice: Invoice) => Promise<void> | void;
  /** ISO currency code for every price and amount. */
  currency?: string;
  className?: string;
}

/** The plan picker needs a price for every pick and a handler for the confirmed one, or neither. */
type PlanChangeProps =
  | {
      /** Prices a pick in the plan picker. Called as the reader moves between plans and periods, so answer from data you already have. */
      quote: (planId: string, period: BillingPeriod) => PlanQuote;
      /** Makes the confirmed change. Pending until it settles: fulfilled closes the picker with a notice (pass the new `subscription`); rejected keeps the picker open. */
      onChangePlan: (change: PlanChange) => Promise<void> | void;
    }
  | { quote?: undefined; onChangePlan?: undefined };

export type BillingOverviewProps = BillingOverviewDataProps & PlanChangeProps;

/**
 * A billing settings page: the plan card morphs into a picker with a monthly or yearly switch and a prorated
 * quote, usage meters fill when seen, the payment card edits in place and turns its digits when replaced, and
 * invoices can be downloaded or paid. The app prices and makes every change; the block shows its progress.
 */
export function BillingOverview({
  workspace,
  plans,
  subscription: sub,
  usage,
  usagePeriod,
  card,
  invoices,
  recipient,
  period: periodProp,
  defaultPeriod,
  onPeriodChange,
  quote,
  onChangePlan,
  onSaveCard,
  onPayInvoice,
  onDownloadInvoice,
  currency = "USD",
  className,
}: BillingOverviewProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const money = moneyFormat(currency);
  const [period, setPeriod] = useControllable(periodProp, defaultPeriod ?? sub.period, onPeriodChange);
  const [status, setStatus] = useState("");
  const [planView, setPlanView] = useState<"summary" | "picker">("summary");
  const [planNotice, setPlanNotice] = useState<string | null>(null);
  const [pick, setPick] = useState(() => suggestedPlan(plans, sub.planId));
  const [cardView, setCardView] = useState<"none" | "form" | "notice">("none");
  const [cardNotice, setCardNotice] = useState("");
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [errors, setErrors] = useState<CardErrors>({});
  const [jobs, setJobs] = useState<Jobs>({});

  const planButton = useRef<HTMLButtonElement>(null);
  const updateButton = useRef<HTMLButtonElement>(null);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);
  const inputs = useRef<Record<keyof CardDraft, HTMLInputElement | null>>({ number: null, expiry: null, code: null });
  const downloads = useRef(new Map<string, HTMLButtonElement>());

  // Focus moves after the commit that renders its target.
  const focusNext = useRef<(() => HTMLElement | null | undefined) | null>(null);
  useLayoutEffect(() => {
    const target = focusNext.current;
    if (!target) return;
    focusNext.current = null;
    target()?.focus({ preventScroll: true });
  });

  // Invoices the block has shown; one that arrives later opens its row.
  const known = useRef<Set<string> | null>(null);
  useLayoutEffect(() => {
    known.current = new Set(invoices.map((inv) => inv.id));
  });

  const alive = useRef(true);
  const timers = useRef(new Set<number>());
  useEffect(() => {
    alive.current = true;
    const pending = timers.current;
    return () => {
      alive.current = false;
      for (const t of pending) clearTimeout(t);
      pending.clear();
    };
  }, []);
  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  };
  const setJob = (key: string, state: "busy" | "done" | null) =>
    setJobs((cur) => {
      const next = { ...cur };
      if (state) next[key] = state;
      else delete next[key];
      return next;
    });

  /** Runs an app call under `key`: busy until it settles, then `done` on success; a failure clears the job and runs `failed`. */
  const running = useRef(new Set<string>());
  const run = async (key: string, call: () => Promise<void> | void, done: () => void, failed?: () => void) => {
    if (running.current.has(key)) return;
    running.current.add(key);
    setJob(key, "busy");
    try {
      await call();
      if (alive.current) done();
    } catch {
      if (alive.current) {
        setJob(key, null);
        failed?.();
      }
    } finally {
      running.current.delete(key);
    }
  };

  const plan = plans.find((p) => p.id === sub.planId) ?? plans[0];
  const picked = plans.find((p) => p.id === pick) ?? plan;
  const change = changeOf(plans, sub, picked.id, period);
  const q: PlanQuote | null =
    !quote || planView !== "picker" ? null : change === "none" ? { cents: 0, detail: "This is your current plan" } : quote(picked.id, period);
  const confirming = jobs.confirm === "busy";
  const saving = jobs.save === "busy";
  const top = plans.findIndex((p) => p.id === plan.id) === plans.length - 1;
  const yearlyOff = yearlySaving(plans);

  // ---- Plan ----

  const openPicker = () => {
    setPick(suggestedPlan(plans, sub.planId));
    setPlanNotice(null);
    setPlanView("picker");
    focusNext.current = () => radios.current.find((r) => r?.getAttribute("aria-checked") === "true");
  };

  const closePicker = () => {
    setPlanView("summary");
    focusNext.current = () => planButton.current;
  };

  const confirmPlan = () => {
    if (!onChangePlan || !q || confirming || change === "none") return;
    const confirmed: PlanChange = { plan: picked, period, quote: q };
    const kind = change;
    void run(
      "confirm",
      () => onChangePlan(confirmed),
      () => {
        const message = confirmation(kind, confirmed, card, money);
        setPlanNotice(message);
        setStatus(message);
        setPlanView("summary");
        setJob("confirm", null);
        focusNext.current = () => planButton.current;
      },
    );
  };

  const onPlanKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || planView !== "picker" || confirming) return;
    e.preventDefault();
    closePicker();
  };

  const onRadioKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const enabled = plans.filter((p) => !p.unavailable);
    const at = enabled.findIndex((p) => p.id === pick);
    const n = enabled.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (at + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (at - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    const target = enabled[next].id;
    setPick(target);
    radios.current[plans.findIndex((p) => p.id === target)]?.focus();
  };

  // ---- Card ----

  const openForm = () => {
    setDraft(EMPTY_DRAFT);
    setErrors({});
    setCardView("form");
    focusNext.current = () => inputs.current.number;
  };

  const cancelForm = () => {
    setCardView("none");
    focusNext.current = () => updateButton.current;
  };

  const edit = (key: keyof CardDraft, format: (s: string) => string) => (value: string) => {
    setDraft((d) => ({ ...d, [key]: format(value) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const saveCard = (e: FormEvent) => {
    e.preventDefault();
    if (!onSaveCard || saving) return;
    const found = validateCard(draft, new Date());
    setErrors(found);
    const first = (["number", "expiry", "code"] as const).find((k) => found[k]);
    if (first) {
      inputs.current[first]?.focus();
      return;
    }
    const typed = draft;
    void run(
      "save",
      () => onSaveCard(typed),
      () => {
        const message = `Card ending ${digits(typed.number).slice(-4)} saved. Renewals and retries now use it.`;
        setCardNotice(message);
        setStatus(message);
        setCardView("notice");
        setJob("save", null);
        focusNext.current = () => updateButton.current;
      },
      () => setStatus("The card was not saved."),
    );
  };

  const onCardKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || cardView !== "form" || saving) return;
    e.preventDefault();
    cancelForm();
  };

  // ---- Invoices ----

  const pay = (inv: Invoice) => {
    if (!onPayInvoice) return;
    const key = `pay:${inv.id}`;
    const last4 = card.last4;
    void run(
      key,
      () => onPayInvoice(inv),
      () => {
        setStatus(`${money.exact(inv.cents)} invoice from ${longDate(inv.date)} paid with card ending ${last4}.`);
        setJob(key, null);
        focusNext.current = () => downloads.current.get(inv.id);
      },
    );
  };

  const download = (inv: Invoice) => {
    if (!onDownloadInvoice) return;
    const key = `download:${inv.id}`;
    if (jobs[key]) return;
    void run(
      key,
      () => onDownloadInvoice(inv),
      () => {
        setStatus(`Invoice from ${longDate(inv.date)} downloaded.`);
        setJob(key, "done");
        later(DOWNLOADED_MS, () => setJob(key, null));
      },
    );
  };

  // ---- Views ----

  const summary = (
    <div className={styles.planSummary}>
      <div className={styles.planFacts}>
        <p>Renews {longDate(sub.renews)}</p>
        <span>{plan.limits}</span>
      </div>
      {onChangePlan && (
        <Button ref={planButton} size="sm" variant={top ? "secondary" : "primary"} onClick={openPicker}>
          {top ? "Change plan" : "Upgrade"}
        </Button>
      )}
      {planNotice && (
        <p className={styles.notice}>
          <CheckIcon size={14} />
          {planNotice}
        </p>
      )}
    </div>
  );

  const picker = q && (
    <div className={styles.picker}>
      <div className={styles.pickerHead}>
        <div>
          <h4 id={`${id}-picker`}>Change plan</h4>
          {yearlyOff > 0 && <p>Yearly billing saves {yearlyOff}%</p>}
        </div>
        <SegmentedControl
          label="Billing period"
          options={PERIODS}
          value={period}
          onValueChange={(value) => !confirming && setPeriod(value)}
        />
      </div>
      <PlanOptions
        labelledBy={`${id}-picker`}
        plans={plans}
        current={sub.planId}
        pick={pick}
        period={period}
        money={money}
        reduced={reduced}
        radios={radios}
        onPick={(planId) => !confirming && setPick(planId)}
        onKeyDown={onRadioKey}
      />
      <div className={styles.quote}>
        <div className={styles.quoteText} aria-live="polite">
          <Swap className={styles.quoteLabel} text={q.cents < 0 ? "Credit to next invoice" : "Due today"} />
          <span className={styles.quoteAmount}>
            <span className={styles.num}>
              <AnimatedCounter value={money.exact(Math.abs(q.cents))} reduced={reduced} {...COUNTER} />
            </span>
          </span>
          <Swap className={styles.quoteDetail} text={q.detail} />
        </div>
        <div className={styles.quoteActions}>
          <Button variant="ghost" size="sm" disabled={confirming} onClick={closePicker}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" loading={confirming} disabled={change === "none"} onClick={confirmPlan}>
            {actionLabel(change, picked, period)}
          </Button>
        </div>
      </div>
    </div>
  );

  const form = (
    <form className={styles.cardForm} noValidate aria-label="New card" onSubmit={saveCard}>
      <Input
        ref={(el) => {
          inputs.current.number = el;
        }}
        label="Card number"
        inputMode="numeric"
        autoComplete="cc-number"
        placeholder="1234 1234 1234 1234"
        value={draft.number}
        error={errors.number}
        onChange={(e) => edit("number", formatNumber)(e.target.value)}
      />
      <div className={styles.formRow}>
        <Input
          ref={(el) => {
            inputs.current.expiry = el;
          }}
          label="Expiry"
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="MM/YY"
          value={draft.expiry}
          error={errors.expiry}
          onChange={(e) => edit("expiry", formatExpiry)(e.target.value)}
        />
        <Input
          ref={(el) => {
            inputs.current.code = el;
          }}
          label="Security code"
          inputMode="numeric"
          autoComplete="cc-csc"
          placeholder="123"
          value={draft.code}
          error={errors.code}
          onChange={(e) => edit("code", formatCode)(e.target.value)}
        />
      </div>
      <div className={styles.formFoot}>
        <div className={styles.formActions}>
          <Button variant="ghost" size="sm" disabled={saving} onClick={cancelForm}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" type="submit" loading={saving}>
            Save card
          </Button>
        </div>
      </div>
    </form>
  );

  return (
    <Reduced.Provider value={reduced}>
      <section className={[styles.billing, className].filter(Boolean).join(" ")} aria-labelledby={`${id}-title`} data-part="billing">
        <header className={styles.header}>
          <h2 id={`${id}-title`}>Billing</h2>
          <p>{workspace} workspace</p>
        </header>
        <div className={styles.top}>
          <section className={styles.panel} aria-labelledby={`${id}-plan`} onKeyDown={onPlanKey}>
            <div className={styles.panelHead}>
              <h3 id={`${id}-plan`}>Current plan</h3>
              <Swap className={styles.panelNote} text={subscriptionNote(plan, sub.period, money)} />
            </div>
            <div className={styles.planLine}>
              <span className={styles.planName}>
                <TextMorph>{plan.name}</TextMorph>
              </span>
              <span className={styles.planPrice}>
                <span className={styles.num}>
                  <AnimatedCounter value={money.whole(pricePerMonth(plan, sub.period))} reduced={reduced} {...COUNTER} />
                </span>
                <span className={styles.per}>/ month</span>
              </span>
            </div>
            <Region view={planView}>{planView === "picker" && picker ? picker : summary}</Region>
          </section>
          <section className={styles.panel} aria-labelledby={`${id}-payment`} onKeyDown={onCardKey}>
            <div className={styles.panelHead}>
              <h3 id={`${id}-payment`}>Payment method</h3>
            </div>
            <div className={styles.cardRow}>
              <div className={styles.cardFace} aria-hidden="true">
                <span className={styles.cardTop}>
                  <span className={styles.chip} />
                  {card.label && <span>{card.label}</span>}
                </span>
                <span className={styles.cardBottom}>
                  <span className={styles.cardHolder}>{workspace}</span>
                  <span className={styles.cardNumber}>
                    <span>••••</span>
                    <Digits text={card.last4} />
                  </span>
                  <span className={styles.cardExpiry}>
                    <Digits text={card.expiry} offset={card.last4.length} />
                  </span>
                </span>
              </div>
              <div className={styles.cardDetails}>
                <Swap className={styles.cardTitle} text={`Card ending ${card.last4}`} />
                <Swap className={styles.cardMeta} text={`Expires ${card.expiry}`} />
                {onSaveCard && (
                  <Button ref={updateButton} variant="secondary" size="sm" disabled={cardView === "form"} onClick={openForm}>
                    Update
                  </Button>
                )}
              </div>
            </div>
            <Region view={cardView}>
              {cardView === "form" ? (
                form
              ) : cardView === "notice" ? (
                <p className={`${styles.notice} ${styles.cardNotice}`}>
                  <CheckIcon size={14} />
                  {cardNotice}
                </p>
              ) : null}
            </Region>
          </section>
        </div>
        <section className={styles.panel} aria-labelledby={`${id}-usage`}>
          <div className={styles.panelHead}>
            <h3 id={`${id}-usage`}>Usage this period</h3>
            {usagePeriod && <span className={styles.panelNote}>{usagePeriod}</span>}
          </div>
          <div className={styles.meters}>
            {usage.map((m, i) => (
              <MeterRow key={m.id} meter={m} index={i} labelId={`${id}-${m.id}-label`} reduced={reduced} />
            ))}
          </div>
        </section>
        <section className={styles.panel} aria-labelledby={`${id}-invoices`}>
          <div className={styles.panelHead}>
            <h3 id={`${id}-invoices`}>Invoices</h3>
            {recipient && (
              <span className={styles.recipient}>
                {recipient.avatar && (
                  <span className={styles.avatar} role="img" aria-label={recipient.name}>
                    <img alt="" src={recipient.avatar} loading="lazy" decoding="async" />
                  </span>
                )}
                Sent to {recipient.name}
              </span>
            )}
          </div>
          {invoices.length === 0 ? (
            <p className={styles.emptyInvoices}>No invoices yet</p>
          ) : (
            <ul className={styles.invoices}>
              {invoices.map((inv) => (
                <InvoiceRow
                  key={inv.id}
                  invoice={inv}
                  fresh={known.current !== null && !known.current.has(inv.id)}
                  paying={jobs[`pay:${inv.id}`] === "busy"}
                  download={jobs[`download:${inv.id}`]}
                  money={money}
                  reduced={reduced}
                  onPay={onPayInvoice && (() => pay(inv))}
                  onDownload={onDownloadInvoice && (() => download(inv))}
                  downloadRef={(el) => {
                    if (el) downloads.current.set(inv.id, el);
                    else downloads.current.delete(inv.id);
                  }}
                />
              ))}
            </ul>
          )}
        </section>
        <p className={styles.srOnly} role="status" aria-live="polite">
          {status}
        </p>
      </section>
    </Reduced.Provider>
  );
}

/** The plan radios; one highlight glides behind the selected plan. */
function PlanOptions({
  labelledBy,
  plans,
  current,
  pick,
  period,
  money,
  reduced,
  radios,
  onPick,
  onKeyDown,
}: {
  labelledBy: string;
  plans: Plan[];
  current: string;
  pick: string;
  period: BillingPeriod;
  money: Money;
  reduced: boolean;
  radios: RefObject<(HTMLButtonElement | null)[]>;
  onPick: (planId: string) => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  useIndicator(track, highlight, '[role="radio"]', plans.findIndex((p) => p.id === pick), reduced, "y");
  return (
    <div ref={track} className={styles.options} role="radiogroup" aria-labelledby={labelledBy}>
      <span ref={highlight} className={styles.optionHighlight} aria-hidden="true" />
      {plans.map((p, i) => {
        const checked = p.id === pick;
        return (
          <button
            key={p.id}
            ref={(el) => {
              radios.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={!!p.unavailable}
            tabIndex={checked ? 0 : -1}
            className={styles.option}
            onClick={() => onPick(p.id)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.radio} aria-hidden="true" />
            <span className={styles.optionName}>
              {p.name}
              {p.id === current && <span className={styles.optionCurrent}>Current</span>}
            </span>
            <span className={styles.optionMeta}>{p.unavailable ?? p.limits}</span>
            <span className={styles.optionAmount}>
              <span className={styles.num}>
                <AnimatedCounter value={money.whole(pricePerMonth(p, period))} reduced={reduced} {...COUNTER} />
              </span>
              <span className={styles.per}>/mo</span>
            </span>
            <Swap className={styles.optionBilled} text={billedLabel(p, period, money)} />
          </button>
        );
      })}
    </div>
  );
}

function MeterRow({ meter, index, labelId, reduced }: { meter: UsageMeter; index: number; labelId: string; reduced: boolean }) {
  const m = meterView(meter);
  return (
    <div className={styles.meter} data-near={m.near || undefined}>
      <div className={styles.meterHead}>
        <span id={labelId}>{meter.label}</span>
        <Presence show={m.near} className={styles.nearBadge}>
          <Badge tone="warning" size="sm" icon={<AlertTriangleIcon size={12} />}>
            Near limit
          </Badge>
        </Presence>
      </div>
      <p className={styles.meterValue}>
        <span className={styles.num}>
          <AnimatedCounter value={m.usedText} reduced={reduced} {...COUNTER} />
        </span>
        {m.unit && <span className={styles.meterUnit}>{m.unit}</span>}
        <span className={styles.meterOf}>
          {"of "}
          <span className={styles.num}>
            <AnimatedCounter value={m.limitText} reduced={reduced} {...COUNTER} />
          </span>
        </span>
      </p>
      <div
        className={styles.track}
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={meter.limit}
        aria-valuenow={meter.used}
        aria-valuetext={m.valueText}
      >
        <Fill percent={Math.min(100, (meter.used / meter.limit) * 100)} index={index} />
      </div>
      <Swap className={styles.meterCaption} text={m.caption} />
    </div>
  );
}

function InvoiceRow({
  invoice: inv,
  fresh,
  paying,
  download,
  money,
  reduced,
  onPay,
  onDownload,
  downloadRef,
}: {
  invoice: Invoice;
  fresh: boolean;
  paying: boolean;
  download: "busy" | "done" | undefined;
  money: Money;
  reduced: boolean;
  onPay?: () => void;
  onDownload?: () => void;
  downloadRef: (el: HTMLButtonElement | null) => void;
}) {
  const row = useRef<HTMLLIElement>(null);
  // A new invoice opens its row on the shared spring while it fades in.
  useLayoutEffect(() => {
    const el = row.current;
    if (!el || !fresh || reduced) return;
    const spring = new Spring(0, { ...GLIDE, eps: 0.05 });
    spring.target = el.offsetHeight;
    el.style.height = "0px";
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      el.style.height = spring.resting ? "" : `${spring.x}px`;
      return !spring.resting;
    });
    ticker.kick();
    return () => {
      ticker.stop();
      el.style.height = "";
    };
  }, []);
  const date = longDate(inv.date);
  const s = STATUS[inv.status];
  const done = download === "done";
  return (
    <li ref={row} className={styles.invoice}>
      <div className={styles.invoiceRow}>
        <span className={styles.invoiceText}>
          <span className={styles.invoiceTitle}>{inv.title}</span>
          <Swap className={styles.invoiceDetail} text={inv.detail} />
        </span>
        <span className={styles.invoiceAmount}>{money.exact(inv.cents)}</span>
        <span className={styles.invoiceMeta}>
          <span className={styles.invoiceDate}>{date}</span>
          <span className={styles.invoiceStatus}>
            <Badge tone={s.tone} size="sm" icon={s.icon()}>
              {s.label}
            </Badge>
          </span>
        </span>
        <span className={styles.invoiceActions}>
          {onPay && (
            <Presence show={inv.status === "failed"} className={styles.payNow}>
              <Button variant="secondary" size="sm" loading={paying} aria-label={`Pay ${money.exact(inv.cents)} for ${inv.title}`} onClick={onPay}>
                Pay now
              </Button>
            </Presence>
          )}
          {onDownload && (
            <IconButton
              ref={downloadRef}
              variant="ghost"
              size="sm"
              loading={download === "busy"}
              aria-label={done ? `Invoice from ${date} downloaded` : `Download invoice from ${date}`}
              onClick={onDownload}
            >
              {done ? <CheckIcon size={16} className={styles.done} /> : <DownloadIcon size={16} strokeWidth={1.75} />}
            </IconButton>
          )}
        </span>
      </div>
    </li>
  );
}
