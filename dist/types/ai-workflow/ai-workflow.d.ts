import "../lib/pui-foundation.css";
import type { WorkflowCatalogItem, WorkflowRun, WorkflowStep } from "./model";
export type { AppId, RunStatus, StepKind, StepRun, StepStatus, WorkflowApp, WorkflowCatalogItem, WorkflowOutput, WorkflowPath, WorkflowRun, WorkflowStep, } from "./model";
export interface AiWorkflowProps {
    title: string;
    description?: string;
    /** The flow, when the app owns it. */
    steps?: WorkflowStep[];
    /** The first flow, when the card owns it. */
    defaultSteps?: WorkflowStep[];
    /** Called with the whole flow after the user adds or removes a step. */
    onStepsChange?: (steps: WorkflowStep[]) => void;
    /** What the add menu and the empty state offer. */
    catalog?: WorkflowCatalogItem[];
    /** The current test run. The card animates each step as its status changes. */
    run?: WorkflowRun;
    /** Test run and Run again. The button shows only with this. */
    onRun?: () => void;
    /** Stop, while a run is in progress. */
    onStop?: () => void;
    /** Retry on a failed step. */
    onRetry?: (step: WorkflowStep) => void;
    loading?: boolean;
    editable?: boolean;
    className?: string;
}
export declare function AiWorkflow({ title, description, steps: controlled, defaultSteps, onStepsChange, catalog, run, onRun, onStop, onRetry, loading, editable, className, }: AiWorkflowProps): import("react").JSX.Element;
