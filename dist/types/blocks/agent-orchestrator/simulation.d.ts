import type { OrchestratorEvent, OrchestratorLead, OrchestratorRunContext, OrchestratorSubtask, OrchestratorWorker } from "./model";
export declare const sampleGoal = "Compare our pricing page with four competitors and suggest changes";
export declare const sampleLead: OrchestratorLead;
export declare const sampleWorkers: OrchestratorWorker[];
export declare const samplePlan: OrchestratorSubtask[];
/** A packet runs down the connector for this long; a lane starts once it lands. */
export declare const PULSE_MS = 460;
/**
 * The default run hook. It plans four subtasks, dispatches them up to the live concurrency limit,
 * runs each lane through scripted tool calls with token usage, fails one fetch with a 503 and
 * retries it after two seconds, then streams the lead's summary.
 */
export declare function simulateOrchestration(context: OrchestratorRunContext): AsyncGenerator<OrchestratorEvent>;
