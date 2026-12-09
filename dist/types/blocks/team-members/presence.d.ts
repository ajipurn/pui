import { type HTMLAttributes, type ReactNode } from "react";
interface Entry<T> {
    key: string;
    item: T;
    leaving: boolean;
}
/**
 * Keeps removed items in the list, at the place they left, until their exit finishes. Returns the entries to
 * render and the callback a row calls once its exit is done.
 */
export declare function usePresence<T>(items: T[], keyOf: (item: T) => string): readonly [Entry<T>[], (key: string) => void];
/** True after the first commit, so rows that render with the list do not play an entrance. */
export declare function useMounted(): import("react").RefObject<boolean>;
interface PresenceRowProps extends HTMLAttributes<HTMLLIElement> {
    leaving: boolean;
    appear: boolean;
    reduced: boolean;
    onGone: () => void;
    children: ReactNode;
}
/**
 * A list row that grows open from nothing when it arrives and folds shut when it leaves: the height rides the
 * spring while the row fades quickly, so neighbours glide rather than jump. A leaving row is inert.
 */
export declare function PresenceRow({ leaving, appear, reduced, onGone, children, ...rest }: PresenceRowProps): import("react").JSX.Element;
export {};
