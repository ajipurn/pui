import { usePuiPortalProps } from "../../theme/theme";
import { Dialog } from "@base-ui/react/dialog";
import { IconPlayerPlay } from "@tabler/icons-react";
import { useState } from "react";
import p from "./popup.module.css";
import theme from "./theme.module.css";
import t from "./tour.module.css";

const STEPS = ["Unlimited projects and views", "Reports with live dashboards", "Automations for recurring tasks", "Priority support"];

/** The footer's tour card: a drawing of the app that opens a short upgrade pitch. */
export function Tour({ workspace }: { workspace: string }) {
  const portal = usePuiPortalProps();
  // A plain button opens it, as in Panelo, so the card carries no aria-haspopup or aria-expanded.
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <button type="button" className={t.card} aria-label="Watch the product tour" onClick={() => setOpen(true)}>
        <span className={t.art} aria-hidden="true">
          <span className={t.side}>
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} />
            ))}
          </span>
          <span className={t.main}>
            <span className={t.columns}>
              <span />
              <span />
              <span />
              <span />
            </span>
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className={t.chart}>
              <path
                d="M0 30 C10 24 15 32 25 22 S40 26 50 18 S65 24 75 12 S90 16 100 6"
                fill="none"
                stroke="var(--pui-series-3)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M0 34 C12 30 18 33 28 28 S44 30 54 24 S70 28 80 20 S92 22 100 16"
                fill="none"
                stroke="var(--pui-series-4)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                opacity="0.7"
              />
            </svg>
          </span>
        </span>
        <span className={t.overlay}>
          <span className={t.play}>
            <IconPlayerPlay aria-hidden="true" fill="currentColor" />
          </span>
        </span>
      </button>
      <Dialog.Portal {...portal}>
        <Dialog.Backdrop className={p.backdrop} />
        <Dialog.Popup className={`${theme.theme} ${p.dialog} ${p.tour}`}>
          <div className={p.tourHead}>
            <Dialog.Title className={p.tourTitle}>A two-minute tour of {workspace}</Dialog.Title>
            <Dialog.Description className={p.tourText}>What upgrading adds to your workspace.</Dialog.Description>
          </div>
          <ol className={p.steps}>
            {STEPS.map((step, i) => (
              <li key={step}>
                <span className={p.step}>{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <a href="#upgrade" className={p.tourCta}>
            Upgrade Plan
          </a>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
