export type Effort = "low" | "medium" | "high" | "xhigh" | "max";
export interface PromptTemplate {
    system: string;
    user: string;
}
export type PromptPart = keyof PromptTemplate;
export interface PromptVersion extends PromptTemplate {
    id: string;
    /** Short label such as "v4". */
    label: string;
    message: string;
    author: {
        name: string;
        avatar?: string;
    };
    /** ISO date. */
    createdAt: string;
}
export interface PromptTestCase {
    id: string;
    label: string;
    values: Record<string, string>;
}
export interface PromptModel {
    id: string;
    name: string;
    /** Chip label. */
    short: string;
    mark: "claude" | "openai" | "gemini";
    /** Dollars per million input tokens. */
    input: number;
    /** Dollars per million output tokens. */
    output: number;
    /** The prices are illustrative. */
    sample?: boolean;
    defaultEffort: Effort;
}
export interface PromptRunRequest {
    template: PromptTemplate;
    rendered: PromptTemplate;
    values: Record<string, string>;
    model: string;
    effort: Effort;
    testCaseId: string;
    versionId: string;
}
export declare const EFFORTS: readonly {
    id: Effort;
    short: string;
    long: string;
}[];
/** How long a simulated run thinks before it writes, by effort. */
export declare const THINKING_MS: Record<Effort, number>;
export declare const sampleVersions: PromptVersion[];
/** The sample prompt's colour order. */
export declare const sampleVariables: string[];
/** The sample versions are dated relative to this moment so the demo never ages. */
export declare const SAMPLE_NOW = "2026-10-20T12:00:00Z";
export declare const sampleCases: PromptTestCase[];
export declare const studioModels: PromptModel[];
/** The sample case whose first simulated run fails, so the retry path can be seen. */
export declare const FLAKY_CASE = "past-window";
export declare function simulatedReply(testCase: PromptTestCase, values: Record<string, string>): string;
