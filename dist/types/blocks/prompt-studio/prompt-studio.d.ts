import "../../lib/pui-foundation.css";
import { type ReactNode } from "react";
import type { PromptPublishOptions, PromptRunHandler, PromptSaveState, PromptTemplate, PromptTestCase, PromptVersion } from "./model";
export type { PromptPart, PromptPublishOptions, PromptRunHandler, PromptRunRequest, PromptRunResult, PromptRunStats, PromptRunText, PromptSaveState, PromptTemplate, PromptTestCase, PromptVersion, PromptVersionStatus, } from "./model";
export interface PromptStudioProps {
    /** Name of the prompt, shown in the header. */
    name: string;
    /** Every version, newest first; at least one. At most one is a draft. */
    versions: PromptVersion[];
    /** The version production serves, or null. */
    productionId: string | null;
    /** Runs the prompt with the current values. Return the reply, or `{ text, stats }`; the text may stream. */
    onRun: PromptRunHandler;
    /** The version open in the editor, controlled. */
    versionId?: string;
    /** The version open first when uncontrolled. Defaults to the draft, then production, then the newest. */
    defaultVersionId?: string;
    onVersionIdChange?: (versionId: string) => void;
    /** Saved inputs for the variables; the first is loaded on mount. Without them the fields start empty. */
    testCases?: PromptTestCase[];
    /** Variable order for colours and fields. Defaults to the order they appear in the open version. */
    variables?: string[];
    /** The app's model picker, shown at the right of the header. `<ModelPicker layout="inline" />` fits it. */
    modelPicker?: ReactNode;
    /** "hidden" leaves out the reply frame until a run starts; "placeholder" shows where the reply will appear. */
    idleOutput?: "placeholder" | "hidden";
    /** The open draft's autosave state, shown next to the version chip. */
    saveState?: PromptSaveState;
    /** Counts the tokens of the open part with its values filled in; without it no count shows. */
    countTokens?: (text: string) => number;
    /** Reference moment for the version menu's relative dates. Defaults to now. */
    now?: string | number | Date;
    /** Every edit to the open draft, for the app to save. */
    onTemplateChange?: (template: PromptTemplate, versionId: string) => void;
    /** Edit as new draft on a published version. Add the draft to `versions`; it opens when it appears. */
    onStartDraft?: (fromVersionId: string) => void;
    /** Publishes the open draft, with its current text. Pending while the Promise runs; a rejection keeps the form open. */
    onPublish?: (draft: PromptVersion, options: PromptPublishOptions) => void | Promise<void>;
    /** Discards the open draft. Drop it from `versions`. */
    onDiscardDraft?: (draft: PromptVersion) => void | Promise<void>;
    /** Promote to production from the version menu, and its Undo. */
    onPromote?: (versionId: string, previousId: string | null) => void;
    className?: string;
}
/**
 * One card for editing, testing and shipping a prompt template: a header with the version chip, the save state,
 * Publish and the app's model picker; System and User editors with {{variable}} chips; a field per variable,
 * filled from saved test cases; and a run panel that streams the reply from `onRun` with the stats it reports.
 * A published version is read-only: editing it starts a draft through `onStartDraft`.
 */
export declare function PromptStudio({ name, versions, productionId, onRun, versionId: versionIdProp, defaultVersionId, onVersionIdChange, testCases, variables: variableOrder, modelPicker, saveState, countTokens, now, onTemplateChange, onStartDraft, onPublish, onDiscardDraft, onPromote, idleOutput, className, }: PromptStudioProps): import("react").JSX.Element;
