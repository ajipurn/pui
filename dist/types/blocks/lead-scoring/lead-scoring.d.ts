import { type ReactNode } from "react";
import { type Lead, type LeadCrmId, type LeadSort } from "./lead-data";
export type { Lead, LeadCompanyMarkId, LeadCrmId, LeadFactor, LeadSignal, LeadSignalKind, LeadSort } from "./lead-data";
export { leadScoringSamples } from "./lead-data";
export interface LeadScoringProps {
    /** Leads to show, newest first. */
    leads?: Lead[];
    title?: string;
    /** Line under the title. Defaults to the scoring model and the lead count. */
    description?: ReactNode;
    /** Controlled sort. Newest keeps the array order. */
    sort?: LeadSort;
    defaultSort?: LeadSort;
    onSortChange?: (sort: LeadSort) => void;
    /** CRMs a lead can be pushed to. The first is the default destination; one entry hides the picker. */
    crms?: LeadCrmId[];
    /** Creates the contact and deal. Resolve for done, reject for the error state. Without it pushes are simulated. */
    onPush?: (lead: Lead, crm: LeadCrmId, signal: AbortSignal) => Promise<void>;
    /** Shows a rescore button. */
    onRescore?: () => void;
    /** Plays the intro once when the card scrolls into view. Defaults to true for sample data. */
    autoPlay?: boolean;
    defaultExpandedId?: string | null;
    className?: string;
}
export declare function LeadScoring({ leads: leadsProp, title, description, sort: sortProp, defaultSort, onSortChange, crms, onPush, onRescore, autoPlay: autoPlayProp, defaultExpandedId, className, }: LeadScoringProps): import("react").JSX.Element;
