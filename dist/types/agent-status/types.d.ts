import type { ComponentType, ReactNode, SVGProps } from "react";
export type AgentRunStatus = "idle" | "working" | "needs-input" | "paused" | "done" | "failed" | "stopped";
/** An icon component, such as a lucide icon. It is drawn at 16px and hidden from assistive technology. */
export type AgentIcon = ComponentType<SVGProps<SVGSVGElement>>;
export interface AgentActivity {
    label: string;
    icon?: AgentIcon;
    progress?: {
        value: number;
        total: number;
    };
}
export type AgentStepStatus = "pending" | "active" | "waiting" | "done" | "failed" | "skipped";
export interface AgentStep {
    id: string;
    label: string;
    icon?: AgentIcon;
    status: AgentStepStatus;
    /** When a live step started. */
    startedAt?: number | Date;
    /** How long a finished step took. */
    durationMs?: number;
}
export interface AgentStatusProps {
    status?: AgentRunStatus;
    activity?: AgentActivity;
    steps?: AgentStep[];
    startedAt?: number | Date;
    endedAt?: number | Date;
    agent?: {
        name: string;
        mark?: ReactNode;
    };
    onPause?: () => void;
    onResume?: () => void;
    onStop?: () => void;
    onApprove?: () => void;
    onDeny?: () => void;
    onRetry?: () => void;
    onOpenRun?: () => void;
    settleAfter?: number | null;
    align?: "start" | "center" | "end";
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    maxSteps?: number;
    notice?: string;
    className?: string;
}
