import { inputHints, isComposing } from "@ui-sdk/core";
import { useLayoutEffect, useRef, useState } from "react";
import { CheckIcon } from "../../lib/icons";
import { formatMoney } from "../../lib/money";
import type { BillingPeriod, SpendAlert } from "./model";
import { alertStatus, currencyName, currencySymbol, nextAlertAmount, type SpendModel } from "./billing-math";
import { CloseIcon, MailIcon, PlusIcon, SlackIcon } from "./icons";
import { EASE } from "./motion";
import styles from "./usage-billing.module.css";

const MAX_ALERTS = 5;

interface AlertsProps {
  alerts: SpendAlert[];
  onChange: (alerts: SpendAlert[]) => void;
  model: SpendModel;
  period: BillingPeriod;
  budget: number;
  currency: string;
  reduced: boolean;
  announce: (message: string) => void;
}

/** A row on its way out keeps rendering at its old index until its height has closed. */
interface Leaving {
  alert: SpendAlert;
  index: number;
}

const byAmount = (list: SpendAlert[]) => [...list].sort((a, b) => a.amount - b.amount);

/** "1,500" or "1500 " both read as 1500; anything else keeps the last valid amount. */
function parseAmount(text: string) {
  const clean = text.replace(/[\s,]/g, "");
  if (!/^\d+(\.\d+)?$/.test(clean)) return null;
  const n = Number(clean);
  return n > 0 ? n : null;
}

let seq = 0;
const ADD = "add";

/**
 * Spend alerts: an amount, where it is sent, and what it means against the period so far. Amounts take
 * effect as you type (the chart's rules glide along); rows re-sort by amount once the field loses focus.
 */
export function AlertsEditor({ alerts, onChange, model, period, budget, currency, reduced, announce }: AlertsProps) {
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [leaving, setLeaving] = useState<Leaving[]>([]);
  const rows = useRef(new Map<string, HTMLLIElement>());
  const inputs = useRef(new Map<string, HTMLInputElement>());
  const addButton = useRef<HTMLButtonElement>(null);
  const before = useRef<Map<string, number> | null>(null);
  const entering = useRef(new Set<string>());
  const focusNext = useRef<string | null>(null);
  const symbol = currencySymbol(currency);
  const unitName = currencyName(currency);

  // A row plays out when its alert leaves the list the block is given, whoever removed it.
  const [prev, setPrev] = useState(alerts);
  if (prev !== alerts) {
    const gone = prev.flatMap((alert, index) => (alerts.some((a) => a.id === alert.id) ? [] : [{ alert, index }]));
    if (gone.length) setLeaving((l) => [...l, ...gone]);
    setPrev(alerts);
  }

  const update = (id: string, patch: Partial<SpendAlert>) => onChange(alerts.map((a) => (a.id === id ? { ...a, ...patch } : a)));

  const commit = (id: string) => {
    setDrafts(({ [id]: _, ...rest }) => rest);
    const sorted = byAmount(alerts);
    if (sorted.some((a, i) => a.id !== alerts[i].id)) {
      before.current = new Map([...rows.current].map(([k, li]) => [k, li.getBoundingClientRect().top]));
      onChange(sorted);
    }
  };

  const remove = (alert: SpendAlert) => {
    onChange(alerts.filter((a) => a.id !== alert.id));
    announce(`Removed the ${formatMoney(alert.amount, currency, 2)} alert`);
    // Focus would fall to the page with the row; it lands on Add alert, enabled again by the removal.
    focusNext.current = ADD;
  };

  const add = () => {
    if (alerts.length >= MAX_ALERTS) return;
    const id = `alert-${Date.now().toString(36)}-${seq++}`;
    entering.current.add(id);
    focusNext.current = id;
    onChange(byAmount([...alerts, { id, amount: nextAlertAmount(alerts, model.spent, budget), email: true, slack: false }]));
    announce("Alert added");
  };

  // Enter, leave and re-sort: height and opacity for rows coming and going, a FLIP glide for re-sorted rows.
  useLayoutEffect(() => {
    const flip = before.current;
    before.current = null;
    if (flip && !reduced) {
      for (const [id, li] of rows.current) {
        const from = flip.get(id);
        if (from === undefined) continue;
        const dy = from - li.getBoundingClientRect().top;
        if (Math.abs(dy) > 0.5) li.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 420, easing: EASE });
      }
    }
    for (const id of entering.current) {
      const li = rows.current.get(id);
      if (!li) continue;
      entering.current.delete(id);
      const h = li.offsetHeight;
      const frames = reduced ? [{ opacity: 0 }, { opacity: 1 }] : [{ height: "0px", opacity: 0 }, { height: `${h}px`, opacity: 1 }];
      li.animate(frames, { duration: reduced ? 160 : 320, easing: EASE });
    }
    if (focusNext.current) {
      (focusNext.current === ADD ? addButton.current : inputs.current.get(focusNext.current))?.focus();
      focusNext.current = null;
    }
  });

  const startLeave = (li: HTMLLIElement | null, id: string) => {
    if (!li || li.dataset.leaving) return;
    li.dataset.leaving = "true";
    const done = () => setLeaving((l) => l.filter((x) => x.alert.id !== id));
    if (reduced) {
      li.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }).onfinish = done;
      return;
    }
    li.animate([{ height: `${li.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 280, easing: EASE, fill: "forwards" }).onfinish = done;
  };

  const shown: { alert: SpendAlert; gone: boolean }[] = alerts.map((alert) => ({ alert, gone: false }));
  for (const l of leaving) shown.splice(Math.min(l.index, shown.length), 0, { alert: l.alert, gone: true });

  return (
    <>
      <ul className={styles.alertList}>
        {shown.map(({ alert, gone }) => {
          const label = formatMoney(alert.amount, currency, 2);
          const status = alertStatus(model, period, alert.amount, budget);
          return (
            <li
              key={alert.id}
              className={styles.alert}
              aria-hidden={gone || undefined}
              ref={(li) => {
                if (gone) {
                  rows.current.delete(alert.id);
                  return startLeave(li, alert.id);
                }
                if (li) rows.current.set(alert.id, li);
                else rows.current.delete(alert.id);
              }}
            >
              <div className={styles.alertInner}>
                <label className={styles.amount}>
                  <span className={styles.srOnly}>Alert amount in {unitName}</span>
                  <span aria-hidden="true">{symbol}</span>
                  <input
                    ref={(el) => {
                      if (el && !gone) inputs.current.set(alert.id, el);
                      else inputs.current.delete(alert.id);
                    }}
                    {...inputHints("numeric", { enter: "done" })}
                    value={drafts[alert.id] ?? String(alert.amount)}
                    disabled={gone}
                    onChange={(e) => {
                      const text = e.target.value;
                      setDrafts((d) => ({ ...d, [alert.id]: text }));
                      const amount = parseAmount(text);
                      if (amount !== null && amount !== alert.amount) update(alert.id, { amount });
                    }}
                    onKeyDown={(e) => {
                      if (isComposing(e)) return;
                      if (e.key === "Enter") e.currentTarget.blur();
                    }}
                    onBlur={() => !gone && commit(alert.id)}
                  />
                </label>
                {status.sent ? (
                  <span className={styles.alertMeta} title={`Sent ${status.label}`}>
                    <CheckIcon size={12} />
                    <span className={styles.srOnly}>Sent </span>
                    {status.label}
                  </span>
                ) : (
                  <span className={styles.alertMeta} title={`${status.label} of budget`}>
                    {status.label}
                    <span className={styles.srOnly}> of budget</span>
                  </span>
                )}
                <span className={styles.channels}>
                  <button
                    type="button"
                    className={styles.channel}
                    aria-pressed={alert.email}
                    aria-label={`Email at ${label}`}
                    disabled={gone}
                    onClick={() => update(alert.id, { email: !alert.email })}
                  >
                    <MailIcon />
                  </button>
                  <button
                    type="button"
                    className={styles.channel}
                    data-brand=""
                    aria-pressed={alert.slack}
                    aria-label={`Slack at ${label}`}
                    disabled={gone}
                    onClick={() => update(alert.id, { slack: !alert.slack })}
                  >
                    <SlackIcon className={styles.slack} />
                  </button>
                  <button type="button" className={styles.remove} aria-label={`Remove the ${label} alert`} disabled={gone} onClick={() => remove(alert)}>
                    <CloseIcon />
                  </button>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className={styles.alertFoot}>
        <button ref={addButton} type="button" className={styles.add} disabled={alerts.length >= MAX_ALERTS} onClick={add}>
          <PlusIcon />
          Add alert
        </button>
      </div>
    </>
  );
}
