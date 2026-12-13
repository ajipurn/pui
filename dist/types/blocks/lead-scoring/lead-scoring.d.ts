import { type ReactNode } from "react";
import "../../lib/pui-foundation.css";
import { type Lead, type LeadCrm, type LeadSort } from "./model";
export type { Lead, LeadCrm, LeadFactor, LeadSignal, LeadSignalKind, LeadSort } from "./model";
export { leadScore } from "./model";
export interface LeadScoringProps {
    /** Leads to show, newest first. */
    leads: Lead[];
    title?: string;
    /** Line under the title. Defaults to the lead count, or "Scoring N leads" while N leads are scoring. */
    description?: ReactNode;
    /** A 14px mark before the description, such as the scoring model's logo. */
    icon?: ReactNode;
    /** Controlled sort. Newest keeps the array order. */
    sort?: LeadSort;
    defaultSort?: LeadSort;
    onSortChange?: (sort: LeadSort) => void;
    /** The open lead's id, or null for none (controlled). */
    expandedId?: string | null;
    defaultExpandedId?: string | null;
    onExpandedIdChange?: (id: string | null) => void;
    /** CRMs a lead can be pushed to. The first is the default destination; one entry hides the picker. */
    crms?: LeadCrm[];
    /** Creates the contact and deal. The button shows Pushing until the promise settles: resolve for done, reject for the error state.
     *  Without it, or without crms, the details have no push action. */
    onPush?: (lead: Lead, crm: LeadCrm, signal: AbortSignal) => Promise<void>;
    /** Shows a rescore button. Mark the leads `scoring` while they are rescored, then pass their new scores. */
    onRescore?: () => void;
    /** Shown in place of the list when there are no leads. */
    empty?: ReactNode;
    className?: string;
}
export declare function LeadScoring({ leads, title, description, icon, sort: sortProp, defaultSort, onSortChange, expandedId: expandedProp, defaultExpandedId, onExpandedIdChange, crms, onPush, onRescore, empty, className, }: LeadScoringProps): import("react").JSX.Element;
