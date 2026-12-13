import "../../lib/pui-foundation.css";
import { type OrchestratorLead, type OrchestratorResult, type OrchestratorRun, type OrchestratorSubtask, type OrchestratorWorker } from "./model";
export type { OrchestratorEvent, OrchestratorLaneResult, OrchestratorLead, OrchestratorResult, OrchestratorRun, OrchestratorRunContext, OrchestratorSubtask, OrchestratorWorker, } from "./model";
export interface AgentOrchestratorProps {
    /** What the lead was asked to do, shown as the card title. */
    goal: string;
    /** The subagents, one lane each, in order. */
    workers: OrchestratorWorker[];
    /** The lead agent that plans and merges. */
    lead: OrchestratorLead;
    /** Runs the orchestration: Run and Run again call it, Stop aborts its signal, and the card renders the events it yields. */
    run: OrchestratorRun;
    /** Subtasks known before the run. They reach `run` in its context; leave it out when the lead plans at run time. */
    plan?: OrchestratorSubtask[];
    /** How many lanes may work at once. `run` reads the live value through `context.concurrency()`. */
    concurrency?: number;
    defaultConcurrency?: number;
    onConcurrencyChange?: (value: number) => void;
    /** Calls `run` once, the first time the card scrolls into view, unless the reader prefers reduced motion. */
    autoStart?: boolean;
    /** The run finished: the summary, the totals and every lane's result. */
    onComplete?: (result: OrchestratorResult) => void;
    className?: string;
}
export declare function AgentOrchestrator({ goal, workers, lead, run, plan, concurrency, defaultConcurrency, onConcurrencyChange, autoStart, onComplete, className, }: AgentOrchestratorProps): import("react").JSX.Element;
