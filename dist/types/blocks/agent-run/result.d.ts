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
export declare function Result({ result, stopped, pr, onOpenPullRequest, onRunAgain }: {
    result: RunResult;
    stopped: boolean;
    pr: PrState;
    onOpenPullRequest: () => void;
    onRunAgain: () => void;
}): import("react").JSX.Element;
