import { type ReactNode } from "react";
import "../../lib/pui-foundation.css";
import type { CallDetails, CallMoment, CallNextStep, CallSpeaker, DealRisk } from "./types";
export type { CallDetails, CallMoment, CallNextStep, CallSide, CallSpeaker, DealRisk, MomentType } from "./types";
/**
 * The deal risk the card shows when `risk` is omitted: every risk step open (two or more) is high,
 * some open is medium, none open is low.
 */
export declare function deriveRisk(steps: CallNextStep[], doneIds: Iterable<string>): DealRisk;
export interface CallInsightsProps {
    call: CallDetails;
    /** Everyone on the call, your team and theirs. Talk time lists your team first. */
    speakers: CallSpeaker[];
    /** Flagged moments, in any order; the rail sorts them by time. None hides the section. */
    moments: CallMoment[];
    /** The call summary. An empty string shows "No summary for this call yet." */
    summary: string;
    /** The model that wrote the summary, shown after the heading. */
    summaryModel?: string;
    /** A 14px mark before the Summary heading, such as the model's logo. */
    summaryIcon?: ReactNode;
    nextSteps: CallNextStep[];
    /** Ids of the next steps that are done (controlled). */
    doneStepIds?: readonly string[];
    /** Ids of the next steps done at first. */
    defaultDoneStepIds?: readonly string[];
    /** Called when a step is checked or unchecked, with every done id in step order and the step that changed. */
    onDoneStepIdsChange?: (ids: string[], step: CallNextStep) => void;
    /** The deal risk. Derived from the open next steps when omitted. */
    risk?: DealRisk;
    /** The selected moment's id (controlled). */
    momentId?: string;
    /** The moment selected at first. Defaults to the earliest. */
    defaultMomentId?: string;
    onMomentIdChange?: (id: string, moment: CallMoment) => void;
    /** Streams the summary in once the card is on screen, then plays each moment's clip in turn until the first interaction. */
    autoPlay?: boolean;
    /** Loads the moment's clip; resolve when it can play, reject for "Clip unavailable". Aborted when the user cancels or moves on. Without it the clip plays at once. */
    loadClip?: (moment: CallMoment, signal: AbortSignal) => Promise<void>;
    className?: string;
}
/**
 * A sales call distilled into one card: talk time, key moments with playable quotes, an AI summary
 * and owned next steps that drive the deal risk.
 */
export declare function CallInsights({ call, speakers, moments, summary, summaryModel, summaryIcon, nextSteps, doneStepIds, defaultDoneStepIds, onDoneStepIdsChange, risk, momentId, defaultMomentId, onMomentIdChange, autoPlay, loadClip, className, }: CallInsightsProps): import("react").JSX.Element;
