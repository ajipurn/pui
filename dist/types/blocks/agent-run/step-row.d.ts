import type { RunStep } from "./types";
interface StepRowProps {
    step: RunStep;
    baseId: string;
    open: boolean;
    /** False once the row is leaving the list. */
    present: boolean;
    onToggle: (id: string) => void;
    onExited: (id: string) => void;
    onApprove: () => void;
    onReject: (reason: string) => void;
}
/** One step. Finished steps keep their object, so the row skips rendering while only the live step changes. */
export declare const StepRow: import("react").NamedExoticComponent<StepRowProps>;
export {};
