import { type Effort, type PromptModel, type PromptTemplate, type PromptTestCase, type PromptVersion } from "./prompt-data";
import { type RunFn } from "./run";
export type { Effort, PromptModel, PromptRunRequest, PromptTemplate, PromptTestCase, PromptVersion } from "./prompt-data";
export { sampleCases, sampleVersions, studioModels } from "./prompt-data";
export interface PromptStudioProps {
    /** Name of the prompt, shown in the header. */
    name?: string;
    /** Saved versions, newest first. */
    versions?: PromptVersion[];
    /** The version open in the editor. Defaults to the newest. */
    versionId?: string;
    /** The version production serves. Defaults to the open version. */
    productionId?: string | null;
    /** The draft the editor opens with. Defaults to the open version's text. */
    template?: PromptTemplate;
    /** Variable order for colours and fields. */
    variables?: string[];
    /** Saved test cases; the first is loaded on mount. */
    testCases?: PromptTestCase[];
    models?: PromptModel[];
    defaultModel?: string;
    defaultEffort?: Effort;
    /** Reference moment for the version menu's relative dates. */
    now?: string | number | Date;
    onRun?: RunFn;
    onPromote?: (versionId: string, previousId: string | null) => void;
    onTemplateChange?: (template: PromptTemplate) => void;
    className?: string;
}
/**
 * One card for editing, testing and shipping a prompt template: a header with the version and model
 * chips, System and User editors with {{variable}} chips, a field per variable filled from saved
 * test cases, and a run panel that streams the reply with its latency, tokens and cost.
 */
export declare function PromptStudio({ name, versions, versionId, productionId: productionProp, template, variables: variableOrder, testCases, models, defaultModel, defaultEffort, now, onRun, onPromote, onTemplateChange, className, }: PromptStudioProps): import("react").JSX.Element;
