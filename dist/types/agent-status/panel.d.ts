import { type ReactNode, type Ref } from "react";
import type { AgentActivity, AgentStep } from "./types";
export interface PanelAction {
    key: string;
    label: string;
    icon: ReactNode;
    variant: "primary" | "secondary";
    run: () => void;
}
interface PanelProps {
    id: string;
    /** False while closing: the content fades out faster than it came in. */
    open: boolean;
    name: string;
    steps: AgentStep[];
    activity?: AgentActivity;
    /** A step is current (live states), so the meta reads "Step 3 of 6". */
    live: boolean;
    working: boolean;
    /** The run's own current time, frozen while paused. */
    at: number;
    maxSteps: number;
    primary?: PanelAction;
    secondary?: PanelAction;
    onOpenRun?: () => void;
    compact: boolean;
    ref?: Ref<HTMLDivElement>;
}
/** The floating panel: progress, the latest steps and the run's controls. */
export declare function Panel({ id, open, name, steps, activity, live, working, at, maxSteps, primary, secondary, onOpenRun, compact, ref }: PanelProps): import("react").JSX.Element;
export {};
