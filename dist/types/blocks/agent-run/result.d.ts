import type { PullRequest, RunResult } from "./types";
export declare function chunk(text: string): string[];
export type PrState = {
    status: "idle";
} | {
    status: "opening";
} | {
    status: "opened";
    pr: PullRequest;
} | {
    status: "failed";
};
interface ResultProps {
    result: RunResult;
    /** A run that ended without its result: its summary alone, as an error when it failed. */
    ended?: "stopped" | "failed";
    pr: PrState;
    /** Without it there is no pull request button. */
    onOpenPullRequest?: () => void;
    /** Without it a stopped or failed run has no Run again button. */
    onRunAgain?: () => void;
}
export declare function Result({ result, ended, pr, onOpenPullRequest, onRunAgain }: ResultProps): import("react").JSX.Element;
export {};
