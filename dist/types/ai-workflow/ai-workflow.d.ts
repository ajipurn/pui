import { type WorkflowCatalogItem, type WorkflowOutput, type WorkflowStep } from "./data";
export { workflowSampleCatalog, workflowSampleSteps, workflowFailingSteps } from "./data";
export type { WorkflowApp, WorkflowCatalogItem, WorkflowOutput, WorkflowPath, WorkflowStep } from "./data";
type RunResult = {
    status: "passed" | "failed";
    durationMs: number;
    outputs: Record<string, WorkflowOutput>;
    failedStepId?: string;
};
export interface AiWorkflowProps {
    title?: string;
    description?: string;
    steps?: WorkflowStep[];
    defaultSteps?: WorkflowStep[];
    onStepsChange?: (steps: WorkflowStep[]) => void;
    catalog?: WorkflowCatalogItem[];
    onRunStep?: (step: WorkflowStep, context: {
        signal: AbortSignal;
        previous: Record<string, WorkflowOutput>;
        attempt: number;
    }) => Promise<WorkflowOutput | void>;
    onRunComplete?: (result: RunResult) => void;
    loading?: boolean;
    autoPlay?: boolean;
    editable?: boolean;
    className?: string;
}
export declare function AiWorkflow({ title, description, steps: controlled, defaultSteps, onStepsChange, catalog, onRunStep, onRunComplete, loading, autoPlay, editable, className, }: AiWorkflowProps): import("react").JSX.Element;
