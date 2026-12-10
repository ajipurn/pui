import { type OrchestratorLead, type OrchestratorResult, type OrchestratorRun, type OrchestratorSubtask, type OrchestratorWorker } from "./model";
export type { OrchestratorEvent, OrchestratorLaneResult, OrchestratorLead, OrchestratorResult, OrchestratorRun, OrchestratorRunContext, OrchestratorSubtask, OrchestratorWorker, } from "./model";
export { samplePlan, simulateOrchestration } from "./simulation";
export interface AgentOrchestratorProps {
    goal?: string;
    plan?: OrchestratorSubtask[];
    workers?: OrchestratorWorker[];
    lead?: OrchestratorLead;
    run?: OrchestratorRun;
    concurrency?: number;
    defaultConcurrency?: number;
    onConcurrencyChange?: (value: number) => void;
    autoStart?: boolean;
    onComplete?: (result: OrchestratorResult) => void;
    className?: string;
}
export declare function AgentOrchestrator({ goal, plan, workers, lead, run, concurrency, defaultConcurrency, onConcurrencyChange, autoStart, onComplete, className, }: AgentOrchestratorProps): import("react").JSX.Element;
