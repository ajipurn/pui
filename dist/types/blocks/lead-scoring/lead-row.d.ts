import { type KeyboardEvent, type Ref } from "react";
import { type Lead, type LeadCrmId } from "./lead-data";
export type PushState = "pushing" | "done" | "error";
interface LeadRowProps {
    lead: Lead;
    score: number;
    open: boolean;
    panelId: string;
    onToggle: () => void;
    onRowKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
    crms: LeadCrmId[];
    crm: LeadCrmId;
    onCrmChange: (crm: LeadCrmId) => void;
    push: PushState | undefined;
    syncedTo: LeadCrmId | null;
    onPush: () => void;
    reduced: boolean;
    itemRef: Ref<HTMLLIElement>;
    rowRef: Ref<HTMLButtonElement>;
}
/** One lead: the row button, and below it the details panel whose height springs open and shut. */
export declare function LeadRow(props: LeadRowProps): import("react").JSX.Element;
export {};
