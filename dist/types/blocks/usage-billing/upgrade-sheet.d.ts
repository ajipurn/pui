import { type RefObject } from "react";
import type { BillingPeriod, Meter, PaymentMethod, Plan } from "./billing-data";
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
/**
 * The plan card grows into this confirm sheet on one spring (position and size of one element) and folds
 * back into the card when it closes or once the upgrade lands. The sheet is a modal dialog: it traps Tab,
 * focuses its heading, closes on Escape unless a payment is running, and says that the preview takes no payment.
 */
export declare function UpgradeSheet(props: UpgradeSheetProps): import("react").JSX.Element;
export {};
