import type { CallDetails, CallMoment, CallNextStep, CallSpeaker, DealRisk } from "./types";
export type { CallDetails, CallMoment, CallNextStep, CallSide, CallSpeaker, DealRisk, MomentType } from "./types";
/**
 * The deal risk the card shows when `risk` is omitted: every risk step open (two or more) is high,
 * some open is medium, none open is low.
 */
export declare function deriveRisk(steps: CallNextStep[], done: Record<string, boolean>): DealRisk;
export interface CallInsightsProps {
    call?: CallDetails;
    speakers?: CallSpeaker[];
    moments?: CallMoment[];
    summary?: string;
    summaryModel?: string;
    nextSteps?: CallNextStep[];
    risk?: DealRisk;
    autoPlay?: boolean;
    defaultMomentId?: string;
    loadClip?: (moment: CallMoment, signal: AbortSignal) => Promise<void>;
    onMomentChange?: (moment: CallMoment) => void;
    onNextStepChange?: (step: CallNextStep, done: boolean) => void;
    className?: string;
}
/**
 * A sales call distilled into one card: talk time, key moments with playable quotes, an AI summary
 * and owned next steps that drive the deal risk. With no props it renders a sample Ramp call.
 */
export declare function CallInsights({ call, speakers, moments, summary, summaryModel, nextSteps, risk, autoPlay, defaultMomentId, loadClip, onMomentChange, onNextStepChange, className, }: CallInsightsProps): import("react").JSX.Element;
